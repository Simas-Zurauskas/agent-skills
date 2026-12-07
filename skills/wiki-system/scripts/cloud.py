#!/usr/bin/env python3
"""Refresh the map from a Claude Code cloud session: a scheduled task that runs on a Claude subscription.

The session is the model step. This script does everything around it, the same way every time:

start   brings the docs repo and each source repo to its remote default branch (full history), runs
        `ci.py prepare` and says what the session does next.
finish  asks for a missing result.json or for structure repairs (at most twice), runs `ci.py conclude`,
        commits the map and pushes it, starting over when another run changed the map first, and writes
        report.json with the cards to report on.

Each command prints one JSON line. Its "next" field is the session's next step:
  edit     update the map as ci.md says, write result.json, then run finish
  finish   nothing to edit (new commits need no map change): run finish
  repair   fix what is listed (structure errors or result.json), then run finish again
  restart  another run changed the map first: run start again
  report   read report.json and report on the cards it lists, then stop
  done     nothing for this run to publish or report: stop
  stop     the script could not go on ("error" says why): stop

Run it only in a fresh clone (a cloud session, or a throwaway copy): start checks out each repo's remote
default branch. It refuses to touch a repo with local changes.
"""

import argparse
import json
import os
from pathlib import Path
import re
import subprocess
import sys
import tempfile

SCRIPTS = Path(__file__).resolve().parent
sys.path.insert(0, str(SCRIPTS))
from common import load_state  # noqa: E402
from snapshot import atomic_json  # noqa: E402

MAX_REPAIRS = 2   # follow-ups after the edit, as in ci_run.sh
MAX_STARTS = 3    # first start plus two restarts after another run published the map
LABELS = {"updated": "Updated", "no_change": "No change", "failed": "Failed"}
# A card ID is 32 hex characters, plain or as a dashed UUID, not part of a longer run.
CARD_ID = re.compile(r"(?<![0-9a-f])(?:[0-9a-f]{32}|[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12})(?![0-9a-f])")
STALE = ["prepare.json", "brief.md", "result.json", "status.json", "report.json", "repair.md",
         "snapshot.json", "snapshot-after.json", "check-after.json"]


class CloudError(Exception):
    pass


def run(cmd, check=True, timeout=900, stdin=None):
    try:
        result = subprocess.run([str(c) for c in cmd], capture_output=True, text=True, timeout=timeout, input=stdin)
    except subprocess.TimeoutExpired as exc:
        raise CloudError(f"{' '.join(map(str, cmd[:4]))} timed out") from exc
    if check and result.returncode:
        detail = (result.stderr or result.stdout).strip().splitlines()
        raise CloudError(f"{' '.join(map(str, cmd[:5]))} failed: {' '.join(detail[-3:])[:300]}")
    return result


def git(repo, *args, check=True, timeout=900, stdin=None):
    return run(["git", "-C", repo, *args], check=check, timeout=timeout, stdin=stdin)


def out(repo, *args):
    return git(repo, *args).stdout.strip()


def identity(repo):
    """-c options for a commit identity when the clone has none (rebase needs one too)."""
    name = git(repo, "config", "--get", "user.name", check=False).stdout.strip()
    email = git(repo, "config", "--get", "user.email", check=False).stdout.strip()
    if name and email:
        return []
    return ["-c", f"user.name={name or 'wiki-system'}", "-c", f"user.email={email or 'wiki-system@users.noreply.github.com'}"]


def default_branch(repo):
    found = git(repo, "symbolic-ref", "--short", "refs/remotes/origin/HEAD", check=False).stdout.strip()
    if found.startswith("origin/"):
        return found.split("/", 1)[1]
    listing = git(repo, "ls-remote", "--symref", "origin", "HEAD", check=False).stdout
    match = re.search(r"^ref: refs/heads/(\S+)\s+HEAD", listing, re.M)
    if match:
        return match.group(1)
    for name in ("main", "master"):
        if git(repo, "ls-remote", "--exit-code", "--heads", "origin", name, check=False).returncode == 0:
            return name
    raise CloudError(f"cannot find the default branch of {Path(repo).name}")


def fetch(repo, branch):
    git(repo, "fetch", "-q", "origin", f"+refs/heads/{branch}:refs/remotes/origin/{branch}")


def sync(repo):
    """Fetch the remote default branch with full history and check it out, detached. Returns (branch, head)."""
    if out(repo, "status", "--porcelain", "--untracked-files=no"):
        raise CloudError(f"{Path(repo).name} has local changes; start from a clean clone")
    branch = default_branch(repo)
    if out(repo, "rev-parse", "--is-shallow-repository") == "true":
        git(repo, "fetch", "-q", "--unshallow", "origin")  # the baseline is older than a shallow clone reaches
    fetch(repo, branch)
    git(repo, "checkout", "-q", "--detach", f"refs/remotes/origin/{branch}")
    return branch, out(repo, "rev-parse", "HEAD")


def github_name(repo):
    """owner/name from the origin URL (https, ssh, or a session's git proxy path)."""
    url = out(repo, "remote", "get-url", "origin")
    match = re.search(r"([^/:]+)/([^/]+?)(?:\.git)?/?$", url)
    if not match:
        raise CloudError(f"cannot read the GitHub repository of {Path(repo).name} from its origin URL")
    return f"{match.group(1)}/{match.group(2)}"


def find_cards(root, ranges, link_label):
    """Tracker page IDs named on the merged pull requests in each range, read with `gh api`."""
    def gh(path):
        result = subprocess.run(["gh", "api", path], capture_output=True, text=True, timeout=60)
        if result.returncode:
            raise CloudError(f"gh api {path}: {(result.stderr or result.stdout).strip()[:200]}")
        return json.loads(result.stdout or "null")

    marker, pages, warnings = link_label.lower(), set(), []
    for repo, r in ranges.items():
        if not r.get("to") or (r.get("from") and r["from"] == r["to"]):
            continue  # nothing new in this repo since the baseline
        repo_dir = Path(root) / repo
        try:
            name = github_name(repo_dir)
            shas = [r["to"]]
            if r.get("from"):
                # start fetched the full history, so the range is listed locally: no API page limit.
                listed = git(repo_dir, "rev-list", "--first-parent", f"{r['from']}..{r['to']}", check=False)
                if listed.returncode == 0 and listed.stdout.split():
                    shas = listed.stdout.split()
                else:
                    warnings.append(f"cards for {repo}: could not list {r['from'][:12]}..{r['to'][:12]}; "
                                    "checked the newest commit only")
            for sha in shas:
                for pr in gh(f"repos/{name}/commits/{sha}/pulls") or []:
                    for line in (pr.get("body") or "").splitlines():
                        if marker in line.lower():
                            ids = CARD_ID.findall(line.lower())
                            if ids:
                                pages.add(ids[-1].replace("-", ""))
        except (CloudError, OSError, ValueError, KeyError, TypeError, subprocess.TimeoutExpired) as exc:
            warnings.append(f"cards for {repo} not found: {exc}"[:300])
    return sorted(pages), warnings


class Run:
    def __init__(self, work):
        self.work = Path(work).absolute()
        self.cfg_path = self.work / "cloud.json"

    def load(self):
        try:
            return json.loads(self.cfg_path.read_text())
        except (OSError, ValueError) as exc:
            raise CloudError("no run in progress here; run start first") from exc

    def save(self, cfg):
        atomic_json(self.cfg_path, cfg)

    def emit(self, step, **fields):
        print(json.dumps({"next": step, "work": str(self.work), **fields}))
        return 0

    def report(self, cfg, status, reason="", summary="", pages=None, ranges=None, commit=""):
        """Write report.json and end the run: a later finish repeats this report and changes nothing."""
        ranges = ranges if ranges is not None else cfg.get("ranges", {})
        cards, warnings = [], []
        if cfg.get("cards", True) and ranges and cfg.get("root"):
            cards, warnings = find_cards(cfg["root"], ranges, cfg.get("link_label", "Notion task:"))
        report = {"status": status, "label": LABELS[status], "reason": " ".join(reason.split())[:400],
                  "summary": summary, "pages": pages or [], "ranges": ranges, "commit": commit,
                  "cards": cards, "warnings": warnings}
        atomic_json(self.work / "report.json", report)
        cfg["finished"] = True
        self.save(cfg)
        return self.repeat()

    def repeat(self):
        report = json.loads((self.work / "report.json").read_text())
        return self.emit("report", status=report["status"], label=report["label"], cards=len(report["cards"]),
                         reason=report["reason"], report=str(self.work / "report.json"))

    def done(self, cfg, reason):
        cfg["finished"] = True
        (self.work / "report.json").unlink(missing_ok=True)
        self.save(cfg)
        return self.emit("done", reason=reason)

    # ---- start -------------------------------------------------------------------------------------
    def start(self, wiki_dir, map_name, full, link_label, cards):
        self.work.mkdir(parents=True, exist_ok=True)
        try:
            previous = json.loads(self.cfg_path.read_text()) if self.cfg_path.exists() else {}
        except ValueError:
            previous = {}
        starts = previous.get("starts", 0) + 1 if previous.get("restart") else 1
        for name in STALE:
            (self.work / name).unlink(missing_ok=True)
        for diff in self.work.glob("changes-*.diff"):
            diff.unlink()
        cfg = {"starts": starts, "repairs": 0, "link_label": link_label, "cards": cards, "ranges": {}}
        try:
            wiki = Path(out(Path(wiki_dir).absolute(), "rev-parse", "--show-toplevel")).resolve()
            root, agents = wiki.parent, wiki / map_name
            cfg.update(wiki=str(wiki), root=str(root), agents=str(agents), map=map_name)
            if self.work.resolve() == wiki or wiki in self.work.resolve().parents:
                raise CloudError("the work directory must be outside the docs repo")
            cfg["branch"], cfg["base"] = sync(wiki)
            try:
                state = load_state(str(agents))
            except (OSError, ValueError) as exc:
                raise CloudError(f"cannot read {map_name}/.state.json: {exc}") from exc
            repos = state.get("repos") if isinstance(state, dict) else None
            if not isinstance(repos, dict) or not repos or "." in repos or not all(isinstance(v, dict) for v in repos.values()):
                raise CloudError("cloud mode needs a docs repo beside its source repos, named in .state.json repos")
            heads = {}
            for repo in repos:
                repo_dir = root / repo
                if not (repo_dir / ".git").exists():
                    raise CloudError(f"source repo {repo} is not cloned beside {wiki.name}; add it to the task's repositories")
                if repo_dir == self.work or repo_dir in self.work.parents:
                    raise CloudError("the work directory must be outside the source repos")
                heads[repo] = sync(repo_dir)[1]
            cfg["ranges"] = {repo: {"from": repos[repo].get("sha"), "to": heads[repo]} for repo in repos}
            cfg["map_tree"] = out(wiki, "rev-parse", f"HEAD:{map_name}")
            self.save(cfg)
            prepare = run([sys.executable, "-B", SCRIPTS / "ci.py", "prepare", agents, "--root", root,
                           "--work", self.work, *(["--full"] if full else [])], check=False)
            if prepare.returncode:
                reason = (prepare.stderr or prepare.stdout).strip()
                try:
                    reason = json.loads((self.work / "status.json").read_text()).get("reason") or reason
                except (OSError, ValueError):
                    pass
                raise CloudError(reason[:400] or "prepare failed")
        except CloudError as exc:
            return self.report(cfg, "failed", reason=str(exc))
        plan = json.loads((self.work / "prepare.json").read_text())
        cfg["ranges"] = plan["ranges"]
        self.save(cfg)
        if plan["decision"] == "update":
            return self.emit("edit", mode=plan["mode"], brief=str(self.work / "brief.md"),
                             result=str(self.work / "result.json"), agents=str(agents), root=str(root), attempt=starts)
        if plan.get("current"):
            return self.done(cfg, "nothing new since the last update")
        return self.emit("finish", reason="new commits need no map edit; finish advances the baseline")

    # ---- finish ------------------------------------------------------------------------------------
    def finish(self):
        cfg = self.load()
        if cfg.get("restart"):
            return self.emit("restart", reason="another run changed the map first; start again", attempt=cfg["starts"])
        if cfg.get("finished"):
            if (self.work / "report.json").is_file():
                return self.repeat()
            return self.emit("done", reason="this run has already ended")
        agents, root, wiki = Path(cfg["agents"]), Path(cfg["root"]), cfg["wiki"]
        try:
            plan = json.loads((self.work / "prepare.json").read_text())
        except (OSError, ValueError):
            return self.report(cfg, "failed", reason="no plan from start; the run did not start cleanly")
        if out(wiki, "rev-parse", "HEAD") != cfg["base"]:
            # The session ran git in the docs repo. Its commits would bypass conclude: drop them.
            self.discard(cfg, hard=True)
            return self.fail(cfg, "the docs repo has commits this run did not make; the session must not run git")
        if plan["decision"] == "update":
            result, problem = self.read_result()
            if problem and cfg["repairs"] < MAX_REPAIRS:
                return self.ask(cfg, [problem + "; write it as ci.md shows, then run finish"])
            if result and result.get("outcome") != "failed":
                check = run([sys.executable, "-B", SCRIPTS / "check.py", agents, "--root", root,
                             "--structure-only", "--json"], check=False)
                try:
                    errors = json.loads(check.stdout).get("errors") or []
                except ValueError:
                    errors = [(check.stdout or check.stderr).strip()[:300] or "check.py produced no report"]
                if cfg["repairs"] < MAX_REPAIRS:
                    longer = run([sys.executable, "-B", SCRIPTS / "ci.py", "grown", agents, "--root", root,
                                  "--work", self.work], check=False)
                    errors += [line[6:] for line in longer.stdout.splitlines() if line.startswith("ERROR ")]
                if errors and cfg["repairs"] < MAX_REPAIRS:
                    return self.ask(cfg, errors[:20])
        run([sys.executable, "-B", SCRIPTS / "ci.py", "conclude", agents, "--root", root, "--work", self.work], check=False)
        try:
            status = json.loads((self.work / "status.json").read_text())
        except (OSError, ValueError):
            status = {"status": "failed", "reason": "conclude wrote no status"}
        ranges = status.get("ranges") or cfg["ranges"]
        if status.get("status") not in ("updated", "no_change"):
            self.discard(cfg)
            return self.fail(cfg, status.get("reason") or "conclude failed", ranges)
        if plan.get("current"):
            return self.done(cfg, "nothing new since the last update")
        try:
            commit = self.publish(cfg, status)
        except CloudError as exc:
            self.discard(cfg, hard=True)
            return self.fail(cfg, f"the refreshed map was not published: {exc}", ranges)
        if commit == "restart":
            return self.emit("restart", reason="another run changed the map first; start again", attempt=cfg["starts"])
        if commit == "covered":
            return self.done(cfg, "another run already published a map that covers this range")
        return self.report(cfg, status["status"], summary=status.get("summary", ""), pages=status.get("pages"),
                           ranges=ranges, commit=commit)

    def read_result(self):
        path = self.work / "result.json"
        if not path.is_file():
            return None, f"result.json is missing ({path})"
        try:
            result = json.loads(path.read_text())
        except ValueError as exc:
            return None, f"result.json is not valid JSON ({exc})"
        if not isinstance(result, dict) or result.get("outcome") not in LABELS:
            return None, "result.json needs outcome updated, no_change or failed"
        return result, None

    def ask(self, cfg, items):
        cfg["repairs"] += 1
        self.save(cfg)
        (self.work / "repair.md").write_text("Fix these, then run finish:\n" + "".join(f"- {e}\n" for e in items))
        return self.emit("repair", errors=items, repair_pass=cfg["repairs"], errors_file=str(self.work / "repair.md"))

    def fail(self, cfg, reason, ranges=None):
        """Report a failure, unless another run published meanwhile: then this run's range may be covered."""
        other = self.other_run(cfg)
        if other == "covered":
            return self.done(cfg, "another run already published a map that covers this range")
        if other == "changed" and cfg["starts"] < MAX_STARTS:
            cfg["restart"] = True
            self.save(cfg)
            return self.emit("restart", reason="another run changed the map first; start again", attempt=cfg["starts"])
        return self.report(cfg, "failed", reason=reason, ranges=ranges)

    def other_run(self, cfg):
        """'covered' when the remote map's baseline already reaches this run's heads, 'changed' when the remote map
        changed since start, otherwise None."""
        wiki, branch, map_name = cfg.get("wiki"), cfg.get("branch"), cfg.get("map")
        if not (wiki and branch and cfg.get("map_tree")):
            return None
        if git(wiki, "fetch", "-q", "origin", f"+refs/heads/{branch}:refs/remotes/origin/{branch}", check=False).returncode:
            return None
        tree = git(wiki, "rev-parse", f"refs/remotes/origin/{branch}:{map_name}", check=False).stdout.strip()
        if not tree or tree == cfg["map_tree"]:
            return None
        shown = git(wiki, "show", f"refs/remotes/origin/{branch}:{map_name}/.state.json", check=False)
        try:
            remote = json.loads(shown.stdout).get("repos") or {}
        except ValueError:
            return "changed"
        for repo, r in (cfg.get("ranges") or {}).items():
            sha = (remote.get(repo) or {}).get("sha")
            if not sha or not r.get("to"):
                return "changed"
            if sha != r["to"] and git(Path(cfg["root"]) / repo, "merge-base", "--is-ancestor", r["to"], sha,
                                      check=False).returncode:
                return "changed"
        return "covered"

    def discard(self, cfg, hard=False):
        """Drop this run's map edits (and with hard, its commits) so the clone matches its start again."""
        wiki = cfg.get("wiki")
        if not wiki or not cfg.get("base"):
            return
        if hard:
            git(wiki, "checkout", "-q", "--detach", cfg["base"], check=False)
        git(wiki, "reset", "-q", "--hard", "HEAD", check=False)
        git(wiki, "clean", "-qfd", "--", cfg["map"], check=False)

    def publish(self, cfg, status):
        wiki, branch, map_name = cfg["wiki"], cfg["branch"], cfg["map"]
        # Only the map is published. The task prompt is installed by an interactive init, never by an unattended run.
        git(wiki, "add", "-A", "--", map_name)
        if git(wiki, "diff", "--cached", "--quiet", check=False).returncode == 0:
            return ""  # concluded with nothing to write
        kind = "update" if status["status"] == "updated" else "advance baseline"
        covered = ", ".join(f"{repo} {(r.get('from') or '')[:7]}..{r['to'][:7]}" for repo, r in (status.get("ranges") or {}).items())
        message = f"Wiki: {kind}" + (f" for {covered}" if covered else "") + "\n\n" + (status.get("summary") or "") \
            + "\n\nRun: wiki-system cloud mode (Claude Code cloud session)\n"
        ident = identity(wiki)
        git(wiki, *ident, "commit", "-q", "-F", "-", stdin=message)
        changed = out(wiki, "diff", "--name-only", "HEAD~1", "HEAD").splitlines()
        stray = [p for p in changed if not p.startswith(map_name + "/")]
        if stray:
            raise CloudError("the commit would change files outside the map: " + ", ".join(stray[:5]))
        for _ in range(3):
            fetch(wiki, branch)
            if git(wiki, "merge-base", "--is-ancestor", "HEAD", f"refs/remotes/origin/{branch}", check=False).returncode == 0:
                return out(wiki, "rev-parse", "HEAD")  # an earlier push in this loop landed after all
            remote_map = git(wiki, "rev-parse", f"refs/remotes/origin/{branch}:{map_name}", check=False).stdout.strip()
            if remote_map != cfg["map_tree"]:
                # Another run published the map after this one started: drop this run's commit.
                other = self.other_run(cfg)
                git(wiki, "checkout", "-q", "--detach", cfg["base"])
                if other == "covered":
                    return "covered"
                if cfg["starts"] >= MAX_STARTS:
                    raise CloudError(f"the map changed under this run {cfg['starts']} times")
                cfg["restart"] = True
                self.save(cfg)
                return "restart"
            # Replay only this run's commit (HEAD~1..HEAD): a force-push that removed docs commits stays removed.
            if git(wiki, *ident, "rebase", "-q", "--onto", f"refs/remotes/origin/{branch}", "HEAD~1", check=False).returncode:
                git(wiki, "rebase", "--abort", check=False)
                raise CloudError("rebasing onto the docs repo's new commits failed")
            if git(wiki, "push", "-q", "origin", f"HEAD:refs/heads/{branch}", check=False).returncode == 0:
                return out(wiki, "rev-parse", "HEAD")
        raise CloudError("the push was rejected three times")


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--work", type=Path,
                        default=Path(os.environ.get("WIKI_WORK") or Path(tempfile.gettempdir()) / "wiki-cloud"),
                        help="scratch directory outside every repo (default: $WIKI_WORK or <tmp>/wiki-cloud)")
    commands = parser.add_subparsers(dest="command", required=True)
    start = commands.add_parser("start")
    start.add_argument("wiki", type=Path, help="the docs repo clone (any path inside it)")
    start.add_argument("--map", default="AGENTS", help="map directory inside the docs repo")
    start.add_argument("--full", action="store_true", help="revisit every documented area")
    start.add_argument("--link-label", default="Notion task:", help="text on a pull request body line that names its card")
    start.add_argument("--no-cards", action="store_true", help="do not look up cards to report on")
    commands.add_parser("finish")
    args = parser.parse_args()
    job = Run(args.work)
    try:
        if args.command == "start":
            return job.start(args.wiki, args.map, args.full, args.link_label, not args.no_cards)
        return job.finish()
    except CloudError as exc:
        print(json.dumps({"next": "stop", "error": str(exc)}))
        return 1
    except Exception as exc:  # the session must always get one JSON line
        print(json.dumps({"next": "stop", "error": f"{type(exc).__name__}: {exc}"[:400]}))
        return 1


if __name__ == "__main__":
    sys.exit(main())

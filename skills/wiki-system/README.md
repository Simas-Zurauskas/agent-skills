# wiki-system

A compact codebase map for coding agents: where behavior starts, how components connect,
what must change together and which non-obvious constraints matter. Agents read the relevant
map section and then inspect current source. The map does not replace code, tests or owner policy.

## Use

- `init`: create a fresh source-backed map, replacing confirmed generated output when present.
- `update`: refresh affected navigation and constraints; `update --full` revisits every area.
- `check`: read-only structure and source freshness, never factual certification.
- `context`: connect minimal Codex/Claude entry pointers without replacing handwritten instructions.
- `spec <message, links>`: write one task's spec for review before an agent builds it. The task prompt does the same by itself.
- `spec`: set where the project's specs are kept, or bring an older project's `specs/` and task prompt up to date.
- Compatibility: `recheck` = full update, `recheck diff` = update, `claude` = context.

Use `$wiki-system` in Codex or `/wiki-system` in Claude. Both discovery links target the same
canonical source. Ordinary development does not refresh docs automatically. Git-backed single repos,
linked worktrees and immediate sibling-repo workspaces are supported; always pass the resolved root
to helpers. Custom nested/external documentation destinations are valid.

## Three ways to run it

| Where | Model access | Started by | Read |
| --- | --- | --- | --- |
| Your own Claude Code or Codex session | Your sign-in | You: `/wiki-system update` | [update.md](update.md) |
| GitHub Actions | An Anthropic API key | A merge, through the two reusable workflows | "CI" below, [ci.md](ci.md) |
| A Claude Code cloud session (scheduled task on claude.ai) | The Claude subscription the task runs on | A merged pull request (GitHub event) and a schedule | "Cloud" below, [cloud.md](cloud.md) |

All three run the same procedure and the same checks. The two unattended ways also share
`scripts/ci.py`, which plans the run before the model and validates its edits after it, so a run
publishes only a map that passed the structure check, changed nothing outside the map, and left the
source repos untouched. Use one unattended way per project: two would both spend a run on each merge.

## Cloud

A Claude Code scheduled task refreshes the map on the Claude subscription it runs on, with no API key.
The task clones the docs repo and its source repos; its cloud environment's setup script downloads this
skill at its stable release with `scripts/cloud_fetch.sh` (from `raw.githubusercontent.com`, at the fixed
tag of that release), before the session starts; the session follows [cloud.md](cloud.md). `scripts/cloud.py` does the deterministic parts: it brings every repo to
its remote default branch with full history, plans with `ci.py prepare`, gives structure errors up to
two repair passes, concludes with `ci.py conclude`, commits and pushes the map, and finds the tracker
cards the run covered (from the "Notion task:" line of each merged pull request, read with `gh api`).
The session sets the cards' property with its own tracker connector.

Two runs at once are safe. Before it pushes, a run checks whether the map on the remote changed since it
started. If the other run's map already covers this run's commits, it stops quietly; otherwise it drops
its edits and starts again, covering only what is left (at most three starts). A run that fails while
another one published does the same, so a card is not marked Failed for commits another run mapped.
Other commits to the docs repo are kept: only the run's own commit is rebased onto them.

Compared with CI, the session has a shell, network access and push rights, so nothing sandboxes it.
`conclude` and the script catch mistakes, not a hostile session: an edit elsewhere in the docs repo, a
commit the session made itself, a change to a source checkout, a failed structure check or a bad
`result.json` stops the run, and the script, not the session, commits and pushes. `conclude` does not
see files outside the docs and source repos, including the downloaded skill it runs from, so these
checks hold only while the session follows cloud.md. Setup for a project is at the end of cloud.md.

## CI

Projects reuse two workflows from the agent-skills repo and pass settings only, so a fix here reaches every
project. Reference `@wiki-system/stable` (moved to each release) to receive updates, or a release tag such
as `@wiki-system/v44` to pin. The pieces underneath, `action.yml` and `scripts/ci_run.sh`, can also be used directly.

- `.github/workflows/wiki-system-update.yml` (at the agent-skills root), called from the **docs repo**: clones the source repos named in
  `.state.json` with a GitHub App token, plans without a model, runs Claude Code headless only when
  source or structure needs it, gives structure errors up to two repair passes, validates, pushes the map,
  and optionally sets a select property on the Notion cards whose pull requests it covered (a
  `Failed` result also comments the reason). Runs are serialized per docs repo. Each starts from
  the docs repo's current default branch and covers the baseline-to-head range, so a pending run
  that GitHub replaces loses nothing. The run log is kept as a 7-day artifact.
- `.github/workflows/wiki-system-signal.yml` (at the agent-skills root), called from each **source repo** on push: starts the docs repo's
  update through the REST dispatch API. It never blocks a merge or deploy.

Docs repo caller (`.github/workflows/wiki-update.yml`):

```yaml
on:
  workflow_dispatch:
    inputs: {source: {default: ''}, sha: {default: ''}, full: {type: boolean, default: false}}
permissions: {contents: write}
jobs:
  update:
    if: vars.WIKI_AUTO_UPDATE != 'false'
    uses: Simas-Zurauskas/agent-skills/.github/workflows/wiki-system-update.yml@wiki-system/stable
    with:
      source: ${{ inputs.source }}
      sha: ${{ inputs.sha }}
      full: ${{ inputs.full }}
      app-client-id: Iv23lieDEWGv0WCFG4aL   # your app's client ID; not secret
      notion-property: Wiki            # optional; omit to skip card reporting
      source-branch: test              # optional; omit to document each repo's default branch
      repo-names: '{"web": "acme-web-app"}'   # optional; map folder -> GitHub repo name, where they differ
    secrets:
      anthropic-api-key: ${{ secrets.ANTHROPIC_API_KEY }}
      app-private-key: ${{ secrets.WIKI_APP_PRIVATE_KEY }}
      notion-token: ${{ secrets.NOTION_TOKEN }}   # optional
```

Source repo caller (`.github/workflows/wiki-signal.yml`):

```yaml
on: {push: {branches: [main]}}
permissions: {}
jobs:
  signal:
    uses: Simas-Zurauskas/agent-skills/.github/workflows/wiki-system-signal.yml@wiki-system/stable
    with: {wiki-repo: wiki-acme, app-client-id: Iv23lieDEWGv0WCFG4aL}
    secrets: {app-private-key: ${{ secrets.WIKI_APP_PRIVATE_KEY }}}
```

The signal's `branches` must be the branch the docs repo documents: each repo's default branch, or
`source-branch` when it is set. A push event only runs workflows that exist on the pushed branch, so the
signal caller is committed to that branch.

Other caller settings: `model` (default `claude-sonnet-5-5`), `max-budget-usd` (`2`), `max-turns` (`150`)
and `timeout-minutes` (`30`). A run that hits a limit publishes nothing, and the next run covers the
same range plus anything newer, so raise the limit rather than waiting it out. `source-branch` and
`repo-names` apply to CI only; the cloud task always reads default branches.

Per-project setup. Names that are not secret (the app's client ID, the docs repo name) go in the
caller files, so only real secrets are stored, and only where they are used. Repository-level secrets
work on every plan; on GitHub Free, private repos cannot read organization secrets, which is why the
app key is stored once per repo. On a paid plan it can be one organization secret shared with the repos.

| Where | Secret | Used for |
| --- | --- | --- |
| GitHub App, one per organization | | Contents read, Pull requests read, Actions write; installed on the docs repo and each source repo |
| Docs repo | `WIKI_APP_PRIVATE_KEY` | Reading the source repos |
| Docs repo | `ANTHROPIC_API_KEY` | The model step only |
| Docs repo | `NOTION_TOKEN` (optional) | Card reporting: a Notion connection with update content and insert comments |
| Each source repo | `WIKI_APP_PRIVATE_KEY` | Sending the signal |

Anyone who can change workflows in a repo that holds the app key can ask the app for a read token
to every repo the app is installed on. Install one app only across repos whose people may see each
other's code; give a client project with narrower access its own app.

Pause updates with the docs repo variable `WIKI_AUTO_UPDATE=false`. Adding a source repo: install the
app on it first, then map it in the docs repo (`.state.json` `repos`, plus `repo-names` if its folder
name differs), then give it the signal caller and the app key. The update workflow reads the repo list
from state, and every run fails while the map names a repo the app cannot read.

Safety comes from the wrapper, not the prompt: Claude runs in a scrubbed environment with only the API
key and an empty home, CLAUDE.md files and auto-memory turned off, no settings, hooks or MCP servers
from the workspace, `dontAsk` permissions, reads limited to the workspace, the skill and the work
directory, edits limited to the map, no shell, no network tools or subagents, and turn and spend caps
(the spend cap covers the update and its repair passes). `conclude` then refuses edits outside the map,
a file in the map that is not a managed page, any change to a source checkout, a failed structure
check, a missing or failed `result.json`, and a run the model did not finish. A failed run
publishes nothing and leaves the baseline in place, so the next run covers the same range.
`scripts/ci_run.sh` is the same path for a local dry run. To move a project to the cloud task, keep the docs
repo's update caller for runs by hand and remove the source repos' signal callers.

Releasing: commit the change with its reason in the message, then `scripts/release.sh <N>`. It sets VERSION, points the update
workflow at action tag `vN`, commits, tags `vN`, moves `stable` and pushes. Callers on `@stable` get
the release on their next run.

## What is maintained

`<WIKI>/AGENTS/index.md` and `.state.json` are required. Optional pages answer navigation questions;
there is no mandatory catalog/contracts/invariants spine or page count. Only declared managed pages
are generated. Handwritten files, preservation blocks, owner rules, LINKS, tasks and other docs survive.

The task workflow prompt is installed once when missing, with a `tasks/.gitignore` that keeps
images, recordings, PDFs and archives out of Git and a `specs/` folder holding
[the specs standard](SPECS-README.md): one page per feature, which each task session reads and adds its
task to, with or without a ticket. Its `## This project` part says where the project's specs come from: `TICKET`,
`BUILT` (the agent builds the spec from the message and its links) and `EXTERNAL` (kept elsewhere, linked and not
copied). A project can get several, and a task session adds `TICKET` or `BUILT` when a task arrives in a form the
project does not list yet. [`spec`](spec.md) writes one task's spec ahead of the work, or brings an older project up to this standard.
Where the project also has a whole-product spec made with the `product-spec` skill, every task reads it; there is no setting for it.
Thereafter all of them belong to the project. `check` warns about a task folder that is on no
page under `specs/`, and an unattended run records the same warnings in its `status.json` as `spec_warnings`.
Existing project copies are not upgraded as a side effect of this skill release. Old generated
output does not require a migration project: `init` writes a new map from source, with no compatibility
pages, redirects or archives unless explicitly requested. [Existing-output handling](reference/existing-output.md)
preserves owner material and snapshot integrity; it does not preserve the previous generated tree.

No other skill is required. The task prompt supplies standalone scope, testing and verification
guidance; when available, eng-rulebook supplements it. Its absence needs no installation or warning.

Inventory is mechanical; explanation still needs source reading. Writers work in useful batches;
review targets consequential contracts/constraints plus a rotating ordinary area. All verification
reports distinguish structure, source freshness and the actual semantic sample. A full refresh
revisits all documented areas, not every atomic claim or every source file.
Substantial map work also tries representative change requests from the index through source and
verification pointers. Area depth follows those tasks; smaller output is not itself a better map.

Snapshot capture/finalization binds updates to the actual working tree, including dirty and
untracked evidence. Unavailable repos retain older snapshots and make the run partial. Unknown file
extensions cannot silently become clean; generated ownership does not include handwritten notes.

## Maintaining this skill

Read SKILL.md and the affected command/reference. Keep the entrypoint short; avoid copying a rule
into several procedures. VERSION is one integer for the library; state has a separate schema version.
Give the reason for a behavior change in its commit message, and preserve uncommitted work before consolidation.

Run:

```sh
python3 -B -m unittest discover -s tests -v
```

For a change to what an unattended run reads or to its wrapper (`ci.md`, `reference/pages.md`,
`scripts/ci_run.sh`, `scripts/ci.py`), also run the simulated runs: `python3 -B tests/sim/sim.py`.
Each of its seven cases runs the real `ci_run.sh` with a real model on a made-up workspace, through
this machine's Claude sign-in, so it costs model spend and is run by hand. `--skill` points it at an
older copy, to compare two versions on the same cases. The cloud route is not simulated.

Also run the skill-creator validator when available, inspect local Markdown links, and perform a
bounded independent forward trial for substantial workflow changes. Tests should protect concrete
failures, not enforce prose wording or arbitrary counts. Helpers use Python's standard library and
Git on POSIX systems; snapshot finalization uses Unix advisory locks.
No new dependency, network update check, hooks, background process or per-rule ledger is required.

## Evidence and sources

Official guidance reviewed on 2026-11-09 supports small startup instructions, relevant detail loaded
on demand, concrete project conventions/checks, and evaluation against actual tasks. It does not
prescribe a universal wiki layout, an area-page word limit or a required page count. This skill's
navigation trial is a local application of those principles, not a vendor-mandated workflow.

Keep durable owner rules in entry instructions, code explanations in linked map pages, and exact
contracts in source. Do not import the whole wiki into startup context: Claude imports load eagerly.
Codex and Claude instruction discovery differ, so check actual entry routes instead of assuming a
parent workspace file reaches every independently opened sibling repository. Avoid duplicating the
manual in wrappers. No hook, retrieval database or new background service is needed for this map.

The earlier wiki-lite experiments found correct outcomes both with and without the map, with slower
map-assisted runs in those small samples. That does not prove maps are useless or that v29 is faster.
Keep the usefulness check and measure source-backed answers, missed constraints, maintenance effort,
time and actual exposed usage. Do not infer tokens from transcript length or label sampled review exhaustive.

- [OpenAI: durable project guidance and verification](https://learn.chatgpt.com/guides/best-practices)
- [OpenAI: instruction discovery and scope](https://learn.chatgpt.com/docs/agent-configuration/agents-md)
- [OpenAI: short routers and task-relevant context](https://developers.openai.com/blog/rethinking-skills-and-prompts-for-gpt-6-astra)
- [Claude: concise instructions and verification](https://code.claude.com/docs/en/best-practices)
- [Claude: AGENTS/CLAUDE loading and compatibility](https://code.claude.com/docs/en/memory)
- [Anthropic: sufficient context and on-demand retrieval](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents)
- [Context-file research and its evaluation limits](https://arxiv.org/abs/2602.11988)

## Licence

MIT. See [LICENSE](LICENSE).

# wiki-system

A compact map of a codebase for coding agents: where behaviour starts, how components connect, what must change
together, and which constraints are easy to miss. An agent reads the page it needs, then the source. The map does
not replace code, tests or the owner's rules.

The agent entrypoint is [SKILL.md](SKILL.md).

## Commands

Use `/wiki-system <command>` in Claude Code or `$wiki-system <command>` in Codex.

| Command | What it does |
| --- | --- |
| `init` | Creates the map from source. Replaces an earlier generated map |
| `update` | Refreshes the pages affected by changes since the last run |
| `update --full` | Revisits every documented area |
| `check` | Checks structure and whether the map is behind the source. Read-only, and does not judge whether the text is right |
| `context` | Points `CLAUDE.md` and `AGENTS.md` at the map, keeping what people wrote there |
| `spec <message, links>` | Writes one task's spec for review before an agent builds it |
| `spec` | Sets where the project's specs are kept, or brings an older project's specs folder and task prompt up to date |

Older names still work: `recheck` is `update --full`, `recheck diff` is `update`, `claude` is `context`.

It works on a single Git repo, linked worktrees, or several repos side by side in one folder. Ordinary development
never refreshes the map.

## Three ways to run it

| Where | Paid by | Started by | Setup |
| --- | --- | --- | --- |
| Your own Claude Code or Codex session | Your sign-in | You | None |
| GitHub Actions | An Anthropic API key | Each merge | [ci-setup.md](ci-setup.md) |
| A Claude Code cloud session | A Claude subscription | Each merged pull request, and a schedule | [cloud.md](cloud.md#setting-up-a-task-for-a-project) |

Use one unattended way per project; with both, each merge pays for two runs.

Both unattended ways plan the run before the model starts and check its edits afterwards. A run publishes only if the
structure check passes, nothing outside the map changed and the source repos are untouched. A failed run publishes
nothing, and the next one covers the same commits.

The CI model has no shell and no network tools. A cloud session has both, plus push rights, so there the checks catch
mistakes, not a hostile session. They also do not see files outside the docs and source repos.

## What it writes

- **The map:** `<WIKI>/AGENTS/index.md` and `.state.json`, plus whatever pages the project needs. There is no fixed
  set of pages.
- **For tasks, once, when missing:** a task prompt, a `tasks/.gitignore` that keeps images, recordings, PDFs and
  archives out of Git, and a `specs/` folder with one page per feature ([the specs standard](SPECS-README.md)). These
  then belong to the project, and a new version of the skill does not change them; `spec` updates them when asked.

Handwritten files, preserved blocks, owner rules, links and tasks are kept. `init` leaves no redirects or archives of an
earlier generated map unless asked ([details](reference/existing-output.md)).

No other skill is needed. The task prompt uses `eng-rulebook` when it is installed, and tasks read a `product-spec` spec
when the project has one.

## Changing this skill

1. Read [SKILL.md](SKILL.md) and the file for the command you are changing. Keep each rule in one place.
2. Run the tests. They need only Python 3 and Git, on macOS or Linux:

   ```sh
   python3 -B -m unittest discover -s tests -v
   ```

3. After a change to what an unattended run reads or to its wrapper (`ci.md`, `reference/pages.md`,
   `scripts/ci_run.sh`, `scripts/ci.py`), also run `python3 -B tests/sim/sim.py`. It runs seven made-up cases with a
   real model on your Claude sign-in, so it costs money. `--skill <folder>` runs an older copy for comparison. It does
   not cover the cloud route.
4. After a large change to a workflow, have a fresh agent try it on a real task.
5. Commit with the reason in the message, then run `scripts/release.sh <N>`. It sets `VERSION`, rebuilds `MANIFEST`,
   pins the update workflow to the new tag, commits, tags, moves `wiki-system/stable` and pushes. Projects on `stable`
   get the release on their next run.

`VERSION` is one integer for the whole skill. The map's state file has its own schema version.

## Does a map help?

Not proven. In small early trials agents reached correct results with and without a map, and were slower with it. The
design follows published guidance on short instructions and detail loaded on demand:

- OpenAI: [best practices](https://learn.chatgpt.com/guides/best-practices),
  [AGENTS.md](https://learn.chatgpt.com/docs/agent-configuration/agents-md),
  [skills and prompts](https://developers.openai.com/blog/rethinking-skills-and-prompts-for-gpt-6-astra)
- Anthropic: [best practices](https://code.claude.com/docs/en/best-practices),
  [memory files](https://code.claude.com/docs/en/memory),
  [context engineering](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents)
- [A study of context files and its limits](https://arxiv.org/abs/2602.11988)

## Licence

MIT. See [LICENSE](LICENSE).

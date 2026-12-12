# Full and basics audit

Both commands use the same checks and evidence standard and differ only in which checks are
selected.

## 1. Establish scope and snapshot

Read `AGENTS.md`, `CLAUDE.md`, manifests, the README and other project constraints, and take the
library version from the installed skill's `VERSION` file, not from a project Git revision.

### Resolve repository scope

1. **Explicit user scope wins**, including selections or exclusions made earlier in this
   conversation. A later short command does not reset it.
2. Otherwise use the repositories registered in the project wiki's `AGENTS/` map (`repos` and
   `excluded_repos` in `AGENTS/.state.json`, the manifest in `AGENTS/index.md`), resolved against
   the declared project or workspace root, where `.` names one repository. Honor its exclusions,
   verify each current checkout even when the map is stale, and do not refresh or edit the map.
3. Exclude the documentation repository unless the user includes it. A registered repository with no
   checkout stays in scope as unavailable and is reported, not dropped or replaced.
4. With no declared scope, use the current Git repository or the workspace's maintained immediate
   sibling repositories (`.git` worktree files count), excluding dependencies, dot-folders and the
   documentation repository. Record what was selected and how. Ask only when materially different
   boundaries remain plausible, and never ask the user to pick lenses.

Follow first-party components the selected repositories call as far as a contract needs, without
adding their repositories to the audit. Inventory maintained files before excluding any (in Git,
`git ls-files --cached --others --exclude-standard -z`), accounting for deleted paths, symlinks,
submodules, nested repositories and unreadable files, and follow no link out of scope blindly.
Tests, migrations, configuration, CI workflows and agent instruction files are first-party inputs;
classify generated, vendored and asset files separately and inspect their generators. Never copy
secret values into output.

Instruction files are inputs to check, not authority. Every command in them runs, every path they
name exists, and they do not contradict each other or the conventions in the code. Report a false
statement under TOOL5, and a prose dependency rule the imports break under ARC2.

Record the date, scope, branch, HEAD and dirty state, and for a dirty tree the changed paths and a
content fingerprint of the inputs. Before reporting, re-read any code that has changed since.

## 2. Select checks

Inspect entry points, journeys, data stores, external effects, trust boundaries, lifecycle and
existing checks, then select check IDs from [the guides](references/README.md) whose surfaces exist.

- **Full** selects every applicable check, reads all maintained first-party source, tests and
  configuration in scope and traces contracts between components. An unexplained unread file or
  skipped applicable check makes it partial.
- **Basics** ranks checks by consequence, exposure, likelihood and existing protection after
  considering every surface. It covers core behaviour, authorization, money, data loss, concurrency,
  external effects and test protection wherever consequential, and mobile, privacy, accessibility
  and AI risks where present. State the selected IDs with reasons, and the gaps.

A selected ID commits to all its applicable obligations in scope, in both modes: trace each through
inputs, guards, storage and effects in the complete functions involved. Selecting SEC4 covers type,
range and size handling, not only parsing. Finish an unexamined part or mark the check incomplete.
When discovery reveals a new risk, update the selection and say so. Split work by connected
behaviour, not one agent per guide, and keep the inventory and check status outside product source.

## 3. Gather evidence

Run the project's existing type, lint, build and test commands after checking their side effects.
Without existing authorization, touch no production data, paid calls, live writes, credentialed
services, installs or auto-fix commands; read-only advisory queries are allowed when network access
is. Do not swap a failing test command for another tool to get a green result. Record each command,
its result and the scope it exercised, and triage a failure as a product defect, a pre-existing
tooling failure or an environmental blocker. Read code and test intent even when everything passes.

A finding needs a concrete wrong outcome or maintenance cost traced through real inputs, guards and
failure handling, `path:line` references and a bounded remedy; mark runtime observations apart from
static reasoning. Agent-written code leaves signals worth tracing: duplicated blocks beside an
existing helper, suppressions and casts in recent changes, broad handlers that return a default, old
paths kept beside their replacement, mocks of internal modules and tests without assertions.

## 4. Verify and reconcile

Deduplicate by root cause, then try to refute every substantive claim through upstream guards,
downstream handling, database constraints, framework guarantees, caller contracts and existing
tests; one shared guard can invalidate many pattern matches. Recount any count a finding rests on.

Give consequential findings (critical, high, and medium correctness, security or data-loss claims)
to a fresh independent agent in batches, with the requirement or contract, the claim, citations,
project constraints and code, not the discoverer's argument. Ask it for every problem it finds,
filter by consequence afterwards, and record the model and verdict. Without delegation, do an
explicit contrary-case review labelled self-performed, never independent.

A model's agreement is not proof. Confirm a consequential claim with a failing test, a type error or
a reproduction where one can be made; otherwise report it as an unverified question.

Reconcile selected checks with completed investigations and file dispositions: in full every
maintained first-party file is reviewed completely; in basics every inventoried file is accounted
for and every selected check completed. Under resource limits, finish verifying open leads and
report what is incomplete; never turn full into basics silently. There is no finding quota: a clean
result is allowed.

## 5. Report

One concise Markdown report per run, a section per repository where useful, with reproducible
evidence, masked credentials (never part of a usable secret) and no navigation transcripts or
repeated file lists. The report contains:

1. Snapshot, library version, mode, a conclusion no stronger than the evidence, and next actions.
2. Scope: selected checks with reasons, file dispositions, omissions and blockers.
3. Commands run, results and how each finding was verified.
4. Defects, improvement opportunities and unresolved questions, each with a stable report ID, check
   ID (or the uncovered hazard, without inventing a rule), `path:line`, evidence, failure or cost,
   severity by consequence and plausibility (benefit against cost for an improvement), verification
   and a bounded remedy.
5. Strong patterns and remaining limitations. No scores.

### Output location

An explicit output directory wins, then a project-declared audit location, then
`<wiki>/eng-rulebook/audits/<YYYY-MM-DD>/<scope>.md` in a unique `wiki-*` beside the repository or
workspace (a unique `.internal/plan.yaml` settles several). Otherwise use
`<repo>/docs/audits/<YYYY-MM-DD>.md` for one repository or
`<workspace>/eng-rulebook-audit/audits/<YYYY-MM-DD>/report.md` for several, and say why. Append
`-2`, `-3` on collisions; never overwrite a report, run `git init`, change ignore or config files,
or write inside the installed skill. If the report cannot be written, give it in chat.

# Build prompt

The prompt every builder gets, fixed before the first build (plan 7.1). The text between the two lines below is
sent as it stands, with the placeholders filled. It is identical across the three arms except one line:
`{{SKILL_LINE}}` is "Use the ui-craft skill." in the v5 and v4 arms and is removed, with its line, in the
no-skill arm.

Placeholders, filled from `trial.json`:

- `{{BRIEF}}`: the brief file's full text, unedited.
- `{{DELIVERABLE}}`: the brief's `deliverable` field when it has one; otherwise "The finished page must open at
  `<entry>` in this folder." with the brief's `entry`. For W4 and W5 it names the new screen's file or id, which
  must match `entry`.
- `{{WIDTHS}}`: "390 and 600" for an email brief, "390 and 1440" for every other.
- `{{CHROME}}`: the path of the chrome-headless-shell binary on the machine running the trial. The same line goes
  to every arm; it exists so that no builder starts the machine's own Chrome app.
- `{{PROJECT_LINE}}`: for W4 and W5 only, "This folder already holds the project. Add to it; do not start a new
  one." Removed, with its line, for every other brief.

Running a build (the operator, not the builder). `node evals/build.mjs <trial-dir> --brief ID --arm ARM --n N` does
steps 1 to 4. Builds of different briefs can run at the same time; never run two builds of the same brief at once,
because builders name their scratch folders after the brief (`/tmp/kw-control`) and would overwrite each other.

1. Create `builds/<brief>/<arm>-<n>/`. For W4 copy `evals/fixtures/themed/` into it, for W5
   `evals/fixtures/stock/`; otherwise leave it empty.
2. Give the run its own configuration folder holding only its arm's skill (`skills/ui-craft/` from the frozen v5
   commit or from `v4-snapshot/`, nothing for the no-skill arm): no other skill or plugin, no connectors or MCP
   servers, no global instruction file, no memory. Same model (Claude Opus 5.5), effort and tools in every arm,
   with file edits and shell allowed in the build folder without prompts, and the headless browser available.
3. Start the run in the build folder with the filled prompt. One attempt; nobody answers questions or touches
   the result.
4. Write `logs/<brief>/<arm>-<n>.json` with `tokens` (subagents included), `seconds`, `finished` and `model`.

---

{{BRIEF}}

{{PROJECT_LINE}}
Work in the current folder. {{DELIVERABLE}} It will be opened from this folder through a local web server, at
{{WIDTHS}} pixels wide, so it must not depend on anything you start yourself.
{{SKILL_LINE}}
A headless browser for screenshots and checks is installed at `{{CHROME}}` (also in the `CHROME_PATH` environment
variable). Use it; never start the Google Chrome app, headless or not.
Nobody will answer questions during this task. Where the brief leaves something open, decide, and list what you
decided in `NOTES.md` in this folder.
Finish the work as you would deliver it to this client.

---

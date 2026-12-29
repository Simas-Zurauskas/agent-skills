# Lessons from past rounds

What went wrong in real rounds and what to do instead, for what no script checks and
[run.md](../run.md), Traps, does not already say. Every part applies to every target except Design Lab builds.
The rounds had one owner as judge and no control runs: each row is what happened once, not a measurement.

## Why the round is lean

| What happened | What to do |
| --- | --- |
| A round with four proposers and a brief of 8,400 words was called noisy and tasteless. Rounds written by one lead from briefs of 221 to 1,827 words were picked | One lead writes a brief of 1,200 words at most and the cards; proposers only in a `thorough` round |
| A brief of 9,381 words asked for layout devices, counters and callouts but no finished picture; all ten pages were rejected. The next round asked for the main picture first, alone, improved at least five times, and gave builders a renderer; one of its directions was picked at once | The builder makes the picture before the page ([roles.md](roles.md), First screen), with a recipe that says how |
| A round that banned pictures, texture, depth and movement came back as bare type on colour. A round that banned most app parts failed the same way; its redo banned almost nothing and worked | Say what to make. At most eight traps, each with its replacement ([directions.md](directions.md), Traps) |
| A brief required every string to be visible without a press, and every screen read as noise | `show` and `rest` in `strings.json`; the brief's priority order says what is big |
| A round took 2 h 40 min to build before the owner called it dull; one rewritten brief and a 27-minute pass fixed it | Build one direction to its first screen and check it before the rest ([run.md](../run.md), 3); a dull round gets a new brief ([next-round.md](../next-round.md), A dull round) |
| A critic saw every direction as thumbnails side by side, named look-alikes and gave each direction located changes and a do-not-touch list; after that one pass the owner's verdict on the round rose | The critic's five parts ([roles.md](roles.md), Critic); one finishing pass that enlarges and clears, and adds nothing |
| Pages that repeated a picked look did not beat it | Carry over the order of work and the light, not the look ([next-round.md](../next-round.md), Family rounds) |

## Why concepts come before builds

Four recorded rounds were rejected or reworked only after every screen had been built:

| What happened | What to do |
| --- | --- |
| Ten "friendly, modern" directions, each a current UI style applied to the product, all well built; the owner called the round gimmicky, childish and not rich enough | [directions.md](directions.md), Choose the carrier first and Traps |
| Twenty directions came out as typographic posters (big serifs, walls of text, bare word tab bars) instead of apps | [directions.md](directions.md), The slot: even `far` is an interface that does the job |
| Ten builds from a long, heavily measured brief were called dull; none had tab navigation | Cap sameness, never ban components; check each round-wide decision in the brief against the product spec |
| Fifteen directions read as one grey app in fifteen costumes, because guardrails had become global colour caps | [directions.md](directions.md), Traps; [run.md](../run.md), Before the round, step 5 |

## Thorough rounds

| What happened | What to do |
| --- | --- |
| In a proposal-stage test on two briefs (2026-12-12), proposers given dealt hands, ordinary personas and verbalized sampling won 14 of 33 blind structure comparisons against proposers split by lens, and 3 of 16 on the utilitarian brief; the skill reverted to the lens split | Split proposers by lens ([thorough.md](thorough.md), Proposer) |

## Design Lab builds

These come from older labs, built with Parcel; the advice on caches, restarts and `parcel` applies only where
`package.json` has it.

| What happened | What to do |
| --- | --- |
| A half-written `bg-[url(img/…)]` Tailwind class broke the lab build, and the dev server kept the stale class after the fix | Restart the scratch server with a fresh cache when an error outlives its cause ([design-lab.md](../targets/design-lab.md), Build traps, has the class rule) |
| A new lab section's files, created after the dev server started, were never served | Scaffold every direction's files as placeholders first, then restart the lead's scratch server once, before builders start |
| A scratch build reused a stale Parcel cache and reported refs that did not exist | Build with a fresh `--cache-dir` every time |
| Final assembly deleted the preview pages, and the running scratch server broke on the missing glob entries | After `--final`, restart the scratch server with a fresh `--cache-dir` before the lead's checks |
| `parcel serve` exited right after its first build when started from a background shell | Feed it stdin: `tail -f /dev/null \| npx parcel serve …` |
| Two other jobs wrote under `src/` during a build, and Parcel's watcher died | One writer at a time on a lab. Clear `.parcel-cache` only with the server stopped |
| A scratch build, the dev server and the owner's `yarn build` would all have written `dist/` | Verification builds go to a scratch folder; only the owner runs the dev server and `yarn build` |

## Servers and ports

| What happened | What to do |
| --- | --- |
| The owner's dev server stopped mid-build, and builders fell back to an offline renderer | Tell the owner at once and ask them to restart it. A standalone round needs no server |
| The lead's scratch server died mid-run when file events were dropped | Check the server between stages; tell agents to report a dead server at once |
| The owner switched servers twice mid-build, and running agents kept the old URL from their prompts | Pass the server URL as an argument. Ask the owner once which server agents should use |

## Relaunching after a lost session

| What happened | What to do |
| --- | --- |
| A usage limit killed two running workflows mid-flight | Read each journal for the agents that finished, check target files' modification times for half-written edits, and stop the dead workflow before relaunching. Each relaunched prompt verifies a change the notes already record instead of redoing it |
| A relaunch resolved a skipped stage as `null`, and `pipeline()` silently dropped those items | Resolve a marker such as `{ fromFile: true }`, never `null`. After every workflow, check the files against the direction list, not only the return value |
| The lead messaged a running workflow agent by id and got a duplicate agent on the same files | Never message a workflow agent. Stop the workflow, or pass the files to the next stage |
| The Workflow tool refused a `scriptPath` inside the skill folder | Copy the script into `P/tools/` and launch it from there |
| zsh did not word-split a list variable in a `for` loop, and one capture was written under all the names | Run list loops under `bash -c`, or use `${=ids}` |

## Websites

| What happened | What to do |
| --- | --- |
| A round of website directions needed a desktop view beside the phone | Make one responsive document per page, included by a thin desktop screen and a thin phone screen; declare the desktop canvas in `round.json` |
| The owner fixed hue and type, and the first critique found one template in ten skins | Move the difference to the carrier and the layout: a different main picture, first-screen composition and content-page layout per card |

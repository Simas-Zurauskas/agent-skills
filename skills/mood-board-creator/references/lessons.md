# Lessons from past rounds

What went wrong in real rounds and what to do instead, for what no script checks and
[run.md](../run.md), Traps, does not already say. Every part applies to every target except Design Lab builds.

## Why concepts come before builds

Four recorded rounds were rejected or reworked only after every screen had been built:

| What happened | What to do |
| --- | --- |
| Ten "friendly, modern" directions, each a current UI style applied to the product, all well built; the owner called the round gimmicky, childish and not rich enough | [directions.md](directions.md), Off the table and Selection |
| Twenty directions came out as typographic posters (big serifs, walls of text, bare word tab bars) instead of apps | [directions.md](directions.md), The ladder: even `far` is an interface that does the job |
| Ten builds from a long, heavily measured brief were called dull; none had tab navigation | Cap sameness, never ban components; check each round-wide decision in the brief against the product spec |
| Fifteen directions read as one grey app in fifteen costumes, because guardrails had become global colour caps | [directions.md](directions.md), The frame; [run.md](../run.md), Before the round, step 4 |

## Proposals

| What happened | What to do |
| --- | --- |
| In a proposal-stage test on two briefs (2026-12-12), proposers given dealt hands, ordinary personas and verbalized sampling won 14 of 33 blind structure comparisons against proposers split by lens, and 3 of 16 on the utilitarian brief; the skill reverted to the lens split | Split proposers by lens ([directions.md](directions.md), Proposals) |

## Design Lab builds

| What happened | What to do |
| --- | --- |
| A half-written `bg-[url(img/…)]` Tailwind class broke the lab build, and the dev server kept the stale class after the fix | Restart the scratch server with a fresh cache when an error outlives its cause ([design-lab.md](../targets/design-lab.md), Build traps, has the class rule) |
| A new lab section's files, created after the dev server started, were never served | Scaffold every direction's files as placeholders first, then restart the lead's scratch server once, before builders start |
| A scratch build reused a stale Parcel cache and reported refs that did not exist | Build with a fresh `--cache-dir` every time |
| Final assembly deleted the preview pages, and the running scratch server broke on the missing glob entries | After `--final`, restart the scratch server with a fresh `--cache-dir` before the lead's checks |
| `parcel serve` exited right after its first build when started from a background shell | Feed it stdin: `tail -f /dev/null \| npx parcel serve …` |
| Two other jobs wrote under `src/` during a build, and Parcel's watcher died | One writer at a time on a lab. Clear `.parcel-cache` only with the server stopped |
| A scratch build, the dev server and the owner's `yarn build` would all have written `dist/` | Verification builds go to a scratch `--dist-dir`; only the owner runs the dev server and `yarn build` |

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
| The owner fixed hue and type, and the first critique found one template in ten skins | Move the difference to layout: hero composition and content-page layout per card, and a different hero image for each direction |

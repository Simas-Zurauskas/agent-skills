# Run a round

## Before the round

Paths: `SK` this skill. `UC` ui-craft: the sibling of `SK`'s resolved folder, else `~/.claude/skills/ui-craft`.
`OUT` the destination. `P` the process folder, outside `OUT` where the target guide says. `SCR` scratch. `R` the round.

1. Read `<UC>/VERSION`. Missing or below 5: tell the owner the round needs ui-craft 5 or later, and stop before
   any dispatch. Older versions lack `check.mjs --quick`, the masks and the files roles cite.
2. Target check: one capture through the target's own tools before scaling up. For Figma, run the pre-flight in
   [figma.md](targets/figma.md) before any research, and stop there if it reports the target blocked.
3. Read the product's sources, existing screens and owner feedback. Record in `P/PLAN.md` the count, target,
   three screens, hero screen (the one carrying the product's key number or moment), canvas (390 × 844 unless
   declared) and image policy (none, stock, generated or both, with a spend cap). Create `P/round-R/` and
   the destination.
4. Put the progress on the owner's page and give the owner its link, before any research or dispatch. Write
   `P/round-R/PROGRESS.md`, one line per stage below in words the owner knows, `- <stage>: done | in progress |
   next. <files>`, and a `round.json` with `"variants": {}` and `"screens": []`; then assemble with `--draft`
   (Commands, Drafts). The assemblers put this list first on the page and leave the files out. Update it and
   assemble again whenever a stage or a direction changes state, until the handoff.
5. If an owner constraint leaves light or dark, hue family, colour intensity, type genre or composition with a
   single legal value, show the owner what that costs the round and ask before proposing.

## 1 Frame and content

- Research in two lanes ([roles.md](references/roles.md), Researcher), notes in `P/research/`; later rounds skip
  it unless a source changed.
- Write `P/frame.md` ([directions.md](references/directions.md), The frame).
- Freeze the content in `P/round-R/strings.json` (screen number → required strings). Owner wording stays verbatim;
  read new copy once in the product's language, trace each action label to what its control does, cut any promise
  the product does not keep. A later change is a named supplement; pause only the directions it affects.
- Build one quality-bar sheet: real screenshots of the apps the owner named or the category lane chose (store
  listings through the myapis skill's app store scraper, or the researcher's saved images), as one PNG contact
  sheet; record its path in `PLAN.md`.

## 2 Proposals and selection

- Four proposers ([roles.md](references/roles.md), Proposer), each in its own context with one lens
  ([directions.md](references/directions.md), Proposals).
- Select count + 2 candidates by [directions.md](references/directions.md), Selection, so they fill its ladder.
- Write `P/round-R/brief.md` (the ladder and one `### VNN · Name` section per card, about 300 lines) and
  `P/round-R/round.json` with `"stage": "concepts"`, every candidate, its slot, the hero screen as the one screen
  and the default probe's two files ([standalone.md](targets/standalone.md), The concepts stage, shows the shape).

## 3 Concepts

1. Each concept is built around its card's outstanding visual: make or find it first, look at it alone at full
   size, and only then build the screen around it. No concept is shown with a placeholder in its place.
2. Tile builders ([roles.md](references/roles.md), Tile builder) and the default probe, three at a time in all.
   A tile builder's brief carries its preview command (the assembler's `--preview NN`) and its preview's URL.
   Look at each concept as it returns and publish it as a draft at once (Commands, Drafts), before the check below.
3. A capture agent ([roles.md](references/roles.md), Capture), given every hero and preview URL and `round.json`.
4. The distance judge, given only the two sheet folders and `answers.json`. Then run `distance.mjs tally`.
5. Look at every flagged pair, then apply [directions.md](references/directions.md), Reading the result. Move a
   cut candidate's files to `P/round-R/cut/vNN/`, drop it from `round.json`, and never renumber or reuse an id.
6. Assemble the concepts page with the cover (`--final`), run the target checker with `--final`, report as
   `SKILL.md`, Report, and stop unless `--through`.

## 4 Build

Set `round.json` to `"stage": "build"` with the survivors under their original ids and all three screens.
Builders ([roles.md](references/roles.md), Builder), three at a time, each continue their own direction, the same
agent while it is addressable. Publish each ready direction as a draft (Commands, Drafts) as the next ones build.

## 5 Critique and repair

- One fresh round critic with an evidence packet and no build history. `thorough` adds a direction critic per
  direction and a second `distance.mjs` run on the two new screens.
- Every direction the critic puts below the bar gets a rework pass by its builder, and every accepted defect a
  repair. Verify what changed and the comparisons it touches. A direction still below the bar after two reworks
  is cut or shown as a draft with the reason. A defect still open stays in `known_issues`, and its direction stays a draft.
- In `round.json`, set `"review_status": {"NN": "reviewed"}` for each direction with no open defect; the rest
  stay Draft. Final assembly and the target checker, both with `--final`. They prove the declared files exist,
  not that the round looks right: look at the cover, every board and every compare strip.

## 6 Handoff

Report as `SKILL.md`, Report; name any skipped stage, and state a cost or time only when measured. Keep
`P/round-R/feedback.md` and `P/extraction.md` for [next-round.md](next-round.md). Agent runs for six directions and
four repairs: 17 to the concepts stop, 28 in all; the scripts add a selector (18, 29) and, without `onVariantReady`,
ten publishers (39).

## Rules that hold

- A step is done when its files exist and the lead has looked at them; an agent's report is a claim.
- Write only inside `OUT`, `P`, `SCR` and the lab's install scope. Commit nothing unless asked.
- Servers: [roles.md](references/roles.md), Rules for every role, binds the lead too, but a scratch server is the
  lead's (a free port, a fresh cache). Check what a port serves by its title or a known string, never its status.
- Reuse a screenshot or check result only when it is tied to unchanged source, assets and canvas.

## Resume

Reconcile before any dispatch. A `done` flag, a file or an agent's report is a hint until files and screenshots
confirm it. Changed inputs get a new state path. Figma adds `--target-id` and `--node-id`.

```sh
python3 <SK>/scripts/run-state.py init --state <P>/round-R/run-state.json --input <P>/round-R/round.json --input <P>/round-R/brief.md
python3 <SK>/scripts/run-state.py record --state <P>/round-R/run-state.json --variant 01 --native-observation "builder returned" --artifact <file> --status draft
python3 <SK>/scripts/run-state.py reconcile --state <P>/round-R/run-state.json
```

## Commands

```sh
# Screens. Jobs: [{"url":"file:///…/screen-1.html","prefix":"/…/v01-s1"}]. Canvas 390 × 844 by default;
# another adds --width W --height H, a desktop one also --desktop --dpr 1. round.json gets the same viewport.
node <SK>/scripts/screen-shot.mjs --batch <SCR>/screens.json --strings <P>/round-R/strings.json --verify
# Pages. Jobs: [{"url":"…","out":"/…/strip.png","width":1600,"height":2500,"selector":"#compare-today","settle":8000}]
# Tiles: on each preview, "selector":".r1-v01" (the probe's tile file: ".tile"), "clip":true, "hide":"[data-distance-hide]"
node <SK>/scripts/page-shot.mjs --batch <SCR>/pages.json
# ui-craft check. Saves first-<w>.png and mask-<w>.png per screen in DIR/NN-<name>/, and DIR/report.json.
node <UC>/scripts/check.mjs <hero screens> <probe> --quick --widths W --out <P>/round-R/distance/check
# Distance. items.json: directions.md, The distance check. --from-check reads the masks from the report above.
node <SK>/scripts/distance.mjs sheets --items items.json --out <P>/round-R/distance [--seed WORD]
node <SK>/scripts/distance.mjs sheets --from-check REPORT.json --round <P>/round-R/round.json --match 'v(\d+)/screen-2' --tiles TILEDIR --out DIR
# tally exits 1 while a sheet is unanswered or malformed.
node <SK>/scripts/distance.mjs tally --dir <P>/round-R/distance [--json]
# Drafts: the target's assembler (a lab: design-lab/assemble-round.py) with only the ids the lead has confirmed
# ready (--ready "" before any builder returns; no --ready while round.json has no variants). Final assembly takes --final and no ready list.
python3 <SK>/scripts/assemble-standalone.py <P>/round-R/round.json --draft --ready 01,03 --keep-previews
```

## Traps

- A page of 20 or more live phones hung `page-shot.mjs`. Use `file://`, `--settle 8000` and a time limit
  (`perl -e 'alarm 150; exec @ARGV' …`).

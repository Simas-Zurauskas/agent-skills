# Run a round

For the lead. A round of six directions uses seven agents: six builders, each messaged three times (first
screen, build, finish), and one critic. A `thorough` round adds the steps in
[references/thorough.md](references/thorough.md).

Paths: `SK` this skill. `UC` ui-craft: the sibling of `SK`'s resolved folder, else `~/.claude/skills/ui-craft`.
`OUT` the destination. `P` the process folder, outside `OUT` where the target guide says. `SCR` scratch. `R` the
round.

## Before the round

1. Read `<UC>/VERSION`. Missing or below 6: tell the owner the round needs ui-craft 6 or later, and stop before
   any dispatch. Older versions lack `bar.md`, `range.md`, the recipes and the studio scripts the roles cite.
2. Target check: one capture through the target's own tools before scaling up. For Figma, run the pre-flight in
   [figma.md](targets/figma.md) first, and stop there if it reports the target blocked.
3. Read the product's sources, its existing screens and the owner's feedback. Record in `P/PLAN.md`: the count,
   the target, the three screens and which of them is built first. That one carries the product's key number or
   moment; this file calls it the first screen. Record the canvas too (390 × 844 unless declared) and the image
   policy (rendered here, stock, generated, with a spend cap). Nothing is generated unless the owner allows it.
   Create `P/round-R/` and the destination.
4. Put the progress on the owner's page and give the owner its link, before any dispatch. Write
   `P/round-R/PROGRESS.md` (a `Now:` sentence, then one line per step below in words the owner knows, `- <step>:
   done | in progress | next. <files>`) and a `round.json` with `"variants": {}` and `"screens": []`; then assemble
   with `--draft` (Commands, Drafts). The page opens with it ([standalone.md](targets/standalone.md), The
   overview). Give `round.json` a `"ready"` list (the ids you have looked at) and a `"making"` list (the ids whose
   builder is at work), and start `python3 <SK>/scripts/watch-round.py <P>/round-R/round.json` in the background: it
   assembles again whenever either file changes or a first screen appears, and shows unfinished directions live.
   Update both files in the same step as every dispatch, return, publication and rejection, until the handoff.
   Restart the watcher when a session resumes.
5. If an owner constraint leaves light or dark, hue family, colour intensity, type genre or composition with a
   single legal value, show the owner what that costs the round and ask before writing cards.

## 1 Look

The lead does this alone, with pictures open.

- **The bar pictures.** Up to three contact sheets, each one PNG (a small HTML page of the images, captured with
  `page-shot.mjs`): the owner's past picks; four to six apps or sites they admire, as real screenshots (store
  listings through the myapis skill's app store scraper, or captures of the live product); and one round they
  rejected. A first round has only the admired ones: ask the owner which products have the feel they want, or
  choose the category's best and say so. Record the paths in `PLAN.md`.
- **What you see.** Write three things you can see in the picks and three in the rejected round, and three to
  five plain sentences on what the owner likes, in their words where they have said it. These go into the brief.
- **The content.** Freeze it in `P/round-R/strings.json`: `{ "1": { "show": […], "rest": […] } }` per screen
  number. `show` holds the few strings that must be on the screen without a press: the key number, the title,
  the main action. `rest` holds every other string; each must be on the screen or one press away. Owner wording
  stays verbatim. Read new copy once in the product's language, trace each action label to what its control
  does, and cut any promise the product does not keep. A later change is a named supplement; pause only the
  directions it affects.

## 2 Brief and cards

[directions.md](references/directions.md) has the rules and both templates. Work in this order:

1. One line per direction: its carrier and its idea. Hold the lines to The set before going on.
2. Open references: the bar pictures, the best of the category, `<UC>/references/range.md` for the kind of look
   each carrier calls for and `<UC>/references/visual.md` for the recipe that makes its picture.
3. Write `P/round-R/brief.md` (1,200 words at most) and one `P/round-R/cards/vNN.md` per direction (250 at most).
   Count them with `wc -w`. Read the cards side by side.
4. Write `P/round-R/round.json` with `"stage": "concepts"`, every direction, its slot under `"slots"`, the first
   screen as the one screen, each direction's `idea` and `cost` under `"about"`, and `"content_specs": "strings.json"`
   ([standalone.md](targets/standalone.md), The concepts stage, shows the shape). Assemble with `--draft --ready ""`.

## 3 The first direction

One direction is built to its first screen and checked before the others start, so a weak brief costs one
build and not six.

1. Choose the direction that leans most on the brief's reading of the owner. Not the `standard` one.
2. Send one builder the message in [roles.md](references/roles.md), Builder, at stage `first screen`. Fill in
   its preview command (the assembler's `--preview NN`) and the preview's URL.
3. When it returns, open its screenshot at full size and as a thumbnail beside the bar pictures and go down the
   rows of `<UC>/references/bar.md`. Publish it as a draft either way.
4. At the bar: go on. Below it: read the brief and the card as the builder did. If they did not ask for what
   is missing (the usual cause), rewrite the brief and the cards it changes, and start this direction again
   with a fresh builder. If they did, send the same builder back once with the weakest row named.
5. Still below the bar after the second look: show the owner the screen and what you see, and ask before
   building the rest. Write the result of the check in `PROGRESS.md`.

## 4 The other concepts

1. The other directions, three builders at a time, with the same message. Look at each first screen as it
   returns and publish it as a draft at once, with its small picture as `about.NN.shot` (Commands, Drafts). No concept is shown with a placeholder where
   its picture goes.
2. Capture the "All concepts" strip and look at the thumbnails side by side. Two that share a carrier and a
   layout are one direction: send one back once, saying what to change, or replace it with a new card under a new
   id. Deliver fewer than the owner asked for only when the replacement fails too, and say so under `"cut"`. Move a
   cut direction's files to `P/round-R/cut/vNN/`, drop it from `round.json`, and never renumber or reuse an id.
3. Write `"cut"` and, where the usual questions do not fit, `"ask"`. Assemble with `--final`, run the target checker with `--final`,
   report as [SKILL.md](SKILL.md), Report, and stop. With `--through`, go on to the build without stopping.

## 5 Build

After the owner's answer. Record their words per direction in `P/round-R/feedback.md`. Set `round.json` to
`"stage": "build"` with the surviving directions under their original ids and all three screens. Message each
surviving direction's builder at stage `build` with the owner's words on it, three at a time; a builder that
can no longer be addressed is replaced by a fresh one, which reads `notes.md` first. Publish each ready
direction as a draft while the next ones build.

## 6 Critique

Capture every compare strip. Then one fresh critic with the message in [roles.md](references/roles.md),
Critic. It writes `P/round-R/critique.md`.

## 7 Decide and finish

1. Check each finding on the real screen before accepting it. Write `P/round-R/decisions.md`, one section per
   direction, about 75 words each: the verdict, the two to six changes accepted, biggest first, the do-not-touch
   list, and each rejected finding in a line.
2. A direction the critic says to rebuild gets a new card and a fresh builder from its first screen, once. If
   it is still below the bar, cut it or show it as a draft with the reason.
3. Message each builder at stage `finish`, three at a time. One pass.
4. Look at the old and the new screenshot of every changed screen. In `round.json`, set
   `"review_status": {"NN": "reviewed"}` for each direction with no open defect; the rest stay Draft, and their
   defects stay in `known_issues`.
5. Final assembly and the target checker, both with `--final`. They prove the declared files exist, not that the
   round looks right: look at the overview, every board and every compare strip.

## 8 Handoff

Report as [SKILL.md](SKILL.md), Report. Name any skipped step, and state a cost or a time only when it was
measured. Keep `P/round-R/feedback.md` and `P/extraction.md` for [next-round.md](next-round.md).

## Rules that hold

- A step is done when its files exist and the lead has looked at them; an agent's report is a claim.
- A draft assembly lists only directions the lead has looked at. A builder never publishes.
- Write only inside `OUT`, `P` and `SCR`; in a lab, `OUT` is `src/explorations/`. Commit nothing unless asked.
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
# --strings presses the screen's controls after the captures and reports each string as shown, behind a
# named press, not shown, unreachable or missing; only the first two pass.
node <SK>/scripts/screen-shot.mjs --batch <SCR>/screens.json --strings <P>/round-R/strings.json --verify
# Pages and strips. Jobs: [{"url":"…","out":"/…/strip.png","width":1600,"height":2500,"selector":"#compare-today","settle":8000}]
node <SK>/scripts/page-shot.mjs --batch <SCR>/pages.json
# ui-craft's floor checks: targets, overlaps, contrast. Saves first-<w>.png in DIR, or with several screens
# in DIR/NN-<name>/.
node <UC>/scripts/check.mjs <screens> --quick --widths W --out <SCR>/check
# Drafts: the target's assembler (a lab: design-lab/assemble-round.py) with only the ids the lead has looked at
# (--ready "" before any builder returns; no --ready while round.json has no variants). --final takes no ready list.
python3 <SK>/scripts/assemble-standalone.py <P>/round-R/round.json --draft --ready 01,03 --keep-previews
python3 <SK>/scripts/assemble-standalone.py <P>/round-R/round.json --final
python3 <SK>/scripts/check-standalone.py <P>/round-R/round.json --final      # a lab: design-lab/check-round.py
```

## Traps

- A page of 20 or more live phones hung `page-shot.mjs`. Use `file://`, `--settle 8000` and a time limit
  (`perl -e 'alarm 150; exec @ARGV' …`).

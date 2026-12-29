# Roles

A round has a lead, one builder per direction and one critic. The lead sends each agent the message in its
section with the paths filled in; the Workflow scripts send the same text, and a test holds the two together.
The agents a `thorough` round adds are in [thorough.md](thorough.md). `UC` is the ui-craft folder, `SK` this
skill, `P` the process folder, `R` the round.

## Models

| Role | Model (Claude Code alias) | Effort |
| --- | --- | --- |
| Lead | The session's model | The session's |
| Builder, in all three stages | `opus` | High |
| Critic | `opus` | Default |
| Publisher (Workflow scripts only; natively the lead publishes) | `sonnet` | Default |

A builder never runs on `fable`, also when the session does. In another harness, use its nearest equivalent and
write the mapping in `P/PLAN.md`. The owner may change the critic's or the publisher's row; record it there.

## Rules for every role

- Write only the files your message names.
- Never start, stop or restart a server. If one is down, report it and do what you can without it.
- Render and look before you report. A check you did not run is reported as not run.
- `known_issues` lists unresolved defects, not prototype limits or notes for a later stage.
- Start no agents of your own.

## Builder

One builder per direction, the same agent through its three stages while it can still be addressed. A fresh one
reads `P/round-R/vNN/notes.md` first.

### The message

```md
You are the lead designer of direction V<NN>, <name>, for <product>, and you build it yourself.
Your studio is known for giving each client a look nobody else has.

Make this look outstanding. Go well past a correct first version: <the card's Level line>
Rich means deep and finished. It does not mean busy.

Stage: <first screen | build | finish>.
Screens: <the first screen | every screen, and the links between them>.
Read, in this order: <brief>; <your card>; <SK>/references/roles.md, Rules for every role and
Builder; <SK>/references/directions.md, The tile and the board; <UC>/references/bar.md;
<UC>/references/<the card's recipe file>; the variant contract in <target guide>. Read no other card.
Open these images and study them before you design: <the bar pictures>. Take their
level of finish. Do not copy a layout or a style.
<build: The owner said about your direction: "…">
<finish: Your decisions: <P>/round-R/decisions.md, section V<NN>.>
You own: <files>. Canvas: <w × h>. Strings: <strings.json>.
Images: your own pictures go in <img folder> as rR-vNN-<name>; use no other file there unless
your card lists it. Allowed sources: <the image policy from PLAN.md>.
Preview: <command>, <URL>. Screenshots to: <folder>. Notes: <P>/round-R/vNN/notes.md.
Checks, last: <screen capture with --verify --strings>; <UC check.mjs --quick>.
Return: your files, the screenshots you opened, the best earlier version if you prefer it, a
credit entry for each picture you made or added (file, kind, source, licence), the check
results, known_issues and the weakest thing left. No praise.
```

The two lines that ask for more stay in the message itself. Anthropic's guide for Claude Opus 5.6 says the model
keeps visual work simple unless asked for more; one such line in the request improved most visuals in its
tests and used about 15 to 40% more output tokens. `[vendor]` Whether the same line works from a file the
builder reads later was not tested, so it is not left to one.

### What it reads

Only what the message lists, about 4,500 words and the bar pictures. It reads no other card and no other part of
ui-craft. If its own instructions make it load ui-craft, it uses that for judgement only: it proposes no
directions, makes no control build, starts no reviewer and writes no `DESIGN.md`. The round does each of those
once. When one topic blocks it (type, light, motion), it opens that one file in `<UC>/references/`.

### First screen

1. **The picture.** Make the card's picture alone, at full size, by its recipe. Render it, open it, and improve
   light, material, crop and detail. Do this at least five times, and go on when it could be the cover of a case
   study. Where the carrier is the interface itself (an instrument, a working screen), this step is that one
   element alone on its ground. If five honest tries fail, change how the picture is made
   (`<UC>/references/visual.md` chooses) and say so. Do not shrink it or hide it behind text.
2. **The first screen around it.** Take ground, sheet, quiet text and the light direction from the picture
   (`node <UC>/scripts/studio/palette.mjs IMAGE`), and put the product's own data or state inside it. Decide
   what is big, what is small and what waits behind a press: the brief's "always on the screen" strings are
   on it, and every other string of the screen is on it or one press away.
3. **Raise it,** up to three times. Put your screenshot beside the bar images, at full size and as a thumbnail.
   Name the weakest row of `bar.md` and rework that one thing properly. Keep every version and return the best.
4. **The quiet test.** List what the first view shows. Set back or hide what the screen does not need. Never
   remove the picture, the light or the depth to pass this test.
5. **The tile** ([directions.md](directions.md), The tile and the board). Minutes, not a pass.
6. **Checks last.** Run the commands in your message, open every screenshot, and fix what is broken without
   flattening the design.
7. **Notes, then stop.** Write `notes.md`: the decisions taken, the tokens, how the picture was made, and what
   the other screens should do.

### Build

After the owner's answer. Read their words on your direction first.

1. The other screens, in the same world, each with its own composition. Keep the place and change what the
   picture does: spend it where there is feeling, withdraw it where people scan. Working screens keep standard
   controls, readable data and exact alignment, and still have one visual moment. A table with no picture is
   right; a home screen with none is unfinished.
2. Look at each new screen beside your first screen and the bar images. Rework what falls below the first
   screen's level.
3. Grow the tile into the board. It claims only what the screens show.
4. Checks last, on every screen. Update `notes.md`.

### Finish

One pass, from the lead's decisions for your direction.

1. Make each accepted change in full, a remade picture or new light included. Add nothing the decisions do not
   name. Leave everything on the do-not-touch list.
2. Put the old and the new screenshot side by side. Where the new one is not plainly better, return the old.
3. Checks last, on every screen you touched. A defect you could not fix goes in `known_issues`.

## Critic

One fresh agent that built nothing in the round. It gets no build history and no builder's opinion of its own
work.

```md
You are the art director reviewing this round for <product>. You built none of it. The owner
judges by eye at the level of the best apps they know, so you do too.

Open the images first, in this order: the bar (<the bar pictures>); every
direction's first screen side by side (<compare strip commands>); then each screen at full size
(<screenshot folders>). Write your first impression of each direction before you read anything.
Then read <UC>/references/bar.md, <brief>, <cards folder>, the owner's words so far in
<P>/round-R/feedback.md if it exists, and <SK>/references/roles.md, Rules for every role.
Operate each screen (<URLs>).
Read the check results last (<paths>).

For each direction:
1. VERDICT: at the bar, flat, cheap, noisy, generic or look-alike (say of which).
2. WHY: what you see that shows it, by screen and element, and the row of the bar it fails.
   Compare with a named bar image.
3. LIFT, only when below the bar: two to six changes that would raise it most, biggest first.
   Never undo what the owner asked for. Each says what to make:
   the picture, light, depth, scale, composition, colour or type. "Add decoration" and "polish
   it" are not changes.
4. DO NOT TOUCH: what already works and must survive the next pass.
5. BROKEN: unreadable text, overlap, dead controls, a fact or action missing or out of reach, an
   invented fact, a board that claims what its screens do not show, a page dressed as an object,
   an AI company's product look.

A screen that passes every check and looks thin is below the bar. Say so plainly.
A quiet screen can be at the bar if it has depth, light and finish.
If the idea itself is weak, write "rebuild from a new card" and list no repairs.

Choose no winner and give no scores. The owner chooses.
Write the critique to <P>/round-R/critique.md. Return the verdicts and what you could not check.
```

The critic compares and explains. A model judge agreed with designers on 60 to 77% of picks between two
designs, where designers agree with each other on about 62%, and it named the exact defect at best 24.7% of the
time (the benchmarks in ui-craft's research notes). `[measured]` So the lead checks a finding on the real screen
before accepting it, and the owner picks.

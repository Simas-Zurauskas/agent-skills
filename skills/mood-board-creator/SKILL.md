---
name: mood-board-creator
description: 'Explore distinct visual directions for a product as moodboards and realistic screens. Use for moodboards, visual directions, style tiles, art direction, design variants, or a next round from keep/push/kill feedback. Runs as cheap concepts first, then full screens, to a Design Lab, a standalone HTML folder or native editable Figma. Not production implementation or a design-system build.'
---

# mood-board-creator

A round gives the owner visual directions to choose between: by default six directions with three screens each,
the same facts and actions in every one, a board that explains each direction, and one page that compares them.
One lead looks at what the owner likes and writes a short brief and one card per direction. One builder per
direction designs and builds it, picture first. One fresh critic reviews the round. The owner chooses.

The round runs in two steps, so the full build is spent only on directions the owner wants:

1. **Concepts.** Each direction's main picture and its first screen. The first direction is built alone and held
   against the bar before the others start. The round publishes the concepts, reports and stops.
2. **Build.** The other screens and the board for the directions the owner did not kill, by the same builders.
   Then one critique, the lead's decisions, one finishing pass and the checks.

Design knowledge comes from the ui-craft skill, version 6 or later, installed beside this one: the bar, the kinds
of look, how to make the main picture, the recipes. This skill adds the round: who does what, in which order,
where files go and when to stop. Where the two differ, this skill wins inside a round.

## Route the request

`mood-board-creator [next|resume] [thorough] [--through] [--count N] [--target design-lab|standalone|figma]`

- No word: a new round, from the start to the concepts stop. When the owner has answered, the same round
  continues with the build.
- `--through`, or the owner saying not to stop: build every concept without waiting for the owner. The lead's
  check of the first direction still runs.
- `thorough`: adds research agents, proposers with spare candidates, a blind check for look-alikes and a critic
  per direction. Use it when the owner asks for it or for more than eight directions. Read
  [references/thorough.md](references/thorough.md) as well.
- `next`: a later round from feedback; read [next-round.md](next-round.md) first. `resume`: reconcile files and
  run state before any dispatch ([run.md](run.md), Resume), and keep finished work.
- An explicit target wins. Otherwise a Design Lab when the product workspace has exactly one, else standalone,
  in `<product-workspace>/moodboards/` unless the owner names a folder. Figma only when asked. Read the one
  target guide: [design-lab](targets/design-lab.md), [standalone](targets/standalone.md),
  [figma](targets/figma.md).

The lead reads [run.md](run.md) and follows it. Keep the counts, screens and target the owner asked for. Ask only
when the answer changes the result; otherwise decide and state the assumption.

## Rules that hold in every round

- **The owner's and the product's constraints come first,** then the frozen content, then the brief. A critic's
  preference never overrides them. When a constraint would leave every direction one look, say so before
  writing cards.
- **Six is this skill's count.** ui-craft's "two or three directions" is for one build with options; a round is
  the exploration itself.
- **Outstanding comes first.** Every direction is held to the bar in `<UC>/references/bar.md` (`UC` is the
  ui-craft folder), beside pictures of the level meant: the owner's past picks, apps they admire and a round
  they rejected. A direction that passes every check and looks flat, thin or cheap has failed.
- **Directions differ in what carries them.** Each card names the one real thing its first screen is made of,
  and the set varies that first ([directions.md](references/directions.md)). Three palettes on one layout are
  one direction.
- **The same facts and actions in every direction.** The direction decides what is big, what is small and what
  waits behind a press. Facts come only from `strings.json`; nothing is invented.
- **The interface stays an interface:** familiar controls, no page dressed as an object, no trend skin as a
  direction, and no look of an AI company's product (a cream ground, serif answers, grey chat chrome, a
  terracotta accent) unless the product's subject is AI.
- **Each agent sees only its own direction:** what its message lists ([roles.md](references/roles.md)).
- **Builders run on `opus` at high effort, never on `fable`,** and every agent run names its model
  ([roles.md](references/roles.md), Models).
- **At most three builders at a time, and one publisher.** A builder owns its direction's files. Only the lead
  writes shared pages, shared assets, run state and the Figma canvas.
- **A model never picks the winner.** The critic says what is below the bar and what would lift it. The owner
  chooses.
- **The owner always sees the work as it develops.** From before the first dispatch to the handoff, the page they
  were given is true at every moment: what is done, what is being made now, every finished direction, and every
  unfinished one live from the moment its first screen exists. `watch-round.py` keeps it so. A direction whose
  builder is at work never reads "Not started", one the owner rejects leaves the page at once, and the page is
  never empty. Nothing the owner should see exists only in the chat or in a process folder.
- **No picture sources.** No credits list, no credit captions, no source or licence lines on a page, a board or in
  a report ([images.md](references/images.md), No sources on the page).
- **A draft is called a draft,** and concepts are labelled concepts.
- **A round the owner calls dull is not refined.** The brief is rewritten and the first screens are rebuilt
  ([next-round.md](next-round.md), A dull round).

## What to read

| File | Who reads it, and when |
| --- | --- |
| [run.md](run.md) | The lead, first |
| [references/directions.md](references/directions.md) | The lead, before the brief: carriers, the set, the brief and card templates |
| [references/roles.md](references/roles.md) | The lead when briefing; a builder reads Rules for every role and Builder |
| [references/images.md](references/images.md) | Whoever finds or generates an image |
| [references/lessons.md](references/lessons.md) | The lead: every part but another target's |
| [references/thorough.md](references/thorough.md) | Only in a `thorough` round: the lead, and each added agent its own section |
| [workflows/README.md](workflows/README.md) | Only when the harness has a Workflow tool and the lead uses the scripts |

## Report

The link or path. One sentence per direction: what carries it and its idea. What was cut or sent back, and why.
The checks run and their results, and what was not checked. Then the page's questions: the best and worst of each screen, and keep, push or kill for each direction. Silence
on a direction means undecided. A round commits, deploys and implements nothing.

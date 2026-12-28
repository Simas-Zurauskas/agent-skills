---
name: mood-board-creator
description: 'Explore distinct visual directions for a product as moodboards and realistic screens. Use for moodboards, visual directions, style tiles, art direction, design variants, or a next round from keep/push/kill feedback. Runs as cheap concepts first, then full screens, to a Design Lab, a standalone HTML folder or native editable Figma. Not production implementation or a design-system build.'
---

# mood-board-creator

A round gives the owner visual directions to choose between: by default six directions with three screens each,
the same content in every one, a board that explains each direction, and one page that compares them. It runs in
two steps, so the full build is spent only on directions that are different and wanted:

1. **Concepts.** Eight candidates (the count plus two). Each is one finished hero screen and a style tile. A
   check on the rendered screens removes look-alikes. The round publishes them as concepts, reports and stops.
2. **Build.** The other screens and the full board for the candidates the owner did not kill, up to the count. Then
   one independent critique and a rework or repair of what it finds.

Design judgement comes from the ui-craft skill, version 5 or later, installed beside this one. This skill adds
the round: who proposes, what gets built, how difference is checked, where files go. Where the two differ, this
skill wins inside a round.

## Route the request

`mood-board-creator [next|resume] [thorough] [--through] [--count N] [--target design-lab|standalone|figma]`

- No word: a new round, from the start to the concepts stop. When the owner has answered, the same round
  continues with the build.
- `--through`, or the owner saying not to stop: build those that pass the check, up to the count, without waiting.
- `thorough`: adds a critic per direction and a second distance check on the finished screens.
- `next`: a later round from feedback; read [next-round.md](next-round.md). `resume`: reconcile files and run
  state before any dispatch ([run.md](run.md), Resume), and keep finished work.
- An explicit target wins. Otherwise a Design Lab when the product workspace has exactly one, else standalone,
  in `<product-workspace>/moodboards/` unless the owner names a folder. Figma only when asked. Read the one
  target guide: [design-lab](targets/design-lab.md), [standalone](targets/standalone.md),
  [figma](targets/figma.md).

The lead reads [run.md](run.md) and follows it. Keep the counts, screens and target the owner asked for. Ask only
when the answer changes the result; otherwise decide and state the assumption.

## Rules that hold in every round

- **The owner's and the product's constraints come first,** then the frozen content, then the brief. A critic's
  preference never overrides them. When a constraint would leave every direction one look, say so before
  proposing.
- **Six is this skill's count.** ui-craft's "two or three directions" is for one build with options; a round is
  the exploration itself.
- **Beautiful comes before different.** Every direction meets [The bar](references/directions.md): depth, one
  outstanding visual, character, one world, professionalism, restraint. Builders and critics judge it first,
  beside real screens the owner admires.
- **Directions differ in structure, not only in colour.** Each slot has a declared distance from the category's
  usual screen ([directions.md](references/directions.md), The ladder), and the difference is checked on renders.
- **No direction looks like an AI company's product** (Claude, ChatGPT, Perplexity: a cream ground, serif
  answers, grey chat chrome, a terracotta accent) unless the product's subject is AI. Those products are not
  quality references either.
- **Every direction shows the same content:** the strings in `strings.json`, the same blocks and controls.
- **Each agent sees only its own direction:** what its role's Gets lists in [roles.md](references/roles.md).
- **ui-craft's setting does not quieten a round.** A round shows what the product could look like, so its app
  screens carry the direction's full depth and character.
- **Builders use ui-craft for judgement only** ([roles.md](references/roles.md), Tile builder).
- **At most three builders at a time, and one publisher.** A builder owns its direction's files. Only the lead
  writes shared pages, shared assets, run state and the Figma canvas.
- **Every agent run names its model** ([roles.md](references/roles.md), Models). None takes the session's model
  by default.
- **A model never picks the winner.** The distance judge compares, the critic says what is below the bar
  and why, the owner chooses.
- **The owner always sees the progress.** From before the first dispatch to the handoff, the page they were given
  shows what is done, what is being made and every direction finished so far ([run.md](run.md), Before the round).
  It is never empty.
- **A draft is called a draft,** and concepts are labelled concepts.

## What to read

| File | Who reads it, and when |
| --- | --- |
| [run.md](run.md) | The lead, first |
| [references/directions.md](references/directions.md) | The lead and proposers: frame, ladder, proposals, selection, cards, tiles, the distance check |
| [references/roles.md](references/roles.md) | The lead when briefing; each agent reads its own section |
| [references/images.md](references/images.md) | Only when the brief lists an image to make or find |
| [references/lessons.md](references/lessons.md) | The lead: every part but another target's |
| [workflows/README.md](workflows/README.md) | Only when the harness has a Workflow tool and the lead uses the scripts |

## Report

The link or path. One sentence per direction: its slot and its bet. What the distance check cut, and why. The
checks run and their results, and what was not checked. Which images are generated or stock. Then the cover's
questions: the best and worst of each screen, and keep, push or kill for each direction. Silence on a direction
means undecided. A round commits, deploys and implements nothing.

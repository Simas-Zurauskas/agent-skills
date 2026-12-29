# Later rounds: converging from feedback

Round 1 goes wide. Later rounds narrow: fewer directions, deeper execution, and the questions only the survivors
raise. The procedure is [run.md](run.md)'s, with the new round number `R` in every prefix (`rR-vNN`); what changes
is the brief. `[practice]` marks this skill's own rounds, judged by one owner with no control runs.

## 1 Turn the feedback into decisions

Read the best and worst picks per screen first. They outrank a direction's keep, push or kill when the two
disagree, for example a killed direction whose screen was picked best. Ask the owner about each such conflict
before writing the brief. Then write `P/round-R/feedback.md`, one row per previous direction:

| Direction | Best and worst picks | Verdict | What they said | Steal from it | Decision for this round |
| --- | --- | --- | --- | --- | --- |

| Feedback | Decision |
| --- | --- |
| Kill | Drop it. Give any named steal (a colour, a progress form, how a total is set) to a survivor |
| Push | The idea stays and the execution changes. Write what was wrong in the owner's words, then the change to the card |
| Keep | Preserve it within the existing scope. More screens, edge states, another mode or motion need the owner to ask |
| Not mentioned | Undecided. Record that, and neither kill nor promote it |
| Best of a screen | That screen is the reference for its kind in every survivor: a binding row in the brief with the screen, the file to open and what to take (structure and level, never palette or medium) |
| A round-wide "never" | The narrowest rule that protects it, under "Fixed by the owner" in the brief. Replace any parent image that breaks it |

Thin feedback: ask two or three pointed questions ("V04 or V06 for the black-and-white family?"), not a
questionnaire.

Remake the bar pictures before the brief: the kept directions' screens join the picks, and the killed ones
are the rejected sheet.

## 2 A dull round

When the owner calls the whole round dull, flat, cheap or ugly, do not refine it. One round took 2 h 40 min to
build and was called dull; one rewritten brief and a 27-minute pass fixed it. `[practice]` One case.

1. With no reason given ("not very good"), ask two multiple-choice questions before writing anything. The
   first: what felt most wrong, with options naming the causes you can see (flat, thin, gimmicky, trend skins,
   noisy, all alike). The second: which apps have the feel they want (three or four families). In one recorded
   case those two answers rewrote the round's rules, and the next round held the owner's favourites.
   `[practice]`
2. Remake the bar pictures: the apps picked, and this round as the rejected sheet.
3. Find the cause in the brief and the cards, and rewrite them. The fix is in what they ask for, not in more
   rules:

   | What the round shows | Likely cause in the brief | Rewrite |
   | --- | --- | --- |
   | Pale sheets, small text, empty lower halves | "Take something away" read as the main rule | Name each card's picture and its size on the first screen |
   | Big type on flat colour | The picture was optional, or bans removed the alternatives | A carrier and a recipe on every card; cut the bans to eight traps with replacements |
   | Glow, glass and gradients everywhere | "Richer" asked for with no recipe | One light source and one material per card |
   | Fine pictures over a generic app | Picture and interface described apart | The card says which fact lives in the picture and where the colours come from |
   | Every sentence visible, everything ruled | Strings read as a display list | Fewer `show` strings; the priority order says what is big |
   | Directions that feel related | One carrier or one kind of picture across cards | Change carrier and light per card, not palette |
   | A costume | A metaphor applied to the controls | Keep the idea in the picture and the light; controls stay standard |

4. Run the round again from [run.md](run.md), 3 The first direction, with fresh builders and the same ids. The
   old round stays on its page.

## 3 Shape the round

- Count: the survivors, plus the hybrids the feedback asks for. Do not pad with new directions unless the owner
  asks for fresh ones; more than six is fine when the owner asks.
- Hybrids: write the one sentence that makes both parents' parts necessary, and put it on the card and board as
  the hybrid's Mix. Without that sentence, do not merge: pick one parent and push it. A client combining the
  parts they liked from two options is how "Frankenstein" solutions happen, in one designer's account of client
  work. `[practice]`
- Shared axes: when a best-of-screen reference binds every survivor, write in the brief which axis is now
  shared, and name the axes the survivors still vary on purpose. Otherwise the survivors become siblings.
- Element by element: decide type first, then colour, then imagery, each against the surviving central idea, as
  one studio runs its decision sessions. `[practice]`
- Boards: a survivor states Keeps and Changes; a hybrid states its Mix.
- Scope: the screen set stays as it was. When the owner adds a screen, write its strings first and keep one
  previous screen as a comparison control.
- The brief changes only where feedback proved a line wrong or missing. Each card's questions to the owner are
  answered or carried into the new cards.
- Concepts: a round that adds new directions runs them through [run.md](run.md), steps 3 and 4. Survivors and
  hybrids go straight to the build, with fresh builders that read the parent's `notes.md` and open its screens.
- Files: survivors keep their ids. Copying a parent into new `rR-vNN` files renames selectors and keyframes
  only, never image paths; the checkers fail a missing image.
- Family rounds, when the owner loves one or two directions: one round per parent. Its slots are two `near` (the
  parent perfected, or in another light), three `mid` (a neighbouring idea in the same world) and one `far`. To
  get a second strong direction from a kept one, change the light before the layout: in one case a relit copy
  of a picked page was picked too, from a 221-word brief. `[practice]` A fence per family (photography only,
  painted media only) keeps families from drifting into each other; a blends round runs only when asked. The
  `about.NN.idea` names the parent.

## 4 History

When the owner keeps a direction, add a dated line for it under History in `P/PLAN.md`: name, carrier, kind of
look, palette family, faces, composition. Before writing the next cards the lead reads those lines, so new
directions differ from the recent ones.

## 5 The last round: hand-off

When one direction wins, write `P/extraction.md`, the seed of a design system:

- tokens: colour roles with contrast pairs, the type scale, spacing, radii, motion;
- the components the screens already imply;
- the carrier and how it is made: the recipe, the source files, the values that worked;
- the owner's constraints and the product distinctions that must survive;
- open issues for whoever implements it.

ui-craft builds from this file as an existing design; in a Design Lab, `theme.css` takes its values from it. It is
not an implementation. Keep `extraction.md` and every round's `feedback.md` in the repository that holds the
design system (commit only when asked): they are the only record of why this direction won.

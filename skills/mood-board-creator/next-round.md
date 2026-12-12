# Later rounds: converging from feedback

Round 1 goes wide. Later rounds narrow: fewer directions, deeper execution, and the questions only the survivors
raise. The procedure is [run.md](run.md)'s, with the new round number `R` in every prefix (`rR-vNN`); what changes
is the brief.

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
| A round-wide "never" | The narrowest rule that protects it, in the frame's never-rules. Replace any parent image that breaks it |

Thin feedback: ask two or three pointed questions ("V04 or V06 for the black-and-white family?"), not a
questionnaire. When the owner rejects a round without a reason ("not very good"), ask two multiple-choice
questions before writing anything. The first is what felt most wrong, with options naming the causes you can see
(gimmicky, not rich enough, trend skins, layouts all the same). The second is which apps have the feel they want
(three or four families). Rebuild the quality-bar sheet from the apps picked. In one recorded case those two
answers rewrote the round's rules, and the next round held the owner's favourites.

## 2 Shape the round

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
- The frame changes only where feedback proved a rule wrong or missing. Each board's open questions are
  answered or carried into the new cards.
- Concepts: a round that adds new directions runs them through the concepts step ([run.md](run.md),
  3 Concepts). Survivors and hybrids go straight to the build.
- Files: survivors keep their ids. Copying a parent into new `rR-vNN` files renames selectors and keyframes
  only, never image paths; the checkers fail a missing image.
- Family rounds, when the owner loves one or two directions: one round per parent. Its ladder is two `near` (the
  parent perfected, or in another light), three `mid` (a neighbouring idea in the same world) and one `far`. A
  fence per family (photography only, painted media only) keeps families from drifting into each other; a blends
  round runs only when asked. Builders open the parent's screens, and the cover links the parent's section.

## 3 History

When the owner keeps a direction, add a dated line for it to the history in `P/frame.md`: name, palette family,
faces, composition, signature. Before the next selection the lead reads those lines for ui-craft's history check
(`<UC>/references/contract.md`, Checks before build), so new directions differ from the recent ones.

## 4 The last round: hand-off

When one direction wins, write `P/extraction.md`, the seed of a design system:

- tokens: colour roles with contrast pairs, the type scale, spacing, radii, motion;
- the components the screens already imply;
- the signature rules;
- the owner's constraints and the product distinctions that must survive;
- open issues for whoever implements it.

ui-craft builds from this file as an existing design; in a Design Lab, `theme.css` takes its values from it. It is
not an implementation. Keep `extraction.md` and every round's `feedback.md` in the repository that holds the
design system (commit only when asked): they are the only record of why this direction won.

# The direction contract

Contents: the contract, the constraint budget, the project's range, the signature, from brand to interface, checks
before build, the control build, build order, afterwards.

Read this after choosing a direction ([direction.md](direction.md)), and when placing a new screen in a project that
already has one. It turns the direction into a written system, checks it before code, and tests the result against a
build made without this skill.

## The contract

Before code, write the chosen direction into the project's `DESIGN.md` (template in
[../templates/DESIGN.md](../templates/DESIGN.md)): about 150 to 250 words of prose plus tokens. Prose first, tokens
second: a description of intent steers a model more than bare values, and a specific reference steers more than a
list of adjectives. `[practice]`

It states:

- the carrier, how it is made and the kind of look ([direction.md](direction.md), The carrier);
- the central idea, and the default arrangement it refuses;
- the scene, and where the light comes from;
- the type roles;
- the colour strategy, and each colour role with its value, taken from the carrier where there is one;
- shape and depth, or what is rich instead when the design is flat;
- the imagery logic, and what a plain list looks like;
- how the product moves, in three words;
- the voice, as a persona with a job ("your concierge's concierge: fluent, attentive and calm under pressure");
- the signature, where it lives and where it must not spread;
- the range (The project's range, below);
- a short Do and Don't list, each line specific to this direction and with its reason ("Wine red only on the primary
  action and the monogram; its rarity is what makes it read as ours"). A long list means the direction is still
  vague.

Every open slot gets a value: the palette as hex or OKLCH values, the radius, the type character and letter spacing,
the section order, the button transition. Where a picture will be made, the colours are provisional and are replaced
from the finished picture (Build order). A generator reproduces what a prompt fixes and drifts on what it leaves
open. Rebuilt from the same prompt, four builder sites kept the specified headline and fonts every time, while
unspecified details drifted. `[measured]`

Values come from the subject, not from a table of "premium" defaults. `[practice]`

## The constraint budget

Before code, write down how many colours there are and what each one means; one type family, or two with the reason;
a fixed set of sizes; a case rule; and one permitted break per screen. A value outside the budget needs a sentence
of reason. `[practice]`

Constraints help creativity on average: a meta-analysis of 111 studies found a significant positive relationship.
`[measured]`

## The project's range

Record three settings in `DESIGN.md`: low, mid and high ([SKILL.md](../SKILL.md), How loud this screen is). For
each, set five dials. `[converged]` Three studios' identity systems each set such a range.

| Dial | What to set for each setting |
| --- | --- |
| Picture and signature | The picture each kind of screen gets, within its budget, and how much of the signature shows where there is none (The signature, below) |
| Colour intensity | The share of the screen the accent may take; the background treatment |
| Type contrast | The ratio of display to body size; whether the display face appears at all |
| Motion budget | What may move, and how much ([motion.md](motion.md), Defaults) |
| Voice register | How the persona's tone shifts with the setting and the user's state |

- Make one reference screen for the quietest setting and one for the loudest, and place each new screen between
  them. `[practice]`
- Name the product's expressive moments (milestones, first run, completion): the few places where friction is kept
  for character. Everything else stays efficient. `[practice]`
- Spend the most craft on what repeats most: icons, row layout, number setting, the primary button. For a
  food-logging app used three times a day, one studio redrew more than 450 icons on one grid. `[practice]`

## The signature

One per product. It is the trace of the carrier on the screens that do not show it. Candidates come from the
excavation ([direction.md](direction.md), The subject's world): an existing component, a historic mark, a personal
artefact, a measured habit of the trade. Promote something users already recognise before inventing a symbol.
`[converged]` A fundraising platform's symbol grew from the progress indicator it had always shown; a racing
driver's site is built on his helmet livery.

Give it three strengths:

| Strength | Where | Example |
| --- | --- | --- |
| Hero | The first screen of a high page | The helmet on Lando Norris's opening portrait |
| Supporting | A layout device, a frame around the primary action, a divider | The Mews M framing calls to action |
| Quiet | Texture at low contrast | Contour lines shaped like the helmet livery, `#CBCBB9` on `#F8F8F3` |

`[practice]` One designer's teardown of one Site of the Year.

- Carry it into the surfaces most builds forget: the empty state, the 404, loading, success, the email footer.
  `[practice]`
- **Attribution test.** Crop the signature out of context, with the logo hidden. Would someone who knows the
  category name this product, or say "a product like this"? If the second, it is category-generic: strengthen it or
  change it. `[practice]`

## From brand to interface

Each layer of the brand fixes a decision in the interface. `[practice]` Studio accounts, 2024 to 2026.

| Brand layer | Interface decision |
| --- | --- |
| Central idea | The three or more system choices it fixes; whether any surface may carry it as a mechanic |
| Symbol | A layout grammar: frames, dividers, progress, the container of the primary action (the Mews M frames calls to action) |
| Type | One family that spans dense UI and display, chosen for sizes and tonal range, then voice |
| Colour | A strategy plus a tonal ladder to dial intensity per setting; the accent kept for actions, signature and focus |
| Imagery | One photographic or drawing logic per kind of subject (MacroFactor: food "with clarity and restraint", workouts as "bodies in motion") |
| Motion | Behaviour that expresses the idea: timing, transitions, responsiveness, density, rhythm |
| Voice | A persona with a job; tone shifted by audience and the user's state; clarity over wit |
| Expressive moments | A short list of where character may cost friction |

## Checks before build

1. **Hand check**, only when directions were dealt. Describe the planned first screen in one plain line without
   looking at the hand, and compare. "Headline and blurb on the left, form or card on the right" is the skeleton
   models fall back to: if you drifted to it without a reason, change the layout; if you left the hand because it
   made a weaker page, keep the departure and say why. Do it on the plan and again on the first render. `[practice]`
2. **Default check.** Put the contract next to the default build ([direction.md](direction.md), The category's poles
   and the tension). Anything identical, where the brief left the choice open, gets replaced. Say what changed.
   `[practice]`
3. **Neighbour check.** Would a neighbouring product in the same category get this exact combination? If yes, change
   one decision and say which. `[practice]`
4. **History check.** If this project, sibling projects or your memory record earlier directions, the new one
   differs from the recent ones on at least three axes (carrier, composition, palette family, type voice,
   containment, signature). Nothing recorded yet: skip it. `[practice]`

## The control build

**When**: a new direction on a mid or high surface. Otherwise, picture the build an agent without this skill would
make, and hold yours to its finish.

**When you cannot start an agent**: skip the control build. Do not build the control yourself, because you have read
this skill and the control must not have. Picture the plain build as above, and say in the report that no control
was built. `[practice]`

**How**:

1. A fresh agent with no design skill builds the same brief with the same content, in one pass. Say "load no design
   skill" in its brief; a project's always-loaded instructions may tell it to load this one.
2. Render both builds with `check.mjs` at the same widths.
3. Ask a fresh agent about each build, cold: "Is this a good page for a <category>?" Asked of a photography studio's
   finished site, this question got "a well-made business site and a weak portfolio", because no phone first screen
   showed a photograph. `[practice]`
4. Run the attribution test on yours (The signature, above).
5. Ask "Which of these would a senior product designer ship for this brief?" with the builds in both orders, a fresh
   call each, and count the answer only if it is the same both times. One design leaderboard judges this way.
   `[vendor]`

**Reading the result**:

| Result | Meaning | Do |
| --- | --- | --- |
| The control looks more finished | Finish is short | List what it has that yours lacks (a picture, depth, density of detail, complete sections) and add that level of finish from your own source, without taking its look |
| Yours fails the category question | The skeleton is off | Return to the category's structure |
| Yours fails the attribution test | The character is too weak | Strengthen the signature, type or colour |

Why one extra build is worth it: in four 2026 comparisons, about half the skills tested did not clearly beat
building with no skill. `[converged]` Small samples, one to three runs per arm. The control cost $0.89 and 3.5
minutes a page in the one comparison that reported cost. `[measured]`

A model's pick here is a lead, not a verdict ([review.md](review.md), Choosing between versions).

## Build order

1. The picture, alone, where the budget gives the first screen one ([visual.md](visual.md)).
2. The first screen around it. Render it and look at it beside the bar ([bar.md](bar.md)), or hand it to a fresh
   reviewer, before anything else exists. Most directions are won or lost here, and it is cheap to change now. A
   dull first screen usually means a dull plan: fix the carrier or the light, not the details.
3. Tokens, read from both: colour roles, type scale, spacing scale, radius and shadow scale, motion values. A
   bounded vocabulary the rest of the build picks from. A screen with no picture starts here.
4. The remaining screens and states, from the tokens. A new element enters through the system first, never as an
   inline one-off.
5. The loop in [SKILL.md](../SKILL.md) from step 5: render, raise, repair, finish.

`[practice]`

## Afterwards

The contract is the first version of `DESIGN.md`, not a separate document. Correct it wherever the build ended up
different from the plan, so it describes what exists; a rulebook left as planned ends up defended against reality.
Add a dated line to its history: direction name, palette family, faces, composition, signature. That line is what
the next history check reads. `[practice]` How to write it: ([systems.md](systems.md), Writing DESIGN.md).

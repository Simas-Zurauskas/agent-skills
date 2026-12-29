# Reviewing UI

Contents: evidence first; what eyes are for, and what they are not; what to look at, in order; findings; briefing an
independent reviewer; the solo second look; choosing between versions.

Use this to critique existing UI, to brief an independent reviewer after a build, and to choose between versions. A
review reports; it changes nothing unless the person asked for fixes. On a screen people judge by its look it asks
first whether the screen is flat, cheap or thin and what would lift it, and looks for defects second.

## Evidence first

Review the rendered surface, never the code alone and never the builder's description of it. In one study of five
UI-generation tools, about a quarter of the design intentions the tools stated were not in what they built.
`[measured]`

1. Run `scripts/check.mjs` with `--out DIR` and send its output to a file. At each width it saves the first viewport
   (`first-<w>.png`), the full page in strips (`full-<w>-<n>.png`) and the first viewport with every line of text as
   a grey bar (`mask-<w>.png`); also `forced-<w>.png`, `dark-<w>.png` when the page declares dark, and
   `diff-<w>.png` against `--prev DIR`. Open the screenshots before reading the findings.
2. Operate the page with `scripts/act.mjs`: every control, the keyboard, the scroll, each state you can reach
   (empty, error, loading, long content). Screenshot each state and look at it.
3. Stills hide two things: scroll bars and motion. Look once with scroll bars always visible. Judge motion from the
   frames `scripts/motion.mjs` captures for the load and one interaction, or from a recording, never from the code.
4. Read the brief and `DESIGN.md` if they exist. A review judges the page against its own job and direction, not
   against your taste.
5. For a screen people judge by its look, collect pictures of the level meant: the person's references and past
   picks, strong products in the category ([bar.md](bar.md)). Take their finish, never their layout.

Never judge a full-page capture whole. Images are downscaled before a model sees them: a 1440 × 6000 capture arrives
about 618 pixels wide on recent Claude models (derived from Anthropic's vision docs, 2026-06), too small for body
text or a 1-pixel detail. `[vendor]` Look at the strips instead. To judge a glyph or a small detail, zoom it with
`act.mjs zoom=SELECTOR::file.png`.

If the page cannot be rendered, say the review is incomplete. Do not review from source and present it as visual.

## What eyes are for, and what they are not

A model notices that a page is wrong far better than it can say what is wrong and where. On 660 pairs of a web page
and a degraded copy, the best model picked the degraded copy with 91.1% balanced accuracy but named the broken
principle and its place only 24.7% of the time. `[measured]` Models find overflow and overlap near chance
([floor.md](floor.md), Layout).

So divide the work:

- The script measures defects: overflow, overlap, clipping, contrast, text and target size, layout shift.
- A model's findings are leads. Verify each in the render or the DOM before it becomes a finding.
- Eyes judge the job, the fit to the feeling words, the first read, and the bar.

Model judges are lenient. In the same benchmark one model's raw scores ran 0.808 points above designers' mean scores
on a 1 to 5 scale. `[measured]` Expect any model's verdict on a page, your own included, to run high.

## What to look at, in order

1. **First read.** Five seconds on the first screen: what is this, who is it for, what do I do next? Write down what
   you saw first. Then: does it feel like the words the client used? On a phone, is the main action visible without
   scrolling?
2. **The bar.** Put the first screen beside the pictures of the level meant, full size and as a thumbnail, and give
   a verdict: at the bar, flat, cheap, thin, noisy or generic. Name the weakest row of [bar.md](bar.md) and what
   would lift it. With several screens or directions at hand, compare their first screens as thumbnails and name the
   look-alikes. Size the question to the screen: a table, form, settings or hosted screen is judged against its own
   budget ([SKILL.md](../SKILL.md), How loud this screen is), where no picture is right and the question is whether
   surfaces, alignment and states are finished. A small change is judged only on what it touched.
3. **Job and flow.** Can the person finish the task without guessing? Is anything missing that the task needs, or
   present that it does not? Is it the right pattern for this job?
4. **Hierarchy.** Squint, or open the text-masked copy. Does prominence follow importance? One primary action? Do
   related things sit together? Is anything said twice?
5. **States.** Empty, loading, error, long, few, many. Hover, focus, pressed, disabled.
6. **Floor.** The check output, plus what only operation shows: keyboard order, focus visibility, dead ends.
7. **System.** The inventory: too many sizes, colours, radii or shadows means one-off values. Compare with
   `DESIGN.md` for drift.
8. **Specificity.** Could an unrelated product use this page unchanged? Which choices come from this subject, and
   which are defaults? Scan [tells.md](tells.md) and decide for each hit whether it is earned.
9. **Restraint.** What on the first view could be set back or put behind a press without losing meaning? Never the
   picture, the light or the depth.
10. **Words.** Plain, specific, consistent names, true facts.

## Findings

Report in this order. The first two apply only where step 2 gave a verdict.

- **Verdict**, with what you see that shows it, by screen and element, compared with a named picture.
- **Lift**, when the verdict is below the bar: two to six changes that would raise the screen most, biggest first.
  Each says what to make: the picture, the light, depth, scale, composition, colour or type. "Add decoration" and
  "polish it" are not changes. If the idea itself is weak, say "start again from a new carrier" and list no repairs.
- **Do not touch**: what already works and must survive the next pass.
- **Defects**, each with the fields below.

The verdict comes first because a review that only hunts defects sends back a correct, pale screen. In the design
rounds behind this skill, the pass that raised the owner's verdict followed a critique with located lifts and a
do-not-touch list. `[practice]`

Each defect has:

- **Where**: screen, element, width.
- **Evidence**: the screenshot region, selector or check line.
- **Consequence**: what goes wrong for the person using it.
- **Fix**: the smallest change that solves it, written as an edit ("heading 32px → 24px so the total reads first"),
  not as a grade.
- **Priority**: P0 blocks use or breaks the floor · P1 hurts the task or the direction · P2 visible craft flaw · P3
  polish.
- **Axis**: hierarchy, fit to the feeling words, a row of the bar, finish, or floor.

Name the axis because vague "improve it" feedback often plateaus or reverses after a few turns, while targeted
feedback moves the quality it names (12-turn conversations on ideation, code and maths tasks). `[measured]`

The builder fixes P0 to P2 and does not loop on P3; P3 items stay listed as follow-up polish (OpenAI's design-QA
skill). `[vendor]` How many rounds, and when a round is accepted: ([SKILL.md](../SKILL.md), The loop, step 7).

Rules for findings:

- Prefer no finding to an unsupported one. An empty list is a valid result only for a screen at the bar. A screen
  that passes every check and looks thin is below it: say so plainly. A quiet screen is at the bar when it has
  light, finish and one rich thing.
- No fix removes the picture, the light or the depth. It moves the words, changes the scrim or redraws the part.
- A tell is a finding only when it is unearned here. Familiar fonts, a quiet palette, a list, or the absence of a
  hero on a working screen are not defects by themselves.
- Preference without consequence goes in a short optional note, separate from findings.
- The person's pinned choices and the documented direction are not up for review unless they ask.
- Do not pad to a quota. Give a builder no scores: concrete edits carry more signal than ratings. A trial of the
  skill may score an anchored rubric, kept apart from the findings ([evals/README.md](../evals/README.md)).

End with what was not checked.

## Briefing an independent reviewer

After a new direction or a large build, hand the review to a fresh agent that did not build it. Self-review does not
replace it for anything with a rule. On one open-ended task with rules, a model's second attempt often repeated the
same violation (a preprint on eight models). `[measured]` Anthropic found a sceptical separate reviewer far easier
to get than a self-critical builder (its own harness). `[vendor]`

Brief it as an art director who built none of it, with whether the screen is at the bar as its first question. Give
it the pictures of the level meant, the brief, `DESIGN.md` or the direction contract, the screenshots, the live URL,
[bar.md](bar.md) and this file. Builder and reviewer judge by the same six rows, as in Anthropic's harness.
`[vendor]` For a review of the look, do not give it the code, your reasoning, your opinion of the result, or a
description of what it should see: when text and image disagree, model judges follow the text rather than what they
see (ICML 2026, abstract only). `[measured]` Code helps when the question is whether the page works: web-development
judges agreed less with experts when the code was withheld (WebDevJudge, ICLR 2026). `[measured]`

Its order of work:

1. **Pictures only.** The pictures of the level meant, then the screenshots. First read, verdict, the feeling words
   and the text-masked composition, written down before reading anything.
2. **Operate.** Every primary control and each listed state. It may not finish before it has; if it tries, hand back
   the list of what it has not touched (one benchmark's coverage gate). `[practice]`
3. **The rows and the questions** in What to look at. Each judgement carries an evidence line naming the screen, the
   region, the condition and its consequence. Decorative quantity carries no credit by itself. In one benchmark of
   multi-screen product designs, a rubric of observable criteria with such evidence lines agreed with blinded
   designers' picks 76.58% of the time, against 65.6% for holistic scores. `[measured]`
4. **Check output, last.** A reviewer shown the mechanical findings first anchors on them and stops looking.
   `[practice]`

Tell the reviewer that the builder is another model and that leniency is the known failure: out of the box, Claude
as an evaluator would "identify legitimate issues, then talk itself into deciding they weren't a big deal" (an
Anthropic engineer). `[vendor]`

Prefer a reviewer from a different lab than the builder's. Models recognise their own output and favour it (text
tasks). `[measured]` One design benchmark found that its Claude judge gave pages from Anthropic models about 10
points more of the wins than its other two judges did. `[measured]`

It also answers, cold: "Is this a good page for a <category>?" `[practice]` On a mid or high page it says which
recent work the page resembles; if the answer is a current trend, say so. On a working screen it looks for invisible
finish (alignment, control states, recovery) and for whether the picture fits the screen's budget
([working.md](working.md), The picture budget). `[practice]`

Ask for the report in the order under Findings. It picks no winner between directions and gives no scores.

## The solo second look

When no fresh reviewer is available, review your own build in a way that breaks your memory of what you meant. The
script already measures wraps, overflow and overlap across widths, so spend the look on the job, the feeling words
and the first read. `[practice]` Do the steps in this order, and do not read the check output until step 4.

1. Open the **phone** first-viewport screenshot. Look for five seconds. Write down what you saw first, what the page
   says it is, and what it asks you to do. Compare with the job in the brief. Then open the text-masked copy: does
   the order of importance survive without the words?
2. Open every strip at full size, one at a time. Ask only: what is odd here? An element in an arbitrary place,
   crowding, an orphaned word, an icon that reads as something else, a number with no unit. Zoom what is small.
3. Hide the logo in your mind. Could this be another product's page? Which single thing would a person remember?
   Then the bar: beside pictures of the level meant, is it flat, cheap or thin, and which row is weakest? If the
   generic version of this page would look better, it is not done ([contract.md](contract.md), The control build).
4. Now read the check output and the tells, and operate the states with `act.mjs`.
5. Raise, then repair, as ([SKILL.md](../SKILL.md), The loop) says from step 6, each round in a new folder.

In trials this look found what the builder and the script had both missed, such as a pictogram that read as a close
button. `[practice]`

## Choosing between versions

- **Same conditions.** Same content, widths and states for both versions.
- **One professional question.** "Which of these would a senior product designer ship for this brief?" On web
  development tasks, judges choosing between two versions agreed with expert labels more often than judges scoring
  each version alone, by over 8% on average. `[measured]` Keep words like "premium", "award-winning" or "museum
  quality" out of the question and the criteria. In Anthropic's own harness, "museum quality" in the criteria pulled
  the designs toward one look. `[vendor]`
- **Both orders, fresh calls.** Show A then B, then B then A in a new call. Count a pick only if it is the same both
  times; otherwise record a tie. Report the tie rate and the flip rate. With short A-or-B prompts, four judge models
  picked the second option 70 to 100% of the time (text answers). `[measured]`
- **No judge on its own lab's builds**, for the reason in the briefing above. Judges from different labs share the
  density bias below, so a panel of them does not cancel it. `[measured]`
- **Density.** Five frontier judges picked the page with at least 2.5 times more first-screen text 83% of the time,
  against 63% for the people who had asked for the pages (one arena's 1,759 pairs); with the text hidden the judges
  fell to 55 to 57%. `[measured]` Re-run the comparison on the text-masked first viewports. If the verdicts differ
  and the winner carries far more text, call it density, not quality.
- **Judges reward their own habits.** Eleven models comparing a plain page with the same page plus one habit chose
  numbered steps every time and an FAQ 95% of the time. `[measured]` Do not let a judge reward a section for being
  there.
- **Between directions, a person chooses.** Twenty professional designers judging 12,000 pairs of generated mobile
  screens agreed with each other on 62% of picks, so a model's pick is a coarse signal at best. `[measured]` Show
  the versions at the same size with the same content and say what each is betting on.
- **Parallel directions are reviewed blind to each other:** ([direction.md](direction.md), How many directions).

Trials of the skill itself, and how to read their counts: [lessons.md](lessons.md) and
[evals/README.md](../evals/README.md).

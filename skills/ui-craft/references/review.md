# Reviewing UI

Contents: evidence first; what eyes are for, and what they are not; what to look at, in order; findings;
briefing an independent reviewer; the solo second look; choosing between versions.

Use this to critique existing UI, to brief an independent reviewer after a build, and to choose between versions.
A review reports; it changes nothing unless the person asked for fixes.

## Evidence first

Review the rendered surface, never the code alone and never the builder's description of it. In one study of
five UI-generation tools, about a quarter of the design intentions the tools stated were not in what they built.
`[measured]`

1. Run `scripts/check.mjs` with `--out DIR` and send its output to a file. At each width it saves the first
   viewport (`first-<w>.png`), the full page cut into strips (`full-<w>-<n>.png`), and the first viewport with
   every line of text replaced by a grey bar (`mask-<w>.png`); also `forced-<w>.png`, `dark-<w>.png` when the
   page declares dark, and `diff-<w>.png` against `--prev DIR`. Open the screenshots before reading the findings.
2. Operate the page with `scripts/act.mjs`: every control, the keyboard, the scroll, each state you can reach
   (empty, error, loading, long content). Screenshot each state and look at it.
3. Stills hide two things: scroll bars and motion. Look once with scroll bars always visible. Judge motion from
   the frames `scripts/motion.mjs` captures for the load and one interaction, or from a recording, never from
   the code.
4. Read the brief and `DESIGN.md` if they exist. A review judges the page against its own job and direction,
   not against your taste.

Never judge a full-page capture whole. Images are downscaled before a model sees them. Claude Opus 4.7 and later
take at most 2576 pixels on the long edge, other Claude models 1568 (Anthropic's vision docs, 2026-06). `[vendor]`
A 1440 × 6000 capture arrives about 618 pixels wide on the newer models (derived), too small for body text or a
1-pixel detail. Look at the strips instead: about 1800 pixels tall with 180 pixels of overlap at 1440 wide, and
up to about 1500 pixels at 390 wide. The strip sizes are derived. To judge a glyph or a small detail, zoom it
with `act.mjs zoom=SELECTOR::file.png`.

If the page cannot be rendered, say the review is incomplete. Do not review from source and present it as
visual.

## What eyes are for, and what they are not

A model notices that a page is wrong far better than it can say what is wrong and where. One benchmark showed
models 660 pairs of a web page and a deliberately degraded copy. The best model picked the degraded copy with
91.1% balanced accuracy, but named the broken principle and its place only 24.7% of the time. `[measured]`
On 4,759 expert-annotated Chinese-language pages, ten models were near random at finding text overflow (F1
20.36%) and container overlap (F1 31.21%). `[measured]`

So divide the work:

- The script measures defects: overflow, overlap, clipping, contrast, text and target size, layout shift.
- A model's findings are leads. Verify each in the render or the DOM before it becomes a finding.
- Eyes judge the job, the fit to the feeling words, and the first read.

Model judges are lenient. In the same benchmark, GPT-5.4's raw scores ran 0.808 points above designers' mean
scores on a 1 to 5 scale. `[measured]` Expect any model's verdict on a page, your own included, to run high.

## What to look at, in order

1. **First read.** Five seconds on the first screen: what is this, who is it for, what do I do next? Write down
   what you saw first. Then: does it feel like the words the client used? On a phone, is the main action
   visible without scrolling?
2. **Job and flow.** Can the person finish the task without guessing? Is anything missing that the task needs,
   or present that it does not? Is it the right pattern for this job?
3. **Hierarchy.** Squint, or open the text-masked copy. Does prominence follow importance? One primary action?
   Do related things sit together? Is anything said twice?
4. **States.** Empty, loading, error, long, few, many. Hover, focus, pressed, disabled.
5. **Floor.** The check output, plus what only operation shows: keyboard order, focus visibility, dead ends.
6. **System.** The inventory: too many sizes, colours, radii or shadows means one-off values. Compare with
   `DESIGN.md` for drift.
7. **Specificity.** Could an unrelated product use this page unchanged? Which choices come from this subject,
   and which are defaults? Scan [tells.md](tells.md) and decide for each hit whether it is earned.
8. **Finish and appeal.** On working screens, inspect alignment, control states and recovery. On expressive
   screens, look at how the subject, composition and detail carry the requested feeling. When renders from
   unrelated briefs are available, compare their first viewports at thumbnail size. If each puts the headline
   and button above the same illustrated strip, check whether each brief earns that arrangement, and flag the
   repetition where it weakens a screen, with its consequence.
9. **Restraint.** What could be removed without losing meaning? Is boldness spent in one place or scattered?
10. **Words.** Plain, specific, consistent names, true facts.

## Findings

Each finding has:

- **Where**: screen, element, width.
- **Evidence**: the screenshot region, selector or check line.
- **Consequence**: what goes wrong for the person using it.
- **Fix**: the smallest change that solves it, written as an edit ("heading 32px → 24px so the total reads
  first"), not as a grade.
- **Priority**: P0 blocks use or breaks the floor · P1 hurts the task or the direction · P2 visible craft flaw ·
  P3 polish.
- **Axis**: hierarchy, fit to the feeling words, signature strength, finish, or floor.

Name the axis because vague "improve it" feedback often plateaus or reverses after a few turns, while targeted
feedback moves the quality it names (12-turn conversations on ideation, code and maths tasks). `[measured]`

The builder fixes P0 to P2 and does not loop on P3; P3 items stay listed as follow-up polish (OpenAI's design-QA
skill). `[vendor]` How many rounds, and when a round is accepted: ([SKILL.md](../SKILL.md), The loop, step 6).

Rules for findings:

- Prefer no finding to an unsupported one. An empty list is a valid result.
- A tell is a finding only when it is unearned here. Familiar fonts, a quiet palette, a list, or the absence of
  a hero are not defects by themselves.
- Preference without consequence goes in a short optional note, separate from findings.
- The person's pinned choices and the documented direction are not up for review unless they ask.
- Do not pad to a quota. Give a builder no scores: concrete edits carry more signal than ratings. A trial of the
  skill may score an anchored rubric, kept apart from the findings ([evals/README.md](../evals/README.md)).

End with what was not checked.

## Briefing an independent reviewer

After a new direction or a large build, hand the review to a fresh agent that did not build it. Self-review does
not replace it for anything with a rule. On one open-ended task with rules, a model's second attempt often
repeated the same violation (a preprint on eight models). Without outside feedback, models struggle to correct
their reasoning. `[measured]` Anthropic found a sceptical separate reviewer far easier to get than a self-critical
builder (its own harness). `[vendor]`

Give it the brief, `DESIGN.md` or the direction contract, the screenshots, the live URL, and this file. For a
review of the look, do not give it the code, your reasoning, your opinion of the result, or a description of what
it should see: when text and image disagree, model judges follow the text rather than what they see (ICML 2026,
abstract only). `[measured]` Code helps when the question is whether the page works: web-development judges
agreed less with experts when the code was withheld (WebDevJudge, ICLR 2026). `[measured]`

Its order of work:

1. **Screenshots only.** First read, the feeling words, and the text-masked composition, written down before
   anything else.
2. **Operate.** Every primary control and each listed state. It may not finish before it has; if it tries, hand
   back the list of what it has not touched (one benchmark's coverage gate). `[practice]`
3. **Rubric.** See below.
4. **Check output, last.** A reviewer shown the mechanical findings first anchors on them and stops looking.
   `[practice]`

The rubric is for finding defects in one version, not for choosing between two. Each criterion is observable and
has written anchors for each score. Each score carries an evidence line of 30 to 120 characters naming the
screen, the region, the condition and its consequence. Include the line "Decorative quantity carries no credit
by itself." In one benchmark of multi-screen product designs made in Figma, such a rubric agreed with blinded
designers' picks 76.58% of the time, against 65.6% for holistic scores on the same designs. `[measured]`

Tell the reviewer that the builder is another model and that leniency is the known failure. An Anthropic
engineer described Claude as an evaluator out of the box: it would "identify legitimate issues, then talk itself
into deciding they weren't a big deal and approve the work anyway". `[vendor]`

Prefer a reviewer from a different lab than the builder's. Models recognise their own output and favour it (text
tasks). `[measured]` One design benchmark found that its Claude judge gave pages from Anthropic models about 10
points more of the wins than its other two judges did. `[measured]`

For a mid or high page ([SKILL.md](../SKILL.md), How loud this screen is), it answers five questions. `[practice]`

1. **Concept.** Can the idea be said in one sentence, and does the art direction follow from it?
2. **Ownership.** Could a neighbouring product use this palette, line quality and signature unchanged? The
   attribution test is in ([contract.md](contract.md), The signature).
3. **Motion.** Does it carry meaning or pace the story, or is it random effects where everything floats?
4. **Lineage.** Which recent work does this resemble? If the answer is a current trend, the creativity is spent.
5. **Finish, weighted most.** The jury's finish list is in ([expressive.md](expressive.md), Finish).

Then the category question, asked cold: "Is this a good page for a <category>?" `[practice]` For a working screen,
it looks for invisible finish (alignment, control states, recovery), not decoration
([working.md](working.md), What a working surface is for). `[practice]`

Ask for findings in the format above, and for the one change that would most improve the page.

## The solo second look

When no fresh reviewer is available, review your own build in a way that breaks your memory of what you meant.
The script already measures wraps, overflow and overlap across widths, so spend the look on the job, the feeling
words and the first read. `[practice]` Do the steps in this order, and do not read the check output until step 4.

1. Open the **phone** first-viewport screenshot. Look for five seconds. Write down what you saw first, what the
   page says it is, and what it asks you to do. Compare with the job in the brief. Then open the text-masked
   copy: does the order of importance survive without the words?
2. Open every strip at full size, one at a time. Ask only: what is odd here? An element in an arbitrary place,
   crowding, an orphaned word, an icon that reads as something else, a number with no unit. Zoom what is small.
3. Hide the logo in your mind. Could this be another product's page? Which single thing would a person
   remember? Then the other way round: does it look finished and inviting, or bare? If the generic version of
   this page would look better, it is not done ([contract.md](contract.md), The control build).
4. Now read the check output and the tells, and operate the states with `act.mjs`.
5. Fix in rounds as ([SKILL.md](../SKILL.md), The loop, step 6) says, each round in a new folder.

In trials this look found defects that the builder and the script had both missed: a column wrapping to three
lines on a phone, controls overflowing their card at desktop width, and a pictogram that looked like a close
button. The width sweep and the overlap check in `check.mjs` are built to catch the first two; the third still
needs eyes. `[practice]`

## Choosing between versions

- **Same conditions.** Same content, widths and states for both versions.
- **One professional question.** "Which of these would a senior product designer ship for this brief?" On web
  development tasks, judges choosing between two versions agreed with expert labels more often than judges
  scoring each version alone, by over 8% on average. `[measured]` Keep words like "premium", "award-winning" or
  "museum quality" out of the question and the criteria. In Anthropic's own harness, "museum quality" in the
  criteria pulled the designs toward one look. `[vendor]`
- **Both orders, fresh calls.** Show A then B, then B then A in a new call. Count a pick only if it is the same
  both times; otherwise record a tie. Report the tie rate and the flip rate. With short A-or-B prompts, four
  judge models picked the second option 70 to 100% of the time (text answers). `[measured]`
- **No judge on its own lab's builds**, for the reason in the briefing above. Judges from different labs share
  the density bias below, so a panel of them does not cancel it. `[measured]`
- **Density.** Five frontier judges picked the page with at least 2.5 times more first-screen text 83% of the
  time; the people who had asked for the pages picked it 63% (one arena's 1,759 pairs). On 400 of those pairs
  with the text hidden, the judges fell to 55 to 57%, against people's 54%. `[measured]` Re-run the comparison
  on the text-masked first viewports. If the verdicts differ and the winner carries far more text, call it
  density, not quality.
- **Judges reward their own habits.** In one study, eleven models compared a plain page with the same page plus
  one habit. They chose numbered steps every time and an FAQ 95% of the time. How often a habit appeared in
  generated pages had a rank correlation of 0.63 with how often the models preferred it. `[measured]` Do not let
  a judge reward a section for being there.
- **Between directions, a person chooses.** Twenty professional designers judging 12,000 pairs of generated
  mobile screens agreed with each other on 62% of picks (kappa 0.25). `[measured]` A model's pick, or a pooled
  preference, is a coarse signal at best. Show the versions at the same size with the same content and say what
  each is betting on.
- **Parallel directions are reviewed blind to each other:** ([direction.md](direction.md), How many directions).

Trials of the skill itself, and how to read their counts: [lessons.md](lessons.md) and
[evals/README.md](../evals/README.md).

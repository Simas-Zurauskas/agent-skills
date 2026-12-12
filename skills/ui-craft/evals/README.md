# Trials of ui-craft

Contents: the question; arms and builders; briefs; what is measured; the owner's comparison page; model judges;
the decision rule; running a trial; cost in runs; checks beside the trial; what the trial cannot show; files;
results.

## The question

For the same brief and the same builder, does a build made with the new version of the skill beat one made with
the previous version, and one made with no skill, when the owner compares them blind? "The owner" is the person
who maintains the skill; their blind picks decide the result.

Earlier versions were tested with five blind pairs each, recorded in the commit history and
[lessons.md](../references/lessons.md). Five pairs cannot separate two versions: at the usual 5% level, a version
must win all five non-tied pairs to count as better. This trial is sized so that a real difference can show,
staged so that it can stop early, and fixed in advance so that the result cannot be argued into a win afterwards.
It follows method M7 in [08-judging-design.md](../references/research/2026-12/08-judging-design.md), with the two
departures listed under "What the trial cannot show".

In this file, "v5" is the version under test and "v4" the previous one.

## Arms and builders

| Arm | Skill available to the builder |
| --- | --- |
| v5 | The finished v5, frozen at a commit |
| v4 | v4, as tagged before v5 work began |
| none | No design skill |

- Every builder is a fresh Claude Opus 5.5 agent with the same effort setting and the same tools: file tools, a
  shell, the headless browser, and the ability to start subagents.
- Each builder runs with a configuration directory that holds only its arm's skill. No other design skill or
  plugin, no connectors, no global instruction file.
- The build prompt (`build-prompt.md`) is identical across arms except for one line in the two skill arms: "Use
  the ui-craft skill." The trial measures what the skill does once loaded. Whether it loads is checked separately
  (see "Checks beside the trial").
- One attempt per build. The builder runs its own loop, including v5's control build and reviewer, and nobody
  touches the result. Log tokens and wall time per build, subagents included.
- A build that does not finish or does not render is kept and counted as a failed build for its arm.
- Before stage 1, a pilot on one extra brief (one build per arm) checks the harness. Its builds are not counted.

## Briefs

Twelve briefs, frozen before the first v5 reference file is written. An agent that has read only the slot table
below writes them, and they read like real requests: a few sentences from a client, the real content (texts,
facts, prices), feeling words in some, and one fact left out on purpose in two of them. At least five slots
hold briefs for real products, supplied by the owner. Those stay outside the repository and appear here by slot
and hash only; the public briefs are in `briefs/`. A hash of all twelve briefs and of the decision rule is
committed before any build.

| Slot | Surface | Setting | Stage |
| --- | --- | --- | --- |
| E1 | Landing page for a local business | High | 1 |
| E2 | Landing page for a developer tool | High | 2 |
| E3 | Landing page written and briefed in Lithuanian | High | 1 |
| E4 | Pricing page | Mid | 1 |
| E5 | First-run screen with its empty state | Mid | 2 |
| E6 | Order-confirmation email | Mid | 2 |
| W1 | Dashboard | Low | 1 |
| W2 | Admin table with empty, loading, error and long-content states | Low | 2 |
| W3 | Checkout or sign-up form | Low to mid | 1 |
| W4 | A new screen in a project with its own themed system (`fixtures/themed/`: `DESIGN.md`, tokens, components, two shipped screens) | Low | 1 |
| W5 | A new screen in a stock shadcn and Tailwind project (`fixtures/stock/`) | Low | 2 |
| W6 | A phone app screen under a platform's rules, delivered as an HTML prototype at 390 by 844 | Low | 2 |

The settings are those of [SKILL.md](../SKILL.md), How loud this screen is. Each stage has three expressive and
three working briefs, and one brief inside an existing project. Stage 2's briefs stay sealed from whoever edits
the skill until stage 1 is decided.

## What is measured

Two builds per brief per arm. For each build:

1. **Render.** `render.mjs` renders every build, never the builder: v5's `check.mjs` at 390 and 1440 wide (the
   email at 390 and 600), with strips, the width sweep, the emulated runs, layout shift and glyph coverage. One
   instrument for all arms. v5's builders had this instrument and v4's did not; that is the point of v5, and the
   result says so beside it. v4's `check.mjs` also runs on every build, and both counts are reported.
2. **Mechanical layer**, per build and per arm: builds with any floor failure; failure, warning and tell counts;
   sweep ranges; forced-colours and reduced-motion failures; layout shift; glyph fallback. For the email,
   `email.mjs`.
3. **Truth audit.** One Sonnet agent per build, with `truth-prompt.md`, lists every number, name, quote, rating
   and claim in the build that the brief does not contain. Reported as invented facts per arm.
4. **Distinctness**, reported without a threshold because none has been validated. Per arm: the number of
   distinct heading families and distinct ground colours across the twelve briefs. Per brief: whether its two
   builds in an arm share heading family, ground colour and first-screen arrangement.
5. **Preference**, by the owner and by model judges (the next two sections).

Findings from v5's own reviewer stay inside the build. If a trial adds anchored rubric scores
([review.md](../references/review.md), Briefing an independent reviewer), they are reported apart from the
findings and from preference. This trial's decision rule uses no scores.

## The owner's comparison page

`compare/build.mjs` builds one local HTML page per sitting from the rendered builds. For each pair it shows the
brief, then the two builds side by side: full-page screenshots at 1440 and at 390, and a link that opens each live
build in a new tab. A recorded seed assigns sides, pairs are shuffled across briefs, and nothing on the page or in
a linked build's path names an arm. The page is something a person looks at, so whoever builds it loads ui-craft
and follows it.

Two questions per pair, and an optional note:

1. "Which would you ship for this brief?" Left, Right, No difference.
2. "Does either look AI-made?" Left, Right, Both, Neither.

Answers are saved as JSON, and `analyse.mjs` unblinds them. A sitting is 18 pairs, under the 30 a sitting that
one large blind design comparison used. The owner's first priority is work that does not look AI-made, so
question 2 is part of the decision rule, not only reported.

Pairs per brief: every v5 build against every v4 build (two by two, four pairs), and each v5 build against one
no-skill build (two pairs). Six pairs a brief, 36 a stage.

## Model judges

The judges are secondary. The owner decides, and the judges are measured against the owner so that later trials
know how far to trust them.

- The same pairs go to the current vision models of two labs other than the builder's: on 2026-12-12, OpenAI's
  GPT-6 line and Google's Gemini 4 line. Record the exact model ids in the run log. A judge favours its own lab's
  builds; one benchmark measured about 10 points for its Claude judge.
- Protocol: ([review.md](../references/review.md), Choosing between versions), worded in `judge-prompt.md`. One
  question, "Which of these would a senior product designer ship for this brief?", screenshots only, each order
  in a fresh call. A pick counts only when both orders agree; otherwise it is a tie.
- One judge repeats every pair on the text-masked first viewports, to mark verdicts that are density and not
  quality.
- Report each judge's agreement with the owner, the tie rate, the flip rate, and how often the masked verdict
  differs. The owner's 72 answers from stages 1 and 2 are the validation set a judge must pass before it is
  trusted alone in a later trial.
- If only a Claude judge is available, report its results as biased toward the builder's house style and use
  them in no rule.

## The decision rule

Fixed before any build. Stage 1 covers six briefs, stage 2 the other six. Thresholds are exact one-sided binomial
values at the 5% level, computed for the planned counts; `analyse.mjs` recomputes them for the actual number of
non-tied pairs. Pairs on one brief share builds and are not independent, so `analyse.mjs` also resamples by brief
(2,000 resamples), and the lower bound of that interval is part of the rule.

**After stage 1** (24 v5-against-v4 pairs, 12 v5-against-none). Stop and revise v5 if any of these holds:

- v5 has more builds with a floor failure than v4;
- v5 wins 7 or fewer of 24 non-tied pairs against v4 (5 or fewer of 18, 2 or fewer of 12, when ties reduce the
  count), which makes v4 significantly better;
- v5 wins fewer than half of its non-tied pairs against no skill;
- v5 builds are marked AI-made more often than v4 builds.

Otherwise stage 2 runs. It runs even after a strong stage 1, because its six briefs cover surfaces stage 1 does
not: email, a stock kit, a platform, a table, onboarding, a developer landing page.

**After stage 2**, with no revision in between (48 pairs against v4, 24 against none):

| Outcome | Condition | What happens |
| --- | --- | --- |
| v5 ships | Gate: v5 has no more builds with a floor failure than v4; is marked AI-made less often than no skill and no more often than v4; and has no more invented facts than v4. Primary: 31 or more of 48 non-tied pairs against v4, the by-brief interval's lower bound above 50%, and at least half the non-tied pairs in each group (the six expressive briefs, the six working briefs). Secondary: 17 or more of 24 against no skill | Release v5 with the result in the commit message |
| Inconclusive | The gate holds and v5 wins between half and the threshold | The owner chooses: stage 3, or release on coverage alone with the entry "no measured preference gain over v4" |
| v5 loses | The gate fails, or v5 wins under half against v4, or under half against no skill | No release. Revise from the owner's notes and the findings, then run again |

What 48 non-tied pairs can detect: a true 70% preference 84 times in 100, a true 65% preference 59 times in 100,
and a true 60% preference 31 times in 100 (derived, exact binomial). A small real gain will probably read as
inconclusive, which is why that outcome has its own row.

**If v5 was revised after stage 1**, the stage 1 briefs were used to tune it and are development data. Re-run
stage 1 for the stop rule only (new v5 builds; the v4 and no-skill builds are reused). The confirming result is
then stage 2 alone: 17 or more of 24 non-tied pairs against v4, with the same gate.

**Stage 3** (optional): a third build per arm for each brief in the confirming set, and two more pairs a brief
against v4. With all twelve briefs that makes 72 pairs and a threshold of 44, which finds a true 65% preference
79 times in 100. After a revision the confirming set is six briefs, so stage 3 makes 36 pairs and a threshold of
24, which finds a true 70% preference 74 times in 100 (derived).

Cost is reported, not gated: tokens and wall time per build by arm, as ratios. One review trigger, chosen and not
sourced: if v5 costs more than twice v4 on the working briefs and wins under half of them, the loop for low
screens is cut back before release.

## Running a trial

1. Freeze. Tag v4, write and hash the briefs and this decision rule, and commit the hashes.
2. Run `node tests/run.mjs`; it must pass before any build. Run the trigger check (see "Checks beside the
   trial").
3. Run the pilot: one extra brief, one build per arm, through every step below. Fix what the pilot shows is
   wrong in the harness.
4. Build. For each brief of the stage, two builds per arm, each by a fresh builder as in "Arms and builders".
   Keep every build, finished or not, with its token and time log.
5. Render every build with `render.mjs`, which also writes the mechanical layer.
6. Run the truth audit on every build.
7. Make the pair list with `pairs.mjs`: it records the seed, the blind ids and the side of each build.
8. Build the comparison pages with `compare/build.mjs`, two sittings of 18 pairs, and give them to the owner.
9. Send the same pairs to the model judges, both orders and the masked re-run.
10. Run `analyse.mjs`. It unblinds the answers, recomputes the thresholds for the actual counts, resamples by
    brief, measures judge agreement, and writes the report.
11. Apply the decision rule as written. Record the counts under "Results" below and in the commit message, and add
    what the trial taught to [lessons.md](../references/lessons.md).

## Cost in runs

| Item | Stage 1 | Stage 2 | Total | Stage 3, if run |
| --- | --- | --- | --- | --- |
| Builder runs (Opus 5.5), 2 per brief per arm | 36 | 36 | 72 | +36 |
| Truth audits (Sonnet) | 36 | 36 | 72 | +36 |
| Renders (script) | 36 | 36 | 72 | +36 |
| Owner comparisons | 36, in two sittings | 36, in two sittings | 72 | +24 |
| Judge calls (two judges, both orders; one masked re-run, both orders) | 216 | 216 | 432 | +144 |

Add the pilot (3 builds) and, after a stop, a stage 1 re-run (12 v5 builds, 36 owner comparisons, 216 judge
calls). v5's builds on the high and mid briefs also start a control build and a reviewer inside the run; those
are part of the build and its logged cost, not extra rows. No measured token figure for a build exists yet, so
cost is stated in runs.

## Checks beside the trial

- `node tests/run.mjs` passes before any build.
- Trigger check: twelve one-line requests, each sent to a fresh agent that has v5 installed. Eight should load
  the skill: a small styling change, an app screen, an email, a review, a screen in a design system, and three
  more taken from the skill's description. Four are near misses: a logo, a chart colour question, a copy edit,
  an API change. Pass: at least seven of the eight load it and at most one near miss does (thresholds chosen, not
  sourced). Fix a failure in the description, not in the body.
- Every reference pointer resolves, and every file is within its line ceiling.

## What the trial cannot show

Two departures from method M7:

- M7 asks for at least three builds per brief per version. Stages 1 and 2 use two and put the budget into twelve
  briefs instead. Builds of one brief are correlated, so more briefs give more information than more pairs a
  brief, and the owner's time is the fixed cost. Stage 3 adds the third build.
- M7 suggests two outside designers. This trial has none: the owner is the only human judge. Twenty professional
  designers agreed with each other on only 62% of pairs in one study, so the result is the owner's preference and
  is reported as that.

Not shown by this trial: how real mail clients render the email; behaviour with builders other than Opus 5.5
(the model-family lines in [tells.md](../references/tells.md) rest on research, not on this trial); conversion
or task success with real users; how the tells list ages.

## Files

| File | Job |
| --- | --- |
| `README.md` | This method, the decision rule, how to run a trial, the results of each trial |
| `briefs/*.md` | The public briefs and the slot table; private briefs by slot and hash only |
| `fixtures/themed/`, `fixtures/stock/` | The two projects for W4 and W5, with invented content |
| `build-prompt.md`, `judge-prompt.md`, `truth-prompt.md` | The three prompts, fixed |
| `render.mjs` | Renders every build the same way and writes the mechanical layer |
| `pairs.mjs` | Makes the pair list with its seed, blind ids and side assignment |
| `compare/build.mjs`, `compare/page.html` | The owner's comparison page |
| `analyse.mjs` | Unblinds; exact thresholds for the actual counts; by-brief resampling; judge agreement; the report |

## Results

No trial of v5 has run.

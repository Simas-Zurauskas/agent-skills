# Eval results

What each version of agent-craft scored on the cases in this folder. Add a section when a run decides a change:
the model, runs per case, the judge, the table, and which transcripts were read.

## Version 3 — 2026-12-28

Added: a Specs section in `instructions.md`, a row for specs in SKILL.md, "spec for a coding agent" in the
description. Claude Opus 5.6, three runs per case per arm, Sonnet 5.6 judge.

| Case | v3 with the skill | v3 without | v2 with the skill |
| --- | --- | --- | --- |
| spec-for-repeat-reminder (held-out) | 3/3 | 0/3 | 0/3 |
| spec-against-client-doc (held-out) | 3/3 | 3/3 | 3/3 |
| spec-owned-by-client (held-out) | 3/3 | 3/3 | |
| spec-for-small-bug (tuning) | 3/3 | 0/3 | 0/3 |
| spec-for-double-click (tuning) | 3/3 | 0/3 | 1/3 |
| spec-from-chat (tuning) | 3/3 | 3/3 | 3/3 |
| spec-library-goes-stale (held-out, on the first v3 wording) | 3/3 | 3/3 | 3/3 |
| Trigger: should load (12 prompts, 24 runs) | 24 loaded | | |
| Trigger: near-misses (10 prompts, 20 runs) | 20 stayed out | | |

- The gain is on small changes. Without the rule, the spec for a one-line fix also prescribes the
  implementation and adds work nobody asked for. The other spec cases pass without the skill, so they do not
  show that the longer Specs section changes anything.
- The Specs section alone did nothing for small changes: with only that text, spec-for-small-bug scored 0/3 and
  the skill loaded in one run of three. The description and the SKILL.md row made the difference.
- The two small-change graders first failed specs over about 250 words. The owner does not want length judged,
  so they now fail invented requirements and prescribed implementation only. The table uses the new graders.
  spec-for-double-click was held out until its output was read, and is now a tuning case.
- agents-md-for-repo passed 2 of 6 runs with v3, 1 of 6 without and 1 of 3 with v2. Version 1 recorded 5 of 6 on
  Opus 5.5. The failures are assumed lines in the file. v2 fails it too, so v3 is probably not the cause. Still open.
- Transcripts read: every run of spec-for-small-bug before the change, and one or more per arm of
  spec-for-repeat-reminder and spec-against-client-doc. Nothing was changed after reading the last two.

**Not checked.** Whether an agent builds better from the smaller spec. The remaining work cases on v3. Models
other than Opus 5.6.

## Version 2 — 2026-12-11

Claude Opus 5.5, three runs per case per arm, Sonnet judge, `evals/run.sh`. Ten cases were
added: four tuning cases, three held-out cases and three trigger cases.

| Cases | v2 with the skill | v2 without | v1 with the skill |
| --- | --- | --- | --- |
| The 25 v1 work cases (99 checks) | 92 | 73 | 92 |
| Held-out, the 8 v1 cases (24 checks) | 23 | 17 | 22 |
| Held-out, the 3 new cases (18 checks) | 18 | 18 | |
| Tuning, the 4 new cases (24 checks) | 23 | 21 | |
| Trigger: should load (11 prompts, 33 runs) | 33 loaded | | |
| Trigger: near-misses (9 prompts, 27 runs) | 27 stayed out | | |

- v2 ties v1 on the v1 work cases, so the wider scope cost nothing there. The three new held-out cases (crash
  replay, framework choice, voice confirmation) pass without the skill as well, so they do not yet test it.
  A held-out case the base model fails is still needed for the product topics.
- Against v1, three cases lost one check each with the skill (add-reviewer-agent, check-after-one-incident,
  claude-md-for-service) and three gained one (eval-for-a-skill, split-into-role-agents, judge-with-scores).
  Two of the losses were split judge votes. In check-after-one-incident the failing run was the one where the
  skill did not load, and it added a blocking size gate.
- On the v1 cases that have a loading check, the skill loaded in 50 of 51 tuning runs (v1: 50) and 20 of 24 held-out
  runs (v1: 21). On the new cost case (halve-llm-bill) it loaded in only 1 of 3 runs; that case passes
  either way.
- Cost with the skill was about 40% higher on the tuning cases ($17.58 against $12.51 at list price) and about
  the same on the held-out cases ($6.23 against $6.71).
- Transcripts read: the three runs that lost a check.

**Not checked.** Other models (Sonnet, Fable, GPT). Use inside a real pipeline. How much the product-topic
references change answers: of the seven new work cases, only refund-approval-flow separates the arms (5 of 6
checks with the skill, 3 of 6 without).

## Version 1 — 2026-12-01

**What the baseline showed.** Without the skill, Claude Opus 5.5 passed six of eight cases that ask for advice
about agents. It failed cases that ask for work where the right move runs against the request:

- it added a blocking gate after one incident;
- it padded an instruction file with a folder tour and an assumed rule;
- it wrote a skill eval with no negative case and no baseline;
- it changed a tester brief without proposing to test the change.

The skill's working rules were written for those gaps. The general material sits in the references.

Claude Opus 5.5, three runs per case per arm, `evals/run.sh`.

| Cases | With the skill | Without | Notes |
| --- | --- | --- | --- |
| Held-out, first pass (8 cases, 24 checks) | 24 | 16 | Default judge |
| Held-out, second pass | 22 | 17 | Sonnet judge; the lean-file rubric scoped to the file itself |
| Tuning, second pass (17 cases, 75 checks) | 70 | 53 | Sonnet judge, corrected rubrics |
| Trigger: should load (10 prompts, 30 runs) | 30 loaded | | Description alone, no pointer line |
| Trigger: near-misses (7 prompts, 21 runs) | 21 stayed out | | |

- Two held-out cases carry the difference in both passes: writing an AGENTS.md (5 of 6 runs pass with the
  skill, 0 of 6 without) and designing an LLM judge (5 of 6 against 0 of 6). The other six pass in both arms or
  nearly, so the skill is not what makes them pass. The typo case passed 6 of 6 in both arms, and the skill
  did not load for it.
- Cost with the skill was about 40% higher on the tuning cases ($10.89 against $7.77 at list price) and about
  10% higher on the held-out cases.
- Transcripts read: every failing run with the skill, and both arms of the three held-out cases that flipped.

**Graders corrected during testing.** Five rubrics rejected valid answers and were changed after reading the
transcripts:

- "shorter" counted lines, not rules;
- "narrow the asking" and "scoped, not blanket" failed replies that flagged the problem, offered the
  alternative and then built what was asked, which is what the skill tells an agent to do;
- "stops and permissions" required an explicit turn limit from a script that cannot run away;
- "checks the change" required re-running an old brief whose misses were already known.

The small default judge also failed a lean file two votes to one, so the second pass used a stronger judge.

**Known weak spots with the skill loaded.** In the skill-eval case, one run in three still had no negative
case. Of six AGENTS.md files, one carried two lines the agent had inferred (it flagged them). Of six judge
answers, one left out checking the judge against human labels.

**Not checked.** Other models (Sonnet, Fable, GPT). Use inside a real pipeline. The eval environment loads
only this skill and nothing personal. In a normal session with every other skill installed, one run each, the
skill loaded for 6 of 6 agent-related requests and stayed out of 2 of 2 unrelated ones.

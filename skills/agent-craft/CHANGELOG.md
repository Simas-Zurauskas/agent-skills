# Changelog — agent-craft

`VERSION` holds one integer. Add an entry per change: what changed, and the evidence for it.

## 2 — 2026-12-11

The skill now covers the parts of a product that use a model, not only agents, prompts, skills, tools and
evals. The new topics are retrieval, memory, model choice and cost, approvals, security, data compliance,
observability, production reliability, chat UX, voice and computer use. The eight reference files became 20,
plus lessons.md. Each one has a paired evidence file in `references/evidence/`, and the v1 `evidence.md` is
gone. A fifth mark, `[spec]`, covers rules taken from a published specification such as MCP.

**Where the content comes from.** Nine research passes covered prompting and context, agent architecture,
tools and MCP, evals, production, security and data, retrieval and memory, model choice and cost, and UX and
modalities. Their sources are Anthropic, OpenAI, Vercel, LangChain, Google and Microsoft documentation and
engineering posts, papers, and incident reports, about 990 of them, all saved as copies. A Fable plan set
out the files and gave each fact one home. One writer per file drafted it, and a separate checker per file
then opened every evidence row in its saved copy:

| Rows checked | Found as written | Corrected | Removed | Added |
| --- | --- | --- | --- | --- |
| 1,430 | 1,186 | 227 | 4 | 11 |

Most corrections narrowed a scope: which models a number applies to, an illustration in the source reported
as a measurement, or a headline that rested on a paper's abstract. A headline that rests only on abstracts now
says so. An integration pass settled facts that sat in two files and added 12 rows from cross-file findings;
no separate checker has reviewed those 12. A final review on Fable checked routing, contradictions and
duplication across the library. It found nothing blocking and made small fixes.

**SKILL.md.** The loop, "Whose decision wins" and the restraint rules that carried v1's results are
unchanged. New standing rules: keep what the model has already read unchanged (cache misses cost many times
a hit); fix caching, then effort, before changing the model; ask at the point of risk and enforce the
answer in code. New traps: SDK defaults, durable runtimes replaying side effects, injection rates quoted
outside their configuration, and a coding agent's built-in sandbox, which is not a security boundary.

**Eval results.** Claude Opus 5.5, three runs per case per arm, Sonnet judge, `evals/run.sh`. Ten cases were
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

## 1 — 2026-12-01

First version.

**Where the content comes from.** Five research passes (Anthropic's engineering posts and model guides,
evaluation practice, agent architecture outside Anthropic, the authoring of skills, prompts and tools, and a
survey of the author's own systems), about 160 sources. Before anything entered the skill, four checkers that
had not done the research looked up 220 separate facts in the source text. 203 stood as written, 17 were
corrected to what the source says, and none was absent. Left out as a result: a preprint since withdrawn by arXiv, a
"30% to 80%" figure that was a hypothetical in its source, and vendor survey numbers. The field lessons were
checked against the assessments and changelogs they come from.

**What the baseline showed.** Without the skill, Claude Opus 5.5 passed six of eight cases that ask for advice
about agents. It failed cases that ask for work where the right move runs against the request:

- it added a blocking gate after one incident;
- it padded an instruction file with a folder tour and an assumed rule;
- it wrote a skill eval with no negative case and no baseline;
- it changed a tester brief without proposing to test the change.

The skill's working rules were written for those gaps. The general material sits in the references.

**Review before release.** One reader with a fresh context reviewed the text and reported 21 findings. Applied:

- three contradictions: retiring must-keep cases, the order of steps on a new model, and self-check lines
  against the progress-audit line;
- six rules re-marked from `[converged]` to `[vendor]`, because each rests on one source;
- two `[field]` claims given their rows in lessons.md;
- scope added to six numbers;
- four always-loaded lines made less absolute;
- rules that sat in two reference files reduced to one home.

**Eval results.** Claude Opus 5.5, three runs per case per arm, `evals/run.sh`.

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

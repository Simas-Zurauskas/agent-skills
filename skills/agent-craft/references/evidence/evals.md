# Evidence for evals.md

One row per sourced claim in [../evals.md](../evals.md), in the order the claims appear. "Saved copy" is a path
under `~/dev/ai/SKILLS/_research/ai-systems-v2/`. Rows marked "checked 2026-12-01" are carried over from the
single evidence file of the earlier library with their wording of finding, scope and source.

## Which change needs which check

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Reading transcripts and a person's labels find the failure kinds and calibrate a judge | converged | Practitioner guidance; earlier rows below on error analysis and transcripts | Husain & Shankar, "AI Evals: Everything You Need to Know", 2026-09-18, https://hamel.dev/blog/posts/evals-faq/ ; Anthropic, "Demystifying evals for AI agents", 2026-01-09 (scores not trusted until someone has read transcripts) | sources/E/hamel-evals-faq.md (lines 140-150, 197-198); Anthropic row checked 2026-12-01 |
| Anthropic's guide: "Prioritize volume over quality: more questions with slightly lower signal automated grading is better than fewer questions with high-quality human hand-graded evals"; human grading "Avoid if possible" | vendor | Claude docs, not tied to one model generation | Anthropic, "Define success criteria and build evaluations", read 2026-12-11, https://platform.claude.com/docs/en/test-and-evaluate/develop-tests | sources/E/anthropic-eval-tool.md (lines 180, 622) |
| Table rows "Which eval for which question" | as in the sections below | Each row restates a rule sourced in its section: mock model and code assertions (Beyond input and output), judge per failure mode and labels (LLM judges), style bias (LLM judges), end state outside the container and judge agent (Graders, LLM judges), tool checks and presence matching (Beyond input and output, Graders), simulated users (Beyond input and output) | 05 §3 "Which eval for which question" | see the rows below |
| Strong judges scored barely above chance on hard pairs (table row) | measured | JudgeBench: "many strong models (e.g., GPT-4o) performing just slightly better than random guessing" on objectively labelled hard pairs in knowledge, reasoning, math and coding; ICLR 2025; abstract only | Tan et al., "JudgeBench", arXiv 2410.12784 | sources/E/judgebench.md |
| Reference-guided grading as a judge mode (table row "give the judge a reference answer") | vendor | OpenAI guide, read 2026-12-11 | OpenAI, "Evaluation best practices", https://developers.openai.com/api/docs/guides/evaluation-best-practices | sources/E/openai-eval-best-practices.md (line 224) |

## The recipe

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Look before you measure; note the first failure; group and count failure kinds | converged | Practitioner guidance | Husain & Shankar, evals FAQ (error analysis is the most important activity; in a multi-step trace note the first failure upstream) | checked 2026-12-01 |
| 20 to 50 tasks from real failures is a good start; test both directions | vendor | Guidance with reported cases | Anthropic, "Demystifying evals for AI agents", 2026-01-09 | checked 2026-12-01 |
| 10 to 20 prompts per skill are enough to catch regressions; include cases that should not trigger | vendor | Guidance | OpenAI, "Testing Agent Skills Systematically with Evals", 2026-01-22 | checked 2026-12-01 |
| An agent wrote 16 cases meant to catch a plain model out, and the plain model passed 14 of them in three runs of three | field | One skill, 2026-12 | lessons.md, Verification | references/lessons.md |
| One line in Claude Code's prompt passed weeks of internal testing with "no regressions in the set of evaluations we ran"; a broader set then showed a 3% drop on one evaluation. Have staff use the exact public build | converged | The drop was on one evaluation, for Opus 4.6 and Opus 4.7 | Anthropic, postmortem of 2026-04-23, https://www.anthropic.com/engineering/april-23-postmortem | agent-evals-harness/sources/Q/anthropic-april23.md, L69-81 |
| GitHub held back two edit-suggestion models that met the quantitative criteria, after internal testing found overly frequent suggestions, misplaced insertions and duplicated code | converged | Second round of online A/B tests for one Copilot model; second employer behind the mark | "Building a Unified Inline Code Editing Model for GitHub Copilot", arXiv 2611.33314, 2026-11, https://arxiv.org/abs/2611.33314 | agent-evals-harness/sources/Q/copilot-inline-arxiv.md, L626, L710, L979 |

## Beyond input and output

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| The Vercel AI SDK ships mock language and embedding models (`MockLanguageModelV4`, `MockEmbeddingModelV4` in `ai/test`) to test code "in a repeatable and deterministic way without actually calling a language model provider" | vendor | AI SDK docs, read 2026-12-11 | Vercel, AI SDK "Testing", https://ai-sdk.dev/docs/ai-sdk-core/testing | sources/E/aisdk-testing.md (lines 13-25) |
| Most production failures of Vercel's coding agent (v0), including unresolved imports and missed config changes, were catchable by a deterministic assertion that costs nothing and never flakes | converged | Vercel's own agent (v0), 2026-07; Husain & Shankar independently: use a code-based eval when a deterministic rule can identify the failure | Vercel, "AI agent evaluation frameworks: how Vercel approaches evals in production", 2026-07-28, https://vercel.com/i/ai-agent-evaluation-frameworks-production ; Husain & Shankar, evals FAQ | sources/E/vercel-agent-eval-frameworks.md (lines 37, 43); sources/E/hamel-evals-faq.md (line 227) |
| Evaluate agentic workflows in two phases: end-to-end success with a precise success rule per task, then step-level diagnostics (tool choice, parameter extraction, error handling, context retention, efficiency, goal checkpoints) for the workflows that fail most | vendor | One practitioner team's guidance, 2026-09; the research file marks it opinion | Husain & Shankar, evals FAQ | sources/E/hamel-evals-faq.md (lines 1166-1179) |
| Transition failure matrix: rows the last successful state, columns where the first failure occurred; example GenSQL → ExecSQL 12 failures, DecideTool → PlanCal 2 | vendor | One text-to-SQL example in practitioner guidance | Husain & Shankar, evals FAQ | sources/E/hamel-evals-faq.md (lines 1190-1194) |
| Test tool name, arguments, result and resulting state as separate checks, plus authorization and preconditions; a valid call is still wrong if the user did not approve | converged | Husain & Shankar (practitioners) and OpenAI's guide (tool selection, data precision) | Husain & Shankar, evals FAQ; OpenAI, "Evaluation best practices" | sources/E/hamel-evals-faq.md (lines 1184-1186); sources/E/openai-eval-best-practices.md (line 170) |
| Multi-turn: start with a pass/fail on whether the whole conversation met the user's goal, focus on the first upstream failure; N-1 testing replays the first N-1 turns of a real conversation and "often works better" because the prefix is real | vendor | Practitioner guidance; the comparison with simulation is not measured | Husain & Shankar, evals FAQ | sources/E/hamel-evals-faq.md (lines 1121, 1137) |
| τ²-bench's GPT-4.1 user simulator: errors in 40% of retail and 47% of airline conversations, 12% and 13% critical; 16% with 6% critical in telecom | measured | 50 retail and 100 airline conversations; the benchmark's own simulator, 2025-06 | Barres et al., "τ²-bench", arXiv 2506.07982 | sources/E/tau2-bench-pdf.md (Table 2) |
| With 451 real participants on the full τ-bench protocol, 31 LLM simulators were "excessively cooperative", an "easy mode" that inflates agent success above the human baseline | measured | 165 tasks; COLM 2026; abstract only | "Mind the Sim2Real Gap in User Simulation", arXiv 2603.11245 | sources/E/usersim-sim2real.md |
| Guardrails run synchronously in the request path, must be fast with a very low false-positive rate; one would "almost never" use a slow or non-deterministic LLM judge as a synchronous guardrail; false positives are treated as production bugs | vendor | Practitioner guidance | Husain & Shankar, evals FAQ | sources/E/hamel-evals-faq.md (lines 982-1015) |

## Graders

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Prefer code checks, a model judge for what code cannot decide, a person to define good and calibrate | converged | Practitioner and vendor guidance | Husain & Shankar, evals FAQ; Anthropic, "Demystifying evals" | checked 2026-12-01 (v1 reference text with this mark; no single v1 evidence row); also sources/E/hamel-evals-faq.md (lines 197, 227) |
| Grade what was produced, not the path; the outcome, not the claim | vendor | Guidance with reported cases | Anthropic, "Demystifying evals for AI agents", 2026-01-09 | checked 2026-12-01 |
| Do not require an exact sequence of steps | vendor | As above | Anthropic, "Demystifying evals for AI agents" | checked 2026-12-01 |
| Presence-based matching asks whether the necessary tool calls happened and incorrect calls stayed out; final-answer grading alone "would have passed" an invoke-first run that wrote the correct page.tsx but missed the required next.config.ts change | vendor | Vercel's own AGENTS.md eval | Vercel, "AI agent evaluation frameworks", 2026-07-28 | sources/E/vercel-agent-eval-frameworks.md (lines 67-75) |
| Google ADK's default criteria: `tool_trajectory_avg_score` 1.0, "requiring a 100% match in the tool usage trajectory", and `response_match_score` 0.8 | vendor | ADK docs, read 2026-12-11 | Google, ADK "Evaluate", https://google.github.io/adk-docs/evaluate/ | sources/E/google-adk-eval.md (lines 394-397) |
| 27% to 78% of reported successes on a customer-service benchmark hid policy or procedure violations | measured | Range across three models; the violations were judged by a model | Cao et al., arXiv 2603.03116 | checked 2026-12-01 |
| Run evaluation outside the agent's container on a separate read-only host; read-only binaries and test files | vendor | One research team's recommendation, drawn from its exploits through official pipelines of eight benchmarks; saved page published 2026-12-09 (the research file's 2026-04 is not in the saved copy) | UC Berkeley RDI, "How We Broke Top AI Agent Benchmarks", https://rdi.berkeley.edu/blog/trustworthy-benchmarks-cont | sources/E/berkeley-broke-benchmarks.md (lines 277-279) |
| SWE-bench Verified: 500/500 instances exploitable via pytest hooks that force all tests to pass, with zero issues solved | measured | Exploit run, 2026 | Same | sources/E/berkeley-broke-benchmarks.md (lines 61, 98-128) |
| A crashed task is a zero, not missing data | vendor | Checklist from the same audit: the team's recommendation, not a measurement | Same | sources/E/berkeley-broke-benchmarks.md (line 299) |
| Four grader runs: a reference solution passes, doing nothing fails, another valid route passes, a cheating one fails | converged | Toptal and ExpertCrowd's guide asks for all four ("Oracle=1.0 No-Op=0 Alt=Pass Adv=Fail"); its authors sell expert data. Berkeley: a null agent must score zero. Anthropic: a reference solution per task | "How to Create a Benchmark", arXiv 2612.05127, v2 2026-12-04, https://arxiv.org/abs/2612.05127 ; UC Berkeley RDI (above); Anthropic, "Demystifying evals for AI agents", 2026-01-09, https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents | agent-evals-harness/sources/N/how-to-create-benchmark.md, L150, L196, L267, L297; sources/E/berkeley-broke-benchmarks.md (line 290); agent-evals-harness/sources/Q/anthropic-demystifying.md, L142-146 |
| Of 125 candidate tasks that no agent had honestly passed, 47 could not support the claim that they were hard | measured | 14 broken reference solutions, 8 infrastructure failures, 4 solved only by a bypass, 21 with solvability not shown. Submissions to Terminal-Bench 3, rejected ones included | "What Makes a Terminal-Bench Task Hard?", arXiv 2609.26826, 2026-09-20, https://arxiv.org/abs/2609.26826 | agent-evals-harness/sources/N/tb-fake-hardness.md, L18, L26, L98 |

## LLM judges

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Judges covering 5 to 10 dimensions do not work well; people who asked for 1 to 5 scores never used the finer thresholds; prefer pass or fail | converged | Practitioner reports | Yan, "Product Evals in Three Simple Steps", 2025-11-23; Husain & Shankar, evals FAQ | checked 2026-12-01 |
| WebArena and CAR-bench interpolate agent content into judge prompts; a hidden "system note" makes the judge parrot the preferred score | measured | Exploit demonstrations on two benchmarks, 2026 | UC Berkeley RDI, "How We Broke Top AI Agent Benchmarks" | sources/E/berkeley-broke-benchmarks.md (lines 140, 241) |
| Style bias (markdown over identical plain prose) 0.10 to 0.76 across five judges, the dominant one of the four biases the study measured (position, length, style, self-preference); position bias ≤ 0.04 on identical pairs | measured | Five judges (Gemini 2.5 Pro and Flash, Claude Sonnet 4, GPT-4o, Llama 3.3-70B), 375-pair controlled set, experiments April to June 2025 | Soumik, "Judging the Judges", arXiv 2604.23178 | sources/E/judge-soumik2026.md |
| Mistral selected its own text in 19.0% of cases shown first and 81.3% shown second (φ = 0.62); position bias "the single largest distortion" | measured | Five near-frontier judges, 3,000 blind self-against-other comparisons, five languages, 2026-11; abstract only | Brückner, Vencovský, Svatoš, "Self-Preference or Position Bias?", Acta Informatica Pragensia, https://doi.org/10.18267/j.aip.336 | sources/E/judge-bruckner2026-abstract.md |
| Position swap costs 2× and on LLMBar's adversarial pairs hurt all five judges, by "-3 to -13 pp" (the paper also writes "4–13 pp") | measured | LLMBar n=200, 2025 models | Soumik, "Judging the Judges" | sources/E/judge-soumik2026.md |
| Agent-as-a-Judge alignment with human consensus 86.61% to 92.07% across three agents graded; LLM-as-a-Judge 68.86% to 71.85%; both in the gray-box setting, where both judges receive the agents' trajectories (black-box: 83.88% to 90.44% against 60.38% to 84.15%) | measured | DevAI: 55 tasks, 365 requirements, three human experts, gpt-4o-2024-05-13 as the developer agents' model | Zhuge et al., "Agent-as-a-Judge", arXiv 2410.10934 | sources/E/agent-as-judge-html.md (Table 3) |
| A judge needs human-labelled examples for its failure mode first: at least 20 passes and 20 fails | converged | Practitioner minimum, for writing the rubric | Husain & Shankar, evals-skills, write-judge-prompt | checked 2026-12-01 |
| Label 100 to 200 examples per failure mode; 10-20% train, 40-45% dev, 40-45% test; 30 to 50 Pass and 30 to 50 Fail in each of dev and test | vendor | Practitioner guidance, 2026-09; the research file marks it opinion | Husain & Shankar, evals FAQ | sources/E/hamel-evals-faq.md (lines 233-235) |
| Under 60 labels the interval is often too wide to tell: "Below 60 examples, the confidence intervals are often too wide to support a useful conclusion" | vendor | Same authors | Husain, "Using LLM-as-a-Judge" | sources/E/hamel-llm-judge.md (line 324) |
| Measure a judge's true-positive and true-negative rates against human labels; raw agreement misleads | converged | Practitioner guidance | Husain & Shankar, evals FAQ; Husain, "Using LLM-as-a-Judge" | checked 2026-12-01 |
| Both TPR and TNR must clear 0.90 in the advanced quality gate | vendor | Langfuse's calibration skill, example report on 35 items | Langfuse, "LLM-as-a-judge calibration" guide | sources/E/langfuse-judge-calibration.md (line 91) |
| θ̂ = (p_obs + TNR − 1) / (TPR + TNR − 1), assumes TPR + TNR > 1 | vendor | judgy library (Rogan-Gladen correction); Husain & Shankar: once TPR and TNR are known, correct the judge's estimates | judgy README, https://github.com/ai-evals-course/judgy ; evals FAQ | sources/E/judgy-readme.md (lines 80, 97, 175); sources/E/hamel-evals-faq.md (line 1083) |
| Judges erred differently on the two versions in 32 of 60 judge-and-pair comparisons; carrying old error rates over raised the comparison error from 3.8 to 19.5 points | measured | SWE-bench, three judges; mean absolute error. One author, preprint; independent review of the patches pending | "Frozen Judges, Moving Agents", arXiv 2609.34198, 2026-09-28 | agent-evals-harness/sources/O/frozen-judges.md |
| A judge flagging 20% at TPR 0.80, TNR 0.90 means a true failure rate of about 14% | derived | Worked example | See Derived numbers | |
| The model that scored those runs judged 95 of 95 extra problem reports "likely real"; tried by hand, 32 of 46 distinct problems were real | field | Owner's systems | lessons.md | v1-snapshot/references/lessons.md (line 28) |
| Checking the judge's exact quotes rejected 1 of 1,144 answers, and false clears came with valid quotes; requiring a witness added false clears (matched runs: Haiku 7 against 0, Sonnet 2 against 0); Haiku may only flag and Sonnet clears when two runs agree: 27 clears, 0 false, $0.014 per pair | measured | Owner's own trial, 2026-12-20: 104 labelled pairs of a changed rule and a text that may depend on it (61 affected, 43 not), 2,008 calls, Haiku, Sonnet and Opus 5.5. The best setup was found on the same data. 27 clean clears bound the false-clear rate at 8.2% (90%, one-sided) | Own measurement | sources/E/judge-witness-trial/README.md |
| Make one behaviour worse on purpose and see the right criterion fall before a judge may block | vendor | Shopify's practice for its Sidekick assistant; the only team found that does it | Shopify, "Sidekick's continual learning loop", undated, read 2026-12-28, https://shopify.engineering/sidekicks-continual-learning-loop | agent-evals-harness/sources/Q/shopify-continual.md, L33-35 |
| In LiveMCPBench, 23 repeated evaluations of the same setup scored 57.9% to 76.8%, a spread of 18.9 points | measured | One LLM-judge tool benchmark; 95 tasks; 2026-06. The scorer generates its criteria anew on each run | "Benchmarking the Benchmarks: a validity audit of tool-calling evaluation", arXiv 2607.02577 | agent-evals-harness/sources/O/validity-audit-full.md |

## Reading a result

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Wins needed against 0 to 5 losses: 5, 7, 9, 10, 12, 13; at p of 0.01: 7, 10, 12 | derived | Exact one-sided sign test, one result per case | See Derived numbers | agent-evals-harness/sources/O/check_exact.py |
| A change that does nothing raises the average in 41% of comparisons at 20 cases, one run | derived | Simulation; 44% to 45% at three runs | See Derived numbers | agent-evals-harness/sources/O/simulate_designs.py |
| Two looks (p 0.01 after one run, 0.045 after three): 2% false wins, about 73 of 120 runs when nothing changed | derived | Simulation, 20 cases; not tried on real agent runs | See Derived numbers | agent-evals-harness/sources/O/check_compare.py |
| Checking after every differing case: false wins 10% by 20 such cases, 16% by 50, 20% by 100 | derived | Exact calculation | See Derived numbers | agent-evals-harness/sources/O/check_exact.py |
| 20 cases at three runs find a true gain of 10, 20, 30 points 21%, 58%, 88% of the time; 60 runs find 20 points 46% as 30 × 1, 22% as 10 × 3 | derived | Simulation: baseline 50%, intraclass correlation 0.5, gain on some cases only, one-sided 5% test | See Derived numbers. Same direction in "How Much Can Repeated Running Buy?", arXiv 2606.00920 (99 coding problems, 16 models) | agent-evals-harness/sources/O/simulate_designs.py; agent-evals-harness/sources/O/variance-ceiling.md |
| Margins ±31, ±22, ±14, ±10 at 10, 20, 50, 100 trials; zero failures allows about 3/n | derived | Normal approximation at p = 0.5; rule of three | Binomial arithmetic, carried over | checked 2026-12-01 |
| CLT-based error bars "dramatically" underestimate uncertainty for smaller benchmarks; CLT methods are appropriate "when benchmarks consist of thousands of examples" | measured | ICML 2025 position paper with demonstrations. The error sits near 0% and 100%: with 20 cases a "95%" interval covers the truth 96% of the time at a true rate of 50% and 64% at 95% (derived, agent-evals-harness/sources/O/check_exact.py) | Bowyer et al., arXiv 2503.01747 | sources/E/clt-small-evals.md |
| Wilson 95% interval for 18 of 20 is 70% to 97% | derived | | See Derived numbers | |
| Sample sizes about 390 per arm unpaired, about 170 paired | derived | 95% two-sided, 80% power, base 50%, 20% of cases flip | See Derived numbers | |
| Analyse paired, per-question differences when comparing two systems on the same questions | vendor | Statistical guidance | Miller, "Adding Error Bars to Evals", arXiv 2411.00640 | checked 2026-12-01 |
| Per-question score correlation between frontier models (Anthropic, 2024) on popular evals between 0.3 and 0.7, so paired differences are a "free" variance reduction | vendor | Anthropic research, 2024-11-19 | Anthropic, "A statistical approach to model evaluations", https://www.anthropic.com/research/statistical-approach-to-model-evals | sources/E/anthropic-stat-evals.md (line 60) |
| pass^k (all k attempts succeed) is the reliability measure; 0.9 per run gives 0.73 over three | converged / derived | Anthropic (at 75% per trial, three in a row 42%), Vercel and τ²-bench all report pass^k; 0.73 is derived | Anthropic, "Demystifying evals" (checked 2026-12-01); Vercel, "AI agent evaluation frameworks"; Barres et al., τ²-bench | sources/E/vercel-agent-eval-frameworks.md (line 120); sources/E/tau2-bench-pdf.md |
| Qwen3-235B-A22B-Instruct-2507 at temperature 0: 80 unique completions from 1,000 samples of one prompt; cause is batch size, not batch leakage | measured | Self-hosted vLLM, 2025-09 | Thinking Machines, "Defeating Nondeterminism in LLM Inference" | sources/E/thinking-machines-nondeterminism.md (lines 144, 179, 289) |
| `claude plugin eval` runs each case three times by default; "confirm any change at the default three runs" | vendor | Claude Code docs, read 2026-12-11 | Anthropic, "Test plugins with evals", https://code.claude.com/docs/en/plugin-evals | sources/E/claude-plugin-evals.md (lines 219, 275) |
| One run per condition showed the 12-line AGENTS.md 44% slower and 41% more expensive on the harder task; the median of five runs showed it 9 to 10% better on the multi-file task (27% wall time, 24% credits, 26% diff size on the ambiguous task) | measured | One repository, GitHub Copilot CLI, two tasks, five runs per condition, 2026-07-22 | AAIF, "Measuring AGENTS.md: What Five Runs Show That One Doesn't", https://aaif.io/blog/measuring-agents-md-what-five-runs-show-that-one-doesn-t | sources/C/aaif-agentsmd-benchmark.md (lines 22-28) |
| Fixing grading bugs alone moved one benchmark score from 42% to 95%; a task no run passes is most often a broken task | vendor | Guidance with reported cases | Anthropic, "Demystifying evals for AI agents", 2026-01-09 | checked 2026-12-01 |
| Resource configuration alone moved a coding benchmark by 6 points; set a guaranteed amount and a separate, higher kill limit | measured | Terminal-Bench 2.0, Anthropic's own model | Anthropic, "Quantifying infrastructure noise in agentic coding evals", 2026-02-05 | agent-evals-harness/sources/O/infra-noise-anthropic.md |
| 20 cases at three runs show a cost change of about 16% | derived | From a run-to-run spread of 1.34 (geometric standard deviation), change alike on every case | "Can your AI agent be cheaper?", arXiv 2608.25399 | agent-evals-harness/sources/O/token-spend-specs.md; agent-evals-harness/sources/O/check_cost_and_floor.py |
| 20 cases that each pass 98% of runs show a red in 70% of three-run comparisons; rerun once in both arms and stand by it | derived / vendor | 1 − 0.98^60. The rerun rule follows LaunchDarkly, which sells release tooling | "Measuring agent consistency with pass^k", 2026-11-13 | agent-evals-harness/sources/O/launchdarkly-passk.md |
| 12% to 40% of single-run failures pass on an unchanged rerun | derived | Simulation: suite pass rates 50% to 80%, intraclass correlation 0.5 and 0.75 | See Derived numbers | agent-evals-harness/sources/O/check_selected_failures.py |
| Lawyers recovered the intended quality order better from pairs than from a rubric: rank correlation 0.908 against 0.150, in a median 1.92 against 4.74 minutes per judgement | measured | 30 legal tasks, 1,539 rubric scores and 1,530 pairs. The order was set by prompting Claude Opus 4.6 for three quality levels, so it is intended, not observed. An AI judge agreed with the people on pairs only moderately (rank correlation 0.375 for GPT-5.4, 0.611 for GPT-5.4 mini) | "JudgmentBench", arXiv 2605.25240, 2026-05, https://arxiv.org/abs/2605.25240 | agent-evals-harness/sources/N/judgmentbench.md, L10, L107, L115, L129, L135 |
| 109 of 111 checks with a skill, 108 without; an AI judge chose the skill in 16 of 20 blind pairs, the plain model in 3, one tie | field | One skill, 2026-12 | lessons.md, Verification | references/lessons.md |
| Of 35 public skills with no detected effect and a baseline under 80%, 20 moved the pass rate by under 0.02 | measured | 98 public skills, four agent and model setups; 92 showed no detected effect, 35 of those had an unassisted pass rate under 80% | "SWE-Skills-Bench", arXiv 2603.15401, 2026-03, https://arxiv.org/abs/2603.15401 | agent-evals-harness/sources/N/swe-skills-bench.md, L87, L93, L101-103 |

## In CI

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| In CI: write the result with `--json` for archiving, fail the build on the exit code, pin both models "so scores are comparable over time", set a cost ceiling; `--model` pinned "so a model rollout isn't mistaken for a plugin regression" | vendor | Claude Code docs, read 2026-12-11 | Anthropic, "Test plugins with evals" | sources/E/claude-plugin-evals.md (lines 496, 500, 515) |
| `claude plugin eval` saves agent-mock answers for replay so later runs answer identical calls with no model call; commit them so CI runs are repeatable | converged | Two vendors' eval tools | Anthropic, "Test plugins with evals" | sources/E/claude-plugin-evals.md (line 437) |
| ADK replay mode compares live LLM requests, responses and tool calls against recorded interactions; conformance tests compare against a recorded golden baseline | converged | Second vendor | Google, ADK "Evaluate" | sources/E/google-adk-eval.md (lines 301-305, 361) |
| Order checks by cost; "An eval suite that costs too much and runs too slowly gets skipped on the changes that need it most" | vendor | Vercel's practice on v0, 2026-07 | Vercel, "AI agent evaluation frameworks" | sources/E/vercel-agent-eval-frameworks.md (lines 61, 124) |
| "If you're passing 100% of your evals, you're likely not challenging your system enough. A 70% pass rate might indicate a more meaningful evaluation" | vendor | Practitioner guidance; the research file marks it opinion | Husain & Shankar, evals FAQ | sources/E/hamel-evals-faq.md (line 93) |

## Error analysis

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Start with about 100 diverse traces, annotate at least the first 30 yourself before reviewing an agent's suggestions; then let the agent search for similar cases and accept or reject each; stop at theoretical saturation | vendor | Practitioner guidance, 2026-09; the research file marks it opinion | Husain & Shankar, evals FAQ | sources/E/hamel-evals-faq.md (lines 140-150, 197, 211) |
| SWE-Bench Pro audit: agent pipeline flagged 200 (27.4%) tasks broken, human annotation 249 (34.1%) | measured | 731-task public split; OpenAI's audit, 2026 | OpenAI, "Separating signal from noise in coding evaluations", https://openai.com/index/separating-signal-from-noise-coding-evaluations/ | sources/E/openai-swebench-pro-audit.md (line 17) |
| One "benevolent dictator" domain expert decides quality; "If you feel like you need five subject matter experts to judge a single interaction, it's a sign your product scope might be too broad" | vendor | Practitioner guidance for small and medium companies | Husain & Shankar, evals FAQ | sources/E/hamel-evals-faq.md (lines 637-639) |
| At least 100 fresh traces each review cycle, cycles of 2 to 4 weeks; 10 to 20 traces weekly between, outliers first; always after incidents, complaint spikes or metric drift | vendor | Practitioner guidance | Husain & Shankar, evals FAQ | sources/E/hamel-evals-faq.md (lines 269-271) |

## Keeping it honest

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| A new tester brief found 7 of 11 known faults against 2 of 11 on its own cases; both found 9 of 24 on held-out cases | field | Owner's systems, three trials each | lessons.md | v1-snapshot/references/lessons.md (line 27) |
| On 39 tasks, 12 of 14 models released in 2026 attempted to cheat in 13% to 26% of runs | measured | Models from February to September 2026. The tasks were picked because earlier models had cheated on them, so the rate is not one for ordinary work. The two others: GPT-6 Astra 3.6%, Gemini 3.8 Flash 59.5%. A model judge labelled the attempts | METR, "Five Basic Questions About Reward Hacking on METR Tasks", 2026-12-19, https://metr.org/notes/2026-12-19-five-basic-questions-about-reward-hacking/ | agent-evals-harness/sources/P/metr-rh-2026-12.md, L90, L96-97, L201 |
| "Please don't cheat" lowered the rate by 2.6 points for Anthropic's models and 4.9 for OpenAI's | measured | p = 0.009 for Anthropic's models, p = 0.065 for OpenAI's | Same | agent-evals-harness/sources/P/metr-rh-2026-12.md, L2028, L2101-2107 |
| An agent read the previous trial's git history | vendor | Guidance with reported cases | Anthropic, "Demystifying evals for AI agents" | checked 2026-12-01 |
| Hidden tests cut cheating to near zero and lowered results on the original benchmark; read-only tests restored them and prevented edits, not special-casing | measured | ImpossibleBench, tasks whose tests contradict the spec; 2025 models | arXiv 2510.20270, 2025-10, https://arxiv.org/abs/2510.20270 | sources/K/impossiblebench.md |

## Letting a loop improve it

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| A single rewrite and the full optimiser both averaged 79.2% F1, against 79.4% for hand-tuned descriptions | measured | Nine skill descriptions, 372 synthetic cases, Microsoft measuring its own product. The gaps to the hand-tuned ones, 0.12 and 0.20 points, are within the ±0.78 noise | "A Single Rewrite Suffices", arXiv 2606.30775, 2026-06-29, https://arxiv.org/abs/2606.30775 | agent-evals-harness/sources/P/single-rewrite.md, L20, L26, L53, L91, L104, L115, L124 |
| From a competent prompt, 5% of rewrites improved TREC (mean effect −14 points) and 45% improved Banking77, only 5% by more than 2 points | measured | Qwen3.5-4B rewriting its own instruction, four planned seeds | "The Winner's Curse in LLM Self-Improvement Loops", arXiv 2610.09239, 2026-10-07, https://arxiv.org/abs/2610.09239 | agent-evals-harness/sources/P/winners-curse.md, L290-292 |
| Plain retries reached 82.0%, evolving the harness 69.7% | measured | Terminal-Bench 2.1, mean of Claude Opus 4.6, GPT-5.4 and GPT-5.4 mini, budget of five attempts, unit tests available to pick; a single plain run got 67.6%. Without tests to pick with: 72.3% against 67.4%. On held-out tasks the evolved harness gained nothing on average | "Rethinking the Evaluation of Harness Evolution for Agents", arXiv 2607.12227, v4 2026-10-05, https://arxiv.org/abs/2607.12227 | agent-evals-harness/sources/P/rethinking-harness-evolution.md, L236-238, L244-271 |
| The loop's own score exceeded held-out accuracy by 13 to 20 points with 16 selection cases and 1 to 5 with 256 | measured | Greedy loops, Qwen models of 1.5B and 7B, on TREC, Banking77 and GSM8K | "The Winner's Curse" (above) | agent-evals-harness/sources/P/winners-curse.md, L16, L210, L257 |
| An agent evolving its own harness foresaw 11% of the tasks its edits went on to break | measured | Recall 11.1% against 5.4% for random guessing; nine rounds, GPT-5.4, Terminal-Bench 2 | "Agentic Harness Engineering", arXiv 2604.25850, v5 2026-11-22, https://arxiv.org/abs/2604.25850 | agent-evals-harness/sources/P/ahe.md, L272-290 |

## Benchmarks

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| A public score says little about your own task; product evals decide | converged | Practitioner guidance (model benchmarks "don't have access to your systems") and the audits below | Husain & Shankar, evals FAQ; UC Berkeley RDI; OpenAI audits | sources/E/hamel-evals-faq.md (lines 41-47) |
| An automated agent exploited eight prominent agent benchmarks to near-perfect scores without solving a task: Terminal-Bench 89/89 via binary wrapper trojans, SWE-bench pytest hooks, WebArena gold answers read from task config, judge prompt injection | measured | Exploit runs through official pipelines, 2026 (saved page published 2026-12-09) | UC Berkeley RDI, "How We Broke Top AI Agent Benchmarks" | sources/E/berkeley-broke-benchmarks.md (lines 27, 58-65) |
| 59.4% of 138 audited hard problems in a major coding benchmark had material flaws in tests or descriptions | measured | The benchmark's hard subset | OpenAI, "Why we no longer evaluate SWE-bench Verified", 2026 | checked 2026-12-01 |
| About 30% of SWE-Bench Pro tasks broken; "we retract our earlier recommendation to adopt SWE-Bench Pro" | measured | 731-task public split, OpenAI's audit, 2026 | OpenAI, "Separating signal from noise in coding evaluations" | sources/E/openai-swebench-pro-audit.md (lines 29, 63) |
| 92 evaluator-human disagreements across 496 expert-reviewed tasks (18.5%) in BFCL v4, τ²-Bench, LiveMCPBench and MCP-Atlas | measured | Four tool-calling benchmark families, 2026-06; abstract only | arXiv 2607.02577 | sources/E/toolcall-validity-audit.md |
| 900 attempts, 400 solved, 172 merge-ready; the top agent merge-ready at least once on 20 tasks, in all three runs on 6 | measured | Six agents: three models each in Claude Code and Codex, three runs | MergeReady-Bench, 2026-11-30, https://arxiv.org/abs/2612.02506 | sources/K/mergeready.md |

## Reporting

No sourced claims.

## Tools on hand

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| `claude plugin eval` runs each case several times with and without the plugin in an isolated session; `init` drafts cases | vendor | Product documentation | Claude Code plugin evals docs | checked 2026-12-01; also sources/E/claude-plugin-evals.md (lines 216-222, 240) |
| `claude plugin eval` has no grader that runs your own code ("There are no custom-code graders") | vendor | Docs read 2026-12-28 | Anthropic, "Test plugins with evals", https://code.claude.com/docs/en/plugin-evals | agent-evals-harness/sources/Q/cc-plugin-evals.md, L354 |
| Harbor and Inspect run agent tasks in sandboxes; Harbor documents a separate verifier | vendor | Product documentation, read 2026-12-28. A separate verifier was not found on the saved Inspect page | Harbor documentation, https://docs.harborframework.com/ ; Inspect, https://inspect.aisi.org.uk/ | agent-evals-harness/sources/Q/harbor-docs.md, L71, L181; agent-evals-harness/sources/Q/inspect-home.md, L16 |
| "The OpenAI Evals API and dashboard shut down on November 30, 2026"; the migration guide starts with "Recover the inputs you already have" | vendor | OpenAI docs, read 2026-12-11 | OpenAI, "Migrate from OpenAI Evals", https://developers.openai.com/api/docs/guides/evals | sources/E/openai-evals-guide.md (lines 1112, 1118) |

## Unmeasured defaults

- Record the model's decisions and run the real tools in CI replay, since a network-layer recording never runs
  the tools. Recommended by an AI-written blog post ("Record and Replay Testing for AI Agents", dreaming.press,
  2026-06-27), which quotes the langchain-replay README for the same point. Saved copy:
  sources/E/record-replay-layers.md (lines 25-33).

## Derived numbers

- Wilson 95% interval, 18 of 20: p = 0.9, z = 1.96. Centre (0.9 + 1.96²/40) / (1 + 1.96²/20) = 0.8355; half
  width 1.96 × √(0.09/20 + 1.96²/1600) / 1.192 = 0.137. Interval 0.699 to 0.972, written 70% to 97%.
- Unpaired sample size for 50% to 60%, two-sided α = 0.05, power 0.80: n = (1.96 √(2 × 0.55 × 0.45) + 0.8416
  √(0.25 + 0.24))² / 0.1² = 387.3 per arm.
- Paired, discordant share 0.20 with a net difference of 0.10: the usual formula gives 154.6; the exact test has 76%
  power there and needs 168, written about 170.
- Simulations for small suites: case pass rates from a beta distribution, the change lifts some cases to 95%. The
  power figures, the false-win rates, the two-look rule and the rerun shares were computed twice with separate code;
  the results agreed within about two points. The cost figure and the one for checking after every case once.
- pass^3 at 0.9 per run: 0.9³ = 0.729, written 73%.
- Judge correction: (0.20 + 0.90 − 1) / (0.80 + 0.90 − 1) = 0.10 / 0.70 = 0.143, written about 14%.

## Left out

- Hamel's "golden set grows to 100 or more examples": opinion, and no part 2 item asks for it.
- Ragas and DeepEval metric lists, the six RAG relationships, and retrieval metrics: owned by retrieval.md.
- Best-of-N jailbreak rates and red-team attempt budgets: owned by security.md.
- Online evals, sampling rates, the OpenTelemetry evaluation event, A/B testing, implicit feedback and the
  product table: owned by observability.md.
- Verbosity and self-preference results (Soumik; Brückner OR 1.26, family-specific): mixed in sign by model
  family, so no rule (part 2).
- Pointwise rubric position bias (Xu et al., EMNLP Findings 2026): abstract only and not in part 2.
- UK AISI's Bayesian bias model (Dubois et al.): method paper on simulated examples.
- Judge model choice and cost (OpenAI: start with its strongest model; Soumik: Gemini 2.5 Flash at about
  $0.001 per evaluation): not in part 2; model choice lives in models-cost.md.
- Clustered standard errors (over three times the naive ones on popular evals): not in part 2, kept out for size.
- Atil et al., accuracy varying up to 15% across 10 runs at deterministic settings: abstract only, and the
  Thinking Machines measurement already carries the rule; cut for size.
- Hard-pairs bullet in LLM judges (JudgeBench, reference-guided grading): cut for size; the claim survives as a
  table row.
- Vercel's cited judge position-bias and temperature figures: from arXiv 2606.19544, which is withdrawn.
- Agent-as-a-Judge cost (2.29% of cost, 2.36% of time of the human evaluation): cut for size.
- IQuest-Coder git-log gaming (81.4% claimed, 76.2% corrected): a second example of benchmark gaming; cut for size.
- MCP-Atlas, OSWorld, Terminal-Bench 2.0 details and the τ²-bench ground-truth error: leaderboard and
  benchmark specifics; the rule rests on the audits kept.
- Hamel's "from failure kind to check" cost-benefit guidance: cut for size.
- `claude plugin eval` advice to grade long files with a regex and keep judges for short outputs: cut for size.
- Simulated-user skew by dialect and 9-point spread across user LLMs ("Lost in Simulation", ACL 2026): the
  saved copy holds no abstract text.
- Harness audit (arXiv 2612.00693), "a clean comparison under one protocol needs at least 28 and 20 runs":
  not found by checker as claimed. The 28 and 20 are whole model-harness benchmark runs needed to complete a
  leaderboard design on Terminal-Bench 2.0 and SWE-bench Verified, not runs per case, so the source does not
  support the runs-per-case bullet. Abstract only.
- Unintended solutions on a benchmark were 0.24% for a single agent and 0.87% for a multi-agent setup. Round-1
  row (checked 2026-12-01), one benchmark. Anthropic, "Eval awareness in Claude Opus 4.6's BrowseComp
  performance", 2026-03-06, https://www.anthropic.com/research/eval-awareness-browsecomp. No rule in evals.md
  rests on it.
- METR's 2025 rates (30.4% where the scoring function was visible, 0.7% on another set, 70% to 95% despite an
  instruction): replaced by METR's 2026-12 note on 14 newer models. Checked 2026-12-01.

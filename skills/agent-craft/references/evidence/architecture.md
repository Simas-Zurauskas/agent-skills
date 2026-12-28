# Evidence for architecture.md

One row per sourced claim in [../architecture.md](../architecture.md), in the order the claims appear. "Saved
copy" is a path under `~/dev/ai/SKILLS/_research/ai-systems-v2/`. Rows marked "checked 2026-12-01" are carried
over from the single evidence file of the previous edition with their wording unchanged. `[field]` rows point to
the owner's lessons file, whose copy at the time of writing is `v1-snapshot/references/lessons.md`.

## Choose the shape

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Central coordination improved a task that splits into parallel parts by 80.8%. Every multi-agent variant made sequential planning worse, by 39% to 70% | measured | A controlled comparison of agent architectures. The blog and first preprint say 80.9% | Kim et al., "Towards a Science of Scaling Agent Systems", arXiv 2512.08296; journal version "Capable language models can outgrow the benefits of collaboration", Nature Machine Intelligence 2026, https://doi.org/10.1038/s42256-026-01268-y | checked 2026-12-01 |
| Adding agents stops paying once a single agent already succeeds about 45% of the time | measured | The journal version calls this a selection rule, not a law. Treat it as a rule of thumb from one study | Kim et al., as above | checked 2026-12-01 |
| Orchestrating via code "makes tasks more deterministic and predictable, in terms of speed, cost and performance" than orchestrating via an LLM | vendor | SDK documentation, no numbers | OpenAI, "Agent orchestration" (Agents SDK docs), live page read 2026-12-11, https://openai.github.io/openai-agents-python/multi_agent/ | sources/D/oai_sdk_multiagent.md |
| Disjoint work: speed grows far slower than the lane count and cost faster (2.71x at 4 agents, 3.42x at 8; cost 7.21x at 8). "2 agents is almost always the right answer"; 4 or more only for embarrassingly parallel work with a verifier | measured | Claude Sonnet 4.5, 47 tasks, one worktree per agent, one author, 2026-09-18 | hardnumbers.dev, "Multi-agent coding: 1 vs 4 vs 8 parallel agents", 2026-09-18, https://hardnumbers.dev/articles/multi-agent-coding-1-vs-4-vs-8-parallel-agents-a-real-benchmark | sources/D/hardnumbers_parallel.md |
| Merge into the main branch at least once a day | measured | The author's recommendation after 364 runs in one repository | Stackness, "How much faster are parallel coding agents? About 1.5x, measured on 364 runs", 2026-11-09, https://stackness.dev/blog/how-much-faster-are-parallel-coding-agents-measured-on-364-runs | sources/D/stackness_parallel.md |
| Eight agents on tightly coupled work finished slower than one (0.94x) | measured | As the hardnumbers row above | hardnumbers.dev, as above | sources/D/hardnumbers_parallel.md |
| Partitioning by dependency graph (Co-Coder) gave up to a 2.10x wall-clock speed-up, up to 14.0% higher pass rate and up to 35% lower API cost against sequential and file-based parallel baselines and Claude Code agent teams | measured | 28 tasks on DevEval and CodeProjectEval; abstract only | Co-Coder, "When Parallelism Pays Off: Cohesion-Aware Task Partitioning for Multi-Agent Coding", arXiv 2606.00953, 2026-05 | sources/D/Dpaper_cocoder.md |
| Subagents keep each subagent's work in isolation with only its relevant context; in the docs' multi-domain example subagents processed 67% fewer tokens than skills | vendor | Worked example in documentation, not a benchmark | LangChain, "Multi-agent" (docs), live page read 2026-12-11, https://docs.langchain.com/oss/python/langchain/multi-agent | sources/D/lg_multiagent.md |
| Good candidates for subagents are "independent research paths", each handing back "a compact result" | vendor | Guidance from enterprise deployments | Anthropic, "Building agents: When to fold subagents into your main agent loop", 2026-10-22, https://claude.com/resources/articles/building-agents-when-to-fold-subagents-into-your-main-agent-loop | sources/C/anth-fold-subagents.md |
| Frontier lead with a cheaper worker: see What several agents cost | vendor | See there | Cognition, see there | sources/D/cognition_fusion.md |
| The lead that cost least "specified constraints and outcomes instead of spelling out the implementation" and gave feedback instead of making fixes itself | vendor | Cognition's own harness, 3,000 evaluation sessions on FrontierCode 1.1, Fable 5 and Opus 4.8 as lead with and without a sidekick | Cognition, "Making Fable Cheaper Than Opus", 2026-07-13, https://cognition.com/blog/making-fable-cheaper-than-opus | sources/D/cognition_fable_cheaper.md |
| At equal cost, team gains shrank or vanished in four studies; one agent sampled several times is the baseline to beat | measured | See Voting, debate and repeated samples; abstracts only | PACE; equal-cost study; financial review study; Kim et al. (components); see there | sources/D/Dpaper_pace.md, sources/D/Dpaper_equalcost.md, sources/D/Dpaper_finreview.md, sources/D/Dpaper_kim_components.md |
| A deterministic verifier caught more than a model checker in one study | measured | See A checker that earns its place; abstract only | "Signed but Not Safe", see there | sources/D/Dpaper_signed_not_safe.md |
| Anthropic's 2024 names: prompt chaining, routing, parallelization (sectioning and voting), orchestrator-workers, evaluator-optimizer | vendor | Principles post | Anthropic, "Building effective agents", 2024-12-19, https://www.anthropic.com/engineering/building-effective-agents | sources/D/anth_bea.md |
| Anthropic's 2026 names: generator-verifier, orchestrator-subagent; a full handoff only when the subagent must talk to the user; skills loaded progressively | vendor | Guidance from enterprise deployments | Anthropic, "Building agents: When to fold subagents into your main agent loop", 2026-10-22 | sources/C/anth-fold-subagents.md |
| OpenAI Agents SDK names: agents as tools, handoffs; code orchestration by classification, chaining, an evaluator in a `while` loop, and parallel runs (`asyncio.gather`) | vendor | SDK documentation | OpenAI, "Agent orchestration", as above | sources/D/oai_sdk_multiagent.md |
| LangChain names: subagents, handoffs, skills, router (to one or more agents, results synthesized), custom workflow | vendor | Documentation | LangChain, "Multi-agent", as above | sources/D/lg_multiagent.md |

## What several agents cost

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Multi-agent systems typically use 3 to 10 times the tokens of one agent on the same task. They win under three conditions: context pollution, work that runs in parallel, and specialisation. Splitting one feature across planner, implementer, tester and reviewer is a "telephone game"; in one experiment such agents spent more tokens coordinating than working | vendor | Guidance with one reported experiment | Anthropic, "Building multi-agent systems: when and how to use them", 2026-01-23, https://claude.com/resources/articles/building-multi-agent-systems-when-and-how-to-use-them | checked 2026-12-01 |
| Coding subagents cost 2.6 to 3.8 times as much, and one agent given the same budget did as well or better | measured | 30 random ProgramBench tasks over three GPT Sol releases, and NL2Repo with one. On hard tasks subagents gained more, and with long runs they overtook the single agent late | Lyu et al., "When Are Parallel Subagents Effective for Coding?", arXiv 2611.33893, 2026-11-25, https://arxiv.org/abs/2611.33893 | agent-evals-harness/sources/L/arxiv_2611.33893.md, L43, L144, L168-170, L213, L333 |
| With total reasoning tokens matched, multi-agent designs took 58% (independent) to 515% (hybrid) more turns | measured | The paper's "coordination overhead" | Kim et al., as in Choose the shape | checked 2026-12-01 |
| Errors were amplified 17.2x by independent agents and 4.4x under a central coordinator | measured | Same study | Kim et al., as in Choose the shape | checked 2026-12-01 |
| 18 of 30 agents on the same model chose the identical branch name | measured | Agents of one model make correlated choices | Anthropic, "Patterns and problems in emerging multiagent systems", 2026-08-13, https://www.anthropic.com/research/multiagent-systems | checked 2026-12-01 |
| Six large tasks released at once on shared code: 26% of commits only brought branches up to date | field | The owner's systems, 2026-08 to 2026-12 | lessons.md, Running unattended section | v1-snapshot/references/lessons.md |
| 8 agents on tightly coupled work were slower than 1 (0.94x at 4.83x the cost), each agent in its own git worktree | measured | Claude Sonnet 4.5, 47 tasks, one worktree per agent, one author, 2026-09-18 | hardnumbers.dev, as in Choose the shape | sources/D/hardnumbers_parallel.md |
| A mandate to delegate fact-finding to a specialist raised average cost per ticket ~55% over the same harness with the specialist offered but not required; Claude often looked up the same order anyway | vendor | Anthropic's toy support-desk benchmark, 44 tickets; the post names Opus 5.5 for its ritual experiment and does not restate the model for this one | Anthropic, "Unhobbling agent harnesses", 2026-12-08, https://claude.dev/blog/unhobbling-agent-harnesses/ | sources/D/cdev_unhobbling.md |
| A reviewer model checking every tool call raised cost per ticket by ~89% and did not improve accuracy | vendor | Same benchmark | Same | sources/D/cdev_unhobbling.md |
| Devin Fusion scored 63.1 at $1.35 per task; Fable 5 (xhigh) scored 64.9 at $10.53 | vendor | Cognition's own harness on its own benchmark, FrontierCode 1.1 Extended, data updated 2026-08-07 | Cognition, "Devin Fusion", 2026-06-29, https://cognition.com/blog/devin-fusion | sources/D/cognition_fusion.md |
| In the sidekick setup both the main model and the sidekick keep their own persistent, cached contexts; an advisor-style tool call to another model does not share the context in a cached way | vendor | Design description | Same | sources/D/cognition_fusion.md |

## Reasons to add an agent

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Multi-agent systems win under three conditions: context pollution, work that runs in parallel, and specialisation | vendor | Guidance | Anthropic, "Building multi-agent systems: when and how to use them", 2026-01-23 | checked 2026-12-01 |
| Separate checkers in a fresh context (fresh eyes): a skeptical separate evaluator is "far more tractable than making a generator critical of its own work"; an automated reviewer with no shared context found about 2 bugs per pull request, about 58% of them severe | converged | Anthropic, long application builds; Cognition, the vendor's own product numbers | Anthropic, "Harness design for long-running application development", 2026-03-24, https://www.anthropic.com/research/harness-design-long-running-apps; Cognition, "Multi-Agents: What's Actually Working", 2026-04-22, https://cognition.ai/blog/multi-agents-working | checked 2026-12-01 |
| A single agent with skills frequently beat both one big prompt and a subagent design on quality, often at lower cost and latency. One customer saw about twice the speed | vendor | Reported from customer deployments, no numbers beyond the one | Anthropic, "When to fold subagents into your main agent loop", 2026-10-22 | checked 2026-12-01 |
| Guidelines for splitting an agent: prompts filling with conditional logic, and tools that overlap. Get the most from one agent first | vendor | Undated guide, reported April 2025 | OpenAI, "A practical guide to building agents", https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf | checked 2026-12-01 |

## Handoff or agent as a tool

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| "We'd only recommend a full handoff, where the subagent takes over the conversation, when it needs to talk to the user directly. Everything else can be a skill plus tools in the main loop" | vendor | Guidance from enterprise deployments | Anthropic, "Building agents: When to fold subagents into your main agent loop", 2026-10-22 | sources/C/anth-fold-subagents.md |
| With a handoff the specialist becomes the active agent for the rest of the turn; agents as tools keep one agent owning the final answer and combining outputs | vendor | SDK documentation | OpenAI, "Agent orchestration", as in Choose the shape | sources/D/oai_sdk_multiagent.md |
| Improvements to the supervisor yielded "a nearly 50% increase in performance"; they included removing handoff messages from the sub-agent's state, a `forward_message` tool instead of paraphrasing, and tool-name framing | vendor | gpt-4o; a tau-bench variant with distractor domains; LangChain's benchmark of its own library, 2025-06 | LangChain, "Benchmarking Multi-Agent Architectures", 2025-06, https://blog.langchain.com/benchmarking-multi-agent-architectures/ | sources/D/lc_benchmark_ma.md |
| No handoff-interface effect held up across task sets; a single agent reading the whole request was the cheapest design for every model and never dominated on quality and cost | measured | Over 8,000 workflows, nine models, seven preregistered layers, exact scoring; abstract only | "What Survives Preregistered Testing in Multi-Agent Handoffs?", arXiv 2612.04274, 2026-12-02 | sources/D/Dpaper_handoffs_prereg.md |

## Voting, debate and repeated samples

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Evaluations "often" compare a multi-agent system with a single greedy pass. 53 of 123 paired contrasts that beat a greedy pass become nonpositive against the sampled baseline; against sampled or budget-matched baselines the mean difference is −0.042 | measured | Audit of 9 published studies; abstract only | "PACE: More Agents, More Samples, or More Thinking?", arXiv 2611.17610, 2026-11 | sources/D/Dpaper_pace.md |
| Full evolved team 0.769 against 0.754 for the single agent, p = 0.80, at 1.8 times the evaluation calls; planner and critic evolve to empty or low-impact prompts | measured | ALFWorld, a shared frozen 7B backbone; abstract only | "At Equal Inference Cost, Multi-Agent Structure Does Not Beat a Single Frozen Agent", arXiv 2609.04217, 2026-06 | sources/D/Dpaper_equalcost.md |
| A team of three caught 0.08 to 0.10 more explained defects on the three models whose single agent misses some, raised more false alarms on all four models and used 2.2 to 2.4 times the tokens; sampling one agent three times and flagging on any draw gave higher balanced accuracy than the team | measured | 300 synthetic credit memos, four models; the sampling comparison is exploratory; abstract only | "The More the Better? A Comparison of Single- and Multi-Agent LLM Setups on a Financial Review Task", arXiv 2610.27488, 2026-10 | sources/D/Dpaper_finreview.md |
| "Iterative feedback contributes more than architectural complexity, and multi-agent coordination can hurt as often as it helps". Reference wording: "could hurt as often as it helped" | measured | Over 4,000 controlled ablations of machine-learning engineering agents; ICML 2026 (PMLR 306); abstract only | Kim et al., "Investigating Component Contributions in Multi-Agent ML Systems", 2026-09-29, https://proceedings.mlr.press/v306/kim26ba.html | sources/D/Dpaper_kim_components.md |

## Pipelines of role agents

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| A builder briefed its tester with a condensed version of the hand-over notes, and the rules that mattered dropped out | field | The owner's systems | lessons.md | v1-snapshot/references/lessons.md |
| A bad line of a plan leads to hundreds of bad lines of code, and a bad line of research to thousands, so human review belongs on research and plans | vendor | Practitioner argument | HumanLayer, "Advanced Context Engineering for Coding Agents", 2025-08-29, https://www.humanlayer.dev/blog/advanced-context-engineering | checked 2026-12-01 |
| Splitting one feature across role agents is a "telephone game"; in one experiment such agents spent more tokens coordinating than working | vendor | Guidance with one reported experiment | Anthropic, "Building multi-agent systems: when and how to use them", 2026-01-23 | checked 2026-12-01 |

## Parallel lanes on one codebase

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Effective parallelism 1.21 over 364 runs; 1.46 in the busiest window; no agent ran for 60% of that window | measured | One developer, one repository, Claude Code, 2026-07-02 to 2026-11-07; busiest window 2026-10-11 to 2026-10-15 | Stackness, as in Choose the shape | sources/D/stackness_parallel.md |
| Embarrassingly parallel: 2.71x at 4 agents, 3.42x at 8, cost 7.21x at 8. Tightly coupled: 1.13x at 4, 0.94x at 8, cost 4.83x at 8, success 75.0% at 1 agent and 58.3% at 8; 22% of wall time at 8 agents on conflict resolution and rebase | measured | Claude Sonnet 4.5, 47 tasks (12 tightly coupled), one worktree per agent, one author and one model | hardnumbers.dev, as in Choose the shape | sources/D/hardnumbers_parallel.md |
| Agents "achieve on average 30% lower success rates when working together compared to performing both tasks individually" | measured | Over 600 collaborative coding tasks, 12 libraries, 4 languages; abstract only | CooperBench, arXiv 2601.13295, 2026-01 | sources/D/Dpaper_cooperbench.md |
| A worktree merged 24 days late left 92 files git could not merge; resolving took 56 minutes | measured | One developer, one repository, merge on 2026-11-08 | Stackness, as above | sources/D/stackness_parallel.md |
| Textual conflict rate 19.8% for same-agent co-active pull-request pairs (119/601) and 41.7% for cross-agent pairs (48/115) | measured | Merge replay of 747 pairs, one per repository, from AIDev-pop (33,596 PRs, 2,807 repositories); arXiv v2, 2026-07 | "AI Agent Pull Requests on GitHub: Frequency, Structure, and Merge Conflict Rates", arXiv 2607.04697 | sources/D/Dpaper_conflicts.md |
| 27.67% of agentic pull requests conflicted with their base | measured | Reported by AgenticFlict (Ogenrwot and Businge) and cited in the paper above; the original was not read | As above | sources/D/Dpaper_conflicts.md |
| "Most people could comfortably manage three to five sessions at a time before context switching became painful. Beyond that, productivity dropped" | vendor | OpenAI engineers running Codex sessions | OpenAI, "An open-source spec for Codex orchestration: Symphony", 2026-04-27, https://openai.com/index/open-source-codex-orchestration-symphony/ | sources/D/oai_symphony.md |
| Engineers running 10 to 20 Devins in parallel, each with its own dev server, each testing its own work | converged | Cognition's own engineers | Cognition, "Verifying Agentic Development at Scale", 2026-05-29, https://cognition.ai/blog/testing-development | sources/D/cognition_testing.md |
| Without verification loops "you can really only run one or two Claudes at a time"; with them "dozens or hundreds" | converged | Anthropic's Claude Code team | Anthropic, "How the Claude Code team thinks about verification", 2026-11-16, https://claude.dev/blog/how-the-claude-code-team-thinks-about-verification/ | sources/D/cdev_verification.md |
| About 1.5 times the throughput of one agent; recommendation: two lanes, a third only once every lane has its own database and test slot | measured | One developer, one repository, 364 runs | Stackness, as above | sources/D/stackness_parallel.md |
| Over 30,000 changes merged per day as of September (about 2,500 in May); no global repository lock on the merge queue; post-merge and pre-deploy automated testing; Claude fixes the resulting conflicts | vendor | Anthropic's own repository, 2026 | Anthropic, "Redesigning source control at Anthropic", 2026-10-13, https://www.anthropic.com/research/redesigning-source-control | sources/D/anth_source_control.md |
| With a shared lock, "20 agents would slow to the throughput of 1-3"; in the final design each worker works on its own copy of the repository | vendor | Cursor's long-running coding research system | Cursor, "Towards self-driving codebases", 2026-02-05, https://cursor.com/blog/self-driving-codebases | sources/D/cursor_self_driving.md |
| Subagent and `--worktree` worktrees branch from the repository's default branch unless `worktree.baseRef` is set to `"head"` | vendor | Claude Code documentation, live page read 2026-12-11 | Anthropic, "Run parallel sessions with worktrees" and "Create custom subagents", https://code.claude.com/docs/en/worktrees, https://code.claude.com/docs/en/sub-agents | sources/D/cc_worktrees.md, sources/D/cc_subagents.md |

## Briefing another agent

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| A research system with a lead agent and parallel subagents beat a single agent by 90.2% on an internal research eval, at about 15 times the tokens of a chat. Briefs need an objective, an output format, guidance on tools and sources, and clear boundaries. Early versions spawned 50 subagents for simple queries | vendor | Breadth-first research, 2025 models | Anthropic, "How we built our multi-agent research system", 2025-06-13, https://www.anthropic.com/engineering/multi-agent-research-system | checked 2026-12-01 |

## A checker that earns its place

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Separate from the builder, in a fresh context: see the fresh-eyes row in Reasons to add an agent | converged | As there | Anthropic, 2026-03-24; Cognition, 2026-04-22 | checked 2026-12-01 |
| An acceptance check ran 146 times with no true catch; 18 or 19 of the 25 faults a person later found were on work it had passed | field | The owner's systems | lessons.md | v1-snapshot/references/lessons.md |
| A clearer role specification raised success by 9.4%. A verification step against the high-level objective raised it by 15.6% | measured | Both on one system (ChatDev), same model | Cemri et al., "Why Do Multi-Agent LLM Systems Fail?", arXiv 2503.13657 | checked 2026-12-01 |
| On identical trajectories the deterministic verifier caught 78.7% of violating decisions (merge decisions that broke a requirement) against 59.0% for an LLM checker | measured | Qwen3-8B, synthetic exactly scorable tasks, requirement handoffs; arXiv v2 2026-11; abstract only | "Signed but Not Safe: Requirement Integrity in Multi-Agent LLM Handoffs", arXiv 2611.07483 | sources/D/Dpaper_signed_not_safe.md |
| End-to-end tests are effective because "they are difficult to fool" | vendor | Anthropic's Claude Code team | Anthropic, "How the Claude Code team thinks about verification", 2026-11-16 | sources/D/cdev_verification.md |
| A critic shown the mechanical findings first stopped looking for anything else | field | The owner's systems | lessons.md | v1-snapshot/references/lessons.md |
| Agents asked to judge their own work respond by "confidently praising the work". Tuning a separate evaluator to be skeptical is "far more tractable than making a generator critical of its own work". Out of the box the model is "a poor QA agent" | vendor | Long application builds | Anthropic, "Harness design for long-running application development", 2026-03-24 | checked 2026-12-01 |
| Fresh-context review gave most of its value in one pass, and about half of its findings were noise | field | One prompt campaign in the owner's systems | lessons.md | v1-snapshot/references/lessons.md |
| A check still failing after three rounds: Claude stops and brings in a human | vendor | Anthropic's Claude Code team, CI checks | Anthropic, "How the Claude Code team thinks about verification", 2026-11-16 | sources/D/cdev_verification.md |
| After three review rounds the reviewer asks the author to reconsider the approach | vendor | Anthropic's code reviewer | Anthropic, "How the Claude Code team does code review", 2026-10-15, https://claude.dev/blog/solving-code-review-at-anthropic/ | sources/D/cdev_code_review.md |
| The pull-request watcher pushes at most 3 times for a given issue, then reports and escalates | vendor | The watch run by `/ship` and `/steward` in Claude Code; the post distinguishes it from the PR Steward team service | Anthropic, "A practical guide to shipping with Claude Code", 2026-11-24, https://claude.dev/blog/the-work-after-you-open-a-pr/ | sources/D/cdev_shipping.md |
| About 59% of what the reviewer kept flagging was code present since its first pass; one CLI pull request went through more than fifty rounds of review and fixes overnight; the fixes include diff-only re-review after the first few passes and no repeats of posted findings | vendor | Anthropic's code reviewer | Anthropic, "How the Claude Code team does code review", 2026-10-15 | sources/D/cdev_code_review.md |
| A missed case becomes a potential rule only if it occurs in at least two pull requests and is identifiable from a diff; three agents try to disprove it and a person approves it | vendor | Anthropic's Claude Code repository | Anthropic, "How the Claude Code team thinks about verification", 2026-11-16 | sources/D/cdev_verification.md |
| On the next model the evaluator "became unnecessary overhead" for tasks within the model's range and "continued to give real lift" at the edge of its ability. Context resets needed on one model were dropped on the next | vendor | Opus 4.6 against 4.5, Sonnet 4.5 | Anthropic, "Harness design for long-running application development", 2026-03-24 | checked 2026-12-01 |
| Testers found faults of use that reviews missed; reviewers comparing against the design found precise faults that testers did not, in 12 trials | field | The owner's systems | lessons.md | v1-snapshot/references/lessons.md |
| Nearly half of all issues were filed by agents; proposals waiting for a person were throttled, then capped; three issues took about $631 of $1,046 in one review window | vendor | Cockroach Labs' internal pipeline, 2026 | Cockroach Labs, 2026-10-09, https://www.cockroachlabs.com/blog/experiment-running-hospital-code/ | sources/K/cockroach-hospital.md |

## The orchestrator's own duties

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| In an assessed day of large runs the orchestrator was the weakest part | field | The owner's systems | lessons.md | v1-snapshot/references/lessons.md |
| A watch kept only in one chat was lost: nothing was watched for 674 minutes | field | The owner's systems | lessons.md | v1-snapshot/references/lessons.md |
| Multi-agent systems fail in 14 named ways; not knowing when to stop is 12.4% | measured | 1,600+ annotated traces, seven frameworks | Cemri et al., "Why Do Multi-Agent LLM Systems Fail?", arXiv 2503.13657 | checked 2026-12-01 |

## Retiring a part

No sourced claims.

## Unmeasured defaults

None.

## Derived numbers

- "Lost for eleven hours": 674 minutes / 60 = 11.2 hours (lessons.md).
- "About 81%": 80.8% rounded (Kim et al.).

## Left out

- Fu et al., six multi-agent workflows on GPT-4.1 (one beat the single agent, 79.70% against 76.65%): a second
  example of the equal-cost finding, cut for length.
- Claim Plane (pass rate 23.3% to 50.0% by serialising 96.7% of runs): narrow scope.
- Claude Code agent teams in Co-Coder's runs (about 4x faster, 16.3% against 20.1% pass, as cited by
  Stackness): second-hand and narrow.
- `make check` 37% to 54% slower with a second agent on the machine (Stackness): cut for length.
- The 3,000-session sidekick follow-up's figures (Fable lead made no code edit in 81% of runs, Opus 4.8 lead
  in 24%): cut for length. Its "constraints and outcomes" finding is kept as the row under Choose the shape.
- Google ADK's names (template, graph, dynamic and collaborative workflows): cut for length.
- Cursor's 1,000 commits per hour and its green release branch: anecdotes beyond the two numbers kept.
- LangChain's calls-per-pattern table (40% to 50% fewer calls on repeat requests): worked examples, not
  measurements.
- Anthropic's five coordination patterns (shared state, message bus): the source is not in the saved folder.
- Topology and communication-failure studies (χ² = 409.9; 3,211 trajectories): no decision follows for a
  builder.
- Dynamic concurrency (13 failure modes): abstract only, no usable rule.
- Production failure rates of 41% to 87% for multi-agent systems: cited second-hand in a paper.
- Agent pull-request merge rates by agent (AIDev) and reasons for rejection: not an architecture decision.
- OpenAI Agents SDK passing the whole conversation on a handoff by default: belongs to frameworks.md, Defaults
  that bite; placed there.
- Claude Code subagent nesting depth and the agent-teams size suggestion (3 to 5 teammates): product limits for
  frameworks.md or unattended.md.
- Tran & Kiela (single agents match multi-agent systems on multi-hop reasoning under equal thinking budgets):
  carried in the previous evidence file; the equal-cost rows above cover the same point.
- Cognition's "writes stay single-threaded" quote: the rule it supported now rests on the parallel-lanes rows.
- Round-1 row with no rule resting on it in this file (checked 2026-12-01): the task verifier has to be
  "nearly perfect, otherwise Claude will solve the wrong problem". Scope: 16 parallel agents building a
  compiler. Anthropic, "Building a C compiler with a team of parallel Claudes", 2026-02-05,
  https://www.anthropic.com/research/building-c-compiler. The checker rows above carry the point.

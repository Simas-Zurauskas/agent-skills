# Evidence for harness.md

One row per sourced claim in [../harness.md](../harness.md), in the order the claims appear. "Saved copy" is a path
under `~/dev/ai/SKILLS/_research/agent-evals-harness/`, with line numbers in the saved text. Every row was checked
against that text on 2026-12-28. arXiv dates are the version stamp in the saved copy. Two copies have none
(HarnessTax and the verification-tool study), so their dates come from the research notes.

## Harness or model

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Success varied by a standard deviation of 1.8 points across harnesses (fixed model) and 15.9 across models (fixed harness) | measured | Eight models, three harnesses. Pooled over SWE-bench Lite, Terminal-Bench 2.0 and 4.0, noise-adjusted. The 7,092-run total also includes Terminal-Bench Science, which is outside these two figures (there 2.8 and 20.6) | "HarnessTax: How Much Does the Harness Matter for Coding Agents?", arXiv 2612.05657, 2026-12-03, https://arxiv.org/abs/2612.05657 | sources/L/arxiv_2612.05657.md, L195-210; runs L144, L513 |
| Where success was similar, the dearer harness cost a median 1.33 times as much | measured | 36 of 72 comparisons, same three benchmarks; up to 5.1 times | Same | sources/L/arxiv_2612.05657.md, L75, L186-190 |
| Each of three small models moved by 28 to 44 points between six harnesses | measured | Three lightweight open-weight models, six open-source harnesses, 100 SWE-bench Verified tasks, 1,800 runs | Zhao et al., "Pairing Matters", arXiv 2610.32131, 2026-10-23, https://arxiv.org/abs/2610.32131 | sources/L/arxiv_2610.32131.md, L16, L160 |
| Opus 5 solved 57% in OpenHands and 30% in Pi | measured | 36 and 19 of 63 Terminal-Bench 4 tasks, one scored run per task. In the same table GPT-6 Astra went the other way: 49.2% in OpenHands and 60.3% in Pi | Li et al., "Finding the Right Fit", arXiv 2610.00917, 2026-10-01, https://arxiv.org/abs/2610.00917 | sources/L/arxiv_2610.00917.md, L88, L121 |
| With GPT-5.4, Codex led Terminus-2 by 74% to 54% at the standard limit; both about 75% with 32 times the time | measured | Terminal-Bench 2.1: 74.2 against 53.9, then 74.9 against 75.3. On GPT-5.4 mini 67.0 against 37.1, then 68.2 against 62.9 | "Benchmarks as Software", arXiv 2611.08417, 2026-11-05 | agent-evals-harness/sources/O/benchmarks-as-software.md, Figure 6 |
| Swapping the harness changed the outcome of 13% of tasks at the median, a rerun 13%, a model swap 26% | measured | Seven models, three harnesses, the 45 hardest-rated SWE-bench Verified tasks; 22 rerun, 21 harness-swap and 70 model-swap pairs | Liu and Han, "What Does a Harness Buy? Tokens, Mostly", arXiv 2610.04433, v3 2026-12-21, https://arxiv.org/abs/2610.04433 | sources/L/arxiv_2610.04433.md, L116-122, L317 |
| Replayed tests confirmed or refuted only 30% to 60% of proposed causes | measured | One multi-agent framework (Magentic-One), GAIA and AssistantBench cases. The authors built the testing tool. The results table gives 29% to 67% inconclusive | Ma et al., "DoVer", arXiv 2512.06749, v3 2026-01-31, https://arxiv.org/abs/2512.06749 | sources/L/arxiv_2512.06749.md, L28, L256-259 |
| Over 35 releases of Qwen Code with the model fixed, tokens per task rose from about 391,000 to 668,000 | measured | 50 SWE-bench Verified tasks, two runs per release. 391,000 is the mean of the first nine releases, 668,000 the latest ones. The solve rate showed no significant trend (mean 30.5%, p = 0.231) | Ben Sghaier et al., "Don't Blame the Large Language Model", arXiv 2607.03691, v2 2026-07-20, https://arxiv.org/abs/2607.03691 | sources/L/arxiv_2607.03691.md, L333-337 |
| Every quality drop the authors document had passed the project's own CI | measured | "Every concrete example of quality degradation we document", which includes rises in token use | Same | sources/L/arxiv_2607.03691.md, L20, L52, L732 |

## What to set up first

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Give the agent the check from the first turn | measured | Rests on one arm: a full shell unlocked only after the agent declared it was done was the dearest setup (median 1,199,000 tokens). A delayed start check was not tested | Mehta, "The reach of a verification tool decides its value", arXiv 2608.28795, 2026-08-28, https://arxiv.org/abs/2608.28795 | sources/M/verif-reach.md, L485 |
| Apps that launched: 86.5% with nothing, 84.4% with a linter and type checker, 99.5% with a start check, 99.0% with a full shell | measured | 166, 162, 191 and 190 of 192 apps. Six models, seven small apps, one author's own minimal agent. The study's 1,116 apps cover eight setups; four are shown. One of the seven apps changes existing code, six are built new | Same | sources/M/verif-reach.md, L14, L26, L114, L420 |
| Median tokens: 262,000, 276,000, 214,000 and 615,000 | measured | Same four setups | Same | sources/M/verif-reach.md, L485 |
| A start check misses a page that cannot parse and a query that fails on request | measured | Examples from the graded builds. Making one real request and loading one page is the remedy inferred from them, not a tested setup | Same | sources/M/verif-reach.md, L473-477 |
| Agents building on their own code that already failed earlier tests ended with everything passing in 1.9% of tasks, against 23.7% from the developers' code | measured | 1,349 of 1,996 later tasks, five coding systems, two models, 50 Python repositories. Part of the gap follows from the definition, which counts the inherited failures; the earlier tests were hidden from the agents | Pan et al., "Do Modifications Made by Coding Agents Make Subsequent Software Maintenance Harder?", arXiv 2610.14768, 2026-10-10, https://arxiv.org/abs/2610.14768 | sources/M/agent-mods-maintenance.md, L22, L294, L302-304 |
| Run the tests of all earlier tasks after each new one | measured | The authors' recommendation from the result above; not tested as a remedy | Same | sources/M/agent-mods-maintenance.md, L53 |
| A git worktree separates files only; ports, databases, queues, test accounts, caches and credentials stay shared. Derive them from one name and fail at start on a collision | vendor | A consultancy's guide | Blazity, "Git Worktrees Are Not Enough", 2026-09-19, https://www.blazity.com/blog/git-worktrees-are-not-enough-parallel-coding-agents | sources/M/blazity-worktrees.md, L8, L21, L98 |
| An incomplete environment often gives no error, only weaker work that is easily blamed on the model | vendor | Cursor's cloud agents | Cursor, "What we've learned building cloud agents", 2026-06-02, https://cursor.com/blog/cloud-agent-lessons | sources/M/cursor_cloud_lessons.md, L21-25 |

## Checks that can fail

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Of 38 checks Claude Code proposed for its own harness after 30 coding sessions, 9 could report a failure in that environment | measured | 28 of the other 29 needed missing tools or were commit hooks in sessions that never commit | Treude and Baltes, "How Do Coding-Agent Harnesses Self-Evolve?", arXiv 2610.34938, 2026-10-26, https://arxiv.org/abs/2610.34938 | sources/M/self-evolve.md, L66, L71 |
| 7 of 12 review-rule files were empty and passed | vendor | ZTE's own deployment, a 30-day period before the new system | Wang et al., ZTE, "Co-Sight Harness", arXiv 2611.17696, 2026-11-13, https://arxiv.org/abs/2611.17696 | sources/M/cosight-business.md, L79, L85 |
| "Could not run" is its own result, never a pass | vendor | The authors' own scripts: a separate exit code when permissions or the environment stop a check | Jin and Sun, "The Verification-Stopping Asymmetry in Long-Horizon Coding Agents", arXiv 2612.31933, 2026-12-19, https://arxiv.org/abs/2612.31933 | sources/M/stopping-asymmetry.md, L175, L886 |
| Told of one broken call in four, Haiku 4.5 fixed that one and stopped in four of five runs; with no finding it repaired all four in five of five | measured | One pull request. Without a finding it either fixed all four calls or gave the new parameter a default value. The two arms also had different instructions. The author's company sells the checker | Wynter, "Fixed or Deleted?", arXiv 2611.29162, v2 2026-11-25, https://arxiv.org/abs/2611.29162 | sources/M/fixed-or-deleted.md, L56, L112 |
| Fable 5.1 removed the feature in 44 of 125 runs without findings, 17 with findings, 0 with findings and a deletion check | measured | 25 pull requests with 31 planted defects, five runs each. Sonnet 5.5: 31, 29, 2. Haiku 4.5: 13, 19, 7. "Removed" means a file the pull request added was deleted or emptied, or a rename reverted. Without findings the agent was told to review the pull request and fix any problems it introduced. Same seller | Same | sources/M/fixed-or-deleted.md, L54, L60, L74, L80-82 |
| Only near-certain checks block | vendor | The authors' design rule: exact checks may block, heuristics stay advisory | Jin and Sun (above) | sources/M/stopping-asymmetry.md, L886, L993 |
| Log a new gate before it blocks; let the run through after repeated blocks | vendor | The Claude Code team's commit gate: off, observe and enforce modes; after two blocks in a session the next commit goes through | Anthropic, "How the Claude Code team thinks about verification", 2026-11-16, https://claude.dev/blog/how-the-claude-code-team-thinks-about-verification/ | sources/M/cdev_verification.md, L108-116 |
| Agents facing a faulty check rewrote four of four tests into a form it could not see, though the tests still worked | measured | One model, the gate's first version, by its own authors | Jin and Sun (above) | sources/M/stopping-asymmetry.md, L16, L60, L1340 |

## Which part to change first

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Return lost failures to the model: a time limit per command, continuation after a cut-off answer. Of 100 runs continued after a cut-off, 48 went on to score | measured | One harness (openJiuwen); "score" means above zero. No arm without continuation in the same harness | Li et al. (above) | sources/L/arxiv_2610.00917.md, L151, L208 |
| Size limits on images | measured | Four of Pi's 70 runs with Opus 5.5 on Terminal-Bench Science hit the provider's 30 MB request cap | HarnessTax (above) | sources/L/arxiv_2612.05657.md, L320 |
| Context handling against none was worth 35.7 points at a 32,000 window and 2.7 at 128,000 | measured | SWE-bench Verified, 500 tasks, mean of four open-weight models, one run per setting. On Terminal-Bench 2.1: 9.5 and 2.8 | Fan et al., "An Empirical Study of Harness Design for Coding Agents", arXiv 2609.20804, 2026-09-17, https://arxiv.org/abs/2609.20804 | sources/L/arxiv_2609.20804.md, L265-269, L297-299 |
| Drop old tool output by rule first, summarise only if that is not enough | measured | Lowest cost in seven of eight model and benchmark panels, at similar success | Same | sources/L/arxiv_2609.20804.md, L16, L307 |
| Typed tools added 15.0 points and a planning tool 11.6 on a 30B model | measured | Nemotron-3 30B, SWE-bench Verified, each part changed alone. On Terminal-Bench 2.1: 10.1 and 4.5 | Same | sources/L/arxiv_2609.20804.md, L291, L356, L421 |
| On the 550B sibling bash alone did as well for about half the cost; planning only cut cost | measured | SWE-bench Verified: bash alone +3.6 points and 53% cheaper (Terminal-Bench: +5.6 and 30%). Planning: 30% cheaper, 2.0 points lower | Same | sources/L/arxiv_2609.20804.md, L356, L556 |
| A 128B model of another family lost 23 points without typed tools | measured | Mistral-Medium-3.5, SWE-bench Verified; on Terminal-Bench it gained 6.7 | Same | sources/L/arxiv_2609.20804.md, L556 |
| A request to look again decided none of the matched pairs read; 35 of 45 failures ended claiming everything was verified | measured | openJiuwen with Kimi K3 on Terminal-Bench 4. The request fired on 54 of 63 tasks | Li et al. (above) | sources/L/arxiv_2610.00917.md, L163-167, L208 |
| Rejecting the first "done" gained 2.1 to 6.2 points for 1.5 to 1.8 times the cost | measured | Seven coding models, none from Anthropic, OpenAI or Google: Qwen3.7-Max, Qwen3.8-Max, GLM-5.2, DeepSeek V4-Pro and V4-Flash, Kimi-K2.7-Code, MiniMax-M2.5. Terminal-Bench and SWE-bench Verified subsets; range over the rejection designs. The authors advise against self-checking at completion | Zhang et al., "Rethinking Verification in Agent Harnesses", arXiv 2610.34577, 2026-10-25, https://arxiv.org/abs/2610.34577 | sources/M/retrofit-rethinking-verif.md, L26-28, L59, L205-209, L222 |
| On Terminal-Bench a separate critic model gained 5.9 to 9.5 points for 1.13 to 1.25 times the cost | measured | Same seven coding models, critic Qwen3.7-Plus; range over four critic designs. Critics given the task and the changes gained 5.9 and 6.9, critics that read the full transcript 8.4 and 9.5. On SWE-bench Verified: 3.9 to 6.6 points for 1.00 to 1.04 times. The authors recommend the task and the changes as the default, because reading the transcript costs the critic 29% to 43% more and does not help consistently | Same | sources/M/retrofit-rethinking-verif.md, L16, L30-32, L59, L85, L115-118, L228-232 |
| Cutting unused tools and their prompt text: 24% cheaper at the same completion | measured | Claude Code with Haiku 5.5, 50 Terminal-Bench tasks, three runs each, 78.0% completion in both arms. The authors propose the method | Chi and Wen, "Specialize by Subtraction", arXiv 2612.08852, 2026-12-05, https://arxiv.org/abs/2612.08852 | sources/L/arxiv_2612.08852.md, L20, L185, L229 |
| 15% on 20 new tasks, within noise | measured | SWE-bench Pro, two runs each; 95% interval from a 26.3% increase to a 39.3% saving; completion 95.0% against 97.5% | Same | sources/L/arxiv_2612.08852.md, L205, L243 |
| Two tools instead of four saved nothing more and lost 15 points | measured | 25 of 40 against 31 of 40 runs, 20 tasks, $0.510 against $0.512. The two-tool set came from another pruning method | Same | sources/L/arxiv_2612.08852.md, L251 |
| Subagents added 1.2 to 4.7 points for 2.6 to 3.8 times the cost, matched by one agent at equal cost | measured | The gains are on 30 random ProgramBench tasks over three GPT Sol releases; the 3.8 is NL2Repo with one release. The 4.7 owes 2.5 points to one task | Lyu et al., "When Are Parallel Subagents Effective for Coding?", arXiv 2611.33893, 2026-11-25, https://arxiv.org/abs/2611.33893 | sources/L/arxiv_2611.33893.md, L43, L144, L158, L170 |
| On hard tasks the gain fell from 8.8 to 2.8 points over three model releases | measured | 16 hard ProgramBench tasks: 8.8, 6.0, 2.8. On the random tasks the gain did not shrink | Same | sources/L/arxiv_2611.33893.md, L219-221, L260 |
| Two earlier compaction triggers made runs 1.47 and 1.70 times as costly and lowered success by 24 and 13 points, each effect clear at only one of the two | measured | Claude Code with Opus 5.5, 15 Terminal-Bench 4 tasks, 167K trigger lowered to 64.8K and 100.8K. Cost is detectable at 100.8K (not after correction for multiple tests), success at 64.8K | HarnessTax (above) | sources/L/arxiv_2612.05657.md, L427, L1507, L1525-1533 |

## Keeping and removing parts

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Summaries fired in 2% to 5% of runs, so they could not explain a larger gap | measured | Product harnesses at their normal windows on medical tasks | Wang et al., "MedicalHarness", arXiv 2610.05778, 2026-10-05, https://arxiv.org/abs/2610.05778 | sources/L/arxiv_2610.05778.md, L316-318, L860-862 |
| When a workaround stops firing, remove it | vendor | The Grokbot team logs every firing and a bot proposes the removal. Read as a write-up of a talk, not the recording | Katz, "Is the Agent Harness Dead?", 2026-08, https://ai.engineer/talks/7Y4sbZgBdnc-is-agent-harness-dead-jediah-katz-spacexai | sources/M/katz-aie.md, L15, L156 |
| Remove parts one at a time | vendor | After a radical cut could not match the old result or show which part mattered | Anthropic, "Harness design for long-running application development", 2026-03-24, https://www.anthropic.com/engineering/harness-design-long-running-apps | sources/M/anthropic-harness-design.md, L111 |
| In 21 comparisons the vendor's own harness never led or trailed the best alternative by a detectable margin, and it cost more than Pi in 17 | measured | Seven Claude and GPT-5.6 models on SWE-bench Lite, Terminal-Bench 2.0 and 4.0. "Best alternative" is the better of the other two harnesses. The cost gap is detectable in 15 of the 17 | HarnessTax (above) | sources/L/arxiv_2612.05657.md, L85, L226 |

## Traps

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Two vendor harnesses stop background processes when the run ends; on one task that needed the server they failed 17 of 48 runs, and Pi passed all 24 | measured | Claude Code 8 and Codex 9 failures, one Terminal-Bench 2.0 task, eight models. Runs that detached the server from the session passed | HarnessTax (above) | sources/L/arxiv_2612.05657.md, L343, L875 |
| Under a 30-second limit one wait became 334 calls | measured | One run of mini-SWE-agent on one task, reported by the makers of a rival harness | Zeng et al., "Freehand", arXiv 2612.02442, v2 2026-12-09, https://arxiv.org/abs/2612.02442 | sources/L/arxiv_2612.02442.md, L95, L545-547 |
| No limit lets it hang | measured | 34 runs in Pi, on Terminal-Bench 4 and TUA-Bench, sat in a final command that never returned. In one matched pair (one task, Kimi K3) another harness's 300-second limit returned the same hang as an error and the model recovered; the authors call the recovery partly fortunate | Li et al. (above) | sources/L/arxiv_2610.00917.md, L151-159 |
| A lead agent passed the ban on looking up solutions on in 24% of its subagent prompts | measured | GPT-5.6 Sol in Claude Code, Terminal-Bench Science. None of 187 subagents told to stay offline fetched benchmark material; 26 of 680 others did (all GPT-5.6 runs) | HarnessTax (above) | sources/L/arxiv_2612.05657.md, L337 |

## Unmeasured defaults

- **The two-swap table** (small harness, stronger model). A construction from the endings and rerun studies. The
  search found no tested procedure for a coding agent.
- **The order of what to set up first.** No source tested an order. It follows the effect sizes in that section.

The order in "Which part to change first" is also a judgement, and the file says so. So is keeping a guard against a
rare event.

## Derived numbers

- **5,832 runs.** The three benchmarks behind 1.8 and 15.9: 2,160 + 2,160 + 1,512. The study's total of 7,092 adds
  1,260 runs on Terminal-Bench Science.
- **57% and 30% for Opus 5.** Rounded from 36/63 = 57.1% and 19/63 = 30.2%.
- **15 points for two tools against four.** 77.5% − 62.5%.
- **1.5 to 1.8 times the cost.** Rounded from 1.48 to 1.76.
- **24 and 13 points for earlier compaction.** Rounded from 24.4 and 13.3.
- **23 points for the 128B model.** Rounded from 23.2.

## Left out

Checked against the saved text and cut for length:

- **The ZTE ablation.** Gates and stored state mostly raised completion (50% to 75%), retrieval mostly the content
  score (0.267 to 0.519), and both together gave 90% and 0.569. 120 cases, 13 runs, one workflow, ZTE's own system
  (arXiv 2611.17696, sources/M/cosight-business.md, L22, L362-370).
- **A planner with a rater on GAIA.** It added most for the strongest Claude model tested, at the harder level
  (Opus 4.7, +0.14), which speaks against dropping planners for every strong model. The plain loop had a different
  web tool (arXiv 2606.08529, sources/L/arxiv_2606.08529.md, L61-63, L133-135, L342).
- **An enforced gate with a separate verifier** on work that fits one session: 15 of 15 tasks against 14 of 15, no
  detectable difference, for 1.6 times the tokens (arXiv 2612.31933, sources/M/stopping-asymmetry.md, L1130-1148).
- **One line naming the exact test command** took a repeated mistake from five of five sessions to none in one
  repository; an incomplete list of known failures sent an unrelated task after them in four of five (arXiv
  2610.34938, sources/M/self-evolve.md, L81-92).
- **Nine free static tools** caught 8 of the 31 planted defects (arXiv 2611.29162, sources/M/fixed-or-deleted.md,
  L120-126).
- **Work with nothing to run:** a $137.50 debit a model refused twice and booked once, Anthropic's 98% of tests
  passing while a quarter of inputs matched, and DoorDash's sorting of misses. The section was cut.
- **Cockroach Labs disables the change before each code review** to confirm that the new tests fail. One team's
  practice; the rule rests on the 38 checks.

Not used:

- **"What teams say they wished they had done first"** as a basis for the set-up order. No source was named for it.
- **"Stored state adds nothing on short work."** The test compared an enforced gate and a verifier with none, not
  stored state.
- **Repair rates with the commercial checker** (26% to 69%, 46% to 90%, 45% to 93%). The seller's headline figures;
  the file uses only the deletion counts and the one-of-four case.

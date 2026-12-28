# Structure: how many agents, in what shape

Which structure fits the work, and what each added agent costs in tokens, errors and merges.

Contents: choose the shape, what several agents cost, reasons to add an agent, handoff or agent as a tool,
voting and debate, pipelines of role agents, parallel lanes, briefing, the checker, the orchestrator, retiring.

## Choose the shape

Read down and stop at the first row that fits.

| The work | The shape |
| --- | --- |
| The steps are known in advance, the input is structured, the output can be checked by code | A script. A model call only for the step that needs judgement (classify, extract, write), with a fixed output shape |
| One agent already does it well | One agent. Spend the effort on its context and its check |
| Tightly coupled decisions, shared files, step-by-step reasoning | One agent. Do not split |
| The stages are known, and some need judgement on messy input | A workflow. Code owns the order, the state and the hand-offs. Each stage is a short agent run with its own tools and a defined output |
| Open-ended, and a machine can check success (tests, a build, a count) | One agent in a loop with good tools |
| Open-ended, and success is a matter of taste | One agent, a person reviewing the plan, one reviewer in a fresh context |
| One agent drowns in what it reads (search results, logs, long files) | Keep the one writer. Add read-only helpers that return a short result |
| Truly independent units (per page, per package, per document), where one agent doing all of them is slow or unreliable | A manager that scopes the units, isolated workers, and the manager checking and merging |

A controlled comparison found central coordination improved a task that splits into parallel parts by about
81%, and every multi-agent variant made sequential planning worse, by 39% to 70%. Adding agents stopped paying
once a single agent already succeeded about 45% of the time, a rule of thumb from that one study. `[measured]`

Once a multi-agent shape is chosen, the task's shape picks the pattern.

| When | Do | Because |
| --- | --- | --- |
| The steps are known in advance | Code chains the agent runs | Orchestration in code is more predictable in speed, cost and performance than orchestration by a model `[vendor]` |
| Subtasks touch disjoint files and the merge is mechanical | Fan out to 2 to 4 lanes, merge at least daily | Speed grows far slower than the lane count, and cost faster (Parallel lanes) `[measured]` |
| Subtasks share files or state | One agent, or partition by dependency graph first | Eight agents on coupled work finished slower than one; a dependency-graph split gave up to 2.10x on 28 tasks (abstract only) `[measured]` |
| Breadth: searching or reading many sources | A lead with subagents that return short findings | Their reading stays out of the lead's context `[vendor]` |
| The work needs a frontier model's judgement, but most turns are routine | A frontier lead and a cheaper persistent worker, the lead delegating outcomes, not steps | Near-equal score at a fraction of the cost (What several agents cost) `[vendor]` |
| One answer must be more accurate | Sample one agent N times and pick or verify, before building debate or a team | At equal cost, team gains shrank or vanished in four studies (abstracts only) `[measured]` |
| A verifier exists: tests, a schema, a checker | A generator and a deterministic verifier, rounds capped, then a change of approach | Code caught more than a model checker in one study (abstract only) `[measured]` |

### The same shapes under vendors' names, as of 2026-12

| Shape | Anthropic | OpenAI Agents SDK | LangChain |
| --- | --- | --- | --- |
| Fixed sequence | Prompt chaining | Chaining agents in code | Custom workflow |
| Classify and dispatch | Routing | Code picks the next agent from a classification | Router |
| Fan out and merge | Parallelization: sectioning | Parallel runs in code | Router to several agents |
| Same task N times | Parallelization: voting | No named pattern | No named pattern |
| A lead delegates and owns the answer | Orchestrator-workers, orchestrator-subagent | Agents as tools | Subagents |
| A specialist takes over the conversation | Full handoff | Handoffs | Handoffs |
| Loop until accepted | Evaluator-optimizer, generator-verifier | An evaluator agent in a loop | Custom workflow |
| Instructions loaded on demand | Skills | No named pattern | Skills |

## What several agents cost

- Three to ten times the tokens of one agent on the same task. `[vendor]` In one independent study
  coding subagents cost 2.6 to 3.8 times as much, and on randomly drawn tasks one agent given the same budget did
  as well or better. `[measured]` With reasoning tokens matched, 58% to 515% more turns. `[measured]`
- Errors spread: amplified 17.2x among independent agents, 4.4x under a central coordinator. `[measured]` So
  if there are several agents, one of them coordinates and verifies.
- Agents on the same model make the same choices: 18 of 30 picked the identical branch name. `[measured]`
  Several of them agreeing is weak evidence.
- Parallel agents on shared code keep re-syncing with each other: in one wave 26% of commits only brought
  branches up to date. `[field]` Put coupled work in sequence. Writers in parallel on one codebase need a copy
  each, tests after merge and something that resolves conflicts. Even with a worktree each, 8 agents on coupled
  work were slower than 1. `[measured]`
- They draw on one usage allowance ([unattended.md](unattended.md), The loop and its limits).
- **Offer a specialist without mandating one; put no reviewer on every step.** On Anthropic's toy support
  desk (44 tickets, 2026-12), mandated delegation raised cost per ticket about 55%, the lead often redoing the
  lookup; a reviewer on every tool call raised it about 89% with no gain in accuracy. `[vendor]`
- **A cheaper worker under a frontier lead can cost far less for nearly the same score.** Cognition's harness
  scored 63.1 at $1.35 a task against 64.9 at $10.53 for Fable 5 alone at xhigh effort (its own FrontierCode
  1.1 Extended, data of 2026-08-07), with both models keeping persistent cached contexts. `[vendor]`

What they buy is breadth, parallel reading, a clean context and fresh eyes. They do not buy speed on coupled
work.

## Reasons to add an agent

Four hold up. The first three are one vendor's conditions `[vendor]`; the fourth is reported by several teams
`[converged]`.

1. **Context isolation.** Noisy work (searching, reading logs, running tests) whose output would flood the main
   context, returned as a short result.
2. **Real parallelism.** Units that do not depend on each other.
3. **Specialisation.** A step that needs its own tool set or access, or instructions that would conflict with
   the main agent's.
4. **Fresh eyes.** A check by something that did not do the work.

Anything else belongs in the main loop as a skill or a tool. The usual over-built design (a classifier, a
router, a fixed pipeline and an orchestrator in front of the model) collapses to one clear prompt, a few thin
tools and firm limits on the output. One customer found a single loop about twice as fast as its multi-agent
harness. `[vendor]` Too many tools calls for loading them on demand, not for a split ([tools.md](tools.md),
How many, and loading on demand). Do not mirror an org chart: a subagent per team or per job title.

## Handoff or agent as a tool

| When | Do | Because |
| --- | --- | --- |
| A specialist must talk to the user for the rest of the turn | A handoff: the specialist becomes the active agent | Anthropic recommends a full handoff only for this case; everything else is a skill and tools in the main loop `[vendor]` |
| One agent must combine results or own the final answer | An agent as a tool. Trim what the worker sees, and pass its answer through verbatim | A supervisor improved by nearly 50% after changes that included removing hand-off messages from workers' context and letting it forward a worker's answer instead of paraphrasing it (gpt-4o, a tau-bench variant with distractor domains, 2025) `[vendor]` |

- **Start from one context and test any split on several task sets; this rests on one preregistered study,
  known only from its abstract.** Over 8,000 workflows on nine models, no handoff design held up across task
  sets; one agent reading the whole request was cheapest on every model and never beaten on both quality and
  cost (2026-12). `[measured]`

## Voting, debate and repeated samples

- **Before building debate, voting or a team for accuracy, compare it with N samples from one agent at the
  same cost: four independent studies, known here only from their abstracts, found little or no reliable gain
  from extra agents over one.** Published gains are often measured against one greedy pass. An audit of 9
  published studies found 53 of 123 contrasts that beat a greedy pass turned zero or negative against a
  sampled baseline, with a mean difference of −0.042 against sampled or budget-matched baselines (2026-11).
  `[measured]`
- **Two equal-cost studies point the same way** (2026, abstracts only). An evolved planner, executor and
  critic team scored 0.769 against 0.754 for one evolved agent (p = 0.80) at 1.8 times the calls (ALFWorld, a
  frozen 7B model). On 300 synthetic credit memos a team of three caught 0.08 to 0.10 more defects on three of
  four models, raised more false alarms on all four and used 2.2 to 2.4 times the tokens. In an exploratory
  comparison, one agent sampled three times and flagging on any draw had higher balanced accuracy. `[measured]`
- **One ablation study, known only from its abstract, favours the feedback loop over roles.** Over 4,000
  ablations of machine-learning engineering agents, iterative feedback contributed more than architectural
  complexity, and multi-agent coordination could hurt as often as it helped (ICML 2026). `[measured]`

## Pipelines of role agents

A board where a designer, a builder and a tester each take a stage is a workflow, and it works when:

- **Code or the board owns the order**, not the agents negotiating it.
- **Each stage owns a different artifact.** The designer the design, the builder the code, the tester the
  report. One writer per working copy, and per shared memory page ([memory.md](memory.md), Writing,
  consolidating, forgetting).
- **Hand-offs are artifacts in files**, passed on as written. A builder that condensed the hand-over notes for
  its tester dropped the rules that mattered. `[field]`
- **"Done" for a stage is agreed before the stage starts**, as criteria someone can check.
- **A person reviews plans and designs**, where one bad line costs the most, more than finished code.
  `[vendor]`

It does not work as a way to speed up one piece of work by passing it through four roles. That is the telephone
game: each hand-off loses context, and in one vendor's experiment the role agents spent more tokens coordinating
than working. `[vendor]`

## Parallel lanes on one codebase

A lane is one agent with its own working copy, such as a git worktree. Coupled work stays in sequence.

- **Expect far less than one agent's worth per added lane.** Over 364 Claude Code runs by one developer
  (2026-07 to 2026-11), effective parallelism was 1.21 overall and 1.46 in the busiest window, and no agent
  ran for 60% of that window: lanes wait on the person. `[measured]`
- **Split only along file boundaries.** In one benchmark (Sonnet 4.5, 47 tasks, a worktree per agent,
  2026-09), independent work ran 2.7x faster at 4 agents and 3.4x at 8, at 7.21x the cost. Tightly coupled
  work ran 1.13x at 4 and 0.94x at 8, at 4.83x the cost, with success down from 75.0% to 58.3%; at 8 agents
  22% of the time went to conflicts and rebases. One author, one model. `[measured]`
- **In one benchmark, known only from its abstract, two agents on features that can collide did worse than
  doing both tasks alone.** Across over 600 paired coding tasks, agents working together succeeded about 30%
  less often (2026-01). `[measured]`
- **Merge at least daily.** A lane merged 24 days late left 92 files git could not merge, 56 minutes to
  resolve. `[measured]` Agent pull requests open at the same time conflicted in 19.8% of same-agent pairs and
  41.7% of pairs from different agents (747 pairs, 2026-07); 27.67% of agent pull requests conflicted with
  their base in an earlier dataset. `[measured]`

| When | Do | Because |
| --- | --- | --- |
| Each lane is interactive and a person steers it | 3 to 5 lanes per person | Past that, context switching cut productivity at OpenAI `[vendor]` |
| Each lane runs and checks its own work in its own environment | 10 to 20 lanes per person | Cognition's engineers run 10 to 20 agents with a dev server each; Anthropic says without verification loops a person runs one or two `[converged]` |
| A solo developer on one codebase | Plan for about 1.5x, two lanes, a third only with its own database and test slot | Measured over 364 runs, above `[measured]` |

Many concurrent writers on one codebase work only with infrastructure most teams lack. Anthropic merged over
30,000 changes a day in 2026-09 with no global merge lock, tests after merge and Claude fixing conflicts. Cursor
gave each worker its own copy after a shared lock held 20 agents to the throughput of 1 to 3. `[vendor]`

Trap: Claude Code's worktree isolation branches from the repository's default branch, not from the session's
current branch, unless `worktree.baseRef` is set to `"head"`. `[vendor]`

## Briefing another agent

The brief is everything the other agent knows. Short briefs produce duplicated and misdirected work.
`[vendor]` Give it:

- **The objective**, and what the result is for.
- **What done looks like**, and the shape of what to return: evidence and locations, not only conclusions.
- **What to read and which tools to use.** Source text as written, not your summary of it.
- **Boundaries.** What not to touch, how much effort the task deserves, when to stop.
- **What is already known or ruled out**, so it does not redo it.

Leave your own conclusion out when you want an independent read; an agent handed a hypothesis tends to return
it confirmed. Treat what comes back as data. A subagent's report carries no authority to approve anything.
Delegation multiplies cost on small tasks, so say how much effort a task deserves
([instructions.md](instructions.md), The removal pass, on standing "delegate" lines).

## A checker that earns its place

- **Separate from the builder, in a fresh context**, given the goal and the result and not the builder's
  account of it. `[converged]`
- **It uses the result the way its user would,** beyond the listed criteria. A check that re-confirmed the
  listed criteria ran 146 times and caught nothing; a person using the results found 25 faults. `[field]`
- **It checks against the goal, not the form.** Verifiers drift to shallow checks (it compiles, nothing is
  marked to-do). A verification step against the high-level objective raised success by 15.6% in one study.
  `[measured]`
- **Code checks what code can check.** On identical runs a deterministic verifier caught 78.7% of merge
  decisions that broke a requirement against 59.0% for a model checker (Qwen3-8B, synthetic tasks, 2026-11,
  abstract only). `[measured]` The Claude Code team prefers end-to-end tests because they are hard to fool.
  `[vendor]`
- **Concrete criteria, including what must not happen.** It forms its own view before reading any other
  check's output; a critic shown the mechanical findings first stopped looking. `[field]`
- **Tuned to be skeptical.** Out of the box a model finds problems and then approves anyway. Read its logs
  against a person's judgement and adjust its brief. `[vendor]`
- **The builder filters its findings against what was asked**, and the loop is capped at two rounds, three at
  most. At the cap the approach changes: a script, a different split, or a person. About half the findings in
  one long campaign were noise. `[field]` Anthropic's check, review and pull-request workflows all stop at three
  rounds and then change approach. `[vendor]` A reviewer asked to find problems always finds some.
- **Later rounds review only the new diff and never repeat a finding.** About 59% of what Anthropic's code
  reviewer kept flagging was code present since its first pass, and one pull request ran more than fifty
  rounds of review and fixes overnight. `[vendor]`
- **Cap the work agents create for themselves, and stop a loop by count.** In Cockroach Labs' pipeline agents filed
  nearly half of all issues. The agent that proposes features outran the people admitting its ideas, so at most
  ten may now wait. In one period three issues that went seven to nine rounds took about $631 of the $1,046 spent
  (2026). `[vendor]`
- **A missed case becomes a standing review rule only when it recurs:** seen in at least two pull requests,
  visible in a diff, surviving three agents that try to disprove it, and approved by a person. `[vendor]`
- **Sized to the change.** One reviewer for a small change. More only when more must find more. `[field]`
- **Kept only while it catches.** On work the model does reliably alone, a verifier is overhead; at the edge of
  its ability it still pays. `[vendor]` Count what each checker catches and remove the ones at zero, except
  a guard against a rare, serious event.

Testers and reviewers find different things: testers the faults of use, reviewers the precise departures from a
design. `[field]`

## The orchestrator's own duties

The orchestrator fails too; in one assessed day it was the weakest part of the system. `[field]` Its state,
its limits and its touchpoints with people follow [unattended.md](unattended.md). Three duties are its own:

- **It watches where work waits for a person**, not general activity. A watch kept only in the conversation
  was lost for eleven hours.
- **Every loop has a stop.** Not knowing when to stop is one of the largest shares of multi-agent failures.
  `[measured]`
- **It reports only what it checked**, and puts anything it needs from the owner first.

## Retiring a part

An agent, a stage or a check goes when it has stopped acting first, when it duplicates another part, or when
the current model no longer needs it. Delete it, leave one line where people will look saying what replaced it,
and take its instructions out of the other prompts that mention it.

# Evidence for unattended.md

One row per sourced claim in [../unattended.md](../unattended.md), in the order the claims appear. "Saved copy"
is a path under `~/dev/ai/SKILLS/_research/ai-systems-v2/`. Rows marked "checked 2026-12-01" are carried over
from the v1 evidence.md with its wording; `field` rows rest on [../lessons.md](../lessons.md).

## Before it runs alone

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Five questions before leaving a run alone: what is done, how it checks itself, what it may touch, what stops it, where the result goes and who signs off. Turn and budget limits stop a run; a stop hook can block finishing until a check passes | vendor | Guidance | Claude Code best practices, https://code.claude.com/docs/en/best-practices | checked 2026-12-01 |

## Done is a state

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| The agent marked features done without end-to-end testing. Prompting it to use browser automation tools improved this | vendor | Long-running coding harness, 2025 | Anthropic, "Effective harnesses for long-running agents", 2025-11-26, https://www.anthropic.com/research/effective-harnesses-for-long-running-agents | checked 2026-12-01 |
| A hook that only sends the agent back to look again buys little for its cost | measured | Rejecting the first "done" gained 2.1 to 6.2 points for 1.5 to 1.8 times the cost on seven models, none from Anthropic, OpenAI or Google; in a second study the request decided none of the matched pairs read | Zhang et al., arXiv 2610.34577, 2026-10-25, https://arxiv.org/abs/2610.34577 ; Li et al., arXiv 2610.00917, 2026-10-01, https://arxiv.org/abs/2610.00917 | agent-evals-harness/sources/M/retrofit-rethinking-verif.md, L205-222; agent-evals-harness/sources/L/arxiv_2610.00917.md, L163-167 |
| Claude Code's goal evaluator runs no commands and reads no files; it judges the condition from what the conversation shows, so "all tests in `test/auth` pass" works because the test run appears in the transcript | vendor | Claude Code `/goal` documentation, read 2026-12-11 | Anthropic, "Keep Claude working toward a goal", https://code.claude.com/docs/en/goal | sources/D/cc_goal.md |
| Telling the model to audit its progress claims against actual tool results "nearly eliminated fabricated status reports" | vendor | Stated for Claude Fable 5 | Claude Fable 5 prompting guide, https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-fable-5 | checked 2026-12-01 |
| The model sometimes ends a turn with a text-only progress update. Continue it against a checklist, and stop after two or three automatic continuations | vendor | Stated for Claude Opus 5.5 | Claude Opus 5.5 prompting guide, https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-5 | checked 2026-12-01 |
| A report format that always ends with a short retrospective had something useful in 32 of 36 runs | field | The owner's systems, 2026-08 to 2026-12 | lessons.md, Verification | references/lessons.md |

## The loop and its limits

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Anthropic SDK tool runner: loops until Claude returns a message without a tool use, or until `max_iterations` if you set it; no default value is documented | vendor | Documentation read 2026-12-11 | Anthropic, "Tool runner", https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-runner | sources/C/anth-tool-runner.md |
| OpenAI Agents SDK: alpha.5 limited each run to 10 model calls by default; v1.0.0-alpha.6 has no default limit (`max_turns=None`), "a tool or handoff loop can keep running and adding to your costs"; Classic still defaults to 10 calls | vendor | Release notes, v1.0.0-alpha.6 | OpenAI, openai-agents-python releases, https://github.com/openai/openai-agents-python/releases | sources/C/openai-agents-sdk-releases.md |
| OpenAI Agents SDK: exceeding `max_turns` raises `MaxTurnsExceeded`; an `error_handlers` entry for `"max_turns"` returns a controlled final output instead | vendor | Documentation read 2026-12-11 | OpenAI, "Running agents", https://openai.github.io/openai-agents-python/running_agents/ | sources/D/oai_sdk_running.md |
| AI SDK: `ToolLoopAgent` stops after 20 steps by default (`isStepCount(20)`) and logs a warning; `WorkflowAgent.stream()` applies no default step limit; `WorkflowAgent.generate()` stops after 20 | vendor | Documentation read 2026-12-11 | Vercel, "Loop control", https://ai-sdk.dev/docs/agents/loop-control | sources/D/aisdk_loop.md |
| Give each command a limit that comes back as an error with the output so far | measured | 34 runs in one harness hung in a last command; in one matched pair another harness's 300-second limit let the model recover. The reference text carries no mark | Li et al. (above) | agent-evals-harness/sources/L/arxiv_2610.00917.md, L151-159 |
| Start a spending cap at three to five times the cost of a normal run, then tighten it as you see real numbers | vendor | One scheduled-brief template on Claude Managed Agents | Anthropic, "Building effective agent automations", 2026-10-08, https://claude.dev/blog/building-effective-agent-automations/ | sources/D/cdev_automations.md |
| If a check is still failing after three rounds, Claude stops and brings in a human | vendor | The Claude Code team's practice | Anthropic, "How the Claude Code team thinks about verification", 2026-11-16, https://claude.dev/blog/how-the-claude-code-team-thinks-about-verification/ | sources/D/cdev_verification.md |
| PR Steward pushes at most 3 times for a given issue, then reports the attempted solutions; "if we keep running the same check and it keeps failing after three rounds, then the approach is probably wrong" | vendor | One product | Anthropic, "A practical guide to shipping with Claude Code", 2026-11-24, https://claude.dev/blog/the-work-after-you-open-a-pr/ | sources/D/cdev_shipping.md |
| While a backtest took several hours, agents repeatedly polled for completion, wasting tokens and filling their context with status checks | vendor | One customer account (Third Moment Research, Codex) | OpenAI, "How Third Moment Research runs 10,000 agents for 36+ hours", 2026-10-14, https://openai.com/index/third-moment-research/ | sources/D/oai_third_moment.md |
| Async tools are generally available in the Messages API (public beta in Managed Agents), on Claude Opus 4.8 and newer; the application tells Claude a result is coming later and Claude keeps working | vendor | Launch article, 2026-12-09 | Anthropic, "Keep agents working while they wait for tools", https://claude.com/resources/articles/async-tools | sources/D/claude_async_tools.md |
| Telling the model time matters and showing elapsed time cut a single Opus 5.5 agent at `medium` effort by 47% in time and 60% in cost on the median DRACO task, with an average score 4.1 points lower; on HLE and an internal physics set time fell 14% and 7% | measured | Anthropic-internal benchmarks, the vendor's own model | Anthropic, "Optimizing for cost and intelligence", https://platform.claude.com/docs/en/about-claude/models/optimizing-for-cost-and-intelligence | sources/A/a_cost_intel.md |
| The time budget is advisory and nothing stops the model at the limit, so keep your own timeout; under time pressure the model might search and verify a little less | vendor | Stated for Claude Opus 5.5 | Claude Opus 5.5 prompting guide, https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-5 | sources/D/anth_opus55_prompting.md |
| Seven builders and a designer in parallel used a five-hour allowance in under three hours; run about four at a time | field | The owner's systems | lessons.md, Running unattended | references/lessons.md |

## State that survives

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| A plan file that is fully self-contained and kept up to date, so that work can restart from the plan alone | vendor | One anecdote for the run length | OpenAI Cookbook, "Using PLANS.md for multi-hour problem solving", https://cookbook.openai.com/articles/codex_exec_plans | checked 2026-12-01 |
| The plan says how to start the system | vendor | A start script and progress file for long coding runs | Anthropic, "Effective harnesses for long-running agents", 2025-11-26, https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents | agent-evals-harness/sources/M/anthropic-effective-harnesses.md, L30, L71 |
| The plan says what was tried and failed | vendor | One research project's progress file | Anthropic, "Long-running Claude for scientific computing", 2026-03-23, https://www.anthropic.com/research/long-running-claude | agent-evals-harness/sources/M/anthropic-longrun-science.md, L34 |
| One team rewrote its scratchpad rather than appending to it, to keep agents from drifting over long runs ("A `scratchpad.md` should be frequently rewritten versus being appended to", listed among freshness mechanisms) | vendor | One team's long-running coding system | Cursor, "Towards self-driving codebases", 2026-02-05, https://cursor.com/blog/self-driving-codebases | sources/D/cursor_self_driving.md |
| A 300-character note written from the full record of earlier lives instead of from the previous note recovered 70% to 82% of the loss of a chain of eight agents | measured | 56 interactive worlds with hidden rules, six models, chain of eight agents with 300-character notes; arXiv v1 2026-10-14; abstract only | Liu et al., "Agents cannot hand over what they have not yet understood", arXiv 2611.18642, https://arxiv.org/abs/2611.18642 | sources/D/Dpaper_handover_understood.md |
| A run that dies loses only the step in flight when state is published at every step | field | The owner's systems | lessons.md, Running unattended | references/lessons.md |
| An orchestrator kept as timers inside one chat lost its watch after compaction: 674 minutes unwatched | field | The owner's systems | lessons.md, Running unattended | references/lessons.md |
| Adding dedicated fields for session intent and next steps to summaries improved performance. Goal drift after summarisation is the most insidious failure | vendor | One framework team | LangChain, "Context Management for Deep Agents", https://www.langchain.com/blog/context-management-for-deepagents | checked 2026-12-01 |
| Keep a path or URL to the full content when compressing | vendor | One product | Manus, "Context Engineering for AI Agents", 2025-07-18 | checked 2026-12-01 |
| Periodic fresh starts were needed against drift | vendor | One team's long-running coding system | Cursor, "Scaling long-running autonomous coding", 2026-01-14, https://cursor.com/blog/scaling-agents | checked 2026-12-01 |
| Context resets needed on one model were dropped on the next | vendor | Opus 4.6 against 4.5, Sonnet 4.5 | Anthropic, "Harness design for long-running application development", 2026-03-24, https://www.anthropic.com/research/harness-design-long-running-apps | checked 2026-12-01 |

## Durability and replay

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| A LangGraph retry re-runs the entire node: at-least-once semantics, not exactly-once side effects; application code must make effects idempotent | converged | LangGraph documentation, read 2026-12-11 | LangChain, "Fault tolerance", https://docs.langchain.com/oss/python/langgraph/fault-tolerance | sources/C/langgraph-fault-tolerance.md |
| During replay Temporal reuses previously recorded Activity results rather than issuing the same model or tool calls again | converged | Temporal's framework integrations | Temporal, "AI framework integrations are GA", 2026-10-30, https://temporal.io/blog/ai-framework-integrations | sources/C/temporal-ai-integrations-ga.md |
| Vercel Workflow retries errors thrown inside steps by default | converged | Workflow SDK documentation, read 2026-12-11 | Vercel, "Errors and retrying", https://workflow-sdk.dev/docs/foundations/errors-and-retries | sources/D/wf_errors.md |
| Use Cloudflare Agents alone (without Workflows) for tasks under 30 seconds | vendor | Cloudflare Agents documentation | Cloudflare, "Using Agents with Workflows", https://developers.cloudflare.com/agents/concepts/workflows/ | sources/D/cf_agents_workflows.md |
| On resume the node restarts from the beginning, so code before `interrupt()` runs again | vendor | LangGraph documentation | LangChain, "Interrupts", https://docs.langchain.com/oss/python/langgraph/interrupts | sources/D/lg_interrupts.md |
| Cloud agents on a work-stealing architecture ran at "one 9" of reliability; the migration to Temporal "took us past two 9s" | vendor | Cursor's cloud agents | Cursor, "What we've learned building cloud agents", 2026-06-02, https://cursor.com/blog/cloud-agent-lessons | sources/D/cursor_cloud_lessons.md |
| Temporal runs each model call as an Activity; Activities perform model calls, API requests and other side effects | vendor | Temporal's framework integrations | Temporal, 2026-10-30 (above) | sources/C/temporal-ai-integrations-ga.md |
| A durable agent turns LLM calls and tool executions into retryable steps | vendor | Workflow SDK documentation | Vercel, "Building durable AI agents", https://workflow-sdk.dev/docs/ai | sources/D/wf_durableagent.md |
| Containers cannot snapshot full state; a rescheduled, timed-out or crashed container loses the session. Hypervisor snapshots of memory, process trees and filesystem let a session resume after gaps of minutes to days | vendor | Cognition's cloud agents | Cognition, "What we learned building cloud agents", 2026-04-23, https://cognition.com/blog/what-we-learned-building-cloud-agents | sources/D/cognition_cloud_agents.md |
| The Agents SDK restores agent state in a fresh container from the last checkpoint with built-in snapshotting and rehydration | vendor | OpenAI Agents SDK | OpenAI, "The next evolution of the Agents SDK", 2026-04-15, https://openai.com/index/the-next-evolution-of-the-agents-sdk/ | sources/D/oai_agents_sdk_next.md |
| Count a post as sent only when the destination confirms it | vendor | One scheduled-brief template | Anthropic, 2026-10-08 (above) | sources/D/cdev_automations.md |
| The idempotency key must already be durable before the side effect runs; do not generate it inside the same node | vendor | LangGraph documentation | LangChain, "Fault tolerance" (above) | sources/C/langgraph-fault-tolerance.md |
| Every step invocation has a stable `stepId` that stays the same across retries; use it as the idempotency key for third-party APIs | vendor | Workflow SDK documentation | Vercel, "Idempotency", https://workflow-sdk.dev/docs/foundations/idempotency | sources/D/wf_idempotency.md |
| The integrations turn off, or ask developers to turn off, framework-level retry loops so Temporal manages retries and timeouts in one place | vendor | Temporal's framework integrations | Temporal, 2026-10-30 (above) | sources/C/temporal-ai-integrations-ga.md |
| Steps retry up to 3 times by default (`maxRetries = 3`, up to 4 attempts in total) | vendor | Workflow SDK documentation | Vercel, "Errors and retrying" (above) | sources/D/wf_errors.md |
| Side effects before `interrupt` should be idempotent; after a long interrupt, re-read external state (price, inventory, policy) before the mutating side effect | vendor | LangGraph documentation | LangChain, "Interrupts" (above) | sources/D/lg_interrupts.md |
| Moved from "eternal" agent workflows to shorter ones that exit after a single task, which makes version upgrades easier; agent loop, machine state and conversation state kept as decoupled components | vendor | Cursor's cloud agents | Cursor, 2026-06-02 (above) | sources/D/cursor_cloud_lessons.md |
| Back up shared session data. Upgrade all readers and writers before you enable new settings. Older experimental model-step workers reject the new cache fields | vendor | Release notes, v1.0.0-alpha.6 | OpenAI, openai-agents-python releases (above) | sources/C/openai-agents-sdk-releases.md |
| A crash before the first checkpoint becomes durable leaves the thread indistinguishable from one never invoked; record admission outside the checkpointer, for example an outbox row | vendor | LangGraph documentation | LangChain, "Checkpointers", https://docs.langchain.com/oss/python/langgraph/checkpointers | sources/D/lg_checkpointers.md |
| `"exit"` durability persists only when execution exits, so a process crash mid-execution cannot be recovered | vendor | LangGraph documentation | Same | sources/D/lg_checkpointers.md |
| `interrupt` pauses by throwing a special exception; wrapping it in a bare try/except catches it and the interrupt is not passed back | vendor | LangGraph documentation | LangChain, "Interrupts" (above) | sources/D/lg_interrupts.md |

## Scheduled and triggered runs

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Scheduled polls found work in 0 of 32 runs, at $21.64 in 31 hours | field | The owner's systems | lessons.md, Running unattended | references/lessons.md |
| A fixed window such as "the last 24 hours" leaves a gap on a late run and repeats items on an early one; give the agent a bookmark per source, the timestamp of the newest item read | vendor | One scheduled-brief template on Claude Managed Agents | Anthropic, 2026-10-08 (above) | sources/D/cdev_automations.md |
| When a source fails: keep its bookmark, write from the other sources, end with one line naming what could not be read | vendor | Same | Same | sources/D/cdev_automations.md |
| Look for today's edition in the channel before posting; count a post as sent only on `"ok": true` and a message ts; update ledger and bookmarks only after confirmation; if unclear, mark the run "maybe posted" and change nothing else | vendor | Same | Same | sources/D/cdev_automations.md |
| Re-read preferences every run from a store the agent cannot edit; if it cannot read the file, stop and say so instead of running on defaults | vendor | Same | Same | sources/D/cdev_automations.md |
| The agent calls this morning "yesterday" when it computes dates in the server's time zone; tell it the reader's zone | vendor | Same | Same | sources/D/cdev_automations.md |
| A run that hits its cap pauses instead of failing (`budget_reached`), so a cap set too low looks like a brief that went quiet | vendor | Same | Same | sources/D/cdev_automations.md |

## Cloud and background sessions

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Each task gets a fresh virtual machine with the repository cloned onto a new branch; the GitHub token never enters the VM, a proxy holds it and the session gets a short-lived credential that can push only to its own working branch | vendor | Claude Code cloud sessions | Anthropic, "Claude Code in the cloud: a field guide", 2026-10-06, https://claude.dev/blog/claude-code-in-the-cloud/ | sources/D/cdev_cloud_sessions.md |
| Each Codex cloud task has its own workspace; internet access is configured in the environment | vendor | Codex cloud documentation, read 2026-12-11 | OpenAI, "Codex cloud", https://developers.openai.com/codex/cloud | sources/D/codex_cloud_md.md |
| Idle VMs are reclaimed; reopening restores conversation history, not shell commands, subagents or session-scoped scheduled tasks that were running | vendor | Claude Code cloud sessions | Anthropic, "Use Claude Code in the cloud", https://code.claude.com/docs/en/claude-code-on-the-web | sources/D/cc_web.md |
| A Copilot session on GitHub Actions has a maximum execution time of 59 minutes, which cannot be extended or bypassed | vendor | GitHub Copilot coding agent documentation | GitHub, "About Copilot coding agent", https://docs.github.com/en/copilot/concepts/agents/coding-agent/about-coding-agent | sources/D/copilot_agent.md |
| Foreground commands time out after 2 minutes by default (10 at most) and then run in the background for up to 30 more | vendor | Claude Code cloud sessions | Anthropic, 2026-10-06 (above) | sources/D/cdev_cloud_sessions.md |
| A cloud session watching a pull request (auto-fix) is not notified about merge conflicts with the base branch, because GitHub emits no webhook when the base branch advances; ask it to rebase | vendor | Claude Code cloud sessions watching a PR (auto-fix) | Anthropic, 2026-10-06 (above); "Use Claude Code in the cloud" (above) | sources/D/cdev_cloud_sessions.md; sources/D/cc_web.md |
| Routines (research preview) run without approval prompts and by default push to `claude/`-prefixed branches | vendor | Claude Code routines | Anthropic, 2026-10-06 (above) | sources/D/cdev_cloud_sessions.md |
| A session counts as inactive while it waits for approval of an MCP connector tool call or an MCP sign-in, and can expire during that wait | vendor | Claude Code cloud sessions | Anthropic, "Use Claude Code in the cloud" (above) | sources/D/cc_web.md |

## Asking and deciding

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| A session froze for 136 minutes on a permission prompt nobody saw | field | The owner's systems | lessons.md, Running unattended | references/lessons.md |
| Agents told to stop and ask waited 74 to 510 minutes for answers that matched their own recommendation | field | The owner's systems | lessons.md, Running unattended | references/lessons.md |
| A request to the owner written five times at the end of long status messages was missed each time; once seen, resolved within three minutes | field | The owner's systems | lessons.md, Running unattended | references/lessons.md |
| Three kinds of human touchpoint: notify, question, review | vendor | Product design | LangChain, "Introducing ambient agents", 2025-01-14, https://www.langchain.com/blog/introducing-ambient-agents | checked 2026-12-01 |
| A fixed size limit added as a guard later blocked a production deploy; ask the owner before adding any gate that can stop a deploy or a task | field | The owner's systems | lessons.md, Adding structure | references/lessons.md |

## Safety

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| An agent that combines access to private data, exposure to untrusted content and a way to communicate externally can be made to leak the data; the remedy is not to combine the three | converged | Argument backed by many demonstrated exploits | Willison, "The lethal trifecta for AI agents", 2025-06-16, https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/ | checked 2026-12-01 |
| Within one session an agent should have at most two of: untrustworthy inputs, access to sensitive systems or private data, the ability to change state or communicate externally; with all three, human approval or another reliable validation | converged | Vendor security guidance | Meta, "Agents Rule of Two", 2025-10-31, https://ai.meta.com/blog/practical-ai-agent-security/ | checked 2026-12-01 |
| Auth is bundled with a resource or held in a vault outside the sandbox; git push and pull work without the agent handling the token; MCP calls go through a proxy that fetches OAuth tokens from a vault | vendor | Claude Managed Agents | Anthropic, "Scaling Managed Agents: decoupling the brain from the hands", 2026-04-08, https://www.anthropic.com/engineering/managed-agents | sources/C/anth-eng-managed-agents.md |
| In Anthropic-hosted cloud environments git credentials and signing keys stay outside the sandbox and a proxy authenticates with scoped credentials | vendor | Claude Code cloud sessions | Anthropic, "Use Claude Code in the cloud" (above) | sources/D/cc_web.md |

## Unmeasured defaults

None. Every rule without a mark is carried over from the v1 text unchanged.

## Derived numbers

- **16 runs of one call.** Vercel Workflow's default `maxRetries = 3` gives up to 4 attempts per step. A caller
  that also retries 3 times gives 4 attempts of the step: 4 × 4 = 16.

## Left out

- **"Poll long work every 3 to 5 minutes."** The plan and research file 04 §2.2 and §4 read Third Moment's fix as
  a 3-to-5-minute polling interval. The saved source says the fix cut the backtest itself from about 3 hours
  to about 3 to 5 minutes; it gives no polling interval. The file keeps only the polling waste and points to
  asynchronous results.
- **The outer harness at Third Moment that decides to retry, terminate or escalate an unfinished run.** One
  customer account; the file already says what happens at a cap.
- **Claude Code subagent `maxTurns`.** The saved documentation gives no default, so it has no row in the
  defaults table; output marked partial at the limit is a Claude Code detail.
- **Handoff-debt study (arXiv 2606.02875): context-bearing handoffs cut events by 20% to 59% and prompt tokens
  by 42% to 63%.** Abstract only, and the file's restart-note clause already uses the stronger handover study.
- **The task-budget countdown (6,000 against 40,000 tokens).** Owned by instructions.md (part 3 row).
- **Compaction measurements (Compact-Bench 16.0% against 79.1%; the Pi harness study).** Owned by context.md.
- **Restate's one request per session key, Inngest AgentKit, LangGraph durability-mode details beyond the
  `exit` trap, Cloudflare's 365-day approval wait.** Engine specifics; frameworks.md and approvals.md own them.
- **"A hosted agent service already provides durable sessions; add an engine only when the agent is one step in a
  larger process."** The saved sources state that sessions persist but not the second half; the condition is
  the research file's synthesis.
- **Cognition's 10 to 20 parallel sessions, Symphony's 3 to 5 per engineer.** Owned by architecture.md.
- **`claude -p` without `--bare` over untrusted repositories.** A security finding; security.md's owner.
- **The 93% approval figure and the classifier miss rate.** Moved to approvals.md (part 3).
- **Verification skills had the most measurable impact on output quality inside Anthropic.** Round-1 row
  (checked 2026-12-01): internal observation, no numbers. Anthropic, "Lessons from building Claude Code: how
  we use skills", 2026-06-03, https://claude.com/blog/lessons-from-building-claude-code-how-we-use-skills. No
  rule in unattended.md rests on it alone.

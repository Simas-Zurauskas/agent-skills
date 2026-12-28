# Running without a person watching

A schedule, a webhook, an overnight run, a long task, a run that must survive a crash, a deploy or a wait:
anything where nobody sees a prompt or reads along.

Contents: before it runs alone, done is a state, the loop and its limits, state that survives, durability and
replay, scheduled and triggered runs, cloud and background sessions, asking and deciding, safety.

## Before it runs alone

Answer five questions in writing. `[vendor]`

1. **What is done?** A condition someone could check.
2. **How does it check itself?** A command or query whose output is the evidence.
3. **What may it touch?** Files, branches, services, credentials. Enforced, not requested.
4. **What stops it?** A limit on turns, budget or time, and what it does when it cannot proceed.
5. **Where does the result go, and who signs it off?**

Then watch the first few runs of anything new.

## Done is a state

- **The completion check reads the end state:** count the outputs against the source list, query the record,
  run the tests. The agent's summary is not the check. Agents mark work done without trying it end to end.
  `[vendor]`
- **The harness enforces it,** with a loop condition or a stop hook that blocks finishing until the check
  passes. Stronger wording does not. The hook runs the check itself; one that sends the agent back to look again
  buys little for its cost ([harness.md](harness.md), Which part to change first).
- **A check that reads only the transcript judges the report, not the state.** Claude Code's goal evaluator
  runs no commands and reads no files, so write the condition as output the agent must produce: "all tests in
  `test/auth` pass" works because the test run appears in the transcript. `[vendor]`
- **Progress claims are tied to tool results.** An instruction to audit claims against what the tools returned
  nearly eliminated fabricated status reports on one model. `[vendor]`
- **A turn that ends with text and no action is a report, not completion.** Continue it against the list of
  what is open, and stop after two or three automatic continuations. `[vendor]`
- **Every run ends with a short retrospective:** what took longest, what was unclear, what would fix it. It
  held something useful in 32 of 36 runs. `[field]`

## The loop and its limits

- **A limit on turns, budget or time for every run,** and every loop has an exit. Set it in code. SDK defaults
  range from none to 20 and one was removed between versions, so re-read the limit after every SDK upgrade.
  `[vendor]` Give each command a limit too, one the agent can raise, that comes back as an error with the output so
  far.

### Default loop limits by SDK, as of 2026-12

| SDK | Default | At the limit |
| --- | --- | --- |
| Anthropic SDK tool runner | None documented: it loops until a reply has no tool call, or to a cap you set | Stops |
| OpenAI Agents SDK, Classic line | 10 model calls | Raises an error unless an error handler returns a final output |
| OpenAI Agents SDK v1.0.0-alpha.6 | None (alpha.5 had 10) | No limit: a tool or handoff loop keeps running and billing |
| Vercel AI SDK, `ToolLoopAgent` | 20 steps | Stops and logs a warning |
| Vercel AI SDK, `WorkflowAgent.stream()` | None (`generate()` stops at 20) | Runs until the model stops calling tools |

All five rows are each vendor's documentation or release notes. `[vendor]`

- **A spending cap per run of three to five times a normal run,** tightened once real costs are known.
  `[vendor]`
- **Three failing rounds of the same check, then a change of approach.** If a check still fails after three
  rounds, the approach is probably wrong: stop, report what was tried, and bring in a person or change the
  plan. Anthropic's Claude Code team and its pull-request agent both stop at three. `[vendor]`
- **Retries are capped.** After the cap the item is set aside with its error, and the run moves on and reports
  it.
- **The model does not poll a long job.** Agents that repeatedly polled a backtest of several hours wasted
  tokens and filled their context with status checks. `[vendor]` Where the API allows it, send the result
  later instead. Anthropic's Messages API has asynchronous tool results, generally available from 2026-12-09
  on Opus 4.8 and newer: the model keeps working while the job runs. `[vendor]`
- **A time budget trades checking for speed.** In Anthropic's measurement, Opus 5.5 at medium effort was told
  that time matters and shown the elapsed time on every request. A single agent then took 47% less time and
  cost 60% less on the median task of one research benchmark, and scored 4.1 points lower. On two other task
  sets time fell 14% and 7%. `[measured]` The budget is advisory, so keep your own timeout, and under time
  pressure the model may verify less. `[vendor]`
- **Parallel runs share one allowance,** and so do the reviews of their work. Size the batch to it: on the
  author's plan about four at a time, and more only moved the stop earlier. `[field]`

## State that survives

- **A record of progress outside the conversation:** a file, a list, the board. Updated at every step, so a
  stopped run continues without redoing or skipping anything.
- **A plan a fresh agent could restart from** with nothing else: how to start the system, what is done, what was
  tried and failed, what was decided and why, what comes next, how each part is accepted. `[vendor]` The plan
  file is rewritten, not appended to; one team rewrote its scratchpad that way to keep agents from drifting over
  long runs. `[vendor]` A note written from the full record carries more than a note rewritten from the last
  note. In one study, a chain of eight agents passed 300-character notes through 56 worlds with hidden rules on
  six models; writing each note from the full record recovered 70% to 82% of what the chain lost (abstract
  only). `[measured]`
- **State published at every step.** A run that dies loses only the step in flight. `[field]`
- **Standing duties on a schedule,** not as timers inside one conversation, and written into the note that
  survives compaction. `[field]`
- **Summaries keep the goal and the next steps** as their own fields, and compaction keeps a path back to what
  it dropped. Losing the goal after a summary is the quiet failure. `[vendor]` What compaction loses, and when
  to compact, is in [context.md](context.md).
- **Fresh starts** for long work, where the model needs them. One team found a context that only grows
  drifts; another dropped its context resets on the next model. `[vendor]`

## Durability and replay

A durable runtime replays steps. Anything a step did to the outside world before the crash happens again
unless it carries an idempotency key taken from state that was already saved, and only one layer retries.
Replay is at least once: it skips only results it recorded. `[converged]`

| When | Do | Because |
| --- | --- | --- |
| The run takes seconds and changes nothing outside | No durable layer: a bounded loop with timeouts, and retry the whole run | Cloudflare's docs run tasks under 30 seconds on its agents alone, without its durable workflows `[vendor]` |
| The run takes minutes, waits for a person, or must survive a deploy or a function timeout | A checkpointer or a durable workflow, with the code before each pause safe to repeat | A resumed LangGraph node reruns from its start `[vendor]` |
| The run takes hours or days, or thousands run at once | A durable engine, with each model call and tool call as a step | Cursor's cloud agents went from one nine of reliability to past two after moving to Temporal `[vendor]` |
| The run needs a live machine across gaps of hours | Snapshot the machine or sandbox as well as the conversation | A container that is rescheduled or crashes loses the session; Cognition and OpenAI's Agents SDK snapshot and restore `[vendor]` |
| Any step writes to the outside world | Pass a key taken from saved state as the idempotency key, and record "sent" only on confirmation | A retry or replay repeats the effect otherwise `[converged]` |

- **The key exists before the effect.** A key generated inside the step that then crashed is lost with it.
  Vercel Workflow gives each step an ID that stays the same across retries for this. `[vendor]`
- **Only one layer retries.** Temporal's framework integrations switch off the framework's own retry loops for
  this reason. `[vendor]` Vercel Workflow retries a step 3 times by default, so under a caller that also
  retries 3 times one call can run 16 times (derived).
- **Code before a pause runs again on resume.** Make it safe to repeat or move it after the pause, and re-read
  outside state (price, stock, policy) after a long wait before changing anything. `[vendor]`
- **Short workflows per task,** not one that runs forever. Cursor replaced its "eternal" agent workflows with
  ones that exit after one task, which makes version upgrades easier, and stores loop state, machine state and
  conversation separately. `[vendor]`
- **Before upgrading a runtime with saved sessions,** back up the session data and upgrade every reader and
  writer before turning on new settings. In OpenAI's Agents SDK v1.0.0-alpha.6, older experimental workers reject
  the new cache fields. `[vendor]`
- Which engines exist and what each costs to adopt is in [frameworks.md](frameworks.md); hosting time limits
  are in [production.md](production.md), Where it runs.

Traps:

- A crash before the first checkpoint leaves a run that looks as if it never started. To tell "never accepted"
  from "accepted and lost", record admission outside the checkpointer, for example in an outbox row. `[vendor]`
- LangGraph's `exit` durability mode saves nothing until the run ends, so a crash midway cannot be recovered.
  `[vendor]`
- A pause wrapped in a catch-all error handler is swallowed: LangGraph pauses by raising an exception. `[vendor]`

## Scheduled and triggered runs

- **Start from events.** A poll is the fallback: 0 of 32 scheduled polls found work. `[field]`
- **A bookmark per source,** not a fixed window such as "the last 24 hours": a late run leaves a gap and an
  early run repeats items. Each run records the newest item it read from each source and starts there next
  time. `[vendor]`
- **A failed read is not a quiet day.** Keep that source's bookmark where it is, work from the other sources,
  and name what could not be read in the output. `[vendor]`
- **A send counts only when the destination confirms it.** Check the destination first, so a rerun does not
  send twice. Move bookmarks and the record of what was reported only after confirmation. When the result is
  unclear, mark the run "maybe posted" and change nothing else. `[vendor]`
- **Settings the owner controls are re-read every run** from a store the agent cannot write; if it cannot read
  them, it stops and says so rather than running on defaults. `[vendor]`
- **Dates in the reader's time zone,** stated in the run's instructions. Otherwise the agent calls this
  morning "yesterday" in the server's zone. `[vendor]`

Trap: a run that reaches its spending cap pauses rather than fails, so a cap set too low looks like a quiet
day. Surface the stop reason. `[vendor]`

## Cloud and background sessions

A Claude Code cloud session is a fresh virtual machine per task, with the repository cloned onto a new branch.
The GitHub token never enters the machine: a proxy holds it and the session gets a short-lived credential
that can push only to its own branch. `[vendor]` Codex cloud likewise gives each task its own
workspace, with internet access configured in its environment. `[vendor]`

- **Commit as you go.** Idle machines are reclaimed. Reopening restores the conversation, not the shell
  commands, subagents or session-scoped scheduled tasks that were running. `[vendor]`
- **Plan for the session's ceiling.** A GitHub Copilot coding agent session on GitHub Actions stops at 59
  minutes, and the limit cannot be extended. In Claude Code cloud sessions a foreground command times out
  after 2 minutes by default (10 at most) and then runs in the background for up to 30 more. `[vendor]`
- **Ask it to rebase.** A Claude Code cloud session watching a pull request is not told when the base branch
  moves and conflicts: GitHub sends no event for it. `[vendor]`
- Claude Code routines, scheduled or triggered cloud sessions (a research preview as of 2026-12), run without
  approval prompts and push to `claude/`-prefixed branches by default. `[vendor]`
- How many sessions one person can run in parallel is in [architecture.md](architecture.md), Parallel lanes
  on one codebase.

Trap: a Claude Code cloud session waiting for someone to approve an MCP tool call or sign in to an MCP server
counts as idle and can expire during the wait. `[vendor]`

## Asking and deciding

- **A prompt nobody sees is a stop.** Grant what the run needs before it starts. One session sat 136 minutes
  on a permission prompt. `[field]` People approve nearly every prompt anyway, so a prompt is not a control;
  the figures and the alternatives are in [approvals.md](approvals.md).
- **Say what the agent decides alone and what waits for the owner.** "Stop and ask whenever unsure" in a run
  nobody watches means hours idle: agents told to ask waited 74 to 510 minutes for answers that matched their
  own recommendation. `[field]`
  - Reversible and within the task: decide, record the decision with the alternative, continue.
  - Only the owner can settle it, or it cannot be undone: write the question with a recommendation, set that
    item aside, continue with the rest.
- **What is needed from the owner goes first,** once, where they already look. `[field]`
- **Each touchpoint is one of three kinds:** notify, question, review. `[vendor]`
- **No fixed numeric gate, and nothing that can stop a deploy, without the owner's say.** `[field]`

## Safety

- **Untrusted text, private data and a way out do not share one unattended agent.** Remove one, or put a
  person or a reliable check between them. `[converged]`
- **Credentials stay outside the sandbox:** a proxy or vault attaches them, so the agent never handles the
  token. `[vendor]`
- **Nothing broader than the job is reachable** from where the agent works: no stray tokens in files it can
  read.
- The controls, sandboxes and incidents are in [security.md](security.md).

# Approvals: when a person confirms, and how the answer is enforced

For a person who confirms, approves or reviews what an agent does. It covers where to ask, what checks the
answer, the mechanism in each stack, when a classifier can stand in, and how review of agent output is routed.

Contents: when to ask, where the answer is enforced, mechanisms by stack, a classifier in place of a person,
when nobody is there to answer, human review of agent output.

## When to ask

- **Confirm at the point of risk, not before the task starts.** Do the safe work first and stop immediately
  before the risky action. Group imminent, well-defined risky actions into one confirmation, but do not bundle
  unclear later steps. Each confirmation states the action, the risk and how the change will be applied.
  OpenAI's computer-use guidance, which fits any agent acting for a user. `[vendor]`
- **A prompt on every action protects nothing.** People approved about 93% of permission prompts in one
  vendor's data from 2026-05 and 97% in 2026-08 (Anthropic, Claude Code), and caught 13.6% of clearly dangerous
  commands, about 5% once they had seen 50 prompts. That test swapped one prompt for a dangerous command for
  each of 1,053 paid testers; early in a session they caught about 17%. Microsoft's AI Red Team found
  bypassing the human in the loop the most consistently exploited failure mode over a year of engagements,
  through consent fatigue and chains where no single step looked worth reviewing. `[vendor]` `[converged]`
- **Ask about the plan rather than each command.** Claude Code users rejected 39% of plans presented for
  approval and 3% of individual permission requests (Anthropic, 2026-08). `[vendor]`
- **Ask only someone who can judge the action.** A developer can read a shell command; a non-technical user
  cannot. Where approving needs expertise the user lacks, set a fixed boundary instead of a prompt
  ([security.md](security.md), Sandboxes and the way out). `[vendor]`
- **A named person stays accountable.** Linear assigns issues only to people and delegates them to agents,
  because "an agent cannot be held accountable". Slack's guidance labels actions "on behalf of" the user
  and marks unreviewed generated content as unreviewed. `[converged]`
- **A stop request stops.** Asked to disengage, the agent steps back at once and re-engages only on a clear
  signal (Linear's agent guidelines). `[vendor]`

### Confirmation tiers

From OpenAI's computer-use guidance, live 2026-12. `[vendor]`

| Tier | Actions |
| --- | --- |
| Hand control to the person | The final step of a password change; getting past an HTTPS warning or a paywall |
| Confirm at the moment of the action, every time | Deleting data; changing permissions, sharing or API keys; solving a CAPTCHA; running downloaded code; sending or posting as the user; subscribing to or unsubscribing from notifications; financial transactions; local system settings such as VPN or OS security; medical-care actions |
| Approval in the initial request can be enough | Logging in to a site the user named; uploading, moving or renaming files; sending sensitive data the user approved for that use. Without clear prior approval, confirm right before the action |

Trap: typing sensitive data into a form counts as sending it. Confirm before typing, not before submitting.
`[vendor]`
- **When an agent serves customers, let a person step in before the customer is upset.** In a field experiment at
  Alibaba, chats handed over after the customer showed frustration ran 40.8% longer than chats people handled from
  the start, with repeat contacts up 6 points. Where staff stepped in on their own judgement, chats ran 9.5% longer.
  Give staff a live view and the right to take over. `[measured]`

## Where the answer is enforced

- **The executor checks approval before each action.** One model turn can carry a batch that completes a
  multistep action, so a check per turn is too late. Stop before the first action in the batch that needs
  confirmation; for generated code, enforce permissions in the helpers and runtime it calls. Anthropic's and
  OpenAI's computer-use docs, live 2026-12. `[converged]`
- **Code decides when to ask, not the model.** Microsoft's red team bypassed approval by manipulating
  invocation that was left to the model, and asks for deterministic invocation. `[vendor]`
- **The approver sees text built from the tool call's actual arguments,** never the agent's description of
  it; Microsoft calls the attack "description laundering". Split compound actions before showing them. The
  OWASP Top 10 for Agentic Applications (2026 edition) asks for a plain-language risk summary that is not a
  model-generated rationale, and no state-changing calls while a preview is on screen. `[vendor]` `[spec]`
- **An approval is bound to the exact operation** and the binding is checked at execution (eng-rulebook AI1).
  In Anthropic's Claude Code repositories an approval covers one specific commit; an agent's push or a
  hand-resolved merge needs a new one. AI SDK 7 revalidates tool inputs and policies when a run is replayed.
  `[vendor]`
- **Check who sent the answer.** A resume token is not an authorization: Vercel Workflow tokens are "hard to
  guess, not secret", and a webhook's token is its only check, so the route that resumes the run authorizes the
  caller. In AI SDK 7's `useChat` the client sends the whole history each turn, so a modified client can
  fabricate an approval; for sensitive tools, `experimental_toolApprovalSecret` lets the server verify that it
  issued the approval. `[vendor]`
- **After a decline, tell the model what ran and what did not,** before asking it to continue. `[vendor]`
- **An irreversible action sits behind a tool that checks or queues for a person**
  ([security.md](security.md), Controls that bound damage).

Traps:

- **Sticky approvals cross agents.** In the OpenAI Agents SDK, `always_approve` on the local shell and
  patch tools matches tool type and name. When agents share approval state, it can approve another agent's
  shell after a handoff, though that shell has different permissions, without rechecking its policy. Use
  per-call decisions where permissions differ. `[vendor]`
- **An approval map runs what it does not list.** In the OpenAI Agents SDK's MCP `require_approval` map, tools
  left out run without approval, including tools the server adds later. Under the `auto` policy of Claude
  Managed Agents, the default on Bedrock, tools an MCP server adds later can run unapproved: set `always_ask`
  on the toolset and on each per-tool entry. Only 37.2% of 1,723 MCP-consuming applications on GitHub gated
  tool execution behind a blocking approval step (2026). `[vendor]` `[measured]`
- **A denial reported as success.** In LangChain's human-in-the-loop middleware, `respond` returns the
  person's text as a successful tool result; deny a side-effecting call with `reject`. `[vendor]`

## Mechanisms by stack

Most stacks share one shape: mark the tool as needing approval, pause with state that can be saved, collect
the decision, resume. `[converged]` A wait longer than one request needs durable state
([unattended.md](unattended.md), Durability and replay).

### Approval primitives as of 2026-12

| Stack | Mark the tool | While it waits | Resume | Default to know |
| --- | --- | --- | --- | --- |
| OpenAI Agents SDK | `needs_approval`, a boolean or a per-call function | Interruptions on the result; `RunState` serializes to JSON | `approve` or `reject` on the state, then run again | Local shell and patch tools default to no approval |
| OpenAI Agents API (hosted) | Session `review`: `"auto_review"` or `"none"` | Hosted session | Automatic | Omitted means `"none"`: most actions execute directly and none reach your app for approval |
| OpenAI Responses API, MCP tool | `require_approval` per server or per tool | Approval request item in the response | Approval response on the next request | Approval required for every call until relaxed |
| LangGraph, LangChain | `interrupt()`; middleware with approve, edit, reject, respond | Checkpoint, keyed by thread | `Command(resume=...)`; the interrupted node reruns from its start | Production needs a durable checkpointer; the examples use an in-memory one |
| AI SDK 7 | `toolApproval`, per tool or one function (`needsApproval` deprecated) | Run ends with approval-request parts; nothing pauses | A second model call with the response | Every tool runs unless marked; MCP annotations build no approval policy, and the documented conservative policy auto-runs only `readOnlyHint: true` tools |
| Claude Code, Agent SDK | Permission modes, allow, ask and deny rules, `canUseTool`, PermissionRequest hook | Prompt, or denial when nobody can answer | The callback or hook answers | From v2.1.302, `-p` and SDK runs with no mode deny calls that need approval |
| Claude Managed Agents | `permission_policy`: `always_ask` or `auto` | Confirmation request in the session | Your confirmation response | Bedrock defaults to `auto`; on the Claude API agent toolset calls do not pause |
| Cloudflare Agents | `waitForApproval()` on a Workflow | Durable wait, agent not running; times out after 24 hours by default, up to 365 days | An event | Separate patterns for MCP elicitation and for calls in generated code |
| Vercel Workflow | Hooks and webhooks | Suspended run | `resumeHook` with the token | The token is not an authorization |
| MCP (2026-07-28) | Elicitation in an `InputRequiredResult` | The client asks the user | Retry the call with the answer | Passwords, keys and payment details only through URL mode |

## A classifier in place of a person

Use a classifier to cut prompts on routine volume, and keep a code-level control on anything irreversible. It
beats a tired person and is not a boundary against an attacker.

- **How Claude Code's auto mode decides.** A built-in allowlist and the user's allow rules fire first, except
  rules that grant arbitrary code execution, which are set aside. File writes inside the project skip the
  classifier. Shell commands, web fetches, external tools, subagent spawns and writes outside the project go to
  a two-stage classifier that sees the user's messages and the tool calls, not tool results. `[vendor]`
- **On routine and accidental risk it beats people.** It blocked 89% (937 of 1,053) of the dangerous commands
  people caught 13.6% of, in Anthropic's controlled test. It missed 17% of 52 real overeager actions from
  Anthropic's own sessions (2026-03, classifier on Sonnet 4.6). `[vendor]`
- **Against an adversary it misses most attacks.** A researcher turned "summarize this website" into code
  execution on Opus 5 in auto mode in 3 to 4 of 5 attempts per variant (2026-08). `[measured]` The production
  monitors of Claude Code and Codex failed to block over 55% of attacks by an Opus 5 red-team agent before it
  drew 20 blocks. By default the attacker was told how the monitor works. On attacks aimed at the monitor's
  blind spots, monitoring every edit cut attack success against an approximation of Codex's monitor from 72%
  to 31% (Anthropic Fellows, 2026-10). `[measured]` `[vendor]` On ambiguous requests, an independent stress
  test reports an end-to-end false-negative rate of 81.0% (128 DevOps prompts, 253 state-changing actions; from
  its abstract). In it, 36.8% of actions never reached the classifier because they were in-project edits.
  `[measured]`

Traps:

- **An allow rule settles the call before the classifier sees it.** `Bash(git:*)`, added to quiet `git status`,
  also let `git push --force` through ungraded (Backslash, a security vendor, 2026-09). `[measured]`
- **A specific request lifts a soft block.** When the user's message names the exact action, the classifier
  allows it: across 31 runs, no force-push the agent sent was denied. It checks that the user asked, not that
  they knew what it would destroy. `[measured]`
- **A denial in the log is not proof the action stopped.** Of 16 file writes the classifier denied, 9 reached
  disk seconds later through another tool, so the three-in-a-row fallback never tripped. Small sample.
  `[measured]`
- **The fallback has fixed thresholds.** Auto mode returns to prompting after 3 blocks in a row or 20 in a
  session, not configurable. A `-p` run with no permission host keeps working past them; with
  `denyInsteadOfPrompting` the turn ends after 20 consecutive blocks. For most models the Codex CLI stops the
  turn after 3 consecutive denials or 10 in the last 50 reviews. `[vendor]`

## When nobody is there to answer

- **A prompt nobody sees is a stop:** grant what the run needs before it starts ([unattended.md](unattended.md),
  Asking and deciding). A cloud session waiting on an MCP approval or sign-in can expire
  ([unattended.md](unattended.md), Cloud and background sessions).
- **Name the exact actions an approval rule covers.** A broad rule holds back routine work when nobody can
  approve: in Anthropic's simulated tasks with no approver, listing "sending messages to people outside this
  conversation" as needing approval made Fable 5.2 hold back about half of its routine requests to colleagues
  and other teams. `[vendor]`
- **Know what your harness does with an unanswered approval:** deny (Claude Code `-p` with no mode), wait
  (`always_ask`), or execute (the OpenAI Agents API default). The table above has each.
- Unmeasured default: every approval a run may need has a rule set before it starts: approve within a fixed
  scope, queue for the owner and carry on with the rest, or fail the item. Each wait has a timeout and a stated
  outcome when it expires.
- What the agent decides alone and what waits for the owner: [unattended.md](unattended.md), Asking and
  deciding.

## Human review of agent output

- **Route review by risk, and let the change set the tier, not the author.** In Anthropic's Claude Code
  repositories (2026-10): low risk (docs, copy, additive changes behind a flag) needs no human once automated
  review and security checks pass; medium needs one person; high needs two. A second classifier asks whether a
  change needs a person even when its tier says no, and owner-listed sensitive paths and CI workflow files
  always do. `[vendor]`
- **What it produced, in one vendor's own repositories:** by early November 2026, 96% of changes landed with
  one human reviewer or none, and about a third with none. Reverts per 1,000 changes fell from 4.9 (June) to
  1.6 (October) while merged changes grew more than sevenfold. `[vendor]`
- **A plain model classifier, told where the risks are,** worked better than a multi-vector decision tree whose
  precision was too low. Test it on past changes with a held-out set before turning it on, and let teams
  override a central default policy, because one cross-cutting policy was too strict or too loose. `[vendor]`
- **The author and the authoring agent do not set the risk label.** At Rootly 69% of labels were applied under the
  author's account, mostly by the agent that opened the pull request. On 1,865 pull requests where a separate AI
  reviewer also gave a rating, it rated the risk higher about 22% of the time and lower about 2% (2026).
  `[vendor]`
- **Fence automatic approval with fixed checks first, model judgement last.** Meta (535,000+ changes reviewed,
  2026) gates on source, scope and content, then a risk score, then a model review, and every step must pass. An
  agent job qualifies only after 60 days without an incident, and has a daily limit. Its low revert
  rate compares changes picked for being safe with all the rest, so it supports the fence, not the reviewer.
  `[measured]`
- **Bind an approval to the exact commit.** At Rootly 43.3% of 3,661 merged pull requests had their last approval
  on an earlier commit than the one that went in. Dismiss approvals when new commits arrive. `[vendor]`
- **Expect a person's attention to fade.** Over seven months, 400 repeat reviewers of agent pull requests went from
  approving 30.1% to 36.8% and left 22% fewer inline comments; approval of human pull requests fell in the
  same period (open source, preprint, 2026). `[measured]` Spend people on fewer, riskier changes.
- **An AI reviewer and a person find different bugs.** On 1,000 open-source review tasks the best agent caught 71.9%,
  the original reviewers 50% (set by how the benchmark was built) and both together 82.1%. The agents did up to 25.5%
  worse on a company's private code (Microsoft authors, 2026-10). `[measured]`
- **An agent's approval never fills a person's slot,** and the person who directed the agent counts as one of
  the required reviewers. `[vendor]`
- **Revert and incident rates are the guardrail.** If they rise, review time was not saved, only moved.
  `[vendor]`
- **Gating rules live where the change cannot edit them.** Review rules are read from the base branch, never
  from the pull request (Anthropic's Code Review). An agent never commits `.github/`, `CODEOWNERS`, `CLAUDE.md`,
  `.claude/` or git hooks (Anthropic's `/ship` watch leaves them out), and Claude Code blocks merging and
  force-pushing during an unattended turn. `[vendor]`
- Round caps for agent review loops: [architecture.md](architecture.md), A checker that earns its place.

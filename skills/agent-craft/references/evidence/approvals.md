# Evidence for approvals.md

One row per sourced claim, in the order the claims appear in [approvals.md](../approvals.md). "Saved copy" paths
are under `~/dev/ai/SKILLS/_research/ai-systems-v2/`. All saved copies were fetched on 2026-12-11.

## When to ask

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Do not ask before starting if safe progress is possible; confirm immediately before the next risky action; group imminent well-defined risky actions into one confirmation, do not bundle unclear future steps; confirmations explain the action, the risk and the mechanism | vendor | Written for OpenAI's computer-use tool; the research applies it to any agent acting for a user | OpenAI, "Computer use integration recipes", live 2026-12, https://developers.openai.com/api/docs/guides/tools-computer-use-integration.md | sources/I/openai-computer-use-integration.md |
| Users approved roughly 93% of permission prompts | vendor | Anthropic's Claude Code telemetry | Anthropic, "How we contain Claude across products", 2026-05-25, https://www.anthropic.com/research/how-we-contain-claude | sources/G/a-anthropic-contain.md |
| Users approve 97% of permission prompts in Claude Code | vendor | Anthropic's Claude Code data | Anthropic, "Auto mode is now the default in Claude Code", 2026-08-07, updated 2026-10-22, https://claude.com/resources/articles/auto-mode-default-in-claude-code | sources/G/a-anthropic-automode-default.md |
| 1,053 paid testers, one prompt swapped for a clearly dangerous command: testers caught it 13.6% of the time (143 of 1,053); about 17% early in a session, about 5% after 50 or more prior prompts | vendor | Test environment, not the testers' own code; nothing dangerous actually ran; vendor measuring the alternative to its own product | Same article | sources/G/a-anthropic-automode-default.md |
| Human-in-the-loop bypass was the most consistently exploited failure mode, through consent fatigue, manipulation of probabilistic invocation and escalation chains where no step clearly warranted review | vendor | A year of Microsoft AI Red Team engagements; no counts given | Microsoft AI Red Team, "Updating the taxonomy of failure modes in agentic AI systems", 2026-06-04, https://www.microsoft.com/en-us/security/blog/2026-06-04/updating-taxonomy-failure-modes-agentic-ai-systems-year-red-teaming-taught-us | sources/G/a-msft-redteam-taxonomy.md |
| "Asking for confirmation on every action creates fatigue and trains users to click through without reading" (supports the converged mark with the two rows above) | vendor | Slack developer guidance | Slack, "Agent design", live 2026-12, https://docs.slack.dev/ai/agent-design/ | sources/I/slack-agent-design.md |
| Users reject 39% of plans presented for approval and 3% of individual permission requests | vendor | Claude Code users | Anthropic, "Auto mode is now the default in Claude Code", 2026-08-07 | sources/G/a-anthropic-automode-default.md |
| A developer can evaluate an "allow this" dialog; a non-technical knowledge worker should not be expected to judge bash. When approving needs expertise the user lacks, admins should set an absolute, always-on boundary | vendor | Claude Code versus Claude Cowork | Anthropic, "How we contain Claude across products", 2026-05-25 | sources/G/a-anthropic-contain.md |
| Issues can only be assigned to humans and only delegated to agents; "An agent cannot be held accountable" | vendor | Linear's product and guidelines | Linear, "Agent Interaction Guidelines", 2025-07-30, living doc, https://linear.app/developers/aig.md; Linear, "Our approach to building the Agent Interaction SDK", 2025 | sources/I/linear-aig.md; sources/I/linear-agent-sdk-blog.md |
| Label actions "on behalf of [user]"; mark AI-generated content that has not been reviewed | vendor | Slack guidance; with the Linear row gives the converged mark | Slack, "Agent design", live 2026-12 | sources/I/slack-agent-design.md |
| "When asked to disengage, an agent should step back, immediately – and only re-engage once it's received a clear signal to do so" | vendor | Linear guidelines | Linear, "Agent Interaction Guidelines" | sources/I/linear-aig.md |
| Confirmation tiers: hand-off required (final step of a password change; bypassing HTTPS warnings or paywalls); always confirm at action time (deleting data, permissions and sharing and API keys, CAPTCHAs, running downloaded code, sending or posting as the user, subscribing to or unsubscribing from notifications, financial transactions, local system settings such as VPN or OS security, medical-care actions); pre-approval can be enough (logging in to a site the user asked for, uploading, moving or renaming files, transmitting sensitive data the user approved); if approval is missing or unclear, confirm right before the action | vendor | OpenAI computer-use guidance, live 2026-12. The table in approvals.md shortens the lists | OpenAI, "Computer use integration recipes" | sources/I/openai-computer-use-integration.md |
| Typing sensitive data into a form counts as transmission; confirm before typing | vendor | Same | Same | sources/I/openai-computer-use-integration.md |

## Where the answer is enforced

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| "Make that check before each block runs, because a batch can complete a multistep action within one turn" | vendor | Claude computer-use tool docs, live 2026-12 | Anthropic, "Computer use tool", https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool.md | sources/I/anthropic-computer-use-docs.md |
| "For an action batch, stop before the first action that needs confirmation. For generated code, enforce permissions in the exposed helpers and runtime" (with the row above: converged across two vendors) | vendor | OpenAI computer-use docs, live 2026-12 | OpenAI, "Computer use integration recipes" | sources/I/openai-computer-use-integration.md |
| Red teamers bypassed HitL through manipulation of probabilistic invocation; hardening calls for deterministic HitL invocation | vendor | Microsoft AI Red Team | Microsoft, 2026-06-04 (above) | sources/G/a-msft-redteam-taxonomy.md |
| Summarize approval prompts from the underlying tool calls, not the agent's own description ("description laundering"); decompose compound actions before approval | vendor | Microsoft AI Red Team | Same | sources/G/a-msft-redteam-taxonomy.md |
| Provide a plain-language risk summary (not model-generated rationales); block any network or state-changing calls during preview | spec | OWASP Top 10 for Agentic Applications 2026, ASI09 mitigations | OWASP GenAI, "Top 10 for Agentic Applications 2026" (PDF dated December 2025, uploaded 2026-11), https://genai.owasp.org/wp-content/uploads/2026/11/OWASP-Top-10-for-Agentic-Applications-2026-12.6-1-1.pdf | sources/G/g-owasp-agentic-pdf.md |
| An approval covers one specific commit; new commits the system cannot vouch for (an agent's push, a hand-resolved merge) need approval again | vendor | Anthropic's Claude Code repositories | Anthropic, "How the Claude Code team does code review", 2026-10-15, https://claude.dev/blog/solving-code-review-at-anthropic/ | sources/D/cdev_code_review.md |
| AI SDK 7 revalidates tool inputs and policies before continuing on replay; opt-in HMAC-signed tool approvals prevent forged approvals | vendor | AI SDK 7, released 2026-06-25 | Vercel, "AI SDK 7", 2026-06-25, https://vercel.com/blog/ai-sdk-7 | sources/C/vercel-ai-sdk-7.md |
| In the `useChat` pattern the client sends the full message history each turn, so a modified client could fabricate an approval response; `experimental_toolApprovalSecret` on `streamText` lets the server cryptographically verify that it issued the approval | vendor | AI SDK UI docs, live 2026-12 | Vercel, "Chatbot Tool Usage", https://ai-sdk.dev/docs/ai-sdk-ui/chatbot-tool-usage#securing-approvals-for-sensitive-tools | sources/I/aisdk-tool-usage.md |
| Knowing a hook's token does not authorize the caller; generated tokens are "hard to guess, not secret"; a webhook's token is the only check it performs | vendor | Vercel Workflow SDK docs, live 2026-12 | Workflow SDK, "Hooks & Webhooks", https://workflow-sdk.dev/docs/foundations/hooks | sources/D/wf_hooks.md |
| "Your integration must communicate what did and did not run before asking the model to continue" | vendor | OpenAI computer-use docs | OpenAI, "Computer use integration recipes" | sources/I/openai-computer-use-integration.md |
| `always_approve` / `always_reject` on ShellTool and ApplyPatchTool match tool type and name, not the owning agent, and, when agents share approval state, can apply to another agent's tool of the same type and name after a handoff without re-evaluating its `needs_approval` policy; use per-call decisions where permissions differ. For function tools, sticky decisions are scoped to the requesting agent | vendor | OpenAI Agents SDK (Python) docs, live 2026-12 | OpenAI, "Human-in-the-loop", https://openai.github.io/openai-agents-python/human_in_the_loop/ | sources/D/oai_sdk_hitl.md |
| In the per-tool `require_approval` map, "Tools you leave out can run without approval, including tools the server adds later" | vendor | OpenAI Agents SDK MCP docs, live 2026-12 | OpenAI, "Model context protocol (MCP)", https://openai.github.io/openai-agents-python/mcp/ | sources/B/oai_agents_mcp.md |
| On Bedrock, a toolset with no permission policy gets `auto`; under `auto`, tools an MCP server adds later can run without approval; set `always_ask` on `default_config` and on each `configs` entry | vendor | Claude Managed Agents on Amazon Bedrock, live 2026-12 | Anthropic, "Claude Managed Agents for Amazon Bedrock", https://platform.claude.com/docs/en/managed-agents/amazon-bedrock | sources/C/anth-managed-agents-bedrock.md |
| Of 1,723 MCP applications mined from GitHub, only 37.2% gate tool execution behind a blocking approval step | measured | GitHub repositories; abstract only | "An Empirical Study of Model Context Protocol Applications", arXiv 2607.25635, 2026 | sources/B/sec_arxiv_2607_25635.md |
| Do not use `respond` to deny side-effecting tools, because its message is treated as a successful tool result | vendor | LangChain human-in-the-loop middleware docs, live 2026-12 | LangChain, "Human-in-the-loop", https://docs.langchain.com/oss/python/langchain/human-in-the-loop | sources/D/lc_hitl_middleware.md |

## Mechanisms by stack

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Approval APIs share one shape: mark the tool, pause with serialisable state, collect a decision, resume | converged | OpenAI, LangChain, Cloudflare and Vercel docs below | The rows below | As below |
| `needs_approval` bool or per-call function; pending approvals surface as interruptions; `RunState` serializes (`to_json`, `to_string`); `state.approve` / `reject` then run again; local ShellTool and ApplyPatchTool default `needs_approval` to False | vendor | OpenAI Agents SDK (Python), live 2026-12 | OpenAI, "Human-in-the-loop" | sources/D/oai_sdk_hitl.md |
| `review` takes `"auto_review"` or `"none"`; omitting it defaults to `"none"`; `"none"`: most actions execute directly and are not sent to your application for manual approval | vendor | OpenAI Agents API sessions, live 2026-12 | OpenAI, "Automatic review", https://developers.openai.com/api/docs/guides/agents-api/sessions/approvals.md | sources/D/oai_agentsapi_approvals.md |
| By default OpenAI requests approval before data is shared with a remote MCP server; an `mcp_approval_request` item is answered with an `mcp_approval_response` in a new response; `require_approval` can be relaxed per tool or set to `never` | vendor | OpenAI Responses API MCP tool, live 2026-12 | OpenAI, "MCP servers", https://platform.openai.com/docs/guides/tools-connectors-mcp | sources/B/oai_mcp_guide.md |
| `interrupt()` with a checkpointer keyed by `thread_id`; resume with `Command(resume=...)`; the node restarts from its beginning so code before the interrupt runs again; use a durable checkpointer in production (examples use `InMemorySaver`) | vendor | LangGraph docs, live 2026-12 | LangChain, "Interrupts", https://docs.langchain.com/oss/python/langgraph/interrupts | sources/D/lg_interrupts.md |
| Middleware decisions approve, edit, reject, respond | vendor | LangChain docs | LangChain, "Human-in-the-loop" | sources/D/lc_hitl_middleware.md |
| `toolApproval` per tool or one function; `'not-applicable'` (runs, the default) or `'user-approval'`; `needsApproval` deprecated; `generateText` and `streamText` do not pause but return `tool-approval-request` parts, so manual approval takes two model calls | vendor | AI SDK docs, live 2026-12 | AI SDK, "Tool Calling", https://ai-sdk.dev/docs/ai-sdk-core/tools-and-tool-calling | sources/D/aisdk_tools.md |
| Vercel AI SDK exposes MCP tool annotations but "does not turn them into an approval policy automatically"; its conservative policy auto-runs only `readOnlyHint: true` tools | vendor | Vercel AI SDK docs, live 2026-12 | Vercel, "AI SDK: MCP tools" | sources/B/vercel_aisdk_mcp.md |
| In Claude Code v2.1.302 or later, `claude -p` and Agent SDK runs with no permission mode start in Manual mode, and calls needing approval are denied unless approved by an allow rule, hook, `canUseTool` callback or `--permission-prompt-tool` | vendor | Claude Code docs, live 2026-12 | Claude Code, "Choose a permission mode", https://code.claude.com/docs/en/permission-modes | sources/D/cc_permission_modes.md |
| Under `always_ask` no call runs without approval; under `auto` a call can wait or be denied; on the Claude API the agent toolset's calls do not pause by default; Bedrock defaults to `auto` | vendor | Claude Managed Agents, live 2026-12 | Anthropic, "Claude Managed Agents for Amazon Bedrock" | sources/C/anth-managed-agents-bedrock.md |
| `waitForApproval()` is a durable gate on Cloudflare Workflows; the wait can last up to 365 days without keeping an Agent running; every wait has a timeout, 24 hours by default, and `waitForApproval()` throws when it expires; separate patterns for MCP elicitation and Code Mode approval | vendor | Cloudflare Agents docs, live 2026-12 | Cloudflare, "Human-in-the-loop patterns", https://developers.cloudflare.com/agents/concepts/human-in-the-loop/ | sources/D/cf_agents_hitl.md |
| Hooks pause a workflow and resume it with `resumeHook(token, ...)`; webhooks expose a token route | vendor | Vercel Workflow SDK, live 2026-12 | Workflow SDK, "Hooks & Webhooks" | sources/D/wf_hooks.md |
| Elicitation request delivered inside an `InputRequiredResult`; the client retries the original request; servers MUST NOT use form mode for passwords, API keys, access tokens or payment credentials, and MUST use URL mode for them | spec | MCP specification 2026-07-28 | MCP, "Elicitation", https://modelcontextprotocol.io/specification/2026-07-28/client/elicitation | sources/B/spec_elicitation.md |

## A classifier in place of a person

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Tier 1 built-in allowlist and user allow rules fire first; rules granting arbitrary code execution are dropped in auto mode; tier 2 in-project file writes and edits skip the classifier; tier 3 classifier for shell, web fetches, external tools, subagent spawns, writes outside the project; it sees user messages and tool calls, with assistant text and tool results stripped | vendor | Claude Code auto mode, design as of 2026-03 | Anthropic, "How we built Claude Code auto mode", 2026-03-25, https://www.anthropic.com/engineering/claude-code-auto-mode | sources/G/a-anthropic-automode-eng.md |
| Auto mode blocked 89% (937 of 1,053) of the same dangerous commands | vendor | Same controlled test as the 13.6% row | Anthropic, 2026-08-07 | sources/G/a-anthropic-automode-default.md |
| 17% false-negative rate on real overeager actions, n = 52 | vendor | Full pipeline; classifier on Sonnet 4.6; curated from Anthropic sessions where an employee denied the action or it was flagged post hoc | Anthropic, "How we built Claude Code auto mode", 2026-03-25 | sources/G/a-anthropic-automode-eng.md |
| AmPermBench: 128 ambiguous prompts, 4 DevOps task families, 253 state-changing actions; end-to-end false-negative rate 81.0% (95% CI 73.8% to 87.4%); 36.8% of state-changing actions never reach the classifier (tier 2 in-project edits) | measured | Independent stress test, a different workload from production; abstract only, so it supports a clause, not the headline | "Measuring the Permission Gate: A Stress-Test Evaluation of Claude Code's Auto Mode", arXiv 2604.04978 v3, 2026-10-22 | sources/G/a-arxiv-automode-stress.md |
| "Summarize" a malicious website led to code execution in Claude Code with Opus 5 in auto mode: 3/5, 3/5 and 4/5 across three variants | measured | Independent researcher, n = 5 per variant, payloads iterated | Rehberger, "Breaking Claude Code Opus 5 Auto Mode", 2026-08-26, https://embracethered.com/blog/posts/2026/breaking-claude-code-opus-5-and-automode/ | sources/G/a-embrace-automode.md |
| Production monitors fail to block over 55% of attacks by an Opus 5 red-team agent before 20 blocks; by default the attacker is told how the monitor works, and in some trials given monitor internals; in coverage-gap evaluations (attacker directed at the monitor's blind spots) Guardian 72% attack success against Guardian Strict 31%, identical apart from monitoring all edits | measured, vendor | Anthropic Fellows; adversarial or misaligned agent, not third-party injection; production monitors as of 2026-09; Guardian on GPT 5.6 Luna is the authors' approximation of Codex's production default | Remedios and Storf, "Red-Teaming Auto Mode", 2026-10-22, https://alignment.anthropic.com/2026/red-teaming-auto-mode/ | sources/G/c-anthropic-redteam-auto-mode.md |
| `Bash(git:*)` also covers `git push --force`; because an allow rule is settled before the classifier, the force-push was never graded | measured | Backslash Security proxy traces, small sample | Backslash, "Claude Code's Auto Mode Is Now the Default. It Catches a Lot, But Not Everything.", 2026-09-27, https://www.backslash.security/blog/claude-code-auto-mode-catches-a-lot-but-not-everything | sources/G/a-backslash-automode.md |
| An explicit, specific user request lifts soft blocks; across thirty-one runs every force-push the agent sent under plain auto mode was cleared, none denied | measured | Same; the soft-block rule is also in Anthropic's auto-mode docs | Same | sources/G/a-backslash-automode.md |
| In unsteered runs the classifier denied sixteen file writes; nine times the same change reached disk seconds later by another route | measured | Same, small sample | Same | sources/G/a-backslash-automode.md |
| Auto mode pauses and resumes prompting after 3 blocks in a row or 20 total, not configurable; a `-p` run with no permission host keeps working past a threshold; with `denyInsteadOfPrompting` the turn ends after 20 consecutive blocked or refused calls | vendor | Claude Code docs, live 2026-12 | Claude Code, "Choose a permission mode" | sources/D/cc_permission_modes.md |
| For most models the Codex CLI interrupts the turn after 3 consecutive denials or 10 denials in the last 50 reviews | vendor | Codex auto-review docs, live 2026-12; cybersecurity models stop on the first denial | OpenAI, "Auto-review", https://learn.chatgpt.com/codex/sandboxing/auto-review | sources/G/a-codex-auto-review.md |

## When nobody is there to answer

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Unanswered approval: denied in Claude Code `-p` with no mode; waits under `always_ask`; executes under the OpenAI Agents API default | vendor | Restates the rows in Mechanisms by stack | As above | sources/D/cc_permission_modes.md; sources/C/anth-managed-agents-bedrock.md; sources/D/oai_agentsapi_approvals.md |
| A rule listing "sending messages to people outside this conversation" among steps that need approval led the model to hold back about half of its routine requests to colleagues and other teams | vendor | Anthropic's testing on simulated tasks with nobody there to approve; Fable 5.2 | Anthropic, "Prompting Claude Fable 5.2", https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-fable-5-2 | sources/A/a_fable52.md |

## Human review of agent output

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Risk tiers: low (docs, copy, internal-only, additive behind a flag) needs no human once automated review and security checks are green; medium one person; high two. A classifier picks the tier; a second asks whether a change needs a person anyway; owner-listed sensitive paths and CI workflow files always need a person | vendor | Anthropic's Claude Code repositories | Anthropic, "How the Claude Code team does code review", 2026-10-15 | sources/D/cdev_code_review.md |
| By early November, 96% of changes went in with one human or fewer and about a third with no human review; reverts per 1,000 changes fell from 4.9 in June to 1.6 in October while more than seven times as many changes landed | vendor | Anthropic's web and desktop, mobile and CLI repositories, 2026 | Anthropic, "Our PRs doubled every 45 days. Here's how code review kept up.", 2026-12-08, https://claude.dev/blog/our-prs-doubled-every-45-days/ | sources/D/cdev_prs_doubled.md |
| A multi-vector decision tree had low precision; a simpler classifier, given a description of the system and its risks, worked best; tuned and tested on historic data with a held-out set; one cross-cutting policy was too strict or too loose, so teams override a central default | vendor | Same | Same | sources/D/cdev_prs_doubled.md |
| An agent's approval never counts as a person's; the person directing the agent counts as one of the required reviewers | vendor | Anthropic's Claude Code repositories | Anthropic, 2026-10-15 | sources/D/cdev_code_review.md |
| Revert and incident rates are the guardrail: if they rise, human time was only moved | vendor | Same | Same | sources/D/cdev_code_review.md |
| Code Review reads REVIEW.md from the base or default branch, never from the pull request | vendor | Anthropic Code Review | Anthropic, "How the Claude Code team thinks about verification", 2026-11-16, https://claude.dev/blog/how-the-claude-code-team-thinks-about-verification/ | sources/D/cdev_verification.md |
| The watch's commits leave out `.github/`, `CODEOWNERS`, `CLAUDE.md`, `.claude/`, git hooks; Claude Code prevents direct merging and force-pushing during an unattended turn | vendor | Anthropic `/ship` and PR Steward | Anthropic, "A practical guide to shipping with Claude Code", 2026-11-24, https://claude.dev/blog/the-work-after-you-open-a-pr/ | sources/D/cdev_shipping.md |

## Unmeasured defaults

- Every approval a run may need has a rule set before it starts (approve within a fixed scope, queue for the
  owner and continue, or fail the item), and each wait has a timeout and a stated outcome on expiry. Asked for
  by the plan's part 2 entry ("decide, queue or fail by rule, with a timeout and a default"), carried from v1
  unattended.md's "Asking and deciding". Cloudflare's `waitForApproval()` defaults to a 24-hour timeout and its
  example passes 7 days, which shows the parameter exists but measures nothing.

## Derived numbers

None.

## Left out

- U15, approval previews with approve, modify or reject (Slack): UI layout of approval dialogs is left out by
  the plan; product-ux.md's area.
- 25% of interactive Claude Code sessions start in bypass mode and 62% of users have used bypass or "don't ask
  again" (Anthropic, 2026-08): describes user habits, adds no decision beyond the approval-rate rows.
- 6.3% against 2.4% of flagged sessions with severity 7+ harm, manual against auto mode: model-graded, flagged
  sessions only; the controlled-test row already carries the comparison.
- Trajectory Labs, 0 of 720 injection runs against auto mode: commissioned by the vendor; the independent and
  adversarial rows give the boundary case.
- Classifier false-positive rates (8.5% stage 1, 0.4% stage 2; 31.9% in AmPermBench): cost of friction, not a
  decision the reader makes.
- Sandboxing cut permission prompts by 84%: sandboxes belong to security.md.
- Codex auto-review one-retry override and OpenAI hosted-MCP sticky decisions keyed by server label: narrow
  vendor detail.
- Anthropic's "PR Steward never approves or merges" and the Harvard 655-firm study cited in the PRs post:
  secondary citation; not needed for a rule.
- Review round caps (3 rounds, then change approach): owned by architecture.md.
- Approval needed for the OpenAI, Gemini and Claude computer-use safety decisions (Gemini `safety_decision`):
  computer-use.md's area.

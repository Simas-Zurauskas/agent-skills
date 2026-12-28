# Frameworks, SDKs and runtimes

Which layer of an agent stack to buy and which to own: the SDK, the harness, the hosted agent service and the
durable engine. Products and their traps are as of 2026-12-11.

Contents: three layers, which layer to buy and which to own, what each vendor ships, defaults that bite,
interoperability standards, when a durable engine is needed, traps.

## Three layers

LangChain, Cloudflare and Vercel each describe their stack with the same three words. The order differs:
LangChain puts its harness on top of its framework, Cloudflare its framework on top of a harness, and LangChain
calls the lines blurry. Choose each layer on its own merits. `[converged]`

| Layer | What it does | Examples as of 2026-12 |
| --- | --- | --- |
| Framework | Abstractions, project structure and conventions for model calls and tools | LangChain, Vercel AI SDK, Pydantic AI, Mastra, Flue |
| Harness | The loop and its defaults: which tools exist, how context is compacted, how subagents start, when to stop | Claude Agent SDK, OpenAI Agents SDK v1, Deep Agents, eve, Pi |
| Runtime | Keeps the loop alive across crashes, deploys and waits: durable execution, state, streaming | LangGraph, Vercel Workflow SDK, Temporal, Restate, Cloudflare Agents SDK |

- **A hosted agent service is a harness and a runtime that the vendor operates.** Claude Managed Agents and the
  OpenAI Agents API share one model: an agent (model, instructions, tools, MCP servers), an environment
  (the vendor's sandbox or your own), a durable session, and events in and out. `[converged]`
- **The model vendors offer their own coding-agent loop as the general harness.** Anthropic renamed the Claude
  Code SDK to the Claude Agent SDK because that harness had "begun to power almost all of our major agent
  loops". The OpenAI Agents SDK v1 runs the Codex CLI's loop inside your Python process. `[converged]`
- **A framework can sit on top of a vendor harness.** Vercel AI SDK 7's experimental HarnessAgent runs Claude
  Code, Codex or Pi behind the AI SDK agent interface. Microsoft Agent Framework 1.0 wraps the GitHub Copilot SDK
  and Claude Code as agents, as a preview feature. `[converged]`

## Which layer to buy, which to own

- **Start with the model vendor's SDK and a loop you can read.** With seven Claude and GPT models on coding
  work, a small harness (Pi) lost no detectable success against the vendors' own and cost less in 17 of 21
  comparisons. `[measured]` A small model or a tight window gains from a fuller one ([harness.md](harness.md)).
  Unmeasured default: add a runtime only when a trigger in "When a durable engine is needed" applies. No
  independent study of an orchestration framework such as LangGraph against a plain loop was found; every overhead
  figure below is a vendor measuring its own product.
- **A vendor tunes its harness to its own models; do not count on that for a better result.** Anthropic:
  harnesses encode assumptions about what the model cannot do, and those go stale; context resets added for
  Claude Sonnet 4.5 were dead weight on Opus 4.5. OpenAI: new model capabilities "often" mean reworking the
  harness, which it maintains alongside its models. The gain is upkeep you do not do; the price is being tied to
  one vendor. `[vendor]`
- **Measure what the harness adds to every turn.** LangChain cut input tokens per default Deep Agents turn by
  65% (5,395 to 1,895) in 0.7, with no regression on its own eval suite. It emptied the base prompt, trimmed
  tool descriptions and made to-dos opt-in. Vercel cut eve's median turn overhead from 3.036 s to 414 ms (p95
  3.692 s to 633 ms) between its 2026-09 beta and 1.0. That was a mock-model test of 100 turns without tool
  calls. Both are vendors measuring themselves. `[vendor]`
- **Keep prompts, eval cases and traces in your own repository, whatever you buy.** OpenAI shut down the
  Assistants API on 2026-08-26, a year after notice, and Agent Builder, hosted prompt objects and the Evals API
  on 2026-11-30, 180 days after notice (derived). Its migration advice for prompts: "Move prompts into code".
  `[vendor]`
- **Read the stability promise before adopting.** Pydantic AI v2 (2026-06-23) shortened its no-breaking-changes
  window between majors from six months to three. The Claude Agent SDK is 0.x and has shipped breaking changes in
  patch releases (TypeScript 0.3.327, 0.3.333). `langchain-core` 1.7.0 broke streaming clients inside 1.x.
  OpenAI promises at least six months' notice before retiring a generally available model, unless safety or
  compliance require less; that policy covers models, not hosted tools. `[vendor]`

| When | Do | Because |
| --- | --- | --- |
| The steps are known and code can check each one | A workflow in code; a graph runtime only for its checkpointing | "If you can clearly map the workflow, use determinism": an agent running a fixed process can skip a step. `[vendor]` |
| Open-ended task, one model vendor, you host it | That vendor's harness library: Claude Agent SDK or OpenAI Agents SDK | The vendor maintains its harness alongside its models; OpenAI names reworking a harness for each model's new capabilities as the cost of running your own. `[vendor]` |
| Long open-ended task, no infrastructure team, data may leave your perimeter | A hosted service: Claude Managed Agents or OpenAI Agents API | Sessions, sandboxes and compaction come built in. `[vendor]` |
| The same, but code and data must stay inside your perimeter | A hosted service with a self-hosted sandbox (both vendors offer one), or self-hosted Managed Agents | The loop stays hosted; tool execution runs on your infrastructure. `[vendor]` |
| You must switch providers or route across several | A provider-neutral framework (AI SDK, LangChain, Pydantic AI, Mastra, Microsoft Agent Framework) and a gateway | A vendor harness is built and tuned around that vendor's models; AI SDK 7 can put several harnesses behind one interface. `[vendor]` |
| TypeScript app with a streaming chat UI | AI SDK; eve when channels, memory and durable sessions should come prebuilt | One team maintains the UI hooks, the agent loop and the durable runtime. `[vendor]` |
| .NET or Azure | Microsoft Agent Framework 1.x | It succeeds Semantic Kernel and AutoGen; AutoGen is in maintenance mode. `[vendor]` |
| Google Cloud | ADK 2.x on Agent Runtime | Managed runtime, memory and identity on one platform. `[vendor]` |
| Many mostly idle agents, one per user or task | Cloudflare Agents SDK on Durable Objects | Zero compute while hibernated: 10,000 agents each active 1% of the time need about 100 live instances, by Cloudflare's arithmetic. `[vendor]` |

## What each vendor ships

### Products as of 2026-12

| Product | Layer | Status | Worth knowing |
| --- | --- | --- | --- |
| Claude Agent SDK (TypeScript, Python) | Harness library; runs the Claude Code binary | 0.x | Loads `.claude/` and `~/.claude/` like Claude Code. `options.env` replaces the subprocess environment instead of adding to it. A product may not offer claude.ai login, only API keys. |
| Claude Managed Agents | Hosted harness and runtime | Beta | Runtime billed on top of tokens ([production.md](production.md), Where it runs). Not eligible for HIPAA BAA, nor for zero data retention unless self-hosted ([data-compliance.md](data-compliance.md)). |
| OpenAI Agents SDK | Harness library (v1 runs the Codex loop); the older loop lives on as Classic | Python 0.27 and TypeScript 0.23 stable; v1 in alpha | v1 alphas are GitHub-only, so a plain install gets the 0.x line. v1 alpha.6 removed the default turn limit. |
| OpenAI Agents API | Hosted Codex harness and runtime | Public beta | No Agents API fee: you pay for tokens and tools, and hosted sandboxes at container rates. |
| Vercel AI SDK 7 | TypeScript framework | 7.x since 2026-06-25 | WorkflowAgent makes a run survive restarts, deploys and delayed approvals; without it the agent loop is not durable. HarnessAgent is experimental. |
| Vercel Workflows (Workflow SDK) | Runtime | GA 2026-04-16 | Each run is pinned to the deployment that started it. |
| eve | Framework and harness, sessions on Workflow SDK | GA 2026-11-17 | Unlike a plain workflow run, an idle session can move to a newer deployment between turns. |
| LangChain | Framework (agent with middleware), built on LangGraph | 1.x | Accepts any `langchain-core` 1.x, so an upgrade can pull in a breaking core release. |
| LangGraph | Runtime | 1.x | The durability mode decides whether a crashed run can resume ([unattended.md](unattended.md)). |
| Deep Agents | Harness on LangChain | 0.x | Async subagents (0.5) require LangChain's hosted runtime, LangSmith Agent Server. |
| Google ADK | Framework with graph workflows from 2.0 | 2.x | Its managed runtime is Agent Runtime on Gemini Enterprise Agent Platform, the successor to Vertex AI. |
| Microsoft Agent Framework | Framework with graph workflows, .NET and Python | GA 2026-04-03 | DevUI, hosting, AG-UI adapters, skills and the harness wrappers were preview at 1.0. |
| Mastra | TypeScript framework | 1.0 on 2026-01-20 | Runs inside your own server through adapters for Express, Hono, Fastify and Koa. |
| Pydantic AI | Python framework | v2 on 2026-06-23 | Three-month window between breaking majors. |
| Temporal | Durable engine | Agent integrations GA 2026-10-30 | Model and tool calls become Activities; framework retries go off. |
| Restate | Durable engine | 1.x | A journal replays completed steps; approvals wait as durable promises. |
| Cloudflare Agents SDK | Runtime: each agent a Durable Object with its own SQLite | 0.x | An agent wakes on a message and costs no compute while hibernated; long work inside it runs as a fiber that recovers after a crash. |

Sandboxes are compared in [security.md](security.md), Sandboxes and the way out; gateways such as Vercel AI
Gateway in [production.md](production.md), Fallbacks and gateways.

## Defaults that bite

- **Set the loop limit yourself.** SDK defaults differ, and an upgrade can remove one: OpenAI Agents SDK v1
  alpha.6 dropped its default turn limit, so a tool or handoff loop keeps running and adding cost. The limits by
  SDK are in [unattended.md](unattended.md), The loop and its limits. `[vendor]`
- **Run `claude -p` with `--bare` over any repository you did not write.** Without it, headless Claude Code runs
  the hooks in the repository's `.claude/settings.json` and connects the servers in its `.mcp.json`, even in a
  folder never trusted, with no trust dialog and no per-server prompt. Anthropic recommends `--bare` for scripted
  and SDK calls that do not need hooks and plans to make it the default for `-p`. `[vendor]`
- **Decide which configuration an embedded Claude Agent SDK loads.** It reads skills, commands and memory from
  the project's `.claude/` and from `~/.claude/` as Claude Code does, so the same agent behaves differently on a
  developer's machine and on a server. `[vendor]`
- **A fix you deploy does not reach durable runs already in flight.** Vercel Workflows pins each run to the
  deployment that started it, so old code must keep working until those runs finish. A step's payload is capped
  at 50 MB and a run at 2 GB. `[vendor]`
- **Keep one retry layer** when a framework runs inside a durable engine: the engine owns retries and timeouts
  ([unattended.md](unattended.md), Durability and replay). `[vendor]`
- **Pin the core package when the top-level package floats.** `langchain` and `deepagents` accept any
  `langchain-core` 1.x, so upgrading either one pulled in 1.7.0, which streams tool-call arguments as deltas that
  older clients cannot read. LangChain's advice: upgrade every client before the server, or pin
  `langchain-core<1.7.0` until then. `[vendor]`
- **Test the rollback before upgrading a runtime with persisted state.** Deep Agents 0.6 writes checkpoints older
  versions cannot read, and rolling back is unsupported once threads have persisted. An OpenAI Agents SDK
  alpha.5 worker can discard settings when it saves a session written by alpha.6. Back up checkpoints and keep
  sessions on compatible workers until every worker is upgraded. `[vendor]`
- **Filter what a handoff passes on.** In the OpenAI Agents SDK (Python 0.x docs, live 2026-12) the receiving
  agent sees the entire previous conversation by default, and its model provider receives it too. Set an input
  filter to select or redact it. Nested handoff history (`nest_handoff_history`) is a beta, off by default, and
  compacts the transcript without redacting it: tool arguments and outputs can stay in its summary. `[vendor]`
- **Count the extra model calls a guard adds.** In OpenAI Agents SDK v1 alpha.6, an agent with Guardian on has
  every MCP tool call reviewed, read-only tools included, at one model request each. `[vendor]`
- Whether an SDK's tracing records prompt and output content by default is in
  [observability.md](observability.md), Content capture and personal data.

## Interoperability standards

| Standard | What it connects | Adopt it when | Governance as of 2026-12 |
| --- | --- | --- | --- |
| MCP | An agent to tools and data | See [mcp.md](mcp.md) | Agentic AI Foundation (Linux Foundation) |
| A2A 1.0 | Agents from different vendors or organisations, each opaque to the other | Agents built on different platforms must hand each other tasks. Check that both sides implement 1.0: Microsoft Agent Framework shipped 1.0 (2026-04-03) with A2A 1.0 support "coming soon" | Agentic AI Foundation |
| AGENTS.md | A repository's instructions to coding agents | More than one coding agent works in the repository. Claude Code reads CLAUDE.md and bridges with an import or a symlink ([instructions.md](instructions.md)) | Agentic AI Foundation |
| Agent Skills | Packaged instructions, scripts and resources loaded on demand | See [skills.md](skills.md) | Agentic AI Foundation |
| Open Responses | One request, stream and tool schema across model providers, based on the OpenAI Responses API | You want to describe requests once and run them across providers with little translation, without a framework | Agentic AI Foundation |
| AG-UI 1.0 | An agent backend to user-facing apps, as an event stream defined by JSON Schema | One backend drives several frontends ([product-ux.md](product-ux.md)) | CopilotKit |
| ACP | A coding agent to an editor | Your coding agent must run inside Zed or JetBrains IDEs; the public registry launched (2026-01-28) with Claude Code, Codex CLI, Copilot CLI, Gemini CLI and OpenCode | Zed, with JetBrains on the registry |

Release dates: A2A v1.0.0 on 2026-03-12 (its repository), AG-UI 1.0 on 2026-09-30 (its maintainer). `[spec]`

## When a durable engine is needed

Every durable runtime above records progress outside the process and replays it on recovery: LangGraph
checkpoints, Temporal event history, the Vercel Workflow event log, the Restate journal, Cloudflare fiber
checkpoints, the Managed Agents session log. `[converged]`

| When | Do | Because |
| --- | --- | --- |
| The run finishes inside one request and has no side effect worth protecting | No engine: a bounded loop with timeouts | Nothing to resume, and each durable step adds overhead. |
| The run waits on a person or an external event, or outlives a request, a function timeout or a deploy | A durable runtime: a hosted agent session, Vercel Workflow or AI SDK WorkflowAgent, LangGraph with a checkpointer, Temporal, Restate, Cloudflare fibers | Otherwise a restart or deploy mid-run "means starting over". `[vendor]` |
| The agent loop is the whole job and a hosted service fits | The service's own sessions; no separate engine | Managed Agents, the OpenAI Agents API and LangSmith Agent Server keep sessions durable. `[vendor]` |
| The agent is one step in a larger process whose state must survive, or you must own where state lives | A separate engine, with model and tool calls as recorded steps | On replay, Temporal reuses recorded model and tool results instead of calling again. `[vendor]` |
| Users close the tab and come back to a long run | A durable stream keyed by run ID | Clients can disconnect, reconnect and resume from the last event they received. `[vendor]` |

Replay is at-least-once, so a side effect inside a retried step can run twice. Durability tiers and idempotency
keys are in [unattended.md](unattended.md), Durability and replay; function time limits are in
[production.md](production.md), Where it runs.

## Traps

- **Expecting framework bugs to crash (a finding from two paper abstracts).** 76.00% of 5,669 bug reports
  across AutoGen, CrewAI, LangChain, LangGraph and MetaGPT showed as incorrect functionality, with more API,
  configuration, parsing and serialization causes than deep-learning framework bugs have. In 255 reports from
  Codex, Gemini CLI, LangChain and CrewAI, many bugs set off by a particular model response were silent errors.
  Try a candidate on your own task and read the traces. `[measured]`
- **A hosted builder holding your agent's definition.** ChatKit apps that pointed at an Agent Builder workflow
  ID had to move to a server they run themselves when Agent Builder closed. `[vendor]`
- **An open-source package that needs the vendor's hosted runtime for one feature.** Deep Agents' async
  subagents (from 0.5) require LangSmith Agent Server. Check each feature you plan to use, not the package
  licence. `[vendor]`
- **Expecting a framework to fix context.** Most of what an agent reads is tool output that you control,
  whatever the framework ([context.md](context.md), What goes in the window).
- **Reading v1 documentation for a 0.x install.** The OpenAI Agents SDK v1 imports from `openai_agents` and the
  0.x line from `agents`; examples for one fail on the other. `[vendor]`

# Evidence for frameworks.md

One row per sourced claim in [../frameworks.md](../frameworks.md), in the order the claims appear. "Saved copy"
is a path under `~/dev/ai/SKILLS/_research/ai-systems-v2/`. Versions and dates of packages come from the registry
snapshot taken 2026-12-11.

## Three layers

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| LangChain, Cloudflare and Vercel each describe their stack with the words framework, harness and runtime, though not in the same order; LangChain calls the lines blurry | converged | Three vendors' own taxonomies, 2025-10 to 2026-11 (the LangChain post's 2025-10 date is from research file 03; the saved copy carries no date). LangChain says "the lines are blurry" and that LangGraph is "both a runtime and a framework"; its harness (DeepAgents) builds on top of its framework, while Cloudflare's framework (Flue) wraps a harness (Pi). LangChain: LangChain framework, LangGraph runtime, DeepAgents harness. Cloudflare: Flue framework, Pi and Project Think harness, Agents SDK runtime/platform. Vercel: eve's harness is "the loop that calls models, runs tools", Workflow SDK saves progress | LangChain, "Agent Frameworks, Runtimes, and Harnesses- oh my!", 2025-10, https://www.langchain.com/blog/agent-frameworks-runtimes-and-harnesses-oh-my; Cloudflare, "Bringing more agent harnesses and frameworks to Cloudflare, starting with Flue", 2026-06-17, https://blog.cloudflare.com/agents-platform-flue-sdk; Vercel, "Introducing eve 1.0", 2026-11-17, https://vercel.com/blog/eve-is-now-generally-available | sources/C/langchain-frameworks-runtimes-harnesses.md; sources/C/cloudflare-flue.md; sources/C/vercel-eve-ga.md |
| Layer definitions: framework = abstractions and conventions; harness = the loop that calls tools, manages context, keeps going; runtime = durable execution, streaming, persistence, compute and state | vendor | Same three posts; LangChain lists Vercel AI SDK, OpenAI Agents SDK, Google ADK among frameworks and Temporal and Inngest as nearest to a runtime | As above | sources/C/langchain-frameworks-runtimes-harnesses.md; sources/C/cloudflare-flue.md |
| Claude Managed Agents and the OpenAI Agents API share one model: agent (model, instructions, tools, MCP servers), environment, session, events | converged | Anthropic overview lists Agent (model, system prompt, tools, MCP servers, skills), Environment, Session, Events; OpenAI overview lists Agent (model, instructions, tools, MCP servers), Environment (optional; loads skills), Session, Events and items | Anthropic, "Claude Managed Agents overview", live 2026-12, https://platform.claude.com/docs/en/managed-agents/overview; OpenAI, "Agents API overview", live 2026-12, https://developers.openai.com/api/docs/guides/agents-api/overview | sources/C/anth-managed-agents-overview.md; sources/C/openai-agents-api-overview.md |
| Anthropic renamed the Claude Code SDK to the Claude Agent SDK because it had "begun to power almost all of our major agent loops" | vendor | Anthropic blog, 2025-09-29 | Anthropic, "Building agents with the Claude Agent SDK", https://claude.com/blog/building-agents-with-the-claude-agent-sdk | sources/C/anth-agent-sdk-blog.md |
| OpenAI Agents SDK v1 "runs the same agent loop as the Codex CLI inside your Python process" | vendor | v1.0.0 alpha release notes (quote from alpha.3), GitHub-only, Python; the saved copy gives no dates for the alphas | OpenAI, openai-agents-python releases, https://github.com/openai/openai-agents-python/releases | sources/C/openai-agents-sdk-releases.md |
| AI SDK 7 experimental HarnessAgent runs Claude Code, Codex and Pi behind the AI SDK Agent interface | vendor | AI SDK 7 launch post, 2026-06-25 | Vercel, "AI SDK 7", https://vercel.com/blog/ai-sdk-7 | sources/C/vercel-ai-sdk-7.md |
| Microsoft Agent Framework 1.0 wraps GitHub Copilot SDK and Claude Code as agent harnesses, as a preview feature | vendor | Listed under preview features at 1.0, 2026-04-03 | Microsoft, "Microsoft Agent Framework version 1.0", https://devblogs.microsoft.com/agent-framework/microsoft-agent-framework-version-1-0 | sources/C/ms-agent-framework-1.md |

## Which layer to buy, which to own

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| A small harness (Pi) lost no detectable success against the vendors' own and cost less in 17 of 21 comparisons | measured | Seven Claude and GPT-5.6 models on SWE-bench Lite, Terminal-Bench 2.0 and 4.0; cost gap detectable in 15 of the 17. The only detectable success gaps on these benchmarks favour Codex over Pi with a Claude model | "HarnessTax", arXiv 2612.05657, 2026-12-03, https://arxiv.org/abs/2612.05657 | agent-evals-harness/sources/L/arxiv_2612.05657.md, L85, L226, L703 |
| A small model or a tight window gains from a fuller harness | measured | Typed tools and planning on a 30B model; context handling at a 32,000 window. Figures in evidence/harness.md | Fan et al., arXiv 2609.20804, 2026-09-17, https://arxiv.org/abs/2609.20804 | agent-evals-harness/sources/L/arxiv_2609.20804.md, L265-269, L356, L421 |
| No independent study of an orchestration framework such as LangGraph against a plain loop was found | none (absence of evidence) | Two searches, 2026-12-11 and 2026-12-28. Studies of coding harnesses now exist (rows above) | Research notes | 03-frameworks-runtimes.md (§2.8, §7); agent-evals-harness/L.md (line 235) |
| Harnesses encode assumptions about what Claude cannot do, and these go stale; context resets added for Sonnet 4.5's "context anxiety" were "dead weight" on Opus 4.5 | vendor | Anthropic engineering post on its own harness, 2026-04-08 | Anthropic, "Scaling Managed Agents: decoupling the brain from the hands", https://www.anthropic.com/engineering/managed-agents | sources/C/anth-eng-managed-agents.md |
| "Taking advantage of new model capabilities often means reworking your harness"; OpenAI maintains the harness alongside its models | vendor | OpenAI Agents API launch post (public beta) | OpenAI, "Introducing the Agents API", https://openai.com/index/introducing-the-agents-api | sources/C/openai-agents-api.md |
| Deep Agents 0.7: input tokens per default-agent turn down 65% (5,395 to 1,895), no quality regression on LangChain's eval suite; the cut combines an empty base prompt, tool descriptions trimmed 43% (4,005 to 2,302) and opt-in to-dos | vendor | LangChain changelog, deepagents 0.7.0, 2026-07-24; LangChain's own eval suite | LangChain, Python changelog, https://docs.langchain.com/oss/python/releases/changelog | sources/C/langchain-releases.md |
| eve median turn latency 3.036 s to 414 ms, p95 3.692 s to 633 ms, between the 2026-09 beta and 1.0; 100-turn hosted stress test, one immediate mock-model response, no tool calls per turn | vendor | Vercel measuring its own product: 2026-09-01 beta baseline vs 2026-11-15 1.0.0. The same page's chart caption says "3.04s to 626ms"; the table and body say 414 ms | Vercel, "Introducing eve 1.0", 2026-11-17 | sources/C/vercel-eve-ga.md |
| Assistants API shut down 2026-08-26, notice 2025-08-26 | vendor | OpenAI deprecations page, live 2026-12 | OpenAI, "Deprecations", https://platform.openai.com/docs/deprecations | sources/C/openai-deprecations.md |
| Agent Builder, `/v1/prompts` and reusable prompt objects, and the Evals API shut down 2026-11-30, notice 2026-06-03; replacement for prompts: "Move prompts into code" | vendor | Same page | As above | sources/C/openai-deprecations.md |
| 180 days between notice and shutdown | derived | See Derived numbers | As above | sources/C/openai-deprecations.md |
| Pydantic AI v2 moved the no-breaking-changes window between majors from six months to three | vendor | Pydantic AI v2 post, 2026-06-23 | Pydantic, "Pydantic AI v2", https://pydantic.dev/articles/pydantic-ai-v2 | sources/C/pydantic-ai-v2.md |
| Claude Agent SDK is 0.x; breaking changes in patch releases 0.3.327 and 0.3.333 | vendor | TypeScript changelog to 0.3.345; npm 0.3.341, PyPI 0.2.192 on 2026-12-11 | Anthropic, claude-agent-sdk-typescript CHANGELOG, https://github.com/anthropics/claude-agent-sdk-typescript/blob/main/CHANGELOG.md | sources/C/anth-agent-sdk-ts-changelog.md; sources/C/github-releases-snapshot.md |
| `langchain-core` 1.7.0 broke streaming clients inside 1.x | vendor | LangChain changelog, 2026-10-22 | LangChain, Python changelog | sources/C/langchain-releases.md |
| OpenAI gives at least six months' notice before retiring a generally available model, unless safety or compliance concerns require a faster timeline | vendor | Section "Model deprecation notice periods"; covers models | OpenAI, "Deprecations" | sources/C/openai-deprecations.md |
| "If you can clearly map the workflow, use determinism"; an agent running a process 100 times "might" skip a step | vendor | Google ADK 2.0 post, 2026-07-01; the 95-in-100 figure is hypothetical and not quoted | Google, "Why we built ADK 2.0", https://developers.googleblog.com/why-we-built-adk-20 | sources/C/google-adk-2.md |
| The vendor maintains its harness alongside its models; OpenAI names reworking a harness for new model capabilities as a cost | vendor | As rows above; the cost statement is OpenAI's (Agents API post), Anthropic's post says harness assumptions go stale | As above | sources/C/anth-eng-managed-agents.md; sources/C/openai-agents-api.md |
| Hosted services provide sessions, sandboxes and compaction | vendor | Managed Agents overview; Agents API post and overview | As above | sources/C/anth-managed-agents-overview.md; sources/C/openai-agents-api.md |
| Both vendors offer a self-hosted sandbox; Anthropic also documents self-hosted Managed Agents | vendor | Managed Agents overview ("self-hosted sandbox", "self-hosted service"); Agents API post ("on your own infrastructure") | As above | sources/C/anth-managed-agents-overview.md; sources/C/openai-agents-api.md |
| AI SDK 7 HarnessAgent puts several harnesses behind one interface | vendor | AI SDK 7 post | Vercel, "AI SDK 7" | sources/C/vercel-ai-sdk-7.md |
| eve sessions are durable on Workflow SDK; AI SDK and eve from one team | vendor | eve 1.0 post; AI SDK 7 post ("the same layer eve ... is built on") | Vercel | sources/C/vercel-eve-ga.md; sources/C/vercel-ai-sdk-7.md |
| Microsoft Agent Framework unifies Semantic Kernel and AutoGen; AutoGen in maintenance mode since October 2025 | vendor | MS 1.0 post 2026-04-03; LangChain comparison page quoting the AutoGen README | Microsoft; LangChain | sources/C/ms-agent-framework-1.md; sources/C/langchain-vs-autogen.md |
| Gemini Enterprise Agent Platform has Agent Runtime, Memory Bank and Agent Identity; it is the evolution of Vertex AI | vendor | Google Cloud blog, 2026-04-22 | Google, "Introducing Gemini Enterprise Agent Platform", https://cloud.google.com/blog/products/ai-machine-learning/introducing-gemini-enterprise-agent-platform | sources/C/google-agent-platform-intro.md |
| 10,000 agents each active 1% of the time: about 100 active at any moment instead of 10,000 always-on; zero idle cost when hibernated | vendor | Cloudflare's arithmetic, Project Think post, 2026-04-15 | Cloudflare, "Project Think", https://blog.cloudflare.com/project-think | sources/C/cloudflare-project-think.md |

## What each vendor ships

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Claude Agent SDK is a library that runs the Claude Code binary; loads skills, commands and memory from `.claude/` and `~/.claude/` | vendor | Agent SDK overview, live 2026-12 | Anthropic, "Agent SDK overview", https://code.claude.com/docs/en/agent-sdk/overview | sources/C/anth-agent-sdk-overview.md |
| `options.env` replaces `process.env` for the subprocess instead of overlaying it | vendor | TypeScript changelog (Breaking entry, and a later docs correction) | Anthropic, CHANGELOG | sources/C/anth-agent-sdk-ts-changelog.md |
| Third-party products may not offer claude.ai login or rate limits unless approved; use API keys | vendor | Agent SDK overview | Anthropic, "Agent SDK overview" | sources/C/anth-agent-sdk-overview.md |
| Managed Agents is in beta (header `managed-agents-2026-04-01`) | vendor | Overview, live 2026-12 | Anthropic, "Claude Managed Agents overview" | sources/C/anth-managed-agents-overview.md |
| Managed Agents: standard token rates plus runtime billed per session-hour (the price itself is in evidence/production.md) | vendor | Launch post, 2026-04-08 | Anthropic, "Claude Managed Agents: get to production 10x faster", https://claude.com/blog/claude-managed-agents | sources/C/anth-managed-agents-launch.md |
| Managed Agents not eligible for ZDR or HIPAA BAA; self-hosted Managed Agents is the exception for ZDR only (no BAA exception stated) | vendor | Overview, live 2026-12 | Anthropic, "Claude Managed Agents overview" | sources/C/anth-managed-agents-overview.md |
| OpenAI Agents SDK stable lines: PyPI `openai-agents` 0.27.0, npm `@openai/agents` 0.23.2; v1.0.0-alpha.6 is GitHub-only, not on PyPI; Classic keeps the old loop | vendor | Registry snapshot 2026-12-11; release notes | OpenAI, releases; registry snapshot | sources/C/github-releases-snapshot.md; sources/C/openai-agents-sdk-releases.md |
| Alpha.6 has no default limit (`max_turns=None`): "A tool or handoff loop can keep running and adding to your costs" | vendor | v1.0.0-alpha.6 release notes | OpenAI, releases | sources/C/openai-agents-sdk-releases.md |
| Agents API: OpenAI hosts and maintains the Codex harness; public beta; "no additional fees", pay for tokens and tools; OpenAI-hosted sandboxes at standard container rates | vendor | Launch post; Agents API overview (pricing note), live 2026-12 | OpenAI, "Introducing the Agents API"; OpenAI, "Agents API overview" | sources/C/openai-agents-api.md; sources/C/openai-agents-api-overview.md |
| AI SDK 7 released 2026-06-25; WorkflowAgent survives restarts, deploys and delayed approvals; without it a restart mid-run "means starting over"; HarnessAgent experimental | vendor | AI SDK 7 post; npm `ai` 7.1.4 on 2026-12-09 | Vercel, "AI SDK 7" | sources/C/vercel-ai-sdk-7.md |
| Vercel Workflows GA (April 16); each run "pegged to a specific deployment" | vendor | Workflows GA post, 2026-04-16 | Vercel, "A new programming model for durable execution", https://vercel.com/blog/a-new-programming-model-for-durable-execution | sources/C/vercel-durable-model.md |
| eve 1.0 generally available 2026-11-17; eve "can move idle sessions to a newer deployment between turns" | vendor | eve 1.0 post | Vercel, "Introducing eve 1.0" | sources/C/vercel-eve-ga.md |
| `langchain` and `deepagents` accept any `langchain-core` 1.x | vendor | Changelog, langchain-core 1.7.0 entry | LangChain, Python changelog | sources/C/langchain-releases.md |
| LangChain 1.0 is built on top of LangGraph | vendor | LangChain taxonomy post | LangChain, "Agent Frameworks, Runtimes, and Harnesses- oh my!" | sources/C/langchain-frameworks-runtimes-harnesses.md |
| LangGraph durability modes: `"exit"` cannot recover mid-run crashes; `"async"` small risk; `"sync"` writes every checkpoint | vendor | LangGraph checkpointers docs, live 2026-12 | LangChain, "LangGraph checkpointers", https://docs.langchain.com/oss/python/langgraph/checkpointers | sources/C/langgraph-checkpointers.md |
| Deep Agents async subagents (0.5) require LangSmith Deployment; LangSmith Deployment was renamed Agent Server | vendor | Changelog deepagents 0.5.0, 2026-04-07; rename detected on pricing page 2026-11-12 (third-party tracker) | LangChain changelog; PricingSaaS, "LangChain renamed LangSmith Deployment to Agent Server", https://pricingsaas.com/news/article/langchain-renamed-langsmith-deployment-to-agent-server | sources/C/langchain-releases.md; sources/C/langsmith-agent-server-rename.md |
| Agent Runtime on Gemini Enterprise Agent Platform, the evolution of Vertex AI; ADK 2.0 graph workflows | vendor | Google Cloud blog 2026-04-22; ADK 2.0 post 2026-07-01; PyPI `google-adk` 2.16.1 | Google | sources/C/google-agent-platform-intro.md; sources/C/google-adk-2.md |
| Microsoft Agent Framework 1.0 for .NET and Python, 2026-04-03; preview at 1.0: DevUI, Foundry hosting or Azure Durable Functions, AG-UI/CopilotKit/ChatKit adapters, skills, Copilot SDK and Claude Code SDK harnesses | vendor | MS 1.0 post | Microsoft | sources/C/ms-agent-framework-1.md |
| Mastra 1.0 stable 2026-01-20; adapters for Express, Hono, Fastify, Koa | vendor | Mastra 1.0 post | Mastra, "Announcing Mastra 1.0", https://mastra.ai/blog/announcing-mastra-1 | sources/C/mastra-1.md |
| Pydantic AI v2, 2026-06-23; three-month window | vendor | Pydantic AI v2 post | Pydantic | sources/C/pydantic-ai-v2.md |
| Temporal AI integrations GA 2026-10-30; model calls run as Activities; integrations turn off, or ask developers to turn off, framework retry loops | vendor | Temporal blog | Temporal, "AI framework integrations are GA", https://temporal.io/blog/ai-framework-integrations | sources/C/temporal-ai-integrations-ga.md |
| Restate journal replays steps after a crash; human approvals as durable promises; `restate-sdk` 1.6.0 | vendor | Restate blog 2026-01-15; registry snapshot | Restate, "Durable orchestration for AI agents with Restate and OpenAI SDK", https://www.restate.dev/blog/durable-orchestration-for-ai-agents-with-restate-and-openai-sdk | sources/C/restate-openai.md; sources/C/github-releases-snapshot.md |
| Cloudflare Agents SDK: each agent a Durable Object with its own SQLite, wakes on message, zero cost hibernated; fibers give crash recovery; npm `agents` 0.36.0 | vendor | Project Think post 2026-04-15; registry snapshot | Cloudflare, "Project Think" | sources/C/cloudflare-project-think.md; sources/C/github-releases-snapshot.md |

## Defaults that bite

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| OpenAI Agents SDK v1 alpha.6 dropped the default turn limit; a tool or handoff loop keeps running and adding cost | vendor | v1.0.0-alpha.6 release notes; Classic still defaults to 10 calls (number held in unattended.md) | OpenAI, releases | sources/C/openai-agents-sdk-releases.md |
| Without `--bare`, `claude -p` runs `.claude/settings.json` hooks and connects `.mcp.json` servers "even in a folder you've never trusted", with no trust dialog or per-server prompt; `--bare` recommended for scripted and SDK calls that do not need hooks and "will become the default for `-p` in a future release" | vendor | Claude Code headless docs, live 2026-12 | Anthropic, "Headless mode", https://code.claude.com/docs/en/headless | sources/C/anth-cc-headless.md |
| The Agent SDK loads skills, commands and memory from `.claude/` and `~/.claude/` like Claude Code | vendor | Agent SDK overview | Anthropic | sources/C/anth-agent-sdk-overview.md |
| Each Workflows run pinned to its deployment; 50 MB per step payload, 2 GB per run | vendor | Workflows GA post, 2026-04-16 | Vercel, "A new programming model for durable execution" | sources/C/vercel-durable-model.md |
| Temporal integrations turn off, or ask developers to turn off, framework-level retry loops so Temporal manages retries and timeouts in one place | vendor | Temporal blog, 2026-10-30 | Temporal | sources/C/temporal-ai-integrations-ga.md |
| `langchain-core` 1.7.0 streams tool-call arguments as `tool-call-delta`; older clients do not handle it; upgrade clients before the server or pin `langchain-core<1.7.0` | vendor | Changelog, 2026-10-22 | LangChain, Python changelog | sources/C/langchain-releases.md |
| Deep Agents 0.6: "Rolling back from v0.6.0 is not supported once threads have persisted"; checkpoints in a format earlier versions cannot read | vendor | Changelog, deepagents 0.6.0, 2026-05-12 | LangChain, Python changelog | sources/C/langchain-releases.md |
| Alpha.5 saving a session written by alpha.6 "can discard cache, handoff, and tool output settings. Keep these sessions on compatible workers." | vendor | v1.0.0-alpha.6 release notes | OpenAI, releases | sources/C/openai-agents-sdk-releases.md |
| "When a handoff occurs, it's as though the new agent takes over the conversation, and gets to see the entire previous conversation history"; change it with an `input_filter`. Nested handoff history "is available as an opt-in beta and is disabled by default"; it "does not redact sensitive data"; tool-call arguments and outputs can remain in the generated summary; "Treat the receiving agent and its model provider as recipients of the forwarded history" | vendor | OpenAI Agents SDK Python docs (imports from `agents`, the 0.x line), live 2026-12 | OpenAI, "Handoffs", https://openai.github.io/openai-agents-python/handoffs/ | sources/D/oai_sdk_handoffs.md |
| With `Agent(guardian=True)`, Guardian reviews each MCP tool call, including read-only tools; each review adds a model request | vendor | v1.0.0-alpha.6 release notes | OpenAI, releases | sources/C/openai-agents-sdk-releases.md |

## Interoperability standards

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| AAIF has ten projects including A2A, AGENTS.md, MCP, Agent Skills and Open Responses, under vendor-neutral governance | vendor (the foundation's press release about its own projects) | Linux Foundation press release, 2026-10-22 | Linux Foundation, "Agentic AI Foundation Announces Four New Projects", https://www.linuxfoundation.org/press/agentic-ai-foundation-announces-four-new-projects-agent-skills-open-responses-openenv-and-opensandbox | sources/C/lf-aaif-four-projects.md |
| A2A connects "opaque agentic applications" built on different platforms; every official SDK implements the A2A v1.0 spec | spec | A2A home, live 2026-12 | A2A project, https://a2a-protocol.org/latest/ | sources/C/a2a-home.md |
| Microsoft Agent Framework 1.0 listed "A2A 1.0 support coming soon" | vendor | MS 1.0 post, 2026-04-03; later status not in the saved copies | Microsoft | sources/C/ms-agent-framework-1.md |
| AGENTS.md is stewarded by the Agentic AI Foundation | spec | agents.md, live 2026-12 | AGENTS.md, https://agents.md | sources/C/agentsmd-home.md |
| Claude Code reads CLAUDE.md natively and its docs recommend a one-line `@AGENTS.md` import or a symlink | vendor (a practitioner's report of Claude Code's own docs) | AAIF blog, 2026-07-22 | AAIF, "Measuring AGENTS.md: what five runs show that one doesn't", https://aaif.io/blog/measuring-agents-md-what-five-runs-show-that-one-doesn-t | sources/C/aaif-agentsmd-benchmark.md |
| Agent Skills: "an open format" that packages instructions, scripts and resources agents load on demand | vendor (press release; the format's own spec is not the saved copy) | Press release, 2026-10-22 | Linux Foundation | sources/C/lf-aaif-four-projects.md |
| Open Responses: open spec based on the OpenAI Responses API; shared schema, streaming events, extensible tooling; describe requests once and run across providers with minimal translation | vendor (press release) | Press release, 2026-10-22 | Linux Foundation | sources/C/lf-aaif-four-projects.md |
| AG-UI connects agents to user-facing applications; 1.0 stable spec backed by JSON Schema | spec | CopilotKit post, 2026-09-30 (CopilotKit maintains the spec) | CopilotKit, "Introducing AG-UI 1.0", https://www.copilotkit.ai/blog/ag-ui-1.0 | sources/C/agui-1.md |
| ACP standardizes communication between code editors and coding agents | spec | ACP docs, live 2026-12 | Agent Client Protocol, https://agentclientprotocol.com/ | sources/C/acp-home.md |
| JetBrains IDEs support ACP; public registry launched 2026-01-28 with Claude Code, Codex CLI, GitHub Copilot CLI, OpenCode and Gemini CLI; created by Zed, registry co-developed with JetBrains | none (third-party research note; the registry list is as at launch) | Third-party research note, 2026-06-11 | Ry Walker, "Agent Client Protocol (Zed)", https://rywalker.com/research/zed-agent-client-protocol | sources/C/acp-rywalker.md |
| A2A v1.0.0 released 2026-03-12 | spec | GitHub releases API, fetched 2026-12-11 | a2aproject/A2A releases, https://github.com/a2aproject/A2A/releases | sources/C/github-releases-snapshot.md |
| AG-UI 1.0 published 2026-09-30 | spec | CopilotKit post | CopilotKit | sources/C/agui-1.md |

## When a durable engine is needed

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Durable runtimes record progress outside the process and replay on recovery: LangGraph checkpoints, Temporal event history, Vercel Workflow event log, Restate journal, Cloudflare fibers, Managed Agents session log | converged | Six vendors' docs and posts, 2026 | LangChain; Temporal; Vercel; Restate; Cloudflare; Anthropic | sources/C/langgraph-checkpointers.md; sources/C/temporal-ai-integrations-ga.md; sources/C/vercel-durable-model.md; sources/C/restate-openai.md; sources/C/cloudflare-project-think.md; sources/C/anth-eng-managed-agents.md |
| A run that spans steps or waits for approval: a restart or deployment mid-run "means starting over" without durability | vendor | AI SDK 7 post | Vercel, "AI SDK 7" | sources/C/vercel-ai-sdk-7.md |
| Hosted services keep sessions durable: Managed Agents sessions "resume cleanly after pauses"; Agents API "manages sessions, orchestration, context compaction, and recovery"; LangSmith Agent Server is "the runtime for persistent agents" | vendor | Docs and white paper, 2026 | Anthropic overview; OpenAI overview; LangChain, "Building Persistent Agents", 2026-12-08, https://www.langchain.com/blog/building-persistent-agents | sources/C/anth-managed-agents-overview.md; sources/C/openai-agents-api-overview.md; sources/C/langchain-persistent-agents.md |
| On replay Temporal reuses recorded Activity results rather than calling the model or tool again | vendor | Temporal blog, 2026-10-30 | Temporal | sources/C/temporal-ai-integrations-ga.md |
| Durable streams let clients disconnect, reconnect and resume from the last event received, keyed by run ID | vendor | Workflows GA post | Vercel | sources/C/vercel-durable-model.md |
| Replay is at-least-once: LangGraph retries re-run the entire node | vendor | LangGraph fault tolerance docs | LangChain, https://docs.langchain.com/oss/python/langgraph/fault-tolerance | sources/C/langgraph-fault-tolerance.md |

## Traps

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| 5,669 bug reports and 809 feature requests from AutoGen, CrewAI, LangChain, LangGraph, MetaGPT; bugs mainly Incorrect Functionality (76.00%); more API, configuration, parsing and serialization causes than DL framework bugs | measured | Abstract only; arXiv 2602.21806, v1 2026-02, v4 2026-08. Carries the Traps headline, which the reference file labels as a finding from abstracts | "Where Agent Frameworks Fall Short", https://arxiv.org/abs/2602.21806 | sources/C/arxiv-2602.21806.md |
| 255 bug reports from Codex, Gemini CLI, LangChain, CrewAI; many agent-reactive bugs are silent errors without test oracles | measured | Abstract only; arXiv 2607.15684, 2026-07 | "Agent-Reactive Bugs at the Model-Harness Boundary", https://arxiv.org/abs/2607.15684 | sources/C/arxiv-2607.15684.md |
| ChatKit apps using an Agent Builder workflow ID must move to a custom server integration; Agent Builder shut down 2026-11-30 | vendor | ChatKit docs, live 2026-12 | OpenAI, "ChatKit", https://developers.openai.com/api/docs/guides/chatkit | sources/C/openai-chatkit.md |
| Deep Agents async subagents (from 0.5) require LangSmith Deployment (Agent Server) | vendor | Changelog deepagents 0.5.0, 2026-04-07 | LangChain | sources/C/langchain-releases.md; sources/C/langsmith-agent-server-rename.md |
| Classic loop imports from `agents` (old) or `openai_agents.classic`; Codex v1 `Agent` and `Runner` from `openai_agents` | vendor | v1 alpha release notes | OpenAI, releases | sources/C/openai-agents-sdk-releases.md |

## Unmeasured defaults

| Default | Who recommends it |
| --- | --- |
| Add a runtime only on a durability trigger | The resolution in the agent-craft v2 plan (part 2, frameworks.md), drawn from research 03 §2.8. Starting with the vendor's SDK and a small loop now rests on the HarnessTax row for coding work. Closest vendor statements: Anthropic's Messages API "for custom agent loops and fine-grained control" vs Managed Agents for long-running work (sources/C/anth-managed-agents-overview.md); LangChain 2025-04, "any framework that makes it harder to control exactly what is being passed to the LLM is just getting in your way" (sources/C/langchain-how-to-think-frameworks.md) |

## Derived numbers

| Number | Arithmetic |
| --- | --- |
| 180 days between notice (2026-06-03) and shutdown (2026-11-30) of Agent Builder, `/v1/prompts` and the Evals API | June 3 to June 30: 27; July 31; August 31; September 30; October 31; November 30. 27 + 31 + 31 + 30 + 31 + 30 = 180 |

## Left out

| Finding | Reason |
| --- | --- |
| Tool runner has no documented default iteration cap; AI SDK 6 default 20 steps; OpenAI Classic 10 calls | Loop limits by SDK belong to unattended.md |
| LangGraph durability modes and idempotency-key rules; Restate and LangGraph retry semantics in detail | Durability tiers and idempotency belong to unattended.md |
| Human-in-the-loop table (03 §3.3): per-input approval, signed approvals, durable approval waits, Bedrock `auto` default letting new MCP tools run unapproved | Approval mechanisms belong to approvals.md |
| Managed Agents credentials held outside the sandbox, injected by proxy or at the network boundary | security.md (03 §6, credentials outside the sandbox) |
| Anthropic's single-agent-with-skills guidance, about 2x faster loop for one customer, tool choice degrading past 30 to 50 tools | architecture.md and tools.md |
| Agent Skills spec limits (name 64, description 1024 characters); Codex 32 KiB instruction cap; AAIF five-run AGENTS.md benchmark | skills.md, instructions.md and evals.md |
| Braintrust: tool responses 67.6% of tokens | context.md; frameworks.md points to it without the number |
| Conversations API: Response objects stored 30 days unless `store: false` | Retention belongs to data-compliance.md |
| Vercel AI Gateway: BYOK spend not counted toward gateway budgets | Gateways belong to production.md |
| Managed Agents outcomes (+10 points, +8.4% docx, +10.1% pptx), named customers, p50 TTFT -60% | Vendor marketing or outside this file's decisions |
| eve customer quotes (Rillet, Clay, Evisions), Workflows run counts, ADK token counts, Agent Platform token volume | Vendor marketing; the ADK numbers are labelled illustrative with mock APIs |
| Workflows cost of a 50-turn eve session 5.4 to 1.3 cents | Vendor self-measurement with assumptions (two model steps per turn, 30-day retention); the turn-latency figure already makes the point |
| Inngest AgentKit stalled since 2025-11-13 | Plan part 2 says leave out the stalled product |
| CrewAI, LlamaIndex | No primary 2026 engineering source with usable claims |
| A2A "more than 150 organizations" | Trade press, unverified |
| Agents API launch date 2026-09-10 | Not in the saved copy of the launch post; the file says "public beta" without a date |
| 12-factor agents "70-80% quality" | Research marks it opinion |
| R2 (80% of developers struggle to pick a framework) and R3 (commit and issue shares) | Abstract-only surveys that do not change a decision |
| Async tools GA, tool runner compaction modes, Codex SDK, Chat SDK, Claude Code plugins and hooks list | API features without a framework-choice decision; claude-api and vercel skills cover syntax |
| Vercel Sandbox (Firecracker, GA 2026-01-30) | Sandboxes are compared in security.md; the file points there |
| "Churn of this kind appears across all the vendors above" `[converged]` (OpenAI shut-downs, Claude Agent SDK breaking patches, langchain-core 1.7, Deep Agents 0.6, Pydantic AI window, AutoGen maintenance mode) | Removed by checker: overstated. No source makes the cross-vendor claim, several vendors listed above show no such break, and each example is a vendor's note on its own product, which does not make `[converged]`. The examples stay, each with its own row |

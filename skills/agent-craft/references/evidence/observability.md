# Evidence: observability.md

Sources for [../observability.md](../observability.md), one row per sourced claim in the order the claims
appear. Saved copies are under `~/dev/ai/SKILLS/_research/ai-systems-v2/`. All pages were read as saved on
2026-12-11 unless the scope says otherwise.

## What to record for every run

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| MCP revision 2026-07-28 documents OpenTelemetry trace-context keys `traceparent`, `tracestate`, `baggage` in `_meta` (SEP-414) | spec | MCP specification changelog, changes since revision 2025-11-25; the revision date is from the MCP blog post "The 2026-07-28 Specification" | Model Context Protocol, "Key Changes", https://modelcontextprotocol.io/specification/latest/changelog; MCP blog, https://blog.modelcontextprotocol.io/posts/2026-07-28/ | sources/B/spec_latest_changelog.md (Minor changes, item 2); sources/B/blog_20260728.md |
| The OTel GenAI conventions clarify MCP context propagation now that SEP-414 defines the unprefixed `_meta` keys | spec | OTel GenAI semconv v0.1.0 changelog, Clarifications (#220) | OpenTelemetry, semantic-conventions-genai CHANGELOG, https://github.com/open-telemetry/semantic-conventions-genai | sources/E/otel-genai-changelog.md |
| With tracing active, Claude Code hands `TRACEPARENT` to Bash and PowerShell subprocesses; by default only when `ANTHROPIC_BASE_URL` is unset or points at the Anthropic API, otherwise with `CLAUDE_CODE_PROPAGATE_TRACEPARENT=1`; in Agent SDK and `-p` sessions it reads `TRACEPARENT`/`TRACESTATE` from its environment so its spans nest under the caller's trace | vendor | Claude Code docs, tracing active; interactive sessions ignore inbound `TRACEPARENT` | Anthropic, "Monitoring" (Claude Code), https://code.claude.com/docs/en/monitoring-usage | sources/E/claude-code-monitoring.md (line ~386) |
| The conventions define `gen_ai.prompt.version`, `gen_ai.request.reasoning.level`, `gen_ai.response.model` and `gen_ai.tool.definitions`; the response model reflects what the provider returns. `gen_ai.request.model` (the requested model ID) is named as a GenAI convention attribute in the AI SDK and Claude Code docs; the saved OTel text does not show it | spec | OTel GenAI semconv v0.1.0 (Enhancements #179, #258; Clarification #562); fetch-response span table for `gen_ai.tool.definitions`. The source does not say the returned model can differ from an alias; that clause was removed by the checker | OpenTelemetry semantic-conventions-genai; Vercel, "Telemetry"; Anthropic, Claude Code monitoring | sources/E/otel-genai-changelog.md; sources/E/otel-genai-spans-raw.md; sources/E/aisdk-telemetry.md; sources/E/claude-code-monitoring.md |
| Per-call attributes or metrics exist for input, output, cache-read, cache-write and reasoning tokens, finish reasons, time to first chunk, inference duration and error type | spec | OTel GenAI semconv v0.1.0, inference span table and metrics | OpenTelemetry semantic-conventions-genai | sources/E/otel-genai-spans-raw.md (lines ~78-92); sources/E/otel-genai-changelog.md (#374, #521, #440) |
| Google ADK reports tool_call_count, inference_call_count, token_usage and invocation_duration (wall-clock) per turn on every eval; they never pass or fail a case; purpose: catch a change that keeps quality flat but doubles token usage | vendor | Google ADK evaluation docs | Google, ADK "Evaluate", https://google.github.io/adk-docs/evaluate/ | sources/E/google-adk-eval.md (lines ~383-423) |
| `execute_tool` carries `gen_ai.tool.call.id` when the provider supplies one; `gen_ai.tool.call.arguments` and `gen_ai.tool.call.result` are marked unbounded in size | spec | OTel GenAI semconv v0.1.0 (#525, #606) | OpenTelemetry semantic-conventions-genai | sources/E/otel-genai-changelog.md |
| Claude Code logs a `tool_decision` event per permission decision: `decision` accept or reject, `source` (config or otherwise), `tool_use_id` matching the tool call | vendor | Claude Code OTel events | Anthropic, Claude Code monitoring | sources/E/claude-code-monitoring.md (line ~1024) |
| LangChain's trace depth: model calls, tool calls, inputs, outputs, metadata, timing, errors, intermediate state, feedback | converged (with the Husain and Shankar row) | LangChain blog on LLM monitoring, 2026-03-03 | LangChain, "LLM monitoring", https://www.langchain.com/ | sources/E/langchain-llm-monitoring.md (line ~120) |
| Husain and Shankar: log from trigger to final business outcome including LLM calls, tool usage, human approvals and database writes; trace continues through a human handoff until the need is resolved | converged (with the LangChain row) | Evals FAQ, 2026-09-18 | Husain & Shankar, "AI Evals: Everything You Need to Know", https://hamel.dev/blog/posts/evals-faq/ | sources/E/hamel-evals-faq.md (lines ~1145-1155) |
| `gen_ai.evaluation.result`: `gen_ai.evaluation.name` required, `score.value` and `score.label` conditionally required, `explanation` recommended; parented to the evaluated span or sets `gen_ai.response.id` | spec | OTel GenAI events doc, Development status | OpenTelemetry semantic-conventions-genai, docs/gen-ai events | sources/E/otel-genai-docs.md |

## The tracing standard

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| v0.1.0 is the first standalone release and depends on semantic-conventions v1.45.0 | spec | Changelog as read 2026-12-11; the release date is not in the saved text | OpenTelemetry semantic-conventions-genai CHANGELOG | sources/E/otel-genai-changelog.md |
| The GenAI documents read (README, events, model spans) have status Development | spec | docs/gen-ai README, events and spans pages as read 2026-12-11 | OpenTelemetry semantic-conventions-genai | sources/E/otel-genai-docs.md; sources/E/otel-genai-spans-raw.md |
| v0.1.0 breaking changes: `gen_ai.client.token.usage` replaced by input/output token histograms; `cache_creation` renamed `cache_write`; inference, invoke-agent and execute-tool durations moved off `gen_ai.client.operation.duration`; `invoke_workflow` span merged into `invoke_agent`; JSON-string fallback removed | spec | v0.1.0 Breaking changes (#374, #440, #521, #635, #636, #126, #634) | OpenTelemetry semantic-conventions-genai CHANGELOG | sources/E/otel-genai-changelog.md |
| Agent coverage: invoke_agent client and internal, execute_tool, `plan`, `gen_ai.retrieval` span, memory operations, MCP and A2A spans, `gen_ai.skill.*` with `load_skill`/`read_skill_resource`, `gen_ai.conversation.compacted`, `invoke_agent.inference_calls` and `.tool_calls` (each logical inference counts once regardless of retries), agent duration buckets to 24 hours | spec | v0.1.0 Enhancements (#97, #140, #162, #195, #336, #498, #571, #644) | OpenTelemetry semantic-conventions-genai CHANGELOG | sources/E/otel-genai-changelog.md |
| A GenAI span SHOULD cover the operation as observed by the caller, including retries | spec | v0.1.0 Clarifications (#216) | OpenTelemetry semantic-conventions-genai CHANGELOG | sources/E/otel-genai-changelog.md |

## Content capture and personal data

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Instructions, inputs and outputs are sensitive and often large; instrumentations SHOULD NOT capture them by default; capture of messages, instructions, tool definitions, tool arguments and results, retrieval queries, prompt variables and memory records is gated by opt-in | spec | GenAI model spans doc, "Capturing instructions, inputs, and outputs" and "Content capture configuration" | OpenTelemetry semantic-conventions-genai, docs/gen-ai spans | sources/E/otel-genai-spans-raw.md (lines ~520-660) |
| Three patterns: default no content; content on spans for pre-production or compliant stores; external storage with references, recommended in production, enabling separate access controls | spec | Same doc | Same | sources/E/otel-genai-spans-raw.md |
| `OTEL_INSTRUMENTATION_GENAI_CAPTURE_CONTENT` values `NO_CONTENT` (default), `SPAN_ONLY`, `EVENT_ONLY`, `SPAN_AND_EVENT`; an invalid value SHOULD default to `NO_CONTENT` | spec | Same doc; changelog #543 | Same | sources/E/otel-genai-spans-raw.md; sources/E/otel-genai-changelog.md |
| `*_ref` attributes (`gen_ai.input.messages_ref` and others) reference externally stored content | spec | Changelog #490; spans doc "Uploading content to external storage" | Same | sources/E/otel-genai-changelog.md; sources/E/otel-genai-spans-raw.md |
| Vercel AI SDK: once an integration is registered, supported calls emit telemetry by default; "By default, both inputs and outputs are recorded"; `recordInputs`/`recordOutputs` false to stop; `isEnabled: false` per call | vendor | AI SDK telemetry docs as read 2026-12-11; no SDK version on the page | Vercel, "Telemetry", https://ai-sdk.dev/docs/ai-sdk-core/telemetry | sources/E/aisdk-telemetry.md (lines ~52-100) |
| Claude Code: `OTEL_LOG_USER_PROMPTS`, `OTEL_LOG_ASSISTANT_RESPONSES`, `OTEL_LOG_TOOL_DETAILS`, `OTEL_LOG_TOOL_CONTENT`, `OTEL_LOG_RAW_API_BODIES` default disabled; raw bodies imply consent to what the others reveal; `OTEL_LOG_ASSISTANT_RESPONSES`, when unset, falls back to `OTEL_LOG_USER_PROMPTS` | vendor | Claude Code monitoring docs | Anthropic, Claude Code monitoring | sources/E/claude-code-monitoring.md (lines ~307-312) |
| OpenAI Agents SDK: tracing enabled by default in the normal server-side path; records the run, each model call, tool calls and their outputs, handoffs and guardrails; viewed in the Traces dashboard; SDK-level or per-run controls | vendor | OpenAI Agents SDK docs | OpenAI, "Integrations and observability", https://developers.openai.com/api/docs/guides/agents/integrations-observability | sources/E/openai-agents-observability.md (line ~1322) |
| Langfuse `mask_otel_spans` patches span attributes at the export stage | vendor | Langfuse Python SDK masking docs | Langfuse, "Masking", https://langfuse.com/docs/observability/features/masking | sources/E/langfuse-masking.md |
| AI SDK redacts OpenAI Code Interpreter and shell domain secrets and MCP authorization and header values from telemetry copies, including when recording is enabled; needs `@ai-sdk/openai` updated with `ai` | vendor | AI SDK telemetry docs | Vercel, "Telemetry" | sources/E/aisdk-telemetry.md (line ~70) |
| `gen_ai.tool.description` and `gen_ai.tool.definitions` may contain sensitive information | spec | v0.1.0 Clarifications (#431) | OpenTelemetry semantic-conventions-genai CHANGELOG | sources/E/otel-genai-changelog.md |
| Anthropic's privacy and security controls limit engineers' access to interactions not reported as feedback, which "created challenges in investigating reports" of three 2025 infrastructure bugs; users are asked to use `/bug` or thumbs-down | vendor | Anthropic postmortem, 2025-09-17, about Aug-Sep 2025 bugs | Anthropic, "A postmortem of three recent issues", https://www.anthropic.com/engineering/a-postmortem-of-three-recent-issues | sources/E/anthropic-postmortem-2025.md |
| A plugin inside someone else's harness may see only part of the trace (for example, calls to its own MCP server); always-on telemetry is "usually unrealistic"; give users a way to report a problem and choose to share the session (Codex `/feedback`) | converged (with the Anthropic row) | Evals FAQ, 2026-09-18 | Husain & Shankar, evals FAQ | sources/E/hamel-evals-faq.md (lines ~365-375) |

## Sampling and online checks

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Langfuse sample rate default 1 (all traces); sampling is at trace level, with all observations and scores | vendor | Langfuse SDK docs | Langfuse, "Sampling", https://langfuse.com/docs/ | sources/E/langfuse-sampling.md (lines ~112-148) |
| LangSmith: sampling rate example 0.1 "to control costs"; weekly spend limit per evaluator pauses it when reached | vendor | LangSmith online LLM-as-judge docs | LangChain, "Online evaluations", https://docs.langchain.com/langsmith/online-evaluations-llm-as-judge | sources/E/langsmith-online-evals.md (lines ~142-160) |
| AI SDK durable runs: the first model step makes the run's sampling decision once and carries it to later steps | vendor (with Langfuse row, converged) | AI SDK telemetry docs, durable workflows | Vercel, "Telemetry" | sources/E/aisdk-telemetry.md (line ~225) |
| A configured content-upload hook SHOULD be invoked regardless of the span sampling decision | spec | GenAI spans doc, "Uploading content to external storage" | OpenTelemetry semantic-conventions-genai | sources/E/otel-genai-spans-raw.md |
| CI evals guard known regressions; online monitoring samples live traces, runs evaluators asynchronously, "might rely more on" reference-free judges, and its new failures go to the CI set | converged (with the Langfuse and LangChain rows) | Evals FAQ | Husain & Shankar, evals FAQ | sources/E/hamel-evals-faq.md (lines ~930-945) |
| Langfuse: score live traces in production and run a dataset before shipping | converged (with the Husain and Shankar row) | Langfuse evaluation overview, 2026-11-16 | Langfuse, "Evaluation overview" | sources/E/langfuse-eval-overview.md |
| LangChain: production traces feed offline regression tests; run checks on every trace or sample | converged (with the Husain and Shankar row) | LangChain blog; date 2026-01-27 from the research index, not in the saved copy | LangChain, "Agent observability powers agent evaluation" | sources/E/langchain-obs-powers-eval.md |
| Anthropic's evaluations "simply didn't capture the degradation users were reporting, in part because Claude often recovers well from isolated mistakes"; it will run quality evals continuously on true production systems and built evals that more reliably differentiate working from broken implementations | vendor | Anthropic postmortem, 2025-09-17 | Anthropic postmortem | sources/E/anthropic-postmortem-2025.md |
| Routing bug: 0.8% of Sonnet 4 requests initially; 16% at the worst hour on 2025-08-31; routing "sticky"; about 30% of Claude Code users who made requests in the period had at least one misrouted message; symptoms differed by platform | vendor | Anthropic's own serving, Aug-Sep 2025 | Anthropic postmortem | sources/E/anthropic-postmortem-2025.md |

## From traces to cases

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Loop: user reports incorrect behaviour, find the trace, extract the state at the failure point, create a test case from that exact state, fix and validate | vendor | LangChain blog; date 2026-01-27 from the research index, not in the saved copy | LangChain, "Agent observability powers agent evaluation" | sources/E/langchain-obs-powers-eval.md (lines ~221-230) |
| "The differentiator is how quickly a production failure becomes a regression test" | vendor | Vercel guide, 2026-07-28 | Vercel, "AI agent evaluation frameworks for production", https://vercel.com/i/ai-agent-evaluation-frameworks-production | sources/E/vercel-agent-eval-frameworks.md (line ~100) |
| Langfuse turns interesting live examples into datasets | vendor | Langfuse evaluation overview | Langfuse | sources/E/langfuse-eval-overview.md |
| A coding agent failed at turn 11 because it updated memory with an incorrect assumption at turn 6 | vendor | Illustrative example ("Consider debugging...") in LangChain's blog, not an observed case | LangChain, "Agent observability powers agent evaluation" | sources/E/langchain-obs-powers-eval.md (line ~110) |

## Production feedback and A/B tests

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| GPT-4o update rolled out 25 April added a thumbs-up/down reward signal; in OpenAI's "early assessment" ("we believe in aggregate") these changes together weakened the primary reward signal that held sycophancy in check; offline evals and small A/B tests looked good; rollback began 28 April; "a thumbs-down usually means something went wrong" | vendor | ChatGPT GPT-4o, April 2025. The saved text has no year; 2025 is from the postmortem's publication date (2025-05-02) in the research index and its Model Spec link dated 2025-02-12 | OpenAI, "Expanding on what we missed with sycophancy", https://openai.com/index/expanding-on-sycophancy/ | sources/E/openai-sycophancy-missed.md |
| Some expert testers indicated the behaviour "felt" slightly off; OpenAI launched on positive signals; it "commit[s] to blocking launches based on proxy measurements or qualitative signals, even when metrics like A/B testing look good" (a commitment, not a reported practice) | vendor | Same | Same | sources/E/openai-sycophancy-missed.md |
| Cursor Tab: over 400 million requests a day; online RL on accepts and rejects; illustrative reward ("Let's say...") 0.75 accepted, -0.25 rejected, 0 no suggestion for a 25% threshold, while "in practice, we use a more complicated reward"; new model 21% fewer suggestions, 28% higher accept rate; 1.5 to 2 hours to roll out a checkpoint and collect data | vendor | Cursor's own product, 2025-09-12 | Cursor, "Improving Cursor Tab with online RL", https://cursor.com/blog/tab-rl | sources/E/cursor-tab-online-rl.md |
| Randomise by user with stable hashing (MurmurHash3) | vendor | GrowthBook article, 2026-06-05 | GrowthBook, "How do you A/B test an LLM when results aren't deterministic?", https://www.growthbook.io/insights/ab-testing-llms | sources/E/growthbook-ab-llm.md (line ~227) |
| Canary at one to five percent of traffic, guardrail metrics for 24 to 48 hours, then the full experiment | vendor | Same | Same | sources/E/growthbook-ab-llm.md (line ~251) |
| Anthropic deployed to small canary groups first and still missed the bugs | vendor | Anthropic postmortem, 2025-09-17 | Anthropic postmortem | sources/E/anthropic-postmortem-2025.md |
| Novelty effects; for LLM experiments treat two weeks as the floor | vendor (with Statsig row, converged) | GrowthBook article | GrowthBook | sources/E/growthbook-ab-llm.md (lines ~231-235) |
| Frequent looks (peeking) inflate false positives | vendor | Statsig article, 2025-10-31 | Statsig, "A/B testing for LLMs: When statistical significance misleads", https://www.statsig.com/perspectives/abtesting-llms-misleading | sources/E/statsig-ab-llm-misleads.md (line ~47) |
| At least 200 conversion events per variation as a minimum; output variance scales with task difficulty; size for the hardest segment | vendor | GrowthBook article | GrowthBook | sources/E/growthbook-ab-llm.md (lines ~217-221) |
| Five unrelated metrics: 41% chance of at least one false positive; two metrics: 19% | vendor | GrowthBook's A/A test analysis | GrowthBook | sources/E/growthbook-ab-llm.md (line ~151) |
| Primary metric MDE of 1% while a guardrail is detectable only at 10, 20 or 30%; run secondary power analyses; decide "how bad is bad enough" | vendor | Statsig article, 2025-02-26 | Statsig, "What are guardrail metrics in A/B tests?", https://www.statsig.com/blog/what-are-guardrail-metrics-in-ab-tests | sources/E/statsig-guardrail-metrics.md (lines ~93-105) |
| Guard metrics: p50 and p95 latency, token spend, refusal rate, content quality | vendor | Statsig article, 2025-10-31 | Statsig, "A/B testing for LLMs" | sources/E/statsig-ab-llm-misleads.md (line ~95) |
| OpenAI's A/B tests used thumbs, side-by-side preferences and usage patterns and "didn't have the right signals" for sycophancy | vendor (with Statsig row, converged) | OpenAI postmortem | OpenAI | sources/E/openai-sycophancy-missed.md |
| Track latency, token cost and response quality while measuring lift | vendor | Statsig article | Statsig, "A/B testing for LLMs" | sources/E/statsig-ab-llm-misleads.md (line ~43) |

## Products as of 2026-12

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Promptfoo: open-source CLI and library; declarative cases, matrix views, CI/CD, red teaming; evals run locally, red-team generation may use hosted services | vendor | Promptfoo docs | Promptfoo, "Intro", https://www.promptfoo.dev/docs/intro/ | sources/E/promptfoo-intro.md |
| Promptfoo licence MIT | vendor | GitHub API, 2026-12-11 | GitHub | sources/E/github-licenses.md |
| "Promptfoo is part of OpenAI"; OpenAI's Evals migration guide recreates evals in Promptfoo | vendor | OpenAI docs as read 2026-12-11; acquisition date not in the saved copy | OpenAI, "Get started with Promptfoo"; "Migrate from OpenAI Evals"; "OpenAI to acquire Promptfoo" | sources/E/openai-promptfoo-codex.md; sources/E/openai-evals-guide.md; sources/E/openai-promptfoo-blog.md |
| Langfuse features: tracing, prompts, datasets, experiments, LLM-as-judge on live traces, annotation queues, GitHub Action raising `RegressionError` | vendor | Langfuse evaluation overview, 2026-11-16 | Langfuse | sources/E/langfuse-eval-overview.md |
| Langfuse licence: MIT outside `ee/` directories; licence file "Copyright (c) 2023-2026 ClickHouse, Inc."; acquisition announced 2026-01-16 | vendor | GitHub API 2026-12-11; acquisition date from secondary snippets | GitHub; search snippets | sources/E/github-licenses.md; sources/E/secondary-langfuse-acquisition.md |
| Langfuse documents self-hosting | vendor | Site navigation | Langfuse docs | sources/E/langfuse-sampling.md (navigation) |
| Langfuse data out: UI export, scheduled export to blob storage, API; plan-dependent | vendor | Pricing page, read 2026-12-28. The page's per-plan ticks were lost in the saved text; scheduled export shows "Teams add-on" on one plan | Langfuse, "Pricing", https://langfuse.com/pricing ; "Self-hosting", https://langfuse.com/self-hosting | agent-evals-harness/sources/Q/langfuse-pricing.md, L143-155, L371, L583-586; agent-evals-harness/sources/Q/langfuse-selfhost.md, L11-45 |
| LangSmith online evaluators: filter, sampling rate, backfill at rule creation, spend limit; annotation queues; Cloud, BYOC and Self-hosted setup pages; bulk export of trace data | vendor | LangSmith docs and navigation | LangChain, LangSmith docs | sources/E/langsmith-online-evals.md; sources/E/langsmith-eval-concepts.md |
| LangSmith runs in the cloud, hybrid or self-hosted, the last two on Enterprise. Bulk export needs Enterprise for sign-ups after 2026-08-03; earlier customers keep it on Plus until 2027-02-01. An SDK queries traces | vendor | Pages read 2026-12-28 | LangChain, "Pricing", https://www.langchain.com/pricing ; "Data export", https://docs.langchain.com/langsmith/data-export ; "Self-hosted", https://docs.langchain.com/langsmith/self-hosted | agent-evals-harness/sources/Q/langsmith-pricing.md, L304-338; agent-evals-harness/sources/Q/langsmith-export.md, L45, L102; agent-evals-harness/sources/Q/langsmith-selfhost.md, L155 |
| `openevals`, `agentevals`, `autoevals` MIT; DeepEval, Ragas, MLflow, Opik, OpenLLMetry, Weave Apache-2.0; OpenInference Apache-2.0; active repositories as of 2026-12-11. No saved source describes what MLflow or OpenLLMetry do or where they run; the checker set those cells to "Not checked" | vendor | GitHub API, 2026-12-11 | GitHub | sources/E/github-licenses.md |
| Braintrust: experiments, CI, online scoring, Loop generating scorers and datasets from production traces, AI SDK tracing via Vercel Marketplace; export to cloud storage | vendor | Vercel guide and Braintrust docs navigation | Vercel guide; Braintrust docs | sources/E/vercel-agent-eval-frameworks.md (line ~93-100); sources/E/braintrust-online.md |
| Braintrust is hosted or runs in your own cloud; the self-hosted data plane is legacy; export to S3 on the custom plan only | vendor | Pages read 2026-12-28 | Braintrust, "BYOC", https://docs.braintrust.dev/admin/deployment/byoc ; "Self-hosting", https://www.braintrust.dev/docs/admin/self-hosting ; "Pricing", https://www.braintrust.dev/pricing | agent-evals-harness/sources/Q/braintrust-byoc.md, L142-146; agent-evals-harness/sources/Q/braintrust-docs-selfhost.md, L144; agent-evals-harness/sources/Q/braintrust-pricing.md, L159-185 |
| Phoenix: tracing, evals, datasets, experiments; accepts OTLP; OpenInference; self-hosting and trace import/export documented; server licence Elastic License 2.0 | vendor | Phoenix docs; GitHub licence head | Arize, Phoenix docs; GitHub | sources/E/phoenix-docs.md; sources/E/github-licenses.md |
| Phoenix's licence forbids offering it to third parties as a hosted or managed service; Dynatrace completed its purchase of Arize on 2026-10-01 | vendor | Licence file and press release, read 2026-12-28 | Arize, Phoenix LICENSE, https://raw.githubusercontent.com/Arize-ai/phoenix/main/LICENSE ; Dynatrace, https://dynatrace.com/news/press-release/dynatrace-completes-acquisition-of-arize | agent-evals-harness/sources/Q/phoenix-license.md, L7; agent-evals-harness/sources/Q/dynatrace-arize.md, L11-19 |
| Inspect: sandboxes in Docker, Kubernetes, Modal, Proxmox, Vagrant and others; runs Claude Code, Codex CLI, Gemini CLI; logs and data frames; MIT | vendor | Inspect docs; GitHub API | UK AISI, Inspect, https://inspect.aisi.org.uk/ | sources/E/inspect-ai.md; sources/E/github-licenses.md |
| Harbor: any agent with any model in sandboxes, separate verifier, hosted version, Apache-2.0, job folders on disk | vendor | Read 2026-12-28. The GitHub organisation that holds Harbor also holds Terminal-Bench 1. What a job folder contains was not in the saved pages | Harbor documentation, https://docs.harborframework.com/ ; Terminal-Bench contributing guide; GitHub API | agent-evals-harness/sources/Q/harbor-docs.md, L71, L138-149, L181; agent-evals-harness/sources/N/tb-contributing.md, L22-28; agent-evals-harness/sources/Q/github-state-2026-12-28.md |
| Opik (Comet): tracing, datasets, experiments; self-hosted or cloud; Apache-2.0 | vendor | Read 2026-12-28 | Comet, "Pricing", https://www.comet.com/site/pricing/ ; GitHub API | agent-evals-harness/sources/Q/opik-pricing.md, L110-146, L217-253; agent-evals-harness/sources/Q/github-state-2026-12-28.md |
| Weave evaluations documented under CoreWeave docs; query and export calls | vendor | Weave docs | CoreWeave docs | sources/E/weave-evals.md |
| DeepEval runs evals as tests (`deepeval test run`) | vendor | DeepEval docs | DeepEval | sources/E/deepeval-metrics.md |
| OpenAI: Evals API and dashboard, Datasets, prompt optimizer and graders for eval workflows shut down 2026-11-30, notice 2026-06-03; Agent Builder same dates | vendor | OpenAI deprecations page | OpenAI, "Deprecations", https://developers.openai.com/api/docs/deprecations | sources/E/openai-deprecations.md (lines ~1246-1247) |
| Promptfoo, Langfuse and Phoenix belong to larger companies: OpenAI, ClickHouse, Dynatrace | vendor | Promptfoo announced the agreement on 2026-03-09. For the other two see the rows above | Promptfoo, https://www.promptfoo.dev/blog/promptfoo-joining-openai/ ; Langfuse, https://langfuse.com/blog/joining-clickhouse | agent-evals-harness/sources/Q/promptfoo-openai-blog.md, L9; agent-evals-harness/sources/Q/langfuse-clickhouse.md, L9 |
| "The framework matters less than the traces it gives access to ... The differentiator is how quickly a production failure becomes a regression test". Supports the facts under the unmeasured default on choosing a product, not the default itself | vendor | Vercel guide, 2026-07-28 | Vercel | sources/E/vercel-agent-eval-frameworks.md |

## Traps

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Not registering integrations does not disable per-call integrations or Node.js tracing-channel subscribers; pass `isEnabled: false` on every call | vendor | AI SDK telemetry docs | Vercel, "Telemetry" | sources/E/aisdk-telemetry.md (line ~100) |
| `gen_ai.usage.*` span attributes are not additive across spans of different types; use token usage metrics | spec | v0.1.0 Clarifications (#736) | OpenTelemetry semantic-conventions-genai CHANGELOG | sources/E/otel-genai-changelog.md |
| `gen_ai.conversation.id` only from an available conversation identifier, no generated UUIDs, trace IDs or request-content hashes | spec | v0.1.0 Clarifications (#219) | Same | sources/E/otel-genai-changelog.md |
| `mask_otel_spans` receives one export batch, not guaranteed to contain a complete trace | vendor | Langfuse masking docs | Langfuse | sources/E/langfuse-masking.md (line ~52) |
| Claude Code content limit 61,440 UTF-16 code units (60 KB) by default, sized for backends that cap attribute values at 64 KB | vendor | Claude Code monitoring docs | Anthropic | sources/E/claude-code-monitoring.md (line ~313) |
| Traces of complex, long-running agents can reach hundreds of megabytes | vendor | LangChain blog; date from the research index | LangChain | sources/E/langchain-obs-powers-eval.md (line ~96) |

## Unmeasured defaults

- Choose an eval or tracing product by where the data lives and whether it can leave, not by features; emit
  OpenTelemetry and keep cases in the repository. The writer's synthesis from the products table (one platform
  closed, three open tools acquired) and Vercel's guide; no source states it as a rule. Set as an unmeasured
  default by the checker.
- Keep metadata for every run; keep content for a sample plus every failure and every run with negative
  feedback. Asked for by the plan (part 2, observability.md). Nearest support: Husain and Shankar sample
  traces for review by negative feedback and failure classifiers; the OTel content-upload hook runs whatever
  the sampling decision. No source gives a rate.

## Derived numbers

- GrowthBook's 41% (five metrics) and 19% (two metrics) equal 1 − 0.9^5 = 0.410 and 1 − 0.9^2 = 0.19, so they
  correspond to a 10% false-positive rate per metric. At a 5% rate per metric the figures would be
  1 − 0.95^5 = 22.6% and 1 − 0.95^2 = 9.75%. The reference file quotes GrowthBook's figures with their scope and
  does not restate this arithmetic.

## Left out

- Hamel's sampling-method table (random, clustering, extreme values, classifier, feedback) and "keep some random
  traces in every batch": marked opinion in the research and not asked for as an unmeasured default.
- "Cheap checks on every trace, expensive judge on a nightly sample": opinion; online checks kept in the
  converged form only.
- Pass-all rate dashboards and "weighted composite scores are usually performative": opinion.
- Alerting when the lower confidence bound of an online metric crosses a threshold: opinion.
- Husain and Shankar's order for sensitive traces (real data you may inspect, domain experts, redaction checked
  by hand, synthetic last): opinion; the redaction order kept is the spec's plus vendor masking.
- Implicit signals (regenerate, copy, edit distance) ambiguous one at a time: research marks it opinion with no
  measured study.
- GrowthBook's anecdote of a prompt that won an A/B test (+1.2%, p = 0.03) and produced wrong summaries for six
  months: unnamed team, no count.
- Copilot tracking accepted-and-kept code: second-hand in the FAQ, opinion.
- LangChain survey (89% have observability, 52% offline evals, 37% online evals) and Vercel's "70% of developers
  evaluate by hand": survey figures from companies selling the fix.
- OpenAI trace grading closure: the research lists it as shut down, but the saved deprecation row names only
  the Evals API and dashboard, Datasets, prompt optimizer and graders for eval workflows.
- `claude plugin eval`, Google ADK evalsets, LangSmith pytest: eval runners, owned by evals.md (Tools on hand).
- Exact OTel GenAI v0.1.0 release date (2026-11-21 in the research): not in the saved changelog.
- MCP server telemetry not reporting client-side errors as failures, realtime and fetch-response spans: too
  narrow for this file.

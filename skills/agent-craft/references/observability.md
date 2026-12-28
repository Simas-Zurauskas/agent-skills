# Observability: what to record from a running system and how to learn from it

What to record from every run of a model or agent, how to emit it, which content to keep out of telemetry, and
how traces and user feedback become cases and launch decisions. Whether one change helped is
[evals.md](evals.md).

Contents: what to record for every run, the tracing standard, content capture and personal data, sampling and
online checks, from traces to cases, production feedback and A/B tests, products as of 2026-12, traps.

## What to record for every run

- **One trace per user request, carried across every agent, tool and process.** A multi-agent path can be
  rebuilt only when every step carries the trace ID. MCP revision 2026-07-28 defines `traceparent`, `tracestate`
  and `baggage` keys in `_meta`, so a trace crosses from client to server. `[spec]` With tracing on, Claude Code
  hands trace context to the Bash and PowerShell commands it runs; behind a custom `ANTHROPIC_BASE_URL` it does
  so only with `CLAUDE_CODE_PROPAGATE_TRACEPARENT=1`. In `-p` and Agent SDK sessions it reads trace context from
  its environment, so a scripted run nests under the caller's trace. `[vendor]`
- **The versioned unit on every call:** prompt version, requested and returned model, effort level, tool
  definitions. The OpenTelemetry GenAI conventions have an attribute for each (`gen_ai.prompt.version`,
  `gen_ai.request.reasoning.level`, `gen_ai.response.model`). The returned model is recorded apart from the
  requested one, as the provider reports it. Without these a trace cannot be tied to the change that produced
  it. `[spec]`
- **Per model call:** input, output, cache-read, cache-write and reasoning tokens; finish reason; time to first
  chunk; total duration; error type. Each has a defined attribute or metric. `[spec]` Cost follows from the
  tokens. Google ADK reports tool-call count, model-call count, token usage and wall-clock time per turn on
  every eval without ever failing it, to catch a change that keeps quality flat and doubles tokens. `[vendor]`
- **Per tool call:** name, call ID, arguments, result size and error. Arguments and results are content (next
  sections) and the standard marks them unbounded in size. `[spec]`
- **Every approval and its answer.** Claude Code logs each permission decision with accept or reject, and
  whether it came from configuration or from a person, keyed to the tool call. `[vendor]` Which calls need
  approval is [approvals.md](approvals.md).
- **Through to the outcome the user sees.** LangChain lists model calls, tool calls, inputs, outputs, timing,
  errors, intermediate state and feedback; Husain and Shankar add database writes and the business outcome, and
  keep the trace going through a handoff to a person until the need is resolved. `[converged]`
- **Scores and feedback joined to the trace.** The standard's `gen_ai.evaluation.result` event carries a
  required evaluation name, a score value or label, and a recommended explanation, and is parented to the
  evaluated span or carries `gen_ai.response.id`. Any backend can then join online scores to traces. `[spec]`

## The tracing standard

- **Emit through OpenTelemetry's GenAI semantic conventions where your SDK does, and pin the version.** v0.1.0
  is the first release from their own repository and depends on core conventions v1.45.0. The GenAI documents
  read on 2026-12-11 were all in Development status, so names can still change. `[spec]`
- **Expect renames between versions.** v0.1.0 replaced `gen_ai.client.token.usage` with two token histograms,
  renamed `cache_creation` to `cache_write`, took inference, tool and agent durations
  off `gen_ai.client.operation.duration` onto metrics of their own, merged workflow spans into `invoke_agent`,
  and removed the JSON-string fallback for structured attributes. A dashboard built on the old names goes empty
  without an error. `[spec]`
- **What it covers for agents:** agent invocation in and out of process, tool execution, planning, retrieval,
  memory operations, MCP and A2A spans, Agent Skills loading, conversation compaction, and per-invocation counts
  of model and tool calls (a retried call counts once). Agent duration buckets reach 24 hours. A span covers
  the operation as its caller saw it, retries included. `[spec]`

## Content capture and personal data

Prompts, system instructions, outputs, tool arguments, tool results, retrieval queries and memory records are
content. The standard leaves them out by default and names three patterns. `[spec]`

| When | Do | Because |
| --- | --- | --- |
| By default | Record no content (`NO_CONTENT`) | Content is sensitive and large; an invalid setting also falls back to no content `[spec]` |
| Pre-production, or a store that meets the privacy rules | Content on spans or events (`SPAN_ONLY`, `EVENT_ONLY`, `SPAN_AND_EVENT`) | Volume is manageable and the rules are met `[spec]` |
| Production with personal data or high volume | Upload content to a separate store with its own access control; record only references (`*_ref` attributes) on the span | The standard recommends it for production: content gets its own access control `[spec]` |

### Capture defaults by SDK, as of 2026-12

| SDK | Default | Switch |
| --- | --- | --- |
| OpenTelemetry GenAI conventions | No content | `OTEL_INSTRUMENTATION_GENAI_CAPTURE_CONTENT` |
| Vercel AI SDK | Once a telemetry integration is registered, every supported call emits, with inputs and outputs recorded | `recordInputs` and `recordOutputs` false; `isEnabled` false per call |
| Claude Code | Prompts, responses, tool details, tool content and raw API bodies all off; raw bodies imply all the others | One `OTEL_LOG_*` variable each; responses follow the prompt switch unless set |
| OpenAI Agents SDK | Tracing on in the server-side path: model calls, tool calls and their outputs, handoffs, guardrails, sent to OpenAI's Traces dashboard | SDK-level or per-run tracing controls |

All rows `[spec]` `[vendor]`.

- **Set capture explicitly in every SDK you use.** The standard and the AI SDK default to opposite behaviour, so
  a stack that mixes them records content in some spans and not others. `[spec]` `[vendor]`
- **Keep content out in this order.** First, do not capture what you do not need. Second, send what you need to
  the separate store and reference it. `[spec]` Third, mask what still travels with spans in-process, before
  export. Langfuse's export-stage hook (Python SDK) patches span attributes. The AI SDK redacts MCP
  authorization headers and some OpenAI tool secrets from telemetry copies even with recording on, if the
  provider package is current. `[vendor]` Tool descriptions and definitions are captured content too, and may
  hold secrets. `[spec]`
- **Plan how people get to see real failures.** Anthropic's privacy controls kept engineers from user
  interactions not sent as feedback, which hampered diagnosis of three infrastructure bugs in 2025; it asks users
  for `/bug` reports and thumbs-down. `[vendor]` A plugin inside someone else's harness may see only part of the
  trace, such as calls to its own server; a report command that lets the user choose to share the session is the
  usual way in. `[converged]`
- Retention of traces and eval sets: ([data-compliance.md](data-compliance.md), Logs, traces and caches).

## Sampling and online checks

- **No source gives an evidence-based sampling rate.** Langfuse keeps every trace by default (rate 1.0).
  LangSmith's docs use 10% as an example for an online judge "to control costs", with a weekly spend limit per
  evaluator that pauses it when reached. `[vendor]` Size a judge's sample from the interval you need
  ([evals.md](evals.md), Reading a result).
- **Sample whole traces, never single spans.** Langfuse keeps or drops a trace with all its spans and scores;
  for a durable run the AI SDK takes the sampling decision once, at the first model step, and carries it to
  every later step. `[converged]`
- **Content upload does not have to follow span sampling.** The standard says an upload hook runs whatever the
  sampling decision, so content can be kept for runs whose spans were dropped. `[spec]`
- **Unmeasured default:** keep metadata for every run; keep content for a sample, plus every failure and every
  run with negative feedback.
- **Offline suites gate a release; online checks find what reached users and how often.** Online checks run
  asynchronously on sampled production traces, often with judges that need no reference answer, and their
  failures become offline cases. `[converged]` Correct a judge's raw rate before reporting it
  ([evals.md](evals.md), LLM judges).
- **An online check earns its place only if it fails on a broken version.** Anthropic's evals missed three
  infrastructure bugs in 2025, partly because Claude often recovers from isolated mistakes. Its fix: quality
  evals run continuously on production systems, and evals built to tell working from broken implementations.
  `[vendor]`
- **Watch slices, not one average.** One of those bugs touched 0.8% of Sonnet 4 requests at first and 16% in its
  worst hour (2025-08-31). Because routing was sticky, about 30% of Claude Code users making requests in the
  period had at least one misrouted message. Each bug showed different symptoms on each platform. `[vendor]`
  Split online metrics by provider, platform, model and user.

## From traces to cases

- **Turn every reported failure into a case from its trace.** The user reports it, you find the trace, take
  the state at the point of failure, make a test case from that exact state, then fix and validate. LangChain,
  Vercel and Langfuse describe the same loop; Vercel's measure of a tool is "how quickly a production failure
  becomes a regression test". `[converged]`
- **Read the whole thread, not the failing turn.** In an illustrative example from LangChain, a coding agent
  went wrong at turn 11 because it wrote a wrong assumption to memory at turn 6. `[vendor]`
- Reading and labelling traces, and how many: ([evals.md](evals.md), Error analysis). Where the cases live:
  ([evals.md](evals.md), Tools on hand).

## Production feedback and A/B tests

- **Use thumbs as a sampling signal and a guard metric, never as the target.** OpenAI's GPT-4o update of
  25 April 2025 added thumbs-up and thumbs-down as a training reward. In OpenAI's early assessment, with other
  changes it weakened the signal that held sycophancy in check; offline evals and a small A/B test looked good,
  and the rollback began three days later. A thumbs-down "usually means something went wrong", so it points to
  traces worth reading. `[vendor]`
- **Let a qualitative "feels off" block a launch.** Some expert testers said that model's behaviour "felt"
  slightly off; OpenAI launched on the positive A/B result. It committed to treating behaviour issues as
  launch-blocking even when A/B metrics look good. `[vendor]`
- **An implicit signal can be a target when it is tied to one action at scale.** Cursor Tab, at over 400
  million requests a day, trains on accept and reject with online RL. Cursor's illustration: rewards of +0.75
  (accepted), −0.25 (rejected) and 0 (no suggestion) target a 25% accept chance; the reward it uses is more
  complex. The resulting model made 21% fewer suggestions with a 28% higher accept rate, and each
  rollout-and-collect cycle takes 1.5 to 2 hours. `[vendor]`
- **Randomise by user with a stable hash, not by request,** or one user sees both arms. `[vendor]`
- **Canary first, then the full experiment.** GrowthBook: 1% to 5% of traffic for 24 to 48 hours on guard
  metrics. `[vendor]` A canary is not enough on its own: Anthropic's canary groups did not catch its 2025 bugs.
  `[vendor]`
- **Run to a duration set beforehand.** Early looks inflate false positives, and novelty makes the first days
  look better; GrowthBook treats two weeks as the floor for LLM experiments. `[converged]`
- **Size it for the hardest segment.** At least 200 conversion events per variant is GrowthBook's floor, and
  output variance grows with task difficulty, so a standard power calculation is a minimum. `[vendor]`
- **Lock one primary metric.** In GrowthBook's A/A analysis, five unrelated metrics gave a 41% chance of at
  least one false positive, and two gave 19%. `[vendor]`
- **Give guard metrics their own power analysis.** A test powered to detect a 1% change in the primary metric
  may detect a guard metric only at 10% to 30%; decide beforehand how bad is bad enough. Statsig names p50 and
  p95 latency, token spend, refusal rate and content quality as LLM guard metrics. `[vendor]`
- **Put a quality check in both arms.** OpenAI's A/B test read thumbs, side-by-side preferences and usage, and
  "didn't have the right signals" for sycophancy; Statsig tells you to track response quality alongside the
  lift. `[converged]`

## Products as of 2026-12

| Product | What it does | Licence | Runs where | Data out |
| --- | --- | --- | --- | --- |
| Promptfoo | Declarative cases and assertions, prompt and model matrices, CI, red-teaming | MIT; part of OpenAI, which names it the replacement for its closed Evals platform | Locally; red-team generation may use hosted services | Config files in the repository |
| Langfuse | Tracing, prompt management, datasets, experiments, judges on live traces, annotation queues, a CI action that fails a pull request | MIT except `ee/` directories; licence held by ClickHouse | Self-hosted or cloud | Export from the UI, scheduled export to storage, API; what you get depends on the plan |
| LangSmith | Tracing, datasets, online judges with filter, sampling rate, backfill and spend limit, annotation queues | Closed; `openevals` and `agentevals` MIT | Cloud; hybrid or self-hosted on the Enterprise plan only | SDK queries. Bulk export needs Enterprise for sign-ups after 2026-08-03; earlier Plus customers keep it until 2027-02-01 |
| Braintrust | Experiments, CI, scoring rules on production logs, scorers and datasets generated from traces, AI SDK tracing via the Vercel Marketplace | Closed; `autoevals` MIT | Hosted, or in your own cloud; the self-hosted data plane is legacy | Export to S3 on the custom plan only |
| Arize Phoenix | Tracing, evals, datasets, experiments; accepts OTLP, OpenInference instrumentation | Elastic License 2.0 (server): it may not be offered to others as a hosted service; owned by Dynatrace since 2026-10-01; OpenInference Apache-2.0 | Self-hosted | Trace import and export |
| Inspect (UK AISI, Meridian Labs) | Agent evals in sandboxes (Docker, Kubernetes, Modal and others); runs Claude Code, Codex CLI, Gemini CLI as agents | MIT | Locally | Log files and data frames |
| Harbor | Agent tasks in sandboxes with a separate verifier, many agents and models, from the Terminal-Bench authors | Apache-2.0 | Locally; a hosted version exists | Job folders on your own machine |
| W&B Weave | Evaluations as dataset plus scorers; documented under CoreWeave | SDK Apache-2.0 | Not checked | Query and export of calls |
| DeepEval; Ragas | Evals as tests with agent metrics; RAG metrics | Apache-2.0 | Locally as libraries | Not checked |
| Opik (Comet) | Tracing, datasets, experiments; the same area as Langfuse | Apache-2.0 | Self-hosted or cloud | Not checked |
| MLflow, OpenLLMetry | Not checked; repositories active in 2026-12 | Apache-2.0 | Not checked | Not checked |
| OpenAI Evals platform | Evals API and dashboard, datasets, prompt optimizer and eval graders closed 2026-11-30 after notice on 2026-06-03; Agent Builder closed the same day | Closed | None | Gone |

Facts in the table `[vendor]`; licences as GitHub reported them on 2026-12-11 and 2026-12-28.

- **Unmeasured default:** choose by where the data lives and whether it can leave, not by features; emit
  OpenTelemetry so instrumentation survives a switch, and keep cases in the repository. The features overlap;
  Vercel's test is how quickly a production failure becomes a regression test. `[vendor]` In 2026 one eval
  platform closed with six months' notice, and Promptfoo, Langfuse and Phoenix now belong to larger
  companies (table). Before data goes in, try the export on the plan you will pay for. `[vendor]`

## Traps

- **Turning off AI SDK telemetry globally is not enough.** Not registering integrations leaves per-call
  integrations and Node.js tracing-channel subscribers running; only `isEnabled: false` on each call stops
  them. `[vendor]`
- **Summing token attributes across span types gives a wrong total.** The standard says `gen_ai.usage.*`
  attributes are not additive across spans of different types; totals come from the token metrics. `[spec]`
- **A made-up conversation ID breaks grouping.** The standard says to fill `gen_ai.conversation.id` only from a
  real conversation identifier, never a generated UUID, a trace ID or a content hash. `[spec]`
- **A masking hook does not see whole traces.** Langfuse's export hook gets one export batch, which is not
  guaranteed to hold a complete trace, so a rule that needs context from other spans misses. `[vendor]`
- **Long content is cut.** Claude Code truncates each content attribute at 61,440 UTF-16 units (60 KB) by
  default, sized for backends that cap values at 64 KB. Traces of complex, long-running agents can reach
  hundreds of megabytes in LangChain's account. `[vendor]`

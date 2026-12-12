# One model call in production

What a shipped AI feature needs around each model call: the output contract, streaming, limits and retries,
fallbacks and gateways, outages, and where the code runs. API syntax is in the claude-api and vercel skills.

Contents: the output contract, streaming, rate limits, retries and idempotency, fallbacks and gateways,
surviving an outage, where it runs, traps.

## The output contract

- **Get structured output from the schema feature, not from forcing a tool.** `tool_choice` set to `any` or to
  a named tool returns a 400 on Claude Opus 5.5, Sonnet 5.5, Fable 5.1 and 5.2, and Mythos 5.1 and 5.2. The
  token-counting endpoint rejects it too. Use `auto` with strict tools, or the output-format option, and say in
  the prompt when the tool applies. Haiku 5.5 accepts a forced tool but then starts with the call and skips
  thinking. `[vendor]` as of 2026-12
- **Keep a strict schema inside the vendor's compile limits.** Anthropic, across all strict schemas in one
  request: 20 strict tools, 24 optional parameters and 16 parameters with union types. Inside those, a grammar
  that is too large still fails with "Schema is too complex for compilation", and compiling stops at 180
  seconds. Grammars are cached 24 hours from last use, so the first request with a new schema is slower.
  `[vendor]` OpenAI: up to 5,000 properties, 10 levels of nesting, 1,000 enum values and 120,000 characters of
  names and values. `[vendor]`
- **Validate what the schema cannot enforce, in your own code.** Anthropic's SDKs move `minimum`, `maximum`,
  `minLength` and `maxLength` into the field description, so the model is asked, not constrained. Enum casing is
  not guaranteed ("Topic 3" against "topic 3"), and required properties come out before optional ones whatever
  the schema order. `[vendor]` For validating at the boundary, see eng-rulebook check AI2.
- **Treat a refusal or a `max_tokens` stop as a failed call, even when the text parses.** Both can return
  output that does not match the schema, on Anthropic and OpenAI alike. `[converged]`
- **Give the schema a "not applicable" path.** OpenAI's strict mode requires every field and no extra
  properties, so an optional field is a required one that allows null. On input unrelated to the schema the
  model invents values to fill it; an explicit null or "no match" value gives it a way out. `[vendor]`
- **Ask for reasoning before JSON on reasoning tasks.** On Sonnet 5.5 at `low` or `medium` effort, a JSON answer
  to a task that needs a few steps (totals, rules, rankings) often comes without thinking and is less accurate.
  Anthropic's fixes: a line telling it to think first, `xhigh` effort, or adaptive thinking instead of thinking
  only between tools. Without structured outputs, parse the last JSON value in the response, not the span from
  the first `{` to the last `}`. `[vendor]` On Haiku 5.5 with thinking off, asking for JSON can make it skip a
  tool call it needed. `[vendor]`
- **Change a schema mid-conversation without breaking the cache.** OpenAI's guidance is to append a
  configuration update item with the new schema and leave the request setting as it was. `[vendor]` On
  Anthropic, changing the output format invalidates the prompt cache for the conversation
  ([context.md](context.md), What a cache hit and a miss cost). `[vendor]`
- **Do not combine structured outputs with citations or prefill on Claude.** Citations with an output format
  return a 400, and prefill is incompatible with JSON outputs. `[vendor]`

## Streaming

- **Handle the whole event contract.** An Anthropic stream carries start, delta and stop events per block,
  `ping` events, and possibly an `error` event (an overload, for example) after the HTTP 200. New event types
  may appear, so ignore unknown ones instead of failing. `[vendor]`
- **Retry a mid-stream error yourself.** Once a stream has started, the error arrives as an event, the
  Anthropic SDK does not retry it, and a handler for one status or one error class does not catch it. A dropped
  connection sends no error event at all. To continue on Claude 4.6 and later, send the partial text in a user
  message with an instruction to continue; tool-use and thinking blocks cannot be partly recovered. `[vendor]`
- **Stream anything that may run long.** Anthropic's SDK refuses a non-streaming request expected to exceed 10
  minutes, and idle connections are dropped by some networks. `[vendor]`
- **Parse streamed tool input only at block stop.** Tool input arrives as string fragments to concatenate. By
  default Anthropic buffers and validates each parameter, so a large file argument shows nothing until it is
  complete. Per-tool eager input streaming sends fragments at once, but then the JSON may be invalid or cut off
  by `max_tokens`, so the parse needs a guard and a failure message back to the model. `[vendor]`
- **Ask for a thinking summary if users watch the stream.** From Opus 4.7 on, thinking display defaults to
  omitted: thinking blocks arrive empty. On Opus 5.5 the notes between tool calls arrive as thinking blocks, so
  an app that streamed them goes quiet with no error until display is set to updates (beta) or summarized.
  `[vendor]`
- **A resumable stream needs storage and a separate stop.** The AI SDK resumes through a Redis-backed stream,
  and a client abort counts as a disconnect, so stopping generation needs its own endpoint. `[vendor]` OpenAI
  background responses resume from the last event's sequence number. `[vendor]`
- Unmeasured default: a long agent run lives in a durable job, and the stream only observes it.

## Rate limits, retries and idempotency

- **Know which limit you hit.** Anthropic limits requests, input tokens and output tokens per minute per model
  class; tokens read from cache count toward neither the input limit nor the ramp limit. Gemini limits per
  project, not per key, and daily quotas reset at midnight Pacific. `[vendor]`
- **Ramp up after a deploy or a failover.** A sharp rise in traffic returns a 429 below your rate limit:
  Anthropic's ramp limit allows at most one step above the recent peak per minute (Batch is exempt), and OpenAI
  returns 429 `slow_down` for a fast increase. `[converged]`
- **Read the error code before retrying a 429.** Anthropic's spend-cap 429 has no `retry-after` and keeps
  failing until access resumes; a spend limit you set yourself returns a 400. OpenAI also returns 429 for
  billing and quota errors. Retrying either only burns time; alert a person. `[converged]`
- **Honour `Retry-After` yourself.** OpenAI's Java and Ruby SDKs can retry after 8 seconds when the header says
  56. Without the header, back off exponentially with jitter. `[vendor]` Anthropic's SDK retries twice by
  default (connection errors, timeouts, 408, 409, 429, 5xx), follows `x-should-retry`, and otherwise backs off
  0.5 to 8 seconds. `[vendor]`
- **Assume a retried call may have run twice.** The saved docs for Anthropic's Messages and OpenAI's Responses
  create endpoints describe no idempotency key, and Gemini's batch docs say job creation is not idempotent.
  `[vendor]` A side effect the model triggers needs its own key, taken from saved state
  ([unattended.md](unattended.md), Durability and replay).
- **Do not count on a priority tier for current Claude models** ([models-cost.md](models-cost.md), Latency).
  `[vendor]` as of 2026-12

## Fallbacks and gateways

- **A fallback starts cold.** Prompt caches are isolated per organization, and per workspace on some platforms;
  Anthropic's fallback credit exists because a fallback request misses the cache. `[vendor]` Reasoning the
  fallback cannot read (from another provider or key, and on Claude from many other models) is dropped, so the
  fallback reasons from scratch. `[converged]`
- **Decide what a refusal does.** On Claude a refusal is a normal response with stop reason `refusal` and a
  category. A server-side fallback (beta) reruns it on a model chosen per category; Haiku 5.5 has neither that
  nor the fallback credit. Refusals before output in three categories are billed (as of 2026-09). `[vendor]`
- **Give every fallback model its own eval run and its own security check.** A fallback model answers
  differently and resists injection differently ([security.md](security.md), What injection rates say).
- **Read the gateway's fallback defaults before trusting them.** `[vendor]`

| Gateway, as of 2026-12 | Fails over on | What it does that you may not expect |
| --- | --- | --- |
| Vercel AI Gateway | Provider failure; model list in order | With your own keys, a failure falls back to Vercel's keys by default, billed to credits. Spend on your own keys is not counted in budgets. A provider timeout may still be charged. Session affinity is on by default |
| OpenRouter | Provider unavailable, fallbacks on by default | Your own keys are tried first, then shared capacity by default. An errored attempt is not charged for model tokens |
| LiteLLM (self-hosted) | After `num_retries`; separate content-policy and context-window fallbacks | Encrypted reasoning dropped on any cross-provider or cross-key fallback. Over `max_parallel_requests` it returns 429 at once, with no queue |
| Cloudflare AI Gateway | Request error or timeout | A response header names the step that answered |
| Portkey | Any non-2xx status by default | That includes a 400 caused by your own request; restrict it to statuses such as 429 and 503 |

## Surviving an outage

A retry covers seconds; an incident lasts close to an hour or longer. One independent count of 12 status pages
covered 2026-07-14 to 2026-10-11. OpenAI's API had an incident open for 72.7 hours (3.4% of the period, median
124 minutes), Anthropic's for 76.5 hours (3.5%, median 51 minutes). The two overlapped for 36 minutes, never on
the same kind of request. Their status pages showed 99.95% and 99.54%. `[measured]`

Vendors also fail together. On 2026-09-03, the day a flagship model launched, ChatGPT, Claude and Grok had
incidents that overlapped for 93 minutes, by a news site's alignment of the published timelines. Anthropic
logged six incidents in three days, one of them in credit purchases. `[measured]` by a news site and by a
vendor that sells routing

1. **Classify before retrying.** Retry 429s that carry `retry-after`, 529, 503, 500 unless `x-should-retry` is
   false, and connection errors. Never retry spend-cap, quota or 400 errors. `[converged]`
2. **Restart or resume a mid-stream failure yourself**; the SDK will not. `[vendor]`
3. Unmeasured default: fail over to the same model on another platform first (Claude on Bedrock, Vertex or
   Foundry; OpenAI models on Azure), then to another vendor's model.
4. **Ramp traffic onto the fallback gradually,** or its ramp limit returns 429. `[converged]`
5. **Keep a second billing path.** A funded account at the second provider, and an explicit choice on whether
   the gateway may bill its own keys. A billing outage stops calls that would otherwise succeed. `[vendor]`
6. **Persist agent state per step** in a durable workflow, so a failed call resumes the step, not the run.
   `[converged]`
7. **For a critical path, keep a degraded mode** that shares no hosted vendor's infrastructure, such as a small
   local model for classification and extraction. Launch weeks bring correlated failures. `[vendor]`

## Where it runs

| When | Do | Because |
| --- | --- | --- |
| A request finishes well inside the function limit | A plain function | Nothing to persist |
| An agent run can exceed the limit, wait for a person or must survive a deploy | A durable workflow, or a hosted agent runtime | The limit kills the run; a durable step resumes after a crash or deploy `[converged]` |
| The client can disconnect mid-run | Run the work outside the request; the client reconnects to it | On Cloudflare Workers a disconnect may cancel the work, and `waitUntil` extends it by at most 30 s `[vendor]` |
| You want to host neither harness nor sandbox | A hosted agent service | Runtime is billed on top of tokens; Anthropic Managed Agents is $0.08 per running session-hour `[vendor]` |

Time limits, as of 2026-12. `[vendor]`

| Platform | Longest single run | Other limits that bite |
| --- | --- | --- |
| Vercel Functions | Hobby 300 s; Pro and Enterprise 300 s default, 800 s max, 1,800 s in beta | 4.5 MB request body; Edge runtime must start a response within 25 s and streams up to 300 s |
| Vercel Workflows | Pauses and resumes over minutes to months | Steps resume across crashes and deploys |
| Cloudflare Workers | HTTP: no wall-clock limit while the client stays connected; cron and queue consumers 15 min | CPU 30 s by default, 5 min max on the paid plan |
| Cloudflare Workflows | No wall-clock limit per step; sleep up to 365 days | Paid plan: 10,000 steps by default, 25,000 max; waiting instances do not count toward concurrency |
| AWS Lambda | 1,800 s; 5,400 s for async calls on Managed Instances | 6 MB synchronous payload; durable functions suspend during waits without compute charges |
| Bedrock AgentCore Runtime | Sync 15 min; streaming 60 min; async 8 h (microVM) or 14 days (Instances) | Session idles out after 15 min; on microVMs it ends at 8 h |
| Google Agent Runtime | Not published | 180 queries a minute per project and region |

A function that waits on the model in an agent loop is billed for, or killed by, its wall-clock limit. Hosting
choices beyond limits are in [frameworks.md](frameworks.md); see also eng-rulebook check AI4.

## Traps

- **A 200 is not success on a stream.** The error can arrive as an event after it, and the SDK will not retry.
- **Fable 5.2 has no structured outputs under customer-managed encryption keys,** neither strict tools nor JSON
  outputs; validate tool input in code there.
- **A schema field for step-by-step reasoning can draw a refusal on Claude** (category `reasoning_extraction`),
  and refusals in that category are billed. Ask for a short explanation instead.
- **Some providers cannot cancel a stream,** so a request that Vercel AI Gateway timed out may still be billed.
- **On Vercel AI Gateway a budget does not see spend on your own keys,** and when those keys fail the request
  falls back to Vercel's keys, billed to credits. A provider restriction does not stop that fallback; only
  turning off Fallback to Vercel Keys does.
- **A browser call to the Claude API can fail on an organisation setting.** A 401 that begins `CORS requests are
  not allowed for this Organization` comes from zero data retention or another setting that blocks browser
  requests, not from the key. No change to the request fixes it; call from your own back end. `[vendor]`
- **A status page's uptime figure** does not match its own incident hours; compare incident timelines.
- **An agent loop inside a request handler** dies with the function's time limit or the client's connection.

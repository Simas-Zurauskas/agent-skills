# Evidence for production.md

One row per sourced claim in [../production.md](../production.md), in the order the claims appear. Every
source was read from its saved copy, fetched on 2026-12-11. Saved copies are under
`~/dev/ai/SKILLS/_research/ai-systems-v2/`.

## The output contract

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| `tool_choice` `any` or a named tool returns a 400 on Claude Opus 5.5, Sonnet 5.5, Fable 5.1 and 5.2, and Mythos 5.1 and 5.2 | vendor | Anthropic docs, as of 2026-12-11; manual extended thinking also blocks forced tool use on other models | Anthropic, "Define tools" (Forcing tool use), undated live doc, https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools | sources/B/anth_define_tools.md |
| The token-counting endpoint rejects forced tool choice too | vendor | Opus 5.5, Sonnet 5.5, Fable 5.2 | Anthropic, migration guides for Opus 5.5, Sonnet 5.5 and Fable 5.2, https://platform.claude.com/docs/en/models/opus-5-5/migration-guide and siblings | sources/A/a_mig_opus55.md, sources/A/a_mig_sonnet55.md, sources/A/a_mig_fable52.md |
| Use `auto` with strict tools, or the output-format option, and say in the prompt when the tool applies | vendor | Same models | As above, and "Define tools" | sources/A/a_mig_opus55.md, sources/B/anth_define_tools.md |
| Haiku 5.5 accepts a forced tool, but the response starts with the call and has no thinking block | vendor | Haiku 5.5 | Anthropic, "Claude Haiku 5.5 migration guide", https://platform.claude.com/docs/en/models/haiku-5-5/migration-guide | sources/A/a_mig_haiku55.md |
| Anthropic strict limits: 20 strict tools, 24 optional parameters, 16 union-type parameters; within those, internal grammar-size limits return a 400 "Schema is too complex for compilation", and compilation times out at 180 seconds | vendor | All requests with an output format or strict tools, Claude API; checker: the error message belongs to the internal limits, not to the explicit ones | Anthropic, "Structured outputs", https://platform.claude.com/docs/en/build-with-claude/structured-outputs | sources/A/a_structured.md |
| Grammars cached 24 hours from last use; first request with a schema has extra latency | vendor | Claude API | As above | sources/A/a_structured.md |
| OpenAI limits: 5,000 object properties, 10 levels of nesting, 1,000 enum values, 120,000 characters of names, enum and const values | vendor | OpenAI Structured Outputs | OpenAI, "Structured model outputs", https://developers.openai.com/api/docs/guides/structured-outputs | sources/A/o_structured.md |
| SDKs move `minimum`, `maximum`, `minLength`, `maxLength` into the description | vendor | Anthropic SDKs | Anthropic, "Structured outputs" | sources/A/a_structured.md |
| Enum and const casing not guaranteed; required properties first, then optional | vendor | JSON outputs and strict tool use | As above | sources/A/a_structured.md |
| A refusal or a `max_tokens` stop can return output that does not match the schema | converged | Anthropic and OpenAI docs | Anthropic, "Structured outputs" (Refusals; Token limit reached); OpenAI, "Structured model outputs" (refusals, incomplete responses) | sources/A/a_structured.md, sources/A/o_structured.md |
| Treat a `max_tokens` stop as failed even when the text holds valid JSON | vendor | Sonnet 5.5 with structured outputs | Anthropic, "Prompting Claude Sonnet 5.5", https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-sonnet-5-5 | sources/A/a_sonnet55.md |
| OpenAI strict mode: all fields required, optional as nullable, `additionalProperties: false` on every object | vendor | OpenAI Structured Outputs | OpenAI, "Structured model outputs" | sources/A/o_structured.md |
| On input completely unrelated to the schema the model can hallucinate values; prompt for empty values or a set sentence | vendor | OpenAI Structured Outputs | As above (Handling user-generated input) | sources/A/o_structured.md |
| On Sonnet 5.5 at low or medium effort, JSON answers to multi-step tasks often come without thinking and are less accurate; fixes: a think-first line, `xhigh`, adaptive thinking instead of `between_tools`; parse the last JSON value, not first `{` to last `}` | vendor | Sonnet 5.5; Anthropic's own testing | Anthropic, "Prompting Claude Sonnet 5.5" | sources/A/a_sonnet55.md |
| On Haiku 5.5 with thinking off, JSON output can make it skip a needed tool call | vendor | Haiku 5.5, Anthropic's testing | Anthropic, "Prompting Claude Haiku 5.5", https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-haiku-5-5 | sources/A/a_haiku55.md |
| OpenAI: append a `configuration_update` item instead of changing `text.format`, keeping the request-level setting; Anthropic: changing `output_config.format` invalidates the prompt cache | vendor (each) | Responses API; Claude API. Checker: changed from converged, because the two vendors describe their own APIs and do not report the same finding | Responses API; Claude API | OpenAI, "Keep the prefix unchanged", https://developers.openai.com/api/docs/guides/keep-prefix-unchanged; Anthropic, "Structured outputs" | sources/A/o_keepprefix.md, sources/A/a_structured.md |
| Citations with an output format return a 400; prefill is incompatible with JSON outputs | vendor | Claude API | Anthropic, "Structured outputs" | sources/A/a_structured.md |

## Streaming

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Stream events include block start, delta, stop, `ping`, and an `error` event after HTTP 200; handle unknown event types | vendor | Claude API | Anthropic, "Streaming messages", https://platform.claude.com/docs/en/build-with-claude/streaming; "Claude API errors", https://platform.claude.com/docs/en/api/errors | sources/H/anthropic-streaming.md, sources/H/anthropic-errors.md |
| After a stream starts, an error arrives as an event, the SDK does not retry, and a branch for one status or code class does not catch it; a dropped connection sends no error event | vendor | Anthropic SDKs | Anthropic, "Handle errors", https://platform.claude.com/docs/en/api/handle-errors | sources/H/anthropic-handle-errors.md |
| On Claude 4.6 and later, continue with a user message holding the partial response; tool-use and thinking blocks cannot be partly recovered | vendor | Claude 4.6 and later | Anthropic, "Streaming messages" (Error recovery) | sources/H/anthropic-streaming.md |
| The SDK validates that non-streaming requests are not expected to exceed a 10-minute timeout; some networks drop idle connections | vendor | Anthropic SDK | Anthropic, "Claude API errors" (Long requests) | sources/H/anthropic-errors.md |
| Tool input streams as partial JSON fragments, parsed at block stop; by default each parameter is buffered and validated; eager input streaming sends unvalidated fragments that may be invalid or stop at `max_tokens` | vendor | Claude API | Anthropic, "Fine-grained tool streaming", https://platform.claude.com/docs/en/agents-and-tools/tool-use/fine-grained-tool-streaming; "Streaming messages" | sources/H/anthropic-fine-grained-tool-streaming.md, sources/H/anthropic-streaming.md |
| Thinking display defaults to omitted from Opus 4.7 on; on Opus 5.5 text between tool calls arrives as thinking blocks and goes quiet with no error; restore with `display` `updates` (beta) or `summarized` | vendor | Opus 4.7 and later; Opus 5.5 | Anthropic, "Claude Opus 5.5 migration guide"; "What's new in Opus 5.5" | sources/A/a_mig_opus55.md, sources/A/a_new_opus55.md |
| AI SDK resumes through a Redis-backed `resumable-stream`; a client abort is a disconnect; stopping needs a dedicated endpoint | vendor | AI SDK `useChat` | Vercel, "Chatbot resume streams", https://ai-sdk.dev/docs/ai-sdk-ui/chatbot-resume-streams | sources/H/aisdk-resumable.md |
| OpenAI background responses resume with the last `sequence_number` as `starting_after` | vendor | Responses API background mode | OpenAI, "Background mode", https://platform.openai.com/docs/guides/background | sources/H/openai-background.md |

## Rate limits, retries and idempotency

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Anthropic limits RPM, ITPM and OTPM per model class; cache reads count toward neither ITPM nor the ramp limit | vendor | Claude API Messages | Anthropic, "Rate limits", https://platform.claude.com/docs/en/api/rate-limits | sources/H/anthropic-ratelimits.md |
| Gemini limits per project, not per key; RPD resets at midnight Pacific | vendor | Gemini API | Google, "Rate limits", https://ai.google.dev/gemini-api/docs/rate-limits | sources/H/gemini-ratelimits.md |
| Sharp rise returns 429 below the rate limit; at most one step above the recent peak per minute; Batch exempt; OpenAI returns 429 `slow_down` for rapid increases | converged | Anthropic and OpenAI APIs | Anthropic, "Rate limits" (Ramp limits); OpenAI, "Rate limits", https://platform.openai.com/docs/guides/rate-limits | sources/H/anthropic-ratelimits.md, sources/H/openai-ratelimits.md |
| Spend-cap 429 has no `retry-after` and keeps failing until access resumes; a spend limit you set (organization or workspace) returns a 400; OpenAI returns 429 for billing errors (`insufficient_quota`) | converged | Anthropic and OpenAI APIs | Anthropic, "Rate limits" (Spend limits); "Claude API errors"; OpenAI, "Rate limits" | sources/H/anthropic-ratelimits.md, sources/H/anthropic-errors.md, sources/H/openai-ratelimits.md |
| OpenAI Java and Ruby SDKs can retry after 8 seconds even when `Retry-After` is 56; otherwise back off exponentially with jitter | vendor | OpenAI SDKs | OpenAI, "Rate limits" | sources/H/openai-ratelimits.md |
| Anthropic SDK retries twice by default (connection errors, timeouts, 408, 409, 429, 500 and above), follows `x-should-retry`, else backs off 0.5 to 8 seconds | vendor | Anthropic SDKs | Anthropic, "Claude API errors" (Retries) | sources/H/anthropic-errors.md |
| No idempotency key is described for Messages or Responses create; Gemini batch job creation is not idempotent | vendor | Absence in saved Anthropic and OpenAI docs (searched 2026-12-11); Gemini statement is about batch jobs only | Google, "Batch mode", https://ai.google.dev/gemini-api/docs/batch-mode; absence across sources/H | sources/H/gemini-batch.md |
| Priority Tier only under existing commitments; excludes Opus 5.5, Sonnet 5.5, Haiku 5.5, Fable 5.2 and others | vendor | Claude API, as of 2026-12-11 | Anthropic, "Service tiers", https://platform.claude.com/docs/en/api/service-tiers | sources/H/anthropic-servicetiers.md |

## Fallbacks and gateways

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Caches isolated per organization, and per workspace on the Claude API, Claude Platform on AWS and Foundry | vendor | Anthropic | Anthropic, "Prompt caching", https://platform.claude.com/docs/en/build-with-claude/prompt-caching | sources/H/anthropic-caching.md |
| Fallback credit compensates for the fallback request's prompt-cache miss | vendor | Claude refusal fallback | Anthropic, "Refusals and fallback", https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback | sources/H/anthropic-refusal-fallback.md |
| Reasoning the fallback cannot read is dropped and the target reasons fresh: LiteLLM drops encrypted reasoning on a fallback to another provider or key; Anthropic's API drops thinking blocks (Fable 5.2, Opus 5.5, Sonnet 5.5 and others) that the fallback model cannot read | converged | LiteLLM proxy; Claude API refusal fallback. Checker: the three rows of this bullet were all marked converged on one source each; the cache rows are now vendor, and this row gained the Anthropic source that makes it converge | LiteLLM, "Fallbacks", https://docs.litellm.ai/docs/proxy/reliability; Anthropic, "Refusals and fallback" | sources/H/litellm-reliability.md, sources/H/anthropic-refusal-fallback.md |
| Refusal is a normal response with `stop_reason: "refusal"` and a category; server-side fallback (beta) reruns on a recommended model per category; Haiku 5.5 has no server-side fallback and no fallback credit | vendor | Claude API, beta | Anthropic, "Refusals and fallback" | sources/H/anthropic-refusal-fallback.md |
| Refusals before output are billed in three categories (`bio`, `frontier_llm`, `reasoning_extraction`), as of September 2026 | vendor | Claude API | As above | sources/H/anthropic-refusal-fallback.md |
| Vercel: BYOK failure falls back to Vercel's keys by default, billed to credits; BYOK spend not counted in budgets; provider restriction does not disable the fallback | vendor | Vercel AI Gateway | Vercel, "BYOK", https://vercel.com/docs/ai-gateway/byok | sources/H/vercel-gateway-byok.md |
| Vercel: provider timeouts are BYOK-only; a timed-out request may still be charged where the provider cannot cancel the stream | vendor | Vercel AI Gateway | Vercel, "Provider timeouts", https://vercel.com/docs/ai-gateway/models-and-providers/provider-timeouts | sources/H/vercel-gateway-provider-timeouts.md |
| Vercel: `sessionAffinity` defaults to true and keeps a conversation on the provider holding its cache; `models` array tried in order | vendor | Vercel AI Gateway | Vercel, "Provider options"; "Model fallbacks", https://vercel.com/docs/ai-gateway/models-and-providers/model-fallbacks | sources/H/vercel-gateway-provider-options.md, sources/H/vercel-gateway-model-fallbacks.md |
| OpenRouter: `allow_fallbacks` defaults to true; BYOK keys tried first, then shared capacity by default; an errored attempt is not charged for its model tokens (auxiliary services may still be billed) | vendor | OpenRouter | OpenRouter, "Provider routing", "BYOK", "Pricing", https://openrouter.ai/docs/guides/routing/provider-selection | sources/H/openrouter-provider-routing.md, sources/H/openrouter-byok.md, sources/H/openrouter-pricing.md |
| LiteLLM: fallbacks after `num_retries`; separate content-policy and context-window fallbacks; over `max_parallel_requests` a 429 at once, no queue | vendor | LiteLLM proxy | LiteLLM, "Fallbacks"; "Router", https://docs.litellm.ai/docs/routing | sources/H/litellm-reliability.md, sources/H/litellm-routing.md |
| Cloudflare: fallback on request error or timeout; `cf-aig-step` names the step that answered | vendor | Cloudflare AI Gateway | Cloudflare, "Fallbacks", https://developers.cloudflare.com/ai-gateway/configuration/fallbacks/ | sources/H/cf-aigateway-fallback.md |
| Portkey: fallback on any non-2xx by default; restrict with `on_status_codes`, for example 429 and 503 | vendor | Portkey | Portkey, "Fallbacks", https://portkey.ai/docs/product/ai-gateway/fallbacks | sources/H/portkey-fallbacks.md |

## Surviving an outage

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| 12 status pages, 2026-07-14 to 2026-10-11: OpenAI API 72.7 incident-hours (3.4%), median 124 min; Anthropic 76.5 h (3.5%), median 51 min; overlap 36 minutes, never the same kind of request; pages showed 99.95% and 99.54% | measured | Third-party count of posted incidents; xAI and Mistral missing; counts follow posting policy | DevToolLab, "LLM API outages in 2026: 90 days of data", 2026-10-12, https://devtoollab.com/blog/llm-api-outages | sources/H/devtoollab-outages.md |
| A retry with backoff covers seconds, not a 51- or 124-minute median incident | measured | Same data | As above | sources/H/devtoollab-outages.md |
| 2026-09-03: ChatGPT, Claude and Grok were affected at once for 93 minutes, by eWeek's alignment of the published incident timelines; the day GPT-6 Astra launched | measured | News report (overlap); the launch date is from Requesty, not eWeek | eWeek, "ChatGPT, Claude, Grok and Gemini hit by overlapping outages", 2026-09-04, https://www.eweek.com/news/chatgpt-claude-grok-gemini-outages/; Requesty, as below | sources/H/eweek-overlapping-outages.md, sources/H/requesty-correlated-outage.md |
| Anthropic logged six incidents from 1 to 3 September 2026, including a nine-hour credit-purchase failure | measured | A routing vendor's reading of public incident threads | Requesty, "Correlated provider outage, September 2026", 2026-09-03, https://www.requesty.ai/blog/correlated-provider-outage-september-2026 | sources/H/requesty-correlated-outage.md |
| Step 1: retry 429 with `retry-after`, 529, 503, 500 unless `x-should-retry: false`, connection errors; never spend-cap, quota or 400 | converged | Anthropic and OpenAI | Anthropic, "Claude API errors", "Rate limits"; OpenAI, "Rate limits" | sources/H/anthropic-errors.md, sources/H/anthropic-ratelimits.md, sources/H/openai-ratelimits.md |
| Step 2: the SDK does not retry a mid-stream error | vendor | Anthropic SDKs | Anthropic, "Handle errors" | sources/H/anthropic-handle-errors.md |
| Step 4: ramp gradually, or ramp limits return 429 | converged | Anthropic and OpenAI | As in Rate limits section | sources/H/anthropic-ratelimits.md, sources/H/openai-ratelimits.md |
| Step 5: gateway BYOK may bill fallbacks to the gateway's keys; a billing failure blocks calls that would otherwise work | vendor | Vercel AI Gateway; Requesty's account | Vercel, "BYOK"; Requesty, as above | sources/H/vercel-gateway-byok.md, sources/H/requesty-correlated-outage.md |
| Step 6: durable steps resume across crashes and deploys | converged | Vercel, AWS (the saved Cloudflare limits page does not state it) | Vercel, "Workflows", https://vercel.com/docs/workflow; AWS, "Lambda durable functions", https://docs.aws.amazon.com/lambda/latest/dg/durable-functions.html | sources/H/vercel-workflow.md, sources/H/aws-lambda-durable.md |
| Step 7: shared substrate and launch-week demand cause correlated failures; a modest local model handling classification and extraction keeps a product partly alive | vendor | A vendor that sells routing | Requesty, as above | sources/H/requesty-correlated-outage.md |

## Where it runs

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Durable steps resume after a crash or deploy | converged | Vercel Workflows, Lambda durable functions | As in Surviving an outage, step 6 | sources/H/vercel-workflow.md, sources/H/aws-lambda-durable.md |
| Workers: no HTTP duration limit while the client is connected; on disconnect tasks may be cancelled; `waitUntil` extends up to 30 seconds | vendor | Cloudflare Workers | Cloudflare, "Workers limits", https://developers.cloudflare.com/workers/platform/limits/ | sources/H/cf-workers-limits.md |
| Managed Agents session runtime $0.08 per session-hour, billed on `running` status | vendor | Anthropic pricing, as of 2026-12-11 | Anthropic, "Pricing", https://platform.claude.com/docs/en/about-claude/pricing | sources/H/anthropic-pricing.md |
| Vercel Functions: Hobby 300 s; Pro and Enterprise 300 s default, 800 s max, 1,800 s beta; 4.5 MB request body; Edge must start a response within 25 s and streams up to 300 s | vendor | Vercel, as of 2026-12-11 | Vercel, "Functions limits", https://vercel.com/docs/functions/limitations | sources/H/vercel-limits.md |
| Vercel Workflows pause for minutes to months and survive deployments and crashes | vendor | Vercel; the saved page states no run-length limit | Vercel, "Workflows" | sources/H/vercel-workflow.md |
| Workers: cron and queue consumers 15 min; CPU 30 s default, 5 min max on Paid | vendor | Cloudflare Workers | Cloudflare, "Workers limits" | sources/H/cf-workers-limits.md |
| Cloudflare Workflows: unlimited wall clock per step; `step.sleep` up to 365 days; 10,000 steps default, 25,000 max; waiting instances excluded from concurrency | vendor | Cloudflare Workflows, paid plan | Cloudflare, "Workflows limits", https://developers.cloudflare.com/workflows/reference/limits/ | sources/H/cf-workflows-limits.md |
| Lambda: 1,800 s; 5,400 s for async on Managed Instances; 6 MB sync payload; durable waits suspend without compute charges | vendor | AWS Lambda | AWS, "Lambda quotas", https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html; "Lambda durable functions" | sources/H/aws-lambda-limits.md, sources/H/aws-lambda-durable.md |
| AgentCore Runtime: sync 15 min, streaming 60 min, async 8 h (microVM) or 14 days (Instances); idle 15 min; session max 8 h on microVMs | vendor | Bedrock AgentCore | AWS, "Quotas for Bedrock AgentCore", https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/bedrock-agentcore-limits.html | sources/H/aws-agentcore-limits.md |
| Google Agent Runtime: request timeout not published; Query or StreamQuery 180 per minute | vendor | Google; per project and region, standard (not express-mode) quota | Google, "Quotas and system limits for agents", https://docs.cloud.google.com/gemini-enterprise-agent-platform/resources/agent-quotas | sources/H/gcp-agent-quotas.md |

## Traps

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| A 200 stream can carry an error event, and the SDK will not retry | vendor | Anthropic | Anthropic, "Handle errors" | sources/H/anthropic-handle-errors.md |
| Fable 5.2 has no structured outputs (strict tools or JSON outputs) under customer-managed encryption keys | vendor | Fable 5.2 and Mythos 5.2 | Anthropic, "What's new in Fable 5.2", https://platform.claude.com/docs/en/models/fable-5-2/whats-new-fable-5-2 | sources/A/a_new_fable52.md |
| A schema property asking for step-by-step reasoning can cause a `reasoning_extraction` refusal; that category is billed before output | vendor | Claude API | Anthropic, "Structured outputs"; "Refusals and fallback" | sources/A/a_structured.md, sources/H/anthropic-refusal-fallback.md |
| Some providers do not support stream cancellation, so a timed-out request may still be charged | vendor | Vercel AI Gateway, BYOK provider timeouts | Vercel, "Provider timeouts" | sources/H/vercel-gateway-provider-timeouts.md |
| BYOK spend is outside budgets; on failure BYOK falls back to Vercel's keys, billed to credits; a provider restriction does not disable that fallback | vendor | Vercel AI Gateway | Vercel, "BYOK" | sources/H/vercel-gateway-byok.md |
| A 401 beginning `CORS requests are not allowed for this Organization` is not a credential problem; it ends "because of custom retention settings" only for data retention arrangements such as ZDR, and "because of its settings" for any other setting that blocks browser requests; no change to the browser request fixes it, so send it from your own back end. ZDR organizations "cannot call the Claude API directly from a browser: the API rejects their cross-origin (CORS) requests" | vendor | Claude API, live 2026-12 | Anthropic, "Claude API errors", https://platform.claude.com/docs/en/api/errors; "API and data retention", https://platform.claude.com/docs/en/build-with-claude/zero-data-retention | sources/H/anthropic-errors.md; sources/G/a-anthropic-zdr.md |
| Status-page uptime figures match neither vendor's incident hours | measured | Same 90-day count | DevToolLab, as above | sources/H/devtoollab-outages.md |
| A Worker's work may be cancelled on client disconnect; function limits kill long runs | vendor | Cloudflare Workers; Vercel Functions | Cloudflare, "Workers limits"; Vercel, "Functions limits" | sources/H/cf-workers-limits.md, sources/H/vercel-limits.md |

## Unmeasured defaults

- **A long agent run lives in a durable job, and the stream only observes it.** Research agent H's
  recommendation (08 §2.5, marked opinion), built on the Workers and Vercel connection limits above.
- **Fail over to the same model on another platform first, then to another vendor's model.** Research agent H
  (08 §3, marked opinion), built on Anthropic's cache isolation and LiteLLM's note that encrypted reasoning does
  not transfer.

## Derived numbers

None.

## Left out

- Anthropic per-model rate-limit figures (4,000 RPM and so on) and monthly spend caps: the saved page did not
  separate its tier tabs, so the scope of each number is unclear.
- OpenAI usage tiers and Gemini tier caps: account limits that move and decide nothing here.
- Fast mode and its cache cost on fallback: latency and cost, owned by models-cost.md.
- The two OpenAI incident write-ups (2026-03-04, 2026-07-23): single incidents with no rule beyond the outage
  record.
- PHI must not appear in schema definitions, and the schema is cached 24 hours outside ZDR: retention, owned by
  data-compliance.md.
- OpenAI background mode stores response data temporarily even with `store=false` or ZDR: retention, owned by
  data-compliance.md.
- Managed Agents not eligible for ZDR or HIPAA: owned by data-compliance.md.
- Gemini ignoring `minimum` and `maximum`: the saved Gemini page lists both as supported and advises dropping
  them for state-space reasons; the research's reading did not match.
- "Let Me Speak Freely" and JSONSchemaBench: 2024 and early-2025 models; the Sonnet 5.5 finding is the current
  form.
- Vercel fluid compute, Durable Objects limits, request size limits (128 MB): space; none changes a decision.
- Gateway fees (OpenRouter 5.5%, Cloudflare 5%, Vercel $5 free tier): part 2 leaves comparisons beyond the
  traps out.
- "A single hard request can run many minutes" (from the claude-api skill): not in a saved source.

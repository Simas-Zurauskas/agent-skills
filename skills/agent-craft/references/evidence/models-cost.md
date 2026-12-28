# Evidence for models-cost.md

One row per sourced claim, in the order of [../models-cost.md](../models-cost.md). "Saved copy" is a path under
`~/dev/ai/SKILLS/_research/ai-systems-v2/`. All pages were read on 2026-12-11. "Anthropic, Cost and
intelligence" is "Optimizing for cost and intelligence",
https://platform.claude.com/docs/en/about-claude/models/optimizing-for-cost-and-intelligence (undated live doc,
measurements dated Aug to Oct 2026), saved as sources/H/anthropic-cost-intelligence.md with a near-identical copy
at sources/A/a_cost_intel.md.

## Lineup as of 2026-12

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Claude Fable 5.2 $8 / $40, Opus 5.5 $4 / $20, Sonnet 5.5 $2 / $10, Haiku 5.5 $0.10 / $0.50 ($0.50 / $2.50 for prompts over 100K tokens) | vendor | List prices, standard tier, first-party API | Anthropic, "Pricing", https://platform.claude.com/docs/en/about-claude/pricing | sources/H/anthropic-pricing.md |
| All four current Claude models: 1M context, 128K max output | vendor | Current lineup | Anthropic, "Models overview", https://platform.claude.com/docs/en/about-claude/models/overview | sources/H/anthropic-models.md |
| GPT-6.3 Astra $8 / $40, GPT-6.2 Sol $2 / $10, GPT-6.1 Terra $1 / $5, GPT-6 Luna $0.10 / $0.50 | vendor | Standard tier | OpenAI, "Pricing", https://platform.openai.com/docs/pricing | sources/H/openai-pricing.md |
| All four GPT-6 tiers: 1.05M context, 128K max output | vendor | Model cards | OpenAI, "Models", https://platform.openai.com/docs/models | sources/H/openai-models.md |
| Gemini 4 Carbon $4 / $20, Neon $3 / $15, Hydrogen $1.50 / $7.50 with a free tier | vendor | Paid tier per 1M tokens | Google, "Gemini API pricing", https://ai.google.dev/gemini-api/docs/pricing | sources/H/gemini-pricing.md |
| Carbon is "our strongest reasoning model"; all three: 1M context, max output "64K / 1M tokens" | vendor | Model list | Google, "Gemini models", https://ai.google.dev/gemini-api/docs/models | sources/H/gemini-models.md |
| Kimi K3.1 Pro, Tencent Hy4 and Amazon Ergo are the best open-weight models in December 2026 | measured | Third-party aggregate of leaderboards, 2026-12-06 | AgentsPulse, "Best open-weight models", 2026-12-06, https://agentspulse.github.io/tutorials/best-open-weight-models/ | sources/H/agentspulse-open.md |
| Claude 4.7 and later produce about 30% more tokens for the same text | vendor | Claude tokenizer change | Anthropic, "Pricing" (above) | sources/H/anthropic-pricing.md |
| Roughly 1x to 1.35x as many tokens as models before Opus 4.7, varying by content | vendor | Opus 4.7 and later | Anthropic, "Migrating to Claude Opus 5.5", https://platform.claude.com/docs/en/models/opus-5-5/migration-guide | sources/A/a_mig_opus55.md |
| Gemini 3.8 Flash and 3.6 Flash: $0.75 / $3.75 through 2026-12-31, $1.50 / $7.50 from 2027-01-01 | vendor | Paid tier | Google, "Gemini API pricing" (above) | sources/H/gemini-pricing.md |
| Gemini 4 Argon is deprecated; from 2026-12-15 requests route to Gemini 4 Carbon | vendor | Argon only | Same | sources/H/gemini-pricing.md |
| Minimum notice: at least 6 months for generally available models, 3 months for specialised variants, previews "such as 2 weeks" | vendor | OpenAI API | OpenAI, "Deprecations", https://developers.openai.com/api/docs/deprecations | sources/H/openai-deprecations.md |

## Choosing a tier

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Start with Opus 5.5 for most workloads; "Tuning effort is often a better lever than switching models" | vendor | Claude 5.x lineup | Anthropic, "Choosing the right model", https://platform.claude.com/docs/en/about-claude/models/choosing-a-model; "Models overview" (above) | sources/H/anthropic-choosing.md; sources/H/anthropic-models.md |
| For most agent workloads, start with Opus 5.5 at its default effort (`medium`) | vendor | Claude 5.x | Anthropic, Cost and intelligence | sources/H/anthropic-cost-intelligence.md |
| Opus 5.5 at `low` solved about the same share as Sonnet 5.5 at its default for about 7% more per solved task | measured | Anthropic's runs, SWE-bench Pro subset | Same | sources/H/anthropic-cost-intelligence.md |
| Haiku 5.5 at `medium`: 93% of 79 Managed Agents tasks passed, single run, about $0.011 per passed attempt | measured | Anthropic's run | Same | sources/H/anthropic-cost-intelligence.md |
| Small models do well on high-volume work with checkable outputs and are less suited to long agentic loops; Haiku 5.5 for classification, routing, extraction and subagents | vendor | Claude 5.x | Anthropic, "Which Claude model should you build with?", 2026-11-09, https://claude.dev/blog/which-claude-model-should-you-build-with/ | sources/A/a_blog_which_model.md |
| On FrontierCode 2.0, Fable 5.2 at `high` scored about level with Opus 5.5 at `max` (45.3% vs 45.5%) for roughly half the cost per task; test Fable 5.2 before raising Opus past `high` | measured | Anthropic's runs | Same | sources/A/a_blog_which_model.md |
| A more capable model can finish with less work, which can offset much of the per-token premium. SWE-bench Pro subset, cost per solved task: Sonnet 5.5 `high` 87.6% $0.11; Opus 5.5 `low` 87.4% $0.12; Opus 5.5 `medium` 92.8% $0.22; Fable 5.1 `high` 92.3% (single run) $1.19 | measured | Anthropic's runs, 478-problem subset, priced as billed; not comparable to the public leaderboard | Anthropic, Cost and intelligence | sources/H/anthropic-cost-intelligence.md |
| On 463 of the 478 problems: Fable 5.2 `high` 96.3% at $1.39 per solved task; Opus 5.5 `xhigh` 96.5% at $0.75 | measured | Problems whose reference solutions pass with no network | Same | sources/H/anthropic-cost-intelligence.md |
| A failed task still bills its tokens, then the retry; on a 20-problem WideSearch run two problems carried 43% of spend | measured | Anthropic's run | Same | sources/H/anthropic-cost-intelligence.md |
| Upgrade table, cost per solved task: Sonnet 4.6 to 5 16% less; Sonnet 5 to 5.5 87% less; Opus 5 to 5.5 78% less (91.9% to 92.8%, default effort `high` to `medium`); Fable 5 to 5.1 43% less; Opus 4.7 to 4.8 $183 to $63; Opus 4.8 to 5 $63 to $28 (56%) | measured | Anthropic's runs, SWE-bench Pro subset and Terminal-Bench 3 | Same | sources/H/anthropic-cost-intelligence.md |
| Haiku 4.5 to 5.5: 62% to 93% of attempts passed; about 84% less per passed attempt | measured | Managed Agents task set, one run per model | Same | sources/H/anthropic-cost-intelligence.md |
| Fable 5.2 at `high` cost more per solved task than Fable 5.1; on DeepResearch Bench II Fable 5.2 cost 4.3 times Sonnet 5.5 for no measurable gain | measured | Anthropic's runs | Same | sources/H/anthropic-cost-intelligence.md |
| MaxxBench, 89 mutated DeepSWE tasks: Opus 5.5 (`max`) 74.2% to 76.4%; DeepSeek V4.1 Flash 1017 (`max`) 77.0% to 59.0%; GLM-5.3 down 12.2 points; Gemini 3.8 Flash down 20.5; GPT-5.6 Luna down 21.1; Haiku 5.5 (`max`) 59.9% to 59.8%, down 0.1. The plain DeepSeek V4.1 Flash checkpoint went 74.2% to 55.6%. Source: "High benchmaxxing drop also appears in closed mid-tier and budget models", not in all cheaper ones | measured | unLAP leaderboard, Oct to Nov 2026, reported by an aggregator; each model at its listed effort | AgentsPulse (above) | sources/H/agentspulse-open.md |

## Effort and output room

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| On Opus 5.5 adaptive thinking is always on; `thinking: disabled` and manual budgets are rejected | vendor | Opus 5.5 | Anthropic, "Migrating to Claude Opus 5.5" (above) | sources/A/a_mig_opus55.md |
| OpenAI controls depth with `reasoning.effort` | vendor | Reasoning models | OpenAI, "Reasoning models", https://platform.openai.com/docs/guides/reasoning | sources/A/o_reasoning.md |
| Google: replace `thinking_budget` with `thinking_level` | vendor | Gemini 3.6 Flash, 3.5 Flash-Lite migration | Google, "What's new in Gemini 3.6", https://ai.google.dev/gemini-api/docs/gemini-3 | sources/A/g_gemini3.md |
| Effort as the control: converged across Anthropic, OpenAI and Google | converged | Three vendors | Rows above | as above |
| API default effort: Fable 5.2 `high`, Opus 5.5 `medium`, Sonnet 5.5 `high`, Haiku 5.5 `medium` | vendor | Claude API | Anthropic, "Models overview" (above) | sources/H/anthropic-models.md |
| Claude Code uses `medium` on Sonnet 5.5 and Fable 5.2 | vendor | Claude Code | Anthropic, "Which Claude model should you build with?" (above) | sources/A/a_blog_which_model.md |
| GPT-6.2: start new integrations at `medium`; replace `none` or `minimal` with `low` | vendor | GPT-6.2 guide | OpenAI, "GPT-6.2 Astra guide", https://developers.openai.com/api/docs/guides/latest-model/gpt-6.2-astra | sources/A/o_gpt62.md |
| GPT-6.3 Astra and GPT-6.2 Sol: `low` to `max` | vendor | Model cards | OpenAI, "Models" (above) | sources/H/openai-models.md |
| Gemini 4 Neon and Hydrogen default to `high`; Carbon to `medium` | vendor | Gemini 4 | Google, "Thinking", https://ai.google.dev/gemini-api/docs/thinking | sources/A/g_thinking.md |
| At a given level Opus 5.5 thinks more per turn than Opus 5, most at `xhigh` and `max`; don't carry a level over | vendor | Opus 5 to 5.5 | Anthropic, "What a task costs on Opus 5.5", 2026-09-25, https://claude.dev/blog/what-a-task-costs-on-opus-5-5/ | sources/A/a_blog_task_cost.md |
| Opus 5.5 effort curve, cost per task: `low` 87.4% $0.11, `medium` 92.8% $0.21, `high` 95.3% $0.29, `xhigh` 96.7% (single run) $0.74; two runs pooled otherwise | measured | Anthropic's runs, SWE-bench Pro subset | Anthropic, Cost and intelligence | sources/H/anthropic-cost-intelligence.md |
| Opus 5.5 `low` vs `medium`: 13.3 points lower on DRACO; 34 points lower on a defect-search benchmark. Fable 5.2: 3.3 points higher at `high` than `low` on DeepResearch Bench II for 3.2 times the cost | measured | Anthropic's runs | Same | sources/H/anthropic-cost-intelligence.md |
| `low` first, failures rerun at `high`: 96.4% to 97.5% across run pairings for about $0.17; everything at `high` 94.8% to 95.8% for $0.29; about 40% lower cost at the same pass rate; 13% failed at `low`; needs a failure signal; failures take two runs of wall-clock time | measured | Anthropic's runs, Opus 5.5, SWE-bench Pro subset, computed task by task | Same (body and benchmark notes) | sources/H/anthropic-cost-intelligence.md |
| Order when a model falls short: verify its own work, raise effort one level, move up a model starting at lower effort; past `high` one more level can cost as much as a bigger model | vendor | Claude 5.x | Anthropic, "Which Claude model should you build with?" (above) | sources/A/a_blog_which_model.md |
| Effort barely changes reply length; use the prompt for length | vendor | Claude 5.x | Anthropic, "Effort", https://platform.claude.com/docs/en/build-with-claude/effort | sources/H/anthropic-effort.md |
| Output tokens cost five times input on Haiku 5.5, Sonnet 5.5, Opus 5.5, Fable 5.2 and Fable 5.1 | vendor | List prices | Anthropic, Cost and intelligence | sources/H/anthropic-cost-intelligence.md |
| One-line format $0.49 a run, two-line $0.57, six-section memo $1.40, all within run-to-run noise (78% to 85% correct) | measured | Anthropic's runs, bug-triage agent, an earlier model, three runs each | Same | sources/H/anthropic-cost-intelligence.md |
| Set `max_tokens` to 64,000 for agentic work, 128,000 when one cut-off attempt is costly; the cap is invisible to the model; stream; treat a `max_tokens` stop as a failure; on Haiku 5.5 thinking counts toward the cap; only 7 of about 18,000 turns were longer than 64,000 | vendor | Claude 5.x | Same | sources/H/anthropic-cost-intelligence.md |
| Opus 5.5 at 16,384: 25% cut off, 57.6% solved; at 64,000: 0%, 75.6%. Fable 5.2 at 16,384: 85%, 20.3%; at 64,000: 2%, 77.4% | measured | Anthropic's runs, internal repository-task benchmark, default effort; 16,384 rows average two runs | Same | sources/H/anthropic-cost-intelligence.md |
| `temperature`, `top_p`, `top_k` deprecated and ignored; future generations return 400; remove prefilled turns | vendor | Gemini 3.6 Flash and 3.5 Flash-Lite | Google, "What's new in Gemini 3.6" (above) | sources/A/g_gemini3.md |
| Omit `temperature` and `top_p` when migrating requests | vendor | GPT-6.2 | OpenAI, "GPT-6.2 Astra guide" (above) | sources/A/o_gpt62.md |
| A prefilled assistant turn is rejected | vendor | Opus 5.5 (and Opus 4.6 onward); Haiku 5.5 | Anthropic, Opus 5.5 and Haiku 5.5 migration guides, https://platform.claude.com/docs/en/models/haiku-5-5/migration-guide | sources/A/a_mig_opus55.md; sources/A/a_mig_haiku55.md |
| Removing sampling parameters and prefill: converged across Google, OpenAI and Anthropic | converged | Three vendors | Rows above | as above |

## Cutting cost, in order

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Prompt caching was usually the largest lever | vendor | Anthropic's measurements | Anthropic, Cost and intelligence | sources/H/anthropic-cost-intelligence.md |
| 2.8M input tokens cost $11.20 with none from cache, $1.62 at a 90% hit rate, about $0.99 at 96% | vendor | Illustration at Opus 5.5 list prices; cache writes left out | Anthropic, "What a task costs on Opus 5.5" (above) | sources/A/a_blog_task_cost.md |
| Batch is 50% off; stacks with caching; most batches finish within 1 hour, expire after 24; use the 1-hour cache; 100,000 requests or 256 MB per batch | vendor | Anthropic Message Batches | Anthropic, "Batch processing", https://platform.claude.com/docs/en/build-with-claude/batch-processing | sources/H/anthropic-batch.md |
| Batch API 50% lower cost, 24-hour window | vendor | OpenAI | OpenAI, "Batch API", https://platform.openai.com/docs/guides/batch | sources/H/openai-batch.md |
| Batch at 50% of the standard cost | vendor | Gemini | Google, "Batch mode", https://ai.google.dev/gemini-api/docs/batch-mode | sources/H/gemini-batch.md |
| 50% batch discount at three vendors | converged | Three vendors | Rows above | as above |
| 2-hour window 30% and 8-hour 40% below Standard on GPT-6.3 Astra, 6.2 Astra, 6.2 Sol, 6.1 Terra, 6 Luna | vendor | OpenAI | OpenAI, "Pricing" (above) | sources/H/openai-pricing.md |
| `2h` and `8h` requests cannot stream, share the Batch/Background rate limit, and standard requests cannot reuse their cache entries | vendor | OpenAI background mode | OpenAI, "Background mode", https://platform.openai.com/docs/guides/background | sources/H/openai-background.md |
| Batching does not combine with fast mode | vendor | Claude | Anthropic, Cost and intelligence; "Fast mode", https://platform.claude.com/docs/en/build-with-claude/fast-mode | sources/H/anthropic-cost-intelligence.md; sources/H/anthropic-fastmode.md |
| Compacting earlier raised the cost on long tasks | measured | 15 Terminal-Bench 4 tasks, Opus 5.5 in Claude Code: 1.47 and 1.70 times the cost at two earlier triggers, statistically clear at one | "HarnessTax", arXiv 2612.05657, 2026-12-03, https://arxiv.org/abs/2612.05657 | agent-evals-harness/sources/L/arxiv_2612.05657.md, L427, L1507, L1525-1533 |
| At 20K tokens of context a turn's cache read costs about $0.004 on Opus 5.5; at 150K about $0.03 | vendor | Illustration at list prices | Anthropic, "What a task costs on Opus 5.5" (above) | sources/A/a_blog_task_cost.md |
| Move subagents that search and summarize, read logs and test output to Sonnet or Haiku | vendor | Claude Code | Same | sources/A/a_blog_task_cost.md |
| Opus 5 $5 / $25 against Opus 5.5 $4 / $20 | vendor | List prices | Anthropic, "Models overview" (above) | sources/H/anthropic-models.md |
| OpenRouter platform fee 5.5% Standard, 8% Business; BYOK: $25,000 of list-price inference a month with no fee, 5% after | vendor | As of 2026-12 | OpenRouter, "Pricing", https://openrouter.ai/pricing | sources/H/openrouter-pricing.md |
| Cloudflare AI Gateway: 5% fee on credits bought through Unified Billing | vendor | As of 2026-12 | Cloudflare, "AI Gateway pricing", https://developers.cloudflare.com/ai-gateway/reference/pricing/ | sources/H/cf-aigateway-pricing.md |
| Vercel AI Gateway: no markup on tokens; 5% of inference cost on regional endpoints; a failed BYOK request is retried with Vercel's keys and charged to credits unless Fallback to Vercel Keys is off | vendor | As of 2026-12 | Vercel, "AI Gateway pricing", https://vercel.com/docs/ai-gateway/pricing | sources/H/vercel-gateway-pricing.md |
| The subagent model default "has proven to be the most impactful lever"; cost per 1,000 model requests down almost 34% from its peak with one model held fixed, February to July 2026 | vendor | Uber, internal coding agents; the 34% covers all its measures | Uber, "Efficient software factory", 2026-08, https://www.uber.com/sa/en/blog/efficient-software-factory | sources/K/uber-factory.md |

## Latency

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| At `low`, Opus 5.5's typical task took 84% less time than at `medium` on DRACO and 30% less on HLE, scoring 13.3 and 3.4 points lower | measured | Anthropic's runs, 3 attempts per task | Anthropic, Cost and intelligence | sources/H/anthropic-cost-intelligence.md |
| For latency: a faster model such as Haiku 5.5, fewer prompt and output tokens, streaming | vendor | Claude | Anthropic, "Reducing latency", https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-latency | sources/H/anthropic-reduce-latency.md |
| Fast mode: up to 2.5x output tokens per second, not time to first token; Opus 5.5 $8 / $40, Fable 5.2 $16 / $80; dedicated rate limit; not with Batch | vendor | Claude | Anthropic, "Fast mode" (above); "Pricing" (above) | sources/H/anthropic-fastmode.md; sources/H/anthropic-pricing.md |
| Fast mode (renamed from Priority on 2026-07-30): up to 2.5x faster, more consistent latency; GPT-6.3 Astra $16 / $80 | vendor | OpenAI | OpenAI, "Fast mode", https://platform.openai.com/docs/guides/priority-processing; "Pricing" (above) | sources/H/openai-priority.md; sources/H/openai-pricing.md |
| Fast modes at about 2x price for up to 2.5x speed: converged across Anthropic and OpenAI. "Not time to first token" is Anthropic's statement only; OpenAI's page says "faster speeds and more consistent latency" | converged | Two vendors | Rows above | as above |
| Switching speed mid-conversation misses the prompt cache; a miss bills the whole prefix at the write price | vendor | Claude | Anthropic, Cost and intelligence | sources/H/anthropic-cost-intelligence.md |
| To fall back to standard speed rather than wait, set `max_retries` to 0 on the initial fast request | vendor | Claude SDKs | Anthropic, "Fast mode" (above) | sources/H/anthropic-fastmode.md |
| Ultrafast: GPT-6.2 Astra $24 / $120, GPT-6.2 Sol $6 / $30; promotional pricing ends 2027-02-28, 6x Standard from 2027-03-01 | vendor | OpenAI | OpenAI, "Pricing" (above) | sources/H/openai-pricing.md |
| Ultrafast has separate rate limits; WebSockets strongly recommended for agents with many quick tool calls | vendor | OpenAI | OpenAI, "Ultrafast mode", https://developers.openai.com/api/docs/guides/ultrafast-mode | sources/H/openai-ultrafast.md |
| Priority Tier only with an existing capacity commitment; not supported on Fable 5.2, Opus 5.5, Sonnet 5.5, Haiku 5.5 (among others) | vendor | Claude | Anthropic, "Service tiers", https://platform.claude.com/docs/en/api/service-tiers | sources/H/anthropic-servicetiers.md |

## Routing, cascades and advisors

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Tune one model before adding a second; a pairing must beat the single model's whole curve; one model at lower effort came out ahead elsewhere | vendor | Anthropic's measurements | Anthropic, Cost and intelligence | sources/H/anthropic-cost-intelligence.md |
| Advisor: Opus 5.5 `high` with a Fable 5.1 advisor 90.1%, 1.7 points over executor alone, at the edge of noise, about 2.1x cost; GPQA 12% more (Haiku 5.5) and 25% more (Sonnet 5.5) with no consultations; Chartography, a chart-reading benchmark, consulted on 1 of 300 tasks, 61.7, 7 points below (Opus 5.5 `low` executor) | measured | Anthropic's runs | Same | sources/H/anthropic-cost-intelligence.md |
| Delegation won only for routine work with a long cost tail and work larger than one context window; Opus 5.5 with Sonnet 5.5 subagents about a third less than Opus 5.5 alone per part, same score; Haiku 5.5 subagents cut cost 32% and pass rate about 4 points, about what lower effort gives | measured | Anthropic's runs | Same | sources/H/anthropic-cost-intelligence.md |
| A subagent with no model setting runs on the main model; Claude Code's built-in Explore subagent runs on the session's model; keep code edits on the main model, small models where a mistake is cheap to spot | vendor | Claude Code | Anthropic, "Which Claude model should you build with?" (above); "What a task costs on Opus 5.5" (above) | sources/A/a_blog_which_model.md; sources/A/a_blog_task_cost.md |
| The prompt cache belongs to the model that wrote it; the first turn on a new model pays the write price on the whole conversation; open with a summary | vendor | Claude | Anthropic, "Which Claude model should you build with?" (above) | sources/A/a_blog_which_model.md |
| Routing helps when the budget does not cover the strongest model's cost; routing beat a random split at 4 of 8 such budgets, by up to 5.7 points. Headline in the reference file names it as a finding from one abstract | measured | Self-hosted open models, TeleMath, TeleQnA, AIME; abstract only | "Cluster, Route, Escalate", 2026-06, https://arxiv.org/abs/2606.27457 | sources/H/arxiv-2606.27457-cluster-route.md |

## Fine-tuning and self-hosting

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| OpenAI stops accepting new self-serve fine-tuning jobs on 2026-12-15 | vendor | OpenAI | OpenAI, "Deprecations" (above) | sources/H/openai-deprecations.md |
| Claude 3 Haiku, fine-tunable on Bedrock, reached end of life on 2026-09-10 | vendor | Amazon Bedrock | AWS, "Fine-tune Anthropic's Claude 3 Haiku in Amazon Bedrock", 2024-07-10 with 2026 notice, https://aws.amazon.com/blogs/machine-learning/fine-tune-anthropics-claude-3-haiku-in-amazon-bedrock-to-boost-model-accuracy-and-quality | sources/H/aws-claude3haiku-ft.md |
| ICL saturates by 25 to 50 examples; averaged over the task suite, about 50 labelled samples suffice for LoRA to overtake all ICL strategies, and task category can shift or reverse the ordering; GEPA not competitive; "data availability rather than deployment volume is the main driver of the cost-optimal method" | measured | 17 narrow tasks, Qwen3 0.6B to 4B, up to 200 labels; abstract only | "When does fine-tuning overtake prompting?", NeurIPS 2026, https://neurips.cc/virtual/2026/170044 | sources/H/neurips-ft-vs-prompt.md |
| ZDR prompts are still processed on a provider's GPU, so it does not give control of the hardware | vendor | OpenRouter | OpenRouter, "Self-hosted LLM vs API", 2026-11-12, https://openrouter.ai/blog/insights/self-hosted-llm-vs-api/ | sources/H/openrouter-selfhost-vs-api.md |
| Size your own GPU for the steady base and send peaks to the API; below break-even the API is cheaper | vendor | Publisher sells API access | Same | sources/H/openrouter-selfhost-vs-api.md |
| An idle GPU still bills by the hour; underutilisation penalty | measured | One practitioner, about 100 runs | GEICO, "When cheaper LLM hosting gets expensive", undated, https://www.geico.com/techblog/when-cheaper-llm-hosting-gets-expensive/ | sources/H/geico-hosting-cost.md |
| Open models lagged closed models by an average of four months since 2026-01 | measured | Epoch Capabilities Index, published 2026-05-29 | Epoch AI, "Open models lag state-of-the-art closed models by 4 months", https://epoch.ai/data-insights/open-closed-eci-gap | sources/H/epoch-open-closed-gap.md |
| Kimi K3.1 Pro 93 days behind on 2026-12-03 (64 at release on 2026-11-04); Amazon Ergo 177 days (175 at release) | measured | Artificial Analysis Progress Index | Sebastian Raschka, "How far behind are open-weight models?", 2026-12-03, https://sebastianraschka.com/blog/2026/how-far-behind-are-open-weight-models.html | sources/H/raschka-open-lag.md |
| Lag of 3 to 6 months: converged across Epoch and Raschka | converged | Two independent analysts | Rows above | as above |
| Break-even load = GPU rent per hour / API cost of one fully loaded GPU-hour; Qwen3.8 27B on one $0.50/h RTX 3090: 6% to 12%; DeepSeek V4.1 Flash on 2x B200 ($3.70): 76% vs cheapest ZDR; 4x H200: never vs cheapest ZDR; lower bounds excluding engineering time and spare capacity | vendor | API prices of 2026-10-08; publisher sells API access | OpenRouter (above) | sources/H/openrouter-selfhost-vs-api.md |
| Same H100 and model: 2.5 to 24 times cost penalty at 1 to 10 requests per second; 36 times near idle; about 100 runs | measured | vLLM, effective cost of output tokens | GEICO (above) | sources/H/geico-hosting-cost.md |
| TGI is in maintenance mode and recommends vLLM, SGLang and others | vendor | Hugging Face | Hugging Face, "Text Generation Inference", https://huggingface.co/docs/text-generation-inference/index | sources/H/tgi-docs.md |

## Traps

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Sonnet 5.5 tied Opus 5.5 at 91% on GPQA Diamond with refusals counted as wrong, because Opus 5.5 refused six biology questions per run against Sonnet 5.5's one | measured | Anthropic's runs | Anthropic, Cost and intelligence | sources/H/anthropic-cost-intelligence.md |
| On Haiku 5.5, past 100,000 tokens every token of the request costs 5 times as much, output included; cache reads and writes count toward the 100,000 | vendor | Messages API | Same; Anthropic, "Pricing" (above) | sources/H/anthropic-cost-intelligence.md; sources/H/anthropic-pricing.md |
| Self-hosting quotes of about a cent per million tokens mostly count cached input, which is nearly free through the API too | vendor | Publisher sells API access | OpenRouter (above) | sources/H/openrouter-selfhost-vs-api.md |
| Flex is being wound down and is unavailable on GPT-6.2 Astra and Sol and future models | vendor | OpenAI | OpenAI, "Flex processing", https://platform.openai.com/docs/guides/flex-processing | sources/H/openai-flex.md |
| Predicted Outputs available on gpt-4o, gpt-4o-mini, gpt-4.1, gpt-4.1-mini, gpt-4.1-nano | vendor | OpenAI | OpenAI, "Predicted Outputs", https://platform.openai.com/docs/guides/predicted-outputs | sources/H/openai-predicted.md |

## Unmeasured defaults

None. Every default in the file is a vendor's recommendation with its row above.

## Derived numbers

- "about 7% more per solved task" is the source's own phrasing ($0.12 against $0.11 rounds to 9%; the source
  computes from unrounded figures). Kept as stated.
- "16% to 87%" across six coding upgrades: 16% (Sonnet 4.6 to 5), 87% (Sonnet 5 to 5.5), 78% (Opus 5 to 5.5),
  43% (Fable 5 to 5.1), 56% (Opus 4.8 to 5), and Opus 4.7 to 4.8 from $183 to $63 = 1 - 63/183 = 65.6%. The
  range is the minimum and maximum of these six.
- "about 40% less" for the rerun policy is the source's figure; $0.17 / $0.29 = 0.59.

## Left out

- Gemini 3.5 Flash-Lite and 3.8 Flash rows in the lineup: previous generation; the price change is kept.
- Open-weight blended prices from Artificial Analysis: blended aggregator figures (plan).
- Host price spread for the same open weights (3.5x Qwen3.8 27B, nearly 13x DeepSeek V4.1 Flash): cut for length.
- Residency and compliance surcharges (Anthropic `inference_geo` 1.1x, OpenAI residency and FedRAMP +10%,
  Private Inference +40%): belong to data-compliance.md; reported to the lead. Placed in data-compliance.md, What leaves and what is kept.
- Server-side tool and runtime prices (web search, code execution, Managed Agents session-hours): not in this
  file's entry; Managed Agents hourly price belongs to production.md.
- Anthropic's "efficiency-first" start (Haiku 5.5 first): dropped for length; the table's small-model row covers
  the high-volume case.
- Tinker customer claims (Bridgewater, Glean, forecasting RL): customer-reported vendor marketing.
- Plotly DataAnalyticsBench cost per run (GPT-6.1 Sol 43/43 for $2.61, Kimi K3.1 Pro 42/43 for $13.47): one
  short-horizon benchmark; the per-task principle is carried by Anthropic's figures.
- Elapsed-time signal (7% to 47% less time): owned by unattended.md; pointer only.
- Data files pasted vs uploaded (7/25 at $5.01 vs 25/25 at $0.40), compaction at 90K vs 150K, deferred tool
  loading with 502 tools: owned by context.md and tools.md; pointers only.
- Cache TTL, keep-alive and break-even figures: owned by context.md.
- Speculative decoding and NVFP4 KV quantisation figures: self-hosting detail outside this entry.
- Session budgets on Managed Agents and workspace spend limits: loop limits are owned by unattended.md.
- OpenAI's p50/p95 latency measurement advice: generic; cut for length.
- Fast mode first-request cost when turned on mid-session: folded into the speed-switch cache sentence.
- Gemini `max_output_tokens` truncation billing thinking tokens: cut for length; same direction as the Claude
  `max_tokens` finding.
- "Eval of 20 to 100 real cases" in the tier steps: not in the saved source; replaced by a pointer to evals.md.
- "The one Claude model Bedrock could fine-tune" (Claude 3 Haiku as the only one): not found by checker. The
  saved AWS post shows only that Claude 3 Haiku was fine-tunable and reached end of life; the saved Bedrock
  customization page (sources/H/bedrock-claude-ft.md) is a redirect with no model list. The reference file
  keeps the end-of-life fact without "the one".
- "High volume" as a condition for LoRA in the fine-tuning table: removed by checker; the saved abstract says
  data availability, not deployment volume, mainly decides the cost-optimal method.

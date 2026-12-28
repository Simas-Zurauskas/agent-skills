# Models, effort, cost and latency

Which model and effort level to run, what a task really costs, and which cost to cut first.

Contents: lineup as of 2026-12, choosing a tier, effort and output room, cutting cost in order, latency,
routing, cascades and advisors, fine-tuning and self-hosting, traps.

## Lineup as of 2026-12

List prices read 2026-12-11: standard tier, first-party API, USD per million tokens. For Claude model IDs and
current prices, use the claude-api skill.

| Model | Input / output | Context / max output |
| --- | --- | --- |
| Claude Fable 5.2 | $8 / $40 | 1M / 128K |
| Claude Opus 5.5 | $4 / $20 | 1M / 128K |
| Claude Sonnet 5.5 | $2 / $10 | 1M / 128K |
| Claude Haiku 5.5 | $0.10 / $0.50; $0.50 / $2.50 for prompts over 100K tokens | 1M / 128K |
| GPT-6.3 Astra | $8 / $40 | 1.05M / 128K |
| GPT-6.2 Sol | $2 / $10 | 1.05M / 128K |
| GPT-6.1 Terra | $1 / $5 | 1.05M / 128K |
| GPT-6 Luna | $0.10 / $0.50 | 1.05M / 128K |
| Gemini 4 Carbon (strongest) | $4 / $20 | 1M / 64K, up to 1M |
| Gemini 4 Neon | $3 / $15 | 1M / 64K, up to 1M |
| Gemini 4 Hydrogen (has a free tier) | $1.50 / $7.50 | 1M / 64K, up to 1M |
| Open weights: Kimi K3.1 Pro, Tencent Hy4, Amazon Ergo lead as of 2026-12-06 | Set by each host | Varies |

- **Compare vendors on billed cost for your own prompts, not on the price per token.** Tokenizers differ:
  Claude 4.7 and later models produce about 30% more tokens for the same text than earlier Claude models, up
  to 1.35x depending on content. `[vendor]`
- **Prices and models change on dated notice; read the deprecation page before a plan depends on one.**
  Gemini 3.8 Flash and 3.6 Flash go from $0.75 / $3.75 to $1.50 / $7.50 on 2027-01-01, and Gemini 4 Argon
  requests route to Gemini 4 Carbon from 2026-12-15. OpenAI gives at least 6 months' notice for generally
  available models and 3 for specialised variants; previews can go on much shorter notice, such as 2 weeks.
  `[vendor]`

## Choosing a tier

| When | Do | Because |
| --- | --- | --- |
| You start a new feature | Build on the vendor's recommended default at its default effort (for Claude, Opus 5.5 at `medium`), with an eval of real cases ([evals.md](evals.md), The recipe) | Effort tuning and downgrades need a baseline. Anthropic says tuning effort is often a better lever than switching models `[vendor]` |
| The baseline passes | Sweep effort down on the same model first, then try the next tier down; compare cost per solved task | In Anthropic's runs, Opus 5.5 at `low` solved about as many tasks as Sonnet 5.5 at its default for about 7% more per solved task `[measured]` |
| The work is high-volume classification, extraction or routing, or a subagent that searches files and reads logs | Try the smallest tier first (Haiku 5.5, GPT-6 Luna) | Haiku 5.5 passed 93% of 79 Managed Agents tasks at about $0.011 a pass, one Anthropic run. Anthropic finds small models weaker on long agentic loops `[measured]` `[vendor]` |
| Opus 5.5 still falls short at `high` | Test Fable 5.2 at `high` before raising Opus past `high` | In Anthropic's runs on FrontierCode 2.0, Fable 5.2 at `high` scored about level with Opus 5.5 at `max` (45.3% against 45.5%) for about half the cost per task `[measured]` |
| The vendor ships a new generation | Re-run your eval on it and move when it wins | Most upgrades lowered cost per solved task (below) |
| An open-weight or budget model leads a leaderboard | Test it on changed or private tasks before switching | Public scores can overstate such models on changed tasks (below) `[measured]` |

- **Judge models by cost per solved task.** A stronger model can finish with less work, which can offset
  much of its price. Anthropic's runs on its SWE-bench Pro subset, each model at the named effort `[measured]`:

  | Model and effort | Tasks solved | Cost per solved task |
  | --- | --- | --- |
  | Sonnet 5.5, `high` (default) | 87.6% | $0.11 |
  | Opus 5.5, `low` | 87.4% | $0.12 |
  | Opus 5.5, `medium` (default) | 92.8% | $0.22 |
  | Fable 5.1, `high` (default), one run | 92.3% | $1.19 |

  On the 463 of those problems that pass offline, Fable 5.2 at `high` solved 96.3% for $1.39 per solved task
  and Opus 5.5 at `xhigh` 96.5% for $0.75.
- **Price the hardest tasks, not the median.** A failed task bills its tokens, then the retry. Two of 20
  WideSearch problems carried 43% of the spend. `[measured]` (Anthropic's run)
- **Upgrade when you are a model or two behind.** Across the six coding upgrades in Anthropic's table, cost
  per solved task fell by 16% to 87%. Opus 5 to Opus 5.5 kept the score (91.9% to 92.8%) for 78% less, with
  the default effort lowered from `high` to `medium`. Haiku 4.5 to 5.5 went from 62% to 93% passed at about
  84% less per passed attempt. The exception: Fable 5.2 at `high` cost more per solved task than Fable 5.1,
  and on DeepResearch Bench II it cost 4.3 times Sonnet 5.5 for no measurable gain. `[measured]` Then audit
  the prompts ([instructions.md](instructions.md), The removal pass).
- **Public scores can overstate open-weight and budget models on changed tasks.** On 89 DeepSWE tasks with
  small requirement changes, Opus 5.5 went from 74.2% to 76.4% while DeepSeek V4.1 Flash 1017 fell from 77.0%
  to 59.0% and GLM-5.3 fell 12.2 points. Some closed budget models fell as far: Gemini 3.8 Flash by 20.5
  points, GPT-5.6 Luna by 21.1; Haiku 5.5 held (0.1 points). `[measured]` (third-party leaderboard, Oct to Nov
  2026)

## Effort and output room

- **Effort is the control; thinking budgets are gone.** Anthropic, OpenAI and Google all set reasoning depth
  with an effort or level setting. On Opus 5.5 thinking is always on, and `budget_tokens` or disabled thinking
  is rejected. Google replaced `thinking_budget` with `thinking_level`. How wording interacts with effort:
  [instructions.md](instructions.md), Wording. `[converged]`
- **Set effort explicitly in code.** Defaults differ by model and by product, so moving code between models
  silently changes depth. API defaults: Fable 5.2 and Sonnet 5.5 `high`, Opus 5.5 and Haiku 5.5 `medium`;
  Claude Code runs Fable 5.2 and Sonnet 5.5 at `medium`. OpenAI's GPT-6.2 Astra guide says to start new
  integrations at `medium`; GPT-6.3 Astra and GPT-6.2 Sol accept `low` to `max`. Gemini 4 Neon and Hydrogen
  default to `high`, Carbon to `medium`. Re-sweep after every model change: Opus 5.5 thinks more per turn than
  Opus 5 at the same level, most at `xhigh` and `max`. `[vendor]`
- **The curve is steep at the bottom and flat at the top.** Opus 5.5 on Anthropic's SWE-bench Pro subset,
  cost per task, two runs pooled `[measured]`:

  | Effort | Tasks solved | Cost per task |
  | --- | --- | --- |
  | `low` | 87.4% | $0.11 |
  | `medium` | 92.8% | $0.21 |
  | `high` | 95.3% | $0.29 |
  | `xhigh` (one run) | 96.7% | $0.74 |

  How much low effort loses depends on the task: Opus 5.5 at `low` scored 13.3 points below `medium` on DRACO
  and 34 points below on a defect-search set, while Fable 5.2 gained 3.3 points from `low` to `high` on
  DeepResearch Bench II for 3.2 times the cost. Sweep on your own tasks.
- **When outcomes can be checked, run at `low` and rerun only the failures at `high`.** On the same subset this
  solved 96.4% to 97.5% across run pairings for about $0.17 a task, against 94.8% to 95.8% for $0.29 with
  everything at `high`, about 40% less. It needs a failure signal you trust (a checker that passes bad work lets
  failures through), and each failure takes two runs of wall-clock time. `[measured]` (Anthropic's runs)
- **When a model falls short, in this order:** give it a way to verify its work (a test, a build, a script),
  then raise effort one level, then move up a model and start it at a lower effort. Past `high`, one more level
  can cost as much as the next model up. `[vendor]`
- **Ask for the length you want in the prompt.** Effort barely changes reply length, and output costs 5 times
  input on current Claude models. On a bug-triage agent, a one-line answer format cost $0.49 a run, two lines
  $0.57 and a six-section memo $1.40, with accuracy within run-to-run noise. `[vendor]` `[measured]`
  (Anthropic's runs, an earlier Claude model)
- **Give the output limit room: 64,000 tokens for agent turns, 128,000 when one cut-off attempt is costly.**
  The model cannot see the cap, so a low cap saves nothing: the cut-off attempt is billed and fails. Stream
  responses that large and treat a `max_tokens` stop as a failure. On Haiku 5.5 thinking counts toward the cap.
  In Anthropic's runs, only 7 of about 18,000 turns needed more than 64,000. `[vendor]` `[measured]`

  | Model, internal repository tasks | `max_tokens` | Attempts cut off | Tasks solved |
  | --- | --- | --- | --- |
  | Opus 5.5 | 16,384 | 25% | 57.6% |
  | Opus 5.5 | 64,000 | 0% | 75.6% |
  | Fable 5.2 | 16,384 | 85% | 20.3% |
  | Fable 5.2 | 64,000 | 2% | 77.4% |
- **Drop sampling parameters and prefill.** Gemini 3.6 Flash and 3.5 Flash-Lite ignore `temperature`,
  `top_p` and `top_k`, and future Gemini models will reject them; OpenAI's GPT-6.2 Astra guide says to omit
  `temperature` and `top_p`; Opus 5.5 and Haiku 5.5 reject a prefilled assistant turn. Use structured
  outputs ([production.md](production.md), The output contract). `[converged]`

## Cutting cost, in order

Cheapest change first. Measure cost per task and pass rate on the same eval after each step.

1. **Log cost per task and the cache hit rate, then fix caching.** Caching was usually the largest lever in
   Anthropic's measurements. In its illustration, an Opus 5.5 task resending 2.8M input tokens cost $11.20 in
   input with no cache hits, $1.62 at a 90% hit rate and about $0.99 at 96%. How to keep the cache hitting:
   [context.md](context.md), The conversation is append-only. `[vendor]`
2. **Send every job nobody waits for through a batch API: 50% off at Anthropic, OpenAI and Google.**
   Anthropic's discount stacks with caching (use the 1-hour cache, since most batches finish within an hour
   but may take 24); a batch holds up to 100,000 requests or 256 MB. OpenAI's 2-hour and 8-hour background
   windows cost 30% and 40% less on the current GPT-6 models; they cannot stream, share the batch rate limit,
   and standard requests cannot reuse their cache entries. Batch does not combine with fast mode. `[converged]`
3. **Cut output:** ask for the format you will read (Effort and output room).
4. **Cut input.** Defer tool definitions ([tools.md](tools.md), How many, and loading on demand); keep data
   files out of the prompt ([context.md](context.md), What goes in the window). Compact earlier only where the
   window or a price step binds: on 15 long tasks it raised the cost ([harness.md](harness.md)). `[measured]`
   Keep the main model's context lean, because every turn re-reads all of it: in Anthropic's illustration a
   turn's cache read on Opus 5.5 costs about $0.004 at 20,000 tokens of context and about $0.03 at 150,000. Send
   verbose reading (logs, file search, summaries) to a subagent on a smaller model. `[vendor]` For a team, set
   that default centrally: Uber calls the subagent's default model its strongest cost lever, with a manual
   override left open. With the main model held fixed, its cost per 1,000 requests fell almost 34% from the peak,
   all measures together (2026). `[vendor]`
5. **Lower effort, and where outcomes are checkable, rerun failures at `high`** (Effort and output room).
6. **Move to the current generation.** Older Claude models often cost more per token than their successors
   (Opus 5 at $5 / $25 against Opus 5.5 at $4 / $20). `[vendor]`
7. **Only then try a smaller model or a router** (Routing, cascades and advisors).

- **Count the gateway's fees (as of 2026-12).** OpenRouter: 5.5% platform fee (8% on Business), and 5% on
  BYOK use past $25,000 of list-price inference a month. Cloudflare: 5% on credits bought through Unified
  Billing. Vercel: no token markup, 5% on regional endpoints, and a failed BYOK request is retried on Vercel's
  keys and billed to your credits unless that fallback is off. `[vendor]`

## Latency

- **Lower effort is the cheapest way to finish sooner.** In Anthropic's runs, Opus 5.5's typical task took 84%
  less time at `low` than at `medium` on DRACO and 30% less on HLE, for 13.3 and 3.4 points of score.
  Anthropic's order for latency: a faster model (Haiku 5.5), fewer tokens in and out, then streaming.
  `[measured]` `[vendor]`
- **Fast modes buy speed at twice the price.** Anthropic's fast mode gives up to 2.5 times the output tokens
  per second, not a faster first token, on Opus 5.5 ($8 / $40) and Fable 5.2 ($16 / $80), with a separate
  rate limit and no batch discount. OpenAI's Fast tier (Priority until 2026-07-30) is 2 times Standard
  (GPT-6.3 Astra $16 / $80), up to 2.5 times faster with steadier latency. Switching speed either way
  mid-conversation misses the cache, so choose at the start. To fall back to standard speed at once when fast
  capacity runs out, Anthropic suggests `max_retries` 0 on the fast request; the fallback then pays a cache
  write on the whole conversation. `[converged]`
- **OpenAI's Ultrafast price is promotional.** GPT-6.2 Astra lists at $24 / $120 and GPT-6.2 Sol at $6 / $30
  until 2027-02-28, then at 6 times Standard from 2027-03-01. It has separate rate limits, and OpenAI
  recommends WebSockets for agents with many quick tool calls. `[vendor]`
- **Anthropic's Priority Tier is not a speed option for current models.** It requires an existing capacity
  commitment and excludes Fable 5.2, Opus 5.5, Sonnet 5.5 and Haiku 5.5. `[vendor]`
- Streaming: [production.md](production.md), Streaming. Elapsed-time signal: [unattended.md](unattended.md),
  The loop and its limits. Perceived waits: [product-ux.md](product-ux.md), Showing work in progress.

## Routing, cascades and advisors

- **Route between models only for roles of clearly different difficulty, and only after measuring one model
  across its effort levels.** A pairing has to beat the single model's whole curve of score against spend, and
  in Anthropic's measurements one model at lower effort usually did. `[vendor]`
- **An advisor pays only when the executor consults it; measure the consult rate first.** Opus 5.5 at `high`
  with a Fable 5.1 advisor gained 1.7 points, at the edge of noise, for about 2.1 times the cost. Never
  consulted, the advisor still added 12% to 25% cost per GPQA question, and on a chart-reading benchmark,
  consulted on 1 of 300 tasks, the pairing scored 7 points lower. `[measured]` (Anthropic's runs)
- **Delegating to cheaper subagents won in two cases:** routine work with a long cost tail, and work larger
  than one context window, where Opus 5.5 with Sonnet 5.5 subagents matched one Opus 5.5 session per part for
  about a third less. Haiku 5.5 subagents on coding cut cost 32% and the pass rate about 4 points, no better
  than lowering effort. What else an added agent costs: [architecture.md](architecture.md), What several
  agents cost. `[measured]` (Anthropic's runs)
- **Name a model for every subagent.** One with no model setting runs on the main model at its price; in
  Claude Code even the built-in Explore subagent does. Give small models work whose mistakes are cheap to
  spot (finding files, reading logs, running tests) and keep code edits on the main model. `[vendor]`
- **A cascade gives up the cache,** so switch models only at a natural break ([context.md](context.md), The
  conversation is append-only). `[vendor]`
- **From one study's abstract: learned routers helped when the budget could not cover the strongest model.**
  On self-hosted models a router beat a random split at 4 of 8 such budgets, by up to 5.7 points. `[measured]`
  (abstract only)

## Fine-tuning and self-hosting

The default is neither: call an API. These conditions change it.

| When | Do | Because |
| --- | --- | --- |
| You want to tune a current closed frontier model | Improve the prompt, retrieval or tools instead | OpenAI stops taking new self-serve fine-tuning jobs on 2026-12-15. Claude 3 Haiku, which Bedrock could fine-tune, reached end of life on 2026-09-10 `[vendor]` |
| A narrow task has 50 or more labelled examples | Try LoRA on a small open model, against your best prompt | One study's abstract: on 17 narrow tasks with Qwen3 0.6B to 4B, gains from examples in the prompt levelled off at 25 to 50, and on average LoRA overtook every in-prompt method from about 50 labels; task type can shift this. Data on hand, not volume, mainly decided the cheaper method `[measured]` (abstract only) |
| Data must not leave hardware you control | Self-host, and check the cheaper route first ([data-compliance.md](data-compliance.md), What leaves and what is kept) | A zero-retention API endpoint still runs on the provider's GPUs `[vendor]` |
| Your load keeps a GPU busy above its break-even | Size your own GPUs for the steady base and send peaks to an API | Below break-even, the API is cheaper `[vendor]` |
| Load is light or spiky | Use an API or a serverless open-weight endpoint | An idle GPU still bills by the hour `[measured]` |

- **Open weights trail the closed frontier by about 3 to 6 months.** Epoch measured a 4-month average gap
  over 2026-01 to 2026-05. On 2026-12-03, Kimi K3.1 Pro was 93 days behind (64 at its release) and the best
  US open model, Amazon Ergo, 177 days. `[converged]`
- **Work out the break-even load: GPU rent per hour divided by the API cost of a fully loaded GPU-hour of the
  same tokens.** At 2026-10-08 prices, Qwen3.8 27B on one $0.50-an-hour RTX 3090 broke even at 6% to 12% load,
  and DeepSeek V4.1 Flash needed 76% load on two B200s at the lowest rent found and never broke even on four
  H200s against the cheapest zero-retention endpoint. These are lower bounds: they leave out engineering time
  and spare capacity. `[vendor]` (OpenRouter, which sells API access)
- **Utilisation decides the real price of a self-hosted token.** On the same H100 and model, effective cost
  per output token rose 2.5 to 24 times at 1 to 10 requests a second and 36 times near idle, across about 100
  runs. `[measured]` (one practitioner at GEICO)
- **Serve with vLLM or SGLang.** Hugging Face's TGI is in maintenance mode and recommends them. `[vendor]`

## Traps

- **A refusal is a failed task in cost per task.** On GPQA, Opus 5.5 refused six biology questions per run
  against Sonnet 5.5's one, which tied their scores at 91%. `[measured]` (Anthropic's runs)
- **Haiku 5.5 prices a whole request at 5 times once its prompt passes 100,000 tokens,** output included, and
  cache reads count toward the threshold. Compact before it. `[vendor]`
- **A self-hosting quote of about a cent per million tokens is mostly cached input,** which the APIs also sell
  almost free. Price self-hosting on your real token mix and real load. `[vendor]`
- **OpenAI Flex and Predicted Outputs are not for new work.** Flex is being wound down and is unavailable on
  GPT-6.2 models and later; Predicted Outputs work only on the gpt-4o and gpt-4.1 families. `[vendor]`

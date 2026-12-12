# Evidence for context.md

Sources and scope for each claim in [../context.md](../context.md), in the order the claims appear. Saved
copies are under `~/dev/ai/SKILLS/_research/ai-systems-v2/`. Vendor documentation pages are undated live docs
read on 2026-12-11 unless a date is given.

## The conversation is append-only

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Each vendor caches a byte-exact prefix in a fixed order (Claude: tools, system, messages; Gemini 4: model configuration and built-in tools, tools, system instruction, history); a change invalidates everything after it | converged | Three vendors' docs | Anthropic, "Prompt caching", https://platform.claude.com/docs/en/build-with-claude/prompt-caching; OpenAI, "Keep the prefix unchanged", https://developers.openai.com/api/docs/guides/keep-prefix-unchanged; Google, "Context caching", https://ai.google.dev/gemini-api/docs/caching | sources/A/a_caching.md; sources/A/o_keepprefix.md; sources/A/g_caching.md |
| Editing the system prompt cost about 25 to 50 times the same text as a mid-conversation system message; top-level effort change cost 20 to 40 times a per-message change | measured | Anthropic's test on Fable 5.1, Opus 5.5 and Sonnet 5.5, cached conversation of about 100,000 tokens holding the first reply with thinking; October 2026 (reference 18) | Anthropic, "Optimizing for cost and intelligence", https://platform.claude.com/docs/en/about-claude/models/optimizing-for-cost-and-intelligence | sources/A/a_cost_intel.md |
| A 25-token status line at the front of the system prompt made each request write the whole conversation; at the end of the newest user turn it left the cache read intact | measured | Same Anthropic test; a separate run on Sonnet 5 (2026-08-18, three runs) gave $4.24 against $0.59 a run | Same | sources/A/a_cost_intel.md |
| On models with preserved thinking a thinking block is tied to system, tools and every earlier message; a change can return a 400. Models: Fable 5.2 and 5.1, Mythos 5.2 and 5.1, Opus 5.5, Sonnet 5.5, Haiku 5.5. `prefix_mismatch_behavior` chooses error or drop | vendor | Claude API docs | Anthropic, "Preserved thinking", https://platform.claude.com/docs/en/build-with-claude/preserved-thinking | sources/A/a_preserved_thinking.md |
| Requests that edited system or tools and sent earlier thinking back got the 400 even as the first request after a threshold compaction | measured | Anthropic test on Opus 5.5 and Fable 5.2, 2026-11-09, one conversation of each kind per model, `prefix_mismatch_behavior` set to `"error"`, trigger 50,000 tokens | Anthropic, "Optimizing for cost and intelligence" | sources/A/a_cost_intel.md |
| On newer models OpenAI drops reasoning items that follow a prefix change and reports removals in `input_transformations` | vendor | "Newer frontier models" on the Responses API | OpenAI, "Keep the prefix unchanged" | sources/A/o_keepprefix.md |
| Toggling web search or citations, the speed setting, `tool_choice`, adding or removing images, and thinking or effort settings invalidate the Claude cache at their level and below | vendor | Claude API cache invalidation table | Anthropic, "Prompt caching" | sources/A/a_caching.md |
| OpenAI: `reasoning.effort` "can change model-side reasoning instructions" and "changing that setting can rewrite instructions in the hidden system instructions"; `text.verbosity` "Can change instructions about response detail"; both listed among the settings that affect the cached prefix | vendor | OpenAI Responses API, prompt-caching guide, live 2026-12 | OpenAI, "Prompt caching", https://developers.openai.com/api/docs/guides/prompt-caching | sources/A/o_caching.md |
| Append-style controls: mid-conversation system messages, `tool_addition` and `tool_removal`, `defer_loading`, inline-tools beta (`inline-tools-2026-09-15`), MCP server by `mcp-client-2026-09-15`, per-message effort (beta), turn-scoped system messages (beta, `clear_at`) whose earlier copies stop rendering | vendor | Claude API, as of 2026-12 | Anthropic, "Mid-conversation system messages and tool changes", https://platform.claude.com/docs/en/build-with-claude/mid-conversation-system-messages | sources/A/a_midconv_sys.md |
| OpenAI: append a developer message for new instructions; `configuration_update` for effort or format; `additional_tools` to add tools, `allowed_tools` to restrict | vendor | Responses API | OpenAI, "Keep the prefix unchanged" | sources/A/o_keepprefix.md |
| Gemini 4 puts `thinking_level` first; changing it invalidates 100% of the prefix; changing non-deferred tools invalidates the system instruction and all turns; use deferred tools | vendor | Gemini 4 | Google, "Context caching" | sources/A/g_caching.md |
| A changed tool definition invalidates the whole Claude cache | vendor | Claude API | Anthropic, "Prompt caching" | sources/A/a_caching.md |
| Claude Code order (static system prompt and tools, CLAUDE.md, session context, messages); updates as `<system-reminder>` in the next message; plan mode as tools plus a system message; deferred stubs for MCP tools; no model change mid-session; alerts and incidents on cache hit rate | vendor | Claude Code team, 2026-04-30 | Anthropic, "Lessons from building Claude Code: Prompt caching is everything", 2026-04-30, https://claude.com/blog/lessons-from-building-claude-code-prompt-caching-is-everything | sources/A/a_blog_caching_everything.md |
| The cache belongs to the model that wrote it; the first turn on a new model pays the write price on the whole conversation | vendor | Claude, 2026-11 | Anthropic, "Which Claude model should you build with?", 2026-11-09, https://claude.dev/blog/which-claude-model-should-you-build-with/ | sources/A/a_blog_which_model.md |
| In the Claude Code team's example, 100,000 tokens into an Opus conversation, an easy question costs more on Haiku than on Opus | vendor | Claude Code team's example, no measurement given | Anthropic, "Prompt caching is everything" | sources/A/a_blog_caching_everything.md |
| A model never reads the thinking of a model above it; when it cannot read a block the API drops it and the request succeeds | vendor | Claude API | Anthropic, "Which Claude model should you build with?"; "Preserved thinking" | sources/A/a_blog_which_model.md; sources/A/a_preserved_thinking.md |
| Switch through a subagent or open the new conversation with a short summary | vendor | Claude | Anthropic, "Prompt caching is everything"; "Which Claude model should you build with?" | sources/A/a_blog_caching_everything.md; sources/A/a_blog_which_model.md |

## What a cache hit and a miss cost

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Claude: write 1.25x (5 minutes), 2x (1 hour); read 0.1x most models, 0.05x Opus 5.5 and Sonnet 5.5, 0.025x Fable 5.2 and 5.1; break-even after one read (5 minutes) or two (1 hour) | vendor | List prices, read 2026-12-11 | Anthropic, "Pricing", https://platform.claude.com/docs/en/about-claude/pricing | sources/A/a_pricing.md |
| Claude minimum cacheable prompt 512 tokens on current models | vendor | Fable 5.2, Mythos 5.2, Fable 5.1, Mythos 5.1, Opus 5.5, Opus 5, Sonnet 5.5, Fable 5, Mythos 5, Haiku 5.5 | Anthropic, "Prompt caching" | sources/A/a_caching.md |
| OpenAI: write 1.25x (30 minutes), 2.5x (12 hours); read 0.1x, 0.05x on GPT-6.3 Astra, GPT-6.2 Astra and Sol, GPT-6.1 Sol and Terra; minimum 1,024 tokens | vendor | GPT-5.6 and later | OpenAI, "Prompt caching", https://developers.openai.com/api/docs/guides/prompt-caching | sources/A/o_caching.md |
| Gemini: no write surcharge today; 1.25x writes on Gemini 4 from 2027-01-12; reads 95% off on Gemini 4, 90% off on Gemini 3.6 and 3.8 Flash; minimum 4,096 tokens | vendor | Gemini API | Google, "Context caching" | sources/A/g_caching.md |
| A 5-minute write costs 50 times a read on Fable 5.2, 25 on Opus 5.5 and Sonnet 5.5, 12.5 on Haiku 5.5 | vendor | Anthropic's arithmetic at list prices (stated in the source) | Anthropic, "Optimizing for cost and intelligence" | sources/A/a_cost_intel.md |
| Without caching: 3.3x (SWE-bench Pro, Opus 5.5), 3.1x (SWE-bench Pro, Sonnet 5.5), 1.7x (Managed Agents task set, short sessions, Haiku 5.5), 7.3x (small bug-triage agent, Sonnet 5.5) | measured | Anthropic re-priced recorded token counts of its own runs, each model at default effort; vendor measuring its own product | Same | sources/A/a_cost_intel.md |
| Caching cut API cost 41% to 80% and time to first token 13% to 31% across OpenAI, Anthropic and Google | measured | Over 500 sessions on DeepResearch Bench with 10,000-token system prompts; abstract only | "Don't Break the Cache", arXiv 2601.06007, v1 2026-01-09, v2 2026-01-31, https://arxiv.org/abs/2601.06007 | sources/H/arxiv-2601.06007-cache.md |
| Median cache-read share 84.2% of input; top tenth 94% or more; below about 80%, look for a breaker | measured | First-party Claude API usage, 14 days ending 2026-08-23, 303,003 organization-days across 106,487 organizations counted as agent loops; top decile 94.2% to 95.9% by use case; Anthropic's own data | Anthropic, "Optimizing for cost and intelligence" (reference 17) | sources/A/a_cost_intel.md |
| Below the minimum size Claude caches nothing and returns no error | vendor | Claude API | Anthropic, "Prompt caching" | sources/A/a_caching.md |
| Most prompt-caching mis-integrations fail silently | measured | 120 caching pull requests in 10 open-source agent systems; abstract only | "Silent and Costly: Characterizing and Detecting Prompt-Caching Mis-Integration in LLM Agents", arXiv 2610.34817, 2026-10-26, https://arxiv.org/abs/2610.34817 | sources/H/arxiv-2610.34817-cache-misintegration.md |
| Cache diagnostics compare a request with an earlier response and report where the prefix diverged | converged | Claude and OpenAI APIs | Anthropic, "Cache diagnostics", https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics; OpenAI, "Keep the prefix unchanged" | sources/A/a_cache_diag.md; sources/A/o_keepprefix.md |
| Cache reads do not count toward input tokens per minute; 2,000,000 ITPM at 80% hit rate is 10,000,000 effective | vendor | Claude API default rate limits | Anthropic, "Rate limits", https://platform.claude.com/docs/en/api/rate-limits | sources/H/anthropic-ratelimits.md |

## Cache settings by vendor

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Up to 4 breakpoints; lookback of 20 blocks; consecutive tool_use or tool_result blocks count as one position; a turn adding 20 or more blocks needs a second breakpoint; automatic caching uses one of the 4 slots | vendor | Claude API | Anthropic, "Prompt caching" | sources/A/a_caching.md |
| Writes occur only at breakpoints; a breakpoint on a changing block never reads | vendor | Claude API | Same | sources/A/a_caching.md |
| TTL 5 minutes, measured from the start of the request | vendor | Claude API | Same | sources/A/a_caching.md |
| Turns seconds apart: the 5-minute default cost about 19% less than 1 hour | measured | Sonnet 5.5 (15% to 18% on Opus 5.5); Anthropic's bug-triage agent, three runs (reference 16) | Anthropic, "Optimizing for cost and intelligence" | sources/A/a_cost_intel.md |
| Use the 1-hour TTL at about 1 gap in 20 between 5 minutes and an hour; at 1 in 10 the 5-minute default cost 54% more; at 1 in 20 about the same | measured | Sonnet 5.5, same agent; 54% is the mean, 36% to 73% across three runs | Same | sources/A/a_cost_intel.md |
| With only 1 or 2 gaps in 20, keep-alive requests cost 8% to 16% less than the 1-hour TTL | measured | 8% to 13% on Opus 5.5, 8% to 16% on Sonnet 5.5, default effort | Same | sources/A/a_cost_intel.md |
| Keep-alive: replay the last request with `max_tokens: 0` within 4 minutes of its start and every 4 minutes after | vendor | Refreshed the cache on Fable 5.1, Opus 5.5, Sonnet 5.5 and Haiku 5.5 | Same | sources/A/a_cost_intel.md |
| Gaps over an hour common: keep the 5-minute default | vendor | About 60% or more of pauses over 5 minutes also run past an hour | Same | sources/A/a_cost_intel.md |
| Accuracy stayed within run-to-run noise at every TTL setting | measured | Same agent | Same | sources/A/a_cost_intel.md |
| Moving to the 1-hour TTL mid-conversation rewrote the whole prompt once: $0.80 at 100,000 tokens, against $0.02 for a cache-reading turn | measured | Opus 5.5, Anthropic test (reference 16) | Same | sources/A/a_cost_intel.md |
| A `max_tokens: 0` request is rejected with `thinking.type: "enabled"`, structured outputs or a forced tool choice (buy the 1-hour duration there), and when it carries the top-level `compaction` parameter | vendor | Claude API | Same | sources/A/a_cost_intel.md |
| Caches isolated per workspace on the Claude API, Claude Platform on AWS and Microsoft Foundry; by organization only on Bedrock and Google Cloud (Google managed) | vendor | Claude platforms, as of 2026-12-11 | Anthropic, "Prompt caching" | sources/A/a_caching.md; sources/G/a-anthropic-prompt-caching.md |
| OpenAI GPT-5.6 and later: `prompt_cache_options` sets mode (explicit or implicit) and TTL; prewarm writes the cache without output; before GPT-5.6 a stable `prompt_cache_key` helps routing | vendor | Responses API | OpenAI, "Prompt caching" | sources/A/o_caching.md |
| Traffic above 15 requests a minute can overflow to machines without the entry (the source gives no per-prefix scope); caches not shared across organizations or regional processing boundaries | vendor | OpenAI | Same | sources/A/o_caching.md |
| Realtime API: "The entire conversation is sent to the model for each Response", so later turns cost more; changing instructions or tool definitions mid-session reduces the cache rate for later turns; truncation on every turn keeps the cache rate very low; `retention_ratio` below 1.0 drops extra items to extend headroom | vendor | OpenAI Realtime API, voice-agent sessions, live 2026-12 | OpenAI, "Realtime API costs", https://developers.openai.com/api/docs/guides/voice-latency-cost | sources/I/openai-voice-latency-cost.md |
| Gemini 4: implicit caching only, best-effort TTL up to 24 hours; priming or keep-alive requests do not guarantee a hit; from 2027-01-12 a default minimum 5-minute TTL for the read discount; cache writes can be opted out of | vendor | Gemini API | Google, "Context caching" | sources/A/g_caching.md |

## What goes in the window

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| 18 models, 194,480 calls; on 306 LongMemEval prompts every model tested did better with focused prompts (about 300 tokens) than full ones (about 113,000); Claude models (the 2025 family, Opus 4 and Sonnet 4 most of all) showed the largest gap, largely from abstentions | measured | Independent study, 2025-07; models of mid-2025; not every model ran in every experiment | Chroma, "Context Rot: How Increasing Input Tokens Impacts LLM Performance", 2025-07, https://www.trychroma.com/research/context-rot | sources/A/x_chroma_rot.md |
| With perfect retrieval, performance fell 13.9% to 85% as input length grew | measured | 5 models; math, question answering, coding; abstract only | "Context Length Alone Hurts LLM Performance Despite Perfect Retrieval", arXiv 2510.05381, 2025-10-06 | sources/A/p_2510.05381.md |
| Monitors missed dangerous actions 2 to 30 times more often after 800,000 tokens of benign activity | measured | Opus 4.6, GPT 5.4, Gemini 3.1 as classifiers; abstract only | "Classifier Context Rot", arXiv 2605.12366, 2026-05-12 | sources/A/p_2605.12366.md |
| Pasted 1,862-row CSV (about 91,000 tokens): 7 of 25 correct; uploaded with code execution: 25 of 25 at about a twelfth of the cost; Opus 5 the same pattern | measured | Sonnet 5, 25 aggregate questions, no prompt caching in either arm, thinking disabled, three runs (6, 7 and 7 correct in the pasted arm, mean 6.67), 2026-08-19; Anthropic test (reference 15) | Anthropic, "Optimizing for cost and intelligence" | sources/A/a_cost_intel.md |
| Tool responses 67.6% of tokens, tool definitions 10.7%, system prompt 3.4% | vendor | Braintrust's figure for "a typical agent conversation", 2025-08-07; sample not stated | Braintrust, "The canonical agent architecture: A while loop with tools", 2025-08-07, https://www.braintrust.dev/blog/agent-while-loop | sources/C/braintrust-canonical.md |

## Compaction and clearing

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Claude: compaction on demand (recommended wherever available) and at a token threshold, both beta | vendor | Claude API | Anthropic, "Compaction overview", https://platform.claude.com/docs/en/build-with-claude/compaction | sources/A/a_compaction.md |
| OpenAI: `context_management` with `compact_threshold`; the compaction item keeps `additional_tools` and `configuration_update`; reasoning after OpenAI compaction is retained despite the prefix change | vendor | Responses API | OpenAI, "Compaction", https://developers.openai.com/api/docs/guides/compaction; "Keep the prefix unchanged" | sources/A/o_compaction.md; sources/A/o_keepprefix.md |
| Claude Code compacts with the parent's system prompt, tools and messages plus the compaction prompt as a new user message, so the summary reuses the cache; keep a compaction buffer | vendor | Claude Code team, 2026-04-30 | Anthropic, "Prompt caching is everything" | sources/A/a_blog_caching_everything.md |
| Changes made on the request that triggered compaction cost nearly as much as mid-session; on the first request after, least; on prefix-check models send them in messages | measured | Anthropic's triage agent on Sonnet 5 (no prefix check), five sessions per arm on 2026-08-24 and six on 2026-08-25, accuracy within noise ($0.95 mid-session, $0.92 on the triggering request, $0.75 on the first request after) | Anthropic, "Optimizing for cost and intelligence" | sources/A/a_cost_intel.md |
| A 90,000-token trigger cost about 70% less per request than the 150,000-token default; repriced at one price tier the saving would have been 12% | measured | Haiku 5.5, 2026-10-21, three sessions per setting of 45 requests with filler text; derived (see below); Haiku 5.5 prices rise above 100,000 prompt tokens | Same (reference 18); Anthropic, "Pricing" | sources/A/a_cost_intel.md; sources/A/a_pricing.md |
| Tool-result clearing invalidates cached prefixes and each clear costs a cache write; clear in a few large batches (`clear_at_least`) | vendor | Claude API | Anthropic, "Context editing", https://platform.claude.com/docs/en/build-with-claude/context-editing; "Optimizing for cost and intelligence" | sources/A/a_ctxedit.md; sources/A/a_cost_intel.md |
| Context editing +73% (20-issue run) and +4% (long run); compaction −7% and −32%; prune −39% on the long run | measured | Sonnet 5, 2026-08-19, three runs per setting (reference 28) | Anthropic, "Optimizing for cost and intelligence" | sources/A/a_cost_intel.md |
| Observation masking halved cost against the raw agent and matched (sometimes slightly exceeded) the solve rate of LLM summarization | measured | SWE-agent on SWE-bench Verified, five model configurations; abstract only; the abstract does not give masking's cost against summarization | "The Complexity Trap", arXiv 2508.21433, 2025-08-29 | sources/A/p_2508.21433.md |
| Server-side context management never invalidates thinking; client-side edits to earlier turns can invalidate later thinking blocks | vendor | Claude models with preserved thinking | Anthropic, "Context editing" | sources/A/a_ctxedit.md |
| The prune ran on a model without the prefix check | vendor | Sonnet 5 is not in the preserved-thinking list | Anthropic, "Optimizing for cost and intelligence"; "Preserved thinking" | sources/A/a_cost_intel.md; sources/A/a_preserved_thinking.md |
| Shorten tool outputs before first sending them; truncating past items changes the prefix | vendor | OpenAI Responses API | OpenAI, "Keep the prefix unchanged" | sources/A/o_keepprefix.md |
| LLM summaries retain at most 16.0% of recurring details against 79.1% for mechanical extraction | measured | Compact-Bench, 14 summarizer backbones, coding agents (35 SWE-bench repairs, 146 sessions, 106 production chains); abstract only; the headline is labelled in the reference file as resting on this abstract | "Compact-Bench: Measuring What Context Compaction Costs Long-Horizon Coding Agents", arXiv 2610.31710, 2026-10 | sources/D/Dpaper_compactbench.md |
| Keep the prompt prefix stable and the context append-only for cache hits. Compress only in ways that can be undone, keeping a path or URL to the full content | vendor | One product; cached input was 10 times cheaper on the model used in 2025 | Manus, "Context Engineering for AI Agents", 2025-07-18, https://manus.im/blog/Context-Engineering-for-AI-Agents-Lessons-from-Building-Manus | checked 2026-12-01 |

## Traps

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Gemini: reordered JSON keys break the cache from the first differing key; Claude Code broke its cache by shuffling tool order | vendor | Gemini 4; Claude Code | Google, "Context caching"; Anthropic, "Prompt caching is everything" | sources/A/g_caching.md; sources/A/a_blog_caching_everything.md |
| A 4-minute stream leaves about 1 minute of the 5-minute cache | vendor | Claude API | Anthropic, "Prompt caching" | sources/A/a_caching.md |
| "On Opus 5.5 with an API key or a Claude subscription, changing effort keeps the cache"; "On Amazon Bedrock, Google Cloud's Agent Platform or a Claude apps gateway, a change of effort still clears the cached conversation, and the next request pays the cache-write price on all of it" | vendor | Claude Code `/effort` on Opus 5.5, 2026-09-25 | Anthropic, "What a task costs on Opus 5.5", https://claude.dev/blog/what-a-task-costs-on-opus-5-5/ | sources/A/a_blog_task_cost.md |
| From GPT-6.2, top-level `instructions` are appended after `input` and billed at the uncached rate on every request; reusable instructions go in the first developer message | vendor | OpenAI Responses API | OpenAI, "Prompt caching"; "GPT-6.2 Astra guide", https://developers.openai.com/api/docs/guides/latest-model/gpt-6.2-astra | sources/A/o_caching.md; sources/A/o_gpt62.md |

## Unmeasured defaults

None.

## Derived numbers

- Compaction trigger, Haiku 5.5: per request from the first through the last compaction, $0.00605 at the
  150,000 default and $0.00181 at 90,000. 1 − 0.00181 / 0.00605 = 0.70, so about 70% less. The 12% at one price
  tier is the source's own figure.

## Left out

- Worked cost example (2.8M input tokens, $11.20 uncached against $1.62 and $0.99): models-cost.md material,
  and not in context.md's spec.
- Cache read at 150,000 tokens costs about $0.03 a turn on Opus 5.5 against $0.004 at 20,000: model prices
  belong to models-cost.md; delegation of verbose reading belongs to architecture.md.
- Long-horizon agents abandon search before the window fills (arXiv 2606.29718): not in the spec; narrow.
- Recursive Language Models and LCM beat compaction in papers: one is vendor-authored, both narrow; not in the
  spec.
- Compaction continuity study (arXiv 2611.38421, 35 runs per arm): abstract only, and the reader's action (keep
  plans in files) is already supported; dropped for size.
- Message threads (Claude beta) lower time to first token, not cost: narrow, product-specific.
- OpenAI break-even formula for padding a prefix to the 1,024-token minimum: narrow.
- OpenAI's discounted `2h` and `8h` background windows write caches that standard requests cannot reuse
  (sources/H/openai-background.md): cut for size.
- Gemini 4 recomputes a trailing 2,050-token window at full price: cut for size.
- Gemini 4 may move evicted entries to SSD for up to 12 hours: cut for size.
- Keep at least one non-deferred tool in Claude's `tools`, or the request returns 400: cut for size.
- Context awareness and task budgets: instructions.md and unattended.md own budgets and countdowns.
- Memory tool: memory.md.
- Effort settings and `max_tokens`: models-cost.md.
- Gemini 4 shares its 1M window between input, thinking and output: models-cost.md.
- Batch API with the 1-hour cache: models-cost.md.
- "14 days" against "a day of real traffic": research 08 said one day; the source's reference 17 gives 14 days
  of organization-days, used here.

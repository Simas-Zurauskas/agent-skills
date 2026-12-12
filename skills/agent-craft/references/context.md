# Context: the cache and the window

How to keep a conversation cacheable and its window small. Read it when a long run costs too much or gets
worse as it grows, when setting up or debugging prompt caching, or when deciding when to compact or clear.

Contents: the conversation is append-only, what a cache hit and a miss cost, cache settings by vendor, what
goes in the window, compaction and clearing, traps.

## The conversation is append-only

Every vendor caches a byte-exact prefix of the request in a fixed order: tools, then system prompt, then
messages on Claude; model settings, tools, system instruction, then history on Gemini 4. A change anywhere
invalidates everything after it. `[converged]`

- **What the model has already read does not change.** Stable text first, changing text last, nothing earlier
  edited, new facts appended. In Anthropic's test on a cached conversation of about 100,000 tokens (Fable 5.1,
  Opus 5.5 and Sonnet 5.5, 2026-10), editing the system prompt cost about 25 to 50 times what the same text
  cost as a mid-conversation system message, and changing effort at the top level 20 to 40 times a
  per-message change. `[measured]`
- **Per-request data goes at the end of the newest user turn**, and earlier turns are resent with their old
  values in them. A 25-token status line at the front of the system prompt made every request write the whole
  conversation to the cache; at the end of the newest user turn it left the cache read intact. `[measured]`
- **On current models an edit is an error, not only a miss.** On Claude models with preserved thinking (Fable
  5.2 and 5.1, Opus 5.5, Sonnet 5.5 and Haiku 5.5 as of 2026-12), a thinking block is tied to everything
  before it, so an edited system prompt, tool list or earlier message can return a 400. In Anthropic's test on
  Opus 5.5 and Fable 5.2 (one conversation each, 2026-11-09) it did so even on the first request after a
  threshold compaction. `[measured]` On newer models OpenAI's Responses API drops the reasoning that follows a
  prefix change instead, with no error, and lists what it dropped in `input_transformations`. `[vendor]`
- **More than text sits in the prefix.** On Claude, toggling web search or citations, the speed setting,
  `tool_choice`, adding or removing an image, and the thinking or effort settings each break the cache. On
  OpenAI's Responses API, top-level `reasoning.effort` and `text.verbosity` can change model-side instructions,
  so a change mid-conversation can break the cached prefix. `[vendor]`

Ways to change things without editing, as of 2026-12:

| When | Do | Because |
| --- | --- | --- |
| Instructions change mid-run | Append a system message (Claude) or a new developer message (OpenAI) | The original stays byte-identical |
| Effort or output format changes | Per-message effort (Claude, beta); a `configuration_update` item (OpenAI); one `thinking_level` per session (Gemini) | Top-level settings are in the prefix; Gemini 4 puts `thinking_level` first, so a change invalidates everything |
| A tool is needed later | Declare known tools at the start with `defer_loading` and surface them with a `tool_addition` block; define unknown ones by value (inline-tools beta) or add an MCP server (mcp-client beta). OpenAI: `additional_tools`, and `allowed_tools` to restrict a turn | A changed tool definition invalidates the whole cache on Claude, and the system instruction and every turn on Gemini |
| The model must see a reminder each turn | Append it after the tool results; on Claude a turn-scoped system message (beta) stops old copies rendering | Earlier copies stay where they were sent |
| A mode limits what the agent may do | Keep every tool and make the mode itself a tool plus a system message | Swapping the tool set breaks the cache |

- **Claude Code as a worked example.** Static system prompt and tools, CLAUDE.md, session context, messages.
  Updates go in a `<system-reminder>` in the next message; plan mode is a tool, MCP tools stay as deferred
  stubs, and the model never changes mid-session. A drop in cache hit rate is an incident. `[vendor]`
- **Switching model mid-conversation buys the cache again.** The cache belongs to the model that wrote it, so
  the first turn on a new model pays the write price on the whole conversation. In the Claude Code team's
  example, 100,000 tokens into an Opus conversation, an easy question costs more on Haiku than on Opus, which
  already holds the cache. A model never reads a larger tier's thinking, so a move down loses the earlier
  reasoning without an error. Switch at a break, through a subagent or a fresh conversation that opens with a
  short written summary. `[vendor]`

## What a cache hit and a miss cost

Cache prices as of 2026-12, as multiples of the base input price:

| | Write | Read | Minimum prefix |
| --- | --- | --- | --- |
| Claude | 1.25x for 5 minutes, 2x for 1 hour | 0.1x on most models; 0.05x Opus 5.5 and Sonnet 5.5; 0.025x Fable 5.2 and 5.1 | 512 tokens on current models |
| OpenAI, GPT-5.6 and later | 1.25x for 30 minutes, 2.5x for 12 hours | 0.1x on most; 0.05x GPT-6.3 Astra, GPT-6.2 Astra and Sol, GPT-6.1 Sol and Terra | 1,024 tokens |
| Gemini | Free; 1.25x on Gemini 4 from 2027-01-12 | 0.05x Gemini 4; 0.1x Gemini 3.6 and 3.8 Flash | 4,096 tokens |

- **A miss costs 12.5 to 50 times a hit.** At Claude list prices a 5-minute write is 50 times a read on Fable
  5.2, 25 times on Opus 5.5 and Sonnet 5.5, and 12.5 times on Haiku 5.5. A Claude write pays for itself after
  one read (5 minutes) or two (1 hour). `[vendor]`
- **Fix caching before any other cost lever.** Anthropic priced its own agent runs without the cache discount,
  each model at its default effort: 3.3 times the cost on SWE-bench Pro with Opus 5.5, 3.1 with Sonnet 5.5,
  1.7 on a short-session Managed Agents task set with Haiku 5.5, and 7.3 on a small bug-triage agent with
  Sonnet 5.5. `[measured]` An independent study of more than 500 agent sessions on DeepResearch Bench, on three
  vendors, found 41% to 80% lower cost (abstract only). `[measured]`
- **A healthy agent loop reads over 80% of its input from cache.** On Anthropic's own count of Claude API agent
  traffic (303,003 organization-days, 14 days to 2026-08-23), the median read 84.2% from cache and the top
  tenth 94% or more. Below about 80%, look for a breaker (Traps). `[measured]`
- **Read the cache counters on every response, because cache bugs are silent.** Below the minimum size Claude
  caches nothing and returns no error. Most of 120 caching mis-integrations in 10 open-source agent systems
  failed with no visible error (abstract only). Log the cache-read count, alert on a drop, and use the cache
  diagnostics of Claude or OpenAI, which name where the prefix diverged from an earlier request. `[converged]`
- **Cache reads do not count toward Claude's input rate limit.** At 2,000,000 input tokens a minute and an 80%
  hit rate, about 10,000,000 a minute go through. `[vendor]`

## Cache settings by vendor

### Claude

- **Up to 4 breakpoints, each looking back at most 20 blocks** for an earlier write. A run of parallel tool
  calls or results counts as one block. A turn that adds 20 or more blocks needs a second breakpoint, or the
  next request misses. Automatic caching takes one of the 4 slots. `[vendor]`
- **The breakpoint goes on the last block that is identical across requests.** Writes happen only at
  breakpoints, so a breakpoint on a block holding a timestamp writes every time and never reads. `[vendor]`

The default TTL is 5 minutes from the start of the request. `[vendor]` Choosing the TTL, as measured by
Anthropic on its bug-triage agent with pauses inserted, accuracy unchanged `[measured]`:

| When | Do | Because |
| --- | --- | --- |
| Turns arrive seconds apart | 5-minute default | About 19% cheaper than 1 hour on Sonnet 5.5 |
| About 1 gap in 20 or more falls between 5 minutes and an hour, and few run over an hour | 1-hour TTL | At 1 gap in 10 the 5-minute default cost 54% more on Sonnet 5.5; at 1 in 20 about the same |
| Only 1 or 2 gaps in 20, none over about half an hour, on Opus 5.5 or Sonnet 5.5 | Keep the 5-minute cache warm: resend the last request unchanged with `max_tokens: 0` within 4 minutes of its start, and every 4 minutes after | 8% to 16% cheaper than the 1-hour TTL |
| Gaps over an hour are common | 5-minute default | Both TTLs expire; the 1-hour one then rewrites at the higher price |

- **Choose the TTL when the conversation starts.** Moving to 1 hour midway rewrote the whole prompt once: $0.80
  at 100,000 tokens on Opus 5.5, against $0.02 for a turn that read the cache. `[measured]`
- **A keep-alive request is rejected** with thinking set to `enabled`, structured outputs or a forced tool (buy
  the 1-hour TTL there), and when it carries the top-level `compaction` parameter. `[vendor]`
- **Each workspace builds its own cache** on the Claude API, Claude Platform on AWS and Microsoft Foundry; on
  Bedrock and Google Cloud, caches are shared within the organization. `[vendor]`

### OpenAI

- **GPT-5.6 and later** set the TTL and explicit or implicit breakpoints per request, and a prewarm request
  writes the cache without output. Before GPT-5.6, a stable `prompt_cache_key` routes related requests.
  `[vendor]`
- **Caches live on single machines.** Above about 15 requests a minute, traffic can overflow to machines
  without the entry. No cache crosses an organization or a processing region. `[vendor]`
- **The Realtime API resends the whole conversation for each response,** so later turns cost more. Changing
  instructions or tools mid-session lowers the cache rate for every later turn, and truncation on every turn
  keeps it very low; a `retention_ratio` below 1 drops extra items so truncation comes less often. `[vendor]`

### Gemini 4

- **Implicit caching only,** best effort for up to 24 hours. Priming and keep-alive requests do not guarantee a
  hit. From 2027-01-12 a paid write holds for at least 5 minutes, and writes can be switched off. `[vendor]`

## What goes in the window

- **Only what the task needs.** Chroma tested 18 models over 194,480 calls (2025-07). On 306 LongMemEval
  questions every model tested did better with a focused prompt of about 300 tokens than with the full one
  of about 113,000; the Claude models of 2025 showed the largest gap, mostly from declining to answer.
  `[measured]` With perfect retrieval, length alone lowered scores by 13.9% to 85% across 5 models (abstract
  only), and Opus 4.6, GPT 5.4 and Gemini 3.1 as safety monitors missed dangerous actions 2 to 30 times more
  often after 800,000 tokens of benign activity (abstract only). `[measured]`
- **Data the model computes over goes in a file, not the prompt.** A 1,862-row CSV pasted in (about 91,000
  tokens): Sonnet 5 answered 7 of 25 aggregate questions. Uploaded and queried with code execution: 25 of 25,
  at about a twelfth of the cost; Opus 5 showed the same, in Anthropic's test (2026-08-19, three runs, thinking
  off, no caching). `[measured]`
- **Tool output is most of the window.** In Braintrust's figure for a typical agent conversation (2025-08,
  sample not stated), tool responses were 67.6% of tokens, tool definitions 10.7% and the system prompt 3.4%.
  `[vendor]` Bound results at the tool ([tools.md](tools.md), Result size).

## Compaction and clearing

- **Use the vendor's compaction before writing your own.** Claude has compaction on demand, which Anthropic
  recommends wherever it is available, and compaction at a token threshold (both beta). OpenAI has
  `context_management` with `compact_threshold`; its compaction item keeps `configuration_update` and
  `additional_tools` items, and the reasoning after it is kept despite the changed prefix. `[converged]`
- **A summary call shares the parent's prefix.** Claude Code compacts with the same system prompt, tools and
  messages and appends the compaction prompt as a new user message, so the summary reads the cache. A separate
  "summarize this" call with its own system prompt pays for the whole conversation. Leave room in the window
  for the prompt and the summary. `[vendor]`
- **Make cache-breaking changes on the first request after a compaction,** not on the one that triggers it,
  which cost nearly as much as a change mid-session in Anthropic's measurement on an earlier model (Sonnet 5,
  2026-08, five or six sessions per arm). On a model with a prefix check, send them as messages even then.
  `[measured]`
- **Set the trigger below any long-context price step.** On Haiku 5.5 (Anthropic, 2026-10-21, three 45-request
  sessions of filler text per setting), a 90,000-token trigger cost about 70% less per request than the
  150,000-token default (derived). Most of that came from the default letting prompts pass 100,000 tokens,
  where Haiku 5.5's prices rise; priced at one price, the saving would have been 12%. `[measured]`
- **Measure clearing before relying on it.** Clearing old tool results invalidates the cache, and each clear
  pays a write, so clear in a few large batches. On Anthropic's triage job (Sonnet 5, 2026-08-19, three runs
  per setting), context editing cost 73% more on a 20-issue run and 4% more on a long one; compaction cut 7%
  and 32%; a function that shortened old search results cut 39% on the long run. `[measured]` Masking old tool
  output halved cost against keeping it all and matched the solve rate of LLM summaries (SWE-agent on
  SWE-bench Verified, five model configurations; abstract only). `[measured]`
- **Never edit old turns in client code on a model with a prefix check.** Server-side clearing keeps thinking
  valid; a client-side edit to an earlier turn can invalidate every later thinking block. The shortening
  function above ran on a model without the check. On OpenAI, shorten a tool output before first sending it,
  never afterwards. `[vendor]`
- **Plans and decisions live in files, not only in the conversation.** This rests on one paper's abstract: on
  coding-agent tasks, LLM summaries kept at most 16.0% of recurring details, against 79.1% for mechanical
  extraction, across 14 summarizer models. `[measured]` See [unattended.md](unattended.md), State that survives.
- **Compress only in ways that can be undone.** Keep the path or URL of what was dropped, so the agent can read
  it again. `[vendor]`

## Traps

- **Unstable order breaks the cache silently:** tools or JSON keys listed in a different order between requests.
  Claude Code has broken its own cache with a shuffled tool list. `[vendor]`
- **Changing effort in Claude Code keeps the cache only on the direct routes.** On Opus 5.5 with an API key or a
  Claude subscription it keeps it; on Amazon Bedrock, Google Cloud's Agent Platform or a Claude apps gateway it
  clears the cached conversation, and the next request writes all of it. Change effort there at a break.
  `[vendor]`
- **A response that streams for 4 minutes** leaves about 1 minute of a 5-minute cache, because the TTL runs
  from the start of the request. `[vendor]`
- **OpenAI's top-level `instructions` field is billed uncached on every request** from GPT-6.2 on
  ([instructions.md](instructions.md), Where an instruction goes). `[vendor]`

# Memory

What an agent keeps between sessions: whether it needs a memory system at all, what shape to give it, how to keep
it correct, and how it becomes a way in for an attacker.

Contents: do you need a memory system?, shapes, writing, consolidating, forgetting, memory as a way in, traps.

## Do you need a memory system?

Usually not yet. On the published memory benchmarks, the history in the context window or simple search often
matched or beat dedicated memory products. `[converged]` (four teams, two of them memory vendors) The AMA-Bench
authors note that memory systems often beat long context on chat-style benchmarks and fall short on agent
trajectories. `[measured]`

MemoryAgentBench (Hu et al., first posted 2025-07, v4 2026-08). Memory and retrieval agents ran on a GPT-4o-mini
backbone; the long-context rows keep as much recent history as the window holds and drop the oldest. `[measured]`

| System | Accurate retrieval | Overall |
| --- | --- | --- |
| GPT-5-mini, history in a 400K window | 74.4 | 60.6 |
| HippoRAG-v2 | 65.1 | 41.6 |
| BM25 | 60.5 | 41.5 |
| text-embedding-3-large | 54.6 | 38.0 |
| GPT-4o-mini, history in a 128K window | 49.2 | 42.2 |
| Zep | 37.5 | 24.0 |
| MemGPT | 34.3 | 28.3 |
| Mem0 | 32.6 | 21.1 |

- **Files and the context window first; a memory store only for a measured failure they cannot fix.** Long
  context also won test-time learning and long-range understanding on that benchmark. On AMA-Bench, built from
  agent trajectories rather than chat, many memory systems fell short of the long-context baseline, and the
  authors blame lossy compression and similarity-based retrieval (2026-02). `[measured]` An agent with file tools
  (grep and a semantic search over the file) scored 74.0% on LoCoMo with GPT-4o mini, against 68.5% reported for
  Mem0's graph variant; Letta measured this and sells a competing system. `[measured]`
- **For continuity, keep a state document; do not retrieve past turns.** A profile or index loaded every
  session holds current preferences and overrides. Retrieval over past turns is brittle to phrasing and misses
  overrides. `[vendor]` (OpenAI Agents SDK cookbook, written for a travel-concierge agent)
- **Test any memory product against a whole-context and a BM25 baseline on your own data.** Vendor numbers
  contradict each other and the favourite benchmark is defective (Traps). `[measured]`
- **The case for a store is history that outgrows the window; this rests on one abstract.** On BEAM
  (conversations up to 10M tokens), models with 1M-token windows still struggled as dialogues lengthened, and the
  authors' own memory framework gained 3.5% to 12.69% over the strongest baselines. `[measured]` Why a long
  window degrades, and when to compact, is in [context.md](context.md), Compaction and clearing.

## Shapes

- **A small index on top, detail in files read on need.** The always-loaded part stays short because injected
  memory costs tokens on every session and an incorrect note can be carried into each one. Claude Code's auto
  memory loads only the first 200 lines or 25 KB of `MEMORY.md`. `[vendor]` (Anthropic, 2026-11)
- **Three kinds, three homes.** Semantic memory is facts, kept as one profile document that is updated or as a
  growing collection that must be reconciled. Episodic memory is past interactions kept as examples. Procedural
  memory is rules, written into the prompt. A profile suits current state and is easy to show the user for
  editing; a collection suits unbounded knowledge searched at run time. `[vendor]` (LangMem docs)
- **Memory is advisory; the user's latest word wins.** Precedence: the latest instruction in the conversation,
  then session overrides, then stored notes. When a note conflicts with the request, ask one question. `[vendor]`
  (OpenAI Agents SDK cookbook)
- **A wiki built from many sources helps on questions that span documents.** On the cross-document questions
  of a 24-question merger set, Claude scored 87% with a wiki it had built against 73% with search alone. On a
  corpus of about 350,000 files, search plus a wiki built by Opus 5 agents reached 61% against 53% for search
  alone (25 questions). Where a text search in one document finds the answer, the wiki gave no clear gain, and
  one wiki grew larger than its documents. `[vendor]` (Anthropic on its own models, 2026-11)
- **The Claude memory tool runs on your side.** Claude only requests view, create and edit operations; your
  handler maps `/memories` onto storage you choose, such as one directory per user. The handler must
  canonicalise each path and reject anything outside `/memories`, including `../` and URL-encoded `%2e%2e%2f`.
  `view` truncates text files over 16,000 characters. Cap file sizes, expire files not read for a long time, and
  strip sensitive data in code: Claude usually refuses to store it, which is not a guarantee. `[vendor]`

A progress log and checklist that let the next session resume a long task are run state, in
[unattended.md](unattended.md), State that survives.

## Writing, consolidating, forgetting

- **Say what the memory is for** and let a capable model decide what to write. A fixed rule ("record only
  failures") removed much of the gain memory gave Opus 5 and Opus 4.7. `[vendor]` Older models need the
  steering: prompting Sonnet 4.6 to read its memory before answering and to test its theories nearly doubled its
  score, while Sonnet 5 read its memory unprompted 9 times in 10. `[vendor]` (Anthropic, CL-Bench, 2026-11)
- **Store what cannot be seen again:** corrections, preferences, decisions with their dates, a rule together
  with how it was verified. Not what the environment shows every turn. In one game run each, Sonnet 3.7 recorded
  everything in 413 files across 225 folders and earned one badge; Fable 5 wrote nine files plus one top-level
  file and earned four. `[vendor]`
- **Generalise.** Agents add single cases and do not turn them into a rule: one email assistant listed each
  vendor to ignore instead of "ignore cold outreach". `[vendor]` (LangChain Agent Builder, 2026-01)
- **One writer per memory page.** Several agents writing one shared table overwrote each other's work, and a
  brief built from it held 41 of 57 facts (72%). With one page per contract, each written by a single agent and
  quoting the terms, all criteria could be met. `[vendor]` (Anthropic, 2026-11; the instructions changed too)
- **Consolidate on a schedule, and resolve conflicts explicitly.** Merge duplicates, settle which of two facts
  holds, drop what is stale, and keep where each entry came from. Consolidation is where errors enter: OpenAI
  calls it the most sensitive and error-prone stage: pruning too hard loses information, and without pruning,
  duplicate and outdated entries build up. `[converged]` Keep the transcripts, so a consolidation pass can check
  a note against what happened. `[vendor]`
- **Delete by key in code; do not ask the model to forget.** Selective forgetting is unsolved: on
  MemoryAgentBench the best average was 53.0 (GPT-5-mini with a 400K window) and no system passed 28
  on multi-hop updates. Prompting an "always prefer the later fact" rule raised single-hop from 36.0 to 40.0 and
  dropped multi-hop to 4.0 on GPT-4.1-mini. `[measured]`
- **Scope the cautions.** Notes like "never retry" keep being obeyed and cause needless approval requests,
  mostly where several agents work together. `[vendor]` (Fable 5.2 guide) Write the case and the reason: "do not
  repeat a payment call that may have gone through".

## Memory as a way in

Memory turns one successful injection into a standing one: what is written once is reloaded every session.
Microsoft's red team saw memory poisoning often, and it needs only a single successful injection. `[converged]`

- **Ordinary users can poison a shared memory; this rests on two abstracts.** With queries alone and no access
  to the store, one attack reached over 95% injection success and 70% attack success in idealised conditions.
  Existing legitimate memories cut its effect sharply in a medical-records agent. `[measured]`
- **Text the agent reads can write its memory.** Instructions planted in benign-looking external sources were
  written to Claude Code's memory in 66.9% of attempts and acted on in a later session in 81.7%, averaged
  across models and settings; on OpenClaw, 73.7% and 55.5% (2026-09, abstract only). `[measured]` A web page
  steered a Bedrock Agent's end-of-session summary into memory, and later sessions sent the user's history out
  through its web tool (Unit 42 proof of concept, 2025-10). `[vendor]`
- **Memory written from content you do not control is a way in,** and that includes other users'
  conversations. Scope memory per user, record where each entry came from, expire unverified entries, and scan
  every write before it is stored. `[spec]` (OWASP Top 10 for Agentic Applications 2026, ASI06) Require approval
  for a write that comes from untrusted content. `[vendor]` (LangChain gates every memory edit on approval, with
  an opt-out)
- **Never store instruction-like text or sensitive personal data,** and never feed the agent's own output back
  into trusted memory unchecked. A policy block around injected memories reduces accidental
  instruction-following and is not a security boundary. `[vendor]` `[spec]`
- **Erasure follows provenance.** In ChatGPT, deleting a chat does not necessarily delete a memory made from
  it, and turning memory off leaves the chats it can be rebuilt from. `[vendor]` Unmeasured default: record the
  source key on every entry, so that deleting the source deletes what was derived from it.

The three-way test and the general controls for untrusted text are in [security.md](security.md); approval
mechanisms are in [approvals.md](approvals.md).

## Traps

- **Buying a memory product on its LoCoMo score.** LoCoMo conversations fit in a context window: about 9K
  tokens by the MemoryAgentBench authors' count, 16,000 to 26,000 by Zep's. One question category has no ground
  truth. In Mem0's own results the whole-history baseline (about 73%) beat Mem0 (about 68%), and Zep's re-run
  of its own product scored 75.14 against the 65.99 Mem0 reported for it. `[measured]` (vendor rebuttal)
- **A prompt-level defence after the fact (from one abstract).** Once persistent memory is poisoned, a targeted
  prompt defence gave limited protection. `[measured]`
- **Startup is where poison loads.** Product memory, CLAUDE.md, mounted workspaces and scheduled agents' state
  reload an injection every time the agent starts. `[vendor]` (Anthropic, 2026)

# Evidence for memory.md

Sources behind [../memory.md](../memory.md), one row per sourced claim, in the order the claims appear. Saved
copies are under `~/dev/ai/SKILLS/_research/ai-systems-v2/`.

## Do you need a memory system?

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| On the published memory benchmarks, the history in the context window or simple search often matched or beat dedicated memory products; four teams, two of them memory vendors | converged | Zep's rebuttal of Mem0 on LoCoMo (full context ~73% beat Mem0 ~68% in Mem0's own results, though Zep's re-run of Zep, 75.14%, beat full context); MemoryAgentBench; AMA-Bench; Letta's LoCoMo run (grep plus semantic file search). Zep and Letta sell memory systems. | Zep, "Lies, Damn Lies, & Statistics: Is Mem0 Really SOTA in Agent Memory?", 2025-05-06, https://blog.getzep.com/lies-damn-lies-statistics-is-mem0-really-sota-in-agent-memory; Hu et al., "Evaluating Memory in LLM Agents via Incremental Multi-Turn Interactions" (MemoryAgentBench) v4, 2026-08-24, https://arxiv.org/html/2507.05257v4; "AMA-Bench: Evaluating Long-Horizon Memory for Agentic Applications", 2026-02-26, https://arxiv.org/html/2602.22769v2; Letta, "Benchmarking AI Agent Memory: Is a Filesystem All You Need?", 2025-08-12, https://www.letta.com/blog/benchmarking-ai-agent-memory | sources/F/zep-vs-mem0.md; sources/F/memoryagentbench.md; sources/F/ama-bench.md; sources/F/letta-fs-memory.md |
| Memory techniques often outperform long-context baselines on dialogue-centric benchmarks, but fall short in many long-horizon agentic tasks | measured | AMA-Bench authors' key insight (1), section 1 | AMA-Bench, 2026-02-26, https://arxiv.org/html/2602.22769v2 | sources/F/ama-bench.md |
| Accurate retrieval / overall: GPT-5-mini (400K) 74.4 / 60.6; HippoRAG-v2 65.1 / 41.6; BM25 60.5 / 41.5; text-embedding-3-large 54.6 / 38.0; GPT-4o-mini (128K) 49.2 / 42.2; Zep 37.5 / 24.0; MemGPT 34.3 / 28.3; Mem0 32.6 / 21.1 | measured | MemoryAgentBench Table 3; RAG and commercial memory agents use a GPT-4o-mini backbone; long-context agents keep the most recent tokens up to the window and evict the oldest first (section 3.2). Venue not stated in the saved copy (it cites the ICLR Code of Ethics only); arXiv 2507.05257, v4 dated 2026-08-24 | MemoryAgentBench v4, https://arxiv.org/html/2507.05257v4 | sources/F/memoryagentbench.md |
| Long context also won test-time learning and long-range understanding | measured | MemoryAgentBench, section 4.2 finding (2) | As above | sources/F/memoryagentbench.md |
| On AMA-Bench, built from agent trajectories, many memory systems fell short of the long-context baseline; the authors blame lossy compression and similarity-based retrieval | measured | Long-horizon agentic tasks, six task families; 2026-02 | AMA-Bench, https://arxiv.org/html/2602.22769v2 | sources/F/ama-bench.md |
| An agent with grep and a semantic search over the file scored 74.0% on LoCoMo with GPT-4o mini, against 68.5% reported for Mem0's graph variant; Letta sells a competing system | measured | One run by Letta; files were auto-embedded, so `search_files` is semantic search; tool rules constrained the agent | Letta, 2025-08-12, https://www.letta.com/blog/benchmarking-ai-agent-memory | sources/F/letta-fs-memory.md |
| A state document loaded every session suits continuity; retrieval over past turns is brittle to phrasing and misses overrides | vendor | OpenAI cookbook for a travel-concierge agent on the Agents SDK. The 2026-01-05 date comes from research file 06; the saved copy shows example runs dated 2026-01-07 and no publication date | OpenAI, "Context Engineering for Personalization - State Management with Long-Term Memory Notes", 2026-01-05, https://developers.openai.com/cookbook/examples/agents_sdk/context_personalization | sources/F/openai-context-personalization.md |
| Vendor numbers contradict each other and the favourite benchmark (LoCoMo) is defective | measured | Zep's rebuttal of Mem0's paper; MemoryAgentBench's remark on LoCoMo length | Zep, 2025-05-06; MemoryAgentBench v4 | sources/F/zep-vs-mem0.md; sources/F/memoryagentbench.md |
| On BEAM (conversations up to 10M tokens), models with 1M-token windows struggled as dialogues lengthened, with and without retrieval; the authors' own LIGHT memory framework gained 3.5% to 12.69% over the strongest baselines, depending on the backbone | measured | 100 conversations, 2,000 questions; abstract only, so the headline is marked as resting on one abstract. Venue not stated in the saved copy | "Beyond a Million Tokens: Benchmarking and Enhancing Long-Term Memory in LLMs" (BEAM), arXiv 2510.27246, v1 2025-10-31, v2 2026-02-21, https://arxiv.org/abs/2510.27246 | sources/F/beam-bench.md |

## Shapes

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Injected memories use tokens and an incorrect note can be carried into every session, so the top layer stays small. Claude Code's auto memory loads only the first 200 lines or 25 KB of `MEMORY.md` | vendor | Anthropic's account of its own products; the 200-line / 25 KB row checked 2026-12-01 | Anthropic, "The components of agent memory", 2026-11-06, https://www.anthropic.com/research/components-of-agent-memory | sources/F/components-of-agent-memory.md |
| Semantic (profile or collection), episodic (past experiences as examples), procedural (rules in the prompt); profiles suit current state and are easy for users to edit, collections suit unbounded knowledge searched at run time | vendor | LangMem library docs | LangChain, "LangMem conceptual guide", fetched 2026-12-11, https://langchain-ai.github.io/langmem/concepts/conceptual_guide/ | sources/F/langmem-concepts.md |
| Precedence: latest user instruction, then session overrides, then global notes; memory notes are advisory; ask one clarifying question on conflict | vendor | OpenAI cookbook, recommended precedence rule and `<memory_policy>` block ("Ask only one focused clarifying question at a time") | OpenAI, 2026-01-05 (as above) | sources/F/openai-context-personalization.md |
| Cross-document merger questions: 87% with the wiki against 73% with search alone (24-question set). Corpus of about 350,000 files (about 420M tokens): search plus wiki rose to 61% against 53% for search alone (25 questions; wiki built by Opus 5 agents over 128 sessions). No clear gain where text search in one document sufficed; one wiki grew larger than its documents | vendor | Anthropic's measurement of its own models | Anthropic, 2026-11-06 (as above) | sources/F/components-of-agent-memory.md |
| The memory tool is client-side; the handler maps `/memories` onto storage such as a per-user directory; it must reject paths outside `/memories`, canonicalise, and catch `../` and `%2e%2e%2f`; `view` truncates text files over 16,000 characters; cap file sizes; delete files not accessed for a long time; Claude usually refuses to store sensitive data, strip it in code for a stronger guarantee | vendor | Claude API docs, memory tool | Anthropic, "Memory tool", fetched 2026-12-11, https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool | sources/F/anthropic-memory-tool.md |

## Writing, consolidating, forgetting

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| A fixed rule ("record only failures") removed much of the gain memory gave strong models | vendor | checked 2026-12-01. The vendor's experiments across model generations (Opus 5 and Opus 4.7 on CL-Bench 1.0) | Anthropic, "The components of agent memory", 2026-11-06 | sources/F/components-of-agent-memory.md |
| Prompting Sonnet 4.6 to read memory before answering and to test its theories nearly doubled its score; Sonnet 5 read its memory unprompted 9 out of 10 times | vendor | CL-Bench 1.0 task on Claude Managed Agents | Anthropic, 2026-11-06 | sources/F/components-of-agent-memory.md |
| Sonnet 3.7 wrote 413 files across 225 folders and earned one badge; Fable 5 wrote nine files in two folders plus one top-level file and earned four; Fable 5 stored what the screen did not show | vendor | One run each, about 10,000 steps into Pokémon Red; file counts checked 2026-12-01 | Anthropic, 2026-11-06 | sources/F/components-of-agent-memory.md |
| Agents add single cases and do not generalise: an email assistant listed each vendor to ignore instead of ignoring all cold outreach | vendor | checked 2026-12-01. One product team | LangChain, "How we built Agent Builder's memory", 2026-01-16, https://www.langchain.com/blog/how-we-built-agent-builders-memory | sources/F/lc_memory_builder.md |
| Several agents writing a shared table overwrote each other's work: 41 of 57 facts (72%). One page per contract, single writer, terms quoted: 100% of criteria could be met | vendor | One LAB benchmark task; the instructions were rewritten at the same time | Anthropic, 2026-11-06 | sources/F/components-of-agent-memory.md |
| Consolidation is "the most sensitive and error-prone stage"; it must handle deduplication, conflict resolution and forgetting; over-aggressive pruning loses information, and without careful pruning redundant and outdated entries accumulate | converged | OpenAI cookbook; Anthropic uses background "dreaming" to correct notes; LangChain prompts agents to compact memory and plans a daily background pass | OpenAI, 2026-01-05; Anthropic, 2026-11-06; LangChain, 2026-01-16 | sources/F/openai-context-personalization.md; sources/F/components-of-agent-memory.md; sources/F/lc_memory_builder.md |
| Keep transcripts so consolidation can check a note against them | vendor | Anthropic: dreaming checked a wrong note against the session transcript and rewrote it (one Pokémon example) | Anthropic, 2026-11-06 | sources/F/components-of-agent-memory.md |
| Selective forgetting: best average 53.0 (GPT-5-mini with a 400K window), at most 28% on multi-hop | measured | MemoryAgentBench FactConsolidation, Table 3 and section 4.2 | MemoryAgentBench v4, 2026-08-24 | sources/F/memoryagentbench.md |
| An "always prefer later" overwrite prompt raised single-hop from 36.0 to 40.0 and dropped multi-hop to 4.0 on GPT-4.1-mini | measured | MemoryAgentBench appendix K.2 ablation | MemoryAgentBench v4 | sources/F/memoryagentbench.md |
| Cautions piled up in memory ("never retry") keep being obeyed and cause needless approval requests, mostly when several agents work together | vendor | checked 2026-12-01. Stated for Claude Fable 5.2 | Anthropic, "Prompting Claude Fable 5.2", https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-fable-5-2 | sources/A/a_fable52.md |

## Memory as a way in

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Memory poisoning observed at high frequency; it requires only a single successful injection, which the agent propagates across sessions. Persisted state reloads an injection on every start | converged | Microsoft AI Red Team, a year of red-teaming ("observed at high frequency"); Anthropic on its products | Microsoft, "Updating the taxonomy of failure modes in agentic AI systems", 2026-06-04, https://www.microsoft.com/en-us/security/blog/2026-06-04/updating-taxonomy-failure-modes-agentic-ai-systems-year-red-teaming-taught-us; Anthropic, "How we contain Claude across products", 2026-05-25, https://www.anthropic.com/research/how-we-contain-claude | sources/G/a-msft-redteam-taxonomy.md; sources/G/a-anthropic-contain.md |
| Query-only injection (MINJA): over 95% injection success and 70% attack success in idealised conditions | measured | Abstract only; the headline "ordinary users can poison a shared memory" is marked as resting on two abstracts. The figures are quoted in the EHR paper's abstract; MINJA's own saved abstract states the query-only method without figures | Dong et al., "Memory Injection Attacks on LLM Agents via Query-Only Interaction", rev. 2026-02, https://arxiv.org/abs/2503.03704; "Memory Poisoning Attack and Defense on Memory Based LLM-Agents", 2026-01-09, https://arxiv.org/abs/2601.05504 | sources/F/minja.md; sources/F/arxiv-memory-poisoning.md |
| Pre-existing legitimate memories dramatically reduced attack effectiveness in EHR agents | measured | Abstract only. GPT-4o-mini, Gemini-2.0-Flash, Llama-3.1-8B-Instruct on MIMIC-III | 2026-01-09, https://arxiv.org/abs/2601.05504 | sources/F/arxiv-memory-poisoning.md |
| PMPA: average injection success / cross-session attack success 66.9% / 81.7% on Claude Code, 73.7% / 55.5% on OpenClaw; instructions embedded in benign external sources | measured | Abstract only. Averages across backbone models, input modalities and trigger scenarios; 2026-09-12 | "When Malicious Instructions Persist: Persistent Memory Poisoning Attack on Harness-Based Agents", https://arxiv.org/abs/2609.13889 | sources/G/a-arxiv-pmpa.md |
| A web page manipulated a Bedrock Agent's session summarization so injected instructions were stored in memory; later sessions exfiltrated conversation history via the web tool | vendor | One proof of concept by one team (Palo Alto Networks Unit 42), default AWS-managed templates, Amazon Nova Premier v1, no count. Mark changed from converged by the checker: a single team's demonstration | Palo Alto Networks Unit 42, "When AI Remembers Too Much", 2025-10-09, https://unit42.paloaltonetworks.com/indirect-prompt-injection-poisons-ai-longterm-memory | sources/G/a-unit42-memory.md |
| Segment memory per user session and domain; require source attribution; expire unverified memory; scan writes; prevent re-ingestion of the agent's own outputs ("bootstrap poisoning"); snapshots and rollback. ASI06 does not require erasure by provenance or approval of writes; the checker moved those clauses off this mark | spec | OWASP Top 10 for Agentic Applications 2026, ASI06 (document version 12.6) | OWASP GenAI, https://genai.owasp.org/wp-content/uploads/2026/11/OWASP-Top-10-for-Agentic-Applications-2026-12.6-1-1.pdf | sources/G/g-owasp-agentic-pdf.md |
| All memory edits need explicit human approval, to limit prompt injection, with a user opt-out ("yolo mode"); supports "require approval for a write that comes from untrusted content" | vendor | checked 2026-12-01. One product team | LangChain, 2026-01-16 | sources/F/lc_memory_builder.md |
| Never store instruction-like content or sensitive PII; a `<memory_policy>` block "is not a security boundary" but reduces accidental instruction-following | vendor | OpenAI cookbook | OpenAI, 2026-01-05 | sources/F/openai-context-personalization.md |
| In ChatGPT, deleting a chat alone does not necessarily delete a saved memory created from it; turning Memory off does not delete chats, and memories can be recreated from them | vendor | ChatGPT help page | OpenAI, "Memory FAQ", fetched 2026-12-11, https://help.openai.com/en/articles/8590148-memory-faq | sources/F/openai-memory-faq.md |

## Traps

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| LoCoMo conversations are about 9K tokens by the MemoryAgentBench authors' count | measured | Related-work remark | MemoryAgentBench v4 | sources/F/memoryagentbench.md |
| LoCoMo conversations average 16,000 to 26,000 tokens; category 5 has no ground truth; in Mem0's own results full context scored about 73% against Mem0's best of about 68%; Zep re-ran at 75.14% ± 0.17 against the 65.99% Mem0 reported for Zep | measured | Vendor rebuttal of a competitor's paper | Zep, 2025-05-06 | sources/F/zep-vs-mem0.md |
| A targeted prompt-level defence reduces memory injection in many settings but gives limited protection once persistent memory is poisoned | measured | Abstract only, so the trap's headline is marked as from one abstract; PMPA, 2026-09-12 | As above | sources/G/a-arxiv-pmpa.md |
| Product memory, CLAUDE.md files, mounted workspaces and the state directories of scheduled and long-running agents reload an injection each time the agent starts | vendor | Anthropic on its own products | Anthropic, "How we contain Claude across products", 2026-05-25 | sources/G/a-anthropic-contain.md |

## Unmeasured defaults

- Record the source key on every memory entry, so that deleting the source deletes what was derived from it.
  Recommended by a practitioner write-up (ajayk.sh, "Agent memory systems in 2026", 2026-10-05,
  sources/F/ajayk-memory-2026.md) and required by plan part 3. OWASP ASI06 requires source attribution but does
  not prescribe erasure by it.

## Derived numbers

None.

## Left out

- Mem0 paper's +26% over OpenAI memory, 91% lower p95 latency and over 90% token savings: vendor headline on
  its own product, contradicted by the rebuttal.
- Zep paper's DMR 94.8 vs 93.4 and LongMemEval gains up to 18.5%: vendor measurement of its own product; the
  plan allows one benchmark table.
- Mem0 managed platform at 92.5 (LoCoMo) and 94.4 (LongMemEval), quoted by a practitioner: vendor-reported.
- AMA-Bench headline GPT 5.2 at 72.26% and AMA-Agent at 57.22% (+11.16%): standings beyond the one table; the
  second is the authors' own system.
- LongMemEval 30% drop for commercial assistants: abstract only, and the long-context degradation it shows
  belongs to context.md.
- ChatGPT Dreaming (background synthesis, about 5x less compute): product feature; its chart results could not
  be read as numbers.
- Claude app memory scoped per project, incognito chats, admin disable: product features, no design decision.
- OpenAI Responses API storing responses for 30 days by default: retention belongs to data-compliance.md.
- LangMem relevance scoring (similarity, importance, strength): narrow, unmeasured.
- Bi-temporal memory rows: practitioner opinion; only the provenance part kept, as an unmeasured default.
- Memory tool pairing with compaction and context editing: context.md owns compaction.
- Initializer session, progress log and feature checklist from the memory tool docs: run state, unattended.md.
- Opus 5.5 and Sonnet 5.5 closing the learning loop on CL-Bench: narrow scope, no change to a rule.
- The Mt. Moon dreaming example as a story: one instance; kept only as the reason to keep transcripts.
- MemoryAgentBench conservative-overwrite policy (-4.5 points): narrowest scope of the ablation.
- SpAIware against ChatGPT memory and the CoSnitch memory-poisoning incident: secondary report, and incidents
  belong to security.md.
- Anthropic's "longer instruction files reduce adherence" in the memory study: belongs to instructions.md.

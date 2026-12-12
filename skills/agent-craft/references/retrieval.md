# Retrieval: giving a model knowledge it was not trained on

Use this file when an agent or feature has to answer from documents, code or data it was not trained on: search,
RAG, chunking, embeddings, citations, tenant permissions, or docs for coding agents. Memory across sessions is
in [memory.md](memory.md).

Contents: which approach, defaults when you build a pipeline, permissions and tenancy, embeddings and stores,
grounding and citations, evaluating retrieval, docs for coding agents, traps.

## Which approach

Start with the plainest option that fits the corpus. Put a small corpus whole in the prompt. Give the agent
search tools over files for code and anything looked up by exact identifiers. Build hybrid retrieval for a large
prose corpus or a tight latency budget. Take each step up only on a measurement over your own questions.

| When | Do | Because |
| --- | --- | --- |
| The corpus is under about 200,000 tokens (about 500 pages) and stable | Put all of it in the prompt with prompt caching. Build no retrieval | Anthropic's guidance for its models (2024-09). Claude Projects keeps knowledge in context and switches to a search tool only as it nears the context window `[vendor]` |
| Code, configs, logs, transcripts, anything queried by exact identifiers | Give the agent grep, find and read over files. For natural-language questions about code, let the model write likely identifiers first, then search for them | Claude Code replaced its vector index with a grep tool; Cursor's agent docs say "Semantic search has been removed. Use Grep."; Vercel swapped embeddings for grep and cat and cost per call fell from about $1.00 to about $0.25 (2026-03) `[converged]` |
| A large prose corpus well past the window, wording that differs between questions and documents, or a tight latency budget | Hybrid lexical plus embedding search, contextual chunks, a reranker, 20 chunks to the model (next section) | Each layer cut retrieval failures in Anthropic's measurement `[measured]`. A BM25 pipeline answered much faster than a file-searching agent at 100 and 1,000 abstracts (LlamaIndex, Gemini 3 Flash agent, 5 questions, 2026-01) `[measured]` |
| Questions that combine conditions ("about A and B, not C") | Multi-vector (late-interaction) retrieval or a reranker; do not rely on one vector per chunk | Single-vector models stayed under 20% recall at 100 on the LIMIT stress test (2025-08). BM25 came close to perfect, but dropped nearly 90% on the 46-document version rewritten with synonyms of the query words. Gemini 2.5 Pro as a reranker solved all 1,000 queries of the original 46-document version `[measured]` |
| Multi-hop questions, or "summarise everything about X" | Try a graph index alongside chunk retrieval, measured on your questions, and route by question type | Graph retrieval wins multi-hop and loses single-hop (next section) `[measured]` |
| Scanned PDFs, charts, slide decks | Page-image retrieval (the ColPali family) or page-level chunks, tables kept whole | Visual retrievers beat text ones on ViDoRe V3, 26,000 pages (2026-01, abstract only) `[measured]` |
| The corpus changes every minute (the agent writes files, live tickets) | Search the live data, or keep the exact index updated on every write | Cursor: an exact-search index must be "very fresh", above all for the model reading its own writes `[vendor]` |
| The model has a long window and the budget allows | Run long context as the baseline before building retrieval | On MemoryAgentBench a model with the whole history in a 400K window beat every RAG and memory system tested ([memory.md](memory.md), Do you need a memory system?) `[measured]` |

- **Test retrieval inside the harness that will run it.** One study ran 116 LongMemEval-S questions (2026-05).
  `[measured]`
  - With results returned inline, grep beat vector in every harness and model pair. Opus 4.6 with grep scored
    93.1% in the authors' harness and 76.7% in Claude Code, a shift roughly as large as swapping the retriever.
  - A second run varied how many sessions were searched. Claude Code with Opus 4.6 kept grep ahead (94.0% on
    the full haystack, vector 72.4% to 78.4% across settings). Gemini CLI with Gemini 3.1 Pro kept vector
    ahead (89.7% against 78.5% on the full haystack).
  - Delivering tool results as files the model opens separately could collapse accuracy, whatever the
    retriever.
- **Embeddings still won somewhere measured.** In Cursor's own test (2025-11), semantic search raised answer
  accuracy by 12.5% on average (6.5% to 23.5% by model) and code retention by 2.6% on codebases of 1,000+ files.
  Cursor's agent docs (published under the Grok Build name as of 2026-12) say it is removed and give no
  measurement for the change. `[measured]` `[vendor]`
- **Neither long context nor RAG wins in general (two studies, abstracts only).** On 2,326 cases the better
  choice depended on model size, context length and task type (2025-02). Well-resourced long context beat RAG
  on average, and letting the model decide per query whether the retrieved chunks suffice kept most of the
  quality at much lower cost (2024-07). `[measured]`
- **Check long-context recall for the model in use.** On the 8-needle 1M-token MRCR v2 test, Opus 4.6 scored 76%
  against 18.5% for Sonnet 4.5 (Anthropic, 2026-02). `[vendor]`

## Defaults when you build a pipeline

- **Stack contextual chunks, hybrid search and a reranker.** Anthropic measured the share of relevant chunks
  missing from the top 20 (2024-09; codebases, fiction and papers; Gemini Text 004 embeddings). `[measured]`
  - Baseline: 5.7%.
  - A model writes 50 to 100 tokens of context for each chunk, prepended before embedding: 3.7%.
  - Plus a BM25 index over the same contextual chunks: 2.9%.
  - Plus the top 150 reranked down to 20: 1.9%.

  Anthropic estimated the one-time cost of writing the context at $1.02 per million document tokens with prompt
  caching, for 800-token chunks of 8,000-token documents (2024-09 prices). `[vendor]`
- **Fuse lexical and embedding search as the base.** Anthropic's stack, OpenAI's file search (reciprocal rank
  fusion with tunable weights), and a 2026 code-search benchmark whose authors recommend BM25 fusion all point
  the same way. `[converged]`
- **Pass 20 chunks.** Top 20 beat top 10 and top 5 in the same measurement. `[measured]`
- **Close the vocabulary gap on the query side (two papers, abstracts only).** HyDE embeds a hypothetical
  answer in place of the question (2022-12); for code, model-written identifiers let BM25 match dense
  retrieval in every Python pool of a 91-repository benchmark (2026-11). `[measured]`
- **Late chunking keeps document context in each chunk (one paper, abstract only).** It embeds the whole
  document with a long-context embedder, then pools the vectors per chunk, with no extra training (2024-09).
  `[measured]`
- **Let search come back empty.** Unthresholded vector search returns k hits whether or not any is relevant.
  Set a score threshold where the store offers one (OpenAI's file search takes 0 to 1). `[vendor]`

### Chunking

| When | Do | Because |
| --- | --- | --- |
| Factoid lookups ("what is the limit for X") | Recursive splitting at 256 to 512 tokens with little or no overlap | 200 tokens with no overlap matched the recall of 800 with 400 overlap (88.1 against 87.9) with far fewer wasted tokens (IoU 6.9 against 1.4); Chroma, text-embedding-3-large, 5 chunks retrieved, 2024 `[measured]`. NVIDIA's factoid sets did well at 256 to 512 `[measured]` |
| Analytical questions over reports | About 1,024 tokens, or one chunk per page | Across all its datasets, page chunks averaged 0.648 accuracy (sd 0.107) against 0.603 to 0.645 for fixed token sizes; 15% overlap was best at 1,024 tokens on FinanceBench. NVIDIA's measurement with its own extraction, 2025-06 `[measured]` |
| Tables | Keep each table whole | NVIDIA's setup kept tables and charts as single units `[vendor]` |
| A vendor default is on offer | Measure it on your questions before adopting it | OpenAI's vector stores default to 800-token chunks with 400 overlap `[vendor]`, the setting Chroma found to have "particularly poor recall-efficiency tradeoffs" `[measured]` |

### Graph and visual indexes

- **Build a graph index only for multi-hop questions.** Chunk RAG did better on single-hop and detail questions
  and graph retrieval on multi-hop. The extracted graph held only about 65.8% (HotpotQA) and 65.5% (NQ) of
  answer entities. With Llama 3.1-8B, 13.6% of MultiHop-RAG queries were answered only by the graph and 11.6%
  only by chunk RAG (2025-02). `[measured]` Microsoft GraphRAG global search used prompts of 7,800 to 40,000
  tokens against under 1,000 for plain RAG in another benchmark, whose own tables show larger figures still.
  `[measured]`
- **Budget for page-image storage.** ColPali stores 1,030 vectors of 128 dimensions per page, against one
  vector per text chunk. `[vendor]` On ViDoRe V3, current models still struggled with non-textual elements such
  as charts and tables (abstract only). `[measured]`

## Permissions and tenancy

Permission is part of the query, not a filter on its results. eng-rulebook's AI3 is the check
([security.md](security.md), The three-way test, for content that can carry instructions).

| When | Do | Because |
| --- | --- | --- |
| Several customers share one product | One namespace, index or partition per tenant; separate indexes for high-sensitivity data | OWASP LLM09:2026 `[spec]`. In Pinecone a search costs 1 read unit per GB searched, so filtering inside a shared 100 GB namespace costs 100 against 1 for a 1 GB tenant namespace, and offboarding is one namespace delete `[vendor]` |
| Users in one tenant have different rights | Filter by access list inside the index query, per chunk, with the caller's identity checked server-side | OWASP LLM09:2026: a search across the whole index before an application-layer filter lets one tenant infer others' documents from counts, timing and ranking `[spec]`. A post-filter also returns fewer hits than were asked for |
| Source permissions change | Resync the stored permissions, not only the mapping | Azure AI Search (REST API 2026-10-01): correcting an identity mapping does not update permissions already in the index `[vendor]` |
| A source document is deleted or access is revoked | Delete its embeddings and any cached answers within a bounded time, and audit that it happened | OWASP LLM09:2026 `[spec]`. Vec2Text recovered 92% of 32-token inputs exactly from their embeddings (2023-10, abstract only) `[measured]`. ConfusedPilot leaked secret data from Microsoft 365 Copilot through its retrieval caching (2024-08, abstract only) `[measured]` |
| Retrieved content is written by anyone but the user | Treat it as untrusted input that can carry instructions | One retrieved email was enough in EchoLeak ([security.md](security.md), What incidents teach) |

- **Do not return raw similarity scores to the client.** They turn the index into an oracle for whether a given
  document exists. `[spec]`
- **Re-embed the whole corpus when you change embedding model.** Mixed old and new vectors leave exploitable
  gaps in similarity. `[spec]`
- **Record provenance on every embedding:** source, ingestion time, trust tier, pipeline version, so a bad batch
  can be found and removed. `[spec]`

## Embeddings and stores

- **Choose an embedding model on your own queries, not a public leaderboard.** Training on public test sets
  inflates MTEB scores; on RTEB, which adds private sets (20 languages, at least 1,000 documents and 50 queries
  each), some models drop notably. `[measured]`
- **Test quantisation on the model you use.** With rescoring, binary vectors (32 times smaller) kept 96.45% of
  full-precision retrieval quality on mxbai-embed-large, 87.7% on nomic-embed-text-v1.5 and 74.77% on e5-base-v2
  (MTEB retrieval, 15 sets, 2024-03). Int8 is 4 times smaller and kept 97% on mxbai. `[measured]`
- **A shared embedding space lets you index with a large model and query with a small one.** Voyage 4
  (2026-01) puts four model sizes in one space, so the query model can change without re-embedding documents.
  `[vendor]`
- **One multimodal space can serve mixed media.** Gemini Embedding 2 (public preview, 2026-03) maps text,
  images, video up to 120 seconds, audio and documents into one space, so a text query can find a clip or a
  page. `[vendor]`

## Grounding and citations

| When | Do | Because |
| --- | --- | --- |
| Answers must cite sources (legal, finance, support) | Use the provider's citation feature, not citations asked for in prose | Anthropic guarantees the pointers are valid locations in the supplied documents `[vendor]`. One customer, Endex, reported source hallucinations and formatting issues falling from 10% to 0% `[vendor]` |
| Answers must be right more than they must be given | Check whether the retrieved context suffices, let the model say it does not know, then check that each cited passage supports its claim | Below `[measured]` |
| Structured output and citations are both needed | On the Claude API they cannot be combined (the request fails). Ask for one line per field with its citation and parse the lines in code | Anthropic citations docs, 2026-12 `[vendor]` |
| A custom retriever finds nothing | Return the text "No results found." as a normal result, not an error | The model explains the empty result and the conversation continues (Anthropic search-result docs) `[vendor]` |

- **Retrieval can raise the wrong-answer rate.** Given insufficient context, Gemma answered wrongly on 66.1% of
  questions against 10.2% with no context, and large models failed to abstain (Google, ICLR 2025). An automatic
  sufficiency rater agreed with experts at least 93% of the time on 115 examples, and abstaining on its signal
  raised accuracy on answered questions by up to 10%. `[measured]`
- **A valid citation is a location, not support (two studies, abstracts only).** Up to 57% of citations in
  tested systems were attached after the model had answered from its own knowledge (2024-12). Commercial legal
  research tools with retrieval and citations hallucinated in 17% to 33% of answers (2024-05). `[measured]`
  Check a citation by code or a second pass before it is shown; eng-rulebook's AI2 is the check.
- **Pass a custom retriever's output as search-result content blocks** so it is cited like web search.
  Citations are off until enabled, with one setting for every search result in a request, and the text block is
  the smallest citable unit, so split long passages for finer citations. `[vendor]`

## Evaluating retrieval

- **Measure retrieval first, then generation given the context.** Retrieval is a search problem: recall at k,
  precision at k and mean reciprocal rank on question-to-source pairs, which a model can generate from your
  documents. Generation comes after, with judges checked against human labels
  ([evals.md](evals.md), LLM judges). `[converged]`
- **Test the two failures separately.** Retrieval right and generation wrong shows as unfaithful answers;
  retrieval insufficient and generation confidently wrong shows only on questions the corpus cannot answer, so
  include those and score abstention. One end-to-end accuracy number hides both. `[converged]`
- **Label relevance by whether the answer comes out right (one study, abstract only).** Hand-labelled
  relevance correlated weakly with answer quality. Labelling each retrieved document by whether the generator
  answers correctly from it alone raised Kendall's tau with end-to-end quality by 0.168 to 0.494 (2024-04).
  `[measured]`
- **Use named metrics for each side.** Ragas lists context precision and context recall, which score what was
  retrieved, beside faithfulness and response relevancy, which score the answer. `[vendor]`
- **Make the managed service show what it retrieved.** OpenAI's file search returns only citation annotations
  unless the request asks for the search results, and recall cannot be measured without them. `[vendor]`
- Unmeasured default: report every retrieval metric per query type, and split misses into "the answer is not in
  the corpus" and "it is there and was not found"; an average hides a failing segment.

## Docs for coding agents

- **Point the agent at version-matched docs shipped with the dependency.** Next.js 16.2 and later ship their
  docs in `node_modules/next/dist/docs/`, and from 16.5 `next dev` writes AGENTS.md instructions pointing to
  them by default. `[vendor]` Why an index beats a skill here: ([skills.md](skills.md), A skill, a pointer, or
  always-loaded text?).
- **Do not expect a docs server to fix stale knowledge.** Codex on GPT-5.4 at xhigh effort solved 63 of 89
  Terminal-Bench 2.0 tasks without the Context7 docs server and 64 with it. Told in AGENTS.md to use it, it
  called it in 6 of 89 tasks, and none of those 6 outcomes improved. Marginlab's measurement. `[measured]`
- **Treat a documentation source as untrusted input:** a docs server can carry a third party's instructions
  into the agent ([mcp.md](mcp.md), Servers you did not write).
- **Do not count on llms.txt being read.** Of 137,210 domains in Ahrefs logs, 28% published one, and 97% of
  those got zero requests for it in May 2026 (Ahrefs' figures, reported in a practitioner post). `[measured]` For
  remote docs, an agent's own fetch tool can read Markdown pages: Next.js serves each docs page at a `.md` URL.
  `[vendor]`
- **For large docs, a search subagent returns only the answer.** Claude Code answers questions about itself
  through a guide subagent, because loading the docs pulled large chunks into the main context. `[vendor]`

## Traps

- **An embedding pipeline fails silently.** The agent returns the wrong chunk with confidence, and the path
  from question to answer runs through a similarity score. With file search, a wrong answer traces to one
  command and one file. Vercel's account of its own agents (2026-03). `[vendor]`
- **More retrieved text is not always better.** Across 2,000+ experiments on 13 models, Llama-3.1-405b's RAG
  answers degraded past 32,000 tokens of context and GPT-4-0125's past 64,000 (2024-08, older models). Check
  the curve for the model in use. `[measured]`
- **A lexical baseline can be rigged without meaning to (one paper, abstract only).** Chunking files for BM25
  and counting edited tests as relevant was one of two sources of the reported dense advantage on code; the
  other was queries that lacked the code's rare identifiers (2026-11). `[measured]`
- **Asking for JSON only starves citations.** With citations on, a prompt that asks only for JSON can return
  few or none. `[vendor]`
- **A scope the client sends is a suggestion, not a control.** Derive tenant and user from the authenticated
  caller on the server. `[spec]`
- **An "embeddings only" leak is a leak of the source text.** OWASP tells incident playbooks to treat it so
  under breach-notification law. `[spec]`

# Evidence for retrieval.md

One row per sourced claim, in the order the claims appear in [../retrieval.md](../retrieval.md). "Saved copy" is
the path under `~/dev/ai/SKILLS/_research/ai-systems-v2/`. All saved copies were fetched on 2026-12-11.

## Which approach

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| A knowledge base under 200,000 tokens (about 500 pages) can go whole into the prompt, with no RAG | vendor | Anthropic guidance for Claude, 2024-09 | Anthropic, "Introducing Contextual Retrieval", 2024-09-19, https://www.anthropic.com/news/contextual-retrieval | sources/F/contextual-retrieval.md |
| Claude Projects keeps knowledge in context and switches to a "project knowledge search tool" (RAG) only as knowledge nears the context window, and back when it shrinks | vendor | Claude Projects, help page about 2026-10 | Anthropic, "Retrieval augmented generation (RAG) for Projects", https://support.anthropic.com/en/articles/11473015 | sources/F/anthropic-rag-projects.md |
| Claude Code first used a vector database to pre-index code, then replaced it with a Grep tool so the model finds context itself | vendor (part of a converged row) | Claude Code, 2026-04-10 | Anthropic, "Seeing like an agent: how we design tools in Claude Code", 2026-04-10, https://claude.com/resources/articles/seeing-like-an-agent | sources/F/seeing-like-an-agent.md |
| Cursor's agent SDK docs: "Semantic search has been removed. Use Grep."; its search docs describe an Instant Grep index that does not store embeddings | vendor (part of a converged row) | Cursor docs, served from docs.grok.com under the Grok Build name, fetched 2026-12-11; removal release not stated | Cursor, "Agent SDK config reference", https://cursor.com/docs/agent-sdk/reference/agent-config.md; "Codebase indexing / search", https://cursor.com/docs/context/codebase-indexing | sources/F/cursor-agent-sdk-config.md; sources/F/cursor-docs-indexing.md |
| Vercel replaced a vector pipeline with a filesystem and bash; its sales-call summarisation agent went from about $1.00 to about $0.25 per call and "output quality improved" (no number) | vendor (part of a converged row) | One Vercel agent; saved copy dated 2026-03-20 | Vercel, "Build knowledge agents without embeddings", https://vercel.com/blog/build-knowledge-agents-without-embeddings | sources/F/vercel-knowledge-agents.md |
| Code row marked converged: Anthropic, Cursor and Vercel each moved their own agents from embeddings to exact search over files | converged | Three employers, code and call transcripts, 2026 | Rows above | As above |
| For natural-language questions about code, model-written identifiers before a lexical search (generate-then-grep) | measured, abstract only | Repo-Premium, 91 repositories, 2026-11 | "Embeddings vs. Grep: Rethinking the Dense Advantage in Code Search", arXiv 2611.20455, 2026-11-16 | sources/F/arxiv-embeddings-vs-grep.md |
| At 100 and 1,000 arXiv abstracts, RAG (BM25 only at that scale) was substantially faster than a file-searching agent and slightly more correct | measured | LlamaIndex, Gemini 3 Flash agent, 5 questions per setting, 2026-01-13; tiny n. On the main 5-paper setting the file agent scored higher on correctness (8.4 against 6.4) | LlamaIndex, "Did filesystem tools kill vector search?", https://www.llamaindex.ai/blog/did-filesystem-tools-kill-vector-search | sources/F/llamaindex-fs-vs-vector.md |
| On full LIMIT, state-of-the-art single-vector models struggled to reach 20% recall@100; BM25 came close to perfect, and dropped nearly 90% on the synonym version of LIMIT-small (46 documents) | measured | LIMIT dataset, paper v2, 2025-08 (ICLR 2026 per the abstract page) | Weller et al., "On the theoretical limitations of embedding-based retrieval", arXiv 2508.21038 | sources/F/embedding-limits-html.md |
| Gemini 2.5 Pro as a long-context reranker, given all 46 documents and 1,000 queries at once, solved 100% of LIMIT-small queries; best embedding models had recall@2 under 60% | measured | LIMIT-small, same paper | Same | sources/F/embedding-limits-html.md |
| Visual retrievers outperform textual ones on ViDoRe V3 (about 26,000 pages, 3,099 queries, 10 datasets) | measured, abstract only | ViDoRe V3, arXiv 2601.08620, 2026-01 (v2 2026-04) | "ViDoRe V3", https://arxiv.org/abs/2601.08620 | sources/F/vidore3.md |
| An exact-search index must be "very fresh, particularly when it comes to the model reading its own writes" | vendor | Cursor blog; publication date not in the saved copy (research gives 2026-03-23) | Cursor, "Fast regex search", https://cursor.com/blog/fast-regex-search | sources/F/cursor-fast-regex.md |
| GPT-5-mini (400K) scored 74.4 on accurate retrieval, above every RAG and memory agent on GPT-4o-mini (best HippoRAG-v2 65.1; BM25 60.5) | measured | MemoryAgentBench v4, Table 3, AR average column | Hu et al., "MemoryAgentBench", https://arxiv.org/html/2507.05257v4 (ICLR 2026) | sources/F/memoryagentbench.md |
| Experiment 1, inline delivery, full haystack: grep beat vector for every harness-model pair; Opus 4.6 with grep 93.1% under Chronos (the authors' harness) and 76.7% under Claude Code; changing harness shifts the ceiling roughly as much as swapping retrievers | measured | 116-question LongMemEval-S subset, GPT-4o grader, v1 2026-05-14; Table 1 and section 4.1.3 | Sen et al., "Is Grep All You Need? How agent harnesses reshape agentic search", arXiv 2605.15184 | sources/F/arxiv-grep-all-you-need-html.md |
| Experiment 2 (session-limit scaling): Claude Code with Opus 4.6, grep 94.0% at full haystack; vector weakest at s10 (72.4%) and best at s30 (78.4%) | measured | Same study, section 4.2.3; the vector figure at full is not stated in the saved prose, only the range | Same | sources/F/arxiv-grep-all-you-need-html.md |
| Experiment 2: Gemini CLI with Gemini 3.1 Pro stays vector-ahead at every configuration, 89.7% against 78.5% at full haystack | measured | Same study, section 4.2.3; in experiment 1 (inline delivery) grep led for this pair too | Same | sources/F/arxiv-grep-all-you-need-html.md |
| File-based (programmatic) delivery of tool results can collapse accuracy independently of retrieval quality | measured | Same study | Same | sources/F/arxiv-grep-all-you-need-html.md |
| Semantic search raised answer accuracy 12.5% on average (6.5% to 23.5% by model); code retention +2.6% on codebases of 1,000+ files | measured | Cursor's own Context Bench and online A/B test, 2025-11-06 | Cursor, "Improving agent with semantic search", https://cursor.com/blog/semsearch | sources/F/cursor-semsearch.md |
| Cursor's docs state semantic search is removed | vendor | See the Cursor row above | Cursor agent SDK docs | sources/F/cursor-agent-sdk-config.md |
| The choice between RAG and long context depends on model size, long-text capability, context length, task type and chunk characteristics | measured, abstract only | LaRA, 2,326 cases, 11 models (7 open, 4 proprietary), v1 2025-02-14; venue not in the saved copy | "LaRA", arXiv 2502.09977 | sources/F/lara.md |
| Long context beats RAG on average when sufficiently resourced; Self-Route cuts cost at comparable performance | measured, abstract only | Three LLMs (Gemini-1.5 and GPT-4 era), public datasets, 2024-07; EMNLP 2024 industry track | "Retrieval augmented generation or long-context LLMs?", arXiv 2407.16833 | sources/F/self-route.md |
| MRCR v2 8-needle at 1M tokens: Opus 4.6 76%, Sonnet 4.5 18.5% | vendor | Anthropic on its own models, 2026-02-05 | Anthropic, "Claude Opus 4.6", https://www.anthropic.com/news/claude-opus-4-6 | sources/F/anthropic-opus-4-6.md |

## Defaults when you build a pipeline

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Top-20 retrieval failure rate: 5.7% baseline; 3.7% with contextual embeddings (50 to 100 tokens of context per chunk); 2.9% adding contextual BM25; 1.9% with the top 150 reranked to 20 (Cohere reranker) | measured | Anthropic's measurement of its own method; average over codebases, fiction, ArXiv and science papers; Gemini Text 004 embeddings; 1 minus recall@20; 2024-09-19 | Anthropic, "Introducing Contextual Retrieval" | sources/F/contextual-retrieval.md |
| One-time cost of contextualising: $1.02 per million document tokens with prompt caching | vendor | Anthropic estimate assuming 800-token chunks, 8k-token documents, 50-token instructions, 100 tokens of context per chunk; 2024-09 prices | Same | sources/F/contextual-retrieval.md |
| Hybrid lexical plus embedding search as the base | converged | Anthropic (contextual BM25 on top of embeddings, 2024-09); OpenAI file search fuses embedding and text matches with reciprocal rank fusion and tunable weights (docs fetched 2026-12-11); Repo-Premium authors recommend fusing dense retrieval with BM25 (2026-11, abstract only) | Anthropic, "Introducing Contextual Retrieval"; OpenAI, "Retrieval guide", https://developers.openai.com/api/docs/guides/retrieval; arXiv 2611.20455 | sources/F/contextual-retrieval.md; sources/F/openai-retrieval-guide.md; sources/F/arxiv-embeddings-vs-grep.md |
| Passing the top 20 chunks beat top 10 and top 5 | measured | Anthropic, same study | Same | sources/F/contextual-retrieval.md |
| HyDE embeds a generated hypothetical document as the query; outperforms unsupervised Contriever | measured, abstract only | v1 2022-12-20 | Gao et al., "Precise zero-shot dense retrieval without relevance labels", arXiv 2212.10496 | sources/F/hyde.md |
| LLM-written identifiers let BM25 match dense retrieval in every Python pool, including pull requests after the LLM's release | measured, abstract only | Repo-Premium, 91 repositories, 2026-11-16 | arXiv 2611.20455 | sources/F/arxiv-embeddings-vs-grep.md |
| Late chunking: embed the whole document with a long-context embedder, then pool per chunk; works without additional training | measured, abstract only | v1 2024-09-07 | "Late chunking", arXiv 2409.04701 | sources/F/late-chunking.md |
| OpenAI file search `ranking_options.score_threshold` between 0.0 and 1.0 | vendor | OpenAI docs, fetched 2026-12-11 | OpenAI, "Retrieval guide" | sources/F/openai-retrieval-guide.md |

### Chunking

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Recursive 200 tokens, no overlap: recall 88.1, IoU 6.9. TokenText 800 with 400 overlap: recall 87.9, IoU 1.4 | measured | Chroma technical report, text-embedding-3-large, 5 chunks retrieved; the saved copy has no date, its references were accessed up to 2024-06-27, so the reference file says 2024 | Chroma, "Evaluating chunking strategies for retrieval", https://research.trychroma.com/evaluating-chunking | sources/F/chroma-chunking.md |
| Factoid datasets "performed well with smaller to medium-sized chunks (256-512 tokens)"; recommendation for factoid queries: page-level or 256 to 512 tokens | measured | NVIDIA, DigitalCorpora767 and Earnings datasets, NeMo Retriever extraction, 15% overlap, 2025-06-18 | NVIDIA, "Finding the best chunking strategy for accurate AI responses", https://developer.nvidia.com/blog/finding-the-best-chunking-strategy-for-accurate-ai-responses | sources/F/nvidia-chunking.md |
| Page-level chunking averaged 0.648 accuracy (sd 0.107) across all datasets; token-based sizes 0.603 to 0.645; 15% overlap best at 1,024 tokens on FinanceBench (10%, 15%, 20% tested); analytical queries: page-level or 1,024 tokens | measured | NVIDIA's measurement with its own extraction models, average over all its datasets, 2025-06-18 | Same | sources/F/nvidia-chunking.md |
| Tables and charts extracted as separate entities and not split | vendor | NVIDIA's experimental setup, not a measured comparison | Same | sources/F/nvidia-chunking.md |
| OpenAI vector stores default to 800-token chunks with 400 overlap | vendor | OpenAI docs, fetched 2026-12-11 | OpenAI, "Retrieval guide" | sources/F/openai-retrieval-guide.md |
| The 800/400 default (assuming TokenTextSplitter) gave "particularly poor recall-efficiency tradeoffs" | measured | Chroma, 2024 | Chroma report | sources/F/chroma-chunking.md |

### Graph and visual indexes

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| RAG better on single-hop and detail questions, GraphRAG on multi-hop; KG held about 65.8% (HotpotQA) and 65.5% (NQ) of answer entities; with Llama 3.1-8B, 13.6% of MultiHop-RAG queries answered only by GraphRAG and 11.6% only by RAG | measured | v1 2025-02, v4 2026-11 | Han et al., "RAG vs. GraphRAG: a systematic evaluation and key insights", arXiv 2502.11371 | sources/F/rag-vs-graphrag-html.md |
| MS-GraphRAG global search prompts expand from 7,800 to 40,000 tokens with task difficulty; vanilla RAG averaged 879 (Novel) and 954 (Medical) tokens; the same paper's figure 8 shows about 331,000 for MS-GraphRAG global | measured | GraphRAG-Bench, 2025-06; figures internally inconsistent | "GraphRAG-Bench", arXiv 2506.05690 | sources/F/graphrag-bench-html.md |
| ColPali output is 1,030 vectors of 128 dimensions per page | vendor | Qdrant course; date not in the saved copy | Qdrant, "How ColPali works", https://qdrant.tech/course/multi-vector-search/module-2/how-colpali-works | sources/F/qdrant-colpali.md |
| Current models still struggle with non-textual elements (the abstract names tables, charts and images as visual elements) | measured, abstract only | ViDoRe V3 | arXiv 2601.08620 | sources/F/vidore3.md |

## Permissions and tenancy

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Enforce tenant scope inside the index query, not as a post-retrieval filter, validated server-side; physically separated indexes for high-sensitivity workloads; chunk-level access control | spec | OWASP Top 10 for LLM Applications, 2026 edition (LLM08 in 2025) | OWASP, "LLM09:2026 Vector and Embedding Weaknesses", https://genai.owasp.org/llm2026/llm092026-vector-and-embedding-weaknesses | sources/F/owasp-llm09-2026.md |
| Pinecone: one namespace per tenant gives physical isolation; search costs 1 RU per 1 GB, so filtering a 100 GB namespace costs 100 RUs against 1 RU for a 1 GB tenant namespace; offboarding is one namespace delete | vendor | Pinecone serverless docs, fetched 2026-12-11 | Pinecone, "Implement multitenancy", https://docs.pinecone.io/guides/index-data/implement-multitenancy | sources/F/pinecone-multitenancy.md |
| A shared index filtered at the application layer lets a tenant infer the existence, topic and volume of others' documents from result counts, timing and ranking | spec | OWASP LLM09:2026, risk 1 and scenario 2 | OWASP LLM09:2026 | sources/F/owasp-llm09-2026.md |
| A post-filter returns fewer hits than requested (the source's illustration: `LIMIT 10` with 3 passing) | stated as mechanism, no mark in the reference | Practitioner illustration, not a measurement; pgvector, 2025-10-29 | Alex Jacobs, "The case against pgvector", https://alex-jacobs.com/posts/the-case-against-pgvector | sources/F/pgvector-case.md |
| Correcting an identity mapping does not update stored permissions; call Resync with `options: ["permissions"]` | vendor | Azure AI Search, REST API 2026-10-01, page dated 2026-12-08 | Microsoft, "Document-level access control in Azure AI Search", https://learn.microsoft.com/azure/search/search-document-level-access-overview | sources/F/azure-doc-acl.md |
| Delete embeddings within a bounded time when the source is deleted, verified by reconciliation audits | spec | OWASP LLM09:2026, mitigation 5 | OWASP LLM09:2026 | sources/F/owasp-llm09-2026.md |
| Vec2Text recovers 92% of 32-token text inputs exactly from their embeddings | measured, abstract only | Two embedding models, 2023-10, EMNLP 2023 | Morris et al., "Text embeddings reveal (almost) as much as text", arXiv 2310.06816 | sources/F/vec2text.md |
| ConfusedPilot leaks secret data through the caching mechanism during retrieval in Microsoft 365 Copilot | measured, abstract only | 2024-08 | "ConfusedPilot", arXiv 2408.04870 | sources/F/confusedpilot.md |
| Returning raw similarity scores makes the index a membership oracle | spec | OWASP LLM09:2026, risk 5 and mitigation 4 | OWASP LLM09:2026 | sources/F/owasp-llm09-2026.md |
| Re-embed the corpus when rotating the embedding model; heterogeneous embeddings create exploitable gaps | spec | OWASP LLM09:2026, mitigation 5 | OWASP LLM09:2026 | sources/F/owasp-llm09-2026.md |
| Track provenance for every embedding (source, ingestion time, trust tier, pipeline version) | spec | OWASP LLM09:2026, mitigation 2 | OWASP LLM09:2026 | sources/F/owasp-llm09-2026.md |

## Embeddings and stores

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Training-test overlap inflates scores; RTEB adds private sets (20 languages, at least 1k documents and 50 queries per set, NDCG@10); some models drop between open and private sets | measured | Hugging Face / MTEB maintainers, 2025-10-01 | Hugging Face, "Introducing RTEB", https://huggingface.co/blog/rteb | sources/F/hf-rteb.md |
| Binary with rescoring: mxbai-embed-large-v1 96.45%, nomic-embed-text-v1.5 87.7%, e5-base-v2 74.77% of float32; int8 mxbai 97%; binary 32x smaller, int8 4x | measured | MTEB retrieval subset (15 benchmarks), top 100 with rescore multiplier 4, 2024-03-22 | Hugging Face, "Embedding quantization", https://huggingface.co/blog/embedding-quantization | sources/F/hf-quantization.md |
| Voyage 4 large, standard, lite and nano share one embedding space; query embeddings can come from a different model than document embeddings, and query models can be upgraded without re-vectorising documents | vendor | Voyage AI, 2026-01-15 | Voyage AI, "The Voyage 4 model family", https://blog.voyageai.com/2026/01/15/voyage-4 | sources/F/voyage4.md |
| Gemini Embedding 2 maps text, images, video (up to 120 s), audio and documents into one space; public preview | vendor | Google, 2026-03-10 | Google, "Gemini Embedding 2", https://blog.google/innovation-and-ai/technology/developers-tools/gemini-embedding-2 | sources/F/gemini-embedding-2.md |

## Grounding and citations

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Citations "are guaranteed to contain valid pointers to the provided documents" | vendor | Claude API docs, fetched 2026-12-11 | Anthropic, "Citations", https://platform.claude.com/docs/en/build-with-claude/citations | sources/F/anthropic-citations-docs.md |
| Endex: source hallucinations and formatting issues fell from 10% to 0% (one combined figure) | vendor | One customer quoted by Anthropic; the saved copy shows Published Time 2025-06-23 and an update of 2025-06-30, the research gives 2025-01-23 | Anthropic, "Introducing Citations on the Anthropic API", https://www.anthropic.com/news/introducing-citations-api | sources/F/anthropic-citations-news.md |
| Citations and structured outputs are incompatible (400 error); for structured data with citations, prompt one line per field and parse in code | vendor | Claude API docs, fetched 2026-12-11 | Anthropic, "Citations" | sources/F/anthropic-citations-docs.md |
| When a search fails or returns nothing, return a text block such as "No results found." instead of an error; Claude explains the empty result | vendor | Claude API docs, fetched 2026-12-11 | Anthropic, "Search results", https://platform.claude.com/docs/en/build-with-claude/search-results | sources/F/anthropic-search-results.md |
| Gemma incorrect answers rose from 10.2% (no context) to 66.1% (insufficient context); RAG reduced models' ability to abstain | measured | Google Research, ICLR 2025 paper, blog 2025-05-14 | Google Research, "Deeper insights into RAG: the role of sufficient context", https://research.google/blog/deeper-insights-into-retrieval-augmented-generation-the-role-of-sufficient-context | sources/F/google-sufficient-context.md |
| Sufficiency autorater at least 93% accurate against expert labels on 115 examples; selective generation raised accuracy on answered questions by up to 10% | measured | Same | Same | sources/F/google-sufficient-context.md |
| Up to 57% of citations lack faithfulness (post-rationalisation) | measured, abstract only | 2024-12 | "Correctness is not faithfulness in RAG attributions", arXiv 2412.18004 | sources/F/correctness-not-faithfulness.md |
| Lexis+ AI and Westlaw AI tools each hallucinate between 17% and 33% of the time | measured, abstract only | Preregistered evaluation, 2024-05 | Magesh et al., "Hallucination-free? Assessing the reliability of leading AI legal research tools", arXiv 2405.20362 | sources/F/legal-rag-halluc.md |
| `search_result` blocks: citations disabled by default; all search results in a request must use the same setting; the text block is the minimal citable unit, so split content for finer citations | vendor | Claude API docs, fetched 2026-12-11 | Anthropic, "Search results" | sources/F/anthropic-search-results.md |

## Evaluating retrieval

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Evaluate retrieval first with IR metrics (Recall@k, Precision@k, MRR) on synthetic query-document pairs, then generation with validated judges | converged | Two practitioners with different employers, 2025 | Hamel Husain, "How should I approach evaluating my RAG system?", 2025-06-10, https://hamel.dev/blog/posts/evals-faq/how-should-i-approach-evaluating-my-rag-system.html; Jason Liu, "There are only 6 RAG evals", 2025-05-19, https://jxnl.co/writing/2025/05/19/there-are-only-6-rag-evals/ | sources/F/hamel-rag-eval.md; sources/E/jxnl-6-rag-evals.md |
| Retrieval-fine/generation-wrong and retrieval-insufficient/generation-confident are separate failures that one end-to-end number hides | converged | Google sufficient-context study, post-rationalisation paper, eRAG paper, Husain | Rows in this file | sources/F/google-sufficient-context.md; sources/F/correctness-not-faithfulness.md; sources/F/erag.md; sources/F/hamel-rag-eval.md |
| Query-document relevance labels correlate weakly with downstream RAG performance; eRAG raised Kendall's tau by 0.168 to 0.494 and used up to 50 times less GPU memory | measured, abstract only | v1 2024-04-21; venue not in the saved copy | Salemi and Zamani, "Evaluating retrieval quality in retrieval-augmented generation", arXiv 2404.13781 | sources/F/erag.md |
| Ragas lists context precision, context recall, faithfulness and response relevancy (with noise sensitivity and others) under Retrieval Augmented Generation; the page does not itself split them into retrieval and generation, the reference does so by name only for the context and answer metrics | vendor | Ragas docs, fetched 2026-12-11 | Ragas, "Available metrics", https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/ | sources/F/ragas-metrics.md |
| OpenAI file search does not return search results by default; annotations only, unless `include` requests them | vendor | OpenAI docs, fetched 2026-12-11 | OpenAI, "File search", https://developers.openai.com/api/docs/guides/tools-file-search | sources/F/openai-file-search.md |

## Docs for coding agents

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Next.js 16.2+ includes version-matched docs at `node_modules/next/dist/docs/`; from 16.5 `next dev` creates and updates managed AGENTS.md documentation instructions by default (`agentRules`) | vendor | Next.js docs, fetched 2026-12-11 | Vercel, "Next.js guide: AI agents", https://nextjs.org/docs/app/guides/ai-agents | sources/F/nextjs-ai-agents-guide.md |
| Codex (GPT-5.4, xhigh) solved 63/89 without Context7 and 64/89 with it; called Context7 in 6 of 89 tasks despite an AGENTS.md directive; none of the 6 improved | measured | Terminal-Bench 2.0, one configuration; independent lab; article date not in the saved copy (research gives 2026-04-10) | Marginlab, "Do MCPs actually improve coding agents? Part 1", https://marginlab.ai/blog/do-mcps-improve-coding-agents-part-1 | sources/F/marginlab-mcp.md |
| Of 137,210 domains in Ahrefs server logs, 28% publish llms.txt; in May 2026, 97% of those files received zero requests | measured | Ahrefs data reported in a practitioner post, 2026-07-24 | David Hamilton, "Nobody reads your llms.txt except Claude Code", https://dev.to/david_hamilton/nobody-reads-your-llmstxt-except-claude-code-581d | sources/F/llmstxt-claude-code-logs.md |
| Every Next.js docs page has a plain Markdown version at its `.md` URL, for agents that fetch pages | vendor | Next.js docs, fetched 2026-12-11 | Vercel, "Next.js guide: AI agents" | sources/F/nextjs-ai-agents-guide.md |
| The Claude Code Guide subagent searches docs in its own context and returns only the answer, because loading the docs link pulled large chunks into context | vendor | Claude Code, 2026-04-10 | Anthropic, "Seeing like an agent" | sources/F/seeing-like-an-agent.md |

## Traps

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Embedding failure mode is silent; with filesystem search a wrong answer traces to a command and a file | vendor | Vercel, 2026-03-20 | Vercel, "Build knowledge agents without embeddings" | sources/F/vercel-knowledge-agents.md |
| Over 2,000 experiments on 13 LLMs; Llama-3.1-405b degrades after 32k tokens, GPT-4-0125-preview after 64k | measured | Databricks, 2024-08-12, older models | Databricks, "Long context RAG performance of LLMs", https://www.databricks.com/blog/long-context-rag-performance-llms | sources/F/databricks-longctx.md |
| The dense advantage on code traces to two sources: evaluation choices (chunking files for BM25, counting edited tests as relevant) and queries lacking the code's rare identifiers; the abstract gives no split between them | measured, abstract only | Repo-Premium, 2026-11 | arXiv 2611.20455 | sources/F/arxiv-embeddings-vs-grep.md |
| If the prompt asks for only JSON, the response might contain few or no citations | vendor | Claude API docs, fetched 2026-12-11 | Anthropic, "Search results" | sources/F/anthropic-search-results.md |
| "A client-supplied scope is a suggestion, not a control" | spec | OWASP LLM09:2026, mitigation 1 | OWASP LLM09:2026 | sources/F/owasp-llm09-2026.md |
| Treat "embeddings only" leaks as source-data leaks for breach assessment and notification under GDPR Article 33 and analogous regimes | spec | OWASP LLM09:2026, mitigation 6 | OWASP LLM09:2026 | sources/F/owasp-llm09-2026.md |

## Unmeasured defaults

| Default | Who recommends it |
| --- | --- |
| Report every retrieval metric per query type, and split misses into "not in the corpus" and "in it and not found" | Jason Liu, "Systematically improving RAG applications", 2025-01-24, https://jxnl.co/writing/2025/01/24/systematically-improving-rag-applications (sources/F/jxnl-improving-rag.md); its 70% overall against 5% on one segment is an illustration, not a measurement |

## Derived numbers

None. The reference compares figures as the sources give them.

## Left out

| Finding | Reason |
| --- | --- |
| Self-routing details, Databricks failure patterns by model | Narrow or covered by a clause |
| Dynamic filtering in Claude web search (+11% average, −24% input tokens, BrowseComp figures) | About a vendor's built-in web tool, not a retrieval design choice; reported for tools.md |
| A search tool must tell "no match", "error" and "past the end" apart (Claude Code Grep "No entries at this offset") | Belongs to tools.md (its entry takes 06 §6 search tool results) |
| Unthresholded vector search "never says not here" as a practitioner claim | Marked opinion in the research; kept only as the mechanism next to a vendor threshold |
| PGV: HNSW builds taking 10+ GB RAM for hours; IVFFlat rebuilds | Practitioner opinion; vector-store feature detail |
| Cursor's shared team index with Merkle-tree content proofs (92% clone similarity) | Narrow scope, one vendor's product internals |
| Managed retrieval prices: OpenAI file search $0.10/GB/day past 1 GB; Gemini File Search $0.15 per 1M indexing tokens | Not in this file's spec; prices belong with product tables |
| Cohere Rerank 4 (32K context, Fast and Pro) | Vendor charts only, no figures |
| GraphRAG-Bench earlier result: −13.4% on NQ, +4.5% HotpotQA, 2.3× latency | Second-hand citation inside the paper |
| HippoRAG-v2 best non-long-context system on MemoryAgentBench | Kept only as the 65.1 comparison figure |
| FACTS Grounding benchmark design (1,719 examples, three judges) | Benchmark description, no decision follows from it |
| OpenAI deprecation of text-embedding-3-small | Unverified; no deprecation in the saved page |
| Cursor's 2025 A/B: dissatisfied follow-ups +2.2% without semantic search; code retention +0.3% overall | Second figures of a test already cited |
| Claude Code moving Glob and Grep into Bash with embedded bfs and ugrep | Product detail with no decision attached |
| SE Ranking: 10.13% of 300K domains publish llms.txt | Different sample from the Ahrefs figure; one adoption figure is enough |
| Memory findings in 06 §2.6 | memory.md |

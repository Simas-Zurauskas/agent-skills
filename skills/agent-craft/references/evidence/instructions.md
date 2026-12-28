# Evidence for instructions.md

One row per sourced claim, in the order the claims appear in [../instructions.md](../instructions.md). "Saved
copy" is a path under `~/dev/ai/SKILLS/_research/ai-systems-v2/`. Rows marked "checked 2026-12-01" come from
the evidence.md of the previous version and keep its wording of finding, scope and source.

## Where an instruction goes

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| An instruction needed partway through a conversation is appended as a message, not edited into the system prompt: Anthropic appends a `{"role": "system"}` message; OpenAI recommends an append-only pattern and lists append alternatives to prefix changes | converged | Anthropic and OpenAI API docs, live on 2026-12-11 | Anthropic, "Mid-conversation system messages and tool changes", platform.claude.com/docs/en/build-with-claude/mid-conversation-system-messages; OpenAI, "Keep the prefix unchanged", developers.openai.com/api/docs/guides/keep-prefix-unchanged | sources/A/a_midconv_sys.md; sources/A/o_keepprefix.md |
| From GPT-6.2, top-level `instructions` in the Responses API are appended after `input`; to make reusable instructions eligible for caching, put them in a `developer` message as the first item in `input`; use `instructions` for guidance that applies only to the current request | vendor | GPT-6.2 Astra and later, Responses API; live doc 2026-12-11 | OpenAI, "GPT-6.2 Astra guide", developers.openai.com/api/docs/guides/latest-model/gpt-6.2-astra | sources/A/o_gpt62.md |

## What earns a line

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Two questions for anything in an instruction file: could the agent find this by reading the code, and would it actually go and look? If both are yes, leave it out | vendor | Guidance | Claude Code best practices, code.claude.com/docs/en/best-practices | checked 2026-12-01 |
| Codebase overviews in those files did not help agents find the relevant files faster | measured | Coding benchmarks, mostly Python | Gloaguen et al., "Evaluating AGENTS.md", arXiv 2602.11988 | checked 2026-12-01 |
| Context files written by a model lowered task success in 5 of 8 settings and raised cost by 20% to 23%. Files written by developers gained 2.4% on average, not statistically significant, and also cost more | measured | Coding benchmarks, mostly Python. The drops are not statistically significant either; the cost rise is | Same | checked 2026-12-01 |
| What a file mentions gets used: `uv` ran 1.6 times per task when named, under 0.01 when not | measured | Same | Same | checked 2026-12-01 |
| Best of 30 configurations (Claude Fable 5, max reasoning) passes 36.2% of trials, most frontier configurations below 25%; failures: a request overrides the policy, a check is run and its result ignored, rules lost over long horizons, false reports of compliance | measured | 65 synthetic office tasks, handbooks of 20 to 124 pages, strict grading (every criterion met), four trials each | "HANDBOOK.md", 2026, https://arxiv.org/abs/2607.25398 | sources/K/handbook-md-paper.md |
| About 5% of path claims not found, an estimated 2.2% real errors; 33 of 184 dependency rules (18%) broken on the day they were written, nearly all stayed broken | measured | 41,090 path claims in 3,602 context files, 3,346 open-source projects | "Does the Agent's Map Match the Territory?", 2026-11-23, https://arxiv.org/abs/2611.29916 | sources/K/map-territory.md |

## Wording

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| How a policy is worded changes whether it is followed. On one current model: direct statement 78.0%, statement with a reason 77.2%, "never" form 70.7%, "if you..." form 64.2%. On a smaller model: 71.6, 49.4, 17.3 and 35.6% | measured | One policy, one benchmark, a short paper under review. On the larger model only the conditional form is significantly lower | Tsuchida et al., "Do Coding Agents Follow AGENTS.md?", arXiv 2611.04367 | checked 2026-12-01 |
| "Never" is read as absolute: write "ask for approval before deleting files" | vendor | Stated for Claude Fable 5.2 | Claude Fable 5.2 prompting guide, platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-fable-5-2 | checked 2026-12-01 |
| Emphasis such as CRITICAL or MUST makes tools and skills over-trigger; write "Use this tool when..." | vendor | Stated for Claude Opus 4.5 and 4.6 | Claude prompting best practices, platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices | checked 2026-12-01 |
| "If you keep adding emphasis to a CLAUDE.md line and Claude still misses it, that's a sign the line belongs in a hook" | vendor | Guidance | Claude Code best practices | checked 2026-12-01 |
| A reason did not raise compliance; on the smaller model the form with a reason was followed less (71.6% direct against 49.4% with a reason) | measured | As the Tsuchida row | Tsuchida et al., arXiv 2611.04367 | checked 2026-12-01 |
| The best models hold near-perfect compliance to roughly 150 instructions, then decline; the best reached 68% at 500. Earlier instructions are favoured | measured | Synthetic keyword-inclusion task, 2025 models | Jaroslawicz et al., "How Many Instructions Can LLMs Follow at Once?", arXiv 2507.11538 | checked 2026-12-01 |
| After compaction only the first 5,000 tokens of each invoked skill are re-attached; guidance meant for the whole task should be worded that way | vendor | Claude Code; the cap is configurable | Claude Code skills docs, code.claude.com/docs/en/skills | checked 2026-12-01 |
| A system-prompt line limiting response length caused a 3% drop on one evaluation for two models and was reverted | measured | The vendor's own product | Anthropic, "An update on recent Claude Code quality reports", 2026-04-23 | checked 2026-12-01 |
| Thinking blocks fail a prefix check that covers `system`, `tools` and every earlier message; if any changes, the request can get a 400 error, so only add to a conversation | converged | Claude models that run the prefix check; live doc 2026-12-11 | Anthropic, "Preserved thinking", platform.claude.com/docs/en/build-with-claude/preserved-thinking | sources/A/a_preserved_thinking.md |
| From GPT-6.2 the Responses API drops reasoning items after mid-conversation edits to the history; keep the prefix unchanged to preserve reasoning and caching | converged | GPT-6.2 Astra and later; live doc 2026-12-11 | OpenAI, "GPT-6.2 Astra guide" | sources/A/o_gpt62.md |

### Where vendors differ, as of 2026-12

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Claude Opus 4.5 and 4.6 are more responsive to the system prompt; prompts designed to reduce under-triggering may now over-trigger; replace "CRITICAL: You MUST use this tool when..." with "Use this tool when..." | vendor | Stated for Opus 4.5 and 4.6; live doc 2026-12-11 | Anthropic, "Prompting best practices", platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices | sources/A/a_pbp.md |
| Boosters (IMPORTANT, MUST, CRITICAL) are a secondary, uncalibrated effort signal; avoid them | vendor | Claude models as of 2026-12-08 | Anthropic, "Unhobbling agent harnesses", claude.dev/blog/unhobbling-agent-harnesses/, 2026-12-08 | sources/A/a_blog_unhobbling.md |
| Gemini guide: place essential constraints, persona and output format in the System Instruction or at the very beginning of the prompt; its evaluated agentic system instruction uses "critical instructions" and "must" with bold | vendor | Gemini 3: the guidance and the templates sit in the guide's Gemini 3 section, which does not name Gemini 4; live doc 2026-12-11 | Google, "Prompt design strategies", ai.google.dev/gemini-api/docs/prompting-strategies | sources/A/g_prompting.md |
| GPT-6 Astra is more likely to ask for clarification where earlier models would make assumptions | vendor | GPT-6 Astra; live doc 2026-12-11 | OpenAI, "GPT-6 Astra guide", developers.openai.com/api/docs/guides/latest-model/gpt-6-astra | sources/A/o_gpt6.md |
| Strong "ask first" language written for earlier models: Astra "could take it too seriously and may stop work where you'd actually be happy for it to continue". Define completion before starting. Give permission for a safe workflow: "Run them, fix failures caused by the requested change, and rerun affected tests without asking for approval at each step" | vendor | GPT-6 Astra; undated blog, current lineup | OpenAI, "Rethinking skills and prompts for GPT-6 Astra", developers.openai.com/blog/rethinking-skills-and-prompts-for-gpt-6-astra | sources/A/o_blog_rethinking.md |
| GPT-6.2 Astra is more concise and direct by default than earlier models; when migrating, revisit instructions like "be concise" | vendor | GPT-6.2 Astra; live doc 2026-12-11 | OpenAI, "GPT-6.2 Astra guide" | sources/A/o_gpt62.md |
| Sonnet 5.5 is trained to resist indirect injection and sometimes treats a genuine user message after a tool result, or inside `tool_result`, as possible injection. A harness countdown after every tool result or per-step instructions can cause this. Never put user text inside `tool_result`; deliver mid-turn input as a text block after the last `tool_result`; keep notices in a separate system message; in interactive sessions do not add your own countdown after tool results; stop reminders after the second or third | vendor | Claude Sonnet 5.5; live doc 2026-12-11 | Anthropic, "Prompting Claude Sonnet 5.5", platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-sonnet-5-5 | sources/A/a_sonnet55.md |
| Haiku 5.5 is trained to resist injection through tool results; the same three placement rules | vendor | Claude Haiku 5.5; live doc 2026-12-11 | Anthropic, "Prompting Claude Haiku 5.5", platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-haiku-5-5 | sources/A/a_haiku55.md |

## Examples

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Reasoning models: "Try zero shot first, then few shot if needed"; examples must align very closely with the instructions | vendor | OpenAI reasoning models (o-series era doc, live 2026-12-11) | OpenAI, "Reasoning best practices", developers.openai.com/api/docs/guides/reasoning-best-practices | sources/A/o_reason_bp.md |
| "A few well-crafted examples" steer format, tone and structure; make them relevant, diverse and structured | vendor | Claude; live doc 2026-12-11 | Anthropic, "Prompting best practices" | sources/A/a_pbp.md |
| "With our newest models, we've found that giving examples actually constrains them to a certain exploration space"; put tool instructions in tool descriptions | vendor | Claude 5 generation, tool use | Anthropic, "The new rules of context engineering for Claude 5 generation models", claude.dev/blog/the-new-rules-of-context-engineering-for-claude-5-generation-models/, 2026-07-24 | sources/A/a_newrules_ctx.md |
| Adding more exemplars consistently degraded accuracy of reasoning LLMs | measured | DeepSeek-R1 traces as demos; models of 2025. Abstract only | arXiv 2509.23196, "From Harm to Help", 2025-09-27 | sources/A/p_2509.23196.md |
| For recent strong models (Qwen2.5), CoT exemplars did not improve reasoning over zero-shot CoT; their main function is aligning the output format | measured | Maths tasks, Qwen2.5 series. Abstract only | arXiv 2506.14641, "Revisiting Chain-of-Thought Prompting", updated 2026-01-08 | sources/A/p_2506.14641.md |
| Excessive domain-specific examples can degrade performance in certain LLMs | measured | GPT-4o, GPT-3.5-turbo, DeepSeek-V3, Gemma-3, LLaMA-3.x, Mistral; requirement classification. Abstract only | arXiv 2509.13196, "The Few-shot Dilemma", updated 2026-07-26 | sources/A/p_2509.13196.md |
| "We recommend to always include few-shot examples in your prompts" | vendor | Gemini; live doc 2026-12-11 | Google, "Prompt design strategies" | sources/A/g_prompting.md |

## Length and one home

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Target under 200 lines per CLAUDE.md file | vendor | Guidance | Claude Code memory docs, code.claude.com/docs/en/memory | checked 2026-12-01 |
| The best models hold near-perfect compliance to roughly 150 instructions, then decline | measured | Synthetic keyword-inclusion task, 2025 models | Jaroslawicz et al., arXiv 2507.11538 | checked 2026-12-01 |
| Codex caps the combined instruction chain at 32 KiB by default (configurable via `project_doc_max_bytes`) and truncates past that limit | vendor | OpenAI Codex default, as reported from Codex's documentation | AAIF, "Measuring AGENTS.md: what five runs show that one doesn't", aaif.io/blog/measuring-agents-md-what-five-runs-show-that-one-doesn-t, 2026-07-22 | sources/C/aaif-agentsmd-benchmark.md |
| One large AGENTS.md failed. A file of about 100 lines used as a table of contents over a docs folder worked, with rules enforced by linters whose error messages tell the agent how to fix the problem | converged | One team building a product almost entirely with agents | OpenAI, "Harness engineering", openai.com/index/harness-engineering/, 2026-02-11 | checked 2026-12-01 |
| Anthropic recommends a lightweight CLAUDE.md that spends most tokens on gotchas, with progressive disclosure: put, for example, verification instructions in a skill referenced from CLAUDE.md; Claude Code moved its own verification and code review into skills | vendor | Claude Code and Claude 5 generation models, 2026-07-24; with the OpenAI row this makes the "map, not a manual" rule converged | Anthropic, "The new rules of context engineering for Claude 5 generation models", 2026-07-24 | sources/A/a_newrules_ctx.md |
| Rules as checks: OpenAI's linters (row above) and Anthropic's "the line belongs in a hook" (Wording) are the two employers behind the converged mark; the error-message detail is OpenAI's alone | converged | As the two rows | As the two rows | As the two rows |
| Told of one broken call in four, Haiku 4.5 fixed only that one in four of five runs | measured | One pull request; with no finding it repaired all four in five of five. The author's company sells the checker | Wynter, "Fixed or Deleted?", arXiv 2611.29162, v2 2026-11-25, https://arxiv.org/abs/2611.29162 | agent-evals-harness/sources/M/fixed-or-deleted.md, L56, L112 |
| Instruction text kept in three places drifted apart | field | The owner's systems | lessons.md | checked 2026-12-01 |

## Specs

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Mean IF50 (half semantic faithfulness, half module reuse, 0 to 1) was 0.530 with the whole paper in one prompt and 0.414 when the design came over a script of about 60 requests on Claude Code (p=0.0003, 16 of 20 papers); 0.550 and 0.479 on Codex (p=0.012, 14 of 20) | measured | 20 machine-learning papers, 371 components, 80 runs, so one per paper, platform and condition. Synthetic scripts, LLM judge calibrated on 120 pairs. The one-prompt arm read the paper itself, which the other arm never saw. On Codex the loss was in module reuse only | "SLUMP", arXiv 2603.17104, v1, 2026-03-17, arxiv.org/html/2603.17104 | sources/J/slump.md |
| "Interview me until you could write the spec, then write it to SPEC.md"; "Once `SPEC.md` exists, start a fresh session to build from it, so the build begins with a clean context and a written definition of done" | vendor | Claude Code guidance, read 2026-12-28 | Claude Code best practices, code.claude.com/docs/en/best-practices | sources/J/cc.md |
| "Lite spec (default)": short behaviour-first requirements, clear scope and non-goals, a few concrete acceptance checks. Full spec for cross-team or cross-repo changes, API or contract changes, migrations, security or privacy, and costly ambiguity. "Most changes should stay in Lite mode" | converged | OpenSpec's own documentation; with the next row, two employers advise sizing the spec to the change. The list of cases is OpenSpec's alone | OpenSpec, docs/concepts.md at commit e062b95, github.com/Fission-AI/OpenSpec | sources/J/openspec.md |
| Kiro turned a small bug into 4 user stories with 16 acceptance criteria, "like using a sledgehammer to crack a nut"; a tool should offer different workflows "for different sizes and types of changes" | converged | One practitioner's trial of three tools, 2025-10 | Böckeler (Thoughtworks), "Understanding Spec-Driven-Development: Kiro, spec-kit, and Tessl", 2025-10-15, martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html | sources/J/bockeler.md |
| "Knowledge that lives in Google Docs, chat threads, or people's heads are not accessible to the system" | vendor | One team building a product almost entirely with agents. An agent with a connector can read a linked document | OpenAI, "Harness engineering", openai.com/index/harness-engineering/, 2026-02-11 | sources/J/oai.md |
| Of 212 pairs whose scenario a later test edit contradicted, 69.8% still had an unchanged scenario at the cutoff. The jury reported such contradictions in 10.1% of 2,258 pairs with a later test edit. The authors advise linking scenarios to their tests and updating the scenario in the commit that contradicts it | measured | 257 public OpenSpec repositories; the pair figures are Python and TypeScript only (Java: none reported). A three-model jury decided; the authors confirmed 60 of 98 sampled (61%) | Mehboob and Noller, arXiv 2612.40537, v1, 2026-12-24, arxiv.org/html/2612.40537 | sources/J/decay.md |
| Two tasks asked for in chat changed how a feature saved its data; neither was on the feature's index page, and the later ticket for the feature named neither | field | One project whose index is built from tickets, read 2026-12-28 | [lessons.md](../lessons.md), Changing instructions | none |

## Editing a live instruction

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| A stop hook warned about unpushed commits while the instructions forbade that push; about 21 runs spent extra turns on the conflict | field | The owner's systems | lessons.md | checked 2026-12-01 |
| Cautions piled up in memory and instruction files cause needless approval requests, mostly when several agents work together | vendor | Stated for Claude Fable 5.2 | Claude Fable 5.2 prompting guide | checked 2026-12-01 |
| A rule against converging did not change builds; a script that dealt the starting constraints did | field | The owner's systems | lessons.md | checked 2026-12-01 |
| A long prompt was improved over several rounds. Each round's fixes added machinery that bred its own defects, until one consolidation removed them, 313 lines down to 285. When you are fixing your fixes, delete the mechanism instead of patching its seams | field | The owner's systems | lessons.md | checked 2026-12-01 |

## The removal pass

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| The claude-api skill has `prompt-audit` and `harness-audit` commands that find text written for an older model | vendor | Claude Code, 2026-12 | Anthropic, "Unhobbling agent harnesses", 2026-12-08 | sources/A/a_blog_unhobbling.md |
| "Ask GPT-6 Astra to do an audit based on what was discussed in this article" | vendor | GPT-6 Astra | OpenAI, "Rethinking skills and prompts for GPT-6 Astra" | sources/A/o_blog_rethinking.md |
| Opus 4.8 to Opus 5.5: the move at low effort cut cost about 18%; prompt-audit cut a further 9%, to about 25% below the start | measured | Anthropic's internal 44-ticket support benchmark; "treat it as an example" | Anthropic, "What a task costs on Opus 5.5", claude.dev/blog/what-a-task-costs-on-opus-5-5/, 2026-09-25 | sources/A/a_blog_task_cost.md |
| Opus 4.8 to Opus 5: after the audit prompts cost 14% less on Opus 5 than before it, and Opus 5 resolved 97% of tickets, up from 92% | measured | Anthropic-constructed set of 44 tickets, deterministic grading, early August 2026; accuracy gain 95% CI 3 to 8 points | Anthropic, "Optimizing for cost and intelligence", platform.claude.com/docs/en/about-claude/models/optimizing-for-cost-and-intelligence, ref. 14 | sources/A/a_cost_intel.md |
| Eight planted anti-patterns (five prompt, three harness), each audited separately: cost per ticket fell about 23%, accuracy rose about 0.8 points; "treat this as illustrative" | measured | Anthropic's toy support-desk benchmark; model not stated | Anthropic, "Unhobbling agent harnesses", 2026-12-08 | sources/A/a_blog_unhobbling.md |
| On Opus 5, removing "verify twice" cut cost per ticket by a third; removing "be maximally thorough" almost as much; removing the retired thinking setting, contradictory rules and hand-rolled scratchpad each restored 7 to 11 points of accuracy | measured | As the Opus 5 row | Anthropic, "Optimizing for cost and intelligence", ref. 14 | sources/A/a_cost_intel.md |
| "Be extra careful on every ticket" raised cost about 11% per ticket | measured | Anthropic's support-desk benchmark; model not stated | Anthropic, "Unhobbling agent harnesses", 2026-12-08 | sources/A/a_blog_unhobbling.md |
| Explicit verification instructions cause over-verification and should be removed | vendor | Stated for Claude Opus 5 | Claude Opus 5 prompting guide, platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5 | checked 2026-12-01 |
| "More advanced models, starting with the Opus 5 release, began to check their own work without being asked"; Anthropic recommends removing verification ritual instructions | vendor | Claude models from Opus 5 on; blog of 2026-12-08 | Anthropic, "Unhobbling agent harnesses", 2026-12-08 | sources/A/a_blog_unhobbling.md |
| A ritual telling Opus 5.5 to look an order up again after any refund or escalation raised cost about 23% per ticket with no gain in performance | measured | Opus 5.5, 44 tickets, Anthropic's toy support-desk benchmark | Anthropic, "Unhobbling agent harnesses", 2026-12-08 | sources/A/a_blog_unhobbling.md |
| At low effort Sonnet 5.5 sometimes reports a change as done without running a check that exercises it; a verify paragraph makes skipped checks rare with no measurable change in quality | vendor | Claude Sonnet 5.5, agentic coding, low effort | Anthropic, "Prompting Claude Sonnet 5.5" | sources/A/a_sonnet55.md |
| At low and medium effort Haiku 5.5 sometimes reports a code change as done without running a check; the verify paragraph raised checking and performance at more tokens | vendor | Claude Haiku 5.5, coding agents, low and medium effort | Anthropic, "Prompting Claude Haiku 5.5" | sources/A/a_haiku55.md |
| "Claude sometimes acts as if its actions succeeded without explicitly checking their results"; prompt it to take a screenshot after each step and evaluate the outcome | vendor | Computer-use tool docs listing Opus 5.5, Fable 5.2, Sonnet 5.5, Haiku 5.5; live 2026-12-11 | Anthropic, "Computer use tool", platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool | sources/I/anthropic-computer-use-docs.md |
| Telling the model to audit its progress claims against actual tool results "nearly eliminated fabricated status reports" | vendor | Stated for Claude Fable 5 | Claude Fable 5 prompting guide | checked 2026-12-01 |
| The model "delegates to subagents more readily than prior models", and delegation multiplies cost and time on small tasks | vendor | Stated for Claude Opus 5 | Claude Opus 5 prompting guide | checked 2026-12-01 |
| Removing a large visible token budget lowered cost with equal performance | vendor | Stated for Claude Fable 5.2; coding tasks at high effort | Claude Fable 5.2 prompting guide | checked 2026-12-01 |
| A 6,000-token budget for a 12-ticket shift with a countdown resolved 37 of 90 late-shift tickets (41%), against 90 of 90 with the same countdown from 40,000 tokens; nothing enforced the limit | measured | Anthropic's toy support-desk benchmark, model not stated; late shift is the last five tickets over 18 shifts | Anthropic, "Unhobbling agent harnesses", 2026-12-08 | sources/A/a_blog_unhobbling.md |
| In interactive sessions do not add your own token or budget countdown after tool results | vendor | Claude Sonnet 5.5 | Anthropic, "Prompting Claude Sonnet 5.5" | sources/A/a_sonnet55.md |
| Asking the model to reproduce its reasoning can trigger a refusal | vendor | Stated for Claude Fable 5.2 | Claude Fable 5.2 prompting guide | checked 2026-12-01 |
| Cautions piled up in memory and instruction files cause needless approval requests, mostly when several agents work together; "never" is read as absolute | vendor | Stated for Claude Fable 5.2 | Claude Fable 5.2 prompting guide | checked 2026-12-01 |
| A system-prompt line limiting response length caused a 3% drop and was reverted | measured | The vendor's own product | Anthropic, 2026-04-23 | checked 2026-12-01 |
| Claude Code's system prompt was cut by more than 80% for the next model generation with no measurable loss on coding evaluations | vendor | The vendor's own product and evals | Anthropic, "The new rules of context engineering for Claude 5 generation models", 2026-07-24 | checked 2026-12-01 |

## Where prompts are kept

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| The `/v1/prompts` endpoint and reusable prompt objects shut down on 2026-11-30; move prompt content into application code, with versioning in the repo through commits, PR review and tests or evals | vendor | OpenAI API | OpenAI, "Migrate from prompt objects", developers.openai.com/api/docs/guides/prompting/migrate-from-prompt-object | sources/A/o_migr_promptobj.md |
| The dashboard prompt optimizer shut down on 2026-11-30; keep prompts in code and evaluate with Promptfoo | vendor | OpenAI API | OpenAI, "Improve prompts with evaluations", developers.openai.com/api/docs/guides/prompt-optimizer | sources/A/o_optimizer.md |
| Non-technical team members update prompts in the UI and the application fetches the latest version, without a deployment | vendor | Langfuse; live doc 2026-12-11 | Langfuse, "Prompt management", langfuse.com/docs/prompt-management | sources/A/t_langfuse_prompts.md |
| Changes made in the UI take effect immediately without redeploying the application | vendor | Braintrust; live doc 2026-12-11 | Braintrust, "Use prompts in code", braintrust.dev/docs/guides/functions/prompts | sources/A/t_braintrust_prompts.md |
| 20 to 100 examples optimal; 500 samples: performance drops 2%, prompts 75% longer, 10 times the compute; small reflection models (GPT-4o-mini) fail completely | measured | GEPA on one Decagon production classifier (binary classification with a reasoning trace); baseline 50 training and 50 validation examples, reflection model GPT-4.1; the 500-sample prompt growth is measured from 50 samples; Decagon says the 20-example sufficiency is specific to its problem | Decagon, "Optimizing GEPA for production", decagon.ai/blog/optimizing-gepa-for-production, 2026-03-25 | sources/A/x_decagon_gepa.md |
| Two tuned harnesses still helped on other models | measured | One tuned on GPT-5.4 (+7.3 points) gained 2.3 to 10.1 on five other models. One for retrieval gained 4.7 on average on five unseen models against no retriever, 1.3 against BM25. Both by the methods' authors | "Agentic Harness Engineering", arXiv 2604.25850, v5 2026-11-22, https://arxiv.org/abs/2604.25850 ; "Meta-Harness", arXiv 2603.28052, 2026-03, https://arxiv.org/abs/2603.28052 | agent-evals-harness/sources/P/ahe.md, L218-242; agent-evals-harness/sources/P/meta-harness.md, L237, L247, L253 |
| One tuned prompt lost to a hand-written one in three of six cases on other models | measured | GEPA prompt tuned on DeepSeek-V3.2; it tied two cases and won one. Science questions, workshop paper | "Beyond the Answer", arXiv 2603.28038, 2026-03-30, https://arxiv.org/abs/2603.28038 | agent-evals-harness/sources/P/gepa-transfer-science.md, L122-140 |

## Memory

No claims; pointer to memory.md.

## Unmeasured defaults

- **Zero to three examples, starting with none on a reasoning model.** The plan's resolution of the vendor
  disagreement (OpenAI: zero-shot first; Anthropic: "a few"; Google: always). No source names three.
- **Version the prompt with model, effort, output limit, output format and tool list as one unit.** Research
  file 01 §2.8, marked as opinion and drawn from the audit findings. OpenAI's migration guide asks teams to
  recreate each prompt version "including its variables, message roles, and model settings", which supports
  part of it.

- **Mark who each requirement comes from.** The practice in the owner's ticketless projects, where the task
  record marks criteria the agent wrote. Not compared with leaving them unmarked.
  The four cases under it (a request that departs from a linked spec, sources that disagree, a link that cannot
  be opened, a source that changed) are design decisions from a review of three projects, not measured.

## Derived numbers

- "Three of six cases" for the tuned prompt: counted from the paper's table (three lost, two tied, one won).

## Left out

- Eisele's advice to remove most of a spec once the change ships (O'Reilly Radar, 2026-08-17): one author's
  opinion with no measurement; the spec-decay study supports a choice, not deletion.
- "Error reductions of up to 50%" from written specs (arXiv 2602.00180): cited there from other work, not checked.

- GEPA beat GRPO by 6% on average over six tasks and MIPROv2 by over 10%: abstract only, and the 6% is
  against an RL method, not against an unoptimised prompt; dropped as a headline.
- OpenAI's recommended order for a developer message (identity, instructions, examples, context): not in the
  part 2 entry; general advice.
- Anthropic and Google agree on long material first and the question last: general advice a strong engineer
  would follow.
- `text.verbosity` changes OpenAI's hidden system content, so changing it mid-conversation costs a cache write:
  belongs to context.md. Placed in context.md, The conversation is append-only.
- Haiku 5.5 chatbots need a system-prompt adherence paragraph: the paragraph itself was stripped from the
  saved copy.
- GPT-6.3 Astra guide: remove broad instructions on formatting, coding style and frontend design one at a time:
  cut for length (vendor-only clause).
- GPT-6 Astra tests on its own, so old "run the tests" lines cause unnecessary testing: cut for length
  (vendor-only clause).
- OpenAI: point to docs by when they apply, not "read all of these before every edit": cut for length.
- Fable 5.2 guide: an approval rule listing "sending messages to people outside this conversation" held back
  about half of routine requests to colleagues: belongs to approvals.md. Placed in approvals.md, When nobody is there to answer.
- A registry edit that reaches a running session invalidates its cache: marked opinion in the research.
- Anthropic's prompt generator and improver pages redirecting to best practices: no saved copy states it.
- Per-model prompt templates and sampling parameters: left out by the plan.

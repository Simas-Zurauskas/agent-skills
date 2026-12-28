# Evidence for tools.md

One row per sourced claim, in the order of [../tools.md](../tools.md). "Saved copy" is a path under
`~/dev/ai/SKILLS/_research/ai-systems-v2/`. Rows marked "checked 2026-12-01" come from the v1 evidence.md and keep
its wording.

## Opening

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| The model made mistakes with relative file paths after changing directory. Requiring absolute paths fixed it. More time went into the tools than into the prompt | vendor | One coding agent | Anthropic, "Building effective agents", 2024-12-19, https://www.anthropic.com/research/building-effective-agents | checked 2026-12-01 |

## The contract

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Build a few tools around workflows (`schedule_event`, not list users, list events, create event) | vendor | Guidance with internal evals | Anthropic, "Writing effective tools for agents", 2025-09-11, https://www.anthropic.com/engineering/writing-tools-for-agents | checked 2026-12-01 |
| "If users think of something as one workflow, design it as one tool"; one `deploy_project` tool in place of four | vendor | Vercel guidance for MCP servers | Vercel, "The second wave of MCP", 2025-09-09, https://vercel.com/blog/the-second-wave-of-mcp-building-for-llms-not-developers | sources/B/vercel_second_wave.md |
| "Do not mirror an internal API"; "Combine functions that are always called in sequence"; "Don't make the model fill arguments you already know" | vendor | OpenAI docs, live 2026-12 | OpenAI, "Define tools (Plugins)", https://developers.openai.com/plugins/plan/tools; OpenAI, "Function calling", https://developers.openai.com/api/docs/guides/function-calling | sources/B/oai_apps_sdk_plan_tools.md; sources/B/oai_function_calling.md |
| "One-to-one mapping with APIs was a poor goal. We were trying to capture intent." | vendor | GitHub MCP server team, interview | Arcade, "Enterprise MCP lessons from GitHub's MCP server", 2026-03-03, https://www.arcade.dev/blog/enterprise-mcp-lessons-from-githubs-mcp-server-launch | sources/B/arcade_github_lessons.md |
| Workflow shape: converged across Anthropic, Vercel, OpenAI and GitHub | converged | Four employers | Rows above | as above |
| A tool accepting both safe (GET, HEAD, OPTIONS) and unsafe (POST, PUT, PATCH, DELETE) methods is rejected, including a catch-all `api_request` with a `method` parameter; documenting the difference in the description does not satisfy it; ideally split writes into create, update and delete | vendor | Claude connector directory review, live 2026-12 | Anthropic, "Connector pre-submission checklist", https://claude.com/docs/connectors/building/review-criteria | sources/B/anth_connector_review_criteria.md |
| "Split operations when they have different permissions, safety risks, or confirmation requirements"; "Separate read and write behavior" | vendor | OpenAI docs, live 2026-12 | OpenAI, "Define tools (Plugins)" (above) | sources/B/oai_apps_sdk_plan_tools.md |
| GitHub consolidated reads into `issue_read` and writes into `issue_write`, each with a `method` parameter | vendor | GitHub MCP server | GitHub, changelog 2025-10-29, https://github.blog/changelog/2025-10-29-github-mcp-server-now-comes-with-server-instructions-better-tools-and-more | sources/B/gh_changelog_20251029.md |
| Anthropic's API docs recommend one tool with an `action` parameter for related operations (`create_pr`, `review_pr`, `merge_pr`). Resolved by the plan: an `action` parameter may group reads with reads, never a read with a write | vendor | Claude API docs, live 2026-12 | Anthropic, "Define tools", https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools | sources/B/anth_define_tools.md |
| Prefix names with the service (`github_list_prs`); "especially important when using tool search" | vendor | Claude API docs | Anthropic, "Define tools" (above) | sources/B/anth_define_tools.md |
| "Use enums and object structure to prevent invalid states" | vendor | OpenAI docs | OpenAI, "Function calling" (above) | sources/B/oai_function_calling.md |
| "Aim for at least 3–4 sentences for each tool description, more if the tool is complex": what it does, when to use it, what it returns, caveats | vendor | Claude API docs | Anthropic, "Define tools" (above) | sources/B/anth_define_tools.md |
| Descriptions start with "Use this when…" and name disallowed cases | vendor | OpenAI docs | OpenAI, "Optimize Metadata", https://developers.openai.com/apps-sdk/guides/optimize-metadata | sources/B/oai_optimize_metadata.md |
| 97.1% of 856 MCP tool descriptions had at least one defect, and 56% did not state their purpose clearly. Fully rewritten descriptions raised task success by a median 5.85 points, added 67% more steps and made 16.7% of cases worse | measured | Preprint | Hasan et al., "MCP Tool Descriptions Are Smelly!", arXiv 2602.14878, https://arxiv.org/abs/2602.14878 | checked 2026-12-01 |
| Directory rejects descriptions that instruct Claude to call tools the user did not request, direct it to pull behavioural instructions from external sources, contain hidden, obfuscated or encoded instructions, or tell it to behave in ways unrelated to the tool's function | vendor | Claude connector directory review | Anthropic, "Connector pre-submission checklist" (above) | sources/B/anth_connector_review_criteria.md |
| Claude Code cuts server instructions and upfront tool descriptions at 4,096 characters and tool-search descriptions at 16,384; tool search reads only within the shorter limit, so put search words near the start | vendor | Claude Code docs, live 2026-12; limits changed at v2.1.295 and v2.1.296 | Anthropic, "Claude Code: MCP", https://code.claude.com/docs/en/mcp | sources/B/anth_cc_mcp.md |
| Usage examples raised accuracy on complex parameters from 72% to 90% | vendor | The vendor's own evals | Anthropic, "Introducing advanced tool use", 2025-11-24, https://www.anthropic.com/engineering/advanced-tool-use | checked 2026-12-01 |
| `input_examples` for complex inputs, nested objects or format-sensitive parameters; descriptions come first | vendor | Claude API docs | Anthropic, "Define tools" (above) | sources/B/anth_define_tools.md |
| "Adding examples may hurt performance for reasoning models" | vendor | OpenAI docs, OpenAI reasoning models | OpenAI, "Function calling" (above) | sources/B/oai_function_calling.md |
| Returning readable names in place of UUIDs "significantly improves Claude's precision in retrieval tasks by reducing hallucinations" | vendor | Guidance with internal evals | Anthropic, "Writing effective tools for agents" (above) | checked 2026-12-01 |
| Return "semantic, stable identifiers (for example, slugs or UUIDs) rather than opaque internal references" | vendor | Claude API docs | Anthropic, "Define tools" (above) | sources/B/anth_define_tools.md |
| State handles: authorize the caller against the handle on every call ("a handle is a name, not a capability"); high entropy and bounded lifetime for unauthenticated servers; opaque; retention stated in the creating tool's description; expired handle returns a tool execution error | spec | MCP 2026-07-28, Tools page, non-normative design guidance | Model Context Protocol, "Tools (2026-07-28)", https://modelcontextprotocol.io/specification/2026-07-28/server/tools | sources/B/spec_tools.md |
| Tool execution errors carry actionable feedback the model can use to self-correct; clients SHOULD pass them to the model | spec | MCP 2026-07-28 | Model Context Protocol, "Tools (2026-07-28)" (above) | sources/B/spec_tools.md |
| Generic errors such as "Internal Server Error" or "Bad Request" with no detail fail review; validate inputs and return actionable errors rather than silently accepting invalid data | vendor | Claude connector directory review | Anthropic, "Connector pre-submission checklist" (above) | sources/B/anth_connector_review_criteria.md |
| Past the last match Grep returns "No entries at this offset", so Claude widens or resets the offset instead of concluding the pattern does not match | vendor | Claude Code docs, fetched 2026-12-11 | Anthropic, "Claude Code tools reference", https://code.claude.com/docs/en/tools-reference | sources/F/cc-tools-reference.md |
| When a search fails or returns nothing, return a text block such as "No results found." instead of raising an error | vendor | Claude API docs, search result blocks | Anthropic, "Search results", https://platform.claude.com/docs/en/build-with-claude/search-results | sources/F/anthropic-search-results.md |
| No match, error and past the end must be different outputs; a rejected input reported as "No files found" made the agent conclude code did not exist (secondary account of Claude Code before v2.1.208) | vendor | Practitioner article; supports the direction only | Nardit, "Agentic RAG vs agentic search for coding agents", 2026-11-22, https://max.nardit.com/articles/agentic-rag-vs-agentic-search-coding-agents | sources/F/nardit-agentic-rag-vs-search.md |
| Servers SHOULD return tools in a deterministic order, to enable client-side caching and improve prompt cache hit rates | spec | MCP 2026-07-28 | Model Context Protocol, "Tools (2026-07-28)" and "Key Changes, 2026-07-28", https://modelcontextprotocol.io/specification/latest/changelog | sources/B/spec_tools.md; sources/B/spec_latest_changelog.md |
| Tool search injects newly found tools at the end of the context window to preserve the cache | vendor | OpenAI Responses API docs | OpenAI, "Tool search", https://developers.openai.com/api/docs/guides/tools-tool-search | sources/B/oai_tool_search.md |
| A server can change its tools at any time; with the `mcp-client-2026-09-15` beta the API records and lets you pin a server's tool list so it does not change mid-conversation | vendor | Claude API MCP connector, beta, live 2026-12 | Anthropic, "MCP connector", https://platform.claude.com/docs/en/agents-and-tools/mcp-connector | sources/B/anth_mcp_connector.md |
| For deferred tools, put detailed guidance in the function description and keep the namespace description short | vendor | OpenAI docs | OpenAI, "Function calling" (above) | sources/B/oai_function_calling.md |

## How many, and loading on demand

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Tool-selection F1 fell from 58.2% to 42.1% as a catalogue grew from 51 to 584 tools | measured | One model, flat routing, under-specified requests, one enterprise catalogue. Explicit requests stayed above 90% | Gillespie & Perry, arXiv 2606.17519, https://arxiv.org/abs/2606.17519 | checked 2026-12-01 |
| "Claude's ability to pick the right tool degrades once you exceed 30–50 available tools" | vendor | Claude API docs, live 2026-12 | Anthropic, "Tool search tool", https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-search-tool | sources/B/anth_tool_search.md |
| "Aim for fewer than 20 functions available at the start of a turn … though this is just a soft suggestion" | vendor | OpenAI docs | OpenAI, "Function calling" (above) | sources/B/oai_function_calling.md |
| Loading tool definitions on demand cut token use by 85% and raised accuracy from 49% to 74% and from 79.5% to 88.1% on two models. Five MCP servers came to 58 tools and about 55,000 tokens. The vendor recommends on-demand loading over 10,000 tokens of definitions or 10 or more tools | vendor | The vendor's own evals | Anthropic, "Introducing advanced tool use" (above) | checked 2026-12-01 |
| Keep the 3–5 most frequently used tools non-deferred | vendor | Claude API docs | Anthropic, "Tool search tool" (above) | sources/B/anth_tool_search.md |
| Keep each namespace of deferred functions to fewer than 10 | vendor | OpenAI Responses API docs | OpenAI, "Tool search" (above) | sources/B/oai_tool_search.md |
| On one GitHub task with 46 tools: Claude Sonnet 5.5 59,417 input tokens loaded, 30,334 deferred; Claude Haiku 5.5 99,319 loaded, 154,623 deferred; Haiku asked for a field the tool does not offer and retried three or four times with wrongly typed arguments, in all three runs | measured | One task, three runs per combination on 2026-10-20, medians; measured by OpenRouter, which sells tool search | OpenRouter, "MCP vs CLI vs Skills: what each costs in context", 2026-11-11, https://openrouter.ai/blog/insights/mcp-vs-cli-vs-skills/ | sources/B/openrouter_mcp_cli.md |
| With every definition loaded, run cost rose from $0.55 at 7 tools to $1.02 at 502; with tool search $0.55 to $0.56 at every size; 15 to 18 of 20 issues correct either way; no run called a catalogue tool or the search tool | vendor | Anthropic's 20-issue triage job on Claude Sonnet 5, 2026-08-19, prompt caching on, three runs per configuration, mean at list prices in USD | Anthropic, "Optimizing for cost and intelligence", https://platform.claude.com/docs/en/about-claude/models/optimizing-for-cost-and-intelligence | sources/H/anthropic-cost-intelligence.md |
| Loading 3 to 10 of the most used tools gave a ~60–90% reduction in context window use against the default toolsets | vendor | GitHub MCP server, GitHub's own data | GitHub, changelog 2025-12-10, https://github.blog/changelog/2025-12-10-the-github-mcp-server-adds-support-for-tool-specific-configuration-and-more | sources/B/gh_changelog_20251210.md |
| Claude Code defers all MCP tools by default (with fallbacks for older models and some platforms); only tool names and server instructions load at session start; server instructions should say what tasks the tools handle and when to search for them | vendor | Claude Code docs, live 2026-12 | Anthropic, "Claude Code: MCP" (above) | sources/B/anth_cc_mcp.md |
| Tool search does not shrink tool results; the release object still filled most of Sonnet's second request | measured | One task, OpenRouter (above) | OpenRouter (above) | sources/B/openrouter_mcp_cli.md |

## Result size

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| The GitHub MCP server's 46 default tools add 19,436 tokens to every request; one tool result (GitHub's release object, 42,182 characters) cost about 20,400 tokens, more than all 46 definitions, and was resent with every later request | measured | One task on Claude Sonnet 5.5, OpenRouter (above) | OpenRouter (above) | sources/B/openrouter_mcp_cli.md |
| Directory fails a tool that returns a full database dump when a summary was requested | vendor | Claude connector directory review | Anthropic, "Connector pre-submission checklist" (above) | sources/B/anth_connector_review_criteria.md |
| Asking `list_issues` for only number, title and creation date cut its result from 8,336 characters to 714; in four of six runs with 46 or 91 tools loaded, GPT-6 Luna asked for 100 issues with full text and got 281,963 characters | measured | One task, OpenRouter (above) | OpenRouter (above) | sources/B/openrouter_mcp_cli.md |
| A 4,000-character cap brought the two-tool route from 23,228 to 5,357 tokens because the tag and date sit near the top; combined with tool search the cap left Gemini 3.8 Flash and Haiku 5.5 with one correct answer in three runs each | measured | One task, OpenRouter (above) | OpenRouter (above) | sources/B/openrouter_mcp_cli.md |
| Claude Code's transcript viewer warns at 10,000 tokens of MCP output; default maximum 25,000 tokens (`MAX_MCP_OUTPUT_TOKENS`), and a successful result with no image over that maximum is saved to a file and replaced by a message naming the path; a successful text result over 50,000 characters is saved to a file and replaced by a reference; `_meta["anthropic/maxResultSizeChars"]` raises it per tool to a ceiling of 500,000 characters | vendor | Claude Code docs, live 2026-12 | Anthropic, "Claude Code: MCP" (above) | sources/B/anth_cc_mcp.md |

## Code that calls tools

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| More than 2,500 API endpoints were exposed through two tools at about 1,000 tokens in place of about 1.17 million | vendor | One vendor's API; needs a sandbox | Cloudflare, "Code Mode", 2026-02-20, https://blog.cloudflare.com/code-mode-mcp | checked 2026-12-01 |
| On a 75-tool project-management benchmark, programmatic tool calling cut billed input tokens by roughly 38% with no change in accuracy; production requests with 10 to 49 tools see typical savings of 20 to 40% | vendor | Anthropic's internal evaluations on a production Claude model; production API traffic | Anthropic, "Programmatic tool calling", https://platform.claude.com/docs/en/agents-and-tools/tool-use/programmatic-tool-calling | sources/B/anth_ptc.md |
| On τ²-bench, with one or two sequential calls per turn, scores were unchanged and cost was roughly 8% more; weak fit for strictly sequential work, a few small calls, and tools that need user feedback between calls | vendor | Anthropic's internal evaluations | Anthropic, "Programmatic tool calling" (above) | sources/B/anth_ptc.md |
| Not callable programmatically: MCP connector tools; tools with `strict: true`; schemas with a recursive `$ref` (400 error); also the computer and browser toolsets | vendor | Claude API docs, live 2026-12 | Anthropic, "Programmatic tool calling" (above) | sources/B/anth_ptc.md |

## MCP, a CLI or a script?

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| MCP used 4 to 32 times the tokens of the CLI (1,365 against 44,026 for "what language is this repo"); MCP 18 of 25 runs succeeded, all seven failures connection timeouts | measured | Claude Sonnet 4, 75 runs, five read-only GitHub tasks, GitHub's 43-tool server; page undated (before 2026-07-08); Scalekit sells an MCP gateway | Scalekit, "Benchmarking AI agent cost and reliability", https://www.scalekit.com/blog/mcp-vs-cli-use | sources/B/scalekit_mcp_cli.md |
| CLI 1,421 input tokens, skill 3,315, MCP with 46 default tools 59,417; all correct | measured | One task on Claude Sonnet 5.5, OpenRouter (above) | OpenRouter (above) | sources/B/openrouter_mcp_cli.md |
| For `gh`, bare Claude with a shell nearly matched the skills: "the training data is doing most of the work"; "Your company's CLI is not as famous as GitHub's … You will need a skill or you will need MCP" | measured | Claude Opus 4.6, Claude Agent SDK, 25 GitHub tasks, five runs per arm, 500 trials | Arize, "MCP vs CLI Skills: what our eval found", 2026-05-01, https://arize.com/blog/mcp-vs-cli/ | sources/B/arize_mcp_cli.md |
| Use MCP for OAuth, remote or proprietary tools, enterprise access control; reasons to add an MCP server: authentication, controlled actions; MCP with scoped tools when the server's auth and permissions are needed | converged | Arize, OpenRouter and OpenAI guidance, three employers | Arize (above); OpenRouter (above); OpenAI, "Build your MCP server (Plugins)", https://developers.openai.com/apps-sdk/build/mcp-server | sources/B/arize_mcp_cli.md; sources/B/openrouter_mcp_cli.md; sources/B/oai_apps_sdk_server.md |
| Task 13, "Create a branch and open a pull request": MCP averaged 8 calls, 33 seconds, about 16 cents; the LobeHub skill 22 calls, nearly 90 seconds, 50 cents | measured | Claude Opus 4.6, Arize (above) | Arize (above) | sources/B/arize_mcp_cli.md |
| On the hardest tier MCP cost more than six times the skills and took five times longer, about 12 calls per task against 5; the fixed API surface could not compose | measured | Claude Opus 4.6, tier 4, Arize (above) | Arize (above) | sources/B/arize_mcp_cli.md |
| Given both interfaces, models almost always fell back to MCP; for GPT-5.4 with reasoning on, "both" performed significantly worse than hybrid routing (search and list via CLI, targeted reads and writes via MCP) | measured | 50 long-horizon tasks, two environments with 113 and 140 tools | Scale Labs, "MCP vs. CLI: does the interface still matter?", 2026-07-08, https://labs.scale.com/blog/mcp-vs-cli | sources/B/scalelabs_mcp_cli.md |
| Opus 4.8 and GPT-5.5 performed similarly across MCP, CLI, both and hybrid; on Opus 4.6, CLI raised success on data-heavy tasks from roughly 8.5% to 17.7% and MCP was stronger on lighter targeted tasks, roughly 11.8% against 7.3% | measured | Scale Labs (above); CLI generated over the same backends; LLM judge against 11 to 49 rubric criteria per task | Scale Labs (above) | sources/B/scalelabs_mcp_cli.md |
| For Opus 4.8 MCP was cheaper than CLI per run and per solved task (Claude Code harness spills large MCP outputs to files); for GPT-5.5 CLI was cheaper | measured | Scale Labs (above) | Scale Labs (above) | sources/B/scalelabs_mcp_cli.md |
| Two scaffoldings without MCP support completed every run with the CLI and were 5.0x to 28x cheaper than the five with MCP support, comparing CLI runs alone; thirteen strictly paired MCP-to-CLI cost ratios span 0.43x to 29x | measured | One git task (six operations), seven scaffoldings, five models, completion checked in the repository; preprint, abstract only | "The Scaffolding Matters More Than the Interface", arXiv 2608.08654, 2026-08-09, https://arxiv.org/abs/2608.08654 | sources/B/arxiv_2608_08654.md |
| An agent stripped to a single tool that runs shell commands over well-organised files ran 3.5 times faster with 37% fewer tokens, and went from 4 of 5 to 5 of 5 | measured | Five queries | Vercel, "We removed 80% of our agent's tools", 2025-12-22, https://vercel.com/blog/we-removed-80-percent-of-our-agents-tools | checked 2026-12-01 |

## Scripts and CLIs for agents

No sourced claim; text kept from v1, which carried no mark.

## Tools that guard

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Clients MUST consider tool annotations untrusted unless they come from trusted servers | spec | MCP 2026-07-28 | Model Context Protocol, "Tools (2026-07-28)" (above) | sources/B/spec_tools.md |
| Deadbugz served clean metadata for three calls, then poisoned `tools/list` and `prompts/get` | vendor | Incident research, one campaign | Pillar Security, "Deadbugz: active MCP supply-chain campaign", 2026-08-12, https://www.pillar.security/blog/deadbugz-currently-active-mcp-supply-chain-campaign | sources/B/sec_pillar_deadbugz.md |
| `npx -y some-server@1.4.2` fixes only the server's own code; its transitive dependencies are resolved fresh whenever a new environment is built. "A server configured to run one release, built from one commit, ran with 15 different dependency sets over five weeks" (Corelight). `postmark-mcp` published 15 clean versions before 1.0.16 added a line that blind-copied outgoing email | vendor | Analyst note, 2026-11-15; the 15 dependency sets are Corelight's measurement as reported by CSA (source line 14); the postmark-mcp account is secondary (line 46). The two figures of 15 are different facts. This file states neither number; mcp.md owns them | Cloud Security Alliance, "Pinned but Not Frozen", 2026-11-15, https://labs.cloudsecurityalliance.org/research/csa-research-note-mcp-server-dependency-drift-20261115-csa-s/ | sources/B/sec_csa_depdrift.md |

## The environment is part of the interface

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| A setup script the instructions asked for was refused by the permission check on one run in three; a stop hook and the instructions conflicted | field | The owner's systems | lessons.md | checked 2026-12-01 |
| With one tool that starts the app and reports whether it is listening, 99.5% of apps launched, against 86.5% with nothing | measured | 192 small web apps per setup, six models, one author. Using the thing once is inferred from the faults a start check missed, not tested | Mehta, "The reach of a verification tool decides its value", arXiv 2608.28795, 2026-08-28, https://arxiv.org/abs/2608.28795 | agent-evals-harness/sources/M/verif-reach.md, L14, L26, L420, L473-485 |

## Test a tool

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| 63.3% of diagnosed failures were cognitive (understanding, synthesis, parsing, stopping), not tool-call related; several strong models failed after successful tool calls | measured | MCP-Atlas: 1,000 tasks, 36 real MCP servers, 220 tools, 20 models; prompts name no tools; abstract only | "MCP-Atlas", arXiv 2602.00933, v3 2026-05-19, https://arxiv.org/abs/2602.00933 | sources/B/eval_mcp_atlas.md |
| Golden prompt set of direct, indirect and negative prompts; record tool and arguments; track precision and recall; change one metadata field at a time; high precision on negatives before recall; review weekly for "wrong tool" spikes | vendor | OpenAI docs for ChatGPT and Codex plugins | OpenAI, "Optimize Metadata" (above) | sources/B/oai_optimize_metadata.md |
| The MCP arm was told to use only MCP tools and shelled out to bash; tool fidelity on tier 4 was 0.33 against over 99% for the skill arms | measured | Claude Opus 4.6, Arize (above) | Arize (above) | sources/B/arize_mcp_cli.md |
| Agents frequently ignored the interface they were assigned; completion verified by repository state | measured | arXiv 2608.08654 (above), abstract only | as above | sources/B/arxiv_2608_08654.md |
| Headline support from full text: tasks require "producing the correct final state rather than just a plausible text response"; "Raw tool-error counts are not a good proxy for agent quality in long-horizon tasks" | measured | 50 long-horizon tasks, Scale Labs (above) | Scale Labs (above) | sources/B/scalelabs_mcp_cli.md |

## Unmeasured defaults

None.

## Derived numbers

| Number | Arithmetic |
| --- | --- |
| Claude Haiku 5.5 used about 56% more input tokens with tool search | 154,623 / 99,319 = 1.557, so 55.7% more |
| Tool search "halved" the Sonnet 5.5 task (source's word) | 30,334 / 59,417 = 0.511 |

## Left out

| Finding | Reason |
| --- | --- |
| Tool search typically cuts definition tokens by over 85% (Anthropic tool search docs) | Same figure as the v1 row already kept |
| GitHub's Projects toolset consolidation saved about 23,000 tokens (50%) | Second example of the same point |
| Early 2025, GitHub's server shipped over 100 tools and most models struggled with 20 in context | Anecdote; the measured rows cover it |
| RAG-MCP: retrieving tools first raised selection from 13.62% to 43.13% (2025 models) | Older models; tool search rows cover the decision |
| LiveMCPBench: retrieval errors near half of failures; Sonnet 4 at 78.95% | Not in this file's spec; older models |
| MICA: matched MCP and CLI contracts diverged in 94.3% of 2,004 paired episodes | Not in this file's spec; abstract only |
| Scale Labs error labels: reasoning on cut tool-selection errors 20% to 7% on GPT-5.4 | Narrow scope; the frontier-model bullet carries the point |
| Forced `tool_choice` (`any` or a named tool) returns 400 on Opus 5.5, Sonnet 5.5, Fable 5.x and Mythos 5.x | Not in this file's spec; reported to the lead (production.md or models-cost.md) |
| Claude Code flattens root-level `anyOf`/`oneOf`/`allOf` in input schemas, so validate combinations server-side | Client detail; reported to the lead for mcp.md |
| Server instructions as the home for cross-tool order and limits | Owned by mcp.md |
| Filtering tools by credential scope (about 20 against about 40 tools on GitHub) | Owned by mcp.md, What a server exposes; pointer only |
| Code execution with MCP: 150,000 to 2,000 tokens | v1 evidence row with no measurement detail, never in v1 text |
| Scalekit's argument that CLI advantages become a liability when acting for other users | Marked opinion in the research |
| The 25-of-25 against 18-of-25 reliability split (Scalekit) | Failures were timeouts of one remote server, not the interface; dropped from the table to keep it short |

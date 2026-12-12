# Evidence for product-ux.md

One row per sourced claim, in the order the claims appear in `references/product-ux.md`. "Saved copy" paths are
under `~/dev/ai/SKILLS/_research/ai-systems-v2/`. Vendor documentation pages carry no publication date; "live
2026-12" means the page as fetched on 2026-12-11.

## Which surface

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Vendors build agents for four surfaces: chat, embedded in a tool, a background session with a status list, voice. No source names "four surfaces"; each shows some of them (checker reworded from "one agent often ships on four surfaces") | converged | Slack agent sessions list and code channels; GitHub Copilot sessions continuing across clients; Linear agent sessions with states; OpenAI voice agents; docs live 2026-12 | Slack, "Agent design"; GitHub, "Copilot on GitHub"; Linear, "Our approach to building the Agent Interaction SDK" (date not in saved copy); OpenAI, "Voice cost optimization" | sources/I/slack-agent-design.md; sources/I/github-copilot-coding-agent.md; sources/I/linear-agent-sdk-blog.md; sources/I/openai-voice-latency-cost.md |
| Streaming covers the wait for slower models; "If your model responds quickly, the benefit is small", so send the whole reply | vendor | Slack developer docs, live 2026-12 | Slack, "Agent design", https://docs.slack.dev/concepts/agent-design/ | sources/I/slack-agent-design.md |
| Slack cuts a streamed reply at 10 minutes | vendor | Slack text streaming, live 2026-12 | Slack, "Agent design" | sources/I/slack-agent-design.md |
| People first reach for the app they already use for the task (table row; checker reworded from "adoption follows the surface people already use": in the UK trial Excel and PowerPoint were also apps in daily use, so that trial does not separate familiar from unfamiliar surfaces) | measured | Qwen row below (n=6); UK trial row for per-app use | UK GDS; NN/g | sources/I/uk-gov-copilot-experiment.md; sources/I/nng-designing-ai-agents-qwen.md |
| The missing answers would have changed the agent's searches (table row; checker reworded from "agents that guess instead of asking waste the user's time") | measured | One expert session; the author says the unasked follow-ups "would have significantly influenced its subsequent searches and suggestions" | NN/g | sources/I/nng-chatgpt-agent.md |
| Users ignore site chatbots (table row) | measured | See the 9-user study row below | NN/g | sources/I/nng-site-ai-chatbot.md |
| Long tasks: post a message when work starts, update it with a plan per step, deliver the result; streams are limited to 10 minutes | vendor | Slack, live 2026-12 | Slack, "Agent design" | sources/I/slack-agent-design.md |
| Update a long message with `chat.update` at most once every 3 seconds or the rate limit may trip | vendor | Slack Web API, live 2026-12 | Slack, "Agent design" | sources/I/slack-agent-design.md |
| For an ambient voice agent, close the voice session during a long backend task; offer "Resume conversation" or notify on completion | vendor | OpenAI GPT-Live client delegation, live 2026-12 | OpenAI, "Voice cost optimization", https://developers.openai.com/api/docs/guides/voice-latency-cost.md | sources/I/openai-voice-latency-cost.md |
| The two together (Slack and OpenAI) mark the long-work rule converged | converged | Two employers, different surfaces (chat, voice) | As above | As above |
| UK cross-government Copilot trial: 20,000 staff, 2024-09-30 to 2024-12-31; adoption peaked at 71% in Teams, 23% in Excel, 24% in PowerPoint | measured | Usage data for 14,500 users plus 7,115 survey responses; M365 Copilot. Adoption per app = licensed users active in that app in the previous 30 days / licensed users. Publication date (2025-06) not in the saved copy | UK Government Digital Service, "Microsoft 365 Copilot experiment: cross-government findings report", 2025-06, https://www.gov.uk/government/publications/microsoft-365-copilot-experiment-cross-government-findings-report | sources/I/uk-gov-copilot-experiment.md |
| 5 of 6 participants ordered milk tea through a delivery app, not Qwen's agent; told to use it, they first looked for a food-delivery section instead of typing | measured | Remote usability study, 6 Chinese participants aged 18 to 45, Qwen agent, 2026-05-08 | NN/g, "Designing AI agents: 4 lessons from Qwen", https://www.nngroup.com/articles/designing-ai-agents/ | sources/I/nng-designing-ai-agents-qwen.md |
| Site AI chatbots: participants rarely used them, often did not notice them; some did not expect them to be smart enough to help; they struggled to see what the chatbots offered beyond search, filters or ChatGPT | measured | Qualitative moderated usability tests, 9 users, 60-minute sessions, 2 to 3 sites each; published 2026-03-20 | NN/g, "What is your site's AI chatbot for? Users can't tell", https://www.nngroup.com/articles/site-ai-chatbot/ | sources/I/nng-site-ai-chatbot.md |
| Build order (tools with useful text output, state model, confirmations, recap and review surface, generated UI, then voice or screen control) | none | Unmeasured default | See "Unmeasured defaults" | 09-ux-modalities.md §3.2 |

## Showing work in progress

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Immediate, unobtrusive feedback on invocation; state is one of thinking, waiting for input, executing, finished; reasoning, tool calls and prompts open to inspection | vendor | Linear Agent Interaction Guidelines, living document; publication date not in the saved copy | Linear, "Agent Interaction Guidelines (AIG)", https://linear.app/developers/aig.md | sources/I/linear-aig.md |
| Linear agent sessions track waiting for input, working, completed, errored | vendor | Linear Agent Interaction SDK blog; date not in the saved copy | Linear, "Our approach to building the Agent Interaction SDK", https://linear.app/now/our-approach-to-building-the-agent-interaction-sdk | sources/I/linear-agent-sdk-blog.md |
| Status right after the user's message (an emoji reaction suffices for a simple acknowledgement), then glanceable updates "Searching your workspace..." then "Found 3 matching issues..." | vendor | Slack, live 2026-12 | Slack, "Agent design" | sources/I/slack-agent-design.md |
| Acknowledge-then-state rule is converged (Linear and Slack) | converged | Two employers | As above | As above |
| Name the system in plain language ("Looking up your calendar", not "Calling `events.list`"); surface writes, group or soften reads; tool calls inline with thinking steps | vendor | Slack, live 2026-12 | Slack, "Agent design" | sources/I/slack-agent-design.md |
| Plan steps one short phrase each, collapsible or secondary to the final output; task updates for simple tasks, plan blocks for multi-step decision work | vendor | Slack, live 2026-12 | Slack, "Agent design" | sources/I/slack-agent-design.md |
| Progress logs dense and hard to parse; agents lacked steering controls; authors recommend plan review and execution controls (pause, stop, rollback). Quote marks removed because the saved copy is not verbatim | measured | N=31 think-aloud sessions, Operator and Manus, CAIS 2026 (v2 2026-05-03). The saved copy is a fetch-model extraction of the HTML paper, not verbatim text | Shome et al., "Why Johnny Can't Use Agents", https://arxiv.org/abs/2509.14528 | sources/I/johnny-html.md |
| Stream summaries, drafts and analysis; deliver confirmations and links whole; avoid streaming tables and lists that look broken until complete; little benefit with a fast model | vendor | Slack, live 2026-12 | Slack, "Agent design" | sources/I/slack-agent-design.md |
| Time to first token fixed at 2, 9 or 20 s; 2 s rated less thoughtful than 9 or 20 s; usefulness peaked at 9 s; 7% of the 140 participants who noticed a delay (and so gave open-ended reflections) described delays as frustrating, anxiety-inducing or disruptive; interaction behaviour robust to latency. Usefulness: only 9 s > 2 s was significant | measured | 240 participants, GPT-4o, single-turn creation and advice tasks, between-subjects; CHI 2026 (April 2026). One-shot chat, not agents | "The Impact of Response Latency and Task Type on Human-LLM Interaction and Perception", CHI '26, https://arxiv.org/abs/2604.06183 | sources/H/latency-study-2604.06183.md |
| AI SDK UI tool-part states input-streaming, input-available, approval-requested, approval-responded, output-available, output-error, output-denied; "Include these states when handling `part.state` exhaustively, even when a tool does not require approval" | vendor | AI SDK docs, live 2026-12 | Vercel, "Chatbot tool usage (AI SDK UI)", https://ai-sdk.dev/docs/ai-sdk-ui/chatbot-tool-usage | sources/I/aisdk-tool-usage.md |

## Asking the user

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| With ambiguity or several valid paths, present options instead of guessing; when a fix depends on a choice, ask and wait | vendor | Slack confirmation and code-channel guidance, live 2026-12 | Slack, "Agent design" | sources/I/slack-agent-design.md |
| ChatGPT agent started without asking clarifying questions (budget, purpose); it later asked about guest count; 6 minutes, 10 searches, 96 sources; 11 minutes on a booking form a person did in about 2; past the restaurant's 10-minute hold | measured | One expert's session, booking a business lunch in Houston, 2025-08-08 | NN/g, "Initial impressions of ChatGPT's agent", https://www.nngroup.com/articles/impressions-chatgpt-agent/ | sources/I/nng-chatgpt-agent.md |
| OSWorld 2.0: agents "guess rather than ask the user, and skip verification" | measured | 108 long-horizon computer-use workflows, 2026-06-28; abstract only; supports a clause (mark added by checker; reference file now says it was read as an abstract) | "OSWorld 2.0", https://arxiv.org/abs/2606.29537 | sources/I/osworld2-arxiv.md |
| Offer options as buttons or menus with brief context for each | vendor | Slack Block Kit, live 2026-12 | Slack, "Agent design" | sources/I/slack-agent-design.md |
| A one-tap order button in the milk-tea category sent a prompt to order noodles; authors recommend a clarifying question with a list of options | measured | Same 6-person Qwen study, 2026-05-08 | NN/g, "Designing AI agents: 4 lessons from Qwen" | sources/I/nng-designing-ai-agents-qwen.md |
| For an action with real-world effects, show a preview of what the agent plans to do and offer approve, modify or reject | vendor | Slack, live 2026-12 | Slack, "Agent design" | sources/I/slack-agent-design.md |
| Display a pre-execution plan or dry-run diff; present a dry-run or diff preview before high-impact actions are approved | spec | OWASP Top 10 for Agentic Applications 2026, ASI02 mitigation 2; PDF version 12.6 published 2026-11-23 | OWASP GenAI Security Project, https://genai.owasp.org/wp-content/uploads/2026/11/OWASP-Top-10-for-Agentic-Applications-2026-12.6-1-1.pdf | sources/G/g-owasp-agentic-pdf.md (line 295) |
| "Separate preview from effect: block any network or state-changing calls during preview context and display a risk badge with source provenance and expected side effects" | spec | Same document, ASI09 Human-Agent Trust Exploitation, mitigation 7 | As above | sources/G/g-owasp-agentic-pdf.md (line 483) |

## Errors, recaps and limits

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Preserve and report partial progress ("completed 3 of 5 steps"); offer 2 to 3 next steps (retry, modify, escalate); not just "Something went wrong"; as a last resort clear the status so the app is not stuck thinking | vendor | Slack, live 2026-12 | Slack, "Agent design" | sources/I/slack-agent-design.md |
| 14 of 31 participants hit at least one operational error such as bot-detection blocks; Operator "generally froze ... with no error message or troubleshooting instructions" | measured | N=31, Operator and Manus, CAIS 2026; fetch-model extraction | Shome et al., "Why Johnny Can't Use Agents" | sources/I/johnny-html.md |
| Distinguish capability limits ("I'll never be able to delete issues") from transient errors; name the limitation and the permission; suggest the closest alternative | vendor | Slack, live 2026-12 | Slack, "Agent design" | sources/I/slack-agent-design.md |
| "I can only see this channel. Do you want me to also check #engineering?" beats a silently incomplete answer; reference the source of context | vendor | Slack, live 2026-12 | Slack, "Agent design" | sources/I/slack-agent-design.md |
| Recap: links to created or modified content; name skipped steps with a reason ("I couldn't assign this to @maxzoe..."); shorter than the original task | vendor | Slack, live 2026-12 | Slack, "Agent design" | sources/I/slack-agent-design.md |
| A plugin should not imply broad capability while supporting a narrow slice (create but not list, inspect or update projects); keep the use-case inventory as a test plan with direct, indirect, edge-case and out-of-scope requests | vendor | OpenAI plugin planning docs, live 2026-12 | OpenAI, "Brainstorm plugin use cases", https://developers.openai.com/plugins/plan/use-case | sources/I/openai-apps-ux-principles.md |
| Lead with function ("Deal Desk"); clearly non-human avatar; describe what it does ("Creates issues from Slack threads"); 2 to 4 short, real, contextual suggested prompts | vendor | Slack, live 2026-12 | Slack, "Agent design" | sources/I/slack-agent-design.md |
| An agent must never be mistakable for a person | converged | Slack ("Users should never have to question whether they are interacting with a human") and Linear AIG ("can never be mistaken for a person") | Slack, "Agent design"; Linear, "Agent Interaction Guidelines" | sources/I/slack-agent-design.md; sources/I/linear-aig.md |
| Examples of appropriate disclosure: prominent plain-language labels or banners and first-turn greetings, positioned close to the interaction interface (near the input/output field) | spec | Guidelines on Article 50(1) AI Act, para 37 | European Commission, "Guidelines on the implementation of the transparency obligations for certain AI systems", C(2026) 7702 final, 2026-11-05 | sources/G/c-ec-art50-guidelines-full.md (para 37) |
| Insufficient when used alone: disclosure only in terms and conditions, URLs or documentation; machine-readable markings not perceivable by users; generic references to "assistant"; "Services on this website use AI"; statements solely about technology ("this system uses LLMs") | spec | Same guidelines, para 38 | European Commission, "Guidelines on the implementation of the transparency obligations for certain AI systems", C(2026) 7702 final, 2026-11-05 | sources/G/c-ec-art50-guidelines-full.md (para 38) |
| Voice: explicit spoken statement at the beginning, combined as appropriate with periodic reminders in longer interactions; tones or earcons "not considered sufficient by themselves" | spec | Same guidelines, para 37 | European Commission, "Guidelines on the implementation of the transparency obligations for certain AI systems", C(2026) 7702 final, 2026-11-05 | sources/G/c-ec-art50-guidelines-full.md (para 37) |
| A single prominent notification before the first interaction likely suffices in most instances; periodic reminders likely necessary with vulnerable persons and where users risk being misled (financial advice, insurance, legal assistance, health advice, complaints handling) | spec | Same guidelines, para 40 | European Commission, "Guidelines on the implementation of the transparency obligations for certain AI systems", C(2026) 7702 final, 2026-11-05 | sources/G/c-ec-art50-guidelines-full.md (para 40) |
| v0 rewrites the stream (imports, icon mapping by embedding search); the icon-mapping process "completes within 100 milliseconds"; autofixers (deterministic plus a small fine-tuned model) run after the stream in under 250 ms; together they raise the chance of a rendered site on the first attempt | vendor | Vercel v0, 2026-01-07 | Vercel, "How we made v0 an effective coding agent", https://vercel.com/blog/how-we-made-v0-an-effective-coding-agent | sources/I/vercel-v0-effective-agent.md |

## Rendering UI from an agent

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| MCP Apps: server ships UI as `ui://` resources rendered in sandboxed iframes | spec | SEP-1865, Stable 2026-01-26 | "SEP-1865 MCP Apps", https://raw.githubusercontent.com/modelcontextprotocol/ext-apps/main/specification/2026-01-26/apps.mdx | sources/I/mcp-apps-spec.md |
| A2UI: declarative component tree from a client-owned catalogue of pre-approved components; data, not executable code | vendor | Google, 2025-12-15; A2UI v1.0 site live 2026-12 | Google, "Introducing A2UI", https://developers.googleblog.com/introducing-a2ui-an-open-project-for-agent-driven-interfaces/; https://a2ui.org/ | sources/I/a2ui-google-blog.md; sources/I/a2ui-site.md |
| AG-UI: event-based protocol between agent backend and frontend (streaming, shared state, interrupts, frontend tool calls); lists A2UI and MCP Apps as supported | vendor | CopilotKit docs, live 2026-12 | "AG-UI overview", https://docs.ag-ui.com/introduction | sources/I/agui-intro.md |
| MCP Apps is one standard that both Claude and ChatGPT implement | converged (checker changed from spec: that both hosts implement it is each vendor's account of its own product, from two employers) | Claude interactive connectors 2026-01-26; ChatGPT plugin UI docs live 2026-12 | Anthropic, "Interactive connectors inside Claude"; OpenAI, "Add UI to your MCP server" | sources/I/anthropic-interactive-tools-claude.md; sources/I/openai-plugins-chatgpt-ui.md |
| A2UI can be sent over A2A directly to a client front end | vendor | Google, 2025-12-15 | Google, "Introducing A2UI" | sources/I/a2ui-google-blog.md (line 84) |
| AI SDK RSC "is currently experimental. We recommend using AI SDK UI for production" | vendor | AI SDK docs, live 2026-12 | Vercel, "AI SDK RSC overview", https://ai-sdk.dev/docs/ai-sdk-rsc/overview | sources/I/aisdk-rsc-overview.md |
| AI Elements components for React chat UIs, installed from shadcn/ui | vendor | Live 2026-12. The page says the standalone project "will be deprecated at the end of November 2026. New projects should install AI Elements from shadcn/ui instead" | Vercel, "AI Elements", https://elements.ai-sdk.dev/ | sources/I/aisdk-elements-index.md |
| Inline card: at most two primary actions | vendor | ChatGPT plugin UI guidelines, live 2026-12 | OpenAI, "UI guidelines", https://developers.openai.com/plugins/concepts/ui-guidelines | sources/I/openai-apps-design-guidelines.md |
| MCP Apps status Stable (2026-01-26); identifier `io.modelcontextprotocol/ui` | spec | SEP-1865 | "SEP-1865 MCP Apps" | sources/I/mcp-apps-spec.md |
| "The First Official MCP Extension"; Claude shipped interactive connectors with MCP Apps on 2026-01-26 (Asana, Slack, Figma) | vendor | Anthropic, 2026-01-26 | Anthropic, "Interactive connectors inside Claude", https://claude.com/resources/articles/interactive-tools-in-claude | sources/I/anthropic-interactive-tools-claude.md |
| ChatGPT implements MCP Apps for plugin UI | vendor | OpenAI docs, live 2026-12 | OpenAI, "Add UI to your MCP server", https://developers.openai.com/plugins/build/chatgpt-ui.md | sources/I/openai-plugins-chatgpt-ui.md |
| "Tools MUST return meaningful content array even when UI is available"; `content` is the text for model context and text-only hosts | spec | SEP-1865 | "SEP-1865 MCP Apps" | sources/I/mcp-apps-spec.md |
| Views "MUST NOT rely on partial arguments for critical operations" | spec | SEP-1865 | As above | sources/I/mcp-apps-spec.md |
| Host MUST NOT include app-only tools (`visibility: ["app"]`) in the agent's tool list | spec | SEP-1865 | As above | sources/I/mcp-apps-spec.md |
| Host MUST construct CSP from declared domains and MUST NOT allow undeclared ones; restrictive default when none declared | spec | SEP-1865 | As above | sources/I/mcp-apps-spec.md |
| Residual risk: "UI can still display misleading content" (social engineering) | spec | SEP-1865 security section | As above | sources/I/mcp-apps-spec.md |
| A widget template on every tool call re-renders too often; data tools return results, render tools take final data; "Only the render tool should include `_meta.ui.resourceUri`"; model calls the render tool once with final, model-checked context | vendor | OpenAI, live 2026-12 | OpenAI, "Add UI to your MCP server" | sources/I/openai-plugins-chatgpt-ui.md |
| Business data authoritative on the server; UI renders the returned snapshot; ephemeral UI state (selected row, sort order) in the UI instance; tell the model about selections | vendor | OpenAI, live 2026-12 | OpenAI, "Add UI to your MCP server" | sources/I/openai-plugins-chatgpt-ui.md |
| "If multiple updates are received before the next user message, Host SHOULD only send the last update to the model" (`ui/update-model-context`) | spec | SEP-1865 | "SEP-1865 MCP Apps" | sources/I/mcp-apps-spec.md |
| Add UI when people must "inspect, compare, edit, confirm, or navigate structured information"; keep tools useful without a component | vendor | OpenAI, live 2026-12 | OpenAI, "Add UI to your MCP server" | sources/I/openai-plugins-chatgpt-ui.md |
| Inline card: up to two actions, no nested scrolling, no duplicate of ChatGPT features; carousel 3 to 8 items; fullscreen for multi-step work with the composer present | vendor | ChatGPT plugin UI guidelines, live 2026-12 | OpenAI, "UI guidelines" | sources/I/openai-apps-design-guidelines.md |
| A2UI v1.0 renders natively across React, Lit, Angular, Flutter, SwiftUI and Compose | vendor | A2UI site, live 2026-12 | https://a2ui.org/ | sources/I/a2ui-site.md |
| Agent Builder shut down on 2026-11-30; ChatKit remains, via custom server integration | vendor | OpenAI docs, live 2026-12 | OpenAI, "ChatKit", https://developers.openai.com/api/docs/guides/chatkit.md | sources/I/openai-chatkit-md.md |

## Agents inside existing tools

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| An agent shouldn't read, access or use information the invoking user could not, including files, records and huddle transcripts | vendor | Slack, live 2026-12 | Slack, "Agent design" | sources/I/slack-agent-design.md |
| "Notion Agent has the same permissions you do" | vendor | Notion help, live 2026-12 | Notion, "Notion Agent", https://www.notion.com/help/notion-agent | sources/I/notion-agents.md |
| Inherit-the-user's-permissions rule is converged (Slack, Notion) | converged | Two employers | As above | As above |
| Linear `actor=app` creates a dedicated agent user with its own OAuth token tied to the scopes and teams chosen at install | vendor | Linear SDK blog; date not in the saved copy | Linear, "Our approach to building the Agent Interaction SDK" | sources/I/linear-agent-sdk-blog.md |
| Work through the platform's existing UI patterns and standard actions (status changes, links) | vendor | Linear AIG | Linear, "Agent Interaction Guidelines" | sources/I/linear-aig.md |
| Reply in threads; "Five issue updates should be one message, not five"; minimal in channels, more conversational in DMs; private information only via DMs, private channels or ephemeral messages | vendor | Slack, live 2026-12 | Slack, "Agent design" | sources/I/slack-agent-design.md |
| Native-presence rule is converged (Linear, Slack) | converged | Two employers | As above | As above |
| Act on `app_mention`; ignore bot messages unless they mention you, never respond to your own; hand off by @-mention with message metadata; limit replies to another agent per thread and return to a person; guidance "is provisional" | vendor | Slack, live 2026-12 | Slack, "Agent design" | sources/I/slack-agent-design.md |

## Trust and how much to show

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Linear: inspect the underlying reasoning, tool calls, prompts and decision logic when needed | vendor | Linear AIG | Linear, "Agent Interaction Guidelines" | sources/I/linear-aig.md |
| Slack: plan steps as short phrases, collapsible or secondary to the final output | vendor | Slack, live 2026-12 | Slack, "Agent design" | sources/I/slack-agent-design.md |
| AG-UI: "Visualize intermediate reasoning from traces and tool events; no raw chain of thought" | vendor | AG-UI docs, live 2026-12 | "AG-UI overview" | sources/I/agui-intro.md |
| Summarised, inspectable trace is converged (Linear, Slack, AG-UI) | converged | Three employers | As above | As above |
| Step-by-step walkthroughs are often rationalisations generated after the fact; avoid ones that imply certainty or transparency | vendor | NN/g practitioner article, 2025-12-12 | NN/g, "Explainable AI in chat interfaces", https://www.nngroup.com/articles/explainable-ai/ | sources/I/nng-explainable-ai-chat.md |
| Provide a plain-language risk summary, not model-generated rationales | spec | OWASP Top 10 for Agentic Applications 2026, ASI09 mitigation 4 | OWASP GenAI Security Project (PDF 2026-11-23) | sources/G/g-owasp-agentic-pdf.md (line 483) |
| Explanations "increased the chance that humans will accept the AI's recommendation, regardless of its correctness" | measured | Mixed-method user studies on three datasets, AI accuracy comparable to humans; CHI 2021; abstract only | Bansal et al., "Does the whole exceed its parts?", https://arxiv.org/abs/2006.14779 | sources/I/bansal2021-whole-exceed.md |
| Reasoning traces and post-hoc explanations "increase user acceptance of LLM predictions regardless of their correctness" | measured | Between-subject user study, 2026-05-11; abstract only | "Evaluating the false trust engendered by LLM explanations", https://arxiv.org/abs/2605.10930 | sources/I/false-trust-explanations.md |
| Longer explanations increased user confidence even when the extra length did not improve accuracy | measured | Multiple-choice and short-answer questions; Nature Machine Intelligence 2025; abstract only | Steyvers et al., "What large language models know and what people think they know", https://arxiv.org/abs/2401.13835 | sources/I/steyvers2025-calibration-gap.md |
| Dual explanation (arguments for and against) "is the only condition that genuinely improves users' ability to distinguish correct from incorrect AI outputs" | measured | Same 2026 study; abstract only | "Evaluating the false trust engendered by LLM explanations" | sources/I/false-trust-explanations.md |
| Supporting and counter-explanations at low and high trust gave up to 38% reduction in inappropriate reliance and 20% improvement in decision accuracy | measured | Two scenarios: laypeople answering science questions, doctors making diagnoses; 2025-02-18; abstract only | "Adjust for Trust", https://arxiv.org/abs/2502.13321 | sources/I/trust-adaptive-2502.md |
| Confidence-weighted cues ("low-certainty", "unverified source") that prompt users to question high-impact actions | spec | OWASP Top 10 for Agentic Applications 2026, ASI09 mitigation 5 | OWASP GenAI Security Project (PDF 2026-11-23) | sources/G/g-owasp-agentic-pdf.md (line 483) |
| First-person uncertainty ("I'm not sure, but...") decreased agreement and increased accuracy; general-perspective phrasing weaker and not significant | measured | N=404, pre-registered, medical questions with a fictional LLM-infused search engine; FAccT 2024; abstract only. The headline no longer says "in the first person", which rested on this abstract alone; NN/g (2025-12-12) advises against first-person, anthropomorphic explanation text | Kim et al., "I'm not sure, but...", https://arxiv.org/abs/2405.00623 | sources/I/kim2024-uncertainty.md |
| When explanations sound written by a human ("I thought about your problem and searched the internet"), users may overestimate the model's capabilities; use factual, neutral language instead; Gemini 3's first-person "Show thinking" text anthropomorphizes the AI | vendor | NN/g practitioner article, full text, 2025-12-12; conflicts in direction with the first-person finding above, which rests on an abstract | NN/g, "Explainable AI in chat interfaces", https://www.nngroup.com/articles/explainable-ai/ | sources/I/nng-explainable-ai-chat.md |
| Disclaimers in footers or behind help icons are ignored; use plain language, pair with an action, place near the input box | vendor | NN/g, 2025-12-12 | NN/g, "Explainable AI in chat interfaces" | sources/I/nng-explainable-ai-chat.md |
| General warnings about hallucination "show the weakest and most mixed effects"; targeted cues about where systems fail "appear promising, however evidence remains limited" | measured | Literature review, 2026-06-22; abstract only. Now a clause; the headline rests on the NN/g row below | "Hallucinations in organization-backed AI advisors", https://arxiv.org/abs/2606.23491 | sources/I/hallucination-org-advisors.md |
| People rarely click citation links | vendor | NN/g's own information-seeking research, cited in a 2025-12-12 article; no count given | NN/g, "Explainable AI in chat interfaces" | sources/I/nng-explainable-ai-chat.md |
| Trust rose significantly when citations were present, even random ones; trust fell when participants checked them | measured | Live QA experiment, zero, one or five citations, relevant or random; AAAI 2025; abstract only | Ding et al., "Citations and trust in LLM generated responses", https://arxiv.org/abs/2501.01303 | sources/I/ding2025-citations-trust.md |
| AI group 50% vs 67% hand-coding on the quiz (Cohen's d 0.738, p 0.01); largest gap on debugging; about two minutes faster, not significant; high-scoring patterns (generation-then-comprehension, hybrid code-explanation, conceptual inquiry) averaged 65% or more; heavy-reliance patterns averaged under 40%; the authors draw no causal link between patterns and outcomes | measured | RCT, 52 mostly junior engineers learning the Trio library, 2026-01-29; Anthropic measured AI assistance, a product category it sells | Anthropic, "How AI assistance impacts the formation of coding skills", https://www.anthropic.com/research/AI-assistance-coding-skills | sources/I/anthropic-coding-skills.md |

## Traps

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| LLMs default to standard Markdown, which does not render in Slack; use `mrkdwn` or the Markdown block | vendor | Slack, live 2026-12 | Slack, "Agent design" | sources/I/slack-agent-design.md |
| A UI-only tool gives text-only hosts and the model nothing; servers SHOULD provide a text-only fallback | spec | SEP-1865 | "SEP-1865 MCP Apps" | sources/I/mcp-apps-spec.md |
| The Order button in Qwen's Milk Tea & Catering section sent "help me order a bowl of noodles"; a carousel with no count led one participant to assume Qwen had only a few shop choices and switch apps | measured | 6-person study, 2026-05-08 | NN/g, "Designing AI agents: 4 lessons from Qwen" | sources/I/nng-designing-ai-agents-qwen.md |
| Don't leave users wondering if the agent is still running; clear a stuck loading state as a last resort | vendor | Slack, live 2026-12 | Slack, "Agent design" | sources/I/slack-agent-design.md |
| A plugin should not imply broad capability while supporting a narrow slice | vendor | OpenAI, live 2026-12 | OpenAI, "Brainstorm plugin use cases" | sources/I/openai-apps-ux-principles.md |

## Unmeasured defaults

- **Build order** (tools with useful text output, state model, confirmations, recap and review surface,
  generated UI, then voice or screen control). Assembled by research file 09, §3.2, from MCP Apps' requirement
  that tools return meaningful content without UI, OpenAI's data and render tool split, Linear's and Slack's
  state and recap guidance, and OpenAI's advice to add UI only where people inspect, compare, edit or confirm.
  No source measures the order.

## Derived numbers

None.

## Left out

- U9's SUS scores per agent and task (Johnny study): narrow scope, nothing a builder acts on.
- U10 to U17 (confirm at point of risk, approval tiers, executor-side checks, decline handling, accountability,
  disengage): owned by approvals.md.
- U18 evaluation axes (intervention frequency, time-to-recovery, stall rate, plan-edit friction): belong to
  evals.md or observability.md if anywhere; the plan-review recommendation is kept.
- U23 "a critical component of modern AI chat experiences" (NN/g on AskUserQuestion): marked opinion in the
  research. The controls rule rests on Slack and the Qwen study instead.
- U25 staged onboarding and mental models (PAIR): not in this file's entry; general UX advice.
- U27 implicit and explicit feedback capture: production feedback belongs to observability.md.
- U28's "errors as often as 10% of the time" and "a double-digit increase in success rates" (v0): not in the
  saved copy of the article, which starts at the "Dynamic system prompt" section. Kept without the numbers.
- G4's other view messages (`ui/message`, `ui/open-link`, display-mode requests): API detail.
- G11 AI Elements component list in full: product catalogue.
- T2 task fit (DBT diary study, agentic PR acceptance by task type) and T3 failed agent PRs: not in this file's
  entry; the PR studies sit with architecture.md's inputs.
- T7 METR productivity results: not in this file's entry.
- R3 confident tone suppresses error detection (VLM moral scenarios): abstract only and narrow scope; R1 and R2
  carry the point.
- R5 cognitive forcing (N=199) and cost-of-verification (N=731): abstract only; the trust-adaptive clause covers
  friction.
- R8 LLM explanations versus search (80 crowdworkers): abstract only; overlaps the dual-explanation clause.
- R9 critical thinking survey (319 knowledge workers): saved copy holds only the first pages; not needed.
- R6's observational figures (attribution language in 31.9% of responses, explicit URLs in 1.33% of 489,283
  pairs): cut for length; abstract only.
- R12 citation placement and labels (NN/g): marked opinion in the research, and citation mechanics belong to
  retrieval.md.
- Labels "on behalf of [user]" and "unreviewed" marks on AI content (Slack, U16): grouped with accountability in
  the U10 to U17 range owned by approvals.md.

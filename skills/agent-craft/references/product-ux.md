# What the user sees and does

How people meet an agent, follow its work, answer its questions, recover from its errors and judge its output.
Visual design belongs to the design skill; this file covers the behaviour of the surface.

Contents: which surface, showing work in progress, asking the user, errors, recaps and limits, rendering UI from
an agent, agents inside existing tools, trust and how much to show, traps.

## Which surface

Vendors build agents for four surfaces: chat, embedded in a tool people already use (Slack, Linear, GitHub,
Notion), a background session with a status list, and voice. `[converged]`

| When | Do | Because |
| --- | --- | --- |
| The answer comes in seconds and the user waits | Chat; stream prose, send structured replies whole | Streaming covers a slow model's wait; with a fast one it adds little `[vendor]` |
| The work takes minutes or more | A background session: acknowledge at once, post one message, update it per step, end with a recap | Slack cuts a streamed reply at 10 minutes `[vendor]` |
| The work changes shared state in a team tool | Embed in that tool as a labelled agent with the invoking user's permissions | People first reach for the app they already use for the task (n=6) `[measured]` |
| The agent lacks information or several paths are valid | Ask, with generated options | The missing answers would have changed the agent's searches (one expert session) `[measured]` |
| Hands or eyes are busy, or the channel is a phone line | Voice ([voice.md](voice.md), Which architecture) | Voice has its own architecture and latency budget |
| A helper on a website | Only for what search and filters cannot do, with its abilities stated | Users ignore site chatbots `[measured]` |

- **Long work does not live in one streamed reply.** Slack: a streamed reply has a 10-minute limit; for long
  tasks post a message when work starts, update it with the plan as steps finish, then deliver the result,
  updating the message at most once every 3 seconds or the calls may hit the rate limit. OpenAI, for an
  ambient voice agent: close the voice session while the backend runs, then offer a "Resume conversation" button
  or notify on completion. `[converged]` Running the work itself: ([unattended.md](unattended.md), Cloud and
  background sessions).
- **Put the agent where people already work.** In the UK cross-government Copilot trial (20,000 staff,
  2024-09-30 to 2024-12-31) the share of licensed staff active in each app peaked at 71% in Teams against 23% in
  Excel and 24% in PowerPoint. `[measured]` Given a new agent, 5 of 6 participants ordered milk tea through a
  traditional delivery app, and when told to use the agent they first looked for a delivery section instead of
  typing (n=6, 2026-05). `[measured]`
- **A site-wide chatbot is mostly ignored.** In a usability study of 9 users (2026-03) participants rarely used
  site AI chatbots and often did not notice them; some did not expect them to be capable, and they struggled to
  see what the chatbots added to search and filters. `[measured]`
- **Unmeasured default: build in this order.** First, tools whose plain-text output is useful on its own. Then
  the state model: acknowledged, working, waiting for input, done, errored. Then confirmation for the few
  irreversible actions ([approvals.md](approvals.md)), then the recap and a review surface. Generated UI comes
  after that, where people compare, edit or confirm data, and voice or screen control last, if the task needs
  them.

## Showing work in progress

- **Acknowledge at once, then show which state the agent is in.** Linear's guidelines: immediate, unobtrusive
  feedback on invocation, then one of thinking, waiting for input, executing or finished, with reasoning, tool
  calls and prompts open to inspection; its sessions also carry an errored state. Slack: a status right after
  the user's message (an emoji reaction is enough for a simple acknowledgement), then glanceable updates such as
  "Searching your workspace..." then "Found 3 matching issues...". `[converged]`
- **Name the system, not the call.** "Looking up your calendar", not "Calling `events.list`". Show writes
  (create, send, delete) prominently, group or soften read-only lookups, and interleave tool calls with the
  thinking steps as one sequence. `[vendor]` (Slack)
- **One short phrase per plan step, collapsed under the result.** A plain task update for simple tasks; a plan
  block only for multi-step work where the agent makes decisions. `[vendor]` (Slack) In a study of 31 people
  using Operator and Manus, progress logs were dense and hard to parse and users lacked controls to steer the
  agent; the authors recommend plan review and execution controls (pause, stop, rollback). `[measured]`
- **Stream prose; send structured output whole.** Summaries, drafts and analysis stream; a confirmation, a link,
  a table or a list arrives complete, because partial structure looks broken. With a fast model, streaming adds
  little. `[vendor]` (Slack) Mechanics: ([production.md](production.md), Streaming).
- **Speed is not the only target in chat.** A CHI 2026 study fixed the time to first token at 2, 9 or 20 seconds
  (240 participants, GPT-4o, single-turn creation and advice tasks). Answers after 2 seconds were rated less
  thoughtful than after 9 or 20, and usefulness peaked at 9. Of the 140 who noticed a delay, 7% called it
  frustrating, and behaviour did not change with latency. Scope: one-shot chat, not agents. `[measured]` Cutting
  latency: ([models-cost.md](models-cost.md), Latency).
- **Render every state of a tool call.** AI SDK UI (live 2026-12) gives each call the states input-streaming,
  input-available, approval-requested, approval-responded, output-available, output-error and output-denied, and
  says an exhaustive handler includes the approval states even for tools that never need approval. `[vendor]`

## Asking the user

- **Ask when the answer changes the work; otherwise proceed.** Slack: with ambiguity or several valid paths,
  present options instead of guessing; when a fix depends on a choice, ask and wait. `[vendor]` In one expert's
  session (2025-08) ChatGPT's agent started without asking about budget or purpose, spent 6 minutes on 10
  searches over 96 sources, and took 11 minutes on a booking form a person finished in about 2, past the
  restaurant's 10-minute hold. `[measured]` OSWorld 2.0 (108 long-horizon computer-use tasks, read as an
  abstract) lists "guess rather than ask the user" among the main failures of current agents. `[measured]`
- **Offer the choices as controls, not a question to answer in prose.** Buttons or menus, each option with a
  line of context. `[vendor]` (Slack) After a one-tap button sent a fixed prompt for the wrong order, the
  authors of the 6-person study recommend a clarifying question with a list of options. `[measured]`
- **A confirmation shows a preview of what will happen and three answers: approve, modify, reject.** `[vendor]`
  (Slack) OWASP asks for a dry-run or diff preview before a high-impact action is approved. `[spec]`
- **The preview must not act.** OWASP's "separate preview from effect": block network and state-changing calls
  while a preview is built, and show the expected side effects and the provenance of the request beside it.
  `[spec]` (OWASP Top 10 for Agentic Applications 2026)
- Which actions need a confirmation, how often people approve, and where the answer is enforced:
  ([approvals.md](approvals.md), When to ask; Where the answer is enforced).

## Errors, recaps and limits

- **An error keeps the work done so far and offers two or three next steps.** "Completed 3 of 5 steps", then
  retry, change the request, or escalate; never a bare "Something went wrong". As a last resort, clear the
  status so the agent is not left "thinking". `[vendor]` (Slack) In the 31-person study, 14 participants hit at
  least one operational error such as a bot-detection block, and Operator "generally froze" with no error
  message. `[measured]`
- **Tell a limit apart from a fault.** "I'll never be able to delete issues" is a different message from "the
  agent is temporarily unavailable". For a limit, name the permission involved and offer the closest thing the
  agent can do. `[vendor]` (Slack)
- **Say what context the agent has and lacks.** "I can only see this channel. Do you want me to also check
  #engineering?" beats a silently incomplete answer; say where each answer came from. `[vendor]` (Slack)
- **The recap names every step it skipped, and why.** "I couldn't assign this to @maxzoe because they're not a
  member of the project." It links to everything it created or changed and is shorter than the task. `[vendor]`
  (Slack)
- **List what users will expect from the name, then build it or narrow the claim.** OpenAI: a plugin that can
  create projects but cannot list, inspect or update them implies more than it does. Keep that list as the test
  plan, with direct, indirect, edge-case and out-of-scope requests. `[vendor]`
- **Name the agent by its function and make it plainly not a person.** "Deal Desk", not a first name; a
  description of what it does ("Creates issues from Slack threads"); 2 to 4 short, real, contextual suggested
  prompts. `[vendor]` (Slack) An agent must never be mistakable for a person. `[converged]` (Slack, Linear)
- **Say it is an AI in the interface itself, before the first exchange.** The European Commission's guidelines
  on Article 50 of the AI Act (2026-11-05) count a plain label or first-turn greeting near the input. They rule
  out, when used alone, a notice only in the terms or documentation, metadata the user cannot see, a generic
  "assistant" label, a site-wide "Services on this website use AI", and a description such as "this system uses
  LLMs". By voice, say it at the start of the call and remind in long calls; tones alone are not enough.
  `[spec]` The legal duty, when reminders are expected, and the dates: ([data-compliance.md](data-compliance.md),
  Regulation that reaches builders).
- **Repair generated output before the user sees it.** Vercel's v0 rewrites its stream as it goes: it fixes
  imports and maps icons that do not exist to the nearest real one by embedding search, a step that takes under
  100 ms. After the stream, deterministic and small-model fixers run in under 250 ms, so more generations render
  on the first attempt. `[vendor]` (2026-01)

## Rendering UI from an agent

Three layers work together; they are not rivals. In MCP Apps a tool server ships UI as a resource the host
renders in a sandboxed frame. In A2UI the agent sends a declarative component tree drawn from a catalogue the
client owns. AG-UI is the event transport between agent backend and frontend (streaming, shared state,
interrupts, frontend tool calls), and it carries both. `[spec]` `[vendor]`

| When | Use | Because |
| --- | --- | --- |
| Your tool server must show UI inside Claude, ChatGPT and other hosts | MCP Apps | One standard both hosts implement `[converged]` |
| Your own app renders UI from your agents or remote ones and must look native | An A2UI catalogue of your components, over AG-UI or A2A | Only catalogue components can appear; no code runs `[vendor]` |
| A React app with your own backend | AI SDK UI typed tool parts, or the AI Elements components (installed from shadcn/ui) | AI SDK RSC is experimental; its makers recommend AI SDK UI for production `[vendor]` |
| One choice or a small structured result in chat | An inline card with at most two actions | `[vendor]` (OpenAI) |
| The UI would only restate the text | No UI | |

- **MCP Apps is stable since 2026-01-26** as the first official MCP extension (`io.modelcontextprotocol/ui`).
  Claude shipped it as interactive connectors that day, and ChatGPT builds its plugin UI on it. `[spec]`
  `[vendor]`
- **Every tool still returns meaningful content without its UI.** The model and text-only hosts read that
  content. Views must not rely on partial streamed arguments for critical operations; tools visible only to the
  app are hidden from the model; the host builds the content security policy from declared domains and blocks
  the rest. The spec names misleading UI used for social engineering as a risk the sandbox does not remove.
  `[spec]`
- **Separate data tools from render tools.** A widget on every tool call re-renders too often. Data tools return
  structured results, the model filters them, and one render tool is called once with the final IDs; only the
  render tool carries the UI resource. `[vendor]` (OpenAI)
- **Business data stays on the server.** The UI draws the authoritative snapshot each tool returns; selection
  and sort order live in the component; a selection the model needs goes back as a model-context update.
  `[vendor]` (OpenAI) When several updates arrive before the next user message, the host should send only the
  last. `[spec]`
- **Add UI only where people inspect, compare, edit, confirm or navigate structured data.** ChatGPT's display
  rules: an inline card has at most two actions and no nested scrolling; a carousel holds 3 to 8 items;
  fullscreen is for multi-step work, with the chat composer still present; a card never repeats a feature of the
  host. `[vendor]`
- A2UI v1.0 has renderers for React, Lit, Angular, Flutter, SwiftUI and Jetpack Compose. `[vendor]` (Google)
  OpenAI's ChatKit runs only against a custom server since Agent Builder shut down on 2026-11-30. `[vendor]`

## Agents inside existing tools

- **The agent reads and does nothing the invoking user could not.** Slack: no files, records or huddle
  transcripts the user cannot open. Notion: "Notion Agent has the same permissions you do." `[converged]` Linear
  gives an agent its own user and OAuth token, scoped to the teams the installer chose. `[vendor]` Search across
  tenants: ([retrieval.md](retrieval.md), Permissions and tenancy).
- **Work through the platform's own objects and habits.** Change statuses and add links as a person would; reply
  in threads; batch notifications ("Five issue updates should be one message"); be terser in channels than in
  direct messages; send private information only by direct or ephemeral message. `[converged]` (Linear, Slack)
- **Several agents in one channel need loop rules.** Act only when @-mentioned; ignore bot messages unless they
  address you, and never answer your own; hand off by mentioning the other agent with structured metadata; cap
  replies to another agent per thread and hand back to a person. Slack calls this guidance provisional.
  `[vendor]`
- Review of what an agent did on a person's behalf: ([approvals.md](approvals.md), Human review of agent
  output).

## Trust and how much to show

- **Show a short summary of the work, with the full trace one click away.** Linear lets people inspect
  reasoning, tool calls and prompts when needed; Slack collapses plan steps under the result; AG-UI shows steps
  built from traces and tool events, "no raw chain of thought". `[converged]`
- **Do not offer a reasoning trace or a long explanation as proof.** Step-by-step walkthroughs are often
  rationalisations written after the answer. `[vendor]` (NN/g) OWASP asks for a plain-language risk summary, not
  model-generated rationales. `[spec]` Two studies five years apart found that explanations raised acceptance of
  the AI's answer whether it was right or wrong (CHI 2021; LLM reasoning traces, 2026); longer explanations
  raised confidence even when the extra length did not make the answers more accurate (2025). `[measured]` What
  helped instead: arguments for and against the answer were the only explanation type that improved telling
  right from wrong (2026). Supporting or counter-explanations matched to the user's current trust cut
  inappropriate reliance by up to 38% and raised accuracy by up to 20% (laypeople on science questions, doctors
  on diagnoses). `[measured]` These studies were read as abstracts.
- **Mark uncertainty at the claim.** OWASP asks for cues such as "low-certainty" or "unverified source" on
  high-impact actions. `[spec]` In a pre-registered study read as an abstract (N=404, medical questions), the
  first-person "I'm not sure, but..." lowered agreement and raised accuracy, while the impersonal form had a
  weaker effect that was not significant. `[measured]` Do not take the first person as a rule: NN/g's full text
  advises factual, neutral explanation text over first-person, human-sounding text, which inflates trust.
  `[vendor]`
- **Put a specific limit near the input, not a general warning in a footer.** Disclaimers in footers or behind
  help icons are skipped; state the limit in plain words, with the action to take. `[vendor]` (NN/g) A 2026
  literature review, read as an abstract, found general hallucination warnings had the weakest and most mixed
  effects; targeted cues about where the system fails looked more promising, on limited evidence. `[measured]`
- **Do not count a citation as a check.** People rarely click citation links. `[vendor]` (NN/g) Trust rose when
  citations were present, even random ones, and fell when people checked them (AAAI 2025, read as an abstract).
  `[measured]` Citation mechanics and failure rates: ([retrieval.md](retrieval.md), Grounding and citations).
- **Where people must keep the skill, explain alongside the output.** In Anthropic's own trial (52 mostly junior
  engineers learning a new library, 2026-01) the AI group scored 50% on a quiz against 67% by hand, with the
  widest gap on debugging and no significant speed gain. Groups who asked for explanations or conceptual answers
  averaged 65% or more; those who leaned on it to write or debug the code averaged under 40%, an association the
  authors do not claim as cause. `[measured]`

## Traps

- **Markdown in Slack.** Models default to standard Markdown, which Slack's `mrkdwn` does not render; send it
  through Slack's Markdown block. `[vendor]`
- **A UI-only tool.** Text-only hosts and the model itself get nothing from it. `[spec]`
- **A button that sends a fixed prompt.** In the Qwen study a category's order button asked for noodles when the
  user wanted milk tea. A carousel with no count led one participant to assume few options and switch apps.
  `[measured]` (n=6)
- **A status left on "thinking" after a failure.** The user cannot tell a slow agent from a dead one. `[vendor]`
- **A capability-shaped name over a narrow implementation.** Users judge it by what the name promises.
  `[vendor]`

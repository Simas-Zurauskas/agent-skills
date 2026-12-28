---
name: agent-craft
description: 'Confirmed practice for building AI systems, so an agent building one adds less and checks more. Use whenever a task designs, changes, reviews or debugs an agent, subagent or multi-agent workflow; a prompt, brief, spec for a coding agent, CLAUDE.md, AGENTS.md or memory file; a skill; a tool or MCP server; an eval or LLM judge; or how a product uses a model: retrieval or RAG, memory, model choice, cost, latency, reliability, approvals, guardrails, prompt injection, tracing, chat UX, voice, browser or computer use, which framework or runtime. Applies to a one-line change to a live prompt, and when nobody says "agent": "add a reviewer step", "is the new prompt better", "run it overnight", "should this be several agents", "our LLM bill doubled", "do we need a vector database", "let it send emails for users". Command - review (audit an existing system). Not for API or SDK syntax (claude-api and vercel skills), code that only sits near AI code, or packaging one skill.'
---

# Agent Craft

Left alone, an agent asked to build or fix an AI system adds things: another agent, another rule, another check,
a louder word. Each addition looks careful, and the evidence says most of them cost more than they return. Extra
agents multiply tokens and errors unless the work splits into independent parts. Extra instructions get
followed, which is why needless ones raise cost and crowd out the ones that matter. A check that confirms what
was already checked catches nothing. A change that feels better is often noise. The same goes for what gets
built around a model in a product: a retrieval pipeline, a memory store, a framework, a router, a guardrail model.

What holds up across studies, vendors and the systems this skill was written from is smaller. Use the simplest
structure that does the job. Limit instructions to what the agent cannot find and would get wrong. Enforce in
code the rules that must hold. Check independently, using the result the way its user would. Judge a change on
cases it was not written from. Remove scaffolding once the model no longer needs it. This skill is that
evidence, sized to the task in front of you, with a reference library behind it for each part of an AI system.

`agent-craft` picks the path below by itself. `agent-craft review [target]` forces a review.

## Whose decision wins

1. **The person's own words.** Build what was asked, at the size it was asked. Where this skill disagrees with
   the request (ten reviewers for a small change, a blocking gate after one incident, "stop and ask whenever
   unsure" for a run nobody watches), say so first in two or three lines with the reason and offer the smaller
   option. Then build what they asked unless they choose otherwise. Do not swap it silently, and do not decide
   something they asked for is not worth doing without telling them.
2. **The system's existing homes.** Its instruction files, its harness, its cases, the place its records live.
   Fit them. Do not start a second home for something that has one.
3. **This skill**, for everything the first two leave open.

Anything you add beyond the request is an offer, listed separately, and is not built until accepted.

## Size the work first

| The task | What to do |
| --- | --- |
| A typo, or wording that cannot change behaviour | Make the edit. Nothing else |
| A small change to a prompt, a brief, an instruction file or a memory file | [instructions.md](references/instructions.md). The smallest wording that replaces existing text. When many runs depend on it, compare old against new ([evals.md](references/evals.md)). For a memory file, [memory.md](references/memory.md) as well |
| Something that runs keeps going wrong: asks too much, says done when it is not, ignores a rule, loops, repeats an action after a restart | The loop below, from step 1. Then [unattended.md](references/unattended.md) for asking, finishing, stopping and replay, or [instructions.md](references/instructions.md) for a rule that is ignored |
| A spec, ticket or task description that an agent will build from | Size it to the change. For a small fix: what is wrong, what is right, and the check that shows it. Leave the how to the builder, add no requirement the request does not call for, and mark what you assumed. For anything larger, or a request that rests on a linked spec, [instructions.md](references/instructions.md), Specs |
| A new agent, pipeline, workflow, orchestration or subagent brief | [architecture.md](references/architecture.md) first. [unattended.md](references/unattended.md) as well when no person watches it run. [frameworks.md](references/frameworks.md) when the question is which SDK, framework or runtime |
| A new or changed skill | [skills.md](references/skills.md) |
| An agent underperforms and it is unclear why, "a better model or a better harness?", or a repository is being set up for agents | [harness.md](references/harness.md) |
| A tool or a script that agents will call | [tools.md](references/tools.md). For an MCP server, or connecting to one, [mcp.md](references/mcp.md) as well |
| "Is it better?", an eval, an LLM judge, a benchmark claim | [evals.md](references/evals.md) |
| Knowledge for a model: search, RAG, citations, memory across sessions | [retrieval.md](references/retrieval.md) or [memory.md](references/memory.md). First ask whether it fits in the prompt |
| Cost, speed or which model | [models-cost.md](references/models-cost.md). [context.md](references/context.md) when a long conversation or the cache is involved |
| The agent acts for someone where it cannot be undone (sends, pays, deletes), or a person confirms, approves or reviews what it does | [approvals.md](references/approvals.md) |
| Text the system does not control, credentials, a sandbox, a guardrail, "can it be tricked" | [security.md](references/security.md). [data-compliance.md](references/data-compliance.md) for what data may go where |
| An AI feature going live: structured output, streaming, retries, fallbacks, hosting | [production.md](references/production.md). [observability.md](references/observability.md) for traces and feedback |
| What the user sees: chat, progress, questions, errors, generated UI | [product-ux.md](references/product-ux.md) |
| A voice agent, or an agent that drives a browser or desktop | [voice.md](references/voice.md) or [computer-use.md](references/computer-use.md) |
| A new model or effort level under an existing system | Re-run its cases first. Then [models-cost.md](references/models-cost.md) for effort, and the removal pass in [instructions.md](references/instructions.md), re-running after each removal |
| A review or audit of an existing system | "Review" below. Report findings; change nothing unless asked |
| How to call an API or SDK for any of the above | The claude-api skill or the vendor's own skill. This skill decides what to build |

## The loop

For a fix to something that keeps going wrong, and for any change the table sends here.

1. **Start from evidence.** A real failure seen in real runs more than once, or once where the harm cannot be
   undone, or a need the owner stated. Count it. With no evidence of a repeated cost, the right change is
   usually none.
2. **Read the transcripts and find the first thing that went wrong.** Later errors mostly follow from it. Name
   the cause: the instructions never said it, the agent could not see or do what it needed, two instructions
   or an instruction and a hook conflict, the structure is wrong for the work, the model cannot do it, or the
   check that flagged it is itself wrong.
3. **Choose the smallest fix at the right layer,** in this order:
   1. Remove or repair text that conflicts, repeats, or has outlived its reason.
   2. Fix what the agent could not see or do: the tool, the environment, the missing fact.
   3. Reword in place, with the smallest wording that replaces existing text. Do not append a dated rule.
   4. Move it into code when it has to hold every time.
   5. Add structure (an agent, a stage, a check, a gate) only when the first four cannot work.
4. **Before adding structure, answer four questions.** What will it catch or do that nothing else does? How
   will that be counted? What does it cost on every run? What is removed if it never acts?
5. **Check the change** against what it replaces, on cases it was not written from, more than once, and read
   the transcripts ([evals.md](references/evals.md) sizes this to the change).
6. **Ship one change at a time, in its one home.** Record the version and the reason. Watch the first runs on
   new work.
7. **Come back and take things away.** A check that has caught nothing, a rule whose reason is gone, a part the
   current model no longer needs.

## Standing rules

Each rule carries its support. `[measured]`: a study or a reported measurement. `[converged]`: independent
teams report the same. `[vendor]`: one team's guidance on its own models, tools or product, tied to one model
generation. `[spec]`: a published standard or law, with its edition or date. `[field]`: the author's own
systems. Sources and scope: [references/evidence/](references/evidence/), [lessons.md](references/lessons.md).

- **The simplest structure that works.** A script where the steps are known. One model call where one will do.
  A workflow where code owns the order. One agent with tools and skills where the path is open. Several agents
  only for work that splits into independent parts, reading that would flood the main context, a step that
  needs its own tools or access, or a fresh pair of eyes. A framework, a vector index, a memory store, a router
  and a guardrail model are structure too: the index, the store and the router have each lost to a plainer
  baseline in some measurement. `[measured]` `[converged]`
- **One writer per working copy.** Within one branch, checkout or document, only one agent makes changes. The
  others read, search, review and advise. More writers means a copy each, tests after merge and an owner for
  conflicts. `[vendor]` `[field]`
- **Split by context, not by job title.** Roles work where each owns a different artifact. A planner, a
  builder, a tester and a reviewer passing one piece of work along lose information at each hand-off and can
  spend more on coordination than on the work. `[vendor]`
- **Write down only what the agent cannot find and would get wrong.** No overviews, no folder tours, no general
  advice, nothing you assumed. Whatever a file mentions gets used. `[measured]`
- **A rule that must hold every time lives in code:** a permission, a hook, a sandbox that fails closed, a
  scoped credential, a check inside the tool. In one study the best-worded instruction was followed about 78%
  of the time, and in both widely reported deletion incidents the agent's instructions forbade what it did.
  `[measured]` `[converged]`
- **What the model has already read does not change.** Within a conversation the system prompt, the tool list
  and earlier turns stay as they were; new facts, tools and reminders go at the end. In Anthropic's test an
  edit to a cached system prompt cost 25 to 50 times the appended form, and on Claude models with preserved
  thinking it can fail the request. The prompt file itself is still edited in place. `[measured]` `[vendor]`
- **Effort before model, model before structure.** When a model falls short, give it a way to check its own
  work, then raise effort one step, then move up a model. When it costs too much, fix caching first, then lower
  effort and rerun only the failures before changing the model. Count cost per solved task, not per token.
  `[vendor]` `[measured]`
- **Ask at the point of risk, and enforce the answer in code.** Confirm an irreversible action when it is about
  to happen, show what the call will do, and have the code that executes it check the approval. Asking about
  everything trains people to approve everything: in Anthropic's data they approved 93% to 97% of permission
  prompts and caught 13.6% of clearly dangerous commands. `[measured]` `[vendor]`
- **Plain statements.** Say what to do, with its scope, and give the reason where judgement is needed. No
  capitals for emphasis, no "if you..." policies, no pile of "never". `[measured]` `[vendor]`
- **The agent's report is a claim.** "Done" is a state someone can check: the file, the record, the test
  output. An agent judging its own work is lenient. A spoken confirmation and a recap are reports too: neither
  says the action happened. `[vendor]` `[field]`
- **A checker earns its place by what it catches.** Independent, in a fresh context, using the result the way
  its user would, judged against the goal and not the checklist, capped at two rounds, three at most, and
  followed by a change of approach, not another round. One that confirms what was already confirmed is
  ceremony. `[measured]` `[vendor]` `[field]`
- **A change is unproven until it is tried on cases it was not written from,** against what it replaces, more
  than once, with the transcripts read. With 20 cases a 10-point move is noise. `[measured]` `[field]`
- **Scaffolding expires.** A prompt line, a tool or a stage that makes up for something the model could not do
  stops being needed. On a new model, take such parts away one at a time and re-test. Facts and the owner's
  preferences stay. What counts depends on the model: a check line the large Claude models from Opus 5 on no
  longer need still helps small models, low effort and agents that drive a screen. `[vendor]` `[converged]`
- **Untrusted text, private data and a way out do not share one unattended agent.** A ticket, a comment, a web
  page, a pull request, a third-party skill, text pasted from elsewhere, a configuration file in a repository
  the agent works on: all untrusted. Remove one of the three, or put a person or a reliable check between
  them. Narrowing a way out does not remove it. Wording in the prompt and classifiers lower the rate of a
  successful attack and do not bound its damage. `[converged]` `[measured]`
- **Every addition has an upkeep cost and no natural end.** Prefer removing a cause to adding a guard. One
  incident does not justify a permanent gate, and a gate that can stop a deploy or a task is the owner's call.
  `[field]`

## Traps

Facts that defy a reasonable assumption. The first six cost real runs `[field]`; the rest carry their own mark.

- A running thread keeps the instructions it started with. A changed instruction is only tested on new work.
- "Passed" from a checker means its listed points were met, and nothing about what was not listed.
- A model asked whether reported findings are real says yes. Try them on the real thing.
- An instruction the agent's sandbox or permission check refuses fails on some runs, not all, so one clean
  run proves little.
- A test that pins a count, an order or a pixel breaks on the next unrelated change.
- A prompt nobody sees is a stop, and so is a question in a run nobody watches.
- A limit or default you did not set is whatever the SDK ships this month. The OpenAI Agents SDK dropped its
  ten-call cap in v1.0.0-alpha.6, OpenAI's hosted Agents API reviews no action unless `review` is set, and the
  Vercel AI SDK records prompts and replies once telemetry is on. `[vendor]`
- A durable runtime replays steps after a crash. What a step sent before the crash is sent again unless it
  carries an idempotency key taken from saved state. `[converged]`
- A published injection rate or benchmark score describes one configuration. For Claude Opus 5.5 the success
  rate went from about 1% on static attacks to about 55% against an attacker that adapts, and requests that
  fell back to an older model carried about 86%. `[vendor]`
- A coding agent's built-in sandbox is a layer, not a security boundary: on its defaults it can fail open and
  leave tools outside it, and an allowlisted general-purpose domain is still a way out. Run it inside a
  container or VM. `[vendor]` `[converged]`

## Review

`agent-craft review [target]`: an agent, a prompt or brief, an instruction file, a skill, a tool set or MCP
server, an eval, a retrieval, approval or security design, or a whole pipeline.

Read the artifact, and where they exist read recent transcripts of it running; a prompt read without its runs
shows only half. Report findings in order of what they cost. Each one states the evidence (a transcript, a
count, a line), the rule it comes under, and the smallest fix, with deletion considered first. Before proposing
a fix, put it to a skeptic's two questions: is there evidence of a repeated cost, and what is the lighter
version? `[field]` Say what you could not check. Change nothing unless asked.

## What to report

What was asked and what you did. What you added beyond the request, as offers. The evidence: the cases run, how
many times, the transcripts read. What was not checked, stated plainly. Anything you need from the owner goes
first, once, with your recommendation.

## Reference files

Read what the task needs, not everything. A task usually needs one to three of these.

| File | Read it when |
| --- | --- |
| [architecture.md](references/architecture.md) | Choosing a structure or pattern, adding or removing an agent or stage, running agents in parallel, briefing another agent, designing a checker or orchestrator |
| [instructions.md](references/instructions.md) | Writing or editing a prompt, brief, spec, CLAUDE.md, AGENTS.md or rule; moving a prompt to a new model; deciding where prompts are kept |
| [context.md](references/context.md) | A long conversation or agent run costs too much or degrades; setting up or debugging prompt caching; deciding when to compact or clear |
| [skills.md](references/skills.md) | Writing, changing or testing a skill, one is not picked up, or installing someone else's |
| [tools.md](references/tools.md) | Designing a tool, script or CLI that agents call; too many tools; choosing between MCP, a CLI and code execution |
| [mcp.md](references/mcp.md) | Building, deploying or connecting to an MCP server; MCP authorization; trusting a third-party server |
| [harness.md](references/harness.md) | Telling a harness fault from a model limit; setting up a repository for agents; deciding which part of a harness to add, change or remove |
| [frameworks.md](references/frameworks.md) | Choosing an SDK, framework, hosted agent service or durable engine, or deciding whether to use one at all |
| [unattended.md](references/unattended.md) | Anything on a schedule, from a webhook, overnight or for hours; a run that must survive a crash, a deploy or a wait |
| [approvals.md](references/approvals.md) | A person must confirm, approve or review what an agent does; choosing an approval mechanism; replacing prompts with a classifier |
| [evals.md](references/evals.md) | Writing cases, graders or a judge; reading a result; testing in CI; weighing a benchmark claim |
| [observability.md](references/observability.md) | Deciding what to log or trace; choosing an eval or tracing product; using production feedback or an A/B test |
| [retrieval.md](references/retrieval.md) | Search, RAG, chunking, embeddings, citations, tenant permissions, docs for coding agents |
| [memory.md](references/memory.md) | An agent must remember across sessions, or a memory file or store grows, drifts or can be written by others |
| [security.md](references/security.md) | The system reads text it does not control, holds credentials or can act; choosing a sandbox or guardrail; red-teaming; reading an incident |
| [data-compliance.md](references/data-compliance.md) | Deciding which provider may see which data, what is retained or logged, or what a regulation requires |
| [models-cost.md](references/models-cost.md) | Choosing a model or effort level, cutting cost or latency, considering routing, fine-tuning or self-hosting |
| [production.md](references/production.md) | Shipping an AI feature: structured output, streaming, rate limits, retries, fallbacks, gateways, hosting limits |
| [product-ux.md](references/product-ux.md) | Choosing a surface, showing progress, asking the user, errors and recaps, generated UI, how much reasoning to show |
| [voice.md](references/voice.md) | Building or debugging a voice or phone agent |
| [computer-use.md](references/computer-use.md) | An agent drives a browser or desktop, or takes images, PDFs or audio as input |
| [lessons.md](references/lessons.md) | A `[field]` rule needs its story, or a system has taught something new |
| [evidence/](references/evidence/) | A rule needs its source and scope, two rules conflict, or the skill is being revised. One file per reference file, plus a README on how it was checked |

## Related skills

Where they are installed, hand over to them and do not repeat them here: the skill-creator skill for the
mechanics and test loop of one skill; the claude-api skill for Claude API and SDK specifics, model IDs and
current prices; the vercel skills (ai-sdk, workflow, ai-gateway, vercel-sandbox, chat-sdk) for those products'
APIs; workflow-authoring for orchestration script syntax; eng-rulebook's AI-features guide (checks AI1 to AI5)
for reviewing an AI feature's code; the design and writing skills for how an AI surface looks and reads.

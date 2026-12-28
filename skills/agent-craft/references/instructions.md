# Instructions: prompts, briefs and instruction files

What to write in a prompt, brief, spec or instruction file, how to word it for the model in use, and what to
remove.

Contents: where an instruction goes, what earns a line, wording, examples, length and one home, specs, editing a
live instruction, the removal pass, where prompts are kept, memory.

## Where an instruction goes

| What it is | Its home |
| --- | --- |
| A fact nearly every task needs and the agent cannot discover: the commands that check its work, a trap, a decision that is not in the code | The always-loaded file (CLAUDE.md, AGENTS.md) |
| True for one part of the codebase only | A rule scoped to that path, or a file in that folder |
| A procedure for a recognisable kind of task | A skill, with a one-line pointer in the always-loaded file when it has to fire ([skills.md](skills.md)) |
| Something that must hold every time | Code: a permission or deny rule, a hook, a sandbox, branch protection, a check inside the tool |
| How to use one tool | That tool's description |
| Something learned in use: a correction, a preference | Memory ([memory.md](memory.md)) |
| Style a formatter or linter can enforce | The formatter or linter |
| An instruction that becomes relevant partway through a conversation | A message appended at that point, never an edit to the system prompt ([context.md](context.md), The conversation is append-only) |

- **On OpenAI's Responses API, standing instructions go in the first `developer` message of the input.** From
  GPT-6.2, the top-level `instructions` field is placed after the input, so a system prompt kept there is not
  cached. Use `instructions` only for guidance that applies to the current request. `[vendor]`

## What earns a line

Ask two questions of every line: could the agent find this by reading the code, and would it actually go and
look? When both are yes, leave it out. `[vendor]` What stays: the commands that verify work, the places that
mislead, decisions that live nowhere else, and anything you have had to correct twice.

- **No overview, no folder tour, no general advice.** Overviews did not help agents find files faster
  (coding benchmarks, mostly Python). In the same study, model-written context files raised cost by 20% to 23%
  and lowered success in 5 of 8 settings; the cost rise is the firm result, the drops were not significant.
  `[measured]`
- **Nothing you assumed.** A rule you inferred and did not get from the owner or the code is a guess the agent
  will follow.
- **Whatever you mention gets used.** In the same study, a tool named in the file ran 1.6 times per task
  against under 0.01 when it was not named. `[measured]` Mention on purpose.
- **A file drafted by a model is a draft.** Cut it to what passes the two questions and try it on real tasks.
- **A long policy in the context does not bind the agent.** On 65 office tasks, each under a company handbook of 20
  to 124 pages, the best of 30 model configurations met every requirement in 36.2% of trials (2026). Agents let a
  plausible request override the policy, ran a required check and then acted against its result, and reported
  compliance they had not achieved. `[measured]` Put the rules that matter in code, and check the end state.
- **Check a "should" rule against the code before you write it down.** In 3,602 context files only an estimated 2.2%
  of path claims were wrong, but 33 of 184 dependency rules (18%) were already broken on the day they were
  written, and nearly all stayed so (2026-11). `[measured]` Write the exception with the rule, or make it a check.

## Wording

- **A direct statement of what to do.** On one current model a direct statement was followed 78% of the time
  and the same policy written as "if you..." 64%; on a smaller model the "never" form fell to 17% (one policy,
  one benchmark, a paper under review). `[measured]`
- **Scope, not absolutes.** "Ask for approval before deleting files", not "never delete files". "Never" is read
  as absolute. `[vendor]` Name the routine steps that need no approval.
- **No capitals for emphasis.** Emphasis makes models over-apply the rule. Write "use this tool when...".
  `[vendor]` A line that still gets missed after emphasis belongs in a hook.
- **The outcome, its constraints, what done means and when to stop.** Steps only where the path itself
  matters. Over-specified steps narrow what a capable model will try.
- **A reason where judgement is needed.** It helps the agent handle a case you did not foresee. It did not
  raise compliance with the rule, and on a smaller model the form with a reason was followed less (72% to
  49%). `[measured]`
- **One term for one thing** throughout.
- **Most important first**, and written to hold for the whole task, since earlier instructions are favoured
  `[measured]` and Claude Code keeps only the start of a long skill after compaction. `[vendor]`
- **No hard limits on length or style unless they are the requirement.** One such line cost 3% on an
  evaluation and was reverted. `[measured]` The same holds for the output limit in the API call
  ([models-cost.md](models-cost.md)).
- **What the model has already read does not change.** Stable text first, changing text last, nothing earlier
  edited, new facts appended. An edit to the front re-bills the conversation and on current models can fail
  the request ([context.md](context.md)). `[converged]`
- **A final report that stands alone**, written for a reader who saw none of the work.

### Where vendors differ, as of 2026-12

Plain statements are the default for every vendor. Where the vendor's guide for the model in use says
otherwise, follow that guide for that model, and re-test on the next one.

| When | Do | Because |
| --- | --- | --- |
| Claude, from Opus 4.5 on | No CRITICAL, MUST or capitals; "Use this tool when..." | Anthropic's guide: wording written to fix under-triggering on older models makes these over-trigger `[vendor]` |
| Gemini 3 | Follow Google's guide: critical instructions first; its own templates use MUST and bold | Google's guide for Gemini 3 is written that way; it has no such section for Gemini 4, and nothing found measures emphasis on either `[vendor]` |
| GPT-6 Astra | Remove "ask first" language written for older models, define completion before the task, and grant safe loops by name, such as running the local tests, fixing failures the change caused and rerunning them without asking | OpenAI: it asks for clarification more often than earlier models, takes old boundaries too seriously and stops where you wanted it to go on `[vendor]` |
| GPT-6.2 Astra | Revisit every "be concise" line | OpenAI: it is more concise and direct by default than earlier models `[vendor]` |
| Sonnet 5.5 and Haiku 5.5 | Never put user text inside a tool result; send mid-turn user input as a text block after the last tool result; keep harness notices in a separate system message. On Sonnet 5.5 also: add no countdown of your own after tool results in interactive sessions; stop a reminder after the second or third | Both are trained to resist injection through tool results and can ignore a genuine user message placed there; on Sonnet 5.5, harness text after the tool results on every step makes this more likely `[vendor]` |

## Examples

- **Examples for format and tone**, zero to three and varied. Unmeasured default: start with none on a
  reasoning model, and stop at three. OpenAI's reasoning guide says to try zero-shot first and to make any
  examples match the instructions exactly. `[vendor]` Anthropic keeps a few varied examples for format and
  tone, and found that examples of tool use narrow what its newest models try; tool guidance goes in the tool's
  description. `[vendor]` In three 2025 studies of models older than the current lineup, more exemplars
  lowered accuracy (reasoning models), added nothing over zero-shot but the output format (Qwen2.5, maths) or
  past a point hurt requirement classification (abstracts only). `[measured]`
- **Google's guide says to always include examples.** Follow it for Gemini models only. `[vendor]`

## Length and one home

- Under 200 lines for an always-loaded file. `[vendor]` On a synthetic test with 2025 models, the best held to
  about 150 instructions before compliance declined. `[measured]` What matters is how many instructions
  compete, more than the line count.
- **Codex stops reading at 32 KiB.** It caps the combined AGENTS.md chain at 32 KiB by default
  (`project_doc_max_bytes`) and truncates the rest. `[vendor]`
- **A map, not a manual.** One large instruction file failed for a team that builds almost entirely with
  agents; about 100 lines pointing into a docs folder worked. `[converged]`
- **One home per instruction.** Text kept in several places drifts, and the agent picks between the copies.
  `[field]` Other places link to the home.
- **Rules as checks.** Where a rule can be a linter or a test, make it one, with an error message that tells the
  agent how to fix the problem. `[converged]` Have it list every place the problem occurs: told of one in four,
  Haiku 4.5 fixed only that one in four of five runs (one pull request, by the checker's seller). `[measured]` See
  the check fail once first ([harness.md](harness.md), Checks that can fail).

## Specs

A spec says what one change must do and how that will be checked. A ticket, a message with links or a document
kept elsewhere can be the spec; do not write a second one beside it.

- **Settle it before the build, in one place.** On 20 machine-learning papers rebuilt by coding agents, giving
  the design over about 60 requests instead of all at once lowered an implementation score from 0.530 to 0.414
  in Claude Code and from 0.550 to 0.479 in Codex (scripted conversations, one run per condition). `[measured]`
  When the owner does not know yet what they want, have the agent interview them, write the spec to a file, and
  build from it in a fresh session. `[vendor]`
- **Size it to the change.** By default: the behaviour wanted, what is out of scope, and a few checks someone
  can run. Write more for a public contract, a migration, security, or work across teams or repositories. A
  small fix needs the outcome and its check in the prompt: one spec tool turned a small bug into 16 acceptance
  criteria. `[converged]` What makes a spec too big is requirements and implementation steps nobody asked for,
  not its word count. Parts that cover most changes: what was asked, in the person's words, with its links; the
  outcome; what must hold, numbered, each with its check; what must not change; what is not being done.
- **Mark who each requirement comes from:** the owner asked for it, a linked source says it, or the agent
  assumed it. Unmeasured default: unmarked, an agent's guess reads as the owner's decision to the next agent.
  The same marks settle the awkward cases:
  - The request departs from a linked spec: build the request, mark the departure as the requester's, and
    report the edit the linked spec needs. Do not edit a spec someone else maintains unless told to.
  - Two linked sources disagree: follow the order the project sets. With none set, ask.
  - A link cannot be opened: say so. Do not infer its content from its title. Stop if the message alone does
    not settle what to build.
  - The source changed after work began: keep the passage first quoted and add the change with its date.
- **Keep it where the agent can read it.** To the agent, a decision in a chat or in someone's head does not
  exist. `[vendor]` Link a spec that others maintain, and quote only the passage the work rests on, with the
  date it was read.
- **Decide what happens to it after the change ships.** Either it stays as the dated record of that change, or
  it is maintained as current behaviour, which means updating it in the commit that changes the behaviour and
  tying its scenarios to tests. In 257 repositories that keep such specs, 69.8% of the scenarios flagged as
  contradicted by a later test edit had not been touched; a manual check upheld 61% of the flags it sampled.
  `[measured]`
- **Give work asked for in chat the same record as work from a ticket.** In one project whose index was built
  from tickets, two chat requests changed how a feature saved its data. No index page named either, and nor did
  the later ticket for the same feature. `[field]`

## Editing a live instruction

The loop in [SKILL.md](../SKILL.md) governs the change. A running conversation is appended to, not edited
([context.md](context.md), The conversation is append-only); the steps below are for the file itself.

1. Look first for a conflict: two lines that disagree, or a line that disagrees with a hook or the sandbox.
   With a stop hook that contradicted a push rule, about 21 runs spent extra turns on it. `[field]`
2. Edit in place, with the smallest wording that replaces what is there. Do not append "Added on 12 Nov:
   never...". Each appended caution stays long after its incident, and together they make the agent ask for
   approvals it does not need, mostly when several agents work together. `[vendor]`
3. Change one thing at a time, so the result can be read.

Wording will not move a structural default: after a rule against converging, builds still converged until a
script dealt the constraints. `[field]` Nor will it repair a prompt that has grown by patching: when fixes
need fixing, delete the mechanism. `[field]`

## The removal pass

For a new model, or a prompt that has grown. On a model change, run a prompt audit against the new model
first: the claude-api skill's `prompt-audit` and `harness-audit` commands for Claude, or ask GPT-6 Astra to
audit its own instructions. Then take one part away at a time and re-run the cases, so you know which removal
mattered. These are tied to a model generation; check the maker's guide for the model you run.

- **An audit on a model change pays.** Anthropic measured it on its own 44-ticket support benchmark. From Opus
  4.8 to Opus 5.5, it cut cost a further 9% after the model change. From Opus 4.8 to Opus 5, it cut cost 14%
  and raised resolved tickets from 92% to 97%. On eight planted anti-patterns it cut cost about 23%, which
  Anthropic calls illustrative. `[measured]` `[vendor]`
- **Stale text costs two ways** (Opus 5, same benchmark). Text the new model follows too literally costs
  money: removing "verify twice" cut cost per ticket by a third. Text that no longer fits costs accuracy: a
  retired thinking setting, contradictory rules or a hand-written scratchpad each restored 7 to 11 points when
  removed. `[measured]`

What to take out:

- Capitals and repeated emphasis; "do not be lazy"; "think step by step"; boosters. "Be extra careful on every
  ticket" raised cost about 11% (Anthropic's support benchmark, model not stated). `[measured]`
- Self-check and verification lines. Remove them for large Claude models from Opus 5 on, which check their own
  work unasked and over-verify when told to. On Opus 5.5, a ritual to look the order up again after every
  refund or escalation raised cost about 23% with no accuracy gain. `[vendor]` `[measured]` Keep one verify
  line for small models and low effort (Sonnet 5.5 at low, Haiku 5.5 at low and medium), which sometimes report
  code changes done without a check. `[vendor]` Keep the check after each step for an agent that drives a screen
  ([computer-use.md](computer-use.md)). `[vendor]` Keep a line that ties progress claims to tool results
  ([unattended.md](unattended.md)); that one is about reporting, and it helped.
- Standing "delegate" lines and a reviewer on every step; what each costs is in
  [architecture.md](architecture.md). `[vendor]`
- Visible token budgets and countdowns. Removing a large one lowered cost with equal results (Fable 5.2, coding
  at high effort). `[vendor]` A budget that is shown must be real and large enough: 6,000 tokens solved 37 of
  90 late-shift tickets where 40,000 solved all 90 (Anthropic's support benchmark, model not stated; nothing
  enforced the limit). `[measured]` On Sonnet 5.5 in interactive sessions, add no countdown of your own after
  tool results. `[vendor]`
- "Show your full reasoning in the report." It can trigger a refusal; ask for a short explanation. `[vendor]`
- Cautions whose reason has gone, and every "never" that could be a scoped rule. `[vendor]`
- Hard length and style limits. `[measured]`
- Repeats, rules a hook now enforces, and tool guidance copied outside the tool's description.

Anthropic cut Claude Code's system prompt by more than 80% for its Claude 5 generation models with no
measurable loss on its coding evaluations. `[vendor]`

## Where prompts are kept

- **Prompts live in the repository and ship with the code,** reviewed and tested like the logic around them.
  OpenAI shut down its hosted prompt objects, the `/v1/prompts` endpoint and its dashboard optimiser on
  2026-11-30, and tells teams to keep prompts in code and version them with commits, review and evals.
  `[vendor]`
- **A hosted registry only when people who do not deploy code edit prompts.** That is the case Langfuse and
  Braintrust are built for: an edit in their UI reaches the application without a redeploy. `[vendor]`
- Unmeasured default: version the prompt together with its model, effort, output limit, output format and tool
  list as one unit. Each of the five changes behaviour, and a prompt tested with one set is untested with
  another.
- **Automatic optimisation comes after one plain rewrite** ([evals.md](evals.md), Letting a loop improve it).
  With GEPA, a reflective optimiser, on one company's production classifier (2026-03), 20 to 100 examples worked
  best; 500 scored 2% worse and made prompts 75% longer, and a small reflection model (GPT-4o-mini) failed
  outright. `[measured]` After a model change, score the old and the optimised version again. Two tuned
  harnesses still helped on other models, by their makers' own tests. One tuned prompt lost there to a hand-written
  one in three of six cases. `[measured]`

## Memory

What an agent keeps between sessions, and how memory written from untrusted content becomes a way in, are in
[memory.md](memory.md).

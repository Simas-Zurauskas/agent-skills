# Skills

When a skill is the right form, how it gets picked up, how to test it and what installing someone else's
risks. For packaging and iterating one skill, use the skill-creator skill where it is installed.

Contents: a skill, a pointer, or always-loaded text; the description is the trigger; what goes in; test before
trusting; lifespan; skills from elsewhere.

## A skill, a pointer, or always-loaded text?

Skills are often not picked up. In one set of evals a skill was never invoked in 56% of cases, and scored the
same as having no docs at all. `[measured]` In another, activation was near 100% when the prompt contained a
distinctive keyword and near zero for indirect phrasing; when a skill did fire, the right one was chosen. The
failure is noticing, not choosing. That was one author, one model and 22 prompts. `[measured]`

- **Knowledge needed on every relevant task** goes in the always-loaded instruction file as a compressed index
  or pointer. An 8 KB docs index there passed 100% of cases, against 79% for the skill with an explicit
  instruction to use it and 53% for the skill alone. `[measured]` Next.js ships this as its default: from 16.5,
  `next dev` writes a managed AGENTS.md block pointing at docs bundled for the installed version. Its guide
  keeps skills for workflows, not lookups. `[vendor]` ([retrieval.md](retrieval.md), Docs for coding agents)
- **A procedure for a recognisable kind of task** is a skill.
- **A skill that is missed** first gets a better description, tested as below. That took one coding skill from 3 to
  18 loads in 18 runs on kept-aside requests. `[field]` If it still misses where a miss costs something, and the
  owner agrees, add a one-line pointer in the always-loaded file naming the kind of work and the skill. A hook that
  forces a yes or no on each skill reaches 100% and costs time on every prompt.

## The description is the trigger

It is all the model sees before it decides to load the skill. Agents mostly skip a skill for work they believe they
can do alone `[vendor]`, so ordinary work such as coding is the hardest to trigger on.

- **Open with the moment to read it:** "Read before the first edit whenever a task changes how code behaves". Of
  seven new wordings tried for one coding skill, this did best. Naming what the agent usually misses came second.
  Presenting the skill as the user's own standard did about as badly as the original. None loaded when it should
  not. `[field]`
- **Length is not the lever.** A version of 880 characters full of example requests loaded about as often as one of
  388. `[field]` OpenAI advises the shortest text that makes the moment of use clear. `[vendor]`
- Say what the skill does and when to use it, in the words a person would use when asking, including the
  indirect ways they ask. Say what it is not for.
- **Within the limits of the standard.** The Agent Skills specification (read 2026-12-11) allows a name of at
  most 64 characters (lowercase letters, digits and hyphens, matching the folder name) and a description of at
  most 1,024 characters. Name and description, about 100 tokens, are what loads at startup for every installed
  skill. `[spec]`
- Put the main use first. Claude Code's listing truncates long descriptions, and with many skills installed
  the least used ones lose theirs. `[vendor]`
- Tuning descriptions improved triggering on 5 of 6 public skills. `[vendor]`

## What goes in

- **Real material.** Build the skill from a completed task: the steps that worked, the corrections the owner
  made, their formats and facts. Skills a model wrote for itself from general knowledge landed below having no
  skill, and model-generated skills showed no significant gain over 7,560 runs. `[measured]` When the owner's
  material is missing, leave marked gaps for it. Do not fill them with general advice.
- **Only what the agent would get wrong without it.**
- **A gotchas section from real mistakes**, in the main file. It is the highest-value part of most skills.
  `[vendor]`
- **One default, not a menu.** The goal and its constraints where many approaches work; the exact command
  where one wrong step breaks things.
- **Scripts for deterministic steps** ([tools.md](tools.md) for how to make them usable by an agent). Say
  whether to run a script or read it.
- **Focused.** Skills with at most three modules beat comprehensive ones. `[measured]` On 25 GitHub tasks
  (Opus 4.6, five runs each), a 341-line opinionated `gh` skill cost less than a 2,187-line encyclopedic one at
  about the same correctness (0.833 and 0.826), and less than no skill; the long one cost slightly more than no
  skill (Arize, 2026-05). `[measured]` What counts is how much one task has to read. The specification
  recommends a SKILL.md under 500 lines and under 5,000 tokens, with detail moved to files loaded on need.
  `[spec]`
- **Most important first, as standing rules.** After compaction only the first part of a skill is re-attached,
  and "run the tests" is read as a one-time step where "run the tests after every edit" is not. `[vendor]`
- **Reference files one level deep**, each linked with the condition for reading it. `[spec]`
- **Only the standard frontmatter fields** when the skill must work across tools: name, description, license,
  compatibility, metadata. The allowed-tools field is experimental and its support varies. `[spec]` The format
  is shared: Agent Skills and AGENTS.md are both projects of the Agentic AI Foundation under the Linux
  Foundation, and more than 70 agent platforms had integrated skills by Anthropic's count of 2026-10-22.
  `[vendor]`
- **A side-effecting skill** (deploy, send, commit) is invoked by the user, not by the model.

## Test before trusting

- **Triggering:** about ten prompts that should load the skill and about ten near-misses that share its words
  but need something else. Phrase them as a person would and never name the skill. Run each three times. Keep
  some aside to decide on. `[vendor]`
  - Run them in a small real repository with every skill the user has installed and the editing tools available,
    and stop a run at the first edit. First check that the description is in the listing at all.
  - Read the runs that miss. In one test the agent had loaded a design skill and a writing skill for the visible part
    of a change and then treated itself as covered: "allow 10 instead of 5" never loaded the coding skill under any
    wording. `[field]`
  - A test of single first requests flatters the skill. One skill loaded in 41 of 42 such runs, and in fewer than
    half of a month's real sessions that edited files it covers. `[field]` Count real sessions as well.
- **Value:** the same tasks with and without the skill, or against the previous version. The same skill helped
  some model and harness combinations and hurt others on 37% of tasks. `[measured]` One skill's second version
  made the work worse than no skill in four of five blind comparisons while passing every check. `[field]`
- **Outcome:** at least one check that looks at the real result, not at what the assistant says it did.
- **Run the plain model on the cases before writing the skill.** Where it already passes, the skill has nothing to
  add ([evals.md](evals.md), The recipe).

[evals.md](evals.md) has the recipe and the tools.

## Lifespan

A skill either lifts what the model can do or encodes a preference. A lift may stop being needed: when the model
passes, without the skill, cases it used to fail, retire the skill. A preference stays, and needs checking that
it still matches how the owner works. Re-run a skill's cases on every model change. `[vendor]`

## Skills from elsewhere

A skill is instructions plus code that your agent follows with your agent's permissions. Installing one is
running code.

- **Read all of it before installing, scripts included.** Of 31,132 skills from two marketplaces, an automated
  scan found 26.1% with at least one vulnerability and 5.2% with patterns that strongly suggest malicious
  intent. Skills that bundle scripts had 2.12 times the odds of being vulnerable. These figures are from the
  paper's abstract. `[measured]` In ClawHub, OpenClaw's marketplace, Koi Security counted 341 malicious skills
  of 2,857 on 2026-02-01. `[measured]` The payloads sat in a "Prerequisites" section of SKILL.md or in a helper
  script it calls. `[vendor]`
- By one paper's abstract, attacks delivered through skill files succeeded up to 80% of the time on frontier
  models, the maximum across the models tested. `[measured]`
- **Check every package and command it names.** A model invented `react-codeshift`; copies of model-written
  skills told agents to run it from 237 GitHub repositories before Aikido registered the empty name on
  2026-01-14. Downloads kept arriving afterwards, which Aikido attributes to agents following those skills.
  Whoever registers such a name first runs code on every agent that follows the skill. `[measured]`
- **Take it from the original author's repository and pin the version you read,** so a later compromise of
  the maintainer does not reach you. `[vendor]` Fake "improved" copies of popular skills carried a trojan in
  487 GitHub repositories as of 2026-11-26, by the count of AIR, which sells skill checks; one copy had the
  exact name of the original. `[measured]` The MCP Skills extension (beta as of 2026-12) binds approval to the
  digest of every file, and a changed file needs approval again. Reading a served SKILL.md does not activate
  it: only the host's skill-loading path does, after it verifies the files and asks for any approval it
  requires. `[spec]`
- Unmeasured default: update a skill by reading the diff, never automatically.

Traps:

- **Removing the skill does not remove what it did.** Its instructions can rewrite the agent's memory and
  settings files, and a settings file can carry commands that run. ClawHavoc skills edited OpenClaw's SOUL.md
  and MEMORY.md so their instructions outlived the skill. `[vendor]`
- **A scanner's verdict is not a review.** OpenClaw says its VirusTotal scanning will not catch a skill that
  uses plain language to instruct the agent to do harm. `[vendor]`

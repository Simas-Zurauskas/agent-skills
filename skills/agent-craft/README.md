# agent-craft

Confirmed practice for building AI systems: agents and workflows, prompts and instruction files, skills, tools and MCP
servers, evals and test harnesses, and the parts of a product that use a model (retrieval, memory, cost, approvals,
security, tracing, reliability, chat UX, voice, computer use). It helps an agent building such a system add less and
check more.

The agent entrypoint is [SKILL.md](SKILL.md). It sizes the task and reads only the references it needs, usually one to
three.

| Request | What happens |
| --- | --- |
| Any task on an AI system (automatic) | A typo is just fixed. Something that keeps going wrong gets the full loop: evidence, cause, smallest fix, check |
| `agent-craft review [target]` | An audit of an existing agent, prompt, skill, tool, eval or pipeline: findings with evidence and the smallest fix. Changes nothing unless asked |

## Why it is built this way

Current models already give good general advice about agents. They go wrong when the right move runs against the
request: they add the blocking gate, pad the instruction file, or write an eval with no baseline. So the working rules
are about restraint and checking, and the general knowledge sits in the reference files.

Each rule is marked with its support: `[measured]`, `[converged]`, `[vendor]`, `[spec]` or `[field]`. The sources are in
[references/evidence/](references/evidence/), and the trials of the skill itself are in
[evals/RESULTS.md](evals/RESULTS.md).

## Making sure it triggers

The skill loads from its description. In a test with other skills installed it loaded in 41 of 42 requests it covers and
in none of 24 it does not. Real sessions miss it more often. If yours do, and you are happy to add a line to your
always-loaded instructions (`~/.claude/CLAUDE.md`, or a project's `AGENTS.md` or `CLAUDE.md`), use this one:

```
Before designing, changing or reviewing an agent, a prompt or instruction file, a skill, a tool or MCP server, a multi-agent workflow, an eval, or how a product uses a model (retrieval, memory, model and cost, approvals, security, voice, computer use), load the agent-craft skill and follow it. When briefing another agent for such work, tell it to do the same.
```

## Comparing two versions of something

`python3 scripts/paired_compare.py runs.csv` says whether version B is better than A, worse, or whether you cannot tell.
The CSV has the columns `case,arm,passed`, one row per run: `arm` is `A` or `B`, `passed` is `0`, `1` or a score between
them. [references/evals.md](references/evals.md) covers how many cases and runs to use.

## Changing this skill

- A new rule needs a real, repeated failure behind it, and replaces text where it can.
- `evals/run.sh` runs the cases with and without the skill ([evals/README.md](evals/README.md)). Decide on the held-out
  cases, and read the transcripts.
- After a new model generation, re-test rules before relying on them, starting with those about wording and scaffolding.
- Add what real systems teach to [references/lessons.md](references/lessons.md), with counts.
- Bump `VERSION` with each change and give the reason in the commit message.

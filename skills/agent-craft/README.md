# agent-craft

Confirmed practice for building AI systems: agents and multi-agent workflows, prompts and instruction files,
skills, tools and MCP servers, evals, and the parts of a product that use a model (retrieval, memory, model
choice and cost, approvals, security, observability, production reliability, chat UX, voice and computer use).
It exists so that an agent building such a system adds
less and checks more, and so that the evidence for each rule is in one place.

The agent entrypoint is [SKILL.md](SKILL.md). It sizes the task and reads only the references it needs.

| Request | What happens |
| --- | --- |
| any task on an agent, prompt, instruction file, skill, tool, MCP server, eval, or a product feature that uses a model (automatic) | Sized to the task: a typo is just fixed; a fix to something that keeps going wrong goes through the loop (evidence, cause, smallest fix, check, record, remove) |
| `agent-craft review [target]` | An audit of an existing agent, prompt, skill, tool set, MCP server, eval, retrieval, approval or security design, or pipeline: findings with evidence and the smallest fix; no changes unless asked |

## Why it is built this way

Run without the skill, a current frontier model already gives good general advice about agents. On this
skill's own eval cases it passed six of the eight that ask for advice unaided ([evals/RESULTS.md](evals/RESULTS.md)). It goes wrong when it is asked to do something and the right
move runs against the request: it adds the blocking gate, pads the instruction file, writes the eval with no
baseline, builds the reviewer agent without asking what it will catch. So the skill's working rules are about
restraint and checking, and the general knowledge sits in the reference files with its sources.

Every rule carries a mark for how well it is supported: `[measured]`, `[converged]`, `[vendor]`, `[spec]` or
`[field]`. Each reference file has a paired evidence file in [references/evidence/](references/evidence/) that
holds its sources, each checked against its text, with the scope of every number. [references/lessons.md](references/lessons.md) holds the field evidence.

## Making sure it triggers

Skills are not always picked up from their description alone, and least of all when the request is indirect
("make the builder stop asking for approval"). Add one line to the always-loaded instructions
(`~/.claude/CLAUDE.md`, a project's `AGENTS.md` or `CLAUDE.md`):

```
Before designing, changing or reviewing an agent, a prompt or instruction file, a skill, a tool or MCP server, a multi-agent workflow, an eval, or how a product uses a model (retrieval, memory, model and cost, approvals, security, voice, computer use), load the agent-craft skill and follow it. When briefing another agent for such work, tell it to do the same.
```

## Maintaining it

- The files in `references/evidence/` are dated. After a new model generation, re-test a rule before relying on it, the
  ones about wording and scaffolding first; those have reversed before.
- A task reads SKILL.md and one to three reference files. The evidence files and `lessons.md` are look-up
  files. That is why there are 21 references while the skill itself advises few modules: each one is read only
  when its topic is in the task.
- `references/lessons.md` collects what real systems teach. Add to it, with counts.
- A new rule needs a real, repeated failure behind it and has to replace text where it can. The skill is held
  to its own loop.
- `evals/run.sh` runs the cases with and without the skill ([evals/README.md](evals/README.md)). Decide a
  change on the held-out cases and read the transcripts.
- `VERSION` holds one integer; bump it with each change and give the reason in the commit message.

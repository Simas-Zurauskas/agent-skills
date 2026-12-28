# eng-rulebook

Engineering guidance for coding agents: 23 short guides on topics such as security, testing, data integrity and
typing, with named checks for writing and reviewing code.

The agent entrypoint is [SKILL.md](SKILL.md). Use `/eng-rulebook` in Claude Code or `$eng-rulebook` in Codex.

| Request | What happens |
| --- | --- |
| Any development task (automatic) | Picks the one to three guides the change touches and applies them |
| `guide <topic>` | Reads the guides you name, from [the index](references/README.md) |
| `check [ref]` | Reviews a change |
| `audit` | Audits the codebase against every check that applies |
| `audit basics` | The same, for the most consequential checks only |
| `recheck <report>` | Verifies an earlier report |

- **Tool presets:** [checks/](checks/README.md) has optional ESLint, TypeScript, Ruff, mypy, PHPStan and Semgrep configs
  that automate some checks.
- **Older reports:** [MIGRATION.md](MIGRATION.md) lists what changed in each version, for reading a report made with an
  earlier one.
- **After a change to the skill:** run `node meta/check.mjs`.

# Optional tool integrations

Opt-in presets that make some checks mechanical. Extend them from the project's own config, keep the
project's established gates, and pin the skill version a gate depends on. They follow the documented
behaviour of TypeScript 6 and 7, ESLint 10, Ruff 0.17, mypy 2.x, PHPStan 2.4 and Semgrep 1.189.

- `tsconfig/eng-rulebook-base.json`: compiler strictness. `tsconfig/eng-rulebook-node-erasable.json`
  is a second `extends` entry for code Node runs directly (TS5).
- `eslint/eng-rulebook-base.mjs`: type-aware typescript-eslint rules for TS1 to TS3, RES1 and COM1.
  With TypeScript 7 installed they need TypeScript 6 installed as `typescript`.
- `ruff/eng-rulebook-base.toml`: adds measured rules to Ruff's defaults; needs Ruff 0.16 or later.
- `mypy/eng-rulebook-base.toml`: strict mypy with error codes for PYTYPE3 and COM1.
- `phpstan/eng-rulebook-base.neon`: level 10, with a reason required on every ignore.
- `semgrep/`: pattern rules for the guides named in each file. Validate with
  `semgrep --validate --config checks/semgrep/`.

A match is a lead: check input reachability, upstream guards and framework guarantees before
reporting it. Zero hits do not prove the check passes. Before writing a custom rule, prefer the tool
that already covers the area: `zizmor` for GitHub workflows, `supabase test db` and the Security
Advisor for Supabase policies, `squawk` for PostgreSQL migrations.

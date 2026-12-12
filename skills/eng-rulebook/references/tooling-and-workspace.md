# Tooling and workspace integrity

## Applicability

Project setup, dependency resolution, build and test commands, CI, generated artifacts, workspace
boundaries and agent instruction files.

## Checks

### TOOL1 — Checks are discoverable and reproducible

The exact commands for format, lint, type check, tests and a single test belong in the instruction
file, pass from a clean checkout and run in CI, because agents guess at or skip checks nobody named.
Report one that is missing or fails, and in development propose the line rather than add it. Use
supported runtimes and committed lockfiles, and install without resolving new versions. Do not
switch off a package manager's protections (release-age gate, build-script approval) to get an
install through: [BUILD1](supply-chain-and-build-integrity.md). Reuse the current formatter, linter
and test harness before adding another.

### TOOL2 — Tools check the code they claim to check

ESLint 10 resolves `eslint.config.*` from each file's directory and ignores `.eslintrc*`: run
`npx eslint --print-config <file>` per package. Next.js 16 `next build` no longer lints, and
`typescript.ignoreBuildErrors` skips the type check. A type check from tsrs or Biome is not `tsc`,
and `tsc` decides when they differ. Compare include and exclude globs with the diff. Stale
suppressions must fail: mypy `warn_unused_ignores`, Ruff `RUF100`, PHPStan
`reportUnmatchedIgnoredErrors`, `@ts-expect-error` with a description. Before reporting, scan the
diff for added suppressions and casts ([review.md](../review.md) has the search). Diagnose a failing
check before changing expectations, fixtures, suppressions or configuration, and tell a changed
contract from a regression or an environment failure. Language holes: [type safety](type-safety.md),
[Python](python-typing.md), [PHP](php-typing.md).

### TOOL3 — Sources and artifacts remain connected

Edit generator inputs and regenerate the outputs instead of patching generated code. Tracked outputs
stay fresh, and test or secret assets stay out of production. Check the installed or built artifact
where source-only runs can hide missing files, dependencies or platform gaps.

### TOOL4 — Workspace ownership and hygiene are clear

Distinguish maintained repositories, generated or vendored code, sandboxes and legacy references.
Ignore transient outputs and protect secret paths; ignored does not mean safe to expose. Keep
independent repositories' legitimate version differences.

### TOOL5 — Agent context has one useful, maintained home

Instruction files (AGENTS.md, CLAUDE.md, rules files) hold only what an agent cannot infer and would
get wrong: exact commands, misleading places (live legacy code not to copy), decisions not visible
in the repository, mistakes corrected more than once. Overviews, file tours and unedited generated
files add cost without helping. Word rules as "use X for Y because Z", without capitals for
emphasis, one home per rule. A change to a convention or command updates the file too. A rule that
must always hold belongs in a lint rule, type, test, hook or CI step whose message states the
remedy; prose rules are often not followed. When editing such a file, cut "always verify", "run
everything" and "read all docs first" lines and keep the commands.

## Sources

- [Claude Code best practices](https://code.claude.com/docs/en/best-practices)

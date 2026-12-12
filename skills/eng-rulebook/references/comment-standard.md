# Comments and executable documentation

## Applicability

Comments, docstrings, suppression directives, generated contracts and non-obvious constraints.

## Checks

### COM1 — Preserve machine-consumed meaning

Check consumers before removing license or tool markers, annotations, codegen contracts or
suppression directives; a changed contract comment may need regeneration. A new suppression names
the checker error it silences, found by removing it and running the checker; delete one for an error
the checker does not raise. [TOOL2](tooling-and-workspace.md) has the settings that make stale
suppressions fail.

### COM2 — Explain what the code cannot express

Record surprising invariants, units, ordering, race, platform and lifecycle constraints, and
deliberate tradeoffs at the code they govern, including why code that looks unnecessary must stay.
Prefer a clear name to a comment that narrates the code. Take the rationale from code, tests or
maintained decisions; do not invent one. Link to the maintained source instead of copying a
specification into comments. A documented contract (a docstring's "raises", `@throws`, PHPDoc, a
spec comment) is an obligation the change keeps or updates.  Write current intent: no change history
and no comments about the edit itself ("updated to use X as requested"). A TODO names the missing
work or what triggers it.

### COM3 — Changed code and comments remain consistent

Read each comment in the region you change and update or delete what no longer matches. Treat
existing comments as claims to check against code, callers and tests before copying a pattern or
removing a protection. Report a stale comment as a defect only with the wrong change it would cause.
Instruction files are [TOOL5](tooling-and-workspace.md)'s.

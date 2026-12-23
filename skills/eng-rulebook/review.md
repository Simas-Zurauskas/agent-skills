# Change review and report verification

Both modes use the checks in [the index](references/README.md) and the evidence, verification and
finding format of [the audit](audit.md), without its full-inventory requirement.

## Check

1. Resolve the comparison. With `ref`, compare the working tree with that ref; otherwise use the
   default branch's merge-base, falling back to HEAD (or the empty tree before a first commit).
   Include staged, unstaged and untracked nonignored work, report the chosen base, and do not
   fetch or switch branches. No changes means nothing to check.
2. Before judging, list added suppressions, casts and skips (TOOL2, COM1, TS3, TEST9), new files
   included:
   ```sh
   p='eslint-disable|biome-ignore|@ts-ignore|@ts-nocheck|@ts-expect-error|# type: ignore|pyright: ignore|# noqa|@phpstan-ignore|\bas any\b|as unknown as|cast\(|\.skip|\.only|\bxit\(|mark\.skip|markTestSkipped'
   git diff -U0 <base> | grep -E "^\+.*($p)"
   git ls-files -z --others --exclude-standard | xargs -0 -r grep -nE "$p"
   ```
   Then look for hunks and new files that do not trace to the stated change (SIM8); tests deleted
   or loosened, snapshots rewritten, production edits made to satisfy a test (TEST9); broad catches
   and fallback values (RES1); production branches on test identity (TEST4); new dependencies
   (BUILD1); a second implementation of an existing helper (SIM1); a changed rule or guard with an
   unchanged copy (SIM4); code removed only to clear a check; edits to generated files
   (TOOL3); a refactor mixed with a behaviour change (SIM7); and instruction-file or doc statements
   the change makes false (TOOL5, SIM8).
3. Inspect changed behaviour, not file names: select the applicable checks and follow affected
   callers, schemas and contracts. Authorization, payments, migrations, external effects and build
   or instruction changes get their consequential checks even in a small diff. Report only problems
   the change introduces or worsens; note a serious pre-existing issue separately.
4. Run the relevant authorized checks, read changed test assertions against the intended contract,
   and verify consequential findings as [the audit](audit.md#4-verify-and-reconcile) does.
5. Answer with findings or an explicit clean result, the verification done and its limits. Report
   a clean result from reading alone as "reviewed, not executed".

For a non-Git input, compare the before and after the user supplied, or say what is missing.

## Recheck

Read the supplied report (for a directory, its executive report and linked findings) and establish
its code scope, snapshot, guide version and claims. When several reports could be meant, ask first.

For each finding, locate the current code, inspect the claimed remedy with its affected callers and
tests, and run the relevant authorized checks. Missing evidence is not a fix. Classify each as:

- **fixed:** current evidence shows the failure or cost is gone.
- **still-open:** the original problem remains.
- **regressed:** a fix is evidenced and the problem has returned; an unchanged finding is not.
- **rule-changed:** the finding depended on a rule since relaxed or removed. Claim no code fix; if
  the defect is still independently real, say so with its current severity.
- **unverified:** the code, runtime evidence or old rule meaning cannot be established.

Interpret old numbered sections against their recorded version, using history, snapshots and
[the migration note](MIGRATION.md); an unchanged heading does not prove unchanged rules. Cite an
obligation that has moved to another check under its new owner, naming both IDs.

Apply the audit's evidence and independent-verification rules, and check affected behaviour for
regressions, reporting new issues there separately. Write one new report in the audit's output
location that links the original, keeps finding IDs and separates code changes from rule changes;
never modify the original report.

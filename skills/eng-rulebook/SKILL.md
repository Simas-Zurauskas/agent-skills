---
name: eng-rulebook
description: 'Apply engineering guidance before nontrivial development or refactoring, selecting relevant guides for the task. Emphasizes simple maintainable solutions and meaningful tests. Also use for explicit guide requests, reviewing a change (check), a full codebase audit (audit), a priority-check audit (audit basics), or verifying a previous report (recheck). Audit topics are selected by the agent from the codebase.'
---

# Engineering rulebook

Engineering checks for writing and reviewing code. The user's request, the project's own
instructions and the code as it stands come first; this skill covers what they leave open.

## Commands

| Invocation | Action |
| --- | --- |
| Automatic during development, or bare `eng-rulebook` with a task | Apply the principles and workflow below. |
| `guide <topic> [topic…]`, or `<topic> [topic…]` | Read those guides from [the index](references/README.md). Reading one does not authorize a change. |
| `check [ref]` | [Review a change](review.md#check). |
| `audit` | [Audit](audit.md) against every applicable check. |
| `audit basics` | Same procedure and evidence standard, for the most consequential applicable checks. |
| `recheck <report>` | [Verify an earlier report](review.md#recheck). |

`$eng-rulebook …` in Codex, `/eng-rulebook …` in Claude. Audits take no topic arguments: for an
`audit security`-style request, name the commands and ask which is meant (`all` is an alias of
`audit`). [audit.md](audit.md#resolve-repository-scope) decides which repositories an audit covers.

## Principles

- **Change what the request needs and nothing else.** No unrequested features, options,
  abstractions, refactors, documentation, type annotations or error handling, and no edits to files
  the task does not need. A test of the behaviour you changed is in scope; its expected values come
  from the requirement, not from running the code.
- **Reuse before you write.** Before adding a helper, hook, endpoint, type or dependency, search the
  repository for code that already does the job, including code you wrote earlier in this session,
  and check the framework and installed packages. Read a candidate to confirm it fits. When you
  write a second implementation anyway, say why. An API or package name recalled from memory is a
  guess: read the installed version (the guides' version facts date from 2026-12), and confirm a
  new dependency in its registry.
- **Prefer plain code that keeps the guarantees.** Direct code and a little repetition cost less
  than a wrapper, option or layer with no present use. Plain never means dropping authorization,
  boundary validation, data integrity, compatibility or recovery.
- **When documents and code disagree, follow the code and report it.** Where an instruction file,
  comment or doc states one convention and the existing code uses another, follow the existing
  code, and in your final report point out each inconsistency you found. Where they disagree about
  a requirement (security, money, data handling), raise it before building on either.
- **Make the code right, not the check green.** Do not special-case tests or the test environment.
  Do not delete, skip or loosen a test, regenerate expected output, add a suppression or cast, or
  catch an error and return a default, to make a check pass. When a test and the requirement
  disagree, stop and report the conflict.

## Workflow

1. **Look first.** Read the entry points, callers and existing tests of the behaviour you will
   change, and a current example of the pattern you will follow (the first search hit may be
   legacy). Pick guides from [the index](references/README.md) by what the change touches, usually
   one to three, and read the checks that apply; pass their paths to any agent you delegate the
   change to. For a change to authorization, money, stored data, a public contract or recovery,
   note what must stay true and what must be rejected, and settle a consequential ambiguity with
   the user first.
2. **Build in small steps.** When a check first passes, commit or save the diff so a working state
   is not overwritten. After two failed attempts at the same failure, stop editing, re-read the
   requirement and the failing check, then change approach or report the conflict.
3. **Read your diff.** Every changed file and hunk traces to the request; revert the rest or name
   it in the report.
4. **Report.** What changed. The commands you ran and their results. What you did not run or could
   not verify. Every shortcut and deviation: special cases, suppressions, casts, skipped or edited
   tests, new dependencies, instructions you did not follow and why. Each mismatch between
   documents and code. Improvements you saw and did not make.

## Review commands

`check` answers in chat; `audit` and `recheck` write one report. None authorizes fixes, deployment,
new CI gates or installs. A missing tool, a file size, a count or a preferred idiom is not a finding
without a concrete wrong outcome or maintenance cost.

## Maintaining this skill

Do not edit the installed skill while using it on a project. To change the skill itself, read
[authoring](references/_authoring.md) and run `node meta/check.mjs`.

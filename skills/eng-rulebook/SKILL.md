---
name: eng-rulebook
description: 'Read before the first edit whenever a task changes how code behaves, and before judging whether code is correct or ready. Covers features, bug fixes, tickets, refactors, review fixes, tests, scripts that will be kept and one-line changes to a limit, check or query, in any language, even when the request only describes a symptom. Engineering rules for reuse, scope, security, data, recovery, tests and finding every other place a rule lives. Skip for typos, copy, styling alone, throwaway scripts and questions that change no code. Commands - guide, check (review a change), audit, audit basics, recheck (verify an earlier report).'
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
  repository (including code you wrote this session), the framework and installed packages for code
  that already does the job, and read it to confirm it fits. If you write a second implementation,
  say why. An API or package name recalled from memory is a guess: read the installed version (the
  guides' version facts date from 2026-12), and confirm a new dependency in its registry.
- **Prefer plain code that keeps the guarantees.** Direct code and a little repetition cost less
  than a wrapper, option or layer with no present use. Plain never means dropping authorization,
  boundary validation, data integrity, compatibility or recovery.
- **When documents and code disagree, follow the code and report it.** Where an instruction file,
  comment or doc and the existing code use different conventions, follow the code and report each
  inconsistency. Where they disagree about a requirement (security, money, data), raise it first.
- **Make the code right, not the check green.** Do not special-case tests or the test environment.
  Do not delete, skip or loosen a test, remove the code a check objects to, regenerate expected
  output, add a suppression or cast, or catch an error and return a default, to make a check pass.
  When a test and the requirement disagree, stop and report the conflict.

## Workflow

1. **Look first.** Read the entry points, callers and existing tests of the behaviour you will
   change, and a current example of the pattern you will follow (the first search hit may be
   legacy). Pick guides from [the index](references/README.md) by what the change touches, usually
   one to three, and read the checks that apply; pass their paths to any agent you delegate the
   change to. For a change to authorization, money, stored data, a public contract or recovery, note
   what must stay true, what must be rejected and what happens from each prior state (pending,
   cancelled, already done), and settle a consequential ambiguity with the user first.
2. **Build in small steps.** When a check first passes, commit or save the diff so a working state
   is not overwritten. After two failed attempts at the same failure, stop editing, re-read the
   requirement and the failing check, then change approach or report the conflict.
3. **Read your diff, then search for its siblings.** Every changed hunk traces to the request;
   revert or report the rest. After changing a rule, value or guard, search for every other use of
   the data it governs (the same table, type, field or number), not only callers of the code you
   changed: other jobs, screens, languages, help text, SQL, specs and docs may hold the same rule in
   another form (a limit of 5 as `< 6` or "five") or lack the same guard. A search for the old value
   misses those, so also search the whole repository, docs included, for the name of the thing the
   rule is about (`upload`, not only `5`), and read what it finds. Update what the request covers.
   That includes a spec or doc statement your change makes false, unless the project says someone
   else writes that document or that it stays as written (a decision record): then leave it and put
   the edit it needs in the report. Name every other place in the report.
4. **Report.** What changed. The commands you ran and their results. What you did not run or could
   not verify. If the change grants money, credits or access: what takes them back (refund, dispute,
   cancellation) and whether the code does it. Every shortcut and deviation: special cases,
   suppressions, casts, skipped or edited tests, new dependencies, instructions not followed and
   why. Mismatches between documents and code. Improvements you saw and did not make.

## Review commands

`check` answers in chat, the others in one report. None authorizes fixes, deployment, CI gates or
installs. A missing tool, file size, count or idiom is no finding without a wrong outcome or cost.

## Maintaining this skill

To change this skill (never while using it on a project), read [authoring](references/_authoring.md)
and run `node meta/check.mjs`.

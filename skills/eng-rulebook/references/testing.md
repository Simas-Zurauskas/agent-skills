# Meaningful tests

## Applicability

Developing, changing or evaluating automated tests. Protect behaviour people depend on with the
least costly reliable evidence.

## Checks

### TEST1 — Identify the incremental protection

State the changed behaviour or reachable failure and read the existing tests. Reuse or strengthen
them before adding one, or name and run the checks that already show the behaviour. A bug fix comes
with a test that fails on the broken code. Show that a new or strengthened test of consequential
behaviour can fail: revert the production change (`git stash push -- <source files>`) or flip the
changed condition, see it fail, restore. Delete scratch verification (print scripts, exploratory
tests) or make it assert. After a dependency or runtime migration, add one edge-case input from the
release note. Check cosmetic changes by build or by eye. Name any meaningful gap left untested.

### TEST2 — Protect consequential behaviour and failure modes

Prioritize domain rules, authorization and cross-tenant denial, money, data loss, concurrency and
idempotency, compatibility, lifecycle and recovery. Cover each distinct reachable failure (malformed
input, ambiguous timeout, duplicate submission, late completion) by equivalence class, not every
branch. Assert that the failure stays visible and a rejected operation has no effect.

### TEST3 — Use the cheapest faithful test boundary

Use unit tests for logic, integration tests for seams and store semantics, and a few end-to-end
tests for key journeys. Prefer the real implementation, then a fake (including existing fetch,
session or environment controls), then a mock, within the repository's mock policy. Each mock names
the external boundary it replaces; mocking the module under test, or the collaborator whose
authorization, transaction or interaction is the claim, is a defect. A fake of a service you do not
own needs a contract check against the real one, and a shared fake keeps the lifecycle its consumers
rely on. Use the real database when constraints, isolation or races matter; SQLite is not evidence
of PostgreSQL concurrency.
- PostgreSQL: migrate one template, then `CREATE DATABASE … TEMPLATE` per test or worker with no
  open connection to the template. Test row-level security as [security](security.md) SEC9 says.
- Playwright: role and label locators, web-first assertions (`await expect(loc).toBeVisible()`); no
  `waitForTimeout`, `networkidle` or `{ force: true }`.

### TEST4 — Keep the oracle independent and diagnostic

Write the expected value from the requirement, ticket or contract before reading the implementation,
never from the function under test or its algorithm; a literal expected value is not duplication.
When the code is the only source, label it a characterization test. Keep contract literals and old
or malformed inputs explicit. Production code never branches on test identity, environment or
fixture values. Report a test that demands behaviour the requirement does not state instead of
bending the code to it. Assertions fail on plausible wrong outcomes, not only on status or
truthiness. Keep snapshots reviewable (inline, or an aria snapshot of one region); never regenerate
them in bulk.

### TEST5 — Keep tests understandable and economical

Use small fixtures and the existing harness; add a shared factory when repeated setup justifies it.
Parameterize without hiding intent or coupling inputs to expected answers. Overrides keep related
state coherent, and invalid states stay constructible. Build effectful fixtures before acting. Do
not test private call structure, trivial delegation, library internals or type-system guarantees, or
merge unrelated assertions into one end-to-end test.

### TEST6 — Make relevant checks reliably runnable

Use deterministic clocks and randomness, explicit readiness and isolated state; await effects and
close handles. Test races with controlled interleavings plus invariant assertions, not sleeps. Clean
up the records a run creates even on failure, never take over occupied ones, and use a disposable
environment when state cannot be separated. Keep routine tests off live production. A same-run retry
hides real failures: make a flaky pass fail (Playwright `failOnFlakyTests`) or quarantine the test
visibly. Before patching one flaky test, check what else failed in the run.

### TEST7 — Evaluate suite effectiveness before expanding or pruning

Coverage shows blind spots, not whether assertions check anything. For a consequential change, run
mutation testing on the changed code: `npx stryker run --incremental` (the first run is full),
`vendor/bin/infection --git-diff-lines --git-diff-base=origin/main`, or
`mutmut run "<module>.<changed_function>*"`. For each mutant surviving on a changed line, add the
missing assertion or record it as equivalent (no input tells it apart); never change production code
only to kill a mutant. Use property-based or stateful tests (Hypothesis `RuleBasedStateMachine`,
fast-check `fc.commands`) when correctness depends on input combinations or operation sequences;
derive properties from the contract, bound runs, keep a minimal reproducer of each failure. Confirm
an injected fault actually ran. Before deleting or merging tests, name the scenarios and assertions
lost and what replaces them.

### TEST8 — Keep tests part of the maintained system

Follow the repository's test placement, typecheck test support code, keep test-only assets out of
shipped artifacts, and update environment setup when required configuration changes. Fix slow setup,
flakiness and redundant journeys instead of generating more tests.

### TEST9 — A failing test is fixed in the code or reported, never weakened

This binds you, test-repair agents and tools such as Playwright's healer. None of these is a way to
a green run: deleting or skipping a test (`.skip`, `.only`, `xit`, `@pytest.mark.skip`,
`markTestSkipped`), loosening an assertion (`toBeTruthy`, `toBeDefined` or `is not None` in place of
the value), raising a timeout, rewriting snapshots with `-u`, dropping failure cases, weakening a CI
gate, special-casing the test's inputs, or changing production code to fit a wrong test. Change a
test only when the requirement changed, and say which. When one diff touches a failing test and
production code, state which change made it pass. Before reporting, run the diff scan in
[review.md](../review.md#check).

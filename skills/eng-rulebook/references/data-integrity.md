# Durable data integrity

## Applicability

Persisted state, migrations, quotas, queues, jobs, paid operations, deletion and concurrent edits.

## Checks

### DATA1 — The store arbitrates competing decisions

Enforce uniqueness, ownership, eligibility, quotas and state transitions with constraints,
transactions or locks, and re-check preconditions in the write itself (conditional `UPDATE`,
compare-and-set), then check the affected-row count or `returning`: an earlier check goes stale, and
under row-level security a write hitting no row is silent. Repeatable Read and Serializable code
retries on SQLSTATE `40001`. Version or lock edits where a lost update breaks the contract.

### DATA2 — Claims prove current ownership

Claiming leased work combines eligibility, lease and attempt budget with a fresh ownership identity
that later writes and finalization must still hold; recovery issues a new one. Stale workers and
late callbacks cannot resurrect terminal work, overwrite winners or reapply effects, and capped-out
jobs reach a visible terminal state. Lease expiry does not prove the old executor stopped, so
external effects need idempotency or fencing. Cleanup never deletes the currently active record.

### DATA3 — Retryable effects have durable identity

Scope deduplication keys to the principal and operation, persist them, and arbitrate simultaneous
submissions with real constraints. A repeated key returns the existing outcome; a key reused with
another payload is rejected ([API2](api-contracts-and-codegen.md) has the statuses). Keyless retries
do not claim deduplication.

### DATA4 — Partial work has a recovery path

Persist remote handles and checkpoints so a restart resumes instead of paying again. A timeout after
submission can mean success: reconcile or use provider idempotency before retrying. A database write
plus a message uses an outbox row in the same transaction; the relay can deliver twice, so consumers
are idempotent. Other multi-store writes and deletes need a transaction or a durable recovery intent
with reconciliation. Keep the last recovery pointer until work completes; show partial failure.

### DATA5 — Lifecycle and cleanup preserve invariants

Define terminal transitions, cancellation and late completion; keep active work and recovery
evidence safe from TTL cleanup. Guard empty, root and broad deletion scopes; cover late uploads,
public and derived copies and orphan races. Check driver null handling. Grant a purchase only on a
confirmed paid status, and handle refunds, disputes and failed late payments by reversing exactly
that purchase, unless the owner decided otherwise. Personal data: [Privacy](data-protection.md).

### DATA6 — Migrations preserve data and deployed compatibility

Use versioned executable migrations verified on representative data; reruns converge or fail
clearly, and imports keep identity mapping and detect collisions. When mixed versions run at once,
expand, backfill and contract with real completion and rollback criteria. Check destructive changes
on real data. On Postgres, `SET lock_timeout` before DDL; add foreign keys and CHECKs `NOT VALID`,
then `VALIDATE` in a separate transaction; `CREATE INDEX CONCURRENTLY` outside a transaction; add
NOT NULL through a validated CHECK. Migrate over a direct connection, not a transaction pooler. Run
`squawk` where present.

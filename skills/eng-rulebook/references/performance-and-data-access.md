# Performance and data access

## Applicability

Queries, schemas, lists, large payloads, caching, connection pools and cost that grows with data.

## Checks

### PERF1 — Queries and constraints match the data model

Use schema constraints for real invariants. Index for actual filters, sorts and joins (claim and
sweep paths under backlog too), weighed against write cost. Read representative plans with
`EXPLAIN (ANALYZE, BUFFERS)`. Under row-level security, index each column a policy filters on and
write `(select auth.uid())`, evaluated once per statement; compare plans with policies on and off.

### PERF2 — Bound work at the server

Enforce result, page, body, response and concurrency limits where input or data can grow; a client
limit does not protect an unbounded server query. Avoid N+1 queries and hidden lazy loads; batch or
join unless per-item work is bounded. Deep lists use keyset pagination on a unique, stable order.
Background scans use bounded, resumable batches. GraphQL servers set depth and cost limits and a
timeout, with introspection off in production.

### PERF3 — Avoid unnecessary transfer and memory amplification

Select needed fields; keep large blobs off hot scanned/polled records. Stream or aggregate large
data instead of loading it all into memory. Account for decompression, serialization copies and
engine limits. Measure hot paths before adding caches, indexes or distributed components.

### PERF4 — Cache correctness includes authorization

Cache keys include every input that changes the output, user, tenant, locale and permission
included. In framework caches (`"use cache"`) each is an explicit argument of the cached function,
never read inside it from a root param, request or global. Use one cache API per function, and know
which store holds the entry (instance memory, remote, browser) and whether it survives a deploy.
Define acceptable staleness or use content addressing, with matching expiry, invalidation and safe
HTTP cache headers. Guard hot expensive regeneration against stampedes.

### PERF5 — Capacity fits the call graph

Count total pool demand across replicas and workers, and bound acquisition waits separately from
query time. Do not hold connections in transactions across remote calls. Serverless and edge code
connects through a transaction pooler, which does not support session state: `SET`, session advisory
locks, SQL `PREPARE` and `LISTEN`. Set useful latency budgets and release obsolete work safely.
Separate workloads only when contention justifies it. Report measured and inferred limits apart.

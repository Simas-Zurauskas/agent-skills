# Correctness under failure

## Applicability

Errors, async work, external calls, retries, jobs, cancellation, shutdown and generated config.

## Checks

### RES1 — Errors have an owner and an honest outcome

Return expected outcomes the caller acts on as a typed result, union or named exception; throw for
bugs and infrastructure faults; translate both at the protocol boundary without leaking internals. A
broad catch (`except Exception`, `catch (e)`) belongs only at a handler, worker or thread boundary
that logs and translates. Never add a broad catch that returns a default or success. Narrowing a
flagged bare `except:` to the exception the body raises keeps the bug when the default stays: read
the docstring or type for what must propagate and test that it still does. `return` in `finally`
discards the exception. Preserve causes; await or supervise every promise and task
(typescript-eslint `no-floating-promises`, `only-throw-error`; Ruff `BLE001`, `B904`). Money uses a
precise type with its currency. Validate domain preconditions, rejecting non-finite numbers.

### RES2 — Work has effective deadlines and bounds

Give external calls timeouts and bounded response size, and pass on the remaining request budget; a
process execution limit is not an I/O deadline. In TypeScript combine the caller's signal with a
deadline: `AbortSignal.any([signal, AbortSignal.timeout(ms)])`. Bound concurrent, queued and
detached work, decide whether saturation waits or rejects, and make consequential rejection visible.

### RES3 — Retry by semantics, not hope

Separate retryable, terminal and ambiguous outcomes by status, not by "4xx is terminal". Retry at
one layer of a call path. Bound attempts and time, back off with jitter, honour `Retry-After`, and
jitter restarts, reconnects and periodic jobs too. A failed response does not prove no effect
happened: see [integrity](data-integrity.md).

### RES4 — Recovery converges without hiding degradation

Bound important detached work and recover a missed completion. Guard late executors and finalizers
so only the legitimate result wins. Keep validated fallback outcomes where the product supports
them, and never fabricate a success. Give every fallback, kill switch and flag-off path a test that
runs it. Clients reconcile authoritative critical state after missed events, resume or reconnect.

### RES5 — Cancellation and shutdown respect ownership

Propagate cancellation to obsolete reads and cancellable work, and clean up sibling tasks. Paid jobs
and durable mutations still need an owner for completion or recovery. Liveness reports only whether
the process can make progress; dependency checks belong in readiness, because a failed liveness
probe restarts the container. On SIGTERM, stop accepting work and drain within the grace period (30
seconds by default on Kubernetes), then the process is killed. Keep blocking work off async
runtimes.

### RES6 — Generated configuration and internal data are untrusted input

A loader of configuration files, feature or flag files and replicated metadata validates size,
duplicates and empty or missing fields before use. On failure it keeps the last good version and
raises an alert instead of crashing. Test it with oversized, duplicated, empty and missing-field
input. An empty or missing selector never means "all" ([API2](api-contracts-and-codegen.md)).

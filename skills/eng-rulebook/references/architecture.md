# Architecture and change boundaries

## Applicability

Module responsibilities, new feature areas, client state, services and cross-repository seams.

## Checks

### ARC1 — Make responsibilities findable

A reader finds a behaviour and its authoritative rules without searching competing implementations.
Before copying a pattern, inspect a maintained implementation and its callers: the first search
match may be legacy code still in use but unsuitable for new work. Place new behaviour with the
module that owns it. A new module passes [SIM3](simplicity.md)'s interface test and has tests at
that interface.

### ARC2 — Bound coupling and effects

Avoid dependency cycles, imports of another package's internals, and shared modules mixing unrelated
policies. Where the repository has `.dependency-cruiser.*`, `.importlinter` or a Deptrac config
(`deptrac.php` by default), run it on the change (`npx dependency-cruiser <dirs>`, `lint-imports`,
`vendor/bin/deptrac analyse`). Check a dependency rule stated only in prose (AGENTS.md, README)
against the imports before relying on it.

### ARC3 — State has a real lifetime and owner

State that must survive restarts, concurrent requests, account switches or multiple instances needs
an owner and storage to match; process memory holds only explicitly ephemeral state. Keep server
data apart from editable UI drafts, and use the query layer's cache, not a competing copy.

### ARC4 — Growth mechanisms solve observed needs

A queue, service split, cache, event bus or generic workflow answers a real constraint or required
guarantee; until then prefer platform support and one cohesive application. Work that outlives the
request needs durable ownership.

### ARC5 — Boundaries permit safe evolution

Identify callers and independently deployed consumers before changing schemas or interfaces, and
keep failure propagation, deployment and recovery compatible with the actual rollout. Concrete
guarantees are in [contracts](api-contracts-and-codegen.md) and [integrity](data-integrity.md).

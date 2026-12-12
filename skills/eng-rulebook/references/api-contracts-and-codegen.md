# Contracts and compatibility

## Applicability

APIs, events, seams, shared values and generated contracts. Keep the project's contract mechanism.

## Checks

### API1 — One authoritative contract matches runtime behavior

Schemas, validators, documentation and actual serialization agree. Generated outputs come from their
committed source; check freshness in consumers. Check that include globs omit no endpoint. Shared
finite vocabularies need drift protection; extensible catalogs accept unknown values.

### API2 — Boundary semantics are usable and safe

Specify statuses, stable error identifiers, pagination, limits, idempotency and retry outcomes,
including middleware, parser, limiter and unknown-route failures. Without an existing error
envelope, use RFC 9457 `application/problem+json` with a stable `type` URI; clients branch on
`type`, never on `detail`. Idempotency keys follow the IETF draft: 400 for a missing required key,
422 for a reused key with another payload, 409 while the first is in progress, then a response
consistent with the completed request. A parameter selecting the target of a destructive or broad
operation is typed and validated; empty or missing is rejected, never read as "all". Serialize
allowed fields and define unknown-field behavior ([SEC4](security.md)). Streams, files and empty
responses keep their own contracts. Never write a second response once headers are sent.

### API3 — Evolution accounts for real consumers

Find independently deployed callers, installed mobile clients and persisted messages before changing
a contract. An enum addition can break exhaustive consumers. Version or coordinate real breaks,
compatible through the rollout. Announce a removal with `Deprecation` (RFC 9745) and `Sunset` (RFC
8594, not earlier than the deprecation); installed mobile clients need the longer window.
Hand-mirrored values need exact contract evidence on both sides. Keep deprecated shapes until their
consumers are gone.

### API4 — Wiring and ordering preserve the contract

Trace real mounts and middleware so authentication, roles, correlation, input limits and parsing run
at the right point, and verify proxy and body limits and side-effect authorization. Test boundary
success and rejection, and clients' failure handling. Public API docs are not a vulnerability.

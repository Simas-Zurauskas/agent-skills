# PHP typing and boundary semantics

## Applicability

PHP scalar and collection typing, analysis, JSON and error handling. Strictness changes can alter
runtime behaviour, so scope them and verify the affected paths. The shared TYP checks in
[type discipline](type-safety.md) also apply; its TS checks do not.

## Checks

### PHPTYPE1 — Check effective typing, not just declarations

Scalar argument strictness depends on the calling file; return checking has declaration-side
semantics. Use deliberate strict typing and a meaningful analyzer configuration for the checked
scope. Preserve existing gates and typed collection shapes; contain mixed data at boundaries. Do not
assume a default analyzer level or a strict callee proves a weak caller's input is safe.

### PHPTYPE2 — Parse values without losing meaning

Validate external values before casting; numeric casts are not validators. Handle json_decode errors
separately from valid JSON null and preserve large identifiers when needed. Key-preserving array
operations can turn a JSON list into an object: normalize list keys when the wire contract requires
an array. Closed enums need explicit unknown-value handling at external boundaries.

### PHPTYPE3 — Comparisons and failures preserve security

Use strict comparisons for identity and distinguish false from a valid zero or empty result. Secret
comparison is [SEC3](security.md)'s. `assert` is not an authorization or validation mechanism.
Preserve exception causes, keep suppressions specific, and catch `Throwable` at the top-level
boundary so an `Error` does not bypass error handling. Never `return` inside `finally`: it discards
the exception in flight (deprecated in PHP 8.6). On 8.5 and later mark functions whose result must
be checked `#[\NoDiscard]`.

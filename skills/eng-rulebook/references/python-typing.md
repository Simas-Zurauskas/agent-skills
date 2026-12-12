# Python typing and runtime boundaries

## Applicability

Python annotations, static checking, parsing and language traps. The shared TYP checks in [type
discipline](type-safety.md) also apply; its TS checks do not.

## Checks

### PYTYPE1 — Check relevant bodies and contain Any

mypy skips unannotated function bodies unless `check_untyped_defs` is on. Pyrefly with no
type-checker configuration (its own, mypy's or pyright's) runs a basic preset that shows only
high-confidence errors; `pyrefly init` writes one. Read the checker's settings and the touched scope
before trusting a pass, keep dependency `Any` and suppressions scoped, and keep existing strictness.

### PYTYPE2 — Validate runtime input explicitly

TypedDict, cast and annotations do not validate dictionaries or external data; parse at trust
boundaries. Never use `assert` for authorization or input validation: `-O` removes it. Under Python
3.14's lazy annotations an import kept under `TYPE_CHECKING` fails when the annotation is first
evaluated, possibly in production, instead of at import. Do not move imports under `TYPE_CHECKING`
in Pydantic, FastAPI, SQLAlchemy or dataclass modules; Ruff `TC004` detects the runtime use.

### PYTYPE3 — Model actual state and error behavior

Handle closed states exhaustively and turn on mypy's `exhaustive-match` error code to check it;
`dict[Enum, Handler]` alone does not prove every member has a key. Avoid mutable default arguments
and unintended shared request state. Error handling is [RES1](resilience.md)'s.

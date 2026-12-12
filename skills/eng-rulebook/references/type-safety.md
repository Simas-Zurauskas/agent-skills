# Type discipline and TypeScript boundaries

## Applicability

TYP checks apply to data models and module contracts in any language; TS checks apply only to
TypeScript and JavaScript. Wire compatibility is in [contracts](api-contracts-and-codegen.md).

## Checks

### TYP1 — Types follow the owner of their meaning

Reuse authoritative types, or derive them from schemas, when they describe the same contract:
hand-copied interfaces drift while each consumer still compiles. Wire, storage and domain types may
differ; convert at the boundary, preserve allowed fields and keep storage internals out of callers.

### TYP2 — Models express the valid states callers rely on

Represent states, required fields and absence deliberately: a sent result that requires a timestamp
is not a status plus an unrelated optional timestamp. Use unions, enums or checked constructors,
handle closed states exhaustively, and give open external catalogs an unknown-value path.
Distinguish units and identities where confusing them is a real risk, without a brand for every
primitive.

### TYP3 — Public contracts are deliberate and types remain understandable

Make exported inputs and outputs explicit enough that an implementation edit cannot silently change
a relied-on contract; a checked interface or schema inference can do this. Prefer clear local
inference to redundant annotations and avoid type-level frameworks that hide behaviour. Diagnose an
error before widening a type, adding a cast or suppression, or inventing a fallback.

### TS1 — The checker covers meaningful code

Enable a strict baseline that covers indexed, optional and null access, and confirm that source,
tests and support code are type-checked apart from any framework build that skips diagnostics.
TypeScript 7.0 rejects the options 6.0 deprecated: do not add or restore `baseUrl`,
`moduleResolution: node` (or `node10`, `classic`), `target: es5`, `downlevelIteration` or `outFile`.
From 6.0 `types` defaults to `[]`: fix "Cannot find name 'process'" or "'describe'" by listing
`"types": ["node", …]`, not with `declare` or `any`. 7.0 has no programmatic API, so type-aware
typescript-eslint and Volar-based tools need TypeScript 6 installed as `typescript`
(`"npm:@typescript/typescript6@^6.0.2"`) beside 7; do not pin TypeScript to 5.x or drop type-aware
rules to get lint running. Run `npm ls typescript` before judging a lint or type failure.

### TS2 — External shapes are unknown until validated

Annotations, generics and casts do not validate runtime input. Parse untrusted JSON, storage, env
and provider data with the project's validator, derive types from it, and keep a dependency's `any`
at the boundary. A library or boundary helper accepts a Standard Schema instead of one validator's
type. In Zod 4 read `.issues` (`.errors` is gone), and defaults apply inside optional fields.

### TS3 — Narrow evidence rather than silence errors

Each new `as any`, `as unknown as`, `{} as T`, non-null `!` or `@ts-expect-error` states the
invariant that makes it safe; otherwise it silences an error. Never disable a file. A predicate's
`value is T` signature does not prove its body checks T: test accepted and rejected inputs.

### TS4 — Finite states and generated contracts stay consistent

Keep closed states exhaustive where a missed case changes behaviour, and keep deliberate
unknown-value handling for open external catalogs. Generated types follow their source and affected
clients. Error handling starts from `unknown` and keeps cause and context without broad casts.

### TS5 — Code that Node runs directly uses erasable syntax

Node's type stripping neither type-checks nor reads tsconfig. In files Node runs: no `enum`,
parameter properties, runtime namespaces or decorators; `import type` for type-only imports; `#`
subpath imports in package.json instead of tsconfig `paths`. Turn on `erasableSyntaxOnly`, which
makes `tsc` report enums, runtime namespaces and parameter properties, and `verbatimModuleSyntax`,
which keeps each import without `type` in the output (not for a project that emits CommonJS from ESM
syntax). Decorators and `paths` still pass `tsc` and fail when Node runs the file.

## Source

[Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html), [TypeScript
7.0](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0), [Node.js
TypeScript](https://nodejs.org/api/typescript.html)

# Simplicity and ownership cost

## Applicability

Every implementation, refactor, choice of dependency and maintainability audit.

## Checks

### SIM1 — Start with the requested outcome and existing capability

Before writing a helper, hook, endpoint or type, look for an existing one or a platform feature that
does the job, and reuse it when it fits. Read or run a candidate before using it: look-alikes exist.
Scope is SIM8's.

### SIM2 — Compare reuse with custom ownership

Before building generic infrastructure (scheduling, parsing, forms, auth, retries, state sync),
weigh maintained packages and framework support against custom code: fit, maintenance and security
history, license, transitive dependencies, footprint, replacement cost. Before calling an API from
memory, read the installed version's signature (`node_modules/<pkg>` types, `pip show <pkg>` and its
source, `vendor/`). New packages are [BUILD1](supply-chain-and-build-integrity.md)'s.

### SIM3 — Abstractions earn their cost

Agents add what nobody asked for: options no caller passes, extension points, factories with one
product, pass-through wrappers, extra files. Write the concrete flow. Extract a unit when its
interface is simpler than the code it hides; code that must be read together stays together.

### SIM4 — Keep one authoritative decision where drift matters

Duplication means copies of a rule that must change together, not similar syntax: identical tax and
loyalty calculations with different owners can stay apart. Share constants, validation policies and
contracts where copies would drift. A shared validator does not remove validation at each trust
boundary. Mirrors across repositories need a compatibility check.

### SIM5 — Readability is more than short functions

Use domain names, explicit units (`timeoutMs`), plain control flow and early returns. Split when
responsibilities or effects are hard to follow, never to meet a size number. After a split, count
the new units' parameters or props: more than the original call site needed means the complexity
moved into coupling.

### SIM6 — Simplify without erasing guarantees

Before removing validation, retries, state, tests or compatibility code, find who relies on it and
the failure it prevents; remove a redundant check only when the invariant replacing it is enforced.

### SIM7 — Cleanup and refactors are bounded, pinned and separate

When a new path replaces an old one, move the old symbol's remaining callers and delete it in the
same change, or state the condition that lets it go. Before deleting "unused" code, check external
consumers (published exports, deployed clients) and search by string for route names, DI keys,
template and SQL names and serialized class names; a dead-code tool's finding below full confidence
is a lead. A behaviour-preserving refactor is its own change, with existing or characterization
tests pinning behaviour first. To remove a feature flag, take its live value from the flag system,
not the source default; when it cannot be read, ask.

### SIM8 — The change stays inside the request

Before reporting, run `git status --short` (it lists new files) and `git diff --stat`, and revert or
name each file and hunk that does not trace to the request or a test of the changed behaviour.
Update or report a doc line the change makes false. When the task needs a refactor to be correct, or
the smallest edit would copy a constant, make the larger change and say so.

## Sources

- [OpenSSF dependency
  evaluation](https://best.openssf.org/Concise-Guide-for-Evaluating-Open-Source-Software.html)
- [Sensors for coding agents](https://martinfowler.com/articles/sensors-for-coding-agents.html)

# Configuration and environment

## Applicability

Environment variables, deployment settings, boot validation and build/runtime coupling.

## Checks

### CFG1 — Required configuration is validated before affected work

Parse required types, ranges, enums and URLs, and reject malformed or unsafe absence before serving
work that depends on them. Bounded defaults may be valid; never fall back to real production
destinations, unlimited spend or default credentials. Optional features degrade explicitly. Avoid
scattered numeric casts where NaN or empty values change security or cost semantics. Each setting
has one authoritative meaning. Consequential runtime gates define and test safe behavior when
evaluation is unavailable, stale or invalid; a failed authority or spend check never silently
enables the action. Generated config loaders: [RES6](resilience.md).

### CFG2 — Environment decisions match deployment reality

Tell deployment identity from bundler and debug flags; environment gates expose no privileged
surface. Every browser-visible channel is public. `NEXT_PUBLIC_`, `EXPO_PUBLIC_` and `VITE_` values
are fixed at build time from the building machine: per image for Next.js, per `eas update` publish
for Expo, so local values can ship over the air. `EXPO_PUBLIC_` inlines only with dot notation.
Next.js 16 has no runtime config: use env variables or a server read. Multi-instance self-hosted
Next.js shares one `NEXT_SERVER_ACTIONS_ENCRYPTION_KEY`. Host pinning is [SEC6](security.md)'s.
Artifacts match the target OS, architecture, runtime and ABI.

### CFG3 — Settings changes include their real consumers

Update validation, affected environments, inert examples and test setup. Record operational
requirements in the project's existing home; copy no fact between repositories without a sync
mechanism. A setting in the wrong file is silently ignored: pnpm 11 reads only auth and registry
settings from `.npmrc`, the rest from `pnpm-workspace.yaml`. Examples use Supabase's
`sb_publishable_…` and `sb_secret_…` names. Report unverified live environments.

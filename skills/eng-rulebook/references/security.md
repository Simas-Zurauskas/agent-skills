# Security boundaries

## Applicability

Identity, untrusted input, privileged actions, secrets, uploads and exposed surfaces.

## Checks

### SEC1 — Enforce identity and resource authority

Every server entry point, job, export and storage access authenticates and authorizes down to tenant
and resource ownership, or callers reach other users' records. In Next.js every exported Server
Action and `route.ts` handler does it in its own body: a guard in `proxy.ts`, `middleware.ts` or the
page does not count, because actions are callable directly and middleware has been bypassed. Probe:
`rg -l "use server"` and read each export. Elsewhere, trace shared middleware before calling a guard
missing. Public routes are intentional; client flags, hidden UI and env strings authorize nothing;
seed and debug paths cannot reopen backdoors or reset real accounts.

### SEC2 — Sessions and recovery enforce their promised lifecycle

Validate JWT signature, algorithm, issuer, audience and expiry. Refresh rotation handles reuse and
concurrent refresh. Reset and recovery revoke what their policy promises, across session families;
transient failures are not rejections. Linking proves control of the linked identity. Store and look
up an identifier (email, code, slug) in one canonical form made by one function. Login and recovery
hide whether an account exists where that exposes users. Passwords follow NIST SP 800-63B-4: at
least 15 characters single-factor, 8 with MFA, 64 allowed, no composition rules or periodic
rotation, a blocklist check on set and change that names the reason, a mature hash, no truncation.
OAuth clients follow RFC 9700: PKCE with S256, exact registered redirect URIs, no implicit or
password grant, public-client refresh tokens rotated or sender-constrained. Token storage:
[WEB1](web-client.md) for browsers, [MOB1](mobile-app.md) for native apps.

### SEC3 — Tokens and secrets have narrow authority

Single-use tokens are random secrets with protected stored verifiers, expiry and atomic one-shot
use. Compare verifiers in constant time. Keep secrets out of source, fixtures, bundles, logs and
reports; log at most a hash. No secret-named variable carries `NEXT_PUBLIC_`, `EXPO_PUBLIC_` or
`VITE_`. Supabase `sb_secret_…` and `service_role` keys stay server-side; an `eyJ…` key in new code
is legacy. Scan MCP and agent configs for literal keys. Revoke, rotate and trace a leaked secret:
deleting it leaves it valid. Add no fallback credentials or default admin accounts.

### SEC4 — Validate at trust boundaries and serialize deliberately

Parse external input with type, range and size limits before privileged or costly work, at runtime
where types cannot establish trust; removable assertions are not validation. Server Actions validate
their arguments. Reject unauthorized write fields (mass assignment) and return only what the UI
needs: every returned field reaches the client.

### SEC5 — Match defenses to the interpreter

Parameterize SQL values and allowlist dynamic identifiers. Run subprocesses without a shell; encode
output per context; use a maintained HTML sanitizer. Never eval attacker input, sanitized or not.
Use safe YAML, XML and object decoders; bound entity expansion, archive entries and decompressed
size. Regexes on untrusted input get bounded length and no nested quantifiers. React Server
Components: [BUILD5](supply-chain-and-build-integrity.md).

### SEC6 — Constrain files, uploads and outbound fetches

Validate upload size, content, scope and access, not the extension; block traversal through paths,
symlinks and archive entries; uploads never become executable. Server fetches of untrusted URLs
check scheme, host and resolved address at every hop, follow redirects only when intended, and bound
size and time. Rewrite and redirect targets never take a hostname from the request; build no URL
from a `Host` or `X-Forwarded-Host` the proxy does not pin. Protect internal metadata and services.

### SEC7 — Protect transport, ambient credentials and costly surfaces

Cookie-authenticated unsafe requests use a named CSRF defense: the framework's, Fetch Metadata
(`Sec-Fetch-Site`) with an `Origin` fallback, or tokens; `SameSite` only adds depth. GET and HEAD
never change state. Floor: session cookies `Secure; HttpOnly` with `__Host-` unless deliberately
shared (RFC 10017 recommends `__Host-Http-` and `SameSite=Strict` for a backend-for-frontend); HSTS
`max-age` at least 31536000; CSP with at least `object-src 'none'; base-uri 'none'` and
`frame-ancestors`. A nonce CSP in Next.js forces dynamic rendering: say so before taking that cost.
Scope trusted proxies; limit rate, concurrency and body size on credential and costly actions.

### SEC8 — Storage and security failures remain observable

Keep private storage scoped; revoke shared copies the contract requires. Review reachable dependency
vulnerabilities. Credential and admin changes, suspicious access and failed revocation are
diagnosable without logging secrets; tests exercise consequential rejections.

### SEC9 — A database that clients reach enforces access itself

For each table Supabase or PostgREST exposes, one migration enables row level security, revokes
`anon` and `authenticated` privileges and grants back each needed operation, because policies do not
take grants back. Write one policy per operation with `to <role>` (without it, `anon` too) and
`with check` on insert and update. Views set `security_invoker = true` or bypass policies.
`security definer` functions set `search_path = ''`, qualify names and revoke `execute` from
`public, anon, authenticated` unless meant as RPCs. Policies never read user-editable
`raw_user_meta_data`; anonymous sign-ins hold `authenticated`. Test allow and deny per operation as
two users and `anon` (pgTAP in `begin … rollback`, run by `supabase test db`); a `using` filter
denies silently with zero rows, so assert the row is unchanged. Clear the Security Advisor's
findings. Policy performance: [PERF1](performance-and-data-access.md).

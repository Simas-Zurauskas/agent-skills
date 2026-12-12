# Browser behavior and security

## Applicability

Browser sessions, UI, third-party scripts and web delivery; browser route guards are UX only.

## Checks

### WEB1 — Identity changes clear the right state

Apps with personal or business data keep tokens server-side (backend-for-frontend) and give the
browser only a session cookie set as [SEC7](security.md) says; rotation and DPoP do not stop in-page
code. Sign-out or final rejection clears identity, caches and in-flight work in every tab, even if
logout fails; a transient failure is not final. Late responses cannot restore a previous account.
Coordinate browser-held token refresh across tabs and bootstrap, with bounded replay.

### WEB2 — Rendering and ambient credentials preserve boundaries

Browser-visible values are public, and only the server authorizes. Escape by default, sanitize
intentional rich HTML, constrain URL schemes and redirects, and block unsafe script sinks; Trusted
Types (`require-trusted-types-for 'script'`) enforces this, with React 19.3 or later. CSRF:
[SEC7](security.md). Keep third-party scripts, which run with the origin's authority, out of
sensitive flows, pinned or integrity-checked.

### WEB3 — Interaction works for the intended users

Use native controls, accessible names, keyboard use, visible focus, contrast, targets and reduced
motion; allow password and OTP paste. Loading, empty, error and permission states are honest.
Browser-test key journeys. Since 2025-06-28 the European Accessibility Act requires it for consumer
e-commerce, banking, transport, e-books, electronic communications and access to audiovisual media,
apps included; service microenterprises are exempt.

### WEB4 — Client delivery and failures are diagnosable

Report consequential production failures with bounded, privacy-safe context and build identity,
apart from expected user errors. Bound stale-chunk reload recovery. Bundle-inlined configuration is
fixed at build time; never ship server credentials that way.

### WEB5 — Write for the installed framework version

Next.js 16: `middleware.ts` is `proxy.ts`; `params`, `searchParams`, `cookies()` and `headers()` are
awaited; caching is opt-in through `"use cache"` and `revalidateTag` takes a profile; `next build`
does not lint. With React Compiler on, add `useMemo` or `useCallback` in new code only for precise
control (a stable effect dependency), test before removing existing ones, follow
`eslint-plugin-react-hooks` `recommended`, and do not wrap code in `useEffectEvent` to silence the
lint. Entry-point auth: [SEC1](security.md). Cache scope: [PERF4](performance-and-data-access.md).

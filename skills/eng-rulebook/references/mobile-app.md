# Mobile lifecycle and delivery

## Applicability

Mobile sessions, push, permissions, native builds, updates and offline behavior.

## Checks

### MOB1 — State survives the real lifecycle

Test suspension, process death, resume, cold-start deep links and notification taps, and revalidate
authoritative state. Background work is opportunistic (never after the user kills the app):
correctness never depends on it. Keep credentials in OS-backed storage. Sign-out and account switch
clear identity, caches and obsolete work; late responses cannot restore an old identity.

### MOB2 — Push and permissions follow the current account

Handle push-token rotation, reassignment and cleanup; old-account notifications leak nothing after a
switch. Denied permissions and missing hardware are normal. Settings take effect or are hidden.

### MOB3 — Binary, update and API compatibility agree

Native changes need a new binary; an over-the-air update must match its native layer through
`runtimeVersion`. Under the `appVersion` policy a native change bumps the version. Under
`fingerprint`, the SDK 58 default preset hashes native modules by package name and version, so a
patched native dependency may not change it: treat the patch as a native change. Promote a verified
update with `eas update:republish` from the same commit, when staging and production share
environment variables and code signing. Force-update logic tells binary and update identity apart,
with a deliberate failure mode. Before a release build, check signing, app IDs, entitlements, links
and the stores' current upload requirements, then run the build on a device. `EXPO_PUBLIC_` values
are build-time ([CFG2](config-and-environment.md)).

### MOB4 — Offline work converges

Queued work survives restarts, replays with stable identity and re-checks authority when run. Define
conflict, rejection, cancellation and recovery; apply no effect twice ([DATA3](data-integrity.md)).

### MOB5 — Platform protections and accessibility are real

Use platform accessibility APIs, labels, focus and scalable text on real devices; the European
Accessibility Act names apps ([WEB3](web-client.md)). Pinning needs backup pins and a recoverable
failure. Root detection, capture blocking and biometrics do not replace server authorization.

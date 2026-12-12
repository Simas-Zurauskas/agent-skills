# Personal-data lifecycle

## Applicability

Collection, storage, telemetry, export, deletion, retention, egress and consent-based processing.

## Checks

### PRIV1 — Trace and minimize the affected data

Identify personal data in the affected schemas, stores, caches, queues, logs, derived artifacts,
backups and vendors by inspecting real flows. Collect and expose only what the feature needs,
without needless identity/content joins. Keep it out of diagnostics, including what telemetry code
misses: URL query values and userinfo, session IDs (hash them if needed) and form fields in session
replay. Pseudonymized data may still identify people; do not claim anonymization without evidence.

### PRIV2 — Retention and deletion execute their promises

Enforce the stated retention and cleanup behavior. Deletion/export covers sessions, public copies,
derivatives and vendor stores, remains authorized/bounded and recovers partial failure. Keep state
to retry cleanup. Explain retained records and minimized identity; soft deletion is not erasure.
Test against independently discovered stores, not the deletion code's own list. Backups need an
honest retention/restore policy; promise no per-record backup erasure the system cannot do.

### PRIV3 — Egress and consent constraints hold at execution

Real provider and deployment settings meet the stated residency, retention, training and sharing
limits. Where consent is the basis, keep its purpose and version and enforce withdrawal where work
runs, queued work included. Credentials alone do not authorize unrelated processing. For EU users,
AI disclosure and marking of generated media apply from 2026-08-02 (AI Act Article 50). Breach
notification stays due within 72 hours (the GDPR omnibus is only a proposal). Ask the owner whether
Cyber Resilience Act reporting applies; invent no default.

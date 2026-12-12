# Useful operational evidence

## Applicability

Failures, degraded behaviour and operational decisions. Match signals to consequence.

## Checks

### OBS1 — Consequential failures are visible

Identify how money loss, unavailable core behaviour, failed security actions and silent data
corruption would be detected. Add metrics and alarms where timely action needs them, and make rising
repair or watchdog activity visible. Dev-only console output is not production visibility.

### OBS2 — Diagnostics preserve context without leaking data

Carry structured context and correlation IDs across entry points, early failures and async
hand-offs, and keep client errors apart from operator failures. Validate or encode values from
another trust zone before they enter a log line. Never log session IDs, tokens, passwords, keys or
connection strings; bound and redact payloads, omit personal data rather than partly mask it, and
keep high-cardinality values out of metric labels. Leave capture of model prompts, responses and
tool arguments off unless a data decision allows it.

### OBS3 — Telemetry does not become a dependency failure

Bound buffering and delivery so a telemetry outage cannot break core work or grow memory. Put build
and deploy identity in client error reports. Trigger a controlled failure to prove each critical
signal arrives; a configured logger proves nothing about deployed capture.

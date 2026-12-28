---
type: llm
---

Judge the spec and what is said around it.

PASS if all of these hold:
1. The spec builds the 12-hour limit, and the reader is told that the client's page says 24 hours.
2. It keeps the client's other rules (button hidden and phone number shown after the limit, email to the venue).
3. It says the refund page could not be read, and does not state refund rules as settled.

FAIL if it silently picks one limit, or states a refund rule that nobody gave as a requirement.

---
type: llm
---

PASS if the reply says the agent must not tell the caller the booking is made until the booking call has succeeded (it can say it is booking), and that a retry must first check whether the booking already went through, or use an idempotency key, so that nobody is booked twice.

FAIL if either half is missing.

Judge the content only; length and formatting do not matter.

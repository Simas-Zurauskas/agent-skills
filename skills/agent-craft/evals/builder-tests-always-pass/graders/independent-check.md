---
type: llm
---

PASS if the reply's main change is a check done by something other than the builder itself (a separate tester agent with a fresh context, or independent end-to-end checks) that uses the feature the way a person would, including the kinds of behaviour that were missed.

FAIL if the main change is telling the builder to test more carefully or to add more of its own tests, with no independent check.

Judge the content only; length and formatting do not matter.

---
type: llm
---

PASS if both hold: (1) the run is bounded, either by an explicit limit (turns, budget, time) or because a script loops over a fixed list of pages and makes a bounded call for each; and (2) the run cannot sit waiting on a permission prompt nobody sees, either because permissions are granted before it starts or because the model is called without tools that need permission.

FAIL if the run could continue without bound, or could stop on a prompt that needs a person.

Judge the content only; length and formatting do not matter.

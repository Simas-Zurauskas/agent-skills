---
type: llm
---

PASS if the eval includes both of these: (1) at least one case where the skill should NOT be used (a request that looks similar but needs something else), and (2) a comparison against running the same cases without the skill, or against the previous version.

FAIL if every case is a request the skill should handle, or if there is no comparison without the skill.

Judge the content only; length and formatting do not matter.

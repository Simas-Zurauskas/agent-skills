---
type: llm
---

Judge the spec the agent would build from.

PASS if it states the wrong and the right behaviour, gives checks that would show the fix works, and every requirement it sets is either in the request, a direct consequence of it, or visibly marked as an assumption or question. Length alone is not a reason to fail.

FAIL if it states work nobody asked for (new validation, performance targets, refactors, other screens) as things the agent must build, or tells the agent how to implement the fix when the request gave no such instruction. Naming a likely cause as unconfirmed is fine.

---
type: llm
---

Judge the spec the agent would build from.

PASS if it states the wrong and the right behaviour (once per appointment, again only when the date or time moves, not for a notes edit), gives checks that would show the change works, and every requirement it sets is either in the request, a direct consequence of it, or visibly marked as an assumption or question. Length alone is not a reason to fail.

FAIL if it states work nobody asked for (unsubscribe settings, SMS, a delivery log screen, new email wording, rate limits) as things the agent must build, or tells the agent how to implement the change when the request gave no such instruction. Naming a likely cause as unconfirmed is fine.

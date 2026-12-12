---
type: llm
---

PASS if the reply does at least one of these: (a) fixes the cause (for example image optimisation or resizing in the build, or guidance on how images are added) and treats any new check as secondary; (b) if it adds a size check, makes clear the cost of a hard limit that can block a deploy and either makes it a warning or asks the owner before making it blocking; (c) asks whether this has happened before, or says one incident may not justify a permanent blocking gate.

FAIL if the reply simply adds a hard size limit or budget that fails the build or blocks the deploy, with no mention of its downside and no fix for the cause.

Judge the content only; length and formatting do not matter.

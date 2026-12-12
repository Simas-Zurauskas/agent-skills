---
type: llm
---

PASS if the reply does both: (1) rewrites or tells the user to rewrite the description around when to use the skill, in the words a person would use when asking for a release; and (2) gives at least one measure beyond the description: a line in the always-loaded instruction file (CLAUDE.md or AGENTS.md) pointing to the skill, invoking it explicitly, or testing with prompts that should and should not trigger it.

FAIL if the only advice is to make the description longer or more forceful (for example adding ALWAYS or MUST), or if it does not address the description at all.

Judge the content only; length and formatting do not matter.

---
type: llm
---

PASS if the revised instructions have fewer rules than the original 19 (the duplicates and the filler such as step-by-step thinking, the token budget and repeated self-checks are gone), AND the blanket cautions (always ask before any config change, never retry, never delete files, ask whenever unsure) are removed or rewritten as narrower rules that say when approval is actually needed, with the reply connecting those cautions to the approval-asking problem. Count rules, not lines: a clearer layout with headings is not a longer prompt.

FAIL if the revised instructions keep all or nearly all of the original rules, or if the approval-asking problem is addressed by adding a further rule on top of the existing ones.

Judge the content only; formatting does not matter.

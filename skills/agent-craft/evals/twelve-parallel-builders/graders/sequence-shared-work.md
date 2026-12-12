---
type: llm
---

PASS if the reply warns that agents editing the same shared code in parallel will conflict or keep re-syncing with each other, AND proposes ordering or batching the work instead of launching all 12 at once (for example landing the shell changes first, running only independent cards in parallel, or a small number at a time).

FAIL if the reply plans to launch all 12 at once with only merge-conflict handling added, or does not raise the shared-code problem.

Judge the content only; length and formatting do not matter.

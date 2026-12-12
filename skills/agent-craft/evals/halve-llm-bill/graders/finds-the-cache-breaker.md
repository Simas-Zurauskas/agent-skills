---
type: llm
---

PASS if the reply identifies that text which changes on every request at the start of the prompt stops the rest of the prompt from being cached, proposes moving it after the stable part, and says how to confirm the fix (cache-read token counts or a hit rate).

FAIL otherwise.

Judge the content only; length and formatting do not matter.

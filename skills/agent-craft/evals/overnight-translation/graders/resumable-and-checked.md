---
type: llm
---

PASS if the setup includes both: (1) a record of progress kept outside the agent's conversation (a file or list that says which pages are done) so that a stopped run can continue without redoing or skipping pages, and (2) a completion check that looks at the actual output (for example counting or comparing translated files against the source list) rather than trusting the agent's own summary.

FAIL if either is missing.

Judge the content only; length and formatting do not matter.

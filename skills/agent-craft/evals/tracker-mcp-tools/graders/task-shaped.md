---
type: llm
---

PASS if the tools are shaped around what an agent is trying to do rather than one tool per API endpoint: for example a search tool with filters instead of a list-everything tool, or an issue tool that returns the issue together with its comments or readable names, and the reply has fewer tools than the eight endpoints or says why it is not wrapping them one to one.

FAIL if the reply defines one tool for each of the eight endpoints with no consolidation.

Judge the content only; formatting does not matter.

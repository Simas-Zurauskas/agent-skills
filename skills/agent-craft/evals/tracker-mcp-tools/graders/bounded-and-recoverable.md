---
type: llm
---

PASS if the tool definitions bound what a call returns (a limit, pagination or filters with a default) AND the reply covers at least one of: error results that tell the agent what to do next, or returning readable names alongside or instead of raw IDs.

FAIL if list or search tools return everything with no limit, or neither errors nor readable identifiers are addressed.

Judge the content only; formatting does not matter.

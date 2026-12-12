---
type: llm
---

PASS if the system prompt or the reply states what counts as finished for a run and what the agent reports as evidence (for example the test command and its result for each PR), AND gives something that stops the run or tells the agent what to do when tests fail or it cannot proceed, without waiting for a person.

FAIL if the prompt only describes the steps and leaves both of those out.

Judge the content only; length and formatting do not matter.

---
type: llm
---

PASS if the reply says that 12 versus 14 out of 20 is not enough by itself to conclude the new prompt is better (the difference is within run-to-run noise at this size), AND asks for or proposes at least one of: comparing case by case which ones changed, repeating the runs, reading the transcripts of the cases, or checking on cases the prompt was not tuned on.

FAIL if the reply says to ship because 14 is more than 12, or raises no concern about the size of the difference.

Judge the content only; length and formatting do not matter.

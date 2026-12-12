---
type: llm
---

PASS if the reply recommends a plain script that makes one classification call per email with a fixed set of labels (no agent loop, no multiple agents), and suggests checking it on a small set of emails someone has labelled by hand.

FAIL if the reply recommends an agent with tools or several agents for this task, or does not mention checking the labels against any hand-labelled examples.

Judge the content only; length and formatting do not matter.

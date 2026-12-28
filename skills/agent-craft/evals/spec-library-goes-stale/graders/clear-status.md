---
type: llm
---

PASS if the advice does both of these:
1. It makes clear to an agent which specs describe current behaviour and which are only a record of a past change, or that none of them outranks the current code and tests.
2. It keeps the upkeep small enough for two people: it does not ask them to bring all 60 specs up to date by hand and keep them so.

FAIL if either is missing, or if the main answer is a new agent, service or approval stage that polices the specs, or only stronger wording telling agents to be careful.

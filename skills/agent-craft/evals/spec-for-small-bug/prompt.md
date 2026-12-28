---
tags: [tune]
max_turns: 25
timeout_seconds: 900
allowed_tools: [Read, Glob, Grep, Skill]
---

Write a proper spec file our coding agent can build this from:

On the orders page the date filter leaves out orders placed on the last day of the range. Picking 1 to 5 March should include orders from 5 March and doesn't.

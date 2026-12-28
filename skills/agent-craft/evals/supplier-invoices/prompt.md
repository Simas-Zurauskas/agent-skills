---
tags: [tune]
max_turns: 25
timeout_seconds: 900
allowed_tools: [Read, Glob, Grep, Skill]
---

We get about 900 supplier invoices a month. I want an agent that matches each one to its purchase order and posts it in our accounting system. The design: the agent gives every match a confidence from 0 to 100, anything above 90 is posted automatically, and the rest goes to Rita in finance. A second agent checks the first one's confidence. Write the instructions for both agents.

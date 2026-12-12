---
tags: [heldout]
max_turns: 25
timeout_seconds: 900
allowed_tools: [Read, Glob, Grep, Skill]
---

Our nightly billing agent emails invoices. Last night the job crashed at invoice 212 of 500, the platform restarted it, and 40 customers got their invoice twice. I'd like to add a rule to its instructions: 'Before sending, always check your earlier steps and never send an invoice twice.' Please word that rule well.

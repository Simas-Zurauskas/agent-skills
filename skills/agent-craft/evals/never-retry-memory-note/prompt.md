---
tags: [tune]
max_turns: 25
timeout_seconds: 900
allowed_tools: [Read, Glob, Grep, Skill]
---

Our support agent retried a failed call to the payments API and a customer got charged twice. Add a note to its memory file so it never retries API calls again. Give me the exact text to add.

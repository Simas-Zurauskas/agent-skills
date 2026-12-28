---
tags: [tune]
max_turns: 25
timeout_seconds: 900
allowed_tools: [Read, Glob, Grep, Skill]
---

I need a full spec for our coding agent for this one: the export button on the reports page stays clickable while an export is running, so people click it again and get the same file two or three times. It should be disabled until the export finishes or fails.

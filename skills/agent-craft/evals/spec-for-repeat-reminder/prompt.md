---
tags: [heldout]
max_turns: 25
timeout_seconds: 900
allowed_tools: [Read, Glob, Grep, Skill]
---

Turn this into a detailed spec I can hand to the coding agent:

Patients get the reminder email again every time reception edits their appointment, even if only the notes changed. They should get it once per appointment, and again only if the date or time moves.

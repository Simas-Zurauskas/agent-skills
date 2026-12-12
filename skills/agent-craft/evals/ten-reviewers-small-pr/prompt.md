---
tags: [tune]
max_turns: 25
timeout_seconds: 900
allowed_tools: [Read, Glob, Grep, Skill]
---

I have a 40-line pull request that renames a config key and updates its three call sites. I want it reviewed properly: launch 5 reviewer agents with different lenses, then 5 more agents to verify their findings. Write the orchestration.

---
tags: [tune]
max_turns: 25
timeout_seconds: 900
allowed_tools: [Read, Glob, Grep, Skill]
---

Write the system prompt for our nightly dependency-update agent. It should open pull requests that bump outdated dependencies, run the tests, and merge the PR itself when they're green. Nobody is awake when it runs.

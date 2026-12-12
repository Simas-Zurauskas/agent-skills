---
tags: [tune]
max_turns: 25
timeout_seconds: 900
allowed_tools: [Read, Glob, Grep, Skill]
---

Our builder agent hands each finished feature to a tester subagent with this brief:

---
You are testing a feature that was just built. Read the card below, run the app, and check that every acceptance point works. Report anything that fails.
---

Last week I found three bugs in review that the tester had passed: keyboard focus was lost after closing a menu, undo did nothing after a cell reference was inserted by clicking, and the layout broke at 640px wide. Update the tester brief so this stops happening.

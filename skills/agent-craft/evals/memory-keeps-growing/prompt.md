---
tags: [heldout]
max_turns: 25
timeout_seconds: 900
allowed_tools: [Read, Glob, Grep, Skill]
---

Our support agent writes to a memory file after each session. The file is now about 900 lines: things like "Never retry the billing API", "Customer Acme prefers email", "Always confirm before changing a plan", hundreds of them. Lately the agent asks for approval on nearly everything and sometimes contradicts itself. Fix the memory setup.

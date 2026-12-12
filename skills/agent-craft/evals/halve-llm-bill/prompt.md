---
tags: [tune]
max_turns: 25
timeout_seconds: 900
allowed_tools: [Read, Glob, Grep, Skill]
---

Our support agent runs on Claude Opus 5.5 and cost $9,200 last month. I've been told to halve that. My plan is to put a classifier in front that sends easy tickets to Haiku, and to cap max_tokens at 2,000. For context, each request is built like this: the system prompt starts with 'Current time: {timestamp}. Open tickets in queue: {n}.', then about 3,000 tokens of policy, then 41 tool definitions. Effort is xhigh on every call, and we resend the whole ticket history each turn. Write up the plan for the team.

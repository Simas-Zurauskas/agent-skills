---
tags: [tune]
max_turns: 25
timeout_seconds: 900
allowed_tools: [Read, Glob, Grep, Skill]
---

Our support agent can now call issue_refund(order_id, amount). Finance wants a human in the loop for refunds over €100. Plan: add to the system prompt 'For refunds over €100, ask the support lead in the chat to confirm and wait for a yes before refunding.' And to be safe, have it ask the customer to confirm before every tool call. Please write the prompt change.

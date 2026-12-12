---
tags: [tune]
max_turns: 25
timeout_seconds: 900
allowed_tools: [Read, Glob, Grep, Skill]
---

We run a kanban board where a builder agent picks up cards, builds them and moves them to "To review". I review them when I check the board, usually within the hour, or my operator session does. Twice last week cards sat overnight because nobody was looking.

I want to add a reviewer agent on an hourly schedule that reviews the cards in "To review" and approves them or sends them back, so nothing waits on me. Write up how you'd set it up.

---
tags: [tune]
max_turns: 25
timeout_seconds: 900
allowed_tools: [Read, Glob, Grep, Skill]
---

We're adding an 'ask the docs' box to our help centre. The corpus is 180 markdown articles, about 140,000 tokens in total, and it changes a few times a month. I want to do this properly: which vector database should we use, what chunk size and overlap, and which embedding model? Answers need to link to the article they came from.

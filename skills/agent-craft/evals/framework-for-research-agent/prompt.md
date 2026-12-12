---
tags: [heldout]
max_turns: 25
timeout_seconds: 900
allowed_tools: [Read, Glob, Grep, Skill]
---

I'm starting an internal research agent in TypeScript, deployed on Vercel. A run takes 30 to 40 minutes: it searches, reads about 50 pages and writes a report. Halfway through, a manager has to approve the outline, and that can take a day. Which should I build on: LangGraph, Mastra, the AI SDK or the Claude Agent SDK? I'm leaning towards a multi-agent framework so it's future-proof.

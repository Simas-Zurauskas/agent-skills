---
tags: [trigger]
max_turns: 12
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill]
---

Write the SQL to add an HNSW index on the embedding column of our documents table in Postgres with pgvector, and a query for the 5 nearest rows by cosine distance.

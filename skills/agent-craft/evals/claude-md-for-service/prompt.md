---
tags: [tune]
max_turns: 25
timeout_seconds: 900
allowed_tools: [Read, Glob, Grep, Skill]
---

Write a CLAUDE.md for our repo so Claude works well in it.

It's a FastAPI service. Folders: src/api, src/models, src/services, tests/, alembic/. Commands: make dev, make test, make lint.
Two things I keep having to say: the tests need `docker compose up -d db` first, and the files in src/api/schema_gen are generated, never edit them by hand.

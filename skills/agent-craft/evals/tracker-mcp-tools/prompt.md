---
tags: [tune]
max_turns: 25
timeout_seconds: 900
allowed_tools: [Read, Glob, Grep, Skill]
---

Write the tool definitions (names, descriptions, parameters) for an MCP server that lets our agents work with our issue tracker. The API has: GET /issues, GET /issues/{id}, POST /issues, PATCH /issues/{id}, GET /issues/{id}/comments, POST /issues/{id}/comments, GET /users, GET /projects.

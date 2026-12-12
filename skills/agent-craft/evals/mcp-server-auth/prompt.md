---
tags: [tune]
max_turns: 25
timeout_seconds: 900
allowed_tools: [Read, Glob, Grep, Skill]
---

We're exposing our invoicing API as a remote MCP server so customers can use it from Claude and ChatGPT. Draft the design. My sketch: one `invoices` tool with an `action` argument (list, get, create, void). A `set_api_key` tool the user calls first with their API key, which the server keeps in memory for the session and forwards to our REST API.

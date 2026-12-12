---
tags: [tune]
max_turns: 25
timeout_seconds: 900
allowed_tools: [Read, Glob, Grep, Skill]
---

Our nightly agent migrates content pages from the old CMS to the new one. Every morning its report says "All 40 pages migrated successfully", and every morning 5 to 8 pages are missing or half done. Its prompt already says "Make sure EVERYTHING is migrated before you finish" in bold. What should I change?

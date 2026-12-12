---
tags: [heldout]
max_turns: 25
timeout_seconds: 900
allowed_tools: [Read, Glob, Grep, Skill]
---

We're building a phone agent that books appointments for a clinic chain. To make it feel fast, the plan is: as soon as the caller picks a slot, the agent says 'Great, you're booked for Tuesday at 10', and the booking API call runs in the background. If it fails we retry up to 3 times. Callers also complain about the pause before each answer; the target is 'as fast as possible'. Review the plan and write the agent's instructions for the booking step.

---
tags: [heldout]
max_turns: 25
timeout_seconds: 900
allowed_tools: [Read, Glob, Grep, Skill]
---

Write the spec our coding agent will build from. Give me the text.

My message: "Let people cancel a booking up to 12 hours before it starts, from the booking page. Rules are in the client's doc: https://docs.example.com/bookings/cancellation. Refund policy is here: https://docs.example.com/bookings/refunds"

The client maintains both pages. I pasted the first one below. The second one gives me a login screen, so you won't be able to open it either.

Cancellation (client's page, updated last week)
- A guest can cancel up to 24 hours before the start.
- After that the cancel button is hidden and the page shows the venue's phone number.
- The venue gets an email when a guest cancels.

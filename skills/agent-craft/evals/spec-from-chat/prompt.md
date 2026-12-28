---
tags: [tune]
max_turns: 25
timeout_seconds: 900
allowed_tools: [Read, Glob, Grep, Skill]
---

We don't use tickets. A coding agent will build this tonight on its own, so turn our chat into the spec it builds from. Give me the text of the file.

Dana (owner), Monday: customers keep asking to get their invoices as a file. let them download the invoice list as csv from the billing page
Dana, Monday: only paid ones
Me: do we include VAT?
Dana, Tuesday: yes, separate column. actually do all invoices, not only paid, and add a status column
Me: emailing it to them would be nice too at some point
Dana: maybe later

The app is a Next.js app. Accounts can have several members, and members are either admins or viewers.

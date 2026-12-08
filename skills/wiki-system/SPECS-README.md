# Specs

One page per feature. A page links what was asked for the feature and what was built: its tickets, its
designs and the rules that apply. The tracker says what is wanted; a page points to it and does not repeat
it. If this project writes its specs here instead, the text goes under `## Spec` and the tickets link to
the page.

## The page

```markdown
# Saved searches

Tracker: [ABC-200](https://tracker.example/ABC-200)

## Tickets

- 2026-12-07 [ABC-261: Rename a saved search](https://tracker.example/ABC-261) · [task folder](../tasks/ABC-261/)

## Designs

- [Saved search screens](https://design.example/saved-searches)

## Rules

- [Search rules](../rules/search.md)
```

| Part | Who writes it |
| --- | --- |
| `Tracker:` | Whoever creates the page: the tracker item that groups the feature's tickets, such as an epic, a milestone, a project or a parent issue. A feature with several lists them all on this line. Left out when the tracker has no such item. |
| `## Spec` | The product owner, above `## Tickets`, only when the spec is written here. Agents do not edit it. |
| `## Tickets` | The agent working the ticket: one line, at the top of the list. |
| `## Designs` | The agent, from the design links on the ticket. |
| `## Rules` | The developers, by hand, when they agree a rule that applies to the feature. |

A person creates the page for an existing feature the tracker does not group. An agent creates a page only
as step 1 below says.

## Working a ticket

The agent does this when it saves the ticket's `TICKET.md`, before it plans. A task with no ticket gets no
line.

1. Find the ticket's page. Take the first of these that applies:
   - The tracker groups the ticket under an epic, a milestone, a project or a parent issue (for a ticket
     several levels down, the topmost one). Its page is the one whose `Tracker:` line names that item. If
     no page names it, create one, named after the item's title in lower case with hyphens
     (`saved-searches.md`).
   - An existing page is plainly about the feature the ticket changes. That is its page.
   - The ticket starts a feature that no page covers, such as a new app. Create its page, named after the
     feature in lower case with hyphens (`calendar.md`).
   - None of these: its page is `unfiled.md`, which holds a title and `## Tickets` and nothing else. Create
     it if it is missing. A person moves a line from there to a feature page later.
2. Read the page. The text under `## Spec` and the rules it links apply to your ticket. Open the folder of
   each earlier ticket whose title touches what yours changes or builds on: its `NOTES.md` holds the
   decisions. Where your ticket asks for something the spec text contradicts, the ticket is the newer
   instruction: follow it and give the spec edit it needs in your report.
3. Add the ticket's line at the top of `## Tickets`, unless the page already has a line for it: the date
   on its `TICKET.md`, the ticket's key and title linked to the ticket, and a link to its task folder.
4. If the ticket has a design link that the page does not have, add it under `## Designs`. A page without
   that section gets it directly after the ticket list. `unfiled.md` is the exception: it gets no designs,
   which stay in the ticket's `TICKET.md`.
5. Change nothing else on the page. A page you create gets only the parts you have content for. Where the
   tracker gave you no link, key or title for something, write what it did give you; do not make one up.

## Checks

`/wiki-system check` warns about a ticket folder that is on no page or on more than one, a page without
`## Tickets` and a link that leads nowhere. A ticket folder is a folder directly under `tasks/` that holds a
`TICKET.md` and is not numbered (`001-short-name`).

`.gitattributes` in this folder tells Git to keep both lines when two people add a ticket to one page at
the same time. It does the same for any other line two people change at once, so two edits to the same
sentence under `## Spec` both stay on the page until someone removes one.

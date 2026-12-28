# Specs

What each feature was asked to do, and the work done on it. There is one page per feature. Every task an agent
works from the task prompt gets a line on one of them, whether it came as a ticket, a message or a link.

## This project

- Type: TICKET, BUILT
- Spec: none kept elsewhere

`Type` says where this project's specs come from, one or several of:

| Type | Where the spec is | What the agent does with it |
| --- | --- | --- |
| `TICKET` | In the tracker. | Saves the ticket as `TICKET.md` in the task folder. |
| `BUILT` | In the task folder's `SPEC.md`. The work was asked for in a message, with or without links. | Builds the spec from the message and its links, as below. |
| `EXTERNAL` | In documents or pages that are kept outside this wiki, linked under `Spec`. | Reads the parts the task touches. Quotes in the task's file only what the work relies on, with the link and the date read, and does not copy the rest. Leaves the spec itself unedited, unless the project's rules or the task say to edit it, and gives the edit it needs in the report. |

The agent goes by what each task gives it, not by this line: a ticket is always handled as `TICKET` and a message
without one as `BUILT`, in the same project and on the same feature pages. The line records which of them the
project gets, and the agent adds one that is missing (step 5 of "Working a task").

With `EXTERNAL`, `Spec` links every such source and, where two of them overlap, says which one decides. If the
project already has a list of them, link that list.

## The product's spec

Some projects also keep one spec for the whole product, made with the `product-spec` skill: a `product-spec/` folder in
this wiki, or the place `Spec` links to. Where there is one, every task uses it:

- Read the rules the task touches and cite them by number: `(from FR-12)`.
- A rule marked `(unsettled, Q3)` is not decided. It is a question, with the suggested answer as your recommendation,
  unless the task answers it. One marked `(assumed, A4)` is still an assumption.
- Do not edit it. Name in your report each of its rules that the task changes, adds or settles. The owner takes them in
  with `/product-spec`.

## A task's spec

A task with no ticket gets a `SPEC.md`. An older task folder that keeps this in `TICKET.md` goes on doing so. Leave
out a part that would be empty; a small change needs only the first three.

```markdown
# Rename a saved search

2026-12-07, asked by Dana in a message. No ticket.

## Asked

> Let people rename a saved search, like in the client's notes: https://notes.example/searches

- https://notes.example/searches, read 2026-12-07: "Names are unique per person."

## Outcome

A person can rename a search they saved, from the list.

## Acceptance criteria

1. The new name shows in the list and is still there after a reload. (asked)
2. A name the person already uses is refused, with the reason. (from the client's notes)
3. An empty name is refused. (assumed)

## Must not change

- Links people have already shared to a saved search.

## Not doing

- Renaming a search someone else shared.
```

Each criterion says where it comes from: `asked`, `from` a named source, or `assumed` by the agent. Say what must be
true, not how to build it. Keep secrets, personal data and remarks about people out of what you quote.

- **The task asks for something a spec contradicts.** The task is the newer instruction: follow it, say so in
  the task's file, and give the edit the spec needs in your report. If the project's rules leave that decision to
  someone else, it is a question.
- **Two sources disagree.** Follow the order that `Spec` or the project's rules set. With none, it is a question.
- **A link does not open.** Say so in the task's file and in your report. Do not guess what it says from its address
  or title.
- **What was asked, or a source, changes later.** Keep the earlier text and add the change under its date.
- **A ticket is opened later for the same work.** Keep the folder and its `SPEC.md`, and add the ticket's link there
  and to the task's line.

## The page

```markdown
# Saved searches

Tracker: [ABC-200](https://tracker.example/ABC-200)

## Tickets

- 2026-12-07 Rename a saved search · [task folder](../tasks/014-rename-saved-search/)
- 2026-12-02 [ABC-261: Share a saved search](https://tracker.example/ABC-261) · [task folder](../tasks/ABC-261/)

## Designs

- [Saved search screens](https://design.example/saved-searches)
```

| Part | Who writes it |
| --- | --- |
| `Tracker:` | Whoever creates the page, or the agent in step 1 below: the tracker item that groups the feature's tickets, such as an epic, a milestone, a project or a parent issue. A feature with several lists them all on this line. Left out when there is no such item. |
| `## Spec` | The product owner, above `## Tickets`, only when the feature's spec is written here. Agents do not edit it. |
| `## Tickets` | The agent working the task: one line, at the top of the list, with or without a ticket. |
| `## Designs` | The agent, from the design links on the task. |

## Working a task

The agent does this for every task, right after it saves `TICKET.md` or `SPEC.md` and before it plans.

1. Find the task's page. Take the first of these that applies:
   - The tracker groups the ticket under an epic, a milestone, a project or a parent issue (for a ticket
     several levels down, the topmost one). Its page is the one whose `Tracker:` line names that item. If
     no page names it, add the item to the `Tracker:` line of the page that is plainly about the same feature.
     With no such page, create one, named after the item's title in lower case with hyphens
     (`saved-searches.md`).
   - An existing page is plainly about the feature the task changes. That is its page.
   - The task starts a feature that no page covers, such as a new app, or it has no ticket and changes a feature.
     Create the feature's page, named as the product names the feature, in lower case with hyphens
     (`calendar.md`). Name the feature, not the task: later tasks on it use the same page.
   - None of these, such as a build fix with no ticket: its page is `unfiled.md`, which holds a title and
     `## Tickets` and nothing else. Create it if it is missing. A person moves a line from there to a feature
     page later.
2. Read the page. The text under `## Spec` applies to your task. Open the folder of each earlier task
   whose title touches what yours changes or builds on: its `SPEC.md` or `TICKET.md` says what was asked and its `NOTES.md`
   holds the decisions. Where your task changes something they settled, follow your task and say so in your report.
3. Add the task's line at the top of `## Tickets`, unless the page already has a line for it: the date
   on its `TICKET.md` or `SPEC.md`, the ticket's key and title linked to the ticket (or, with no ticket, the
   title of its `SPEC.md`), and a link to its task folder.
4. If the task has a design link that the page does not have, add it under `## Designs`. A page without
   that section gets it directly after the ticket list. `unfiled.md` is the exception: it gets no designs,
   which stay in the task's own file.
5. If `Type` at the top of this file does not list the kind of task this is, add it at the end of that line:
   `TICKET` for a ticket, `BUILT` for a task without one. Say so in your report. Never remove a type, and never add
   `EXTERNAL`, even when the task links a document: the owner sets that one, with `/wiki-system spec`.
6. Change nothing else on the page or in this file. A page you create gets only the parts you have content for. Where you
   have no link, key or title for something, write what you do have; do not make one up.

## Checks

`/wiki-system check` warns about a task folder that is on no page or on more than one, a page without
`## Tickets`, a link that leads nowhere, and a type it does not know. A task folder is a folder directly under
`tasks/` that holds a `TICKET.md` or `SPEC.md`. A numbered one (`001-short-name`) is checked only when `Type`
lists `BUILT`.

`.gitattributes` in this folder tells Git to keep both lines when two people add a task to one page at
the same time. It does the same for any other line two people change at once, so two edits to the same
sentence under `## Spec` both stay on the page until someone removes one.

# Write a task's spec, or set up how a project keeps its specs

Follow SKILL.md preflight. This command needs no map: with no `AGENTS/`, use the docs destination alone. It writes
no code and starts no work.

The task prompt writes the spec by itself, so nobody has to run this first. Use it to read and correct the spec
before an agent builds from it.

## `spec <message, links or both>`

1. If `<WIKI>/specs/` is missing, create it as [init](init.md) does. If its `README.md` has no `## This project`,
   follow [the standard](SPECS-README.md) for this task, leave the file as it is, and say that `spec` alone brings the
   project up to date.
2. Read `specs/README.md`, the project's rules, and what the message links to. Open the sources under `Spec`
   that cover this change. Read enough of the code to know how the product behaves today.
3. Find or create the task folder as the project's task prompt says ("Task folder"; without a project prompt, use [the
   template's](TASK-WORKFLOW-PROMPT.md)), and write its spec: `TICKET.md` for a ticket, as the prompt says, and
   otherwise `SPEC.md`, in the form under "A task's spec". Independent changes in one message get a folder each.
4. Do the steps under "Working a task", so that the task is on its feature page.
5. Ask the user only what would change what gets built and what neither the sources nor the code settle, all at
   once, each with your recommendation. Write the answers into that file.
6. Stop. Report the path of the file, the criteria you assumed, any link you could not open and any edit another
   spec needs. To build it, the user puts that path where the task prompt says `{TASK}`.

## `spec` alone: set the project up

Existing project files are never changed by `init` or `update`. Running this command is the request to change these
two files, in these parts only:

1. **`<WIKI>/specs/README.md`.** If missing, create `specs/` as [init](init.md) does. Otherwise bring it up to
   [the standard](SPECS-README.md), keeping what the project added or changed.
   Then fill in `## This project`. Take the types from what the project shows: ticket links in task folders, specs
   named in its instructions, rules or `LINKS.md`, and tasks that came as messages. Link the sources; do not copy
   them. Where two of them overlap, say which one decides. Add no rule about the task against a spec: the standard
   has one. Ask only if it stays unclear who maintains a spec or which source decides.
2. **`<WIKI>/TASK-WORKFLOW-PROMPT.md`.** If missing, install it as init does. Otherwise bring in the template's parts
   about the spec, and its wording for tasks without a ticket: the introduction, Boundaries, Acceptance criteria,
   Questions, Spec, the report's second point and the retrospective. Keep the project's own wording and rules
   everywhere else, and where its version of one of these parts says more than the template's.
3. Give each existing task folder that holds a `TICKET.md` or `SPEC.md` and is on no page its line, following "Working
   a task". Its title and what it changed are enough; do not reread the work.
4. Run `check` (it needs a map; without one, check the links yourself), fix the specs warnings
   you caused, and show the user the types, the links and the two diffs.

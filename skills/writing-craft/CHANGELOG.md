# Changelog: writing-craft

`VERSION` holds one integer. Add an entry per change: what changed, and why (the project or feedback that taught it).

## 1 (2026-12-01)

- First version, built from six research tracks in `references/research/`: lab guidance and plain-language
  standards, community anti-slop writing skills, research evidence, writing authorities, Lithuanian norms, and
  97 recorded corrections of agent writing by the owner.
- A router `SKILL.md` that sizes the task, runs a loop (reader and job, facts, point and shape, draft, named
  revision, cold reader, delivery) and states the rules that always apply. References are `documents.md`,
  `tells.md`, `lithuanian.md`, `review.md` and `lessons.md`.
- `scripts/check.mjs` reports floor failures, tells and an inventory for Markdown, plain text or HTML, in English
  and Lithuanian. It has fixtures and `tests/run.mjs`. It was tuned against about 1,100 real project documents:
  emoji now means emoji presentation only (text symbols such as ⚖ pass), Notion `{{collection://}}` mentions are
  not placeholders, quoted phrases count as mentions rather than uses, and long-sentence reports are capped at five
  per file. Fixed: with output piped, `process.exit` cut off JSON at 64 KB; the script now sets `exitCode`.
- Revised the same day after trials. Six briefs taken from the owner's correction history (handover, client
  reply, Jira ticket, Lithuanian client email, Lithuanian UI strings, load-test report) were written by fresh
  agents with and without the skill. Two blind judges compared them, with the labels swapped between runs. The
  skill's version won 10 of 12 comparisons and was shorter in five of six briefs (up to 3.5 times). Lithuanian split one each. Changes
  from the trials:
  - bug tickets separated from task cards;
  - a rule for facts a document type expects but the brief does not give (leave them out and report the gap);
  - "say it once" for handover openings;
  - an ask at the end of messages, with multiple questions numbered;
  - report headings by length, and a small table for several measurements;
  - recomputing derived figures;
  - offering only actions the product supports;
  - Lithuanian guidance on email greetings, Jūs, sign-offs, name and date placeholders and gendered pronouns,
    plus three more calques;
  - check.mjs treats an unpunctuated first line as the title and flags all-caps labels used as headings.

## 2 (2026-12-01)

Second pass the same day: my own re-read, an independent review by a fresh agent, and a second round of trials
(the six briefs again, plus a cleanup edit and a task card).

- `scripts/check.mjs` rewritten. The independent review showed it was not safe to act on: it failed ordinary
  good text and missed several of the owner's quoted patterns.
  - It now reads whole paragraphs, list items and quotes, so a hard wrap no longer hides a phrase.
  - Floor failures are limited to defects that are wrong in almost any text. Conversation phrases ("I'd be happy
    to", "let me know if you need"), stock openers and closing offers moved to tells. `TODO` fails only as a
    marker (`TODO:`, `[TBD]`), and `{{count}}` no longer fails.
  - The metadata rule looks only directly under the title. It now catches labels without colons ("Prepared by
    Example Studio", "Region eu-west-2 London"), a lone date line, labels joined from HTML spans and
    label-and-value table rows. It no longer fails config tables, UI strings ("Project created") or wrapped
    commit bodies.
  - New: mixed-case kickers above the title, page and confidentiality footers, keycap emoji, bold-only lines
    used as headings, generic headings ("Summary", "Overview"), "how it was checked" sections, a table in a
    short message.
  - Language detection no longer reads English with "per" as Lithuanian, or English documents that quote
    Lithuanian strings; short Lithuanian string lists are detected. Front matter must be closed to count.
  - Tests are now case folders: 18 bad cases and 15 good ones, most taken from the review.
- `SKILL.md`:
  - The owner's standing rules rank with their words, above project conventions, and a document an agent wrote
    earlier is not a convention. This was how the "Prepared by" block came back in two projects.
  - The short path runs steps 1 to 5, so the content checks apply to messages too, and reads one entry in
    `documents.md` instead of three files. Documents read `lessons.md`.
  - Rules that lived only in `lessons.md` are now in the main file: a local `.md` by default, no unasked
    estimates, never claiming a person reviewed something, and diagrams and charts that explain are welcome.
  - Editing: "clean this up" names the whole text; an invented fact seen outside the named part is mentioned,
    not changed; translation rebuilds sentences.
  - Lists and headings are no longer hard limits ("2 to 7", "only past a screen").
  - "What to report" now asks only for gaps, questions and floor failures left in place. The first version asked
    for a process report on every task, which is one of the owner's own complaints.
- References: bug tickets and task cards are separate and agree with `lessons.md`; reports split by reader;
  code comments and tester release notes added; Lithuanian client emails use lowercase jūs by default, as in the
  email the owner accepted; "atjungti" removed from the calque list; two claims in `tells.md` and one in
  `lessons.md` brought back to what the research supports.
- The always-loaded trigger line gained one sentence on chat replies (answer first, status of the open request,
  no unasked reports), because the skill is not loaded for those.
- Trials after the changes: the revisions fixed the first round's defects (a reply with no closing ask, a fact
  said twice, a wrong ratio, an invented action in UI copy). In the cleanup edit, the writer without the skill
  kept the "Prepared by / For / Date / Version" block; the writer with it removed the block, the kicker, the
  footer and the empty sections and kept every client fact.


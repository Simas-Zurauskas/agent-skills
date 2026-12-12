# Documents by type

Each entry gives the reader, the shape that works, a length to aim for, and the failure agents fall into for that
type. Lengths are starting points set from the content, not targets to fill. Where a project has its own template
or another skill owns the format, that wins; these entries cover what the template leaves open.

## Client documents: handover, proposal, technical note, status update

Reader: A client owner, often non-technical, plus whoever maintains the system later. Reads once, then keeps
it as reference; often as a PDF.

Shape: The title alone at the top. A first paragraph that says what this is and what the client needs to do
or decide. Then only what the client needs to act on:

- Handover: each system with where it lives, who owns the account, how to get in and what it costs; how to
  deploy and restore; known issues. Mark the part meant for the next developer so the client knows they can
  pass it on.
- Proposal: what will be built, the price range and what it depends on, and the questions you need answered.
- Status update: where things stand and what is still needed from whom.

Say each thing once: if the opening paragraph lists the client's actions, do not repeat them in a section of
their own. A long handover gets a plain table of contents and the content below it. Print-friendly: no coloured
panels, badges or banners.

Length: One page for a proposal or update; a handover as long as its facts, with no section that has none.

Failure: Cover blocks ("Prepared by / For / Date"), kicker lines and metadata boxes; a "how it was checked"
section; pipeline walkthroughs, evidence tables and appendices the client did not ask for; facts the brief does
not contain (how secrets will be sent, quantities, timelines); internal jargon (build cycles, rounds, task IDs);
superseded tools left in.

## Reports and assessments

Reader: A tech lead or client deciding what to do, with minutes, not hours.

Shape: The verdict or answer in the first two sentences. Findings ranked by impact. Say what was observed and
what is inferred. What to do next, in order. Limits of the method in one or two lines if they change the
verdict. For a technical reader, each finding carries its evidence: a number with its unit and source, a file,
a log line. For a client, plain words: no code references, file paths, evidence tables or verification logs.
An internal report is impersonal and does not address the client.

Length: About a page. The summary alone should be enough to act on. Under about 300 words, use paragraphs and at
most one short list or small table, with no headings; a full page can take two or three short headings.
Several measurements under several conditions read best as a small table.

Failure: Balanced "on one hand" prose with no verdict; every finding marked critical; a closing summary that
repeats the opening; findings grouped in threes by habit; invented precision; headers like "Summary" and "Date"
on a half-page note.

## Specs and PRDs

Reader: Whoever builds it (often an agent) and whoever approves it. They need requirements that can fail.

Shape: The problem and the decision together, then scope in and out, requirements each written so a check
can fail, open questions listed openly. Use the project's template when it has one.

Length: As short as testable requirements allow; one to three pages for a feature.

Failure: Requirements phrased as virtues ("intuitive", "seamless", "robust"); user stories that restate the
feature; invented metrics, stakeholders or dates; a decision hidden mid-paragraph; missing non-goals.

## Task cards and tickets (Notion, Jira)

Reader: The assignee reading it cold, and the reviewer checking the result.

Shape: A task card: a title that names the outcome as a verb phrase, one or two sentences on the problem or
the reason, what to do, "done when" criteria that can each pass or fail, links instead of copied context. Two
related faults in one place can share a card when one person would fix them together. When the cause is not
known, say so and do not suggest one.

A bug ticket is different: a title that names the symptom, then one or two sentences of the reported facts
(what happens, where, for whom, since when). If nobody has reproduced it, say so. Steps to reproduce only when
someone actually reproduced them. No "done when" or suggested investigation unless the team's format asks for
it.

Length: One screen. If it does not fit, it is two cards.

Failure: Empty template headings ("Background", "Objective", "Overview"); Steps / Expected / Actual sections
filled with guesses; criteria like "works well"; scope nobody asked for. Jira bodies sent through the MCP should
be plain prose without `**`, `+`, `*` or backticks, which it mangles.

## Technical docs, README, wiki and Notion pages

Reader: An engineer or teammate arriving cold, wanting a fact or a procedure fast.

Shape: The first line says what this is in plain words. Keep task steps, reference facts and explanation
apart: numbered imperative steps with commands that can be copied; tables for settings and values; prose for the
why. Each fact lives on one page; link to it instead of copying. In Notion, diagrams are Mermaid text, never
uploaded images.

Length: A README of one or two screens with details linked out. One topic per page.

Failure: Feature-marketing lists ("powerful, flexible, fast"); emoji headings; a table of contents on a short
file; the same facts in README and wiki, drifting apart; claims about how a system behaves that nobody checked
("it refreshes automatically").

## Emails, messages and comments

Reader: Busy, often on a phone, reads the first two lines.

Shape: The point or the ask in the first sentence. Then the context the reader needs to answer, in one short
paragraph. When the reader has to do something, end with the one question or request that moves it forward (who,
and by when if the source gives a date). Two or more questions are numbered, so the reader can answer by number.
Questions go in the message, not a proposed call. One ask per message where possible. A plain sign-off or none.
When the person writes as themselves, first person singular in their name; with clients, human and a little
informal, not stiff. A Notion or Jira comment is a paragraph, never a table.

Length: Most fit in under 120 words. A comment answering a colleague is often two or three sentences. Release
notes for testers are a few plain sentences on what changed and what to try, as plain text.

Failure: "I hope this finds you well" and other stock openers; bold label lines (**What:** / **Why:** /
**How:**) in a four-paragraph message; headers in a message; restating the ask; "we" when one person is writing;
an unrequested call or meeting.

Example the owner accepted:

> `AuthKey_<id>.p8` is the private key for Sign in with Apple, downloaded once from your Apple Developer account
> by whoever created it. We need it so that when someone deletes their account, their Apple sign-in is cancelled
> too, which Apple requires. Please send it via a secure link. If it's lost, tell us and we'll create a new one.

## UI copy, error messages and store listings

Reader: Someone in the middle of a task, scanning.

Shape: Buttons name the result as a verb ("Save changes"). An error says what happened, what still works and what
to do next, without blame or a code. An empty state says what the screen is for and, when the product has one, the
first action. Offer only actions the product supports: do not tell a user to contact someone or try something the
brief does not provide for. One term for one thing across the product; keep a glossary. Sentence case. A number
beats an adjective. Uniform plain wording is correct here; do not vary it for style.

Length: Labels of one to three words; messages of one or two sentences; one idea per line.

Failure: "Oops!", exclamation marks, fake reassurance and generic encouragement; "Label: sentence" bullets and
keyword stuffing in store listings; obvious statements ("66 days is about two months"); internal units exposed to
users ("credits"); invented targets, speed claims or judgement words; the model vendor named in sales copy; emoji
the brand did not choose. In Lithuanian, see [lithuanian.md](lithuanian.md).

## CVs, LinkedIn posts and portfolio text

Reader: A recruiter, client or peer giving it seconds.

Shape: Who the person is and what they do, in their own register. Each claim a concrete fact or number they
can defend in a conversation: what they built, for whom, the result. Plain first-person sentences. A post makes
one point and stops.

Length: CV one or two pages, two to four lines per role. A post of a few short paragraphs.

Failure: The launch-post template (hook, "the problem", bullet list, "how I did it", sign-off); label lines
such as "Under the hood:"; a human-interest line added for warmth; parallel sentences listing unrelated projects;
"results-driven", "passionate", "spearheaded", "leveraged"; any fact, quote or reaction the person did not give
you.

## Commit messages and PR descriptions

Reader: The reviewer now, and someone searching the history in a year.

Shape: Follow the repository's convention first. Otherwise: a subject of about 50 characters in the
imperative ("Fix", "Add"), completing "If applied, this commit will ..."; a blank line; a body that says what
changed and why, wrapped at 72. A PR description opens with what and why, then how it was verified and anything
the reviewer should look at. A code comment keeps only what the code cannot say, a constraint or a reason;
no history and no narration of what the next line does.

Failure: "Updated files"; a body that narrates the diff; "This PR introduces a comprehensive ..."; bold-label
bullets; prefixes or footers the repository does not use.

## Instructions for agents (prompts, skills, board instructions)

Reader: A model that will follow every sentence literally and cannot ask.

Shape: What to do, in what order, what done looks like, and what not to touch. Every statement about the
system must be true and checked; a model will act on a false one. Say each rule once, in the place it applies.
Give the reason when it is not obvious, so the rule generalises.

Failure: Claims about behaviour nobody verified ("the wiki refreshes automatically"); the same rule repeated
in three places in three versions; history of earlier versions; motivational filler.

## Replies to the person you work for

Reader: The person who asked, mid-task.

Shape: Lead with the status of their own request. Answer the question asked ("do we agree?" gets yes or no,
then the reason). Then only what they need to decide or know. Do not re-list finished items or ask again for
things already done. A bare command when they asked for a command.

Failure: Progress reports nobody asked for; a list when they asked for an explanation; analysis instead of the
answer; offers and recaps at the end.

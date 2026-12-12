# Lessons

What this skill's owner has corrected, stated as rules with the reason, so the same class of mistake is not made
twice. Evidence and quotes are in [research/06-owner-corpus.md](research/06-owner-corpus.md). Add a line when a
new correction teaches something general; keep it to the class of thing, not the instance.

## The owner's rules

**Length and content**
- Client-facing documents carry only what the reader needs to act. No background, pipeline walkthrough, evidence
  table, appendix or "how it was verified" section. Why: the most frequent correction (36 of 97); accepted
  rewrites were a third to a quarter of the original length.
- Answer at the level asked. Offer more detail in one line instead of including it.
- A plan or report lists only what was asked. No padded extras, no estimates or timelines unless asked.
- No unasked legal, privacy or "consult a professional" caveats.
- When asked for a command, give the bare command in a code block.

**Look and metadata**
- Title only: no "Prepared by / For / Date" block, kicker line, metadata box, running header or footer, date or
  version stamp. Why: the angriest corrections, and they came back after a saved rule, minutes after "make it
  professional and simple".
- No emoji, cover images, decorative banners, coloured panels or number badges in documents and pages.
- Diagrams and charts are welcome when they explain something; in Notion they are Mermaid text, never uploaded
  images.
- A long handover gets a plain table of contents and the content below; it must print well.

**Formatting by medium**
- No tables in Notion or Jira comments. Jira bodies through the MCP are plain prose without `**`, `+`, `*` or
  backticks.
- A simple ticket is a title plus one or two sentences of the reported facts; never unverified repro steps.
- Messages and comments are prose paragraphs, not label-and-colon blocks.

**Accuracy**
- Never invent targets, scores, quantities, speed claims, judgement words or how something will be done. Check the
  document against the brief before handing it over. Why: invented content is treated as hallucination, and one
  invented line spoils the document.
- Mark quick concepts as concepts, not final quality.
- Never claim a person reviewed generated text.

**Voice and audience**
- When the owner speaks, first person singular in their name ("I", "turiu"), human, short, not formal. Ask
  questions in the message instead of proposing a call.
- Internal reports are impersonal and never address the client.
- Owner-facing material for a non-technical Lithuanian client is in plain Lithuanian, with no file or task
  references.
- User-facing copy never exposes internal units ("credits") or names the model vendor; use the product's own
  terms.
- Standards and team documents use professional terms, no slang.

**Current state**
- Documents state how things are now: no strike-throughs, "Decided on" tags, v1/v2 or version history, and no
  mention of superseded tools.
- Each fact lives in one place; link instead of copying.

**Doing what was asked**
- Answer the literal question first ("do we agree?" gets yes or no).
- Use the requested form, place and scope: a paragraph when a paragraph was asked, an addition at the bottom when
  that was asked, a local `.md` file unless another medium was named, a posted comment when told to post.
- When the owner says a document is too big, cut within its structure or confirm first; do not collapse it.

**The opposite failure**
- Short must stay self-explanatory. Coded checklist lines, undefined units and roadmaps made of table titles were
  rejected as firmly as padding. Why: 12 corrections were about text the reader could not follow.

## From trials

- 2026-12-01, six briefs with and without the skill, two blind judges with labels swapped. The skill's version
  won 10 of 12 comparisons. Without it, writers added consequences and claims the brief did not support,
  repeated facts, and over-structured messages and tickets. With it, the failures were the opposite ones: too
  bare (a reply with no closing ask), one fact said twice, a wrong derived ratio, and Lithuanian calques. Both
  invented an action the product did not offer ("contact the couple"). The rules for each are now in SKILL.md,
  documents.md and lithuanian.md. Trial files: `~/dev/ai/SKILLS/_research/writing-craft-trials/`.
- 2026-12-01, second round after the revisions. The first round's defects were gone. Asked to clean up a
  sloppy handover, the writer without the skill kept the "Prepared by / For / Date / Version" block; the writer
  with it removed all the ornament and kept the facts, but opened with "This document says where…", which is
  text about the text. An opening sentence must say something about the subject, not about the document.
- An independent review found that the check script failed good text and missed the owner's own examples. A
  check that is wrong teaches agents to delete real content, so every script mistake found on a real text
  becomes a test case first.
- Lithuanian is the weakest area: neither version was clearly better, and both judges found calques. Have a
  native speaker read important Lithuanian copy before release.

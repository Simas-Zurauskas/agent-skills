# Reviewing text

Use this to critique existing text, to brief a cold reader after drafting, and to choose between versions. A
review reports; it changes nothing unless the person asked for fixes.

## Before judging

1. Read the whole text, not a sample, and note your first impression before anything else: what is this, who is
   it for, what does it want from me?
2. Establish the reader, the medium and the purpose. If the person did not say, infer them from where the text
   lives and say what you assumed.
3. Find the source of the facts (brief, ticket, code, earlier messages) if available, so claims can be checked.
4. Run `scripts/check.mjs` on the file. Read its floor failures and inventory; treat its tells as places to look.

## What to look at, in order

1. **Request and facts.** Does it do what was asked, in the form asked? Is every claim supported by the source?
   Anything invented, guessed or out of date?
2. **First lines.** Do the first two sentences give the answer, request, decision or change?
3. **Reader.** Can the named reader act on every line without asking? Undefined terms, internal codes, working
   labels, missing context? Or the opposite: things the reader obviously knows?
4. **Padding.** Sections, summaries, previews, caveats, history, process notes or closing lines that add
   nothing. Estimate what share could go without loss.
5. **Ornament and formatting.** Metadata blocks, kicker lines, footers, emoji, decorative headings or bold;
   lists that should be prose; tables that should be sentences; formatting the medium will not render.
6. **Voice and register.** The right speaker (I, we, impersonal), the right formality, the right address.
7. **Sentences and words.** [tells.md](tells.md), from the top. For Lithuanian, the editorial pass in
   [lithuanian.md](lithuanian.md).

## Findings

Each finding has:

- **Where**: section and line, or the quoted phrase.
- **Problem**: the named defect, with the quote.
- **Consequence**: what goes wrong for the reader.
- **Fix**: the smallest edit that solves it, written as the replacement text, or "cut".
- **Priority**: P0 wrong or invented content, or the text does not do what was asked · P1 the reader cannot find
  the point or act on it · P2 padding, ornament or register that costs attention · P3 polish.

Rules for findings:

- Prefer no finding to an unsupported one. An empty list is a valid result.
- A tell is a finding only when it hurts this text for this reader. Plain repeated wording in UI copy is not a
  finding.
- Never write "this sounds like AI" as a finding. Name the defect.
- When asked to fix, fix the findings and nothing else, then run the check again.

## The cold reader

For client-facing, long or important text, start a fresh agent that has not seen your work. Give it only the
text and this brief, filled in:

```
You are <the reader: e.g. "the owner of a small logistics company, not technical, reading this on a phone">.
Read the text below once, as that reader would.
Answer briefly:
1. In one sentence, what is this and what does it want from you?
2. What would you do next?
3. Which lines could you not follow, or what did you have to guess?
4. What, if anything, felt like padding or did not apply to you?
Do not rewrite the text.

<the text>
```

If its answer to 1 or 2 is not what you intended, the opening is wrong. Fix every line it could not follow. Do
not add a section to answer its questions unless the reader needs the answer to act.

With no agent available: leave the text, reread it top to bottom as that reader, and answer the same four
questions in writing before changing anything.

## Choosing between versions

Compare against the reader and the request, not against each other's style. Hide which version is which when a
second agent judges. Prefer the version the reader can act on fastest without losing a needed fact; on a tie,
the shorter one.

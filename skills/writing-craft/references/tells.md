# Tells: what generated text converges on

**Dated 2026-12.** Review with every new model generation. Word habits change with each model release; structural
habits last much longer. Sources are in [research/](research/), mainly 02 and 03.

## How to use this list

- Use it to **revise and review**, after drafting. Reading it before drafting primes the very phrases it lists.
- A hit means **look closer**. Act on one sighting of the tells in the first two sections. The later ones matter
  when they pile up.
- Fix the **cause**: add the missing fact, cut the sentence, or rewrite for the actual reader. Swapping a synonym
  produces the next tell.
- Some tells are right in some places. Uniform, plain, repeated wording is correct in UI copy, error messages,
  instructions, terms and legal text; a list of three is fine when there are three things; a contrast is fine
  when it corrects something the reader actually believes.
- None of this tells you who wrote a text. Most people spot AI text at about chance, and the one regex scorer
  with published numbers did no better per paragraph. Judge the text, never the author.

`scripts/check.mjs` flags many of these mechanically; the rest need reading.

## 1. Content: act on one sighting

| Tell | Why it fails the reader | Do instead |
| --- | --- | --- |
| A fact with no source: a number, date, duration, price, name, quote, step, reason or claim about how a system behaves | The reader acts on it; when it is wrong, trust in the whole text goes | Use only what the brief, code, ticket or conversation supports. Leave the gap or list it as a question |
| Speculation filling a gap: "details are limited", "likely", "based on available information", "appears to" | Presents a guess as background | State what is known; name what is not |
| Significance inflation: "marks a pivotal moment", "a testament to", "plays a crucial role", "this matters because" | Claims importance instead of showing it | Give the fact that makes it important, or cut |
| Vague attribution: "experts say", "studies show", "industry reports", "it is widely known" | Borrowed authority with nothing behind it | Name the source, or drop the claim |
| Generic positive in place of a specific fact: "a robust solution", "seamless experience", "a leader in" | Could describe any product; the reader learns nothing | The transplant test: replace with the fact that makes it this project's, or cut |
| Unasked caveats: legal, GDPR, "consult a professional", "results may vary" | Noise the reader has to wade through | Only a caveat whose absence would mislead or harm, once |
| Chatbot residue: "Certainly!", "Great question", "I hope this helps", "Let me know if you'd like", "As an AI" | Talks to a chat window, not the reader | Delete |
| Placeholders and leaks: `[Name]`, `TODO`, `{{var}}`, `oaicite`, `utm_source=chatgpt.com` | Unfinished text shipped as finished | Fill from a source or remove |

## 2. Structure: act on one sighting

| Tell | Why | Do instead |
| --- | --- | --- |
| Decorative metadata: "Prepared by / For / Date / Version", kicker lines, metadata box, running header or footer | Ornament the reader never asked for; the correction this owner makes most angrily | Title only. Facts go where they are used |
| Opening with context, the request restated, or "This document outlines" | The reader has to dig for the point | The answer, decision, request or change first |
| Preview and recap: intro announces the sections, each section ends with a takeaway, a closing summary repeats it all | Says everything three times | Say it once. No closing summary on anything under a page |
| Announce-then-answer and counting for its own sake: "Two things shape this:", "5 key points" | A drumroll before the content | Give the content |
| Headings over two-sentence sections; headings in a message, comment or short note | Turns prose into a form | Prose. Headings only past a screen of text |
| Bold lead-in on every bullet ("**Speed:** ...") or every line | Looks like a template, slows reading | Plain bullets or a paragraph; bold only what a scanner must catch |
| A table for one attribute, or in a medium that does not render tables | A list or a sentence was enough | A sentence or a list |
| Reasoning chopped into bullet fragments (bullets containing "because", "but", "so") | Hides how the points connect | A paragraph |
| Short, cryptic lines: codes, working labels, ticket shorthand, undefined units | Over-correction from padding; the reader cannot act | Full sentences in the reader's words |
| A reply that rebuilds context: recap, analysis, decision last | The reader wanted the decision | Decision first, then the one fact they lack |
| Text about the text or its making: "Below is a table showing", "I checked the logs, then" | Narrates the writer's work | Show the table; state the finding |
| "Challenges and future outlook" endings: "Despite these challenges, X is well positioned" | A conclusion with no content | End on the last fact or the next step |
| History in a current document: strike-throughs, "v1/v2", "Decided on", superseded tools | The reader needs how things are now | Current state only |

## 3. Sentences: look closer when they recur

| Tell | Do instead |
| --- | --- |
| Staged contrast: "It's not X, it's Y", "not just X but Y", "This isn't about X. It's about Y." | State Y. Keep a contrast only to correct a belief the reader holds, or in an instruction ("version 3, not 2") |
| Trailing "-ing" commentary: ", highlighting its importance", ", ensuring reliability", ", reflecting a shift" | Cut it, or make it a sentence with an actor and a fact |
| Triads by habit: three adjectives, three examples, three parallel clauses | Use the number of things there are |
| One-line dramatic closers and aphorisms: "That's the real win.", "The tools change. The craft doesn't." | End on the last fact |
| Colon reveals and staged run-ups: "The result? ...", "Here's the thing:", "The best part:" | Say it directly |
| Phantom objections: "To be clear", "Don't get me wrong", "I'm not saying" | Delete; answer real objections only |
| False agency: "the data tells a story", "the decision emerges", "the numbers speak" | Name who did or decided what |
| Copula avoidance: "serves as", "stands as", "boasts", "features" for "is" or "has" | "is", "has" |
| Nominalisations: "perform an analysis", "carry out the migration", "provide an explanation" | "analyse", "migrate", "explain" |
| Stacked hedges: "could potentially", "may possibly", "arguably" | One hedge, where you are actually unsure |
| Repeated openings: "This ... This ... This", "We ... We ... We" | Vary by what each sentence is about, not for style |
| Mannered prose: "a dial worth turning", "the backbone of", "where the magic happens" | The literal phrase |

## 4. Words: perishable, look closer when they cluster

Current overused words (2026): delve, tapestry, testament, underscore, pivotal, crucial, intricate, landscape,
realm, journey, ecosystem, robust, seamless, comprehensive, holistic, leverage, utilize, unlock, empower,
elevate, streamline, foster, enhance, navigate (figurative), quietly, dependable, steady, clearer, matters,
genuinely, honestly, truly, simply, straightforward. Stock phrases: "in today's fast-paced world", "it's important
to note", "it's worth noting", "at its core", "when it comes to", "let's dive in", "in conclusion", "in summary",
"moving forward", "please note", "at this time", "in order to".

Treat the list as examples of a category (words chosen for sound rather than meaning), not a ban. A word on it is
fine when it is the exact word, such as "robust" in statistics.

## 5. Typography

- Em dashes used as the universal connector, especially spaced ones. Newest models rarely do this; a page full of
  them is still worth a look. In Lithuanian, a spaced en dash is the correct pause mark (see lithuanian.md).
- Title Case Headings in English or Lithuanian; sentence case is the norm.
- Emoji as bullets or emphasis; exclamation marks in professional text.
- Curly quotes pasted into code or plain-text contexts; straight quotes in Lithuanian prose.

## Not tells

Passive voice used for a reason (models use it less than people do). Perfect grammar. Formal words in formal text.
A single em dash, hedge or list of three. Bullets for genuinely parallel items. Repeated terms (consistency is
correct). Plain, bland wording in UI copy and legal text. Short sentences as such; chopping sentences to look
human is its own failure.

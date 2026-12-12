# Words and languages

What the interface says, and how it holds up in a language other than English.

Contents: words · voice · names · any language other than English · text growth · the long-label pass ·
Lithuanian.

## Words

- **Write from the user's side of the screen**, in their vocabulary, not the system's. People manage
  notifications, not webhook configuration. `[practice]`
- **Buttons say what happens, and links say where they go:** "Save changes", "Send invitation", never "Submit",
  "Click here" or "Read more". In one 2026 study of 300 LLM-generated interfaces, generic button labels (27%) and
  vague link text (26%) were the two most common kinds among 541 semantic accessibility issues, about two per
  interface. LLM judges found the issues, and only the paper's published excerpt was read. `[measured]`
- **One name per action through the whole flow,** so "Publish" leads to "Published". `[practice]`
- **Sentence case, active voice, no filler.** If cutting a third of the copy improves the screen, keep cutting.
  `[practice]`
- **A number never stands alone.** Say what it counts: "17 people in 10 invitations", not "17". `[practice]`
- **Keep a text element only if it informs, helps someone act or helps them find their way.** Remove headings
  that restate the obvious and copy that narrates the interface. `[practice]`

Elsewhere:

- Reading level on persuasive pages: ([expressive.md](expressive.md), The first screen).
- Error messages: ([forms.md](forms.md), Error wording). Empty and loading states: ([working.md](working.md),
  States).
- What a page may claim: ([floor.md](floor.md), Truth).
- The copy habits of generated text: ([tells.md](tells.md), Copy).

## Voice

- **Choose a voice for this product and these people; do not reuse one voice everywhere.** Give it a persona
  with a job: GoFundMe speaks as "Helpful Guide" and GoFundMe Pro as "Helpful Partner", because "tone
  must flex alongside function". `[practice]`
- **Keep the voice and shift the tone** with the audience and with the person's state. Someone scared or upset
  needs a different tone from someone who is enjoying the product. `[practice]`
- **Clarity comes before wit.** Mailchimp's style guide: it is "always more important to be clear than
  entertaining", and forced humour "can be worse than none at all". `[practice]`

## Names

Apple's naming guidance (WWDC26 talk "Craft clear names", 2026-06) gives three tests for a feature or label
name: it belongs in the app, it sets the right expectation, and it works everywhere, including in other
languages and markets. `[vendor]`

- **Say it in a sentence.** Drop the name into "Hey, check out X" or "search for X". A name that reads and
  sounds natural there is worth keeping. `[vendor]`
- **Use the neutral term for sensitive values.** Apple Cash shows "Balance", not "Spending Power": at a low or
  zero value the second "stops being a label and starts feeling like a judgment". `[vendor]`

## Any language other than English

- **Write in the language the product speaks,** with that language's typography, and check it in the real font
  at the sizes used. `[practice]`
- **Use the language's own quotation marks:** „…“ in Lithuanian and German, “…” in English. Apostrophes, the
  ellipsis and non-breaking spaces: ([type.md](type.md), Weight, tracking and line height).
  `[practice]`
- **Edit translated copy in its existing catalogue,** not inline in the markup, so every screen that uses the
  string gets the change. `[practice]`
- **Set `lang` on the page and on every passage in another language, set `dir`, and use logical properties**
  (`margin-inline-start`, `padding-inline-end`) so the layout follows the writing direction. `[practice]`
- **Rules written for English do not transfer unchecked.** Title Case on buttons and headings, `&` for "and" and
  English quotation marks are conventions of English, and Title Case is one company's house preference even
  there. Check each against the language the product ships in. `[practice]`
- **Build plurals with `Intl.PluralRules`** for the page's locale, not with an English `count === 1` test.
  `[practice]`

## Text growth

Short strings grow most in translation. IBM's average expansion from English into European languages, as
published by the W3C (2007):

| English source | Average length after translation |
| --- | --- |
| Up to 10 characters | 200 to 300% |
| 11 to 20 | 180 to 200% |
| 21 to 30 | 160 to 180% |
| 31 to 50 | 140 to 160% |
| Over 70 | about 130% |

`[practice]` These are IBM's published guideline figures, relayed by the W3C without their method; they date from
2007 and are averages. In the W3C's own comparison, Flickr's one-word "views" came out 3 times as long in
Italian. `[measured]`

- **Compounds may not wrap.** Finnish, German and Dutch join words into one: "Input processing features"
  becomes "Eingabeverarbeitungsfunktionen", which the browser may not break across two lines in a tab, a
  button or a narrow column. `[practice]`
- **Chinese, Japanese and Korean need more width per character.** "desktop" becomes "デスクトップ", one
  character fewer and much wider. `[practice]`
- Buttons, tabs, table headers and chips are where text growth breaks a layout. `[practice]`

## The long-label pass

Run it on every screen that has labels, before calling the layout finished. `[practice]`

1. Replace every button, tab, chip and column-header label with one two to three times longer.
2. Add one unbreakable compound, such as "Eingabeverarbeitungsfunktionen".
3. Render at 390px and 1440px wide.
4. Nothing may clip, overlap another element or make the page scroll sideways.

## Lithuanian

- **Test every weight and italic in use with this string:** `ąčęėįšųūž ĄČĘĖĮŠŲŪŽ „“ – …`. Š and Ž alone
  prove nothing; why, and how to check a face: ([type.md](type.md), Coverage). `[measured]`
- **Headings and buttons are in sentence case,** never English Title Case. `[practice]`
- **Run the long-label pass with real Lithuanian strings,** not lengthened English ones: Lithuanian words are
  long and inflected, and a stand-in does not show where they break. `[practice]`

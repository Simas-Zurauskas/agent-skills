# Expressive surfaces

Mid and high screens: landing, campaign and launch pages, invitations, portfolios, onboarding, pricing, checkout
and sign-up. The setting of each screen, and what it allows, is defined in ([SKILL.md](../SKILL.md), How loud
this screen is). This file says how such a page is built so that it works first and carries its character second.

Contents: structure from the job · the first screen · the anchor · display size · sections · transactional
pages · proof · carousels · finish.

## Structure from the job

- **Lay the page out the way the best products in its category do for this task.** `[practice]`
- **The first screen carries a literal headline, the main action and the two or three facts a visitor needs to
  act** (hours and address, dates and price, an install command). `[practice]`
- **On a phone the main action is in the first screen (390×844), outside the header menu.** `check.mjs` reports a
  miss as `action-below-fold`. The first screen holds most of the attention: in NN/g's 2018 eyetracking study on
  desktop screens, 57% of page-viewing time was above the fold and 74% in the first two screenfuls. `[measured]`
  And most visits are on phones: 83% of landing-page visits, in Unbounce's data on pages built with its own
  builder (2024). `[measured]`
- **A home page says who you are and what you do, shows real examples of what is offered, and prompts the next
  action** (NN/g, 2024). `[practice]`

## The first screen

- **The headline says what this is, in words a 12-year-old reads easily.** In Unbounce's 2024 data, pages
  written at a 5th to 7th grade reading level converted at 11.1%, against 5.3% for professional-level copy. This
  is a correlation in a vendor's data from its own platform, and financial services was the exception, where more
  complex language helped. `[measured]` In the same data, more long words (three syllables or more) went with
  lower conversion; run a readability check on the headline and the first paragraph.
- **One primary call to action per section.** Google's frontend skill sets it per section, and OpenAI's
  product-design skill sets one primary action per screen. `[converged]`
- **One real proof near the action:** a price, a date, a real review count. What may be shown is set in
  ([floor.md](floor.md), Truth). `[practice]`
- **Show the price.** It is the information people most want, on business-to-business sites too; where an exact
  price is impossible, give a range or the price of a typical case (NN/g, 2013). `[practice]`
- **One composition:** the name or offer, one supporting sentence, the action, one visual anchor. When the action
  is a form too tall for one screen, its first choice is visible and the rest follows below; do not shrink it to
  fit. `[practice]`

## The anchor

- **The subject shows in the first screen as a picture, not only in words.** NN/g's homepage guidance (2024)
  asks for imagery that shows what the business does: an oil company's own facility, not a stock picture of
  water. OpenAI's frontend guidance makes the product, place or object "a first-viewport signal". `[converged]`
- **How much of the screen the picture takes is the direction's decision. No share is the default.** Take the
  composition from the category's best pages and the contract; the action still shows on a phone. The published
  formulas disagree:
  - A full-bleed photograph or scene with the words over it: OpenAI's guidance, and one of four sample
    compositions in Google's skill, which says never to assign them by business type. `[vendor]`
  - A full-bleed photograph with the words below it: one community skill, for a place. `[practice]`
  - One picture on 35 to 55% of the screen: Anthropic, for the pages its own model publishes. `[vendor]`
- **An object that works can lead the page; an object that only depicts cannot be the whole first screen.** A
  working thing the visitor came for (a form, a schedule, a timer) can itself be the picture. In one
  practitioner's comparison, the praised pages built around one object worked: a tide clock whose marker the
  visitor drags, a timetable of the bar's real hours with a live "now" marker (2026-11). `[practice]` Pages
  each organised around one concept (printer paper, an age ruler, a counter cutaway) lost four of five blind
  comparisons in this skill's own trial (2026-11). The concept pushed the action below the phone fold or left
  awkward gaps ([lessons.md](lessons.md), First trials of this skill (2026-11-25)). `[practice]`
- **No made-up product screen beside the headline.** In one study, ten models built 18 pages for one
  landing-page brief, and the author counted one on all 18. Two independent checkers counted about 60%, on those
  pages and on 54 more from a rerun (2026-10). `[measured]` Use the product's real screen or another anchor from
  ([imagery.md](imagery.md), The ladder).
- **Type alone carries a first screen only when the type is exceptional,** which a model rarely manages.
  `[practice]`

## Display size

- **High pages with a hero may set display type large,** up to about `clamp(3.5rem, 7.5vw, 8rem)` at line-height
  0.9 to 1.0 (Google's frontend skill). `[vendor]`
- **Hero-scale type is for a true hero.** Panels, cards, dashboards and tools get smaller, tighter headings
  (OpenAI's frontend guidance). `[vendor]`
- **A mid page takes its title from the project's own type scale.** One published scale for transactional pages:
  GOV.UK sets its largest regular heading at 48px on screens wider than 640px and at 32px below that. `[spec]`
- Each figure is one organisation's house style. The binding rule is that the headline never pushes the main
  action out of the first phone screen.
- **No hero on docs, dashboards, tools, news fronts or search pages:** they open directly on the content or the
  workspace. Google's skill lists all five; Anthropic's guidance agrees for tools ("tools open mid-use").
  `[converged]`

## Sections

- **A section exists because the content given asks for it.** Generated pages add sections by habit and lack
  the ones only people write. Across 18 AI-built landing pages and 8 human-designed sites: pricing on 78% against
  13%, numbered steps on 61% against 0%. No AI page had news or a changelog, a letter or manifesto, or customer
  stories, which 38%, 25% and 13% of the human sites had (2026-10). `[measured]`
- **No features nobody asked for,** such as a quantity selector on a page where nothing can be bought. The rule
  and its counts: ([floor.md](floor.md), Truth).
- **A focused primary screen, not a feature inventory** (OpenAI's product-design skill). `[vendor]`
- **Each section has one job,** and the page makes sense from its headings alone. Say each thing once per
  screenful; repeating a fact at the point of decision (the hours beside the day picker) is help, repeating it in
  three sections is padding. `[practice]`

## Transactional pages

- **Pricing, checkout, sign-up and product lists are mid.** Use the category's standard layout, finish it fully,
  and put the character in type, colour, copy and imagery only. `[converged]` on small samples: in two
  practitioner comparisons judged blind by one person each, conventional, category-fit pages won. On a pricing
  page (15 pages, 2026-12) the arm that drew the category's standard patterns placed first, second and fourth,
  and the page that broke furthest from the shared look placed last. On a coffee landing page (2026-11) the
  conventional arms ranked highest and the arms asking for boldness lower.
- Field counts, order and validation for checkout and sign-up: ([forms.md](forms.md), Fewer fields).

## Proof

- **Show real reviews where the buying decision is made, with the count and the real average.** In 2017
  e-commerce data, a product with five reviews was 270% more likely to be bought than one with none. Purchase
  likelihood peaked at ratings of 4.0 to 4.7 stars and fell toward 5.0, and a "verified buyer" mark added 15%.
  `[measured]`
- **No strip of badges, stats or logos crowding the first screen.** Put each real number in the sentence it
  supports. `[practice]`
- Testimonials, counts, ratings, scarcity and countdowns must trace to supplied data: ([floor.md](floor.md),
  Truth).

## Carousels

- **If a carousel exists, rotate every 5 to 7 seconds** (up to 10 for slides with much text) and pause on hover.
  Stop for good once the visitor changes a slide. Give prominent manual controls at each side, and never make a
  slide the only route to content. `[measured]` Baymard found a homepage carousel on 33% of top US and
  European e-commerce desktop sites, and usability issues in 46% of sites with one (2019). In NN/g's example,
  the offer a user wanted was on screen only 20% of the time.

## Finish

- **The first screen has an anchor that is not text, depth where it helps (a ground, a surface and something in
  front, one light) and detail at close range.** A single flat colour with text and hairline rules reads as
  unfinished, not restrained ([lessons.md](lessons.md), First trials of this skill (2026-11-25)). `[practice]`
- **Empty space is composed.** A tile or column left mostly empty because the grid demanded it is a hole, not
  air. `[practice]`
- **The finish list a jury applies:** the same care on a phone as on a desktop, no jank, focus states, a
  reduced-motion path, a loading reveal of about two seconds rather than a long progress bar, real copy and real
  imagery. Awwwards scores Design 40%, Usability 30%, Creativity 20% and Content 10%; one of its jurors says the
  gap between an Honorable Mention and Site of the Day "is almost never raw creativity — it's polish" (2026).
  `[practice]`
- **Speed is part of finish.** A 0.1 s faster mobile site went with 8% more conversions on retail sites and 10%
  on travel sites (37 brands over four weeks, a Deloitte study commissioned by Google, 2020). `[measured]`
- **Finish comes before invention, at a known cost.** The FWA's first-pass critic, which does not decide the
  award, praised a page whose scroll was the concept ("the sequencing is the craft") and called that density what
  "the FWA rewards over polish" (2026). This skill will score lower there. Such a page is allowed only at high,
  only when the interaction itself carries the idea, and only with the main action still reachable. `[vendor]`
- Motion on mid and high pages: ([motion.md](motion.md), Defaults). Shadows and edges:
  ([layout.md](layout.md), Depth and edges).

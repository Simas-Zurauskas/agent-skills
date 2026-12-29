# Expressive surfaces

Mid and high screens: landing, campaign and launch pages, invitations, portfolios, onboarding, pricing, checkout and
sign-up. The setting of each screen, and what it allows, is defined in ([SKILL.md](../SKILL.md), How loud this
screen is). This file says how such a page is built so that it works and carries its picture. Choosing and making
the picture: [visual.md](visual.md).

Contents: structure from the job · the first screen · the carrier · display size · sections · transactional pages ·
proof · carousels · finish.

## Structure from the job

- **Lay the page out the way the best products in its category do for this task.** `[practice]`
- **The first screen carries a literal headline, the main action and the two or three facts a visitor needs to act**
  (hours and address, dates and price, an install command). `[practice]`
- **On a phone the main action is in the first screen (390×844), outside the header menu.** `check.mjs` reports a
  miss as `action-below-fold`. In NN/g's 2018 eyetracking study 57% of page-viewing time was above the fold, and 83%
  of landing-page visits were on phones in one builder's 2024 data. `[measured]`
- **A home page says who you are and what you do, shows real examples of what is offered, and prompts the next
  action** (NN/g, 2024). `[practice]`

## The first screen

- **The headline says what this is, in words a 12-year-old reads easily.** In one landing-page builder's 2024 data,
  pages at a 5th to 7th grade reading level converted at 11.1% against 5.3% for professional-level copy (a
  correlation; financial services was the exception). `[measured]` Run a readability check on the headline and the
  first paragraph.
- **One primary call to action per section.** `[converged]`
- **One real proof near the action:** a price, a date, a real review count. What may be shown is set in
  ([floor.md](floor.md), Truth). `[practice]`
- **Show the price.** It is the information people most want, on business-to-business sites too; where an exact
  price is impossible, give a range or the price of a typical case (NN/g, 2013). `[practice]`
- **Five things make a first screen:** navigation, the headline, one or two lines, one or two actions, one picture.
  In the design rounds behind this skill, picked desktop first screens held 46 to 120 words and the kept phone
  screens of one app 63 to 94; seven of twelve rejected desktop screens held 200 or more. Few words without a picture read as a poster
  or an empty page. `[practice]` When the action is a form too tall for one screen, its first choice is visible and
  the rest follows below; do not shrink it to fit. `[practice]`

## The carrier

- **The subject shows in the first screen as a picture, not only in words.** NN/g's homepage guidance asks for
  imagery that shows what the business does: an oil company's own facility, not a stock picture of water.
  `[converged]`
- **The picture may lead the first screen, whether it works or only depicts.** The condition is that the headline,
  the action and the key facts stand without it: the screen still makes sense if the picture fails to load. A
  working thing the visitor came for (a form, a schedule, a timer) can itself be the picture: a tide clock whose
  marker the visitor drags, a timetable of the bar's real hours with a live "now" marker (one practitioner's
  comparison, 2026-11). `[practice]`
- **The work is the picture; the page is never dressed as an object.** Pages each organised around one concept
  (printer paper, an age ruler, a counter cutaway) lost four of five blind comparisons, and in another round all ten
  pages that pretended to be something were rejected ([lessons.md](lessons.md)). Test: cover the picture's subject;
  if what is left still has a theme, remove the theme. `[practice]`
- **How much of the screen the picture takes is the direction's decision.** The action still shows on a phone. The
  published formulas disagree: full-bleed with the words over it (OpenAI's guidance), or one picture on 35 to 55% of
  the screen (Anthropic's). `[vendor]`
- **No made-up product screen beside the headline.** On 18 pages from ten models the study's author counted one on
  all 18; two independent checkers counted about 60%. `[measured]` Use the product's real screen, rendered from its
  own HTML, or another carrier ([visual.md](visual.md)).
- **Type leads only when the type itself is the picture.** A one-off piece (an invitation, a cover, an event page)
  may be type-led on one material that runs edge to edge, with nothing stuck on it. An app screen may not.
  `[practice]`

## Display size

- **Beside a strong picture, start the headline at 56 to 72px on a desktop,** weight about 500, tracking about
  -0.03em. In the rounds behind this skill, picked pages set it at 56 to 65px and rejected ones ran up to 179px.
  `[practice]`
- **Go larger only when the type itself is the picture,** up to about `clamp(3.5rem, 7.5vw, 8rem)` at line-height
  0.9 to 1.0 (Google's frontend skill). `[vendor]` Very large type has to do something: in the one round where it
  was picked (104 and 168px), the larger sentence itself turned into the working product. `[practice]`
- **Hero-scale type is for a true hero.** Panels, cards, dashboards and tools get smaller, tighter headings
  (OpenAI's frontend guidance). `[vendor]`
- **A mid page takes its title from the project's own type scale.** One published scale for transactional pages:
  GOV.UK sets its largest regular heading at 48px on screens wider than 640px and at 32px below that. `[spec]`
- The binding rule is that the headline never pushes the main action out of the first phone screen.
- **No hero on docs, dashboards, tools, news fronts or search pages:** they open directly on the content or the
  workspace. `[converged]`

## Sections

- **A section exists because the content given asks for it.** Generated pages add sections by habit and lack the
  ones only people write. Across 18 AI-built landing pages and 8 human-designed sites, pricing was on 78% against
  13% and numbered steps on 61% against none; no AI page had a changelog, a founder's letter or customer stories,
  which 38%, 25% and 13% of the human sites had. `[measured]`
- **No features nobody asked for,** such as a quantity selector on a page where nothing can be bought. The rule and
  its counts: ([floor.md](floor.md), Truth).
- **A focused primary screen, not a feature inventory** (OpenAI's product-design skill). `[vendor]`
- **Each section has one job,** and the page makes sense from its headings alone. Say each thing once per screenful;
  repeating a fact at the point of decision (the hours beside the day picker) is help, repeating it in three
  sections is padding. `[practice]`
- **A quiet second screen follows a loud first one:** large plain text and room, then at most one more staged
  moment. Rejected pages went from the picture straight into ruled lists and tables. `[practice]`

## Transactional pages

- **Pricing, checkout, sign-up and product lists are mid.** Use the category's standard layout, finish it fully, and
  put the character in type, colour, copy and imagery only. `[converged]` on small samples: in two practitioner
  comparisons, each judged blind by one person, the conventional, category-fit pages won, and on the pricing page
  the one that broke furthest from the shared look placed last.
- Field counts, order and validation for checkout and sign-up: ([forms.md](forms.md), Fewer fields).

## Proof

- **Show real reviews where the buying decision is made, with the count and the real average.** In 2017 e-commerce
  data a product with five reviews was 270% more likely to be bought than one with none, and purchase likelihood
  peaked at ratings of 4.0 to 4.7 stars. `[measured]`
- **No strip of badges, stats or logos crowding the first screen.** Put each real number in the sentence it
  supports. `[practice]`
- Testimonials, counts, ratings, scarcity and countdowns must trace to supplied data: ([floor.md](floor.md), Truth).

## Carousels

- **If a carousel exists, rotate every 5 to 7 seconds** (up to 10 for slides with much text) and pause on hover.
  Stop for good once the visitor changes a slide. Give prominent manual controls at each side, and never make a
  slide the only route to content. `[measured]` Baymard found usability issues in 46% of e-commerce sites with a
  homepage carousel (2019).

## Finish

- **The first screen is held to the bar** ([bar.md](bar.md)). A single flat colour with text and hairline rules
  reads as unfinished, not restrained ([lessons.md](lessons.md)). `[practice]` Light, surfaces and shadows:
  [light.md](light.md).
- **Empty space is composed.** A tile or column left mostly empty because the grid demanded it is a hole, not air.
  `[practice]`
- **The finish list a jury applies:** the same care on a phone as on a desktop, no jank, focus states, a
  reduced-motion path, a loading reveal of about two seconds rather than a long progress bar, real copy and real
  imagery (one Awwwards juror, 2026). `[practice]`
- **Speed is part of finish.** A 0.1 s faster mobile site went with 8% more conversions on retail sites and 10% on
  travel sites (37 brands, a study commissioned by Google, 2020). `[measured]`
- **Finish comes before invention.** A page whose interaction is the concept is allowed only at high, with the main
  action still reachable ([direction.md](direction.md), The central idea). `[practice]`
- Motion on mid and high pages: ([motion.md](motion.md), Defaults).

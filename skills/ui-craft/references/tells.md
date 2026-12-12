# Tells: what generated design converges on

Contents: how to use this list, naming patterns, by model family, tables by element (colour and surface,
typography, layout and structure, containers and chrome, motion, copy, imagery, features nobody asked for),
emerging, fading, not tells, when a tell is earned, when the list misleads.

**Dated 2026-12-12.** Each model line names the version it was seen on. Review this file with every new model
generation: tells move within months, and the 2025 cure (a characterful serif on warm paper) is a 2026 default.

## How to use this list

- It is for checking the plan at loop step 3 and the first render. It is not a design brief. A page made by
  avoiding everything here is the next default, usually a bare, timid one. `[practice]`
- A hit means look closer. Keep a tell when the person's words, the existing system or the subject earns it and you
  can say why in one sentence. A numbered list is right for a real sequence, a print shop can earn paper and a
  serif, and a pinned brand colour is never a tell.
- Take the row's positive move, not the nearest substitute. Every tell is a choice made by habit, so ask what this
  product, for these people, would put here.
- The reason to leave a default is fit and distinctness, not a measured penalty. On 2026 Show HN launch pages, from
  a study of 4,725 since 2016, the number of tells did not track points (ρ = −0.04). On 2026's top Product Hunt
  launches the median page without a tell got 465 upvotes against 456 with one. Both counts are by Slop Patterns,
  which sells tell audits. `[measured]` Arena voters did turn against specific looks: from January to October 2026,
  Design Arena's gold-and-serif luxury pages fell 0.49 and its earthy beige serif pages 0.46. `[measured]`
- Detectors misfire: of 29 detector rules checked by hand on live pages, 9 reached 75% correct hits. `[measured]`
  A tell with an id in backticks is reported by `check.mjs`; treat each hit as a lead and keep only the ones you
  can explain. Tells without an id need your eyes on a screenshot.

## Naming patterns

- "Avoid a generic AI look" swaps one default for another. Name specific patterns, each with its replacement and a
  reason, then check which styles the first render used instead and extend the list once. This is Anthropic's
  guidance for Opus 5.5. `[vendor]`
- Named, countable rules remove what they name: with Google's Gemini skill, text under 13px and ALL-CAPS labels fell
  to zero on five models, Opus 5.5 among them (one docs page, one run per model, 2026-11). `[measured]`
- A list alone moves the page to the next default. One sentence telling models to avoid a business's clichés sent
  two thirds of headings to a new shared set (39 of 60, and 55 of 84 in a rerun): Fraunces, Space Grotesk, Syne,
  Bricolage Grotesque. `[measured]` Pair every named pattern with a source from the subject
  ([direction.md](direction.md), The subject's world).

## By model family

Each model drifts toward its maker's house style, so name the defaults of the model you are first. Anthropic's own
frontend skill calls a terracotta near `#D97757` "Anthropic's own Claude-interaction accent, so on a user's brief
it reads as a tell". `[vendor]`

- **Claude Opus 5.5.** Anthropic names a cream or off-white background, italic accent words in headlines, numbered
  "01/02/03" section labels, monospace labels and pill-shaped buttons (docs read 2026-12). `[vendor]` With no skill
  on a SaaS brief: a centred hero, an indigo or violet accent, a gradient word in the headline, a "New" pill above
  it. Across 524 pages with and without skills, Inter was on 294 (56%), then Fraunces on 123 (five briefs, three
  runs each, 2026-12). `[measured]`
- **Claude Opus 4.8.** Cream near `#F4F1EA`, serif display (Georgia, Fraunces, Playfair), italic word accents, a
  terracotta or amber accent; generic instructions move it to another fixed palette (docs read 2026-12). `[vendor]`
- **Fable 5.x and Sonnet 5.5.** Anthropic lists no design defaults for them (checked 2026-12). With no skill,
  Fable 5.1 built a cream page, thin serif, italic accent and pill buttons (one brief, read 2026-12); Sonnet 5.5,
  Opus 5.5 and Fable 5.2 built nearly the same page for another (2026-11). Start from the Opus lines. `[practice]`
- **GPT-6.1 Sol and GPT-6 Astra.** On 175 GPT-6.1 Sol pages (2026-12): DM Sans on 116 (66%); pale sage off-whites,
  with `#f7f8f2` on 18 of 35 mobile pages; 0.7 gradient declarations a page against Opus 5.5's 2.3. `[measured]`
  On six app screens (2026-10) GPT-6.1 Sol used a cream ground on five, DM Sans on all six, nearly square corners
  and a ↗ on links; GPT-6 Astra reached the same house-style index, 0.92. `[measured]` GPT-5.6 Sol put confetti in
  over 26.5% of its generations (2026-07). `[measured]`
- **Gemini 4.** Google's skill for Gemini (2026-11-10; it names no model, its README cites tests on Gemini 4) says
  models reach for warm beige or cream with rust, or dark slate with a neon purple glow, and bans the 50/50 split
  hero with stat columns, eyebrow and kicker labels, em dashes and text under 13px above the fold. `[vendor]` Raw
  Gemini 4 Neon on one product page (2026-11): a `#faf8f5` ground, a split hero with an eyebrow pill, ALL-CAPS
  eyebrows on every section, 21 em dashes. `[practice]` One tester found Gemini 4 Hydrogen's pages denser than a
  rival's, with smaller headings and more tiny labels (2026-11). `[practice]` Design Arena's lab-level clustering
  of 64,000+ sites calls Google's style "navy dashboards with sidebars" (versions not stated). `[measured]`
- **App builders (Lovable, v0, Bolt).** On 72 builder landing pages against 20 well-known SaaS sites, graded by a
  landing-page vendor (2026-11): a stock icon set, almost all Lucide, on 61 against 1; a template layout on 61
  against 3; a pill above the headline on 19 against 2. `[measured]` On 409 Lovable apps against 423 YC startup
  sites (2026-09): shadcn theme tokens on 86% against 33%, gradient backgrounds on 78.5% against 44.7%, purple,
  violet or indigo gradients on 38.9% against 14.9%. `[measured]`
- **Who owns cream.** Anthropic's docs and critics give it to Claude; Design Arena's lab-level clustering gives
  OpenAI "cream backgrounds and italic serifs" and Anthropic "dark, glowing, purple". Check both. `[practice]`
- **The AI products' own look.** Calm grey chat chrome, serif answers and cream grounds are the house style of AI
  products (Claude, ChatGPT, Perplexity): Anthropic's palette pairs `#faf9f5` with `#d97757` `[vendor]`, and Claude
  and Perplexity answer in a serif `[practice]`. That look is a reference only for a product whose subject is AI;
  on any other product it is a tell ([working.md](working.md), Products whose subject is AI). `[practice]`

## Tables by element

### Colour and surface

| Tell | Why it reads as generated | Do instead |
| --- | --- | --- |
| Cream or ivory ground near `#F4F1EA`, high-contrast serif display, terracotta or clay accent near `#D97757`; tokens named `--paper`, `--cream`, `--parchment` (`cream-serif-terracotta`) | Opus 4.8's documented default and Anthropic's own brand; strongest on warm, family, bookish, food and craft subjects `[vendor]` | Start from the subject's real materials and their saturated colours; reach cream only with a stated reason |
| Near-black page with one acid-green, neon or vermilion accent, often with glowing edges (`dark-neon`) | The "technical" default; near-black pages with one saturated accent rose +0.78 with arena voters, January to October 2026 `[measured]` | Decide light or dark from the scene ([direction.md](direction.md), The scene); give the accent a job |
| Saturated royal-blue page, condensed or heavy grotesque headline, amber or ochre button | The escape from cream for warm subjects: two separate builds of one bakery brief both chose it `[practice]` | If you got here by avoiding cream, you have not chosen yet; go back to the subject's world |
| Grey-white page, near-black heavy grotesque, one signal-red button | What "restrained" turns into by habit; two trial builds dealt a restrained palette both chose it `[practice]` | Restrained still needs a source: which neutral, which single colour, and why that one |
| Flat saturated ink with black boxes, hard offset shadows and heavy condensed display type (`hard-shadow`) | A cluster one community skill names among the four looks generated interfaces fall into `[practice]` | Depth that follows hierarchy ([layout.md](layout.md), Depth and edges) |
| "Tasteful, slightly askew" desaturated mid-century primaries | One designer's description of Claude Design's output (2026-06) `[practice]` | A palette from the subject ([colour.md](colour.md), From the subject) |
| The category's stock colour: `#2C3E50` for a funeral home, `#E63946` for a boxing gym, from several models | Two models from different makers given one brief chose colours an average ΔE of 38 to 41 apart; one model's colours moved 71 to 76 from one business to another (12 briefs, 7 models, 2026-10; under 5 is hard to tell apart, over 50 shares nothing) `[measured]` | The subject's own colours, not the category's ([colour.md](colour.md), From the subject) |
| Tinted near-black (`#0B0B0B`, `#111`) and off-white everywhere by reflex | A habit, not a palette `[practice]` | Neutrals with one deliberate temperature, tied to the accent ([colour.md](colour.md), Neutrals) |
| Glows, aurora or mesh blobs, blurred orbs, spotlight halos, coloured shadows with no offset (`glow`) | Decoration with no source in the product `[practice]` | A real anchor: a photograph, the product itself, a drawing with a reason |
| Glass and backdrop blur as a look (`glass`) | A borrowed platform effect that hurts legibility `[practice]` | Blur only to solve a real layering problem, never under text; see Not tells |
| Rounded outlines with a neon glow underneath, on dashboards | One designer's description of Claude's dashboards (2026-06) `[practice]` | Separation by space, then rules and tints ([layout.md](layout.md), Separation) |
| A noise or grain layer over the whole page (`grain-overlay`) | Named as a spent "checkbox" texture by an essay and a community skill `[converged]` | Texture only from the subject's real material ([imagery.md](imagery.md), Texture and 3D) |
| Grey text on a coloured surface | Washed out, and it fails contrast `[practice]` | Tint secondary text from the surface or foreground hue |
| One hue family for the whole interface (all slate-blue, all beige-brown) | Reads as a preset theme `[practice]` | A neutral, an accent, and semantic colours kept for meaning |
| One flat colour field, a heavy grotesque headline, hairline rules and boxes, no image and no depth | What builds converged on when they removed defaults instead of replacing them: four of five in one trial `[practice]` | Keep the specific source and add the finish back: an anchor that is not text, depth, detail |

### Typography

| Tell | Why | Do instead |
| --- | --- | --- |
| A reflex face (`reflex-fonts`, `popular-font`): Inter, Roboto or system UI as display; Space Grotesk, Playfair Display, Fraunces, Cormorant, Instrument Serif, Geist, Satoshi, Outfit, DM Sans or Serif, IBM Plex, Plus Jakarta Sans, Syne, Bricolage Grotesque, Google Sans Flex | Each was once the recommended escape; most are in Google Fonts' top 100 by use (Inter 5th, Fraunces 77th on 2026-12-12) `[measured]` | Name your first three instincts and set them aside; a top-100 face needs a stated reason ([type.md](type.md), Choosing a face) |
| One sans at default weights for everything, whatever the brand sounds like | "A perfectly fine typeface chosen by no one" `[practice]` | A type voice taken from the subject's signage, print or labels |
| A serif to signal trust | A type foundry reports AI brands adopted it and it is spreading to other industries, so it is a convention, not a choice `[practice]` | A serif when the subject's own print or signage suggests one |
| One word in a headline set in italic, another colour or another face (`accent-word`) | On 12 of 18 landing pages from ten models `[measured]`; Opus 5.5's documented default `[vendor]` | Let the whole headline carry the voice; emphasis by wording |
| Italic serif display as the page's whole personality (`italic-serif-display`) | The "editorial" reflex `[practice]` | A plain face set with real care is often stronger |
| A small tracked ALL-CAPS label above every heading; a badge or pill above the H1; caps on ordinary labels and buttons (`eyebrow`, `badge-above-heading`, `caps-labels`) | Above a heading on 24 of 30 app screens (63 of 81 in a rerun); above the headline on 16 of 18 landing pages; on about one launch page in six in 2026, up from 1% or less `[measured]` | Cut it. A label that carries information is set as normal text in sentence case |
| Monospace for small labels and metadata "to feel technical" (`mono-labels`) | Opus 5.5's documented default `[vendor]` | Mono only for code, data that needs alignment, or measurements |
| Display type tracked very tight; hero type that crowds the viewport (`tight-tracking`) | A model-specific overcorrection `[practice]` | Tracking by size ([type.md](type.md), Weight, tracking and line height); size by setting ([expressive.md](expressive.md), Display size) |
| Text under 13px outside captions and dense secondary labels (`text-under-13`) | Banned by Google's Gemini skill `[vendor]`; named rules took it to zero on five models `[measured]` | ([floor.md](floor.md), Seeing and reading) |
| Many sizes with small steps; weight 400 against 500 | No scale, no contrast `[practice]` | A scale with clear steps; contrast you can see at arm's length |
| Tailwind's default type scale unchanged on a mid or high page (`stock-scale`) | The framework's own example numbers, not a decision `[practice]` | A scale derived for this product ([layout.md](layout.md), Spacing and scale) |

### Layout and structure

| Tell | Why | Do instead |
| --- | --- | --- |
| Centred hero, three identical cards, a call to action, a footer (`identical-blocks`, `all-centred`) | Three identical cards are on 27% of 2026's top Product Hunt launches `[measured]` | Build the page from the visitor's job and the material's own shape |
| Split hero: headline and blurb left, a form, card or picture right | Where models fall back once the centred hero is ruled out; four of five trial builds of one brief `[practice]`; banned by Google's Gemini skill `[vendor]` | A composition from the source: a sheet, a list, bands, one column, a poster |
| A made-up product screen beside the headline | On 18 of 18 landing pages from ten models `[measured]` | A real screen or another anchor ([expressive.md](expressive.md), The anchor) |
| Pricing, numbered steps and an FAQ on every page (`section-mix`) | Pricing on 78% of 18 AI pages against 13% of 8 human-designed sites, numbered steps 61% against 0%, FAQ 22% against 0%; a changelog, a founder's letter or customer stories almost only on human sites `[measured]` | Sections from what the visitor needs and the content you have ([expressive.md](expressive.md), Sections) |
| Identical cards in a grid, each an icon, a heading and two lines | Content chopped to fit a container `[practice]` | Group by meaning; vary size and form with importance; rows, bands or tables |
| Cards inside cards; a card around every section, metric or chart (`nested-cards`) | Borders repairing a weak hierarchy `[practice]` | Space, alignment and type first; a card only when the container is the separable thing |
| Hero metric: a huge number, a tiny label, a strip of stats (`stat-strip`) | Fills space; the number is usually invented `[practice]` | Put each real number in the sentence that proves it |
| 01 / 02 / 03 markers on things that are not a sequence (`numbered-markers`) | Opus 5.5's documented default `[vendor]` | Number only real sequences |
| Everything centred; every section the same height and silhouette (`all-centred`) | No rhythm, no grouping `[practice]` | Alignment per content; spacing that shows what belongs together |
| The whole first screen built as one object that only depicts (printer paper, a ticket stub, a cutaway), pushing the action below the phone fold | Such pages lost four of five blind comparisons in this skill's trial `[practice]` | An object that works, with real data or a live "now" marker, can lead; one that depicts cannot be the whole screen ([expressive.md](expressive.md), The anchor) |
| Bento grid by default | Named among the trends creatives are tired of `[practice]` | A grid that follows the content's own sizes |
| A scroll-pinned section: sticky left, swapping right | One library call, named as spent `[practice]` | Let the page scroll; pin only what the reader needs to keep in view |
| In an app: a greeting header ("Good evening, Sam"), a drawn status bar reading 9:41, "hero image then cards" (`greeting-header`, `fake-status-bar`) | 9:41 on 57% of screens (62% in a rerun) and "hero image then cards" chosen for 65% of app homes (69%) `[measured]`; the greeting in Opus 5.5's and GPT-6.1 Sol's no-skill app screens `[practice]` | Open on the working surface; the system draws the status bar ([working.md](working.md), What a working surface is for) |
| A landing-page composition for a working tool (big hero, marketing cards inside the app) | Wrong genre for the surface `[practice]` | Open on the working surface |
| A big container holding one trivial value; the same information twice; a secondary thing made most prominent | The "Frankenstein layout" `[practice]` | Prominence follows the task's priorities; say each thing once |

### Containers and chrome

| Tell | Why | Do instead |
| --- | --- | --- |
| One radius on buttons, cards, inputs, avatars and modals, often 12px (`uniform-radius`) | Exactly 0.5rem, the stock shadcn/ui value, on 33.7% of 409 Lovable apps against 10.2% of 423 YC sites (code read 2026-09-28; self-submitted apps against funded companies, not AI against human) `[measured]` | Radius by hierarchy; a child never rounder than its parent ([layout.md](layout.md), Radius) |
| The same soft grey shadow under every box; a hairline border plus a wide soft shadow (`ghost-card`, `kit-defaults`) | The component kit's defaults showing `[practice]` | A shadow scale that follows elevation ([layout.md](layout.md), Depth and edges) |
| "The curl": a hairline top border on a rounded box, curling round the corner | Two popular defaults that nobody looked at together `[practice]` | Close the outline or square the corner |
| A pill on every label, tag and status word | "Reads like a pharmacy shelf" `[practice]` | Plain text for labels; a chip only where it does something |
| An icon in a tinted rounded square beside every item (`icon-tile`) | Filler imagery `[practice]` | No icon, or one that helps recognition, at its natural size ([imagery.md](imagery.md), Icons) |
| Lucide as shipped, on everything (`lucide-default`) | On 61 of 72 builder sites against 1 of 20 SaaS sites `[measured]` | A set chosen and tuned for the direction ([imagery.md](imagery.md), Icons) |
| Icons on some menu items and not others | Apple's guidelines and Shopify's app review both reject the mixed case `[converged]` | Icons on every item in a group, or on none |
| Stock shadcn values (`shadcn-stock`) | shadcn theme tokens on 86% of Lovable apps against 33% of YC sites `[measured]`; any three stock values together read as untouched shadcn `[practice]` | ([systems.md](systems.md), Is it a library default?) |
| A coloured stripe down one side of a card (`side-stripe`) | Decoration pretending to be status `[practice]` | A stripe only when its colour encodes a state, with a label |
| Meta strings joined with middle dots (`middle-dots`); `WORD — fragment` labels; an arrow glued to link text (`arrow-links`); emoji or Unicode glyphs as icons (`emoji-icons`) | Template chrome `[practice]` | Plain separators and real sentences; one icon family at one stroke weight |
| A pulsing status dot, a blinking cursor, a marquee, simulated typing (`loops`) | The pulsing dot rose from 1% or less of launch pages to about one in six in 2026 `[measured]` | An indicator only for a state that is true right now |
| A sun-and-moon theme toggle on a page nobody will theme | Named as spent `[practice]` | Follow the system setting |

### Motion

| Tell | Why | Do instead |
| --- | --- | --- |
| Fade-and-slide-up on every section; hover lift or scale on every card (`entrance-everywhere`) | Named as spent by a survey of creatives and an essay `[converged]` | Motion budget by setting ([motion.md](motion.md), Purpose and frequency) |
| Fade-and-blur entrances (`fade-blur-entrance`) | Refused by a studio as "Apple-style"; judged bland in one skill test `[practice]` | Movement that shows what changed |
| Numbers that count up, text that types itself out | Named by a critic and a community skill `[practice]` | Show content and numbers in place |
| A floating or bobbing hero image | In 7.4% of Opus 4.8's single-file pages (2026-06), costing 4.2 points of win rate `[measured]` | A still anchor; one authored moment at high |
| Confetti (`confetti`) | In over 26.5% of GPT-5.6 Sol's generations (2026-07) `[measured]` | Feedback that shows the new state |
| Overshoot or bounce on colour or opacity (`overshoot-effects`) | Material's spec keeps overshoot to spatial movement `[spec]` | ([motion.md](motion.md), Springs and overshoot) |
| Loops that never stop (`loops`); long, slow transitions | Draw the eye from the task and slow repeated use `[practice]` | Motion by setting and by how often it is seen ([motion.md](motion.md), Purpose and frequency) |

### Copy

- Stock verbs and adjectives: elevate, seamless, unlock, supercharge, effortless, world-class, cutting-edge,
  reimagine, delve, tapestry, journey, ecosystem (`stock-copy`). `[practice]`
- Contrast fragments ("Not a tool. A platform."), two-fragment headings ("Fast. Simple."), staccato slogans
  ("Finance. Simplified. Finally."), question-then-answer reveals ("The result? …"), the em-dash habit
  (`em-dashes`). `[practice]`
- The default cast (`default-cast`): Priya, Okafor, Marcus, Dana, Aisha; Acme, Northwind, Fieldnote, Kestrel,
  Halcyon, Brightloop. `[practice]` Converged invented names: four of five models called a daycare Sunshine
  Sprouts, Little Sprouts or Sproutlings. `[measured]`
- Invented specifics that sound real: "Batch No. 047", "6:12 a.m.", "99.98% uptime", round numbers
  (`placeholder-facts`). `[practice]`
- Virtue words about the product (honest, calm, quiet, actually, genuinely); the dry closer at the end of each
  paragraph; the footer sign-off ("Made in Rotterdam, fired at 1,260 degrees."); the origin template ("In [year],
  [two first names] found…"); the stock response-time promise; three polished testimonials; card texts of exactly
  even length. `[practice]`
- A subtitle that repeats the title; text that explains the interface ("Click the button above"); leaked design
  notes ("(updates in real time)"); page text about the page's own design; "Scroll to explore". `[practice]`
- One warm, wry voice for every client; the same conclusion in three sections; lorem ipsum left in. `[practice]`

Do instead: say what the thing is and does in the product's own words; verbs that name the outcome; real facts or
none; names from the brief; a voice chosen for this client ([language.md](language.md), Voice). Other languages
have their own versions of these habits; check the copy in the language it ships in.

### Imagery

- The category's stock subject: a Monstera on all 140 Opus 5.5 and GPT-6.1 Sol pages for a plant app whose brief
  named no plant. `[measured]`
- An emoji as the hero: in over 18% of Opus 4.8's single-file pages (2026-06), costing 35.2 points of win rate.
  `[measured]`
- Flat vector illustrations in rounded cards (Fable 5.1 with no skill, read 2026-12). `[practice]`
- Dithering, ASCII pictures, squircle app tiles with sparkles, dot-grid backgrounds. `[practice]`
- Sparkle, wand or purple as the sign of AI; inside a host, the host's own AI colour or icon, which Shopify's app
  review rejects ([working.md](working.md), Products whose subject is AI). `[practice]` `[vendor]`
- CSS or SVG fakes of photographs, crude or generic illustration, abstract shapes as filler, fake screenshots, fake
  browser windows; stock photos chosen by keyword; images hidden under heavy overlays. A careful drawing of the
  real subject is not a tell. `[practice]`

Do instead: climb the ladder from the owner's photographs down ([imagery.md](imagery.md), The ladder).

### Features nobody asked for

Quantity selectors on a campaign page that cannot take an order (in one test, 3 of 3 runs for two skills and 2 of 3
with no skill) and a training streak on four of five boxing-gym apps no brief asked for. `[measured]` The rule:
([floor.md](floor.md), Truth).

## Emerging

One essay's prediction (2026-08), not yet counted anywhere: variable-weight "breathing" headlines, text-scramble
reveals, oversized editorial type beside a tiny caption, shader heroes. `[practice]`

## Fading

Still tells when used by habit, but no longer the main ones. `[measured]`

- Indigo or violet as the main button: 5 of 52 builder buttons and 1 of 18 pages from ten models. Still Opus 5.5's
  default on a SaaS brief (`purple-gradient`, `stock-accent`).
- The gradient headline: it peaked on launch pages in 2024 and has faded a little since (`gradient-text`).
- Bento, glass and aurora: near the bottom of Reddit complaints, 2020 to 2026 (bento 0.1%, glass 0.2% of comments).
- Gold-and-serif luxury: down 0.49 with arena voters between January and October 2026.

## Not tells

- Backdrop blur on a sticky or fixed bar: on 81% of 409 Lovable apps and 80% of 423 YC startup sites. `[measured]`
- The system's glass in the control layer on Apple platforms ([platforms.md](platforms.md), Apple). `[vendor]`
- Tailwind's scale steps on a working surface. `[practice]`

## When a tell is earned

The Lando Norris site, Awwwards Site of the Year 2025, uses two listed tells: one neon accent, and accent words in
a swapped face. The neon green (`#D2FF00`) sits on off-white, dark-olive and near-black grounds and goes to
buttons, the driver's signature, focus rings and a few headline words, "like the accent colour on a racing livery".
Headlines combine a thin serif and a heavy sans. Both come from the subject: the green works the way a livery's
accent does, and the contour lines behind everything take the curving blobs of the driver's helmet livery. "Earned"
means the choice is in the subject's real artefacts and you can name them. `[practice]`

## When the list misleads

- **Over-correction.** No cards, no labels, no gradients, no motion, no image and lots of empty space is its own
  template, and it looks worse than the default it avoided. Restraint means precise hierarchy, good type and one
  clear focal point, not absence. Replace each removed default with something better from the subject.
- **Substitution.** Swapping a flagged font for the next one on the list changes nothing. Change where the choice
  comes from.
- **Bans against the brief.** The person's pinned choices and the existing system outrank this file.

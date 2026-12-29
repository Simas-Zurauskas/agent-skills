# Tells: what generated design converges on

Contents: how to use this list, naming patterns, by model family, tables by element (colour and surface, typography,
layout and structure, containers and chrome, motion, copy, imagery, features nobody asked for), fading, not tells,
when the list misleads.

**Dated 2026-12-12.** Each model line names the version it was seen on. Review this file with every new model
generation: tells move within months, and the 2025 cure (a characterful serif on warm paper) is a 2026 default.

## How to use this list

- Use it once, after the first render and the raise passes ([SKILL.md](../SKILL.md), The loop, step 7). It is not
  the plan and not a brief: a page made by avoiding everything here is the next default, usually a bare, timid one,
  and rounds briefed with long ban lists came back as bare type on colour ([lessons.md](lessons.md)). `[practice]`
- A hit means look closer. Keep a tell when the person's words, the existing system or the subject earns it: the
  choice is in the subject's real artefacts and you can name them in one sentence. A numbered list is right for a
  real sequence, a racing driver's site can earn the neon of his livery, and a pinned brand colour is never a tell.
- Take the row's positive move, not the nearest substitute: swapping a flagged font for the next one on the list
  changes nothing. Ask what this product, for these people, would put here.
- The reason to leave a default is fit and distinctness, not a measured penalty. On 2026 Show HN launch pages the
  number of tells did not track points (ρ = −0.04, counted by a vendor of tell audits). Arena voters did turn
  against specific looks: Design Arena's gold-and-serif luxury pages fell 0.49 between January and October 2026.
  `[measured]`
- Detectors misfire: of 29 detector rules checked by hand on live pages, 9 reached 75% correct hits. `[measured]` A
  tell with an id in backticks is reported by `check.mjs`; treat each hit as a lead and keep only the ones you can
  explain. Tells without an id need your eyes on a screenshot.

## Naming patterns

- "Avoid a generic AI look" swaps one default for another. Name specific patterns, each with its replacement and a
  reason, then check which styles the first render used instead and extend the list once. This is Anthropic's
  guidance for Opus 5.5. `[vendor]` In a brief for another agent, name at most eight.
- Named, countable rules remove what they name: with Google's Gemini skill, text under 13px and ALL-CAPS labels fell
  to zero on five models, Opus 5.5 among them (one docs page, one run per model, 2026-11). `[measured]`
- One sentence telling models to avoid a business's clichés sent two thirds of headings to a new shared set (39 of
  60, and 55 of 84 in a rerun): Fraunces, Space Grotesk, Syne, Bricolage Grotesque. `[measured]` Pair every named
  pattern with a source from the subject ([direction.md](direction.md), The subject's world).

## By model family

Each model drifts toward its maker's house style, so check the render against the defaults of the model you are
first. Anthropic's own frontend skill calls a terracotta near `#D97757` "Anthropic's own Claude-interaction accent,
so on a user's brief it reads as a tell". `[vendor]`

- **Claude Opus 5.5.** Anthropic names a cream or off-white background, italic accent words in headlines, numbered
  "01/02/03" section labels, monospace labels and pill-shaped buttons (docs read 2026-12). `[vendor]` With no skill
  on a SaaS brief: a centred hero, an indigo or violet accent, a gradient word in the headline, a "New" pill above
  it. Across 524 pages with and without skills, Inter was on 56% and Fraunces on 23% (2026-12). `[measured]`
- **Claude Opus 4.8.** Cream near `#F4F1EA`, serif display (Georgia, Fraunces, Playfair), italic word accents, a
  terracotta or amber accent; generic instructions move it to another fixed palette (docs read 2026-12). `[vendor]`
- **Fable 5.x and Sonnet 5.5.** Anthropic lists no design defaults for them (checked 2026-12). With no skill, Fable
  5.1 built a cream page, thin serif, italic accent and pill buttons (one brief, read 2026-12). Start from the Opus
  lines. `[practice]`
- **GPT-6.1 Sol and GPT-6 Astra.** On 175 GPT-6.1 Sol pages (2026-12): DM Sans on 66%, pale sage off-whites such as
  `#f7f8f2`, few gradients; on app screens a cream ground, nearly square corners and a ↗ on links. GPT-6 Astra
  matched it. `[measured]`
- **Gemini 4.** Google's skill for Gemini (2026-11-10) says models reach for warm beige or cream with rust, or dark
  slate with a neon purple glow, and bans the 50/50 split hero with stat columns, eyebrow labels and text under 13px
  above the fold. `[vendor]`
- **App builders (Lovable, v0, Bolt).** On 72 builder landing pages against 20 well-known SaaS sites (one vendor's
  grading, 2026-11): a template layout on 61 against 3, a pill above the headline on 19 against 2. Purple, violet or
  indigo gradients on 38.9% of 409 Lovable apps against 14.9% of 423 YC startup sites. `[measured]` Their icon and
  kit defaults are in Containers and chrome.
- **The AI products' own look.** Calm grey chat chrome, serif answers and cream grounds are the house style of AI
  products (Claude, ChatGPT, Perplexity). That look is a reference only for a product whose subject is AI; on any
  other product it is a tell ([working.md](working.md), Products whose subject is AI). `[practice]`

## Tables by element

### Colour and surface

| Tell | Why it reads as generated | Do instead |
| --- | --- | --- |
| Cream or ivory ground near `#F4F1EA`, high-contrast serif display, terracotta or clay accent near `#D97757`; tokens named `--paper`, `--cream`, `--parchment` (`cream-serif-terracotta`) | Opus 4.8's documented default and Anthropic's own brand; strongest on warm, family, bookish, food and craft subjects `[vendor]` | Start from the subject's real materials and their saturated colours; reach cream only with a stated reason |
| Near-black page with one acid-green, neon or vermilion accent, often with glowing edges (`dark-neon`) | The "technical" default, though it rose 0.78 with arena voters in 2026 `[measured]` | Decide light or dark from the scene ([direction.md](direction.md), The scene); give the accent a job |
| Saturated royal-blue page, condensed or heavy grotesque headline, amber or ochre button | The escape from cream for warm subjects: two separate builds of one bakery brief both chose it `[practice]` | If you got here by avoiding cream, you have not chosen yet; go back to the subject's world |
| Grey-white page, near-black heavy grotesque, one signal-red button | What "restrained" turns into by habit; two trial builds dealt a restrained palette both chose it `[practice]` | Restrained still needs a source: which neutral, which single colour, and why that one |
| Flat saturated ink with black boxes, hard offset shadows and heavy condensed display type (`hard-shadow`) | A cluster one community skill names among the four looks generated interfaces fall into `[practice]` | Depth from one light and the ground's own hue ([light.md](light.md)) |
| The category's stock colour: `#2C3E50` for a funeral home, `#E63946` for a boxing gym, from several models | Models from different makers given one brief chose colours an average ΔE of 38 to 41 apart, while one model's colours moved 71 to 76 between businesses (12 briefs, 7 models, 2026-10) `[measured]` | The subject's own colours, not the category's ([colour.md](colour.md), From the subject) |
| Glows, aurora or mesh blobs, blurred orbs, spotlight halos, coloured shadows with no offset, a neon glow under rounded outlines (`glow`) | Decoration with no source in the product `[practice]` | One light with a place and a source; glow only on things that emit light ([light.md](light.md)) |
| Glass and backdrop blur as a look (`glass`) | A borrowed platform effect that hurts legibility `[practice]` | Glass only over a picture or scrolling content, tinted dark enough to read ([light.md](light.md)); see Not tells |
| A noise or grain layer over the whole page (`grain-overlay`) | Named as a spent "checkbox" texture by an essay and a community skill `[converged]` | Texture from the subject's real material; fine grain only to stop banding ([imagery.md](imagery.md), Texture and 3D) |
| Grey text on a coloured surface | Washed out, and it fails contrast `[practice]` | Tint secondary text from the surface or foreground hue |
| One hue family for the whole interface (all slate-blue, all beige-brown) with nothing it comes from | Reads as a preset theme `[practice]` | Neutrals from the carrier, one accent with one meaning, semantic colours kept for meaning |
| One flat colour field, a heavy grotesque headline, hairline rules and boxes, no image and no depth | What builds converged on when they removed defaults instead of replacing them: four of five in one trial `[practice]` | Keep the specific source and add the finish back: a carrier that is not text, light, detail ([bar.md](bar.md)) |

### Typography

| Tell | Why | Do instead |
| --- | --- | --- |
| A reflex face (`reflex-fonts`, `popular-font`): Inter, Roboto or system UI as display; Space Grotesk, Playfair Display, Fraunces, Cormorant, Instrument Serif, Geist, Satoshi, Outfit, DM Sans or Serif, IBM Plex, Plus Jakarta Sans, Syne, Bricolage Grotesque, Google Sans Flex | Each was once the recommended escape; most are in Google Fonts' top 100 by use `[measured]` | A face from the subject; a top-100 face needs a stated reason, and a plain one beside a strong carrier has it ([type.md](type.md), Choosing a face) |
| One sans at default weights for everything, whatever the brand sounds like | "A perfectly fine typeface chosen by no one" `[practice]` | A type voice taken from the subject's signage, print or labels |
| A serif to signal trust | A convention AI brands adopted, now spreading to other industries `[practice]` | A serif when the subject's own print or signage suggests one |
| One word in a headline set in italic, another colour or another face (`accent-word`) | On 12 of 18 landing pages from ten models `[measured]`; Opus 5.5's documented default `[vendor]` | Let the whole headline carry the voice; emphasis by wording |
| Italic serif display as the page's whole personality (`italic-serif-display`) | The "editorial" reflex `[practice]` | A plain face set with real care is often stronger |
| A small tracked ALL-CAPS label above every heading; a badge or pill above the H1; caps on ordinary labels and buttons (`eyebrow`, `badge-above-heading`, `caps-labels`) | Above a heading on 24 of 30 app screens and above the headline on 16 of 18 landing pages `[measured]` | Cut it. A label that carries information is set as normal text in sentence case |
| Monospace for small labels and metadata "to feel technical" (`mono-labels`) | Opus 5.5's documented default `[vendor]` | Mono only for code, data that needs alignment, or measurements |
| Display type tracked very tight; hero type that crowds the viewport (`tight-tracking`) | A model-specific overcorrection `[practice]` | Tracking by size ([type.md](type.md), Weight, tracking and line height); size by setting ([expressive.md](expressive.md), Display size) |
| Text under 13px outside captions and dense secondary labels (`text-under-13`) | Banned by Google's Gemini skill `[vendor]`; named rules took it to zero on five models `[measured]` | ([floor.md](floor.md), Seeing and reading) |
| Many sizes with small steps; weight 400 against 500 | No scale, no contrast `[practice]` | A scale with clear steps; contrast you can see at arm's length |
| Tailwind's default type scale unchanged on a mid or high page (`stock-scale`) | The framework's own example numbers, not a decision `[practice]` | A scale derived for this product ([layout.md](layout.md), Spacing and scale) |

### Layout and structure

| Tell | Why | Do instead |
| --- | --- | --- |
| Centred hero, three identical cards, a call to action, a footer; everything centred, every section the same height (`identical-blocks`, `all-centred`) | Three identical cards are on 27% of 2026's top Product Hunt launches `[measured]` | Build the page from the visitor's job and the material's own shape |
| Split hero: headline and blurb left, a form, card or picture right | Where models fall back once the centred hero is ruled out: four of five trial builds of one brief `[practice]` | A composition from the carrier: the picture behind the words, a sheet rising over it, bands, one column |
| A made-up product screen beside the headline | On 18 of 18 landing pages from ten models `[measured]` | The real screen, rendered from its own HTML, or another carrier ([expressive.md](expressive.md), The carrier) |
| Pricing, numbered steps and an FAQ on every page (`section-mix`) | Pricing on 78% of 18 AI pages against 13% of 8 human-designed sites, numbered steps on 61% against none `[measured]` | Sections from what the visitor needs and the content you have ([expressive.md](expressive.md), Sections) |
| Identical cards in a grid, each an icon, a heading and two lines | Content chopped to fit a container `[practice]` | Group by meaning; vary size and form with importance; rows, bands or tables |
| Cards inside cards; a card around every section, metric or chart (`nested-cards`) | Borders repairing a weak hierarchy `[practice]` | Space, alignment and type first; a card only when the container is the separable thing |
| Hero metric: a huge number, a tiny label, a strip of stats (`stat-strip`) | Fills space; the number is usually invented `[practice]` | Put each real number in the sentence that proves it |
| 01 / 02 / 03 markers on things that are not a sequence (`numbered-markers`) | Opus 5.5's documented default `[vendor]` | Number only real sequences |
| The page dressed as an object (printer paper, a ticket stub, a watch, a card index), or a prop standing in for the subject | Such pages lost four of five blind comparisons in this skill's trial, and all ten in one design round were rejected `[practice]` | The work or the subject as the picture, a plain interface around it ([expressive.md](expressive.md), The carrier) |
| A scroll-pinned section: sticky left, swapping right | One library call, named as spent `[practice]` | At most one pinned stage, about 1.5 screens, where what is pinned changes for a reason ([motion.md](motion.md), What the browser does natively) |
| In an app: a greeting header ("Good evening, Sam"), a drawn status bar reading 9:41, "hero image then cards", a marketing hero inside a tool (`greeting-header`, `fake-status-bar`) | 9:41 on 57% of screens and "hero image then cards" on 65% of app homes `[measured]`; the greeting on no-skill app screens from two makers' models `[practice]` | A tool opens on the working surface. A glance screen gets one picture that carries state, with the content rising over it, not a picture in a box above cards ([working.md](working.md), The picture budget). The system draws the status bar |
| A big container holding one trivial value; the same information twice; a secondary thing made most prominent | The "Frankenstein layout" `[practice]` | Prominence follows the task's priorities; say each thing once |

### Containers and chrome

| Tell | Why | Do instead |
| --- | --- | --- |
| One radius on buttons, cards, inputs, avatars and modals, often 12px (`uniform-radius`) | Exactly 0.5rem, the stock shadcn/ui value, on 33.7% of 409 Lovable apps against 10.2% of 423 YC sites (2026-09) `[measured]` | Radius by hierarchy; a child never rounder than its parent ([layout.md](layout.md), Radius) |
| The same soft grey shadow under every box; a hairline border plus a wide soft shadow (`ghost-card`, `kit-defaults`) | The component kit's defaults showing `[practice]` | Shadows in the ground's hue, stepped by elevation ([light.md](light.md)) |
| "The curl": a hairline top border on a rounded box, curling round the corner | Two popular defaults that nobody looked at together `[practice]` | Close the outline or square the corner |
| A pill on every label, tag and status word | "Reads like a pharmacy shelf" `[practice]` | Plain text for labels; a chip only where it does something |
| An icon in a tinted rounded square beside every item (`icon-tile`) | Filler imagery `[practice]` | No icon, or one that helps recognition, at its natural size ([imagery.md](imagery.md), Icons) |
| Lucide as shipped, on everything (`lucide-default`) | On 61 of 72 builder sites against 1 of 20 SaaS sites `[measured]` | A set chosen and tuned for the direction ([imagery.md](imagery.md), Icons) |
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
| A floating or bobbing hero image | In 7.4% of Opus 4.8's single-file pages, costing 4.2 points of win rate `[measured]` | A still picture, or movement that belongs to the subject |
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
  Halcyon, Brightloop. `[practice]` Four of five models called a daycare Sunshine Sprouts, Little Sprouts or
  Sproutlings. `[measured]`
- Invented specifics that sound real: "Batch No. 047", "6:12 a.m.", "99.98% uptime", round numbers
  (`placeholder-facts`). `[practice]`
- Virtue words about the product (honest, calm, quiet, actually, genuinely); the dry closer at the end of each
  paragraph; the footer sign-off ("Made in Rotterdam, fired at 1,260 degrees."); the founders' origin story; the
  stock response-time promise; three polished testimonials; card texts of exactly even length. `[practice]`
- A subtitle that repeats the title; text that explains the interface ("Click the button above"); leaked design
  notes ("(updates in real time)"); page text about the page's own design; "Scroll to explore". `[practice]`
- One warm, wry voice for every client; the same conclusion in three sections; lorem ipsum left in. `[practice]`

Do instead: say what the thing is and does in the product's own words; verbs that name the outcome; real facts or
none; names from the brief; a voice chosen for this client ([language.md](language.md), Voice). Other languages have
their own versions of these habits; check the copy in the language it ships in.

### Imagery

- The category's stock subject: a Monstera on all 140 pages two models made for a plant app whose brief named no
  plant. `[measured]`
- An emoji as the hero: in over 18% of Opus 4.8's single-file pages, costing 35.2 points of win rate. `[measured]`
- Flat vector illustrations in rounded cards (Fable 5.1 with no skill, read 2026-12). `[practice]`
- Dithering, ASCII pictures, squircle app tiles with sparkles, dot-grid backgrounds. `[practice]`
- Sparkle, wand or purple as the sign of AI ([working.md](working.md), Products whose subject is AI). `[practice]`
- A flat silhouette where a figure, an object or lit material was meant; crude or generic illustration; abstract
  shapes or an abstract 3D ornament as filler; fake screenshots, fake browser windows; stock photos chosen by
  keyword; a grey scrim over the whole picture. A careful drawing of the real subject, lit from one side, is not a
  tell. `[practice]`

Do instead: climb the ladder from the owner's photographs down ([imagery.md](imagery.md), The ladder).

### Features nobody asked for

Quantity selectors on a campaign page that cannot take an order (in one test, 3 of 3 runs for two skills and 2 of 3
with no skill); a training streak on four of five boxing-gym apps no brief asked for. `[measured]` The rule:
([floor.md](floor.md), Truth).

## Fading

Still tells when used by habit, but no longer the main ones: indigo or violet as the main button (5 of 52 builder
buttons, though still Opus 5.5's default on a SaaS brief; `purple-gradient`, `stock-accent`), the gradient headline
(`gradient-text`), bento, glass and aurora, and gold-and-serif luxury. `[measured]`

## Not tells

- Backdrop blur on a sticky or fixed bar: on 81% of 409 Lovable apps and 80% of 423 YC startup sites. `[measured]`
- The system's glass in the control layer on Apple platforms ([platforms.md](platforms.md), Apple). `[vendor]`
- Tailwind's scale steps on a working surface. `[practice]`

## When the list misleads

- **Over-correction.** No cards, no labels, no gradients, no motion, no image and lots of empty space is its own
  template, and it looks worse than the default it avoided. Restraint means precise hierarchy, good type and one
  rich place, not absence. Replace each removed default with something better from the subject, and never clear a
  hit by removing the picture, the light or the depth.
- **Removing what carries meaning.** Before removing a repeated label, badge or hint, check what it says when the
  data, the locale or the validation state changes. Keep status, field constraints and accessible names, and edit
  translated copy in its catalogue ([language.md](language.md), Any language other than English).
- **Bans against the brief.** The person's pinned choices and the existing system outrank this file.

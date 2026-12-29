# Evidence for expressive.md

One row per sourced claim, in the order the claims appear in `references/expressive.md`. "Note and key" names the
research note in `references/research/2026-12/` and the source's key in it. "Saved copy" is a path in the research
archive, which is not part of the repository. Rules carried from version 4 are listed under "Carried from v4".
Rows keyed V01 to V07 point to notes in `references/research/2026-12-visual/`.

## Structure from the job

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| 57% of page-viewing time above the fold; 74% in the first two screenfuls (up to 2160px); 81% in the first three. In 2010 the above-fold share was 80% | measured | NN/g eyetracking study; desktop pages | NN/g, "Scrolling and attention", 2018-04-15, https://www.nngroup.com/articles/scrolling-and-attention/ | 07 NNG-SCROLL | `sources/G/nng-scrolling-attention.md` |
| 83% of landing-page visits were on mobile devices; desktop converts 8% better | measured | Unbounce's own platform data, pages built with its builder; vendor measuring its own customers' pages | Unbounce, "Conversion Benchmark Report", 2024, https://unbounce.com/conversion-benchmark-report/ | 07 UNB24 | `sources/G/unbounce-cbr-2024.md` |
| Homepage principles: communicate who you are and what you do; reveal content through specific examples; prompt actions and navigation; keep it simple | practice | NN/g guidance, research-based, not a measurement | NN/g, "Homepage design: 5 principles", 2024-03-15, https://www.nngroup.com/articles/homepage-design-principles/ | 07 NNG-HOME | `sources/G/nng-homepage-principles-2024.md` |

## The first screen

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Pages written at a 5th to 7th grade level convert at 11.1%, 56% higher than 8th to 9th grade and more than 2× professional-level writing (5.3%) | measured | Correlation in Unbounce's own platform data, 2024 report. The saved copy says "convert at", not "median" | Unbounce, "Conversion Benchmark Report", 2024, https://unbounce.com/conversion-benchmark-report/ | 07 UNB24 | `sources/G/unbounce-cbr-2024.md` |
| "Financial services is the only industry where more complex language can actually help conversions" | measured | Same report. Note 07 lists finance, legal and entertainment as exceptions; the saved copy names only financial services | As above | 07 UNB24 | `sources/G/unbounce-cbr-2024.md` |
| Three-syllable ("difficult") words are the main readability cost; run a readability check on headline and first paragraph | practice | The research note's first-screen method, built from UNB24's difficult-word correlation (−24.3%) | Research note 07, method M8 | 07 M8, UNB24 | `07-ux-evidence-floor.md` section 3; `sources/G/unbounce-cbr-2024.md` |
| Marketing and content sections get "at most one primary CTA button" | vendor | Google's frontend skill for coding agents, v1.0.0 | Google, gemini-frontend-design SKILL.md, 2026-11-10, https://github.com/google-gemini/demolab/blob/main/skills/gemini-frontend-design/SKILL.md | 01 google-gemini-frontend-design | `sources/A/google-gemini-frontend-design.md` |
| A focused primary screen shows "one clear primary action, and only one or two supporting actions" | vendor | OpenAI's Codex product-design plugin, ideate skill, live 2026-12 | OpenAI, product-design plugin: ideate, https://github.com/openai/plugins/tree/main/plugins/product-design/skills/ideate | 01 openai-pd-ideate | `sources/A/openai-pd-ideate.md` |
| The two above together: one primary action per section is converged | converged | Two employers (Google, OpenAI) | As above | 01 | As above |
| One real proof (a price, a date, a real review count) near the action on the first phone screen | practice | The research note's first-screen method; no single source measures it | Research note 07, method M8 | 07 M8 | `07-ux-evidence-floor.md` section 3 |
| Price is the #1 information need on any website, including B2B; when exact costs are unrealistic, show typical scenarios, a range or MSRP | practice | NN/g usability studies with business customers, 2013 | NN/g, "State the price to give B2B sites a competitive advantage", 2013-12-01, https://www.nngroup.com/articles/show-price/ | 07 NNG-PRICE | `sources/G/nng-show-price-b2b.md` |
| Picked desktop first screens held 46 to 120 words, kept phone screens 63 to 94, seven of twelve rejected desktop screens 200 or more | practice | One owner's rounds; one judge; several things changed together. Desktop picks are from a portfolio site and the rejects from a learning platform; the phone range is from the third round on of one app. Some rejected pages held 49 to 86 words | One owner's design rounds, read 2026-12-28 | V01 f11, f19 | `../research/2026-12-visual/01-kept-and-rejected-rounds.md` |
| Few words without a picture read as a poster or an empty page | practice | Judgement from the same rounds: later rejects also had about 65 words | One owner's design rounds, read 2026-12-28 | V01 f11, f23 | `../research/2026-12-visual/01-kept-and-rejected-rounds.md` |

## The carrier

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| "Ensure that featured imagery accurately reflects your brand": "informative and relevant visuals"; a generic stock image of water in an oil-and-gas company's hero space against BP's "imagery of its facility in the hero space" | practice | NN/g guidance with examples, not a measurement | NN/g, "Homepage design: 5 principles", 2024-03-15, https://www.nngroup.com/articles/homepage-design-principles/ | 07 NNG-HOME | `sources/G/nng-homepage-principles-2024.md` |
| "On branded, product, venue, portfolio, or object-focused pages, the brand/product/place/object must be a first-viewport signal, not only tiny nav text or an eyebrow"; a hero page uses "a relevant image, generated bitmap image, or immersive full-bleed interactive scene as the background with text over it" | vendor | OpenAI's frontend prompt for its own models; one model maker | OpenAI, Frontend prompt, fetched 2026-12-12, https://developers.openai.com/api/docs/guides/frontend-prompt | 01 openai-frontend-prompt | `sources/A/openai-frontend-prompt.md` |
| The two above together: the subject is shown in the first screen | converged | A research firm and a model maker, different employers | As above | 07 NNG-HOME; 01 openai-frontend-prompt | As above |
| Four "sample hero spatial directions (adapt, combine, or invent freely - never assign mechanically by business type)": a centred monumental headline over a wide interactive stage; a full-bleed photographic or living-canvas takeover; layered depth; a wall-to-wall poster | vendor | Google's frontend skill, hero-led pages | Google, gemini-frontend-design SKILL.md, 2026-11-10, https://github.com/google-gemini/demolab/blob/main/skills/gemini-frontend-design/SKILL.md | 01 google-gemini-frontend-design | `sources/A/google-gemini-frontend-design.md` |
| A place hero is "a full-bleed top photograph, 480 px tall, with nothing on it and the words below it" | practice | One community skill's photo rules (taste-skill v2.5.1); cited as one formula among several | taste-skill, photos.md, 2026-11-07, https://github.com/Leonxlnx/taste-skill | 02 TASTE | `sources/B/taste-skill/photos.md` |
| "One, taken from the subject, filling 35 to 55% of the first screen. A working thing they asked for (board, list, form, schedule, timer, game, mock-up) is itself the picture" | vendor | Anthropic's design guidance for pages its model publishes as artifacts, live 2026-12, captured as tool output. Cited as one maker's formula, not as this skill's default | Anthropic, Claude artifacts page guidance, Design topic, no public URL | 01 anth-artifacts-design-guide | `sources/A/anth-artifacts-design-guide.md` |
| The action "in its working form: an airline's route-and-dates search, a clinic's open appointment slots, a store's add to cart"; with the Anthropic row above, a working thing can be the picture | practice | A public design skill's own rule | Impeccable, `skill_reference_mode-persuade.md`, fetched 2026-12, https://github.com/pbakaus/impeccable | 02 IMP | `sources/B/impeccable/skill_reference_mode-persuade.md` |
| A praised page built its whole first screen around a working tide clock (the visitor drags an "out by" marker round the bezel); another treated a wine bar as a timetable of its hours with a live "now" marker | practice | One practitioner's comparison, three briefs, one run per arm, 2026-11-07 | ddewhurst.com, "Hallmark vs Impeccable vs Taste Skill", 2026-11-07, https://ddewhurst.com/blog/hallmark-vs-impeccable-vs-taste-skill/ | 02 CMP-dew | `sources/B/cmp-dewhurst.md` |
| "The world may be the carrier of the page, never a picture of it" | practice | A public design skill's own rule | Impeccable, `skill_reference_mode-persuade.md`, fetched 2026-12, https://github.com/pbakaus/impeccable | 02 IMP | `sources/B/impeccable/skill_reference_mode-persuade.md` |
| A made-up product screen beside the headline on 18 of 18 pages by the author's count; in the 2026-10-21 update, two independent checkers counted 58% on those 18 pages and 61% on 54 rerun pages (brief only) | measured | 18 pages from ten models across nine labs, one landing-page brief, 2026-10-20; rerun of 54 pages from eleven models, 2026-10-21 | mustafab.com, "Asking AI models to design the same page", 2026-10-21, https://mustafab.com/lab/ten-models-one-landing-page | 02 BAG-10 | `sources/B/study-bagdatli-ten-models.md` |
| The picture may lead whether it works or only depicts | practice | Changed in version 6: v5 asked for an object that works. Picked pages led with a depicting picture; one brief demanded that the first screen make sense without it | One owner's design rounds, read 2026-12-28 | V01 f25 | `../research/2026-12-visual/01-kept-and-rejected-rounds.md` |
| All ten pages that pretended to be something were rejected | practice | One owner's rounds; one judge; several things changed together | One owner's design rounds, read 2026-12-28 | V01 f17 | `../research/2026-12-visual/01-kept-and-rejected-rounds.md` |
| A one-off piece may be type-led on one material that runs edge to edge; an app screen may not | practice | Kept invitations; the same approach was rejected in one app | One owner's design rounds, read 2026-12-28 | V01 f13 | `../research/2026-12-visual/01-kept-and-rejected-rounds.md` |

## Display size

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Hero display type `clamp(3.5rem, 7.5vw, 8rem)` with line-height 0.9 to 1.0 "when word count allows" | vendor | Google's frontend skill, hero-led pages | Google, gemini-frontend-design SKILL.md, 2026-11-10, URL above | 01 google-gemini-frontend-design | `sources/A/google-gemini-frontend-design.md` |
| "Match display text to its container: reserve hero-scale type for true heroes, and use smaller, tighter headings inside compact panels, cards, sidebars, dashboards, and tool surfaces" | vendor | OpenAI's frontend prompt for its own models | OpenAI, Frontend prompt, fetched 2026-12-12, https://developers.openai.com/api/docs/guides/frontend-prompt | 01 openai-frontend-prompt | `sources/A/openai-frontend-prompt.md` |
| Type scale: `govuk-heading-xl` is 48px (line-height 50px) on large screens, "wider than the tablet breakpoint (640px)", and 32px (35px) on small screens; the 80px step is "only used in exceptional circumstances" | spec | GOV.UK Design System, whose pages are government services and forms; one organisation's scale, given as an example | GOV.UK Design System, "Type scale", living, fetched 2026-12-12, https://design-system.service.gov.uk/styles/type-scale/ | 06 U3 | `sources/F/govuk-typescale.md` |
| News fronts, blogs, dashboards, analytics consoles, documentation, search or directory indexes, utility tools and minimal CVs open "directly into the live content" with no hero | vendor | Google's frontend skill | Google, gemini-frontend-design SKILL.md, 2026-11-10 | 01 google-gemini-frontend-design | `sources/A/google-gemini-frontend-design.md` |
| "Tools open mid-use" | vendor | Anthropic's artifact guidance | Anthropic, Claude artifacts page guidance, Design topic | 01 anth-artifacts-design-guide | `sources/A/anth-artifacts-design-guide.md` |
| The two above together: no hero on working pages is converged | converged | Two employers (Google, Anthropic); also v4's working-surface rule | As above | 01 | As above |
| Picks beside a picture at 56 to 65px, weight 500, tracking about -0.03 to -0.04em; rejects up to 179px | practice | One owner's rounds; one judge; several things changed together. The reference's 72px is derived | One owner's design rounds, read 2026-12-28 | V01 f20 | `../research/2026-12-visual/01-kept-and-rejected-rounds.md` |
| Very large type picked in one round only, at 104 and 168px; the larger sentence turned into the working product | practice | One owner's rounds; one judge; several things changed together | One owner's design rounds, read 2026-12-28 | V01 f20 | `../research/2026-12-visual/01-kept-and-rejected-rounds.md` |

## Sections

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Pricing on 78% of AI pages against 13% of human sites; numbered steps 61% against 0%; testimonials 61% against 63% | measured | 18 AI-built pages against 8 human-designed sites, one brief, 2026-10 | mustafab.com, 2026-10-21, URL above | 02 BAG-10 | `sources/B/study-bagdatli-ten-models.md` |
| News or changelog 0% against 38%; letter or manifesto 0% against 25%; customer stories 0% against 13%. "Only one AI page has any of these" counts the stats band (6% of AI pages), not these three | measured | Same study | As above | 02 BAG-10 | `sources/B/study-bagdatli-ten-models.md` |
| "Design a focused primary screen, not a feature inventory" | vendor | OpenAI's product-design plugin, ideate skill | OpenAI, product-design plugin: ideate, URL above | 01 openai-pd-ideate | `sources/A/openai-pd-ideate.md` |
| A quiet second screen after a loud first; rejected pages went straight into ruled lists and tables | practice | One owner's rounds; one judge; several things changed together | One owner's design rounds, read 2026-12-28 | V01 f27 | `../research/2026-12-visual/01-kept-and-rejected-rounds.md` |

## Transactional pages

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Blind ranking of 15 pricing pages: UI UX Pro Max (looks up the category's standard styles) ranked 1, 2 and 4; the page that broke furthest from the shared look ranked last; the best no-skill page ranked 3rd | measured | One judge, blind, one pricing brief, 5 arms × 3 runs, 2026-12-01 | skills.pub, "Claude Code design skills: four skills, one brief, 15 pricing pages", 2026-12-01, https://skills.pub/en/blog/claude-code-design-skills-same-brief-tested | 02 CMP-sp | `sources/B/cmp-skillspub.md` |
| Arms that follow the category's standard patterns (no skill, UI UX Pro Max) ranked high; arms asking for boldness ranked lower, with vivid contrast, oversized headings and unusable quantity inputs | measured | One judge, one coffee landing-page brief, 3 runs per arm; the author calls it a hypothesis from one person's comparison | Trellis, 2026-11-02, URL above | 02 CMP-tre | `sources/B/cmp-trellis.md` |
| The two above together: conventional, category-fit pages win on transactional briefs | converged | Two independent practitioners, small n; marked "small samples" in the reference | As above | 02 CMP-sp, CMP-tre | As above |

## Proof

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Five reviews: purchase likelihood 270% greater than none; likelihood peaks at 4.0 to 4.7 stars and falls toward 5.0; "verified buyer" badges improve the odds of purchase by 15% | measured | Spiegel Research Center, e-commerce data, first published 2017 | Spiegel Research Center, "How online reviews influence sales", 2017, https://spiegel.medill.northwestern.edu/how-online-reviews-influence-sales/ | 07 SPIEGEL | `sources/G/spiegel-online-reviews.md` |
| Show reviews where the decision is made | practice | Spiegel recommends displaying reviews and ratings on the product website; "at the point of decision" is the research note's method M9 | As above; research note 07, method M9 | 07 SPIEGEL, M9 | `sources/G/spiegel-online-reviews.md` |

## Carousels

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Rotate after 5 to 7 seconds for slides with a header and a few labels; up to 10 seconds for text-heavy slides; pause on hover; stop after active interaction even without hover; prominent manual controls at each side; slides never the only route to content | measured | Baymard usability testing and benchmark, 2019 | Baymard, "10 UX requirements for homepage carousels", 2019-04-30, https://baymard.com/research-articles/homepage-carousel | 07 BAY-CAR | `sources/G/baymard-homepage-carousel.md` |
| 33% of top US and European e-commerce sites have a homepage carousel; 46% of those have usability issues | measured | Baymard benchmark, 2019 | As above | 07 BAY-CAR | `sources/G/baymard-homepage-carousel.md` |
| In NN/g's example the discount deal was visible only 20% of the time; panels should change only when users ask | practice | NN/g usability observation, 2013 | NN/g, "Auto-forwarding carousels annoy users", 2013-01-20, https://www.nngroup.com/articles/auto-forwarding/ | 07 NNG-AUTO | `sources/G/nng-auto-forwarding.md` |

## Finish

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Awwwards scores Design 40%, Usability 30%, Creativity 20%, Content 10%; at least 18 jurors per site | practice | The award body's published system (live page, fetched 2026-12-12) | Awwwards, "Evaluation system", https://www.awwwards.com/about-evaluation/ | 03 awwwards-evaluation | `sources/C/awwwards-evaluation.md` |
| "Design + Usability is 70% of your score"; the gap between Honorable Mention and Site of the Day "is almost never raw creativity — it's polish"; rewarded: a two-second branded reveal (a six-second progress bar is a penalty), flawless responsiveness, real copy and imagery; penalised: jank, broken mobile, missing focus states, no reduced-motion path | practice | One Awwwards juror's guide, 2026-06-27 | H. Tran, "How to win an Awwwards Site of the Day", 2026-06-27, https://www.hontran.dev/blog/how-to-win-an-awwwards-site-of-the-day | 03 awwwards-juror-sotd | `sources/C/awwwards-juror-sotd.md` |
| A 0.1 s mobile speed improvement: conversions +8% for retail and +10% for travel sites | measured | 37 retail, travel, luxury and lead-generation brands in Europe and the US, four weeks; Deloitte, commissioned by Google | Deloitte for Google, "Milliseconds make millions", 2020, https://www.thinkwithgoogle.com/_qs/documents/9757/Milliseconds_Make_Millions_report_hQYAbZJ.pdf | 07 DEL-SPEED | `sources/G/deloitte-milliseconds-millions.md` |
| The FWA's critic praises a page where "the sequencing is the craft, not effects sprinkled on a standard scroller", and names density "the FWA rewards over polish" | vendor | An award body's own first-pass critic, one sample report, 2026. It "plays no part in the award; the jury alone decides" | The FWA, "FWAi 1.3", 2026-09 to 2026-11, https://thefwa.com/fwai | 03 fwai | `sources/C/fwai.md` |

## Derived numbers

| Number | How it was derived |
| --- | --- |
| "56 to 72px" | The picks measured 56 to 65px; 72 is the upper limit chosen for the skill |
| "Words a 12-year-old reads easily" | Unbounce reports US school grades 5 to 7; US pupils in those grades are about 10 to 13 years old. Note 07's method M8 states the age; the reference keeps the source's grade figures beside it |

## Left out

- Unbounce's −24.3% correlation between difficult words and conversion (named only in a scope cell above) and
  the 6.6% median conversion across industries: not needed to act; the reading-level figures carry the rule.
- NN/g's 6.4-second empty hero video: an anecdote, not a rule.
- A picture on 35 to 55% of the first screen as the default anchor, and titles of 32 to 52px at line-height 1.05
  as the mid-page default (01 anth-artifacts-design-guide): the final review found Anthropic's guidance for its
  own model's pages to be the only source for both. The anchor share is now one formula among four; the title
  figure is replaced by OpenAI's container rule and GOV.UK's published scale.
- Spiegel's conversion uplifts by price (190% and 380%): the five-review and rating-range figures carry the rule.
- Pricing-page A/B figures (annual default, middle tier, trial uplift): note 07 traces them to vendor blogs with
  no method, and GoodUI's medians are paywalled.
- NN/g's finding that unlabelled AI images perform like stock: owned by `imagery.md`.
- Impeccable's cost per page ($6.07, 21 minutes) against no skill ($0.89, 3.5 minutes): owned by `contract.md`
  (the control build).
- Quantity selectors on a page with no cart (02 CMP-tre) and the training streak (02 POLI): the rule against
  invented features is owned by `floor.md`, Truth, whose evidence file holds the quantity-selector row; the streak
  row is in `evidence/tells.md`. expressive.md, Sections, points to floor.md.

## Carried from v4

| Rule | Source in v4 | Evidence |
| --- | --- | --- |
| Lay the page out the way the best products in its category do; a literal headline, one supporting line, the main action, the two or three facts a visitor needs | `craft.md`, Expressive surfaces | v4 `lessons.md`, first trials (2026-11-25): job-first builds went from one win in five to two wins, one tie, two losses |
| Main action in the first phone screen (390×844), outside the header menu | `floor.md`, Layout; `check.mjs` `action-below-fold` | v4 `lessons.md` and `CHANGELOG.md` version 3: concept-led first screens pushed the action below the phone fold |
| Pages each organised around one concept (counter cutaway, printer paper, age ruler, booking form) lost four of five blind comparisons; the concept pushed the action below the phone fold or left awkward gaps | `tells.md`, layout table; `lessons.md` | v4 `lessons.md`: after the finish revision (the builds that became version 3's evidence), a blind order-swapped comparison chose the build without the skill four times in five |
| One composition in the first screen; a form too tall for one screen shows its first choice | `craft.md`, Expressive surfaces | v4 practice |
| No strip of badges, stats or logos crowding the first screen | `craft.md`, Expressive surfaces; `tells.md` hero-metric row | v4 practice |
| Each section has one job; the page reads from its headings; say each thing once per screenful | `craft.md`, Expressive surfaces | v4 practice |
| Type alone carries a page only when the type is exceptional; an anchor that is not text; depth with one light; detail at close range; a flat colour with hairline rules reads unfinished | `craft.md`, Expressive surfaces | v4 `lessons.md`, first trials: four of five skill builds came out flat and lost to finished generic builds |
| Empty space is composed | `craft.md`, Expressive surfaces | v4 practice |

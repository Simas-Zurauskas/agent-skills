# Evidence for type.md

One row per sourced claim, in the order the claims appear in [../type.md](../type.md). "Note and key" names the
research note in [../research/2026-12/](../research/2026-12/) and the source key inside it. "Saved copy" is a path
relative to the research archive, which is not in this repository. Rows carried from the skill's earlier version
are listed under "Carried from v4".
Rows keyed V01 to V07 point to notes in `references/research/2026-12-visual/`.

## Defaults

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| "Use no more than 2 fonts in a UI"; body text "between 14px and 16px"; long text "no more than 65 characters per line" | vendor | OpenAI's product-design plugin (product UI mock-ups) | OpenAI product-design plugin, ideate SKILL.md, live 2026-12-12, https://github.com/openai/plugins/tree/main/plugins/product-design/skills/ideate | 01 openai-pd-ideate | `sources/A/openai-pd-ideate.md` |
| At most 2 font families; at most 3 font sizes across the body of the page, with the above-the-fold hero display type (or primary `<h1>`) and the navbar wordmark exempt | converged (families, with the row above); vendor (sizes, this source only) | Google's skill for web pages built by coding agents; with the row above, two employers | gemini-frontend-design SKILL.md v1.0.0, 2026-11-10, https://github.com/google-gemini/demolab/blob/main/skills/gemini-frontend-design/SKILL.md | 01 google-gemini-frontend-design; 01 section 6 item 10 | `sources/A/google-gemini-frontend-design.md` |
| Atlassian's `body-large` token: 16px (`1rem`), weight 400, line-height 24px | vendor | Atlassian's published design tokens; the file does not say which pages use the large body size | Atlassian, DESIGN.md, 2026, https://atlassian.design/DESIGN.md | 06 T6 | `sources/F/atlassian-DESIGN-md.md` |
| GOV.UK body text (`govuk-body`): "Now 19px across all screen sizes" | spec | GOV.UK Design System, whose pages are government services and guidance | GOV.UK, "New type scale", 2026, https://design-system.service.gov.uk/get-started/new-type-scale/ | 06 U4 | `sources/F/govuk-new-type-scale.md` |
| GOV.UK large-screen scale: `govuk-heading-xl` 48px on a 50px line, `govuk-heading-l` 36px on 40px, `govuk-heading-m` 24px on 30px, `govuk-heading-s` 19px on 25px | spec | One organisation's published scale | GOV.UK Design System, "Type scale", living, fetched 2026-12-12, https://design-system.service.gov.uk/styles/type-scale/ | 06 U3 | `sources/F/govuk-typescale.md` |
| Stripe's site: headline 56px at line-height 1.03 | practice | Third-party font-inspector measurement at 1440px, not published by Stripe | Font Inspector, "What font does Stripe use?", 2026-09, https://font-inspector.com/fonts-used-by/stripe | 04 D-19 | `sources/D/stripe-fontinspector-sohne.md` |
| Granola's site: section headings (h2) 48px at line-height 1, sub-section headings 32px at 1.05 | practice | Third-party measurement of the site's CSS (Sitepeel), not published by Granola | Sitepeel, "Granola Design System: Fonts, Colors & DESIGN.md", 2026-10-21, https://sitepeel.dev/design-md/granola.ai/ | 04 D-62 (site measurements) | `sources/D/granola-sitepeel-design.md` |

Measure, body line-height and tabular figures are carried from v4.

## Choosing a face

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Write the type voice in subject terms (signage, print, labels or handwriting of the product's world) | practice | A method assembled by the research note from E1, E2, E8, E11, E13 | Research note 05, section 3, method A | 05 method A | `05-visual-foundations.md` |
| Google usage ranks: Inter 5, DM Sans 21, Playfair Display 22, Manrope 28, Outfit 32, Plus Jakarta Sans 33, Space Grotesk 59, Bricolage Grotesque 72, Instrument Serif 75, Fraunces 77, Google Sans Flex 81, Geist 87 | measured | Google Fonts metadata `popularity` field, fetched 2026-12-12 | Google Fonts metadata, https://fonts.google.com/metadata/fonts | 05 E1 | `sources/E/gf-metadata-extract.md` |
| Anthropic's fallback cards for technology, business, money, data and office subjects: Inter Tight 700 + Inter, and Space Grotesk 700 + Inter, each with fixed hex values and a fixed layout | vendor | Anthropic's guidance for pages Claude publishes | Claude artifacts page guidance, captured 2026-12-12 (no public URL) | 01 anth-artifacts-design-guide; 01 section 6 item 4 | `sources/A/anth-artifacts-design-guide.md` |
| Studio type criteria are functional first: Order for Herman Miller ("operate at all sizes and in all use cases ... range of tones from quiet to loud"), Koto for Mews ("enough discipline to perform in dense product contexts"), Pentagram's MacroSans covering interface and editorial | converged | Three studio identities, 2024 to 2026; three employers | Herman Miller, "Updating Herman Miller's brand identity: an interview with Order", 2024-05-17, https://www.hermanmiller.com/en_gb/stories/why-magazine/herman-miller-brand-identity-order-interview/; Creative Boom, "Koto just proved that design for enterprise platforms doesn't have to be beige", 2026-04-22, https://www.creativeboom.com/news/koto-just-proved-that-design-for-enterprise-platforms-doesnt-have-to-be-beige/; The Brand Identity, "Pentagram's 'Inspired Science' approach frames MacroFactor's rebrand", 2025-11-12, https://the-brandidentity.com/project/pentagrams-inspired-science-approach-frames-macrofactors-rebrand | 03 f29 (order-hermanmiller, koto-enterprise-2026, pentagram-macrofactor) | `sources/C/order-hermanmiller.md`, `sources/C/koto-enterprise-2026.md`, `sources/C/pentagram-macrofactor.md` |
| Collletttivo: Milan, "the first Italian Open Source digital type foundry" | practice | Foundry's own page | Collletttivo, Studio, 2023-10-06, https://www.collletttivo.it/studio | 05 E12 | `sources/E/collletttivo-studio.md` |
| Use & Modify: a selection of libre fonts that links Velvetyne's list of libre foundries | practice | Curator's own page | Use & Modify, About, https://usemodify.com/about | 05 E13 | `sources/E/usemodify-about.md` |
| 179 Google Fonts families added from 2025-01-01 to 2026-12-12 | measured | Google Fonts metadata `dateAdded`, fetched 2026-12-12 | Google Fonts metadata, https://fonts.google.com/metadata/fonts | 05 E1 | `sources/E/gf-metadata-extract.md` |
| Google Sans Flex is "the next generation of Google's brand typeface", available under the Open Font License | vendor | Google's release, reported | 9to5Google, "Google releases its 'Google Sans Flex' font to the public", 2025-11-18, https://9to5google.com/2025/11/18/google-sans-flex-font-available/ | 05 E9 | `sources/E/google-sans-flex-9to5.md` |
| Söhne chosen in two of the three studio identities read (Herman Miller by Order, Mews by Koto); "a studio-grade default for 'serious, warm tech'" that "could become the next reflex" | practice | Three identities read by the research note; the reflex warning is the note's judgement | as in the f29 row | 03 section 6 item 11 | `sources/C/order-hermanmiller.md`, `sources/C/koto-enterprise-2026.md` |
| Geist Serif: Vercel's display serif, "a second voice" for headlines, aimed "toward fashion, editorial design, and magazine headlines", released 2026-10-30 | vendor | Vercel's announcement of its own face | Vercel, Introducing Geist Serif, 2026-10-30, https://vercel.com/blog/introducing-geist-serif | 04 D-22 | `sources/D/vercel-geist-serif.md` |
| Nothing OS 5.0 made Geist the system typeface | vendor | Nothing's design post about its own OS, 2026-08 | Nothing OS Evolution, 2026-08-25, https://nothing.community/d/61774-nothing-os-evolution | 04 D-46 | `sources/D/nothing-community-os5-design-evolution.md` |
| Kept and rejected designs used about the same number of families and sizes | practice | Medians 2 and 2 families, 8 and 9 sizes; 59 phone screens, one owner | One owner's design rounds, read 2026-12-28 | V01 f1 | `../research/2026-12-visual/01-kept-and-rejected-rounds.md` |
| Strong products ship Inter or a system font beside a strong picture | practice | Linear, Attio, Flighty and Things. 69 of 76 sites used another face, so this is allowed and not usual | Survey and test builds, 2026-12-28 | V02 f9 | `../research/2026-12-visual/02-range-of-looks.md` |

## Licence

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| OFL fonts may be used, copied, embedded, modified and redistributed, and bundled with any software, provided each copy carries the copyright notice and the licence; they may not be sold alone | spec | SIL Open Font License 1.1. A font with a Reserved Font Name may not keep that name in a modified version (condition 3); the licence does not treat subsetting separately from modification | SIL Open Font License, Version 1.1, 2007-02-26, https://openfontlicense.org/open-font-license-official-text/ | none (added by the integration pass; the type checker found the rule without a row) | The full licence text ships with the skill: `tests/fixtures/fonts/Silkscreen-OFL.txt` (lines 46-62) |
| ITF FFL: self-hosting allowed "for use on your own websites and applications"; no modification "including ... subsetting, format conversion"; no redistribution "through another ... repository ... publicly accessible servers"; not "available as a selectable font for third-party users" in any "SaaS platform, design tool, template editor" | spec | Licence text, fetched 2026-12-12 | ITF Free Font License, https://www.fontshare.com/licenses/itf-ffl | 05 E11 | `sources/E/fontshare-ffl.md` |
| Fontshare is ITF's free font service | vendor | Foundry's launch post | ITF, Introducing Fontshare (undated), https://www.indiantypefoundry.com/news/introducing-fontshare | 05 E10 | `sources/E/fontshare-itf.md` |

## Coverage

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Bagel Fat One misses all 18 Lithuanian letters; Fredoka, Silkscreen and Rampart One miss ą č ę ė į ų ū in both cases and have š ž; the other 42 of 46 Google families and all 16 Fontshare families have every letter | measured | Weight 400 (Fontshare requested at 400; Google's default subset), 46 Google and 16 Fontshare families, 2026-12-12, measured by the research agent with fontTools | Lithuanian glyph coverage check, own script | 05 E2 | `sources/E/measurement-lithuanian-coverage.md` |
| Š and Ž are in Windows-1252, so a spot check on "šž" passes fonts that fail ą ė į ų ū | spec | The Windows-1252 code page. The saved measurement does not state it; the note asserts it without a source. Confirmed by the checker on 2026-12-12 with Python's `cp1252` codec: š ž Š Ž encode (0x9A 0x9E 0x8A 0x8E); ą č ę ė į ų ū do not | Windows-1252 code page (as implemented by Python's `cp1252` codec) | 05 E2 (section 2.1) | none; reproducible with `python3 -c "print('šžŠŽ'.encode('cp1252'))"` |
| Soft-dotted i and j combined with a top mark need a `ccmp` substitution to drop the dot | spec | Google Fonts production guide | Google Fonts guide, Diacritics, https://googlefonts.github.io/gf-guide/diacritics | 05 E5 | `sources/E/gf-diacritics.md` |

## Pairing

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| "Do we really need a secondary typeface?"; four reasons: changing context, augmenting a brand's personality, adding weights, widths or styles, accounting for missing features such as international characters | vendor | Google Fonts Knowledge | Google Fonts Knowledge, Pairing typefaces, https://fonts.google.com/knowledge/choosing_type/pairing_typefaces | 05 E8 | `sources/E/gf-knowledge-pairing.md` |
| 29 of 1,961 Google Fonts families have an `opsz` axis, including Inter, DM Sans, Fraunces, Literata, Newsreader, Roboto Flex, Source Serif 4 | measured | Google Fonts metadata, fetched 2026-12-12 | Google Fonts metadata, https://fonts.google.com/metadata/fonts | 05 E1 | `sources/E/gf-metadata-extract.md` |
| `font-optical-sizing` defaults to `auto`; browsers match `opsz` to the CSS `px` size | vendor | Google Fonts Knowledge | Google Fonts Knowledge, Optical size axis, https://fonts.google.com/knowledge/glossary/optical_size_axis | 05 E6 | `sources/E/gf-optical-size.md` |

## Weight, tracking and line height

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Stripe's site: body text 22px at weight 300, headline 56px at 300 | practice | Third-party font-inspector measurement at 1440px, not published by Stripe | Font Inspector, "What font does Stripe use?", 2026-09, https://font-inspector.com/fonts-used-by/stripe | 04 D-19 | `sources/D/stripe-fontinspector-sohne.md` |
| Teenage Engineering's site uses its faces at weights 100 and 300 only | practice | Site CSS, fetched 2026-12-12 | teenage.engineering homepage CSS, fetched 2026-12-12, https://teenage.engineering/ | 04 D-45 | `sources/D/te-site-css-extract.md` |
| OpenAI: "Letter spacing must be 0, not negative" | vendor | OpenAI's frontend prompt | OpenAI, Frontend prompt, live, https://developers.openai.com/api/docs/guides/frontend-prompt | 01 openai-frontend-prompt; 01 section 6 item 6 | `sources/A/openai-frontend-prompt.md` |
| Google: "tighten display tracking (`-0.02em` to `-0.05em`)"; hero `clamp(3.5rem, 7.5vw, 8rem)` | vendor | Google's skill for web pages | gemini-frontend-design SKILL.md v1.0.0, 2026-11-10, https://github.com/google-gemini/demolab/blob/main/skills/gemini-frontend-design/SKILL.md | 02 GOO-skill | `sources/B/google-gemini-frontend-design-SKILL.md` |
| No lab cites evidence for its tracking value | vendor | The three labs' texts as read | Research note 01, section 6 item 6 | 01 section 6 item 6 | `01-ai-design-tools.md` |
| Tailwind `--tracking-tighter: -0.05em` | vendor | Tailwind v4 theme variables | Tailwind docs, Theme variables, living, https://tailwindcss.com/docs/theme | 06 W2 (the plan cited W1; the value is in W2's saved text) | `sources/F/tailwind-theme-docs.md` |

## Metrics

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| `text-box: trim-both cap alphabetic` trims above cap height and below the baseline so padding looks equal and type aligns with icons and boxes | spec | Chrome's explainer | Chrome for Developers, CSS text-box-trim, 2025-01-14, https://developer.chrome.com/blog/css-text-box-trim | 05 E14 | `sources/E/chrome-text-box-trim.md` |
| `text-box-trim` is Baseline 2026, newly available since August 2026 | spec | MDN compatibility status, fetched 2026-12-12 | MDN, text-box-trim, https://developer.mozilla.org/en-US/docs/Web/CSS/text-box-trim | 05 E15 | `sources/E/mdn-text-box-trim.md` |
| `font-size-adjust` is Baseline 2024, newly available since July 2024; it scales fallback fonts to the first-choice font's aspect value (x-height to font size) so "the text appears similar regardless of the font used" | spec | MDN compatibility status, fetched 2026-12-12 | MDN, font-size-adjust, https://developer.mozilla.org/en-US/docs/Web/CSS/font-size-adjust | 05 E16 | `sources/E/mdn-font-size-adjust.md` |

## Derived numbers

| Number | How it was derived |
| --- | --- |
| The 56px tracking line | 3.5rem, the smallest value in Google's hero size `clamp(3.5rem, 7.5vw, 8rem)`, at a 16px root. Below it v4's range (-0.03em to 0) applies; at and above it Google's tighter end (-0.05em) is allowed |
| The 3× zoom check before going below -0.03em | Chosen in planning as the guard for the tighter range; no source gives a zoom level |
| Body weight 400 up to about 18px | Chosen in planning to reconcile v4's "never lighter than 400 on screens" (Refactoring UI) with the 22px weight-300 body text measured on Stripe's site; no source gives the line. It sits below the one counter-example |
| Body 16 to 19px on reading pages | The span of the two sources: Atlassian's large body size (16px) to GOV.UK's body size (19px) |
| GOV.UK heading line-heights about 1.04 to 1.32 | Line height divided by font size: 50/48 = 1.04, 40/36 = 1.11, 30/24 = 1.25, 25/19 = 1.32 |
| Headings 1.0 to 1.3 | The measured headlines (Stripe 1.03, Granola 1 and 1.05) set the lower end; GOV.UK's smallest heading (1.32) sets the upper end, rounded to 1.3 |
| 42 of 46 Google families passed | 46 Google families listed in the measurement, minus the 4 with missing letters (Bagel Fat One, Rampart One, Silkscreen, Fredoka) |

## Left out

| Finding | Reason |
| --- | --- |
| "All 33 mainstream Google families" (note 05 wording) | The saved measurement lists 46 Google families and does not define "mainstream"; the file gives the counts the measurement supports |
| "Every failure was a display or novelty face" (removed in checking) | The measurement lists families without categories, so the label is the note's judgement, not measured |
| Font list of 2025 to 2026 Google Fonts additions (Mozilla Headline, Stack Sans, Redaction and others) | A list is not a recommendation; the rule points to the sorted list instead |
| Satoshi as Tailwind's example theme token | A possible origin of a reflex, not proven; tells.md owns reflex fonts |
| Serif as the "trust" signal spreading from AI companies (Monotype) | A tell, owned by tells.md |
| Material Symbols axes for matching icon weight to text | Owned by imagery.md, Icons |
| Inter Display reads as Linear; Geist reads as Vercel | The note marks it as inference with no measurement |
| "Body 16 to 17px under 70 characters a line" and titles at line-height 1.05 (Anthropic's guidance for pages Claude publishes; 01 anth-artifacts-design-guide) | Defaults resting on Anthropic's guidance alone would give every product Claude's look; the body range and heading line-height now come from Atlassian, GOV.UK and measured sites |
| Titles 32 to 52px (Anthropic) and `clamp(3.5rem, 7.5vw, 8rem)` (Google) as display sizes | Owned by expressive.md, Display size |
| Text under 13px | Owned by floor.md, Seeing and reading |

## Carried from v4

Rows whose source is a research note of the previous round, now in [../research/2026-11/](../research/2026-11/).

| Claim | Mark | Source in v4's notes | Saved copy |
| --- | --- | --- | --- |
| Measure 45 to 75 characters (66 ideal); cap at about 65 to 70ch | practice | 05-craft-authorities, source 14 (Bringhurst, through two digests) and the reconciled values | `../research/2026-11/05-craft-authorities.md` |
| Body line-height 1.4 to 1.6 | practice | 05-craft-authorities, reconciled values | as above |
| Tabular numerals for compared numbers | practice | 01-vercel (Web Interface Guidelines) | `../research/2026-11/01-vercel.md` |
| Name the first three faces that come to mind and set them aside | practice | v4 direction.md and tells.md (type reflex row) | `v4-snapshot/references/direction.md` |
| Choose the face from the subject, check it in the product's language, one family often enough, two clearly different in kind | practice | v4 craft.md; 05-craft-authorities (Butterick: the face is the most visible improvement) | `v4-snapshot/references/craft.md` |
| Body text no lighter than 400 on screens | practice | 05-craft-authorities, source 12 (Refactoring UI) | `../research/2026-11/05-craft-authorities.md` |
| Display tracking from -0.03em to 0 | practice | v4 tells.md; 03-community-skills (tracking usually -0.02 to -0.03em) | `../research/2026-11/03-community-skills.md` |
| All caps: +5 to 12% tracking | practice | 05-craft-authorities, source 13 (Butterick: "5–12% extra letterspacing with all caps") | `../research/2026-11/05-craft-authorities.md` |
| Line-height grows with line length and shrinks with size | practice | 05-craft-authorities, source 12 | as above |
| `text-wrap: balance` on headings, `pretty` on paragraphs | practice | 05-craft-authorities, reconciled values; 01-vercel | as above |
| Peers share one type role, size, weight and numeric style | practice | 01-vercel | `../research/2026-11/01-vercel.md` |
| Curly quotes, real ellipsis, non-breaking spaces between number and unit | practice | 01-vercel (Web Interface Guidelines) | as above |

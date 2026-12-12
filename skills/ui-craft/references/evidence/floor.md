# Evidence for floor.md

One row per sourced claim, in the order the claims appear in [../floor.md](../floor.md). "Note and key" names the
research note in [../research/2026-12/](../research/2026-12/) and the source's key in it. "Saved copy" is a path
relative to the research archive, which is not in the repository. Rules carried from the previous version are
listed under "Carried from v4" at the end, not in the sections. Check ids are defined in each script's header
comment.

## Running the checks

No sourced claim. What `--steps` and `--storage` do is stated in `check.mjs --help` and in the header comments of
`check.mjs` and `act.mjs`.

## The standard

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| WCAG 2.2 AA is the target; until the Commission cites EN 301 549 v4.1.1 in the Official Journal, the reference remains v3.2.1 (2021), based on WCAG 2.1 AA (the floor says "the EU's reference standard", not "the laws": the Tabstop row below found no Official Journal citation of any version under the EAA) | spec | EU | AccessibleEU, "European accessibility standard EN 301 549 has been updated", 2026-09-07, https://accessible-eu-centre.ec.europa.eu/content-corner/news/european-accessibility-standard-en-301-549-has-been-updated-2026-09-07_en | 07 AEU-EN | `sources/G/accessibleeu-en301549-v4.md` |
| The EAA applies to products placed on the market and to services provided to consumers after 28 June 2025; services include consumer banking and e-commerce | spec | EU law | Directive (EU) 2019/882, Art. 2, 2019, https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32019L0882 | 07 EU-DIR | `sources/G/eurlex-eaa-directive-2019-882.md` |
| ETSI published EN 301 549 V4.1.1 on 2026-09-02; clauses 9, 10 and 11 align with WCAG 2.2 | secondary, citing ETSI | EU standard | Tabstop, "EN 301 549 V4.1.1 is out", 2026-12-08, https://dev.to/tabstopkit/en-301-549-v411-is-out-what-changes-in-your-web-accessibility-audits-4el2 | 07 TAB-OJ | `sources/G/tabstop-en301549-oj-status.md` |
| As of 8 December 2026, no Official Journal decision citing any EN 301 549 version under the EAA was found | secondary | EU, checked by the source on 2026-12-08 | as above | 07 TAB-OJ | `sources/G/tabstop-en301549-oj-status.md` |
| WCAG 3 Working Draft dated 2026-09-10: "The contrast algorithm used in WCAG 3 is yet to be determined" | spec (draft) | W3C | W3C Accessibility Guidelines (WCAG) 3.0, Working Draft, 2026-09-10, https://www.w3.org/TR/wcag-3.0/ | 07 W3C-3WD | `sources/G/w3c-wcag3-tr-contrast.md` |
| Writing accessibility requirements (contrast ratios, touch target sizes) into generation prompts decreased compliance; 29.0% compliance overall across 21,880 assessments | measured | 54 designers, six AI design tools, static screens, not coding agents; peer-reviewed short paper, read through Exa's text copy | Aljedaani, Koumu, Guriță, "Generated Inaccessible", W4A '26, 2026-06-02, https://dl.acm.org/doi/full/10.1145/3800424.3800430 | 07 P-W4A26 | `sources/G/paper-generated-inaccessible-w4a2026.md` |
| Accessibility-oriented prompt: slightly higher violation rate (17.32%) than agnostic (15.93%), but better across important criteria | measured | ChatGPT and Claude, WCAG 2.1, 2025; the figures come from a search snippet; the abstract says the oriented prompt "reduce[s] violation rates in WCAG criteria" | Guriță, Vatavu, "When LLM-Generated Code Perpetuates UI Accessibility Barriers", W4A '25, 2025-10-15, https://dl.acm.org/doi/10.1145/3744257.3744266 | 07 P-W4A25 | `sources/G/exa-llm-a11y-papers-snippets.md`, `sources/G/paper-llm-code-a11y-barriers-w4a2025.md` |
| 95.9% of home pages had detected WCAG 2 failures (94.8% in 2025) | measured | 1,000,000 home pages, WAVE, February 2026 | WebAIM, "The WebAIM Million 2026", 2026-02, https://webaim.org/projects/million/ | 07 WEBAIM26 | `sources/G/webaim-million-2026.md` |
| Automated testing with axe found 57% of accessibility issues by volume | vendor | Deque's own tools; over 2,000 audits, over 13,000 pages, nearly 300,000 issues; 2021 | Deque, "Automated testing study identifies 57 percent of digital accessibility issues", 2021-03-10, https://www.deque.com/blog/automated-testing-study-identifies-57-percent-of-digital-accessibility-issues | 08 H31 | `sources/H/deque-57-percent.md` |
| Scanners cannot judge whether alt text is meaningful, keyboard operability and escape, reading and focus order after CSS repositioning, or whether ARIA is used correctly | practice | practitioner note quoting vendor docs, 2026 | Quietramp, "What automated accessibility scanners actually miss", 2026, https://quietramp.com/notes/what-automated-scanners-miss-manual-testing.html | 08 H32 | `sources/H/scanners-miss.md` |
| An output can score well on axe yet omit part of the expected pattern (labels, descriptions, error relationships, grouping, required-state encoding), and the reverse | measured | 58 form components, five LLMs, 26,100 outputs; read through Exa's text copy | Ma, Wobbrock, Gustafson et al., "Prompt and Circumstance" (PACE), ASSETS '26, 2026-10-24, https://dl.acm.org/doi/10.1145/3797867.3828975 | 07 P-PACE | `sources/G/paper-pace-forms-assets2026.md` |

## Seeing and reading

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| "For custom foreground and background colors, strive for a contrast ratio of 7:1, especially in small text"; minimum 4.5:1; under "sufficient color contrast in all appearances" | spec (platform) | Apple platforms; page fetched 2026-12-12 | Apple HIG, "Dark Mode", https://developer.apple.com/design/human-interface-guidelines/dark-mode | 05 E27 | `sources/E/apple-hig-dark-mode.md` |
| Nothing under 13px above the fold (Google, "never placing tiny `< 13px` text above the fold"); nothing below 13px (Anthropic's artifact guidance) | converged | two labs' own frontend guidance, 2026-11 and live 2026-12-12 | Google, gemini-frontend-design SKILL.md v1.0.0, 2026-11-10, https://github.com/google-gemini/demolab/blob/main/skills/gemini-frontend-design/SKILL.md; Anthropic, Claude artifacts design guidance (served by the artifacts tool), captured 2026-12-12 | 01 section 6 item 10; google-gemini-frontend-design, anth-artifacts-design-guide | `sources/A/google-gemini-frontend-design.md`, `sources/A/google-gemini-fd-critique-note.md`, `sources/A/anth-artifacts-design-guide.md` |

## Keyboard and assistive technology

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Home pages with ARIA present averaged 59.1 errors, without ARIA 42 | measured | 1,000,000 home pages, February 2026; correlation | WebAIM Million 2026, as above | 07 WEBAIM26 | `sources/G/webaim-million-2026.md` |
| The simplest way to meet the focus-appearance size is a solid 2 CSS px perimeter; an inset 2px indicator fails and "would need to be at least 3px thick" | spec | WCAG 2.2 SC 2.4.13 (AAA), used as the recipe that also passes 2.4.7 | W3C, "Understanding SC 2.4.13 Focus Appearance", live, https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance.html | 07 W3C-FA | `sources/G/w3c-understanding-focus-appearance.md` |
| 67% of sites explicitly removed default focus outlines in 2025, up 14% from 2024 | measured | HTTP Archive crawl, Lighthouse and axe; published 2026-01-15 | Web Almanac 2025, Accessibility, https://almanac.httparchive.org/en/2025/accessibility | 07 ALM25 | `sources/G/webalmanac-2025-accessibility.md` |
| 2.4.11 Focus Not Obscured (Minimum), AA: a focused component "is not entirely hidden due to author-created content"; W3C's example is a sticky footer banner | spec | WCAG 2.2 | W3C, "What's New in WCAG 2.2", live, https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/ | 07 W3C-22 | `sources/G/w3c-new-in-wcag22.md` |
| `scroll-padding-top` and `-bottom` equal to the sticky bars' heights; cookie banners and chat bubbles as obscurers | practice | the research note's default for meeting 2.4.11 | research note method M2 | 07 section 2.3 item 1, M2 | none |

## Pointer and touch

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| 2.5.8 Target Size (Minimum), AA: 24×24 CSS px, or a 24 CSS px diameter circle centred on each undersized target intersects no other target and no other undersized target's circle | spec | WCAG 2.2 | W3C, "What's New in WCAG 2.2", as above | 07 W3C-22 | `sources/G/w3c-new-in-wcag22.md` |
| Centre targets "as small as 7 millimeters, while corner target sizes must be about 12 millimeters" | measured | field observation of phone use, 2017 | Steven Hoober, "Design for fingers, touch, and people, part 1", UXmatters, 2017-03, https://www.uxmatters.com/mt/archives/2017/03/design-for-fingers-touch-and-people-part-1.php | 07 HOOBER | `sources/G/hoober-fingers-touch-people.md` |
| Auditors report swatches, filter chips, quantity steppers, icon buttons in table rows, pagination and carousel dots as too small | practice | auditors' lists seen in search results | not saved | 07 section 2.3 item 3 | none |
| 2.5.7 Dragging Movements, AA: a single-pointer alternative for any drag | spec | WCAG 2.2 | W3C, "What's New in WCAG 2.2", as above | 07 W3C-22 | `sources/G/w3c-new-in-wcag22.md` |

## Layout

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Ten MLLMs scored task-average F1 20.36% on text overflow and 31.21% on container overlap, "near random" | measured | 4,759 expert-annotated pages, Chinese-language UIs; abstract only | Xiang et al., "UI-Lens", CVPR 2026, https://openaccess.thecvf.com/content/CVPR2026/html/Xiang_UI-Lens_Assessing_General_MLLMs_Potential_to_Automate_UI_Display_Quality_CVPR_2026_paper.html | 08 H10 | `sources/H/ui-lens.md` |
| Good CLS is 0.1 or less, poor is above 0.25, measured at the 75th percentile of page loads | vendor | Google's web.dev docs, current | web.dev, "Cumulative Layout Shift (CLS)", https://web.dev/articles/cls | 08 H36 | `sources/H/web-dev-cls.md` |

## States

No new sourced rows; every rule in this section is carried from v4 (below).

## Forms

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| 53% of desktop and 55% of mobile inputs rely solely on placeholder text for their accessible name | measured | HTTP Archive crawl, 2025 | Web Almanac 2025, Accessibility, as above | 07 ALM25 | `sources/G/webalmanac-2025-accessibility.md` |
| 3.3.8: no cognitive function test to log in; named mechanisms are password-manager support and copy and paste; a split code field where paste fills one digit fails | spec | WCAG 2.2 SC 3.3.8, AA | W3C, "Understanding SC 3.3.8 Accessible Authentication (Minimum)", live, https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html | 07 W3C-AUTH | `sources/G/w3c-understanding-accessible-auth.md` |
| `autocomplete="username"`, `current-password`, `one-time-code` as the practical default | practice | the research note's default for 3.3.8; the source requires that password managers can fill the fields | as above | 07 section 2.3 item 7 | `sources/G/w3c-understanding-accessible-auth.md` |
| 3.3.7 Redundant Entry (A), with exceptions for essential re-entry, security and information no longer valid; 3.2.6 Consistent Help (A), help in the same relative order | spec | WCAG 2.2 | W3C, "What's New in WCAG 2.2", as above | 07 W3C-22 | `sources/G/w3c-new-in-wcag22.md` |

## Motion

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| A simple crossfade "doesn't introduce motion" and is "not known to cause adverse effects in those with motion sensitivity"; parallax and zooming are what to reduce | vendor | WebKit, 2025 | WebKit, "Two lines of cross-document view transitions code", 2025-05-21, https://webkit.org/blog/16967/two-lines-of-cross-document-view-transitions-code-you-can-use-on-every-website-today/ | 05 E44 | `sources/E/webkit-xdoc-vt.md` |
| `Emulation.setEmulatedMedia` emulates `prefers-reduced-motion: reduce`, `forced-colors: active`, `prefers-color-scheme: dark` and `prefers-contrast: more` in chrome-headless-shell; `matchMedia` reports each as active | measured | own test, 2026-12-12 | own test script and screenshots | 07 EMU-G | `sources/G/emulation-test-script.mjs`, `sources/G/emulation-test-page.html`, `sources/G/emulation-default.png`, `sources/G/emulation-forced.png` |
| INP target of 200 ms or less (citing web.dev); test on a mid-range Android over 4G | practice | one studio's motion guidance, 2026-12-02 | Cannyworx, "Scroll animation website examples: 10 award winners", 2026-12-02, https://www.cannyworx.com/blog/scroll-animation-websites | 05 E39 | `sources/E/cannyworx-scroll-winners.md` |

## System settings

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| In forced colours, `box-shadow` is forced to none, non-URL `background-image` to none, and colours to system colours based on native semantics, not ARIA roles (`role="button"` on a `div` does not get `ButtonText`) | spec (reference) | MDN, live | MDN, "forced-colors", https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/forced-colors | 07 MDN-FC | `sources/G/mdn-forced-colors.md` |
| A card separated only by tint and shadow, with a `box-shadow` button edge, lost both boundaries under forced-colours emulation | measured | own test in chrome-headless-shell, 2026-12-12 | own test | 07 EMU-G | `sources/G/emulation-default.png`, `sources/G/emulation-forced.png` |
| A transparent outline becomes visible in forced colours; `currentColor` in SVG; `forced-color-adjust: none` disables system overrides | vendor | Microsoft Edge, 2020 | Microsoft Edge blog, "Styling for Windows high contrast with new standards for forced colors", 2020-09-17, https://blogs.windows.com/msedgedev/2020/09/17/styling-for-windows-high-contrast-with-new-standards-for-forced-colors/ | 07 EDGE-FC | `sources/G/msedge-forced-colors.md` |
| Reserve `forced-color-adjust: none` for swatches and charts whose colour is the data | practice | the research note's default, from MDN and Edge | research note method M1 | 07 M1 | none |

## Truth

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| A fact not supplied: a visibly labelled slot when the screen cannot work without it, left out and listed as open when it can; demo data only when the brief asks for a demo, labelled as such | practice | The skill owner's rule from the final review, 2026-12-12, settling three treatments in the skill's own text (v4 SKILL.md step 1: "leave out and list as open"; version 5's plan for this file: "otherwise a labelled slot"; both: demo data labelled). No external measurement | Owner rule given with the final review; v4 `SKILL.md`; build plan, floor.md section | none | `v4-snapshot/SKILL.md`; `PLAN.md` |
| A business that puts testimonials on its own website "is disseminating them and is not merely 'hosting' them. If those testimonials are fake or false, the business could be liable"; rule in force 2024-10-21; courts may impose civil penalties "for knowing violations"; covers fake social-media indicators | spec (regulator) | US | FTC, "The Consumer Reviews and Testimonials Rule: Questions and Answers", https://www.ftc.gov/business-guidance/resources/consumer-reviews-testimonials-rule-questions-answers | 07 FTC-QA | `sources/G/ftc-consumer-review-rule-qa.md` |
| Civil penalties of up to $53,088 per violation | secondary, citing the FTC | US; figure as reported 2025-12-24 | Crowell & Moring, "Keeping it Real: FTC Targets Fake Reviews in First Consumer Review Rule", 2025-12-24, https://www.crowell.com/en/insights/client-alerts/keeping-it-real-ftc-targets-fake-reviews-in-first-consumer-review-rule | 07 CROW-FTC | `sources/G/crowell-ftc-warning-letters.md` |
| Kimi and Gemini Neon invented navigation items with Google's frontend skill loaded | measured | five models, one run each with and one without the skill, one docs page, 2026-11-28 | sulat, "Google's frontend skill redesigns Google's own docs page", 2026-11-28, https://news.sulat.com/2026/11/28/gemini-frontend-skill-test/ | 01 sulat-gemini-skill-test | `sources/A/sulat-gemini-skill-test.md` |
| Quantity-selector UI on a landing page that cannot take orders: UI UX Pro Max 0/3, no skill 2/3, frontend-design 2/3, Hallmark 2/3, taste-skill 3/3, Impeccable 3/3 | measured | six setups, three runs each, one landing page, one judge (the author), 2026-11-02 | trellis-grow, "UI skills compared under the same conditions" (Japanese), 2026-11-02, https://trellis-grow.com/tech/2026/11/ui-skill-same-prompt-comparison/ | 02 CMP-tre | `sources/B/cmp-trellis.md` |

## Derived numbers

| Number | How it was derived |
| --- | --- |
| 6.06 CSS px per mm on a phone | An iPhone with a 393-point-wide, 6.1-inch display: 393 px over about 64.9 mm of screen width (07 section 2.9 item 3) |
| 44px is about 7 mm | 44 / 6.06 = 7.3 mm, Hoober's centre minimum |
| Corner targets about 73px | 12 mm × 6.06 = 72.7 px. The plan wrote 64 to 72px for edges and corners; the saved text gives about 12 mm for corners only, so the file states corners at about 73px |
| Large text 24px, or 18.66px bold | WCAG's 18pt and 14pt bold at 4/3 CSS px per pt |
| Layout shift measured over the first three seconds | The check's window: ReLook's captures at load, +1 s and +2 s catch late shifts (08 H14, method); a single local load cannot reproduce the 75th-percentile field measure |
| Check thresholds (`text-overlap` 2px, `control-overlap` 4px, sweep step 20, `parallax-reduced` 8px, `text-under-13` 10%) | Chosen in the build plan and tuned on the fixtures; the final values live in the scripts' header comments |
| 12 of 18 builds | Sum of the trellis-grow table: 0 + 2 + 2 + 2 + 3 + 3 |

## Left out

| Finding | Reason |
| --- | --- |
| EAA microenterprise exemption (under 10 staff and at most EUR 2 million) (07 EU-DIR) | Legal scoping; not a build rule |
| EAA enforcement in year one: no fines published by 2026-10-19; German, French, Dutch and Swedish cases (07 CL-EAA, ALY-EAA) | Context, not a rule; dates quickly |
| ADA Title II deadlines 2027-04-26 and 2028-04-26 (07 PROM-ADA) | US public sector only; standard unchanged at 2.1 AA |
| WCAG 3 draft route "default focus indicator used" (07 W3C-3WD) | Draft, status developing |
| EU Digital Fairness Act proposal, 2026-11-11 (07 DFA) | A proposal, not law |
| NN/g's 1 cm minimum touch target (07 NNG-TOUCH) | Hoober's measured figures carry the rule |
| Hoober's 11 mm figure for top and bottom edges (07 section 2.9, M3) | The saved text gives 7 mm for the centre and about 12 mm for corners; the edge figure comes from a chart not in the saved copy |
| 18.1% of pages with more than one `h1`; 22% of ARIA menus broken (07 WEBAIM26) | Supporting figures; the ARIA averages carry the point |
| Accessibility overlays do not make a site conform (07 ALM25) | Not something an agent builds |
| A 2026 study reporting lower inaccessibility for naive GPT-4o code than human code (07 P-SNIP) | Snippet only; comparison base unread |
| Generic button labels are 27% of semantic issues in generated UIs (07 P-SNIP) | Belongs to language.md |
| Reviews: purchase likelihood peaks at 4.0 to 4.7 stars (07 SPIEGEL) | Belongs to expressive.md, Proof |
| Contrast after email clients' dark-mode inversion (07 COUR-DM) | Belongs to email.md |
| v4: motion can be interrupted; nothing makes the user wait for an animation | Home is motion.md |
| v4: hover effects only inside `@media (hover: hover)` | Home is layout.md; floor.md points to it |
| v4: body text 16px on phones; lines of 45 to 75 characters (`measure`) | Home is type.md, Defaults; floor.md points to it |
| v4: values come from a system (one type, spacing, radius and shadow scale) | Home is layout.md and systems.md |
| v4: dark mode designed, not inverted | Home is colour.md, Dark themes |
| `contrast-color()` returns only black or white; on `#2277d3` it picks black, which MDN calls not readable for small text (05 E22) | Home is colour.md, Wide gamut and runtime colour; floor.md points to it |
| v4: destructive actions named and confirmed; error wording; few fields in one column | Home is forms.md |

## Carried from v4

| Claim | Mark | v4 source |
| --- | --- | --- |
| Text 4.5:1, large text 3:1, non-text and state indicators 3:1, in every theme | spec | WCAG 2.2, 1.4.3 and 1.4.11; v4 note 05-craft-authorities, source 21 |
| APCA as a second opinion for thin or light text and dark themes, not a standard | spec | v4 note 05-craft-authorities, sources 19 and 20 |
| No text under 12px | practice | v4 floor.md; v4 report-2026-11, section on the floor |
| Meaning never carried by colour alone | spec | WCAG 2.2, 1.4.1; v4 note 05-craft-authorities, source 21 |
| `lang` set; zoom not disabled; `alt` on images; real text | spec | WCAG 2.2, 3.1.1, 1.4.4, 1.1.1, 1.4.5; v4 note 05-craft-authorities, source 21 |
| A face that contains a glyph can still draw it badly | practice | v4 floor.md |
| Keyboard operation; native elements first; a `role` is a promise | spec | WAI-ARIA Authoring Practices, v4 note 05-craft-authorities, source 22 |
| Dialogs move focus in, trap it and return it; composite widgets follow the APG pattern | spec | v4 note 05-craft-authorities, source 22 |
| Names on icon-only controls; one `h1`; heading levels do not skip; polite announcements | spec | WCAG 2.2, 4.1.2, 1.3.1, 4.1.3; v4 floor.md |
| If it looks clickable, it is clickable; the whole control is the target | practice | Vercel Web Interface Guidelines, v4 note 01-vercel, source 1 |
| No horizontal scroll from 320px; 200% zoom; text spacing (line height 1.5, letter spacing 0.12em) | spec | WCAG 2.2, 1.4.10, 1.4.4, 1.4.12; v4 note 05-craft-authorities, source 21 |
| No unintended scroll containers; headless screenshots hide scroll bars | practice | Vercel Web Interface Guidelines, v4 note 01-vercel |
| Images load and carry dimensions | practice | v4 report-2026-11, floor section |
| Short, average and very long content; zero, one and hundreds of items | practice | Vercel Web Interface Guidelines ("resilient to user-generated content"), v4 note 01-vercel |
| Main action in the first phone screen (390×844) on an expressive page | practice | v4 lessons.md and CHANGELOG (version 3 trial lost four of five on this) |
| States each thing can reach; empty, loading, error, sparse and dense; no dead ends | practice | Vercel Web Interface Guidelines, v4 note 01-vercel |
| Feedback within about 400ms | practice | Doherty threshold, Laws of UX, v4 note 05-craft-authorities, source 10 |
| An indicator, once shown, stays 300 to 500ms | practice | v4 floor.md; no source found in the v4 notes |
| No console errors on load | practice | v4 floor.md |
| Visible label, never placeholder-only; search-field exception | spec | WCAG 2.2, 3.3.2; v4 report-2026-11, floor section |
| Correct `type`, `inputmode`, `autocomplete`; 16px inputs on phones; submit not disabled; errors next to the field, focus to the first | practice | Vercel Web Interface Guidelines, v4 note 01-vercel; v4 note 05-craft-authorities, source 11 |
| Nothing moves by itself for more than five seconds without a pause | spec | WCAG 2.2, 2.2.2; v4 note 05-craft-authorities, source 21 |
| Animate `transform` and `opacity`; never `transition: all` | practice | Vercel Web Interface Guidelines, v4 note 01-vercel |
| Content visible if an entrance animation fails | practice | v4 floor.md and lessons.md |
| No invented metrics, testimonials, logos, prices, counts or capabilities; demo content labelled; no placeholder text | practice | v4 floor.md; v4 note 02-model-labs ("No placeholders") |

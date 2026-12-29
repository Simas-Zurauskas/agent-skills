# Evidence for layout.md

One row per sourced claim, in the order the claims appear in [../layout.md](../layout.md). "Note and key" names
the research note in [../research/2026-12/](../research/2026-12/) and the source key inside it. "Saved copy" is a
path relative to the research archive, which is not in this repository. Rows marked practice and carried from
the skill's earlier version are listed under "Carried from v4" with the key in that round's notes.
Rows keyed V01 to V07 point to notes in `references/research/2026-12-visual/`.

## Defaults

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| "The layout follows a **Fluid Grid** model for mobile devices and a **Fixed-Max-Width Grid** for desktop (max 1200px)" | spec | Spec example of a Layout section, not a recommended value | Google Labs, DESIGN.md Format spec, 0.5.0, 2026-12-09, https://github.com/google-labs-code/design.md/blob/main/docs/spec.md | 06 G7 | `sources/F/google-designmd-spec.md` |
| Granola's site: "content is capped at 1280px", 40px page margin beside full-width sections | practice | Third-party measurement of the site's CSS (Sitepeel), not published by Granola | Sitepeel, "Granola Design System: Fonts, Colors & DESIGN.md", 2026-10-21, https://sitepeel.dev/design-md/granola.ai/ | 04 D-62 (site measurements) | `sources/D/granola-sitepeel-design.md` |

The other defaults restate rules sourced in the sections below.

## Hierarchy

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| "Design a focused primary screen, not a feature inventory": the hero use case, one clear primary action, one or two supporting actions or areas; "Let the rest of the product exist off-screen" | converged | OpenAI's product-design plugin (image mock-ups) | OpenAI product-design plugin, ideate SKILL.md, live 2026-12-12, https://github.com/openai/plugins/tree/main/plugins/product-design/skills/ideate | 01 openai-pd-ideate | `sources/A/openai-pd-ideate.md` |
| At most one primary CTA button per section | converged | Google's skill for web pages built by coding agents | gemini-frontend-design SKILL.md v1.0.0, 2026-11-10, https://github.com/google-gemini/demolab/blob/main/skills/gemini-frontend-design/SKILL.md | 01 google-gemini-frontend-design | `sources/A/google-gemini-frontend-design.md` |

| "The hero isn't outlined to point at it. An accent ring with a soft halo around the card the story is about reads as a focus state nobody gave it… Lift it the way the product would: its own surface, the raised shadow, a label in the accent. A ring is for a field that really has focus" | practice | One designer's agent skill, tuned for marketing demos; "the hero" there is the card a demo is about. Applied here to any promoted card, such as a pricing plan | Benji Taylor, Stageshow skill, references/craft.md, 2026-10-31, https://github.com/benjitaylor/skills/tree/main/stageshow | 04 D-52 | `sources/D/family-benji-stageshow-references-craft.md` |

The first two rows are two employers saying the same thing, hence converged. The other hierarchy rules are
carried from v4. A "Most popular" pill with a scaled card and a ring was weighed as a row for tells.md and left
out: the saved sources cover the ring (the row above) and name the badge once (one practitioner's prompt guide,
`sources/B/thanor-gpt6-astra.md`), nothing covers the scaled card, and note 07 found no measured evidence on
"most popular" badges.

## Spacing and scale

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Tailwind v4's default text scale is 12, 14, 16, 18, 20, 24, 30, 36, 48, 60px (`--text-xs` to `--text-6xl`); its spacing unit is 0.25rem | vendor | Tailwind v4 default `theme.css` | Tailwind v4 default theme.css, fetched 2026-12-12, https://raw.githubusercontent.com/tailwindlabs/tailwindcss/main/packages/tailwindcss/theme.css | 05 E19 | `sources/E/tailwind-v4-theme-extract.md` |
| The spacing example 4 to 96 is that unit times 1, 2, 3, 4, 6, 8, 12, 16, 24 | derived | See "Derived numbers" | as above | 05 E19 | as above |
| The Tailwind steps are acceptable on working surfaces but are not a decision; derive the scale from the face and surface on expressive pages | practice | The research note's proposal, adopted in planning | Research note 05, section 6 item 1 | 05 section 6 item 1 | `05-visual-foundations.md` |

## Separation

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Priority order: spacing and grouping, then dividers or row separators, then a subtle tint, then borders, with shadows last; "Do not put cards inside cards" | vendor | OpenAI's product-design plugin | OpenAI product-design plugin, ideate SKILL.md, live 2026-12-12, https://github.com/openai/plugins/tree/main/plugins/product-design/skills/ideate | 01 openai-pd-ideate | `sources/A/openai-pd-ideate.md` |

## Alignment

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| "No near-tangents. Edges 1 to 3px apart read as an accident: line them up exactly, or part them by at least the gutter and never under 8px" | practice | One practitioner's agent skill (Stageshow) | Benji Taylor, Stageshow skill, references/craft.md, 2026-10-31, https://github.com/benjitaylor/skills/tree/main/stageshow | 04 D-52 | `sources/D/family-benji-stageshow-references-craft.md` |

## Radius

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| "the outer radius equals the inner radius plus that padding" | practice | One practitioner's agent skill | Benji Taylor, Stageshow skill, references/craft.md, 2026-10-31, https://github.com/benjitaylor/skills/tree/main/stageshow | 04 D-52 | `sources/D/family-benji-stageshow-references-craft.md` |

## Depth and edges

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Shadows combine sharp directional shadows (key) that define edges with soft diffused shadows (ambient) that imply distance | vendor | Microsoft Fluent 2 | Fluent 2, Elevation, living, fetched 2026-12-12, https://fluent2.microsoft.design/elevation | 06 M4 (the plan cited M6; the text is in M4) | `sources/F/fluent2-elevation.md` |

## Between the breakpoints

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| "Screenshots at 375, 768 and 1440 miss the bug that only shows at 912px"; the tool sweeps every width from 1920 to 320px | vendor | An open-source tool's own page | starchy: find the layout bugs between your breakpoints, 2026, https://starchy.dev/ | 08 H34 | `sources/H/starchy-layout.md` |
| Subgrid is Baseline widely available | spec | MDN compatibility status, fetched 2026-12-12 | MDN, Subgrid, https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout/Subgrid | 05 E31 | `sources/E/mdn-subgrid.md` |
| `display: grid-lanes` introduced in Safari Technology Preview 234; stable shipping status in 2026-12 not confirmed by a primary source | vendor | WebKit's announcement; status as of 2026-12-12 | WebKit, Introducing CSS Grid Lanes, 2025-12-19, https://webkit.org/blog/17660/introducing-css-grid-lanes | 05 E30 | `sources/E/webkit-grid-lanes.md` |
| Hover behind `@media (hover: hover)`; fixes heights with `dvh` | practice | One practitioner's agent skill (`/mobile-native`) | Emil Kowalski, aiforui.dev skills, 2026-09 to 2026-12-08, https://aiforui.dev/polish | 04 D-86 | `sources/D/emil-aiforui-skill-mobile-native.md` |

## The details most builds skip

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| "Brand that scrollbar. Polish that :active state ... Animate the transition between two open tooltips. Manually measure text and avoid line wrapping widows. Design favicons that reflect app state ... Design a whole new stylesheet for printing." | practice | One practitioner's interview | Paco Coursey, ui.land interview, 2020 to 2023, https://ui.land/interviews/paco-coursey | 04 D-87 | `sources/D/paco-uiland-interview.md` |
| Disable transitions on theme toggle: add `* { transition: none !important }`, change the theme, force a repaint with `getComputedStyle`, remove the stylesheet | practice | One practitioner's post | Paco Coursey, "Disable transitions on theme toggle", 2020-03-19, https://paco.me/writing/disable-theme-transitions | 04 D-87 | `sources/D/paco-disable-theme-transitions.md` |

## Derived numbers

| Number | How it was derived |
| --- | --- |
| Spacing 4, 8, 12, 16, 24, 32, 48, 64, 96 is "Tailwind's 0.25rem unit times 1, 2, 3, 4, 6, 8, 12, 16, 24" | 0.25rem is 4px at the default root size; each step divided by 4 gives the multiplier. Those multipliers are Tailwind's `p-1` to `p-24` spacing utilities |
| Sweep range 320 to 1440px | Chosen in planning for `check.mjs` (the phone floor to the widest design width); the source tool sweeps 1920 to 320px |

## Left out

| Finding | Reason |
| --- | --- |
| "Bands run full width, content up to 1240px" (Anthropic's guidance for pages Claude publishes; 01 anth-artifacts-design-guide) | No independent source gives 1240px; a default resting on Anthropic's guidance alone would give every product Claude's look, so the cap is left to the direction |
| Do not wrap the interface in one centred "app card"; a list is one grouped surface (OpenAI ideate) | Not in the plan's rules for this file; the card-in-card rule carries the point |
| Stageshow's "Words keep a 12px inset", row padding 12px (8px dense), UI text 11 to 15px | Values tuned for one kit's demos; the small-text rule is owned by floor.md |
| A form 480 to 640px wide on any monitor (v4 text) | No source found in v4's research notes; forms.md owns form layout |
| Style the accent colour of native form controls (v4 text) | No source found in v4's research notes |
| Fluent 2 radius values (4px default, 2px small, 8 and 12px large) | Host platform values; platforms.md owns them |
| Tailwind's default radius scale and shadows as fingerprints | Owned by systems.md and tells.md |
| `backdrop-filter` breaks `border-radius` and animates badly in Chrome (Paco) | Dated 2020 to 2023 and not rechecked in 2026 |
| 0.5rem radius on 33.7% of Lovable apps against 10.2% of YC sites (01 designpixil-832-sites) | One home for convergence figures: tells.md, Containers and chrome, whose evidence file holds the row; Radius points there |
| Depth on dark themes from a lighter surface, not a shadow (04 D-52; 05 E27) | One home: colour.md, Dark themes, whose evidence file holds both rows; Depth and edges points there |

## Carried from v4

Rows whose source is a research note of the previous round, now in [../research/2026-11/](../research/2026-11/).
Saved copies are those notes.

| Claim | Mark | Source in v4's notes | Saved copy |
| --- | --- | --- | --- |
| Decide the order of attention first; one primary action per view; de-emphasise siblings; weight and colour before size, 2 to 3 text colours and 2 weights | practice | 05-craft-authorities, source 12 (Refactoring UI, through a digest) | `../research/2026-11/05-craft-authorities.md` |
| Greyscale first, colour last | practice | 05-craft-authorities, source 12 | as above |
| Squint test; "If every block has equal weight, redesign before coding" | practice | 01-vercel (design.md skill) | `../research/2026-11/01-vercel.md` |
| Content priority matches visual prominence | practice | 05-craft-authorities, checklist item 19 | `../research/2026-11/05-craft-authorities.md` |
| A displayed value needs no label when it explains itself; form inputs keep labels | practice | 05-craft-authorities, source 12 | as above |
| Reduce borders: use space, shade or shadow; borders used to repair weak hierarchy are a reflex | practice | 05-craft-authorities, source 12; 01-vercel (reflex list) | as above; `../research/2026-11/01-vercel.md` |
| Space groups before boxes; one spacing scale; "If you're ever nudging by 1px, you're missing a system" | practice | 05-craft-authorities, source 12 | `../research/2026-11/05-craft-authorities.md` |
| Each gap has one owner; do not repair a transition with a one-off margin | practice | 01-vercel (design.md skill) | `../research/2026-11/01-vercel.md` |
| Start with too much white space, then remove | practice | 05-craft-authorities, checklist item 7 | `../research/2026-11/05-craft-authorities.md` |
| Identical section silhouettes across unrelated sections are a reflex | practice | 01-vercel (reflex list); 03-community-skills | `../research/2026-11/01-vercel.md` |
| Cards only when the container is itself the interactive object | practice | 03-community-skills, synthesis line on cards | `../research/2026-11/03-community-skills.md` |
| Deliberate alignment; optical alignment by about 1px | practice | 01-vercel (Web Interface Guidelines) | `../research/2026-11/01-vercel.md` |
| Nested radii concentric, child no larger than parent | practice | 01-vercel (Web Interface Guidelines) | as above |
| One light direction; layered shadows; offset and blur up, opacity down as elevation rises; colour-matched shadows | practice | 05-craft-authorities, source 27 (Josh Comeau) | `../research/2026-11/05-craft-authorities.md` |
| One shadow scale | practice | 05-craft-authorities, checklist item 15 | as above |
| Semi-transparent borders read crisper; draw each border once | practice | 01-vercel (Web Interface Guidelines) | `../research/2026-11/01-vercel.md` |
| Verify phone, laptop and ultra-wide; cap the container | practice | 01-vercel (Web Interface Guidelines) | as above |
| Style the browser surfaces you did not draw: selection, caret, scrollbars, focus ring, underline offset; "the cheapest signal that a page was built rather than assembled" | practice | 03-community-skills (Impeccable) | `../research/2026-11/03-community-skills.md` |
| Match browser UI to the background (`theme-color`) | practice | 01-vercel (Web Interface Guidelines) | `../research/2026-11/01-vercel.md` |

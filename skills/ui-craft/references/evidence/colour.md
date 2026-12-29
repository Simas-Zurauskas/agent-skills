# Evidence for colour.md

One row per sourced claim in [../colour.md](../colour.md), in the order the claims appear. "Saved copy" is a path
relative to the research archive, which is not part of this repository. Rules carried from the skill's previous
version are listed under "Carried from v4" at the end, not in the section tables.
Rows keyed V01 to V07 point to notes in `references/research/2026-12-visual/`.

## Defaults

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Accent colour on a few primary actions or status, not broadly on controls; colour on the background of one prominent button, not of several controls | spec | Apple platforms, a platform's own documentation | Apple HIG, Branding (updated 2026-09-09), https://developer.apple.com/design/human-interface-guidelines/branding; Apple HIG, Color, read 2026-12-12, https://developer.apple.com/design/human-interface-guidelines/color | 06 A3, A5 | `sources/F/apple-hig-branding.md`; `sources/F/apple-hig-color.md` |
| "Avoid overusing brand colors or using them on large surfaces"; shared (semantic) colours: "Don't use them for decoration" | spec | Microsoft Fluent 2, the platform's own documentation | Fluent 2, Color, living page, https://fluent2.microsoft.design/color | 06 M1 | `sources/F/fluent2-color.md` |
| Brand "with a light touch"; rejected: primary buttons "a completely different color than Polaris", red for anything but errors or destructive actions | spec | Shopify admin apps, the platform's own documentation | Shopify, App design: visual design, https://shopify.dev/docs/apps/design/visual-design; Built for Shopify requirements, https://shopify.dev/docs/apps/launch/built-for-shopify/requirements; both living | 06 S1, S2 | `sources/F/shopify-visual-design.md`; `sources/F/shopify-bfs-requirements.md` |
| "Don't use the Carbon for AI styling as decoration" | spec | IBM Carbon, AI features, the platform's own documentation | Carbon for AI, living, https://www.carbondesignsystem.com/building-blocks/foundations/carbon-for-ai | 06 C4 | `sources/F/carbon-for-ai.md` |
| Brand accent on primary buttons; partners "should not redefine system colors" | spec | ChatGPT apps, the platform's own documentation | OpenAI Apps SDK UI guidelines, 2026, https://developers.openai.com/apps-sdk/concepts/ui-guidelines | 06 O1 | `sources/F/openai-apps-sdk-design-guidelines.md` |
| Across the five: accent on a few primary actions, never on large surfaces; semantic colours only for meaning | converged | Five platform owners with different employers; the convergence is the research note's reading of the rows above | As the five rows above | 06 A3, A5, M1, S1, S2, C4, O1 | as above |

## Strategy

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| "Pick a color strategy before picking colors: Restrained (neutrals tinted from the world plus one accent; common on screens people operate or read…), Committed (one saturated color carries 30-60% of the surface), Full palette (3-4 named roles), or Drenched (the surface IS the color)"; "Persuade and Experience surfaces have permission for the bolder strategies; take them when the brief allows" | practice | One community design skill's own rule; no published test. Its Persuade and Experience surfaces are this skill's mid and high | Impeccable, `reference/new-work.md`, section 4, fetched 2026-12, https://github.com/pbakaus/impeccable | 02 IMP | `sources/B/impeccable/skill_reference_new-work.md` |
| A new project defines tokens for "page background, subtle secondary surface, primary text, muted text (meeting WCAG AA `4.5:1` contrast), and one deliberate accent" | vendor | Google's frontend skill for coding agents, v1.0.0; one model maker | Google, gemini-frontend-design SKILL.md, 2026-11-10, https://github.com/google-gemini/demolab/blob/main/skills/gemini-frontend-design/SKILL.md | 01 google-gemini-frontend-design | `sources/A/google-gemini-frontend-design.md` |
| Colour: "one dominant, one support, one sharp accent", in flat fields to the screen's edges | vendor | Anthropic's guidance for HTML pages Claude publishes as artifacts; one model maker, one surface. Cited as that maker's formula, not as this skill's default | Anthropic, Claude artifacts page guidance, Design topic, served by the claude-artifacts server, captured 2026-12-12, no public URL | 01 anth-artifacts-design-guide | `sources/A/anth-artifacts-design-guide.md` |
| On 57 of 72 strong first screens 5% or less of the pixels were strongly coloured; a brand ground at 75% was an exception | practice | Highest and lowest RGB channel more than 90 apart, captures at 1440 by 900; some first frames were still animating. The other two named exceptions were 37% and 19% | Survey and test builds, 2026-12-28 | V02 f4 | `../research/2026-12-visual/02-range-of-looks.md` |

"Light or dark from the scene" is carried from v4; see the end of this file. The Defaults line on palette shape
is a pointer to this section.

## From the subject

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| `quantize` turns an image into N colours (Celebi, which runs Wu then WSMeans); `score` ranks colours for suitability for theming | vendor | Google's library README | material-color-utilities README, current, https://github.com/material-foundation/material-color-utilities | 05 E29 | `sources/E/mcu-readme.md` |
| Photographing the subject's real material and running the library on it as a palette method | practice | The research note's method B, built on the library above | Research note 05, section 3, method B | 05 E29 | `sources/E/mcu-readme.md` |
| Ground, sheet, quiet text and shadow colour from the main picture's own pixels; surfaces within ΔE 1.5 to 5; button the lightest or darkest colour | practice | Measured on three kept designs; rejected designs were not measured | One owner's design rounds, read 2026-12-28 | V01 f5 | `../research/2026-12-visual/01-kept-and-rejected-rounds.md` |

## Ramps

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Harmonizer generates palettes "with consistent chroma and contrast across all levels and hues"; "you can change colors of the same level and be sure the text contrast remains exactly the same"; OKLCH; APCA by default or WCAG; P3 or sRGB | practice | One consultancy's open tool | evilmartians/harmonizer README, current, https://github.com/evilmartians/harmonizer | 05 E21 | `sources/E/harmonizer.md` |
| apcach calculates "the most saturated color possible within a given contrast requirement" | practice | Same consultancy's article on its tools | Evil Martians, "Exploring the OKLCH ecosystem and its tools", 2025-05-28, https://evilmartians.com/chronicles/exploring-the-oklch-ecosystem-and-its-tools | 05 E20 | `sources/E/evilmartians-oklch-tools.md` |
| Tailwind v4 "upgraded the entire default color palette from `rgb` to `oklch`" | vendor | Tailwind's own announcement | Tailwind CSS v4.0, 2025-01, https://tailwindcss.com/blog/tailwindcss-v4 | 05 E18 | `sources/E/tailwind-v4.md` |
| Any two colours "at least five levels apart" have sufficient contrast for small text, "at least four levels apart for icons and large text" | vendor | Stripe's own colour system, built in CIELAB, 2019 | Stripe, "Designing accessible color systems", 2019-10-15, https://stripe.com/blog/accessible-color-systems | 04 D-16 | `sources/D/stripe-accessible-color-systems.md` |
| "None of the default text colors we were using for small text (except for black) met the contrast threshold" | vendor | Stripe's audit of its own products, 2019 | Same | 04 D-16 | `sources/D/stripe-accessible-color-systems.md` |

## Roles

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Twelve steps with jobs: 1 app background, 2 subtle background, 3 UI element background, 4 hover, 5 active or selected, 6 subtle borders, 7 element borders and focus rings, 8 hovered borders, 9 solid backgrounds, 10 hovered solid, 11 low-contrast text, 12 high-contrast text | vendor | Radix Colors docs | Radix Colors, "Understanding the scale", current, https://www.radix-ui.com/colors/docs/palette-composition/understanding-the-scale | 05 E26 | `sources/E/radix-colors-scale.md` |
| "Instead of having to define 98 specific variables for each theme, we defined three: base color, accent color, and contrast"; the contrast variable automatically includes "super high-contrast themes" | practice | Linear about its own product, 2024 | Linear, "How we redesigned the Linear UI (part II)", 2024-03-28, https://linear.app/now/how-we-redesigned-the-linear-ui | 05 E25; 04 D-11 | `sources/E/linear-redesign.md`; `sources/D/linear-redesign-part2.md` |
| `--primary` darkened in light mode "to meet WCAG AA for normal text"; `--primary-solid` the "deeper fill for primary buttons"; `--primary-bright` for "focus rings, selected controls, and other interactive chrome"; `brand-default` "for explicitly branded surfaces" | vendor | Supabase's design system | Supabase, color usage, 2026, https://github.com/supabase/supabase/blob/master/apps/design-system/content/docs/color-usage.mdx; Supabase Design System docs and theming, living, https://supabase.com/design-system/docs | 06 P4, P5, P7 | `sources/F/supabase-color-usage.md`; `sources/F/supabase-design-system.md`; `sources/F/supabase-ds-theming.md` |
| "Five inks and one accent to start" | practice | One designer's agent skill, tuned for marketing demos | Benji Taylor, Stageshow skill, references/craft.md, 2026-10-31, https://github.com/benjitaylor/skills/tree/main/stageshow | 04 D-52 | `sources/D/family-benji-stageshow-references-craft.md` |
| "A filled button keeps its color under the pointer: one step of its own color, never a gray swap" | practice | Same skill | Same | 04 D-52 | `sources/D/family-benji-stageshow-references-craft.md` |

## Neutrals

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Tailwind v4 greys: slate chroma 0.003 (50) to 0.046 (500); gray 0.002 to 0.034; zinc 0 to 0.016; stone 0.001 to 0.013; neutral 0 | vendor | Tailwind's default theme file, fetched 2026-12-12 | Tailwind v4 `theme.css`, https://raw.githubusercontent.com/tailwindlabs/tailwindcss/main/packages/tailwindcss/theme.css | 05 E19 | `sources/E/tailwind-v4-theme-extract.md` |
| Neutral chroma about 0.005 to 0.02 at the light end, up to about 0.03 to 0.045 in the mid-tones | derived | See Derived numbers | Research note 05, section 2.2 and method B | 05 E19 | `sources/E/tailwind-v4-theme-extract.md` |
| Limiting "how much chrome (blue in our case) was used in the calculations" gave "a more neutral and timeless appearance" | practice | Linear about its own product, 2024 | Linear, "How we redesigned the Linear UI (part II)", 2024-03-28, https://linear.app/now/how-we-redesigned-the-linear-ui | 05 E25 | `sources/E/linear-redesign.md` |

## Dark themes

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Dark colours "aren't necessarily inversions"; base (dimmer) and elevated (brighter) backgrounds; "for custom foreground and background colors, strive for a contrast ratio of 7:1, especially in small text"; darken images with a white background so they do not glow | spec | Apple platforms | Apple HIG, Dark Mode, fetched 2026-12-12, https://developer.apple.com/design/human-interface-guidelines/dark-mode | 05 E27 | `sources/E/apple-hig-dark-mode.md` |
| "On dark themes depth comes from a lighter surface, not shadow" | converged | One practitioner's agent skill; converged with the Apple row above (base and elevated surfaces), a platform maker, so two independent sources | Benji Taylor, Stageshow skill, references/craft.md, 2026-10-31, https://github.com/benjitaylor/skills/tree/main/stageshow | 04 D-52 | `sources/D/family-benji-stageshow-references-craft.md` |
| Light and dark themes from one three-input generator, with elevations (background, foreground, panels, dialogs, modals) computed in LCH | practice | Linear about its own product, 2024 | Linear, "How we redesigned the Linear UI (part II)", 2024-03-28, https://linear.app/now/how-we-redesigned-the-linear-ui | 05 E25 | `sources/E/linear-redesign.md` |
| Together: generated from the same roles, not inverted, with a surface per elevation. "Elevated is lighter" and "dim white-background images" rest on Apple's row alone and carry its `spec` mark | converged | Two employers; the research note's reading | As the two rows above | 05 E25, E27 | as above |
| A dark screen stays near black over most of the frame | practice | Median L* of 1 and 7 on two live pages | Survey and test builds, 2026-12-28 | V02 f5 | `../research/2026-12-visual/02-range-of-looks.md` |

## Wide gamut and runtime colour

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| In supporting browsers Display P3 gives "50% more colors" than sRGB | spec | Chrome's developer documentation | Chrome, "High definition CSS color guide", current, https://developer.chrome.com/docs/css-ui/high-definition-css-color-guide | 05 E28 | `sources/E/chrome-hd-color.md` |
| P3 for saturated accents with an sRGB fallback; contrast checked on the sRGB rendering | practice | The research note's recommendation; neither saved source states the fallback or the sRGB contrast check in these words (Harmonizer and apcach export P3 or sRGB); Chrome's guide calls sRGB "the most common color gamut capability amongst displays; a common denominator", which supports checking on sRGB | Research note 05, section 2.2, Wide gamut | 05 E20, E28 | `sources/E/evilmartians-oklch-tools.md`; `sources/E/chrome-hd-color.md` |
| `contrast-color()` returns black or white; Baseline 2026, "since April 2026"; on `#2277d3` it "produces black text, which is not readable for small text" | spec | MDN, fetched 2026-12-12 | MDN, contrast-color(), https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/contrast-color | 05 E22 | `sources/E/mdn-contrast-color.md` |
| "Black or white only"; Baseline newly available in April 2026; example wrapped in `@supports (color: contrast-color(red))` | practice | One article | Smashing Magazine, "Algorithmic theming engines: building self-correcting color systems with contrast-color()", 2026-05 (day not in the saved copy), https://www.smashingmagazine.com/2026/05/building-self-correcting-color-systems-contrast-color | 05 E23 | `sources/E/smashing-contrast-color.md` |
| Only for runtime colours (tags, user labels, avatars), never a substitute for designing the main roles | practice | The research note's default from the two rows above | Research note 05, section 2.2 | 05 E22, E23 | as above |
| "Keep hex values when the DESIGN.md gives hex. Don't convert them to OKLCH" | vendor | The shadcn skill's DESIGN.md path, 2026-12 | shadcn skill, design-system.md, https://github.com/shadcn-ui/ui/blob/main/skills/shadcn/design-system.md | 06 H4 | `sources/F/shadcn-skill-design-system.md` |

## Derived numbers

| Number | How it was derived |
| --- | --- |
| Neutral chroma about 0.005 to 0.02 at the light end, up to about 0.03 to 0.045 in the mid-tones | Research note 05's default, set against Tailwind v4's tinted greys. Its mid-tone end matches Tailwind's step-500 chroma (zinc 0.016, gray 0.027, slate 0.046) and slate's 0.042 at 900 and 950. Its light end sits above Tailwind's tinted greys (0 to 0.007 at steps 50 and 100), so the tint is visible; v4's research gave 0.005 to 0.015 for tinted neutrals from three community skills (`../research/2026-11/03-community-skills.md`). The reference says "derived" and gives Tailwind's mid-tone range beside it |
| 4.5:1 for the ink colour | Supabase says "WCAG AA for normal text"; 4.5:1 is the WCAG 2 AA ratio for normal text |

## Left out

| Finding | Reason |
| --- | --- |
| 34 of 84 category primaries failed 4.5:1 with white text, oranges most (02 POLI) | A tell and a floor failure; owned by tells.md and floor.md |
| Material Color Utilities' `dislike` and `scheme` components (05 E29) | Cut for length; `scheme` builds Material's own roles, which this file does not use |
| Tinting `contrast-color()` output with relative colour syntax can push a borderline pair into failure (05 E23) | Covered by "check what it returns"; cut for length |
| Roman Shamin's generator of primitives, text, borders, surfaces and dark mode from one colour (05 E20) | One more tool; Harmonizer and apcach carry the method |
| Xe's photography palette and Klarna's minimal contrast pairs (05 E64, E66) | Photography grading, not interface colour; the photography spec is in imagery.md |
| Apple's 7:1 aim for small text in custom colours (05 E27), from the Dark themes row | A contrast rule; owned by floor.md, Seeing and reading, which states it; colour.md points there |
| Two-stop gradients between neighbouring hues (01 anth-artifacts-design-guide) | The source gives it for drawings (skies, water, glass, metal); the rule lives in imagery.md, Drawing, and colour.md points there |
| Mixing in P3 or OKLCH avoids the grey middle of sRGB mixes (05 E28) | No rule in the plan depends on it |
| Host platforms' colour budgets (Apple's increased-contrast variants, Shopify's purple ban, ChatGPT's system colours) | Owned by platforms.md |
| v4: keep one hue per ramp and taper chroma at the extremes | Not in the plan's colour section; the ramp rule now fixes lightness and contrast per level |
| v4: interactive states gain contrast (hover, focus, pressed stronger than rest) | Not in the plan's colour section; state design is owned by floor.md and layout.md |
| v4: dark themes have lower chroma and lighter borders instead of shadows | Not in the plan's colour section and no source; depth on dark (lighter surfaces, not shadows) is stated under Dark themes from the rows above |
| Models pick colour by category: the ΔE measurement and the recurring hexes (02 POLI) | One home for what generated design converges on: tells.md, Colour and surface, whose evidence file holds the rows; Strategy points there |
| "One dominant, one support, one sharp accent" as the default palette (01 anth-artifacts-design-guide) | The final review found no independent source: the saved copies that repeat it (Anthropic's cookbook and prompting guides) share its employer. As a default it gave every product the palette shape of Claude's published pages, so Strategy now lists it as one maker's formula |

## Carried from v4

| Claim | Mark | Scope | v4 source | Saved copy |
| --- | --- | --- | --- | --- |
| Decide the colour strategy before the colours (the four strategies now have their own row under Strategy, from the skill's current text) | practice | One community skill (Impeccable) and the v4 report | v4 03-community-skills [I]; report-2026-11, section 6 | `../research/2026-11/03-community-skills.md`; `../research/2026-11/report-2026-11.md` |
| Light or dark is decided by a one-sentence physical scene, not by category | practice | Same skill; owned by direction.md, The scene | v4 03-community-skills [I] | `../research/2026-11/03-community-skills.md` |
| Neutrals tinted toward the accent or page hue, one temperature everywhere | practice | Refactoring UI (secondary digest) and three community skills agreeing | v4 05-craft-authorities (#12); 03-community-skills [H, T, I] | `../research/2026-11/05-craft-authorities.md`; `../research/2026-11/03-community-skills.md` |
| Colours defined as roles, not hues; dark mode designed, not inverted | practice | Radix scale and Vercel's guidelines, as summarised in v4's research | v4 05-craft-authorities (#18) | `../research/2026-11/05-craft-authorities.md` |

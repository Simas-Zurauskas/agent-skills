# Evidence for systems.md

One row per sourced claim in [../systems.md](../systems.md), in the order the claims appear. "Saved copy" is a
path in the research archive, which is not in this repository. Rows for
[../../templates/DESIGN.md](../../templates/DESIGN.md) sit under "Writing DESIGN.md".

## Where the design is written down

| Claim | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Lookup order: design-system MCP server or skill; Figma through its MCP server; `DESIGN.md`; token files, component folder, two shipped screens. With both a server and a `DESIGN.md`: components and imports from the server, direction, voice and don'ts from the file | vendor | Method synthesised in the note from Atlassian's test and Figma's and Carbon's guidance | Note 06, section 3.2; Atlassian blog (below); Figma, "Tools and prompts", living, https://developers.figma.com/docs/figma-mcp-server/tools-and-prompts/ | 06 section 3.2 (T1, F3, F4, C1, C2) | `06-design-systems.md`, `sources/F/atlassian-designmd-blog.md`, `sources/F/figma-mcp-tools.md` |
| Same task (a log-in screen), four setups: no context ~5% coverage; ADS MCP ~80%; ADS skill ~80%; `DESIGN.md` only ~30%. `DESIGN.md` "required ~92% more tokens", took longer, "~2.7x the variance"; "more likely to re-create components". "should not be seen as conclusive" | measured | Atlassian testing its own system and its own server, one task; averages from "an example suite of results from our internal test playground", run count not given | Atlassian, "Atlassian's DESIGN.md is here: what we learned testing portable design context in practice", 2026-06-15, https://www.atlassian.com/blog/how-we-build/atlassians-design-md-is-here-what-we-learned-testing-portable-design-context-in-practice | 06 T1 | `sources/F/atlassian-designmd-blog.md` |
| "Sample prompts ask for exact files and a clear stop condition"; broad prompt "generates files you did not ask for"; "Build a Carbon React v11 page with a UI Shell header and a three-tile grid. Output only App.jsx and styles.scss" "stops when the named files are done" | vendor | Carbon's guidance for its own MCP server | Carbon Design System, "Carbon MCP: token conservation", 2026, https://www.carbondesignsystem.com/getting-started/carbon-mcp/token-conservation | 06 C1, C2 | `sources/F/carbon-mcp-token-conservation.md`, `sources/F/carbon-mcp.md` |
| Adapt returned code to the project's stack; reuse project components and tokens instead of raw markup; apply Code Connect at its mapped nodes and reuse the connected component; the screenshot is the visual target | vendor | Figma's own design-to-code skill for its MCP server | Figma plugin for Claude Code, skills "design-to-code" and "Code Connect", 2026-12 (no public URL) | 06 F5, F6 | `sources/F/figma-design-to-code-skill.md`, `sources/F/figma-code-connect-skill.md` |

## Is it a library default?

| Claim | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Three or more stock hits with no `DESIGN.md` explaining them means the look is the kit's | practice | The note's own detection method; the threshold is the note author's choice | Note 06, section 3.3 | 06 section 3.3 | `06-design-systems.md` |
| The style "decides geometry the CSS variables can't reach: control padding, density, how rounded and how raised the components are" | vendor | shadcn's own skill | shadcn, skill `design-system.md`, 2026-12, https://github.com/shadcn-ui/ui/blob/main/skills/shadcn/design-system.md | 06 H4 | `sources/F/shadcn-skill-design-system.md` |
| Tailwind v4.2 added the neutrals mauve, olive, mist and taupe; shadcn base colours are Neutral, Stone, Zinc, Mauve, Olive, Mist, Taupe | vendor | Release notes and docs | Tailwind CSS v4.3 post (note 06 dates it 2026-05-08; the saved text says "It's almost 2027", so the date is unconfirmed), https://tailwindcss.com/blog/tailwindcss-v4-3; shadcn theming docs, https://github.com/shadcn-ui/ui/blob/main/apps/v4/content/docs/(root)/theming.mdx | 06 W3, H1, H5 | `sources/F/tailwind-v4-3.md`, `sources/F/shadcn-theming.md` |
| "If I simply imported the components and changed the primary colour, the result would still look like shadcn with a blue accent" | practice | One practitioner's own site | konopski.dev, "One palette, sixty-three components", 2026-10-30, https://konopski.dev/articles/one-palette-sixty-three-components-building-the-style-foundation | 06 P1 | `sources/F/konopski-house-style.md` |
| Sera preset on shadcn/create: Heading Playfair Display, Font Noto Sans, base colour Taupe, Radius None, uppercase tracked labels and headings | practice | Observed in a screenshot, 2026-12-12 | shadcn/create, preset b4xFeBLg4O, https://ui.shadcn.com/create?preset=b4xFeBLg4O | 06 X2 | `sources/F/shot-shadcn-create-sera.png` |
| Sera: "pairs serif headings with sans-serif body text, uses square corners, uppercase tracking, and underlined controls" | vendor | shadcn changelog | shadcn, "April 2026 - Sera", 2026-04-16, https://github.com/shadcn-ui/ui/blob/main/apps/v4/content/docs/changelog/2026-04-sera.mdx | 06 H7 | `sources/F/shadcn-changelog-2026-04-sera.md` |
| Stock theme: `--radius: 0.625rem`; `--primary: oklch(0.205 0 0)`; `--secondary`, `--muted`, `--accent` `oklch(0.97 0 0)`; `--border: oklch(0.922 0 0)`; `--chart-1: oklch(0.646 0.222 41.116)`; radius steps are multiples of `--radius` | vendor | shadcn's theming docs, `:root` block | shadcn, theming docs, 2026-12, https://github.com/shadcn-ui/ui/blob/main/apps/v4/content/docs/(root)/theming.mdx | 06 H1 | `sources/F/shadcn-theming.md` |
| Registry convention `ring-1 ring-foreground/10`, rewritten to `border border-border` | practice | One practitioner's rebuild | konopski.dev, as above | 06 P1 | `sources/F/konopski-house-style.md` |
| Stock dashboard block: "Acme Inc." placeholder, Lucide-style icons at one size, near-black primary, neutral greys | practice | Observed in a screenshot, 2026-12-12 | shadcn blocks, dashboard-01, https://ui.shadcn.com/blocks | 06 X1 | `sources/F/shot-shadcn-dashboard-default.png` |

## Retheming shadcn and Tailwind

| Claim | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Path from a `DESIGN.md` to a themed kit: map tokens into the Tailwind CSS file; "A DESIGN.md radius scale rarely fits the `--radius` multipliers. Pin each step in `@theme inline`"; make `type-*` utilities; edit `cva` variants; control heights together; "Turn each 'Don't' into a check before you finish"; build a design-system page | vendor | shadcn's own skill | shadcn, skill `design-system.md`, as above | 06 H4 | `sources/F/shadcn-skill-design-system.md` |
| Tokens in an unlayered `tokens.css` mapped with `@theme inline`; idempotent script re-run after every registry add rewriting `rounded-xl/lg/md`, `ring-1 ring-foreground/10`, focus rings, shadow sizes; vendored file records `shadcn@4.23.0` | practice | One practitioner's rebuild | konopski.dev, as above | 06 P1 | `sources/F/konopski-house-style.md` |
| "`className` for layout, not styling. Never override component colors or typography"; "never raw values like `bg-blue-500`" | vendor | shadcn's own skill | shadcn, skill `SKILL.md`, 2026-12, https://github.com/shadcn-ui/ui/blob/main/skills/shadcn/SKILL.md | 06 H2 | `sources/F/shadcn-skill.md` |
| "Prefer these approaches in order": built-in variants, Tailwind classes via `className`, a new variant, wrapper components | vendor | shadcn's own skill | shadcn, skill `customization.md`, 2026-12, https://github.com/shadcn-ui/ui/blob/main/skills/shadcn/customization.md | 06 H3 | `sources/F/shadcn-skill-customization.md` |
| "Don't use `--text-*` theme keys for this, because `cn()` treats unknown `text-*` classes as colors and drops whichever comes first when one sits next to `text-muted-foreground`" | vendor | shadcn's own skill | shadcn, skill `design-system.md`, as above | 06 H4 | `sources/F/shadcn-skill-design-system.md` |
| "`--spacing` is a multiplier. Changing it would change what familiar utilities mean across your app. `p-2`, `w-4`, and `m-16` would no longer mean the same size" | vendor | shadcn changelog | shadcn, "May 2026 - Rhea", 2026-05-26, https://github.com/shadcn-ui/ui/blob/main/apps/v4/content/docs/changelog/2026-05-rhea.mdx | 06 H10 | `sources/F/shadcn-changelog-2026-05-rhea.md` |
| "When the button height changes, change the field controls to match, or forms misalign. In base-nova the 32px default lives in" button and input (`h-8`) | vendor | shadcn's own skill | shadcn, skill `design-system.md`, as above | 06 H4 | `sources/F/shadcn-skill-design-system.md` |
| `@theme inline` when theme variables reference other variables; `--color-*: initial` resets a namespace | vendor | Tailwind docs | Tailwind CSS, "Theme variables", living, https://tailwindcss.com/docs/theme | 06 W2 | `sources/F/tailwind-theme-docs.md` |

## Extending a system you do not own

| Claim | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| GOV.UK: start with override classes; custom override classes with a unique prefix (`.app-interruption-card .govuk-button`); for large modifications "fork it entirely by copying and pasting the source code", "rename all prefixes that include `govuk`" and "use a different component name"; check accessibility of modified components | vendor | GOV.UK Design System | GOV.UK Design System, "Extending and modifying components", living, https://design-system.service.gov.uk/get-started/extending-and-modifying-components/ | 06 U5 | `sources/F/govuk-extending-components.md` |
| shadcn order: built-in variant, `className`, new variant (as above) | vendor | shadcn's own skill | shadcn, skill `customization.md`, as above | 06 H3 | `sources/F/shadcn-skill-customization.md` |
| The ladder generalises across GOV.UK and shadcn | converged | Two unrelated systems with the same ladder | Note 06, section 2.4 | 06 U5, H3 | `06-design-systems.md` |
| "if you wanted to use red, you should use `govuk-colour("red")` rather than `govuk-functional-colour("error")`" | vendor | GOV.UK | GOV.UK Design System, "Colour", living, https://design-system.service.gov.uk/styles/colour/ | 06 U2 | `sources/F/govuk-colour.md` |
| Shared (semantic) colours: "Don't use them for decoration" | vendor | Fluent 2 | Microsoft, Fluent 2 "Color", living, https://fluent2.microsoft.design/color | 06 M1 | `sources/F/fluent2-color.md` |

## Tokens

| Claim | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| "Tokens are universal and never change across themes"; "Roles cannot be changed between themes" | vendor | Carbon | IBM, Carbon "Themes", living, https://www.carbondesignsystem.com/building-blocks/foundations/themes | 06 C5 | `sources/F/carbon-themes.md` |
| DTCG 2025.10: "This specification is considered stable"; announced 2025-10-28; a Community Group report, not a W3C Standard | spec | Format module and announcement | Design Tokens Community Group, "Design Tokens Format Module 2025.10", https://www.designtokens.org/tr/2025.10/format/; announcement 2025-10-28, https://www.w3.org/community/design-tokens/2025/10/28/design-tokens-specification-reaches-first-stable-version/ | 06 D1, D2 | `sources/F/dtcg-format-2025-10.md`, `sources/F/dtcg-announcement.md` |
| `$value` is the only required property; `$type` optional; files `.tokens` or `.tokens.json`; colour object with `colorSpace`, `components`, optional `hex` | spec | Format module | As above | 06 D1 | `sources/F/dtcg-format-2025-10.md` |
| Figma imports DTCG but accepts 2 of the 14 colour spaces the spec defines (sRGB and HSL); of the 10 tools named in the launch announcement, only Terrazzo states full 2025.10 support (parser 2.0.0, 2026-03-17) | practice | One secondary survey, 13 months after release | zandigital, "The Design Tokens Specification at 13 Months", 2026-11, https://zandigital.in/design-tokens-specification-adoption | 06 D5 | `sources/F/zandigital-dtcg-adoption.md` |
| "the latest format 2025.10 does not have full support yet in Style Dictionary" | vendor | Style Dictionary's own docs | Style Dictionary, "DTCG", living, https://styledictionary.com/info/dtcg/ | 06 D4 | `sources/F/style-dictionary-dtcg.md` |

## Writing DESIGN.md

| Claim | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Section order: Overview, Colors, Typography, Layout, Elevation & Depth, Shapes, Motion & Micro-interaction, Voice & Content Strategy, Components, Do's and Don'ts; sections may be omitted, those present in this order; unknown sections preserved; duplicate section headings rejected | spec | Spec text in the repository at 0.5.0 (2026-12-09); the schema's `version` value is still "alpha" | Google Labs, "DESIGN.md Format", https://github.com/google-labs-code/design.md/blob/main/docs/spec.md | 06 G7 | `sources/F/google-designmd-spec.md` |
| Front matter keys `version`, `name`, `description`, `omitted`, `colors`, `typography`, `rounded`, `spacing`, `motion`, `components`; groups such as `light` and `dark`; motion tokens `state-change`, `surface-enter`, `surface-exit` with `duration`, `delay`, `timingFunction`; `@path#fragment` external references; `omitted` entries with an optional reason | spec | As above | As above | 06 G7 | `sources/F/google-designmd-spec.md` |
| "The tokens are the normative values; the prose provides context for how to apply them" | spec | As above | As above | 06 G7 | `sources/F/google-designmd-spec.md` |
| Atlassian's `DESIGN.md` is 80 KB, roughly 19,800 tokens (~10,700 without front matter), loaded all at once, distilled from about 2.5 MB served on demand | vendor | Atlassian about its own file | Atlassian, as above, 2026-06-15 | 06 T1 | `sources/F/atlassian-designmd-blog.md` |
| "'Do not use small text for anything except captions' is better than 'Use small text sparingly'" | vendor | Figma's guidance for Make kits | Figma Help Center, "Write design system guidelines for Make kits", live, https://help.figma.com/hc/en-us/articles/43602393097239 | 01 figma-make-kits-guidelines-help | `sources/A/figma-make-kits-guidelines-help.md` |
| "`Destructive actions use Verb + Noun` is usable. `Buttons should be clear` is not"; rule records carry a bad and a good example | vendor | Vercel's own product-design skill | Vercel, "Teaching agents product design at Vercel", 2026-06-25, https://vercel.com/blog/teaching-agents-product-design-at-vercel | 04 D-21 | `sources/D/vercel-teaching-agents-product-design.md` |
| The spec's running example "Daylight Prestige" uses `tertiary: "#B8422E"`, described as "A vibrant earthy red as the sole driver for interaction" | spec | Spec example | Google Labs, as above | 06 G7 | `sources/F/google-designmd-spec.md` |
| Claude Code and Codex in empty repositories matched the brand's fonts in 0 of 18 pieces with no design file and 53 of 54 with a `DESIGN.md` | vendor | Run by Briefatto Lab, which makes the design kit it tested; November 2026 | Briefatto, "Design-kit evals and brand drift test" (Zenodo), 2026-11, https://doi.org/10.5281/zenodo.24436110 | 02 CMP-bri | `sources/B/cmp-briefatto-zenodo.md` |
| One-off chat decisions "mistakenly encoded as ironclad design system rules": "type-only" heroes, "relying only on Tailwind's stone grays (one pairing measured 1.09:1 contrast)" | practice | One studio's site rebuild | Bits & Letters, "How Claude and I rebuilt B&L's website", 2026-10-24, https://bitsandletters.com/ideas/how-claude-and-i-rebuilt-bnl-website | 02 BL | `sources/B/case-bitsandletters.md` |

## Derived numbers

None.

## Left out

- "Geist or Inter" among the signs of stock shadcn (note 06, X1): neither saved screenshot nor the theming docs
  show the font, so the sign is not listed.
- Orange chart colours as an observed sign: the saved dashboard screenshot shows grey charts; only the stock
  `--chart-1` value is listed, from the theming docs.
- Atlassian's MCP figures ("4.9% more accurate code", "52% accuracy improvement", 06 T2, T3): they support the
  same point as the T1 table and add no decision.
- The note's grep commands (06 section 3.3): they belong in `scan.mjs` and its data file, not in the reference.
- "Keep child radius no larger than its parent's" (06 section 3.4, step 3): no saved source behind it in note 06;
  radius belongs to `layout.md`.
- `shadcn eject` as an example of forking (06 H11): the command inlines `shadcn/tailwind.css` and removes the
  `shadcn` package; it does not fork or rename a component.
- The example "no text under 13px except captions" (note 01 method): the 13px figure is the note's, not Figma's;
  the source's own wording is used.

## Carried from v4

| Claim | Mark | Source |
| --- | --- | --- |
| Inside an existing system the job is to fit it and raise its craft, not to restyle it | practice | v4 `SKILL.md`, "Whose decision wins" |
| When the look is an untouched library default and the surface is judged by its look, say so and offer a direction; do not restyle silently or treat the default as a decision | practice | v4 `SKILL.md`, sizing section |
| Prose first, tokens second: the description of intent steers a model more than exact values do | practice | v4 `references/direction.md`, section 7; v4 `templates/DESIGN.md` |

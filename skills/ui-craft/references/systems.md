# Design systems

Contents: where the design is written down; is it a library default?; retheming shadcn and Tailwind; extending a
system you do not own; tokens; writing DESIGN.md.

Inside an existing system the job is to fit it and raise its craft, not to restyle it. `[practice]`

## Where the design is written down

Look in this order and build from the richest source you find:

1. A design-system MCP server or skill (for example `@atlaskit/ads-mcp`, Carbon MCP, Storybook MCP, the shadcn
   skill). It returns real components and imports.
2. The Figma file through its MCP server, when a file exists: `get_design_context` with a screenshot for the
   target, `get_variable_defs` for tokens, Code Connect for which component to import.
3. `DESIGN.md` and the files it references.
4. Token files (`*.tokens.json`, `tokens.css`, `@theme` blocks), the component folder and two shipped screens.

When a server and a `DESIGN.md` both exist, take components and imports from the server, and direction, voice
and don'ts from the file. `[vendor]`

Why a server ranks first: Atlassian tested its own system on one task (a login screen), averaging runs in its own
test setup. Its MCP server or skill reached about 80% design-system coverage; its `DESIGN.md` alone reached about
30%, used about 92% more tokens and was more likely to re-create components. Atlassian calls the result not
conclusive. `[measured]`

Ask a server precise questions, name the output files and say when to stop. Carbon's example: "Build a Carbon
React v11 page with a UI Shell header and a three-tile grid. Output only App.jsx and styles.scss" stops when
those files are done; "Build me a Carbon dashboard" retrieves broadly and writes files nobody asked for.
`[vendor]`

Code from Figma's `get_design_context` is a reference, not the result. Adapt it to the project's stack, reuse the
project's components and tokens instead of its markup, use the mapped component wherever Code Connect has one,
and treat the screenshot as the visual target. `[vendor]`

## Is it a library default?

Run `scan.mjs` on the project folder ([SKILL.md](../SKILL.md), The scripts). Three or more stock hits with no
`DESIGN.md` explaining them means the look is the kit's, not the product's. `[practice]`

A library default is wider than "stock shadcn":

- Any shadcn style or preset with any base colour and nothing else changed. A style decides geometry (control
  padding, density, how rounded and raised components are), not a direction. `[vendor]`
- Any Tailwind neutral used as shipped, including the four added in v4.2 (mauve, olive, mist, taupe). `[vendor]`
- A changed primary colour on otherwise stock components. One practitioner who tried it: "the result would still
  look like shadcn with a blue accent". `[practice]`
- A preset that carries listed tells. On 2026-12-12 the Sera preset on shadcn/create set Playfair Display
  headings, tracked uppercase labels and a taupe neutral in one click. `[practice]` For the tells themselves see
  ([tells.md](tells.md), Typography).

What gives stock shadcn away:

| Sign | Stock value |
| --- | --- |
| Radius | `--radius: 0.625rem`, every step derived from it |
| Primary | `--primary: oklch(0.205 0 0)`, near-black |
| Neutrals | `--secondary`, `--muted` and `--accent` all `oklch(0.97 0 0)`; `--border: oklch(0.922 0 0)` |
| Chart colours | `--chart-1: oklch(0.646 0.222 41.116)` and the rest of the stock ramp |
| Outlines | `ring-1 ring-foreground/10` on cards, left as the registry ships it |
| Content | "Acme Inc." and Lucide icons at one size |

Theme values: `[vendor]`. Outline and content signs, observed on the stock dashboard block and in one
practitioner's account: `[practice]`.

When the look is a default and people will judge the surface by it, say so and offer a direction. Do not restyle
silently, and do not treat the default as a decision someone made. `[practice]`

## Retheming shadcn and Tailwind

Work in this order. `[vendor]` (the shadcn skill), with the `tokens.css` file in step 1 and all of step 4 from one
practitioner's rebuild `[practice]`.

1. **Tokens first.** Keep shadcn's semantic names and background/foreground pairs; change the values. Raw values
   go in one unlayered `tokens.css`, mapped in `@theme inline`.
2. **Split the accent into roles** where one colour cannot do every job ([colour.md](colour.md), Roles).
3. **Pin the radius scale** step by step in `@theme inline`. A design's radius scale rarely fits the `--radius`
   multipliers.
4. **Rewrite the registry's conventions**, not only its colours: radius classes, `ring-1 ring-foreground/10`
   outlines, focus rings and shadow sizes, with one idempotent script re-run after every `shadcn add`. Record the
   upstream version in each vendored file (for example `shadcn@4.23.0`) so upstream changes are merged on purpose.
5. **Typography as `type-*` utilities.**
6. **Density through component sizes.**
7. **Variants with `cva`.**
8. **One page with every component and state**, looked at in light and dark before any screen is built.
9. **Each don't becomes a check** (a grep or a rendered assertion), so the theme does not drift back.

Rules that prevent silent bugs `[vendor]`:

- `className` is for layout. Colour and type come from semantic tokens (`bg-primary`), never raw palette classes
  (`bg-blue-500`).
- Customise in this order: an existing variant, then `className`, then a new `cva` variant.
- Never use `--text-*` theme keys for type sizes. `cn()` treats an unknown `text-*` class as a colour and drops
  whichever comes first beside `text-muted-foreground`, so a size or a colour disappears.
- Never change `--spacing` to make things compact. It is a multiplier, so `p-2`, `w-4` and `m-16` would change
  meaning across the app.
- Button and field heights move together, or forms misalign. In the base-nova style both default to 32px
  (`h-8`).

Tailwind v4 `[vendor]`: `@theme` holds the tokens; use `@theme inline` when one variable references another, so
the utility gets the value and not a broken reference; `--color-*: initial` removes the stock palette when raw
palette classes keep leaking into components.

## Extending a system you do not own

Climb only as far as the change needs `[converged]`:

1. An existing variant or override class.
2. Your own prefixed class (GOV.UK's `app-` prefix) or a new `cva` variant.
3. A new token in the system's own naming.
4. Fork under a new name (GOV.UK: copy the component, rename its `govuk` prefixes, give it its own name), and
   re-check accessibility.

Never edit the system's tokens for a one-off look. Never use a semantic token for a meaning it does not have:
GOV.UK says use `govuk-colour("red")` for a red that is not an error, not the error colour, and Fluent says its
semantic colours are not for decoration. `[vendor]`

## Tokens

Token names and roles stay fixed across themes; only the values change. Carbon: "Tokens are universal and never
change across themes." That is what lets one component tree carry several looks. `[vendor]`

DTCG 2025.10 is the stable exchange format, published 2025-10-28 as a Community Group report, not a W3C
standard. `[spec]`

- A token is an object with `$value` and an optional `$type`; files end in `.tokens` or `.tokens.json`.
- A colour is an object with a `colorSpace`, `components` and an optional `hex` fallback, so OKLCH and Display
  P3 are first-class.
- Export DTCG when tokens must travel. Keep OKLCH in the source and include `hex` in each colour: Figma's DTCG
  import accepts 2 of the 14 colour spaces (sRGB and HSL). `[practice]`
- Tool support is partial. Of the 10 tools named at the format's launch, only Terrazzo stated full support in
  2026-11; Style Dictionary's own docs say its support is not complete. `[practice]` `[vendor]`

Which colour space to author in: ([colour.md](colour.md), Wide gamut and runtime colour).

## Writing DESIGN.md

Write it for a new direction, or when asked. In a project that has tokens but no `DESIGN.md`, do not create one
unasked; name its absence in the report ([SKILL.md](../SKILL.md), The loop, step 8).

Use [../templates/DESIGN.md](../templates/DESIGN.md). It follows Google's DESIGN.md format (repository at 0.5.0,
2026-12-09), so other tools can read, lint and export it. `[spec]`

- YAML front matter holds the values; `##` sections follow the spec's order.
- Motion tokens are named by purpose: `state-change`, `surface-enter`, `surface-exit`.
- Sections left out on purpose go in the `omitted` list.
- Point outward (`@tokens.json`, `@components/button.html#button-primary`) instead of writing long tables.

The prose holds the reasons and is written first; the front matter is filled from it. `[practice]`

Keep it short. Atlassian's `DESIGN.md` is 80 KB, about 19,800 tokens loaded whole on every read, distilled from
about 2.5 MB its server serves on demand. `[vendor]`

Write rules a reviewer can pass or fail. "Do not use small text for anything except captions" is better than
"Use small text sparingly" (Figma); "Destructive actions use Verb + Noun" is usable, "Buttons should be clear"
is not (Vercel). Add one bad and one good example where it helps. `[vendor]`

Do not start from the spec's example values. Its sample palette's accent is "a vibrant earthy red", `#B8422E`, in
the terracotta family that ([tells.md](tells.md), Colour and surface) lists. `[spec]`

A design file stops drift. In a test run by Briefatto, which makes design kits, Claude Code and Codex in empty
repositories matched a brand's fonts in 0 of 18 pieces with no design file and in 53 of 54 with a `DESIGN.md`.
`[vendor]`

Remove rules that came from one-off chat decisions. One studio's rebuild found "type-only" heroes and "relying
only on Tailwind's stone grays" (one pairing at 1.09:1 contrast) written into its system as rules by accident.
`[practice]`

# Colour

Contents: Defaults · Strategy · From the subject · Ramps · Roles · Neutrals · Dark themes · Wide gamut and
runtime colour.

## Defaults

- No palette shape is the default. The subject and the setting choose among the four strategies in Strategy.
- The accent goes on a few primary actions and never on large surfaces. Semantic colours (success, warning,
  danger) appear only for their meaning. The current guidelines of Apple, Microsoft's Fluent, Shopify, IBM's
  Carbon and OpenAI's apps say this between them, read on 2026-12-12. `[converged]`
- Contrast requirements: ([floor.md](floor.md), Seeing and reading).

## Strategy

Decide the strategy before any colour value. One community skill names four. `[practice]`

- Restrained: neutrals tinted from the subject and one accent. Common on screens people operate or read.
- Committed: one saturated colour carries 30 to 60% of the surface.
- Full palette: three or four named roles.
- Drenched: the surface is the colour.

Mid and high pages may take the bolder three when the brief allows. `[practice]`

Two model makers each give their own model one formula. Google's frontend skill starts a new project with
neutrals and "one deliberate accent". Anthropic's guidance for the pages Claude publishes asks for one dominant
colour, one support and one sharp accent. `[vendor]` Each is that maker's house formula: an option among the
four, never the starting point.

Light or dark comes from the scene, not the category: ([direction.md](direction.md), The scene).

Models pick colour by category, not by subject; the measurement and the hexes that recur:
([tells.md](tells.md), Colour and surface). Name the colour your category would get by default, then either
justify it from the subject or drop it.

## From the subject

Take one or two photographs of the subject's real material (the product, the place, the printed matter) and pick
the source colours from them. `[practice]` Pick by eye, or run Google's Material Color Utilities: its `quantize`
component (Celebi) turns an image into a set of colours, and `score` ranks them as theme sources. `[vendor]` A
palette taken this way comes from the subject, not from the model's memory of the category.

## Ramps

- Build ramps in OKLCH with lightness and contrast fixed per level, and let hue vary from ramp to ramp. Colours of
  one level then keep the same text contrast, so a hue taken from the subject cannot break it. Evil Martians'
  Harmonizer generates ramps this way (OKLCH, APCA or WCAG contrast, P3 or sRGB), and their apcach library
  computes a colour at a target contrast. `[practice]`
- OKLCH alone is not a sign of care. Tailwind v4 (2025-01) moved its whole default palette to OKLCH, so every
  project on its default palette ships OKLCH colours. `[vendor]`
- Record which step distance guarantees contrast in your ramp. In Stripe's system (2019), any two colours at least
  five levels apart pass for small text, and four apart for icons and large text. `[vendor]` Stripe's own audit
  found that none of its default small-text colours except black met the contrast threshold, so check tinted greys
  as well as the accent. `[vendor]`

## Roles

- Map ramps to roles in one of two ways.
  - Radix's twelve jobs: 1 app background, 2 subtle background, 3 element background, 4 hover, 5 active or
    selected, 6 subtle border, 7 element border and focus ring, 8 hovered border, 9 solid background, 10 hovered
    solid, 11 low-contrast text, 12 high-contrast text. `[vendor]`
  - Three inputs that generate every role: base, accent and contrast. Linear replaced 98 hand-set variables per
    theme with these three in 2024, and the contrast input gives a high-contrast theme for free. `[practice]`
- When one accent cannot do every job, split it, as Supabase does. `[vendor]`
  - An ink for text and links that meets AA for normal text (4.5:1) on its surface.
  - A solid plate for primary buttons.
  - A bright variant for focus rings and selected controls.
  - The fixed brand colour, only on branded surfaces.
- Start from five inks and one accent. `[practice]` (one designer's published agent skill, 2026-10)
- A filled button keeps its colour under the pointer: hover is one step of its own colour, never a swap to grey.
  `[practice]` (same skill)

## Neutrals

Give the neutrals one hue, taken from the accent or the subject, and never ship the framework's stock grey.
`[practice]` Set chroma at about 0.005 to 0.02 at the light end and up to about 0.03 to 0.045 in the mid-tones.
These values are derived from Tailwind's own tinted greys, whose mid-tone steps sit at 0.013 to 0.046. `[vendor]`
Limit how much of the accent leaks into the neutrals for a calmer result that ages well: Linear did this to get "a
more neutral and timeless appearance". `[practice]`

## Dark themes

A dark theme is not an inversion. Generate it from the same roles as the light theme, with its own surface for
each elevation. Apple's guidelines and Linear's theme generator agree on this. `[converged]` Apple's add a base
surface and an elevated surface, the elevated one lighter, so surfaces lighten as they rise, and dim images that
have a white background so they do not glow. `[spec]` On a dark theme, depth comes from that lighter surface, not
from a shadow. `[converged]` Contrast in both themes: ([floor.md](floor.md), Seeing and
reading). For email: ([email.md](email.md), Colour under dark mode).

## Wide gamut and runtime colour

- Use Display P3 for saturated accents, with an sRGB fallback, and check contrast on the sRGB rendering, since
  many screens show that. `[practice]`
- `contrast-color()` returns black or white, whichever contrasts more, and is Baseline, newly available since
  2026-04. Use it only for colours known at run time (tags, user labels, avatars), behind `@supports`, and check
  what it returns: on `#2277d3` it picks black, which MDN calls not readable for small text. It does not replace
  designed roles. `[spec]`
- Author new palettes in OKLCH. When you import someone else's `DESIGN.md`, keep its hex values; the shadcn skill
  says not to convert them. `[vendor]`
- Gradients in drawings: ([imagery.md](imagery.md), Drawing).

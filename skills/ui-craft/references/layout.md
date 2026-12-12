# Layout: hierarchy, space, edges and depth

Contents: Defaults · Hierarchy · Spacing and scale · Separation · Alignment · Radius · Depth and edges ·
Between the breakpoints · The details most builds skip. Read the sections you are deciding on.

The direction contract and an existing design system outrank every value here. Where a number is given it is a
starting value with its source, not a law.

## Defaults

- Cap the content width; bands may run full width behind it. The cap is the direction's choice. For scale, the
  example in Google's DESIGN.md spec caps desktop at 1200px `[spec]` and Granola's site caps content at 1280px.
  `[practice]`
- One spacing scale for the whole product, with visible steps.
- Separate groups by the ladder in Separation: space first, a shadow last.
- Outer radius equals inner radius plus the padding between them.
- One light source, so every shadow falls the same way.

## Hierarchy

- Decide the order first: what is seen first, second and third. Then make the screen agree. `[practice]`
- One primary action per view, and on a long page at most one per section. A screen shows its main use and one or
  two supporting areas, not an inventory of every feature; let the rest of the product live off-screen.
  `[converged]`
- Emphasise by de-emphasising: make the siblings quieter instead of the main thing louder. `[practice]`
- Do not outline a thing to point at it. An accent ring or a soft halo around the card being promoted (the
  recommended plan on a pricing page) reads as a focus state nobody gave it. Lift it the way the product would:
  its own surface, the raised shadow, a label in the accent. A ring is for a field that has focus. `[practice]`
  (one designer's published agent skill, 2026-10) A label such as "Most popular" is a claim and needs the owner's
  data: ([floor.md](floor.md), Truth).
- Use weight and colour before size. Two or three text colours and two weights carry most interfaces. `[practice]`
- Work in grey first. If the hierarchy does not hold without colour, colour will not fix it. `[practice]`
- Squint at the screenshot. The primary thing should still be findable and the groups should still read as
  groups. If every block has equal weight, redesign before polishing. `[practice]`
- Prominence follows the task: the most used or most important thing is the most visible, not the most
  decorative. `[practice]`
- In displayed data a label is a last resort: "12 left in stock" beats "Stock: 12". Form inputs are the exception
  ([floor.md](floor.md), Forms). `[practice]`
- Space and shade come before borders. A border added to rescue a weak hierarchy means the order is unclear.
  `[practice]`

## Spacing and scale

- Space is the first grouping tool: things in a group sit closer to each other than to the next group. Fix
  ambiguous spacing before reaching for a border or a box. `[practice]`
- One scale with visible steps. If you are nudging by a pixel, the scale is missing a step. `[practice]`
- The common example scales are Tailwind's defaults. Its type scale from `text-xs` to `text-6xl` is 12, 14, 16,
  18, 20, 24, 30, 36, 48 and 60px. The spacing scale 4, 8, 12, 16, 24, 32, 48, 64, 96 is its 0.25rem unit times
  1, 2, 3, 4, 6, 8, 12, 16 and 24 (derived). `[vendor]` These steps are fine on working surfaces, but they are
  not a decision. On mid and high pages derive the steps from the chosen face and the surface: a ratio, or fewer
  and larger steps. `[practice]` `check.mjs` reports the stock type scale (`stock-scale`).
- Every gap has one owner: the parent's gap, or one side's margin. Do not patch an awkward transition with a
  one-off margin; fix the owner. `[practice]`
- Start with too much white space and remove it. Do not stretch content to fill a wide screen. `[practice]`
- Unequal spacing that encodes grouping is what makes a page feel composed. Sections that do different jobs get
  different silhouettes, not one repeated block. `[practice]`

## Separation

- Separate groups in this order and stop at the first step that works: spacing and grouping, a divider, a subtle
  tint, a border, a shadow. Never put a card inside a card. `[vendor]`
- A card only when the container is itself the thing a person acts on. `[practice]`

## Alignment

- Everything aligns to something on purpose: a grid line, a baseline or another element's edge. `[practice]`
- No near-tangents. Edges 1 to 3px apart read as an accident: line them up exactly, or part them by at least the
  gutter, and never by less than 8px. `[practice]`
- Adjust by a pixel where the eye disagrees with the geometry: an icon beside text, a round shape beside a square
  one. `[practice]`
- Labels in buttons, pills and fields centre on their cap height, not their line box
  ([type.md](type.md), Metrics).

## Radius

- Nested corners are concentric: the outer radius equals the inner radius plus the padding between them, and a
  child's radius is never larger than its parent's. `[practice]`
- One radius on every component is a kit habit, not a choice; how common the stock value is:
  ([tells.md](tells.md), Containers and chrome). The radius is a value the direction sets
  ([contract.md](contract.md), The contract).

## Depth and edges

- One light source. Shadows fall the same way everywhere. `[practice]`
- Build each shadow from two parts: a sharp key shadow that defines the edge and a soft ambient one that implies
  distance. `[vendor]` As elevation rises, offset and blur grow and opacity drops. Tint the shadow toward the
  surface's hue; transparent black greys the page. `[practice]`
- Use a named elevation scale (for example flat, raised, overlay, modal), not one-off values. `[practice]`
- Use fewer borders, and draw each border once. A semi-transparent border reads crisper on varied grounds than a
  solid grey. `[practice]`
- Depth on a dark theme: ([colour.md](colour.md), Dark themes).

## Between the breakpoints

- Layout bugs live between the design widths. The layout must hold at every width from 320 to 1440px, not only
  at the widths you drew. `[vendor]` `check.mjs` sweeps that range; the requirement is in
  ([floor.md](floor.md), Layout).
- Use subgrid so card internals, captions and figure rows line up across columns; it is Baseline widely
  available. `[spec]`
- CSS Grid Lanes (`display: grid-lanes`, the agreed form of masonry) appeared in Safari Technology Preview 234 in
  2025-12; its stable status was unconfirmed on 2026-12-12. Use it only as an enhancement over a normal grid.
  `[vendor]`
- Put hover styles inside `@media (hover: hover)` so they do not stick on touch screens, and size full-height
  phone layouts with `dvh`. `[practice]`
- On very wide screens cap the container and keep the text measure. `[practice]`

## The details most builds skip

Styling these to match the direction is the cheapest sign that a page was built with care, and the one most
often skipped. `[practice]`

- Text selection colour, the caret, scrollbars, link underline offset and thickness, and the browser's theme
  colour (`theme-color`).
- The focus ring, styled to the direction within the requirement in ([floor.md](floor.md), Keyboard and assistive
  technology).
- The `:active` state of every control.
- A favicon that reflects the app's state.
- A print stylesheet.
- Widows in headings: no single word left on the last line.
- The transition from one open tooltip to the next.
- An instant theme switch: add `* { transition: none !important }` for the swap, force a repaint, then remove
  it, so every element changes at once instead of each at its own speed.

Sources for every rule above: [evidence/layout.md](evidence/layout.md).

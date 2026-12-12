# Platforms and hosts

Contents: read the budget first; the budgets; Apple; Android; hosts; embedded widgets and chat apps.

## Read the budget first

Decide where the UI lives before any direction work: a native Apple or Android app, inside a host (Shopify admin,
ChatGPT, Atlassian, Microsoft 365), a government service, or the open web. If the platform publishes rules, write
them into the brief first; the direction then works inside them. In Shopify the character goes into imagery and
illustration, in ChatGPT into the accent on primary buttons, on Apple into content-layer colour and headline
type. `[spec]`

On the open web there is no platform budget, and none is imported: no Liquid Glass, no Material Expressive shape
morphs, no Fluent radii, unless the product belongs to that family. `[spec]`

## The budgets

As read on 2026-12-12.

| Platform | Must follow | Room for character |
| --- | --- | --- |
| Apple (iOS and macOS 27) | Liquid Glass only in the control layer; colour on the primary action's background only; menu icons on every item in a group or on none | Brand colour in the content layer; a custom font for headlines, with system fonts for body text; onboarding, not the launch screen |
| Material 3 on Android | The expressive motion scheme by default; spring tokens | Shape, emphasised type, containment, colour contrast; the standard motion scheme for utilitarian products |
| Material on the web | Nothing current: Material Web is in maintenance mode and Material 3 Expressive is not implemented on the web | Everything; Material is no reason to look like Android on the web |
| Fluent 2 (Microsoft 365) | Semantic colours never decorative; brand colour off large surfaces; radius 4, 2, 8 or 12px | A custom brand ramp |
| Carbon (IBM) | Token names and roles fixed across its four themes; AI styling only to mark AI | Theme choice; layout and content |
| Shopify admin | Look like the admin: admin-like cards, Polaris button colours, the admin's body size, background and spacing | Imagery and illustration, "with a light touch" |
| Atlassian | Its tokens and components, through its MCP server | Inside the App tier of its three tiers (Core, Platform, App) |
| GOV.UK | GOV.UK Frontend v6; colours by function name; 19px body text | Very little: `app-` prefixed classes; fork only for large changes |
| ChatGPT apps | System colours and system fonts; no custom gradients or patterns; monochrome outlined icons | Brand accent on primary buttons; icons and inline imagery |

Each row: `[spec]`, the platform's own documentation.

What they share: brand through content, imagery and headline type rather than chrome (Apple, Shopify, OpenAI).
`[converged]` Where the accent and semantic colours go: ([colour.md](colour.md), Defaults). How to mark AI inside
a host: ([working.md](working.md), Products whose subject is AI).

## Apple

Apps have two layers: controls and navigation float above, content sits below. How to give each its share of
character: ([working.md](working.md), Two layers).

- Liquid Glass belongs to the control layer: never in the content layer, and never glass on glass. Use it
  sparingly on custom controls, only on the most important functional elements. Glass in content makes the
  hierarchy confusing. `[spec]`
- Put brand colour in the content layer, where it scrolls beneath the glass controls and is picked up by them.
  `[spec]`
- To emphasise a primary action, colour its background plate, not its symbol or text, and never colour the
  plates of several controls. `[spec]`
- A custom font can work for headlines and subheadings, with system fonts for body text and captions, which are
  designed for legibility at small sizes. `[spec]`
- No branding on the launch screen; it disappears too fast to say anything. Put brand into a welcome or
  onboarding screen. `[spec]`
- Every custom colour needs light, dark and increased-contrast variants, even if the app ships in one appearance.
  `[spec]`
- Menu icons: on every item of a group or on none. `[spec]`
- Tab bars: ([working.md](working.md), Navigation).

## Android

- Motion comes from Material's spring tokens, spatial or effects, each fast, default or slow. The expressive
  scheme (it overshoots) is the default; the standard scheme (minimal bounce) is for utilitarian products.
  `[spec]` Spring and overshoot rules outside Android: ([motion.md](motion.md), Springs and overshoot).
- The Material 3 Expressive navigation bar is 64dp tall (was 80dp), with an icon and a label on every
  destination. `[spec]`
- Apps targeting Android 16 (API level 36) cannot opt out of drawing edge to edge; layouts must handle the
  system-bar insets. `[spec]`
- Material on the web is in maintenance mode and Material 3 Expressive is not implemented there. It is not a
  reason to make a web app look like Android. `[spec]`

## Hosts

### Fluent 2

Corner radius is 4px by default, 2px on shapes under 32px, 8 or 12px on large and extra-large
components. Keep brand colour off large surfaces; overuse dilutes the hierarchy. A product brand is a ramp passed
as `BrandVariants` (keys 10 to 160) to the theme functions. `[spec]`

### Carbon

Roles never change between its four themes (White, Gray 10, Gray 90, Gray 100). `[spec]` Its AI styling:
([working.md](working.md), Products whose subject is AI).

### Shopify admin

Look like the admin. The Built for Shopify review rejects `[spec]`:

- primary buttons in a colour other than Polaris's, such as green or purple;
- a serif or script font for most of the content;
- a background clearly different from the admin's, such as black;
- a group or list where some items have icons and others do not;
- Shopify's own AI icon or colour on an AI feature ([working.md](working.md), Products whose subject is AI).

Character goes into imagery and illustration, "with a light touch". Build with Polaris web components. `[spec]`
The Polaris React repository is archived and marked deprecated (last push 2026-09-11). `[vendor]`

### Atlassian

Get tokens and components from its public MCP server (`@atlaskit/ads-mcp`); on 2026-12-12 its
agent skills were internal to Atlassian. `[spec]`

### GOV.UK

Use GOV.UK Frontend v6 (v6.6 in 2026-10). Body text is 19px at every screen size. Name colours by
function and never copy the hex: `govuk-functional-colour("brand")`, not `#1d70b8`. Extend with `app-` prefixed
classes; fork a component only for large changes ([systems.md](systems.md), Extending a system you do not own).
`[spec]`

## Embedded widgets and chat apps

For a card or widget inside ChatGPT `[spec]`:

- Inherit the system font stack; no custom fonts, even full screen.
- System colours for text, icons and dividers; no custom gradients or patterns.
- Brand accent on the primary button; icons monochrome and outlined.
- At most two actions: one primary and one optional secondary.
- No nested scrolling; the card fits its content.
- No tabs, drill-ins or deeper navigation inside a card; split it into separate cards or tool actions.

# Evidence for platforms.md

One row per sourced claim in [../platforms.md](../platforms.md), in the order the claims appear. "Saved copy" is
a path in the research archive, which is not in this repository. Living guideline pages were read on 2026-12-12.

## Read the budget first

| Claim | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Decide where the UI lives; write a published budget into the brief before direction work; character goes into imagery in Shopify, the button accent in ChatGPT, content-layer colour and headline type on Apple; on the open web import no budget (no Liquid Glass, no Material Expressive shape morphs, no Fluent radii) unless the product is in that family | spec | Method in the note, built from the platforms' own guidance (rows below) | Note 06, section 3.1 | 06 section 3.1 | `06-design-systems.md` |

## The budgets

| Claim | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| The nine-row table of what each platform binds and where it leaves room for character | spec | Each row from that platform's own guidance; rows are detailed in the sections below | Note 06, section 2.1, table | 06 A2–A6, G1–G3, G5, M1–M6, C1–C6, S1–S4, T1–T6, U1–U7, O1–O2 | `06-design-systems.md` |
| Brand through content, imagery and headline type (Apple A3, Shopify S1, OpenAI O1) | converged | At least two independent platforms | Rows under Apple, Hosts and Embedded widgets below | 06 A3, S1, O1 | see those rows |

## Apple

| Claim | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| "Don't use Liquid Glass in the content layer"; it "can result in unnecessary complexity and a confusing visual hierarchy"; "Use Liquid Glass effects sparingly… Limit these effects to the most important functional elements in your app" | spec | Apple HIG, living | Apple, HIG "Materials", https://developer.apple.com/design/human-interface-guidelines/materials | 06 A4 | `sources/F/apple-hig-materials.md` |
| "always avoid glass on glass" | spec | Apple's WWDC25 session; confirmed in the WWDC26 SwiftUI group lab ("glass is for controls hugging the content layer") | Apple, "Meet Liquid Glass" (WWDC25 219), 2025-06, https://developer.apple.com/videos/play/wwdc2025/219/; SwiftUI group lab 8120, 2026-06 | 04 D-30, D-33 | `sources/D/apple-meet-liquid-glass.md`, `sources/D/apple-wwdc26-swiftui-group-lab-8120.md` |
| "consider moving it into the content layer, where it scrolls beneath Liquid Glass controls and gets picked up dynamically" | spec | HIG Branding, updated 2026-09-09 | Apple, HIG "Branding", https://developer.apple.com/design/human-interface-guidelines/branding | 06 A3 | `sources/F/apple-hig-branding.md` |
| "To emphasize primary actions, apply color to the background rather than to symbols or text… Refrain from adding color to the background of multiple controls" | spec | Apple HIG, living | Apple, HIG "Color", https://developer.apple.com/design/human-interface-guidelines/color | 06 A5 | `sources/F/apple-hig-color.md` |
| "Consider using a custom font… It can work well to use a custom font for headlines and subheadings while using system fonts for body copy and captions, because the system fonts are designed for optimal legibility at small sizes" (a suggestion, not a requirement) | spec | HIG Branding | As above | 06 A3 | `sources/F/apple-hig-branding.md` |
| "Avoid using a launch screen as a branding opportunity… A launch screen disappears too quickly to convey any information"; branding in a welcome or onboarding screen instead | spec | HIG Branding | As above | 06 A3 | `sources/F/apple-hig-branding.md` |
| Custom colours need light and dark variants and an increased-contrast option for each, "Even if your app ships in a single appearance mode" | spec | HIG Color | As above | 06 A5 | `sources/F/apple-hig-color.md` |
| "provide icons for all menu items in a group, or none of them" | spec | HIG Menus, 2026-06 | Apple, HIG "Menus", https://developer.apple.com/design/human-interface-guidelines/menus | 06 A6 | `sources/F/apple-hig-menus.md` |

## Android

| Claim | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Two schemes: expressive "should be used for most situations" and "overshoots the final values to add bounce"; standard has "minimal bounce, and should be used for utilitarian products"; tokens for spatial and effects, each default, fast and slow | spec | Material 3 docs | Google, M3 "Motion: how it works", living, https://m3.material.io/styles/motion/overview/how-it-works | 06 G3 | `sources/F/m3-motion-physics.md` |
| Navigation bar height "From 80dp to 64dp"; "Each destination is represented by an icon and label text" | spec | Material Components for Android, M3 Expressive | Material Components Android, "Bottom navigation", live, https://github.com/material-components/material-components-android/blob/master/docs/components/BottomNavigation.md | 07 M3-NAV | `sources/G/m3-bottomnav-expressive.md` |
| "For apps targeting Android 16 (API level 36), `R.attr#windowOptOutEdgeToEdgeEnforcement` is deprecated and disabled, and your app can't opt-out of going edge-to-edge"; support insets | spec | Android 16 behaviour changes | Android Developers, "Behavior changes: Apps targeting Android 16 or higher", live, https://developer.android.com/about/versions/16/behavior-changes-16 | 07 AND16 | `sources/G/android16-behavior-changes.md` |
| "Material Web Components are currently in maintenance mode… Material 3 Expressive is not implemented on Web" | spec | Material docs | Google, M3 "Develop: web", living, https://m3.material.io/develop/web | 06 G5 | `sources/F/m3-develop-web.md` |

## Hosts

| Claim | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| "corner radiuses on rectangle shapes are 4 pixels by default. For shapes smaller than 32 pixels… 2 pixels. For large and extra-large components, 8 pixel and 12 pixel" | spec | Fluent 2 | Microsoft, Fluent 2 "Shapes", living, https://fluent2.microsoft.design/shapes | 06 M3 | `sources/F/fluent2-shapes.md` |
| "Avoid overusing brand colors or using them on large surfaces as they can dilute a hierarchy" | spec | Fluent 2 | Microsoft, Fluent 2 "Color", living, https://fluent2.microsoft.design/color | 06 M1 | `sources/F/fluent2-color.md` |
| A custom brand is a `BrandVariants` object keyed `10` to `160`, passed to the theme function | spec | Fluent React theme package | Microsoft, `react-theme` README, 2026, https://github.com/microsoft/fluentui/blob/master/packages/react-components/react-theme/library/README.md | 06 M6 | `sources/F/fluent-react-theme-readme.md` |
| Four themes (White, Gray 10, Gray 90, Gray 100); "Roles cannot be changed between themes" | spec | Carbon | IBM, Carbon "Themes", living, https://www.carbondesignsystem.com/building-blocks/foundations/themes | 06 C5 | `sources/F/carbon-themes.md` |
| Rejection reasons: most content not "in card-like containers where the container looks similar to the Shopify admin cards"; body text size, background colour or layout spacing "significantly different" from the admin; primary buttons "a completely different color than Polaris, such as green or purple"; "A serif or script font is used for the majority of content"; background significantly different, "For example, an app has a black background"; "In a group or list, some items feature icons while others do not"; "uses the Shopify Sidekick icon and/or a color similar to Shopify's magic purple color to denote an AI related feature" | spec | Built for Shopify review | Shopify, "Built for Shopify requirements", living, https://shopify.dev/docs/apps/launch/built-for-shopify/requirements | 06 S2 | `sources/F/shopify-bfs-requirements.md` |
| "over-branding sets it apart from Shopify. We recommend expressing your brand with a light touch. Imagery and illustration styles are great and non-disruptive ways to do this" | spec | Shopify app design | Shopify, "Visual design", living, https://shopify.dev/docs/apps/design/visual-design | 06 S1 | `sources/F/shopify-visual-design.md` |
| Polaris web components "ensuring that your app looks and feels native to the Shopify admin" | spec | Shopify docs | Shopify, "Web components", living, https://shopify.dev/docs/api/app-home/polaris-web-components | 06 S4 | `sources/F/polaris-wc-overview.md` |
| `Shopify/polaris` repository: archived, description "React implementation (Deprecated)", last push 2026-09-11 | vendor | GitHub repository metadata, read with `gh api` on 2026-12-12 | https://github.com/Shopify/polaris | 06 S7 | none (API response; re-run `gh api repos/Shopify/polaris`) |
| Public ADS MCP server (`@atlaskit/ads-mcp`, endpoint `https://mcp.atlassian.com/v1/ads/public/mcp`); "The skills below are private to Atlassian currently" | spec | Atlassian docs, read 2026-12-12 | Atlassian Design, "Develop with AI", living, https://atlassian.design/get-started/develop/with-ai; Atlassian blog, 2026-06-15 | 06 T1, T4 | `sources/F/atlassian-with-ai.md`, `sources/F/atlassian-designmd-blog.md` |
| Three tiers: Core, Platform, App | vendor | Atlassian's blog, not its documentation | Atlassian, "Building the context engine", 2026, https://www.atlassian.com/blog/ai-at-work/atlassian-design-system-building-the-context-engine-for-the-ai-era | 06 T3 | `sources/F/atlassian-context-engine.md` |
| GOV.UK Frontend v6.0.0; v6.6.0 released October 2026 | spec | GOV.UK release notes | GOV.UK, "Changes in GOV.UK Frontend v6.0.0", https://frontend.design-system.service.gov.uk/changes-to-govuk-frontend-v6/; "What's new", https://design-system.service.gov.uk/community/whats-new/ | 06 U1, U6 | `sources/F/govuk-frontend-v6.md`, `sources/F/govuk-whats-new.md` |
| Body size 19: "Now 19px across all screen sizes" | spec | GOV.UK new type scale | GOV.UK, "New type scale", 2026, https://design-system.service.gov.uk/get-started/new-type-scale/ | 06 U4 | `sources/F/govuk-new-type-scale.md` |
| "Do not copy the specific hexadecimal (hex) colour values. For example, use `govuk-functional-colour("brand")` rather than `#1d70b8`" | spec | GOV.UK | GOV.UK, "Colour", living, https://design-system.service.gov.uk/styles/colour/ | 06 U2 | `sources/F/govuk-colour.md` |
| Override classes, `app-` prefixed custom classes, fork only for large modifications | spec | GOV.UK | GOV.UK, "Extending and modifying components", living, https://design-system.service.gov.uk/get-started/extending-and-modifying-components/ | 06 U5 | `sources/F/govuk-extending-components.md` |

## Embedded widgets and chat apps

| Claim | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| "Always inherit the system font stack"; "Don't use custom fonts, even in full screen modes" | spec | OpenAI, apps in ChatGPT | OpenAI, Apps SDK "UI guidelines", 2026, https://developers.openai.com/apps-sdk/concepts/ui-guidelines | 06 O1 | `sources/F/openai-apps-sdk-design-guidelines.md` |
| "Use system colors for text, icons, and spatial elements like dividers"; "should not redefine system colors"; "Avoid custom gradients or patterns" | spec | As above | As above | 06 O1 | `sources/F/openai-apps-sdk-design-guidelines.md` |
| "Use brand accent colors on primary buttons inside app display modes"; icons "monochromatic and outlined" | spec | As above | As above | 06 O1 | `sources/F/openai-apps-sdk-design-guidelines.md` |
| "Support up to two actions maximum, with one primary CTA and one optional secondary CTA"; "No nested scrolling. Cards should auto fit their content"; "No deep navigation or multiple views within a card… multiple drill-ins, tabs, or deeper navigation. Consider splitting these into separate cards or tool actions" | spec | OpenAI, inline cards | OpenAI, "UI guidelines" (now under Plugins), 2025-11 to 2026-02, https://developers.openai.com/plugins/concepts/ui-guidelines | 04 D-80 | `sources/D/openai-apps-ui-guidelines.md` |

## Derived numbers

None.

## Left out

- The 16-step size of a Fluent brand ramp (note 06): the saved README shows the keys 10 and 160 with the middle
  elided, so the step count is not stated.
- Atlassian's Panel "slots" as the room for character (note 06 table): the saved source describes the panel's
  composition but not slots; the App tier is kept.
- Shopify's other rejection reasons (red outside errors, attention animation, auto-opening modals): not in the
  plan's list for this file.
- Glass turned down at WWDC26 and the end of `UIDesignRequiresCompatibility` (06 A8, A10–A12): history, and partly
  secondary; the control-layer rule stands without it.
- "or a similar host" for the widget rules: the saved sources are OpenAI's guidelines for ChatGPT only.
- Apple's system fonts for body text as a requirement (note 06 table): the HIG offers it as "It can work well";
  it moved to the room-for-character column.
- Material 3 Expressive research figures (06 G1): Google measuring Google's apps; no rule here depends on them.
- The clear glass variant and its 35% dimming layer (06 A4): a native implementation detail no rule here needs.
- Accent placement and semantic colour across platforms (06 A5, M1, U2, O1): one home, colour.md, Defaults, which
  states the converged rule; this file points there.
- Carbon's and Shopify's limits on AI styling (06 C4, S2): one home, working.md, Products whose subject is AI,
  whose evidence file holds the rows; this file points there. The Shopify review row above stays for the other
  rejection reasons.

## Carried from v4

None.

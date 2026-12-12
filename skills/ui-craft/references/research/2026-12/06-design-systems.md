# 06. Design systems, tokens and platform guidelines (late 2026)

Agent F. Scope: platform guidelines (Apple, Material, Fluent, Carbon, Polaris, Atlassian, GOV.UK, plus ChatGPT apps), token formats (DTCG, Tailwind v4, shadcn/ui, Base UI and Radix, Style Dictionary), design context files and servers written for agents, and how to move off a library default without breaking the system. Prior notes 01, 02 and 05 already cover v0 Design Systems 2.0, the shadcn styles up to Luma, DESIGN.md up to 0.4.0, Liquid Glass as launched in 2025 and the M3 Expressive research headline. This note repeats those only where 2026 changed or contradicted them.

The short version for an agent: in 2026 the platforms pulled back from expression toward legibility. Every large system now ships an agent channel (MCP server, skill, llms.txt). The first measured comparison found a component server beats a style file for building inside a system, while the style file wins for direction and theming. Picking a shadcn style or Tailwind neutral is no longer a sign of a design decision, because those presets now carry the current tells themselves.

## 1. Sources read

Kinds: P = primary (vendor docs, spec, changelog, repository); S = secondary (press, practitioner, review). Files are in `sources/F/` under the name shown. "Not read" means saved but not relied on.

| Key | Title | URL | Date | Kind |
| --- | --- | --- | --- | --- |
| A1 | HIG: What's new (`apple-hig-whats-new`) | https://developer.apple.com/design/whats-new/ | entries 2026-03-24 to 2026-11-06 | P |
| A2 | HIG: Design principles (`apple-hig-design-principles`) | https://developer.apple.com/design/human-interface-guidelines/design-principles | 2026-06-08 | P |
| A3 | HIG: Branding (`apple-hig-branding`) | https://developer.apple.com/design/human-interface-guidelines/branding | updated 2026-09-09 | P |
| A4 | HIG: Materials (`apple-hig-materials`) | https://developer.apple.com/design/human-interface-guidelines/materials | living, read 2026-12-12 | P |
| A5 | HIG: Color (`apple-hig-color`) | https://developer.apple.com/design/human-interface-guidelines/color | living, read 2026-12-12 | P |
| A6 | HIG: Menus (`apple-hig-menus`) | https://developer.apple.com/design/human-interface-guidelines/menus | 2026-06 | P |
| A7 | Adopting Liquid Glass (`apple-adopting-liquid-glass`) | https://developer.apple.com/documentation/technologyoverviews/adopting-liquid-glass | living | P |
| A8 | UIDesignRequiresCompatibility (`apple-uidesignrequirescompat`) | https://developer.apple.com/documentation/bundleresources/information-property-list/uidesignrequirescompatibility | living | P |
| A9 | Apple Newsroom, WWDC26 developer tools (`apple-newsroom-wwdc26-dev`) | https://www.apple.com/newsroom/2026/06/apple-aids-app-development-with-new-intelligence-frameworks-and-advanced-tools/ | 2026-06-08 | P |
| A10 | Six Colors, "No Tahoe, yes Golden Gate" (`sixcolors-wwdc26`) | https://sixcolors.com/post/2026/06/wwdc-2026-no-tahoe-yes-golden-gate | 2026-06 | S |
| A11 | Daring Fireball, menu icons removed (`gruber-menu-icons`) | https://daringfireball.net/2026/06/macos_27_golden_gate_removes_the_dumb_icons_from_menu_items | 2026-06 | S |
| A12 | Cardiff App Developers, HIG 2025 vs 2026 (`cardiff-hig-2025-vs-2026`) | https://www.cardiffappdevelopers.com/blog/apple-s-human-interface-guidelines-in-2025-vs-2026-what-has-changed | 2026 | S |
| G1 | Google Design, Expressive Material research (`m3e-research`) | https://design.google/library/expressive-material-design-google-research | 2025-05 | P |
| G2 | Building with M3 Expressive (`m3e-building`) | https://m3.material.io/blog/building-with-m3-expressive | 2025 | P |
| G3 | M3 motion: how it works (`m3-motion-physics`) | https://m3.material.io/styles/motion/overview/how-it-works | living | P |
| G4 | M3 shape principles (`m3-shape`) | https://m3.material.io/styles/shape/overview-principles | living; not read | P |
| G5 | M3 develop: web (`m3-develop-web`) | https://m3.material.io/develop/web | living | P |
| G6 | Setproduct, M3 Expressive guide (`setproduct-m3e`) | https://www.setproduct.com/blog/material-3-expressive-guide | 2026 | S |
| G7 | Google Labs DESIGN.md spec (`google-designmd-spec`) | https://github.com/google-labs-code/design.md/blob/main/docs/spec.md | 0.5.0, 2026-12-09 | P |
| M1 | Fluent 2: Color (`fluent2-color`) | https://fluent2.microsoft.design/color | living | P |
| M2 | Fluent 2: Design tokens (`fluent2-design-tokens`) | https://fluent2.microsoft.design/design-tokens | living | P |
| M3 | Fluent 2: Shapes (`fluent2-shapes`) | https://fluent2.microsoft.design/shapes | living | P |
| M4 | Fluent 2: Elevation (`fluent2-elevation`) | https://fluent2.microsoft.design/elevation | living | P |
| M5 | Fluent 2: What's new (`fluent2-get-started-whats-new`) | https://fluent2.microsoft.design/get-started/whatisnew | living | P |
| M6 | Fluent React theme README (`fluent-react-theme-readme`) | https://github.com/microsoft/fluentui/blob/master/packages/react-components/react-theme/library/README.md | 2026 | P |
| C1 | Carbon MCP overview (`carbon-mcp`) | https://carbondesignsystem.com/developing/carbon-mcp/overview/ | 2026-09-28 | P |
| C2 | Carbon MCP: token conservation (`carbon-mcp-token-conservation`) | https://www.carbondesignsystem.com/getting-started/carbon-mcp/token-conservation | 2026 | P |
| C3 | Carbon MCP: prompts (`carbon-mcp-prompts`) | https://www.carbondesignsystem.com/getting-started/carbon-mcp/prompts | 2026; not read | P |
| C4 | Carbon for AI (`carbon-for-ai`) | https://www.carbondesignsystem.com/building-blocks/foundations/carbon-for-ai | living | P |
| C5 | Carbon themes (`carbon-themes`) | https://www.carbondesignsystem.com/building-blocks/foundations/themes | living | P |
| C6 | Carbon releases (`carbon-releases`) | https://github.com/carbon-design-system/carbon/releases | to v11.122.0, 2026-12-02 | P |
| S1 | Shopify app design: visual design (`shopify-visual-design`) | https://shopify.dev/docs/apps/design/visual-design | living | P |
| S2 | Built for Shopify requirements (`shopify-bfs-requirements`) | https://shopify.dev/docs/apps/launch/built-for-shopify/requirements | living | P |
| S3 | Shopify app design guidelines (`shopify-app-design-guidelines`) | https://shopify.dev/docs/apps/design | living | P |
| S4 | Polaris web components overview (`polaris-wc-overview`) | https://shopify.dev/docs/api/app-home/polaris-web-components | living | P |
| S5 | Polaris: using MCP (`polaris-using-mcp`) | https://shopify.dev/docs/api/polaris/using-mcp | living; navigation only | P |
| S6 | Polaris: using web components (`polaris-using-wc`) | https://shopify.dev/docs/api/polaris/using-polaris-web-components | living; not read | P |
| S7 | GitHub `Shopify/polaris` repository metadata (via `gh api`) | https://github.com/Shopify/polaris | archived; last push 2026-09-11 | P |
| T1 | Atlassian, "Atlassian's DESIGN.md is here" (`atlassian-designmd-blog`) | https://www.atlassian.com/blog/how-we-build/atlassians-design-md-is-here-what-we-learned-testing-portable-design-context | 2026-06-15 | P |
| T2 | Atlassian, "Teaching AI to speak our design language" (`atlassian-teaching-ai`) | https://www.atlassian.com/blog/ai-at-work/teaching-ai-to-speak-our-design-language | 2026 | P |
| T3 | Atlassian, "Building the context engine" (`atlassian-context-engine`) | https://www.atlassian.com/blog/ai-at-work/atlassian-design-system-building-the-context-engine-for-the-ai-era | 2026 | P |
| T4 | Atlassian Design: develop with AI (`atlassian-with-ai`) | https://atlassian.design/get-started/develop/with-ai | living | P |
| T5 | Atlassian Design: AMP (`atlassian-amp`) | https://atlassian.design/amp | 2026 | P |
| T6 | Atlassian's DESIGN.md file (`atlassian-DESIGN-md`) | https://atlassian.design/DESIGN.md | 2026 | P |
| U1 | GOV.UK Design System: what's new (`govuk-whats-new`) | https://design-system.service.gov.uk/community/whats-new/ | to v6.6, 2026-10 | P |
| U2 | GOV.UK: colour (`govuk-colour`) | https://design-system.service.gov.uk/styles/colour/ | living | P |
| U3 | GOV.UK: type scale (`govuk-typescale`) | https://design-system.service.gov.uk/styles/type-scale/ | living | P |
| U4 | GOV.UK: new type scale (`govuk-new-type-scale`) | https://design-system.service.gov.uk/get-started/new-type-scale/ | 2026 | P |
| U5 | GOV.UK: extending and modifying components (`govuk-extending-components`) | https://design-system.service.gov.uk/get-started/extending-and-modifying-components/ | living | P |
| U6 | GOV.UK Frontend v6 changes (`govuk-frontend-v6`) | https://frontend.design-system.service.gov.uk/changes-to-govuk-frontend-v6/ | 2026-02 | P |
| U7 | GOV.UK: styles overview (`govuk-styles-overview`) | https://design-system.service.gov.uk/styles/ | living | P |
| O1 | OpenAI Apps SDK UI guidelines (`openai-apps-sdk-design-guidelines`) | https://developers.openai.com/apps-sdk/concepts/ui-guidelines | 2026 | P |
| O2 | `openai/apps-sdk-ui` repository (`openai-apps-sdk-ui-github`) | https://github.com/openai/apps-sdk-ui | 2026 | P |
| D1 | DTCG Format Module 2025.10 (`dtcg-format-2025-10`) | https://www.designtokens.org/tr/2025.10/format/ | 2025-10-28 | P (spec) |
| D2 | DTCG stable-version announcement (`dtcg-announcement`) | https://www.w3.org/community/design-tokens/2025/10/28/design-tokens-specification-reaches-first-stable-version/ | 2025-10-28 | P |
| D3 | DTCG Resolver Module (`dtcg-resolver`) | https://www.designtokens.org/tr/drafts/resolver | 2025-10-28 | P (spec) |
| D4 | Style Dictionary: DTCG support (`style-dictionary-dtcg`) | https://styledictionary.com/info/dtcg/ | living | P |
| D5 | zandigital, DTCG adoption 13 months on (`zandigital-dtcg-adoption`) | https://zandigital.in/design-tokens-specification-adoption | 2026-11 | S |
| W1 | Tailwind CSS v4.0 (`tailwind-v4-0`) | https://tailwindcss.com/blog/tailwindcss-v4 | 2025-01-22 | P |
| W2 | Tailwind docs: theme variables (`tailwind-theme-docs`) | https://tailwindcss.com/docs/theme | living | P |
| W3 | Tailwind CSS v4.3 (`tailwind-v4-3`) | https://tailwindcss.com/blog/tailwindcss-v4-3 | 2026-05-08 | P |
| W4 | Tailwind docs: colors (`tailwind-colors-docs`) | https://tailwindcss.com/docs/colors | living | P |
| H1 | shadcn/ui docs: theming (`shadcn-theming`) | https://github.com/shadcn-ui/ui/blob/main/apps/v4/content/docs/(root)/theming.mdx | 2026-12 | P |
| H2 | shadcn skill: SKILL.md (`shadcn-skill`) | https://github.com/shadcn-ui/ui/blob/main/skills/shadcn/SKILL.md | 2026-12 | P |
| H3 | shadcn skill: customization (`shadcn-skill-customization`) | https://github.com/shadcn-ui/ui/blob/main/skills/shadcn/customization.md | 2026-12 | P |
| H4 | shadcn skill: design system from DESIGN.md (`shadcn-skill-design-system`) | https://github.com/shadcn-ui/ui/blob/main/skills/shadcn/design-system.md | 2026-12 | P |
| H5 | shadcn changelog: CLI v4 | https://github.com/shadcn-ui/ui/blob/main/apps/v4/content/docs/changelog/2026-03-cli-v4.mdx | 2026-03-06 | P |
| H6 | shadcn changelog: Luma | .../changelog/2026-03-luma.mdx | 2026-03-31 | P |
| H7 | shadcn changelog: Sera | .../changelog/2026-04-sera.mdx | 2026-04-16 | P |
| H8 | shadcn changelog: pointer cursor | .../changelog/2026-04-pointer-cursor.mdx | 2026-04 | P |
| H9 | shadcn changelog: shadcn apply | .../changelog/2026-04-shadcn-apply.mdx | 2026-04 | P |
| H10 | shadcn changelog: Rhea | .../changelog/2026-05-rhea.mdx | 2026-05-26 | P |
| H11 | shadcn changelog: shadcn eject | .../changelog/2026-05-shadcn-eject.mdx | 2026-05-31 | P |
| H12 | shadcn changelog: Base UI default | .../changelog/2026-07-base-ui-default.mdx | 2026-07-02 | P |
| H13 | shadcn changelog: React Aria | .../changelog/2026-07-react-aria.mdx | 2026-07-17 | P |
| H14 | shadcn changelog: Questionnaire | .../changelog/2026-08-questionnaire.mdx | 2026-08-05 | P |
| H15 | shadcn changelog: `cn` package | .../changelog/2026-09-cn.mdx | 2026-09-03 | P |
| H16 | shadcn changelog: AI Elements, Trace, Code Block | .../changelog/2026-10-ai-elements.mdx | 2026-10-14 | P |
| R1 | Base UI releases (`baseui-releases`) | https://base-ui.com/react/overview/releases | to 1.6.0 | P |
| R2 | MUI, "2026 and beyond" (`mui-2026-blog`) | https://mui.com/blog/2026-and-beyond | 2026 | P |
| R3 | InfoQ, Base UI v1 (`infoq-baseui-v1`) | https://www.infoq.com/news/2026/02/baseui-v1-accessible/ | 2026-02-06 | S |
| R4 | GitHub `mui/base-ui` release v1.0.0 (via `gh api`) | https://github.com/mui/base-ui/releases | 2025-12-11 | P |
| F1 | Figma, "The canvas is now open to agents" (`figma-canvas-open-to-agents`) | https://www.figma.com/blog/the-figma-canvas-is-now-open-to-agents/ | 2026-03-24 | P |
| F2 | Figma, "The Figma agent is here" (`figma-agent-is-here`) | https://www.figma.com/blog/the-figma-agent-is-here/ | 2026-05-20 | P |
| F3 | Figma MCP server intro (`figma-mcp-intro`) | https://developers.figma.com/docs/figma-mcp-server/ | living | P |
| F4 | Figma MCP tools and prompts (`figma-mcp-tools`) | https://developers.figma.com/docs/figma-mcp-server/tools-and-prompts/ | living | P |
| F5 | Figma plugin skill: design-to-code (`figma-design-to-code-skill`) | local Figma Claude plugin | 2026-12 | P |
| F6 | Figma plugin skill: Code Connect (`figma-code-connect-skill`) | local Figma Claude plugin | 2026-12 | P |
| F7 | Figma, "Agents meet the Figma canvas" (`figma-agents-meet-canvas`) | https://www.figma.com/blog/agents-meet-the-figma-canvas/ | 404 | P |
| K1 | Storybook MCP server (`storybook-mcp`) | https://storybook.js.org/docs/ai/mcp/overview | living | P |
| K2 | State of AI in Design Systems (`state-ai-ds-home`) | https://state-of-ai-in-design-systems.netlify.app/ | 2026-07 | S |
| K3 | State of AI in Design Systems: about/method (`state-ai-ds-about`) | https://state-of-ai-in-design-systems.netlify.app/about | 2026-07 | S |
| P1 | konopski.dev, "One palette, sixty-three components" (`konopski-house-style`) | https://konopski.dev/articles/one-palette-sixty-three-components-building-the-style-foundation | 2026-10-30 | S |
| P2 | Astrocade, "Devsign" (`astrocade-devsign`) | https://www.astrocade.com/blog/devsign-blurring-design-and-development | 2026-04-28 | S |
| P3 | adi.wtf, Mesh design system (`adi-mesh-ds`) | https://www.adi.wtf/blog/mesh-design-system | 2026 | S |
| P4 | Supabase Design System docs (`supabase-design-system`) | https://supabase.com/design-system/docs | living | P |
| P5 | Supabase Design System: theming (`supabase-ds-theming`) | https://supabase.com/design-system/docs/theming | living | P |
| P6 | Supabase design-system source index (`supabase-ds-repo`) | https://github.com/supabase/supabase/blob/master/apps/design-system/content/docs/index.mdx | 2026 | P |
| P7 | Supabase: color usage (`supabase-color-usage`) | https://github.com/supabase/supabase/blob/master/apps/design-system/content/docs/color-usage.mdx | 2026 | P |
| X1 | Screenshot: stock shadcn dashboard-01 (`shot-shadcn-dashboard-default.png`) | https://ui.shadcn.com/blocks | 2026-12-12 | P (observed) |
| X2 | Screenshot: shadcn/create, Sera preset (`shot-shadcn-create-sera.png`) | https://ui.shadcn.com/create?preset=b4xFeBLg4O | 2026-12-12 | P (observed) |
| X3 | Screenshot: shadcn/create default view (`shot-shadcn-create-default.png`) | https://ui.shadcn.com/create | 2026-12-12 | P (observed) |
| X4 | Screenshot: Supabase design-system docs (`shot-supabase-design-system.png`) | https://supabase.com/design-system/docs | 2026-12-12 | P (observed) |

99 entries; 93 relied on (G4, C3, S5, S6 and F7 not used for findings; X4 shows only generic docs chrome).

## 2. Findings by subtopic

Marks: `[measured]` a test with numbers; `[converged]` several independent sources agree; `[vendor]` one vendor's guidance about its own system; `[spec]` a published specification; `[practice]` one practitioner's account.

### 2.1 Platform guidelines: what binds, and where character is allowed

**One table first.** It is the thing an agent needs before it picks a direction: how much room the platform leaves.

| Platform | Must follow | Room for character | Key |
| --- | --- | --- | --- |
| Apple (iOS/macOS 27) | Liquid Glass only in the control layer, never the content layer; system fonts for body; colour on primary-action backgrounds only; menu icons for all items in a group or none | Brand colour in the content layer; a custom font for headlines; onboarding (not the launch screen) | A2–A6 |
| Material 3 (Android) | Expressive motion scheme by default; spring tokens; shape and colour tactics on key elements | Shape library, emphasized type, containment, colour contrast; standard scheme for utilitarian products | G1–G3 |
| Material on the web | Nothing current: Material Web is in maintenance mode and M3 Expressive is not implemented on web | Everything; Material is not a reason to look like Android on the web | G5 |
| Fluent 2 (Microsoft 365) | Two token layers; semantic colours never decorative; brand colour off large surfaces; radius 4 / 2 / 8 / 12 | A custom brand ramp of 16 steps | M1–M6 |
| Carbon (IBM) | Token names and roles fixed across the four themes; AI styling only to mark AI | Theme choice; layout and content | C1–C6 |
| Shopify admin apps | Look like the admin: admin-like cards, Polaris button colours, admin body size, background and spacing; no magic purple for AI | Imagery and illustration, "a light touch" | S1–S4 |
| Atlassian apps | ADS tokens and components through the MCP server or skill; three tiers (Core, Platform, App) | Inside the App tier and the Panel's slots | T1–T6 |
| GOV.UK services | GOV.UK Frontend v6, functional colours by function name, 19px body | Very little; extend with `app-` prefixed classes, fork only for large changes | U1–U7 |
| ChatGPT apps | System colours and system fonts; no custom gradients; monochrome outlined icons | Brand accent on primary buttons, icons and inline imagery | O1–O2 |

**Apple: design principles are back, and they argue against decoration.** On 2026-06-08 the HIG reintroduced a principles page (Purpose, Agency, Responsibility, Familiarity, Flexibility, Simplicity, Craft, Delight). Two lines matter for generated UI: "Simplicity isn't minimalism. Aim for a focused, useful experience that keeps the important things close by and lets the others fall away" and "Don't mistake delight for decoration." `[vendor]` A2

**Apple: Liquid Glass is a control layer, not a look.** "Don't use Liquid Glass in the content layer"; "Use Liquid Glass effects sparingly… Limit these effects to the most important functional elements in your app." Use the regular variant where text sits on glass; use the clear variant only over rich media, and "if the underlying content is bright, consider adding a dark dimming layer of 35% opacity." `[vendor]` A4

**Apple: glass got turned down in 2026.** WWDC26 added a user setting that takes Liquid Glass from full to near zero, plus legibility changes visible even at zero: less diffusion under elements, floating bars that raise contrast when content scrolls beneath, darker edges, sharper icons. The slider is from a keynote account; the legibility list is from the same secondary source. `[converged]` A10, A11, A12

**Apple: colour on the button plate, not the glyph.** "To emphasize primary actions, apply color to the background rather than to symbols or text… Refrain from adding color to the background of multiple controls." Custom colours need light, dark and increased-contrast variants "even if your app ships in a single appearance mode." `[vendor]` A5

**Apple: brand goes into content.** From the 2026-09-09 Branding update: "Apply your app's accent color judiciously… consider moving it into the content layer, where it scrolls beneath Liquid Glass controls"; "use a custom font for headlines and subheadings while using system fonts for body copy and captions"; "Ensure branding always defers to content"; "Avoid using a launch screen as a branding opportunity." `[vendor]` A3

**Apple: menu icons were walked back.** macOS 26 Tahoe put icons on most menu items. In macOS 27 they are largely gone, and the HIG now says "Use menu item icons sparingly and with purpose… provide icons for all menu items in a group, or none of them." The same rule applies to any list or menu an agent builds on any platform. `[converged]` A6, A10, A11

**Apple: the opt-out ends.** `UIDesignRequiresCompatibility` (which kept the pre-glass look) "is ignored when you build for iOS 27 or later". Secondary sources report App Store uploads will require the 27 SDKs from April 2027. `[vendor]` for the key, `[practice]` for the date. A8, A12

**Material 3 Expressive: the research numbers, with their scope.** 46 studies, more than 18,000 participants. Expressive design was preferred "by people of all ages", "up to 87%" among 18-to-24-year-olds. Eye tracking found key elements such as the Send button up to 4× faster, and 45-plus users performed "on par with their younger counterparts" in fixation time. Brand perception: subculture +32%, modernity +34%, rebelliousness +30%. Google's own caveat: "a strong minority of users preferred calmer, less intense versions", and some expressive variants (album-art playlist, label-less email actions) hurt usability. All of this is Google measuring Google's apps. `[measured]` (vendor-run) G1

**Material motion: springs replace durations.** Two schemes: expressive ("overshoots the final values to add bounce", for most situations) and standard ("minimal bounce… for utilitarian products"). Tokens are spatial or effects, each fast, default or slow, e.g. `md.sys.motion.spring.fast.spatial`. Springs come as tokens on Compose and Android Views; web gets a conversion spec only. `[vendor]` G3

**Material on the web is frozen.** "Material Web Components are currently in maintenance mode… Material 3 Expressive is not implemented on Web." An agent building a web app has no current Material implementation to follow; Angular Material differs from the guidelines. `[vendor]` G5

**Fluent 2: brand colour stays small.** Three palettes: neutral, shared, brand. Shared (semantic) colours: "Don't use them for decoration." Brand colours: "Avoid overusing brand colors or using them on large surfaces." Radius is "4 pixels by default… smaller than 32 pixels… 2 pixels… large and extra-large… 8 pixel and 12 pixel". Shadows are key plus ambient. A product brand is a 16-step ramp passed to `createLightTheme` / `createDarkTheme` (`BrandVariants`, keys 10 to 160). `[vendor]` M1, M3, M4, M6

**Carbon: roles never move between themes.** Four themes (White, Gray 10, Gray 90, Gray 100). "Tokens are universal and never change across themes"; "Roles cannot be changed between themes." This is the rule that lets one component tree carry several looks. `[vendor]` C5

**Carbon for AI: special styling only marks AI.** An AI label plus an explainability popover; light, glow and gradient effects identify AI instances, with a "limited and subtle" spread. "Don't use the Carbon for AI styling as decoration." `[vendor]` C4

**Carbon is moving to OKLCH.** v11.122.0 (2026-12-02) contains an initial v12 theme-generation pipeline in OKLCH. Tailwind and shadcn already default to OKLCH. `[converged]` C6, W1, H1

**Shopify: the rejection list is a character budget written in negatives.** Built for Shopify rejects apps where "primary buttons are a completely different color than Polaris, such as green or purple"; "A serif or script font is used for the majority of content"; body size or spacing differs significantly from the admin; "an app has a black background"; "some items feature icons while others do not"; content is not in admin-like cards; an app uses "the Shopify Sidekick icon and/or a color similar to Shopify's magic purple color to denote an AI related feature". Also rejected: unrelated attention animation ("an 'Upgrade to Pro' button wiggles"), red for anything but errors or destructive actions, auto-opening modals, guilt-trip CTAs. `[vendor]` S2

**Shopify: where brand goes.** "Branding can set your app apart from others, but over-branding sets it apart from Shopify. We recommend expressing your brand with a light touch. Imagery and illustration styles are great and non-disruptive ways to do this." `[vendor]` S1

**Shopify: Polaris React is archived.** The `Shopify/polaris` repository is archived and described as "React implementation (Deprecated)"; its last push was 2026-09-11. New admin UI uses Polaris web components loaded from Shopify's CDN (`s-page`, `s-section`, `s-card`, `s-button`). An agent that reaches for `@shopify/polaris` React is a year behind. `[vendor]` S4, S7

**Atlassian: constraints by tier and by slot.** Three tiers (Core, Platform, App). The Panel component is built from slots, framed as "constraints foster creativity". Icons use a 1.5px stroke to match Atlassian Sans. AMP (Agentic Multiplayer Protocol) reserves a hexagonal avatar for agents, so people can tell agent actors from human ones. `[vendor]` T3, T5

**GOV.UK: v6 rebuilt the colour and type foundations.** GOV.UK Frontend v6.0.0 (February 2026) takes its web palette from the brand guidelines and replaces the type scale: 14px removed, body 19px at all sizes, the 24px step becomes 21px on small screens. Later releases added a generic header (v6.3), an interruption panel and `inverse-text` (v6.4), Feedback and Language navigation as Trial components (v6.5), and v6.6 in October 2026. `[vendor]` U1, U3, U4, U6

**GOV.UK: name colours by function, never by hex.** Functional colours include text `#0b0c0c`, link `#1a65a6`, focus `#ffdd00` (only for focus), brand `#1d70b8`, error `#ca3535`, success `#0f7a52`. "Do not copy the specific hexadecimal (hex) colour values. For example, use `govuk-functional-colour("brand")` rather than `#1d70b8`." And the reverse: for a red that is not an error, use `govuk-colour("red")`, not the error function. `[vendor]` U2

**ChatGPT apps: the tightest budget of all.** "Partners can add branding through accents, icons, or inline imagery, but should not redefine system colors"; "Avoid custom gradients or patterns"; "Don't use custom fonts, even in full screen modes." Brand accent belongs on primary buttons; icons are monochrome and outlined; ChatGPT shows the app's logo itself. The `@openai/apps-sdk-ui` kit is built on Radix and Tailwind 4. `[vendor]` O1, O2

**Across platforms: the 2026 rule set converges.** Apple, Fluent, Shopify, Carbon and OpenAI independently say: accent colour on a few primary actions only, never on large surfaces; semantic colours only for meaning; brand expressed through content, imagery and headline type rather than chrome; special AI styling only where it marks AI, and never the host's own AI colour. `[converged]` A3, A5, M1, S1, S2, C4, O1

### 2.2 Tokens

**DTCG 2025.10 is the first stable token format.** Published 2025-10-28 as a final Community Group report: "not a W3C Standard nor on the Standards Track", but "considered stable". Format, Color and Resolver modules shipped together. Files use `.tokens` or `.tokens.json`, media type `application/design-tokens+json`. `[spec]` D1, D2, D3

**DTCG shape.** Tokens carry `$value`, `$type`, optional `$description`, `$deprecated`, `$extensions`; groups can `$extends`; aliases use `{group.token}` (JSON Pointer is also allowed). Types: `color`, `dimension`, `fontFamily`, `fontWeight`, `duration`, `cubicBezier`, `number`, plus composites `strokeStyle`, `border`, `transition`, `shadow`, `gradient`, `typography`. A colour is an object, as in the spec's own example `{"colorSpace": "srgb", "components": [0, 0, 0], "alpha": 0.5, "hex": "#000000"}`; `colorSpace` takes the CSS Color 4 spaces, so OKLCH and Display P3 are first-class and `hex` is an optional fallback. A dimension is also an object: `{"value": 0.5, "unit": "rem"}`. `[spec]` D1

**DTCG Resolver handles themes.** Sets, modifiers (for example light/dark/high-contrast, or brand) and contexts, applied in a declared `resolutionOrder`. This is the standard way to express "same token names, different values per theme", which is exactly Carbon's roles rule. `[spec]` D3

**DTCG adoption is partial 13 months on.** A secondary survey found only Terrazzo claiming full support (parser 2.0.0, 2026-03-17). Style Dictionary added DTCG colour in 5.3.0 (2026-02-09), then dimension and duration, and its own docs still say it "does not have full support yet". Figma imports DTCG but accepts 2 of 14 colour spaces (sRGB and HSL), so OKLCH tokens do not survive the trip. Tokens Studio support is opt-in; Penpot's is disputed. `[practice]` for the survey, `[vendor]` for the Style Dictionary line. D4, D5

**Tailwind v4: theme variables are the token layer.** `@theme` namespaces: `--color-*`, `--font-*`, `--text-*`, `--radius-*`, `--shadow-*`, `--breakpoint-*`, `--spacing`. Reset a namespace with `--color-*: initial`, or the whole default theme with `--*: initial`. Use `@theme inline` when a theme variable references another variable, so the utility gets the value and not a broken reference; `@theme static` emits every variable even if unused. `[vendor]` W2

**Tailwind v4 defaults, which are also its fingerprint.** OKLCH P3 palette (e.g. `--color-indigo-500: oklch(58.5% 0.233 277.117)`); `--spacing: 0.25rem` (a multiplier: `p-4` is 1rem); radius xs .125rem, sm .25, md .375, lg .5, xl .75, 2xl 1, 3xl 1.5, 4xl 2rem; `shadow-sm` is `0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)`; `tracking-tighter` is -0.05em; the font stack is the system UI stack. `[vendor]` W1, W2, W4

**Tailwind 2026 releases.** v4.2 (February 2026) added four neutrals, `mauve`, `olive`, `mist` and `taupe` ("for when gray, zinc, neutral, stone, and slate have somehow failed you"), and a webpack plugin. v4.3 (2026-05-08) added scrollbar utilities, more logical properties and `font-features-*`. `[vendor]` W3

**shadcn/ui theme anatomy.** Tokens come in background/foreground pairs (`--primary` / `--primary-foreground`). The stock neutral theme: `--radius: 0.625rem`; `--background: oklch(1 0 0)`; `--foreground: oklch(0.145 0 0)`; `--primary: oklch(0.205 0 0)`; `--secondary`, `--muted`, `--accent` all `oklch(0.97 0 0)`; `--border: oklch(0.922 0 0)`; `--ring: oklch(0.708 0 0)`; `--destructive: oklch(0.577 0.245 27.325)`; `--chart-1: oklch(0.646 0.222 41.116)`. Radius steps are derived: sm ×0.6, md ×0.8, lg ×1, xl ×1.4, 2xl ×1.8, 3xl ×2.2, 4xl ×2.6. `[vendor]` H1

**shadcn base colours in 2026.** Neutral, Stone, Zinc, Mauve, Olive, Mist, Taupe: the four new Tailwind neutrals were added as base colours. `[vendor]` H1, H5

**shadcn styles: eight, and a style is geometry, not colour.** Vega, Nova, Maia, Lyra, Mira were known; 2026 added Luma (2026-03-31, "Rounded geometry. Soft elevation. Breathable layouts. Inspired by macOS Tahoe, minus the glass"), Sera (2026-04-16, "serif headings with sans-serif body text, uses square corners, uppercase tracking, and underlined controls") and Rhea (2026-05-26, "A more compact Luma"). The shadcn skill says the style "decides geometry the CSS variables can't reach: control padding, density, how rounded and how raised the components are". `[vendor]` H4, H6, H7, H10

**shadcn: never change `--spacing` to make things compact.** Rhea exists because "`--spacing` is a multiplier. Changing it would change what familiar utilities mean across your app. `p-2`, `w-4`, and `m-16` would no longer mean the same size." Density belongs in component sizes, not the spacing unit. `[vendor]` H10

**shadcn primitives: Base UI is the default.** From 2026-07-02 new projects use Base UI (then 1.6.0, over 6M weekly downloads; on shadcn/create users had been picking Base UI over Radix about 2 to 1). Radix stays supported; React Aria became a third base on 2026-07-17. Base UI 1.0 shipped 2025-12-11 with 35 components under `@base-ui/react`; Radix is maintained by WorkOS and has slowed. `[vendor]` H12, H13, R1, R3, R4

**shadcn CLI v4 and after.** CLI v4 (2026-03-06) shipped the agent skill, `--preset` codes and `--dry-run` / `--diff` / `--view`; current CLI is 4.23.0. Later: `shadcn apply` (April), `shadcn eject` (2026-05-31), a standalone `cn` package (2026-09-03), a Questionnaire component (2026-08-05), and AI Elements additions Trace and Code Block (2026-10-14). `[vendor]` H5, H9, H11, H14, H15, H16

**shadcn skill: the customisation rules an agent should obey.** `className` is for layout, not colour or typography; use semantic tokens, never raw palette classes like `bg-blue-500`. Customise in order: an existing variant, then `className`, then a new `cva` variant. Switching presets supports overwrite, partial (`--only theme,font`), merge and skip. `[vendor]` H2, H3

**shadcn skill: the `text-*` collision.** "Turn every typography token into a `type-*` utility. Don't use `--text-*` theme keys for this, because `cn()` treats unknown `text-*` classes as colors and drops whichever comes first when one sits next to `text-muted-foreground`." This is a silent bug that strips a font size or a colour. `[vendor]` H4

**shadcn skill: control heights move together.** "When the button height changes, change the field controls to match, or forms misalign." In base-nova the default is 32px (`h-8` in `button.tsx` and `input.tsx`). `[vendor]` H4

### 2.3 Design context files and servers for agents

**Google DESIGN.md is at 0.5.0.** Releases 0.4.0 (2026-07-27), 0.4.1 (2026-11-06), 0.5.0 (commit 2026-12-09). Section order: Overview, Colors, Typography, Layout, Elevation & Depth, Shapes, Motion & Micro-interaction, Voice & Content Strategy, Components, Do's and Don'ts. "Sections can be omitted… but those present should appear in the sequence listed." `[spec]` G7

**DESIGN.md 0.5 additions.** A Motion section with purpose-named tokens (`state-change`, `surface-enter`, `surface-exit`, each with `duration`, `delay`, `timingFunction`); the spec's example sets `state-change` 100ms ease-out, `surface-enter` 250ms `cubic-bezier(0.2,0,0,1)`, `surface-exit` 150ms `cubic-bezier(0.3,0,1,1)`, and asks to honour `prefers-reduced-motion` and animate only `transform` and `opacity`. A Voice & Content Strategy section. Grouped tokens: `light` and `dark` sub-maps (or `sm` / `lg`), flattened to dot paths, nested up to 20 levels. External references as `@path#fragment` code spans, resolved on demand and checked by a `broken-ref` lint rule. An `omitted` key to declare sections left out on purpose. DTCG export and `--format css-vars`. `[spec]` G7

**DESIGN.md's own example carries a current tell.** The spec's running example, "Daylight Prestige", uses a clay tertiary `#B8422E`, the warm-accent default the v4 skill already lists. An agent copying the example copies the tell. `[spec]` G7, cross-checked with v4 tells.md

**Atlassian measured DESIGN.md against its MCP server.** Same task (a login screen), four context setups. `[measured]` (vendor-run, one task, small run count) T1

| Context given | Design-system coverage | Tokens used | Time | Turns |
| --- | --- | --- | --- | --- |
| No context | ~5% | 4.20M | 6m19s | 43 |
| ADS MCP server | ~80% | 3.75M | 5m01s | 35.1 |
| ADS skill | ~80% | 4.43M | 5m23s | 36 |
| DESIGN.md only | ~30% | 7.21M | 6m46s | 45.3 |

Atlassian's reading: DESIGN.md "required ~92% more tokens, took longer to produce results, and had ~2.7x the variance in token consumption between runs", and "was more likely to re-create components rather than use the existing system". They call the results not conclusive. Their DESIGN.md is 80 KB, about 19,800 tokens (about 10,700 without front matter), distilled from about 2.5 MB of guidance the MCP server serves on demand. T1

**Where Atlassian says DESIGN.md wins.** Art direction, quick prototyping, interop with design tools, and customer theming of a common library. At Team '26, Figma Make with their DESIGN.md "turned the generated interface from generic 'slop' to something recognizably Atlassian", and "the high-level guidance and specs in the file are perfect for customising a common library like Tailwind and Shadcn, to generate UI from scratch." `[vendor]` T1

**Atlassian's structured MCP content, measured.** Against agents with no MCP, ADS MCP with structured content produced "4.9% more accurate code", "11% fewer errors", finished "34% faster", used "16% fewer tokens" and "26% fewer tool calls"; a separate headline figure is a "52% accuracy improvement in AI calls". Schemas live in TypeScript next to the components, and AI skills keep the docs in step. Public endpoint `https://mcp.atlassian.com/v1/ads/public/mcp` (package `@atlaskit/ads-mcp`), plus llms.txt and lint rules. `[measured]` (vendor-run) T2, T3, T4

**Carbon MCP spends context carefully.** The carbon-builder skill "lazy-loads only the Carbon guidance needed for the current task"; tools retrieve in steps; prompt templates ask the model "not to restate or summarize tool output". Their worked contrast: "Build me a Carbon dashboard" retrieves broadly and "generates files you did not ask for"; "Build a Carbon React v11 page with a UI Shell header and a three-tile grid. Output only App.jsx and styles.scss" "stops when the named files are done". `[vendor]` C1, C2

**Figma: the canvas is now agent-writable.** `use_figma` opened the canvas to agents (2026-03-24) and Figma's own agent followed (2026-05-20). Figma's framing: "As AI makes it easier to generate designs, the risk is shipping something average." `[vendor]` F1, F2

**Figma MCP as context.** Remote server at `https://mcp.figma.com/mcp`. `get_design_context` returns code for a selection, "by default… React and Tailwind"; `get_variable_defs`, `get_screenshot`, `get_metadata`, `search_design_system` and `get_libraries` give tokens, a visual target and library search; Code Connect tools map Figma components to code components. `[vendor]` F3, F4

**Figma's own design-to-code rule: output is a reference.** Adapt it to the project stack; reuse existing components and tokens instead of the generated markup; at nodes with Code Connect mappings, use the mapped component; treat the screenshot as the visual target; use the exact assets the server returns. `[vendor]` F5, F6

**Storybook MCP serves the component manifest.** Docs tools (list and show components) read a generated manifest; other tools run tests and create reviews. Storybook recommends its skills over the MCP server for most setups. `[vendor]` K1

**Most big systems now ship an agent channel.** A July 2026 survey lists as "AI-native" Ant, Atlassian, Carbon, Chakra, Coinbase CDS, daisyUI, HeroUI, Nuxt UI, PatternFly, Primer, React Spectrum S2, Salesforce, shadcn and Polaris; as "invested" Cloudscape, Mantine, MUI, Fluent and Nord. Channels are MCP servers, skills (some served from `/.well-known/skills/`), llms.txt with markdown twins of each docs page, and lint rules; Code Connect and editor rule files are often absent. Fluent has no public MCP for React (maintainer, 2026-02-25). `[practice]` K2, K3, M5

### 2.4 Moving off a library default without breaking the system

**What gives stock shadcn away (observed).** The dashboard-01 block (X1): "Acme Inc." placeholder, neutral greys from the stock theme, near-black primary `oklch(0.205 0 0)`, every card with the same `0.625rem`-derived radius and soft gradient, chart colours from `--chart-1..5` (orange `oklch(0.646 0.222 41.116)` first), `ring-1 ring-foreground/10` card outlines, lucide icons at one size, Geist or Inter. Any three of these together read as untouched shadcn. `[practice]` (observed) X1, H1, P1

**A non-default style can still be a default.** The Sera preset (X2: Playfair Display headings, Noto Sans body, taupe, radius none, tracked uppercase labels, underlined controls) is one click on shadcn/create and contains two items from the v4 skill's tell list, Playfair Display and tracked ALL-CAPS labels, on a warm taupe neutral close to the listed cream-paper tell. Picking a style or preset is a starting geometry, not a direction. `[practice]` (observed) X2, X3, H7

**Changing the primary colour is not a retheme.** "If I simply imported the components and changed the primary colour, the result would still look like shadcn with a blue accent." The fix was an idempotent script, re-run after every registry add, that rewrites the registry's conventions: `rounded-xl`, `rounded-lg`, `rounded-md` to `rounded-sm`; `ring-1 ring-foreground/10` to `border border-border`; focus-visible rings to one `focus-ring` utility; `shadow-xs/sm/md` removed; `shadow-xl` to `shadow-lg`. Tokens live in an unlayered `tokens.css`, `theme.css` maps them with `@theme inline`, and vendored variant files record the version they came from (`shadcn@4.23.0`) so upstream changes are merged on purpose. `[practice]` P1

**Supabase: one product colour, three roles.** Built on shadcn/ui, Tailwind, lucide and react-hook-form, Supabase splits its accent: `--primary` is ink ("darkened to meet WCAG AA for normal text" in light mode, bright in dark); `--primary-solid` is "the deeper fill for primary buttons", darker than `--primary` in dark mode "so buttons do not read as lime"; `--primary-bright` is for "focus rings, selected controls, and other interactive chrome". `brand-default` stays the fixed Supabase green, only on explicitly branded surfaces. `[vendor]` P4, P5, P7

**Semantic aliases make sub-brands cheap.** Mesh maps `--primary: var(--lake-600)` and swaps sub-brand themes without touching components. Astrocade "customized heavily" and found "tight tokens and clear component boundaries matter more than total coverage". `[practice]` P2, P3

**shadcn's own path from a DESIGN.md to a themed kit.** Init with the closest preset; `add --all`; grep the DESIGN.md headings, then read front matter, Do's and Don'ts, Iteration Guide and Known Gaps in full; map tokens into the Tailwind CSS file ("Keep hex values when the DESIGN.md gives hex. Don't convert them to OKLCH"); pin each radius step in `@theme inline` instead of relying on the `--radius` multipliers ("A DESIGN.md radius scale rarely fits"); set shadows and fonts; make `type-*` utilities; edit `cva` variants; move control heights together; turn each Don't into a check; build a design-system page to look at everything at once. `[vendor]` H4

**GOV.UK's extension ladder generalises.** Start with override classes (spacing, font size, width); then your own classes with an `app-` prefix (`.app-interruption-card .govuk-button`); fork and rename a component only for large changes, and re-check accessibility when you do. The same ladder fits shadcn: variant, then `className` for layout, then a new `cva` variant, then eject. `[converged]` U5, H3, H11

## 3. Methods an agent can run

### 3.1 Read the platform's budget before choosing a direction

1. Decide where the UI will live: a native Apple or Android app, inside a host (Shopify admin, ChatGPT, Atlassian, Microsoft 365), a government service, or the open web.
2. If it is a host or a platform with a published budget, write its constraints into the brief before any direction work, using the table in 2.1. The direction then works inside them: in Shopify, character goes into imagery and illustration; in ChatGPT, into the accent on primary buttons and inline imagery; on Apple, into content-layer colour and headline type.
3. If it is the open web, there is no platform budget. Do not import one: no Liquid Glass, no Material Expressive shape morphs, no Fluent radii unless the product is in that family.

### 3.2 Find the richest design context, in this order

1. A design-system MCP server or skill (`@atlaskit/ads-mcp`, Carbon MCP, Polaris MCP, `@react-spectrum/mcp`, Storybook MCP, shadcn skill). It returns real components and imports, which is what kept Atlassian's agents from re-creating components.
2. Figma via MCP when a file exists: `get_design_context` plus `get_screenshot` for the target, `get_variable_defs` for tokens, Code Connect for which component to import.
3. `DESIGN.md` (and any `@`-referenced files) for intent, tokens and Don'ts.
4. Token files (`*.tokens.json`, `tokens.css`, `@theme` blocks), the component folder and two shipped screens.
5. With a server and a DESIGN.md both present: components and imports from the server; direction, voice and Don'ts from the DESIGN.md.

Ask the server precise questions and name the output files and a stop condition (Carbon's pattern). Do not dump an 80 KB DESIGN.md into every turn when a server can answer the one question.

### 3.3 Detect an untouched library default

Run on a Tailwind or shadcn project. Three or more hits, with no `DESIGN.md` explaining them, means the look is the kit's, not the product's.

```bash
# Stock shadcn theme values
grep -rnE -- '--radius:\s*0\.625rem|oklch\(0\.205 0 0\)|oklch\(0\.646 0\.222 41\.116\)|oklch\(0\.708 0 0\)' --include='*.css' .
# Registry conventions left as shipped
grep -rnE 'ring-1 ring-foreground/10|shadow-xs|rounded-xl' --include='*.tsx' components/ui | wc -l
# Placeholder content and stock fonts
grep -rnE 'Acme Inc|Geist|Inter\b' --include='*.tsx' --include='*.ts' --include='*.css' . | head
# Preset fonts that are themselves tells (Sera, Maia and friends)
grep -rnE 'Playfair Display|Instrument Serif|Fraunces|tracking-widest uppercase' --include='*.tsx' --include='*.css' .
# Tailwind stock accent used as brand
grep -rnE '(bg|text|ring)-(indigo|violet)-(500|600)' --include='*.tsx' . | wc -l
```

Also check the `components.json` `style` and `baseColor`: any of the eight styles with any base colour and no other change is still a default.

### 3.4 Retheme shadcn and Tailwind without breaking the kit

1. **Tokens first.** Keep shadcn's semantic names and background/foreground pairs; change values. Put raw values in one unlayered `tokens.css`; map them in `@theme inline`. Reset the Tailwind palette (`--color-*: initial`) if raw palette classes keep leaking into components.
2. **Split the accent into roles** where one colour cannot do every job: ink for text and links (meets 4.5:1 on its surface), a solid plate for primary buttons, a bright variant for focus and selection, and a fixed brand colour kept for branded surfaces only (Supabase pattern).
3. **Pin the radius scale** step by step in `@theme inline` instead of only changing `--radius`; keep child radius no larger than its parent's.
4. **Replace the registry's conventions, not just colours**: one script that rewrites radius classes, `ring-1 ring-foreground/10` outlines, focus rings and shadow sizes, idempotent, run after every `shadcn add`. Record the upstream version in vendored files.
5. **Typography as `type-*` utilities**, never `--text-*` keys, so `cn()` keeps both the size and the colour.
6. **Density through component sizes**, never `--spacing`. Change button and field heights together.
7. **Add variants with `cva`**; keep `className` for layout.
8. **Build one page with every component and state** and look at it in light and dark before building screens.
9. **Turn each Don't into a check** (a grep or a rendered assertion) so the theme does not drift back.

### 3.5 Write a DESIGN.md that works for both people and agents

1. Keep the v4 prose intent (direction, why) and add Google-format YAML front matter so tools can lint and export it: `colors` (with `light` / `dark` groups if needed), `typography`, `rounded`, `spacing`, `motion`, `components`.
2. Use Google's section order so external tools parse it; put the v4 sections (Decisions, History) after Do's and Don'ts, or in a referenced file.
3. Name motion tokens by purpose (`state-change`, `surface-enter`, `surface-exit`), not speed.
4. Keep it short and point outward: `@components/button.html#button-primary`, `@tokens.json`. Atlassian's 80 KB file cost ~19,800 tokens per load.
5. Declare intentionally missing sections in `omitted` instead of leaving gaps.
6. Do not start from the spec's "Daylight Prestige" example values.

### 3.6 Extend a system you do not own

Climb the ladder only as far as the change needs: existing variant or override class; your own prefixed class or `cva` variant; a new token in the system's naming; fork or eject with a new name. Never edit the system's own tokens to get a one-off look, and never reuse a semantic token for a meaning it does not have (GOV.UK's red vs error rule; Fluent's "Don't use them for decoration").

### 3.7 Exchange tokens with other tools

Export DTCG 2025.10 when tokens must travel (DESIGN.md can export it). Keep OKLCH in the source, and include `hex` in each colour object, because Figma imports only sRGB and HSL. Do not assume Style Dictionary reads every DTCG type yet; Terrazzo is the most complete parser.

## 4. Traps and anti-patterns

- **"We picked Luma / Sera / Maia, so the design is done."** A style is geometry. Sera's showcase preset in particular ships Playfair and tracked caps, both current tells, on taupe. H6, H7, X2
- **Changing only `--primary`.** The kit's radius, ring outline, shadow and chart palette still identify it. P1, X1
- **Shrinking `--spacing` for density.** It changes the meaning of every spacing utility in the app. H10
- **`--text-*` theme keys for a type scale.** `cn()` drops a class silently. H4
- **One button height changed alone.** Forms misalign. H4
- **Converting a DESIGN.md's hex to OKLCH on import.** The shadcn skill says keep hex; conversion invites rounding drift between design and code. H4
- **Liquid Glass or backdrop blur on the web or in a content layer.** Apple restricts glass to controls and turned it down in 2026; on the web it is a borrowed effect. A4, A10
- **Material Expressive on the web.** Google does not implement it there; there is no current Material Web to follow. G5
- **Icons on some menu items but not others**, or on every item by habit. Apple and Shopify both reject the mixed case. A6, S2
- **AI styling as decoration**, or the host's AI colour on your AI feature (Shopify's magic purple and Sidekick icon). Carbon permits glow and gradient only to mark AI. C4, S2
- **Brand colour on large surfaces or on several controls at once.** Apple, Fluent and Shopify all say no. A5, M1, S1
- **Hard-coding a system's hex values.** GOV.UK says use the function name; any system with themes breaks when hex is copied. U2, C5
- **Custom fonts inside ChatGPT or for Shopify admin body text.** Both are explicit rejections. O1, S2
- **Pasting `get_design_context` output as final code.** It is React plus Tailwind by default and ignores your components unless Code Connect maps them. F4, F5
- **Loading a huge DESIGN.md as the only context when a server exists.** Atlassian saw ~92% more tokens and components re-created. T1
- **Reaching for Polaris React or Material Web.** One is archived, the other in maintenance. S7, G5
- **Treating the M3E preference numbers as universal.** They are Google's studies of Google apps, and a strong minority preferred calmer versions. G1

## 5. What changed in 2026

| Date | Change | Key |
| --- | --- | --- |
| 2026-02 | GOV.UK Frontend v6.0.0: new palette from the brand, new type scale, body 19px | U6 |
| 2026-02 | Tailwind v4.2: mauve, olive, mist, taupe neutrals | W3 |
| 2026-02-09 | Style Dictionary 5.3.0 starts DTCG colour support | D5 |
| 2026-03-06 | shadcn CLI v4: agent skill, preset codes, dry-run and diff | H5 |
| 2026-03-17 | Terrazzo parser 2.0.0, full DTCG 2025.10 | D5 |
| 2026-03-24 | Figma canvas opened to agents (`use_figma`) | F1 |
| 2026-03-31 | shadcn Luma style | H6 |
| 2026-04-16 | shadcn Sera style (editorial, serif, uppercase) | H7 |
| 2026-05-08 | Tailwind v4.3 | W3 |
| 2026-05-20 | Figma agent | F2 |
| 2026-05-26 | shadcn Rhea style (compact Luma) | H10 |
| 2026-05-31 | `shadcn eject` | H11 |
| 2026-06-08 | WWDC26: HIG design principles; glass slider and legibility changes; macOS 27 drops most menu icons | A2, A6, A10 |
| 2026-06-15 | Atlassian publishes DESIGN.md and its MCP vs DESIGN.md test | T1 |
| 2026-07 | State of AI in Design Systems survey | K2 |
| 2026-07-02 | shadcn defaults to Base UI | H12 |
| 2026-07-17 | shadcn adds React Aria as a base | H13 |
| 2026-07-27 | DESIGN.md 0.4.0 | G7 |
| 2026-09-09 | Apple HIG Branding update (brand in the content layer) | A3 |
| 2026-09-11 | Polaris React repository archived | S7 |
| 2026-09-28 | Carbon MCP update with carbon-builder skill | C1 |
| 2026-10-14 | shadcn AI Elements: Trace, Code Block | H16 |
| 2026-10 | GOV.UK Frontend v6.6 | U1 |
| 2026-11-06 | DESIGN.md 0.4.1 | G7 |
| 2026-12-02 | Carbon v11.122.0 with first v12 OKLCH theme pipeline | C6 |
| 2026-12-09 | DESIGN.md 0.5.0: motion and voice sections, grouped tokens, `@` references, `omitted` | G7 |

The pattern: platforms moved toward legibility and restraint (Apple's principles and glass controls, Shopify's tighter rejection list, OpenAI's no custom fonts), while component kits moved toward offering more ready-made "looks" (eight shadcn styles, seven base colours). Ready-made looks make default output more varied on the surface and no more specific underneath.

## 6. Conflicts with the current skill (v4)

1. **"Untouched library default (stock shadcn, default Tailwind palette)" is too narrow.** SKILL.md line 38. A project that picked a shadcn style and base colour and changed nothing else is still a default, and some styles ship current tells. Suggested wording: a library default includes any shadcn style or preset, any Tailwind neutral, or a changed primary colour on otherwise stock components. Add the grep in 3.3 to `check`.
2. **The DESIGN.md template does not match Google's format.** `templates/DESIGN.md` is prose with sections Direction, Colour, Typography, Shape/depth/spacing, Motion, Voice, Do/Don't, Decisions, History, and no YAML front matter. Google 0.5 expects front matter tokens, a fixed section order and motion tokens; shadcn's skill and Atlassian's tooling read that format. Keep v4's prose-first intent but adopt the front matter and order (3.5).
3. **"Whose decision wins" has no slot for a design-system server or Code Connect.** In SKILL.md the project's design is "`DESIGN.md`, tokens, the component library, shipped screens". Atlassian's measurement says an MCP server or skill should rank above a DESIGN.md for building inside a system. Add the lookup order in 3.2.
4. **Motion guidance is web-curve only.** craft.md gives durations and `cubic-bezier(0.23, 1, 0.32, 1)`. On Android with Material, motion is spring tokens (expressive or standard), not durations. Add one line: on a platform with spring tokens, use them.
5. **Tells list: confirmations and one addition.** Glass as a look (tells.md line 31) is confirmed by Apple's own retreat. The font list already holds Playfair Display; add that the shadcn Sera preset and DESIGN.md's example palette ship these tells. Add mixed icons in a list or menu (Apple and Shopify both reject it). Add "host's AI colour on your AI feature" next to sparkle icons.
6. **No per-platform budget.** v4 has the expressive vs working surface split but nothing for hosted surfaces. Add the table from 2.1 as a reference so an agent knows that in ChatGPT or Shopify admin most of the direction work is not allowed.
7. **Shadow and radius guidance agrees** with Fluent's key-plus-ambient shadows and Apple's concentric thinking; no change needed. The shadcn skill's "keep hex, don't convert to OKLCH" on import sits beside v4's "colour roles in OKLCH": both hold, for different moments (author new palettes in OKLCH; do not convert someone else's hex).

## 7. Open questions

- Does Atlassian's DESIGN.md vs MCP result hold for other systems and tasks larger than a login screen? It is one vendor, one task and few runs; and Google 0.5's `@` references may close the gap by letting a DESIGN.md load detail on demand.
- Does a DESIGN.md plus a stock shadcn kit beat a DESIGN.md alone on "does not look AI-made"? Atlassian's Figma Make result suggests yes for recognisability; no blind test exists.
- Will Figma's DTCG import accept OKLCH? Until it does, OKLCH-first token pipelines lose precision on the way to design.
- Which shadcn style, if any, reads as least generated to reviewers in late 2026? Only observation so far (X1, X2), no comparison.
- Apple's April 2027 SDK requirement is reported by secondary sources citing a 2026-09-09 announcement; the primary text was not found.
- Polaris MCP's actual tools and the Stitch-side DESIGN.md docs (JS-rendered) were not reachable; Polaris and Stitch findings rest on the docs pages above.

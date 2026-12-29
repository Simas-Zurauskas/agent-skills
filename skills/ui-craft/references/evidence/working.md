# Evidence for working.md

One row per sourced claim, in the order the claims appear in `references/working.md`. "Saved copy" is a path
relative to the research archive. Notes are keyed as in the research notes: 04 by `D-nn`, 06 by letter and
number, 07 by short capitals, 01 by file name. Pages with no publication date in the saved copy say "live,
fetched 2026-12-12".
Rows keyed V01 to V07 point to notes in `references/research/2026-12-visual/`.

## What a working surface is for

| Claim | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Open on the task: navigation, main object, main action; no hero, marketing copy or decorative imagery | converged | Carried from v4; also Google's skill: "Content/workspace formats (news, blogs, docs, dashboards, tools, resumes) open directly into live content with zero marketing hero banner" | v4 rule (see "Carried from v4"); Google, gemini-frontend-design SKILL.md v1.0.0, 2026-11-10, https://github.com/google-gemini/demolab/blob/main/skills/gemini-frontend-design/SKILL.md | v4 report-2026-11 row 11; 01 google-gemini-frontend-design | `sources/A/google-gemini-frontend-design.md` |
| Familiar controls list; radio buttons instead of a select for 2 or 3 choices | converged | Carried from v4 | See "Carried from v4" | v4 02-model-labs (O2, O5); v4 01-vercel | v4 research notes |
| Density organised by alignment and grouping; distinctiveness from type, colour roles, spacing, states and wording, not re-invented controls | converged | Carried from v4 | See "Carried from v4" | v4 02-model-labs (O2, O5); v4 report-2026-11 row 11 | v4 research notes |
| Finish on a working surface is mostly invisible: "If most people don't immediately notice what changed, that's probably a good sign." A second team's coworker: "I can't tell what's different, but boy it feels good" (in the evidence only; the reference quotes Linear) | practice | Two product teams describing their own 2026 refreshes; no measurement | Linear, "A calmer interface for a product in motion", 2026-03-12, https://linear.app/now/behind-the-latest-design-refresh; AI Primer summary of the Claude designers' thread, 2026-10-30, https://www.ai-primer.com/creative/stories/claude-interface-design-system-overhaul | 04 D-10, D-76 | `sources/D/linear-calmer-interface.md`; `sources/D/anthropic-aiprimer-design-system.md` |

## The picture budget

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| On the home screens of six strong consumer apps a picture or colour field took 21 to 49% of the screen; the controls below stayed plain | practice | Store images, about ±3 points: Flighty 42, Opal 39, Harvee 33, Mercury Weather 32, Gentler Streak 31 and 49 (Health view), Day One 21 | Store images and a demo, 2026-12-28 | V05 f1 | `../research/2026-12-visual/05-apps.md` |
| The shares by job | practice | From those images, nine demo screens and judgement. No evidence was found that a pictorial home screen improves retention or speed | Store images and a demo, 2026-12-28 | V05 "The picture budget" | `../research/2026-12-visual/05-apps.md` |
| The picture changes with content or state | practice | Seen in Flighty, Tide Guide, Mercury Weather, Apple Sports; the test itself is judgement | Store images and a demo, 2026-12-28 | V05 f2 | `../research/2026-12-visual/05-apps.md` |
| 4.5:1 against the brightest pixels behind the text | practice | The demo used the brightest 1%; the ratio is WCAG's (`floor.md`) | Store images and a demo, 2026-12-28 | V05 values | `../research/2026-12-visual/05-apps.md` |
| A still picture can be met daily, a long animation cannot | practice | Judgement, from Family and NN/g on frequency | Store images and a demo, 2026-12-28 | V05 f7 | `../research/2026-12-visual/05-apps.md` |
| Dense tools take their richness from the object | practice | Final Cut, Pixelmator and Linear, from images and Linear's home page | Store images and a demo, 2026-12-28 | V05 f3 | `../research/2026-12-visual/05-apps.md` |
| One scene with states | practice | One demo | Store images and a demo, 2026-12-28 | V05 f10 | `../research/2026-12-visual/05-apps.md` |
| A review of 58 studies: irrelevant details lowered learners' scores | measured | More than 7,500 students; read as a search extract only. A later paper reports that the review found no overall effect from pictures alone | WSU, "Seductive details inhibit learning", 2020-03-19, https://news.wsu.edu/2020/03/19/seductive-details-inhibit-learning/; Frontiers in Psychology, 2024, https://www.frontiersin.org/articles/10.3389/fpsyg.2024.1393113/full | V05 WSU, FRONT | `../research/2026-12-visual/05-apps.md` |
| A meta-analysis of 33 samples: pleasant colour and faces on the learning objects helped | measured | Retention d = .39, comprehension d = .32; search extract only | Brom et al., author's copy, https://artemis.ms.mff.cuni.cz/main/papers/emodesign_manuscript_1rev_180928_FINAL_norev.pdf | V05 BROM | `../research/2026-12-visual/05-apps.md` |
| Key elements found up to four times faster in expressive layouts; scattered album art scored worse; removing labels hurt | measured | 46 studies, more than 18,000 people; Google measuring its own design system | Google Design, Expressive Material research, https://design.google/library/expressive-material-design-google-research | V05 GOOG | `../research/2026-12-visual/05-apps.md` |

## Two layers

| Claim | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Two layers: "the UI layer, which serves as the global navigation, and the content layer"; "the content layer is the best opportunity to express your brand identity"; move colour out of bars into the scroll view; tint for primary actions and the selected tab; logo off the navigation bar | vendor | iOS, Apple's WWDC26 talk 251, transcript checked | Apple, "Communicate your brand identity on iOS", WWDC26, 2026-06-08, https://developer.apple.com/videos/play/wwdc2026/251/ | 04 D-32 | `sources/D/apple-wwdc26-251-communicate-brand-identity.md` |
| "If you've customized your bars, now's the time to clean them up. We've all added extra backgrounds or borders"; "hierarchy should be expressed through layout and grouping", not decoration | vendor | Apple platforms, WWDC25 talk 356 | Apple, "Get to know the new design system", WWDC25, 2025-06, https://developer.apple.com/videos/play/wwdc2025/356/ | 04 D-31 | `sources/D/apple-get-to-know-design-system.md` |
| Linear's 2026 refresh: sidebar "a few notches dimmer"; "removes unnecessary visual treatments like colored team icon backgrounds" | vendor | Linear's own product | Linear, "A calmer interface for a product in motion", 2026-03-12, https://linear.app/now/behind-the-latest-design-refresh | 04 D-10 | `sources/D/linear-calmer-interface.md` |
| Notion: "The sidebar was getting far too crowded. So we organized it into four new tabs" | vendor | Notion 3.4 release notes | Notion, Releases 2026-03-26, https://www.notion.com/releases/2026-03-26 | 04 D-29 | `sources/D/notion-releases-3-4-sidebar.md` |
| Nothing OS 5: Geist "becomes the system typeface"; dot-matrix used "more intentionally, where it can define character rather than compromise readability" | vendor | Nothing's own design post | Nothing, "Nothing OS evolution", 2026-08-25, https://nothing.community/d/61774-nothing-os-evolution | 04 D-46 | `sources/D/nothing-community-os5-design-evolution.md` |
| The three refreshes above, plus Claude's toned-down colours, together: quieter chrome across design-led products in 2026 | converged | Four employers; product UI, not marketing sites | As the rows above; Claude row as in the first section | 04 D-10, D-29, D-46, D-76 | As above |

## Novelty by frequency

| Claim | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| "Every product has a novelty budget"; Dia spends it on Chat and is familiar elsewhere | vendor | The Browser Company on its own product | Charlie Deets, "The strategy behind Dia's design", 2025-06-17, https://browsercompany.substack.com/p/the-strategy-behind-dias-design | 04 D-57 | `sources/D/browsercompany-strategy-behind-dia-design.md` |
| Delight potential "increases as the frequency of feature usage decreases"; unpolished rare features are "like going to a fancy restaurant but finding it has a dirty bathroom" | practice | One designer's account of Family | Benji Taylor, "Family Values", 2024-07-08, https://benji.org/family-values | 04 D-50 | `sources/D/family-family-values.md` |
| The rank-by-frequency rule, as a whole | converged | Two employers (The Browser Company, Family) | As the two rows above | 04 D-57, D-50 | As above |
| Arc: 5.52% of DAUs use more than one Space regularly, 4.17% use Live Folders, 0.4% Calendar Preview on Hover; Dia's chat with tabs and personalization used by 40% and 37% of DAUs; "novelty tax" | measured | The company's own usage data, reported by the company, 2025 | Josh Miller, "Letter to Arc members 2025", 2025-05-26, https://browsercompany.substack.com/p/letter-to-arc-members-2025 | 04 D-56 | `sources/D/browsercompany-letter-to-arc-members-2025.md` |
| One habit app gives its checkbox 3D, sound and haptics; other controls "fairly off-the-shelf" | practice | The maker, in an Apple interview | Apple Developer, "Habits", https://developer.apple.com/news/?id=9ab1g4r3 | V05 APL-HAB | `../research/2026-12-visual/05-apps.md` |
| "delight turns into distraction on the tenth, twentieth, or hundredth time" | practice | NN/g on animated controls | NN/g, "Liquid Glass", 2025-10-10, https://www.nngroup.com/articles/liquid-glass/ | V05 NNG | `../research/2026-12-visual/05-apps.md` |

## Density

| Claim | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Users who work for hours at a time, making complex decisions: denser screens that keep more in view; a few minutes a month: fewer choices per screen; without context AI defaults to "whatever is most common in its training data" | practice | NN/g framing, stated as a hypothesis for UX context, not a measured study | NN/g, "UX-context design", 2026-07-24, https://www.nngroup.com/articles/ux-context-design/ | 07 NNG-UXCTX | `sources/G/nng-ux-context-design.md` |
| No measured study of compact against comfortable density was found | practice | Absence reported by the research note | Note 07, section 7 | 07 open questions | none |

## Tables and charts

| Claim | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Tables support comparison without eye movement or working memory, and scale in rows and columns | practice | NN/g, workplace data tables | NN/g, "Data tables: four major user tasks", 2022-04-03, https://www.nngroup.com/articles/data-tables/ | 07 NNG-TAB | `sources/G/nng-data-tables.md` |
| Human-readable first column; columns by importance, related ones adjacent; visible filtered state; frozen header row and column when larger than the screen; borders, zebra or hover to keep place; batch actions by checkbox; row actions not hidden behind hover only; hide and reorder columns without drag | practice | As above | As above | 07 NNG-TAB | `sources/G/nng-data-tables.md` |
| Right-aligned numbers, tabular numerals, numeric headers aligned like their cells | converged | Carried from v4 | See "Carried from v4" | v4 01-vercel; v4 05-craft-authorities | v4 research notes |
| Length and 2D position read accurately; area and angle do not; 3D distorts both | practice | NN/g, citing perception research (1985) | NN/g, "Dashboards: making charts and graphs easier to understand", 2017-06-18, https://www.nngroup.com/articles/dashboards-preattentive/ | 07 NNG-DASH | `sources/G/nng-dashboards.md` |
| Operational dashboards serve time-sensitive tasks and immediate action; analytical ones (a sales dashboard updated once a day) serve later analysis; both need an at-a-glance, single-screen view | practice | As above | As above | 07 NNG-DASH | `sources/G/nng-dashboards.md` |
| Compared bars share one scale | converged | Carried from v4 | See "Carried from v4" | v4 01-vercel | v4 research notes |
| "Visually prominent containers with low information density (huge card with one number; secondary metric made most prominent so hierarchy contradicts task priority)" in AI prototyping output | practice | NN/g heuristic evaluation of AI prototyping tools, 2025-10-24 and 2025-12-05 | NN/g, "Good from afar, but far from good"; "Prompt to design interfaces" | v4 05-craft-authorities, sources 2 and 3 | v4 research notes |

## Navigation

| Claim | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Desktop: hidden menus used in 27% of cases, visible 48%, combo 50%; at least 39% slower with hidden navigation. Mobile: hidden 57%, combo 86% (visible not tested on mobile) | measured | NN/g quantitative study, 2016 | NN/g, "Hamburger menus and hidden navigation hurt UX metrics", 2016-06-26, https://www.nngroup.com/articles/hamburger-menus/ | 07 NNG-HAM | `sources/G/nng-hamburger-desktop.md` |
| Tab bar for navigation, not actions (actions in a toolbar); labels on every tab, single words where possible; never disable or hide a tab, explain an empty section; avoid overflow tabs (the More tab) | spec | Apple HIG, iOS and iPadOS | Apple, "Tab bars", live, fetched 2026-12-12, https://developer.apple.com/design/human-interface-guidelines/tab-bars | 07 APPLE-TAB | `sources/G/apple-hig-tab-bars.md` |
| Infinite scroll: difficulty refinding content, illusion of completeness, footer unreachable; "Load More" as the compromise | practice | NN/g | NN/g, "Infinite scrolling: when to use it", 2022-09-04, https://www.nngroup.com/articles/infinite-scrolling-tips/ | 07 NNG-INF | `sources/G/nng-infinite-scrolling.md` |

## Search and filters

| Claim | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Autocomplete "shouldn't exceed" 10 suggestions on desktop, 4 to 8 on mobile; scope suggestions styled differently; highlight the predictive part, not the typed text; avoid scrollbars | measured | Baymard e-commerce usability testing | Baymard, "9 autocomplete design patterns", 2022-08-02, https://baymard.com/research-articles/autocomplete-design | 07 BAY-AUTO | `sources/G/baymard-autocomplete.md` |
| Allow multiple values within a filter type (14% don't); always display applied filters in an overview (20% don't); horizontal filter toolbars hide each type's options and work only with a limited number of filter types | measured | Baymard product-list testing and benchmark | Baymard, "Product list UX 2025: 8 pitfalls", 2024-08-22, https://baymard.com/research-articles/current-state-product-list-and-filtering | 07 BAY-PLP | `sources/G/baymard-product-list-2025.md` |

## States

| Claim | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Limits of 0.1 s (instant), 1 s (flow), 10 s (attention); over 1 s indicate work; over 10 s percent-done and a way to interrupt | practice | Classic limits (1993, updated), drawn from Miller 1968 and Card et al. 1991; the article reports no measurement of its own, so not marked measured | NN/g, "Response times: the 3 important limits", https://www.nngroup.com/articles/response-times-3-important-limits/ | 07 NNG-RESP | `sources/G/nng-response-times.md` |
| Looped indicator for 2 to 10 s; distracting under 1 s; percent-done for 10 s or more, or for a batch of known size, with text such as "Updating address 3 of 50" and a way to stop | practice | NN/g | NN/g, "Progress indicators", 2014-10-26, https://www.nngroup.com/articles/progress-indicators/ | 07 NNG-PROG | `sources/G/nng-progress-indicators.md` |
| Skeletons for a full screen loading under 10 s, spinners for a single module; neither under 1 s | practice | NN/g | NN/g, "Skeleton screens 101", 2023-06-04, https://www.nngroup.com/articles/skeleton-screens/ | 07 NNG-SKEL | `sources/G/nng-skeleton-screens.md` |
| Empty states communicate system status, provide learning cues, and give direct pathways for key tasks | practice | NN/g, complex applications | NN/g, "Empty states in complex applications", 2021-09-19, https://www.nngroup.com/articles/empty-state-interface-design/ | 07 NNG-EMPTY | `sources/G/nng-empty-states.md` |
| Skip onboarding whenever possible; deck-of-cards tutorials did not improve task performance; prefer tips in context | practice | NN/g, citing its own tutorial study | NN/g, "Mobile-app onboarding", 2020-06-21, https://www.nngroup.com/articles/mobile-app-onboarding/ | 07 NNG-ONB | `sources/G/nng-mobile-onboarding.md` |
| Toggles take immediate effect without Save; do not mix them with a Submit button; where immediate effect is not possible use radio buttons or a checkbox | practice | NN/g | NN/g, "Toggle-switch guidelines", 2018-07-29, https://www.nngroup.com/articles/toggle-switch-guidelines/ | 07 NNG-TOG | `sources/G/nng-toggle-switch.md` |
| Bottom sheets: allow Back to dismiss, include a close button, never stack, short interactions only | practice | NN/g | NN/g, "Bottom sheets", 2023-06-11, https://www.nngroup.com/articles/bottom-sheet/ | 07 NNG-BS | `sources/G/nng-bottom-sheet.md` |

## Subtraction

| Claim | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Sidebar dimmer; fewer, smaller icons, no coloured icon backgrounds; fewer, softer separators; header actions "no longer appeared in predictable places", now consistent across views | vendor | Linear's 2026 refresh | Linear, "A calmer interface for a product in motion", 2026-03-12; Linear changelog 2026-03-12, https://linear.app/changelog/2026-03-12-ui-refresh | 04 D-10 | `sources/D/linear-calmer-interface.md`; `sources/D/linear-changelog-2026-03-ui-refresh.md` |
| "If your bar is feeling too crowded, use it as a cue to remove anything unnecessary and move secondary actions into a more menu" | vendor | Apple, WWDC25 talk 356 | As in "Two layers" | 04 D-31 | `sources/D/apple-get-to-know-design-system.md` |
| Ask "if a line is doing its work on a piece of UI - and if it's not, then let's get rid of it" | vendor | Canva's head of design, interview | Startup Daily, "Canva software design with head of design Andrew Green", 2024-11-20, https://www.startupdaily.net/partner-content/canva-software-design-with-head-of-design-andrew-green/ | 04 D-42 | `sources/D/canva-startupdaily-andrew-green.md` |
| The checklist as a whole | converged | Three employers (Linear, Apple, Canva) | As the three rows above | 04 D-10, D-31, D-42 | As above |
| "Stripping away features until they were missed ... then dial back"; reordering width and height "disrupted muscle memory too much" and was reverted; a tooltip-only label approach "was a deal breaker" for accessibility | practice | Figma's UI3 redesign, 2024 (the plan's mark kept) | Figma, "Behind our redesign: UI3", 2024-06-26, https://www.figma.com/blog/behind-our-redesign-ui3/; "Our approach to designing UI3", 2024-10-01, https://www.figma.com/blog/our-approach-to-designing-ui3/ | 04 D-38 | `sources/D/figma-behind-redesign-ui3.md`; `sources/D/figma-our-approach-ui3.md` |
| "Provide icons for all menu items in a group, or none of them" | spec | Apple HIG, menus, 2026-06 | Apple, "Menus", https://developer.apple.com/design/human-interface-guidelines/menus | 06 A6 | `sources/F/apple-hig-menus.md` |
| Built for Shopify rejects apps where "In a group or list, some items feature icons while others do not" | spec | Shopify admin app review | Shopify, "Built for Shopify requirements", live, fetched 2026-12-12, https://shopify.dev/docs/apps/launch/built-for-shopify/requirements | 06 S2 | `sources/F/shopify-bfs-requirements.md` |
| Icons all or none, as a rule for any list or menu | converged | Two employers (Apple, Shopify) | As the two rows above | 06 A6, S2 | As above |

## Papercuts

| Claim | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| A button "darkened instantly when the mouse moved away, rather than fading out over 150 milliseconds as it should have"; a composer whose height changed when a line was added | vendor | Linear's Quality Wednesdays | Linear, "Quality Wednesdays", 2025-08, https://linear.app/now/quality-wednesdays | 04 D-13 | `sources/D/linear-quality-wednesdays.md` |
| Adjacent buttons of different sizes: "a fix from this June that standardized the sizes of adjacent buttons" | vendor | As above | As above | 04 D-13 | `sources/D/linear-quality-wednesdays.md` |
| Never return an empty list before data arrives, or a "No results" view flickers; show the loading indicator | vendor | Raycast store rules for extensions | Raycast, "Prepare an extension for Store", https://developers.raycast.com/basics/prepare-an-extension-for-store | 04 D-26 | `sources/D/raycast-prepare-extension-for-store.md` |
| Hover behind `@media (hover: hover)`; interrupt every animation halfway | practice | One practitioner's agent skills, 2026-12 | Emil Kowalski, aiforui.dev `/mobile-native` and `/interrupt-ui`, https://aiforui.dev/skills/mobile-native, https://aiforui.dev/skills/interrupt-ui | 04 D-86 | `sources/D/emil-aiforui-skill-mobile-native.md`; `sources/D/emil-aiforui-skill-interrupt-ui.md` |
| Worst-case dataset "long, short, missing, huge, empty, non-Latin, emojis"; fixes "like `min-width: 0` or `Intl.PluralRules`" | practice | As above, `/break-ui` | https://aiforui.dev/skills/break-ui | 04 D-86 | `sources/D/emil-aiforui-skill-break-ui.md` |
| Slow connection, cache disabled, mobile and desktop widths; fixes: "reserved space, set dimensions, matched font fallbacks, `tabular-nums`, skeletons the size of the content" | practice | As above, `/fix-layout-shift` | https://aiforui.dev/skills/fix-layout-shift | 04 D-86 | `sources/D/emil-aiforui-skill-fix-layout-shift.md` |
| Friction logs: "use the product and write down all the friction points"; look across how people find it, the email and whether its language maps to the website, where a click lands, contacting support | vendor | Stripe's head of design, interview | "How Stripe crafts quality products (Katie Dill)", 2024-10-06, https://creatoreconomy.so/p/how-stripe-crafts-quality-products-katie-dill | 04 D-17 | `sources/D/stripe-katie-dill-creatoreconomy.md` |
| No `cursor: pointer` on controls ("immediately signals 'this is a website'"); settings in a separate native window, not a modal; "No flickering when views appear or transition" | vendor | Raycast 2.0, web UI in a native shell | Raycast, "A technical deep dive into the new Raycast", 2026-05-14, https://www.raycast.com/blog/a-technical-deep-dive-into-the-new-raycast | 04 D-23 | `sources/D/raycast-technical-deep-dive-new-raycast.md` |

## Products whose subject is AI

| Claim | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Scope rule: AI products are visual references only for AI features and products whose subject is AI; their transferable lessons are principles | practice | The skill owner's rule, added after the plan; no external source | Owner's instruction to the writers | none | none |
| Granola: "Your text stays in black. AI notepad additions appear in gray." | vendor | Granola's own product | Granola, "AI meeting notes with a human in the loop", 2026-05-13, https://www.granola.ai/blog/ai-meeting-notes-human-in-loop | 04 D-63 | `sources/D/granola-human-in-loop.md` |
| Claude: "You write to Claude in their Sans Serif and it replies in their Serif" | practice | Third-party inspection | Make Type Work, "The voice of an agent", 2026-10-27, https://maketypework.com/the-voice-of-an-agent/ | 04 D-72 | `sources/D/anthropic-maketypework-voice.md` |
| Perplexity: "PPLX Serif brings more voice into the Answer ... PPLX Sans keeps the interface clear" | vendor | Studio interview on Perplexity's 2026 identity | The Brand Identity, "Take five with POV Budapest", 2026-10-08, https://the-brandidentity.com/interview/take-five-with-pov-budapest-how-perplexity-designs-using-perplexity | 04 D-66 | `sources/D/perplexity-brandidentity-pov-budapest.md` |
| Human and machine content told apart by ink or face | converged | Three employers | As the three rows above | 04 D-63, D-72, D-66 | As above |
| "AI features get no sparkle, wand or star, and no purple as the AI color. Show what the AI does." | practice | One designer's agent skill | Benji Taylor, Stageshow `references/craft.md`, 2026-10-31, https://github.com/benjitaylor/skills/tree/main/stageshow | 04 D-52 | `sources/D/family-benji-stageshow-references-craft.md` |
| Rejected: an app that uses "the Shopify Sidekick icon and/or a color similar to Shopify's magic purple color to denote an AI related feature" | spec | Shopify admin app review | Shopify, "Built for Shopify requirements", live, fetched 2026-12-12 | 06 S2 | `sources/F/shopify-bfs-requirements.md` |
| "Don't use the Carbon for AI styling as decoration"; glow and gradients emphasise AI instances | spec | IBM Carbon design system | IBM, "Carbon for AI", live, fetched 2026-12-12, https://www.carbondesignsystem.com/building-blocks/foundations/carbon-for-ai | 06 C4 | `sources/F/carbon-for-ai.md` |
| Agent state at a glance (thinking, waiting for input, executing, finished); immediate, unobtrusive feedback; stop immediately and stay stopped; delegated issues show their human assignee | vendor | Linear's Agent Interaction Guidelines, as told by its CEO | Karri Saarinen, "How to design for human-agent interaction", Every, 2026-04-03, https://every.to/thesis/how-to-design-for-human-agent-interaction; Linear, AIG, https://linear.app/developers/aig | 04 D-14 | `sources/D/linear-agent-interaction-guidelines.md`; `sources/D/linear-aig-docs.md` |
| For longer-running tasks users want to see what the AI plans to do, hence plan approval in Cowork | vendor | Anthropic's design lead, interview | Double Diamond, "Jenny Wen, design lead at Anthropic", 2026-03-17, https://doublediamondnyc.substack.com/p/jenny-wen-design-lead-at-anthropic | 04 D-75 | `sources/D/anthropic-jennywen-doublediamond.md` |
| The Emotive Point is "deliberately 'non-human', with no discernible character or emotions" | vendor | OpenAI's 2025 rebrand, press interview | Wallpaper*, "OpenAI has undergone its first-ever rebrand", 2025-02-04, https://www.wallpaper.com/tech/openai-has-undergone-its-first-ever-rebrand-giving-fresh-life-to-chatgpt-interactions | 04 D-79 | `sources/D/openai-wallpaper-rebrand.md` |

## Derived numbers

None. Every figure in `working.md` is quoted from its source.

## Left out

- The "tire of it" test (use an animation twenty times; cut it if it tires) and Things' version of it (04 D-61):
  its home is `motion.md`, Purpose and frequency.
- Google's ban on a 3 to 4 item KPI strip (01 google-gemini-frontend-design): the saved skill applies it to the
  bottom of a hero, not to dashboards, so it does not support a rule for working surfaces. The hero stat strip
  stays in `tells.md`.
- Friction-walk targets "empty states, errors and settings" (note 04's method 7): Stripe's saved interview names
  the email, the landing point and support, not these three. The rule follows the source.
- Mobbin's dashboard praise ("Five stats. One chart. Two columns", 04 D-68): curation, not a rule.
- Material 3 navigation bar sizes and Android edge-to-edge (07 M3-NAV, AND16): their home is `platforms.md`.
- Mobile navigation salience across sites (07 NNG-MNAV, 89% to 44%): no rule an agent can act on beyond the
  visible-navigation rule.
- Autocomplete details beyond the four kept (active-suggestion highlight, depth and spacing; 07 BAY-AUTO): lower
  impact, cut for length.
- Agents should be labelled so they are never mistaken for a person (04 D-14): an agent-product rule beyond this
  file's AI-feature patterns; `agent-craft` covers agent identity.

## Carried from v4

| Claim | Mark | Scope | Source | v4 note and key |
| --- | --- | --- | --- | --- |
| Working surfaces open on the working surface, no hero, utility copy | converged | v4 consensus row "Mode by surface: Operate (admin, tools) gets precision and restraint, a working surface first, no hero" | OpenAI GPT-5.5 frontend guidance, Impeccable modes, Vercel product-design | report-2026-11 row 11; 02-model-labs (O2: "Start with the working surface itself... Do not introduce a hero section unless the user explicitly asks") |
| Familiar controls: segmented controls for modes, toggles for binary, menus for option sets, tabs for views | vendor | One lab's guidance | OpenAI frontend guidance | 02-model-labs (O5, O2) |
| Radio buttons instead of a select for 2 or 3 static options | vendor | Vercel lint rule | Vercel product-design skill | 01-vercel (linters for mechanical rules) |
| Stable dimensions so hover and loading cannot shift layout; dense but organised | converged | OpenAI and Vercel | OpenAI frontend guidance; Vercel Web Interface Guidelines ("Skeletons mirror final content to avoid layout shift") | 02-model-labs (O5, O2); 01-vercel |
| Tabular numerals in number comparisons; numeric headers right-aligned like their cells; repeated bars share one scale | converged | Vercel guidelines and typography authorities | Vercel Web Interface Guidelines; Butterick, Refactoring UI | 01-vercel; 05-craft-authorities (item 14) |
| Large container with one trivial number (NN/g "Frankenstein layout") | practice | NN/g heuristic evaluation of AI prototyping tools | NN/g, "Good from afar, but far from good", 2025-10-24; "Prompt to design interfaces", 2025-12-05 | 05-craft-authorities, sources 2 and 3; checklist item 20 |

# 04. Design-led companies: how they make software unmistakably theirs

Agent D, researched 2026-12-12. Scope: Linear, Stripe, Vercel (new material only), Apple, Airbnb, The Browser
Company (Arc, Dia), Raycast, Notion, Figma, Canva, Teenage Engineering, Nothing, Family and Rainbow, Things,
Granola, Perplexity, Anthropic's Claude apps, OpenAI's ChatGPT apps, Mobbin's 2026 standouts; and the craft writers
Rauno Freiberg, Emil Kowalski, Paco Coursey and Jordan Singer.

Already in `references/research/` and not repeated here: Vercel Web Interface Guidelines, Geist colour and type
pages, vercel.com/design.md, Emil Kowalski's `emil-design-eng` skill and "Agents with taste", Rauno's "Invisible
details of interaction design", Karri Saarinen's "10 rules", Apple HIG Liquid Glass pages and NN/G's critique.

282 source files are saved in `sources/D/`, prefixed by company or person. Each file's first line gives the URL.
Quotes below were checked against those files where marked; claims that rest on a third party or a search snippet
say so.

## 1. Sources read

Kinds: co = company's own blog, docs or talk; st = studio case study; iv = interview with the builder; pr = press;
3p = third-party measurement or summary; pd = practitioner's own work.

| Key | Title | URL | Date | Kind |
| --- | --- | --- | --- | --- |
| D-10 | A calmer interface for a product in motion (Linear) + changelog | linear.app/now/behind-the-latest-design-refresh | 2026-03-12 | co |
| D-11 | How we redesigned the Linear UI (part II) | linear.app/now/how-we-redesigned-the-linear-ui | 2024-03-28 | co |
| D-12 | A design reset (part I) | linear.app/now/a-design-reset | 2024-03-27 | co |
| D-13 | Quality Wednesdays; Zero-bugs policy; Linear Method | linear.app/now/quality-wednesdays; /zero-bugs-policy | 2025-08, 2025-09 | co |
| D-14 | Agent Interaction Guidelines; Karri Saarinen on human-agent interaction (Every); How we built Linear Agent | linear.app/developers/aig; every.to/thesis/how-to-design-for-human-agent-interaction | 2026-04 | co, iv |
| D-15 | Inside design at Linear (Designer Fund); Founders in Arms; Orbit 2026 release page + recap | designerfund.com/blog/ai-design-linear; linear.app/releases/2026 | 2026-05 to 12 | iv, co, 3p |
| D-16 | Designing accessible color systems (Stripe) | stripe.com/blog/accessible-color-systems | 2019-10-15 | co |
| D-17 | Katie Dill on how Stripe crafts quality (Behind the Craft; Lenny's notes) | creatoreconomy.so/p/how-stripe-crafts-quality-products-katie-dill | 2024-10 | iv |
| D-18 | Stripe homepage redesign 2026; "pull to mediocrity" (write-ups of YC Design Review) | ain3xt.com/en/posts/20260503-...; techinasia.com | 2026-04/05 | 3p of a co talk |
| D-19 | Stripe Elements Appearance API; Stripe Apps design rules; font-inspector measurement | docs.stripe.com/elements/appearance-api; docs.stripe.com/stripe-apps/design | current; 2026-09 | co, 3p |
| D-20 | Stripe Sessions 2026 "Open for agents"; Behind the Gradient (Config 2021 recap); Markdoc post | stripe.com/sessions/2026/open-for-agents-the | 2026-04-30 | co |
| D-21 | Teaching agents product design at Vercel | vercel.com/blog/teaching-agents-product-design-at-vercel | 2026-06-25 | co |
| D-22 | Introducing Geist Serif; Redesigned deployments list | vercel.com/blog/introducing-geist-serif | 2026-10-30 | co |
| D-23 | A technical deep dive into the new Raycast | raycast.com/blog/a-technical-deep-dive-into-the-new-raycast | 2026-05-14 | co |
| D-24 | The new Raycast; A fresh look and feel; Raycast for Windows | raycast.com/blog/... | 2022 to 2026 | co |
| D-25 | Thomas Paul Mann interviews; Dive Club Raycast design team | scalingdevtools.com/podcast/episodes/raycast/transcript | 2024 to 2025 | iv |
| D-26 | Prepare an extension for Store (Raycast) | developers.raycast.com/basics/prepare-an-extension-for-store | current | co (store spec) |
| D-27 | Updating the design of Notion pages | notion.com/blog/updating-the-design-of-notion-pages | 2026-03-18 | co |
| D-28 | Randy Hunt (Design Week); Designer Fund on Notion; Ivan Zhao "Ivanisms" | designweek.co.uk/...notion-design-chief-randy-hunt | 2025-07 to 2026-12 | iv, 3p |
| D-29 | Notion brand campaign; 3.4 sidebar release; The next era of Notion; font inspection | notion.com/blog/the-thinking-behind-our-latest-brand-campaign | 2024 to 2026-11 | co, 3p |
| D-30 | Meet Liquid Glass (WWDC25 219); Design foundations (359) | developer.apple.com/videos/play/wwdc2025/219 | 2025-06 | co |
| D-31 | Get to know the new design system (WWDC25 356) | developer.apple.com/videos/play/wwdc2025/356 | 2025-06 | co |
| D-32 | Communicate your brand identity on iOS (WWDC26 251); Craft clear names (WWDC26 290) | developer.apple.com/videos/play/wwdc2026/251, /290 | 2026-06-08 | co |
| D-33 | Liquid Glass changes in iOS 27 (MacRumors, TechCrunch, USA Today, Cult of Mac, designfornative beta hands-on); SwiftUI group lab 8120 | macrumors.com/2026/06/10/...; developer.apple.com/videos/play/wwdc2026/8120 | 2026-06 | pr, co |
| D-34 | HIG: Playing haptics; Playing audio | developer.apple.com/design/human-interface-guidelines/playing-haptics | current | spec |
| D-35 | Teo Connor on the new Airbnb app (Design Week; It's Nice That) | designweek.co.uk/it-was-a-bit-nuts-... | 2025-05-14 | iv |
| D-36 | Brian Chesky on Decoder; Lava icon format (third party, OpenLava) | theverge.com/decoder-podcast-with-nilay-patel/677324 | 2025-06 | iv, 3p |
| D-37 | Teo Connor (Creative Factor; Figma Leadership Collective); Saarinen on Airbnb DLS and Cereal | thecreativefactor.co/articles/the-peoples-champion-... | 2026-07/09; 2016/18 | iv, co |
| D-38 | Our approach to designing UI3; Inside the redesigned Figma | figma.com/blog/our-approach-to-designing-ui3 | 2024 | co |
| D-39 | You never stop cultivating taste (Loredana Crisan); Config 2026 recap; design agent context and skills | figma.com/blog/you-never-stop-cultivating-taste | 2026-06 | co |
| D-40 | Figma web system update; Figma Sans; Figma visual language | figma.com/blog/updating-our-web-system-for-a-new-era | 2024 | co |
| D-41 | Canva Craft; Canva AI 2.0; Canva Code 2.0 | canva.com/newsroom/news/canva-craft | 2026-04 to 10 | co |
| D-42 | Andrew Green on "informed simplicity"; Easel responsive design system; brand refresh | startupdaily.net/...andrew-green; canva.dev/blog/engineering/... | 2024 | iv, co |
| D-43 | Jesper Kouthoofd interviews (Scandinavian Mind, SFMOMA, Config 2024 write-up) | scandinavianmind.com/human-touch-interview-jesper-kouthoofd... | 2022 to 2024 | iv, 3p |
| D-44 | Kouthoofd (Thought Economics; Highsnobiety) | thoughteconomics.com/jesper-kouthoofd | 2026-09/10 | iv |
| D-45 | teenage.engineering site CSS; EP-133 and field series interviews | teenage.engineering/assets/root.*.css | 2026-12-12 | co (code), iv |
| D-46 | Nothing OS evolution (OS 5.0 design post) + coverage | nothing.community/d/61774-nothing-os-evolution | 2026-08-24 | co, pr |
| D-47 | Nothing design team on colour (Wallpaper*); "phones like logos" (Creative Bloq) | wallpaper.com/tech/nothing-design-team-interview | 2026-03, 08 | iv |
| D-48 | Carl Pei AMA: "may have moved too quickly" | androidauthority.com/nothing-ceo-ama-... | 2026-09-07 | pr |
| D-49 | Nothing brand reference (fan wiki); third-party nothing-design agent skill | nothing.wiki/nothing/brand_reference; github.com/dominikmartn/nothing-design-skill | undated, 2026 | 3p |
| D-50 | Family Values (Benji Taylor) | benji.org/family-values | 2024-07-08 | pd |
| D-51 | Benji Taylor: Honkish; Annotating for agents; Stageshow | benji.org/stageshow | 2025 to 2026-10-31 | pd |
| D-52 | Stageshow skill files (SKILL.md, craft.md, motion.md) | github.com/benjitaylor/skills/tree/main/stageshow | 2026-10-31 | pd |
| D-53 | Avara on the future of Family; Benji to X; Splitt on Family's design | avara.xyz/blog/the-future-of-family-wallet | 2026 | co, pr, pd |
| D-54 | Rainbow open-source design system; "Designing for delight" | github.com/rainbow-me/rainbow/tree/develop/src/design-system | current; 2024 | co (code), pd |
| D-55 | Optimizing for feelings (The Browser Company) | browsercompany.substack.com/p/optimizing-for-feelings | 2022-06-07 | co |
| D-56 | Letter to Arc members 2025 (Josh Miller) | browsercompany.substack.com/p/letter-to-arc-members-2025 | 2025-05-26 | co |
| D-57 | The strategy behind Dia's design (Charlie Deets) | browsercompany.substack.com/p/the-strategy-behind-dias-design | 2025-06-17 | co |
| D-58 | Dia profiles roundtable; Christine Rode podcast; Dustin Senos talk notes; Dia for Windows | browsercompany.substack.com/p/designer-roundtable-building-swipeable | 2025-06 to 2026-10 | co, iv |
| D-59 | Atlassian acquires The Browser Company | atlassian.com/blog/company-news/atlassian-acquires-the-browser-company | 2025-09-04 | co |
| D-60 | Things features and blog (3.22 to 3.25; Mac App of the Year) | culturedcode.com/things/blog | to 2026-12-10 | co |
| D-61 | Werner Jainek interviews (Mac Power Users 863; sspai 2017; Lars Bobach 2017) | sspai.com/post/39724 | 2017; 2026-08 | iv |
| D-62 | A new look for Granola; Ragged Edge case study; site measurements | granola.ai/blog/a-new-look-for-granola; raggededge.com/partnerships/granola | 2026-02 to 10 | co, st, 3p |
| D-63 | Sam Stephenson (Cognitive Revolution); Granola "human in the loop"; Sneak Peek; Open Source CEO | granola.ai/blog/ai-meeting-notes-human-in-loop | 2026-04 to 10 | iv, co |
| D-64 | Branding perplexity.ai (Smith & Diction) | smithdiction.substack.com/p/branding-perplexity-ai-70eb2cb2ef48 | 2023-08-17 | st |
| D-65 | Henry Modisett interviews (LukeW notes; Design Better; Dive Club) | lukew.com/ff/2095/designing-perplexity | 2025 to 2026-11 | iv |
| D-66 | Perplexity identity refresh (The Brand Identity); changelog; teardowns | the-brandidentity.com/interview/take-five-with-pov-budapest-... | 2026-02 to 10 | iv, co, 3p |
| D-67 | Mobbin Awards 2025 (published 2026-04) and judges' notes | mobbin.com/awards | 2026-04 | co (curation) |
| D-68 | Mobbin studies: dashboards (2,108 screens), onboarding (1,460 flows), streaks (859); homepage essay | mobbin.com/blog/what-good-dashboard-design-looks-like | 2026-07 to 09 | co (data) |
| D-69 | Emil Kowalski, Family's tray system | emilkowal.ski/ui/family-tray-system | 2023-11 | pd |
| D-70 | Geist (Portland studio) case study: Anthropic | geist.co/work/anthropic | undated | st |
| D-71 | What font did Anthropic use (font-file and archived CSS evidence) | fontalternatives.com/inspiration/anthropic-styrene | 2026-11-11 | 3p |
| D-72 | The voice of an agent (fonts in Claude, ChatGPT, Gemini, Perplexity) | maketypework.com/the-voice-of-an-agent | 2026-10-27 | 3p |
| D-73 | anthropics/skills: brand-guidelines and frontend-design | github.com/anthropics/skills | fetched 2026-12 | co |
| D-74 | Claude Cookbook: prompting for frontend aesthetics | platform.claude.com/cookbook/coding-prompting-for-frontend-aesthetics | 2025-10-21 | co |
| D-75 | Jenny Wen (Claude design lead) interviews | doublediamondnyc.substack.com/p/jenny-wen-design-lead-at-anthropic | 2026-03 | iv |
| D-76 | Claude "new look" (Joel Lewenstein thread via AI Primer; Help Center) | support.claude.com/en/articles/18694317 | 2026-10-23 to 12 | co, 3p |
| D-77 | Claude mobile redesign | designcompass.org/en/2026/11/23/claude-mobile-app-tab-bar-redesign | 2026-11-20 | pr |
| D-78 | Introducing Claude Design; Daily Design Challenge breakdown of the Claude app | anthropic.com/news/claude-design-anthropic-labs | 2026-04-17; 2026-10 | co, 3p |
| D-79 | OpenAI rebrand (Wallpaper*, Fast Company); openai.com/brand | wallpaper.com/tech/openai-has-undergone-its-first-ever-rebrand-... | 2025-02 | pr, co |
| D-80 | OpenAI UI guidelines for apps in ChatGPT (now under Plugins); apps-sdk-ui; "What makes a great ChatGPT app" | developers.openai.com/plugins/concepts/ui-guidelines | 2025-11 to 2026-02 | co (spec) |
| D-81 | ChatGPT mobile redesign coverage; UI change tracker | digitaltrends.com/computing/chatgpt-new-mobile-design | 2026-11/12 | pr, 3p |
| D-82 | Ian Silber (OpenAI head of product design) interviews | tdv.transistor.fm/episodes/46-...ian-silber/transcript | 2026-04 to 08 | iv |
| D-83 | Devouring Details landing and outline; rauno.me; History of Software Design | devouringdetails.com; rauno.me/craft | 2025-07 to 2026-08 | pd |
| D-84 | Rauno interviews (Lovers, ui.land); Design engineering at Vercel | vercel.com/blog/design-engineering-at-vercel | 2023 to 2025 | iv, co |
| D-85 | Emil Kowalski essays (You don't need animations; Building a toast; Building a drawer; 7 tips; clip-path) | emilkowal.ski | 2023 to 2025 | pd |
| D-86 | aiforui.dev skills and Polish workflow; animations.dev | aiforui.dev/polish | 2026-09 to 12-08 | pd |
| D-87 | Paco Coursey: ui.land interview, paco.me, cmdk ARCHITECTURE.md | paco.me; github.com/pacocoursey/cmdk | 2020 to 2023 | pd |
| D-88 | Figma: update on Make Designs; Building a better First Draft; Verge | figma.com/blog/inside-figma-a-retrospective-on-make-designs | 2024-07/09 | co |
| D-89 | Jordan Singer: Mainframe blog; profile; talk excerpts | blog.mainfra.me | 2023 to 2026-12 | pd, 3p |

## 2. Findings by subtopic

### 2.1 The pattern across all of them

- **Recognisability now lives in content, type and details; chrome gets quieter.** Every 2026 refresh in scope was
  subtractive in the chrome: Linear dimmed its sidebar and removed coloured icon backgrounds (D-10); Claude "toned
  down" colours "to give your work space to shine" (D-76); Nothing OS 5 moved to Geist and kept dot-matrix for
  accents only (D-46); Apple told brands to move colour out of nav and tab bars into the content (D-32); Notion
  grouped a crowded sidebar into four tabs (D-29). [converged] Scope: product UI, not marketing sites.
- **Each keeps one carried element inside the product** so the calm UI still reads as theirs: Claude replies in a
  serif while you type in a sans (D-72); Perplexity set its Answer in a new PPLX Serif because "the typography lost
  its personality once you were inside the product" (D-66); Granola shows your words in black and the AI's in grey
  (D-63); Stripe's gradient and live GDP counter on the site (D-18); Things' Magic Plus button (D-60); Family's
  trays (D-50). [converged] For an agent: calm chrome plus one owned element, not calm chrome alone.
- **Novelty is rationed, not spread.** The Browser Company's Dia: "Every product has a novelty budget", spent on
  Chat, conventional elsewhere (D-57). Family: delight potential "increases as the frequency of feature usage
  decreases" (D-50). Airbnb: "The delightful moments always have a utility behind them" (D-35). Nothing (third-party
  skill): "break the pattern in exactly one place per screen" (D-49). Anthropic's skill: "Spend your boldness in one
  place" (D-73). [converged]
- **Constrained vocabulary beats prose rules, for people and for agents.** Stripe gives generated storefront UI "a
  bag of Lego blocks ... these are the only pieces that the agent can use" (D-20); Stripe Apps limit custom styling
  "intentionally" (D-19); Linear encodes constraints in agent tools to "make invalid actions impractical" (D-14);
  Vercel lints `className` overrides of component colour, radius and shadow (D-21); Teenage Engineering allows "six
  or eight colours in total" and one typeface (D-43); Claude Design reads the codebase to build a design system so
  "every project after that uses your colors, typography, and components automatically" (D-78). [converged]
- **Judge in the real medium with real content, never in a presentation.** Stripe: "Prototype, don't present"
  (D-17). Granola's "Taste the Soup" reviews accept code only; "The notepad cannot be judged in a Figma mock" (D-63).
  Raycast's crit: "We don't want presentations there. We just want the raw stuff" (D-25). Perplexity designs in
  React (D-65). Teenage Engineering puts prototypes on tables and watches what people pick up (D-43). Airbnb reviews
  are "an ongoing conversation" (D-35). [converged]
- **What good looks like is written before the build.** Linear: "Define what good looks like before you build ...
  Otherwise, you always succeed" (D-15). Stripe's leaders: AI gives "a gravitational pull to mediocrity"; "AI raised
  the floor, but the ceiling still depends on people" (D-18, secondary). Figma's CEO at Config 2026: "AI has lowered
  the floor, it has not raised the ceiling" (D-39). [converged]

### 2.2 House signatures, company by company

Each entry: principles in their words, the details that make them recognisable, how they stay consistent, what
they leave out.

**Linear** (D-10 to D-15)
- Principles, 2026 refresh: "Don't compete for attention you haven't earned" and "Structure should be felt not
  seen". "Not every element of the interface should carry equal visual weight." "If most people don't immediately
  notice what changed, that's probably a good sign." [vendor] D-10
- Details: sidebar "a few notches dimmer"; tabs compact, rounded, smaller icons and text; icons redrawn, fewer, no
  "colored team icon backgrounds"; separators fewer, softer, rounded; one header layout across projects, issues,
  reviews and documents because actions "no longer appeared in predictable places"; grey moved from "cool,
  blue-ish" to "a warmer gray ... Go too warm, though, and the interface risks looking muddy." [vendor] D-10
- Colour system (2024): themes generated in LCH from three variables, "base color, accent color, and contrast",
  instead of 98 per theme; the contrast variable produces accessible high-contrast themes; limiting how much accent
  enters the neutrals gave "a more neutral and timeless appearance". Inter Display for headings, Inter for the rest.
  [vendor] D-11
- Named defects from Quality Wednesdays: a button that "darkened instantly when the mouse moved away, rather than
  fading out over 150 milliseconds as it should have"; a composer whose height jumped when a line was added;
  adjacent buttons of different sizes. [vendor] D-13
- Consistency: Quality Wednesdays since 2023, each engineer fixes one small defect a week, "more than 1,000 small
  acts of polish", each 30 minutes or less, because "It's hard to perceive subtle problems with a UI you yourself
  have built". Zero-bugs policy: fix or mark "won't fix"; no backlog. Redesigns ship behind flags with a dev-toolbar
  toggle to compare old and new. [vendor] D-13, D-11
- Leaving out: "A big part of building good software is carefully pruning the product's edges"; a wiki was refused
  as diluting the core. Design debt is paid "every 2-3 years" in sweeps, not module by module. [vendor/practice]
  D-10, D-12, D-15
- Agent UI, the Agent Interaction Guidelines: label the agent visibly ("can never be mistaken for a person");
  "inhabit the platform natively" with the same patterns as people; "provide instant feedback"; show its state
  (thinking, waiting for input, executing, finished); stop at once when asked; show the human owner on delegated
  work. [vendor] D-14

**Stripe** (D-16 to D-20)
- Principles: quality = utility, usability, beauty; "You can have craft without quality, but rarely quality without
  craft"; "MVQP: Minimum Viable Quality Product"; "you must hold steadfast to 'it's not good enough yet'" (Katie Dill).
  [vendor] D-17
- Colour (2019, still the method): built in CIELAB because HSL lightness lies; any two colours "at least five levels
  apart" pass for small text, "at least four levels apart for icons and large text"; every default text colour
  passes on the lightest tint of any hue. Their audit found "none of the default text colors we were using for small
  text (except for black) met the contrast threshold." [vendor] D-16
- Type (third-party measurement at 1440px, not published by Stripe): Söhne, headline 56px weight 300, line-height
  1.03, tracking -0.025em; body 22px weight 300. Light weights at large sizes, "the size carries the emphasis".
  [3p] D-19
- Elements example values: primary `#0570de`, text `#30313d`, danger `#df1b41`, radius 4px, two-layer shadow
  `0px 1px 1px rgba(0,0,0,0.03), 0px 3px 6px rgba(18,42,66,0.02)`, inputs at least 16px on mobile. Doc examples, not
  guaranteed defaults. [vendor] D-19
- 2026 homepage (live late January 2026, per secondary write-ups of a YC talk): kept the headline; added a live
  GDP-share counter; rebuilt the gradient with an internal slider tool; launch slipped from December to January
  because four stat animations were not smooth, and "ship three, leave one static" was rejected because it broke the
  rhythm. Leaders down-select to options "the team would be okay with any one of", then the CEO makes the taste
  call. [vendor, secondary] D-18
- Consistency: friction logs ("write down all the friction points"); "essential journeys", the top 15 flows scored
  every quarter on a five-colour scale "to avoid false precision"; Sail, the Dashboard design system team.
  [vendor] D-17
- Leaving out: the old homepage had "the story getting buried in the details"; cut options were all products on
  one screen (too dense), scrollytelling (too slow), accordion (users "stare at the collapsed line and then leave").
  [vendor, secondary] D-18

**Vercel, new in 2026** (D-21, D-22)
- `product-design` skill in each repo, with modes (shape, implement, review, copy, harden) resolved first "so audits
  don't become edits and copy passes don't expand into redesigns"; rules with stable IDs such as
  `rule/destructive-names-action`: "Destructive CTAs follow Verb + Noun. Never use Confirm, OK, or a bare verb."
  [vendor] D-21
- Lint rules they enforce: no nested modals; radio buttons instead of a select for 2 or 3 static options; accessible
  names on icon buttons; no custom focus rings outside tokens; no `className` overriding a component's colour,
  radius or shadow; spacing on the 4px grid; no border duplicating a Material's own. [vendor] D-21
- Decision tree: can code find the failure without rendering, with few false positives and a concrete fix? Then a
  linter. Otherwise agent guidance. New policy needs a human. "`Destructive actions use Verb + Noun` is usable.
  `Buttons should be clear` is not." [vendor] D-21
- Evals use shipped before-and-after pairs plus hidden holdouts, scored separately for rule correctness and
  similarity to shipped code, because "Shipped code can contain a flaw that the agent should improve instead of
  reproduce." [vendor] D-21
- Geist Serif (2026-10-30): high-contrast display serif with the same cap height (710) and x-height (530) as Geist
  Sans, "a second voice" for headlines only; Sans runs the product. [vendor] D-22

**Apple** (D-30 to D-34)
- Two layers (WWDC26 talk 251): "Think of your app as two distinct layers: the UI layer ... and the content layer";
  "the content layer is the best opportunity to express your brand identity"; "lean into what's already familiar for
  people on iOS, rather than reinvent the wheel". Move brand colour out of bars into the scroll view, "That way,
  Liquid Glass controls sit above the content layer and pick up your brand color dynamically." Tint only for meaning:
  Slack tints new-info sections, unread badges, compose and the selected tab. [vendor] D-32 (transcript checked)
- "Custom components take refinement. So you should focus your time building them for areas of your app that have
  the biggest impact"; custom utilitarian components "can make the product appear less native - or even dated".
  Remove the logo from the navigation bar (NYT Cooking shows it on Home only and fades it on scroll). [vendor] D-32
- Hierarchy by layout, not decoration: "Instead of relying on decoration, hierarchy should be expressed through
  layout and grouping." [vendor] D-31
- Concentric geometry: three shape types, fixed, capsule (radius half the height), concentric (parent radius minus
  padding); look for corners "too pinched or flared"; a component used both nested and alone gets a concentric shape
  with a fallback radius. Capsules for touch; dense desktop controls stay rounded rectangles. [vendor] D-31
- Bars: "If your bar is feeling too crowded, use it as a cue to remove anything unnecessary"; do not group a symbol
  with a text button; the primary action (Done) stands apart and tinted; "each extra tab adds complexity". Where no
  clear symbol exists, "a text label is always the better choice." [vendor] D-31
- Glass stays out of content: "avoid putting glass in the content layer"; never glass on glass; "the content layer
  underneath is flat"; "Often the simpler design is actually better in the content area." [vendor] D-30, D-33g
- Naming (WWDC26 talk 290): names should "belong", "set expectations" and "work everywhere"; use the neutral term
  for sensitive values (Apple Cash shows "Balance", not "Spending Power", because at zero it "starts feeling like a
  judgment"); test a name in "Hey, check out X". [vendor] D-32
- Haptics and sound: use system patterns "according to their documented meanings", consistently, as a complement
  to visible feedback, matched to the animation; "the best haptic experience is one that people may not be
  conscious of, but miss when it's turned off"; optional; silent mode silences non-essential sound. [spec] D-34
- Motion: zoom transitions tie the tap target to its destination; "delayed load times or dropped frames translate
  poorly to peoples perception of your app, even if they couldn't pinpoint exactly why." [vendor] D-32

**Airbnb** (D-35 to D-37)
- Principles: "Fun, alive, and simple"; in every review, "do people need this? Do they want it? If no, then take it
  away"; "The delightful moments always have a utility behind them"; "a lot of the best design is an act of
  restraint" (Teo Connor, VP Design). [vendor] D-35, D-37
- Details: 3D animated icons in an in-house tile-based format called Lava (not Lottie) because off-the-shelf tools
  could not run them at app performance; the itinerary shows an open door with lights on at check-in and a closed,
  dark door at check-out; travel stamps sit at random angles "within a tightly defined range, there are rules about
  how 'off' they're allowed to be." [vendor; format detail third party] D-35, D-36, D-37
- Video was rejected on product pages because "you have to sit back and watch ... it can be quite passive"; a 2x2
  grid of key facts leads instead. [vendor] D-35
- Mobbin's 2025 Web App of the Year (published 2026-04): Airbnb "approaches motion as a product principle ... It
  orients, reinforces hierarchy, and guides attention." [vendor curation] D-67
- Consistency: a shared bar ("We all know where the bar for Airbnb should be") and a CEO "always in the pixels too,
  asking about the radius of a button". Org changed within 14 months: no pods in 2025 (Chesky), pods "each acting
  like a small startup" by mid-2026 (Connor). [vendor] D-36, D-37

**The Browser Company: Arc, then Dia** (D-55 to D-59)
- 2022: "We wanted to optimize for feelings"; minimalism criticised as "universal but utterly sterile". [vendor] D-55
- 2025 reversal, with numbers: "Only 5.52% of DAUs use more than one Space regularly. Only 4.17% use Live Folders"
  and 0.4% used Calendar Preview on Hover, against 40% and 37% of DAUs for Dia's chat-with-tabs and personalization.
  They name the cost a "novelty tax"; Arc was "a saxophone ... make it a piano" (Scott Forstall's advice).
  [measured, vendor] D-56
- Dia principles: "Familiar, but elevated"; the "Tuesday morning" test (anyone can switch "at 10am on a Tuesday
  morning"); "Every product has a novelty budget"; "A single obvious way to accomplish any task." [vendor] D-57
- Dia details: page colour extends into the active tab; bookmark and site-settings buttons appear only on hover over
  the URL ("show intent to interact"); the profile selector appears only if you use profiles; "We never show the
  user an update banner"; added tabs stack into a pile that animates on hover, "mostly superfluous but aims to
  reinforce the value of adding context"; "While Dia's overall design is quite restrained, in these moments we also
  aim to deliver our brand feeling." [vendor] D-57
- 2026: Arc's Spaces returned as opt-in "swipeable Profiles" after work on "purpose, values and naming"; sidebar
  tabs are an option on Windows. Novelty comes back once the familiar base holds. [vendor] D-58

**Raycast** (D-23 to D-26)
- Native-feel test (2026): "if someone used Raycast without knowing what it's built with, would they think it's a
  regular Mac app? If anything feels off - a wrong animation, a hover state that doesn't belong, a popover that
  clips at the window edge - we haven't done our job." [vendor] D-23
- Rules for web UI inside a desktop shell: no `cursor: pointer` on controls ("it immediately signals 'this is a
  website'"); no hover highlights on most controls; settings in a separate window, not a modal; popovers may extend
  past the window; "No flickering when views appear or transition." [vendor] D-23
- Frequency: "we are this weird app that you basically want to spend as little time as possible in. So our design
  is quite minimal"; "the best things we build is actually the things we don't build". [vendor] D-25
- Details: one icon set, outline style, "bolder stroke width", same stroke and corner rules; one bottom action bar
  that teaches shortcuts; a sound at the end of a Focus session because it was not complete without one. [vendor]
  D-24, D-25
- Store rules that keep thousands of third-party extensions consistent: actions in Title Case; icons on all actions
  or none; an ellipsis on submenu actions; commands named `<verb> <noun>` without articles ("Create Issue"); never
  return an empty list before data arrives, show the loading state, or "No results" flickers. [vendor, store spec]
  D-26
- Consistency: Thursday "Pixel Rumble" crit with founders; nightly internal builds used for weeks before release.
  [practice] D-25

**Notion** (D-27 to D-29)
- "Good tools get out of your way." Product colour is quiet; "we refrain from using bright colors within the Notion
  app", while campaigns use bold primaries. [vendor] D-27, D-29
- Spacing by adjacency (2026-03): list items whose neighbour is a list item get less padding so lists "chunk
  together"; paragraph spacing is visibly larger than line spacing. Standardised spacing, not a baseline grid.
  [vendor] D-27
- Type: system UI font by default, Lyon Text as the serif option, iA Writer Mono (third-party inspection; Notion
  publishes no spec). Illustration: Roman Muradov's black-and-white gestural drawings, the most recognisable Notion
  asset. [3p; vendor] D-29
- Ivan Zhao (secondary recap): "Most of the time, what matters is the dumbest path. Make that great"; "If someone's
  drunk, can they understand it?"; copy a UI "20 different ways just to see what falls out". [practice] D-28
- Consistency: biweekly "Design Lightning", about 20 people in 30 minutes, "If you spend more than three minutes
  getting ready for this, you're doing it the wrong way"; a UX writer built a writing agent that encodes microcopy
  and naming rules for the whole company. [practice] D-28

**Figma** (D-38 to D-40, D-88)
- UI3 method: "We started with extreme changes, stripping away features until they were missed ... then dial back as
  needed." [vendor] D-38
- Reversals after beta, each because it slowed people: floating panels re-attached ("Speed is a feature ... The nail
  in the coffin was learning that they slowed people down"); a dropdown went back to a checkbox because of the extra
  click; reordering width and height above x and y "disrupted muscle memory too much". [vendor] D-38
- Old language of "sharp edges, abstract icons, subtle affordances" became hard to parse as controls grew; UI3 added
  input backgrounds, dropdown borders, rounded corners and 200 hand-drawn icons; a tooltip-only label approach "was a
  deal breaker for accessibility". [vendor] D-38
- Web system: a "flex" component with 48 variants was cut to 24 after a usage script; centred text removed so left
  alignment is the default; developers get the exact transition time and easing. [vendor] D-40
- Config 2026: motion becomes a design-system primitive ("animate a component once, and that motion travels across
  every screen"); Dev Mode exposes "every timing value, every easing curve" to coding agents via MCP; Crisan: "taste
  is care", and accepting the first AI output "would be unacceptable to someone with a strong sense of taste."
  [vendor] D-39
- Make Designs (2024) was pulled when a weather prompt produced near-copies of Apple Weather. Cause, per Figma: new
  example screens "we simply didn't vet carefully enough. A few of those assets were similar to aspects of real
  world applications"; Dylan Field: "variability is too low". [vendor] D-88

**Canva** (D-41, D-42)
- "Informed simplicity" (Andrew Green): merge buttons, flows and dropdowns; ask "if a line is doing its work on a
  piece of UI - and if it's not, then let's get rid of it"; review whether it could be pushed "to be as simple as it
  can be". [vendor] D-42
- Easel design system: spacing in 8px units, breakpoints 600 / 900 / 1200, layout components own spacing.
  [vendor] D-42
- Canva Code 2.0 names the agent problem: vibe-coded output "drowns in the sea of sameness"; their fix is the brand
  kit applied in the same editor. Canva Craft plans "which elements appear, their spatial relationships, relative
  scale, visual hierarchy, and any text" before rendering, and was judged on "more than 25,000 pairs" by designers:
  "When automated evaluations and human judgments differed, we sided with the designer." [vendor] D-41

**Teenage Engineering** (D-43 to D-45)
- "we're only allowed to use six or eight colours in total, same with the typeface, we only write in lowercase with
  one font in a set of sizes that is in a system connected to a grid." Colours tied to meaning: "If it's orange or
  red, it means recording." [practice] D-43
- "When you design something, you need to exactly know why you do what you do, otherwise it's called styling."
  (secondary transcription of a Config 2024 talk) [practice] D-43
- Their site CSS confirms it: custom faces te-20 and te-40 at weights 100 and 300 only; colours `#fab413`,
  `#f05a24`, `#c0262c`, `#b81d13` over greys `#f5f5f5` to `#7f7f7f`; spacing tokens as fractions of viewport width;
  `text-transform: lowercase`. [vendor, code] D-45
- Wit with a job: the OP-1 cow's four stomachs show delay types; the medieval EP edition uses Old English type and
  Latin labels researched from Bible pages, "When you have a silly idea like that, you do it all the way."
  [practice] D-44
- Process: one decision-maker ("a single brain operation"), no user research, prototypes on tables, no design
  magazines: "you can't control your output, you can only control the input." [practice] D-43, D-44

**Nothing** (D-46 to D-49)
- Identity built in stages: dot-matrix type, monochrome graphics, sounds and the Glyph interface (OS 1 to 3); OS 5.0
  (2026-08-25) made Geist the system typeface, added a frosted material and wallpaper colour, and kept dot-matrix
  "more intentionally, where it can define character rather than compromise readability." [vendor] D-46
- Brand rules (fan wiki summarising the official guidelines): NDot 55 only for the logotype and product names;
  NDot 57 body use "Deprecated"; logo only in black and white. [secondary] D-49
- In September 2026 Carl Pei said the team must "get back to the spirit that defined us in the Phone (1) era";
  "Less but better is certainly desired, but only works if you hit the bullseye with higher certainty." Users had
  named lost personality. [vendor via press] D-48

**Family and Rainbow** (D-50 to D-54, D-69)
- Family: "simplicity, fluidity, and delight"; "We fly instead of teleport"; "We need to know how and why a
  transition makes sense before adding it. We treat the app as having unbreakable physical rules"; delight on a
  "Delight-Impact Curve", big in rare flows, small in daily ones (commas shift as you type an amount). [practice]
  D-50
- Polish must be uniform: unpolished rare features are "like going to a fancy restaurant but finding it has a dirty
  bathroom." [practice] D-50
- Tray rules: user-initiated; each tray a different height so the change reads; a title plus one icon to dismiss or
  go back; one piece of content or one primary action per tray; the tray adopts the flow's theme; trays for
  transient actions, full screens for places. Persistent components stay mounted across steps; a chevron morphs into
  a back arrow; labels morph on shared letters. [practice] D-50
- Method worth copying: he removed fluidity from some flows on purpose to show the difference. [practice] D-50
- Rainbow's open-source system: SF Pro Rounded; colours "modeled based on why something should be a certain color";
  a `Box` sets light or dark mode from its own background so nested text adapts; layout components own spacing,
  content components own none; text trimmed with Capsize to cap height and baseline; 10-step ramps with blue60
  `#0E76FD`; greys as alpha tints so they sit on any ground. [vendor, code] D-54

**Things** (D-60, D-61)
- Animation test (Werner Jainek, 2017, translated from Chinese): "the simplest way to judge if an animation is
  worth it: keep using it while building; if you get tired of it quickly, it is unnecessary." [vendor] D-61
  (verified in the source file)
- Details: Magic Plus (drag the + to insert exactly where wanted, to the margin for a heading); Type Travel (start
  typing anywhere to jump to a list); a to-do opens into "a clear white piece of paper" with extra fields "tucked
  away in the corner until you need them". Liquid Glass adopted lightly: "a touch of glass in the sidebar",
  "wider spacing that feels a bit more relaxed". [vendor] D-60
- Repeating to-dos ask "Make Exception" or "Update Rule" only when the choice matters; otherwise "no questions
  asked". [vendor] D-60
- Things 3 took about 3.5 years; "If it is not good, it is not released." Custom animation toolkit because Core
  Animation lacked the curves and springs they wanted. Apple's 2026 Mac App of the Year. [vendor] D-60, D-61

**Granola** (D-62, D-63)
- "Surprisingly unambitious in the tasks we help you with" (Sam Stephenson); design for the hardest user, someone in
  back-to-back meetings. [vendor] D-63
- "Your text stays in black. AI notepad additions appear in gray." [vendor] D-63 (verified)
- Brand (2026-02, Ragged Edge): "Calm, but with energy underneath"; Quadrant slab serif for display, Melange for UI;
  one green-yellow accent `#B2C248` with deep lime `#5B6F00` on buttons over warm greys (site measurement); a
  handwriting script from the founder's hand; voice "Less SaaS, more EQ." [vendor, studio, 3p] D-62
- Leaving out: collaborative notes were built, shipped and removed ("people missed it, but didn't really miss it
  that much"); six months of real-time UI cut because "Turns out it's super distracting." [practice] D-63

**Perplexity** (D-64 to D-66)
- 2023 brief to Smith & Diction: "We want the brand to feel like a Scandinavian subway system. Clean and considered
  but in an invisible sort of way ... Just a vessel for facts." FK Grotesk; "99% of this product was type"; colour
  "basically just on links only". [studio] D-64
- Henry Modisett: "Speed is the most important facet of user experience"; on anthropomorphism, "If your fork said
  'bon appétit' every time you picked it up, people would get sick of that." [practice] D-65
- 2026 refresh: custom PPLX Serif ("more voice into the Answer, where reading is central"), Sans, Mono and Narrow
  Serif; "Change too little, and nobody notices. Change too much, and people ask who you are"; guidelines shipped as
  tools, not a PDF ("The PDF is where the thinking goes to die"). [vendor] D-66

**Anthropic, Claude apps** (D-70 to D-78)
- Identity by Geist (Portland studio). Type moved in 2025 from Styrene and Tiempos to a bespoke Anthropic Sans,
  Serif and Mono (BSPK with Geist). In the app you type in Sans and Claude answers in Serif. [studio; converged
  evidence of the font change] D-70, D-71, D-72
- Published brand palette: `#141413`, `#faf9f5`, `#b0aea5`, `#e8e6dc`, accent `#d97757`, plus blue `#6a9bcc` and
  green `#788c5d`. The orange mark animates as the thinking indicator. [vendor] D-73, D-78
- Anthropic's own `frontend-design` skill lists "a warm cream background (near #F4F1EA) with a high-contrast serif
  display and a terracotta or warm-clay accent (often near #D97757 - Anthropic's own Claude-interaction accent, so on
  a user's brief it reads as a tell)" as the first generated-design default. [vendor] D-73 (verified)
- Jenny Wen: Cowork first shipped a wizard-like "really opinionated UI"; it "felt like there was a lot of competing
  visual elements", so most was removed and the home became Claude's to-do list. Technical detail is hidden more as
  trust grows; precise words ("memory", "context", "agents") replaced fluffy ones once people knew them.
  [vendor] D-75
- New look (2026-10): about 400 icons redrawn in a week "to simplify shapes, give them weight, align much better";
  colours "toned down ... to give your work space to shine"; a coworker: "I can't tell what's different, but boy it
  feels good"; opt-in with a way back. [vendor, via a summary of the designers' thread] D-76
- Mobile (2026-11-20): the team tried the native tab bar, then built a custom one "and gave more of the focus back
  to the input". [vendor] D-77
- Mobbin's 2025 Innovator winner: Claude "doesn't reduce itself for mobile ... The conversation begins immediately,
  and the design steps out of the way." [vendor curation] D-67

**OpenAI, ChatGPT apps** (D-79 to D-82)
- 2025 rebrand values: "simplify, space, imperfection and vivid"; "the point" (the cursor circle) sets letterforms,
  grid and spacing; OpenAI Sans with tabular figures; the Emotive Point is coded so it responds to input and is
  deliberately "non-human". [vendor] D-79
- ChatGPT itself still renders in the system font, not OpenAI Sans (inspection 2026-10). [3p] D-72
- Rules for apps inside ChatGPT, the most concrete public visual spec in scope: "Always inherit the system font
  stack"; "Don't use custom fonts, even in full screen modes"; brand colour only on logos, icons, badges and primary
  buttons; "Avoid custom gradients or patterns"; icons "monochromatic and outlined"; inline cards with at most "one
  primary CTA and one optional secondary CTA", "No deep navigation", "No nested scrolling", "No duplicate inputs";
  carousels of 3 to 8 items with one CTA each. [spec for that platform] D-80 (verified)
- Product advice: "Select capabilities, don't port your product"; widgets earn space with shortlists, comparisons,
  tables, timelines and charts. [vendor] D-80
- Ian Silber: treat "the model itself being a material that you work in"; onboarding by telling the model the user
  is new rather than building a tutorial. [vendor] D-82
- Counter-example: destination labels changed three times in two months (Scheduled, Tasks, More, Explore, More) and
  a December sidebar change was partly reversed within days. [3p tracker] D-81

### 2.3 Craft writers who show their work

**Emil Kowalski** (D-85, D-86), beyond the skill already covered
- Frequency decides motion: "I use Raycast hundreds of times a day. If it animated every time I opened it, it would
  be very annoying." Keyboard-initiated actions: "You should never animate them." [practice] D-85
- Use CSS transitions, not keyframes, for state-driven UI because "keyframes ... aren't interruptible" (Sonner's
  toasts jumped when added quickly). [practice] D-85
- Concrete values: Sonner enters with `translateY(100%)`, 400ms ease; stacked toasts offset by 14px and scaled 1,
  0.95, 0.9; swipe dismisses past a distance or at velocity above 0.11 px/ms. Vaul drawer: `cubic-bezier(0.32, 0.72,
  0, 1)` over 0.5s (from Ionic, to match iOS sheets); drag damps past the edge; a 100ms lock after scrolling to top;
  set `transform` on the element directly, because a CSS variable updated per frame lagged past about 20 items.
  Tooltips: `scale(0.97)` plus opacity, 125ms ease-out, origin-aware; the next tooltip instant. Never from
  `scale(0)`; he starts at 0.93. [practice] D-85
- Polish workflow (2026-12-03), in order: `/break-ui` (worst-case data: long, short, missing, huge, empty, non-Latin,
  emoji; fixes like `min-width: 0` and `Intl.PluralRules`); `/fix-layout-shift` (slow connection, cache off, phone
  and desktop, reserve space, matched font fallbacks, `tabular-nums`, content-sized skeletons); `/mobile-native`
  (hover only behind `@media (hover: hover)`, no tap highlight, `dvh`, inputs that zoom, content under the home
  indicator); `/review-animations` (each finding as Before / After / Why, ending in Approve or Block). `/interrupt-ui`
  (2026-12-08): interrupt every animation halfway, toggle five times in a second, press Escape mid-way; never
  disable a button to hide a bad transition. `/remove-animations` lists what it kept and why. `/choreograph`: lead,
  support, detail roles; staggers of 30 to 80ms per element and under about 300ms in total. [practice] D-86
- His premise for the 2026 course: "You can tell when an interface was built with AI. The spacing is off. The
  animations feel cheap, or there are too many of them. Everything looks like a template." [practice] D-86

**Rauno Freiberg** (D-83, D-84)
- Devouring Details (2025, 23 chapters) is paywalled; the outline covers inferring intent, interaction metaphors,
  ergonomics, physics, choreography, responsive interfaces and gestures. Its landing page: "some interactions just
  feel better without any motion at all." [practice] D-83
- "Quality is not a result of scale or resources. Quality is a function of patience and focus ... more likely you'll
  find 5 people aligned on taste and skill than 500." "Start by copying things that inspire you." Prototype in code
  until it is "very close to the feeling of production". [practice] D-84
- Vercel's design engineers weigh "implementation cost versus the impact on experience - for example, some
  animations are unnecessary because they are not the main focus." [vendor] D-84

**Paco Coursey** (D-87); no writing after 2023
- "What we call a delightful user experience is just delivering a faster path to user goals." [practice]
- His checklist of surfaces most builds skip: "Brand that scrollbar. Polish that :active state. Load a single
  typeface glyph to render the world's best ampersand ... Animate the transition between two open tooltips. Manually
  measure text and avoid line wrapping widows. Design favicons that reflect app state ... Design a whole new
  stylesheet for printing." [practice]
- Theme switch: inject `* { transition: none !important }` for the swap so it is instant and consistent.
  `backdrop-filter` breaks `border-radius` and animates badly in Chrome. [practice]
- cmdk: compound components over config objects, because object APIs "grow with edge-cases, like `image`,
  `detailedSubTitle`, `hideWhenRootSearch`". [practice]

**Benji Taylor's Stageshow skill** (D-51, D-52), the most concrete agent-facing craft file found
- Built by running a fresh agent with and without the skill, never fixing output by hand, only editing the skill.
  [practice] D-51
- Craft rules: UI text 11 to 15px; small text line-height at least 1.3; "Words keep a 12px inset"; row padding 12px
  (8px dense); "No near-tangents. Edges 1 to 3px apart read as an accident: line them up exactly, or part them by at
  least the gutter and never under 8px"; outer radius equals inner radius plus padding; one icon family, one
  stroke, one size (14 to 16px), filled at 14px and under; "Five inks and one accent to start"; "On dark themes
  depth comes from a lighter surface, not shadow"; "A filled button keeps its color under the pointer: one step of
  its own color, never a gray swap"; "AI features get no sparkle, wand or star, and no purple as the AI color. Show
  what the AI does." Centre labels on cap height with `text-box: trim-both cap alphabetic`. [practice] D-52
  (verified)
- Motion values: travel `cubic-bezier(0.45, 0, 0.1, 1)`; stagger 40 to 80ms; hover fills about 150ms; a page swap
  inside one window keeps the chrome and crossfades the body in 200ms with an 8px rise; press 0.965. Tuned for
  marketing demos: starting points, not product law. [practice] D-52
- Checking: agents "usually check ... by reading the code back or taking a screenshot once it has settled. Neither
  shows the motion in between." The skill films a contact sheet and flags one-frame jumps. [practice] D-51

**Jordan Singer** (D-88, D-89)
- From generating mocks (Diagram, Figma's First Draft) to making code the design surface: Mainframe's 2026 canvas is
  "a bet on the web/code as the source of truth". AI features "can quickly start to feel like cookie banners if not
  implemented tastefully" (secondhand). [practice] D-89

### 2.4 How they keep consistency at scale

- Shared code over shared documents: Raycast declares typed interfaces once for all runtimes (D-23); Things drives
  to-do display on Mac and iOS from the same code (D-60); Stripe Apps and ChatGPT apps ship component kits and limit
  overrides (D-19, D-80). [converged]
- Weekly small-defect rituals: Linear's Quality Wednesdays (D-13), Raycast's Pixel Rumble and pre-release paper-cut
  clusters (D-25), Notion's Design Lightning (D-28), Emil's weekly Polish loop (D-86). [converged]
- Scoring the main journeys on a coarse scale: Stripe's essential journeys, five colours, quarterly (D-17).
  [vendor]
- One named decider after the team narrows the options: Stripe's CEO taste call (D-18), Teenage Engineering's
  single veto (D-43), Things' designer-cofounder (D-61). [converged]
- Rules encoded where agents read them: Vercel's repo skill with lint rules and evals (D-21), Notion's microcopy
  agent (D-28), Linear's `/linear-way` skill trained on its posts and 40k+ customer requests (D-15), Perplexity's
  guidelines as tools (D-66), Claude Design's system read from the codebase (D-78). [converged]

### 2.5 How they decide what to leave out

- Strip until missed, then restore (Figma UI3, D-38). Ask "do people need this? Do they want it?" (Airbnb, D-35). Ask
  whether each line "is doing its work" (Canva, D-42). Prune the edges (Linear, D-10). [converged]
- Use counts where they exist: Arc's 0.4% to 5.5% feature use against 37% to 40% for Dia's core features (D-56).
  [measured]
- Remove what competes with the main task even after building it: Claude Cowork's opinionated first screen (D-75),
  Granola's collaborative notes (D-63), Dia's padlock icons on memory flows after testing showed people did not need
  them (D-58). [converged]
- Reveal on intent: Dia's hover-revealed URL actions and conditional profile selector (D-57); Things' fields tucked
  away until needed (D-60); a sidebar Starred section in Claude that appears after the first star (D-78).
  [converged]
- Mobbin's reading of its 2025 winners: "Every winner made a clear decision about what they were designing for, and
  then removed everything that got in the way of that." [vendor curation] D-67. Its dashboard study (2,108 screens,
  536 apps, April 2026 snapshot) praises Plausible's "Five stats. One chart. Two columns" and Revolut's "Balance.
  Three buttons." [measured counts, curated library] D-68

### 2.6 Sound and haptics

- Rare, earned and consistent: Apple's rules (D-34); Family plays sound only as a reward at completion (D-50);
  Raycast added a sound only where a session ends (D-25); Honk composed 62 sounds to the timing of each finished
  interaction (D-51); Rainbow consolidated haptics on one named API (`selection`, etc.) (D-54). [converged]
- On the web an agent rarely has haptics; the transferable rule is that feedback cues carry one meaning each and are
  never the only signal. [inference from D-34]

### 2.7 Products whose subject is AI

- Distinguish the human's content from the machine's by ink or face, not decoration: Granola black versus grey
  (D-63); Claude sans in, serif out (D-72); Perplexity serif Answer (D-66). [converged]
- No sparkle, wand or purple for AI features; show what the AI does (D-52). OpenAI's Emotive Point is deliberately
  "non-human" (D-79); Modisett's fork that says "bon appétit" (D-65). [converged]
- Agent state visible at a glance, an instant acknowledgement, a visible owner, stop means stop (Linear AIG, D-14).
  Show the plan for long tasks; hide internals as trust grows (Claude Cowork, D-75). [vendor]
- In 2026 Claude and ChatGPT both moved mobile navigation to a bottom tab bar within one day of each other (D-77,
  D-81). [vendor] A sign of category convergence, not a rule.

## 3. Methods an agent can run

1. **Two-layer pass** (Apple, D-31, D-32). List every element on the screen as control layer (bars, tabs, toolbars,
   navigation) or content layer. Control layer: platform-standard components, no custom backgrounds or borders, no
   logo, brand colour only on the primary action and the selected state. Content layer: brand colour, type voice,
   imagery and the signature. Then check hierarchy holds with grouping and layout alone.
2. **Novelty budget** (Dia D-57, Family D-50, Things D-61). Rank the screen's surfaces by how often a person meets
   them (many times a day, daily, weekly, once). Spend the one novel element on the product's core or a rare moment,
   never on a high-frequency control. Delight goes in rare flows; daily flows get small, fast feedback. For each
   animation, use it twenty times in a row; if it tires, cut it. Then check the rare flows are as polished as the
   main one.
3. **Subtractive refresh checklist** (Linear D-10, Apple D-31, Canva D-42). On any working screen: is navigation
   chrome quieter than content? Fewer and smaller icons, no coloured tiles behind icons? Separators only where space
   cannot group? Every header with actions in the same place across views? Every line doing a job? A crowded bar is a
   cue to move secondary actions into a menu.
4. **Three-input theme** (Linear D-11, Stripe D-16). Choose a base, an accent and a contrast level; generate the
   neutral and accent ramps in OKLCH with even perceptual steps; record which step distance guarantees AA for small
   text (Stripe's was five levels) and large text and icons (four); limit how much accent tints the neutrals.
5. **Strip until missed** (Figma D-38). Build the first pass with only what the primary task needs. Add back each
   control only when a task fails without it. Never reorder controls people already know; never hide a label behind
   a tooltip only.
6. **Papercut hunt** (Linear D-13, Raycast D-26, Emil D-86). One pass that looks only for named defects: a hover
   state that snaps out instead of fading (about 150ms); height jumps when content grows; adjacent buttons of
   different sizes; an empty list shown before data arrives; layout shift on a slow connection; hover styles not
   behind `@media (hover: hover)`; any animation that jumps when interrupted halfway.
7. **Friction log** (Stripe D-17). Walk the main journey end to end, including email, empty states, errors and
   settings; write each snag; score each step red to green on five levels.
8. **Motion check in motion** (Stageshow D-51, Family D-50). Record or sample frames of each transition; look for
   one-frame jumps and content that re-mounts instead of moving; compare with the animation removed and keep it only
   if it explains where something went.
9. **Constraint budget** (Teenage Engineering D-43, D-45). Before code, write the budget: number of colours with the
   meaning of each, one family, a fixed size set, a case rule, and one permitted break per screen. Any value outside
   it needs a sentence of reason.
10. **Plan the composition before rendering** (Canva Craft D-41). Elements, their relative scale, spatial
    relationships, hierarchy and text, written down first. (Matches v4's plan step.)
11. **Name test** (Apple D-32). Drop each feature or nav name into "Hey, check out X"; use the neutral term for
    sensitive values; keep the same name from button to confirmation; do not rename a destination once shipped.
12. **Rule writing for a project's own skill** (Vercel D-21). Each rule observable ("Destructive actions use Verb +
    Noun"), with a stable ID, a bad and a good example; deterministic rules go to a linter; a load trigger in
    `AGENTS.md`.
13. **Reference duel** (Mobbin D-68, Notion D-28). When two options are argued by taste, put live screens of named
    products beside both; or copy the UI "20 different ways" and keep what falls out.
14. **Native-feel pass for desktop-like web UI** (Raycast D-23). Default cursor on controls, no hover highlight on
    list items and buttons, no flicker on view change, settings outside modals.
15. **Embedded or widget UI** (OpenAI D-80). System font, brand colour only on the primary button and badges, at
    most two actions, no nested scroll, no tabs or deep navigation inside a card.

## 4. Traps and anti-patterns

- **Reproducing your exemplars.** Figma's Make Designs produced near-copies of Apple Weather because unvetted example
  screens resembled real apps; "variability is too low" (D-88). An agent given one reference screen tends to clone
  it. Take the system from a reference (density, colour roles, type behaviour), never its layout. [vendor]
- **Wearing the model's own house style.** Claude's cream, serif and terracotta default is Anthropic's own brand
  (`#faf9f5`, `#d97757`, serif replies), as Anthropic's skill states (D-73). Geist is v0's example font and now
  Nothing's system font (D-46). Each maker's look leaks into its model's output. [vendor, inference]
- **Novelty everywhere.** Arc's features reached 0.4% to 5.5% of daily users; The Browser Company called the cost a
  "novelty tax" and built Dia familiar (D-56). [measured]
- **An opinionated first screen that competes with the task.** Claude Cowork's wizard was removed for "competing
  visual elements" (D-75). [vendor]
- **Glass, blur or brand colour in the wrong layer.** Apple's own 2026 fixes (more diffusion, darker edges, a
  user-set tint slider) followed legibility complaints (D-33); its guidance keeps glass out of content and brand
  colour out of bars (D-30, D-32). [vendor]
- **Custom utilitarian controls.** They "can make the product appear less native - or even dated" (D-32); Figma
  reverted controls that broke muscle memory (D-38). [converged]
- **Web tells inside a desktop app.** Pointer cursors and hover highlights "immediately" signal a website (D-23).
  [vendor]
- **Non-interruptible animation.** Keyframes on state-driven UI jump when interrupted (D-85, D-86). [practice]
- **Judging motion from a settled screenshot** (D-51). [practice]
- **Uneven polish.** A beautiful main flow with rough rare flows reads as "a dirty bathroom" (D-50). [practice]
- **Identity faces used as text faces.** Nothing pulled dot-matrix back from body text to accents (D-46, D-49).
  [vendor]
- **Going calm without keeping a carried element.** Perplexity found its type "lost its personality once you were
  inside the product" (D-66); Nothing's CEO conceded the company "may have moved too quickly" after users said the
  personality was gone (D-48). [vendor]
- **Label churn.** ChatGPT renamed the same destinations three times in two months (D-81). [3p]
- **Accepting the first AI output.** "unacceptable to someone with a strong sense of taste" (Figma, D-39); "a
  gravitational pull to mediocrity" (Stripe, D-18). Mobbin nearly shipped an AI-drafted placeholder customer quote
  that lost its label across tools (D-68). [converged]
- **AI decoration.** Sparkles, wands, purple; a mark that talks like a person (D-52, D-65, D-79). [converged]
- **Config-object component APIs** that grow one edge-case prop at a time (cmdk, D-87). [practice]

## 5. What changed in 2026

- Apple, WWDC26 (2026-06-08): talk 251 sets the two-layer rule for brand on iOS; Liquid Glass revised for
  readability ("a natural process where we take a bold leap forward, and then we continue to iterate"), with more
  diffusion, darker edges, a system slider from Ultra Clear to Fully Tinted and a uniform toolbar when content
  scrolls under bars. One beta-1 hands-on reports the default scroll-edge effect moved from soft to hard, against
  2025 guidance; unconfirmed. (D-32, D-33)
- Linear's "calmer interface" (2026-03) and Orbit (2026-12-09), with agent guidelines (2026-04). (D-10, D-14, D-15)
- Anthropic: bespoke Anthropic Sans, Serif and Mono replaced Styrene and Tiempos (2025); Claude Design (2026-04-17);
  "new look" beta (2026-10) with 400 redrawn icons and quieter colour; mobile bottom tab bar (2026-11-20). (D-71,
  D-76, D-77, D-78)
- OpenAI: ChatGPT mobile redesign (2026-11-19); app UI guidelines moved under "Plugins", unchanged in substance.
  (D-80, D-81)
- Vercel: repo `product-design` skill with lint rules and evals (2026-06-25); Geist Serif (2026-10-30). (D-21, D-22)
- Nothing OS 5.0 (2026-08-25) adopted Geist and a frosted material, then the CEO's partial walk-back (2026-09).
  (D-46, D-48)
- Perplexity's custom PPLX type family; Granola's rebrand (2026-02); Notion's page spacing (2026-03) and sidebar;
  Raycast 2.0 as a web UI in a native shell (2026-05). (D-66, D-62, D-27, D-23)
- Figma Config 2026: motion tokens in the design system and timing values handed to coding agents; design agent GA
  (2026-10-06). Canva Craft plans composition before rendering (2026-10). (D-39, D-41, D-88)
- Emil Kowalski's Polish workflow (2026-12-03) and `/interrupt-ui` (2026-12-08); Benji Taylor's Stageshow
  (2026-10-31). (D-86, D-52)
- Mobbin's first Awards (2026-04) and data studies on dashboards, onboarding and streaks. (D-67, D-68)
- Ending or changing: Family's iOS app winds down (no new users from 2026-04-01); Teenage Engineering says it will
  stop making synthesisers; Dia brought Arc's Spaces back as opt-in profiles. (D-53, D-44, D-58)
- The direction of travel across design-led products is calmer chrome, one carried element in the content, and
  rules encoded for agents. None of the companies reversed toward more decoration.

## 6. Conflicts with the current skill (ui-craft v4)

Most of v4 is confirmed. These lines are contradicted, dated or worth sharpening.

1. **craft.md, Working surfaces: "Distinctiveness comes from the type, the colour roles ..."** Confirmed and
   sharpened by Apple's two-layer rule and Linear's refresh. Add the rule: controls and navigation stay standard and
   quiet; brand colour, type voice and the signature live in the content; brand colour leaves the bars. (D-32, D-10)
2. **SKILL.md "Spend boldness in one place" and craft.md motion frequency.** v4 applies frequency to motion only. The
   sources apply it to all novelty: a novelty budget spent on the product's core or on rare moments, never on
   high-frequency controls; and rare flows polished to the same level as the main one. (D-57, D-50, D-56)
3. **tells.md, cream-serif-terracotta and "Habits by model family".** Add the reason, which Anthropic itself states:
   it is Claude's own brand. The general form: each model drifts to its maker's house style (Claude to Anthropic's
   palette and serif; v0 to Geist). This makes the tell predictable for new models. (D-73, D-72)
4. **tells.md, "Glass and backdrop blur as a look".** Keep it for the web. Add the exception and its boundary: on
   Apple platforms the system's glass belongs to the control layer and is fine there; never in content, never glass
   on glass. (D-30, D-33)
5. **craft.md Typography, "Not lighter than weight 400 for body text."** Stripe sets 22px body at weight 300 and
   Teenage Engineering uses only 100 and 300 (third-party measurement and site CSS). Sharpen to "at body sizes up to
   about 18px", and note that light weights at large sizes are a legitimate house voice. (D-19, D-45)
6. **craft.md Motion.** Add: state-driven UI uses transitions, not keyframes, so it can be interrupted, and each
   animation is tested by interrupting it halfway; hover-out fades rather than snapping (Linear's value is 150ms);
   judge motion from frames, not a settled screenshot (v4 lessons note one storefront case; make it a check).
   (D-85, D-86, D-13, D-51)
7. **craft.md "The surfaces you did not draw".** Extend with Paco's list: the `:active` state, favicon reflecting
   state, print stylesheet, widows, the transition between two tooltips; and theme switches without per-element
   transitions. (D-87)
8. **craft.md Colour.** Add the three-input generation (base, accent, contrast) and the step-distance contrast
   guarantee; Stripe's audit that default small-text greys failed AA is a direct warning for tinted greys.
   (D-11, D-16)
9. **No section on products whose subject is AI.** v4's tells mention sparkle icons. Add positive rules: separate
   human and machine content by ink or face; show agent state, owner and a stop; no anthropomorphic mark.
   (D-14, D-52, D-63, D-72)
10. **No guidance on sound and haptics.** Add a short rule: one meaning per cue, rare, as a complement to visible
    feedback, optional. (D-34, D-50)
11. **direction.md step 3, "take the system, not the props".** Confirmed by Figma's Make Designs failure; add that a
    reference product's layout is the most dangerous thing to copy, because exemplars are reproduced. (D-88)
12. **Lessons, "Specific but flat loses".** Sharpened by the 2026 refreshes: finish in a working product is mostly
    invisible detail ("I can't tell what's different, but boy it feels good"; "If most people don't immediately notice
    what changed, that's probably a good sign"). The reviewer should not expect a working screen's quality to show as
    decoration. (D-76, D-10)
13. **tells.md type list.** Geist and Space Grotesk appear in v4's list; Geist is now Nothing's system face and
    Vercel added Geist Serif, so Geist Serif is a candidate next reflex for "editorial but technical" briefs. Watch,
    do not ban yet. (D-22, D-46)
14. **Stageshow timings versus v4's "one authored moment, then stillness".** Stageshow's "nothing on screen sits
    still for more than three seconds" is for demo videos only; it does not conflict for product pages, but an agent
    loading both should know the scope. (D-52)

## 7. What transfers to an agent building a small product

Cheap to copy (rules, checks and small budgets that need no team):
- Two-layer split, brand colour out of bars, tint only for meaning (Apple).
- Calm chrome plus one carried element in the content (Claude serif replies, Granola ink, Perplexity Answer serif).
- Novelty budget and the delight-impact curve; the "tire of it" test.
- Subtractive refresh checklist; strip until missed; "is this line doing work".
- Three-input OKLCH theme with step-distance contrast.
- Constraint budget with a meaning per colour and one break per screen.
- Concentric radii and the near-tangent rule (align exactly or part by 8px or more).
- Emil's Polish workflow as scripted checks; interrupt test; frame-sampled motion check.
- Friction log of the main journey; papercut hunt for named defects.
- Naming test and stable labels.
- Agent and AI-feature rules (state, owner, stop, ink, no sparkle).
- A bounded vocabulary: tokens plus a lint rule against raw values and component overrides.

Only with a design team, users or time:
- Custom typefaces (Anthropic Sans, PPLX, OpenAI Sans, Figma Sans), commissioned icon sets (Figma's 200, Claude's
  400 in a week), illustration by named artists, 3D icon pipelines (Airbnb's Lava), bespoke sound design. Copy the
  discipline (one family set well, one icon set at one stroke), not the asset.
- Telemetry-driven pruning (Arc's usage data, Figma's beta reversals); essential-journey scoreboards; weekly crits
  with many eyes. An agent can imitate the pass but not the diversity of observers; a fresh reviewer is the nearest
  substitute.
- A single decider with years of taste (Teenage Engineering, Things). An agent working alone should not copy "no user
  research" without that person; it should defer taste calls to the person who owns the product.

## 8. Open questions

- Is calm chrome costing recognisability? Nothing and Perplexity both report losing personality when they went
  neutral; Linear and Claude report the opposite feeling. No measurement either way.
- iOS 27's default scroll-edge effect (soft or hard) is reported only by a beta-1 hands-on.
- No public motion values (durations, springs) from Linear beyond 150ms hover-out, Stripe, Raycast, Notion, Airbnb,
  Anthropic or OpenAI. Stageshow's are for demos.
- Rauno's Devouring Details chapters are paywalled; the most detailed interaction-craft text in scope is unread.
- Whether Geist (now Nothing's system face) and Geist Serif become the next reflex fonts.
- Teenage Engineering's single veto without research and Figma's telemetry-led reversals are opposite methods; the
  sources do not settle which an agent with one owner should follow, beyond "someone must decide".
- Stripe's 2026 homepage details come from third-party write-ups of a YC talk; the transcript was unreachable.
- Claude's "new look" designer quotes come through a summary of an X thread, not the thread itself.
- No screenshots were captured for this note; the visual claims rest on the companies' text and third-party
  measurements.

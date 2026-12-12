# Visual foundations: type, colour, layout, motion, depth and imagery (agent E, 2026-12-12)

The concrete visual craft an agent needs in 2026 to make work look finished and not generated: which faces and
sources, which colour method and values, how composition is moving, which motion is now native CSS, and how
studios art-direct texture, 3D, icons and generated images. Built on what `references/research/` (2026-11)
already holds; this note adds what those files did not cover, what changed between 2026-06 and 2026-12, and two
measurements made for this note (Lithuanian glyph coverage, Google Fonts metadata).

All source texts are in `sources/E/`. Screenshots there: `gallery-recentdesign*.png` (recent.design, the site
godly.website now redirects to, front page and scrolled), `gallery-siteinspire*.png` (SiteInspire newest
entries), `gallery-awwwards-sotd*.png` (Awwwards Sites of the Day list, partly covered by a cookie dialog).

## 1. Sources read

| Key | Title | URL | Date | Kind |
|---|---|---|---|---|
| E1 | Google Fonts metadata extract (popularity rank, axes, dateAdded for 1,961 families) | https://fonts.google.com/metadata/fonts | fetched 2026-12-12 | measured (vendor data, extracted by agent E) |
| E2 | Lithuanian glyph coverage check of 46 Google Fonts and 16 Fontshare families | own script, `measurement-lithuanian-coverage.md` | 2026-12-12 | measured (agent E) |
| E3 | Google Fonts guide: requirements, glyph sets | https://googlefonts.github.io/gf-guide/requirements.html | current | spec (vendor) |
| E4 | googlefonts/glyphsets README (GF Latin Core contents) | https://github.com/googlefonts/glyphsets | current | spec (vendor) |
| E5 | Google Fonts guide: diacritics | https://googlefonts.github.io/gf-guide/diacritics | current | spec (vendor) |
| E6 | Google Fonts Knowledge: optical size axis | https://fonts.google.com/knowledge/glossary/optical_size_axis | current | vendor |
| E7 | Pixelambacht: Optical size, the hidden superpower of variable fonts | https://pixelambacht.nl/2021/optical-size-hidden-superpower | 2021-06-17 | practice |
| E8 | Google Fonts Knowledge: Pairing typefaces | https://fonts.google.com/knowledge/choosing_type/pairing_typefaces | current | vendor |
| E9 | 9to5Google: Google releases Google Sans Flex | https://9to5google.com/2025/11/18/google-sans-flex-font-available/ | 2025-11-18 | news |
| E10 | ITF: Introducing Fontshare | https://www.indiantypefoundry.com/news/introducing-fontshare | undated launch post | vendor |
| E11 | ITF Free Font License (Fontshare EULA) | https://www.fontshare.com/licenses/itf-ffl | current | spec (licence) |
| E12 | Collletttivo studio page | https://www.collletttivo.it/studio | 2023-10-06 | vendor |
| E13 | Use & Modify: About | https://usemodify.com/about | current | practice |
| E14 | Chrome: CSS text-box-trim | https://developer.chrome.com/blog/css-text-box-trim | 2025-01-14 | vendor |
| E15 | MDN: text-box-trim (Baseline status) | https://developer.mozilla.org/en-US/docs/Web/CSS/text-box-trim | fetched 2026-12-12 | spec |
| E16 | MDN: font-size-adjust (Baseline status) | https://developer.mozilla.org/en-US/docs/Web/CSS/font-size-adjust | fetched 2026-12-12 | spec |
| E17 | Monotype: Why AI brands are obsessed with serif fonts | https://www.monotype.com/company/thought-leadership/why-ai-brands-are-obsessed-serif-fonts | 2026-05-06 | vendor |
| E18 | Tailwind CSS v4.0 announcement | https://tailwindcss.com/blog/tailwindcss-v4 | 2025-01 | vendor |
| E19 | Tailwind v4 default theme.css extract | https://raw.githubusercontent.com/tailwindlabs/tailwindcss/main/packages/tailwindcss/theme.css | fetched 2026-12-12 | vendor (code) |
| E20 | Evil Martians: Exploring the OKLCH ecosystem and its tools | https://evilmartians.com/chronicles/exploring-the-oklch-ecosystem-and-its-tools | 2025-05-28 | practice |
| E21 | evilmartians/harmonizer README | https://github.com/evilmartians/harmonizer | current | practice (tool) |
| E22 | MDN: contrast-color() | https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/contrast-color | fetched 2026-12-12 | spec |
| E23 | Smashing: Building self-correcting colour systems with contrast-color() | https://www.smashingmagazine.com/2026/05/building-self-correcting-color-systems-contrast-color | 2026-05-28 | practice |
| E24 | WebKit: Announcing Interop 2026 | https://webkit.org/blog/17818/announcing-interop-2026 | 2026-02-12 | vendor |
| E25 | Linear: How we redesigned the Linear UI (part II) | https://linear.app/now/how-we-redesigned-the-linear-ui | 2024-03-28 | practice |
| E26 | Radix Colors: Understanding the scale | https://www.radix-ui.com/colors/docs/palette-composition/understanding-the-scale | current | vendor |
| E27 | Apple HIG: Dark Mode | https://developer.apple.com/design/human-interface-guidelines/dark-mode | fetched 2026-12-12 | spec (platform) |
| E28 | Chrome: High definition CSS color guide | https://developer.chrome.com/docs/css-ui/high-definition-css-color-guide | current | vendor |
| E29 | material-color-utilities README | https://github.com/material-foundation/material-color-utilities | current | vendor (tool) |
| E30 | WebKit: Introducing CSS Grid Lanes | https://webkit.org/blog/17660/introducing-css-grid-lanes | 2025-12-19 | vendor |
| E31 | MDN: Subgrid | https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout/Subgrid | fetched 2026-12-12 | spec |
| E32 | Creative Boom: 10 trends creatives are so over in 2026 (reader survey) | https://www.creativeboom.com/insight/10-trends-creatives-are-so-over-in-2026/ | 2026-04-21 | practice (survey, n not stated) |
| E33 | Studio Meyer: Web design trends 2026, the May reality check | https://studiomeyer.io/en/blog/webdesign-trends-2026-reality-check | 2026-05-08 | practice |
| E34 | Reizoko: Every good idea now has an expiry date | https://www.reizoko.jp/en/articles/every-good-idea-now-has-an-expiry-date.html | 2026-08-27 | practice (essay) |
| E35 | unslopui: Why v0, Lovable and Cursor websites look the same | https://unslopui.org/blog/why-v0-lovable-cursor-websites-look-the-same | 2026-11-20 | practice |
| E36 | thereallo: The uncanny valley of AI frontends | https://thereallo.dev/blog/the-uncanny-valley-of-ai-frontends | 2025 (undated) | practice |
| E37 | Gallery captures: recent.design, SiteInspire, Awwwards SOTD | see screenshots in `sources/E/` | 2026-12-12 | observation (agent E) |
| E38 | Figma: State of the Designer 2026 | https://www.figma.com/blog/state-of-the-designer-2026/ | 2026-02-12 | measured (survey, n = 906) |
| E39 | Cannyworx: Scroll animation website examples, 10 award winners | https://www.cannyworx.com/blog/scroll-animation-websites | 2026-12-02 | practice (cites Awwwards scores) |
| E40 | InfoQ: Firefox 159 enables CSS scroll-driven animations | https://www.infoq.com/news/2026/12/firefox-159-scroll-animations/ | 2026-12-04 | news |
| E41 | MDN: animation-timeline (Baseline status) | https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-timeline | fetched 2026-12-12 | spec |
| E42 | WebKit: A guide to scroll-driven animations with just CSS | https://webkit.org/blog/17101/a-guide-to-scroll-driven-animations-with-just-css | 2025-06-20 | vendor |
| E43 | web.dev: Same-document view transitions are Baseline newly available | https://web.dev/blog/same-document-view-transitions-are-now-baseline-newly-available | 2025-10-16 | vendor |
| E44 | WebKit: Two lines of cross-document view transitions | https://webkit.org/blog/16967/two-lines-of-cross-document-view-transitions-code-you-can-use-on-every-website-today/ | 2025-05-21 | vendor |
| E45 | MDN: View Transition API | https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API | fetched 2026-12-12 | spec |
| E46 | Motion docs: transitions, spring | https://motion.dev/docs/react-transitions, https://motion.dev/docs/spring | fetched 2026-12-12 | vendor |
| E47 | Material 3: Motion physics system, specs and web conversion | https://m3.material.io/styles/motion/overview/how-it-works, /specs | 2025-05 | spec (platform) |
| E48 | Emil Kowalski: You don't need animations; remove-animations skill | https://emilkowal.ski/ui/you-dont-need-animations, https://www.skills.sh/emilkowalski/skills/remove-animations | essay undated; skill 2026-10-28 | practice |
| E49 | NN/g: Scrolljacking 101 | https://www.nngroup.com/articles/scrolljacking-101/ | 2023-08-06 | measured (qualitative usability study) |
| E50 | WebKit: Features in Safari 26.0 | https://webkit.org/blog/17333/webkit-features-in-safari-26-0 | 2025-09-15 | vendor |
| E51 | CSS-Tricks: Grainy gradients | https://css-tricks.com/grainy-gradients/ | 2021-09-13 | practice |
| E52 | paper-design/shaders README | https://github.com/paper-design/shaders | fetched 2026-12-12 | vendor (tool) |
| E53 | web.dev: WebGPU is now supported in major browsers | https://web.dev/blog/webgpu-supported-major-browsers | 2025-11-25 | vendor |
| E54 | Google: Nano Banana Pro prompting tips | https://blog.google/products/gemini/prompting-tips-nano-banana-pro | 2025-11-20 | vendor |
| E55 | Google Cloud: The ultimate Nano Banana prompting guide (Nano Banana 3) | https://cloud.google.com/blog/products/ai-machine-learning/ultimate-prompting-guide-for-nano-banana | 2026-12-09 | vendor |
| E56 | OpenAI: GPT-Image-2.6 prompting guide | https://developers.openai.com/api/docs/guides/image-prompting | fetched 2026-12-12 | vendor |
| E57 | Midjourney docs: Style Reference | https://docs.midjourney.com/hc/en-us/articles/32180011136653-Style-Reference | fetched 2026-12-12 | vendor |
| E58 | Figma: Introducing Figma Weave | https://www.figma.com/blog/welcome-weavy-to-figma | 2025-10-30 | vendor |
| E59 | Barrel: AI-rendered content for Waterloo | https://www.barrelny.com/posts/using-ai-rendered-content-to-scale-ingredient-storytelling-for-waterloo | 2026-10-27 | practice (studio case) |
| E60 | Nord Security design team: AI is a tool. Own it. | https://nordsecurity.design/case-studies/ai-is-a-tool-own-it | 2026-09-14 | practice (in-house case) |
| E61 | Hire Digital: Why AI campaign images require visual systems | https://hiredigital.com/blog/why-ai-campaign-images-require-visual-systems-and-how-we-build-them | 2026-06-22 | practice (studio case) |
| E62 | Focus Lab: Gen AI needs rules. We write them. | https://www.focuslab.agency/blog/gen-ai-needs-rules-we-write-them | 2026-11-18 | practice (studio case) |
| E63 | Fast Company and Creative Bloq on Pentagram's Performance.gov | https://www.fastcompany.com/91240809/..., https://www.creativebloq.com/design/ive-never-seen-anything-like-this-before-... | 2024-12-05, 2024-12-14 | practice (studio, reported) |
| E64 | Klarna brand: Art direction | https://brand.klarna.com/art-direction | current | practice (brand guide) |
| E65 | GitLab Pajamas: Photography | https://design.gitlab.com/brand-design/photography | current | practice (brand guide) |
| E66 | Xe design: Photography | https://design.xe.com/foundations/photography | current | practice (brand guide) |
| E67 | Zé Monteiro: ModuLine illustration system | https://zemonteiro.com/moduline-illustration-system/ | 2024-05-28 | practice |
| E68 | Lucide: icon design principles | https://lucide.dev/contribute/icons/design-principles | fetched 2026-12-12 | vendor |
| E69 | Central Icon System (style controls) | https://centralicons.com | fetched 2026-12-12 | vendor |
| E70 | Google: Material Symbols guide | https://developers.google.com/fonts/docs/material_symbols | current | vendor |
| E71 | Awwwards 2025 Site of the Year record (directory) | https://techstartup.directory/news/awwwards-2025-off-brand-lando-norris-site/ | 2026-10-30 | news (weak) |

Not reachable or not usable: Velvetyne's site (returned only a political banner), Phosphor's README, Land-book
(HTTP 403), Pentagram's own Performance.gov case page (404), Monotype's Type Trends page (2025 report only, no
content), Awwwards' annual awards page (empty to the reader).

## 2. Findings by subtopic

### 2.1 Typography

**Sources of quality free type**

- Google Fonts held **1,961 families** on 2026-12-12; **179 were added since 2025-01-01** (88 sans, 38 display,
  24 handwriting, 20 serif, 9 mono). Most are script or brand releases; very few are new Latin text serifs.
  `[measured]` scope: Google Fonts metadata, fetched 2026-12-12 [E1].
- Latin text and display additions an agent has probably not seen used to death (all have latin-ext unless noted):
  Atkinson Hyperlegible Next (2025-01, wght), Big Shoulders family (2025-02, opsz + wght), Special Gothic
  (2025-04, wdth + wght), TikTok Sans (2025-04, opsz/slnt/wdth/wght; by Grilli Type, Contrast Foundry, Type
  Network), Mozilla Headline and Mozilla Text (2025-07, Studio DRAMA), Libertinus Serif/Sans/Serif Display
  (2025-07/08), Epunda Sans and Epunda Slab (2025-08), Zalando Sans with Expanded and SemiExpanded (2025-09),
  Alan Sans (2025-09), Elms Sans (2025-11), Stack Sans Headline/Text/Notch (2025-11, by Koto), Google Sans Flex
  (2025-11-12, ROND/opsz/slnt/wdth/wght), Science Gothic (2025-11, contrast/slnt/wdth/wght), Google Sans
  (2025-12-09, GRAD/opsz/wght), SN Pro (2026-01), Datatype (2026-03, mono, wdth/wght), Miranda Sans (2026-04),
  Finlandica Headline and Text (2026-05), Strichpunkt Sans (2026-05, wdth/wght), Pliant (2026-06, wdth/wght),
  Geist Pixel (2026-06), Scoutie Sans and Valley Sans (2026-08), Libre Caslon Condensed (2026-09), Isometra
  (2026-09), Redaction 10 to 100 (2026-10-28, MCKL). Note that BBH Bartle, Bogle and
  Hegarty (2025-12) lack latin-ext. `[measured]` scope: Google Fonts metadata [E1]. A list is not a
  recommendation: each still has to be chosen from the subject (see section 3).
- Google Sans Flex, Google's brand face and the base of Material 3 Expressive's rounded variant, became public
  under the OFL in 2025-11. `[vendor]` [E9][E1]. Because it is Google's own product face, it carries "Google"
  as strongly as Inter carries "SaaS"; treat it like a borrowed brand.
- Fontshare (Indian Type Foundry) offers free commercial fonts, but they are **not open source**: the ITF Free
  Font License forbids modifying, **subsetting or format-converting** the files, forbids redistributing them
  (including through a "repository"), and forbids making them "available as a selectable font for third-party
  users to create, edit, customize or generate their own content" in any SaaS, design tool or template editor.
  Self-hosting for your own site is allowed. `[spec]` licence text fetched 2026-12-12 [E11][E10]. Consequence:
  a Fontshare face can brand a product's own pages, but cannot be one of the fonts a user picks inside a
  site or page builder, and must not be committed to a public repo or re-subset by a build tool.
- Open-source foundries and curators: Collletttivo (Milan, since 2017, "the first Italian Open Source digital type
  foundry", over 200,000 downloads) [E12]; Use & Modify (Raphaël Bastide's hand-picked selection of libre fonts,
  which also links Velvetyne's list of libre foundries) [E13]. `[practice]` These are where faces with
  character live that models do not default to; licences are OFL or similar, but check each family's coverage
  (below), since libre display faces often ship a short character set.

**Diacritics and Lithuanian**

- GF Latin Core, the minimum glyph set every Google Fonts family addressing Latin languages must ship, contains
  all Lithuanian letters (Ą ą Č č Ę ę Ė ė Į į Š š Ų ų Ū ū Ž ž). GF Latin Kernel, the minimum for families whose
  main script is not Latin, matches ASCII and covers English only. `[spec]` [E3][E4]
- Measured: all 33 mainstream Google Fonts text and display families tested (Inter, Geist, Space Grotesk,
  Instrument Serif, Fraunces, Playfair Display, Cormorant, DM Sans, Outfit, Plus Jakarta Sans, Funnel Display,
  Bricolage Grotesque, Google Sans Flex, Newsreader, Young Serif, Syne, Unbounded, Manrope, Literata,
  Italianno and others) and all 16 Fontshare families tested (Satoshi, General Sans, Clash Display, Cabinet
  Grotesk, Switzer, Zodiak, Gambetta, Erode, Sentient, Chillax, Supreme, Panchang, Boska, Author, Tanker, Clash
  Grotesk) contain every Lithuanian letter at weight 400. The failures were display and novelty faces: **Bagel
  Fat One** misses all 18; **Fredoka, Silkscreen and Rampart One** miss ą č ę ė į ų ū (both cases) but **have
  š and ž**. `[measured]` scope: weight 400 only, 46 Google families + 16 Fontshare families, 2026-12-12 [E2].
- The trap in that result: Š and Ž are in Windows-1252, so a font built to that legacy set passes a spot check on
  "šž" and still breaks on "ąčęėįųū". The test string must include ą ė į ų ū. `[measured]` [E2]
- Lithuanian dictionary and teaching text marks stress with combining accents on i and j (soft-dotted letters);
  a font needs a `ccmp` substitution to drop the dot under a top mark, and GF's guide shows the correct and
  broken renderings of `į́`. Ordinary Lithuanian UI text does not need this. `[spec]` [E5]

**Variable fonts and optical sizes**

- Only **29 of 1,961** Google Fonts families have an `opsz` axis: Ballet, Big Shoulders (3), Bodoni Moda (2),
  Bricolage Grotesque, DM Sans, Fraunces, Google Sans, Google Sans Flex, Hedvig Letters Serif, Imbue, Inter,
  Jaro, Literata, Merriweather, Montagu Slab, Newsreader, Nunito Sans, Pathway Extreme, Piazzolla, Playfair
  (2.0, not Playfair Display), Roboto Flex, Roboto Serif, Source Serif 4, Texturina, TikTok Sans, Truculenta.
  567 families have at least one variable axis. `[measured]` [E1]
- Optical size changes the drawing, not just the size: small optical sizes get lower stroke contrast, wider
  spacing and a taller x-height. Browsers apply it automatically (`font-optical-sizing: auto`, the default) by
  matching `opsz` to the CSS px size; `font-variation-settings: 'opsz' N` overrides it. `[vendor]` [E6][E7]
  Default: use a face with `opsz` when one family must serve both 12 px captions and 72 px display, and leave the
  browser's automatic mapping on.
- Material Symbols uses the same mechanism for icons: FILL 0 to 1, wght 100 to 700, GRAD (Google's examples: -25
  for low emphasis, 200 for high), opsz 20 to 48, in one variable font, so icon stroke can match text weight and grade. `[vendor]` [E70]

**Pairing and scale**

- Google's own pairing guidance starts with "do we really need a secondary typeface?" and lists only four
  reasons for one: a change of context (data next to editorial text), adjusting the brand's personality,
  missing weights, widths or italics, and missing language support. When pairing, look for shared traits
  (x-height, contrast, width) at sibling, cousin or distant-relative strength; "when in doubt, pair a serif and
  a sans" (Jason Santa Maria). `[vendor]` [E8]
- Tailwind v4's default text scale is exactly 12, 14, 16, 18, 20, 24, 30, 36, 48, 60 px (`--text-xs` to
  `--text-6xl`) with line heights 1.33, 1.43, 1.5, 1.56, 1.4, 1.33, 1.2, 1.11, 1, 1; its spacing unit is
  0.25rem. `[vendor]` [E19] This is the same scale ui-craft v4 offers as its example (see section 6).
- `text-box: trim-both cap alphabetic` trims the half-leading above cap height and below the baseline, so equal
  padding looks equal and type aligns optically with icons and boxes. Chrome 133 shipped it (2025-01); MDN marks
  `text-box-trim` **Baseline 2026, newly available since August 2026**. `[spec]` [E14][E15]
- `font-size-adjust` is Baseline 2024, newly available. `[spec]` [E16] Use it on fallback stacks so a slow web
  font does not reflow the page.

**What reads as an AI default now**

- Google Fonts usage rank (1 = most used): Roboto 2, Open Sans 3, **Inter 5**, Montserrat 7, Poppins 8, Lato 10,
  **DM Sans 21, Playfair Display 22**, Manrope 28, **Outfit 32, Plus Jakarta Sans 33**, Figtree 39, IBM Plex Sans
  49, Cormorant Garamond 57, **Space Grotesk 59**, Bricolage Grotesque 72, **Instrument Serif 75, Fraunces 77**,
  Google Sans Flex 81 (one year after release), **Geist 87**, Newsreader 108. `[measured]` scope: Google's
  usage rank on 2026-12-12 [E1]. The reflex list in tells.md maps onto the top hundred of the most-served
  fonts on the web; a face's popularity rank is a cheap proxy for "will read as default".
- Practitioners name Inter and Geist as the two faces AI builders know ("It only knows two fonts: Inter and
  Geist"), along with shadcn/ui, Lucide icons, `--radius: 0.5rem` and `py-24` section padding as the
  recognisable kit. `[converged]` two independent practitioners [E35][E36]
- Tailwind's own v4 announcement uses `--font-display: "Satoshi"` as its example theme token. `[vendor]` [E18]
  This is a plausible route by which Satoshi entered model defaults; it is not proven.
- Serif adoption by AI companies is spreading to other industries as the "authoritative, trustworthy, human"
  signal (Monotype, citing its creative director Charles Nix). `[vendor]` [E17] Read with the v4 tells: the
  serif-for-trust move is now an industry convention, not a distinguishing choice.

### 2.2 Colour

**OKLCH tooling and defaults**

- Tailwind v4 (2025-01) rewrote its whole default palette from rgb to `oklch`, "taking advantage of the wider
  gamut to make the colors more vivid", and implements opacity with `color-mix(in oklab, ...)`. `[vendor]` [E18]
  Every Tailwind v4 project ships P3-capable OKLCH colours by default, so OKLCH alone no longer distinguishes a
  palette.
- Tailwind v4's grays show what "tinted neutral" means numerically: slate chroma 0.003 (50) to 0.046 (500) at
  hue 248 to 266; gray 0.002 to 0.034; zinc 0 to 0.016 at hue 286; stone 0.001 to 0.013 at hue 49 to 106;
  neutral 0. The default brand-looking accents sit at chroma 0.233 (indigo-500) and 0.25 (violet-500).
  `[vendor]` [E19] Default for a custom neutral ramp: one hue taken from the accent or the subject, chroma about
  0.005 to 0.02 at the light end and up to about 0.03 to 0.045 in the mid-tones, and never the framework's
  stock gray.
- Evil Martians' OKLCH toolchain (2025-05): oklch.com picker and converter; **Harmonizer** (web app and Figma
  plugin) generates palettes with "consistent chroma and contrast across all levels and hues" using OKLCH and
  APCA (WCAG selectable), in P3 or sRGB, exporting Tailwind, CSS variables and JSON; **apcach** (JS) computes
  colours at a target contrast, including "the most saturated color possible within a given contrast
  requirement"; Polychrom (Figma contrast); Roman Shamin's UI palette generator that derives primitives, text,
  borders, surfaces and a dark mode from one brand colour. `[practice]` [E20][E21]
- Harmonizer's design point is levels, not hues: "you can change colors of the same level and be sure the text
  contrast remains exactly the same". `[practice]` [E21] That is the property that makes per-subject palettes
  safe: hue can come from the subject while the level guarantees contrast.

**Colour roles**

- Radix's 12-step scale assigns a job to every step: 1 app background, 2 subtle background, 3 UI element
  background, 4 hover, 5 active/selected, 6 subtle borders, 7 element borders and focus rings, 8 hovered
  borders, 9 solid backgrounds, 10 hovered solid, 11 low-contrast text, 12 high-contrast text. `[vendor]` [E26]
- Linear replaced 98 hand-set variables per theme with **three inputs: base colour, accent colour and contrast**,
  generated in LCH; the contrast input yields high-contrast accessibility themes automatically. To make the UI
  "more neutral and timeless" they limited "how much chrome (blue in our case) was used in the calculations"
  and made text and neutral icons darker in light mode and lighter in dark mode. `[practice]` [E25]
- `contrast-color(<color>)` returns white or black, whichever contrasts more; **Baseline 2026, newly available
  since April 2026**, and an Interop 2026 focus area. MDN warns that WCAG AA is not enough for mid-tones: on
  `#2277d3` it returns black, "which is not readable for small text". Smashing notes WCAG 2.x guarantees one of
  black or white passes 4.5:1 and shows tinting the result with relative colour syntax,
  `oklch(from contrast-color(var(--bg)) l 0.05 var(--bg-hue))`, which can push a borderline pair into failure.
  `[spec]` [E22][E23][E24] Default: use `contrast-color()` only for user-chosen or data-driven colours (labels,
  tags, avatars), never as a substitute for designing the main roles, and lint the result.

**Dark mode**

- Apple: dark palettes are "not necessarily inversions" of light ones; iOS uses two background sets, base
  (dimmer, recedes) and elevated (brighter, advances), and switches a popover or sheet to elevated
  automatically. Minimum 4.5:1, and **"for custom foreground and background colors, strive for a contrast ratio
  of 7:1, especially in small text"**. Dim white-background images so they do not glow; icons may need an
  outline only in dark mode; test with Increase Contrast and Reduce Transparency on. `[spec]` [E27]
- Linear's dark mode comes from the same three-input generator as light mode, with elevation (background,
  foreground, panels, dialogs, modals) computed in LCH. `[practice]` [E25] Together with Apple: surfaces get
  lighter as they rise, and the dark theme is generated from the same roles, not inverted by hand.
  `[converged]` [E25][E27]

**Wide gamut (P3)**

- Display P3 offers about 50% more colours than sRGB in supporting browsers, and mixing in P3 or OKLCH avoids the
  grey middle of sRGB mixes. `[vendor]` [E28] Harmonizer and apcach both generate in P3 directly. [E21][E20]
- Use: saturated accents and gradients that look vivid on modern phones. Gamut-map or provide an sRGB fallback
  for colours outside sRGB, and check contrast on the sRGB rendering, since that is what many screens show.
  `[practice]` [E20][E28]

**Choosing a palette from a subject**

- Material Color Utilities ships the pipeline Google uses for dynamic colour: `quantize` (Celebi: Wu then
  WSMeans) turns an image into N colours, `score` ranks them as a source colour, `dislike` checks and fixes
  "universally disliked colors", and `scheme` builds a full role scheme from one colour. Available in
  TypeScript (`@material/material-color-utilities`), Dart, Java, Kotlin, Swift, C++. `[vendor]` [E29] This is
  a runnable way to take a palette from a photograph of the subject's real material instead of from the model's
  memory.
- Studios extract palettes from real art direction, not hex lists: Xe's photography palette is "cream, navy,
  terracotta, warm wood and muted earthy tones", "in the spirit of Kodak Portra 400", with the brand blue kept
  "in the design layer, not a filter"; Klarna keeps contrast-colour combinations "to a minimum for maximum
  impact". `[practice]` [E66][E64]

### 2.3 Layout and composition

**What the galleries show (2026-12)**

- godly.website now redirects to **recent.design** ("A daily curation of exceptional design, websites and
  tools"; sections for Websites, OG Images, App Screenshots, App Icons, Launch Videos and, new, "Skills"). Its
  front page on 2026-12-12 was dominated by tactile rendered objects (a glossy red push button, a clay-like
  pouch, a chrome sneaker render), dark product UI shown at detail scale, risograph and collage print work,
  and very few "landing page" compositions. A sponsor tile reads "Your AI doesn't know what good design looks
  like. mobbin.com/mcp". `[practice]` observation [E37]
- SiteInspire's newest entries (2026-11/12) are led by real photography (a kitchen fitter, a fashion label, a
  furniture brand's wood grain), archive grids of captioned photographs, big plain sans wordmarks in one strong
  colour, and index-style portfolios. Its own category list puts "Typographic", "Grid Layout", "Unusual Layout"
  and "Minimal" among the most popular. `[practice]` observation [E37]
- Awwwards Site of the Year 2025: landonorris.com by OFF+BRAND (also Users' Choice; built with Webflow, WebGL,
  Rive and 3D); Developer Site of the Year 2025: Messenger by abeto (Three.js, WebGL); E-commerce of the Year
  2025: Scout Motors by Locomotive. `[practice]` [E39]; one directory could not confirm the SOTY entry on
  Awwwards' own page [E71]. Award-level motion sites score lower on accessibility and speed than on animation in
  Awwwards' own Dev Award breakdown: Mana Yerba Mate 9.20 animations vs 7.40 accessibility, Messenger 9.00 vs
  7.60, Don't Board Me 6.80 performance. `[measured]` scope: Awwwards jury scores as reported by [E39].

**What is dated (2026)**

- Creative Boom's 2026 reader survey of creatives, "one creative trend you're already tired of": AI slop
  (including an "overused yellow hue" in trend images), AI caricatures, glassmorphism and Liquid Glass,
  gradients, lazy minimalism ("minimalism close to absence of design"), lazy maximalism, Canva and template
  culture ("all the flesh/beige Canva stuff"), Y2K nostalgia, bento grids, and motion for its own sake.
  `[practice]` survey, n not published [E32]
- Studio Meyer's six-month check of its own 2026 forecast: bento grids, dark mode and token-based design systems
  held up; kinetic typography, glassmorphism 2.0 and organic blob shapes "overpromised" (blob heroes "almost
  never ship on B2B SaaS, e-commerce or any conversion-critical flow"); 3D/WebGL underdelivered; the surprise
  was an "anti-grid brutalism" counter-movement (raw HTML aesthetics, monospace everything) in tech and indie
  launches. `[practice]` one studio's editorial assessment, explicitly not a market study [E33]
- Reizoko's argument for why techniques expire: a design move was "a claim about effort"; when generation makes
  it free, it reads as dishonest. Its list of moves now spent: scroll-triggered fade-up, hover lift, blurred
  gradient blobs, gradient text, sun-and-moon theme toggle, the cream-serif-clay "tasteful default", scroll-
  pinned sticky-left/swapping-right sections, **grain and noise overlays**, the AI-looking hero image. Its
  predictions of what goes next: variable-weight "breathing" headlines, text-scramble reveals, oversized
  editorial type with a tiny caption beside it, WebGL shader heroes. It estimates a technique's half-life is now
  under a year. `[practice]` essay; the half-life is the author's estimate [E34]
- The two practitioner lists (Creative Boom survey, Reizoko) and the gallery observation agree on the direction:
  value has moved from techniques to things that cost real effort in the world: photography of the actual
  place and people, a real client and a real number, a licensed or uncommon face used with conviction.
  `[converged]` [E32][E34][E37]

**Grids and editorial layout tools**

- Subgrid is Baseline widely available: use it so card internals, captions and figure rows align across
  columns, the core of an editorial grid. `[spec]` [E31]
- CSS Grid Lanes (`display: grid-lanes`), the agreed form of masonry, was introduced by WebKit in Safari
  Technology Preview 234 (2025-12): three lines (`display: grid-lanes; grid-template-columns: repeat(auto-fill,
  minmax(250px, 1fr)); gap: 16px`) give a JS-free masonry gallery. `[vendor]` [E30] Its shipping status in
  stable browsers in 2026-12 was not confirmed by a primary source; use it only as progressive enhancement over
  a normal grid.
- Interop 2026 focus areas that matter for composition: anchor positioning, container style queries, `shape()`
  for responsive curved clip paths (Safari 18.4 first), scroll snap, advanced `attr()`. `[vendor]` [E24]

### 2.4 Motion

**What the platform does natively now**

- **Scroll-driven animations are Baseline newly available since 2026-10-27**, when Firefox 159 enabled
  `animation-timeline` with `scroll()` and `view()` by default; Safari shipped them in 26.0 (2025-09), Chrome
  in 115. `[spec]` [E40][E41][E50] Declare `animation-timeline` after the `animation` shorthand or the shorthand
  resets it; gate older browsers with `@supports (animation-timeline: scroll())`. [E40]
- WebKit's own guide wraps every scroll-driven animation in `@media not (prefers-reduced-motion)` and narrows
  `animation-range` (for example `0% 50%`) so an element settles halfway up the viewport and then stays still.
  `[vendor]` [E42]
- **Same-document view transitions are Baseline newly available since 2025-10-14** (Firefox 144):
  `document.startViewTransition()`, `view-transition-name`, `view-transition-class`, `match-element`, and
  `:active-view-transition`. `[spec]` [E43][E45]
- **Cross-document view transitions** take two lines, `@view-transition { navigation: auto; }`, and by default
  keep unchanged elements in place and crossfade the rest; supported in Safari 18.2 and Chrome/Edge 126, about
  85% of users in 2025-05, and an Interop 2026 focus area. WebKit's guidance: a plain crossfade does not
  introduce motion and is not known to cause problems for motion-sensitive users, so it need not be removed
  under reduced motion; zooms, slides and parallax should be. `[vendor]` [E44][E24]
- `@starting-style` (entry transitions without JS) is first-class in Tailwind v4. `[vendor]` [E18]

**Springs**

- Motion (formerly Framer Motion) documents two spring models: physics springs (`stiffness`, `damping`, `mass`)
  that carry the velocity of an interrupted gesture, and duration springs (`duration` plus `bounce`) that always
  take the same time and can be exported as pure CSS. Defaults: `bounce` 0.25, tween `duration` 0.3 s,
  `damping` 10, `mass` 1. Newer options: `visualDuration` (the time the spring appears to arrive, with the
  bouncy tail after it, which makes springs easy to coordinate with timed animations), negative `bounce` down
  to -1 (overdamped: quick start, slow settle, no overshoot), and `mass: "auto"` for layout animations so larger
  elements move with more weight. `[vendor]` [E46]
- Material 3 Expressive (2025-05) replaced its easing-and-duration system with a spring physics system: two
  schemes, **expressive** (overshoots, "for most situations, particularly hero moments") and **standard**
  (minimal bounce, "for utilitarian products"); two token types, **spatial** (position, size, rotation, corner
  radius; may overshoot) and **effects** (colour, opacity; never overshoot); three speeds, fast for small
  components, default for partial-screen, slow for full-screen. `[spec]` [E47]
- Material's web conversion table gives cubic-bezier stand-ins: expressive fast spatial `0.42, 1.67, 0.21, 0.90`
  350 ms; expressive default spatial `0.38, 1.21, 0.22, 1.00` 500 ms; expressive slow spatial `0.39, 1.29, 0.35,
  0.98` 650 ms; standard spatial `0.27, 1.06, 0.18, 1.00` at 350 / 500 / 750 ms; effects (both schemes) `0.31,
  0.94, 0.34, 1.00` 150 ms, `0.34, 0.80, 0.34, 1.00` 200 ms, `0.34, 0.88, 0.34, 1.00` 300 ms. `[spec]` [E47]
  Use springs when motion can be interrupted or follows a gesture; the curves only when it cannot.

**Good motion and gimmick**

- Emil Kowalski: ask the purpose first; frequency of use decides (Raycast, opened hundreds of times a day, has no
  animation, "the optimal experience"); never animate keyboard-initiated actions; UI animation "should generally
  stay under 300ms" (a 180 ms dropdown feels more responsive than 400 ms); tooltips delay once, then open
  instantly. His 2026-10 `remove-animations` skill reverses the burden of proof for agents: "Agents add motion by
  default ... each one is defensible alone while together they make the product feel slow", but motion that
  bridges a jarring change (a toast that would teleport, a panel that must show its origin) stays.
  `[practice]` [E48]
- NN/g's scrolljacking study: most participants were "at least mildly disoriented"; long scrolljacks were read as
  bugs; short ones that progressively disclosed relevant information (BBC News) were tolerated and even helped;
  task-oriented users were "highly annoyed". `[measured]` qualitative usability study, n not stated in the
  extract [E49]
- Cannyworx's motion brief for clients asks for: purpose, the two or three sections that move and the ones that
  stay still, three words for how the brand moves, references with what exactly is liked, target device and
  network, INP target of 200 ms or less, reduced-motion behaviour and pause controls, fallbacks, and motion
  specs (durations, easing, triggers). Its lesson from the 2025 SOTY: "motion that matches the subject. Speed
  for a racing driver." `[practice]` [E39]
- Motion as a technique is now the most-copied tell: the scroll fade-up and hover lift are named as spent by both
  a practitioner survey and an essay. `[converged]` [E32][E34]

### 2.5 Depth, texture and imagery

**Grain, noise, shaders and 3D**

- The standard web grain is an SVG `feTurbulence` (`type='fractalNoise' baseFrequency='0.65' numOctaves='3'
  stitchTiles='stitch'`) layered under a gradient with brightness and contrast boosted. `[practice]` [E51]
  In 2026 grain overlays are named as a "checkbox" texture [E34], and Impeccable's Codex block (in the earlier
  research, 03-community-skills) flags `feTurbulence` grain as a model tell. `[converged]` Use texture only
  when it comes from the subject's real material (a scan of the paper, the fabric, the print), not as a global
  overlay.
- Paper Shaders: zero-dependency canvas shaders (`@paper-design/shaders`, `@paper-design/shaders-react`),
  designed visually in Paper and exported as code (MeshGradient, DotOrbit and others), versioned 0.0.x with
  breaking changes, so pin the version. `[vendor]` [E52] A shader hero is predicted to go the way of the
  fade-up [E34]; Studio Meyer reports WebGL rarely justifying its cost outside product viewers and configurators.
  [E33]
- **WebGPU is supported in Chrome, Edge, Firefox and Safari** (2025-11-25): Chrome 113 desktop, Chrome 121
  Android 12+, Firefox 141 Windows and 145 macOS Tahoe on ARM, Safari 26.0. Linux, Intel Macs and Firefox
  Android still in progress. `[vendor]` [E53][E50] Default: WebGL or WebGPU only when the 3D carries
  information (a product you rotate, a route, a configurator), loaded after the first screen is usable, with a
  still image as fallback. `[practice]` [E39][E33]
- What is current in curated work is tactile realism: rendered objects with real material (glossy plastic,
  paper, chrome) shown close up, not abstract blobs and orbs. `[practice]` observation [E37]

**SVG illustration craft**

- ModuLine shows illustration as a system: a single centred stroke of 1 pt on every element so anything can sit
  next to anything, all shapes as vectors, a palette of 8 base colours plus brand spot colours with modular
  shadow and highlight systems, and every SVG named and tagged. "Consistency and speed usually pull against each
  other. A system lets you have both." `[practice]` [E67] Lucide's rules give the icon-scale equivalent: 24 px
  canvas, 1 px safe zone, 2 px centred stroke, round caps and joins, 2 px corner radius on shapes 8 px and
  larger, 1 px below. `[vendor]` [E68]

**Generated images without slop (how studios do it)**

- Every studio case read follows the same structure: decide the visual system first, generate inside it,
  refine by hand. Hire Digital's four stages are visual direction (a reference board where "every reference
  earns its place against a clear filter"), model selection (Flux.2 Max generates photoreal bases, Nano Banana 2
  edits), prompt logic ("Prompts don't generate images. They translate decisions"), and refinement; AI does "80
  to 90 percent" of production and "the last 10 to 20 percent is what separates a brand from AI sameness".
  Barrel (Waterloo, 2026-10) chose one of three concepts first, generated product shots in Figma Weave and fruit
  in Midjourney, unified them with a preset grain-and-saturation filter, and had a designer retouch "nearly every"
  image, especially packaging labels the model altered. Nord: "Stop prompting, start directing"; "No prompt
  lottery"; they built a recurring character ("Saily lady") to replace stock. Focus Lab encoded a client's
  cyberpunk "universe" into a Gemini tool driven by four inputs (composition, location, subject, lighting), down
  to "the precise level of dampness of the city streets". `[converged]` four independent studios, 2026
  [E59][E60][E61][E62]
- Pentagram (Performance.gov, 2024-12): over 1,500 illustrated icons made with Midjourney "based on a bespoke
  illustration style created for the project"; the designer first painted the style by hand "with paint and
  tape", and would not use "more than five prompts". `[practice]` reported [E63] The pattern: hand-made style
  source first, model second.
- Prompt structure from the model makers converges on: subject, composition/framing, action, location, style,
  then camera, lens, light and film stock as appearance cues, exact text in quotes, roles assigned to each
  reference image, and for edits "change only X" plus a keep clause listing what must stay identical.
  `[converged]` Google and OpenAI [E54][E55][E56] Google's 2026-12 realism recipe adds a short avoid list:
  "Avoid: airbrushed skin, HDR, CGI sheen, stock-photo posing". [E55] OpenAI's interface-preview advice:
  "describe the product as if it already exists ... avoid concept art language". [E56]
- New capabilities (2026): Nano Banana 3 (Google, guide dated 2026-12-09) outputs transparent PNG cutouts,
  layer decomposition into aligned transparent layers, layered SVG with live editable text, HEX colour and
  reference-font matching, 1K to 8K; GPT-Image-2.6 (Flare and Sunburst) supports transparent backgrounds,
  **SVG output** (for example a scalable logo), looping GIF, a `markup` overlay to guide edits, and `quality`
  up to `max`. Midjourney's `--sref` accepts image URLs or style codes with `--sw` 0 to 1000 (default 100) and
  `--sref random`; its docs now reference V8.X and V9. `[vendor]` [E55][E56][E57]
- Known limits the vendors and studios state: small text and fine detail still fail (Google, Nano Banana Pro);
  logo lockups, typographic systems and brand-exact application "remain unreliable" and need a design-tool pass
  (Hire Digital); models alter packaging details plausibly but wrongly (Barrel); character drift across batches
  (Hire Digital). `[converged]` [E54][E59][E61]
- Figma bought Weavy (2025-10-30) and runs it as Figma Weave, a node-based canvas where each step can use a
  different model (Flux and Ideogram for realism, Nano Banana or Seedream for precision, Veo or Sora for video)
  followed by manual edits (lighting, masks, grading). "Good enough is not enough—it's merely mediocre."
  `[vendor]` [E58]

**Photography direction**

- The best brand photography specs are technical, not adjectival. Xe defines three principles (real, grounded,
  consequential) and six qualities: one warm directional light source with soft chiaroscuro; uncluttered
  background with negative space and the candid subject off-centre; colour "in the spirit of Kodak Portra 400",
  "never a yellow, amber or grey cast"; a named palette; "real, unretouched skin with visible texture", "never a
  posed, catalogue smile"; the feel of medium-format film with shallow depth of field. Two personas, five shot
  types each. `[practice]` [E66]
- GitLab's guide covers stock, in-house and AI-generated images under one set of guardrails: no heavily edited or
  unnatural hues, no visual inaccuracies, nothing "too cinematic or fantasy-like", no people "acting"; text over
  a photo only in white or charcoal over the least-detailed area, never combined with graphic overlays.
  `[practice]` [E65]
- Klarna: a concept first ("magic from the mundane"), optimistic natural light, close-up and medium framing for
  the hero story, real settings, and the product UI shown literally only lower in the funnel. `[practice]` [E64]
- Xe, GitLab and Klarna agree on the realism standard (natural light, real settings, unstaged people) and on
  writing the brief as light, framing, colour and texture. `[converged]` [E64][E65][E66]

**Icon systems beyond Lucide defaults**

- Lucide plus three feature cards is named as part of the AI kit. `[converged]` [E35][E36]
- Alternatives with real controls: Material Symbols (2,500+ glyphs, Apache 2.0, FILL/wght/GRAD/opsz axes, so
  icons can match text weight and animate fill on state change) [E70]; Central Icon System (line or filled;
  stroke 1, 1.5 or 2 px; corner 0 sharp, round, 1, 2 or 3 px; React packages; paid tier) [E69]; a bespoke set
  drawn to the direction's construction, which at Pentagram scale meant 1,500 icons from one painted style
  [E63]. `[vendor]` / `[practice]`
- Default: choose stroke weight to match the body text weight at the size used (Material's GRAD and wght make
  this explicit), corner treatment to match the direction's radius, and keep one family. `[vendor]` [E70][E68]

## 3. Methods an agent can run

**A. Choose a typeface from the subject, not from memory** (assembled from [E1][E2][E8][E11][E13])

1. Write the type voice in subject terms (the signage, print, labels or handwriting of the product's world).
2. Name your first three instincts and set them aside (ui-craft v4). Then check each candidate's Google Fonts
   popularity rank in `https://fonts.google.com/metadata/fonts` (`familyMetadataList[].popularity`); anything in
   the top 100 needs a stated reason. [E1]
3. Search beyond Google: Use & Modify, Collletttivo, Velvetyne's libre list, and Google Fonts' 2025 to 2026
   additions sorted by date. [E13][E12][E1]
4. Check the licence against the use: OFL for anything a user can pick in an editor or that a build tool will
   subset; Fontshare's ITF FFL only for the product's own pages, self-hosted, unmodified, never in a public repo
   or a template picker. [E11]
5. Check coverage with the real test string `ąčęėįšųūž ĄČĘĖĮŠŲŪŽ „“ – …` in every weight and italic used. For a
   Google family, request `https://fonts.googleapis.com/css2?family=NAME&text=<test string>` and read the cmap of
   the returned files; a missing letter is absent from the subset. Never accept š and ž as proof. [E2]
6. Only add a second family for one of Google's four reasons (context, personality, missing styles, missing
   language); otherwise use the primary family's weights, widths and optical sizes. [E8]
7. Prefer a family with `opsz` when one face serves both small text and display; leave `font-optical-sizing:
   auto`. [E1][E6]
8. Set `text-box: trim-both cap alphabetic` on headings and buttons (Baseline 2026-08) and `font-size-adjust` on
   the fallback stack. [E14][E15][E16]

**B. Build a palette from the subject in OKLCH** (from [E20][E21][E25][E26][E29])

1. Take one or two photographs of the subject's real material (the product, the place, the printed matter). Run
   Material Color Utilities' `QuantizerCelebi` and `Score` on them to get ranked source colours, or pick by eye
   from the photo. [E29]
2. Decide the strategy (restrained, committed, full, drenched; ui-craft v4) and the scene (light or dark).
3. Generate ramps in Harmonizer or with apcach: fixed levels with target contrast per level against the page
   background, hues from step 1, P3 export with sRGB fallback. [E21][E20]
4. Map ramps to roles by Radix's 12 jobs, or Linear-style to three inputs (base, accent, contrast) that generate
   the rest, which also yields a high-contrast theme for free. [E26][E25]
5. Neutrals: hue from the accent or subject, chroma 0.005 to 0.045 (Tailwind's own tinted grays sit there);
   limit how much accent leaks into neutrals if the result should feel timeless. [E19][E25]
6. Dark theme from the same generator: base and elevated surfaces, elevated lighter; aim at 7:1 for small custom
   text; dim white-background images. [E27]
7. `contrast-color()` only for runtime colours (tags, user labels), behind `@supports`, then lint. [E22][E23]

**C. Motion budget for one page** (from [E39][E42][E44][E47][E48])

1. List every moving thing; for each, write its purpose and how often a person sees it. Delete anything seen
   many times a day or started from the keyboard. [E48]
2. Pick one authored moment that matches how the subject moves (three words: "precise, calm, confident"). [E39]
3. Page navigation: `@view-transition { navigation: auto; }` crossfade; it can stay under reduced motion.
   Same-page state changes: `startViewTransition` with named elements. [E44][E43]
4. Scroll: CSS `animation-timeline: view()` with a short `animation-range` (`entry 0% entry 100%` or `0% 50%`),
   inside `@media not (prefers-reduced-motion)`, `transform` and `opacity` only; never pin a section for
   several screens. [E42][E49][E39]
5. Interruptible or gesture-driven motion: Motion springs with `visualDuration` and `bounce` 0 to 0.25 on working
   surfaces; overshoot only for spatial movement on expressive surfaces and never on colour or opacity.
   [E46][E47]
6. Check INP 200 ms or less on a mid-range Android before sign-off. [E39]

**D. Art-direct generated imagery** (from [E55][E56][E59][E60][E61][E62][E63])

1. Fix the visual system before generating: one reference board where each image is there for a named reason
   (light, framing, palette, texture, posture), plus a written spec in Xe's form (light, composition, colour/film
   stock, palette, people, format). [E61][E66]
2. Where possible, make the style source by hand first (a painted or drawn sample, a real photo), and generate
   from it as a reference, with few prompts. [E63]
3. Prompt as a translation of those decisions: subject, action, location, composition, style, then camera, lens,
   light, film stock, an avoid list; exact text in quotes; each reference image given a role. [E54][E55][E56]
4. Use one model to generate and another (or a masked edit with a keep clause) to refine; change one thing per
   step. [E61][E55][E56]
5. Retouch by hand: labels, logos, typography, hands, product details. Apply one shared finishing filter so a set
   reads as one. [E59]
6. Never present generated images as documentary of real people, a real venue or a real product state.
   (Inference from GitLab's "no visual inaccuracies" rule and the studios' manual label repair, not a quoted
   rule.) [E65][E59]

**E. Spot a spent technique before using it** (from [E32][E33][E34][E37])

Before adding any effect, ask: would a generator add this unprompted (fade-up, hover lift, grain overlay, shader
hero, bento grid, glass panel, blob hero, scroll-pinned section, text scramble, breathing variable headline,
oversized type with a tiny caption)? If yes, it needs a reason from the subject or it goes. Prefer what costs
real-world effort: actual photographs, real numbers, a face used with conviction.

## 4. Traps and anti-patterns

- **Checking diacritics with š and ž.** Fredoka, Silkscreen and Rampart One have š ž but lack ą č ę ė į ų ū;
  Bagel Fat One has none of the Lithuanian letters. `[measured]` [E2]
- **Subsetting or offering Fontshare fonts in an editor.** Build tools that subset fonts and template editors
  that let users pick fonts both breach the ITF FFL. `[spec]` [E11]
- **Treating the framework's numbers as design.** The 12/14/16/18/20/24/30/36/48/60 scale and 0.25rem spacing are
  Tailwind's defaults; `--radius: 0.5rem` and `py-24` on every section are named as AI tells. `[converged]`
  [E19][E35]
- **Swapping one default for the predictable opposite.** unslopui's own example of a "better" prompt specifies
  a `#F7F5F0` background, Newsreader display, Inter body and a left hero with a screenshot on the right: the
  cream-serif-split-hero combination ui-craft v4 already lists as the escape default. `[practice]` [E35] The
  Reizoko essay puts it as "trading one default for another isn't taste, it's just a longer commute to the same
  place". [E34]
- **`contrast-color()` as a contrast system.** It only returns black or white, chooses by WCAG 2 maths, and on
  mid-tones picks a colour that is unreadable at small sizes; tinting its output can fail AA. `[spec]` [E22][E23]
- **Dark mode by inversion.** Apple: dark colours "aren't necessarily inversions"; use base/elevated surfaces and
  7:1 for small custom text. `[spec]` [E27]
- **Global grain and shader heroes.** Named as spent, and shader heroes add runtime weight. `[practice]`
  [E33][E34]
- **Award-site motion on a business site.** Award winners trade accessibility and speed for animation (9.20 vs
  7.40); a visitor who needs a phone number or a price cannot make that trade. `[measured]` scope: Awwwards jury
  scores [E39]
- **Long scrolljacks.** Read as bugs, disorienting, and hated by task-focused users. `[measured]` qualitative
  [E49]
- **Animating keyboard actions and daily interactions.** `[practice]` [E48]
- **Prompt lottery for imagery.** One-off prompts without a locked system drift across a set; models change
  packaging labels, hands and brand details plausibly; small text fails. `[converged]` [E59][E60][E61][E54]
- **Generic AI photo grade.** The "overused yellow hue" and golden-hour gradient look are named by working
  creatives; GitLab bans "unnatural hues" and "too cinematic or fantasy-like" images. `[converged]` [E32][E65]
- **Borrowing a platform's brand face.** Google Sans Flex reads as Google; Inter Display reads as Linear; Geist
  reads as Vercel. (Inference from [E9][E25][E36]; no measurement.)

## 5. What changed in 2026

- **Platform**: `contrast-color()` Baseline 2026-04; `text-box-trim` Baseline 2026-08; scroll-driven animations
  Baseline 2026-10-27 (Firefox 159); same-document view transitions Baseline since 2025-10; cross-document view
  transitions and scroll-driven animations are Interop 2026 areas; WebGPU in all four engines since 2025-11; Grid
  Lanes introduced 2025-12 (stable status unconfirmed). [E15][E22][E24][E30][E40][E41][E43][E53] Pure-CSS
  scroll and page motion removes the JS-library cost that used to keep motion rare, which makes the motion
  budget, not the implementation, the constraint.
- **Type**: Google Sans Flex and Google Sans became open (2025-11, 2025-12); Google Fonts passed 1,961 families,
  with 2026 additions mostly sans and brand faces; MCKL's Redaction joined in 2026-10. [E1][E9]
- **Motion systems**: Material moved its defaults from easing curves to springs (2025-05) and endorses overshoot
  for expressive spatial motion. [E47] Motion added `visualDuration`, negative bounce and `mass: "auto"`. [E46]
- **Imagery**: image models now output transparent layers, layered SVG with editable text and vector logos
  (Nano Banana 3, GPT-Image-2.6) [E55][E56]; studios moved from "AI image" to "AI image system" with encoded art
  direction and client-side generators (Focus Lab, Hire Digital, Nord, Barrel). [E59][E60][E61][E62]
- **Taste**: designers' 2026 fatigue list now includes gradients, glass, bento grids, beige template work, lazy
  minimalism and motion for its own sake [E32]; the cream-serif-clay escape is named a template by
  practitioners outside the labs [E34]; a raw anti-grid counter-movement appeared in tech launches [E33].
- **Galleries**: Godly redirects to recent.design, which now lists "Skills" as a resource and carries Mobbin's
  MCP advertising aimed at AI design tools. [E37]
- **Designers' own view**: Figma's survey of 906 designers reports 91% saying AI tools improve their designs and
  89% working faster (self-report). [E38] It says nothing about whether the output looks generic.

## 6. Conflicts with the current skill (ui-craft v4)

1. **craft.md, Typography: "A type scale with real steps (for example 12, 14, 16, 18, 20, 24, 30, 36, 48,
   60)"** and **Layout: "One spacing scale ... (for example 4, 8, 12, 16, 24, 32, 48, 64, 96)"**. Both examples
   are Tailwind's default scale [E19]. As written, the skill's own example is a framework default. Sharpen:
   derive the scale from the chosen face and the surface (a ratio, or fewer, larger steps on expressive pages),
   and say the Tailwind steps are acceptable on working surfaces but are not a decision.
2. **direction.md step 5 and craft.md: "check the face has every glyph the product's language needs" / "checked
   in the real font"**. Sharpen with the test string and the method: š and ž pass in fonts that fail ą ė į ų ū;
   use `ąčęėįšųūž ĄČĘĖĮŠŲŪŽ „“` and the Google `text=` subset check; check every weight and italic. [E2]
3. **tells.md, Motion: "Bounce or elastic easing ... reads as a toy"**. Material 3 Expressive's default for
   expressive products is an overshooting spatial spring, and Motion's default bounce is 0.25. [E47][E46]
   Sharpen: overshoot is a tell on effects (colour, opacity), on working surfaces and on frequent interactions;
   small overshoot on spatial movement in an expressive moment is current platform practice.
4. **craft.md, Motion durations: "dialogs and drawers 200–500ms. Keep interface motion under 300ms unless it moves
   something large"**. Consistent with Emil [E48]; Material's spatial defaults are longer (350 / 500 / 650 to
   750 ms) [E47]. Add the size rule Material uses: fast for small components, default for partial-screen, slow
   for full-screen.
5. **craft.md, "When there are no photos" item 5: "Never fake a photograph"**, and **tells.md, Imagery: "CSS or
   SVG fakes of photographs"**. Four 2026 studio cases generate photography as owned brand assets under a locked
   system [E59][E60][E61][E62]. The skill's rule is still right for documentary claims (this venue, this person,
   this product state), but it should say how generated imagery is acceptable: inside a written visual system,
   from a hand-made or real reference, retouched, never standing in for a real thing.
6. **tells.md has no line for grain or noise overlays**, while the earlier research (Impeccable's Codex block)
   and a 2026 essay both name them [E34]. Add: global `feTurbulence` grain is a tell; texture from the subject's
   scanned material is the positive move.
7. **tells.md, Layout and Motion lists are missing the 2026 entries**: bento grid by default, scroll-pinned
   sticky-left/swapping-right sections, text-scramble reveals, variable-weight "breathing" headlines, oversized
   editorial type with a tiny caption, WebGL/shader heroes, glass panels (listed), Lucide icons in three feature
   cards. [E32][E33][E34][E35] Mark the last four as "emerging" (one essay's prediction).
8. **tells.md, Typography reflex list**: add Satoshi's provenance (Tailwind's own example token) and note that
   Google Sans Flex now carries Google's brand. Popularity rank gives a measurable check (Inter 5, DM Sans 21,
   Playfair Display 22, Outfit 32, Plus Jakarta 33, Space Grotesk 59, Instrument Serif 75, Fraunces 77, Geist
   87). [E1][E18][E9]
9. **craft.md, Colour: "Build them in OKLCH so steps of lightness look even"**. Still right, but OKLCH is now the
   framework default (Tailwind v4) and is not itself a sign of care [E18]. Add the stronger rule from Harmonizer:
   fix lightness and contrast per level, vary hue freely, so subject-derived hues cannot break contrast [E21];
   and give the neutral chroma range [E19].
10. **craft.md, Colour, dark themes**: add Apple's 7:1 target for small custom text and base/elevated surfaces
    [E27]; add `contrast-color()` with its limits (floor.md should say it does not replace a contrast check)
    [E22].
11. **craft.md, Images and icons: "One icon family, one stroke weight"**. Keep, and add: match icon stroke to
    text weight at the size used (Material GRAD/wght), and Lucide by default is part of the recognised kit [E70]
    [E35].
12. **floor.md / craft.md motion**: add the native implementations (view transitions, scroll-driven animations
    with `@media not (prefers-reduced-motion)`), the WebKit position that a crossfade may remain under reduced
    motion, and the INP 200 ms check on a mid-range phone [E42][E44][E39].
13. **craft.md, Typography: line-height and tracking advice** stands; add `text-box: trim-both cap alphabetic`
    for headings and buttons now that it is Baseline [E14][E15].

## 7. Open questions

- Grid Lanes: whether `display: grid-lanes` shipped in stable Safari or any other stable browser by 2026-12; one
  secondary source claimed Safari 26, none primary was found.
- Cross-document view transitions in Firefox: Interop 2026 includes them; no primary source in this set confirms
  a Firefox release.
- No measured study links grain, shader heroes or bento grids to user trust or conversion; the "spent technique"
  evidence is practitioner opinion and one unpublished-n survey [E32][E33][E34].
- Which fonts the current frontier models actually default to in 2026-12 was not measured; the Inter/Geist claim
  is practitioner observation [E35][E36]. A repeatable test (same brief, n runs per model, count font-family
  declarations) would settle it.
- Whether people can tell individual AI-generated images from photographs: Reizoko asserts "the honest research
  says people can't reliably identify a single AI image anymore" without citing it [E34].
- Awwwards' own 2025 annual results page could not be read; the SOTY 2025 attribution rests on Cannyworx's
  citation of the Hall of Fame and a directory that could not confirm it [E39][E71].
- Velvetyne's catalogue and licences, and Phosphor's current documentation, were not reachable; claims about
  them are left out.
- The opsz-to-px mapping: Google says browsers match `opsz` to CSS px "since they have no concept of physical
  size" [E6]; whether every engine does so identically in 2026 was not checked.

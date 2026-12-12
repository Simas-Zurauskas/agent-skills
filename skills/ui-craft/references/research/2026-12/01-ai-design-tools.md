# How AI design and code-generation tools avoid generic output (agent A)

Scope: what model labs and AI design tools publish about getting non-generic visual output, what they measure,
and what independent reviewers say their output still gets wrong. This note adds to
`references/research/2026-11/report-2026-11.md`, `01-vercel.md` and `02-model-labs.md`, and does not repeat them. It
covers material those notes missed, anything published from 2026-06 to 2026-12-12, and anything that contradicts
them.

The short version for ui-craft v5:

1. Labs now say outright that a vague "avoid the AI look" swaps one default for another, but a list of named
   patterns works if it is extended after each render. A five-model test took the targeted tells to zero.
2. Every serious tool now runs on a design context file plus a reference image, and the best ones add example
   screens. Labs and tools differ on whether to explore several directions before building. Lovable removed its
   pre-build directions in October.
3. The verify step has hardened into a gated visual comparison. The source and the build go into one input,
   P0 to P2 issues get fixed, and the loop stops at polish.
4. Measured tells for vibe-coded sites are shadcn tokens, a 0.5rem radius, Inter or the default font, and purple
   gradients with gradient text. Backdrop blur is not a tell.
5. Labs disagree on numbers: display tracking, hero size, body size, and whether to draw illustrations or
   generate them. v5 has to pick, and say why.

## 1. Sources read

Kinds: `docs` (vendor documentation or prompt guide), `skill` (published agent skill), `blog` (vendor post),
`help` (vendor help article), `study` (independent measurement), `review` (independent hands-on test),
`secondary` (commentary on someone else's data), `leak` (unofficial copy of a system prompt). Dates are
publication dates where shown; "live" means a page fetched on 2026-12-12 with no date on it. All files are in
`sources/A/<key>.md`.

| Key | Title | URL | Date | Kind |
| --- | --- | --- | --- | --- |
| anth-artifacts-design-guide | Claude artifacts page guidance, Design topic (served to Claude by the claude-artifacts server) | n/a (tool output, captured verbatim) | live | docs |
| anth-opus-5-5 | Prompting Claude Opus 5.5 | https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-5 | live | docs |
| anth-fable-5-2 | Prompting Claude Fable 5.2 | https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-fable-5-2 | 2026-11-17 | docs |
| anth-fable-5-1 | Prompting Claude Fable 5.1 | https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-fable-5-1 | live | docs |
| anth-fable-5 | Prompting Claude Fable 5 | https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-fable-5 | live | docs |
| anth-opus-5 | Prompting Claude Opus 5 | https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5 | live | docs |
| anth-sonnet-5-5 | Prompting Claude Sonnet 5.5 | https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-sonnet-5-5 | live | docs |
| anth-sonnet-5 | Prompting Claude Sonnet 5 | https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-sonnet-5 | live | docs |
| anth-best-practices | Claude prompting best practices | https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices | live | docs |
| claude-design-move | Move from standalone Claude Design to Claude | https://support.claude.com/en/articles/17440474 | live (closure 2026-12-14) | help |
| claude-design-system-setup | Set up your design system in Claude Design | https://support.claude.com/en/articles/14604397 | live | help |
| openai-latest-model | Using the latest model | https://developers.openai.com/api/docs/guides/latest-model | live | docs |
| openai-gpt-6-3-astra | GPT-6.3 Astra prompting | https://developers.openai.com/api/docs/guides/latest-model/gpt-6.3-astra | live | docs |
| openai-gpt-6-2-astra | GPT-6.2 Astra prompting | https://developers.openai.com/api/docs/guides/latest-model/gpt-6.2-astra | live | docs |
| openai-frontend-prompt | Frontend prompt (GPT-5.5 era, unchanged) | https://developers.openai.com/api/docs/guides/frontend-prompt | live | docs |
| openai-apps-design-guidelines | Apps SDK UI guidelines | https://developers.openai.com/apps-sdk/concepts/design-guidelines | live | docs |
| openai-pd-ideate | product-design plugin: ideate | https://github.com/openai/plugins/tree/main/plugins/product-design/skills/ideate | live | skill |
| openai-pd-image-to-code | product-design plugin: image-to-code | https://github.com/openai/plugins/tree/main/plugins/product-design/skills/image-to-code | live | skill |
| openai-pd-design-qa | product-design plugin: design-qa | https://github.com/openai/plugins/tree/main/plugins/product-design/skills/design-qa | live | skill |
| openai-pd-get-context | product-design plugin: get-context | https://github.com/openai/plugins/tree/main/plugins/product-design/skills/get-context | live | skill |
| openai-pd-user-context | product-design plugin: user-context | https://github.com/openai/plugins/tree/main/plugins/product-design/skills/user-context | live | skill |
| google-gemini-frontend-design | gemini-frontend-design SKILL.md v1.0.0 | https://github.com/google-gemini/demolab/blob/main/skills/gemini-frontend-design/SKILL.md | 2026-11-10 | skill |
| google-demolab-readme | google-gemini/demolab README | https://github.com/google-gemini/demolab | 2026-11-10 | docs |
| google-gemini-fd-critique-note | Reading Google's web design skill: 245 lines of numerical rules | https://note.com/ai_driven/n/n1f97b3015e20 | 2026-12-02 | secondary |
| sulat-gemini-skill-test | Google's frontend skill redesigns Google's own docs page | https://news.sulat.com/2026/11/28/gemini-frontend-skill-test/ | 2026-11-28 | study |
| gemini-4-carbon-blog | Gemini 4 Carbon is now available | https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/ | 2026-11-10 | blog |
| stitch-llms | Stitch llms.txt | https://stitch.withgoogle.com/llms.txt | live | docs |
| stitch-realtime-blog | New ways to design in real time with Stitch | https://blog.google/innovation-and-ai/models-and-research/google-labs/stitch-updates | 2026-05-19 | blog |
| stitch-zenn-overview | Google Stitch overview and its 2026 evolution (Google Cloud Japan) | https://zenn.dev/google_cloud_jp/articles/google-stitch-overview-2026 | 2026-12 | blog |
| logrocket-stitch-review | Is Google Stitch ready for real design work? I tested it again | https://blog.logrocket.com/ux-design/google-stitch-hands-on-review | 2026-12-02 | review |
| figma-config-2026-recap | Config 2026: New materials, new tools and a more expressive canvas | https://www.figma.com/blog/config-2026-recap/ | 2026-06-24 | blog |
| figma-agent-custom-tools | Figma's design agent, now with custom tools and greater context | https://www.figma.com/blog/agent-custom-tools-context-skills/ | 2026-06-24 | blog |
| figma-3-ways-agent | 3 ways product designers use the Figma agent | https://www.figma.com/blog/3-ways-product-designers-use-the-figma-agent/ | 2026-10-06 | blog |
| figma-agent-design-system | How to put your design system to work with the Figma agent | https://www.figma.com/blog/how-to-put-your-design-system-to-work-with-the-figma-agent | 2026-10-23 | blog |
| figma-make-guidelines-help | Add guidelines to Figma Make | https://help.figma.com/hc/en-us/articles/33665861260823 | live | help |
| figma-make-kits-guidelines-help | Write design system guidelines for Make kits | https://help.figma.com/hc/en-us/articles/43602393097239 | live | help |
| figma-make-system-card | Figma Make AI product system card | https://static.figma.com/uploads/98800054c4aada3cf09c2289bdab4008315b4caa | 2026-10-19 | docs |
| figma-ai-design-prompts | AI design prompts: how to get better output | https://www.figma.com/resource-library/ai-design-prompts | 2026-08 | blog |
| figma-weave-tldr | The TL;DR on Figma Weave | https://www.figma.com/blog/the-tldr-on-figma-weave | 2026-10-31 | blog |
| figma-what-matters | What matters when anyone can build | https://www.figma.com/blog/what-matters-when-anyone-can-build | 2026-05-22 | blog |
| figma-cultivating-taste | You never stop cultivating taste | https://www.figma.com/blog/you-never-stop-cultivating-taste | 2026-06-08 | blog |
| figma-skills-ai-era | 5 design skills to sharpen in the AI era | https://www.figma.com/blog/skills-for-the-ai-era | 2026-03-10 | blog |
| canva-ai-2 | Introducing Canva AI 2.0 | https://www.canva.com/newsroom/news/canva-create-2026-ai | 2026-04-16 | blog |
| canva-code-2 | Canva Code 2.0 is now available to all | https://www.canva.com/newsroom/news/Canva-Code | 2026-07-14 | blog |
| canva-brush | Introducing Canva Brush, a vision-language model for design | https://www.canva.com/newsroom/news/canva-brush | 2026-10-29 | blog |
| canva-cora | Meet Cora | https://www.canva.com/newsroom/news/cora-ai-creative-partner | 2026-12-08 | blog |
| techradar-canva-cora | Canva launches Cora as a successor to Canva AI 2.0 | https://www.techradar.com/pro/canva-launches-end-to-end-cora-ai-as-a-successor-to-canva-ai-2-0-and-its-95-percent-cheaper-to-run | 2026-12-10 | review |
| canva-onbrand | Create and maintain on-brand content with Canva AI | https://www.canva.com/design-school/resources/create-on-brand-content-with-canva-ai | live | help |
| canva-design-feedback-skill | Canva plugin: canva-design-feedback | https://github.com/openai/plugins/tree/main/plugins/canva/skills/canva-design-feedback | live | skill |
| canva-brand-check-skill | Canva plugin: canva-brand-check | https://github.com/openai/plugins/tree/main/plugins/canva/skills/canva-brand-check | live | skill |
| lovable-changelog | Lovable changelog | https://docs.lovable.dev/changelog | live (to 2026-12-11) | docs |
| lovable-design-systems | Lovable design systems | https://docs.lovable.dev/features/design-systems | live | docs |
| lovable-drafts | Now you can explore any idea in parallel | https://lovable.dev/blog/introducing-drafts | 2026-11-16 | blog |
| lovable-leaked-agent-prompt-2025 | Lovable agent prompt (unofficial copy) | https://github.com/x1xhlol/system-prompts-and-models-of-ai-tools (Lovable/Agent Prompt.txt) | 2025-09 | leak |
| v0-storefront-kb | How to prototype a storefront section in v0 | https://vercel.com/kb/guide/how-to-prototype-a-storefront-section-in-v0 | 2026-09-28 | docs |
| designpixil-832-sites | Vibe-coded apps look the same: data from 832 websites | https://designpixil.com/blog/vibe-coded-apps-design-study | 2026-09-28 | study |
| subframe-best-model | Best AI model for UI design (2026, tested) | https://www.subframe.com/tips/best-ai-model-for-ui-design | 2026-10-18 | review (vendor) |
| subframe-claude-code-fe | How to use Claude Code for frontend design | https://www.subframe.com/tips/claude-code-frontend-design | 2026 | blog |
| subframe-prompt-to-design | Subframe: generating designs | https://docs.subframe.com/design/ask-ai/prompt-to-design | live | docs |
| techarion-fable-opus-defaults | Fable 5.2 vs Opus 5.5 for web design | https://techarion.com/blog/fable-5-2-vs-opus-5-5-web-design-landing-pages-claude-defaults | 2026-11-11 | secondary |
| velox-vibe-code-website | How to vibe code a website that doesn't look vibe coded | https://veloxthemes.com/blog/how-to-vibe-code-a-website | 2026-11-02 | review (vendor) |
| makeuseof-vibe-coded-signs | The 6 telltale signs of a vibe-coded website | https://www.makeuseof.com/telltale-signs-of-vibe-coded-website | 2026-12-01 | review |
| bolt-stunning-websites | How to create stunning websites in 2026 | https://www.bolt.new/blog/2026-create-stunning-websites-bolt | 2026-05-29 | blog |
| framer-ai | Framer AI | https://www.framer.com/ai | updated 2026-11-04 | blog |
| webflow-ai-builder-blog | Build sites that scale with Webflow's AI site builder | https://webflow.com/blog/ai-site-builder | 2026-02-05 | blog |
| webflow-ai-builder-help | Build a site with Webflow's AI site builder | https://help.webflow.com/hc/en-us/articles/38840145286035 | live | help |
| relume-style-guide | Relume AI style guide builder | https://www.relume.io/style-guide | live | blog |
| builder-agent-native-design | Introducing Agent-Native Design | https://www.builder.io/blog/agent-native-design-figma-alternative | 2026-08-06 | blog |
| paper-agents-blog | A real space to design in the age of agents | http://paper.design/blog/a-real-space-to-design-in-the-age-of-agents | 2026-02-27 | blog |
| magicpath-codex-skill | MagicPath plugin skill | https://github.com/openai/plugins/tree/main/plugins/magicpath/skills/magicpath | live | skill |
| kombai-changelog | Kombai changelog | https://kombai.com/changelog | live | docs |
| variant-review | Variant AI review 2026 (by a competitor, UXMagic) | https://uxmagic.ai/blog/variant-ai-review | 2026-09-25 | review (competitor) |
| superdesign-why-generic | Why AI design looks generic | https://www.superdesign.dev/blog/why-ai-design-looks-generic | 2026-06-15 | blog |
| nng-ux-context-design | UX-context design | https://www.nngroup.com/articles/ux-context-design | 2026-07-24 | study |
| nng-raw-vs-synth | Can AI generate good designs from raw user data? | https://www.nngroup.com/articles/raw-data-vs-synthesized-data/ | 2026-11-20 | study |
| nng-context-methodology | How research context affects AI-generated interfaces: methodology | https://www.nngroup.com/articles/context-study-methodology | 2026-11-20 | study |
| designarena-website | DesignArena website leaderboard | https://www.designarena.ai/leaderboard/code/website | 2026-12-12 | study |
| devto-same-prompt | Top 5 AI UI design tools tested with the same prompt | https://dev.to/hadil/top-5-ai-ui-design-tools-in-2026-i-tested-them-all-with-the-same-prompt-hm7 | 2026-07-06 | review (low value) |
| remio-canva-generic-debate | Canva AI design tools spark debate over generic output | https://www.remio.ai/post/canva-ai-design-tools-spark-debate-over-generic-output | 2026-06-18 | review (not relied on) |

Checked through `gh` without saving a copy: anthropics/skills `frontend-design` (last change 2026-09-03,
v1.1.1, unchanged since); openai/codex frontend-app-builder (unchanged since 2026-05-06); google-labs-code
design.md (release 0.5.0, 2026-12-09).

Fetched but empty: `muzli-6-tools-same-prompt` (Medium bot wall, 683 bytes) and `lovable-fable` (ad redirect,
448 bytes).

Not relied on: `remio-canva-generic-debate` reads as generated content. It cites unnamed case studies and
unsourced percentages, so no number from it appears below. `designarena-website` gave no usable table in the
text capture. One method detail is used: its prompts end with an appended `Style:` line, which is how the arena
varies style per prompt.

## 2. Findings by subtopic

### 2.1 What the labs now tell the model

**Anthropic, Opus 5.5 docs: named patterns, extended after each render.** [vendor] Scope: frontend work with no
design direction. "a general instruction such as 'avoid a generic AI look' mostly swaps one default for another.
It responds well to instructions that name specific patterns to avoid… Work iteratively: check which styles the
first result used instead, and extend the list if needed." The example bans "a cream or off-white background,
italic accent words in headlines, numbered '01/02/03' section labels, monospace labels, or pill-shaped buttons".
Source: anth-opus-5-5.

**Anthropic, Fable 5.2 docs: no design section; rewrite absolute rules.** [vendor] Scope: migration from older
prompts. Earlier instructions "raised cost, caused side effects, or no longer had an effect". The docs say to
"rewrite absolute rules with their scope and reason" and that style rules are "followed closely". For a skill,
this means every hard design rule should say when it applies and why. Source: anth-fable-5-2.

**Anthropic, artifact Design guidance (what Claude is told when it publishes a page).** [vendor] Scope: HTML
artifacts published through the claude-artifacts server. This is the most concrete design brief any lab ships to
its own model. Source: anth-artifacts-design-guide.

- "The page is judged in its first second, as work from a good studio. Forgettable pages have a heading, an
  intro, bordered tiles and a small chart on a pale ground."
- One picture from the subject filling 35 to 55% of the first screen. A working tool the person asked for is
  itself the picture.
- Drawing technique: one light direction, a shadow plane and a light edge on each form, 3 to 5 depth layers, and
  two-stop gradients between neighbouring hues.
- Colour: one dominant, one support and one sharp accent, in flat fields to the screen edge. "not pale
  blue-grey, and green only for things that grow".
- Type: titles 32 to 52px at line-height 1.05; body 16 to 17px under 70 characters; nothing below 13px;
  sentence-case labels.
- Content up to 1240px wide.
- The leave-out list: "tracked capitals or monospace eyebrows, 01/02/03, a coloured word in the headline, accent
  bars on cards, cream with a serif and rust, navy or black with amber or neon, purple gradients, Bricolage
  Grotesque, emoji icons, slogans".

**Anthropic, artifact guidance: a fixed default for subjects with no world of their own.** [vendor] Scope:
"Technology, business, money, data and office work". For these, the guidance says to take the first of three
house cards "as written, whatever its name", with exact fonts and hex values.

| Card | Type | Colour |
| --- | --- | --- |
| Transit authority | Inter Tight 700 + Inter | #00463c, #e6f5c8, coral #ff6f59 |
| Monochrome plus one | Space Grotesk 700 + Inter | mint #b8f5d0 |
| Swiss timetable | Archivo width 112, weight 800 | signal red #e4002b |

Anthropic's answer to the model's default for these subjects is a better chosen default, not a random deal.
Source: anth-artifacts-design-guide.

**Anthropic, artifact guidance: no deliberation and one look.** [vendor] Scope: artifact pages. "go with your
first good idea and start writing. Don't weigh fonts or colours", and "Write, look at most once…, fix once,
publish; no loops." This is a speed rule for a chat surface, and it relies on the strong defaults above.
Source: anth-artifacts-design-guide.

**Anthropic, Claude Design is folded into Claude.** [vendor] The standalone claude.ai/design closes on
2026-12-14. Designs, design systems and decks become artifacts. A design system is created from chat or synced
from a codebase with `/design-sync` in Claude Code. Source: claude-design-move, claude-design-system-setup.

**Anthropic, frontend-design skill unchanged since 2026-09-03 (v1.1.1).** [spec] No successor was published. No
new Anthropic engineering post on design grading appeared after the harness post covered in the November report.

**OpenAI, GPT-6.3 Astra: remove broad frontend instructions.** [vendor] Scope: prompts carried over from older
models. "Try removing broad instructions about formatting, coding style, and frontend design one at a time…
Keep the conventions, design requirements…" A generic design boilerplate now costs more than it gives on
OpenAI's newest model. Specific requirements stay. Source: openai-gpt-6-3-astra, openai-latest-model.

**OpenAI, GPT-6.2 Astra: real imagery over SVG, and reference, build, render, refine.** [vendor] The guide says
to describe imagery and typography explicitly, and to prefer realistic generated or searched images over SVG.
The loop is a reference image, then the build, then a render, then refinement. Source: openai-gpt-6-2-astra.

**OpenAI, frontend prompt (unchanged GPT-5.5 text).** [vendor] Letter spacing 0, not negative; cards at 8px
radius or less; a palette scan before finishing. Source: openai-frontend-prompt.

**OpenAI, product-design plugin: image first, then a faithful build, then a blocking QA gate.** [vendor] Scope:
Codex product-design plugin, a newer and more opinionated sibling of frontend-app-builder.

- **ideate** generates 3 independent Image Gen options that vary hierarchy, layout, interaction or framing. For
  an existing surface, it varies structure before brand style.
- **ideate** also says: "Design a focused primary screen, not a feature inventory".
- Separation priority: spacing and grouping, then dividers, then a subtle tint, then borders, with shadows last.
  No centred app-card and no cards in cards.
- Body text 14 to 16px, about 65 characters a line, two fonts or fewer.
- Frames: 390×844, 834×1194 and 1440×1024.

Source: openai-pd-ideate.

**OpenAI, image-to-code: no hand-made art and no default icon set.** [vendor] "Do not create custom div art, CSS
art, inline SVGs… Use the built-in Image Gen tool". "Do not default to Lucide". Source: openai-pd-image-to-code.

**OpenAI, design-qa: a comparison, not an impression.** [vendor] The source design and the implementation go
into the same comparison input. Issues are graded P0, P1, P2 or P3. The loop iterates on P0 to P2 and does not
loop on P3. Five fidelity surfaces are required: fonts, spacing, colours and tokens, image quality, and copy. The
bar is "looks as good as the mock". It also flags prompt text leaking into the UI. Source: openai-pd-design-qa.

**OpenAI, get-context: a brief gate.** [vendor] The brief is mandatory and is played back to the person. Nothing
gets built while the target or the outcome is missing. Source: openai-pd-get-context, openai-pd-user-context.

**OpenAI, Apps SDK UI guidelines (ChatGPT apps).** [spec] Scope: UI rendered inside ChatGPT. System fonts only:
"Don't use custom fonts, even in full screen". Brand colour only on accents and primary buttons, with no custom
gradients. At most 2 actions per card. Carousels of 3 to 8 items. This is a host-platform constraint, not
general design advice. Source: openai-apps-design-guidelines.

**Google, gemini-frontend-design skill: countable rules.** [vendor] Scope: web pages built by coding agents.
245 lines, v1.0.0, 2026-11-10. Source: google-gemini-frontend-design.

- Explore colour beyond beige. The skill names the cream-with-rust and dark-slate-with-neon-purple defaults.
- At most 2 families; `tabular-nums` instead of a third mono font; at most 3 body sizes (the hero is exempt).
- Nothing under 13px above the fold; display tracking -0.02 to -0.05em; prose at 65ch or less.
- No hero for news, docs, dashboards, tools or CVs. No 50/50 split hero. Hero copy of 25 words or fewer. No KPI
  strip.
- Hero type `clamp(3.5rem, 7.5vw, 8rem)` at line-height 0.9 to 1.0. Sample hero directions, and sustain the
  ambition below the fold.
- Use `generate_image` for one unique visual per item; otherwise draw a bespoke SVG.
- Motion of 140 to 240ms with `cubic-bezier(0.22, 1, 0.36, 1)`; no `transition: all`.
- No eyebrows, chips, badges, 01/02 numbering, "LIVE" dots, button walls or nested cards. One primary CTA per
  section.
- No em dashes. A closing checklist, and a render at desktop and at 390×844.

**Google, the skill's headline numbers are unverifiable.** [vendor] The README says "users prefer… 67% of the
time [vs no skill], and 75% of the time against popular third-party frontend design skills". A critique notes
that there is no evaluator, no n, no names for the compared skills, and no evals folder, and that the repo calls
itself "experimental". Treat both numbers as claims. Source: google-demolab-readme,
google-gemini-fd-critique-note.

**Google, Gemini 4 Carbon: build and verify against the rendered UI.** [vendor] The launch post presents loops
that check the rendered interface as a model capability. Source: gemini-4-carbon-blog.

### 2.2 Measured effect of named rules

**Named, countable rules remove the tells they name, across models.** [measured] Scope: one run per model, one
docs-page redesign, counts taken on the rendered page at desktop size. With Google's skill, the counts fell to 0
on all five models.

| Model | Text under 13px, without → with | ALL CAPS labels, without → with |
| --- | --- | --- |
| Kimi K3.1 Pro | 173 → 0 | 12 → 0 |
| DeepSeek V4.1 Flash | 15 → 0 | 3 → 0 |
| Claude Opus 5.5 | 19 → 0 | 10 → 0 |
| GPT-6.2 Sol | 29 → 0 | 2 → 0 |
| Gemini 4 Neon | 22 → 0 | 2 → 0 |

The skill did not stop models inventing navigation (Kimi and Neon added nav items the source lacks). DeepSeek
took about twice the time and cost with it. Source: sulat-gemini-skill-test.

**With a design guide, two Claude models converge on each other.** [secondary] Scope: Velox's test of 9 sites
per model, reported by Techarion. With a Design.md guide, Fable 5.2 and Opus 5.5 "picked the same templates and
the pages looked alike". Fable's cost multiple fell from 2.4x (short prompt) to 1.3x (with guide). The guide,
not the model, set the look. Techarion's prompt pairs each ban with a replacement ("Use instead: background
[hex]; headline emphasis by [method]…"), runs four checks, caps review at three rounds, and ends with which
styles replaced the banned ones. Source: techarion-fable-opus-defaults.

### 2.3 Design context files

**A design context file is now standard in every tool.** [converged]

| Tool | File |
| --- | --- |
| Google | DESIGN.md: YAML tokens plus prose. Release 0.5.0 on 2026-12-09 added Motion & Micro-interaction, Voice & Content Strategy, external @-references and grouped tokens |
| Figma | Guidelines.md and Make kits |
| Lovable | `design-system.json`, `rules/*.md`, and `system.md` ("design philosophy", read on every generation) |
| v0 | An imported design system is saved as a reusable skill |
| Claude | Design systems as artifacts |
| MagicPath | Themes carrying CSS variables, fonts and prompt guidance |

Sources: lovable-design-systems, v0-storefront-kb, magicpath-codex-skill, figma-make-guidelines-help,
claude-design-system-setup.

**How to write the guideline file (Figma).** [vendor] Scope: Figma Make and the Figma agent.

- "More context isn't always better. It can confuse the LLM."
- Use many short files with routing overviews.
- Write testable rules: "'Do not use small text for anything except captions' is better than 'Use small text
  sparingly'".
- The Astra UI example states product character, density, surface strategy and a roughly 90% neutral palette.
- "Guidelines work best when the agent creates designs from scratch".
- "Giving the agent an example… can be more powerful than explaining it through prompts". Examples go on an
  `Examples` page or carry an `_example` suffix.
- When the agent repeats a mistake, update the guideline.

Sources: figma-make-guidelines-help, figma-make-kits-guidelines-help, figma-agent-design-system.

**Synthesised findings beat raw data as context.** [measured] Scope: NN/g, 96 designs, 2 tasks (a flight
rebooking form and a checkout flow), 8 per condition. A Fable 5 planner wrote the spec and Sonnet 5 or Opus 5.5
built it. Grading was blind, by a human plus an LLM judge that agreed on about 96%. Designs from synthesised
findings and recommendations met 77.9% of scorecard criteria against 69.5% from raw user comments, a difference
of 8.4 points (p < 0.001). The gain was 11.4 points on the form and 5.5 on the checkout. This measures usability
criteria, not visual distinctiveness, but it is the best evidence that interpreted context outperforms a pile of
material. Source: nng-raw-vs-synth, nng-context-methodology.

**NN/g's "UX-context design".** [practice] Selecting, organising and maintaining the UX knowledge that guides AI
design, with a proposed UX.md: research synthesis, interaction standards, glossary, user models and world models.
"Context leans a model's output." Source: nng-ux-context-design.

**Stitch's own llms.txt pushes adjective vibes.** [vendor] Stitch's machine-facing guide frames prompts as
Anatomy, Vibe and Content, with example vibes "Glassmorphism, Neo-Brutalism, Clean SaaS". That contradicts the
DESIGN.md philosophy (reasoned tokens over adjectives) covered in the November report. Source: stitch-llms.

**Webflow maps named references onto its theme instead of copying.** [vendor] A named colour, font or brand in
the prompt is translated into Webflow's theme system, not reproduced. Source: webflow-ai-builder-help,
webflow-ai-builder-blog.

### 2.4 References and images

**A reference image is the single biggest fix.** [converged] Scope: practitioner and vendor advice across tools.

- Velox: "the biggest single fix is the reference".
- Figma's five steps: state what and for whom; keep the first prompt simple; attach a reference image or frame;
  adjust directly instead of re-prompting; carry context to dev.
- Subframe: "Give it a reference: a screenshot or a Figma frame".
- OpenAI GPT-6.2: start from a reference image.
- Figma's FAQ puts generic output down to vague adjectives and says to name real components and tokens.

Sources: velox-vibe-code-website, figma-ai-design-prompts, subframe-claude-code-fe, openai-gpt-6-2-astra.

**Model differences shrink with a workflow and grow without one.** [vendor] Scope: Subframe's qualitative test.

| Model | Behaviour |
| --- | --- |
| Claude Opus 5.5 | Conservative without a reference |
| GPT-6.2 Astra | Card-heavy and generic without a style guide, but the best at matching a screenshot |
| Gemini 4 | Bolder, but drifts across screens |

"the gap between these three is smaller than the gap between workflows". Source: subframe-best-model.

**Real content in drafts.** [vendor] Lovable drafts are "filled with example data, so instead of an empty page
you see your idea with a busy booking calendar". The Figma agent can search the web for real content and take
attached files. Subframe's agent flags which generated photos are placeholders. Sources: lovable-drafts,
figma-agent-custom-tools, subframe-prompt-to-design.

### 2.5 Several options, before or after building

**Exploring side by side is converged; whether to do it before the first build is not.** [converged] for side by
side; conflicting for before the build.

| Tool | Mechanism |
| --- | --- |
| Figma | Code layers duplicated to explore side by side (Config 2026); the agent puts "10 versions on canvas" (Granola example); Weave branches run the same prompt through different models |
| Lovable | Drafts are full app copies compared side by side (2026-11-16) |
| Stitch | Variations |
| Paper | Holds several versions on a canvas and warns against the slot-machine habit of regenerating |
| Variant | Returns about six variations by default, according to a competitor's review |
| OpenAI ideate | 3 options |

Figma's Yuhki Yamashita: "go broad and deep at the same time… multiple interactive prototypes side by side", and
"failure mode isn't lack of ability, but passivity".

Sources: figma-config-2026-recap, figma-3-ways-agent, figma-weave-tldr, lovable-drafts, logrocket-stitch-review,
paper-agents-blog, variant-review, openai-pd-ideate, figma-what-matters.

**Lovable added three pre-build design directions, then removed them.** [vendor] On 2026-05-18 Lovable added
"three lightweight design directions" plus guided design questions turned into a brief. On 2026-10-08 it logged
"Removed: design directions before the first build. Lovable now builds the look directly from what you
describe, and still asks design questions about color, typography, and layout". No reason was given. Lovable's
earlier Themes feature was removed by 2026-03-16 "due to low usage and performance issues". The questions
survived; the menu of looks did not. Source: lovable-changelog.

**Kombai asks, and when unattended it decides and reports.** [vendor] Its CLI asks questions before building.
Running unattended, it decides and reports its assumptions. It removed a "High creativity" toggle, builds its
component library from code, and adds an automatic design review. Source: kombai-changelog.

### 2.6 Critique and verify loops

**Render, compare, fix by severity, stop at polish.** [converged]

- OpenAI design-qa: P0 to P2, five fidelity surfaces, and no looping on P3.
- Anthropic artifacts: look once, fix once.
- Techarion: at most three rounds.
- Kombai: automatic design review.
- Framer: a review before publish for contrast, typos, alt text and inconsistent styles.
- Gemini 4 Carbon: verify against the rendered UI.

Sources: openai-pd-design-qa, anth-artifacts-design-guide, techarion-fable-opus-defaults, kombai-changelog,
framer-ai, gemini-4-carbon-blog.

**Canva's feedback format.** [vendor] Canva's design-feedback skill reads the thumbnail first as the primary
source. Feedback goes page by page with High, Medium or Low severity and a concrete fix, then a ranked
shortlist. Every point is grounded in something observed. Source: canva-design-feedback-skill.

**Subframe: point at the element instead of describing it.** [vendor] Claude Code "gets the page working, then
small things are off". Let it check its own work in a browser, then select the element and set the exact value,
because the remaining fixes are taste ("the padding should be 16, not 24"). Source: subframe-claude-code-fe.

### 2.7 Training for taste (Canva)

**Canva trains the judgement into the model.** [vendor] Scope: Canva Brush, a vision-language model
post-trained with RL. "reward system… visual quality, how well the layout follows design principles, and
whether the model completed the task… definition of what 'good' looks like is set by real professional
designers". It runs an agentic loop that writes code and inspects the page. Canva reports 69% faster and 46%
lower cost. It calls its Canva Craft image model the #2 lab on DesignArena's image board. Source: canva-brush.

**Canva's diagnosis of sameness, and its cure through the editor and templates.** [vendor]

- Canva Code 2.0 (2026-07-14): "every output tends to look the same… Most vibe coding tools stop at
  functional… drowns in the sea of sameness". The fix is editing in the Canva editor with the brand kit and
  120M assets.
- Canva AI 2.0 (2026-04-16): layered editable output, Brand Intelligence and a Memory Library.
- Cora (2026-12-08) replaces Canva AI 2.0. "no one likes receiving AI-generated work", so the prompt box
  surfaces "millions of creator-made templates as you type" to start from or remix. It builds a brand kit from a
  website, PDF or design. Canva says cost is down "up to 95%".
- Canva's answer to genericness is human-made starting material plus brand context, not prompting.

Sources: canva-code-2, canva-ai-2, canva-cora, techradar-canva-cora.

### 2.8 What independent reviewers say the output still gets wrong

**Vibe-coded sites share stack defaults, measured.** [measured] Scope: 409 Lovable showcase apps against 423 YC
2025–26 startup homepages, fetched 2026-09-28. Fonts, tokens, radius, colours and gradients were measured from
the code. The samples are self-submitted and funded companies, not AI against human.

| Marker | Lovable apps | YC sites |
| --- | --- | --- |
| 3 or more of 5 markers | 40.1% | 8.3% |
| 4 or more of 5 markers | 14.4% | 2.1% |
| shadcn theme tokens | 86% | 33% |
| Inter or default font stack | 59% | 25% |
| Top three fonts' share | 63% | 36% |
| Gradient backgrounds | 78.5% | 44.7% |
| Purple, violet or indigo gradients | 38.9% | 14.9% |
| Gradient text | about half | not given |
| Radius exactly 0.5rem | 33.7% | 10.2% |
| Backdrop blur | 81% | 80% |
| Purple primary (sites with theme tokens) | 16% | 8% |
| Blue primary | 38% | 12% |

The five markers are Inter or the default font, a 0.5rem radius, gradient text, purple-family gradients, and a
primary left at the shadcn default or set to purple. The Lovable sample uses 70 distinct main fonts against 149
for YC. Backdrop blur is "a genuine convention, not a vibe-coding tell", usually on a sticky nav. The purple
primary gap is not significant: "The purple shows up in gradients and decoration, not in the brand colour."
Source: designpixil-832-sites.

**A likely origin for gradient and glow tells.** [practice] The unofficial 2025 copy of Lovable's agent prompt
says "Beautiful designs are your top priority… leverage colors and animations". It defines `--gradient-primary`
and `--primary-glow`, uses coloured shadows and says "wow them". It is unverified, but it matches the measured
gradient excess above. Source: lovable-leaked-agent-prompt-2025.

**Stitch: from "broken" to "too much".** [practice] Scope: LogRocket's November 2026 retest. Stitch now sets up
a design system before screens and is more cohesive, but its "main flaw has shifted from 'broken' to 'too
much'": busy screens. Design-system changes and website imports introduced inconsistencies. Live mode drops
details. Variations are distinct. Source: logrocket-stitch-review.

**Common signs a reader notices.** [practice] MakeUseOf lists six signs:

- dark mode as the only option;
- purple on black with a gradient;
- the default scrollbar left on a styled page;
- a random logo and name;
- Tailwind always;
- text decorations (gradient and effect text), which it calls the worst offender.

"these aren't choices at all. They're just what you get when you don't make any." Source:
makeuseof-vibe-coded-signs.

**Velox's recurring defaults.** [practice] Glowing dark cards and fake browser windows. Source:
velox-vibe-code-website.

**v0: customised shadcn primitives produce mismatched generations.** [vendor] v0 "is trained on React, Tailwind
CSS, and shadcn/ui conventions and defaults to them". Base UI has been the default under shadcn since July 2026.
The guide advises stating "constraints and taste" as separate lines, reading the generation before refining, and
refining without re-prompting the whole section. Source: v0-storefront-kb.

**Figma Make's own system card.** [vendor] Make runs on Anthropic, Google and OpenAI models plus a Figma model.
It works best with specific prompts and attached material. Quality varies for precise visual layout, and Point
and Edit is the fix. Source: figma-make-system-card.

**Figma's agent eval number lacks a baseline.** [vendor] The agent, now out of beta, "wins in ~60%+ of our
human-graded evals with professional designers". The comparison is not stated. Source: figma-3-ways-agent.

**Bolt's 2026 advice recreates the next trend skin.** [vendor] It lists the 2025 tells (gradients, cookie-cutter
grids, emojis, the same section order). Then it recommends:

- a video hero;
- shaders from paper.design;
- ReactBits components;
- a framed container ("premium object in a chalky museum");
- liquid glass and metal;
- 3 versions with a switcher.

This swaps one fashion for the next. Source: bolt-stunning-websites.

### 2.9 Framing from tool makers

**"AI has lowered the floor, not raised the ceiling."** [vendor] Dylan Field at Config 2026: "while AI has
lowered the floor, it has not raised the ceiling. … You will raise the ceiling". A March Figma post says 58% of
designers and hiring managers rank visual polish as the most important skill; the survey behind it is not named.
Sources: figma-config-2026-recap, figma-skills-ai-era.

**"AI has a design smell because it's designing via code".** [vendor] Paper argues that agents round off to what
is easy to implement and should design on a canvas. Superdesign makes the same point ("coding agents round off
to what's easy to implement"), though it wrongly claims to have coined "distributional convergence", which is
Anthropic's term. Sources: paper-agents-blog, superdesign-why-generic.

**Builder's diagnosis.** [vendor] "You get a purple gradient, a font you don't use, spacing that came from
nowhere, and a component that resembles your button without being it." Builder's fix is to generate from the
real design system and make the prototype the artifact. Source: builder-agent-native-design.

## 3. Methods an agent can run

1. **Iterated named-pattern list.** Build once with no style bans beyond the project's own. Run the inventory
   (fonts, sizes, colours, radii, shadows, label styles) and name each default that appeared, such as "cream
   ground", "mono eyebrow" or "0.5rem on everything". Add each one to the brief with a replacement and a reason
   ("ground #0e3b2e, because the product is a night tool"). Rebuild. Repeat once if a new default appeared. Never
   write "avoid generic" or "make it unique". Sources: anth-opus-5-5, techarion-fable-opus-defaults,
   anth-fable-5-2.
2. **Count the countable tells on the rendered page.** Count:
   - visible text under 13px (target 0 above the fold);
   - ALL CAPS or tracked-caps labels (target 0 unless they are product data);
   - font families (target 2 or fewer);
   - body sizes (target 3 or fewer);
   - primary CTAs per section (target 1);
   - nested cards (target 0).

   These six moved to zero in a five-model test, or are stated as rules by two labs. Also diff the nav and
   section list against the source content to catch invented items. Sources: sulat-gemini-skill-test,
   google-gemini-frontend-design.
3. **Concept image, build, comparison QA.** Where an image model is available:
   - Generate 3 concepts at the target viewport (1440×1024 desktop, 390×844 phone) that differ in hierarchy,
     layout or framing, not palette.
   - Pick one, and build to it.
   - Screenshot at the same size, and put concept and screenshot in one comparison input.
   - Grade gaps P0 to P3 on fonts, spacing, colours and tokens, image quality, and copy.
   - Fix P0 to P2 and stop.

   Sources: openai-pd-ideate, openai-pd-image-to-code, openai-pd-design-qa.
4. **Write the design context file as testable rules plus examples.** Keep the files short, with a routing
   overview. Write each rule so a reviewer can pass or fail it ("no text under 13px except captions"). State
   product character, density and surface strategy in one paragraph. Point to one or two example screens rather
   than describing them. Give interpreted findings ("first-time gift buyers lose track of the cart, so keep items
   and total visible on every step"), not raw notes. Sources: figma-make-kits-guidelines-help,
   figma-agent-design-system, nng-raw-vs-synth.
5. **Brief gate, with assumptions when alone.** Before building, play back who it is for, the target surface and
   the outcome. With a person present, ask the missing ones. Unattended, decide them and list the assumptions in
   the report. Sources: openai-pd-get-context, kombai-changelog, lovable-changelog.
6. **Separation ladder.** Separate groups with spacing first, then a divider, then a tint, then a border, with a
   shadow last. Never a card inside a card or a centred app-card. Source: openai-pd-ideate.
7. **Fill drafts with realistic content.** Fill drafts with real or realistic data, such as a busy calendar or
   real product names. Label any placeholder photo as one in the report. Sources: lovable-drafts,
   subframe-prompt-to-design.
8. **A chosen fallback for subjects with no world.** For generic business, data or tech subjects with no brand,
   start from one fixed, fully specified card (fonts, hexes, layout) rather than generating a look. This keeps
   finish high when the subject gives nothing to draw from. Source: anth-artifacts-design-guide.
9. **Severity-graded review output.** Read the screenshot before the code. List issues per screen with High,
   Medium or Low severity, each with a concrete fix and the observation it rests on, then rank the shortlist.
   Sources: canva-design-feedback-skill, openai-pd-design-qa.
10. **Fix by value, not prose.** Once the page works, apply exact values (padding 16, radius matching inputs)
    found by inspecting the element, rather than re-describing the look in a prompt. Sources:
    subframe-claude-code-fe, figma-ai-design-prompts, v0-storefront-kb.

## 4. Traps and anti-patterns

- **A general "avoid the AI look" instruction.** It swaps one default for another (Anthropic's wording). Name the
  pattern and give its replacement. Source: anth-opus-5-5.
- **Adjective vibes as the brief.** Stitch's llms.txt still teaches "Glassmorphism, Neo-Brutalism, Clean SaaS".
  Figma's FAQ blames generic output on vague adjectives. Use tokens, references and reasons. Sources:
  stitch-llms, figma-ai-design-prompts.
- **The next trend skin.** Bolt's 2026 list (shaders, liquid glass, metal, chalky museum frame, video hero) is
  the 2026 version of the 2025 gradient. A skin chosen because it is current is still a default. Source:
  bolt-stunning-websites.
- **Too much context.** "More context isn't always better. It can confuse the LLM." Raw research notes did worse
  than synthesised findings in NN/g's study. Sources: figma-make-guidelines-help, nng-raw-vs-synth.
- **"Too much" instead of "generic".** The Stitch retest found busy screens once basic cohesion was solved. An
  agent pushing away from the default can overshoot into clutter. Source: logrocket-stitch-review.
- **Drift across screens.** Gemini 4 drifts across screens (Subframe). Stitch's design-system changes caused
  inconsistencies (LogRocket). Check every screen against the tokens, not only the first. Sources:
  subframe-best-model, logrocket-stitch-review.
- **Invented structure.** A style skill fixes styling but not invented navigation or sections. Check what the
  page added as well as what it dropped. Source: sulat-gemini-skill-test.
- **Stack defaults left in place.** A 0.5rem radius, shadcn neutral tokens, Inter, and a default primary: each
  is one value in one file, and together they mark a vibe-coded site. Set them on purpose. Source:
  designpixil-832-sites.
- **Hand-made art standing in for imagery.** OpenAI bans div art, CSS art and inline SVG in its image-to-code
  pipeline. Velox lists fake browser windows as a default. Where a drawing is used, it must be the artifact
  guide's careful kind, not filler. Sources: openai-pd-image-to-code, velox-vibe-code-website,
  anth-artifacts-design-guide.
- **Defaulting to Lucide.** OpenAI names it. Source: openai-pd-image-to-code.
- **Regenerating like a slot machine.** Paper names it. Variants should be held and compared, not rerolled.
  Source: paper-agents-blog.
- **Trusting vendor win rates.** Figma's "~60%+" has no stated baseline. Google's 67% and 75% have no evaluator,
  n or named comparison. Sources: figma-3-ways-agent, google-demolab-readme, google-gemini-fd-critique-note.
- **Old boilerplate on new models.** GPT-6.3 Astra and Fable 5.2 both say broad legacy design instructions now
  cost more than they give. Keep rules specific and scoped. Sources: openai-gpt-6-3-astra, anth-fable-5-2.
- **Host constraints mistaken for taste.** ChatGPT apps forbid custom fonts and gradients because of the host,
  not because custom fonts are bad. Source: openai-apps-design-guidelines.

## 5. What changed in 2026

| Date | Change | Source |
| --- | --- | --- |
| 2026-01-20 to 05 | Stitch: MCP server (Jan 20), Ideate agent with web context and parallel ideas (Feb 11), design systems (Feb 13), Vibe Design canvas (Mar 18), DESIGN.md opened (Apr 21), DESIGN.md from code, .fig or URL (May) | stitch-zenn-overview |
| 2026-02-27 | Paper: canvas for agents, "design smell" argument | paper-agents-blog |
| by 2026-03-16 | Lovable removed Themes for low usage and performance issues | lovable-changelog |
| 2026-04-16 | Canva AI 2.0: Design Model, layered output, Brand Intelligence | canva-ai-2 |
| 2026-05-18 | Lovable added three pre-build directions and design questions | lovable-changelog |
| 2026-05-19 | Stitch real-time streaming and steering during generation | stitch-realtime-blog |
| 2026-06-24 | Figma Config: code layers, Motion, shaders, generative plugins, Weave, agent with skills, connectors and attachments | figma-config-2026-recap, figma-agent-custom-tools |
| 2026-07 | v0/shadcn default primitives moved to Base UI | v0-storefront-kb |
| 2026-07-14 | Canva Code 2.0, pitched against "the sea of sameness" | canva-code-2 |
| 2026-07-24 | NN/g names "UX-context design" | nng-ux-context-design |
| 2026-09-03 | Anthropic frontend-design skill v1.1.1 (last change) | gh |
| 2026-09-28 | Designpixil 832-site study | designpixil-832-sites |
| 2026-10-06 | Figma agent out of beta, "~60%+" eval claim | figma-3-ways-agent |
| 2026-10-08 | Lovable removed pre-build directions; the questions stay | lovable-changelog |
| 2026-10-23 | Figma: guidelines attached to libraries, example pages | figma-agent-design-system |
| 2026-10-29 | Canva Brush: RL reward set by professional designers | canva-brush |
| 2026-11-10 | Google gemini-frontend-design skill; Gemini 4 Carbon | google-gemini-frontend-design, gemini-4-carbon-blog |
| 2026-11-11 / 11-18 | Stitch Rapid (flows in about 5s); Stitch Loop (post-launch improvement agent) | stitch-zenn-overview |
| 2026-11-16 | Lovable drafts: parallel full-app copies with example data | lovable-drafts |
| 2026-11-17 | Fable 5.2 prompting guide: scope and reason for every absolute rule | anth-fable-5-2 |
| 2026-11-20 | NN/g: synthesised findings beat raw comments by 8.4 points | nng-raw-vs-synth |
| 2026-11 to 12 | Opus 5.5 docs: name patterns, iterate the list; GPT-6.3 Astra: remove broad frontend instructions | anth-opus-5-5, openai-gpt-6-3-astra |
| 2026-12-08 | Canva Cora replaces Canva AI 2.0; template-first prompt box | canva-cora |
| 2026-12-09 | DESIGN.md 0.5.0: motion, voice and content, @-references, grouped tokens | gh |
| 2026-12-14 | Standalone Claude Design closes; designs become artifacts | claude-design-move |

The shift over the year: tools moved from "generate a look" to "load a design system, show real content, compare
side by side, verify against the render". The last pure "pick a vibe" features (Lovable Themes, Lovable's
pre-build directions, Kombai's creativity toggle) were removed.

## 6. Conflicts with the current skill (v4)

1. **"Telling it what to avoid only moves it to the next most common look"** (SKILL.md, intro). Anthropic's Opus
   5.5 docs agree only for *general* avoidance, and say named patterns work when the list is extended after each
   result. The Sulat test measured named countable rules taking targeted tells to 0 on five models. Suggested v5
   wording: vague avoidance moves the default; a named pattern with a named replacement and a reason removes it.
   Check the first render for the next default and name that too. [vendor] + [measured]
2. **Two or three directions when working alone** (direction.md). Lovable built pre-build directions and removed
   them after five months. Anthropic's artifact guidance says to "go with your first good idea" and not weigh
   fonts or colours. OpenAI's ideate still produces 3 options, but as images, cheaply, before any code. Figma and
   Lovable explore side by side *after* a first build, on real content. v5 could keep the deal for widening
   ideas, but should consider generating options as cheap images or quick tiles rather than full builds, and
   should not make a lone agent write out three directions in prose for no one to choose. [vendor]
3. **Render-and-fix rounds** (SKILL.md: at most three). Anthropic's artifacts say look once, fix once. OpenAI's
   design-qa says iterate until no P0 to P2 remain, never on P3. These fit together if v5 defines the stopping
   rule by severity rather than by count, with three as the ceiling. [vendor]
4. **Font tells against Anthropic's own house card.** tells.md lists Inter and Space Grotesk among the
   repeated families. Anthropic's artifact guide prescribes Inter Tight + Inter and Space Grotesk + Inter as the
   default cards for tech, business and data subjects. The guide treats a fully specified palette, layout and
   type pairing as the fix, not the face alone. v5 should say a family is a tell only when it arrives with its
   default palette and layout. [vendor]
5. **Glass and backdrop blur as a look** (tells.md). Backdrop blur appears on 81% of Lovable apps and 80% of YC
   sites, so blur on a sticky nav is a convention, not a tell. Keep "glass as the look" as a tell, and exempt
   functional blur on a sticky bar explicitly. [measured]
6. **Display tracking -0.03em to 0** (tells.md). OpenAI says 0 and never negative. Google's skill says -0.02 to
   -0.05em. v4 sits between them. No lab cites evidence. Keep the v4 range but note that it is a compromise.
   [vendor]
7. **Hero type size.** v4 calls oversized hero type crowding the viewport a tell. Google's skill prescribes
   `clamp(3.5rem, 7.5vw, 8rem)` at line-height 0.9 to 1.0. Anthropic's artifacts cap titles at 32 to 52px at
   1.05. These are two opposite house styles. v5 should tie size to surface: large display type on expressive
   pages that have a hero, and modest titles on tools and documents, where Google itself says no hero. [vendor]
8. **Illustration: draw or generate.** v4 says a careful drawing of the real subject is not a tell. OpenAI's
   image-to-code forbids inline SVG and CSS art in favour of Image Gen. Google says to generate, else draw a
   bespoke SVG. Anthropic's artifact guide teaches a drawing technique (light direction, shadow planes, 3 to 5
   depth layers). Suggested v5 rule: a generated or real image when a tool exists; otherwise a drawing that
   meets the artifact technique; never decorative shapes. [vendor]
9. **The whole first screen as one object** (tells.md). The artifact guide asks for one picture filling 35 to
   55% of the first screen, and says a working tool can be the picture. These agree if v5 adds the range: an
   anchor around a third to a half of the first screen, with the primary action still visible on a phone.
   [vendor]
10. **Body size and type count.** OpenAI's ideate says body 14 to 16px and two fonts or fewer. Anthropic's
    artifacts say 16 to 17px with nothing under 13px. Google says at most 3 body sizes and nothing under 13px
    above the fold. v5 can adopt the shared floor (13px minimum, two families, three body sizes) and leave the
    body size to density. [converged]
11. **Separation.** v4 says cards only when the container is the interactive thing. OpenAI adds an explicit
    order: spacing, divider, tint, border, shadow. This is not a conflict; v5 could adopt the ladder as the
    concrete rule. [vendor]
12. **A focused primary screen.** OpenAI: "Design a focused primary screen, not a feature inventory". Google: no
    KPI strip, one primary CTA per section, no hero on tools. v4 says much of this in prose; v5 could state the
    counts. [converged]
13. **Model-family habits** (tells.md: Claude italic serif and eyebrows; GPT tight tracking and cards; Gemini
    hover-scale). New independent notes:
    - Claude Opus 5.5 is conservative without a reference;
    - GPT-6.2 is card-heavy and generic without a style guide, but the best at matching screenshots;
    - Gemini 4 is bold but drifts across screens;
    - with a shared guide, Fable 5.2 and Opus 5.5 produce lookalike pages;
    - Anthropic's own named Opus 5.5 defaults are cream or off-white grounds, italic accent words, 01/02/03
      labels, mono labels and pill buttons.

    Add these, dated. [vendor] + [secondary]

## 7. Open questions

- Why did Lovable remove pre-build directions on 2026-10-08? The changelog gives no reason. Low use, cost, and
  users picking the same option are all plausible, and none is stated.
- What is the baseline behind Figma's "~60%+" agent win rate, and behind Google's 67% and 75%?
- Does a named-pattern list keep working after two or three extensions, or does the model run out of good
  replacements and start producing the "too much" failure Stitch showed? The Sulat test is one run per model on
  one page.
- Does image-first concepting (OpenAI) produce less generic pages, or only more faithful ones? No published
  comparison exists.
- Does a shared design guide make every model converge on the same page, as in the Velox test? If so, where
  should variety come from: the guide, a dealt hand, or the reference?
- Does NN/g's finding (interpreted context beats raw material) hold for visual distinctiveness, not just
  usability criteria? NN/g lists format and recommendation-versus-finding effects as open.
- Is dark mode as the only theme a measurable tell? MakeUseOf asserts it; no study measured it.
- What does Canva's designer-set reward actually score? The Brush post names the categories but not the rubric.

Not reached:

- Stitch's prompting guide in its docs (only llms.txt was read).
- The Muzli six-tool comparison (bot wall).
- Lovable's Fable 5.1 post (ad redirect).
- Any 2026 primary source from Uizard (only 2023 material found).
- Galileo, which became Stitch.
- Affinity's AI features (searched, no primary page fetched).
- Framer's own design guidance beyond its AI marketing page.
- Any Anthropic engineering post on design grading newer than the harness post.
- DesignArena's leaderboard table, which the text capture did not render.

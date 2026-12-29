# Evidence for tells.md

One row per sourced claim, in the order the claims appear in [../tells.md](../tells.md). "Note and key" names the
research note in [../research/2026-12/](../research/2026-12/) and the source key inside it. "Saved copy" is a path
relative to the research archive, which is not in this repository. Rows carried from the skill's earlier version
are listed under "Carried from v4".
Rows keyed V01 to V07 point to notes in `references/research/2026-12-visual/`.

## How to use this list

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| In 2026, Show HN launch pages with at least one tell had a median of 4 points and pages with none 5; rank correlation between number of tells and points ρ = −0.04 | measured | 4,725 archived Show HN pages 2016 to 2026 (2026 covers January to August); nine hand-audited rules; Slop Patterns sells tell audits | Slop Patterns, "The Same Page: AI-era design tells on 4,725 launch pages", 2026-09, https://sloppatterns.com/research/the-same-page | 02 LAM-same | `sources/B/study-lamahewa-same-page.md` |
| Median 2026 top Product Hunt launch without a tell: 465 upvotes; with one: 456 | measured | Ten most upvoted launches per week since 2023-01, 1,248 sites; same detector and vendor | Slop Patterns, "Half the Hunt", 2026-10, https://sloppatterns.com/research/half-the-hunt | 02 LAM-ph | `sources/B/study-lamahewa-half-the-hunt.md` |
| From January to October 2026, gold-and-serif luxury pages fell −0.49 and earthy beige serif pages with a rounded right panel −0.46 in voter preference, "even as models kept generating them in October" | measured | Design Arena head-to-head votes on generated sites, neighbourhoods of 184 and 196 pages | Design Arena, "When does taste become slop?", 2026-10-15, https://intelligence.ai/blog/when-does-taste-become-slop | 02 DA-slop | `sources/B/da-when-does-taste-become-slop.md` |
| Random hits for 29 rules judged by hand; on whole live pages most rules were wrong too often; nine reached 75% or better | measured | Slop Patterns' own detector; the 29 include defect rules (three of the nine are defects); hand audit of false hits only | As LAM-same above | 02 LAM-same | `sources/B/study-lamahewa-same-page.md` |
| Use it once, after the first render and the raise passes; rounds briefed with long ban lists came back as bare type on colour | practice | One owner's rounds; one judge; several things changed together | One owner's design rounds, read 2026-12-28 | V01 f23; V06 f3, f8 | `../research/2026-12-visual/01-kept-and-rejected-rounds.md` |

## Naming patterns

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| "a general instruction such as 'avoid a generic AI look' mostly swaps one default for another… Work iteratively: check which styles the first result used instead, and extend the list if needed" | vendor | Anthropic's guidance for Opus 5.5, frontend work without design direction | Anthropic, "Prompting Claude Opus 5.5", read 2026-12, https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-5 | 01 anth-opus-5-5; 02 ANT-o55 | `sources/A/anth-opus-5-5.md` |
| With Google's skill, text under 13px went 173→0, 15→0, 19→0, 29→0, 22→0 and ALL CAPS labels 12→0, 3→0, 10→0, 2→0, 2→0 on Kimi K3.1 Pro, DeepSeek V4.1 Flash, Claude Opus 5.5, GPT-6.2 Sol and Gemini 4 Neon | measured | One docs-page redesign, one run per model per condition, element counts at desktop size by the author's script | sulat, "Google's frontend skill redesigns Google's own docs page", 2026-11-28, https://news.sulat.com/2026/11/28/gemini-frontend-skill-test/ | 01 sulat-gemini-skill-test | `sources/A/sulat-gemini-skill-test.md` |
| After one avoid-clichés sentence, two thirds of headings came from Fraunces, Space Grotesk, Syne, Bricolage Grotesque: 39 of 60 (pilot), 55 of 84 (Kaggle) | measured | 12 briefs, 7 models in the pilot | Poli, "Do all AI-generated apps look the same? I measured it", 2026-10-06, https://dev.to/hellomathieup/do-all-ai-generated-apps-look-the-same-i-measured-it-5h44 | 02 POLI | `sources/B/study-poli-apps-same.md` |
| In a brief for another agent, name at most eight | practice | Judgement | The rounds and vendor guidance, 2026-12-28 | V06 f3 | `../research/2026-12-visual/06-process.md` |

## By model family

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Generated default 1: "a warm cream background (near #F4F1EA) with a high-contrast serif display and a terracotta or warm-clay accent (often near #D97757 — Anthropic's own Claude-interaction accent, so on a user's brief it reads as a tell)" | vendor | Anthropic's own frontend-design skill | anthropics/skills, frontend-design SKILL.md, fetched 2026-12, https://github.com/anthropics/skills | 04 D-73 | `sources/D/anthropic-skills-repo-skills-frontend-design-SKILL.md` |
| Opus 5.5 defaults named: "a cream or off-white background, italic accent words in headlines, numbered "01/02/03" section labels, monospace labels, or pill-shaped buttons" | vendor | Opus 5.5 | As anth-opus-5-5 above | 01 anth-opus-5-5; 02 ANT-o55 | `sources/A/anth-opus-5-5.md` |
| Claude (claude-opus-5-5), no skill, SaaS brief: "a centred hero, an indigo/violet accent, a gradient word in the headline, a "New" pill above it"; Inter in 294 of 524 pages (56%), then Fraunces (123) | measured | SkillArena: 5 briefs, 34 skills plus no skill, 3 runs per cell; font counts across all 524 pages; counts re-run 2026-12-04 | Xiao, "Same prompt, same skill, two models: what 699 generated UI pages show", 2026-11-19, updated 2026-12-04, https://dev.to/xsh/same-prompt-same-skill-two-models-what-460-generated-ui-pages-show-5f | 02 XIAO | `sources/B/study-xiao-699-pages.md` |
| Opus 4.8 house style: "warm cream/off-white backgrounds (~#F4F1EA), serif display type (Georgia, Fraunces, Playfair), italic word-accents, and a terracotta/amber accent"; generic instructions "shift the model to a different fixed palette" | vendor | Opus 4.8 | Anthropic, "Prompting Claude Opus 4.8", fetched 2026-12, https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-4-8 | 02 ANT-o48 | `sources/B/anthropic-prompting-opus-4-8.md` |
| The Fable 5, Fable 5.2, Opus 5 and Sonnet 5.5 prompting guides have no frontend-design section | vendor | Checked 2026-12 | Anthropic prompting guides for those models, platform.claude.com | 02 ANT-new | `sources/B/anthropic-prompting-claude-fable-5-2.md` and siblings |
| Fable 5.1 with no skill on a guesthouse brief: "cream page, thin serif, italic accent, pill buttons" | practice | One pair, the skill author's own example | Impeccable README, fetched 2026-12, https://github.com/pbakaus/impeccable | 02 IMP | `sources/B/impeccable/README.md` |
| With no skill, Sonnet 5.5, Opus 5.5 and Fable 5.2 "build nearly the same page" for a housing cooperative | practice | 3 models × 2 trials | spoko, "Do design skills fix AI-built pages? I tested four", 2026-11-24, https://spoko.space/blog/design-skills-for-ai-agents-tested/ | 02 CMP-spo | `sources/B/cmp-spoko.md` |
| GPT (gpt-6.1-sol): DM Sans in 116 of 175 pages (66%); 18 of 35 mobile pages (51%) on `#f7f8f2`; gradients 0.7 declarations a page against Claude's 2.3 | measured | SkillArena, one run per skill × brief | As XIAO above | 02 XIAO | `sources/B/study-xiao-699-pages.md` |
| GPT-6.1: cream background in 5 of 6 screens, DM Sans in all 6, nearly square corners, ↗ on links, house-style index 0.92; GPT-6 Astra on Kaggle the same 0.92 | measured | 12 briefs; pilot and Kaggle runs | As POLI above | 02 POLI | `sources/B/study-poli-apps-same.md` |
| GPT-5.6 Sol "consistently overuses confetti, which appears in over 26.5% of generations" | measured | Design Arena; share of all GPT-5.6 Sol generations (the 1,000 sites are its UMAP sample, not the denominator) | Design Arena, "How OpenAI's Sol finally learned design taste", 2026-07-15, https://intelligence.ai/blog/how-openais-sol-finally-learned-design-taste | 02 DA-sol | `sources/B/da-how-openais-sol-finally-learned-design-taste.md` |
| Models "reach automatically for warm beige or cream paired with rust/terracotta… or dark slate with neon purple glow"; the 50/50 split (left H1, long paragraph, button, underlined link, rule, 3–4 bottom stat columns beside a right-hand media box); `.eyebrow`/`.kicker`; em dashes; nothing under 13px above the fold | vendor | Google's own skill for Gemini, v1.0.0; only the colours are stated as what "models often reach" for, the rest are bans; SKILL.md names no model, the demolab README says it was tested with Gemini 4 models; added 2026-11-10 (gihyo.jp and Sulat, via the analysis note) | gemini-frontend-design SKILL.md, 2026-11-10, https://github.com/google-gemini/demolab | 02 GOO-skill | `sources/B/google-gemini-frontend-design-SKILL.md`; `sources/B/google-demolab-README.md`; `sources/B/analysis-note-gemini-skill.md` |
| Raw Gemini 4 Neon: "warm off-white background (#faf8f5), 50/50 split hero with an eyebrow pill… ALL-CAPS eyebrows on every section… and 21 em-dashes" | practice | One product page, n=1 | "Testing Gemini 4 Neon + gemini-frontend-design", 2026-11-25, https://austincodez.dev/things-im-trying/2026-11/testing-gemini-4-neon-googles-new-gemini-frontend-design-skill-controlled | 02 GOO-ab | `sources/B/test-amento-gemini-skill.md` |
| Hydrogen's pages "denser than a rival's, with smaller headings and more tiny labels" | practice | Secondary report of one unnamed tester's effort comparison | Kada, "Gemini front end design skill: Hydrogen ships taste, not proof", 2026-11-14, https://ayoubka.com/post/gemini-front-end-design-skill-hydrogen | 02 GOO-kada | `sources/B/gemini-hydrogen-kada.md` |
| 64,000+ generated sites reduced to one style vector per model: OpenAI "cream backgrounds and italic serifs", Anthropic "dark, glowing, purple", Google "navy dashboards with sidebars" | measured | One arena's clustering, by lab; model versions not stated (its blind grouping names GPT-5.6 and GPT-6 on one branch and Gemini 3.5 to 3.8 Flash on another, not Gemini 4) | Design Arena LinkedIn post, about 2026-11, https://www.linkedin.com/posts/design-arena-ai_ai-llm-designarena-activity-7517668868312539136-nKDO | 02 DA-hand | `sources/B/da-handwriting-linkedin.md` |
| Stock icon set (almost all Lucide) 61 of 72 against 1 of 20; template layout 61 of 72 against 3 of 20; pill label above the headline 19 of 72 against 2 of 20 | measured | 24 sites each from Lovable, v0, Bolt against 20 SaaS sites; graded by Landing Page Gods' own analyser | Landing Page Gods, "Why do AI-generated websites all look the same? We graded 72", 2026-11-21, https://dev.to/landingpagegods/why-do-ai-generated-websites-all-look-the-same-we-graded-72-2026-300c | 02 LPG-72 | `sources/B/study-graded-72.md` |
| shadcn theme tokens 86% against 33%; gradient backgrounds 78.5% against 44.7%; purple, violet or indigo gradients 38.9% against 14.9% | measured | 409 Made with Lovable apps against 423 YC 2025–26 sites, fetched 2026-09-28, 1% significance | Designpixil, "Vibe-coded apps look the same: data from 832 websites", 2026-09-28, https://designpixil.com/blog/vibe-coded-apps-design-study | 01 designpixil-832-sites | `sources/A/designpixil-832-sites.md` |
| Who owns cream: Anthropic's docs and critics attribute it to Claude; the arena's clustering to OpenAI | practice | The note's recorded disagreement | Note 02 section 7, from ANT-o55, CHAY-ny, DA-hand | 02 section 6 item 1 | see rows above; `sources/B/chayka-newyorker.md` |
| Anthropic palette: Light `#faf9f5`, Orange `#d97757` primary accent | vendor | Anthropic's brand-guidelines skill | anthropics/skills, brand-guidelines SKILL.md, fetched 2026-12, https://github.com/anthropics/skills | 04 D-73 | `sources/D/anthropic-skills-repo-skills-brand-guidelines-SKILL.md` |
| "You write to Claude in their Sans Serif and it replies in their Serif"; Perplexity "uses their Sans for your input and their Serif for the replies" | practice | Third-party inspection of the apps | Make Type Work, "The voice of an agent", 2026-10-27, https://maketypework.com/the-voice-of-an-agent | 04 D-72 | `sources/D/anthropic-maketypework-voice.md` |
| AI products' look is a reference only for products whose subject is AI; transferable lessons are principles (quiet controls, brand in the content, one owned element) | practice | The skill owner's standing rule for v5 | Owner rule in the v5 writer brief, 2026-12-12 | none | `WRITER-PROMPT.md` |

## Tables by element

### Colour and surface

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Cream, serif and terracotta default with its reason (Anthropic's own accent) | vendor | As D-73 and ANT-o48 rows above | As above | 04 D-73; 02 ANT-o48 | as above |
| Near-black pages with one saturated accent rose +0.78 between January and October 2026 | measured | Neighbourhood of 62 pages | As DA-slop above | 02 DA-slop | `sources/B/da-when-does-taste-become-slop.md` |
| Calibration cluster: "flat saturated ink with black boxes, hard offset shadows, and heavy condensed display type" among the looks generated interfaces cluster around | practice | One community skill's calibration list | Impeccable, new-work.md, fetched 2026-12, https://github.com/pbakaus/impeccable | 02 IMP | `sources/B/impeccable/skill_reference_new-work.md` |
| Claude Design's "tasteful, slightly askew primary colors"; "multiple rounded rectangular outlines, sometimes with a neon glow underneath" on dashboards | practice | One designer each (Celine Nguyen for the primaries, David McGillivray for Claude's dashboards), quoted in one article; not two sources for either look | Chayka, "The A.I.-design aesthetic that's taking over the internet", The New Yorker, 2026-06-24, https://www.newyorker.com/culture/infinite-scroll/the-ai-design-aesthetic-thats-taking-over-the-internet | 02 CHAY-ny | `sources/B/chayka-newyorker.md` |
| `#2C3E50` for the funeral home from Opus and Gemini (pilot) and Haiku and Opus (Kaggle); `#E63946` for the boxing gym from Haiku and Gemini; makers average ΔE 38 (pilot) or 41 apart on one brief, one model 71 or 76 across two businesses | measured | 12 briefs, 7 models | As POLI above | 02 POLI | `sources/B/study-poli-apps-same.md` |
| Grain and noise overlays: "A texture that used to say a person sweated the surface of this is now a checkbox" | practice | One essay | Reizoko, "Every good idea now has an expiry date", 2026-08-27, https://www.reizoko.jp/en/articles/every-good-idea-now-has-an-expiry-date.html | 05 E34 | `sources/E/reizoko-expiry.md` |
| Impeccable's model-specific blocks flag `feTurbulence` grain; with the essay above, two independent sources | converged | Community skill, read 2026-11 | v4 research note 03-community-skills | 05 E34, E51; v4 03 | `../research/2026-11/03-community-skills.md` |

### Typography

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Google Fonts popularity ranks: Roboto 2, Inter 5, Playfair Display 22, DM Sans 21, Outfit 32, Plus Jakarta Sans 33, IBM Plex Sans 49, Cormorant Garamond 57, Space Grotesk 59, Bricolage Grotesque 72, Instrument Serif 75, Fraunces 77, Google Sans Flex 81, Geist 87, DM Serif Display 103, Syne 201 | measured | Google's usage rank, fetched 2026-12-12 | Google Fonts metadata, https://fonts.google.com/metadata/fonts | 05 E1 | `sources/E/gf-metadata-extract.md` |
| Reflex list gains Syne, Bricolage Grotesque, Google Sans Flex, Geist, Plus Jakarta Sans | measured | As POLI; Google Sans Flex as Google's brand face | POLI above; 9to5Google, 2025-11-18 | 02 POLI; 05 E9 | `sources/B/study-poli-apps-same.md`; `sources/E/google-sans-flex-9to5.md` |
| "Sans-serif Sally. Inter, or one of its cousins, at default weights, for everything… A perfectly fine typeface chosen by no one" | practice | One critic | Wells, "The machine signs its work", 2026-07-22, https://joshuawells.com/writing/the-machine-signs-its-work/ | 02 WELLS | `sources/B/critic-wells-machine-signs.md` |
| AI companies choose serifs as "authoritative, trustworthy, nostalgic, and human"; "This branding zeitgeist is rapidly spreading to other industries" | practice | A type foundry's thought-leadership page about other companies' brands, not its own product | Monotype, "Why AI brands are obsessed with serif fonts", 2026-05-06, https://www.monotype.com/company/thought-leadership/why-ai-brands-are-obsessed-serif-fonts | 05 E17 | `sources/E/monotype-ai-serif.md` |
| One word set apart in the headline: 12 of 18 | measured | One brief, 18 pages from 10 models, 9 labs | Bagdatli, "Asking AI models to design the same page", 2026-10-21, https://mustafab.com/lab/ten-models-one-landing-page | 02 BAG-10 | `sources/B/study-bagdatli-ten-models.md` |
| Small letter-spaced caps label above a heading: 24 of 30 (pilot), 63 of 81 (Kaggle) | measured | App home screens | As POLI above | 02 POLI | `sources/B/study-poli-apps-same.md` |
| Label or pill above the headline: 16 of 18 | measured | As BAG-10 | As BAG-10 above | 02 BAG-10 | `sources/B/study-bagdatli-ten-models.md` |
| Small uppercase section label and pulsing dot at or below 1% of pages every year until 2025, about one page in six in 2026 | measured | As LAM-same | As LAM-same above | 02 LAM-same | `sources/B/study-lamahewa-same-page.md` |
| Text under 13px named in Gemini's skill; removed on five models by named rules | vendor; measured | As GOO-skill and sulat rows | As above | 02 GOO-skill; 01 sulat-gemini-skill-test | as above |
| Tailwind v4's default type scale (`--text-xs` 0.75rem upward) is the framework's own theme; the earlier skill offered it as its example | vendor | Framework source | Tailwind CSS theme.css, fetched 2026-12-12, https://raw.githubusercontent.com/tailwindlabs/tailwindcss/main/packages/tailwindcss/theme.css | 05 E19; 05 section 6 item 1 | `sources/E/tailwind-v4-theme-extract.md` |

### Layout and structure

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Three identical feature cards on 27% of 2026 top launches (Show HN 16%) | measured | As LAM-ph | As LAM-ph above | 02 LAM-ph | `sources/B/study-lamahewa-half-the-hunt.md` |
| Gemini's skill bans the 50/50 split template | vendor | As GOO-skill | As above | 02 GOO-skill | `sources/B/google-gemini-frontend-design-SKILL.md` |
| Product screen beside the headline 18 of 18 | measured | As BAG-10 | As BAG-10 above | 02 BAG-10 | `sources/B/study-bagdatli-ten-models.md` |
| Pricing 78% against 13%; numbered steps 61% against 0%; FAQ 22% against 0%; changelog, founder's letter, customer stories almost only on human sites | measured | 18 AI pages against 8 human-designed sites | As BAG-10 above | 02 BAG-10 | `sources/B/study-bagdatli-ten-models.md` |
| Numbered "01/02/03" section labels: Opus 5.5 default | vendor | As anth-opus-5-5 | As above | 01 anth-opus-5-5 | `sources/A/anth-opus-5-5.md` |
| Bento grids among "10 trends creatives are so over in 2026" | practice | Reader survey, n not published | Creative Boom, 2026-04-21, https://www.creativeboom.com/insight/10-trends-creatives-are-so-over-in-2026/ | 05 E32 | `sources/E/creativeboom-trends-over-2026.md` |
| Scroll-jacked pinned sections, "Sticky panel on the left, content swapping on the right… One library call now" | practice | One essay | As Reizoko above | 05 E34 | `sources/E/reizoko-expiry.md` |
| Fake status bar showing 9:41: 57% (pilot), 62% (Kaggle; 50 of 81); "hero image then cards" 65%, 69% | measured | 9:41 on app home screens; "hero image then cards" is the home layout chosen in the design-choices task (six options, order shuffled on Kaggle), not counted on screens; 12 briefs | As POLI above | 02 POLI | `sources/B/study-poli-apps-same.md` |
| No-skill mobile cells open with "Good evening, Sam" (Claude) and "Good morning, Alex" (GPT) | practice | One screenshot of the SkillArena matrix, taken 2026-12-12; the cells are claude-opus-5-5 and gpt-6.1-sol | SkillArena matrix page, https://skillarena.dev/ | 02 SHOT-matrix | `sources/B/shot-skillarena-matrix.png` |

### Containers and chrome

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Radius exactly 0.5rem on 33.7% against 10.2% | measured | As designpixil | As above | 01 designpixil-832-sites | `sources/A/designpixil-832-sites.md` |
| "The curl", "The pill on everything… a pharmacy shelf", 12px "wall to wall" | practice | One critic | As WELLS above | 02 WELLS | `sources/B/critic-wells-machine-signs.md` |
| U11: "an icon in a tinted square beside every item" | practice | Community skill's named patterns | unslop-ui README, fetched 2026-12, https://github.com/felipebasurto/unslop-ui | 02 UNSLOP | `sources/B/skill-unslop-ui.md` |
| Stock icon set 61 of 72 against 1 of 20 | measured | As LPG-72 | As above | 02 LPG-72 | `sources/B/study-graded-72.md` |
| "Provide icons for all menu items in a group, or none of them" | vendor | Apple HIG | Apple, HIG: Menus, 2026-06, https://developer.apple.com/design/human-interface-guidelines/menus | 06 A6 | `sources/F/apple-hig-menus.md` |
| Rejected: "In a group or list, some items feature icons while others do not" | vendor | Built for Shopify review; with Apple, two employers | Shopify, Built for Shopify requirements, living, https://shopify.dev/docs/apps/launch/built-for-shopify/requirements | 06 S2 | `sources/F/shopify-bfs-requirements.md` |
| Theme tokens 86% against 33% | measured | As designpixil | As above | 01 designpixil-832-sites | `sources/A/designpixil-832-sites.md` |
| Any three stock shadcn values together read as untouched shadcn | practice | Observation of the stock dashboard block | shadcn blocks, dashboard-01 screenshot, 2026-12-12, https://ui.shadcn.com/blocks | 06 X1, H1 | `sources/F/shot-shadcn-dashboard-default.png` |
| Pulsing dot: at or below 1% until 2025, about one in six in 2026 | measured | As LAM-same | As above | 02 LAM-same | `sources/B/study-lamahewa-same-page.md` |
| Sun-and-moon theme toggle named as a former sign of effort, now a default | practice | One essay | As Reizoko above | 05 E34 | `sources/E/reizoko-expiry.md` |

### Motion

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Scroll-triggered fade-up and hover lift named as spent; "Motion for its own sake" among trends creatives are tired of | converged | One essay and one survey, independent | Reizoko above; Creative Boom above | 05 E34, E32 | `sources/E/reizoko-expiry.md`; `sources/E/creativeboom-trends-over-2026.md` |
| A studio's rule: no "Apple-style" animations with fades and blur | practice | One studio's case | Meleï Studio, "How we built the Meleï Studio website with AI", 2026-11-19, https://melei.studio/en/blog/build-website-with-ai | 02 MEL | `sources/B/case-melei.md` |
| "Clean but bland… only faint blur fades for motion" | practice | One model judge's comment in a blind skill test | "Which Claude Code design skill to use: I tested 11 blind", 2026-10-22, https://ianodad.medium.com/which-claude-code-design-skill-to-use-i-tested-11-blind-and-half-did-not-beat-using-none-4d9d5c3bf2d7 | 02 CMP-ade | `sources/B/cmp-adera-11-blind.md` |
| Count-ups and typewriters; unslop U20 "numbers that count up on load" | practice | One critic and one community skill | D'Agnolo, "30 AI design slop indicators", 2026-11-04, https://carlodagnolo.com/resources/posts/ai-design-tells/; unslop-ui | 02 DAG, UNSLOP | `sources/B/critic-dagnolo-30.md`; `sources/B/skill-unslop-ui.md` |
| Floating or bobbing hero images in 7.4% of Opus 4.8 generations, −4.2 points of win rate | measured | Design Arena single-file HTML | Design Arena, "Opus 4.8's hyperfocus on agents is making it worse at design", 2026-06-12, https://intelligence.ai/blog/opus-4-8s-hyperfocus-on-agents-is-making-it-worse-at-design | 02 DA-o48 | `sources/B/da-opus-4-8s-hyperfocus-on-agents-is-making-it-worse-at-design.md` |
| Confetti in over 26.5% of GPT-5.6 Sol generations | measured | As DA-sol; post dated 2026-07-15 | As above | 02 DA-sol | `sources/B/da-how-openais-sol-finally-learned-design-taste.md` |
| Expressive spatial curves overshoot (e.g. `0.38, 1.21, 0.22, 1.00`); effects curves stay within 0 to 1 (e.g. `0.34, 0.80, 0.34, 1.00`) | spec | Material 3 motion | Material 3, Motion specs, 2025-05, https://m3.material.io/styles/motion/overview/specs | 05 E47 | `sources/E/m3-motion-specs.md` |

### Copy

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Staccato slogans ("Finance. Simplified. Finally."); subtitle reflex; botsplaining ("Click the button above to get started"); leaked design notes ("(updates in real time)") | practice | Community skill's named patterns U3, U4, U5, U8 | As unslop-ui above | 02 UNSLOP | `sources/B/skill-unslop-ui.md` |
| Default cast: Priya, Okafor, Marcus, Dana, Aisha…; Fieldnote, Kestrel, Halcyon, Brightloop, Acme, Northwind…; virtue words; the dry closer; footer sign-off ("Made in Rotterdam, fired at 1,260 degrees."); origin template; response-time promises; polished three testimonials; perfect evenness | practice | One skill author's catalogue | taste-skill copy-tells.md, v2.5.1, 2026-11-07, https://github.com/Leonxlnx/taste-skill | 02 TASTE | `sources/B/taste-skill/copy-tells.md` |
| Daycare named Sunshine Sprouts, Little Sprouts or Sproutlings by four models out of five | measured | 12 briefs | As POLI above | 02 POLI | `sources/B/study-poli-apps-same.md` |

### Imagery

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Monstera on every page, 140 of 140, for a plant-care brief naming no plant | measured | Both models (claude-opus-5-5, gpt-6.1-sol), SkillArena mobile brief | As XIAO above | 02 XIAO | `sources/B/study-xiao-699-pages.md` |
| Supersized emoji as hero images in over 18% of generations, −35.2 points of win rate | measured | Opus 4.8, single-file HTML | As DA-o48 above | 02 DA-o48 | `sources/B/da-opus-4-8s-hyperfocus-on-agents-is-making-it-worse-at-design.md` |
| Fable 5.1 without the skill: "flat vector illustrations in rounded cards" | practice | One pair | As IMP README above | 02 IMP | `sources/B/impeccable/README.md` |
| Dithering, ASCII images, squircles with sparkles, dot grid | practice | One critic's list | As DAG above | 02 DAG | `sources/B/critic-dagnolo-30.md` |
| "AI features get no sparkle, wand or star, and no purple as the AI color" | practice | One designer's skill | Benji Taylor, Stageshow craft.md, 2026-10-31, https://github.com/benjitaylor/skills/tree/main/stageshow | 04 D-52 | `sources/D/family-benji-stageshow-references-craft.md` |
| Rejected: an app uses the Sidekick icon or a colour similar to Shopify's magic purple to denote an AI feature | vendor | Built for Shopify review | As S2 above | 06 S2 | `sources/F/shopify-bfs-requirements.md` |

### Features nobody asked for

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Quantity UI on a campaign page that cannot sell: Impeccable and taste-skill 3 of 3 runs, no skill 2 of 3, UI UX Pro Max 0 of 3 | measured | One brief, 18 pages, one human judge (Japanese) | Trellis, "UI skills compared under the same conditions", 2026-11-02, https://trellis-grow.com/tech/2026/11/ui-skill-same-prompt-comparison/ | 02 CMP-tre | `sources/B/cmp-trellis.md` |
| A training streak on four of five boxing gyms; "By drawing the screen, the model also sets the scope of the product" | measured | Pilot, 12 briefs | As POLI above | 02 POLI | `sources/B/study-poli-apps-same.md` |

## Emerging (cut from tells.md in version 6)

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Predicted next: text-scramble reveals, oversized editorial type with a tiny caption, WebGL shader heroes; variable-weight "breathing" headlines | practice | One essay's forecast | As Reizoko above | 05 E34 | `sources/E/reizoko-expiry.md` |

## New in version 6

Changes to the "Do instead" cells of the tables above.

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Pages dressed as an object: all ten in one design round were rejected | practice | One owner's rounds; one judge; several things changed together | One owner's design rounds, read 2026-12-28 | V01 f17 | `../research/2026-12-visual/01-kept-and-rejected-rounds.md` |
| A split hero, a flat field with no depth, one hue with nothing it comes from: the cure is a carrier | practice | The tells keep their rows above; the replacement is judgement | One owner's design rounds, read 2026-12-28 | V01 f2, f3; V02 f1 | `../research/2026-12-visual/01-kept-and-rejected-rounds.md` |
| At most one pinned stage, about 1.5 screens | practice | See [motion.md](motion.md) | Eleven pages built, 2026-12-28 | V07 f9 | `../research/2026-12-visual/07-techniques.md` |
| Glow only on things that emit light; glass tinted dark enough to read; shadows in the ground's hue | practice | Light studies; see [light.md](light.md) | Sites read and studies built, 2026-12-28 | V03 f5, f7, f8 | `../research/2026-12-visual/03-light-and-surfaces.md` |

## Fading

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Indigo or violet main buttons 5 of 52 on builder sites | measured | As LPG-72 | As above | 02 LPG-72 | `sources/B/study-graded-72.md` |
| Violet button or gradient 1 of 18 | measured | As BAG-10 | As above | 02 BAG-10 | `sources/B/study-bagdatli-ten-models.md` |
| Still Opus 5.5's no-skill SaaS default | measured | As XIAO | As above | 02 XIAO | `sources/B/study-xiao-699-pages.md` |
| The gradient headline "peaked in 2024 and has faded a little since" | measured | As LAM-same | As above | 02 LAM-same | `sources/B/study-lamahewa-same-page.md` |
| Bento grid 0.1%, glassmorphism 0.2% of comments; aurora backgrounds rejected as a keyword artefact; the README says these "sit near the bottom or get rejected" (several other tells also sit at 0.2%) | measured | 3,033 comments from 125 threads, 2020–2026 | JCarterJohnson, vibecoded-design-tells, fetched 2026-12, https://github.com/JCarterJohnson/vibecoded-design-tells | 02 VIBE | `sources/B/tells-vibecoded-comment_tell_counts.csv`; `sources/B/tells-vibecoded-README.md` |
| Gold-and-serif luxury −0.49 | measured | As DA-slop | As above | 02 DA-slop | `sources/B/da-when-does-taste-become-slop.md` |

## Not tells

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Backdrop blur on 81% of vibe-coded apps and 80% of YC sites, "usually on a sticky navigation bar… a genuine convention" | measured | As designpixil | As above | 01 designpixil-832-sites | `sources/A/designpixil-832-sites.md` |
| Liquid Glass keeps "clear separation from the content layer"; avoid glass in the content layer | vendor | Apple, WWDC25 session 219 | Apple, "Meet Liquid Glass", 2025-06, https://developer.apple.com/videos/play/wwdc2025/219 | 04 D-30 | `sources/D/apple-meet-liquid-glass.md` |
| Tailwind's steps acceptable on working surfaces only | practice | The research note's recommendation | Note 05 section 6 item 1 | 05 section 6 item 1; 05 E19 | `sources/E/tailwind-v4-theme-extract.md` |

## When a tell is earned (one line in tells.md since version 6)

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Palette: off-white `#F8F8F3`, dark olive `#282C20`, near-black `#111112`, neon green `#D2FF00`; off-white and dark olive alternate as the large grounds, near-black on some pages; neon "mainly to buttons, the driver's signature, focus rings and a few words in the headlines, like the accent colour on a racing livery"; headlines combine thin serif Brier and heavy sans Mona Sans; contour lines "the same kind of curving blob as the livery on the driver's helmets" | practice | Third-party design analysis with measured values | Rick, "Lando Norris: the F1 driver's site built around his helmet", 2026-10-16, https://rickcreates.com/design/r/2025-11-20-lando-norris | 03 f36; 03 lando-helmet-rick | `sources/C/lando-helmet-rick.md` |
| OFF+BRAND's Lando Norris website: Awwwards Site of the Year 2025, Winner | practice | Award directory entry | OFF+BRAND SOTY record | 05 (offbrand-lando-soty); 03 offbrand-lando | `sources/E/offbrand-lando-soty.md` |

## Derived numbers

| Number in tells.md | How it was derived |
| --- | --- |
| "Most" reflex faces are in Google Fonts' top 100 | Of the 16 listed Google families with a rank in `gf-metadata-extract.md`, 14 rank 100 or better (DM Serif Display 103 and Syne 201 do not); Satoshi is not on Google Fonts |
| "Fell 0.49", "+0.78" | Design Arena's own average shift per page neighbourhood, quoted as published; the unit is the arena's preference score |

## Cut from the reference in version 6

These still have rows above and are no longer in tells.md, for length: "tasteful, slightly askew" primaries, the
tinted near-black reflex as a row of its own, the mixed menu icons, everything centred, raw Gemini 4 Neon and Hydrogen,
the house-style index of 0.92, the 2026-11 page shared by Sonnet 5.5, Opus 5.5 and Fable 5.2, who owns cream, and the
exact counts behind the fading tells and several percentages.

## Left out

| Finding | Why |
| --- | --- |
| Sonnet 5.5: 7 of 12 heroes with headline left, thin line diagram right, black pill buttons (CMP-ade) | One builder, model judges; the Sonnet line points to the Opus defaults instead, for space |
| Opus 5.5's category reflexes (dark hero and teal glow for a swim app; plum, serif and gold pill for a wine bar; CMP-dew) | One run per brief; the category-colour row covers the mechanism |
| Claude numbering steps everywhere and square-bullet labels (MEL) | Covered by the numbered-markers and eyebrow rows |
| Sonnet 5's Archivo Black and Poppins (BAG-lab) | Value choices only, an older model |
| Warm off-white, large serif and deep green on 12 of 15 pricing pages (CMP-sp) | With and without skills mixed; the cream rows cover it |
| GPT's very tight display type; GPT-6 Astra's Inter, `#6B7280`, 8px radius (THAN) | No counts, and it conflicts with the measured DM Sans count; tracking stays as a general row |
| v4's GPT "orb heroes" and Gemini "hover-scale images, heavy motion" | No 2026 source supports them |
| Opus 4.8 failure tells: broken links in 52.2%, empty charts, grid overlays 5.3% (DA-o48) | Defects the floor and scripts cover, not looks |
| Category primaries failing 4.5:1 with white text, 34 of 84 (POLI) | A floor matter, owned by colour.md and floor.md |
| "Ticker-like text bars" (CHAY-ny) | A single mention |
| THAN's recommended "escape" palette, near-black with vermilion (T3) | A vendor table; the near-black row covers the cluster |

## Carried from v4

| Rule in tells.md | v4 source | Saved copy |
| --- | --- | --- |
| Use for checking, not as a brief; a page made by avoiding the list is the next default | v4 lessons.md: a list of banned fonts and colours produced the next most common ones | `v4-snapshot/references/lessons.md` |
| Royal-blue page with amber button (two bakery builds); grey-white with signal red (two builds); flat field with heavy grotesque (four of five); split hero (four of five); whole first screen as one object (lost four of five) | v4 lessons.md, trial rows of 2026-11 | `v4-snapshot/references/lessons.md` |
| Cream-serif-terracotta, near-black with neon, tinted near-black, gradients and glows, glass, one hue family, grey text on colour, reflex fonts, accent word, italic serif display, eyebrows and badges, caps labels, mono labels, tight tracking, small size steps, centred hero and three cards, identical cards, nested cards, one radius and one shadow, ghost card, side stripe, icon tiles, stat strip, 01/02/03 markers, all centred, middle dots, `WORD — fragment`, glued arrows, pulsing dots and loops, emoji icons, theme toggle, fade-up and hover lift, bounce, never-ending loops, copy habits, imagery fakes | v4 research report section 5, "The current tell list (as of 2026-11)", compiled from v4 notes 02 to 05 | `../research/2026-11/report-2026-11.md` |
| Landing composition for a working tool; the "Frankenstein layout" | v4 report section 5, "UX tells (NN/g)" | `../research/2026-11/report-2026-11.md` |
| When the list misleads: over-correction, substitution, bans against the brief | v4 tells.md and lessons.md | `v4-snapshot/references/tells.md` |

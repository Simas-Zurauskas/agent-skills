# Evidence for imagery.md

One row per sourced claim in [../imagery.md](../imagery.md), in the order the claims appear. "Saved copy" is a path
relative to the research archive, which is not part of this repository. Rules carried from the skill's previous
version are listed under "Carried from v4" at the end, not in the section tables.
Rows keyed V01 to V07 point to notes in `references/research/2026-12-visual/`.

## The ladder

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Stand-in search on Wikimedia Commons for large CC0, CC BY, CC BY-SA or public-domain JPEGs, no NC or ND licences; each stand-in listed in the report; one footer credit line | practice | One community skill's own changelog (taste-skill v2.5.1) | taste-skill README and CHANGELOG, 2026-11-07, https://github.com/Leonxlnx/taste-skill | 02 TASTE | `sources/B/taste-skill/CHANGELOG.md`; `sources/B/taste-skill/README.md` |
| A stand-in photograph "is real, but it shows somebody else's estate, and a cooperative would have to replace it with its own" | practice | One comparison of four skills, 3 models × 2 trials, one brief | "Do design skills fix AI-built pages? I tested four", spoko.space, 2026-11-24, https://spoko.space/blog/design-skills-for-ai-agents-tested/ | 02 CMP-spo | `sources/B/cmp-spoko.md` |
| Top AI-built site, Pool Atlas (v0, 76 points), "real photography and flat, factual copy ('135 pools in 48 countries')", outscoring 17 of 20 SaaS sites | measured | 72 builder sites and 20 SaaS sites graded by a landing-page vendor's grader | "Why do AI-generated websites all look the same? We graded 72", dev.to, 2026-11-21, https://dev.to/landingpagegods/why-do-ai-generated-websites-all-look-the-same-we-graded-72-2026-300c | 02 LPG-72 | `sources/B/study-graded-72.md` |
| Rebuilding four Lovable prompts word for word: copy, fonts, colours and headline "came back almost identical every time. The photos never did"; "Lovable generates new images on every build" | measured | Four sites, one builder, one rebuild each | "Same prompt, same site? We built four Lovable websites twice", websiteprompts.ai, 2026-11-24, https://websiteprompts.ai/blog/same-prompt-same-lovable-site | 02 WP-lov | `sources/B/study-lovable-same-prompt.md` |

The ladder's order, "never an empty slot on a high page", "no decorative blobs", "no CSS or SVG fake of a
photograph" and "no made-up product screen" are the plan's resolution of sources that disagree (research note 01's
lab rules, note 02's stand-ins, note 05's studio cases, note 07's NN/g study, and v4); see "Carried from v4" for
the v4 part.

## What a generated image may stand for

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| "Don't use photos with visual inaccuracies" | practice | GitLab's brand guide; covers stock, in-house and AI images | GitLab Pajamas, Photography, current, https://design.gitlab.com/brand-design/photography | 05 E65 | `sources/E/gitlab-photography.md` |
| The model would alter "packaging label details"; "Nearly every AI-generated image needed small refinements in Photoshop", labels edited closely by hand | practice | One studio case (Barrel for Waterloo) | Barrel, "Using AI-rendered content to scale ingredient storytelling for Waterloo", 2026-10-27, https://www.barrelny.com/posts/using-ai-rendered-content-to-scale-ingredient-storytelling-for-waterloo | 05 E59 | `sources/E/barrel-waterloo-ai.md` |
| "Never present generated images as documentary of real people, a real venue or a real product state"; the real thing gets a photograph, a labelled stand-in or a labelled slot. An inference from the two rows above, not a quoted rule | practice | The research note states it is an inference. The labelled slot follows the owner's rule for missing facts, whose home is floor.md, Truth | Research note 05, section 3, method D, step 6 | 05 E65, E59 | as above |
| Generated imagery "is usable as illustration, but never as a picture of this business's real place, people or products" | practice | The research note's reading of the NN/g study in the next rows, which tested generic workplace hero images | Research note 07, section 6, craft.md, the row on images | 07 NNG-AIIMG | `07-ux-evidence-floor.md`; `sources/G/nng-ai-generated-images.md` |
| 77 US adults, six versions of one fictional consulting page differing only in the hero (three AI, three stock); no significant difference on trust or professionalism; authenticity 0.4 points higher (1 to 7) for AI | measured | Workplace images, one fictional site; participants not told about AI | NN/g, "AI-generated images can perform as well as stock photography", 2026-08-21, https://www.nngroup.com/articles/ai-generated-images/ | 07 NNG-AIIMG | `sources/G/nng-ai-generated-images.md` |
| Participants who commented that they believed imagery was AI-generated "tended to also rate the site less favorably"; some real images were taken for AI | measured | Open-ended comments from a few participants in the same study | Same | 07 NNG-AIIMG | `sources/G/nng-ai-generated-images.md` |
| Checklist: review representation (who is shown, who is missing); inspect text, hands, screens, glass reflections; evaluate the final crop, size and placement in context | practice | Same study's recommendations, not a measured result | Same | 07 NNG-AIIMG | `sources/G/nng-ai-generated-images.md` |

## Art-directing generation

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Reference board of "specific images chosen for specific reasons: lighting, composition, color palette, texture, posture, mood. Every reference earns its place against a clear filter"; "Prompts don't generate images. They translate decisions" | practice | One studio's account of its own process | Hire Digital, "Why AI campaign images require visual systems", 2026-06-22, https://hiredigital.com/blog/why-ai-campaign-images-require-visual-systems-and-how-we-build-them | 05 E61 | `sources/E/hiredigital-ai-visual-systems.md` |
| Concept chosen first; product shots and fruit generated, unified with one preset grain-and-saturation filter; nearly every image retouched by a designer | practice | One studio case | Barrel, Waterloo, 2026-10-27, URL above | 05 E59 | `sources/E/barrel-waterloo-ai.md` |
| "Stop prompting, start directing"; "No prompt lottery"; a recurring character built to replace stock | practice | One in-house design team | Nord Security design team, "AI is a tool. Own it.", 2026-09-14, https://nordsecurity.design/case-studies/ai-is-a-tool-own-it | 05 E60 | `sources/E/nord-ai-tool.md` |
| A client's visual world encoded into a generator driven by four inputs: composition, location, subject, lighting | practice | One studio case | Focus Lab, "Gen AI needs rules. We write them.", 2026-11-18, https://www.focuslab.agency/blog/gen-ai-needs-rules-we-write-them | 05 E62 | `sources/E/focuslab-genai-rules.md` |
| The four cases share one order: visual system first, generation inside it, refinement by hand | converged | Three studios (Barrel, Hire Digital, Focus Lab) and one in-house team (Nord Security), different employers, 2026-06 to 2026-11; the research note's reading | As the four rows above | 05 E59, E60, E61, E62 | as above |
| Over 1,500 icons made with Midjourney from "a bespoke illustration style"; the illustrator "didn't want to use more than five prompts"; "he made the paintings of our drawings, and he designed an entire style, made with paint and tape" | practice | One studio project, reported in an interview; the illustrator ("Bruno") is named as the project's, not as Pentagram staff | Creative Bloq, "I've never seen anything like this before: Paula Scher on the backlash to Pentagram's AI government website design", 2024-12-14, https://www.creativebloq.com/design/ive-never-seen-anything-like-this-before-paula-scher-on-the-backlash-to-pentagrams-ai-government-website-design; Fast Company, "Pentagram partner Paula Scher unapologetically defends using generative AI", 2024-12-05, https://www.fastcompany.com/91240809/pentagram-partner-paula-scher-unapologetically-defends-using-generative-ai | 05 E63 | `sources/E/pentagram-performance-gov.md`; `sources/E/fastco-pentagram-ai.md` |
| Prompt elements: subject, composition, action, location, style; then camera and lighting details | vendor | Google, Nano Banana Pro | Google, "Nano Banana Pro prompting tips", 2025-11-20, https://blog.google/products/gemini/prompting-tips-nano-banana-pro | 05 E54 | `sources/E/google-nano-banana-pro-tips.md` |
| A photographer's brief names camera, lens, film stock and light; "End every edit with a keep clause" | vendor | Google, Nano Banana 3 | Google Cloud, "The ultimate Nano Banana prompting guide", 2026-12-09, https://cloud.google.com/blog/products/ai-machine-learning/ultimate-prompting-guide-for-nano-banana | 05 E55 | `sources/E/gcloud-nano-banana-guide.md` |
| "Put required wording in quotes"; "say 'change only X' and list the details to preserve"; "Assign roles to references" | vendor | OpenAI, GPT-Image-2.6 | OpenAI, Image prompting guide, fetched 2026-12-12, https://developers.openai.com/api/docs/guides/image-prompting | 05 E56 | `sources/E/openai-image-prompting.md` |
| The prompt structure above, agreed by both makers | converged | Two model makers | As the three rows above | 05 E54, E55, E56 | as above |
| Retouch labels, logos, typography, hands, product details; one shared finishing filter | practice | Barrel's case; "hands" comes from the research note's method D, step 5 | Barrel, Waterloo, 2026-10-27 | 05 E59 | `sources/E/barrel-waterloo-ai.md` |
| "Rendering small text, fine details, and producing accurate spellings may not work perfectly" | vendor | Google, Nano Banana Pro, 2025-11 | Google, "Nano Banana Pro prompting tips", 2025-11-20 | 05 E54 | `sources/E/google-nano-banana-pro-tips.md` |
| "Complete logo lockups, full typographic systems, and the precise application of a brand system remain unreliable out of the model" | practice | One studio, 2026-06 | Hire Digital, 2026-06-22, URL above | 05 E61 | `sources/E/hiredigital-ai-visual-systems.md` |
| Small text, logo lockups and packaging details unreliable, from the three rows above and Barrel's label repair | converged | A model maker about its own model (2025-11) and two studios (2026-06, 2026-10) | As above | 05 E54, E59, E61 | as above |

## Photography

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| "A single warm, directional source"; "Candid shots place the subject off-centre" with "generous negative space"; "in the spirit of Kodak Portra 400"; "Real, unretouched skin with visible texture" | practice | Xe's brand guide | Xe design, Photography, current, https://design.xe.com/foundations/photography | 05 E66 | `sources/E/xe-photography.md` |
| No "heavily edited or unnatural hues", no "visual inaccuracies", nothing "too cinematic or fantasy-like", no people "acting" | practice | GitLab's brand guide | GitLab Pajamas, Photography, current, URL above | 05 E65 | `sources/E/gitlab-photography.md` |
| Concept first ("magic from the mundane"); "optimistic, natural light"; hero story in "close-up and medium shots" | practice | Klarna's brand guide | Klarna brand, Art direction, current, https://brand.klarna.com/art-direction | 05 E64 | `sources/E/klarna-art-direction.md` |
| The three guides brief photography as light, framing, colour and texture | converged | Three companies; the research note's reading | As the three rows above | 05 E64, E65, E66 | as above |
| Text over a photograph "either be white or charcoal, whichever creates better contrast", "over the portion of the image that contains the least details" | practice | GitLab's brand guide | GitLab Pajamas, Photography | 05 E65 | `sources/E/gitlab-photography.md` |

## Drawing

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| One photographic or drawing logic per kind of subject, recorded in the contract | practice | Home: [contract.md](../contract.md), From brand to interface; rows in [contract.md](contract.md) | As there | 03 | As there |
| "A single centred stroke weight of 1pt across every element, so anything can sit next to anything"; "8 base colours (plus dedicated spot brand colours)"; "every SVG is named and tagged" | practice | One designer's published illustration system | Zé Monteiro, "ModuLine illustration system", 2024-05-28, https://zemonteiro.com/moduline-illustration-system/ | 05 E67 | `sources/E/moduline-illustration.md` |
| "Our original branding and illustrations were all created in black and white"; "The minimalist illustrations with gestural lifework [sic] stood out among the vector illustrations that most companies were beginning to use" | vendor | Notion about its own brand, quoting its illustrator, Roman Muradov | Notion, "The thinking behind our latest brand campaign", 2024, https://notion.com/blog/the-thinking-behind-our-latest-brand-campaign | 04 D-29 | `sources/D/notion-brand-campaign-thinking.md` |
| "Choose one light direction; each form gets a base, a shadow plane clipped to it, and a light edge"; "Three to five depth layers"; "Two-stop gradients between neighbouring hues" | vendor | Anthropic's guidance for HTML pages Claude publishes as artifacts; one model maker. Cited as one technique of three, not as this skill's default | Anthropic, Claude artifacts page guidance, Design topic, captured 2026-12-12, no public URL | 01 anth-artifacts-design-guide | `sources/A/anth-artifacts-design-guide.md` |
| A set held as one system: fixed palette, "every SVG is named and tagged", "so anything can sit next to anything" | practice | The ModuLine row above | As above | 05 E67 | `sources/E/moduline-illustration.md` |
| Figures, objects and lit material are raster; geometry, diagrams and motion stay vector | vendor | One design skill's rule, after its heroes were downgraded to "silhouette in SVG" | Impeccable changelog 4.0.4, 2026-07-29, https://impeccable.style/changelog | V06 IMP | `../research/2026-12-visual/06-process.md` |
| Builders with a renderer made lit objects; objects drawn in CSS read as diagrams | practice | One owner's rounds; one judge; several things changed together | One owner's design rounds, read 2026-12-28 | V01 f16 | `../research/2026-12-visual/01-kept-and-rejected-rounds.md` |

## Icons

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Four variable axes (fill, weight, grade, optical size); "You can match grade levels between text and symbols" | vendor | Google's Material Symbols guide | Google, Material Symbols guide, current, https://developers.google.com/fonts/docs/material_symbols | 05 E70 | `sources/E/material-symbols.md` |
| Lucide rules: 24px canvas, 2px strokes, 1px padding | vendor | Lucide's contribution guide; cited for corner and stroke construction | Lucide, Icon design principles, fetched 2026-12-12, https://lucide.dev/contribute/icons/design-principles | 05 E68 | `sources/E/lucide-design-guide.md` |
| Match stroke to the body text's weight at the size used, corners to the direction's radius | practice | The research note's default built on the two rows above; neither source states the corner match | Research note 05, section 2.5, Icon systems | 05 E70, E68 | as above |
| Central Icon System: stroke 1, 1.5 or 2px; corner 0px sharp, 0px round, 1px, 2px, 3px | vendor | The vendor's own site | Central Icon System, fetched 2026-12-12, https://centralicons.com | 05 E69 | `sources/E/central-icons.md` |
| "One family, one stroke weight, one size (14 to 16px) per scene"; "Small icons are filled. At 14px and under" (thin outlines go wiry) | practice | One designer's agent skill, tuned for marketing demos | Benji Taylor, Stageshow skill, references/craft.md, 2026-10-31, https://github.com/benjitaylor/skills/tree/main/stageshow | 04 D-52 | `sources/D/family-benji-stageshow-references-craft.md` |
| Pattern U11: "an icon in a tinted square beside every item" | practice | One anti-slop skill's named pattern; no published test | unslop-ui README and SKILL.md, fetched 2026-12, https://github.com/felipebasurto/unslop-ui | 02 UNSLOP | `sources/B/skill-unslop-ui.md`; `sources/B/skill-unslop-ui-felipe-SKILL.md` |

## Texture and 3D

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Texture only from the subject's real, scanned material | practice | Carried from v4's research | v4 03-community-skills [I] | v4 03 | `../research/2026-11/03-community-skills.md` |
| Product viewers and configurators "can explain spatial information. They need optimised assets, deliberate loading, a device budget and an accessible fallback"; "WebGL only when the brand justifies the performance cost" | practice | One studio's editorial assessment, explicitly not a market study | Studio Meyer, "Web design trends 2026, the May reality check", 2026-05-08, https://studiomeyer.io/en/blog/webdesign-trends-2026-reality-check | 05 E33 | `sources/E/studiomeyer-reality-check.md` |
| 2025 award winners built with WebGL and 3D used lazy-loading and optimised asset delivery | practice | One agency's review citing Awwwards | Cannyworx, "Scroll animation website examples, 10 award winners", 2026-12-02, https://www.cannyworx.com/blog/scroll-animation-websites | 05 E39 | `sources/E/cannyworx-scroll-winners.md` |
| Grain to stop banding is a tool | practice | A noise tile brought a compressed sky's longest flat run from 17px to 6px | Studies built, 2026-12-28 | V04 f9 | `../research/2026-12-visual/04-main-picture.md` |
| 3D loads after the first screen is usable, with a still behind it | vendor | GitHub swaps an SVG for its globe over 600 ms | GitHub, "How we built the GitHub globe", https://blog.github.com/engineering/engineering-principles/how-we-built-the-github-globe/ | V04 GH | `../research/2026-12-visual/04-main-picture.md` |

## Derived numbers

None.

## Left out

| Finding | Reason |
| --- | --- |
| "Real photographs were the one thing a rebuild never repeated" (the plan's reason, 02 WP-lov) | The saved study says the photos differed because Lovable generates new images on every build; they were not real photographs. The reference states what the source supports: a generated picture changes on every rebuild, a picture you own does not |
| Lab rules that forbid inline SVG and CSS art, or generate first (01) | Tied to each lab's own image tools; the ladder settles the order |
| Image-model capabilities: transparent layers, layered SVG with live text, vector logos, `--sref` weights (05 E55, E56, E57) | Product features that change each release; no rule depends on them |
| Figma Weave's multi-model canvas (05 E58) | A product listing; the method rows carry the point |
| Google's realism avoid list ("airbrushed skin, HDR, CGI sheen, stock-photo posing") and OpenAI's "describe the product as if it already exists" (05 E55, E56) | Cut for length; the photography spec covers the realism standard |
| Hire Digital's "80 to 90 percent" of production by AI; character drift across batches (05 E61) | No decision attached; drift is covered by working inside one system |
| GitLab: never pair graphic overlays with text on one image (05 E65) | Not in the plan's rule; cut for length |
| Paper Shaders and WebGPU browser support (05 E52, E53) | Tool and support detail; the 3D rule does not depend on them |
| Tactile rendered objects in curated galleries (05 E37) | One agent's gallery observation; no rule in the plan |
| Material Symbols' 2,500+ glyphs and licence; Central Icons' paid tier (05 E70, E69) | No decision attached |
| v4: icons used at the size they were drawn for; unfamiliar icons get a label or tooltip | Not in the plan's icon rule; labels on controls are owned by floor.md |
| The emoji-hero figure (02 DA-o48), the Lucide count (02 LPG-72) and the grain-overlay sources (05 E34, E51) | One home for what generated design converges on: tells.md, whose evidence file holds the rows; imagery.md points there |
| v4: a labelled art-directed placeholder slot ("Photo: the Saturday counter, morning light") as a rung of the ladder | Not a rung: the licensed stand-in comes first, and an empty slot on a high page is ruled out. Below high, a labelled slot is what the real thing gets when no photograph or stand-in exists (What a generated image may stand for; floor.md, Truth) |
| The shaded-scene recipe as the one drawing technique (01 anth-artifacts-design-guide) | The final review found no independent source for it. It is now one of three published techniques, and the direction chooses |

## Carried from v4

| Claim | Mark | Scope | v4 source | Saved copy |
| --- | --- | --- | --- | --- |
| One consistent icon family and stroke | practice | Four community skills agreeing | v4 03-community-skills [I, R, H, V] | `../research/2026-11/03-community-skills.md` |
| "Good photos or none"; real material, never fake CSS illustrations | practice | Refactoring UI (secondary digest) and the v4 report | v4 05-craft-authorities (#12); report-2026-11, section 6 | `../research/2026-11/05-craft-authorities.md`; `../research/2026-11/report-2026-11.md` |
| Never CSS or SVG fakes of photographs; real or provided imagery, product screenshots | practice | Community skills agreeing | v4 03-community-skills [I, R, H, V] | `../research/2026-11/03-community-skills.md` |
| The product's own working part, type and colour, real data set large, and a drawing of the real thing in true proportions as the options when there are no photos | practice | v4's own text; no separate source row in v4's notes | v4 `references/craft.md`, When there are no photos | `v4-snapshot/references/craft.md` |

# Evidence for SKILL.md

One row per sourced claim in [../../SKILL.md](../../SKILL.md), in the order the claims appear. SKILL.md carries no
marks of its own; the mark for each claim is here. Where a rule's home is a reference file, the row points there
and the full evidence is in that reference's evidence file. "Saved copy" is a path relative to the research
archive, which is not part of this repository. "v4 lessons.md" is the archived file; today's lessons have their own
evidence in [lessons.md](lessons.md).
Rows keyed V01 to V07 point to notes in `references/research/2026-12-visual/`.

## Opening

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Telling a model to avoid the generic look only moves it to the next default: "a general instruction such as 'avoid a generic AI look' mostly swaps one default for another"; naming patterns works when the list is extended after checking "which styles the first result used instead" | vendor | Anthropic's guidance for Opus 5.5, frontend work without design direction | Anthropic, "Prompting Claude Opus 5.5", read 2026-12, https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-5 | 01 anth-opus-5-5; 02 ANT-o55 | `sources/A/anth-opus-5-5.md` (line 172) |
| The default returns where a choice is left open: generic instructions "tend to shift the model to a different fixed palette rather than producing variety"; the example spec fixes every value (five hexes, a transition) | vendor | Anthropic's prompting guide for Opus 4.8 | Anthropic, "Prompting Claude Opus 4.8", fetched 2026-12, https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-4-8 | 02 ANT-o48 | `sources/B/anthropic-prompting-opus-4-8.md` |
| Rebuilt from an identical prompt, the hero headline, the heading font and the body font matched on all four sites; "Details the prompt did not spell out drifted": at the median "86 percent of section headings, 71 percent of navigation links and 80 percent of button labels matched" | measured | Four Lovable sites, one rebuild each | websiteprompts.ai, "Same prompt, same site? We built four Lovable websites twice", 2026-11-24, https://websiteprompts.ai/blog/same-prompt-same-lovable-site | 02 WP-lov | `sources/B/study-lovable-same-prompt.md` |
| People judge a page within a moment and mark down the unfamiliar: aesthetic judgement forms "between 17 and 50 milliseconds"; "if the design is unfamiliar ... users judge it as uglier, even if it's simple" | measured | Tuch et al. 2012, summarised by an author's team on the Google Research blog | "Users love simple and familiar designs", 2012-08-29, https://research.google/blog/users-love-simple-and-familiar-designs-why-websites-need-to-make-a-great-first-impression/ | 03 f41, tuch-google-blog | `sources/C/tuch-google-blog.md` |
| Novelty is liked only while the design stays typical: "people prefer novel designs as long as the novelty does not affect typicality" | measured | Three studies, consumer products; abstract only | Hekkert et al., "Most advanced, yet acceptable", 2003-02, https://doi.org/10.1348/000712603762842147 | 03 f40, hekkert-maya | `sources/C/hekkert-maya.md` |
| A specific but bare page loses to a generic polished one | practice | This skill's own trials, 2026-11-25: the first version's five heroes were "correct and specific but flat" and judged worse than plain builds; the second version's rebuilt heroes, each organised around one concept, lost four of five blind comparisons. One build per brief, one reviewer | [lessons.md](../lessons.md), First trials of this skill (2026-11-25) | v4 lessons.md | `v4-snapshot/references/lessons.md` |
| On visual work a model keeps things simple unless asked for more; one line, "Make visuals look better", improved most visuals for about 15 to 40% more output tokens | vendor | Anthropic on Claude Opus 5.6 | Anthropic, "Prompting Claude Opus 5.6", https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-6 | V06 f2, ANT-56 | `../research/2026-12-visual/06-process.md` |
| The designs people keep are carried by one real thing, take colour and light from it and hold the data inside it | practice | One owner's verdicts on 59 phone screens and 35 web designs, and a survey of 86 live sites. "People" is wider than the evidence | One owner's design rounds, read 2026-12-28 | V01 f2 to f5, f9; V02 f1 | `../research/2026-12-visual/01-kept-and-rejected-rounds.md` |
| Raise the render against pictures of good work, then repair | practice | Judgement from the same rounds | The rounds and vendor guidance, 2026-12-28 | V06 f5, f8 | `../research/2026-12-visual/06-process.md` |

## Whose decision wins

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| A reference the person supplies is part of their words; with none supplied, none is fetched while directions are made | practice | Home: [direction.md](../direction.md), The brief and How many directions; rows in [direction.md](direction.md) | As there | 03 item 2 (section 6) | As there |
| A host's rules bind first | spec | Home: [platforms.md](../platforms.md); rows in [platforms.md](platforms.md) | As there | 06 section 3.1 | As there |
| Lookup order: a design-system server or skill, Figma through its server, `DESIGN.md`, tokens and screens | vendor; measured | Home: [systems.md](../systems.md), Where the design is written down. Atlassian's one-task test (about 80% coverage from its server or skill, about 30% from `DESIGN.md`), called not conclusive by Atlassian | As in [systems.md](systems.md) | 06 item 3 (section 6) | As there |

## Size the work first

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| A small change gets one look and one fix: "Write, look at most once…, fix once, publish; no loops" | vendor | Anthropic's guidance for artifact pages, a speed rule for a chat surface; used here only for small changes inside an existing design | Anthropic, Claude artifacts page guidance, served by the artifacts tool, captured 2026-12-12, no public URL | 01 anth-artifacts-design-guide | `sources/A/anth-artifacts-design-guide.md` (line 31) |
| A change of emphasis is read against the hierarchy rules first | practice | Home: [layout.md](../layout.md), Hierarchy; rows in [layout.md](layout.md) | As there | 04 D-52 | As there |
| A small change alters nothing outside the request; what was noticed (a library default, a missing `DESIGN.md`) is named in the report | practice | The skill owner's rule from the final review, 2026-12-12; no external source | Owner rule given with the final review | none | none |
| Products should not all look like Claude or Perplexity; an AI company's product is a visual reference only for an AI feature | practice | The skill owner's standing rule. Home: [working.md](../working.md), Products whose subject is AI; rows in [working.md](working.md) | Owner rule in the v5 writer brief and the final review, 2026-12-12 | none | `WRITER-PROMPT.md` |
| A browser preview is not a test of an email | practice | Home: [email.md](../email.md), Test; rows in [email.md](email.md) | As there | 07 | As there |
| An untouched library default is wider than stock shadcn: any preset, a stock Tailwind palette or neutral, a changed primary on stock components; `scan.mjs` reports it | practice | Home: [systems.md](../systems.md), Is it a library default?; rows in [systems.md](systems.md) | As there | 06 item 1 (section 6) | As there |

## How loud this screen is

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Skeleton from the category, because unfamiliar pages are marked down | measured | The two typicality rows under Opening | As above | 03 f40, f41 | As above |
| A brand system set at three volumes: Koto developed "a low, mid and high framework, allowing the system to operate anywhere from a quiet product interface to a high-impact outdoor campaign" | converged | Koto on Mews, quoted by Creative Boom; with Order on Herman Miller and Pentagram on MacroFactor in [contract.md](contract.md), The project's range | Creative Boom on Koto's Mews identity | 03 f26, koto-enterprise-2026 | `sources/C/koto-enterprise-2026.md` |
| Inside and outside the app: "Inside the app ... the tools need to disappear so the work can happen. Outside the app ... the identity needs to inspire" | converged | Pentagram on MacroFactor, quoted by a design publication | "Pentagram's Inspired Science approach frames MacroFactor's rebrand", 2025-11-12, https://the-brandidentity.com/project/pentagrams-inspired-science-approach-frames-macrofactors-rebrand | 03 f26, pentagram-macrofactor | `sources/C/pentagram-macrofactor.md` |
| Transactional pages (pricing, checkout) are mid: in a blind ranking of 15 pricing pages the skill that looks up the category's standard styles ranked 1, 2 and 4, the page that broke furthest from the shared look ranked last, and the best no-skill page ranked 3rd | measured | One judge, blind, one pricing brief, 5 arms × 3 runs, 2026-12-01 | skills.pub, "Claude Code design skills: four skills, one brief, 15 pricing pages", 2026-12-01, https://skills.pub/en/blog/claude-code-design-skills-same-brief-tested | 02 CMP-sp | `sources/B/cmp-skillspub.md` |
| Arms that follow the category's standard patterns ranked high on a landing page that sells; arms asking for boldness ranked lower | measured | One judge, one coffee landing-page brief, 3 runs per arm; the author calls it a hypothesis | trellis-grow, "UI skills compared under the same conditions", 2026-11-02, https://trellis-grow.com/tech/2026/11/ui-skill-same-prompt-comparison/ | 02 CMP-tre | `sources/B/cmp-trellis.md` |
| The two above together: conventional, category-fit pages win on transactional briefs | converged | Two independent practitioners, small samples | As above | 02 CMP-sp, CMP-tre | As above |
| The more often a person meets a control, the more standard it stays: "Every product has a novelty budget"; Dia spends it on Chat and is familiar elsewhere | vendor | The Browser Company on its own product; with Family, converged in [working.md](working.md), Novelty by frequency | Charlie Deets, "The strategy behind Dia's design", 2025-06-17, https://browsercompany.substack.com/p/the-strategy-behind-dias-design | 04 D-57 | `sources/D/browsercompany-strategy-behind-dia-design.md` |
| Before version 6: high pages carry one authored moment of motion | practice; measured | Home: [motion.md](../motion.md), Defaults; rows in [motion.md](motion.md) | As there | 02 section 6 item 6 | As there |
| The picture shares by job: 30 to 45% to glance, up to 65% to do one thing, none behind text, no banner to compare, the whole screen on arrival | practice | Store images, a demo and judgement, not a test with users. Home: [working.md](working.md), The picture budget | Store images and a demo, 2026-12-28 | V05 "The picture budget" | `../research/2026-12-visual/05-apps.md` |
| A home screen with none is unfinished | practice | Judgement. Granola, Raycast and Linear are almost bare inside and good | Store images and a demo, 2026-12-28 | V05 f1, "Counter-examples" | `../research/2026-12-visual/05-apps.md` |
| High pages carry at most one authored moment | practice | Changed in version 6; see [motion.md](motion.md), Defaults | Eleven pages built, 2026-12-28 | V07 f1 | `../research/2026-12-visual/07-techniques.md` |

## The loop

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Step 1: settle who, which surface and what outcome before building; OpenAI's get-context skill is a "Mandatory design-brief gate" that does not build "while the design target or intended user outcome is still missing" | vendor | OpenAI's product-design plugin | OpenAI product-design plugin, get-context skill, live, https://github.com/openai/plugins/tree/main/plugins/product-design/skills/get-context | 01 openai-pd-get-context | `sources/A/openai-pd-get-context.md` |
| Step 1: no sections or features the content does not have. With Google's frontend skill loaded, Kimi and Gemini Neon invented navigation items | measured | Five models, one run each with and one without the skill, one docs page, 2026-11-28 | sulat, "Google's frontend skill redesigns Google's own docs page", 2026-11-28, https://news.sulat.com/2026/11/28/gemini-frontend-skill-test/ | 01 sulat-gemini-skill-test | `sources/A/sulat-gemini-skill-test.md` |
| Step 1: quantity-selector UI on a landing page that cannot take orders appeared in most arms (no skill 2 of 3 runs, two skills 3 of 3) | measured | Six setups, three runs each, one landing page, one judge (the author), 2026-11-02 | trellis-grow, "UI skills compared under the same conditions", 2026-11-02, https://trellis-grow.com/tech/2026/11/ui-skill-same-prompt-comparison/ | 02 CMP-tre | `sources/B/cmp-trellis.md` |
| Step 1: what a missing fact gets, and when demo data is allowed | practice | Home: [floor.md](../floor.md), Truth; row in [floor.md](floor.md) | As there | none | As there |
| Step 2: write down the model's documented defaults, give each slot a value, and check the first render for what replaced them | vendor | As the first two rows under Opening | As above | 01 anth-opus-5-5; 02 ANT-o48 | As above |
| Step 3: the picture first, alone, improved at least five times | practice | One portfolio round, one page of ten picked; brief, tool and order changed together. Home: [visual.md](visual.md) | One owner's design rounds, read 2026-12-28 | V01 f15; V06 f1 | `../research/2026-12-visual/01-kept-and-rejected-rounds.md` |
| Step 5: open the screenshots before the findings. When visual evidence conflicts with text, multimodal judges "reward plausible narratives over perceptually correct answers" and "anchor on the response text instead of their own visual perception" | measured | ICML 2026; abstract only | Park et al., "Mitigating Perceptual Judgment Bias in Multimodal LLM-as-a-Judge", https://proceedings.mlr.press/v306/park26c.html | 08 H9 | `sources/H/perceptual-judgment-bias.md` (line 14) |
| Step 5: a critic that had seen the mechanical findings stopped looking for anything else | practice | Earlier design rounds of this skill's owner, 2026-09 to 2026-11 | [lessons.md](../lessons.md), Carried over from earlier design rounds | v4 lessons.md | `v4-snapshot/references/lessons.md` |
| Step 6: up to three raise passes, going on from the best version | practice; vendor | Three is derived; Anthropic ran 5 to 15 passes and sometimes preferred a middle one. Home: [bar.md](bar.md) | Anthropic, "Harness design for long-running apps", 2026-03-24, https://www.anthropic.com/engineering/harness-design-long-running-apps | V06 f8, ANT-HAR | `../research/2026-12-visual/06-process.md` |
| Step 7: one repair target a round. Naive refinement over 15 rounds: GPT-5.4 peaked at +2.15 judge points by round 2, then fell below its first attempt (−0.20); a local edit fixes one mismatch and breaks regions that were right ("visual repair coupling"). Selecting one prioritised repair target per round beat naive refinement in 15 of 18 final-round settings and cut collapse from 18.9% to 12.8% for frontier models | measured | UI-to-code fidelity to a target screenshot, six models, three benchmarks; preprint | RubSE, "Rubrics as Visual-Repair Context for Self-Evolving UI-to-Code Generation", 2026-08-25, https://arxiv.org/abs/2608.24138 | 08 H12 | `sources/H/rubrics-visual-repair.md` (lines 22, 46, 105, 215) |
| Step 7: a targeted edit, not a rewrite, and at most three rounds. Keeping the best implementation so far, running-best score rose 0.500 to 0.671 over four iterations; "the first three already recover 95.3% of the total improvement"; regenerating the whole page scored lower "since rewriting the whole page discards already-correct regions" | measured | IWR-Bench, interactive web pages; preprint | RILA, "Rendering-in-the-Loop: An Execution-Driven Agent for Interactive Web Development", 2026-09-02, https://arxiv.org/abs/2609.02088 | 08 H13 | `sources/H/rendering-in-loop.md` (lines 274, 279, 283) |
| Step 7: accept a round only if it improves. "Behavioral collapse in the base model after 2–3 rounds despite feedback"; Forced Optimization "accepts only strictly improving steps"; reflections capped at three rounds | measured | Training and inference of a web-coding agent; ArtifactsBench protocol | ReLook, "Vision-Grounded RL with a Multimodal LLM Critic for Agentic Web Coding", ACL 2026, https://arxiv.org/abs/2510.11498 | 08 H14 | `sources/H/relook.md` (lines 21, 103, 190) |
| Step 7: stop when nothing above P3 is left. The design-QA loop iterates while P0, P1 or P2 differences remain; P3 "does not block acceptance" | vendor | OpenAI's product-design plugin, design-qa skill, fetched 2026-12-12 | OpenAI, product-design plugin: design-qa, https://github.com/openai/plugins/tree/main/plugins/product-design/skills/design-qa | 01 openai-pd-design-qa | `sources/A/openai-pd-design-qa.md` (lines 39-41, 126-129, 176-177) |
| Step 8: the default test as a real control build for a new direction at mid or high | practice; measured | Note 02's recommendation; in one blind test of 11 skills with two model judges, "About half the skills did not clearly beat using no skill at all" (one brief, 2026-10-22). Home: [contract.md](../contract.md), The control build | Ian Adera, "Which Claude Code Design Skill to Use: I Tested 11 Blind, and Half Did Not Beat Using None", 2026-10-22, https://ianodad.medium.com/which-claude-code-design-skill-to-use-i-tested-11-blind-and-half-did-not-beat-using-none-4d9d5c3bf2d7 | 02 section 6 item 3; CMP-ade | `sources/B/cmp-adera-11-blind.md` (line 25) |
| Step 8: you are a lenient judge of your own work. Out of the box Claude as evaluator would "identify legitimate issues, then talk itself into deciding they weren't a big deal and approve the work anyway"; a standalone sceptical evaluator is "far more tractable than making a generator critical of its own work" | vendor | Anthropic's own harness, 2026-03-24 | Anthropic, "Harness design for long-running application development", https://www.anthropic.com/engineering/harness-design-long-running-apps | 08 H19 | `sources/H/anthropic-harness-design.md` (lines 28, 105) |
| Step 8: without external feedback LLMs "struggle to self-correct their responses", and performance sometimes degrades | measured | Reasoning tasks, not design; ICLR 2024; abstract | Huang et al., "Large Language Models Cannot Self-Correct Reasoning Yet", https://arxiv.org/abs/2310.01798 | 08 H16 | `sources/H/huang-cannot-self-correct.md` (line 24) |
| Step 9: a new direction writes `DESIGN.md`; otherwise a missing one is not created unasked and is named in the report | practice | The skill owner's rule from the final review, 2026-12-12; no external source | Owner rule given with the final review | none | none |
| Briefing: ask for more in the brief itself | vendor | Anthropic tested a line in the user message; that a brief works the same way is judgement | As in Opening | V06 f2, ANT-56 | `../research/2026-12-visual/06-process.md` |
| Briefing: vary the words; one fixed superlative pulls designs toward one look | vendor | "Museum quality" in Anthropic's own harness | As in step 6 | V06 f13, ANT-HAR | `../research/2026-12-visual/06-process.md` |
| Briefing: at most eight traps, each with what to do instead | practice | Judgement from rounds briefed with bans | One owner's design rounds, read 2026-12-28 | V01 f23; V06 f3 | `../research/2026-12-visual/01-kept-and-rejected-rounds.md` |

## Always true

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| No one has measured a penalty for tells: in 2026, Show HN launch pages with at least one tell had a median of 4 points and pages with none 5; rank correlation between number of tells and points ρ = −0.04 | measured | 4,725 archived Show HN pages, 2016 to 2026; nine hand-audited rules; Slop Patterns sells tell audits | Slop Patterns, "The Same Page: AI-era design tells on 4,725 launch pages", 2026-09, https://sloppatterns.com/research/the-same-page | 02 LAM-same | `sources/B/study-lamahewa-same-page.md` |
| The same: the median 2026 top Product Hunt launch without a tell had 465 upvotes, with one 456 | measured | Ten most upvoted launches per week since 2023-01, 1,248 sites; same detector and vendor | Slop Patterns, "Half the Hunt", 2026-10, https://sloppatterns.com/research/half-the-hunt | 02 LAM-ph | `sources/B/study-lamahewa-half-the-hunt.md` |
| Asking for accessibility does not produce it: writing accessibility requirements into generation prompts decreased compliance; 29.0% compliance overall across 21,880 assessments | measured | 54 designers, six AI design tools, static screens, not coding agents; read through Exa's text copy | Aljedaani, Koumu, Guriță, "Generated Inaccessible", W4A '26, 2026-06-02, https://dl.acm.org/doi/full/10.1145/3800424.3800430 | 07 P-W4A26 | `sources/G/paper-generated-inaccessible-w4a2026.md` |
| An output can score well on axe yet omit part of the expected accessible pattern, and the reverse, so the render is checked for the pattern | measured | 58 form components, five LLMs, 26,100 outputs; read through Exa's text copy | Ma, Wobbrock, Gustafson et al., "Prompt and Circumstance" (PACE), ASSETS '26, 2026-10-24, https://dl.acm.org/doi/10.1145/3797867.3828975 | 07 P-PACE | `sources/G/paper-pace-forms-assets2026.md` |
| Models find overflow and overlap near chance: ten MLLMs scored task-average F1 20.36% on text overflow and 31.21% on container overlap, "near random" | measured | 4,759 expert-annotated pages, Chinese-language UIs; CVPR 2026; abstract only | Xiang et al., "UI-Lens", CVPR 2026, https://openaccess.thecvf.com/content/CVPR2026/html/Xiang_UI-Lens_Assessing_General_MLLMs_Potential_to_Automate_UI_Display_Quality_CVPR_2026_paper.html | 08 H10 | `sources/H/ui-lens.md` |
| One signature at three strengths: hero, supporting, quiet | practice; converged | Home: [contract.md](../contract.md), The signature; rows in [contract.md](contract.md) | As there | 03 item 5 (section 6) | As there |
| Flat with nothing rich is what looks cheap; depth is an option | practice; vendor | Light studies; Vercel's guide rejects ornamental depth. Home: [light.md](light.md) | Sites read and studies built, 2026-12-28 | V03 "Contradicting evidence", VERCEL | `../research/2026-12-visual/03-light-and-surfaces.md` |
| Much of the evidence is lakes, mountains, skies and phones on a stage | practice | A limit of the study, stated as such | One owner's design rounds, read 2026-12-28 | V01 "Not a house style"; V02 test builds | `../research/2026-12-visual/01-kept-and-rejected-rounds.md` |
| An abstract 3D ornament that could sit on any site fails | practice | Judgement. Counter-example: the owner's favourite page is an abstract sculpture | One owner's design rounds, read 2026-12-28 | V01 f25 | `../research/2026-12-visual/01-kept-and-rejected-rounds.md` |

## The scripts

What each script detects, and its thresholds, is stated in the script's header comment and, for the
requirements, in [floor.md](../floor.md). `--steps` and `--storage` are described in `check.mjs --help` and
([floor.md](../floor.md), Running the checks). No row here.

## What to report

No new sourced claim. The rule to name every stand-in or generated picture is from
([imagery.md](../imagery.md), The ladder); labelled slots from ([floor.md](../floor.md), Truth); a skipped
control build from ([contract.md](../contract.md), The control build); untested mail clients from
([email.md](../email.md), Test).

## Reference files

No claims.

## Derived numbers

The three-round limit for repairs (step 7) is taken from the RILA and ReLook rows above, not computed here. The same
limit for raise passes (step 6) is carried over from it and was not tested.

## Left out

- "Building with no skill beat about half the skills tested" (the plan's wording): the source says about half the
  skills "did not clearly beat" no skill, and its two judges were models, not people. SKILL.md does not state the
  figure; contract.md states it with the source's wording.
- "In trials it found real layout bugs every time" (v4's step 7, about the solo second look): narrowed and moved
  to ([review.md](../review.md), The solo second look).
- No example screenshots while directions are generated (03 f11): its home is direction.md.
- Any study of the three settings as such: none was found. The settings are a synthesis of the 03 f26 and the
  02 CMP-sp and CMP-tre rows above.
- `--slow` (a throttled run in `check.mjs`): not built, because no saved source gives the throttling values.

## Carried from v4

| Claim | Source | Saved copy |
| --- | --- | --- |
| Whose decision wins, items 1 and 3: the person's words first, then the existing design, then this skill; redirecting a clear brief is a failure | v4 `SKILL.md` | `v4-snapshot/SKILL.md` |
| A direction chosen in a moodboard round is an existing design, recorded in `extraction.md`; inside another design skill's round, keep the assigned direction | v4 `SKILL.md` and CHANGELOG version 1 | `v4-snapshot/SKILL.md`, `v4-snapshot/CHANGELOG.md` |
| Loop steps 4 and 8: build from tokens, real content, every state; keep `DESIGN.md` true and record corrections as rules | v4 `SKILL.md` | `v4-snapshot/SKILL.md` |
| Before removing a repeated label, badge or hint, check what it communicates; edit translated copy in its catalog | v4 `SKILL.md`, step 6, and its preservation tests | `v4-snapshot/SKILL.md` |
| The client's feeling words are the test: both losses in the version 3 trial (two wins, one tie, two losses) were misread feeling words | v4 lessons.md, First trials | `v4-snapshot/references/lessons.md` |
| Specific is not plain: four of five heroes built with the first version became one flat colour field, a heavy grotesque, hairline rules and boxes | v4 lessons.md, First trials | `v4-snapshot/references/lessons.md` |
| A reference, not adjectives; specific beats tasteful; words are design material | v4 `SKILL.md`, Always true; v4 research 2026-11 | `v4-snapshot/SKILL.md` |
| A tell is a reason to look, not a ban: a list of banned fonts and colours produced the next most common ones | v4 lessons.md, earlier design rounds | `v4-snapshot/references/lessons.md` |

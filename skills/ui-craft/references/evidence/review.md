# Evidence for review.md

One row per sourced claim in [../review.md](../review.md), in the order the claims appear. "Saved copy" is a path
relative to the research archive, which is not part of this repository. Rules carried from the skill's previous
version without a new source are listed under "Carried from v4" at the end. "v4 lessons.md" is the archived
lessons file of version 4, not today's [../lessons.md](../lessons.md), which holds the same trials in shorter form.
Rows keyed V01 to V07 point to notes in `references/research/2026-12-visual/`.

## Evidence first

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| About a quarter (~25%) of the design rationales generative UI tools stated were not implemented in their output | measured | 5 tools, 24 tasks, 120 interfaces; abstract page only | Imteyaz et al., "Design Theater: gap between design reasoning and implementation in generative UI tools", AIES 2026 (2026-10-11), https://doi.org/10.1609/aies.v9i2.43227 | v4 research 04 S36 | checked in the v4 round (no saved copy in this archive) |
| Claude Opus 4.7, Opus 4.8, Fable 5 and Mythos 5 take at most 2576 pixels on the long edge (4784 tokens); other models 1568 pixels; larger images are resized, which "might for example make text less legible" | vendor | Anthropic's vision docs as of 2026-06-10, read through a mirror; "later models also support it" | Claude vision docs, mirror of the 2026-06-10 version, http://www.chenboyuan.com/claude-code-doc-monitor/2026/06/10/anthropic-api/build-with-claude/vision.html | 08 H30 | `sources/H/claude-vision-docs-diff.md` (lines 58-63, 91, 115) |
| A 1440 × 6000 capture arrives about 618 pixels wide on the newer models | derived | See "Derived numbers" | — | 08 section 2.3 | — |
| Full pages rendered 1440 wide are cut into 1800-pixel slices with 180 pixels of overlap, plus a bottom-aligned final slice | measured method | AUV-Bench's input protocol for its judging tasks | AUV-Bench: Aesthetic Understanding and Generation Evaluation for User Interfaces, 2026-09-28, https://arxiv.org/abs/2609.34854 | 08 H2 | `sources/H/auv-bench.md` (line 1092) |
| Strip of up to 1500 pixels at 390 wide | derived | See "Derived numbers" | — | 08 section 3, M1 | — |

## What eyes are for, and what they are not

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| On 660 controlled-degradation pairs, the best model (Claude Opus 5) detected the degraded page with 91.10% balanced accuracy; best exact diagnosis-chain success (principle and location) 24.7% | measured | 1,395 executable web interfaces, 12 models, designed with professional UI designers; preprint | AUV-Bench, 2026-09-28, https://arxiv.org/abs/2609.34854 | 08 H2 | `sources/H/auv-bench.md` (lines 36, 263, 350) |
| Ten MLLMs: task-average F1 20.36% on text overflow and 31.21% on container overlap, "near random" | measured | 4,759 expert-annotated Chinese-language UI pages; CVPR 2026; abstract only | Xiang et al., "UI-Lens: Assessing General MLLMs' Potential to Automate UI Display Quality Assurance", CVPR 2026, https://openaccess.thecvf.com/content/CVPR2026/html/Xiang_UI-Lens_Assessing_General_MLLMs_Potential_to_Automate_UI_Display_Quality_CVPR_2026_paper.html | 08 H10 | `sources/H/ui-lens.md` |
| GPT-5.4's raw 1-to-5 scores ran a macro-average +0.808 above professional designers' mean opinion scores, positive on all eight dimensions | measured | GPT-5.4 as judge, five-fold cross-validation against designer scores; preprint | AUV-Bench, 2026-09-28, https://arxiv.org/abs/2609.34854 | 08 H2 | `sources/H/auv-bench.md` (lines 1100-1118) |

## What to look at, in order

The ten-item order is carried from v4. The text-masked copy in item 3 rests on the density rows under "Choosing
between versions".

## Findings

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| After the first few turns, vague "improve it" feedback often plateaus or reverses correctness, while targeted prompts reliably shift the intended quality axis | measured | Controlled 12-turn conversations on ideation, code and maths; not design; abstract | "Another turn, better output? A turn-wise analysis of iterative LLM prompting", 2025-09, EMNLP 2026, https://arxiv.org/abs/2509.06770 | 03 f55, llm-iterative-turns | `sources/C/llm-iterative-turns.md` (line 9) |
| The design-QA loop iterates while P0, P1 or P2 differences remain; P3 is "minor refinement" that "does not block acceptance" and may remain as follow-up polish | vendor | OpenAI's product-design plugin, design-qa skill, fetched 2026-12-12 | OpenAI, product-design plugin: design-qa, https://github.com/openai/plugins/tree/main/plugins/product-design/skills/design-qa | 01 openai-pd-design-qa | `sources/A/openai-pd-design-qa.md` (lines 39-41, 126-129, 176-177) |
| Name the weakest row of the bar and what would lift it; located lifts and a do-not-touch list | practice | One pass in one owner's rounds. The same pass made one object a third smaller | One owner's design rounds, read 2026-12-28 | V01 f24 | `../research/2026-12-visual/01-kept-and-rejected-rounds.md` |
| If the idea is weak, start again from a new carrier | practice | Judgement | The rounds and vendor guidance, 2026-12-28 | V06 f7 | `../research/2026-12-visual/06-process.md` |

## Briefing an independent reviewer

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Eight frontier models on one open-ended, rule-bound task: "the second attempt frequently repeats the same violation of constraint" | measured | Preprint; one task (writing scientific test items), not design | "Illusions of reflection: open-ended task reveals systematic failures in LLM reflective reasoning", 2025-10-21, https://arxiv.org/abs/2510.18254 | 03 f56, llm-reflection-illusions | `sources/C/llm-reflection-illusions.md` (line 9) |
| Without external feedback LLMs "struggle to self-correct their responses", and performance sometimes degrades; intrinsic self-correction fails without oracle labels | measured | Reasoning tasks; ICLR 2024 and ACL 2025; abstracts | Huang et al., "Large Language Models Cannot Self-Correct Reasoning Yet", https://arxiv.org/abs/2310.01798 ; "Understanding the Dark Side of LLMs' Intrinsic Self-Correction", https://aclanthology.org/2025.acl-long.1314/ | 08 H16, H17 | `sources/H/huang-cannot-self-correct.md` (line 24); `sources/H/dark-side-self-correction.md` (line 82) |
| "Tuning a standalone evaluator to be skeptical turns out to be far more tractable than making a generator critical of its own work" | vendor | Anthropic's own harness, 2026-03-24; the sentence names Anthropic | Anthropic, "Harness design for long-running application development", https://www.anthropic.com/engineering/harness-design-long-running-apps | 08 H19 | `sources/H/anthropic-harness-design.md` (line 28) |
| Grounds the screenshots-only look review: when visual evidence conflicts with text, MLLM judges "reward plausible narratives over perceptually correct answers" and anchor on the text rather than their own perception | measured | ICML 2026; abstract only | Park et al., "Mitigating Perceptual Judgment Bias in Multimodal LLM-as-a-Judge", https://proceedings.mlr.press/v306/park26c.html | 08 H9 | `sources/H/perceptual-judgment-bias.md` |
| Code helps when the question is whether the page works: code is the most critical modality for web-development judges, and withholding it lowered agreement with expert labels more than withholding the screenshot. Not cited for withholding code from a look review | measured | WebDevJudge, ICLR 2026; web-development quality, older models (GPT-4.1 best) | "WebDevJudge: Evaluating (M)LLMs as Critiques for Web Development Quality", https://arxiv.org/abs/2510.18560 | 08 H7 | `sources/H/webdevjudge.md` (line 204) |
| A coverage gate rejects a judge's attempt to finish until it has exercised the salient controls, returning the unmet conditions | practice | UXBench's exploration protocol, a benchmark's stated method with no measurement of the gate's own effect; preprint, 2026-06-15 | "UXBench: Measuring the Actionability of LLM-Generated UX Critiques", https://arxiv.org/abs/2606.16262 | 08 H11 | `sources/H/uxbench-actionability.md` (lines 175-207) |
| A critic that had seen the mechanical findings stopped looking for anything else | practice | The skill's own trials, 2026-11 | Kept in short form in [../lessons.md](../lessons.md) | v4 lessons.md | `v4-snapshot/references/lessons.md` |
| Each criterion has written anchors; each score carries a 30–120 character evidence string naming screen, region, observable condition and consequence; "Decorative quantity carries no credit by itself" | measured method | FigmaEval rubric; the original prompt asks for 30–120 Chinese characters | FigmaEval: A Benchmark for Evaluating AI Agents in Professional UI Design, 2026-11-25, https://arxiv.org/abs/2611.32321 | 08 H1 | `sources/H/figmaeval.md` (lines 442, 686, 729) |
| Rubric-based preferences agreed with blinded professional designers' pairwise picks 76.58% of the time with the full 22-criterion rubric, 65.6% with holistic scoring (71.2% with six named dimensions) | measured | 11 agent models, 84 tasks, 783 screens of multi-screen product UI in Figma; three VLM judges; preprint | FigmaEval, 2026-11-25, https://arxiv.org/abs/2611.32321 | 08 H1 | `sources/H/figmaeval.md` (lines 195, 333-337) |
| Out of the box Claude as evaluator would "identify legitimate issues, then talk itself into deciding they weren't a big deal and approve the work anyway" | vendor | Anthropic's own harness, 2026-03-24; the sentence names Anthropic | Anthropic, "Harness design for long-running application development" | 08 H19 | `sources/H/anthropic-harness-design.md` (line 105) |
| LLMs distinguish their own outputs from others' with non-trivial accuracy; self-recognition correlates linearly with self-preference | measured | Text tasks, GPT-4 and Llama 2; NeurIPS 2024; abstract | Panickssery et al., "LLM Evaluators Recognize and Favor Their Own Generations", https://arxiv.org/abs/2404.13076 | 08 H18 | `sources/H/panickssery-self-preference.md` |
| The Claude judge gave pages from Anthropic models about 10 points more of the wins than the other two judges did (95% interval 7 to 13); the GPT-6.1 and Gemini judges showed no clear lean | measured | Rams Index's own check of its judges (marked measured, like Design Arena's analyses of its own votes: a benchmark's measurement of its own data with an interval, not a claim about a product it sells), method page read 2026-12-12 | Rams Index method, https://www.rams.ai/index/method | 08 H23 | `sources/H/rams-method.md` (lines 68, 175, 199) |
| Five questions for an expressive page: concept in one sentence; ownership ("a stock hero" rather than a maker's signature); motion with meaning, not "random effects"; lineage ("the same horizontal-scroll gallery everyone shipped"); finish weighted most, "Design + Usability is 70% of your score" | practice | One Awwwards juror's guide, 2026-06-27, and the FWA's first-pass critic | Hon Tran, "How to win Awwwards Site of the Day", https://www.hontran.dev/blog/how-to-win-an-awwwards-site-of-the-day ; FWAi 1.3, https://thefwa.com/fwai | 03 M10; awwwards-juror-sotd, fwai | `sources/C/awwwards-juror-sotd.md` (lines 26, 32, 44, 107); `sources/C/fwai.md` (lines 28, 52) |
| A fresh copy of Claude, asked cold "is this a good website for a photography studio?", answered "Not yet. It is a well-made business site and a weak portfolio", which led to the fix | practice | One studio's rebrand, 2026-11-11 | "How Detroit Photography rebranded with Claude Code and GPT Image", https://detroitphotography.com/blog/2026/11/11/how-detroit-photography-rebranded-with-claude-code-and-gpt-image | 02 DET (M6) | `sources/B/case-detroit-photo.md` (line 59) |
| Finish in a working product is mostly invisible: of a product refresh, a coworker said "I can't tell what's different, but boy it feels good" | practice | One product team's account of its own refresh, 2026-10, via a summary of the designers' thread | Product "new look" thread and help article, https://support.claude.com/en/articles/18694317 | 04 D-76 | `sources/D/anthropic-aiprimer-design-system.md` (line 23); `sources/D/anthropic-help-new-look.md` |
| The reviewer is an art director first and gets pictures of the level | practice | Anthropic weighted design quality and originality above craft in its own harness; the rest is judgement | Anthropic, "Harness design for long-running apps", 2026-03-24, https://www.anthropic.com/engineering/harness-design-long-running-apps | V06 f9, ANT-HAR | `../research/2026-12-visual/06-process.md` |

## The solo second look

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| The defects the second look found in trials (a wrapping column, controls overflowing a card) are what overlap and width-sweep checks catch, so the look should spend its time on the job, the feeling words and the first read | practice | Reasoning from the skill's trials and the check list in the research note; the script's coverage is the plan's, not a measurement | Research note "Judging design quality", section 6 item 15 | 08 section 6 item 15 | `08-judging-design.md` |

## Choosing between versions

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Single question "which a senior product designer would ship" (Rams); "Which project would you be more likely to deliver to a client?" (UI-Bench) | vendor | Two benchmarks' own protocols | Rams Index method, https://www.rams.ai/index/method ; UI-Bench, https://arxiv.org/abs/2508.20410 | 08 H23, H25 | `sources/H/rams-method.md` (line 44); `sources/H/ui-bench.md` (line 73) |
| The pairwise paradigm gave an average improvement of over 8.0% in agreement rate compared with single-answer grading | measured | WebDevJudge, ICLR 2026; web-development quality against expert labels | WebDevJudge, https://arxiv.org/abs/2510.18560 | 08 H7 (the plan cited H25 and H23 for this figure; it is H7's) | `sources/H/webdevjudge.md` (line 184) |
| "The best designs are museum quality" in the criteria pushed the generated designs toward "a particular visual convergence" | vendor | Anthropic's own harness, 2026-03-24; a generator's criteria, not a judge's question. "Premium" and "award-winning" are carried from v4 as examples of the same kind of wording | Anthropic, "Harness design for long-running application development" | 08 H19; v4 research 02 | `sources/H/anthropic-harness-design.md` (line 51) |
| Short A/B prompts: 70–100% second-position selection across four judge models (72 of 80 comparisons) | measured | Text judges (GPT-4.1, GPT-4o-mini, DeepSeek-V4-Flash, Qwen3.5); workshop paper, 2026 | "From Position Bias to Position-Stable Agreement", https://aclanthology.org/2026.groundlm-1.61/ | 08 H8 | `sources/H/position-stable-agreement.md` (lines 32, 214) |
| Judges from different labs share the density lean: all five judges picked the wordier page 64% to 73% of the time | measured | Design Arena's analysis of its own vote data, 2026-11-01 | "How a Busy Screen Wins Over AI Judges", https://www.designarena.ai/blog/how-a-busy-screen-wins-over-ai-judges | 08 H24 | `sources/H/designarena-busy-screen.md` (line 62) |
| With ≥2.5× more first-screen text, judges picked the wordier page 83% of the time, the requesters 63%; with nearly all text hidden the judges fell to 55–57%, people 54% | measured | Five frontier judges, 1,759 pairs from 688 requests; the hidden-text test ran on 400 of those pairs; the arena's own analysis, 2026-11-01 | "How a Busy Screen Wins Over AI Judges" | 08 H24 | `sources/H/designarena-busy-screen.md` (lines 10, 12-13, 56-74) |
| Models chose numbered steps 100% and an FAQ block 95% of the time; rank correlation 0.63 between how often a habit appears in generated pages and how often models prefer it | measured | One author's study: eleven models, 660 judgments, one plain landing page with one habit added at a time, 2026-10-21 | "Asking AI models to design the same page", https://mustafab.com/lab/ten-models-one-landing-page | 02 BAG-10 | `sources/B/study-bagdatli-ten-models.md` (lines 129, 135-137, 168-169, 183) |
| 20 professional designers, 12,000 pairs of generated mobile UIs: mean pairwise agreement 0.624 on the binary pick, Cohen's kappa and Krippendorff's alpha 0.248 | measured | Preprint, 2025-11-25 | Peng, Bigham, Wu, "DesignPref: Capturing Personal Preferences in Visual Design Generation", https://arxiv.org/abs/2511.20513 | 08 H3 | `sources/H/designpref.md` (lines 18, 62) |

## Derived numbers

| Number | How it was derived |
| --- | --- |
| About 618 pixels wide | A 1440 × 6000 capture scaled so its long edge is 2576: 1440 × 2576 / 6000 = 618.2. Its token cost, 23 × 92 = 2,116, is under 4,784, so the edge limit is the one that binds |
| Strips of 1800 pixels with 180 overlap at 1440 wide | AUV-Bench's slicing at the same width. On Claude Opus 4.7 and later a 1440 × 1800 strip fits both limits (long edge 1800 of 2576; 52 × 65 = 3,380 visual tokens of 4,784), so it is not downscaled. On models with the 1568 limits the token limit binds first: the docs' own resize rule gives 980 × 1225, 68% of full size, against 26% (376 × 1568) for the whole 6000-pixel page |
| Up to about 1500 pixels at 390 wide | Keeps the long edge under 1568 and the cost at 14 × 54 = 756 visual tokens, inside both limits of every Claude model in the 2026-06 docs, so a phone strip is not downscaled at all (screenshots are taken at device scale factor 1) |

## Left out

- AUV-Bench's per-dimension figures (copy quality judged worse than layout, Spearman 0.339–0.449 against
  0.615–0.656): not a rule in this file's plan; the review order already leaves words to a person or a text check.
- Image-order flips of 13.4% in the best of 18 models (08 H47): abstract only, and the both-orders rule already
  covers it.
- Isotonic calibration of judge scores against designer ratings (08 H2): belongs to validating a judge in a trial,
  not to a single review.
- Fix-loop round counts (08 H12, H13, H14): their home is SKILL.md, The loop, step 7.
- Blind peer review for parallel directions (03 f54): the rule's home is direction.md, How many directions, and
  its row is in evidence/direction.md; review.md points there.

## Carried from v4

| Rule | v4 source |
| --- | --- |
| Review the look from the render, not the code or the builder's description; about a quarter of stated intentions unimplemented | v4 research 04 S36 (row above) |
| Operate every control and state; stills hide scroll bars and motion | v4 lessons.md (scroll-bar and motion glitches hidden by headless stills); v4 research 04 S23 |
| The ten-item order of looking | v4 review.md |
| Findings as where, evidence, consequence, fix as an edit, priority; no scores to a builder | v4 research 04 S25 (designer edits beat ratings as feedback) |
| A tell is a finding only when unearned | v4 tells.md and lessons.md (a ban list produced the next most common choices) |
| Hand the review to a fresh agent; the critic forms a view from screenshots before reading the check output | v4 lessons.md |
| The solo second look and the defects it found (wrapping column, overflowing controls, a pictogram read as a close button) | v4 lessons.md, first trials (2026-11-25) |
| Criteria wording steers the result ("museum quality") | v4 research 02 (Anthropic harness) |
| Between directions, the person chooses; show versions at the same size with the same content | v4 review.md; supported by 08 H3 |

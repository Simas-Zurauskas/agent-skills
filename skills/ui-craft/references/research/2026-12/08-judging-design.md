# 08 — Judging design quality: model judges, people, automated checks and fix loops

Agent H. Scope: how an agent can check its own visual work reliably, and how a version of ui-craft can be
evaluated so that the result means something. Builds on `references/research/2026-11/04-evidence-eval.md` (judge table,
busy-screen bias, Rams, WebDevJudge, Design Arena) and `02-model-labs.md` (Anthropic harness criteria). Those
numbers are not repeated unless a newer source changes or sharpens them.

**Bottom line.** Six findings change how the skill should judge work:

1. Trained designers agree with each other on about 62% of binary picks between two UI designs (Krippendorff's
   alpha 0.25) [H3]. A model judge at 60–77% pairwise agreement with designers is near the human ceiling for
   preference. It is still far below that ceiling for locating a specific defect: best exact diagnosis was 24.7%
   [H2], and text overflow or container overlap was near random [H10].
2. Naive render-look-fix loops get worse after a few rounds with 2026 frontier models. GPT-5.4 peaked at round 2,
   then fell below its first attempt [H12]. What works: one repair target per round, keep the best version so far,
   accept only revisions that score higher, and stop at about three rounds [H12, H13, H14].
3. A holistic score agrees poorly with designers. A rubric of observable criteria with scoring anchors and a short
   evidence line per criterion agreed with blind designer picks 76.58% of the time, against 65.6% for holistic
   scoring on the same designs [H1]. This qualifies v4's blanket "absolute scores agree poorly".
4. Order is not neutral. Short A/B prompts made judges pick the second option 70–100% of the time [H8]. The best
   multimodal model still flips its answer on 13.4% of reorderings [H47]. Order-swapped, count-only-if-consistent
   picks (already in v4) are mandatory, and the abstain rate must be reported.
5. Multimodal judges anchor on text they are given rather than on what they see [H9]. A reviewer that reads the
   builder's description, or the code, grades the description [H7, H9]. Visual judging should start from
   screenshots alone.
6. The v3 trial result (two wins, one tie, two losses in five blind pairs, one reviewer) cannot tell a better skill
   from a coin flip: with no effect at all, three or more wins in five happens half the time (derived). Detecting a
   70/30 preference with 80% power needs about 37 independent non-tied comparisons; a 60/40 preference needs about
   158 (derived, exact binomial, one-sided alpha 0.05).

---

## 1. Sources read

All saved in `sources/H/` under the file name in the key column. "Abstract" means only the abstract or summary
page was available; everything else was read in the parts quoted.

| Key | Title | URL | Date | Kind |
|---|---|---|---|---|
| H1 `figmaeval` | FigmaEval: A Benchmark for Evaluating AI Agents in Professional UI Design (SenseTime et al.) | https://arxiv.org/abs/2611.32321 | 2026-11-25 | preprint, measured |
| H2 `auv-bench` | AUV-Bench: Aesthetic Understanding and Generation Evaluation for User Interfaces | https://arxiv.org/abs/2609.34854 | 2026-09-28 | preprint, measured |
| H3 `designpref` | DesignPref: Capturing Personal Preferences in Visual Design Generation (Peng, Bigham, Wu) | https://arxiv.org/abs/2511.20513 | 2025-11-25 | preprint, measured |
| H4 `taste-dataset` | TASTE: A Designer-Annotated Multi-Dimensional Preference Dataset for AI-Generated Graphic Design | https://arxiv.org/abs/2605.20731 | 2026-05-20 | preprint, measured |
| H5 `mllm-expert-ratings-uicrit` | Can Multimodal LLMs Model Expert Ratings in Mobile UI Usability Evaluation? (Khalil et al.) | https://link.springer.com/chapter/10.1007/978-3-032-30549-7_12 | 2026-07-05 | peer-reviewed chapter, abstract |
| H6 `mllm-ui-judge` | MLLM as a UI Judge (Luera et al., Adobe Research) | https://arxiv.org/abs/2510.08783 | 2025-10-09 | preprint, measured |
| H7 `webdevjudge` | WebDevJudge: Evaluating (M)LLMs as Critiques for Web Development Quality | https://arxiv.org/abs/2510.18560 | ICLR 2026 | peer-reviewed, measured |
| H8 `position-stable-agreement` | From Position Bias to Position-Stable Agreement | https://aclanthology.org/2026.groundlm-1.61/ | 2026 | workshop paper, measured |
| H9 `perceptual-judgment-bias` | Mitigating Perceptual Judgment Bias in Multimodal LLM-as-a-Judge (Park et al.) | https://proceedings.mlr.press/v306/park26c.html | ICML 2026 | peer-reviewed, abstract |
| H10 `ui-lens` | UI-Lens: Assessing General MLLMs' Potential to Automate UI Display Quality Assurance | https://openaccess.thecvf.com/content/CVPR2026/html/Xiang_UI-Lens_Assessing_General_MLLMs_Potential_to_Automate_UI_Display_Quality_CVPR_2026_paper.html | CVPR 2026 | peer-reviewed, abstract |
| H11 `uxbench-actionability` | UXBench: Measuring the Actionability of LLM-Generated UX Critiques | https://arxiv.org/abs/2606.16262 | 2026-06-15 | preprint, measured |
| H12 `rubrics-visual-repair` | Rubrics as Visual-Repair Context for Self-Evolving UI-to-Code Generation (RubSE; UMD and Microsoft) | https://arxiv.org/abs/2608.24138 | 2026-08-25 | preprint, measured |
| H13 `rendering-in-loop` | Rendering-in-the-Loop: An Execution-Driven Agent for Interactive Web Development (RILA; Baidu) | https://arxiv.org/abs/2609.02088 | 2026-09-02 | preprint, measured |
| H14 `relook` | ReLook: Vision-Grounded RL with a Multimodal LLM Critic for Agentic Web Coding (Tencent) | https://arxiv.org/abs/2510.11498 | ACL 2026 | peer-reviewed, measured |
| H15 `frontalk` | FronTalk: Front-End Development as Conversational Code Generation with Multi-Modal Feedback | https://arxiv.org/abs/2601.04203 | v3 2026-08 | preprint, measured |
| H16 `huang-cannot-self-correct` | Large Language Models Cannot Self-Correct Reasoning Yet (Huang et al., Google DeepMind) | https://arxiv.org/abs/2310.01798 | ICLR 2024 | peer-reviewed, abstract |
| H17 `dark-side-self-correction` | Understanding the Dark Side of LLMs' Intrinsic Self-Correction | https://aclanthology.org/2025.acl-long.1314/ | ACL 2025 | peer-reviewed, abstract |
| H18 `panickssery-self-preference` | LLM Evaluators Recognize and Favor Their Own Generations | https://arxiv.org/abs/2404.13076 | NeurIPS 2024 | peer-reviewed, abstract |
| H19 `anthropic-harness-design` | Harness design for long-running application development (Anthropic) | https://www.anthropic.com/engineering/harness-design-long-running-apps | 2026-03-24 | vendor |
| H20 `openai-gpt5-developers` | Introducing GPT-5 for developers (OpenAI) | https://openai.com/index/introducing-gpt-5-for-developers/ | 2025-08 | vendor |
| H21 `openai-gpt54` | Introducing GPT-5.4 (OpenAI) | https://openai.com/index/introducing-gpt-5-4/ | 2026-03 | vendor |
| H22 `deepmind-visual-work-bench` | Report on Google DeepMind and Artificial Analysis's Multimodal Knowledge Agent benchmark (MKA) | https://superpowerdaily.com/posts/google-deepmind-introduces-a-200-task-benchmark-for-ai-agents-doing-visual-work | 2026-11-10 | news summary of vendor post |
| H23 `rams-method` | Rams Index method (re-read; updated since 2026-11-25) | https://www.rams.ai/index/method | read 2026-12-12 | vendor |
| H24 `designarena-busy-screen` | How a Busy Screen Wins Over AI Judges (Design Arena) | https://www.designarena.ai/blog/how-a-busy-screen-wins-over-ai-judges | 2026-11-01 | vendor analysis |
| H25 `ui-bench` | UI-Bench: Evaluating Design Capabilities of AI Text-to-App Tools | https://arxiv.org/abs/2508.20410 | 2025-09 | preprint, measured |
| H26 `how-many-judgments` | How Many Human Judgments Are Enough? Feasibility Limits of Human Preference Evaluation | https://arxiv.org/abs/2601.09084 | 2026-01-14 | preprint, measured |
| H27 `comparative-judgement-meta` | Comparative judgement as a research tool: a meta-analysis of application and reliability (Kinnear, Jones, Davies) | https://pmc.ncbi.nlm.nih.gov/articles/PMC12246014/ | 2025-07-10 | peer-reviewed meta-analysis |
| H28 `lmsys-style-control` | Does style matter? Disentangling style and substance in Chatbot Arena | https://www.lmsys.org/blog/2024-08-28-style-control/ | 2024-08-29 | vendor method |
| H29 `arena-rank` | Arena-Rank: open-sourcing the leaderboard methodology | https://arena.ai/blog/arena-rank | 2025-12-18 | vendor method |
| H30 `claude-vision-docs-diff` | Claude vision docs (mirror of the 2026-06-10 version) | http://www.chenboyuan.com/claude-code-doc-monitor/2026/06/10/anthropic-api/build-with-claude/vision.html | 2026-06-10 | vendor docs via mirror |
| H31 `deque-57-percent` | Automated testing identifies 57 percent of digital accessibility issues (Deque) | https://www.deque.com/blog/automated-testing-study-identifies-57-percent-of-digital-accessibility-issues | 2021-03-10 | vendor study |
| H32 `scanners-miss` | What automated accessibility scanners actually miss (Quietramp) | https://quietramp.com/notes/what-automated-scanners-miss-manual-testing.html | 2026 | practitioner, quotes vendor docs |
| H33 `argos-ai-visual-testing` | AI visual testing in 2026: what the AI actually does (Argos) | https://argos-ci.com/blog/ai-visual-testing | 2026-08-20 | vendor |
| H34 `starchy-layout` | starchy: find the layout bugs between your breakpoints | https://starchy.dev/ | 2026 | open-source tool page |
| H35 `playwright-snapshots` | Playwright visual comparisons docs | https://playwright.dev/docs/test-snapshots | current | vendor docs |
| H36 `web-dev-cls` | Cumulative Layout Shift (web.dev) | https://web.dev/articles/cls | current | vendor docs |
| H37 `better-design-ai-review` | AI Design Review: 6 tools that critique your UI (Better Design) | https://better-design.com/blog/ai-design-review | 2026-11-29 | vendor survey |
| H38 `ctaloi-frontend-eval` | claude-frontend-evaluation plugin | https://github.com/ctaloi/claude-frontend-evaluation | 2026 | community tool |
| H39 `gitlab-mr-reviews` | GitLab handbook: Product Design merge request reviews | https://handbook.gitlab.com/handbook/upstream-studios/product-design/workflow/mr-reviews/ | 2026-12-03 | vendor practice |
| H40 `figma-critiques` | How we do design critiques at Figma | https://www.figma.com/blog/design-critiques-at-figma/ | 2019-09-04 | vendor practice |
| H41 `nngroup-critiques` | Design critiques (NN/g) | https://www.nngroup.com/articles/design-critiques/ | 2016-10-23 | institutional practice |
| H42 `visual-eval-slr` | Visual Evaluation and Refinement of Web Interfaces in LLM-Assisted Development: A Systematic Literature Review | https://doi.org/10.5281/zenodo.24625844 | 2026-11-28 | review, abstract |
| H43 `webrise` | WebRISE: Requirement-Induced State Evaluation for MLLM-Generated Web Artifacts | https://arxiv.org/abs/2606.03220 | 2026-06-02 | preprint, abstract |
| H44 `skill-creator-eval-method` | Anthropic skill-creator: old-vs-new runs and blind comparator (installed copy) | https://github.com/anthropics/skills/tree/main/skills/skill-creator | read 2026-12-12 | vendor method |
| H45 `uxcua` | Training Computer Use Agents to Assess the Usability of GUIs | https://arxiv.org/abs/2604.26020 | v2 2026-11-10 | preprint, abstract |
| H46 `designarena-blog-index` | Design Arena blog index (checked for posts after 2026-11-25) | https://www.designarena.ai/blog | read 2026-12-12 | index |
| H47 `order-sensitivity-mllm` | Same Evidence, Different Answer: Auditing Order Sensitivity in MLLMs | https://arxiv.org/abs/2606.26079 | 2026-06-24 | preprint, abstract |

Earlier sources this note relies on without re-reading are cited by their key in `04-evidence-eval.md`
(for example S13 Design Arena, S26 Rams, S22 WebDevJudge, S29 critic-in-the-loop, S36 Design Theater).

---

## 2. Findings by subtopic

### 2.1 How well model judges agree with designers (2025-11 to 2026-12)

- **The human ceiling is low for preference.** 20 professional designers judged 12,000 pairs of generated mobile
  UIs. Mean pairwise agreement on the binary pick was 0.624, Cohen's kappa and Krippendorff's alpha both 0.248.
  With a four-level strength label, agreement fell to 0.386 (alpha 0.104). [measured; H3; mobile UI pairs]
- **Agreement depends on the screen type.** Form screens had the highest designer consensus (72.11% mean pairwise
  agreement); terms pages, camera, media player and login screens sat at 54–57%. Divergent picks traced to
  dark-versus-bright contrast, dense-versus-simple layouts and how strongly hierarchy is marked. [measured; H3]
- **A small amount of one person's preference data beat 20 times more pooled data** for predicting that person's
  picks. [measured; H3] Read as: "good design" has a shared core plus a large personal part. The personal part
  belongs to the owner, not to a judge.
- **Graphic-design preference sits in the "taste" regime.** Ten designers ranking text-to-image design outputs
  agreed about as much as raters do on food and films (per-prompt Kendall tau +0.067 for colour harmony to +0.200
  for spatial accuracy and typography), well below photo-quality judgments (+0.267). No off-the-shelf judge among
  six open-weight VLMs and three image-preference scorers exceeded 0.55 macro agreement with the five-designer
  majority under a position-bias-corrected protocol. [measured; H4; open-weight models only]
- **Rubric granularity raises agreement.** FigmaEval tested 11 agent models on 84 tasks (783 screens) in Figma.
  Three VLM judges (Claude Opus 5.5, GPT-6.1 Sol, DeepSeek V4.1 Flash) scored each design in three passes. Their
  scores agreed with blinded professional designers' pairwise picks 65.6% of the time with holistic scoring, 71.2%
  with six named dimensions, and 76.58% with the full 22-criterion rubric (Kendall tau-b 0.600, 0.733 and 0.764 at
  model level).
  [measured; H1; ranking by rubric-score difference, not originality]
- **The FigmaEval rubric is a usable template.** 22 criteria, 53 points, in six dimensions: user experience,
  information organisation, layout quality, consistency, visual presentation, deliverable quality. Each criterion
  has 0–2 or 0–3 anchors written as observable conditions ("Whitespace suits the amount of content and the screen
  structure, with no large purposeless gaps"). The overall-polish criterion states: "Decorative quantity carries no
  credit by itself, and local defects should not be accumulated again here." A pass/fail gate (G0) runs before
  scoring: blank, broken, overlapping or clipped designs are not scored at all. Each score needs a 30–120
  character evidence string naming the screen, region, observable condition and its consequence. [measured method;
  H1]
- **Holistic aesthetic scoring is moderate; locating the problem is weak.** AUV-Bench (1,395 executable web
  interfaces, 12 models, designed with professional UI designers): frontier models reach Spearman 0.50–0.57
  against designer mean scores. On 660 controlled degradations, the best model (Claude Opus 5) detected the
  degraded page with 91.1% balanced accuracy but named the violated principle and located it correctly only 24.7% of the
  time; GPT-5.6 Sol 19.4%, Kimi-K3 15.2%. [measured; H2]
- **Judges read layout better than words.** AUV-Bench per-dimension Spearman with designers: layout 0.615–0.656
  for the strongest models, copy quality 0.339–0.449. [measured; H2] The skill's "Words" step needs a human or a
  text-specific check, not a screenshot judge.
- **Agreement varies by industry.** AUV-Bench scoring Spearman ranged from 0.293 on e-commerce to 0.673 on social
  and entertainment interfaces. [measured; H2]
- **Raw judges are lenient.** GPT-5.4 scoring on a 1–5 scale ran +0.808 above designer means on average; isotonic
  calibration per dimension cut mean absolute error from 0.950 to 0.607. [measured; H2] Anthropic reports the same
  direction qualitatively: "the evaluator is still an LLM that is inclined to be generous towards LLM-generated
  outputs." [vendor; H19]
- **Judgement and repair are not the same skill.** On matched cases, correct diagnosis and successful repair did not
  reliably coincide (judgment–action association phi 0.07–0.44 across frontier models). [measured; H2] A judge that
  names a problem may not be the right agent to fix it, and vice versa.
- **Visual dimensions agree; usability dimensions are over-rated.** On 1,000 UICrit mobile screens, GPT-5, Claude 4
  Sonnet and Qwen-3 VL reached Brennan–Prediger kappa ≥ 0.81 with expert ratings on aesthetics and design quality
  zero-shot, but over-rated usability, learnability and efficiency by a median of +1 to +3 points (p < 0.001).
  Few-shot examples lowered agreement by 0.01–0.27 kappa. Gemini 2.5 Pro was weakest (kappa < 0.42 on functional
  dimensions). [measured; H5; abstract only; Brennan–Prediger kappa is generous when ratings cluster, so treat the
  0.81 with care]
- **Pairwise accuracy rises with the size of the real difference.** With 500 crowd participants on 30 UIs, judges
  (Claude 3.5 Sonnet, GPT-4o, Llama 3.2) matched human pairwise picks well only when human scores differed
  substantially. [measured; H6; older models]
- **Code dominates what a judge attends to.** In WebDevJudge, withholding code hurt agreement far more than
  withholding the screenshot; the authors conclude MLLM judgments are "fundamentally anchored in the structured
  source code". Pairwise with both code and screenshot was best, plateauing near 70% (GPT-4.1, 70.34%).
  [measured; H7] For a visual judgment this is a hazard, not a feature (see 2.2).
- **Agentic judges did not beat plain ones on web dev.** A planner-executor judge accumulated errors (brittle plans,
  faulty execution) and did worse than a single model with code and screenshot, except on interaction-heavy
  criteria. [measured; H7] UXBench's answer is a coverage gate (2.4).
- **Usability critique quality differs by surface and model.** UXBench ran eight frontier models as interactive UX
  judges and scored each critique by how much a fixed repair agent (Claude Code) could improve the page from it.
  A top cluster (GPT-5.4, Kimi-K2.5, GLM-5.1) won about 57% of pairwise comparisons against the others; Gemini 3.1
  Pro was weak overall but led on dashboards; the leader changed by surface family. [measured; H11]
- **Visual quality does not predict function.** In WebRISE (442 tasks, 14 MLLMs), one model scored 80.8 on visual
  quality and 15.5 on transition validity for the same Markdown-specified pages; the strongest model reached 65.6%
  transition validity. [measured; H43; abstract]

**Which judge model.** No model leads everywhere. In 2026 studies the strongest judges were Claude Opus 5/5.5,
GPT-5.4/5.6/6.x and Kimi K-series [H1, H2, H11]; Gemini models were weakest in three studies [H5, H11, H1 as a
generator]. Leadership changes by surface [H11] and by release [S13]. Practical rule: use a frontier model from a
different lab than the builder, and validate it on your own pairs before trusting it (method M6). [converged]

### 2.2 Known judge biases, with 2026 numbers

- **Position.** With short A/B prompts, four judge families picked the second response 70–100% of the time (72 of
  80 comparisons). A "neutral buffer" in the prompt flipped this to 100% first-position: format changes move the
  bias rather than remove it. Of 120 swap-checked pairs, 62 kept a direction, 14 failed the swap and 44 were
  invalid. [measured; H8; text judges]
- **Position, on web pages.** WebDevJudge order-swap consistency was 83.3–89.6% across Claude 4 Sonnet, GPT-4.1 and
  DeepSeek-V3, "despite explicit instructions to ignore order", and inconsistent cases were not mainly ties.
  [measured; H7]
- **Order of images.** Across 18 MLLMs, reordering options, evidence or image sets changed answers on 24–50% of
  trials (panel means); the best model still flipped 13.4% of the time; prompt fixes did not transfer from text to
  visual reasoning. [measured; H47; abstract]
- **Text over pixels.** When the visual evidence conflicts with text in what they judge, MLLM judges "reward
  plausible narratives over perceptually correct answers" and anchor on the text rather than their own
  perception. [measured; H9; abstract] Corollary for the skill: a reviewer shown the builder's description or
  rationale grades the description.
- **Busier page.** Five frontier judges picked the page with ≥2.5× more first-screen text 83% of the time; the
  people who asked for those pages picked it 63%. With text hidden the judges fell to 55–57%, close to people's
  54%. The first-impression prompt rewrite moved the lean from 68% to 63% and did not raise agreement with the
  person (59% to 60%). [vendor analysis; H24; 1,759 pairs per S13]
- **Leniency.** Raw scores run high (+0.808 on 1–5) [measured; H2]; out of the box "Claude is a poor QA agent ... I
  watched it identify legitimate issues, then talk itself into deciding they weren't a big deal and approve the
  work anyway." [vendor; H19]
- **Own-lab preference.** Rams: the Claude judge gave Anthropic models' pages about 10 points more wins (95%
  interval 7 to 13) than the other two judges did. The GPT-6.1 and Gemini judges showed no clear lean once ties were
  counted. Every judge now sits out its own lab's pairs. [vendor; H23] General mechanism: LLMs recognise their own
  outputs, and self-recognition correlates linearly with self-preference. [measured; H18] Google's MKA grader is
  "built on a non-Google model". [vendor; H22]
- **Wording steers the judge and the generator.** Anthropic: "the best designs are museum quality" pushed designs
  toward one look. [vendor; H19] Prompt wording barely moved the busy-screen lean. [vendor; H24]

### 2.3 How to prompt a judge: rubric versus pairwise, inputs, screenshot size

- **Pairwise beats single scoring for preference.** WebDevJudge: +8 points average agreement for pairwise over
  single-answer grading; single grading also produced inconsistent model rankings. [measured; H7] UI-Bench chose
  pairwise because "absolute ratings are noisy: scale interpretation and anchoring make designers disagree".
  [measured method; H25] [converged with S26]
- **Anchored criteria beat holistic scores; plain pairwise needs no rubric.** FigmaEval's rubric gains are on
  scored criteria (2.1). In WebDevJudge, pairwise "Direct" judgment without criteria matched guidance-based pairwise
  methods, while rubrics mattered for single grading and for human annotators: inter-annotator agreement was 65.0%
  without a rubric and 92.0% with one (ties included). [measured; H7, H1] Reading: use pairwise without a heavy
  rubric to choose between versions; use an anchored, evidence-per-criterion rubric to find and score defects on one
  version.
- **Ask a professional question, not a liking question.** UI-Bench's single forced choice: "Which project would you
  be more likely to deliver to a client?" Rams: pick the page "a senior product designer would ship". [vendor; H25,
  H23] Both avoid "which do you like" and "which is more beautiful".
- **Calibrate on the owner, not on examples in the prompt.** Few-shot examples lowered agreement in one study
  [measured; H5], while Anthropic calibrated its evaluator "using few-shot examples with detailed score breakdowns"
  and reports less score drift [vendor; H19]. The difference: Anthropic's examples carried the owner's own
  breakdowns. Post-hoc calibration against designer ratings (isotonic per dimension) fixed leniency without changing
  ranking much (Spearman 0.570 to 0.508) [measured; H2].
- **Screenshot inputs that worked in 2026 studies.**
  - Two widths, 1440 and 390, both judged [vendor; H23; community H38].
  - Full pages rendered at 1440 wide and cut into 1800-pixel slices with 180 pixels overlap, plus a
    bottom-aligned final slice [measured method; H2].
  - Three time points per state for motion and late layout: just after load, +1 s and +2 s, judged together [measured
    method; H14].
  - Judge sees screenshots only, never code, for the visual index [vendor; H23]; code plus screenshot plus
    interaction for functional checks [H7, H11].
- **Images are downscaled before the model sees them.** Claude Opus 4.7, Opus 4.8 and Fable 5 take up to 2576 pixels
  on the long edge (about 4,784 tokens); other Claude models take 1,568 pixels. Larger images are resized, which
  "might for example make text less legible". [vendor; H30; 2026-06 docs] A 1440 × 6000 full-page capture shrinks to about
  618 pixels wide on the newer models (derived), so body text and 1-pixel details become unreadable. Slice or crop
  before judging.
- **Hide text to judge composition.** With text hidden, judge picks dropped to within 1–3 points of people's on
  density [vendor; H24]. A blurred or text-masked render is a cheap way to check hierarchy and balance without the
  "informative" bias (method, derived from H24).

### 2.4 How labs and benchmark builders grade design in their own harnesses

- **Anthropic (frontend harness, March 2026).** Four criteria given to both generator and evaluator: design
  quality, originality, craft, functionality, with design quality and originality weighted higher. The evaluator
  uses Playwright to navigate the live page and screenshot it before scoring and writing a critique; 5–15
  iterations per generation; few-shot calibration with score breakdowns; scores "improved over iterations before
  plateauing, with headroom still remaining"; "I regularly saw cases where I preferred a middle iteration over the
  last one"; complexity grew each round. In the app harness, each criterion had a hard threshold and one failure
  failed the sprint. [vendor; H19]
- **Anthropic (skill-creator).** To test a revised skill: snapshot the old version, run old and new on the same
  prompts in the same turn, grade with assertions, report mean ± standard deviation, and use a blind comparator
  agent that does not know which version made which output. [vendor; H44]
- **OpenAI.** GPT-5: "In side-by-side comparisons with o3, GPT-5 was preferred by our testers 70% of the time" for
  frontend code. GPT-5.4: human raters preferred its presentations 68.0% of the time over GPT-5.2's, citing
  "stronger aesthetics, greater visual variety". No published rater counts or protocol. [vendor; H20, H21]
- **Google DeepMind (MKA, 2026-11-10).** 200 private expert-written tasks, about 70 yes-or-no checks per task,
  factual accuracy weighted 75% and visual design 25%; an automated grading agent on a non-Google model opens every
  file and renders pages; Google reports experts agreed with it 96% of the time. [vendor via news; H22] Binary,
  task-specific checks are what reach high agreement; open aesthetic preference does not.
- **Rams (2026-12 state).** Primary judges Claude Opus 5.5, GPT-6.1 Sol and Gemini 4 Argon see two screenshots in
  both orders. A vote counts only if the same page wins both times, otherwise it is split, and own-lab pairs are
  excluded. Bradley–Terry strengths come with 400 bootstrap resamples per brief and rank ranges from 95% intervals.
  Rendered checks (contrast, text under 12 px, small targets, content wider than the phone, overlap and clipping) "sit next to the
  score and never go into it". Validation against outside designers is still "Not started"; the pre-registered pass
  rule is agreement with each designer "clearly above zero and within 0.10 of how much the designers agree with each
  other (Kendall tau)". [vendor; H23]
- **FigmaEval (2026-11).** Rubric judging by three judges from different labs, three passes each, plus a "Figma
  Design Arena" of professional designers making blinded pairwise picks with randomised left–right placement.
  Note the judge panel includes Claude Opus 5.5, which also ranked first; designers ranked it first too (Elo
  1219.59, 78.01% win rate). [measured; H1]
- **UI-Bench.** 194 vetted experts, 10 tools, 30 prompts, 300 sites, 4,075 blinded pairwise matches; full-view
  requirement (scroll the whole page in fullscreen before voting); randomised sides; no tie option; about 60 votes
  per expert in two sessions of 30 with a recommended day between; TrueSkill per prompt, averaged across prompts.
  [measured method; H25]

### 2.5 Human evaluation: protocols, raters and comparisons

- **How many comparisons.** Across 101 comparative-judgement datasets, about ten comparisons per item was generally
  enough for a reliable scale; use a reliability threshold of 0.8, not 0.7; adaptive pairing inflates the
  reliability estimate. [measured; H27]
- **Small differences need hundreds of judgments.** In Chatbot Arena data, 17.6% of well-sampled model pairs had a
  preference margin within ±0.10 of a tie, needing ≥500 judgments for 90% detection power; no allocation strategy
  rescues an underpowered comparison when signal is spread across prompts; curated prompt sets cut prompt-level
  variance 1.5×. "Inconclusive or negative human evaluation outcomes frequently reflect underpowered evaluation
  rather than model equivalence." [measured; H26]
- **Style can be controlled statistically.** LMArena adds style covariates (length, headers, bold, lists) to the
  Bradley–Terry regression so the ranking reflects substance; rankings shifted noticeably. [vendor; H28, H29] The
  design analogue is to record first-screen text amount and element count per page and include them as covariates,
  or at least report the winner's density relative to the loser (derived from H24, H28).
- **Rater fatigue and setup.** UI-Bench split 60 votes into two sessions of 30 and asked raters to view the whole
  page in fullscreen; Design Arena and Rams drop or flag models with few comparisons. [measured method; H25; vendor;
  S13, H23]
- **Design-team critique formats.** Figma names six formats: standard (context, clarifying questions, feedback),
  jams, pair critique, silent critique (everyone comments in writing at once), print-out critique and FYI. Feedback
  is either round-the-room (one person at a time, about two minutes each, no interruptions) or popcorn (free-form,
  noted as worse for inclusion). [vendor practice; H40] NN/g: a critique needs a clear scope, agreed design
  objectives ("without these, any feedback is subjective and baseless") and conversation rather than command.
  [practice; H41]
- **Design QA on merge requests.** GitLab designers review UI merge requests by previewing the change "in a live
  environment" because "screenshots and videos are helpful but don't show everything (hover states, small screens,
  accessibility)"; authors include before and after screenshots and a how-to-test note; reviewers "leave checks that
  automation already covers to the required automated checks"; review depth is tiered by risk. [vendor practice;
  H39; 2026-12-03]

### 2.6 Automated checks: what they catch and what they miss

- **Accessibility rule engines.** axe-core found 57.38% of accessibility issues by volume in Deque's study of over
  2,000 audits, 13,000+ pages and about 300,000 issues; the older "20–30%" figure counted WCAG success criteria, not
  issues. Lighthouse's accessibility audit runs on axe-core. [vendor; H31; H32] What rule engines cannot judge:
  whether alt text means anything, keyboard operability and escape, reading and focus order after CSS reordering,
  whether ARIA behaves (not only exists), and state clarity; Lighthouse lists these as manual checks outside its
  score. [practitioner quoting vendor docs; H32]
- **Vision models do not replace layout measurement.** On 4,759 expert-annotated pages, ten MLLMs scored task-average
  F1 20.36% on text overflow, 31.21% on container overlap and 10.61% on text inconsistency across screens, "near
  random" for boundary tasks. [measured; H10; Chinese-language UIs] Overflow, overlap and clipping must be measured
  in the DOM; a screenshot judge will miss most of them.
- **Breakpoints between the widths you test.** "Screenshots at 375, 768 and 1440 miss the bug that only shows at
  912px"; starchy sweeps 1920 to 320 pixels and reports the exact width where layout changes and whether the change
  is a bug. [tool vendor; H34]
- **Layout shift.** Good CLS is 0.1 or less at the 75th percentile of loads; poor is above 0.25. [vendor; H36]
  ReLook's +1 s and +2 s captures catch late shifts that a single still misses. [measured method; H14]
- **Visual regression.** Playwright's `toHaveScreenshot` compares to a stored baseline per browser and platform.
  `threshold` (0 strict to 1 lax, default 0.2) and `maxDiffPixels` tune tolerance. [vendor; H35] In 2026 "AI visual
  testing" means one of two things: a model deciding which pixel differences matter (Applitools Visual AI; Percy's
  noise reduction), or deterministic diffs with an agent reviewing them against the change's intent (Argos;
  Percy's Visual Review Agent, June 2025 and broadly October 2025; Applitools Eyes MCP and Chromatic Storybook MCP,
  March 2026). Argos's argument: a model inside the diff can silently suppress a real regression; a deterministic
  diff can only over-flag. [vendor; H33]
- **Screenshot critique tools (2026).** UX Pilot, Fleck, UX Critic, roast, UXRay and Better Design review a screen
  against Nielsen heuristics, WCAG contrast and target sizes and platform guidelines, return severity-ranked findings
  with fixes, and some add predicted attention heatmaps ("a model's guess ... not eye-tracking data"). Every vendor
  calls it a first pass. [vendor survey; H37] No independent accuracy figures were found for any of them.
- **What all automated checks miss.** Fit to the brief, the feeling words, originality, whether copy is true and
  specific, whether a state makes sense, and anything that needs interaction they were not told to perform.
  WebRISE: a page can score high on visual quality and fail most of its interaction requirements. [H43]

### 2.7 Self-critique and fix loops: how many rounds, and when they hurt

- **Naive self-refinement degrades.** RubSE (UMD and Microsoft) refined UI-to-code output for 15 rounds. On
  UI2Code-Real, GPT-5.4 peaked at +2.15 judge points by round 2, then fell below its first attempt (−0.20); on
  Design2Code all 15 of GPT-5.2's refined rounds were below round 0, ending at −2.73, and GPT-5.4 gained +0.76 in
  round 1 then ended at −1.82 with 10 of 15 rounds below the start. Cause named "visual repair coupling": a local
  edit fixes one mismatch and breaks regions that were right. [measured; H12; fidelity to a target screenshot]
- **One target per round, with memory, is the fix.** RubSE generates candidate repair rubrics, selects one
  prioritised target per round and carries earlier selections forward. It beat naive refinement in 15 of 18
  final-round settings and 14 of 18 best-round settings, and cut collapse (a drop of ≥8 points in one round) from
  18.9% to 12.8% for frontier models. [measured; H12]
- **Three rounds capture nearly all the gain.** RILA (Baidu) kept the best implementation so far and edited with
  targeted tools; running-best score rose 0.500 → 0.582 → 0.629 → 0.663 → 0.671 over four iterations; the first
  three recovered 95.3% of the total gain; the fourth added about a tenth of the first. Regenerating the whole page
  from the critique instead of editing scored lower on both interaction and visual fidelity (−1.56 and −1.71),
  "since rewriting the whole page discards already-correct regions". [measured; H13]
- **Accept only improvements.** ReLook observed "behavioral collapse in the base model after 2-3 rounds despite
  feedback": a revision scores lower even when the critique was right. Its fix, Forced Optimization, admits only
  strictly improving revisions; reflections capped at three rounds. [measured; H14]
- **Later rounds overwrite earlier fixes.** In multi-turn front-end work, functions and design elements implemented
  earlier were contradicted or overwritten later, degrading results by up to 46% (forgetting rate), across all
  leading models. Visual feedback (sketches, annotated screenshots) was harder to act on than text; models copied
  sketch layout literally or missed annotations on dense images. [measured; H15]
- **Critic-in-the-loop gains are real but bounded.** Up to +17.8% over three cycles, +10.8% self-improvement with
  Claude 4.5 Sonnet; best result after one or more cycles in 86% of tasks. [measured; S29, already in v4 research]
- **Intrinsic self-correction without outside signal fails.** Without external feedback, LLMs "struggle to
  self-correct ... and at times, their performance even degrades" [measured; H16]; self-correction makes models
  waver and adds cognitive bias [measured; H17]. The outside signal in UI work is the render, the DOM checks and an
  independent reviewer; the self-critique step adds value only through them.
- **Separate the judge from the maker.** "Tuning a standalone evaluator to be skeptical turns out to be far more
  tractable than making a generator critical of its own work." [vendor; H19] [converged with H18 self-preference]
- **A coverage gate makes interactive judges do the work.** UXBench rejects a judge's attempt to finish until it has
  exercised the salient controls, returning the unmet conditions; findings count only when linked to an observed
  interaction. [measured method; H11]
- **The literature is mixed overall.** A systematic review of 69 studies (2026-11) found visual information helped
  in some, while others reported "ups and downs across revisions, disagreement between measures or layout fixes
  without clear gains in appearance"; no pooled effect was calculated. [review; H42; abstract]

Summary across five independent teams (Baidu, Tencent, Microsoft/UMD, Anthropic, Amazon/Bristol in S29): gains
concentrate in the first one to three rounds; unguarded later rounds plateau or regress; keeping the best version
and making targeted edits is what prevents regression. [converged, measured]

### 2.8 How many comparisons a skill trial needs

Exact one-sided binomial test, alpha 0.05, non-tied independent comparisons (derived with `sources/H/power-H.py`;
not from a source):

| Non-tied comparisons | Wins needed | Power if true win rate 60% | 65% | 70% | 75% | 80% |
|---|---|---|---|---|---|---|
| 5 | 5 (100%) | 0.08 | 0.12 | 0.17 | 0.24 | 0.33 |
| 10 | 9 (90%) | 0.05 | 0.09 | 0.15 | 0.24 | 0.38 |
| 20 | 15 (75%) | 0.13 | 0.25 | 0.42 | 0.62 | 0.80 |
| 40 | 26 (65%) | 0.32 | 0.57 | 0.81 | 0.95 | 0.99 |
| 60 | 37 (62%) | 0.45 | 0.75 | 0.94 | 0.99 | 1.00 |
| 100 | 59 (59%) | 0.62 | 0.91 | 0.99 | 1.00 | 1.00 |

Minimum non-tied comparisons for 80% power: 158 at a 60% true win rate, 69 at 65%, 37 at 70%, 23 at 75%, 18 at 80%.
These assume independent comparisons; builds of the same brief are correlated, so more briefs beat more pairs per
brief. Ties lower the effective count.

---

## 3. Methods an agent can run

### M1. Render for judging (before any model or person looks)

1. Render at 390 × 844 and 1440 × 900. Add one in-between width (768 or 1024), or sweep 320–1920 if the page is
   responsive and a sweep tool is available. [H23, H34]
2. For each width, save the first viewport and the full page. Cut full pages into slices about 1800 pixels tall
   with 180 pixels overlap at 1440 wide; at 390 wide, slices up to about 1,500 pixels tall keep the long edge under
   every Claude model's limit (derived). No slice is then downscaled past legibility. [H2, H30]
3. For pages with motion or late-loading content, capture each state at load, +1 s and +2 s. [H14]
4. Capture each reachable state (empty, error, loading, long content, open dialog) by operating the page, as v4's
   `act.mjs` already does.
5. Produce one text-masked copy of each first viewport (text replaced by grey bars) for the composition check.
   [derived from H24]

### M2. Mechanical checks the judge should never be asked to do

Run on every round and fail the round on any P0: contrast and text size, target size, labels and names, heading
order, horizontal overflow, clipped text, and also (missing from v4's `check.mjs`):

- **Element overlap**: any two visible, non-decorative boxes whose rectangles intersect when neither is
  positioned on purpose over the other (Rams counts "elements that overlap or get clipped" as a rendered check).
  [H23, H10]
- **Width sweep**: overflow and overlap at every width in steps (for example 20 pixels) between 320 and 1440, not
  only the two design widths. [H34]
- **Layout shift**: CLS over the first 3 seconds, flag > 0.1. [H36, H14]
- **axe-core** run for ARIA validity and the rules `check.mjs` does not cover; review its "incomplete" items by
  hand. [H31, H32]
- **Round-to-round visual diff**: pixel diff of each screenshot against the previous round's. Any region that
  changed but was not the round's repair target is a suspected regression. [H12, H15, H35]

### M3. The fix loop (render, look, fix)

Derived from RubSE, RILA and ReLook [H12, H13, H14], fitted to v4's loop:

1. Round 0: render (M1), run checks (M2), do the first look.
2. List findings, then choose **one** repair target for the round: the highest-priority finding, or a group of
   findings with one cause (one token, one component). Write it down with the earlier rounds' targets.
3. Make a targeted edit, not a rewrite. Do not touch regions that were right.
4. Re-render into a new folder. Run M2, including the diff against the previous round.
5. Accept the round only if the target is fixed and nothing that passed before now fails (checks, diff, and a
   side-by-side look at the previous best). Otherwise revert to the best version so far.
6. Stop after three accepted rounds, or at the first round that does not improve. Ship the best version, which is
   not always the last. [H19, H13]

### M4. Briefing an independent reviewer

From Anthropic's evaluator [H19], FigmaEval's judge [H1], UXBench's coverage gate [H11], and the bias findings
[H9, H24, H7]:

1. Give it: the brief, `DESIGN.md`, the M1 screenshots and the live URL. Not the code, not the builder's
   rationale, not a description of what it should see. [H9, H7]
2. Step one, screenshots only: first read (what is this, who is it for, what do I do next), the feeling words,
   the masked composition copy. Written down before anything else.
3. Step two, operate: the reviewer must exercise every primary control and each listed state before it may finish;
   if it tries to stop early, return the list of what it has not touched. [H11]
4. Step three, the anchored rubric: score only observable criteria with written anchors (adapt FigmaEval's layout,
   consistency, typography, colour roles, neutral hierarchy and polish anchors); each score carries a 30–120
   character evidence line with screen, region, condition and consequence; "decorative quantity carries no credit
   by itself". [H1]
5. Step four, the check output. Then findings in v4's format (where, evidence, consequence, fix as an edit,
   priority).
6. Tell it plainly that the builder is another model and that leniency is the known failure: "identify legitimate
   issues, then talk itself into deciding they weren't a big deal" is the pattern to avoid. [H19]
7. Prefer a reviewer from a different lab than the builder. [H23, H18]

### M5. Choosing between two versions with a model judge

1. Same content, same widths, same states for both versions.
2. One question in professional terms: "Which of these would a senior product designer ship for this brief?" or
   "Which would you deliver to this client?" [H23, H25]
3. Show A then B, ask; show B then A in a fresh call, ask. Count the pick only if it is the same both times;
   otherwise record a tie. Report the tie and flip rate. [H23, H7, H8]
4. Run it with judges from two labs other than the builder's. Count a win only when they agree; otherwise record a
   tie. [H23]
5. Run the same comparison on the text-masked first viewports. If the full-screen verdict and the masked verdict
   differ, and the full-screen winner carries much more text, treat the result as density bias, not quality. [H24]
6. A judge's pick between directions is a coarse signal. When a person is available, the choice is theirs (v4
   rule, supported by H3: one person's preferences beat pooled preference data for predicting that person).

### M6. Validating a judge before using it to evaluate the skill

Rams's pre-registered rule [H23], applied to this skill:

1. Collect 30–50 pairs of builds where the owner (and ideally one or two other designers) made blind, order-swapped
   picks.
2. Measure designer–designer agreement on those pairs (the ceiling; expect about 60–70% on taste-heavy pages
   [H3]).
3. Measure judge–designer agreement with the M5 protocol. Accept the judge for this kind of page only if its
   agreement with each designer is clearly above chance and within 0.10 Kendall tau (or about 5 percentage points of
   raw agreement, derived) of the designers' agreement with each other.
4. If the judge's raw scores run high, calibrate them per dimension against the owner's ratings before using them as
   thresholds. [H2]

### M7. A v4-versus-v5 comparison that means something

Designed from UI-Bench, Rams, skill-creator, the power analysis in H26 and H27, and the binomial arithmetic in
section 2.8 below:

1. **Freeze the briefs.** 12–20 briefs, half expressive and half working surfaces, written before v5 exists and
   not tuned during it; at least five should be the owner's real products. Keep a few briefs private from whoever
   edits the skill. [H23, H26: curated sets cut prompt variance]
2. **Snapshot both versions** (v4 from `v4-snapshot/`), and run them in the same session with the same builder
   model, effort and tools. [H44]
3. **Several builds per brief per version.** At least three builds per brief per version with fresh agents, first
   attempt plus the skill's own loop, no human touch. One build per arm confuses the skill with sampling luck.
4. **Render identically** with M1, by a script, not by the builders.
5. **Mechanical layer first.** Run M2 on every build. Report floor failures per arm separately from preference
   (Rams keeps them outside the score). [H23]
6. **Pairwise preference.** Pair each v5 build with a v4 build of the same brief (3 × 3 = 9 pairs per brief, or a
   balanced subset). Judges per M5: two labs other than the builder's, order-swapped, consistent-only.
7. **Human anchor.** The owner and, if possible, two outside designers make blind picks on a random subset of at
   least 40 pairs, order randomised, client-delivery question, full view of both pages, no more than 30 pairs per
   sitting. [H25, H27] Report agreement between humans and judges.
8. **Pre-register the decision rule** before looking: for example "v5 ships if its non-tied win rate is ≥ 60% with a
   one-sided 95% interval above 50%, judged per brief, and it has no more floor failures than v4". Count ties
   separately. [H23, H26]
9. **Analyse by brief.** Builds of the same brief are not independent. Fit a Bradley–Terry model with a brief term
   or bootstrap by brief (Rams: 400 resamples within briefs); report win rate with interval, number of briefs where
   v5 won the majority, tie rate, flip rate, and the density covariate. [H23, H28]
10. **Separate questions.** Run three comparisons rather than one verdict: preference (M5), defects (M2 counts and
    reviewer P0/P1 counts), and distinctness (does each build look like the default build for that brief; v4
    research S21, S35). A version can win one and lose another; v2 of this skill did exactly that.

---

## 4. Traps and anti-patterns

- **Trusting a self-review.** Generators rate their own work generously, recognise their own output, and talk
  themselves out of real issues. [H18, H19] v4's solo second look helps; it does not make the builder a judge.
- **Letting the reviewer read the builder's account.** Judges anchor on text over pixels [H9] and on code over
  screenshots [H7]. A reviewer told "the hero uses a warm, dim palette" will see one.
- **Asking a screenshot judge to find overflow, overlap or clipping.** Near-random F1 (20–31%) [H10]. Measure them.
- **Judging a downscaled full page.** A tall capture shrinks below legibility before the model sees it [H30];
  slice it [H2].
- **Unswapped A/B prompts.** Second-position selection of 70–100% in short prompts [H8]; 10–17% of web-dev
  comparisons flip on swap even with instructions [H7].
- **Adding rounds until it looks good.** Unguarded refinement peaks early and then regresses, sometimes below the
  first attempt [H12, H14]; later rounds overwrite earlier fixes [H15]; whole-page rewrites throw away correct
  regions [H13].
- **One trial pair per brief and one judge.** Five pairs cannot show a difference smaller than five wins out of
  five (section 2.8). A single reviewer's picks agree with another designer's about 62% of the time [H3].
- **Reading "no significant difference" as "no difference".** Most preference comparisons are underpowered.
  [H26]
- **Scoring originality with a judge.** No study validates it; designers themselves disagree most on taste-heavy
  screens [H3, H4]. Originality is better measured as distance from the default build (v4 research S21, S35) and
  decided by the owner.
- **Holistic 1–10 scores.** Lower agreement than anchored criteria (65.6% versus 76.58%) [H1]; grade sums of coarse
  criteria agreed with one designer 35% of the time [S26].
- **Criteria that reward quantity.** Judges call the busier page "informative" and almost never "cluttered" [H24];
  rubrics must say that decoration and density earn nothing by themselves [H1].
- **Hard-capping originality on font names.** The community evaluator caps originality at 6 for one "red flag"
  such as Inter as the primary font, and at 4 for two [H38]. This is the ban-list approach v4 already rejects:
  it rewards swapping to the next default, and it overrides briefs that earn the choice.
- **Black-box AI diffing as a gate.** A model inside the comparison can hide a real regression [H33]; keep diffs
  deterministic and let the agent review them.
- **Mistaking visual polish for a working page.** Visual scores do not predict interaction correctness [H43].

---

## 5. What changed in 2026

- **Judges got anchored rubrics and better numbers.** FigmaEval (2026-11-25) moved pair-level agreement with
  blinded designers to 76.58% with a 22-criterion anchored rubric, from 65.6% holistic [H1]. Before 2026 the
  best web-dev judge plateaued near 70% [H7].
- **The human ceiling was measured for UI.** DesignPref (2025-11) put designer–designer binary agreement at 62.4%,
  alpha 0.25 [H3]. That changes how judge agreement in the 60s should be read: close to the ceiling for preference,
  not a failure.
- **Fine-grained diagnosis was measured and found weak.** AUV-Bench 24.7% best exact diagnosis (2026-09) [H2];
  UI-Lens near-random overflow and overlap detection (CVPR 2026) [H10].
- **Refinement loops were shown to regress with current frontier models.** RubSE (2026-08) with GPT-5.2 and GPT-5.4
  [H12], RILA (2026-09) diminishing returns after three iterations [H13], ReLook (ACL 2026) collapse after two to
  three rounds [H14].
- **Judges became agents.** Interactive judges with Playwright (Anthropic, March 2026 [H19]), coverage gates
  (UXBench, June 2026 [H11]), and grader agents that open and render deliverables (Google MKA, November 2026 [H22]).
- **Multimodal judge biases were named.** Perceptual judgment bias (ICML 2026) [H9]; image-order flips of 13.4% even
  in the best model (2026-06) [H47]; busy-screen bias (Design Arena, 2026-11) [H24].
- **Visual-testing vendors added agent interfaces.** Applitools Eyes MCP and Chromatic Storybook MCP (March 2026),
  Argos agent CLI and skills, Percy Visual Review Agent (2025) [H33]. Screenshot critique services multiplied
  (UX Pilot, Fleck, UX Critic and others) with no published accuracy [H37].
- **Image input limits doubled for newer Claude models.** 2576 pixels on the long edge from Opus 4.7 on, up from
  1568 [H30]. Downscaling still happens on full-page captures.
- **Rams changed its method.** On 2026-10-28 it replaced its grade-sum judge with order-swapped pairwise judging and
  excluded own-lab judges; outside-designer validation was still not started on 2026-12-12 [H23].

Dates the current skill: review.md cites "Absolute scores against a rubric agree with designers poorly" without the
anchored-rubric result, and does not mention the refinement-regression evidence or image downscaling limits.

---

## 6. Conflicts with the current skill (v4)

Each item quotes v4, then says whether to keep, sharpen or change it.

1. **SKILL.md step 6: "At most three render-and-fix rounds, and keep the best round, which is not always the last."**
   Keep; the 2026 evidence supports it strongly [H12, H13, H14, H19]. Sharpen: one repair target per round,
   targeted edits only, accept a round only if it improves and breaks nothing that passed before, stop at the
   first round that does not improve (M3).
2. **review.md: "The builder then fixes P0 and P1, re-renders, and verifies. One or two rounds."** This conflicts
   with SKILL.md's "at most three". Use one number. The evidence supports up to three accepted rounds with an
   early stop [H13].
3. **review.md, Choosing between versions: "Absolute scores against a rubric agree with designers poorly."**
   Sharpen. Holistic scores and coarse grade sums agree poorly (65.6%; 35% in Rams' grade sum). A rubric of
   observable criteria with anchors and evidence per criterion reached 76.58% [H1]. Keep pairwise for choosing
   between versions; use an anchored rubric for finding defects in one version.
4. **review.md: "Count the pick only if it is the same both times."** Keep. Add: run each order in a fresh call,
   record ties, and report the flip rate. Second-position preference is up to 70–100% in short prompts [H8].
5. **review.md: "judges from different labs share most biases, so a panel does not cancel them."** Keep for
   density bias [H24]. Add the Rams rule: a judge never votes on its own lab's builds [H23, H18].
6. **review.md: "A model cannot judge originality or taste reliably. Use it for defects and for coarse choices."**
   Partly wrong on defects. Models are good at noticing that something is wrong (91.1% balanced accuracy at spotting the degraded page) but
   poor at saying what and where (24.7%) [H2], and near random on overflow and overlap [H10]. Rewrite: "Use a model
   for coarse choices and for a first read. Measure defects with the check script; use the model's findings as
   leads to verify, not as a defect list."
7. **review.md, Briefing an independent reviewer: "Do not give it: your reasoning, your opinion of the result, or
   a description of what it should see."** Keep, with the reason now measured [H9]. Add: do not give it the code
   for the visual judgment; judges anchor on code [H7]. Give the code only for a separate functional pass.
8. **review.md, solo second look step 2: "Full-page screenshots are shown to you scaled down; before judging a
   glyph or a small detail, zoom it."** Sharpen with numbers: newer Claude models see at most 2576 pixels on the
   long edge, older ones 1568 [H30]. Slice full pages into about 1800-pixel strips at 1440 wide before looking
   [H2].
9. **SKILL.md, the scripts: check.mjs "will not notice a word broken mid-line, an awkward wrap or an element in an
   arbitrary place."** True, and a screenshot model will not reliably notice overflow or overlap either [H10]. Add
   overlap detection, a width sweep, CLS and a round-to-round diff to `check.mjs` (M2). Its layout checks today
   are `overflow-x`, `clipped-text`, `double-scroll` and `scroll-x-inner`; it has no overlap, sweep, CLS or diff.
10. **SKILL.md step 5: "Run the check script at phone and desktop width."** Sharpen: add an in-between width or a
    sweep; bugs live between breakpoints [H34].
11. **review.md: "Stills hide two things: scroll bars and motion. ... watch any motion live or recorded."** Keep;
    add the three-point capture (load, +1 s, +2 s) as the cheap default [H14] and a CLS reading [H36].
12. **review.md, Findings: "do not give scores."** Keep for findings handed to a builder: edits carry more signal
    than grades (v4 research S25). In an evaluation of the skill, anchored criterion scores are useful (M4 step
    4) and are kept apart from findings.
13. **The trial method (CHANGELOG versions 2 and 3, lessons.md).** "Version 3 trial: two wins, one tie, two losses
    in blind comparison (version 2: one win in five)." These counts cannot separate the versions: with no real
    difference, three or more wins in five happens 50% of the time, four or more 18.8%, five of five 3.1%
    (derived). The trials also used one build per brief, one reviewer and no stated judge lab. Keep the good parts:
    blind, order-swapped, the same briefs with and without the skill, the reviewer's stated reasons (which found
    the fold problem and the feeling-word misreads). Change: run M7. Treat a five-pair result as a qualitative
    read for finding failure modes, not as a verdict on which version is better.
14. **lessons.md: "A critic that had seen the mechanical findings stopped looking for anything else."** Keep; it is
    consistent with H9's text-anchoring finding. It is the same mechanism as the builder's description, so order
    every reviewer brief as screenshots → operation → rubric → check output (M4).
15. **review.md: "In trials this second look found real defects that the builder and the script had both
    missed."** Keep the step, and note that the examples it found (a wrapping column, controls overflowing a card)
    are exactly what M2's overlap and width-sweep checks would catch mechanically. The second look should then
    focus on what no script measures: the job, the feeling words and the first read.

---

## 7. Open questions

- **No validated originality judge.** Nothing found measures whether a model can tell a distinctive, fitting page
  from a generic one the way designers do. Distance-from-default embeddings (v4 research S21, S35) remain the best
  proxy, and they say nothing about quality.
- **Anchored rubrics on expressive pages.** FigmaEval's 76.58% comes from multi-screen product UI in Figma. Whether
  anchored rubrics agree as well on landing pages, invitations and campaign emails, where taste matters most, is
  untested.
- **Rubric judging and the busy-screen bias.** FigmaEval's anchor "decorative quantity carries no credit by itself"
  was not tested in isolation. Whether rubric wording reduces density bias where prompt wording did not [H24] is
  open.
- **Best reviewer model for this skill.** Studies disagree by surface [H11] and change every release. No 2026 study
  compared Claude, GPT and Gemini judges on agent-built landing pages against designers with both orders. M6 is
  the substitute.
- **Rams' outside-designer validation** had not run as of 2026-12-12 [H23]; its 63% figure rests on one designer.
- **Fix-loop evidence is mostly fidelity, not appeal.** RubSE, RILA and ReLook measure closeness to a target
  screenshot or interaction script. Whether the same regression pattern holds when the goal is "more finished and
  inviting" is inferred, not measured; Anthropic's harness (more distinctive over 5–15 rounds, with a preferred
  middle round) is the only direct report, and it is qualitative [H19].
- **Screenshot critique tools.** No independent accuracy figures for UX Pilot, Fleck, UX Critic, UXRay or similar
  [H37].
- **MKA's 96%** comes from a news summary of Google's post; the post itself and the grader model were not read
  [H22].
- **Khalil et al.'s kappa ≥ 0.81** on visual dimensions [H5] conflicts with every other 2026 study (Spearman about
  0.5–0.65). The full chapter was not available; the generous kappa variant may explain it.
- **How many builds per brief.** Three is a judgment call. No source measured build-to-build variance for
  agent-built pages under a design skill; the first M7 run should estimate it and size the second run from it.

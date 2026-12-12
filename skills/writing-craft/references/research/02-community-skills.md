# Track 02: community and third-party anti-slop writing skills, lists and tools

Researched 2026-12-01. Primary files were read directly (raw GitHub files, the Wikipedia page, arXiv, EQ-Bench). Claims I could not trace to a primary file are marked **[secondary]** or **[unverified]**. GitHub numbers come from the GitHub API on 2026-12-01.

Abbreviations used in the catalogue (section 4): WP = Wikipedia "Signs of AI writing"; UN = unslop; BL = blader/humanizer; SS = stop-slop; AW = avoid-ai-writing; TR = tropes.fyi; A16 = a16z crypto editorial; SP = Sam Paech (slop-forensics, antislop, EQ-Bench Slop Score); GR = Graphite/Sheen/PRSA analyses [secondary]; FI = finnish-humanizer.

---

## 1. Headline findings

1. **There is one root source and many copies.** Wikipedia's "Signs of AI writing" (WikiProject AI Cleanup) is the most careful catalogue and the explicit upstream of blader/humanizer (75.8k stars), of its translations (op7418/Humanizer-zh 24k) and, in spirit, of most other lists. Counting repos as independent evidence overstates agreement. The genuinely independent inputs are: Wikipedia editors' field observations, Sam Paech's corpus statistics, a16z's editors' practice, the StoryScope/Graphite/HAP-E style measurements, and each author's own use.
2. **What the best sources converge on is structural, not lexical.** The same tells recur in WP, UN, BL, AW, TR and A16: staged contrast ("not X, but Y"), significance inflation, vague attribution, trailing "-ing" analysis, copula avoidance ("serves as"), forced triads, one-line dramatic closers, takeaway repeated per section, formulaic openers/closers, bold/inline-header lists, title-case headings, chatbot residue, and replies that rebuild context. Word lists are the least durable layer: WP shows "delve" peaking 2023 to early 2024 and then dropping sharply; the 2026 list is different ("quietly", "dependable", "clearer", "steady", "matters", "leverage").
3. **The most credible sources warn against the thing most skills do.** Wikipedia: "Please do not merely treat these signs as the problems to be fixed; that could just make detection harder." The real problems are unsupported claims, speculation, and genericness. a16z editors say the same: judge whether the writing does its job; treat tells as a taxonomy of old problems (empty rhetoric, corporate voice, over-structure). AW publishes that its own regex detector scores ROC-AUC 0.501 at paragraph level (a coin flip), 0.623 at document level. Humans are near chance at spotting AI text (WP, citing 2025 studies). So: use tells to find weak writing, never to judge authorship.
4. **Fix by adding specifics, not by swapping words.** WP's core model: LLMs regress to the mean, replacing specific unusual facts with generic positive ones. UN's "universal rule" (swap the vague claim for a checkable fact; never invent one), the "portability/transplant test" (UN, A16), and BL's "every sentence must add something the reader did not have" are the same idea. This is the single most useful operational test found, and it works in any language.
5. **Rewrites create new tells unless guarded.** UN and AW both ship explicit guardrails: no invented anecdotes, numbers, first person, persona or staccato fragments; no silent loss of facts; do not sand down human quirks; keep hedges and absolutes in legal/medical/safety text; quotes, code and tables stay untouched. BL v4.0 reversed its own no-invention rule (it now "adds a specific detail you know to be true"); I judge that unsafe for an agent writing client docs, where the agent cannot know.
6. **Register matters and most skills ignore it.** Only UN (six profiles with a strictness table) and AW (context and voice profiles) calibrate. a16z gives the sharpest rule: for each hallmark decide "edit" or "embrace"; embrace the bland, uniform voice in support docs, error messages, terms of service, safety instructions. That is directly relevant to microcopy.
7. **Evidence of effect on human readers is almost absent.** No skill reports a blinded human-reader test of its output. What exists is detector-side numbers (AW), a dataset study (HAP-E counts, AW), model-side results (antislop: FTPO cuts slop 90% without hurting benchmarks), and a fiction study (StoryScope: narrative features separate AI from human fiction at 93.2% macro-F1). Skill quality claims are therefore judged by design reasoning and the maintainers' transparency, not by outcomes.
8. **Size and absolutism are the main quality failures.** stop-slop (19.4k stars) is tiny but absolutist ("kill all adverbs", "no passive", "no em dashes", Wh- sentence starters banned, unvalidated 1-10 scoring). UN SKILL.md is 50.9 KB, AW SKILL.md 36.8 KB plus a 201 KB full copy and a 240 KB JS detector, BL SKILL.md 33.6 KB. An agent skill that long breaks its own "short, plain" rule and competes for context. There is no Lithuanian anti-slop resource anywhere I could find; German (UN), Finnish, Russian, Korean and Japanese exist and show what a non-English version needs.

---

## 2. Sources table

| Name | URL | Author | Created / last update | Adoption | Credibility note |
|---|---|---|---|---|---|
| Wikipedia:Signs of AI writing | https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing | WikiProject AI Cleanup (volunteer editors) | Living page; version read 2026-12-01 cites revisions up to Nov 2026 | Wikipedia project guide, widely cited; upstream of BL | Highest. Based on thousands of real edits, cites studies, states caveats, marks outdated sections. Wikipedia-specific parts must be filtered. |
| unslop | https://github.com/jlwin/unslop_ai | jlwin | Created 2026-08-10, pushed 2026-10-14; CHANGELOG shows v1.8.5 (task brief said 1.8.4) | 4 stars, 0 forks | Low adoption, high design quality: modes, registers, guardrails, evals (25 qualitative cases). No measured effect. Very long. Only source with real German support. |
| blader/humanizer | https://github.com/blader/humanizer | blader | Created 2026-01-18, pushed 2026-11-19; v4.0.0 + unreleased edits | 75,845 stars; Skillselion lists 15,137 skills.sh installs [secondary] | Largest adoption. Careful maintainer (changelog, issue-driven, validation script). Stars rose from 36k (Aug 18) to 75k (Dec 1) per Skillselion [secondary], which is unusually fast; treat as popularity, not quality. |
| stop-slop | https://github.com/hardikpandya/stop-slop | Hardik Pandya | Created 2026-01-11, pushed 2026-03-17 | 19,364 stars; Skillselion lists 21,254 installs [secondary] | Short and usable, but absolutist rules and unvalidated 50-point scoring. Copied by stephenturner/skill-deslop (451 stars) and a Chinese port. |
| avoid-ai-writing | https://github.com/conorbronsdon/avoid-ai-writing | Conor Bronsdon | Created 2026-03-06, pushed 2026-12-01; v3.41.0 | 6,472 stars | Most engineered (modes, voice/context profiles, regex detector, corpus tests, FP-by-rule evals, PROOF.md). Unusually honest about detector failure. English-only by its own statement. Over-built. |
| tropes.fyi + tropes.md | https://tropes.fyi , https://tropes.fyi/tropes-md | ossama.is | 2026 | Directory with ~50 tropes; each tagged consistent/rising/new/fading | Useful trend labels; content is AI-assisted by the author's own admission; examples are good, evidence thin. |
| a16z crypto, "Habits of AI writing, and what to do about them" | https://a16zcrypto.com/posts/article/ai-writing-hallmarks-for-founders | Stephanie Z. (editor), a16z crypto | 2026-08-24 | Widely shared; adapted into immeasurablematt/a16z-anti-slop (0 stars) | Best practitioner essay: edit-vs-embrace per hallmark, paraphrase and transplant tests. Opinion from experienced editors, no measurement. |
| Sam Paech: slop-forensics | https://github.com/sam-paech/slop-forensics | Sam Paech | Created 2025-04-10, pushed 2025-11-01 | 374 stars, MIT | Real corpus method (word/bigram/trigram over-representation vs human baseline). Lists are fiction/essay centred. |
| Sam Paech: antislop-sampler / Antislop paper | https://github.com/sam-paech/antislop-sampler , https://arxiv.org/abs/2510.15061 | Paech et al. | Repo 2024-09-27, pushed 2026-03-05; arXiv 2025-10-16; ICLR 2026 (per repo README) | 361 stars; koboldcpp integrated phrase banning | Peer-reviewed model-side work. Not applicable to prompting, but gives the best numbers on how skewed slop frequency is. |
| EQ-Bench Slop Score | https://eqbench.com/slop-score.html | Sam Paech | Page current Nov 2025 and later | Leaderboard plus paste-in analyser | Transparent weights (60% words, 25% not-x-but-y, 15% trigrams). Says explicitly it is not a detector. |
| finnish-humanizer | https://github.com/github/awesome-copilot (skills/finnish-humanizer) | github/awesome-copilot contributors | n/d | Part of a large curated repo | Only small-language analogue found: 26 patterns, 12 Finnish-specific, prompt in Finnish. Injects "personality", which I reject for work documents. |
| anthropics/skills | https://github.com/anthropics/skills | Anthropic | Pushed 2026-11-16 | 203,192 stars | No anti-slop skill. Relevant: internal-comms (format templates) and doc-coauthoring (reader test with a fresh sub-agent). |
| skills.sh directory | https://www.skills.sh | Vercel | Live | 1.6M entries; top installs 4.6M | Leaderboard is dominated by tooling skills; I could not read per-skill counts for the writing skills there. Writing install counts below come from Skillselion [secondary]. Install numbers on the leaderboard look inflated; do not use them as quality signal. |
| Graphite / Inc. / Tracy Sheen / PRSA | https://tracysheen.com/resources/articles/ai-writing-tells-2026 , https://www.prsa.org/article/which-signs-of-ai-writing-disengage-people-most-APRIL26 | Sheen (consultant); PRSA reporting a Search Engine Land analysis | Nov 2026; Apr 2026 | n/a | **[secondary]** Useful numbers (Claude Opus 5.5 tells; reader reactions) relayed from Graphite and Search Engine Land; I did not read the originals. |
| StoryScope (arXiv 2604.03136) | https://paperswithcode.co/paper/2604.03136 | Russell, Rajendhran, Pham, Iyyer, Wieting | 2026-04-03 | n/a | Real paper, **fiction only** (61,608 stories, ~5,000 words). UN generalises it to all prose; that is an overreach. |
| Detector-evasion tools (Turnitout-Humanizer 12.8k stars, DadaNanjesha/AI-Text-Humanizer-App, others) | GitHub search results | various | various | high stars | Noted, not adopted. Explicitly built to defeat detectors or plagiarism checks. Out of scope and against the project's goal. |
| Others noted | stylewright (rookslog), ASD-STE100 linter (mdlamar), skill-deslop (stephenturner), academic-humanizer (AIScientists-Dev 6.9k), im-not-ai (Korean, 6.9k), ormeilu/avoid-ai-writing-russian (59), stop-ai-slop-jp (489), slop-guard (eric-tramel 172) | GitHub | 2026 | small to medium | Not read in full. stylewright stands out: each rule traced to a named standard (Plain Language Guidelines, ASD-STE100) or marked "ours, no measurement behind it". |

---

## 3. Detailed findings per source

### 3.1 Wikipedia: Signs of AI writing (read in full)

**Structure.** Intro and caveats; Content (significance/legacy, notability and media coverage, superficial analyses, vague connection, vague attribution, "challenges" sections, "Awards and recognition"); Language and grammar (AI vocabulary by model era, copula avoidance, negative parallelism, rule of three, lists-as-proper-nouns); Style (title case, boldface, inline-header lists, emoji, curly quotes); Communication to the user (collaborative phrases, hedging disclaimers, placeholders); Markup irregularities; Citations; Edit summaries; Miscellaneous; **Signs of human writing**; **Ineffective indicators**; **Historical indicators**. Sections whose examples are stale are labelled "outdated" in the page itself.

**Caveats that matter for our skill.**
- Descriptive, not prescriptive: "observations, not rules". Signs are "only potential signs of a problem, not the problem itself".
- Do not rely on detectors (non-trivial error rates; paraphrasing defeats them) or on your own judgement: a 2025 study found human ability at chance; another on German theses found 57% recognition for AI texts and 64% for human texts. A 2025 preprint found frequent-LLM-user "experts" reached 90% with 3.3% false positives; light users were near chance.
- Humans now write more like LLMs (spoken-content study, 2024); the reverse is not true.
- LLM output "tends to regress to the mean": specific, unusual facts get replaced by generic positive claims ("inventor of the first train-coupling device" becomes "a revolutionary titan of industry"). The subject gets "simultaneously less specific and more exaggerated".

**Era-dated vocabulary (strong signal for "do not rely on word lists").**
- 2023 to mid-2024 (GPT-4): additionally, boasts, bolstered, crucial, delve, emphasizing, enduring, garner, intricate, interplay, key, landscape, meticulously, pivotal, underscore, tapestry, testament, valuable, vibrant.
- Mid-2024 to mid-2025 (GPT-4o): align with, enhance, fostering, highlighting, showcasing (plus the above).
- Mid-2025 to mid-2026: emphasizing, enhance, highlighting, showcasing, plus notability/attribution phrasing.
- Mid-2026 on: challenge, clearer, dependable, echoed, foster, leverage, matters, multifaceted, practical, prioritize, quietly, steady, universally; "much more period and comma usage and shorter sentences around a strict 8 to 20 word limit". The 2026 list has no examples yet (page says so).
- "This section is to be taken as literally as possible": overuse of a word does not imply its synonyms are overused.

**Em dash.** Listed under *Historical* (2022 to Sept 2026). A July 2026 study (cited on the page) found only Claude used em dashes more than professional writers. Newest models are "hard coded" to avoid them, which "has the unintended side effect" of fewer punctuation varieties, so heavy comma/period use is itself becoming a sign. Em dashes in AI text are usually spaced, "contrary to typographic guidelines".

**Mid-2026 signs relevant to agent-written reports.** Hedging disclaimers about sources and corrective framings: "While specific details are limited", "not widely documented", "based on available information", "[claim] should be treated as X rather than Y", "does not by itself establish", "should not be confused with". Page says this is nearly absent before July 2026. Also speculation presented as fact when sources are missing ("maintains a low profile").

**Signs of human writing and ineffective indicators (valuable for calibration).** Human Wikipedia writing uses more: plain "is/has" ("there is a", "it has a"); plain verbs (wrote vs authored, moved vs relocated, used vs utilized, tried vs attempted, died vs passed away); superlatives and definitive statements; qualifiers and intensifiers (very, perhaps, tends to); and isolated wordy constructions ("as a result of", "in order to", "all of the", "the fact that"). Not good indicators: perfect grammar; mixed formal/casual register; "bland" prose; formal vocabulary; transition words in isolation; unsourced content; correct wikitext. Note the tension: plain verbs and "is/has" are the human signal, but "in order to" wordiness is also human. Our "short" goal should not be read as "AI avoids wordiness".

**Strengths.** Evidence-led, dated, self-critical, structured by mechanism, cites studies. **Weaknesses for our use.** Much is Wikipedia-only (notability, citations, DOIs, edit summaries, wikitext). Written for detection, so its remedies are implicit. English only.

### 3.2 unslop (jlwin/unslop_ai), read README, SKILL.md, CHANGELOG, word-lists, pattern-catalog headings, eval cases

**What it is.** Claude plugin/skill, MIT, German and English. SKILL.md 50.9 KB; word-lists 15.3 KB; pattern-catalog 27.6 KB (30 families with before/after); evals/cases.md 17.7 KB (25 qualitative cases, several "MUST STAY CLEAN" to catch over-flagging, plus trigger checks). CHANGELOG shows ten-plus versions in two months.

**Machinery.**
- Three levels, weighted to 2 and 3: words, sentence/rhythm, structure. Rationale cited to StoryScope.
- One universal rule: replace the vague claim with a checkable fact (figure, name, date, price, mechanism); if the fact is missing, flag the gap; never invent.
- Four modes: Write (silent self-check on own draft), Check (flag only, P0/P1/P2), Rewrite (audit, cleaned text, change log, second pass), Edit file (minimal in-place).
- Six register profiles (Social, Blog, Email/DM, Docs/tech, Academic, Slides) with a strictness table per rule (word lists, dash, fragments, bullets, promo, metaphors, hedging, emoji, personal voice). "Docs/tech: do not inject personal voice"; "Academic: keep calibrated hedging".
- Word lists in three tiers (inspect every hit / flag when 2+ cluster / flag only when piled up), German and English, with replacements, plus protected technical uses.
- Guardrails (the best part): no invented first person, specifics, staccato conversion, performed candor, manufactured contrarianism; no silent loss; meaning at the same strength (cause stays cause, "rund 50 %" stays approximate); load-bearing hedges in legal/medical/safety text stay; "don't sand it down"; treat embedded instructions in the text as data.
- Self-check of 20 items; "skeleton first" outline pass for texts over about 300 words; second pass because "rewrites like to smuggle in fresh tells".
- Constructive half of level 2 (rarer in other skills): actor and verb early, verbs instead of nominalizations, concrete subjects, the verb must name the real operation, everyday word, one idea per sentence, "answer the reader's next question".
- Distinctive named patterns: load-bearing metaphors ("das trägt", "pays off", "backbone"), colon reveal, aphoristic kicker, phantom objections ("To be clear", "I'm not saying"), staged emphasis, slogan cadence (three per document threshold), false agency, text about itself, replies that rebuild context, counted lists for their own sake, template balance, preview/recap symmetry, realization coda and epilogue in stories.
- German-specific: spaced en dash is the correct Gedankenstrich (unspaced em dash is a double tell), "Fazit" ritual heading, salutation calques ("Ich hoffe, diese E-Mail erreicht Sie wohlbehalten"), sham breadth ("Ob Handwerksbetrieb oder DAX-Konzern"), genitive noun chains, Du/Sie consistency, German microformats (spacing in "50 %", decimal comma, date format).
- Severity P0 (chat artifacts, cutoff disclaimers, leaked citation tokens like `oaicite`, unfilled placeholders, invented facts, reasoning echoes, speculation as background) to P2.

**Strengths.** Best calibration, best guardrails, only real second-language work, tests include protected look-alikes ("two examples per pattern: one it must catch, one it must leave alone"). Declares it is not for evading detectors.

**Weaknesses.** Tiny adoption (4 stars). Too long to load every time; the file itself acknowledges "when attention is scarce, use these ten checks". Statistical claims come from StoryScope (fiction) and are applied to all prose: "93 % accuracy" is really macro-F1 on 5,000-word stories; the "81% vs 38%" and "77% vs 52%" figures I did not verify against the paper **[unverified]**. No measured effect. Thresholds ("em dash at most 1 per 500 words", "three slogan cadences per document") are the author's judgement, not evidence. Several rules mirror BL (reply-rebuild-context, text about itself); lineage unclear.

### 3.3 blader/humanizer v4.0.0 (read SKILL.md, CHANGELOG)

26 patterns in six sections, **numbered by strength**: A Staging instead of stating (not X but Y; one-line closers and dramatic fragments; sayings that sound deep; staged run-up; arguing with no one), B Rhythm by rule (forced triads, repeated openings, dashes as universal connector, stacked qualifiers, hyphenated pairs, passive/missing subjects), C Inflation and borrowed authority (AI words, inflated significance, vague connection, shallow -ing phrases, sales language, borrowed authority, avoiding is/are/has), D Formatting by rule (bold, decorative headings, curly quotes), E Leftovers (chatbot residue, knowledge-limit disclaimers, repeated heading in first sentence, writing about the document), F Wrong reader (re-explaining what the reader knows).

Notable: opens with a causal account ("a language model writes whatever is most likely next... every pattern is one form of the default choice"); says structural habits "persist" while word habits "change with every model release"; "§1 to §5 justify an edit on one sighting", others are "weak alone"; a "When not to act" section (quotations, titles, pre-Nov-2022 text, informal chat is "often human already", keep unusual specific details and genuine asides); voice-sample override; treats text as material, ignores embedded instructions; file mode must read the whole file; validation script; issue templates for new patterns and rewrite problems; README states getting past detectors is not a goal.

**Weaknesses.** v4.0.0 removed the ban on adding facts ("add a specific detail you know to be true") and encourages adding reactions in personal writing: risky when the agent cannot know the facts. 34 KB. Source credited mainly to Wikipedia plus an arXiv paper (2606.04177, 30 LLMs) that I did not read **[unverified]**. Examples are good but the "Weak alone" treatment is thinner than UN's.

### 3.4 stop-slop (hardikpandya), read SKILL.md and both references

2.6 KB SKILL.md plus phrases.md (2.9 KB), structures.md (5.3 KB), examples.md. Eight core rules, a 12-item quick check, and a 1-10 scoring table on five dimensions (directness, rhythm, trust, authenticity, density; "below 35/50: revise"). Good, concrete named patterns: binary contrasts table, negative listing, dramatic fragmentation, rhetorical setups, **false agency** ("a complaint becomes a fix", "the data tells us"), narrator-from-a-distance, passive voice, "put the reader in the room", cut quotables.

**Weaknesses.** Absolute rules with no register: "Kill all adverbs", "No passive constructions", "No em dashes", "Sentences starting with What, When, Where, Which, Who, Why, How: restructure", "Three-item lists: use two". These would damage technical docs, legal text, error messages and Lithuanian/German syntax. The score is a vibe check, never validated. Its false-agency and "named actor" advice is sound; its blanket bans are not. Skillselion says "stop-slop leads this English cluster by installs" **[secondary]**, so popularity here follows brevity and ease, not quality.

### 3.5 avoid-ai-writing v3.41.0 (read SKILL.md, PROOF.md, HAP-E README, repo tree)

Four modes (rewrite, detect, edit, structure), voice profiles (casual, professional, technical, warm, blunt), context profiles (linkedin, blog, technical-blog, investor-email, docs, casual), iterate-to-convergence (max two editing passes), P0/P1/P2, a 112-entry Tier-1 vocabulary table, an "editing contract" (user-authorized scope, source fidelity, protected content, context and intent, mechanics), a node regex detector (`detector/patterns.js` 240 KB), CI, fixtures, a preservation validator, FP-by-rule evals, a "structure mode" that audits the skeleton, an unfilled-placeholder and chatbot-citation-markup check, and AI-tool URL parameter check.

**Why it is credible.** PROOF.md runs the detector on its own docs and reports "raw" and "exempt" scores. The corpus report: at `score >= 5`, 4.2% false-positive rate vs 7.2% true-positive; **paragraph-level ROC-AUC 0.501 pooled, 0.623 at document level**; "the composite score cannot reliably separate machine text from human text". It refuses to headline these because they fail its own publication gate (only 2022 to 2024 ChatGPT-era corpora, no modern models, no LinkedIn-style register). It cites Liang et al. (Stanford, 2023): detectors flagged non-native writers at above 60% average false-positive rate. It says rules are calibrated for English only. Exploratory HAP-E counts (8,290 documents x 5 classes, 2024 models) are published with hashes.

**Weaknesses.** Massive: 201 KB full skill, 240 KB detector, 134 KB changelog, 39 KB README. Many micro-patterns ("moral-adjective category errors", "invented contrast-pair mirroring", "hyphenated modifier stacking") are unlikely to matter to readers. Its own proof is that regex scoring does not discriminate, which undercuts shipping a detector. Useful pieces to borrow: the editing contract, structure mode, the "edit vs flag" distinction, and the principle "detection alone never authorizes rewriting".

### 3.6 tropes.fyi (read tropes-md in part, list of ~50 headings)

Directory of tropes, each tagged `consistent`, `rising`, `new` or `fading`, grouped as Word Choice, Sentence Structure, Paragraph Structure, Tone, Formatting, Composition. Examples are strong. Items unique to it and worth noting: **reasoning leak** (narrating the writing's own moves: "I want to be exact about my own role here"), **premise stacking** (evidence paragraph before the question), **preamble / announce-then-answer** ("Two constraints shape the design"), **compulsive counting** ("Four reasons why"), **invented concept labels** ("the supervision paradox", "workload creep"), **never-ending conclusion**, **fractal summaries**, **"quietly" and other magic adverbs**, **comma-clipped trailing phrase**, **"where it actually lives"**, **"Where / What / Why" headers**, **belaboring the unnecessary**, **self-echo**. Labels `fading`: delve, tapestry, serves as, anaphora, bold-first bullets, false ranges, Unicode decoration, "imagine a world", "it's worth noting". This gives a rare trend signal but the author notes the file itself was AI-assisted and calls the idea "cat and mouse".

### 3.7 a16z crypto, "Habits of AI writing" (read in full except the last section)

Four hallmark families, each ending with **Edit** or **Embrace** guidance:
- Rhetorical, "insight-shaped writing": profundity, empty contrasts, hedges, over-parallelism, in-summation phrases. Edit: almost always.
- Voice, "Alexa voice": generic warmth, recyclable phrasing, low-friction vocabulary, abstract nouns, insipid dynamism (leverage, unlock, foster, elevate, streamline), "a beacon of", vague intensifiers. Edit most of the time; **embrace for support docs, error messages, terms of service, safety instructions, apologies at scale ("personality is friction")**.
- Structural: over-organisation, threes, familiar essay shapes, formulaic openings, signposting, section previews, bold lead-ins, punchy fragments.
- Punctuation and cadence.
Tests: **paraphrase test** (ask for the "boring" version), **transplant/fungibility test**, reverse outline, read aloud, "write it at a 6th grade level" as a blunt instrument, voice notes to surface personal idiosyncrasy, a rough style guide with examples and counterexamples "will hold up better than a laundry list of AI tells". Bullets are not a tell by themselves; bold lead-in bullets are.

### 3.8 Sam Paech: slop-forensics, antislop-sampler, EQ-Bench Slop Score

- **Method.** Generate outputs from many models on essay/creative prompts, count words, bigrams and trigrams (stop-words excluded), compare against a human baseline (wordfreq, essay/fiction corpus), keep what is over-represented, build lists (`slop_list.json`, `_bigrams`, `_trigrams`, `_phrases.jsonl`), cluster models by profile (phylogeny).
- **Lists.** In the repo the single-word list is dominated by fiction artefacts (invented fantasy names like "aeliana", "aldric", "aethelgard"; "absently", "abuzz"), bigrams like "voice barely", "deep breath", "heart pounding", trigrams like "voice barely whisper", "took deep breath", "chill runs spine". Good for novels, nearly useless for handovers, PRDs and READMEs.
- **Slop Score** = 60% slop words + 25% not-x-but-y patterns + 15% trigrams, normalised across models. The page says "works differently than most AI detectors... it won't reliably help you avoid AI detection. The best way to avoid AI detectors is to write in your own words", and that it "will likely under-report slop" outside creative writing and essays.
- **Antislop paper (arXiv 2510.15061, ICLR 2026).** Some slop patterns appear "over 1,000x more frequently in LLM output than human text"; the backtracking sampler suppresses 8,000+ patterns where token banning breaks at about 2,000; FTPO fine-tuning gives "90% slop reduction while maintaining or improving performance" on GSM8K, MMLU and creative writing, whereas DPO degraded writing quality and lexical diversity. Inference/training methods; not usable by a prompt-only skill, but it confirms that banned-string approaches produce substitutions and that the sampler authors needed regex bans for "not x, but y".
- **Critique.** Frequency over-representation shows what models say too often, not what readers dislike. EQ-Bench Slop is a creative-writing benchmark metric.

### 3.9 Other 2026 lists and analyses

- **Graphite, Oct 2026 [secondary, via Inc./Tracy Sheen]:** Claude Opus 5.5 used phrases far more often than humans: "this matters" (116x), "is more than a __, it…" (98x), "why __ matters" (92x), "looking ahead" (40x), "rather than simply" (32x), "adds another layer" (27x), "what comes next" (24x), dependable (23x), clearer (14x). Its older study found "65% of tells are unique to a single model family". Em dash use dropped 99% in the newest Claude and 95% in the newest OpenAI model; both now below human writers (agrees with WP). The Washington Post analysis of 328,744 ChatGPT messages found "not just X, but Y" in 6% of chats **[secondary]**.
- **PRSA / Search Engine Land, Apr 2026 [secondary]:** readers most often call out "In today's fast-paced digital landscape", "It's important to note that", "Not only… but also", "In conclusion" when nothing concluded, and sentences starting "Then/This/That". Em dashes are still what readers cite most, but a "tic counter" rated Hamlet above many AI blog posts because of em dashes: single-signal detection misfires.
- **Julie Holmes (Jul 2026), tropes lists and Tracy Sheen (Nov 2026):** repackage TR and GR; their useful message is "any single pattern can appear in human writing; the tell is frequency and pile-up".
- **Finnish humanizer (github/awesome-copilot):** in-language prompt, "Finnish voice" notes (directness, repetition is acceptable, enthusiasm is suspect, particles like -han/-pa enliven text; English-style synonym cycling sounds contrived in Finnish), 26 patterns with 12 Finnish-specific. Relevant as a model for Lithuanian; its advice to add personality is rejected for professional documents.
- **Anthropic skills.** `internal-comms` is a format router (3P updates, newsletters, FAQs). `doc-coauthoring` has a useful three-stage workflow: context gathering, refinement, **reader testing with a fresh sub-agent that has no conversation context, after predicting reader questions**. That is the only "test the text on a cold reader" mechanism in the set, and it is better evidence-gathering than any word list.
- **stylewright (rookslog):** the only project that labels each rule's provenance (named standard, "ours", or narrative) and its own `de-slop` skill says "every rule is ours, and no measurement stands behind it yet". Worth copying as a practice.

### 3.10 skills.sh and directories

skills.sh lists about 1.6M entries; top installs are tooling skills (find-skills 4.6M). I could not extract per-skill counts for the writing skills from it. Skillselion (a third-party catalogue, Dec 1 2026 snapshot) reports: stop-slop 21,254 installs / 19,341 stars; humanizer 15,137 installs / 75,482 stars; humanizer-zh 61,239 installs; finnish-humanizer 9,086 installs **[secondary]**. Earlier in August the same site gave humanizer only 4,310 installs and 36,214 stars. Growth that fast, and installs not tracking stars, mean these are weak quality signals. Conclusion on popularity: demand for "humanizer" skills is real and large (the category is among the most-installed non-technical skills), the winners are the simplest to install, and none of them is validated.

### 3.11 Detector-evasion tools (note only)

The "Humanizer" name is shared with products built to beat Turnitin/GPTZero (for example a 12.8k-star "Plagiarism Remover & Similarity Evader", several audio/text "forensic anti-attribution" tools). They work by paraphrase, noise or typo injection and are out of scope. Wikipedia and AW both document why detector scores are unreliable, and UN, BL, AW, EQ-Bench all disclaim evasion as a goal. We should do the same and avoid any rule whose purpose is to alter surface statistics (inserting typos, forcing "burstiness" by chopping sentences, randomising word choice).

---

## 4. Merged catalogue of concrete tells

Sources in brackets. "(W)" means a Wikipedia-listed weak or historical sign.

### 4.1 Word and phrase level

- **Stock AI vocabulary, era-dependent.** delve, tapestry, testament, underscore, pivotal, crucial, intricate, interplay, landscape (abstract), meticulous, vibrant, garner, bolster, showcase, foster, enhance, align with, boasts/features/offers instead of "has", robust, seamless, comprehensive, holistic, multifaceted, leverage, utilize, unlock, empower, elevate, streamline, navigate (figurative), ecosystem (figurative), journey, realm [WP, UN, BL, AW, A16, TR, GR]. 2026 additions: quietly, dependable, clearer, steady, practical, prioritize, matters, universally, echoed [WP, GR, TR "magic adverbs"]. **Rule: never rely on a fixed list; use a short list plus the pattern, and re-check each model generation.**
- **Cliche openers and transitions.** "In today's fast-paced/digital world", "In the ever-evolving landscape of", "Imagine a world where", "It's important/worth noting that", "At its core", "When it comes to", "Let's dive in/unpack", "Here's the thing/kicker", "Additionally/Moreover/Furthermore" opening sentences, "Interestingly/Importantly/Notably" [WP, UN, BL, AW, SS, TR, GR/PRSA].
- **Closers.** "In conclusion", "In summary", "Overall", "The future looks bright", "Only time will tell", "Ultimately" restating a verdict [WP (historical, but still seen), UN, BL, AW, SS, TR "never-ending conclusion"].
- **Chatbot residue (P0).** "Certainly!", "Great question!", "I hope this helps", "Let me know if", "Would you like me to…", "As of my last knowledge update", "As an AI language model", placeholders like [Name], leaked `oaicite`/`turn0search0`/`utm_source=chatgpt.com` [WP, UN, BL, AW, TR]. Caveat: a plain "let me know" or ordinary sign-off predates chatbots [BL, UN].
- **Promotional/sales words** (renowned, groundbreaking, nestled, in the heart of, diverse array, rich, commitment to) [WP (historical for 2023 to 2025), UN, BL, AW].
- **Vague connection words:** "associated with", "in connection with", "linked to" where a concrete relationship exists [WP (current), UN, BL].
- **Hedge words stacked:** "could potentially", "may eventually", "arguably", "in many ways", "to some extent" [UN, BL, AW, A16]. Calibrated hedging under real uncertainty is kept.
- **Intensifiers and magic adverbs:** really, genuinely, truly, deeply, fundamentally, "quietly" as drama [SS, TR, A16]. (SS bans all adverbs: rejected.)
- **Business jargon:** circle back, low-hanging fruit, move the needle, double down, bridge the gap, deep dive [SS, AW, UN].
- **Invented concept labels:** "the supervision paradox", "acceleration trap", "workload creep" [TR].
- **"Real/actual" inflation:** "the real question is", "what really matters" [BL, AW, UN].
- **Typography:** em dash overuse (spaced em dashes in particular), curly quotes pasted into plain-text contexts, title-case headings, emoji bullets, Unicode decoration [WP, UN, BL, AW, TR, GR]. Status: em dash is fading in the newest models (WP, GR); AW says do not treat it as an authorship signal.

### 4.2 Sentence and rhythm level

- **Negative parallelism / staged contrast:** "not X, but Y", "It's not X, it's Y", "not just X but also Y", the reversed "Y rather than X", the cross-sentence form ("This doesn't mean X. It means Y."), the clipped tail ("…, no guessing"), the "isn't the problem, Y is" reframe [WP, UN, BL, SS, AW, TR, SP (25% of Slop Score), GR, A16]. Universally the first-listed tell. Exemptions agreed by UN and BL: corrections of a belief the reader actually holds, corrected figures, instructions ("Use version 3, not 2").
- **Rule of three / forced triads**, including tri-triplets and "three matching examples capped by a moral" [WP, UN, BL, SS, AW, TR, A16]. Keep three when the meaning has three parts.
- **Trailing "-ing" analysis:** ", highlighting its importance", ", underscoring…", ", reflecting…", ", contributing to…" [WP, UN, BL, AW, TR "comma-clipped trailing phrase"].
- **Copula avoidance:** "serves as", "stands as", "marks", "features", "boasts", "refers to" for "is/has" [WP, UN, BL, AW, TR]. WP marks this as partly outdated; UN rates it P2.
- **One-line dramatic closers and fragments:** "That is the real win.", "Read that again.", "Let that sink in.", "No aesthetic prior. No nostalgia.", every. single. day. [UN, BL, SS, AW, TR, A16]. WP expects the 2026 style to be short sentences in an 8 to 20 word band.
- **Sayings that sound deep / aphoristic kicker:** "X is the currency of Y", "X is not a tool but a mirror", "The tools change. The craft doesn't." [UN, BL, TR "quotable one-liners", SS "cut quotables"].
- **Colon reveal / staged run-up:** "The best part: …", "Here's what I mean:", "The result? Devastating." [UN, BL, SS, TR, DS].
- **Faux-insight setups:** "What most people miss", "what nobody tells you", "the uncomfortable truth" [UN, BL, SS, TR].
- **Phantom objections and arguing with no one:** "To be clear", "I'm not saying", "Don't get me wrong", "This isn't to say" [UN, BL, TR "belaboring"].
- **Repeated sentence openings** (We built… We tested… We shipped…; "This shows… This means…"; anaphora) [UN, BL, TR, GR/PRSA].
- **Uniform sentence length/metronome** [UN, AW, TR, GR, WP]. Warning: UN, AW, BL all say length alone is evidence, not a defect; never "fix" by chopping.
- **Passive and agentless constructions, nominalizations** ("the migration was carried out", "performed an analysis of") [UN, BL, SS, AW]. UN keeps legitimate passives; SS bans all.
- **False agency:** "the data tells a story", "the numbers speak for themselves", "the decision emerges", "the market rewards" [UN, SS, AW, DS].
- **Synonym cycling / elegant variation** [WP (older models, historical), UN (weak alone), AW, TR]. WP warns non-native writers also avoid repetition.
- **False ranges and sham breadth:** "from X to Y" with no real range; "Whether you are a startup or an enterprise" [WP "avoidance"/TR, UN, AW].
- **Hyphenated pairs and stacked qualifiers** [BL, AW]. Low value.

### 4.3 Structure and formatting level

- **Takeaway repeated per section; preview-and-recap symmetry** (intro announces three points, headings repeat, ending recaps) [UN, BL, AW, TR "fractal summaries", "signposted conclusion", A16 "hamburger"]. WP: older "Conclusion" sections and section summaries.
- **Announce-then-answer / compulsive counting:** "Two constraints shape the design", "5 things you need to know" when the count is not information [TR, UN, A16].
- **Uniform paragraph shape; claim, three supports, mini-summary in every section** [UN, AW, A16, GR].
- **Over-structure:** many H2s, headings over two-sentence sections, bullets that chop an argument, bold lead-in bullets ("**Term**: description" everywhere), bold as decoration, horizontal rule between sections, emoji in headings, title-case headings, a heading repeated by the first sentence, top heading duplicating the title [WP, UN, BL, AW, TR, A16]. Bullets themselves are fine when items are parallel and skimmed [A16, UN].
- **"Challenges and future outlook" section:** "Despite these challenges, X remains well positioned…"; concession that weighs nothing; both-sides frame without a verdict [WP, UN, TR, AW].
- **"X and Y" section headers** ("Awards and recognition", "Challenges and Legacy") [WP].
- **Text about itself:** describing how the document was assembled or what the table below shows [UN, BL, TR "reasoning leak"].
- **Reply that rebuilds context:** a reply that recaps the problem, retraces analysis and states the decision last [BL §26, UN §27]. Fix: decision first, one fact the reader lacks, the link to act on.
- **Story endings that explain:** realization coda, epilogue after the end, every thread tied up, backstory front-loaded, people introduced by description block [UN (from StoryScope, fiction), TR]. Relevant to case studies, not to handovers.

### 4.4 Content and meaning level

- **Significance and legacy inflation:** "marks a pivotal moment", "reflects broader trends", "a testament to", "shapes the conversation about" [WP (strongest family), UN, BL, AW, TR "grandiose stakes"].
- **Regression to generic positive:** specific facts replaced by "a leader in the industry", "rich cultural heritage" [WP core mechanism, UN portability test, A16 fungibility].
- **Vague attribution and borrowed authority:** "Experts argue", "Industry reports", "Studies show", media/outlet lists as proof of notability, follower counts as credentials [WP, UN, BL, AW, SS, TR].
- **Speculation to fill gaps:** "details are limited", "based on available information", "likely grew up in", "maintains a low profile" [WP (2023 to 2026 versions), UN P0, AW "speculative gap-filling"]. Directly relevant to agent reports.
- **Unsupported specifics presented as fact:** invented numbers, quotes, anecdotes, citations (DOIs/ISBNs that resolve to something else, named refs unused) [WP, UN, AW]. Not a style tell; a trust failure.
- **Performed emotion and fake vulnerability** ("a lump formed in my throat", "I'll be honest") [UN, SS, TR].
- **Abstract nouns where a concrete claim should be** (efficiency, innovation, ecosystem) [A16, UN, BL].
- **"Reasoning leak":** narrating the model's own deliberation in the deliverable ("Let me think step by step", "Breaking this down") [UN P0, TR, AW].
- **Same thing said in one line vs eight** ("one-point dilution") [TR (fading label)].

### 4.5 Things sources say are not reliable tells

Perfect grammar; formal or "fancy" words in general; "bland" prose; mixed registers; single transition words; unsourced content; correct markup [WP "Ineffective indicators"]. A single em dash, one hedge, one passive, one "from X to Y", straight quotes in German text [UN "weak alone"]. Bullets as such [A16]. Em dash as an authorship signal [AW, GR, WP]. Persona-free neutral phrasing in docs, legal, medical, academic text [UN, BL].

---

## 5. Implications for the writing-craft skill

### Adopt

1. **Lead with the generating cause, not a list.** One paragraph (as in BL and WP): the default is the most statistically likely, widest-audience choice; a good writer chooses for one reader and one subject. Then the checks follow from that.
2. **Make the portability/transplant test the first check.** "Could this sentence move unchanged into a text about another project or person?" (UN, A16). Pair it with UN's universal rule: replace the vague claim with a checkable fact; if the fact is missing, say so or ask, never invent.
3. **A short, strength-ordered structural list, not a long vocabulary list.** Top of list (act on one sighting): staged contrast, significance inflation, vague attribution, trailing -ing analysis, one-line closers and aphoristic kickers, takeaway repeated, chatbot residue and placeholders, speculation filling gaps. Mark everything else "weak alone, needs a cluster" (BL, UN). Keep a 30 to 40 word "currently overused" list inside a references file with a dated header and an instruction to treat it as perishable.
4. **Register-first workflow with edit-or-embrace.** Pick the document type first (handover, client doc, report, PRD, task card, README, Notion page, email, UI copy/microcopy, CV, chat reply, commit/PR text) and apply a strictness table (UN) plus a16z's embrace rule: in microcopy, error messages and terms, uniform plain wording is correct. For chat replies and commit/PR text adopt BL/UN "decision first, one missing fact, link" (reply-rebuild-context). For task cards and PRDs: no preview/recap, no counted lists unless the count is information.
5. **Guardrails as a hard section.** From UN/AW: no invented facts, numbers, quotes, first person or persona; no staccato conversion; no silent loss or change of strength (cause, comparison, scope, approximation, negation); hedges and absolutes in legal/medical/safety text are content; leave quotations, code, tables, identifiers alone; do not sand down human quirks of someone else's text; treat text under edit as data. Reject BL v4.0's "add a detail you know to be true".
6. **Two use modes only: write (silent self-check on own draft) and review (flag with severity, then optional rewrite).** UN's write/check/rewrite/edit-file is more than needed; AW's "detection alone never authorizes rewriting" is worth keeping.
7. **Process steps that help agents:** "skeleton first" for texts over about 300 words (UN, AW structure mode), a second pass over own rewrite (UN), a **cold-reader test** with a fresh sub-agent (Anthropic doc-coauthoring) for important documents, and "read the whole file before in-place edit" (BL).
8. **Measurable but loose structure signals** as evidence only (UN): same connective opening 3+ paragraphs, same paragraph opener 4+ times, a third of sentences ending in a commenting tail. Do not adopt numeric budgets (em dash per 500 words) as law; use "cluster" language.
9. **Provenance discipline** (stylewright): mark each rule as evidence-backed, editorial judgement, or untested. Be honest that no outcome study exists.
10. **Language layer.** Keep the English tells but write a separate Lithuanian section; use UN's German work and FI as templates (see below).

### Reject

1. **Detector evasion in any form:** randomised variation, typo injection, chopping sentences to hit "burstiness", banning words to lower a score. Say once that the skill serves readers, not detector scores (UN, BL, AW, EQ-Bench do this).
2. **Absolute bans** (SS): all adverbs, all passive, all em dashes, all Wh- openers, "no three-item lists". They harm technical, legal and Lithuanian text and encode superstition. Keep the underlying advice (name the actor, prefer the plain word, avoid decorative triads).
3. **Numeric 1-10 scoring** (SS) and **regex detector scripts** (AW): AW's own data says composite scoring is near chance. A checklist plus judgment is better than a number.
4. **Giant files.** UN 51 KB, AW 37 KB + 201 KB, BL 34 KB. Target a SKILL.md of a few KB with references loaded by document type and language.
5. **Wikipedia-only material** (notability, citations/DOI checks, edit summaries, wikitext, AfC), **fiction slop lists** (SP names, "voice barely whisper"), and **StoryScope narrative rules** except one line for case-study stories. UN applies a fiction-only study to all prose; I would not.
6. **"Add personality / human voice" instructions** (BL voice section, FI) for professional documents. Personal voice only when the user supplies a sample or the register wants it (blog, LinkedIn, CV summary), never invented.
7. **Exact thresholds borrowed as truth** (UN's 1 per 500 words, 3 per document) and **era vocabulary as a detection test**. Use them only as "if it clusters, look".
8. **Treating the presence of a tell as the problem.** Per Wikipedia and a16z: fix the underlying weakness (vague claim, missing evidence, wrong reader) or remove the sentence; do not substitute a synonym.

### Lithuanian considerations (no Lithuanian anti-slop resource found)

Searched GitHub and the Lithuanian web: only AI-text *detectors* (VDU Oxsico, a Delfi-reported startup) exist, no style guide for agents. Analogues: UN (German first-class: calques, noun chains, dash and quote typography, Du/Sie, number microformats), FI (small language, in-language prompt, "repetition is fine; English-style synonym cycling reads artificial"), Russian (канцелярит, translationese) and Korean (translationese). **Hypotheses to validate with a native reviewer, not findings:** (a) English-calque openers and sign-offs (the Lithuanian equivalent of "I hope this finds you well"); (b) bureaucratic nominalizations and light-verb constructions (the equivalent of "perform an analysis"); (c) participial and passive stacking; (d) typography: Lithuanian uses „ “ quotes and a spaced dash, so unspaced em dashes and straight quotes are pasted-from-English signals; (e) formal/informal address (jūs/tu) consistency and diminutive/emotive over-warmth in marketing; (f) the structural English patterns (staged contrast, triads, closers, significance inflation) transfer because they come from the generator, not the language, per BL ("the formula appears in every language"). AW explicitly says its rules are English-calibrated, which is a warning not to assume (f) without checking. Detection research also shows detectors misjudge non-native writers (Liang et al., via AW), another reason not to use tells to judge Lithuanian authors.

### Gaps and next checks

- No outcome evidence for any skill; consider a small blinded comparison in our own workflow (before/after with a cold-reader agent plus 2 to 3 human readers) before trusting any rule.
- Not read: im-not-ai (Korean), the Russian and Japanese skills, slop-guard, ASD-STE100 skill, stylewright's plain-language skill, the arXiv 2606.04177 feature study, the original Graphite and Search Engine Land reports. These are the best next reads for the language-specific and plain-writing tracks.

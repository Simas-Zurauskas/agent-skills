# Evidence for agent-craft

Each reference file has its sources in a file of the same name here: `evidence/tools.md` backs `tools.md`. A
file repeats the reference file's section headings. Under each is a table with one row per sourced claim, in the
order the claims appear. A row gives the claim with its exact figure, the mark, the scope, the source with its
date and URL, and the saved copy: a path under `~/dev/ai/SKILLS/_research/ai-systems-v2/`, or "checked
2026-12-01" for a row carried from the first round. A path that starts with `agent-evals-harness/` is under
`~/dev/ai/SKILLS/_research/`, and all paths in `harness.md` are inside that folder. After the sections come
"Unmeasured defaults" (who recommends each), "Derived numbers" (the arithmetic) and "Left out" (findings weighed
and dropped, with the reason). The reference files carry the mark, scope and date of each rule inline, so a task
reads this folder only when a rule needs its source, two rules conflict, or the skill is being revised.

Contents: the marks, how it was checked, shelf life, where sources disagree and what reversed, checked and left
out.

## The marks

- `[measured]`: a published study or a reported measurement with numbers. When whoever measured also sells the
  thing measured, the reference file names them in the same sentence.
- `[converged]`: teams that do not share an employer report the same thing from their own systems. Two pages
  from one vendor do not converge.
- `[vendor]`: one team's guidance or account of its own models, tools or product. A model maker is the best
  source on how its models behave, and that guidance is tied to one model generation.
- `[spec]`: a published standard or law, with its edition or date. A spec says what must happen, not what
  implementations do.
- `[field]`: observed in the author's own systems, with counts, in [lessons.md](../lessons.md).
- "Unmeasured default:" opens a default that nobody has measured. It carries no mark, each file has at most
  three, and the evidence file says who recommends it.
- "abstract only" in a row's scope means only the paper's abstract was read. Such a paper supports a clause,
  never a headline rule, and the reference file says so in the sentence.

## How it was checked

**Round 1 (2026-12-01).** Every finding of the previous single evidence file was looked up in the source text by
a checker that had not done the original research: 220 separate facts, 203 found as first written, 17 corrected
to what the source says, none absent. The scope notes are part of each finding. A number quoted without its
scope is not confirmed.

**Round 2 (2026-12-11).** Nine research passes covered prompting and context, MCP and tools, frameworks,
orchestration, evals and observability, retrieval and memory, security, production and cost, and UX and
modalities. The text of every source was saved. Twenty writers each wrote one reference file and its evidence
file from the saved text. A checker that had not written the file then opened the saved copy behind every row.
The twenty checkers reported these totals (the sums are derived from their reports):

| Rows checked | Found as written | Corrected | Removed | Added |
| --- | --- | --- | --- | --- |
| 1,430 | 1,186 | 227 | 4 | 11 |

"Corrected" counts rows whose wording, scope or mark changed. Several checkers also corrected the reference
text where the row was already right and counted those separately (33 more). In a few reports the found and
corrected counts do not add up to the rows checked; the table sums each report's own figures. 115 rows say
"checked 2026-12-01" and keep their round-1 wording (counted with grep across this folder); the checkers'
reports name 109 such rows compared with the round-1 file.

An integration pass then moved findings that writers had found for other files into their owner file and
settled duplicates. It added 12 rows, each read against its saved copy, without a separate checker. The folder
holds about 1,460 rows in all (counted with grep).

**Round 3 (2026-12-28).** The Specs section of `instructions.md` was added from six sources, saved under
`sources/J/`. The writer checked its rows against the saved text; no separate checker did.

**Round 4 (2026-12-28).** Eleven rows were added on review and approval, long policies, context files, tests, and
cost defaults, from sources saved under `sources/K/`. The writer checked them against the saved text; no separate
checker did.

**Round 5 (2026-12-28).** `harness.md` was added, and `evals.md` gained the section on letting a loop improve a
prompt, skill or harness. Nine other files changed, among them the product table in `observability.md`. The
sources are saved under `~/dev/ai/SKILLS/_research/agent-evals-harness/sources/`. A checker that had not written the
text opened the saved copy behind every new or changed claim, in two passes:

| Pass | Claims checked | Found as written | Corrected | Removed |
| --- | --- | --- | --- | --- |
| First draft of `harness.md` | 51 | 19 | 31 | 1 |
| Shortened `harness.md` and the other files | 44 | 20 | 24 | 0 |

The later additions on small suites (`evals.md`, Reading a result), on labelling both versions for a judge and on time
limits were checked by their writer against the saved copies, and the simulations were rerun with separate code.
No second reader has checked them.

"Corrected" counts claims whose wording, scope or mark changed. The usual faults were a missing scope, a wrong
denominator and a comparison with the wrong arm.

## Shelf life

Models at the time of checking (2026-12): Claude Opus 5.5 and Fable 5.2, GPT-6.3 Astra, Gemini 4.

Findings about structure, verification and measurement have held across model generations. Findings about
wording and scaffolding have reversed within a year (next section). After a new model generation, re-test a
rule before relying on it, wording and scaffolding rules first.

## Where sources disagree, and what reversed

- **Multiple agents.** In 2025 the same vendors promoted subagent architectures; by late 2026 their guidance
  is one loop with skills, and subagents for context isolation, real parallelism and fresh-eyes checks. The
  planner, generator and evaluator harness that won on one model lost most of its evaluator's value on the next.
- **Emphasis.** Older guidance used MUST to make a rule prominent. Guidance for models from late 2025 on says
  emphasis causes over-application, and a wording study found the "never" form among the worst.
- **Verification instructions.** Recommended for earlier models and removed for the large Claude models from
  Opus 5 on, which over-verify when told to. Still recommended for small models and low effort (Sonnet 5.5 at
  low, Haiku 5.5) and for agents that drive a screen.
- **Giving reasons.** Vendors recommend explaining why. The wording study found no compliance gain from a reason
  on the models tested. Reasons help judgement in unforeseen cases; they do not make a rule stick.
- **Do instruction files help?** Generic and overview-style files do not. Specific content the agent cannot
  discover (new APIs, commands, rules that came from failures) does.
- **Examples.** OpenAI's reasoning guide says try zero-shot first, Anthropic keeps a few varied examples, and
  Google's guide asks for examples every time. The library uses zero to three, and Google's rule for Gemini only.
- **The checker's round cap.** The owner's field lesson capped review loops at two rounds; three of Anthropic's
  workflows stop at three. The evidence does not decide between them: two rounds, three at most, then a change
  of approach.
- **One writer or many.** Controlled studies favour one writer per working copy and coupled work in sequence.
  Anthropic merged over 30,000 changes a day in 2026-09 with no global lock, tests after merge and Claude fixing
  conflicts. Many writers work only with that infrastructure.
- **Tools added mid-run.** The earlier rule was no tools added or removed mid-run. Tool search adds tools by
  design, so the rule is append only: never change or remove a definition already sent.
- **Names or IDs.** The earlier rule put readable names in place of raw IDs. Vendor docs ask for stable
  identifiers and the MCP spec for opaque state handles, so readable names sit next to stable IDs.
- **Injection rates.** Against fixed attacks, current frontier models fail rarely per attempt (Opus 5.5: 0.1% at
  one attempt, 1.0% at fifteen; a browser agent with Anthropic's safeguards, 0.5%). An adaptive attacker reached
  11% to 55% of attempts against Opus 5.5 and over 90% against detectors and a model fine-tuned against
  injection. A rate without its attacker type and attempt count says little.
- **Separating control from untrusted data.** It cost about 7 points of task success in CaMeL (2025). In FIDES
  (2025), an information-flow planner lost nothing against a basic planner on reasoning models, and adding
  per-tool policies lowered task completion for both planners.
- **One judge or one per criterion.** One research team found a single rubric judge most consistent; later
  guidance and practitioners favour one judge per criterion because it can be calibrated and debugged.
- **Outcome or path.** Grade the outcome, and add process checks for invariants. Outcome-only grading hid
  policy violations in a customer-service benchmark.
- **First-person uncertainty.** A pre-registered study read as an abstract found "I'm not sure, but..." lowered
  over-reliance; NN/g's full text advises neutral, non-human explanation text. product-ux.md gives both and makes
  neither a rule.
- **Transcripts in a voice backend.** OpenAI's template asks the model to ask about an unclear detail; Daily's
  example has it silently correct likely errors. Both agree the backend must be told it reads a transcript.
- **Chunk size.** OpenAI's vector stores default to 800-token chunks with 400 overlap; in Chroma's study 200
  tokens with no overlap matched that recall with far fewer wasted tokens. Start at 256 to 512 tokens for
  factoid questions, about 1,024 or a page for analytical ones, and measure any default.
- **Memory stores against long context.** Context or plain search often matched dedicated memory products on
  published benchmarks; the AMA-Bench authors find memory systems ahead on chat-style benchmarks and behind on
  agent trajectories.

## Checked and left out

- A 2026 preprint on judge agreement (arXiv 2606.19544) was withdrawn by arXiv and is not used; Vercel's judge
  figures cited from it are out too.
- "A prompt tweak moved success from 30% to 80%" is a hypothetical in its source, not a result.
- "Escalate after three consecutive errors" is an example threshold in sample code, not a finding.
- Survey figures on agent security incidents from vendors selling a product are not used, nor adoption figures
  ("1 million skills published", MCP download counts) that change no decision.
- Mem0's and Zep's headline gains over other memory products: each vendor measuring its own product.
- The Dragos canary study (about two million prompts, data reaching attackers through providers): the saved
  copy is a model's extraction, not the page text, so its figures cannot be checked.
- A harness audit's "at least 28 and 20 runs": these are whole benchmark submissions, not runs per case.
- "The one Claude model Bedrock could fine-tune" and "high volume" as a condition for LoRA: not in the saved
  sources, or contradicted by them.
- OpenAI trace grading as shut down: the saved deprecation notice does not name it.
- "Churn of this kind appears across all vendors" `[converged]`: each example is one vendor's note on its own
  product.
- "Poll long work every 3 to 5 minutes": a misreading of one team's fix.
- Tran and Kiela (single agents match multi-agent systems under equal thinking budgets) and Cognition's "writes
  stay single-threaded" quote: round-1 rows whose point now rests on later, scoped rows.
- Trajectory Labs' 0 of 720 injection runs against Claude Code's auto mode: commissioned by the vendor.
- Classifier and guardrail vendors' own benchmark figures (Constitutional Classifiers++, LlamaFirewall, Lakera
  PINT, Prompt Guard 2): vendor-run, not comparable.
- A repeated-attempt curve for Opus 4.5 (4.7%, 33.6%, 63%): a secondary press source only.
- The EU marking code of practice, California SB 243 and SB 1119, Texas TRAIGA: only secondary or law-firm
  summaries were available.
- GraphRAG's earlier losses on NQ and HotpotQA and a deprecation of text-embedding-3-small: second-hand, or not
  in the saved page.
- Older-model results that newer rows supersede: RAG-MCP tool retrieval, Sonnet 4.6 and Opus 4.8 browser
  injection rates, "Let Me Speak Freely" and JSONSchemaBench on structured output.
- The Manus cache row keeps its round-1 scope: cached input was 10 times cheaper on the model it used in 2025.
  The context checker restored it; the "20 to 40 times" figure for current models is not part of that row.

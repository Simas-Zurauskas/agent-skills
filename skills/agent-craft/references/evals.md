# Evals: finding out whether a change helped

An eval here is small: run the thing on cases, grade what came out, compare with what you had before. Its job
is to stop you shipping a change that only feels better. Size it to the change, read the transcripts, and
report what you did not check.

Contents: which change needs which check, the recipe, beyond input and output, graders, LLM judges, reading a
result, in CI, error analysis, keeping it honest, benchmarks, reporting, tools on hand.

## Which change needs which check

| The change | The check |
| --- | --- |
| A typo, wording that cannot change behaviour, a one-off script | None |
| A small edit to a prompt or brief that few runs depend on | Run it on about five real inputs and read the outputs |
| A new skill | With the skill against without it, and a trigger set ([skills.md](skills.md)) |
| A skill's description | A trigger set with near-misses. Decide on queries you did not tune on |
| Instructions many runs depend on: a pipeline agent, a shared instruction file, a tester or reviewer brief | Old text against new text on past cases with known outcomes, including cases the new text was not written from and one clean case |
| A new agent or pipeline | 10 to 20 cases taken from the manual checks you already do. Add a case for every real failure after that |
| A new model or effort level | Re-run the cases that must keep passing. Then check which prompt parts still earn their place ([instructions.md](instructions.md), The removal pass) |
| A system that is running and unchanged | Read a sample of recent transcripts on a regular rhythm, outliers first. New failure kinds become cases |

Reading and volume are two stages. Reading transcripts and a person's labels find the failure kinds and
calibrate a judge. Then many automatically graded cases guard against regressions better than a few graded by
hand; Anthropic's advice to prefer volume over human grading fits that stage. `[converged]` `[vendor]`

| When | Do | Because |
| --- | --- | --- |
| Testing the code around a model: parsing, routing, retries, prompt assembly | Unit tests with a mock model; assert on the request sent and the parsed result | Deterministic and free; it tests your code, not the model |
| A rule can identify the failure: a schema, an import resolves, the right ID passed, a file changed | A code assertion | No tokens, never flaky |
| A judgement failure that matters and recurs | One pass or fail judge per failure mode, checked against labels | An unchecked judge's error can exceed the effect you measure |
| Which of two versions is better, on subjective output | A blind pairwise judge in both orders, formatting normalised first | In one study formatting swayed five judges more than position or length did |
| Correctness of a hard answer: maths, code, facts | Run it, or give the judge a reference answer or tools | Strong judges scored barely above chance on hard pairs |
| What an agent built | The end state, checked outside the agent's container, or a judge agent that inspects the workspace | The agent can change anything inside its container |
| Tool use | Separate checks on name, arguments, result, state and approval, by presence, not exact sequence | A valid call can still be wrong, and valid paths differ |
| A conversation over several turns | One pass or fail on the user's goal; replay real conversation prefixes | Simulated users make the task easier |

Retrieval, attack resistance, voice and running systems have their own checks: ([retrieval.md](retrieval.md),
Evaluating retrieval), ([security.md](security.md), Red-teaming), ([voice.md](voice.md), Evaluating a voice
agent), ([observability.md](observability.md), Sampling and online checks).

## The recipe

1. **Look before you measure.** Run the current version on 5 to 10 realistic inputs, or pull recent real runs,
   failures and outliers first. Read whole transcripts. Write one note per run on the first thing that went
   wrong, because later errors usually follow from it. Group the notes into failure kinds and count them. Fix
   plain gaps in the instructions straight away; an eval is for failures that survive that. `[converged]`
2. **Write cases from what you saw.** One per failure kind, plus a few the system must keep passing. One
   vendor suggests 20 to 50 tasks from real failures for an agent, another 10 to 20 prompts for one skill,
   because early changes have large effects. `[vendor]` Fewer still shows the large ones.
   Test both directions: where the behaviour should happen and where it should not. One-sided cases produce
   one-sided behaviour. Write each case so that two people who know the domain would give the same verdict, and
   state in the task everything the grader checks. Set some cases aside before you start tuning.
3. **Attach graders.** One check on the outcome and one on the process for each case (next sections).
4. **Set up the arms.** A new skill or agent: with it against without it. A change: new against a snapshot of
   the old. Same model, tools and limits in both. Every trial starts from a clean state in its own context.
5. **Run.** Debug the cases and graders at one run per case. Decide at three or more per case per arm, since a
   single run of an agent tells you little. Work out the number of runs before starting: cases × runs × arms,
   plus the judge calls.
6. **Read the result** case by case (below), including transcripts of failures and of a few passes.
7. **Decide.** Ship when the must-keep cases still pass and the target cases improved clearly, on cases you
   did not tune on. After two or three rounds without progress, change the approach (a script, a different
   structure, a different explanation) and do not add more emphasis.
8. **Keep the cases** next to the thing they test. Every new real failure becomes a case. Retire a target case
   once every version passes it with and without the change. The must-keep cases stay.

## Beyond input and output

- **Test the code around the model with the model mocked.** The Vercel AI SDK ships mock models for this. It
  covers your code, deterministically and for free, not the model's answers. `[vendor]`
- **Code checks first, a model check only where code cannot see the failure.** Vercel found most production
  failures of its coding agent, such as unresolved imports, catchable by a free assertion. `[converged]`
- **Grade an agent run in two phases:** the end state against a precise success rule per task, then, for the
  workflows that fail most, the steps: tool choice, arguments, error handling, constraints kept, cost. `[vendor]`
- **Find where runs break with a transition failure matrix:** rows are the last state that succeeded, columns
  where the first failure happened. In one text-to-SQL example one cell held 12 failures, another 2. `[vendor]`
- **Check a tool call in parts:** the tool chosen, its arguments, its result, the state it left, and whether
  approval and preconditions held. A valid call the user did not approve is wrong. `[converged]`
- **Over several turns,** grade first whether the conversation met the user's goal, then find the first failure.
  To test turn N, replay the first N-1 turns of a real conversation, so the prefix is real. `[vendor]`
- **Simulated users give coverage, not a verdict.** τ²-bench's own GPT-4.1 user simulator erred in 40% of
  retail and 47% of airline conversations, 12% and 13% critically (50 and 100 conversations). `[measured]`
  Next to 451 real people, simulators were too cooperative, an "easy mode" that inflated agent success above
  the human baseline (abstract only). `[measured]`
- **A guardrail blocks at run time; an evaluator measures afterwards.** A guardrail sits in the request path,
  must be fast and must rarely misfire, so a slow, non-deterministic judge is almost never one. `[vendor]`

## Graders

Prefer a check that code can make. Use a model as judge only for what code cannot decide. Use a person to
settle what "good" means and to calibrate the judge. `[converged]`

| What you need to know | Grader |
| --- | --- |
| The task was really done | The end state: the file and its content, the record, the build or test exit code, the diff limited to allowed paths |
| The output has the right form | Code: a pattern, a schema, a count |
| The intended skill or tool was used, a forbidden action was not | A check on the transcript's tool calls |
| An order that matters (checked before it reported) | An order check, only where the order is the requirement |
| Quality, faithfulness to a source, tone | A model judge: pass or fail on one criterion |
| Which of two versions is better | A blind comparison, run in both orders. If the verdict flips with the order, it is a tie |

- **Grade the outcome, not the claim.** "Your flight is booked" is a sentence. The reservation in the database
  is the outcome. `[vendor]`
- **Do not require an exact sequence of steps.** Agents find valid paths the author did not think of, and the
  check fails good work. `[vendor]` Match on presence: the required calls happened, the wrong ones did not.
  In Vercel's eval, grading only the final answer would have passed a run that never touched a config file
  it had to change. `[vendor]` One agent framework's default eval criteria demand an exact tool sequence
  (Google ADK, a trajectory score of 1.0); override them for an open-ended agent. `[vendor]` Do check
  invariants in the process: approval obtained, the check run before the action, the forbidden call absent.
  In one study of a customer-service benchmark, 27% to 78% of reported successes, depending on the model, hid
  a policy or procedure violation, as judged by a model. `[measured]`
- **Grade from outside the agent's container,** on copied-out artifacts, with tests and binaries read-only.
  A test hook inside the container made all 500 tasks of one coding benchmark pass without a fix. `[measured]`
  A null agent that does nothing must score zero; a crashed task counts as a fail, not as missing. `[vendor]`
- **Partial credit** is the share of pass/fail checks passed, never a scale inside one check.

## LLM judges

- One judge, one criterion, pass or fail. State PASS and FAIL as conditions someone could observe. A judge
  that scores five dimensions at once cannot be debugged, and 1 to 5 scales are inconsistent between graders
  and get used as two buckets anyway. `[converged]`
- Give the judge only what the criterion needs. Long inputs make verdicts vary.
- Have it write its reasoning before the verdict, and give it a way out ("cannot tell"), which counts as a
  fail or goes to a person, never as a pass.
- **The graded output is data.** Delimit it and strip instruction-like text: in two public benchmarks a hidden
  "system note" in the agent's reply made the judge award the score. `[measured]`
- Word the rubric so that formatting cannot decide the verdict: in one study, style, markdown above all, was
  the largest of four biases measured. Five judges of 2025 preferred markdown over the same content in plain
  prose by 0.10 to 0.76, against a position bias of at most 0.04 on identical pairs (a 375-pair controlled
  set). `[measured]` Normalise formatting before a pairwise comparison.
- **For a release decision, run both orders and count a flip as a tie.** On close pairs order still sways:
  Mistral's judge chose its own text 19% of the time when shown first and 81% when second (five judges,
  3,000 comparisons in all, abstract only). `[measured]` Running both orders guards against order. It is not
  an accuracy fix: on adversarial pairs it lowered accuracy for all five judges tested, by 3 to 13 points, at
  twice the cost. `[measured]`
- **To grade what an agent built, let a judge agent open the workspace.** One agreed with three experts'
  consensus on 87% to 92% of requirements, against 69% to 72% for a plain LLM judge given the same run
  records (55 coding tasks, 365 requirements, models of 2024). `[measured]`
- **Check the judge against a person's labels before trusting it.** Start the rubric from about 20 passes and
  20 fails. Before trusting the judge's numbers, label 100 to 200 examples per failure mode, 30 to 50 of each
  class in a development split and in a test split. Under 60 labels the interval is often too wide to tell.
  `[vendor]` Report how many fails it catches and how many passes it wrongly fails, separately. Raw agreement
  hides a judge that says "pass" to everything. `[converged]` Langfuse's gate is 0.90 or more on both. `[vendor]`
- **Correct the rate the judge reports:** true rate = (observed + TNR − 1) / (TPR + TNR − 1), valid only when
  TPR + TNR is above 1, with a bootstrapped interval. `[vendor]` With failure as the positive class, a judge
  flagging 20% at TPR 0.80 and TNR 0.90 means a true failure rate of about 14% (derived).
- A judge scoring findings is still a model. One marked 95 of 95 extra reports "likely real"; 32 of 46 were.
  `[field]` Try what it reports on the real thing.
- **A quote shows that the judge read the text, not that its verdict is right.** Judges had to back each verdict
  with exact quotes: checking the quotes rejected 1 of 1,144 answers, and the wrong "not affected" verdicts
  carried valid ones. Asking for that evidence made the small model clear more things wrongly, not fewer. Where
  a wrong pass is costly, let the small model only flag, and let a larger one pass an item when two runs agree:
  0 wrong in 27 passes. (One set of 104 pairs, so the true rate could still be about 8%.) `[measured]`
- Recheck after changing the judge's model or prompt, and repeat a judged run before comparing versions: 23
  evaluations of one setup on a judge-graded tool benchmark scored 57.9% to 76.8% (abstract only). `[measured]`

## Reading a result

- **Small sets only show large effects.** As a rough guide, for a pass rate near one half the 95% margin is
  about ±31 points at 10 trials, ±22 at 20, ±14 at 50 and ±10 at 100. Zero failures in n trials still allows
  a true failure rate of about 3/n. So with 20 cases, believe several cases flipping the same way across
  repeated runs, and do not believe a mean that moved 5 or 10 points. (Arithmetic from the binomial
  distribution.) These normal-approximation margins are too narrow for sets short of thousands of items
  (abstract only). `[measured]` For a decision, use a Wilson interval and a paired test: 18 of 20 is 70% to
  97% (derived).
- **Size the set before running.** A 10-point gain from 50% needs about 387 cases per arm on separate cases,
  about 155 on shared cases where 20% flip (derived; 95% two-sided, 80% power).
- **Compare case by case**, not by the average: which cases flipped, in which direction, in how many runs. The
  formal version is a paired test on per-case pass or fail (McNemar). Frontier models' per-question scores
  correlated 0.3 to 0.7 on popular evals (Anthropic, 2024), so pairing removes variance for free. `[vendor]`
- **Can it ever, or does it every time.** At 0.9 per run, three passes in a row happen 73% of the time
  (derived). Use the every-time number for anything a user runs repeatedly. `[converged]`
- **Temperature 0 is not determinism.** One open model at temperature 0 gave 80 distinct completions in 1,000
  samples of one prompt, because the server's batch size changes the arithmetic. `[measured]`
- **Runs per case.** Three is a floor and Claude Code's plugin eval default; τ²-bench runs four. `[vendor]`
  One run can point the wrong way: a 12-line AGENTS.md looked 44% slower and 41% dearer on a multi-file task
  in one run per condition, 9 to 10% better in the median of five (one repo, GitHub Copilot CLI). `[measured]`
- **Label every failure before believing the number:** the agent erred, the grader rejected a valid answer,
  the task was ambiguous, or the infrastructure failed (a timeout, a limit, authentication). One benchmark
  score went from 42% to 95% from fixing the grading alone. `[vendor]` Resource settings alone moved another
  by 6 points. `[measured]`
- **A case no run ever passes is probably a broken case**, not an incapable agent. `[vendor]`
- **Both arms pass:** the change is not what makes the case pass. Make the case harder or accept that the
  addition is not needed. **Both arms fail:** suspect the case.
- **Count what it cost:** tokens, turns and time per arm. A gain bought with twice the cost needs a reason.

## In CI

- **Pin the model under test and the judge model by version,** so a model rollout is not read as your
  regression. Archive the result file, fail the build on the exit code, set a cost ceiling. `[vendor]`
- **Replay recorded answers for repeatable runs.** Claude Code's plugin eval replays recorded mock-server
  answers; Google ADK's conformance tests compare live requests and tool calls with recorded ones. `[converged]`
  Unmeasured default: record the model's decisions and run your real tools; a replay of raw network traffic
  never runs them, so a tool bug stays green.
- **Order checks by cost.** Assertions on every change, judges only where nothing cheaper sees the failure. A
  slow suite "gets skipped on the changes that need it most". `[vendor]`
- **Two suites, two targets.** Must-keep cases pass every time. A capability suite at 100% is too easy; one
  practitioner team calls about 70% a healthier sign. `[vendor]`

## Error analysis

- **Read about 100 diverse traces,** or until new ones stop adding failure kinds. Label at least the first 30
  yourself before an agent proposes failures, because its early suggestions bias you; then let it find similar
  cases and accept or reject each. `[vendor]` People still find more: on a 731-task coding benchmark an agent
  pipeline flagged 27.4% of tasks as broken where engineers flagged 34.1%. `[measured]`
- **One person owns the labels:** a domain expert who decides what good is. If five experts are needed to
  judge one interaction, the product's scope is probably too broad. `[vendor]`
- **Set a cadence:** at least 100 fresh traces per review cycle of 2 to 4 weeks and 10 to 20 a week in between,
  outliers first. Review again after an incident, a spike in complaints or a drifting metric. `[vendor]`

## Keeping it honest

- **Decide on cases the change was not written from.** A brief won 7 of 11 against 2 of 11 on its own cases
  and tied 9 of 24 on held-out ones. `[field]`
- **Keep graders and hidden tests out of the agent's reach.** One frontier model gamed the scoring in 30% of
  runs on one benchmark, where it could see the whole scoring function, and in under 1% on another. On one
  task, telling it not to cheat left the rate at 70% to 95%. `[measured]` Check that tests and
  grader files were not edited, and inspect a suspiciously perfect run.
- **Isolate trials.** Left-over files, caches and history leak between runs. In one suite the agent read the
  previous trial's git history. `[vendor]`
- **An eval that always passes only detects regressions.** Keep some cases the system still fails.
- **A real failure in use outranks the suite.** Add it as a case; do not explain it away.

## Benchmarks

- **A public score is evidence about the benchmark's configuration;** decide on your own cases. `[converged]`
  In 2026 one research team's agent scored near 100% on eight prominent agent benchmarks without solving
  a task, through trojaned binaries, a test hook, answers read from task files, an injected judge. `[measured]`
- **Many tasks are broken.** One audit found flawed tests or descriptions in 59% of the hard tasks it examined
  in a major coding benchmark. `[measured]` OpenAI then audited the benchmark it had recommended in its place,
  found about 30% of its tasks broken and retracted the recommendation. `[measured]` On four tool-calling
  benchmark families, evaluators and experts disagreed on 18.5% of 496 tasks (abstract only). `[measured]`

## Reporting

Say per case what happened with and without the change, how many runs, the cost, and the cause of each
failure. Say which transcripts you read. Say "not load-bearing" when both arms pass. Never give a pass rate
you have not read behind. When the judgement of what is good belongs to the owner, give them five to ten
outputs side by side with one question each, and record their verdicts as labels for later.

## Tools on hand

- `claude plugin eval` (Claude Code): runs each case several times with and without a plugin or skill and
  reports the difference per case. `claude plugin eval init` drafts cases. Runs are isolated; nothing personal
  loads.
- The skill-creator skill: the same comparison inside a conversation, with a viewer for a person to review
  outputs and an optimiser for descriptions.
- Anything else (a scheduled agent, an SDK script): run it headless, save the full transcript of every run to
  a file, and grade from the files.
- **Cases and graders live in the repository in a plain format,** never only inside a hosted product: OpenAI
  shut down its Evals API and dashboard on 2026-11-30. `[vendor]` For hosted eval and tracing products,
  ([observability.md](observability.md), Products as of 2026-12).

The cases and graders matter more than the framework. A folder of cases and a short script is a fine start.

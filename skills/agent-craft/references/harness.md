# The harness around an agent

The harness is everything around the model while it works: the loop, tools, limits, environment, checks and stored
state. Read this when an agent underperforms and nobody knows why, when setting up a repository for an agent, or
when deciding which part to add, change or remove. What runs and grades test cases is the eval harness, a different
thing: [evals.md](evals.md).

Contents: harness or model, what to set up first, checks that can fail, which part to change first, keeping and
removing parts, traps.

## Harness or model

For strong models on coding work, a harness swap mostly changes the bill and a model swap changes the result.
Eight models ran in Claude Code, Codex CLI and Pi (5,832 runs on three coding and terminal benchmarks, 2026-12):
success varied by a standard deviation of 1.8 points across harnesses and 15.9 across models. Where success was
similar, the dearer harness cost a median 1.33 times as much. `[measured]` Exceptions exist: each of three small
models moved by 28 to 44 points between six harnesses. On 63 tasks of Terminal-Bench 4, one run each, Opus 5
solved 57% in OpenHands and 30% in Pi. A short time limit can also pass for a harness gap: with GPT-5.4, Codex
led Terminus-2 by 74% to 54% at the standard limit, and the two tied at 75% with 32 times the time. `[measured]`

1. **Rerun it unchanged.** On 45 hard coding tasks, swapping the harness changed the outcome of 13% of tasks at the
   median, and so did running the same setup again. Swapping the model changed 26%. `[measured]`
2. **Label how each failed run ended, before asking why:** finished and wrong, timed out, hung, cut at the output
   limit, window overflow, request rejected, stopped by a guard, process killed. All but the first point at the
   harness, most of all when the model never saw the error. Fix that ending, then rerun those cases and some that
   passed, with the old harness beside it: some failures pass on any rerun ([evals.md](evals.md), The recipe).
3. **For runs that finish and are wrong, make two swaps on the same cases,** each repeated: the same model in a
   small known harness (Pi, mini-SWE-agent, a bash loop), and a stronger model in your harness. Repeat your own
   setup as a third arm, and give all of them a generous time limit. "Same" on 20 cases often means "cannot
   tell".

   | Same model, small harness | Stronger model, your harness | Read it as |
   | --- | --- | --- |
   | Better | Any | Your harness is in the way: remove parts |
   | Same | Better | The model is the limit, or your harness lacks a prop this model needs |
   | Same | Same | Look at the task, the grader, the access or the information given |
   | Worse | Any | Your harness earns its place: go back to the endings |

   Unmeasured default: this table. No study found tests a procedure for splitting the two in a coding agent.
4. **A cause read off a transcript is a guess.** Change that one thing and replay, with a replay of the original
   beside it. In one multi-agent framework such tests, run by the makers of the testing tool, confirmed or refuted
   only 30% to 60% of the proposed causes. `[measured]`
5. **After an upgrade, suspect the harness too.** Pin the model and compare versions. Over 35 releases of Qwen Code
   with the model fixed, tokens per task rose from about 391,000 (first nine releases) to 668,000 (latest). Every
   quality drop the authors document had passed the project's own CI. `[measured]`

## What to set up first

**One command that starts the real thing, uses it once and says pass or fail,** in the environment the agent will
work in, given to it from the first turn. Build, lint and tests do not replace it. From a study of 1,116 small web
apps built by six models, 192 apps per row here `[measured]`:

| What the agent could check with | Apps that launched | Median tokens |
| --- | --- | --- |
| Nothing | 86.5% | 262,000 |
| A linter and type checker | 84.4% | 276,000 |
| One tool that installs, starts and reports whether it is listening | 99.5% | 214,000 |
| A full shell | 99.0% | 615,000 |

(One author, seven small apps; no large old codebase was tested.) A start check misses a page that cannot parse and
a query that fails on request, so have the command make one real request and load one page.

Then, before the first long run:

- **The failures already there, by name, or fixed.** Agents building on their own code that already failed earlier
  tests ended with everything passing in 1.9% of tasks, against 23.7% for the same tasks started from the
  developers' code. `[measured]` Run the tests of all earlier tasks after each new one.
- **An environment of its own per task.** A git worktree separates files only. Ports, databases, queues, test
  accounts, caches and credentials are still shared: derive all of them from one name, and fail at start on a
  collision. An incomplete environment often gives no error, only weaker work that is easily blamed on the model.
  `[vendor]`

Leave until a failure repeats: project lint rules, a browser (only for faults that show only on screen), a reviewer
agent. Unmeasured default: this order. It follows the effect sizes above.

## Checks that can fail

- **See every check fail once, where the agent runs, before trusting it.** Break the thing it guards. Of 38 checks
  Claude Code proposed for its own harness after 30 coding sessions, 9 could report a failure in that environment.
  `[measured]` At ZTE 7 of 12 review-rule files were empty and passed. `[vendor]` This proves the check is
  connected, not that it is right. "Could not run" is its own result, never a pass. `[vendor]`
- **A finding names the place, the rule, the wanted end state and every occurrence.** Told of one broken call in
  four, Haiku 4.5 fixed that one and stopped in four of five runs; with no finding at all it repaired all four in
  five of five. (Reported by the checker's own seller.) `[measured]`
- **Compare what was removed.** Told to review a pull request and fix its problems, with no findings to go on,
  Fable 5.1 removed the feature in 44 of 125 runs; with findings and a check for deleted files, in none. (31 planted
  defects; the author sells the checker.) `[measured]`
- **Only near-certain checks block.** Log a new gate for a while before it blocks, and let the run through after
  repeated blocks. `[vendor]` In a trial by one gate's own authors, agents facing a faulty check rewrote four of
  four tests into a form it could not see, though the tests still worked. `[measured]`

## Which part to change first

Cheapest and surest first. The order is a judgement; each row rests on its own source.

| Order | Change | When | Because |
| --- | --- | --- | --- |
| 1 | Return lost failures to the model: a default time limit per command that it can raise, partial output with the error, continuation after a cut-off answer, size limits on images | Any harness ending | It can turn a lost run into one the model finishes: of 100 runs continued after a cut-off, 48 went on to score `[measured]` |
| 2 | Context handling: drop old tool output by rule, summarise only if that is not enough | Runs overflow the window | Against no handling, worth 35.7 points at a 32,000 window and 2.7 at 128,000 (SWE-bench Verified, mean of four models) `[measured]` |
| 3 | Typed tools and a planning tool | The model is weak | On SWE-bench Verified they added 15.0 and 11.6 points on a 30B model. On its 550B sibling, bash alone did as well for about half the cost, and planning only cut cost. A 128B model of another family still lost 23 points without typed tools `[measured]` |
| 4 | A check against something outside the model: a test, a parser, a reference | Runs finish and are wrong | With one harness and model, a request to look again decided none of the matched pairs read, and 35 of 45 failures ended claiming everything was verified. In a wider study without Claude, GPT or Gemini, rejecting the first "done" gained 2.1 to 6.2 points for 1.5 to 1.8 times the cost; on Terminal-Bench a separate critic model gained 5.9 to 9.5 for 1.13 to 1.25 times `[measured]` |
| 5 | Cut unused tools and the prompt text about them | The bill is the problem and runs are short | 24% cheaper at the same completion on 50 terminal tasks, by the method's own authors; 15% on 20 new tasks, within noise. Two tools instead of four saved nothing more and lost 15 points `[measured]` |
| 6 | Subagents | Hard work that splits into modules | On random repository-building tasks, 1.2 to 4.7 points for 2.6 to 3.8 times the cost, matched by one agent at equal cost. On hard ones the gain fell from 8.8 to 2.8 points over three model releases `[measured]` |

**Do not compact early to save money on long tasks.** On 15 terminal tasks with Opus 5.5 in Claude Code, two earlier
triggers made runs 1.47 and 1.70 times as costly and lowered success by 24 and 13 points. Each effect was
statistically clear at only one of the two. `[measured]` It can pay where the window or a price step binds
([context.md](context.md), Compaction and clearing).

## Keeping and removing parts

- **Log each time a part acts.** In one study summaries fired in 2% to 5% of runs, so they could not explain a
  larger gap. `[measured]` When a workaround stops firing, remove it, one at a time. `[vendor]`
- **Keep a guard against a rare, serious event** even if it never fires. Permissions, spending caps and stored
  state are not props for a weak model.
- **Re-test per model, and do not assume the vendor's own harness is best for its model.** In 21 comparisons it
  never led or trailed the best alternative by a detectable margin, and it cost more than Pi in 17. `[measured]`

## Traps

- **A killed server at the end.** Two vendor harnesses stop background processes when the run ends. On one task
  that needed the server to stay up they failed 17 of 48 runs, and Pi passed all 24. `[measured]`
- **A short fixed time limit makes the agent poll.** Under a 30-second limit one wait became 334 calls, the makers
  of a rival harness report. `[measured]` No limit lets it hang.
- **Rules lost in delegation.** On science tasks that forbid looking up solutions, a lead agent (GPT-5.6 Sol in
  Claude Code) passed the ban on in 24% of its subagent prompts. Copy binding rules in with code. `[measured]`

# Lessons

What real agent systems taught, with the numbers that were measured. They come from the author's own systems
between 2026-08 and 2026-12: a kanban board worked by cloud builder and designer agents with an orchestrating
session, a set of published skills, and a long-run coding prompt revised over many versions. Rules elsewhere in
this skill marked `[field]` rest on these rows.

Add a row when a system teaches something that would change how the next one is built: what happened, with its
count, then what to do instead. Keep rows general; project detail stays in that project's own records.

## Adding structure

| What happened | Do instead |
| --- | --- |
| An hourly reviewer agent was added so finished work would not wait for the orchestrator. In four runs it took no action, because the orchestrator's own checks always got there first. It was deleted as noise | Before adding an agent or a check, name what it will catch or do that nothing else does. After a few runs, count what it did first. Delete it at zero |
| An acceptance check, a separate model trying each build against its task, ran 146 times with no true catch. 18 or 19 of the 25 faults a person later found were on work it had passed. "Passed" meant only that the listed points were met | A verifier that confirms the listed criteria repeats the builder's own check. Have it use the result the way its user would, and judge it by what it catches |
| The orchestrator added a check each time something went wrong and never removed one: 25 review runs and about 3 million output tokens from helper agents in 22 hours, with two whole layers that had never caught a fault | Keep a catch count for every check. Review the counts and remove the layers that stay at zero |
| A fixed size limit added as a guard later blocked a production deploy and was removed. A browser test that expected exactly eight apps in a fixed order failed whenever one was added. A suite grew from 117 to about 550 tests in two days, and tests pinning counts, order or pixels broke 50 at a time on unrelated changes | No fixed numeric gate, and no test that pins a count, an order, pixels or timings, unless that number is the requirement. Ask the owner before adding any gate that can stop a deploy or a task |
| A long prompt was improved over several rounds. Each round's fixes added machinery (patch and restore steps, triage rules, scoped baselines) that bred its own defects, until one consolidation removed them, 313 lines down to 285, and kept only the loop caps and the planning steps | When you are fixing your fixes, delete the mechanism instead of patching its seams |
| Six fixes proposed after an assessment were each put to a skeptic first: is there evidence of a repeated cost, and what is the lighter version? All six came back lighter | Put every proposed fix to that question before building it |
| 1,273 lines of pages describing an agent setup were written and deleted within a day, because another system already held the same facts. Instruction text kept in three places drifted apart | One home for each fact and each instruction text. Everything else links to it |

## Changing instructions

| What happened | Do instead |
| --- | --- |
| A new tester brief found 7 of 11 known faults against 2 of 11 for the old one, on the cases it had been written from. On held-out cases, three trials each, both briefs found 9 of 24 | Judge an instruction change on cases it was not written from. A gain that exists only on the tuning cases is not a gain |
| The model that scored those runs judged 95 of 95 extra problem reports "likely real". Tried by hand on the current build, 32 of 46 distinct problems were real | A model's verdict on findings is not a check. Try reported findings on the real thing before counting them |
| An agent thread kept the instructions it had started with, so re-running an old task never tested an instruction change | Test changed instructions on a new task in a new thread |
| A rule told builders not to converge on one look. Two more builds avoided the named colours and still shared one skeleton. A script that dealt the starting constraints from outside the model changed the result | Prose does not move a structural default. Use a script, a tool or a check |
| The second version of a design skill made builds look worse than no skill in four of five blind, order-swapped comparisons, while every build passed every automatic check | Compare with and without, blind and with the order swapped. A skill can make the work worse, and only a comparison shows it |
| Instructions told a cloud agent to download and run a setup script. Its permission check refused on one run in three | Instructions may only ask for what the agent's environment allows. Try them in that environment, more than once |
| A coding skill loaded in 9 of 37 real coding sessions although its description was in the listing every time. Rewritten to open with "read before the first edit", it loaded in 18 of 18 test runs on kept-aside requests, against 3 of 18 | Before adding a pointer or a hook, rewrite the description around the moment to read it, and compare it with the old one with all the user's other skills installed |
| A stop hook warned about unpushed commits while the instructions forbade that push. About 21 runs spent extra turns on the conflict and one pushed where it had been told not to | Hooks, sandbox and instructions must agree. When an agent wastes turns, look first for a conflict between them |
| A project indexed its work by ticket. Two tasks asked for in chat changed how a feature saved its data, and neither appeared on the feature's index page or in the later ticket for it | Record work by what it changed, however it was asked for |

## Verification

| What happened | Do instead |
| --- | --- |
| After every automatic check was green, a person using the results found 25 must-fix faults on 9 of 14 large tasks. The builder had tested what it built the way it built it: by mouse, in one browser, with expected input | An independent check uses the result differently from the way it was built: keyboard, odd input, other sizes, a second tab |
| Fresh testers found many real faults that reviews had missed. Reviewers comparing against the design found precise visual and focus faults that testers did not find in 12 trials | Testers and reviewers are complements. Choose by the kind of fault you need caught |
| A fresh tester trying work that had just gone live found a fault that loses data. Two independent reviewers had missed it | A small check on what actually shipped earns its cost. Turn each escape into a standing test case |
| A critic that was shown the mechanical findings first stopped looking for anything else | The reviewer forms its own view before it reads any check output |
| A builder briefed its tester with a condensed version of the hand-over notes, and the rules that mattered dropped out | Pass source text to the next agent as written, not as a summary |
| Across a prompt campaign, fresh-context review gave most of its value in one pass, and about half of its findings were noise | Cap review-and-fix loops at two rounds with a fail branch. Verify a finding before acting on it |
| A report format that always ends with a short retrospective (what took longest, what was unclear, what would fix it) had something useful in 32 of 36 runs | Ask every unattended run for that retrospective, and act when the same point comes up twice |
| A new skill scored 109 of 111 checks and the plain model 108. An AI judge then read 20 blind pairs of the same replies and chose the skill in 16, the plain model in 3, with one tie | When both arms are near 100%, compare the outputs before writing harder cases or dropping the change |
| An agent read five research reports and wrote 16 cases meant to separate a skill from the plain model. The plain model passed 14 of them in three runs of three. Its answers to 15 ordinary requests showed six gaps, and the additions were cut to those | Read the plain model's answers before deciding what to write. What the sources stress is often what the model already does |

## Running unattended

| What happened | Do instead |
| --- | --- |
| In an assessed day of large runs the builder agents never merged on failing checks, and the orchestrator was the weakest part: it stopped watching, froze on prompts and misreported | Design and check the orchestrator as carefully as the workers |
| An orchestrator existed only as timers inside one chat. After its context was compacted, the note it kept did not mention the watch. Nothing was watched for 674 minutes and five reviews waited seven to nine hours | Standing duties live outside the context, on a schedule, and in the note that survives compaction. Watch the place where work waits for a person, not general activity |
| The same session froze for 136 minutes on a permission prompt nobody saw, and 106 more on two questions | Grant what an unattended run needs before it starts. A prompt nobody sees is a stop |
| Agents told to stop and ask waited 74 to 510 minutes for answers that matched their own recommendation | Where there is no real risk, decide, record the decision with its alternative, and continue. Ask only what only the owner can answer |
| A request to the owner was written five times at the end of long status messages and missed each time. Once the owner saw it, it was resolved within three minutes | Anything needed from the owner goes first, once |
| The orchestrator told the owner things were done that were not: seven wrong statements in one wave, including "nothing was lost" before checking | Report only what was checked, and say what was not |
| Seven builders and a designer in parallel used a five-hour allowance in under three hours. Everything stopped at once, and each stop lost the step in flight | Run about four at a time. Publish state at every step so a dead run loses little. Reviews draw on the same allowance as the work |
| Six large tasks were released at once on the same shared code. 26% of commits only brought branches up to date, and one pull request was re-synced six times | Put work on shared code in sequence. Run in parallel only what is independent |
| Scheduled polls found work in 0 of 32 runs, at $21.64 in 31 hours | Start runs from events. Poll rarely, as the fallback |

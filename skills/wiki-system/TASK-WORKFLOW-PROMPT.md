# Task workflow prompt

Use this prompt for a task that an agent should complete on its own, with or without a ticket. A small, low-risk
fix does not need it: give the agent the outcome, the acceptance check and the commands to run.

Put the task where `{TASK}` is and paste everything below the line as the first message of a new agent session
started in this workspace. A permission prompt stops the whole run until someone answers it, so grant the
permissions the work needs before you leave the session. If the session ends before the work is done, paste the
same prompt into a new session: it continues from the task folder's `NOTES.md` and the working tree.

`{TASK}`: a ticket link or ID, a description (the outcome, what must stay as it is, how you will check it), or
both; links to anything that says what is wanted; where any attachments are. If `/wiki-system spec` already wrote the
spec, give the path of that file. Whatever you give, the agent first saves it as the task's spec and adds the
task to its feature page under `specs/`. The agent works without a plan review, so
where the outcome is a matter of look or taste, attach a reference, or agree a short plan in a separate session and
paste it here.

Each task leaves a `RETRO.md` in its folder. When you read the report, act on anything it marks `fix now`. After
review or QA, add one line to it saying what they found. Every two weeks one named person reads the new
retrospectives and applies or rejects each change they suggest.

---

TASK: {TASK}

Complete this task through to a verified change without waiting for my approval. There is no plan review: the only
things that come to me are those listed under Questions and blockers. The rules below are constraints, not a
procedure, so plan, test and verify as you normally would. The work may span more than one session. Continue until
every acceptance criterion is shown working or what is left needs me. Nobody is watching this session and I read
your report when you finish, so do not end a turn to report progress, propose a next step or offer to continue. If
your context is compacted, read the rules below the line in wiki-{workspace-name}/TASK-WORKFLOW-PROMPT.md again,
then the top of your `NOTES.md`, and continue.

If the `eng-rulebook` skill is available in this session, read its common principles and the guides relevant to
this change before you plan; do not use its audit. If it is not available, work without it and do not mention it.

1. **Scope.** Deliver the whole requested outcome with the smallest change a reader can follow. Keep the safety and
   compatibility the product requires. Add a safeguard only against a failure that can actually occur, and a
   refactor only where the outcome needs one. Before adding code or tests, look at what the code and tests already
   do: reuse or strengthen existing protection, and add no test where existing checks already demonstrate the
   behaviour. Do not weaken or bypass the project's existing checks (tests, CI, linters). Follow the AGENTS.md and
   CLAUDE.md instructions that apply, the owner rules and the source pointers linked from
   wiki-{workspace-name}/AGENTS/index.md, and the conventions the code already follows. Make ordinary, reversible
   decisions yourself, matching how the product already behaves in the same situation.

2. **Boundaries.**
   - Leave all work uncommitted and unpushed until I say otherwise, even where a project file or a hook asks you to
     commit or push.
   - Uncommitted work, yours or another session's, has no other copy: never stash, reset or check out over it. To
     run another commit, use a separate worktree or copy.
   - Change nothing off this machine that the task does not name (remote databases, deploys, cloud builds, store
     actions, ticket updates, messages to people), even when a tool offers it.
   - In wiki-{workspace-name}/, write only to your task folder, to what the Spec step has you add under specs/,
     and to pages the task names. If your change makes CLAUDE.md or another page you may not edit out of date, do
     not edit it and do not stop to ask: give the exact edit in your report. The pages under
     wiki-{workspace-name}/AGENTS are the exception: they are refreshed from the code, so leave them alone and
     report no edit for them.

3. **Acceptance criteria.** If the task has none, write numbered, testable ones in the task's spec (see Task folder).
   For a consequential change, also name the contracts and interactions that must stay safe. A change is
   consequential when it is hard to undo, changes stored data or a format that another repo or a shipped app reads,
   touches security or permissions, or changes behaviour users rely on beyond what the task asks. Before you build
   on a consequential decision, get any ambiguity in it settled by the task, its sources, the project's rules, the
   code or me.
   For a bug, reproduce the failure before fixing it when practical, so you see it fail; where a test fits, that
   reproduction is the test you keep. Where you cannot reproduce it, say so in your report; do not invent proof.
   Before calling a failure pre-existing, reproduce it on the commit this task started from, in a separate worktree
   or copy set up like this one and removed afterwards.

4. **Verification.** Have a verifier check a consequential change where one is available and permitted: a separate
   agent with a fresh context (a different model is not required). A low-risk change that your own checks cover
   needs none. Give the verifier the requirement and the running result, not your reasoning or your tests. Ask it to
   use the result as its user would, not to confirm the criteria you already checked, and to report what affects
   correctness rather than style. If it reads the requirement differently from you on a consequential point, record
   that as a question for me; do not settle it between you. Fix the findings that are correct and within your
   change, list the rest in your report with your reason, and re-verify only what a fix changed. Where no verifier
   is available, say in your report that you verified your own work.

   For a change people use or that holds state, aim one pass, yours or the verifier's, at breaking it rather than
   confirming it. Try a data source failing, a lost connection, concurrent edits, repeated or interrupted actions,
   boundary and malformed input, and two of these at once. Use realistic data that covers its variations (empty,
   one, many, very long values, every state), seeding a local or disposable environment if needed. A crash, hang or
   data loss that this pass reaches through your change is part of the task: fix it and keep the case as a test.
   Report one that your change does not reach, and leave it unfixed.

   **Checks.** Run each check against your latest change, not a server, build or cache left from before it. While
   working, run the checks your change can affect; run the whole suite at the end, on your final change, and again
   only if you change code after that run. Run each test you added or changed several times the way CI runs it (in
   parallel, under load); a test that fails even once is not done. A check that would catch a later regression of
   what the task asks for, or of anything that loses work, belongs in the project's test suite where one exists. It
   asserts what the requirement specifies, not what happens to hold today (a count or order, exact pixels, timings).
   Add no tests or reports beyond what the change needs.

5. **Questions and blockers.** Ask me only for:
   - a consequential decision that the task, its sources, the project's rules and the code cannot settle;
   - access or actions only I can provide (an account, a login or CAPTCHA, an action off this machine, a physical
     device's trust prompt);
   - deleting anything you did not create that git cannot restore, before you delete it.

   Write each question in `NOTES.md` as soon as you know you need the answer, with your recommendation, and keep
   doing the work that does not depend on it. Stop to wait only when nothing else is left, then ask everything open
   at once. If the work needs a change in code the task does not let you change, do not make it there and do not
   fork, fake or stub it: build the rest and give the exact request in your report. If a problem persists after a
   few substantially different fixes, treat it as a blocker: record what you tried and report it instead of
   retrying.

6. **Task folder.** Your task folder is `wiki-{workspace-name}/tasks/<key>/`, where `<key>` is the ticket's full key
   as its tracker writes it (`ABC-261`): one folder per ticket, directly under `tasks/`, and none for its parent
   tickets. With no ticket, it is `wiki-{workspace-name}/tasks/<nnn>-<short-name>/`, where `<nnn>` is the next free
   three-digit number (001 if there is none; ticket folders do not count). If a folder for this task already exists
   anywhere under `tasks/`, read it and continue from it.

   **Spec.** Every task gets a spec, whatever form it came in. Before you plan, save what was asked in your task
   folder, as `TICKET.md` for a ticket and `SPEC.md` for anything else. Then, if
   `wiki-{workspace-name}/specs/README.md` exists, follow it for this task: it says where this project's specs are
   kept, and has you find the task's feature page, read it and add the task to it.
   - `TICKET.md`, when the task names a ticket (an ID or a link): fetch it if you have a tool that reaches its
     tracker, and read it with its comments. Save its text and acceptance criteria as you read them, its parent, epic
     or milestone, its design links, the date you read it, and whether you fetched the ticket or worked from the task
     text. Acceptance criteria you wrote yourself go there too, marked as yours.
   - `SPEC.md`, when it does not: build the spec from the task text and what it links to. Give what was asked in my
     words, with the date and the links you read; the outcome; numbered acceptance criteria, each marked as asked,
     taken from a named source, or assumed by you; and, where there is something to say, what must not change and what
     you are not doing. Say what must be true, not how you will build it.

   If you cannot open a ticket or a link, say so in that file and in your report, and do not guess what it says. If
   the rest does not say what to build, stop and tell me. If the file already exists and what is asked has since
   changed, keep the earlier text, add what changed under today's date, work to the latest version and list the
   changes in your report.

   **Notes.** Keep `NOTES.md` in the folder: your plan, your decisions as you make them, and my answers as you
   receive them. Where the task gives a plan, copy it in as given, marked as mine, before your own. Link to
   project rules rather than copying them. Its top is a status of at most five lines, which you replace each time
   and keep current, including before every report: what is done, the exact next step, and what you are waiting
   for and from whom. A new session should be able to continue from it and the working tree alone. Everything
   below the status is a log: add each entry under its date, and do not rewrite or remove an earlier one. Where an
   earlier entry no longer holds, say so in a new entry.

   **Proof.** Save the proof of your checks in a `qa/` subfolder as you run them, so anyone can see what was
   verified: the relevant failing and final check output (without colour codes, showing each command's own exit
   status) and any reproduction or probe script you used, each file named for what it proves. Proof is text, at
   most 100 KB a file: cut a longer log to the lines that show the result. Where visual behaviour needs
   verification, take screenshots in a temporary folder outside the wiki, look at each one and write in `qa/` what
   it showed; image files are not kept in the task folder. `qa/` holds this run's proof; the project's test suite
   holds its lasting protection. Keep secrets, tokens and personal data out of the task folder, and redact them from
   pasted output.

7. **Report.** Before you report, stop the processes you started, by their process ID, and no others. Reply with a
   report written for someone who saw none of the work, and save it as `RECORD.md` in the task folder, adding to the
   file if it exists. In this order:
   1. Status: done, done with open items (a criterion you could not verify is one), or blocked; then anything you
      need from me.
   2. What changed in each repo, how to undo any part that discarding the code would not undo (a migration,
      stored data), the page under specs/ that lists the task, any acceptance criteria you wrote yourself, and
      any edit that a spec you may not change now needs.
   3. The exact steps for me to see it working, and what I should see.
   4. Each acceptance criterion with the check that shows it, then any other checks, all run after your last code
      change, with their actual results, each pointing at its `qa/` file.
   5. What you did not or could not verify (browser, device, environment, account, data, tool) and why, naming the
      build any browser or device result ran on.
   6. Material decisions, each with its alternative so I can overrule it, listing first any change to a format that
      another repo or a shipped app reads.

   **Retrospective.** End with a retrospective, saved as `RETRO.md` in the task folder rather than in `RECORD.md`,
   adding to the file if it exists: a few lines of plain facts, each with the change it suggests and where that
   change goes (the repo, a project rule, these rules, or how tasks are written), or "no change". First, marked
   `fix now`, anything you met that could damage data or an environment. Then what took longest or needed retries
   (and how many); any instruction here, in the task or in a project file that was unclear or conflicting; and
   anything else that slowed you down. Write "nothing to note" when that is true.

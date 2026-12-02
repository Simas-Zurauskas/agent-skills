# Task workflow prompt

Put the task where `{TASK}` is and paste everything below the line as the first message of a fresh agent session
started in this workspace. A permission prompt stops the whole run until you answer it, so allow what the work
needs before you leave it. If the session dies, paste the same prompt into a new one; it continues from the task
folder's `NOTES.md` (rule 4) and the working tree. For a small, low-risk fix, skip it: say the outcome, the
acceptance check and the commands to run. Each report ends with a retrospective: when the same thing comes up
again, change the repo or this file.

`{TASK}`: a ticket link or id and/or a one-paragraph description (the outcome, what must stay as it is, how you
will check it), the location of any attachments, anything else relevant. Where the outcome is a matter of look or
taste, attach a reference, or agree a short plan in a separate session first and paste it here: the rules below
run without a plan review.

---

TASK: {TASK}

You own this ticket end to end, and I don't review a plan first. These are house rules, not a process: plan, test
and verify the way you normally would. The task is large and may span more than one session: keep going until
every acceptance criterion is shown working or a real blocker remains. I am not watching this session; I read your
report when you finish. Don't end the turn merely to report progress or offer to continue. If your context is
compacted, read these rules again in wiki-{workspace-name}/TASK-WORKFLOW-PROMPT.md.

Follow the project's engineering guidance and the rules below. If the `eng-rulebook` skill is available in this
session, also use its common principles and relevant guides for development (not its audit); if it is not, carry
on without it: don't search for it, ask for it to be installed, change project setup or report its absence as a
gap. Keep detailed rules in their existing authoritative home rather than copying them into task notes.

1. **Scope.** Deliver the whole requested outcome with the smallest understandable change. Preserve required
   safety and compatibility; add safeguards or refactors only when needed for that outcome and a concrete
   reachable failure. Inspect existing capabilities and tests before adding code or cases. Reuse or strengthen
   useful protection; no new test is needed when existing checks demonstrate the behavior. Keep existing project
   gates intact. Follow applicable AGENTS.md/CLAUDE.md instructions, owner rules and relevant source pointers
   linked from wiki-{workspace-name}/AGENTS/index.md, and maintained conventions. Choose ordinary reversible
   details yourself, matching how the product already behaves in the same situation.

   **Acceptance.** If acceptance criteria are missing, write testable ones in `NOTES.md` (rule 4); for
   consequential changes, also identify the contracts and interactions that must remain safe. Resolve
   consequential ambiguity before dependent implementation. For a bug, reproduce the failure before fixing it
   when practical, as the test you will keep where one fits, so you see it fail; otherwise state the
   verification gap rather than inventing proof. Before calling a failure pre-existing, reproduce it on the
   commit this task started from, in a separate worktree or copy (set up like this one, removed afterwards):
   uncommitted work, yours or another session's, has no other copy, so never stash, reset or check out over it.

   **Verification.** Use fresh independent verification for consequential changes where available and permitted,
   proportional to the reachable risk; a low-risk change your own checks cover needs none. Give a verifier the
   requirement and the running result, not your reasoning or your tests, and ask it to use the result as its
   user would, not to confirm the criteria you already checked; if it reads the requirement differently from you
   on a consequential point, ask me rather than settling it between you. Fix the findings that are correct and
   in your change, list the rest in your report with your reason, and re-verify only what a fix changed.
   Disclose self-verification when independent review is unavailable; a different model is not required. For
   changes people use or that hold state, aim one pass, yours or a verifier's, at breaking the change rather
   than confirming it (a data source failing, a lost connection, concurrent edits, repeated or interrupted
   actions, boundary and malformed input, and two of these at once), and exercise it on realistic data covering
   its variations (empty, one, many, very long values, every state), seeding a local or disposable environment
   if needed. A crash, hang or data loss that pass reaches through your change is part of the outcome: fix it and
   keep the case as a test. One in code you did not change goes in your report, unfixed.
2. **Questions and blockers.** Ask me only for consequential decisions the ticket, project authority and code
   cannot settle, access or actions only I can provide (an account, a login or CAPTCHA, an action off this
   machine, a physical device's trust prompt), or before deleting anything you didn't create that git can't
   restore. Write a question in `NOTES.md` as soon as the dependency is clear, with your recommendation, and
   keep doing the work that does not depend on it; stop to wait only when nothing else is left, then ask
   everything open at once. If the work needs a change in code the ticket doesn't let you change, don't make it
   there and don't fork, fake or stub it; build the rest and give the exact request in your report. If the same
   problem survives a few genuinely different fixes, treat it as a blocker: record what you tried and report it
   rather than looping.
3. **Boundaries.** Leave all work uncommitted and unpushed until I say otherwise, even where a project file
   tells its writers to commit or push. Change nothing off this machine that the ticket doesn't name (remote
   databases, deploys, cloud builds, store actions, ticket updates, messages to people), even when a tool offers
   it. In wiki-{workspace-name}/, write only to your task folder and to pages the ticket names. If your change
   makes CLAUDE.md, a wiki-{workspace-name}/AGENTS page or another page you may not edit out of date, don't edit
   it and don't stop to ask: give the exact edit in your report.
4. **Task folder.** Your task folder is under wiki-{workspace-name}/tasks/. If the TASK names a ticket (an id or
   a link) and you have a tool that reaches its tracker, fetch it, read it with its comments, and walk its
   parent chain up (sub-task → story → epic). The folder mirrors that chain by bare ticket number (the id
   without its project prefix), outermost first: epic 138 > story 227 > sub-task 261 →
   wiki-{workspace-name}/tasks/138/227/261/; a ticket with no parent is wiki-{workspace-name}/tasks/261/. Reuse
   the ancestor folders already there; if the chain can't be fetched, use the bare number and say so. With no
   ticket: `wiki-{workspace-name}/tasks/<nnn>-<short-name>/`, `<nnn>` being the next free three-digit number
   (001 if none; the ticket-number trees don't count). If a folder for this task already exists under tasks/,
   read it and continue from it.

   **Notes and proof.** Keep one file there, `NOTES.md`, with your decisions and my answers as you take them and
   then your report. Keep its top lines current (status and exact next step) so a fresh session could continue
   from it and the working tree alone. Save the proof of your checks in a `qa/` subfolder as you run them, so
   anyone can see what was verified: relevant failing/final check output (without colour codes, showing each
   command's own exit status), screenshots where visual behavior needs verification (look at each one), and any
   repro or probe script you used, each file named for what it proves. Run each check against your latest
   change, not a server, build or cache left from before it. While working, run the checks your change can
   affect; run the whole suite at the end, on your final change. Run each test you added or changed several
   times the way CI runs it (in parallel, under load); a test that fails even once is not done. Before you
   report, stop the processes you started and no others. A check that would catch a later regression of what
   the ticket asks for, or of anything that loses work, belongs in the project's test suite where one exists,
   asserting what the requirement fixes rather than what happens to hold today (a count or order, exact pixels,
   timings): `qa/` holds this run's proof, not the project's protection. Keep evidence concise; don't create
   extra tests or reports to fill a quota. Keep secrets, tokens and personal data out of `NOTES.md` and `qa/`
   (redact them from pasted output).
5. **Report.** Reply with a report and append it to `NOTES.md`, bringing that file's top lines up to date each
   time you report. Status first: done, done with open items (a criterion you could not verify is one), or
   blocked; then anything you need from me. Then what changed in each repo; any acceptance criteria you wrote
   yourself; the exact steps for me to see it working and what I should see; the checks you ran after your last
   code change, with their actual results, each pointing at its `qa/` file; what you did not or could not verify
   (browser, device, environment, account, data, tool) and why, naming the build any browser or device result
   ran on; material decisions, each with its alternative so I can overrule it, listing first any change to a
   format that another repo or a shipped app reads. End with a retrospective, a few lines of plain facts: what
   took longest or needed retries (and how many); any instruction here, in the ticket or in a project file that
   was unclear or conflicting; and anything that slowed you down that a change to the repo, the ticket or these
   rules would fix, naming the change. Write "nothing to note" when that is true.

# Agents that drive a screen, and non-text input

When an agent must operate a browser or a desktop: which interface to give it, what the tools cost, what screen
agents can do, how to prompt and contain them, and what images, PDFs and audio cost as input.

Contents: API first, screen last; the tools as of 2026-12; what screen agents manage today; prompting and
checking a screen agent; injection and containment; images, PDFs and audio as input; traps.

## API first, screen last

| When | Do | Because |
| --- | --- | --- |
| An API, MCP server or CLI reaches the system | Use it, not the UI | A screen agent is slower, costs more and reads text an attacker can plant (sections below) `[converged]` |
| The agent only reads pages it can name or find | Web fetch or web search | No browser to run, and lighter than a browser tool `[converged]` |
| It acts inside web pages with a usable accessibility tree | A browser tool that acts on element references, or model-written Playwright code | A reference survives layout shifts, and a tree read of a typical page often costs fewer tokens than a screenshot `[vendor]` |
| Canvas, embedded video, remote desktops, virtualised lists, cross-origin iframes, native apps | Screenshots and coordinates | The accessibility tree has no useful node there `[vendor]` |
| The application already knows every allowed action and its arguments | A fixed-choice call (OpenAI's Decisions), not free-form control | The model only picks; the application performs and checks `[vendor]` |
| A person waits for the result | Not a pixel agent | Minutes per form (What screen agents manage today) `[converged]` |
| The task needs a logged-in session | Sign in only to the sites the task needs; a person confirms account changes | Injection and containment `[converged]` |

- **Structure over pixels is the default.** Anthropic recommends element references wherever the page has a
  usable accessibility tree, and Microsoft's Playwright MCP acts on the accessibility tree, not on pixels.
  OpenAI recommends model-written code (Playwright or PyAutoGUI) over its computer tool for GPT-6 Astra.
  `[converged]`
- **A coding agent drives the browser through a CLI.** Microsoft suggests coding agents use the Playwright CLI
  with skills: it keeps tool schemas and accessibility trees out of the context. MCP fits long exploratory loops
  that need persistent browser state. `[vendor]`
  ([tools.md](tools.md), MCP, a CLI or a script?)

## The tools as of 2026-12

| Tool | What it drives | Know before you build |
| --- | --- | --- |
| Anthropic computer toolset (2026-08) | A whole desktop through screenshots and coordinates; 17 member tools | About 4,500 input tokens of definitions per request. Not in Claude Managed Agents. Current models reject the 2025 tool version on the Claude API `[vendor]` |
| Anthropic browser toolset (2026-08) | Web pages through the accessibility tree, element references and screenshots; 27 members, plus 4 off by default (JavaScript, file upload, console, network) | About 6,600 input tokens; the four optional members add about 880. Not in Claude Managed Agents `[vendor]` |
| OpenAI computer use | Browser or desktop, by model-written Playwright or PyAutoGUI code, or by the computer tool | Code execution recommended for GPT-6 Astra: one call can combine actions, loops and conditions. Existing function or MCP UI tools can stay `[vendor]` |
| Gemini computer use | Browser, mobile and desktop; coordinates on a 0 to 999 grid | Each action carries its intent and may carry a safety decision: allowed, needs confirmation, or blocked `[vendor]` |

## What screen agents manage today

- **On short desktop tasks, agents beat the human baseline.** Humans completed 72.36% of OSWorld's 369 tasks
  (2024 paper). On the OSWorld leaderboard on 2026-12-11 (100 steps, single runs, 358 and 360 scored tasks),
  Claude Fable 5 scored 86.0% and Claude Opus 5 83.4%. `[measured]`
- **Long real workflows mostly fail.** OSWorld 2.0: 108 workflows, a median of about 1.6 human-hours, 318 tool
  calls on average (Claude Opus 4.7, maximum thinking), passed only if every checkpoint passes. At release
  (2026-06, 500 steps) the best, Claude Opus 4.8 at maximum thinking, completed 20.6% (54.8% partial); GPT-5.5
  plateaued near 13%. By 2026-09 Claude Opus 5 reached 44.3% (77.7% partial). `[measured]`
- **The failures are judgement, not clicking.** Agents lost track of constraints, missed information that
  arrived mid-task, guessed instead of asking the user, skipped verification, and struggled most with hidden
  state. Write constraints into the task, give the agent a way to ask, and check its work. `[measured]`
- **Too slow for a person who waits.** Anthropic's docs say computer use may be too slow for interactive use and
  point it at background gathering and automated testing. In one test (2025-08), ChatGPT's agent took 11 minutes
  on a restaurant's booking forms that the tester filled in about 2, outlasting the 10-minute table hold.
  `[converged]`

## Prompting and checking a screen agent

- **Keep a check after each step.** Anthropic's computer-use docs, which cover Opus 5.5, still
  recommend asking for a screenshot and a one-sentence verdict on whether each step succeeded, because Claude
  sometimes acts as if an action worked without checking. Skipped verification is a named failure on OSWorld
  2.0. This is the exception to removing self-check lines on large models ([instructions.md](instructions.md),
  The removal pass). `[vendor]` `[measured]`
- **End each group of actions with an observation.** One turn can carry several actions. Anthropic suggests a
  system-prompt line asking for a screenshot at the end of each group; OpenAI's sample tool tells the model to
  check the screen after a short group of actions. `[converged]`
- **Check the saved result before reporting success.** The final check reads the end state, not the agent's
  account of it. `[vendor]` ([unattended.md](unattended.md), Done is a state)
- **Help it click.** Put the instruction before the screenshot in the turn, name targets by position ("the blue
  Submit button in the bottom-right") and ask for keyboard shortcuts on dropdowns and scrollbars. `[vendor]`

### Screenshot defaults for Claude, as of 2026-12

- **Resolution:** 1024x768 or 1280x720 for a desktop, 1280x800 or 1366x768 for web apps, nothing above
  1920x1080. When accuracy is poor, try 1280x720 as the baseline. `[vendor]`
- **Size it yourself.** The API rejects an oversized screenshot in a tool result instead of downscaling it
  (limits in Images, PDFs and audio). Keep the scale factor and map returned coordinates back. `[vendor]`
- **Budget the history.** A screenshot costs about 1,000 to 1,800 input tokens. Past 20 images in one request,
  every image is held to a stricter size limit. On current models, resize screenshots and compact before the
  limit instead of pruning ([context.md](context.md), Compaction and clearing). `[vendor]`

## Injection and containment

General injection rates, the three-way test and red-teaming: [security.md](security.md).

- **Vendor rates fell steeply and are not your rate.** Anthropic's system cards report:
  - Browser, attacks found by professional red-teamers against Opus 4.7, 10 attempts per environment: Opus 4.8
    with thinking (2026-05, 129 environments) 31.5% of attempts without safeguards and 0.5% with them; Opus 5.5
    (2026-09, 110 environments in the Cowork harness) 0.09% without safeguards, its one success served by a
    fallback to Opus 4.8, and 0% with auto mode for every model tested. `[measured]` `[vendor]`
  - Desktop computer use, Opus 5.5 (2026-09), without safeguards: 2 successes in 2,800 attempts by an attacker
    optimised on the 14 test cases. On Gray Swan's indirect-injection benchmark, without injection-specific
    protections, it was still Opus 5.5's weakest setting (2.8% within 15 attempts). `[measured]` `[vendor]`
- **Expect attackers who adapt to get through published defences (two preprints, read as abstracts).** Attacks
  refined against the defence succeeded on average 91.87% of the time across 10 computer-use defence
  configurations and 91.99% across 11 browser-use ones (2026-11 preprint). Injections that worked on a few
  percent of tasks replayed as-is reached up to 95.41% once adapted to the agent's feedback (2026-10 preprint).
  `[measured]`
- **Do not carry browser injection resistance over to other surfaces (one preprint, read as an abstract).**
  Hand-written injection templates succeeded in 0 of 140 multi-step attacks against Claude Sonnet 4.6 and
  GPT-5.4 on web tasks, while the same models fell to injected skill files at up to 100% on a coding benchmark
  (2026-06 preprint). `[measured]` Anthropic says no browser agent is immune; OpenAI says prompt injection is
  unlikely ever to be fully solved. `[converged]`
- **Anthropic's API scans computer-use and browser results by default.** Classifiers flag likely injections and
  steer the model to check with the user. Opting out goes through support. Gemini's screenshot injection
  detection is opt-in and off by default. `[vendor]`

### Containment

Anthropic, OpenAI and Google each publish a version of this list. Build all of it into the environment and the
executor; the model's own caution is a layer on top. `[converged]`

- **A dedicated VM or container** with minimal privileges, a fresh browser profile holding no credentials, and no
  route to sensitive filesystems or internal networks. `[converged]`
- **A domain allowlist enforced at the network layer,** checked again after redirects, with loopback,
  link-local and private ranges blocked unless the task needs them. Google calls an allowlist safer than a
  blocklist. `[converged]`
- **Only http and https.** Parse each URL and refuse every other scheme; the Claude API does not filter the
  URLs the model opens. `[vendor]`
- **Page reads built from what the page renders,** the accessibility tree or visible text, not raw DOM, so
  hidden text never reaches the model. Tab titles, URLs and download names are untrusted input too. `[vendor]`
- **JavaScript execution and file upload off.** Turn upload on only when the executor resolves every path and
  accepts files from one dedicated directory, never the download folder. `[vendor]`
- **A person confirms consequential actions,** checked by the executor before each action. Purchases, sent
  messages and account changes are on all three vendors' lists; Anthropic and Google add accepting terms and
  consent banners. `[converged]` When to ask: [approvals.md](approvals.md).
- **Logged out where the task allows;** where it does not, signed in only to the sites the task needs (OpenAI,
  for Atlas). `[converged]`
- **A narrow task.** "Review my emails and take whatever action is needed" gives hidden content room to steer.
  `[vendor]`

## Images, PDFs and audio as input

- **Images are billed by area, so resize before sending.** Claude counts ⌈width/28⌉ × ⌈height/28⌉ tokens, up to
  2,576 px and 4,784 tokens on its high-resolution tier (Claude 4.7 on) and 1,568 px and 1,568 tokens otherwise.
  High resolution can use up to about three times the tokens; downsample when the detail is not needed. `[vendor]`
- **Image limits per request (Claude):** up to 600 images (100 on 200k-token models), though the 128 MB request
  size can bind first. Past 20 images, keep each under 3,000 px. `[vendor]`
- **For fine detail on OpenAI models, ask for original detail:** text recognition, small objects, coordinates,
  computer use. For coordinates, resize to the model's limits yourself and map them back. `[vendor]`
- **Check counts and coordinates before acting on them.** Both vendors: counts and positions are approximate,
  small or rotated images mislead, and neither model is for diagnostic scans. Claude cannot tell whether an
  image is AI-generated. OpenAI adds non-Latin text, charts whose colours or line styles vary, and panoramic or
  fisheye images, and blocks CAPTCHA submission. `[converged]`
- **A PDF page is text plus an image.** Claude reads both, so charts are readable: typically 1,500 to 3,000 text
  tokens per page plus at most 1,568 for the page image, so a dense page runs to about 4,600 (derived). Limit
  600 pages per request, 100 when the window is under 1M tokens; dense PDFs fill the window first, so split
  them. Put the PDF before the question, cite logical page numbers, and cache a document you query repeatedly.
  `[vendor]`
- **Gemini 4 and 3 read up to 1,000 PDF pages** at about 280, 560 or 1,120 tokens a page (low, medium, high).
  Scan the text layer first, then ask for high-resolution images of chart-heavy pages only. `[vendor]`
- **Audio costs about 600 context tokens a minute** on OpenAI's Responses API, billed as 1,200. A recording is
  at most 20 minutes, a request at most 64 MiB of decoded audio. Split an hour-long call into four 15-minute
  clips with clip-relative times; for a full transcript use file transcription. `[vendor]`
  Voice agents: [voice.md](voice.md).

## Traps

- **A confirmation rule in the system prompt does not replace the executor's check.** One turn can carry a batch
  that completes a multistep action, so the executor checks before each action; OpenAI says instructions to the
  model complement these controls and do not replace them. `[converged]`
- **Gemini can ask for confirmation even after you overrode its policy.** Handle its safety decision on every
  action: halt on blocked, and send a confirmation back acknowledged only after the user agrees. `[vendor]`
- **Claude's default injection classifiers assume a person is there.** They steer the model to check with the
  user; Anthropic says this is not ideal without a human in the loop. Decide before an unattended run.
  `[vendor]`
- **Pruning old screenshots costs current Claude models their thinking.** On Opus 5.5, Sonnet 5.5, Haiku 5.5
  and the 5.1 and 5.2 Fable and Mythos models, removing an earlier screenshot invalidates every later thinking
  block in that and every later request. `[vendor]`
- **Clicks offset in one direction mean a missing scale-back.** Claude answers in the pixel space of the
  screenshot it received; a Retina screenshot is twice the logical size. Gemini answers on a 0 to 999 grid.
  `[vendor]`
- **The 20-image threshold counts every image in the request,** including screenshots inside tool results and
  images resent from earlier turns. `[vendor]`
- **Low detail is not always cheaper** on OpenAI models. `[vendor]`
- **A compressed audio file can pass the upload limit and fail the decoded one,** and audio left in context from
  an earlier turn counts toward the 64 MiB. `[vendor]`
- **The OSWorld leaderboard does not say computer use is solved.** Agents beat people on its short tasks, while the
  best published score on long workflows was 44.3% (2026-09). `[measured]`

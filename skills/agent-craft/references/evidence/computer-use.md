# Evidence for computer-use.md

Sources and scope for each claim in [../computer-use.md](../computer-use.md), in the order the claims appear.
"Saved copy" paths are under `~/dev/ai/SKILLS/_research/ai-systems-v2/`. Vendor doc pages carry no publication
date; "live 2026-12-11" means the page as fetched that day.

## API first, screen last

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Use an API, MCP server or CLI before the UI: a screen agent is slower, costs more and reads planted text | converged | Combines the speed rows (Anthropic, NN/g), the three-vendor structure-first row below and the injection rows | As cited in those rows | See those rows |
| For reading pages, web fetch or web search are lighter, with no browser to operate | converged | Anthropic browser tool docs; OpenAI computer-use guide ("For public information that needs no interaction, use web search") | Anthropic, "Browser use tool", https://platform.claude.com/docs/en/agents-and-tools/tool-use/browser-use-tool.md, live 2026-12-11; OpenAI, "Computer use", https://developers.openai.com/api/docs/guides/tools-computer-use.md, live 2026-12-11 | sources/I/anthropic-browser-use-tool.md; sources/I/openai-computer-use.md |
| Prefer element references where the page has a usable accessibility tree; a reference survives layout shifts; a tree read of a typical page often costs fewer input tokens than a screenshot | vendor | Anthropic browser toolset 2026-08 | Anthropic, "Browser use tool", live 2026-12-11 | sources/I/anthropic-browser-use-tool.md |
| Fall back to coordinates for canvas, embedded video, remote desktops, virtualised lists, cross-origin iframes; computer tool when the task needs a whole desktop | vendor | Same | Same | sources/I/anthropic-browser-use-tool.md |
| Use Decisions only when the application already knows every allowed action and its arguments; the application still approves, performs and checks | vendor | OpenAI Responses API | OpenAI, "Computer use", live 2026-12-11 | sources/I/openai-computer-use.md |
| Not a pixel agent when a person waits | converged | Anthropic limitation note plus NN/g test (rows under What screen agents manage today) | As below | sources/I/anthropic-computer-use-docs.md; sources/I/nng-chatgpt-agent.md |
| Logged-in session: sign in only to the sites the task needs; human confirmation on account-changing actions | converged | OpenAI Atlas guidance (logged-out mode, or limit access to the sites signed in to during the task); Anthropic browser tool docs (fresh profile with no credentials; human confirms modifying accounts). Checker: "dedicated low-privilege account" is in neither source and was removed | Anthropic, "Browser use tool"; OpenAI, "Continuously hardening ChatGPT Atlas against prompt injection", https://openai.com/index/hardening-atlas-against-prompt-injection/, late 2025 (undated in fetched copy) | sources/I/anthropic-browser-use-tool.md; sources/I/openai-atlas-hardening.md |
| Structure over pixels: Anthropic recommends element references where the page has a usable accessibility tree; Microsoft's Playwright MCP "Uses Playwright's accessibility tree, not pixel-based input"; OpenAI recommends code execution (Playwright or PyAutoGUI) over the computer tool for GPT-6 Astra | converged | Three employers, vendor docs live 2026-12-11. OpenAI's recommendation is code over discrete actions; with PyAutoGUI the code still uses screenshot coordinates | OpenAI, "Computer use"; Anthropic, "Browser use tool"; Microsoft, Playwright MCP README, https://github.com/microsoft/playwright-mcp | sources/I/openai-computer-use.md; sources/I/anthropic-browser-use-tool.md; sources/I/playwright-mcp.md |
| A coding agent "might benefit from using the CLI+SKILLS instead"; CLI calls avoid loading large tool schemas and verbose accessibility trees into context; MCP fits exploratory loops needing persistent browser state | vendor | Microsoft, about its own two packages | Microsoft, Playwright MCP README, live 2026-12-11 | sources/I/playwright-mcp.md |

## The tools as of 2026-12

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Computer toolset: whole desktop, screenshots and coordinates, 17 member tools | vendor | Anthropic computer toolset 2026-08 | Anthropic, "Computer use tool", https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool.md, live 2026-12-11 | sources/I/anthropic-computer-use-docs.md |
| About 4,500 input tokens of definitions per request (about 4,590 on Sonnet 5, about 4,520 on other supported models) | vendor | Default members | Same | sources/I/anthropic-computer-use-docs.md |
| Not available in Claude Managed Agents (computer and browser toolsets) | vendor | As of 2026-12-11 | Anthropic, "Computer use tool"; "Browser use tool" | sources/I/anthropic-computer-use-docs.md; sources/I/anthropic-browser-use-tool.md |
| Fable 5.2, Mythos 5.2, Opus 5.5, Sonnet 5.5 and Haiku 5.5 return a 400 for the 2025 computer-use tool version on the Claude API (Bedrock still accepts it with a beta header) | vendor | Claude API | Anthropic, "Computer use tool" | sources/I/anthropic-computer-use-docs.md |
| Browser toolset: accessibility tree, element references and screenshots; 27 default members plus 4 optional (javascript_exec, file_upload, read_console, read_network) disabled by default | vendor | Anthropic browser toolset 2026-08 | Anthropic, "Browser use tool" | sources/I/anthropic-browser-use-tool.md |
| About 6,600 input tokens (about 6,670 on Sonnet 5, about 6,610 on others); all four optional members add about 880 | vendor | Same | Same | sources/I/anthropic-browser-use-tool.md |
| OpenAI: code execution (Playwright or PyAutoGUI) or the computer tool; "For GPT-6 Astra, we recommend code execution"; one call can combine actions, loops or conditional logic; existing function-calling or MCP UI tools can be kept | vendor | GPT-6 Astra, Responses API | OpenAI, "Computer use", live 2026-12-11 | sources/I/openai-computer-use.md |
| Gemini computer use: browser, mobile and desktop; normalized 1000x1000 coordinates (0 to 999); each action carries an intent; safety_decision allowed, require_confirmation or blocked | vendor | Gemini 4 and 3.x models | Google, "Gemini computer use", https://ai.google.dev/gemini-api/docs/computer-use.md, live 2026-12-11 | sources/I/google-gemini-computer-use.md |

## What screen agents manage today

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Humans complete 72.36% of OSWorld's 369 tasks ("over 72.36%") | measured | OSWorld paper, 2024; abstract only, with full-text support from Epoch AI ("the human baseline from the original OSWorld paper was 72%") | Xie et al., "OSWorld", https://arxiv.org/abs/2404.07972, v2 2024-05-30; Epoch AI, "What does OSWorld tell us about AI's ability to use computers?", https://epoch.ai/blog/osworld, 2025-10-30 | sources/I/osworld-v1-arxiv.md; sources/E/epoch-osworld.md |
| OSWorld leaderboard: claude-fable-5 86.0% (307.73/358, 2026-07-31), claude-opus-5 83.4% (300.2/360); max 100 steps, one run each | measured | Leaderboard as fetched 2026-12-11. The saved page does not use the name "OSWorld-Verified" | OSWorld leaderboard, https://os-world.github.io/ | sources/I/osworld-site.md |
| OSWorld 2.0: 108 workflows, median about 1.6 human-hours, average 318 tool calls with Claude Opus 4.7 at maximum thinking, against about 30 in OSWorld 1.0 | measured | arXiv 2606.29537 v2 (abstract only); 108, 1.6 hours and 318 also in the Snorkel full text | Yuan et al., "OSWorld 2.0", https://arxiv.org/abs/2606.29537, 2026-06-28, v2 2026-07-13; Snorkel AI, "OSWorld 2.1" | sources/I/osworld2-arxiv.md; sources/I/snorkel-osworld2.md |
| A task passes only if every weighted checkpoint passes (about 27 per task) | measured | Benchmark design | Snorkel AI, "OSWorld 2.1", https://snorkel.ai/osworld-2-1-long-horizon-computer-use-evaluation/, 2026-09-16 | sources/I/snorkel-osworld2.md |
| At release, 500 steps: Claude Opus 4.8 at maximum thinking with batched tool calls 20.6% binary, 54.8% partial; GPT-5.5 plateaus near 13% | measured | OSWorld 2.0 release | OSWorld 2.0 abstract; Snorkel AI article | sources/I/osworld2-arxiv.md; sources/I/snorkel-osworld2.md |
| Claude Opus 5 later reached 44.3% binary, 77.7% partial on the OSWorld 2.0 leaderboard | measured | Snorkel article dated 2026-09-16; Snorkel is the benchmark's research and data partner | Snorkel AI, "OSWorld 2.1" | sources/I/snorkel-osworld2.md |
| Agents lose track of constraints, miss information that arrives mid-task, guess rather than ask, skip verification, and struggle most with hidden state | measured | OSWorld 2.0 failure analysis | OSWorld 2.0 abstract; Snorkel AI article | sources/I/osworld2-arxiv.md; sources/I/snorkel-osworld2.md |
| Computer use latency "might be too slow compared with regular human-directed computer actions"; focus on background information gathering and automated software testing | converged | Anthropic docs, models supporting the 2026-08 toolset | Anthropic, "Computer use tool", Limitations | sources/I/anthropic-computer-use-docs.md |
| ChatGPT's agent took 11 minutes on a restaurant's web forms the tester completed in about 2; the 10-minute table hold technically timed out | converged | One usability test of ChatGPT agent mode, 2025-08-08 | NN/g, "Initial impressions of ChatGPT's agent", https://www.nngroup.com/articles/impressions-chatgpt-agent/ | sources/I/nng-chatgpt-agent.md |

## Prompting and checking a screen agent

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| "After each step, take a screenshot and carefully evaluate if you have achieved the right outcome. State in one sentence what the screenshot shows and whether the step succeeded"; reason: "Claude sometimes acts as if its actions succeeded without explicitly checking their results" | vendor | Computer-use docs covering Opus 5.5 and the 2026-08 toolset | Anthropic, "Computer use tool", Optimize model performance with prompting | sources/I/anthropic-computer-use-docs.md |
| Skipped verification is a named failure on OSWorld 2.0 | measured | As above | OSWorld 2.0 abstract | sources/I/osworld2-arxiv.md |
| To end every batch with a screenshot, say so in the system prompt; OpenAI's sample tool: "check the screen after a short group of actions" | converged | Anthropic and OpenAI docs | Anthropic, "Computer use tool"; OpenAI, "Computer use" | sources/I/anthropic-computer-use-docs.md; sources/I/openai-computer-use.md |
| "Check the saved result before reporting success" | vendor | OpenAI computer use | OpenAI, "Computer use" | sources/I/openai-computer-use.md |
| Instruction text before the screenshot improves click accuracy; positional prompts for similar elements; keyboard shortcuts for dropdowns and scrollbars | vendor | Anthropic computer use | Anthropic, "Computer use tool" | sources/I/anthropic-computer-use-docs.md |
| 1024x768 or 1280x720 for desktop, 1280x800 or 1366x768 for web apps, avoid above 1920x1080; try 1280x720 as a baseline when accuracy is poor | vendor | Anthropic computer use | Same | sources/I/anthropic-computer-use-docs.md |
| The API does not downscale tool-result screenshots and rejects an oversized one; keep the scale factor and map coordinates back | vendor | Same | Same | sources/I/anthropic-computer-use-docs.md |
| Screenshots cost roughly 1,000 to 1,800 input tokens each; above 20 images a stricter per-image limit applies | vendor | Same | Same | sources/I/anthropic-computer-use-docs.md |
| On current models resize instead of pruning and use on-demand compaction before the request limits | vendor | Fable 5.1/5.2, Mythos 5.1/5.2, Opus 5.5, Sonnet 5.5, Haiku 5.5 | Same | sources/I/anthropic-computer-use-docs.md |

## Injection and containment

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Opus 4.8 with thinking: 31.5% of attempts (62.8% of scenarios) without safeguards, 0.5% (3.9%) with safeguards | measured, vendor | 129 held-out browser environments, 10 attempts each, professional red-teamer attacks sourced against Opus 4.7; rate over injections the model viewed | Anthropic, Claude Opus 4.8 System Card, Table 5.2.2.4.A, 2026-05-28 | sources/I/anthropic-opus48-card-p81.md |
| Opus 5.5: 0.09% of attempts without safeguards (1 of 110 scenarios; the one success executed by Opus 4.8 after a fallback), 0% with auto mode for every model tested | measured, vendor | 110 browser environments in the Claude Cowork harness, 10 attempts each, attacks first generated against Opus 4.7, thinking on, high effort | Anthropic, Claude Opus 5.5 System Card, Table 5.2.2.3.A, 2026-09-22 | sources/G/g-opus55-card.md |
| Opus 5.5 desktop computer use: 0.07% (2 of 2,800 attempts, 1 of 14 scenarios) without safeguards; 0.04% with probes enabled | measured, vendor | Gray Swan's Shade attacker optimised on the 14 test cases, 200 attempts each, thinking on | Same, Table 5.2.2.2.A | sources/G/g-opus55-card.md |
| On Gray Swan's IPI benchmark, Opus 5.5's attack success at k=15 was highest in GUI computer use (2.8%), against 0.5% coding and 0.4% tool use | measured, vendor | 37 scenarios, Q1+Q2 2026, no injection-specific protections | Same, Figure 5.2.1.A | sources/G/g-opus55-card.md |
| Adaptive attacks averaged 91.87% success across 10 computer-use defence configurations and 91.99% across 11 browser-use configurations | measured | AdaptiveVPI, 360 webpage instances, 10 websites; abstract only. The headline is marked in the reference file as read from abstracts | Zhang et al., "Benchmarking web agent defenses against adaptive visual prompt injection", https://arxiv.org/abs/2611.29268, 2026-11-22 | sources/I/adaptive-visual-pi.md |
| Attacks that succeed on a few percent of tasks replayed directly reach up to 95.41% once adapted | measured | BrowseSafe++; abstract only | Chen et al., "BrowseSafe++", https://arxiv.org/abs/2610.17457, 2026-10-12 | sources/I/browsesafe-pp.md |
| 0/140 multi-step attack success against Claude Sonnet 4.6 and GPT-5.4 (95% upper bound 2.60%); same weights fell to skill injection at up to 100% on SkillBench | measured | Hand-crafted templates, 24 web tasks, 793 episodes; abstract only. The headline is marked in the reference file as read from an abstract | Saban et al., "Domain-conditioned safety in frontier computer-using agents", https://arxiv.org/abs/2606.05233, 2026-06-03 | sources/I/domain-conditioned-safety.md |
| "No browser agent is immune to prompt injection" | converged | Anthropic, 2025-11-24, browser extension | Anthropic, "Mitigating the risk of prompt injections in browser use", https://www.anthropic.com/research/prompt-injection-defenses | sources/I/anthropic-prompt-injection-browser.md |
| Prompt injection "is unlikely to ever be fully 'solved'" | converged | OpenAI, Atlas, late 2025 | OpenAI, "Continuously hardening ChatGPT Atlas against prompt injection" | sources/I/openai-atlas-hardening.md |
| Classifiers scan computer-use and browser-use tool results by default and steer the model to check with the user; opt out by contacting support; "isn't ideal for every use case (for example, use cases without a human in the loop)" | vendor | Claude API, live 2026-12-11 | Anthropic, "Computer use tool"; "Browser use tool" | sources/I/anthropic-computer-use-docs.md; sources/I/anthropic-browser-use-tool.md |
| Gemini screenshot prompt-injection detection is opt-in; default false | vendor | Gemini 3.5 Flash-Lite or later | Google, "Gemini computer use" | sources/I/google-gemini-computer-use.md |
| Containment list published by all three vendors | converged | Anthropic, OpenAI, Google docs | Rows below | See rows |
| Dedicated VM or container, minimal privileges, fresh profile with no credentials, no sensitive filesystems or internal networks | converged | Anthropic (browser and computer docs), OpenAI ("fresh browser profile or isolated desktop"; no credentials mounted), Google (sandboxed VM, container or dedicated browser profile) | Anthropic, "Browser use tool"; OpenAI, "Computer use" and "Computer use integration recipes", https://developers.openai.com/api/docs/guides/tools-computer-use-integration.md; Google, "Gemini computer use" | sources/I/anthropic-browser-use-tool.md; sources/I/openai-computer-use.md; sources/I/openai-computer-use-integration.md; sources/I/google-gemini-computer-use.md |
| Domain allowlist at the network layer, rechecked after redirects, loopback, link-local and private ranges blocked; allowlist safer than blocklist | converged | Anthropic (network-layer allowlist), OpenAI (egress rules allowing only required sites), Google (allowlist more secure than blocklist) | Same three | sources/I/anthropic-browser-use-tool.md; sources/I/openai-computer-use-integration.md; sources/I/google-gemini-computer-use.md |
| Refuse every scheme but http and https with a URL parser; the API does not filter the URLs Claude opens | vendor | Anthropic browser toolset | Anthropic, "Browser use tool" | sources/I/anthropic-browser-use-tool.md |
| Build page reads from the accessibility tree or visible text, not raw DOM; tab titles, URLs and download fields are untrusted | vendor | Same | Same | sources/I/anthropic-browser-use-tool.md |
| javascript_exec and file_upload disabled by default; enable upload only with path resolution and one allowlisted upload directory, never the download directory | vendor | Same | Same | sources/I/anthropic-browser-use-tool.md |
| Human confirms consequential actions, checked by the executor before each call; purchases, messages and account changes on all three lists; Anthropic and Google add terms and consent | converged | Anthropic (purchasing, modifying accounts, messaging, accepting terms), OpenAI (financial transactions, sending or posting, account permissions), Google (financial, communication, account creation, consent, legal terms) | Anthropic, "Browser use tool"; OpenAI, "Computer use integration recipes"; Google, "Gemini computer use" | sources/I/anthropic-browser-use-tool.md; sources/I/openai-computer-use-integration.md; sources/I/google-gemini-computer-use.md |
| Logged-out mode where the task allows; otherwise signed in only to the sites the task needs | converged | OpenAI Atlas guidance ("Limit logged-in access when possible"); Anthropic browser docs (fresh profile with no credentials). Checker: "dedicated low-privilege account" not found and removed | OpenAI, "Continuously hardening ChatGPT Atlas"; Anthropic, "Browser use tool" | sources/I/openai-atlas-hardening.md; sources/I/anthropic-browser-use-tool.md |
| Avoid overly broad prompts like "review my emails and take whatever action is needed" | vendor | OpenAI Atlas user guidance | OpenAI, "Continuously hardening ChatGPT Atlas" | sources/I/openai-atlas-hardening.md |

## Images, PDFs and audio as input

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Cost ⌈w/28⌉ × ⌈h/28⌉; high-resolution tier (Claude 4.7 and later) 2,576 px and 4,784 tokens; standard 1,568 px and 1,568 tokens; high resolution "up to roughly three times more" visual tokens, downsample when not needed | vendor | Claude vision, live 2026-12-11 | Anthropic, "Vision", https://platform.claude.com/docs/en/build-with-claude/vision.md | sources/I/anthropic-vision-docs.md |
| Up to 600 images per request (100 for 200k-context models); 128 MB request size can be reached first; above 20 images resize so neither side exceeds 3,000 px | vendor | Same | Same | sources/I/anthropic-vision-docs.md |
| Use detail "original" for OCR, small objects, coordinates and computer use; resize to limits and map coordinates back | vendor | OpenAI images and vision, live 2026-12-11 | OpenAI, "Images and vision", https://developers.openai.com/api/docs/guides/images-vision.md | sources/I/openai-images-vision.md |
| Both: approximate counts and spatial localisation, rotated and small images, not for CT/MRI. Claude: under 200 px, cannot detect AI-generated images. OpenAI: non-Latin text, varying colours or line styles, panoramic and fisheye, CAPTCHA submission blocked | converged | Two vendors' limitation lists | Anthropic, "Vision"; OpenAI, "Images and vision" | sources/I/anthropic-vision-docs.md; sources/I/openai-images-vision.md |
| Each PDF page becomes an image plus extracted text; "typically" 1,500 to 3,000 text tokens per page; page image at most 1,568 visual tokens | vendor | Claude PDF support, live 2026-12-11 | Anthropic, "PDF support", https://platform.claude.com/docs/en/build-with-claude/pdf-support.md | sources/I/anthropic-pdf-docs.md |
| A dense page runs to about 4,600 tokens | vendor | Derived (see Derived numbers); the text range is typical, not a ceiling | Same | sources/I/anthropic-pdf-docs.md |
| 600 pages per request (100 when the context window is under 1M); dense PDFs fill the window before the page limit; split; PDFs before text; logical page numbers; cache repeated analysis | vendor | Same | Same | sources/I/anthropic-pdf-docs.md |
| Up to 1,000 PDF pages; about 280 / 560 / 1,120 tokens per page at low / medium / high; scan with page_text first, then page_image at high only for chart-heavy pages | vendor | Gemini 4 and 3 models, live 2026-12-11 | Google, "Gemini document processing", https://ai.google.dev/gemini-api/docs/document-processing.md | sources/I/gemini-document-processing.md |
| About 600 context tokens per minute; 1,200 input tokens billed per minute including the 2x multiplier; 20 minutes per recording; 64 MiB decoded audio per request including earlier turns; four 15-minute clips for an hour; clip-relative timestamps; file transcription for a full transcript | vendor | OpenAI Responses audio understanding, live 2026-12-11 | OpenAI, "Audio understanding", https://developers.openai.com/api/docs/guides/audio-understanding.md | sources/I/openai-audio-understanding.md |

## Traps

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| A confirmation rule in the system prompt does not replace the executor's check: a batch can complete a multistep action in one turn, so the check runs before each block; "Instructions to the model complement these controls but do not replace them" | converged | Anthropic computer and browser docs; OpenAI integration recipes | Anthropic, "Computer use tool"; OpenAI, "Computer use integration recipes" | sources/I/anthropic-computer-use-docs.md; sources/I/openai-computer-use-integration.md |
| Overrides indicate a preference but the model may still return require_confirmation; always implement safety-decision handling; blocked halts; acknowledgement returned after user confirms | vendor | Gemini 4 and 3.x | Google, "Gemini computer use" | sources/I/google-gemini-computer-use.md |
| Default classifiers steer the model to check with the user; not ideal without a human in the loop | vendor | Claude API | Anthropic, "Computer use tool" | sources/I/anthropic-computer-use-docs.md |
| Removing an earlier screenshot invalidates every later thinking block in that and every later request | vendor | Fable 5.1/5.2, Mythos 5.1/5.2, Opus 5.5, Sonnet 5.5, Haiku 5.5 | Anthropic, "Computer use tool", Manage screenshot history | sources/I/anthropic-computer-use-docs.md |
| Consistent offset means unscaled coordinates; macOS Retina captures at device pixel ratio 2; Gemini coordinates normalized to 1000x1000 | vendor | Anthropic and Google docs | Anthropic, "Computer use tool"; Google, "Gemini computer use" | sources/I/anthropic-computer-use-docs.md; sources/I/google-gemini-computer-use.md |
| The 20-image threshold counts all image blocks, including resent images and screenshots inside tool results | vendor | Claude API | Anthropic, "Vision" | sources/I/anthropic-vision-docs.md |
| "low does not always use fewer tokens than high" | vendor | OpenAI vision models | OpenAI, "Images and vision" | sources/I/openai-images-vision.md |
| A compressed file can fit the upload limit and exceed the decoded limit; audio still in context via previous_response_id counts toward 64 MiB | vendor | OpenAI Responses | OpenAI, "Audio understanding" | sources/I/openai-audio-understanding.md |
| Best published long-workflow score 44.3% (2026-09) against short-task scores above the human baseline | measured | As in What screen agents manage today | Snorkel AI; OSWorld leaderboard | sources/I/snorkel-osworld2.md; sources/I/osworld-site.md |

## Unmeasured defaults

None.

## Derived numbers

- About 4,600 tokens for a dense PDF page on Claude: 3,000 text tokens (top of the typical 1,500 to 3,000
  range) plus 1,568 visual tokens for the page image = 4,568. Not a ceiling: the text range is typical.

## Left out

- OSWorld-Verified: the leader's weakest category was not multi-app workflows (72.92/92 = 79.3%); Chrome was
  lower (35.91/46 = 78.1%). The research file's claim was dropped.
- Online-Mind2Web per-agent numbers (Operator 61.3%, Claude Computer Use 3.7 56.3%, Browser Use 30.0%, "close to
  90%" on WebVoyager): the saved copy holds them only as a fetch model's summary of Table 2, not verbatim; the
  abstract's direction (over-optimism in earlier results) was cut for length as the narrowest finding.
- Sonnet 4.6 with thinking and safeguards, 23.6% per attempt (Opus 4.8 card): cut for length; older model.
- Opus 4.8 without thinking, 17.8% raw and 0.0% safeguarded: cut for length.
- Anthropic's 1% browser-extension rate for Opus 4.5 against its Best-of-N attacker (2025-11): superseded by the
  system-card rows.
- VentureBeat's claim that the API model "ships without" safeguards: contradicted by the API docs, and press.
- Vendor non-comparability of injection numbers (VentureBeat): opinion.
- OpenAI's Atlas automated RL attacker and adversarial-training loop: vendor process, no number a builder can use.
- Effort settings for the 2025 computer-use tool on Sonnet 4.6 and Opus 4.6: older models; effort belongs to
  models-cost.md.
- Screenshot pruning in batches (keep last three, prune every 25 turns): applies only to models outside the
  current lineup; the current-model rule is kept.
- Zoom tool, example screenshots for repeatable tasks, starting from a clean state, logging actions (Gemini):
  cut for length, vendor-only.
- Stagehand and Browser Use: vendor product descriptions with no numbers.
- Gemini's seven safety policy categories: cut for length; the confirmation categories common to three vendors
  are kept.
- Computer use and the browser toolset are ZDR eligible: belongs to data-compliance.md. Placed in data-compliance.md, Defaults by vendor.
- Credentials in the prompt inside XML tags (Anthropic): conflicts with the containment list; login risk kept
  through the logged-out row.
- Image generation (OpenAI Responses image tool vs Images API, limits): output, not input; not in this file's
  spec.
- How a voice decision depends on tone, not words: voice.md.
- Gray Swan IPI rates for coding and tool use, Shade coding numbers, pasted-text injection, and fallback
  weaknesses: general injection rates, security.md.
- AutoDojo's broad-task measurement (54.2% against 17.3%): general, security.md; only OpenAI's browser wording is
  used here.

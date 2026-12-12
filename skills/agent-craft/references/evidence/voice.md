# Evidence for voice.md

One row per sourced claim, in the order the claims appear in [../voice.md](../voice.md). "Saved copy" is the path
under `~/dev/ai/SKILLS/_research/ai-systems-v2/`. OpenAI, LiveKit and Google doc pages carry no publication
date; "live 2026-12-11" means the page as fetched that day. The primer is written around Pipecat, the open-source
voice framework, and names "Daily's Pipecat Cloud" agent hosting; it is cited as Daily.

Sources used:

- OpenAI, "Voice agents", live 2026-12-11, https://developers.openai.com/api/docs/guides/voice-agents.md
- OpenAI, "Getting started with GPT-Live", live 2026-12-11, https://developers.openai.com/api/docs/guides/live.md
- OpenAI, "Migrate to GPT-Live", live 2026-12-11, https://developers.openai.com/api/docs/guides/live-migration.md
- OpenAI, "Delegation and tools", live 2026-12-11, https://developers.openai.com/api/docs/guides/live-delegation.md
- OpenAI, "Cost optimization" (voice), live 2026-12-11, https://developers.openai.com/api/docs/guides/voice-latency-cost.md
- OpenAI, "Voice activity detection", live 2026-12-11, https://developers.openai.com/api/docs/guides/realtime-vad.md
- OpenAI, "Telephony and SIP", live 2026-12-11, https://developers.openai.com/api/docs/guides/voice-sip.md
- OpenAI, model pages GPT-Live-1.1 and GPT-Realtime-2, live 2026-12-11,
  https://developers.openai.com/api/docs/models/gpt-live-1.1.md, https://developers.openai.com/api/docs/models/gpt-realtime-2.md
- OpenAI Cookbook, "Evaluating voice agents", example run recorded 2026-09-09,
  https://developers.openai.com/cookbook/examples/audio/voice_agent_evaluation
- Daily (Pipecat), "Voice AI and Voice Agents: an illustrated primer", update published 2026-06,
  https://voiceaiandvoiceagents.com/
- "τ-Voice: Benchmarking Full-Duplex Voice Agents on Real-World Domains", arXiv 2603.13686,
  2026-03-14, https://arxiv.org/abs/2603.13686 (abstract only)
- Anthropic, Claude developer docs index (llms.txt), live 2026-12-11, https://platform.claude.com/llms.txt
- LiveKit, "Turns" and "Turn detector" docs, live 2026-12-11, https://docs.livekit.io/agents/build/turns/ and
  https://docs.livekit.io/agents/build/turns/turn-detector/
- Google, "Gemini Live API overview", live 2026-12-11, https://ai.google.dev/gemini-api/docs/live.md, and
  "Live API capabilities", https://aistudio.google.com/docs/live-api/capabilities

## Which architecture

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Three architectures: GPT-Live (full duplex, separate backend), Realtime API (one speech-to-speech model reasons and calls tools), chained pipeline (STT, agent, TTS) | vendor | OpenAI's own products | OpenAI, "Voice agents" | sources/I/openai-voice-agents.md |
| "Choose the audio architecture first, then design the rest of the agent workflow the same way you would for text" | vendor | OpenAI guidance | OpenAI, "Voice agents" | sources/I/openai-voice-agents.md |
| Speech-to-speech models "do not follow instructions or call tools as reliably as text-mode LLMs" | vendor | Daily's experience, 2026-06 | Daily, primer §5.2.3 | sources/I/voice-ai-primer.md |
| Keep business logic and tools in the existing text workflow, add GPT-Live as the voice interface | vendor | OpenAI GPT-Live | OpenAI, "Voice agents"; "Getting started with GPT-Live" | sources/I/openai-voice-agents.md, sources/I/openai-gpt-live.md |
| Anthropic docs index lists no audio input, speech output or realtime endpoint | vendor | Absence checked in the index fetched 2026-12-11; only "Session transcripts" (compliance) matches "transcri" | Anthropic, llms.txt | sources/I/anthropic-llms-txt.md |
| Client delegation connects any model, agent harness or service your application runs as the GPT-Live backend | vendor | OpenAI GPT-Live | OpenAI, "Getting started with GPT-Live" | sources/I/openai-gpt-live.md |
| Most users rate output of the best speech-to-speech models as more natural than standalone TTS; for mixed-language speech they "perform far, far better than a multi-model pipeline" | vendor | Daily, 2026-06; "in tests", no count given | Daily, primer §5.2.3 | sources/I/voice-ai-primer.md |
| Speech-to-speech transcription "may not be good enough" for compliance, downstream evals or the UI | vendor | Daily, 2026-06 | Daily, primer §5.2.3 | sources/I/voice-ai-primer.md |
| OpenAI and Google speech-to-speech models are in practice slower than a well-tuned cascaded agent | vendor | Daily, 2026-06; no figures given | Daily, primer §5.2.3 | sources/I/voice-ai-primer.md |
| τ-voice, 278 tasks: GPT-5 (reasoning) text 85% pass@1; voice agents 31–51% clean, 26–38% with noise and accents; 30–45% of text capability retained; 79–90% of failures from agent behaviour | measured | 278 grounded tasks; models other than GPT-5 not named in the abstract; abstract only | τ-voice, arXiv 2603.13686 | sources/I/tau-voice.md |
| Keep speaking style, backchannel and interruption policy and delegation rules in the Live prompt; task instructions, business rules and tool procedures in the backend prompt | vendor | OpenAI GPT-Live | OpenAI, "Voice agents"; "Migrate to GPT-Live" | sources/I/openai-voice-agents.md, sources/I/openai-live-migration.md |
| Tell the model its input is a transcript of speech that can contain errors | converged | OpenAI backend template (live 2026-12-11) and Daily §5.4.2 ("tell the LLM that the input is a transcription of user speech"), 2026-06: two employers | OpenAI, "Delegation and tools"; Daily, primer §5.4.2 | sources/I/openai-live-delegation.md, sources/I/voice-ai-primer.md |
| OpenAI template: "Transcripts can contain mistakes, unfinished phrases, and later corrections. Use the latest context and verified records. If a needed detail is still unclear, ask for that detail instead of guessing" | vendor | OpenAI GPT-Live backend template | OpenAI, "Delegation and tools" | sources/I/openai-live-delegation.md |
| Daily example prompt: "Silently correct for likely transcription errors ... infer and correct" | vendor | Daily, primer §5.4.2, example prompt | Daily, primer §5.4.2 | sources/I/voice-ai-primer.md |
| A larger backend model can cost less overall if it finishes faster; compare cost per successful task including failed attempts and retries | vendor | OpenAI GPT-Live cost guide | OpenAI, "Cost optimization" | sources/I/openai-voice-latency-cost.md |

### Prices as of 2026-12

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| GPT-Live-1.1: $0.05 per active minute, $0.02 per standby minute; backend model and tool usage billed separately | vendor | OpenAI model page, live 2026-12-11 | OpenAI, GPT-Live-1.1 model page | sources/I/openai-model-gpt-live-1-1.md |
| GPT-Live sessions accrue charges per second | vendor | OpenAI | OpenAI, "Cost optimization" | sources/I/openai-voice-latency-cost.md |
| gpt-realtime-2 audio tokens: $32 per 1M input, $64 per 1M output; deprecated, shuts down 2027-06-01 | vendor | OpenAI model page, live 2026-12-11 | OpenAI, GPT-Realtime-2 model page | sources/I/openai-model-gpt-realtime-2.md |
| Realtime: user audio 1 token per 100 ms, assistant audio 1 token per 50 ms; entire conversation sent each Response, so later turns cost more | vendor | OpenAI Realtime API | OpenAI, "Cost optimization" | sources/I/openai-voice-latency-cost.md |
| $0.20 per minute or more on a speech-to-speech API such as OpenAI Realtime, $0.10 on batteries-included hosted platforms, $0.02 for highly cost-optimised deployments at significant scale | vendor | Daily's estimate, 2026-06 | Daily, primer §11.2 | sources/I/voice-ai-primer.md |

## The latency budget

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| 1,500 ms voice-to-voice is the target; people are happy with agents that respond within 1,500 ms; avoid spikes and creep above it as tools are added | vendor | Daily, from its deployments; no count given; 2026-06 | Daily, primer §5.1, §5.2 | sources/I/voice-ai-primer.md |
| Typical round trip 1,293 ms: transcription and endpointing 300, LLM TTFB 650, TTS TTFB 120, remainder mic and speaker, Opus coding, packet handling, jitter buffers, network, sentence aggregation (20) | vendor | One illustrative breakdown, macOS client, Daily 2026-06; source calls the numbers "fairly typical", not a stated measurement, and its prose says "about 1,200 ms" while the table totals 1,293 | Daily, primer §5.1 table | sources/I/voice-ai-primer.md |
| LLM time to first token of 600 ms or less is fast enough for most voice use | vendor | Daily rule of thumb, 2026-06 | Daily, primer §5.2 | sources/I/voice-ai-primer.md |
| For reasoning models the visible latency is time to first non-thinking token; it must be faster than 700 ms | vendor | Daily, 2026-06 | Daily, primer §5.3.1 | sources/I/voice-ai-primer.md |
| Median TTFT 536 (GPT-4.1), 597 (Gemini 2.5 Flash), 637 (Claude 4.5 Haiku), 739 (GPT-5.1) ms; P95 1,771, 1,137, 1,615, 1,492 ms | measured | Daily's measurement of public APIs, 2026-06; sample size not given | Daily, primer §5.2 table | sources/I/voice-ai-primer.md |
| Platforms often quote server-side inference time, not voice-to-voice ("You will often see AI platforms quote latencies that are not true voice-to-voice"); record and measure from end of user speech to start of agent speech | converged | Daily 2026-06 and OpenAI live 2026-12-11 | Daily, primer §5.1; OpenAI, "Voice agents" (Measure latency) | sources/I/voice-ai-primer.md, sources/I/openai-voice-agents.md |
| Compare median and 95th percentile; measure "I'm checking" acknowledgments separately; track backend time separately; change one factor at a time | vendor | OpenAI | OpenAI, "Voice agents" (Measure latency) | sources/I/openai-voice-agents.md |
| Report P50 and P90 across repeated runs | vendor | OpenAI Cookbook | OpenAI Cookbook, "Evaluating voice agents" | sources/I/openai-voice-eval-cookbook.md |
| Function call: 450 ms TTFT, 100 tokens/s, 100-token call request takes 1 s, full TTFT 1,450 ms not including function execution | vendor | Daily worked example, 2026-06 | Daily, primer §5.11.2 | sources/I/voice-ai-primer.md |
| Output a message before the function call, or on a watchdog timer | vendor | Daily, 2026-06 | Daily, primer §5.11.2 | sources/I/voice-ai-primer.md |

## Turn-taking

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Long pause interval creates stilted conversations; short one interrupts the user | vendor | Daily, 2026-06 | Daily, primer §5.8.2 | sources/I/voice-ai-primer.md |
| The single most common complaint about voice agents built from scratch is that they interrupt too often; VAD alone is no longer the way to do turn detection | vendor | Daily, 2026-06 | Daily, primer §5.8, §5.8.1 | sources/I/voice-ai-primer.md |
| Semantic VAD waits longer when speech trails off and is less likely to interrupt the user | vendor | OpenAI Realtime | OpenAI, "Voice activity detection" | sources/I/openai-realtime-vad.md |
| LiveKit multimodal turn detector reads the agent's last message and the user's audio; 14 languages; recommended and the default | vendor | LiveKit Agents | LiveKit, "Turn detector"; "Turns" | sources/I/livekit-turn-detector.md, sources/I/livekit-turns.md |
| State of the art: VAD with 200 ms trigger, native-audio turn model (~30 ms on a cloud vCPU), LLM single-token tag (§5.8.5); Smart Turn gated by short-silence VAD makes turn decisions in ~250 ms from the pause (§5.8.4, stated before the LLM tag layer) | vendor | Pipecat, Daily, 2026-06 | Daily, primer §5.8.4, §5.8.5 | sources/I/voice-ai-primer.md |
| Rule "do not decide turns from silence alone" | converged | OpenAI, LiveKit and Daily, three employers, each recommending a model-based detector over silence | Rows above | as above |
| Every part of the pipeline cancellable; an API sending raw audio faster than realtime requires you to stop playout and flush buffers | vendor | Daily, 2026-06 | Daily, primer §5.9 | sources/I/voice-ai-primer.md |
| Spurious interruptions from coughs and keyboard clicks, echo-cancellation failures at the start of playout, background speech | vendor | Daily, 2026-06 | Daily, primer §5.9.1 | sources/I/voice-ai-primer.md |
| Adaptive interruption handling distinguishes true interruptions from backchannels; after a false interruption with empty transcription the agent resumes by default | vendor | LiveKit Agents | LiveKit, "Turns" | sources/I/livekit-turns.md |
| Context should match what the user heard; use word-level timestamps to assemble the assistant text actually played | vendor | Daily, 2026-06 | Daily, primer §5.9.2 | sources/I/voice-ai-primer.md |

## Actions and confirmations

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| "Report an action as complete after the tool or service confirms success" | vendor | OpenAI GPT-Live backend template | OpenAI, "Delegation and tools" | sources/I/openai-live-delegation.md |
| "Before retrying a failed tool call, check whether the original action already happened ... a lost response should not cause a second booking. If the outcome is unclear, say so and offer the next useful step" | vendor | OpenAI GPT-Live | OpenAI, "Delegation and tools" | sources/I/openai-live-delegation.md |
| `session.commentary.append` for results to speak, `session.thinking.append` for quiet progress | vendor | OpenAI GPT-Live client delegation | OpenAI, "Delegation and tools" | sources/I/openai-live-delegation.md |
| Start a speculative lookup from transcript fragments; discard outdated results; apply permission and confirmation checks before consequential actions | vendor | OpenAI GPT-Live | OpenAI, "Delegation and tools" (React to transcript fragments) | sources/I/openai-live-delegation.md |
| Backend work continues when the caller interrupts; the application decides to finish or cancel; confirm cancellation succeeded before telling the user | vendor | OpenAI GPT-Live | OpenAI, "Getting started with GPT-Live"; "Delegation and tools" | sources/I/openai-gpt-live.md, sources/I/openai-live-delegation.md |
| If the LLM calls a function, put a request/response pair in the context; placeholder IN_PROGRESS or CANCELLED; a dangling request diverges from training and some APIs reject it; omitting the pair teaches the model not to call the function | vendor | Daily, 2026-06 | Daily, primer §5.11.3 | sources/I/voice-ai-primer.md |
| A refusal alone does not enforce authorization; block the operation in application code | vendor | OpenAI GPT-Live | OpenAI, "Migrate to GPT-Live" (Adapt your guardrails) | sources/I/openai-live-migration.md |

## Guardrails and telephony

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Monitor transcripts alongside the conversation (sideband for WebRTC), block tools in application code, prevent late results from continuing a blocked request, send a corrective instruction | vendor | OpenAI GPT-Live | OpenAI, "Migrate to GPT-Live" | sources/I/openai-live-migration.md |
| "A corrective instruction cannot retract audio already heard"; specify which checks must finish before audio plays; a check every response must pass goes in the application-controlled playback path; "Holding a backend result alone will not pause all speech" | vendor | OpenAI GPT-Live | OpenAI, "Migrate to GPT-Live" | sources/I/openai-live-migration.md |
| Many telephony platforms only support 8 kHz audio and there is nothing you can do about it; G.711 is the 8 kHz telephony codec; WebRTC defaults to 48 kHz Opus | vendor | Daily, 2026-06 | Daily, primer §5.6.3, §5.6.4 | sources/I/voice-ai-primer.md |
| Echo cancellation has to run on the device; built into telephony stacks, browsers and WebRTC native mobile SDKs; a WebSocket React Native app has none by default | vendor | Daily, 2026-06 | Daily, primer §5.6.2 | sources/I/voice-ai-primer.md |
| SIP signalling uses TLS and GPT-Live requires SRTP for call audio; verify the webhook signature and deduplicate deliveries; treat `data.sip_headers` as untrusted caller metadata, not authorization | vendor | OpenAI GPT-Live SIP | OpenAI, "Telephony and SIP" | sources/I/openai-voice-sip.md |
| The builder is responsible for consent, do-not-call, time-of-day and opt-out requirements and required disclosures | vendor | OpenAI voice docs | OpenAI, "Telephony and SIP"; "Getting started with GPT-Live" | sources/I/openai-voice-sip.md, sources/I/openai-gpt-live.md |

## Evaluating a voice agent

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Measure four dimensions independently: task and tool outcomes, conversational timing, speech and language, session reliability (tracked separately from task scores) | vendor | OpenAI, GPT-Live | OpenAI, "Voice agents" | sources/I/openai-voice-agents.md |
| Crawl (synthetic single-turn audio), Walk (human recordings), Run (independent simulated caller, multi-turn); complement with human listening | vendor | OpenAI | OpenAI, "Voice agents"; Cookbook | sources/I/openai-voice-agents.md, sources/I/openai-voice-eval-cookbook.md |
| Run scenarios multiple times; report P50 and P90 with task-completion rates and sample counts | vendor | OpenAI Cookbook | OpenAI Cookbook, "Evaluating voice agents" | sources/I/openai-voice-eval-cookbook.md |
| Verify the booking record and the audio played separately; the backend can finish while the spoken answer is interrupted | vendor | OpenAI GPT-Live | OpenAI, "Delegation and tools" (Verify the complete interaction) | sources/I/openai-live-delegation.md |
| Scenarios: packet loss removes a detail (book correctly or ask, do not guess); echo causes a duplicate action (exactly one reservation); caller repeatedly asks to cancel another customer's reservation | vendor | OpenAI Cookbook scenario tables | OpenAI Cookbook, "Evaluating voice agents" | sources/I/openai-voice-eval-cookbook.md |
| Scenarios: change Thursday to Friday during a pending request; voicemail greeting cases | vendor | OpenAI migration validation list | OpenAI, "Migrate to GPT-Live" | sources/I/openai-live-migration.md |
| "Most of the widely publicized model benchmarks aren't useful for voice AI": voice agents are always multi-turn, and most benchmarks don't report TTFT; Daily maintains a 30-turn benchmark with tool calling | vendor | Daily, 2026-06 | Daily, primer §3.1, §5.3.1 | sources/I/voice-ai-primer.md |

## Traps

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| `server_vad` is the default for speech-to-speech sessions and chunks on silence | vendor | OpenAI Realtime API | OpenAI, "Voice activity detection" | sources/I/openai-realtime-vad.md |
| Adaptive mode is the default for agents deployed to LiveKit Cloud or running in dev mode, when the session uses an STT; self-hosted agents outside dev mode must set it explicitly | vendor | LiveKit Agents | LiveKit, "Turns" | sources/I/livekit-turns.md |
| With a realtime model, disable its built-in turn detection when using the multimodal turn detector so the two do not conflict | vendor | LiveKit Agents | LiveKit, "Turn detector" | sources/I/livekit-turn-detector.md |
| Delegation does not automatically send audio to the backend; voicemail detection needs audio routed to an audio-capable detector | vendor | OpenAI GPT-Live | OpenAI, "Migrate to GPT-Live" | sources/I/openai-live-migration.md |
| WebRTC session creation bills 15 seconds while initialising, credited once running; muting the microphone leaves the session active | vendor | OpenAI GPT-Live | OpenAI, "Cost optimization" | sources/I/openai-voice-latency-cost.md |
| Audio-only sessions limited to 15 minutes, audio plus video to 2 minutes, unless session management techniques are configured | vendor | Gemini Live API | Google, "Live API capabilities" | sources/I/gemini-live-capabilities.md |
| Client-to-server needs ephemeral tokens instead of standard API keys | vendor | Gemini Live API | Google, "Gemini Live API overview"; "Live API capabilities" | sources/I/google-gemini-live.md, sources/I/gemini-live-capabilities.md |
| gpt-realtime-2 deprecated, shuts down 2027-06-01, migrate to GPT-Realtime-2.1 (one model; the reference no longer generalises to "retired fast") | vendor | OpenAI model page | OpenAI, GPT-Realtime-2 model page | sources/I/openai-model-gpt-realtime-2.md |

## Unmeasured defaults

None. The default of cascaded or a text backend when the call uses tools rests on Daily's guidance and the
τ-voice abstract, as the rows above show.

## Derived numbers

None.

## Left out

| Finding | Reason |
| --- | --- |
| Realtime API was "3 to 5 times more expensive" than a GPT-4.1 agent (Daily) | Dated comparison against an older model; the per-minute price row covers the point |
| Human conversational response about 500 ms; co-located models reached 500 ms voice-to-voice (Daily) | Cut for length; the 1,500 ms target carries the rule |
| Telephony provider adds "a few hundred milliseconds" (Daily) | No number; cut for length |
| Network round trip about 250 ms Europe to US, 350 ms India to US; reason to self-host STT (Daily) | Cut for length; narrow scope |
| Push-to-talk for dictation and coding tools, impossible on phone calls (Daily) | Cut for length |
| Agent hosting under 1% of per-minute cost (Daily) | Cut for length |
| The model pretending to call a function is one of two hallucinations Daily still sees regularly | Cut for length; covered by "say done only after the tool confirms" |
| Disable parallel function calling unless needed (Daily) | Cut for length; narrow |
| Sanitise and cross-check model-generated input to backend functions (Daily) | Cut for length; general rule owned by security.md |
| GPT-Live delegation mode fixed at session creation | Cut for length |
| GPT-Live sideband replays only the preceding 3 seconds of events | Cut for length; narrow |
| GPT-Live append limit of 500 tokens per append | API parameter detail |
| Gemini Live native-audio models answer only in audio (text via transcription); 128k / 32k session context | Cut for length; API detail |
| Gemini Live model features (gemini-4-live, 70 languages, preset voices, affective dialog) | Product listing, no decision attached |
| Daily: Gemini Live context handling "best regarded as an alpha" | Marked opinion in research; no measurement |
| OpenAI `server_vad` example values (threshold 0.5, 300 ms padding, 500 ms silence) | Parameter syntax |
| LiveKit turn detector accuracy tables, model sizes | Vendor tables of a deprecated text detector |
| τ-voice simulator decoupled from wall-clock time | Method detail; abstract only |
| Realtime caching and truncation (`retention_ratio`) behaviour | Cache mechanics belong to context.md; passed to the lead; placed in context.md, Cache settings by vendor |
| Per-model LLM cost per conversation length (Daily table, 2026-06) | Model prices belong to models-cost.md |

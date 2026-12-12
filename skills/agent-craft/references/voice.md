# Voice and phone agents

For an agent that talks: which audio architecture to build on, the latency it must hold, how it takes turns,
how it acts on what was said, and how to test it.

Contents: which architecture, the latency budget, turn-taking, actions and confirmations, guardrails and
telephony, evaluating a voice agent, traps.

## Which architecture

Speech-to-speech: one realtime model hears, reasons, calls tools and speaks (OpenAI Realtime API, Gemini Live
API). Cascaded: speech-to-text, a text model, text-to-speech, each stage replaceable (Pipecat, LiveKit). Split:
a full-duplex voice model talks and delegates reasoning and tools to a backend you choose (OpenAI GPT-Live).
Choose the audio architecture first, then build the rest as you would a text agent. `[vendor]`

| When | Do | Because |
| --- | --- | --- |
| The call uses tools, follows a policy, or accuracy matters | Cascaded, or a voice front over a text-model backend | Speech-to-speech models follow instructions and call tools less reliably than text models `[vendor]` |
| You already have a text agent | Put voice in front of it (GPT-Live client delegation, or a cascaded pipeline) | Business rules and tools stay in one backend `[vendor]` |
| You build on Claude | Cascaded, or Claude as the backend behind GPT-Live client delegation | Anthropic has no audio input, speech output or realtime endpoint (docs index, 2026-12-11) `[vendor]` |
| Conversational feel is the product and tasks are simple, or speech mixes languages | Speech-to-speech | Most users rate its voice more natural, and it handles mixed-language speech far better `[vendor]` |
| You need accurate transcripts for compliance, evals or the UI | Cascaded, with a dedicated speech-to-text model | Speech-to-speech transcription may not be good enough `[vendor]` |

- **Default to cascaded, or a text backend behind the voice, when the call uses tools.** Daily, which runs
  Pipecat Cloud, finds OpenAI and Google speech-to-speech models slower in practice than a well-tuned cascaded
  agent (2026-06). `[vendor]` On τ-voice (278 grounded tasks, 2026-03, abstract only), a GPT-5 reasoning text
  agent passed 85% at pass@1. Voice agents passed 31% to 51% in clean audio and 26% to 38% with noise and accents,
  keeping 30% to 45% of text capability. `[measured]`
- **Split the prompt in two.** Speaking style, backchannel, interruption policy and when to delegate go in the
  short voice prompt; task instructions, business rules, tools and procedures go in the backend prompt. `[vendor]`
- **Tell the backend it is reading a transcript.** Transcripts carry recognition errors, unfinished phrases and
  later corrections. `[converged]` OpenAI's backend template has the model use the latest context and ask for an
  unclear detail instead of guessing; Daily's example prompt has it silently correct likely errors. `[vendor]`
- **Compare cost per successful call, not per token.** A larger backend model can cost less overall when it
  ends the call sooner; count failed attempts and retries. `[vendor]`

### Prices as of 2026-12

| Option | Price | Scope |
| --- | --- | --- |
| GPT-Live 1.1 voice session | $0.05 per active minute, $0.02 per standby minute, billed per second; backend models and tools extra | OpenAI model page |
| OpenAI Realtime, `gpt-realtime-2` audio | $32 per 1M input tokens, $64 per 1M output; caller audio is 1 token per 100 ms, agent audio 1 per 50 ms; the whole conversation is resent each turn | OpenAI model page and cost guide; deprecated, shuts down 2027-06-01 |
| A whole voice agent, per minute | $0.20 or more on a speech-to-speech API, about $0.10 on hosted platforms, $0.02 for cost-optimised deployments at scale | Daily's estimate, 2026-06 |

## The latency budget

- **Aim for 1,500 ms from the end of the caller's speech to the start of the reply, and hold it as tools are
  added.** Daily reports from its deployments that callers are content within 1,500 ms. `[vendor]` Daily's
  breakdown of a typical cascaded round trip (macOS client, 2026-06) totals 1,293 ms: 300 for transcription and
  endpointing, 650 for the model's first byte, 120 for text-to-speech, the rest audio devices, codecs, buffers,
  network and sentence aggregation. `[vendor]`
- **Give the model about 600 ms to its first token.** Daily's rule of thumb for most voice use. For a reasoning
  model the clock runs to the first non-thinking token, which must come in under 700 ms. `[vendor]`
- **Watch the tail.** On public APIs (Daily, 2026-06), median time to first token was 536 to 739 ms and the 95th
  percentile 1,137 to 1,771 ms, across GPT-4.1, Gemini 2.5 Flash, Claude 4.5 Haiku and GPT-5.1. `[measured]`
- **Measure what the caller hears.** Vendor latency figures are often server-side inference time. Record both
  sides and time the gap between the caller's speech and the agent's. Report the median and the 90th or 95th
  percentile over repeated runs. Time an "I'm checking" apart from the useful answer, and change one factor at a
  time. `[converged]`
- **A tool call costs a second model pass.** In Daily's worked example (450 ms to first token, 100 tokens per
  second, a 100-token call), the first usable token arrives at 1,450 ms before the tool itself runs. Say
  something before a slow call, or when a watchdog timer fires. `[vendor]`

## Turn-taking

- **Do not decide the end of a turn from silence alone.** A long threshold makes the talk stilted and a short
  one cuts people off; agents built without a framework are most often faulted for interrupting. Use a detector
  that reads the words or the audio: OpenAI's semantic VAD, or LiveKit's multimodal turn detector (the agent's
  last message plus the caller's audio, 14 languages). Pipecat stacks a 200 ms VAD trigger, a native-audio turn
  model (about 30 ms on a cloud vCPU) and a one-token turn tag from the model; Daily reports its VAD and turn
  model deciding about 250 ms after the caller pauses. `[converged]`
- **Make every stage cancellable and stop playback fast.** An API that sends raw audio faster than real time
  leaves stopping playout and flushing buffers to you. `[vendor]`
- **Tell a real interruption from a backchannel.** A cough, a keyboard click, the agent's own first syllables
  leaking past echo cancellation, or background speech can trigger one. LiveKit's adaptive interruption
  handling separates barge-in from "mm-hm" and resumes after an interruption that yields no words. `[vendor]`
- **Keep the context to what the caller heard.** The model writes faster than real time, so after an
  interruption trim the agent's message to the words actually played, using word-level timestamps. `[vendor]`

## Actions and confirmations

- **Say an action is done only after the tool confirms it.** A spoken confirmation is a claim until the record
  shows it. `[vendor]`
- **Check before retrying a write.** A lost response must not cause a second booking. Look up whether the
  action happened; when it is unclear, say so and offer the next step. `[vendor]`
- **Keep talking while the backend works, and speak only verified results.** GPT-Live takes results to say
  aloud apart from quiet progress notes. Start a lookup from transcript fragments before the caller finishes,
  and discard it if they change the request. `[vendor]`
- **Interrupting the talk does not stop the work.** Backend work keeps running when the caller interrupts.
  Your application decides whether to finish or cancel, and confirms a cancellation succeeded before saying so.
  `[vendor]`
- **Give every tool call a result in the context.** Models expect request and response in pairs. For a call
  still running or cut off by an interruption, insert a placeholder result (in progress, cancelled). A dangling
  request breaks some APIs, and dropping the pair teaches the model not to call the tool. `[vendor]`
- **Enforce permissions and confirmations in application code.** A spoken refusal does not stop the booking;
  blocking the operation does. `[vendor]` Where to confirm: ([approvals.md](approvals.md), When to ask).

## Guardrails and telephony

- **Run guardrails on the transcript stream beside the audio, and block in code.** A full-duplex model keeps
  talking while checks run. Watch both transcripts over a server-side connection, block the affected tool in
  application code, stop late results from continuing a blocked request, then redirect the model. `[vendor]`
- **Audio already played cannot be recalled.** Decide which checks must finish before audio plays. If every
  utterance must pass a check, put it in a playback path your application controls; holding back a backend
  result does not pause all speech. `[vendor]`
- **Expect 8 kHz audio on the phone.** Many telephony paths carry only 8 kHz (G.711) and nothing downstream
  restores it; WebRTC defaults to 48 kHz Opus. `[vendor]`
- **Echo cancellation runs on the device.** Browsers, WebRTC mobile SDKs and telephony stacks include it. A
  capture path you build yourself, such as a WebSocket React Native app, has none by default. `[vendor]`
- **On SIP, trust nothing the call carries.** OpenAI's GPT-Live SIP guide: signalling over TLS, media over
  SRTP. Verify the incoming-call webhook signature, deduplicate deliveries, and treat SIP headers as untrusted
  caller metadata, not authorization. `[vendor]`
- **Consent, do-not-call, time-of-day and opt-out rules and disclosures are the builder's to meet,** as
  OpenAI's voice docs state. `[vendor]` The law itself: ([data-compliance.md](data-compliance.md), Regulation
  that reaches builders).

## Evaluating a voice agent

The general method is in [evals.md](evals.md). A voice eval adds this.

- **Score the task and the conversation separately.** Task and tool outcomes: arguments, permissions, final
  application state, a spoken confirmation that matches the action. Conversational timing: latency, unwanted
  silence, overlap, yielding to interruptions. Speech recognition: accents, noise, names, numbers. Session
  reliability (dropped audio, timeouts) kept apart from task scores. `[vendor]`
- **Add realism in three stages:** synthetic single-turn audio, then real recordings, then an independent
  simulated caller in a full-duplex conversation. Add human listening for pronunciation and pace. `[vendor]`
- **Run each scenario several times** and report the median and 90th percentile with sample counts, beside
  completion rates. `[vendor]`
- **Check the record and the played audio separately.** The backend can finish while the spoken answer is cut
  off. `[vendor]`
- **Include the cases text evals miss.** Packet loss that drops a detail (book correctly or ask). Echo that
  repeats a request (exactly one reservation). A caller who keeps asking for an unauthorised cancellation. A
  change of day mid-request. A voicemail greeting. `[vendor]`
- **Public model benchmarks say little about voice.** Voice is always multi-turn, and most widely publicised
  benchmarks test neither long multi-turn conversations nor time to first token; Daily keeps a 30-turn
  benchmark with tool calls for this reason. `[vendor]`

## Traps

- **OpenAI Realtime turn detection defaults to silence.** `server_vad` is the default; semantic VAD has to be
  chosen. `[vendor]`
- **LiveKit's adaptive interruption handling is on by default only on LiveKit Cloud and in dev mode,** and
  then only when the session uses speech-to-text. A self-hosted agent must set it. With an external turn
  detector, turn off the realtime model's own. `[vendor]`
- **GPT-Live delegation does not send audio to the backend on its own.** A decision that needs the sound
  itself, such as a voicemail beep, needs audio routed to an audio-capable detector. `[vendor]`
- **Creating a GPT-Live WebRTC session bills 15 seconds up front,** credited once it runs, which adds up for
  apps that reconnect often. A muted microphone still bills as active. `[vendor]`
- **Gemini Live sessions end at 15 minutes for audio and 2 minutes for audio with video** unless session
  management extends them. A client that connects directly needs ephemeral tokens, not an API key. `[vendor]`
- **Pin the realtime model and plan its retirement.** `gpt-realtime-2` is deprecated, with shutdown on
  2027-06-01 and GPT-Realtime-2.1 named as its replacement. `[vendor]`

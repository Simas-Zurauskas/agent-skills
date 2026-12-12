# Data and compliance

Which provider may see which data, what each feature keeps and for how long, and what the law asks of a
product built on a model. Retention terms and legal dates move: check the vendor's current page and the
official text before relying on a line here.

Contents: what leaves and what is kept, logs traces and caches, secrets and hidden context, regulation that
reaches builders, traps.

## What leaves and what is kept

- **Retention is a property of each feature you call, not of the account.** Zero data retention (ZDR) covers
  a listed set of endpoints and features; anything else in the same request keeps data under its own terms.
  List every endpoint, server tool and hosted feature the product calls and check each against the vendor's
  eligibility table before regulated data goes through it. `[vendor]`
- **A request that succeeds is not proof of coverage.** Under Anthropic's Legacy ZDR the API does not block an
  ineligible feature; its data follows that feature's standard policy. Only HIPAA-ready organisations get a 400
  error. ZDR is not a BAA either: Anthropic's web fetch tool is ZDR-eligible and not HIPAA-eligible. `[vendor]`
- **Hosted agent services keep sessions by design.** Claude Managed Agents has no HIPAA cover, and no ZDR
  except self-hosted under Legacy ZDR; OpenAI's Agents API has no ZDR, even with a self-hosted sandbox.
  `[vendor]` If the data may not be kept, run your own loop ([frameworks.md](frameworks.md), Which layer to buy,
  which to own).
- **Turn storage off where an API stores by default.** OpenAI keeps Response objects for 30 days unless
  `store` is false, and items in a Conversation have no 30-day limit; Google's Interactions API defaults
  `store` to true. An app that never sets the flag keeps data. `[vendor]`
- **Zero data retention stops at the vendor you contract with.** MCP servers, fetched websites and other third
  parties a request reaches keep data under their own terms. OpenAI says data sent to an MCP server follows that
  server's retention policy; Anthropic's Legacy ZDR excludes third-party integrations, and website publishers
  may keep web fetch request data. Check the terms of every party in the path. `[vendor]`
- **Retention settings do not travel.** Anthropic enables ZDR per organisation, OpenAI per organisation or
  project, Bedrock per Region. An Anthropic ZDR approval does not cover the same models on Google's platform.
  Check the setting where the request lands. `[vendor]`
- **Keeping inference in one region costs more.** Anthropic's `inference_geo: "us"` multiplies all token prices
  by 1.1 on Claude 4.6 and later (Claude API, Claude Platform on AWS, Anthropic-managed Google Cloud); OpenAI's
  regional processing adds 10% for models released from 2026-03-05 (both as of 2026-12). `[vendor]`

### Defaults by vendor, as of 2026-12

- **Anthropic API.** Prompts and outputs are not retained by default. Covered Models (Claude Fable 5 to 5.2,
  Mythos 5 to 5.2) require 30-day retention and are refused under Legacy ZDR unless authorised or under
  Enterprise Frontier Safeguards. Outside ZDR: batch (29 days), Files API (until deleted or expired), code
  execution and programmatic tool calling (up to 30 days), Agent Skills, the MCP connector, message threads,
  Managed Agents, and web search and web fetch from version 20260209 unless dynamic filtering is off. Flagged
  content can be kept up to 2 years under any arrangement. Computer use and the browser toolset are client-side
  and ZDR-eligible except on Covered Models; computer use is HIPAA-eligible, the browser toolset is not.
  `[vendor]`
- **OpenAI API.** Abuse-monitoring logs up to 30 days on most endpoints; ZDR needs approval and forces `store`
  to false. Outside ZDR: Conversations, ChatKit threads, Agents, Assistants, vector stores, files, fine-tuning,
  evals, batches. Image and file inputs flagged as possible CSAM are kept for review even under ZDR, and
  background mode stores response data for a while even with `store` false or ZDR. `[vendor]`
- **Google Gemini platform.** ZDR takes an action per feature. Grounding with Google Search keeps queries up to
  3 days and with Google Maps keeps prompts and output 30 days; neither can be switched off. `[vendor]`
- **AWS Bedrock.** Retention mode `none`, `default` or `aws_review` per account or project, per Region. Claude
  Fable 5.x needs `aws_review` and keeps prompts and completions up to 30 days inside AWS. `[vendor]`

## Logs, traces and caches

Capture defaults and redaction order: [observability.md](observability.md), Content capture and personal data.

- **Every trace, log and eval set is a copy of user data with its own retention.** Anthropic's OpenTelemetry
  export gives spans the ZDR eligibility of the feature that produced them, and once delivered they sit with
  the service you chose. OpenAI keeps evals until deleted, outside ZDR. The OpenTelemetry GenAI convention sets
  no retention for content a hook uploads elsewhere by reference: you set it. OWASP LLM02:2026 asks for logs and
  traces scrubbed before they reach an APM tool, and reasoning traces redacted as output. `[vendor]` `[spec]`
- **Embeddings, fine-tunes and adapters are copies too.** Inversion recovers text from leaked vectors, so an
  embeddings-only backup counts as a breach of the source documents, and data that shaped weights or adapters
  stays extractable after the source is deleted. An erasure request has to reach every derived store. `[spec]`
- **Caches hold content for up to a day.** OpenAI's prompt caching may keep encrypted key-value tensors on
  GPU-local storage up to 24 hours. Gemini's implicit caching is on by default, in memory and on some models in
  durable storage, deleted within 24 hours; durable caching can be switched off per project. `[vendor]`
  Isolation between tenants: [context.md](context.md), Cache settings by vendor.
- **Keep personal data out of schemas.** Anthropic caches structured-output and strict-tool schemas up to 24
  hours outside its PHI protections, property names, enum values and patterns included. `[vendor]`

## Secrets and hidden context

- **Assume everything in the context can reach the user.** OWASP LLM08:2026 (Hidden Context Exposure) treats
  the system prompt, retrieved policy text and tool schemas as discoverable. Credentials embedded there rate
  high severity on their own, and hidden context is never the authorisation boundary. `[spec]`
- **Keep credentials where the model cannot read them.** No secrets, credentials or regulated data in a system
  prompt (LLM02:2026); hold them in the systems the model calls and inject them outside the agent's reach
  ([security.md](security.md), Controls that bound damage). `[spec]`
- **Send only the fields the task needs.** LLM02:2026 asks for minimised context to external providers and no
  automatic full-record append unless a template justifies it, and redaction by classifiers, since regex misses
  encoded and cross-lingual output. Authorisation belongs inside the index query ([retrieval.md](retrieval.md),
  Permissions and tenancy). `[spec]`
- **Seed canaries.** Put fake credentials in agent and pipeline context and treat any use as an incident, as one
  security firm (Dragos) advises. `[vendor]`

## Regulation that reaches builders

Dates are from the official texts as read on 2026-12-11. Check the official text for the date that applies.

### EU AI Act dates, as of 2026-12

| Date | What applies | To whom |
| --- | --- | --- |
| 2025-08-02 | General-purpose model duties; Commission fines from 2026-08-02 | The model vendor |
| 2026-08-02 | Article 50: tell people they deal with an AI; machine-readable marking of generated content | Whoever ships the chatbot, generator or agent under its name |
| 2026-12-02 | Marking grace period ends for generators on the market before 2026-08-02; bans on generating non-consensual intimate imagery of an identifiable person and child sexual abuse material | Providers and deployers |
| 2027-12-02 | High-risk duties for Annex III uses | Providers and deployers of those systems |
| 2028-08-02 | High-risk duties for AI embedded in Annex I products | Providers and deployers of those systems |

The Digital Omnibus (Regulation (EU) 2026/1744, in force 2026-07-27) postponed the high-risk dates. Article 50
was not postponed, and chatbot disclosure had no grace period. `[spec]`

- **Whoever ships it under their name is the provider.** A company offering a chatbot, image generator or agent
  under its own name, free or paid, is the Article 50 provider even on another company's model. Model duties
  stay with the model vendor unless you significantly modify the model (one secondary summary of the
  Commission's guidelines: more than about one third of the original training compute). Repurposing a general
  system for a high-risk use makes you the provider of a high-risk system (Article 25). `[spec]`
- **Disclosure covers agents.** An agent dealing with the person instructing it or with others (bookings,
  correspondence, purchases) discloses that it is an AI and on whose behalf it acts. Where you cannot tell in
  advance whether a person will be reached, design it to disclose whenever that is reasonably likely, and to
  tell the instructing person at key steps such as authorisation and reporting. One prominent notice before the
  first interaction usually suffices; add reminders for vulnerable users, financial, legal or health advice,
  companions and agent actions, and disclose whenever asked. A notice only in the terms does not count. `[spec]`
- **Marking covers content people see, not code.** Source code, JSON, SQL, configuration, agent-to-agent
  messages, short labels and unseen agent actions such as a web request are out of scope; text, images, audio
  and video an agent produces for people are in. `[spec]`
- **Test an image or video generator against the bans before launch.** The ban reaches a provider when such
  output is "a reasonably foreseeable and reproducible outcome" without adequate safeguards. Fines reach EUR 35M
  or 7% of worldwide turnover for banned practices and EUR 15M or 3% for Article 50 breaches, whichever is
  higher (for small and medium firms, whichever is lower). `[spec]`
- **Log and oversight duties apply to high-risk systems only.** Most LLM products are not high-risk unless used
  in an Annex III area such as education, employment or access to essential services. A high-risk system
  records events automatically, providers and deployers keep those logs at least six months, and it is built
  for human oversight. `[spec]`

### Other rules and frameworks, as of 2026-12

- **Colorado SB26-189** (signed 2026-05-14) covers automated decisions in education, employment, housing,
  lending, insurance, health care and essential government services. From 2027-01-01 developers document uses,
  training-data categories and limits for deployers. Deployers give notice at the point of interaction, a
  plain-language account within 30 days of an adverse decision, and human review on request. Both keep records
  3 years. `[spec]`
- **California's AI Transparency Act** has applied since 2026-08-02 to a public generative system with over
  1,000,000 monthly visitors or users: a free detection tool and latent disclosures in generated image, video
  and audio. `[spec]`
- **ISO/IEC 42001** certifies an organisation's AI management system, not a product. **NIST AI RMF 1.0** is
  voluntary; its Generative AI Profile (AI 600-1) recommends red-teaming for prompt injection and data leakage.
  `[spec]`

## Traps

- **A ZDR contract read as a promise about the whole product.** It covers listed features on one account,
  project or Region; batch jobs, files, hosted tools, stored responses and third-party servers sit outside it.
  `[vendor]`
- **Legal dates taken from a security catalogue.** OWASP LLM02:2026 gives the EU high-risk obligations as
  starting August 2026; the Omnibus moved them to 2027-12-02 and 2028-08-02. `[spec]`
- **The SDK and the API disagree on storage.** The OpenAI Agents SDK (v1.0.0-alpha.6) leaves server storage
  off while the Responses API underneath stores by default. Check the layer that sends the request. `[vendor]`
- **A model upgrade that changes retention.** Anthropic's Covered Models require 30-day retention where older
  models needed none, and Azure will end Modified Abuse Monitoring for models released from 2026-11-01. Recheck
  retention on every model change. `[vendor]`

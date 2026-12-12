# Evidence for data-compliance.md

Sources for every sourced claim in [../data-compliance.md](../data-compliance.md), in the order the claims
appear. "Saved copy" is a path under `~/dev/ai/SKILLS/_research/ai-systems-v2/`. Vendor documentation pages
were read as saved on 2026-12-11.

## What leaves and what is kept

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| ZDR covers a listed set of endpoints and features; features outside it keep data under their own terms; check the eligibility table per feature | vendor | Anthropic Claude API and OpenAI API docs, read 2026-12-11. Anthropic: "The feature eligibility table lists which API features each arrangement covers"; OpenAI: "Zero Data Retention ineligible endpoints or capabilities may retain application state when used, even if you have Zero Data Retention enabled" | Anthropic, "API and data retention", platform.claude.com/docs/en/manage-claude/api-and-data-retention; OpenAI, "Data controls in the OpenAI platform", developers.openai.com/api/docs/guides/your-data | sources/G/a-anthropic-zdr.md; sources/G/a-openai-data-controls.md |
| Under Anthropic's Legacy ZDR the API does not block an ineligible feature; its data follows the feature's standard policy; only HIPAA-ready organisations get a 400 error | vendor | Anthropic feature eligibility table, "No" value rules: "Under Legacy ZDR and EFS ZDR, don't rely on the API to block the feature"; "Under HIPAA readiness, the API blocks requests ... and returns a 400 error" | Anthropic, "API and data retention", as above | sources/G/a-anthropic-zdr.md |
| ZDR is not a BAA: the web fetch tool is ZDR-eligible and not HIPAA-eligible | vendor | Anthropic: "the web fetch tool is marked 'Yes' for ZDR and 'No' for HIPAA ... a request that succeeds isn't proof of coverage" | Anthropic, "API and data retention", as above | sources/G/a-anthropic-zdr.md |
| Claude Managed Agents is not eligible for HIPAA, and not for ZDR except self-hosted Managed Agents under Legacy ZDR | vendor | Anthropic docs read 2026-12-11; sessions store history, sandbox state and outputs server-side | Anthropic, "Claude Managed Agents overview", platform.claude.com/docs/en/managed-agents/overview; Anthropic, "API and data retention" (Managed Agents features row) | sources/C/anth-managed-agents-overview.md; sources/G/a-anthropic-zdr.md |
| OpenAI's Agents API has no ZDR, and a self-hosted sandbox does not make it ZDR-eligible | vendor | OpenAI docs: "does not support Zero Data Retention (ZDR). Choosing a self-hosted sandbox does not make the Agents API ZDR-eligible" | OpenAI, "Agents API", developers.openai.com/api/docs/guides/agents-api | sources/C/openai-agents-api-overview.md |
| OpenAI keeps Response objects for 30 days unless `store` is false; items in a Conversation have no 30-day limit | vendor | OpenAI "Conversation state" page: "Response objects are saved for 30 days by default ... You can disable this behavior by setting store to false"; "Conversation objects and items in them are not subject to the 30 day TTL". The migration guide and data-controls page say "at least 30 days" | OpenAI, "Conversation state", developers.openai.com/api/docs/guides/conversation-state; OpenAI, "Migrate to the Responses API", developers.openai.com/api/docs/guides/migrate-to-responses | sources/C/openai-conversations.md; sources/C/openai-migrate-responses.md |
| Google's Interactions API defaults `store` to true | vendor | Gemini platform data governance: "If you do not specify a value for store, it defaults to true for all models" | Google Cloud, "Gemini platform and zero data retention", cloud.google.com/vertex-ai/generative-ai/docs/data-governance | sources/G/a-vertex-zdr.md |
| ZDR stops at the contracted vendor: MCP servers, fetched websites and other third parties keep data under their own terms | vendor | OpenAI: "data sent to an MCP server is subject to their data retention policies"; "Data transmitted to third-party services ... subject to their data retention policies". Anthropic: third-party integrations not covered by Legacy ZDR; website publishers may retain web fetch request data | OpenAI, "Data controls in the OpenAI platform"; Anthropic, "API and data retention" | sources/G/a-openai-data-controls.md; sources/G/a-anthropic-zdr.md |
| Anthropic enables ZDR per organisation; OpenAI per organisation or project; Bedrock retention per Region; an Anthropic ZDR approval does not cover the same models on Google's platform | vendor | Anthropic: "ZDR is enabled per organization". OpenAI: organisation-level and project-level controls. AWS: "The setting is per-Region ... does not propagate to other Regions". Google: "Existing ZDR approvals for the direct Anthropic API don't apply to the Gemini platform" | Anthropic, "API and data retention"; OpenAI, "Data controls"; AWS, "Data retention", docs.aws.amazon.com/bedrock/latest/userguide/data-retention.html; Google Cloud, "Gemini platform and zero data retention" | sources/G/a-anthropic-zdr.md; sources/G/a-openai-data-controls.md; sources/G/a-bedrock-data-retention.md; sources/G/a-vertex-zdr.md |
| Anthropic: `inference_geo: "us"` on Claude 4.6 and later applies a 1.1x multiplier to all token pricing categories, on the Claude API, Claude Platform on AWS and Claude Models on Google Cloud (Anthropic managed); Bedrock and Google-managed Google Cloud price regions independently. OpenAI: "Regional processing (data residency) adds 10% for models released on or after March 5, 2026" | vendor | Pricing pages, live 2026-12 | Anthropic, "Pricing", https://platform.claude.com/docs/en/about-claude/pricing; OpenAI, "Pricing", https://platform.openai.com/docs/pricing | sources/H/anthropic-pricing.md; sources/H/openai-pricing.md |

### Defaults by vendor, as of 2026-12

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Anthropic: prompts and outputs not retained by default; Covered Models (Claude Fable 5, 5.1, 5.2; Mythos 5, 5.1, 5.2) require 30-day retention and are unavailable under Legacy ZDR unless expressly authorised or under Enterprise Frontier Safeguards ZDR | vendor | Claude API, read 2026-12-11 | Anthropic, "API and data retention" | sources/G/a-anthropic-zdr.md |
| Anthropic features outside ZDR: batch (29-day retention), Files API (until deleted or expiry), code execution (container data up to 30 days), programmatic tool calling (up to 30 days), Agent Skills, MCP connector, message threads, Managed Agents, `web_search_20260209` and `web_fetch_20260209` and later unless dynamic filtering is off (`allowed_callers: ["direct"]`) | vendor | Feature eligibility tables, read 2026-12-11 | Anthropic, "API and data retention" | sources/G/a-anthropic-zdr.md |
| Anthropic: flagged content may be retained up to 2 years whatever the arrangement | vendor | "Retention regardless of arrangement" | Anthropic, "API and data retention" | sources/G/a-anthropic-zdr.md |
| Computer use: ZDR eligible (excludes Covered Models) and HIPAA eligible, a client-side tool whose screenshots and files stay in your environment. Browser use tool: ZDR eligible (excludes Covered Models), not HIPAA eligible | vendor | Anthropic tool docs, data-handling tables, live 2026-12 | Anthropic, "Computer use tool", https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool; "Browser use tool", https://platform.claude.com/docs/en/agents-and-tools/tool-use/browser-use-tool | sources/I/anthropic-computer-use-docs.md; sources/I/anthropic-browser-use-tool.md |
| OpenAI: abuse-monitoring logs retained up to 30 days by default; ZDR and Modified Abuse Monitoring need prior approval; ZDR treats `store` as false | vendor | OpenAI API, read 2026-12-11; endpoint table shows 30 days for most endpoints, none for some (transcription, moderations) | OpenAI, "Data controls in the OpenAI platform" | sources/G/a-openai-data-controls.md |
| OpenAI endpoints not ZDR-eligible: conversations, chatkit threads, agents, assistants and threads, vector stores, files, fine-tuning jobs, evals, batches (also audio voices) | vendor | Endpoint table, read 2026-12-11 | OpenAI, "Data controls in the OpenAI platform" | sources/G/a-openai-data-controls.md |
| OpenAI: image and file inputs flagged as possible CSAM are retained for manual review even under ZDR | vendor | "Image and file inputs" section | OpenAI, "Data controls in the OpenAI platform" | sources/G/a-openai-data-controls.md |
| OpenAI background mode temporarily stores response data even when `store` is false or ZDR is used (roughly 10 minutes on disk with the default completion window) | vendor | Background mode guide; data controls `/v1/responses` notes, read 2026-12-11 | OpenAI, "Background mode", platform.openai.com/docs/guides/background; OpenAI, "Data controls in the OpenAI platform" | sources/H/openai-background.md; sources/G/a-openai-data-controls.md |
| Gemini platform: ZDR needs action per area; Grounding with Google Search stores queries up to 3 days, Grounding with Google Maps stores prompts, context and output 30 days; neither can be disabled | vendor | Google models on the Gemini platform, read 2026-12-11 | Google Cloud, "Gemini platform and zero data retention" | sources/G/a-vertex-zdr.md |
| Bedrock: retention modes `none`, `default`, `aws_review` (and legacy `provider_data_share`) per account or project, per Region; Claude Fable 5, 5.1, 5.2 require `aws_review` and keep prompts and completions within AWS up to 30 days | vendor | AWS Bedrock docs, read 2026-12-11 | AWS, "Data retention", docs.aws.amazon.com/bedrock/latest/userguide/data-retention.html | sources/G/a-bedrock-data-retention.md |

## Logs, traces and caches

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Anthropic OpenTelemetry export: spans have the same ZDR eligibility as the feature that produces them; after delivery the data is held by the chosen service under its retention | vendor | Beta feature, Claude API, read 2026-12-11 | Anthropic, "API and data retention" (Other features table) | sources/G/a-anthropic-zdr.md |
| OpenAI `/v1/evals`: application state kept until deleted; not ZDR-eligible | vendor | Endpoint table, read 2026-12-11 | OpenAI, "Data controls in the OpenAI platform" | sources/G/a-openai-data-controls.md |
| When a hook stores content externally by reference, the OpenTelemetry GenAI convention "does not prescribe the URI scheme, object layout, serialization format, retention policy, or access mechanism" | spec | OpenTelemetry GenAI semantic conventions, spans document (status Development), read 2026-12-11 | OpenTelemetry, "Semantic conventions for generative client AI spans", github.com/open-telemetry/semantic-conventions-genai | sources/E/otel-genai-spans-raw.md |
| Scrub logs and traces before APM ingestion; classify and redact reasoning traces as first-class output, never log raw traces to unrestricted observability | spec | OWASP Top 10 for LLM Applications 2026 edition, LLM02 Tier 1 item 7 and Tier 2 item 4 | OWASP GenAI, "LLM02:2026 Sensitive Information Disclosure", genai.owasp.org/llm2026/llm022026-sensitive-information-disclosure/ | sources/G/g-owasp26-llm022026.md |
| Inversion reconstructs plaintext from leaked vectors, so an "embeddings-only" backup is a source-document breach; data that influenced weights, embeddings or adapters stays extractable after source deletion, straining GDPR Article 17 erasure | spec | OWASP LLM02:2026, introduction, example 3, and Tier 3 item 2 (verifiable erasure across raw data, embeddings, checkpoints and adapters) | OWASP GenAI, as above | sources/G/g-owasp26-llm022026.md |
| OpenAI prompt caching may store encrypted key/value tensors in GPU-local storage, not retained after the 24-hour expiration | vendor | `/v1/chat/completions` and `/v1/responses` notes, read 2026-12-11 | OpenAI, "Data controls in the OpenAI platform" | sources/G/a-openai-data-controls.md |
| Gemini implicit caching on by default; in memory, and on models with durable caching also at rest; deleted no later than 24 hours after writing; durable caching can be disabled per project | vendor | Google models on the Gemini platform, read 2026-12-11 | Google Cloud, "Gemini platform and zero data retention" | sources/G/a-vertex-zdr.md |
| Anthropic caches structured-output and strict-tool JSON schemas up to 24 hours since last use, outside PHI protections; covers property names, enum values, const values and pattern expressions | vendor | Claude API, PHI handling guidelines and feature table, read 2026-12-11. Prompts and responses stay under ZDR; only the schema is cached ("Yes (qualified)") | Anthropic, "API and data retention"; Anthropic, "Structured outputs", platform.claude.com/docs/en/build-with-claude/structured-outputs | sources/G/a-anthropic-zdr.md; sources/A/a_structured.md |

## Secrets and hidden context

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Hidden context (system prompt, retrieved policy text, tool schemas) is discoverable; embedded credentials or tokens rate "high" severity; hidden context must not be relied on as an authorisation boundary | spec | OWASP Top 10 for LLM Applications 2026 edition, LLM08 Hidden Context Exposure | OWASP GenAI, "LLM08:2026 Hidden Context Exposure", genai.owasp.org/llm2026/llm082026-hidden-context-exposure/ | sources/G/g-owasp26-llm082026.md |
| Never store secrets, credentials or regulated data in system prompts | spec | OWASP LLM02:2026, Tier 1 item 4 | OWASP GenAI, "LLM02:2026" | sources/G/g-owasp26-llm022026.md |
| Send only task-required fields to external providers; disable auto-context (full-record append) unless justified per template | spec | OWASP LLM02:2026, Tier 1 item 2 | OWASP GenAI, "LLM02:2026" | sources/G/g-owasp26-llm022026.md |
| Sanitise with classifiers, not regex alone; regex fails on encoded and cross-lingual output | spec | OWASP LLM02:2026, Tier 1 item 5 | OWASP GenAI, "LLM02:2026" | sources/G/g-owasp26-llm022026.md |
| Enforce document- and chunk-level authorisation inside the index query, not at the application layer after retrieval | spec | OWASP LLM02:2026, Tier 1 item 3 | OWASP GenAI, "LLM02:2026" | sources/G/g-owasp26-llm022026.md |
| Seed canaries: fake credentials in agent and pipeline context, any use treated as an incident | vendor | One security firm's recommendation 4. The saved copy is a small-model extraction of the page, not verbatim (the page returned only a tracking pixel to the text reader); kept as guidance only, no figures | Dragos, "AI supply chain security: canary tokens", 2026-11-19, dragos.com/blog/ai-supply-chain-security-canary-tokens | sources/G/a-dragos-canary.md |

## Regulation that reaches builders

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| General-purpose model provider obligations apply from 2025-08-02; Commission enforcement powers, including fines, from 2026-08-02 | spec | Commission page on GPAI guidelines | European Commission, "Guidelines for providers of general-purpose AI models", digital-strategy.ec.europa.eu/en/policies/guidelines-gpai-providers | sources/G/c-ec-gpai-guidelines.md |
| Article 50 applies from 2026-08-02 to all in-scope systems; the only grandfathering is for Art. 50(2) marking by generative systems placed on the market before 2026-08-02, with conformity by 2026-12-02; the Art. 50(1) disclosure duty applies from 2026-08-02 | spec | Commission Guidelines on Art. 50, C(2026) 7702, 2026-11-05, para. 153; Omnibus recital 38 (four-month transitional period) | European Commission, Art. 50 guidelines, digital-strategy.ec.europa.eu/en/policies/guidelines-transparency-ai-generated-content; Regulation (EU) 2026/1744, eur-lex.europa.eu/eli/reg/2026/1744/oj/eng | sources/G/c-ec-art50-guidelines-full.md; sources/G/c-omnibus-reg-2026-1744.md |
| New Art. 5(1)(ba) and (bb) bans (non-consensual intimate material of an identifiable person; child sexual abuse material) apply from 2026-12-02 | spec | Regulation (EU) 2026/1744, amendment to Art. 113 | Regulation (EU) 2026/1744 | sources/G/c-omnibus-reg-2026-1744.md |
| Annex III high-risk duties (Chapter III Sections 1 to 3) apply from 2027-12-02; Annex I from 2028-08-02 | spec | Regulation (EU) 2026/1744, amendment to Art. 113; Commission news item | Regulation (EU) 2026/1744; European Commission, "AI Omnibus enters into force", 2026-07-27 | sources/G/c-omnibus-reg-2026-1744.md; sources/G/c-ec-omnibus-enters-force.md |
| The Digital Omnibus, Regulation (EU) 2026/1744, entered into force 2026-07-27 | spec | Commission news item | European Commission, "AI Omnibus enters into force", digital-strategy.ec.europa.eu/en/news/ai-omnibus-enters-force | sources/G/c-ec-omnibus-enters-force.md |
| A company offering a chatbot, image generator or agent under its own name or trademark, for payment or free, is the Art. 50 provider | spec | Commission Art. 50 guidelines, paras. 10 and 11 with example | European Commission, Art. 50 guidelines | sources/G/c-ec-art50-guidelines-full.md |
| Only those making significant modifications to a model take on GPAI provider duties | spec | Commission page on GPAI guidelines | European Commission, GPAI guidelines page | sources/G/c-ec-gpai-guidelines.md |
| Indicative test: modification compute above roughly one third of the original training compute | spec | Secondary summary of the Commission's July 2025 GPAI guidelines; the guidelines text itself is not in the saved sources | mmoww.net, "Fine-Tuning a GPAI Model Under the EU AI Act", 2026-06-12 | sources/G/c-fine-tuning-gpai-mmoww.md |
| A deployer or other party that modifies the intended purpose of a general-purpose system so it becomes high-risk is considered the provider of a high-risk system | spec | Regulation (EU) 2024/1689, Art. 25(1)(c) | Regulation (EU) 2024/1689, eur-lex.europa.eu/eli/reg/2024/1689/oj/eng | sources/G/c-ai-act-2024-1689.md |
| AI agents interacting with the persons instructing them or other persons (bookings, correspondence, purchases) must disclose their artificial nature and on whose behalf they act; where the provider cannot determine this in advance, design and instruct the agent to disclose wherever interaction with a person is reasonably likely; also disclose to the instructing person at key steps (authorisation, reporting, validation) | spec | Commission Art. 50 guidelines, para. 31 | European Commission, Art. 50 guidelines | sources/G/c-ec-art50-guidelines-full.md |
| A single prominent notice before the first interaction is likely to suffice in most cases; periodic reminders in riskier contexts (vulnerable persons, financial, insurance, legal or health advice, companions, agent actions); disclosure whenever asked about its nature | spec | Commission Art. 50 guidelines, para. 40 | European Commission, Art. 50 guidelines | sources/G/c-ec-art50-guidelines-full.md |
| Disclosures only in terms and conditions, URLs or documentation are insufficient on their own | spec | Commission Art. 50 guidelines, para. 38 | European Commission, Art. 50 guidelines | sources/G/c-ec-art50-guidelines-full.md |
| Art. 50(2) marking excludes source code, JSON, SQL, configuration schemas, APIs, machine-to-machine and agent-to-agent output, short labels, and agent actions not perceived by people (a web request); agent output perceptible as text, image, audio or video is in scope | spec | Commission Art. 50 guidelines, paras. 63 and 68 | European Commission, Art. 50 guidelines | sources/G/c-ec-art50-guidelines-full.md |
| Art. 5(1a): placing on the market is prohibited where generation is the intended purpose or "a reasonably foreseeable and reproducible outcome" without adequate safety measures | spec | Regulation (EU) 2026/1744, new Art. 5(1a) | Regulation (EU) 2026/1744 | sources/G/c-omnibus-reg-2026-1744.md |
| Fines up to EUR 35,000,000 or 7% of worldwide annual turnover for Art. 5; up to EUR 15,000,000 or 3% for Art. 50 among other obligations; whichever is higher, and for SMEs whichever is lower | spec | Regulation (EU) 2024/1689, Art. 99(3), (4)(g) and (6) | Regulation (EU) 2024/1689 | sources/G/c-ai-act-2024-1689.md |
| Annex III systems are high-risk (Art. 6(2)); the areas include education, employment and access to essential private and public services | spec | Regulation (EU) 2024/1689, Art. 6(2) and recitals 56 to 58 (the Annex III list itself is not in the saved capture). "Most LLM products are not high-risk" is the research's reading of Art. 6, not a quotation | Regulation (EU) 2024/1689 | sources/G/c-ai-act-2024-1689.md |
| High-risk systems allow automatic recording of events (Art. 12); providers and deployers keep logs at least six months (Art. 19(1), Art. 26(6)); human oversight (Art. 14) | spec | Regulation (EU) 2024/1689 | Regulation (EU) 2024/1689 | sources/G/c-ai-act-2024-1689.md |

### Other rules and frameworks, as of 2026-12

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| Colorado SB26-189, signed 2026-05-14: consequential decisions in education, employment, housing, financial or lending services, insurance, health care, essential government services; developer documentation to deployers from 2027-01-01 (intended uses, categories of training data, known limitations); deployer notice at point of interaction; plain-language description within 30 days of an adverse outcome; right to human review; records at least 3 years | spec | Colorado General Assembly bill summary and history | Colorado General Assembly, "SB26-189 Automated Decision-Making Technology", leg.colorado.gov/bills/sb26-189 | sources/G/c-colorado-sb26-189.md |
| California AI Transparency Act, operative 2026-08-02 (delayed by AB 853), applies to a publicly accessible generative AI system with over 1,000,000 monthly visitors or users: free AI detection tool; latent disclosure in generated image, video or audio | spec | AB 853 chaptered text, legislative counsel's digest | California Legislature, "AB-853 California AI Transparency Act", leginfo.legislature.ca.gov | sources/G/c-ca-ab853.md |
| ISO/IEC 42001 does not certify products or services; certification covers an organisation's management system | spec | Accreditor's description of the standard (ANAB); the standard's text is paywalled | ANSI/ANAB, "ISO/IEC 42001: Artificial Intelligence Management Systems", blog.ansi.org/anab/iso-iec-42001-ai-management-systems/ | sources/G/c-ansi-iso42001.md |
| NIST AI RMF 1.0 is for voluntary use | spec | NIST framework page, read 2026-12-11 | NIST, AI Risk Management Framework page, nist.gov/itl/ai-risk-management-framework | sources/G/c-nist-ai-rmf-page.md |
| NIST AI 600-1 recommends AI red-teaming for resilience against prompt injection and for disclosure of personal, confidential or sensitive information | spec | NIST AI 600-1, Generative AI Profile, July 2024, actions MS-2.7-007 (prompt injection) and MS-2.10-001 (confidential or personal information) | NIST, "AI 600-1 Generative AI Profile", nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf | sources/G/c-nist-ai-600-1.md |

## Traps

| Claim | Mark | Scope | Source | Saved copy |
| --- | --- | --- | --- | --- |
| ZDR covers listed features on one account, project or Region; batch, files, hosted tools, stored responses and third-party servers sit outside it | vendor | Summary of the rows above (Anthropic, OpenAI, AWS docs) | As above | sources/G/a-anthropic-zdr.md; sources/G/a-openai-data-controls.md; sources/G/a-bedrock-data-retention.md |
| OWASP LLM02:2026 lists the EU AI Act with "high-risk obligations from August 2026"; the Omnibus set 2027-12-02 (Annex III) and 2028-08-02 (Annex I) | spec | OWASP page as captured 2026-12-11 against Regulation (EU) 2026/1744 | OWASP GenAI, "LLM02:2026"; Regulation (EU) 2026/1744 | sources/G/g-owasp26-llm022026.md; sources/G/c-omnibus-reg-2026-1744.md |
| OpenAI Agents SDK v1.0.0-alpha.6: server-managed history storage off by default (`store_response=False`); the Responses API stores by default | vendor | Python SDK release notes, v1.0.0-alpha.6 | OpenAI, openai-agents-python releases, github.com/openai/openai-agents-python/releases; OpenAI, "Conversation state" | sources/C/openai-agents-sdk-releases.md; sources/C/openai-conversations.md |
| Anthropic Covered Models require 30-day retention while conversation content is otherwise not retained by default; Azure: Modified Abuse Monitoring will no longer be available for models made available on or after 2026-11-01, with at least 30 days' notice per model | vendor | Anthropic Claude API and Azure Foundry docs, read 2026-12-11 (Azure page updated 2026-11-17) | Anthropic, "API and data retention"; Microsoft, "Data, privacy, and security for Foundry Models sold by Azure", learn.microsoft.com/en-us/azure/foundry/responsible-ai/openai/data-privacy | sources/G/a-anthropic-zdr.md; sources/G/a-azure-openai-data-privacy.md |

## Unmeasured defaults

None.

## Derived numbers

None.

## Left out

- Dragos canary study (about two million canary prompts, July to November 2026; data from at least three
  providers reached attackers; marketplace resellers could keep prompts; one lab fetched secret URLs from more
  than half its prompts, roughly two-thirds of those marked no-collection or ZDR; seeded keys tried within hours)
  and its advice to call a first-tier provider directly and avoid reseller marketplaces: removed by checker. The
  saved copy (sources/G/a-dragos-canary.md) is a small-model extraction, not a verbatim capture, so the figures
  cannot be confirmed. The reference keeps the documented weaker form from the OpenAI and Anthropic pages.
- Residency details: OpenAI excludes system data (including structured-output schemas) from residency; Canada,
  Singapore, South Korea and UK store in-region without regional processing; Anthropic `inference_geo` us or
  global, workspace geo us only, US inference at 1.1x on Claude 4.6+; OpenAI 10% uplift for models from
  2026-03-05 (sources/G/a-openai-data-residency.md, a-anthropic-data-residency.md). Cut for length; residency
  is not in the plan entry.
- Azure Foundry: stateful features persist in the customer's tenant; Global and DataZone deployments may process
  outside the geography (a-azure-openai-data-privacy.md). Cut for length.
- Google: Claude Fable, Mythos and CVP-enabled models on the Gemini platform logged up to 30 days unless the
  project enrols in Enterprise Frontier Safeguards (a-vertex-zdr.md). Cut for length; the "approval does not
  carry over" point is kept.
- Anthropic ZDR organisations cannot call the API from a browser (CORS). Cut for length; a hosting matter. Placed in production.md, Traps.
- Bedrock: under `none`, models requiring `aws_review` return an error. Cut for length.
- OpenAI Private Safety Processing, Safety Retention and EKM. Narrow.
- Anthropic Compliance API retention of local session transcripts (6 years default). Narrow.
- Prompt-cache isolation per workspace: owned by context.md; pointed to.
- OpenTelemetry opt-in content capture; observability platforms logging full prompts by default: owned by
  observability.md; pointed to.
- Credential brokering outside the sandbox: owned by security.md; pointed to.
- Memory poisoning persistence: owned by memory.md.
- EU Code of Practice on marking (two marking layers, watermarking above 200 tokens): research marks it
  [opinion] (law-firm summary).
- California SB 243 and SB 1119, Texas TRAIGA: secondary or law-firm summaries only; research marks [opinion].
- FTC position that Colorado's act may be preempted: law-firm note only.
- AI literacy (Art. 4) softened to "take measures to support": cut for length.
- ISO/IEC 42001 "not shown to be a harmonised standard, so certification does not prove AI Act compliance": not
  stated in the saved sources (the ANSI page says the standard "aligns with" the AI Act).
- NIST draft 2.0 (SP 2400-101 ipd, 2026-12-09, comments to 2027-02-08): cut for length; the saved page titles it
  "Super Intelligence Risk Management Framework".
- Art. 50 disclosure techniques (labels, spoken statements, invisible metadata and generic "assistant" labels
  insufficient): cut for length; belongs with product-ux.md and voice.md if wanted.
- OWASP LLM02:2026 side channels (token-length, cache-hit and KV-cache leakage): security topic, narrow.

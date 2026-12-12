# 07 · UX evidence for the surfaces agents build, and the accessibility floor in late 2026

Agent G, 2026-12-12. Scope: measured UX evidence for working surfaces (data display, forms, navigation, search and
filters, onboarding, states, settings, mobile patterns), expressive surfaces (first screen, social proof, pricing),
HTML email rendering, and the accessibility floor (WCAG 2.2, EAA, WCAG 3, APCA, targets, focus, motion, forced
colours, long text). Each subtopic ends with what it means for `references/floor.md` and `references/craft.md`;
section 6 collects the conflicts.

The November notes (`04-evidence-eval`, `05-craft-authorities`) already hold the WCAG 2.2 AA numbers, the WebAIM
Million 2026 headline, Laws of UX, Baymard's 2024 checkout numbers and the APCA Lc table. This file does not repeat
them except where a newer source changes or sharpens them.

---

## 1. Sources read

Saved texts are in `sources/G/` under the file name given. "Kind" uses the brief's marks plus *secondary* for a
third party summarising primary documents.

### Standards, law, enforcement

| Key | Title | URL | Date | Kind | File |
| --- | --- | --- | --- | --- | --- |
| W3C-3I | WCAG 3 Introduction | https://www.w3.org/WAI/standards-guidelines/wcag/wcag3-intro/ | updated for the Sept 2026 drafts | spec | w3c-wcag3-intro.md |
| W3C-3WD | W3C Accessibility Guidelines (WCAG) 3.0, Working Draft | https://www.w3.org/TR/wcag-3.0/ | 2026-09-10 | spec (draft) | w3c-wcag3-tr-contrast.md |
| W3C-22 | What's New in WCAG 2.2 | https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/ | live | spec | w3c-new-in-wcag22.md |
| W3C-FA | Understanding SC 2.4.13 Focus Appearance | https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance.html | live | spec | w3c-understanding-focus-appearance.md |
| W3C-AUTH | Understanding SC 3.3.8 Accessible Authentication (Minimum) | https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html | live | spec | w3c-understanding-accessible-auth.md |
| EU-DIR | Directive (EU) 2019/882 (European Accessibility Act) | https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32019L0882 | 2019 | spec (law) | eurlex-eaa-directive-2019-882.md |
| EC-EAA | European Commission, European Accessibility Act page | https://commission.europa.eu/…/european-accessibility-act_en | live | spec (institutional) | ec-eaa-overview.md |
| AEU-EN | AccessibleEU: EN 301 549 has been updated | https://accessible-eu-centre.ec.europa.eu/…/european-accessibility-standard-en-301-549-has-been-updated-2026-09-07_en | 2026-09-07 | spec (EU centre) | accessibleeu-en301549-v4.md |
| WCAGC-EN | EN 301 549 V4.1.1 is published: what changes | https://wcagc.com/blog/en-301-549-v4-wcag-2-2 | 2026 (updated after 09-02) | secondary | wcagc-en301549-v4.md |
| TAB-OJ | EN 301 549 V4.1.1 is out (Official Journal status) | https://dev.to/tabstopkit/en-301-549-v411-is-out-what-changes-in-your-web-accessibility-audits-4el2 | 2026-12-08 | secondary | tabstop-en301549-oj-status.md |
| CL-EAA | EAA enforcement: country by country (tracker with links to authorities and courts) | https://www.complyloft.com/accessibility/eaa/enforcement | 2026-10-19 | secondary | complyloft-eaa-enforcement.md |
| ALY-EAA | Allyant: EAA enforcement news, year one | https://allyant.com/blog/eaa-enforcement-news | 2026-08 | vendor | allyant-eaa-year-one.md |
| PROM-ADA | Promet Source: DOJ Title II deadline extension (cites 91 FR 20902) | https://www.prometsource.com/blog/doj-title-ii-extension-what-changed | 2026-11-09 | secondary | promet-ada-title2-extension.md |
| FTC-QA | FTC: Consumer Reviews and Testimonials Rule, Q&A | https://www.ftc.gov/business-guidance/resources/consumer-reviews-testimonials-rule-questions-answers | rule in force 2024-10-21 | spec (regulator) | ftc-consumer-review-rule-qa.md |
| CROW-FTC | Crowell & Moring: first enforcement sweep under the rule | https://www.crowell.com/…/keeping-it-real-ftc-targets-fake-reviews… | 2025-12-24 | secondary | crowell-ftc-warning-letters.md |
| DFA | Lovguiden: Digital Fairness Act proposal | https://www.lovguiden.dk/en/…/2026-11-11-digital-fairness-act… | 2026-11-11 | secondary | digital-fairness-act-lovguiden.md |

### Measured accessibility of the web and of AI output

| Key | Title | URL | Date | Kind | File |
| --- | --- | --- | --- | --- | --- |
| WEBAIM26 | The WebAIM Million 2026 | https://webaim.org/projects/million/ | 2026-02 | measured (1M home pages, WAVE) | webaim-million-2026.md |
| ALM25 | Web Almanac 2025, Accessibility chapter | https://almanac.httparchive.org/en/2025/accessibility | published 2026-01-15 | measured (HTTP Archive crawl, Lighthouse/axe) | webalmanac-2025-accessibility.md |
| EMC26 | Email Markup Consortium, Accessibility Report 2026 | https://emailmarkup.org/en/reports/accessibility/2026 | 2026-05 | measured (376,348 emails) | emc-email-accessibility-2026.md |
| P-W4A26 | Aljedaani, Koumu, Guriță: Generated Inaccessible: Measuring WCAG Violations in AI UI Design Tools (W4A '26) | https://dl.acm.org/doi/full/10.1145/3800424.3800430 | 2026-06-02 | measured (peer-reviewed short paper) | paper-generated-inaccessible-w4a2026.md (via Exa; ACM blocked) |
| P-W4A25 | Guriță, Vatavu: When LLM-Generated Code Perpetuates UI Accessibility Barriers (W4A '25) | https://dl.acm.org/doi/10.1145/3744257.3744266 | 2025-10-15 | measured | paper-llm-code-a11y-barriers-w4a2025.md (via Exa) |
| P-PACE | Ma, Wobbrock, Gustafson et al.: Prompt and Circumstance, LLM-generated form components (ASSETS '26) | https://dl.acm.org/doi/10.1145/3797867.3828975 | 2026-10-24 | measured (26,100 outputs) | paper-pace-forms-assets2026.md (via Exa) |
| P-SNIP | Calò et al. CHI EA 2026; Suh et al. TOSEM 2026; Panchanadikar et al. ASSETS 2025 | see file | 2025-10 to 2026-04 | measured, snippets only | exa-llm-a11y-papers-snippets.md |

### Accessibility techniques

| Key | Title | URL | Date | Kind | File |
| --- | --- | --- | --- | --- | --- |
| MDN-FC | MDN: forced-colors media feature | https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/forced-colors | live | spec (reference) | mdn-forced-colors.md |
| EDGE-FC | Microsoft Edge: Styling for Windows high contrast with forced colors | https://blogs.windows.com/msedgedev/2020/09/17/styling-for-windows-high-contrast-with-new-standards-for-forced-colors/ | 2020-09-17 | vendor | msedge-forced-colors.md |
| W3C-I18N | W3C i18n: Text size in translation (IBM expansion table) | https://www.w3.org/International/articles/article-text-size | 2007-07-03 | spec (W3C note) | w3c-i18n-text-size.md |
| EMU-G | Own test: Chrome DevTools Protocol media emulation in chrome-headless-shell | — | 2026-12-12 | measured (own) | emulation-test-page.html, emulation-test-script.mjs, emulation-default.png, emulation-forced.png |

### Working surfaces

| Key | Title | URL | Date | Kind | File |
| --- | --- | --- | --- | --- | --- |
| BAY-CART | Baymard: Cart abandonment rate, 50 statistics (2026) | https://baymard.com/blog/cart-abandonment-rate | 2026-10-28 | measured | baymard-cart-abandonment-2026.md |
| BAY-FIELDS | Baymard: 5 ways to minimise form fields in checkout | https://baymard.com/research-articles/checkout-flow-average-form-fields | 2024-06-26 (quant ref. March 2026) | measured | baymard-checkout-form-fields.md |
| BAY-INLINE | Baymard: Usability testing of inline form validation | https://baymard.com/research-articles/inline-form-validation | 2024-01-09 | measured | baymard-inline-validation.md |
| BAY-PLP | Baymard: Product list UX 2025, 8 pitfalls | https://baymard.com/research-articles/current-state-product-list-and-filtering | 2024-08-22 | measured | baymard-product-list-2025.md |
| BAY-AUTO | Baymard: 9 autocomplete design patterns | https://baymard.com/research-articles/autocomplete-design | 2022-08-02 | measured | baymard-autocomplete.md |
| BAY-SEARCH | Baymard: Search bar UI | https://baymard.com/blog/search-bar-ui | 2026-10-02 | practice | baymard-search-bar-ui.md |
| BAY-ACCT | Baymard: Accounts and self-service UX research 2026 | https://baymard.com/research-articles/accounts-and-self-service-ux-research-2026 | 2026-09-09 | measured (qualitative testing) | baymard-accounts-selfservice-2026.md |
| NNG-FORMS | NN/g: 4 principles to reduce cognitive load in forms | https://www.nngroup.com/articles/4-principles-reduce-cognitive-load/ | 2025-07-18 | practice (research-based) | nng-forms-cognitive-load-2025.md |
| NNG-ERR | NN/g: Error-message guidelines | https://www.nngroup.com/articles/error-message-guidelines/ | 2023-05-15 | practice | nng-error-message-guidelines.md |
| NNG-TAB | NN/g: Data tables, four major user tasks | https://www.nngroup.com/articles/data-tables/ | 2022-04-03 | practice | nng-data-tables.md |
| NNG-DASH | NN/g: Dashboards, preattentive processing | https://www.nngroup.com/articles/dashboards-preattentive/ | 2017-06-18 | practice | nng-dashboards.md |
| NNG-UXCTX | NN/g: UX-context design | https://www.nngroup.com/articles/ux-context-design/ | 2026-07-24 | practice | nng-ux-context-design.md |
| NNG-DEBT | NN/g: The custodial era of UX, cleaning up after AI | https://www.nngroup.com/articles/ai-ux-debt/ | 2026-08-28 | practice | nng-ai-ux-debt.md |
| NNG-RESP | NN/g: Response times, the 3 important limits | https://www.nngroup.com/articles/response-times-3-important-limits/ | 1993, updated | measured (classic) | nng-response-times.md |
| NNG-PROG | NN/g: Progress indicators | https://www.nngroup.com/articles/progress-indicators/ | 2014-10-26 | practice | nng-progress-indicators.md |
| NNG-SKEL | NN/g: Skeleton screens 101 | https://www.nngroup.com/articles/skeleton-screens/ | 2023-06-04 | practice | nng-skeleton-screens.md |
| NNG-EMPTY | NN/g: Empty states in complex applications | https://www.nngroup.com/articles/empty-state-interface-design/ | 2021-09-19 | practice | nng-empty-states.md |
| NNG-ONB | NN/g: Mobile-app onboarding | https://www.nngroup.com/articles/mobile-app-onboarding/ | 2020-06-21 | practice (cites own study) | nng-mobile-onboarding.md |
| NNG-TOG | NN/g: Toggle-switch guidelines | https://www.nngroup.com/articles/toggle-switch-guidelines/ | 2018-07-29 | practice | nng-toggle-switch.md |
| NNG-INF | NN/g: Infinite scrolling, when to use it | https://www.nngroup.com/articles/infinite-scrolling-tips/ | 2022-09-04 | practice | nng-infinite-scrolling.md |
| NNG-HAM | NN/g: Hamburger menus and hidden navigation hurt UX metrics | https://www.nngroup.com/articles/hamburger-menus/ | 2016-06-26 | measured (quantitative study) | nng-hamburger-desktop.md |
| NNG-MNAV | NN/g: Find navigation on mobile, even with a hamburger | https://www.nngroup.com/articles/find-navigation-mobile-even-hamburger/ | 2016-07-24 | measured | nng-hidden-nav-hamburger.md |
| NNG-BS | NN/g: Bottom sheets | https://www.nngroup.com/articles/bottom-sheet/ | 2023-06-11 | practice | nng-bottom-sheet.md |
| NNG-TOUCH | NN/g: Touch targets on touchscreens | https://www.nngroup.com/articles/touch-target-size/ | 2019-05-05 | practice (cites Parhi et al., MIT Touch Lab) | nng-touch-target-size.md |
| HOOBER | Steven Hoober: Design for fingers, touch, and people, part 1 (UXmatters) | https://www.uxmatters.com/mt/archives/2017/03/design-for-fingers-touch-and-people-part-1.php | 2017-03 | measured (field observation) | hoober-fingers-touch-people.md |
| APPLE-TAB | Apple HIG: Tab bars (Liquid Glass era) | https://developer.apple.com/design/human-interface-guidelines/tab-bars | live | spec (platform) | apple-hig-tab-bars.md |
| M3-NAV | Material Components Android: Bottom navigation, M3 Expressive | https://github.com/material-components/material-components-android/blob/master/docs/components/BottomNavigation.md | live | spec (platform) | m3-bottomnav-expressive.md |
| AND16 | Android 16 behaviour changes | https://developer.android.com/about/versions/16/behavior-changes-16 | live | spec (platform) | android16-behavior-changes.md |

### Expressive surfaces

| Key | Title | URL | Date | Kind | File |
| --- | --- | --- | --- | --- | --- |
| NNG-SCROLL | NN/g: Scrolling and attention | https://www.nngroup.com/articles/scrolling-and-attention/ | 2018-04-15 | measured (eyetracking) | nng-scrolling-attention.md |
| NNG-HOME | NN/g: Homepage design, 5 principles | https://www.nngroup.com/articles/homepage-design-principles/ | 2024-03-15 | practice | nng-homepage-principles-2024.md |
| NNG-PRICE | NN/g: Pricing information gives B2B sites a competitive advantage | https://www.nngroup.com/articles/show-price/ | 2013-12-01 | practice (research-based) | nng-show-price-b2b.md |
| NNG-AUTO | NN/g: Auto-forwarding carousels annoy users | https://www.nngroup.com/articles/auto-forwarding/ | 2013-01-20 | practice | nng-auto-forwarding.md |
| BAY-CAR | Baymard: 10 UX requirements for homepage carousels | https://baymard.com/research-articles/homepage-carousel | 2019-04-30 | measured | baymard-homepage-carousel.md |
| NNG-AIIMG | NN/g: AI-generated images can perform as well as stock photography | https://www.nngroup.com/articles/ai-generated-images/ | 2026-08-21 | measured (n=77) | nng-ai-generated-images.md |
| NNG-SOC | NN/g: Social proof in the user experience | https://www.nngroup.com/articles/social-proof-ux/ | 2014-10-19 | practice | nng-social-proof.md |
| UNB24 | Unbounce Conversion Benchmark Report 2024 | https://unbounce.com/conversion-benchmark-report/ | 2024 (data Jul 2023 to Jul 2024 per secondary) | measured (vendor platform data) | unbounce-cbr-2024.md |
| DEL-SPEED | Deloitte for Google: Milliseconds make millions | https://www.thinkwithgoogle.com/_qs/documents/9757/Milliseconds_Make_Millions_report_hQYAbZJ.pdf | 2020 | measured (vendor-commissioned) | deloitte-milliseconds-millions.md |
| SPIEGEL | Spiegel Research Center: How online reviews influence sales | https://spiegel.medill.northwestern.edu/how-online-reviews-influence-sales/ | 2017 | measured | spiegel-online-reviews.md |

### Email

| Key | Title | URL | Date | Kind | File |
| --- | --- | --- | --- | --- | --- |
| LIT-SHARE | Litmus: Email client market share | https://www.litmus.com/email-client-market-share | data as of 2026-10-01 | measured (vendor) | litmus-market-share.md |
| COUR-DM | Courier: Dark mode email design (tested on nine targets) | https://www.courier.com/blog/dark-mode-email-design | 2026-08-21 | practice (shows work) | courier-dark-mode-2026.md |
| LIT-DM | Litmus: Ultimate guide to dark mode (support chart as of Feb 2025) | https://www.litmus.com/blog/the-ultimate-guide-to-dark-mode-for-email-marketers | chart 2025-02 | vendor | litmus-dark-mode-guide.md |
| CIE-PCS | Can I email: @media (prefers-color-scheme) | https://www.caniemail.com/features/css-at-media-prefers-color-scheme/ | live | measured (support tests) | caniemail-prefers-color-scheme.md |
| PD-OUT | Postdrop: Outlook 2026–2029 migration timeline | https://blog.postdrop.io/post/outlook-migration-timeline-2026-2029-what-email-developers-need-to-know | 2026-05-27 | secondary (cites Microsoft MC949965) | postdrop-outlook-timeline.md |
| LH-CLIP | Letterhead: Gmail clipping checker | https://www.tryletterhead.com/tools/gmail-clipping-checker.html | live | practice | gmail-clipping-letterhead.md |
| LIT-LIVE | Litmus: Where is email headed in 2026? Litmus Live recap | https://www.litmus.com/blog/where-is-email-marketing-headed-in-2026-takeaways-from-litmus-live | 2026-03-20 | vendor | litmus-live-2026-recap.md |

Not reached or only partly: ACM Digital Library pages (Cloudflare challenge; papers read through Exa's text copy, so
tables may be garbled); GoodUI pattern medians (paywalled, shown as "X.X%"); Baymard Premium quant insights
(GC050, GC051); the Federal Register text of 91 FR 20902 (read through two summaries).

---

## 2. Findings by subtopic

### 2.1 The legal and standards floor, December 2026

1. **WCAG 2.2 AA is the target; the laws in force still cite 2.1 AA.** The EAA's harmonised standard EN 301 549
   v4.1.1 (published 2026-09-02, adopted by ETSI 2026-08-24) moves web, document and software clauses to WCAG 2.2
   AA, removes 4.1.1 Parsing and adds a user-preferences clause and an EAA annex (ZB). Until the Commission cites
   it in the Official Journal, the reference remains v3.2.1 (WCAG 2.1 AA). As of 2026-12-08 no citation was found.
   `[spec]` scope: EU. [AEU-EN, WCAGC-EN, TAB-OJ]
2. **The EAA has applied since 2025-06-28 to new products and to services such as e-commerce, banking, e-books,
   passenger transport and telephony.** Microenterprises providing services (fewer than 10 staff and turnover or
   balance sheet of at most EUR 2 million) are exempt. `[spec]` [EU-DIR Art. 2(23), Art. 4(5); EC-EAA]
3. **Enforcement in year one was complaint-driven, uneven and mostly without fines.** By 2026-10-19 the tracker
   listed "no fine published" for every country where it had enforcement data, Germany and the Netherlands
   included. What did happen: Germany's joint authority (MLBF) had nearly 700
   reports by 2026-06-01, and competitors send warning letters under competition law; fines go up to EUR 100,000.
   France: one court (Lille, 2026-05-05) dismissed an association's case; Caen (2026-06-04) ordered a large
   retailer to fix its site and app within six months, then EUR 500 a day, plus EUR 10,000 provisional damages;
   the DGCCRF said on 2026-09-04 that more than half the e-commerce sites it checked had failings. Netherlands: the
   ACM found 61% of about 100 of the largest webshops, telecom and energy sites not accessible (33% seriously),
   visited the ten worst and gave them three months. Sweden: PTS had 28 named e-commerce cases open by
   2026-03-03. `[measured]` (counts reported by authorities) scope: EU member states. [CL-EAA, ALY-EAA]
4. **US public sector: the ADA Title II web rule moved one year.** An interim final rule of 2026-04-20 (91 FR
   20902) set 2027-04-26 for entities serving 50,000 people or more and 2028-04-26 for smaller ones; the standard
   stays WCAG 2.1 AA. DOJ gave as one reason that generative AI "does not yet reliably automate the remediation of
   inaccessible content at scale". `[spec]` [PROM-ADA]
5. **WCAG 3 is still a draft and will not replace 2.x soon.** The latest Working Draft is dated 2026-09-10; W3C
   says it is "an incomplete draft that will change", "not expected to be a completed W3C standard for a few more
   years", and that WCAG 2 "will not be deprecated for several years after WCAG 3 is finalized". The September
   draft replaces earlier scoring with one conformance level plus tags and tiers for reporting progress. `[spec]`
   [W3C-3I, W3C-3WD]
6. **APCA is not WCAG 3's contrast method.** The 2026-09-10 draft says: "The contrast algorithm used in WCAG 3 is
   yet to be determined", assumes the eventual algorithm will include a size and weight factor, and does not name
   APCA. Third-party summaries agree it was moved out of the draft in 2023. `[spec]` [W3C-3WD]
7. **WCAG 3's draft has a new route for focus: use the browser default.** Requirement "Default focus indicator
   used" (status developing); a custom indicator must instead meet contrast-and-change and size-and-adjacency
   requirements, and organisations may assert a focus style guide. `[spec]` (draft) [W3C-3WD]
8. **Fake testimonials are now a direct legal risk in the US, and fake pressure is next in the EU.** The FTC rule
   (in force 2024-10-21) bans writing, buying or disseminating fake reviews and testimonials and fake social-media
   indicators (§465.8). The FTC Q&A says a business that puts testimonials on its own website "is disseminating
   them and is not merely 'hosting' them. If those testimonials are fake or false, the business could be liable."
   Civil penalties up to USD 53,088 per violation; the first warning letters went to 10 companies on 2025-12-22.
   The EU Commission proposed a Digital Fairness Act on 2026-11-11 targeting dark patterns, drip pricing, subscription
   traps and easier cancellation (a proposal, not law). `[spec]` [FTC-QA, CROW-FTC, DFA]

### 2.2 What the web and AI output actually fail

1. **Six error types still dominate, and they got worse in 2026.** WebAIM Million (Feb 2026, 1,000,000 home pages):
   56.1 detected errors per page (+10.1%), 95.9% of pages with detected WCAG 2 failures (94.8% in 2025), low
   contrast on 83.9% with 34 instances per page on average, missing alt 53.1%, missing form labels 51%, empty links
   46.3%, empty buttons 30.6%, missing `lang` 13.5%. Pages with ARIA averaged 59.1 errors against 42 without; 22% of
   ARIA menus (`role="menu"`) were broken; 18.1% of pages had more than one `h1`. `[measured]` [WEBAIM26]
2. **Focus outlines are being removed faster than replaced.** HTTP Archive 2025: 67% of sites explicitly remove the
   default focus outline, up 14% on 2024; only 31% of mobile sites meet minimum colour contrast; 19% of mobile sites
   still restrict zoom; 86% set a valid `lang`; 24% have a detectable skip link. `[measured]` scope: HTTP Archive
   crawl, Lighthouse/axe. [ALM25]
3. **Placeholder-only inputs are the norm, not an edge case.** 53% of desktop and 55% of mobile inputs get their
   accessible name only from `placeholder`; 35% of mobile inputs are named by `<label>`. `[measured]` [ALM25]
4. **User-preference queries are rare.** `prefers-reduced-motion` and `prefers-color-scheme` adoption barely moved;
   `forced-colors` rose 5 points to 19% of sites. The Almanac notes its metric only detects that a query exists
   anywhere, not that it is used where needed. `[measured]` [ALM25]
5. **AI design tools fail the deterministic criteria most, and asking for accessibility in the prompt made it
   worse.** 54 designers (mostly students and early-career) generated screens with six tools (Figma Make, Google
   Stitch, Visely, UXPilot, Banani, SketchFlow AI); 21,880 assessments on five criteria found 29.0% compliance
   overall, 26.8% for text contrast and 19.2% for use of colour. With prompts such as "minimum color contrast ratio
   of 4.5:1 … touch targets of at least 44×44px", compliance decreased. Participants judged 39% of AI violations to
   need "major redesign" against 22% for their manual designs. `[measured]` scope: static screens from design tools,
   not coding agents. [P-W4A26]
6. **Same pattern in generated code.** ChatGPT and Claude UIs from an accessibility-oriented prompt had a slightly
   higher violation rate (17.32%) than from an agnostic prompt (15.93%), though they did better on some important
   criteria. `[measured]` scope: WCAG 2.1, two models, 2025. [P-W4A25]
7. **Accessibility of generated code is not a stable model property.** PACE (ASSETS 2026): 58 form components, five
   developer-facing LLMs, 26,100 outputs; accessibility moved with prompt wording and with model, component and the
   measure used. An output could pass axe yet omit parts of the expected pattern (labels, descriptions, error
   relationships, grouping, required-state encoding), and the reverse. `[measured]` [P-PACE]
8. **Semantic failures in generated UIs are mostly wording.** 300 LLM-generated UIs had 541 semantic issues, about
   two per UI; generic button labels ("Submit", "Click") were 27% and vague link text 26%. LLM judges found injected
   faults with 80 to 92% recall. `[measured]` snippet only. [P-SNIP: Calò et al., CHI EA 2026]
9. **Counter-evidence:** a TOSEM 2026 study reports naive GPT-4o and Qwen2.5-Coder code with lower inaccessibility
   rates than human-written code (0.347 and 0.348). `[measured]` snippet only, comparison base unread. [P-SNIP]

### 2.3 WCAG 2.2 criteria agents miss, with concrete defaults

1. **2.4.11 Focus Not Obscured (Minimum), AA.** The focused element must not be entirely hidden by author content:
   sticky headers and footers, cookie banners, chat bubbles, floating action bars. Default: `scroll-padding-top` and
   `scroll-padding-bottom` equal to the sticky bars' heights. `[spec]` [W3C-22]
2. **2.4.13 Focus Appearance, AAA, is the cheapest recipe for a focus ring that also passes 2.4.7 everywhere.** The
   indicator's area must be at least a 2 CSS px perimeter of the unfocused control and change contrast by at least
   3:1. "The simplest way to meet the size requirement is to use a focus indicator which *is* a solid 2 CSS pixel
   thick perimeter." An inset 2px line fails; it needs 3px. Example: a 90×30 button needs 480 px² of indicator.
   Default: `outline: 2px solid <role colour>; outline-offset: 2px`. `[spec]` [W3C-FA]
3. **2.5.8 Target Size (Minimum), AA:** 24×24 CSS px or 24px-circle spacing, with exceptions for inline links and
   equivalent controls. The failures auditors report are size and colour swatches, filter chips, quantity
   steppers, icon buttons in table rows, pagination and carousel dots. `[spec]` [W3C-22] `[practice]` (auditors'
   lists in search results; not saved as sources)
4. **2.5.7 Dragging Movements, AA:** every drag (reorder, slider, kanban move, map pan) has a single-pointer
   alternative. NN/g's table guidance asks for the same for column reordering. `[spec]` [W3C-22, NNG-TAB]
5. **3.2.6 Consistent Help, A:** a help link, contact detail or chat entry that appears on several pages stays in
   the same relative order. `[spec]` [W3C-22]
6. **3.3.7 Redundant Entry, A:** do not ask again for what the user already gave in the same process (offer "same as
   billing" or prefill). `[spec]` [W3C-22]
7. **3.3.8 Accessible Authentication (Minimum), AA:** no cognitive test (remembering, transcribing, puzzles) in any
   login step unless an alternative or a mechanism exists. The named mechanisms are password-manager support and
   copy-paste. Practical defaults: `autocomplete="username"`, `current-password`, `one-time-code`; paste allowed in
   every field including split OTP boxes; no text or puzzle CAPTCHA without an alternative; passkeys where possible.
   `[spec]` [W3C-AUTH] Baymard 2026 testing saw sign-in treated as "a hurdle", masked-only password fields causing
   failed resets, and users valuing optional 2FA (60%). `[measured]` (qualitative) [BAY-ACCT]
8. **Forced colours (Windows contrast themes) remove what most AI-made UI uses to separate things.** In forced-colors
   mode the browser forces `box-shadow` to `none`, non-URL `background-image` (gradients) to `none`, and colours to
   system colours chosen by native semantics, not ARIA roles (a `div role="button"` does not get `ButtonText`).
   `[spec]` [MDN-FC] Own test in chrome-headless-shell: a card separated only by a tinted background and a shadow,
   holding a borderless button whose edge was a `box-shadow` ring, rendered as plain text on white; the card and the
   button's boundary disappeared (`emulation-default.png` vs `emulation-forced.png`). `[measured]` (own) [EMU-G]
   Microsoft's fixes: keep a transparent `outline` or `border` (it becomes visible in forced colours), use
   `currentColor` in SVG icons, use system colour keywords (`Canvas`, `CanvasText`) when overriding, and avoid static
   colours and `forced-color-adjust: none` except where colour is the content (swatches). `[vendor]` [EDGE-FC, MDN-FC]
9. **Reduced motion is a preference to honour, and it is testable.** Chrome's DevTools Protocol
   `Emulation.setEmulatedMedia` emulates `prefers-reduced-motion: reduce`, `forced-colors: active`,
   `prefers-color-scheme: dark` and `prefers-contrast: more` in chrome-headless-shell; `matchMedia` reports each as
   active. `[measured]` (own) [EMU-G]
10. **Long text: short strings grow most in translation.** IBM's averages from English: up to 10 characters
    200–300%, 11–20 characters 180–200%, 21–30 160–180%, over 70 about 130%; one Flickr string ("views") was 2.8× in
    German and 3× in Italian. German, Dutch and Finnish compounds ("Eingabeverarbeitungsfunktionen") cannot wrap.
    CJK needs more width per character. `[measured]` (2007 data) [W3C-I18N] Buttons, tabs, table headers and chips
    are where it breaks.

### 2.4 Working surfaces: data display, dashboards, density

1. **Tables beat cards for comparison and scale.** Adjacent values compare without memory load; rows and columns
   scale. `[practice]` [NNG-TAB]
2. **Table defaults NN/g gives:** first column a human-readable identifier, not a generated ID; columns ordered by
   importance with related columns adjacent; filters discoverable with a clear "filtered" state; freeze the header
   row and first column when the table exceeds the screen; borders, zebra striping or row hover to keep place;
   hiding and reordering columns easy and possible without drag; batch actions via row checkboxes; row actions not
   hidden behind hover only. `[practice]` [NNG-TAB]
3. **Charts: position and length before area and angle.** Operational dashboards (time-critical, live) and
   analytical dashboards (daily, exploratory) need different density and update behaviour; area-based and circular
   charts are hard to read quickly or accurately; 3D is worse; use colour, shape and grouping for categories.
   `[practice]` (perception research cited) [NNG-DASH]
4. **Density should follow how the product is used, not a house style.** NN/g's 2026 framing: if research says users
   work for hours making complex decisions, generation should lean to denser screens that keep more in view; if the
   product is used a few minutes a month, fewer choices per screen. "An AI without that context will default to
   whatever is most common in its training data." `[practice]` [NNG-UXCTX]
5. **Fast generation creates UX debt.** NN/g names a 2026 "custodial pattern": rapid AI production, evaluation skipped
   because results look good, then user confusion and cleanup. Their remedy includes adding vetted UX guidance to the
   generation step. `[practice]` [NNG-DEBT]

### 2.5 Forms

1. **Fields, not steps, drive checkout effort.** Most checkouts need about 8 fields; the 2024 average was 11.3
   fields over 5.1 steps (11.8 in 2021, 12.7 in 2019). Baymard's 2026 page counts what is displayed by default in US
   checkouts: 23.48 form elements, 14.88 of them fields, against an ideal of 12–14 elements (7–8 fields).
   `[measured]` [BAY-FIELDS, BAY-CART]
2. **Specific field cuts:** one "Full name" field (42% of participants typed their full name into "First name" at
   least once; 89% of sites still split names); hide "Address line 2" behind a link (30% stalled on it; 75% of sites
   show it); hide the coupon field behind a link (35% show it open). `[measured]` [BAY-FIELDS]
3. **Abandonment reasons a designer controls.** Excluding "just browsing": extra costs 40%, slow delivery 20%,
   distrust with card details 19%, forced account creation 18%, too long or complicated 17%, errors or crashes 17%,
   total not visible up front 12%. Average documented cart abandonment: 70.22% across 50 studies (2006–2025).
   `[measured]` scope: US shoppers. [BAY-CART]
4. **Inline validation: when matters as much as whether.** 31% of sites have none. Testing found three details
   decide it: no premature validation (an error before the user finished typing or left the field was read as being
   "yelled at"); remove the error live the moment the input becomes valid, not on blur; positive validation (a
   check mark) on valid fields lowers load and confirms progress. Inline validation does not replace submit-time
   errors. `[measured]` [BAY-INLINE]
5. **Error messages.** Next to the source; redundant indicators (text, colour, icon); severity distinguished;
   human words, no "invalid", "illegal" or "incorrect"; constructive fix; keep the user's input; offer the likely
   correction as a choice. Premature errors are a hostile pattern. `[practice]` [NNG-ERR]
6. **Mark both required and optional.** Asterisk on required fields and the word "optional" on optional ones;
   without it many people feel obliged to answer. Order questions easy and familiar first, sensitive later;
   single column; progressive disclosure for long forms; tell people up front what they will need and how long it
   takes. `[practice]` [NNG-FORMS]
7. **Single column outperforms multi-column** for completion, and multi-column breaks reading and tab order for
   screen-reader and magnifier users. `[practice]` (NN/g: "research consistently shows") [NNG-FORMS]

### 2.6 Navigation

1. **Hidden navigation costs discoverability.** Desktop: hidden menus used in 27% of cases against 48% (visible) and
   50% (combo); tasks at least 39% slower. Mobile: hidden navigation used in 57% of cases against 86% for combo; 15%
   slower. On both, content discoverability dropped by more than 20% and difficulty ratings rose 21% against visible
   navigation. `[measured]` scope: 2016
   quantitative study. [NNG-HAM]
2. **On mobile, salience and scent matter as much as hiding.** Navigation use ranged from 89% (SupermarketHQ) to 44%
   (Bloomberg) across sites with similar patterns. `[measured]` [NNG-MNAV]
3. **Tab bars (iOS 26):** for navigation, not actions; always visible across sections; labels on every tab, single
   words; never disable or hide a tab, explain an empty section instead; avoid the overflow "More" tab; badges only
   for critical information. In iOS 26 the tab bar floats on Liquid Glass, can carry a separate trailing search tab,
   and can minimise on scroll; Apple warns against tab label colours similar to the content behind. `[spec]`
   [APPLE-TAB]
4. **Material 3 Expressive navigation bar** is 64dp tall (was 80dp), active indicator 56dp, labels no longer bold when
   selected, and switches to horizontal items at widths of 600dp and up. `[spec]` [M3-NAV]
5. **Android 16 removes the edge-to-edge opt-out** for apps targeting API 36 on Android 16 devices; layouts must
   handle system-bar insets. `[spec]` [AND16]
6. **Infinite scroll vs pagination:** infinite scroll hides the footer, creates an illusion of completeness and
   makes refinding hard; "Load more" fixes most of that. No pattern wins everywhere. `[practice]` [NNG-INF]

### 2.7 Search and filters

1. **Autocomplete:** on 80% of e-commerce sites, right on only 19%. Keep it to about 10 suggestions on desktop and
   4–8 on mobile; style scope suggestions ("in Furniture") differently; highlight the suggested completion rather
   than the typed text; no scroll bars in the list; highlight the active suggestion; give the list visual depth and
   enough spacing. `[measured]` [BAY-AUTO]
2. **Product lists:** 58% of desktop and 78% of mobile sites are "mediocre" or worse. Allow multiple values within a
   filter type (14% don't), always show applied filters in an overview (20% don't), offer the essential filter and
   sort types. Horizontal filter toolbars hide each type's options and counts, so users lose the overview of scope;
   be cautious with them when there are many filter types. `[measured]` [BAY-PLP]
3. **Search and filtering should complement each other**: let users refine a search rather than start over.
   `[practice]` [BAY-SEARCH]

### 2.8 States: loading, empty, error, onboarding, settings

1. **Response-time bands decide the indicator.** 0.1 s feels instant; 1 s keeps flow; 10 s holds attention. Under
   about 1 s, no indicator (a flash is distracting); 2–10 s, a looped indicator; 10 s or more, percent-done with an
   explanation ("Updating address 3 of 50") and a way to cancel. Skeletons suit a whole page loading in under 10 s;
   spinners suit one module; neither under 1 s. `[measured]` (classic limits) `[practice]` [NNG-RESP, NNG-PROG,
   NNG-SKEL]
2. **Empty states do three jobs:** say the system status (nothing yet, or nothing matches), teach what goes here,
   and give the direct path to the first action. `[practice]` [NNG-EMPTY]
3. **Onboarding: skip it when possible.** It adds interaction cost and memory strain; NN/g's deck-of-cards tutorial
   study found no task-performance gain. Avoid feature-promotion screens at first launch; customisation (pick a
   language and level) is the onboarding most likely to earn its place; prefer contextual help. `[practice]` (cites
   own study) [NNG-ONB]
4. **Settings: toggles act immediately.** A toggle should not need Save; label it with the setting's name first,
   short and non-neutral. A page mixing instant toggles with a Save button confuses. `[practice]` [NNG-TOG]
5. **Bottom sheets:** allow Back to dismiss, include a close button, never stack sheets, use only for short
   interactions. `[practice]` [NNG-BS]

### 2.9 Mobile ergonomics: thumbs and targets

1. **People look at and tap the centre, not a thumb arc.** Field observation: 75% touch with one thumb only; fewer
   than 50% hold the phone in one hand; 36% cradle it; 10% hold in one hand and tap with the other. The Back button in
   the top corner is often the most used button. Touch accuracy is best in the centre: targets there can be as small
   as 7 mm; corners need about 12 mm. Sizes are set to contain 95% of observed taps. Hoober's own advice: primary
   content in the centre, secondary actions along top and bottom edges, tertiary in corner menus. `[measured]`
   [HOOBER]
2. **NN/g's minimum is 1 cm × 1 cm,** larger for primary actions or use while moving (Target's in-store buttons are
   about 2 × 2 cm), and spacing matters only once targets are big enough. `[practice]` (cites Parhi, Karlson and
   Bederson) [NNG-TOUCH]
3. **Converting millimetres to CSS px on a phone (derived).** An iPhone with a 393-point-wide, 6.1-inch display has
   about 6.06 CSS px per mm (393 px over about 64.9 mm). So 44 px ≈ 7.3 mm, 1 cm ≈ 61 px, 11 mm ≈ 67 px, 12 mm ≈ 73
   px. On Android, 160dp per inch gives 48dp ≈ 7.6 mm. Platform minimums (44pt, 48dp) therefore equal Hoober's
   centre size, not his edge size. Charts that convert 7 mm to "27 px" use the desktop 96-px-per-inch inch and
   understate phone sizes by about a third. `[derived]` from [HOOBER, NNG-TOUCH, M3-NAV]

### 2.10 Expressive surfaces: first screen, words, speed, proof, price

1. **The first screen still gets most of the attention, but not all.** Eyetracking: 57% of page-viewing time above
   the fold, 74% in the first two screenfuls, 81% in the first three; more than 65% of above-fold time in the top half
   of the viewport. 2010's figure above the fold was 80%. `[measured]` [NNG-SCROLL]
2. **Most landing-page visits are on phones, and phones convert slightly worse.** 83% of visits on mobile; desktop
   converts 8% better. Median conversion across industries 6.6% (57 million conversions; secondary reports give 41,000 pages, July
   2023 to July 2024). `[measured]`
   scope: Unbounce-built pages. [UNB24]
3. **Plain words convert.** Pages written at a 5th–7th grade reading level converted at a median 11.1%, 56% higher
   than 8th–9th grade and more than double professional-level copy (5.3%). The correlation between "difficult words"
   (three or more syllables) and conversion was −24.3%, up from −15% in 2020. Unbounce notes exceptions (finance,
   legal, entertainment). `[measured]` scope: correlation, vendor data. [UNB24]
4. **Speed:** a 0.1 s mobile speed improvement went with 8% more conversions for retail and 10% for travel sites.
   `[measured]` scope: 37 brands, four weeks, commissioned by Google. [DEL-SPEED]
5. **Homepage job: say who you are and what you do, show real examples, prompt the action, stay simple.** One case:
   a hero video showed nothing for the first 6.4 s. `[practice]` [NNG-HOME]
6. **Show the price.** Price is the first information need even on B2B sites; if exact prices are impossible, show
   ranges or typical cases. `[practice]` [NNG-PRICE] The pricing-page A/B numbers that circulate (annual default
   +20–35% annual adoption, middle tier 50–60% of signups, trial +20–35%) trace to vendor blogs with no method; GoodUI
   has meta-analysed tests per pattern, but its medians are paywalled. Treat all as unverified.
7. **Carousels:** auto-rotation lets each panel be seen a fraction of the time (in NN/g's example, the offer a user wanted
   was on screen 20% of the time); a user missed a 98-point headline because it rotated away. If a carousel exists: choose the
   first slide carefully, never make slides the only route to content, prominent manual controls, 5–7 s per slide
   (up to 10 s for text-heavy slides), pause on hover, stop after interaction. 33% of e-commerce sites have one and 46%
   of those have usability issues. `[measured]` [NNG-AUTO, BAY-CAR]
8. **Real reviews move purchase likelihood; perfect ratings do not.** Five reviews: purchase likelihood 270% higher
   than none; conversion up 190% for a lower-priced and 380% for a higher-priced product; likelihood peaks at
   4.0–4.7 stars and falls toward 5.0; "verified buyer" badges add 15%. `[measured]` scope: 2017 e-commerce data.
   [SPIEGEL]
9. **AI-generated images are not penalised when unlabelled, but suspicion is.** 77 US adults rated six versions of a
   consulting page differing only in the hero image (three ChatGPT Images 2.0, three stock). No significant difference
   on trust or professionalism; authenticity was 0.4 points higher (on 1–7) for AI. Participants who suspected AI
   rated the site lower, and some real photos were taken for AI. What mattered was believable interaction,
   representation and quality. NN/g's checklist: purpose, representation, authenticity, AI errors (text, hands,
   screens, reflections), the final crop in context. `[measured]` scope: workplace images, one fictional site.
   [NNG-AIIMG]

### 2.11 HTML email in 2026

1. **Apple and Gmail open most mail; the numbers swing month to month.** Litmus, data as of 2026-10-01: Apple
   75.84%, Gmail 17.02%, Outlook 3.49%. Litmus July 2026 (as reported by Courier): Apple 62.26%, Gmail 27.03%, Outlook
   5.83%, dark mode over 25% of users. Apple's Mail Privacy Protection preloads mail and inflates Apple's share.
   Outlook skews to business lists. `[measured]` [LIT-SHARE, COUR-DM]
2. **Outlook is two engines for years yet.** New Outlook for Windows renders with WebView2 (Chromium); classic Outlook
   renders with Word. The widely repeated "classic Outlook ends October 2026" confuses it with the retirement of
   Exchange Web Services in Exchange Online (2026-10-01, server side). Microsoft moved the enterprise
   opt-out phase (new Outlook as default) from April 2026 to March 2027 (MC949965); cutover is no earlier than March
   2028 with 12 months' notice; classic Outlook keeps security updates through at least 2029. Keep table layouts, VML
   backgrounds and `<!--[if mso]>` for classic; test new Outlook as a separate target. `[secondary]` citing Microsoft
   [PD-OUT]
3. **Dark mode has three behaviours, and only Apple Mail lets you design it.** No change: Apple Mail (without opt-in),
   Gmail desktop web, Yahoo, AOL. Partial inversion (light backgrounds darkened, dark text lightened, dark elements
   left alone): Outlook.com, new Outlook, Outlook mobile, Gmail Android. Full inversion (everything rewritten, no
   targeting possible): classic Outlook on Windows, Windows Mail, Gmail iOS. `[practice]` [COUR-DM] `[vendor]` [LIT-DM]
4. **Apple Mail needs an explicit opt-in** (`color-scheme: light dark` in CSS on current versions; the
   `supported-color-schemes` meta on Mail 12) before any `prefers-color-scheme` styles apply, and it ignores
   `#ffffff` inside the dark block while accepting `#fffffe`. `light-dark()` works from iOS 17.5.1 and Safari 17.5.
   Gmail supports none of `prefers-color-scheme`, `color-scheme` or `light-dark()`, can lighten an already-dark email,
   and may filter PNG artwork. `[practice]` (tested on nine targets) [COUR-DM] Estimated support for
   `prefers-color-scheme` across clients: 41.86%. `[measured]` [CIE-PCS]
5. **Inversion can lower contrast.** Courier's test: `#111111` on a brand red (4.65:1) became white on the same red
   (4.07:1) in Gmail's partial inversion, falling below 4.5:1; a near-black header bar vanished on the dark page.
   `[measured]` (one test) [COUR-DM]
6. **Gmail clips HTML over about 102 KB** behind "View entire message", usually hiding the unsubscribe link and the
   tracking pixel. The figure is measured by senders, not documented by Google. `[practice]` [LH-CLIP]
7. **Email accessibility is worse than the web.** 376,348 emails (May 2025 to May 2026): 99.88% had serious or
   critical issues. Most common: no `dir` on body content 97.41%, no `lang` on body content 95.66%, layout tables
   without `role="presentation"` 83.78%, no `h1` 74.23%, links without discernible text 71.23%, no `lang` on `<html>`
   62.16%, insufficient contrast 58.48%, images without alt 47.88%, no `<title>` 45.21%. Apple Mail on macOS supports
   34 of the consortium's 37 accessibility features. `[measured]` [EMC26]

---

## 3. Methods an agent can run

**M1. Preference-emulation pass (forced colours, reduced motion, dark, more contrast).** [EMU-G, MDN-FC, EDGE-FC]
1. With the `cdp.mjs` browser, call `Emulation.setEmulatedMedia` with `features: [{ name: 'forced-colors', value:
   'active' }]`, screenshot, then repeat for `prefers-reduced-motion: reduce`, `prefers-color-scheme: dark` (if a dark
   theme ships) and `prefers-contrast: more`. Reset with `features: []`.
2. In the forced-colours shot, check that every card, input, button, toggle, selected tab and focus ring still has
   a visible edge. Anything separated only by shadow, tint or gradient has gone.
3. Fix with a 1px `transparent` border or outline on those elements (it turns visible in forced colours),
   `currentColor` in SVG icons, and native elements so the browser maps `ButtonText`. Reserve
   `forced-color-adjust: none` for swatches and charts whose colour is the data.
4. In the reduced-motion run, scroll the page and confirm nothing translates, scales or parallaxes and nothing
   stays invisible waiting for an animation. Presence of a `@media (prefers-reduced-motion)` rule is not enough (the
   current `check.mjs` and the Almanac both only detect presence).

**M2. Focus ring that passes 2.4.7, 2.4.11 and 2.4.13 in one go.** [W3C-FA, W3C-22, EDGE-FC]
`:focus-visible { outline: 2px solid var(--focus); outline-offset: 2px }` where `--focus` is at least 3:1 against
both the control and the page in every theme; `scroll-padding-top/bottom` set to the sticky bars' heights; never
`outline: none` without that replacement. Then tab through and confirm no focused element sits under a sticky
header, cookie banner or chat bubble.

**M3. Target-size audit by position.** [W3C-22, HOOBER, NNG-TOUCH]
1. Floor: every target at least 24×24 CSS px or spaced per 2.5.8. 2. On touch layouts: at least 44 px (≈7 mm) in
the middle of the screen; at least about 64–72 px (≈11–12 mm) for targets at the top and bottom edges and corners,
counted as hit area, not visible glyph. 3. Pay most attention to the components auditors find failing: swatches,
chips, steppers, row actions, pagination and carousel dots, close buttons.

**M4. Form validation logic.** [BAY-INLINE, NNG-ERR, NNG-FORMS]
Validate a field on blur, never on focus or mid-typing. Once a field shows an error, re-validate on every input
event and clear the error the moment the value is valid. Show a check mark on valid fields where errors are likely
(email, card, password rules). On submit, also show all errors, move focus to the first, keep every typed value.
Word errors as the fix ("Enter a date after 1 March"), not the fault ("Invalid date").

**M5. Loading indicator by expected duration.** [NNG-RESP, NNG-PROG, NNG-SKEL]
Expected under 1 s: immediate state change only (pressed, "Saving…" text, optimistic update). 1–10 s: skeleton if a
whole view loads, spinner if one module does. Over 10 s or a batch of known size: percent-done, a sentence saying
what is happening, and a cancel. Never show a skeleton for a load that is usually instant.

**M6. Long-text and locale pass.** [W3C-I18N, ALM25, EMC26]
Replace every button, tab, chip and column-header label with a version 2–3× longer (and one long compound word such
as "Eingabeverarbeitungsfunktionen") and render at 390 px and 1440 px. Nothing may clip, overlap or force horizontal
scroll. Use logical properties (`margin-inline-start`) and set `lang` and `dir`; in email set both on `<html>` and on
the body's direct children.

**M7. Email build and test.** [PD-OUT, COUR-DM, LIT-DM, EMC26, LH-CLIP]
1. Table layout with `role="presentation"` on every layout table, inline CSS, max width about 600–640 px, real `h1`,
   `<title>`, `lang` and `dir`, alt on informative images and `alt=""` on decorative ones, link text that names the
   destination. 2. Palette that survives all three dark behaviours: no meaning carried by a dark band on a light page,
   logos with a light keyline or on their own tile, button text checked for contrast after inversion. 3. Opt in for
   Apple Mail with `color-scheme: light dark` and design the dark version there; use `#fffffe` not `#ffffff` inside it.
   4. Keep HTML under about 100 KB. 5. Test rows: Apple Mail iOS (light and dark), Gmail iOS and Android apps, classic
   Outlook (Word), new Outlook (WebView2). A browser preview is not a test.

**M8. First-screen check on expressive pages.** [NNG-SCROLL, UNB24, NNG-HOME]
At 390×844: the headline says what this is in words a 12-year-old reads easily, the main action is visible, and one
real proof (price, a date, a real review count) sits near it. Run a readability check on the headline and first
paragraph; three-syllable words are the main cost.

**M9. Truth check for social proof.** [FTC-QA, SPIEGEL, DFA]
Every testimonial, review count, star rating, logo, follower count, "only 3 left" and countdown must trace to data
the owner supplied. Missing: leave a labelled slot. Real reviews: show the count and the real average (4.0–4.7 reads
as credible), mark verified buyers if the data says so, place them at the point of decision.

**M10. Accessibility is checked after rendering, not requested in the prompt.** [P-W4A26, P-W4A25, P-PACE]
Writing "4.5:1 contrast, 44 px targets" into a generation prompt did not raise compliance and in two studies lowered
it. Keep the numbers in the floor checks that run on the rendered page, and compare component markup against the APG
or form pattern (label, description, error relationship, required state, grouping), because an axe pass does not
prove the pattern is complete.

---

## 4. Traps and anti-patterns

- **Removing the outline and calling `:focus-visible` done.** 67% of sites remove the default outline [ALM25]. A
  custom ring drawn with `box-shadow` vanishes in forced colours [MDN-FC, EMU-G].
- **Separating surfaces only with tint and shadow.** The common AI card look (soft shadow, tinted panel, borderless
  buttons) renders as undifferentiated text in forced colours [EMU-G].
- **Placeholder as the only label.** Over half of inputs on the web do it [ALM25]; WebAIM finds a third of home-page
  inputs unlabelled [WEBAIM26].
- **More ARIA as a fix.** Pages with ARIA average 59.1 errors against 42 without; 22% of `role="menu"` uses are broken
  [WEBAIM26]. Native elements first.
- **Prompting for accessibility instead of checking it.** Compliance fell when requirements were written into the
  prompt [P-W4A26, P-W4A25].
- **Generic action words.** "Submit", "Click here", "Read more" are about half the semantic failures in generated UIs
  [P-SNIP]; WebAIM finds ambiguous links on 15.2% of pages [WEBAIM26].
- **Premature validation and errors that linger after the fix** [BAY-INLINE]; blaming words ("invalid") [NNG-ERR].
- **Split name fields, an open Address line 2 and an open coupon box** [BAY-FIELDS].
- **Hiding desktop navigation in a hamburger** [NNG-HAM].
- **Spinners and skeletons for sub-second loads** [NNG-PROG, NNG-SKEL].
- **Feature-tour onboarding at first launch** [NNG-ONB].
- **A toggle that needs a Save button** [NNG-TOG].
- **Converting Hoober's millimetres at 96 px per inch** gives phone targets a third too small (section 2.9).
- **Auto-rotating hero carousels** [NNG-AUTO, BAY-CAR].
- **Invented testimonials, review counts, "only 3 left" and countdowns.** A legal liability in the US for the site
  owner, and under proposal in the EU [FTC-QA, DFA]. Perfect 5.0 ratings also read as less credible [SPIEGEL].
- **Calling APCA "the WCAG 3 contrast method"** or failing a design on APCA alone. The draft has not chosen an
  algorithm [W3C-3WD].
- **Accessibility overlays** do not make a site conform; Germany's BITV-Test stopped certifying sites that use them
  [ALM25].
- **Email: designing for one dark mode.** A design tuned for Apple's opt-in dark theme still meets Gmail's and
  classic Outlook's inversion [COUR-DM]. Images are not safe from Gmail's filter [COUR-DM]. Deleting Outlook hacks
  because "classic Outlook ends in 2026" is premature [PD-OUT].
- **Previewing an email in a browser and calling it tested.** Litmus Live 2026 named AI-generated email code that
  "looks flawless in a preview" and breaks in Outlook, the Gmail app or dark mode [LIT-LIVE].

---

## 5. What changed in 2026

- EN 301 549 v4.1.1 (2026-09-02) brings WCAG 2.2 AA into the EAA's standard; the legal citation is pending, so 2.1 AA
  remains the legal reference while 2.2 AA is the build target [AEU-EN, TAB-OJ].
- EAA enforcement started: national authorities opened cases and surveys, one French court ordered a fix with daily
  penalties; no fines published by October [CL-EAA].
- ADA Title II deadlines moved to 2027-04-26 and 2028-04-26 [PROM-ADA].
- WCAG 3 drafts: March 2026 renamed outcomes "requirements" (174 of them, per secondary reports); September 2026
  changed conformance to one level plus tags and tiers, kept the contrast algorithm undecided, and has "default focus
  indicator used" [W3C-3I, W3C-3WD].
- WebAIM 2026 reversed six years of slow improvement (95.9% of pages failing, up from 94.8%) [WEBAIM26].
- First peer-reviewed measurements of AI design tools' WCAG compliance (29.0%) and of prompt effects (worse with
  accessibility prompts) [P-W4A26, P-PACE].
- iOS 26 tab bars float and minimise; Material 3 Expressive nav bar is 64dp; Android 16 enforces edge-to-edge
  [APPLE-TAB, M3-NAV, AND16].
- NN/g found AI-generated hero images are not penalised when undisclosed (2026-08) [NNG-AIIMG], and framed density
  and generation defaults as "UX context" (2026-07) [NNG-UXCTX].
- FTC began enforcing the review and testimonial rule (warning letters 2025-12-22); the EU proposed the Digital
  Fairness Act (2026-11-11) [CROW-FTC, DFA].
- Email: Microsoft pushed the new-Outlook default for enterprises to March 2027 and committed classic Outlook support
  through at least 2029; the Email Markup Consortium's 2026 report found 99.88% of emails with serious or critical
  issues [PD-OUT, EMC26].

---

## 6. Conflicts with the current skill (floor.md and craft.md)

Right means the source supports the line as written. Dated means newer evidence changes it. Missing means the floor
or craft file has nothing where evidence exists.

### floor.md

| Line | Verdict | Evidence and proposed change |
| --- | --- | --- |
| "The standard … is WCAG 2.2 level AA. APCA … not yet a standard, so WCAG decides" | **Right**, sharpen | Add one line: the laws in force still cite 2.1 AA, EN 301 549 v4.1.1 moves the EAA to 2.2 AA once cited, and WCAG 3's draft has not chosen a contrast algorithm, so APCA is a reading aid only [AEU-EN, W3C-3WD]. |
| Contrast 4.5:1, large 3:1, non-text 3:1 "in every theme" | **Right** | Add: also check after email clients' dark-mode inversion (contrast can drop below 4.5:1) [COUR-DM]. |
| "Every focusable element shows a visible focus style (`:focus-visible`) … never hidden under a sticky header or footer" | **Right**, missing recipe | Add the 2.4.13 recipe (2px solid outline, 2px offset, 3:1 change; inset needs 3px), `scroll-padding` for sticky bars, and cookie banners and chat bubbles as obscurers [W3C-FA, W3C-22]. |
| Targets 24×24, "on touch layouts aim for 44 by 44" | **Right as floor**, sharpen | 44 px is about 7 mm, Hoober's centre minimum. Edge and corner targets on phones need about 11–12 mm, roughly 64–72 CSS px [HOOBER, derived]. |
| "Anything done by dragging … can also be done with a click or key" | **Right** (2.5.7) | — |
| Layout: 320px, 200% zoom, text spacing | **Right**, missing i18n | Add the long-label test (labels 2–3× longer, one unbreakable compound) and `dir` [W3C-I18N]. |
| "On an expressive page … main action visible in the first phone screen (390 × 844)" | **Right**, supported | 83% of landing visits on mobile; 57% of viewing time above the fold [UNB24, NNG-SCROLL]. |
| "Feedback … within about 400ms … Spinners appear after a short delay (150–300ms) and then stay … (300–500ms)" | **Partly dated** | NN/g: no indicator for waits under about 1 s; looped indicator 2–10 s; percent-done with cancel at 10 s+; skeletons only for full-view loads, never under 1 s [NNG-PROG, NNG-SKEL]. Keep the immediate state change within 400 ms; raise the spinner show-delay toward 1 s, or state that the 150–300 ms delay applies only with the minimum-visible rule. |
| "Errors say what happened and how to fix it … next to the thing that failed" | **Right**, missing timing | Add Baymard's three details (no premature validation, clear the error live, positive validation) and "keep the user's input" [BAY-INLINE, NNG-ERR]. |
| Forms: visible label, `type`/`inputmode`/`autocomplete`, 16px, never block paste, no disabled submit, focus first error, few fields in one column | **Right** | Add the field cuts (one name field, Address line 2 and coupon behind links), "mark optional fields as optional", and tie "never block paste" to 3.3.8 [BAY-FIELDS, NNG-FORMS, W3C-AUTH]. |
| — | **Missing:** login | 3.3.8 Accessible Authentication: password-manager `autocomplete` tokens, paste in every field including OTP boxes, no puzzle CAPTCHA without an alternative [W3C-AUTH]. |
| — | **Missing:** 3.2.6 and 3.3.7 | Help in the same place on every page; never ask twice for what was given in the same flow [W3C-22]. |
| "`prefers-reduced-motion` is honoured" [check] | **Right**, check is weak | The script only detects that a rule exists. Add the emulation pass (M1) [EMU-G, ALM25]. |
| "Nothing moves by itself for more than five seconds without a way to pause it" | **Right** | For carousels add: 5–7 s per slide, pause on hover, stop after interaction, never the only route to content [BAY-CAR]. |
| — | **Missing:** forced colours | No line covers Windows contrast themes. Add: every boundary survives `forced-colors: active` (transparent border or outline; native controls; `currentColor` icons); check by emulation (M1) [MDN-FC, EDGE-FC, EMU-G]. |
| "Truth: no invented metrics, testimonials, logos, prices …" | **Right**, extend | Add review counts, star ratings, follower counts, scarcity ("only 3 left") and countdowns. Reason: a site owner is liable for fake testimonials it publishes [FTC-QA]; the EU proposal targets fake urgency [DFA]. |
| — | **Missing:** email floor | Layout tables with `role="presentation"`, `lang` and `dir`, `h1`, `<title>`, alt text, descriptive links, under ~100 KB, tested in Apple Mail, Gmail apps and both Outlooks, light and dark [EMC26, LH-CLIP, PD-OUT, COUR-DM]. |

### craft.md

| Line | Verdict | Evidence and proposed change |
| --- | --- | --- |
| "Density is a feature … Tables for comparable rows; right-aligned numbers …" | **Right**, sharpen | Set density from frequency and session length (hours a day → dense; minutes a month → few choices) [NNG-UXCTX]. Add table defaults: human-readable first column, column order by importance, frozen header and first column when larger than the screen, row hover or zebra, visible filter state, batch actions, column hiding without drag [NNG-TAB]. |
| "Familiar controls used correctly: … toggle for on/off …" | **Right**, sharpen | Toggles take effect immediately; no Save on a toggle [NNG-TOG]. |
| — | **Missing:** navigation | Show primary navigation on desktop (hidden menus used 27% vs 48%; 39% slower) [NNG-HAM]. On iOS 26 and Material 3 Expressive, use the platform tab or nav bar with labels; never disable or hide a tab [APPLE-TAB, M3-NAV]. |
| — | **Missing:** search and filters | Autocomplete ≤10 desktop, 4–8 mobile; applied-filter overview; multiple values per filter type; caution with horizontal filter bars [BAY-AUTO, BAY-PLP]. |
| — | **Missing:** onboarding | Skip it where possible; no feature tour at first launch; contextual help [NNG-ONB]. |
| Motion: "Easing … Durations …" | No conflict | Outside this file's sources. |
| Expressive: "a headline that says plainly what this is" | **Right**, now measured | Reading level correlates with conversion (11.1% vs 5.3%) [UNB24]. |
| Expressive: "the two or three facts a visitor needs to act" | **Right**, sharpen | Price is the first information need, even on B2B sites [NNG-PRICE]. |
| Images: "Good photos or none … Never fake a photograph" | **Right in intent**, clarify | Generated imagery performs like stock when undisclosed [NNG-AIIMG], so it is usable as illustration, but never as a picture of this business's real place, people or products. Review hands, text, screens and representation. |
| "No strip of badges, stats or logos crowding it" | **Right** | Real reviews work near the decision point; 4.0–4.7 stars read as credible [SPIEGEL]. |
| — | **Missing:** email craft | Design one palette that survives no-change, partial and full inversion; design the dark version only for Apple Mail (opt-in) [COUR-DM, LIT-DM]. |
| "Words: Buttons say what happens" | **Right**, now measured | Generic labels are the most common semantic failure in generated UIs [P-SNIP]. |

### SKILL.md

- "Expressive (… campaign emails)" lists email as a surface, but no reference file covers email rendering. Either
  add an email section to floor.md and craft.md, or a short `email.md` reference [section 2.11].
- "The floor is not a style choice": consider adding the measured reason that prompting for accessibility does not
  produce it; checking does [P-W4A26, P-PACE].

---

## 7. Open questions

- **When will EN 301 549 v4.1.1 be cited in the Official Journal?** No date found as of 2026-12-08. Until then a
  conformance claim against the EAA rests on v3.2.1 (WCAG 2.1 AA).
- **Will any EAA authority publish a fine in 2027?** None by October 2026; the Dutch and Italian processes put a fine
  after a notice period.
- **Which contrast algorithm will WCAG 3 choose?** Still "to be determined"; no timeline beyond the working group's
  projected schedule (a candidate recommendation around late 2027 per secondary sources).
- **How do coding agents (not design tools) score on WCAG 2.2 criteria with a render-and-check loop?** The 2025–2026
  papers test design tools, single prompts or isolated components; none measured an agent that renders, checks and
  fixes, which is what ui-craft does.
- **Density:** no measured study found on compact vs comfortable density for working surfaces; NN/g's guidance is
  framed as a hypothesis for UX context.
- **Pricing pages:** no primary measured evidence found for annual-default toggles, tier counts or "most popular"
  badges; GoodUI medians were not accessible.
- **Settings and empty states:** guidance is practice-based (NN/g 2018, 2021); no 2025–2026 measurements found.
- **Email dark mode:** Litmus's support chart dates from February 2025; Courier's August 2026 tests agree on the
  three behaviours, but client behaviour changes without notice. Re-test before relying on any single row.
- **EU AI Act labelling** (transparency duties from August 2026, cited by NN/g through a press link) may affect
  generated imagery that looks real; not verified here.

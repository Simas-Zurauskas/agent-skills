# Evidence for language.md

One row per sourced claim in [../language.md](../language.md), in the order the claims appear. "Saved copy" is a
path relative to the research archive, which is not part of this repository. Rules carried from the skill's
previous version are listed under "Carried from v4" at the end, not in the section tables.

## Words

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| 300 LLM-generated UIs had 541 semantic accessibility issues, nearly two per UI; generic button labels ("Submit", "Click") 27% and vague link text ("Read more", "Learn more") 26%, the two most common categories | measured | One study; issues identified by LLM judges (recall 80 to 92% on injected faults); only the search-result excerpt was read, not the full paper | Calò, Guriță, De Russis, "Measuring the Semantic Accessibility Gap in LLM-Generated Web UIs", CHI EA 2026, 2026-04-13, https://doi.org/10.1145/3772363.3799364 | 07 P-SNIP | `sources/G/exa-llm-a11y-papers-snippets.md` |

The other rules in this section are carried from v4; see the end of this file.

## Voice

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| GoFundMe's verbal identity is "Helpful Guide", GoFundMe Pro's "Helpful Partner"; "tone must flex alongside function" | practice | One agency rebrand, reported by a design magazine | "Koto Rebrands GoFundMe Around a Simple Truth: Help Adds Up", PRINT, 2026-03-18, https://www.printmag.com/branding-identity-design/koto-rebrands-gofundme-around-a-simple-truth-help-adds-up/ | 03 finding 33, M8; koto-gofundme | `sources/C/koto-gofundme.md` |
| "The same voice all the time, but your tone changes"; tone changes with "the emotional state of the person you're addressing" (scared or upset against laughing) | practice | One company's public content style guide | Mailchimp Content Style Guide, "Voice and Tone", live page fetched 2026-12-12, https://styleguide.mailchimp.com/voice-and-tone/ | 03 finding 33, M8; mailchimp-voice | `sources/C/mailchimp-voice.md` |
| "Always more important to be clear than entertaining"; "forced humor can be worse than none at all" | practice | Same guide | Same page | 03 M8; mailchimp-voice | `sources/C/mailchimp-voice.md` |

## Names

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Three naming criteria: belongs, sets expectations, works everywhere ("across languages, markets, and the platforms") | vendor | Apple's guidance for apps on its platforms; Apple calls the criteria "a guide, not a rulebook" | Apple, "Craft clear names for features and labels in your app", WWDC26 session 290, 2026-06-08, https://developer.apple.com/videos/play/wwdc2026/290/ | 04 D-32 | `sources/D/apple-wwdc26-290-craft-clear-names.md` |
| Drop a candidate into "Hey, check out X" or "search for X"; a name that reads and sounds natural is worth exploring | vendor | Same session | Same | 04 D-32 | `sources/D/apple-wwdc26-290-craft-clear-names.md` |
| Apple Cash uses "Balance", not "Spending Power": at low or zero the latter "stops being a label and starts feeling like a judgment"; Balance is "clear, and neutral" | vendor | Same session, one example | Same | 04 D-32 | `sources/D/apple-wwdc26-290-craft-clear-names.md` |

## Any language other than English

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Set `lang` and `dir`; use logical properties (`margin-inline-start`) | practice | The research note's own method, assembled from the W3C text-size article and the 2025 Web Almanac and 2026 email accessibility measurements | Note 07, method M6 | 07 M6 | `07-ux-evidence-floor.md` (section 3, M6) |
| Title Case for buttons and headings and `&` over "and" are one design system's stated preferences, "not universal"; they need re-checking for other languages | practice | Review of one vendor's published interface guidelines | v4 research, report section 9 and the Vercel track | v4 report-2026-11, section 9; v4 01-vercel | `../research/2026-11/report-2026-11.md`; `../research/2026-11/01-vercel.md` |
| `Intl.PluralRules` named as a fix in a practitioner's worst-case-content checklist | practice | One practitioner's published agent skill; the page names the fix only and gives no reason | Emil Kowalski, "/break-ui Skill", aiforui.dev, updated 2026-10-02, https://aiforui.dev/skills/break-ui | 04 D-86 | `sources/D/emil-aiforui-skill-break-ui.md` |

## Text growth

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Average expansion from English into European languages: up to 10 characters 200–300%; 11–20 180–200%; 21–30 160–180%; 31–50 140–160%; over 70 130% | practice | IBM's "average expected expansion rates" from its "Guidelines to design global solutions", relayed by the W3C with no method given, so not a measurement the source reports; article updated 2007-07-03 | W3C Internationalization, "Text size in translation", 2007-07-03, https://www.w3.org/International/articles/article-text-size | 07 W3C-I18N | `sources/G/w3c-i18n-text-size.md` |
| Flickr's "views" was 3 times as long in Italian ("visualizzazioni") | measured | One string, one product's translation, compared by the article's author | Same | 07 W3C-I18N | `sources/G/w3c-i18n-text-size.md` |
| Finnish, German and Dutch build long single words; "Input processing features" becomes "Eingabeverarbeitungsfunktionen", which "may not wrap automatically" in tabs, buttons or narrow columns | practice | W3C explanatory article, not a measurement | Same | 07 W3C-I18N | `sources/G/w3c-i18n-text-size.md` |
| Chinese, Japanese and Korean characters can need much more horizontal space; "desktop" becomes "デスクトップ", one character fewer | practice | Same | Same | 07 W3C-I18N | `sources/G/w3c-i18n-text-size.md` |
| Buttons, tabs, table headers and chips are where expansion breaks | practice | The research note's own conclusion from the article | Note 07, section 2.3, finding 10 | 07 W3C-I18N | `07-ux-evidence-floor.md` |

## The long-label pass

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Labels two to three times longer plus one unbreakable compound, rendered at 390px and 1440px; nothing may clip, overlap or force horizontal scroll | practice | The research note's own method; the 2–3× figure follows the expansion table above | Note 07, method M6 | 07 M6 | `07-ux-evidence-floor.md` (section 3, M6) |

## Lithuanian

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| The test string must include ą ė į ų ū: Fredoka, Silkscreen and Rampart One have š and ž but miss ą č ę ė į ų ū; Bagel Fat One misses all 18 letters | measured | 46 Google Fonts and 16 Fontshare families, weight 400 only, own script, 2026-12-12 | Lithuanian glyph coverage check, research agent's own measurement | 05 E2 | `sources/E/measurement-lithuanian-coverage.md` |
| Test string `ąčęėįšųūž ĄČĘĖĮŠŲŪŽ „“ – …` for every weight and italic used | practice | The research note's recommendation from E2 | Note 05, section 3, method A, step 5 (section 6, item 2 gives it without `– …`) | 05 E2 | `05-visual-foundations.md` |
| Lithuanian uses sentence case, not English Title Case; its quotation marks are „…“ | practice | The skill's earlier research on English-centric rules | v4 research report, section 9 | v4 report-2026-11, section 9 | `../research/2026-11/report-2026-11.md` |
| Long Lithuanian words and diacritics tested with real content | practice | Earlier research, project practice | v4 research, craft authorities, item 13 | v4 05-craft-authorities | `../research/2026-11/05-craft-authorities.md` |

## Derived numbers

- The test string `ąčęėįšųūž ĄČĘĖĮŠŲŪŽ „“ – …` is the one note 05 gives in its method A, step 5: the measured 18
  letters plus the quotation marks, the en dash and the ellipsis. Only the 18 letters were part of the coverage
  measurement.
- "Two to three times longer" in the long-label pass is the expansion band for the shortest strings, up to 10
  characters (200–300%).

## Left out

- The table's 51–70 character row (151–170% in the saved copy): it is higher than the 31–50 row, which reads as an
  error in the source, and labels that long are rare in controls.
- "Do not rename a destination once shipped" (planned under Names, cited to 04 D-32): neither saved Apple session
  says it, so it is not written.
- Taller scripts (Thai, Arabic, Devanagari and others need more line height), from the same W3C article: not in
  the plan for this file.
- Lithuanian number, date and currency formats: no sourced rule in the research notes.
- "Write from the facts, not as a translation of an English draft" (planned as carried from v4): v4 says only "in
  the language the product speaks", so the sentence was narrowed to that. The fuller rule is the writing-craft
  skill's.
- Mews's "your concierge's concierge" voice example (03 koto-enterprise-2026): one persona example is enough.

## Carried from v4

| Claim | Mark | Scope | v4 source | Saved copy |
| --- | --- | --- | --- | --- |
| Copy from the user's side of the screen; active voice; verbs that name the outcome ("Save changes"); the same name through the flow ("Publish" to "Published"); sentence case | practice | Anthropic's frontend-design skill and Google's DESIGN.md voice section, agreeing | v4 02-model-labs [A1, G1] | `../research/2026-11/02-model-labs.md` |
| Verbs and objects on buttons, never "Submit"; one name per action across the flow | practice | Three community skills agreeing | v4 03-community-skills [A, I, V] | `../research/2026-11/03-community-skills.md` |
| No page text that narrates the interface or the design process | practice | Vercel's and community skills' reject lists | v4 01-vercel; 03-community-skills [V] | `../research/2026-11/01-vercel.md` |
| One warm, wry house voice for every client is a copy tell; choose the voice per product | practice | The v4 tell list | v4 report-2026-11, section 5 | `../research/2026-11/report-2026-11.md` |
| A number never stands alone; cut a third of the copy; keep a text element only if it informs, helps someone act or find their way | practice | v4's own rules; no separate source row in v4's notes | v4 `references/craft.md`, Words | `v4-snapshot/references/craft.md` |
| Curly quotes, `…` not `...`, non-breaking spaces between number and unit | practice | Vercel's interface guidelines and Butterick's typography rules, agreeing | v4 01-vercel [WIG]; 05-craft-authorities (#13) | `../research/2026-11/01-vercel.md`; `../research/2026-11/05-craft-authorities.md` |
| Quotation marks „…“ in Lithuanian and German, “…” in English | practice | v4's own typography rule | v4 `references/craft.md`, Typography | `v4-snapshot/references/craft.md` |
| Write in the language the product speaks, with its typography, checked in the real font; look at real words at display size, because a font that lists a glyph can still draw it badly | practice | v4's always-true rule and the skill's own trial lesson | v4 `SKILL.md`, Always true; `references/lessons.md`; `references/floor.md`, Seeing and reading | `v4-snapshot/SKILL.md`; `v4-snapshot/references/lessons.md` |
| Edit translated copy in its existing catalogue | practice | v4's loop, step 6 | v4 `SKILL.md` | `v4-snapshot/SKILL.md` |

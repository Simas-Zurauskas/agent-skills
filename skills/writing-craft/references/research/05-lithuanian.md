# 05 - Lithuanian: norms and typical LLM / machine-translation failures

Track 05 of the `writing-craft` research. Researched 2026-12-01. Scope: Lithuanian app UI copy and microcopy, owner-facing documents, store listings and emails.

Method note. vlkk.lt blocks automated fetches (Cloudflare). Primary VLKK text was read through Wayback Machine snapshots (2019 to 2023) and through Tavily search extracts. Where a rule is cited as "VLKK Rasyba 2022", it was read in the full PDF of the spelling rules (Lietuvių kalbos rašyba, approved by VLKK resolution N-1 (190), 6 Jan 2022). Items marked UNVERIFIED come from my own knowledge, not from a source read in this session. The agent should treat them as lower confidence.

## 1. Headline findings

1. The primary norm for spelling, typography, dates, numbers and capitalisation is the VLKK spelling rules of 2022 ("Lietuvių kalbos rašyba"). Punctuation is governed by the VLKK punctuation rules of 2019 (resolution N-8 (178), 7 Nov 2019). The old "Didžiųjų kalbos klaidų sąrašas" (major errors list, 1997 resolution No. 68) was annulled by VLKK on 31 Jan 2019. It is no longer a rulebook. VLKK now works through recommendations and the Konsultacijų bankas (consultation bank). Do not cite "the major errors list" as current law.
2. Typography is concrete and checkable: „ABC“ quotes (low 99 opening, high 66 closing); dash (–) for ranges without spaces and as a punctuation mark with spaces; hyphen (-) only joins equal compound words; dates as 2026 m. gruodžio 1 d. or 2026-12-01; decimal comma; space before €, % and °C; thousands separated by a space (12 325).
3. Register: Microsoft's Lithuanian style guide says always address the user with the second person plural ("jūs"), usually omit the pronoun, and write it lowercase in software. VLKK says the capitalised Jūs/Jums/Jūsų is optional ("gali būti") in letters, invitations, requests and business emails. So the two sources are compatible: lowercase or omitted in app UI, capital allowed (and conventional) when writing to one person in a letter or email. Pick one rule per surface and keep it.
4. Bureaucratic style ("kanceliarinė kalba") is the main failure inside Lithuanian business writing. Typical forms are abstract noun phrases ("vykdo veiklos kontrolę" instead of "kontroliuoja"), "X atveju" conditions, and "jūsų žiniai". LKI's "Kanceliarinės kalbos patarimai" and VLKK consultations push the other way: use the plain verb. Microsoft's guide says verb phrases are more natural than noun phrases in Lithuanian and tells translators to rewrite, not translate word for word.
5. Machine-translated and LLM Lithuanian fails in four recurring ways: (a) English-shaped sentence patterns and calqued idioms ("Kamuolys tavo pusėje", "turi balsą", "triukšmas rinkoje"); (b) wrong lexical choice from a false equivalent ("pilnai" for "visiškai/tinkamai", "žinoti" for "mokėti", "deleguoti" for "perduoti"); (c) agreement and case errors where a variable or placeholder is inserted into a sentence; (d) template rhythm ("Tai nėra apie X. Tai apie Y", ready-made email closings, emoji as emphasis). A Lithuanian author and editor (Biliūnaitė, Bernardinai, March 2026) says these patterns are now leaking into spoken Lithuanian.
6. UI conventions (Microsoft guide, 2017): commands, menu items and tooltips are infinitives or nouns ("Įrašyti ir uždaryti segmentą"); instructions to the user are polite plural imperatives ("Įdėkite diskelį"); dialog titles are nouns or noun phrases; buttons and radio options never end with a period; error messages end with a period; tooltips have no period; menu names have no period, and an ellipsis marks a command that opens a dialog.
7. Word choice for software: use "naudotojas" (user of a tool) not "vartotojas" (consumer), "režimas" not "rėžimas", "įjungti/išjungti/prijungti" not "pajungti/atjungti". These come from an editors' article that cites VLKK (secondary).
8. Gap: I found no authoritative Lithuanian government "plain language" (aiški kalba) standard comparable to the UK or Nordic ones. There is an easy-read guideline ("Teksto lengvai suprantama kalba rengimo gairės", hosted on a Latvian university project site) and LKI's chancery-language advice. The skill should therefore state its own plain-language rules and cite VLKK and LKI only for specific points.

## 2. Sources

| Name | URL | Author / org | Date | Credibility |
|---|---|---|---|---|
| Lietuvių kalbos rašyba (spelling rules) | https://web.archive.org/web/2023/https://www.vlkk.lt/media/public/file/Nutarimai/Ra%C5%A1yba_2022.pdf (live: vlkk.lt/media/public/file/Nutarimai/Rašyba_2022.pdf) | VLKK, resolution N-1 (190) | 6 Jan 2022 | Primary, binding norm. Read in full (sections 7.1, 7.2.4, 11.2, 11.6, sign list). |
| Data ir laikas (date and time) | https://web.archive.org/web/2025/https://www.vlkk.lt/aktualiausios-temos/rasyba/data-ir-laikas (snapshot 2022-11-28) | VLKK, based on 2001 resolution No. 2 (78) | 2001, page snapshot 2022 | Primary. |
| Lietuviškos kabutės (Lithuanian quotes) | https://web.archive.org/web/2022/https://vlkk.lt/konsultacijos/3501-lietuviskos-kabutes | VLKK Konsultacijų bankas | snapshot 2022-11-03 | Primary. |
| Brūkšnelis ar brūkšnys | https://web.archive.org/web/2022/https://vlkk.lt/konsultacijos/4929-bruksnelis-bruksnys | VLKK Konsultacijų bankas | snapshot 2022-11-28 | Primary. |
| Kreipinys, kablelis, didžioji, mažoji | https://web.archive.org/web/2023/https://www.vlkk.lt/konsultacijos/10910-kreipinys-kablelis-didzioji-mazoji | VLKK Konsultacijų bankas | snapshot 2019-12-06 | Primary. |
| Sutrumpinimai (abbreviations) | https://web.archive.org/web/2022/https://vlkk.lt/aktualiausios-temos/rasyba/sutrumpinimai | VLKK | snapshot 2022-11-13 | Primary. |
| Resolution annulling the major errors list | https://www.vlkk.lt?view=article&id=12512%3Anut&catid=22 (title seen in search; page itself blocked) | VLKK | 31 Jan 2019 | Primary (title and date confirmed through search results and the Skrivanek report). |
| "Didžiųjų klaidų sąrašas mirė" | https://skrivanek.lt/didziuju-klaidu-sarasas-mire-tegyvuoja-klaidos | Skrivanek (translation agency) | 11 Feb 2019 | Secondary, consistent with VLKK. |
| Lietuvių kalbos žinynas, Skyryba | http://www.xn--altiniai-4wb.info/files/kalba/KL00/Lietuvi%C5%B3_kalbos_%C5%BEinynas._Skyryba.KL1500.pdf | Reference text hosted on altiniai.info (Lithuanian language handbook) | undated, pre-2019 | Secondary; older norm, partly superseded by the 2019 punctuation rules. Used only for the basic "comma before a subordinate clause" rule. |
| Microsoft Lithuanian Style Guide | https://web.archive.org/web/20190124205442/http://download.microsoft.com/download/d/9/b/d9b3b746-78ec-4049-bc43-c0f744199f71/lit-ltu-StyleGuide.pdf | Microsoft | June 2017 | Primary for UI localisation conventions; 9 years old and Microsoft-specific terms (for example "Įrašyti" for Save) are not universal. |
| Ar mokate lietuvių kalbą? (compilation of VLKK answers) | https://www.plunge.lt/veiklos-sritys/kalba/ar-mokate-lietuviu-kalba | Plungė district municipality, "prepared from vlkk.lt" | 2021-12-16 | Secondary relay of VLKK consultations; wording matches VLKK style ("taisoma:"). |
| Dažniausios lietuviškų naudotojo vadovų klaidos | https://arslogi.lt/dazniausios-lietuvisku-naudotojo-vadovu-klaidos/ | Ars libri (language editors), also in 15min.lt | 2016-09-21 | Secondary, professional editors; cites VLKK for "pajungti". |
| Kodėl lietuvių tekstai realybėje pradėjo skambėti kaip "ChatGPT"? | https://www.bernardinai.lt/kodel-lietuviu-tekstai-realybeje-pradejo-skambeti-kaip-chatgpt | Evelina Biliūnaitė (writer, writing teacher), Bernardinai.lt | 2026-03-09 | Secondary, opinion by a practitioner; the examples are observations, not corpus evidence. |
| Kanceliarinės kalbos patarimai | http://kanceliariniaipatarimai.lki.lt | Lietuvių kalbos institutas (LKI) | undated | Primary-institutional (page text barely loads; only the search snippet was read: "vykdo veiklos kontrolę (daug geriau kontroliuoja)", "įnešiau, geriau įmokėjau"). |
| VU Chemijos ir geomokslų fakulteto "Kalbos patarimai" | https://www.chgf.vu.lt/files/doc/chgf_dokumentai/2021_rd/10._chgf_rasto_darbu_rengimas_kalbos_patarimai.pdf | Vilnius University | 2021-03-18 | Secondary summary of VLKK norms (units, %, °C, dash, quotes, non-breaking space). Matches VLKK. |
| Teksto lengvai suprantama kalba rengimo gairės | https://www.lu.lv/fileadmin/user_upload/LU.LV/Apaksvietnes/Projekti/perlsi/Tekstu_lengvai_suprantama_kalba_rengimo_gaires.pdf | Project PERLSI (Latvian university site, Lithuanian text) | undated | Secondary; easy-read guidance, only the search snippet was read. |
| K. Gaivenis, Rinktiniai raštai | https://lki.lt/wp-content/uploads/2024/10/KG_Rinktiniai_rastai_maketas.sp_.pdf | LKI | 2024 reissue of 1960s to 1990s essays | Primary-institutional for calques ("pilnumoje", "principe"); dated examples. Only the snippet was read. |
| Chiptuningas.lt on the error list | https://chiptiuningas.lt/blog/didziosios-kalbos-klaidos-bauda.html | Unknown blog | 2026-05-28 | Low. Not used as evidence; the VLKK annulment date comes from VLKK and Skrivanek. |

Not found or not readable: VLKK consultation No. 197 "atlikti, daryti" (title found, text blocked); VLKK punctuation rules 2019 (full text blocked); Google, Apple and Mozilla Lithuanian style guides (not located in the call budget).

## 3. Norms an agent must follow

### 3.1 Typography and format

| Topic | Rule | Example | Source |
|---|---|---|---|
| Quotes | Lithuanian quotes are „ABC“: 99-shaped opening at the bottom, 66-shaped closing at the top. Not "ABC" and not «ABC». Windows codes Alt+0132 and Alt+0147. Do not put them round UI element names (Microsoft). | „Pavadinimas“ | VLKK 3501; Microsoft guide, section on quotation marks |
| Dash vs hyphen | Dash (–, en dash) is a punctuation mark and takes spaces on both sides. Dash between numbers, places or times that mark a range takes no spaces. Hyphen (-) joins equal compound words and is a spelling sign. | Vilnius – sostinė; 2–10 psl.; 12.30–16.30 val.; Vilnius–Kaunas; lopšelis-darželis | VLKK 4929; VLKK Rasyba 11.2 |
| Em dash | Not the norm for Lithuanian. The long dash (151) is described as too long and used only for show. Write – (en dash). | | VLKK 4929 |
| Dates, long | Year, "m.", month in genitive, day, "d.". No "mėn." after a month name when the day is given. Space between number and abbreviation. | 2026 m. gruodžio 1 d. (not 2026m. gruodžio 1d.) | VLKK data-ir-laikas |
| Dates, short | Always digits. Year-month-day with hyphens, or with spaces. In UI and documents use ISO form. | 2026-12-01 | VLKK data-ir-laikas; Microsoft guide (2014-09-02) |
| Month in official text | In informational, administrative and scientific styles prefer "birželio mėnesį" over the accusative "birželį". | Įstatymas priimtas 2001 m. liepos mėnesį | VLKK data-ir-laikas (note 3) |
| Time | Hours and minutes with a point and "val.", or just 19.30. A colon is also found (18:45). Range uses a dash without spaces. | Pradžia 19.30 val.; 14.00–17.00 | VLKK data-ir-laikas |
| Decimal | Comma. | 0,5; 12,021 | VLKK Rasyba 11.6.5 |
| Thousands | Group digits with a (non-breaking) space, not comma or period. Words and abbreviations from a thousand upward are fine. | 12 325; 3,5 mln. | VLKK Rasyba 11.6.4 and note 1 |
| Currency | Symbol after the number, with a space. Per-unit prices with a slash and no spaces. | 12,50 €; 2 458 €; 571 €/m²; 0,027 Eur/kWh | VLKK Rasyba (sign list; 11.3.2) |
| Percent | Space between number and %. | 0,5 %; 15–20 % | VLKK Rasyba (sign list, "%") |
| Temperature, units | Space before °C and before unit abbreviations; units written without a full stop. Degree sign for angles has no space. | 23 °C; 5 m; 90° | VU Kalbos patarimai, which relays VLKK |
| Negative numbers | Minus sign glued to the number. Use real minus (−) in careful typesetting. | −5 °C | VLKK Rasyba (sign list) |
| Ordinal digits | Hyphen plus ending. | vasario 16-oji; 8-asis | VLKK Rasyba 11.6 note 4 |
| Non-breaking space | Use between number and unit, currency, %, year and "m.", initials and surname. | 2026 m.; V. Pavardė | VU Kalbos patarimai; VLKK Rasyba 11.6.4 note 3 |
| Abbreviations | Full stop after an abbreviation, except where it ends on the last syllable; space between abbreviations. Units and symbols have no full stop. | t. y., t. t., pvz., prof. | VLKK Sutrumpinimai; VU Kalbos patarimai |
| Slash | Used between alternatives, with spaces round it when between words. | rūkas / mist. | VU Kalbos patarimai |
| Ellipsis | Do not leave a space between a sentence and the ellipsis. In menus, an ellipsis marks a command that opens a dialog. | Ieškoti… | Microsoft guide, punctuation |
| Numbers in words and digits | Official text may show digits and then repeat in brackets in words (contracts, payments). Not for UI. | 2 350 (du tūkstančiai trys šimtai penkiasdešimt) eurų | VLKK Rasyba 11.6.1 note 3 |
| URLs and email | Leave out http:// and https://. The @ sign has no spaces round it. | lrt.lt; vardas@įstaiga.lt | VU Kalbos patarimai; VLKK Rasyba (sign list) |

### 3.2 Capitalisation

| Topic | Rule | Source |
|---|---|---|
| Headings and titles | Only the first word of a text or heading is capitalised, plus proper names. This is sentence case. Do not copy English Title Case. Microsoft: "if the localizable software item is a phrase, capitalize only the first word" (trademarks capitalise every word). | VLKK Rasyba 7.1.1; Microsoft guide 3.1.5 |
| After a colon | Normal sentence continues in lowercase; list items follow the list style. | Microsoft guide 3.1.5 |
| Brackets | A short bracketed note that is not a full sentence starts lowercase. | Microsoft guide 3.1.5 |
| Table headings | Capital first letter, no final punctuation; full-sentence cells end with a full stop. | Microsoft guide 3.1.5 |
| Greeting then text | After a comma that closes a vocative, continue lowercase: "Gerb. Jonai, sveikiname Jus..." | VLKK 10910 |
| Document titles | Institution and document type are generic words; only the first word of the title and proper names are capitalised; quotes appear only when the title sits inside a running sentence. Titles used alone (cover, chapter heading) take no quotes. | VLKK Rasyba 8.5.2 and note on antraštiniai pavadinimai |
| Company names (UAB, etc.) | Symbolic names in quotes: UAB „NTSG“, choras „Vilnius“. Generic names (parks, ministries) take no quotes. | VLKK juridinių asmenų pavadinimai (search extract) |

### 3.3 Address and register

| Topic | Rule | Source |
|---|---|---|
| Form of address in software | Always second person plural (jūs). The pronoun is usually not needed (verbs carry it). If used, write it in lowercase. Drop possessives that carry no meaning: "Insert your disk" becomes "Įdėkite diskelį". | Microsoft guide 3.1.12 |
| Capital Jūs | "Gali būti" (is allowed) in letters, greetings, invitations, requests, thanks and business emails: Jūs, Jums, Jūsų, Tamsta; also Tu/Tau in friendly letters. Optional, not required. Within one text keep one choice. | VLKK Rasyba 7.2.4 and notes 1 and 2 |
| Salutation form | The vocative is set off by commas. A word like "Gerb." or "Miela Kolege" may be capitalised in letters. | VLKK 10910; Rasyba 7.2.4 |
| tu vs jūs | Use "jūs" for unknown readers and any business, public or paid context. "Tu" (and capital Tu/Tau) only for a brand that deliberately speaks informally to friends (for example a consumer app for young users). UNVERIFIED as a rule: the sources say jūs for software; none makes a statement about youth apps. Because the driving-test prep audience is mixed, default to jūs. |  |
| Tone | Microsoft's own Lithuanian voice: clear, friendly, concise; language "that resembles conversation observed in everyday settings" rather than formal technical or commercial language; no slang. Rewrite for the Lithuanian reader; omit what is unnecessary. | Microsoft guide, chapter 2 |

### 3.4 UI copy conventions (from Microsoft Lithuanian Style Guide, 2017)

| Element | Convention | Example |
|---|---|---|
| Commands, menu items, buttons, tooltips | Infinitive (or a noun), in the same form across the product. No final full stop on buttons, radio options, menu names or tooltips. | Įrašyti ir uždaryti segmentą; Įrašyti viską |
| Instructions and prompts to the user | Polite plural imperative, -kite. | Įdėkite diskelį. |
| Questions to the user | "Ar norite tęsti?" with polite jūs verb form. | Ar norite tęsti? |
| Dialog and section titles | Nouns or noun phrases: turn command verbs into nouns (-imas, -ymas). | Bendroji informacija |
| Error messages | End with a full stop (except questions). | |
| Status of an ongoing action | Use a verbal form, not a noun: "Diegiama" rather than a noun phrase. | Diegiama; Ruošiamasi diegti |
| Gender | Use masculine forms for adjectives and participles in options so that they do not clash with the (feminine) title. Prefer wording that works for both genders. | Įrašyti viską |
| Placeholders | A variable is inserted in the nominative, so surrounding words may not agree. Add a noun before it or put it in quotes, a colon, brackets or a dash. | (-) Jūsų {doctype} parengtas. (+) Jūsų dokumentas ({doctype}) parengtas. |
| Short forms | Abbreviate only when there is no room, mainly in buttons. | |
| Contradictions to resolve | The "Save" verb: Microsoft uses "Įrašyti"; many apps use "Išsaugoti". UNVERIFIED which is preferred in Google or Apple guides (not found). Choose one per product and record it in the product glossary. | |

Note: the imperative vs infinitive question for buttons is not settled by VLKK. The guide's practice (infinitive for the label of an action, -kite for sentences addressed to the user) is the only documented convention found. UNVERIFIED for mobile apps by Apple and Google.

### 3.5 Punctuation points that agents get wrong

| Point | Rule | Source |
|---|---|---|
| Comma before a subordinate clause | A comma sets off every subordinate clause from its main clause: "kad", "kuris", "kai", "nes", "jei". The comma before "kad" is the default, with exceptions when it joins with a particle ("tik kad", "kad tik"). | Žinynas, Skyryba 6.11 (secondary); mokyklanamuose.lt summary (low credibility, secondary) |
| Comma before a contrast | Comma before "o", "bet", "tačiau", "todėl". Not before a single "ir", "bei", "ar", "arba", "nei". | mokslai.lietuviuzodynas.lt summary (low credibility, secondary) |
| Vocative | Always set off with commas. | VLKK 10910 |
| English habit to avoid | No Oxford comma and no comma before the last item of a list. UNVERIFIED in this session; it follows from the "no comma before ir/bei/ar" rule above. | |
| Exclamation marks | Not norm-bound. Reserve for real emphasis; Biliūnaitė notes emoji and pointing symbols replace argument. UNVERIFIED as an official rule. | Bernardinai (opinion) |

## 4. Typical LLM / machine-translation failures in Lithuanian

"Source" gives where the correction or rationale comes from. "(VLKK via X)" means a VLKK consultation relayed by a municipality or editors. Rows with "UNVERIFIED" come from my knowledge and should be spot-checked before they become hard rules.

| Wrong or weak form | Better form | Why | Source |
|---|---|---|---|
| pilnai veikianti įranga; pilnai baigtas remontas | tinkamai veikianti įranga; visiškai baigtas / baigtas remontas | "pilnai" is a false equivalent for "fully" when meaning "completely done" or "properly". | Ars libri |
| Dokumentas pilnutinai suderintas | suderintas iki galo / galutinai | "pilnutinai" is not used where "pilnai" does not fit either. | VLKK via Plungė |
| Ligos paūmėjimo atveju kreipkitės į gydytoją; Gaisro atveju skambinkite 01 | Paūmėjus ligai...; Kilus gaisrui, skambinkite 01 | "atveju" must not express time or condition; use a participle or subordinate clause. English "in case of" calque. | VLKK via Plungė |
| Siunčiame raštą jūsų žiniai | Siunčiame raštą jums susipažinti | "žiniai" is a chancery calque (Russian "к вашему сведению"). | VLKK via Plungė |
| Valdybos nariai atsiskaitė prieš akcininkus | atsiskaitė akcininkams | Wrong case government (prieš + acc. instead of dative). Same type of error: calqued prepositions from English or Russian. | VLKK via Plungė |
| Prastai žinau anglų kalbą; Jis nežino technikos | Prastai moku anglų kalbą; Jis neišmano technikos | "žinoti" is not used for "can/speak" or "understand" (English "know"). | VLKK via Plungė |
| deleguoti funkcijas, teisės aktus | perduoti, suteikti funkcijas | "deleguoti" only takes persons. | VLKK via Plungė |
| išjungti iš sąrašo / iš plano | išbraukti iš sąrašo | "išjungti" meaning exclude is a calque; use "išbraukti". | VLKK via Plungė |
| pajungti įrangą; atjungti įrangą | prijungti / įjungti; išjungti | VLKK says "pajungti" and "atjungti" are not used in these meanings. | Ars libri (citing VLKK) |
| vartotojo vadovas (for a software or device user) | naudotojo vadovas | "naudotojas" uses a tool; "vartotojas" consumes (food, medicine, language). Applies to "user" in apps. | Ars libri |
| patalpinti nuotraukas internete | įkelti / skelbti | "talpinti" is a loose calque of "post/upload". Check the product glossary before using. | Ars libri |
| budėjimo rėžimu | budėjimo režimu | Spelling error with real meaning change. | Ars libri |
| mobilus telefonas; išmanus telefonas | mobilusis telefonas; išmanusis telefonas | Terms take the pronominal adjective form. | Ars libri |
| vykdo veiklos kontrolę; atlieka patikrinimą | kontroliuoja; tikrina | Nominal "atlikti/vykdyti + abstract noun" is the classic chancery style; the single verb is shorter and natural. Also "įnešiau pinigus" → "įmokėjau". | LKI Kanceliarinės kalbos patarimai (snippet); Microsoft guide (verb phrases over noun phrases) |
| užtikrinti X (for every outcome) | pasirūpinti, padaryti, tai užtikrina (only when a guarantee is real) | LLM overuse as translation of "ensure". UNVERIFIED as a VLKK rule; observed pattern and Microsoft's advice to avoid formal filler words. | UNVERIFIED; Microsoft guide 2.1.4 |
| dėl to, kad (everywhere) | nes; dėl + noun | Heavy conjunction as translation of "because of the fact that". UNVERIFIED as a VLKK rule. | UNVERIFIED |
| pagal tai, kad; remiantis tuo | todėl; taigi; or restructure | Calque of "according to that / based on that". UNVERIFIED. | UNVERIFIED |
| Iš principo aš sutinku vs. "principe"; atsiskaičiau pilnumoje | iš principo; visiškai | Older LKI notes on wrongly formed locatives (Russian-based), same family as "pilnai". | Gaivenis (LKI), snippet |
| Insert your disk → Įdėkite savo diskelį | Įdėkite diskelį | Possessive "savo/jūsų" carried over from English; Lithuanian uses fewer possessives. | Microsoft guide 3.1.12 |
| Jūsų {doctype} parengtas | Jūsų dokumentas ({doctype}) parengtas | Placeholder in nominative breaks agreement. | Microsoft guide, placeholders |
| Word-for-word UI strings: "Oops! Your phone is set to the wrong date" → "Oi! Jūsų telefonas nustatytas ne į tą datą" | Deja, jūsų telefone nustatyta netinkama data | Rewrite the intent; Lithuanian passive participle of neutral gender is the natural form for state. | Microsoft guide 2.1.1, 3.1.15 |
| Kamuolys tavo pusėje; Triukšmas rinkoje; mano ribos; turi balsą; rinkodaros architektas | Say the fact: "Laukiame jūsų sprendimo"; name the actual problem; "stilius", "tonas" instead of "balsas" for a brand; "specialistas" | Calqued business idioms and prestige words (English "ball in your court", "noise", "boundaries", "voice", "architect") spread by LLM drafting. Observed pattern, an opinion, not a rule. | Bernardinai (secondary) |
| "Tai nėra apie X. Tai apie Y." / "Ne tik..., bet ir..." as a tic | Start with the claim | Negate-then-assert rhythm marks machine text and plants the negated word in the reader's mind. | Bernardinai; informatecdigital.com (low credibility) |
| Template closings such as "Su pagarba ir geriausiais linkėjimais, tikiuosi, kad ši informacija buvo naudinga" | A short sign-off in one line | Stock phrases repeated by models. | Bernardinai (secondary) |
| Pointing-hand and other emoji at sentence ends | No emoji | In Lithuanian public rhetoric restraint reads as credible; pointing signs turn text into a command. (Project rule already forbids emoji.) | Bernardinai (opinion) |
| English Title Case: "Mano Paskyros Nustatymai" | Mano paskyros nustatymai | Lithuanian uses sentence case. | VLKK Rasyba 7.1.1; Microsoft guide 3.1.5 |
| "Text" or "text" quotes, em dash — , 12.50€, 1,000, 5% | „Tekstas“, –, 12,50 €, 1 000, 5 % | Wrong glyphs, spacing, separators from English. | VLKK Rasyba; VLKK 3501; 4929 |
| 1st of December 2026 → 1 gruodžio 2026 | 2026 m. gruodžio 1 d. | English day-month-year order. | VLKK data-ir-laikas |
| Wrong case after a number or variable ("5 dokumentai", "21 dokumentų") | 5 dokumentai; 21 dokumentas; 10 dokumentų | Number agreement has three forms (1, 2 to 9, 10 to 20 and teens). UNVERIFIED in this session, but it is a well known grammar rule. Use ICU plural rules, not "(-ai)" patches. | UNVERIFIED |

## 5. Implications for the skill

1. Put hard, checkable rules into a short Lithuanian typography block: „ABC“, – vs -, no em dash, date forms, decimal comma, space before € % °C, space thousands, sentence case headings, no mėn. after a month with a day. Offer a small regex or lint list (for example detect `"..."`, `—`, `€` before a number, `%` glued to a digit, Title Case) that an agent can run on strings.
2. State the register decision once. Default: "jūs", pronoun omitted or lowercase in UI; capital Jūs only in personal letters and emails to a single person where the owner wants that formality; do not mix. Tell agents not to use "tu" unless the product owner decides so. Ask or record the choice per product (driving-test app, events site, business platform).
3. UI copy: infinitive for labels and buttons, polite plural imperative (-kite) for instructions, nouns for titles, verbal forms for statuses, no full stop on buttons, tooltips and menu names, full stop on error messages. Keep one verb for each action and record it in a glossary (for example Išsaugoti vs Įrašyti).
4. Placeholders and plurals need special care. Do not insert a variable into the middle of a Lithuanian sentence without checking case and gender agreement; restructure ("Dokumentas: {name}"). Use ICU plural categories (one, few, other) for counts, not English-style singular/plural.
5. Treat the failures table as a deny/prefer list for review. Highest value: pilnai, "atveju" conditions, "jūsų žiniai", žinoti/mokėti, deleguoti, pajungti/atjungti, vartotojas vs naudotojas, nominal "atlikti/vykdyti + noun", "užtikrinti" and "dėl to, kad" overuse (the last two UNVERIFIED), and the English idioms and tics from the Bernardinai article.
6. Plain-language stance: write short verbs-first sentences, drop stock phrases and abstract nouns, and name the concrete thing. This aligns with LKI and Microsoft, but no Lithuanian government plain-language standard was found; the skill should say its rules are practice-based and cite VLKK only for specific norms.
7. Process rule: the model should draft in Lithuanian directly, not translate from an English draft. After drafting, run a pass for (a) calques and false friends from the table, (b) typography, (c) agreement around variables. For anything user-facing and important (store listing, legal notice, onboarding), flag for review by a native Lithuanian reader, because LLM errors in Lithuanian are often subtle and fluent-sounding.
8. Keep sources honest. Mark VLKK rules as binding, Microsoft as one localisation house style, and the Bernardinai and Ars libri material as editors' observations. Tell the agent to check the VLKK Konsultacijų bankas (vlkk.lt/konsultacijos) when in doubt, noting that automated fetches are blocked, so the owner or a browser session must look it up.
9. Open items for follow-up: read VLKK consultation 197 ("atlikti" or "daryti") and the 2019 punctuation rules in full; find the Google, Apple and Mozilla Lithuanian localisation guides; verify "užtikrinti", "dėl to, kad" and "pagal tai" against a VLKK consultation; check Lithuanian number plural rules against CLDR.

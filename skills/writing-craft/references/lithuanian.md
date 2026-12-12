# Lithuanian

Lithuanian text must read as written by a careful native writer: not translated, not templated, not chancery
style. Draft in Lithuanian from the facts; never translate an English draft sentence by sentence. A project's
own style guide wins over this file. Sources: [research/05-lithuanian.md](research/05-lithuanian.md) and
[research/06-owner-corpus.md](research/06-owner-corpus.md). Rules marked *unverified* come from practice, not a
VLKK source; apply them with judgement.

## Typography (VLKK norms; `check.mjs --lang lt` catches most)

| Topic | Write | Not |
| --- | --- | --- |
| Quotes | „Tekstas“ (low opening, high closing) | "Tekstas", “Tekstas”, «Tekstas» |
| Pause dash | en dash with spaces: Vilnius – sostinė | em dash —, hyphen - |
| Range | en dash, no spaces: 2–10 psl., 12.30–16.30 val., Vilnius–Kaunas | 2-10, 2 – 10 |
| Hyphen | only in compounds of equal words: lopšelis-darželis | as a dash |
| Date, long | 2026 m. gruodžio 1 d. | 1 gruodžio 2026, 2026m. gruodžio 1d. |
| Date, short | 2026-12-01 | 01.12.2026, 12/01/2026 |
| Time | 19.30 or 19:30; ranges with an unspaced dash | 7:30 PM |
| Decimals | 12,50 | 12.50 |
| Thousands | 12 325 (non-breaking space) | 12,325, 12.325 |
| Currency, percent, units | 12,50 €; 15 %; 23 °C; 5 m (space before) | €12.50, 15%, 23°C |
| Abbreviations | t. y., pvz., d., m. (space between parts) | t.y., pvz |
| Headings and titles | sentence case: Mano paskyros nustatymai | Mano Paskyros Nustatymai |
| Company names | UAB „Pavadinimas“ | UAB "Pavadinimas" |

Use a non-breaking space between a number and its unit, currency, % or "m.". Store prices are shown as the store
formats them.

## Register

- **Pick one form of address per surface and keep it.** Software default: polite plural (jūs), pronoun usually
  omitted, lowercase when written ("Įdėkite diskelį", not "Įdėkite savo diskelį"). Never mix forms
  in one text.
- **"tu"** only where the product owner chose it. Record the choice in the project's glossary or style guide.
- **Client emails in the owner's name:** first person singular (turiu, padariau, siunčiu), human and a little
  informal, short. Not "turime" when one person writes. Address the client as jūs in lowercase; the capital
  Jūs, Jums, Jūsų is allowed in letters but reads formal, so use it only when the owner or the client's own
  emails do. Greet with "Sveiki, Ona," or "Laba diena, Ona," ("Sveika" only when they are already on
  friendly terms), and continue the next line in lowercase, as VLKK does after a vocative. Sign off with "Ačiū"
  or "Gražios dienos" and the name on the next line, without the English comma or an exclamation mark *(comma
  rule unverified)*.
- **Owner-facing material for a non-technical client:** plain Lithuanian words, no developer terms, file names or
  task references.
- **Legal and terms pages:** impersonal; lowercase jūs only where unavoidable; meaning and modality exact.

## UI conventions

- Buttons, menu items and commands: infinitive or noun, the same form across the product ("Išsaugoti",
  "Atšaukti"). Pick one verb per action and record it (Išsaugoti or Įrašyti, not both).
- Instructions to the user: polite imperative (-kite) where the product uses jūs, or the product's tu form.
- Dialog and section titles: nouns or noun phrases ("Bendroji informacija").
- Ongoing status: a verbal form ("Įkeliama", "Diegiama").
- No full stop on buttons, menu items, tooltips or labels; error messages and full sentences end with one.
- Do not make a participle or adjective agree with the user's gender. Use a finite verb ("Jei pametei
  įrenginį"), an impersonal form ("Galima tęsti") or agreement with a named noun ("Priminimai sustabdyti").
- Placeholders: a variable arrives in the nominative, so do not put it mid-sentence where case must change.
  Restructure: "Dokumentas: {name}" or "Jūsų dokumentas ({doctype}) parengtas". A date placeholder works after
  "iki" or "nuo" when the product formats it as 2026-12-01 or "gruodžio 1 d."; say which format the string
  expects. Pronouns that refer back to a person (jo, jos) pick a gender; repeat the noun or drop the pronoun
  ("Kartu bus ištrintas ir svečio atsakymas"). Put a person's name in quotes after a noun ("Svečias „{name}“ bus
  ištrintas"), not as a form label ("Svečias: {name}.").
- Counts use real plural categories (1 dokumentas, 2 dokumentai, 10 dokumentų, 21 dokumentas) through ICU plural
  rules, never "dokument(ai)".
- Sentence case everywhere; all caps only for acronyms and a wordmark.

## Typical failures: wrong form, better form

| Weak or wrong | Better | Why |
| --- | --- | --- |
| pilnai veikia, pilnai baigtas | tinkamai veikia, visiškai baigtas, baigtas | calque of "fully" |
| Gaisro atveju skambinkite | Kilus gaisrui, skambinkite | "atveju" for time or condition is a calque of "in case of" |
| Siunčiame jūsų žiniai | Siunčiame susipažinti | chancery calque |
| atsiskaitė prieš akcininkus | atsiskaitė akcininkams | wrong case government |
| gerai žinau anglų kalbą | gerai moku anglų kalbą | "žinoti" is not "know how" |
| deleguoti funkcijas | perduoti funkcijas | "deleguoti" takes persons |
| pajungti įrangą | prijungti, įjungti | VLKK, through a secondary source |
| vartotojas (of an app) | naudotojas | a user of a tool, not a consumer |
| patalpinti nuotrauką | įkelti, paskelbti | calque of "post" |
| vykdo kontrolę, atlieka patikrinimą | kontroliuoja, tikrina | chancery noun phrase; use the verb |
| sistema atlieka progreso įvertinimą | programėlė įvertina, kiek išmokai | abstract noun where an actor and verb are clearer |
| Įdėkite savo diskelį | Įdėkite diskelį | possessive carried over from English |
| Oi! Jūsų telefonas nustatytas ne į tą datą | Telefone nustatyta netinkama data | rewrite the intent; no "Oops" |
| žemiau esantys stiliai; žemiau pateikta informacija | šie stiliai; toliau | calque of "below" |
| artimas planas; greiti kirpimai (fast cuts) | stambus planas; greitas montažas | film terms translated word by word |
| Kamuolys jūsų pusėje; turi balsą; triukšmas rinkoje | Laukiame jūsų sprendimo; tonas; konkurencija | English business idioms |
| Tai ne X – tai Y; Ne tik..., bet ir... (as a habit) | State Y | negate-then-assert template |
| užtikrinti for every outcome *(unverified)* | padaryti, pasirūpinti; užtikrinti only for a real guarantee | overused translation of "ensure" |
| dėl to, kad everywhere *(unverified)* | nes | heavy calque of "due to the fact that" |
| remiantis tuo, pagal tai, kad *(unverified)* | todėl, taigi, or recast | calque |
| Puikus darbas! Nesijaudink! | Teisingai. / the next step | generic encouragement and fake reassurance |
| Kiekviena klaida – žingsnis pirmyn | the rule or fact | slogan |
| Su pagarba ir geriausiais linkėjimais, tikiuosi, kad ši informacija buvo naudinga | Ačiū. / one short sign-off | stock closing |

## Editorial pass

Read each sentence as a native reader would hear it, in this order:

1. **Case government.** Each verb and preposition takes its case (mokytis + genitive, atsakyti į + accusative,
   duoti kelią + dative). Check again inside every plural branch and around every placeholder.
2. **Actor.** The reader can tell who acts. Prefer a finite clause ("Kai grįžti, ...") to a dangling padalyvis
   ("Grįžus lapas lieka...") when the actors differ.
3. **Word order.** The important action early. Replace translated noun chains with an actor and a verb. Do not
   use "kur" as a generic relative word when no place is meant.
4. **Purpose and time.** Do not copy English "to + verb" or "in order to" structures mechanically. Check cases
   of durations, dates, units and numerals.
5. **Reference.** Every jis, ji, tai, jų points to one noun; repeat the noun when it could point to two.
6. **Typography.** The table above.
7. **Terms.** One established term per thing, as in the project's glossary; no synonyms for variety.
8. **Tone.** Remove generic encouragement, slogans, groups of three, symmetrical contrasts, fake empathy and
   internal words (platforma, sistema, srautas, sprendimas, patirtis, kelionė) where a plain word names the actual
   thing.

## Meaning check for important text

For legal, price, purchase, requirement or rule text, compare old and new word by word: actor, required or
permitted action, condition and exception, negation and limits (tik, bent, daugiau kaip, ne daugiau kaip),
modality (privalo, gali, draudžiama), numbers, units, dates. Style never weakens a legal obligation: privalo
stays privalo. Verbatim legal text is never reworded; explain it separately if the product needs to.

## When unsure

VLKK's consultation bank (vlkk.lt/konsultacijos) settles usage, but it blocks automated fetches; ask the person
or note the question. Anything user-facing and important (a store listing, legal notice, onboarding) gets a read
by a native speaker before release; say so in the report rather than claiming it is final.

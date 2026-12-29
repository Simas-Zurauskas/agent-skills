# Type: choosing, pairing and setting it

Contents: Defaults · Choosing a face · Licence · Coverage · Pairing · Weight, tracking and line height · Metrics. If
you are not choosing type, the defaults are enough.

## Defaults

- At most two families `[converged]` and three body sizes; the hero's display type does not count. `[vendor]`
- Body text 16 to 19px on reading pages: Atlassian's large body size is 16px `[vendor]` and GOV.UK sets 19px on
  every screen. `[spec]` In product UI, 14 to 16px. `[vendor]`
- Measure 45 to 75 characters a line; `max-width: 65ch` is a good cap. `[practice]`
- Body line-height 1.4 to 1.6. `[practice]` Headings 1.0 to 1.3, tighter as they grow: GOV.UK's scale runs from
  about 1.04 at 48px to about 1.32 at 19px (derived). `[spec]`
- Compared numbers: ([working.md](working.md), Tables and charts). Set them with
  `font-variant-numeric: tabular-nums`, and check that the face has tabular figures. `[practice]`
- The smallest sizes allowed: ([floor.md](floor.md), Seeing and reading).

## Choosing a face

Choose the face from the subject, check it in the product's language at the sizes used, and use it decisively. On a
screen with a strong carrier the face supports it and a plain one is enough: kept and rejected designs in the rounds
behind this skill used about the same number of families and sizes, and strong products ship Inter or a system font
beside a strong picture. `[practice]` Where the type is all there is, it carries the personality.

- Write the type voice in the subject's own terms first: its signage, print, labels or handwriting. Then look for
  faces that answer that sentence. `[practice]`
- Name the first three faces that come to mind and set them aside: they are your defaults. `[practice]`
- Check each candidate's Google Fonts popularity rank with `fonts.mjs`. A face in the top 100 needs a stated reason,
  and "the carrier leads and the type stays plain" is one; `check.mjs` reports one used on headings
  (`popular-font`). On 2026-12-12 Inter ranked 5th, DM Sans 21st, Playfair Display 22nd, Space Grotesk 59th and
  Fraunces 77th. `[measured]` Ranks drift; `fonts.mjs` reads the snapshot in `scripts/data/fonts.json`.
- A popular family is a tell only when it arrives with its usual palette and layout: Anthropic's own fallback looks
  for business and data subjects pair Inter Tight or Space Grotesk with Inter, each with its colours in hex and its
  layout described. The fix for a default look is a fully specified set of values, not a rarer font. `[vendor]`
- Function first, voice second. Prefer one family that works from dense UI to display and spans a range of tones;
  three studio identities from 2024 to 2026 were chosen or drawn on that criterion. `[converged]`
- Where faces with character live: Use & Modify, Collletttivo, Velvetyne's list of libre foundries, and Google
  Fonts' recent additions sorted by date. `[practice]`
- Do not borrow another company's brand face. Google Sans Flex, open under the OFL since 2025-11, is Google's own
  brand typeface and reads as Google. `[vendor]`
- Which faces generated design reaches for, by model family: ([tells.md](tells.md), By model family).

## Licence

- Use an OFL font for anything a user can pick in an editor and for anything a build tool will subset. `[spec]`
- Fontshare's fonts are free but not open. The ITF Free Font License allows self-hosting on the product's own sites
  and apps. It forbids subsetting, format conversion, redistribution (so never commit the files to a public
  repository) and offering the font as a selectable choice in an editor, template tool or other service. A Fontshare
  face can brand the product; it cannot be one of the fonts its users choose. `[spec]`

## Coverage

- Check every weight and italic you use with the language's real test string ([language.md](language.md),
  Lithuanian). Never accept š and ž as proof: they are in the old Windows-1252 set, so a font can have both and
  still lack ą č ę ė į ų ū. In one check on 2026-12-12, 4 of 46 Google families failed, three of them with š and ž
  present. `[measured]`
- Method: run `fonts.mjs` on a candidate before building, and read the `glyph-fallback` check of `check.mjs` on the
  render, which finds any letter drawn in a fallback face.
- Dictionary or teaching text that marks stress with combining accents on i and j needs a font whose `ccmp` feature
  drops the dot under the accent. Ordinary UI text does not. `[spec]`

## Pairing

- Ask first whether a second face is needed at all. Google's guidance gives four reasons for one: a change of
  context (data beside editorial text), adjusting the brand's personality, missing weights, widths or italics, and
  missing language support. Otherwise use the primary family's weights, widths and optical sizes. `[vendor]`
- When there are two faces, they differ clearly in kind. `[practice]`
- When one face must serve both captions and display, prefer a family with an optical-size (`opsz`) axis and leave
  `font-optical-sizing: auto`, which maps the axis to the CSS pixel size. Only 29 of 1,961 Google Fonts families had
  one on 2026-12-12, among them Inter, Literata, Newsreader and Source Serif 4. `[measured]` `[vendor]`

## Weight, tracking and line height

- Body text no lighter than weight 400 at sizes up to about 18px (a derived line). Lighter weights at larger sizes
  are a legitimate voice. `[practice]`
- Display tracking: under 56px, between -0.03em and 0. At 56px and above, down to -0.05em, after checking at 3× zoom
  (derived) that letters do not touch. Never tighter. The labs disagree (OpenAI: 0 and never negative; Google: -0.02
  to -0.05em) and none cites evidence, so this range is a compromise. `[vendor]` `check.mjs` reports tracking
  outside it (`tight-tracking`).
- Tailwind's `tracking-tighter` is exactly -0.05em, so that value on small text is a framework fingerprint.
  `[vendor]`
- All capitals, where used on purpose, get +5 to 12% tracking. Otherwise leave tracking alone. `[practice]`
- The longer the line and the smaller the text, the more leading it needs. `[practice]`
- `text-wrap: balance` on headings and `text-wrap: pretty` on paragraphs. `[practice]`
- Peers share one size, weight and treatment. `[practice]`
- Real punctuation: typographic apostrophes, the ellipsis character (…) and a non-breaking space between a number
  and its unit. `[practice]` Quotation marks by language: ([language.md](language.md), Any language other than
  English).
- Display sizes by setting: ([expressive.md](expressive.md), Display size).

## Metrics

- Set `text-box: trim-both cap alphabetic` on headings, buttons and labels, so equal padding looks equal and a label
  centres on its capitals, not its line box. It is Baseline 2026, newly available since 2026-08. `[spec]`
- Set `font-size-adjust` on the fallback stack, so the fallback face matches the web font's x-height and text looks
  similar before and after the web font loads. It is Baseline 2024. `[spec]`

Sources for every rule above: [evidence/type.md](evidence/type.md).

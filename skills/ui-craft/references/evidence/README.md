# Evidence

One file here for each reference in `references/`, one for SKILL.md and one, `recipes.md`, for all the recipes, with a
row for every sourced claim, so a reference can stay short and a checker can trace each rule to its source.

## Marks

Each sourced rule in a reference ends with one mark in backticks:

- `[measured]`: a study, test or reported measurement with numbers. The sentence gives the scope: who measured,
  on what, when. When whoever measured also sells the thing measured, the sentence names them.
- `[converged]`: two or more independent sources, not sharing an employer, report the same from their own work.
- `[vendor]`: a company describing its own product, model or design practice.
- `[spec]`: a standard (WCAG, DTCG) or a platform's documentation.
- `[practice]`: a practitioner's stated method, or a lesson from this skill's own trials in `lessons.md`.

A number the skill computed or chose is written with the word "derived" and listed under "Derived numbers" with
its arithmetic. "Abstract only" and "snippet only" in a scope cell mean only that much of the source was read.
A rule with no source is not written.

## How a file is laid out

Each file repeats its reference's section headings. Under each is a table, one row per claim, in the order the
claims appear:

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |

"Note and key" names a research note and the source's key in it ("02 POLI": source POLI in note 02 of
[../research/2026-12/](../research/2026-12/)). "Saved copy" is a path in the research archive (`sources/`,
`v4-snapshot/`), which is not in this repository; a path starting `../research/` is a note inside the skill.

Version 6 added a study of its own, [../research/2026-12-visual/](../research/2026-12-visual/): one owner's design
rounds, a survey of live sites and apps, and test builds. Its keys start with V ("V03 f5": finding 5 of note 03 there;
"V05 GOOG": a web source listed in note 05). It kept no saved pages, so "Saved copy" names the note. In the files that
existed before, its rows stand at the end of their section and not in the order of the text. `bar.md`, `range.md`,
`visual.md`, `light.md`, `techniques.md` and `recipes.md` rest on it almost entirely, and `lessons.md` in part.

After the sections come three lists: "Derived numbers", "Left out" (findings weighed and dropped, with the
reason) and "Carried from v4" (rules whose source is a 2026-11 note or v4's own text and trials).

## How the files were checked

One checker per reference opened every row's saved copy, compared each figure and quote with the saved text,
and corrected the row and the reference where they said more than the source. About 820 rows were checked.

| Files | Rows checked | Corrected | Removed |
| --- | --- | --- | --- |
| colour, imagery | 89 | scope and marks only; no number was wrong | 1 rule became a pointer |
| direction, contract | 109 | 11 | 3 rows |
| expressive, forms | about 80 | 16 sentences narrowed | 0 |
| floor | 65 | about 13 | 2 claims |
| language, email | 54 | 9, and 4 marks | 1 sentence |
| layout, type | 86 | 6 | 2 claims |
| motion | 45 | 3 rows, 6 sentences | 1 claim, now a pointer |
| review, lessons | 47 | about 10 | 1 claim |
| systems, platforms | 77 | 12 | 0 |
| tells | 100 | 14, narrowed by scope or mark | 0 |
| working | 66 | 6 | 0 |

The table is the version 5 check of 2026-12-12. For version 6 the figures in the five new guides, the recipes and the new
rows were compared once with the study's private notes, and part of them with the study's own code, by the agent that
wrote these files. No second checker has opened them, and the web sources of the study were not read again except for
view transitions, which were checked in three places on 2026-12-28. Figures shortened out of the references in version 6
were compared by script with the evidence files; the full versions are here.

After the version 5 checks, one integration pass gave each overlapping rule one home and moved its rows with it, and
added the OFL row to type.md.

## Shelf life

Models at the time of checking: Claude Opus 5.5 and Fable 5.2, GPT-6.3, Gemini 4. Version 6 added Anthropic's guidance for
Opus 5.6; its design defaults have not been measured. Re-test `tells.md` and every
claim about model behaviour with each model generation. Living guideline pages were read on
2026-12-12, the pages of the version 6 study on 2026-12-28. Browser support dates change with each release.

## Where sources disagree

- **Ban lists.** Avoidance alone moves a model to the next look; a named pattern with a replacement and a reason
  works when the first render is checked for what took its place.
- **Directions when working alone.** Spread comes from separate contexts, so several directions only when a
  person will choose; alone, one direction from three sharpened one-line concepts.
- **References.** A reference the person supplies is followed; otherwise none is fetched or generated while
  directions are made. Take a reference's system, not its layout.
- **Fix rounds.** At most three accepted rounds, one repair target each (08: three rounds hold 95.3% of the gain).
- **Fallback looks.** One lab ships fully specified fallback cards; this skill ships none and specifies every slot.
- **Draw or generate.** One ladder (owner's photographs, licensed stand-in, generated in a written system,
  drawing, typographic or working anchor). Lab bans on inline SVG are tied to their own image tools.
- **Motion.** Stillness, movement or frequency: decided by setting (low, mid, high). Version 5 required one authored
  moment on high pages; version 6 allows one, because most kept screens and the strongest product pages were still.
- **The first screen as one object.** Version 5 let only an object that works lead. Version 6 lets a picture that depicts
  lead too, if headline, action and key facts stand without it; a page dressed as an object still loses.
- **Picture first or code first.** Picture first, from one owner's rounds in which brief, tool and order changed together
  and nine of ten pages made that way were not picked. No controlled test was found.
- **Many bans or few.** Named, countable patterns do disappear when named; long ban lists came back as bare pages. At most
  eight traps in a brief, each with what to do instead.
- **Depth or flat.** Vercel rejects ornamental depth, others ship layered light. Flat passes when something on it is rich.
- **Pictures in lessons.** Studies disagree on whether unrelated pictures harm; the picture shows the thing taught.
- **How much of the first screen the picture takes.** Three labs and one community skill each give a different
  formula; the subject must show, and the share is the direction's decision.
- **Palette shape.** Two labs each give their own model one formula; the four strategies are options and none is
  the default.
- **Drawing technique.** One lab teaches a shaded scene, one designer a line system, one product gestural line drawing; the
  direction decides and holds one technique.
- **Hero type size and display tracking.** Labs disagree with no evidence; written as house styles or a compromise.
- **Smallest text.** Under 12px fails; 12 to 13px only for captions in dense working UI.
- **Body weight.** No lighter than 400 at body sizes up to about 18px.
- **OKLCH or hex.** New palettes in OKLCH; someone else's DESIGN.md hex stays hex.
- **Glass.** A tell as a look on the web; not a tell in Apple's control layer or as blur on a sticky bar.
- **DESIGN.md format.** Google's front matter and order, prose first.
- **Rubric or pairwise.** Pairwise to choose between versions; an anchored rubric to find defects in one.
- **Models for defects.** Scripts measure defects; a model's findings are leads.
- **Do tells cost anything?** No measured penalty was found; the case against a default is fit and distinctness.
- **Finish or invention.** One award body weights finish, another rewards the mechanic; finish first.
- **Who owns cream.** Anthropic's docs say Claude; one arena's clustering says OpenAI. Both are listed.
- **Spinner timing.** No indicator under about 1 s, but a state change within 400ms.
- **Code for a reviewer.** Withheld for a review of the look (judges follow text over what they see); given when
  the question is whether the page works (WebDevJudge).

## Checked and left out

Too weak to carry a rule, so not to be re-added:

- Google's 67% and 75% improvement figures for its design skill, and Figma's "about 60% or more" win rate: no
  method or data published.
- An article on Canva's generic output: reads as generated, cites unnamed cases.
- A kappa of 0.81 or more between vision models and experts on aesthetics: abstract only, and every other 2026
  study disagrees.
- Google's 96% expert agreement with its design grader: known only through a news summary.
- Pricing-page layout lifts from vendor blogs: no method, no sample.
- One essay's half-life for design trends and its "emerging" list: a forecast. The list was in `tells.md` until version 6;
  its row is still in the evidence file.
- A leaked app-builder system prompt: unverified.
- Timing rules for product demo videos: not product UI.
- Google's Material 3 Expressive preference figures as general evidence: Google measuring its own apps.
- A vendor's single test of a design-system server against a DESIGN.md: used only, with that scope, for the
  lookup order.
- Anthropic's fallback style cards as looks to ship; OpenAI's ban on inline SVG illustration.
- Persona and diversity results from text tasks, beyond running directions in separate contexts.
- Any measured penalty for looking AI-made: none exists.
- From v4's `craft.md`, with no home in version 5: a form 480 to 640px wide; native form-control accent colour;
  one hue per ramp with tapered chroma; lower chroma on dark themes; icons at their drawn size with a label for
  unfamiliar ones; the labelled art-directed photo slot; things appearing from 0.95 scale (motion.md uses the
  sourced 0.97); the main action made large and high in contrast.

- From the version 6 study: award wins as proof of quality; dead-flat area as a gate (a kept screen was 60% flat); fewer
  words as a cause of being kept; launch-video vendors' rules on showing real screens.

Gaps the research did not fill: Lithuanian number, date and currency formats; test strings for languages other
than Lithuanian; a validated threshold for "distinct enough"; any study of the three settings as such; real-client
email rendering. From the version 6 study: a second judge, any test with users, Safari, Firefox and phones, and whether a
picture on a working screen changes retention or speed.

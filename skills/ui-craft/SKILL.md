---
name: ui-craft
description: Design judgement for any visual work an agent does, so the result looks made for this product by a strong studio, specific and finished, instead of generic AI output. Use whenever a task changes what a person sees - building or changing pages, screens, components, layouts, styling, landing pages, app screens, dashboards, forms, emails, mockups or HTML artifacts; working inside a design system, a component library or a platform with its own rules; choosing a visual direction; a redesign; or reviewing how something looks - even for a small styling change and even when nobody says "design". Also for "make it look better", "less generic", "more polished", "why does this look AI-made", "review this UI". Commands - direct (set a new visual direction), review (critique existing UI), check (run the rendered checks). Logos, splash screens and multi-variant exploration rounds have their own skills (logo-studio, splash-studio, mood-board-creator); they follow this skill's judgement inside their own process.
---

# UI Craft

Left alone, a model designs the average of everything it has seen: the same layout, palette and type for every
product, competent and interchangeable. Telling it to avoid that look only moves it to the next most common one.
What works is different. Decide the design before writing code. Take the decisions from this product's own
subject, people and material, and give every open choice a value, because the default returns wherever a choice
is left open. Then render the result, measure what a script can measure, and look at the rest with fresh eyes.
Hold it to two bars at once: it must belong to this product, and it must look finished and inviting. People
judge a page within a moment and mark down the unfamiliar; a specific but bare page loses to a generic polished
one. So the structure stays the one people expect for this kind of screen, and the character goes into the rest.

`ui-craft` picks its own path; `ui-craft direct`, `ui-craft review [target]` and `ui-craft check <url>` force one.

## Whose decision wins

1. **The person's own words.** The brief, pinned choices (brand, fonts, colours, references) and corrections.
   Follow them exactly, including when they ask for a look that [tells.md](references/tells.md) lists. A
   reference they supply (a screenshot, a site, a mockup) is part of their words. Redirecting a clear brief
   toward your own taste is a failure.
2. **The platform and the project's existing design.** A host's rules bind first (a native app, Shopify admin,
   a ChatGPT app and the like): [platforms.md](references/platforms.md). Then the project's own design, read
   from the richest source it has: a design-system server or skill, the Figma file through its server,
   `DESIGN.md`, tokens, the component library, two shipped screens. Inside an existing system the job is to fit
   it and raise its craft, not to restyle it.
3. **This skill**, for every decision the first two leave open.

## Size the work first

| The task | What to do |
| --- | --- |
| A small change inside an existing design (restyle a control, add a field, fix spacing, make one thing stand out) | Use the system's tokens and components. Meet the [floor](references/floor.md) for what you touch. To change emphasis (a plan, a button or a row made more or less prominent), read ([layout.md](references/layout.md), Hierarchy) first. Render it, look once, fix once. Change nothing outside the request; name what you noticed (a library default, a missing `DESIGN.md`) in the report. |
| A new screen, component or flow inside an existing design | Run the loop below with the system's vocabulary. Read [floor.md](references/floor.md), the file for its kind ([working.md](references/working.md) or [expressive.md](references/expressive.md)), [forms.md](references/forms.md) when it has a form, and [systems.md](references/systems.md) when there is a component kit or a design system. |
| A new visual direction: a product or page with no design yet, a redesign, "make it distinctive", "less generic" | Read [direction.md](references/direction.md), then [contract.md](references/contract.md), and follow them before any code: the full path for an identity or a mid or high page, the light path for one working screen. Then build with the files the row above names. Products should not all look like Claude or Perplexity: people are tired of that look, and an AI company's product is a visual reference only for an AI feature. This is `direct`. |
| A screen inside a host or a native platform | Read [platforms.md](references/platforms.md) first. Its budget comes before any direction. |
| An email | Read [email.md](references/email.md). A browser preview is not a test. |
| A review: "how does this look", an audit, a critique | Read [review.md](references/review.md). Report findings; change nothing unless asked. This is `review`. |

To find out whether a design exists, run `scan.mjs` on the project or look yourself: `DESIGN.md`, theme or token
files, the Tailwind or CSS config, global styles, the component folder, and two shipped screens. An untouched
library default is not a design: any shadcn style or preset, a stock Tailwind palette or neutral, a changed primary
colour on otherwise stock components. If that is what exists and the surface is one people will judge by its look,
say so and offer a direction. Do not restyle silently or treat the default as a decision someone made.

A direction chosen in a moodboard round is an existing design. Its record is the round's `extraction.md` (tokens,
components, signature rules, the owner's constraints). Build from it, carry it into `DESIGN.md`, skip `direct`.

**Inside another design skill's round** (a mood-board-creator, logo-studio or splash-studio builder or critic):
the round's brief and your direction card are the person's words. Keep the assigned direction; do not deal or
propose new ones. That skill sets the scope, the checks and where files go, and wins wherever it differs. Use
this skill for judgement only: the topic files below, and rendering and looking before you report. The settings
in the next section do not apply there: a round's app screens show the direction at full depth, and that skill's
bar decides what is finished.

## How loud this screen is

Every screen has a skeleton and a character. The skeleton is what goes where and how the controls behave. It comes
from the job: lay the screen out the way the best products in its category and on its platform do for this task.
The character is colour, type, imagery, the signature, words and close detail. It comes from this product's own
source. Spend nothing new on the skeleton; replace every default in the character. Set how much of it shows by the
screen, not the product: a developer tool's landing page is high; a bakery's order screen is low.

| Setting | Screens | What shows |
| --- | --- | --- |
| Low | Apps, admin, dashboards, forms, settings, tools, docs | Opens on the working surface itself, never on a hero. Familiar controls, calm density, exact alignment. Character in type, colour roles, spacing, wording and small details, with the signature at its quietest. |
| Mid | Onboarding, empty states, success moments, emails, pricing, checkout, sign-up | The category's standard layout, fully finished. The signature once, in a supporting role. |
| High | Landing and campaign pages, launches, invitations, portfolios | The category's proven first screen (a literal headline, the main action in the first phone screen, the facts a visitor needs), with the signature as its one memorable thing and one authored moment of motion. Everything around it quiet. |

A project's `DESIGN.md` records its own three settings ([contract.md](references/contract.md), The project's
range). The more often a person meets a control, the more standard it stays.

## The loop

1. **Know the job.** Write one sentence each: who is here, in what moment, to do or decide what. Name the single
   primary action. List the real content and every state the screen can be in (empty, loading, error, one item,
   hundreds, very long text). With a person present, ask once for material that is missing and matters; unattended,
   decide and list your assumptions in the report. Never invent a fact, a section or a feature; what a missing fact
   gets, and when demo data is allowed, is one rule: ([floor.md](references/floor.md), Truth). A form with nothing
   behind it must not promise a reply or a delivery nobody has set up.
2. **Plan in writing before code.** A few lines: the setting; what the eye should hit first, second and third; a
   layout sketch (ASCII is fine); which tokens and components carry it. For a new direction this is the
   contract in [contract.md](references/contract.md).
3. **Check the plan against your default.** Write down what you would have produced for any similar request, and the
   defaults [tells.md](references/tells.md) lists for the model you are. Wherever the plan equals one of them, and
   the brief and system left the choice open, replace it with a value that comes from this subject, with its reason.
   Leave no slot open: palette, radius, type, section order. Then scan the rest of tells.md.
4. **Build** from tokens, never one-off values. Real content. Every state from step 1. The whole
   [floor](references/floor.md).
5. **Render and look.** Run `check.mjs`. Open the screenshots before reading its findings (your first impression
   is evidence, and the findings will anchor it). Read the inventory for new defaults that took the place of the
   ones you named, and replace those once. Operate the page with `act.mjs` (click, type, tab, scroll, trigger
   each state); run `motion.mjs` when anything moves. Never say it looks right from reading code.
6. **Fix in rounds, then finish.** Each round has one repair target: the highest-priority finding, or several
   findings with one cause. Make a targeted edit, not a rewrite. Render each round into a new `--out` folder
   (`shots/1`, `shots/2`) with `--prev`, and accept the round only if the target is fixed and nothing that passed
   before now fails; otherwise go back to the best round. Stop when nothing above P3 (polish) is left, at the first
   round that does not improve, or after three accepted rounds. A clean screen can pass without edits. Before
   removing a repeated label, badge or hint, check what it communicates when the data, locale or validation state
   changes; keep meaningful status, field constraints and accessible names, and edit translated copy in its existing
   catalog. Judge finish by the setting: at low, hierarchy, alignment, controls and recovery states; at mid and
   high, also an anchor drawn from the subject, depth where it helps, and detail at close range. Then the **default
   test**: for a new direction at mid or high, a fresh agent without this skill builds the same brief once
   ([contract.md](references/contract.md), The control build); otherwise picture that build. If it looks more
   finished or more inviting than yours, yours is not done: bring yours to that finish from your own source.
7. **Get a second pair of eyes** on a new direction or any large piece: a fresh reviewer who did not build it,
   briefed as in [review.md](references/review.md); you are a lenient judge of your own work. With no reviewer,
   do the solo second look there. Fix what it finds as rounds, and end on a full `check.mjs` run of the final files.
8. **Record.** Keep the project's `DESIGN.md` true to what was built (template in
   [templates/DESIGN.md](templates/DESIGN.md)). When the person corrects a visual choice, write it there as a rule
   with its reason, at the level of the class of thing, so the same correction is never needed twice. A new
   direction writes the file; otherwise do not create a missing one unasked: say so in the report.

## Always true

- **A tell is a reason to look closer, not a ban.** [tells.md](references/tells.md) lists what generated design
  converges on right now. Each is fine when the brief, the system or the subject earns it and you can say why in
  one sentence. A default is replaced because it belongs to no product in particular, not because anyone has
  measured a penalty for it. Escaping the list with a bare, timid page is the same failure in other clothes.
- **The floor is not a style choice.** Contrast, focus, target size, states, no overflow, labelled inputs. A
  beautiful page that fails these is broken. Asking for accessibility does not produce it; checking the render
  does. Models find overflow and overlap near chance; the scripts measure them, layout shift and missing letters.
- **Specific beats tasteful.** The test for any choice: could an unrelated product use this unchanged? If yes, it
  is a default, not a decision.
- **The client's feeling words are the test.** "Calm", "unhurried", "late at night": turn each into temperature,
  weight and density before choosing colour and type ("late at night" is warm and dim, not cool navy; "trust on
  sight" is quiet, not a heavy display face). Then read the first screen and ask whether it feels like that. A
  clever device that does not produce that feeling goes, however original.
- **Specific is not plain.** The cure for a default is a different source, never less finish. Replace a stock
  illustration with a better picture from the subject, not with nothing; replace a reflex gradient with real
  depth, not with a flat field. Flat colour, a heavy sans and hairline rules on every page is a house style too.
- **A reference, not adjectives.** "Modern, clean, premium" describes the average. "The departures board at a
  small regional airport" describes one thing. Direct yourself, and brief other agents, with the second kind.
- **One signature, at the right volume everywhere.** The hero of a high page, a layout device or a frame at mid,
  a quiet detail at low, still there in the empty state and the 404. More than one and they cancel out.
- **Words are design material.** Plain, specific, written from the user's side of the screen. In the language the
  product speaks, with that language's typography (quotes, diacritics, long words), checked in the real font.

## The scripts

```bash
node <this skill>/scripts/check.mjs <url-or-file> [more] [--out DIR] [--prev DIR] [--quick] [--dark-class NAME] [--steps FILE] [--storage FILE]
node <this skill>/scripts/act.mjs <url-or-file> [--width 390] click=#add type=#name::Rūta key=Enter shot=DIR/added.png
node <this skill>/scripts/motion.mjs <url-or-file> [--width 390] [--do "click=#menu"] --out DIR
node <this skill>/scripts/fonts.mjs "Family Name" [--lang lt] [--weights 400,700]
node <this skill>/scripts/scan.mjs <project-dir>
node <this skill>/scripts/email.mjs <file.html>
node <this skill>/scripts/deal.mjs [--kind expressive|working] [--seed WORD --hand N]
```

**check.mjs** renders each page at phone and desktop width, saves `first-<width>.png`, `full-<width>-<n>.png`
strips and a text-masked `mask-<width>.png`, and prints **floor failures** (exit code 1), **tells** (look closer;
never fail the run) and an **inventory** of the fonts, sizes, colours, radii and shadows. It measures layout shift,
checks each font for the page's letters, sweeps the widths from 320 to 1440 for overflow and overlap, and reruns
the page with forced colours, reduced motion and a dark theme the CSS declares; one switched by a class needs
`--dark-class NAME`. `--quick` skips the sweep and the reruns, for a small change. `--prev` lists what changed
since the last round. Your eyes still judge hierarchy, fit to the subject and whether the page is any good.

**act.mjs** operates a page: click, type, press keys, hover, read text, report focus, screenshot after any step, and
`zoom=SELECTOR::file.png` to see an element at 3x. Use it for every state that needs interaction. An open dialog, an
error state or a signed-in screen is checked, not left to screenshots: `check.mjs --steps FILE` or `--storage FILE`
([floor.md](references/floor.md), Running the checks). States reachable by URL (`page.html?empty`) go straight to
check.mjs. **motion.mjs** captures the page load and one interaction as a sheet of frames and lists what animates,
for how long, and what still moves under reduced motion. Judge motion from the frames, never from the code.

**fonts.mjs** checks a face before you build with it: how common it is, and whether every weight and italic has the
language's letters. **scan.mjs** reports a project's design context and whether its look is an untouched library
default. **email.mjs** checks an email's HTML for what mail clients and screen readers need. **deal.mjs** deals
random starting constraints; directions split by lens are the default, so use it only when asked for it. The browser scripts need Node 22+ and
`chrome-headless-shell` (they say how to install it; `CHROME_PATH` overrides) and close the browser they start.

## What to report

Two or three lines on what was decided and why. The evidence: screenshot paths and the check result. Assumptions made
where the brief was silent. Any tell you kept, with its reason. Every stand-in, generated picture, labelled slot and
skipped control build, named as one. What you noticed outside the request and left alone. What is still wrong or
unverified, including untested mail clients and devices. Draft or unrendered work is never reported as finished.

## Reference files

Read what the task needs: `direction.md` and `contract.md` whole, the others by section, Defaults first.

| File | Read it when |
| --- | --- |
| [references/direction.md](references/direction.md) | Setting a new visual direction, or the existing one is a library default |
| [references/contract.md](references/contract.md) | Writing the direction down as a system; placing a screen in a project's range; the control build |
| [references/expressive.md](references/expressive.md) | Building a mid or high page: landing, campaign, pricing, onboarding, invitation |
| [references/working.md](references/working.md) | Building a low screen: app, dashboard, table, tool, settings, an AI feature |
| [references/forms.md](references/forms.md) | Building any form, checkout or sign-in |
| [references/floor.md](references/floor.md) | Building anything; the numbers every surface must meet |
| [layout.md](references/layout.md), [type.md](references/type.md), [colour.md](references/colour.md), [motion.md](references/motion.md), [imagery.md](references/imagery.md) | Deciding that topic, or polishing it |
| [references/language.md](references/language.md) | Writing interface words; any language other than English |
| [references/systems.md](references/systems.md) | The project has a design system, a component kit or tokens; writing `DESIGN.md` |
| [references/platforms.md](references/platforms.md) | The screen lives in a native app or inside a host product |
| [references/email.md](references/email.md) | Building an email |
| [references/tells.md](references/tells.md) | Checking a plan or a render for generated-design defaults (dated; review it with each model generation) |
| [references/review.md](references/review.md) | Critiquing UI, briefing an independent reviewer, choosing between versions; the P0 to P3 priorities of findings |
| [references/lessons.md](references/lessons.md) | Before a new direction; add to it when a project teaches something |
| [evidence/README.md](references/evidence/README.md), [research/README.md](references/research/README.md) | A rule needs its source, two rules conflict, or the skill is being revised |

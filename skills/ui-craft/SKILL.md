---
name: ui-craft
description: Design judgement for any visual work an agent does, so the result looks made for this product by a strong studio, specific and finished, instead of generic AI output. Use whenever a task changes what a person sees - building or changing pages, screens, components, layouts, styling, landing pages, app screens, dashboards, forms, emails, mockups or HTML artifacts; working inside a design system, a component library or a platform with its own rules; choosing a visual direction; a redesign; or reviewing how something looks - even for a small styling change and even when nobody says "design". Also for "make it look better", "less generic", "more polished", "why does this look AI-made", "review this UI". Commands - direct (set a new visual direction), review (critique existing UI), check (run the rendered checks). Logos, splash screens and multi-variant exploration rounds have their own skills (logo-studio, splash-studio, mood-board-creator); they follow this skill's judgement inside their own process.
---
# UI Craft

Left alone, a model designs the average of everything it has seen, and on visual work it keeps things simple unless
asked for more. A list of things to avoid only moves it to the next most common look, or to a bare page that is
correct and cheap. The designs an owner kept, in the rounds behind this skill, were built another way. One real
thing carries the first screen: a place, a lit object, a person at work, a number that changes, the product working.
Colour and light come from it, the product's own data sits inside it, and the controls around it stay familiar and
plain. So choose that carrier before any style, make it well, build a familiar interface around it, and raise the
render against pictures of good work. Then repair, then finish. On a screen people judge by its look, go well past a
correct first version: rich means deep and finished, never busy, and a correct, pale screen is not done. A small
change inside an existing design gets none of this: it fits the system and stops.

`ui-craft` picks its own path; `ui-craft direct`, `ui-craft review [target]` and `ui-craft check <url>` force one.

## Whose decision wins

1. **The person's own words.** The brief, pinned choices (brand, fonts, colours, references) and corrections. Follow
   them exactly, including when they ask for a look that tells.md lists. A reference they supply (a screenshot, a
   site, a mockup) is part of their words. Redirecting a clear brief toward your own taste is a failure.
2. **The platform and the project's existing design.** A host's rules bind first (a native app, Shopify admin, a
   ChatGPT app): platforms.md. Then the project's own design, read from the richest source it has: a design-system
   server or skill, the Figma file, `DESIGN.md`, tokens, the component library, two shipped screens. Inside an
   existing system the job is to fit it and raise its craft, not to restyle it.
3. **This skill**, for every decision the first two leave open.

## Size the work first

| The task | What to do |
| --- | --- |
| A small change inside an existing design (move or restyle a control, add a field, a filter, a column or an action, fix spacing, make one thing stand out) | Use the system's tokens and components. Meet the floor (floor.md) for what you touch. To make something more or less prominent, read (layout.md, Hierarchy) first; for a table, filter or search, that part of working.md. Render it, look once, fix once. No carrier, no new picture, no raise passes. Change nothing outside the request; name what you noticed (a library default, a missing `DESIGN.md`) in the report. |
| A new screen, component or flow inside an existing design | Run the loop below with the system's vocabulary. Its direction has decided the carrier and the look; where that leaves a home screen bare, offer a picture in the report and do not add one unasked. Read floor.md, working.md or expressive.md for its kind, forms.md for a form, systems.md for a component kit or design system. |
| A new visual direction: a product or page with no design yet, a redesign, "make it distinctive", "less generic" | Read direction.md, then contract.md, and follow them before any code: the full path for an identity or a mid or high page, the light path for one working screen. Then run the loop with the files the row above names. This is `direct`. |
| A screen inside a host or a native platform | Read platforms.md first. Its budget comes before any direction and before the picture budget below. |
| An email | Read email.md. A browser preview is not a test. |
| A review: "how does this look", an audit, a critique | Read review.md. Report findings; change nothing unless asked. This is `review`. |

To find out whether a design exists, run `scan.mjs` or look yourself: `DESIGN.md`, token files, the CSS config, the
component folder, two shipped screens. An untouched library default is not a design (systems.md, Is it a library
default?): where people will judge the surface by its look, say so and offer a direction. Do not restyle silently. A
direction chosen in a moodboard round is an existing design, recorded in the round's `extraction.md`: build from it,
carry it into `DESIGN.md`, skip `direct`.

**Inside another design skill's round** (mood-board-creator, logo-studio, splash-studio): the round's brief and your
direction card are the person's words. Keep the assigned direction. That skill says what you read and where files
go, and wins wherever it differs. The budget below does not quieten a round: its app screens show the direction at
full depth.

## How loud this screen is

Every screen has controls and a subject. Controls (navigation, inputs, repeated actions) are laid out the way the
best products in the category do and stay standard and quiet: people mark down the unfamiliar within a moment. The
subject is what the person came for. The richness goes there, and how much picture it gets depends on the screen's
job, not the product. Name the job and take its budget; the shares are starting values.

| Setting | The screen's job | Picture or colour field | Character lives in |
| --- | --- | --- | --- |
| Low | Compare and manage: table, list, inbox, dashboard, admin, settings, a form | None as a banner. Small, per row, only where it is data | Surface steps, alignment, status marks, one data mark that is this product's own |
| Low | Read or learn: article, lesson, docs | None behind text. Figures that explain, up to the column width plus 20% | The figures, the type, one highlight |
| Low | Do one thing: focus, question, player, editor | The work itself, up to 65% of the screen; navigation leaves | The object and a ground that suits it |
| Low | Glance and start: home, today, the detail of one thing | 30 to 45% of the first screen, from the top edge, showing content or state | The carrier, staged and lit |
| Mid | Transact: pricing, checkout, sign-up, an email | The category's standard layout, fully finished; a picture where the category has one | Type, colour roles, wording, and the signature once, in a supporting role |
| Mid | Arrive, wait, start empty, finish: onboarding, empty state, long wait, result | Up to the whole screen | The carrier at full strength |
| High | Persuade: landing or campaign page, launch, invitation, portfolio | The carrier leads the category's proven first screen, with a literal headline and the main action in the first phone screen. One authored moment of motion; quieter screens after it | The carrier and its world |

A table with no picture is right; a home screen with none is unfinished. A tool still opens on the working surface,
never on a marketing hero. Every picture on a low or mid screen passes the tests in (working.md, The picture budget). A project's
`DESIGN.md` records its own settings (contract.md, The project's range).

## The loop

1. **Know the job.** One sentence each: who is here, in what moment, to do or decide what. Name the single primary
   action. List the real content as blocks in priority order, one marked big and the rest smaller or behind a press,
   and every state (empty, loading, error, one item, hundreds, very long text). With a person present, ask once for
   material that is missing and matters; unattended, decide and report your assumptions. Never invent a fact, a
   section or a feature: (floor.md, Truth) says what a missing fact gets. A form with nothing behind it promises no
   reply or delivery.
2. **Choose the carrier, then the look.** What is the best real thing this product can put on this screen? An
   object, a place, a person at work, a number that changes, the working screen, a character, a dataset, somebody's
   work. On a compare-and-manage screen it is the data. Then the kind of look that suits it (range.md) and where the
   light comes from. Write the plan in a few lines: carrier, look, what the eye hits first, second and third, a
   layout sketch (ASCII is fine), the tokens. Give every open choice a value (palette, radius, type, section order):
   the default returns wherever one is left open. For a new direction this is the contract (contract.md).
3. **Make the picture first** when the budget gives the screen one (glance, arrival and high screens) and the design
   is new or already has one. Alone, at full size: render it, look, name its weakest part, improve it, at least five times, until it could be a cover
   image (visual.md and the one recipe it names). Take ground, surfaces, ink and shadow colour from it. If it still
   fails, change how it is made; never shrink it or hide it behind text. What a made picture may stand for:
   (imagery.md, What a generated image may stand for).
4. **Build the screen around it** from tokens, never one-off values: familiar controls, real content, every state
   from step 1, the whole floor (floor.md).
5. **Render and look.** `check.mjs` renders. Open the screenshots before reading its findings, at full size and as a
   thumbnail, beside pictures of the level meant where you have them: the person's references, the best products in
   the category. Operate the page and each state with `act.mjs`; run `motion.mjs` when anything moves. Never say it
   looks right from reading code.
6. **Raise**, on a new direction and on any screen whose budget gives it a picture. Name the weakest row of bar.md
   and rework that one thing properly, not as a tweak. Up to three passes, each rendered into a new `--out` folder
   (`shots/1`, `shots/2`). Keep every version and go on from the best, which may be an earlier one. A table, form or
   settings screen inside an existing design goes straight to repair.
7. **Repair.** Only now read the findings and the inventory, and scan tells.md once for defaults that slipped in.
   One target a round: the highest-priority finding, or several with one cause. Make a targeted edit, render with
   `--prev`, and accept the round only if the target is fixed and nothing that passed now fails; otherwise go back
   to the best round. A fix never flattens the design: keep the picture, the light and the depth, and move the
   words, change the scrim or redraw the part. Remove nothing that carries status, a field constraint or an
   accessible name (tells.md, When the list misleads). Stop when nothing above P3 (polish) is left, at the first
   round that does not improve, or after three accepted rounds. A clean screen passes without edits.
8. **Finish.** Detail at close range, the same care on a phone as on a desktop. Then the **default test**: for a new
   direction at mid or high, a fresh agent without this skill builds the same brief once (contract.md, The control
   build); otherwise picture that build. If it looks more finished or inviting than yours, yours is not done. A new
   direction or large piece gets a fresh reviewer who did not build it (review.md), or the solo second look there.
   End on a full `check.mjs` run of the final files.
9. **Record.** Keep the project's `DESIGN.md` true to what was built ([templates/DESIGN.md](templates/DESIGN.md)).
   Write each correction from the person there as a rule with its reason, for the class of thing, so it is never
   needed twice. A new direction writes the file; otherwise do not create a missing one unasked: report it.

**When you brief another agent to build**, ask for more in the brief itself, in plain words: "Make this look
outstanding. Go well past a correct first version." Say what rich means here: the picture, the light, the depth.
Add one line of its own to each brief, because one fixed superlative pulls every design toward one look. Add pictures of the
level meant, the one recipe it needs, and at most eight traps, each with what to do instead.

## Always true

- **Specific is not plain.** Could an unrelated product use this choice unchanged? Then it is a default. Its cure is
  a better source, never less finish: replace a stock illustration with a better picture from the subject, not with
  nothing; a reflex gradient with real light, not with a flat field. A screen that passes every check and looks thin
  is below the bar.
- **The interface stays an interface.** Familiar controls, readable data, exact alignment. No costume, no page
  pretending to be an object, no trend skin (glass, bento, clay, brutalism) as the idea. An AI company's product is
  a visual reference only for an AI feature.
- **One carrier, one world.** Ground, surfaces, ink and shadows take their colour from the carrier, and one light
  falls the same way on picture, panels and icons. In an app the product's data and state sit inside the picture: if
  the data changes and the picture does not, it is decoration. On a page that sells, the real subject is enough. Screens without the picture keep its trace (the signature),
  the empty state and the 404 included. Two carriers cancel out.
- **Depth is an option, not a rule.** Flat works when something else is rich: a drawing, the type, a picture. Flat
  with nothing rich is what looks cheap. An effect is optional too (techniques.md).
- **No house style.** Much of the evidence behind this skill is lakes, mountains, skies and phones on a stage. Take
  the method and find this product's own subject: food, tools, people, paper, sound, a city, a machine, cloth, a
  game. An abstract 3D ornament that could sit on any site is a weak carrier: use one only when the person asks for
  it or nothing real can be shown.
- **The client's feeling words are the test.** Turn each into temperature, weight and density before choosing colour
  and type ("late at night" is warm and dim, not cool navy). A clever device that does not make the first screen
  feel like those words goes, however original.
- **Pictures set the level; adjectives do not.** "Modern, clean, premium" describes the average. Direct yourself,
  and brief others, with one named thing and pictures of the level meant. Take their finish, never their layout.
- **The floor is not a style choice.** Truth, licences, contrast, focus, target size, states, no overflow, labelled
  inputs, reduced motion. A beautiful page that fails these is broken. Asking for accessibility does not produce it;
  checking the render does.
- **A tell is a reason to look closer, not a ban.** tells.md is a check after the first render, never the brief. A
  tell is fine when the brief, the system or the subject earns it and you can say why.
- **Words are design material.** Few, plain, specific, from the user's side of the screen, in the product's language
  and that language's typography.

## The scripts

```bash
node <this skill>/scripts/check.mjs <url-or-file> [more] [--out DIR] [--prev DIR] [--quick] [--steps FILE] [--storage FILE]
node <this skill>/scripts/act.mjs <url-or-file> [--width 390] click=#add type=#name::Rūta key=Enter shot=DIR/added.png
node <this skill>/scripts/motion.mjs <url-or-file> [--width 390] [--do "click=#menu"] --out DIR
node <this skill>/scripts/fonts.mjs "Family Name" [--lang lt] [--weights 400,700]
```

**check.mjs** renders each page at phone and desktop width, saves the first screen, full-page strips and a
text-masked copy, and prints **floor failures** (exit code 1), **tells** (never fail the run) and an **inventory**
of fonts, sizes, colours, radii and shadows. It sweeps 320 to 1440 for overflow and overlap and reruns with forced
colours, reduced motion and a dark theme (`--dark-class NAME` when a class switches it). `--quick` skips the sweep
and reruns, for a small change; `--prev` lists what changed.

**act.mjs** clicks, types, presses keys, hovers, reports focus and takes a screenshot after any step;
`zoom=SELECTOR::file.png` shows an element at 3x. A dialog, an error state or a signed-in screen is checked with
`check.mjs --steps FILE` or `--storage FILE` (floor.md, Running the checks). **motion.mjs** captures the load and
one interaction as frames. Judge motion from them, never from the code.

**fonts.mjs** checks a face before you build with it, **scan.mjs `<project-dir>`** a project's design context,
**email.mjs `<file.html>`** an email's HTML. **deal.mjs** deals starting constraints, only when asked.
**scripts/studio/** makes and measures pictures: rendered stills and films, licensed photographs, a palette from a
picture, text contrast over one. Its commands are listed in `scripts/studio/README.md`. The browser scripts need Node
22+ and `chrome-headless-shell`, and say how to install it.

## What to report

Two or three lines on what was decided and why. The evidence: screenshot paths and the check result. After raise
passes: the versions kept, the one returned and the weakest row left. Assumptions made where the brief was silent.
Any tell you kept, with its reason. Every stand-in, made picture, labelled slot and skipped control build, named as
one. What you noticed outside the request and left alone. What is still wrong or unverified, including untested mail
clients and devices. Draft or unrendered work is never reported as finished.

## Reference files

All in `references/`. Read what the task needs: `direction.md` and `contract.md` whole, the others by section,
Defaults first.

| File | Read it when |
| --- | --- |
| [bar.md](references/bar.md) | Before the first render of a new screen or direction, at each raise pass, in a review |
| [direction.md](references/direction.md), [contract.md](references/contract.md) | Setting a new direction, or the existing one is a library default; a project's range; the control build |
| [range.md](references/range.md) | Choosing the kind of look; combining two; what a plain list looks like in each |
| [visual.md](references/visual.md) | The budget gives the screen a main picture: choosing it, making it, joining it to the interface |
| [light.md](references/light.md) | Deciding or raising light, depth, surfaces, shadows, glass, grain or a dark ground |
| [techniques.md](references/techniques.md) | Considering an effect, a transition between views or a moving picture; when to use none |
| `references/recipes/<name>.md` | Only the one recipe that visual.md, techniques.md or your card names |
| [expressive.md](references/expressive.md) | Building a mid or high page: landing, campaign, pricing, onboarding, invitation |
| [working.md](references/working.md) | Building a low screen: app, dashboard, table, tool, settings, an AI feature; the tests a picture must pass |
| [forms.md](references/forms.md), [email.md](references/email.md), [platforms.md](references/platforms.md) | A form, checkout or sign-in; an email; a screen in a native app or a host product |
| [floor.md](references/floor.md) | Building anything; the numbers every surface must meet |
| [layout.md](references/layout.md), [type.md](references/type.md), [colour.md](references/colour.md), [motion.md](references/motion.md), [imagery.md](references/imagery.md) | Deciding that topic, or polishing it |
| [language.md](references/language.md) | Writing interface words; any language other than English |
| [systems.md](references/systems.md) | The project has a design system, a component kit or tokens; writing `DESIGN.md` |
| [tells.md](references/tells.md) | Checking a render for generated-design defaults (dated) |
| [review.md](references/review.md) | Critiquing UI, briefing a reviewer, choosing between versions; the P0 to P3 priorities |
| [lessons.md](references/lessons.md) | Before a new direction; add to it when a project teaches something |
| [evidence/README.md](references/evidence/README.md), [research/README.md](references/research/README.md) | A rule needs its source, two rules conflict, or the skill is being revised |

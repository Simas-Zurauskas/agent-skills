# Working surfaces: apps, dashboards, tools and docs

Contents: What a working surface is for · The picture budget · Two layers · Novelty by frequency · Density · Tables
and charts · Navigation · Search and filters · States · Subtraction · Papercuts · Products whose subject is AI.

These are low screens ([SKILL.md](../SKILL.md), How loud this screen is). Form design is in [forms.md](forms.md);
the requirements every control must meet are in [floor.md](floor.md); host and native budgets are in
[platforms.md](platforms.md).

## What a working surface is for

- Open on the task: navigation, the main object, the main action. No marketing hero and no marketing copy.
  `[converged]`
- Quiet controls, rich subject. Navigation, inputs and repeated actions stay standard and recede; the richness goes
  into what the person came for, as much as the screen's job allows (The picture budget). `[practice]`
- Use familiar controls the way people already know them. A segmented control for a few modes, a toggle for on and
  off, a menu for a set of options, tabs for views, radio buttons instead of a select for two or three choices.
  `[converged]`
- Where people scan, compare or edit, density is a feature, organised by exact alignment and grouping. The character
  there comes from surface steps, type, colour roles, spacing rhythm, status marks, the quality of the states and
  the wording, not from re-inventing controls. `[converged]`
- Judge such a screen's finish by hierarchy, alignment, controls and recovery states, most of it detail nobody
  points at. A home, focus or arrival screen is held to its picture budget as well. `[practice]`

## The picture budget

The budget by job is the table in ([SKILL.md](../SKILL.md), How loud this screen is). Its shares come from store
images of 48 apps and nine test screens, not from a test with users: on the home screens of six strong consumer apps
a picture or colour field took 21 to 49% of the screen, and the controls below it stayed plain. `[practice]`

Every picture or colour field on a low or mid screen passes all five tests. `[practice]`

1. The main action is visible without scrolling at 390×844.
2. The picture changes with content or state: the route, the tide, today's weather, how far the person has come. If
   the data changes and the picture does not, it is decoration, and belongs on a rare screen or nowhere.
3. Text over it measures 4.5:1 against the brightest pixels behind it. Measure with `studio/contrast.mjs`;
   `check.mjs` can misreport text that lies over a picture in a sibling element.
4. Hide the picture and the task still works.
5. The tenth visit is as fast as the first. A still picture can be met daily; a long animation cannot.

| | Deserves a place when | Harms when |
| --- | --- | --- |
| Hero | One next thing matters most (the next lesson, flight or session) and the screen is a glance | People come to scan, compare or edit many items |
| Picture | It is the subject, the person's own material, or shows state | It is stock mood, changes nothing, or text must sit on its busy part |
| Atmosphere (light, gradient, fog) | Focus, waiting, a result, an empty state, sleep, audio | Behind body text, forms or tables; as a loop beside reading |
| Strong colour field | It means something: weather, a team, a category, a correct answer | It is only the brand colour behind everything |

- **Dense tools take their richness from the object, not the chrome.** Video and image editors are near-black frames
  around one saturated picture; an issue tracker may have no picture at all, only close surface steps and coloured
  status marks. `[practice]`
- **One scene with states, not many pictures.** One place, object or drawing shown in several lights (home, empty,
  waiting, finished) gives coherence for free, because geometry, light direction and palette are shared.
  `[practice]` (one test build)
- **In a lesson the picture must teach.** Make the taught object beautiful and put nothing unrelated beside it. A
  review of 58 studies found that interesting but irrelevant details lowered learners' scores; in a meta-analysis of
  33 samples, pleasant colour and faces on the learning objects themselves helped (both read as summaries only).
  `[measured]`
- **Richness fails when it replaces structure.** In Google's research on its own design system (46 studies), key
  elements were found up to four times faster in expressive layouts, but a playlist turned into scattered album art
  scored worse, and removing text labels hurt. `[measured]`

Making the picture and joining it to the interface: [visual.md](visual.md). Surfaces, edges and shadows for the
plain parts: [light.md](light.md).

## Two layers

Sort every element on the screen into one of two layers, then design each by its own rule.

| Layer | What is in it | Rule |
| --- | --- | --- |
| Control | Bars, tabs, toolbars, navigation | Standard components. No custom backgrounds or borders, no logo. Brand colour only on the primary action and the selected state |
| Content | What the person works on | Brand colour, type voice, the picture its budget allows and the signature ([contract.md](contract.md), The signature) |

Then check that the hierarchy holds with grouping and layout alone, without decoration. This is Apple's guidance for
iOS: "the content layer is the best opportunity to express your brand identity" (WWDC25 and WWDC26 talks).
`[vendor]` Design-led products that refreshed in 2026 made their chrome quieter. `[converged]` The scope is product
UI, not marketing pages. On Apple platforms, the full budget: ([platforms.md](platforms.md), Apple).

## Novelty by frequency

- Rank the screen's surfaces by how often a person meets them: many times a day, daily, weekly, once.
- Put the one novel element on the product's core or on a rare moment, never on a control used many times a day. One
  habit app gives its checkbox 3D, sound and haptics and keeps its other controls, in its maker's words, "fairly
  off-the-shelf". `[practice]`
- Delight goes in rare flows; daily flows get small, fast feedback. On animated controls, "delight turns into
  distraction on the tenth, twentieth, or hundredth time" (NN/g). `[practice]`
- Polish rare flows to the level of the main one. `[converged]`

The cost, in one browser maker's own usage data (2025): its distinctive features were used regularly by 0.4% to
5.52% of daily users, against 40% and 37% for the core features of its familiar successor. `[measured]` Motion
follows the same rule: ([motion.md](motion.md), Purpose and frequency).

## Density

Set density from how the product is used. People who work in it for hours at a time, making complex decisions, get
dense screens that keep more in view; a product used a few minutes a month gets few choices per screen. Without that
context, generation drifts to "whatever is most common in its training data" (NN/g, 2026-07). `[practice]`

## Tables and charts

Use a table, not cards, when people compare items or the set grows: neighbouring values compare without memory load.
`[practice]` Table defaults, from NN/g's guidance on data tables: `[practice]`

- The first column is a human-readable name, not a generated ID.
- Columns in order of importance, related columns side by side.
- Header row and first column frozen when the table is larger than the screen.
- Row hover, light borders or zebra striping, so the eye keeps its place across a row.
- A visible "filtered" state whenever a filter is on.
- Batch actions through a checkbox on each row; row actions not hidden behind hover only.
- Hiding and reordering columns possible without dragging.

Numbers sit right-aligned in tabular numerals, numeric headers aligned like their cells. `[converged]`

Charts:

- Show quantities by position and length (lines, bars) before area and angle (pies, treemaps). Never 3D: it distorts
  both. `[practice]`
- Decide first whether the dashboard is operational (people act on it at once) or analytical (read later, for
  analysis). Both need an at-a-glance view on one screen. `[practice]`
- Bars that are compared share one scale. `[converged]`
- Give a number the space its importance earns, and no large card for one trivial number. `[practice]`

## Navigation

- On desktop, show the primary navigation. In NN/g's 2016 study hidden menus were used in 27% of cases against 48%
  for visible navigation, and on phones in 57% against 86% when some links stayed visible. `[measured]`
- Tab bars navigate; they do not act. Actions on the current view go in a toolbar. Every tab has a label, a single
  word where possible. Never disable or hide a tab; when a section is empty, say why inside it. Avoid the overflow
  "More" tab. `[spec]` (Apple's HIG, as of 2026-12.) Bar sizes per platform: ([platforms.md](platforms.md),
  Android).
- In a long list, a "Load more" button fixes most of what infinite scroll breaks: the footer people cannot reach,
  the false sense of having reached the end, and finding an item again. `[practice]`

## Search and filters

- Autocomplete shows at most about 10 suggestions on desktop and 4 to 8 on phones. Style scope suggestions ("sofas
  in Furniture") differently from plain ones. Highlight the suggested completion, not the characters the person
  typed. No scroll bar inside the list. `[measured]` (Baymard, e-commerce usability testing, 2022.)
- Filters allow several values within one filter type, and applied filters always show in one overview where each
  can be removed (14% and 20% of sites tested fail these). Be careful with a horizontal filter bar when there are
  many filter types: it hides each type's options, so people lose sight of the scope. `[measured]` (Baymard,
  product-list testing, 2024.)

## States

Loading, by the expected wait (NN/g's response-time limits of 0.1, 1 and 10 seconds): `[practice]`

| Expected wait | Show |
| --- | --- |
| Under about 1 s | Only an immediate state change: the pressed state, "Saving…", an optimistic update. No spinner or skeleton; a flash is distracting |
| 1 to 10 s | A skeleton when a whole view loads; a spinner when one module loads |
| 10 s or more, or a batch of known size | Percent done, a sentence on what is happening ("Updating address 3 of 50") and a way to cancel |

Never show a skeleton for a load that is usually instant. How fast a press must respond and how long an indicator
stays once shown: ([floor.md](floor.md), States).

- An empty state does three jobs: it says the status (nothing yet, or nothing matches), teaches what goes here, and
  gives the direct path to the first action. `[practice]`
- Skip onboarding where you can. No feature tour at first launch; give help in context, where the person needs it.
  NN/g's study of deck-of-cards tutorials found no gain in task performance. `[practice]`
- In settings, a toggle takes effect at once and needs no Save. Do not mix instant toggles with a Save button on one
  page; a setting that cannot apply at once is a checkbox or radio button under Save. `[practice]`
- A bottom sheet closes with Back, has a visible close button, is never stacked on another sheet, and holds only a
  short interaction. `[practice]`

## Subtraction

Subtract from the controls, never from the subject. Check every working screen against this list: `[converged]`

- Navigation chrome is quieter than the content.
- Fewer and smaller icons; no coloured tiles behind icons.
- Separators only where space cannot do the grouping ([layout.md](layout.md), Separation).
- Header actions sit in the same place in every view.
- Every line does a job. If it does not, remove it.
- A crowded bar is the cue to move secondary actions into a menu.

Strip until missed: build the first pass with only what the primary task needs, and add a control back when a task
fails without it. Never reorder controls people already know; never put a label behind a tooltip only. `[practice]`
(Figma's 2024 redesign, which reverted changes that broke muscle memory.)

In a list or menu, every item in a group has an icon or none does. `[converged]`

## Papercuts

Run one pass that looks only for these named defects: `[practice]`

- A hover state that snaps off instead of fading out (Linear's value is 150ms).
- A height that jumps when content grows, such as a composer gaining a line.
- Adjacent buttons of different sizes.
- An empty list shown before the data arrives.
- Layout shift on a slow connection.
- Hover styles that stick on touch screens ([layout.md](layout.md), Between the breakpoints).
- An animation that jumps when interrupted halfway.

Motion values and the interrupt test: ([motion.md](motion.md), Mechanics).

Then three passes, each with one question: `[practice]`

- Worst-case data: put long, short, missing, huge, empty, non-Latin and emoji values in every slot. Typical fixes:
  `min-width: 0` on flex and grid children, `Intl.PluralRules` for counts.
- Layout shift: load each page on a slow connection with the cache off, at phone and desktop widths. Reserve space,
  match the fallback font's metrics, use `tabular-nums` for numbers that change, size skeletons to the content. The
  threshold is in ([floor.md](floor.md), Layout).
- The walk: use the main flow end to end as a customer would, including everything around it. How do they find it?
  Does the email it sends use the screen's words? Where does each click land? What happens when they need help?
  Write down every snag. `[vendor]` (Stripe's friction logs.)

A web tool that should feel like a desktop app keeps the default cursor on controls, not a pointer. No view flickers
when it appears or changes, and settings open in their own window or page, not a modal. `[vendor]` (Raycast,
2026-05.)

## Products whose subject is AI

These patterns are for AI features and for products whose subject is AI, and nowhere else. Never take the look of AI
products (calm grey chat chrome, serif answers, cream grounds) as a reference for another product or for the non-AI
parts of this one. What transfers from them is principle: quiet controls, brand in the content, one owned element.
Their palette and type as generated defaults: ([tells.md](tells.md), By model family).

- Tell the person's content from the machine's by ink or typeface, never by decoration, and with this product's own
  type and colours. One meeting-notes app keeps the person's words black and its own additions grey; two AI
  assistants set their answers in a different face from the person's input. `[converged]`
- No sparkle, wand or star icon, and no purple as "the AI colour". Show what the AI does instead. `[practice]`
  Inside a host, never use the host's own AI colour or icon. Shopify's app review rejects its Sidekick icon or
  "magic purple" on a partner's AI feature, and IBM's Carbon allows its AI glow only to mark AI. `[spec]`
- An agent's state shows at a glance: thinking, waiting for input, working or finished. It acknowledges a request at
  once, shows the person who set it working, and when told to stop, stops and stays stopped. `[vendor]` (Linear's
  Agent Interaction Guidelines, 2026-04.) For a long task, show its plan before it runs. `[vendor]` (Anthropic,
  2026-03.)
- No human-like mark for the AI: in its 2025 rebrand, OpenAI made its animated mark for AI deliberately "non-human".
  `[vendor]`

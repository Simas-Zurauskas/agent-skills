# The floor: what every surface must get right

Contents: running the checks, the standard, seeing and reading, keyboard and assistive technology, pointer and
touch, layout, states, forms, motion, system settings, truth.

A failure here is a defect, not a style choice. No direction, brand or deadline waives it. A line marked
[check: id] names the `scripts/check.mjs` finding that measures it; a line with no marker needs eyes, the
keyboard or `act.mjs`.

## Running the checks

Run `check.mjs` on every screen and state the task touches, not only on the page as it first loads. A signed-in
screen, an open dialog or an error state is checked with the flags below, not left to screenshots.

- **A state behind interaction** (an open dialog, a menu, an error state): write the `act.mjs` steps that reach
  it in a file, one per line, and pass `--steps FILE`. The steps run after every load, at each width and in each
  mode, before the checks. A failing step is reported and the run exits 1.
- **A signed-in screen**: sign in once with `act.mjs`, with `state=auth.json` as the last step, then pass
  `--storage auth.json`. The file holds cookies and localStorage in Playwright's `storageState` shape
  (`{cookies: [...], origins: [{origin, localStorage: [...]}]}`). It works on http(s) pages only, not `file://`.
  It holds a live session, so keep it out of the repository.
- With either flag, cookies and storage are cleared before each load.

```bash
node <this skill>/scripts/check.mjs <url> --steps open-dialog.steps
node <this skill>/scripts/act.mjs http://localhost:3000/login --steps signin.steps   # last step: state=auth.json
node <this skill>/scripts/check.mjs http://localhost:3000/account --storage auth.json
```

`check.mjs --help` lists every option.

## The standard

- Build to WCAG 2.2 level AA, though the EU's reference standard is still EN 301 549 v3.2.1, which is WCAG 2.1
  AA. The European Accessibility Act has applied since 2025-06-28 to products placed on the market and to
  consumer services such as e-commerce and banking. EN 301 549 v4.1.1 (published 2026-09-02) brings in 2.2 AA but
  becomes the reference only once the European Commission cites it in the Official Journal; no such citation had
  been found by 2026-12-08. `[spec]`
- WCAG 3 is a draft (latest 2026-09-10) whose contrast algorithm is "yet to be determined". APCA is a reading aid
  for thin or light text and dark themes; WCAG 2 decides pass or fail. `[spec]`
- Check accessibility on the rendered page; do not rely on asking for it. Writing contrast and target numbers into
  the generation prompt lowered compliance in a study of six AI design tools (54 designers, 2026). In a 2025 study
  of ChatGPT and Claude UI code, an accessibility prompt gave a slightly higher overall violation rate (17.32%
  against 15.93%) while doing better on some important criteria. `[measured]`
  95.9% of the top million home pages had detected WCAG 2 failures in February 2026. `[measured]`
- A clean automated run is not a pass. axe-core found 57% of issues by volume in Deque's own 2021 study of over
  2,000 audits. `[vendor]` No rule engine can judge whether alt text means anything, whether a keyboard user can get
  into and out of a component, whether reading and focus order make sense after CSS moves things, or whether ARIA
  behaves as well as exists; operate the page for those. `[practice]`
- Compare each widget's markup with its WAI-ARIA Authoring Practices or form pattern: label, description, error
  relationship, grouping, required state. In a 2026 study of 26,100 outputs (58 form components, five models), an
  output could score well on axe and still omit parts of the expected pattern. `[measured]`

## Seeing and reading

- Text contrast at least 4.5:1; large text (24px and up, or 18.66px bold) at least 3:1. `[spec]` [check: contrast]
- Input borders, focus rings, icons that carry meaning and state indicators at least 3:1 against what is next to
  them. Both rules hold in every theme the page ships. `[spec]`
- For custom colour pairs, aim at 7:1 in small text, in light and dark appearances alike, as Apple's dark-mode
  guidance asks. `[spec]`
- `contrast-color()` does not replace the check; why, and where it fits: ([colour.md](colour.md), Wide gamut and
  runtime colour). `[spec]`
- No text under 12px. [check: small-text] Text from 12 to under 13px only for captions and secondary labels in
  dense working UI, and none in the first viewport of a mid or high page. Google's frontend skill allows no text
  under 13px above the fold, and Anthropic's artifact guidance none below 13px anywhere. `[converged]`
  [check: text-under-13]
- Meaning is never carried by colour alone: add text, an icon or a shape. `[spec]`
- `lang` set on the document [check: lang]; zoom never disabled with `user-scalable=no` or `maximum-scale=1`
  [check: zoom-disabled]; every image has `alt`, empty for decoration [check: img-alt]; text is real text, not a
  picture of text. `[spec]`
- Every font draws every letter the page uses; a letter drawn in a fallback face is a failure.
  [check: glyph-fallback] A face that contains a glyph can still draw it badly, so look at real words with
  diacritics at display size. Body size and line length: ([type.md](type.md), Defaults).

## Keyboard and assistive technology

- Everything works by keyboard, in a sensible order. Native elements first: `button`, `a`, `label`, `select`,
  `dialog`. A `role` is a promise to build that role's keyboard behaviour; in February 2026, home pages using
  ARIA had more detected errors than pages without (59.1 against 42 on average). `[measured]`
- Dialogs move focus in, keep it inside and return it on close. Tabs, menus, comboboxes and other composite
  widgets follow their Authoring Practices pattern; put the pattern's keys and states in the plan before building
  one. `[spec]`
- Icon-only buttons and links have an accessible name [check: no-name]. One `h1` [check: h1]; heading levels do
  not skip [check: heading-order]. Changes that happen without a page load (saved, error, loading done) are
  announced politely. `[spec]`
- Focus ring: `:focus-visible { outline: 2px solid var(--focus); outline-offset: 2px }`, with `--focus` at least
  3:1 against both the control and the page in every theme. A 2px solid perimeter is the simplest way to meet the
  indicator size in WCAG's Focus Appearance (2.4.13, level AAA); a ring inset from the control's edge must be
  thicker, 3px in W3C's example. Never `outline: none` without this replacement. `[spec]` [check: focus-visible]
  67% of sites removed the default outline in 2025. `[measured]`
- Focus is never hidden under a sticky header or footer, a cookie banner or a chat bubble; WCAG 2.4.11 fails a
  focused control that is hidden entirely. `[spec]` Set `scroll-padding-top` and `scroll-padding-bottom` to the
  bars' heights, then tab through to confirm. `[practice]`

## Pointer and touch

- Targets at least 24×24 CSS px, or spaced so that a 24px circle centred on each smaller target meets no other
  target and no other such circle. `[spec]` [check: target-size]
- On touch layouts aim for 44px, about 7 mm on a phone: the smallest size Hoober's field observations of phone
  use (2017) support in the centre of the screen. Corner targets need about 12 mm, roughly 73px of hit area,
  not of visible glyph; the pixel figures are derived at 6.06 CSS px per mm. `[measured]` [check: touch-target]
  The check lists targets under 44px at 390px wide, and separately those in a corner of the first screen that
  are under about 73px both ways.
- Look hardest at the controls auditors report as too small: colour and size swatches, filter chips, quantity
  steppers, row actions in tables, pagination and carousel dots. `[practice]`
- Anything done by dragging (reorder, slider, kanban move, map pan) also works with a single click or tap or a key.
  `[spec]`
- If it looks clickable, it is clickable, and the whole visible control is the target. `[practice]` Hover styles:
  ([layout.md](layout.md), Between the breakpoints).

## Layout

- No horizontal scroll and no clipped or overlapping text or controls at any width from 320 to 1440px. `[spec]`
  [check: overflow-x, clipped-text, text-overlap, control-overlap] The width sweep runs these between the design
  widths and reports the range where each appears. They are measured in the page because screenshot models
  found them near randomly: ten models scored a task-average F1 of 20.36% on text overflow and 31.21% on
  container overlap on 4,759 annotated Chinese-language pages. `[measured]`
- No scroll containers nobody intended. [check: scroll-x-inner, double-scroll] Headless screenshots hide scroll
  bars; when checking by eye, set the OS to always show them.
- Text survives 200% zoom and user spacing overrides (line height 1.5, letter spacing 0.12em). `[spec]`
- Layout shift in the first three seconds stays at 0.1 or under, web.dev's "good" line. web.dev defines it at the
  75th percentile of real loads, so one local load understates: the check warns over 0.1 and fails over 0.25,
  the "poor" line. `[vendor]` [check: layout-shift]
- Images load and carry dimensions, so nothing jumps. [check: img-broken, img-dimensions]
- The layout holds with short, average and very long content, with zero, one and hundreds of items, with a
  missing image, and after the long-label pass ([language.md](language.md), The long-label pass). `[practice]`
- On a mid or high page with a main action, that action is visible in the first phone screen (390×844) without
  scrolling, outside the header menu. `[practice]` [check: action-below-fold] Why and how:
  ([expressive.md](expressive.md), The first screen).

## States

- Design the states each thing can actually reach, no more. Every control: rest, hover, focus and pressed, with
  the last three more prominent than rest; disabled and loading only where they can happen (a submit button, yes;
  a navigation link, no). `[practice]`
- Every view of data that can vary has empty, loading, error, sparse and dense states, and none is a dead end.
  How to design them: ([working.md](working.md), States). `[practice]`
- A press shows a state change within about 400ms. `[practice]` Which indicator for which wait:
  ([working.md](working.md), States). An indicator, once shown, stays long enough to read (300 to 500ms) so it
  does not flash. `[practice]`
- No console errors or JavaScript exceptions on load. [check: console-error, js-exception]
- Destructive actions and error wording: ([forms.md](forms.md), Actions; Error wording).

## Forms

- Every input has a visible label that stays visible while typing; a placeholder is an example, never the label.
  The one common exception is a search field with a search icon, which may carry its label for assistive
  technology only. `[spec]` [check: input-label, input-visible-label] 53% of desktop and 55% of mobile inputs get
  their accessible name only from a placeholder. `[measured]`
- Correct `type`, `inputmode` and `autocomplete`. `[spec]` [check: input-autocomplete] Input text at least 16px on
  phones, so the page does not zoom on focus. `[practice]` [check: input-zoom]
- Submit stays enabled: let people submit and show what is wrong. Errors sit next to the field, focus moves to
  the first error, and every typed value is kept. `[practice]` Timing and wording: ([forms.md](forms.md), Validation
  timing).
- Sign-in (WCAG 3.3.8): `autocomplete="username"`, `current-password` and `one-time-code`, so password managers
  can fill the fields; paste allowed in every field, split code boxes included; no puzzle or transcription
  CAPTCHA without an alternative. `[spec]`
- Never ask twice for what was given in the same flow; offer "same as billing" or prefill (3.3.7, which exempts
  re-entry needed for security, such as a password). Help that appears on several pages stays in the same place
  on each (3.2.6). `[spec]`

## Motion

- Reduced motion is honoured, and checked by running the page with the preference emulated: nothing translates,
  scales or parallaxes, and nothing stays invisible waiting for an animation. A plain crossfade may stay; WebKit
  notes it is not known to cause problems for motion-sensitive people. `[vendor]` The emulation works in the
  headless browser the scripts use (tested 2026-12-12). `[measured]`
  [check: motion-not-reduced, hidden-when-reduced, parallax-reduced]
- Nothing moves by itself for more than five seconds without a pause control. `[spec]` [check: auto-motion]
- Animate `transform` and `opacity`; never `transition: all`. `[practice]` [check: transition-all]
- Content shows even if an entrance animation never runs. `[practice]` [check: never-visible]
- Interaction to next paint at 200ms or under, checked on a mid-range Android phone, as one design studio's
  motion guidance sets it, citing web.dev's "good" line. `[practice]`

## System settings

- Every boundary survives `forced-colors: active` (Windows contrast themes). Forced colours remove box shadows and
  gradient backgrounds and replace colours with system colours chosen by native semantics, so a `div` with
  `role="button"` does not get button colours. `[spec]` Keep a 1px transparent border or outline on anything
  separated only by shadow or tint (it turns visible), use `currentColor` in SVG icons, use native elements, and
  reserve `forced-color-adjust: none` for swatches and charts whose colour is the data. `[vendor]`
  [check: forced-edge, forced-focus]
- A dark theme, when shipped, passes this whole file on its own. `[spec]` [check: contrast, run in dark mode]

## Truth

- Never invent a fact: no made-up metrics, testimonials, logos, prices, customer counts, names or capabilities,
  and no made-up review counts, star ratings, follower counts, scarcity ("only 3 left") or countdowns. Each traces
  to data the owner supplied. `[practice]` [check: placeholder-facts, a tell] A US business that puts
  testimonials on its own site is disseminating them, not hosting them, and could be liable if they are fake. The
  FTC rule has been in force since 2024-10-21; a knowing violation can bring a civil penalty of up to USD 53,088
  (the figure reported in December 2025). `[spec]`
- A fact you were not given gets one of two treatments, decided by whether the screen works without it.
  `[practice]` This is the one rule for missing facts; other files point here.
  - The screen cannot work without it (the price on a pricing page, the address on a contact page): a visibly
    labelled slot that says what goes there. List it in the report.
  - The screen works without it (a testimonial, a customer count, a rating): leave it out and list it as open.
- Demo data only when the brief asks for a demo, and then labelled as demo on the screen. `[practice]`
- No invented interface: no navigation items, sections or features the content does not have. Diff the
  navigation and section list against the source. Two of five models added navigation the source lacked even with
  a design skill (one run per model), and in one comparison of six setups, 12 of 18 landing-page builds added
  quantity selectors to a page where nothing could be bought (one judge). `[measured]`
- No placeholder text left in. [check: placeholder-text]
- Missing photographs and generated images: ([imagery.md](imagery.md), What a generated image may stand for).
  Email: ([email.md](email.md), Accessibility).

# Motion

Contents: Defaults · Purpose and frequency · Mechanics · Durations and easing · Springs and
overshoot · What the browser does natively · Checking motion · Sound and haptics.

## Defaults

The settings are defined in ([SKILL.md](../SKILL.md), How loud this screen is).

| Setting | Motion |
| --- | --- |
| Low | Feedback to actions only: hover and press states, and transitions that show where something went. No entrance animation, no overshoot, nothing on actions started from the keyboard or repeated many times a day |
| Mid | As low, plus at most one small moment at a milestone, the first run or a completion |
| High | One authored moment is required, at load or on the first scroll, matched to how the subject moves. Everything else as low |

Why a high page must move: one community skill found its pages came out almost still and changed its rule to
require motion. `[practice]` In one arena analysis of Opus 4.8 pages (2026-06), using libraries such as GSAP and
Bootstrap raised win rates by up to 35.9 percentage points. `[measured]` Motion alone does not carry a page either:
in one blind comparison of 12 pages with two model judges, a motion-only skill ranked 11th and 9th, "clean but
bland". `[measured]` The requirement covers high pages only. A brief that asks for stillness, or the person's
reduced-motion setting, overrides the requirement.

## Purpose and frequency

- Before adding anything that moves, write its purpose and how often a person will see it. A purpose is showing
  where something came from, what changed, or that an action registered; "it looks nice" is not one for anything
  seen daily. `[practice]`
- Frequency sets the budget. Hundreds of times a day (shortcuts, typing, list navigation): no animation. Tens of
  times (hover, toggles): minimal or none. Occasionally (dialogs, drawers, toasts): a standard transition. Rarely
  or once (first run, a completion): room for delight. `[practice]`
- Never animate an action started from the keyboard. Kowalski's example: Raycast, opened hundreds of times a
  day, has no animation at all, and that is "the optimal experience". `[practice]`
- Keep using each animation while you build. If you tire of it quickly, cut it. `[practice]`
- Agents add motion by default, each piece defensible alone and slow together. Delete what cannot defend itself,
  and keep what bridges a jarring change: a toast that would otherwise teleport in, a panel that must show where
  it came from. `[practice]`
- Describe how the subject moves in three words ("precise, calm, confident") and build the authored moment to
  them. An invitation can move slower and softer than a dashboard. `[practice]`
- Motion that generators add unprompted is listed in ([tells.md](tells.md), Motion).

## Mechanics

- State-driven UI uses CSS transitions, not keyframe animations. A transition can be retargeted midway; a
  keyframe animation cannot, so elements jump (Sonner's toasts did when several were added quickly). `[practice]`
- Interrupt test: close each thing while it is still opening, toggle it five times in a second, press Escape
  halfway. Every animation must retarget to the new state without a jump. Never disable a button or make the
  person wait to hide a bad transition. `[practice]`
- Hover-out fades rather than snapping. Linear's value is 150ms; a button that darkened instantly on mouse-out
  was one of its named defects. `[vendor]`
- Nothing enters from `scale(0)`, which reads as appearing from nowhere. Start at 0.9 or above with opacity 0
  (Kowalski uses 0.93). `[practice]`
- Tooltips: `scale(0.97)` plus opacity, 125ms ease-out, `transform-origin` at the trigger. Once one tooltip is
  open, the next opens with no delay and no animation. `[practice]`
- A popover grows from its trigger: set `transform-origin`, whose default, the centre, is wrong in most cases. A
  pressed control scales to about 0.97. Exits run a little faster than entrances. `[practice]`
- A group that enters together: give each element a role (lead, support or detail) and its own delay. In product
  UI, stagger 30 to 80ms per element and stay under about 300ms in total. Never block interaction while it runs.
  `[practice]`

## Durations and easing

Starting values from Kowalski's practice `[practice]`:

| Element | Duration |
| --- | --- |
| Press feedback | 100–160ms |
| Tooltips and small popovers | 125–200ms |
| Dropdowns and selects | 150–250ms |
| Dialogs and drawers | 200–500ms |

- Keep interface motion under 300ms unless something large moves; Kowalski finds a 180ms dropdown more responsive
  than a 400ms one. `[practice]`
- Size sets speed, as in Material 3: fast for small components (switches, buttons), default for what covers
  part of the screen (a bottom sheet), slow for full-screen movement. `[spec]`
- Easing: ease-out for things entering or responding, ease-in-out for things moving on screen, never ease-in for
  interface feedback. The built-in curves are weak; use a stronger ease-out such as
  `cubic-bezier(0.23, 1, 0.32, 1)`. `[practice]`
- A drawer that should feel like an iOS sheet: `cubic-bezier(0.32, 0.72, 0, 1)` over 0.5s, the curve Vaul took
  from Ionic to match iOS. `[practice]`
- Name motion tokens by purpose, not speed. The example in Google's DESIGN.md spec (0.5.0, 2026-12-09):
  `state-change` 100ms ease-out, `surface-enter` 250ms `cubic-bezier(0.2, 0, 0, 1)`, `surface-exit` 150ms
  `cubic-bezier(0.3, 0, 1, 1)`. `[spec]` Where the tokens are recorded: ([systems.md](systems.md), Writing
  DESIGN.md).
- Timing rules written for animated product demos, such as "nothing on screen sits still for more than three
  seconds", are for demos, not for a product's own UI. `[practice]`

## Springs and overshoot

- Overshoot belongs only to spatial movement (position, size, rotation, corner radius) in an expressive moment.
  It is never used on colour or opacity, on working surfaces or on frequent interactions. Material 3 draws the
  same line between properties: its spatial tokens overshoot, its effects tokens for colour and opacity do not,
  and its standard scheme, for utilitarian products, has minimal bounce. `[spec]` Keeping overshoot to expressive
  moments is this skill's choice; Material makes its overshooting expressive scheme the default for most
  situations.
- Motion that can be interrupted or follows a gesture uses a spring; motion that cannot may use a curve. `[spec]`
  In the Motion library, a spring set with `visualDuration` carries the velocity of the gesture it interrupts.
  Keep its `bounce` between 0 (no overshoot) and its default of 0.25. `[vendor]`
- Curve stand-ins for springs on the web, from Material's conversion table `[spec]`:

  | Token | Curve | Duration |
  | --- | --- | --- |
  | Standard spatial | `cubic-bezier(0.27, 1.06, 0.18, 1.00)` | 350, 500 or 750ms (fast, default, slow) |
  | Expressive default spatial | `cubic-bezier(0.38, 1.21, 0.22, 1.00)` | 500ms |
  | Default effects | `cubic-bezier(0.34, 0.80, 0.34, 1.00)` | 200ms |

  The standard curve's 1.06 overshoots slightly; on a low screen use the ease-out from Durations and easing.
- On a platform with its own spring tokens, use its tokens: ([platforms.md](platforms.md), Android).

## What the browser does natively

- Page-to-page navigation: `@view-transition { navigation: auto; }` on both pages keeps unchanged elements in
  place and crossfades the rest. `[vendor]` What may stay under reduced motion: ([floor.md](floor.md), Motion).
- State changes within one page: `document.startViewTransition()`, with `view-transition-name` on the elements
  that should travel. Baseline newly available since Firefox 144, released in October 2025. `[spec]`
- Scroll-driven animation: `animation-timeline: view()`, declared after any `animation` shorthand, which resets
  it. Give it a short `animation-range` (for example `0% 50%`) so the element settles and then stays still. Wrap
  it in `@media not (prefers-reduced-motion)` and `@supports (animation-timeline: scroll())`. `[vendor]` Baseline
  newly available since October 2026, when Firefox 159 shipped it. `[spec]`
- Never pin a section for several screens of scrolling. In NN/g's qualitative study (2023), most participants
  were at least mildly disoriented by scroll hijacking, and long takeovers were sometimes read as bugs; a short
  one that revealed supporting information step by step (BBC News) helped. `[measured]`

## Checking motion

- Judge motion from frames. Reading the code back, or one screenshot of the settled page, misses the motion in
  between, where the bugs are: a pill that hops 4px on its way in, one frame where everything has faded out.
  `[practice]` Render before judging at all: in one blind comparison (2026-10), both builds from one skill first
  came out with headlines stuck invisible behind a masked reveal, and the builders' screenshot check caught it.
  `[practice]`
- Run `motion.mjs`. It captures frames from 0.1 to 3.0 seconds after load and eight frames across one interaction
  given with `--do`, and lists each running animation's duration and easing. Look for one-frame jumps and for
  content that re-mounts instead of moving. `[practice]`
- Compare each transition with the animation removed, and keep it only if it shows where something went. Family's
  designer removed fluidity from some flows to show what was lost: the sense of connection. `[practice]`
- The requirements (reduced motion, the five-second rule, interaction to next paint):
  ([floor.md](floor.md), Motion).

## Sound and haptics

- Use them rarely and where earned: at a completion or the end of a session, not on every tap. `[converged]`
- Apple's rules for haptics, followed here for sound too: each cue has one meaning, used consistently; it
  complements visible feedback and is never the only signal; the person can turn it off. `[spec]`

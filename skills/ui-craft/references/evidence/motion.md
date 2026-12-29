# Evidence for motion.md

One row per sourced claim, in the order the claims appear in [../motion.md](../motion.md). "Note and key" names the
research note in `references/research/2026-12/` and the source's key in it. "Saved copy" is a path in the research
archive, which is not in this repository. Rows whose source is a v4 research note are under "Carried from v4" at
the end, not repeated in the sections.
Rows keyed V01 to V07 point to notes in `references/research/2026-12-visual/`.

## Defaults

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Motion by setting: low, feedback only; mid, at most one small moment; high, at most one authored moment (version 5 required one) | practice | A decision reconciling v4's "stillness by default" with the rows below; see "Derived numbers" | The rows below; v4 `craft.md` Motion | 02 TASTE, CMP-ade, DA-o48; 04 D-50; 05 E48 | see rows |
| "ten pages built with the first v2 carried no real pictures at all and almost no motion"; the skill now requires motion ("The old 'one moment and nothing else' budget is gone") | practice | One community skill's own testing, release 2.0.0, 2026-10-13 | taste-skill CHANGELOG, 2026-11-07 (v2.5.1), https://github.com/Leonxlnx/taste-skill | 02 TASTE | `sources/B/taste-skill/CHANGELOG.md` |
| Opus 4.8 "sees significant win rate lifts (up to +35.9 percentage points)" when it uses "libraries like Bootstrap and GSAP" | measured | Design Arena votes, Opus 4.8, single-turn web dev; one model; the libraries named include Bootstrap, which is not a motion library | "Opus 4.8's Hyperfocus on Agents is Making It Worse at Design", 2026-06-12, https://intelligence.ai/blog/opus-4-8s-hyperfocus-on-agents-is-making-it-worse-at-design | 02 DA-o48 | `sources/B/da-opus-4-8s-hyperfocus-on-agents-is-making-it-worse-at-design.md` |
| Emil Kowalski's motion skills used alone ranked 11th (Opus judge) and 9th (Astra judge); "Clean but bland: almost no color or imagery, a very short page, and only faint blur fades for motion" | measured | 12 pages in round one, one run per skill, two model judges, one practitioner's test | "Which Claude Code Design Skill to Use: I Tested 11 Blind, and Half Did Not Beat Using None", 2026-10-22, https://ianodad.medium.com/which-claude-code-design-skill-to-use-i-tested-11-blind-and-half-did-not-beat-using-none-4d9d5c3bf2d7 | 02 CMP-ade | `sources/B/cmp-adera-11-blind.md` |
| Whether a high page moves is decided from what the visitor should feel; none is valid beside a strong picture | practice | Changed in version 6. Six live product pages looked at were mostly still | Eleven pages built, 2026-12-28 | V07 f1 | `../research/2026-12-visual/07-techniques.md` |
| Most kept app screens were still | practice | Kept phone screens; one owner's rounds; one judge; several things changed together | One owner's design rounds, read 2026-12-28 | V01 f12 | `../research/2026-12-visual/01-kept-and-rejected-rounds.md` |
| Picked web pages that moved showed a cause and its result | practice | True of two picked loops. Other picks moved without a story: a device film under moving light and a slowly waving object | One owner's design rounds, read 2026-12-28 | V01 f21, f25 | `../research/2026-12-visual/01-kept-and-rejected-rounds.md` |

## Purpose and frequency

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| "I use Raycast hundreds of times a day ... there's no animation at all. That's the optimal experience"; keyboard-initiated actions: "You should never animate them" | practice | One practitioner's essay | Emil Kowalski, "You Don't Need Animations", undated, https://emilkowal.ski/ui/you-dont-need-animations | 04 D-85; 05 E48 | `sources/D/emil-you-dont-need-animations.md`, `sources/E/emil-you-dont-need-animations.md` |
| The simplest way to judge whether an animation is worth it: keep using it while building; if you tire of it quickly, it is unnecessary | practice | Werner Jainek (Things), one interview, translated from Chinese | "Interview with Things", sspai, 2017-06-26, https://sspai.com/post/39724 | 04 D-61 | `sources/D/things-sspai-interview-2017.md` |
| "Agents add motion by default ... each one is defensible alone while together they make the product feel slow"; motion that bridges a jarring change ("a toast that would otherwise teleport in, a panel that needs to show where it came from") earns its place | practice | One practitioner's agent skill | Emil Kowalski, remove-animations skill, 2026-10-28, https://www.skills.sh/emilkowalski/skills/remove-animations | 05 E48 | `sources/E/emil-remove-animations.md` |
| A motion brief asks for "Three words for how the brand moves, such as 'precise, calm, confident'"; "motion that matches the subject. Speed for a racing driver" | practice | One agency's client brief | Cannyworx, "Scroll animation website examples: 10 award winners and what to take from each", 2026-12-02, https://www.cannyworx.com/blog/scroll-animation-websites | 05 E39 | `sources/E/cannyworx-scroll-winners.md` |
| One slow thing that belongs to the picture: 1.6 to 2.4 s, and 21 to 51 s | practice | Two kept examples, a voice light and falling petals; timings read from code | One owner's design rounds, read 2026-12-28 | V01 f12 | `../research/2026-12-visual/01-kept-and-rejected-rounds.md` |
| Beats on one clock; the finished state is the base style | practice | Two picked loops and one built film; separate timers gave double exposures | One owner's design rounds, read 2026-12-28 | V01 f21; V04 f6, f7; V07 f2 | `../research/2026-12-visual/01-kept-and-rejected-rounds.md` |

## Mechanics

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Keyframes "aren't interruptible": toasts added quickly "jump into their new position"; "CSS transitions ... can be interrupted and retargeted" | practice | One practitioner, building Sonner | Emil Kowalski, "Building a toast component", 2023 to 2025, https://emilkowal.ski/ui/building-a-toast-component | 04 D-85 | `sources/D/emil-building-toast.md` |
| Interrupt every animation halfway; close things while still opening, toggle five times in a second, press Escape halfway; "Never disables a button or makes you wait to hide the problem" | practice | One practitioner's agent skill | Emil Kowalski, /interrupt-ui skill, 2026-12-08, https://aiforui.dev/skills/interrupt-ui | 04 D-86 | `sources/D/emil-aiforui-skill-interrupt-ui.md` |
| A button "darkened instantly when the mouse moved away, rather than fading out over 150 milliseconds as it should have" | vendor | Linear about its own product | "Quality Wednesdays", 2025-08, https://linear.app/now/quality-wednesdays | 04 D-13 | `sources/D/linear-quality-wednesdays.md` |
| Do not animate from `scale(0)`; "animating from a higher initial scale instead (0.9+)"; "I'm using an initial scale of 0.93" | practice | One practitioner's essay | Emil Kowalski, "7 Practical Animation Tips", 2023 to 2025, https://emilkowal.ski/ui/7-practical-animation-tips | 04 D-85 | `sources/D/emil-7-animation-tips.md` |
| Tooltip: `transform 0.125s ease-out, opacity 0.125s ease-out`, `transform-origin: var(--transform-origin)`, start and end at `opacity: 0; transform: scale(0.97)`; after one tooltip is open, others open "with no delay and no animation" | practice | Same essay, tips 3 and 5 | As above | 04 D-85 | `sources/D/emil-7-animation-tips.md` |
| Popovers "should scale in from the trigger"; `transform-origin` default `center` "is wrong in most cases"; press scale `0.97` on `:active` | practice | Same essay, tips 1 and 5 | As above | 04 D-85 | `sources/D/emil-7-animation-tips.md` |
| Each animated element gets a role, lead, support or detail, with its own delay; "product staggers to 30–80ms per element and under ~300ms in total" | practice | One practitioner's agent skill | Emil Kowalski, /choreograph skill, 2026, https://aiforui.dev/skills/choreograph | 04 D-86 | `sources/D/emil-aiforui-skill-choreograph.md` |

## Durations and easing

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| "UI animations should generally stay under `300ms`"; "A `180ms` dropdown animation feels more responsive than a `400ms` one" | practice | One practitioner's essay | Emil Kowalski, "You Don't Need Animations", undated, https://emilkowal.ski/ui/you-dont-need-animations | 05 E48 | `sources/E/emil-you-dont-need-animations.md` |
| Speeds: fast for small components (switches, buttons), default for animations that partially cover the screen (bottom sheet), slow for full-screen animations | spec | Material 3 motion physics system, 2025-05 | Material Design 3, "Motion: how it works", https://m3.material.io/styles/motion/overview/how-it-works | 05 E47 | `sources/E/m3-motion.md` |
| Vaul drawer: `transition: transform 0.5s cubic-bezier(0.32, 0.72, 0, 1)`; the curve "is from the Ionic Framework" and 500ms "is also supposed to mimic iOS's Sheet" | practice | One practitioner's component | Emil Kowalski, "Building a drawer component", 2023 to 2025, https://emilkowal.ski/ui/building-a-drawer-component | 04 D-85 | `sources/D/emil-building-drawer.md` |
| Purpose-named motion tokens; example `state-change` 100ms ease-out, `surface-enter` 250ms `cubic-bezier(0.2, 0, 0, 1)`, `surface-exit` 150ms `cubic-bezier(0.3, 0, 1, 1)`, each with 0ms delay | spec | The spec's own example; version 0.5.0, commit 2026-12-09 | Google Labs, DESIGN.md spec, https://github.com/google-labs-code/design.md/blob/main/docs/spec.md | 06 G7 | `sources/F/google-designmd-spec.md` |
| "nothing on screen sits still for more than three seconds" is a rule of a skill for animated marketing demos | practice | Stageshow builds faux product UI and demos, not product UI | Benji Taylor, Stageshow `references/motion.md`, 2026-10-31, https://github.com/benjitaylor/skills/tree/main/stageshow | 04 D-52 | `sources/D/family-benji-stageshow-references-motion.md` |

## Springs and overshoot

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Expressive scheme "overshoots the final values", for "most situations, particularly hero moments"; standard has "minimal bounce" and "should be used for utilitarian products"; spatial tokens (position, rotation, size, rounded corners) overshoot; effects tokens (colour, opacity) have no overshoot | spec | Material 3 motion physics system, 2025-05. Material makes expressive its default; restricting overshoot to expressive moments, and keeping it off frequent interactions, is this skill's rule (frequency rows above) | Material Design 3, "Motion: how it works", https://m3.material.io/styles/motion/overview/how-it-works | 05 E47 | `sources/E/m3-motion.md` |
| Web: "Use springs when possible, otherwise use curves that mimic the springs for animations without interruptions or gestures" | spec | Material 3, web row of the platform table | Material Design 3, "Motion: specs", https://m3.material.io/styles/motion/overview/specs | 05 E47 | `sources/E/m3-motion-specs.md` |
| A `visualDuration` spring "incorporates the velocity of any animation or gesture it interrupts"; `bounce` default 0.25, 0 is no bounce | vendor | Motion library docs, fetched 2026-12-12 | Motion, "spring", https://motion.dev/docs/spring | 05 E46 | `sources/E/motion-spring.md` |
| Conversion table: standard fast, default and slow spatial `0.27, 1.06, 0.18, 1.00` at 350, 500 and 750ms; expressive default spatial `0.38, 1.21, 0.22, 1.00` at 500ms; default effects `0.34, 0.80, 0.34, 1.00` at 200ms | spec | Material 3 web conversion table | Material Design 3, "Motion: specs", https://m3.material.io/styles/motion/overview/specs | 05 E47 | `sources/E/m3-motion-specs.md` |
| A CSS `linear()` spring reverses abruptly when interrupted; use a real spring where a finger can arrive | practice | A practitioner's article, and one sheet built | Josh Comeau, springs in CSS, updated 2026-05-05, https://joshwcomeau.com/animation/linear-timing-function | V07 f6, COMEAU | `../research/2026-12-visual/07-techniques.md` |

## What the browser does natively

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| `@view-transition { navigation: auto; }` keeps any element that is the same on both pages "exactly in place" and crossfades the rest; `@view-transition` opts in "the current and destination documents" | vendor | WebKit's guidance; the opt-in on both pages from MDN. What stays under reduced motion is in `floor.md`, Motion | WebKit, "Two lines of cross-document view transitions code you can use on every website today", 2025-05-21, https://webkit.org/blog/16967/two-lines-of-cross-document-view-transitions-code-you-can-use-on-every-website-today/; MDN, View Transition API, fetched 2026-12-12 | 05 E44, E45 | `sources/E/webkit-xdoc-vt.md`, `sources/E/mdn-view-transition-api.md` |
| Same-document view transitions Baseline newly available with Firefox 144 ("Earlier this week Firefox 144 was released") | spec | Post dated 2025-10-16; exact release day not in the source | web.dev, "Same-document view transitions have become Baseline Newly available", 2025-10-16, https://web.dev/blog/same-document-view-transitions-are-now-baseline-newly-available; MDN, View Transition API, fetched 2026-12-12 | 05 E43, E45 | `sources/E/webdev-vt-baseline.md`, `sources/E/mdn-view-transition-api.md` |
| "you need to declare `animation-timeline` after declaring any `animation` shorthand for it to take effect"; Baseline 2026, "Since October 2026" | spec | MDN, page modified 2026-09-16, fetched 2026-12-12 | MDN, "animation-timeline", https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-timeline | 05 E41 | `sources/E/mdn-animation-timeline.md` |
| `animation-range: 0% 50%` so the element slides in and then stays; the animation wrapped in `@media not (prefers-reduced-motion)` | vendor | WebKit's guide | WebKit, "A guide to scroll-driven animations with just CSS", 2025-06-20, https://webkit.org/blog/17101/a-guide-to-scroll-driven-animations-with-just-css | 05 E42 | `sources/E/webkit-sda-guide.md` |
| "Firefox 159 landed on 27 October 2026", moving `animation-timeline` with `scroll()` and `view()` to Baseline newly available; gate with `@supports (animation-timeline: scroll())` | none | A news report, which fits none of the five marks. Used only for the Firefox version and the `@supports` gate; the month of Baseline is sourced to MDN in the row above | InfoQ, "Firefox 159 Enables CSS Scroll-Driven Animations", 2026-12-04, https://www.infoq.com/news/2026/12/firefox-159-scroll-animations/ | 05 E40 | `sources/E/infoq-firefox159-sda.md` |
| "The majority of our study participants were at least mildly disoriented by scrolljacking"; excessively long scrolljacks were sometimes read "as a bug"; BBC's progressive-disclosure scrolljack "was very successful in our testing" | measured | Qualitative usability study, participant count not stated | NN/g, "Scrolljacking 101", 2023-08-06, https://www.nngroup.com/articles/scrolljacking-101/ | 05 E49 | `sources/E/nng-scrolljacking.md` |
| Page-to-page view transitions Baseline newly available since 2026-12-08 | spec | Chrome 126, Safari 18.2, Firefox 162. Checked 2026-12-28 in web-features 3.51.0, MDN browser data 8.1.14 and the release notes; older pages still say limited availability | MDN, Firefox 162 release notes, https://developer.mozilla.org/en-US/docs/Mozilla/Firefox/Releases/162; web-features explorer, https://web-platform-dx.github.io/web-features-explorer/features/cross-document-view-transitions/ | V07 f7, FF162 | `../research/2026-12-visual/07-techniques.md` |
| Same-page view transitions Baseline since 2025-10-14 | spec | The exact day, missing from the row above; the reference says October 2025 | npm `web-features` 3.51.0 | V07 f7, WF | `../research/2026-12-visual/07-techniques.md` |
| Pin at most one section, about 1.5 screens | practice | The one pinned build | Eleven pages built, 2026-12-28 | V07 f9 | `../research/2026-12-visual/07-techniques.md` |
| One picked page pinned one stage for a long stretch while four plates changed | practice | A one-screen stage in a section 560svh tall: about 4.6 screens of scrolling, not "more than five" | One owner's design rounds, read 2026-12-28 | V01 f26 | `../research/2026-12-visual/01-kept-and-rejected-rounds.md` |

## Checking motion

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Agents check "by reading the code back or taking a screenshot once it has settled. Neither shows the motion in between, which is where the bugs often are: a pill that hops 4px on its way in, or one frame where everything has faded out" | practice | One practitioner's skill page | Benji Taylor, "Stageshow", 2026, https://benji.org/stageshow | 04 D-51 | `sources/D/family-benji-stageshow.md` |
| "Both Meng To builds came out with invisible headlines on the first try, because the masked reveal got stuck hidden. Each builder's own screenshot check caught it" | practice | One practitioner's comparison | As in Defaults, CMP-ade, 2026-10-22 | 02 CMP-ade | `sources/B/cmp-adera-11-blind.md` |
| Capture with Playwright and ffmpeg, "page-load frames at fixed times from 0.1 to 3.0 seconds", mid-scroll frames and a video | practice | One practitioner's method | As above | 02 CMP-ade, M11 | `sources/B/cmp-adera-11-blind.md` |
| Fluidity removed from some Family flows for demonstration: "With the animation removed, the sense of connection is lost" | practice | Family's designer about his own app | Benji Taylor, "Family Values", 2024-07-08, https://benji.org/family-values | 04 D-50 | `sources/D/family-family-values.md` |
| Judge from the middle frames | practice | Eleven technique pages; most defects were invisible in the first and last frame | Eleven pages built, 2026-12-28 | V07 f10 | `../research/2026-12-visual/07-techniques.md` |

## Sound and haptics

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Use system haptic patterns "according to their documented meanings"; "consistently"; "to complement other feedback"; "Make haptics optional ... make sure people can still enjoy your app or game without them" | spec | Apple platforms | Apple HIG, "Playing haptics", fetched 2026-12-12, https://developer.apple.com/design/human-interface-guidelines/playing-haptics | 04 D-34 | `sources/D/apple-hig-playing-haptics.md` |
| "Completing the action plays a satisfying sound effect" | practice | One wallet app's designer | Benji Taylor, "Family Values", 2024-07-08, https://benji.org/family-values | 04 D-50 | `sources/D/family-family-values.md` |
| A Focus session was "not complete" without a sound at the very end | vendor | Raycast's team about its own product | Dive Club, "The ultimate Raycast deep dive" (transcript), 2024 to 2025, https://pod.wave.co/podcast/dive-club--556f9cbd-ac35-4833-98cc-6d19a1ee9091/the-ultimate-raycast-deep-dive-craft-ai-hype-more-256b6e82 | 04 D-25 | `sources/D/raycast-diveclub-deep-dive-notes.md` |
| Converged: Family and Raycast, who do not share an employer, each put a sound at the end of one action or session and not on every tap. The second bullet (one meaning, consistent, complements other feedback, can be turned off) is Apple's haptics guidance, applied here to sound as well; "never the only signal" is inferred from Apple's "complement" and "without them" | converged; spec | Family, Raycast; Apple for the second bullet | Rows above | 04 D-50, D-25, D-34 | see rows |

## Derived numbers

| Number | How it was derived |
| --- | --- |
| The low, mid and high budgets | A decision, not a measurement. Since version 6 high allows a moment and no longer requires one, because most kept screens and the strongest product pages were still. Before that: v4's frequency rule for low; Family's delight-impact curve (delight potential rises as frequency falls, 04 D-50) for mid; the three Defaults rows for high. Two of those rows tested landing pages (TASTE, CMP-ade); DA-o48 covers single-file web pages of every kind, so it supports the requirement only loosely |
| `bounce` between 0 and 0.25 | Motion's docs give 0 as no bounce and 0.25 as the default (05 E46); the range keeps overshoot no stronger than the library's own default. v4's note gave 0.1 to 0.3, "usually none" (05 #23) |
| Overshoot only in expressive moments | This skill's rule, not Material's: Material makes the overshooting expressive scheme its default "for most situations"; the frequency rows and the low setting keep it off working surfaces |
| "The standard curve's 1.06 overshoots slightly" | In `cubic-bezier(x1, y1, x2, y2)`, a y value above 1 takes the curve past its end value before it settles; Material's standard spatial curve has y1 = 1.06 |
| `motion.mjs` frame times | 0.1 to 3.0 seconds after load follows the CMP-ade capture; the eight frames across one interaction are the skill's own choice for its script |

## Left out

| Finding | Reason |
| --- | --- |
| "Use each animation twenty times in a row" (04, section 3 method 2) | The count is the note's wording; the Things source says only "keep using it while building". The rule is kept without the number |
| Material's expressive fast and slow spatial curves and the fast and slow effects curves (05 E47) | Cut for length; the three most used stand-ins are kept |
| Motion's physics springs (`stiffness`, `damping`, `mass`), negative `bounce`, `mass: "auto"` (05 E46) | Library detail, no decision attached |
| Sonner values: `translateY(100%)` 400ms, stack offsets 14px and scales 0.95 and 0.9, swipe velocity 0.11 px/ms (04 D-85) | Component-specific |
| Stageshow motion values: travel curve, 40 to 80ms stagger, 150ms hover, 200ms crossfade with 8px rise, press 0.965 (04 D-52) | Tuned for marketing demos, as its author says |
| Apple: zoom transitions tie the tap target to its destination; dropped frames hurt perception (04 D-32) | Not in the plan for this file; iOS-specific |
| Award motion sites score lower on accessibility than on animation, 9.20 against 7.40 (05 E39) | Belongs to expressive pages, not a motion rule |
| `@starting-style` first-class in Tailwind v4 (05 E18) | Not in the plan for this file |
| Interaction to next paint at 200ms or under (05 E39) | Owned by `floor.md`, Motion |
| WebKit: a plain crossfade may stay under reduced motion; zooming, scaling and parallax are reduced or stopped (05 E44) | A reduced-motion requirement, owned by `floor.md`, Motion; the reference points there |
| Same-document view transitions Baseline "since 2025-10-14" (plan) | That source gives only "earlier this week" in a post dated 2025-10-16; written as October 2025. The day is now sourced (V07 f7) |
| A settled screenshot misses reveals stuck hidden (plan, citing CMP-ade) | In CMP-ade a screenshot check caught the stuck reveals; the rule now says to render before judging, and cites D-51 for what stills miss |

## Carried from v4

v4's motion rules came from its research note `05-craft-authorities.md`, keyed by number, now in
`references/research/2026-11/`. Saved copy: `../research/2026-11/05-craft-authorities.md`.

| Claim | Mark | Section here | v4 note and key |
| --- | --- | --- | --- |
| Each animation has a purpose (where something came from, what changed, that an action registered); "it looks nice" is not one when seen often | practice | Purpose and frequency | 05 #23 (Emil Kowalski, emil-design-eng SKILL.md), #26 (Vercel animation rules) |
| Frequency tiers: hundreds a day none; tens minimal or none; occasionally standard; rarely room for delight | practice | Purpose and frequency | 05 #23 |
| Motion mood matches the product; an invitation slower and softer than a dashboard | practice | Purpose and frequency | 05 #23 ("A professional dashboard should be crisp and fast"), #27 (Josh Comeau) |
| Popovers scale from the trigger; press `scale(0.97)`; exits faster than entrances | practice | Mechanics | 05 #23; #8 (NN/G, entering slightly longer than exiting) |
| Stagger never blocks interaction | practice | Mechanics | 05 #23 |
| Press 100–160ms; tooltips and small popovers 125–200ms; dropdowns 150–250ms; dialogs and drawers 200–500ms; under 300ms unless something large moves | practice | Durations and easing | 05 #23; #8 (NN/G, 100–500ms) |
| Ease-out entering or responding, ease-in-out moving on screen, never ease-in for UI; `cubic-bezier(0.23, 1, 0.32, 1)` | practice | Durations and easing | 05 #23 |

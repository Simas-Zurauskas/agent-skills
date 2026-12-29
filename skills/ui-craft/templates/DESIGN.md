---
version: alpha
name: <product>
description: <the central idea in one line>
omitted: [] # sections left out on purpose: - section: <name> / reason: "<why>"
colors:
  primary: "<value>"
  on-primary: "<value>"
  error: "<value>"
  light: { surface: "<value>", on-surface: "<value>" }
  dark: { surface: "<value>", on-surface: "<value>" }
typography:
  headline-display: { fontFamily: <face>, fontSize: <px>, fontWeight: <n>, lineHeight: <n>, letterSpacing: <em> }
  body-md: { fontFamily: <face>, fontSize: <px>, fontWeight: <n>, lineHeight: <n> }
  label-md: { fontFamily: <face>, fontSize: <px>, fontWeight: <n>, lineHeight: <n> }
rounded: { sm: <size>, md: <size> }
spacing: { xs: <size>, md: <size> }
motion:
  state-change: { duration: <ms>, delay: <ms>, timingFunction: <easing> }
  surface-enter: { duration: <ms>, delay: <ms>, timingFunction: <easing> }
  surface-exit: { duration: <ms>, delay: <ms>, timingFunction: <easing> }
components:
  button-primary: { backgroundColor: "{colors.primary}", textColor: "{colors.on-primary}", rounded: "{rounded.md}" }
---

<!-- Google's DESIGN.md format, so other tools can read, lint and export it. Write the prose first: it holds the
intent and the reasons; then fill the front matter from it with exact values. Replace every <placeholder>; copy
no example values. Keep the sections in this order; list any you drop in `omitted`. Point outward (`@tokens.json`)
instead of long tables. Written before the build, then corrected to what was built. Delete these comments. -->

## Overview

### Direction

<!-- 150 to 250 words. Who it is for and the moment they use it. The carrier: the one real thing the first screen
is made of, and which of the product's data lives in it. The kind of look. Where the light comes from. The central
idea in one sentence, and the default arrangement it refuses. How other pictures are made. What a plain list, a
form and an error look like here. One specific reference, not a list of adjectives. -->

### Signature

| Strength | What it looks like | Where it appears |
| --- | --- | --- |
| Hero | <form> | <first screen of high pages> |
| Supporting | <layout device, frame around the primary action, divider> | <screens> |
| Quiet | <texture at low contrast> | <screens; where it must not spread> |

### Expression range

| Dial | Low | Mid | High |
| --- | --- | --- | --- |
| Picture and signature | <how much shows> | <…> | <…> |
| Colour intensity | <share of the screen the accent may take; background treatment> | <…> | <…> |
| Type contrast | <display-to-body size ratio; display face used or not> | <…> | <…> |
| Motion budget | <what moves> | <…> | <…> |
| Voice register | <register> | <…> | <…> |

Reference screens: quietest <screen>, loudest <screen>. Expressive moments: <milestones, first run, completion>.

## Colors

<!-- The strategy and why. Each role and what it is for; where the accent may appear. Semantic colours for
meaning only. -->

## Typography

<!-- Faces, why these, what each role is for. Languages whose letters were checked in every weight used. -->

## Layout

<!-- Spacing scale and how it was derived. Density. Container width and measure. Grid. -->

## Elevation & Depth

<!-- The light's direction and colour. Borders or shadows, and the elevation steps. For a flat design, the rich
thing that carries it and how hierarchy is shown instead. -->

## Shapes

<!-- Radius family and where each step is used. -->

## Motion & Micro-interaction

<!-- How the product moves, in three words. What moves, what never moves. Reduced-motion behaviour. -->

## Voice & Content Strategy

<!-- The voice as a persona with a job. Case rule. Names of key actions, the same everywhere. Language rules. -->

## Components

<!-- Only what the tokens do not say, with references to the component files. -->

## Do's and Don'ts

- Do <a rule specific to this direction that a reviewer can pass or fail>, because <reason>.
- Don't <rule>, because <reason>.

## Decisions

<!-- A correction from the person becomes a rule: the date, the rule at the level of the class of thing, the
reason in their words. Remove rules that came from one-off chat decisions. -->

| Date | Rule | Why |
| --- | --- | --- |

## History

<!-- One dated line per direction or major revision: name, palette family, faces, composition, signature. The
next direction is compared against these. -->

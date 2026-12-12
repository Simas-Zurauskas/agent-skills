---
version: alpha
name: Tidewell Deck
description: The crew console reads like a harbour departures board kept by hand, plain and exact, with one buoy-orange mark for what needs action.
omitted:
  - section: Motion & Micro-interaction
    reason: "Nothing moves beyond state changes; see Components."
colors:
  primary: "#B03B13"
  on-primary: "#FFFFFF"
  error: "#AA1E29"
  light: { surface: "#FFFFFF", on-surface: "#14211F", ground: "#EEF2F1", muted: "#485956", rule: "#B9C6C3", rule-strong: "#6D7E7B", rail: "#173B4A", on-rail: "#E0EBEA" }
  status: { ok: "#23684A", warn: "#8E5E00", stop: "#AA1E29" }
typography:
  title: { fontFamily: IBM Plex Sans Condensed, fontSize: 26px, fontWeight: 600, lineHeight: 1.2 }
  label: { fontFamily: IBM Plex Sans Condensed, fontSize: 13px, fontWeight: 600, lineHeight: 1.3, letterSpacing: 0.02em }
  time: { fontFamily: IBM Plex Sans Condensed, fontSize: 18px, fontWeight: 600, lineHeight: 1.2 }
  body-md: { fontFamily: Atkinson Hyperlegible Next, fontSize: 15px, fontWeight: 400, lineHeight: 1.5 }
rounded: { control: 3px, panel: 2px }
spacing: { 1: 4px, 2: 8px, 3: 12px, 4: 16px, 6: 24px, 8: 32px }
motion:
  state-change: { duration: 120ms, delay: 0ms, timingFunction: ease-out }
components:
  button-primary: { backgroundColor: "{colors.primary}", textColor: "{colors.on-primary}", rounded: "{rounded.control}", height: 40px }
  panel: { backgroundColor: "{colors.light.surface}", border: "1px solid {colors.light.rule}", rounded: "{rounded.panel}" }
---

# Tidewell Deck

Tokens: @tokens/tidewell.tokens.json, mirrored in @styles/tokens.css. Components: @styles/components.css, all shown
in `components.html`.

## Overview

### Direction

Tidewell Ferries runs three small boats from Harrow Quay to Skerra, Little Fenn and Oxholm. Deck is the console
the office and crew use on a shared screen in the ticket office and on their phones on the quay: sailings, loads,
the crossing log, holds for weather. People glance at it between jobs, often outside, often in a hurry.

The source is the quay's own departures board and the paper crossing log: times in a narrow signage face, routes
written out in full, status as a word, and the one thing that needs action marked in the orange of the harbour
buoys. The central idea: **a departures board kept by hand.** It refuses the dashboard of cards and charts; the
board is a table, read top to bottom in time order.

### Signature

| Strength | What it looks like | Where it appears |
| --- | --- | --- |
| Hero | Not used: Deck has no expressive pages | |
| Supporting | The manifest rule: a 32 by 3px buoy-orange rule above each page title | Every page header |
| Quiet | The same orange as a 3px inset on the current row and the current navigation item | Tables with a current row; navigation |

### Expression range

| Dial | Low | Mid | High |
| --- | --- | --- | --- |
| Signature | Manifest rule and current-row inset only | Not used yet | Not used |
| Colour intensity | Orange only on the primary action, the rule and focus; status colours only on status | | |
| Type contrast | Title 26px against 15px body; condensed face for labels and times only | | |
| Motion budget | Colour changes on hover and focus, 120ms | | |
| Voice register | Plain, operational, short | | |

Reference screens: quietest `screens/crossing-log.html`, loudest `screens/sailings.html`.

## Colors

Sea-mist ground, white panels, near-black ink. Buoy orange (`#B03B13`, 5.6:1 with white text) is for the one
primary action on a screen, the manifest rule and focus rings, nothing else. Harbour blue is the navigation rail
only. Status colours carry meaning and always sit beside a word: green done or on time, amber delayed or watch,
red cancelled, held or error. Never use status colours for decoration or for a brand moment.

## Typography

IBM Plex Sans Condensed for titles, column heads, times, counts and status, because the quay's board is set in a
narrow face and times must line up (tabular figures). Atkinson Hyperlegible Next for everything a person reads or
types, because crew read it outdoors on phones. Both self-hosted from `assets/fonts/`, Latin subset only; check
coverage before adding another language. No text under 13px.

## Layout

Navigation rail of 220px on the left; under 760px it becomes a top bar. Work area padding 32px (16px on phones),
24px between blocks. Spacing steps 4, 8, 12, 16, 24, 32. Tables scroll sideways inside their panel on phones;
the page itself never does.

## Elevation & Depth

Flat. Panels have one 1px hairline and no shadow. Hierarchy comes from the title, the panel heads and the sunk
table header.

## Shapes

Controls 3px, panels 2px. Nothing is round except the 8px status dot.

## Voice & Content Strategy

Write as the office speaks on the radio: what, where, when. "Held: weather", not "Temporarily unavailable".
Routes in full ("Harrow Quay to Oxholm via Skerra"). Times in 24-hour clock. Errors say what to do next.

## Components

Class prefix `tw-`. Shell (`tw-app`, `tw-nav`, `tw-main`), page header with the manifest rule, buttons (primary,
secondary, quiet; one primary per screen), panel, figures strip, table with `tw-time` and `tw-num` cells, status,
capacity meter, fields with hint and error, notice banner, empty state, log list. A new screen uses these; a new
component gets the prefix, uses only tokens, and is added to `components.html` in each of its states.

## Do's and Don'ts

- Do keep the board a table in time order. Don't turn sailings into cards.
- Do put a word beside every status colour. Don't use colour alone.
- Do use one primary button per screen. Don't add a second orange element to a screen.
- Don't add shadows, gradients or rounded cards.
- Don't add icons to navigation or buttons; the words are short enough.

## Decisions

- 2026-03: Removed the charts strip from Sailings. The office never read it; loads are clearer as meters in the
  table.
- 2026-04: Status became text plus a dot after a crew member could not tell amber from green in sunlight.

# 05. Apps that are rich and still work

Read on 2026-12-28. Basis: App Store, Mac App Store or product-page images of 48 apps, and nine demo screens of one
invented product built at 1440 by 900 and 390 by 844. Shares of screen height are measured off listing images, about
±3 points. Listings are marketing and show the best screens; no app was installed. "Seen" is a listing image,
"tested" the demo, "judgement" the researcher's.

## Findings

**f1. Many strong consumer apps put a picture or a colour field on a daily screen.** Share of the home screen: Flighty's
map 42%, Opal's lit stone 39%, Harvee's room 33%, Mercury Weather's gradient card 32%, Gentler Streak 31% (Today) and
49% (Health), Day One's cover 21%. In all six the list, buttons and tab bar below stay plain. Seen.

**f2. The picture carries state or content.** Flighty's globe is your route; Tide Guide's wave is the tide with a dot
for now; Mercury's card turns orange at 74° clear and blue at 60° rain; Apple Sports takes its field from the two teams'
colours; Gentler's and Harvee's characters show how the body is doing. Seen. "If the data changes and the picture does
not, it is decoration" is judgement.

**f3. Dense tools get richness from the object.** Final Cut and Pixelmator are near-black frames around a saturated
picture. Linear has almost no picture; it has four close surface steps, `#08090A`, `#0B0D0E`, `#121315` and `#1A1A1B`
(measured on its home page), and coloured status marks. Its 2026 refresh dimmed the sidebar: "Don't compete for
attention you haven't earned" (LIN-26).

**f4. One hero object a screen, then ordinary parts.** The checkbox in (Not Boring) Habits has 3D, sound and haptics;
the maker calls the other controls "fairly off-the-shelf" (APL-HAB).

**f5. The recurring staging.** Picture full bleed from the very top, under the status bar; round control discs on it; a
sheet with large top corners over its lower edge; plain rows in the sheet (Flighty, Day One, Slopes). Without a sheet
the picture fades into the ground (Opal, Gentler, Harvee, Apple Invites). Seen.

**f6. Surroundings take colour from the content.** Craft tints page, ink, checkbox and backdrop from the document's
cover; Apple Invites continues the photograph's colours behind every card. Seen.

**f7. Spend by frequency.** Family's designer: delight "tends to increase as the frequency of feature usage decreases"
(FAMILY). NN/g on animated controls: "delight turns into distraction on the tenth, twentieth, or hundredth time" (NNG).
That a still picture can be daily and a long animation cannot is judgement.

**f8. In a lesson the picture must teach.** Brilliant and Duolingo keep a white page and colour only what is being worked
on; Imprint makes the drawing the lesson. Seen. For: a review of 58 studies with more than 7,500 students found that
learners given interesting but irrelevant details scored lower (WSU, search extract). Against: a later paper reports
that the review found no overall effect from pictures alone (FRONT). A meta-analysis of 33 samples found pleasant colour
and faces on the learning objects helped: retention d = .39, comprehension d = .32 (BROM, search extract).

**f9. Richness fails when it replaces structure.** Google's research (46 studies, more than 18,000 people) found key
elements up to four times faster in expressive layouts. In the same work a playlist turned into scattered album art
looked modern and scored worse, and removing text labels hurt (GOOG; Google measuring its own design system).

**f10. One scene with states.** The demo uses one rendered mountain in five lights: dawn at home, night when empty, fog
while waiting, sun when finished. The pictures then share geometry, light direction and palette. Tested.

**Counter-examples.** Granola and Raycast are loud outside and almost bare inside, for people who work in them all day.
Dia puts yellow art on its site and only pale tints in the browser. grug won a 2026 Apple Design Award with one line
drawing on a flat colour: rich need not mean 3D.

## The picture budget

The shares in ([SKILL.md](../../../SKILL.md), How loud this screen is) come from f1, from the demo and from judgement,
not from a test with users: glance and start 30 to 45% of the first screen; the work itself up to 65% when doing one
thing; nothing behind text when reading, with figures up to the column width plus 20%; no banner where people compare
or manage; up to the whole screen on arrival, waiting and empty states. **No evidence was found that a pictorial home
screen improves retention or task speed.**

## Values from the demo, tested

| What | Value |
| --- | --- |
| Home, desktop | Picture 392px of 900, sheet from 360px with 28px corners, title 34px |
| Home, phone | Picture 47vh, sheet overlaps 28px |
| Words on the picture | White text 5.2:1 (desktop) and 6.5:1 (phone) against the brightest 1% of pixels. The first scrim, at .62, gave 3.9:1 and looked fine |
| Lesson | Column 640px, 18px at line height 1.62; figure 72px wider than the text on each side |
| Figure labels on a phone | Raised to 15 to 20 units |
| Table | Rows 40px, 14px text; the one character mark is a 44 by 22px swatch that is data |
| Change of light | The old picture fades over the new in 1.4 s; press 120ms, content 480ms |
| Stills | One shader scene, 95 to 275 KB each as JPG at 2000 by 1200; no WebGL for the visitor |

What looked wrong in the first build: thumbnails cropped so tight they were texture; labels lost on bright detail; the
lower part of the desktop home and settings stayed empty.

## Sources, read 2026-12-28

| Key | Source |
| --- | --- |
| STORE | App Store listings, apps.apple.com/us, under the app names above |
| FAMILY | Benji Taylor, [Family Values](https://benji.org/family-values) |
| LIN-26 | Linear, [Behind the latest design refresh](https://linear.app/now/behind-the-latest-design-refresh), 2026-03 |
| APL-HAB, APL-FLI | Apple Developer, [Habits](https://developer.apple.com/news/?id=9ab1g4r3) and [Flighty](https://developer.apple.com/news/?id=970ncww4) |
| APL-26 | Apple, [2026 Design Awards](https://www.apple.com/newsroom/2026/06/apple-reveals-winners-of-the-2026-apple-design-awards/) |
| GOOG | Google Design, [Expressive Material research](https://design.google/library/expressive-material-design-google-research) |
| NNG | NN/g, [Liquid Glass](https://www.nngroup.com/articles/liquid-glass/), 2025-10-10 |
| WSU | [Seductive details inhibit learning](https://news.wsu.edu/2020/03/19/seductive-details-inhibit-learning/), 2020-03-19, search extract only |
| FRONT | [Frontiers in Psychology, 1393113](https://www.frontiersin.org/articles/10.3389/fpsyg.2024.1393113/full), 2024 |
| BROM | Brom et al., [emotional design meta-analysis, author's copy](https://artemis.ms.mff.cuni.cz/main/papers/emodesign_manuscript_1rev_180928_FINAL_norev.pdf), search extract only |

## Not checked

Motion, haptics, sound, speed and settings screens, except where a source describes them. Arc on the desktop, Superhuman
and Family's in-app screens were not seen. The 2024 and 2025 award lists were not read. The demo ran in headless Chrome
only, with invented text and data.

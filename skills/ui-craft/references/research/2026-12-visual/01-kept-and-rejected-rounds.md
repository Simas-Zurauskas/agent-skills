# 01. What kept designs did that rejected ones did not

Two studies of one owner's own design rounds, read on 2026-12-28 and merged here without product names. The owner
is a developer who judges by eye. The rounds covered six products: a journaling app, a set of invitations, a quiz
app, a charity site, a portfolio site and a learning platform.

- **Study A, phone screens.** 59 screens at 390 by 844 from the first four products, 27 kept and 32 rejected,
  measured in the page and in pixels, with about 28 more looked at. All but five were first screens. "Kept" means
  the owner asked to keep or push it, named it a favourite or put it on a contact sheet of picks, or the screen
  descends directly from one of those.
- **Study B, web pages.** 35 designs from the last two products: 7 picked or kept, 6 from the one round of the
  learning platform the owner did not reject, and 22 rejected. Portfolio pages were rendered at 1280 by 800, the
  learning platform at 1440 by 900.

How far to trust it: verdicts are per variant and reasons are rare, so an unmentioned variant was read as rejected.
Some kept screens have no recorded verdict and count only as descendants of picks. One set of rejected variants was
judged on unfinished drafts. Brief, tools and order of work changed together between rounds. **Every "because" below
is a reading of a contrast, not a reason the owner gave**, unless it is quoted as theirs.

## Findings

**f1. What explains nothing.** Kept and rejected phone screens had the same median number of font families (2 and
2), text sizes (8 and 9), largest type (38 and 40px), different shadows (3 and 3) and text colours (4 and 5), and
both had pill buttons, tab bars and 16 to 24px gutters. Among web pages, one type family, two actions, real copy,
restraint with the accent, responsive layout and passing automated checks were on both sides. Two of the most
textured invitations were rejected.

**f2. A good picture is not enough.** Eleven rendered rejects from three rounds of the journaling app nearly all had
a fine photograph or painting. The charity site used one and the same photograph in kept and rejected designs.

**f3. One continuous place, not a stack of cards.** In the journaling app's first two rounds the 11 rejected first
screens were chips and cards, with a largest picture of 8% of the screen or less. Kept first screens from the third
round on gave 26 to 100% of the screen to one picture, most over 45%; the favourite 71%. Counter-example: one early
card stack was kept, but only for its visible buttons and clear data.

**f4. A view, not an object on display.** Among variants that all had pictures this split them best. Kept: a horizon,
water or sky with a calm upper half for words. Rejected: pictures hung in a gallery, a tilted print, a window to look
through, film strips, two scenes torn together, one oversized object in the sky. In the invitations every prop laid on
the page went (a seal, a stamp, a frame, an ornament). Counter-example: a plainly mounted print was kept, for its
artwork.

**f5. Tokens from the picture's own pixels.** Measured on kept designs only, so this shows how they work and not that
it separates them:

| Kept design | Token | Nearest picture pixel (ΔE) | Share of picture within ΔE 12 |
| --- | --- | --- | --- |
| Night photograph | card | 1.5 | 30% |
| Night photograph | sheet | 5.0 | 18% |
| Green painting | raised surface | 2.1 | 17% |
| Green painting | quiet text | 2.8 | 21% |
| Pale painting | paper | 2.9 | 32% |

Accents sat ΔE 15 to 42 away and had one meaning. The main button was the lightest or darkest colour of the world.

**f6. Keep the light.** The favourite darkens only the band behind the words (0, .32, .30, 0 at 30, 46, 62 and 76% of
the image). A "perfected" child was rejected: nearly the same screen with an added arc on the sheet edge and a veil
that lifted over 20 seconds. At 2.5 seconds its horizon band measured L* 70 (98th percentile) against the parent's
89; after 21 seconds it reached 92. The veil as the cause is an inference, and the owner had painted siblings to
choose from.

**f7. Dead-flat area.** Share of 6px blocks with no tonal change: kept .41, rejected .53 over all four products; in
three middle rounds of the journaling app about .27 for kept against .52 for rejected. Counter-example: a kept quiz
screen is 60% flat green, carried by one lit 3D street. Not a gate.

**f8. A designed edge between picture and interface.** Four kept forms: a sheet with 28px top corners overlapping the
image by 44px; a torn paper edge with a pale rim; pigment dissolving through a mask; vellum fading in over 28px.

**f9. Data and state inside the picture.** The last 14 nights as 14 stars, 8 lit; the same nights as lights over
water; a voice level as light rising behind the photograph's real ridge. Rejected equivalents put a waveform in a
tile or a chart in a card.

**f10. Keep the place, change the hour, withdraw the picture where people scan.** Picture share in the favourite:
greeting 71%, recording 100%, list 0% (thin CSS sky bars), reading 46%. Pictures or brush strokes on every list row
were criticised by the owner as not needed on each and unclear in meaning.

**f11. Words and actions on a phone's first screen.** Rejected screens of the first two rounds: 96 to 117 words,
median 112. Kept screens from the third round: 63 to 94, median 70. Later rejects also had about 65, so few words are
necessary and not sufficient. One filled action. The owner asked for clearly visible buttons; bare text links were
replaced by an icon over a label, 68px tall.

**f12. Motion in the kept screens.** Most kept screens were still. Where something moved it was one thing that
belonged to the picture: a voice light alternating over 2.4 and 1.6 s; petals falling over 21 to 51 s.

**f13. One-off pieces may be led by type.** Kept invitations: one deep or saturated field edge to edge, art made of
the material, largest type 46 to 123px (median 76), median 2 families. Rejected: mostly pale paper with a prop on
top, 56 to 62px, median 3 families. The same approach was rejected in an app.

**f14. Foreign photographs become the world's material.** One kept invitation prints a user's photograph in the
page's ink, another tones it to warm black and white. That raw colour would have broken them is an inference.

**f15. The picture first (web).** The portfolio round that asked for one hero still, revised at least five times
before any page existed, produced a page that was picked at once. The round before it, whose 9,381-word brief asked
for layout devices, counters and callouts and no finished picture, lost all ten pages. **Counter-evidence: nine other
pages in the picture-first round had the same brief and were not picked.** That round's builders were also the first
to have a renderer, so the effects of brief, tool and order cannot be separated.

**f16. A tool that makes light.** With a small three.js film renderer (area lights, depth of field, soft shadows)
builders made lit objects. The round before drew its objects in CSS and SVG, and they read as diagrams.

**f17. The work is the spectacle.** All ten pages of the rejected portfolio round pretended to be something: a watch,
a card index, an edit suite, an archive shelf, a plotter.

**f18. Neutral ground.** Strongly coloured pixels in the first screen: picked 0.9 to 2.6%; the round not rejected 0 to
1.5%; rejected learning-platform rounds up to 95.8%, eight of twelve above 12%. Counter-evidence: nine of the ten
rejected portfolio pages were also at or under 1.5%.

**f19. Words on a web first screen.** Portfolio picks and keeps 46 to 120; the round not rejected 116 to 165; seven of
twelve rejected learning-platform screens 200 to 283. One brief required every string to be visible without a press,
and the owner called the result noisy and tasteless. Counter-evidence: some rejected pages had 49 to 86 words.

**f20. Headline size.** Picks beside a picture: 56 to 65px, weight 500, tracking about -0.03 to -0.04em. The round not
rejected: 44 to 60px, weight 400 to 500. Rejected headlines went up to 179px. Very large type was picked in one round
only: at 104px, and at 168px where the sentence itself turned into the working product.

**f21. Two picked loops told a cause and its result:** a request falls through four layers and an answer rises; 4,000
passages drop to 3 and the answer cites them. Each was briefed in milliseconds and criticised frame by frame. The
owner later named the animations as the reason for those picks. Other picked pages moved without such a story: a
12-second film of devices under moving light, and a slowly waving object.

**f22. Change the light, not the layout, for a second strong version.** One picked page was relit from a black set to a
white one with the same layout and choreography, from a brief of 221 words, and picked again. Reskins of one layout
elsewhere were flagged as look-alikes. Pages that repeated an earlier pick's look did not beat it.

**f23. Bans.** A brief that banned texture, scenes and depth came back as bare type on colour and was rejected; so did
one that banned illustration, photographs and 3D. The learning platform's next brief stated what had to be there
(one main thing a screenful, at least three surface levels, an accent under 5%, one film, at most five text sizes on
the landing page) and was the first round not rejected. In the journaling app a brief that banned most app parts
failed and its redo, which banned almost nothing, worked.

**f24. What a successful polish pass did.** A critic saw all variants as thumbnails, named look-alikes and gave each
six located fixes and a do-not-touch list. The visible gains: text moved off a dim live app to plain dark ground;
generic hazy hills became one sharp place; an object shrank by about a third and gained gaps and better metal; the
app itself became the first view.

**f25. The favourite web page carries no information in its 3D.** It is an abstract sculpture in slow motion. Its
brief demanded that the first screen make sense without it.

**f26. A long pin was picked once.** One picked page holds a one-screen stage inside a section 560svh tall, so about
4.6 screens of scrolling, while four plates change in place.

**f27. Later screens are quieter.** After the picture the picks go to large plain text and space, then at most one more
staged moment. Rejected pages went straight into ruled lists or tables.

## Values read from picked films and loops

| Beat | Value |
| --- | --- |
| Explaining loop | 11 to 12 s on one shared clock; frame 0 is the finished, labelled state; rest on it 2.5 to 2.7 s across the seam |
| Entrance | 400 to 820ms, `cubic-bezier(.05,.7,.1,1)` |
| Move on screen | 600 to 750ms, `cubic-bezier(.65,0,.35,1)` |
| Exit | About .7 of the entrance, as one block |
| Stagger | 40 to 110ms |
| Device film | 12 s, three shots; the camera travels about .23 of a phone height a shot, the key light 1.4; 3.4 MB at 1080p, 30 fps |

## Tested here

- **One world from any picture.** One page rendered with three different pictures; ground, sheet, ink and accent
  computed from the image. Quiet text measured 5.1, 4.9 and 5.1:1 after an automatic veil, and 6.2, 3.2 and 2.6:1
  before it. Dark grounds only.
- **A portable copy of the renderer,** with a white, a black and an object scene, on an M1 Max: 1600 by 900 at 32
  samples in about 1 s; a 1280 by 720 film of 180 frames in 14.7 s, 345 KB; without the GPU 4.5 s for one frame at 8
  samples. These scenes have not been shown to the owner. What was picked are the earlier films made with the
  original renderer.
- Fixes found while building it: contact shadows in three layers stop a device floating; `knee: 1` keeps a white set
  white; glass needs its own environment map in three.js r180; metal needs long light cards with dark gaps between.

## Not a house style

Night water suited the hour at which the journaling app is used. The other kept designs include a crimson cover, a
low-poly street, and a child's photographs with hand-drawn ink. What they share is one world, one light or material
and few words. The renderer has a style of its own, product photography.

## Not checked

- Why the owner chose, beyond a few recorded lines.
- Motion as felt: timings were read and frames compared, no video was watched for the phone screens.
- Real phones, Safari, live frame rate, battery, and the renderer on Linux or Windows.
- The latest portfolio rounds, which include the live version of the sculpture, have no individual verdicts.
- Study A measured nothing at desktop width.

No web sources. The rounds' files are private and are not in this repository.

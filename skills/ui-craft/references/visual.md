# The main picture

Contents: Which picture · Picture first · Light first · Join it to the interface · Colours from the picture ·
Words on the picture · Across screens · Still or moving · When it fails.

For a screen whose budget gives it a picture ([SKILL.md](../SKILL.md), How loud this screen is). The picture is
the carrier: the one real thing the first screen is made of ([bar.md](bar.md)). Where a picture may come from
and what it may claim: [imagery.md](imagery.md). `<UC>` is the ui-craft skill folder.

## Which picture

| The product has | Make | Recipe |
| --- | --- | --- |
| A physical thing, or one part a person knows in the hand | A lit still, then perhaps a slow loop. Where the business sells this very thing, its photograph; a render is then a labelled stand-in | [lit-object](recipes/lit-object.md) |
| A working screen that is already good | That screen on a device or as a window, in a real place at a real hour | [screen-in-a-room](recipes/screen-in-a-room.md) |
| A value that is an action: two true states and one object | A short film of one useful thing | [product-film](recipes/product-film.md) |
| A place or an hour: sleep, weather, travel, waiting | An atmosphere with a physical cause | [atmosphere](recipes/atmosphere.md) |
| Food, people, craft, a place, and a licensed or client photograph | The photograph, graded and joined | [photograph](recipes/photograph.md), [depth-photo](recipes/depth-photo.md) |
| One number that changes | The number drawn as an instrument | [instrument](recipes/instrument.md) |
| Many real records, a map, a field | The data as the ground | [data-field](recipes/data-field.md), [relief](recipes/relief.md) |
| Items with no pictures of their own | A picture drawn from each item's data | [item-pictures](recipes/item-pictures.md) |
| A habit, a character, a warm or young brand | A lit drawing | [drawing](recipes/drawing.md) |
| A screen for scanning, comparing or editing | None of these. The data is the carrier | [working.md](working.md) |

If two fit, take the one that shows the product itself. Open one recipe, not several.

Two tests before building. Cover the picture's subject: if what is left still has a theme (a watch face, a card
index, an old notebook), remove the theme. And in an app the picture is a view the interface sits in, with a
calm part for words. In one owner's rounds devices, film strips, props and most framed prints lost against
views; one plainly mounted print was kept. `[practice]`

## Picture first

1. Make the picture alone, at full size. Render it, open it, name its weakest part, fix that. At least five
   times, until it could be a cover image.
2. Build the first screen around it.
3. Read the tokens from both.
4. Then the other screens.

Before the first render, write five things: the subject and the useful state it shows, where the light comes
from, the camera or crop and where the words will go, the two or three materials, and what moves, if anything.

Look at crops before believing a render: most first renders in the studies were wrong in a way the code did
not show (a black light, brown metal, a mark hidden behind paper). If the picture still fails after five
honest tries, change how it is made (photograph, render, film, drawing) and say so. Never shrink it or hide it
behind text.

Basis: in one owner's rounds, builders given a renderer and this order made the picked page; the round before, with
objects drawn in CSS, lost all ten. Brief, tool and order changed together, and nine other pages made in this order
were not picked. `[practice]`

## Light first

Decide the light before the subject is finished, and give it a physical cause.

- **A rendered set:** one large soft key above and behind, a thin strip at each side, a weak card in front.
  Glossy things are mirrors: the shape of the light they reflect shows the material.
- **An atmosphere:** name the sun's position, the air and the surface, and compute colour from them. Noise
  with no cause read as a screensaver.
- **A drawing:** one light side, one shade side, one cast shadow, one viewpoint for the whole set.
- **A cut-out:** light it for the ground it will stand on. Metal and glass mirror the floor.

The interface takes the same direction for its top edges and shadows ([light.md](light.md)).

## Join it to the interface

- **Bleed it.** From the top edge, under the status bar, full width. A rounded banner inside a white page is
  the commonest failure.
- **One designed edge, the same on every screen.** A sheet with 28px top corners overlapping the picture by 28
  to 44px; or the picture fading into the ground through an eased mask ([light.md](light.md), A picture into
  its ground); or an edge made of the material, such as torn paper.
- **Hang the data from a real line in the picture:** a horizon, a waterline, a table edge, a shelf. Find its
  height as a share of the picture, keep it in one variable, and position picture and data from it.
- **In an app, put the product's data and state inside the picture:** the last 14 days as 14 lit windows in the street,
  the oven's heat as the glow behind its door. The same data as a chart in a card lost. If the data changes
  and the picture does not, the picture is decoration.
- **Keep controls off the subject.** Place them over the emptiest band. Art never lies under a control and
  takes no pointer events.
- **A screen shown in a scene is the real screen,** rendered from the product's own HTML:
  `node <UC>/scripts/studio/screen.mjs PAGE.html OUT.png W H [SCALE]`.

## Colours from the picture

```bash
node <UC>/scripts/studio/palette.mjs IMAGE [--scheme dark|light] [--join bottom|top|left|right]
```

It prints ground, sunken, sheet, raised, ink and second ink as a dark and a light scheme, says which one the
picture asks for, and names an accent when the picture has one. The ground is the colour the picture has where
it meets the page. Paste the values.

- One accent may come from outside the picture. Give it one meaning, such as "now" or "yours".
- The main button is the lightest or the darkest colour of the world, never a new hue.
- Derive lines, wells and shadows from the ground ([light.md](light.md), Tokens from one ground colour).
- A foreign photograph (a user's, a partner's) is converted to the world's material before it is shown:
  graded to three palette colours, or printed in the page's ink ([photograph](recipes/photograph.md)).

In the kept designs measured, ground and sheet lay within ΔE 1.5 to 5 of a pixel in the picture. Killed
designs were not measured the same way. `[practice]`

## Words on the picture

- Darken only the band where the words sit, in the picture's own dark colour. Leave its light (the horizon,
  the window, the glow) at full strength from the first frame. `[practice]`
- `palette.mjs` gives the veil for each third of the picture. Above .60 the veil kills the picture: move the
  words, take another crop, or use the other ink.
- Measure, do not judge: `node <UC>/scripts/studio/contrast.mjs PAGE "SELECTOR"`, read at the worst 5% of
  pixels. A scrim at .62 looked fine and measured 3.9:1.
- Beside a strong picture start the headline at 56 to 72px on desktop (picked pages had 56 to 65; 72 is derived),
  weight about 500, tracking about -0.03em. Bigger only when the type itself is the picture. Plan the empty area for
  it in the first still.
- About 60 to 80 words on a phone's first screen (derived; kept screens of one app had 63 to 94), and one filled
  action.

## Across screens

- **One scene with states, not many pictures.** Keep the place and change the hour: dawn at home, night when
  empty, fog while waiting. Geometry, light direction and palette then agree for free.
- **Spend picture where there is feeling and withdraw it where people scan.** One kept app: 71% of the
  greeting, all of the recording screen, none of the list, 46% of the reading screen.
- **Phone and desktop are two crops.** Crop so the subject fills the phone's width, move the words from the
  side to the bottom, and turn the veil from sideways to upward.
- **A loud first screen is followed by a quiet one:** large plain text and space.

## Still or moving

Pre-render by default: a still, or a loop as a video. Make the finished state the base style and add animation
only where motion is allowed, so the reduced-motion still, the first frame and the loop seam are one picture.
One thing moves, it belongs to the picture, and it is slow. Go live (WebGL, a pointer effect) only when the
visitor turns or changes the thing: [techniques.md](techniques.md).

Compression brings banding back to a smooth sky or wall: [light.md](light.md), Grain and banding.

## When it fails

| What you see | Fix |
| --- | --- |
| A lovely picture, a generic app under it | They were made apart. Bleed the picture; ground, accent and shadow colour from it; one panel overlaps it |
| A stock photograph | Grade it, crop hard, join it at a line |
| Haze over everything, nothing sharp | One crisp silhouette and the full range from dark to light |
| A thin band of light in a black screen | Give the light half the screen |
| Thumbnails cropped so tight they are texture | Zoom out until the subject reads at 64px |
| The same crop on every screen | Change the light, the crop and the scale with the state |
| A prop or a costume stands in for the subject | Use the moment of use as the idea, not an old object |
| Extra ornament added to an approved screen | Deepen the lower screens; leave the approved one alone |

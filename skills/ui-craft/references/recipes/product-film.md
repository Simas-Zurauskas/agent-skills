# Product film

A short CSS loop that shows the product doing one useful thing, with one object that never leaves the screen.

Where: high pages and onboarding. Not on an everyday screen: a loop beside work is noise.

`<UC>` is the ui-craft skill folder.

## When it fits

The product's value is an action with a visible before and after. A receipt files itself beside its payment
and "3 left" becomes "2 left"; an order moves from the pass to the table; a booking drops into a free slot.
You have two true states of a real screen, one object that travels between them, and one sentence of cause
and result.

## When it does not

- The value is a place, an object or a feeling. Use a still.
- You would need more than about 40 moving parts, or 3D. Render a film of the real screen instead
  ([screen-in-a-room.md](screen-in-a-room.md)).
- There is no cause and result, only parts fading in.

## Build

1. Write the sentence, then the beats as percentages of one clock, before any CSS. The tested film, 9 s:

   | % of loop | Beat |
   | --- | --- |
   | 0 to 14 | Rest on the finished state: matched, 2 left |
   | 14 to 19 | The match is undone; the count rolls back to 3 |
   | 21 to 32 | The receipt arrives, large |
   | 35 to 46 | It is read: date, shop, total light up one by one |
   | 46 to 52 | The same total lights in the list |
   | 55 to 66 | The receipt flies into its row |
   | 66 to 73 | The row confirms; 3 becomes 2 |
   | 73 to 100 | Rest |

2. Build the finished state as the base style. It is the still, frame 0 and the loop seam.
3. Add every animation inside `prefers-reduced-motion: no-preference`, all on the same `--loop`.

```css
:root{--loop:9s;--in:cubic-bezier(.16,1,.3,1);--move:cubic-bezier(.65,0,.2,1);--out:cubic-bezier(.4,0,.9,.4)}
.film{container-type:inline-size;aspect-ratio:16/10;overflow:hidden;position:relative}
.stage{position:absolute;inset:0;font-size:calc(100cqw/120)}          /* 1em = 10px at 1200 wide: everything scales */
@container (max-width:600px){.stage{font-size:calc(100cqw/80)}}       /* phone: the camera moves closer */
.receipt{transform-origin:0 0;transform:scale(.1423)}                  /* base = parked in its row = the still */
@media (prefers-reduced-motion:no-preference){.receipt{animation:rc var(--loop) infinite}}
@keyframes rc{
  0%,14%{transform:scale(.1423);opacity:1;animation-timing-function:var(--out)}
  17%{transform:scale(.13);opacity:0;animation-timing-function:step-end}
  21%{transform:translate(6em,46em) rotate(11deg) scale(1);opacity:1;animation-timing-function:var(--in)}
  33%,54.5%{transform:translate(-.6em,-14em) rotate(3deg) scale(1);animation-timing-function:var(--move)}
  66%,100%{transform:scale(.1423);opacity:1}}
```

   Lay the travelling object out at full size and park it by scale, so it is sharp when large. Size everything
   in `em` inside the stage.
4. Give the film `role="img"` and an `aria-label` that tells the story in one sentence; hide the inside from
   assistive technology.
5. Look at it as stills, never from the code:

```bash
node <UC>/scripts/studio/frames.mjs film.html shots/f 1200 750 still,0,1500,2700,3600,4500,5700,6300 --sheet shots/film.png
```

## Values that worked

| What | Value |
| --- | --- |
| Loop | 9 s here; 11 to 12 s in two loops picked by the owner of a portfolio site |
| Rest | About a quarter of the loop, across the seam (2.5 to 2.7 s in the picked loops) |
| Entrance | 400 to 820 ms, `cubic-bezier(.05,.7,.1,1)` or `(.16,1,.3,1)` |
| Move on screen | 600 to 750 ms, `cubic-bezier(.65,0,.35,1)` |
| Exit | About .7 of the entrance, as one block, not a rewind |
| Stagger | 40 to 110 ms |
| Lifted object | Its shadow appears when it lifts: blur 1.7em, offset 2.2em, opacity .62 |
| Labels | Say what happened ("Matched", "3 passages found"), not what the part is ("Search") |
| Result text | Real type, at least 24px at full width |
| Limits | 40 animated elements or fewer; `transform` and `opacity` only |

## Still, no script, reduced motion

No script is needed. Under reduced motion nothing animates and the finished state shows. A loop longer than
5 s needs a visible pause control: a button that sets `animation-play-state:paused` on everything in the film.

## How it goes wrong

| Symptom | Fix |
| --- | --- |
| A slideshow: things fade in and out with no cause | One object carries the story; each change follows from the last |
| It feels nervous | Rest for a quarter of the loop; one main move at a time |
| Double exposures, labels at the wrong moment | An element had its own delay or duration. One clock, delays of 0, beats in percentages |
| Something is stuck hidden in the still | The base style was the hidden state. Base is finished; keyframes hide |
| Words too small on a phone | Bring the camera closer below 600px and re-aim it at the travelling object |
| Invented interface | Use the real screen's words and numbers; enlarge the one part that matters |

## Tested

One film (a receipt and a bank payment), viewed as frames at 1200 by 750 and at phone width in headless Chrome
on one Mac. Under reduced motion nothing moved and nothing was stuck hidden. Not through the
full floor check, and not watched on a phone. `[practice]`

# Page morph

The picture of the card a person pressed grows into the picture of the page it opens, across a real
navigation, in CSS.

Where: both. Lists that open into detail pages: products, trips, articles, people, recordings.

`<UC>` is the ui-craft skill folder.

## When it fits

A list item and its detail page share one picture or one object. The viewer should feel "this is
what I tapped" and find it again on the way back.

## When it does not

- The two pages share nothing visible. Morphing unlike things reads as an error; let the link just open.
- The picture would have to be squashed, or the title would fly across the picture.
- People open dozens of items a minute. Use no transition.

## Build

The transition is CSS; a short script names the card that was used. Without support the link simply opens.

```css
@view-transition{navigation:auto}
/* from: node <UC>/scripts/studio/spring.mjs --duration .45 --bounce 0 */
:root{--spring:cubic-bezier(.22,1,.36,1);--spring-t:.5s}
@supports (transition-timing-function:linear(0,1)){:root{--spring-t:.61s;--spring:linear(0,.01 1.8%,.041 3.8%,.1 6.3%,
  .225 10.5%,.432 17.3%,.553 21.8%,.654 26.3%,.736 30.8%,.807 35.8%,.866 41.3%,.913 47.8%,.95 55.8%,.977 66.5%,.993 83.5%,1)}}
::view-transition-group(*){animation-duration:var(--spring-t);animation-timing-function:var(--spring)}
/* the picture is cropped into its new shape, never squashed */
::view-transition-group(pic){overflow:clip;border-radius:22px;z-index:2}
::view-transition-image-pair(pic){isolation:auto}
::view-transition-old(pic),::view-transition-new(pic){width:100%;height:100%;object-fit:cover;mix-blend-mode:normal;animation:none;opacity:1}
:root:has(.list)::view-transition-new(pic){opacity:0}   /* back on the list page: hide the card's tighter crop, or the picture jumps in size */
/* everything else: the old page leaves first, the new arrives once the picture is on its way */
::view-transition-old(root){animation:out .14s linear both}
::view-transition-new(root){animation:in .24s .14s linear both}
/* a control that sits on the picture is lifted above it, or it vanishes and pops back */
.back{view-transition-name:back}::view-transition-group(back){z-index:4}
::view-transition-new(back):only-child{animation:in .2s .3s linear both}
@keyframes out{to{opacity:0}} @keyframes in{from{opacity:0}}
@media(prefers-reduced-motion:reduce){
  ::view-transition-group(*){animation-duration:.01s!important}
  ::view-transition-old(*),::view-transition-new(*){animation-duration:.15s!important;animation-delay:0s!important}}
```

The detail page's picture carries `view-transition-name:pic`. On the list, only the card that was used gets
the name, and only while the transition runs:

```js
const idOf = url => /(\w+)\.html/.exec(new URL(url).pathname)?.[1];     // fit this to your addresses
const mark = id => { const card = document.querySelector(`.card[data-id="${id}"]`); if (!card) return;
  card.querySelector('.pic').style.viewTransitionName = 'pic';
  return () => card.querySelector('.pic').style.viewTransitionName = ''; };
addEventListener('pageswap', e => { const to = e.activation?.entry?.url;            // leaving the list
  if (e.viewTransition && to && idOf(to) != null) { const undo = mark(idOf(to)); e.viewTransition.finished.finally(() => undo?.()); } });
addEventListener('pagereveal', e => { const from = navigation?.activation?.from?.url;   // coming back to it
  if (e.viewTransition && from && idOf(from) != null) { const undo = mark(idOf(from)); e.viewTransition.finished.finally(() => undo?.()); } });
```

```html
<script type="speculationrules">{"prerender":[{"where":{"href_matches":"/item/*"},"eagerness":"moderate"}]}</script>
```

The rules make the next page ready when the pointer rests on a card.

**A theme from the picture.** Register the hue and chroma as numbers and derive the page colours from them, so
the colour glides with the picture:

```css
@property --h{syntax:"<number>";inherits:true;initial-value:220}
@property --c{syntax:"<number>";inherits:true;initial-value:.02}
:root{--bg:oklch(.972 calc(var(--c)*.32) var(--h));--ink:oklch(.24 calc(var(--c)*1.1) var(--h));--btn:oklch(.33 calc(var(--c)*2.2) var(--h))}
```

## Values that worked

| What | Value |
| --- | --- |
| Duration | 610 ms in CSS, which looks finished at 450 ms. Keep it near .6 s |
| Old text out | 140 ms. New text in: 240 ms after a 140 ms wait |
| Named parts | One picture and at most one title, plus a control lying on the picture |
| Title | Travels only where its path is clear. On the phone layout it travels (below the picture to below the picture); on desktop it fades. CSS: `view-transition-name` on the title inside the phone media query, `height:100%;object-fit:contain;object-position:0 0` on its old and new pictures |
| Picture | The same file on both pages, `object-fit:cover` |
| Support, first versions | Page-to-page: Chrome 126, Safari 18.2, Firefox 162. Same-page: 111, 18, 144. Speculation rules: Chrome 109, Safari 27.3 |

Versions are from browser data packages read in December 2026, not from renders in those browsers. `[spec]`

## Still, no script, reduced motion

No support: an ordinary navigation. No script: no morph; the new picture is there at once and the rest fades.
Reduced motion: a 150 ms cross-fade with no travel.

## How it goes wrong

| Symptom | Fix |
| --- | --- |
| The title flies across the picture | Let it fade on that layout |
| Both pages show at once | Finish the old in .14 s, then start the new |
| Everything has a name | One picture, one title |
| The picture is squashed mid-way | `object-fit:cover` on old and new, `overflow:clip` on the group, their own animations off |
| The back button vanishes and pops back | Name it and raise its group above the picture |
| A fast second click sees a jump | An interrupted transition snaps to its end. Keep it short |

## Tested

One list of three walks and its detail pages, forward and back, at desktop and phone width and with reduced
motion, judged from frames. Headless Chrome 154, one Mac. Not rendered in Safari or Firefox: test there first.
One bus-booking product reports using it; its reported sales gain also includes faster responses.
`[practice]`

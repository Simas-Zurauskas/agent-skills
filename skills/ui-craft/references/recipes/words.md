# Words

A headline whose lines rise once on load, and one paragraph whose phrases light up in reading order as it
crosses the screen. CSS only.

Where: high pages only. A landing page, a story, a launch, an invitation.

## When it fits

The words are the content and the viewer should read them slowly: a short manifesto, a promise, the opening
of a story. One headline and one paragraph per page.

## When it does not

- Any everyday screen. People there scan, and text that arrives late is in their way.
- Long copy. Past about five phrases the reader is waiting for the scroll.
- Over a film or another moving picture. Two moving things compete.

## Build

**The headline.** Each line is a mask and the words inside rise once. The text stays whole in the page, with
the full sentence as the heading's label.

```html
<h1 aria-label="Sleep through the border"><span class="ln"><span>Sleep through</span></span>
  <span class="ln"><span>the border</span></span></h1>
```

```css
.ln{display:block;overflow:clip;overflow-clip-margin:.02em;padding-block:.02em .2em;margin-bottom:-.2em}   /* room for g and p */
.ln>span{display:block}
@media(prefers-reduced-motion:no-preference){
  .ln>span{animation:rise .85s var(--e) both}
  .ln:nth-child(2)>span{animation-delay:.09s}
  @keyframes rise{from{transform:translateY(108%)}}
  .hero img{animation:settle 1.6s cubic-bezier(.2,.7,.2,1) both}   /* optional: the picture settles as the words rise */
  @keyframes settle{from{transform:scale(1.045)}}
}
```

`--e` is the `linear()` curve from `node <UC>/scripts/studio/spring.mjs --duration .45 --bounce 0` (`<UC>` is
the ui-craft skill folder). Break the lines yourself, by sense. Lines
broken by the browser cannot be masked one by one without script.

**The paragraph.** Wrap each phrase and number it. The phrases start dim and reach full colour in order while
the paragraph crosses the middle of the screen.

```html
<p><span style="--i:0">You board after dinner.</span> <span style="--i:1">The steward takes your passport,</span>
  <span style="--i:2">the lights go down at eleven,</span> <span style="--i:3">and in the morning there are mountains</span>
  <span style="--i:4">where the city was.</span></p>
```

```css
@media(prefers-reduced-motion:no-preference){
  @supports(animation-timeline:view()){
    .body p{view-timeline:--p block}
    .body p span{animation:lit linear both;animation-timeline:--p;
      animation-range:cover calc(28% + var(--i)*8%) cover calc(38% + var(--i)*8%)}
    @keyframes lit{from{color:#8d989a}to{color:#eef0ec}}
  }
}
```

Everything is inside the media and support queries, so the base state is ordinary, fully lit text.

## Values that worked

| What | Value |
| --- | --- |
| Rise | .85 s on the spring curve, from 108% below; second line .09 s later |
| Line mask | `overflow:clip` with .2em of room below, taken back by a negative margin |
| Phrase range | Starts at 28% of the paragraph's crossing, 8% apart, each 10% long |
| Phrases | Five, of four to seven words |
| Dim colour | `#8d989a` on `#0e1316`: still above text contrast |
| Space below | About 60svh of page after the paragraph |
| Headline | 44 to 112 px, weight 360, tracking -.03em, `text-wrap:balance` |
| Paragraph | 27 to 50 px, line height 1.28, at most 22em wide, `text-wrap:pretty` |
| Typeface | One with optical sizes, `font-optical-sizing:auto`, so the headline gets the fine cut and the text the sturdy one |
| Scroll-driven animation, first versions | Chrome 115, Safari 26, Firefox 159 `[spec]` |

## Still, no script, reduced motion

There is no script. Without scroll-driven animation the paragraph is fully lit and the headline still rises.
Reduced motion: nothing moves and all text is lit.

## How it goes wrong

| Symptom | Fix |
| --- | --- |
| Letters split one by one | One accessibility writer reports that some screen readers read the pieces. Split lines and phrases only, and label the heading `[practice]` |
| The paragraph never finishes lighting | Near the page's end there was no scroll left. Leave about 60svh below it |
| Dim text too faint | The dim state must still meet text contrast. Measure it |
| Descenders cut off | Padding below the line inside the mask |
| The headline is blank for a moment on a slow load | Keep the delay short and the animation in CSS, so it starts with first paint |

## Tested

One night-train page: load, scroll, phone and desktop width, reduced motion, judged from frames. Headless
Chrome 154 on one Mac. Not rendered in Safari or Firefox, not read with a screen reader, and only in English
and a serif face. `[practice]`

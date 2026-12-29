# HTML email

Building an email that survives the clients people read it in. Contrast thresholds are in ([floor.md](floor.md),
Seeing and reading); choosing the palette is in ([colour.md](colour.md), From the subject).

Contents: build · colour under dark mode · accessibility · test.

## Build

- **Lay out with tables, and put `role="presentation"` on every layout table.** Tables are meant for data; the role
  reduces the harm of using them for layout in some clients. `[practice]`
- **Inline the CSS.** Some clients strip `<style>` blocks; the Gmail app does for non-Google accounts. `[practice]`
- **Keep the width at about 600 to 640px.** `[practice]`
- **Give the email a real `h1` and a `<title>`.** Headings are one of the main ways screen-reader users find their
  way through an email. `[practice]`
- **Set `lang` and `dir` on `<html>` and again on each direct child of `<body>`.** Several clients remove the `lang`
  on `<html>`, and without `dir` the email inherits the direction of the reader's client, so a left-to-right email
  breaks for a reader whose client is set to a right-to-left language. `[practice]`
- **Alt text on informative images, `alt=""` on decorative ones.** A linked image is never decorative: its alt text
  describes the image and where the link goes. `[practice]`
- **Link text names the destination,** never "click here". `[practice]`
- **Build for two Outlooks.** Classic Outlook on Windows renders with Word; new Outlook renders with Chromium
  (WebView2). Classic Outlook gets security updates through at least 2029 (a secondary source, 2026-05). Keep table
  layout, VML background images and `<!--[if mso]>` comments for classic Outlook, and test new Outlook as a separate
  client. `[practice]`
- **Keep the HTML under about 100 KB.** Gmail clips messages over about 102 KB behind "View entire message", which
  usually hides the unsubscribe link. Senders measured the limit; Google does not document it. `[practice]`

## Colour under dark mode

Clients do one of three things to an email in dark mode:

| What the client does | Clients |
| --- | --- |
| Nothing: the email renders as written, inside a dark app | Apple Mail without the opt-in below, Gmail on desktop web, Yahoo Mail, AOL |
| Partial inversion: light backgrounds go dark, dark text goes light, elements that are already dark stay | Outlook.com, new Outlook, Outlook mobile, the Gmail app on Android |
| Full inversion: every colour is rewritten, dark backgrounds and button fills included, and none can be targeted | Classic Outlook on Windows, Windows Mail, the Gmail app on iOS |

`[practice]` from Courier's test on nine targets (2026-08-21), agreeing with Litmus's support chart (2025-02).
Sources classify the Gmail app on Android differently, and clients change without notice.

- **Design one palette that reads correctly in all three.** Gmail supports none of `prefers-color-scheme`,
  `color-scheme` or `light-dark()`, and classic Outlook recolours the email after your CSS has applied. `[practice]`
- **Carry no meaning in a dark band on a light page.** Partial inversion leaves the dark band alone and darkens the
  page around it, so the band disappears. `[practice]`
- **Put the logo on its own opaque tile or give it a light keyline.** Dark ink on a transparent image vanishes on a
  dark background, and clients do not reliably recolour image pixels. `[practice]`
- **Check button and text contrast after inversion, not only as designed.** In one test, a headline in `#111111` on
  a brand red (4.65:1) became white on the same red (4.07:1) in the Gmail app on Android. `[measured]` (Courier, one
  test)
- **Design a separate dark version for Apple Mail.** Opt in with `color-scheme: light dark`, without which Apple
  Mail applies none of the `prefers-color-scheme` styles. Inside the dark block use `#fffffe` for white, because
  Apple Mail ignores `#ffffff` there. `[practice]`

## Accessibility

Of 376,348 emails analysed, collected from May 2025 to May 2026, 99.88% had serious or critical issues (Email Markup
Consortium, 2026 report). The most common follow; a line in Build fixes each except contrast, which is in Colour
under dark mode and ([floor.md](floor.md), Seeing and reading). `[measured]`

No `dir` (97.41% of emails) or `lang` (95.66%) on the body's content; layout tables without `role="presentation"` or
`role="none"` (83.78%); no `h1` (74.23%); links without discernible text (71.23%); no `lang` on `<html>` (62.16%);
insufficient colour contrast (58.48%); images without alt text (47.88%); no `<title>` (45.21%).

`scripts/email.mjs` checks the file for all of these except contrast, which needs a render, before any client test.

## Test

- **Test in Apple Mail on iOS (light and dark), the Gmail apps on iOS and Android, classic Outlook and new
  Outlook.** A browser preview is not a test: generated email code that "looks flawless in a preview" can fall apart
  in Outlook, the Gmail app or dark mode (Litmus, 2026). `[practice]`
- **Say in the report which of these clients were not tested.** `[practice]`
- **Weight the tests toward Apple Mail and Gmail, which open most mail; the shares swing by month.** One analytics
  product counted Apple at 75.84%, Gmail 17.02% and Outlook 3.49% of 1.7 billion opens in October 2026, and Apple at
  62.26% in July. Apple's figure includes Mail Privacy Protection opens, which are not reliable. `[measured]`

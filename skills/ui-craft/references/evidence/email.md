# Evidence for email.md

One row per sourced claim in [../email.md](../email.md), in the order the claims appear. "Saved copy" is a path
relative to the research archive, which is not part of this repository. All saved copies were fetched on
2026-12-12.

## Build

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Table layout, `role="presentation"` on every layout table, inline CSS, width about 600–640px, real `h1`, `<title>`, `lang` and `dir`, alt on informative images and `alt=""` on decorative ones, link text that names the destination | practice | The research note's build method, assembled from the sources below | Note 07, method M7 | 07 M7 | `07-ux-evidence-floor.md` (section 3, M7) |
| Tables should only display data; `role="presentation"` or `role="none"` on layout tables reduces the accessibility harm in some clients | practice | Consortium's own fix guidance in its report | Email Markup Consortium, "Accessibility Report 2026", 2026-05, https://emailmarkup.org/en/reports/accessibility/2026 | 07 EMC26 | `sources/G/emc-email-accessibility-2026.md` |
| The Gmail app with a non-Google account strips `<style>` elements | practice | Courier's tests and cited bug reports | Courier, "Dark mode email design: a primer for every major email client", 2026-08-21, https://www.courier.com/blog/dark-mode-email-design | 07 COUR-DM | `sources/G/courier-dark-mode-2026.md` |
| Headings are one of the main ways screen-reader users navigate; an `h1` lets them find the content (a short, SMS-like email may not need one, so the report rates it mild) | practice | Same report | Email Markup Consortium, 2026 report | 07 EMC26 | `sources/G/emc-email-accessibility-2026.md` |
| Several clients remove `lang` from `<html>`, so set it on the body's direct children too; without `dir`, content inherits the client's direction, which breaks a left-to-right email in a right-to-left client | practice | Same report, "Why it's needed" for issues 1 and 2 | Email Markup Consortium, 2026 report | 07 EMC26 | `sources/G/emc-email-accessibility-2026.md` |
| A linked image is functional, not decorative, and needs alt text describing the image and the link's destination | practice | Same report, issue 5 | Email Markup Consortium, 2026 report | 07 EMC26 | `sources/G/emc-email-accessibility-2026.md` |
| Classic Outlook renders with Word, new Outlook with WebView2 (Chromium); enterprise opt-out phase moved from April 2026 to March 2027 (notice MC949965); Microsoft's "current commitment" is security updates for classic Outlook through at least 2029 (not tied to MC949965 in the source) | practice | Secondary source citing Microsoft's admin-centre notice | Postdrop, "Outlook 2026–2029: The Real Migration Timeline", 2026-05-27, https://blog.postdrop.io/post/outlook-migration-timeline-2026-2029-what-email-developers-need-to-know | 07 PD-OUT | `sources/G/postdrop-outlook-timeline.md` |
| Keep VML background images, `<!--[if mso]>` comments and table layouts; test both renderers in parallel | practice | Same | Same | 07 PD-OUT | `sources/G/postdrop-outlook-timeline.md` |
| Gmail clips HTML over about 102 KB behind "[Message clipped] View entire message", usually hiding the unsubscribe link; "Gmail doesn't document the number; senders have measured it" | practice | A tool vendor's help page | Letterhead, "Gmail clipping checker", live page, https://www.tryletterhead.com/tools/gmail-clipping-checker.html | 07 LH-CLIP | `sources/G/gmail-clipping-letterhead.md` |

## Colour under dark mode

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Three behaviours. No change: Apple Mail (without dark styles), Gmail desktop web, Yahoo Mail, AOL. Partial inversion: Outlook.com, new Outlook, Outlook mobile, Gmail app on Android. Full inversion: classic Outlook on Windows, Windows Mail, Gmail app on iOS | practice | One run across nine targets, each in light and dark | Courier, 2026-08-21 | 07 COUR-DM | `sources/G/courier-dark-mode-2026.md` |
| No color change, partial color invert and full color invert; full-invert clients allow no dark-mode targeting | practice | Litmus's own client tests, support chart as of 2025-02; Litmus describes other makers' clients, not its own product, so not vendor | Litmus, "Ultimate Guide to Dark Mode", https://www.litmus.com/blog/the-ultimate-guide-to-dark-mode-for-email-marketers | 07 LIT-DM | `sources/G/litmus-dark-mode-guide.md` |
| Litmus and Email on Acid classify the Gmail app on Android differently | practice | Courier's support table | Courier, 2026-08-21 | 07 COUR-DM | `sources/G/courier-dark-mode-2026.md` |
| Of Apple Mail, Gmail and Outlook, "Apple Mail is the only one where dark mode is a design decision you make"; Gmail supports none of `prefers-color-scheme`, `color-scheme` or `light-dark()` | practice | Courier, citing Can I Email. The same page says Outlook.com, new Outlook and Outlook mobile read `prefers-color-scheme` and `[data-ogsc]`, so "only Apple Mail" holds for the three families, not for every client | Courier, 2026-08-21 | 07 COUR-DM | `sources/G/courier-dark-mode-2026.md` |
| Classic Outlook recolours after the email's CSS; Microsoft says no supported way stops it | practice | Courier, citing a Microsoft Q&A answer | Courier, 2026-08-21 | 07 COUR-DM | `sources/G/courier-dark-mode-2026.md` |
| A near-black `#111111` header bar vanished on the dark page because partial inversion leaves already-dark elements alone | measured | One test, Gmail app on Android | Courier, 2026-08-21 | 07 COUR-DM | `sources/G/courier-dark-mode-2026.md` |
| Dark ink on transparent PNG logos disappears; clients do not reliably recolour image pixels; use an opaque plate, a light stroke or two swapped files | practice | Courier's recommendations | Courier, 2026-08-21 | 07 COUR-DM | `sources/G/courier-dark-mode-2026.md` |
| A headline ("MEAT") in `#111111` on a brand red, 4.65:1, became white on the same red, 4.07:1 | measured | One test, Gmail app on Android, partial inversion | Courier, 2026-08-21 | 07 COUR-DM | `sources/G/courier-dark-mode-2026.md` |
| Apple Mail needs the `color-scheme` CSS property (Mail 13 and later; the `supported-color-schemes` meta on Mail 12) before `prefers-color-scheme` styles apply | practice | Courier, citing email-bugs #104 | Courier, 2026-08-21 | 07 COUR-DM | `sources/G/courier-dark-mode-2026.md` |
| Apple Mail ignores `background-color: #ffffff` inside a `prefers-color-scheme` block and accepts `#fffffe` | practice | Courier, citing email-bugs #65 | Courier, 2026-08-21 | 07 COUR-DM | `sources/G/courier-dark-mode-2026.md` |

## Accessibility

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| 99.88% of 376,348 emails analysed had "Serious" or "Critical" issues | measured | 376,404 emails collected May 2025 to May 2026, 376,348 analysed, multiple industries and languages; the report was last modified 2026-05-21 | Email Markup Consortium, "Accessibility Report 2026", 2026-05, https://emailmarkup.org/en/reports/accessibility/2026 | 07 EMC26 | `sources/G/emc-email-accessibility-2026.md` |
| No `dir` on body content 97.41%; no `lang` on body content 95.66%; layout tables without `role` 83.78%; no `h1` 74.23%; links without discernible text 71.23%; no `lang` on `<html>` 62.16%; insufficient contrast 58.48%; images without alt 47.88%; no `<title>` 45.21% | measured | Same set, the report's top issues | Same | 07 EMC26 | `sources/G/emc-email-accessibility-2026.md` |

## Test

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Test rows: Apple Mail iOS (light and dark), Gmail iOS and Android apps, classic Outlook (Word), new Outlook (WebView2); a browser preview is not a test | practice | The research note's test method | Note 07, method M7 | 07 M7 | `07-ux-evidence-floor.md` (section 3, M7) |
| AI-generated email code that "looks flawless in a preview can fall apart in Outlook, Gmail app, or dark mode environments" | practice | Litmus's recap of its own conference | Litmus, "Where is email headed in 2026? Litmus Live recap", 2026-03-20, https://www.litmus.com/blog/where-is-email-marketing-headed-in-2026-takeaways-from-litmus-live | 07 LIT-LIVE | `sources/G/litmus-live-2026-recap.md` |
| October 2026: Apple 75.84%, Gmail 17.02%, Outlook 3.49% of opens, from over 1.7 billion opens; Mail Privacy Protection opens are counted as Apple and are "not considered reliable opens" | measured | Litmus's own analytics product, opens only | Litmus, "Email Client Market Share", October 2026 report, https://www.litmus.com/email-client-market-share | 07 LIT-SHARE | `sources/G/litmus-market-share.md` |
| July 2026: Apple 62.26%, Gmail 27.03%, Outlook 5.83% | measured | Litmus's July 2026 report, as quoted by Courier | Courier, 2026-08-21 | 07 COUR-DM | `sources/G/courier-dark-mode-2026.md` |

## Derived numbers

- "Under about 100 KB" leaves a margin below Gmail's measured clipping point of about 102 KB.

## Left out

- Courier's advice to set an explicit background on every container and never ship `#000000` (use `#0e0e0e` to
  `#16181d`): not in the plan for this file.
- Gmail lightening already-dark emails and filtering PNG artwork (Courier, citing email-bugs #68): supports the
  palette rule but is not written as its own rule.
- Can I Email's 41.86% estimated support for `prefers-color-scheme` (07 CIE-PCS): the client table says more.
- Apple Mail on macOS supporting 34 of the consortium's 37 accessibility features (07 EMC26): not a builder's
  decision.
- The blend-mode fix for Gmail's dark mode (Courier): works only for white text and Google accounts.

## Carried from v4

None. v4 had no email reference; its SKILL.md named campaign emails as a surface without rules for them.

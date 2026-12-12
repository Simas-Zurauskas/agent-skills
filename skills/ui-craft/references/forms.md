# Forms

How a form is designed: how many fields, in what order, when to validate, how errors are worded, signing in,
and the actions a form ends in. The requirements every form must meet (visible labels, `type`, `inputmode` and
`autocomplete`, 16px inputs on phones, focus on the first error, typed values kept, the sign-in criteria)
are in ([floor.md](floor.md), Forms).

Contents: fewer fields · layout and order · validation timing · error wording · signing in · actions.

## Fewer fields

- **Count fields, not steps.** The number of fields people must handle matters more than the number of steps
  (Baymard). Most checkouts need about 8 fields.
  US checkouts show 23.48 form elements by default (14.88 of them fields), while Baymard's testing found an ideal
  flow can be as short as 12 to 14 elements, 7 to 8 of them fields (2026-10). `[measured]`
- **One "Full name" field.** In Baymard's testing 42% of participants typed their full name into "First name" at
  least once. `[measured]`
- **"Address line 2" and the coupon field sit behind a link.** 30% of participants stalled at an open "Address
  line 2"; at an open coupon field some stopped to consider it and a handful left the site to search for a code.
  `[measured]`
- **A guest path, and the total early.** Among US shoppers who abandoned a cart for a reason other than browsing,
  18% left because the site wanted an account, 17% because checkout was too long or complicated, and 12% because
  they could not see the total cost up front (Baymard, 2026-10). `[measured]`

## Layout and order

- **One column.** NN/g reports that single-column forms outperform multi-column ones for completion. In
  multi-column layouts the tab order can feel unpredictable, screen readers may read fields in another order than
  the layout shows, and magnifier users can miss fields outside their view (NN/g, 2025). `[practice]`
- **Mark required fields with an asterisk and optional ones with the word "optional".** Without the second,
  many people feel obliged to answer. `[practice]`
- **Easy, familiar questions first** (name, email); sensitive ones later. `[practice]`
- **Say up front what the person will need and how long it takes,** for long or multi-page forms. `[practice]`
- **Buttons and fields share one height;** when one changes, change the other, or the form misaligns (shadcn's
  design-system guidance). `[vendor]`
- **Never block paste in any field.** In sign-in fields it is also a WCAG requirement ([floor.md](floor.md),
  Forms). `[practice]`

## Validation timing

- **Validate a field when the person leaves it,** never on focus and never while they are still typing. An error
  shown before someone has finished feels hostile; one participant said the form was "yelling at me".
  `[measured]`
- **Once a field shows an error, re-check it on every keystroke** and clear the error the moment the value is
  valid. People stare at the message waiting for it to go; one that stays until they leave the field makes them
  think their correct input is still wrong. `[measured]`
- **Show a check mark on fields that pass.** Baymard recommends it for all fields: it confirms progress and
  removes the need to review the form before submitting. `[measured]`
- **Inline validation does not replace errors on submit.** On submit, show every remaining error at once.
  `[measured]` Focus and kept values: ([floor.md](floor.md), Forms).
- Source of this section: Baymard's usability testing of inline validation (2024), in which 31% of sites had
  none, and NN/g's error-message guidelines (2023), which call premature errors a hostile pattern.

## Error wording

- **Word the fix, not the fault:** "Enter a date after 1 March", not "Invalid date". `[practice]`
- **No "invalid", "illegal" or "incorrect".** They blame the person. `[practice]`
- **No apology and no error code** in the message. `[practice]`
- **Offer the likely correction as a choice:** when city and postcode disagree, a button for the city that
  matches the postcode. `[practice]`
- **Text, colour and an icon together,** next to the field, never colour alone. `[practice]`
- Source: NN/g's error-message guidelines (2023). Tone and wording in general: ([language.md](language.md),
  Words).

## Signing in

This is the design side of the sign-in requirements in ([floor.md](floor.md), Forms).

- **A way to show the password.** In Baymard's 2026 testing a participant who reset her password could not
  verify the new one, because the field showed it only masked. `[measured]` qualitative. W3C's guidance on
  accessible authentication also names an optional show-password control as a help. `[spec]`
- **Two-factor sign-in offered as an option.** 60% of Baymard's 2026 test participants appreciated being able to
  turn it on. `[measured]` qualitative.
- **Passkeys where possible.** WebAuthn sign-in passes WCAG 2.2's accessible-authentication criterion with no
  memory test. `[spec]`

## Actions

- **Destructive actions are named verb plus noun** ("Delete invitation"), never "Confirm", "OK" or a bare verb
  (Vercel's product-design skill). `[vendor]` They are confirmed, or undoable where the system can honestly
  support undo. `[practice]`
- **A form with nothing behind it does not promise a reply or a delivery** nobody has set up. `[practice]`
- Long labels on buttons and fields: ([language.md](language.md), The long-label pass).

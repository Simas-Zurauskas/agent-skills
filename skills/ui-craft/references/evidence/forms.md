# Evidence for forms.md

One row per sourced claim, in the order the claims appear in `references/forms.md`. "Note and key" names the
research note in `references/research/2026-12/` and the source's key in it. "Saved copy" is a path in the research
archive, which is not part of the repository. Rules carried from version 4 are listed under "Carried from v4".

## Fewer fields

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| "The length of checkout in steps has less impact on overall checkout performance than the total number of form fields users must manage" | measured | Baymard large-scale checkout testing and benchmark | Baymard, "5 ways to minimise form fields in checkout", 2024-06-26 (quant reference March 2026), https://baymard.com/research-articles/checkout-flow-average-form-fields | 07 BAY-FIELDS | `sources/G/baymard-checkout-form-fields.md` |
| Most sites need only 8 form fields for checkout; the 2024 average was 11.3 fields over 5.1 steps (11.8 in 2021, 12.7 in 2019) | measured | As above | As above | 07 BAY-FIELDS | `sources/G/baymard-checkout-form-fields.md` |
| Average US checkout shows 23.48 form elements by default (14.88 fields); an ideal flow "can be as short as 12-14 form elements (7-8 if only counting the form fields)" | measured | Baymard checkout benchmark database, US checkouts | Baymard, "Cart abandonment rate: 50 statistics", 2026-10-28, https://baymard.com/blog/cart-abandonment-rate | 07 BAY-CART | `sources/G/baymard-cart-abandonment-2026.md` |
| 42% of participants typed their full name into "First Name" at least once; 89% of sites have more than one name field | measured | Baymard usability testing and benchmark | Baymard, 2024-06-26, URL above | 07 BAY-FIELDS | `sources/G/baymard-checkout-form-fields.md` |
| 30% of participants stopped at "Address Line 2"; hide it behind a link (75% of sites don't) | measured | As above | As above | 07 BAY-FIELDS | `sources/G/baymard-checkout-form-fields.md` |
| At a coupon field a subgroup came to a full stop and "a handful of participants left the site to search for promo codes"; hide it behind a link (35% of sites with the field show it by default) | measured | As above | As above | 07 BAY-FIELDS | `sources/G/baymard-checkout-form-fields.md` |
| Abandonment reasons, excluding "just browsing": site wanted an account 18%, too long or complicated checkout 17%, could not see or calculate the total up front 12% (also extra costs 40%, slow delivery 20%) | measured | Baymard quantitative study of US online shoppers | Baymard, 2026-10-28, URL above | 07 BAY-CART | `sources/G/baymard-cart-abandonment-2026.md` |

## Layout and order

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| "Research consistently shows that single-column layouts outperform multicolumn designs for form-completion rates"; multi-column layouts make tab order unpredictable and screen readers and magnifiers miss fields | practice | NN/g guidance citing research it does not detail | NN/g, "4 principles to reduce cognitive load in forms", 2025-07-18, https://www.nngroup.com/articles/4-principles-reduce-cognitive-load/ | 07 NNG-FORMS | `sources/G/nng-forms-cognitive-load-2025.md` |
| Asterisk on required fields and explicitly mark optional ones; "When marking is not clear enough, many people feel obligated to answer optional questions" | practice | As above | As above | 07 NNG-FORMS | `sources/G/nng-forms-cognitive-load-2025.md` |
| Start with easy, familiar information (name, email); less sensitive before more personal details | practice | As above | As above | 07 NNG-FORMS | `sources/G/nng-forms-cognitive-load-2025.md` |
| For long, multipage forms, say up front what information is required and the time commitment | practice | As above | As above | 07 NNG-FORMS | `sources/G/nng-forms-cognitive-load-2025.md` |
| "When the button height changes, change the field controls to match, or forms misalign" | vendor | shadcn's skill for building a design system from a DESIGN.md | shadcn, skill: design system, 2026-12, https://github.com/shadcn-ui/ui/blob/main/skills/shadcn/design-system.md | 06 H4 | `sources/F/shadcn-skill-design-system.md` |

## Validation timing

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Avoid premature validation; check a field when the user leaves it (for example `onblur`); a participant felt the form was "yelling at me" | measured | Baymard usability testing of inline validation | Baymard, "Usability testing of inline form validation", 2024-01-09, https://baymard.com/research-articles/inline-form-validation | 07 BAY-INLINE | `sources/G/baymard-inline-validation.md` |
| Once an error shows, re-check on keystrokes and remove it the moment the input is valid; users otherwise misread a corrected input as still wrong | measured | As above | As above | 07 BAY-INLINE | `sources/G/baymard-inline-validation.md` |
| Use positive inline validation for all fields: it removes cognitive load and the need to review the form before submitting | measured | As above. Note 07's method M4 limits the check mark to error-prone fields; the source recommends it for all fields, and the reference follows the source | As above | 07 BAY-INLINE | `sources/G/baymard-inline-validation.md` |
| Inline validation "does not entirely replace" submit-time errors | measured | As above | As above | 07 BAY-INLINE | `sources/G/baymard-inline-validation.md` |
| 31% of sites have no inline validation | measured | Baymard benchmark | As above | 07 BAY-INLINE | `sources/G/baymard-inline-validation.md` |
| Presenting errors too early is a "hostile pattern" | practice | NN/g guidelines | NN/g, "Error-message guidelines", 2023-05-15, https://www.nngroup.com/articles/error-message-guidelines/ | 07 NNG-ERR | `sources/G/nng-error-message-guidelines.md` |

## Error wording

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| Offer constructive advice: state a remedy, not only the problem. The example "Enter a date after 1 March" is the research note's (method M4) | practice | NN/g guidelines | NN/g, "Error-message guidelines", 2023-05-15, URL above | 07 NNG-ERR, M4 | `sources/G/nng-error-message-guidelines.md` |
| Don't use phrasing that blames users, "such as invalid, illegal, or incorrect" | practice | As above | As above | 07 NNG-ERR | `sources/G/nng-error-message-guidelines.md` |
| Guess the correct action and let users pick it; instead of "City and ZIP code don't match", a button for the city that matches the ZIP code | practice | As above | As above | 07 NNG-ERR | `sources/G/nng-error-message-guidelines.md` |
| Redundant indicators (red text, highlighting, iconography); "never use exclusively color or animation to indicate errors"; place errors close to the source | practice | As above | As above | 07 NNG-ERR | `sources/G/nng-error-message-guidelines.md` |

## Signing in

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| A participant reset her password but could not verify the new one "because it was also only displayed as masked" | measured | Baymard qualitative usability testing, accounts and self-service, 2026 | Baymard, "Accounts and self-service UX research 2026", 2026-09-09, https://baymard.com/research-articles/accounts-and-self-service-ux-research-2026 | 07 BAY-ACCT | `sources/G/baymard-accounts-selfservice-2026.md` |
| "Providing a feature to optionally show a password can improve the chance of success for some people with cognitive disabilities" | spec | W3C Understanding document for WCAG 2.2 SC 3.3.8 | W3C, "Understanding SC 3.3.8 Accessible Authentication (Minimum)", live, https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html | 07 W3C-AUTH | `sources/G/w3c-understanding-accessible-auth.md` |
| 60% appreciated being able to activate two-factor authentication | measured | Baymard qualitative testing, 2026 | Baymard, 2026-09-09, URL above | 07 BAY-ACCT | `sources/G/baymard-accounts-selfservice-2026.md` |
| A site using WebAuthn, so the user authenticates with their device, is an example that passes 3.3.8 | spec | W3C Understanding document | W3C, URL above | 07 W3C-AUTH | `sources/G/w3c-understanding-accessible-auth.md` |

## Actions

| Claim (with its exact figure) | Mark | Scope | Source: title, date, URL | Note and key | Saved copy |
| --- | --- | --- | --- | --- | --- |
| `rule/destructive-names-action`: "Destructive CTAs follow Verb + Noun. Never use Confirm, OK, or a bare verb"; "Make destructive actions proportional to impact and provide undo when the system can honestly support it". The confirm half of "confirmed or undoable" is carried from v4 (see below), not from this source | vendor | Vercel's in-repo product-design skill, described by Vercel | Vercel, "Teaching agents product design at Vercel", 2026-06-25, https://vercel.com/blog/teaching-agents-product-design-at-vercel | 04 D-21 | `sources/D/vercel-teaching-agents-product-design.md` |

## Derived numbers

None. Every figure in `forms.md` is quoted from its source.

## Left out

- The 70.22% average cart abandonment across 50 studies, and extra costs (40%) and slow delivery (20%) as
  reasons: true, but outside what a form's designer controls.
- Baymard's option to validate fixed-length fields (postcodes, card numbers) once the full length is typed: a
  refinement the plan did not carry.
- NN/g's advice to think twice before adding optional questions, progressive disclosure and "one thing per page":
  not in the plan for this file.
- NN/g's advice to write at a 6th to 8th grade level for forms: the reading-level rule lives in `expressive.md`
  and general wording in `language.md`.
- Baymard's finding that 81% save card details in accounts: no design rule follows from it here.
- Placeholder-only labels (53% of desktop and 55% of mobile inputs) and the sign-in `autocomplete` tokens: owned
  by `floor.md`, Forms.

## Carried from v4

| Rule | Source in v4 | Evidence |
| --- | --- | --- |
| Few fields, one column | `floor.md`, Forms | v4 practice, now backed by BAY-FIELDS and NNG-FORMS above |
| Errors next to the field, in plain words, saying how to fix it; let people submit and show what is wrong | `floor.md`, States and Forms | v4 practice, now backed by NNG-ERR and BAY-INLINE above |
| Destructive actions are named for what they do and are confirmed or undoable | `floor.md`, States | v4 practice, now backed by D-21 above |
| A form with nothing behind it does not promise a reply or a delivery | `SKILL.md`, the loop | v4 practice |
| Errors state the problem and the way out, without apology and without codes (Error wording) | `references/craft.md`, Words | v4 practice |
| Never block paste in any field (Layout and order); floor.md keeps the sign-in case under WCAG 3.3.8 | `floor.md`, Forms ("Never block paste") | v4 practice; floor.md states paste only for sign-in, so the general rule lives here |

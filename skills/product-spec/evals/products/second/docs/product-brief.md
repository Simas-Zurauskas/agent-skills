# Sheave: product brief for Penhallow Lifts

Imogen Varley, Cobalt Yard, 5 October 2026

## Why we are building this

Penhallow Lifts looks after 640 lifts in 410 buildings from three depots: Carrow, Stainford and Westmere. It has 22 field engineers, 5 dispatchers and about 90 fault reports a week, all held together by two phone lines, a whiteboard and a carbon-paper job pad. Bryn Castellan, the operations director, cannot show a customer how fast his people got to them last month. Two housing customers have asked him for exactly that.

Sheave replaces the whiteboard and the pad. Building managers report faults on a web page, dispatchers run the day from one board, engineers record the visit on their phone, and accounts gets a file it can invoice from. The engineer's side is an Android app, because Penhallow gives every engineer the same Android phone. Everyone else uses a browser.

Reporting a fault has to be painless, even for someone who has never seen the site before.

## What version 1 covers

1. Reporting a fault
2. Priorities and response times
3. The dispatch board and on-call
4. The visit on the engineer's phone
5. Planned maintenance and inspections
6. Parts
7. Certificates
8. The hand-off to accounts

Saskia is working through dispatch, on-call and planned work with Penhallow, so I only touch them here. The rest of this brief is the rules I care most about.

## Reporting a fault

- An office admin at Penhallow invites the building managers. A building can have several, and one person can look after several buildings. The invite link works for 7 days.
- A building manager sees only the buildings they were invited to, and only lifts that are under contract with Penhallow.
- A report says which lift it is, what is wrong (picked from a list of 9 symptoms), whether anyone is stuck inside, and anything else in up to 500 characters of free text.
- If someone is stuck, the form stops there. It shows Penhallow's 24-hour phone number in large type and logs a P1 job from what has been filled in so far.
- Every job gets a number: SH- and five digits. Numbers are never reused.
- A building manager can cancel their own report until an engineer has set off. After that they have to ring the desk.

## Priorities and response times

Sheave works out a suggested priority from the answers on the form.

| Priority | When | Target to arrive | Clock runs |
| --- | --- | --- | --- |
| P1 | Someone is stuck, or the lift is dangerous | 45 minutes | Day and night |
| P2 | The building's only working lift is out of service | 4 hours | Day and night |
| P3 | A lift is out of service but another one in the building works | 8 working hours | Working hours |
| P4 | The lift runs but something is wrong with it | 3 working days | Working hours |

The clock starts when the report is sent. For P3 and P4 it counts working hours only, which are 08:00 to 18:00, Monday to Friday, leaving out bank holidays.

Nobody is at the dispatch desk between 19:00 and 07:00, and a P1 or P2 that comes in during those hours has to be on the on-call engineer's phone within 2 minutes. A P3 or P4 that comes in overnight waits for the morning.

These targets are written into Penhallow's contracts, so the times Sheave records have to be ones Bryn can put in front of a customer.

## The visit

The engineer taps through the visit on the phone: setting off, arriving, what they found, what they did, finishing. Plant rooms rarely have signal, so all of this has to work offline and catch up later.

- The engineer cannot finish a visit until somebody at the building has signed for it on the phone.
- An engineer who finds a lift unsafe marks it "Do not use". The mark shows on the building manager's page and on the dispatch board for as long as it is on the lift.
- The finished visit goes on the lift's record, so the next engineer can see what the last one did.

## Parts

- Engineers pick the parts they fit from Penhallow's price list. An office admin loads the list.
- An engineer can fit parts worth up to £300 on one visit without asking. Anything over that needs a dispatcher's approval first.
- Customers never see prices in Sheave. What a job costs is between them and Penhallow's accounts team.
- Sheave does not order from suppliers in version 1. When a part is out of stock the office orders it the way it does today.

## Planned work

- Every lift under contract gets one maintenance visit in each calendar month.
- Lifts that carry passengers have a safety inspection every 6 months.
- A passed inspection leads to a certificate, which the building manager can download.

Planned visits sit on the same board as faults, so a dispatcher sees the whole day in one place.

## The hand-off to accounts

Penhallow already has an accounting package and is keeping it. Sheave never creates or sends an invoice.

- Every Monday at 06:00 Sheave emails accounts a CSV file of the visits finished in the week before.
- A visit goes into the file once. If it is corrected afterwards, accounts makes the change by hand in the accounting package.

## Not in version 1

Accounts for tenants, taking payment, supplier ordering, an iPhone app, and any language other than English.

## Pilot and what success looks like

Carrow goes live on 1 March 2027. Stainford and Westmere follow on 10 May 2027. Carrow keeps the whiteboard up for the first two weeks as a fallback and then takes it down.

By the end of September 2027 I want 95% of P1 jobs reached inside their target and 60% of fault reports made online instead of by phone.

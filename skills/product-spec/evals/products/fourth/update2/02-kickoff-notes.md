# Kick-off notes: alerts, rotas, paging

Thursday 12 February 2026, 10:00 to 12:30, Tarn Works office
Present: Morwenna Tait, Tobias Kerr (Dunnock); Hana Whitlock (notes), Idris Fenwick, Odile Raskin (Tarn Works)

We walked one alert from the monitoring tool to somebody's phone and wrote down what has to be true at each step. The status page and the API were left for later sessions.

## 1. Alerts coming in

- Three ways in: a ready-made integration, our API, or an email to an address we generate. Each service has its own email address.
- An emailed alert can be up to 1 MB. Attachments are thrown away and only the subject and text are kept.
- Every alert belongs to exactly one service. A service is whatever the customer says it is: "Checkout", "Payroll run", "Search".
- An alert naming a service we do not recognise goes on a list called Unmatched, and the admins get an email about it. It must not vanish.
- An alert that carries the same key as an open incident joins that incident, for as long as the incident is open. Idris: without this a database failure gives you forty incidents.
- An alert joining an existing incident is added to its timeline and does not page anyone again.
- If a source that normally sends us alerts has been silent for 12 hours, the admins get an email. Morwenna's point: silence usually means the monitoring broke, not that all is well.
- Noise should be kept to a sensible level. Everyone agreed, nobody disagreed, moving on.

## 2. Severity

Three levels. Morwenna wants the definitions on the screen where people choose one.

| Level | Meaning |
|---|---|
| SEV1 | Customers cannot use the product, or data is at risk |
| SEV2 | Part of the product is broken or badly slow, and customers notice |
| SEV3 | Something is wrong but no customer has noticed |

- When an alert comes in with no severity, we treat it as SEV2.
- For SEV3 we send a push notification and nothing else, neither a text nor a call, whatever the time of day.
- Severity can go up or down while the incident is open.

## 3. Who gets paged

- Each service points at one escalation policy. Several services can share the same policy.
- A policy has between one and four levels. A level is either a rota or a named person.
- If the person paged has not acknowledged, the page moves up to the next level after 5 minutes by default. An admin can set a different wait for each level.
- A responder can acknowledge by replying OK to the text message, as well as in the app. Tobias: half of them will be in bed with one eye open, make it easy.
- One acknowledgement is enough. As soon as somebody acknowledges, everybody else who was paged gets a push saying who has it.
- If the incident still has no update 30 minutes after it was acknowledged, the person who acknowledged is paged again. People do fall back asleep.
- Any responder can also open an incident by hand, for when a customer rings before the monitoring notices. It needs a title, a service and a severity. Titles stop at 120 characters.

## 4. Rotas

- A rota is a list of people in order, changing over daily or weekly.
- Weekly rotas change over on Monday at 09:00. Daily ones change over at 09:00 every day. Both use the time zone set for the account.
- A rota can cover the whole week or only certain hours, for example 07:00 to 22:00. Oatmere already works that way.
- Up to 20 people on one rota.
- Nobody is limited to a single rota; one person can be on several.
- Everybody gets a push 24 hours before their shift starts, so nobody can say they did not know.
- Creating a rota and changing the order of names are for admins only.

Swaps took a while. Where we ended up:

- Any responder can take over a shift, or part of one, from a colleague. We call this cover.
- Cover does not need approval. The person being covered gets a push with the times.
- Cover lasts at least one hour and can be booked as much as 90 days in advance.
- When cover ends, the rota goes back to its normal order as if nothing had happened.

Morwenna asked whether swapping should be a two-way trade, "I do your Tuesday, you do my Friday". We agreed not to build trades: two separate covers do the same job.

## 5. What the person sees first

Odile sketched the lock-screen notification on the whiteboard. It shows, in this order: severity, service, title, and how long ago the alert arrived. Nothing else. She will bring proper screens to the design review on the 26th.

Morwenna repeated that the notification must make sense to somebody who was asleep ten seconds ago. Idris pointed out that alert titles come from the customer's monitoring, so we cannot promise they are readable. We can promise that the service name is, since an admin typed it.

## 6. Other bits

- Who is on call right now is visible to everybody on the account, viewers too, at the top of the home screen.
- The home screen shows the current person and the next one for every rota.
- Tobias would like customers to be able to look back at who was on call on a given date. Agreed: past shifts stay visible and cannot be edited.
- Idris reminded us that a pager which is itself down is worse than none. He will bring a hosting proposal separately.

## Actions

| Who | What | By |
|---|---|---|
| Odile | Incident screens, policy editor and status page for review | 26 February |
| Idris | List of API and webhook questions, to be settled in the team channel | 6 March |
| Tobias | Dates for the three pilot conversations | 20 February |
| Hana | Circulate these notes; book the room for the 26th | 13 February |

Next session: design review, Thursday 26 February, 14:00.

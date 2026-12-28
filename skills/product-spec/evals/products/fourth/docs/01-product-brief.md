# Dunnock: product brief

Morwenna Tait, founder. 3 February 2026. For Tarn Works, ahead of our first session.

## Why I am building this

I ran engineering at a payroll company with nine developers. We had good monitoring and terrible nights. Alerts went to a shared inbox, whoever happened to be awake looked at them, and customers found out from each other that we were down. The tools that fix this are made for companies with an operations department. They take weeks to set up and somebody has to look after them. Most teams of our size give up and go back to the inbox.

Dunnock is for software teams of three to thirty people. It takes the alerts their monitoring already produces, wakes the right person, gives everyone one place to work on the problem, and tells the team's own customers what is going on through a public status page. That is the whole product. Setting it up should feel effortless for a team that has nobody dedicated to operations.

Dunnock does not check anything itself. We never ping a website or watch a server; we rely on whatever monitoring the customer already has. Please resist adding checks, however easy they look.

## Who uses it

There are three roles, and I would like to keep it at three.

- **Admin.** Sets up services, rotas, the status page and billing, and invites people. Admins can be on call too.
- **Responder.** Goes on call, gets paged, works on incidents.
- **Viewer.** Signs in and reads. A viewer cannot change anything and is never paged.

A person has one role per account. The last admin on an account cannot be removed or given a lower role, because I have seen what happens when a company locks itself out.

Anything that keeps alerts from paging people, for however short a time, is an admin's call and nobody else's. I feel strongly about this. At the payroll company a well-meaning colleague switched off a noisy alert on a Friday and we lost a weekend of payslips.

Whatever somebody sets up in Dunnock belongs to the account and not to that person, and it carries on working after they have left. People in small companies come and go, and nobody should discover six months later that something important hung off a former colleague's login.

## The public status page

Each account gets one status page. The visitors are our customers' customers: an accounts clerk who cannot log in, a warehouse manager wondering whether to send the drivers home. They do not know what a database is and should not have to.

The public page has to stay up when Dunnock itself is down. If we have a bad day, our customers are probably having one as well, and that is when their page gets read most.

Nothing appears on the public page unless an admin has put it there. A wrong word in public costs more than a late one.

Inside the app everyone sees times in their own time zone. Anything the public reads carries UTC, with the letters UTC next to it. We argued about this for a month at my last company and I do not want to do it again.

## After an incident

When a SEV1 is over, the team writes a short review: what happened, what we did, what we will change. It is due within five working days. Dunnock opens a draft with the timeline already filled in, so nobody starts from a blank page. Reviews are open to everybody on the account, viewers included, because the point is to learn from them. A review never appears on the public status page.

Incidents and their timelines are kept for 24 months and then deleted.

## Money

The price is £9 per responder per month, admins counted as responders, and viewers are free. Payment is by card, monthly. I do not want annual contracts in the first year.

A new account gets a 14-day free trial with every feature switched on, and we do not ask for a card to start it.

Text messages and phone calls cost us real money, so every account has 100 phone credits a month. A text uses one credit and a call uses two. Push notifications to the phone app are free and do not touch the credits. Unused credits do not carry over to the next month.

## What good looks like

- From an alert reaching us to the first notification leaving us: 30 seconds or less, for 99 out of 100 alerts.
- A new team gets from sign-up to its first real page on the same day.
- Half of our pilot customers put their status page on their own website by the end of the pilot.

## What is not in the first version

- Single sign-on. Email and password is enough for teams this small.
- Any language other than English, in the app or on the public page.
- Running incidents from inside a chat tool. People will ask. The answer for now is a webhook.
- More than one status page per account.

## Practical points

All customer data is stored in the United Kingdom, backups included. Two of the pilots have it in their own contracts, so this is not up for negotiation.

We need a phone app for both major phone platforms, because a browser tab does not wake anybody. The web app is where setting up happens; the phone app is for being on call. Nobody should need a laptop to acknowledge a page, but I accept that nobody will build a rota on a phone, and the phone app does not need to offer it.

The web app must work in the current and previous versions of the common browsers.

Our three pilots are Pellbrook (invoicing software, seven developers), Hartle Freight (haulage, a team of twelve with auditors) and Oatmere (online groceries, five developers and a very busy December). Tobias Kerr looks after them and will be talking to all three in March. I decide on scope and price; Tobias speaks for the pilots; Hana Whitlock runs the project at Tarn Works.

I would like the pilots to be using it for real by the middle of June, well before Oatmere's Christmas freeze.

# Pilot conversations, March 2026

Tobias Kerr. I spoke to each pilot for about an hour. What they said is in quotation marks or close to it; where they asked me something I have written down the answer I gave, so that we all tell them the same thing.

## Pellbrook, Tuesday 10 March

*Ines Calloway, head of development. Seven developers, all in Leeds.*

At the moment the alerts go into a chat room. "Everyone sees them, so nobody does." They share one support phone, which lives in Ines's kitchen drawer at weekends. They have had two serious outages since the summer, and customers noticed both before the team did.

What Ines cares about most is being fair. Two people do most of the nights because they are the ones who wake up. She would like to pay an allowance and has no figures to base it on.

I told her there will be a monthly on-call report: hours on call for each person, and how many times each was woken between 22:00 and 07:00, to download as a CSV. "That alone would sell it to my finance director."

She asked if she could answer the text itself when she is half asleep. I said no: you acknowledge in the app or by pressing 1 on the call. Our texts only go out, and a reply reaches nobody. She was fine with that.

She was worried about phones on silent. The phone app can break through silent mode for SEV1 and SEV2, as long as the person allows it when they install the app. SEV3 never does.

Other answers I gave her:

- Calls and texts always come from the same number, so people can save it as a contact.
- An invitation to join is valid for 7 days. After that an admin has to send a new one.
- Someone who is added halfway through a month is charged only for the days that are left in it.

She wants the reports to be easier to read than her spreadsheet, which I have now seen, and I sympathise.

## Hartle Freight, Thursday 12 March

*Femi Oduya, IT manager, and Bronagh Sills, compliance. A team of twelve in Hull, auditors in twice a year.*

A different sort of conversation. They already have a rota, on paper, signed. What they lack is proof. After an incident Bronagh spends two days putting together who knew what and when.

"I don't need it to be pretty. I need it to be complete, and I need to be able to print it."

So any incident can be saved as a PDF with its full timeline, including notes, names and times. Bronagh would hand that to the auditors as it is. The times in the PDF carry their time zone.

Femi asked how far back they can go. I told him an incident stays in Dunnock for 12 months and is deleted after that, and that they should save PDFs of anything the auditors may want later. Bronagh wrote that down.

Femi has twelve people to add and does not want to type them in one at a time. An admin can upload a CSV with name, email and role, up to 100 rows. Rows with a mistake are listed and skipped, and the good ones go in.

They asked about the status page address. They want status.hartlefreight.example and not something with our name in it. An admin types in the address they want, adds one CNAME record with whoever runs their domain, and we get the security certificate and renew it ourselves. Until then the page lives at hartle.dunnock.example. Femi has done this sort of thing before and expects it to take ten minutes.

Bronagh asked if the status page could be hidden behind a password, for their contract customers only. Not in the first version; every status page is public. She was disappointed, though not enough to walk away.

## Oatmere, Tuesday 17 March

*Rhys Pemble, technical lead. Five developers, and a December that makes up a third of the year's sales.*

Rhys is the most enthusiastic and the most tired. Five people, so everyone is on call every fifth week. Their rota runs 07:00 to 22:00 because "nobody orders carrots at three in the morning".

He liked the plan for cover. They swap all the time, mostly for school runs, and he keeps it all in his head.

He went through the money carefully. Each pilot gets 90 days free, counted from the day they first sign in, in return for a call with me every fortnight. After that they pay what everybody pays. He asked if other customers get the same, and I said no, that is for the three pilots.

He also asked what happens to a normal customer who tries it out and never pays. When the trial ends without a card, the account becomes read-only: people can sign in and look at everything, new alerts are refused, and after 60 days the account is deleted. We send emails 3 days before the trial ends and on the last day.

If a paying customer cancels, the account runs until the end of the month they have paid for. I told him there is no notice period and no fee.

On the public page he had one strong wish: "Don't make us sound like robots." He wants to write in his own words, and he can. I showed him Odile's preview panel and he started typing a pretend outage about bananas.

He asked whether customers who follow the page would get an email for every little edit. They will not. Correcting a typo in an update that is already out changes the page and sends nothing; only a new update sends an email.

His team tests on Friday afternoons and he would rather not wake people while trying things out. For now I suggested a separate service that pages only him, which is also what Idris recommends.

## What I noticed across all three

- All three asked how long it takes to set up, and asked it early.
- All three have been let down by a tool that went quiet without telling them.
- Two of three asked about charts. I do not think they would look at them twice.
- None of them has a person whose job this is.

I will speak to Rhys again in the first week of April, and to Ines and Femi the week after.

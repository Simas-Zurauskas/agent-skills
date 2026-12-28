# #sheave-build: export, 18 to 20 November 2026

## Wednesday 18 November

**Tobias Renner** 09:12
Starting on jobs. Numbers start at SH-20001 so nobody confuses them with the old pad, which got to about 14,000.

**Nkechi Adeyemi** 09:20
States as I have them: New, Unassigned, Assigned, On the way, On site, Finished, Cancelled. A report stays in New until a dispatcher has confirmed its priority, and nobody can be sent to a job that is still in New.

**Tobias Renner** 09:26
Good, matches the board columns. Every move writes a line in the job's history: who, what, when. Nobody can edit the history, us included.

**Nkechi Adeyemi** 10:05
Two dispatchers dragging the same job at once: the first one wins. The other sees "Oonagh has already assigned this job" and the card jumps to where it really is.

**Saskia Boon** 10:11
Oonagh's one worry is Mondays, by the way. The board has to feel instant even on the busiest Monday morning.

**Tobias Renner** 11:40
Offline test on the Penhallow phone went well. The phone keeps the engineer's jobs for today and the next 3 days. Set off, On site and Finish are queued when there is no signal and sent when it comes back. The time that counts is the time of the tap, not the time it reached us.

**Luca Ferrante** 11:48
Does the engineer know something is still waiting to go?

**Tobias Renner** 11:52
Yes, a grey bar: "3 updates waiting for signal". Photos go last, so the times aren't held up behind them. We shrink each photo to 1600 pixels on the long side before sending.

**Nkechi Adeyemi** 14:30
Labels. Each lift gets a QR label with its lift ID, two letters and four digits, like CA-0173. What if the label is scratched or missing?

**Saskia Boon** 14:41
Asked Marek. If the label won't scan, the engineer types in the lift ID, which is also stamped inside the controller door. The visit is then flagged so the office can send out a new label.

**Nkechi Adeyemi** 15:10
On the visit screen the engineer can move the priority up or down once they have seen the lift. The old and new value both go in the history.

**Tobias Renner** 15:14
ok

## Thursday 19 November

**Nkechi Adeyemi** 09:05
Inspection dates. Goods-only lifts have a safety inspection every 12 months. There are 58 of them, so I need a lift type on the register.

**Saskia Boon** 09:15
Yes, two types: passenger and goods-only. Goods lifts that people also ride in count as passenger.

**Nkechi Adeyemi** 09:22
And the next date counts from the day the inspection was done, not the day it was due?

**Saskia Boon** 09:40
From the day it was done. Confirmed with Winston.

**Tobias Renner** 10:30
Accounts file. One row for each finished visit: job number, lift ID, contract number, cover type, visit date, engineer, time on site, parts. Name of the file is the year and the week number, so sheave-2026-W47.csv. Cancelled jobs are left out.

**Saskia Boon** 10:44
Philippa says time on site is charged in quarter hours.

**Tobias Renner** 10:50
Then the file rounds time on site up to the next 15 minutes. The job page keeps the exact minutes.

**Nkechi Adeyemi** 11:02
Which price for a part, if the list changes between the visit and the file?

**Saskia Boon** 11:20
The price on the day it was fitted.

**Tobias Renner** 11:31
Price list upload is a CSV with part number, name and price. If any row has no price we reject the whole file and say which rows. Half a price list is worse than an old one.

**Nkechi Adeyemi** 13:45
Certificates are numbered PC-, the year and a running number, PC-2027-0001. The running number goes back to 1 each January.

**Tobias Renner** 14:02
Storage. Every PDF that Sheave makes is deleted 24 months after it was created. A nightly job does it, which keeps the bill flat.

**Nkechi Adeyemi** 16:10
Jobs with two people: the dispatcher adds a helper to the job. Both see it on their phones, but only the lead engineer can finish the visit. The helper's time is added to the lead's in the accounts file, so it is still one row.

## Friday 20 November

**Tobias Renner** 09:30
Sign-in. Email and password for everybody, at least 12 characters. Five wrong tries in a row locks the account for 15 minutes.

**Nkechi Adeyemi** 09:34
Engineers can't be typing 12 characters in a lift shaft.

**Tobias Renner** 09:41
They won't. The phone app stays signed in for 30 days. In the browser everybody is signed out after 12 hours.

**Saskia Boon** 09:55
And when someone leaves Penhallow?

**Tobias Renner** 10:03
An office admin switches the account off and they are signed out everywhere at once, phone included. Their name stays on old visits and certificates.

**Luca Ferrante** 11:15
Photos from building managers: any size limit?

**Nkechi Adeyemi** 11:21
10 MB each, JPG or PNG. Over that they see "This photo is too large. The limit is 10 MB."

**Saskia Boon** 14:20
Bryn wants to give customers their arrival times every quarter. Can he get that out?

**Tobias Renner** 14:33
Dispatchers and office admins get a Response report: pick a customer and up to 12 months, and it lists every fault with its priority, target, arrival time and whether the target was met. Downloads as CSV.

**Saskia Boon** 14:36
That's the thing he asked for in the first place. Thanks both.

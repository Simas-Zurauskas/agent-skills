# Design review: version 1 screens

11 November 2026. Luca Ferrante presented. Comments from Imogen Varley, Saskia Boon, Tobias Renner, Nkechi Adeyemi, and from Penhallow Oonagh Dreyer and Marek Sobol. The numbers in square brackets match the pins in the Figma file "Sheave v1 / screens".

## 1. Report a fault (building manager, browser)

Three steps: which lift, what is wrong, check and send. Someone with a single building skips the building list and lands on its lifts.

- "Is anyone stuck in the lift?" comes before the list of symptoms. Yes opens a red full-screen page with the phone number and the line "Tell the person inside to stay where they are. Do not try to open the doors."
- Photos are optional, up to 4 for each report.
- A second report can't be sent for a lift that already has an open job. The form says "This lift has already been reported" and offers "Add a comment" instead. [1, Oonagh]
- The last page reads "Thanks. Your job number is SH-20418. We'll email you when an engineer sets off."

## 2. Job page (building manager)

At the top is the status word, and under it the promise: "An engineer will be with you by 16:40." The building manager sees the engineer's first name and photo once one is assigned.

- A finished job shows what was wrong, what was done and any photos the engineer chose to share. The building manager sees a photo only if the engineer has ticked it.
- A finished job keeps a Reopen button for 14 days, in case the fault returns.
- Reopen asks "What is happening now?" and can't be sent empty. [2, Saskia]
- A lift marked as unsafe has a red banner across its page: "Do not use this lift. An engineer has taken it out of service for safety."

## 3. Dispatch board (browser)

Six columns: New, Unassigned, Assigned, On the way, On site, Finished today. Each card shows the job number, building, lift, priority and the time left to its target.

- P1 cards are red and always sit at the top of their column, whatever the sort order. P2 is orange, P3 blue and P4 grey.
- By default each column is sorted by time left, shortest first.
- Giving a hydraulic lift to an engineer without the training brings up "Not trained on hydraulic lifts. Assign anyway?" The dispatcher can go ahead. [3, Oonagh]
- Search finds a job by its number, the building name or the postcode.
- So that nobody mistakes a planned visit for a fault, its card has a dashed border.

## 4. The visit (engineer, phone)

One big button at the bottom moves the visit along: Set off, On site, Finish. The phone screens have to be comfortable to use with work gloves on.

- The On site button only works within 150 metres of the building.
- Tapping On site stops the response clock. The job page then shows "On site" and the time.
- The engineer scans the label on the lift's control panel. If it belongs to a different lift from the one on the job, the phone says "This is Lift B. Your job is for Lift A."
- For a fault, the engineer picks a cause from a list and writes what they did, at least 20 characters. Finish stays grey until both are filled in.
- Fitting a part needs two photos, one of the old part and one of the new. [4, Marek]
- When the parts on the visit go over the limit, the phone shows "Waiting for approval" and the dispatcher gets a pop-up with the parts and the total. The engineer can carry on with other work on the lift in the meantime.
- The engineer picks an outcome: Fixed, Needs another visit, or Left out of service.
- "Needs another visit" creates a second job in Unassigned, linked to the first, with the engineer's notes copied over.
- For the signature, the person types their name and signs with a finger. If there is nobody to sign, the engineer taps "No one available" and finishes the visit without a signature.
- Marking a lift "Do not use" asks for a reason and at least one photo, then asks the engineer to confirm. [5, Nkechi]

## 5. Inspection (engineer, phone)

The checklist has 32 points in five groups, taken from Winston's paper sheet. Each point is Pass, Advise or Fail.

- The engineer has to write a note for every Advise and every Fail, but not for a Pass.
- One Fail is enough to fail the whole inspection. Advise on its own does not.
- After a failed inspection there is no certificate. The building manager gets an email listing the failed points, and a repair job linked to the inspection goes into Unassigned.
- The engineer can do the groups in any order, but Finish appears only when all 32 points have an answer.

## 6. Certificates

For the building manager: a list for each lift, newest first, with the certificate number, the inspection date, the date the next one is due and a Download button. The next due date is amber when fewer than 30 days are left and red once it has passed.

For the office admin: a "Ready to issue" list with the oldest inspection at the top. Opening one shows the checklist beside a preview of the certificate. Send back returns the inspection to the engineer with a comment, and it leaves the list until they finish it again. [6, Imogen]

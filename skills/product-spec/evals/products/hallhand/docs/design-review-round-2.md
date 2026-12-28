# Design review, round 2: member booking flow and desk view

20 October 2026. Maeve Lindqvist presented. Comments from Dele Okonjo, Hana Kowalczyk, Parth Vaidya, Rosalind Achterberg and Graham Tully (Marrowfield). Comment numbers match the Figma file "Hallhand v1 / round 2".

## 1. Availability grid (member)

One hall and one activity per screen, one day at a time, swipe for the next day. Free slots show the price for the person signed in. The member's own bookings are labelled "Yours". Tapping a taken slot opens the waitlist sheet. A slot someone is paying for shows "Being booked". Days outside the booking window are greyed out with "Opens at 07:00 on 3 November".

- **C1, Dele (resolved).** At the cap, the Book button is replaced by "You have 4 upcoming bookings, the most allowed. Cancel one to book another." The peak cap uses the same pattern: "You already have 2 peak-time bookings."
- **C2, Hana (resolved).** Two people tap the same free slot. The second sees "Someone else is booking this slot. It will come back if they don't finish."
- **C3, Rosalind.** All member screens need to be accessible to everyone, including older members. Maeve to revisit type sizes on the grid.

## 2. Checkout

Shows who is playing (picked from the household), hall, space, date, time and price. The household list has room for the account holder and 3 others, the most an account can have. Hall credit is applied first, with "Use my credit" ticked. The rest is paid by card, Apple Pay or Google Pay. A countdown shows the time left on the hold.

- **C4, Hana (resolved).** Declined card: inline error "Your card was declined. Try again or use another card." The hold keeps running. After 3 declines we release the slot and return to the grid.
- **C5, Dele (resolved).** Hold runs out: "Your hold ran out and the slot is back on sale", with a button back to the grid.

## 3. Confirmation and My bookings

The confirmation screen shows the reference, the booking details and "Add to calendar". My bookings lists upcoming bookings first, then the last 12 months of past ones. Each upcoming booking has Cancel and Move.

- Cancel states the outcome before the member confirms. More than 24 hours out: "You'll get £13.00 back to your card." Inside 24 hours: "You won't get a refund unless someone else books this slot. If they do, we'll add £13.00 to your hall credit."
- Move opens the grid in "pick a new slot" mode for the same hall and kind of space. Each free slot shows the difference: "+£4.00" or "no extra charge". After the member pays any difference they see "Booking moved" and get a new confirmation email with the same reference.
- A booking that has been moved shows Move greyed out with "A booking can be moved once". Move disappears 2 hours before the start time and Cancel disappears at the start time.
- A suspended member sees a banner: "You can't make new bookings until 14 November because of 3 missed bookings in 30 days."
- **C6, Graham (open).** Still open: do we show a member their no-show count on My bookings, or only tell them once they are suspended?

## 4. Waitlist sheet

Shows the position the member would take ("You'd be 3rd in line") and a Join waitlist button. When the list is full: "This waitlist is full (5 people)." At the personal limit: "You're on 3 waitlists already. Leave one to join this."

The offer screen reads "A slot has come free: Court 3, Tuesday 17:30. Claim it by 14:42", with a Claim and pay button that goes to checkout. The member gets 30 minutes, or 15 if the slot starts within 3 hours. A missed offer shows "Your offer ran out and went to the next person."

- **C7, Dele (resolved).** Waitlist entries appear in My bookings under "Waiting", each with a Leave button.

## 5. Desk view (tablet)

Today's grid for the hall, with every space as a column. Each taken slot shows the booker's name and booking reference. Staff search by name, membership number or reference.

- Check in is active from 15 minutes before the start time until the booking turns into a no-show. Members can also check themselves in during the same window: they scan the QR poster at reception while signed in and tap "I'm here".
- A no-show slot turns red and is labelled "No-show, released", with a Sell to walk-in button. If the member turns up late and the court is still free, staff tap "Let them play". The no-show still counts.
- Book for a member: staff find the member and book any slot in that member's window. It is charged at the member rate and counts towards the member's limits.
- Walk-in: today only. Staff can also sell a slot that is out on a waitlist offer, because the walk-in is standing right there. For someone without an account, staff enter a name and phone number and charge the standard rate.
- Desk bookings are paid on the card terminal. Staff tick "Paid at desk", and the booking cannot be saved without it. Refunding a desk payment is done on the terminal by a hall manager.
- **C8, Graham (resolved).** Club sessions show the club's name. Staff check in the organiser or one of the club's deputies.

## 6. Closure (hall manager)

The manager picks the spaces, the start and end, and a reason. The confirm step reads "This will cancel 7 bookings and 1 club session. Everyone affected gets an email, and paid bookings are refunded in full."

## 7. Close account

Settings, Close account, then the member enters their password. If there is credit on the account: "You have £18.00 hall credit. It will be lost when you close your account." Final screen: "Your account is closed. We'll delete your details in 30 days."

# #hallhand-eng: export, 27 to 29 October 2026

## Tuesday 27 October

**Parth Vaidya** 09:41
Starting on the slot tables. I need the peak rule pinned down. The brief says 17:00 to 21:00 but court slots don't line up with the hour.

**Dele Okonjo** 09:48
Checked with Graham. A court slot is peak if it starts between 17:00 and 20:59 on a weekday. So 16:45 is off-peak and 20:30 is peak. Rooms have no peak price.

**Hana Kowalczyk** 09:55
ok. For the grid I'm generating court slots from opening time in 45 minute steps. 20 a day on weekdays, 16 at weekends.

**Parth Vaidya** 10:20
Holds. A hold is a row with expires_at = now + 5 min and a unique key on (space, start). First insert wins. The loser gets a 409 and Hana shows the "someone else is booking" message. Desk bookings and waitlist claims go through the same table, so there is exactly one way a slot gets taken.

**Hana Kowalczyk** 10:26
And if they pay but we never hear back from Stripe?

**Parth Vaidya** 10:41
Reconciliation job every 10 minutes. It looks for payments that succeeded at Stripe with no confirmed booking. If the slot is still free it confirms the booking and sends the confirmation email. If someone else has the slot by then, it refunds the payment automatically and emails "We couldn't complete your booking. Your payment has been refunded." Card refunds take 5 to 10 working days to show on a statement. Credit refunds are instant.

**Parth Vaidya** 11:15
Booking references. I'm building each one from the space, the date and the start time, so the desk can always read the right slot straight off it.

**Parth Vaidya** 14:05
Membership import spike is done. Marrowfield's membership system drops a CSV on our SFTP at 02:00 every night. We match an account on membership number plus date of birth.
- Match: member rate and member limits.
- No match: the account works as a guest account and the person sees "We couldn't find that membership. Check the number on your card or ask at reception."
- If the file is missing, or more than 2% of rows fail validation, we keep yesterday's data and email me and Graham.

**Dele Okonjo** 14:12
What about someone whose membership runs out?

**Parth Vaidya** 14:19
A lapsed membership doesn't close anything. From the next morning the account carries on as a guest account: standard rate, 7 days ahead, 2 upcoming bookings. Bookings already made stay, at the price paid. If they hold more than 2 they can't add another until they're under.

**Hana Kowalczyk** 14:31
No-show job? I need to know when the desk grid turns a slot red.

**Parth Vaidya** 14:44
Runs every minute. Marks any booking with no check-in at start + 10 min, club sessions excepted. It counts no-shows per person over a rolling 30 days, and the third one creates a suspension that ends 7 days later and sends the suspension email.

## Wednesday 28 October

**Hana Kowalczyk** 09:15
Series question from Maeve's request form: is there a maximum number of weeks?

**Dele Okonjo** 09:22
Yes. A series is capped at 12 weekly sessions. That's one Marrowfield term. Another term means another request.

**Parth Vaidya** 09:30
Each session is a normal booking row with a series_id and no payment, so the desk grid picks it up without special cases. The invoice job runs on the 1st and totals last month's sessions per club.

**Parth Vaidya** 11:02
Opening hours. Trust admins can change them per hall and per date (bank holidays, Christmas week). If a change cuts off slots that are already booked I'm treating it exactly like a closure: bookings cancelled, full refund, email with the reason. What about waitlists on those slots?

**Hana Kowalczyk** 11:10
Same as everywhere. A waitlist never outlives its slot: if the slot stops being bookable for any reason, the waitlist is deleted and everyone on it gets the "This slot is no longer available" message. A waitlist entry also ends by itself when the slot's start time passes.

**Dele Okonjo** 11:18
One more on waitlists. Graham doesn't want offers running out while people are asleep.

**Parth Vaidya** 11:25
Offer clocks stop at 22:00 and restart at 07:00. An offer made at 21:50 with 30 minutes on it runs out at 07:20.

**Hana Kowalczyk** 15:40
Household picker: can the account holder remove someone who has bookings?

**Dele Okonjo** 15:52
Only once that person has no upcoming bookings. Until then Remove is greyed out with "Cancel Sam's 2 upcoming bookings first." Their past bookings stay in the account's history. If they go on to open their own account, the account holder can pass hall credit across to it.

## Thursday 29 October

**Dele Okonjo** 10:03
Price changes. When a trust admin changes a price it applies to bookings made after the change. Existing bookings keep the price paid. Series sessions use the price on the day the series was approved.

**Parth Vaidya** 10:30
Accounts. Email plus password, minimum 10 characters. The verification link lasts 24 hours and a password reset link lasts 1 hour. An email address can only have one account. Staff accounts are created by trust admins only, there is no staff sign-up. Staff logins need to be properly secure, they can see every member's name and phone number.

**Hana Kowalczyk** 10:36
agreed

**Parth Vaidya** 11:40
Audit log: one row per staff action (who, what, when, reason), kept for 24 months and then deleted.
Export: trust admins can download bookings as CSV for any date range up to 12 months, for one hall or all four. Columns are reference, hall, space, date, start time, type (member, guest, walk-in, club), price and status (booked, checked in, cancelled, no-show).

**Dele Okonjo** 11:52
Not decided yet: whether the CSV export should include guests' names. Parth to ask Graham what the trustees' report needs.

**Parth Vaidya** 11:58
Will do. Without names it's one less thing to delete when an account closes.

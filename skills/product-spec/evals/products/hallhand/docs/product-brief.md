# Hallhand: product brief for the Marrowfield pilot

Rosalind Achterberg, 14 September 2026

## Why we are building this

Marrowfield Community Halls is a charity that runs four sports halls: Eastgate, Canal Street, Hollin Park and St Brannock's. Between them they have 31 bookable spaces (14 badminton courts, 6 squash courts, 7 studio rooms and 4 meeting rooms), about 6,200 members and roughly 1,900 bookings a week. Every one of those bookings goes through a phone call or the paper sheet at reception. Graham Tully, their operations manager, reckons each front desk loses two hours a day to the phone, and nobody can book when the halls are shut.

Hallhand replaces the sheet. Members book and pay on their phone, front desk staff work from the same day grid on a tablet, and clubs get their weekly slots without a term's worth of phone calls. It is a web app. There is no app-store app in version 1. Booking a court on a phone has to feel effortless.

## What version 1 covers

1. Booking a court or room
2. Cancelling and moving a booking
3. Waitlists for taken slots
4. Weekly series for clubs
5. Payment and hall credit
6. The front desk view: check-in, walk-ins, no-shows and closures

Dele is working out waitlists, club series and staff roles with Graham, so I only touch them here. The rest of this brief is the rules I care most about.

## Booking

- The halls open 07:00 to 22:00 on weekdays and 08:00 to 20:00 at weekends.
- Courts are booked in fixed 45-minute slots. Rooms are booked by the hour, 1 to 3 hours in a row, starting on the hour.
- Members can book up to 14 days ahead. Each morning at 07:00 the day 14 days out opens for booking. Guests, meaning people with a Hallhand account but no Marrowfield membership, can book up to 7 days ahead.
- A member can hold at most 4 upcoming bookings, and no more than 2 of them at peak time. A guest can hold 2 upcoming bookings.
- Payment is taken in full at the time of booking. While someone is paying, the slot is held for them for 5 minutes. If they don't finish, it goes back on sale.
- Every booking gets a 6-character reference. It is shown on the confirmation screen and sent in a confirmation email with the hall, space, date, time and price.

Graham expects a rush at 07:00 every morning, when the new day opens. Hallhand has to stay fast when the whole town is trying to book at once.

There is one login per household. The account holder must be 18 or over and can add up to 5 other people, children included. Every booking names one person from the household as the player, and the limits above count per named person, not per account.

## Cancelling and moving

- Cancel more than 24 hours before the start time and you get a full refund.
- Cancel later than that and there is no refund, unless someone else then books the slot. In that case the price comes back as hall credit.
- Money goes back the way it came in: card to card, credit to credit. The one exception is the late cancellation that gets rebooked, which always comes back as hall credit.
- A booking can be moved once, up to 2 hours before it starts, to any free slot for the same kind of space at the same hall. If the new slot costs more, the member pays the difference. If it costs less, the difference is not refunded. After a move, the 24-hour rule counts from the new start time.
- Nothing can be cancelled or moved once its start time has passed.

## Prices and hall credit

| Space | Member, off-peak | Member, peak | Standard, off-peak | Standard, peak |
| --- | --- | --- | --- | --- |
| Badminton court, 45 minutes | £9 | £13 | £12 | £16 |
| Squash court, 45 minutes | £8 | £11 | £11 | £14 |
| Studio room, per hour | £22 | £22 | £28 | £28 |
| Meeting room, per hour | £15 | £15 | £20 | £20 |

The standard rate is what guests and walk-ins without an account pay. Peak time is weekday evenings, 17:00 to 21:00, and applies to courts only. Trust admins at Marrowfield can change any price.

Hall credit sits on the household account in pounds. At checkout it is used first and the card pays the rest, unless the member unticks it. Credit cannot be taken out as money or passed to another account. A hall manager can add goodwill credit of up to £25 at a time and has to give a reason.

## No-shows

Marrowfield loses real money to courts that are booked and left empty, so this is the one place we are strict. A booking that has not been checked in 10 minutes after its start time is marked as a no-show automatically, and the slot is released so the front desk can sell it to a walk-in at the normal price for the whole slot. The member who missed it gets no refund, even if the slot is sold again.

Three no-shows in any 30 days and the person cannot make new bookings for 7 days. Bookings they already hold stand. The same goes for guests.

## Personal data

Members can close their account from Settings. We delete their name, email address, phone number and date of birth 30 days after closure. Their past bookings stay in the reports, shown as "Former member", because Marrowfield's trustees need the totals.

## Pilot and what success looks like

Eastgate goes live on 1 February 2027. The other three halls follow by 1 April 2027. By the end of June 2027 I want 70% of Marrowfield's bookings made online and front desk phone time under 30 minutes a day at each hall.

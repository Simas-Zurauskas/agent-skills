# Design review, first full set of screens

Priya Lindqvist, 9 April 2026
On the call: Devan, Callum, Marguerite, Morwenna. I shared the prototype and we went through it in the order a person would meet it. This is the state of the screens after everyone's comments.

The demo household has three animals: Biscuit (spaniel), Olive (cat) and Mr Tuppence (rabbit).

## Home

One card per pet, with whatever is due soonest at the top. If a pet has nothing coming up, the card reads "Nothing due for Biscuit. Give them a scratch from us." Marguerite liked that and it stays.

Households with more than five pets get a search box above the cards. Below that it would only be clutter.

Whenever the practices are shut, a red strip runs across the top of every screen: "We're closed. If it can't wait, ring Nightjar Emergency Vets on 01632 960118." Tapping it starts the call. People asked if it could be dismissed and the answer is no.

## The pet's page

The top shows a photo, the name, the age and the latest weight. If there is no photo we draw the outline of the species. When a pet is shared, a line under the name says "Shared with Kofi". There is no invite button, because sharing is set up at the desk.

Below is a timeline, newest first. Tapping a visit opens the vet's notes in full, exactly as they were typed. A weight chart appears once there are three weights to plot.

Jabs have their own block. Each one is marked "Up to date", "Due soon" or "Overdue", in words as well as in colour, since about one man in twelve would struggle with the colours alone. "Due soon" starts four weeks before the date.

There is also a "Show jab record" button that makes a one-page PDF for kennels and catteries. It has the practice's name, address and phone number on it and leaves the owner's address off.

## Booking

Three steps: which pet, what for, when. The time list runs up to eight weeks ahead and opens on the first free slot. We removed the calendar grid after Morwenna got lost in it twice.

Choosing "Something's wrong" opens a text box of 300 characters, so the vet has an idea of what is coming. Above it we say "If you're worried right now, please ring us."

The confirmation shows the date, the vet, the address with a map link and the starting price, for example "Check-up, from £48". The price is a guide and the screen says so.

The appointment reminder has a Cancel button on it. It reaches people well ahead of the 24-hour mark, so nobody who cancels from the reminder is charged.

When the desk has booked an operation, it appears in the app with a panel that says "Pay your £80 deposit to hold this date" and a button. We talked about hiding the amount until the button is pressed. Nobody likes a surprise, so it is on the panel.

On the day, an "I'm here" button appears one hour before the visit. It marks the pet as arrived on the practice screen, and the owner can add a short note such as "waiting in the car with him".

## Medicines

Each regular medicine is a row with its name, the dose in plain words ("one tablet, twice a day, with food") and a button, "Ask for more". After that the row shows where things are: Asked for, Being checked, Being made up, Ready to collect. Each step carries the date it happened. Of these four, only Ready to collect sends the owner an alert.

Five months after the pet's last check-up, a line appears over the medicines: "Time for a check-up". That gives people a month to come in before asking for more is switched off. Once it is switched off, the button is replaced by "Olive needs a check-up before we can send more" and a link to booking.

## Bills

A list with open bills first, then paid ones by date. Every line on a bill uses an ordinary name and not the code from Vellum, so "Blood test, kidneys" and not "BIOCHEM REN 2". A bill has to be clear to anyone at a glance.

For the insured example I used Olive. Her bill comes to £412, the button says "Pay £95 excess", and the other £317 is shown as "With Fernleigh Pet Cover". Morwenna said this will save her a lot of explaining.

## Messages

Looks like any chat. An owner can attach up to three photos to a message, and video is not accepted. If a photo fails to send, the message is kept with "Not sent. Tap to try again." under it.

## Day list on the practice screen

One row per visit: time, pet, species, owner, reason, vet, status. The statuses are Booked, Arrived, In with the vet and Done. Clicking the pet's name opens the record in Vellum in a new tab.

Rabbits get a small icon so that the desk can seat them away from the dogs.

## Things that apply everywhere

- All text meets the AA contrast level and the layout holds when the phone's text size is set to 200 per cent.
- With no signal, the app still shows the pet's page and jab dates as last loaded, with "Last updated" and the time. Booking, paying and sending need a connection.
- No dark mode in this version.
- Dates are written out, as in "Tuesday 14 July", never as 14/07.

## Open on my side

I still owe everyone the empty states for the inbox and a second go at the icons. Devan will check the wording with Tamsin's desk before I draw the final versions. Sunniva takes the clickable prototype on the practice visits.

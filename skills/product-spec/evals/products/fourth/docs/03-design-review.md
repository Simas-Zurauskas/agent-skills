# Design review: incident screens and status page

Written up by Odile Raskin, 27 February 2026. The review was on the 26th with Morwenna, Hana and Idris. I describe the screens as they stood when we left the room, so if a drawing in the file says otherwise, the drawing is behind.

## Incident list

Open incidents sit above resolved ones. Within the open ones the order is severity first, then newest. When nothing is open the screen says "No open incidents. Enjoy the quiet." Morwenna wanted that line kept exactly as it is.

Severity is never shown by colour alone. The word is always there, because Idris is colour-blind and he is not going to be the only one.

## Incident screen

This is where people will spend their worst hours, so I took things off it until it hurt.

**Header.** Title, service, severity, how long it has been open. Next to these, a small clock shows how much of the grouping window is left, so people know whether another alert will land here or start a new incident.

**People.** Whoever acknowledges first becomes the incident lead. The lead's name is in the header and can be handed to another responder with two taps. Below it are cards for everybody involved, and each card shows the person's name and phone number, so you can simply ring them.

**Timeline.** Newest at the top. Alerts, pages, acknowledgements and severity changes add themselves. People add notes. You can edit your own note for 10 minutes after posting it; after that it is fixed, and an edited note is marked "edited". Nobody can delete a note. Images can be attached to a note, up to 5 per note.

**Changing severity.** Opens a small sheet with the three definitions and a box for the reason. The reason is compulsory and goes on the timeline.

**Resolving.** The Resolve button asks for one line on what fixed it. You cannot resolve without that line.

**Share.** The Share button copies a link that opens a read-only view of the incident in any browser, with no account and no sign-in. Morwenna had directors in mind, who want to look and will never log in to anything.

## Policy editor

A vertical list of levels that you drag to reorder. A new level starts with a 10-minute wait before the page moves on, and the admin can type another number. We dropped the flow-chart version. It looked clever in the file and nobody could read it.

## Service page

One page per service: its email address, its policy, the last 20 alerts, and a Mute button. Mute offers one hour, eight hours, or until 09:00 on the next working day. While a service is muted its alerts are still recorded and listed, with a crossed-out bell beside them, but no page goes out. A grey bar across the top says when the mute ends.

## Profile

Name, photo, time zone, phone number. The number is entered with its country code, picked from a list that starts at the account's country. A second number is optional; it is called only if the first one does not pick up.

## Public status page

The page must look trustworthy. That was the word Morwenna used most, and I have pushed the type size up and the decoration down.

From top to bottom:

1. The customer's logo, PNG or SVG, up to 500 KB.
2. One sentence for the overall state. When all is well it reads "All systems are working."
3. Open incidents, each with its updates.
4. Components, one row each, with the current state and a bar of the last 90 days.
5. Past incidents, 90 days of them. A day without any says "No incidents reported."

A status page can list up to 30 components. A component can stand for one service or for several, and it has a public name of its own, since nobody outside knows what "ledger-worker-2" is.

A component is always in one of five states: Working, Slow, Partly down, Down, Under maintenance. At the right-hand end of each 90-day bar sits an uptime percentage to two decimal places, for example 99.95%.

The page reloads its own content every 60 seconds, so visitors do not need to keep pressing refresh.

### Posting an update

You write in a box with a live preview beside it. An update is plain text with links, up to 1,000 characters. You choose one of four stages: Looking into it, Found the cause, Watching the fix, Fixed. You also set the state of each affected component from the same panel.

Every responder on the incident has the Publish button, right beside the preview. Before it goes out, a line above the button says how many subscribers will be emailed.

If an incident has a public update and an hour goes by without another, a yellow strip appears on the incident screen: "Your customers last heard from you 60 minutes ago." It only shows on screen. It does not page anyone.

### Subscribers

Visitors can sign up for updates by email. Each email carries the text of the update, the affected components and a link to the page.

### Planned maintenance

A maintenance notice has a title, a description, a start, an end and the components affected. Subscribers are emailed when it is published and again one hour before it starts. The components switch to Under maintenance at the start time and back to Working at the end time by themselves. If the work overruns, the end can be moved while the window is still running.

### Badge

There is a small badge that customers can paste into the footer of their own site. It shows the overall state and links to the full page.

## Accessibility

Everything can be done from the keyboard. Text contrast is at least 4.5 to 1. The public page works with scripts turned off, minus the automatic reload.

## Still on my desk

Dark versions of the phone screens, since most of these will be opened in the dark, and an icon for cover that does not look like an umbrella.

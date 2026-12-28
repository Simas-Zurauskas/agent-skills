# Channel export: #dunnock-build

Exported by Hana Whitlock. Thursday 5 March and Friday 6 March 2026.

**Thu 5 March**

**Idris Fenwick 09:12**
morning. api and webhook questions today and tomorrow, then i write it up as a reference page. kofi is joining us on the backend, say hello

**Kofi Brandreth 09:14**
hello! read the brief and the kick-off notes last night. first one from me: does a customer's monitoring talk to the same api as everything else?

**Idris Fenwick 09:17**
same api, different keys. two kinds of key. a "send" key can only post alerts, it can't read a thing. a "full" key can do whatever the api does. people paste send keys into all sorts of places so they must be harmless if they leak

**Kofi Brandreth 09:18**
where do keys come from

**Idris Fenwick 09:21**
settings > api, admins only. you give it a name, pick send or full, and we show the key once. after you close that box nobody can see it again, us included. the list shows name, kind, who created it and when it was last used. max 10 live keys per account

**Hana Whitlock 09:24**
Can an admin get rid of one?

**Idris Fenwick 09:25**
yes, revoke. stops working within a minute, can't be undone

**Kofi Brandreth 09:40**
posting an alert. i'd like to answer fast and do the work afterwards. so 202 with an alert id, not 200 with the incident

**Idris Fenwick 09:42**
agreed. the only required fields are service and title. severity, key, description and link are optional

**Kofi Brandreth 09:43**
and if they don't send a grouping key?

**Idris Fenwick 09:45**
we make one from service + title, so the same alert twice still lands in one place. their own key can be up to 200 characters

**Kofi Brandreth 09:51**
size limit?

**Idris Fenwick 09:53**
anything over 256 KB we refuse with a 413 and the text "Alert too large". i've seen people post entire log files

**Kofi Brandreth 09:55**
there's also a "status" field in some of the ready-made integrations, firing or recovered. i'm taking both. recovered gets added to the incident timeline and that's all it does, a person still resolves the incident

**Idris Fenwick 09:57**
good. seen too many things "recover" for ten seconds

**Hana Whitlock 10:20**
Limits on how often they can call us? Pellbrook asked Tobias.

**Idris Fenwick 10:26**
120 requests a minute per key. generous for a team that size. and it should be fast enough that nobody ever thinks about it

**Kofi Brandreth 11:02**
lists: 50 per page by default, 200 max, with a cursor. no page numbers, they go wrong when new incidents arrive while you're reading

**Idris Fenwick 11:03**
yes please

**Kofi Brandreth 11:30**
resolving through the api. who's allowed?

**Idris Fenwick 11:34**
same as on screen: only the incident lead can resolve. through the api you say which user you're acting for, and if that isn't the lead you get a 403

**Hana Whitlock 13:45**
Odile is asking what order the notifications go out in. The kick-off notes just say "paged".

**Idris Fenwick 13:52**
for sev1 and sev2: push straight away, text after 1 minute, phone call after 2 minutes. each step only happens if they haven't acknowledged yet

**Kofi Brandreth 13:54**
the call is a recorded voice reading severity and service, then "press 1 to acknowledge". if it goes to voicemail we hang up and don't count it as anything

**Hana Whitlock 13:55**
Thank you, passing it on.

**Kofi Brandreth 15:10**
status page. simplest thing that works: every time someone opens a customer's page we read it live from the main app's database and build it there and then. no second copy to keep in step, so it's never out of date

**Idris Fenwick 15:16**
fine by me, one less thing to look after

**Fri 6 March**

**Idris Fenwick 09:05**
webhooks today

**Kofi Brandreth 09:08**
proposed events: incident.opened, incident.acknowledged, incident.severity_changed, incident.resolved, status_update.published. five to start with

**Idris Fenwick 09:10**
good. up to 5 endpoints per account, each one picks which events it wants. https only, we refuse to save an http address

**Kofi Brandreth 09:15**
signing: hmac sha-256 over the timestamp and body, in a header called Dunnock-Signature. each endpoint has its own secret. docs should tell people to reject anything with a timestamp more than 5 minutes old

**Idris Fenwick 09:18**
yes

**Kofi Brandreth 09:26**
their side has 10 seconds to answer with a 2xx. otherwise it's a failure and we try again with growing gaps, and we keep trying for 24 hours

**Hana Whitlock 09:31**
Could the same event arrive twice, then?

**Kofi Brandreth 09:33**
it can. every event has an id that stays the same on a retry so they can spot repeats. order isn't guaranteed either, each event has the time it happened

**Idris Fenwick 09:35**
put both in the docs in bold

**Hana Whitlock 09:50**
What goes in the payload? Hartle's security person will ask.

**Idris Fenwick 09:58**
incident id, title, severity, service, stage, times, and the display names of the people involved. webhook payloads never contain phone numbers or email addresses. they end up in other people's logs

**Kofi Brandreth 10:04**
i'll add a delivery log: last 7 days, response code, and a "send again" button

**Hana Whitlock 11:15**
Also from Hartle: their auditors want to know who has looked at what.

**Idris Fenwick 11:22**
we'll do an access log. each time an incident is opened by anybody we write down which person it was and when, so every row has a name against it. admins can download it

**Hana Whitlock 11:24**
Perfect, that's what they need.

**Kofi Brandreth 14:02**
versioning? i'd put /v1 in the path

**Idris Fenwick 14:07**
yes. adding fields is fine without warning. anything that breaks people gets a new version and the old one runs for 12 more months

**Kofi Brandreth 14:10**
and a sandbox?

**Idris Fenwick 14:15**
not now. people can make a service called "test" and point it at themselves

**Hana Whitlock 14:20**
Do all times in the API come out the same way?

**Idris Fenwick 14:21**
utc, iso 8601, always. whoever builds on it can convert

**Kofi Brandreth 14:40**
last one, errors. every error comes back as json with a short code and a sentence a human can read. no bare 500 pages

**Idris Fenwick 14:42**
agreed. right, i'll write this up on monday. good two days

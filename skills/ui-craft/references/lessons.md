# Lessons

Contents: how to read a small trial; kept and rejected design rounds; first trials of this skill; carried over
from earlier design rounds.

What the skill's own trials and design rounds taught, newest first. Read before setting a new direction. Add an
entry when a project teaches something that would change how the next one is done: what happened, then what to
do instead. Keep entries general; project details go in that project's `DESIGN.md`.

## How to read a small trial

A blind comparison of five pairs cannot rank two versions. If the versions were equally good, one would still win three or more of five pairs 50% of the time and four or more 18.8% (derived: exact binomial). The trials below were also one build per brief, judged by one reviewer. Read a five-pair result for its failure modes, never as a verdict on which version is better. Comparing versions takes the trial in [evals/README.md](../evals/README.md).

## Kept and rejected design rounds (2026-12)

One owner's verdicts on design rounds for six products were compared, kept against rejected: 59 phone screens
and 35 web designs. Test builds were rendered in headless Chrome on one Mac. Rounds changed several things at
once and one person judged, so these show direction, not proof. `[practice]`

| What happened | Do instead |
| --- | --- |
| Kept and rejected screens had the same fonts, shadows, type sizes and pill buttons, and often the same photograph. Kept first screens were one continuous place or one lit thing, took their colours from it and held the product's data inside it. Rejected ones had a fine picture in a box above ordinary cards, or a prop | Hold the screen to the six rows of [bar.md](bar.md), not to a list of ingredients |
| Rounds briefed with bans (no pictures, no texture, no depth, no movement) came back as bare type on colour and were rejected whole; an earlier list of banned fonts and colours produced the next most common ones. A redo that banned almost nothing and said what to make worked first time | Say what to make. At most eight traps in a brief, each with what to do instead; the tell list is for checking, never the brief |
| In a round where each hero was made as one still, revised at least five times before any page existed, one page of ten was picked at once. The round before, with a longer brief that asked for layout devices and no finished picture, lost all ten. Brief, tool and order changed together, so which one mattered is an inference | Picture first, alone, then the page around it ([visual.md](visual.md)) |
| Builders given a renderer with lights made lit objects. Builders who drew their objects in CSS made diagrams | Use the studio tools for anything with light and thickness |
| All ten pages dressed as an object (a watch, a card index, a plotter) were rejected, and so were pictures shown as props: hung in a gallery, as a tilted print, as film strips | The picture is a view or the work itself. The interface stays an interface |
| A loved screen was "perfected" with an added ornament and a veil that kept its picture dim for 20 seconds, and was rejected (which of the two did it is an inference) | Leave an approved screen alone. Full light from the first frame; darken only the band under the words |
| A picture on every list row was criticised as unclear and unneeded | Spend picture where there is feeling; withdraw it where people scan |
| A round with a committee of proposers, an 8,400-word brief and every string visible on screen was called noisy and tasteless. Briefs of 221 and 1,827 words from one lead, with no proposers, were picked | A short brief, pictures of the level, blocks in priority order with one big and the rest behind a press |
| The pass that raised a round's verdict cleared and sharpened each main thing (one was made smaller), after a critique with a do-not-touch list | Polish by clearing and sharpening the main thing, never by adding |
| Pages that repeated an earlier winner's look lost to it. A winner relit from a black set to a white one was picked again | Carry over the order of work and the light, not the look. Most of this evidence is lakes, skies and phones on a stage: find the product's own subject |
| Most test renders were wrong the first time in a way the code did not show: a black light, a brown metal, a grain layer that drew nothing | Look at five frames or crops, and sample pixels to prove a faint layer is there |

## First trials of this skill (2026-11-25)

Seven builds by fresh agents (Sonnet, working alone): a bakery landing page without this skill (Anthropic's
frontend-design was in context), the same page with it five times across three revisions, and a guest-list
screen with it. Every build with the skill passed the floor at every width.

| What happened | Do instead |
| --- | --- |
| Five hero sections, each built with and without this skill. The owner judged the builds with it "arguably worse visually": correct and specific but flat. Four of five were one flat colour field, a heavy grotesque, hairline rules and boxes, with no image and no depth. The builds without it were generic but looked finished, carried by careful drawings and depth | Specific and finished are both required. Replace a default, never just remove it. The default test: if the generic version would look better, it is not done |
| After a finish revision the heroes gained drawings and depth, but a blind comparison still chose the plain build four times in five. Each skill build was organised around one concept (a counter cutaway, printer paper, an age ruler) that pushed the main action below the phone fold or left gaps | Structure from the job. The main action in the first phone screen (now a check). The page is never dressed as an object |
| With job-first structure the comparison went two wins, one tie, two losses, up from one win in five. Both losses were fit to the feeling words: a cool navy for "late at night", a heavy headline with a yellow button for a reader who asked for no fluff. Four of five skill builds shared one skeleton | Translate each feeling word into temperature, weight and density before choosing colours and type |
| Two separate builds of one bakery brief each named cream-and-serif as the default and both chose a royal-blue page, a condensed sans and an amber button. Told to avoid that too, two more both built a dark green page with the headline left and a white order card right | The predictable opposite of a default is a default. Prose cannot move structure: change where the choice comes from ([direction.md](direction.md), The category's poles and the tension) |
| With `scripts/deal.mjs` dealing a hand, one build honoured it and came out unlike all the others; the other built the split hero again | A hand only works if it is checked on the plan and on the first render ([contract.md](contract.md), Checks before build) |
| The build with this skill put the order form in the first viewport with real computed pick-up dates; the other led with a drawn loaf and was never rendered by its builder | Know the job first; the product's working part can be the picture |
| Both builders with the skill found real layout bugs only when they re-read their screenshots cold | The solo second look is a required step ([review.md](review.md), The solo second look) |
| Builders could render but not click, so dialogs and error states went unchecked | `scripts/act.mjs` |
| A builder wrote the full direction ceremony for one app screen and called it too heavy | ([direction.md](direction.md), The light path) |

## Carried over from earlier design rounds (2026-09 to 2026-11)

| What happened | Do instead |
| --- | --- |
| A round of contemporary UI styles applied to a product (bento, clay, sticker pop, a mascot) was well built and rejected by the owner as "gimmicky, thin trend skins" | Start every direction from a truth about the product and its people. A trend is not a direction |
| Twenty directions came out as typographic posters: big serif, walls of text, no rows, no icons, no imagery. The owner called them "really low quality" | The interface stays an interface. A direction states its rows, controls and navigation |
| Builders had no inventory of what each screen holds, so they treated the content as strings to typeset | Know the job and the content of every screen before styling: blocks in priority order, states, actions |
| Builders had a realism bar but no quality bar; results looked plausible and flat | Put pictures of the best products the owner admires next to the work and judge against them first |
| The owner said "not very good" with no reason | Ask two short questions before changing anything: what felt wrong, and which products feel right |
| Feedback named a "never" ("the moon shouldn't be the main focus") | Turn it into a measurable rule with its reason and write it into `DESIGN.md` |
| Headless still screenshots hid a storefront's scroll-bar and motion glitches | Review with scroll bars visible and judge motion from frames or a recording |
| A font listed the needed glyphs and still drew Lithuanian diacritics badly | Look at real words in the product's language at display size before committing to a face |
| A critic that had seen the mechanical findings stopped looking for anything else | The reviewer forms a first view from pictures before reading check output |

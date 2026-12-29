# Directions: carriers, the set, the brief, the card

For the lead, before the brief. `UC` is the ui-craft folder, `P` the process folder, `R` the round. Marks:
`[measured]` a study, with its scope; `[vendor]` one vendor on its own product; `[practice]` this skill's own
rounds, judged by one owner with no control runs.

A model keeps its own design when the brief changes: in one benchmark the same model given two briefs in
different product domains scored 0.58 for distinctness against 0.90 for two human designs (Design Creativity
Bench, 15 models, 80 briefs; its authors work for a UI-generation vendor). `[measured]` A card that changes the
palette and the adjectives gets built as the model's usual screen. A card that changes what the first screen is
made of does not.

## Choose the carrier first

The carrier is the one real thing that carries the first screen: an object, a place, a person at work, a
changing number, the working screen, a character, a dataset, somebody's work. Ask what the best real thing is
that this product can put on screen, then take the kind of look that such a thing calls for from
`<UC>/references/range.md`. Colour, type and layout follow from it; they are not where a direction starts.

In the rounds this skill was written from, kept directions had one continuous place or one lit thing that the
first screen was made of, took their colours from it and put the product's own data or state inside it. Killed
directions had fine pictures in boxes, props and costumes. Type pairing, shadow count and texture were the same
in both piles. `[practice]`

Hold each carrier to five questions. A "no" sends it back for another:

1. **Material.** Can a builder make or find it at full quality in this round? The recipe it needs says what was
   tested (`<UC>/references/visual.md` chooses the recipe).
2. **Data.** Which fact or state of the product lives inside it? A picture that stays the same when the data
   changes is wallpaper.
3. **Use.** Does it survive the fiftieth visit, a list, a form and an error?
4. **Feeling.** Does it suit the user's state at that moment?
5. **Owner.** Does it break a stated dislike, or repeat a look they already rejected?

## The set

- **Vary the carrier first,** then the kind of look, then the composition. Two directions with one carrier and
  one layout are one direction, whatever their palettes.
- **Cover three groups:** at least one direction whose carrier is *seen* (an object on a stage, a room, a
  place), one that is *used* (an instrument, a working tool, a field of data) and one that is *told* (editorial
  pictures, an object to handle, a drawn world, a miniature, bold colour with a real thing, light as material).
  A round of fewer than three directions covers as many groups as it has directions.
- **One card may be the category's usual screen raised to the bar.** It is the `standard` slot, and its carrier
  is the working screen itself.
- **At most one landscape or sky,** unless the product is about places. Most of this skill's evidence is lakes,
  mountains, skies and phones on a stage; that is what was tested, not a style to repeat. Draw subjects from the
  product: food, tools, people, paper, sound, streets, machines, cloth, games. An abstract 3D ornament that
  could sit on any site is not a carrier.
- **At most two first screens use the same composition,** such as a picture on top with a sheet rising over it.
- **Leave out a kind the product has no material for.** No object, no product stage.
- **Every card says what a plain list looks like in it.** A world that lives only on the first screen is a
  poster for the app, not the app.

## The slot

Each card also declares how far it stands from the category's usual screen, so the owner's pick says how far to
go. The slot goes on the card and in `round.json`'s `"slots"`. There is no quota, and at most one `standard`.

| Slot | Stays | Changes |
| --- | --- | --- |
| `standard` | The category's skeleton | Finish, light and the product's own material |
| `near` | The skeleton | The world around it: picture, colour, type, surface |
| `mid` | The job and the main action | Composition and containment as well |
| `far` | The facts, the actions, an interface that does the job | Everything else |

## Traps, and what to do instead

A brief names at most eight traps, each with its replacement, and only those this product is prone to. A long
list of bans made builders play safe: a round that banned pictures, texture and depth came back as bare type on
colour. `[practice]`

| Trap | Do this instead |
| --- | --- |
| A picture in a box above ordinary cards | One picture or material runs behind the header, the greeting and the main action, and the content rises over it |
| A page dressed as an object (a notebook, an atlas, a watch), or a prop as the idea | Take the idea from the moment of use; keep every control standard |
| A trend skin as the direction (glass, bento, clay, brutalism), or glow and gradients everywhere | A carrier from the product; one light source and one material, used where the light falls |
| Equal cards in a grid | One large lit block, the rest as a plain list |
| A pale empty page, or flat fields of colour | A ground with a real gradient, grain or photograph, and a picture that fills the first view |
| A type poster | Beside a strong picture the headline starts at 56 to 72 px on desktop. Type leads only on a one-off piece (an invitation, a cover) set on one edge-to-edge material |
| Every sentence on the screen, everything ruled | One thing big, a few small, the rest behind a press |
| A soft violet glow behind a centred headline; an AI company's product look | Light with a cause and a direction; a palette taken from the picture |

## The brief

`P/round-R/brief.md`, 1,200 words at most, read by every builder and the critic. Write it after looking
([run.md](../run.md), 1 Look), in the owner's words where they have said it.

```md
# Round R · <product>

**What it is.** One sentence. Who uses it, where, in what state of mind.
**What the owner wants to feel.** Their words, quoted. Then what those words mean here: light,
temperature, weight, pace.
**The bar.** <paths of the bar images>. Take their level of finish, never their layout.
In the picks: <three things you can see>. In the rejected round: <three things you can see>.

**Screens and content, in priority order.** Canvas <w × h>.
1. <Screen>: the main thing is <fact or state>. Then <block>, <block>, <block>. Main action: <label>.
   Always on the screen: <the strings under "show" in strings.json>.
2. …
The order says what matters most. Each direction decides what is big, what is small and what
waits behind a press.

**Facts that may not change.** <strings.json>: names, numbers, prices, labels. Nothing invented.
**Fixed by the owner.** <colour, logo, platform, a never>. Everything else is open.

**Traps, and what to do instead** (eight at most).
- <trap> → <what to make>.

**Directions.** One card each: cards/vNN.md. A builder reads its own card only.
```

## The card

`P/round-R/cards/vNN.md`, 250 words at most, the sketch not counted. Write a one-line idea for every direction
first, then open references, then write the cards. In one study of 60 people, those given generated images
while forming ideas produced fewer and less varied ideas. `[measured]`

```md
### VNN · <plain name>
<slot> · carried by <carrier> · <kind of look, as range.md names it>
**Idea.** One sentence, from a truth of the product: <truth>.
**The picture.** What we see. Recipe: <one name from UC references/recipes/, `working`
where the working screen is the carrier, `light` for a control that is handled>. Its size on the first screen. Which fact or state of the
product lives in it.
**Light and material.** Where the light comes from, warm or cool, what the surfaces are.
**First screen.** An ASCII sketch at the canvas. What is big, what is small, what waits behind
a press.
**Type and colour.** Family, four or five sizes, the one large moment. Four to six colours
taken from the picture, with roles.
**What moves.** One movement that belongs to the picture, and its still version.
**A plain list here.** How a list, a form and an error look in this world without the picture.
**Costs.** What this direction is worse at.
**Avoid here.** Two or three traps special to this idea, each with what to do instead.
**Level.** One sentence, in this card's own words, on what would make a person show it to a
friend. It goes into the builder's message.
**Ask the owner.** One or two decisions ("Is the dark ground too heavy for a morning app?").
```

The Level line differs per card on purpose: one ambition phrase given to every builder pulls every direction
toward one look (Anthropic's report on its own design harness, where "museum quality" did this). `[vendor]` Read the finished cards side by side. If two share a
carrier and a layout, rewrite one. Run `node <UC>/scripts/fonts.mjs "Family"` for each face.

## The tile and the board

At concepts a direction has a tile: one root element holding the name with its slot, carrier and kind of look;
the idea in one sentence; the palette as swatches that read the direction's own tokens, with roles; the type on
real strings; the cost. It is small and takes minutes. At build it grows into the board, which adds the plain
list in this world, where the trade-offs bite, the card's questions and the image credits. A board claims only
what its screens show. Root element, width and file name are in the target guide.

# Directions: frame, ladder, proposals, selection, tiles, distance

Difference is declared before proposing and checked on renders after building. A model keeps its own design when
the brief changes: in one benchmark, the same model given two briefs in different product domains scored 0.58 for
distinctness against 0.90 for two human designs (Design Creativity Bench, 15 models, 80 briefs; its authors work
for a UI-generation vendor). `[measured]` A card that names a product truth but no structural consequence gets
built in the model's house style.

The lead uses all of this file; a proposer reads The bar, The ladder, Proposals, The card and Off the table; every
builder and critic reads The bar. Marks:
`[measured]` a study, with its scope; `[vendor]` one vendor's own product; `[practice]` studio practice or this
skill's own runs.

## The frame

`P/frame.md`, one page, written by the lead before proposals and read by every proposer and builder. It holds:
who uses the product, the moment and the job; the owner's pins and never-rules in the owner's words (an older
`design-guidelines.md` hands its owner rules over to it); five to seven product truths, each with what it could
mean visually; the category's camps, default build and predictable opposites (`<UC>/references/direction.md`,
The category's poles and the tension); the quality bar, as the apps on the quality-bar sheet; the hero screen.

No cap a guardrail does not require: ban the hue that would mislead, not every saturated colour. In one round,
guardrails rewritten as chroma caps and a mood default made fifteen directions read as one grey app.
`[practice]` Later rounds add history lines here ([next-round.md](../next-round.md)).

## The bar

The owner judges every direction beside the best apps they know. A direction that passes every check and still
looks flat, thin or cheap has failed. Builders hold their screenshots to this table on every pass, next to the
quality-bar sheet; critics judge it before anything else.

| Quality | What it means on the screen | It fails when |
| --- | --- | --- |
| **Depth** | A hero moment on the first screen instead of a stack of equal cards. At least three surface levels (ground, section, raised) made by one light source: tone, edge and shadow agree | Every block is the same card or the same ruled row; flat fields of colour; shadows that point nowhere |
| **An outstanding visual** | One thing people would show a friend, made for this direction: a lit product stage, a film of the product working, a photograph, a 3D object, an atmosphere, a crafted drawing, a data piece | The first screen is only text and boxes; the picture is filler; two visuals compete |
| **Character** | One idea you can say in a sentence, grown from a truth of the product, that you can point at on every screen | A UI trend or a costume laid on top; an idea that lives only on the board |
| **One world** | Picture, palette, type, icons, corners, light and motion look made by one hand. Colours come from the picture or the material, not from a list | The visual could be swapped for another product's; the app screens and the landing page belong to different products |
| **Professionalism** | A real type pairing and scale, a disciplined palette, buttons that look pressable, data that reads at a glance, exact alignment, few words | Links in place of buttons, tiny meta text, mixed corners and strokes, a mark nobody can decode |
| **Restraint** | One main thing per view and everything else a step quieter. Rich means deep and finished, not busy | Several loud things, decoration nobody would miss, noise |

Restraint is one row of six. A plain screen does not pass by being quiet.

## The ladder

Each slot declares how far it may move from the category's usual screen, so the owner's pick says how far to go,
not only which look. Johnson Banks presents "one safe, one adventurous, one scary"; Ragged Edge showed Wise a wild
card beside the route it expected. `[practice]` Range and aspect names are Google Stitch's variant options.
`[vendor]` Content never moves.

| Slot | Range | May move | Keeps |
| --- | --- | --- | --- |
| `standard` | `REFINE` | Character from the product's own material: colour, type, imagery | The category's skeleton |
| `near` | `EXPLORE` | Style: `COLOR_SCHEME`, `TEXT_FONT`, `IMAGES`, surface | The skeleton |
| `mid` | `EXPLORE` | Style and `LAYOUT`: composition and containment | The job, the primary action |
| `far` | `REIMAGINE` | Everything but the content | An interface that does the job, primary action in reach |

For N directions: one `standard`, one `far`, the rest split between `near` and `mid`, `near` taking the odd one.
The two extra concept tiles are one `mid` and one `far`; for six, the eight tiles are 1 standard, 2 near, 3 mid,
2 far. Every card states its slot, and the cover shows the ladder. A slot with no reason on the ladder is a lame
duck the owner may pick. `[practice]`

## Proposals

One proposer per two candidates, three at least and six at most (four for six directions), each in its own
context, in parallel. Each gets the frame, its group, one lens and the list in Off the table; a borrowed group's
proposers also get the research note on its source. Nothing else: no screenshots, no generated images, no earlier
rounds, no other proposals. The reasons are in `<UC>/references/direction.md`, How many directions.

Each proposer covers one lens, so no single agent invents the round from one mental model; past about five
directions, one agent drifts into sameness. In a test on two briefs this split gave more distinct directions than
the method tried against it ([lessons.md](lessons.md), Proposals). `[practice]` The lenses, in proposer order (a
fifth or sixth starts again; a group's own `lenses` replace them):

- **Original:** the core task and usage context, choosing a product-specific visual approach from the verified
  brief; information hierarchy, navigation and interaction rhythm appropriate to this content; identity and
  distinguishing character within owner constraints, choosing relevant visual references, with physical sources
  only when useful; density and emphasis trade-offs for this audience and form factor.
- **Borrowed:** the facets research found most characteristic; those it found least used so far; a facet pushed
  to its extreme. Each card leans into a different facet and stays recognisably of the family.

Each proposer writes three cards and stays inside its lens; other proposers cover the others.

1. Ground each card in a product truth from the frame, and name it. Use a physical-world source only when it
   helps this product; it is not a quota.
2. Make the three differ on axes that matter here (structure, type, density, shape, imagery, colour), keeping any
   axis the owner fixed, and spread them over the ladder's slots.
3. Before returning, revise anything that reads as a default or sits in Off the table.

## Selection

The lead selects; under the Workflow scripts a selector agent does ([roles.md](roles.md), Selector).

1. **Strike** any card that is the default build or a predictable opposite, a UI trend used as a skin, against
   [SKILL.md](../SKILL.md), Rules that hold, unable to do the job, built on material the product does not have,
   or against an owner pin.
2. **Write the `standard` card** from the category research: the plain category standard, done well. Write any
   other slot no card fills from the nearest struck or cut card, and mark it lead-written on the cover.
3. **Place each other card on the ladder** by what it moves.
4. **Fill the slots greedily.** From the `standard` card, repeatedly add the card that differs from those chosen
   on the most axes: composition, containment, density, colour strategy, type voice, imagery logic, signature
   source. Ties go to the source nearer the subject. Stop at N + 2. `[practice]`
5. **No merging.** A merge before the owner sees anything is a hybrid with no idea behind it. `[practice]` Edit
   a card only for buildability: run `node <UC>/scripts/fonts.mjs "Family"` for each face.
6. **Write `P/round-R/brief.md`,** about 300 lines: the frame's path, the ladder, one `### VNN · Name` section
   per card, and the cut cards with one line each.

## The card

UC's card (`<UC>/references/direction.md`, How many directions): name, source, central idea and the arrangement
it refuses, colour strategy and four to six hex roles, type, shape and depth, signature, cost. Plus: the slot and
the axes it moves; an ASCII sketch of the hero screen at the round's canvas; icons (the family or drawing
approach); the outstanding visual (what it shows, how it is made, its light and material, and
how the interface joins it) and any other image needs ([images.md](images.md)); one or two questions for the
owner worded as decisions ("Is the ledger rule too cold for first-time users?"), not "do you like it?".

## The tile and the board

A tile is one root element with a fixed block order, so that tiles differ in style and not in layout: name and slot,
in one element marked `data-distance-hide` so the distance capture hides it; thesis ("<Product> as ___, because
___"); palette swatches that read the direction's own tokens, with roles; type on real strings, including the
longest name and the hero figures; the signature on real content; cost. The board is the tile grown at build: it
adds the rejected defaults, where the trade-offs bite, the card's questions and the image credits. It claims only
what the screens show. Root element, width and file name are in the target guide.

## The distance check

Two passes over the concepts, judged as lineups by a fresh agent ([roles.md](roles.md), Distance judge):

- **Structure:** each hero's text-masked capture, `mask-<w>.png` from UC `check.mjs --out`, in greyscale.
- **Style:** each tile's capture, clipped to the tile. The default probe writes a tile too, so no image stands out.

A recolour of one skeleton differs in style only, and whole-screenshot embeddings told a recolour from a
structural change barely above chance. `[measured]` (The same benchmark.) The probe is the item at `round.json`'s
`"probe"` → `"screen"` path, and `"slots"` gives each id its slot. `P/round-R/distance/items.json` lists them:
`[{ "id": "03", "slot": "mid", "structure": "…/mask-390.png", "style": "…/tile.png" }, { "id": "probe", … }]`.

`distance.mjs sheets` builds the lineups ([run.md](../run.md), Commands). Each sheet shows one reference on top
and every other item under a letter, twice in different shuffles. The judge names, per sheet, the two letters
closest to the reference; `distance.mjs tally` counts a pick only when both shuffles agree.

The judge compares and never scores. In the benchmark, a model choosing which of two pairs was more distinct
matched the pooled human label on 88.5% of 78 cases, where three human reviewers agreed with each other 85% of
the time; as a graded score it plateaued or reversed on 3 of 18 edit ladders. `[measured]` The lineup is derived
from that pairwise question and is not validated itself. `[practice]`

## Reading the result

`tally` prints nearest neighbours per pass and three lists. They are leads: look at both renders before acting.

- **Siblings** (nearest to each other on both passes): keep the one that fits its slot and fails fewer checks.
  Cut the other or, with no spare left, send it back once with the axis to move and how far.
- **Same structure:** expected between `standard` and `near`. A `mid` or `far` candidate that shares structure
  with another is cut or reworked.
- **Near the probe** on both passes: cut. The `standard` slot may sit near the probe in structure, never in
  style.
- **The AI-product tell** (`cream-serif-terracotta` in UC `check.mjs` output): apply [SKILL.md](../SKILL.md),
  Rules that hold; a breach goes back to its tile builder.
- **Fewer than N distinct:** build fewer and say so.

Each cut candidate gets one line on the cover; [run.md](../run.md), 3 Concepts, says where its files go.

## Off the table

Unless an owner pin asks for one: the current model's documented defaults (`<UC>/references/tells.md`, By model
family); UI trends worn as a skin; the frame's never-rules; and AI companies' product looks, as
[SKILL.md](../SKILL.md), Rules that hold, defines them.

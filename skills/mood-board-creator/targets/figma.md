# The Figma target

`--target figma` builds the round as native, editable Figma nodes; rasters appear only as image fills where a
card's picture is an image. It is not an HTML import, and the Workflow scripts reject it. Read Figma's `figma-use`
skill before any `use_figma` call, and `figma-create-new-file` when the round needs a new file.

## Pre-flight, before the round

`whoami` for the plan and your seat on the team that owns the file; `create_session` with the file key; then
`figma.listAvailableFontsAsync()` through `use_figma`, where every face the cards name must appear. Fonts must
be uploaded to the Figma account; fonts installed only on this computer are not available. `[vendor]`

What the round needs, from Figma's developer docs (read 2026-12-12) `[vendor]`:

- Writing to the canvas: a Professional, Education, Organization or Enterprise plan, and edit access to the file.
- MCP calls: 20 a month for View and Collab seats, and for any seat on Starter. Full and Dev seats get 200 a day
  (Professional, Education, Organization) or 600 a day (Enterprise), plus a per-minute limit. The limits apply to
  tools that read; `create_new_file`, `generate_figma_design` and `whoami` are named as exempt. Whether
  `use_figma` counts is not stated: unknown.

## When the target is blocked

If the plan is Starter, the seat is View or Collab, edit access is missing, or a card's face is not available:

1. Stop before spending. Mark the target blocked in `PLAN.md` and name what is missing: plan, seat, access or font.
2. Offer, and do not start unasked, a standalone round now ([standalone.md](standalone.md)). Figma's
   `html_to_figma` can later turn its screens into plain layers, without components or variables; that is an
   import, not this target.
3. Never switch target silently, and never count a 20-calls-a-month seat as enough for a round.

## Who writes

Builders make their picture as a file, and return it with node and layout specifications, not canvas edits
([SKILL.md](../SKILL.md), Rules that hold in every round); the lead writes the canvas. Write file, page, frame and node ids into `P/round-R/run-state.json` as soon as they exist. On
resume, inspect those ids before creating nodes, update owned nodes instead of duplicating a round, and leave the
owner's other content alone.

## The canvas

- One page per round: a cover frame and one Section per direction (board and screen frames), plus a compare
  page. Create them before any dispatch, pending, with the stages from `PROGRESS.md` as a text frame at the top of
  the page, and share the link. Keep that frame current until the handoff.
- Auto layout in every container, so an owner's text edit reflows instead of overlapping.
- One small variable collection per direction (colour roles, type sizes, radius, spacing), bound to its screens.
- Screens are components and the compare page is their instances, so a repair shows everywhere.
- Images go in through `upload_assets` (PNG, JPG, GIF, WebP or SVG, up to 10 MB each and 60 per call; an SVG
  becomes editable vectors) `[vendor]`, rendered here, or from stock or a generator as [images.md](../references/images.md) says, not
  through Figma's own `generate_image`. The board's credit caption is a text layer.
- `save_file_version` once at draft and once at final. Owner feedback comes as comments: read them with
  `get_comments`; resolve a thread only when the owner asks.

**The concepts stage:** one frame for the first screen and one tile frame per direction, in its Section. For a
`thorough` round's distance check ([thorough.md](../references/thorough.md)), the screen frame's greyscale
screenshot is its `structure` image and the tile frame's its `style` image. At build, add the other screens and
grow the tile into the board.

## Evidence

Capture real frame screenshots after each direction is ready and look at every board and screen: clipping, font
substitution, image fills, layer order, the same content everywhere. Before final, inspect sample nodes with
Figma's read tools (editable text; controls of frames, vectors and text; no raster standing in for an interface)
and record node types, sample ids and screenshots. The handoff names any missing font or unverified frame.

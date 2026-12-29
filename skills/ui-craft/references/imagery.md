# Imagery

Contents: The ladder · What a generated image may stand for · Art-directing generation · Photography · Drawing ·
Icons · Texture and 3D.

This file says where a picture may come from and what it may claim. Which kind to make and how to make it well:
[visual.md](visual.md) and its recipes.

## The ladder

For a real place, person or thing, take the first rung you can reach, and finish it properly. For any other carrier
(a number, a dataset, the working screen, a drawing) [visual.md](visual.md) decides.

1. The owner's own photographs and real product screens, staged or graded as the direction needs.
2. A licensed real photograph as a labelled stand-in. Use large CC0, CC BY, CC BY-SA or public-domain files (for
   example from Wikimedia Commons, `studio/commons.mjs`), never NC or ND licences. Credit them in one line on the
   page and list every stand-in in your report. `[practice]` A stand-in that shows somebody else's property (another
   estate, another shop) must be replaced before launch. `[practice]`
3. A made picture: a rendered scene, an atmosphere, a film of the product working, or an image generated inside a
   written visual system (Art-directing generation). It is never a picture of the real thing (What a generated image
   may stand for). Name it as made in your report.
4. A drawing of the real subject in its true proportions, in the direction's one technique (Drawing).
5. A working object or the product's own data: its working part (the order form, the timetable, the map), a live
   quantity, or a picture drawn from each item's data.

Figures, objects and lit material are raster (a photograph, a render); geometry, diagrams and motion stay vector.
One design skill made this a rule after its heroes kept coming out as SVG silhouettes. `[vendor]`

Never use:

- an empty image slot on a high page;
- an emoji as the hero ([tells.md](tells.md), Imagery);
- decoration with no source in the product: blobs, or an abstract 3D ornament that could sit on any site;
- a made picture passed off as a photograph of the real place, people or product;
- a made-up product screen.

Why real pictures: the best-graded of 72 AI-built landing pages led with real photography and flat factual copy, and
scored above 17 of 20 well-known SaaS sites (one vendor's grading, 2026-11). `[measured]`

## What a generated image may stand for

- Never pass a generated or rendered picture off as the real thing: this business's own place, people or product, or
  the real state of its product. The real thing gets the owner's photograph. Until one exists it gets a labelled
  stand-in (rung 2) or, below high, a labelled slot that names the photograph needed ([floor.md](floor.md), Truth).
  A bakery's own loaves and counter are photographed; a made picture may show grain, flour or early light. A render
  of the product's real screen, from its own HTML with real or labelled sample data, counts as the real screen.
  `[practice]` This is an inference, not a quoted rule: one studio that generated product pictures edited the
  packaging labels by hand because the model altered them. Without the real thing to check against, do not generate
  it.
- Generated imagery is for illustration, atmosphere and mood. `[practice]` Texture has its own rule (Texture and
  3D).
- In NN/g's study (77 US adults, one fictional consulting site, 2026-08), unlabelled AI images were not rated lower
  on trust than stock photographs, but participants who said they suspected AI rated the site lower. `[measured]`
  Before using one, check hands, text, screens and reflections, who is shown and who is missing, and the final crop
  in place, as the study recommends. `[practice]`

## Art-directing generation

On glance, arrival and high screens the picture is made first, before the page ([SKILL.md](../SKILL.md), The loop).
A working screen is built in code, never from a generated image of the screen: in one design skill's blind ratings,
generated images of working screens scored well below code builds. `[vendor]`

- Fix the visual system before generating. Build a reference board in which each image is there for a named reason
  (light, framing, palette, texture, posture), and write a spec: light, composition, colour or film stock, palette,
  people, format. Then generate inside it and refine by hand. `[converged]`
- Where you can, make the style source by hand first (a painted or drawn sample, a real photograph) and generate
  from it with few prompts, as the illustrator of Pentagram's 1,500 Performance.gov icons did. `[practice]`
- Write the prompt as a translation of those decisions: subject, action, location, composition and style, then
  camera, lens, light and film stock. Put exact text in quotes, give each reference image a role, and for an edit
  say "change only X" and list what must stay. Google's and OpenAI's prompting guides agree. `[converged]`
- Retouch what models get wrong: labels, logos, typography, hands, product details. Give the set one shared
  finishing filter so it reads as one shoot. `[practice]` Small text, logo lockups and packaging details remain
  unreliable. `[converged]`

## Photography

- Write the photography spec as light, framing, colour and texture, not adjectives. For example: one warm
  directional light source; the subject off-centre with empty space around it; a named film stock; real, unretouched
  skin. Three brand guides brief photography this way. `[converged]`
- Put text over a photograph only in white or charcoal, over its least detailed area. `[practice]` The contrast
  requirement: ([floor.md](floor.md), Seeing and reading). Grading a photograph to the palette and keeping its light
  under the words: [visual.md](visual.md).

## Drawing

The technique is the direction's decision, written into the contract's imagery row ([contract.md](contract.md), From
brand to interface). No technique is the default. Three published ones show the range:

- A line system. ModuLine uses a single centred 1pt stroke and 8 base colours. `[practice]`
- Gestural line drawing in black and white, as in Notion's first illustrations. `[vendor]`
- A shaded scene. One light direction, a shadow plane and a light edge on each form, three to five depth layers,
  two-stop gradients between neighbouring hues. Anthropic teaches this to its own model for the pages it publishes.
  `[vendor]`

Whichever the direction takes, hold it across the whole set, with a fixed palette and every asset named, so any
piece can sit beside any other. `[practice]`

## Icons

- One family, one stroke weight. Match the stroke to the weight of the body text at the size used, and the corners
  to the direction's radius. `[practice]`
- Lucide left as shipped is part of the recognisable kit ([tells.md](tells.md), Containers and chrome). Alternatives
  with real controls: Material Symbols (fill, weight, grade and optical-size axes), Central Icons (stroke 1, 1.5 or
  2px; corners from sharp to 3px), or a set drawn to the direction. `[vendor]`
- Use one icon size per scene (14 to 16px), and the filled style at 14px and under, where thin outlines go wiry.
  `[practice]` (one designer's published agent skill, 2026-10)
- No icon in a tinted square beside every item. `[practice]` The other icon tells: ([tells.md](tells.md), Tables by
  element).

## Texture and 3D

- Texture as a look comes from the subject's real material: a scan of the paper, the fabric, the print. `[practice]`
  Fine grain that stops a gradient or a render from banding is a tool ([light.md](light.md)); a grain layer as the
  page's only finish is a tell ([tells.md](tells.md), Colour and surface).
- Pre-render 3D as a still or a film by default. Go live with WebGL when the 3D carries information (a product you
  rotate, a route, a configurator) or when it is a high page's one picture and the visitor turns or changes it. Load
  it after the first screen is usable, with a still behind it, a pause control and a still under reduced motion
  ([techniques.md](techniques.md)). `[practice]`

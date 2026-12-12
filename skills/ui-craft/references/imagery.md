# Imagery

Contents: The ladder · What a generated image may stand for · Art-directing generation · Photography ·
Drawing · Icons · Texture and 3D.

## The ladder

Take the first rung you can reach, and finish it properly.

1. The owner's own photographs and real product screens.
2. A licensed real photograph as a labelled stand-in. Use large CC0, CC BY, CC BY-SA or public-domain files (for
   example from Wikimedia Commons), never NC or ND licences. Credit them in one line on the page and list every
   stand-in in your report. `[practice]` A stand-in that shows somebody else's property (another estate, another
   shop) must be replaced before launch. `[practice]`
3. A generated image made inside a written visual system (Art-directing generation), for illustration,
   atmosphere and mood, never as a picture of the real thing (What a generated image may stand for). Label it as
   generated in your report.
4. A drawing of the real subject in its true proportions, in the direction's one technique (Drawing).
5. A typographic anchor or a working object: the product's own working part (the order form, the timetable, the
   map) or real data set large.

Never use:

- an empty image slot on a high page;
- an emoji as the hero ([tells.md](tells.md), Imagery);
- decorative shapes or blobs;
- a CSS or SVG fake of a photograph;
- a made-up product screen.

Why real pictures: the best-graded of 72 AI-built landing pages led with real photography and flat factual copy
("135 pools in 48 countries") and scored above 17 of 20 well-known SaaS sites, in one landing-page vendor's
grading (2026-11). `[measured]` A picture you own also stays put: four Lovable sites rebuilt from the same prompt
brought back almost the same copy and fonts, but not one generated hero photo matched. `[measured]`

## What a generated image may stand for

- Never pass a generated picture off as the real thing: this business's own place, people or product, or the
  real state of its product. The real thing gets the owner's photograph. Until one exists it gets a labelled
  stand-in (rung 2) or, below high, a labelled slot that names the photograph needed ([floor.md](floor.md),
  Truth). A bakery's own loaves and counter are photographed; a generated image may show grain, flour or early
  light. `[practice]` This is an inference, not a quoted rule. GitLab's photography guide bans "visual
  inaccuracies". One studio that generated product pictures edited the packaging labels closely by hand to keep
  the real details, because the model altered them. Without the real thing to check against, do not generate it.
- Generated imagery is for illustration, atmosphere and mood. `[practice]` Texture has its own rule (Texture and
  3D).
- In NN/g's study (77 US adults, workplace hero images on one fictional consulting site, 2026-08), unlabelled AI
  images were not rated lower on trust than stock photographs, but participants who said they suspected AI rated
  the site lower. `[measured]` Before using one, check hands, text, screens and reflections, who is shown and who
  is missing, and the final crop in place, as the study recommends. `[practice]`

## Art-directing generation

Generate nothing while directions are being made: ([direction.md](direction.md), How many directions).

- Fix the visual system before generating. Build a reference board in which each image is there for a named
  reason (light, framing, palette, texture, posture), and write a spec: light, composition, colour or film stock,
  palette, people, format. Then generate inside it and refine by hand. Three studios and one in-house design team
  described this order in 2026. `[converged]`
- Where you can, make the style source by hand first (a painted or drawn sample, a real photograph) and generate
  from it with few prompts. For Pentagram's 1,500 Performance.gov icons, the project's illustrator painted the
  style by hand and would not use more than five prompts. `[practice]`
- Write the prompt as a translation of those decisions: subject, action, location, composition and style, then
  camera, lens, light and film stock. Put exact text in quotes, give each reference image a role, and for an edit
  say "change only X" and list what must stay. Google's and OpenAI's prompting guides agree. `[converged]`
- Retouch what models get wrong: labels, logos, typography, hands, product details. Give the set one shared
  finishing filter so it reads as one shoot. `[practice]` Small text, logo lockups and packaging details remain
  unreliable, by one model maker's account of its own model (2025-11) and two studios' (2026). `[converged]`

## Photography

- Write the photography spec as light, framing, colour and texture, not adjectives. For example: one warm
  directional light source; the subject off-centre with empty space around it; a named film stock; real,
  unretouched skin. Xe's, GitLab's and Klarna's brand guides brief photography this way. `[converged]`
- Put text over a photograph only in white or charcoal, over its least detailed area. `[practice]` The contrast
  requirement: ([floor.md](floor.md), Seeing and reading).

## Drawing

The technique is the direction's decision, written into the contract's imagery row ([contract.md](contract.md),
From brand to interface). No technique is the default. Three published ones show the range:

- A line system. ModuLine uses a single centred 1pt stroke and 8 base colours. `[practice]`
- Gestural line drawing in black and white. Notion's first illustrations were made this way and, in their
  illustrator's words, "stood out among the vector illustrations that most companies were beginning to use".
  `[vendor]`
- A shaded scene. One light direction, a shadow plane and a light edge on each form, three to five depth layers,
  two-stop gradients between neighbouring hues. Anthropic teaches this to its own model for the pages it
  publishes. `[vendor]`

Whichever the direction takes, hold it across the whole set, with a fixed palette and every asset named, so any
piece can sit beside any other. `[practice]`

## Icons

- One family, one stroke weight. Match the stroke to the weight of the body text at the size used, and the
  corners to the direction's radius. `[practice]` Material Symbols makes the match explicit: its weight axis sets
  the stroke, and its grade can be set to the grade of the text beside it. `[vendor]`
- Lucide left as shipped is part of the recognisable kit ([tells.md](tells.md), Containers and chrome).
  Alternatives with real controls:
  Material Symbols (fill, weight, grade and optical-size axes), Central Icons (stroke 1, 1.5 or 2px; corners from
  sharp to 3px), or a set drawn to the direction. `[vendor]`
- Use one icon size per scene (14 to 16px), and the filled style at 14px and under, where thin outlines go
  wiry. `[practice]` (one designer's published agent skill, 2026-10)
- No icon in a tinted square beside every item. `[practice]` The other icon tells: ([tells.md](tells.md), Tables
  by element).

## Texture and 3D

- Take texture only from the subject's real material: a scan of the paper, the fabric, the print. `[practice]` A
  global `feTurbulence` grain overlay is a tell ([tells.md](tells.md), Colour and surface).
- Use WebGL or WebGPU only when the 3D carries information (a product you rotate, a route, a configurator). Load
  it after the first screen is usable, with a still image as the fallback. `[practice]`

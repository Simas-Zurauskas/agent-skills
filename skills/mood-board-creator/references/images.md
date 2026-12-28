# Images: stock, generation, credits

Only the images the cards list, checked and compressed, enter the target's shared `img/`; raw downloads stay in `SCR`.

## Whether an image belongs

Every direction has one outstanding visual ([directions.md](directions.md), The bar), and it is made before the
screens are laid out, because the palette and the light come from it. It does not have to be a photograph or cost
money: a rendered object, a product film in CSS, a lit interface and an openly licensed photograph all qualify.
With no spend allowed, choose among those. A direction may be type-led only when its card says why, and then the
type is the thing that has to be outstanding.

The rules below are for every other picture.

Which rung of imagery fits: `<UC>/references/imagery.md`, The ladder and What a generated image may stand for.
Other photos have four places: avatars, only for people the content says have a photo (the rest get initials); at
most one board mood image per direction, when its source is a place or a scene; one photo inside a screen, when
the direction's visual or the content calls for it; and content photos the product really has (dishes, listings), the same
files in every direction, varying only in crop, grade and frame.

## Stock or generated

- **Stock first** for real places, materials, crowds and anything documentary. **Generation** for a vernacular
  stock lacks, a set in one grade and cast, avatars at a fixed crop, and cutouts. Never caption a stock or
  generated face as a customer, reviewer or staff member. `[practice]`
- Stock comes from Unsplash through the myapis skill. Its demo key allows 50 requests an hour, so search once:
  `unsplash.sh search "QUERY" --num 15`. For each photo used, `unsplash.sh download PHOTO_ID --out <SCR>/stock`
  fires Unsplash's download tracking and prints the attribution line.
- In the page, hotlink the URL the search returned. Unsplash's licence allows free commercial use; its API
  guidelines require the hotlinked `photo.urls`, a credit to the photographer and Unsplash, and a link to the
  photographer's profile ending `?utm_source=<app>&utm_medium=referral`, kept in the entry's `link`. `[spec]`

## Models and calls

List prices from the WaveSpeed MCP server on 2026-12-12. Prices change: quote before spending.

| Job | Model id | USD per image |
| --- | --- | --- |
| Avatars at 32 to 44 px | `wavespeed-ai/flux-schnell`; `wavespeed-ai/z-image/turbo` | 0.003; 0.005 |
| Scenes and mood images, cheapest | `bytedance/seedream-v5.5` | 0.02 to 1.5K; 0.035 at 2K |
| Scenes that must obey light and framing | `google/nano-banana-3/text-to-image`; `openai/gpt-image-2.6-flare/text-to-image` | 0.05 at 1K, 0.07 at 2K; 0.03 (1K low) to 0.12 (2K high), its `xhigh` and `max` tiers more (0.47 at 2K `max`) |
| Type in the direction's world (a poster, a label) | `ideogram-ai/ideogram-v4.6` | 0.06 |
| A vector draft to clean by hand | `recraft-ai/recraft-v4.1/text-to-vector` | 0.10 |
| Edits and relights | `bytedance/seedream-v5.5/edit`; `google/nano-banana-3/edit` | 0.028; 0.055 |

1. **Quote.** `generate_image` or `edit_image` with `estimate_only: true` covers `seedream-5-5` (default),
   `nano-banana-3` and `gpt-image-2.6`, which runs Sunburst, not Flare. Every other model, Flare included:
   `get_model_schema`, `get_price` with the real input, then `run_model`.
2. **Inputs.** Seedream 5.5, Nano Banana 3 and GPT-Image-2.6 Flare take `aspect_ratio` and `resolution` and have
   no `seed`: to reproduce an image, keep the file. FLUX schnell takes `size: "W*H"` and `seed`.
3. **A set.** One anchor image per subject, then edits that say what stays ("same light, same lens, same grade;
   change only the subject"). Collect a returned prediction id with `get_prediction`; download into `SCR`.

## The prompt

A phone snapshot, not a campaign. Name who (the count, then gender, ethnicity, build and age per person); what
they wear; what they do, and where every phone points; an ordinary, specific, slightly messy place; one light
source with its colour and fault ("one fluorescent tube, slightly green"), not a mood; phone-camera habits
(waist height, slightly crooked, a little noise); exclusions (readable text, signage, logos), and a scene with
no sign-bearing surface. Golden hour, "warm light", lens flare, a heroic low angle and a group grinning at the
lens pull toward stock. For objects and food, name the real container, surface, light and mess. Write one recipe
per direction: flow image models return near-redundant images under one conditioning, so boards from one recipe
share one voice. `[measured]` Natural images, one study.

## Four checks

On a contact sheet, stock included, at full and display size. A failure gets one rewrite, or another kind of visual.

1. **Realism.** Hands, one light direction, skin with texture, no melting background, and no legible invented
   word: a readable word is the product's real content or comes out.
2. **Genre and cast.** Would it pass as an ad? Then it fails. Is the cast mixed as asked, build and age included?
3. **What it implies.** Read the picture as a story about the product against the frame's pins and never-rules:
   a phone aimed at someone exercising reads as surveillance in a product built on trust. Check the prompt
   before spending, and the result after.
4. **Working objects.** Compare any tool, machine or part the product's world depends on with a real reference
   photo. In one test, two of three models drew a bike truing stand wrong while the hands were fine. `[measured]`

## Credits

`img/CREDITS.json` holds one entry per referenced image; the target checkers and `--final` assembly fail one without:

```json
[{ "file": "kitchen.webp", "kind": "generated", "source": "bytedance/seedream-v5.5", "prompt": "…", "date": "2026-12-12", "cost": 0.02, "attribution": "Seedream 5.5, stand-in" },
 { "file": "https://images.unsplash.com/photo-…", "kind": "stock", "source": "Name", "query": "…", "date": "2026-12-12", "cost": 0, "licence": "Unsplash License", "attribution": "Name / Unsplash", "link": "https://unsplash.com/@name?utm_source=…&utm_medium=referral" }]
```

`file` (required) is the name inside `img/` or the hotlinked URL; `kind` is `generated`, `stock` or `owner`. The
credits list prints `kind`, `attribution` (else `source`), `licence` and `link`. Each board image gets a one-line
caption. Label every generated image (EU AI Act, Article 50): the file carries no provenance (no C2PA manifest in
three WaveSpeed test outputs, one test `[measured]`).

## Compression

Serve at twice the CSS size. Both tools enlarge a source narrower than `W`: check with `sips -g pixelWidth`.
```sh
cwebp -q 75 -resize W 0 in.jpg -o out.webp     # WebP at width W
sips -Z W in.jpg --out out.jpg                  # JPEG, longest side W
sips -s format jpeg in.png --out out.jpg        # where a JPEG is needed
```

## Grades and drawings

One CSS grade per direction on the shared files, named on its board. CSS shifts tone, colour and print process;
it cannot relight. A relight that is a direction's signature is an edit, named on the board as a cost.

| Look | CSS on the `img` |
| --- | --- |
| Tungsten | `sepia(.3) saturate(1.1) contrast(1.08) brightness(.95)` |
| One-ink print | `grayscale(1) contrast(1.22) brightness(1.06)`; `mix-blend-mode: multiply` over the paper |
| Photocopy | `grayscale(.85) contrast(.85) brightness(1.15)` |
| Black-and-white print | `grayscale(1) contrast(1.35)` |
| Floodlit night | `grayscale(.55) contrast(1.25) brightness(.92)`; a blue `::before` in `mix-blend-mode: color` |
| Fluorescent | `saturate(.82) hue-rotate(-12deg) brightness(1.06) contrast(.9)` |
| On-camera flash | `contrast(1.45) brightness(1.2) saturate(.85)`; a dark radial `::before` |

A mascot or illustration, a generated vector draft included, is specified as a build or cut: shape, parts, face
rules, inks from the direction's tokens, stroke, size, where it may appear, and a kill rule ("cut it if a reviewer
reads it as a children's game"), reviewed at 1× and 3×.

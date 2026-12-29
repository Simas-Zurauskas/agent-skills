# Images: finding, checking, credits

Making a direction's main picture is ui-craft's: `<UC>/references/visual.md` chooses the kind of picture and the
recipe that renders, films, grades or draws it. This file covers the pictures a round takes from elsewhere
(stock, the owner, a generator), the checks every picture passes, and the credits and licences.

Only the images the cards list, checked and compressed, enter the target's shared `img/`; raw downloads stay in `SCR`.

## Where another picture may go

Besides its main picture a direction has four places for photographs: avatars, only for people the content says
have a photo (the rest get initials); at most one mood image on the board, when its source is a place or a
scene; one photo inside a screen, when the card or the content calls for it; and content photos the product
really has (dishes, listings), the same files in every direction, varying only in crop, grade and frame. What a
generated image may stand for: `<UC>/references/imagery.md`.

## Stock or generated

- **Stock first** for real places, materials, crowds and anything documentary. **Generation**, only when the
  plan's image policy allows it, for a vernacular stock lacks, a set in one grade and cast, avatars at a fixed
  crop, and cutouts. Never caption a stock or generated face as a customer, reviewer or staff member.
  `[practice]`
- Wikimedia Commons needs no key: `node <UC>/scripts/studio/commons.mjs "QUERY" --sheet <SCR>/commons` saves a
  contact sheet to judge by eye and a `list.json` with each picture's author, licence and full-size URL. It
  returns CC0 and CC BY pictures; `--sa` adds CC BY-SA, where a cropped or graded copy keeps that licence.
  Download the ones used into `SCR` and keep author, licence and file page for the credit.
- Unsplash comes through the myapis skill. Its demo key allows 50 requests an hour, so search once:
  `unsplash.sh search "QUERY" --num 15`. For each photo used, `unsplash.sh download PHOTO_ID --out <SCR>/stock`
  fires Unsplash's download tracking and prints the attribution line.
- An Unsplash photo is hotlinked: the page uses the URL the search returned. Its licence allows free commercial use; its API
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

On a contact sheet, stock and rendered pictures included, at full and display size. A failure gets one rewrite,
or another kind of picture.

1. **Realism.** Hands, one light direction, skin with texture, no melting background, and no legible invented
   word: a readable word is the product's real content or comes out.
2. **Genre and cast.** Would it pass as an ad? Then it fails. Is the cast mixed as asked, build and age included?
3. **What it implies.** Read the picture as a story about the product against the brief's "Fixed by the owner":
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

`file` (required) is the name inside `img/` or the hotlinked URL; `kind` is `generated`, `stock`, `owner` or
`rendered` (made in this round by a ui-craft recipe: `source` names the script and the scene, and any texture
or model inside it has its own entry). The credits list prints `kind`, `attribution` (else `source`), `licence`
and `link`. Each board image gets a one-line
caption. Label every generated image (EU AI Act, Article 50): the file carries no provenance (no C2PA manifest in
three WaveSpeed test outputs, one test `[measured]`).

## Compression

Serve at twice the CSS size. Both tools enlarge a source narrower than `W`: check with `sips -g pixelWidth`.
```sh
cwebp -q 75 -resize W 0 in.jpg -o out.webp     # WebP at width W
sips -Z W in.jpg --out out.jpg                  # JPEG, longest side W
sips -s format jpeg in.png --out out.jpg        # where a JPEG is needed
```

## Grades

One grade per direction on the shared photographs, named on its board: `<UC>/references/recipes/photograph.md`
has the method. A grade shifts tone and colour; it cannot relight. A relight is an edit, named on the board as
a cost.

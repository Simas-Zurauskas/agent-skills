#!/usr/bin/env python3
"""Standalone target: assemble <out>/round-RR/index.html from round.json — a self-contained static page (no build):
the overview, one section per variant (its board inlined above its phones), one compare strip per screen, round tabs.
With "stage": "concepts" each section is a tile above its first screen, the status reads Concept, and that
screen's strip ("All concepts") follows the overview. Phones load near the viewport (data-src and assets/moodboard.js).
When <out>/img/CREDITS.json exists, a credits list for the images in use closes the page.
The overview (PROGRESS.md beside round.json, then "about", "state", "cut" and "ask" from round.json) is the first section;
--draft with no variants yet publishes it alone.
Also writes <out>/index.html (opens the latest round) and copies the skill's page assets into <out>/assets/.
  python3 assemble-standalone.py round.json               # the whole round (deletes preview-*.html)
Every run but --preview deletes the preview of a candidate moved to the round's cut/ folder (beside round.json).
  python3 assemble-standalone.py round.json --keep-previews  # the whole round, previews kept (mid-build, for the round critic)
  python3 assemble-standalone.py round.json --draft --ready 01,03  # lead-confirmed drafts; early stable pending positions, retain previews
  python3 assemble-standalone.py round.json --final      # require all files and supplied content_specs
  python3 assemble-standalone.py round.json --preview 03  # round-RR/preview-v03.html: one variant, for its builder
Layout: <out>/round-RR/vNN/{head.html, style.css, board.html, screen-<n>.html}, <out>/img/."""
import html, json, os, re, sys
from pathlib import Path
from round_support import (atomic_write, relocate_html, content_issues, stage, publication_ids, credits_html,
                           credit_issues, remove_cut_previews)
from round_page import canvas, caption, compare_html, direction_html, is_wide, overview_html, page_css
if len(sys.argv) < 2 or sys.argv[1] in ('-h', '--help') or sys.argv[-1] == '--preview':
    print(__doc__); sys.exit(2)
if not os.path.isfile(sys.argv[1]): sys.exit(f'assemble-standalone.py: round.json not found: {sys.argv[1]}')
cfg = json.load(open(sys.argv[1]))
OUT = cfg['out']; R = cfg['round']; RD = f'{OUT}/round-{R:02d}'; P = f'r{R}-v'
SKILL = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
style = page_css(cfg, 'standalone')
concepts = stage(cfg) == 'concepts'
preview = sys.argv[sys.argv.index('--preview') + 1] if '--preview' in sys.argv else None

if '--draft' in sys.argv and '--final' in sys.argv:
    sys.exit('--draft and --final are mutually exclusive')
if preview and preview not in cfg['variants']:
    sys.exit(f'unknown preview variant: {preview}')

want = [preview] if preview else list(cfg['variants'])
present = [v for v in want if all(os.path.isfile(f'{RD}/v{v}/{f}') for f in ['board.html', 'head.html', 'style.css'] +
                                  [f'screen-{n}.html' for n, *_ in cfg['screens']])]
ready = publication_ids(cfg, sys.argv)
if ready is not None:
    if ready - set(present): sys.exit('Ready publication refused: incomplete file sets for ' + ', '.join(sorted(ready - set(present))))
    present = [v for v in present if v in ready]
missing = [v for v in want if v not in present]
if '--final' in sys.argv:
    if preview: sys.exit('--final cannot be combined with --preview')
    issues = [f'V{v}: incomplete file set' for v in missing]
    for v in present:
        issues += [f'V{v}: {issue}' for issue in content_issues(cfg, sys.argv[1], lambda n: f'{RD}/v{v}/screen-{n}.html', required=True)]
        issues += [f'V{v}: {issue}' for issue in credit_issues(f'{OUT}/img', [open(f'{RD}/v{v}/{f}', encoding='utf-8').read() for f in
                   ['board.html', 'style.css'] + [f'screen-{n}.html' for n, *_ in cfg['screens']]])]
    if issues: sys.exit('Final assembly refused:\n' + '\n'.join(issues))
if preview and missing:
    sys.exit(f'Preview V{preview}: incomplete file set')

def read(p): return open(p, encoding='utf-8').read()
def figure(v, n, compare=False):
    f = f'v{v}/screen-{n}.html'
    m = re.search(r'<title>(.*?)</title>', read(f'{RD}/{f}'), re.S)
    if not m: sys.exit(f'{RD}/{f}: no <title> (the caption comes from it; expected "R{R} V{v} · <Screen>")')
    t = m.group(1).strip()
    short = re.sub(r'^[^·]*·\s*', '', t)
    at = '' if compare else f' id="{P}{v}-s{n}"'
    window = ' data-window' if is_wide(cfg) else ''
    return (f'<figure class="mb-phone"{at}{window}><figcaption>{caption(cfg, v, n, t, f, compare)}</figcaption>'
            f'<div class="mb-frame"><iframe data-src="{f}" title="{html.escape(short)}" loading="lazy"></iframe></div></figure>')
def board(v):
    b = read(f'{RD}/v{v}/board.html')
    return relocate_html(b, f"v{v}/")

heads = []
for v in present:
    heads.append(read(f'{RD}/v{v}/head.html').strip())
    heads.append(f'<link rel="stylesheet" href="v{v}/style.css">')
rounds = sorted({d.name for d in Path(OUT).glob('round-*') if d.is_dir() and re.fullmatch(r'round-\d\d', d.name)} | {f'round-{R:02d}'})
tabs = '\n'.join(f'      <a href="../{d}/index.html">Round {int(d[6:])}</a>' for d in rounds)
sections = [direction_html(cfg, v, 'mb-section', 'mb-fit', 'mb-row', board(v), read(f'{RD}/v{v}/board.html'),
                           [figure(v, n) for n, *_ in cfg['screens']]) for v in present]
compare = [] if preview else [compare_html(cfg, label, cid, len(present), 'mb-section', 'mb-grid', [figure(v, n, True) for v in present])
                              for n, label, cid in cfg['screens'] if present]
title = f'{cfg.get("project", "Moodboards")} · Round {R}' + (f' · preview V{preview}' if preview else '')
started = {v for v in cfg['variants'] if os.path.isdir(f'{RD}/v{v}') and os.listdir(f'{RD}/v{v}')}
overview = '' if preview else overview_html(cfg, sys.argv[1], present, started, 'mb-section')
used = [read(f'{RD}/v{v}/{f}') for v in present for f in ['board.html', 'style.css'] + [f'screen-{n}.html' for n, *_ in cfg['screens']]]
credits = '' if preview else credits_html(f'{OUT}/img', used, 'mb-section rd-sec mb-credits', 'mb-title', f'r{R}-credits')
body = [*compare, *sections] if concepts else [*sections, *compare]
page = f'''<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{html.escape(title)}</title>
  <link rel="stylesheet" href="../assets/moodboard.css">
  {chr(10).join("  " + h if i else h for i, h in enumerate(heads))}
{style}</head>
<body class="mb-page">
  <header class="mb-header">
    <h1>{html.escape(cfg.get("project", "Moodboards"))} · Explorations</h1>
    <nav class="mb-tabs" aria-label="Rounds">
{tabs}
    </nav>
  </header>
  <main class="mb-body rd-page">
{overview}{chr(10).join(part.rstrip(chr(10)) for part in body if part)}
{credits}  </main>
  <script src="../assets/moodboard.js"></script>
</body>
</html>
'''
target = f'{RD}/preview-v{preview}.html' if preview else f'{RD}/index.html'
# Only the lead's round assembly initializes shared assets. Existing user assets
# are never overwritten; independent builders publish only their preview file.
if not preview:
    for name in ('moodboard.css', 'moodboard.js', 'phone.js'):
        asset = Path(OUT) / 'assets' / name
        if not asset.exists():
            atomic_write(asset, read(f'{SKILL}/targets/standalone/assets/{name}'))
atomic_write(target, page)
if not preview:
    for f in os.listdir(RD):
        if f in {f'preview-v{v}.html' for v in cfg['variants']} and '--keep-previews' not in sys.argv and '--draft' not in sys.argv: os.remove(f'{RD}/{f}')
    remove_cut_previews(RD, r'preview-v(\d+)\.html', cfg, sys.argv[1])
    # every earlier round's page gets the new tab list too, so each round links to every other
    nav = re.compile(r'(<nav class="mb-tabs" aria-label="Rounds">\n).*?(\n    </nav>)', re.S)
    for d in rounds:
        p2 = f'{OUT}/{d}/index.html'
        if d != f'round-{R:02d}' and os.path.exists(p2):
            old_page = read(p2); new_page = nav.sub(lambda m: m.group(1) + tabs + m.group(2), old_page)
            if new_page != old_page: atomic_write(p2, new_page)
    latest = rounds[-1] if rounds else f'round-{R:02d}'
    atomic_write(f'{OUT}/index.html', f'<!doctype html><meta charset="utf-8"><meta http-equiv="refresh" content="0; url={latest}/index.html">'
                                         f'<title>{html.escape(cfg.get("project", "Moodboards"))} · Explorations</title><a href="{latest}/index.html">Latest round</a>\n')
print(f'{os.path.relpath(target, OUT)}: {len(present)} variant(s) {" ".join(present)}; missing: {" ".join(missing) or "none"}')

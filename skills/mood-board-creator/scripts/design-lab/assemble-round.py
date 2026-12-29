#!/usr/bin/env python3
"""Assemble <lab>/src/explorations/round-NN.html from round.json: the overview (PROGRESS.md beside round.json, then every
direction with its state), one section per direction (its board above its screens), then one compare strip per screen.
round.json: "about" {"01": {"idea", "cost", "shot"}}, "cut" [lines], "ask" [lines] and "state" {"01": words} fill the
overview. With "stage": "concepts" a section is a tile above its first screen, and that
screen's strip ("All concepts") comes before the sections. "devices": ["phone", "desktop"] shows every screen on both, with
the lab's own switch, in a lab that has one. "themes" {"01": ["Day", "Night"], …} (1-4 names) adds a theme
switch over a direction and one above the strips, in a lab whose sheet.js drives them.
Every run but --preview deletes the preview of a direction moved to the round's cut/ folder.
A direction still being made is shown too: its unfinished first screen, live, from the moment the file exists.
usage: python3 assemble-round.py round.json [--draft [--ready 01,03]|--final] [--preview NN] [--keep-previews] [--dry [--print]]
  --draft lists every declared direction, ready or not, and works with none yet; --final requires all files and supplied content_specs.
  --preview NN writes only round-preview-rR-vNN.html.
  --dry writes nothing (--print sends the page to stdout); --keep-previews keeps round-preview-rR-v*.html."""
import html, json, os, re, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from round_support import (atomic_write, content_issues, stage, publication_ids, remove_cut_previews)
from round_page import CSS, caption, compare_html, device, devices_of, direction_html, overview_html, page_css
if len(sys.argv) < 2 or sys.argv[1] in ('-h', '--help'): print(__doc__); sys.exit(2)
if not os.path.isfile(sys.argv[1]): sys.exit(f'assemble-round.py: round.json not found: {sys.argv[1]}')
cfg = json.load(open(sys.argv[1]))
R = cfg['round']; EX = os.path.join(cfg['lab'], 'src/explorations'); P = f'r{R}-v'
tokens = Path(cfg['lab']) / 'src/_lab/core/tokens.css'
layout = Path(cfg['lab']) / 'src/_lab/sheet/round.css'  # the lab's own copy of targets/round.css; an older lab has it written into the page
if layout.is_file() and layout.read_bytes() != CSS.read_bytes():
    print(f"note: the lab's {layout.name} differs from this skill's targets/round.css; the page uses the lab's", file=sys.stderr)
if len(devices_of(cfg)) > 1 and not (Path(cfg['lab']) / 'src/_lab/device/device.js').is_file():
    sys.exit('assemble-round.py: this lab shows a screen on one device only; use "viewport", or a newer lab')
style = page_css(cfg, 'lab', devices=tokens.is_file() and 'data-lab-device' in tokens.read_text(encoding='utf-8'), shared=layout.is_file())
concepts = stage(cfg) == 'concepts'
preview = sys.argv[sys.argv.index('--preview') + 1] if '--preview' in sys.argv else None
if '--draft' in sys.argv and '--final' in sys.argv: sys.exit('--draft and --final are mutually exclusive')
if preview and preview not in cfg['variants']: sys.exit(f'unknown preview variant: {preview}')
want = [preview] if preview else list(cfg['variants'])
present = [v for v in want if all(os.path.isfile(f'{EX}/screen-{P}{v}-{n}.html') for n, *_ in cfg['screens'])
           and all(os.path.isfile(f'{EX}/parts/{P}{v}-{p}.html') for p in ('board', 'head'))
           and os.path.isfile(f'{EX}/{P}{v}.css')]
ready = publication_ids(cfg, sys.argv)
if ready is not None:
    if ready - set(present): sys.exit('Ready publication refused: incomplete file sets for ' + ', '.join(sorted(ready - set(present))))
    present = [v for v in present if v in ready]
missing = [v for v in want if v not in present]
if '--final' in sys.argv:
    if preview: sys.exit('--final cannot be combined with --preview')
    issues = [f'V{v}: incomplete file set' for v in missing]
    for v in present:
        issues += [f'V{v}: {issue}' for issue in content_issues(cfg, sys.argv[1], lambda n: f'{EX}/screen-{P}{v}-{n}.html', required=True)]
    if issues: sys.exit('Final assembly refused:\n' + '\n'.join(issues))
if preview and missing: sys.exit(f'Preview V{preview}: incomplete file set')
themes = cfg.get('themes') or {}
if not isinstance(themes, dict): sys.exit('assemble-round.py: "themes" must be {"01": ["Theme 1", …], …}')
for v, names in themes.items():
    if v not in cfg['variants'] or not isinstance(names, list) or not 1 <= len(names) <= 4 \
            or not all(isinstance(n, str) and n.strip() for n in names):
        sys.exit(f'assemble-round.py: "themes" → "{v}": expected 1–4 theme names for a variant of this round')
themes = {v: themes[v] for v in present if v in themes}

def switch(names, attr, label, indent):
    """a theme switch (the lab's .lab-seg pill): theme N = data-vt="N", the first pressed"""
    buttons = ''.join(f'<button type="button" data-vt="{i}" aria-pressed="{"true" if i == 1 else "false"}">'
                      f'{html.escape(n)}</button>' for i, n in enumerate(names, 1))
    return f'{indent}<div class="lab-seg lab-themes" {attr} role="group" aria-label="{label}">{buttons}</div>\n'

def figure(v, n, compare=False):
    f = f'screen-{P}{v}-{n}.html'
    m = re.search(r'<title>(.*?)</title>', open(f'{EX}/{f}').read(), re.S)
    if not m: sys.exit(f'{EX}/{f}: no <title> (the caption comes from it; expected "R{R} V{v} · <Screen>")')
    t = m.group(1).strip()
    short = re.sub(r'^[^·]*·\s*', '', t)  # the frame title is the <title> after its first "·" (yarn links checks)
    at = '' if compare else f' id="{P}{v}-s{n}"'
    return (f'<figure class="lab-screen"{at}{device(cfg)}><figcaption>{caption(cfg, v, n, t, f, compare)}<button data-reset '
            f'class="lab-btn" title="Reset this screen">↺</button></figcaption><div class="phone-frame"><iframe src="{f}" '
            f'title="{html.escape(short, quote=True)}" class="phone-screen" loading="lazy"></iframe></div></figure>')

include = lambda path: f'<include src="{path}">{{}}</include>'  # a body, or the lab's compiler leaves the part's own expressions as text
source = lambda v: open(f'{EX}/parts/{P}{v}-board.html', encoding='utf-8').read()
heads = '\n'.join(f'  {include(f"explorations/parts/{P}{v}-head.html")}' for v in present)
sections = [direction_html(cfg, v, 'lab-sheet-section', 'lab-sheet-fit', 'lab-row', ' ' * 14 + include(f'explorations/parts/{P}{v}-board.html'),
                           source(v), [figure(v, n) for n, *_ in cfg['screens']],
                           switch(themes[v], 'data-lab-themes', 'Theme', ' ' * 12) if v in themes else '') for v in present]
compare = [compare_html(cfg, label, cid, len(present), 'lab-sheet-section', 'lab-sheet-grid', [figure(v, n, True) for v in present])
           for n, label, cid in cfg['screens'] if present]
themes_all = switch([f'Theme {i}' for i in range(1, max(map(len, themes.values())) + 1)], 'data-lab-themes-all',
                    'Theme of every direction', ' ' * 10) if themes else ''
started = {v for v in cfg['variants'] if any(EXP.glob(f'*{P}{v}*'))} if (EXP := Path(EX)).is_dir() else set()
unfinished = {v: f for v in missing for n, *_ in cfg['screens'][:1] if os.path.isfile(f'{EX}/{(f := f"screen-{P}{v}-{n}.html")}')}
overview = '' if preview else overview_html(cfg, sys.argv[1], present, started, 'lab-sheet-section', unfinished=unfinished,
                                              frames=any((Path(cfg['lab']) / 'src/_lab' / f).is_file() for f in ('frame/frame.js', 'sheet/frames.js')))
order = [themes_all + chr(10).join(compare), chr(10).join(sections)]
if not concepts: order.reverse()
page = f'''<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Explorations · Round {R} — Design Lab</title>
  <link rel="stylesheet" href="../styles.css">
  <!-- each variant's fonts + stylesheet: its board is styled by them -->
{heads}
{style}</head>
<body data-section="explorations" class="lab-page">
  <div class="lab-shell">
    <include src="_lab/shell/sidebar.html">{{}}</include>
    <main class="lab-main">
      <header class="lab-header">
        <div>
          <h1>Explorations</h1>
          <include src="explorations/parts/rounds.html">{{}}</include>
        </div>
        <include src="_lab/shell/controls.html">{{}}</include>
      </header>

      <!-- LAB CHROME sheet: [data-lab-sheet] and every lab-* class are workbench components (_lab/sheet/,
           _lab/canvas/canvas.css for screens and boards); rd-* is the round page's layout (_lab/sheet/round.css; its sizes are in the <style>).
           The assembler writes this page: change round.json, PROGRESS.md or a direction's files, not this file. -->
      <div data-lab-sheet class="lab-sheet">
        <div class="lab-sheet-body rd-page">
{overview}{chr(10).join(part.rstrip(chr(10)) for part in order if part)}
        </div>
        <include src="_lab/sheet/sheet.html">{{}}</include>
      </div>
    </main>
  </div>
</body>
</html>
'''
if preview:
    # The variant preview is self-contained within the existing lab shell.
    page = page.replace(chr(10).join(compare), '')
out = f'{EX}/round-preview-{P}{preview}.html' if preview else f'{EX}/round-{R:02d}.html'
if '--dry' in sys.argv:
    if '--print' in sys.argv: print(page)
else:
    atomic_write(out, page)
if not preview and '--draft' not in sys.argv and '--keep-previews' not in sys.argv and '--dry' not in sys.argv:
    for f in os.listdir(EX):
        if f in {f'round-preview-{P}{v}.html' for v in cfg['variants']}: os.remove(f'{EX}/{f}')
if not preview and '--dry' not in sys.argv:
    remove_cut_previews(EX, rf'round-preview-r{R}-v(\d+)\.html', cfg, sys.argv[1])
print(f'{os.path.basename(out)}: {len(present)} variants ({" ".join(present)}); missing: {" ".join(missing) or "none"}', file=sys.stderr)

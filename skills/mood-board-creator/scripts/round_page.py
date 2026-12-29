"""What both assemblers put on the round page around the designs: the overview (progress and every direction), each
direction's head, the labels, the compare strips, and one column width for all of it. Stdlib only."""
import base64
import html
from pathlib import Path
import re
import time

from round_support import stage, review_status

CSS = Path(__file__).resolve().parents[1] / 'targets' / 'round.css'
PHONE = (390, 844, 6)    # width, height, bezel
# Zooms at which a frame keeps whole pixels, so a screen is told its real width.
STEPS_WIDE = (1, 0.9, 0.8, 0.75, 0.7, 0.65, 0.6, 0.55, 0.5, 0.45, 0.4, 0.35, 0.3, 0.25, 0.2)
STEPS_PHONE = (1, 0.8, 0.7, 0.6, 0.5, 0.4, 0.3, 0.2)
PAD = 32                 # px of page left and right of the column
esc = lambda text: html.escape(str(text), quote=True)
SIZES = {'phone': (390, 844), 'desktop': (1440, 900)}


def devices_of(cfg):
    """round.json's "devices": every screen is drawn for each of them, the first one shown first. [] without the key."""
    names = cfg.get('devices') or []
    if not isinstance(names, list) or any(n not in SIZES for n in names) or len(set(names)) != len(names):
        raise ValueError(f'"devices" is a list of {" and ".join(SIZES)}, each once')
    if names and cfg.get('viewport'):
        raise ValueError('"devices" and "viewport" are mutually exclusive')
    return names


def canvas(cfg):
    """(width, height, bezel) of the round's screens."""
    view = cfg.get('viewport')
    if names := devices_of(cfg):
        view = dict(zip(('width', 'height'), SIZES[names[0]]))
    if view is None:
        return PHONE
    width, height = view.get('width'), view.get('height')
    if any(type(n) is not int or n < 200 or n > 4000 for n in (width, height)):
        raise ValueError('viewport requires integer width/height between 200 and 4000')
    return width, height, 2 if width > 600 else 6


def is_wide(cfg):
    return canvas(cfg)[0] > 600


def device(cfg):
    """The Design Lab's name for the canvas, and the attributes a figure needs for it."""
    width, height, _ = canvas(cfg)
    name = {(390, 844): 'phone', (1440, 900): 'desktop', (1280, 800): 'desktop-small'}.get((width, height))
    if name:
        several = devices_of(cfg)
        return f' data-lab-device="{name}"' + (f' data-lab-devices="{" ".join(several)}"' if len(several) > 1 else '')
    return f' data-lab-device="free" style="--lab-device-w: {width}px; --lab-device-h: {height}px"'


def column(cfg):
    """The page's width at full size: one wide screen, or a row of at least three phones."""
    width, _, bezel = canvas(cfg)
    if is_wide(cfg):
        return width + 2 * bezel
    count = max(3, len(cfg['screens']))
    return count * (width + 2 * bezel) + (count - 1) * 40


def board_width(source, cfg):
    """How wide a board is drawn (its root's w-[…px] or width: …px): it is scaled to the column."""
    found = re.search(r'(?:\bw-\[|width:\s*)(\d+)px', source[:source.find('>') + 1] or source[:600])
    return int(found[1]) if found else column(cfg)


def page_css(cfg, target, devices=True, shared=False):
    """Sizes for every window, then round.css. target: lab | standalone. devices: the lab sizes
    frames by data-lab-device itself (an older one does not). shared: the lab loads round.css itself."""
    lab = target == 'lab'
    if len(devices_of(cfg)) > 1 and not lab:
        raise ValueError('"devices" with two names needs a Design Lab; a standalone page shows one: use "viewport"')
    if len(devices_of(cfg)) > 1:  # the lab's own column (sheet/sheet.css) follows the device on show
        return ''
    width, height, bezel = canvas(cfg)
    full, wide = column(cfg), is_wide(cfg)
    box = 'lab-sheet' if lab else 'mb'
    top = '' if lab else ' --rd-top: 53px;'  # the standalone page's own header stands over the top
    outer = width + 2 * bezel

    def sizes(k):
        col = full * k
        per = (2 if col >= 560 else 1) if wide else (3 if col < 560 else 6 if len(cfg['variants']) in (6, 11, 12) else 5)
        gap = 28 if col >= 560 else 12
        small = int((col - gap * (per - 1)) / per / outer * width) / width  # whole px again
        drawn = width * small + 2 * max(1, round(bezel * small))  # a scaled border is never thinner than 1 px
        between = (col - per * drawn) / (per - 1) - 0.5 if per > 1 else 0
        return (f'--rd-k: {k}; --rd-col: {col:.2f}px; --rd-g: {small:.6f}; --rd-gw: {col / small:.2f}px; '
                f'--rd-gap: {between / small:.2f}px;')

    steps = STEPS_WIDE if wide else STEPS_PHONE
    rules = [f'.rd-sec {{ --rd-w: {full}px;{top} {sizes(steps[0])} }}']
    for before, k in zip(steps, steps[1:]):
        rules.append(f'@container {box} (width < {full * before + 2 * PAD:.0f}px) {{ .rd-sec {{ {sizes(k)} }} }}')
    # .rd-page doubles the weight of these over the workbench's own zoom steps, which are tuned for other rows
    fit, grid = ('.lab-sheet-fit', '.lab-sheet-grid') if lab else ('.mb-fit', '.mb-grid')
    rules += [f'.rd-page .rd-sec {fit}.rd-fit.rd-fit {{ zoom: var(--rd-k); --k: var(--rd-k); }}',
              f'.rd-page .rd-sec {grid}.rd-grid.rd-grid {{ zoom: var(--rd-g); --k: var(--rd-g); width: var(--rd-gw); '
              f'gap: calc(60px / var(--rd-g)) var(--rd-gap); padding-top: calc(52px / var(--rd-g)); }}']
    if wide:
        rules.append('.rd-page .rd-sec .rd-row.rd-row { flex-direction: column; flex-wrap: nowrap; }')
    if lab and not devices:
        rules.append(f'.rd-page .phone-frame, .rd-page .phone-frame > iframe {{ width: {width}px; height: {height}px; max-width: none; }}')
        rules.append(f'.rd-page .phone-frame {{ box-sizing: content-box; border-width: {bezel}px; border-radius: {12 if wide else 46}px; }}')
    if not lab:
        rules.append(f'.rd-page .mb-frame, .rd-page .mb-frame > iframe {{ width: {width}px; height: {height}px; }}')
        rules.append(f'.rd-page .mb-frame {{ border-width: {bezel}px; border-radius: {12 if wide else 46}px; }}')
    return '<style>\n' + '\n'.join(rules) + '\n' + ('' if shared else CSS.read_text(encoding='utf-8')) + '</style>\n'


# ---- progress ----

STATES = {'done': 'Done', 'now': 'Now', 'next': 'Next'}


def read_progress(config_path):
    """PROGRESS.md beside round.json: an optional "Now: <one sentence>" line, then "- <step>: done | in progress | next.
    <files>". (now, [(step, done|now|next)], the file's time), or None without the file. The files stay out of the page."""
    path = Path(config_path).resolve().parent / 'PROGRESS.md'
    if not path.is_file():
        return None
    now, steps = '', []
    for line in path.read_text(encoding='utf-8').splitlines():
        if m := re.match(r'\s*Now:\s*(.+)', line):
            now = m[1].strip()
        elif m := re.match(r'\s*[-*]\s+(.+?):\s+(.+)', line):
            state = re.split(r'\.(?:\s|$)', m[2], maxsplit=1)[0].strip().lower()
            if state not in ('done', 'in progress', 'now', 'next'):
                raise ValueError(f'{path}: "{m[1]}" is "{state}"; a step is done, in progress or next. Say more in the "Now:" line')
            steps.append((m[1].strip(), {'in progress': 'now'}.get(state, state)))
    if not steps:
        raise ValueError(f'{path}: no "- <step>: done | in progress | next" line, so the owner would see no progress')
    return now, steps, path.stat().st_mtime


def about(cfg, v, key):
    return str((cfg.get('about') or {}).get(v, {}).get(key, '')).strip()


def picture(cfg, config_path, v):
    """The direction's first screen, small ("shot" in its "about"): written into the page, so no target has to serve it."""
    shot = about(cfg, v, 'shot')
    if not shot:
        return ''
    path = Path(config_path).resolve().parent / shot
    kind = {'.jpg': 'jpeg', '.jpeg': 'jpeg', '.png': 'png', '.webp': 'webp'}.get(path.suffix.lower())
    if not kind or not path.is_file():
        raise ValueError(f'about.{v}.shot: no picture at {path} (jpg, png or webp)')
    if path.stat().st_size > 200_000:
        raise ValueError(f'{path} is {path.stat().st_size // 1000} KB; it is shown 224 px wide, so use the -small.jpg that screen-shot.mjs saves')
    width, height, _ = canvas(cfg)
    data = base64.b64encode(path.read_bytes()).decode('ascii')
    tall = '' if is_wide(cfg) else ' data-tall'
    return (f'<a class="rd-pic" href="#r{cfg["round"]}-v{v}" aria-label="See {esc(cfg["variants"][v])}"{tall} style="--rd-shape: {width} / {height}">'
            f'<img alt="" src="data:image/{kind};base64,{data}"></a>')


def parts_of(cfg, v):
    """(anchor, name) of everything a direction shows, in page order."""
    first = f'r{cfg["round"]}-v{v}'
    return [(f'{first}-board', 'Tile' if stage(cfg) == 'concepts' else 'Board')] + [(f'{first}-s{n}', name) for n, name, *_ in cfg['screens']]


def state_of(cfg, v, present, started):
    """(done|making|waiting, words). round.json's "state" says it in the lead's own words;
    its "making" lists the directions whose builder is at work, so none of them ever reads "Not started"."""
    own = (cfg.get('state') or {}).get(v)
    if v in present:
        draft = stage(cfg) == 'build' and review_status(cfg, v) == 'draft'
        return ('done' if not draft else 'waiting' if own else 'making'), own or ('Draft, still being checked' if draft else 'Ready to look at')
    return ('making', own or 'Being made now') if v in started else ('waiting', own or 'Not started')


def tag_of(cfg, v):
    """The word beside a direction's name: a concept and a draft are always called that."""
    return (cfg.get('state') or {}).get(v) or ('Concept' if stage(cfg) == 'concepts' else review_status(cfg, v).title())


def unfinished_html(cfg, v, href):
    """(live thumbnail, link) of a direction still being made: its real first screen, as it is at this moment."""
    width, height, _ = canvas(cfg)
    wide = is_wide(cfg)
    name = esc(cfg['variants'][v])
    zoom = (224 if wide else 96) / width
    return (f'<span class="rd-pic rd-live" aria-hidden="true"{"" if wide else " data-tall"} style="--rd-shape: {width} / {height}">'
            f'<iframe src="{href}" title="{name}, unfinished" tabindex="-1" loading="lazy" style="width: {width}px; height: {height}px; transform: scale({zoom:.4f})"></iframe></span>',
            f'<a href="{href}">See it as it is now, unfinished</a>')


def overview_html(cfg, config_path, present, started, section, frames=True, unfinished=()):
    """The page's first section: the round's steps, every direction with what is ready, how to read the page, the asks.
    frames: the workbench marks which screens scroll (an older lab does not). unfinished: {id: file} of the directions
    still being made whose first screen exists: the owner sees them grow."""
    unfinished = dict(unfinished)
    started = set(started) | set(unfinished) | set(cfg.get('making') or [])
    R, concepts = cfg['round'], stage(cfg) == 'concepts'
    progress = read_progress(config_path)
    out = [f'    <section class="{section} rd-sec" id="r{R}-progress"><div class="rd-over">', f'      <div class="rd-top"><h2>Round {R}</h2>']
    if progress:
        out.append(f'        <time>Updated {time.strftime("%Y-%m-%d %H:%M", time.localtime(progress[2]))}</time>')
    out.append('      </div>')
    if progress and progress[0]:
        out.append(f'      <p class="rd-now">{esc(progress[0])}</p>')
    if progress:
        out.append('      <ol class="rd-steps" aria-label="Progress">')
        out += [f'        <li data-step="{s}"{" aria-current=" + chr(34) + "step" + chr(34) if s == "now" else ""}>{esc(name)}<small>{STATES[s]}</small></li>' for name, s in progress[1]]
        out.append('      </ol>')
    if cfg['variants']:
        out.append('      <ol class="rd-list" aria-label="Directions">')
        for v, name in cfg['variants'].items():
            done = v in present
            state, words = state_of(cfg, v, present, started)
            title = f'<a href="#r{R}-v{v}">{esc(name)}</a>' if done else esc(name)
            idea, cost = about(cfg, v, 'idea'), about(cfg, v, 'cost')
            text = esc(idea) + (f'<span class="rd-cost"><b>Weak point:</b> {esc(cost)}</span>' if cost else '')
            links = ''.join(f'<a href="#{at}">{esc(part)}</a>' for at, part in parts_of(cfg, v)) if done else ''
            pic = picture(cfg, config_path, v) if done else ''
            if not done and v in unfinished:
                pic, links = unfinished_html(cfg, v, unfinished[v])
            out.append(f'        <li data-status="{"ready" if done else "pending"}"><span class="rd-n">{v}</span>{pic}<h3>{title}</h3>'
                       f'<span class="rd-state" data-state="{state}">{esc(words)}</span>'
                       + (f'<p class="rd-idea">{text}</p>' if text else '')
                       + (f'<nav class="rd-links" aria-label="{esc(name)}">{links}</nav>' if links else '') + '</li>')
        out.append('      </ol>')
    if present:
        strips = ''.join(f'<a href="#{cid}">{esc(label)}</a>' for _, label, cid in cfg['screens'])
        asks = cfg.get('ask') or ['For each direction: keep, push or kill. Push means a good idea that needs a better version.',
                                  'Any part you like in one direction and want in another.']
        out.append('      <div class="rd-foot">')
        out.append('        <div><h3>How to read this page</h3><ul>'
                   f'<li><b>{"Tile" if concepts else "Board"}</b>: a picture that explains the direction. Nothing in it can be pressed.</li>'
                   f'<li><b>{"Browser window" if is_wide(cfg) else "Phone"}</b>: a live screen. Press anything in it, or click its name to open it full size.</li>'
                   + ('<li><b>Mouse sign</b> beside a name: the screen scrolls. Click it, then scroll, or drag its scrollbar.</li>' if frames else
                      '<li><b>Scrolling</b>: drag a screen up, as with a finger, to see if there is more below.</li>') + '</ul></div>')
        out.append('        <div><h3>What to tell me</h3><ul>' + ''.join(f'<li>{esc(a)}</li>' for a in asks) + '</ul></div>')
        out.append(f'        <div><h3>One screen, every direction</h3><nav class="rd-links" aria-label="Compare">{strips}</nav></div>')
        if concepts:
            out.append('        <div><h3>These are concepts</h3><p>Each has its first screen and a tile. The other screens are built for the directions you keep.</p></div>')
        if cfg.get('cut'):
            out.append('        <div><h3>Dropped</h3><ul>' + ''.join(f'<li>{esc(c)}</li>' for c in cfg['cut']) + '</ul></div>')
        out.append('      </div>')
    out.append('    </div></section>\n')
    return '\n'.join(out)


# ---- a direction and a strip ----

def direction_html(cfg, v, section, fit, row, board, source, figures, switch=''):
    """One direction: its head, its idea, the board, the screens. board: the markup that shows it;
    source: the board's own HTML, for its width; figures: one figure per screen."""
    name = esc(cfg['variants'][v])
    parts = parts_of(cfg, v)
    links = ''.join(f'<a href="#{at}">{esc(part)}</a>' for at, part in parts)
    idea = about(cfg, v, 'idea')
    what = 'What the direction is made of' if stage(cfg) == 'concepts' else 'The idea, colours and type'
    return f'''          <section class="{section} rd-sec rd-dir" id="r{cfg['round']}-v{v}">
            <header class="rd-head"><h2><span class="rd-n">{v}</span> {name}</h2><span class="rd-tag">{esc(tag_of(cfg, v))}</span><nav class="rd-links" aria-label="Parts of {name}">{links}</nav></header>
''' + (f'            <p class="rd-idea">{esc(idea)}</p>\n' if idea else '') + switch + f'''            <div class="{fit} rd-fit">
              <div class="rd-board" id="{parts[0][0]}"><p class="rd-label"><b>{parts[0][1]}</b> {what}. A picture, nothing to press.</p>
              <div class="rd-art" style="--rd-board: {board_width(source, cfg)}px">
{board}
              </div></div>
              <div class="{row} rd-row">
''' + '\n'.join('                ' + f for f in figures) + '''
              </div>
            </div>
          </section>'''


def compare_html(cfg, label, cid, count, section, grid, figures):
    head = 'All concepts' if stage(cfg) == 'concepts' else 'Compare'
    return f'''          <section class="{section} rd-sec rd-cmp" id="{cid}">
            <h2>{head} · {esc(label)}</h2>
            <p class="rd-lede">The same screen in {"every direction" if count > 1 else "one direction so far"}. Click a name to open it full size.</p>
            <div class="{grid} rd-grid">
''' + '\n'.join('              ' + f for f in figures) + '''
            </div>
          </section>'''


def caption(cfg, v, n, title, href, compare):
    """The link that names a screen. Its text stays the screen's <title> (the lab checks that); what shows is the screen's
    name inside a direction, and the direction's name in a strip."""
    code, dot, short = title.partition('·')
    if compare:
        return f'<a href="{href}" data-name="{esc(v)} {esc(cfg["variants"][v])}"><span class="rd-code">{esc(title)}</span></a>'
    text = f'<span class="rd-code">{esc(code)}· </span>{esc(short.strip())}' if dot else esc(title)
    where = [s[0] for s in cfg['screens']].index(n) + 1
    total = len(cfg['screens'])
    return (f'<span class="rd-kind">Screen {where} of {total}</span>' if total > 1 else '') + f'<a href="{href}">{text}</a>'

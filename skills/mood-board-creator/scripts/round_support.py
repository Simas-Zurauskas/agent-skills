"""Small shared file/HTML operations for the two round targets (stdlib only)."""
import html
from html.parser import HTMLParser
import json
import os
from pathlib import Path
import re
import tempfile
import time
from urllib.parse import unquote, urljoin, urlsplit, urlunsplit


def atomic_write(path, text):
    """Render first; replace one complete file, never truncate the usable page."""
    path = Path(path)
    path.parent.mkdir(parents=True, exist_ok=True)
    fd, temporary = tempfile.mkstemp(prefix='.' + path.name + '.', dir=path.parent)
    try:
        with os.fdopen(fd, 'w', encoding='utf-8') as stream:
            stream.write(text)
            stream.flush()
            os.fsync(stream.fileno())
        os.chmod(temporary, path.stat().st_mode & 0o777 if path.exists() else 0o644)
        os.replace(temporary, path)
    finally:
        if os.path.exists(temporary):
            os.unlink(temporary)


def relocate_url(value, base):
    parsed = urlsplit(value)
    if not value or value.startswith(('#', '/')) or parsed.scheme or parsed.netloc:
        return value
    # An absolute synthetic origin preserves parent traversal during urljoin.
    resolved = urlsplit(urljoin("https://round.invalid/root/round/" + base, value))
    path = os.path.relpath(resolved.path, "/root/round")
    return urlunsplit(("", "", path, resolved.query, resolved.fragment))


class RelocatedHTML(HTMLParser):
    """Rewrite URL attributes, preserving all text/comments/entities and inline SVG."""
    def __init__(self, base):
        super().__init__(convert_charrefs=False)
        self.base, self.output = base, []

    def handle_starttag(self, tag, attrs):
        self.start(tag, attrs, False)

    def handle_startendtag(self, tag, attrs):
        self.start(tag, attrs, True)

    def start(self, tag, attrs, closed):
        # Keep original attribute spelling (SVG viewBox etc.); HTMLParser's attrs
        # provide decoded URL values while its source position identifies each token.
        raw = self.get_starttag_text()
        import re
        # Consume every attribute, including unrelated quoted values, so text
        # such as data-note='example src="x"' cannot become an actual URL token.
        pattern = re.compile(r'''(\s+)([^\s=/>]+)(\s*=\s*)(?:"([^"]*)"|'([^']*)'|([^\s>]+))''', re.S)
        def replace(match):
            if match[2].lower() not in ('src', 'href', 'xlink:href', 'poster', 'action'):
                return match[0]
            value = html.unescape(next(v for v in match.group(4, 5, 6) if v is not None))
            return ''.join(match.group(1, 2, 3)) + '"' + html.escape(relocate_url(value, self.base), quote=True) + '"'
        self.output.append(pattern.sub(replace, raw))

    def handle_endtag(self, tag): self.output.append(f'</{tag}>')
    def handle_data(self, data): self.output.append(data)
    def handle_comment(self, data): self.output.append(f'<!--{data}-->')
    def handle_entityref(self, name): self.output.append(f'&{name};')
    def handle_charref(self, name): self.output.append(f'&#{name};')
    def handle_decl(self, decl): self.output.append(f'<!{decl}>')
    def handle_pi(self, data): self.output.append(f'<?{data}>')


def relocate_html(source, base):
    parser = RelocatedHTML(base)
    parser.feed(source)
    parser.close()
    return ''.join(parser.output)


class TextHTML(HTMLParser):
    def __init__(self):
        super().__init__()
        self.text, self.hidden = [], 0
    def handle_starttag(self, tag, attrs):
        if tag in ('script', 'style', 'head'): self.hidden += 1
        fields = dict(attrs)
        if not self.hidden and tag == 'input' and fields.get('type', 'text').lower() not in ('hidden', 'password', 'checkbox', 'radio', 'file'):
            self.text.append(fields.get('value') or fields.get('placeholder') or '')
        if not self.hidden and tag == 'textarea' and fields.get('placeholder'):
            self.text.append(fields['placeholder'])
    def handle_endtag(self, tag):
        if tag in ('script', 'style', 'head'): self.hidden = max(0, self.hidden - 1)
    def handle_data(self, data):
        if not self.hidden: self.text.append(data)


def content_issues(cfg, config_path, screen_path, required=False):
    spec = cfg.get('content_specs')
    if spec is None:
        return ['final validation requires content_specs for every declared screen'] if required else []
    if isinstance(spec, str):
        spec = json.loads((Path(config_path).resolve().parent / spec).read_text())
    if not isinstance(spec, dict):
        raise ValueError('content_specs must be a screen-to-strings object or JSON path')
    issues = []
    normalize = lambda value: ' '.join(value.translate(str.maketrans('‘’“”', '\'\'""')).split())
    for number, *_ in cfg['screens']:
        required = spec.get(str(number))
        if not isinstance(required, list) or not required or not all(isinstance(s, str) and s.strip() for s in required):
            issues.append(f'screen {number}: content_specs requires a nonempty string list')
            continue
        path = Path(screen_path(number))
        if not path.is_file():
            issues.append(f'screen {number}: cannot check content_specs; file missing')
            continue
        parser = TextHTML()
        parser.feed(path.read_text())
        text = normalize(' '.join(parser.text))
        issues.extend(f'screen {number}: missing content {value!r}' for value in required if normalize(value) not in text)
    return issues


def publication_ids(cfg, argv):
    """The lead's completed assignments, separate from files still being written."""
    if '--ready' not in argv:
        return None
    if '--draft' not in argv or '--final' in argv or '--preview' in argv:
        raise ValueError('--ready is only valid for shared --draft assembly')
    at = argv.index('--ready') + 1
    if at >= len(argv) or argv[at].startswith('--'):
        raise ValueError('--ready requires a comma-separated ID list (empty is allowed)')
    ids = [item.strip() for item in argv[at].split(',')] if argv[at] else []
    if len(set(ids)) != len(ids) or any(item not in cfg['variants'] for item in ids):
        raise ValueError('--ready requires unique declared variant IDs')
    return set(ids)


def review_status(cfg, variant):
    status = cfg.get('review_status', {}).get(variant, 'draft')
    if status not in ('draft', 'reviewed'):
        raise ValueError(f'review_status[{variant}] must be draft or reviewed')
    return status


def stage(cfg):
    """"concepts" (one hero screen and a tile per candidate) or "build" (the default)."""
    value = cfg.get('stage', 'build')
    if value not in ('concepts', 'build'):
        raise ValueError('stage must be "concepts" or "build"')
    return value


def status_label(cfg, variant):
    """The label over a direction's section: Concept at the concepts stage, else Draft or Reviewed."""
    return 'Concept' if stage(cfg) == 'concepts' else review_status(cfg, variant).title()


def flow_pairs(cfg):
    """Declared links between screens. An explicit "flow" wins, [] included; one declared screen has no flow."""
    if 'flow' in cfg:
        return [tuple(pair) for pair in cfg['flow']]
    screens = [n for n, *_ in cfg['screens']]
    return list(zip(screens, screens[1:] + screens[:1])) if len(screens) > 1 else []


IMAGE_REF = re.compile(r'img/([\w.%/-]+\.(?:jpe?g|png|webp|avif|gif|svg))', re.I)


def image_refs(texts):
    """File names in img/ (subfolders included, %-escapes decoded) that any of these HTML or CSS sources references."""
    return sorted({unquote(name) for text in texts for name in IMAGE_REF.findall(text)})


def load_credits(img_dir):
    """img/CREDITS.json: a list of entries, one per image, each with at least "file". None when absent."""
    path = Path(img_dir) / 'CREDITS.json'
    if not path.is_file():
        return None
    entries = json.loads(path.read_text(encoding='utf-8'))
    if not isinstance(entries, list) or not all(isinstance(e, dict) and isinstance(e.get('file'), str) and e['file'] for e in entries):
        raise ValueError(f'{path}: expected a list of entries, each with a "file"')
    return entries


def credited_name(entry):
    """An entry's file as the name inside img/, or its URL for a hotlinked image."""
    value = entry['file']
    return value if urlsplit(value).scheme else value.rsplit('img/', 1)[-1].lstrip('/')


def credit_issues(img_dir, texts):
    """Every referenced img/ file needs an entry in img/CREDITS.json."""
    names = image_refs(texts)
    if not names:
        return []
    try:
        entries = load_credits(img_dir)
    except (ValueError, json.JSONDecodeError) as error:
        return [str(error)]
    credited = {credited_name(e) for e in entries or []}
    return [f'img/{name} has no entry in img/CREDITS.json' for name in names if name not in credited]


def credits_html(img_dir, texts, section_class, title_class, section_id):
    """The page's closing credits list: entries for images these sources use. Empty without CREDITS.json."""
    try:
        entries = load_credits(img_dir)
    except (ValueError, json.JSONDecodeError):
        entries = None
    if not entries:
        return ''
    joined = '\n'.join(texts)
    names = set(image_refs(texts))
    used = [e for e in entries if (credited_name(e) in joined if urlsplit(e['file']).scheme
                                   else credited_name(e) in names)]
    if not used:
        return ''
    kinds = {'generated': 'Generated', 'stock': 'Stock photo', 'owner': "Owner's image"}
    def line(e):
        parts = [kinds.get(e.get('kind'), str(e.get('kind') or 'Image')), e.get('attribution') or e.get('source'), e.get('licence')]
        text = html.escape(', '.join(str(p) for p in parts if p))
        if e.get('link'):
            text += f' (<a href="{html.escape(e["link"], quote=True)}">profile</a>)'
        return f'<li><code>{html.escape(credited_name(e))}</code>: {text}</li>'
    items = '\n'.join('        ' + line(e) for e in used)
    return (f'    <section class="{section_class}" id="{section_id}">\n'
            f'      <h2 class="{title_class}">Image credits</h2>\n      <ul>\n{items}\n      </ul>\n    </section>\n')


def progress_html(config_path, section_class, title_class, section_id):
    """The owner's progress list, first on the round page: one row per "- <stage>: <state>. <files>" line of the
    PROGRESS.md beside round.json. The files stay out of the page. Empty without that file."""
    path = Path(config_path).resolve().parent / 'PROGRESS.md'
    if not path.is_file():
        return ''
    rows = []
    for line in path.read_text(encoding='utf-8').splitlines():
        if m := re.match(r'\s*[-*]\s+(.+)', line):
            name, _, state = m[1].partition(': ')
            state = re.split(r'\.(?:\s|$)', state, maxsplit=1)[0].strip()
            rows.append(f'        <li style="display:flex;justify-content:space-between;gap:32px;padding:8px 0;border-top:1px solid #8884">'
                        f'<span>{html.escape(name.strip())}</span><strong>{html.escape(state)}</strong></li>')
    if not rows:
        raise ValueError(f'{path}: no "- <stage>: <state>" line, so the owner would see no progress')
    return (f'    <section class="{section_class}" id="{section_id}">\n      <h2 class="{title_class}">Progress</h2>\n'
            f'      <p>Updated {time.strftime("%Y-%m-%d %H:%M", time.localtime(path.stat().st_mtime))}</p>\n'
            f'      <ul style="list-style:none;margin:16px 0 0;padding:0;width:min(720px,80vw);font-size:16px;line-height:24px">\n'
            + '\n'.join(rows) + '\n      </ul>\n    </section>\n')


def viewport_css(cfg, target):
    """Optional product viewport; legacy phone layouts keep their existing CSS.

    Wider screens stack at native size in each direction and compare in pairs.
    These round-local overrides do not rewrite shared or user-owned lab styles.
    """
    viewport = cfg.get('viewport')
    if viewport is None:
        return ''
    width, height = viewport.get('width'), viewport.get('height')
    if any(type(n) is not int or n < 200 or n > 4000 for n in (width, height)):
        raise ValueError('viewport requires integer width/height between 200 and 4000')
    lab = target == 'lab'
    scope = '.lab-sheet' if lab else '.mb-page'
    frame = '.phone-frame' if lab else '.mb-frame'
    row = '.lab-row' if lab else '.mb-row'
    fit = '.lab-sheet-fit' if lab else '.mb-fit'
    grid = '.lab-sheet-grid' if lab else '.mb-grid'
    container = 'lab-sheet' if lab else 'mb'
    wide = width > 600
    block = max(1286, width + 12) if wide else len(cfg['screens']) * (width + 12) + (len(cfg['screens']) - 1) * 40
    compare = 2 * (width + 12) + 24 if wide else 5 * (width + 12) + 96
    rules = [f'{scope} {frame}, {scope} {frame} > iframe {{ width:{width}px; height:{height}px; max-width:none; }}',
             f'{scope} {frame} {{ border-radius:{8 if wide else 36}px; box-sizing:content-box; }}',
             f'{scope} {fit} {{ zoom:1; }}',
             f'{scope} {grid} {{ width:{compare}px; zoom:0.4; }}']
    if wide:
        rules.append(f'{scope} {row} {{ flex-direction:column; gap:80px; }}')
    previous = 1
    for zoom in (0.86, 0.72, 0.6, 0.48, 0.36, 0.24):
        rules.append(f'@container {container} (width < {int(block * previous + 80)}px) {{ {scope} {fit} {{ zoom:{zoom}; }} }}')
        previous = zoom
    # Fit the lower bound of each interval, not its upper bound: otherwise an
    # 800px window gets a strip sized for 900px and clips the first direction.
    for upper, lower in ((1200, 900), (900, 600), (600, 400), (400, 240)):
        rules.append(f'@container {container} (width < {upper}px) {{ {scope} {grid} {{ zoom:{round((lower - 80) / compare, 4)}; }} }}')
    return '<style>\n' + '\n'.join(rules) + '\n</style>'


def stale_previews(folder, pattern, declared):
    """(file name, id) of each preview page in folder whose id round.json no longer declares, such as a candidate
    cut at concepts. pattern is a regex with one group for the id, such as preview-v(\\d+)\\.html."""
    folder = Path(folder)
    if not folder.is_dir():
        return []
    return sorted((f.name, m[1]) for f in folder.iterdir() if (m := re.fullmatch(pattern, f.name)) and m[1] not in declared)


def cut_dir(config_path):
    """The round's cut/ folder, beside round.json: P/round-R/cut/vNN holds a candidate cut at concepts."""
    return Path(config_path).resolve().parent / 'cut'


def cut_ids(config_path, declared):
    """Declared ids that also sit in the round's cut/ folder: a cut id is never reused."""
    return sorted(v for v in declared if (cut_dir(config_path) / f'v{v}').exists())


def remove_cut_previews(folder, pattern, cfg, config_path):
    """Delete the preview of every undeclared id whose files are in cut/. Any other stale preview stays for the
    checker to report: it may be someone else's file."""
    for name, vid in stale_previews(folder, pattern, cfg['variants']):
        if (cut_dir(config_path) / f'v{vid}').exists():
            os.remove(Path(folder) / name)

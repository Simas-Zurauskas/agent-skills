"""Small shared file/HTML operations for the two round targets (stdlib only)."""
import html
from html.parser import HTMLParser
import json
import os
from pathlib import Path
import re
import tempfile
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
    # Tags that sit inside a sentence: "<u>soon</u>." reads "soon.", any other tag separates words.
    INLINE = frozenset('a abbr b bdi cite code del em i ins mark q s small span strong sub sup u wbr'.split())

    def __init__(self):
        super().__init__()
        self.text, self.hidden = [], 0
    def handle_starttag(self, tag, attrs):
        if tag in ('script', 'style', 'head'): self.hidden += 1
        if tag not in self.INLINE: self.text.append(' ')
        fields = dict(attrs)
        if not self.hidden and tag == 'input' and fields.get('type', 'text').lower() not in ('hidden', 'password', 'checkbox', 'radio', 'file'):
            self.text.append(f" {fields.get('value') or fields.get('placeholder') or ''} ")
        if not self.hidden and tag == 'textarea' and fields.get('placeholder'):
            self.text.append(f" {fields['placeholder']} ")
    def handle_endtag(self, tag):
        if tag in ('script', 'style', 'head'): self.hidden = max(0, self.hidden - 1)
        if tag not in self.INLINE: self.text.append(' ')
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
        if isinstance(required, dict):  # {"show": […], "rest": […]}: check-strings.mjs tells the two apart on the render
            parts = [required.get(key, []) for key in ('show', 'rest')]
            required = [s for part in parts for s in part] if all(isinstance(part, list) for part in parts) else None
        if not isinstance(required, list) or not required or not all(isinstance(s, str) and s.strip() for s in required):
            issues.append(f'screen {number}: content_specs requires a nonempty string list, or "show" and "rest" lists')
            continue
        path = Path(screen_path(number))
        if not path.is_file():
            issues.append(f'screen {number}: cannot check content_specs; file missing')
            continue
        parser = TextHTML()
        parser.feed(path.read_text())
        text = normalize(''.join(parser.text))
        issues.extend(f'screen {number}: missing content {value!r}' for value in required if normalize(value) not in text)
    return issues


def publication_ids(cfg, argv):
    """The lead's completed assignments, separate from files still being written."""
    if '--ready' not in argv:
        if 'ready' not in cfg or '--draft' not in argv:
            return None
        ids = cfg['ready']
        if not isinstance(ids, list) or len(set(ids)) != len(ids) or any(item not in cfg['variants'] for item in ids):
            raise ValueError('"ready" requires a list of unique declared variant IDs')
        return set(ids)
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
    """"concepts" (the first screen and a tile per direction) or "build" (the default)."""
    value = cfg.get('stage', 'build')
    if value not in ('concepts', 'build'):
        raise ValueError('stage must be "concepts" or "build"')
    return value


def flow_pairs(cfg):
    """Declared links between screens. An explicit "flow" wins, [] included; one declared screen has no flow."""
    if 'flow' in cfg:
        return [tuple(pair) for pair in cfg['flow']]
    screens = [n for n, *_ in cfg['screens']]
    return list(zip(screens, screens[1:] + screens[:1])) if len(screens) > 1 else []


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

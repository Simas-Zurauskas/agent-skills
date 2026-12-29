"""Focused artifact/recovery tests. All scratch files stay in the isolated lab."""
from concurrent.futures import ThreadPoolExecutor
import importlib.util
import json
import os
from pathlib import Path
import re
import subprocess
import sys
import tempfile
import unittest
from unittest.mock import patch

ROOT = Path(__file__).resolve().parents[1]
TMP = Path(os.environ.get('MOOD_TEST_TMP', tempfile.gettempdir())) / 'mood-assembly-tests'
TMP.mkdir(parents=True, exist_ok=True)
sys.path.insert(0, str(ROOT / 'scripts'))
from round_support import atomic_write, relocate_html
from round_page import board_width, page_css


class AssemblyTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory(dir=TMP)
        self.addCleanup(self.temp.cleanup)
        self.base = Path(self.temp.name)
        self.out = self.base / 'out'
        self.config = self.base / 'round.json'
        self.cfg = {'out': str(self.out), 'lab': str(self.base / 'lab'), 'round': 1,
                    'variants': {f'{n:02}': f'Direction {n}' for n in range(1, 7)},
                    'screens': [['1', 'Home', 'compare-home']]}
        self.save()

    def save(self): self.config.write_text(json.dumps(self.cfg))

    def run_script(self, name, *args, success=True, env=None):
        result = subprocess.run([sys.executable, str(ROOT / 'scripts' / name), *map(str, args)], capture_output=True, text=True, env=env)
        if success:
            self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
        else:
            self.assertNotEqual(result.returncode, 0, result.stdout + result.stderr)
        return result

    def variant(self, v='01', lab=False):
        if lab:
            directory = Path(self.cfg['lab']) / 'src/explorations'
            (directory / 'parts').mkdir(parents=True, exist_ok=True)
            paths = {'head': directory / f'parts/r1-v{v}-head.html', 'board': directory / f'parts/r1-v{v}-board.html', 'css': directory / f'r1-v{v}.css', 'screen': directory / f'screen-r1-v{v}-1.html'}
            link = f'screen-r1-v{v}-1.html'
        else:
            directory = self.out / f'round-01/v{v}'
            directory.mkdir(parents=True, exist_ok=True)
            paths = {'head': directory / 'head.html', 'board': directory / 'board.html', 'css': directory / 'style.css', 'screen': directory / 'screen-1.html'}
            link = 'screen-1.html'
        paths['head'].write_text('')
        paths['board'].write_text(f'<article class="r1-v{v}">A board</article>')
        paths['css'].write_text(f'.r1-v{v} {{ color: black; }}')
        paths['screen'].write_text(f'<html><head><title>R1 V{v} · Home</title></head><body class="r1-v{v}">Hello Sam<a href="{link}">Home</a>' + ('' if lab else '<script src="../../assets/phone.js"></script>') + '</body></html>')
        return paths

    def hero(self, v, n='2', title='Today'):
        """A standalone variant whose only screen is screen-<n>, with no links, and the shared phone script."""
        files = self.variant(v)
        files['screen'].unlink()
        (files['screen'].parent / f'screen-{n}.html').write_text(f'<title>R1 V{v} · {title}</title><body class="r1-v{v}">Hello Sam<script src="../../assets/phone.js"></script></body>')
        (self.out / 'assets').mkdir(parents=True, exist_ok=True)
        (self.out / 'assets/phone.js').touch()
        return files

    def test_url_relocation_keeps_original_resource_identity(self):
        source = '''<svg viewBox="0 0 10 10"><use href='#symbol'/></svg><img src='../../img/a.png?q=1&amp;x=2#crop'><img src="local.png"><img src="../shared.png"><img src="data:image/png;base64,abc"><img src="https://cdn.test/a.png"><img src="//cdn.test/b.png">'''
        relocated = relocate_html(source, 'v01/')
        for expected in ('viewBox="0 0 10 10"', 'href="#symbol"', 'src="../img/a.png?q=1&amp;x=2#crop"', 'src="v01/local.png"', 'src="shared.png"', 'src="data:image/png;base64,abc"', 'src="https://cdn.test/a.png"', 'src="//cdn.test/b.png"'):
            self.assertIn(expected, relocated)
        source = '''<img data-note='example src="keep.png"' src="real.png" aria-label="href='keep'">'''
        self.assertEqual(relocate_html(source, 'v01/'), source.replace('src="real.png"', 'src="v01/real.png"'))

    def test_early_round_partial_publish_and_final_refusal_preserve_page(self):
        self.run_script('assemble-standalone.py', self.config, '--draft')
        page = self.out / 'round-01/index.html'
        self.assertEqual(page.read_text().count('data-status="pending"'), 6)
        self.variant()
        self.run_script('assemble-standalone.py', self.config, '--draft')
        published = page.read_bytes()
        self.assertEqual(published.count(b'data-status="pending"'), 5)
        self.assertIn(b'<span class="rd-tag">Draft</span>', published)
        self.run_script('assemble-standalone.py', self.config, '--final', success=False)
        self.assertEqual(page.read_bytes(), published)
        self.run_script('check-standalone.py', self.config, '--draft')
        self.run_script('check-standalone.py', self.config, '--final', success=False)

    def test_ready_publication_ignores_active_siblings_and_preserves_strict_final(self):
        for lab in (False, True):
            with self.subTest(lab=lab):
                script = 'design-lab/assemble-round.py' if lab else 'assemble-standalone.py'
                self.variant('01', lab=lab)
                active = self.variant('02', lab=lab)
                active['screen'].write_text('<html>writer has not added a title yet</html>')
                page = Path(self.cfg['lab']) / 'src/explorations/round-01.html' if lab else self.out / 'round-01/index.html'
                self.run_script(script, self.config, '--draft', '--ready', '01')
                published = page.read_bytes()
                self.assertEqual(published.count(b'data-status="pending"'), 5)
                self.assertNotIn((b'iframe src="screen-r1-v02-1.html' if lab else b'iframe data-src="v02/screen-1.html'), published)
                self.assertIn((b'iframe src="screen-r1-v01-1.html' if lab else b'iframe data-src="v01/screen-1.html'), published)
                for ids in ('01,01', '01,99', '01,03'):
                    self.run_script(script, self.config, '--draft', '--ready', ids, success=False)
                    self.assertEqual(page.read_bytes(), published)
                self.run_script(script, self.config, '--final', '--ready', '01', success=False)
                self.assertEqual(page.read_bytes(), published)
                self.run_script(script, self.config, '--draft', '--ready', '')
                self.assertEqual(page.read_bytes().count(b'data-status="pending"'), 6)
                self.variant('02', lab=lab)
                self.run_script(script, self.config, '--draft', '--ready', '01,02')
                self.assertEqual(page.read_bytes().count(b'data-status="pending"'), 4)

    def test_final_content_css_and_review_labels(self):
        self.cfg['variants'] = {'01': 'One'}
        self.cfg['content_specs'] = {'1': ['Hello Sam']}
        self.cfg['review_status'] = {'01': 'reviewed'}
        self.save()
        files = self.variant()
        self.run_script('assemble-standalone.py', self.config, '--final')
        page = self.out / 'round-01/index.html'
        self.assertIn('</span> One</h2><span class="rd-tag">Reviewed</span>', page.read_text())
        old = page.read_bytes()
        self.cfg['content_specs']['1'] = ['Missing content']; self.save()
        self.run_script('assemble-standalone.py', self.config, '--final', success=False)
        self.assertEqual(page.read_bytes(), old)

        self.cfg.pop('content_specs'); self.save()
        self.run_script('assemble-standalone.py', self.config, '--final', success=False)
        self.run_script('check-standalone.py', self.config, '--final', success=False)
        self.assertEqual(page.read_bytes(), old)
        files['css'].unlink()
        self.run_script('assemble-standalone.py', self.config, '--final', success=False)
        self.assertEqual(page.read_bytes(), old)

    def test_content_specs_take_show_and_rest_lists_and_refuse_other_shapes(self):
        self.cfg['variants'] = {'01': 'One'}
        self.cfg['content_specs'] = {'1': {'show': ['Hello Sam'], 'rest': ['Home']}}; self.save()
        self.variant()
        self.run_script('assemble-standalone.py', self.config, '--final')
        self.run_script('check-standalone.py', self.config, '--final')
        self.cfg['content_specs'] = {'1': {'show': ['Hello Sam'], 'rest': ['Waits nowhere']}}; self.save()
        result = self.run_script('check-standalone.py', self.config, '--final', success=False)
        self.assertIn("missing content 'Waits nowhere'", result.stdout + result.stderr)
        for bad in ({'show': 'Hello Sam'}, {'show': [], 'rest': []}, {}, {'rest': ['']}):
            self.cfg['content_specs'] = {'1': bad}; self.save()
            result = self.run_script('check-standalone.py', self.config, '--final', success=False)
            self.assertIn('"show" and "rest" lists', result.stdout + result.stderr)

    def test_a_picture_rendered_for_the_round_is_credited_as_such(self):
        self.cfg['variants'] = {'01': 'One'}; self.cfg['screens'] = [['2', 'Today', 'compare-today']]; self.save()
        files = self.hero('01')
        img = self.out / 'img'; img.mkdir(parents=True)
        (img / 'stage.webp').write_bytes(b'webp')
        files['board'].write_text('<article class="r1-v01"><img src="../../img/stage.webp" alt=""></article>')
        (img / 'CREDITS.json').write_text(json.dumps([{'file': 'stage.webp', 'kind': 'rendered', 'source': 'stage.py, scene v01.py'}]))
        self.run_script('check-standalone.py', self.config)
        self.run_script('assemble-standalone.py', self.config, '--draft')
        self.assertIn('Rendered for this round, stage.py, scene v01.py', (self.out / 'round-01/index.html').read_text())
        # a film is credited like a picture
        (img / 'loop.mp4').write_bytes(b'mp4')
        files['board'].write_text('<article class="r1-v01"><video src="../../img/loop.mp4" muted loop></video></article>')
        result = self.run_script('check-standalone.py', self.config, success=False)
        self.assertIn('img/loop.mp4 has no entry in img/CREDITS.json', result.stdout)

    def test_final_accepts_native_text_input_content_without_duplicated_labels(self):
        self.cfg['variants'] = {'01': 'One'}
        self.cfg['content_specs'] = {'1': ['09 Nov, 16:00', 'Search shipments']}; self.save()
        files = self.variant()
        files['screen'].write_text('<title>R1 V01 · Detail</title><body><input value="09 Nov, 16:00"><input placeholder="Search shipments"></body>')
        self.run_script('assemble-standalone.py', self.config, '--final')
        files['screen'].write_text('<title>R1 V01 · Detail</title><body><input type="hidden" value="09 Nov, 16:00"><input placeholder="Search shipments"></body>')
        self.run_script('assemble-standalone.py', self.config, '--final', success=False)

    def test_concurrent_previews_never_write_shared_assets_or_round(self):
        self.run_script('assemble-standalone.py', self.config, '--draft')
        paths = [self.out / 'round-01/index.html', *sorted((self.out / 'assets').iterdir())]
        before = {str(p): (p.read_bytes(), p.stat().st_mtime_ns) for p in paths}
        for v in ('01', '02', '03'): self.variant(v)
        with ThreadPoolExecutor(max_workers=3) as pool:
            list(pool.map(lambda v: self.run_script('assemble-standalone.py', self.config, '--preview', v), ('01', '02', '03')))
        self.assertEqual(before, {str(p): (p.read_bytes(), p.stat().st_mtime_ns) for p in paths})
        for v in ('01', '02', '03'):
            self.assertIn('<span class="rd-tag">Draft</span>', (self.out / f'round-01/preview-v{v}.html').read_text())
        asset = self.out / 'assets/moodboard.css'; asset.write_text('/* user work */')
        unrelated = self.out / 'round-01/preview-v-user-notes.html'; unrelated.write_text('keep')
        other_round = self.out / 'round-01/preview-v99.html'; other_round.write_text('prior user output')
        self.run_script('assemble-standalone.py', self.config)
        self.assertEqual(asset.read_text(), '/* user work */')
        self.assertEqual(unrelated.read_text(), 'keep')
        self.assertEqual(other_round.read_text(), 'prior user output')

    def test_desktop_viewport_is_round_local_and_validated_before_publication(self):
        self.cfg['viewport'] = {'width': 1366, 'height': 900}; self.save()
        for script in ('assemble-standalone.py', 'design-lab/assemble-round.py'):
            self.run_script(script, self.config, '--draft')
        for page in (self.out / 'round-01/index.html', Path(self.cfg['lab']) / 'src/explorations/round-01.html'):
            self.assertIn('--rd-w: 1370px;', page.read_text())
            self.assertIn('flex-direction: column', page.read_text())
        self.assertIn('iframe { width: 1366px; height: 900px; }', (self.out / 'round-01/index.html').read_text())
        with self.assertRaises(ValueError): page_css({**self.cfg, 'viewport': {'width': -1, 'height': 900}}, 'lab')
        old = (self.out / 'round-01/index.html').read_bytes()
        self.cfg['viewport']['width'] = '1366'; self.save()
        self.run_script('assemble-standalone.py', self.config, '--draft', success=False)
        self.assertEqual((self.out / 'round-01/index.html').read_bytes(), old)

    def test_concepts_stage_assembles_eight_candidates_with_one_screen_draft_then_final(self):
        self.cfg.update({'stage': 'concepts', 'variants': {f'{n:02}': f'Candidate {n}' for n in range(1, 9)},
                         'screens': [['2', 'Today', 'compare-today']], 'content_specs': {'2': ['Hello Sam']}})
        self.save()
        for v in ('01', '02', '03'):
            self.hero(v)
        self.run_script('assemble-standalone.py', self.config, '--draft', '--ready', '01,02')
        page = (self.out / 'round-01/index.html').read_text()
        self.assertEqual(page.count('data-status="pending"'), 6)
        self.assertIn('</span> Candidate 1</h2><span class="rd-tag">Concept</span>', page)
        self.assertIn('These are concepts', page)
        self.assertLess(page.index('id="r1-progress"'), page.index('All concepts · Today'))
        self.assertLess(page.index('All concepts · Today'), page.index('id="r1-v01"'))
        self.run_script('assemble-standalone.py', self.config, '--final', success=False)
        for v in ('04', '05', '06', '07', '08'):
            self.hero(v)
        self.run_script('check-standalone.py', self.config, '--final')  # one screen: no default flow to fail
        self.run_script('assemble-standalone.py', self.config, '--final')
        page = (self.out / 'round-01/index.html').read_text()
        self.assertEqual(page.count('<span class="rd-tag">Concept</span>'), 8)
        self.assertEqual(page.count('iframe data-src="v'), 16)  # each hero in its section and in the strip
        self.assertNotIn('<iframe src=', page)

    def test_checkers_honour_an_empty_flow_and_default_flow_still_binds(self):
        self.cfg['screens'] = [['1', 'Home', 'compare-home'], ['2', 'Today', 'compare-today']]
        self.cfg['variants'] = {'01': 'One'}; self.save()
        self.hero('01')
        (self.out / 'round-01/v01/screen-1.html').write_text('<title>R1 V01 · Home</title><body class="r1-v01"><a href="screen-2.html">Today</a><script src="../../assets/phone.js"></script></body>')
        result = self.run_script('check-standalone.py', self.config, success=False)
        self.assertIn('screen-2 has no link to screen-1', result.stdout)
        self.cfg['flow'] = []; self.save()
        self.run_script('check-standalone.py', self.config)

    def test_referenced_images_need_credits_and_the_page_lists_them(self):
        self.cfg['variants'] = {'01': 'One'}; self.cfg['screens'] = [['2', 'Today', 'compare-today']]; self.save()
        files = self.hero('01')
        img = self.out / 'img'; img.mkdir(parents=True)
        (img / 'dock.webp').write_bytes(b'webp')
        files['board'].write_text('<article class="r1-v01"><img src="../../img/dock.webp" alt=""></article>')
        result = self.run_script('check-standalone.py', self.config, success=False)
        self.assertIn('img/dock.webp has no entry in img/CREDITS.json', result.stdout)
        (img / 'CREDITS.json').write_text(json.dumps([{'file': 'dock.webp', 'kind': 'stock', 'source': 'A. Photographer',
                                                       'licence': 'Unsplash License', 'attribution': 'Photo: A. Photographer / Unsplash'},
                                                      {'file': 'unused.webp', 'kind': 'generated', 'source': 'some-model'}]))
        self.run_script('check-standalone.py', self.config)
        self.run_script('assemble-standalone.py', self.config, '--draft')
        page = (self.out / 'round-01/index.html').read_text()
        self.assertIn('Image credits', page)
        self.assertIn('Photo: A. Photographer / Unsplash', page)
        self.assertNotIn('unused.webp', page)
        self.assertLess(page.index('id="r1-v01"'), page.index('id="r1-credits"'))

    def test_the_page_says_what_everything_is(self):
        """Both targets: every link of the overview and of a direction's head lands on something, a screen is named by
        itself in its direction and by the direction in a strip, and the lab's caption text stays the <title>."""
        self.cfg.update(viewport={'width': 1440, 'height': 900}, variants={'01': 'Day & night', '02': 'Two', '03': 'Three'},
                        about={'01': {'idea': 'An <idea>', 'cost': 'dim.'}}, cut=['04 Four: like 02'], state={'02': 'Needs work'})
        self.save()
        (self.base / 'PROGRESS.md').write_text('Now: Building <two>.\n- Look: done\n- Build: in progress. a.md\n- Pick: next\n')
        for lab in (False, True):
            with self.subTest(lab=lab):
                self.variant('01', lab=lab); self.variant('02', lab=lab)
                self.run_script('design-lab/assemble-round.py' if lab else 'assemble-standalone.py', self.config, '--draft')
                page = (Path(self.cfg['lab']) / 'src/explorations/round-01.html' if lab else self.out / 'round-01/index.html').read_text()
                ids = re.findall(r'\sid="([^"]+)"', page)
                self.assertEqual(len(ids), len(set(ids)))
                self.assertEqual(set(re.findall(r'href="#([^"]+)"', page)) - set(ids), set())
                for text in ('Building &lt;two&gt;.', 'An &lt;idea&gt;', 'dim.', '04 Four: like 02', 'Needs work', 'Day &amp; night',
                             '<li data-step="next">Pick<small>Next</small></li>', 'data-name="02 Two"'):
                    self.assertIn(text, page)
                self.assertEqual((page.count('data-status="ready"'), page.count('data-status="pending"')), (2, 1))
                self.assertIn('<span class="rd-code">R1 V01 · </span>Home</a>', page)
                self.assertEqual(page.count('data-lab-device="desktop"' if lab else 'data-window>'), 4)
        (self.base / 'PROGRESS.md').write_text('- Build: nearly there\n')
        self.run_script('assemble-standalone.py', self.config, '--draft', success=False)

    def test_a_board_is_scaled_from_its_own_width(self):
        self.assertEqual(board_width('<div class="lab-board r1-v01 w-[1286px]"><p style="width:9px">', self.cfg), 1286)
        self.assertEqual(board_width('<div class="mb-board" style="width: 1444px">', self.cfg), 1444)
        self.assertEqual(board_width('<div class="lab-board"><p class="w-[80px]">', self.cfg), 1286)

    def test_an_older_lab_gets_its_frame_sizes_from_the_page(self):
        self.cfg['viewport'] = {'width': 1440, 'height': 900}; self.save()
        page = Path(self.cfg['lab']) / 'src/explorations/round-01.html'
        size = '.phone-frame > iframe { width: 1440px; height: 900px'
        self.run_script('design-lab/assemble-round.py', self.config, '--draft')
        self.assertIn(size, page.read_text())
        tokens = Path(self.cfg['lab']) / 'src/_lab/core/tokens.css'; tokens.parent.mkdir(parents=True)
        tokens.write_text('[data-lab-device="desktop"] {}')
        self.run_script('design-lab/assemble-round.py', self.config, '--draft')
        self.assertNotIn(size, page.read_text())

    def test_a_direction_shows_its_picture_and_the_reading_help_fits_the_lab(self):
        self.variant(lab=True)
        page = Path(self.cfg['lab']) / 'src/explorations/round-01.html'
        self.cfg['about'] = {'01': {'idea': 'Opens on the day.', 'shot': 'shots/one.jpg'}}; self.save()
        self.run_script('design-lab/assemble-round.py', self.config, '--draft', success=False)  # no such file
        shot = self.base / 'shots/one.jpg'; shot.parent.mkdir(); shot.write_bytes(b'x' * 200_001)
        self.run_script('design-lab/assemble-round.py', self.config, '--draft', success=False)  # a full screenshot, not the small one
        shot.write_bytes(b'jpeg')
        self.run_script('design-lab/assemble-round.py', self.config, '--draft')
        self.assertIn('<img alt="" src="data:image/jpeg;base64,anBlZw==">', page.read_text())
        self.assertNotIn('scrollbar', page.read_text().split('</style>')[-1])
        frames = Path(self.cfg['lab']) / 'src/_lab/sheet/frames.js'; frames.parent.mkdir(parents=True); frames.write_text('')
        self.run_script('design-lab/assemble-round.py', self.config, '--draft')
        self.assertIn('drag its scrollbar', page.read_text())

    def test_lab_checker_reports_missing_credits_and_honours_single_screen_flow(self):
        binary = self.base / 'bin'; binary.mkdir()
        yarn = binary / 'yarn'; yarn.write_text('#!/bin/sh\nexit 0\n'); yarn.chmod(0o755)
        env = {**os.environ, 'PATH': str(binary) + os.pathsep + os.environ['PATH']}
        self.cfg['variants'] = {'01': 'One'}; self.save()
        files = self.variant(lab=True)
        files['screen'].write_text('<title>R1 V01 · Home</title><body class="r1-v01">Hello Sam</body>')  # no self-link
        self.run_script('design-lab/check-round.py', self.config, '--draft', env=env)
        img = Path(self.cfg['lab']) / 'src/explorations/img'; img.mkdir()
        (img / 'dock.webp').write_bytes(b'webp')
        files['css'].write_text('.r1-v01 { background: url(img/dock.webp); }')
        result = self.run_script('design-lab/check-round.py', self.config, '--draft', success=False, env=env)
        self.assertIn('img/dock.webp has no entry in img/CREDITS.json', result.stdout)
        (img / 'CREDITS.json').write_text(json.dumps([{'file': 'img/dock.webp', 'kind': 'generated'}]))
        self.run_script('design-lab/check-round.py', self.config, '--draft', env=env)

    def test_lab_checker_allows_only_the_marked_script(self):
        binary = self.base / 'bin'; binary.mkdir()
        yarn = binary / 'yarn'; yarn.write_text('#!/bin/sh\nexit 0\n'); yarn.chmod(0o755)
        env = {**os.environ, 'PATH': str(binary) + os.pathsep + os.environ['PATH']}
        self.cfg['variants'] = {'01': 'One'}; self.save()
        screen = self.variant(lab=True)['screen']
        page = '<title>R1 V01 · Home</title><body class="r1-v01">Hello Sam<script%s>1</script></body>'
        screen.write_text(page % ' data-lab-script')
        self.run_script('design-lab/check-round.py', self.config, '--draft', env=env)
        screen.write_text(page % ' data-other')
        result = self.run_script('design-lab/check-round.py', self.config, '--draft', success=False, env=env)
        self.assertIn('<script> without data-lab-script', result.stdout)

    def test_resume_destination_change_invalidates_review_and_keeps_all_node_ids(self):
        state = self.base / 'state.json'; artifact = self.base / 'capture.png'; artifact.write_bytes(b'proof')
        self.run_script('run-state.py', 'init', '--state', state, '--input', self.config)
        self.run_script('run-state.py', 'record', '--state', state, '--variant', '01', '--artifact', artifact,
                        '--target-id', 'canvas-A', '--node-id', '1:1', '--node-id', '1:2', '--status', 'reviewed')
        record = json.loads(state.read_text())['variants']['01']
        self.assertEqual(record['node_id'], ['1:1', '1:2'])
        self.assertEqual(record['status'], 'reviewed')
        self.run_script('run-state.py', 'record', '--state', state, '--variant', '01', '--target-id', 'canvas-B')
        self.assertEqual(json.loads(state.read_text())['variants']['01']['status'], 'draft')

    def test_atomic_replace_failure_retains_prior_bytes_and_cleans_temp(self):
        page = self.base / 'page.html'; page.write_text('usable')
        with patch('round_support.os.replace', side_effect=OSError('simulated disk failure')):
            with self.assertRaises(OSError): atomic_write(page, 'new incomplete publication')
        self.assertEqual(page.read_text(), 'usable')
        self.assertEqual(sorted(p.name for p in self.base.iterdir()), ['page.html', 'round.json'])

    def test_progress_is_on_the_page_before_any_direction_and_survives_every_assembly(self):
        full = dict(self.cfg)
        for lab in (False, True):
            with self.subTest(lab=lab):
                script = 'design-lab/assemble-round.py' if lab else 'assemble-standalone.py'
                page = Path(self.cfg['lab']) / 'src/explorations/round-01.html' if lab else self.out / 'round-01/index.html'
                progress = self.base / 'PROGRESS.md'
                progress.write_text('# Round 1\n- Research: in progress. research/secret-file.md\n- Concepts <8>: next\n')
                self.cfg = {**full, 'stage': 'concepts', 'variants': {}, 'screens': []}
                self.save()
                self.run_script(script, self.config, '--draft')
                text = page.read_text()
                self.assertIn('id="r1-progress"', text)
                self.assertIn('<li data-step="now" aria-current="step">Research<small>Now</small></li>', text)
                self.assertIn('Concepts &lt;8&gt;', text)
                self.assertNotIn('secret-file', text)
                self.assertNotIn('All concepts', text)
                self.cfg = {**full, 'stage': 'concepts', 'content_specs': {'1': ['Hello Sam']}}
                self.save()
                self.variant('01', lab=lab)
                self.run_script(script, self.config, '--draft', '--ready', '01')
                text = page.read_text()
                self.assertEqual(text.count('id="r1-progress"'), 1)
                self.assertLess(text.index('id="r1-progress"'), text.index('All concepts'))
                self.cfg = {**self.cfg, 'variants': {'01': 'Direction 1'}}
                self.save()
                progress.write_text('- Research: done\n')
                self.run_script(script, self.config, '--final')
                self.assertIn('<li data-step="done">Research<small>Done</small></li>', page.read_text())
                self.run_script(script, self.config, '--preview', '01')
                preview = page.parent / ('round-preview-r1-v01.html' if lab else 'preview-v01.html')
                self.assertNotIn('r1-progress', preview.read_text())
                progress.write_text('nothing listed\n')
                before = page.read_bytes()
                self.run_script(script, self.config, '--draft', success=False)
                self.assertEqual(page.read_bytes(), before)

    def test_lab_initial_partial_css_final_and_preview(self):
        self.run_script('design-lab/assemble-round.py', self.config, '--draft')
        page = Path(self.cfg['lab']) / 'src/explorations/round-01.html'
        self.assertEqual(page.read_text().count('data-status="pending"'), 6)
        files = self.variant(lab=True)
        self.run_script('design-lab/assemble-round.py', self.config, '--draft')
        before = page.read_bytes()
        self.run_script('design-lab/assemble-round.py', self.config, '--preview', '01')
        self.assertEqual(page.read_bytes(), before)
        self.run_script('design-lab/assemble-round.py', self.config, '--final', success=False)
        self.assertEqual(page.read_bytes(), before)
        files['css'].unlink()
        self.run_script('design-lab/assemble-round.py', self.config, '--draft')
        self.assertEqual(page.read_text().count('data-status="pending"'), 6)
        self.assertTrue((page.parent / 'round-preview-r1-v01.html').is_file())

    def test_lab_final_checker_rejects_absent_variants_even_if_links_pass(self):
        # Stub only the external yarn-links dependency; real file checker still runs.
        binary = self.base / 'bin'; binary.mkdir()
        yarn = binary / 'yarn'; yarn.write_text('#!/bin/sh\nexit 0\n'); yarn.chmod(0o755)
        Path(self.cfg['lab']).mkdir()
        env = {**os.environ, 'PATH': str(binary) + os.pathsep + os.environ['PATH']}
        self.run_script('design-lab/check-round.py', self.config, '--final', success=False, env=env)
        self.run_script('design-lab/check-round.py', self.config, '--draft', env=env)

    def yarn(self, code=0, output=''):
        binary = self.base / 'bin'; binary.mkdir(exist_ok=True)
        yarn = binary / 'yarn'; yarn.write_text(f'#!/bin/sh\necho "{output}"\nexit {code}\n'); yarn.chmod(0o755)
        return {**os.environ, 'PATH': str(binary) + os.pathsep + os.environ['PATH']}

    def test_a_cut_candidate_leaves_no_preview_and_its_id_is_never_reused(self):
        self.cfg.update({'stage': 'concepts', 'variants': {'01': 'One', '02': 'Two', '03': 'Three'},
                         'screens': [['2', 'Today', 'compare-today']]}); self.save()
        for v in ('01', '02', '03'):
            self.hero(v)
            self.run_script('assemble-standalone.py', self.config, '--preview', v)
        rd = self.out / 'round-01'
        cut = self.base / 'cut'; cut.mkdir()
        (rd / 'v02').rename(cut / 'v02')  # round.json sits in self.base, so this is the round's cut/ folder
        del self.cfg['variants']['02']; self.save()
        result = self.run_script('check-standalone.py', self.config, success=False)
        self.assertIn('stale preview preview-v02.html', result.stdout)
        self.run_script('assemble-standalone.py', self.config, '--draft', '--ready', '01,03')
        self.assertFalse((rd / 'preview-v02.html').exists())
        self.assertTrue((rd / 'preview-v01.html').exists())  # a draft keeps the previews of declared ids
        self.run_script('check-standalone.py', self.config)
        # renumbering V03 into the cut id 02 is caught, however consistently it is done
        (rd / 'v03').rename(rd / 'v02')
        for f in (rd / 'v02').iterdir(): f.write_text(f.read_text().replace('r1-v03', 'r1-v02').replace('V03', 'V02'))
        self.cfg['variants'] = {'01': 'One', '02': 'Three'}; self.save()
        result = self.run_script('check-standalone.py', self.config, success=False)
        self.assertIn('V02 is declared but cut/v02 exists', result.stdout)

    def test_lab_cut_candidate_preview_is_removed_and_fails_the_checker_while_present(self):
        env = self.yarn()
        self.cfg['variants'] = {'01': 'One', '02': 'Two'}; self.save()
        for v in ('01', '02'):
            self.variant(v, lab=True)
            self.run_script('design-lab/assemble-round.py', self.config, '--preview', v)
        ex = Path(self.cfg['lab']) / 'src/explorations'
        cut = self.base / 'cut/v02'; cut.mkdir(parents=True)
        for f in ex.rglob('*r1-v02*'):
            if 'preview' not in f.name: f.rename(cut / f.name)
        del self.cfg['variants']['02']; self.save()
        result = self.run_script('design-lab/check-round.py', self.config, '--draft', success=False, env=env)
        self.assertIn('stale preview round-preview-r1-v02.html', result.stdout)
        self.run_script('design-lab/assemble-round.py', self.config, '--draft')
        self.assertFalse((ex / 'round-preview-r1-v02.html').exists())
        self.assertTrue((ex / 'round-preview-r1-v01.html').exists())
        self.run_script('design-lab/check-round.py', self.config, '--draft', env=env)

    def test_lab_checker_prints_the_failing_links_output(self):
        env = self.yarn(1, 'round-01.html: a frame shows null')
        self.cfg['variants'] = {'01': 'One'}; self.save()
        self.variant(lab=True)
        result = self.run_script('design-lab/check-round.py', self.config, '--draft', success=False, env=env)
        self.assertIn('yarn links: exit 1', result.stdout)
        self.assertIn('round-01.html: a frame shows null', result.stdout)

    def test_credits_cover_subfolders_and_encoded_names_and_bind_final_assembly(self):
        self.cfg.update({'variants': {'01': 'One'}, 'screens': [['2', 'Today', 'compare-today']],
                         'content_specs': {'2': ['Hello Sam']}}); self.save()
        files = self.hero('01')
        img = self.out / 'img'; (img / 'stock').mkdir(parents=True)
        (img / 'stock/shelf.png').write_bytes(b'png'); (img / 'my shelf.png').write_bytes(b'png')
        files['board'].write_text('<article class="r1-v01"><img src="../../img/stock/shelf.png" alt=""><img src="../../img/my%20shelf.png" alt=""></article>')
        (img / 'CREDITS.json').write_text('[]')
        result = self.run_script('check-standalone.py', self.config, '--final', success=False)
        self.assertIn('img/stock/shelf.png has no entry', result.stdout)
        self.assertIn('img/my shelf.png has no entry', result.stdout)
        result = self.run_script('assemble-standalone.py', self.config, '--final', success=False)
        self.assertIn('has no entry in img/CREDITS.json', result.stderr)
        (img / 'CREDITS.json').write_text(json.dumps([
            {'file': 'stock/shelf.png', 'kind': 'stock', 'attribution': 'Photo: A. Photographer / Unsplash',
             'link': 'https://unsplash.com/@a?utm_source=test&utm_medium=referral'},
            {'file': 'my shelf.png', 'kind': 'owner'}]))
        self.run_script('check-standalone.py', self.config, '--final')
        self.run_script('assemble-standalone.py', self.config, '--final')
        page = (self.out / 'round-01/index.html').read_text()
        self.assertIn('href="https://unsplash.com/@a?utm_source=test&amp;utm_medium=referral"', page)
        self.assertIn('<code>my shelf.png</code>', page)

    def test_resume_checks_bytes_not_done_flags_and_preserves_user_work(self):
        state = self.base / 'process/round-1/run-state.json'
        artifact = self.base / 'board.html'; artifact.write_text('draft one')
        unrelated = self.base / 'notes.md'; unrelated.write_text('user work')
        self.run_script('run-state.py', 'init', '--state', state, '--input', self.config)
        self.run_script('run-state.py', 'record', '--state', state, '--variant', '01', '--assignment', 'builder-a', '--native-observation', 'native handle running', '--artifact', artifact, '--status', 'reviewed', '--target-id', 'target-a', '--node-id', 'node-b')
        snapshot = state.read_bytes()
        artifact.write_text('edited by user')
        result = self.run_script('run-state.py', 'reconcile', '--state', state)
        current = json.loads(result.stdout)
        self.assertEqual(current['variants']['01']['status'], 'stale')
        self.assertEqual(current['variants']['01']['native_observation'], 'native handle running')
        self.assertEqual(state.read_bytes(), snapshot)
        self.run_script('run-state.py', 'record', '--state', state, '--variant', '01', '--artifact', artifact)
        result = self.run_script('run-state.py', 'reconcile', '--state', state)
        self.assertEqual(json.loads(result.stdout)['variants']['01']['status'], 'draft')
        self.config.write_text(self.config.read_text() + ' ')
        self.run_script('run-state.py', 'record', '--state', state, '--variant', '01', '--status', 'reviewed', success=False)
        self.run_script('run-state.py', 'init', '--state', state, '--input', self.config, success=False)
        current = json.loads(self.run_script('run-state.py', 'reconcile', '--state', state).stdout)
        self.assertFalse(current['inputs_current'])
        self.assertEqual(current['variants']['01']['status'], 'stale')
        self.assertEqual(artifact.read_text(), 'edited by user')
        self.assertEqual(unrelated.read_text(), 'user work')


if __name__ == '__main__': unittest.main()

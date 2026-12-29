#!/usr/bin/env python3
"""Keep the owner's round page true while builders work: assemble it as a draft again whenever round.json, PROGRESS.md
or the set of first screens on disk changes, so a direction appears, unfinished, as soon as its first screen exists.
Both targets. Start it in the background before the first dispatch; it needs "ready": [ids the lead has looked at] in
round.json, and "making": [ids whose builder is at work]. It ends by itself when every direction is ready.
usage: python3 watch-round.py round.json [--every SECONDS] [--once]"""
import json, subprocess, sys, time
from pathlib import Path
if len(sys.argv) < 2 or sys.argv[1] in ('-h', '--help'): print(__doc__); sys.exit(2)
config, here = Path(sys.argv[1]).resolve(), Path(__file__).resolve().parent
if not config.is_file(): sys.exit(f'watch-round.py: round.json not found: {config}')
every = float(sys.argv[sys.argv.index('--every') + 1]) if '--every' in sys.argv else 5


def first_screens(cfg):
    n = cfg['screens'][0][0] if cfg['screens'] else None
    at = ((lambda v: Path(cfg['lab']) / f'src/explorations/screen-r{cfg["round"]}-v{v}-{n}.html') if 'lab' in cfg else
          (lambda v: Path(cfg['out']) / f'round-{cfg["round"]:02d}/v{v}/screen-{n}.html'))
    return [v for v in cfg['variants'] if n is not None and at(v).is_file()]


last = None
while True:
    try:
        cfg = json.loads(config.read_text(encoding='utf-8'))
        progress = config.parent / 'PROGRESS.md'
        now = (config.stat().st_mtime, progress.stat().st_mtime if progress.is_file() else 0, first_screens(cfg))
        if now != last:
            if 'ready' not in cfg: raise ValueError('round.json has no "ready" list')
            tool = here / ('design-lab/assemble-round.py' if 'lab' in cfg else 'assemble-standalone.py')
            run = subprocess.run([sys.executable, str(tool), str(config), '--draft', '--keep-previews'], capture_output=True, text=True)
            print(time.strftime('%H:%M:%S'), (run.stdout + run.stderr).strip().splitlines()[-1:], flush=True)
            last = now
        if '--once' in sys.argv or (cfg['variants'] and set(cfg.get('ready', [])) == set(cfg['variants'])): break
    except (ValueError, KeyError, OSError) as error:  # a file caught half-written, or a mistake in it: say so and look again
        print(time.strftime('%H:%M:%S'), f'watch-round.py: {error}', flush=True)
        if '--once' in sys.argv: sys.exit(1)
    time.sleep(every)

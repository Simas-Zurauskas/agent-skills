# /// script
# requires-python = ">=3.10"
# dependencies = ["numpy"]
# ///
"""grade.py: pull a photograph into the page's palette without making it look filtered.

  uv run grade.py IN.jpg OUT.webp --dark '#0f2a30' --mid '#6f8f90' --light '#eef0ea' [options]

  --mix 0.6            how far hue and strength of colour move to the three colours; near .6 looks natural, 1 is a duotone
  --black 0.06         lightness of the darkest part, 0 to 1: match it to the page's darkest colour
  --white 0.97         lightness of the lightest part
  --gamma 1.0          above 1 darkens the middle tones, below 1 lifts them
  --crop X,Y,W,H       part of the picture to use, in fractions of it (0.1,0,0.8,0.7)
  --w 2400             width in pixels; a smaller picture is not enlarged
  --grain 0.6          fine noise, which also hides bands in fog and sky
  --q 82               quality of a .webp

The photograph keeps its own lightness, so form and depth survive; only its colour moves. palette.mjs can give the three colours.
OUT is .webp, .png or .jpg. Needs ffmpeg, and cwebp for .webp.
"""
import argparse
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

INSTALL = {"ffmpeg": "brew install ffmpeg (macOS), sudo apt install ffmpeg (Debian, Ubuntu)",
           "cwebp": "brew install webp (macOS), sudo apt install webp (Debian, Ubuntu); or write a .png or .jpg"}


def stop(message):
    sys.exit(f"error: {message}")


try:
    import numpy as np
except ImportError:
    stop("numpy is missing. Run this file with uv, which gets it: uv run grade.py IN OUT  (https://docs.astral.sh/uv/)")

LMS = np.array([[.4122214708, .5363325363, .0514459929], [.2119034982, .6806995451, .1073969566], [.0883024619, .2817188376, .6299787005]])
LAB = np.array([[.2104542553, .7936177850, -.0040720468], [1.9779984951, -2.4285922050, .4505937099], [.0259040371, .7827717662, -.8086757660]])


def to_lab(rgb):
    """sRGB from 0 to 1 → OKLab."""
    linear = np.where(rgb <= .04045, rgb / 12.92, ((rgb + .055) / 1.055) ** 2.4)
    return np.cbrt(np.maximum(linear @ LMS.T, 0)) @ LAB.T


def to_rgb(lab):
    linear = np.maximum(((lab @ np.linalg.inv(LAB).T) ** 3) @ np.linalg.inv(LMS).T, 0)
    return np.where(linear <= .0031308, linear * 12.92, 1.055 * linear ** (1 / 2.4) - .055)


def colour(text):
    digits = text.lstrip("#")
    if len(digits) != 6:
        stop(f"a colour needs six digits, like #0f2a30; got {text}")
    return to_lab(np.array([[int(digits[i:i + 2], 16) / 255 for i in (0, 2, 4)]]))[0]


def read(path, width, crop):
    filters = []
    if crop:
        x, y, w, h = crop
        filters.append(f"crop=iw*{w}:ih*{h}:iw*{x}:ih*{y}")
    filters.append(f"scale='min({width},iw)':-2:flags=lanczos")
    done = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-vf", ",".join(filters), "-frames:v", "1", "-f", "image2pipe",
                           "-c:v", "ppm", "-pix_fmt", "rgb48be", "-"], capture_output=True)
    if done.returncode:
        stop(f"ffmpeg cannot read {path}: {done.stderr.decode().strip()}")
    _, size, _, data = done.stdout.split(b"\n", 3)
    w, h = map(int, size.split())
    return np.frombuffer(data, ">u2").reshape(h, w, 3).astype(np.float32) / 65535


def write(path, pixels, quality):
    h, w, _ = pixels.shape
    with tempfile.TemporaryDirectory() as folder:
        target = Path(folder) / "graded.png" if path.suffix == ".webp" else path
        # yuvj444p keeps full colour in a .jpg; a .png ignores it.
        jpg = ["-q:v", "2", "-pix_fmt", "yuvj444p"] if path.suffix in (".jpg", ".jpeg") else []
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{w}x{h}", "-i", "-",
                        "-frames:v", "1", "-update", "1", *jpg, str(target)], input=pixels.tobytes(), check=True)
        if target != path:  # many ffmpeg builds cannot write webp
            subprocess.run(["cwebp", "-quiet", "-q", str(quality), str(target), "-o", str(path)], check=True)


def main():
    parser = argparse.ArgumentParser(usage=argparse.SUPPRESS, add_help=False)
    parser.add_argument("source", nargs="?")
    parser.add_argument("out", nargs="?")
    for name in ("dark", "mid", "light", "crop"):
        parser.add_argument(f"--{name}")
    for name, value in {"mix": .6, "black": .06, "white": .97, "gamma": 1.0, "grain": .6}.items():
        parser.add_argument(f"--{name}", type=float, default=value)
    parser.add_argument("--w", type=int, default=2400)
    parser.add_argument("--q", type=int, default=82)
    parser.add_argument("-h", "--help", action="store_true")
    a = parser.parse_args()
    if a.help:
        return print(__doc__.strip())
    if not a.out or not (a.dark and a.mid and a.light):
        stop("needed: IN OUT --dark COLOUR --mid COLOUR --light COLOUR; run it with --help to see how it is used")
    if not Path(a.source).exists():
        stop(f"no such picture: {a.source}")
    out = Path(a.out)
    if out.suffix not in (".webp", ".png", ".jpg", ".jpeg"):
        stop(f'cannot write "{out.suffix}"; use .webp, .png or .jpg')
    for program in ("ffmpeg", *(["cwebp"] if out.suffix == ".webp" else [])):
        if not shutil.which(program):
            stop(f"{program} is not installed. Install it: {INSTALL[program]}")
    crop = [float(v) for v in a.crop.split(",")] if a.crop else None
    if crop and (len(crop) != 4 or not all(0 <= v <= 1 for v in crop) or crop[0] + crop[2] > 1.001 or crop[1] + crop[3] > 1.001):
        stop("--crop needs X,Y,W,H as fractions that stay inside the picture")

    lab = to_lab(read(a.source, a.w, crop))
    dark, mid, light = colour(a.dark), colour(a.mid), colour(a.light)
    low, high = np.percentile(lab[..., 0], [.3, 99.7])
    lightness = a.black + (a.white - a.black) * np.clip((lab[..., 0] - low) / max(high - low, 1e-6), 0, 1) ** a.gamma
    stops = [min(dark[0], mid[0] - .01), mid[0], max(light[0], mid[0] + .01)]
    wanted = np.stack([np.interp(lightness, stops, [dark[i], mid[i], light[i]]) for i in (1, 2)], -1)
    graded = to_rgb(np.concatenate([lightness[..., None], lab[..., 1:] * (1 - a.mix) + wanted * a.mix], -1)) * 255
    random = np.random.default_rng(1)
    graded += random.normal(0, a.grain, graded.shape[:2] + (1,)) + random.uniform(-.5, .5, graded.shape)

    out.parent.mkdir(parents=True, exist_ok=True)
    write(out, np.clip(np.round(graded), 0, 255).astype(np.uint8), a.q)
    print(f"saved {out}, {graded.shape[1]} x {graded.shape[0]}, {out.stat().st_size // 1024} KB")


if __name__ == "__main__":
    main()

"""A phone in low window light, with the product's own screen on it. The wall, the hour and the turn make it a place.

uv run stage.py scenes/phone.py phone.webp --set screen=my-page.html          a page of 390 x 844, or a picture of it
uv run stage.py scenes/phone.py loop.mp4 --seconds 5 --samples 48 --w 1280 --h 800
"""
import math

VIEW = dict(look=(0, 0, .92), mm=100, f=1.8, focus=(0, -.05, .8), shift=(-.17, 0))


def build(S):
    S.cove(S.opt.get("wall", "#e0d2c5"), rough=0.9, back=1.1, r=.5, grain=0.12)
    S.phone(S.opt.get("screen", "pages/phone.html"), h=1.6, body="#b7ab9e", turn=(0, 0, 24), k=1.12, coat=.3, rough=.24)
    sun, aim = (-6.0, -4.6, 4.3), (-.2, .9, .8)
    S.softbox(sun, aim, size=(.42, .42), k=1250, color="#ffdab2", fall=0)                          # small and far: a hard sun
    S.blinds((-3.1, -1.85, 2.55), aim, size=(1.25, 1.5), bars=(1, 1), bar=.07)                     # the window it shines through
    S.softbox((2.6, .2, 1.3), (0, 0, .8), size=(.5, 2.6), k=7, color="#ffeedd", fall=.8)           # far edge
    S.softbox((-2.4, -2.4, 1.4), (0, 0, .8), size=(1.1, 2.8), k=2.2, color="#ffe9d2", fall=1)      # near edge, soft
    S.world("#e9dcd6", .42)
    S.camera((-.6, -9.4, 1.5), **VIEW)


def frame(S, t):
    """The camera swings on a small arc and comes back. A sine has no jump where the loop closes."""
    S.camera((-.6 + .55 * math.sin(2 * math.pi * t), -9.4, 1.5), **VIEW)

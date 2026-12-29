"""A printed page on a desk, in the last sun of the afternoon. The page is the product's own document: a letter, an invoice, a score, a plan.

uv run stage.py scenes/paper.py letter.webp --set page=my-page.html           a page of 1000 x 1414 (A4), or a picture of it
"""
import math


def build(S):
    S.cove(S.opt.get("desk", "#34564b"), rough=0.6, back=6, r=2.0, grain=0.06)
    blank, printed = S.mat("#efeae0", rough=.9, grain=.05, grain_scale=60), S.mat(image=S.page(S.opt.get("page", "pages/letter.html"), 1000, 1414, 2), rough=.85)
    w, h = 1.5, 2.12
    # A loose stack: each sheet lies a little differently, and only the top one is printed.
    for i, (x, y, turn) in enumerate(((.05, -.03, -4.5), (-.04, .03, 2.2), (.02, .01, -1.2))):
        sheet = S.paper(w, h, blank, bend=lambda u, v, i=i: .006 * i + .02 * max(0, u * .6 + v * .5 - .6) ** 2, at=(x, y, .012 + .010 * i))
        sheet.rotation_euler = (0, 0, math.radians(turn))
    # Folded once for its envelope, so it still has a soft crease and one corner that lifts.
    top = S.paper(w, h, printed, bend=lambda u, v: .012 + .030 * (1 - min(1, abs(v) * 1.6)) ** 1.5 + .20 * max(0, u * .55 + v * .55 - .50) ** 1.6 + .10 * max(0, -u * .5 - v * .6 - .62) ** 1.6, at=(0, 0, .05), cells=160)
    top.rotation_euler = (0, 0, math.radians(3))
    pencil(S, at=(1.10, -.34, .05), turn=(0, 90, 74))
    sun, aim = (-7.0, 3.4, 3.3), (.1, -.05, 0)
    S.softbox(sun, aim, size=(.40, .40), k=3400, color="#ffd9ae", fall=0)                          # low sun from behind, on the left
    S.blinds((-3.6, 1.75, 1.72), aim, size=(1.9, 1.35), bars=(1, 1), bar=.08)
    S.softbox((-1.5, 3.4, 3.4), (0, 0, 0), size=(3.4, 1.6), k=6, color="#dfe8f6", fall=1)        # sky from the same window
    S.world("#dfe3ea", .5)
    S.camera((.25, -6.0, 6.4), (.05, -.06, .05), mm=80, f=2.4, focus=(0, -.30, .06), shift=(-.12, 0))


def pencil(S, at, turn, length=1.25, r=.045):
    lacquer, wood = S.mat("#b8862b", rough=.3, coat=.8), S.mat("#d9b483", rough=.7)
    lead, foil, rubber = S.mat("#222222", rough=.5), S.mat("#c9b27a", metal=1, rough=.3), S.mat("#c9786a", rough=.8)
    return S.group(
        S.lathe([(0, 0), (r, 0), (r, length)], lacquer, steps=6),
        S.lathe([(r, length), (r * .32, length + .13)], wood, steps=48),
        S.lathe([(r * .32, length + .13), (.004, length + .175), (0, length + .175)], lead, steps=48),
        S.lathe([(r * 1.04, -.10), (r * 1.08, -.09), (r * 1.04, -.08), (r * 1.08, -.03), (r * 1.04, 0)], foil, steps=48),
        S.lathe([(0, -.20), (r * .8, -.20), (r * .95, -.18), (r * .95, -.09)], rubber, steps=48),
        at=at, turn=turn)

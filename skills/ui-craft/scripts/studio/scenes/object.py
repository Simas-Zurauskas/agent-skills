"""An object on a stage: a wind-up kitchen timer on a plaster sweep. Replace the timer with the product's own thing and keep the light.

uv run stage.py scenes/object.py timer.webp --w 1600 --h 1000
uv run stage.py scenes/object.py timer.webp --alpha --ground '#101413'       a cut-out for a dark page
"""


def timer(S):
    enamel = S.mat(S.opt.get("colour", "#1f5a4c"), rough=0.32, coat=1, coat_rough=0.04, grain=0.03, grain_scale=60)
    steel, rubber = S.mat("#dcdad6", metal=1, rough=0.16), S.mat("#161616", rough=0.8)
    # Turned round z with the face up, then stood on its rim below. Edges get several points, so that they are round.
    body = S.lathe([(0, 0), (.70, 0), (.78, .02), (.84, .07), (.87, .15), (.88, .25), (.88, .38), (.87, .43), (.85, .46), (.82, .47)], enamel)
    ring = S.lathe([(.835, .455), (.845, .475), (.84, .50), (.82, .515), (.795, .515), (.78, .50), (.775, .465)], steel)
    face = S.disc(.79, S.mat(image=S.page("pages/timer.html", 600, 600), rough=.55), at=(0, 0, .47))
    # The knob: its white mark points at the minutes that are left.
    knob = S.lathe([(.30, .47), (.31, .49), (.30, .50), (.27, .51), (.265, .66), (.255, .69), (.23, .705), (0, .705)], steel, knurl=(72, .012, .515, .655), steps=1440)
    mark = S.slab(.028, .17, .012, .012, S.mat("#b3341f", rough=.4), bevel=.004, at=(0, .15, .706))
    mark.rotation_euler = (0, 0, 0)
    base = S.lathe([(0, 0), (.36, 0), (.38, .012), (.385, .03), (.37, .05), (.30, .075), (.20, .12), (.15, .17), (0, .17)], rubber)
    base.scale = (1, .62, 1)
    clock = S.group(body, ring, face, knob, mark, at=(0, .20, .98), turn=(82, 0, 0))
    return S.group(clock, base, turn=(0, 0, 26))


def build(S):
    S.cove(S.opt.get("wall", "#dfe5e6"), rough=0.9, back=2.6, r=2.4, grain=0.10)
    timer(S)
    # Ambient light and front card differ with the page: the set, a cut-out on a light page, a cut-out on a dark page.
    ambient, card = (.05, 4) if S.dark else (.6, 5) if S.ground else (.38, 4)
    S.softbox((-3.4, -2.6, 4.2), (0, 0, .9), size=(3.0, 2.2), k=24, color="#fff3e2", fall=1)       # key: large, above, from the left
    S.softbox((-3.4, .5, 1.3), (0, 0, .9), size=(.5, 2.8), k=16, color="#ffe0bd", fall=.8)         # warm strip on the left edge
    S.softbox((3.0, .3, 1.4), (0, 0, .9), size=(.45, 2.8), k=16, color="#dfeaff", fall=.8)         # cool strip on the right edge
    S.softbox((.8, -5, 1.6), (0, 0, .9), size=(3.0, 1.8), k=card, color="#fff6ea", fall=1)         # weak card in front
    S.world("#f3ece4", ambient)
    S.camera((-.35, -10.6, 2.5), (0, 0, .92), mm=95, f=1.8, focus=(0, -.4, .95), shift=(0, 0) if S.alpha else (-.17, .02))

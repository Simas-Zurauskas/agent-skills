"""An app window hanging in front of a wall. Its depth comes from the shadow it throws, and its colours stay exact.

uv run stage.py scenes/window.py window.webp --set screen=my-page.html --set wall=#a9b8ad      a page of 1200 x 800, or a picture of it
"""


def build(S):
    S.exact = True
    S.cove(S.opt.get("wall", "#a9b8ad"), rough=0.8, back=.42, r=.4, grain=0.08)
    S.window(S.opt.get("screen", "pages/window.html"), 1.5, h=1.12, at=(0, 0, .98), turn=(-4, 0, 17), k=1.0, coat=.12, body="#eef1ee")
    S.softbox((-3.0, -3.0, 4.0), (0, .3, .9), size=(.9, .9), k=80, color="#fff6e8", fall=.4)       # key, high left: the shadow falls low right
    S.softbox((3.4, -.6, 1.6), (0, 0, 1), size=(.6, 2.6), k=5, color="#e6f0ff", fall=.8)           # cool line on the right edge
    S.world("#dfe9e2", .55)
    S.camera((.35, -6.7, 1.3), (0, 0, .93), mm=85, f=2.2, focus=(-.4, -.15, 1), shift=(-.03, 0))

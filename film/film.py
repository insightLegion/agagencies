"""AG Agencies brand film "Swatch": 1280x720, 30 fps, silent, loops (last frame == first frame).

Rendered with the Cinetic v3 stage (vendor/cinetic/stage.py) and lettering (HarfBuzz + Skia).
    python film.py OUT.mp4            full picture
    python film.py --still 36 a.png   one frame
All copy comes from the site's src/content.ts. Times below are frames at 30 fps.
"""
import json
import math
import sys
from pathlib import Path

import numpy as np
import skia as sk

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE / "vendor" / "cinetic"))
import stage as st  # noqa: E402
from lettering import shape  # noqa: E402

W, H, FPS = 1280, 720, 30
CALICO, THREAD = 0xFFF5F1E8, 0xFF1E1A14
KHAKI, ORANGE, NAVY, KRAFT = 0xFFC9B99A, 0xFFF26A1B, 0xFF0B2A7A, 0xFFB8744A
MARK_BG, MARK_FG, TAPE = 0xFF0B2A7A, 0xFFDCDCDC, 0xFFDCDCDC
FILL = [KHAKI, ORANGE, NAVY, KRAFT]
INK = [THREAD, THREAD, CALICO, THREAD]
NAMES = ["Garments", "Safety workwear", "Corporate wear", "Corporate gifting"]
BRI = str(HERE / "fonts/bricolage/BricolageGrotesque.ttf")
SYN = str(HERE / "fonts/syne/Syne.ttf")

# Timeline (frames). A page turn lasts TURN frames from the start of the next beat.
TAKE, TURN, LEN = 42, 10, 46
S = [54 + LEN * i for i in range(4)]  # category pages
MAP = S[3] + LEN                      # 238
RECAP = MAP + 80                      # 318: four bands
STACK = RECAP + 44                    # 362: bands contract into a stack
LAND = STACK + 12                     # 374: wordmark block lands
LINE = LAND + 8                       # 382
END = LINE + 50                       # 432 frames = 14.4 s
BLOCK = (640, 335, 620, 136)          # wordmark block: centre x, centre y, width, height
LINE_Y = 472
F = 0                                 # integer frame of the exposure: latches appear/disappear decisions


def paint(color, stroke=0, alpha=1.0, dash=None, phase=0.0):
    p = sk.Paint(AntiAlias=True, Color=color)
    if alpha < 1:
        p.setAlphaf(alpha)
    if stroke:
        p.setStyle(sk.Paint.kStroke_Style)
        p.setStrokeWidth(stroke)
    if dash:
        p.setPathEffect(sk.DashPathEffect.Make(list(dash), phase))
    return p


def text(c, s, size, x, y, color, align=0.5, wght=700, font=BRI, tracking=-0.025):
    """(x, y) is on the baseline; align uses advances, 0 left to 1 right."""
    axes = {"wght": wght, "opsz": min(96, max(12, size)), "wdth": 100} if font == BRI else {"wght": wght}
    placed = shape(font, s, tracking=tracking, axes=axes).place(size, x, y, align=align)
    c.drawPath(placed.path, paint(color))
    return placed


def stitch(c, x0, y0, x1, y1, color=THREAD, width=3, phase=0.0):
    c.drawLine(x0, y0, x1, y1, paint(color, width, dash=(16, 10), phase=phase))


FLECKS = np.random.default_rng(7).uniform(0, 1, (520, 4))


def art(c, i, w, h, pin=None):
    """Flat swatch colour and its weave, drawn at (0, 0, w, h). pin(k) is the drawn fraction of pinstripe k."""
    c.save()
    c.clipRect(sk.Rect.MakeWH(w, h), doAntiAlias=True)
    c.drawRect(sk.Rect.MakeWH(w, h), paint(FILL[i]))
    if i == 0:      # twill
        p = paint(THREAD, 2, 0.15)
        for k in range(-int(h), int(w) + 12, 12):
            c.drawLine(k, h, k + h, 0, p)
    elif i == 1:    # hi-vis knit
        p = paint(THREAD, 1, 0.12)
        for k in range(6, int(h), 6):
            c.drawLine(0, k, w, k, p)
    elif i == 2:    # pinstripe
        p = paint(CALICO, 2, 0.30)
        for k, x in enumerate(range(18, int(w), 36)):
            c.drawLine(x, 0, x, h * (pin(k) if pin else 1), p)
    else:           # kraft fibres
        p = paint(THREAD, 1.5, 0.20)
        for u, v, a, n in FLECKS:
            x, y, a, n = u * W, v * H, (a - 0.5) * 0.9, 6 + 12 * n
            if x < w + 20 and y < h + 20:
                c.drawLine(x, y, x + n * math.cos(a), y + n * math.sin(a), p)
    c.restore()


def tape(c, x0, x1, y, h=48):
    """Reflective band of a hi-vis vest."""
    if x1 - x0 < 1:
        return
    r = sk.Rect.MakeLTRB(x0, y, x1, y + h)
    c.save()
    c.clipRect(r, doAntiAlias=True)
    c.drawRect(r, paint(TAPE))
    p = paint(THREAD, 3, 0.20)
    for k in range(-h, W + h, 16):
        c.drawLine(k, y + h, k + h, y, p)
    c.restore()
    c.drawLine(x0, y, x1, y, paint(THREAD, 2))
    c.drawLine(x0, y + h, x1, y + h, paint(THREAD, 2))


def button(c, x, y, s):
    if s <= 0:
        return
    c.save()
    c.translate(x, y)
    c.scale(s, s)
    c.drawCircle(0, 0, 25, paint(CALICO))
    c.drawCircle(0, 0, 25, paint(THREAD, 2))
    c.drawCircle(0, 0, 17, paint(THREAD, 1.5, 0.5))
    c.drawLine(-6, -6, 6, 6, paint(THREAD, 3))
    c.drawLine(-6, 6, 6, -6, paint(THREAD, 3))
    for dx in (-6, 6):
        for dy in (-6, 6):
            c.drawCircle(dx, dy, 3.2, paint(THREAD))
    c.restore()


def bow(c, x, y, s):
    if s <= 0:
        return
    c.save()
    c.translate(x, y)
    c.scale(s, s)
    shapes = [[(0, 0), (-70, -40), (-70, 34)], [(0, 0), (70, -40), (70, 34)],
              [(-6, 4), (-44, 74), (-18, 78), (4, 10)], [(6, 4), (44, 74), (18, 78), (-4, 10)]]
    for pts in shapes[2:] + shapes[:2]:
        path = sk.Path.Polygon([sk.Point(*p) for p in pts], True)
        c.drawPath(path, paint(CALICO))
        c.drawPath(path, paint(THREAD, 2))
    k = sk.Rect.MakeXYWH(-15, -15, 30, 30)
    c.drawRect(k, paint(CALICO))
    c.drawRect(k, paint(THREAD, 2))
    c.restore()


def page(c, i, f):
    """Full-frame swatch page i at absolute frame f."""
    g = f - S[i]
    art(c, i, W, H, pin=(lambda k: st.arrive(g, 4 + 0.5 * k, 16 + 0.5 * k)) if i == 2 else None)
    if i == 0:      # a turned-up hem sweeps in, then a double-needle stitch runs along it
        x = W * st.arrive(g, 3, 13)
        if x > 1:
            c.save()
            c.clipRect(sk.Rect.MakeLTRB(0, 520, x, H), doAntiAlias=True)
            c.drawRect(sk.Rect.MakeLTRB(0, 520, x, H), paint(KHAKI))
            for k in range(-200, W, 12):    # the weave runs the other way on the fold
                c.drawLine(k, 520, k + 200, H, paint(THREAD, 2, 0.15))
            c.restore()
            c.drawLine(0, 520, x, 520, paint(THREAD, 2))
        stitch(c, 0, 542, W * st.travel(g, 9, 31), 542)
        stitch(c, 0, 558, W * st.travel(g, 13, 35), 558)
        stitch(c, W, 170, W * (1 - st.travel(g, 16, 40)), 170)
    elif i == 1:
        a, b = st.arrive(g, 5, 15), st.arrive(g, 10, 20)
        tape(c, 0, W * a, 136)
        tape(c, W * (1 - b), W, 536)
        stitch(c, 0, 122, W * st.travel(g, 16, 36), 122)
        stitch(c, W, 598, W * (1 - st.travel(g, 20, 40)), 598)
    elif i == 2:
        for k, x in enumerate((540, 640, 740)):
            button(c, x, 560, 1.35 * st.settle(g, 18 + 6 * k, 30 + 6 * k) if F > S[2] + 18 + 6 * k else 0)
    else:
        a, b = st.arrive(g, 5, 16), st.arrive(g, 11, 22)
        for r in (sk.Rect.MakeLTRB(0, 536, W * a, 580), sk.Rect.MakeLTRB(1150, 0, 1194, H * b)):
            if r.width() > 1 and r.height() > 1:
                c.drawRect(r, paint(CALICO))
                c.drawRect(r, paint(THREAD, 2))
        bow(c, 1172, 558, st.settle(g, 20, 32) if F > S[3] + 20 else 0)
    dy = 16 * (1 - st.arrive(f, 49, 56)) if i == 0 else 0
    text(c, NAMES[i], 108, 640, 392 + dy, INK[i])
    text(c, f"0{i + 1} / 04", 26, 84, 66, INK[i], align=0, wght=600, tracking=0)
    c.drawCircle(56, 56, 14, paint(CALICO))      # ring hole of the swatch book
    c.drawCircle(56, 56, 14, paint(THREAD, 2))
    c.drawCircle(56, 56, 4.5, paint(THREAD))


def turning(c, i, f, start):
    """Page i swings off its ring, around the top-left corner."""
    p = st.phase(f, start, start + TURN)
    if p >= 1:
        return
    c.save()
    c.rotate(96 * p * p)
    page(c, i, f)
    c.drawRect(sk.Rect.MakeWH(W, H), paint(THREAD, 4))
    c.restore()


def wordmark(c, cx, cy, scale=1.0):
    _, _, w, h = BLOCK
    c.save()
    c.translate(cx, cy)
    c.scale(scale, scale)
    c.drawRect(sk.Rect.MakeXYWH(-w / 2, -h / 2, w, h), paint(MARK_BG))
    ink = shape(SYN, "AG AGENCIES", axes={"wght": 800}).place(44, 0, 0).ink
    line = shape(SYN, "AG AGENCIES", axes={"wght": 800}).place(
        44, -(ink[0] + ink[2]) / 2, -(ink[1] + ink[3]) / 2)
    c.drawPath(line.path, paint(MARK_FG))
    c.restore()


def tagline(c, y):
    text(c, "One Kolkata supplier", 46, 640, y, THREAD)


def card(c, i, cx, cy, w, h, angle):
    c.save()
    c.translate(cx, cy)
    c.rotate(angle)
    c.translate(-w / 2, -h / 2)
    art(c, i, w, h)
    if i == 1:
        tape(c, 0, w, h * 0.58, 20)
    c.drawRect(sk.Rect.MakeWH(w, h), paint(THREAD, 2))
    c.restore()


def opening(c, f):
    cx, cy, _, _ = BLOCK
    shift = 84 * st.travel(f, 2, 14)
    pose = []
    for j in range(4):
        a = 3 + 2 * j
        p, r = st.arrive(f, a, a + 12), st.settle(f, a, a + 16)
        side = -90 if j < 2 else 90
        x = st.mix(cx, 388 + 168 * j, p)
        y = st.mix(cy, 172 + 14 * abs(j - 1.5), p)
        pose.append((x, y, 132, 200, st.mix(side, (j - 1.5) * 8, r)))
    for j in (3, 2, 1):
        card(c, j, *pose[j])
    grow = st.travel(f, TAKE, S[0] - 2)
    if F <= TAKE:
        card(c, 0, *pose[0])
    wordmark(c, cx, cy + shift)
    tagline(c, LINE_Y + shift)
    if F > TAKE:    # the khaki card opens into the Garments page
        x, y, w, h, ang = pose[0]
        w, h = st.zoom(w, W, grow), st.zoom(h, H, grow)
        x, y, ang = st.mix(x, W / 2, grow), st.mix(y, H / 2, grow), ang * (1 - st.arrive(f, TAKE, TAKE + 6))
        c.save()
        c.translate(x, y)
        c.rotate(ang)
        r = sk.Rect.MakeXYWH(-w / 2, -h / 2, w, h)
        c.save()
        c.clipRect(r, doAntiAlias=True)
        c.rotate(-ang)
        c.translate(-x, -y)
        page(c, 0, f)
        c.restore()
        if grow < 0.97:
            c.drawRect(r, paint(THREAD, 2))
        c.restore()


_geo = json.loads((HERE / "india_outline.json").read_text())
_k = _geo["k"]
_xs = [p[0] for r in _geo["rings"] for p in r]
_ys = [p[1] for r in _geo["rings"] for p in r]
_scale = 640 / (max(_ys) - min(_ys))
_ox = 940 - (min(_xs) + max(_xs)) / 2 * _scale
_oy = 360 + (min(_ys) + max(_ys)) / 2 * _scale


def geo(lon, lat):
    return _ox + lon * _k * _scale, _oy - lat * _scale


INDIA = sk.Path()
for ring in _geo["rings"]:
    INDIA.addPath(sk.Path.Polygon([sk.Point(_ox + x * _scale, _oy - y * _scale) for x, y in ring], True))
KOLKATA = geo(88.36, 22.57)
# Unlabelled stops at large cities ("reliable logistics across all major Indian cities"):
# Guwahati, Hyderabad, Delhi, Chennai, Mumbai, Bengaluru, Ahmedabad.
STOPS = [geo(*p) for p in [(91.74, 26.14), (78.49, 17.39), (77.21, 28.61), (80.27, 13.08),
                           (72.88, 19.08), (77.59, 12.97), (72.57, 23.02)]]
VIA = [geo(*p) for p in [(87.6, 27.6), (83.5, 21.5), (83.5, 27.5), (80.6, 19.0),
                         (80.0, 23.0), (79.5, 20.0), (80.0, 25.5)]]  # control point of each route


def route(j, p):
    """Points of the stitched route from Kolkata to stop j, up to progress p."""
    n = max(2, int(40 * p) + 1)
    return [sk.Point(*st.arc(p * k / (n - 1), KOLKATA, VIA[j], STOPS[j])) for k in range(n)]


def mapscene(c, g):
    """g = frames since MAP."""
    c.clear(CALICO)
    text(c, "Delivered", 96, 84, 338, THREAD, align=0)
    if F >= MAP + 26:
        text(c, "across India", 96, 84, 438 + 14 * (1 - st.arrive(g, 26, 33)), THREAD, align=0)
    c.drawPath(INDIA, paint(KHAKI))
    c.drawPath(INDIA, paint(THREAD, 2.5))
    for j in range(len(STOPS)):
        a = 16 + 4 * j
        p = st.travel(g, a, a + 16)
        if p > 0:   # the dash pattern runs outward from Kolkata, slowly, like a stitch being sewn
            c.drawPath(sk.Path.Polygon(route(j, p), False),
                       paint(THREAD, 3, dash=(10, 7), phase=-0.6 * max(0, g - a - 16)))
        if F > MAP + a + 14:
            s = 20 * st.settle(g, a + 14, a + 24)
            r = sk.Rect.MakeXYWH(STOPS[j][0] - s / 2, STOPS[j][1] - s / 2, s, s)
            c.drawRect(r, paint((ORANGE, NAVY, KRAFT, CALICO)[j % 4]))
            c.drawRect(r, paint(THREAD, 2))
    if F >= MAP + 8:
        s = st.settle(g, 8, 18)
        c.drawCircle(*KOLKATA, 12 * s, paint(CALICO))
        c.drawCircle(*KOLKATA, 12 * s, paint(THREAD, 2))
        c.drawCircle(*KOLKATA, 6 * s, paint(THREAD))
        text(c, "Kolkata", 30, KOLKATA[0] + 12, KOLKATA[1] + 42, THREAD, align=0, tracking=-0.01)


def recap(c, f):
    """Four bands slide in, then contract into a stack under the wordmark block."""
    cx, cy, bw, bh = BLOCK
    tuck = st.travel(f, LAND, LAND + 8)
    for i in range(4):
        a = RECAP + 3 * i
        x = -W * (1 - st.arrive(f, a, a + 9))
        p = st.travel(f, STACK + i, STACK + 11 + i)
        off = (i - 3) * (1 - tuck)
        tw, th = bw - 20, bh - 16
        l = st.mix(x, cx + 14 * off - tw / 2, p)
        t = st.mix(180 * i, cy + 13 * off - th / 2, p)
        w, h = st.mix(W, tw, p), st.mix(180, th, p)
        c.save()
        c.translate(l, t)
        art(c, i, w, h)
        c.drawRect(sk.Rect.MakeWH(w, h), paint(THREAD, 2))
        if F < STACK:
            text(c, NAMES[i], 62, 84, 112, INK[i], align=0)
        c.restore()
    if F >= LAND:
        wordmark(c, cx, cy, 1 + 0.10 * (1 - st.arrive(f, LAND, LAND + 6)))
    if F >= LINE:
        tagline(c, LINE_Y + 12 * (1 - st.arrive(f, LINE, LINE + 6)))


def scene(t, frame):
    global F
    f, F = t * FPS, frame
    pixels = np.empty((H, W, 4), np.uint8)
    c = sk.Surface(pixels).getCanvas()
    c.clear(CALICO)
    if F < S[0]:
        opening(c, f)
    elif F < MAP:
        i = min(3, (F - S[0]) // LEN)
        page(c, i, f)
        if i:
            turning(c, i - 1, f, S[i])
    elif F < STACK:
        mapscene(c, f - MAP)
        turning(c, 3, f, MAP)
        if F >= RECAP:
            recap(c, f)
    else:
        recap(c, f)
    return np.ascontiguousarray(pixels[..., :3])


BUSY = [(2, 30), (TAKE, S[0] + 2)] + [(s, s + TURN) for s in S[1:] + [MAP]] + [(RECAP, RECAP + 20), (STACK, LINE + 6)]


def samples(t):
    f = t * FPS
    return 16 if any(a - 1 <= f <= b + 1 for a, b in BUSY) else 2


if __name__ == "__main__":
    # The loop is exact: the last frame must be the first frame.
    assert np.array_equal(st.expose(scene, 0, FPS, 2), st.expose(scene, END - 1, FPS, 2)), "loop seam"
    if sys.argv[1] == "--still":
        image = sk.Image.fromarray(np.dstack([st.expose(scene, int(sys.argv[2]), FPS, samples),
                                              np.full((H, W), 255, np.uint8)]))
        image.save(sys.argv[3], sk.kPNG)
    else:
        st.render(scene, sys.argv[1], END / FPS, W, H, FPS, samples, crf=14, threads=6)

"""Bjørvika from Ekeberg under the northern lights, painted by the same hand as the fjord hero (fjord/build.py): the same
underpainting in flat tones, the same stroke engine, soft distance and paper grain, all from ../painter.py, and the
fjord's night palette. The homepage shows it in the section «Du snakker med den som bygger» (moment.tsx).

Needs numpy, Pillow (with AVIF) and opencv-python-headless, as the fjord painter does. Usage, from the repo root:
    python scripts/illustrations/bjorvika/build.py public/images/bjorvika [--scale 2] [--master <dir for PNG masters>]
        [--no-export] [--no-strokes]

Looking north-west from Ekeberg. Left to right: Akershus small on its point, the Opera's marble roof sloping into the
water, Deichman behind it, the Munch tower bowing out over the fjord, Posthuset's two green towers, Oslo Plaza (the
tallest), Barcode with a facade of its own per building, Sørenga's housing blocks along the quay, and the two concrete
ventilation towers by Ekeberg's road. Heights follow the real ones (Plaza 117 m, Posthuset 111 m, Barcode 50-80 m,
Munch 60 m). Behind: the city as a carpet of lights up the hills, Holmenkollen lit on the ridge. Ekeberg's trees frame
the foreground, with two people on a bench under a lamp. The layout follows real photos of Bjørvika from Ekeberg on
Wikimedia Commons, used as reference only.

The picture is painted once, whole, and then cut into the layers the page stacks, so the aurora can drift behind the
skyline and the ferry can glide:
    oslo-himmel   the night sky with its clouds, stars and moon (opaque)
    oslo-lys      the northern lights alone (transparent)
    oslo-by       everything that stands, the fjord with its reflections, the foreground (transparent where the sky is)
    oslo-ferge    the ferry with its wake and the lights it lays on the water (transparent, WebP only)
The paint order and the brush table follow the fjord's. All coordinates are in a 1600x560 frame; S pixels per unit.
The section's headline stands top right, about x 880-1440, y 30-200 (CALM): the aurora is held back there.
"""
import argparse
import math
import random
import sys
from pathlib import Path

import cv2
import numpy as np
from PIL import Image

W, H, WL = 1600, 560, 400  # WL: the water line
MOON = (132, 56)
FERRY = (610, WL + 40)     # where the ferry starts; the page slides it 170 units to the right (moment.tsx)

ap = argparse.ArgumentParser()
ap.add_argument("out")
ap.add_argument("--scale", type=float, default=2)
ap.add_argument("--master", default=None)
ap.add_argument("--no-export", action="store_true")
ap.add_argument("--no-strokes", action="store_true")
ARGS = ap.parse_args()
S = ARGS.scale
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import painter  # noqa: E402

painter.init(W, H, S)  # before the names below are imported: the canvas arrays only exist after init
from painter import (GX, GY, HP, WP, XU, YU, apply_brush, blob_pts, blur, box, cloud_relief, lay_strokes, lerp, noise,  # noqa: E402
                     noise_dir, over, paint_clouds, paint_water, paper_grain, pmask, put, rgb, save, shape, sstep, tall_spruce,
                     tones, warp)
from painter import ferry as draw_ferry  # noqa: E402

DETAIL = 200  # the id of lit windows, lamps and boats: the brush leaves them alone

# The fjord's night (LIGHTS["natt"] in fjord/build.py), with the tones a city needs mixed from the same colours.
M = dict(
    sky=[(0, "#050A1E"), (.4, "#0B1A44"), (.75, "#143060"), (1, "#22507C")],
    cloud=dict(light=(.35, -.72, .6), top=.3, rim=.06, cols=["#0C1634", "#15254A", "#213A62", "#35626E", "#5E9C8E"], ths=[.38, .58, .76, .9]),
    haze="#24447A",
    forest=["#050B1E", "#08122A", "#0D1C38", "#16304A", "#2A5A62"],
    town=["#070D24", "#0C1634", "#14224A", "#1E3260", "#2C4678"],
    water=[(0, "#2C5A82"), (.1, "#16305A"), (.45, "#0C1C40"), (1, "#040A1E")], refl=.75, refl_tint="#C8E0F0",
    lane="#2E7E82", lane_op=.5, shine="#BFE6E0", glint_op=.3, aurora=True,
    window="#FFCB86", glow=True, built_shade=.8, ferry="#A8B8DC", ferry_dark="#0A1030", barn="#4E2836",
    ink=["#02051A", "#050C22", "#10303E", "#1E5A5A"], ink_op=.7, stone=["#0C1430", "#2A3C62"],
    # facades, dark to light
    navy=["#0A1230", "#152048", "#22346A", "#34508C"],
    green=["#081A28", "#0E2C3A", "#18464E", "#2A6A66"],
    pale=["#2A3660", "#42528A", "#6480BE", "#8CA2D0"],
    brick=["#24122A", "#381C30", "#4E2836", "#6C3C46"],
    marble=["#3A5292", "#6480BE", "#A4CCDA", "#D6F4E8"],
    alu=["#141C40", "#26346A", "#3E5A8C", "#5C7CAA"],
    concrete=["#0A1230", "#162248", "#283A6A", "#3E5A8C"],
    warm=["#7A4428", "#C9772F", "#F2A45C", "#FFD9A0"],
    flood=["#3A3450", "#7A6468", "#C89C78", "#F3C98E"],
)
WIN = ["#FFCB86"] * 5 + ["#F2A45C"] * 2 + ["#FFE4B4"] * 2 + ["#BFD6F0"]  # lit windows: mostly warm, a few cool
THS = {4: [.3, .5, .7], 5: [.2, .36, .52, .7]}


def CALM():
    """The area behind the section's headline, feathered."""
    return sstep(840, 940, XU) * sstep(1500, 1420, XU) * sstep(250, 190, YU)


def bez(p0, p1, p2, p3, t):
    u = 1 - t
    return tuple(u ** 3 * a + 3 * u * u * t * b + 3 * u * t * t * c + t ** 3 * d for a, b, c, d in zip(p0, p1, p2, p3))


def band(pts, w):
    """A line through pts as a polygon w units thick."""
    left, right = [], []
    for i, (x, y) in enumerate(pts):
        (xa, ya), (xb, yb) = pts[max(0, i - 1)], pts[min(len(pts) - 1, i + 1)]
        ln = math.hypot(xb - xa, yb - ya) or 1
        nx, ny = -(yb - ya) / ln * w / 2, (xb - xa) / ln * w / 2
        left.append((x + nx, y + ny))
        right.append((x - nx, y - ny))
    return left + right[::-1]


class Scene:
    """The plane each pixel belongs to (for the brushwork), the tone area within it, and the shared noise."""

    def __init__(self):
        self.ids = np.ones((HP, WP), np.uint8)  # 1: sky, until a nearer plane claims the pixel
        self.sub = np.zeros((HP, WP), np.uint8)
        self.ang = np.full((HP, WP), 90, np.float32)  # the way the strokes run on what is built
        self.n_big = noise(1, 260, 180, 3)
        self.n_mid = noise(2, 60, 44, 4)
        self.n_fine = noise(3, 14, 10, 3)
        self.wx, self.wy = noise(4, 46, 46, 3), noise(5, 46, 46, 3)  # the hand's wobble
        self.glow = []  # (x, y, radius): lights that bloom

    def claim(self, alpha, pid, sub=None):
        on = alpha > .5
        self.ids[on] = pid
        self.sub[on] = 0 if sub is None else sub[on]


# ---------- sky ----------
CLOUDS = [  # (centre x, base y, width, height, seed, softness): low and to the sides, clear of the headline
    (250, 204, 380, 100, 1, .25),
    (1560, 196, 200, 62, 2, .35),
    (660, 104, 180, 50, 3, .45),
    (400, 100, 220, 62, 5, .45),
]


def paint_sky(cv, sc):
    t = np.clip(YU / 236 + .035 * sc.n_big + .012 * sc.n_mid, 0, 1)
    stops = M["sky"]
    col = np.empty((HP, WP, 3), np.float32)
    col[:] = rgb(stops[0][1])
    for (o0, _c0), (o1, c1) in zip(stops, stops[1:]):
        w = sstep(o0, o1, t)[..., None]
        col = col * (1 - w) + rgb(c1) * w
    cv[:] = col


def aurora(ray):
    """The northern lights as light to add to the sky: three curtains, each with a sharp foot and rays fading upward
    (the fjord's, at this picture's size). Held back behind the headline, and faded out toward the picture's top and
    its two ends, because the page slides and stretches the layer and its edges must not show."""
    tot = np.zeros((HP, WP, 3), np.float32)
    green, violet = rgb("#5CF0A8"), rgb("#9A6CF0")
    for base, amp, ph, hgt, x0, x1, k in [(152, 30, 0, 128, -60, 1100, 1.0), (128, 24, 2.1, 108, 380, 1680, .85), (176, 18, 4.2, 74, 150, 1400, .55)]:
        yc = base + amp * np.sin(XU / 210 + ph) + 9 * np.sin(XU / 57 + ph * 2)
        u = (yc - YU) / hgt
        prof = sstep(-.07, .11, u) * np.exp(-2.7 * np.clip(u, 0, None))
        taper = sstep(x0, x0 + 220, XU) * sstep(x1, x1 - 220, XU)
        inten = prof * taper * k * (.62 + .38 * sstep(-.9, 1.2, ray + .5 * np.sin(XU / 33 + ph)))
        tot += lerp(green, violet, sstep(.2, .85, u)[..., None]) * inten[..., None].astype(np.float32)
    ends = sstep(0, 46, XU) * sstep(W, W - 46, XU) * sstep(0, 40, YU)
    return np.clip(tot * .82 + blur(tot, 14) * .44, 0, 1) * ((1 - .55 * CALM()) * ends)[..., None]


# ---------- the hills and the city on them ----------
def ridge_far(x):
    return 206 - 18 * np.exp(-((x - 560) / 200) ** 2) + 7 * np.sin(x / 210 + .4) + 4 * np.sin(x / 83 + 1.3) + 8 * x / W


def ridge_mid(x):
    return 252 + 8 * np.sin(x / 170 + 2) + 5 * np.sin(x / 61) - 8 * np.exp(-((x - 1380) / 200) ** 2)


def crowns(fn, rng, size, step=4.5):
    """A forested skyline: small crowns riding on fn."""
    pts, x = [], -20.0
    while x <= W + 20:
        pts.append((x, float(fn(x)) - size * (.4 + .6 * abs(math.sin(x * .7 + rng.random())))))
        x += step * rng.uniform(.7, 1.3)
    return pts


def paint_hills(cv, sc):
    r = random.Random(3)
    hz = rgb(M["haze"])
    # the far ridge: forest, lighter along the crest where the sky lies on it
    far = crowns(ridge_far, r, 2.6)
    mask = warp(pmask(far + [(W + 20, WL), (-20, WL)]), 1.2 * sc.wx, 1.0 * sc.wy)
    fold = noise_dir(31, 200, 26, 62, 2)
    rel = sstep(0, 44, YU - ridge_far(XU))
    t = .5 - .2 * rel + .12 * fold + .05 * sc.n_big
    col = tones(t, [rgb(c) for c in M["forest"]], THS[5], .022)
    over(cv, lerp(col, hz, .42), mask)
    sc.claim(mask, 3)
    # Holmenkollen, lit on the ridge, and the road of lights up to it
    hx = 560
    hy = float(ridge_far(hx)) - 3
    end = float(ridge_far(hx + 58)) + 1
    white = rgb("#E6EEF6")
    ramp = [bez((hx, hy - 38), (hx + 22, hy - 30), (hx + 38, end - 18), (hx + 58, end), k / 14) for k in range(15)]
    shape(cv, band(ramp, 3.2), white, 1, sc, DETAIL)
    shape(cv, [(hx - 3, hy - 41), (hx + 3, hy - 41), (hx + 4.5, hy + 2), (hx - 4.5, hy + 2)], white, 1, sc, DETAIL)
    shape(cv, box(hx - 1.6, hy - 46.5, 3.2, 3.2), rgb("#FF6A54"), 1, sc, DETAIL)
    sc.glow += [(x, y, 1.5) for x, y in ramp[::3]] + [(hx, hy - 20, 1.5), (hx, hy - 45, 1.0)]
    for k in range(18):
        t_ = k / 17
        x = hx + 60 - 70 * t_ + 8 * math.sin(t_ * 9)
        y = float(ridge_mid(x)) - 2 - (float(ridge_mid(x)) - float(ridge_far(x)) - 4) * t_
        shape(cv, box(x - .8, y - .8, 1.6, 1.6), rgb(M["window"]), 1, sc, DETAIL)
        sc.glow.append((x, y, .7))
    # haze lying between the ridges
    a = .5 * np.exp(-((YU - 244) / 16) ** 2) * (.6 + .4 * sstep(-1, 1, sc.n_big))
    over(cv, hz, a.astype(np.float32))
    # the nearer hills, built over: roofs as blocks of tone, darker and larger toward the fjord
    mid = crowns(ridge_mid, r, 2.0)
    mask = warp(pmask(mid + [(W + 20, WL + 2), (-20, WL + 2)]), 1.0 * sc.wx, .8 * sc.wy)
    roofs = np.zeros((HP, WP), np.uint8)
    rr = random.Random(7)
    lights = []
    for y in range(256, WL - 4, 4):
        depth = (y - 250) / (WL - 250)
        s = .42 + 1.0 * depth
        x = -10 + rr.uniform(0, 8)
        while x < W + 10:
            w, h = rr.uniform(6, 15) * s, rr.uniform(3, 10) * s
            if y - h > ridge_mid(x) + 3:
                cv2.fillPoly(roofs, [np.round(np.asarray(box(x, y - h, w, h + .6)) * S * 16).astype(np.int32)], rr.randrange(60, 256), cv2.LINE_AA, 4)
                for _ in range(int(rr.random() * 3.2 * s + (.6 if rr.random() < .55 else 0))):
                    lights.append((x + rr.uniform(.5, max(.6, w - .5)), y - rr.uniform(.5, h), rr.uniform(.5, 1.1) * s, rr.random(), rr.uniform(.45, 1), depth))
            x += w + rr.uniform(0, 5) * s
    for _ in range(16):  # streets climbing the hills
        x0, y0, ang = rr.uniform(0, 1580), rr.uniform(280, 380), rr.uniform(-.6, .6)
        for k in range(rr.randint(12, 30)):
            xx, yy = x0 + k * 6 * math.cos(ang), y0 - k * 6 * math.sin(ang) * .3 - k * .9
            if ridge_mid(xx) + 4 < yy < WL - 4:
                d = (yy - 250) / (WL - 250)
                lights.append((xx, yy, .9 * (.45 + d), .97, .95, d))
    roofs = warp(blur(roofs.astype(np.float32) / 255, .35), .8 * sc.wx, .6 * sc.wy)
    depth = np.clip((YU - 250) / (WL - 250), 0, 1)
    t = .3 + .34 * (roofs - .45) * (roofs > .05) + .07 * sc.n_big + .05 * sc.n_mid - .1 * depth
    col = tones(t, [rgb(c) for c in M["town"]], THS[5], .02)
    over(cv, lerp(col, hz, (.3 * (1 - depth))[..., None]), mask)
    sc.claim(mask, 4, (roofs * 6).astype(np.uint8))
    cool = rgb("#C8DCF0")
    for x, y, rad, kind, op, d in lights:  # every light a dab; the larger ones bloom
        c = rgb(WIN[int(kind * 97) % len(WIN)]) if kind > .2 else cool
        shape(cv, box(x - rad * .8, y - rad * .8, rad * 1.6, rad * 1.6), c, op * (.5 + .5 * d), sc, DETAIL)
        if rad > .9 and kind > .8:
            sc.glow.append((x, y, rad * .5))


# ---------- what is built ----------
class Built:
    """Buildings as a painter blocks them in: every facade a tone area of its own, cut into a few flat tones that drift
    across it. The outlines stay straight: the paint is loose inside a facade, never across its edge."""

    def __init__(self, sc):
        self.sc = sc
        self.col = np.zeros((HP, WP, 3), np.float32)
        self.a = np.zeros((HP, WP), np.float32)
        self.sub = np.zeros((HP, WP), np.uint8)
        self.ang = np.full((HP, WP), 90, np.float32)
        self.own = np.zeros((HP, WP), np.uint16)  # which building stands in front at each pixel
        self.n = self.bid = 0
        self.dx, self.dy = 0 * sc.wx, 0 * sc.wy  # no wobble: walls stand straight
        self.wins = []

    def next(self):
        """Start a new building: the windows added from here on are its own."""
        self.bid += 1

    def face(self, pts, cols, key, foot=0.0, angle=90, drift=.5):
        """One facade. key: its tone (0 dark .. 1 light); foot: how much lighter toward the street, where the city's
        light lies on it; angle: the way the brush runs on it."""
        p = np.asarray(pts, np.float64) * S
        x0, y0 = max(0, int(p[:, 0].min()) - 1), max(0, int(p[:, 1].min()) - 1)
        x1, y1 = min(WP, int(p[:, 0].max()) + 3), min(HP, int(p[:, 1].max()) + 3)
        if x0 >= x1 or y0 >= y1:
            return
        patch = np.zeros((y1 - y0, x1 - x0), np.uint8)
        cv2.fillPoly(patch, [np.round((p - (x0, y0)) * 16).astype(np.int32)], 255, cv2.LINE_AA, 4)
        a = patch.astype(np.float32) / 255
        sc = self.sc
        ya, yb = min(q[1] for q in pts), max(q[1] for q in pts)
        rel = np.clip((YU[y0:y1] - ya) / (yb - ya + 1e-6), 0, 1)
        t = key + drift * (.07 * sc.n_big[y0:y1, x0:x1] + .04 * sc.n_mid[y0:y1, x0:x1]) + foot * rel ** 2
        col = tones(t, [rgb(c) for c in cols], THS[len(cols)], .02)
        old = self.a[y0:y1, x0:x1]
        tot = a + old * (1 - a)
        w = (a / np.maximum(tot, 1e-6))[..., None]
        self.col[y0:y1, x0:x1] = self.col[y0:y1, x0:x1] * (1 - w) + col * w
        self.a[y0:y1, x0:x1] = tot
        on = patch > 127
        self.n = self.n % 250 + 1
        self.sub[y0:y1, x0:x1][on] = self.n
        self.ang[y0:y1, x0:x1][on] = angle
        self.own[y0:y1, x0:x1][on] = self.bid

    def block(self, x, top, w, base, cols, key, foot=.14, cap=True):
        """An upright block: its front, the side turned from the light (the left, as on the fjord's night) and a lit top edge."""
        self.face(box(x, top, w, base - top), cols, key, foot)
        self.face(box(x, top, max(3.5, w * .15), base - top), cols, key - .2, foot * .6)
        if cap:
            self.face(box(x, top, w, 1.6), cols, key + .3)

    def win(self, x, y, w, h, col, op=1.0, glow=0.0, tri=False):
        self.wins.append((x, y, w, h, col, op, glow, tri, self.bid))

    def grid(self, r, x0, y0, w, h, dx, dy, p, ww=2.2, wh=2.0):
        """Lit windows, dabbed in rows: no two quite alike, none quite on the line."""
        for cy in range(int(y0 + 3), int(y0 + h - 2), dy):
            for cx in range(int(x0 + 2), int(x0 + w - 2), dx):
                if r.random() < p:
                    self.win(cx + r.uniform(-.3, .3), cy + r.uniform(-.3, .3), ww * r.uniform(.8, 1.1), wh * r.uniform(.8, 1.15), r.choice(WIN),
                             r.uniform(.3, .95), .4 if r.random() < .05 else 0)

    def lay(self, cv, pid):
        """Lay the buildings on the picture, then the lit windows on the buildings."""
        sc, dx, dy = self.sc, self.dx, self.dy
        a = warp(self.a, dx, dy)
        over(cv, warp(self.col, dx, dy), a)
        near = lambda img: cv2.remap(img, GX + dx * S, GY + dy * S, cv2.INTER_NEAREST, borderMode=cv2.BORDER_REFLECT)
        on = a > .5
        sc.ids[on] = pid
        sc.sub[on] = near(self.sub)[on]
        sc.ang[on] = near(self.ang)[on]
        r = random.Random(23)
        for x, y, w, h, col, op, glow, tri, bid in self.wins:
            px, py = min(WP - 1, max(0, int((x + w / 2) * S))), min(HP - 1, max(0, int((y + h / 2) * S)))
            if self.own[py, px] != bid:  # a nearer building stands in front of this window
                continue
            x, y = x - float(dx[py, px]), y - float(dy[py, px])  # the wobble moved the wall; the window goes with it
            j = lambda: r.uniform(-.22, .22)
            pts = [(x + j(), y + h + j()), (x + w * .55 + j(), y + j()), (x + w + j(), y + h + j())] if tri else [(x + j(), y + j()), (x + w + j(), y + j()), (x + w + j(), y + h + j()), (x + j(), y + h + j())]
            shape(cv, pts, rgb(col), op, sc, DETAIL)
            if glow:
                sc.glow.append((x + w / 2, y + h / 2, glow))


def city(cv, sc):
    """Bjørvika, back to front."""
    r = random.Random(17)
    b = Built(sc)
    # Akershus, small and far on its point beyond the Opera: a floodlit wall and two blunt towers, nothing pointed
    b.next()
    b.face([(-20, WL + 2), (10, WL - 8), (60, WL - 13), (110, WL - 8), (140, WL + 2)], M["forest"], .3)
    b.face([(12, WL - 12), (14, WL - 24), (96, WL - 24), (98, WL - 12)], M["flood"], .34, .5)
    for x0, w, h in [(24, 12, 13), (62, 14, 17)]:
        b.face(box(x0, WL - 24 - h, w, h), M["flood"], .3, .45)
        b.face(box(x0 - 1, WL - 24 - h - 3, w + 2, 3.4), M["green"], .6)
    # Deichman, the library behind the Opera: a glass box whose top floor cantilevers out
    b.next()
    b.block(512, WL - 70, 116, WL - 8, M["navy"], .44)
    b.face([(498, WL - 70), (498, WL - 96), (622, WL - 100), (622, WL - 70)], M["navy"], .3, .1)
    for yy in range(WL - 94, WL - 10, 7):
        up = yy < WL - 70
        x, w = (500, 120) if up else (514, 112)
        while x < (620 if up else 626) - 6:  # floors lit in runs, not one ruled line
            run = min(r.uniform(8, 34), w)
            if r.random() < .62:
                b.win(x, yy, run, 2.0, r.choice(WIN), r.uniform(.3, .75))
            x += run + r.uniform(1.5, 6)
    # the Opera: marble roof sloping into the water, the stage tower, the glass foyer glowing
    slope = math.degrees(math.atan2(-65, 212))
    b.next()
    # One light for the whole building: moon and city from the front, so the marble is brightest along its upper edge and
    # darkens toward the water; every edge a straight line between the corners below.
    A, B, C = (150, WL + 3), (362, WL - 62), (446, WL - 67)        # the roof's foot, its brow, the corner over the foyer
    E = (518, WL - 42)                                              # where the roof's edge comes down over the foyer
    # the stage tower: an upright box, its left side turned from the light
    tx0, tx1, tt = 394, 474, WL - 116
    b.face(box(tx0, tt, tx1 - tx0, 61), M["marble"], .4, .1)
    b.face(box(tx0, tt, 12, 61), M["marble"], .18, .05)
    b.face(box(tx0 - 1, tt - 2.5, tx1 - tx0 + 2, 2.8), M["marble"], .8)
    b.face([A, B, C, (C[0], WL + 3)], M["marble"], .62, -.3, angle=slope)
    b.face([A, B, (B[0], B[1] + 3.4), (A[0] + 14, WL + 3)], M["marble"], .95, angle=slope)   # the lit brow, parallel to the roof
    b.face([B, C, (C[0], C[1] + 3), (B[0], B[1] + 3)], M["marble"], .9, angle=0)
    # the glass foyer under the roof's edge, lit warm from inside: brightest at the floor, cut by upright mullions
    b.face([C, E, (E[0], WL + 2), (C[0], WL + 2)], M["warm"], .5, .34)
    b.face([C, E, (E[0], E[1] + 3), (C[0], C[1] + 3)], M["marble"], .9, angle=0)          # the roof's thin edge over the glass
    for k in range(1, 10):
        mx = C[0] + (E[0] - C[0]) * k / 10
        my = C[1] + (E[1] - C[1]) * k / 10 + 3
        b.win(mx - .45, my, .9, WL + 2 - my, M["warm"][0], .75)
    b.win(C[0], WL - 30, E[0] - C[0], .9, M["warm"][0], .55)                               # the gallery floor inside
    sc.glow += [(x, WL - 12, 2.6) for x in np.arange(C[0] + 4, E[0] - 2, 3)]
    for px in [236, 262, 284, 300, 330]:  # people on the roof
        py = A[1] + (px - A[0]) * (B[1] - A[1]) / (B[0] - A[0])
        b.win(px, py - 3.4, 1.2, 3.4, M["ink"][0])
    # Posthuset: two green glass slabs set back behind the station
    for x0, w, top in [(736, 44, 108), (781, 46, 96)]:
        b.next()
        b.block(x0, top, w, WL - 10, M["green"], .5)
        b.grid(r, x0 + 5, top, w - 6, WL - 12 - top, 4, 6, .22, 2.2, 2.4)
    # Oslo Plaza: dark glass, the lit crown
    b.next()
    b.block(846, 92, 70, WL - 12, M["navy"], .46)
    b.face(box(846, 86, 70, 7.5), M["pale"], .84)
    sc.glow += [(x, 90, 2.0) for x in np.arange(850, 914, 3)]
    b.grid(r, 855, 100, 60, WL - 120, 5, 5, .3, 2.6, 2.2)
    # Barcode, each building its own facade
    bars = [(930, 40, 228, "dark"), (972, 30, 200, "glass"), (1004, 46, 236, "pattern"), (1052, 34, 192, "darkgrid"),
            (1088, 46, 226, "white"), (1136, 42, 214, "stepped"), (1180, 56, 244, "terrace")]
    for x0, w, top, kind in bars:
        base = WL - 18
        b.next()
        if kind == "pattern":  # a pale facade cut with three-cornered windows
            b.block(x0, top, w, base, M["pale"], .56)
            for _ in range(int(w * (base - top) / 30)):
                tx, ty, s = r.uniform(x0 + 6, x0 + w - 6), r.uniform(top + 3, base - 7), r.uniform(3, 5.5)
                lit = r.random() < .4
                b.win(tx, ty, s * 1.1, s, r.choice(WIN) if lit else M["navy"][1], r.uniform(.5, .9) if lit else .7, tri=True)
        elif kind == "stepped":  # stacked blocks shifted left and right
            n = 7
            bh = (base - top) / n
            for k in range(n):
                off = 4 if k % 2 else -4
                b.block(x0 + off, top + k * bh, w, top + (k + 1) * bh + .5, M["pale"], .62 if k % 2 else .36, .05, cap=False)
                b.grid(r, x0 + off + 5, top + k * bh, w - 5, bh, 4, 5, .36, 2.2, 1.8)
        elif kind == "terrace":  # terraces stepping down to the right, an orange edge on each
            steps = 6
            for k in range(steps):
                yy = top + k * (base - top) / steps
                ww = w - (steps - 1 - k) * 6
                b.block(x0, yy, ww, yy + (base - top) / steps + .5, M["pale"], .56, .05, cap=False)
                b.face(box(x0 + ww - 10, yy, 10, 3), M["warm"], .5)
                b.grid(r, x0 + 5, yy, ww - 15, (base - top) / steps, 4, 5, .38, 2.2, 1.8)
        else:
            cols, key = {"dark": (M["navy"], .34), "glass": (M["navy"], .58), "darkgrid": (M["navy"], .46), "white": (M["pale"], .6)}[kind]
            b.block(x0, top, w, base, cols, key)
            if kind == "dark":  # lit floor by floor
                for yy in range(top + 3, base - 2, 4):
                    if r.random() < .55:
                        x = x0 + 5 + r.uniform(0, 6)
                        b.win(x, yy, min(r.uniform(10, w), x0 + w - 2 - x), 1.3, r.choice(WIN), r.uniform(.35, .9))
            else:
                b.grid(r, x0 + 4, top, w - 5, base - top, 4 if kind != "white" else 5, 5, .32, 2.4, 2)
    # Munch: grey ribbed metal; the top third leans out over the fjord in one clean kink, its sides staying parallel; the
    # lit top floor runs level along the roof. The left side is turned from the light all the way up.
    b.next()
    K, T, L, R, LEAN, SIDE = WL - 122, WL - 180, 610, 720, 22, 13   # the kink, the roof, the walls, how far the top leans
    b.face([(L, WL + 2), (L, K), (R, K), (R, WL + 2)], M["alu"], .46, .16)
    b.face([(L, K), (L - LEAN, T), (R - LEAN, T), (R, K)], M["alu"], .52, -.06)
    b.face([(L, WL + 2), (L, K), (L + SIDE, K), (L + SIDE, WL + 2)], M["alu"], .22, .08)
    b.face([(L, K), (L - LEAN, T), (L - LEAN + SIDE, T), (L + SIDE, K)], M["alu"], .2, .04)
    for k in range(1, 6):  # the ribs of the metal on the upright part
        x = L + SIDE + (R - L - SIDE) * k / 6
        b.win(x - .35, K + 3, .7, WL - K - 6, M["alu"][0], .35)
    b.face(box(L - LEAN + SIDE, T + 3.5, R - L - SIDE, 5), M["warm"], .8)     # the lit top floor, level under the roof
    b.face(box(L - LEAN - 1, T - 1.6, R - L + 2, 2), M["alu"], .85)          # the roof's edge catching the light
    sc.glow += [(x, T + 6, 1.8) for x in np.arange(L - LEAN + SIDE + 3, R - LEAN - 2, 3)]
    b.grid(r, 626, WL - 118, 92, 114, 6, 5, .16, 2, 1.6)
    # Sørenga: brick and pale housing blocks at the water, balconies lit; a taller row behind, a lower one on the quay
    def housing(x0, w, hh, cols, key, p):
        b.next()
        b.block(x0, WL - hh, w, WL + 2, cols, key, .16)
        if r.random() < .45:  # a setback top floor
            b.face(box(x0 + 5, WL - hh - 7, w - 12, 7.4), cols, key + .08)
            b.win(x0 + 8, WL - hh - 5, w - 18, 2, r.choice(WIN), .6)
        for cy in range(WL - hh + 4, WL - 3, 6):
            for cx in range(int(x0 + 5), int(x0 + w - 4), 5):
                if r.random() < p:
                    b.win(cx + r.uniform(-.3, .3), cy + r.uniform(-.3, .3), 3 * r.uniform(.8, 1.1), 2.4 * r.uniform(.8, 1.1), r.choice(WIN), r.uniform(.3, .95),
                          .4 if r.random() < .04 else 0)
    x0 = 744
    while x0 < 1262:
        w = r.choice([30, 38, 44, 50, 58])
        housing(x0, w, r.randint(70, 104), *r.choice([(M["brick"], .36), (M["pale"], .3), (M["brick"], .3)]), .28)
        x0 += w + r.randint(2, 18)
    x0 = 760
    while x0 < 1250:
        w = r.choice([26, 34, 40, 48])
        housing(x0, w, r.randint(34, 60), *r.choice([(M["brick"], .56), (M["pale"], .5)]), .5)
        x0 += w + r.randint(10, 34)
    b.next()
    b.face(box(742, WL - 2, 520, 4), M["navy"], .5)  # the quay
    for x in range(746, 1262, 14):
        b.win(x - 1, WL - 2.2, 2, 2, "#FFE0A8", 1, .6)
    b.lay(cv, 5)


def boats(cv, sc):
    """A sailboat and a small boat under way, painted into the fjord. The ferry is a layer of its own (ferry_sprite)."""
    put = lambda pts, col, op=1.0: shape(cv, pts, rgb(col) if isinstance(col, str) else col, op, sc, DETAIL)
    x, y, k = 930, WL + 74, 1.3
    q = lambda pts: [(x + px * k, y + py * k) for px, py in pts]
    put(q([(0, 0), (26, 0), (22, 5), (4, 5)]), M["ferry_dark"])
    put(q([(11.6, -1), (12.4, -1), (12.4, -34), (11.6, -34)]), M["shine"], .8)
    put(q([(13, -32), (24, -3), (13, -3)]), M["ferry"])
    put(q([(13, -32), (17, -3), (13, -3)]), rgb(M["ferry"]) * M["built_shade"])
    put(q(box(11.3, -36, 1.4, 1.4)), "#FFF3D6")
    sc.glow.append((x + 12 * k, y - 35 * k, .8))
    for _ in range(9):  # its sail lying broken on the water
        wy = y + 6.5 * k + random.Random(_).uniform(1, 22)
        wx = x + 13 * k + random.Random(_ + 40).uniform(-6, 12)
        put([(wx, wy), (wx + 7, wy - .7), (wx + 14, wy), (wx + 7, wy + .8)], M["ferry"], .3)
    x, y = 1000, WL + 28
    put([(x, y), (x + 16, y), (x + 13, y + 4), (x + 2, y + 4)], M["ferry_dark"])
    put(box(x + 2.2, y - 1.8, 1.6, 1.6), "#FF6A54")
    sc.glow.append((x + 3, y - 1, .6))
    pts = [(x + 16 + 54 * t, y + 2 + 5 * t) for t in np.linspace(0, 1, 8)]
    put(pts + [(px, py + 1.1) for px, py in pts[::-1]], M["shine"], .4)


# ---------- Ekeberg, in front ----------
LEFT = ((-10, 418), (180, 422), (360, 444), (520, 482))
LEFT2 = ((520, 482), (640, 508), (760, 540), (880, 572))
RIGHT = ((1610, 436), (1500, 452), (1390, 476), (1280, 516))
RIGHT2 = ((1280, 516), (1220, 538), (1180, 560), (1160, 572))
ROAD = ((1150, 572), (1260, 520), (1400, 486), (1620, 468))


def leafy(cv, sc, x, y, h, r, lit):
    """A leafy tree in the back row: a few dark heaps, light on the side that faces the city."""
    ink = [rgb(c) for c in M["ink"]]
    rr = h * .3
    shape(cv, box(x - .9, y - h * .45, 1.8, h * .45), ink[0], 1, sc, 14)
    for cx, cy, rad in [(x, y - h * .66, rr), (x - rr * .75, y - h * .5, rr * .8), (x + rr * .8, y - h * .52, rr * .85), (x + rr * .2, y - h * .85, rr * .7)]:
        shape(cv, blob_pts(cx, cy, rad, r), ink[1], 1, sc, 14)
        s = 1 if lit == "R" else -1
        shape(cv, blob_pts(cx + s * rad * .3, cy - rad * .3, rad * .52, r, 7), ink[2], M["ink_op"] * .55)


def vents(cv, sc):
    """The two concrete ventilation towers by Ekeberg's road."""
    b = Built(sc)
    for vx, top in [(1446, 300), (1480, 292)]:
        b.next()
        b.block(vx, top, 28, 474, M["concrete"], .34, .3)
        b.face(box(vx - 1, top - 3, 30, 4), M["concrete"], .7)
        for k, c in enumerate(["#C85A6E", "#5FA8C8", "#E7B44A"]):
            b.win(vx + 5 + k * 7, 448 + (k % 2) * 6, 6, 10, c, .5)
    b.lay(cv, 5)


def foreground(cv, sc):
    r = random.Random(13)
    ink = [rgb(c) for c in M["ink"]]
    for i in range(30):
        x, y = bez(*LEFT, (i + r.random()) / 30)
        leafy(cv, sc, x, y + 2, r.uniform(26, 46) * (1 - .35 * max(0, (x - 400) / 120)), r, "R")
    for i in range(14):
        x, y = bez(*RIGHT, (i + r.random()) / 14)
        leafy(cv, sc, x, y + 2, r.uniform(24, 40), r, "L")
    vents(cv, sc)
    # the two slopes
    left = [bez(*LEFT, k / 24) for k in range(25)] + [bez(*LEFT2, k / 16) for k in range(1, 17)]
    right = [bez(*RIGHT, k / 20) for k in range(21)] + [bez(*RIGHT2, k / 8) for k in range(1, 9)]
    shape(cv, left + [(880, H + 4), (-10, H + 4)], ink[0], 1, sc, 14)
    shape(cv, right + [(1160, H + 4), (1610, H + 4)], ink[0], 1, sc, 14)
    # the road curving below on the right: sodium lamps, the lights of cars drawn out along it
    road = [bez(*ROAD, k / 30) for k in range(31)]
    shape(cv, band(road, 17), rgb("#16122A"), 1, sc, 14)
    glowmap = pmask(band(road, 20), soft=7) * .16
    cv += rgb("#FFB15C") * glowmap[..., None]
    for off, col, dash in ((-3, "#FF5A4A", (50, 20, 90, 40)), (3, "#FFF1CF", (80, 30, 40, 50))):
        fine = [bez(*ROAD, k / 400) for k in range(401)]
        d, i, on, start = 0.0, 0, True, 0
        for k in range(1, len(fine)):
            d += math.hypot(fine[k][0] - fine[k - 1][0], fine[k][1] - fine[k - 1][1])
            if d >= dash[i % 4]:
                if on:
                    seg = [(px, py + off) for px, py in fine[start:k + 1]]
                    shape(cv, band(seg, 1.3), rgb(col), .9, sc, DETAIL)
                d, i, on, start = 0.0, i + 1, not on, k
    for line in (left, right):  # grass along the crest, some blades catching light, and lit tussocks on the dark ground
        for (xa, ya), (xb, yb) in zip(line, line[1:]):
            for _ in range(4):
                k = r.random()
                x, y = xa + (xb - xa) * k, ya + (yb - ya) * k + 1.5
                hh, lean = r.uniform(3, 9), r.uniform(-3, 3)
                shape(cv, [(x - 1, y), (x + lean, y - hh), (x + 1, y)], ink[0] if r.random() < .5 else ink[2 if r.random() < .7 else 3], 1, sc, 14)
        for _ in range(40):
            (xa, ya) = r.choice(line[:-1])
            x, y = xa + r.uniform(-8, 8), ya + r.uniform(8, 70)
            if y < H:
                for _ in range(r.randint(3, 6)):
                    bx, hh = x + r.uniform(-7, 7), r.uniform(3, 8)
                    shape(cv, [(bx - 1, y), (bx + r.uniform(-3, 3), y - hh), (bx + 1, y)], ink[2 if r.random() < .6 else 1])
    for i in range(2, 9):  # the road's lamps, from where the road has climbed clear of the water's edge
        lx, ly = bez(*ROAD, (i + .5) / 9)
        shape(cv, box(lx - .6, ly - 30, 1.2, 22), ink[0])
        shape(cv, box(lx - 1.6, ly - 32.6, 3.2, 3.2), rgb("#FFC27A"), 1, sc, DETAIL)
        sc.glow.append((lx, ly - 31, 1.5))
        cv += rgb("#FFC27A") * (.22 * np.exp(-(((XU - lx) / 15) ** 2 + ((YU - ly + 14) / 15) ** 2)))[..., None].astype(np.float32)
    # the path, the lamp pooling light on it, the bench and two people looking out
    path = [bez((40, 520), (140, 486), (230, 462), (330, 452), k / 16) for k in range(17)]
    shape(cv, band(path, 6), rgb(M["stone"][1]), .22)
    lx, ly = 300, 452
    pool = np.exp(-(((XU - lx) / 62) ** 2 + ((YU - ly - 4) / 13) ** 2)) * .5 + np.exp(-(((XU - lx) / 30) ** 2 + ((YU - ly + 34) / 30) ** 2)) * .26
    cv += rgb("#FFC27A") * (pool * (sc.ids == 14))[..., None].astype(np.float32)
    dark = rgb("#02040F")
    shape(cv, box(lx - .8, ly - 34, 1.6, 34), dark)
    shape(cv, box(lx - 4, ly - 34.8, 8, 1.6), dark)
    shape(cv, [(lx - 3.5, ly - 34), (lx + 3.5, ly - 34), (lx + 2.4, ly - 39), (lx - 2.4, ly - 39)], rgb("#FFE3AE"), 1, sc, DETAIL)
    sc.glow.append((lx, ly - 36, 2.2))
    bx, by, k = 214, 462, 1.6
    q = lambda pts: [(bx + px * k, by + py * k) for px, py in pts]
    for seg in ([(0, 0), (34, -4)], [(2, 0), (2, 6)], [(32, -4), (32, 3)], [(1, -6), (33, -10)]):  # the bench
        shape(cv, band(q(seg), 1.6 * k), dark)
    for px, lean in [(11, -1), (21, 1)]:
        shape(cv, blob_pts(bx + (px + lean * .6) * k, by - 13 * k, 2.6 * k, r, 10), dark)
        shape(cv, q([(px - 3, -1), (px - 3.4, -8), (px - 2, -10.5), (px + 2, -10.5), (px + 3.4, -8), (px + 3, -1)]), dark)
    shape(cv, band(q([(24, -8), (31, -15)]), 1.3 * k), dark)  # one points at the city
    # the pines in front, shorter toward the open water so the ferry's way stays clear
    for i in range(20):
        x, y = bez(*LEFT, (i + r.random() * .7) / 20)
        h = r.uniform(34, 86) * (1 - .55 * max(0, min(1, (x - 380) / 140)))
        if not (190 < x < 330):
            tall_spruce(cv, sc, M, x, y + 4, h, r, "R")
    for i in range(11):
        x, y = bez(*RIGHT, (i + r.random() * .7) / 11)
        tall_spruce(cv, sc, M, x, y + 4, r.uniform(30, 74), r, "L")


# ---------- brushwork ----------
# per plane: (strokes per 1000 square units, length, width, angle, how far the stroke's colour replaces the underpainting,
# tone jitter, how far it may drag over the plane behind). The sky, cloud, forest, water and foreground rows are the fjord's.
BRUSH = {
    1: (1.6, (70, 150), (9, 20), -7, .75, .016, 0),      # sky: long sweeps
    2: (9, (12, 30), (5, 11), "cloud", .8, .02, 0),      # clouds: along the heaps
    3: (60, (4, 8), (2.2, 3.6), 90, .55, .04, 1),        # the far ridge: upright dabs, as on the fjord's headlands
    4: (44, (5, 10), (2.6, 4.2), 0, .55, .04, 1.2),      # the city on the hills: level dabs, roof by roof
    5: (30, (8, 20), (2.8, 5), "built", .62, .035, 0),   # what is built: down the wall, along the Opera's roof; never past its edge
    13: (7, (40, 150), (2.2, 5.5), 0, .85, .03, 0),      # water: level
    14: (14, (8, 20), (3, 6), 80, .45, .05, 1.5),        # foreground
}


def brushwork(sc, relief):
    hem = blur(relief[0], 3)
    cgx, cgy = cv2.Sobel(hem, cv2.CV_32F, 1, 0, ksize=5), cv2.Sobel(hem, cv2.CV_32F, 0, 1, ksize=5)

    def angle_of(name, cx, cy, rng):
        if name == "built":
            return float(sc.ang[cy, cx]) + rng.normal(0, 4)
        return math.degrees(math.atan2(cgy[cy, cx], cgx[cy, cx])) + 90 + rng.normal(0, 14)  # "cloud": along the heaps

    loose = sc.n_mid + .6 * sc.n_fine > .55  # where the hand was loose a stroke runs over into the next tone area
    loose &= sc.ids != 5  # on what is built a stroke stays in its own facade
    return lay_strokes(sc.ids, sc.sub, loose, sc.n_mid > .15, BRUSH, angle_of)


SOFT = {1: .5, 2: .35, 3: .6, 4: .3, 5: .06}  # distance softens edges


def soften(cv, sc):
    lut = np.zeros(256, np.float32)
    for k, v in SOFT.items():
        lut[k] = v
    soft = blur(lut[sc.ids], 2) * sstep(-1.2, .8, sc.n_mid)
    return lerp(cv, blur(cv, 1.1), soft[..., None])


def bloom(sc):
    """The light every lit window and lamp throws round itself (0..1). A small light that something nearer was
    painted over throws none."""
    g = np.zeros((HP, WP), np.float32)
    for x, y, r in sc.glow:
        if r < 1.8 and sc.ids[min(HP - 1, int(y * S)), min(WP - 1, int(x * S))] != DETAIL:
            continue
        cv2.circle(g, (int(x * S), int(y * S)), max(1, int(r * S * 1.6)), 1.0, -1, cv2.LINE_AA)
    return np.clip(blur(g, 2.2) * 2.2 + blur(g, 7) * 2.5, 0, 1) * .55


def night_sky(cv, sc):
    """Stars and the moon, on the finished sky."""
    r = random.Random(202)
    for _ in range(190):
        x, y, rad = r.uniform(0, W), r.uniform(4, 236), r.choice([.5, .6, .7, .9, 1.1, 1.5])
        px, py = int(x * S), int(y * S)
        if sc.ids[py, px] == 1:
            shape(cv, blob_pts(x, y, rad, r, 8), rgb("#FFFFFF"), r.uniform(.3, .95))
    mx, my = MOON
    k = .82
    moon = [(mx + 20 * k * math.cos(a), my + 20 * k * math.sin(a)) for a in np.linspace(.9, 4.6, 30)] + [(mx + (7 + 17 * math.cos(a)) * k, my + (-5 + 17 * math.sin(a)) * k) for a in np.linspace(4.25, 1.25, 30)]
    cv = cv + rgb("#BFD6F0") * (.16 * np.exp(-(((XU - mx) / 50) ** 2 + ((YU - my) / 50) ** 2)) * (sc.ids <= 2))[..., None].astype(np.float32)
    shape(cv, moon, rgb("#FBEFD7"), .95)
    return cv


# ---------- the ferry, a layer of its own ----------
def ferry_sprite(sc, ripple):
    """The ferry on a clear ground, with its wake and the light it lays on the water. Returns (RGBA picture, its place
    in units relative to FERRY: x, y, width, height)."""
    spr = np.zeros((HP, WP, 4), np.float32)  # premultiplied
    glow = []
    x, y, k = 300.0, 200.0, .86
    put = lambda pts, col, op=1.0: shape(spr, pts, np.append(rgb(col) if isinstance(col, str) else col, 1.0).astype(np.float32), op)
    r = random.Random(4)
    for _ in range(26):  # the wake: churned water astern, as on the fjord
        wx, wy, ww = x - r.uniform(2, 110), y + r.uniform(1.5, 7.5), r.uniform(7, 22)
        put([(wx, wy), (wx + ww * .5, wy - .8), (wx + ww, wy), (wx + ww * .5, wy + .9)], M["shine"], r.uniform(.25, .6) * (1 - (x - wx) / 130))
    for dy0, dy1 in ((5, 12), (3, -1)):
        pts = [(x + 2 - 130 * t, y + dy0 + (dy1 - dy0) * t ** .8) for t in np.linspace(0, 1, 12)]
        put(pts + [(px, py + 1.2) for px, py in pts[::-1]], M["shine"], .55)
    spr *= sstep(x - 132, x - 10, XU)[..., None]  # the wake thins out astern
    y0 = int((y + 5 * k) * S)  # the water line under the hull
    draw_ferry(put, glow, M, x, y, k)
    # the lit ship lies on the water under it: mirrored, drawn out sideways, broken by the ripples, fading with depth
    n = int(46 * S)
    mirror = spr[y0 - n:y0][::-1].copy()
    mirror = cv2.remap(mirror, GX[:n] + ripple[:n] * S * 3.5, GY[:n], cv2.INTER_LINEAR, borderMode=cv2.BORDER_CONSTANT)
    mirror = cv2.GaussianBlur(mirror, (0, 0), 2.2 * S, sigmaY=.5 * S)
    fade = (.42 * np.exp(-np.arange(n, dtype=np.float32) / (15 * S)))[:, None, None]
    lower = spr[y0:y0 + n]
    spr[y0:y0 + n] = lower + mirror * fade * (1 - lower[..., 3:4])
    g = np.zeros((HP, WP), np.float32)
    for gx, gy, gr in glow:
        cv2.circle(g, (int(gx * S), int(gy * S)), max(1, int(gr * S * 1.6)), 1.0, -1, cv2.LINE_AA)
    g = np.clip(blur(g, 2.2) * 2.2 + blur(g, 7) * 2.5, 0, 1) * .6
    spr[..., :3] += rgb(M["window"]) * g[..., None]
    spr[..., 3] = np.maximum(spr[..., 3], g * .9)
    ys, xs = np.nonzero(spr[..., 3] > .012)
    pad = int(3 * S)
    xa, xb, ya, yb = max(0, xs.min() - pad), xs.max() + pad, max(0, ys.min() - pad), ys.max() + pad
    cut = spr[ya:yb, xa:xb]
    a = np.clip(cut[..., 3:4], 0, 1)
    straight = np.where(a > .003, cut[..., :3] / np.maximum(a, .003), rgb(M["shine"]))
    img = Image.fromarray((np.clip(np.concatenate([straight, a], -1), 0, 1) * 255 + .5).astype(np.uint8), "RGBA")
    return img, (xa / S - x, ya / S - y, (xb - xa) / S, (yb - ya) / S)


# ---------- painting, cutting into layers, writing the files ----------
def to_image(rgb_, alpha=None):
    a8 = (np.clip(rgb_, 0, 1) * 255 + .5).astype(np.uint8)
    if alpha is None:
        return Image.fromarray(a8, "RGB")
    return Image.fromarray(np.dstack([a8, (np.clip(alpha, 0, 1) * 255 + .5).astype(np.uint8)]), "RGBA")


def keep(img, path):
    tmp = path.with_name(path.stem + ".tmp" + path.suffix)
    img.save(tmp)
    tmp.replace(path)


DESKTOP = {"himmel": [1280, 1920, 2560], "lys": [1280], "by": [1280, 1920, 2560]}
# the phone picture: an upright crop centred on x 800, as the page's cover crop is. The aurora's is wider than the
# others so its ends stay off screen while it drifts; all three are centred, so they still register.
PHONE = {"himmel": (520, 1080, 1080), "lys": (460, 1140, 900), "by": (520, 1080, 1080)}
AVIF_Q, WEBP_Q = 62, 80


def export(layers, out):
    for name, img in layers.items():
        for w in DESKTOP[name]:
            put(img.resize((w, round(w * H / W)), Image.LANCZOS), out, f"oslo-{name}-{w}", AVIF_Q, WEBP_Q)
        x0, x1, w = PHONE[name]
        k = img.width / W
        crop = img.crop((round(x0 * k), 0, round(x1 * k), img.height))
        put(crop.resize((w, round(w * crop.height / crop.width)), Image.LANCZOS), out, f"oslo-{name}-mobil", AVIF_Q, WEBP_Q)


def main():
    sc = Scene()
    relief = cloud_relief(CLOUDS, sc)
    shared = dict(ripple=noise_dir(61, 70, 2.6, 0, 3), ripple2=noise_dir(62, 90, 5, 0, 2), lanes=noise_dir(63, 620, 8, 0, 2),
                  glint=noise_dir(64, 34, 1.3, 0, 2))
    # 1. underpainting, back to front
    cv = np.zeros((HP, WP, 3), np.float32)
    paint_sky(cv, sc)
    paint_clouds(cv, sc, M, relief, CLOUDS, 2)
    sky = cv.copy()
    paint_hills(cv, sc)
    city(cv, sc)
    paint_water(cv, sc, M, shared, WL)
    boats(cv, sc)
    foreground(cv, sc)
    print("underpainting done")
    # 2. brushwork: one stroke map for the whole picture; the sky layer is brushed with it too, so it joins the city
    if not ARGS.no_strokes:
        strokes = brushwork(sc, relief)
        cv, sky = apply_brush(cv, strokes), apply_brush(sky, strokes)
        mapx, mapy = strokes[0].astype(np.int32), strokes[1].astype(np.int32)
        src = np.where(strokes[3] > 0, sc.ids[mapy, mapx], sc.ids)  # the plane each pixel's paint came from
    else:
        src = sc.ids
    # 3. finish, layer by layer
    is_sky = (sc.ids <= 2)[..., None]
    sky = night_sky(lerp(sky, blur(sky, 1.1), .45), sc)
    sky = lerp(sky, blur(sky, 4), (CALM() * .4)[..., None])
    sky = paper_grain(sky, sc)
    aur = aurora(noise_dir(66, 150, 6, 90, 2))
    aur = np.clip(aur * (1 + (.03 * noise(98, 2.4, 2.4, 2))[..., None]), 0, 1)
    aur_a = np.clip(aur.max(-1) * 1.25, 0, 1)
    aur_rgb = np.where(aur_a[..., None] > .004, aur / np.maximum(aur_a[..., None], .004), rgb("#5CF0A8"))
    land = soften(cv, sc)
    g = bloom(sc)
    light = rgb(M["window"]) * g[..., None]
    land = paper_grain(land + light, sc)
    a = blur((src > 2).astype(np.float32), .3)
    halo = np.clip(g * 1.4, 0, 1) * (1 - a)  # the bloom reaches past the skyline: keep it, as light of its own alpha
    land_a = a + halo
    land_rgb = np.where(is_sky & (a[..., None] < .999), (land * a[..., None] + rgb(M["window"]) * halo[..., None]) / np.maximum(land_a[..., None], 1e-4), land)
    land_rgb = np.where(land_a[..., None] < .004, sky, land_rgb)  # sky colour under the clear pixels, so no fringe when scaled
    whole = sky * (1 - aur_a[..., None]) + aur_rgb * aur_a[..., None]
    whole = whole * (1 - land_a[..., None]) + land_rgb * land_a[..., None]
    layers = {"himmel": to_image(sky), "lys": to_image(aur_rgb, aur_a), "by": to_image(land_rgb, land_a)}
    ferry_img, place = ferry_sprite(sc, shared["ripple"])
    print("ferry sprite, for the <image> in moment.tsx: x %.1f y %.1f width %.1f height %.1f" % (FERRY[0] + place[0], FERRY[1] + place[1], place[2], place[3]))
    master = Path(ARGS.master or ARGS.out)
    master.mkdir(parents=True, exist_ok=True)
    save(whole, master / "oslo-hel.png")  # the three layers stacked as the page stacks them, aurora at rest
    for name, img in layers.items():
        keep(img, master / f"oslo-{name}.png")
    keep(ferry_img, master / "oslo-ferge.png")
    print("painted")
    if not ARGS.no_export:
        out = Path(ARGS.out)
        out.mkdir(parents=True, exist_ok=True)
        export(layers, out)
        tmp = out / "oslo-ferge.tmp.webp"
        ferry_img.save(tmp, quality=90, method=6)
        tmp.replace(out / "oslo-ferge.webp")
        print("  oslo-ferge.webp", (out / "oslo-ferge.webp").stat().st_size // 1024, "KB")


main()

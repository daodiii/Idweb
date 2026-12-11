"""One Norwegian fjord in three lights: day (dag), northern lights (natt) and dawn (morgen). The geometry and the
brushwork are the same in all three files, so the hero can dissolve from one to the next and only the light changes.

Round 3: the picture is painted, not drawn. Output is raster (AVIF + WebP), because a painted look needs texture over the
whole picture and the hero scales while it scrolls: an SVG is redrawn from its shapes at every size, a raster image is
only stretched (measured: about 22x less raster work in the hero, see tegnet-hero/RESEARCH-runde3.md).

The canvas helpers, the clouds, the water mirror, the stroke engine, the grain and the export live in ../painter.py,
which the Bjørvika painter (../bjorvika/build.py) uses too. A change there changes both pictures: repaint both and
compare before committing.

Needs numpy, Pillow (with AVIF) and opencv-python-headless. Usage, from the repo root:
    python scripts/illustrations/fjord/build.py public/images/hero/tegnet [--lights dag,natt,morgen] [--scale 2]
        [--master <dir for lossless PNG masters>] [--no-export]

How a light is painted, back to front, the way a gouache background is built up:
  1. Underpainting. Every plane is blocked in with a few flat tones chosen by light: sky, heaped clouds (a relief of
     domes lit from the sun's side), a far range, two snow massifs cut into facets, mist, four forested headlands, two
     near walls with cliffs, the water with the land mirrored in it, the things people built, the foreground knolls.
     Each plane is mixed toward the haze colour by its distance.
  2. Brushwork. Strokes are laid over the underpainting, each taking the colour under its centre. They follow the form:
     down the fall line on rock, sideways on water, upright dabs in forest. A stroke stays on its own plane, except
     that a nearer plane may drag a little paint over the one behind it, so some edges are ragged and some are crisp.
     The strokes are computed once and reused for all three lights.
  3. Finish: distance softens edges, lights bloom, a coarse paper grain goes over everything.

All coordinates are in a 1600x1000 frame; S pixels per unit. The hero's words cover about x 320-1264, y 306-611 and the
client logos run along y 772-840 (y 752-813 on a 1920 screen), so detail meant to be read sits beside the words, above
them, or in the band y 611-750.
"""
import argparse
import math
import random
import sys
from pathlib import Path

import cv2
import numpy as np
from PIL import Image

W, H, WL = 1600, 1000, 720  # WL: the water line
SUN = (800, 664)  # where the dawn sun stands, in the notch of the far range
MOON = (880, 196)

ap = argparse.ArgumentParser()
ap.add_argument("out")
ap.add_argument("--lights", default="dag,natt,morgen")
ap.add_argument("--scale", type=float, default=2)
ap.add_argument("--master", default=None)
ap.add_argument("--no-export", action="store_true")
ap.add_argument("--no-strokes", action="store_true")
ap.add_argument("--phone", action="store_true", help="paint the upright phone picture: no clouds behind its headline, phone crop only")
ARGS = ap.parse_args()
S = ARGS.scale
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import painter  # noqa: E402

painter.init(W, H, S)  # before the names below are imported: the canvas arrays only exist after init
from painter import (HP, WP, XU, YU, apply_brush, blob_pts, blur, box, chain, cloud_relief, fill, frac, lay_strokes,  # noqa: E402
                     lerp, noise, noise_dir, over, paint_clouds, paint_water, paper_grain, pmask, put, rgb, save, shape, sstep,
                     tall_spruce, tones, warp, ytop)
from painter import ferry as draw_ferry  # noqa: E402


class Scene:
    """What is shared by the three lights: the id of the plane each pixel belongs to (for the brushwork) and shared noise."""

    def __init__(self):
        self.ids = np.ones((HP, WP), np.uint8)  # 1: sky, until a nearer plane claims the pixel
        self.sub = np.zeros((HP, WP), np.uint8)  # within a plane: which tone area (lit rock, shaded snow, cliff ...)
        self.n_big = noise(1, 260, 180, 3)       # slow drift of tone over a plane
        self.n_mid = noise(2, 60, 44, 4)
        self.n_fine = noise(3, 14, 10, 3)
        self.wx, self.wy = noise(4, 46, 46, 3), noise(5, 46, 46, 3)  # the hand's wobble
        self.rib = {s: noise_dir(10 + i, 120, 12, a, 2) for i, (s, a) in enumerate((("L", 114), ("R", 66)))}  # down the fall line
        self.rib_far = {s: noise_dir(14 + i, 56, 5.5, a, 2) for i, (s, a) in enumerate((("L", 114), ("R", 66)))}
        self.strata = noise_dir(18, 240, 9, 6)

    def claim(self, alpha, pid, sub=None):
        on = alpha > .5
        self.ids[on] = pid
        self.sub[on] = 0 if sub is None else sub[on]


# ---------- sky ----------
def paint_sky(cv, sc, m):
    t = np.clip(YU / WL + .035 * sc.n_big + .012 * sc.n_mid, 0, 1)
    stops = m["sky"]
    col = np.empty((HP, WP, 3), np.float32)
    col[:] = rgb(stops[0][1])
    for (o0, c0), (o1, c1) in zip(stops, stops[1:]):
        w = sstep(o0, o1, t)[..., None]
        col = col * (1 - w) + rgb(c1) * w
    cv[:] = col
    if "sun" in m:  # the glow around the low sun, then its disc
        d = np.hypot(XU - SUN[0], (YU - SUN[1]) * 1.25)
        for r, c, a in m["sun"]:
            over(cv, rgb(c), a * np.exp(-(d / r) ** 2).astype(np.float32))
        shape(cv, [(SUN[0] + 22 * math.cos(k / 40 * math.tau), SUN[1] + 22 * math.sin(k / 40 * math.tau)) for k in range(40)], rgb("#FFF6DC"), 1, sc, DETAIL)


def sun_rays(cv, m):
    """Rays fanning up the valley from the low sun."""
    ang = np.arctan2(XU - SUN[0], SUN[1] - YU)
    fan = np.sin(ang * 13 + 1) + .6 * np.sin(ang * 29 + 2) + .4 * np.sin(ang * 47 + 4)
    r = np.hypot(XU - SUN[0], YU - SUN[1])
    a = sstep(.2, 1.5, fan) * np.exp(-r / 420) * sstep(SUN[1] + 30, SUN[1] - 30, YU) * .2
    cv += rgb(m["ray"]) * a[..., None].astype(np.float32)


def aurora(sc, shared):
    """The northern lights as light to add to the sky: three curtains, each with a sharp foot and rays fading upward."""
    ray = shared["aur"]
    tot = np.zeros((HP, WP, 3), np.float32)
    green, violet = rgb("#5CF0A8"), rgb("#9A6CF0")
    for base, amp, ph, hgt, x0, x1, k in [(296, 44, 0, 250, -60, 1150, 1.0), (232, 30, 2.1, 210, 420, 1680, .85), (336, 22, 4.2, 140, 150, 1420, .55)]:
        yc = base + amp * np.sin(XU / 230 + ph) + 12 * np.sin(XU / 61 + ph * 2)
        u = (yc - YU) / hgt
        prof = sstep(-.07, .11, u) * np.exp(-2.7 * np.clip(u, 0, None))
        taper = sstep(x0, x0 + 260, XU) * sstep(x1, x1 - 260, XU)
        inten = prof * taper * k * (.62 + .38 * sstep(-.9, 1.2, ray + .5 * np.sin(XU / 35 + ph)))
        tot += lerp(green, violet, sstep(.2, .85, u)[..., None]) * inten[..., None].astype(np.float32)
    return np.clip(tot * .95 + blur(tot, 26) * .5, 0, 1) * (1 - .5 * WORDS())[..., None]


# clouds: (centre x, base y, width, height, seed, softness 0..1). The same clouds stand in all three lights.
CLOUDS_BACK = [
    (1420, 500, 380, 200, 1, .2),    # heaped behind the right massif's shoulder; the summit stands clear of it
    (300, 392, 330, 170, 2, .28),    # behind the left massif
    (650, 250, 190, 78, 3, .4),      # small ones in the band above the words
    (1010, 214, 170, 66, 4, .45),
    (330, 142, 210, 84, 5, .45),
    (1300, 120, 230, 90, 6, .45),
    (830, 70, 200, 60, 7, .6),
]


# ---------- snow massifs ----------
class Massif:
    """A mountain as a painter blocks it in: an outline, then spurs falling from every summit and gullies from every col.
    The strips between them are the facets, alternately turned left and right; which of the two is lit is the light's choice."""

    def __init__(self, key, ctrl, base, seed, snow, lean=0.0, scale=1.0, rough=.1):
        r = random.Random(seed)
        self.key, self.base, self.scale = key, base, scale
        full = [ctrl[0]]
        for a, b in zip(ctrl, ctrl[1:]):  # a shoulder and a notch on every long flank
            length = math.hypot(b[0] - a[0], b[1] - a[1])
            if length > 150 * scale:
                down = a[2] == "p"
                for t, kind in ((.36, "c" if down else "p"), (.6, "p" if down else "c")):
                    x, y = a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t
                    y += length * (.05 if kind == "c" else -.07) * r.uniform(.6, 1.2)
                    full.append((x, y, kind))
            full.append(b)
        self.sil = chain(full, r, rough, 3)
        xs = [p[0] for p in self.sil]
        self.x0, self.x1, self.ymin = min(xs), max(xs), min(p[1] for p in self.sil)
        self.lines = []
        for x, y, kind in full[1:-1]:
            bx = x + (lean + r.uniform(-.1, .1)) * (base - y)
            self.lines.append((kind, frac((x, y), (bx, base + 6), r, .07, 4)))
        roof = self.ymin - 60
        self.facets = []  # (facing, polygon)
        for i in range(len(self.lines) + 1):
            left = self.lines[i - 1] if i else None
            right = self.lines[i] if i < len(self.lines) else None
            facing = ("R" if left[0] == "p" else "L") if left else ("L" if right[0] == "p" else "R")
            a = left[1] if left else [(self.x0 - 40, roof), (self.x0 - 40, base + 6)]
            b = right[1] if right else [(self.x1 + 40, roof), (self.x1 + 40, base + 6)]
            self.facets.append((facing, a + b[::-1] + [(b[0][0], roof), (a[0][0], roof)]))
        self.chips = []  # teeth of the opposite tone hanging off every spur and gully, so the shadow edge zig-zags
        for kind, ln in self.lines:
            for side in (-1, 1):
                for _ in range(r.randint(2, 4)):
                    i0 = r.randint(1, 11)
                    i1 = min(len(ln) - 1, i0 + r.randint(1, 3))
                    p0, p1 = ln[i0], ln[i1]
                    d = math.hypot(p1[0] - p0[0], p1[1] - p0[1])
                    apex = ((p0[0] + p1[0]) / 2 + side * d * r.uniform(.3, .6), (p0[1] + p1[1]) / 2 + d * r.uniform(.2, .6))
                    shape = frac(p0, apex, r, .08, 2) + frac(apex, p1, r, .08, 2)[1:] + ln[i0 + 1:i1][::-1]
                    tone = ("L" if kind == "p" else "R") if side == 1 else ("R" if kind == "p" else "L")
                    self.chips.append((tone, shape))
        line, x = [], self.x0 - 10  # snow: above a ragged line that follows the outline, deepest under the high summits
        while x <= self.x1 + 10:
            yt = ytop(self.sil, x, base)
            rel = max(0, min(1, (base - yt) / (base - self.ymin)))
            depth = snow * (rel ** 1.5) * r.uniform(.55, 1.1) + (r.uniform(18, 60) * scale * rel if r.random() < .28 else 0)
            line.append((x, yt + depth if rel > .25 else yt - 5))
            x += r.uniform(9, 20) * scale
        self.snowline = line
        self.snowpoly = [(self.x0 - 10, roof), (self.x1 + 10, roof)] + line[::-1]
        self.coul = []  # snow lying down the gullies below the snow line
        for kind, ln in self.lines:
            sy = ytop(line, ln[0][0], base)
            if kind == "c":
                seg = [p for p in ln if p[1] > sy - 14][:r.randint(5, 10)]
                if len(seg) > 2:
                    w, n = r.uniform(3, 7) * scale, len(seg)
                    self.coul.append([(x - w * (1 - k / n), y) for k, (x, y) in enumerate(seg)] + [(x + w * (1 - k / n), y) for k, (x, y) in enumerate(seg)][::-1])

    def build(self, sc):
        k = self.scale
        dx, dy = 2.6 * k * sc.wx + 1.2 * k * sc.n_fine, 2.2 * k * sc.wy
        self.mask = pmask(self.sil + [(self.x1, self.base + 6), (self.x0, self.base + 6)])
        f = np.zeros((HP, WP), np.uint8)
        for facing, pts in self.facets:
            fill(f, pts, 255 if facing == "R" else 0)
        for tone, pts in self.chips:
            fill(f, pts, 255 if tone == "R" else 0)
        self.face = warp(blur(f.astype(np.float32) / 255, .5 * k), dx, dy) * 2 - 1  # +1 faces right, -1 faces left
        rib = sc.rib if k > .7 else sc.rib_far
        self.ribn = np.where(self.face > 0, rib["R"], rib["L"])
        snow = warp(pmask(self.snowpoly, *self.coul, soft=5 * k), dx * 1.5, dy * 1.5)
        # the snow's edge breaks up along the ribs: tongues down the gullies, rock on the spines
        self.snow = sstep(.44, .56, snow + .2 * self.ribn + .06 * sc.n_mid)
        self.rel = np.clip((self.base - YU) / (self.base - self.ymin), 0, 1)

    def paint(self, cv, sc, m, depth, lit, pid):
        sgn = 1 if lit == "L" else -1
        a = .5 - .5 * self.face * sgn  # 1 on the lit facets
        t = .2 + .5 * a + .07 * self.ribn + .05 * sc.n_big + .05 * self.rel - .07 * sstep(.6, 1.4, sc.strata) * a
        r = m["rock"]
        rock = tones(t, [rgb(x) for x in r], [.2, .37, .55, .78], [.03, .03, .02, .015])
        s = m["snow"]
        snow = tones(t + .04, [rgb(x) for x in s], [.3, .52, .76], [.04, .02, .015])
        col = rock * (1 - self.snow[..., None]) + snow * self.snow[..., None]
        hz = rgb(m["haze"])
        foot = sstep(self.base - (self.base - self.ymin) * .55, self.base, YU)
        h = np.clip(depth + (1 - depth) * .8 * foot ** 1.6 * m["hazeop"] * 2, 0, 1)[..., None]
        col = col * (1 - h) + hz * h
        over(cv, col, self.mask)
        sc.claim(self.mask, pid, (self.face > 0) + 2 * (self.snow > .5).astype(np.uint8))


FAR = Massif("fa", [(470, 722, "b"), (590, 626, "p"), (668, 664, "c"), (735, 642, "p"), (800, 678, "c"), (872, 620, "p"),
                    (955, 656, "c"), (1040, 606, "p"), (1160, 722, "b")], WL, 5, 26, lean=0, scale=.5, rough=.08)
ML = Massif("ml", [(90, 722, "b"), (246, 540, "p"), (318, 578, "c"), (440, 404, "p"), (560, 540, "c"), (630, 506, "p"),
                   (744, 722, "b")], WL, 11, 100, lean=.1, scale=.9)
MR = Massif("mr", [(860, 722, "b"), (962, 570, "p"), (1012, 602, "c"), (1182, 248, "p"), (1292, 432, "c"), (1352, 388, "p"),
                   (1452, 512, "c"), (1502, 478, "p"), (1650, 660, "b")], WL, 23, 150, lean=-.06, scale=1.0)


# ---------- forested slopes: headlands and the near walls ----------
def spruce_pts(x, y, h, rng, tiers):
    """A small spruce as a painter dabs it: tiers stepping out and in. Returns (outline, left half, right half)."""
    w = h * .27 * rng.uniform(.85, 1.2)
    left, right = [(x, y - h)], [(x, y - h)]
    for i in range(1, tiers + 1):
        t = i / tiers
        yy, ww = y - h + h * t, w * t ** .8
        left += [(x - ww, yy + h * .02), (x - ww * (.5 if i < tiers else .3), yy)]
        right += [(x + ww, yy + h * .02), (x + ww * (.5 if i < tiers else .3), yy)]
    return left + right[::-1], left + [(x, y)], right + [(x, y)]


class Slope:
    def __init__(self, key, ctrl, edge, seed, tsize, ncliff=0, cliff=(60, 110), rough=.05, avoid=(), leaf=0.0, gorge=()):
        r = random.Random(seed)
        self.key, self.edge, self.seed, self.tsize, self.avoid, self.leaf = key, edge, seed, tsize, list(avoid), leaf
        self.sil = chain(ctrl, r, rough, 3)
        tip = self.sil[-1][0]
        self.shape = self.sil + [(tip, WL + 3), (edge, WL + 3)]
        self.x0, self.x1 = min(edge, tip), max(edge, tip)
        self.ymin = min(p[1] for p in self.sil)
        self.sgn = 1 if edge < tip else -1  # +1: the slope falls to the right
        self.cliffs, zones = [list(g) for g in gorge], []
        for _ in range(ncliff):  # rock bands, the band's top edge running parallel to the outline above it
            for _try in range(40):
                cx = r.uniform(self.x0 + 30, self.x1 - 60)
                yt = ytop(self.sil, cx)
                if yt > WL - 120:
                    continue
                cy = r.uniform(yt + 26, WL - cliff[1] - 20)
                cw, ch = r.uniform(*cliff) * r.uniform(1.5, 2.8), r.uniform(*cliff)
                if any(abs(cx - zx) < (cw + zw) / 2 + 8 and abs(cy - zy) < (ch + zh) / 2 + 18 for zx, zy, zw, zh in zones):
                    continue
                if any(ax0 - cw / 2 < cx < ax1 + cw / 2 and ay0 - ch < cy < ay1 for ax0, ay0, ax1, ay1 in self.avoid):
                    continue
                zones.append((cx, cy, cw, ch))
                break
            else:
                continue
            top = lambda x: max(cy + (ytop(self.sil, x, yt) - yt) * .55, ytop(self.sil, x, 0) + 8)
            n = max(6, int(cw / 12))
            xs = [cx - cw / 2 + cw * i / (n - 1) for i in range(n)]
            tops = [(x, top(x) + r.uniform(-4, 4)) for x in xs]
            bots = [(x, top(x) + ch * r.uniform(.6, 1.1) * math.sin(math.pi * (.1 + .8 * i / (n - 1))) ** .6) for i, x in enumerate(xs)]
            self.cliffs.append(tops + bots[::-1])

    def build(self, sc):
        self.mask = pmask(self.shape)
        self.cliff = warp(pmask(*self.cliffs, soft=.7), 2.4 * sc.wx, 2.4 * sc.wy) if self.cliffs else np.zeros((HP, WP), np.float32)
        self.fold = noise_dir(300 + self.seed, 260, 40, 90 - 24 * self.sgn, 2)  # ravines and ribs down the fall line
        self.col = noise_dir(400 + self.seed, 80, 5.5, 90 - 5 * self.sgn, 3)    # rock columns
        self.ledge = noise_dir(500 + self.seed, 90, 7, 4 * self.sgn, 2)
        r = random.Random(self.seed * 7 + 1)
        lo, hi = self.tsize
        mean = (lo + hi) / 2
        inside, cliff = self.mask > .5, self.cliff > .5
        clear = sc.n_mid + .5 * sc.n_big
        trees = []
        y = self.ymin
        while y < WL + 2:
            rel = .8 + .45 * (y - self.ymin) / (WL - self.ymin)
            x = self.x0 + r.uniform(0, mean * .4)
            while x < self.x1:
                xx, yy = x + r.uniform(-.2, .2) * mean, y + r.uniform(-.25, .25) * mean
                px, py = int(xx * S), int(yy * S)
                x += mean * r.uniform(.3, .5) * rel
                if not (0 <= px < WP and 0 <= py < HP and inside[py, px]):
                    continue
                if any(ax0 < xx < ax1 and ay0 < yy < ay1 for ax0, ay0, ax1, ay1 in self.avoid):
                    continue
                if (cliff[py, px] and r.random() > .05) or clear[py, px] > 1.5:
                    continue
                trees.append((xx, yy, r.uniform(lo, hi) * rel))
            y += mean * .34 * rel
        for (xa, ya), (xb, yb) in zip(self.sil, self.sil[1:]):  # trees standing on the skyline
            length, d = math.hypot(xb - xa, yb - ya), 0
            while d < length:
                k = d / length
                xx, yy = xa + (xb - xa) * k, ya + (yb - ya) * k + lo * .4
                if not any(ax0 < xx < ax1 and ay0 < yy < ay1 for ax0, ay0, ax1, ay1 in self.avoid):
                    trees.append((xx, yy, r.uniform(lo, hi) * .95))
                d += r.uniform(.3, .55) * mean
        trees.sort(key=lambda t: t[1])
        a = np.zeros((HP, WP, 4), np.uint8)   # lit from the left, lit from the right, covered by a tree, the tree's own tone
        leaf = np.zeros((HP, WP), np.uint8)
        tiers = 2 if hi < 9 else 3 if hi < 15 else 4
        for x, y, h in trees:
            j = r.randrange(30, 226)
            drift = math.sin(x * .021 + self.seed) + math.sin(x * .053 + y * .031 + self.seed * 2)
            if self.leaf and drift > 1.25 - self.leaf and y > self.ymin + 30 and r.random() < .75:  # a drift of birches
                rr = h * r.uniform(.3, .42)
                body = blob_pts(x, y - rr, rr, r)
                fill(a, body, (0, 0, 255, j))
                fill(a, blob_pts(x - rr * .28, y - rr * 1.25, rr * .62, r, 7), (255, 0, 255, j))
                fill(a, blob_pts(x + rr * .28, y - rr * 1.25, rr * .62, r, 7), (0, 255, 255, j))
                fill(leaf, body, 255)
                continue
            body, left, right = spruce_pts(x, y, h, r, tiers)
            fill(a, body, (0, 0, 255, j))
            fill(a, left, (255, 0, 255, j))
            fill(a, right, (0, 255, 255, j))
            if self.leaf:
                fill(leaf, body, 0)
        self.a, self.leafm = a, leaf

    def paint(self, cv, sc, m, depth, lit, key, pid):
        k_tree, k_cliff = key
        a = self.a
        lite = a[..., 0 if lit == "L" else 1].astype(np.float32) / 255
        cover = a[..., 2].astype(np.float32) / 255
        jit = a[..., 3].astype(np.float32) / 127.5 - 1
        f = self.fold
        open_ = sstep(-.9, .3, f)  # 0 down in the ravines: shadow masses stay simple, detail goes in the light
        cs = m.get("cloudshadow", 0) * sstep(.3, 1.2, sc.n_big)
        t = lerp(k_tree - .2 + .05 * f, k_tree - .15 + .07 * jit + .3 * lite * open_ + .07 * f, cover) - .13 * cs
        col = tones(t, [rgb(x) for x in m["forest"]], [.2, .36, .52, .7], .022)
        if self.leaf:
            lc = tones(t + .08, [rgb(x) for x in m["leaf"]], [.3, .5, .68], .025)
            w = (self.leafm.astype(np.float32) / 255)[..., None]
            col = col * (1 - w) + lc * w
        if self.cliffs:
            tc = k_cliff + .2 * self.col - .16 * sstep(.5, 1.3, self.ledge) + .05 * sc.n_mid - .1 * cs
            cc = tones(tc, [rgb(x) for x in m["cliff"]], [.24, .44, .66], [.03, .02, .02])
            w = (self.cliff * (1 - cover))[..., None]
            col = col * (1 - w) + cc * w
        foot = sstep(WL - 60, WL + 2, YU)
        h = np.clip(depth + (1 - depth) * .5 * foot ** 2 * m["hazeop"] * 2, 0, 1)[..., None]
        col = col * (1 - h) + rgb(m["haze"]) * h
        alpha = np.maximum(self.mask, cover)
        over(cv, col, alpha)
        sc.claim(alpha, pid, ((self.cliff * (1 - cover)) > .5).astype(np.uint8))


FARM = (1388, 452, 1540, 512)  # the meadow ledge on the right wall, kept free of forest
VILLAGE = (1112, 660, 1356, 724)
FALLS = [((196, 318), (212, 468)), ((244, 484), (270, 640)), ((296, 656), (322, 716))]  # the waterfall's three leaps


def gorge():
    """The wet rock the waterfall runs down."""
    out = []
    for (xa, ya), (xb, yb) in FALLS:
        out.append([(xa - 26, ya - 8), (xa + 22, ya - 12), (xb + 34, yb - 10), (xb + 26, yb + 8), (xb - 30, yb + 6), (xa - 34, ya + 40)])
    return out


HR1 = Slope("h1", [(1600, 566), (1480, 580), (1350, 612), (1200, 658), (1060, 698), (962, 720)], 1600, 31, (4, 7), 2, (18, 30))
HL1 = Slope("h2", [(0, 524), (150, 542), (300, 588), (450, 642), (580, 692), (664, 720)], 0, 32, (5, 8), 2, (20, 34))
HR2 = Slope("h3", [(1600, 474), (1500, 502), (1400, 562), (1300, 630), (1200, 692), (1122, 720)], 1600, 33, (6, 10), 3, (26, 44),
            avoid=[VILLAGE], leaf=.16)
HL2 = Slope("h4", [(0, 404), (120, 432), (240, 502), (360, 592), (460, 672), (524, 720)], 0, 34, (7, 12), 3, (30, 50), leaf=.16)
WLEFT = Slope("wl", [(0, 40), (60, 72), (120, 150), (170, 192), (214, 300), (252, 362), (292, 480), (332, 562), (372, 662), (404, 720)],
              0, 35, (11, 19), 6, (50, 95), rough=.07, leaf=.2, gorge=gorge(),
              avoid=[(xa - 9, ya - 4, xb + 11, yb + 4) for (xa, ya), (xb, yb) in FALLS])
WRIGHT = Slope("wr", [(1600, 92), (1540, 122), (1480, 200), (1440, 252), (1400, 340), (1370, 402), (1330, 500), (1300, 582),
                      (1260, 672), (1228, 720)], 1600, 36, (11, 19), 6, (50, 95), rough=.07, avoid=[FARM], leaf=.2,
                gorge=[[(1362, 490), (1556, 488), (1566, 528), (1536, 566), (1470, 556), (1408, 574), (1356, 540)]])  # the drop under the farm
SLOPES = [HR1, HL1, HR2, HL2, WRIGHT, WLEFT]

# mist: low, wide, soft clouds lying between the planes and round the right massif (which also calms the area behind the words)
MIST_BACK = [(800, 712, 900, 36, .85), (420, 698, 560, 44, .7)]  # (centre x, centre y, width, height, opacity)
MIST_MID = [(1190, 570, 560, 84, .62), (470, 624, 460, 60, .5), (1180, 702, 640, 44, .75)]


def paint_mist(cv, sc, m, bands, wisp):
    a = np.zeros((HP, WP), np.float32)
    for cx, cy, w, h, op in bands:
        a = np.maximum(a, op * np.exp(-1.4 * (((XU - cx) / (w / 2)) ** 2 + ((YU - cy) / (h / 2)) ** 2)).astype(np.float32))
    a = a * (.5 + .5 * sstep(-1.0, .9, wisp + .4 * sc.n_mid))
    over(cv, tones(.5 + .2 * wisp, [rgb(x) for x in m["mist"]], [.4, .62], .1), a)
    sc.claim(a, 6)


DETAIL = 200  # the id of everything people built: the brush leaves it alone


class Details:
    """Farm, village, boathouse and ferry. Windows that glow after dark are collected in self.glow."""

    def __init__(self, cv, sc, m):
        self.cv, self.sc, self.m, self.glow = cv, sc, m, []
        self.hz = rgb(m["haze"])

    def put(self, pts, col, op=1.0, haze=0.0):
        shape(self.cv, pts, lerp(rgb(col) if isinstance(col, str) else col, self.hz, haze), op, self.sc, DETAIL)

    def house(self, x, y, w, h, wall, haze=0.0, windows=True, door=False):
        """Gable end on: wall, its shaded half, a roof with a lit plane, windows."""
        m = self.m
        wall = rgb(wall)
        self.put(box(x, y - h, w, h), wall, haze=haze)
        dark = "L" if m["built_lit"] == "R" else "R"
        self.put(box(x + (w * .55 if dark == "R" else 0), y - h, w * .45, h), wall * m["built_shade"], haze=haze)
        self.put([(x - 2, y - h), (x + w / 2, y - h - w * .44), (x + w + 2, y - h), (x + w + 2, y - h + 1.6), (x - 2, y - h + 1.6)], m["roof"], haze=haze)
        half = [(x - 2, y - h), (x + w / 2, y - h - w * .44), (x + w / 2, y - h)] if dark == "R" else [(x + w + 2, y - h), (x + w / 2, y - h - w * .44), (x + w / 2, y - h)]
        self.put(half, m["roof_lit"], haze=haze)
        if windows:
            for k in range(max(1, int(w / 9))):
                wx, wy = x + 3 + k * 8, y - h * .68
                self.put(box(wx, wy, 3, 3.6), m["window"], haze=haze * .5)
                if m.get("glow"):
                    self.glow.append((wx + 1.5, wy + 1.8, 1.0))
        if door:
            self.put(box(x + w * .36, y - h * .62, w * .28, h * .62), m["roof"], haze=haze)

    def village(self):
        """Houses along the shore under the right headland."""
        m, r = self.m, random.Random(81)
        self.put([(1100, WL + 2), (1124, 712), (1150, 706), (1240, 700), (1322, 697), (1350, 704), (1366, WL + 2)], m["meadow"], haze=.18)
        self.put([(1128, 711), (1180, 705), (1250, 702), (1318, 699), (1330, 702), (1250, 706), (1180, 709)], m["meadow_lit"], haze=.18)
        hs = m["houses"]
        for k, x in enumerate([1118, 1142, 1212, 1238, 1264, 1292, 1318]):
            w, h = r.uniform(15, 21), r.uniform(10, 13)
            self.house(x, 712 - (x - 1120) * .04 - r.uniform(0, 3), w, h, hs[k % len(hs)], haze=.12)
        self.house(1166, 710, 30, 16, m["hall"], haze=.1)  # the largest house, white, where the rows meet
        self.house(1198, 709, 14, 9, hs[1], haze=.12, windows=False, door=True)

    def farm(self):
        """The cliff farm: a mown ledge high on the right wall, farmhouse, red barn and a storehouse."""
        m = self.m
        x0, _, x1, _ = FARM
        y = 486
        self.put([(x0 - 10, y + 7), (x0 + 6, y - 1), (x0 + 34, y - 5), (x1 - 40, y - 6), (x1 - 6, y - 2), (x1 + 10, y + 6)], m["meadow"])
        self.put([(x0 + 2, y + 2), (x0 + 30, y - 4), (x1 - 44, y - 5), (x1 - 12, y - 2), (x1 - 40, y), (x0 + 30, y + 1)], m["meadow_lit"])
        self.house(x0 + 24, y - 2, 36, 16, m["houses"][0])
        self.house(x0 + 72, y - 2, 46, 20, m["barn"], windows=False, door=True)
        self.house(x0 + 126, y - 2, 18, 12, m["houses"][2])
        for fx in range(int(x0 + 6), int(x1 - 4), 9):  # the fence along the drop
            self.put(box(fx, y + 1, 1.3, 5.5), m["roof"])
        self.put(box(x0 + 6, y + 3.4, x1 - x0 - 12, 1.1), m["roof"])

    def naust(self):
        """The boathouse on the left shore with its slip."""
        m = self.m
        x, y = 458, WL + 1
        self.put(box(x - 10, y - 3, 58, 4.5), m["cliff"][1], haze=.1)
        self.house(x, y - 2, 32, 16, m["barn"], haze=.06, windows=False, door=True)
        self.put([(x + 34, y - 2), (x + 58, y + 3.5), (x + 58, y + 5.5), (x + 34, y)], m["roof"], haze=.1)
        if m.get("glow"):
            self.put(box(x + 4, y - 12, 3, 3.4), m["window"])
            self.glow.append((x + 5.5, y - 10.3, 1.2))

    def ferry(self):
        """The fjord ferry heading in toward the village. Kept above y 740: the logo strip starts at y 752 on wide screens."""
        draw_ferry(self.put, self.glow, self.m, 884, WL + 15, .86)

    def lamps(self):
        """After dark: lamps along the shore road under the right wall and a few cabins up on the walls."""
        if not self.m.get("lamps"):
            return
        r = random.Random(91)
        dots = [(x, WL - 4 + r.uniform(-1, 1)) for x in range(1250, 1600, 22)] + [(x, WL - 3 + r.uniform(-1, 1)) for x in range(40, 390, 34)]
        for lo, hi, wall in ((20, 300, WLEFT), (1330, 1590, WRIGHT)):
            for _ in range(7):
                x = r.uniform(lo, hi)
                dots.append((x, r.uniform(ytop(wall.sil, x, 400) + 40, WL - 30)))
        for x, y in dots:
            self.put(box(x - 1.1, y - 1.1, 2.2, 2.2), self.m["window"])
            self.glow.append((x, y, 1.0))


def paint_falls(cv, sc, m, streak):
    """The waterfall: ribbons widening as they drop, cut into white and blue by the streaks of falling water, mist at each landing."""
    cols = [rgb(x) for x in m["falls"]]
    ribbons = []
    for (xa, ya), (xb, yb) in FALLS:
        left, right = [], []
        for i in range(13):
            t = i / 12
            x, y, w = xa + (xb - xa) * t * t, ya + (yb - ya) * t, 3.2 + 6.5 * t
            left.append((x - w, y))
            right.append((x + w * 1.15, y))
        ribbons.append(left + right[::-1])
    a = warp(pmask(*ribbons, soft=.8), 1.6 * sc.n_fine, 0)
    a = a * sstep(-1.5, -.2, streak + 2.2 * (a - .5))  # the edges fray into single threads
    over(cv, tones(.55 + .3 * streak, cols, [.32, .68], .05), a)
    sc.claim(a, DETAIL - 1)
    mist = np.zeros((HP, WP), np.float32)
    for (_xa, _ya), (xb, yb) in FALLS:
        mist += np.exp(-(((XU - xb - 4) / 30) ** 2 + ((YU - yb - 2) / 11) ** 2)).astype(np.float32)
    over(cv, cols[2], np.clip(mist * (.75 + .2 * sc.n_mid), 0, .85))


def paint_wake(cv, sc, m):
    """The ferry's wake: two spreading lines and the churned water between them."""
    x, y = 884, WL + 15
    r = random.Random(4)
    for _ in range(34):
        wx, wy, ww = x - r.uniform(2, 150), y + r.uniform(1.5, 7.5), r.uniform(7, 24)
        shape(cv, [(wx, wy), (wx + ww * .5, wy - .8), (wx + ww, wy), (wx + ww * .5, wy + .9)], rgb(m["shine"]), r.uniform(.35, .8))
    for dy0, dy1 in ((5, 13), (3, -2)):
        pts = [(x + 2 - 200 * t, y + dy0 + (dy1 - dy0) * t ** .8) for t in np.linspace(0, 1, 12)]
        shape(cv, pts + [(px, py + 1.3) for px, py in pts[::-1]], rgb(m["shine"]), .6)


# ---------- foreground knolls with the framing spruces ----------
class Knoll:
    def __init__(self, key, top, corner, spruces, seed):
        self.key, self.seed, self.spruces, self.corner = key, seed, spruces, corner
        self.sil = chain(top, random.Random(seed), .04, 3)

    def paint(self, cv, sc, m, lit):
        r = random.Random(self.seed)
        ink = [rgb(c) for c in m["ink"]]
        for x, h in sorted(self.spruces, key=lambda t: t[1]):
            tall_spruce(cv, sc, m, x, ytop(self.sil, x, 850) + 8, h, r, lit)
        shape(cv, self.sil + [self.corner], ink[0], 1, sc, 14)
        for (xa, ya), (xb, yb) in zip(self.sil, self.sil[1:]):  # grass along the crest, some blades catching light
            for _ in range(5):
                k = r.random()
                x, y = xa + (xb - xa) * k, ya + (yb - ya) * k + 1.5
                hh, lean = r.uniform(5, 15), r.uniform(-5, 5)
                shape(cv, [(x - 1.3, y), (x + lean, y - hh), (x + 1.3, y)], ink[0] if r.random() < .5 else ink[2 if r.random() < .7 else 3], 1, sc, 14)
        xs = [p[0] for p in self.sil]
        for _ in range(26):  # lit tussocks and stones on the dark ground
            x = r.uniform(min(xs) + 10, max(xs) - 10)
            y = ytop(self.sil, x, 900) + r.uniform(6, 70)
            if r.random() < .3:
                w, hh = r.uniform(12, 30), r.uniform(7, 14)
                shape(cv, [(x - w, y + hh * .4), (x - w * .7, y - hh * .6), (x - w * .1, y - hh), (x + w * .6, y - hh * .7), (x + w, y + hh * .4)], rgb(m["stone"][0]))
                shape(cv, [(x - w * .7, y - hh * .6), (x - w * .1, y - hh), (x + w * .6, y - hh * .7), (x + w * .1, y - hh * .3)], rgb(m["stone"][1]))
            else:
                for _ in range(r.randint(3, 6)):
                    bx, hh = x + r.uniform(-8, 8), r.uniform(4, 10)
                    shape(cv, [(bx - 1, y), (bx + r.uniform(-3, 3), y - hh), (bx + 1, y)], ink[2 if r.random() < .6 else 1])
        for _ in range(m.get("flowers", 0)):
            x = r.uniform(min(xs) + 6, max(xs) - 16)
            y = ytop(self.sil, x, 900) + r.uniform(8, 80)
            if y < H:
                shape(cv, blob_pts(x, y, r.uniform(1.1, 1.9), r, 6), rgb(r.choice(m["flower"])))


KLEFT = Knoll("kl", [(-10, 800), (60, 790), (130, 800), (200, 826), (270, 870), (330, 930), (366, 1004)], (-10, 1004),
              [(30, 380), (100, 280), (164, 180), (220, 110)], 41)
KRIGHT = Knoll("kr", [(1610, 806), (1545, 800), (1480, 822), (1410, 876), (1362, 1004)], (1610, 1004),
               [(1570, 340), (1506, 230), (1448, 140)], 42)


# ---------- brushwork ----------
# per plane: (strokes per 1000 square units, length, width, angle, how far the stroke's colour replaces the underpainting,
# tone jitter, how far it may drag over the plane behind). Angle: degrees clockwise from level, or a name.
BRUSH = {
    1: (1.6, (70, 150), (9, 20), -7, .75, .016, 0),      # sky: long sweeps
    2: (9, (12, 30), (5, 11), "cloud", .8, .02, 0),      # clouds: along the heaps
    3: (22, (9, 20), (2.4, 4.4), "face", .85, .03, 1.5), # far range
    4: (5.5, (26, 62), (6, 12), "face", .9, .03, 2),     # massifs: down the fall line
    5: (5.5, (28, 70), (6.5, 13), "face", .9, .03, 2),
    6: (2.5, (50, 110), (7, 14), 0, .8, .015, 4),        # mist
    7: (60, (4, 8), (2.2, 3.6), 90, .55, .04, 1),        # headlands: upright dabs
    8: (60, (4, 8), (2.2, 3.6), 90, .55, .04, 1),
    9: (44, (5, 10), (2.6, 4.2), 90, .55, .04, 1.2),
    10: (44, (5, 10), (2.6, 4.2), 90, .55, .04, 1.2),
    11: (26, (7, 15), (3.4, 6), 90, .6, .05, 2),         # near walls
    12: (26, (7, 15), (3.4, 6), 90, .6, .05, 2),
    13: (7, (40, 150), (2.2, 5.5), 0, .85, .03, 0),      # water: level
    14: (14, (8, 20), (3, 6), 80, .45, .05, 1.5),        # foreground
}


def brushwork(sc, shared):
    """Lay the strokes once, for all three lights (see painter.lay_strokes)."""
    hem = blur(shared["clouds_back"][0], 3)
    cgx, cgy = cv2.Sobel(hem, cv2.CV_32F, 1, 0, ksize=5), cv2.Sobel(hem, cv2.CV_32F, 0, 1, ksize=5)
    face = np.zeros((HP, WP), np.float32)
    for g in (FAR, ML, MR):
        face = np.where(g.mask > .5, g.face, face)

    def angle_of(name, cx, cy, rng):
        if name == "face":  # down the fall line of the facet
            return (66 if face[cy, cx] > 0 else 114) + rng.normal(0, 5)
        return math.degrees(math.atan2(cgy[cy, cx], cgx[cy, cx])) + 90 + rng.normal(0, 14)  # "cloud": along the heaps

    loose = sc.n_mid + .6 * sc.n_fine > .55  # where the hand was loose a stroke runs over into the next tone area
    return lay_strokes(sc.ids, sc.sub, loose, sc.n_mid > .15, BRUSH, angle_of)


def CALM():
    """The area behind the hero's words, feathered: kept quieter than the rest."""
    return sstep(250, 330, YU) * sstep(660, 600, YU) * sstep(300, 400, XU) * sstep(1300, 1220, XU)


def WORDS():
    """Where the hero's words stand; the phone picture is upright, so its words sit higher and span the width."""
    if ARGS.phone:
        return sstep(150, 230, YU) * sstep(470, 390, YU)
    return CALM()


SOFT = {1: .5, 2: .35, 3: .6, 4: .25, 5: .2, 6: .7, 7: .22, 8: .22, 9: .12, 10: .12}  # distance softens edges


def finish(cv, sc, m, glow, shared):
    lut = np.zeros(256, np.float32)
    for k, v in SOFT.items():
        lut[k] = v
    soft = blur(lut[sc.ids], 2) * sstep(-1.2, .8, sc.n_mid)
    cv = lerp(cv, blur(cv, 1.1), soft[..., None])
    cv = lerp(cv, blur(cv, 4), (CALM() * .4 * (sc.ids <= 6))[..., None])
    if m.get("aurora"):  # the night sky's own light goes on after the brush, so the rays stay upright
        sky = blur((sc.ids == 1).astype(np.float32) + .3 * (sc.ids == 2), 1.2)
        cv = 1 - (1 - cv) * (1 - aurora(sc, shared) * sky[..., None])
        r = random.Random(202)
        for _ in range(m["stars"]):
            x, y, rad = r.uniform(0, W), r.uniform(4, 640), r.choice([.5, .6, .7, .9, 1.1, 1.5])
            px, py = int(x * S), int(y * S)
            if sc.ids[py, px] == 1:
                shape(cv, blob_pts(x, y, rad, r, 8), rgb("#FFFFFF"), r.uniform(.3, .95))
        mx, my = MOON
        moon = [(mx + 20 * math.cos(a), my + 20 * math.sin(a)) for a in np.linspace(.9, 4.6, 30)] + [(mx + 7 + 17 * math.cos(a), my - 5 + 17 * math.sin(a)) for a in np.linspace(4.25, 1.25, 30)]
        cv = cv + rgb("#BFD6F0") * (.16 * np.exp(-(((XU - mx) / 60) ** 2 + ((YU - my) / 60) ** 2)) * (sc.ids <= 2))[..., None].astype(np.float32)
        shape(cv, moon, rgb("#FBEFD7"), .95)
    if glow:  # lit windows and lamps bloom
        g = np.zeros((HP, WP), np.float32)
        for x, y, r in glow:
            cv2.circle(g, (int(x * S), int(y * S)), max(1, int(r * S * 1.6)), 1.0, -1, cv2.LINE_AA)
        g = np.clip(blur(g, 2.2) * 2.2 + blur(g, 7) * 2.5, 0, 1)
        cv = cv + rgb(m["window"]) * g[..., None] * .7
    return paper_grain(cv, sc)


# ---------- the three lights ----------
LIGHTS = {
    "dag": dict(
        label="En norsk fjord en klar dag",
        sky=[(0, "#1658B4"), (.3, "#2C7AD2"), (.62, "#5FA8E4"), (.86, "#A5D2F0"), (1, "#D6ECF4")],
        cloud=dict(light=(-.52, -.66, .54), top=.34, rim=.06, cols=["#7F9BC8", "#A9BFDF", "#DCE4EE", "#FBF6E6", "#FFFDF4"], ths=[.3, .46, .6, .8]),
        mist=["#BCD2EA", "#D8E7F4", "#F2F7FB"],
        haze="#CDE4F4", hazeop=.45,
        rock=["#333F70", "#4E6098", "#8388A6", "#CDB48C", "#EEDDB8"],
        snow=["#7E9FDA", "#A9C4F0", "#EEF4FF", "#FFFFFF"],
        forest=["#0F3329", "#1A4D3B", "#2A6C45", "#56994A", "#9AC758"],
        leaf=["#356E38", "#5C9A44", "#8DBE52", "#BBD86A"],
        cliff=["#39415A", "#66708C", "#B5AA9A", "#E0D5BE"],
        cloudshadow=1,
        meadow="#7FB850", meadow_lit="#B6DA62",
        falls=["#9DBBE6", "#E4EEFA", "#FFFFFF"],
        water=[(0, "#BFE2EE"), (.08, "#6DB4CE"), (.4, "#2A7A9E"), (1, "#0C3D5C")], refl=.8, refl_tint="#E6F2F4",
        lane="#A9D6E6", lane_op=.5, shine="#F2FAFC", glint_op=.5,
        houses=["#FAF6EC", "#C4452C", "#E9BA48"], hall="#FFFFFF", barn="#C4452C", roof="#33363E", roof_lit="#565C6A", window="#2E3B50",
        built_lit="L", built_shade=.78, ferry="#FFFFFF", ferry_dark="#1E3A5C",
        ink=["#0A2B22", "#103B2C", "#2B7244", "#6DAE52"], ink_op=.95, stone=["#2C3A48", "#6E7C8C"], flowers=40, flower=["#F6E27A", "#F4F1E4", "#E98C6A"],
        lit=dict(far="L", ml="L", mr="L", h1="L", h2="L", h3="L", h4="L", wr="L", wl="L", kl="L", kr="L"),
        key=dict(h1=(.5, .5), h2=(.4, .34), h3=(.54, .56), h4=(.4, .34), wr=(.56, .6), wl=(.38, .32))),
    "natt": dict(
        label="En norsk fjord under nordlyset",
        sky=[(0, "#050A1E"), (.4, "#0B1A44"), (.75, "#143060"), (1, "#22507C")],
        aurora=True, stars=340, lamps=True,
        cloud=dict(light=(.35, -.72, .6), top=.3, rim=.06, cols=["#0C1634", "#15254A", "#213A62", "#35626E", "#5E9C8E"], ths=[.38, .58, .76, .9]),
        mist=["#182A54", "#264272", "#3A628E"],
        haze="#24447A", hazeop=.4,
        rock=["#0C1434", "#152048", "#22346A", "#34508C", "#4C74A8"],
        snow=["#3A5292", "#6480BE", "#A4CCDA", "#D6F4E8"],
        forest=["#050B1E", "#08122A", "#0D1C38", "#16304A", "#2A5A62"],
        leaf=["#0A1830", "#10243E", "#1A3A4E", "#2A5660"],
        cliff=["#0A1230", "#162248", "#283A6A", "#3E5A8C"],
        meadow="#143040", meadow_lit="#1E4650",
        falls=["#5A72B0", "#9FB8E4", "#D6E6FA"],
        water=[(0, "#2C5A82"), (.1, "#16305A"), (.45, "#0C1C40"), (1, "#040A1E")], refl=.75, refl_tint="#C8E0F0",
        lane="#2E7E82", lane_op=.5, shine="#BFE6E0", glint_op=.3,
        houses=["#34406A", "#4E2836", "#42465E"], hall="#8094C0", barn="#4E2836", roof="#0C1030", roof_lit="#1A2448", window="#FFCB86", glow=True,
        built_lit="R", built_shade=.8, ferry="#A8B8DC", ferry_dark="#0A1030",
        ink=["#02051A", "#050C22", "#10303E", "#1E5A5A"], ink_op=.7, stone=["#0C1430", "#2A3C62"],
        lit=dict(far="R", ml="R", mr="R", h1="R", h2="R", h3="R", h4="R", wr="R", wl="R", kl="R", kr="R"),
        key=dict(h1=(.3, .3), h2=(.28, .28), h3=(.3, .32), h4=(.28, .3), wr=(.26, .3), wl=(.32, .38))),
    "morgen": dict(
        label="En norsk fjord i morgenlys",
        sky=[(0, "#2B2A6C"), (.3, "#5B3F92"), (.55, "#B4569C"), (.74, "#F27C7A"), (.9, "#FFAA6A"), (1, "#FFD894")],
        sun=[(280, "#FFB878", .5), (120, "#FFE2A8", .65), (44, "#FFF4D0", .9)], ray="#FFD9A0",
        cloud=dict(light="sun", top=-.28, rim=.1, cols=["#56408E", "#8C4E9C", "#D8688E", "#FF9A6E", "#FFD28A"], ths=[.3, .46, .62, .8]),
        mist=["#C88AA8", "#F0A48E", "#FFC89A"],
        haze="#F4A088", hazeop=.5,
        rock=["#3A3078", "#5A448E", "#9A5C8C", "#E88858", "#FFB878"],
        snow=["#766CBE", "#A490D6", "#FFC8A8", "#FFEAC8"],
        forest=["#16143C", "#221E52", "#34286A", "#6A3A6E", "#C8605A"],
        leaf=["#3A2460", "#7A3A5E", "#D8683C", "#FFA24A"],
        cliff=["#2A2460", "#4A3A7E", "#A8607A", "#F09868"],
        meadow="#B08A50", meadow_lit="#E8B45E",
        falls=["#B88AC8", "#FFD8C8", "#FFF2E0"],
        water=[(0, "#FFCE90"), (.1, "#F4927C"), (.42, "#8A5098"), (1, "#241E54")], refl=.78, refl_tint="#FFE8E0",
        lane="#F6A890", lane_op=.4, shine="#FFE6BC", glint_op=.5, glitter="#FFF2CC",
        houses=["#F4E4CE", "#B84430", "#E4AC5C"], hall="#FFF0DC", barn="#B84430", roof="#2A2044", roof_lit="#6A4468", window="#FFD880", glow=True,
        built_lit="L", built_shade=.7, ferry="#FFEEDC", ferry_dark="#2A2044",
        ink=["#120F30", "#1C1640", "#5A2E5C", "#C05A4A"], ink_op=.8, stone=["#2A2450", "#8A5A7A"], flowers=30, flower=["#FFB070", "#FF8A8A", "#FFE0A0"],
        lit=dict(far="R", ml="R", mr="L", h1="L", h2="R", h3="L", h4="R", wr="L", wl="R", kl="R", kr="L"),
        key=dict(h1=(.36, .4), h2=(.36, .4), h3=(.32, .38), h4=(.32, .38), wr=(.3, .4), wl=(.3, .4))),
    # Om oss only (not in the hero's default set): the same fjord on a December afternoon in the blue hour, with snow on
    # the slopes, the roofs and the spruce tops, the falls frozen pale and the windows already lit. Paint it with
    # --lights vinter into its own folder (public/images/sider/om-oss), never over the hero's files.
    "vinter": dict(
        label="En norsk fjord en desemberettermiddag, i blåtimen",
        sky=[(0, "#1B2B5E"), (.34, "#34508E"), (.6, "#6F86BC"), (.8, "#B9A6C8"), (.93, "#EDBFAE"), (1, "#F8D6BC")],
        cloud=dict(light=(.4, -.62, .6), top=.3, rim=.08, cols=["#2E3D72", "#4A5C94", "#7F8FC0", "#C8AEC8", "#F2D0C2"], ths=[.3, .46, .62, .8]),
        mist=["#8C9CCB", "#B4BCDC", "#E0D4E2"],
        haze="#A6B2D8", hazeop=.45,
        rock=["#36427A", "#56659E", "#94A0CC", "#D6DBF0", "#F4F3FA"],
        snow=["#8A98CC", "#B6C2E6", "#EEF0FA", "#FFFFFF"],
        forest=["#121E3C", "#1D2B50", "#33456E", "#7383AA", "#C8D2EA"],
        leaf=["#26314F", "#47557C", "#97A3C6", "#DCE2F2"],
        cliff=["#283252", "#4C5880", "#97A0C2", "#D8DDEE"],
        cloudshadow=1,
        meadow="#C9D1EA", meadow_lit="#F2F2FA",
        falls=["#9EB0DA", "#D2DCF2", "#F4F6FD"],
        water=[(0, "#E2C8C4"), (.1, "#8E9CC8"), (.45, "#3A4C80"), (1, "#101B3C")], refl=.78, refl_tint="#E6E2F0",
        lane="#B4BFE0", lane_op=.42, shine="#F8E2D8", glint_op=.32,
        houses=["#E8E2EA", "#9E3A3A", "#D69E4C"], hall="#EEEAF2", barn="#9E3A3A", roof="#DDE3F2", roof_lit="#FFFFFF", window="#FFC877", glow=True,
        built_lit="R", built_shade=.78, ferry="#F2F0F6", ferry_dark="#1E2A4E", lamps=True,
        ink=["#111A34", "#1B2746", "#55648C", "#C6CFE8"], ink_op=.9, stone=["#283456", "#8A96BA"],
        lit=dict(far="R", ml="R", mr="R", h1="R", h2="R", h3="R", h4="R", wr="R", wl="R", kl="R", kr="R"),
        key=dict(h1=(.42, .44), h2=(.36, .34), h3=(.44, .48), h4=(.36, .34), wr=(.44, .5), wl=(.34, .32))),
}
if ARGS.phone:  # the two small clouds that would sit behind the phone's headline go; the moon moves above it
    CLOUDS_BACK = [c for c in CLOUDS_BACK if c[4] not in (3, 4)]
    MOON = (1090, 96)


def paint(name, m, sc, shared):
    cv = np.zeros((HP, WP, 3), np.float32)
    lit, key = m["lit"], m["key"]
    paint_sky(cv, sc, m)
    paint_clouds(cv, sc, m, shared["clouds_back"], CLOUDS_BACK, 2, sun=SUN)
    FAR.paint(cv, sc, m, .62, lit["far"], 3)
    paint_mist(cv, sc, m, MIST_BACK, shared["wisp"])
    ML.paint(cv, sc, m, .3, lit["ml"], 4)
    MR.paint(cv, sc, m, .16, lit["mr"], 5)
    if "ray" in m:
        sun_rays(cv, m)
    paint_mist(cv, sc, m, MIST_MID, shared["wisp"])
    cv[:] = lerp(cv, blur(cv, 6), (CALM() * .5)[..., None])
    det = Details(cv, sc, m)
    for g, pid, depth in ((HR1, 7, .5), (HL1, 8, .44), (HR2, 9, .3), (HL2, 10, .24)):
        g.paint(cv, sc, m, depth, lit[g.key], key[g.key], pid)
        if g is HR2:
            det.village()
        if g is HL2:
            det.naust()
    WRIGHT.paint(cv, sc, m, .08, lit["wr"], key["wr"], 11)
    det.farm()
    WLEFT.paint(cv, sc, m, .08, lit["wl"], key["wl"], 12)
    paint_falls(cv, sc, m, shared["streak"])
    det.lamps()
    paint_water(cv, sc, m, shared, WL, SUN)
    paint_wake(cv, sc, m)
    det.ferry()
    KLEFT.paint(cv, sc, m, lit["kl"])
    KRIGHT.paint(cv, sc, m, lit["kr"])
    return cv, det.glow


DESKTOP = [1280, 1920, 2560]   # widths of the desktop picture
PHONE = (600, 1320, 1080)      # the upright phone picture: from x, to x (units), output width
AVIF_Q, WEBP_Q = 62, 80


def export(img, name, out):
    """Write the files the hero loads: AVIF in every size, WebP as the fallback."""
    if ARGS.phone:
        x0, x1, w = PHONE
        k = img.width / W
        crop = img.crop((round(x0 * k), 0, round(x1 * k), img.height))
        put(crop.resize((w, round(w * crop.height / crop.width)), Image.LANCZOS), out, f"fjord-{name}-mobil", AVIF_Q, WEBP_Q)
    else:
        for w in DESKTOP:
            put(img.resize((w, round(w * H / W)), Image.LANCZOS), out, f"fjord-{name}-{w}", AVIF_Q, WEBP_Q)


def main():
    sc = Scene()
    shared = dict(clouds_back=cloud_relief(CLOUDS_BACK, sc), wisp=noise_dir(65, 320, 20, -3, 3),
                  streak=noise_dir(60, 70, 1.5, 84, 3), ripple=noise_dir(61, 70, 2.6, 0, 3), ripple2=noise_dir(62, 90, 5, 0, 2),
                  lanes=noise_dir(63, 620, 8, 0, 2), glint=noise_dir(64, 34, 1.3, 0, 2), aur=noise_dir(66, 300, 9, 90, 2))
    for g in (FAR, ML, MR, *SLOPES):
        g.build(sc)
    print("built")
    master = Path(ARGS.master or ARGS.out)
    master.mkdir(parents=True, exist_ok=True)
    strokes = None
    for name in ARGS.lights.split(","):
        m = LIGHTS[name]
        cv, glow = paint(name, m, sc, shared)
        if strokes is None and not ARGS.no_strokes:
            strokes = brushwork(sc, shared)  # the planes' ids are the same in every light, so the strokes are too
        if strokes:
            cv = apply_brush(cv, strokes)
        cv = finish(cv, sc, m, glow, shared)
        img = save(cv, master / f"fjord-{name}{'-mobil' if ARGS.phone else ''}.png")
        print(name, "painted")
        if not ARGS.no_export:
            Path(ARGS.out).mkdir(parents=True, exist_ok=True)
            export(img, name, Path(ARGS.out))


main()

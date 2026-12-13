"""The painter's kit shared by the illustrations (fjord/build.py, bjorvika/build.py): the canvas, noise and mask helpers,
flat tones, heaped clouds, the water mirror, the tall spruce, the ferry, the stroke engine, the paper grain and the
export. Each script sets its own scene, palette and brush table.

Call init(width, height, scale) before importing names from here: coordinates are in units, S pixels per unit, and
the canvas arrays (XU, YU, GX, GY) only exist after init.

How a picture is painted with this kit, back to front, the way a gouache background is built up:
  1. Underpainting: every plane blocked in with a few flat tones (tones), its edges moved by the hand's wobble (warp).
  2. Brushwork: strokes laid over the underpainting, each taking the colour under its centre (lay_strokes, apply_brush).
  3. Finish: distance softens edges, lights bloom, a coarse paper grain goes over everything (paper_grain).
"""
import math
import random
from pathlib import Path

import cv2
import numpy as np
from PIL import Image

W = H = WP = HP = 0
S = 1.0
XU = YU = GX = GY = None


def init(width, height, scale):
    """Set the canvas: width x height units at `scale` pixels per unit."""
    global W, H, S, WP, HP, XU, YU, GX, GY
    W, H, S = width, height, scale
    WP, HP = round(W * S), round(H * S)
    XU = ((np.arange(WP, dtype=np.float32) + .5) / S)[None, :]  # pixel centres, in units
    YU = ((np.arange(HP, dtype=np.float32) + .5) / S)[:, None]
    GX, GY = np.meshgrid(np.arange(WP, dtype=np.float32), np.arange(HP, dtype=np.float32))


# ---------- small helpers ----------
def rgb(h):
    h = h.lstrip("#")
    return np.array([int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)], np.float32)


def lerp(a, b, t):
    return a + (b - a) * t


def sstep(a, b, x):
    t = np.clip((x - a) / (b - a + 1e-9), 0, 1)
    return t * t * (3 - 2 * t)


def blur(img, sigma):
    """Gaussian blur, sigma in units."""
    s = sigma * S
    return cv2.GaussianBlur(img, (0, 0), s) if s > .3 else img


def noise(seed, fx, fy=None, octaves=4, gain=.5):
    """Value noise summed over octaves; fx, fy: size of the largest features in units. Returned with mean 0, std 1."""
    fy = fy or fx
    rng = np.random.default_rng(seed)
    out = np.zeros((HP, WP), np.float32)
    amp = 1.0
    for o in range(octaves):
        gw = min(WP, max(2, int(W / fx * 2 ** o) + 3))
        gh = min(HP, max(2, int(H / fy * 2 ** o) + 3))
        out += amp * cv2.resize(rng.random((gh, gw), dtype=np.float32), (WP, HP), interpolation=cv2.INTER_CUBIC)
        amp *= gain
    return (out - out.mean()) / (out.std() + 1e-9)


def noise_dir(seed, along, across, angle, octaves=3):
    """Streaky noise: features `along` units long and `across` wide, the long axis turned `angle` degrees (0 = level,
    90 = upright; positive turns it clockwise on screen, so 60 leans like a slope falling to the right)."""
    d = int(math.hypot(WP, HP)) + 4
    rng = np.random.default_rng(seed)
    out = np.zeros((d, d), np.float32)
    amp = 1.0
    for o in range(octaves):
        gw = min(d, max(2, int(d / (along * S) * 2 ** o) + 3))
        gh = min(d, max(2, int(d / (across * S) * 2 ** o) + 3))
        out += amp * cv2.resize(rng.random((gh, gw), dtype=np.float32), (d, d), interpolation=cv2.INTER_CUBIC)
        amp *= .55
    m = cv2.getRotationMatrix2D((d / 2, d / 2), -angle, 1)
    out = cv2.warpAffine(out, m, (d, d), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
    y0, x0 = (d - HP) // 2, (d - WP) // 2
    out = out[y0:y0 + HP, x0:x0 + WP]
    return (out - out.mean()) / (out.std() + 1e-9)


def warp(img, dx, dy):
    """Move the picture by (dx, dy) units per pixel (arrays): a hand that does not draw ruler-straight."""
    return cv2.remap(img, GX + dx * S, GY + dy * S, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)


def pmask(*polys, soft=0.0):
    """Polygons (lists of points in units) as one float mask 0..1."""
    m = np.zeros((HP, WP), np.uint8)
    for pts in polys:
        cv2.fillPoly(m, [np.round(np.asarray(pts, np.float64) * S * 16).astype(np.int32)], 255, cv2.LINE_AA, 4)
    out = m.astype(np.float32) / 255
    return blur(out, soft) if soft else out


def fill(img, pts, col):
    """Paint a crisp polygon straight on an image (uint8 or float, any channel count)."""
    cv2.fillPoly(img, [np.round(np.asarray(pts, np.float64) * S * 16).astype(np.int32)], col, cv2.LINE_AA, 4)


def tones(t, cols, ths, soft=.02):
    """Cut a light value into flat tones, as gouache is laid: cols[0] below ths[0], cols[1] above it, and so on.
    soft is the width of the blend between two tones (a number, an array, or one per threshold)."""
    softs = soft if isinstance(soft, (list, tuple)) else [soft] * len(ths)
    out = np.empty(t.shape + (3,), np.float32)
    out[:] = cols[0]
    for c, th, s in zip(cols[1:], ths, softs):
        w = sstep(th - s, th + s, t)[..., None]
        out = out * (1 - w) + c * w
    return out


def over(canvas, col, alpha):
    a = alpha[..., None] if alpha.ndim == 2 else alpha
    canvas *= (1 - a)
    canvas += col * a


def frac(a, b, rng, rough=.1, depth=4):
    """A fractal line from a to b: midpoint displacement, each level moving the midpoint sideways by up to rough x length."""
    pts = [a, b]
    for _ in range(depth):
        out = [pts[0]]
        for p, q in zip(pts, pts[1:]):
            length = math.hypot(q[0] - p[0], q[1] - p[1]) or 1
            nx, ny = -(q[1] - p[1]) / length, (q[0] - p[0]) / length
            d = rng.uniform(-rough, rough) * length
            out.append(((p[0] + q[0]) / 2 + nx * d, (p[1] + q[1]) / 2 + ny * d))
            out.append(q)
        pts = out
    return pts


def chain(ctrl, rng, rough, depth):
    out = [ctrl[0][:2]]
    for a, b in zip(ctrl, ctrl[1:]):
        out += frac(a[:2], b[:2], rng, rough, depth)[1:]
    return out


def ytop(sil, x, default=9999):
    """The y of the outline at x (the highest crossing)."""
    best = default
    for (x0, y0), (x1, y1) in zip(sil, sil[1:]):
        if (x0 <= x <= x1 or x1 <= x <= x0) and x0 != x1:
            best = min(best, y0 + (y1 - y0) * (x - x0) / (x1 - x0))
    return best


def blob_pts(x, y, r, rng, n=9):
    return [(x + math.cos(k / n * math.tau) * r * rng.uniform(.78, 1.12), y + math.sin(k / n * math.tau) * r * rng.uniform(.7, 1.0)) for k in range(n)]


def shape(cv, pts, col, op=1.0, sc=None, pid=None):
    """A crisp antialiased polygon painted straight on the picture; with pid it also claims its pixels for that plane."""
    p = np.asarray(pts, np.float64) * S
    x0, y0 = max(0, int(p[:, 0].min()) - 1), max(0, int(p[:, 1].min()) - 1)
    x1, y1 = min(WP, int(p[:, 0].max()) + 3), min(HP, int(p[:, 1].max()) + 3)
    if x0 >= x1 or y0 >= y1:
        return
    patch = np.zeros((y1 - y0, x1 - x0), np.uint8)
    cv2.fillPoly(patch, [np.round((p - (x0, y0)) * 16).astype(np.int32)], 255, cv2.LINE_AA, 4)
    a = (patch.astype(np.float32) / 255 * op)[..., None]
    cv[y0:y1, x0:x1] = cv[y0:y1, x0:x1] * (1 - a) + np.asarray(col, np.float32) * a
    if pid is not None:
        sc.ids[y0:y1, x0:x1][patch > 127] = pid


def box(x, y, w, h):
    return [(x, y), (x + w, y), (x + w, y + h), (x, y + h)]


# ---------- clouds ----------
def cloud_relief(clouds, sc, seed0=0):
    """Clouds as a relief of domes: returns (dome height, cone depth, top-ness 0..1), all in units.
    The dome field gives the form its light; the cone field (distance inside the outline) gives the edge."""
    hemi = np.zeros((HP, WP), np.float32)
    cone = np.zeros((HP, WP), np.float32)
    top = np.zeros((HP, WP), np.float32)
    for cx, cy, w, hh, seed, _soft in clouds:
        rng = random.Random(seed0 * 100 + seed)
        heaps = max(2, round(w / (hh * .62)))
        puffs = []
        for j in range(heaps):
            u = (j + .5) / heaps
            hx = cx - w / 2 + w * u + rng.uniform(-.14, .14) * w / heaps
            big = hh * (.32 + .68 * math.sin(math.pi * u) ** 1.2) * rng.uniform(.8, 1.08) * .5
            puffs.append((hx, cy - big * .7, big, 0))
            for _ in range(9):  # heaps bulging out of the big one's face, so the light has forms to fall on
                a, d = rng.uniform(0, math.tau), big * rng.uniform(.1, .72)
                r2 = big * rng.uniform(.26, .46)
                puffs.append((hx + math.cos(a) * d, cy - big * .7 + math.sin(a) * d * .8 - big * .1, r2, math.sqrt(max(0, big * big - d * d)) - r2 * .5))
            for _ in range(7):  # smaller heaps riding on the big one's upper outline
                a = rng.uniform(math.pi * 1.02, math.pi * 1.98)
                d = big * rng.uniform(.55, 1.0)
                r2 = big * rng.uniform(.3, .56)
                px, py = hx + math.cos(a) * d * 1.25, cy - big * .7 + math.sin(a) * d * .9
                puffs.append((px, py, r2, 0))
                for _ in range(3):
                    a2 = rng.uniform(math.pi * 1.0, math.pi * 2.0)
                    puffs.append((px + math.cos(a2) * r2 * .9, py + math.sin(a2) * r2 * .8, r2 * rng.uniform(.34, .56), 0))
            for _ in range(3):  # and a few along the foot, so the base is not a ruler line
                puffs.append((hx + rng.uniform(-.75, .75) * big, cy - big * rng.uniform(.2, .34), big * rng.uniform(.36, .5), 0))
        for px, py, pr, pz in puffs:
            x0, x1 = max(0, int((px - pr) * S) - 1), min(WP, int((px + pr) * S) + 2)
            y0, y1 = max(0, int((py - pr) * S) - 1), min(HP, int((py + pr) * S) + 2)
            if x0 >= x1 or y0 >= y1:
                continue
            d2 = (XU[:, x0:x1] - px) ** 2 + (YU[y0:y1] - py) ** 2
            hemi[y0:y1, x0:x1] = np.maximum(hemi[y0:y1, x0:x1], np.where(d2 < pr * pr, pz + np.sqrt(np.maximum(0, pr * pr - d2)), 0))
            cone[y0:y1, x0:x1] = np.maximum(cone[y0:y1, x0:x1], pr - np.sqrt(d2))
        band = (XU > cx - w) & (XU < cx + w) & (YU > cy - hh * 2.2) & (YU < cy + hh)
        base = sstep(cy + 5 + 5 * sc.n_mid, cy - 7 + 5 * sc.n_mid, YU)  # a soft, level underside
        hemi = np.where(band, hemi * base, hemi)
        cone = np.where(band, np.minimum(cone, (cy + 4 * sc.n_mid - YU) * 1.0), cone)
        top = np.where(band & (cone > 0), np.clip((cy - YU) / hh, 0, 1.4), top)
    cone = np.maximum(cone, 0)
    k = int(9 * S) | 1  # no stray threads or specks: a cloud is a heap
    keep = cv2.morphologyEx((cone > 0).astype(np.uint8), cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (k, k))).astype(np.float32)
    hemi, cone = hemi * keep, cone * keep
    hemi, cone = hemi * (1 + .05 * sc.n_mid), cone * (1 + .14 * sc.n_mid) + .7 * sc.n_fine * (cone > 0)
    dx, dy = 5 * sc.wx + 1.2 * sc.n_fine, 3.5 * sc.wy
    return warp(hemi, dx, dy), warp(cone, dx, dy), warp(top, dx, dy)


def paint_clouds(cv, sc, m, relief, clouds, pid, strength=1.0, key="cloud", sun=None):
    hemi, cone, top = relief
    soft = np.zeros((HP, WP), np.float32)
    for cx, cy, w, hh, _seed, sf in clouds:
        soft = np.where((XU > cx - w) & (XU < cx + w) & (YU > cy - hh * 2.2) & (YU < cy + 20), sf, soft)
    edge = 1.2 + (2 + 9 * soft) * sstep(-.6, 1.2, sc.n_mid)  # crisp here, wispy there
    alpha = sstep(0, edge, cone) * strength
    g = blur(hemi, 2.4)
    gx = cv2.Sobel(g, cv2.CV_32F, 1, 0, ksize=3) / 8  # height per pixel; height is in units, so x S below
    gy = cv2.Sobel(g, cv2.CV_32F, 0, 1, ksize=3) / 8
    nx, ny = -gx * S, -gy * S
    nz = 1 / np.sqrt(nx * nx + ny * ny + 1)
    nx, ny = nx * nz, ny * nz
    c = m[key]
    if c["light"] == "sun":  # lit from the low sun: every cloud is lit from the side that faces it
        lx, ly = sun[0] - XU, sun[1] + 60 - YU
        ln = np.sqrt(lx * lx + ly * ly) + 1e-6
        lx, ly, lz = lx / ln * .93, ly / ln * .93, .36
    else:
        lx, ly, lz = c["light"]
    shade = nx * lx + ny * ly + nz * lz
    depth = np.clip(g / (blur(g, 14) + 3), 0, 2)  # hollows between heaps are darker
    t = .45 + .42 * shade + c["top"] * (top - .45) + .12 * (depth - 1) + .04 * sc.n_mid
    t = np.where(cone < 2.2, t + c.get("rim", 0), t)  # the thin edge lets light through
    col = tones(t, [rgb(x) for x in c["cols"]], c["ths"], [.07, .05, .025, .02][:len(c["ths"])])
    over(cv, col, alpha)
    sc.claim(alpha, pid)


# ---------- water ----------
def paint_water(cv, sc, m, shared, wl, sun=None, pid=13):
    y0 = round(wl * S)
    n = HP - y0
    d = np.clip((YU[y0:] - wl) / (H - wl), 0, 1)  # 0 at the far shore, 1 at our feet
    land = np.ascontiguousarray(cv[y0 - n:y0][::-1])
    rip = shared["ripple"][y0:]
    refl = cv2.remap(land, GX[:n] + rip * S * (1.2 + 11 * d), GY[:n] + shared["ripple2"][y0:] * S * (.6 + 4 * d), cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
    wide = cv2.blur(refl, (int(36 * S) | 1, 1))
    refl = lerp(refl, wide, (sstep(.2, 1, d) * .6)[..., None])
    stops = m["water"]
    col = np.empty((n, WP, 3), np.float32)
    col[:] = rgb(stops[0][1])
    for (o0, c0), (o1, c1) in zip(stops, stops[1:]):
        col = lerp(col, rgb(c1), sstep(o0, o1, d + .03 * sc.n_big[y0:])[..., None])
    k = (m["refl"] * (1 - .45 * d ** 1.4))[..., None]
    out = col * (1 - k) + (refl * rgb(m["refl_tint"])) * k
    lanes = sstep(1.0, 1.7, shared["lanes"][y0:]) * sstep(.02, .3, d) * (1 - .5 * d)  # wind lanes wipe the mirror in level bands
    out = lerp(out, rgb(m["lane"]), (lanes * m["lane_op"])[..., None])
    glint = sstep(1.5, 2.2, shared["glint"][y0:]) * (1 - d * .6)
    out = lerp(out, rgb(m["shine"]), (glint * m["glint_op"])[..., None])
    if "sun" in m:  # the sun's path on the water
        path = np.exp(-((XU - sun[0]) / (16 + 150 * d)) ** 2) * sstep(.2, 1.6, shared["glint"][y0:] + .6) * (1 - d * .5)
        out = lerp(out, rgb(m["glitter"]), np.clip(path * 1.1, 0, .95)[..., None])
    if m.get("aurora"):  # the northern lights lie on the water as a broken green sheen
        out = lerp(out, rgb("#3FCB9A"), (.2 * sstep(-.6, 1.4, shared["lanes"][y0:] + shared["ripple"][y0:] * .5) * np.exp(-((d - .3) / .34) ** 2))[..., None].astype(np.float32))
    shore = np.exp(-((YU[y0:] - wl) / 1.6) ** 2) * .5
    out = lerp(out, rgb(m["shine"]), shore[..., None].astype(np.float32))
    cv[y0:] = out
    sc.ids[y0:] = pid


# ---------- things that stand in more than one picture ----------
def tall_spruce(cv, sc, m, x, base, h, r, lit, pid=14):
    """A tall spruce, bough by bough from the ground up: each bough a dark drooping mass, light lying on its upper side."""
    ink = [rgb(c) for c in m["ink"]]
    n = max(9, int(h / 12))
    wmax, top, step = h * .2, base - h, h * .93 / max(9, int(h / 12))
    tw = 1.6 + h * .012
    shape(cv, [(x - tw, base), (x - tw * .5, top + h * .2), (x + tw * .5, top + h * .2), (x + tw, base)], ink[0], 1, sc, pid)
    for i in range(n, 0, -1):
        t = i / n
        yy = top + step * i
        for s in (-1, 1):
            half = wmax * (t ** .75) * r.uniform(.66, 1.16) + 2
            droop = half * r.uniform(.2, .34)
            tip = (x + s * half, yy + droop)
            upper = [(x, yy - step * 1.15), (x + s * half * .42, yy - step * .62 + droop * .12), (x + s * half * .8, yy - step * .12 + droop * .6), tip]
            k = 4 + int(half / 9)
            lower = []
            for j in range(1, k):
                u = 1 - j / k
                lower.append((x + s * half * u, yy + droop * u + step * (.42 if j % 2 else .1) * r.uniform(.7, 1.2)))
            shape(cv, upper + lower + [(x, yy + step * .3)], ink[0] if r.random() < .82 else ink[1], 1, sc, pid)
            if i > 1 and (s == (-1 if lit == "L" else 1) or r.random() < .22):
                th = step * r.uniform(.2, .34)
                lite = [upper[1], upper[2], tip, (tip[0] - s * half * .16, tip[1] + th * .5), (upper[2][0], upper[2][1] + th), (upper[1][0], upper[1][1] + th * .8)]
                shape(cv, lite, ink[2] if r.random() < .55 else ink[3], m["ink_op"])
    shape(cv, [(x - 1.2, top + 6), (x, top - h * .035), (x + 1.2, top + 6)], ink[0], 1, sc, pid)


def ferry(put, glow, m, x, y, k):
    """The ferry, drawn with put(points, colour); the windows that glow after dark are added to the list glow."""
    q = lambda pts: [(x + px * k, y + py * k) for px, py in pts]
    put(q([(0, -4), (86, -4), (97, -10), (90, 5), (5, 5)]), m["ferry_dark"])
    put(q([(0, -10), (97, -10), (95, -3.5), (1, -3.5)]), m["ferry"])
    put(q(box(10, -19, 64, 9)), m["ferry"])
    put(q(box(52, -19, 22, 9)), rgb(m["ferry"]) * m["built_shade"])
    put(q(box(20, -26, 40, 7)), m["ferry"])
    put(q(box(34, -35, 10, 9)), m["barn"])
    put(q(box(34, -35, 10, 2.8)), m["ferry_dark"])
    for i in range(10):
        put(q(box(13 + i * 6, -16.5, 3.4, 3.2)), m["window"] if m.get("glow") else m["ferry_dark"])
        if m.get("glow"):
            glow.append((x + (14.7 + i * 6) * k, y - 15 * k, .9))
    for i in range(6):
        put(q(box(23 + i * 6, -24.3, 3.4, 2.8)), m["window"] if m.get("glow") else m["ferry_dark"])


# ---------- brushwork ----------
def lay_strokes(ids, sub, loose, drag_ok, table, angle_of, seed=77):
    """Lay the strokes once, for every light of a picture. Returns (mapx, mapy, tone, strength): each pixel covered by a
    stroke takes the underpainting's colour at that stroke's centre (mapx, mapy), shifted by the stroke's own tone.

    ids: the plane each pixel belongs to; sub: the tone area within the plane (a stroke stays in its own, except where
    `loose` is true); drag_ok: where a plane may drag paint over the one behind it; table: per plane (strokes per 1000 square units, length, width, angle, how far the stroke's colour
    replaces the underpainting, tone jitter, how far it may drag over the plane behind). Angle: degrees clockwise from
    level, or a name that angle_of(name, x, y, rng) turns into degrees for the stroke centred on pixel (x, y)."""
    rng = np.random.default_rng(seed)
    mapx, mapy = GX.copy(), GY.copy()
    tone = np.zeros((HP, WP), np.float32)
    strength = np.zeros((HP, WP), np.float32)
    total = 0
    for pid, (dens, (l0, l1), (w0, w1), ang, k, jit, drag) in table.items():
        own = ids == pid
        area = own.sum() / S / S
        if area < 50:
            continue
        allowed = own
        if drag:  # a nearer plane may drag paint a little way over the plane behind it, where the hand was loose
            ksz = int(drag * S) * 2 + 1
            grown = cv2.dilate(own.astype(np.uint8), cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (ksz, ksz))) > 0
            allowed = own | (grown & (ids < pid) & drag_ok)
        ys, xs = np.nonzero(own)
        for size, share in ((1.0, 1.0), (.55, 1.3)):  # big strokes first, then smaller ones over them
            n = int(area / 1000 * dens * share)
            pick = rng.integers(0, len(xs), n)
            total += n
            for cx, cy in zip(xs[pick], ys[pick]):
                ln, wd = rng.uniform(l0, l1) * size * S, rng.uniform(w0, w1) * size * S
                if isinstance(ang, str):
                    a = angle_of(ang, cx, cy, rng)
                else:
                    a = ang + rng.normal(0, 3 if ang == 0 else 9)
                ca, sa = math.cos(math.radians(a)), math.sin(math.radians(a))
                rad = int(math.hypot(ln, wd) / 2) + 2
                x0, x1, y0, y1 = max(0, cx - rad), min(WP, cx + rad + 1), max(0, cy - rad), min(HP, cy + rad + 1)
                dx = np.arange(x0 - cx, x1 - cx, dtype=np.float32)[None, :]
                dy = np.arange(y0 - cy, y1 - cy, dtype=np.float32)[:, None]
                u, v = dx * ca + dy * sa, -dx * sa + dy * ca
                nb = max(3, int(wd / (1.1 * S)))  # bristles: each ends at its own place and carries its own tone
                lane = np.clip(((v / wd + .5) * nb).astype(np.int32), 0, nb - 1)
                e0, e1 = rng.uniform(0, .3, nb).astype(np.float32) * ln, rng.uniform(0, .3, nb).astype(np.float32) * ln
                bt = rng.normal(0, jit * .6, nb).astype(np.float32)
                inside = (np.abs(v) < wd / 2) & (u > -ln / 2 + e0[lane]) & (u < ln / 2 - e1[lane]) & allowed[y0:y1, x0:x1] & ((sub[y0:y1, x0:x1] == sub[cy, cx]) | loose[y0:y1, x0:x1])
                mapx[y0:y1, x0:x1][inside] = cx
                mapy[y0:y1, x0:x1][inside] = cy
                tone[y0:y1, x0:x1][inside] = (rng.normal(0, jit) + bt[lane])[inside]
                strength[y0:y1, x0:x1][inside] = k
    print("strokes", total)
    return mapx, mapy, tone, strength


def apply_brush(cv, strokes):
    mapx, mapy, tone, strength = strokes
    p = cv2.remap(cv, mapx, mapy, cv2.INTER_LINEAR) * (1 + tone[..., None])
    return cv + (p - cv) * strength[..., None]


def paper_grain(cv, sc):
    """Coarse grain: paper and dried paint, not film grain."""
    grain = .01 * noise(99, 2.4, 2.4, 2) + .008 * sc.n_fine + .006 * sc.n_mid
    return np.clip(cv * (1 + grain[..., None]), 0, 1)


# ---------- files ----------
def save(cv, path):
    img = Image.fromarray((np.clip(cv, 0, 1) * 255 + .5).astype(np.uint8), "RGB")
    path = Path(path)
    tmp = path.with_name(path.stem + ".tmp" + path.suffix)
    img.save(tmp)
    tmp.replace(path)
    return img


def put(im, out, stem, avif_q=62, webp_q=80):
    """Write one picture as AVIF and as WebP (the fallback), each through a temp file."""
    for ext, kw in (("avif", dict(quality=avif_q, speed=4)), ("webp", dict(quality=webp_q, method=6))):
        path = out / f"{stem}.{ext}"
        tmp = out / f"{stem}.tmp.{ext}"
        im.save(tmp, **kw)
        tmp.replace(path)
        print(" ", path.name, path.stat().st_size // 1024, "KB")

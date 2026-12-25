"""Guanghan Palace: marble terraces, timber hall, bracket sets and two flying-eave roofs."""
from lib import *

RED, DARK, GOLD, JADE, STONE = '#c04438', '#8a2f27', '#f0c469', '#5fa793', '#f2efe4'
DECK = 1.5

def lotus_post(g, x, y, z, h=.62):
    g.box((x, y, z + h * .39), (.13, .13, h * .78), cell='stone', faces='xXyY', color=STONE)
    g.lathe([(.085, h * .78), (.05, h * .84), (.083, h * .92), (.078, h * .99), (.004, h * 1.12)], 7, (x, y, z), color='#fbf8ee')

def rail(g, a, b, z, posts, first=True, last=True):
    a, b = A(*a), A(*b)
    d = (b - a) / posts
    L = np.linalg.norm(d)
    R = rz(math.atan2(d[1], d[0]))
    for i in range(posts + 1):
        if (i or first) and (i < posts or last):
            lotus_post(g, *(a + d * i), z)
    for i in range(posts):
        c = a + d * (i + .5)
        g.box((*c, z + .235), (L - .11, .05, .43), R, 'baluster', 'yY', STONE)
        g.box((*c, z + .475), (L - .11, .1, .05), R, 'stone', 'yYzZ', '#fffdf2')

def terrace(g):
    # Sumeru profile: projecting cap, recessed carved waist, projecting foot.
    tiers = [(6.35, -5.25, 4.5, 0), (5.75, -4.0, 3.95, .5), (5.15, -3.45, 3.4, 1.0)]
    for i, (hx, y0, y1, z) in enumerate(tiers):
        cy, hy = (y0 + y1) / 2, (y1 - y0) / 2
        prof = [(.10, 0), (.10, .09), (-.03, .13), (-.03, .37), (.08, .42), (.08, .5)]
        for (o0, z0), (o1, z1) in zip(prof, prof[1:]):
            wall = z0 == .13
            for s in range(4):
                e = [(-1, -1), (1, -1), (1, 1), (-1, 1)]
                p, q = e[s], e[(s + 1) % 4]
                k = max(2, round((hx if s % 2 == 0 else hy) * 2 / .72)) if wall else 1
                for j in range(k):
                    a, b = j / k, (j + 1) / k
                    def pt(t, o, h):
                        return (((p[0] + (q[0] - p[0]) * t) * (hx + o)), cy + (p[1] + (q[1] - p[1]) * t) * (hy + o), z + h)
                    g.add([pt(a, o0, z0), pt(b, o0, z0), pt(b, o1, z1), pt(a, o1, z1)], [(0, 1, 2, 3)],
                          A(0, 0, 1, 0, 1, 1, 0, 1).reshape(4, 2) if wall else None, STONE if wall else '#e6e3d6', cell='terrace' if wall else None)
        g.box((0, cy, z + .25), (2 * hx + .16, 2 * hy + .16, .5), cell='stone', faces='Z', color='#d9d7cb')
        o = -.02
        n = [5, 4, 4][i]
        gap = [2.62, 1.3, 1.3][i]
        for s in (-1, 1):
            rail(g, (s * (hx + o), y0 - o), (s * gap, y0 - o), z + .5, [4, 5, 4][i])
            rail(g, (s * (hx + o), y0 - o), (s * (hx + o), y1 + o), z + .5, n + (i == 0), first=False)
        rail(g, (-(hx + o), y1 + o), (hx + o, y1 + o), z + .5, 8 - i, False, False)
    # Two ceremonial flights with a landing, sloping cheek walls and scroll drums.
    for y, z, n, w0, w1 in ((-5.25, .5, 4, 2.45, 2.7), (-3.45, 1.5, 8, 1.16, 1.27)):
        run, rise = .19, z / n if z < 1 else 1 / n
        for k in range(n):
            t = z - rise * (k + 1)
            w = w0 + (w1 - w0) * k / n
            yy = y - run * (k + .5) - .06
            g.box((0, yy, t + rise / 2 if k < n else 0), (2 * w, run + .02, rise), cell=None, faces='yZ', color='#efece0' if k % 2 else '#f7f4e9')
            g.box((0, yy - run / 2 - .012, t + rise - .015), (2 * w, .03, .03), faces='yZz', color='#c9c7ba')
        L = run * n
        for s in (-1, 1):
            a, b = A(s * w0, y - .02, z), A(s * w1, y - L - .1, z - rise * n)
            for u, v, ww, up, col in ((0, 1, .2, .16, STONE), (0, 1, .11, .5, '#fffdf2')):
                P = np.array([a + (b - a) * t for t in np.linspace(u, v, 6)])
                ring = [[p + A(dx, 0, dz) for dx, dz in ((-ww / 2, -.12), (-ww / 2, up), (ww / 2, up), (ww / 2, -.12))] for p in P]
                g.loft(ring, True, (True, True), color=col, cell='stone')
            for t in np.linspace(0, 1, 4 if n > 4 else 2):
                lotus_post(g, *(a + (b - a) * t), .74)
            e = b + A(0, -.1, .22)
            sp = np.linspace(0, 1, 18)
            g.tube([e + A(s * .1, .21 * (1 - q * .85) * math.cos(q * 9), .21 * (1 - q * .85) * math.sin(q * 9)) for q in sp], .02, 4, up=(1, 0, 0), color='#fffdf2')
            g.tube([e + A(-.09, 0, 0), e + A(.09, 0, 0)], .24, 14, color=STONE, cap=(True, True))

def column(g, x, y, z0, z1, r):
    g.lathe([(r * 2.0, 0), (r * 2.05, .06), (r * 1.7, .14), (r * 1.2, .2)], 7, (x, y, z0), cell='gold', reps=(3, 1), color='#ffe9b0')
    g.lathe([(r * 1.04, .18), (r, (z1 - z0) * .5), (r * .92, z1 - z0)], 7, (x, y, z0), color=[srgb('#8f3129'), srgb('#b5463a'), srgb('#983a30')])
    g.lathe([(r * 1.1, 0), (r * 1.1, .07)], 7, (x, y, z1 - .1), color=GOLD)

def dougong(g, x, y, z, ang, s=1.):
    """Three-step bracket set: capital block, crossed arms and rising bearing blocks."""
    R = rz(ang)
    T = g.T.copy()
    g.T = T @ np.block([[R * s, A(x, y, z)[:, None]], [np.zeros((1, 3)), np.ones((1, 1))]])
    B, L, D = '#357c7a', '#d9b56a', '#235459'
    g.box((0, 0, .04), (.15, .15, .08), faces='xXyY', color=D)
    for i, (w, out, h) in enumerate(((.3, .13, .105), (.42, .27, .2), (.5, .41, .295))):
        g.box((0, -out / 2 - .02, h), (.062, out + .16, .055), faces='xXyz', color=B)
        g.box((0, -out * .72, h + .012), (w, .07, .065), faces='xyXz', color=D if i % 2 else B)
        for t in (-1, 1) if i else (0,):
            g.box((t * w * .43, -out * .72, h + .058), (.09, .085, .045), faces='xXy', color=L)
    # Slanted ang beak under the eave
    g.box((0, -.5, .265), (.05, .26, .05), rx(-.35), faces='xXyzZ', color=GOLD)
    g.T = T

def surround(g, hx, hy, z, step, s, cy=0):
    step *= 1.12
    n, m = round(2 * hx / step), max(2, round(2 * hy / step * .8))
    for i in range(n + 1):
        x = -hx + 2 * hx * i / n
        dougong(g, x, cy - hy, z, 0, s)
        if i % 2 == 0:
            dougong(g, x, cy + hy, z, pi, s)
    for i in range(1, m):
        y = cy - hy + 2 * hy * i / m
        if i % 2 or m < 4:
            dougong(g, hx, y, z, pi / 2, s)
            dougong(g, -hx, y, z, -pi / 2, s)
    # Painted panels behind the brackets
    for i in range(n):
        x = -hx + 2 * hx * (i + .5) / n
        for sy in (-1, 1):
            g.box((x, cy + sy * (hy - .02), z + .17 * s), (2 * hx / n, .02, .36 * s), cell='gong', faces='yY', color='#a08478')
    for i in range(m):
        y = cy - hy + 2 * hy * (i + .5) / m
        for sx in (-1, 1):
            g.box((sx * (hx - .02), y, z + .17 * s), (.02, 2 * hy / m, .36 * s), cell='gong', faces='xX', color='#a08478')

def beams(g, hx, hy, z, h, bays, side):
    for sy in (-1, 1):
        for i in range(bays):
            g.box((-hx + 2 * hx * (i + .5) / bays, sy * hy, z), (2 * hx / bays, .15, h), cell='beam', faces='yYz')
    for sx in (-1, 1):
        for i in range(side):
            g.box((sx * hx, -hy + 2 * hy * (i + .5) / side, z), (.15, 2 * hy / side, h), cell='beam', faces='xXz')

def beast(g, p, ang, s, tall=False):
    """Seated ridge beast: haunch, chest, horned head and curled tail."""
    R, p = rz(ang), A(*p)
    q = lambda *v: p + R @ (A(*v) * s)
    g.tube([q(0, .08, 0), q(0, .03, .12), q(0, -.03, .24), q(0, -.09, .31), q(0, -.19, .29)], A(.09, .1, .075, .065, .03) * s, 5, color=GOLD, cap=(True, True))
    g.tube([q(0, .08, .05), q(0, .17, .16), q(0, .13, .3), q(0, .05, .33)], A(.035, .04, .03, .008) * s, 4, color='#d79c3c')
    for t in (-1, 1):
        g.tube([q(t * .035, -.07, .34), q(t * .07, -.0, .42)], A(.022, .004) * s, 3, color='#ffe08e')
        if s > .9:
            g.tube([q(t * .05, -.07, .16), q(t * .055, -.13, 0)], A(.03, .026) * s, 4, color=GOLD)

def chiwen(g, x, y, z, d, s=1.):
    """Dragon-tail ridge ornament biting the ridge, tail curling inwards and up."""
    P = curve([(x + d * .16, y, z - .04), (x - d * .1, y, z + .06), (x - d * .22, y, z + .3), (x - d * .12, y, z + .58), (x + d * .1, y, z + .68), (x + d * .2, y, z + .55), (x + d * .1, y, z + .47)], 16)
    c = A(x, y, z)
    P = c + (P - c) * s
    g.tube(P, interp(np.linspace(0, 1, 16), [0, .15, .45, .8, 1], A(.13, .19, .14, .07, .015) * s), 8, up=(0, 1, 0), flat=.7, cell='gold', reps=(1, 2), cap=(True, True), color='#ffe3a0')
    for k in range(4):
        i = 4 + k * 2
        out = norm(P[i] - (c + A(d * .06, 0, .36) * s))
        g.tube([P[i] + out * .08 * s, P[i] + out * .19 * s + A(0, 0, .05 * s)], [.06 * s, .008], 4, up=(0, 1, 0), flat=.6, color=GOLD)
    # snout and open jaw gripping the ridge
    g.tube([c + A(-d * .02, 0, .17) * s, c + A(d * .2, 0, .2) * s, c + A(d * .34, 0, .15) * s, c + A(d * .39, 0, .24) * s], A(.13, .1, .075, .02) * s, 6, color=GOLD, cap=(True, True))
    g.tube([c + A(0, 0, .02) * s, c + A(d * .24, 0, -.01) * s, c + A(d * .3, 0, .03) * s], A(.1, .06, .02) * s, 6, color='#d79c3c', cap=(True, True))
    for t in (-1, 1):
        g.ball(c + A(d * .06, t * .1, .1) * s, .035 * s, 6, 4, color='#fff3c9')

def flying_roof(g, top, eave, z1, z0, lift, flare, rib=.33, power=1.75, beasts=2, seed=0):
    """Hipped skirt roof. top/eave are half extents; corners rise by `lift` and kick out by `flare`."""
    (a1, b1), (a0, b0) = top, eave
    def surf(side, x, s):
        """side 0..3; x runs along the eave in metres, s 0 (top) to 1 (eave)."""
        la, lb, da, db = (a1, a0, b1, b0) if side % 2 == 0 else (b1, b0, a1, a0)
        half = la + (lb - la) * s
        t = np.clip(np.abs(x) / half, 0, 1)
        k = t ** 6.5 * s ** 1.5
        out = da + (db - da) * s + flare * k
        z = z0 + (z1 - z0) * (1 - s) ** power + lift * k
        p = np.stack([x * (1 + flare * k / half), -out, z], -1)
        return p @ rz(side * pi / 2).T
    ns = 5
    S = np.linspace(0, 1, ns)
    for side in range(4):
        la, lb = (a1, a0) if side % 2 == 0 else (b1, b0)
        nu = 14 if side % 2 == 0 else 10
        U = np.sin(np.linspace(-pi / 2, pi / 2, nu + 1))
        grid = np.array([surf(side, U * (la + (lb - la) * s), np.full(nu + 1, s)) for s in S])
        g.loft(grid, False, color='#35685d', cell='tile', reps=(1, 1))
        # Red soffit with rafters below the tiles
        low = grid.copy(); low[..., 2] -= .09
        g.loft(low, False, color='#7a3329')
        n = int(2 * lb / rib)
        xs = (np.arange(n) - (n - 1) / 2) * (2 * lb / n)
        for x in xs:
            s0 = max(0, (abs(x) - la) / (lb - la))
            if s0 > .94:
                continue
            seg = 2
            s = np.linspace(s0, 1, seg + 1)
            c = surf(side, np.full(seg + 1, x), s)
            e = norm(surf(side, np.full(seg + 1, x + .01), s) - c)
            d = np.gradient(c, axis=0)
            up = norm(np.cross(e, d)); up *= np.sign(up[:, 2:3] + 1e-9)
            r = rib * .31
            ring = np.stack([c - e * r, c - e * r * .62 + up * r * .85, c + e * r * .62 + up * r * .85, c + e * r], 1)
            g.loft(ring, False, color=srgb('#74b29e') * (.86 + .24 * ((x * 7.13 + side * 1.7) % 1)), cell='tile', reps=(1, 1))
            # Round golden wadang closing each barrel tile, with a drip tile beside it
            o = c[-1] + norm(d[-1]) * .012 + up[-1] * r * .25
            a = np.arange(6) * tau / 6
            disc = [o + (e[-1] * math.cos(q) + up[-1] * math.sin(q)) * r * 1.0 for q in a]
            g.add(disc, [tuple(range(6))], color='#d8a748')
            m = c[-1] + e[-1] * rib / 2 + norm(d[-1]) * .008
            g.add([m - e[-1] * rib * .3, m + e[-1] * rib * .3, m - up[-1] * .1], [(0, 1, 2)], color='#5ba48f')
            if abs(x) < lb * .93 and int(round(x / rib)) % 2:
                b0_, b1_ = c[-1] - A(0, 0, .12), c[-2] - A(0, 0, .12)
                g.loft([[b0_ - e[-1] * .035, b0_ - e[-1] * .035 - A(0, 0, .06), b0_ + e[-1] * .035 - A(0, 0, .06), b0_ + e[-1] * .035], [b1_ - e[-1] * .035, b1_ - e[-1] * .035 - A(0, 0, .06), b1_ + e[-1] * .035 - A(0, 0, .06), b1_ + e[-1] * .035]], False, color='#b5533c')
        # Lacquered eave board
        f = grid[-1]
        g.loft([f + A(0, 0, -.0), f + A(0, 0, -.11)], False, color='#9a3b2f')
    # Hip ridges, running past the corner into an upturned gilded beak
    for cx, cy in ((-1, -1), (1, -1), (1, 1), (-1, 1)):
        s = np.linspace(0, 1, 10)
        side = {(-1, -1): (0, -1), (1, -1): (0, 1), (1, 1): (2, -1), (-1, 1): (2, 1)}[(cx, cy)]
        P = np.array([surf(side[0], np.array([side[1] * (a1 + (a0 - a1) * q)]), np.array([q]))[0] for q in s])
        d = norm(P[-1] - P[-2])
        P = np.vstack([P, P[-1] + d * .12 + A(0, 0, .06), P[-1] + d * .22 + A(0, 0, .17)]) + A(0, 0, .07)
        n = len(P)
        g.tube(P, interp(np.arange(n), [0, n - 4, n - 2, n - 1], [.095, .085, .055, .01]), 6, color=[srgb('#5b9c89')] * (n - 3) + [srgb(GOLD)] * 3)
        g.tube(P[:-2] + A(0, 0, .09), .04, 4, color=GOLD)
        ang = math.atan2(d[1], d[0]) + pi / 2
        for k in range(beasts):
            t = n - 4.2 - k * 1.05
            i = int(t)
            q = P[i] + (P[i + 1] - P[i]) * (t - i)
            beast(g, q + A(0, 0, .1), ang, .50 if k else .62)
        beast(g, P[2] + A(0, 0, .08), ang, .92)
    return surf

def gable(g, a1, b1, ridge, z1, zr):
    """Upper half of the hip-and-gable roof."""
    S = np.linspace(0, 1, 6)
    def pt(x, s, sy):
        return np.stack([x, np.full_like(x, sy * (b1 * s)), np.full_like(x, z1 + (zr - z1) * (1 - s) ** 1.45)], -1)
    for sy in (-1, 1):
        X = np.linspace(-a1 - .05, a1 + .05, 9)
        g.loft([pt(X, s, sy) for s in S], False, color='#3f7f70', cell='tile')
        for x in np.linspace(-a1, a1, int(2 * a1 / .27)):
            c = np.array([pt(np.array([x]), s, sy)[0] for s in np.linspace(0, 1, 4)])
            r = .083
            g.loft(np.stack([c - A(r, 0, 0), c + A(-r * .6, 0, r), c + A(r * .6, 0, r), c + A(r, 0, 0)], 1), False, color='#74b29e', cell='tile')
    for sx in (-1, 1):
        rim = [pt(np.array([sx * a1]), s, -1)[0] for s in S[::-1]] + [pt(np.array([sx * a1]), s, 1)[0] for s in S[1:]]
        g.add([A(sx * (a1 - .06), 0, z1)] + rim, [(0, i, i + 1) for i in range(1, len(rim))], [[(.5, 0), (i / 11, .6), ((i + 1) / 11, .9)] for i in range(1, len(rim))], cell='gong')
        g.tube(np.array(rim) + A(sx * .04, 0, .05), .08, 6, color='#5b9c89')
        g.tube(np.array(rim) + A(sx * .05, 0, .13), .035, 5, color=GOLD)
        for sy in (-1, 1):
            beast(g, A(sx * a1, sy * b1 * .95, z1 + .12), 0 if sy < 0 else pi, 1.0)
        g.ball((sx * (a1 + .02), 0, z1 + (zr - z1) * .52), (.03, .15, .15), 10, 5, cell='gold')
    # Main ridge with gilded coping, dragon tails and the lotus finial
    g.box((0, 0, zr + .06), (2 * a1 + .1, .2, .3), cell='tile', faces='yYxX', color='#5b9c89', reps=9)
    g.box((0, 0, zr + .23), (2 * a1 + .16, .27, .06), color=GOLD)
    for sx in (-1, 1):
        chiwen(g, sx * (a1 - .06), 0, zr + .15, -sx, 1.0)
    z = zr + .26
    g.lathe([(.3, 0), (.34, .05), (.2, .1), (.15, .16), (.24, .25), (.27, .33), (.18, .44), (.08, .5), (.15, .62), (.09, .73), (.035, .8), (.05, .86), (.003, 1.12)], 12, (0, 0, z), cell='gold', reps=(2, 2), color='#ffe6a6')
    for k in range(8):
        a = k * tau / 8
        c, d = A(0, 0, z + .1), A(math.cos(a), math.sin(a), 0)
        g.tube([c + d * .2, c + d * .33 + A(0, 0, .06), c + d * .36 + A(0, 0, .17), c + d * .29 + A(0, 0, .26)], [.07, .09, .06, .004], 5, up=d, flat=.35, color='#ffd980')

def lattice_wall(g, a, b, z0, z1, n, out):
    """Bay of tall lattice leaves with real frames; warm light behind."""
    a, b = A(*a, 0), A(*b, 0)
    d = (b - a) / n
    L = np.linalg.norm(d)
    R = rz(math.atan2(d[1], d[0]))
    for i in range(n):
        c = a + d * (i + .5)
        o = A(*out, 0)
        p = [c - d / 2, c + d / 2, c + d / 2, c - d / 2]
        g.add([q + A(0, 0, z) for q, z in zip(p, (z0, z0, z1, z1))], [(0, 1, 2, 3)], A(0, 0, 1, 0, 1, 1, 0, 1).reshape(4, 2), mat=GLOW, cell='lattice')
        g.box((*(c - d / 2 + o * .03)[:2], (z0 + z1) / 2), (.05, .07, z1 - z0), R, color=DARK, faces='xXyY')
        if out[1] >= 0:
            continue
        # raised muntins catch light and give the window relief
        for t in (.36,):
            g.box((*(c + o * .025)[:2], z0 + (z1 - z0) * t), (L, .05, .035), R, color='#a5402f', faces='yYzZ')

def moon_gate(g, y, z0, z1, hw, cz, r):
    """Wall with a circular opening, recessed leaves and a glowing hall beyond."""
    a0 = math.asin((z0 - cz) / r)
    n = 40
    A_ = np.linspace(a0, pi - a0, n + 1)
    inner = np.array([(r * math.cos(t), y, cz + r * math.sin(t)) for t in A_])
    def edge(t):
        c, s = math.cos(t), math.sin(t)
        k = min(hw / abs(c) if abs(c) > 1e-6 else 9e9, ((z1 - cz) if s > 0 else (cz - z0)) / abs(s) if abs(s) > 1e-6 else 9e9)
        return (k * c, y, cz + k * s)
    outer = np.array([edge(t) for t in A_])
    uv = lambda P: np.stack([(P[:, 0] + hw) / (2 * hw), (P[:, 2] - z0) / (z1 - z0)], -1)
    V = np.vstack([inner, outer])
    g.add(V, [(i, i + 1, n + 2 + i, n + 1 + i) for i in range(n)], uv(V), cell='scroll')
    for rr, yy, c in ((.085, 0, '#b04a38'), (.04, -.07, GOLD)):
        g.tube(np.array([((r + .02) * math.cos(t), y + yy, cz + (r + .02) * math.sin(t)) for t in A_]), rr, 6, up=(0, 1, 0), color=c)
    g.loft([inner, inner + A(0, .4, 0)], False, color='#d9853f')
    for s in (-1, 1):
        g.box((s * (r * math.cos(a0) + .02), y - .06, z0 + .13), (.2, .16, .2), cell='gold')
    q = [(-hw, z0), (hw, z0), (hw, z1), (-hw, z1)]
    g.add([(x, y + .95, z) for x, z in q], [(0, 1, 2, 3)], A(0, 0, 1, 0, 1, 1, 0, 1).reshape(4, 2), mat=GLOW, cell='elixir')
    for i, x in enumerate((-.69, -.23, .23, .69)):
        lattice_wall(g, (x - .23, y + (.4 if i in (1, 2) else .33)), (x + .23, y + (.4 if i in (1, 2) else .33)), z0, z1 - .15, 1, (0, -1))

def plaque(g, y, z):
    """Tilted board: indigo field, gilded cloud frame, seal script read right to left."""
    R = rx(-.2)
    w, h = 1.95, 1.02
    T = g.T.copy()
    g.T = T @ np.block([[R, A(0, y, z)[:, None]], [np.zeros((1, 3)), np.ones((1, 1))]])
    g.box((0, 0, 0), (w, .1, h), color='#6d4517', faces='xXYzZ')
    g.box((0, -.0, 0), (w, .11, h), cell='plaque', faces='y')
    a = np.linspace(0, tau, 65)[:-1]
    P = []
    for t in a:
        c, s = math.cos(t), math.sin(t)
        k = 1 / max(abs(c), abs(s)) * (1 + .02 * math.cos(t * 16))
        P.append((c * k * w / 2, -.05, s * k * h / 2))
    P.append(P[0])
    g.tube(P, .055, 5, up=(0, 1, 0), cell='gold', reps=(1, 16), color='#ffe7ab')
    for sx in (-1, 1):
        for sz in (-1, 1):
            g.ball((sx * w * .5, -.06, sz * h * .5), (.12, .07, .12), 10, 5, cell='gold', color='#ffe7ab')
    g.T = T

def lantern(g):
    """Hexagonal palace lantern hanging from its origin."""
    hexa = lambda r, z: (r, z)
    g.tube([(0, 0, 0), (0, 0, -.14)], .012, 5, color=GOLD)
    g.lathe([(.03, -.13), (.06, -.17), (.27, -.23), (.24, -.26)], 6, cell=None, color='#c23b2e')
    g.lathe([(.2, -.26), (.235, -.42), (.2, -.6)], 6, cell='lantern', reps=(6, 1), mat=GLOW)
    g.lathe([(.23, -.6), (.2, -.64), (.08, -.67), (.04, -.7)], 6, color='#c23b2e')
    for k in range(6):
        a = k * tau / 6
        d = A(math.cos(a), math.sin(a), 0)
        g.tube([d * .27 + A(0, 0, -.235), d * .33 + A(0, 0, -.2), d * .34 + A(0, 0, -.15)], [.018, .015, .003], 4, color=GOLD)
        g.tube([d * .205 + A(0, 0, -.26), d * .24 + A(0, 0, -.42), d * .205 + A(0, 0, -.6)], .013, 4, color=GOLD)
        g.tube([d * .3 + A(0, 0, -.22), d * .3 + A(0, 0, -.36)], [.01, .018], 4, color='#d8422f')
    g.lathe([(.035, -.7), (.045, -.74), (.03, -.78), (.05, -.82), (.062, -1.06)], 7, color='#d8422f')

def build():
    g = Geo()
    terrace(g)
    X, D = 4.05, 2.35
    # Ground storey: outer colonnade, inner walls, moon gate
    xs = (-4.05, -3.06, -1.38, 1.38, 3.06, 4.05)
    top = 3.5
    for x in xs:
        for y in (-D, D):
            column(g, x, y, DECK, top, .1)
    for y in (-.8, .8):
        for x in (-X, X):
            column(g, x, y, DECK, top, .1)
    g.box((0, 0, DECK + .02), (2 * X + .5, 2 * D + .5, .06), cell='stone', color='#cfcdc0')
    W, H = 3.3, 1.65
    for sy in (-1, 1):
        for s in (-1, 1):
            lattice_wall(g, (s * 1.38, sy * H), (s * W, sy * H), DECK, top, 5, (0, sy))
    lattice_wall(g, (-1.38, H), (1.38, H), DECK, top, 6, (0, 1))
    for sx in (-1, 1):
        lattice_wall(g, (sx * W, -H), (sx * W, H), DECK, top, 8, (sx, 0))
        for sy in (-1, 1):
            column(g, sx * W, sy * H, DECK, top, .08)
        column(g, sx * 1.38, -H, DECK, top, .08)
    moon_gate(g, -H, DECK, top, 1.38, 2.42, .93)
    beams(g, X, D, top + .02, .26, 5, 3)
    # Gilded sparrow braces where columns meet the beam
    for i, x in enumerate(xs):
        for s in (-1, 1):
            if abs(x + s * .3) < X:
                for y in (-D, D):
                    g.add([(x + s * .08, y, top - .1), (x + s * .55, y, top - .1), (x + s * .3, y, top - .2), (x + s * .08, y, top - .42)], [(0, 1, 2, 3)], A(0, 1, 1, 1, .5, .6, 0, 0).reshape(4, 2), cell='gold')
    surround(g, X, D, top + .15, .675, 1.32)
    g.box((0, 0, 4.1), (2 * X + .3, 2 * D + .3, .06), color='#7a3329', faces='z')
    flying_roof(g, (3.05, 1.45), (5.45, 3.75), 5.6, 4.32, 1.0, .42)
    # Upper storey
    U, E = 2.86, 1.25
    z0, z1 = 5.2, 6.25
    for x in (-2.86, -1.3, 1.3, 2.86):
        for y in (-E, E):
            column(g, x, y, z0, z1, .085)
    g.box((0, 0, 5.62), (2 * U + .4, 2 * E + .4, .16), faces='xXyYZ', color='#5b9c89', cell='tile', reps=9)
    for sy in (-1, 1):
        lattice_wall(g, (-U, sy * (E - .1)), (U, sy * (E - .1)), z0 + .4, z1, 14, (0, sy))
    for sx in (-1, 1):
        lattice_wall(g, (sx * (U - .1), -E), (sx * (U - .1), E), z0 + .4, z1, 6, (sx, 0))
    beams(g, U, E, z1 + .02, .22, 5, 2)
    surround(g, U, E, z1 + .13, .64, 1.2)
    flying_roof(g, (2.35, 1.05), (4.15, 2.6), 7.72, 6.72, .9, .38, beasts=2)
    gable(g, 2.35, 1.05, 2.0, 7.7, 8.85)
    plaque(g, -E - .78, 6.3)
    return g

LANTERNS = [(-2.2, -2.62, 3.36, 1.15), (2.2, -2.62, 3.36, 1.15), (-3.55, -2.62, 3.36, .8), (3.55, -2.62, 3.36, .8)]

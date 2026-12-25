"""Ancient golden osmanthus: twisted fissured trunk, gnarled roots, leaf-by-leaf canopy and blossom clusters."""
from lib import *

BASE = (6.05, -6.85, 0)
NOTCH = A(-.47, -.04, 1.42)

def bark_tube(g, P, r, sides, ridge=.13, twist=2.2, seed=0, reps=(2, 2), cap_=(False, True)):
    k = max(3, sides // 3)
    def bump(u, a):
        q = a + twist * u
        return 1 + ridge * (math.cos(k * q) + .6 * math.sin((k + 2) * q + seed + 5 * u)) + ridge * .45 * math.sin(u * 23 + 3 * a + seed)
    return g.tube(P, r, sides, up=(0, 1, 0), cell='bark', reps=reps, bump=bump, cap=cap_, color='#fff6ea')

def build(mats, root):
    rnd = np.random.default_rng(11)
    g = Geo()
    # Trunk with a carved wound where the axe lands
    P = curve([(.02, 0, -.12), (-.02, .0, .22), (-.15, .02, .75), (-.17, .0, 1.20), (-.03, .03, 1.75), (.26, .05, 2.35), (.30, .02, 2.85), (.10, .0, 3.35), (-.02, .02, 3.75)], 30)
    r = interp(np.linspace(0, 1, 30), [0, .07, .16, .30, .45, .62, .8, 1], [.74, .58, .47, .42, .35, .29, .27, .20])
    n0 = g.n
    bark_tube(g, P, r, 24, .115, 2.4, reps=(4, 3))
    V = g.V[-1]
    d = V - NOTCH
    k = np.exp(-((d[:, 2] / .21) ** 2 + (d[:, 1] / .32) ** 2)) * (d[:, 0] < .35)
    V[:, 0] += .30 * k
    # A felled wedge: pale sapwood faces meeting at a deep seam, inside a torn bark lip
    ys = np.linspace(-1, 1, 11)
    def seam(z, x, jag=0):
        return [NOTCH + A(x * (1 - .75 * y * y) + .035 * y * y, .27 * y, z * (1 - .9 * y * y) - .015 + jag * math.sin(17 * y)) for y in ys]
    for rows, col in (([(.165, .020, .006), (.110, .070, .003), (.060, .115, .002)], '#f7dcab'), ([(.060, .115, .002), (.012, .160, 0)], '#d9a765'), ([(-.012, .160, 0), (-.045, .110, .002)], '#c08a4c'), ([(-.045, .110, .002), (-.095, .015, .006)], '#ecc78f')):
        g.loft(np.array([seam(*r) for r in rows]), False, color=col)
    for (z, x, j), q in (((.165, .020, .006), 1), ((-.095, .015, .006), -1)):
        g.loft(np.array([seam(z + q * .020, x + .035, j), seam(z + q * .010, x - .006, j), seam(z, x, j)]), False, color='#6d4930')
    # Healing sap glows along the seam (animated in the scene)
    h = Geo()
    h.loft(np.array([seam(.022, .150), seam(0, .152), seam(-.022, .150)]), False, mat=GLOW, cell='notch')
    h.build('NoAO_NotchGlow', mats, root, BASE)
    # Surface roots
    for i in range(11):
        b = i * tau / 11 + rnd.uniform(-.2, .2)
        L = rnd.uniform(1.0, 2.0)
        if abs(math.atan2(math.sin(b - pi), math.cos(b - pi))) < .5:
            L = .85  # leave room for Wu Gang's feet
        dr, sd = A(math.cos(b), math.sin(b), 0), A(-math.sin(b), math.cos(b), 0)
        w = rnd.uniform(-.28, .28)
        Q = curve([dr * .30 + A(0, 0, .42), dr * .58 + A(0, 0, .15), dr * (.58 + L * .35) + sd * w + A(0, 0, .075), dr * (.58 + L * .7) - sd * w * .4 + A(0, 0, .05), dr * (.58 + L) + sd * w + A(0, 0, -.08)], 10)
        bark_tube(g, Q, np.linspace(.19, .025, 10), 7, .12, 1.5, i, (1, 1), (False, False))
        if i % 2 and L > 1:
            q = Q[5]
            bark_tube(g, curve([q, q + dr * .25 + sd * .22, q + dr * .5 + sd * .42 + A(0, 0, -.08)], 5), np.linspace(.075, .012, 5), 5, .1, 1, i, (1, 1), (False, False))
    # Limbs reach forward and back, not only across the picture plane
    limbs = [([(.0, 0, 3.55), (-.65, -.15, 3.95), (-1.35, -.35, 3.80), (-2.15, -.45, 3.92)], .19), ([(-.02, .0, 3.65), (-.35, .15, 4.3), (-.75, .1, 4.85), (-.9, .0, 5.2)], .17), ([(.05, .0, 3.45), (.35, -.1, 4.0), (1.0, -.3, 4.25), (1.75, -.35, 4.35)], .18),
             ([(.28, .05, 2.5), (.85, -.25, 2.75), (1.25, -.45, 3.05), (1.85, -.5, 3.05)], .15), ([(.1, .05, 3.3), (.2, .75, 3.8), (.0, 1.45, 4.1)], .16), ([(.0, 0, 3.6), (.2, -.65, 4.1), (.1, -1.25, 4.45)], .14), ([(.3, .05, 2.8), (.8, .6, 3.2), (1.3, 1.1, 3.6)], .13), ([(-.4, .0, 3.8), (-.9, .65, 4.1), (-1.3, 1.0, 4.4)], .12)]
    for i, (pts, r0) in enumerate(limbs):
        Q = curve(pts, 10)
        bark_tube(g, Q, np.linspace(r0, .035, 10), 6, .10, 2, i, (1, 2))
        for t in (4, 7):
            b = rnd.uniform(-1, 1, 3) * A(.5, .5, .2) + A(0, 0, .35)
            bark_tube(g, curve([Q[t], Q[t] + b * .5, Q[t] + b * 1.1], 4), np.linspace(.06, .012, 4), 5, .08, 1, i, (1, 1))
    g.build('OsmanthusWood', mats, root, BASE, sharp=65)

    # Canopy: (centre, radii)
    clumps = [((-.55, -.05, 5.35), (1.10, .95, .62)), ((-1.85, -.35, 4.75), (.85, .80, .55)), ((-2.55, -.45, 3.98), (.90, .75, .52)), ((1.15, -.25, 4.80), (1.10, .90, .62)), ((2.0, -.45, 4.25), (.80, .75, .50)), ((1.75, -.55, 3.30), (1.00, .75, .48)),
              ((.0, 1.35, 4.55), (1.05, .85, .62)), ((.15, -1.15, 4.75), (.95, .75, .50)), ((1.35, 1.05, 3.95), (.85, .80, .52)), ((-1.35, 1.0, 4.70), (.90, .80, .55)), ((.35, .1, 5.55), (.95, .85, .55))]
    f = Geo()
    greens = [srgb(c) for c in ('#3d7a58', '#4f8f63', '#67a46a', '#83b56e', '#9dc478')]
    total = sum(r_[0] * r_[1] for _, r_ in clumps)
    for ci, (c, rr) in enumerate(clumps):
        c, rr = A(*c), A(*rr)
        n = int(390 * rr[0] * rr[1] / total)
        for i in range(n):
            z = 1 - 2 * (i + .5) / n
            b = i * 2.399963
            d = A(math.sqrt(1 - z * z) * math.cos(b), math.sqrt(1 - z * z) * math.sin(b), z)
            q = 1 + .16 * math.sin(3 * b + ci) * math.sin(2 * math.acos(z))
            deep = i % 4 == 0  # every fourth spray sits inside, dark, so the crown has depth
            p = c + rr * d * q * (rnd.uniform(.35, .65) if deep else rnd.uniform(.80, 1.06))
            up = norm(d + rnd.uniform(-.35, .35, 3) + A(0, 0, .25))
            t0 = norm(np.cross(up, rnd.uniform(-1, 1, 3)))
            s0 = np.cross(up, t0)
            tone = float(np.clip(.42 + .40 * d[2] + rnd.uniform(-.25, .25), 0, 1)) * 4
            j = min(int(tone), 3)
            col = greens[j] + (greens[j + 1] - greens[j]) * (tone - j)
            n0 = f.n
            # a rosette of five pointed-oval leaves, each creased along its midrib
            ph = rnd.uniform(0, tau)
            for h_ in range(5):
                b_ = ph + h_ * tau / 5
                t = t0 * math.cos(b_) + s0 * math.sin(b_); s = np.cross(up, t)
                L = rnd.uniform(.28, .38) if deep else rnd.uniform(.22, .33)
                f.add([p, p + t * L * .5 + s * L * .19 + up * .02, p + t * L + up * rnd.uniform(-.09, .05), p + t * L * .5 - s * L * .19 + up * .02], [(0, 1, 2), (0, 2, 3)], A(.5, 0, 1, .5, .5, 1, 0, .5).reshape(4, 2), col * (.42 if deep else rnd.uniform(.88, 1.08)), cell='leaf')
            f.soft_since(n0, d + up * .4)
        # Blossom sprays: clusters of four-petalled osmanthus florets
        m = max(5, int(80 * rr[0] * rr[1] / total))
        for i in range(m):
            z = 1 - 1.75 * (i + .5) / m
            b = i * 2.399963 + ci * 1.3
            d = A(math.sqrt(1 - z * z) * math.cos(b), math.sqrt(1 - z * z) * math.sin(b), z)
            p = c + rr * d * rnd.uniform(.92, 1.06)
            for k in range(8):
                o = rnd.normal(0, .066, 3)
                q = p + o + d * .05
                u_ = norm(d + o * 5)
                t = norm(np.cross(u_, (.3, .2, 1))); s = np.cross(u_, t)
                R_ = rnd.uniform(.036, .054)
                rot = rnd.uniform(0, 1.5)
                e = [q + (t * math.cos(rot + h_ * tau / 5) + s * math.sin(rot + h_ * tau / 5)) * R_ for h_ in range(5)]
                n0 = f.n
                f.add([q + u_ * R_ * .55] + e, [(0, h_ + 1, (h_ + 1) % 5 + 1) for h_ in range(5)], np.array([(.5, .95)] + [(.5, .25 + .3 * (h_ % 2)) for h_ in range(5)]), srgb('#ffffff') * rnd.uniform(.85, 1.0), cell='flower')
                f.soft_since(n0, u_)
    f.build('NoAO_OsmanthusCanopy', mats, root, BASE, sharp=180)

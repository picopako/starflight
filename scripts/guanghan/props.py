"""Lore stele, floating welcome scroll, sculpted wood chips and an osmanthus petal."""
from lib import *

def build(mats, root):
    g = Geo()
    S = '#cfd6cf'
    # Stele on a lotus plinth with a coiled-cloud crown
    g.box((0, 0, .09), (1.75, .72, .18), color=S, cell='terrace', faces='xXyY', reps=3); g.box((0, 0, .09), (1.75, .72, .18), color='#e6e3d6', faces='Z')
    g.box((0, 0, .26), (1.52, .54, .17), color='#f2efe4', cell='terrace', faces='xXyY', reps=3); g.box((0, 0, .26), (1.52, .54, .17), color='#e6e3d6', faces='Z')
    g.box((0, 0, 1.24), (1.34, .22, 1.80), color='#8fa39c', cell='stone', faces='xXyYZ')
    q = [(-.60, -.121, .40), (.60, -.121, .40), (.60, -.121, 1.92), (-.60, -.121, 1.92)]
    g.add(q, [(0, 1, 2, 3)], A(0, 0, 1, 0, 1, 1, 0, 1).reshape(4, 2), cell='stele')
    fr = [(-.625, -.125, .375), (.625, -.125, .375), (.625, -.125, 1.945), (-.625, -.125, 1.945), (-.625, -.125, .375)]
    for a, b in zip(fr, fr[1:]):
        g.tube([a, b], .026, 6, cell='gold', reps=(1, 6), color='#ffe3a0', cap=(True, True))
    R = curve([(-.74, 0, 2.02), (-.78, 0, 2.20), (-.60, 0, 2.38), (-.30, 0, 2.44), (0, 0, 2.52), (.30, 0, 2.44), (.60, 0, 2.38), (.78, 0, 2.20), (.74, 0, 2.02)], 21)
    front_, back_ = R + A(0, -.15, 0), R + A(0, .15, 0)
    g.loft([front_, back_], False, color='#b9c6bf', cell='stone')
    for y, V in ((-.15, front_), (.15, back_)):
        g.add(np.vstack([[(0, y, 2.02)], V]), [(0, i, i + 1) for i in range(1, 21)], color='#9fb0a8')
    g.box((0, 0, 2.05), (1.56, .32, .07), color='#e0b257')
    for x in (-1, 1):
        u = np.linspace(0, 1, 20)
        for cx, cz, r0 in ((.42, 2.21, .13), (.14, 2.27, .10)):
            g.tube([(x * (cx + r0 * (1 - .8 * t) * math.cos(t * 9)), -.165, cz + r0 * (1 - .8 * t) * math.sin(t * 9)) for t in u], .017, 5, color='#f0cd7c')
    g.build('Stele', mats, root, (-6.05, -6.35, 0), (0, 0, .30))

    # Hand scroll: curved silk, jade rollers, tassels
    s = Geo()
    n = 17
    x = np.linspace(-.92, .92, n)
    for y, cell in ((0, 'welcome'), (.012, None)):
        R = [np.stack([x, y - .07 * np.cos(x * 1.7) + .015 * np.sin(x * 6), np.full(n, z)], 1) for z in (.36, .12, -.12, -.36)]
        s.loft(R, False, cell=cell, color='#ffffff' if cell else '#d8c08a')
    for e in (-1, 1):
        c = A(e * .95, -.005, 0)
        s.tube([c + A(0, 0, -.40), c + A(0, 0, .40)], .042, 10, color='#8fc6ab', cap=(True, True))
        for z in (-1, 1):
            s.tube([c + A(0, 0, z * .40), c + A(0, 0, z * .43), c + A(0, 0, z * .47), c + A(0, 0, z * .49)], [.052, .052, .034, .004], 10, color='#f0c76a')
        s.tube([c + A(0, 0, -.49), c + A(0, 0, -.58), c + A(0, 0, -.60), c + A(0, 0, -.80)], [.006, .008, .022, .032], 7, color='#cf4a3c', w=None)
    s.build('NoAO_WelcomeScroll', mats, root, (-3.75, -6.10, 1.96), (0, 0, .16))

    # Four different splinters: split along the grain, with torn ends
    rnd = np.random.default_rng(3)
    for k in range(4):
        c = Geo()
        L, w, t = [(.22, .034, .012), (.15, .050, .016), (.28, .022, .010), (.11, .044, .024)][k]
        rows = []
        for i, u in enumerate(np.linspace(-1, 1, 6)):
            e = (1 - abs(u) ** 1.7) + .05
            bow = .006 * u * u
            rows.append([(u * L / 2 + rnd.uniform(-.008, .008), sx * w / 2 * e * rnd.uniform(.75, 1.2), sz * t / 2 * e * rnd.uniform(.7, 1.3) + bow) for sx, sz in ((-1, -1), (1, -1), (1.1, .2), (.3, 1), (-1, .8))])
        c.loft(rows, True, (True, True), color=['#f6dcae', '#eec58b', '#fbe9c6', '#8f6642'][k])
        c.build(f'NoAO_Chip_{k}', mats, root, (0, 0, -30), sharp=25)
    p = Geo()
    v = np.linspace(-1, 1, 4)
    p.loft([[(.034 * u * (1 - .6 * abs(w_) ** 2), .05 * w_, .014 * (u * u + w_ * w_)) for u in v] for w_ in (-1, -.2, .5, 1)], False, cell='flower', color='#fff3cf')
    p.build('NoAO_Petal', mats, root, (0, 0, -30))

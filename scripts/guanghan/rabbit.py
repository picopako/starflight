"""Jade Rabbit pounding elixir: fluffy sculpt, glossy ruby eyes, lotus mortar and gilded pestle."""
from lib import *

FUR, PINK, GOLD = '#fffdf9', '#f7b7ab', '#f3cb6c'
HC = A(0, -.07, .60)
EYE = (.081, -.198, .604)

def head_sdf(P):
    m = np.c_[np.abs(P[:, 0]), P[:, 1:]]
    d = join(.05, ell(P, HC + A(0, .01, .015), (.158, .145, .145)), ell(m, (.088, -.125, .542), (.082, .075, .068)))
    d = join(.04, d, ell(P, (0, -.195, .553), (.066, .055, .046)))
    d = join(.03, d, ell(P, (0, -.17, .505), (.055, .05, .03)))
    for x in (-1, 1):
        for k in range(4):
            d = clump(P, .010, d, (x * (.140 - .008 * abs(k - 1)), -.110 + .012 * k, .500 + .026 * k), (x, -.15, -.65 + k * .12), .062, .024)
    for k in range(5):
        d = clump(P, .010, d, ((k - 2) * .020, -.095 + .012 * (k % 2), .738 - .003 * (k - 2) ** 2), ((k - 2) * .34, -.55, .75), .055, .017)
    return d + .0016 * np.sin(np.arctan2(P[:, 0], P[:, 2] - .55) * 34 + P[:, 1] * 30) * smooth(P[:, 1], -.16, -.08)

def tail_sdf(P):
    d = ell(P, (0, .245, .170), (.066, .062, .078))
    for k in range(13):
        a, b = k * 2.4, 1 - 1.6 * (k + .5) / 13
        r_ = math.sqrt(1 - b * b)
        v = A(r_ * math.cos(a), .25 + r_ * math.sin(a) * .8, b + .35)
        d = clump(P, .016, d, A(0, .245, .170) + norm(v) * A(.045, .045, .058), v, .052, .030)
    return d

def body_sdf(P):
    m = np.c_[np.abs(P[:, 0]), P[:, 1:]]
    d = join(.07, ell(P, (0, .055, .225), (.165, .165, .215)), ell(P, (0, -.055, .345), (.118, .10, .125)), cap(P, (0, -.03, .38), (0, -.05, .50), .085))
    d = join(.035, d, ell(m, (.128, -.005, .135), (.078, .145, .125)))
    for k in range(9):
        a = (k - 4) / 4
        d = clump(P, .014, d, (a * .085, -.140 + .055 * a * a, .400 - .030 * (k % 3)), (a * .8, -.7, -.9), .060, .026)
    d = d + .0020 * np.sin(np.arctan2(P[:, 0], P[:, 1] - .05) * 26 + P[:, 2] * 40) * smooth(P[:, 2], .08, .16)
    for t in (-1, 1):
        d = cut(.008, d, cap(m, (.135 + t * .016, -.285, .070), (.135 + t * .016, -.300, .020), .0045))
    return join(.022, d, cap(m, (.125, -.09, .036), (.135, -.255, .036), .040, .043))

rnd_ = np.random.default_rng(4)
def clump(P, k, d, p, v, L, r):
    v = norm(v); p = A(*p)
    q = p + v * L * .55 + A(0, 0, -.12 * L)
    return join(k, d, cap(P, p - v * r, q, r, r * .62), cap(P, q, p + v * L + A(0, 0, -.30 * L), r * .60, .002))

def tuft(g, p, d, L, r, w, bend=(0, 0, -.25), col=FUR):
    d = norm(d)
    n0 = g.n
    P = [A(*p) - d * r, A(*p) + d * L * .35 + A(*bend) * L * .15, A(*p) + d * L * .75 + A(*bend) * L * .6]
    g.tube(curve(P, 4), [r * 1.05, r, r * .62, .001], 5, cell='fur', color=col, w=w)
    g.soft_since(n0, d + A(0, -.3, .5))

def build(mats, root):
    top, tip = A(-.225, -.375, .71), A(-.150, -.480, .205)
    at = lambda z: tip + (top - tip) * (z - tip[2]) / (top - tip)[2]
    H = {'R': at(.405) + A(-.038, .012, 0), 'L': at(.475) + A(.040, .012, 0)}
    SH = {'R': A(-.112, -.105, .405), 'L': A(.112, -.105, .405)}
    EL = {'R': A(-.205, -.225, .335), 'L': A(.085, -.265, .355)}
    ax = norm(top - tip)
    bones = [('root', None, (0, .05, 0), (0, .05, .15), True), ('body', 'root', (0, .06, .15), (0, -.02, .38), True), ('neck', 'body', (0, -.02, .38), (0, -.05, .49), True), ('head', 'neck', (0, -.05, .49), (0, -.06, .74), True),
             ('tail', 'root', (0, .20, .15), (0, .30, .19), True), ('bell', 'neck', (0, -.15, .455), (0, -.16, .39), True), ('pestle', 'root', tip, tip + ax * .3, True)]
    for s, x in (('R', -1), ('L', 1)):
        e = [A(x * .062, -.05, .725), A(x * (.09 if x < 0 else .13), -.03, .88), A(x * (.105 if x < 0 else .215), -.02, 1.03)]
        bones += [(f'ear1.{s}', 'head', e[0], e[1], True), (f'ear2.{s}', f'ear1.{s}', e[1], e[2], True), (f'armU.{s}', 'body', SH[s], EL[s], True), (f'armF.{s}', f'armU.{s}', EL[s], H[s], True),
                  (f'grip.{s}', 'pestle', H[s], H[s] + A(0, 0, .05), False), (f'pole.{s}', 'body', EL[s] + A(x * .3, -.05, -.25), EL[s] + A(x * .3, -.05, -.2), False)]
    arm = armature('JadeRabbit', bones, root, (1.35, -6.55, 0), (0, 0, -.42), 1.42)
    g = Geo()
    fuv = lambda V: np.stack([.5 + np.arctan2(V[:, 0], -V[:, 1]) / tau * .96, np.clip(V[:, 2] / 1.0, 0, 1)], -1)
    def shade(V):
        c = np.tile(srgb(FUR), (len(V), 1))
        for s in (-1, 1):
            k = np.exp(-(((V - A(s * .135, -.185, .545)) / A(.035, .05, .026)) ** 2).sum(1))[:, None]
            c = c * (1 - .6 * k) + srgb('#f9b3a6') * .6 * k
        return c * (1 - .10 * np.clip(.5 - V[:, 2:] * 1.2, 0, 1) * A(.5, .8, 1.1))
    V = g.sculpt(head_sdf, (-.24, -.29, .40), (.24, .13, .83), .0075, 1450, shade, 'fur', fuv, w='head', relax=1)
    g.soften(V, HC + A(0, 0, -.02), (1, 1, 1))
    bw = bone_weights({'root': ((0, .08, 0), (0, .08, .15), 1.1), 'body': ((0, .06, .2), (0, -.02, .38), 1.), 'neck': ((0, -.02, .40), (0, -.05, .5), .7)})
    foot = lambda V: [{'root': 1.} if z < .11 or abs(x) > .15 else d for (x, y, z), d in zip(V, bw(V))]
    g.sculpt(body_sdf, (-.24, -.34, -.03), (.24, .25, .53), .0085, 960, shade, 'fur', fuv, w=foot, relax=1)
    g.sculpt(tail_sdf, (-.15, .10, .02), (.15, .40, .36), .0085, 360, FUR, 'fur', fuv, w='tail', relax=1)
    # Ears: rolled petals with a soft pink lining
    for s, x in (('R', -1), ('L', 1)):
        P = curve([bones_ for bones_ in ([(x * .062, -.05, .715), (x * .09, -.03, .88), (x * .105, -.02, 1.03)] if x < 0 else [(.062, -.05, .715), (.13, -.03, .88), (.215, -.02, 1.03)])], 17)
        u = np.linspace(0, 1, 17)
        W = .060 * np.interp(u, [0, .25, .6, .85, .97, 1], [.62, .9, 1, .80, .42, .10])
        T = norm(np.gradient(P, axis=0))
        F = norm(np.array([[x * -.10, -1, .1]]) - T * (T @ A(x * -.10, -1, .1))[:, None])
        S = np.cross(T, F)
        def ew(V, n):
            return [{'head': float(1 - smooth(u[i // n], 0, .12)), f'ear1.{s}': float(smooth(u[i // n], 0, .12) * (1 - smooth(u[i // n], .4, .65))), f'ear2.{s}': float(smooth(u[i // n], .4, .65))} for i in range(len(V))]
        a = np.arange(14) * tau / 14
        prof = np.stack([np.cos(a), np.where(np.sin(a) > 0, .10 * np.sin(a) - .16 * (1 - np.cos(a) ** 2), .52 * np.sin(a))], 1)
        R = P[:, None] + W[:, None, None] * (prof[None, :, :1] * S[:, None] + prof[None, :, 1:] * F[:, None])
        n0 = g.n
        g.loft(R, True, (True, True), cell='fur', color=FUR, w=lambda V: ew(V, 14))
        for i in range(17):
            for j in range(14):
                g.N[n0 + i * 14 + j] = tuple(norm(S[i] * prof[j, 0] + F[i] * (prof[j, 1] * 1.6 + .02)))
        q = np.linspace(-1, 1, 7)
        R = P[1:-1, None] + W[1:-1, None, None] * (q[None, :, None] * np.linspace(.78, .30, 15)[:, None, None] * S[1:-1, None] + (-.055 * (1 - q ** 2) - .015)[None, :, None] * F[1:-1, None] + .075 * F[1:-1, None])
        c = [srgb(PINK) + (srgb('#fff1ea') - srgb(PINK)) * float(smooth(t, .1, 1.6)) for t in np.linspace(-1, 1.6, 15)]
        g.loft(R, False, color=np.clip(c, 0, 1), cell='fur', w=lambda V: [ew(np.zeros((17 * 7, 3)), 7)[i + 7] for i in range(len(V))])
    # Eyes: domed, glossy, iris painted front-on
    for x in (-1, 1):
        R = rz(x * .52) @ rx(.02)
        c = A(x * EYE[0], front(head_sdf, x * EYE[0], EYE[2], -.30, -.05) + .012, EYE[2])
        th = np.linspace(0, .5 * pi, 7)[1:]
        ring = [[c + R @ A(.0420 * math.sin(t) * math.cos(b), -.0185 * math.cos(t), .0510 * math.sin(t) * math.sin(b)) for b in np.arange(18) * tau / 18] for t in th]
        V = np.vstack([[c + R @ A(0, -.0185, 0)], np.reshape(ring, (-1, 3))])
        L = (V - c) @ R
        F = [(0, 1 + j, 1 + (j + 1) % 18) for j in range(18)] + [(1 + i * 18 + j, 1 + i * 18 + (j + 1) % 18, 1 + (i + 1) * 18 + (j + 1) % 18, 1 + (i + 1) * 18 + j) for i in range(5) for j in range(18)]
        g.add(V, F, np.stack([.5 + L[:, 0] / .085, .5 + L[:, 2] / .103], -1), cell='eye', w='head')
        for i in range(len(V)):
            g.N[g.n - len(V) + i] = tuple(norm(R @ (L[i] / A(.0420, .0185, .0510) ** 2) + 1e-6))
        t = np.linspace(.12 * pi, .92 * pi, 12)
        g.tube([c + R @ A(x * .0440 * math.cos(b), -.005, .0535 * math.sin(b)) for b in t], interp(t, [t[0], 1.5, t[-1]], [.0012, .0040, .0012]), 5, color='#4a2024', w='head')
        for k in range(2):
            b = .12 * pi + k * .24
            p = c + R @ A(x * .0435 * math.cos(b), -.005, .0530 * math.sin(b))
            g.tube([p, p + R @ A(x * .016, -.004, .009 + .004 * k)], [.0026, .0004], 4, color='#4a2024', w='head')
        bp = [(x * (EYE[0] + o), EYE[2] + h) for o, h in ((-.020, .074), (.0, .080), (.020, .074))]
        g.tube([(px, front(head_sdf, px, pz, -.30, -.02) - .001, pz) for px, pz in bp], [.0010, .0028, .0010], 5, color='#dcbcae', w='head')
    # Nose and smile
    g.ball((0, -.2515, .572), (.0155, .010, .0105), 10, 6, color='#ef8f8a', w='head')
    yy = lambda x, z: front(head_sdf, x, z, -.30, -.05) - .0015
    g.tube([(0, yy(0, .562) - .001, .562), (0, yy(0, .545), .545)], .0024, 4, color='#8a4a45', w='head')
    for x in (-1, 1):
        g.tube([(x * u_, yy(x * u_, z), z) for u_, z in ((0, .545), (.010, .536), (.022, .535), (.034, .543))], [.0026, .0028, .0026, .0008], 5, color='#8a4a45', w='head')
    # Arms and paws gripping the pestle
    for s, x in (('R', -1), ('L', 1)):
        S, E, W = SH[s], EL[s], H[s]
        aw = bone_weights({'body': (S + A(-x * .06, .03, 0), S, .8), f'armU.{s}': (S, E, 1.), f'armF.{s}': (E, W, 1.)}, 5)
        ps = W + ax * 0
        inward = norm(A(-x, 0, 0))
        def arm_sdf(P):
            d = join(.02, cap(P, S * A(.70, .55, 1), S, .060, .056), cap(P, S, E, .054, .044), cap(P, E, W + A(x * .012, .012, 0), .043, .036))
            for j in (-1, 0, 1):
                k0 = ps + ax * .025 * j + A(x * .004, -.020, 0)
                d = join(.0045, d, cap(P, k0, k0 + A(-x * .046, -.026, 0), .0165, .0145))
            return d
        lo, hi = np.minimum(np.minimum(S, E), W) - .08, np.maximum(np.maximum(S, E), W) + .08
        g.sculpt(arm_sdf, lo, hi, .0065, 480, shade, 'fur', fuv, w=aw)

    # Silk collar and bell
    a = np.arange(20) * tau / 20
    ring = [np.stack([rr * np.cos(a) * (1 + .03 * np.sin(5 * a)), rr * .98 * np.sin(a) - .045 - (z - .47) * .3, z + .012 * np.cos(a * 2) - .02 * np.sin(-a)], 1) for rr, z in ((.098, .497), (.116, .488), (.121, .470), (.114, .452), (.098, .446))]
    g.loft(ring, True, color=[srgb(q) for q in ('#a82a26', '#d8423a', '#cf3a33', '#d8423a', '#9c2422')], cell='weave', reps=(4, 1), w='neck')
    c = A(.02, -.196, .412)
    g.ball(c, .034, 12, 7, color='#ffd772', w='bell')
    g.lathe([(.0345, -.004), (.0365, 0), (.0345, .004)], 12, c, color='#c98d2c', w='bell')
    g.ball(c + A(0, -.022, -.016), (.0055, .008, .0055), 6, 4, color='#4a2a10', w='bell')
    g.tube([c + A(-.012, 0, .026), c + A(0, 0, .044), c + A(.012, 0, .026)], .0045, 5, color='#e0aa44', w='bell')
    # Pestle
    L = np.linalg.norm(top - tip)
    prof = [(0, .030), (.02, .036), (.08, .037), (.14, .031), (.155, .036), (.17, .024), (.36, .019), (.375, .026), (.39, .019), (.40, .026), (.425, .036), (.455, .034), (.475, .012), (.482, .001)]
    g.tube([tip + ax * L * q / .482 for q, _ in prof], [r_ for _, r_ in prof], 14, color=[srgb('#e0aa44'), srgb('#f3cb6c'), srgb('#ffe08e'), srgb('#f3cb6c')] + [srgb(q) for q in ('#c98f35', '#f3cb6c', '#f3cb6c', '#c98f35', '#ffe08e', '#c98f35', '#f3cb6c', '#ffe08e', '#e0aa44', '#e0aa44')], w='pestle', cap=(True, False))
    g.build('JadeRabbit_Body', mats, arm=arm, sharp=58)

    # Mortar: carved jade lotus bowl with an elixir pool
    m = Geo()
    c = A(-.150, -.510, 0)
    n = 40
    for prof, cell, reps in (([(.150, 0), (.155, .018), (.135, .034), (.105, .050), (.100, .062)], None, (1, 1)),):
        m.lathe(prof, n, c, color=[srgb(q) for q in ('#7fb79c', '#a9dcc2', '#8fc6ab', '#79ae94', '#8fc6ab')])
    bowl = [(.100, .062), (.165, .092), (.205, .145), (.222, .210), (.224, .275), (.228, .300)]
    rr = np.array([r_ for r_, _ in bowl]); zz = np.array([z for _, z in bowl])
    t = np.linspace(0, 1, 10)
    R = np.stack([np.interp(t, np.linspace(0, 1, 6), rr), np.interp(t, np.linspace(0, 1, 6), zz)], 1)[::-1]
    a = np.arange(n) * tau / n
    # lotus petals swell out of the lower bowl in low relief
    pet = lambda r_, z: r_ * (1 + .055 * np.abs(np.cos(a * 4)) ** .6 * smooth(z, .066, .10) * (1 - smooth(z, .15, .215)))
    m.loft(np.array([np.stack([pet(r_, z) * np.cos(a), pet(r_, z) * np.sin(a), np.full(n, z)], 1) for r_, z in R]) + c, True, cell='mortar', reps=(1, 1), color='#ffffff')
    m.lathe([(.228, .300), (.240, .306), (.242, .322), (.230, .332), (.200, .328), (.190, .300)], 32, c, color=[srgb(q) for q in ('#e6bd5c', '#b5e6cd', '#c9f2dc', '#c9f2dc', '#9ed3b8', '#7fb79c')])

    m.lathe([(.196, .306), (.10, .312), (.004, .318)], 20, c, color='#ffffff', mat=GLOW, w=None)
    k0 = m.n
    disc = [c + A(.193 * math.cos(b), .193 * math.sin(b), .314) for b in np.arange(20) * tau / 20]
    m.add(disc + [c + A(0, 0, .326)], [(j, (j + 1) % 20, 20) for j in range(20)], np.array([(.5 + .5 * math.cos(b), .5 + .5 * math.sin(b)) for b in np.arange(20) * tau / 20] + [(.5, .5)]), mat=GLOW, cell='elixir')
    e = bpy.data.objects.new('Elixir', None); bpy.context.collection.objects.link(e); e.parent = arm; e.location = c + A(0, 0, .34)
    ob = m.build('Mortar', mats, root, (1.35, -6.55, 0), (0, 0, -.42), 1.42)

    for s in 'RL':
        ik(arm, f'armF.{s}', f'grip.{s}', f'pole.{s}')
    X, Y, Z, o = (1, 0, 0), (0, 1, 0), (0, 0, 1), (0, 0, 0)
    def pose(t):
        # two strokes per loop: slow lift, quick drop, tiny bounce
        u = (t * 2) % 1
        lift = float(smooth(u, .08, .58) * (1 - smooth(u, .60, .76)))
        hit = float(np.exp(-((u - .80) / .06) ** 2))
        w = t * tau
        d = {'pestle': (tuple(ax * (.085 * lift - .004)), [(Z, .05 * math.sin(w)), (X, .03 * lift)]), 'body': (o, [(X, .07 * (1 - lift) - .02)]), 'neck': (o, [(X, -.03 + .03 * lift)]),
             'head': (o, [(X, .07 * (1 - lift) + .05 * hit), (Z, .10 + .05 * math.sin(w)), (Y, .03 * math.sin(w))]), 'tail': (o, [(X, .15 * hit), (Z, .12 * math.sin(2 * w))]), 'bell': (o, [(X, .25 * hit - .05), (Y, .18 * math.sin(2 * w + 1))])}
        for s, x in (('R', -1), ('L', 1)):
            d[f'ear1.{s}'] = (o, [(X, .10 * hit - .05 * lift), (Y, x * .03 * math.sin(w))])
            d[f'ear2.{s}'] = (o, [(X, .22 * hit - .12 * lift), (Y, x * .06 * math.sin(w - .8))])
        return d
    animate(arm, 'JadeRabbit_Pound', 72, pose, 2)

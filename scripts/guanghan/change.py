"""Chang'e: Tang ruqun, open robe with wide sleeves, feixian twin-loop updo and drifting silk."""
from lib import *

SKIN, AQUA, HAIR, GOLD = '#fbe4d3', '#f2fffa', '#ffffff', '#f0c76a'
CHIN = A(0, 0, 1.374)

def head_sdf(P):
    q = P - CHIN
    d = join(.035, ell(q, (0, .012, .155), (.084, .098, .098)), ell(q, (0, -.020, .092), (.066, .074, .084)), ell(q, (0, -.050, .022), (.022, .027, .023)))
    m = np.c_[np.abs(q[:, 0]), q[:, 1:]]
    d = join(.022, d, ell(m, (.028, -.058, .066), (.029, .024, .030)))
    d = cut(.022, d, ell(m, (.038, -.114, .100), (.022, .013, .013)))
    d = join(.010, d, cap(q, (0, -.088, .092), (0, -.1025, .0745), .0026, .0050))
    d = join(.006, d, ell(q, (0, -.0855, .046), (.013, .008, .0065)))
    return join(.008, d, ell(m, (.081, .006, .092), (.012, .018, .028)))

ARMS = {'R': (A(-.140, .008, 1.290), A(-.285, -.03, 1.105), A(-.430, -.16, 1.010)),
        'L': (A(.140, .008, 1.290), A(.235, -.03, 1.075), A(.055, -.205, 1.060))}

def torso_sdf(P):
    m = np.c_[np.abs(P[:, 0]), P[:, 1:]]
    d = join(.05, ell(P, (0, .008, 1.20), (.092, .066, .13)), cap(P, (-.122, .008, 1.290), (.122, .008, 1.290), .043))
    d = join(.03, d, ell(m, (.040, -.040, 1.232), (.044, .042, .042)))

    d = join(.03, d, np.minimum(cap(P, *[ARMS['R'][i] for i in (0, 1)], .047, .056), cap(P, *[ARMS['L'][i] for i in (0, 1)], .047, .056)))
    return join(.05, d, cap(P, (0, .01, 1.15), (0, .01, 1.0), .078, .082))

def sleeve(g, s, r0, r1, drop, cut_u, cell, color, border=None, w=None, rows=11, n=18, start=0):
    S, E, W = ARMS[s]
    P = curve([S + A(0, 0, .0), (S + E) / 2 + A(0, 0, .004), E, (E + W) / 2, W], 40)
    U = np.linspace(start, cut_u, rows)
    idx = U * 39
    C = np.stack([np.interp(idx, np.arange(40), P[:, k]) for k in range(3)], 1)
    T = norm(np.gradient(C, axis=0))
    a = np.arange(n) * tau / n
    R, info = [], []
    for i, u in enumerate(U):
        flat = norm(T[i] * A(1, 1, .0) + A(0, 0, 0))
        side = np.cross(flat, A(0, 0, 1))
        k = float(np.clip(u, 0, 1) ** .9)
        r = (r0 + (r1 - r0) * k) * (.45 + .55 * float(smooth(u, start, start + .28)) if start < .5 else 1)
        D = r + drop * k ** 1.1 * (1 - .22 * float(smooth(u, .78, .95)))
        ring = []
        for t in a:
            v = math.cos(t)
            depth = max(0, -v)
            x = math.sin(t) * r * (1 - .22 * depth * k) * (1 + .16 * k * math.sin(5 * t + 5 * u))
            z = v * (r * .95 if v > 0 else D)
            back = -depth ** 2 * D * .16 + .05 * k * math.sin(depth * 6 + u * 4) * depth
            ring.append(C[i] + side * x + A(0, 0, z) + flat * back)
        R.append(ring)
    R = np.array(R)
    def wt(V):
        out = []
        for i in range(rows):
            u = U[i]
            f = float(smooth(u, .38, .62))
            c = float(smooth(u, 0, .12))
            for t in a:
                h = max(0, -math.cos(t)) * float(smooth(u, .3, .9))
                base = {'chest': (1 - c) * .8, f'armU.{s}': (1 - f) * (.2 + .8 * c), f'armF.{s}': f}
                d = {b: v * (1 - h * .85) for b, v in base.items()}
                d[f'sleeve.{s}'] = h * .85
                out.append(d)
        return out
    g.loft(R, True, cell=cell, reps=(1, 1), color=color, w=wt)
    if border:
        last, prev = R[-1], R[-2]
        d = norm(last - prev)
        ww = wt(None)[-n:]
        ringw = lambda V: ww + ww
        g.loft([last - d * .034 + norm(last - C[-1]) * .003, last + d * .004 + norm(last - C[-1]) * .003], True, cell=border, color='#ffffff', w=ringw)

def build(mats, root):
    bones = [('root', None, (0, 0, 0), (0, 0, .2), True), ('hips', 'root', (0, .01, .85), (0, .01, 1.02), True), ('spine', 'hips', (0, .01, 1.02), (0, .01, 1.17), True),
             ('chest', 'spine', (0, .01, 1.17), (0, .01, 1.33), True), ('neck', 'chest', (0, .01, 1.33), (0, .005, 1.41), True), ('head', 'neck', (0, .005, 1.41), (0, .005, 1.65), True),
             ('hair1', 'head', (0, .10, 1.46), (0, .13, 1.22), True), ('hair2', 'hair1', (0, .13, 1.22), (.04, .16, .95), True), ('lockL', 'head', (.085, -.03, 1.44), (.08, -.13, 1.1), True), ('lockR', 'head', (-.082, -.03, 1.44), (-.08, -.06, 1.28), True),
             ('drop', 'head', (.10, -.02, 1.56), (.10, -.02, 1.46), True), ('skirtF', 'hips', (0, -.12, 1.0), (0, -.26, .05), True), ('skirtB', 'hips', (0, .12, 1.0), (0, .28, .05), True), ('tie', 'hips', (0, -.13, 1.17), (0, -.25, .5), True)]
    for s, (S, E, W) in ARMS.items():
        bones += [(f'armU.{s}', 'chest', S, E, True), (f'armF.{s}', f'armU.{s}', E, W, True), (f'hand.{s}', f'armF.{s}', W, W + norm(W - E) * .08, True), (f'sleeve.{s}', f'armF.{s}', (E + W * 2) / 3, (E + W * 2) / 3 - A(0, 0, .4), True)]
    NB, NS = 13, 111
    RP = [(-.62, .0, .20), (-.55, .10, .42), (-.42, .17, .64), (-.31, .16, .86), (-.25, .13, 1.06), (-.30, .19, 1.20), (-.20, .25, 1.28), (0, .255, 1.24), (.20, .25, 1.31), (.37, .17, 1.35), (.41, .05, 1.27), (.33, -.07, 1.19), (.33, -.19, 1.08), (.39, -.18, .88), (.42, -.08, .64), (.54, -.06, .40), (.64, -.12, .18)]
    path = curve(RP, NS)

    rb = [path[int(i * (NS - 1) / (NB - 1))] for i in range(NB)]
    for i, p in enumerate(rb):
        bones.append((f'silk{i}', 'chest', p, p + A(0, 0, .06), True))
    arm = armature('ChangE', bones, root, (-1.86, -4.80, .5), (0, 0, .16), 1.24)
    g = Geo()

    # Head: sculpted face, features painted straight on. Slightly enlarged about the neck.
    k = 1.07
    g.T = np.block([[np.eye(3) * k, ((1 - k) * (CHIN + A(0, .01, .02)))[:, None]], [np.zeros((1, 3)), np.ones((1, 1))]])
    fuv = lambda V: np.stack([.5 + V[:, 0] / .22, (V[:, 2] - CHIN[2] + .02) / .22], -1)
    neck_w = lambda V: [{'head': float(smooth(z, 1.36, 1.405)), 'neck': float(1 - smooth(z, 1.36, 1.405))} for z in V[:, 2]]
    V = g.sculpt(head_sdf, CHIN + A(-.11, -.13, -.03), CHIN + A(.11, .13, .27), .0052, 1300, '#ffffff', 'faceC', fuv, w='head')
    g.soften(V, CHIN + A(0, .03, .09), (.8, 1, 1.15))
    # Combed hair: centre part, strands sweeping back and gathering behind the ears
    def flow(q):
        y, z = q[:, 1] - .060, q[:, 2] - .050
        return np.arctan2(z, -y), np.hypot(y, z)
    def face(q):
        ear = ell(np.c_[np.abs(q[:, 0]), q[:, 1:]], (.086, .004, .088), (.022, .026, .040))
        return join(.02, ell(np.c_[q[:, 0] * (1 + 1.2 * np.maximum(0, q[:, 2] - .10)), q[:, 1:]], (0, -.108, .072), (.0765, .097, .097)), ear)
    swept_hair(g, head_sdf, CHIN, flow, face, .0125, 26, .0050, (-.12, -.14, -.02), (.12, .15, .29), 'head', 1250, part=.0028)
    O = CHIN + A(0, .0, .13)
    def scalp(x, y, z, h=.004):
        """Push a direction out to just above the head surface."""
        d = norm(A(x, y, z)); t = np.linspace(.03, .2, 120)
        k = int(np.argmax(head_sdf(O + d * t[:, None]) > 0))
        return O + d * (t[k] + .010 + h)
    for k in range(7):
        a = (k - 3) * .33
        lock(g, [scalp(math.sin(a) * .5, .15 + .2 * abs(k - 3) * .1, 1.0, .004), scalp(math.sin(a) * .9, .8, .55, .008), scalp(math.sin(a) * .85, 1, -.1, .008), scalp(math.sin(a) * .5, .9, -.62, .002)], .05, 'head', 9, .24, O, taper=(.4, 1, 1, .5), sides=5)
    # Feixian updo: a coiled base and two upright loops
    top = CHIN + A(0, .022, .252)
    g.tube(np.array([top + A(.036 * math.cos(t), .034 * math.sin(t), .004 + .009 * t / pi) for t in np.linspace(0, 3.2 * pi, 26)]), interp(np.linspace(0, 1, 26), [0, .1, .8, 1], [.010, .016, .014, .006]), 6, cell='hair', reps=(1, 3), w='head')
    for sx, cx, hw, hh, lean in ((-1, -.044, .040, .054, -.34), (1, .050, .046, .058, .46)):
        for off, rr in ((0, .0190),):
            t = np.linspace(-.5 * pi + .1, 1.5 * pi - .1, 28)
            L = np.stack([hw * np.cos(t) * (1 + .15 * np.sin(t)), np.full(28, off) + .006 * np.sin(2 * t), hh * np.sin(t) + hh + .012], 1) @ ry(lean).T
            g.tube(L + top + A(cx * .5, 0, 0), rr * (.62 + .50 * np.sin((t + .5 * pi) / 2)), 9, up=(0, 1, 0), flat=.85, cell='hair', w='head', bump=lambda u, q: 1 + .12 * math.cos(3 * q + 9 * u))
        g.lathe([(.016, -.006), (.0185, 0), (.016, .006)], 8, top + A(cx * .5, 0, .016), color=GOLD, w='head')
    # Long hair down the back, drifting to her left
    hw = lambda V: [{'head': float(smooth(z, 1.36, 1.50)), 'hair1': float((1 - smooth(z, 1.36, 1.5)) * smooth(z, 1.05, 1.28)), 'hair2': float(1 - smooth(z, 1.05, 1.28))} for z in V[:, 2]]
    for k in range(9):
        a = (k - 4) / 4
        x = a * .078
        L = .47 + .10 * math.cos(a * 2.2) + .05 * ((k * 7) % 3)
        lock(g, [(x * .75, .085 - .035 * a * a, 1.50), (x * 1.1, .118 - .035 * a * a, 1.40), (x * 1.25 + .004, .115 - .02 * a * a, 1.27), (x * 1.35 + .03, .135, 1.42 - L * .72), (x * 1.5 + .085, .16 + .01 * (k % 3), 1.44 - L)], .054, hw, 10, .36, taper=(.5, 1, 1, .8, .5, .04), sides=5)
    for s, sx, zs in (('L', 1, (1.36, 1.27, 1.17, 1.075)), ('R', -1, (1.37, 1.33, 1.29, 1.25))):
        lock(g, [scalp(sx * .95, -.42, .28, .002), CHIN + A(sx * .088, -.04, .06), (sx * .088, -.075, zs[0] - .01), (sx * .082, -.105 if sx > 0 else -.07, zs[1]), (sx * .078, -.128 if sx > 0 else -.075, zs[2]), (sx * .085, -.13 if sx > 0 else -.075, zs[3])], .017 if sx > 0 else .011, 'lock' + s, 12, .5, taper=(.4, 1, .9, .6, .04), sides=5)
    # Gilded cloud base seating the crescent in the hair
    for k in range(5):
        sg = (k > 2) - (k < 2)
        q = scalp((k - 2) * .24, -.72, .93 - .07 * abs(k - 2), .008)
        if k < 4:
            q1 = scalp((k - 1) * .24, -.72, .93 - .07 * abs(k - 1), .008)
            g.tube([q, (q + q1) / 2 + A(0, -.003, .004), q1], .0026, 5, color=GOLD, w='head')
        u = np.linspace(0, 1, 15)
        r_ = .013 * (1 - .8 * u) * (1.15 if k == 2 else 1)
        g.tube(np.stack([(sg or 1) * r_ * np.cos(u * 8.5 - 1.6), -.002 - .004 * u, -r_ * np.sin(u * 8.5 - 1.6)], 1) + q, .0021, 5, color='#ffd87c', w='head')
    # Crescent crown with jade pearls, side hairpin and drops
    c0 = CHIN + A(-.002, -.060, .240)
    t = np.linspace(-pi * 1.02, .02 * pi, 17)
    g.tube(np.stack([.034 * np.cos(t), -.004 * np.ones(17), .031 * np.sin(t) + .032], 1) + c0, interp(np.linspace(0, 1, 17), [0, .5, 1], [.0012, .0085, .0012]), 6, up=(0, 1, 0), flat=.55, color='#ffd87c', w='head')
    g.ball(c0 + A(0, -.006, .029), .0085, 8, 5, color='#d8f5e6', w='head')

    for sx in (-1, 1):
        p = CHIN + A(sx * .080, .015, .185)
        g.tube([p + A(-sx * .02, 0, -.01), p + A(sx * .035, -.004, .015)], .0025, 4, color=GOLD, w='head')
        for q in range(5):
            g.ball(p + A(sx * (.022 + .008 * math.cos(q * 1.257)), -.006, .012 + .009 * math.sin(q * 1.257)), .0055, 6, 4, color='#ffd87c', w='head')
        g.ball(p + A(sx * .022, -.011, .012), .005, 6, 4, color='#d8f5e6', w='head')
        g.ball(CHIN + A(sx * .083, -.002, .064), .0062, 6, 4, color='#9fe0c6', w='head')
        for q in range(3):
            g.ball(CHIN + A(sx * .083, -.002, .050 - q * .013), .0035 + .0014 * q, 6, 4, color=[GOLD, '#bfe9d6', '#8fd4b8'][q], w='head')
    for q in range(5):
        g.ball(CHIN + A(.108, .008, .175 - q * .014), .0036 if q < 4 else .0062, 6, 4, color=GOLD if q % 2 else '#fff3da', w='drop')

    g.T = np.eye(4)

    # Bodice, with bare neck above a white under-collar and the robe's gilded lapels
    def bcol(V):
        return np.tile(srgb(AQUA), (len(V), 1))
    bw = bone_weights({'spine': ((0, .01, 1.02), (0, .01, 1.17), 1), 'chest': ((0, .01, 1.17), (0, .01, 1.31), 1), **{f'armU.{q}': (ARMS[q][0], ARMS[q][1], .55) for q in 'RL'}})
    g.sculpt(torso_sdf, (-.36, -.13, 1.00), (.32, .11, 1.42), .0075, 900, bcol, 'robe', lambda V: np.stack([np.clip(.5 + V[:, 0], 0, 1), np.clip(V[:, 2] - .8, 0, 1)], -1), w=bw)
    # Sink the cloth wherever the open neckline shows skin, so the layers never cross
    B = g.V[-1]
    bare = ((B[:, 1] < .02) & (np.abs(B[:, 0]) < .012 + np.clip(B[:, 2] - 1.225, 0, 1) * .62) & (B[:, 2] > 1.222)) | (np.hypot(B[:, 0], B[:, 1] - .012) < .058) & (B[:, 2] > 1.27)
    B[bare] += A(0, .016, -.012)
    # bare collarbones inside the V of the lapels
    zs = np.linspace(1.225, 1.335, 7)
    n0 = g.n
    g.loft([[(x, front(torso_sdf, x, z) - .0025, z) for x in np.linspace(-1, 1, 7) * (.006 + (z - 1.225) * .62)] for z in zs], False, color=SKIN, w='chest')
    g.soft_since(n0, (0, -1, .35))
    n0 = g.n
    g.tube([(0, .014, 1.27), (0, .012, 1.32), (0, .008, 1.36), (0, .004, 1.42)], [.050, .037, .0335, .036], 14, color=SKIN, w=neck_w)
    for i in range(n0, g.n):
        v = g.V[-1][i - n0]
        g.N[i] = tuple(norm(A(v[0], v[1] - .01, .01)))
    dressed = lambda P: join(.012, torso_sdf(P), cap(P, (0, .014, 1.25), (0, .008, 1.36), .044, .0365))
    for width, off, zb, x1, cell, col in ((.022, .0035, 1.236, .040, None, '#fffdf6'), (.034, .0075, 1.222, .054, 'border', '#ffffff')):
        for sx in (-1, 1):
            pts = [(sx * (-.012 + (x1 + .012) * u ** .9), front(dressed, sx * (-.012 + (x1 + .012) * u ** .9), zb + (1.312 - zb) * u), zb + (1.312 - zb) * u) for u in np.linspace(0, 1, 8)]
            pts += [(sx * (x1 + .002), .016, 1.334), (sx * x1 * .62, .046, 1.336), (0, .054, 1.336)]
            laid_strip(g, dressed, curve(pts, 20), width, off, cell, col, 'chest')

    # High-waisted pleated skirt
    n = 66
    a = np.arange(n) * tau / n
    zz = A(1.262, 1.17, 1.05, .88, .68, .46, .26, .11, .015)
    RX = interp(-zz, -A(1.262, 1.17, 1.05, .9, .5, .2, .015), [.106, .114, .128, .152, .212, .272, .325])
    RY = interp(-zz, -A(1.262, 1.17, 1.05, .9, .5, .2, .015), [.092, .097, .110, .136, .190, .248, .300])
    rows = []
    for z, x, y in zip(zz, RX, RY):
        d = float(smooth(1.2 - z, 0, 1.0))
        warp = a + .10 * np.sin(a * 3 + 1) + .05 * d * np.sin(a * 7)
        pl = 1 + (.010 + .055 * d * (.6 + .4 * np.sin(a * 5 + 2))) * np.cos(warp * 22) + .05 * d * np.sin(a * 5 + z * 3) + .03 * d * np.cos(a * 2 + .7)
        pl *= 1 - .12 * smooth(-np.cos(a), .1, .7)
        rows.append(np.stack([x * pl * np.sin(a), -y * pl * np.cos(a) + .006, z + .012 * d * np.cos(a * 5) + .022 * d * np.maximum(0, np.cos(a)) ** 4], 1))
    def sw(V):
        out = []
        for x, y, z in V:
            d = float(smooth(1.05 - z, 0, .9)); f = float(np.clip(.5 - y / .5, 0, 1))
            out.append({'spine': float(smooth(z, 1.0, 1.2)), 'hips': float((1 - smooth(z, 1.0, 1.2)) * (1 - d * .8)), 'skirtF': d * .8 * f, 'skirtB': d * .8 * (1 - f)})
        return out
    g.loft(rows, True, cell='skirt', reps=(6, 1), color='#f4fff8', w=sw)
    band = [np.stack([(.1115 + .001 * k) * np.sin(a[::3]), -(.0985 + .001 * k) * np.cos(a[::3]) + .006, np.full(22, z)], 1) for k, z in ((0, 1.262), (4, 1.24), (6, 1.185), (4, 1.166))]
    g.loft(band, True, cell='band', reps=(2, 1), w='spine')
    # Twisted cord, bow and long ties
    for ph in (0,):
        t = np.linspace(0, tau, 37)
        g.tube(np.stack([.1225 * np.sin(t), -.1095 * np.cos(t) + .006 - .003, 1.176 + .0045 * np.sin(t * 14 + ph)], 1), .0055, 5, color='#e0c070', w='spine')
    for sx in (-1, 1):
        L = curve([(0, -.116, 1.176), (sx * .03, -.132, 1.196), (sx * .062, -.128, 1.182), (sx * .05, -.128, 1.160), (0, -.118, 1.174)], 14)
        g.strip(L, .018, (0, .5, 1), None, 1, '#8cc0ac', w='spine')
        P = curve([(sx * .004, -.118, 1.17), (sx * .022, -.150, 1.0), (sx * .030, -.185, .8), (sx * .055, -.225, .6), (sx * .05, -.25, .44 - .03 * sx)], 18)
        g.strip(P, .024, (1, 0, 0), 'border', 1, '#d9fff0', w=lambda V: [{'spine': float(smooth(z, 1.0, 1.17)), 'tie': float(1 - smooth(z, 1.0, 1.17))} for z in V[:, 2]], across=2, curl=.004)
    g.ball((0, -.122, 1.176), (.012, .009, .011), 8, 5, color=GOLD, w='spine')

    # Open outer robe trailing behind the skirt
    m = 48
    zz = A(1.30, 1.25, 1.17, 1.05, .90, .70, .50, .32, .17)
    rows = []
    for z in zz:
        f0 = interp(-z, -A(1.30, 1.25, 1.17, .9, .17), [.62, .60, .66, .82, 1.02])
        x = interp(-z, -A(1.30, 1.25, 1.17, 1.05, .9, .5, .17), [.118, .124, .134, .158, .205, .290, .385])
        y = interp(-z, -A(1.30, 1.25, 1.17, 1.05, .9, .5, .17), [.060, .092, .116, .142, .188, .270, .375])
        d = float(smooth(1.2 - z, 0, .95))
        t = np.linspace(f0, tau - f0, m)
        pl = 1 + .05 * d * np.cos(t * 13) + .04 * d * np.sin(t * 6 + 1.3 + z * 2)
        rows.append(np.stack([x * pl * np.sin(t), -y * pl * np.cos(t) + .008, z + .02 * d * np.sin(t * 5) + .07 * d * np.abs(np.linspace(-1, 1, m)) ** 9], 1))
    rows = np.array(rows)
    g.loft(rows[:6], False, cell='robe', reps=(2, 1), color=AQUA, w=sw)
    g.loft(rows[5:], False, cell='hem', reps=(3, 1), color=AQUA, w=sw)
    for e, k in ((0, 1), (-1, -1)):
        P = curve(rows[1:, e], 22)
        P += norm(np.c_[P[:, 0], P[:, 1], np.zeros(22)]) * .006
        g.strip(P, .042, norm(np.interp(np.linspace(0, 1, 22), [0, 1], [0, 1])[:, None] * 0 + (rows[4, e + k * 3] - rows[4, e])), 'border', 1, '#ffffff', w=sw)
    P = rows[-1] + norm(rows[-1] * A(1, 1, 0)) * .005 + A(0, 0, .016)
    g.strip(P, .042, (0, 0, 1), 'border', 2, '#ffffff', w=sw)

    for s in 'RL':
        sleeve(g, s, .054, .066, .50, .92, 'robe', AQUA, 'border', n=26, rows=13, start=.26)
        sleeve(g, s, .038, .046, .25, .965, None, '#fffdf4', rows=5, n=22, start=.62)
    for s, d, n, curl, thumb in (('R', (-.86, -.42, .02), (.1, -.2, -1), (.10, .22, .30, .36), .3), ('L', (-.96, -.14, -.10), (.1, .5, -.86), (.22, .28, .34, .40), .4)):
        S, E, W = ARMS[s]
        along, bend = norm(norm(d) + norm(W - E)), bone_weights({f'armU.{s}': (S, E, 1), f'armF.{s}': (E, W, 1)})
        def skin(V, W=W, along=along, bend=bend, s=s):
            k = smooth((V - W) @ along, -.030, .024)
            return [{**{b: v * (1 - q) for b, v in o.items()}, f'hand.{s}': q} for o, q in zip(bend(V), k)]
        hand(g, W, d, n, skin, SKIN, 1.12, curl, thumb, 1200, elbow=E, shoulder=S)
    for sx in (-1, 1):
        # cloud-toed shoes under the hem
        g.tube([(sx * .06, -.18, .022), (sx * .065, -.27, .022), (sx * .066, -.315, .026), (sx * .066, -.328, .044)], [.024, .026, .019, .005], 8, cell='band', color='#ffffff', w='root', cap=(True, True))
    body = g.build('ChangE_Body', mats, arm=arm, sharp=60)

    # Pibo: one continuous translucent silk band
    r = Geo()
    S = frames(path, (.3, -.2, 1))
    s01 = np.linspace(0, 1, NS)
    def rw(V):
        k = len(V) // NS
        out = []
        for i in range(NS):
            q = s01[i] * (NB - 1); j = int(round(q)); f = q - j
            d = {}
            for o, v in ((-1, .5 * (.5 - f) ** 2), (0, .75 - f * f), (1, .5 * (.5 + f) ** 2)):
                b = f'silk{min(max(j + o, 0), NB - 1)}'; d[b] = d.get(b, 0) + v
            out += [d] * k
        return out
    width = .130 * (.75 + .25 * np.sin(s01 * pi)) * (1 + .12 * np.sin(s01 * 21)) * np.clip(np.minimum(s01, 1 - s01) * 13, .02, 1) ** .7
    t = np.linspace(-1, 1, 5)
    N = np.cross(np.gradient(path, axis=0), S); N = norm(N)
    R = path[:, None] + S[:, None] * (t[None, :, None] * width[:, None, None] / 2) + N[:, None] * (.016 * np.sin(t[None] * 2.6 + s01[:, None] * 26))[..., None]
    r.loft(R, False, cell='ribbon', reps=(1, 10), color='#ffffff', mat=RIBBON, w=lambda V: rw(np.zeros((NS * 5, 3)))[:len(V)], flip=True)
    r.build('NoAO_ChangE_Silk', mats, arm=arm)

    def pose(t):
        w = t * tau
        X, Y, Z = (1, 0, 0), (0, 1, 0), (0, 0, 1)
        o = (0, 0, 0)
        greet = .5 - .5 * math.cos(w)
        p = {'root': (o, []), 'hips': ((.014 + .008 * math.sin(w), 0, .003 * math.sin(2 * w)), [(Y, .012 * math.sin(w))]), 'spine': (o, [(Y, .035 - .02 * math.sin(w)), (X, .02 * greet)]),
             'chest': (o, [(Y, -.045), (X, .012 * math.sin(2 * w)), (Z, -.05 * greet)]), 'neck': (o, [(Z, -.10 - .04 * greet), (X, .03 * greet)]), 'head': (o, [(Z, -.20 + .06 * math.sin(w)), (Y, -.09 - .03 * math.sin(w + .6)), (X, .05 + .05 * greet)]),
             'armU.R': (o, [(Y, .10 + .20 * greet), (Z, .06 * greet)]), 'armF.R': (o, [(Y, .06 + .22 * greet), (Z, -.10 * math.sin(2 * w) * greet)]), 'hand.R': (o, [(Y, .15 * greet + .10 * math.sin(2 * w)), (Z, .12 * math.sin(2 * w + .5))]),
             'sleeve.R': (o, [(Y, -.16 - .36 * greet + .07 * math.sin(w * 2 - 1)), (X, .05 * math.sin(w * 2))]), 'armU.L': (o, [(X, .02 * math.sin(w))]), 'armF.L': (o, [(X, .03 * math.sin(w + .4))]), 'hand.L': (o, [(X, .05 * math.sin(w + .8))]),
             'sleeve.L': (o, [(X, .06 * math.sin(w + 1)), (Y, .05 * math.sin(2 * w))]), 'hair1': (o, [(Y, .04 * math.sin(w - .6)), (X, .03 * math.sin(2 * w))]), 'hair2': (o, [(Y, .09 * math.sin(w - 1.3)), (X, .06 * math.sin(2 * w - .7))]),
             'lockL': (o, [(Y, .05 * math.sin(w - .8))]), 'lockR': (o, [(Y, .06 * math.sin(w - .5))]), 'drop': (o, [(Y, .25 * math.sin(2 * w)), (X, .15 * math.sin(w))]),
             'skirtF': (o, [(X, .018 * math.sin(w)), (Y, .02 * math.sin(w - .6))]), 'skirtB': (o, [(X, .03 * math.sin(w - 1)), (Y, .02 * math.sin(w - 1.2))]), 'tie': (o, [(Y, .06 * math.sin(w - .9)), (X, -.05 - .03 * math.sin(2 * w))])}
        for i in range(NB):
            e = abs(i - (NB - 1) / 2) / ((NB - 1) / 2)
            k = e ** 1.4
            f = w * 2 - e * 4.4 + (0 if i < NB / 2 else .9)
            p[f'silk{i}'] = ((.055 * k * math.sin(f), .085 * k * math.sin(f + 1.2) - .03 * k, .045 * k * math.sin(f + 2.2)), [(Y, .30 * k * math.cos(f)), (Z, .30 * k * math.sin(f + .7))])
        return p
    animate(arm, 'ChangE_Welcome', 150, pose, 5)

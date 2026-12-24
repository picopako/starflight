"""Wu Gang: indigo short jacket, golden sash, topknot, crescent axe. Overhead chop solved with IK grips."""
from lib import *

SKIN, INDIGO, NAVY, BOOT = '#eab68e', '#ffffff', '#6f83ab', '#4e463f'
CH = A(0, -.115, 1.405)
HIP = A(0, .03, .84)

def head_sdf(P):
    q = P - CH
    m = np.c_[np.abs(q[:, 0]), q[:, 1:]]
    d = join(.035, ell(q, (0, .022, .150), (.085, .100, .096)), ell(q, (0, -.012, .088), (.068, .076, .088)))
    d = join(.022, d, ell(q, (0, -.064, .018), (.034, .027, .025)), ell(m, (.046, -.018, .036), (.018, .030, .024)))
    d = join(.015, d, ell(m, (.040, -.062, .078), (.022, .018, .016)))
    d = join(.012, d, ell(m, (.034, -.074, .126), (.026, .010, .008)))
    d = cut(.016, d, ell(m, (.035, -.104, .104), (.022, .016, .012)))
    d = join(.008, d, cap(q, (0, -.086, .128), (0, -.1005, .080), .0060, .0082))
    d = join(.006, d, ell(q, (0, -.088, .047), (.020, .010, .010)))
    d = join(.008, d, ell(m, (.083, .010, .094), (.014, .019, .030)))
    return join(.02, d, cap(q, (0, .035, -.09), (0, .025, .05), .050, .047))

LEG = {'R': (A(-.090, .05, .83), A(-.150, .235, .475), A(-.165, .50, .125), A(-.215, .345, .035)),
       'L': (A(.090, .01, .83), A(.150, -.300, .545), A(.140, -.265, .120), A(.160, -.440, .035))}
SH = {'R': A(-.185, -.055, 1.315), 'L': A(.185, -.055, 1.315)}
EL = {'R': A(-.275, -.185, 1.085), 'L': A(.265, -.265, 1.135)}
# axe control: grip point, elevation of the haft
def axe_frame(P, el, yaw=0):
    d = rz(yaw) @ A(0, -math.cos(el), math.sin(el))
    b = rz(yaw) @ A(0, -math.sin(el), -math.cos(el))
    return np.asarray(P, float), d, b
REST = axe_frame((0, -.40, .97), math.radians(46))
P0, D0, B0 = REST
GR, GL = P0, P0 + D0 * .24
WR = {'R': GR + A(-.045, .055, -.005), 'L': GL + A(.045, .060, -.010)}

def chest_sdf(P):
    m = np.c_[np.abs(P[:, 0]), P[:, 1:]]
    d = join(.05, ell(P, (0, -.035, 1.215), (.150, .105, .150)), cap(P, (-.150, -.05, 1.315), (.150, -.05, 1.315), .058), cap(P, (0, -.015, 1.10), (0, .02, .93), .112, .108))
    d = join(.04, d, ell(m, (.066, -.105, 1.245), (.070, .040, .055)))

    fold = .0035 * np.sin(P[:, 2] * 70 + 14 * P[:, 0]) * smooth(1.18 - P[:, 2], 0, .15)
    return d + fold

def leg_sdf(s):
    H, K, N, T = LEG[s]
    def f(P):
        fold = .0045 * np.sin(P[:, 2] * 62 + P[:, 0] * 25) * smooth(.62 - P[:, 2], 0, .25)
        return join(.03, cap(P, H, K, .090, .068), cap(P, K, N + (K - N) * .42, .069, .062), ell(P, N + (K - N) * .50, (.075, .075, .055))) + fold
    return f

def boot_sdf(s):
    H, K, N, T = LEG[s]
    fw = norm((T - N) * A(1, 1, 0))
    def f(P):
        d = join(.03, cap(P, N + (K - N) * .50, N, .056, .044), cap(P, N * A(1, 1, 0) + A(0, 0, .055) - fw * .02, T + fw * .01, .046, .040), ell(P, T + A(0, 0, .012), (.045, .045, .034)))
        return np.maximum(d, .006 - P[:, 2])
    return f

def build(mats, root):
    bones = [('root', None, (0, 0, 0), (0, 0, .2), True), ('hips', 'root', HIP, HIP + A(0, -.01, .13), True), ('spine', 'hips', HIP + A(0, -.01, .13), (0, -.02, 1.13), True), ('chest', 'spine', (0, -.02, 1.13), (0, -.07, 1.34), True),
             ('neck', 'chest', (0, -.07, 1.34), (0, -.09, 1.42), True), ('head', 'neck', (0, -.09, 1.42), (0, -.09, 1.66), True), ('knot', 'head', (0, -.03, 1.66), (0, .02, 1.78), True), ('tieA', 'head', (0, .03, 1.69), (-.06, .24, 1.66), True),
             ('sash1', 'hips', (-.11, -.07, .955), (-.17, -.10, .74), True), ('sash2', 'sash1', (-.17, -.10, .74), (-.19, -.09, .52), True), ('sash3', 'hips', (-.12, -.02, .955), (-.30, .16, .86), True), ('sash4', 'sash3', (-.30, .16, .86), (-.46, .33, .78), True),
             ('skF', 'hips', (0, -.10, .93), (0, -.20, .62), True), ('skB', 'hips', (0, .12, .93), (0, .22, .62), True), ('axe', 'root', P0, P0 + D0 * .3, True)]
    for s in 'RL':
        x = -1 if s == 'R' else 1
        H, K, N, T = LEG[s]
        bones += [(f'armU.{s}', 'chest', SH[s], EL[s], True), (f'armF.{s}', f'armU.{s}', EL[s], WR[s], True), (f'grip.{s}', 'axe', WR[s], WR[s] + A(0, 0, .05), False), (f'pole.{s}', 'chest', EL[s] + A(x * .35, .0, -.30), EL[s] + A(x * .35, 0, -.25), False),
                  (f'legU.{s}', 'hips', H, K, True), (f'legF.{s}', f'legU.{s}', K, N, True), (f'foot.{s}', 'root', N, T, True), (f'fgrip.{s}', 'root', N, N + A(0, 0, .05), False), (f'fpole.{s}', 'root', K + norm(T - N) * .5, K + norm(T - N) * .5 + A(0, 0, .05), False)]
    # He stands just left of the trunk, chest turned a little towards the visitor.
    arm = armature('WuGang', bones, root, (4.64, -6.36, 0), (0, 0, math.radians(62)), 1.24)
    g = Geo()
    fuv = lambda V: np.stack([.5 + V[:, 0] / .22, (V[:, 2] - CH[2] + .02) / .22], -1)
    nw = lambda V: [{'head': float(smooth(z, CH[2] - .03, CH[2] + .03)), 'neck': float(1 - smooth(z, CH[2] - .03, CH[2] + .03))} for z in V[:, 2]]
    V = g.sculpt(head_sdf, CH + A(-.12, -.14, -.10), CH + A(.12, .15, .27), .0050, 1300, '#ffffff', 'faceW', fuv, w=nw)
    g.soften(V, CH + A(0, .03, .09), (.8, 1, 1.15))
    O = CH + A(0, .02, .13)
    kt = CH + A(0, .055, .262)
    # Hair combed up from the whole hairline and nape into the topknot
    flow = lambda q: (np.arctan2(q[:, 0], -(q[:, 1] - .055)), np.linalg.norm(q - A(0, .055, .262), axis=1))
    def face(q):
        ear = ell(np.c_[np.abs(q[:, 0]), q[:, 1:]], (.092, .012, .085), (.042, .050, .062))
        return join(.02, ell(q, (0, -.110, .070), (.082, .102, .104)), ear)
    hair = swept_hair(g, head_sdf, CH, flow, face, .0105, 24, .0050, (-.12, -.14, 0), (.12, .16, .29), 'head', 1200, nape=lambda q: .040 - q[:, 2] - .15 * q[:, 1])
    for x in (-1, 1):
        lock(g, [CH + A(x * .074, -.058, .150), CH + A(x * .088, -.062, .095), CH + A(x * .085, -.066, .030), CH + A(x * .092, -.050, -.02)], .016, 'head', 9, .5, taper=(.5, 1, .7, .04), sides=5)
    g.tube([kt + A(0, 0, -.012), kt + A(0, .006, .02), kt + A(0, .012, .055), kt + A(0, .016, .078), kt + A(0, .016, .088)], [.026, .024, .038, .026, .006], 10, cell='hair', w='knot', cap=(True, True))
    lock(g, [kt + A(.01, .01, .07), kt + A(.0, .05, .085), kt + A(-.01, .085, .05)], .028, 'knot', 7, .5, sides=5)
    g.tube([kt + A(0, .003, .004), kt + A(0, .008, .028)], [.031, .031], 10, color='#6d7ca3', cell='weave', w='knot', cap=(True, True))
    # Cloth headband with streaming tails
    a = np.linspace(0, tau, 29)
    hb = []
    for t in a:
        d = norm(A(math.sin(t), -math.cos(t), .30 + .10 * math.cos(t)))
        r = np.linspace(.03, .2, 90); i = int(np.argmax(np.minimum(hair(O + d * r[:, None]), head_sdf(O + d * r[:, None])) > 0))
        hb.append(O + d * (r[i] + .0075))
    hb = np.array(hb)
    g.strip(hb, .026, (0, .15, 1), 'weave', 4, '#66789f', w='head', across=2, curl=-.004)
    for q, off in ((0, -.02), (1, .02)):
        P = curve([hb[14], hb[14] + A(off - .02, .06, .0), hb[14] + A(-.05 + off, .15, -.03 + .05 * q), hb[14] + A(-.09 + off * 2, .25, -.02 + .04 * q)], 9)
        g.strip(P, .024, (.2, 0, 1), 'weave', 1, '#66789f', w=lambda V: [{'tieA': 1.}] * len(V))
    # Torso: jacket with crossed collar, deep chest and drapery
    cuv_ = lambda V: np.stack([.5 + np.arctan2(V[:, 0], -V[:, 1]) / tau * .98, np.clip((V[:, 2] - .9) / .55, 0, 1)], -1)
    def tc(V):
        return np.tile(srgb(INDIGO), (len(V), 1))
    bw = bone_weights({'hips': ((0, .02, .84), (0, .02, .95), 1), 'spine': ((0, .02, .97), (0, -.02, 1.12), 1), 'chest': ((0, -.03, 1.15), (0, -.06, 1.32), 1.1)})
    n0 = g.n
    g.loft([[(x, front(chest_sdf, x, z) - .003, z) for x in np.linspace(-1, 1, 7) * (.008 + (z - 1.225) * .60)] for z in np.linspace(1.225, 1.345, 7)], False, color=SKIN, w='chest')
    g.soft_since(n0, (0, -1, .35))
    g.tube([(0, -.050, 1.29), (0, -.062, 1.34), (0, -.075, 1.39), (0, -.085, 1.44)], [.066, .053, .050, .050], 14, color=SKIN, w='neck')
    g.sculpt(chest_sdf, (-.24, -.20, .86), (.24, .13, 1.45), .0095, 1100, tc, 'indigo', cuv_, w=bw)
    dressed = lambda P: join(.015, chest_sdf(P), cap(P, (0, -.055, 1.29), (0, -.078, 1.40), .062, .052))
    for width, off, zb, x1, col in ((.030, .004, 1.240, .056, '#f4efe2'), (.044, .009, 1.205, .076, '#5a6d92')):
        for x in (-1, 1):
            pts = []
            for u in np.linspace(0, 1, 8):
                px, pz = x * (-.03 + (x1 + .03) * u ** .9), zb + (1.345 - zb) * u
                pts.append((px, front(dressed, px, pz), pz))
            pts += [(x * x1 * .95, -.045, 1.368), (x * x1 * .55, .000, 1.374), (0, .010, 1.374)]
            laid_strip(g, dressed, curve(pts, 18), width, off + (.002 if x > 0 else 0), 'weave', col, 'chest')
    # lapel running down to the sash
    P = curve([(-.035, front(chest_sdf, -.035, 1.205) - .013, 1.205), (-.075, front(chest_sdf, -.075, 1.10) - .010, 1.10), (-.095, front(chest_sdf, -.095, .98) - .010, .98)], 8)
    g.strip(P, .040, (1, 0, .2), 'weave', 1, '#5a6d92', w=bw)
    # Flared jacket skirt, split at the hips
    for k, (c0, c1, b) in enumerate(((-1.15, 1.25, 'skF'), (1.45, tau - 1.35, 'skB'))):
        rows = []
        for i, z in enumerate(np.linspace(.965, .625, 6)):
            u = i / 5
            t = np.linspace(c0, c1, 18)
            r_ = 1 + .10 * u * np.cos(t * 7 + 1) + .05 * u * np.sin(t * 3)
            rows.append(np.stack([(.130 + .150 * u) * r_ * np.sin(t), -(.122 + .200 * u) * r_ * np.cos(t) + .012, z + .025 * u * np.cos(t * 4)], 1))
        ww = lambda V, b=b: [{'hips': 1 - .85 * u_, b: .60 * u_, 'legU.L': .25 * u_ * (x > 0), 'legU.R': .25 * u_ * (x <= 0)} for (x, y, z), u_ in zip(V, smooth(.95 - V[:, 2], 0, .3))]
        g.loft(rows, False, cell='indigo', color='#e8eefc', w=ww)
        g.strip(rows[-1] + norm(rows[-1] * A(1, 1, 0)) * .004 + A(0, 0, .012), .030, (0, 0, 1), 'weave', 2, '#5a6d92', w=ww)
    # Golden sash, knot and flowing tails
    t = np.linspace(0, tau, 25)[:-1]
    sash = [np.stack([rr * np.sin(t), -rr * .93 * np.cos(t) + .010, z + .006 * np.sin(t * 3 + z * 90)], 1) for rr, z in ((.122, 1.005), (.137, .992), (.132, .975), (.140, .957), (.134, .938), (.124, .925))]
    g.loft(sash, True, cell='sash', reps=(4, 1), color='#ffe9b8', w=lambda V: [{'hips': .7, 'spine': .3}] * len(V))
    kn = A(-.112, -.090, .965)
    g.ball(kn, (.028, .024, .026), 10, 6, cell='sash', color='#fff0c8', w='hips')
    for sgn in (-1, 1):
        g.strip(curve([kn, kn + A(-.030, -.025, .035 * sgn), kn + A(-.055, -.018, .012 * sgn), kn + A(-.01, -.008, 0)], 9), .030, (.2, -.6, .4), 'sash', 1, '#ffe9b8', w='hips')
    def tail(pts, names, w0, w1, n=13):
        P = curve(pts, n)
        S = frames(P, (.5, -.5, .1))
        wf = lambda V: [{names[0]: float(1 - smooth(i // 3 / (n - 1), .3, .7)), names[1]: float(smooth(i // 3 / (n - 1), .3, .7))} for i in range(len(V))]
        W_ = np.linspace(w0, w1, n)
        N_ = np.cross(np.gradient(P, axis=0), S)
        R = P[:, None] + S[:, None] * (np.array([-.5, 0, .5])[None, :, None] * W_[:, None, None]) + norm(N_)[:, None] * (np.array([0, .012, 0])[None, :, None])
        g.loft(R, False, cell='sash', reps=(1, 2), color='#ffedc4', w=wf, flip=True)
    tail([kn, (-.145, -.112, .86), (-.170, -.115, .74), (-.185, -.095, .62), (-.200, -.105, .50)], ('sash1', 'sash2'), .045, .075)
    tail([kn, (-.20, .02, .935), (-.29, .14, .90), (-.37, .23, .81), (-.47, .34, .80)], ('sash3', 'sash4'), .045, .078)
    # Legs and boots
    for s in 'RL':
        H, K, N, T = LEG[s]
        lw = bone_weights({'hips': (H + A(0, 0, .10), H + A(0, 0, .05), .7), f'legU.{s}': (H, K, 1), f'legF.{s}': (K, N, 1)}, 6)
        pts = np.array([H, K, N, T])
        g.sculpt(leg_sdf(s), np.array([H, K, N + (K - N) * .4]).min(0) - .13, np.array([H, K]).max(0) + .13, .0125, 500, NAVY, 'indigo', cuv_, w=lw)
        fw = bone_weights({f'legF.{s}': (K, N + (K - N) * .1, 1), f'foot.{s}': (N, T, 1)}, 7)
        g.sculpt(boot_sdf(s), pts[1:].min(0) - A(.08, .08, .04), pts[1:].max(0) + .08, .010, 400, BOOT, 'weave', lambda V: V[:, :2] * 2 % 1, w=fw)
        cu = N + (K - N) * .47
        ax = norm(K - N)
        g.tube([cu - ax * .022, cu + ax * .022], [.064, .066], 12, color='#8a94a8', cell='weave', w=f'legF.{s}', cap=(True, True))
        for q in (.18, .30):
            c = N + (K - N) * q
            g.tube([c - ax * .006, c + ax * .006], [.0525, .0545], 10, color='#2f2a27', w=f'legF.{s}')
    # Arms: rolled sleeves over strong bare forearms
    for s in 'RL':
        S, E, Wp = SH[s], EL[s], WR[s]
        aw = bone_weights({'chest': (S * A(.5, 1, 1), S * A(.8, 1, 1), .8), f'armU.{s}': (S, E, 1), f'armF.{s}': (E, Wp, 1)}, 6)
        F = E + (Wp - E) * .30
        def sl(P):
            return join(.02, cap(P, S, E, .064, .054), cap(P, E, F, .054, .053)) + .004 * np.sin(P @ norm(E - S) * 95)
        pts = np.array([S, E, F])
        g.sculpt(sl, pts.min(0) - .09, pts.max(0) + .09, .010, 420, '#f2f6ff', 'indigo', cuv_, w=aw)
        ax = norm(Wp - E)
        g.tube([F - ax * .012, F + ax * .010, F + ax * .026], [.055, .060, .054], 12, color='#a9bccb', cell='weave', w=f'armF.{s}', cap=(True, True))
        up = norm(np.cross(ax, (0, 0, 1)))
        def fa(P):
            return join(.02, cap(P, E, Wp, .040, .026), ell(P, E + (Wp - E) * .45 + up * .006, (.040, .040, .040)))
        pts = np.array([E, Wp])
        g.sculpt(fa, pts.min(0) - .06, pts.max(0) + .06, .008, 240, SKIN, w=f'armF.{s}')
        # Fist locked round the haft, so it belongs to the axe
        G = GR if s == 'R' else GL
        x = -1 if s == 'R' else 1
        side = A(x, 0, 0)
        def fist(P):
            d = join(.012, cap(P, WR[s], G + side * .030 + B0 * -.012, .026, .030), ell(P, G + side * .024 - B0 * .010, (.026, .036, .036)))
            for j in range(4):
                c = G + D0 * (.030 - .020 * j)
                p = [c + side * .030 + B0 * .012, c + side * .012 + B0 * .031, c - side * .016 + B0 * .029, c - side * .028 + B0 * .006]
                for q0, q1 in zip(p, p[1:]):
                    d = join(.0035, d, cap(P, q0, q1, .0108, .0100))
            th = [G + D0 * .030 + side * .020 - B0 * .024, G + D0 * .038 - side * .010 - B0 * .030, G + D0 * .022 - side * .030 - B0 * .012]
            for q0, q1 in zip(th, th[1:]):
                d = join(.005, d, cap(P, q0, q1, .0125, .0110))
            return d
        g.sculpt(fist, G - .085, G + .085, .0045, 480, SKIN, w='axe', relax=1)
    # Axe: turned haft, socket and a bearded crescent blade
    hd = P0 + D0 * .555
    g.tube([P0 - D0 * .20, P0 - D0 * .17, P0 + D0 * .2, P0 + D0 * .615], [.022, .0190, .0175, .0190], 9, cell='wood', reps=(1, 1), color='#ffffff', w='axe', cap=(True, True))
    for q in (-.17, .49, .615):
        g.tube([P0 + D0 * (q - .010), P0 + D0 * (q + .010)], [.0235, .0235], 9, color='#e0b257', w='axe', cap=(True, True))
    sX = A(1, 0, 0)
    u = np.linspace(0, 1, 12)
    # outline in (bit, haft) coordinates: poll at the back, long convex edge sweeping into a beard
    top_ = curve([(-.065, .034), (.02, .036), (.09, .052), (.158, .100)], 12)
    bot_ = curve([(-.065, -.034), (.02, -.036), (.085, -.068), (.138, -.138)], 12)
    ed = [(.200 - .055 * v * v + .012 * v, v) for v in np.linspace(-1, 1, 9)]
    rows = []
    for i in range(12):
        th = interp(u[i], [0, .3, .75, 1], [.026, .024, .010, .0045])
        c = [(1 - v) * bot_[i] + v * top_[i] + A(interp(u[i], [0, .6, 1], [0, 0, .042]) * (1 - (2 * v - 1) ** 2), 0) for v in np.linspace(0, 1, 9)]
        rows.append([[hd + B0 * q[0] + D0 * q[1] + sX * sg * th for q in c] for sg in (-1, 1)])
    rows = np.array(rows)
    uvx = [[((rows[i, 0, j] - hd) @ B0 + .065) / .275 for j in range(9)] for i in range(12)]
    for sg in (0, 1):
        Vv = rows[:, sg].reshape(-1, 3)
        U_ = np.array([(uvx[i][j], j / 8) for i in range(12) for j in range(9)])
        g.add(Vv, [(i * 9 + j, i * 9 + j + 1, (i + 1) * 9 + j + 1, (i + 1) * 9 + j) for i in range(11) for j in range(8)], U_, cell='axe', w='axe')
    edge = rows[-1].mean(0)
    bev = [edge[j] + B0 * .012 + D0 * .010 * (j / 4 - 1) for j in range(9)]
    for sg in (0, 1):
        g.loft([rows[-1, sg], bev], False, color='#ffffff', w='axe')
    for j in (0, 8):
        g.loft([rows[:, 0, j], rows[:, 1, j]], False, color='#8ea59d', w='axe')
    g.loft([rows[0, 0], rows[0, 1]], False, color='#5e7a73', w='axe')
    g.build('WuGang_Body', mats, arm=arm, sharp=50)

    for s in 'RL':
        ik(arm, f'armF.{s}', f'grip.{s}', f'pole.{s}')
        ik(arm, f'legF.{s}', f'fgrip.{s}', f'fpole.{s}')
    X, Y, Z, o = A(1, 0, 0), A(0, 1, 0), A(0, 0, 1), (0, 0, 0)
    # frame: grip position, haft elevation, spine lean, chest twist, hip shift (y, z), head pitch
    K = [(0, (0, -.40, .97), 46, .02, 0, (0, 0), .0), (12, (-.10, -.33, 1.13), 78, -.04, -.10, (.02, -.005), -.04), (26, (-.20, -.19, 1.36), 128, -.17, -.24, (.055, .0), -.10), (31, (-.21, -.17, 1.38), 134, -.19, -.26, (.06, .005), -.10),
         (35, (-.08, -.40, 1.31), 82, .02, -.06, (.0, -.01), .02), (38, (0, -.440, .84), 51, .24, .10, (-.055, -.045), .10), (39, (0, -.445, .82), 50, .26, .11, (-.06, -.05), .12), (45, (0, -.440, .83), 51, .25, .10, (-.055, -.045), .11),
         (53, (0, -.42, .93), 52, .10, .03, (-.02, -.015), .04), (66, (0, -.40, .97), 46, .02, 0, (0, 0), .0)]
    fr = [k[0] for k in K]
    def pose(t):
        f = t * 66
        val = lambda i, j=None: float(np.interp(f, fr, [k[i] if j is None else k[i][j] for k in K]))
        P = A(val(1, 0), val(1, 1), val(1, 2))
        el = math.radians(val(2)) - math.radians(46)
        lean, tw, hp = val(3), val(4), val(6)
        ff = lambda lag: float(np.interp((f - lag) % 66, fr, [k[3] for k in K]))
        d = {'axe': (tuple(P - P0), [(-X, el)]), 'hips': ((0, val(5, 0), val(5, 1)), [(Z, tw * .25)]), 'spine': (o, [(X, lean * .55), (Z, tw * .4)]), 'chest': (o, [(X, lean * .6), (Z, tw * .5)]),
             'neck': (o, [(X, -lean * .35)]), 'head': (o, [(X, hp - lean * .25), (Z, -tw * .8)]), 'knot': (o, [(X, -.2 * (ff(2) - lean))]), 'tieA': (o, [(X, .9 * (ff(5) - lean) + .08 * math.sin(t * tau)), (Z, .25 * math.sin(t * tau))]),
             'sash1': (o, [(X, .5 * (ff(5) - lean)), (Y, .08 * math.sin(t * tau))]), 'sash2': (o, [(X, .9 * (ff(8) - lean)), (Y, .15 * math.sin(t * tau - .8))]), 'sash3': (o, [(X, .6 * (ff(5) - lean)), (Z, .10 * math.sin(t * tau))]), 'sash4': (o, [(X, 1.0 * (ff(9) - lean)), (Z, .22 * math.sin(t * tau - .9))]),
             'skF': (o, [(X, .35 * (ff(4) - lean))]), 'skB': (o, [(X, .45 * (ff(4) - lean) + .05)])}
        return d
    animate(arm, 'WuGang_Chop', 66, pose, 1)
    arm['impact'] = 38 / 30

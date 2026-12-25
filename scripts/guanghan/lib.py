"""Geometry toolkit: lofts, signed-distance sculpts and skinning for the Guanghan Palace build.
Blender axes throughout: Z up, front of the scene towards -Y."""
import json, math, os
import numpy as np
import bpy, bmesh
from mathutils import Matrix, Vector
from skimage.measure import marching_cubes

HERE = os.path.dirname(os.path.abspath(__file__))
CELLS = json.load(open(os.path.join(HERE, 'cells.json')))
SIZE = CELLS['size']
ATLAS, GLOW, RIBBON = 0, 1, 2
WHOLE = {'plaque', 'stele', 'welcome', 'faceC', 'faceW', 'eye', 'white', 'lantern'}  # never tiled
pi, tau = math.pi, 2 * math.pi
A = lambda *p: np.array(p, float)

def norm(v):
    v = np.asarray(v, float)
    return v / (np.linalg.norm(v, axis=-1, keepdims=True) + 1e-12)

def srgb(h):
    if not isinstance(h, str):
        return np.asarray(h, float)
    c = np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)]) / 255
    return np.where(c <= .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4)

def cuv(cell, u, v):
    """Map 0..1 cell coordinates (v up) into atlas UVs, inset to avoid bleeding."""
    x, y, w, h = CELLS[cell]
    p = 2.5 if cell in WHOLE else 9
    return np.stack([(x + p + np.clip(u, 0, 1) * (w - 2 * p)) / SIZE,
                     1 - (y + h - p - np.clip(v, 0, 1) * (h - 2 * p)) / SIZE], -1)

def smooth(x, a, b):
    t = np.clip((np.asarray(x, float) - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)

def curve(pts, n):
    """Centripetal-ish Catmull-Rom through the points, n samples evenly spaced by arc length."""
    P = np.asarray(pts, float)
    P = np.vstack([2 * P[0] - P[1], P, 2 * P[-1] - P[-2]])
    out = []
    for i in range(1, len(P) - 2):
        t = np.linspace(0, 1, 24, endpoint=False)[:, None]
        a, b, c, d = P[i - 1:i + 3]
        out.append(.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t ** 2 + (3 * b - a - 3 * c + d) * t ** 3))
    Q = np.vstack(out + [P[-2][None]])
    s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(Q[:, :3], axis=0), axis=1))]
    u = np.linspace(0, s[-1], n)
    return np.stack([np.interp(u, s, Q[:, k]) for k in range(Q.shape[1])], 1)

def interp(x, xs, ys):
    return np.interp(x, xs, ys)

class Geo:
    def __init__(self):
        self.V, self.F, self.UV, self.C, self.M, self.W = [], [], [], [], [], []
        self.n = 0
        self.T = np.eye(4)
        self.N = {}  # painted-look normals for faces: vertex -> direction

    def add(self, V, F, uv=None, color='#ffffff', mat=ATLAS, cell=None, w=None):
        """uv: per vertex (n,2) or per face corner lists; with `cell` they are cell-local."""
        V = np.asarray(V, float).reshape(-1, 3)
        C = srgb(color)
        if C.ndim == 1:
            C = np.tile(C, (len(V), 1))
        if uv is None:
            uv, cell = np.full((len(V), 2), .5), cell or 'white'
        corner = isinstance(uv, list)
        for i, f in enumerate(F):
            f = [int(k) for k in f]
            q = np.asarray(uv[i], float) if corner else np.asarray(uv)[f]
            self.UV.append(cuv(cell, q[:, 0], q[:, 1]) if cell else q)
            self.C.append(C[f])
            self.F.append([k + self.n for k in f])
            self.M.append(mat)
        self.V.append(V @ self.T[:3, :3].T + self.T[:3, 3])
        self.W += w(V) if callable(w) else [w] * len(V)
        self.n += len(V)

    def loft(self, R, closed=True, cap=(False, False), cell=None, reps=(1, 1), color='#ffffff', mat=ATLAS, w=None, urange=(0, 1), flip=False):
        """R: rings x segments x 3. reps tiles a cell without wrapping in the atlas."""
        R = np.asarray(R, float)
        m, n = R.shape[:2]
        k = n if closed else n - 1
        F, U = [], []
        for i in range(m - 1):
            for j in range(k):
                j2 = (j + 1) % n
                F.append((i * n + j, i * n + j2, (i + 1) * n + j2, (i + 1) * n + j))
                # Neighbouring tiles are mirrored, so nothing ever samples across a cell edge.
                a, c = j * reps[0] / k + 1e-9, i * reps[1] / (m - 1) + 1e-9
                ta, tc = int(a), int(c)
                a, c = a - ta, c - tc
                b, d = min(1, a + reps[0] / k), min(1, c + reps[1] / (m - 1))
                if ta % 2: a, b = 1 - a, 1 - b
                if tc % 2: c, d = 1 - c, 1 - d
                a, b = [urange[0] + q * (urange[1] - urange[0]) for q in (a, b)]
                q = [(a, 1 - c), (b, 1 - c), (b, 1 - d), (a, 1 - d)]
                U.append([(y, x) for x, y in q] if flip else q)
        V = R.reshape(-1, 3)
        C = srgb(color)
        if C.ndim == 2 and len(C) == m:
            C = np.repeat(C, n, 0)
        for e, i in ((0, 0), (1, m - 1)):
            if cap[e]:
                F.append([i * n + j for j in range(n)][::1 if e else -1])
                U.append([(.5 + .5 * math.cos(tau * j / n), .5 + .5 * math.sin(tau * j / n)) for j in range(n)])
        self.add(V, F, U, C, mat, cell or 'white', w)

    def box(self, c, s, rot=None, cell=None, faces='xXyYzZ', color='#ffffff', mat=ATLAS, w=None, reps=1):
        s = np.asarray(s, float) / 2
        for f in faces:
            ax = 'xyz'.index(f.lower())
            sg = 1 if f.isupper() else -1
            u, v = {0: (1, 2), 1: (0, 2), 2: (0, 1)}[ax]
            q = np.zeros((4, 3))
            q[:, ax] = sg * s[ax]
            q[:, u] = np.array([-1, 1, 1, -1]) * s[u]
            q[:, v] = np.array([-1, -1, 1, 1]) * s[v]
            for r in range(reps if ax != 0 else 1):
                p = q.copy()
                if reps > 1 and u == 0:
                    a, b = -s[0] + 2 * s[0] * r / reps, -s[0] + 2 * s[0] * (r + 1) / reps
                    p[:, 0] = [a, b, b, a]
                if rot is not None:
                    p = p @ np.asarray(rot).T
                self.add(p + np.asarray(c, float), [(0, 1, 2, 3)], A(0, 0, 1, 0, 1, 1, 0, 1).reshape(4, 2), color, mat, cell or 'white', w)

    def lathe(self, prof, n=16, c=(0, 0, 0), cell=None, reps=(1, 1), color='#ffffff', mat=ATLAS, w=None, cap=(False, False), phase=0):
        a = np.arange(n) * tau / n + phase
        R = [[(r * math.cos(t), r * math.sin(t), z) for t in a] for r, z in prof]
        self.loft(np.array(R) + np.asarray(c, float), True, cap, cell, reps, color, mat, w)

    def tube(self, path, rad, n=8, up=(0, 0, 1), flat=1., cell=None, reps=(1, 1), color='#ffffff', mat=ATLAS, w=None, cap=(False, False), phase=0, bump=None):
        """Sweep an ellipse; `up` is a vector or per-sample normals giving the thin axis."""
        P = np.asarray(path, float)
        m = len(P)
        rad = np.broadcast_to(rad, (m,))
        flat = np.broadcast_to(flat, (m,))
        T = norm(np.gradient(P, axis=0))
        if np.ndim(up) == 2:
            N = np.asarray(up, float)
            N = norm(N - (N * T).sum(1)[:, None] * T)
        else:
            N = np.zeros((m, 3))
            q = norm(np.cross(T[0], np.asarray(up, float) + 1e-4))
            for i in range(m):
                q = norm(q - T[i] * (q @ T[i]))
                N[i] = np.cross(q, T[i])
        B = np.cross(T, N)
        a = np.arange(n) * tau / n + phase
        k = np.ones((m, n)) if bump is None else np.array([[bump(i / (m - 1), t) for t in a] for i in range(m)])
        R = P[:, None] + rad[:, None, None] * k[..., None] * (np.cos(a)[None, :, None] * B[:, None] + np.sin(a)[None, :, None] * N[:, None] * flat[:, None, None])
        self.loft(R, True, cap, cell, reps, color, mat, w)
        return R

    def strip(self, path, width, side, cell=None, reps=1, color='#ffffff', mat=ATLAS, w=None, across=1, curl=0, normal=None):
        """Flat band following a path: u runs along it, v across."""
        P = np.asarray(path, float)
        S = norm(np.broadcast_to(side, P.shape))
        N = norm(np.cross(np.gradient(P, axis=0), S)) if normal is None else normal
        t = np.linspace(-1, 1, across + 1)
        width = np.broadcast_to(width, (len(P),))
        R = P[:, None] + S[:, None] * (t[None, :, None] * width[:, None, None] / 2) + N[:, None] * (curl * (1 - t ** 2))[None, :, None]
        self.loft(R, False, (False, False), cell, (1, reps), color, mat, w, flip=True)

    def ball(self, c, r, n=10, m=6, **k):
        r = np.broadcast_to(r, (3,)).astype(float)
        th = np.linspace(.02, pi - .02, m + 1)
        a = np.arange(n) * tau / n
        R = [[(r[0] * math.sin(t) * math.cos(b), r[1] * math.sin(t) * math.sin(b), r[2] * math.cos(t)) for b in a] for t in th]
        self.loft(np.array(R) + np.asarray(c, float), True, **k)

    def sculpt(self, f, lo, hi, step, tris, color='#ffffff', cell=None, uv=None, mat=ATLAS, w=None, relax=2):
        """Mesh a signed-distance field, then reduce it to a triangle budget."""
        lo, hi = np.asarray(lo, float), np.asarray(hi, float)
        ax = [np.arange(lo[k], hi[k] + step, step) for k in range(3)]
        G = np.stack(np.meshgrid(*ax, indexing='ij'), -1)
        V, F, _, _ = marching_cubes(f(G.reshape(-1, 3)).reshape(G.shape[:3]), 0, spacing=(step,) * 3)
        V = V + lo
        me = bpy.data.meshes.new('tmp')
        me.from_pydata(V.tolist(), [], F.tolist())
        ob = bpy.data.objects.new('tmp', me)
        bpy.context.collection.objects.link(ob)
        if relax:
            s = ob.modifiers.new('s', 'SMOOTH'); s.iterations = relax; s.factor = .5
        d = ob.modifiers.new('d', 'DECIMATE')
        d.ratio = min(1, tris / len(F)); d.use_collapse_triangulate = True
        ev = ob.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh()
        V = np.array([v.co[:] for v in ev.vertices])
        F = [tuple(p.vertices) for p in ev.polygons]
        bpy.data.objects.remove(ob); bpy.data.meshes.remove(me)
        U = uv(V) if uv else None
        self.add(V, F, U, color(V) if callable(color) else color, mat, cell, w)
        return V

    def soften(self, V, centre, stretch=(1, 1, 1)):
        """Replace the last sculpt's normals with those of a smooth egg, the usual anime-face trick."""
        n = norm((V - np.asarray(centre, float)) / np.asarray(stretch, float))
        for i, q in enumerate(n):
            self.N[self.n - len(V) + i] = tuple(q)

    def soft_since(self, n0, normals):
        """Give everything added since vertex n0 one shared outward normal (fur tufts, leaves)."""
        q = tuple(norm(normals))
        for i in range(n0, self.n):
            self.N[i] = q

    def tris(self):
        return sum(len(f) - 2 for f in self.F)

    def build(self, name, mats, parent=None, loc=(0, 0, 0), rot=(0, 0, 0), scale=1, arm=None, sharp=42):
        me = bpy.data.meshes.new(name)
        me.from_pydata(np.vstack(self.V).tolist(), [], self.F)
        for m in mats:
            me.materials.append(m)
        me.polygons.foreach_set('material_index', self.M)
        me.uv_layers.new(name='UVMap').data.foreach_set('uv', np.vstack(self.UV).ravel())
        C = np.vstack(self.C)
        me.color_attributes.new('Color', 'FLOAT_COLOR', 'CORNER').data.foreach_set('color', np.c_[C, np.ones(len(C))].ravel())
        me.polygons.foreach_set('use_smooth', [True] * len(self.F))
        me.update()
        me.set_sharp_from_angle(angle=math.radians(sharp))
        me.validate()
        if self.N:
            cn = np.empty(len(me.loops) * 3)
            me.corner_normals.foreach_get('vector', cn)
            cn = cn.reshape(-1, 3)
            for k, l in enumerate(me.loops):
                if l.vertex_index in self.N:
                    cn[k] = norm(np.array(self.N[l.vertex_index]) * .72 + cn[k] * .28)
            me.normals_split_custom_set(cn.tolist())
            soft = me.attributes.new('soft', 'FLOAT', 'POINT')
            soft.data.foreach_set('value', [float(i in self.N) for i in range(len(me.vertices))])
        ob = bpy.data.objects.new(name, me)
        bpy.context.collection.objects.link(ob)
        ob.location, ob.rotation_euler, ob.scale = loc, rot, (scale,) * 3
        if arm:
            groups = {}
            for i, d in enumerate(self.W):
                d = {d: 1.} if isinstance(d, str) else (d or {arm.data.bones[0].name: 1.})
                top = sorted(d.items(), key=lambda q: -q[1])[:4]
                t = sum(q[1] for q in top)
                for b, v in top:
                    if v / t > .01:
                        if b not in groups:
                            groups[b] = ob.vertex_groups.new(name=b)
                        groups[b].add([i], v / t, 'REPLACE')
            ob.parent = arm
            ob.modifiers.new('Armature', 'ARMATURE').object = arm
        elif parent:
            ob.parent = parent
        return ob

# ---- signed distance primitives, all taking (n,3) points
def ell(P, c, r, R=None):
    q = P - np.asarray(c, float)
    if R is not None:
        q = q @ R
    r = np.asarray(r, float)
    k0 = np.linalg.norm(q / r, axis=1)
    return k0 * (k0 - 1) / (np.linalg.norm(q / r ** 2, axis=1) + 1e-9)

def cap(P, a, b, ra, rb=None):
    a, b = np.asarray(a, float), np.asarray(b, float)
    rb = ra if rb is None else rb
    t = np.clip((P - a) @ (b - a) / ((b - a) @ (b - a) + 1e-12), 0, 1)
    return np.linalg.norm(P - a - t[:, None] * (b - a), axis=1) - (ra + (rb - ra) * t)

def join(k, *d):
    r = d[0]
    for e in d[1:]:
        h = np.clip(.5 + .5 * (e - r) / k, 0, 1)
        r = e + (r - e) * h - k * h * (1 - h)
    return r

def cut(k, a, b):
    return -join(k, -a, b)

def rx(a): return np.array(Matrix.Rotation(a, 3, 'X'))
def ry(a): return np.array(Matrix.Rotation(a, 3, 'Y'))
def rz(a): return np.array(Matrix.Rotation(a, 3, 'Z'))

def bone_weights(bones, power=4, only=None):
    """Smooth weights from distance to bone segments {name:(head,tail,radius)}."""
    items = [(k, v) for k, v in bones.items() if only is None or k in only]
    def f(V):
        D = np.stack([np.maximum(cap(V, h, t, 0) / r, .05) for _, (h, t, r) in items], 1)
        W = D ** -power
        W /= W.sum(1, keepdims=True)
        return [{items[j][0]: W[i, j] for j in np.argsort(-W[i])[:4]} for i in range(len(V))]
    return f

def armature(name, bones, parent=None, loc=(0, 0, 0), rot=(0, 0, 0), scale=1):
    """bones: list of (name, parent, head, tail, deform)."""
    ad = bpy.data.armatures.new(name)
    ob = bpy.data.objects.new(name, ad)
    bpy.context.collection.objects.link(ob)
    bpy.context.view_layer.objects.active = ob
    bpy.ops.object.mode_set(mode='EDIT')
    for n, p, h, t, deform in bones:
        b = ad.edit_bones.new(n)
        b.head, b.tail, b.use_deform = h, t, deform
        if p:
            b.parent = ad.edit_bones[p]
    bpy.ops.object.mode_set(mode='OBJECT')
    ob.parent = parent
    ob.location, ob.rotation_euler, ob.scale = loc, rot, (scale,) * 3
    for b in ob.pose.bones:
        b.rotation_mode = 'QUATERNION'
    return ob

def turn(arm, name, axis, angle):
    """Rotate a pose bone about an armature-space axis through its head."""
    b = arm.pose.bones[name]
    m = b.bone.matrix_local.to_3x3()
    b.rotation_quaternion = Matrix.Rotation(angle, 3, m.inverted() @ Vector(axis)).to_quaternion()

def key(arm, frame, *names):
    for n in names:
        b = arm.pose.bones[n]
        b.keyframe_insert('rotation_quaternion', frame=frame)
        b.keyframe_insert('location', frame=frame)

def frames(P, side0):
    """Parallel-transported side vectors for a ribbon path."""
    T = norm(np.gradient(P, axis=0))
    S = np.zeros_like(P)
    q = np.asarray(side0, float)
    for i in range(len(P)):
        q = norm(q - T[i] * (q @ T[i]))
        S[i] = q
    return S

def front(f, x, z, y0=-.4, y1=.02, back=False):
    """First surface hit along Y, for laying collars and trims onto a sculpt."""
    ys = np.linspace(y1, y0, 160) if back else np.linspace(y0, y1, 160)
    d = f(np.stack([np.full(160, x), ys, np.full(160, z)], 1))
    i = int(np.argmax(d < 0)) if (d < 0).any() else 159
    return ys[max(0, i - 1)]

def animate(arm, name, n, pose, step=3):
    """Key every bone returned by pose(t in 0..1) -> {bone: (offset, [(axis, angle), ...])}; loops cleanly."""
    ad = arm.animation_data_create()
    ad.action = bpy.data.actions.new(name)
    for f in range(0, n + 1, step):
        for b, (o, rots) in pose((f % n) / n).items():
            p = arm.pose.bones[b]
            m = p.bone.matrix_local.to_3x3()
            q = Matrix.Identity(3)
            for ax, an in rots:
                q = Matrix.Rotation(an, 3, m.inverted() @ Vector(ax)) @ q
            p.rotation_quaternion = q.to_quaternion()
            p.location = m.inverted() @ Vector(o)
            key(arm, f, b)
    return ad.action

def ik(arm, bone, target, pole, length=2, angle=None):
    """Two-bone IK; picks the pole angle that keeps the modelled elbow direction."""
    c = arm.pose.bones[bone].constraints.new('IK')
    c.target, c.subtarget, c.chain_count = arm, target, length
    c.pole_target, c.pole_subtarget = arm, pole
    fore = arm.data.bones[bone]; up = fore.parent
    a, b, e = up.head_local, up.tail_local, fore.tail_local
    q = arm.data.bones[pole].head_local
    ax = (e - a).normalized()
    pv = ax.cross(q - a).cross(ax)
    x = up.matrix_local.to_3x3() @ Vector((1, 0, 0))
    px = x - ax * x.dot(ax)
    s = -1 if px.cross(pv).dot(ax) < 0 else 1
    c.pole_angle = s * px.angle(pv) if angle is None else angle
    # refine numerically: the solver's convention differs by bone roll
    best = None
    for step, span in ((tau / 12, 12), (tau / 48, 6), (tau / 192, 6)):
        mid = best[1] if best else 0
        for k in range(span):
            c.pole_angle = mid + (k - span // 2) * step
            bpy.context.view_layer.update()
            d = (arm.pose.bones[up.name].tail - b).length
            if best is None or d < best[0]:
                best = (d, c.pole_angle)
    c.pole_angle = best[1]
    return best

def hand(g, W, d, n, w, color, size=1., curl=(.35, .4, .5, .6), thumb=.6, tris=480, point=False, elbow=None, shoulder=None):
    """Slim sculpted hand: wrist W, finger direction d, palm normal n. With `elbow`, the bare
    forearm is part of the same skin, so nothing can part at the wrist."""
    if elbow is not None:
        d = norm(norm(d) + .35 * norm(np.asarray(W, float) - elbow))  # ease the bend at the wrist
    d = norm(d); n = norm(np.asarray(n, float) - d * (np.asarray(n, float) @ d)); s = np.cross(d, n)
    W = np.asarray(W, float)
    bones = [(W - d * .02 * size, W + d * .03 * size, .0135 * size, .013 * size)]
    for i, (o, L) in enumerate(((-.0165, .060), (-.0055, .068), (.0055, .063), (.016, .050)) if elbow is None else ((-.0165, .068), (-.0055, .076), (.0055, .071), (.016, .057))):
        p = W + (d * .052 + s * o) * size
        c = curl[i]
        a, r = 0, .0060
        bones.append((W + (d * .02 + s * o * .7) * size, p, .010 * size, .0082 * size))
        for k in range(3):
            q = p + (d * math.cos(a + c * .5) + n * math.sin(a + c * .5) + s * o * 1.5) * L * [.42, .32, .26][k] * size
            bones.append((p, q, r * size, (r - .0008) * size)); p = q; a += c; r -= .0009
    p = W + (d * .018 - s * .016) * size
    for k, L in enumerate((.026, .02)):
        q = p + norm(d * .75 - s * (.75 - k * .5) + n * thumb * .5) * L * size
        bones.append((p, q, .0078 * size, .0062 * size)); p = q
    if elbow is not None:
        E = np.asarray(elbow, float)
        k = W + (E - W) * .38
        fore = [(W + d * .022 * size, W, .0112 * size, .0112 * size), (W, k, .0112 * size, .0142 * size), (k, E, .0142 * size, .0180 * size), (E, E + (np.asarray(shoulder, float) - E) * .4, .0180 * size, .0190 * size)]
        bones[0] = (W + d * .004 * size, W + d * .032 * size, .0112 * size, .0125 * size)
    def f(P):
        palm = join(.0035 * size, *[cap(P, *b) for b in bones])
        return palm if elbow is None else join(.010 * size, palm, *[cap(P, *b) for b in fore])
    pts = np.array([b[i] for b in bones + (fore if elbow is not None else []) for i in (0, 1)])
    g.sculpt(f, pts.min(0) - .02 * size, pts.max(0) + .02 * size, .0025 * size, tris, color, w=w, relax=1)

def lock(g, path, width, w=None, n=14, flat=.42, outward=None, color='#ffffff', sides=6, taper=(.55, 1, .75, .06), cell='hair'):
    """A tapered, flattened strand of hair lying on the head."""
    P = curve(path, n)
    up = norm(P - outward) if outward is not None else (0, -1, .01)
    r = interp(np.linspace(0, 1, n), np.linspace(0, 1, len(taper)), taper) * width / 2
    g.tube(P, r, sides, up=up, flat=flat, cell=cell, color=color, w=w, cap=(True, True))

def swept_hair(g, head, base, flow, face, thick, grooves, depth, lo, hi, w, tris=2600, nape=lambda q: .03 - q[:, 2] - .25 * q[:, 1], part=0, tint='#ffffff'):
    """One sculpted mass of combed hair. flow(q) -> (angle along which strands fan, distance from where they gather)."""
    def sdf(P):
        q = P - base
        a, r = flow(q)
        e = face(q) + .0009 * np.sin(a * grooves * 1.5)
        t = smooth(e, -.002, .045)
        strand = np.abs(np.sin(a * grooves / 2)) ** .7 * .65 + np.abs(np.sin(a * grooves * .81 + .6)) * .35
        d = head(P) - .0012 - thick * t - depth * t * (strand - .5)
        if part:
            d = d + part * np.exp(-(q[:, 0] / .0055) ** 2) * smooth(-q[:, 1], -.02, .02) * smooth(q[:, 2], .12, .17)
        return np.maximum(cut(.003, d, e), nape(q))
    def uv(V):
        a, r = flow(V - base)
        u = (a * grooves / 12) % 2
        return np.stack([np.where(u > 1, 2 - u, u), np.clip(1 - r / .26, 0, 1)], -1)
    V = g.sculpt(sdf, base + A(*lo), base + A(*hi), .0044, tris, tint, 'hair', uv, w=w, relax=2)
    return sdf

def grad(f, P, h=.002):
    P = np.asarray(P, float)
    return norm(np.stack([f(P + np.eye(3)[k] * h) - f(P - np.eye(3)[k] * h) for k in range(3)], 1))

def laid_strip(g, f, path, width, off, cell, color, w, across=3, reps=1):
    """Lay cloth trim on a sculpt: every vertex is pushed out to an even height above the surface."""
    P = np.asarray(path, float)
    S = norm(np.cross(np.gradient(P, axis=0), grad(f, P)))
    t = np.linspace(-.5, .5, across + 1) * width
    R = P[:, None] + S[:, None] * t[None, :, None]
    Q = R.reshape(-1, 3)
    for _ in range(4):
        Q = Q + grad(f, Q) * (off - f(Q))[:, None]
    g.loft(Q.reshape(R.shape), False, cell=cell, reps=(1, reps), color=color, w=w, flip=True)

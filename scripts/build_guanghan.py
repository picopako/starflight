"""
High-detail Blender Python (bpy) 3D builder for Starflight's Guanghan Palace (广寒宫).
Combines true 360-degree architectural & sculpted 3D geometry with hand-painted guofeng
PBR textures (UV-mapped and embedded into public/models/guanghan.glb) so the 3D scene
matches the visual richness of the approved concept art without any 2D paper flatness.
"""
import math
import os
import random
import bpy
import bmesh
from mathutils import Vector

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
ROOT_DIR = os.path.dirname(SCRIPT_DIR)
PLAQUE_PATH = os.path.join(ROOT_DIR, "public", "maps", "guanghan_plaque.png")
TEX_DIR = "/tmp/gh_tex"
OUT_GLB = os.path.join(ROOT_DIR, "public", "models", "guanghan.glb")
PREVIEW_IMG = "/tmp/blender_guanghan_preview.png"

os.makedirs(os.path.dirname(OUT_GLB), exist_ok=True)
random.seed(42)

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene


# ---------- Material Helpers ----------
def make_mat(name, color, roughness=0.52, metallic=0.0, emission=None, emission_strength=0.0):
    m = bpy.data.materials.new(name)
    bsdf = m.node_tree.nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = (*color, 1.0)
    bsdf.inputs["Roughness"].default_value = roughness
    bsdf.inputs["Metallic"].default_value = metallic
    if emission is not None and emission_strength > 0 and "Emission Color" in bsdf.inputs:
        bsdf.inputs["Emission Color"].default_value = (*emission, 1.0)
        bsdf.inputs["Emission Strength"].default_value = emission_strength
    return m


def make_tex_mat(name, img_path, roughness=0.45, metallic=0.0, emission_strength=0.22, alpha_clip=False, repeat=(1, 1)):
    m = bpy.data.materials.new(name)
    nt = m.node_tree
    bsdf = nt.nodes.get("Principled BSDF")
    tex = nt.nodes.new("ShaderNodeTexImage")
    tex.image = bpy.data.images.load(img_path)
    if repeat != (1, 1):
        tc = nt.nodes.new("ShaderNodeTexCoord")
        mp = nt.nodes.new("ShaderNodeMapping")
        mp.inputs["Scale"].default_value = (repeat[0], repeat[1], 1.0)
        nt.links.new(tc.outputs["UV"], mp.inputs["Vector"])
        nt.links.new(mp.outputs["Vector"], tex.inputs["Vector"])
    nt.links.new(tex.outputs["Color"], bsdf.inputs["Base Color"])
    bsdf.inputs["Roughness"].default_value = roughness
    bsdf.inputs["Metallic"].default_value = metallic
    if emission_strength > 0 and "Emission Color" in bsdf.inputs:
        nt.links.new(tex.outputs["Color"], bsdf.inputs["Emission Color"])
        bsdf.inputs["Emission Strength"].default_value = emission_strength
    if alpha_clip:
        nt.links.new(tex.outputs["Alpha"], bsdf.inputs["Alpha"])
        m.blend_method = "CLIP" if hasattr(m, "blend_method") else "HASHED"
        m.use_backface_culling = False
    return m


MAT = {
    "jade_white": make_tex_mat("JadeWhite", f"{TEX_DIR}/jadeRelief.png", roughness=0.40, emission_strength=0.14, repeat=(2, 1)),
    "jade_solid": make_mat("JadeSolid", (0.90, 0.92, 0.96), roughness=0.38, emission=(0.08, 0.12, 0.18), emission_strength=0.14),
    "crimson": make_mat("CrimsonLacquer", (0.62, 0.11, 0.12), roughness=0.28, metallic=0.08, emission=(0.14, 0.02, 0.02), emission_strength=0.16),
    "gold": make_mat("GildedGold", (0.96, 0.77, 0.28), roughness=0.22, metallic=0.84, emission=(0.38, 0.24, 0.04), emission_strength=0.28),
    "roof": make_tex_mat("CeladonRoof", f"{TEX_DIR}/roof.png", roughness=0.28, metallic=0.14, emission_strength=0.24, repeat=(3, 2)),
    "frieze": make_tex_mat("BeamFrieze", f"{TEX_DIR}/beamFrieze.png", roughness=0.38, emission_strength=0.28, repeat=(3, 1)),
    "celadon_dark": make_mat("CeladonDark", (0.09, 0.34, 0.38), roughness=0.36, metallic=0.10, emission=(0.03, 0.12, 0.14), emission_strength=0.20),
    "lattice_glow": make_tex_mat("LatticeGlow", f"{TEX_DIR}/latticeGlow.png", roughness=0.25, emission_strength=1.35),
    "lantern_glow": make_mat("LanternGlow", (1.0, 0.44, 0.18), roughness=0.25, emission=(1.0, 0.52, 0.18), emission_strength=2.2),
    "wood_dark": make_mat("TimberDark", (0.28, 0.16, 0.10), roughness=0.72),
    "bark": make_tex_mat("OsmanthusBark", f"{TEX_DIR}/bark.png", roughness=0.82, emission_strength=0.08, repeat=(2, 4)),
    "notch_gold": make_mat("NotchGold", (1.0, 0.84, 0.34), roughness=0.25, emission=(1.0, 0.74, 0.20), emission_strength=2.6),
    "frond": make_tex_mat("OsmanthusFrond", f"{TEX_DIR}/frond.png", roughness=0.58, emission_strength=0.36, alpha_clip=True),
    "change_face": make_tex_mat("ChangeFace", f"{TEX_DIR}/changeFace.png", roughness=0.42, emission_strength=0.24),
    "change_dress": make_tex_mat("ChangeDress", f"{TEX_DIR}/changeDress.png", roughness=0.40, emission_strength=0.26, repeat=(2, 1)),
    "skin_change": make_mat("SkinChange", (0.99, 0.88, 0.80), roughness=0.44, emission=(0.14, 0.10, 0.08), emission_strength=0.14),
    "wugang_face": make_tex_mat("WugangFace", f"{TEX_DIR}/wugangFace.png", roughness=0.48, emission_strength=0.18),
    "skin_wugang": make_mat("SkinWugang", (0.92, 0.75, 0.63), roughness=0.50),
    "hair": make_mat("HairInk", (0.06, 0.07, 0.11), roughness=0.32, metallic=0.06),
    "silk_ribbon": make_mat("SilkRibbon", (1.0, 0.91, 0.60), roughness=0.24, emission=(1.0, 0.85, 0.45), emission_strength=0.92),
    "tunic_indigo": make_mat("TunicIndigo", (0.19, 0.32, 0.48), roughness=0.60, emission=(0.05, 0.10, 0.16), emission_strength=0.16),
    "pants_slate": make_mat("PantsSlate", (0.12, 0.19, 0.30), roughness=0.68),
    "boot_brown": make_mat("BootBrown", (0.18, 0.12, 0.09), roughness=0.65),
    "iron_blade": make_mat("IronBlade", (0.84, 0.90, 0.96), roughness=0.16, metallic=0.94, emission=(0.20, 0.32, 0.40), emission_strength=0.26),
    "rabbit_fur": make_mat("RabbitFur", (0.98, 0.97, 0.96), roughness=0.60, emission=(0.16, 0.18, 0.24), emission_strength=0.18),
    "rabbit_pink": make_mat("RabbitPink", (0.98, 0.64, 0.72), roughness=0.48),
    "ruby_eye": make_mat("RubyEye", (0.80, 0.06, 0.14), roughness=0.06, metallic=0.12, emission=(0.50, 0.03, 0.06), emission_strength=0.65),
    "eye_white": make_mat("EyeWhite", (1.0, 1.0, 1.0), roughness=0.1, emission=(0.95, 0.98, 1.0), emission_strength=0.9),
    "mortar": make_tex_mat("MortarLotus", f"{TEX_DIR}/mortarLotus.png", roughness=0.26, metallic=0.08, emission_strength=0.26, repeat=(2, 1)),
    "elixir_gold": make_mat("ElixirGold", (1.0, 0.88, 0.38), roughness=0.18, emission=(1.0, 0.80, 0.25), emission_strength=2.6),
    "plaque": make_tex_mat("PlaqueSealScript", PLAQUE_PATH, roughness=0.30, emission_strength=0.82),
}


# ---------- Geometry & UV Helpers ----------
def link_obj(obj, parent=None):
    scene.collection.objects.link(obj)
    if parent is not None:
        obj.parent = parent
    return obj


def make_empty(name, loc=(0, 0, 0), rot=(0, 0, 0), parent=None):
    e = bpy.data.objects.new(name, None)
    e.location = loc
    e.rotation_euler = rot
    return link_obj(e, parent)


def set_smooth(obj):
    if obj.type == "MESH":
        for p in obj.data.polygons:
            p.use_smooth = True


def box_uv(bm, scale=1.0):
    uv_layer = bm.loops.layers.uv.verify()
    for f in bm.faces:
        n = f.normal
        ax, ay, az = abs(n.x), abs(n.y), abs(n.z)
        for lp in f.loops:
            co = lp.vert.co
            if az >= ax and az >= ay:
                lp[uv_layer].uv = (co.x * scale + 0.5, co.y * scale + 0.5)
            elif ax >= ay:
                lp[uv_layer].uv = (co.y * scale + 0.5, co.z * scale + 0.5)
            else:
                lp[uv_layer].uv = (co.x * scale + 0.5, co.z * scale + 0.5)


def add_box(name, size, loc=(0, 0, 0), rot=(0, 0, 0), mat=None, parent=None, bevel=0.0, uv_scale=0.5):
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    bmesh.ops.scale(bm, vec=Vector(size), verts=bm.verts)
    if bevel > 0:
        bmesh.ops.bevel(bm, geom=list(bm.edges), offset=bevel, segments=2, affect="EDGES")
    box_uv(bm, uv_scale)
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(name, mesh)
    obj.location = loc
    obj.rotation_euler = rot
    if mat:
        obj.data.materials.append(mat)
    if bevel > 0:
        set_smooth(obj)
    return link_obj(obj, parent)


def add_cyl(name, r1, r2, depth, segs=16, loc=(0, 0, 0), rot=(0, 0, 0), mat=None, parent=None):
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=segs, radius1=r1, radius2=r2, depth=depth)
    box_uv(bm, 0.5)
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(name, mesh)
    obj.location = loc
    obj.rotation_euler = rot
    if mat:
        obj.data.materials.append(mat)
    set_smooth(obj)
    return link_obj(obj, parent)


def add_sphere(name, r, scale=(1, 1, 1), segs=24, rings=18, loc=(0, 0, 0), rot=(0, 0, 0), mat=None, parent=None, spherical_uv=False):
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=segs, v_segments=rings, radius=r)
    if spherical_uv:
        # Map -Y front directly to u = 0.5, v = 0.5 (so anime face textures sit dead center on -Y!)
        uv_layer = bm.loops.layers.uv.verify()
        for f in bm.faces:
            for lp in f.loops:
                p = lp.vert.co.normalized()
                # atan2(x, -y) = 0 at front (-Y), +pi/2 at right (+X), -pi/2 at left (-X)
                u = 0.5 + math.atan2(p.x, -p.y) / math.tau
                v = 0.5 + math.asin(max(-1.0, min(1.0, p.z))) / math.pi
                lp[uv_layer].uv = (u, v)
    bmesh.ops.scale(bm, vec=Vector(scale), verts=bm.verts)
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(name, mesh)
    obj.location = loc
    obj.rotation_euler = rot
    if mat:
        obj.data.materials.append(mat)
    set_smooth(obj)
    return link_obj(obj, parent)


def add_torus(name, major_r, minor_r, maj_seg=28, min_seg=10, arc=math.tau, loc=(0, 0, 0), rot=(0, 0, 0), mat=None, parent=None):
    bm = bmesh.new()
    verts_grid = []
    closed = abs(arc - math.tau) < 1e-4
    steps = maj_seg if closed else maj_seg + 1
    for i in range(steps):
        a = (i / maj_seg) * arc
        ca, sa = math.cos(a), math.sin(a)
        ring = []
        for j in range(min_seg):
            b = (j / min_seg) * math.tau
            rr = major_r + minor_r * math.cos(b)
            z = minor_r * math.sin(b)
            ring.append(bm.verts.new((rr * ca, rr * sa, z)))
        verts_grid.append(ring)
    n = len(verts_grid)
    for i in range(n - (0 if closed else 1)):
        r0 = verts_grid[i]
        r1 = verts_grid[(i + 1) % n]
        for j in range(min_seg):
            j1 = (j + 1) % min_seg
            bm.faces.new((r0[j], r1[j], r1[j1], r0[j1]))
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(name, mesh)
    obj.location = loc
    obj.rotation_euler = rot
    if mat:
        obj.data.materials.append(mat)
    set_smooth(obj)
    return link_obj(obj, parent)


def add_lathe(name, profile_rz, segs=28, loc=(0, 0, 0), rot=(0, 0, 0), mat=None, parent=None):
    bm = bmesh.new()
    rings = []
    z0, z1 = profile_rz[0][1], profile_rz[-1][1]
    zspan = max(1e-4, z1 - z0)
    for r, z in profile_rz:
        ring = []
        rr = max(r, 0.0005)
        for i in range(segs):
            a = i * math.tau / segs
            ring.append(bm.verts.new((rr * math.cos(a), rr * math.sin(a), z)))
        rings.append(ring)
    uv_layer = bm.loops.layers.uv.verify()
    for k in range(len(rings) - 1):
        r0, r1 = rings[k], rings[k + 1]
        v0 = (profile_rz[k][1] - z0) / zspan
        v1 = (profile_rz[k + 1][1] - z0) / zspan
        for i in range(segs):
            i1 = (i + 1) % segs
            f = bm.faces.new((r0[i], r0[i1], r1[i1], r1[i]))
            u0, u1 = i / segs, (i + 1) / segs
            for lp, uv in zip(f.loops, [(u0, v0), (u1, v0), (u1, v1), (u0, v1)]):
                lp[uv_layer].uv = uv
    bm.faces.new(rings[0][::-1])
    bm.faces.new(rings[-1])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(name, mesh)
    obj.location = loc
    obj.rotation_euler = rot
    if mat:
        obj.data.materials.append(mat)
    set_smooth(obj)
    return link_obj(obj, parent)


def add_curve_tube(name, pts_xyzr, bevel_res=6, mat=None, parent=None):
    cd = bpy.data.curves.new(name, type="CURVE")
    cd.dimensions = "3D"
    cd.bevel_depth = 1.0
    cd.bevel_resolution = bevel_res
    cd.use_fill_caps = True
    sp = cd.splines.new("POLY")
    sp.points.add(len(pts_xyzr) - 1)
    for i, (x, y, z, r) in enumerate(pts_xyzr):
        sp.points[i].co = (x, y, z, 1.0)
        sp.points[i].radius = r
    obj = bpy.data.objects.new(name, cd)
    if mat:
        obj.data.materials.append(mat)
    return link_obj(obj, parent)


ROOT = make_empty("GuanghanRoot")


# ---------- 1. HIGH-DETAIL 3D GUANGHAN PALACE (广寒宫主殿) ----------
def build_palace():
    pal = make_empty("Palace", parent=ROOT)

    # Carved three-tier White-Jade Sumeru Terrace (汉白玉须弥座) with cloud-scroll relief
    add_box("Terrace_1", (8.2, 5.8, 0.30), (0, 0, 0.15), mat=MAT["jade_white"], parent=pal, bevel=0.025, uv_scale=0.35)
    add_box("Terrace_2", (7.3, 5.0, 0.28), (0, 0, 0.44), mat=MAT["jade_white"], parent=pal, bevel=0.025, uv_scale=0.35)
    add_box("Terrace_3", (6.5, 4.3, 0.26), (0, 0, 0.71), mat=MAT["jade_white"], parent=pal, bevel=0.025, uv_scale=0.35)
    # Ceremonial stairs & sloped carved cheek walls
    for i in range(5):
        add_box(f"Step_{i}", (2.25, 0.34, 0.14), (0, -3.02 + i * 0.25, 0.07 + i * 0.16), mat=MAT["jade_solid"], parent=pal, bevel=0.015)
    for s in (-1, 1):
        add_box(f"StepCheek_{s}", (0.18, 1.42, 0.28), (s * 1.18, -2.50, 0.44), rot=(-0.55, 0, 0), mat=MAT["jade_white"], parent=pal, bevel=0.02)

    # Wrap-around carved jade balustrades with relief panels & lotus-bud posts
    def railing_segment(p0, p1, z_base):
        v0, v1 = Vector(p0), Vector(p1)
        mid = (v0 + v1) * 0.5
        diff = v1 - v0
        length = diff.length
        ang = math.atan2(diff.y, diff.x)
        add_box("RailTop", (length, 0.08, 0.07), (mid.x, mid.y, z_base + 0.54), (0, 0, ang), MAT["jade_solid"], pal, 0.01)
        add_box("RailPanel", (length, 0.055, 0.34), (mid.x, mid.y, z_base + 0.29), (0, 0, ang), MAT["jade_white"], pal, 0.008, uv_scale=0.5)
        add_box("RailBot", (length, 0.08, 0.07), (mid.x, mid.y, z_base + 0.07), (0, 0, ang), MAT["jade_solid"], pal, 0.01)

    def post(x, y, z_base):
        add_box("Post", (0.11, 0.11, 0.66), (x, y, z_base + 0.33), mat=MAT["jade_solid"], parent=pal, bevel=0.012)
        add_sphere("LotusFinial", 0.068, (1, 1, 1.28), 12, 8, (x, y, z_base + 0.70), mat=MAT["jade_solid"], parent=pal)

    z_deck = 0.84
    for x in (-3.15, -2.18, -1.22, 1.22, 2.18, 3.15):
        post(x, -2.06, z_deck)
    railing_segment((-3.15, -2.06, 0), (-1.22, -2.06, 0), z_deck)
    railing_segment((1.22, -2.06, 0), (3.15, -2.06, 0), z_deck)
    for s in (-1, 1):
        for y in (-1.0, 0.0, 1.0, 2.04):
            post(s * 3.15, y, z_deck)
        railing_segment((s * 3.15, -2.06, 0), (s * 3.15, 2.04, 0), z_deck)

    # Main Hall walls, warm glowing lattice Moon-Gate & side windows
    add_box("HallCore", (5.1, 2.85, 2.48), (0, 0.22, 2.08), mat=MAT["crimson"], parent=pal, bevel=0.03)
    # Recessed Moon-Gate glowing lattice circle + golden filigree surround
    add_cyl("MoonGateGlow", 0.96, 0.96, 0.08, 36, (0, -1.19, 1.92), (math.pi / 2, 0, 0), MAT["lattice_glow"], pal)
    add_torus("MoonGateFrame", 0.98, 0.09, 36, 12, math.tau, (0, -1.23, 1.92), (math.pi / 2, 0, 0), MAT["crimson"], pal)
    add_torus("MoonGateGold", 1.05, 0.03, 36, 8, math.tau, (0, -1.25, 1.92), (math.pi / 2, 0, 0), MAT["gold"], pal)
    for s in (-1, 1):
        add_box(f"WinGlow_{s}", (1.02, 0.06, 1.26), (s * 1.78, -1.20, 1.94), mat=MAT["lattice_glow"], parent=pal, uv_scale=0.8)
        add_box(f"WinGoldT_{s}", (1.08, 0.09, 0.06), (s * 1.78, -1.22, 2.58), mat=MAT["gold"], parent=pal)
        add_box(f"WinGoldB_{s}", (1.08, 0.09, 0.06), (s * 1.78, -1.22, 1.30), mat=MAT["gold"], parent=pal)

    # 8 Crimson Pillars + Golden Drum Bases + Full-Width Painted Beam & 3D Dougong Bracket Frieze
    for x in (-2.75, -1.32, 1.32, 2.75):
        for y in (-1.52, 1.52):
            add_cyl("Pillar", 0.125, 0.108, 2.54, 16, (x, y, 2.11), mat=MAT["crimson"], parent=pal)
            add_cyl("PillarBase", 0.21, 0.16, 0.18, 16, (x, y, 0.93), mat=MAT["gold"], parent=pal)
    # Painted Tang/Song architrave frieze (青绿金龙彩画额枋)
    add_box("FrontFrieze", (5.8, 0.22, 0.34), (0, -1.52, 3.16), mat=MAT["frieze"], parent=pal, bevel=0.015, uv_scale=0.55)
    add_box("BackFrieze", (5.8, 0.22, 0.34), (0, 1.52, 3.16), mat=MAT["frieze"], parent=pal, bevel=0.015, uv_scale=0.55)
    # Dense row of 3D Dougong bracket clusters across front eaves (密排斗拱群)
    for i in range(13):
        dx = -2.88 + i * 0.48
        add_box(f"DougongA_{i}", (0.18, 0.28, 0.10), (dx, -1.56, 3.36), mat=MAT["celadon_dark"], parent=pal)
        add_box(f"DougongB_{i}", (0.28, 0.42, 0.09), (dx, -1.62, 3.45), mat=MAT["gold"], parent=pal)

    # True 3D Curved Double-Tiered Glazed Roof with UV-Mapped Tiles, 3D Tile Ribs & Golden Eave Caps (瓦当)
    def build_curved_roof(name, w, d, h, z_base, lift=0.62, tile_ribs=22):
        bm = bmesh.new()
        nx, ny = 30, 20
        grid_top, grid_bot = [], []
        thick = 0.11

        def roof_z(u, v):
            au, av = abs(u), abs(v)
            ridge_u = max(0.0, (au - 0.26) / 0.74)
            s = max(ridge_u, av)
            slope = h * ((1.0 - min(1.0, s)) ** 1.68)
            corner = ((au * av) ** 1.85) * lift
            flare = (max(au, av) ** 3.2) * 0.12
            return z_base + slope + corner + flare

        for j in range(ny + 1):
            row_t, row_b = [], []
            v = (j / ny) * 2.0 - 1.0
            for i in range(nx + 1):
                u = (i / nx) * 2.0 - 1.0
                z = roof_z(u, v)
                row_t.append(bm.verts.new((u * w * 0.5, v * d * 0.5, z)))
                row_b.append(bm.verts.new((u * w * 0.5, v * d * 0.5, z - thick)))
            grid_top.append(row_t)
            grid_bot.append(row_b)

        uv_layer = bm.loops.layers.uv.verify()
        for j in range(ny):
            v0, v1 = j / ny, (j + 1) / ny
            for i in range(nx):
                u0, u1 = i / nx, (i + 1) / nx
                ft = bm.faces.new((grid_top[j][i], grid_top[j][i + 1], grid_top[j + 1][i + 1], grid_top[j + 1][i]))
                for lp, uv in zip(ft.loops, [(u0, v0), (u1, v0), (u1, v1), (u0, v1)]):
                    lp[uv_layer].uv = uv
                fb = bm.faces.new((grid_bot[j][i], grid_bot[j + 1][i], grid_bot[j + 1][i + 1], grid_bot[j][i + 1]))
                for lp, uv in zip(fb.loops, [(u0, v0), (u0, v1), (u1, v1), (u1, v0)]):
                    lp[uv_layer].uv = uv
        for i in range(nx):
            bm.faces.new((grid_top[0][i], grid_bot[0][i], grid_bot[0][i + 1], grid_top[0][i + 1]))
            bm.faces.new((grid_top[ny][i], grid_top[ny][i + 1], grid_bot[ny][i + 1], grid_bot[ny][i]))
        for j in range(ny):
            bm.faces.new((grid_top[j][0], grid_top[j + 1][0], grid_bot[j + 1][0], grid_bot[j][0]))
            bm.faces.new((grid_top[j][nx], grid_bot[j][nx], grid_bot[j + 1][nx], grid_top[j + 1][nx]))
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
        mesh = bpy.data.meshes.new(name)
        bm.to_mesh(mesh)
        bm.free()
        obj = bpy.data.objects.new(name, mesh)
        obj.data.materials.append(MAT["roof"])
        set_smooth(obj)
        link_obj(obj, pal)

        # Array of golden circular eave-end tile caps (金色瓦当) along the front eave edge
        for k in range(tile_ribs):
            u = -0.94 + (k / (tile_ribs - 1)) * 1.88
            ez = roof_z(u, -1.0)
            add_cyl(f"{name}_Wadang_{k}", 0.048, 0.048, 0.04, 10, (u * w * 0.5, -d * 0.5 - 0.01, ez - 0.03),
                    (math.pi / 2, 0, 0), MAT["gold"], pal)
        # Golden upturned corner hip ridges & miniature roof ridge guardians (垂脊脊兽)
        for sx in (-1, 1):
            for sy in (-1, 1):
                pts = []
                for step in range(9):
                    t = step / 8.0
                    u = sx * (0.28 + 0.72 * t)
                    v = sy * t
                    pts.append((u * w * 0.5, v * d * 0.5, roof_z(u, v) + 0.04, 0.042))
                add_curve_tube(f"{name}_Hip_{sx}_{sy}", pts, 4, MAT["gold"], pal)
                # Little golden roof guardian finial at each soaring corner
                cz = roof_z(sx, sy)
                add_sphere(f"{name}_Guardian_{sx}_{sy}", 0.08, (0.8, 0.8, 1.35), 8, 6,
                           (sx * w * 0.49, sy * d * 0.49, cz + 0.12), mat=MAT["gold"], parent=pal)

    build_curved_roof("LowerRoof", 7.8, 5.1, 1.12, 3.44, lift=0.66, tile_ribs=24)
    # Upper pavilion story with painted frieze & gilded trim
    add_box("UpperStory", (4.1, 2.45, 1.12), (0, 0.0, 4.30), mat=MAT["crimson"], parent=pal, bevel=0.02)
    add_box("UpperFrieze", (4.16, 2.50, 0.24), (0, 0.0, 4.74), mat=MAT["frieze"], parent=pal, uv_scale=0.5)
    build_curved_roof("UpperRoof", 5.8, 3.9, 1.24, 4.82, lift=0.60, tile_ribs=18)

    # Golden main ridge, lotus pagoda finial & Chiwen dragon-tail ridge beasts (正脊宝顶吻兽)
    add_box("MainRidge", (2.35, 0.18, 0.18), (0, 0, 6.10), mat=MAT["gold"], parent=pal, bevel=0.025)
    add_lathe("RoofFinial", [(0.26, 0.0), (0.21, 0.12), (0.14, 0.24), (0.20, 0.38), (0.09, 0.58), (0.01, 0.78)],
              18, (0, 0, 6.14), mat=MAT["gold"], parent=pal)
    for s in (-1, 1):
        add_torus(f"Chiwen_{s}", 0.20, 0.072, 18, 8, math.pi * 1.38, (s * 1.20, 0, 6.26),
                  (math.pi / 2, 0, 0.35 if s > 0 else math.pi - 0.35), MAT["gold"], pal)

    # 3D Carved Plaque Frame with authentic right-to-left Small Seal Script 「宮 寒 廣」
    add_box("PlaqueFrame", (2.28, 0.15, 0.92), (0, -1.29, 4.32), mat=MAT["gold"], parent=pal, bevel=0.025)
    bm = bmesh.new()
    v0 = bm.verts.new((-1.08, -1.38, 3.90))
    v1 = bm.verts.new((1.08, -1.38, 3.90))
    v2 = bm.verts.new((1.08, -1.38, 4.74))
    v3 = bm.verts.new((-1.08, -1.38, 4.74))
    face = bm.faces.new((v0, v1, v2, v3))
    uv_layer = bm.loops.layers.uv.new("UVMap")
    for loop, uv in zip(face.loops, [(0, 0), (1, 0), (1, 1), (0, 1)]):
        loop[uv_layer].uv = uv
    pmesh = bpy.data.meshes.new("PlaqueFace")
    bm.to_mesh(pmesh)
    bm.free()
    pobj = bpy.data.objects.new("PlaqueFace", pmesh)
    pobj.data.materials.append(MAT["plaque"])
    link_obj(pobj, pal)

    # 4 Articulated 3D Hexagonal Hanging Palace Lanterns
    for idx, (lx, ly, lz) in enumerate([(-2.85, -1.86, 3.52), (-1.62, -1.80, 3.48), (1.62, -1.80, 3.48), (2.85, -1.86, 3.52)]):
        lp = make_empty(f"Lantern_{idx}", (lx, ly, lz), parent=pal)
        add_cyl("Chain", 0.012, 0.012, 0.32, 6, (0, 0, -0.16), mat=MAT["gold"], parent=lp)
        add_cyl("CapTop", 0.22, 0.16, 0.06, 6, (0, 0, -0.32), mat=MAT["gold"], parent=lp)
        add_cyl("Body", 0.17, 0.14, 0.38, 6, (0, 0, -0.53), mat=MAT["lantern_glow"], parent=lp)
        add_cyl("CapBot", 0.15, 0.10, 0.05, 6, (0, 0, -0.74), mat=MAT["gold"], parent=lp)
        add_cyl("Tassel", 0.016, 0.045, 0.28, 8, (0, 0, -0.90), mat=MAT["crimson"], parent=lp)


# ---------- 2. REFINED UV-MAPPED 3D CHANG'E (嫦娥 + 3D 霓裳飘带) ----------
def build_change():
    ce = make_empty("ChangE", loc=(-1.35, -1.58, 0.84), rot=(0, 0, 0.22), parent=ROOT)

    # Flowing pleated celadon & moon-white Tang Ruqun gown with gilded cloud embroidery
    gown_prof = [
        (0.44, 0.0), (0.40, 0.24), (0.33, 0.58), (0.25, 0.90),
        (0.19, 1.14), (0.17, 1.29), (0.135, 1.42), (0.068, 1.48)
    ]
    add_lathe("ChangE_Gown", gown_prof, 32, (0, 0, 0), mat=MAT["change_dress"], parent=ce)
    add_torus("ChangE_Sash", 0.185, 0.026, 24, 10, math.tau, (0, 0, 1.18), mat=MAT["gold"], parent=ce)
    add_cyl("ChangE_Neck", 0.052, 0.058, 0.15, 14, (0, 0, 1.52), mat=MAT["skin_change"], parent=ce)

    # Sculpted 3D anime head with UV-mapped painted face (NO glued marble eyes!)
    head = make_empty("ChangE_Head", (0, 0, 1.72), parent=ce)
    add_sphere("HeadBase", 0.185, (0.94, 0.92, 1.08), 32, 24, (0, 0, 0), mat=MAT["change_face"], parent=head, spherical_uv=True)
    # Sculpted glossy black Tang Feixian hairstyle (飞仙髻) + side bangs + crescent tiara
    add_sphere("HairCap", 0.196, (0.97, 0.96, 1.00), 22, 16, (0, 0.032, 0.048), mat=MAT["hair"], parent=head)
    for s in (-1, 1):
        add_torus(f"FeixianBun_{s}", 0.088, 0.036, 18, 8, math.tau, (s * 0.135, 0.02, 0.21), (math.pi / 2, 0, s * 0.35), MAT["hair"], head)
        add_sphere(f"JadePearl_{s}", 0.022, (1, 1, 1), 10, 8, (s * 0.175, -0.04, 0.15), mat=MAT["gold"], parent=head)
        add_curve_tube(f"SideLock_{s}", [(s * 0.138, -0.06, 0.08, 0.032), (s * 0.158, -0.08, -0.08, 0.024), (s * 0.138, -0.05, -0.24, 0.008)], 5, MAT["hair"], head)
    add_torus("CrescentPin", 0.078, 0.015, 18, 6, math.pi * 1.28, (0, -0.06, 0.22), (math.pi / 2, 0, 0.35), MAT["gold"], head)
    add_curve_tube("BackHair", [(0, 0.10, 0.06, 0.13), (0, 0.18, -0.28, 0.14), (0, 0.24, -0.68, 0.11), (0, 0.28, -0.96, 0.04)], 6, MAT["hair"], head)

    # Graceful articulated welcoming arms & slender flowing sleeves
    arm_l = make_empty("ChangE_ArmL", (-0.17, 0.0, 1.36), parent=ce)
    add_lathe("SleeveL", [(0.052, 0.0), (0.11, -0.18), (0.16, -0.44), (0.13, -0.50)], 18, (0, 0, 0), (0.52, 0.38, 0), MAT["change_dress"], arm_l)
    add_sphere("HandL", 0.040, (0.8, 1.3, 0.6), 10, 8, (-0.16, -0.24, -0.34), mat=MAT["skin_change"], parent=arm_l)

    arm_r = make_empty("ChangE_ArmR", (0.17, 0.0, 1.36), parent=ce)
    add_lathe("SleeveR", [(0.052, 0.0), (0.11, -0.18), (0.16, -0.44), (0.13, -0.50)], 18, (0, 0, 0), (0.72, -0.52, 0), MAT["change_dress"], arm_r)
    add_sphere("HandR", 0.040, (0.8, 1.3, 0.6), 10, 8, (0.22, -0.30, -0.28), mat=MAT["skin_change"], parent=arm_r)

    # True 3D sculpted translucent golden silk ribbons (霓裳披帛)
    def build_silk_ribbon(name, pts):
        bm = bmesh.new()
        w = 0.072
        rows = []
        for idx, p in enumerate(pts):
            v = Vector(p)
            t = idx / (len(pts) - 1)
            width = w * (0.65 + 0.55 * math.sin(t * math.pi))
            r0 = bm.verts.new((v.x, v.y - width * 0.35, v.z - width))
            r1 = bm.verts.new((v.x, v.y + width * 0.35, v.z + width))
            rows.append((r0, r1))
        for i in range(len(rows) - 1):
            bm.faces.new((rows[i][0], rows[i + 1][0], rows[i + 1][1], rows[i][1]))
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
        mesh = bpy.data.meshes.new(name)
        bm.to_mesh(mesh)
        bm.free()
        obj = bpy.data.objects.new(name, mesh)
        obj.data.materials.append(MAT["silk_ribbon"])
        set_smooth(obj)
        return link_obj(obj, ce)

    arch_pts = []
    for i in range(25):
        t = i / 24.0
        ang = (t - 0.5) * math.pi * 1.15
        arch_pts.append((math.sin(ang) * 0.72, 0.24 - math.cos(ang) * 0.14 + 0.16 * math.sin(t * math.pi), 0.55 + math.cos(ang) * 1.35))
    build_silk_ribbon("ChangE_RibbonArch", arch_pts)
    for s, rname in ((-1, "ChangE_RibbonL"), (1, "ChangE_RibbonR")):
        tail = [(s * (0.56 + 0.34 * (i / 17.0) + 0.10 * math.sin(i * 0.24)), 0.12 - 0.22 * (i / 17.0), 1.24 - 0.92 * (i / 17.0)) for i in range(18)]
        build_silk_ribbon(rname, tail)


# ---------- 3. REFINED 3D JADE RABBIT & LOTUS MORTAR (玉兔捣药) ----------
def build_rabbit():
    rab = make_empty("JadeRabbit", loc=(0.68, -3.28, 0.02), rot=(0, 0, -0.24), parent=ROOT)

    # UV-mapped carved celadon-jade lotus mortar
    mortar_prof = [
        (0.24, 0.0), (0.26, 0.06), (0.19, 0.14), (0.29, 0.28),
        (0.33, 0.44), (0.35, 0.50), (0.28, 0.52), (0.24, 0.36), (0.02, 0.34)
    ]
    add_lathe("Mortar", mortar_prof, 32, (0, -0.44, 0), mat=MAT["mortar"], parent=rab)
    add_torus("MortarRimGold", 0.32, 0.022, 28, 8, math.tau, (0, -0.44, 0.49), mat=MAT["gold"], parent=rab)
    add_cyl("ElixirPool", 0.24, 0.24, 0.04, 24, (0, -0.44, 0.44), mat=MAT["elixir_gold"], parent=rab)

    add_sphere("Rabbit_Haunch", 0.28, (0.96, 1.05, 0.88), 22, 16, (0, 0.05, 0.24), mat=MAT["rabbit_fur"], parent=rab)
    add_sphere("Rabbit_Tail", 0.12, (1, 1, 1), 14, 10, (0, 0.31, 0.19), mat=MAT["rabbit_fur"], parent=rab)
    for s in (-1, 1):
        add_sphere(f"Rabbit_Foot_{s}", 0.09, (0.8, 1.45, 0.55), 12, 8, (s * 0.15, -0.14, 0.06), mat=MAT["rabbit_fur"], parent=rab)

    upper = make_empty("Rabbit_Upper", (0, 0.0, 0.36), parent=rab)
    add_sphere("Rabbit_Chest", 0.23, (0.92, 0.96, 1.05), 20, 14, (0, -0.02, 0.14), mat=MAT["rabbit_fur"], parent=upper)
    add_torus("Rabbit_Collar", 0.16, 0.028, 20, 8, math.tau, (0, -0.04, 0.29), mat=MAT["crimson"], parent=upper)
    add_sphere("Rabbit_Bell", 0.048, (1, 1, 1), 12, 8, (0, -0.20, 0.25), mat=MAT["gold"], parent=upper)

    add_sphere("Rabbit_Head", 0.235, (1.02, 1.04, 0.94), 24, 18, (0, -0.06, 0.46), mat=MAT["rabbit_fur"], parent=upper)
    add_sphere("Rabbit_Nose", 0.028, (1.2, 0.7, 0.8), 10, 8, (0, -0.30, 0.44), mat=MAT["rabbit_pink"], parent=upper)
    for s in (-1, 1):
        add_sphere(f"Rabbit_Eye_{s}", 0.046, (1.0, 0.75, 1.05), 14, 10, (s * 0.095, -0.265, 0.50), mat=MAT["ruby_eye"], parent=upper)
        add_sphere(f"Rabbit_Spark_{s}", 0.016, (1, 1, 1), 8, 6, (s * 0.082, -0.302, 0.518), mat=MAT["eye_white"], parent=upper)
        add_sphere(f"Rabbit_Cheek_{s}", 0.042, (1.0, 0.5, 0.75), 10, 8, (s * 0.145, -0.235, 0.42), mat=MAT["rabbit_pink"], parent=upper)
        add_curve_tube(f"Rabbit_Ear_{s}", [(s * 0.09, -0.04, 0.64, 0.062), (s * 0.13, 0.02, 0.84, 0.056), (s * 0.16, 0.06, 1.02, 0.022)], 6, MAT["rabbit_fur"], upper)
        add_curve_tube(f"Rabbit_EarInner_{s}", [(s * 0.09, -0.075, 0.66, 0.036), (s * 0.125, -0.015, 0.84, 0.032), (s * 0.15, 0.025, 0.98, 0.012)], 5, MAT["rabbit_pink"], upper)

    pestle_grp = make_empty("Rabbit_Pestle", (0, -0.18, 0.20), parent=upper)
    for s in (-1, 1):
        add_curve_tube(f"Rabbit_Arm_{s}", [(s * 0.18, 0.08, 0.04, 0.055), (s * 0.12, -0.10, -0.02, 0.048), (s * 0.055, -0.22, -0.04, 0.044)], 5, MAT["rabbit_fur"], pestle_grp)
    add_lathe("PestleMesh", [(0.055, -0.28), (0.042, -0.06), (0.036, 0.16), (0.058, 0.26), (0.048, 0.30)],
              16, (0, -0.26, 0.02), (0.24, 0, 0), MAT["gold"], pestle_grp)


# ---------- 4. TRUE 3D ANCIENT GOLDEN OSMANTHUS TREE WITH VOLUMETRIC BOTANICAL FOLIAGE ----------
def build_osmanthus_tree():
    tree = make_empty("OsmanthusTree", loc=(5.35, -1.85, 0.0), parent=ROOT)

    trunk_pts = [
        (0.0, 0.0, -0.08, 0.54),
        (-0.20, 0.06, 0.78, 0.39),
        (0.16, -0.05, 1.58, 0.33),
        (0.30, 0.08, 2.38, 0.25),
        (0.08, -0.04, 3.18, 0.18),
        (-0.14, 0.02, 3.90, 0.10),
    ]
    add_curve_tube("TrunkMain", trunk_pts, 8, MAT["bark"], tree)

    for i in range(6):
        a = i * math.tau / 6.0 + 0.25
        ca, sa = math.cos(a), math.sin(a)
        add_curve_tube(f"Root_{i}", [
            (ca * 0.28, sa * 0.28, 0.28, 0.19),
            (ca * 0.72, sa * 0.72, 0.09, 0.11),
            (ca * 1.24, sa * 1.24, -0.02, 0.03),
        ], 5, MAT["bark"], tree)

    branches = [
        [(0.18, 0.02, 2.05, 0.21), (-0.72, -0.34, 2.68, 0.14), (-1.58, -0.48, 3.18, 0.06)],
        [(0.24, 0.06, 2.25, 0.19), (1.10, 0.30, 2.88, 0.12), (1.82, 0.44, 3.38, 0.05)],
        [(0.12, -0.02, 2.85, 0.16), (-0.45, 0.72, 3.58, 0.09), (-0.92, 1.12, 3.96, 0.04)],
        [(0.06, -0.04, 3.10, 0.15), (0.76, -0.62, 3.78, 0.08), (1.28, -0.92, 4.08, 0.04)],
        [(-0.04, 0.0, 3.45, 0.12), (0.16, 0.12, 4.32, 0.06)],
    ]
    for idx, bpts in enumerate(branches):
        add_curve_tube(f"Branch_{idx}", bpts, 6, MAT["bark"], tree)

    add_cyl("AxeNotchGlow", 0.06, 0.16, 0.24, 4, (-0.30, -0.02, 1.18), (0, math.pi / 2, 0.15), MAT["notch_gold"], tree)

    # Volumetric 3D botanical foliage clusters (crossed curved alpha-cutout leaf+blossom fronds!)
    # Combined into a single clean mesh for blazing-fast GPU rendering + lush painterly silhouette!
    bm = bmesh.new()
    uv_layer = bm.loops.layers.uv.verify()
    canopy_centers = [
        (0.0, 0.0, 4.25, 1.65), (-1.45, -0.45, 3.40, 1.32), (1.62, 0.38, 3.52, 1.35),
        (-0.82, 0.96, 4.00, 1.18), (1.12, -0.82, 3.95, 1.22), (-0.48, -0.88, 3.68, 1.12),
        (0.58, 0.88, 4.42, 1.08), (-1.85, 0.18, 3.10, 0.98),
    ]
    for cx, cy, cz, cr in canopy_centers:
        for k in range(16):
            a = k * 2.39996 + cx * 2.1
            el = -0.32 + (k % 5) * 0.28
            rr = cr * (0.28 + 0.56 * ((k * 0.37) % 1.0))
            px = cx + math.cos(a) * math.cos(el) * rr
            py = cy + math.sin(a) * math.cos(el) * rr
            pz = cz + math.sin(el) * rr * 0.72
            sz = 0.68 + (k % 4) * 0.16
            # Create two crossed slightly angled botanical frond quads at each point
            for yaw_off in (0.0, math.pi * 0.52):
                yaw = a + yaw_off
                pitch = 0.28 * math.sin(k * 1.7)
                cyaw, syaw = math.cos(yaw), math.sin(yaw)
                cp, sp = math.cos(pitch), math.sin(pitch)
                rx = Vector((cyaw, syaw, 0)) * sz
                ry = Vector((-syaw * sp, cyaw * sp, cp)) * sz
                center = Vector((px, py, pz))
                v0 = bm.verts.new(center - rx - ry)
                v1 = bm.verts.new(center + rx - ry)
                v2 = bm.verts.new(center + rx + ry)
                v3 = bm.verts.new(center - rx + ry)
                f = bm.faces.new((v0, v1, v2, v3))
                for lp, uv in zip(f.loops, [(0, 0), (1, 0), (1, 1), (0, 1)]):
                    lp[uv_layer].uv = uv

    fmesh = bpy.data.meshes.new("OsmanthusFoliage")
    bm.to_mesh(fmesh)
    bm.free()
    fobj = bpy.data.objects.new("OsmanthusFoliage", fmesh)
    fobj.data.materials.append(MAT["frond"])
    link_obj(fobj, tree)


# ---------- 5. REFINED UV-MAPPED 3D WU GANG CHOPPING TREE (吴刚伐桂 · 刚性关节) ----------
def build_wugang():
    wg = make_empty("WuGang", loc=(3.78, -2.18, 0.0), rot=(0, 0, 0.22), parent=ROOT)

    add_curve_tube("WG_LegL", [(-0.18, 0.08, 0.84, 0.115), (-0.34, 0.14, 0.44, 0.095), (-0.42, 0.16, 0.06, 0.082)], 6, MAT["pants_slate"], wg)
    add_curve_tube("WG_LegR", [(0.18, -0.08, 0.84, 0.115), (0.36, -0.12, 0.44, 0.095), (0.44, -0.14, 0.06, 0.082)], 6, MAT["pants_slate"], wg)
    add_box("WG_BootL", (0.24, 0.14, 0.14), (-0.42, 0.16, 0.07), (0, 0, -0.2), MAT["boot_brown"], wg, 0.03)
    add_box("WG_BootR", (0.26, 0.14, 0.14), (0.46, -0.14, 0.07), (0, 0, 0.15), MAT["boot_brown"], wg, 0.03)
    add_sphere("WG_Pelvis", 0.22, (1.15, 0.82, 0.72), 16, 12, (0, 0, 0.84), mat=MAT["tunic_indigo"], parent=wg)

    torso = make_empty("WuGang_Torso", (0, 0, 0.90), parent=wg)
    add_lathe("WG_Tunic", [(0.26, -0.14), (0.21, 0.06), (0.25, 0.34), (0.29, 0.52), (0.14, 0.62)],
              22, (0, 0, 0), mat=MAT["tunic_indigo"], parent=torso)
    add_torus("WG_Sash", 0.225, 0.042, 20, 8, math.tau, (0, 0, 0.06), mat=MAT["gold"], parent=torso)
    add_curve_tube("WG_BeltTail", [(-0.22, -0.06, 0.06, 0.042), (-0.44, -0.12, -0.06, 0.034), (-0.60, -0.16, -0.18, 0.016)], 5, MAT["gold"], torso)

    # Sculpted heroic head with UV-mapped anime face facing +X (rotated +90° around Z so -Y face aims +X!)
    add_cyl("WG_Neck", 0.068, 0.075, 0.14, 12, (0, 0, 0.64), mat=MAT["skin_wugang"], parent=torso)
    add_sphere("WG_Head", 0.175, (0.96, 0.94, 1.08), 28, 20, (0, 0, 0.82), rot=(0, 0, math.pi / 2), mat=MAT["wugang_face"], parent=torso, spherical_uv=True)
    add_sphere("WG_Hair", 0.186, (1.0, 0.98, 0.96), 18, 14, (-0.03, 0.0, 0.87), mat=MAT["hair"], parent=torso)
    add_sphere("WG_Topknot", 0.072, (1, 1, 1.15), 14, 10, (-0.05, 0.0, 1.06), mat=MAT["hair"], parent=torso)
    add_torus("WG_Headband", 0.076, 0.016, 16, 6, math.tau, (-0.05, 0.0, 1.01), mat=MAT["tunic_indigo"], parent=torso)

    arms = make_empty("WuGang_Arms", (0.04, 0.0, 0.46), parent=torso)
    add_curve_tube("WG_ArmL", [(0.0, 0.24, 0.02, 0.078), (0.30, 0.18, -0.06, 0.065), (0.58, 0.04, -0.08, 0.052)], 6, MAT["tunic_indigo"], arms)
    add_curve_tube("WG_ArmR", [(0.0, -0.24, 0.02, 0.078), (0.28, -0.18, -0.08, 0.065), (0.48, -0.02, -0.10, 0.052)], 6, MAT["tunic_indigo"], arms)
    add_sphere("WG_HandL", 0.055, (1, 1, 1), 10, 8, (0.60, 0.03, -0.08), mat=MAT["skin_wugang"], parent=arms)
    add_sphere("WG_HandR", 0.055, (1, 1, 1), 10, 8, (0.49, -0.02, -0.10), mat=MAT["skin_wugang"], parent=arms)

    add_cyl("AxeHandle", 0.028, 0.034, 1.18, 12, (0.72, 0.0, -0.02), (0, 1.18, 0), MAT["wood_dark"], arms)
    add_box("AxeCollar", (0.12, 0.10, 0.14), (1.16, 0.0, 0.16), (0, 1.18, 0), MAT["gold"], arms, 0.015)
    bm = bmesh.new()
    blade_pts = [(0.0, 0.04), (0.14, 0.12), (0.28, 0.24), (0.34, 0.0), (0.28, -0.24), (0.14, -0.12), (0.0, -0.04)]
    front_v = [bm.verts.new((x, -0.022 if i not in (2, 3, 4) else -0.004, z)) for i, (x, z) in enumerate(blade_pts)]
    back_v = [bm.verts.new((x, 0.022 if i not in (2, 3, 4) else 0.004, z)) for i, (x, z) in enumerate(blade_pts)]
    bm.faces.new(front_v)
    bm.faces.new(back_v[::-1])
    for i in range(len(blade_pts)):
        i1 = (i + 1) % len(blade_pts)
        bm.faces.new((front_v[i], front_v[i1], back_v[i1], back_v[i]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bmesh_data = bpy.data.meshes.new("AxeBlade")
    bm.to_mesh(bmesh_data)
    bm.free()
    blade_obj = bpy.data.objects.new("AxeBlade", bmesh_data)
    blade_obj.location = (1.16, 0.0, 0.14)
    blade_obj.rotation_euler = (0, 0.42, 0)
    blade_obj.data.materials.append(MAT["iron_blade"])
    set_smooth(blade_obj)
    link_obj(blade_obj, arms)


build_palace()
build_change()
build_rabbit()
build_osmanthus_tree()
build_wugang()

bpy.ops.export_scene.gltf(
    filepath=OUT_GLB,
    export_format="GLB",
    export_apply=True,
    export_yup=True,
    export_materials="EXPORT",
    export_texcoords=True,
    export_normals=True,
)
print(f"Exported GLB: {OUT_GLB} ({os.path.getsize(OUT_GLB) / 1024:.1f} KB)")

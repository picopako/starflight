"""
Blender Python (bpy) procedural 3D builder for Starflight's Guanghan Palace (广寒宫).
Generates a true, solid, 360-degree 3D glTF/GLB asset with clean articulated pivot nodes
so Three.js can animate Wu Gang's woodchopping swing, the Jade Rabbit's pounding motion,
Chang'e's welcoming gesture & 3D silk ribbons, and swaying palace lanterns with ZERO
paper-cutout flatness or mesh-warping glitches.

Run headless:
  /Applications/Blender.app/Contents/MacOS/Blender --background --python scripts/build_guanghan.py
"""
import math
import os
import random
import bpy
import bmesh
from mathutils import Vector, Euler

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
ROOT_DIR = os.path.dirname(SCRIPT_DIR)
PLAQUE_PATH = os.path.join(ROOT_DIR, "public", "maps", "guanghan_plaque.png")
OUT_GLB = os.path.join(ROOT_DIR, "public", "models", "guanghan.glb")
PREVIEW_IMG = "/tmp/blender_guanghan_preview.png"

os.makedirs(os.path.dirname(OUT_GLB), exist_ok=True)
random.seed(42)

# Clean default scene
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene


# ---------- Material Helpers ----------
def make_mat(name, color, roughness=0.55, metallic=0.0, emission=None, emission_strength=0.0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    bsdf = m.node_tree.nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = (*color, 1.0)
    bsdf.inputs["Roughness"].default_value = roughness
    bsdf.inputs["Metallic"].default_value = metallic
    if emission is not None and emission_strength > 0:
        if "Emission Color" in bsdf.inputs:
            bsdf.inputs["Emission Color"].default_value = (*emission, 1.0)
            bsdf.inputs["Emission Strength"].default_value = emission_strength
        elif "Emission" in bsdf.inputs:
            bsdf.inputs["Emission"].default_value = (*emission, 1.0)
    return m


def make_image_mat(name, img_path, emission_strength=0.45):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    bsdf = nt.nodes.get("Principled BSDF")
    tex = nt.nodes.new("ShaderNodeTexImage")
    tex.image = bpy.data.images.load(img_path)
    nt.links.new(tex.outputs["Color"], bsdf.inputs["Base Color"])
    bsdf.inputs["Roughness"].default_value = 0.35
    if "Emission Color" in bsdf.inputs:
        nt.links.new(tex.outputs["Color"], bsdf.inputs["Emission Color"])
        bsdf.inputs["Emission Strength"].default_value = emission_strength
    return m


MAT = {
    "jade_white": make_mat("JadeWhite", (0.91, 0.93, 0.96), roughness=0.38, emission=(0.10, 0.14, 0.22), emission_strength=0.14),
    "jade_marble": make_mat("JadeMarble", (0.80, 0.84, 0.89), roughness=0.46, emission=(0.06, 0.09, 0.14), emission_strength=0.10),
    "crimson": make_mat("CrimsonLacquer", (0.64, 0.11, 0.12), roughness=0.28, metallic=0.08, emission=(0.14, 0.02, 0.02), emission_strength=0.15),
    "gold": make_mat("GildedGold", (0.95, 0.76, 0.28), roughness=0.24, metallic=0.82, emission=(0.35, 0.22, 0.04), emission_strength=0.25),
    "celadon_tile": make_mat("CeladonTile", (0.14, 0.50, 0.52), roughness=0.26, metallic=0.12, emission=(0.04, 0.18, 0.20), emission_strength=0.22),
    "celadon_dark": make_mat("CeladonDark", (0.08, 0.32, 0.36), roughness=0.38, metallic=0.10, emission=(0.02, 0.10, 0.12), emission_strength=0.18),
    "warm_glow": make_mat("WarmScreenGlow", (1.0, 0.86, 0.54), roughness=0.2, emission=(1.0, 0.80, 0.42), emission_strength=2.2),
    "lantern_glow": make_mat("LanternGlow", (1.0, 0.38, 0.18), roughness=0.3, emission=(1.0, 0.46, 0.16), emission_strength=2.4),
    "wood_dark": make_mat("TimberDark", (0.28, 0.16, 0.10), roughness=0.72),
    "bark": make_mat("OsmanthusBark", (0.32, 0.19, 0.11), roughness=0.84),
    "notch_gold": make_mat("NotchGold", (1.0, 0.84, 0.34), roughness=0.25, emission=(1.0, 0.74, 0.20), emission_strength=2.8),
    "leaf_deep": make_mat("LeafDeep", (0.14, 0.42, 0.26), roughness=0.68, emission=(0.03, 0.12, 0.06), emission_strength=0.18),
    "leaf_mid": make_mat("LeafMid", (0.24, 0.56, 0.34), roughness=0.62, emission=(0.05, 0.15, 0.08), emission_strength=0.20),
    "blossom": make_mat("OsmanthusBlossom", (1.0, 0.78, 0.16), roughness=0.32, emission=(1.0, 0.72, 0.12), emission_strength=1.65),
    "skin_change": make_mat("SkinChange", (0.99, 0.86, 0.78), roughness=0.45, emission=(0.12, 0.08, 0.06), emission_strength=0.12),
    "skin_wugang": make_mat("SkinWugang", (0.92, 0.74, 0.62), roughness=0.52),
    "hair": make_mat("HairInk", (0.06, 0.07, 0.11), roughness=0.34, metallic=0.05),
    "dress_celadon": make_mat("DressCeladon", (0.62, 0.88, 0.84), roughness=0.42, emission=(0.10, 0.22, 0.22), emission_strength=0.22),
    "dress_white": make_mat("DressWhite", (0.93, 0.97, 0.98), roughness=0.40, emission=(0.14, 0.20, 0.24), emission_strength=0.18),
    "silk_ribbon": make_mat("SilkRibbon", (1.0, 0.90, 0.58), roughness=0.25, emission=(1.0, 0.84, 0.44), emission_strength=0.85),
    "tunic_indigo": make_mat("TunicIndigo", (0.18, 0.30, 0.46), roughness=0.64, emission=(0.04, 0.08, 0.14), emission_strength=0.15),
    "pants_slate": make_mat("PantsSlate", (0.12, 0.18, 0.28), roughness=0.72),
    "boot_brown": make_mat("BootBrown", (0.18, 0.12, 0.09), roughness=0.68),
    "iron_blade": make_mat("IronBlade", (0.82, 0.88, 0.94), roughness=0.18, metallic=0.92, emission=(0.18, 0.28, 0.35), emission_strength=0.22),
    "rabbit_fur": make_mat("RabbitFur", (0.98, 0.97, 0.96), roughness=0.62, emission=(0.14, 0.16, 0.22), emission_strength=0.16),
    "rabbit_pink": make_mat("RabbitPink", (0.98, 0.64, 0.72), roughness=0.52),
    "ruby_eye": make_mat("RubyEye", (0.78, 0.06, 0.14), roughness=0.08, metallic=0.1, emission=(0.45, 0.02, 0.05), emission_strength=0.55),
    "eye_dark": make_mat("EyeDark", (0.05, 0.04, 0.08), roughness=0.08),
    "eye_white": make_mat("EyeWhite", (1.0, 1.0, 1.0), roughness=0.1, emission=(0.9, 0.95, 1.0), emission_strength=0.8),
    "lip_crimson": make_mat("LipCrimson", (0.86, 0.24, 0.32), roughness=0.28),
    "mortar_jade": make_mat("MortarJade", (0.34, 0.66, 0.64), roughness=0.26, metallic=0.08, emission=(0.06, 0.18, 0.18), emission_strength=0.22),
    "elixir_gold": make_mat("ElixirGold", (1.0, 0.88, 0.38), roughness=0.18, emission=(1.0, 0.80, 0.25), emission_strength=2.6),
    "wood_chip": make_mat("WoodChip", (0.86, 0.64, 0.28), roughness=0.55, emission=(0.55, 0.34, 0.08), emission_strength=0.45),
}
if os.path.exists(PLAQUE_PATH):
    MAT["plaque"] = make_image_mat("PlaqueSealScript", PLAQUE_PATH, emission_strength=0.75)
else:
    MAT["plaque"] = MAT["gold"]


# ---------- Geometry Helpers ----------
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


def add_box(name, size, loc=(0, 0, 0), rot=(0, 0, 0), mat=None, parent=None, bevel=0.0):
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    bmesh.ops.scale(bm, vec=Vector(size), verts=bm.verts)
    if bevel > 0:
        bmesh.ops.bevel(bm, geom=list(bm.edges), offset=bevel, segments=2, affect="EDGES")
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


def add_sphere(name, r, scale=(1, 1, 1), segs=20, rings=14, loc=(0, 0, 0), rot=(0, 0, 0), mat=None, parent=None):
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=segs, v_segments=rings, radius=r)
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


def add_lathe(name, profile_rz, segs=24, loc=(0, 0, 0), rot=(0, 0, 0), mat=None, parent=None):
    """Revolve [(r, z), ...] around Blender's Z axis."""
    bm = bmesh.new()
    rings = []
    for r, z in profile_rz:
        ring = []
        rr = max(r, 0.0005)
        for i in range(segs):
            a = i * math.tau / segs
            ring.append(bm.verts.new((rr * math.cos(a), rr * math.sin(a), z)))
        rings.append(ring)
    for k in range(len(rings) - 1):
        r0, r1 = rings[k], rings[k + 1]
        for i in range(segs):
            i1 = (i + 1) % segs
            bm.faces.new((r0[i], r0[i1], r1[i1], r1[i]))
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


def add_curve_tube(name, pts_xyzr, bevel_res=5, mat=None, parent=None):
    """Create a smooth organic tapered tube along [(x, y, z, radius), ...]."""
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


# ==============================================================================
# NOTE ON COORDINATE SYSTEM:
# Blender uses Z-UP, -Y forward (glTF exporter converts Blender +Y -> -Z, +Z -> +Y).
# So in Blender:
#   +X = Right
#   -Y = Front (facing viewer!)
#   +Z = Up
# ==============================================================================
ROOT = make_empty("GuanghanRoot")


# ---------- 1. TRUE 3D GUANGHAN PALACE (广寒宫主殿) ----------
def build_palace():
    pal = make_empty("Palace", parent=ROOT)

    # Three-tier carved white-jade Sumeru terrace (三层汉白玉须弥座)
    add_box("Terrace_1", (7.8, 5.6, 0.28), (0, 0, 0.14), mat=MAT["jade_marble"], parent=pal, bevel=0.03)
    add_box("Terrace_2", (7.0, 4.9, 0.28), (0, 0, 0.42), mat=MAT["jade_white"], parent=pal, bevel=0.03)
    add_box("Terrace_3", (6.2, 4.2, 0.26), (0, 0, 0.69), mat=MAT["jade_marble"], parent=pal, bevel=0.03)
    # Ceremonial front steps (汉白玉台阶)
    for i in range(5):
        add_box(f"Step_{i}", (2.15, 0.34, 0.14), (0, -2.92 + i * 0.24, 0.07 + i * 0.16), mat=MAT["jade_white"], parent=pal, bevel=0.015)
    for s in (-1, 1):
        add_box(f"StepCheek_{s}", (0.16, 1.35, 0.24), (s * 1.14, -2.42, 0.42), rot=(-0.55, 0, 0), mat=MAT["jade_white"], parent=pal, bevel=0.02)

    # Full wrap-around 3D carved jade balustrades (汉白玉栏杆望柱)
    def railing_segment(p0, p1, z_base):
        v0, v1 = Vector(p0), Vector(p1)
        mid = (v0 + v1) * 0.5
        diff = v1 - v0
        length = diff.length
        ang = math.atan2(diff.y, diff.x)
        add_box("RailTop", (length, 0.07, 0.07), (mid.x, mid.y, z_base + 0.52), (0, 0, ang), MAT["jade_white"], pal, 0.01)
        add_box("RailMid", (length, 0.05, 0.28), (mid.x, mid.y, z_base + 0.28), (0, 0, ang), MAT["jade_marble"], pal, 0.008)
        add_box("RailBot", (length, 0.07, 0.06), (mid.x, mid.y, z_base + 0.08), (0, 0, ang), MAT["jade_white"], pal, 0.01)

    def post(x, y, z_base):
        add_box("Post", (0.10, 0.10, 0.64), (x, y, z_base + 0.32), mat=MAT["jade_white"], parent=pal, bevel=0.012)
        add_sphere("LotusFinial", 0.065, (1, 1, 1.25), 12, 8, (x, y, z_base + 0.68), mat=MAT["jade_white"], parent=pal)

    z_deck = 0.82
    front_xs = [-3.0, -2.1, -1.2, 1.2, 2.1, 3.0]
    for x in front_xs:
        post(x, -2.02, z_deck)
    railing_segment((-3.0, -2.02, 0), (-1.2, -2.02, 0), z_deck)
    railing_segment((1.2, -2.02, 0), (3.0, -2.02, 0), z_deck)
    for s in (-1, 1):
        for y in (-1.0, 0.0, 1.0, 1.98):
            post(s * 3.0, y, z_deck)
        railing_segment((s * 3.0, -2.02, 0), (s * 3.0, 1.98, 0), z_deck)

    # Palace Main Hall walls & recessed glowing Moon-Gate chamber (月亮门主殿)
    add_box("HallCore", (4.7, 2.8, 2.42), (0, 0.25, 2.03), mat=MAT["jade_white"], parent=pal, bevel=0.03)
    # Recessed glowing interior moon-gate screen
    add_cyl("MoonGateGlow", 0.94, 0.94, 0.08, 36, (0, -1.16, 1.88), (math.pi / 2, 0, 0), MAT["warm_glow"], pal)
    add_torus("MoonGateFrame", 0.96, 0.085, 36, 12, math.tau, (0, -1.20, 1.88), (math.pi / 2, 0, 0), MAT["crimson"], pal)
    add_torus("MoonGateGoldTrim", 1.02, 0.025, 36, 8, math.tau, (0, -1.22, 1.88), (math.pi / 2, 0, 0), MAT["gold"], pal)
    # 3D timber lattice muntins across the moon-gate
    for i in (-2, -1, 0, 1, 2):
        h = 2 * math.sqrt(max(0.01, 0.92**2 - (i * 0.34)**2))
        add_box(f"MuntinV_{i}", (0.036, 0.04, h), (i * 0.34, -1.21, 1.88), mat=MAT["crimson"], parent=pal)
    for j in (-1, 0, 1):
        w = 2 * math.sqrt(max(0.01, 0.92**2 - (j * 0.44)**2))
        add_box(f"MuntinH_{j}", (w, 0.04, 0.036), (0, -1.21, 1.88 + j * 0.44), mat=MAT["crimson"], parent=pal)
    # Side lattice windows
    for s in (-1, 1):
        add_box(f"WinGlow_{s}", (0.88, 0.06, 1.18), (s * 1.68, -1.16, 1.92), mat=MAT["warm_glow"], parent=pal)
        add_box(f"WinFrame_{s}", (0.96, 0.08, 0.06), (s * 1.68, -1.19, 2.51), mat=MAT["crimson"], parent=pal)
        add_box(f"WinFrameB_{s}", (0.96, 0.08, 0.06), (s * 1.68, -1.19, 1.33), mat=MAT["crimson"], parent=pal)
        for k in (-1, 0, 1):
            add_box(f"WinBar_{s}_{k}", (0.032, 0.05, 1.18), (s * 1.68 + k * 0.28, -1.20, 1.92), mat=MAT["crimson"], parent=pal)

    # 8 Crimson lacquered pillars + gilded drum bases + 3D Dougong brackets (朱漆大柱与斗拱)
    for x in (-2.55, -1.25, 1.25, 2.55):
        for y in (-1.46, 1.46):
            add_cyl("Pillar", 0.12, 0.105, 2.48, 16, (x, y, 2.06), mat=MAT["crimson"], parent=pal)
            add_cyl("PillarBase", 0.20, 0.16, 0.16, 16, (x, y, 0.90), mat=MAT["gold"], parent=pal)
            # Multi-tier 3D Dougong bracket cap
            add_box("Dougong1", (0.28, 0.28, 0.10), (x, y, 3.24), mat=MAT["celadon_dark"], parent=pal, bevel=0.01)
            add_box("Dougong2", (0.42, 0.42, 0.10), (x, y, 3.34), mat=MAT["gold"], parent=pal, bevel=0.01)
            add_box("Dougong3", (0.54, 0.54, 0.08), (x, y, 3.43), mat=MAT["celadon_tile"], parent=pal, bevel=0.01)
    # Painted horizontal lintel beams (额枋)
    add_box("FrontBeam", (5.4, 0.18, 0.24), (0, -1.46, 3.16), mat=MAT["celadon_dark"], parent=pal, bevel=0.015)
    add_box("FrontBeamGold", (5.44, 0.20, 0.05), (0, -1.46, 3.04), mat=MAT["gold"], parent=pal)

    # True 3D Curved Double-Tiered Flying-Eave Roof (重檐飞檐翘角 + 立体瓦垄)
    def build_curved_roof(name, w, d, h, z_base, lift=0.52):
        bm = bmesh.new()
        nx, ny = 28, 20
        grid_top = []
        grid_bot = []
        thick = 0.11
        for j in range(ny + 1):
            row_t, row_b = [], []
            v = (j / ny) * 2.0 - 1.0  # -1..1
            for i in range(nx + 1):
                u = (i / nx) * 2.0 - 1.0  # -1..1
                x = u * w * 0.5
                y = v * d * 0.5
                au, av = abs(u), abs(v)
                ridge_u = max(0.0, (au - 0.24) / 0.76)
                s = max(ridge_u, av)
                # Concave classical Chinese roof curve + soaring upturned corners (clean straight eave edge)
                slope = h * ((1.0 - min(1.0, s)) ** 1.65)
                corner = ((au * av) ** 1.85) * lift
                flare = (max(au, av) ** 3.2) * 0.12
                z = z_base + slope + corner + flare
                row_t.append(bm.verts.new((x, y, z)))
                row_b.append(bm.verts.new((x, y, z - thick)))
            grid_top.append(row_t)
            grid_bot.append(row_b)
        for j in range(ny):
            for i in range(nx):
                bm.faces.new((grid_top[j][i], grid_top[j][i + 1], grid_top[j + 1][i + 1], grid_top[j + 1][i]))
                bm.faces.new((grid_bot[j][i], grid_bot[j + 1][i], grid_bot[j + 1][i + 1], grid_bot[j][i + 1]))
        # Stitch outer eaves rim so the roof is a watertight 3D solid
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
        obj.data.materials.append(MAT["celadon_tile"])
        set_smooth(obj)
        return link_obj(obj, pal)

    build_curved_roof("LowerRoof", 7.3, 4.9, 1.05, 3.36, lift=0.58)
    # Upper pavilion story (重檐阁楼)
    add_box("UpperStory", (3.85, 2.35, 1.08), (0, 0.0, 4.22), mat=MAT["crimson"], parent=pal, bevel=0.02)
    add_box("UpperTrim", (3.92, 2.40, 0.12), (0, 0.0, 4.72), mat=MAT["gold"], parent=pal)
    build_curved_roof("UpperRoof", 5.5, 3.75, 1.18, 4.66, lift=0.54)

    # Golden main ridge, lotus finial & Chiwen dragon-tail ridge ornaments (正脊宝顶吻兽)
    add_box("MainRidge", (2.15, 0.16, 0.16), (0, 0, 5.88), mat=MAT["gold"], parent=pal, bevel=0.02)
    add_lathe("RoofFinial", [(0.24, 0.0), (0.20, 0.10), (0.14, 0.22), (0.19, 0.34), (0.08, 0.52), (0.01, 0.72)],
              18, (0, 0, 5.92), mat=MAT["gold"], parent=pal)
    for s in (-1, 1):
        add_torus(f"Chiwen_{s}", 0.18, 0.065, 18, 8, math.pi * 1.35, (s * 1.12, 0, 6.02),
                  (math.pi / 2, 0, 0.35 if s > 0 else math.pi - 0.35), MAT["gold"], pal)

    # 3D Carved Plaque Frame with authentic right-to-left Small Seal Script 「宮 寒 廣」
    add_box("PlaqueFrame", (2.18, 0.14, 0.88), (0, -1.24, 4.22), mat=MAT["gold"], parent=pal, bevel=0.025)
    bm = bmesh.new()
    v0 = bm.verts.new((-1.02, -1.32, 3.82))
    v1 = bm.verts.new((1.02, -1.32, 3.82))
    v2 = bm.verts.new((1.02, -1.32, 4.62))
    v3 = bm.verts.new((-1.02, -1.32, 4.62))
    face = bm.faces.new((v0, v1, v2, v3))
    uv_layer = bm.loops.layers.uv.new("UVMap")
    uvs = [(0, 0), (1, 0), (1, 1), (0, 1)]
    for loop, uv in zip(face.loops, uvs):
        loop[uv_layer].uv = uv
    pmesh = bpy.data.meshes.new("PlaqueFace")
    bm.to_mesh(pmesh)
    bm.free()
    pobj = bpy.data.objects.new("PlaqueFace", pmesh)
    pobj.data.materials.append(MAT["plaque"])
    link_obj(pobj, pal)

    # 4 Articulated 3D Hexagonal Hanging Palace Lanterns (六角宫灯)
    for idx, (lx, ly, lz) in enumerate([(-2.65, -1.78, 3.42), (-1.58, -1.72, 3.38), (1.58, -1.72, 3.38), (2.65, -1.78, 3.42)]):
        lp = make_empty(f"Lantern_{idx}", (lx, ly, lz), parent=pal)
        add_cyl("Chain", 0.012, 0.012, 0.32, 6, (0, 0, -0.16), mat=MAT["gold"], parent=lp)
        add_cyl("CapTop", 0.21, 0.16, 0.06, 6, (0, 0, -0.32), mat=MAT["gold"], parent=lp)
        add_cyl("Body", 0.17, 0.14, 0.36, 6, (0, 0, -0.52), mat=MAT["lantern_glow"], parent=lp)
        add_cyl("CapBot", 0.15, 0.10, 0.05, 6, (0, 0, -0.72), mat=MAT["gold"], parent=lp)
        add_cyl("Tassel", 0.015, 0.045, 0.26, 8, (0, 0, -0.88), mat=MAT["crimson"], parent=lp)


# ---------- 2. TRUE 3D ARTICULATED CHANG'E (嫦娥 + 3D 霓裳飘带) ----------
def build_change():
    # Standing cleanly on the open front terrace clear of the balustrade
    ce = make_empty("ChangE", loc=(-1.32, -1.56, 0.82), rot=(0, 0, 0.24), parent=ROOT)

    # Flowing Tang-dynasty Ruqun gown (齐胸襦裙) sculpted via smooth Lathe
    gown_prof = [
        (0.42, 0.0), (0.39, 0.22), (0.33, 0.56), (0.25, 0.88),
        (0.19, 1.12), (0.17, 1.28), (0.14, 1.42), (0.072, 1.48)
    ]
    add_lathe("ChangE_Gown", gown_prof, 28, (0, 0, 0), mat=MAT["dress_celadon"], parent=ce)
    add_torus("ChangE_HemGold", 0.41, 0.018, 28, 8, math.tau, (0, 0, 0.04), mat=MAT["gold"], parent=ce)
    # Inner moon-white front drape panel & gilded chest sash
    add_lathe("ChangE_Apron", [(0.28, 0.02), (0.24, 0.45), (0.18, 0.95), (0.175, 1.24)], 18, (0, -0.04, 0), mat=MAT["dress_white"], parent=ce)
    add_torus("ChangE_Sash", 0.185, 0.028, 24, 10, math.tau, (0, 0, 1.18), mat=MAT["gold"], parent=ce)
    # Slender neck
    add_cyl("ChangE_Neck", 0.055, 0.062, 0.16, 14, (0, 0, 1.52), mat=MAT["skin_change"], parent=ce)

    # Sculpted graceful anime-proportioned 3D head
    head = make_empty("ChangE_Head", (0, 0, 1.72), parent=ce)
    add_sphere("HeadBase", 0.185, (0.95, 0.92, 1.08), 24, 18, (0, 0, 0), mat=MAT["skin_change"], parent=head)
    # Expressive 3D eyes, crimson huadian & dainty lips on front (-Y)
    for s in (-1, 1):
        add_sphere(f"EyeW_{s}", 0.028, (1.15, 0.5, 0.95), 12, 8, (s * 0.065, -0.158, 0.01), mat=MAT["eye_white"], parent=head)
        add_sphere(f"EyeI_{s}", 0.021, (1.0, 0.6, 1.05), 12, 8, (s * 0.065, -0.166, 0.01), mat=MAT["eye_dark"], parent=head)
        add_sphere(f"EyeSpark_{s}", 0.007, (1, 1, 1), 8, 6, (s * 0.058, -0.178, 0.018), mat=MAT["eye_white"], parent=head)
    add_sphere("Huadian", 0.012, (0.8, 0.4, 1.4), 8, 6, (0, -0.168, 0.072), mat=MAT["lip_crimson"], parent=head)
    add_sphere("Lips", 0.018, (1.35, 0.45, 0.65), 10, 6, (0, -0.162, -0.062), mat=MAT["lip_crimson"], parent=head)

    # Classical Feixian twin-loop hairstyle (飞仙髻) + crescent hairpin + long back hair
    add_sphere("HairCrown", 0.198, (0.98, 0.96, 1.02), 20, 14, (0, 0.02, 0.04), mat=MAT["hair"], parent=head)
    for s in (-1, 1):
        add_torus(f"FeixianBun_{s}", 0.088, 0.036, 18, 8, math.tau, (s * 0.135, 0.02, 0.21), (math.pi / 2, 0, s * 0.35), MAT["hair"], head)
        add_sphere(f"JadePearl_{s}", 0.022, (1, 1, 1), 10, 8, (s * 0.175, -0.04, 0.15), mat=MAT["gold"], parent=head)
        add_curve_tube(f"SideLock_{s}", [(s * 0.14, -0.06, 0.08, 0.032), (s * 0.16, -0.08, -0.08, 0.026), (s * 0.14, -0.06, -0.22, 0.010)], 4, MAT["hair"], head)
    add_torus("CrescentPin", 0.078, 0.015, 18, 6, math.pi * 1.28, (0, -0.06, 0.22), (math.pi / 2, 0, 0.35), MAT["gold"], head)
    add_curve_tube("BackHair", [(0, 0.10, 0.06, 0.14), (0, 0.18, -0.28, 0.15), (0, 0.24, -0.68, 0.12), (0, 0.28, -0.96, 0.04)], 6, MAT["hair"], head)

    # Articulated welcoming arms & wide flowing celestial sleeves (迎宾广袖)
    arm_l = make_empty("ChangE_ArmL", (-0.19, 0.0, 1.36), parent=ce)
    add_lathe("SleeveL", [(0.06, 0.0), (0.14, -0.18), (0.20, -0.44), (0.16, -0.52)], 16, (0, 0, 0), (0.55, 0.42, 0), MAT["dress_celadon"], arm_l)
    add_sphere("HandL", 0.045, (0.8, 1.3, 0.6), 10, 8, (-0.18, -0.26, -0.34), mat=MAT["skin_change"], parent=arm_l)

    arm_r = make_empty("ChangE_ArmR", (0.19, 0.0, 1.36), parent=ce)
    add_lathe("SleeveR", [(0.06, 0.0), (0.14, -0.18), (0.20, -0.44), (0.16, -0.52)], 16, (0, 0, 0), (0.72, -0.55, 0), MAT["dress_celadon"], arm_r)
    add_sphere("HandR", 0.045, (0.8, 1.3, 0.6), 10, 8, (0.24, -0.32, -0.28), mat=MAT["skin_change"], parent=arm_r)

    # True 3D sculpted translucent silk ribbons (霓裳披帛) arching gracefully behind shoulders
    # Built as real 3D double-sided curved ribbon meshes with smooth segment subdivisions for wind wave
    def build_silk_ribbon(name, pts):
        bm = bmesh.new()
        w = 0.075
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
        x = math.sin(ang) * 0.72
        y = 0.24 - math.cos(ang) * 0.14 + 0.16 * math.sin(t * math.pi)
        z = 0.55 + math.cos(ang) * 1.35
        arch_pts.append((x, y, z))
    build_silk_ribbon("ChangE_RibbonArch", arch_pts)

    for s, rname in ((-1, "ChangE_RibbonL"), (1, "ChangE_RibbonR")):
        tail = []
        for i in range(18):
            t = i / 17.0
            x = s * (0.58 + 0.34 * t + 0.10 * math.sin(t * 4.0))
            y = 0.12 - 0.22 * t + 0.08 * math.cos(t * 3.5)
            z = 1.24 - 0.92 * t
            tail.append((x, y, z))
        build_silk_ribbon(rname, tail)


# ---------- 3. TRUE 3D ARTICULATED JADE RABBIT & CELADON MORTAR (玉兔捣药) ----------
def build_rabbit():
    # Placed cleanly in front of the ceremonial steps with zero step intersection
    rab = make_empty("JadeRabbit", loc=(0.68, -3.18, 0.02), rot=(0, 0, -0.24), parent=ROOT)

    # Carved celadon-jade apothecary mortar (青玉莲花药臼)
    mortar_prof = [
        (0.24, 0.0), (0.26, 0.06), (0.19, 0.14), (0.28, 0.28),
        (0.32, 0.44), (0.34, 0.50), (0.28, 0.52), (0.24, 0.36), (0.02, 0.34)
    ]
    add_lathe("Mortar", mortar_prof, 28, (0, -0.44, 0), mat=MAT["mortar_jade"], parent=rab)
    add_torus("MortarRimGold", 0.31, 0.022, 28, 8, math.tau, (0, -0.44, 0.49), mat=MAT["gold"], parent=rab)
    add_cyl("ElixirPool", 0.24, 0.24, 0.04, 24, (0, -0.44, 0.44), mat=MAT["elixir_gold"], parent=rab)

    # Plump seated snow-white lower body & fluffy cotton tail
    add_sphere("Rabbit_Haunch", 0.28, (0.96, 1.05, 0.88), 20, 14, (0, 0.05, 0.24), mat=MAT["rabbit_fur"], parent=rab)
    add_sphere("Rabbit_Tail", 0.12, (1, 1, 1), 14, 10, (0, 0.31, 0.19), mat=MAT["rabbit_fur"], parent=rab)
    for s in (-1, 1):
        add_sphere(f"Rabbit_Foot_{s}", 0.09, (0.8, 1.45, 0.55), 12, 8, (s * 0.15, -0.14, 0.06), mat=MAT["rabbit_fur"], parent=rab)

    # Articulated Upper Body + Head + Paws + Golden Pestle (pivots cleanly when pounding!)
    upper = make_empty("Rabbit_Upper", (0, 0.0, 0.36), parent=rab)
    add_sphere("Rabbit_Chest", 0.23, (0.92, 0.96, 1.05), 20, 14, (0, -0.02, 0.14), mat=MAT["rabbit_fur"], parent=upper)
    add_torus("Rabbit_Collar", 0.16, 0.028, 20, 8, math.tau, (0, -0.04, 0.29), mat=MAT["crimson"], parent=upper)
    add_sphere("Rabbit_Bell", 0.048, (1, 1, 1), 12, 8, (0, -0.20, 0.25), mat=MAT["gold"], parent=upper)

    # Adorable rounded head with ruby eyes, pink cheeks & long curved ears
    add_sphere("Rabbit_Head", 0.235, (1.02, 1.04, 0.94), 22, 16, (0, -0.06, 0.46), mat=MAT["rabbit_fur"], parent=upper)
    add_sphere("Rabbit_Nose", 0.028, (1.2, 0.7, 0.8), 10, 8, (0, -0.30, 0.44), mat=MAT["rabbit_pink"], parent=upper)
    for s in (-1, 1):
        add_sphere(f"Rabbit_Eye_{s}", 0.046, (1.0, 0.75, 1.05), 14, 10, (s * 0.095, -0.265, 0.50), mat=MAT["ruby_eye"], parent=upper)
        add_sphere(f"Rabbit_Spark_{s}", 0.016, (1, 1, 1), 8, 6, (s * 0.082, -0.302, 0.518), mat=MAT["eye_white"], parent=upper)
        add_sphere(f"Rabbit_Cheek_{s}", 0.042, (1.0, 0.5, 0.75), 10, 8, (s * 0.145, -0.235, 0.42), mat=MAT["rabbit_pink"], parent=upper)
        # Long sculpted ears
        add_curve_tube(f"Rabbit_Ear_{s}", [(s * 0.09, -0.04, 0.64, 0.062), (s * 0.13, 0.02, 0.84, 0.056), (s * 0.16, 0.06, 1.02, 0.022)], 6, MAT["rabbit_fur"], upper)
        add_curve_tube(f"Rabbit_EarInner_{s}", [(s * 0.09, -0.075, 0.66, 0.036), (s * 0.125, -0.015, 0.84, 0.032), (s * 0.15, 0.025, 0.98, 0.012)], 5, MAT["rabbit_pink"], upper)

    # Articulated Paws + Carved Golden-Jade Pestle (玉杵)
    pestle_grp = make_empty("Rabbit_Pestle", (0, -0.18, 0.20), parent=upper)
    for s in (-1, 1):
        add_curve_tube(f"Rabbit_Arm_{s}", [(s * 0.18, 0.08, 0.04, 0.055), (s * 0.12, -0.10, -0.02, 0.048), (s * 0.055, -0.22, -0.04, 0.044)], 5, MAT["rabbit_fur"], pestle_grp)
    add_lathe("PestleMesh", [(0.055, -0.28), (0.042, -0.06), (0.036, 0.16), (0.058, 0.26), (0.048, 0.30)],
              16, (0, -0.26, 0.02), (0.24, 0, 0), MAT["gold"], pestle_grp)


# ---------- 4. TRUE 3D ANCIENT GOLDEN OSMANTHUS TREE (月宫金桂古树) ----------
def build_osmanthus_tree():
    tree = make_empty("OsmanthusTree", loc=(5.25, -1.85, 0.0), parent=ROOT)

    # Gnarled main trunk + sprawling roots built with variable-radius Blender curves
    trunk_pts = [
        (0.0, 0.0, -0.08, 0.52),
        (-0.18, 0.06, 0.75, 0.38),
        (0.14, -0.05, 1.55, 0.32),
        (0.28, 0.08, 2.35, 0.25),
        (0.06, -0.04, 3.15, 0.18),
        (-0.12, 0.02, 3.85, 0.10),
    ]
    add_curve_tube("TrunkMain", trunk_pts, 8, MAT["bark"], tree)

    # 5 Gnarled surface roots hugging the lunar soil
    for i in range(5):
        a = i * math.tau / 5.0 + 0.3
        ca, sa = math.cos(a), math.sin(a)
        add_curve_tube(f"Root_{i}", [
            (ca * 0.28, sa * 0.28, 0.26, 0.18),
            (ca * 0.68, sa * 0.68, 0.08, 0.11),
            (ca * 1.15, sa * 1.15, -0.02, 0.03),
        ], 5, MAT["bark"], tree)

    # 5 Major sweeping gnarled branches
    branches = [
        [(0.18, 0.02, 2.05, 0.20), (-0.65, -0.32, 2.65, 0.14), (-1.45, -0.45, 3.15, 0.06)],
        [(0.24, 0.06, 2.25, 0.18), (1.05, 0.28, 2.85, 0.12), (1.72, 0.42, 3.35, 0.05)],
        [(0.12, -0.02, 2.85, 0.15), (-0.42, 0.68, 3.55, 0.09), (-0.85, 1.05, 3.92, 0.04)],
        [(0.06, -0.04, 3.10, 0.14), (0.72, -0.58, 3.75, 0.08), (1.22, -0.88, 4.05, 0.04)],
        [(-0.04, 0.0, 3.45, 0.12), (0.15, 0.12, 4.25, 0.06)],
    ]
    for idx, bpts in enumerate(branches):
        add_curve_tube(f"Branch_{idx}", bpts, 6, MAT["bark"], tree)

    # Glowing V-shaped axe notch embedded cleanly inside the left (-X) trunk bark
    add_cyl("AxeNotchGlow", 0.06, 0.16, 0.24, 4, (-0.30, -0.02, 1.18), (0, math.pi / 2, 0.15), MAT["notch_gold"], tree)

    # Lush sculpted 3D foliage cloud clusters + dense fine golden osmanthus blossom clusters
    canopy_clusters = [
        (0.0, 0.0, 4.15, 1.48), (-1.35, -0.42, 3.35, 1.18), (1.52, 0.36, 3.48, 1.22),
        (-0.78, 0.92, 3.95, 1.05), (1.05, -0.78, 3.92, 1.08), (-0.45, -0.85, 3.65, 0.96),
        (0.55, 0.85, 4.35, 0.94), (-1.75, 0.15, 3.05, 0.86),
    ]
    for idx, (cx, cy, cz, r) in enumerate(canopy_clusters):
        bm = bmesh.new()
        bmesh.ops.create_icosphere(bm, subdivisions=3, radius=r)
        for v in bm.verts:
            n = 1.0 + 0.16 * math.sin(v.co.x * 4.2 + idx) * math.cos(v.co.y * 4.2) + 0.10 * math.sin(v.co.z * 5.6)
            v.co.x *= n
            v.co.y *= n
            v.co.z *= n * 0.76
        mesh = bpy.data.meshes.new(f"Canopy_{idx}")
        bm.to_mesh(mesh)
        bm.free()
        cobj = bpy.data.objects.new(f"Canopy_{idx}", mesh)
        cobj.location = (cx, cy, cz)
        cobj.data.materials.append(MAT["leaf_mid"] if idx % 2 else MAT["leaf_deep"])
        set_smooth(cobj)
        link_obj(cobj, tree)

        # Fine dense golden osmanthus blossom buds across the canopy
        for k in range(36):
            a = k * 2.39996 + idx * 1.1
            el = -0.18 + (k % 6) * 0.21
            bx = cx + math.cos(a) * math.cos(el) * r * 0.99
            by = cy + math.sin(a) * math.cos(el) * r * 0.99
            bz = cz + math.sin(el) * r * 0.75
            add_sphere(f"Blossom_{idx}_{k}", 0.048 + (k % 3) * 0.014, (1.1, 1.1, 0.85), 6, 5, (bx, by, bz), mat=MAT["blossom"], parent=tree)


# ---------- 5. TRUE 3D ARTICULATED WU GANG CHOPPING TREE (吴刚伐桂 · 刚性关节) ----------
def build_wugang():
    # Positioned cleanly in front-right beside the Osmanthus tree, completely unobstructed by railings
    wg = make_empty("WuGang", loc=(3.68, -2.18, 0.0), rot=(0, 0, 0.22), parent=ROOT)

    # Planted dynamic woodcutter legs & boots (stationary lower body)
    add_curve_tube("WG_LegL", [(-0.18, 0.08, 0.84, 0.115), (-0.34, 0.14, 0.44, 0.095), (-0.42, 0.16, 0.06, 0.082)], 6, MAT["pants_slate"], wg)
    add_curve_tube("WG_LegR", [(0.18, -0.08, 0.84, 0.115), (0.36, -0.12, 0.44, 0.095), (0.44, -0.14, 0.06, 0.082)], 6, MAT["pants_slate"], wg)
    add_box("WG_BootL", (0.24, 0.14, 0.14), (-0.42, 0.16, 0.07), (0, 0, -0.2), MAT["boot_brown"], wg, 0.03)
    add_box("WG_BootR", (0.26, 0.14, 0.14), (0.46, -0.14, 0.07), (0, 0, 0.15), MAT["boot_brown"], wg, 0.03)
    add_sphere("WG_Pelvis", 0.22, (1.15, 0.82, 0.72), 16, 12, (0, 0, 0.84), mat=MAT["tunic_indigo"], parent=wg)

    # Articulated Torso Pivot (waist at z = 0.90) — rotates smoothly around Z & Y during chop!
    torso = make_empty("WuGang_Torso", (0, 0, 0.90), parent=wg)
    add_lathe("WG_Tunic", [(0.26, -0.14), (0.21, 0.06), (0.25, 0.34), (0.29, 0.52), (0.14, 0.62)],
              20, (0, 0, 0), mat=MAT["tunic_indigo"], parent=torso)
    # Golden waist sash & trailing belt tails
    add_torus("WG_Sash", 0.225, 0.042, 20, 8, math.tau, (0, 0, 0.06), mat=MAT["gold"], parent=torso)
    add_curve_tube("WG_BeltTail", [(-0.22, -0.06, 0.06, 0.042), (-0.44, -0.12, -0.06, 0.034), (-0.60, -0.16, -0.18, 0.016)], 5, MAT["gold"], torso)
    # Heroic sculpted head with classical topknot (发髻) & headband
    add_cyl("WG_Neck", 0.068, 0.075, 0.14, 12, (0, 0, 0.64), mat=MAT["skin_wugang"], parent=torso)
    add_sphere("WG_Head", 0.175, (0.98, 0.94, 1.08), 20, 16, (0, 0, 0.82), mat=MAT["skin_wugang"], parent=torso)
    add_sphere("WG_Hair", 0.186, (1.0, 0.98, 0.96), 18, 14, (-0.02, 0.02, 0.86), mat=MAT["hair"], parent=torso)
    add_sphere("WG_Topknot", 0.072, (1, 1, 1.15), 14, 10, (-0.05, 0.03, 1.06), mat=MAT["hair"], parent=torso)
    add_torus("WG_Headband", 0.076, 0.016, 16, 6, math.tau, (-0.05, 0.03, 1.01), mat=MAT["tunic_indigo"], parent=torso)
    # Resolute eyes facing +X (toward the tree!)
    for s in (-1, 1):
        add_sphere(f"WG_Eye_{s}", 0.020, (0.6, 1.0, 0.8), 10, 8, (0.162, s * 0.058, 0.84), mat=MAT["eye_dark"], parent=torso)

    # Articulated Arms + Crescent Axe Pivot (at shoulders, z = 0.46 above waist)
    # Rotating WuGang_Arms around Y axis executes a crisp, physically grounded axe swing into the tree!
    arms = make_empty("WuGang_Arms", (0.04, 0.0, 0.46), parent=torso)
    # Both sculpted arms gripping the axe handle
    add_curve_tube("WG_ArmL", [(0.0, 0.24, 0.02, 0.078), (0.30, 0.18, -0.06, 0.065), (0.58, 0.04, -0.08, 0.052)], 6, MAT["tunic_indigo"], arms)
    add_curve_tube("WG_ArmR", [(0.0, -0.24, 0.02, 0.078), (0.28, -0.18, -0.08, 0.065), (0.48, -0.02, -0.10, 0.052)], 6, MAT["tunic_indigo"], arms)
    add_sphere("WG_HandL", 0.055, (1, 1, 1), 10, 8, (0.60, 0.03, -0.08), mat=MAT["skin_wugang"], parent=arms)
    add_sphere("WG_HandR", 0.055, (1, 1, 1), 10, 8, (0.49, -0.02, -0.10), mat=MAT["skin_wugang"], parent=arms)

    # Real 3D Wooden Axe Handle + Sculpted Crescent Iron-and-Gold Blade (开山月牙斧)
    add_cyl("AxeHandle", 0.028, 0.034, 1.18, 12, (0.72, 0.0, -0.02), (0, 1.18, 0), MAT["wood_dark"], arms)
    add_box("AxeCollar", (0.12, 0.10, 0.14), (1.16, 0.0, 0.16), (0, 1.18, 0), MAT["gold"], arms, 0.015)
    # Curved crescent axe blade built with bmesh
    bm = bmesh.new()
    blade_pts = [
        (0.0, 0.04), (0.14, 0.12), (0.28, 0.24), (0.34, 0.0),
        (0.28, -0.24), (0.14, -0.12), (0.0, -0.04)
    ]
    front_v = [bm.verts.new((x, -0.022 if i not in (2, 3, 4) else -0.004, z)) for i, (x, z) in enumerate(blade_pts)]
    back_v = [bm.verts.new((x, 0.022 if i not in (2, 3, 4) else 0.004, z)) for i, (x, z) in enumerate(blade_pts)]
    bm.faces.new(front_v)
    bm.faces.new(back_v[::-1])
    n = len(blade_pts)
    for i in range(n):
        i1 = (i + 1) % n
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


# ---------- 6. BUILD ALL & EXPORT GLB + RENDER PREVIEW ----------
build_palace()
build_change()
build_rabbit()
build_osmanthus_tree()
build_wugang()

# Export clean GLB (glTF binary) for Three.js GLTFLoader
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

# Render a quick Blender EEVEE/Workbench preview from front-left 3/4 view to inspect 3D geometry
cam_data = bpy.data.cameras.new("PreviewCam")
cam_data.lens = 38
cam = bpy.data.objects.new("PreviewCam", cam_data)
cam.location = (-2.4, -13.5, 4.2)
direction = Vector((0.8, 0.0, 2.2)) - cam.location
cam.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()
link_obj(cam)
scene.camera = cam

sun_data = bpy.data.lights.new("Sun", type="SUN")
sun_data.energy = 3.2
sun = bpy.data.objects.new("Sun", sun_data)
sun.rotation_euler = (0.95, 0.2, -0.6)
link_obj(sun)

fill_data = bpy.data.lights.new("Fill", type="AREA")
fill_data.energy = 180
fill_data.color = (0.75, 0.88, 1.0)
fill = bpy.data.objects.new("Fill", fill_data)
fill.location = (5.0, -8.0, 5.0)
fill.rotation_euler = (1.1, 0, 0.5)
link_obj(fill)

world = bpy.data.worlds.new("NightWorld")
world.use_nodes = True
bg = world.node_tree.nodes.get("Background")
if bg:
    bg.inputs[0].default_value = (0.015, 0.022, 0.045, 1.0)
scene.world = world

scene.render.engine = "BLENDER_EEVEE_NEXT" if "BLENDER_EEVEE_NEXT" in [e.identifier for e in bpy.types.RenderSettings.bl_rna.properties["engine"].enum_items] else "BLENDER_EEVEE"
scene.render.resolution_x = 1280
scene.render.resolution_y = 720
scene.render.filepath = PREVIEW_IMG
bpy.ops.render.render(write_still=True)
print(f"Saved Blender preview: {PREVIEW_IMG}")

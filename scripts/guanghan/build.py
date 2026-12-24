"""Builds public/models/guanghan.glb.  Usage: python scripts/guanghan/build.py -- ATLAS OUT [parts]"""
import sys, os, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import importlib
from lib import *
from mathutils.bvhtree import BVHTree

args = sys.argv[sys.argv.index('--') + 1:]
atlas, out = args[:2]
want = args[2].split(',') if len(args) > 2 else ['props', 'rabbit', 'change', 'wugang', 'tree', 'palace']
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.context.scene.render.fps = 30

def material(name, emit=0, alpha=1):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    n = m.node_tree.nodes
    b = next(x for x in n if x.type == 'BSDF_PRINCIPLED')
    t = n.new('ShaderNodeTexImage')
    t.image = bpy.data.images.load(atlas, check_existing=True)
    m.node_tree.links.new(t.outputs['Color'], b.inputs['Base Color'])
    b.inputs['Roughness'].default_value = .62
    b.inputs['Metallic'].default_value = 0
    if emit:
        m.node_tree.links.new(t.outputs['Color'], b.inputs['Emission Color'])
        b.inputs['Emission Strength'].default_value = emit
    b.inputs['Alpha'].default_value = alpha
    m.use_backface_culling = False
    return m
MATS = [material('Guanghan'), material('Glow', .85), material('Ribbon', 0, .8)]

def occlude(objs, reach=.9, rays=20, floor=.5):
    """Bake ambient occlusion into vertex colour so contact shading survives without extra maps."""
    V, F, n = [], [], 0
    for o in objs:
        M = o.matrix_world
        V += [M @ v.co for v in o.data.vertices]
        F += [[i + n for i in p.vertices] for p in o.data.polygons]
        n += len(o.data.vertices)
    tree = BVHTree.FromPolygons(V, F)
    k = np.arange(rays) + .5
    z = 1 - k / rays * .95
    a = k * 2.399963
    H = np.stack([np.sqrt(1 - z * z) * np.cos(a), np.sqrt(1 - z * z) * np.sin(a), z], 1)
    for o in objs:
        me, M = o.data, o.matrix_world
        N3 = M.to_3x3().inverted().transposed()
        r = reach
        ao = np.ones(len(me.vertices))
        for v in me.vertices:
            N = (N3 @ v.normal).normalized()
            q = N.to_track_quat('Z', 'Y').to_matrix()
            p = M @ v.co
            best = 1
            for s in ((1, -1) if o.get('open') else (1,)):
                hit = 0.
                for d in H:
                    w = q @ Vector(d) * s
                    h = tree.ray_cast(p + w * .012, w, r)
                    if h[0] is not None:
                        hit += 1 - h[3] / r
                best = min(best, 1 - hit / rays) if s == 1 else max(best, 1 - hit / rays)
            ao[v.index] = floor + (1 - floor) * best ** 1.15
        soft = me.attributes.get('soft')
        if soft:
            k = np.empty(len(me.vertices)); soft.data.foreach_get('value', k)
            ao = np.maximum(ao, k * .93)
            me.attributes.remove(soft)
        c = me.color_attributes['Color']
        buf = np.empty(len(c.data) * 4)
        c.data.foreach_get('color', buf)
        buf = buf.reshape(-1, 4)
        li = np.empty(len(me.loops), int)
        me.loops.foreach_get('vertex_index', li)
        buf[:, :3] *= ao[li][:, None]
        c.data.foreach_set('color', buf.ravel())

t0 = time.time()
root = bpy.data.objects.new('GuanghanPalace', None)
bpy.context.collection.objects.link(root)
groups = []
for part in want:
    n0 = set(bpy.data.objects)
    if part == 'palace':
        import palace
        objs = [palace.build().build('Palace', MATS, root)]
        for i, (x, y, z, s) in enumerate(palace.LANTERNS):
            g = Geo(); palace.lantern(g)
            objs.append(g.build(f'Lantern_{i}', MATS, root, (x, y, z), scale=s))
    else:
        importlib.import_module(part).build(MATS, root)
    new = [o for o in bpy.data.objects if o not in n0 and o.type == 'MESH']
    bpy.context.view_layer.update()
    occlude([o for o in new if not o.name.startswith('NoAO')], reach=.9 if part in ('palace', 'tree') else .35)
    print('PART', part, 'tris', sum(sum(len(p.vertices) - 2 for p in o.data.polygons) for o in new), 'objects', len(new), '%.1fs' % (time.time() - t0))
bpy.context.scene.frame_set(0)
bpy.ops.export_scene.gltf(filepath=out, export_format='GLB', export_image_format='WEBP', export_image_quality=88,
    export_yup=True, export_animations=True, export_animation_mode='ACTIONS', export_force_sampling=True, export_def_bones=True,
    export_optimize_animation_size=True, export_vertex_color='ACTIVE', export_all_vertex_colors=False, export_extras=True, export_apply=False,
    export_meshopt_compression_enable='--raw' not in sys.argv, export_meshopt_extension='EXT_meshopt_compression')
print('DONE', os.path.getsize(out) // 1024, 'KB', '%.1fs' % (time.time() - t0))

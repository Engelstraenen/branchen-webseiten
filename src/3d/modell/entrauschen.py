"""Lichtkarten entrauschen (OpenImageDenoise über den Blender-Compositor). Blender -b -P entrauschen.py -- <ordner>"""
import bpy, numpy as np, sys, pathlib
q = pathlib.Path(sys.argv[sys.argv.index('--') + 1]); sc = bpy.context.scene
for f in sorted(q.glob('*_*.npy')):
    if f.stem.split('_')[0] not in ('norm', 'halle', 'krone', 'boden'): continue
    z = q / 'glatt' / f.name
    if z.exists() and z.stat().st_mtime > f.stat().st_mtime: continue
    a = np.load(f); h, b = a.shape[:2]; m = a.sum(2) > 0; s = np.percentile(a[m], 99) / .8
    # Loecher zwischen den Teilen mit dem naechsten Wert fuellen, damit keine dunklen Raender hineinlaufen
    v = a.copy(); g = m.copy()
    for _ in range(24):
        for d, ax in ((1, 0), (-1, 0), (1, 1), (-1, 1)): w, k = np.roll(v, d, ax), np.roll(g, d, ax); n = k & ~g; v[n] = w[n]; g |= n
    im = bpy.data.images.new(f.stem, b, h, float_buffer=True); im.colorspace_settings.name = 'Non-Color'; im.pixels.foreach_set(np.dstack([v / s, np.ones((h, b))]).astype('f4').ravel())
    t = bpy.data.node_groups.new(f.stem, 'CompositorNodeTree'); t.interface.new_socket('Image', in_out='OUTPUT', socket_type='NodeSocketColor'); sc.compositing_node_group = t
    i = t.nodes.new('CompositorNodeImage'); i.image = im; d = t.nodes.new('CompositorNodeDenoise'); o = t.nodes.new('NodeGroupOutput'); t.links.new(i.outputs[0], d.inputs[0]); t.links.new(d.outputs[0], o.inputs[0])
    sc.render.resolution_x, sc.render.resolution_y, sc.render.resolution_percentage = b, h, 100; sc.render.image_settings.file_format = 'OPEN_EXR'; sc.render.image_settings.color_depth = '32'; sc.render.filepath = str(q / 'zw.exr')
    if not sc.camera: c = bpy.data.objects.new('c', bpy.data.cameras.new('c')); sc.collection.objects.link(c); sc.camera = c
    sc.view_settings.view_transform = 'Raw' if 'Raw' in [x.identifier for x in sc.view_settings.bl_rna.properties['view_transform'].enum_items] else sc.view_settings.view_transform
    bpy.ops.render.render(write_still=True); r = bpy.data.images.load(str(q / 'zw.exr')); r.colorspace_settings.name = 'Non-Color'; e = np.zeros(b * h * 4, 'f4'); r.pixels.foreach_get(e); e = e.reshape(h, b, 4)[..., :3] * s * g[..., None]
    (q / 'glatt').mkdir(exist_ok=True); np.save(q / 'glatt' / f.name, e); print('GLATT', f.stem, a[m].mean(), e[m].mean(), flush=True); bpy.data.images.remove(r)

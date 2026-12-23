"""Blender: Licht im Haus rechnen (Cycles) und als Lichtkarten ablegen. Aufruf: blender -b -P backen.py -- <ziel> [proben]"""
import bpy, sys, pathlib, numpy as np, math
from mathutils import Matrix
hier = pathlib.Path(__file__).parent; sys.path.insert(0, str(hier)); import form
from form import M, A, B, H
arg = sys.argv[sys.argv.index('--') + 1:]; ziel = pathlib.Path(arg[0]); PROBEN = int(arg[1]) if len(arg) > 1 else 256; ziel.mkdir(exist_ok=True, parents=True)
bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; sc.render.engine = 'CYCLES'
try:
    cp = bpy.context.preferences.addons['cycles'].preferences; cp.compute_device_type = 'METAL' if 'gpu' in arg else 'NONE'; cp.get_devices(); [setattr(d, 'use', d.type == 'METAL') for d in cp.devices]; sc.cycles.device = 'GPU' if 'gpu' in arg else 'CPU'
except Exception as e: print('CPU', e)
sc.cycles.samples = PROBEN; sc.cycles.max_bounces = 6; sc.cycles.diffuse_bounces = 6; sc.cycles.use_adaptive_sampling = False
ALB = {0: (.72, .64, .52), 1: (.56, .43, .28), 2: (.60, .52, .42), 3: (.30, .18, .10), 4: (.34, .24, .11), 5: (.10, .08, .06), 6: (.8, .7, .6), 7: (.70, .61, .48)}
bild = bpy.data.images.new('karte', 1024, 1024, float_buffer=True); mats = {}; stark = {}
def stoff(i, farbe, glanz=None):
    m = bpy.data.materials.new(f's{i}'); m.use_nodes = True; t = m.node_tree; t.nodes.clear(); o = t.nodes.new('ShaderNodeOutputMaterial'); d = t.nodes.new('ShaderNodeBsdfDiffuse'); d.inputs[0].default_value = (*farbe, 1)
    if glanz: 
        e = t.nodes.new('ShaderNodeEmission'); e.inputs[0].default_value = (*glanz, 1); e.inputs[1].default_value = 0; a = t.nodes.new('ShaderNodeAddShader'); t.links.new(d.outputs[0], a.inputs[0]); t.links.new(e.outputs[0], a.inputs[1]); t.links.new(a.outputs[0], o.inputs[0]); stark[i] = e.inputs[1]
    else: t.links.new(d.outputs[0], o.inputs[0])
    b = t.nodes.new('ShaderNodeTexImage'); b.image = bild; t.nodes.active = b; mats[i] = m; return m
for i, f in ALB.items(): stoff(i, f, (1, 1, 1) if i in (5, 6) else None)
stoff('himmel', (0, 0, 0), (1, 1, 1)); stoff('boden', (.62, .54, .44)); stoff('tuch', (.85, .83, .8)); stoff('polster', (.35, .30, .24))
def netz(name, d):
    p = d['p']; me = bpy.data.meshes.new(name); me.from_pydata([(x, -z, y) for x, y, z in p.tolist()], [], d['f'].tolist()); me.update()
    uv = me.uv_layers.new(name='lm'); idx = np.zeros(len(me.loops), int); me.loops.foreach_get('vertex_index', idx); uv.data.foreach_set('uv', d['lm'][idx].astype('f4').ravel())
    for i in range(8): me.materials.append(mats[i])
    me.polygons.foreach_set('material_index', d['mat'][d['f'][:, 0]].astype('i4')); me.polygons.foreach_set('use_smooth', [True] * len(me.polygons)); me.normals_split_custom_set_from_vertices([(x, -z, y) for x, y, z in d['n'].tolist()]); return me
def setze(me, y, sx=1, sz=1, name='o'):
    o = bpy.data.objects.new(name, me); o.scale = (sx, sz, 1); o.location.z = y; sc.collection.objects.link(o); return o
GR = dict(norm=(1024, 1024), halle=(1024, 512), krone=(1024, 512)); daten = {k: getattr(form, k)().fertig(*g) for k, g in GR.items()}; np.savez(ziel / 'netze.npz', **{f'{k}_{f}': v for k, d in daten.items() for f, v in d.items()})
me = {k: netz(k, d) for k, d in daten.items()}; hoehe = lambda n: M['boden1'] + H * (n - 1); D = hoehe(13); ob = {}
for sx in (1, -1):
    for sz in (1, -1):
        for n in range(0, 14): ob[n, sx, sz] = setze(me['halle' if n == 0 else 'krone' if n == 13 else 'norm'], hoehe(n) if n else 0, sx, sz, f'e{n}{sx}{sz}')
def flaeche(name, a, b, y, mat, runter, n=96):
    v = [(0, 0, 0)] + [(a * math.cos(t), b * math.sin(t), 0) for t in np.linspace(0, 2 * np.pi, n, endpoint=False)]; f = [(0, 1 + i, 1 + (i + 1) % n) for i in range(n)]
    if runter: f = [x[::-1] for x in f]
    m = bpy.data.meshes.new(name); m.from_pydata(v, [], f); m.materials.append(mats[mat]); uv = m.uv_layers.new(name='lm'); [uv.data.__setitem__ for _ in ()]
    for l in m.loops: x, yy, _ = v[l.vertex_index]; uv.data[l.index].uv = (x / (2 * 17.6) + .5, yy / (2 * 12.2) + .5)
    o = bpy.data.objects.new(name, m); o.location.z = y; sc.collection.objects.link(o); return o
himmel = flaeche('himmel', A - .4, B - .4, D + M['krone'] + .5, 'himmel', True); boden = flaeche('boden', 17.5, 12.1, 0, 'boden', False)
# Tische: Sitzgruppen als einfache Stellvertreter für den Schatten auf dem Hallenboden
TISCHE = [(x * v, z) for v in (1, -1) for x, z in ((5.4, -5.3), (8.3, -4.1), (10.9, -1.9), (8.4, -1.0), (10.6, 1.5), (7.8, 2.2), (9.2, 4.6), (5.6, 5.0), (13.6, -4.6), (14.3, .9))]
np.save(ziel / 'tische.npy', np.array(TISCHE)); gruppe = []
for i, (x, z) in enumerate(TISCHE):
    bpy.ops.mesh.primitive_cylinder_add(radius=.56, depth=.62, location=(x, -z, .45)); o = bpy.context.object; o.data.materials.append(mats['tuch']); gruppe.append(o)
    for k in range(4):
        w = i * .7 + k * math.pi / 2; bpy.ops.mesh.primitive_cube_add(size=1, location=(x + math.cos(w) * 1.0, -z + math.sin(w) * 1.0, .44), rotation=(0, 0, w)); o = bpy.context.object; o.scale = (.56, .58, .62); o.data.materials.append(mats['polster']); gruppe.append(o)
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[1].default_value = 0
def backe(o, name, gr):
    global bild
    bild.scale(*gr); bpy.ops.object.select_all(action='DESELECT'); 
    lokal = o.data.copy(); alt = o.data; o.data = lokal; o.select_set(True); bpy.context.view_layer.objects.active = o
    bpy.ops.object.bake(type='DIFFUSE', pass_filter={'DIRECT', 'INDIRECT'}, margin=6, use_clear=True); a = np.zeros(gr[0] * gr[1] * 4, 'f4'); bild.pixels.foreach_get(a); a = a.reshape(gr[1], gr[0], 4)[..., :3]
    np.save(ziel / f'{name}.npy', a); o.data = alt; print('GEBACKEN', name, a.mean(), np.percentile(a, 99), flush=True)
stark['himmel'].default_value = 1
for n in (2, 7, 12): backe(ob[n, 1, 1], f'norm_himmel{n}', GR['norm'])
backe(ob[0, 1, 1], 'halle_himmel', GR['halle']); backe(ob[13, 1, 1], 'krone_himmel', GR['krone']); backe(boden, 'boden_himmel', (768, 512))
stark['himmel'].default_value = 0; stark[5].default_value = 1; stark[6].default_value = 9
backe(ob[6, 1, 1], 'norm_lampe', GR['norm']); backe(ob[0, 1, 1], 'halle_lampe', GR['halle']); backe(ob[13, 1, 1], 'krone_lampe', GR['krone']); backe(boden, 'boden_lampe', (768, 512))

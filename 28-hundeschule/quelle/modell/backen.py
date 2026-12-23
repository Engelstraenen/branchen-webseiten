"""Aufruf: blender -b --factory-startup -P quelle/modell/backen.py -- <zwischenordner> [--karte 4096] [--proben 512] [--vorschau]
Mehrere Blender gleichzeitig? CYCLES_METAL_DISABLE_BINARY_ARCHIVES=1 setzen, sonst warten sie aufeinander.
Baut das Modell, rechnet Licht (Cycles) in eine Lichtkarte und legt Rohdaten für packen.py ab."""
import bpy, sys, os, math, json, time
import numpy as np
sys.path.insert(0, os.path.dirname(__file__))
import stadt
from bau import dreh

arg = sys.argv[sys.argv.index('--') + 1:]
AUS = arg[0]; os.makedirs(AUS, exist_ok=True)
opt = lambda n, d: int(arg[arg.index(n) + 1]) if n in arg else d
KARTE, PROBEN = opt('--karte', 4096), opt('--proben', 512)

bpy.ops.wm.read_factory_settings(use_empty=True)
sz = bpy.context.scene; sz.render.engine = 'CYCLES'
pr = bpy.context.preferences.addons['cycles'].preferences; pr.compute_device_type = 'METAL'; pr.get_devices()
for g in pr.devices: g.use = g.type == 'METAL'
pr.kernel_optimization_level = 'OFF'; sz.cycles.device = 'GPU'; sz.cycles.samples = PROBEN; sz.cycles.max_bounces = 5; sz.cycles.diffuse_bounces = 4; sz.cycles.use_denoising = False
sz.view_settings.view_transform = 'Standard'
font = bpy.data.fonts.load(os.path.join(AUS, 'hanken.ttf'))
B = lambda p: np.stack([p[:, 0], -p[:, 2], p[:, 1]], 1)          # Three.js → Blender


def netz(name, d, uv, y=None):
    me = bpy.data.meshes.new(name); p, t = B(d['pos']), d['tri']
    me.vertices.add(len(p)); me.vertices.foreach_set('co', p.astype('f').ravel())
    me.loops.add(len(t) * 3); me.loops.foreach_set('vertex_index', t.astype('i').ravel())
    me.polygons.add(len(t)); me.polygons.foreach_set('loop_start', np.arange(0, len(t) * 3, 3, dtype='i')); 
    me.update(calc_edges=True)
    l = me.uv_layers.new(name='licht'); l.data.foreach_set('uv', uv[t.ravel()].astype('f').ravel())
    c = me.color_attributes.new('farbe', 'FLOAT_COLOR', 'POINT'); f = np.ones((len(p), 4), 'f'); f[:, :3] = (d['col'][:, :3] / 255) ** 2.2; c.data.foreach_set('color', f.ravel())
    me.polygons.foreach_set('use_smooth', np.zeros(len(t), bool))
    ob = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(ob); return ob


def stoff(bild=None):
    m = bpy.data.materials.new('holz'); m.use_nodes = True; n = m.node_tree.nodes; b = n['Principled BSDF']; b.inputs['Roughness'].default_value = 1; b.inputs['Specular IOR Level'].default_value = 0
    a = n.new('ShaderNodeVertexColor'); a.layer_name = 'farbe'; m.node_tree.links.new(a.outputs[0], b.inputs['Base Color'])
    if bild: t = n.new('ShaderNodeTexImage'); t.image = bild; n.active = t
    return m


def licht():
    w = bpy.data.worlds.new('w'); sz.world = w; w.use_nodes = True; n = w.node_tree.nodes; l = w.node_tree.links; bg = n['Background']
    tc = n.new('ShaderNodeTexCoord'); se = n.new('ShaderNodeSeparateXYZ'); ra = n.new('ShaderNodeValToRGB')
    l.new(tc.outputs['Generated'], se.inputs[0]); mr = n.new('ShaderNodeMapRange'); mr.inputs[1].default_value = -1; l.new(se.outputs[2], mr.inputs[0]); l.new(mr.outputs[0], ra.inputs[0])
    e = ra.color_ramp.elements; e[0].position = .45; e[0].color = (.21, .20, .18, 1); e[1].position = .62; e[1].color = (.42, .435, .445, 1); x = e.new(1.0); x.color = (.55, .56, .57, 1)
    l.new(ra.outputs[0], bg.inputs[0]); bg.inputs[1].default_value = 1.0
    # Fenster rechts hinten: große weiche Lichtfläche, dazu ein schmalerer heller Kern
    for (az, hoch, weit, gr, kraft, farbe) in ((118, 33, 60, 24, 24000, (1, .955, .88)), (124, 38, 60, 8, 17000, (1, .94, .84)), (-60, 40, 70, 40, 8500, (.86, .93, 1))):
        a, h = math.radians(az), math.radians(hoch); p = np.array([math.sin(a) * math.cos(h), -math.cos(a) * math.cos(h), math.sin(h)]) * weit
        d = bpy.data.lights.new('fenster', 'AREA'); d.size = gr; d.energy = kraft; d.color = farbe; o = bpy.data.objects.new('fenster', d); o.location = p
        from mathutils import Vector
        o.rotation_euler = (-Vector(p)).to_track_quat('-Z', 'Y').to_euler(); bpy.context.collection.objects.link(o)


def backe(ob, groesse, name, proben=None, rand=3, hoch=None):
    hoch = hoch or groesse; img = bpy.data.images.new(name, groesse, hoch, float_buffer=True, alpha=True); img.colorspace_settings.name = 'Non-Color'
    ob.data.materials.clear(); ob.data.materials.append(stoff(img))
    for o in bpy.context.selected_objects: o.select_set(False)
    ob.select_set(True); bpy.context.view_layer.objects.active = ob; ob.data.uv_layers.active = ob.data.uv_layers['licht']
    sz.cycles.samples = proben or PROBEN; t = time.time()
    bpy.ops.object.bake(type='DIFFUSE', pass_filter={'DIRECT', 'INDIRECT'}, margin=rand, margin_type='EXTEND', use_clear=True)
    a = np.empty(groesse * hoch * 4, 'f'); img.pixels.foreach_get(a); a = a.reshape(hoch, groesse, 4)[..., :3]
    print('GEBACKEN', name, round(time.time() - t), 's', 'Mittel', a.mean(), 'max', np.percentile(a, 99.9)); np.save(f'{AUS}/{name}.npy', a.astype('f4')); return a


s = stadt.Stadt(font); s.baue(); d = s.fertig(); uv = s.packe(KARTE)
print('STADT Punkte', len(d['pos']), 'Dreiecke', len(d['tri']), 'Inseln', len(s.inseln), 'Pixel je Einheit', round(s.mass, 1))
np.savez(f'{AUS}/stadt.npz', uv=uv, **d)
h = stadt.Stadt(font); h.neues_haus(); dh = h.fertig(); uvh = h.packe(1024)
print('HAUS Punkte', len(dh['pos']), 'Pixel je Einheit', round(h.mass, 1)); np.savez(f'{AUS}/haus.npz', uv=uvh, **dh)

ob = netz('stadt', d, uv); licht()

# Höhenbild entlang des Fadens
dg = bpy.context.evaluated_depsgraph_get(); ob.data.materials.append(stoff()); bpy.context.view_layer.update()
halte, pk = {}, []
for w in stadt.WEG:
    if isinstance(w, str): halte[w] = len(pk) - 1
    else: pk.append(w)
pk = np.array(pk, float)
def cr(P, n=40):
    Q = np.vstack([2 * P[0] - P[1], P, 2 * P[-1] - P[-2]]); aus = []
    for i in range(len(P) - 1):
        a, b, c, e = Q[i:i + 4]; t = np.linspace(0, 1, n, endpoint=False)[:, None]
        k = [0, *np.cumsum([max(np.linalg.norm(b - a), 1e-6) ** .5, max(np.linalg.norm(c - b), 1e-6) ** .5, max(np.linalg.norm(e - c), 1e-6) ** .5])]
        T = k[1] + (k[2] - k[1]) * t; A1 = (k[1] - T) / (k[1] - k[0]) * a + (T - k[0]) / (k[1] - k[0]) * b; A2 = (k[2] - T) / (k[2] - k[1]) * b + (T - k[1]) / (k[2] - k[1]) * c; A3 = (k[3] - T) / (k[3] - k[2]) * c + (T - k[2]) / (k[3] - k[2]) * e
        B1 = (k[2] - T) / (k[2] - k[0]) * A1 + (T - k[0]) / (k[2] - k[0]) * A2; B2 = (k[3] - T) / (k[3] - k[1]) * A2 + (T - k[1]) / (k[3] - k[1]) * A3; aus.append((k[2] - T) / (k[2] - k[1]) * B1 + (T - k[1]) / (k[2] - k[1]) * B2)
    return np.vstack([*aus, P[-1:]])
K = cr(pk); idx = {n: i * 40 for n, i in halte.items()}
L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(K, axis=0), axis=1))]
S = np.arange(0, L[-1], .05); W = np.stack([np.interp(S, L, K[:, i]) for i in (0, 1)], 1); hs = {n: float(L[min(i, len(L) - 1)]) for n, i in idx.items()}
warn = 0; H = np.zeros(len(S))
from mathutils import Vector
for i, (x, z) in enumerate(W):
    m = -9
    for q in ((0, 0), (.09, 0), (-.09, 0), (0, .09), (0, -.09)):
        ok, p, n, _ = ob.ray_cast(Vector((x + q[0], -(z + q[1]), .62)), Vector((0, 0, -1)))[:4]
        if ok: m = max(m, p[2])
    H[i] = m
    if m > .24: warn += 1; print('FADEN HOCH', round(S[i], 1), round(x, 2), round(z, 2), round(m, 2))
from numpy.lib.stride_tricks import sliding_window_view as sw
r = 3; H2 = sw(np.pad(H, r, 'edge'), 2 * r + 1).max(1); k = np.hanning(9); k /= k.sum(); H3 = np.maximum(np.convolve(np.pad(H2, 4, 'edge'), k, 'valid'), H)
json.dump({'schritt': .05, 'punkte': [[round(float(a), 3), round(float(y), 3), round(float(b), 3)] for (a, b), y in zip(W, H3)], 'halte': hs, 'haus': list(stadt.LUECKE)}, open(f'{AUS}/weg.json', 'w'))

if '--vorschau' in arg:
    sz.cycles.samples = 48; sz.cycles.use_denoising = True; sz.render.resolution_x, sz.render.resolution_y = 1440, 810
    # Faden grob als Kurve
    c = bpy.data.curves.new('f', 'CURVE'); c.dimensions = '3D'; c.bevel_depth = .06; sp = c.splines.new('POLY'); sp.points.add(len(W) - 1)
    for i in range(len(W)): sp.points[i].co = (W[i, 0], -W[i, 1], H3[i] + .06, 1)
    fo = bpy.data.objects.new('f', c); bpy.context.collection.objects.link(fo); mf = bpy.data.materials.new('c'); mf.use_nodes = True; mf.node_tree.nodes['Principled BSDF'].inputs[0].default_value = (.32, .1, .025, 1); c.materials.append(mf)
    ho = netz('haus', dh, uvh); ho.data.materials.append(stoff()); lx, ly, lz = stadt.LUECKE; ho.location = (lx, -lz, ly + .0)
    cam = bpy.data.cameras.new('k'); ko = bpy.data.objects.new('k', cam); bpy.context.collection.objects.link(ko); sz.camera = ko; cam.lens_unit = 'FOV'
    wahl = arg[arg.index('--vorschau') + 1] if len(arg) > arg.index('--vorschau') + 1 else 'alle'
    for name, (z0, az, el, dist, fov) in {'1': ((0, 1, 1), -38, 13, 26, 36), 'a': ((-9.7, .9, 7), -18, 14, 7, 32), 'b': ((-10.9, 1.2, -7), -98, 14, 8, 32), 'c': ((-2, .4, -6.8), -146, 28, 8, 32), 'd': ((2.5, .7, -3), -172, 26, 9.5, 34), 'e': ((10.8, .4, -4.5), -200, 24, 11, 34), 'f': ((11.5, .5, 6.4), -262, 30, 7, 32), 'g': ((-1.5, .8, 7), -8, 32, 9, 32), '5': ((0, 0, 0), -28, 44, 36, 34)}.items():
        if wahl != 'alle' and name not in wahl: continue
        a, e = math.radians(az), math.radians(el); q = np.array(z0) + np.array([math.sin(a) * math.cos(e), math.sin(e), math.cos(a) * math.cos(e)]) * dist
        ko.location = (q[0], -q[2], q[1]); ko.rotation_euler = Vector((z0[0] - q[0], -(z0[2] - q[2]), z0[1] - q[1])).to_track_quat('-Z', 'Y').to_euler(); cam.angle = math.radians(fov) * 1.6
        sz.render.filepath = f'{AUS}/vor_{name}.png'; bpy.ops.render.render(write_still=True)
else:
    backe(ob, KARTE, 'licht_stadt')
    # Helligkeit entlang des Fadens: schmales Band knapp über dem Boden
    q = np.gradient(W, axis=0); q /= np.linalg.norm(q, axis=1)[:, None] + 1e-9; q = np.stack([-q[:, 1], q[:, 0]], 1) * .05; n = len(W); y = H3 + .07
    p = np.empty((2 * n, 3)); p[0::2] = np.c_[W[:, 0] + q[:, 0], y, W[:, 1] + q[:, 1]]; p[1::2] = np.c_[W[:, 0] - q[:, 0], y, W[:, 1] - q[:, 1]]
    i = np.arange(n - 1) * 2; t = np.concatenate([np.c_[i, i + 2, i + 3], np.c_[i, i + 3, i + 1]]); u = np.empty((2 * n, 2)); u[:, 0] = np.repeat(np.arange(n) / (n - 1), 2); u[0::2, 1] = 0; u[1::2, 1] = 1
    a, b, c = p[t[0]]; t = t if np.cross(b - a, c - a)[1] > 0 else t[:, ::-1]
    band = netz('band', dict(pos=p, tri=t, col=np.full((2 * n, 4), 200.)), u); backe(band, 2048, 'weglicht', 256, 0, hoch=8); bpy.data.objects.remove(band)
    # Schatten des neuen Hauses auf die Lücke: Verhältnis mit/ohne
    p = 4.2; me = dict(pos=np.array([[-p / 2, 0, p / 2 * .8], [p / 2, 0, p / 2 * .8], [p / 2, 0, -p / 2 * .8], [-p / 2, 0, -p / 2 * .8]], float) + np.array(stadt.LUECKE) + [0, .012, 0], tri=np.array([[0, 1, 2], [0, 2, 3]]), col=np.full((4, 4), 220.))
    pl = netz('platz', me, np.array([[0, 0], [1, 0], [1, 1], [0, 1]], float)); ohne = backe(pl, 256, 'platz_ohne', 1024)
    ho = netz('haus', dh, uvh); lx, ly, lz = stadt.LUECKE; ho.location = (lx, -lz, ly); ho.data.materials.append(stoff()); bpy.context.view_layer.update()
    mit = backe(pl, 256, 'platz_mit', 1024); bpy.data.objects.remove(pl)
    ho.location = (lx, -lz, ly + .3); bpy.context.view_layer.update(); backe(ho, 1024, 'licht_haus')
print('FERTIG')

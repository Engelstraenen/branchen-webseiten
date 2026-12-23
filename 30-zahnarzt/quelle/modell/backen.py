"""Bühne in Blender (Cycles, Metal) aufbauen und Licht backen. Aufruf: Blender -b -P backen.py -- <arbeitsordner> <was>
was: probe | zahn | platte | tisch | panorama | umgebung (mehrere mit Komma). Koordinaten Browser (x,y,z) -> Blender (x,-z,y)."""
import bpy, bmesh, sys, math, time, numpy as np
from mathutils import Vector
A, WAS = sys.argv[sys.argv.index('--') + 1:][:2]; WAS = WAS.split(',')
bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; C = bpy.context.collection
B = lambda v: np.stack([v[:, 0], -v[:, 2], v[:, 1]], 1)
P = lambda x, y, z: Vector((x, -z, y))

def objekt(name, datei, stoff, glatt=True):
    d = np.load(f'{A}/{datei}.npz'); v, t = B(d['v']), d['t']; m = bpy.data.meshes.new(name)
    m.vertices.add(len(v)); m.vertices.foreach_set('co', v.astype('f4').ravel()); m.loops.add(t.size); m.loops.foreach_set('vertex_index', t.astype('i4').ravel())
    m.polygons.add(len(t)); m.polygons.foreach_set('loop_start', np.arange(0, t.size, 3, dtype='i4')); m.update(calc_edges=True)
    if 'uv' in d: u = m.uv_layers.new(name='uv'); q = d['uv'][t.ravel()].copy(); q[:, 1] = 1 - q[:, 1]; u.data.foreach_set('uv', q.astype('f4').ravel())
    if glatt: m.shade_smooth()
    if 'uv' in d: m.normals_split_custom_set_from_vertices(B(d['n']).tolist())
    o = bpy.data.objects.new(name, m); C.objects.link(o); m.materials.append(stoff); return o

def stoff(name, farbe, rau=.5, metall=0, sss=0, spec=.5):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*farbe, 1); b.inputs['Roughness'].default_value = rau; b.inputs['Metallic'].default_value = metall
    b.inputs['Subsurface Weight'].default_value = sss; b.inputs['Subsurface Radius'].default_value = (1, .72, .5); b.inputs['Subsurface Scale'].default_value = .09
    b.inputs['Specular IOR Level'].default_value = spec; return m

def travertin():
    m = stoff('travertin', (.6, .56, .5), .6, spec=0); t = m.node_tree; N = t.nodes.new; L = t.links.new; b = t.nodes['Principled BSDF']
    geo = N('ShaderNodeNewGeometry').outputs['Position']
    def rausch(skala, streck=(1, 1, 1), detail=6, rough=.6, verz=0):
        mp = N('ShaderNodeMapping'); mp.inputs['Scale'].default_value = [s * skala for s in streck]; L(geo, mp.inputs['Vector'])
        n = N('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 1; n.inputs['Detail'].default_value = detail; n.inputs['Roughness'].default_value = rough; n.inputs['Distortion'].default_value = verz; L(mp.outputs[0], n.inputs['Vector']); return n.outputs['Fac']
    def rampe(x, *stops):
        r = N('ShaderNodeValToRGB'); L(x, r.inputs[0]); e = r.color_ramp.elements
        while len(e) < len(stops): e.new(.5)
        for q, (p, c) in zip(e, stops): q.position = p; q.color = (*c, 1) if isinstance(c, tuple) else (c, c, c, 1)
        return r.outputs[0]
    def mische(a, bb, f, art='MIX'):
        k = N('ShaderNodeMix'); k.data_type = 'RGBA'; k.blend_type = art
        if isinstance(f, float): k.inputs[0].default_value = f
        else: L(f, k.inputs[0])
        L(a, k.inputs[6]); L(bb, k.inputs[7]); return k.outputs[2]
    wolke = rampe(rausch(1.5, (1, .55, 3), 5, .55, .6), (.30, (.63, .575, .495)), (.52, (.765, .725, .66)), (.74, (.855, .83, .785)))
    ader = rampe(rausch(2.6, (.55, 1.9, 6), 8, .62, 1.6), (.42, (.86, .82, .75)), (.52, (1, 1, 1)), (.63, (.93, .89, .83)))
    korn = rampe(rausch(46, (1, 1, 1), 4, .7), (.3, .86), (.7, 1.06))
    farbe = mische(mische(wolke, ader, 1.0, 'MULTIPLY'), korn, 1.0, 'MULTIPLY')
    # offene Poren des Travertins: längliche kleine Löcher in Bändern
    band = rampe(rausch(1.9, (.5, 1.7, 5), 3, .5, .8), (.47, 0.), (.62, 1.))
    loch = rampe(rausch(15, (.55, 1.25, 1.6), 3, .55, .5), (.625, 0.), (.665, 1.)); fein = rampe(rausch(38, (.6, 1.2, 1.5), 2, .5), (.66, 0.), (.70, .8))
    x = N('ShaderNodeMath'); x.operation = 'MULTIPLY'; L(band, x.inputs[0]); L(loch, x.inputs[1])
    y = N('ShaderNodeMath'); y.operation = 'MULTIPLY'; L(band, y.inputs[0]); L(fein, y.inputs[1])
    pore = N('ShaderNodeMath'); pore.operation = 'MAXIMUM'; L(x.outputs[0], pore.inputs[0]); L(y.outputs[0], pore.inputs[1])
    dunkel = N('ShaderNodeRGB'); dunkel.outputs[0].default_value = (.36, .30, .235, 1)
    L(mische(farbe, dunkel.outputs[0], pore.outputs[0]), b.inputs['Base Color'])
    # Relief
    h = N('ShaderNodeMath'); h.operation = 'MULTIPLY_ADD'; L(pore.outputs[0], h.inputs[0]); h.inputs[1].default_value = -1.0; L(rausch(60, (1, 1, 1), 5, .7), h.inputs[2])
    bu = N('ShaderNodeBump'); bu.inputs['Strength'].default_value = .55; bu.inputs['Distance'].default_value = .010; L(h.outputs[0], bu.inputs['Height']); L(bu.outputs[0], b.inputs['Normal']); return m

ZAHN = stoff('zahn', (.86, .835, .79), .2, sss=.85, spec=0)
z = objekt('zahn', 'zahn', ZAHN); zs = objekt('schnitt', 'schnitt', ZAHN); zs.hide_render = True
imp = objekt('implantat', 'implantat', stoff('titan', (.56, .55, .54), .3, 1))
pl = objekt('platte', 'stein', travertin())
KALK = stoff('kalk', (.80, .80, .795), .7, spec=0)
def ebene(name, ecken, st):
    m = bpy.data.meshes.new(name); m.from_pydata([P(*e) for e in ecken], [], [list(range(len(ecken)))]); m.materials.append(st); o = bpy.data.objects.new(name, m); C.objects.link(o); u = m.uv_layers.new(name='uv')
    if len(ecken) == 4: u.data.foreach_set('uv', [0, 0, 1, 0, 1, 1, 0, 1])
    return o
TIEF = -.30
tisch = ebene('tisch', [(-7, TIEF, 7), (7, TIEF, 7), (7, TIEF, -7), (-7, TIEF, -7)], stoff('tisch', (.76, .755, .745), .5, spec=0))
WAND = stoff('wand', (.70, .71, .715), .8, spec=0)
raum = [ebene('hinten', [(-13, -3, -10.5), (13, -3, -10.5), (13, 9, -10.5), (-13, 9, -10.5)], WAND), ebene('rechts', [(9, -3, -11), (9, -3, 11), (9, 9, 11), (9, 9, -11)], WAND), ebene('vorn', [(-13, -3, 10), (13, -3, 10), (13, 9, 10), (-13, 9, 10)], WAND), ebene('decke', [(-13, 8, -11), (13, 8, -11), (13, 8, 11), (-13, 8, 11)], KALK), ebene('grund', [(-13, -3, -11), (13, -3, -11), (13, -3, 11), (-13, -3, 11)], stoff('boden', (.45, .45, .45), .8))]

# Vasen und Blattgrün, stehen weit hinten und sind immer unscharf
KERAMIK = stoff('keramik', (.84, .84, .83), .28); GRUEN = stoff('blatt', (.17, .285, .125), .45); GRUEN2 = stoff('blatt2', (.27, .385, .19), .5)
def richtung(g, r): return math.sin(math.radians(g)) * r, -math.cos(math.radians(g)) * r
def vase(g, r, hoch, breit):
    x, zz = richtung(g, r); prof = [(0, .55), (.08, .72), (.35, 1), (.62, .93), (.82, .52), (.90, .40), (1, .47)]; bm = bmesh.new(); n = 48; ringe = []
    ys = np.linspace(0, 1, 40); rs = np.interp(ys, [p[0] for p in prof], [p[1] for p in prof]); rs = np.convolve(np.pad(rs, 3, 'edge'), np.ones(7) / 7, 'valid')
    for y, q in zip(ys, rs): ringe.append([bm.verts.new(P(x + math.cos(i / n * 6.2832) * q * breit, TIEF + y * hoch, zz + math.sin(i / n * 6.2832) * q * breit)) for i in range(n)])
    for a, b in zip(ringe, ringe[1:]):
        for i in range(n): bm.faces.new((a[i], a[(i + 1) % n], b[(i + 1) % n], b[i]))
    m = bpy.data.meshes.new('vase'); bm.to_mesh(m); m.materials.append(KERAMIK); m.shade_smooth(); o = bpy.data.objects.new('vase', m); C.objects.link(o); return x, TIEF + hoch, zz
def zweige(x, y, zz, zahl, lang, blatt, seed, st, neig=.55):
    q = np.random.default_rng(seed); bm = bmesh.new()
    for s in range(zahl):
        a = q.random() * 6.283; n = q.uniform(.15, neig); r = Vector((math.cos(a) * n, math.sin(a) * n, 1)).normalized(); o = P(x, y - .1, zz); L_ = lang * q.uniform(.6, 1)
        for k in range(9):
            t = .22 + .78 * k / 8; pt = o + r * L_ * t + Vector((r.x, r.y, -.35)) * L_ * .35 * t * t; w = a + k * 2.4 + q.uniform(-.4, .4); d = (Vector((math.cos(w), math.sin(w), q.uniform(.1, .7)))).normalized(); se = d.cross(Vector((0, 0, 1))).normalized(); bl = blatt * q.uniform(.7, 1.1) * (1 - .35 * t); breit = bl * .22
            sp = [pt + d * bl * u + se * breit * v * math.sin(math.pi * min(u * 1.02, 1)) ** .7 + Vector((0, 0, -bl * .35 * u * u + abs(v) * breit * .4)) for u in np.linspace(0, 1, 7) for v in (-1, 0, 1)]
            vs = [bm.verts.new(p) for p in sp]
            for i in range(6):
                for j in range(2): bm.faces.new((vs[i * 3 + j], vs[i * 3 + j + 1], vs[i * 3 + j + 4], vs[i * 3 + j + 3]))
    m = bpy.data.meshes.new('gruen'); bm.to_mesh(m); m.materials.append(st); m.shade_smooth(); C.objects.link(bpy.data.objects.new('gruen', m))
v1 = vase(-10.5, 6.0, 1.75, .66); zweige(*v1, 13, 2.3, .95, 3, GRUEN)
v2 = vase(-20.5, 6.5, 1.15, .46); zweige(*v2, 12, 1.35, .55, 5, GRUEN2)
v4 = vase(37, 6.4, 1.5, .58); zweige(*v4, 13, 1.7, .85, 8, GRUEN2)
v3 = vase(8, 6.6, .95, .42); zweige(*v3, 9, 1.2, .7, 11, GRUEN)

# Licht: hohes Sprossenfenster links vorn, weiche Decke, heller Raum
def flaeche(p, nach, w, h, e, farbe=(1, 1, 1)):
    l = bpy.data.lights.new('l', 'AREA'); l.shape = 'RECTANGLE'; l.size = w; l.size_y = h; l.energy = e; l.color = farbe
    o = bpy.data.objects.new('l', l); o.location = P(*p); o.rotation_euler = (P(*nach) - P(*p)).to_track_quat('-Z', 'Y').to_euler(); C.objects.link(o); return o
def fenster(g, r, y, w, h, e, farbe):
    a = math.radians(g); m = Vector((math.sin(a) * r, y, math.cos(a) * r)); q = (math.cos(a), -math.sin(a))
    for i in (-1, 1):
        for j in (-1, 0, 1): flaeche((m.x + q[0] * i * w * .27, y + j * h * .335, m.z + q[1] * i * w * .27), (0, .9, 0), w * .47, h * .29, e / 6, farbe)
fenster(-64, 6.2, 3.1, 3.2, 4.8, 900, (1, .985, .96))
flaeche((1.5, 7.6, 1), (0, 0, 0), 7, 7, 300, (.97, .985, 1))
flaeche((7.5, 3.4, 3.5), (0, .8, 0), 3, 4.5, 85, (.95, .975, 1))
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.93, .96, 1, 1); w.node_tree.nodes['Background'].inputs[1].default_value = .25

# CPU statt Metal: Metal-Kernel hingen bei parallelen Blender-Läufen, die Szene ist klein genug
sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.cycles.max_bounces = 6; sc.cycles.diffuse_bounces = 4; sc.view_settings.view_transform = 'Standard'; sc.cycles.sample_clamp_indirect = 6
cam = bpy.data.cameras.new('c'); co = bpy.data.objects.new('c', cam); C.objects.link(co); sc.camera = co

def pixel(img): a = np.empty(img.size[0] * img.size[1] * 4, 'f4'); img.pixels.foreach_get(a); return a.reshape(img.size[1], img.size[0], 4)[::-1, :, :3]
def rendern(datei, proben, bx, by):
    sc.cycles.samples = proben; sc.cycles.use_denoising = True; sc.render.resolution_x = bx; sc.render.resolution_y = by; sc.render.image_settings.file_format = 'OPEN_EXR'; sc.render.image_settings.color_depth = '32'; sc.render.filepath = f'{A}/{datei}.exr'
    bpy.ops.render.render(write_still=True); i = bpy.data.images.load(f'{A}/{datei}.exr', check_existing=False); i.colorspace_settings.name = 'Linear Rec.709'; np.save(f'{A}/{datei}.npy', pixel(i))
def backen(o, bx, by, proben, name, art='COMBINED'):
    img = bpy.data.images.new(name, bx, by, float_buffer=True); img.colorspace_settings.name = 'Linear Rec.709'
    for s in o.material_slots: n = s.material.node_tree.nodes.new('ShaderNodeTexImage'); n.image = img; s.material.node_tree.nodes.active = n
    [x.select_set(False) for x in bpy.data.objects]; o.select_set(True); bpy.context.view_layer.objects.active = o; sc.cycles.samples = proben; sc.cycles.use_denoising = False
    if art == 'COMBINED': bpy.ops.object.bake(type='COMBINED', pass_filter={'DIRECT', 'INDIRECT', 'DIFFUSE', 'EMIT'}, margin=12)
    elif art == 'NORMAL': bpy.ops.object.bake(type='NORMAL', normal_space='OBJECT', margin=12)
    else: bpy.ops.object.bake(type='DIFFUSE', pass_filter=art, margin=12)
    np.save(f'{A}/{name}.npy', pixel(img).copy())

for w in WAS:
    t0 = time.time()
    if w == 'probe':
        cam.lens = 24 / (2 * math.tan(math.radians(12))); cam.sensor_fit = 'VERTICAL'; cam.sensor_height = 24; cam.dof.use_dof = True; cam.dof.aperture_fstop = .22
        for i, (az, el, ab, ziel) in enumerate([(32, 6, 5.1, (-.0, .80, 0)), (-4, 6, 5.0, (0, .8, 0)), (-24, 6, 5.0, (-.2, .8, 0))]):
            a, e = math.radians(az), math.radians(el); k = P(*ziel) + P(math.sin(a) * math.cos(e), math.sin(e), math.cos(a) * math.cos(e)) * ab; co.location = k; co.rotation_euler = (P(*ziel) - k).to_track_quat('-Z', 'Y').to_euler(); cam.dof.focus_distance = ab - .3
            cam.shift_x = [-.2, .3, .3][i]; rendern(f'probe{i}', 64, 960, 600)
        cam.shift_x = 0; cam.dof.use_dof = False
    if w == 'zahn':
        o = z; m = o.data; at = m.color_attributes.new('licht', 'FLOAT_COLOR', 'POINT'); m.color_attributes.active_color = at
        [x.select_set(False) for x in bpy.data.objects]; o.select_set(True); bpy.context.view_layer.objects.active = o; sc.cycles.samples = 48; sc.cycles.use_denoising = False
        bpy.ops.object.bake(type='COMBINED', pass_filter={'DIRECT', 'INDIRECT', 'DIFFUSE', 'EMIT'}, target='VERTEX_COLORS'); a = np.empty(len(m.vertices) * 4, 'f4'); at.data.foreach_get('color', a); np.save(f'{A}/zahn_licht.npy', a.reshape(-1, 4)[:, :3])
    if w == 'platte': # Steinfarbe und Relief fein, Licht grob: getrennt gebacken, in pakete.py verrechnet
        backen(pl, 2048, 2560, 2, 'platte_farbe', {'COLOR'}); backen(pl, 2048, 2560, 1, 'platte_relief', 'NORMAL')
        bu = next(n for n in pl.data.materials[0].node_tree.nodes if n.type == 'BUMP'); bu.inputs['Strength'].default_value = 0
        backen(pl, 512, 640, 1, 'platte_glatt', 'NORMAL')
        backen(pl, 384, 480, 48, 'platte_ganz', {'DIRECT', 'INDIRECT'}); z.hide_render = True; zs.hide_render = False; backen(pl, 384, 480, 48, 'platte_schnitt', {'DIRECT', 'INDIRECT'}); z.hide_render = False; zs.hide_render = True
    if w == 'tisch': backen(tisch, 192, 192, 48, 'tisch')
    if w in ('panorama', 'umgebung'):
        cam.type = 'PANO'
        for ziel in (cam,):
            for k, v in (('panorama_type', 'EQUIRECTANGULAR'), ('latitude_min', math.radians(-40 if w == 'panorama' else -90)), ('latitude_max', math.radians(50 if w == 'panorama' else 90)), ('longitude_min', math.radians(-90 if w == 'panorama' else -180)), ('longitude_max', math.radians(90 if w == 'panorama' else 180))):
                if hasattr(ziel, k):
                    try: setattr(ziel, k, v)
                    except Exception as ex: print('PANO', ex)
        co.location = P(0, .8, 0); co.rotation_euler = (math.radians(90), 0, 0)
        for o in (z, imp): o.hide_render = True
        pl.hide_render = w == 'panorama'
        if w == 'panorama': rendern('panorama', 28, 1280, 640)
        else: rendern('umgebung', 90, 512, 256)
        for o in (z, imp, pl): o.hide_render = False
        cam.type = 'PERSP'
    print('FERTIG', w, round(time.time() - t0), 's', flush=True)

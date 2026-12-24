"""Bühne in Blender (Cycles) aufbauen und Licht backen. Aufruf: Blender -b -P backen.py -- <arbeitsordner> <was>
was: probe | zahn | platte | platte_licht | block | teile | waende | umgebung (mehrere mit Komma). Koordinaten Browser (x,y,z) -> Blender (x,-z,y)."""
import bpy, bmesh, sys, math, time, numpy as np
from mathutils import Vector, Matrix
A, WAS = sys.argv[sys.argv.index('--') + 1:][:2]; WAS = WAS.split(',')
bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; C = bpy.context.collection
B = lambda v: np.stack([v[:, 0], -v[:, 2], v[:, 1]], 1)
P = lambda x, y, z: Vector((x, -z, y))

def objekt(name, datei, stoff, glatt=True):
    d = np.load(f'{A}/{datei}.npz'); v, t = d['v'], d['t']; v = B((v + [0, .34, 0]) * .92 if name in ('zahn', 'schnitt') else v); m = bpy.data.meshes.new(name)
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
# Raum: Arbeitsplatte bis zur Rückwand, links die Fensterwand, rechts und vorn helle Wände
XL, XR, ZH, ZV, YO = -6, 9.5, -6.5, 6.5, 6
WAND = stoff('wand', (.74, .74, .735), .8, spec=0); LACK = stoff('lack', (.82, .82, .815), .4, spec=0); RECHT = {}
tisch = ebene('tisch', [(XL, TIEF, ZV), (XR, TIEF, ZV), (XR, TIEF, ZH), (XL, TIEF, ZH)], stoff('tisch', (.76, .752, .735), .5, spec=0))
def kasten(name, a, b, st):
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1); p, q = P(*a), P(*b)
    for v in bm.verts: v.co = Vector([(p[i] + q[i]) / 2 + v.co[i] * abs(q[i] - p[i]) for i in range(3)])
    m = bpy.data.meshes.new(name); bm.to_mesh(m); m.materials.append(st); o = bpy.data.objects.new(name, m); C.objects.link(o); return o
hinten = [ebene('hinten', [(XL, -3, ZH), (XR, -3, ZH), (XR, YO, ZH), (XL, YO, ZH)], WAND), kasten('leiste', (XL, TIEF, ZH), (XR, .02, ZH + .07), LACK)]
rechts = [ebene('rechts', [(XR, -3, ZH), (XR, -3, ZV), (XR, YO, ZV), (XR, YO, ZH)], WAND)]
rest = [ebene('vorn', [(XL, -3, ZV), (XR, -3, ZV), (XR, YO, ZV), (XL, YO, ZV)], WAND), ebene('decke', [(XL, YO, ZH), (XR, YO, ZH), (XR, YO, ZV), (XL, YO, ZV)], KALK)]
# Fensterwand mit Leibung und Sprossen; Öffnung z -0,9..3,0, y 0,55..5,2
FA, FB, FU, FO, DICK = -.9, 3.0, .55, 5.2, .32
links = [kasten('l1', (XL - DICK, -3, ZH), (XL, YO, FA), WAND), kasten('l2', (XL - DICK, -3, FB), (XL, YO, ZV), WAND), kasten('l3', (XL - DICK, -3, FA), (XL, FU, FB), WAND), kasten('l4', (XL - DICK, FO, FA), (XL, YO, FB), WAND), kasten('bank', (XL - DICK, FU - .07, FA - .1), (XL + .16, FU, FB + .1), LACK)]
for k in range(3): m_ = FA + (FB - FA) * k / 2; links.append(kasten('s', (XL - .20, FU, m_ - (.075 if k == 1 else .11)), (XL - .10, FO, m_ + (.075 if k == 1 else .11)), LACK))
for k in range(4): m_ = FU + (FO - FU) * k / 3; b_ = .10 if k in (0, 3) else .04; links.append(kasten('q', (XL - .19, m_ - b_, FA), (XL - .11, m_ + b_, FB), LACK))
HIMMEL = bpy.data.materials.new('himmel'); HIMMEL.use_nodes = True; e_ = HIMMEL.node_tree.nodes.new('ShaderNodeEmission'); e_.inputs[0].default_value = (.95, .98, 1, 1); e_.inputs[1].default_value = 4.5; HIMMEL.node_tree.links.new(e_.outputs[0], HIMMEL.node_tree.nodes['Material Output'].inputs[0])
himmel = ebene('himmel', [(XL - 1.2, -2, -6), (XL - 1.2, -2, 8), (XL - 1.2, 8, 8), (XL - 1.2, 8, -6)], HIMMEL); himmel.visible_shadow = False

# Vasen, Pflanzen, Travertinblock, Instrumente (Formen: requisiten.py, stein.py)
TEILE = {n: objekt(n, f'r_{n}', st) for n, st in (('keramik', stoff('keramik', (.83, .825, .81), .3, spec=0)), ('gummi', stoff('gummi', (.125, .215, .100), .45, spec=0)), ('olive', stoff('olive', (.235, .315, .185), .5, spec=0)), ('stahl', stoff('stahl', (.60, .60, .59), .25, 1)), ('block', travertin()))}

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
so = bpy.data.lights.new('sonne', 'SUN'); so.energy = 6.5; so.angle = math.radians(1.7); so.color = (1, .955, .88); s_ = bpy.data.objects.new('sonne', so); s_.rotation_euler = (P(.78, -.225, -.585)).to_track_quat('-Z', 'Y').to_euler(); C.objects.link(s_)  # fällt durchs Fenster auf die Rückwand, am Zahn vorbei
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
    if w == 'probe': # Blick wie im Browser bei 1920x1080
        cam.sensor_fit = 'VERTICAL'; cam.sensor_height = 24; cam.lens = 12 / math.tan(math.radians(11))
        for name, az, el, ab, ziel, sx in (('a', 46, 7, 6.7, (0, .8, 0), .67), ('b', -4, 7, 5.4, (0, .79, 0), .285), ('c', -25, 7, 6.3, (-.4, .78, 0), .285)):
            a, e = math.radians(az), math.radians(el); k = P(*ziel) + P(math.sin(a) * math.cos(e), math.sin(e), math.cos(a) * math.cos(e)) * ab; co.location = k; co.rotation_euler = (P(*ziel) - k).to_track_quat('-Z', 'Y').to_euler(); cam.shift_x = (.5 - sx) * 1920 / 1080; rendern(f'probe_{name}', 24, 960, 540)
        cam.shift_x = 0
    if w == 'zahn':
        o = z; m = o.data; at = m.color_attributes.new('licht', 'FLOAT_COLOR', 'POINT'); m.color_attributes.active_color = at
        [x.select_set(False) for x in bpy.data.objects]; o.select_set(True); bpy.context.view_layer.objects.active = o; sc.cycles.samples = 48; sc.cycles.use_denoising = False
        bpy.ops.object.bake(type='COMBINED', pass_filter={'DIRECT', 'INDIRECT', 'DIFFUSE', 'EMIT'}, target='VERTEX_COLORS'); a = np.empty(len(m.vertices) * 4, 'f4'); at.data.foreach_get('color', a); np.save(f'{A}/zahn_licht.npy', a.reshape(-1, 4)[:, :3])
    if w == 'platte': # Steinfarbe und Relief fein, Licht grob: getrennt gebacken, in pakete.py verrechnet
        backen(pl, 2048, 2560, 2, 'platte_farbe', {'COLOR'}); backen(pl, 2048, 2560, 1, 'platte_relief', 'NORMAL')
        bu = next(n for n in pl.data.materials[0].node_tree.nodes if n.type == 'BUMP'); bu.inputs['Strength'].default_value = 0
        backen(pl, 512, 640, 1, 'platte_glatt', 'NORMAL')
        backen(pl, 384, 480, 48, 'platte_ganz', {'DIRECT', 'INDIRECT'}); z.hide_render = True; zs.hide_render = False; backen(pl, 384, 480, 48, 'platte_schnitt', {'DIRECT', 'INDIRECT'}); z.hide_render = False; zs.hide_render = True
    if w == 'platte_licht': # nur das Licht neu, Farbe und Relief bleiben
        next(n for n in pl.data.materials[0].node_tree.nodes if n.type == 'BUMP').inputs['Strength'].default_value = 0
        backen(pl, 384, 480, 28, 'platte_ganz', {'DIRECT', 'INDIRECT'}); z.hide_render = True; zs.hide_render = False; backen(pl, 384, 480, 28, 'platte_schnitt', {'DIRECT', 'INDIRECT'}); z.hide_render = False; zs.hide_render = True
    if w == 'block':
        o = TEILE['block']; backen(o, 1168, 948, 2, 'block_farbe', {'COLOR'}); backen(o, 1168, 948, 1, 'block_relief', 'NORMAL')
        next(n for n in o.data.materials[0].node_tree.nodes if n.type == 'BUMP').inputs['Strength'].default_value = 0; backen(o, 584, 474, 1, 'block_glatt', 'NORMAL'); backen(o, 292, 237, 28, 'block_licht', {'DIRECT', 'INDIRECT'})
    if w.startswith('teile'): # teile oder teile:stahl
        for name in w[6:].split('+') if ':' in w else ('keramik', 'gummi', 'olive', 'stahl'):
            o = TEILE[name]; m = o.data; at = m.color_attributes.new('licht', 'FLOAT_COLOR', 'POINT'); m.color_attributes.active_color = at
            [x.select_set(False) for x in bpy.data.objects]; o.select_set(True); bpy.context.view_layer.objects.active = o; sc.cycles.samples = 24; sc.cycles.use_denoising = False
            if name == 'stahl': bpy.ops.object.bake(type='AO', target='VERTEX_COLORS')
            else: bpy.ops.object.bake(type='COMBINED', pass_filter={'DIRECT', 'INDIRECT', 'DIFFUSE'}, target='VERTEX_COLORS')
            a = np.empty(len(m.vertices) * 4, 'f4'); at.data.foreach_get('color', a); np.save(f'{A}/r_{name}_licht.npy', a.reshape(-1, 4)[:, :3]); print(name, flush=True)
    if w == 'waende': # Flächen gerade von vorn aufnehmen (entrauscht); alles andere wirft nur Schatten
        cam.type = 'ORTHO'; alle = [o for o in bpy.data.objects if o.type == 'MESH']
        for name, zeigen, ort, nach, oben, bw, bh, px in (('tisch', [tisch], (1.75, 5, -1), (1.75, -1, -1), (0, 0, -1), 15.5, 11, 1400), ('wand', hinten, (1.75, 2.85, -1), (1.75, 2.85, -9), (0, 1, 0), 15.5, 6.3, 1400), ('links', links + [himmel], (3, 2.85, 0), (-9, 2.85, 0), (0, 1, 0), 13, 6.3, 800), ('rechts', rechts, (3, 2.85, 0), (20, 2.85, 0), (0, 1, 0), 13, 6.3, 390)):
            for o in alle: o.visible_camera = o in zeigen
            f = (P(*nach) - P(*ort)).normalized(); r = f.cross(P(*oben)).normalized(); from_ = Matrix((r, r.cross(f), -f)).transposed(); co.matrix_world = Matrix.Translation(P(*ort)) @ from_.to_4x4(); cam.sensor_fit = 'HORIZONTAL'; cam.ortho_scale = bw; rendern(name, 20, px, round(px * bh / bw))
        for o in alle: o.visible_camera = True
        cam.type = 'PERSP'
    if w == 'umgebung': # Rundumbild für Spiegelungen, ohne Zahn und Metall
        cam.type = 'PANO'; cam.sensor_fit = 'AUTO'
        for k, v in (('panorama_type', 'EQUIRECTANGULAR'), ('latitude_min', math.radians(-90)), ('latitude_max', math.radians(90)), ('longitude_min', math.radians(-180)), ('longitude_max', math.radians(180))):
            if hasattr(cam, k): setattr(cam, k, v)
        co.location = P(0, .8, 0); co.rotation_euler = (math.radians(90), 0, 0)
        for o in (z, imp, TEILE['stahl']): o.hide_render = True
        rendern('umgebung', 40, 1024, 512)
        for o in (z, imp, TEILE['stahl']): o.hide_render = False
        cam.type = 'PERSP'
    print('FERTIG', w, round(time.time() - t0), 's', flush=True)

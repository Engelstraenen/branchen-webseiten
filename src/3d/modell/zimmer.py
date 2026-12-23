"""Blender: vier kleine, warm beleuchtete Räume hinter den Glasfronten + Sitzgruppe (Netz mit Eigenverschattung). blender -b -P zimmer.py -- <ziel> [proben]"""
import bpy, bmesh, sys, pathlib, numpy as np, math, random
arg = sys.argv[sys.argv.index('--') + 1:]; ziel = pathlib.Path(arg[0]); PROBEN = int(arg[1]) if len(arg) > 1 else 200; ziel.mkdir(exist_ok=True, parents=True); R = random.Random(11)
from mathutils import Matrix
def neu():
    bpy.ops.wm.read_factory_settings(use_empty=True); s = bpy.context.scene; s.render.engine = 'CYCLES'; s.cycles.samples = PROBEN; s.cycles.use_denoising = True
    cp = bpy.context.preferences.addons['cycles'].preferences; cp.compute_device_type = 'METAL' if 'gpu' in arg else 'NONE'; cp.get_devices(); [setattr(d, 'use', d.type == 'METAL') for d in cp.devices]; s.cycles.device = 'GPU' if 'gpu' in arg else 'CPU'
    s.view_settings.view_transform = 'AgX'; w = bpy.data.worlds.new('w'); s.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.9, .75, .55, 1); w.node_tree.nodes['Background'].inputs[1].default_value = .12; return s
def stoff(f, rau=.6, met=0, licht=0):
    m = bpy.data.materials.new('m'); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = (*f, 1); b.inputs['Roughness'].default_value = rau; b.inputs['Metallic'].default_value = met
    if licht: b.inputs['Emission Color'].default_value = (*f, 1); b.inputs['Emission Strength'].default_value = licht
    return m
def klotz(x, y, z, w, t, h, m, r=.01, dreh=0, seg=2):
    """Quader mit runden Kanten, ohne Operatoren (die werden mit jedem Buch langsamer)"""
    b = bmesh.new(); bmesh.ops.create_cube(b, size=1, matrix=Matrix.Diagonal((w, t, h, 1))); r = min(r, w / 2.2, t / 2.2, h / 2.2)
    if r > 0: bmesh.ops.bevel(b, geom=b.edges[:], offset=r, segments=seg, affect='EDGES', profile=.5)
    me = bpy.data.meshes.new('k'); b.to_mesh(me); b.free(); me.materials.append(m); me.shade_smooth(); me.set_sharp_from_angle(angle=.7)
    o = bpy.data.objects.new('k', me); o.location = (x, y, z + h / 2); o.rotation_euler = (0, 0, dreh); bpy.context.scene.collection.objects.link(o); return o
def dreh(x, y, prof, m, n=24, falten=0):
    v, f = [], []
    for r, z in prof:
        for i in range(n): a = 2 * math.pi * i / n; rr = r * (1 + falten * math.sin(a * 9) * (1 if z < prof[0][1] * .95 and falten else 0)); v.append((x + rr * math.cos(a), y + rr * math.sin(a), z))
    for j in range(len(prof) - 1): f += [(j * n + i, j * n + (i + 1) % n, (j + 1) * n + (i + 1) % n, (j + 1) * n + i) for i in range(n)]
    if prof[0][1] > prof[-1][1]: f = [q[::-1] for q in f]          # Profil läuft abwärts: Flächen nach außen drehen
    me = bpy.data.meshes.new('d'); me.from_pydata(v, [], f); me.materials.append(m); o = bpy.data.objects.new('d', me); bpy.context.scene.collection.objects.link(o)
    me.shade_smooth(); return o
def punkt(x, y, z, watt, r=.12, f=(1, .72, .42)):
    l = bpy.data.lights.new('l', 'POINT'); l.energy = watt; l.color = f; l.shadow_soft_size = r; o = bpy.data.objects.new('l', l); o.location = (x, y, z); bpy.context.scene.collection.objects.link(o)
def lampe(x, y, z=0, hoch=1.5):
    ms = stoff((.55, .38, .16), .3, 1); dreh(x, y, [(.14, z), (.14, z + .02), (.015, z + .04), (.015, z + hoch)], ms); dreh(x, y, [(.21, z + hoch - .05), (.14, z + hoch + .22)], stoff((1, .74, .42), 1, 0, 5)); punkt(x, y, z + hoch + .05, 26)
def sessel(x, y, a, m, h=True):
    bpy.ops.object.empty_add(location=(x, y, 0), rotation=(0, 0, a)); e = bpy.context.object; T = []
    T += [klotz(0, 0, .2, .62, .6, .22, m, .06, seg=3), klotz(0, .28, .2, .70, .14, .62, m, .06, seg=3)] + [klotz(s * .33, -.02, .2, .12, .62, .40, m, .05, seg=3) for s in (1, -1)] + [klotz(sx * .27, sy * .25, 0, .035, .035, .22, stoff((.12, .07, .04), .4), .005) for sx in (1, -1) for sy in (1, -1)]
    for o in T: o.parent = e
    return T
def raum(boden=(.30, .19, .11), wand=(.62, .50, .36)):
    klotz(0, 1.5, -.1, 7, 4, .1, stoff(boden, .35), 0); klotz(0, 3.1, 0, 7, .1, 3.2, stoff(wand, .8), 0); klotz(0, 1.5, 3.0, 7, 4, .1, stoff((.75, .66, .52), .9), 0)
    for x in (-1.6, 0, 1.6): dreh(x, 1.4, [(.0, 2.985), (.07, 2.985)], stoff((1, .82, .58), 1, 0, 22)); punkt(x, 1.4, 2.9, 22, .07)
def regal(x, b=1.5, tief=2.85, buch=True):
    h = stoff((.20, .11, .055), .45); klotz(x - b / 2, tief, 0, .06, .36, 2.9, h); klotz(x + b / 2, tief, 0, .06, .36, 2.9, h); klotz(x, tief + .16, 0, b, .02, 2.9, h)
    for z in np.arange(.12, 2.9, .4):
        klotz(x, tief, z, b, .34, .035, h); u = x - b / 2 + .05
        while u < x + b / 2 - .08:
            w = R.uniform(.025, .06); hh = R.uniform(.22, .32); f = R.choice([(.33, .07, .05), (.10, .14, .11), (.42, .30, .15), (.08, .09, .15), (.50, .42, .30), (.22, .11, .06), (.30, .22, .12)])
            if buch and R.random() < .93: klotz(u + w / 2, tief - .04, z + .035, w * .93, .22, hh, stoff(f, .6), .004)
            elif not buch and R.random() < .8: w = .085; dreh(u + .04, tief - .05, [(.036, z + .04), (.036, z + .2), (.012, z + .25), (.012, z + .3)], stoff(R.choice([(.35, .16, .04), (.10, .2, .08), (.55, .38, .12), (.5, .5, .45)]), .08), 10)
            u += w
    for z in np.arange(.5, 2.9, .4): punkt(x, tief - .24, z - .04, 1.6, .02)
def vorhang(x0, x1, y, f):
    n = 90; v = []; 
    for z in (0, 2.98): v += [(x0 + (x1 - x0) * i / n, y + .045 * math.sin(i * .9) + .02 * math.sin(i * .37), z) for i in range(n + 1)]
    me = bpy.data.meshes.new('v'); me.from_pydata(v, [], [(i, i + 1, n + 2 + i, n + 1 + i) for i in range(n)]); me.materials.append(stoff(f, .9)); o = bpy.data.objects.new('v', me); bpy.context.scene.collection.objects.link(o)
def rendern(i, s):
    c = bpy.data.cameras.new('c'); o = bpy.data.objects.new('c', c); s.collection.objects.link(o); o.location = (0, -6.5, 1.45); o.rotation_euler = (math.pi / 2, 0, 0); c.sensor_width = 36; c.lens = 36 * 6.5 / 3.3; s.camera = o
    s.render.resolution_x, s.render.resolution_y = 384, 384; s.render.resolution_percentage = 100; s.view_settings.exposure = -.35; s.render.filepath = str(ziel / f'zimmer{i}.png'); bpy.ops.render.render(write_still=True)
if 'nurtisch' not in arg:
    s = neu(); raum(); [regal(x) for x in (-1.55, 0, 1.55)]; sessel(-.75, 1.6, .5, stoff((.40, .27, .16), .7)); sessel(.7, 1.9, -.4, stoff((.22, .25, .20), .8)); lampe(0, 2.1); rendern(0, s)
    s = neu(); raum((.42, .33, .24), (.5, .36, .22)); regal(-.9, 1.6, buch=False); regal(.9, 1.6, buch=False); klotz(0, 2.2, 0, 4, .5, 1.05, stoff((.24, .10, .05), .3), .02); klotz(0, 2.15, 1.05, 4, .62, .05, stoff((.8, .74, .62), .2), .01)
    for x in (-1.1, -.35, .4, 1.15): dreh(x, 1.55, [(.18, 0), (.02, .03), (.02, .68), (.19, .70), (.19, .78), (0, .80)], stoff((.28, .13, .07), .5))
    for x in (-.9, 0, .9): dreh(x, 2.0, [(.13, 1.95), (.05, 2.15), (.008, 2.2), (.008, 3)], stoff((1, .72, .38), 1, 0, 6)); punkt(x, 2.0, 1.9, 14, .06)
    rendern(1, s)
    s = neu(); raum((.45, .36, .27), (.66, .56, .43)); vorhang(-2, -.75, 2.75, (.66, .54, .40)); vorhang(.85, 2, 2.75, (.66, .54, .40)); klotz(.05, 3.04, 1.15, 1.1, .05, 1.25, stoff((.5, .33, .13), .3, 1)); klotz(.05, 3.01, 1.23, .94, .03, 1.09, stoff((.16, .24, .26), .7)); klotz(.05, 3.0, 1.23, .94, .02, .42, stoff((.45, .35, .2), .8), 0)
    klotz(.05, 2.4, .16, 1.9, .8, .28, stoff((.52, .45, .36), .9), .08, seg=3); klotz(.05, 2.72, .2, 1.9, .2, .7, stoff((.52, .45, .36), .9), .08, seg=3); klotz(-.5, 2.45, .44, .42, .18, .36, stoff((.35, .12, .08), .9), .08); klotz(.62, 2.45, .44, .42, .18, .36, stoff((.12, .18, .28), .9), .08); lampe(-1.2, 2.3); lampe(1.3, 2.3); dreh(.05, 1.5, [(.4, .0), (.4, .36), (.42, .38), (0, .39)], stoff((.30, .18, .09), .3)); rendern(2, s)
    s = neu(); raum((.40, .30, .21), (.58, .46, .31)); t = stoff((.86, .83, .77), .9)
    for x, y in ((-.95, 1.2), (.9, 1.5), (-.1, 2.35)):
        dreh(x, y, [(0, .752), (.5, .75), (.53, .7), (.56, .12)], t, 72, .05); [sessel(x + math.cos(a) * .85, y + math.sin(a) * .85, a - math.pi / 2, stoff((.25, .22, .18), .8)) for a in (.3, 2.6)]; dreh(x, y, [(.035, .75), (.03, .9), (.045, 1.0)], stoff((1, .7, .35), 1, 0, 9), 12); punkt(x, y, 1.08, 6, .04)
        dreh(x, y, [(.24, 2.1), (.10, 2.36), (.01, 2.38), (.01, 3)], stoff((1, .74, .42), 1, 0, 4)); punkt(x, y, 2.02, 24)
    for x in (-1.6, -.55, .5, 1.55): klotz(x, 3.03, .1, .85, .05, 2.5, stoff((.30, .17, .085), .4), .02)
    rendern(3, s)
# Sitzgruppe: Tisch mit Tuch und vier Sesseln, Verschattung je Punkt
s = neu(); G = []; T = lambda o, m: G.append((o, m)); weiss = stoff((1, 1, 1))
T(dreh(0, 0, [(0, .752), (.3, .752), (.5, .75), (.53, .735), (.545, .68), (.55, .4), (.565, .12)], weiss, 44, .035), 1)
for a in range(4):
    w = a * math.pi / 2; x, y = math.cos(w), math.sin(w); T(dreh(x * .33, y * .33, [(0, .772), (.09, .77), (.125, .78), (.125, .755)], weiss, 14), 2); T(dreh(x * .36 - y * .2, y * .36 + x * .2, [(.03, .757), (.006, .765), (.006, .84), (.035, .87), (.032, .95)], weiss, 8), 3)
    for i, o in enumerate(sessel(x * .98, y * .98, w - math.pi / 2, weiss)): T(o, 4 if i > 3 else 0)
T(dreh(0, 0, [(.05, .755), (.06, .82), (.035, .88), (.045, .93)], weiss, 10), 3)
kugeln = [(.05 * math.cos(i * 2.4), .05 * math.sin(i * 2.4), 1.0 + .05 * (i % 3)) for i in range(6)]
for x, y, z in kugeln: bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1, radius=.055, location=(x, y, z)); T(bpy.context.object, 5)
bpy.ops.mesh.primitive_plane_add(size=8); platte = bpy.context.object; s.world.node_tree.nodes['Background'].inputs[0].default_value = (1, 1, 1, 1); s.world.node_tree.nodes['Background'].inputs[1].default_value = 1; s.cycles.samples = 128; s.cycles.max_bounces = 3
dg = bpy.context.evaluated_depsgraph_get(); P, N, C, Mt, F, k = [], [], [], [], [], 0
for o, m in G:
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o; bpy.ops.object.convert(target='MESH'); me = o.data; me.materials.clear(); me.materials.append(weiss)
    a = me.color_attributes.new('ao', 'FLOAT_COLOR', 'POINT'); me.color_attributes.active_color = a
for o, m in G:
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o; bpy.ops.object.bake(type='DIFFUSE', pass_filter={'DIRECT', 'INDIRECT'}, target='VERTEX_COLORS')
    me = o.data; mw = o.matrix_world; me.calc_loop_triangles(); q = mw.to_quaternion()
    # Kanten trennen, wo die Normalen springen
    cn = me.corner_normals; col = me.color_attributes['ao'].data; karte = {}
    for t in me.loop_triangles:
        tri = []
        for l in t.loops:
            vi = me.loops[l].vertex_index; n = (q @ cn[l].vector).normalized(); key = (vi, round(n.x, 1), round(n.y, 1), round(n.z, 1))
            if key not in karte: p = mw @ me.vertices[vi].co; karte[key] = k; k += 1; P.append((p.x, p.z, -p.y)); N.append((n.x, n.z, -n.y)); C.append(col[vi].color[0]); Mt.append(m)
            tri.append(karte[key])
        F.append(tri)
np.savez(ziel / 'gruppe.npz', p=np.array(P), n=np.array(N), ao=np.array(C), mat=np.array(Mt), f=np.array(F)); print('GRUPPE', len(P), len(F), np.percentile(C, [1, 50, 99]))

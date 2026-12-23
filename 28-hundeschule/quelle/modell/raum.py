"""Aufruf: blender -b --factory-startup -P quelle/modell/raum.py -- <zwischenordner>. Rundbild des Zimmers hinter dem Modell (Wand, Fenster, Pflanzen)."""
import bpy, sys, math
import numpy as np
from mathutils import Vector
AUS = sys.argv[sys.argv.index('--') + 1]; z = np.random.default_rng(4)
bpy.ops.wm.read_factory_settings(use_empty=True); sz = bpy.context.scene; sz.render.engine = 'CYCLES'
pr = bpy.context.preferences.addons['cycles'].preferences; pr.compute_device_type = 'METAL'; pr.get_devices()
for g in pr.devices: g.use = g.type == 'METAL'
pr.kernel_optimization_level = 'OFF'; sz.cycles.device = 'GPU'; sz.cycles.samples = 160; sz.cycles.use_denoising = True; sz.view_settings.view_transform = 'AgX'; sz.view_settings.exposure = .55


def stoff(rgb, leucht=0):
    m = bpy.data.materials.new('m'); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = (*rgb, 1); b.inputs['Roughness'].default_value = .8
    if leucht: b.inputs['Emission Color'].default_value = (*rgb, 1); b.inputs['Emission Strength'].default_value = leucht; b.inputs['Base Color'].default_value = (0, 0, 0, 1)
    return m


def quader(a, b, m):   # Ecken in Three.js-Koordinaten
    a, b = np.minimum(a, b), np.maximum(a, b); c = (a + b) / 2; s = b - a
    bpy.ops.mesh.primitive_cube_add(size=1, location=(c[0], -c[2], c[1])); o = bpy.context.object; o.scale = (s[0], s[2], s[1]); o.data.materials.append(m); return o


wand, weiss, boden = stoff((.80, .80, .775)), stoff((.86, .86, .84)), stoff((.55, .42, .29))
X0, X1, Z0, Z1, Y0, Y1 = -75, 62, -52, 80, -32, 66
quader((X0, Y0 - 1, Z0), (X1, Y0, Z1), boden); quader((X0, Y1, Z0), (X1, Y1 + 1, Z1), weiss); quader((X0, Y0, Z0 - 1), (X1, Y1, Z0), wand); quader((X0 - 1, Y0, Z0), (X0, Y1, Z1), wand); quader((X0, Y0, Z1), (X1, Y1, Z1 + 1), wand)
F = (-46, 0, 5, 52)      # Fenster: z von/bis, y von/bis in der rechten Wand
quader((X1, Y0, Z0), (X1 + 5, Y1, F[0]), wand); quader((X1, Y0, F[1]), (X1 + 5, Y1, Z1), wand); quader((X1, Y0, F[0]), (X1 + 5, F[2], F[1]), wand); quader((X1, F[3], F[0]), (X1 + 5, Y1, F[1]), wand)
for (a, b) in (((X1 + 2, F[2], F[0]), (X1 + 4, F[3], F[0] + 2.4)), ((X1 + 2, F[2], F[1] - 2.4), (X1 + 4, F[3], F[1])), ((X1 + 2.1, F[2], F[0]), (X1 + 4, F[2] + 2.4, F[1])), ((X1 + 2, F[3] - 2.4, F[0]), (X1 + 4, F[3], F[1])), ((X1 + 1.5, F[2], -25), (X1 + 4, F[3], -21)), ((X1 + 2, 34, F[0]), (X1 + 4, 36, F[1]))): quader(a, b, weiss)
quader((X1 - 7, F[2] - 1.6, F[0] - 4), (X1 + 3, F[2], F[1] + 4), weiss)
for i in range(9): quader((X1 - 5, Y0 + 6, -44 + i * 4.8), (X1 - 1, F[2] - 6, -40.6 + i * 4.8), weiss)       # Heizkörper
# draußen: heller Himmel, Hausfassade gegenüber, Bäume
quader((X1 + 90, -60, -190), (X1 + 91, 150, 130), stoff((.93, .96, 1), 5.5)); quader((X1 + 70, -60, -120), (X1 + 71, 38, 10), stoff((.86, .72, .52), 3.2))
for i in range(5): quader((X1 + 69, 2, -112 + i * 24), (X1 + 70, 20, -103 + i * 24), stoff((.45, .45, .45), 2.0))
for i in range(26): bpy.ops.mesh.primitive_uv_sphere_add(radius=z.uniform(6, 12), location=(X1 + 58, z.uniform(-10, 75) , z.uniform(-20, 12))); bpy.context.object.data.materials.append(stoff((.42, .55, .24), z.uniform(1.6, 2.8)))
# Pflanzen auf der Fensterbank
gruen = stoff((.10, .22, .07))
def pflanze(px, pz, h, n, topf):
    bpy.ops.mesh.primitive_cone_add(radius1=topf * .78, radius2=topf, depth=topf * 1.9, location=(px, -pz, F[2] + topf * .95)); bpy.context.object.data.materials.append(stoff((.82, .80, .76)))
    for i in range(n):
        a = z.uniform(0, 2 * math.pi); l = h * z.uniform(.6, 1.1); aus = z.uniform(.35, 1.0) * l; P = []; b0 = z.uniform(.5, .9) * h * .075
        for k in range(8):
            t = k / 7; r = aus * t; y = F[2] + topf * 1.8 + l * (1.25 * t - .95 * t * t * (aus / l + .15)); c = np.array([px + math.cos(a) * r, -(pz + math.sin(a) * r), y]); q = np.array([-math.sin(a), -math.cos(a), 0]) * b0 * math.sin(math.pi * min(1, t * .9 + .1)); P += [tuple(c + q), tuple(c - q)]
        me = bpy.data.meshes.new('b'); me.from_pydata(P, [], [(2 * k, 2 * k + 1, 2 * k + 3, 2 * k + 2) for k in range(7)]); o = bpy.data.objects.new('b', me); bpy.context.collection.objects.link(o); me.materials.append(gruen)
pflanze(X1 - 3, -36, 17, 70, 4.6); pflanze(X1 - 2.5, -14, 9, 40, 2.9)
quader((-30, 6, Z0), (-6, 38, Z0 + .8), weiss); quader((-28.5, 7.5, Z0 + .7), (-7.5, 36.5, Z0 + 1), stoff((.70, .69, .64)))   # Bild an der Rückwand
quader((X0, Y0, 8), (X0 + 1, 40, 34), weiss)                                                                              # Tür links
w = bpy.data.worlds.new('w'); sz.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[1].default_value = 0
def licht(p, gr, e, f, ziel=(0, 0, 0)):
    d = bpy.data.lights.new('l', 'AREA'); d.size = gr; d.energy = e; d.color = f; o = bpy.data.objects.new('l', d); o.location = (p[0], -p[2], p[1]); o.rotation_euler = (Vector((ziel[0], -ziel[2], ziel[1])) - o.location).to_track_quat('-Z', 'Y').to_euler(); bpy.context.collection.objects.link(o)
licht((X1 - 1, 28, -23), 40, 90000, (1, .97, .92), (-40, 6, 10)); licht((-20, 60, 60), 60, 60000, (.95, .97, 1), (0, 10, -30))
c = bpy.data.cameras.new('k'); c.type = 'PANO'; c.panorama_type = 'EQUIRECTANGULAR'; o = bpy.data.objects.new('k', c); bpy.context.collection.objects.link(o); o.location = (0, 0, 5); o.rotation_euler = (math.pi / 2, 0, 0); sz.camera = o
sz.render.resolution_x, sz.render.resolution_y = 2048, 1024; sz.render.filepath = f'{AUS}/raum.png'; bpy.ops.render.render(write_still=True); print('FERTIG')

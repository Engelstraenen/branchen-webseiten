"""Titelbilder der Unterseiten rendern: gleicher Raum, Stein und Licht wie die Zahnfahrt (backen.py), eigene Motive (seiten_form.py).
Aufruf: Blender -b -P seiten.py -- <arbeitsordner> <motiv> <breit|hoch|flach> <Breite in Pixeln> <Proben>   Ergebnis: s/<motiv>-<breit|hoch>.npy, danach seiten_bild.py"""
import sys, os
ARG = sys.argv[sys.argv.index('--') + 1:]; MOTIV, ART, BREITE, PROBEN = ARG[1], ARG[2], int(ARG[3]), int(ARG[4])
sys.argv = sys.argv[:sys.argv.index('--') + 1] + [ARG[0], 'nur_aufbau']
exec(compile(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'backen.py')).read(), 'backen.py', 'exec'))
for o in (z, zs, imp): bpy.data.objects.remove(o)
for o in rest + rechts: o.visible_camera = False  # Kamera darf hinter der vorderen Wand stehen
for n, r in (('keramik', .42), ('gummi', .3), ('olive', .4), ('tisch', .35), ('lack', .3)): b = bpy.data.materials[n].node_tree.nodes['Principled BSDF']; b.inputs['Specular IOR Level'].default_value = .4; b.inputs['Roughness'].default_value = r
# Bohrung in der Platte schließen
bm = bmesh.new(); bmesh.ops.create_circle(bm, cap_ends=True, segments=64, radius=.262); me = bpy.data.meshes.new('deckel'); bm.to_mesh(me); me.materials.append(pl.data.materials[0]); d = bpy.data.objects.new('deckel', me); d.location = P(-.61, .0008, -.975); C.objects.link(d)

def material(name, rau, sss=0, radius=(1, .72, .5), skala=.06, metall=0, spec=.5, coat=0):
    """Farbe aus dem Netz, vierter Wert mischt zwischen matt (rau[0]) und glatt (rau[1])."""
    m = bpy.data.materials.new(name); m.use_nodes = True; t = m.node_tree; b = t.nodes['Principled BSDF']; a = t.nodes.new('ShaderNodeAttribute'); a.attribute_name = 'farbe'; t.links.new(a.outputs['Color'], b.inputs['Base Color'])
    r = t.nodes.new('ShaderNodeMapRange'); r.inputs['To Min'].default_value, r.inputs['To Max'].default_value = rau; t.links.new(a.outputs['Alpha'], r.inputs['Value']); t.links.new(r.outputs[0], b.inputs['Roughness'])
    b.inputs['Metallic'].default_value = metall; b.inputs['Subsurface Weight'].default_value = sss; b.inputs['Subsurface Radius'].default_value = radius; b.inputs['Subsurface Scale'].default_value = skala; b.inputs['Specular IOR Level'].default_value = spec; b.inputs['Coat Weight'].default_value = coat; b.inputs['Coat Roughness'].default_value = .08; return m
def relief(m, skala, staerke, weite=.004, streck=(1, 1, 1)):
    t = m.node_tree; k = t.nodes.new('ShaderNodeTexCoord'); mp = t.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = [s * skala for s in streck]; n = t.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 1; n.inputs['Detail'].default_value = 4
    b = t.nodes.new('ShaderNodeBump'); b.inputs['Strength'].default_value = staerke; b.inputs['Distance'].default_value = weite; t.links.new(k.outputs['Object'], mp.inputs[0]); t.links.new(mp.outputs[0], n.inputs[0]); t.links.new(n.outputs[0], b.inputs['Height']); t.links.new(b.outputs[0], t.nodes['Principled BSDF'].inputs['Normal']); return m
def klar(name, rand_=False, ior=1.38):
    """Klarer Kunststoff, der ohne Luftschicht auf dem Zahn liegt: Blickstrahlen werden gebrochen und treffen gleich den Zahn, Licht und Schatten gehen hindurch, darum bleibt der Zahn hell."""
    m = bpy.data.materials.new(name); m.use_nodes = True; t = m.node_tree; N = t.nodes.new; L = t.links.new; t.nodes.remove(t.nodes['Principled BSDF'])
    g = N('ShaderNodeBsdfGlass'); g.inputs['Roughness'].default_value = .02; g.inputs['IOR'].default_value = ior; g.inputs['Color'].default_value = (.985, .993, .996, 1); l = N('ShaderNodeLightPath'); d = N('ShaderNodeBsdfTransparent'); d.inputs[0].default_value = (.985, .992, .995, 1); x = N('ShaderNodeMath'); x.operation = 'MAXIMUM'; L(l.outputs['Is Shadow Ray'], x.inputs[0]); L(l.outputs['Is Diffuse Ray'], x.inputs[1])
    mm = N('ShaderNodeMixShader'); L(x.outputs[0], mm.inputs[0]); aussen_ = g
    if rand_:  # Folie (unter 1 mm): keine Brechung, sonst wirkt sie am Rand dick; dazu Glanzschicht, die am streifenden Rand zunimmt, und eine leicht milchige Schnittkante
        f = N('ShaderNodeLayerWeight'); f.inputs[0].default_value = .5; pw = N('ShaderNodeMath'); pw.operation = 'POWER'; L(f.outputs['Facing'], pw.inputs[0]); pw.inputs[1].default_value = 3; q = N('ShaderNodeMath'); q.operation = 'MULTIPLY_ADD'; L(pw.outputs[0], q.inputs[0]); q.inputs[1].default_value = .34; q.inputs[2].default_value = .06
        gl = N('ShaderNodeBsdfGlossy'); gl.inputs['Roughness'].default_value = .035; m1 = N('ShaderNodeMixShader'); L(q.outputs[0], m1.inputs[0]); L(d.outputs[0], m1.inputs[1]); L(gl.outputs[0], m1.inputs[2]); at = N('ShaderNodeAttribute'); at.attribute_name = 'farbe'; w_ = N('ShaderNodeMath'); w_.operation = 'MULTIPLY'; L(at.outputs['Fac'], w_.inputs[0]); w_.inputs[1].default_value = .55
        di = N('ShaderNodeBsdfDiffuse'); di.inputs[0].default_value = (.50, .62, .66, 1); aussen_ = N('ShaderNodeMixShader'); L(w_.outputs[0], aussen_.inputs[0]); L(m1.outputs[0], aussen_.inputs[1]); L(di.outputs[0], aussen_.inputs[2])
    L(aussen_.outputs[0], mm.inputs[1]); L(d.outputs[0], mm.inputs[2]); L(mm.outputs[0], t.nodes['Material Output'].inputs[0]); return m
def fest(name, farbe, rau, metall=0, sss=0, skala=.05, coat=0):
    m = stoff(name, farbe, rau, metall, sss); b = m.node_tree.nodes['Principled BSDF']; b.inputs['Subsurface Scale'].default_value = skala; b.inputs['Coat Weight'].default_value = coat; b.inputs['Coat Roughness'].default_value = .06; return m
def schnittstoff(name, quer):
    """Schnittfläche: Farbe und Relief aus dem Bild von seiten_form.py, Lage aus den Objektkoordinaten"""
    a = np.load(f'{A}/s/bild_{name}.npy'); H, W_ = a.shape[:2]; m = bpy.data.materials.new('schnitt'); m.use_nodes = True; t = m.node_tree; N = t.nodes.new; L = t.links.new; b = t.nodes['Principled BSDF']; k = N('ShaderNodeTexCoord'); se = N('ShaderNodeSeparateXYZ'); L(k.outputs['Object'], se.inputs[0]); co_ = N('ShaderNodeCombineXYZ')
    for quelle, f_, o_, ziel in ((se.outputs['Y'], -1 / .92 / 1.32, .5, 0), (se.outputs['Z'], 1 / .92 / 2.10, (-.34 + .38) / 2.10, 1)) if quer else ((se.outputs['X'], 1 / .92 / 1.32, .5, 0), (se.outputs['Z'], 1 / .92 / 2.10, (-.34 + .38) / 2.10, 1)): u = N('ShaderNodeMath'); u.operation = 'MULTIPLY_ADD'; L(quelle, u.inputs[0]); u.inputs[1].default_value = f_; u.inputs[2].default_value = o_; L(u.outputs[0], co_.inputs[ziel])
    for art, d in (('farbe', a[..., :3]), ('hoch', np.repeat(a[..., 3:], 3, -1) + .5)):
        i = bpy.data.images.new(art, W_, H, float_buffer=True); i.colorspace_settings.name = 'Linear Rec.709'; i.pixels.foreach_set(np.concatenate([d, np.ones((H, W_, 1), 'f4')], -1)[::-1].astype('f4').ravel()); x = N('ShaderNodeTexImage'); x.image = i; x.interpolation = 'Cubic'; x.extension = 'EXTEND'; L(co_.outputs[0], x.inputs[0])
        if art == 'farbe': L(x.outputs[0], b.inputs['Base Color'])
        else: bu = N('ShaderNodeBump'); bu.inputs['Strength'].default_value = .30; bu.inputs['Distance'].default_value = .012; L(x.outputs[0], bu.inputs['Height']); L(bu.outputs[0], b.inputs['Normal'])
    b.inputs['Roughness'].default_value = .38; b.inputs['Specular IOR Level'].default_value = .45; b.inputs['Subsurface Weight'].default_value = .12; b.inputs['Subsurface Radius'].default_value = (1, .7, .45); b.inputs['Subsurface Scale'].default_value = .02; return m
def mit_fuellung(m):
    """Außenfläche: wo der Abstand f negativ ist, liegt Kunststoff; dazwischen eine feine Fuge"""
    t = m.node_tree; N = t.nodes.new; L = t.links.new; b = t.nodes['Principled BSDF']; alt = b.inputs['Base Color'].links[0].from_socket; f = N('ShaderNodeAttribute'); f.attribute_name = 'f'; r = N('ShaderNodeMapRange'); r.inputs['From Min'].default_value = -.0015; r.inputs['From Max'].default_value = .0015; L(f.outputs['Fac'], r.inputs[0]); k = N('ShaderNodeMix'); k.data_type = 'RGBA'; L(r.outputs[0], k.inputs[0]); k.inputs[6].default_value = (.875, .845, .765, 1); L(alt, k.inputs[7])
    c = N('ShaderNodeValToRGB'); q = N('ShaderNodeMapRange'); q.inputs['From Min'].default_value = -.006; q.inputs['From Max'].default_value = .006; L(f.outputs['Fac'], q.inputs[0]); L(q.outputs[0], c.inputs[0]); e = c.color_ramp.elements; e[0].color = e[1].color = (1, 1, 1, 1); e[0].position = .2; e[1].position = .8; x = e.new(.5); x.color = (.80, .75, .66, 1); u = N('ShaderNodeMix'); u.data_type = 'RGBA'; u.blend_type = 'MULTIPLY'; u.inputs[0].default_value = 1; L(k.outputs[2], u.inputs[6]); L(c.outputs[0], u.inputs[7]); L(u.outputs[2], b.inputs['Base Color']); return m

NATUR = material('natur', (.46, .17), .55); NATUR = relief(NATUR, 13, .10, .012) if MOTIV not in ('zahnersatz', 'aligner') else NATUR; KERAMIK = material('zahnkeramik', (.4, .11), .45, skala=.04, coat=.4); TITAN = material('titan2', (.27, .14), metall=1)
TITAN.node_tree.links.remove(TITAN.node_tree.nodes['Principled BSDF'].inputs['Base Color'].links[0]); TITAN.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (.60, .595, .585, 1)
KNOCHEN = relief(material('knochen', (.72, .5), .35, (1, .8, .55), .05, spec=.3), 60, .35); FLEISCH = relief(material('fleisch', (.5, .27), .55, (1, .45, .35), .06), 34, .25, .006)

gruppe = bpy.data.objects.new('motiv', None); C.objects.link(gruppe)
def teil(name, st_, heben=0, kippen=(0, 0), um=(0, 0, 0), schnitt=None):
    d = np.load(f'{A}/s/{name}.npz'); v, t = B(d['v'] - np.array(um, 'f4')), d['t']; m = bpy.data.meshes.new(name); m.vertices.add(len(v)); m.vertices.foreach_set('co', v.astype('f4').ravel()); m.loops.add(t.size); m.loops.foreach_set('vertex_index', t.astype('i4').ravel()); m.polygons.add(len(t)); m.polygons.foreach_set('loop_start', np.arange(0, t.size, 3, dtype='i4')); m.update(calc_edges=True)
    f = m.color_attributes.new('farbe', 'FLOAT_COLOR', 'POINT'); f.data.foreach_set('color', d['farbe'].ravel()); m.shade_smooth()
    if 'f' in d: m.attributes.new('f', 'FLOAT', 'POINT').data.foreach_set('value', d['f'].astype('f4'))
    m.normals_split_custom_set_from_vertices(B(d['n']).tolist())
    o = bpy.data.objects.new(name, m); C.objects.link(o); m.materials.append(st_); o.parent = gruppe; o.location = P(um[0], um[1] + heben, um[2]); o.rotation_euler = (math.radians(kippen[0]), math.radians(kippen[1]), 0)
    if schnitt:                                             # an der Ebene abschneiden und mit einer glatten Fläche schließen
        punkt, richtung, flaeche_ = schnitt; m.materials.append(flaeche_); bm = bmesh.new(); bm.from_mesh(m); g = bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=P(*punkt), plane_no=P(*richtung), clear_outer=True); k = [e for e in g['geom_cut'] if isinstance(e, bmesh.types.BMEdge)]
        neu = bmesh.ops.triangle_fill(bm, use_beauty=True, use_dissolve=False, edges=k, normal=P(*richtung))['geom']; kante = [e for e in k if e.is_valid]
        for q in neu:
            if isinstance(q, bmesh.types.BMFace):
                q.material_index = 1; q.smooth = False
                if q.normal.dot(P(*richtung)) < 0: q.normal_flip()
        for e in kante: e.smooth = False
        bm.to_mesh(m); bm.free()
        if m.has_custom_normals: bpy.context.view_layer.objects.active = o; o.select_set(True); bpy.ops.mesh.customdata_custom_splitnormals_clear(); o.select_set(False)
    return o
TON = {'fuellungen': .90, 'kinder': .92, 'bleaching': 1.12, 'prophylaxe': .90, 'notfall': .92, 'wurzelbehandlung': .92}  # Belichtung: helle Nahaufnahmen etwas dunkler
# Blick: Drehung, Höhe, Abstand, Ziel, Platz des Ziels im Bild (0..1 von links / von oben), Blende, Schärfepunkt vor dem Ziel
if MOTIV == 'zahnersatz':
    teil('stumpf', NATUR); teil('krone', KERAMIK, .64, (-17, 7), (0, 1.4, 0)); gruppe.rotation_euler[2] = math.radians(8)
    BLICK = {'breit': (18, 2.5, 8.9, (0, 1.24, 0), .70, .535, .075, .35), 'hoch': (18, 2.5, 9.4, (0, 1.24, 0), .5, .53, .075, .35)}
if MOTIV == 'aligner':
    teil('zahn_a', NATUR); teil('zahn_b', NATUR); teil('schiene', klar('schiene', True)); gruppe.location = P(-.48, 0, -.12); gruppe.rotation_euler[2] = math.radians(12)
    BLICK = {'breit': (42, 13, 7.3, (.0, .94, 0), .69, .50, .07, .45), 'hoch': (42, 13, 9.0, (0, .92, 0), .5, .55, .07, .45)}
if MOTIV == 'implantate':
    teil('schraube', TITAN); teil('krone_i', KERAMIK); teil('knochen', KNOCHEN); teil('fleisch', FLEISCH); gruppe.location = P(-.05, 0, .1); gruppe.rotation_euler[2] = math.radians(2)
    BLICK = {'breit': (-24, 9, 8.9, (0, 1.12, 0), .73, .52, .075, .3), 'hoch': (-24, 9, 9.6, (0, 1.12, 0), .5, .55, .075, .3)}
if MOTIV == 'fuellungen':
    mit_fuellung(NATUR); teil('zahn_f', NATUR, schnitt=((.035 * .92, 0, 0), (1, 0, 0), schnittstoff('fuellungen', True))); gruppe.rotation_euler[2] = math.radians(-96)
    BLICK = {'breit': (24, 31, 3.75, (0, 1.42, 0), .72, .50, .035, .1), 'hoch': (24, 31, 4.0, (0, 1.42, 0), .5, .52, .035, .1)}
if MOTIV == 'wurzelbehandlung':
    teil('zahn_w', NATUR, schnitt=((0, 0, .24 * .92), (0, 0, 1), schnittstoff('wurzelbehandlung', False))); teil('guttapercha', fest('gp', (.80, .40, .27), .42, sss=.2, skala=.02), schnitt=((0, 0, .238 * .92), (0, 0, 1), fest('gp2', (.86, .47, .335), .5)))
    teil('feile', fest('feile', (.66, .655, .64), .22, 1)); teil('stopp', fest('stopp', (.10, .30, .47), .5)); teil('griff', fest('griff', (.10, .30, .47), .38)); gruppe.rotation_euler[2] = math.radians(-6)
    BLICK = {'breit': (25, 9, 6.7, (0, 1.0, 0), .72, .54, .03, .2), 'hoch': (25, 9, 6.5, (0, .99, 0), .5, .52, .03, .2)}
if MOTIV == 'kinder':
    teil('rose_k', FLEISCH); teil('zahn_k', NATUR); si = fest('siegel', (.945, .95, .94), .10, coat=.6); t_ = si.node_tree; at = t_.nodes.new('ShaderNodeAttribute'); at.attribute_name = 'farbe'; t_.links.new(at.outputs['Fac'], t_.nodes['Principled BSDF'].inputs['Alpha']); teil('siegel', si).visible_shadow = False; gruppe.rotation_euler[2] = math.radians(180); gruppe.location = P(.7, 0, 0); TEILE['block'].hide_render = TEILE['stahl'].hide_render = True
    BLICK = {'breit': (-20, 56, 4.8, (.1, 1.60, 0), .67, .53, .035, .15), 'hoch': (-20, 56, 5.2, (.25, 1.60, 0), .5, .54, .035, .15)}
if MOTIV == 'notfall':
    rosa = klar('loesung', ior=1.33); t_ = rosa.node_tree; va = t_.nodes.new('ShaderNodeVolumeAbsorption'); va.inputs['Color'].default_value = (.95, 0, .10, 1); va.inputs['Density'].default_value = .20      # Nährlösung: klares Rosarot, auf 35 mm Weg bleiben rund 98/67/69 %
    t_.links.new(va.outputs[0], next(n for n in t_.nodes if n.type == 'OUTPUT_MATERIAL').inputs['Volume'])
    o = teil('zahn_n', NATUR); o.rotation_euler[2] = math.radians(7); o.location = P(0, 3.65 * .058, .40); b_ = teil('becher', klar('becher')); l_ = teil('loesung', rosa); teil('teller', KERAMIK); b_.location = l_.location = P(0, 2.23 * .058, 0); d_ = teil('deckel_n', fest('deckel_n', (.085, .27, .31), .42)); d_.location = P(1.40, 0, -2.10); TEILE['block'].hide_render = TEILE['stahl'].hide_render = True
    BLICK = {'breit': (6, 17, 9.7, (0, 1.0, 0), .775, .53, .05, .5), 'hoch': (6, 17, 8.8, (.1, 1.05, 0), .5, .55, .05, .5)}
if MOTIV == 'bleaching':
    teil('reihe', NATUR); teil('rose', FLEISCH); li = bpy.data.lights.new('fuell', 'AREA'); li.energy = 26; li.size = 3.2; lo = bpy.data.objects.new('fuell', li); sc.collection.objects.link(lo); lo.location = P(3.2, .9, 4.6); lo.rotation_euler = (P(0, 1.6, 0) - lo.location).to_track_quat('-Z', 'Y').to_euler(); gruppe.rotation_euler = (0, math.pi, math.radians(8)); gruppe.location = P(-.2, 3.1, .3)  # Oberkiefer: Zahnfleisch oben, Kanten unten
    BLICK = {'breit': (34, -3, 5.4, (.05, 1.62, .1), .76, .53, .045, .25), 'hoch': (30, -3, 5.5, (-.05, 1.60, .1), .5, .52, .045, .25)}
if MOTIV == 'prophylaxe':
    teil('zaehne_p', NATUR); teil('saum', FLEISCH); teil('kelch', fest('kelch', (.10, .27, .33), .5)); teil('winkelstueck', fest('winkel', (.62, .62, .61), .24, 1)); gruppe.location = P(.1, 0, 0)
    BLICK = {'breit': (-24, 14, 5.4, (-.10, 1.36, .3), .70, .52, .04, .15), 'hoch': (-24, 14, 5.9, (-.1, 1.30, .3), .5, .52, .04, .15)}
if ART == 'flach': b_ = BLICK['hoch']; BLICK['flach'] = b_[:2] + (b_[2] * .92,) + b_[3:5] + (.54,) + b_[6:]  # kurze Handybildschirme
az, el, ab, ziel, sx, sy, blende, vor = BLICK[ART]; bx, by = BREITE, round(BREITE * {'breit': .625, 'hoch': 1.12, 'flach': .64}[ART])
a, e = math.radians(az), math.radians(el); k = P(*ziel) + P(math.sin(a) * math.cos(e), math.sin(e), math.cos(a) * math.cos(e)) * ab; co.location = k; co.rotation_euler = (P(*ziel) - k).to_track_quat('-Z', 'Y').to_euler()
cam.sensor_fit = 'VERTICAL'; cam.sensor_height = 24; cam.lens = 12 / math.tan(math.radians(11)); cam.shift_x = (.5 - sx) * bx / by; cam.shift_y = sy - .5; cam.dof.use_dof = True; cam.dof.focus_distance = ab - vor; cam.dof.aperture_fstop = cam.lens / 1000 / (2 * blende)
if ART == 'breit':  # Vasen und Pflanzen, die hinter dem Titeltext stünden, kommen aus dem Bild; der Spiegel vorn ebenso
    from bpy_extras.object_utils import world_to_camera_view as sicht
    sc.render.resolution_x, sc.render.resolution_y = bx, by; bpy.context.view_layer.update(); VASEN = np.array([(-1.95, -4.35), (-2.52, -3.36), (-4.95, -3.05), (-1.22, -5.25), (.30, -5.0), (3.95, -4.75), (6.65, -3.65)]); weg = [sicht(sc, co, P(x, .7, z_)).x < .50 for x, z_ in VASEN]
    for o in (TEILE['keramik'], TEILE['gummi'], TEILE['olive'], TEILE['stahl']):
        m = o.data; q = np.empty(len(m.vertices) * 3, 'f4'); m.vertices.foreach_get('co', q); q = q.reshape(-1, 3); ed = np.empty(len(m.edges) * 2, 'i4'); m.edges.foreach_get('vertices', ed); ed = ed.reshape(-1, 2); la = np.arange(len(q))
        while True: # zusammenhängende Teile finden
            alt = la.copy(); k_ = np.minimum(la[ed[:, 0]], la[ed[:, 1]]); np.minimum.at(la, ed[:, 0], k_); np.minimum.at(la, ed[:, 1], k_); la = la[la]
            if (alt == la).all(): break
        anf, nr = np.unique(la, return_inverse=True); zahl = np.bincount(nr); mitte = np.stack([np.bincount(nr, q[:, 0]) / zahl, -np.bincount(nr, q[:, 1]) / zahl], 1)
        if o in (TEILE['gummi'], TEILE['olive']): mitte = q[anf][:, :2] * [1, -1]  # Stiele: Anfang im Vasenhals
        aus = np.array([sicht(sc, co, P(x, 0, z_)).x < .45 for x, z_ in mitte]) if o == TEILE['stahl'] else np.array(weg)[np.hypot(mitte[:, None, 0] - VASEN[None, :, 0], mitte[:, None, 1] - VASEN[None, :, 1]).argmin(1)]
        if o in (TEILE['gummi'], TEILE['olive']): # ein Blatt gehört zum zuletzt angelegten Stiel (Stiele beginnen im Vasenhals und stehen im Netz vor ihren Blättern)
            stiel = np.nonzero(zahl > 40)[0]; aus = aus[stiel[np.maximum(np.searchsorted(stiel, np.arange(len(zahl)), 'right') - 1, 0)]]
        bm = bmesh.new(); bm.from_mesh(m); bm.verts.ensure_lookup_table(); bmesh.ops.delete(bm, geom=[bm.verts[i] for i in np.nonzero(aus[nr])[0]], context='VERTS'); bm.to_mesh(m); bm.free()
sc.cycles.max_bounces = 16 if MOTIV == 'notfall' else 10; sc.cycles.transmission_bounces = 16 if MOTIV == 'notfall' else 10; sc.cycles.transparent_max_bounces = 32 if MOTIV == 'notfall' else 8; sc.cycles.glossy_bounces = 5; sc.cycles.caustics_reflective = sc.cycles.caustics_refractive = False; sc.cycles.use_adaptive_sampling = True; sc.cycles.adaptive_threshold = .02
if os.environ.get('GPU'):
    pr = bpy.context.preferences.addons['cycles'].preferences; pr.compute_device_type = 'METAL'; pr.get_devices(); [setattr(d_, 'use', d_.type == 'METAL') for d_ in pr.devices]; sc.cycles.device = 'GPU'
t0 = time.time(); rendern(f's/{MOTIV}-{ART}', PROBEN, bx, by); np.save(f'{A}/s/{MOTIV}-{ART}.npy', np.load(f'{A}/s/{MOTIV}-{ART}.npy') * TON.get(MOTIV, 1)); print('BILD', MOTIV, ART, round(time.time() - t0), 's', flush=True)

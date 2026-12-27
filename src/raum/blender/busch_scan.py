"""Büsche der Macchia aus Scans (Poly Haven, CC0): jeden Strauch von vorn fotografieren, einmal Helligkeit, einmal Normale.
Blender -b --disable-autoexec -P busch_scan.py -- <material> <ausgabe>"""
import bpy,sys,math
from mathutils import Vector
M,AUS=sys.argv[sys.argv.index('--')+1:];bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene
namen=[]
for p,wahl in(('shrub_02',('_d_','_c_','_a_')),('searsia_burchellii',('_small_','_medium_')),('searsia_lucida',('_d_',))):
    with bpy.data.libraries.load(f'{M}/{p}/{p}_2k.blend') as(a,b):b.objects=[o for q in wahl for o in a.objects if q in o and o.endswith('LOD0')]
    namen+=[o for o in b.objects if o and o.type=='MESH']
print('BUSCH',[(o.name,tuple(round(v,2) for v in o.dimensions)) for o in namen])
sc.render.engine='CYCLES';cy=sc.cycles;cy.samples=24;cy.use_denoising=False;cy.transparent_max_bounces=32;cy.max_bounces=4
pr=bpy.context.preferences.addons['cycles'].preferences;pr.compute_device_type='METAL';pr.get_devices()
for d in pr.devices:d.use=d.type=='METAL'
cy.device='GPU';sc.render.film_transparent=True;sc.render.resolution_x=sc.render.resolution_y=512;sc.view_settings.view_transform='Raw';sc.render.image_settings.color_mode='RGBA'
w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;t=w.node_tree;t.nodes.clear();bg=t.nodes.new('ShaderNodeBackground');bg.inputs[0].default_value=(1,1,1,1);t.links.new(bg.outputs[0],t.nodes.new('ShaderNodeOutputWorld').inputs[0])
c=bpy.data.cameras.new('c');c.type='ORTHO';k=bpy.data.objects.new('c',c);sc.collection.objects.link(k);sc.camera=k;k.rotation_euler=(math.radians(90),0,0)
mats={m for o in namen for m in o.data.materials if m};um=[]
for m in mats:
    nt=m.node_tree;bild=lambda s:next((n for n in nt.nodes if n.type=='TEX_IMAGE' and n.image and s in n.image.name.lower()),None);ou=next(n for n in nt.nodes if n.type=='OUTPUT_MATERIAL');N=nt.nodes.new
    t=bild('_alpha');al=t.outputs[0] if t else None
    ge=N('ShaderNodeNewGeometry');mu=N('ShaderNodeVectorMath');mu.operation='MULTIPLY_ADD';mu.inputs[1].default_value=mu.inputs[2].default_value=(.5,.5,.5);nt.links.new(ge.outputs['Normal'],mu.inputs[0]);em=N('ShaderNodeEmission');nt.links.new(mu.outputs[0],em.inputs[0]);tr=N('ShaderNodeBsdfTransparent');mx=N('ShaderNodeMixShader');nt.links.new(tr.outputs[0],mx.inputs[1])
    if al:nt.links.new(al,mx.inputs[0])
    else:mx.inputs[0].default_value=1
    print('BUSCH Stoff',m.name,'Umriss',bool(al));di=N('ShaderNodeBsdfDiffuse')
    nt.links.new(bild('_diff').outputs[0],di.inputs[0])
    nt.links.new(mx.outputs[0],ou.inputs[0]);um.append((nt,mx,di,em))
for i,o in enumerate(namen):
    if o.name not in sc.collection.objects:sc.collection.objects.link(o)
    o.hide_render=True;o.location=(0,0,0)
bpy.context.view_layer.update()
for i,o in enumerate(namen):
    o.hide_render=False;B=[o.matrix_world@Vector(q) for q in o.bound_box];lo=[min(q[a] for q in B) for a in range(3)];hi=[max(q[a] for q in B) for a in range(3)];s=max(hi[0]-lo[0],hi[2]-lo[2])*1.03;c.ortho_scale=s;k.location=((lo[0]+hi[0])/2,lo[1]-3,lo[2]+s/2);c.clip_end=50
    for art in(0,1):
        for nt,mx,di,em in um:nt.links.new((em if art else di).outputs[0],mx.inputs[2])
        sc.render.filepath=f'{AUS}/{i:02d}_{art}.png';bpy.ops.render.render(write_still=True)
    o.hide_render=True;print('BUSCH Bild',i,o.name,round(s,2),flush=True)

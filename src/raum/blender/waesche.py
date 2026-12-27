"""Bettwäsche aus der Stoffsimulation (film3d/stoff.blend) für den Browser ausdünnen: Blender -b <stoff.blend> -P waesche.py -- <ziel.npz>"""
import bpy,sys,numpy as np
X0,Z0=-5.45,-7.4;aus={}
for name,ziel in(('decke_bett',5200),*[(f'kissen{i}',900) for i in range(5)]):
    o=bpy.data.objects[name]
    for m in list(o.modifiers):
        if m.type=='SUBSURF':m.levels=1
    m=o.modifiers.new('d','DECIMATE');dg=bpy.context.evaluated_depsgraph_get();dg.update();n=sum(len(p.vertices)-2 for p in o.evaluated_get(dg).data.polygons);m.ratio=min(1,ziel/n);dg.update()
    e=o.evaluated_get(dg);me=e.to_mesh();me.calc_loop_triangles();mw=np.array(o.matrix_world);P=np.empty(len(me.vertices)*3);me.vertices.foreach_get('co',P);P=P.reshape(-1,3)@mw[:3,:3].T+mw[:3,3];F=np.empty(len(me.loop_triangles)*3,'i');me.loop_triangles.foreach_get('vertices',F);F=F.reshape(-1,3)
    P=np.stack([P[:,0]-X0,P[:,2],-P[:,1]-Z0],1);aus[name+'_P']=P;aus[name+'_F']=F;print('WAESCHE',name,n,'->',len(F),P.min(0).round(2),P.max(0).round(2))
np.savez_compressed(sys.argv[-1],**aus)

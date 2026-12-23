"""Blender ohne Fenster: baut einen Raum, wickelt das Lichtbild ab, schreibt Netz, Glas und Blätter für licht.py und packen.py.
Blender -b -P src/raum/blender/bau.py -- <raum> <ordner> [form|foto] [--proben n]"""
import bpy, sys, os, math, json, time, numpy as np
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from bausatz import *; import raeume
A=sys.argv[sys.argv.index('--')+1:];RAUM,AUS,ART=A[0],A[1],A[2] if len(A)>2 else 'form';PROBEN=int(A[A.index('--proben')+1]) if '--proben' in A else 512;os.makedirs(AUS,exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene;t0=time.time()
R=raeume.RAEUME[RAUM]();print('Formen',len(R['L']),round(time.time()-t0),'s')
P,N,U,F,M,G,E,I,LP=[],[],[],[],[],[],[],[],[];o=0;ui=0
for n in R['L']:
    k=len(n['P']);P.append(n['P']);N.append(n['N']);U.append(n['U']);F.append(n['F']+o);LP.append(n['LP']+o);M.append(n['M']);G.append(np.full(len(n['F']),n['gew']));I.append(np.full(len(n['F']),ui));E.append(np.full(len(n['F']),n['uv1'] is not None));o+=k;ui+=1
P,N,U,F,M,G,E,I,LP=map(np.concatenate,(P,N,U,F,M,G,E,I,LP));print('Dreiecke',len(F),'Punkte',len(P))
def nach(p):return np.stack([p[:,0],-p[:,2],p[:,1]],1)
def lege(name,P,F,N=None):
    me=bpy.data.meshes.new(name);me.vertices.add(len(P));me.vertices.foreach_set('co',nach(P).ravel());me.loops.add(len(F)*3);me.loops.foreach_set('vertex_index',F.ravel().astype('i'));me.polygons.add(len(F));me.polygons.foreach_set('loop_start',np.arange(0,len(F)*3,3,dtype='i'));me.update(calc_edges=True)
    me.shade_smooth();
    if N is not None:me.normals_split_custom_set(nach(N)[F.ravel()].tolist())
    ob=bpy.data.objects.new(name,me);sc.collection.objects.link(ob);return ob
gut=np.linalg.norm(np.cross(P[F[:,1]]-P[F[:,0]],P[F[:,2]]-P[F[:,0]]),axis=1)>1e-10;_,erst=np.unique(np.sort(F,1),axis=0,return_index=True);ein=np.zeros(len(F),bool);ein[erst]=True;gut&=ein;F,M,G,E,I,LP=F[gut],M[gut],G[gut],E[gut],I[gut],LP[gut];FA=(np.sort(LP,1)!=np.sort(F,1)).any(1)
# Für die Abwicklung hängen gleiche Punkte eines Körpers zusammen, auch wenn die Normale dort springt
ko=np.zeros(len(P),int);ko[F.ravel()]=np.repeat(I,3);_,we,FW=np.unique(np.concatenate([np.round(P*2e4),ko[:,None]],1),axis=0,return_index=True,return_inverse=True);FW=FW.ravel()[F]
ent=(FW[:,0]==FW[:,1])|(FW[:,1]==FW[:,2])|(FW[:,0]==FW[:,2]);_,erst=np.unique(np.sort(FW,1),axis=0,return_index=True);ein=np.zeros(len(F),bool);ein[erst]=True;gut=ein&~ent;F,M,G,E,I,LP,FA,FW=F[gut],M[gut],G[gut],E[gut],I[gut],LP[gut],FA[gut],FW[gut]
ob=lege('fest',P[we],FW);me=ob.data;assert len(me.polygons)==len(F),(len(me.polygons),len(F))
bpy.context.view_layer.objects.active=ob;ob.select_set(True)
# --- Abwicklung ---
uv=me.uv_layers.new(name='licht');sel=lambda m:me.polygons.foreach_set('select',m.astype(bool))
bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='DESELECT');bpy.ops.object.mode_set(mode='OBJECT');me.vertices.foreach_set('select',np.zeros(len(me.vertices),bool));me.edges.foreach_set('select',np.zeros(len(me.edges),bool));sel(~E)
bpy.context.tool_settings.mesh_select_mode=(False,False,True);bpy.ops.object.mode_set(mode='EDIT');bpy.ops.uv.smart_project(angle_limit=math.radians(66),island_margin=0,scale_to_bounds=False);bpy.ops.uv.average_islands_scale() if False else None;bpy.ops.object.mode_set(mode='OBJECT')
X=np.empty(len(F)*6,'f');uv=me.uv_layers['licht'];uv.data.foreach_get('uv',X);X=X.reshape(-1,3,2).astype(float)
PT=P[F];ar=.5*np.linalg.norm(np.cross(PT[:,1]-PT[:,0],PT[:,2]-PT[:,0]),axis=1);au=lambda X:.5*np.abs((X[:,1,0]-X[:,0,0])*(X[:,2,1]-X[:,0,1])-(X[:,2,0]-X[:,0,0])*(X[:,1,1]-X[:,0,1]))
UT=U[F];X[E]=UT[E]+I[E][:,None,None]*0
s=math.sqrt(ar[~E&~FA].sum()/max(au(X[~E&~FA]).sum(),1e-9)) # smart_project auf Meter bringen
X[~E]*=s;X*=np.sqrt(G)[:,None,None]
uvv=np.zeros((len(P),2));uvv[F[~FA].ravel()]=X[~FA].reshape(-1,2);X[FA]=uvv[LP[FA]]   # Fasen: gleiche Stelle im Lichtbild wie die Nachbarfläche
GR=1024
def packen(X,ecke,rand=1.3):
    """Inseln auf GR x GR Bildpunkte legen: jede auf ihr kleinstes Rechteck drehen, der Höhe nach in Reihen setzen.
    ecke = verschweißter Punkt je Dreiecksecke; zwei Dreiecke gehören zusammen, wenn Punkt und Bildstelle gleich sind"""
    k=np.concatenate([ecke.reshape(-1,1),np.round(X.reshape(-1,2)*1e4)],1).astype(np.int64);_,k=np.unique(k,axis=0,return_inverse=True);k=k.reshape(-1,3);L=np.arange(len(X))
    while True:
        m=np.full(k.max()+1,len(X));np.minimum.at(m,k.ravel(),np.repeat(L,3));n=m[k].min(1)
        if (n==L).all():break
        w=np.arange(len(X));np.minimum.at(w,L,n) # ganze Gruppen verbinden, dann Wege verkürzen
        while (w[w]!=w).any():w=w[w]
        L=w[L]
    _,L=np.unique(L,return_inverse=True);o=np.argsort(L,kind='stable');st=np.flatnonzero(np.r_[True,np.diff(L[o])>0]);n=len(st);Y=X[o].reshape(-1,2);s3=st*3;best=np.full(n,1e18);wi=np.zeros(n)
    for w in np.radians(np.arange(0,90,5)):
        R=Y@np.array([[math.cos(w),-math.sin(w)],[math.sin(w),math.cos(w)]]);d=np.maximum.reduceat(R,s3)-np.minimum.reduceat(R,s3);f=d[:,0]*d[:,1];g=f<best*.985;best[g]=f[g];wi[g]=w
    zu=np.repeat(L[o],3);c,q=np.cos(wi)[zu],np.sin(wi)[zu];R=np.stack([Y[:,0]*c+Y[:,1]*q,-Y[:,0]*q+Y[:,1]*c],1);lo=np.minimum.reduceat(R,s3);d=np.maximum.reduceat(R,s3)-lo;R-=lo[zu]
    hoch=d[:,1]>d[:,0];h=hoch[zu];R[h]=np.stack([d[zu][h,1]-R[h,1],R[h,0]],1);d[hoch]=d[hoch][:,::-1]
    def legen(s):
        W=np.ceil(d*s+2*rand).astype(int);folge=np.lexsort((-W[:,0],-W[:,1]));pos=np.zeros((n,2));voll=np.full(GR+1,GR+1);oben=np.zeros(GR+1);z=0;y=0
        if W.max()>GR or W.prod(1).sum()>GR*GR:return None
        for i in folge:
            w,hh=W[i];j=int((voll[:z+1]<=GR-w).argmax()) if z else 0
            if not z or voll[j]>GR-w:
                if y+hh>GR:return None
                j=z;z+=1;oben[j]=y;voll[j]=0;y+=hh
            pos[i]=voll[j],oben[j];voll[j]+=w
        return pos
    a,b=1.,400.
    for _ in range(15):
        m=(a*b)**.5
        if legen(m) is None:b=m
        else:a=m
    pos=legen(a);R=(R*a+pos[zu]+rand)/GR;Z=np.empty_like(X);Z[o]=R.reshape(-1,3,2);print('Inseln',n,'Punkte je Meter',round(a,1),flush=True);return Z
wo=np.zeros(len(P),int);wo[F.ravel()]=FW.ravel();X[E]+=np.stack([I[E]*37.,np.zeros(E.sum())],1)[:,None,:]+[500,0];X=packen(X,wo[LP])
print('Lichtbild belegt',round(au(X.astype(float)).sum(),3),'Bereich',X.min(),X.max(),round(time.time()-t0),'s')
V=np.concatenate([P[F].reshape(-1,3),N[F].reshape(-1,3),U[F].reshape(-1,2),X.reshape(-1,2),np.repeat(M,3)[:,None]],1).astype('f4');np.save(f'{AUS}/{RAUM}_fest.npy',V)
def glasnetz():
    p,n,f=[],[],[];o=0
    for g in R['glas']:p.append(g['P']);n.append(g['N']);f.append(g['F']+o);o+=len(g['P'])
    return (np.concatenate(p),np.concatenate(n),np.concatenate(f)) if p else (np.zeros((0,3)),np.zeros((0,3)),np.zeros((0,3),int))
gp,gn,gf=glasnetz();np.savez(f'{AUS}/{RAUM}_rest.npz',gp=gp,gn=gn,gf=gf,blatt=R['blatt'],wasserflaeche=json.dumps(R.get('flaechen',[])),lampen=json.dumps(R['lampen']))
if ART=='form':sys.exit()
# --- Stoffe und Umgebung ---
def stoff(name,a,emit=None):
    m=bpy.data.materials.new(name);m.use_nodes=True;nt=m.node_tree;nt.nodes.clear();ou=nt.nodes.new('ShaderNodeOutputMaterial');d=nt.nodes.new('ShaderNodeBsdfDiffuse');d.inputs[0].default_value=(*a,1);nt.links.new(d.outputs[0],ou.inputs[0]);return m
for n in STOFFE:me.materials.append(stoff(n,ALBEDO[n]))
me.polygons.foreach_set('material_index',M.astype('i'))
if len(R['blatt']):
    B=R['blatt'];c,d,n,g=B[:,:3],B[:,3:6],B[:,6:9],B[:,9:10];q=np.cross(d,n)*g*.22;bp=np.stack([c,c+d*g*.5+q,c+d*g,c+d*g*.5-q],1).reshape(-1,3);bf=(np.arange(len(B))[:,None,None]*4+np.array([[0,1,2],[0,2,3]])).reshape(-1,3);lo=lege('laub',bp,bf);lo.data.materials.append(stoff('laub',(.10,.15,.05)))
wb=stoff('wasser',(.03,.06,.09) if RAUM=='halle' else (.25,.42,.46))
for x0,x1,yb,z0,z1 in R['wasser']:w=lege('wasser',np.array([[x0,-.05,z0],[x0,-.05,z1],[x1,-.05,z1],[x1,-.05,z0]]),np.array([[0,1,2],[0,2,3]]));w.data.materials.append(wb)
welt=bpy.data.worlds.new('w');sc.world=welt;welt.use_nodes=True;nt=welt.node_tree;nt.nodes.clear();ou=nt.nodes.new('ShaderNodeOutputWorld');bg=nt.nodes.new('ShaderNodeBackground');tc=nt.nodes.new('ShaderNodeTexCoord');se=nt.nodes.new('ShaderNodeSeparateXYZ');ra=nt.nodes.new('ShaderNodeValToRGB');mp=nt.nodes.new('ShaderNodeMapRange');mp.inputs[1].default_value=-1;mp.inputs[2].default_value=1
nt.links.new(tc.outputs['Generated'],se.inputs[0]);nt.links.new(se.outputs[2],mp.inputs[0]);nt.links.new(mp.outputs[0],ra.inputs[0]);nt.links.new(ra.outputs[0],bg.inputs[0]);nt.links.new(bg.outputs[0],ou.inputs[0])
el=ra.color_ramp.elements;el[0].position=.0;el[0].color=(.16,)*3+(1,);el[1].position=1;el[1].color=(.72,)*3+(1,)
for p,v in((.485,.22),(.5,1.35),(.58,1.05),(.75,.80)):e=el.new(p);e.color=(v,v,v,1)
# Achsen: Richtung Meer in Szenenkoordinaten (Halle -z, Suite +x)
MEER=math.radians(121) if RAUM=='halle' else 0.
def sonne(h):
    "Richtung zur Sonne, gleich gerechnet wie js/himmel.js"
    w=(h-13)*15;hoch=math.radians(46);az=math.radians(50+w*1.0);el=math.asin(max(-.3,min(1,math.sin(hoch)*math.cos(math.radians(w))+.02)));a=az-MEER
    return np.array([math.cos(el)*math.cos(a),math.sin(el),math.cos(el)*math.sin(a)])
li=bpy.data.lights.new('s','SUN');li.angle=math.radians(.6);so=bpy.data.objects.new('s',li);sc.collection.objects.link(so)
def richte(h):
    from mathutils import Vector;d=sonne(h);v=Vector((d[0],-d[2],d[1]));so.rotation_euler=v.to_track_quat('Z','Y').to_euler();li.energy=math.pi if d[1]>.005 else 0
la=[]
for x,y,z,b,t,w in R['lampen']:
    l=bpy.data.lights.new('l','AREA');l.shape='RECTANGLE';l.size=b;l.size_y=t;l.energy=w*max(b*t,.05)*8;q=bpy.data.objects.new('l',l);q.location=(x,-z,y);sc.collection.objects.link(q);la.append(q)
    if b*t<.05: l.type='POINT';l.shadow_soft_size=.08;l.energy=w*.9
pr=bpy.context.preferences.addons['cycles'].preferences;pr.compute_device_type='METAL';pr.get_devices()
for d in pr.devices:d.use=d.type=='METAL'
sc.render.engine='CYCLES';cy=sc.cycles;cy.device='GPU';cy.samples=PROBEN;cy.max_bounces=7;cy.diffuse_bounces=7;cy.use_adaptive_sampling=False;cy.sample_clamp_indirect=6;cy.caustics_reflective=False
if ART=='foto': # Kontrollbild mit Cycles, Kamera wie im Storyboard
    ca=bpy.data.cameras.new('c');k=bpy.data.objects.new('c',ca);sc.collection.objects.link(k);sc.camera=k;ca.sensor_width=36;f=66 if RAUM=='halle' else 82;ca.lens_unit='FOV';ca.angle=math.radians(f);h=1.62 if RAUM=='halle' else 1.5;k.location=(0 if RAUM=='halle' else .05,0,h);k.rotation_euler=(math.radians(90),0,0);ca.shift_y=-.045;ca.shift_x=-.02
    richte(16.6 if RAUM=='halle' else 13);li.energy=9;bg.inputs[1].default_value=1.;
    for q in la:q.hide_render=True
    sc.render.resolution_x=1200;sc.render.resolution_y=664;cy.use_denoising=True;sc.view_settings.view_transform='AgX';sc.render.filepath=f'{AUS}/{RAUM}_foto.png';bpy.ops.render.render(write_still=True);sys.exit()
# Lichtbilder rechnet licht.py auf der Grafikkarte

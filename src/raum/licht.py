"""Rechnet die Lichtbilder eines Raums mit aus/lichtbild (licht.swift): licht.py <raum> [proben]. Danach packen.py."""
import numpy as np, sys, pathlib, subprocess, math, re, json
A=pathlib.Path(__file__).parent/'aus';r=sys.argv[1];pr=int(sys.argv[2]) if len(sys.argv)>2 else 384;N=1024
q=(A.parent/'blender/bausatz.py').read_text();ns={};exec('\n'.join(z for z in q.splitlines() if z.startswith(('STOFFE=','ALBEDO='))),ns);AL=np.array([np.mean(ns['ALBEDO'][n]) for n in ns['STOFFE']])
V=np.load(A/f'{r}_fest.npy').astype(float);R=np.load(A/f'{r}_rest.npz');P=V[:,:3].reshape(-1,3,3);No=V[:,3:6].reshape(-1,3,3);U=V[:,8:10].reshape(-1,3,2)*N-.5;M=V[::3,10].astype(int);F=len(P)
fn=np.cross(P[:,1]-P[:,0],P[:,2]-P[:,0]);fn/=np.maximum(np.linalg.norm(fn,axis=1,keepdims=True),1e-12);fn*=np.where((fn*No.mean(1)).sum(1)<0,-1,1)[:,None]
# Bildpunkte: jeder Punkt, dessen Mitte höchstens 0,75 Punkte neben dem Dreieck liegt
bel=np.full((N,N),9.);tri=np.full((N,N),-1);bar=np.zeros((N,N,3))
def naechster(p,a,b):
    d=b-a;t=np.clip(((p-a)@d)/max(d@d,1e-12),0,1);return a+t[:,None]*d
for f in range(F):
    t=U[f];lo=np.maximum(np.floor(t.min(0)-.8),0).astype(int);hi=np.minimum(np.ceil(t.max(0)+.8),N-1).astype(int);x,y=np.meshgrid(np.arange(lo[0],hi[0]+1),np.arange(lo[1],hi[1]+1));p=np.stack([x.ravel(),y.ravel()],1).astype(float)
    if not len(p):continue
    a,b,c=t;det=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
    if abs(det)<1e-9:continue
    def bk(p):v=((p[:,0]-a[0])*(c[1]-a[1])-(p[:,1]-a[1])*(c[0]-a[0]))/det;w=((b[0]-a[0])*(p[:,1]-a[1])-(b[1]-a[1])*(p[:,0]-a[0]))/det;return np.stack([1-v-w,v,w],1)
    B=bk(p);inn=(B>=-1e-6).all(1);d=np.zeros(len(p))
    if not inn.all():
        o=p[~inn];k=np.stack([naechster(o,a,b),naechster(o,b,c),naechster(o,c,a)]);e=np.linalg.norm(k-o,axis=2);j=e.argmin(0);z=k[j,np.arange(len(o))];B[~inn]=bk(z);d[~inn]=e.min(0)
    X,Y=p[:,0].astype(int),p[:,1].astype(int);g=(d<.75)&(d<bel[Y,X]);X,Y=X[g],Y[g];bel[Y,X]=d[g];tri[Y,X]=f;bar[Y,X]=np.clip(B[g],0,1)
Y,X=np.nonzero(tri>=0);t=tri[Y,X];b=bar[Y,X][:,:,None];ort=(P[t]*b).sum(1);n=(No[t]*b).sum(1);n/=np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-9);print(r,'Bildpunkte',len(t),'von',N*N)
T=[P];FN=[fn];al=[AL[M]]
B=R['blatt']
if len(B):
    c,d,m,g=B[:,:3],B[:,3:6],B[:,6:9],B[:,9:10];s=np.cross(d,m)*g*.18;q=np.stack([c,c+d*g*.5+s,c+d*g,c+d*g*.5-s],1);L=np.concatenate([q[:,[0,1,2]],q[:,[0,2,3]]]);T.append(L);FN.append(np.concatenate([m,m]));al.append(np.full(len(L),.14))
for x0,x1,z0,z1 in {'halle':[(-1,1,-20,14)],'t5':[(0,2.7,-12.5,-2.5),(-1.05,0,-9,-2.5)]}.get(r) or json.loads(str(R['wasserflaeche'])):
    q=np.array([[x0,-.05,z0],[x0,-.05,z1],[x1,-.05,z1],[x1,-.05,z0]]);T.append(q[[[0,1,2],[0,2,3]]]);FN.append(np.tile([0,1,0],(2,1)));al.append(np.full(2,.08 if r=='halle' else .3))
T,FN,al=map(np.concatenate,(T,FN,al))
H=6.1;LA={'halle':[(-6.6,2.98,-17.5,3.4,.10,6.),(-8.45,H-.05,-4,.1,16,2.6),(3.2,H-.02,-5.5,.10,6,2.2)],'t5':[(-7.4,3.46,-10.25,8.,.06,5.),(-5.32,.72,-8.84,.14,.14,26.),(-5.32,.72,-5.96,.14,.14,26.),(-9.5,3.46,-6.7,.3,5.5,2.2)]}.get(r) or json.loads(str(R['lampen']))
la=[]
for x,y,z,b_,t_,w in LA:
    klein=b_*t_<.05;la.append([x,y,z,w*(.06 if klein else max(b_*t_,.05)*.5),b_,t_,1. if klein else 0.,.14 if klein else 0.])
def sonne(h):
    w=(h-13)*15;ho=math.radians(46);el=math.asin(max(-.3,min(1,math.sin(ho)*math.cos(math.radians(w))+.02)));a=math.radians(50+w)-(math.pi/2 if r=='halle' else 0);return [math.cos(el)*math.cos(a),math.sin(el),math.cos(el)*math.sin(a),0]
ST=[8,10.5,13,15.5,18];f4=lambda x:np.asarray(x,'f4').tobytes()
(A/f'{r}.szene').write_bytes(np.array([len(t),len(T),len(la),5]+[0]*12,'i4').tobytes()+f4(ort)+f4(n)+f4(T)+f4(FN)+f4(al)+f4(la)+f4([sonne(h) for h in ST]))
subprocess.run([A/'lichtbild',A/f'{r}.szene',A/f'{r}.f32',str(pr)],check=True)
E=np.fromfile(A/f'{r}.f32','f4').reshape(7,-1,2);from scipy import ndimage as nd
for i,name in enumerate(['himmel']+[f'sonne{str(h)}' for h in ST]+['lampe']):
    a=np.zeros((N,N));g=np.zeros((N,N),bool);a[Y,X]=E[i,:,0];g[Y,X]=E[0,:,1]<.35 # im Inneren anderer Körper: aus der Nachbarschaft füllen
    # entrauschen nur mit gültigen Nachbarn auf derselben Fläche
    ix=nd.distance_transform_edt(~g,return_distances=False,return_indices=True);a=a[ix[0],ix[1]]
    np.save(A/f'{r}_{name}.npy',a.astype('f4'))
print('gültig',g.mean().round(3))

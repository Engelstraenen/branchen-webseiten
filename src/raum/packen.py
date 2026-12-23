"""Aus den Blender-Zwischenständen (src/raum/aus) werden die Dateien der Seite: <raum>.bin (Netz, danach mit packen.mjs gestaucht) und <raum>-licht.webp."""
import numpy as np, sys, json, pathlib
from PIL import Image
from scipy import ndimage as nd
W=pathlib.Path(__file__).parents[2];A=W/'src/raum/aus';Z=W/'site/assets/raum'
FIGUR=19 # Platz in STOFFE
STUNDEN=['8','10.5','13','15.5','18']
def netz(r):
    V=np.load(A/f'{r}_fest.npy').astype(float);R=np.load(A/f'{r}_rest.npz');P=V[:,:3];lo,hi=P.min(0),P.max(0);sk=hi-lo
    # Ton je zusammenhängendem Teil: aus Dreiecksreihen über gleiche Punkte
    n=len(V);q=np.round(P*2000).astype(int);_,pid=np.unique(q,axis=0,return_inverse=True);pid=pid.ravel();T=pid.reshape(-1,3)
    from scipy.sparse import coo_matrix;from scipy.sparse.csgraph import connected_components
    k=pid.max()+1;m=coo_matrix((np.ones(len(T)*2),(np.r_[T[:,0],T[:,1]],np.r_[T[:,1],T[:,2]])),shape=(k,k));c=connected_components(m,directed=False)[1];ton=(np.sin(c*12.9898)*43758.5453%1*255).astype(int)[pid]
    fi=V[:,10].astype(int)==FIGUR
    if fi.any(): # Figur: statt Ton die Vertiefungen, in zwei Weiten
        E=np.unique(np.sort(np.concatenate([T[fi[::3]][:,[0,1]],T[fi[::3]][:,[1,2]],T[fi[::3]][:,[2,0]]]),1),axis=0);PU=np.zeros((k,3));PU[pid]=P;NU=np.zeros((k,3));NU[pid]=V[:,3:6];A_=coo_matrix((np.ones(len(E)*2),(np.r_[E[:,0],E[:,1]],np.r_[E[:,1],E[:,0]])),shape=(k,k)).tocsr();g=np.maximum(np.asarray(A_.sum(1)).ravel(),1);h=np.zeros(k);Q_=PU.copy()
        for i in range(12):
            Q_=(A_@Q_)/g[:,None]
            if i in(1,4,11):h+=((Q_-PU)*NU).sum(1)/{1:.0035,4:.007,11:.014}[i]
        for i in range(1):h=.5*h+.5*(A_@h)/g
        f_=np.unique(pid[fi]);print('Figur Vertiefung',np.percentile(h[f_],[5,25,50,75,95]).round(2));to=ton.copy();to[fi]=np.clip(150-h[pid[fi]]*75,0,255).astype(int);ton=to
    ort=np.zeros((n,4),'u2');ort[:,:3]=np.round((P-lo)/sk*65535);ort[:,3]=V[:,10].astype(int)|(ton<<8)
    nor=np.zeros((n,4),'i1');nor[:,:3]=np.round(V[:,3:6]/np.maximum(np.linalg.norm(V[:,3:6],axis=1,keepdims=True),1e-9)*127)
    uv=np.zeros((n,4),'i2');U=V[:,6:8];um=max(np.abs(U).max(),1);uv[:,:2]=np.round(U/um*32767);uv[:,2:]=np.round((V[:,8:10]*2-1)*32767)
    roh=np.concatenate([ort.view('u1').reshape(n,8),nor.view('u1').reshape(n,4),uv.view('u1').reshape(n,8)],1);b,i,inv=np.unique(roh,axis=0,return_index=True,return_inverse=True);inv=inv.ravel()
    # Glas
    gp,gn,gf=R['gp'],R['gn'],R['gf'];kopf=dict(raum=r,punkte=len(b),dreiecke=n//3,stride=20,lo=lo.tolist(),sk=sk.tolist(),uv=float(um),glasP=len(gp),glasF=len(gf))
    teile=[b.tobytes(),inv.astype('u4').tobytes(),gp.astype('f4').tobytes(),gn.astype('f4').tobytes(),gf.astype('u4').tobytes()]
    B=R['blatt'];kopf['blatt']=len(B)
    if len(B):
        # zwei Pflanzen: nach Entfernung getrennt, aber eine Liste; für kleine Geräte zufällig gemischt
        B=B[np.random.default_rng(1).permutation(len(B))];l0,l1=B[:,:3].min(0),B[:,:3].max(0);mi,ha=(l0+l1)/2,(l1-l0)/2;o=np.zeros((len(B),4),'i2');o[:,:3]=np.round((B[:,:3]-mi)/ha*32767);d=np.zeros((len(B),8),'i1');d[:,:3]=B[:,3:6]*127;d[:,3]=np.clip((B[:,9]/.12*2-1)*127,-127,127);d[:,4:7]=B[:,6:9]*127;d[:,7]=np.random.default_rng(2).integers(-127,127,len(B))
        teile.append(np.concatenate([o.view('u1').reshape(-1,8),d.view('u1').reshape(-1,8)],1).tobytes());kopf.update(blattM=mi.tolist(),blattH=ha.tolist())
    j=json.dumps(kopf).encode();j+=b' '*(-len(j)%4);(A/f'{r}.roh').write_bytes(np.array([len(j)],'u4').tobytes()+j+b''.join(teile));print(r,kopf['punkte'],'Punkte',kopf['dreiecke'],'Dreiecke')
def licht(r):
    f=lambda n:np.load(A/f'{r}_{n}.npy').astype(float)[::-1]
    def glatt(a,s): # kantentreu entrauschen
        m=nd.median_filter(a,3);b=nd.gaussian_filter(m,s);k=np.exp(-((m-b)/(.10*b+.01))**2);return m*(1-k)+b*k
    G=[glatt(f('himmel'),1.1)]+[glatt(f(f'sonne{h}'),.8) for h in STUNDEN]+[glatt(f('lampe'),.8)];mx=[]
    o=np.zeros((1024+512*3,1024),'u1')   # oben Himmel, darunter 6 kleine Bilder
    for i,g in enumerate(G):
        m=max(float(np.percentile(g,99.7)),1e-3);mx.append(m);b=(np.sqrt(np.clip(g/m,0,1))*255).round().astype('u1')
        if i==0:o[:1024]=b
        else:k=i-1;b=b if b.shape[0]==512 else np.asarray(Image.fromarray(b).resize((512,512),Image.BOX));o[1024+(k//2)*512:1536+(k//2)*512,(k%2)*512:(k%2)*512+512]=b
    Image.fromarray(o).save(Z/f'{r}-licht.webp',quality=80,method=6);Image.fromarray(o).resize((512,1280),Image.LANCZOS).save(Z/f'{r}-licht-m.webp',quality=82,method=6)
    p=W/'src/raum/js/licht.json';d=json.loads(p.read_text()) if p.exists() else {};d[r]=[round(x,4) for x in mx];p.write_text(json.dumps(d));print(r,'Licht',mx,(Z/f'{r}-licht.webp').stat().st_size//1024,'KB')
for r in sys.argv[1:]:
    netz(r)
    if (A/f'{r}_lampe.npy').exists():licht(r)

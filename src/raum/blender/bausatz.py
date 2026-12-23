"""Bausatz: alle Formen als numpy-Netze in Metern, Achsen wie in Three.js (x rechts, y hoch, z zum Betrachter).
Ein Netz ist dict(P,N,U,F,M,gew,uv1): Punkte, Normalen, Texturmaß in Metern, Dreiecke, Stoff je Dreieck, Dichte im Lichtbild, eigene Abwicklung."""
import numpy as np, math
STOFFE=['boden','kante','putz','decke','fels','creme','weiss','dunkel','blau','eiche','nuss','schwarz','topf','metall','naturstein','erde','rinde','terrasse','nass','figur','leuchte','rinne','bast']
S={n:i for i,n in enumerate(STOFFE)}
# mittlere Rückstrahlung je Stoff (linear) fürs Lichtbild
ALBEDO=dict(boden=(.50,.46,.40),kante=(.70,.63,.52),putz=(.74,.68,.59),decke=(.80,.76,.69),fels=(.50,.46,.38),creme=(.66,.60,.50),weiss=(.84,.83,.80),dunkel=(.05,.05,.05),blau=(.13,.21,.32),eiche=(.36,.22,.11),nuss=(.12,.07,.04),schwarz=(.02,.02,.02),topf=(.05,.05,.045),metall=(.55,.55,.55),naturstein=(.70,.65,.56),erde=(.10,.06,.04),rinde=(.22,.17,.12),terrasse=(.70,.63,.52),nass=(.40,.37,.31),figur=(.34,.30,.24),leuchte=(.8,.7,.55),rinne=(.05,.09,.14),bast=(.45,.33,.20))
def netz(P,N,U,F,m,gew=1.,uv1=None,LP=None):
    F=np.asarray(F,int); return dict(LP=F if LP is None else np.asarray(LP,int),P=np.asarray(P,float),N=np.asarray(N,float),U=np.asarray(U,float),F=F,M=np.full(len(F),S[m] if isinstance(m,str) else m),gew=gew,uv1=uv1)
def normalen(P,F):
    a=np.cross(P[F[:,1]]-P[F[:,0]],P[F[:,2]]-P[F[:,0]]); n=np.zeros_like(P)
    for k in range(3): np.add.at(n,F[:,k],a)
    return n/np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-12)
def kantig(P,F,grad=36):
    "Normalen je Dreiecksecke: weich nur zwischen Flächen, die weniger als grad gegeneinander kippen. Ergebnis (F*3,3)"
    g=np.cross(P[F[:,1]]-P[F[:,0]],P[F[:,2]]-P[F[:,0]]);l=np.maximum(np.linalg.norm(g,axis=1),1e-12);n=g/l[:,None];c=math.cos(math.radians(grad));A=np.zeros((len(F)*3,3));v=F.reshape(-1);o=np.argsort(v,kind='stable');gr=np.r_[0,np.nonzero(np.diff(v[o]))[0]+1,len(o)]
    for i in range(len(gr)-1):
        e=list(o[gr[i]:gr[i+1]])
        while e: # Gruppen bilden, vom größten Dreieck aus
            s=max(e,key=lambda k:l[k//3]);m=[k for k in e if k==s or n[k//3]@n[s//3]>c];w=sum(g[k//3] for k in m);w=w/max(np.linalg.norm(w),1e-12);
            for k in m:A[k]=w
            e=[k for k in e if k not in m]
    return A
def quader(x0,x1,y0,y1,z0,z1,m,fase=.006,gew=1.,faser=None):
    "Kasten mit gebrochenen Kanten, Flächen eben, Kanten weich schattiert. faser: Achse der Maserung (0,1,2)"
    lo=np.array([min(x0,x1),min(y0,y1),min(z0,z1)],float);hi=np.array([max(x0,x1),max(y0,y1),max(z0,z1)],float);g=hi-lo;f=min(fase,g.min()*.45)
    if faser is None: faser=int(np.argmax(g))
    P,N,U,F,LP=[],[],[],[],[];idx={} # LP: Fasen holen ihr Licht von der Nachbarfläche
    for a in range(3):
        for s in(0,1):
            b,c=(a+1)%3,(a+2)%3
            for i in(0,1):
                for j in(0,1):
                    p=np.zeros(3);p[a]=hi[a] if s else lo[a];p[b]=hi[b]-f if i else lo[b]+f;p[c]=hi[c]-f if j else lo[c]+f
                    n=np.zeros(3);n[a]=1 if s else -1;idx[(a,s,i,j)]=len(P);P.append(p);N.append(n)
                    q=[b,c]
                    if faser==b: q=[c,b]
                    U.append([p[q[0]]+(hi[a]*.37 if a!=1 else 0),p[q[1]]])
            q=[idx[(a,s,0,0)],idx[(a,s,1,0)],idx[(a,s,1,1)],idx[(a,s,0,1)]]
            if not s:q=q[::-1]
            F+=[[q[0],q[1],q[2]],[q[0],q[2],q[3]]];LP+=F[-2:]
    def ecke(a,s,v): # v: Vorzeichen (0/1) je Achse
        b,c=(a+1)%3,(a+2)%3;return idx[(a,s,v[b],v[c])]
    for a in range(3): # Kanten entlang Achse a
        b,c=(a+1)%3,(a+2)%3
        for sb in(0,1):
            for sc in(0,1):
                v0={a:0,b:sb,c:sc};v1={a:1,b:sb,c:sc};q=[ecke(b,sb,v0),ecke(b,sb,v1),ecke(c,sc,v1),ecke(c,sc,v0)];zu={q[0]:q[0],q[1]:q[1],q[2]:q[1],q[3]:q[0]}
                n=np.cross(P[q[1]]-P[q[0]],P[q[2]]-P[q[0]]);r=np.zeros(3);r[b]=sb*2-1;r[c]=sc*2-1
                if n@r<0:q=q[::-1]
                F+=[[q[0],q[1],q[2]],[q[0],q[2],q[3]]];LP+=[[zu[w] for w in t] for t in F[-2:]]
    for x in(0,1):
        for y in(0,1):
            for z in(0,1):
                v={0:x,1:y,2:z};q=[ecke(0,x,v),ecke(1,y,v),ecke(2,z,v)];LP.append([q[1]]*3);n=np.cross(P[q[1]]-P[q[0]],P[q[2]]-P[q[0]])
                if n@np.array([x*2-1,y*2-1,z*2-1])<0:q=q[::-1]
                F.append(q)
    return netz(P,N,U,F,m,gew,LP=LP)
def drehen(n,grad,um=(0,0,0),achse='y'):
    w=math.radians(grad);c,s=math.cos(w),math.sin(w);R={'y':np.array([[c,0,s],[0,1,0],[-s,0,c]]),'x':np.array([[1,0,0],[0,c,-s],[0,s,c]]),'z':np.array([[c,-s,0],[s,c,0],[0,0,1]])}[achse]
    um=np.array(um,float);return dict(n,P=(n['P']-um)@R.T+um,N=n['N']@R.T)
def schieben(n,x=0,y=0,z=0): return dict(n,P=n['P']+np.array([x,y,z],float))
def viele(L,f): return [f(n) for n in L]
def rohr(pfad,r,m,ecken=10,gew=.6,kappe=True):
    "Rohr entlang eines Linienzugs, r Zahl oder je Punkt"
    p=np.asarray(pfad,float);r=np.broadcast_to(np.asarray(r,float),(len(p),));t=np.gradient(p,axis=0);t/=np.linalg.norm(t,axis=1,keepdims=True)
    u=np.cross(t[0],[0.31,.2,.93]);u/=np.linalg.norm(u);P,N,U,F=[],[],[],[];l=np.concatenate([[0],np.cumsum(np.linalg.norm(np.diff(p,axis=0),axis=1))])
    for i in range(len(p)):
        u=u-t[i]*(u@t[i]);u/=np.linalg.norm(u);v=np.cross(t[i],u)
        for k in range(ecken+1):
            w=2*math.pi*k/ecken;n=u*math.cos(w)+v*math.sin(w);P.append(p[i]+n*r[i]);N.append(n);U.append([w*r.mean(),l[i]])
    e=ecken+1
    for i in range(len(p)-1):
        for k in range(ecken): a=i*e+k;F+=[[a,a+1,a+e],[a+1,a+e+1,a+e]]
    if kappe:
        for i,s in((0,-1),(len(p)-1,1)):
            b=len(P);P.append(p[i]);N.append(t[i]*s);U.append([0,l[i]])
            for k in range(ecken+1):P.append(P[i*e+k]);N.append(t[i]*s);U.append([P[i*e+k][0],P[i*e+k][2]])
            for k in range(ecken):F.append([b,b+1+k,b+2+k] if s>0 else [b,b+2+k,b+1+k])
    F=np.array(F);PP=np.array(P);n=np.cross(PP[F[:,1]]-PP[F[:,0]],PP[F[:,2]]-PP[F[:,0]]);f=np.einsum('ij,ij->i',n,np.array(N)[F].mean(1))<0;F[f]=F[f][:,::-1]
    return netz(P,N,U,F,m,gew)
def drehteil(profil,m,x=0,y=0,z=0,ecken=40,gew=.8):
    "Rotationskörper aus (r,h)-Profil"
    pr=np.asarray(profil,float);P,U=[],[];l=np.concatenate([[0],np.cumsum(np.linalg.norm(np.diff(pr,axis=0),axis=1))])
    for i,(r,h) in enumerate(pr):
        for k in range(ecken+1):w=2*math.pi*k/ecken;P.append([x+r*math.cos(w),y+h,z+r*math.sin(w)]);U.append([w*pr[:,0].max(),l[i]])
    e=ecken+1;F=[]
    for i in range(len(pr)-1):
        for k in range(ecken):a=i*e+k;F+=[[a,a+e,a+1],[a+1,a+e,a+e+1]]
    P=np.array(P);F=np.array(F);F=F[np.linalg.norm(np.cross(P[F[:,1]]-P[F[:,0]],P[F[:,2]]-P[F[:,0]]),axis=1)>1e-9]
    N=normalen(P,F);n0=N[0::e].copy();n1=N[ecken::e].copy();s=n0+n1;s/=np.maximum(np.linalg.norm(s,axis=1,keepdims=True),1e-9);N[0::e]=s;N[ecken::e]=s
    return netz(P,N,U,F,m,gew)
def gitterflaeche(P,m,U=None,gew=1.,uv1=True):
    "Fläche aus Punktgitter (a,b,3)"
    a,b=P.shape[:2];q=P.reshape(-1,3);i=np.arange(a*b).reshape(a,b);F=np.concatenate([np.stack([i[:-1,:-1],i[1:,:-1],i[:-1,1:]],-1).reshape(-1,3),np.stack([i[:-1,1:],i[1:,:-1],i[1:,1:]],-1).reshape(-1,3)])
    if U is None:
        lu=np.concatenate([np.zeros((1,b)),np.cumsum(np.linalg.norm(np.diff(P,axis=0),axis=2),0)]).mean(1);lv=np.concatenate([np.zeros((a,1)),np.cumsum(np.linalg.norm(np.diff(P,axis=1),axis=2),1)],1).mean(0);U=np.stack(np.meshgrid(lu,lv,indexing='ij'),-1).reshape(-1,2)
    return netz(q,normalen(q,F),U,F,m,gew,uv1=U.copy() if uv1 else None)

# ---------- Stoffe mit Simulation (Blender) ----------
def _bpy_netz(name,P,F):
    import bpy;me=bpy.data.meshes.new(name);me.from_pydata([(p[0],-p[2],p[1]) for p in P],[],[tuple(map(int,f)) for f in F]);o=bpy.data.objects.new(name,me);bpy.context.scene.collection.objects.link(o);return o
def _lies(o):
    import bpy;d=bpy.context.evaluated_depsgraph_get();e=o.evaluated_get(d);me=e.to_mesh();v=np.empty(len(me.vertices)*3);me.vertices.foreach_get('co',v);e.to_mesh_clear();v=v.reshape(-1,3);return np.stack([v[:,0],v[:,2],-v[:,1]],1)
_lager={}
def kissen(b,h,d,m,druck=6.,seed=0,n=22,keder=.006,gew=1.):
    """Genähtes Kissen: zwei Stoffbahnen, Rand vernäht, mit Druck aufgeblasen (Stoffsimulation). Liegt flach in xz, Mitte im Ursprung."""
    key=(b,h,d,druck,seed,n)
    if key not in _lager:
        import bpy
        nx,nz=n,max(8,int(n*h/b));r=np.random.default_rng(seed);x=np.linspace(-b/2,b/2,nx+1);z=np.linspace(-h/2,h/2,nz+1);X,Z=np.meshgrid(x,z,indexing='ij')
        # Seitenwand: d Höhe, Ecken leicht gerundet
        rand=np.maximum(np.abs(X)/(b/2),np.abs(Z)/(h/2));wulst=(1-rand**8)*.02
        ob=np.stack([X,d/2+wulst,Z],-1).reshape(-1,3);un=np.stack([X,-d/2-wulst,Z],-1).reshape(-1,3);i=np.arange((nx+1)*(nz+1)).reshape(nx+1,nz+1);off=len(ob)
        F=[]
        for a in range(nx):
            for c in range(nz):F+=[[i[a,c],i[a,c+1],i[a+1,c+1],i[a+1,c]],[off+i[a,c],off+i[a+1,c],off+i[a+1,c+1],off+i[a,c+1]]]
        rnd=[i[a,0] for a in range(nx)]+[i[nx,c] for c in range(nz)]+[i[a,nz] for a in range(nx,0,-1)]+[i[0,c] for c in range(nz,0,-1)]
        for k in range(len(rnd)):
            a,c=rnd[k],rnd[(k+1)%len(rnd)];F.append([a,c,off+c,off+a])
        P=np.concatenate([ob,un])+r.normal(0,.0012,(2*off,3));o=_bpy_netz('kissen',P,F);mo=o.modifiers.new('c','CLOTH');s=mo.settings;s.quality=6;s.mass=.25;s.tension_stiffness=22;s.compression_stiffness=22;s.shear_stiffness=8;s.bending_stiffness=.35;s.use_pressure=True;s.uniform_pressure_force=druck;s.shrink_min=-.07;s.effector_weights.gravity=0;s.air_damping=3
        sc=bpy.context.scene;mo.point_cache.frame_end=40
        for f in range(1,34):sc.frame_set(f)
        Q=_lies(o);bpy.data.objects.remove(o);sc.frame_set(1)
        # Vierecke -> Dreiecke, Abwicklung: oben, unten, Rand je eigene Insel
        T=[];
        for q in F:T+=[[q[0],q[1],q[2]],[q[0],q[2],q[3]]]
        T=np.array(T);V=np.einsum('ij,ij->i',np.cross(Q[T[:,1]]-Q[T[:,0]],Q[T[:,2]]-Q[T[:,0]]),Q[T].mean(1)-Q.mean(0))
        if V.sum()<0:T=T[:,::-1]
        _lager[key]=(Q,T,off,len(rnd),np.stack([X,Z],-1).reshape(-1,2))
    Q,T,off,nr,XZ=_lager[key];N=normalen(Q,T);U=np.concatenate([XZ,XZ+[b+.05,0]])
    # Randstreifen mit eigenen Punkten, damit Textur und Lichtbild nicht verzerren
    rand=T[-2*nr:];kern=T[:-2*nr];q=np.unique(rand);neu={v:k+len(Q) for k,v in enumerate(q)};P2=np.concatenate([Q,Q[q]]);N2=np.concatenate([N,N[q]])
    w=np.arctan2(Q[q][:,2]/h,Q[q][:,0]/b)/(2*np.pi)+.5;U2=np.concatenate([U,np.stack([w*2*(b+h),np.where(q<off,.0,max(d,.03))+h+.1],1)])
    R=np.vectorize(neu.get)(rand)
    # Umlauf bei w=0/1 trennen
    ex=U2[R][:,:,0];br=(ex.max(1)-ex.min(1))>(b+h);R2=R.copy();zusatz=[]
    for k in np.where(br)[0]:
        for j in range(3):
            if U2[R[k,j],0]<(b+h): zusatz.append((R[k,j]));R2[k,j]=len(P2)+len(zusatz)-1
    if zusatz:
        zz=np.array(zusatz);P2=np.concatenate([P2,P2[zz]]);N2=np.concatenate([N2,N2[zz]]);U2=np.concatenate([U2,U2[zz]+[2*(b+h),0]])
    return netz(P2,N2,U2,np.concatenate([kern,R2]),m,gew,uv1=U2.copy())
def decke_auf_bett(b,l,hoehe,ueber,m,seed=1,nx=64):
    "Bettdecke: Stoffbahn fällt auf die Matratze. b=Breite (z), l=Länge (x); Ursprung Mitte Matratzenoberkante"
    import bpy
    B,L=b+2*ueber,l+ueber;nz=int(nx*B/L);x=np.linspace(-l/2+.42,-l/2+.42+L-.30,nx);z=np.linspace(-B/2,B/2,nz);X,Z=np.meshgrid(x,z,indexing='ij');r=np.random.default_rng(seed)
    P=np.stack([X,np.full_like(X,.10)+r.normal(0,.004,X.shape)+.03*np.sin(X*5+Z*2),Z],-1).reshape(-1,3);i=np.arange(nx*nz).reshape(nx,nz);F=np.stack([i[:-1,:-1],i[:-1,1:],i[1:,1:],i[1:,:-1]],-1).reshape(-1,4)
    k=quader(-l/2,l/2,-hoehe,0,-b/2,b/2,'weiss',fase=.07);c=_bpy_netz('matratze',k['P'],k['F']);c.modifiers.new('k','COLLISION');c.collision.thickness_outer=.012;c.collision.cloth_friction=18
    g=_bpy_netz('boden',np.array([[-4,-hoehe-.22,-4],[4,-hoehe-.22,-4],[4,-hoehe-.22,4],[-4,-hoehe-.22,4.]]),[[0,3,2,1]]);g.modifiers.new('k','COLLISION')
    o=_bpy_netz('decke',P,F);mo=o.modifiers.new('c','CLOTH');s=mo.settings;s.quality=8;s.mass=.45;s.tension_stiffness=18;s.compression_stiffness=18;s.shear_stiffness=6;s.bending_stiffness=1.4;s.air_damping=2.;mo.collision_settings.distance_min=.012;mo.collision_settings.use_self_collision=True;mo.collision_settings.self_distance_min=.012;mo.point_cache.frame_end=90
    sc=bpy.context.scene
    for f in range(1,81):sc.frame_set(f)
    Q=_lies(o)
    for q in(o,c,g):bpy.data.objects.remove(q)
    sc.frame_set(1);G=Q.reshape(nx,nz,3)
    from numpy import roll
    for _ in range(2): # glätten wie Daunen
        G[1:-1,1:-1]=G[1:-1,1:-1]*.5+(G[2:,1:-1]+G[:-2,1:-1]+G[1:-1,2:]+G[1:-1,:-2])*.125
    n=gitterflaeche(G,m)
    if n['N'][:,1].mean()<0:n['F']=n['F'][:,::-1];n['N']=-n['N']
    # Rückseite als zweite Lage 2,5 cm tiefer am Rand: Saum
    return n
def stein_koerper(kugeln,aufl,m,seed=0,rau=.012,glatt=2,ziel=6000,gew=1.6):
    "Verwitterte Steinfigur aus weich verschmolzenen Kapseln: [(a,b,ra,rb)], über Voxel-Remesh"
    import bpy
    A=np.array([k[0] for k in kugeln],float);Bm=np.array([k[1] for k in kugeln],float);ra=np.array([k[2] for k in kugeln]);rb=np.array([k[3] for k in kugeln]);lo=np.minimum(A,Bm).min(0)-.25;hi=np.maximum(A,Bm).max(0)+.25
    ach=[np.arange(lo[i],hi[i],aufl) for i in range(3)];X=np.stack(np.meshgrid(*ach,indexing='ij'),-1);e=np.zeros(X.shape[:3]);k=26.
    for a,b,r0,r1 in zip(A,Bm,ra,rb):
        ab=b-a;t=np.clip(((X-a)@ab)/max(ab@ab,1e-9),0,1);dd=np.linalg.norm(X-a-t[...,None]*ab,axis=-1)-(r0+(r1-r0)*t);e+=np.exp(-k*dd)
    dd=-np.log(np.maximum(e,1e-30))/k;r=np.random.default_rng(seed);from numpy.fft import rfftn,irfftn,fftfreq,rfftfreq
    s=X.shape[:3];kk=np.sqrt(fftfreq(s[0])[:,None,None]**2+fftfreq(s[1])[None,:,None]**2+rfftfreq(s[2])[None,None,:]**2);kk[0,0,0]=1;ns=irfftn(rfftn(r.standard_normal(s))*kk**-1.9*np.exp(-(.02/kk)**2),s);ns/=ns.std();dd=dd+ns*rau
    P,F=oberflaeche(dd,lo,aufl);o=_bpy_netz('figur',P,F);
    if len(F)>ziel:
        mo=o.modifiers.new('d','DECIMATE');mo.ratio=ziel/len(F)
    d=bpy.context.evaluated_depsgraph_get();me=o.evaluated_get(d).to_mesh();me.calc_loop_triangles();v=np.array([w.co[:] for w in me.vertices]);f=np.array([t.vertices[:] for t in me.loop_triangles]);bpy.data.objects.remove(o)
    P=np.stack([v[:,0],v[:,2],-v[:,1]],1);N=normalen(P,f);U=np.stack([P[:,0]+P[:,2]*.7,P[:,1]],1);return netz(P,N,U,f,m,gew)
def skulptur(gruppen,abzug,aufl,m,seed=0,ziel=14000,gew=2.2,rau=.0026):
    "Fein modellierte Steinfigur: Gruppen von (Verschmelzung k, [Teile]); Teile ('k',a,b,ra,rb) Kapsel oder ('b',mitte,halb,rundung) Block. abzug wird herausgenommen. Voxelnetz, verwittert"
    import bpy
    from numpy.fft import rfftn,irfftn,fftfreq,rfftfreq
    pk=[];
    for k,T in gruppen:
        for t in T:pk+=[np.minimum(t[1],t[2])-max(t[3:]),np.maximum(t[1],t[2])+max(t[3:])] if t[0]=='k' else [np.subtract(t[1],t[2])-t[3],np.add(t[1],t[2])+t[3]]
    pk=np.array(pk);lo=pk.min(0)-.04;hi=pk.max(0)+.04;X=np.stack(np.meshgrid(*[np.arange(lo[i],hi[i],aufl) for i in range(3)],indexing='ij'),-1).astype('f4')
    def d(t):
        if t[0]=='k':a,c=np.array(t[1],'f4'),np.array(t[2],'f4');ab=c-a;w=np.clip(((X-a)@ab)/max(ab@ab,1e-9),0,1);return np.linalg.norm(X-a-w[...,None]*ab,axis=-1)-(t[3]+(t[4]-t[3])*w)
        q=np.abs(X-np.array(t[1],'f4'))-np.array(t[2],'f4')+t[3];return np.linalg.norm(np.maximum(q,0),axis=-1)+np.minimum(q.max(-1),0)-t[3]
    F0=[]
    for k,T in gruppen:
        e=np.zeros(X.shape[:3]);
        for t in T:e+=np.exp(-k*np.clip(d(t),-1,1.2))
        F0.append(-np.log(np.maximum(e,1e-300))/k)
    e=sum(np.exp(-150*np.clip(f,-1,1.2)) for f in F0);D=-np.log(np.maximum(e,1e-300))/150
    for t in abzug:
        a=-d(t);h=np.clip(.5+.5*(a-D)/.006,0,1);D=D*(1-h)+a*h+.006*h*(1-h)
    s=X.shape[:3];kk=np.sqrt(fftfreq(s[0],aufl)[:,None,None]**2+fftfreq(s[1],aufl)[None,:,None]**2+rfftfreq(s[2],aufl)[None,None,:]**2);kk[0,0,0]=1;r=np.random.default_rng(seed)
    f=lambda b,tief,hoch:(lambda n:n/n.std())(irfftn(rfftn(r.standard_normal(s))*kk**-b*np.exp(-(tief/kk)**2)*np.exp(-(kk/hoch)**2),s))
    D=D+f(2.0,3,60)*rau+np.maximum(f(1.2,14,55)-1.5,0)*.0042+np.abs(f(2.,5,40))*rau*.9
    P,F=oberflaeche(D,lo,aufl);o=_bpy_netz('figur',P,F);n=len(F)*2//len(F[0])*1 if len(F[0])==4 else len(F)
    for i in range(3):
        if n<ziel*1.1:break
        mo=o.modifiers.new('d','DECIMATE');mo.ratio=max(.02,ziel/n);n=len(o.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh().polygons)
    me=o.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh();me.calc_loop_triangles();v=np.array([w.co[:] for w in me.vertices]);g=np.array([t.vertices[:] for t in me.loop_triangles]);bpy.data.objects.remove(o);print('Skulptur',s,len(g))
    P=np.stack([v[:,0],v[:,2],-v[:,1]],1);return netz(P,normalen(P,g),np.stack([P[:,0]+P[:,2]*.7,P[:,1]],1),g,m,gew)
def oberflaeche(D,lo,a):
    "Surface Nets: Nullfläche eines Abstandsfelds (ohne Fremdpaket)"
    s=np.array(D.shape);innen=D<0;c=np.zeros(s-1);from itertools import product
    ecken=list(product((0,1),repeat=3));w=[innen[e[0]:s[0]-1+e[0],e[1]:s[1]-1+e[1],e[2]:s[2]-1+e[2]] for e in ecken];summe=sum(x.astype(int) for x in w);akt=(summe>0)&(summe<8);idx=np.full(akt.shape,-1);idx[akt]=np.arange(akt.sum());ix=np.argwhere(akt);acc=np.zeros((len(ix),3));cnt=np.zeros(len(ix))
    for e0 in ecken:
        for k in range(3):
            if e0[k]:continue
            e1=list(e0);e1[k]=1;d0=D[tuple((ix+e0).T)];d1=D[tuple((ix+e1).T)];q=(d0<0)!=(d1<0);t=np.where(q,d0/np.where(q,d0-d1,1),0);p=np.tile(np.array(e0,float),(len(ix),1));p[:,k]=t;acc[q]+=p[q];cnt+=q
    P=(ix+acc/cnt[:,None])*a+lo;F=[]
    for k in range(3):
        b,c=(k+1)%3,(k+2)%3;sl0=[slice(1,-1)]*3;sl0[k]=slice(0,-1);sl1=[slice(1,-1)]*3;sl1[k]=slice(1,None);A=innen[tuple(sl0)];B=innen[tuple(sl1)];q=np.argwhere(A!=B);ori=A[tuple(q.T)];q=q+1;q[:,k]-=1
        def v(db,dc):
            r=q.copy();r[:,b]-=db;r[:,c]-=dc;return idx[tuple(r.T)]
        Q=np.stack([v(0,0),v(1,0),v(1,1),v(0,1)],1);Q[~ori]=Q[~ori][:,::-1];F+=[Q[:,[0,1,2]],Q[:,[0,2,3]]]
    return P,np.concatenate(F)

# ---------- Pflanzen ----------
def baum(seed,hoehe,krone,stamm,x=0,y=0,z=0,neigung=(.0,.0),blatt=(.055,.012),anzahl=5200,ast=4,haengend=.35,stoff='rinde',teilung=(.42,.22),reisig=0):
    """Verzweigter Baum: Holz als Rohre, Blätter als einzelne kleine Rauten (kein Bild).
    Gibt (Netze, Blätter[n,10]) zurück; Blatt = Ort xyz, Richtung xyz, Flächennormale xyz, Größe"""
    r=np.random.default_rng(seed);H=[];zweige=[]
    def ast_(p,d,l,rad,tiefe):
        n=max(4,int(l/.09));pf=[np.array(p,float)];dd=np.array(d,float)
        for i in range(n):
            dd=dd+r.normal(0,.10 if tiefe else .055,3)+np.array([0,.035 if tiefe<2 else -.03*haengend,0]);dd/=np.linalg.norm(dd);pf.append(pf[-1]+dd*l/n)
        pf=np.array(pf);rr=np.linspace(rad,rad*(.62 if tiefe<ast else .25),n+1)
        if tiefe==0:rr=rr*(1+.35*np.exp(-np.linspace(0,l,n+1)/.10))
        H.append(rohr(pf,rr,stoff,ecken=[12,8,6,4,3][min(tiefe,4)],gew=[.6,.4,.2,.1,.1][min(tiefe,4)],kappe=False))
        if tiefe>=ast-1:zweige.append((pf,rr))
        if tiefe<ast:
            k=[3,3,3,4][min(tiefe,3)]+int(r.integers(0,2))
            for j in range(k):
                t=1. if j==0 and tiefe<2 else r.uniform(.42,1);q=pf[min(n,int(t*n))];a=r.uniform(0,2*np.pi) if tiefe else j*2*np.pi/k+r.uniform(-.4,.4);u=np.cross(dd,[.3,.1,.9]);u/=np.linalg.norm(u);v=np.cross(dd,u);w=r.uniform(.45,.95) if j or tiefe>1 else .25
                nd=dd*np.cos(w)+(u*np.cos(a)+v*np.sin(a))*np.sin(w);ast_(q,nd,l*r.uniform(.55,.8)*(krone if tiefe==0 else 1),max(rad*r.uniform(.45,.62),.0035),tiefe+1)
    def reiser(pf): # feine Zweige quer zum Ast, daran die Blätter paarweise: gibt der Krone Tiefe (Holz unter 3 mm wird nicht gebaut)
        i=r.uniform(.15,1)*(len(pf)-1);k=min(int(i),len(pf)-2);o=pf[k]+(pf[k+1]-pf[k])*(i-k);tg=pf[k+1]-pf[k];tg/=np.linalg.norm(tg);s=r.normal(0,1,3);s-=tg*(s@tg);s/=np.linalg.norm(s);d=tg*r.uniform(.2,.9)+s*.9+np.array([0,.25,0]);l=r.uniform(.10,.30);n=3;q=[o]
        for _ in range(n):d=d+r.normal(0,.16,3)+np.array([0,-.16*haengend-.03,0]);d/=np.linalg.norm(d);q.append(q[-1]+d*l/n)
        return np.array(q)
    d0=np.array([neigung[0],1,neigung[1]]);d0/=np.linalg.norm(d0);ast_((x,y,z),d0,hoehe*teilung[0],stamm,0)
    B=[];g=np.array([len(p) for p,_ in zweige],float);g/=g.sum()
    if reisig:
        for (pf,_),q in zip(zweige,g):
            for _ in range(max(1,int(round(q*anzahl/reisig)))):
                z=reiser(pf);w0=r.uniform(0,np.pi);m=max(2,reisig//2)
                for j in range(m):
                    t=(.12+.88*(j+r.uniform(-.25,.25))/max(m-1,1));t=min(max(t,.05),1)*(len(z)-1);i=min(int(t),len(z)-2);o=z[i]+(z[i+1]-z[i])*(t-i);tg=z[i+1]-z[i];tg/=np.linalg.norm(tg);u=np.cross(tg,[.2,.95,.1]);u/=np.linalg.norm(u);v=np.cross(tg,u);w=w0+j*np.pi/2+r.normal(0,.35);s=u*np.cos(w)+v*np.sin(w)
                    for vz in(1,-1):
                        di=tg*r.uniform(.45,.9)+s*vz*r.uniform(.6,1.)+np.array([0,r.uniform(-.35,.1),0]);di/=np.linalg.norm(di);nn=np.cross(di,r.normal(0,.6,3)+np.array([0,1.2,0]));nn=np.cross(nn,di);nn/=np.linalg.norm(nn);B.append([*(o+s*vz*.002),*di,*nn,blatt[0]*r.uniform(.6,1.15)])
        return H,np.array(B)
    for (pf,_),q in zip(zweige,g):
        for _ in range(max(1,int(round(q*anzahl)))):
            t=r.uniform(.12,1)*(len(pf)-1);i=min(int(t),len(pf)-2);o=pf[i]+(pf[i+1]-pf[i])*(t-i);tg=pf[i+1]-pf[i];tg/=np.linalg.norm(tg);s=r.normal(0,1,3);s-=tg*(s@tg);s/=np.linalg.norm(s);di=tg*.75+s*.75+np.array([0,-.25*haengend,0]);di/=np.linalg.norm(di);nn=np.cross(di,r.normal(0,1,3)+np.array([0,1.2,0]));nn=np.cross(nn,di);nn/=np.linalg.norm(nn);B.append([*(o+s*.004),*di,*nn,blatt[0]*r.uniform(.6,1.15)])
    return H,np.array(B)

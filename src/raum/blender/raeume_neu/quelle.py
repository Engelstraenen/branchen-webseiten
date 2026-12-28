"""Quelle (Panel 2): Rinne aus Kalkstein bergauf zum Rundbogen im Fels. Wasser in vier flachen Stufen, rechts die Brüstung mit Knick, links der große Block."""
import numpy as np, math
from bausatz import *
Q=quader
def sechs(e,m,fase=.010,gew=1.):
    "Quader mit freien Ecken e[i][j][k] (i Länge, j Höhe, k Breite), Kanten gebrochen"
    e=np.asarray(e,float);l=np.linalg.norm(e[1]-e[0],axis=-1).mean();h=np.linalg.norm(e[:,1]-e[:,0],axis=-1).mean();b=np.linalg.norm(e[:,:,1]-e[:,:,0],axis=-1).mean()
    n=Q(0,l,0,h,0,b,m,fase,gew,faser=0);t=n['P']/[l,h,b];P=np.zeros_like(t)
    for i in(0,1):
        for j in(0,1):
            for k in(0,1):P+=(np.where(i,t[:,0],1-t[:,0])*np.where(j,t[:,1],1-t[:,1])*np.where(k,t[:,2],1-t[:,2]))[:,None]*e[i,j,k]
    F=n['F'].copy();N=n['N'].copy();dreh=np.linalg.det(np.stack([e[1,0,0]-e[0,0,0],e[0,1,0]-e[0,0,0],e[0,0,1]-e[0,0,0]]))<0
    if dreh:F=F[:,::-1]
    for f in range(6):
        q=F[2*f];g=np.cross(P[q[1]]-P[q[0]],P[q[2]]-P[q[0]]);N[4*f:4*f+4]=g/max(np.linalg.norm(g),1e-9)
    U=n['U']+np.array([e[0,0,0,2]*.7+e[0,0,0,0],e[0,0,0,1]]);return dict(n,P=P,N=N,F=F,LP=n['LP'][:,::-1] if dreh else n['LP'],U=U)
def fels(kaesten,m='fels',aufl=.1,seed=0,rund=.3,gross=(1.6,.30),klein=(.55,.07),rau=.02,kluft=.12,gew=.45,streck=1.35,naht=.25,lage=0.,ab=None,kameras=None,unten=None,glatt=0):
    """Gewachsener Fels: Kästen weich verschmolzen, darauf gebrochene Flächen in zwei Größen (Zelle, Tiefe), Klüfte, Lagen.
    Stetig gerechnet, damit beim Ausdünnen keine Spitzen entstehen. Textur und Lichtbild nach geglätteter Hauptrichtung = wenige Inseln"""
    import bpy
    from numpy.fft import rfftn,irfftn,fftfreq,rfftfreq
    K=np.array([[min(a,b) for a,b in((k[0],k[1]),(k[2],k[3]),(k[4],k[5]))]+[max(a,b) for a,b in((k[0],k[1]),(k[2],k[3]),(k[4],k[5]))] for k in kaesten],float);rnd=.15+gross[1]*2+klein[1]*2+3*rau;lo=K[:,:3].min(0)-rnd;hi=K[:,3:].max(0)+rnd
    X=np.stack(np.meshgrid(*[np.arange(lo[i],hi[i],aufl) for i in range(3)],indexing='ij'),-1);s=X.shape[:3];D=np.full(s,1e3)
    for k in K:
        mi=(k[:3]+k[3:])/2;h=np.maximum((k[3:]-k[:3])/2-rund,.02);q=np.abs(X-mi)-h;d=np.linalg.norm(np.maximum(q,0),axis=-1)+np.minimum(q.max(-1),0)-rund;w=np.clip(.5+.5*(D-d)/naht,0,1);D=D*(1-w)+d*w-naht*w*(1-w)
    kk=np.sqrt(fftfreq(s[0],aufl)[:,None,None]**2+fftfreq(s[1],aufl)[None,:,None]**2+rfftfreq(s[2],aufl)[None,None,:]**2);kk[0,0,0]=1;r=np.random.default_rng(seed)
    f=lambda b,tief:(lambda n:n/n.std())(irfftn(rfftn(r.standard_normal(s))*kk**-b*np.exp(-(tief/kk)**2),s))
    band=np.nonzero(np.abs(D).ravel()<rnd)[0];XX=X.reshape(-1,3)[band];v=np.stack([f(2.2,.25).ravel()[band] for _ in range(3)],1)
    def brechen(z,tief,fuge):
        Y=(XX+v*z*.13)*[1,1/streck,1]/z;c0=np.floor(Y).astype(int);W=np.zeros(len(Y));S_=np.zeros(len(Y));d1=np.full(len(Y),9.);d2=d1.copy();h=lambda c,q:(np.sin(c[:,0]*127.1+c[:,1]*311.7+c[:,2]*74.7+q*19.3+seed*3.7)*43758.5453)%1
        for a in(-1,0,1):
            for b in(-1,0,1):
                for c in(-1,0,1):
                    C=c0+[a,b,c];o=C+.5+np.stack([h(C,1),h(C,2),h(C,3)],1)*.8-.4;t=Y-o;d=np.linalg.norm(t,axis=1);e=np.exp(-d*d*13);W+=e;S_+=e*((h(C,4)-.5)*1.5+(t*(np.stack([h(C,5),h(C,6)*.9+.35,h(C,7)],1)-.5)).sum(1)*2.4);g=d<d1;d2=np.where(g,d1,np.minimum(d2,d));d1=np.where(g,d,d1)
        k=(d2-d1)*z;return tief*S_/W+fuge*np.exp(-(k/(1.5*aufl))**2)
    E=brechen(gross[0],gross[1],kluft)+brechen(klein[0],klein[1],kluft*.35)
    if lage:E+=lage*np.sin(XX[:,1]*2*np.pi/1.15+v[:,1]*1.4)
    n=f(2.1,.8).ravel()[band];E+=rau*n+rau*1.2*np.abs(f(2.0,1.2).ravel()[band]);D=D.ravel();D[band]+=E;D=D.reshape(s)
    if ab is not None:D=np.maximum(D,ab(X))
    for _ in range(glatt): # Löcher von einer Zelle Größe schließen
        for a in range(3):q=np.pad(D,[(1,1) if i==a else (0,0) for i in range(3)],mode='edge');h=[slice(None)]*3;v_=[slice(None)]*3;h[a]=slice(0,-2);v_[a]=slice(2,None);D=D*.5+(q[tuple(h)]+q[tuple(v_)])*.25
    P,F=oberflaeche(D,lo,aufl);n0=len(F);T=np.arange(len(P)) # lose Krümel weg
    while True:
        k=T.copy();m_=T[F].min(1)
        for j in range(3):np.minimum.at(k,F[:,j],m_)
        k=k[k]
        if (k==T).all():break
        T=k
    z_=np.bincount(T[F[:,0]],minlength=len(P));F=F[z_[T[F[:,0]]]>.04*len(F)]
    # Gitterpunkte auf die wahre Fläche ziehen, Normalen aus dem Abstandsfeld
    G=np.stack(np.gradient(D,aufl),-1)
    def probe(A,p):
        q=np.clip((p-lo)/aufl,0,np.array(s)-1.001);c=q.astype(int);t=q-c;o=0
        for a in(0,1):
            for b in(0,1):
                for e in(0,1):w=(t[:,0] if a else 1-t[:,0])*(t[:,1] if b else 1-t[:,1])*(t[:,2] if e else 1-t[:,2]);o=o+(w[:,None] if A.ndim==4 else w)*A[c[:,0]+a,c[:,1]+b,c[:,2]+e]
        return o
    N=probe(G,P);N/=np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-9)
    if kameras is not None: # Rückseiten, die keine Kamera je sieht, und Bodenflächen weglassen
        g=np.cross(P[F[:,1]]-P[F[:,0]],P[F[:,2]]-P[F[:,0]]);g/=np.maximum(np.linalg.norm(g,axis=1,keepdims=True),1e-12);m_=P[F].mean(1);zu=np.zeros(len(F),bool)
        for k in np.asarray(kameras,float):d=k-m_;zu|=(g*d).sum(1)>-.30*np.linalg.norm(d,axis=1)
        if unten is not None:zu&=m_[:,1]>unten
        F=F[zu];b,i=np.unique(F,return_inverse=True);P=P[b];N=N[b];F=i.reshape(-1,3)
    print('Fels',s,n0,'->',len(F),flush=True);return huelle(P,N,F,m,gew)
def huelle(P,N,t,m,gew):
    "Abwicklung nach geglätteter Hauptrichtung: wenige, große Inseln"
    w=np.cross(P[t[:,1]]-P[t[:,0]],P[t[:,2]]-P[t[:,0]])
    for _ in range(6):
        k=np.zeros_like(P)
        for j in range(3):np.add.at(k,t[:,j],w)
        w=k[t].sum(1);w/=np.maximum(np.linalg.norm(w,axis=1,keepdims=True),1e-12)
    a=np.abs(w).argmax(1);kl_=a*2+(np.take_along_axis(w,a[:,None],1)[:,0]>0)
    # kleine Inseln der Nachbarrichtung zuschlagen, sonst werden sie im Lichtbild zu dunklen Flecken
    e_=np.sort(np.concatenate([t[:,[0,1]],t[:,[1,2]],t[:,[2,0]]]),1);fa=np.tile(np.arange(len(t)),3);o_=np.lexsort((e_[:,1],e_[:,0]));g_=np.nonzero((e_[o_[1:]]==e_[o_[:-1]]).all(1))[0];A_,B_=fa[o_[g_]],fa[o_[g_+1]]
    for _ in range(6):
        T=np.arange(len(t));q=kl_[A_]==kl_[B_]
        while True:
            k=T.copy();np.minimum.at(k,A_[q],T[B_[q]]);np.minimum.at(k,B_[q],T[A_[q]]);k=k[k]
            if (k==T).all():break
            T=k
        winzig=np.bincount(T,minlength=len(t))[T]<26;st_=np.zeros((len(t),6))
        for x_,y_ in((A_,B_),(B_,A_)):
            j_=kl_[x_]!=kl_[y_];np.add.at(st_,(T[x_[j_]],kl_[y_[j_]]),1)
        st_=st_[T];neu=np.where(winzig&(st_.sum(1)>0),st_.argmax(1),kl_)
        if (neu==kl_).all():break
        kl_=neu
    a=kl_//2;vz=kl_%2;c=np.repeat(kl_,3);aa=c//2;v,i,j=np.unique(t.ravel()*6+c,return_index=True,return_inverse=True);e=t.ravel()[i];PP=P[e];aa=aa[i];U=np.where((aa==0)[:,None],PP[:,[2,1]],np.where((aa==1)[:,None],PP[:,[0,2]],PP[:,[0,1]]))
    return netz(PP,N[e],U,j.reshape(-1,3),m,gew,uv1=U+np.stack([c[i]*200.,0*aa],1))
def sichtbar(R,blicke,ring=2,luft=.35):
    """Nur behalten, was eine Kamera auf ihrer Fahrt wirklich sieht (mit Saum). blicke = [(x,y,z,Drehung,halber Winkel seitlich, nach oben, nach unten)]"""
    from mathutils.bvhtree import BVHTree
    from mathutils import Vector
    P=np.concatenate([n['P'] for n in R]);o=np.cumsum([0]+[len(n['P']) for n in R]);F=np.concatenate([n['F']+o[i] for i,n in enumerate(R)]);B=BVHTree.FromPolygons(P.tolist(),F.tolist());m=P[F].mean(1);an=np.zeros(len(F),bool)
    for x,y,z,dr,ws,wo,wu in blicke:
        k=np.array([x,y,z]);d=m-k;l=np.linalg.norm(d,axis=1);w=math.radians(dr);v=-(d[:,0]*math.sin(w)+d[:,2]*math.cos(w));s_=d[:,0]*math.cos(w)-d[:,2]*math.sin(w);t=np.tan(np.radians([ws,wo,wu]));q=(v>.1)&(np.abs(s_)<v*t[0])&(d[:,1]<v*t[1])&(-d[:,1]<v*t[2])&~an;c=Vector(k)
        for i in np.nonzero(q)[0]:
            e=B.ray_cast(c,Vector(d[i]/l[i]),l[i]);an[i]=e[0] is None or e[3]>l[i]-luft
    _,g=np.unique(np.round(P*5e3).astype(np.int64),axis=0,return_inverse=True);g=g.ravel()[F]
    for _ in range(ring):k=np.zeros(g.max()+1,bool);k[g[an].ravel()]=True;an=k[g].any(1)
    Z=[];q=np.cumsum([0]+[len(n['F']) for n in R])
    for i,n in enumerate(R):
        f=n['F'][an[q[i]:q[i+1]]]
        if len(f):b,j=np.unique(f,return_inverse=True);Z.append(dict(n,P=n['P'][b],N=n['N'][b],U=n['U'][b],uv1=None if n['uv1'] is None else n['uv1'][b],F=j.reshape(-1,3),LP=j.reshape(-1,3),M=n['M'][an[q[i]:q[i+1]]]))
    print('sichtbar',len(F),'->',an.sum(),flush=True);return Z
KAM=[(-.4,1.9,2.4),(-.36,2.,-.3),(-.2,2.25,-3.5),(-1.,2.2,2.6),(.4,2.4,-3.)]
def krone(z):return .46+.08*max(0.,-5.-z)
def mauer(L,ort,unten,gew=1.1,fuge=.003):
    "Mauer aus Werkstücken: ort = [(z, x innen, x außen)], Körper und Abdeckung"
    for (z0,a0,b0),(z1,a1,b1) in zip(ort,ort[1:]):
        n=max(1,round(math.hypot(z1-z0,a1-a0)/1.75))
        for i in range(n):
            s,t=i/n,(i+1)/n;d=fuge/max(abs(z1-z0),.2);s+=d;t-=d;p=[(z0+(z1-z0)*q,a0+(a1-a0)*q,b0+(b1-b0)*q) for q in(s,t)]
            for y0,y1,v,m in((None,-.085,0.,'terrasse'),(-.085,0.,.022,'kante')):
                L.append(sechs([[[(a-v,(unten if y0 is None else krone(z)+y0),z),(b+v,(unten if y0 is None else krone(z)+y0),z)],[(a-v,krone(z)+y1,z),(b+v,krone(z)+y1,z)]] for z,a,b in p],m,.012,gew))
def buschel(r,x,y,z,n,breite,hoch,g=.10,steil=.9):
    "Halme und Blätter eines kleinen Busches"
    B=[]
    for _ in range(n):
        w=r.uniform(0,6.283);q=r.random()**.6;o=np.array([x+math.cos(w)*q*breite,y+hoch*(1-q*q)*r.uniform(.05,1),z+math.sin(w)*q*breite]);d=np.array([math.cos(w)*q*1.1,steil,math.sin(w)*q*1.1])+r.normal(0,.4,3);d/=np.linalg.norm(d);n_=np.cross(d,r.normal(0,1,3));n_/=np.linalg.norm(n_);B.append([*o,*d,*n_,g*r.uniform(.6,1.15)])
    return np.array(B)
def kiefer(seed,x,y,z,h,nadeln):
    "Kiefer: gebogener Stamm, Äste von 30 % der Höhe an, dichte Nadelpolster an den Zweigen, dunkler Kern"
    r=np.random.default_rng(seed);H=[];n=14;t=np.linspace(0,1,n);st=np.stack([x+.10*np.sin(t*4.2)*h*.3+t*t*.12,y+t*h,z+.10*np.sin(t*5+1)],1);rad=np.linspace(.075,.014,n)*(1+.6*np.exp(-t*14));H.append(rohr(st,rad,'rinde',8,.5,False));B=[];sp=[];kern=[]
    for k in range(30):
        u=.31+.68*(k/29)**.95;i=u*(n-1);j=min(int(i),n-2);p=st[j]+(st[j+1]-st[j])*(i-j);w=k*2.39996+r.uniform(-.5,.5);l=h*.36*math.sin(min(1.,(1.06-u)/.62)*math.pi*.5)*r.uniform(.62,1.15);d=np.array([math.cos(w),r.uniform(.15,.5)+u*.6,math.sin(w)]);d/=np.linalg.norm(d);m=5;pf=[p]
        for q in range(m):d=d+r.normal(0,.13,3)+[0,.06,0];d/=np.linalg.norm(d);pf.append(pf[-1]+d*l/m)
        pf=np.array(pf);H.append(rohr(pf,np.linspace(.024*(1.25-u),.005,m+1),'rinde',4,.15,False))
        for q in range(5):
            v=r.uniform(.35,1) if q else 1.;i=v*m;j=min(int(i),m-1);o=pf[j]+(pf[j+1]-pf[j])*(i-j);s=d*.4+r.normal(0,.55,3)*[1,.4,1]+[0,.25,0];s/=np.linalg.norm(s);R_=h*r.uniform(.050,.082)*(1.15-.35*u);e=o+s*l*r.uniform(.05,.28);sp.append((e,R_))
    je=max(6,nadeln//len(sp))
    for o,R_ in sp: # Polster: Nadeln stehen vom flachen Kern nach außen und oben
        for _ in range(je):
            d=r.normal(0,1,3)*[1,.75,1]+[0,.35,0];d/=np.linalg.norm(d);q=o+d*[R_,R_*.55,R_]*r.uniform(.15,.95);d2=d+r.normal(0,.35,3)+[0,.25,0];d2/=np.linalg.norm(d2);n_=np.cross(d2,r.normal(0,1,3));n_/=np.linalg.norm(n_);B.append([*q,*d2,*n_,.115*r.uniform(.65,1.0)])
    return H,np.array(B)
def bau():
    L=[];blatt=[];r=np.random.default_rng(6)
    # Rinne: linke Wand, rechte Brüstung mit Knick
    mauer(L,[(-16.6,-.88,-.5),(-2.6,-.88,-.5)],-.6)
    mauer(L,[(-16.6,.5,.88),(-5.4,.5,.98),(-4.1,.86,1.66),(3.6,1.72,2.86)],-4.)
    # Kopf der linken Wand und Absatz, auf dem man steht
    L+=[sechs([[[(-1.62,-.6,z),(-.5,-.6,z)],[(-1.62,.36,z),(-.5,.36,z)]] for z in(-2.58,-1.75)],'terrasse',.012,1.2),sechs([[[(-1.66,.363,z),(-.478,.363,z)],[(-1.66,.46,z),(-.478,.46,z)]] for z in(-2.58,-1.72)],'kante',.012,1.3)]
    for a,b in((-1.72,-.62),(-.6,.55),(.57,1.7),(1.72,3.6)):L.append(Q(-2.4,-.5,-.6,-.0,a,b,'terrasse',.010,1.1,faser=2))
    # Schwellen unter den Überläufen
    for z,y in((-2.3,-.05),(-5.0,.30),(-9.5,.65),(-13.5,1.0)):L.append(Q(-.52,.52 if z<-6 else .72 if z<-3 else 1.12,-.6,y-.035,z-.42,z,'nass',.015,1.2))
    L.append(Q(-.52,.52,-.6,1.385,-19.5,-16.2,'nass',.03,1.1))
    # Bogen aus Keilsteinen
    R0,R1,YB,n=.5,.80,2.12,9
    for i in range(n):
        a,b=math.pi*i/n+.006,math.pi*(i+1)/n-.006;aus_=.05*(i%2);p=lambda w,q,z:(q*math.cos(w),YB+q*math.sin(w),z);e=[[[np.array(p(w,q,z)) for z in(-16.62,-16.02)] for q in(R0,R1+aus_)] for w in(a,b)];V=[(e[1][0][1],e[0][0][1],e[0][1][1],e[1][1][1]),(e[0][0][0],e[0][0][1],e[1][0][1],e[1][0][0]),(e[0][1][1],e[0][1][0],e[1][1][0],e[1][1][1]),(e[0][0][0],e[0][1][0],e[0][1][1],e[0][0][1]),(e[1][0][1],e[1][1][1],e[1][1][0],e[1][0][0])];mi=np.mean([x for v in V for x in v],0);P_,N_,U_,F_=[],[],[],[]
        for v in V: # ohne Fase, damit die vereinfachte Handy-Fassung sie nicht zerlegt
            v=np.array(v);g=np.cross(v[1]-v[0],v[2]-v[0]);g/=np.linalg.norm(g)
            if g@(v.mean(0)-mi)<0:v=v[::-1];g=-g
            k=len(P_);h=np.abs(g).argmax();P_+=list(v);N_+=[g]*4;U_+=[np.delete(x,h) for x in v];F_+=[[k,k+1,k+2],[k,k+2,k+3]]
        L.append(netz(P_,N_,U_,F_,'naturstein',2.2))
    for s in(-1,1):
        for y0,y1,b in((.9,1.52,.86),(1.53,YB-.006,.80)):L.append(Q(s*.5,s*b,y0,y1,-16.62,-16.02,'naturstein',.014,1.3))
    L+=[Q(-.8,.8,.8,3.2,-19.6,-19.4,'erde',.01,.3),Q(-.8,-.505,.8,3.2,-19.4,-16.96,'erde',.01,.3),Q(.505,.8,.8,3.2,-19.4,-16.96,'erde',.01,.3),Q(-.8,.8,2.95,3.2,-19.4,-16.96,'erde',.01,.3)]
    L+=[Q(-1.05,-.52,.8,3.3,-16.95,-16.72,'fels',.02,.6),Q(.52,1.05,.8,3.3,-16.95,-16.72,'fels',.02,.6),Q(-1.05,1.05,2.66,3.3,-16.96,-16.73,'fels',.02,.6)]
    R=[]
    # Fels um den Bogen: links hoch hinauf, rechts in Stufen hinab
    K=[(-6.5,-.62,-1.,9.8,-21.,-16.85),(.62,2.5,-3.,5.0,-21.,-16.8),(-1.,1.,2.95,7.2,-21.,-16.75),(-1.,1.3,5.4,8.8,-21.,-17.5),(2.2,3.9,-4.,3.6,-20.5,-17.0),(3.6,5.2,-5.,1.9,-20.,-17.1)]
    bogen=lambda X:-np.maximum(np.maximum(np.where(X[...,1]>2.12,np.hypot(X[...,0],X[...,1]-2.12),np.abs(X[...,0]))-.74,-19.6-X[...,2]),.6-X[...,1])
    R.append(fels(K,seed=31,kameras=KAM,unten=.2,aufl=.19,rund=.35,gross=(1.9,.36),klein=(.7,.09),rau=.022,lage=.05,gew=.5,ab=bogen))
    # Felswand links der Rinne
    R.append(fels([(-7.,-1.75,-1.,8.6,-17.6,-11.),(-7.,-2.4,-1.,7.0,-11.8,-7.0),(-2.7,-1.2,-1.,3.7,-17.,-13.2),(-2.8,-1.5,-1.,2.0,-13.8,-10.2),(-7.,-3.2,5.,10.,-17.,-9.)],seed=33,kameras=KAM,unten=-.2,aufl=.185,rund=.4,gross=(2.0,.40),klein=(.75,.10),rau=.024,lage=.05,gew=.45,streck=1.7))
    # Der große Block vorn links
    R.append(fels([(-6.4,-2.35,-1.,5.8,-5.0,-.7),(-5.6,-1.98,1.0,4.3,-4.1,-1.0),(-5.6,-2.35,-1.,1.6,-4.0,.4),(-6.,-2.5,-1.,5.0,-1.6,1.4),(-3.6,-1.75,-1.,.02,-3.4,-1.2)],seed=52,kameras=KAM,unten=-.3,aufl=.115,rund=.75,naht=.6,gross=(2.6,.34),klein=(.8,.06),rau=.016,kluft=.07,gew=.9,streck=1.5))
    # Behauener Block und Bruch zwischen Fels und Rinne
    R+=[fels([(-2.2,-1.10,-.3,1.10,-6.0,-4.7)],m='naturstein',seed=37,kameras=KAM,aufl=.065,rund=.06,gross=(1.5,.03),klein=(.4,.015),rau=.007,kluft=0,gew=1.1),fels([(-2.1,-1.1,-.3,.72,-7.6,-6.2),(-2.5,-1.0,-.3,.30,-4.8,-2.5),(-1.75,-1.12,.1,.54,-3.9,-3.2),(-2.2,-1.05,-.3,1.10,-10.4,-7.6)],seed=39,kameras=KAM,unten=-.25,aufl=.10,rund=.12,naht=.08,gross=(.9,.10),klein=(.35,.03),rau=.012,kluft=.06,gew=.7)]
    # Hang rechts unter der Brüstung
    R.append(fels([(.98,2.9,-6.,1.9,-17.,-13.4),(.98,3.5,-6.,1.05,-14.,-10.4),(1.1,4.4,-6.,.30,-11.,-7.2),(1.3,3.6,-6.,-.45,-7.6,-4.8),(3.,5.6,-7.,-.9,-16.5,-8.),(2.8,5.0,-7.,-1.9,-8.4,-2.4)],seed=41,kameras=KAM,unten=-5.,aufl=.185,rund=.3,gross=(1.5,.30),klein=(.6,.09),rau=.024,lage=.05,gew=.4))
    from mathutils.bvhtree import BVHTree
    from mathutils import Vector
    o=np.cumsum([0]+[len(n['P']) for n in R]);baum_=BVHTree.FromPolygons(np.concatenate([n['P'] for n in R]).tolist(),np.concatenate([n['F']+o[i] for i,n in enumerate(R)]).tolist())
    def boden(x,y,z): # Pflanzen stehen auf dem Fels, nicht in der Luft
        e=baum_.ray_cast(Vector((x,y+1.3,z)),Vector((0,-1,0)));return e[0].y if e[0] else None
    L+=sichtbar(R,[(x,y,z,0,56,64,52) for x,y,z in KAM])
    # Kiefer und Grün
    H,b=kiefer(8,3.2,(boden(3.2,1.2,-9.2) or .13)-.08,-9.2,4.1,13500);L+=H;blatt.append(b)
    for x,y,z,n,br,ho in((-1.62,.68,-6.75,240,.30,.34),(-1.35,1.05,-8.4,220,.24,.42),(-1.7,.30,-4.3,170,.20,.26),(-1.2,.30,-3.4,110,.16,.16),(-1.3,2.05,-11.3,260,.30,.36),(-2.05,3.5,-14.3,240,.34,.40),(1.75,5.35,-17.4,300,.45,.35),(.6,6.75,-17.2,240,.35,.35),(3.1,3.85,-17.6,260,.4,.35),(1.9,1.0,-11.3,260,.4,.35),(2.2,.3,-8.2,340,.45,.42),(2.6,1.85,-14.6,240,.4,.35),(3.9,.3,-7.9,320,.5,.5),(4.1,-1.8,-4.4,360,.55,.55),(2.1,-.35,-5.6,240,.4,.35)):
        q=boden(x,y,z)
        if q is None:print('Fels ohne Boden',x,y,z,flush=True)
        if q is not None:blatt.append(buschel(r,x,q-.04,z,n,br,ho))
    return dict(L=L,glas=[],blatt=np.concatenate(blatt),wasser=[],flaechen=[(-.5,1.7,-5.,3.6)],lampen=[])

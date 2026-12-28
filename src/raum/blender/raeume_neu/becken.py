"""Kapitel Becken (Panel 7), 17 m über dem Meer. Blick nach +z: Meer links (+x), Wand mit Wasserfall rechts (-x).
Die kleinen Helfer oben (klotz, prisma, schirm, liege, yacht …) sparen Dreiecke, weil hier alles vielfach steht; bucht.py benutzt sie mit."""
from bausatz import *

# ---------- Helfer ----------
def _flach(P,m,gew=.6,U=None):
    "Vierecke [n,4,3] mit eigener Normale je Fläche"
    P=np.asarray(P,float);n=len(P);N=np.cross(P[:,1]-P[:,0],P[:,3]-P[:,0]);k=np.linalg.norm(N,axis=1)<1e-9;N[k]=np.cross(P[k,2]-P[k,1],P[k,3]-P[k,1]);N/=np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-9)
    if U is None:
        a=np.abs(N).argmax(1);U=np.where((a==0)[:,None,None],P[:,:,[2,1]],np.where((a==1)[:,None,None],P[:,:,[0,2]],P[:,:,[0,1]]))
    i=np.arange(n)[:,None]*4;return netz(P.reshape(-1,3),np.repeat(N,4,0),U.reshape(-1,2),np.concatenate([i+[0,1,2],i+[0,2,3]]),m,gew)
def klotz(x0,x1,y0,y1,z0,z1,m,w=0.,unten=False,gew=.6,um=None):
    "Kasten ohne Fase: 10 Dreiecke (Boden offen). w dreht um die Mitte"
    x0,x1=sorted((x0,x1));y0,y1=sorted((y0,y1));z0,z1=sorted((z0,z1));e=lambda *p:[list(q) for q in p]
    Q=[e((x0,y1,z0),(x0,y1,z1),(x1,y1,z1),(x1,y1,z0)),e((x0,y0,z1),(x1,y0,z1),(x1,y1,z1),(x0,y1,z1)),e((x1,y0,z0),(x0,y0,z0),(x0,y1,z0),(x1,y1,z0)),e((x1,y0,z1),(x1,y0,z0),(x1,y1,z0),(x1,y1,z1)),e((x0,y0,z0),(x0,y0,z1),(x0,y1,z1),(x0,y1,z0))]
    if unten:Q.append(e((x0,y0,z0),(x1,y0,z0),(x1,y0,z1),(x0,y0,z1)))
    n=_flach(Q,m,gew);return drehen(n,w,um=um or ((x0+x1)/2,0,(z0+z1)/2)) if w else n
def rund(p,n=1,zu=False):
    "Ecken brechen (Chaikin); offene Züge behalten Anfang und Ende"
    p=np.array(p,float)
    for _ in range(n):
        q=np.roll(p,-1,0);a=p*.75+q*.25;b=p*.25+q*.75;r=np.stack([a,b],1).reshape(-1,2)
        p=r if zu else np.concatenate([p[:1],r[1:-3],p[-1:]])
    return p
def prisma(um,a,b,m,loecher=(),achse='y',gew=.6,seite=None,unten=False):
    "Vieleck (Liste 2D) zwischen a und b. achse y: (x,z), achse z: (x,y), achse x: (z,y). Löcher gehen durch, ihre Laibung wird gebaut"
    from mathutils import Vector;from mathutils.geometry import tessellate_polygon
    um=[np.array(um,float)]+[np.array(l,float) for l in loecher];alle=np.concatenate(um);T=np.array(tessellate_polygon([[Vector((p[0],p[1],0)) for p in u] for u in um]))
    d=lambda q,t:{'y':lambda:np.stack([q[:,0],np.full(len(q),t),q[:,1]],1),'z':lambda:np.stack([q[:,0],q[:,1],np.full(len(q),t)],1),'x':lambda:np.stack([np.full(len(q),t),q[:,1],q[:,0]],1)}[achse]()
    A=dict(x=0,y=1,z=2)[achse];L=[]
    for t,s in((b,1),(a,-1)):
        if s<0 and achse=='y' and not unten:continue
        P=d(alle,t);F=T.copy();n=np.cross(P[F[:,1]]-P[F[:,0]],P[F[:,2]]-P[F[:,0]])[:,A]*s<0;F[n]=F[n][:,::-1];N=np.zeros_like(P);N[:,A]=s;L.append(netz(P,N,alle,F,m,gew))
    for k,u in enumerate(um): # Seiten
        v=np.roll(u,-1,0);l=np.linalg.norm(v-u,axis=1);s=np.r_[0,np.cumsum(l)];p0,p1,q0,q1=d(u,a),d(v,a),d(u,b),d(v,b);Q=np.stack([p0,p1,q1,q0],1);U=np.stack([np.stack([s[:-1],np.full(len(u),a)],1),np.stack([s[1:],np.full(len(u),a)],1),np.stack([s[1:],np.full(len(u),b)],1),np.stack([s[:-1],np.full(len(u),b)],1)],1)
        fl=.5*np.sum(u[:,0]*v[:,1]-v[:,0]*u[:,1]);e=v-u;au=np.stack([e[:,1],-e[:,0]],1)*(1 if (fl>0)==(k==0) else -1);n=_flach(Q,seite or m,gew,U*(.55 if seite else 1));so=d(au,0);so[:,A]=0
        for i in range(len(u)):
            if n['N'][i*4]@so[i]<0:n['N'][i*4:i*4+4]*=-1;f=[i,i+len(u)];n['F'][f]=n['F'][f][:,::-1]
        n['LP']=n['F'];L.append(n)
    return L
def bogen(x,b,h,y=0.,n=7):
    "Umriss einer Bogenöffnung: Mitte x, Breite b, Scheitelhöhe h"
    r=b/2;w=np.linspace(0,np.pi,n);return [(x-r,y),(x+r,y)]+[(x+r*math.cos(q),y+h-r+r*math.sin(q)) for q in w]
def mauer(zug,y,L,h=.92,d=.36,m='naturstein',unten=.05,deckel='kante'):
    "Brüstung entlang eines Linienzugs (x,z): Mauerwerk mit Abdeckplatte"
    zug=np.array(zug,float)
    for a,b in zip(zug[:-1],zug[1:]):
        l=np.linalg.norm(b-a)
        if l<.05:continue
        w=-math.degrees(math.atan2(b[1]-a[1],b[0]-a[0]));c=(a+b)/2;L+=[klotz(c[0]-l/2-d*.3,c[0]+l/2+d*.3,y-unten,y+h-.09,c[1]-d/2,c[1]+d/2,m,w),klotz(c[0]-l/2-d*.42,c[0]+l/2+d*.42,y+h-.09,y+h,c[1]-d/2-.05,c[1]+d/2+.05,deckel,w)]
def schirm(x,y,z,r=1.55,h=2.35,w=0.,m='weiss'):
    "Sonnenschirm: acht Bahnen mit Saum, Stock. 56 Dreiecke"
    a=np.radians(np.arange(13)*30+w);R=lambda q,hh:np.stack([x+q*np.cos(a),np.full(13,y+hh),z+q*np.sin(a)],1);s=np.array([x,y+h+.50,z]);r1,r2,r3=R(r*.52,h+.30),R(r,h),R(r*1.0,h-.14);Q=[]
    for i in range(12):Q+=[[s,s,r1[i+1],r1[i]],[r1[i],r1[i+1],r2[i+1],r2[i]],[r2[i],r2[i+1],r3[i+1],r3[i]]]
    n=_flach(Q,m,.8);return [n,klotz(x-.03,x+.03,y,y+h+.3,z-.03,z+.03,'nuss',gew=.2),klotz(x-.26,x+.26,y,y+.07,z-.26,z+.26,'kante',gew=.4)]
def liege(x,y,z,w=0.,polster='creme',holz='eiche',lehne=32):
    "Sonnenliege, Kopf bei -z (vor der Drehung)"
    k=drehen(klotz(-.29,.29,.36,.44,-.68,.0,polster),lehne,um=(0,.36,0),achse='x');L=[klotz(-.33,.33,.24,.31,-.95,.98,holz),klotz(-.31,.31,.0,.24,-.72,-.64,holz,gew=.2),klotz(-.31,.31,.0,.24,.70,.78,holz,gew=.2),klotz(-.29,.29,.31,.41,.0,.94,polster),k]
    return [schieben(drehen(n,w),x,y,z) for n in L]
BUSCH=[]
def busch(x,y,z,r,B,L,seed=0,n=None,h=.8):
    "Kleiner dunkler Kern für Schatten; das Laub kommt als gescannter Strauch aus js (buesche)"
    q=np.random.default_rng(seed);ri,se=3,6;P=[]
    for i in range(ri+1):
        t=np.pi*.62*i/ri
        for j in range(se):p=2*np.pi*j/se+i*.4;f=r*.55;P.append([x+f*math.sin(t)*math.cos(p),y+f*h*(.45+math.cos(t)*.75),z+f*math.sin(t)*math.sin(p)])
    P=np.array(P);F=[]
    for i in range(ri):
        for j in range(se):a,b=i*se+j,i*se+(j+1)%se;F+=[[a,b,a+se],[b,b+se,a+se]]
    F=np.array(F);N=normalen(P,F);c=np.array([x,y+.3*r,z])
    if ((P-c)*N).sum()<0:F=F[:,::-1];N=-N
    L.append(netz(P,N,P[:,[0,2]]+P[:,[1,1]],F,'erde',.5))
    for i in range(3):w=i*2.1+seed;BUSCH.append([round(float(v),2) for v in(x+math.cos(w)*r*.32,y-.12*r,z+math.sin(w)*r*.32,r*q.uniform(1.5,2.0))])
def merke(name):
    import json,os
    open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../js/raeume',name+'-busch.json'),'w').write(json.dumps(BUSCH));BUSCH.clear()
def strauch(x,y,z,r,B,L,seed=0):
    q=np.random.default_rng(seed)
    for i in range(3):w=i*2.2+seed;busch(x+math.cos(w)*r*.55,y+q.uniform(-.15,.1)*r,z+math.sin(w)*r*.55,r*q.uniform(.5,.85),B,L,seed*5+i)
def baumchen(x,y,z,h,r,B,L,seed=0):
    q=np.random.default_rng(seed);L.append(rohr([(x,y-.1,z),(x+.12*h*.3,y+h*.45,z+.08),(x+.05,y+h*.8,z)],[.13,.10,.07],'rinde',6,.3,False))
    for i in range(3):w=i*2.1+seed;busch(x+math.cos(w)*r*.5,y+h*.72+q.uniform(0,.5)*r,z+math.sin(w)*r*.5,r*q.uniform(.62,.8),B,L,seed*7+i,int(90*r**1.5))
def yacht(x,y,z,l,w):
    "Motoryacht, Bug bei +x vor der Drehung: Rumpf aus Querschnitten, Aufbau, dunkles Fensterband"
    b=l*.125;t=np.linspace(0,1,9);R=[]
    for u in t:
        k=(1-max(0,(u-.45)/.55)**2.4);f=l*.075+l*.045*u*u;X=(u-.5)*l;R.append([[X+l*.05*u**3,f,b*k],[X+l*.02*u**3,l*.02,b*k*.92],[X-l*.05*u**3,-.35,b*k*.55]])
    R=np.array(R);G=np.concatenate([R*[1,1,-1],R[:,::-1]],1);g=gitterflaeche(G,'decke',gew=.7,uv1=False)
    if (g['N'][:,2]*g['P'][:,2]).sum()<0:g['F']=g['F'][:,::-1];g['N']=-g['N']
    L=[dict(g,LP=g['F'])];o=R[:,0]*[1,1,-1];i=R[:,0];L.append(_flach([[o[k]-[0,.12,0],i[k]-[0,.12,0],i[k+1]-[0,.12,0],o[k+1]-[0,.12,0]] for k in range(8)],'eiche',.6));L.append(_flach([[R[0,2]*[1,1,-1],R[0,2],R[0,0],R[0,0]*[1,1,-1]]],'decke'))
    f=l*.075
    def aufbau(x0,x1,y0,y1,br,sch,m):q=[[x0,y0,-br],[x0,y0,br],[x1,y0,br],[x1,y0,-br]];p=[[x0+sch*.3,y1,-br*.86],[x0+sch*.3,y1,br*.86],[x1-sch,y1,br*.86],[x1-sch,y1,-br*.86]];return _flach([[q[0],q[1],p[1],p[0]],[q[1],q[2],p[2],p[1]],[q[2],q[3],p[3],p[2]],[q[3],q[0],p[0],p[3]],[p[0],p[1],p[2],p[3]]],m)
    L+=[aufbau(-.26*l,.27*l,f*.9,f+.05*l,b*.80,.03*l,'decke'),aufbau(-.25*l,.262*l,f+.05*l,f+.085*l,b*.775,.055*l,'schwarz'),aufbau(-.31*l,.19*l,f+.085*l,f+.105*l,b*.80,.02*l,'decke'),aufbau(-.12*l,.10*l,f+.105*l,f+.145*l,b*.55,.05*l,'schwarz'),aufbau(-.18*l,.05*l,f+.145*l,f+.16*l,b*.58,.01*l,'decke'),klotz(-.13*l,-.12*l,f+.16*l,f+.24*l,-.04,.04,'decke'),klotz(-.45*l,-.32*l,f*.9,f*1.12,-b*.6,b*.6,'creme')]
    return [schieben(drehen(n,w),x,y,z) for n in L]
def haus(L,x0,x1,y0,y1,z0,z1,vorn=(),meer=(),bruest=True,m='naturstein',d=.5,zurueck=False):
    """Weiß verputzter Steinbau mit Bogenöffnungen (x, Breite, Höhe, Schwelle) in der Wand bei z0 (oder z1) und (z, …) in der Wand bei x1; Dach begehbar mit Brüstung"""
    zz=(z1-d,z1) if zurueck else (z0,z0+d);r=lambda a,b:[(a,y0),(b,y0),(b,y1),(a,y1)]
    L+=prisma(r(x0,x1),*zz,m,[bogen(x,b,h,y0+s) for x,b,h,s in vorn],'z');L+=prisma(r(z0+(0 if zurueck else d),z1-(d if zurueck else 0)),x1-d,x1,m,[bogen(x,b,h,y0+s) for x,b,h,s in meer],'x')
    i=1.7;L+=[klotz(x0,x1-(i if meer else d),y0,y1-.05,z0+(i if vorn and not zurueck else d),z1-(i if vorn and zurueck else 0),'bast',gew=.15),klotz(x0,x1,y1-.25,y1,z0,z1,'terrasse'),klotz(x0,x1-d,y0-.2,y0+.03,z0+d,z1,'terrasse',gew=.2)]
    if bruest:
        q=[(x0,z1-.2),(x1-.2,z1-.2),(x1-.2,z0+.2),(x0,z0+.2)];mauer(q,y1,L,.85,.34,m)

def klippe(kaesten,aufl=.4,ziel=3000,rau=.5,bank=.25,zelle=2.4,rund=1.,weich=1.2,seed=0,m='fels',gew=.3,weg=None,grad=46,kluft=.55):
    """Große Felsmasse: Kästen weich verschmolzen, breites Rauschen, gebrochene Blöcke mit Klüften.
    weg(P) sagt, welche Stellen nie zu sehen sind (fallen weg)"""
    import bpy;from mathutils.kdtree import KDTree;from numpy.fft import rfftn,irfftn,fftfreq,rfftfreq
    K=np.array([[min(k[0:2]),min(k[2:4]),min(k[4:6]),max(k[0:2]),max(k[2:4]),max(k[4:6])] for k in kaesten],float);p=1.2+3*rau+3*bank;lo=K[:,:3].min(0)-p;hi=K[:,3:].max(0)+p;X=np.stack(np.meshgrid(*[np.arange(lo[i],hi[i],aufl) for i in range(3)],indexing='ij'),-1);e=np.zeros(X.shape[:3])
    for k in K:
        q=np.abs(X-(k[:3]+k[3:])/2)-((k[3:]-k[:3])/2-rund);d=np.linalg.norm(np.maximum(q,0),axis=-1)+np.minimum(q.max(-1),0)-rund;e+=np.exp(-np.clip(d,-12,30)*3/weich)
    D=-np.log(np.maximum(e,1e-300))*weich/3;s=X.shape[:3];kk=np.sqrt(fftfreq(s[0],aufl)[:,None,None]**2+fftfreq(s[1],aufl)[None,:,None]**2+rfftfreq(s[2],aufl)[None,None,:]**2);kk[0,0,0]=1;r=np.random.default_rng(seed)
    f=lambda a,b:(lambda n:n/n.std())(irfftn(rfftn(r.standard_normal(s))*kk**-2.6*np.exp(-(a/kk)**2-(kk/b)**2),s))
    D=D+f(.06,.35)*rau;v=np.stack([f(.15,.5) for _ in range(3)],-1)*zelle*.09;st=np.array([1,1.5,1]);Y=((X+v)*st).reshape(-1,3);g=(hi-lo)*st;n=int(np.prod(g)/zelle**3)+8;q=lo*st+r.random((n,3))*g;kd=KDTree(n);[kd.insert(c,j) for j,c in enumerate(q)];kd.balance();nah=np.nonzero(np.abs(D).ravel()<3.2*bank+aufl)[0];z=np.zeros(D.size);vor=np.clip(r.normal(0,1,n),-1.6,1.6);kip=r.normal(0,.30,(n,3))+[0,-.35,0]
    for j in nah:
        a,b=kd.find_n(Y[j],2);i=a[1];t=Y[j]-q[i];z[j]=min(2.,max(-2.,vor[i]*.8+t@kip[i]))*bank+bank*kluft*math.exp(-((b[2]-a[2])/(zelle*.13))**2)
    P,F=oberflaeche(D+z.reshape(s),lo,aufl)
    if weg is not None:F=F[~weg(P)[F].all(1)]
    # lose Splitter entfernen
    w=np.arange(len(P))
    for _ in range(400):
        a=w.copy();mi=a[F].min(1)
        for k in range(3):np.minimum.at(w,F[:,k],mi)
        w=w[w]
        if (w==a).all():break
    c=np.bincount(w[F[:,0]],minlength=len(P));F=F[c[w[F[:,0]]]>160];u,F=np.unique(F,return_inverse=True);F=F.reshape(-1,3);P=P[u]
    me=bpy.data.meshes.new('k');me.from_pydata([(a[0],-a[2],a[1]) for a in P],[],F.tolist());o=bpy.data.objects.new('k',me);bpy.context.scene.collection.objects.link(o);mo=o.modifiers.new('d','DECIMATE');mo.ratio=min(1,ziel/len(F));t=o.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh();t.calc_loop_triangles();v=np.array([a.co[:] for a in t.vertices]);T=np.array([a.vertices[:] for a in t.loop_triangles]);bpy.data.objects.remove(o)
    P=np.stack([v[:,0],v[:,2],-v[:,1]],1);N=kantig(P,T,grad);g=np.cross(P[T[:,1]]-P[T[:,0]],P[T[:,2]]-P[T[:,0]]);a=np.repeat(np.abs(g).argmax(1),3);PP=P[T].reshape(-1,3);U=np.where((a==0)[:,None],PP[:,[2,1]],np.where((a==1)[:,None],PP[:,[0,2]],PP[:,[0,1]]));K_=np.concatenate([np.repeat(T.reshape(-1,1),1,1),np.round(N*200),a[:,None]],1);_,i,j=np.unique(K_,axis=0,return_index=True,return_inverse=True);print('Klippe',s,len(T));return netz(PP[i],N[i],U[i]*.7,j.reshape(-1,3),m,gew)

# ---------- Kapitel ----------
BECKEN=[(18.4,-20.5),(20.4,-18.2),(23.4,-15.2),(27.2,-11.6),(30.2,-8.2),(29.8,-4.2),(26.6,-1.6),(24.4,.8),(22.8,3.4),(18,3.9),(13.6,3.5),(11.9,1.4),(10.9,-1.0),(11.2,-4.9),(6.6,-5.3),(4.5,-7.2),(4.6,-10.6),(7.2,-14.2),(9.0,-17.4),(9.8,-20.5)]
def bau():
    L,B=[],[];r=np.random.default_rng(7);S=lambda *a,**k:L.extend(schirm(*a,**k));G=lambda *a,**k:L.extend(liege(*a,**k))
    b=rund(BECKEN,1)
    # Terrasse rund um das Becken, ein Stück; das Wasser reicht darunter
    aussen=[(1.0,-20.5),(-3,-14),(-3,13),(8,16),(25,15),(33,12.5),(35.5,6),(35.8,-3),(35,-9),(31.5,-14.2),(27.5,-20.5)];L+=prisma(list(map(tuple,b))+aussen[::-1],-.75,0,'terrasse')
    for p,q in zip(b[:-1],b[1:]): # heller Beckenrand
        l=np.linalg.norm(q-p);n=np.array([q[1]-p[1],p[0]-q[0]])/l;c=(p+q)/2+n*.19;L.append(klotz(c[0]-l/2-.06,c[0]+l/2+.06,-.3,.05,c[1]-.26,c[1]+.26,'kante',-math.degrees(math.atan2(q[1]-p[1],q[0]-p[0]))))
    # niedrige Stufe, darunter das kleine Becken
    L+=[klotz(9.0,18.6,-1.9,-.085,-20.98,-20.35,'nass'),klotz(9.2,18.6,-1.9,-.62,-21.5,-20.98,'nass')]
    L+=prisma([(2,-30),(9.4,-30),(9.4,-20.7),(2,-20.7)],-2.4,-1.0,'terrasse')+prisma([(9.4,-30),(20.6,-30),(20.6,-28.3),(9.4,-28.3)],-7,-1.0,'terrasse',seite='naturstein')
    # Rinne links davon mit Brücke
    L+=[klotz(18.45,18.95,-2.4,-.62,-28.3,-20.9,'kante'),klotz(20.35,20.95,-6.4,-.62,-28.3,-19.0,'naturstein'),klotz(18.2,21.3,-.42,-.12,-24.6,-23.2,'kante',unten=True)]
    mauer([(20.65,-28.3),(20.65,-24.8)],-.62,L,.9,.4);mauer([(20.65,-23.0),(20.65,-20.6)],-.62,L,.9,.4)
    L+=[klotz(20.9,21.9,-8,-.2,-20.46,-19.9,'naturstein')]
    # rechter Liegestreifen, etwas höher, mit Mauer zum Becken
    st=[(-2,-30),(6.6,-30),(7.6,-19.5),(6.0,-15.4),(3.6,-12.2),(-2,-12.2)];L+=prisma(st,-1.0,.75,'terrasse',seite='naturstein');mauer([(6.45,-29.8),(7.4,-19.5),(5.8,-15.5),(3.5,-12.4)],.75,L,.62,.42)
    for i,z in enumerate((-28.2,-25.9,-23.5,-21.2,-18.9,-16.6,-14.3)):
        x=[4.3,4.5,4.7,4.9,4.4,3.3,2.0][i];G(x,.75,z,88+r.uniform(-6,6),lehne=r.uniform(20,40));G(x,.75,z+.85,88+r.uniform(-6,6),lehne=r.uniform(20,40));S(x-1.2,.75,z-.75,1.45,w=i*13)
    # Bastion links am Becken: hohe Mauer nach außen, sechs Meter tiefer die nächste Terrasse
    ba=[(21.6,-20.3),(27.6,-20.3),(31.4,-14.2),(35.0,-9.2),(33,-7.4),(31,-9.2),(27.6,-12.9)];L+=prisma(ba,-6.6,.45,'terrasse',seite='naturstein');mauer(rund([(21.8,-20.1),(27.4,-20.1),(31.1,-14.2),(34.7,-9.4)],1),.45,L);mauer([(21.8,-20.1),(27.7,-13.2),(31,-9.6)],.45,L,.5,.3)
    for x,z,w in((25.0,-18.3,30),(27.4,-15.7,42),(29.6,-13.0,45),(31.9,-10.6,48)):S(x,.45,z,1.5,w=w);G(x+.9,.45,z-.5,-50+w);G(x-.3,.45,z-1.0,-50+w)
    L+=prisma([(24.2,-6.4),(24.9,-6.4),(24.9,-3.2),(24.2,-3.2)],-6.6,-1.2,'dunkel') # Schatten in den Bogenöffnungen
    # untere Terrassen links
    u1=[(20.9,-31.5),(33,-31.5),(35.5,-25),(35,-17),(32,-13.5),(27,-20.4),(20.9,-20.4)];L+=prisma(u1,-8.2,-6.4,'terrasse',seite='naturstein');mauer(rund([(20.9,-31.3),(32.8,-31.3),(35.2,-25),(34.7,-17),(32.6,-14)],1),-6.4,L)
    for i,(x,z) in enumerate(((23.2,-22.8),(26.6,-22.9),(29.9,-21.8),(32.6,-19.2),(23.6,-26.6),(27.1,-27.0),(30.6,-26.2),(33.2,-23.6),(24.2,-29.8),(28.6,-30.0))):
        S(x,-6.4,z,1.5,w=i*17);G(x+.8,-6.4,z-.3,20+i*9);G(x-.75,-6.4,z-.35,20+i*9)
    for x,b_,h in((29.6,1.5,2.7),(32.2,1.3,2.5)):pass
    # obere Terrasse am flachen Einstieg
    for i,(x,z,w) in enumerate(((14.2,6.6,180),(18.4,7.4,176),(22.4,6.6,184),(26.2,4.0,205),(28.6,.8,222),(31.6,-2.2,240),(32.6,-5.8,262),(30.6,5.0,215))):
        S(x,0,z,1.5,w=i*11);G(x+.95,0,z-.4,w);G(x-.75,0,z-.2,w)
    mauer(rund([(25,14.8),(32.8,12.3),(35.3,6),(35.6,-3),(34.8,-8.8)],1),0,L)
    # Stufenterrassen oben links über dem Meer
    for po,y in((((30.5,8),(38,7),(41,12),(39,19),(31,19)),1.9),(((28,14),(36,14.5),(37,22),(27,23)),4.6),(((36,-3.5),(40.5,-2),(41,5),(36,6)),-3.4)):
        L+=prisma(po,-9,y,'terrasse',seite='naturstein');p=np.array(po);mauer(rund(np.concatenate([p,p[:1]]),1),y,L,.85,.34);c=p.mean(0)
        for dx,dz in((-1.9,-1.6),(1.9,.9)):S(c[0]+dx,y,c[1]+dz,1.5,w=dx*20);G(c[0]+dx+.9,y,c[1]+dz-.3,200);G(c[0]+dx-.7,y,c[1]+dz-.3,200)
    # Häuser oben Mitte und rechts
    t=np.linspace(0,2*np.pi,21)[:-1];rd=[(16.4+4.4*math.cos(w),14.4+4.0*math.sin(w)) for w in t];L+=prisma(rd,-.4,4.7,'naturstein');mauer(rd+rd[:1],4.7,L,.8,.36)
    haus(L,20.4,27.4,0,3.4,10.6,17,vorn=((22.4,1.6,2.5,0),(25.2,1.6,2.5,0)))
    haus(L,4.6,11.6,0,4.3,4.6,12,vorn=((6.6,1.7,2.8,0),(9.6,1.7,2.8,0)),meer=((8.2,1.7,2.8,0),))
    haus(L,-5.5,5.0,0,9.6,-1.4,8,vorn=((-.6,1.6,2.7,5.2),(2.4,1.7,2.8,5.2),(2.2,1.9,3.0,.5)),meer=((.8,1.6,2.7,5.2),(3.4,1.6,2.7,5.2)))
    haus(L,-13,-4.0,9.6,14.6,1.0,9,vorn=((-6.2,1.7,2.8,0),(-9.2,1.7,2.8,0)),meer=((3.6,1.7,2.8,0),(6.4,1.7,2.8,0)))
    # Vorbau in der Beckenecke
    L+=prisma([(3.4,-5.2),(10.9,-4.8),(10.6,-.8),(11.4,1.6),(3.4,1.6)],-.8,.55,'terrasse',seite='naturstein');mauer([(3.4,-5.0),(10.6,-4.6),(10.4,-.9),(11.1,1.2)],.55,L,.6);S(8.2,.55,-2.2,1.6,w=9);G(8.8,.55,-3.0,120);G(7.2,.55,-3.1,120);[busch(5.0+i*.95,.6,3.2+.5*(i%2),.8,B,L,300+i,90) for i in range(4)]
    for x,z,q in((8.2,8.4,1.2),(6.2,10.2,1.1),(9.8,10.4,1.),(5.6,7,.9)):strauch(x,4.3,z,q,B,L,int(x*10))
    S(1.6,9.6,3.4,1.5);S(-1.8,9.6,2.2,1.5,w=20);G(.6,9.6,2.6,180);G(2.6,9.6,2.6,180);S(24.4,3.4,13.4,1.5);S(16.6,4.7,14.2,1.6)
    # Wand mit Wasserfall
    L.append(klippe([(-15,1.6,-3,23.4,-17,-12.4),(-15,2.2,-3,23,-6.6,-3.0),(-15,.0,-3,20.6,-13,-6.2),(-20,-3.4,-3,28,-20,-2.6),(-16,.4,-3,13,-23,-14.6)],aufl=.34,ziel=6800,rau=.40,bank=.32,zelle=2.0,rund=.7,weich=.8,seed=5,gew=.5,weg=lambda P:(P[:,0]<-9)|(P[:,1]<-.8)))
    L.append(klippe([(1.0,3.9,-2,.9,-12.4,-11.2),(1.2,4.0,-2,.8,-7.4,-5.9),(.6,3.0,-2,.35,-11.2,-7.2)],aufl=.2,ziel=420,m='naturstein',rau=.12,bank=.12,zelle=.9,rund=.3,weich=.25,seed=6,gew=.5,weg=lambda P:P[:,1]<-.4))
    # Felssockel über dem Meer
    innen=lambda P:(P[:,1]<-18.4)|((P[:,0]<31)&(P[:,2]>-19)&(P[:,2]<14))|((P[:,0]<33)&(P[:,2]>-29)&(P[:,2]<-14))|(P[:,0]<3)|(P[:,2]>22)
    L.append(klippe([(9,34.6,-22,-1.9,-13,12),(24,37.0,-22,-3.4,-9,13),(27,42,-22,-4,5,26),(33,40,-22,-7,-15,-3),(36,44.5,-22,-8,6,20),(38,43,-22,-12.5,-8,6),(8,33,-22,-8.6,-32,-14),(6,20.5,-22,-3.4,-30,-20),(32,38,-22,-10.5,-30,-13),(8,31,-22,-12,-38,-30),(34,41.5,-22,-15,-24,-10),(1,12,-22,-5,-35,-28)],aufl=.6,ziel=7200,rau=.8,bank=.42,zelle=3.6,seed=8,gew=.25,weg=innen))
    for i,(x,y,z,q) in enumerate(((36.6,-3.6,-6.5,1.5),(38.4,-6.6,-10,1.7),(37.2,-9.2,-16,1.8),(36.8,-9.6,-21,1.6),(35.8,-10,-27,1.5),(42.2,-7.6,9,1.6),(42.6,-7.6,16,1.5),(26,-10.4,-34,1.8),(18,-10.4,-35,1.7),(22,-7.2,-32.6,1.3),(12,-3.2,-31.4,1.3),(6,-3.4,-32,1.5))):strauch(x,y,z,q,B,L,90+i)
    for i,(x,y,z,h,q) in enumerate(((22.6,0,19,3.6,1.7),(12.6,0,18.4,4.0,1.9),(28.4,0,10.4,2.6,1.2),(11.6,0,10.6,2.8,1.2),(33.4,1.9,16.6,2.8,1.3),(1.4,.75,-25,2.6,1.2))):baumchen(x,y,z,h,q,B,L,40+i)
    L+=yacht(63,-17,33,15,118)
    merke('becken');return dict(L=L,glas=[],blatt=np.zeros((0,10)),wasser=[],flaechen=[(4.0,30.6,-12,4.2),(4.0,27.3,-20.5,-12)],lampen=[(-7,14.,5,.1,3,.5)])

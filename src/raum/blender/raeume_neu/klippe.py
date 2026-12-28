"""Klippe (Panel 1): Terrassen-Resort am Kap, von der Seeseite aus der Luft. Alles um den eigenen Ursprung gebaut und am Ende an seinen Platz
an der Küste geschoben (ORT). Örtlich: x aufs Meer, z zur Kamera, y = 0 liegt 136 m über dem Meer, Auge bei (0, 29, 84)."""
import numpy as np, math, os, importlib.util as iu
from bausatz import *
Q=quader;ORT=(239.,0.,-534.)
_s=iu.spec_from_file_location('raum_quelle',os.path.join(os.path.dirname(os.path.abspath(__file__)),'quelle.py'));quelle=iu.module_from_spec(_s);_s.loader.exec_module(quelle)
_b=iu.spec_from_file_location('raum_becken_helfer',os.path.join(os.path.dirname(os.path.abspath(__file__)),'becken.py'));bk=iu.module_from_spec(_b);_b.loader.exec_module(bk)
def vier(V,m,gew=1.):
    "Vierecke [(a,b,c,d)] gegen den Uhrzeigersinn von außen, Textur in Metern"
    P,N,U,F=[],[],[],[]
    for q in V:
        q=np.array(q,float);n=np.cross(q[1]-q[0],q[2]-q[0])
        if np.linalg.norm(n)<1e-9:n=np.cross(q[2]-q[0],q[3]-q[0])
        n/=max(np.linalg.norm(n),1e-9);i=len(P);e=np.array([0,1,0]) if abs(n[1])<.9 else np.array([0,0,1.]);u=np.cross(e,n);u/=np.linalg.norm(u);v=np.cross(n,u)
        for p in q:P.append(p);N.append(n);U.append([p@u,p@v])
        F+=[[i,i+1,i+2],[i,i+2,i+3]]
    return netz(P,N,U,F,m,gew)
def kiste(x0,x1,y0,y1,z0,z1,m,gew=1.):
    a=lambda x,y,z:(x,y,z);return vier([(a(x0,y0,z1),a(x1,y0,z1),a(x1,y1,z1),a(x0,y1,z1)),(a(x1,y0,z1),a(x1,y0,z0),a(x1,y1,z0),a(x1,y1,z1)),(a(x0,y0,z0),a(x0,y0,z1),a(x0,y1,z1),a(x0,y1,z0)),(a(x0,y1,z1),a(x1,y1,z1),a(x1,y1,z0),a(x0,y1,z0))],m,gew)
def wand(a,b,y0,y1,loecher,W,D):
    "Wand von a nach b (Grundriss, außen rechts herum) mit Öffnungen (u, Breite, unten, Höhe, Tiefe, Bogen)"
    a,b=np.array(a,float),np.array(b,float);l=np.linalg.norm(b-a);t=(b-a)/l;n=np.array([-t[1],t[0]]) # nach außen
    p=lambda u,y,d=0.:(a[0]+t[0]*u-n[0]*d,y,a[1]+t[1]*u-n[1]*d);u=0.
    for ul,br,yu,h,ti,bo in sorted(loecher):
        W.append((p(u,y0),p(ul,y0),p(ul,y1),p(u,y1)))
        if yu>y0+.02:W.append((p(ul,y0),p(ul+br,y0),p(ul+br,yu),p(ul,yu)))
        k=6 if bo else 1;x=np.linspace(0,1,k+1);yo=yu+h-(bo*br*.5*(1-np.sqrt(np.maximum(0,1-(2*x-1)**2))) if bo else 0*x)
        for i in range(k):
            c,d=ul+br*x[i],ul+br*x[i+1];W+=[(p(c,yo[i]),p(d,yo[i+1]),p(d,y1),p(c,y1)),(p(c,yo[i],ti),p(d,yo[i+1],ti),p(d,yo[i+1]),p(c,yo[i]))];D.append((p(c,yu,ti),p(d,yu,ti),p(d,yo[i+1],ti),p(c,yo[i],ti)))
        W+=[(p(ul,yu),p(ul,yu,ti),p(ul,yo[0],ti),p(ul,yo[0])),(p(ul+br,yu,ti),p(ul+br,yu),p(ul+br,yo[-1]),p(ul+br,yo[-1],ti)),(p(ul,yu),p(ul+br,yu),p(ul+br,yu,ti),p(ul,yu,ti))];u=ul+br
    W.append((p(u,y0),p(l,y0),p(l,y1),p(u,y1)))
def einzug(po,d):
    "Linienzug um d nach innen versetzt"
    po=np.array(po,float);t=np.diff(po,axis=0);t/=np.linalg.norm(t,axis=1,keepdims=True);n=np.stack([t[:,1],-t[:,0]],1);A=[po[0]+n[0]*d]
    for i in range(1,len(po)-1):m=n[i-1]+n[i];m/=np.linalg.norm(m);A.append(po[i]+m*d/max(m@n[i],.4))
    return np.array(A+[po[-1]+n[-1]*d])
IK=None
def kugel():
    global IK
    if IK is None:
        g=(1+5**.5)/2;P=np.array([(-1,g,0),(1,g,0),(-1,-g,0),(1,-g,0),(0,-1,g),(0,1,g),(0,-1,-g),(0,1,-g),(g,0,-1),(g,0,1),(-g,0,-1),(-g,0,1)],float)/math.hypot(1,g);F=np.array([(0,11,5),(0,5,1),(0,1,7),(0,7,10),(0,10,11),(1,5,9),(5,11,4),(11,10,2),(10,7,6),(7,1,8),(3,9,4),(3,4,2),(3,2,6),(3,6,8),(3,8,9),(4,9,5),(2,4,11),(6,2,10),(8,6,7),(9,8,1)]);IK=(P,F)
    return IK
NURLAUB=False
BUSCH=[]
def laubballen(r,o,R,m,flach=.72,fein=None):
    "Laubballen: runder Kern, unruhiger Rand, eigene Abwicklung als eine einzige Insel (Blick von oben)"
    P,F=kugel()
    for k in range(3 if R>.8 else 2):q=R*r.uniform(2.3,3.0);BUSCH.append([round(float(v),2) for v in(o[0]+ORT[0]+(r.normal(0,.45)*R if k else 0),o[1]-q*.46,o[2]+ORT[2]+(r.normal(0,.45)*R if k else 0),q)])
    if R<.55 or NURLAUB:return dict(leer=1)
    R=R*.40;fein=False
    if fein if fein is not None else R>1.75:
        e=np.sort(np.concatenate([F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]]),1);u,j=np.unique(e,axis=0,return_inverse=True);j=j.ravel()+len(P);n=len(F);a,b,c=j[:n],j[n:2*n],j[2*n:];M=P[u].mean(1);P=np.concatenate([P,M/np.linalg.norm(M,axis=1,keepdims=True)]);F=np.concatenate([np.stack(q,1) for q in((F[:,0],a,c),(a,F[:,1],b),(c,b,F[:,2]),(a,b,c))])
    K=P.copy();P=P*(1+r.normal(0,.13 if len(P)<20 else .10,(len(P),1)));w=r.uniform(0,6.28);c,s=math.cos(w),math.sin(w);D=np.array([[c,0,s],[0,1,0],[-s,0,c]]);P=P@D*[R,R*flach,R];K=K@D;N=normalen(P,F)*.6+K*.4;N/=np.linalg.norm(N,axis=1,keepdims=True)
    f=F[K[F].mean(1)[:,1]>-.62];t=np.arccos(np.clip(K[:,1],-1,1))*R;q=np.arctan2(K[:,2],K[:,0]);P=P+o
    return netz(P,N,np.stack([P[:,0]+P[:,1]*.5,P[:,2]+P[:,1]*.8],1),f,m,.35,uv1=np.stack([t*np.cos(q),t*np.sin(q)],1))
def baumchen(r,x,y,z,h,art=0):
    "Baum aus der Ferne: kurzer Stamm, Krone aus kleinen Ballen. art 0 Kiefer (schirmig), 1 rund, 2 Zypresse"
    m=['erde','topf'][int(r.random()<.35)];L=[]
    if art==2:
        for k in range(4):L.append(laubballen(r,(x+r.normal(0,.06),y+h*(.16+.24*k),z+r.normal(0,.06)),h*(.17-.034*k),m,1.55))
        return L
    L+=[] if NURLAUB else [rohr(np.array([(x,y-.4,z),(x+r.normal(0,.12),y+h*.55,z+r.normal(0,.12))]),h*.028,'rinde',4,.1,False)];R=h*(.42 if art==0 else .34);n=7 if h>3.8 else 4
    for k in range(n):
        w=k*2.4+r.uniform(0,.8);q=R*(.0 if k==0 else r.uniform(.45,.85));L.append(laubballen(r,(x+math.cos(w)*q,y+h*(.90 if k==0 else r.uniform(.52,.84)),z+math.sin(w)*q),R*r.uniform(.36,.56),['erde','topf'][int(r.random()<.35)],.74 if art==0 else .92))
    return L
def schirm(x,y,z,R=1.9,h=2.7,eckig=False,w=0.):
    n=4 if eckig else 8;P=[(x,y+h+R*.30,z)]+[(x+R*math.cos(w+2*math.pi*k/n),y+h,z+R*math.sin(w+2*math.pi*k/n)) for k in range(n)];V=[]
    for k in range(n):V.append((P[0],P[1+(k+1)%n],P[1+k],P[1+k]))
    V=[(a,b,c,(np.array(c)*.5+np.array(a)*.5)) for a,b,c,_ in V];s=.05
    return [vier(V,'weiss',1.),vier([((x-s,y,z+s),(x+s,y,z+s),(x+s,y+h,z+s),(x-s,y+h,z+s)),((x+s,y,z+s),(x+s,y,z-s),(x+s,y+h,z-s),(x+s,y+h,z+s))],'nuss',.3)]
def liege(x,y,z,w):
    n=[kiste(-.34,.34,.0,.34,-.95,.55,'creme',.8),vier([((-.34,.34,-.35),(.34,.34,-.35),(.34,.86,-1.0),(-.34,.86,-1.0)),((.34,.0,-1.0),(-.34,.0,-1.0),(-.34,.86,-1.0),(.34,.86,-1.0))],'creme',.8)];return [schieben(drehen(k,w),x,y,z) for k in n]
def segel(x0,x1,z0,z1,y,h=2.75):
    s=.07;L=[kiste(x0,x1,y+h,y+h+.14,z0,z1,'weiss',1.),vier([((x0,y+h,z0),(x1,y+h,z0),(x1,y+h,z1),(x0,y+h,z1))],'weiss',.6)]
    for x in(x0+.15,x1-.15):L.append(kiste(x-s,x+s,y,y+h,z1-.3-s,z1-.3+s,'putz',.3))
    return L
def rund(po,R=1.4):
    "Ecken eines Linienzugs weich nehmen, die Mauern sind gemauert und verputzt, nicht gegossen"
    po=np.array(po,float);A=[po[0]]
    for i in range(1,len(po)-1):
        a,b,c=po[i-1],po[i],po[i+1];l1,l2=np.linalg.norm(a-b),np.linalg.norm(c-b);k=min(R,l1*.42,l2*.42);p,q=b+(a-b)/l1*k,b+(c-b)/l2*k
        for t in(0,.33,.67,1):A.append((1-t)**2*p+2*t*(1-t)*b+t*t*q)
    return np.array(A+[po[-1]])
STUFEN=[ # Höhe, Vorderkante von links hinten nach rechts hinten (x, z), Wand reicht hinab bis, Fuß der Öffnungen
 (43.0,[(-9,-45),(-9,-27),(-5,-24),(4,-23.5),(7.5,-26),(7.5,-45)],36,38.4),
 (38.4,[(-17,-45),(-17,-22),(-12.5,-18.6),(-3,-18),(5,-18.4),(8.6,-20.5),(8.6,-45)],31,34.),
 (34.0,[(-26,-45),(-26,-18),(-21,-14.6),(-12,-14),(-3,-14.4),(1,-15.6),(8.4,-15),(8.4,-45)],27,29.5),
 (29.5,[(-37,-45),(-37,-14.5),(-31,-10.2),(-14,-9.2),(-10,-10.8),(-2,-10.6),(5.5,-9.8),(9.2,-12),(9.2,-45)],18.5,25.),
 (25.0,[(-36,-45),(-36,-9.5),(-30,-5.4),(-17,-4.6),(-6,-4.2),(1.5,-5.6),(4,-8),(4,-45)],17,20.5),
 (20.5,[(-31,-45),(-31,-4),(-25,.4),(-15,1.4),(-12,-.2),(-3,.2),(5.6,.8),(8.6,-2),(8.6,-45)],13,14.65),
 (14.6,[(-.6,-20),(-.6,3.2),(3.5,4.4),(7.6,3.6),(9.6,.6),(9.6,-20)],5,9.6),
 (16.0,[(-43,-45),(-43,0),(-37,4.6),(-28,5.2),(-22,4.8),(-17.5,2),(-17.5,-10)],5,10.5),
 (10.5,[(-41,-30),(-41,6),(-35,11.2),(-26,11.8),(-20,10.6),(-17.6,7),(-17.6,-6)],0,4.8),
 (4.8,[(-37,-10),(-37,13),(-31,18),(-24,18.6),(-18.4,16.5),(-18.4,0)],-9,-2),
 (-2.0,[(-34,0),(-34,20),(-28,25),(-21,25.4),(-17,23),(-17,6)],-14,-8)]
 # kleine Sitzplätze zwischen den Felsen rechts der Becken
KLEIN=[(6.4,[(4.6,2),(4.6,8.6),(7.5,10.4),(11,9.6),(12.6,7),(12.6,2)],-2,2.2),(.6,[(8.4,6),(8.4,15),(12,17.4),(16.5,16),(18,12),(18,5)],-8,-3.4),(-5.4,[(9.6,14),(9.6,22.4),(13.5,25),(18.5,23),(19.6,18),(19.6,12)],-14,-9)]
# Becken: x0 x1 z0 z1 Wasserhöhe Fuß
BECKEN=[(-14,-1.6,1.4,8.6,14.0,2),(-12.4,2.8,8.6,15.2,8.3,-3),(-15.4,5.4,15.2,22,2.6,-9),(-13,7.4,22,29.4,-3.6,-16),(-10,5.6,29.4,37,-10.4,-26)]
def bau():
    r=np.random.default_rng(12);L=[];W,D,B,K=[],[],[],[]
    for nr,(y,po,yu,yf) in enumerate(STUFEN+KLEIN):
        ecken=po;po=rund(po)
        inn=einzug(po,.42);H=y+.95
        for i in range(len(po)-1):
            a,b=np.array(po[i],float),np.array(po[i+1],float);l=np.linalg.norm(b-a);loe=[];u=.5;vorn=abs(b[1]-a[1])<l*.9
            if vorn:
                while u<l-1.6:
                    z=r.random();h=min(2.75,y-yf-.75)
                    if z<.42 and l-u>4.6:br=r.uniform(3.2,4.4);loe.append((u,br,yf+.02,h,2.3,0));u+=br+r.uniform(.9,1.5)
                    elif z<.66 and l-u>3.4:br=r.uniform(1.9,2.5);loe.append((u,br,yf+.02,h,1.3,.9));u+=br+r.uniform(.9,1.6)
                    elif z<.86:loe.append((u,.95,yf+1.05,1.25,.45,0));u+=.95+r.uniform(1.1,2.2)
                    else:u+=r.uniform(1.4,2.8)
            if vorn and r.random()<.85 and l>1: # Grün hängt über die Brüstung
                for k in range(r.integers(2,6)):q=r.uniform(.05,.95);w=r.uniform(.32,.68);p_=a+(b-a)*q;L.append(laubballen(r,(p_[0],H+r.uniform(-.35,.15),p_[1]+.05),w,['erde','topf'][int(r.random()<.5)],r.uniform(.6,1.2)))
            loe=[q for q in loe if q[0]+q[1]<l-.35];wand(a,b,yu,H,loe,W,D);c,d=inn[i],inn[i+1]
            K+=[((a[0],H,a[1]),(b[0],H,b[1]),(d[0],H,d[1]),(c[0],H,c[1]))];W.append(((d[0],y,d[1]),(c[0],y,c[1]),(c[0],H,c[1]),(d[0],H,d[1])))
        m=inn.mean(0)
        for i in range(len(inn)):c,d=inn[i],inn[(i+1)%len(inn)];B.append(((m[0],y,m[1]),(c[0],y,c[1]),(d[0],y,d[1]),((d[0]+m[0])/2,y,(d[1]+m[1])/2)))
        # Einrichtung entlang der Vorderkante
        g=einzug(ecken,2.5)[1:-1];s=np.r_[0,np.cumsum(np.linalg.norm(np.diff(g,axis=0),axis=1))];u=1.2+r.uniform(0,1);ende=s[-1]-(4.5 if nr<6 else .5)
        while u<ende:
            x,z=[np.interp(u,s,g[:,k]) for k in(0,1)];t=r.random();wi=r.uniform(-14,14)
            if t<.62:
                L+=schirm(x,y,z,r.uniform(2.0,2.6),eckig=r.random()<.35,w=r.uniform(0,1));L+=liege(x-.75,y,z+.35,wi)+liege(x+.75,y,z+.35,wi+r.uniform(-4,4));u+=r.uniform(4.0,5.0)
            elif t<.76:L+=segel(x-1.9,x+1.9,z-2.6,z+.9,y);L+=liege(x-.8,y,z-.2,wi)+liege(x+.8,y,z-.2,wi);u+=r.uniform(5.,6.2)
            elif t<.84:L+=liege(x-.6,y,z,wi)+liege(x+.7,y,z,wi);u+=r.uniform(2.8,3.6)
            else:L+=baumchen(r,x,y,z+.2,r.uniform(2.4,3.6),1);u+=r.uniform(2.6,3.4)
    L+=[vier(W,'naturstein',1.),vier(D,'schwarz',.35),vier(K,'kante',.8),vier(B,'terrasse',.7)]
    # Dachbau ganz oben
    L+=[kiste(-6.5,3.5,43,46.3,-38,-29.5,'putz'),kiste(-7.1,4.1,46.3,46.7,-38.5,-28.4,'kante')]+segel(-6,-1,-29.4,-26.6,43,2.9)
    # Becken: massiver Körper, Wasser steht bis zur Vorderkante, Wangen links und rechts
    for x0,x1,z0,z1,y,fu in BECKEN:
        L.append(kiste(x0,x1,fu,y-.07,z0-.2,z1,'naturstein',1.))
        for a,b in((x0-.9,x0),(x1,x1+.9)):L+=[kiste(a,b,fu,y+.75,z0-.2,z1-.5,'naturstein',.9),kiste(a-.06,b+.06,y+.75,y+.9,z0-.2,z1-.42,'kante',.7)]
    # Fels: nackte Wand rechts, Fuß, Hang links und unten
    AUG=[(0,29,84),(7,24,50),(-2,30,86),(4,26,60)]
    kl=bk.klippe([(7.4,30,-34,45.5,-50,-11.5),(9.2,16.6,-34,42.5,-14,-8.8),(9.0,18.4,-34,31,-14,-6.0),(11.0,20.5,-34,20,-12,-3.2),(12.0,22.5,-34,10,-10,-.6),(18.4,24,-34,28,-14,-8.6),(19,26,-34,13,-14,-5.0),(20,34,-38,39.5,-52,-12.5),(27,48,-46,28,-56,-13),(33,54,-46,14,-58,-13),(-.3,12.6,-40,10.6,-14,5.4),(4,28,-46,3.2,-14,4),(3.7,14.6,-46,4.4,0,12),(7.6,20.4,-46,-1.4,4,19),(8.8,22,-50,-7.4,12,27),(-19,9,-52,-5,8,24),(-24,10,-60,-14,20,40),(6.5,31,-50,-9,8,24),(6.4,32,-56,-19,20,40),(40,57,-60,-3,-56,-12),(26,46,-60,-14,-14,16)],aufl=.62,ziel=27000,rau=1.2,bank=.34,zelle=3.4,rund=1.1,weich=1.7,seed=61,gew=.42,kluft=.55,grad=80)
    # Bewachsener Hang links und Kuppe hinter dem Haus: Höhenfeld
    gx,gz=np.linspace(-138,14,52),np.linspace(-82,46,46);X,Z_=np.meshgrid(gx,gz,indexing='ij');X=X+r.uniform(-.9,.9,X.shape);Z_=Z_+r.uniform(-.8,.8,X.shape)
    Y=14-np.where(Z_>0,.95*Z_,.38*Z_)+np.minimum(X+43,0)*.24+2.2*np.sin(X/9+1.3)*np.cos(Z_/11)+1.1*np.sin(X/3.7+Z_/5.1)+r.normal(0,.35,X.shape);ku=41.5-np.maximum(0,-8-X)*.40+.8*np.sin(X/4);w=np.clip((-41-Z_)/6,0,1)*np.clip((X+75)/30,0,1);Y=Y*(1-w)+np.maximum(Y,ku)*w
    P=np.stack([X,Y,Z_],-1).reshape(-1,3);n_=X.shape[1];F=[]
    for a in range(X.shape[0]-1):
        for b in range(n_-1):
            if X[a,b]>-36 and Z_[a,b]>-46:continue
            k=a*n_+b;F+=[[k,k+1,k+n_+1],[k,k+n_+1,k+n_]]
    F=np.array(F);ha=netz(P,normalen(P,F),P[:,[0,2]],F,'erde',.3,uv1=P[:,[0,2]])
    R=[kl,ha];from mathutils.bvhtree import BVHTree
    from mathutils import Vector
    o=[0,len(kl['P'])];by=BVHTree.FromPolygons(np.concatenate([n['P'] for n in R]).tolist(),np.concatenate([n['F']+o[i] for i,n in enumerate(R)]).tolist())
    # Wasserfälle: von Absatz zu Absatz, Lage aus dem fertigen Fels gemessen (Zahlen kommen in klippe.js)
    def oben(x,z):
        e=by.ray_cast(Vector((x,90,z)),Vector((0,-1,0)))[0];return e.y if e else -99
    def vorn_(x,y):
        e=by.ray_cast(Vector((x,y,20)),Vector((0,0,-1)))[0];return e.z if e else -99
    FALL=[]
    for x0,x1,xe,h,be in((9.4,10.3,10.6,46,1.25),(12.2,13.7,15.2,46,2.7),(19.4,20.4,21.0,46.5,1.5)):
        hs=[oben(x_,z_) for x_ in np.linspace(x0,x1,4) for z_ in np.arange(-16,-8,.5)];yo=min(h,float(np.percentile(hs,80)));Y=np.arange(yo+.1,1.4,-.9);Z=[]
        for y in Y:
            t=(yo-y)/(yo-1.5);m_=(x0+x1)/2+((xe-(x0+x1)/2))*t+.35*math.sin(t*9+x0);b=(x1-x0)*(1-t)+be*t;v=[vorn_(q,y+d) for q in np.linspace(m_-b*.45,m_+b*.45,5) for d in(-.45,0,.45)];Z.append([y,max(v)+.3,m_,b])
        Z=np.array(Z);Z[:,1]=np.maximum.accumulate(Z[:,1]);g=Z[:,1].copy();s=g.copy()
        for _ in range(3):s=np.convolve(np.r_[s[0],s,s[-1]],[.25,.5,.25],'valid')
        Z[:,1]=np.maximum(s,g-.1);Z[0,1]-=1.2;FALL.append([[round(float(v),2) for v in(a,b+ORT[2],c+ORT[0],d)] for a,b,c,d in Z])
    import json;open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../js/raeume/klippe-fall.json'),'w').write(json.dumps(FALL));print('File Fall',[(len(f),f[0],f[-1]) for f in FALL],flush=True)
    blicke=[(0,29,84,0,42,30,40),(4,26,64,0,42,34,42),(7,24,50,0,42,40,44),(-2,30,86,0,24,30,44),(4,26,60,0,24,34,46)];R=quelle.sichtbar(R,blicke,ring=2,luft=1.6);L+=R
    # Grün: im Fels nur, wo er flach genug ist; der Hang ist dicht bewachsen
    G=[];n=R[0];P,F=n['P'],n['F'];g=np.cross(P[F[:,1]]-P[F[:,0]],P[F[:,2]]-P[F[:,0]]);ar=np.linalg.norm(g,axis=1)*.5;ny=g[:,1]/np.maximum(ar*2,1e-9);m=P[F].mean(1);w=ar*np.clip((ny-.42)*2.2,0,1)
    for x0,x1,z0,z1,y,fu in BECKEN:w=w*~((m[:,0]>x0-2)&(m[:,0]<x1+2)&(m[:,2]>z0-1)&(m[:,2]<z1+1.5))
    for y,po,*_ in KLEIN:q=np.array(po);w=w*~((m[:,0]>q[:,0].min()-.5)&(m[:,0]<q[:,0].max()+.5)&(m[:,2]>q[:,1].min()-4)&(m[:,2]<q[:,1].max()+.5))
    w=w*~((m[:,0]>8)&(m[:,0]<23)&(m[:,2]>-11)&(m[:,2]<3.4));w/=w.sum()
    for j in r.choice(len(F),24,replace=False,p=w):G+=baumchen(r,*m[j],r.uniform(3.2,5.4),0 if r.random()<.75 else 2)
    for j in r.choice(len(F),120,replace=False,p=w):
        R_=r.uniform(.6,1.2)
        for k in range(3):G.append(laubballen(r,m[j]+[r.normal(0,R_*.8),.15,r.normal(0,R_*.8)],R_*r.uniform(.6,1.),['erde','topf'][int(r.random()<.4)],.7))
    global NURLAUB;NURLAUB=True;ort_=[]
    for _ in range(16000):
        if len(ort_)>=900:break
        x,z=r.uniform(-132,-37),r.uniform(-78,44) if r.random()<.5 else r.uniform(-30,44)
        if abs(x)>(84-z)*1.02+4 or (x>-44 and z>-46 and z<27) or min([math.hypot(x-a,z-b) for a,b in ort_]+[9])<1.5+.008*(84-z):continue
        ort_.append((x,z));e=by.ray_cast(Vector((x,90,z)),Vector((0,-1,0)))[0]
        if e is None:continue
        d=84-z;m_=['erde','topf'][int(r.random()<.5)]
        if d<130 and r.random()<.2:G+=baumchen(r,x,e.y,z,r.uniform(4.5,7),0 if r.random()<.7 else 2)
        else:G.append(laubballen(r,(x,e.y+.5,z),r.uniform(1.5,2.9),m_,r.uniform(.7,1.),fein=d<118))
    NURLAUB=False
    # Bäume oben auf der Kuppe
    for x,z,h in((-13,-40,5),(-16,-37,4.4),(-10,-41,5.4),(5,-34,4.6),(9,-28,4.),(12,-30,4.8),(16,-27,4.2),(20,-30,4.4),(-21,-34,4.6),(-28,-33,4.8),(-32,-30,4.2),(-40,-24,4.8),(-44,-19,5.)):
        e=by.ray_cast(Vector((x,90,z)),Vector((0,-1,0)))[0]
        if e:G+=baumchen(r,x,e.y,z,h,0)
    G=[n for n in G if 'P' in n];L=[n for n in L if 'P' in n];G_=[n for n in G if n.get('uv1') is not None];L+=[n for n in G if n.get('uv1') is None]+quelle.sichtbar(G_,blicke,ring=1,luft=.5)
    print('Dreiecke Haus/Grün',sum(len(n['F']) for n in L)-sum(len(n['F']) for n in R),'Fels',sum(len(n['F']) for n in R),flush=True)
    import json;open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../js/raeume/klippe-busch.json'),'w').write(json.dumps(BUSCH));print('Dreiecke dazu',len(BUSCH),'Sträucher');BUSCH.clear()
    L=[schieben(n,*ORT) for n in L];return dict(L=L,glas=[],blatt=np.zeros((0,10)),wasser=[],flaechen=[],lampen=[])

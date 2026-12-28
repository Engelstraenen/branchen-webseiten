"""Die Tafel (Panel 6): langer Kalksteintisch mit offener Wasserrinne, gedeckt, unter einer hellen Pergola. Tisch läuft entlang -z, Mitte bei x = X0. Wasser y = -0,05, Tischplatte +0,055, Boden -0,70"""
import math, numpy as np
from bausatz import *
X0=8.;TOP=.055;B=-.70;AUSSEN=1.06;Z0,Z1=3.4,-13.6;PL=.78
Q=quader
def K(x0,x1,y0,y1,z0,z1,m,f=0,gew=1.,faser=None):
    "Kasten ohne gebrochene Kanten (12 Dreiecke) für Kleines und Fernes"
    lo=np.array([x0,y0,z0],float);hi=np.array([x1,y1,z1],float);P,N,U,F=[],[],[],[];la=int(np.argmax(hi-lo))
    for a in range(3):
        b,c=(a+1)%3,(a+2)%3
        for s in(0,1):
            o=len(P);n=np.zeros(3);n[a]=s*2-1
            for i,j in((0,0),(1,0),(1,1),(0,1)):
                p=np.zeros(3);p[a]=(lo,hi)[s][a];p[b]=(lo,hi)[i][b];p[c]=(lo,hi)[j][c];P.append(p);N.append(n);U.append([p[c],p[b]] if la==b else [p[b],p[c]])
            F+=[[o,o+1,o+2],[o,o+2,o+3]] if s else [[o,o+2,o+1],[o,o+3,o+2]]
    return netz(P,N,U,F,m,gew)
def dt(p,m,ecken,gew=.8):return drehteil(p,m,0,0,0,ecken,gew)
def weinglas(e):
    n=dt([(0,.0),(.036,.0015),(.034,.004),(.010,.007),(.0042,.014),(.0036,.088),(.008,.098),(.026,.110),(.039,.130),(.043,.155),(.040,.185),(.034,.218)],'metall',e);N=n['N'].copy();h=n['P'][:,[0,2]];l=np.hypot(h[:,0],h[:,1]);h=np.where(l[:,None]>1e-6,h/np.maximum(l,1e-6)[:,None],[1.,0.]);y=np.clip(N[:,1],-.44,.44);n['N']=np.stack([h[:,0]*np.sqrt(1-y*y),y,h[:,1]*np.sqrt(1-y*y)],1);return n # Normalen flach halten: das Glasmaterial zeichnet waagerechte Flächen sonst als Schnittkante
def gedeck(stufe):
    "Gast sitzt bei +z und blickt nach -z. stufe 0 nah, 1 mittel, 2 fern"
    e=[32,18,10][stufe];g=[2.4,1.,.4][stufe];L=[dt([(0,0),(.078,0),(.085,.003),(.128,.016),(.136,.020),(.135,.0225),(.126,.019),(.088,.0075),(.080,.0062),(0,.006)],'schwarz',e,g)]
    L+=[K(-.292,-.152,.0,.005,-.112,.118,'blau',.002,g),K(-.289,-.155,.005,.0095,-.109,.115,'blau',.002,g)]
    def besteck(x,messer):
        y=.0100 if not messer else .0012;T=[K(x-.0066,x+.0066,y,y+.003,-.01,.098,'metall',.0012,.3)]
        if messer:T.append(K(x-.0105,x+.0080,y,y+.0018,-.112,-.01,'metall',.0006,.3))
        elif stufe<2:
            T+=[K(x-.003,x+.003,y,y+.003,-.045,-.01,'metall',.001,.3),K(x-.0140,x+.0140,y,y+.0026,-.066,-.045,'metall',.001,.3)]
            T+=[K(x+o-.0018,x+o+.0018,y,y+.0024,-.108,-.066,'metall',.0005,.3) for o in(-.0120,-.0040,.0040,.0120)] if stufe==0 else [K(x-.0112,x+.0112,y,y+.002,-.104,-.066,'metall',.0005,.3)]
        return T
    return L+besteck(-.216,False)+besteck(.182,True),[schieben(weinglas([26,16,9][stufe]),.135,0,-.225)]+([schieben(weinglas([26,16,9][stufe]),.045,0,-.262)] if stufe==0 else [])
def stuhl_leinen(fern=False):
    "Armlehnstuhl aus Holz mit Leinen: Sitz und Lehne sind gespannte Stoffbahnen. Rücken bei +z, Boden y=0"
    L=[];r=.017;b=.265;Q=K if fern else quader
    for s in(-1,1):
        x=s*b;L+=[Q(x-r,x+r,0,.655,-.235,-.20,'eiche',.006,.6),Q(x-r,x+r,0,.45,.20,.235,'eiche',.006,.6),schieben(drehen(Q(x-r,x+r,.44,.945,.20,.235,'eiche',.008,.8),9,um=(0,.44,.21),achse='x'),0,0,0),Q(x-.028,x+.028,.655,.678,-.265,.262,'eiche',.007,.8)]
        if not fern:L.append(Q(x-.010,x+.010,.14,.17,-.21,.21,'eiche',.003,.3))
    L+=[Q(-b,b,.405,.44,-.232,-.206,'eiche',.004,.4),Q(-b,b,.405,.44,.204,.230,'eiche',.004,.4)]
    n=7 if not fern else 4;u=np.linspace(-1,1,n);G=np.array([[[a*(b-.004),.452-.022*(1-a*a),c] for c in(-.225,.0,.215)] for a in u]);k=gitterflaeche(G,'creme',gew=.9)
    if k['N'][:,1].mean()<0:k['F']=k['F'][:,::-1];k['N']=-k['N'];k['LP']=k['F']
    L.append(k)
    for v in(0,1): # Lehne vorn und hinten, 12 mm dick, leicht nach hinten gewölbt
        G=np.array([[[a*(b+.020),y,.185+.030*(1-a*a)+v*.012+(.032 if abs(a)>.99 and v else -.006 if abs(a)>.99 else 0)] for y in(.665,.79,.915)] for a in u]);k=gitterflaeche(G,'creme',gew=1.3)
        if k['N'][:,2].mean()*(1 if v else -1)<0:k['F']=k['F'][:,::-1];k['N']=-k['N'];k['LP']=k['F']
        L.append(drehen(k,9,um=(0,.44,.21),achse='x'))
    return L
def platte(a,b,e=40):
    n=dt([(0,0),(.70,0),(.80,.006),(.97,.026),(1.,.032),(.985,.037),(.95,.033),(.78,.014),(.70,.010),(0,.009)],'topf',e,1.);n['P']=n['P']*[a,1,b];N=n['N']*[1/a,1/.25,1/b];n['N']=N/np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-9);n['U']=n['P'][:,[0,2]].copy();return n
def krug(h=.16,m='decke'):
    r=h*.46;t=np.linspace(0,1,13);ra=np.interp(t,[0,.12,.3,.46,.62,.76,.88,.95,1],[.66,.82,.96,1,.93,.74,.50,.47,.54]);ra=np.convolve(np.r_[ra[0],ra,ra[-1]],[.2,.6,.2],'valid');return dt([(0,0),(r*.6,0)]+[(r*a,h*max(.02,b)) for a,b in zip(ra,t)]+[(r*.44,h*.985),(r*.38,h*.88),(0,h*.82)],m,30,1.)
def zweige(x,y,z,r,n=6,l=.34):
    H,Bl=[],[]
    for i in range(n):
        w=i*2.4+r.uniform(-.4,.4);d=np.array([math.cos(w)*.75,1.,math.sin(w)*.75]);p=np.array([x,y,z],float);pf=[p.copy()];L=l*r.uniform(.7,1.05)
        for k in range(7):d=d/np.linalg.norm(d)+np.array([math.cos(w)*.10,-.13,math.sin(w)*.10])+r.normal(0,.06,3);p=p+d/np.linalg.norm(d)*L/7;pf.append(p.copy())
        pf=np.array(pf);H.append(rohr(pf,np.linspace(.0030,.0012,8),'rinde',4,.1,False))
        for k in range(2,8):
            t=pf[k]-pf[k-1];t/=np.linalg.norm(t);s=np.cross(t,[.1,1,.2]);s/=np.linalg.norm(s);o=np.cross(t,s);q=w+k*1.57
            for j in range(2):
                for vz in(1,-1):
                    e=(s*math.cos(q)+o*math.sin(q))*vz;di=t*r.uniform(.5,.9)+e;di/=np.linalg.norm(di);nn=np.cross(di,r.normal(0,.5,3)+[0,1.2,0]);nn=np.cross(nn,di);nn/=np.linalg.norm(nn);Bl.append([*(pf[k]-t*j*.022),*di,*nn,r.uniform(.036,.056)])
    return H,np.array(Bl)
def bau():
    from raeume import setze,platten,felsblock
    L,G,BL=[],[],[];r=np.random.default_rng(3)
    # Tisch: Platten, Rinnenwangen, Trog, Füße
    for s in(-1,1):L.append(Q(s*.2,s*AUSSEN,-.012,TOP,Z1,Z0,'kante',.007,2.0,faser=2)) # je Seite eine Platte ohne Fuge
    for s in(-1,1):L+=[Q(s*.2005,s*.25,-.48,-.0125,Z1+.004,Z0,'kante',.002,1.6,faser=2),Q(s*.252,s*.80,-.13,-.0125,Z1+.1,Z0,'kante',.004,.3)]
    L+=[Q(-.25,.25,-.52,-.48,Z1,Z0,'kante',.004,.3),Q(-.2,.2,-.48,TOP-.012,Z1-.0,Z1+.06,'kante',.006,1.)]
    z=Z0-1.2
    while z>Z1+.4:L.append(Q(-.62,.62,B,-.13,z-.22,z+.22,'kante',.010,.5));z-=2.55
    # Gedecke und Stühle nur an den Außenseiten
    n=int((Z0-Z1-.3)/PL)
    for k in range(n):
        zz=Z0-.62-k*PL;st=0 if k<8 else 1 if k<13 else 2
        for s in(-1,1):
            if zz<Z1+.3:continue
            a,b=gedeck(st);w=90*s;v=lambda N:[schieben(drehen(q,w),s*.80,TOP,zz) for q in N];L+=v(a);G+=v(b)
            j=r.uniform(-.03,.03);L+=[schieben(drehen(q,90*s+r.uniform(-4,4)),s*(1.42+j),B,zz+r.uniform(-.02,.02)) for q in stuhl_leinen(k>4)]
    # leere Platten und Olivenzweige zwischen den Gedecken
    for k,(s,q) in enumerate(((-1,1.5),(1,2.5),(-1,4.5),(1,6.5),(-1,8.5),(1,10.5),(-1,13.5))):L.append(schieben(drehen(platte(.115,.225),r.uniform(-3,3)),s*.41,TOP,Z0-.62-q*PL))
    for k,(s,q) in enumerate(((-1,3.5),(1,4.5),(-1,6.5),(1,8.5),(-1,10.5),(1,13.5),(-1,16.5))):
        zz=Z0-.62-q*PL;h=.15+.02*(k%3);L.append(schieben(krug(h),s*.40,TOP,zz));H,b=zweige(s*.40,TOP+h*.86,zz,r,5+k%3,.34 if k else .22);L+=H;BL.append(b)
    # Boden, niedrige Mauer zum Meer und am Ende, Bruchsteinmauer zum Hang
    p=[];platten(p,-4.4,4.0,-17.0,4.6,1.4,1.45);L+=[schieben(q,0,B,0) for q in p]
    for a,b in((4.6,-3.),(-3.,-10.5),(-10.5,-17.4)):L+=[Q(3.62,4.02,B,B+.42,b+.002,a-.002,'putz',.012,.7),Q(3.58,4.06,B+.42,B+.48,b+.002,a-.002,'kante',.010,1.)]
    for a,b in((-4.4,-.2),(-.2,4.0)):L+=[Q(a+.002,b-.002,B,B+.42,-17.35,-16.95,'putz',.012,.7),Q(a+.002,b-.002,B+.42,B+.48,-17.4,-16.9,'kante',.010,1.)]
    L.append(felsblock([(-4.95,-4.35,B-.3,B+1.55,-17.4,4.8)],ziel=3500,seed=31,rau=.012,bank=.036,aufl=.06,zelle=.62,gew=.6))
    L.append(felsblock([(-4.4,4.0,B-.3,B+1.62,-18.0,-17.45)],ziel=1900,seed=12,rau=.012,bank=.036,aufl=.07,zelle=.62,gew=.6)) # Bruchsteinmauer am Ende
    # Pergola: helle Pfosten, zwei Träger, Querlatten über dem Tisch
    H=B+2.75
    for zz in(1.9,-2.0,-5.9,-9.8,-13.7):
        for s in(-1,1):L.append(Q(s*2.55-.065,s*2.55+.065,B,H,zz-.065,zz+.065,'putz',.012,.7))
    for s in(-1,1):L.append(Q(s*2.55-.05,s*2.55+.05,H,H+.16,-14.3,4.4,'nuss',.008,.7))
    z=4.1
    while z>-14.1:L.append(Q(-2.95,2.95,H+.16,H+.27,z-.032,z+.032,'nuss',.006,.45));z-=.39
    # Ölbaum an der Mauer
    h,b=baum(41,3.6,1.,.10,-3.75,B,-8.6,neigung=(.10,.12),anzahl=7000,ast=3,haengend=.5,blatt=(.060,.012),reisig=16);L+=h;BL.append(b)
    BL=np.concatenate(BL);BL[:,0]+=X0
    return dict(L=[schieben(n,X0) for n in L],glas=[schieben(n,X0) for n in G],blatt=BL,wasser=[],flaechen=[(X0-.21,X0+.21,Z1,Z0)],lampen=[])

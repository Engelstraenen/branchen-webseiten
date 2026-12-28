"""Die Räume: Halle (Panel 3) und Suite Terrasse 5 (Panel 4). y=0 ist der Fertigboden, Wasser steht bei y=-0,05."""
import os, numpy as np, math
from bausatz import *
WY=-.05
Q=quader
def verschweisst(P,N,U,m,gew):
    _,i,j=np.unique(np.round(np.concatenate([P*2e4,N*500,U*2e3],1)),axis=0,return_index=True,return_inverse=True);return netz(P[i],N[i],U[i],j.reshape(-1,3),m,gew)
def felsblock(kaesten,m='naturstein',aufl=.05,rau=.03,ziel=5000,seed=0,rund=.03,gew=.6,grob=1.9,bank=0.,zelle=.62):
    "Grob behauene Steine: Kästen als Abstandsfeld, Rauschen darauf, Oberfläche neu vernetzt"
    import bpy
    K=np.array([[min(a,b) for a,b in((k[0],k[1]),(k[2],k[3]),(k[4],k[5]))]+[max(a,b) for a,b in((k[0],k[1]),(k[2],k[3]),(k[4],k[5]))] for k in kaesten],float);rnd_=.2+5*rau+3*bank;lo=K[:,:3].min(0)-rnd_;hi=K[:,3:].max(0)+rnd_
    X=np.stack(np.meshgrid(*[np.arange(lo[i],hi[i],aufl) for i in range(3)],indexing='ij'),-1);D=np.full(X.shape[:3],9.)
    for k in K:
        mi=(k[:3]+k[3:])/2;h=(k[3:]-k[:3])/2-rund;q=np.abs(X-mi)-h;D=np.minimum(D,np.linalg.norm(np.maximum(q,0),axis=-1)+np.minimum(q.max(-1),0)-rund)
    from numpy.fft import rfftn,irfftn,fftfreq,rfftfreq
    s=X.shape[:3];kk=np.sqrt(fftfreq(s[0],aufl)[:,None,None]**2+fftfreq(s[1],aufl)[None,:,None]**2+rfftfreq(s[2],aufl)[None,None,:]**2);kk[0,0,0]=1;r=np.random.default_rng(seed)
    f=lambda b,lo_:(lambda n:n/n.std())(irfftn(rfftn(r.standard_normal(s))*kk**-b*np.exp(-(lo_/kk)**2),s))
    D=D+f(grob,.5)*rau+np.abs(f(grob+.2,.7))*rau*.9
    if bank: # gebrochene Blöcke in Lagen: jeder springt anders vor, dazwischen Klüfte
        from mathutils.kdtree import KDTree
        v=np.stack([f(2.4,.5),f(2.4,.5),f(2.4,.5)],-1)*.07;Y=(X+v)*[1,1.55,1];g=hi-lo;n=int(np.prod(g*[1,1.55,1])/zelle**3)+8;q=lo*[1,1.55,1]+r.random((n,3))*g*[1,1.55,1];kd=KDTree(n);[kd.insert(c_,j_) for j_,c_ in enumerate(q)];kd.balance();d=np.zeros((Y[...,0].size,2));i=np.zeros((Y[...,0].size,2),int)
        nah=np.nonzero(np.abs(D).ravel()<.35)[0];YY=Y.reshape(-1,3)
        for e_ in nah:
            a_=kd.find_n(YY[e_],2);d[e_]=a_[0][2],a_[1][2];i[e_]=a_[0][1],a_[1][1]
        t=(Y.reshape(-1,3)-q[i[:,0]]);nb=np.clip(r.normal(0,1,n)[i[:,0]]*.8+(t*(r.normal(0,.45,(n,3))+[0,-1.2,0])[i[:,0]]).sum(1),-1.8,1.8).reshape(s);da=(np.abs(D)<.35);k=(d[:,1]-d[:,0]).reshape(s)
        D=np.where(da,D+bank*nb+bank*1.1*np.exp(-(k/.075)**2),D)
    P,F=oberflaeche(D,lo,aufl)
    me=bpy.data.meshes.new('f');me.from_pydata([(p[0],-p[2],p[1]) for p in P],[],F.tolist());o=bpy.data.objects.new('f',me);bpy.context.scene.collection.objects.link(o)
    n=2*len(F)
    for i in range(4): # mehrmals, weil raue Stellen beim ersten Mal stehen bleiben
        if n<ziel*1.15:break
        mo=o.modifiers.new('d','DECIMATE');mo.ratio=max(.05,ziel/n);n=len(o.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh().polygons)
    e=o.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh();e.calc_loop_triangles();v=np.array([w.co[:] for w in e.vertices]);t=np.array([q.vertices[:] for q in e.loop_triangles]);bpy.data.objects.remove(o)
    P=np.stack([v[:,0],v[:,2],-v[:,1]],1);N=normalen(P,t)
    # Kastenprojektion je Dreieck
    g=np.cross(P[t[:,1]]-P[t[:,0]],P[t[:,2]]-P[t[:,0]]);a=np.abs(g).argmax(1);PP=P[t].reshape(-1,3);NN=kantig(P,t) if bank else N[t].reshape(-1,3);aa=np.repeat(a,3);U=np.where((aa==0)[:,None],PP[:,[2,1]],np.where((aa==1)[:,None],PP[:,[0,2]],PP[:,[0,1]]));return netz(PP,NN,U,np.arange(len(PP)).reshape(-1,3),m,gew) if not bank else verschweisst(PP,NN,U,m,gew)

def sessel(b=.78,t=.82,polster='creme',ruecken='creme',holz='eiche',sitze=1,wurf=None,seed=0):
    "Niedriger Loungesessel oder Sofa: Eichenrahmen, lose Polster. Rücken bei -z, Ursprung Mitte Boden"
    L=[];B=b*sitze+.10;x0,x1=-B/2,B/2;z0,z1=-t/2,t/2;r=.055
    for x in(x0,x1-r):
        L+=[Q(x,x+r,0,.56,z1-r,z1,holz,.008),Q(x,x+r,0,.60,z0,z0+r,holz,.008),Q(x-.008,x+r+.008,.56,.592,z0+.02,z1+.015,holz,.010),Q(x+.008,x+r-.008,.19,.25,z0+r,z1-r,holz,.006)]
    L+=[Q(x0+r,x1-r,.19,.255,z1-r+.006,z1-.006,holz,.006),Q(x0+r,x1-r,.19,.255,z0+.006,z0+r-.006,holz,.006),Q(x0+r,x1-r,.50,.555,z0+.006,z0+r-.012,holz,.006)]
    for i in range(int(B/.16)): x=x0+.10+i*(B-.2)/max(1,int(B/.16)-1);L.append(Q(x-.016,x+.016,.25,.505,z0+.018,z0+.036,holz,.004))
    for i in range(sitze):
        c=-B/2+.05+b*(i+.5);k=kissen(b-.03,t-.13,.13,polster,druck=3.6,seed=seed+i,n=18,gew=1.3);k=schieben(k,c,.33,.055);y=k['P'][:,1];lo=max(.31-y.min(),1e-3);y=np.where(y<.31,.31-(.31-y)*min(1.,.052/lo),y);k['P'][:,1]=np.maximum(np.where(y>.43,.43+(y-.43)*.62,y)-.034,.249);L.append(k)
        k=kissen(b-.05,.46,.12,ruecken,druck=4.2,seed=seed+20+i,n=18,gew=1.3);L.append(schieben(drehen(drehen(k,-74,achse='x'),(-1)**(seed+i)*2.5),c,.60,z0+.185))
        if wurf: k=kissen(.46,.46,.03,wurf,druck=9,seed=seed+40+i,n=18,gew=1.3);L.append(schieben(drehen(drehen(k,-64,achse='x'),(-1)**i*14),c+(-1)**i*.10,.60,z0+.33))
    return L
def beistell(x,z,r=.26,h=.42,m='nuss'):
    return [drehteil([(0,h),(r-.008,h),(r,h-.008),(r,h-.028),(r-.008,h-.036),(0,h-.036)],m,x,0,z,36),drehteil([(.0,h-.036),(.028,h-.036),(.024,.03),(.15,.014),(.15,0),(0,0)],m,x,0,z,20)]
def topf(x,z,R=.67,h=.82):
    p=[(0,.0),(R*.62,.0),(R*.70,.03),(R*.90,h*.38),(R*.985,h*.74),(R*1.0,h*.86),(R*1.05,h*.90),(R*1.06,h*.97),(R*1.03,h),(R*.95,h),(R*.93,h*.96),(R*.92,h*.86)]
    n=48;rad=np.linspace(0,R*.925,10);w=np.linspace(0,2*np.pi,n+1);r=np.random.default_rng(5);G=np.stack([x+np.outer(rad,np.cos(w)),h*.88+.05*np.exp(-(rad/.25)**2)[:,None]+.012*np.sin(np.outer(rad,np.cos(w))*31+1)*np.sin(np.outer(rad,np.sin(w))*27)+0*np.outer(rad,w),z+np.outer(rad,np.sin(w))],-1)
    e=gitterflaeche(G,'erde',uv1=False)
    if e['N'][:,1].mean()<0:e['F']=e['F'][:,::-1];e['N']=-e['N']
    return [drehteil(p,'topf',x,0,z,56),e]
def figur(x,y,z):
    "Verwitterte Sitzfigur: Lockenkopf, Krug in den Armen, Tuch über dem Schoß, auf einem Felsblock"
    k=lambda a,b,r0,r1=None:('k',a,b,r0,r0 if r1 is None else r1);r=np.random.default_rng(4)
    koerper=[k((-.07,.42,-.02),(.07,.42,-.02),.112),k((0,.46,.0),(0,.58,-.005),.116,.106),k((-.055,.655,-.015),(.055,.655,-.015),.106),k((-.13,.735,-.02),(.13,.735,-.02),.052),k((0,.76,-.01),(.012,.84,.0),.046,.043)]
    kopf=[k((.018,.925,-.005),(.018,.918,.012),.094),k((.022,.866,.035),(.022,.858,.050),.056),k((-.018,.876,.066),(-.018,.876,.066),.030),k((.062,.876,.066),(.062,.876,.066),.030),k((.022,.824,.076),(.022,.824,.076),.022)]
    zuege=[k((.022,.913,.094),(.022,.880,.113),.009,.0165),k((-.024,.929,.086),(.004,.932,.097),.010),k((.040,.932,.097),(.068,.929,.086),.010),k((.004,.853,.101),(.040,.853,.101),.0085),k((.008,.842,.097),(.036,.842,.097),.0095)]
    locken=[]
    for i in range(90): # Haar: Locken auf der Kopfkugel, Gesicht frei
        h=1-2*(i+.5)/90;w=i*2.39996+.4;d=np.array([math.cos(w)*math.sqrt(1-h*h),h,math.sin(w)*math.sqrt(1-h*h)])
        if d[2]>.52 and d[1]<.40 or d[1]<-.62:continue
        p=np.array([.018,.925,-.002])+d*(.102+r.uniform(-.004,.008));t=np.cross(d,r.normal(size=3));t/=np.linalg.norm(t);locken.append(k(tuple(p-t*.011),tuple(p+t*.011),r.uniform(.017,.026),r.uniform(.014,.021)))
    arme=[k((-.165,.722,-.02),(-.226,.535,.045),.049,.040),k((-.18,.655,-.01),(-.205,.60,.012),.046,.042),k((-.226,.532,.048),(-.092,.548,.176),.040,.027),k((-.075,.555,.190),(-.05,.560,.202),.027,.022),
          k((.165,.722,-.02),(.238,.555,.030),.049,.040),k((.182,.66,-.012),(.212,.61,.008),.046,.042),k((.238,.552,.032),(.098,.585,.182),.040,.027),k((.080,.590,.196),(.056,.592,.208),.027,.022)]
    finger=[k((-.052,.582-.0185*i,.208),(-.002,.586-.0185*i,.232-.002*i),.0105,.0085) for i in range(4)]+[k((.058,.622-.0185*i,.212),(.012,.624-.0185*i,.232-.002*i),.0105,.0085) for i in range(4)]
    krug=[k((0,.505,.150),(0,.585,.152),.066,.058),k((0,.585,.152),(0,.665,.152),.040,.030),k((0,.668,.152),(0,.684,.152),.040,.043)]
    beine=[k((-.085,.405,.02),(-.150,.408,.235),.088,.070),k((-.152,.400,.245),(-.152,.385,.250),.066,.062),k((-.154,.375,.245),(-.128,.165,.205),.057,.037),k((-.152,.31,.205),(-.142,.24,.196),.050,.042),
           k((.085,.405,.02),(.158,.400,.225),.088,.070),k((.160,.392,.238),(.160,.378,.242),.066,.062),k((.162,.368,.238),(.150,.160,.245),.057,.037),k((.162,.30,.215),(.156,.23,.222),.050,.042)]
    fuesse=[k((-.126,.135,.200),(-.146,.112,.292),.036,.027),k((.150,.132,.238),(.168,.112,.330),.036,.027)]+[k((-.170+.0125*i,.104,.302+.010*min(i,2)),(-.172+.0125*i,.102,.318+.010*min(i,2)),.0095-.0008*abs(i-3)) for i in range(5)]+[k((.142+.0125*i,.104,.348-.006*i),(.143+.0125*i,.102,.362-.006*i),.0095) for i in range(5)]
    tuch=[]
    for i in range(15): # Tuch: Falten laufen über beide Schenkel und fallen dazwischen herab
        u=i/14;xx=-.215+.43*u;tief=.12+.16*math.sin(u*math.pi)**2+r.uniform(-.02,.02);ob=.475+.016*math.sin(i*2.1);vz=.265-.05*math.sin(u*math.pi)**2+.012*math.cos(i*2.6)
        tuch+=[k((xx*.72,ob,.045),(xx*.96,.468+.006*math.sin(i*1.7),.17),.017,.020),k((xx*.96,.468+.006*math.sin(i*1.7),.17),(xx,.435,vz),.020,.018),k((xx,.435,vz),(xx*1.03+r.uniform(-.008,.008),.435-tief,vz+.004),.018,.012+.005*(i%2))]
    tuch+=[k((-.10+.012*i,.785-.012*i,-.02+.012*i),(.10+.010*i,.555-.010*i,.085+.008*i),.014,.011) for i in range(5)]
    sitz=[('b',(0,.235,-.085),(.205,.155,.140),.035),('b',(-.02,.13,.02),(.17,.06,.13),.03)];sockel=[('b',(0,.045,.055),(.262,.045,.300),.010)]
    v=lambda T:[(t[0],tuple(np.add(t[1],(x,y,z))),tuple(np.add(t[2],(x,y,z))),*t[3:]) if t[0]=='k' else ('b',tuple(np.add(t[1],(x,y,z))),*t[2:]) for t in T]
    neg=[k((-.014,.906,.106),(-.008,.906,.107),.0095),k((.052,.906,.107),(.058,.906,.106),.0095),k((.002,.8475,.114),(.042,.8475,.114),.0045),k((0,.69,.152),(0,.76,.152),.031)]
    n=skulptur([(46,v(koerper)),(60,v(kopf)),(170,v(zuege)),(200,v(locken)),(65,v(arme)),(230,v(finger)),(90,v(krug)),(60,v(beine)),(110,v(fuesse)),(120,v(tuch)),(90,v(sitz)),(200,v(sockel))],v(neg),.0066,'figur',seed=4)
    return drehen(n,-16,um=(x,y,z))
def balustrade(p0,p1,glas,L,h=1.05,feld=1.6):
    "Rahmenlose Glasbrüstung mit schmalem Fußprofil"
    p0,p1=np.array(p0,float),np.array(p1,float);d=p1-p0;l=np.linalg.norm(d);n=max(1,round(l/feld));w=math.degrees(math.atan2(-d[1],d[0]))
    m=(p0+p1)/2;L.append(schieben(drehen(Q(-l/2,l/2,0,.075,-.032,.032,'metall',.004),w),m[0],0,m[1]))
    for i in range(n):
        a=-l/2+l*i/n+.008;b=-l/2+l*(i+1)/n-.008;glas.append(schieben(drehen(Q(a,b,.02,h,-.008,.008,'metall',.002),w),m[0],0,m[1]))
def glasfeld(x0,x1,y0,y1,z0,z1,glas,L,r=.045,m='metall'):
    "Glasfläche mit schmalem Alurahmen; eine Achse ist dünn"
    if abs(x1-x0)<abs(z1-z0):
        x=(x0+x1)/2;t=.022;glas.append(Q(x-.006,x+.006,y0+r,y1-r,z0+r,z1-r,m,.001));L+=[Q(x-t,x+t,y0,y1,z0,z0+r,m,.004),Q(x-t,x+t,y0,y1,z1-r,z1,m,.004),Q(x-t,x+t,y0,y0+r,z0+r,z1-r,m,.004),Q(x-t,x+t,y1-r,y1,z0+r,z1-r,m,.004)]
    else:
        z=(z0+z1)/2;t=.022;glas.append(Q(x0+r,x1-r,y0+r,y1-r,z-.006,z+.006,m,.001));L+=[Q(x0,x0+r,y0,y1,z-t,z+t,m,.004),Q(x1-r,x1,y0,y1,z-t,z+t,m,.004),Q(x0+r,x1-r,y0,y0+r,z-t,z+t,m,.004),Q(x0+r,x1-r,y1-r,y1,z-t,z+t,m,.004)]

def halle():
    L,glas,blatt=[],[],[];H=6.1;ZE=-20.
    # Boden, Rinne, Einfassung
    L+=[Q(-9,-1.28,-.4,0,ZE,14,'boden',.003,1.3),Q(1.28,9.6,-.4,0,ZE,14,'boden',.003,1.3)]
    for s in(-1,1):
        z=14.
        while z>ZE+.01: L.append(Q(s*1.0,s*1.2796,-.4,.0,max(ZE,z-1.6)+.002,z-.002,'kante',.012,1.3));z-=1.6
        L.append(Q(s*1.0,s*1.3,-.7,-.402,ZE,14,'rinne',.002,.4))
    L+=[Q(-1,1,-.7,-.6,ZE,14,'rinne',.002,.4),Q(-1,1,-.7,WY-.004,ZE-.35,ZE,'nass',.004,1.5),Q(-9,-1.0,-.4,0,ZE-.35,ZE,'kante',.012),Q(1.0,9.9,-.4,0,ZE-.35,ZE,'kante',.012),Q(-9,9.9,-2.2,-.4,ZE-.36,ZE,'putz',.01,.4)]
    # Decke, Dachkante, Wände, Pfeiler
    L+=[Q(-9,6.2,H,H+.6,ZE+.1,14,'decke',.01,.8),
        Q(-9.6,-8.6,-.2,H,ZE,14,'putz',.01,.7),Q(-8.6,-4.55,0,H,-11.5,-10.0,'putz',.012),Q(-8.6,-2.85,0,H,ZE,-19.0,'putz',.012),Q(3.75,4.7,0,H,ZE,-19.0,'putz',.012),Q(2.52,3.86,0,H,-10.6,-9.25,'putz',.012)]
    # Dachrand rechts: vorn geschlossen mit zwei Schlitzen, hinten schmale Pfeiler. Daraus kommen die Lichtbahnen auf dem Boden
    for a,b in((-8.65,-1.15),(-.55,4.6),(5.2,13.7)):L.append(Q(5.72,6.12,-.2,H,a,b,'putz',.012,.6))
    for z,t in((-12.0,.62),(-14.7,.46),(-17.2,.46)):L.append(Q(5.66,6.14,-.2,H,z-t/2,z+t/2,'putz',.012,.6))
    L+=[Q(-9,9,-.2,H,13.6,14,'putz',.01,.4)]
    # Glasvitrine links hinten: Türen mit schmalem Rahmen, eine steht offen, Glasböden, einzelne Stücke
    ZV_=-16.4;L+=[Q(-8.6,-4.6,2.62,2.70,ZV_-.10,ZV_+.06,'metall',.004),Q(-8.6,-4.6,.0,.05,ZV_-.10,ZV_+.06,'metall',.004),Q(-4.72,-4.6,0,2.7,-19,ZV_+.06,'putz',.01),Q(-8.6,-4.6,2.70,2.95,-19,ZV_+.06,'putz',.01),Q(-8.5,-4.74,.05,2.6,-18.98,-18.93,'bast',.004,.8)]
    def tuer(x0,x1,grad,um):
        g,l=[],[];glasfeld(x0,x1,.06,2.61,ZV_,ZV_,g,l,.026);L.extend(drehen(n,grad,um=(um,0,ZV_)) for n in l);glas.extend(drehen(n,grad,um=(um,0,ZV_)) for n in g)
    for x0,x1,w_,u in((-8.55,-7.6,0,-8.55),(-7.6,-6.65,0,-6.65),(-6.65,-5.70,-38,-6.65),(-5.70,-4.75,24,-4.75)):tuer(x0,x1,w_,u)
    r=np.random.default_rng(17)
    for y in(.05,.62,1.14,1.64,2.12):
        if y>.1:glas.append(Q(-8.45,-4.78,y-.012,y,-18.9,-18.25,'metall',.001))
        x=-8.2
        while x<-4.95:
            h=r.uniform(.16,.40)*(1.15 if y<.1 else 1);R_=h*r.uniform(.28,.5);z_=-18.55+r.uniform(-.1,.1);a=int(r.integers(5));m=['creme','topf','kante','nuss','putz'][int(r.integers(5))]
            if a==0:p=[(0,0),(R_*.5,0),(R_,h*.42),(R_*.82,h*.75),(R_*.34,h*.92),(R_*.42,h),(R_*.34,h),(R_*.26,h*.9),(0,h*.86)]
            elif a==1:p=[(0,0),(R_*.42,0),(R_*.42,h*.06),(R_*1.3,h*.42),(R_*1.45,h*.55),(R_*1.38,h*.55),(R_*1.2,h*.42),(0,h*.14)]
            elif a==2:p=[(0,0),(R_*.7,0),(R_*.55,h*.3),(R_*.30,h*.6),(R_*.22,h*.95),(R_*.32,h),(R_*.22,h),(0,h*.9)]
            elif a==3:p=[(0,0),(R_*.8,.0),(R_*.8,h*.10),(R_*.16,h*.12),(R_*.16,h*.35)]+[(R_*.75*math.sin(q),h*(.65-.32*math.cos(q))) for q in np.linspace(.25,math.pi,9)]
            else:p=[(0,0),(R_*.62,0),(R_*.66,h*.9),(R_*.62,h),(R_*.54,h),(R_*.54,h*.2),(0,h*.2)]
            L.append(drehteil(p,m,x,y,z_,20,.5));x+=r.uniform(.42,.78)
    # Balustraden
    balustrade((-8.4,ZE+.14),(-1.12,ZE+.14),glas,L);balustrade((1.12,ZE+.14),(3.72,ZE+.14),glas,L);balustrade((4.72,ZE+.14),(8.38,ZE+.14),glas,L);balustrade((9.5,-18.9),(9.5,13),glas,L)
    # Sockel mit Figur
    L+=[Q(2.33,3.17,0,1.48,-8.85,-8.0,'schwarz',.004,1.2),figur(2.75,1.48,-8.42)]
    # Baum im Topf
    L+=topf(-4.15,-7.35);h,b=baum(11,4.6,1.,.075,-4.15,.70,-7.35,neigung=(.10,.05),anzahl=15500,haengend=.55,blatt=(.058,.012),reisig=16);L+=h;blatt.append(b)
    L+=topf(-3.35,-16.6,.36,.5);h,b=baum(29,2.9,.9,.028,-3.35,.42,-16.6,neigung=(.05,.1),anzahl=2600,blatt=(.055,.012),haengend=.4,reisig=12);L+=h;blatt.append(b)
    # Sitzgruppen
    setze=lambda n,w,x,z:[schieben(drehen(k,w),x,0,z) for k in n]
    L+=setze(sessel(sitze=2,wurf='creme',seed=1),62,-3.15,-12.1)+setze(sessel(seed=3,wurf='blau'),160,-2.95,-14.6)+beistell(-2.75,-13.45)
    L+=setze(sessel(polster='creme',ruecken='blau',seed=5),-28,2.75,-13.2)+setze(sessel(seed=6,wurf='blau'),-60,3.1,-14.7)+beistell(2.35,-14.3)
    L+=setze(sessel(sitze=2,wurf='blau',seed=8),-75,6.9,-12.6)+setze(sessel(seed=9),15,5.6,-14.3)+setze(sessel(seed=12,ruecken='blau'),165,5.35,-11.1)+beistell(5.7,-12.7,.36,.36)
    L+=setze(sessel(b=.86,t=.9,seed=14,wurf='creme',holz='nuss'),-118,2.72,-4.25)
    return dict(L=L,glas=glas,blatt=np.concatenate(blatt),wasser=[(-1,1,-.6,ZE,14)],lampen=[(-6.6,2.98,-17.5,3.4,.10,6.),(-8.45,H-.05,-4,.1,16,2.6),(3.2,H-.02,-5.5,.10,6,2.2)])

_W=None
def _waesche(n,m,gew):
    "Teil der simulierten Bettwäsche (waesche.npz), Ursprung am Kopfende in Bettmitte"
    global _W
    if _W is None:_W=dict(np.load(os.path.join(os.path.dirname(os.path.abspath(__file__)),'waesche.npz')))
    P,F=_W[n+'_P'].copy(),_W[n+'_F'];N=np.zeros_like(P);k=np.cross(P[F[:,1]]-P[F[:,0]],P[F[:,2]]-P[F[:,0]])
    for q in range(3):np.add.at(N,F[:,q],k)
    N/=np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-12);return netz(P,N,P[:,[0,2]]+P[:,[1,1]]*.9,F,m,gew)
def bett(x0,z0,b=2.0,l=2.05,kopf=True,dunkles=True,seed=1):
    "Bett: Fuß bei +x. x0 = Kopfende, z0 = Mitte. Decke und Kissen aus der Stoffsimulation"
    s=b/2.;L=[Q(x0,x0+l+.05,.05,.34,z0-b/2-.03,z0+b/2+.03,'bast',.018,1.2),Q(x0+.02,x0+2.03,.345,.60,z0-b/2,z0+b/2,'weiss',.06,1.2)]
    for x in(x0+.1,x0+l-.12):
        for z in(z0-b/2+.1,z0+b/2-.16):L.append(Q(x,x+.06,0,.05,z,z+.06,'nuss',.004,.3))
    if kopf:L.append(Q(x0-.12,x0-.01,.05,1.12,z0-b/2-.12,z0+b/2+.12,'bast',.022,1.2))
    for n in['decke_bett','kissen0','kissen1','kissen2','kissen3']+(['kissen4'] if dunkles else []):
        t=_waesche(n,'dunkel' if n=='kissen4' else 'weiss',1.7);t['P'][:,2]*=s;L.append(schieben(t,x0,0,z0))
    return L
def gartensessel():
    "Gartensessel: Eichenrahmen, Lehne aus Leisten, feste Polster. Rücken bei -z"
    w=.36;L=[]
    for s in(-1,1):
        x=s*w;L+=[Q(x-.025,x+.025,0,.60,.30,.35,'eiche',.006),Q(x-.025,x+.025,0,.60,-.37,-.32,'eiche',.006),Q(x-.035,x+.035,.60,.63,-.38,.37,'eiche',.008),Q(x-.018,x+.018,.24,.30,-.32,.30,'eiche',.004)]
    L+=[Q(-w,w,.24,.30,.305,.34,'eiche',.004),Q(-w,w,.24,.30,-.36,-.325,'eiche',.004),Q(-.33,.33,.30,.43,-.29,.34,'creme',.045,1.3)]
    le=[Q(q-.02,q+.02,.30,.86,-.375,-.355,'eiche',.004) for q in(-.27,-.135,0,.135,.27)]+[Q(-w,w,.84,.90,-.38,-.35,'eiche',.006),Q(-.325,.325,.42,.88,-.345,-.235,'creme',.045,1.3)]
    return L+[drehen(n,-9,um=(0,.3,-.36),achse='x') for n in le]
def stuhl(x,z,w):
    L=[];r=.032
    for sx in(-1,1):L+=[Q(sx*.21-r/2,sx*.21+r/2,0,.44,.17,.17+r,'eiche',.008),Q(sx*.21-r/2,sx*.21+r/2,0,.80,-.21,-.21+r,'eiche',.008),Q(sx*.21-r/2,sx*.21+r/2,.62,.645,-.2,.19,'eiche',.008),Q(sx*.21-r/2,sx*.21+r/2,.44,.63,.16,.16+r,'eiche',.008)]
    L+=[Q(-.225,.225,.425,.465,-.2,.21,'bast',.014),Q(-.21,.21,.70,.79,-.215,-.19,'eiche',.008),Q(-.2,.2,.38,.42,.17,.195,'eiche',.005),Q(-.2,.2,.38,.42,-.2,-.175,'eiche',.005)]
    return [schieben(drehen(k,w),x,0,z) for k in L]
def lampe(x,y,z): return [drehteil([(0,.0),(.07,.0),(.07,.012),(.012,.02),(.010,.20),(0,.20)],'metall',x,y,z,20),drehteil([(.085,.18),(.115,.18),(.095,.36),(.065,.36),(.085,.18)],'leuchte',x,y,z,28)]
def schienen(L,z0,z1):
    b=.028;x=-2.95
    for i in range(3):
        m=-2.861+i*.137;L.append(Q(x,m-b/2,-.3,.0,z0,z1,'kante',.002,.8));L+=[Q(m-b/2,m-b/2+.0045,-.05,.0005,z0,z1,'metall',.0008),Q(m+b/2-.0045,m+b/2,-.05,.0005,z0,z1,'metall',.0008),Q(m-b/2,m+b/2,-.3,-.014,z0,z1,'metall',.001)];x=m+b/2
    L.append(Q(x,-2.52,-.3,.0,z0,z1,'kante',.002,.8))
def regal(L,x0,x1,z,seed=3,h=2.95,tief=.40):
    "Bücherwand aus Nussbaum mit Rückwand, Büchern und Gefäßen"
    L+=[Q(x0,x0+.04,.0,h,z,z+tief,'nuss',.004),Q(x1-.04,x1,.0,h,z,z+tief,'nuss',.004),Q(x0,x1,h-.04,h,z,z+tief,'nuss',.004),Q(x0+.04,x1-.04,.02,h-.05,z,z+.03,'nuss',.002)];r=np.random.default_rng(seed)
    n=max(1,round((x1-x0)/1.1))
    for i in range(1,n):q=x0+(x1-x0)*i/n;L.append(Q(q-.016,q+.016,.0,h-.04,z+.03,z+tief-.01,'nuss',.003))
    for y in(.06,.50,.95,1.42,1.90,2.38):
        L.append(Q(x0+.04,x1-.04,y,y+.032,z+.02,z+tief-.01,'nuss',.004));x=x0+.18
        while x<x1-.30:
            if r.random()<.40:
                rr=r.uniform(.06,.11);hh=r.uniform(.14,.32);L.append(drehteil([(0,0),(rr*.6,0),(rr*.9,hh*.25),(rr,hh*.45),(rr*.75,hh*.8),(rr*.4,hh*.95),(rr*.45,hh),(rr*.36,hh),(rr*.3,hh*.9),(0,hh*.85)],['creme','topf','kante'][int(r.integers(3))],x+.05,y+.032,z+.22,24))
            elif r.random()<.75:
                for k in range(int(r.integers(4,11))):
                    d=r.uniform(.020,.038)
                    if x>x1-.12:break
                    L.append(Q(x,x+d,y+.032,y+.032+r.uniform(.20,.30),z+.10,z+.10+r.uniform(.17,.23),['creme','putz','blau','bast','creme','nuss'][int(r.integers(6))],.002,.4));x+=d+.0015
            x+=r.uniform(.16,.42)
def schreibtisch(L,x0,x1,z):
    L+=[Q(x0,x1,.71,.745,z,z+.60,'eiche',.006),Q(x0+.04,x0+.09,0,.71,z+.04,z+.56,'eiche',.005),Q(x1-.09,x1-.04,0,.71,z+.04,z+.56,'eiche',.005),Q(x0+.09,x1-.09,.60,.71,z+.04,z+.07,'eiche',.004)]+stuhl((x0+x1)/2,z+.84,172)
def suite5():
    L,glas,blatt=[],[],[];H=3.5;XR=2.7
    ZN,ZF=-2.5,-12.5
    # Terrassendeck: Platten einzeln, Fuge 4 mm
    def deck(x0,x1,z0,z1,bx,bz):
        nx=max(1,round((x1-x0)/bx));nz=max(1,round((z1-z0)/bz))
        for i in range(nx):
            for j in range(nz):L.append(Q(x0+(x1-x0)*i/nx+.002,x0+(x1-x0)*(i+1)/nx-.002,-.08,0,z0+(z1-z0)*j/nz+.002,z0+(z1-z0)*(j+1)/nz-.002,'terrasse',.005,1.2,faser=2))
    deck(-2.52,-1.05,-13.1,4.5,1.47,1.6);deck(-1.05,0,-13.1,-9.0,1.05,1.6);deck(-1.05,3.05,-2.5,4.5,1.36,1.6)
    L+=[Q(-2.5,3.0,-.5,-.085,-2.45,4.5,'putz',.004,.3),Q(-2.5,-1.1,-.5,-.085,-13.1,-2.45,'putz',.004,.3),Q(-1.1,-.05,-.5,-.085,-13.1,-9.05,'putz',.004,.3)]
    # Einstieg: drei Stufen ins Wasser, Becken 10 m
    for i,(x,y) in enumerate(((-1.05,-.24),(-.70,-.46),(-.35,-.68))):L.append(Q(x,0 if i==2 else x+.40,-1.4,y,-9.,-2.5,'kante',.012,1.0,faser=2))
    L+=[Q(-.02,XR+.28,-1.5,-1.4,ZF,ZN,'kante',.004,.8),Q(-1.2,-1.05,-1.4,-.081,-9.1,-2.4,'kante',.004,.8),Q(-1.05,0,-1.4,-.081,-9.14,-9.0,'kante',.004,.8),Q(-.12,0,-1.4,-.081,-12.6,-9.0,'kante',.004,.8),Q(-1.1,XR+.3,-1.4,-.081,-2.5,-2.38,'kante',.004,.8)]
    # Überlaufkante, Außenwand, Sammelrinne
    z=ZN+.3
    while z>-13.0:L.append(Q(XR+.26,XR+.35,-1.4,WY-.012,max(-13.05,z-2.2)+.0015,z-.0015,'nass',.006,1.4,faser=2));z-=2.2
    L+=[Q(XR+.02,XR+.33,-6,-1.41,-13.1,4.5,'putz',.01,.5),Q(XR+.35,XR+.80,-1.15,-1.05,-13.1,4.5,'nass',.004,.6),Q(XR+.80,XR+1.0,-1.6,-.92,-13.1,4.5,'kante',.012,.6),Q(3.05,3.4,-1.2,.0,-2.18,4.5,'kante',.012,.8)]
    # Raum
    L+=[Q(-11.9,-2.95,-.3,0,-10.6,-3.0,'boden',.003,1.3),Q(-12.0,-11.8,0,H,-10.8,-2.8,'putz',.01),Q(-12.0,-2.95,0,H,-3.0,-2.8,'putz',.01),
        Q(-12.0,-5.35,0,H,-10.85,-10.6,'putz',.01),Q(-3.55,-2.55,0,H,-10.85,-10.6,'putz',.01),Q(-5.35,-3.55,0,1.02,-10.85,-10.6,'putz',.01),Q(-5.35,-3.55,2.85,H,-10.85,-10.6,'putz',.01),
        Q(-12.2,-2.42,H,H+.5,-10.95,-2.7,'decke',.012),Q(-2.62,-1.85,0,H+.5,-10.95,-10.25,'putz',.014),
        Q(-11.8,-2.9,H-.34,H-.12,-10.58,-10.34,'nuss',.008)]   # Holzblende vor der Rückwand
    L+=[Q(-5.42,-3.48,.985,1.02,-10.62,-10.36,'kante',.01),Q(-5.42,-5.33,1.02,2.9,-10.64,-10.55,'kante',.008),Q(-3.57,-3.48,1.02,2.9,-10.64,-10.55,'kante',.008),Q(-5.42,-3.48,2.83,2.92,-10.64,-10.55,'kante',.008)]
    # Bodenschiene mit drei Läufen und Schiebeflügel, ganz nach hinten geschoben
    schienen(L,-10.3,-3.0)
    for i in range(3):glasfeld(-2.87+i*.137,-2.87+i*.137,.004,H-.02,-10.25+i*.07,-8.45+i*.07,glas,L,.05)
    L.append(Q(-2.98,-2.50,H-.03,H+.001,-10.3,-3.0,'metall',.002))
    # Regalnische links hinten
    regal(L,-10.4,-6.9,-10.6)
    L+=bett(-5.45,-7.40);nacht(L,-5.32,(-8.84,-5.96))
    # Schreibtisch am Fenster
    schreibtisch(L,-5.3,-3.6,-10.32)
    L.append(Q(-7.0,-3.02,.001,.013,-9.3,-5.45,'creme',.005,1.2))  # Teppich unter dem Bett
    # Steinbank am Haus, Bruchsteinmauern, Mauer mit Auslauf
    L+=setze(gartensessel(),90,-1.50,-12.05)
    L.append(felsblock([(-2.6,-1.35,-.3,4.6,-14.4,-13.05)],ziel=4600,seed=1,rau=.014,bank=.034,aufl=.045,zelle=1.0))
    L.append(felsblock([(-1.4,.42,-.3,3.7,-14.0,-12.85),(-.2,.42,3.6,3.85,-13.9,-12.9)],ziel=7000,seed=2,rau=.014,bank=.040,aufl=.045,zelle=1.05))
    L.append(felsblock([(.36,.96,-.3,3.05,-14.0,-13.0),(.90,1.65,-.4,2.55,-14.3,-12.95),(1.5,2.2,-.6,1.75,-14.4,-12.9),(2.05,2.75,-.8,1.05,-14.3,-13.05),(2.6,3.3,-1.2,.45,-14.4,-13.0),(1.5,3.3,-1.5,.12,-13.4,-12.75)],ziel=9000,seed=3,rau=.020,rund=.05,bank=.062,aufl=.045,zelle=.95))
    L+=[Q(.40,.92,3.02,3.10,-13.4,-12.52,'kante',.014),Q(.40,.47,3.10,3.2,-13.4,-12.54,'kante',.01),Q(.85,.92,3.10,3.2,-13.4,-12.54,'kante',.01)]
    L.append(Q(-.02,XR,-1.4,WY+.09,-12.8,-12.5,'kante',.01,.8))
    # Fels hinter dem Fenster
    L.append(felsblock([(-7.5,-2.7,-.5,4.2,-15.2,-13.4)],ziel=2600,aufl=.08,seed=7,rau=.05,rund=.2,m='naturstein',gew=.4,bank=.09,zelle=.9))
    return dict(L=L,glas=glas,blatt=np.zeros((0,10)),wasser=[(0,XR,-1.4,ZF,ZN)],lampen=[(-7.4,H-.04,-10.25,8.,.06,5.),(-5.32,.72,-8.84,.14,.14,26.),(-5.32,.72,-5.96,.14,.14,26.),(-9.5,H-.04,-6.7,.3,5.5,2.2)])
def zimmer(L,glas,x0,z0,z1,H=3.5,fenster=False,decke=True):
    "Rohbau eines Zimmers zur Terrasse: Vorderkante x=-2,95, offene Glaswand, Flügel nach hinten geschoben (z0 hinten, z1 vorn)"
    L+=[Q(x0+.1,-2.95,-.3,0,z0,z1,'boden',.003,1.3),Q(x0,x0+.2,0,H,z0-.2,z1+.2,'putz',.01),Q(-11.8 if x0<-11 else x0,-2.95,0,H,z1,z1+.2,'putz',.01),Q(x0,-2.55,0,H,z0-.25,z0,'putz',.01),Q(-2.98,-2.50,H-.03,H+.001,z0+.3,z1,'metall',.002),Q(-2.62,-1.85,0,H+.5,z0-.35,z0+.35,'putz',.014)]
    schienen(L,z0+.3,z1)
    for i in range(3):glasfeld(-2.87+i*.137,-2.87+i*.137,.004,H-.02,z0+.35+i*.07,z0+2.15+i*.07,glas,L,.05)
def bruestung(L,x,z0,z1,y=.92):
    z=z1
    while z>z0+.05:
        e=max(z0,z-1.9);L+=[Q(x,x+.38,-.6,y-.06,e+.0015,z-.0015,'terrasse',.006,1.1,faser=2),Q(x-.03,x+.41,y-.06,y,e+.0015,z-.0015,'kante',.008,1.2,faser=2)];z=e
def platten(L,x0,x1,z0,z1,bx,bz):
    nx=max(1,round((x1-x0)/bx));nz=max(1,round((z1-z0)/bz))
    for i in range(nx):
        for j in range(nz):L.append(Q(x0+(x1-x0)*i/nx+.002,x0+(x1-x0)*(i+1)/nx-.002,-.08,0,z0+(z1-z0)*j/nz+.002,z0+(z1-z0)*(j+1)/nz-.002,'terrasse',.005,1.2,faser=2))
    L.append(Q(x0,x1,-.5,-.085,z0,z1,'putz',.004,.3))
def nacht(L,x,zz):
    for z in zz:L+=[Q(x-.22,x+.22,.12,.46,z-.22,z+.22,'nuss',.006),Q(x-.18,x+.18,.0,.12,z-.18,z+.18,'nuss',.004)]+lampe(x,.46,z)
setze=lambda n,w,x,z:[schieben(drehen(k,w),x,0,z) for k in n]
def suite2():
    "Terrasse 2 (S2): kleines Zimmer, trockene Terrasse, Brüstung mit Lücke, Treppe mit Geländer hinunter zum Steg"
    L,glas=[],[];H=3.2;platten(L,-2.52,3.0,-10.9,4.5,1.38,1.54);zimmer(L,glas,-8.5,-10.6,-3.,H);L+=[Q(-8.7,-2.42,H,H+.45,-10.95,-2.7,'decke',.012)]
    bruestung(L,3.0,-4.6,4.5);bruestung(L,3.0,-10.9,-6.0)
    for i in range(12):L.append(Q(3.0+i*.31,3.0+i*.31+.345,-.62-.17*i,-.0-.17*i if i else -.004,-5.98,-4.62,'terrasse',.008,1.1,faser=2))
    L+=[Q(3.38,6.8,-3.2,-2.2,-6.4,-5.99,'putz',.01,.4)]
    # Handlauf aus Eisen
    a=np.array([3.10,.98,-4.74]);b=np.array([6.6,.98-.17/.31*3.5,-4.74]);L+=[rohr(np.array([a+[-.25,0,0],a,a+(b-a)*.5,b]),.017,'schwarz',10)]
    for t in(.02,.32,.64,.97):q=a+(b-a)*t;L.append(rohr(np.array([q,q-[0,.98,0]]),.012,'schwarz',8))
    L+=bett(-7.35,-7.4,b=1.8);nacht(L,-7.2,(-8.75,-6.05))
    L+=[Q(-5.0,-3.5,.71,.745,-10.42,-9.85,'eiche',.006),Q(-4.96,-4.91,0,.71,-10.38,-9.9,'eiche',.005),Q(-3.59,-3.54,0,.71,-10.38,-9.9,'eiche',.005),Q(-4.91,-3.59,.60,.71,-10.38,-10.35,'eiche',.004)]+stuhl(-4.25,-9.6,168)
    L.append(Q(-8.0,-3.5,.001,.013,-8.9,-5.4,'creme',.005,1.2));L.append(Q(-8.3,-2.9,H-.32,H-.12,-10.58,-10.36,'nuss',.008))
    L+=setze(gartensessel(),70,.15,-7.9)+setze(gartensessel(),104,.35,-9.6)+beistell(.75,-8.75,.27,.40)
    L.append(felsblock([(-2.7,3.5,-1.,2.6,-13.6,-11.05),(-2.7,1.2,2.,3.9,-13.8,-11.6),(3.0,4.6,-2.,1.0,-13.4,-11.4)],ziel=8000,seed=12,m='fels',rau=.030,rund=.16,aufl=.07,grob=2.3,bank=.075,zelle=1.3))
    return dict(L=L,glas=glas,blatt=np.zeros((0,10)),wasser=[],flaechen=[],lampen=[(-6.0,H-.04,-10.3,4.,.06,4.),(-7.2,.72,-8.75,.14,.14,24.),(-7.2,.72,-6.05,.14,.14,24.)])
def suite8():
    "Haus an der Quelle (S8): zwei Schlafzimmer nebeneinander, Rinne in der Terrasse, dahinter höher als das Dach der Bogen mit der Quelle"
    L,glas=[],[];H=3.5;Z=-21.;platten(L,-2.52,.84,Z,4.5,1.68,1.6);platten(L,2.16,3.0,Z,4.5,.84,1.6)
    zimmer(L,glas,-9.2,-10.6,-3.);zimmer(L,glas,-9.2,-18.8,-11.35);L+=[Q(-9.4,-2.42,H,H+.5,-19.3,-2.7,'decke',.012)]
    z=4.5
    while z>Z+.05:
        e=max(Z,z-1.6)
        for a,b in((.84,1.0),(2.0,2.16)):L.append(Q(a+.002,b,-.6,0,e+.0015,z-.0015,'kante',.008,1.2,faser=2))
        z=e
    L+=[Q(1.0,2.0,-.55,-.42,Z,4.5,'kante',.004,1.),Q(.84,2.16,-.6,0,4.5,4.7,'kante',.01)]
    bruestung(L,3.0,Z-1.5,4.5)
    for z in(-6.8,-15.1):L+=bett(-6.9,z,seed=int(-z));nacht(L,-6.76,(z-1.43,z+1.43));L.append(Q(-8.6,-3.4,.001,.013,z-1.9,z+1.9,'creme',.005,1.1))
    regal(L,-8.9,-5.35,-10.6,seed=8);schreibtisch(L,-5.05,-3.45,-10.34);L.append(Q(-9.0,-2.9,H-.34,H-.12,-10.58,-10.34,'nuss',.008))
    L+=setze(gartensessel(),82,-.35,-6.1)+setze(gartensessel(),98,-.35,-7.7)
    # Schwellen der Rinne zum Bogen hinauf
    for y,z0,z1 in((.42,Z-1.5,Z),(.95,Z-3.1,Z-1.5)):L+=[Q(1.0,2.0,-.6,y-.05,z0,z1,'nass',.02,1.),Q(.72,1.0,-.6,y+.12,z0,z1,'kante',.02,1.),Q(2.0,2.28,-.6,y+.12,z0,z1,'kante',.02,1.)]
    a,b=Z-3.1,Z-6.2;L.append(felsblock([(-3.2,.95,-.6,7.6,b,a),(2.05,5.2,-3.,6.9,b,a),(.7,2.3,-.6,4.45,b,a+.05),(.6,2.4,5.75,8.2,b,a),(.9,1.17,5.05,5.9,b,a),(1.83,2.1,5.15,5.9,b,a),(1.1,1.42,5.42,5.9,b,a),(1.62,1.9,5.50,5.9,b,a),(-6.,-2.8,-.6,6.2,b-.6,a+.2),(.7,2.3,4.,6.,b-.4,b+.7)],ziel=10000,seed=21,m='fels',rau=.030,rund=.10,aufl=.085,gew=.5,grob=2.3,bank=.075,zelle=1.45))
    L+=[felsblock([(-2.35,.30,-.4,2.3,Z-3.,Z-.6)],ziel=2400,seed=25,m='fels',rau=.04,rund=.5,aufl=.08,grob=2.4,bank=.08,zelle=1.),felsblock([(2.3,4.6,-2.4,2.35,Z-3.3,Z-1.9),(2.3,4.4,-2.4,1.5,Z-3.2,Z-1.3),(2.4,3.6,-2.,.75,Z-1.6,Z-.2)],ziel=2400,seed=27,m='fels',rau=.04,rund=.3,aufl=.08,grob=2.4,bank=.08,zelle=1.)]
    return dict(L=L,glas=glas,blatt=np.zeros((0,10)),wasser=[],flaechen=[(1.0,2.0,Z,4.5)],lampen=[(-6.0,H-.04,-10.35,5.,.06,4.),(-6.0,H-.04,-18.5,5.,.06,4.)]+[(-6.76,.72,z+d,.14,.14,24.) for z in(-6.8,-15.1) for d in(-1.43,1.43)])
def _neu(n):
    def f():
        import importlib.util as u;s=u.spec_from_file_location('raum_'+n,os.path.join(os.path.dirname(os.path.abspath(__file__)),'raeume_neu',n+'.py'));m=u.module_from_spec(s);s.loader.exec_module(m);return m.bau()
    return f
RAEUME=dict(halle=halle,t5=suite5,t2=suite2,t8=suite8,**{n:_neu(n) for n in('klippe','quelle','hoehle','tafel','becken','bucht')})

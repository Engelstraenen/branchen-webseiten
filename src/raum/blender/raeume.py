"""Die Räume: Halle (Panel 3) und Suite Terrasse 5 (Panel 4). y=0 ist der Fertigboden, Wasser steht bei y=-0,05."""
import numpy as np, math
from bausatz import *
WY=-.05
Q=quader
def felsblock(kaesten,m='naturstein',aufl=.05,rau=.03,ziel=5000,seed=0,rund=.03,gew=.6,grob=1.9):
    "Grob behauene Steine: Kästen als Abstandsfeld, Rauschen darauf, Oberfläche neu vernetzt"
    import bpy
    K=np.array([[min(a,b) for a,b in((k[0],k[1]),(k[2],k[3]),(k[4],k[5]))]+[max(a,b) for a,b in((k[0],k[1]),(k[2],k[3]),(k[4],k[5]))] for k in kaesten],float);lo=K[:,:3].min(0)-.2;hi=K[:,3:].max(0)+.2
    X=np.stack(np.meshgrid(*[np.arange(lo[i],hi[i],aufl) for i in range(3)],indexing='ij'),-1);D=np.full(X.shape[:3],9.)
    for k in K:
        mi=(k[:3]+k[3:])/2;h=(k[3:]-k[:3])/2-rund;q=np.abs(X-mi)-h;D=np.minimum(D,np.linalg.norm(np.maximum(q,0),axis=-1)+np.minimum(q.max(-1),0)-rund)
    from numpy.fft import rfftn,irfftn,fftfreq,rfftfreq
    s=X.shape[:3];kk=np.sqrt(fftfreq(s[0],aufl)[:,None,None]**2+fftfreq(s[1],aufl)[None,:,None]**2+rfftfreq(s[2],aufl)[None,None,:]**2);kk[0,0,0]=1;r=np.random.default_rng(seed)
    f=lambda b,lo_:(lambda n:n/n.std())(irfftn(rfftn(r.standard_normal(s))*kk**-b*np.exp(-(lo_/kk)**2),s))
    D=D+f(grob,.5)*rau+np.abs(f(grob+.2,.7))*rau*.9;P,F=oberflaeche(D,lo,aufl)
    me=bpy.data.meshes.new('f');me.from_pydata([(p[0],-p[2],p[1]) for p in P],[],F.tolist());o=bpy.data.objects.new('f',me);bpy.context.scene.collection.objects.link(o)
    if len(F)>ziel:mo=o.modifiers.new('d','DECIMATE');mo.ratio=ziel/len(F)
    e=o.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh();e.calc_loop_triangles();v=np.array([w.co[:] for w in e.vertices]);t=np.array([q.vertices[:] for q in e.loop_triangles]);bpy.data.objects.remove(o)
    P=np.stack([v[:,0],v[:,2],-v[:,1]],1);N=normalen(P,t)
    # Kastenprojektion je Dreieck
    g=np.cross(P[t[:,1]]-P[t[:,0]],P[t[:,2]]-P[t[:,0]]);a=np.abs(g).argmax(1);PP=P[t].reshape(-1,3);NN=N[t].reshape(-1,3);aa=np.repeat(a,3);U=np.where((aa==0)[:,None],PP[:,[2,1]],np.where((aa==1)[:,None],PP[:,[0,2]],PP[:,[0,1]]));return netz(PP,NN,U,np.arange(len(PP)).reshape(-1,3),m,gew)

def sessel(b=.78,t=.82,polster='creme',ruecken='creme',holz='eiche',sitze=1,wurf=None,seed=0):
    "Niedriger Loungesessel oder Sofa: Eichenrahmen, lose Polster. Rücken bei -z, Ursprung Mitte Boden"
    L=[];B=b*sitze+.10;x0,x1=-B/2,B/2;z0,z1=-t/2,t/2;r=.055
    for x in(x0,x1-r):
        L+=[Q(x,x+r,0,.56,z1-r,z1,holz,.008),Q(x,x+r,0,.60,z0,z0+r,holz,.008),Q(x-.008,x+r+.008,.56,.592,z0+.02,z1+.015,holz,.010),Q(x+.008,x+r-.008,.19,.25,z0+r,z1-r,holz,.006)]
    L+=[Q(x0+r,x1-r,.19,.255,z1-r+.006,z1-.006,holz,.006),Q(x0+r,x1-r,.19,.255,z0+.006,z0+r-.006,holz,.006),Q(x0+r,x1-r,.50,.555,z0+.006,z0+r-.012,holz,.006)]
    for i in range(int(B/.16)): x=x0+.10+i*(B-.2)/max(1,int(B/.16)-1);L.append(Q(x-.016,x+.016,.25,.505,z0+.018,z0+.036,holz,.004))
    for i in range(sitze):
        c=-B/2+.05+b*(i+.5);k=kissen(b-.03,t-.13,.13,polster,druck=5,seed=seed+i,n=16,gew=1.3);L.append(schieben(k,c,.33,.055))
        k=kissen(b-.05,.46,.12,ruecken,druck=6,seed=seed+20+i,n=16,gew=1.3);L.append(schieben(drehen(k,-74,achse='x'),c,.60,z0+.185))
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
    "Verwitterte Sitzfigur: Kopf, Rumpf, angezogene Knie, Arme um ein Gefäß. Stark abgewittert, keine Gesichtszüge"
    s=lambda a,b,r0,r1:((x+a[0],y+a[1],z+a[2]),(x+b[0],y+b[1],z+b[2]),r0,r1)
    K=[s((-.23,.05,-.17),(.23,.05,-.17),.06,.06),s((-.23,.05,.17),(.23,.05,.17),.06,.06),s((-.2,.06,0),(.2,.06,0),.09,.09),   # Fuß der Figur
       s((0,.20,-.06),(0,.34,-.06),.19,.17),s((0,.36,-.05),(0,.66,-.03),.155,.165),s((-.13,.70,-.03),(.13,.70,-.03),.085,.085), # Gesäß, Rumpf, Schultern
       s((0,.76,-.02),(.01,.84,.0),.06,.06),s((.015,.95,.02),(.0,.90,.05),.112,.085),s((-.04,1.0,-.03),(.06,1.0,-.03),.095,.09),   # Hals, Kopf, Haar
       s((-.10,.27,.0),(-.17,.40,.20),.095,.082),s((-.17,.40,.20),(-.14,.12,.19),.078,.058),s((.10,.27,.0),(.18,.38,.20),.095,.082),s((.18,.38,.20),(.14,.12,.20),.078,.058),s((-.14,.10,.20),(-.14,.09,.28),.05,.04),s((.14,.10,.20),(.14,.09,.29),.05,.04),
       s((-.21,.68,-.02),(-.25,.50,.06),.062,.052),s((-.25,.50,.06),(-.07,.50,.20),.05,.042),s((.21,.68,-.02),(.26,.52,.05),.062,.052),s((.26,.52,.05),(.07,.47,.21),.05,.042),s((0,.40,.20),(0,.56,.20),.075,.10)]
    return stein_koerper(K,.016,'figur',seed=4,rau=.0085,ziel=9000)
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
        while z>ZE+.01: L.append(Q(s*1.0,s*1.277,-.4,.0,max(ZE,z-1.6)+.002,z-.002,'kante',.012,1.3));z-=1.6
        L.append(Q(s*1.0,s*1.3,-.7,-.402,ZE,14,'rinne',.002,.4))
    L+=[Q(-1,1,-.7,-.6,ZE,14,'rinne',.002,.4),Q(-1,1,-.7,WY-.004,ZE-.35,ZE,'nass',.004,1.5),Q(-9,-1.0,-.4,0,ZE-.35,ZE,'kante',.012),Q(1.0,9.9,-.4,0,ZE-.35,ZE,'kante',.012),Q(-9,9.9,-2.2,-.4,ZE-.36,ZE,'putz',.01,.4)]
    # Decke, Dachkante, Wände, Pfeiler
    L+=[Q(-9,6.2,H,H+.6,-9.0,14,'decke',.01,.8),Q(-9,10.4,H,H+.6,ZE+.1,-9.0,'decke',.01,.8),
        Q(-9.6,-8.6,-.2,H,ZE,14,'putz',.01,.7),Q(-8.6,-4.55,0,H,-11.5,-10.0,'putz',.012),Q(-8.6,-2.85,0,H,ZE,-19.0,'putz',.012),Q(3.75,4.7,0,H,ZE,-19.0,'putz',.012),Q(8.4,9.9,0,H,ZE,-19.0,'putz',.012),Q(2.52,3.86,0,H,-10.6,-9.25,'putz',.012)]
    for z in(-1.4,3.4,8.2):L.append(Q(2.52,3.86,0,H,z-.65,z+.65,'putz',.012,.6))
    L+=[Q(-9,9,-.2,H,13.6,14,'putz',.01,.4)]
    # verglaste Nische links hinten
    for x0,x1 in((-8.6,-7.3),(-7.3,-6.0),(-6.0,-4.7)):glasfeld(x0,x1,0,3.0,-16.4,-16.4,glas,L)
    L+=[Q(-8.6,-4.6,3.0,3.10,-16.5,-16.3,'metall',.004),Q(-4.72,-4.6,0,3.1,-19,-16.3,'putz',.01),Q(-8.6,-4.6,3.1,3.25,-19,-16.3,'putz',.01)]
    for y in(.9,1.45,2.0):L.append(Q(-8.2,-5.0,y,y+.04,-18.95,-18.6,'eiche',.005))
    # Balustraden
    balustrade((-8.4,ZE+.14),(-1.12,ZE+.14),glas,L);balustrade((1.12,ZE+.14),(3.72,ZE+.14),glas,L);balustrade((4.72,ZE+.14),(8.38,ZE+.14),glas,L);balustrade((9.5,-18.9),(9.5,13),glas,L)
    # Sockel mit Figur
    L+=[Q(2.33,3.17,0,1.48,-8.85,-8.0,'schwarz',.004,1.2),figur(2.75,1.48,-8.42)]
    # Baum im Topf
    L+=topf(-4.15,-7.35);h,b=baum(11,4.6,1.,.075,-4.15,.70,-7.35,neigung=(.10,.05),anzahl=7600,haengend=.6);L+=h;blatt.append(b)
    L+=topf(-3.35,-16.6,.36,.5);h,b=baum(29,2.9,.9,.028,-3.35,.42,-16.6,neigung=(.05,.1),anzahl=2100,blatt=(.075,.026),haengend=.2);L+=h;blatt.append(b)
    # Sitzgruppen
    setze=lambda n,w,x,z:[schieben(drehen(k,w),x,0,z) for k in n]
    L+=setze(sessel(sitze=2,wurf='creme',seed=1),62,-3.15,-12.1)+setze(sessel(seed=3,wurf='blau'),160,-2.95,-14.6)+beistell(-2.75,-13.45)
    L+=setze(sessel(polster='creme',ruecken='blau',seed=5),-28,2.75,-13.2)+setze(sessel(seed=6,wurf='blau'),-60,3.1,-14.7)+beistell(2.35,-14.3)
    L+=setze(sessel(sitze=2,wurf='blau',seed=8),-75,6.9,-12.6)+setze(sessel(seed=9),15,5.6,-14.3)+setze(sessel(seed=12,ruecken='blau'),165,5.35,-11.1)+beistell(5.7,-12.7,.36,.36)
    L+=setze(sessel(b=.86,t=.9,seed=14,wurf='creme'),-118,2.98,-3.62)
    return dict(L=L,glas=glas,blatt=np.concatenate(blatt),wasser=[(-1,1,-.6,ZE,14)],lampen=[(-6.6,2.98,-17.5,3.4,.10,6.),(-8.45,H-.05,-4,.1,16,2.6),(3.2,H-.02,-5.5,.10,6,2.2)])

def bett(x0,z0,b=2.0,l=2.05,kopf=True,dunkles=True,seed=1):
    "Bett: Fuß bei +x. x0 = Kopfende, z0 = Mitte"
    L=[Q(x0,x0+l+.05,.05,.34,z0-b/2-.03,z0+b/2+.03,'bast',.018,1.2),Q(x0+.02,x0+l+.03,.345,.60,z0-b/2,z0+b/2,'weiss',.06,1.2)]
    for x in(x0+.1,x0+l-.12):
        for z in(z0-b/2+.1,z0+b/2-.16):L.append(Q(x,x+.06,0,.05,z,z+.06,'nuss',.004,.3))
    L.append(schieben(decke_auf_bett(b,l,.24,.20,'weiss',seed),x0+l/2+.02,.60,z0))
    if kopf:L.append(Q(x0-.12,x0-.01,.05,1.12,z0-b/2-.12,z0+b/2+.12,'bast',.022,1.2))
    for i,z in enumerate((-b/4,b/4)):
        k=kissen(.78,.50,.07,'weiss',druck=9,seed=50+i,n=20,gew=1.6);L+=[schieben(drehen(drehen(drehen(k,90),-0),52,achse='z'),x0+.20,.83,z0+z),schieben(drehen(drehen(kissen(.72,.46,.06,'weiss',druck=9,seed=54+i,n=20,gew=1.6),90),34,achse='z'),x0+.44,.79,z0+z*1.02)]
    if dunkles:L.append(schieben(drehen(drehen(kissen(.56,.40,.04,'dunkel',druck=9,seed=60,n=18,gew=1.5),90),48,achse='z'),x0+.66,.84,z0+.10))
    return L
def stuhl(x,z,w):
    L=[];r=.032
    for sx in(-1,1):L+=[Q(sx*.21-r/2,sx*.21+r/2,0,.44,.17,.17+r,'eiche',.008),Q(sx*.21-r/2,sx*.21+r/2,0,.80,-.21,-.21+r,'eiche',.008),Q(sx*.21-r/2,sx*.21+r/2,.62,.645,-.2,.19,'eiche',.008),Q(sx*.21-r/2,sx*.21+r/2,.44,.63,.16,.16+r,'eiche',.008)]
    L+=[Q(-.225,.225,.425,.465,-.2,.21,'bast',.014),Q(-.21,.21,.70,.79,-.215,-.19,'eiche',.008),Q(-.2,.2,.38,.42,.17,.195,'eiche',.005),Q(-.2,.2,.38,.42,-.2,-.175,'eiche',.005)]
    return [schieben(drehen(k,w),x,0,z) for k in L]
def lampe(x,y,z): return [drehteil([(0,.0),(.07,.0),(.07,.012),(.012,.02),(.010,.20),(0,.20)],'metall',x,y,z,20),drehteil([(.085,.18),(.115,.18),(.095,.36),(.065,.36),(.085,.18)],'leuchte',x,y,z,28)]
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
    L+=[Q(-.02,XR,-1.5,-1.4,ZF,ZN,'kante',.004,.8),Q(-1.2,-1.05,-1.4,-.081,-9.1,-2.4,'kante',.004,.8),Q(-1.05,0,-1.4,-.081,-9.14,-9.0,'kante',.004,.8),Q(-.12,0,-1.4,-.081,-12.6,-9.0,'kante',.004,.8),Q(-1.1,XR+.3,-1.4,-.081,-2.5,-2.38,'kante',.004,.8)]
    # Überlaufkante, Außenwand, Sammelrinne
    z=ZN+.3
    while z>-13.0:L.append(Q(XR,XR+.35,-1.4,WY-.004,max(-13.05,z-2.2)+.0015,z-.0015,'nass',.006,1.4,faser=2));z-=2.2
    L+=[Q(XR+.02,XR+.33,-6,-1.41,-13.1,4.5,'putz',.01,.5),Q(XR+.35,XR+.80,-1.15,-1.05,-13.1,4.5,'nass',.004,.6),Q(XR+.80,XR+1.0,-1.6,-.92,-13.1,4.5,'kante',.012,.6),Q(3.05,3.4,-1.2,.0,-2.18,4.5,'kante',.012,.8)]
    # Raum
    L+=[Q(-11.9,-2.95,-.3,0,-10.6,-3.0,'boden',.003,1.3),Q(-12.0,-11.8,0,H,-10.8,-2.8,'putz',.01),Q(-12.0,-2.95,0,H,-3.0,-2.8,'putz',.01),
        Q(-12.0,-5.35,0,H,-10.85,-10.6,'putz',.01),Q(-3.55,-2.55,0,H,-10.85,-10.6,'putz',.01),Q(-5.35,-3.55,0,1.02,-10.85,-10.6,'putz',.01),Q(-5.35,-3.55,2.85,H,-10.85,-10.6,'putz',.01),
        Q(-12.2,-2.42,H,H+.5,-10.95,-2.7,'decke',.012),Q(-2.62,-1.85,0,H+.5,-10.95,-10.25,'putz',.014),
        Q(-11.8,-2.9,H-.34,H-.12,-10.58,-10.34,'nuss',.008)]   # Holzblende vor der Rückwand
    L+=[Q(-5.42,-3.48,.985,1.02,-10.62,-10.36,'kante',.01),Q(-5.42,-5.33,1.02,2.9,-10.64,-10.55,'kante',.008),Q(-3.57,-3.48,1.02,2.9,-10.64,-10.55,'kante',.008),Q(-5.42,-3.48,2.83,2.92,-10.64,-10.55,'kante',.008)]
    # Bodenschiene mit drei Läufen und Schiebeflügel, ganz nach hinten geschoben
    L.append(Q(-2.95,-2.52,-.3,-.012,-10.3,-3.0,'metall',.002))
    for i in range(4):L.append(Q(-2.95+i*.137,-2.95+i*.137+.018,-.05,.0,-10.3,-3.0,'metall',.002))
    for i in range(3):glasfeld(-2.87+i*.137,-2.87+i*.137,.004,H-.02,-10.25+i*.07,-8.45+i*.07,glas,L,.05)
    L.append(Q(-2.98,-2.50,H-.03,H+.001,-10.3,-3.0,'metall',.002))
    # Regalnische links hinten
    L+=[Q(-9.9,-9.86,.0,2.95,-10.6,-10.2,'nuss',.004),Q(-6.94,-6.9,.0,2.95,-10.6,-10.2,'nuss',.004),Q(-9.9,-6.9,2.91,2.95,-10.6,-10.2,'nuss',.004),Q(-9.86,-6.94,.02,2.9,-10.6,-10.57,'nuss',.002)]
    r=np.random.default_rng(3)
    for y in(.42,.95,1.45,1.95,2.45):
        L.append(Q(-9.86,-6.94,y,y+.035,-10.58,-10.2,'nuss',.004));x=-9.7
        while x<-7.2:
            if r.random()<.42:
                rr=r.uniform(.05,.10);hh=r.uniform(.12,.30);L.append(drehteil([(0,0),(rr*.6,0),(rr,hh*.45),(rr*.75,hh*.8),(rr*.4,hh*.95),(rr*.45,hh),(rr*.36,hh),(rr*.3,hh*.9),(0,hh*.85)],['creme','topf','figur'][int(r.integers(3))],x,y+.035,-10.38,22))
            elif r.random()<.6:
                for k in range(int(r.integers(2,5))):L.append(Q(x+k*.034,x+k*.034+.029,y+.035,y+.035+r.uniform(.22,.31),-10.5,-10.29,['creme','putz','blau','bast'][int(r.integers(4))],.003,.5))
            x+=r.uniform(.28,.55)
    L+=bett(-6.62,-7.75)
    for z in(-9.18,-6.32):L+=[Q(-6.70,-6.26,.12,.46,z-.22,z+.22,'nuss',.006),Q(-6.66,-6.30,.0,.12,z-.18,z+.18,'nuss',.004)]
    L+=lampe(-6.48,.46,-9.18)+lampe(-6.48,.46,-6.32)
    # Schreibtisch am Fenster
    L+=[Q(-5.3,-3.6,.71,.745,-10.32,-9.72,'eiche',.006),Q(-5.26,-5.21,0,.71,-10.28,-9.76,'eiche',.005),Q(-3.69,-3.64,0,.71,-10.28,-9.76,'eiche',.005),Q(-5.21,-3.69,.60,.71,-10.28,-10.25,'eiche',.004)]+stuhl(-4.45,-9.48,172)
    L.append(Q(-8.6,-3.4,.001,.013,-9.35,-5.35,'creme',.005,1.2))  # Teppich unter dem Bett
    # Steinbank am Haus, Bruchsteinmauern, Mauer mit Auslauf
    L+=[Q(-2.45,-1.95,.0,.40,-12.6,-11.2,'kante',.012),schieben(kissen(.48,1.36,.10,'creme',druck=5,seed=70,n=14),-2.20,.455,-11.9)]
    L.append(felsblock([(-2.6,-1.35,-.3,4.6,-14.4,-13.05)],ziel=2600,seed=1,rau=.022))
    L.append(felsblock([(-1.4,.42,-.3,3.7,-14.0,-12.85),(-.2,.42,3.6,3.85,-13.9,-12.9)],ziel=4200,seed=2,rau=.022))
    L.append(felsblock([(.36,.96,-.3,3.05,-14.0,-13.0),(.90,1.65,-.4,2.55,-14.3,-12.95),(1.5,2.2,-.6,1.75,-14.4,-12.9),(2.05,2.75,-.8,1.05,-14.3,-13.05),(2.6,3.3,-1.2,.45,-14.4,-13.0),(1.5,3.3,-1.5,.12,-13.4,-12.75)],ziel=6500,seed=3,rau=.032,rund=.06))
    L+=[Q(.40,.92,3.02,3.10,-13.4,-12.52,'kante',.014),Q(.40,.47,3.10,3.2,-13.4,-12.54,'kante',.01),Q(.85,.92,3.10,3.2,-13.4,-12.54,'kante',.01)]
    L.append(Q(-.02,XR,-1.4,WY+.09,-12.8,-12.5,'kante',.01,.8))
    # Fels hinter dem Fenster
    L.append(felsblock([(-7.5,-2.7,-.5,4.2,-15.2,-13.4)],ziel=1500,aufl=.09,seed=7,rau=.09,rund=.2,m='naturstein',gew=.4))
    return dict(L=L,glas=glas,blatt=np.zeros((0,10)),wasser=[(0,XR,-1.4,ZF,ZN)],lampen=[(-7.4,H-.04,-10.25,8.,.06,5.),(-6.48,.72,-9.18,.14,.14,26.),(-6.48,.72,-6.32,.14,.14,26.),(-9.5,H-.04,-6.7,.3,5.5,2.2)])
RAEUME=dict(halle=halle,t5=suite5)

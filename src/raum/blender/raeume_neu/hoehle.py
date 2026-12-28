"""Die Höhle (Panel 5): Fels als geschlossene Luftblase aus einem Abstandsfeld, runde Öffnung, rundes Becken, vier Liegen.
Gebaut mit Blick nach -z, am Ende um DREH gedreht, damit die Sonne von links hinter dem Wasser kommt. js/raeume/hoehle.js dreht die Kamera gleich mit."""
import math, numpy as np
from bausatz import *
DREH=90.;LOCH=(0.,-1.25,1.25) # x, z, Halbmesser
RH,RV=6.4,11.5              # Beckenrand hinten (Kreis) und nach vorn
Q=quader
def rand(w,ab=0.):
    "Beckenrand im Winkel w (0 = +x, 90 = nach hinten), ab Meter weiter außen"
    s=math.sin(w);c=math.cos(w);r=RH if s>=0 else 1/math.sqrt((c/RH)**2+(s/RV)**2);return ((r+ab)*c,-(r+ab)*s)
def bogenstein(w0,w1,d0,d1,y0,y1,m,f=.012,n=4,gew=1.):
    "Gebogener Randstein: Oberseite, Vorder- und Rückseite, Stirnseiten, gebrochene Kante"
    T=[];ws=np.linspace(w0,w1,n+1);pf=[(d0,y0),(d0,y1-f),(d0+f,y1),(d1-f,y1),(d1,y1-f),(d1,y0)]
    for (a,b),(c,d) in zip(pf[:-1],pf[1:]):
        P=np.array([[[rand(w,a)[0],b,rand(w,a)[1]],[rand(w,c)[0],d,rand(w,c)[1]]] for w in ws]);k=gitterflaeche(P,m,gew=gew,uv1=False);aus=np.array([rand(w0,1)[0]-rand(w0)[0],0,rand(w0,1)[1]-rand(w0)[1]]);soll=(np.array([0,1,0]) if b==d else aus*(-1 if c==d0 or c==d0+f else 1)+np.array([0,1 if b!=y0 and d!=y0 else 0,0]))
        if (k['N'].mean(0)@soll)<0:k['F']=k['F'][:,::-1];k['N']=-k['N']
        k['LP']=k['F'];T.append(k)
    for w,s in((w0,-1),(w1,1)):
        a,b=rand(w,d0),rand(w,d1);P=np.array([[[a[0],y0,a[1]],[a[0],y1-f,a[1]]],[[b[0],y0,b[1]],[b[0],y1-f,b[1]]]]);T.append(gitterflaeche(P,m,gew=gew,uv1=False))
    return T
def hoehlenfels(ziel=25000,a=.105,seed=5):
    import bpy
    from numpy.fft import rfftn,irfftn,fftfreq,rfftfreq
    lo=np.array([-11.5,-.95,-13.2]);hi=np.array([11.5,8.6,13.6]);X=np.stack(np.meshgrid(*[np.arange(lo[i],hi[i],a) for i in range(3)],indexing='ij'),-1).astype('f4');x,y,z=X[...,0],X[...,1],X[...,2];s=x.shape
    kk=np.sqrt(fftfreq(s[0],a)[:,None,None]**2+fftfreq(s[1],a)[None,:,None]**2+rfftfreq(s[2],a)[None,None,:]**2);kk[0,0,0]=1;r=np.random.default_rng(seed)
    f=lambda b,tief,hoch=99.:(lambda n:(n/n.std()).astype('f4'))(irfftn(rfftn(r.standard_normal(s))*kk**-b*np.exp(-(tief/kk)**2)*np.exp(-(kk/hoch)**2),s))
    ell=lambda c,h,p=2.:(((np.abs(x-c[0])/h[0])**p+(np.abs(y-c[1])/h[1])**p+(np.abs(z-c[2])/h[2])**p)**(1/p)-1)*min(h)
    # Luft: Halle hinten, zwei Nischen, Gang mit Bogen vorn
    halle=ell((0,.45,-4.3),(8.9,4.35,6.5),2.4);nl=ell((-5.0,.7,-9.3),(3.1,2.5,2.9),2.5);nr=ell((5.0,.7,-9.1),(3.0,2.3,2.8),2.5)
    st=np.clip((z-1.6)/9.,0,1);hw=3.75+1.5*st+np.where(x>0,.5*np.clip((z-2.2)/1.5,0,1)*np.clip(1.6-y,0,1),0);u=np.abs(x)/hw;v=np.clip(y-1.0,0,None)/(3.95+1.3*st);gang=((u**2.15+v**2.15)**(1/2.15)-1)*3.6;vorn=-.7+1.75*np.clip((np.abs(x)-.9)/2.6,0,1);tor=((np.abs(x)/3.6)**2.5+(np.clip(y-.3,0,None)/4.2)**2.5)**.4*3.6-3.6;gang=np.maximum(np.maximum(gang,vorn-z),np.minimum(z-12.2,tor)) # hinter der Kamera der Eingang: weiches Tageslicht von vorn
    e=sum(np.exp(-3.2*np.clip(q,-3,6)) for q in(halle,nl,nr,gang));L=-np.log(np.maximum(e,1e-12))/3.2
    ka=np.abs(f(2.2,.16,.9));L=L-f(2.5,.10,.40)*.26-f(2.3,.35,1.0)*.10+np.clip(.20-ka,0,1)*.45+f(2.0,.9,2.6)*.034
    # Bögen links und rechts vorn etwas wulstiger, Schacht nach links und hinten aufgeweitet, damit Sonne und Himmel hineinfallen
    rr=np.hypot(x-LOCH[0],z-LOCH[1]);w=np.arctan2(z-LOCH[1],x-LOCH[0]);auf=.18+.95*np.clip(np.cos(w-math.radians(198)),0,1)+.28*np.clip(-np.sin(w),0,1);R=LOCH[2]+auf*np.clip(y-4.75,0,3)+.10*np.sin(w*3+1)+.06*np.sin(w*5)+f(2.0,.5,2.5)*.05
    ob=6.0+.10*f(2.2,.2,1.2)+np.clip(-(z-LOCH[1])-1.8,0,2.2)*.42+np.clip(x-.6,0,3)*.12
    L=np.maximum(L,(y-ob+.55)) # über der Decke bleibt mindestens ein halber Meter Fels
    L=np.minimum(L,np.where(y>3.4,rr-R,9.));L=np.minimum(L,(ob-y)*.8)
    D=-L;P,F=oberflaeche(D,lo,a);m=P[F].mean(1);fy=np.cross(P[F[:,1]]-P[F[:,0]],P[F[:,2]]-P[F[:,0]])[:,1];weg=(m[:,1]<-.34)|((m[:,1]>5.3)&(np.hypot(m[:,0]-LOCH[0],m[:,2]-LOCH[1])>4.8)&(fy>0));F=F[~weg];F=haupt(P,F)
    me=bpy.data.meshes.new('f');q,i=np.unique(F,return_inverse=True);P=P[q];F=i.reshape(-1,3);me.from_pydata([(p[0],-p[2],p[1]) for p in P],[],F.tolist());o=bpy.data.objects.new('f',me);bpy.context.scene.collection.objects.link(o);n=len(F);print('Fels',n)
    for _ in range(3):
        if n<ziel*1.08:break
        mo=o.modifiers.new('d','DECIMATE');mo.ratio=max(.04,ziel/n);n=len(o.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh().polygons)
    g=o.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh();g.calc_loop_triangles();v=np.array([w.co[:] for w in g.vertices]);t=np.array([q.vertices[:] for q in g.loop_triangles]);bpy.data.objects.remove(o)
    P=np.stack([v[:,0],v[:,2],-v[:,1]],1);N=normalen(P,t);import raeume
    # Abwicklung in wenigen großen Stücken: Hauptrichtung aus stark geglätteten Normalen, danach Mehrheit der Nachbarn
    k=len(P);G=N.copy();za=np.zeros((k,6));zu=lambda W,Z:[np.add.at(Z,t[:,c],W) for c in range(3)]
    for _ in range(9):
        H=np.zeros((k,3));zu(G[t].mean(1),H);G=.3*G+.7*H/np.maximum(np.linalg.norm(H,axis=1,keepdims=True),1e-9);G/=np.maximum(np.linalg.norm(G,axis=1,keepdims=True),1e-9)
    gm=G[t].mean(1)*[1,1.25,1];ax=np.abs(gm).argmax(1);lab=ax*2+(gm[np.arange(len(t)),ax]>0)
    for _ in range(4):za[:]=0;zu(np.eye(6)[lab],za);lab=za[t].sum(1).argmax(1)
    e=np.cross(P[t[:,1]]-P[t[:,0]],P[t[:,2]]-P[t[:,0]]);e/=np.maximum(np.linalg.norm(e,axis=1,keepdims=True),1e-12);q=np.arange(len(t));eig=np.abs(e).argmax(1);mi=P[t].mean(1);st=(np.abs(e[q,lab//2])<.34)|((mi[:,1]>4.3)&(np.hypot(mi[:,0]-LOCH[0],mi[:,2]-LOCH[1])<3.2)&(np.abs(e[q,lab//2])<.62));lab=np.where(st,eig*2+(e[q,eig]>0),lab);za[:]=0;zu(np.eye(6)[lab],za);lab=za[t].sum(1).argmax(1) # steile Stellen nach ihrer eigenen Richtung, sonst zieht der Stein Schlieren
    ax=np.repeat(lab//2,3);PP=P[t].reshape(-1,3);NN=N[t].reshape(-1,3);U=np.where((ax==0)[:,None],PP[:,[2,1]],np.where((ax==1)[:,None],PP[:,[0,2]],PP[:,[0,1]]))
    U=U+np.repeat(lab%2,3)[:,None]*8. # Ober- und Unterseite nie zu einem Stück verschweißen, sonst liegen sie im Lichtbild übereinander
    n=raeume.verschweisst(PP,NN,U,'naturstein',1.);n['uv1']=n['U'].copy();return n
def haupt(P,F):
    "nur die großen zusammenhängenden Teile behalten"
    l=np.arange(len(P))
    while True:
        m=l[F].min(1);n=l.copy();[np.minimum.at(n,F[:,c],m) for c in range(3)];n=n[n]
        if (n==l).all():break
        l=n
    k,z=np.unique(l[F[:,0]],return_counts=True);return F[np.isin(l[F[:,0]],k[z>len(F)*.02])]
def liege(neig=38):
    "Liege aus Eichenholz: Kopf bei -z, Lehne aufgestellt, Polster und gefaltetes Tuch in Creme. Ursprung Mitte Boden"
    L=[];b=.36;h=.34
    for x in(-b,b):
        L.append(Q(x-.028,x+.028,h-.07,h,-1.0,1.0,'eiche',.006))
        for z in(-.84,.80):L.append(Q(x-.026,x+.026,0,h-.07,z-.03,z+.03,'eiche',.005))
    for z in(-.98,.98):L.append(Q(-b,b,h-.065,h-.008,z-.022,z+.022,'eiche',.005))
    L+=[Q(-b,b,.10,.14,-.86,-.82,'eiche',.004),Q(-b,b,.10,.14,.78,.82,'eiche',.004),Q(-.35,.35,h-.004,h+.10,-.22,1.0,'creme',.035,1.4)]
    le=[Q(-.35,.35,h-.004,h+.10,-.98,-.24,'creme',.035,1.4),Q(-b,b,h-.03,h-.006,-.98,-.24,'eiche',.005),Q(-.24,.24,h+.10,h+.17,-.95,-.68,'weiss',.03,1.2)];L+=[drehen(n,neig,um=(0,h,-.24),achse='x') for n in le]
    return L+[Q(-.25,.25,h+.10,h+.145,.42,.84,'weiss',.018,1.2),Q(-.23,.23,h+.145,h+.185,.44,.82,'weiss',.018,1.2)]
def bau():
    from raeume import setze
    L=[hoehlenfels(),Q(-11.7,-11.5,-1,6.0,-13.4,13.2,'fels',.01,.02),Q(-11.5,11.5,-1,6.0,-13.5,-13.3,'fels',.01,.02)] # zwei Platten außen halten Streulicht ab, nie sichtbar
    # Beckenrand: gebogene Kalksteine, dahinter Gang, Stufe und Podest der Liegen
    def ring(d0,d1,y0,y1,m,teile,w0=-14,w1=194,vers=0.,gew=1.):
        for i in range(teile):
            a=w0+(w1-w0)*(i+vers)/teile;e=w0+(w1-w0)*(i+1+vers)/teile;l=.003/RH*57.3;L.extend(bogenstein(math.radians(a+l),math.radians(e-l),d0,d1,y0,y1,m,gew=gew))
    ring(-.04,.40,-.7,.035,'kante',22);ring(.404,1.28,-.3,.03,'terrasse',19,vers=.5,gew=.8);ring(1.284,1.70,-.2,.30,'kante',18);ring(1.704,2.75,.0,.295,'terrasse',16,20,160,.5,.8);ring(2.754,7.2,.0,.29,'terrasse',10,20,160,0.,.8)
    # rechts: Bank mit Sitzplatte, davor zwei breite Stufen, die untere knapp unter Wasser
    z=.7
    for k in range(6):
        t=1.55;x0=3.72+.028*(k-1)**2;L+=[Q(x0,x0+3.2,-.6,.30,z+.003,z+t-.003,'kante',.014,.9,faser=2),Q(x0-.05,x0+3.2,.303,.40,z+.003,z+t-.003,'terrasse',.016,1.1,faser=2),Q(x0-.52,x0-.004,-.6,.055,z+.004,z+t-.004,'kante',.016,1.,faser=2),Q(x0-1.35,x0-.524,-.6,-.036,z+.004,z+t-.004,'nass',.02,1.,faser=2)];z+=t
    # vier Liegen, je zwei links und rechts, trocken auf dem Podest
    for x,z,w in((-5.55,-7.75,24),(-3.55,-8.35,12),(3.45,-8.2,-14),(5.35,-7.6,-26)):L+=[schieben(n,0,.29,0) for n in setze(liege(),w,x,z)]
    for x,z in((-4.6,-8.75),(4.45,-8.6)):L.append(drehteil([(0,0),(.17,0),(.20,.05),(.21,.345),(.19,.36),(0,.36)],'kante',x,.29,z,24,.8))
    lampen=[(-6.7,.62,-10.05,.1,.1,1.),(-4.55,.62,-10.6,.1,.1,1.)]
    for x,y,z,*_ in lampen:L.append(drehteil([(0,0),(.06,0),(.06,.15),(.05,.16),(0,.16)],'metall',x,.29,z,14,.3))
    c,s=math.cos(math.radians(DREH)),math.sin(math.radians(DREH))
    return dict(L=[drehen(n,DREH) for n in L],glas=[],blatt=np.zeros((0,10)),wasser=[],flaechen=[(-6.5,11.6,-6.5,6.5)],lampen=[(x*c+z*s,y,-x*s+z*c,b,t,w*1350) for x,y,z,b,t,w in lampen])

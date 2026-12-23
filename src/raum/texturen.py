"""Alle Materialtexturen des 3D-Raums, vollständig gerechnet (kein fremdes Bild), alle kachelbar.
Aufruf: python3 src/raum/texturen.py            → site/assets/raum/t1024.webp, n1024.webp, t512.webp, n512.webp, welle.webp
Lagen: 0 Travertin poliert · 1 Kalkputz/Sichtbeton · 2 Kalkfels · 3 Leinen · 4 Eiche · 5 bossierter Naturstein"""
import numpy as np, pathlib
from PIL import Image
from scipy import ndimage as nd
N=1024; ZIEL=pathlib.Path(__file__).parents[2]/'site/assets/raum'; ZIEL.mkdir(parents=True,exist_ok=True)
fy=np.fft.fftfreq(N)[:,None]*N; fx=np.fft.rfftfreq(N)[None,:]*N
def fbm(seed,beta=2.2,sx=1.,sy=1.,lo=1.,hi=N):
    "Periodisches Rauschen über das Spektrum, sx/sy strecken, lo/hi begrenzen die Frequenz; Mittel 0, Streuung 1"
    r=np.random.default_rng(seed); k=np.sqrt((fx*sx)**2+(fy*sy)**2); k[0,0]=1
    s=k**(-(beta+1.25)/2)*(k>=lo)*np.exp(-(k/hi)**2); s[0,0]=0
    f=np.fft.irfft2(np.fft.rfft2(r.standard_normal((N,N)))*s,(N,N)); return (f-f.mean())/f.std()
ruck=lambda a:np.pad(a,24,mode='wrap')
def weich(a,s): return nd.gaussian_filter(a,s,mode='wrap')
def warp(a,dx,dy):
    y,x=np.mgrid[0:N,0:N].astype(float); return nd.map_coordinates(a,[(y+dy)%N,(x+dx)%N],order=1,mode='grid-wrap')
def stufe(a,b,x): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def zellen(n,seed,streck=1.):
    "Periodisches Voronoi: Abstand zur nächsten Kante und Zellnummer"
    r=np.random.default_rng(seed); p=r.random((n,2))*N; from scipy.spatial import cKDTree
    q=np.concatenate([p+[i*N,j*N] for i in(-1,0,1) for j in(-1,0,1)]); q=q*[1,streck]
    y,x=np.mgrid[0:N,0:N]; d,i=cKDTree(q).query(np.stack([x.ravel(),y.ravel()*streck],1),k=2,workers=-1)
    return (d[:,1]-d[:,0]).reshape(N,N),(i[:,0]%n).reshape(N,N)
mix=lambda a,b,t:a*(1-t[...,None])+b*t[...,None]
farbe=lambda *c:np.ones((N,N,3))*np.array(c)/255.
def normal(h,staerke): # h in Metern je Kachelmeter, staerke = Pixel je Meter
    dx=(np.roll(h,-1,1)-np.roll(h,1,1))*.5*staerke; dy=(np.roll(h,-1,0)-np.roll(h,1,0))*.5*staerke
    l=np.sqrt(dx*dx+dy*dy+1); return -dx/l,dy/l      # y nach oben (Bild steht auf dem Kopf)

def travertin():
    # Heller Kalkstein, poliert und gegen das Lager geschnitten: unregelmäßige Wolken, verheilte Risse, wenige gespachtelte Poren. Keine Streifen.
    w=fbm(3,2.5)*34; v=fbm(11,2.5)*34; wo=warp(fbm(4,2.5,1.,1.25),w,v); kl=warp(fbm(1,1.9,1.,1.2,3),w,v); korn=fbm(8,.55,1,1,90)
    c=farbe(200,191,179); c=mix(c,farbe(224,218,208),stufe(-.5,1.9,wo)*.75); c=mix(c,farbe(170,157,141),stufe(.1,2.3,-wo+.35*kl)*.70); c=mix(c,farbe(213,204,190),stufe(.4,2.2,kl)*.5)
    fleck=stufe(1.1,2.6,warp(fbm(12,1.7,1.,1.,6),w,v)); c=mix(c,farbe(158,142,122),fleck*.42)
    ader=np.zeros((N,N))
    for sd,br,st in((5,.030,.9),(13,.022,.7),(14,.016,.5)): # verheilte Risse, unterbrochen
        f=warp(fbm(sd,2.2,1.,1.,2),v,w); ader=np.maximum(ader,np.exp(-(f/br)**2)*stufe(.35,1.5,fbm(sd+20,1.8,1,1,2))*st)
    c=mix(c,farbe(146,128,106),ader*.42)
    p=fbm(7,.35,1.,1.,26,120)+stufe(.2,2.,kl)*.9; pore=stufe(3.1,3.9,p); c=mix(c,farbe(132,116,97),pore*.60); c=mix(c,farbe(182,170,154),stufe(2.3,3.2,p)*.35)
    c+=(korn*.011)[...,None]; h=-pore*.0007+fbm(9,2.4)*.00016-ader*.00005+korn*.000006; r=.20+.05*stufe(-1,1.5,-wo)+pore*.45+ader*.10+.03*fbm(10,1.6)
    return c,normal(h,N/1.6),r
def putz():
    g=fbm(21,2.7); m=fbm(22,1.8,1,1,4); f=fbm(23,.9,1,1,40); c=farbe(222,214,200); c=mix(c,farbe(236,230,219),stufe(-1.2,1.4,g)); c=mix(c,farbe(203,192,174),stufe(.5,2.6,m)*.42)
    zug=fbm(24,1.4,.35,1.,8); c+=(zug*.008+f*.007)[...,None]; lunker=stufe(3.0,3.6,fbm(25,.6,1,1,30,150)); c=mix(c,farbe(160,148,128),lunker*.5)
    h=m*.00045+f*.00010+zug*.00012-lunker*.0016; return c,normal(h,N/2.5),.78+.05*m-.05*stufe(0,2,g)
def bruch(n,seed,streck=1.,neig=1.):
    "Gebrochener Stein: jede Zelle eine eigene, schräge Fläche. Höhe (Streuung 1) und Abstand zur Bruchkante"
    r=np.random.default_rng(seed);p=r.random((n,2))*N;q=np.concatenate([p+[i*N,j*N] for i in(-1,0,1) for j in(-1,0,1)]);from scipy.spatial import cKDTree
    y,x=np.mgrid[0:N,0:N];v=np.stack([x.ravel(),y.ravel()],1)*[1,streck];d,i=cKDTree(q*[1,streck]).query(v,k=2,workers=-1);m=q[i[:,0]];k=i[:,0]%n;w=N/np.sqrt(n);g=r.normal(0,neig,(n,2));g[:,1]+=.5*neig
    h=r.normal(0,.7,n)[k]+((np.stack([x.ravel(),y.ravel()],1)-m)/w*g[k]).sum(1);h=h.reshape(N,N);return (h-h.mean())/h.std(),(d[:,1]-d[:,0]).reshape(N,N)
def schichten(seed,n,w):
    "Waagerechte Bänke mit unregelmäßiger Dicke: Vorsprung je Bank und Abstand zur Lagerfuge (0 an der Fuge)"
    r=np.random.default_rng(seed); g=np.sort((np.arange(n)+r.uniform(-.32,.32,n))/n%1); y=((np.mgrid[0:N,0:N][0]+w)/N)%1; i=np.searchsorted(g,y.ravel()).reshape(N,N); u=g[(i-1)%n]; o=g[i%n]; h=(o-u)%1; t=((y-u)%1)/np.maximum(h,1e-6)
    return r.normal(0,1,n)[(i-1)%n]+(t-.5)*r.normal(-.7,.6,n)[(i-1)%n],np.minimum(t,1-t)*h*N
def fels():
    # Kalkfels der Küste: gebankt, in Blöcke zerfallen, mit tiefen Klüften, Auswaschungen und senkrechten Wasserspuren
    d=fbm(35,2.2)*40;e=fbm(43,2.2)*40;fe=fbm(44,1.9,1,1,5)*6;zone=stufe(-.9,.9,fbm(42,2.4));b1,f1=schichten(45,7,d+fe);b2,f2=schichten(46,23,d+fe*.8)
    h1,k1=bruch(46,31,1.5);h2,k2=bruch(300,32,1.7);h1,k1=warp(h1,e+fe,d+fe),warp(k1,e+fe,d+fe);h2,k2=warp(h2,e*.7+fe,d*.7),warp(k2,e*.7+fe,d*.7);gr=np.abs(fbm(36,1.9,1.,1.4,2));loch=stufe(1.5,2.8,fbm(47,1.1,1,1.2,9,90))
    h=weich(h1,1.5)*.070+b1*.040+b2*.012*(.3+zone)+weich(h2,1.)*.024*zone-gr*.030+fbm(31,2.4)*.030+fbm(37,1.5,1,1,20)*.0042-np.exp(-(k1/3.6)**2)*.05-np.exp(-(f1/2.6)**2)*.045-np.exp(-(f2/1.5)**2)*.010*zone-np.exp(-(k2/1.5)**2)*.009*zone-loch*.022
    hohl=h-weich(h,12);offen=h-weich(h,60);c=farbe(188,183,174);c=mix(c,farbe(212,208,200),stufe(-.10,.16,weich(offen,5)));ri=np.maximum(np.exp(-(k1/3.2)**2)*.8,np.exp(-(f1/2.6)**2)*.75)*stufe(-1.4,.6,fbm(48,1.8,1,1,3));c=mix(c,farbe(182,154,116),stufe(.5,2.1,fbm(38,2.2,1.2,.8))*.48);c=mix(c,farbe(120,118,113),stufe(.2,1.9,fbm(39,2.,.35,2.6,2))*.5)
    c*=(1+.04*h2*zone)[...,None];c*=(np.clip(1+weich(hohl,1.2)*3.0,.55,1.08)*(1-.62*ri)*(1-.35*stufe(.9,2.4,-fbm(49,1.5,1,1,4))))[...,None];c+=(fbm(40,.7,1,1,50)*.014)[...,None];return c,normal(weich(h,.6),N/4.),.9+0*h
def leinen():
    # Grobes Leinen: Leinwandbindung mit ungleich dicken Fäden, dazu weiche Knautschfalten in der Normale
    y,x=np.mgrid[0:N,0:N]/N; n=96; sx=fbm(51,1.4,1,.12)*.22; sy=fbm(52,1.4,.12,1)*.22; dx=fbm(53,1.1,1,.05,5); dy=fbm(54,1.1,.05,1,5)
    a=np.sin(np.pi*(x*n*2+sx)); b=np.sin(np.pi*(y*n*2+sy)); schach=np.sign(np.sin(np.pi*x*n)*np.sin(np.pi*y*n)); kette=(np.abs(a)**.6)*(1+.18*dx)*(schach>0)+(np.abs(b)**.6)*(1+.18*dy)*(schach<=0)
    faden=weich(kette,.8); c=farbe(240,236,228)*(.80+.20*faden)[...,None]; c*=(1+.035*dx+.035*dy+.02*fbm(56,1.,1,1,30))[...,None]
    h=faden*.00030+fbm(55,2.4)*.0003; return c,normal(h,N/.32),.92+0*h
def eiche():
    w=fbm(61,2.6,2.4,.9)*20; j=warp(fbm(62,1.4,.055,1.,3),np.zeros((N,N)),w); f=warp(fbm(63,.7,.035,1.,40),np.zeros((N,N)),w); c=farbe(150,112,74); c=mix(c,farbe(182,144,102),stufe(-1.3,1.2,j)); c=mix(c,farbe(112,78,47),stufe(.9,2.6,f)*.55); c*=(1+.03*fbm(64,2.2,.3,1))[...,None]
    h=-stufe(.9,2.6,f)*.00022+j*.00005; return c,normal(h,N/1.),.50+.08*stufe(.6,2,f)
def naturstein():
    # Mauer aus gebrochenem Kalk: große, unregelmäßige Blöcke in Lagen, Bruchkanten, tiefe Fugen, Rost- und Flechtenflecken
    d=fbm(73,2.3)*30;e=fbm(78,2.3)*30;fe=fbm(79,1.9,1,1,5)*5;b1,f1=schichten(80,5,d+fe);h1,k1=bruch(26,72,1.6,.8);h2,k2=bruch(210,81,1.5);h1,k1=warp(h1,e+fe,d+fe),warp(k1,e+fe,d+fe);h2,k2=warp(h2,e*.8+fe,d*.8),warp(k2,e*.8+fe,d*.8);zone=stufe(-.7,1.,fbm(82,2.2));loch=stufe(1.4,2.8,fbm(83,1.2,1,1,8,80))
    h=weich(h1,1.6)*.030+b1*.014+weich(h2,1.1)*.013*zone-np.abs(fbm(74,2.0,1,1.3,2))*.013+fbm(71,2.3)*.010+fbm(75,1.45,1,1,24)*.0019-np.exp(-(k1/3.4)**2)*.028-np.exp(-(f1/2.8)**2)*.024-np.exp(-(k2/1.5)**2)*.005*zone-loch*.013
    hohl=h-weich(h,12); c=farbe(210,204,194); c=mix(c,farbe(226,221,213),stufe(-.03,.045,weich(h-weich(h,50),5))); ri=np.maximum(np.exp(-(k1/3.0)**2)*.8,np.exp(-(f1/2.6)**2)*.7)*stufe(-1.4,.6,fbm(85,1.8,1,1,3)); c=mix(c,farbe(178,146,104),stufe(.55,2.0,fbm(76,2.1,1.,.8))*.52); c=mix(c,farbe(138,134,126),stufe(.5,2.1,fbm(84,1.8,.7,1.5,2))*.45); c*=(np.clip(1+weich(hohl,1.2)*7,.55,1.07)*(1-.60*ri)*(1-.30*stufe(.9,2.4,-fbm(86,1.5,1,1,4))))[...,None]; c+=(fbm(77,.6,1,1,60)*.016)[...,None]; return c,normal(weich(h,.7),N/2.),.88+0*h
def welle():
    # Gerichtetes Wellenspektrum, Fließrichtung +v
    r=np.random.default_rng(81); n=512; ky=np.fft.fftfreq(n)[:,None]*n; kx=np.fft.rfftfreq(n)[None,:]*n; k=np.hypot(kx,ky); k[0,0]=1; th=np.arctan2(ky,kx)
    s=k**-1.55*np.exp(-(3.2/k)**2)*np.exp(-(k/95)**2)*(.35+np.abs(np.sin(th))**2); h=np.fft.irfft2(np.fft.rfft2(r.standard_normal((n,n)))*s,(n,n)); h/=h.std()
    h=h-.18*(h*h-1) # flache Täler, spitzere Kämme
    dx=(np.roll(h,-1,1)-np.roll(h,1,1))*.5; dy=(np.roll(h,-1,0)-np.roll(h,1,0))*.5; q=np.percentile(np.abs(dx),99.7); print('Welle Steigung',q)
    b=np.stack([.5+dx/q*.5,.5-dy/q*.5,.5+h/8],-1); Image.fromarray((np.clip(b,0,1)*255).astype('uint8')).save(ZIEL/'welle.webp',quality=88,method=6)
if __name__=='__main__':
    T,Q=[],[]
    for f in(travertin,putz,fels,leinen,eiche,naturstein):
        c,(nx,ny),r=f(); T.append(np.clip(c,0,1)); Q.append(np.clip(np.stack([nx*.5+.5,ny*.5+.5,r],-1),0,1)); print(f.__name__,'Mittel',(T[-1].mean((0,1))*255).round(),'Normale',np.abs(nx).mean().round(3))
    for art,L,q in(('t',T,82),('n',Q,86)):
        a=Image.fromarray((np.concatenate(L,0)*255).astype('uint8')); a.save(ZIEL/f'{art}1024.webp',quality=q,method=6); a.resize((512,512*len(L)),Image.LANCZOS).save(ZIEL/f'{art}512.webp',quality=q,method=6)
    welle()
    for p in sorted(ZIEL.glob('*.webp')): print(p.name,p.stat().st_size//1024,'KB')

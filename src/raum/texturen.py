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
    # Lagerfugen des Steins laufen waagerecht, leicht wellig; Poren in Reihen, gespachtelt
    w=fbm(3,2.6,.5,1.6)*26; band=warp(fbm(1,1.5,.12,1.,2),np.zeros((N,N)),w); fein=warp(fbm(2,1.2,.10,1.,14),np.zeros((N,N)),w*.8)
    wolke=fbm(4,2.6,.45,1.); c=farbe(214,201,178); c=mix(c,farbe(232,223,205),stufe(-1.6,1.8,band)*.62); c=mix(c,farbe(188,169,140),stufe(.7,2.8,fein)*.30); c=mix(c,farbe(225,214,194),stufe(-1.,1.6,wolke)*.55)
    ader=np.exp(-(warp(fbm(5,2.7,.45,1.2),np.zeros((N,N)),w)/.035)**2)*stufe(.1,1.3,fbm(6)); c=mix(c,farbe(171,146,112),ader*.38)
    p=warp(fbm(7,.5,.30,1.,30,190),np.zeros((N,N)),w*.8)+stufe(.2,1.4,band)*.8; pore=stufe(2.5,3.3,p); c=mix(c,farbe(150,130,102),pore*.55)
    c+=(fbm(8,.4,1,1,60)*.010)[...,None]; h=-pore*.0007+fbm(9,2.4)*.00016+fein*.00002; r=.20+.05*stufe(-1,1.5,wolke)+pore*.45+.03*fbm(10,1.6)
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
def fels():
    # Kalkfels: große Bruchflächen, darin kleinere, Risse, senkrechte Wasserspuren
    d=fbm(35,2.4)*16;e=np.roll(d,300,0);wa=lambda x,f:warp(x,d*f,e*f);h1,k1=bruch(34,31,.62);h2,k2=bruch(230,32,.8);h3,k3=bruch(1700,33,.9)
    h1,k1=wa(h1,1),wa(k1,1);h2,k2=wa(h2,.8),wa(k2,.8);h3,k3=wa(h3,.4),wa(k3,.4);zone=stufe(-.8,.9,fbm(42,2.4))
    h=weich(h1,1.2)*.085+weich(h2,.8)*.040*(.45+.8*zone)+h3*.0115*(.4+zone)+fbm(31,2.5)*.03+fbm(37,1.5,1,1,24)*.0045-np.exp(-(k1/2.2)**2)*.03-np.exp(-(k2/1.4)**2)*.010*zone
    hohl=h-weich(h,14);offen=h-weich(h,70);c=farbe(186,179,166);c=mix(c,farbe(216,210,198),stufe(-.08,.12,offen));c=mix(c,farbe(176,150,116),stufe(.7,2.2,fbm(38,2.4,1.4,.7))*.35);c=mix(c,farbe(128,123,114),stufe(.3,1.9,fbm(39,2.,.35,2.6,2))*.45)
    c*=(1+.05*h2*zone+.02*h3)[...,None];c*=(np.clip(1+hohl*4.2,.50,1.08))[...,None];c+=(fbm(40,.7,1,1,50)*.012)[...,None];return c,normal(weich(h,.6),N/4.),.9+0*h
def leinen():
    y,x=np.mgrid[0:N,0:N]/N; n=128; sx=fbm(51,1.4,1,.12)*.18; sy=fbm(52,1.4,.12,1)*.18
    a=np.sin(np.pi*(x*n*2+sx)); b=np.sin(np.pi*(y*n*2+sy)); schach=np.sign(np.sin(np.pi*x*n)*np.sin(np.pi*y*n)); kette=(np.abs(a)**.6)*(schach>0)+(np.abs(b)**.6)*(schach<=0)
    faden=weich(kette,.7); c=farbe(240,236,227)*(.90+.10*faden)[...,None]; c*=(1+.018*fbm(53,1.2,1,.10,6)+.018*fbm(54,1.2,.10,1,6))[...,None]
    h=faden*.00020+fbm(55,2.4)*.0004; return c,normal(h,N/.32),.92+0*h
def eiche():
    w=fbm(61,2.6,2.4,.9)*20; j=warp(fbm(62,1.4,.055,1.,3),np.zeros((N,N)),w); f=warp(fbm(63,.7,.035,1.,40),np.zeros((N,N)),w); c=farbe(150,112,74); c=mix(c,farbe(182,144,102),stufe(-1.3,1.2,j)); c=mix(c,farbe(112,78,47),stufe(.9,2.6,f)*.55); c*=(1+.03*fbm(64,2.2,.3,1))[...,None]
    h=-stufe(.9,2.6,f)*.00022+j*.00005; return c,normal(h,N/1.),.50+.08*stufe(.6,2,f)
def naturstein():
    # gespaltener heller Kalkstein, grob abgeschlagen, für Außenmauern
    a=fbm(71,2.2); k,i=zellen(60,72); d=fbm(73,2.4)*22; k=warp(k,d,np.roll(d,200,1)); h=a*.011-np.abs(fbm(74,2.1,1,1,2))*.018+stufe(0,40,k)*.006+fbm(75,1.3,1,1,30)*.0026
    hohl=h-weich(h,12); c=farbe(214,206,192); c=mix(c,farbe(236,231,221),stufe(-.02,.02,h-weich(h,50))); c=mix(c,farbe(184,162,128),stufe(.5,2.1,fbm(76,2.3))*.38); c*=np.clip(1+hohl*11,.68,1.06)[...,None]; c+=(fbm(77,.6,1,1,60)*.014)[...,None]; return c,normal(weich(h,.7),N/2.),.88+0*h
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

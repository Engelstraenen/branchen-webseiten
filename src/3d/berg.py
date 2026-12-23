"""Bewaldeter Berg hinter dem Haus, rein rechnerisch (Höhenfeld mit Baumkronen, von vorn abgetastet).
R = Sonne, G = Himmelslicht, B = Dunst nach Entfernung, A = Umriss -> site/assets/img/3d-berg.webp
Bildebene: Breite 520 m auf Entfernung 260 m hinter dem Haus, siehe BERG in haus3d.js"""
import numpy as np,os,sys
from PIL import Image
from scipy.ndimage import gaussian_filter,map_coordinates
B,H=2800,860                       # Bild
XW,Y0,Y1=340.,16.,184.            # Ausschnitt in Metern auf der Ebene z=-Z0
Z0,EYE,AY=260.,120.,8.             # Ebene, Augenabstand, Augenhöhe
r=np.random.default_rng(7)
def feld(p,n=1024,sx=1,sy=1,lo=0,hi=1e9,s=1):
    q=np.random.default_rng(s);f=np.fft.fftfreq(n)*n;kx,ky=np.meshgrid(f,f);k=np.hypot(kx*sx,ky*sy);k[0,0]=1;a=k**-p;a[(k<lo)|(k>hi)]=0;a[0,0]=0
    z=np.real(np.fft.ifft2(np.fft.fft2(q.standard_normal((n,n)))*a));return z/z.std()
g1=feld(2.3,s=3,hi=26);g2=feld(2.0,s=5,lo=5,hi=22);g3=feld(1.6,s=9,lo=8,hi=160)
def ab(f,x,z,m):n=f.shape[0];return map_coordinates(f,[(z/m*n)%n,(x/m*n)%n],order=1,mode='grid-wrap').astype('float32')
def wucht(x,z):
    """Grundform: Rücken rechts der Mitte am höchsten, links ein tieferer Sattel, dahinter blassere Kette"""
    q=lambda m,b:np.exp(-((x-m)/b)**2)
    kamm=78+92*q(120,175)+46*q(-60,90)+38*q(-420,190)+52*q(520,190)-14*q(-215,75)
    t=np.clip((z-60)/520,0,1);form=t**.82
    h=kamm*form*1.62
    rippe=ab(g1,x+.35*z,z*.42,900)*22*form+ab(g2,x+.2*z,z*.6,520)*7*np.sqrt(form)
    fern=np.clip((z-900)/900,0,1);kette=(210+170*q(-900,520)+120*q(900,460)+60*q(150,300))*fern**.7*1.9+ab(g1,x*.5,z*.3,1500)*40*fern
    ab_=np.where(z>620,np.exp(-(z-620)/210),1)
    return (h+rippe)*ab_+kette
hs=lambda a,b,k:np.modf(np.abs(np.sin(a*127.1+b*311.7+k*74.7)*43758.5453))[0].astype('float32')
def kronen(x,z,m):
    """Baumkronen als Kuppeln auf verwackeltem Raster: Höhe, Zufallswert"""
    gx,gz=np.floor(x/m),np.floor(z/m);h=np.zeros_like(x);c=np.zeros_like(x)
    for i in(-1,0,1):
        for j in(-1,0,1):
            a,b=gx+i,gz+j;px,pz=(a+.15+.7*hs(a,b,1))*m,(b+.15+.7*hs(a,b,2))*m;ra=m*(.55+.4*hs(a,b,3));d2=((x-px)**2+(z-pz)**2)/ra**2
            k=np.where(d2<1,np.sqrt(np.clip(1-d2,0,1))*ra*(.85+.6*hs(a,b,4))+.9*hs(a,b,5),0);w=k>h;h=np.where(w,k,h);c=np.where(w,hs(a,b,6),c)
    return h,c
S=5200;z=np.concatenate([np.linspace(62,640,4300),np.geomspace(640.2,2400,S-4300)]).astype('float32')
rows=np.linspace(Y1,Y0,H,dtype='float32');aus=np.zeros((H,B,4),'float32')
SO=np.array([-.66,.50,.56]);SO/=np.linalg.norm(SO)
for c0 in range(0,B,400):
    cs=(np.arange(c0,min(B,c0+400))+.5)/B*XW-XW/2;X=cs[None,:]*(z[:,None]+EYE)/(Z0+EYE);Z=np.repeat(z[:,None],len(cs),1);X=X.astype('float32')
    wald=np.clip(ab(g3,X,Z,300)*.5+.62,.12,1.15);kr,Kc=kronen(X,Z,2.3);kr*=.55+.6*wald;Kr=kr;gr=wucht(X,Z);far=np.clip((Z-560)/900,0,1);Hh=gr+kr*(1-far*.3)
    sx=(XW/B)*(z[:,None]+EYE)/(Z0+EYE);dx=np.gradient(Hh,axis=1)/sx;dz=np.gradient(Hh,z,axis=0);dx=np.clip(dx,-2.2,2.2);dz=np.clip(dz,-2.2,2.2)
    n=1/np.sqrt(dx*dx+dz*dz+1);nl=np.clip((-dx*SO[0]+SO[1]+dz*SO[2])*n,0,1)
    ddx=(wucht(X+14,Z)-wucht(X-14,Z))/28;gl=np.clip(.62-ddx*.62,0.12,1.15)
    ao=np.clip(Kr/3.1,0,1)**.75;nah=.55+.45*n
    sonne=nl*gl*(.35+.65*ao)*(.62+.6*Kc)*(.62+.5*wald);him=(.25+.75*ao)*nah*(.66+.5*Kc)*(.6+.5*wald)
    ys=AY+(Hh-AY)*(Z0+EYE)/(Z+EYE);cm=np.maximum.accumulate(ys,0)
    for i in range(len(cs)):
        s=np.searchsorted(cm[:,i],rows);da=s<S;s=np.minimum(s,S-1)
        aus[:,c0+i,0]=sonne[s,i];aus[:,c0+i,1]=him[s,i];aus[:,c0+i,2]=np.clip(1-np.exp(-(z[s]-40)/1050),0,1);aus[:,c0+i,3]=da
    print(c0,flush=True)
a=aus[...,3:4];m=aus[...,:3]*a
klein=lambda q:q.reshape(H//2,2,B//2,2,-1).mean((1,3))
A=klein(a);M=klein(m)/np.maximum(A,1e-3)
print('Umriss oben',[round(float(Y1-(np.argmax(A[:,int(k*(B//2-1)),0]>.5)/(H//2))*(Y1-Y0)),1) for k in np.linspace(0,1,9)],M[...,0].mean(),M[...,1].mean())
rgb=np.clip(np.dstack([np.sqrt(M[...,0]/1.25),np.sqrt(M[...,1]/1.25),M[...,2]]),0,1)
# unter dem Umriss weiterführen, damit am Rand nichts Schwarzes einläuft
for x in range(B//2):
    t=np.argmax(A[:,x,0]>.5);rgb[:t,x]=rgb[min(t+1,H//2-1),x]
im=Image.fromarray((np.dstack([rgb,A])*255).astype('uint8'),'RGBA');zf='../../site/assets/img/3d-berg.webp';im.save(zf,quality=60,method=6,alpha_quality=80);print(os.path.getsize(zf),im.size)
v=np.clip((M[...,:1]*np.array([1.5,1.35,.75])*.5+M[...,1:2]*np.array([.18,.30,.22])),0,1);v=v*(1-M[...,2:3]*.8)+np.array([.62,.70,.80])*M[...,2:3]*.8;v=v*A+np.array([.6,.72,.85])*(1-A)
Image.fromarray((v**(1/2.2)*255).astype('uint8')).save('/private/tmp/claude-501/s/443735418413/scratchpad/berg.png')

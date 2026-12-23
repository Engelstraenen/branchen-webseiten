# Rechnet Nussbaum, Samt und Kontaktschatten der liegenden Ringe als Texturen (alles selbst erzeugt, keine fremden Quellen).
import json,os,numpy as np
from PIL import Image
O=os.path.dirname(os.path.abspath(__file__));Z=O+'/../../assets/img/';L=json.load(open(O+'/lage.json'));rng=np.random.default_rng(11)
def rauschen(h,w,sy,sx,exp=0):       # kachelbar: Rauschen im Frequenzraum gefiltert; sy/sx = Strukturgroesse in Pixeln
    f=np.fft.fft2(rng.normal(size=(h,w)));ky=np.fft.fftfreq(h)[:,None]*sy;kx=np.fft.fftfreq(w)[None]*sx
    n=np.fft.ifft2(f*np.exp(-(ky**2+kx**2)*9)).real;return (n-n.mean())/n.std()
norm=lambda x:(x-x.min())/(x.max()-x.min())
# ---- Nussbaum 1024x512, Faser laeuft waagerecht
H,B=512,1024;y=np.arange(H)[:,None]/H
warp=rauschen(H,B,150,700)*.55+rauschen(H,B,46,420)*.13
jahr=.5+.5*np.sin(2*np.pi*(5*y+warp*1.5));jahr=jahr**1.7
faser=rauschen(H,B,2.2,90)*.6+rauschen(H,B,1.1,34)*.4
poren=np.clip(rauschen(H,B,1.5,26)-1.25,0,2)
t=np.clip(.44+.30*(jahr-.4)+.085*faser+.10*rauschen(H,B,60,300),0,1)-.24*poren
t=np.clip(t,0,1)[...,None]
a,b,c=np.array([34,19,12.]),np.array([92,56,34.]),np.array([140,92,58.])
rgb=np.where(t<.5,a+(b-a)*t*2,b+(c-b)*(t-.5)*2)
Image.fromarray(np.clip(rgb,0,255).astype(np.uint8)).save(Z+'schmuck3d-holz.webp',quality=82,method=6)
# ---- Samt 512, grau: feine Faserbueschel plus weiche Streichspuren
s=rauschen(512,512,2.0,3.6)*.5+rauschen(512,512,4.2,2.2)*.35+rauschen(512,512,1,1)*.25+rauschen(512,512,34,60)*.42
s=np.clip(.5+s*.17,0,1);Image.fromarray((s*255).astype(np.uint8)).save(Z+'schmuck3d-samt.webp',quality=80,method=6)
# ---- Kontaktschatten: 10 px je mm, Boden der Lade
k=10;W,D=L['W'],L['D'];w,h=round(W*k),round(D*k);X,Y=np.meshgrid((np.arange(w)+.5)/k,(np.arange(h)+.5)/k)
ao=np.ones((h,w));r=.6
def druck(d,rad):return 1-.80*np.exp(-(np.clip(d,0,None)/(rad*.95))**1.6)-.17*np.exp(-np.clip(d,0,None)/(rad*4.5))
def bogen(c,R,a0,a1):
    d=np.full((h,w),99.)
    for g in np.linspace(a0,a1,220):d=np.minimum(d,np.hypot(X-c[0]-R*np.cos(g),Y-c[1]-R*np.sin(g)))
    return d
for q in L['ringe']:
    art,_,cx,cy,dm=q[:5]
    if art=='held':continue
    R=dm/2-r;a0,a1=0,2*np.pi;kug=[]
    if art=='huf':
        u,v=np.radians(q[5]),np.radians(q[6]);sp=(v-u)%(2*np.pi)
        if sp>np.pi:u,v=v,u
        a0,a1=v,v+(2*np.pi-(v-u)%(2*np.pi));kug=[u,v]
    if art in('kkr','perl'):kug=[np.radians(q[5])]
    ao*=druck(bogen((cx,cy),R,a0,a1),r)
    for g in kug:ao*=druck(np.hypot(X-cx-R*np.cos(g),Y-cy-R*np.sin(g)),1.0)
for d in(X,W-X,Y,D-1.8-Y,np.abs(X-L['xd'])-.9):ao*=1-.62*np.exp(-np.clip(d,0,None)/3.2)
Image.fromarray((np.clip(ao,0,1)[::-1]*255).astype(np.uint8)).save(Z+'schmuck3d-kontakt.webp',quality=82,method=6)
for n in('holz','samt','kontakt'):print(n,os.path.getsize(Z+f'schmuck3d-{n}.webp')//1024,'KB',(w,h))

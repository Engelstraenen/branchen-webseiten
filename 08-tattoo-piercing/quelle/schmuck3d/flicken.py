# Drei kleine Flicken auf das Ohrfoto (TC6b): Helix ohne oberen Ring, oberer Ring in Gold, leerer Platz im Samt.
# Aufruf im Projektordner 08-TATTOO-PIERCING: python3 <hier>/flicken.py  ->  assets/img/schmuck3d-flicken.webp
import os,sys,cv2,numpy as np
Z=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../assets/img/')
Q=sys.argv[1] if len(sys.argv)>1 else 'startbilder/TC6b.png'
im=cv2.imread(Q);k=im.shape[1]/2000
A=(1465,195,1595,293);B=(536,305,666,415)     # Rechtecke in Fotokoordinaten (2000 breit)
aus=lambda r:im[int(r[1]*k):int(r[3]*k),int(r[0]*k):int(r[2]*k)].copy()
a=aus(A);H,Wd=a.shape[:2];P=lambda l:(np.array(l,float)*k).astype(np.int32)
# Ringmaske: Mittellinie aus lage.json, etwas breiter als der Draht
voll=np.array([[1504,227.2],[1498.5,229],[1494.5,233.5],[1495.5,239],[1500,244.5],[1507,249],[1517,252.6],[1530,255],[1541,255.4],[1550,253.5],[1555.5,249.5],[1556.5,245],[1554.5,241.5],[1552.6,239.6]])-[A[0],A[1]]
m=np.zeros((H,Wd),np.uint8);cv2.polylines(m,[P(voll)],False,255,int(10.6*k),cv2.LINE_AA)
# Haut: freie Randstelle unter dem Goldring so verzerren, dass beide Kanten der Helix weiterlaufen, dann weich einsetzen
ziel=np.float32([(1505,222),(1493,262),(1557,232)]);her=np.float32([(1491.5,343),(1497.5,383),(1531.5,350)])
M=cv2.getAffineTransform((ziel-np.float32(A[:2]))*np.float32(k),her*np.float32(k))
quell=cv2.warpAffine(im,M,(Wd,H),flags=cv2.INTER_CUBIC|cv2.WARP_INVERSE_MAP)
g0=np.array([[1512,222],[1500,225],[1494,231],[1493,240],[1500,247],[1512,253],[1530,257],[1545,257.5],[1556,253],[1560,245],[1558,237],[1551,231]])-[A[0],A[1]]
gm=np.zeros((H,Wd),np.uint8);cv2.polylines(gm,[P(g0)],False,255,int(12*k),cv2.LINE_AA);gm=np.maximum((gm>40).astype(np.uint8)*255,cv2.dilate(m,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(11,11))))
ys,xs=np.where(gm>0);mi=((xs.min()+xs.max()+1)//2,(ys.min()+ys.max()+1)//2)
nb=(gm==0)[...,None].astype(float);dif=a.astype(float)-cv2.GaussianBlur(quell,(0,0),1);auf=np.zeros_like(dif);rest=1-nb
for s in(5,9,16,30):       # Farbunterschied vom Rand her weich nach innen tragen
    z=cv2.GaussianBlur(dif*nb,(0,0),s);n=cv2.GaussianBlur(nb[...,0],(0,0),s)[...,None];g_=np.clip(n*4-.15,0,1)*rest;auf+=z/(n+1e-6)*g_;rest-=g_
auf=cv2.GaussianBlur(auf*(1-nb)+cv2.GaussianBlur(dif,(0,0),3)*nb,(0,0),4)
wg=cv2.GaussianBlur(gm,(0,0),2)[...,None]/255.
leer=np.clip(a*(1-wg)+(quell+auf)*wg,0,255).astype(np.uint8)
# Gold: Draht des Fotos umfaerben, Glanz bleibt
g=a.astype(float);l=g@[.114,.587,.299];s=(l/255)[...,None]
gold=np.clip(255*np.array([.27,.68,1.06])*(s**.82)*1.2+255*np.array([.6,.34,.05])*np.clip(s-.72,0,1)*1.6,0,255)
mg=cv2.GaussianBlur(cv2.erode(m,np.ones((3,3),np.uint8)),(0,0),1.1)[...,None]/255.
au=(g*(1-mg)+gold*mg).astype(np.uint8)
# Samt: leerer Platz. Grobe Helligkeit weich ueberbruecken, feine Struktur aus freiem Samt daneben
b=aus(B);h,w2=b.shape[:2];mb=np.zeros((h,w2),np.uint8);c=(int((597-B[0])*k),int((361-B[1])*k))
cv2.ellipse(mb,c,(int(55*k),int(45*k)),0,0,360,255,-1)
klein=cv2.inpaint(cv2.resize(b,None,fx=.25,fy=.25,interpolation=cv2.INTER_AREA),cv2.resize(mb,None,fx=.25,fy=.25,interpolation=cv2.INTER_NEAREST),6,cv2.INPAINT_TELEA)
grob=cv2.GaussianBlur(cv2.resize(klein,(w2,h),interpolation=cv2.INTER_CUBIC),(0,0),9*k/1.8).astype(float)
f=im[int(400*k):int(436*k),int(560*k):int(650*k)].astype(float);f-=cv2.GaussianBlur(f,(0,0),7);f*=np.hanning(f.shape[0])[:,None,None]**.5*np.hanning(f.shape[1])[None,:,None]**.5
ph=np.exp(1j*np.angle(np.fft.fft2(np.random.default_rng(8).normal(size=(h,w2)))))   # Zufallsphase: gleiche Struktur, keine Wiederholung
fein=np.dstack([np.fft.ifft2(np.abs(np.fft.fft2(f[...,i],(h,w2)))*ph).real*(h*w2/f[...,0].size)**.5*1.25 for i in range(3)])
wb=cv2.GaussianBlur(mb,(0,0),5)[...,None]/255.
samt=np.clip(b*(1-wb)+(grob+fein)*wb,0,255).astype(np.uint8)
if os.environ.get('SCHAU'):
    s=os.environ['SCHAU'];cv2.imwrite(s+'flick_a.png',np.hstack([a,leer,quell,au]));cv2.imwrite(s+'flick_b.png',np.hstack([b,samt]))

# Ablage: eine Datei, drei Felder nebeneinander (Helix ohne Ring | Helix mit Goldring | leerer Platz)
hh=max(leer.shape[0],samt.shape[0]);bb=leer.shape[1]
blatt=np.zeros((hh,bb*3,3),np.uint8)
for i,x in enumerate((leer,au,samt)):blatt[:x.shape[0],i*bb:i*bb+x.shape[1]]=x[:,:bb]
from PIL import Image
Image.fromarray(blatt[...,::-1]).save(Z+'schmuck3d-flicken.webp',quality=90,method=6)
print('Blatt',blatt.shape,'Feld',bb,'A',A,'B',B,'Hoehen',leer.shape[0],samt.shape[0],os.path.getsize(Z+'schmuck3d-flicken.webp'))

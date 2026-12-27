"""Setzt die dichten fotografierten Scan-Sträucher (blender/busch_scan.py -> aus/busch) in busch.webp ein; die zwei Kiefern unten rechts bleiben. Rot/Grün Normale, Blau Helligkeit, Alpha Umriss. Nach busch.py aufrufen."""
import numpy as np,pathlib
from PIL import Image
from scipy import ndimage as nd
H=pathlib.Path(__file__).parent;Z=H.parents[1]/'site/assets/raum/busch.webp';O=np.asarray(Image.open(Z).convert('RGBA')).copy();N=256
for i,(quelle,spiegel) in enumerate(((4,1),(3,1),(5,1),(3,0),(4,0),(5,0))): # shrub_02 ist zu licht für die Ferne, darum die drei dichten Sträucher doppelt
    a,b=(np.asarray(Image.open(H/f'aus/busch/{quelle:02d}_{k}.png').convert('RGBA'),float) for k in(0,1));al=a[...,3]/255
    y,x=np.where(al>.3);y0,y1,x0,x1=y.min(),y.max()+1,x.min(),x.max()+1;s=min(N*.96/(x1-x0),N*.94/(y1-y0));w,h=int((x1-x0)*s),int((y1-y0)*s)
    l=a[...,:3]@[.3,.6,.1];m=l[al>.5].mean();l=np.clip((l/m)**1.15*118,0,235)
    f=np.dstack([b[...,0],b[...,2],l]);n=f[...,:2]-127.5;f[...,:2]=127.5+n*.8
    # Wölbung des ganzen Strauchs dazugeben, sonst wirkt er flach
    yy,xx=np.mgrid[0:512,0:512];f[...,0]+=((xx-(x0+x1)/2)/(x1-x0))*70;f[...,1]+=((y1-yy)/(y1-y0))*55
    ix=nd.distance_transform_edt(al<.3,return_distances=False,return_indices=True);f=f[ix[0],ix[1]]
    c=np.dstack([f,np.clip(al*255*1.15,0,255)]).clip(0,255)[y0:y1,x0:x1];c=np.dstack([np.asarray(Image.fromarray(c[...,k].astype('u1')).resize((w,h),Image.LANCZOS)) for k in range(4)])
    if spiegel:c=c[:,::-1].copy();c[...,0]=255-c[...,0]
    K=np.zeros((N,N,4),'u1');K[...,:3]=(128,170,60);ox=(N-w)//2;K[N-h:,ox:ox+w]=c;O[i//4*N:(i//4+1)*N,i%4*N:(i%4+1)*N]=K
Image.fromarray(O).save(Z,quality=82,method=6,exact=True,alpha_quality=85);print(Z.stat().st_size//1024,'KB')

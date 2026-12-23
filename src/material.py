"""Eigene Oberflächen (Travertin, gebürstetes Messing) + Platzhalterbilder aus dem Storyboard (nur Entwicklung)."""
import numpy as np
from PIL import Image,ImageFilter
r=np.random.default_rng(7);o='site/assets/img/'
def rausch(w,h,fx,fy):
    k=Image.fromarray((r.random((max(2,h//fy),max(2,w//fx)))*255).astype('uint8')).resize((w,h),3);return np.asarray(k,float)/255-.5
w,h=1600,400
t=rausch(w,h,300,14)*.5+rausch(w,h,120,6)*.35+rausch(w,h,30,3)*.2
p=rausch(w,h,16,5);poren=np.clip((p-.27)*6,0,1)*np.clip(rausch(w,h,200,30)*4,0,1)
b=np.array([226,210,184])[None,None]*(1+t[...,None]*.17)-poren[...,None]*np.array([70,74,78])
Image.fromarray(np.clip(b,0,255).astype('uint8')).save(o+'travertin.webp',quality=82)
s=1400;yy,xx=np.mgrid[0:s,0:s]-s/2;rad=np.hypot(xx,yy);ringe=np.convolve(r.random(s),np.ones(2)/2,'same')
g=.86+.16*ringe[np.clip(rad.astype(int),0,s-1)]+rausch(s,s,90,90)*.10
g=g*(1+.16*np.cos(2*np.arctan2(yy,xx)+.5)+.08*np.cos(5*np.arctan2(yy,xx)))
m=np.array([184,146,84])[None,None]*g[...,None]
kante=np.clip((rad-s/2+16)/5,0,1)[...,None]*np.clip((s/2-1-rad)/3,0,1)[...,None];m=m*(1-kante*.0)+kante*52
a=(np.clip(s/2-rad,0,1)*255)[...,None]
Image.fromarray(np.concatenate([np.clip(m,0,255),a],2).astype('uint8'),'RGBA').save(o+'messing.webp',quality=80)
i=Image.open('/Users/eugenkelberer/Library/CloudStorage/Dropbox-FAVELAClothing/CLAUDE/Projekte/BRANCHEN-WEBSEITEN/23-HOTEL/storyboards/hotel-3-aufzug.png').convert('RGB');W,H=i.size
for n in range(8):
    c,z=n%3,n//3;x0,y0,x1,y1=c*W//3+4,z*H//3+5,(c+1)*W//3-6,(z+1)*H//3-8
    if n==6:y1-=78
    if 0<n<6 :y1-=26
    b=i.crop((x0,y0,x1,y1));B=round(1080*b.width/b.height);b.resize((B,1080),3).save(o+f'e{n+1}.jpg',quality=90)

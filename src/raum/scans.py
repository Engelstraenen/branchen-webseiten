"""Ersetzt Fels, Leinen und Naturstein in t/n1024 und t/n512 durch echte Scans (Poly Haven, CC0). Travertin, Putz und Eiche bleiben gerechnet (der Putz-Scan wirkte fleckig wie Schimmel).
Aufruf nach texturen.py: python3 scans.py <material-ordner>. Mittlere Farbe jeder Ebene bleibt gleich, damit das gerechnete Licht weiter passt."""
import numpy as np,sys,pathlib,subprocess
from PIL import Image
from scipy import ndimage as nd
M=pathlib.Path(sys.argv[1]);Z=pathlib.Path(__file__).parents[2]/'site/assets/raum';A=pathlib.Path(__file__).parent/'aus/scan';A.mkdir(parents=True,exist_ok=True);N=1024
def lies(p,grau=False):
    if p.suffix=='.exr':
        q=A/(p.stem+'.png')
        if not q.exists():subprocess.run(['ffmpeg','-v','error','-y','-i',p,'-pix_fmt','rgb24','-vf','scale=1024:1024:flags=area',q],check=True)
        p=q
    a=Image.open(p);a=a.convert('RGB') if a.mode not in('I;16','I') else a
    a=np.asarray(a.resize((N,N),Image.BOX if a.mode=='RGB' else Image.BILINEAR),float);a=a/(65535. if a.max()>300 else 255.);return a if not grau or a.ndim==2 else a.mean(-1)
T=np.asarray(Image.open(Z/'t1024.webp').convert('RGB'),float).reshape(6,N,N,3)/255;Q=np.asarray(Image.open(Z/'n1024.webp').convert('RGB'),float).reshape(6,N,N,3)/255;T=T.copy();Q=Q.copy()
for lage,name,satt,kontr,tief,rau in((2,'rock_face_03',1.15,1.55,1.0,.88),(3,'rough_linen',.4,1.0,1.0,.92),(5,'rock_face_03',.95,1.35,1.0,.88)):
    d=M/name/'textures';f=lambda s:next(d.glob(f'{name}_{s}_2k.*'));c=lies(f('diff'));n=lies(f('nor_gl'))
    if lage==5:c,n=c[:,::-1],n[:,::-1]*[1,1,1];n=n.copy();n[...,0]=1-n[...,0] # gespiegelt, damit Mauer und Hang nicht dasselbe Muster zeigen
    l=c.mean(-1,keepdims=True);c=l+(c-l)*satt;g=nd.gaussian_filter(c,(300,300,0),mode='wrap');c=c/np.maximum(g,.02)*g.mean((0,1)) # große Flecken raus, sonst sieht man die Kachel
    m=T[lage].mean((0,1));c=np.clip(m*(c/c.mean((0,1)))**kontr,0,1);T[lage]=np.clip(c*(m/c.mean((0,1))),0,1)
    v=n[...,:2]*2-1;v-=v.mean((0,1));Q[lage,...,0:2]=np.clip(v*tief*.5+.5,0,1);Q[lage,...,2]=np.clip(rau+(l[...,0]-l.mean())*.25,.3,1)
    print(name,'Farbe',(m*255).round(),'Normale',np.abs(v[...,0]).mean().round(3))
for art,L,q in(('t',T,80),('n',Q,82)):
    a=Image.fromarray((L.reshape(-1,N,3)*255).round().astype('u1'));a.save(Z/f'{art}1024.webp',quality=q,method=6);a.resize((512,3072),Image.LANCZOS).save(Z/f'{art}512.webp',quality=q,method=6)
    print(art,(Z/f'{art}1024.webp').stat().st_size//1024,'KB',(Z/f'{art}512.webp').stat().st_size//1024,'KB')

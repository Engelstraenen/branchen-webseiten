"""Kachelbare Stein-Textur, rein rechnerisch. R = Wolken, G = Korn/Poren, B = senkrechte Regenläufer -> site/assets/img/3d-rausch.webp"""
import numpy as np,os
from PIL import Image
n=512;r=np.random.default_rng(1908);f=np.fft.fftfreq(n)*n;kx,ky=np.meshgrid(f,f)
def rausch(p,sx=1,sy=1,lo=0,hi=1e9):
    k=np.hypot(kx*sx,ky*sy);k[0,0]=1;a=k**-p;a[(k<lo)|(k>hi)]=0;a[0,0]=0
    z=np.real(np.fft.ifft2(np.fft.fft2(r.standard_normal((n,n)))*a));return z/z.std()
def u8(v,l=.5,h=99.5):lo,hi=np.percentile(v,[l,h]);return (np.clip((v-lo)/(hi-lo),0,1)*255).astype('uint8')
poren=rausch(.7,1,1,14,120);poren=poren-1.6*np.clip(rausch(.4,1,1,30,90)-1.7,0,2)
z='../../site/assets/img/3d-rausch.webp'
Image.fromarray(np.dstack([u8(rausch(1.5)),u8(poren),u8(rausch(1.25,.35,5.5))])).save(z,quality=62,method=6);print(os.path.getsize(z))

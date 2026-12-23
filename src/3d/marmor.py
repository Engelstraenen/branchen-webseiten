"""Kachelbare Steintextur, rein rechnerisch. R = Wolken/Ton, G = Adern, B = feines Korn -> site/assets/img/3d-marmor.webp"""
import numpy as np
from PIL import Image
from scipy.ndimage import map_coordinates,gaussian_filter
n=1024;r=np.random.default_rng(23)
fx=np.fft.fftfreq(n)*n;kx,ky=np.meshgrid(fx,fx)
def rausch(p,sx=1,sy=1,lo=0,hi=1e9):
    k=np.hypot(kx*sx,ky*sy);k[0,0]=1;a=k**-p;a[(k<lo)|(k>hi)]=0;a[0,0]=0
    z=np.real(np.fft.ifft2(np.fft.fft2(r.standard_normal((n,n)))*a));return z/z.std()
y,x=np.mgrid[0:n,0:n].astype(float)
def verzerr(f,ax,ay,o=1):return map_coordinates(f,[(y+ay)%n,(x+ax)%n],order=o,mode='grid-wrap')
w1,w2=rausch(1.9)*26,rausch(1.9)*26
wolke=verzerr(rausch(1.55,.45,1.5),w1,w2)          # liegende Schwaden
fein=rausch(1.05,.5,1.6,12)
def adern(s,b,sx,sy):
    f=verzerr(rausch(1.75,sx,sy),w2*1.4,w1*1.4);g=np.hypot(*np.gradient(f))+1e-3
    return np.exp(-(np.abs(f-s)/g/b)**1.25)
maske=np.clip(rausch(1.6)*.5+.45,0,1)
a=np.clip(adern(.2,1.5,.5,1.4)*maske+.55*adern(-.7,1.0,.6,1.3)*(1-maske)+.35*adern(.95,2.8,.5,1.5)*maske,0,1);a=gaussian_filter(a,.6,mode='wrap')
def u8(v,l=1,h=99):lo,hi=np.percentile(v,[l,h]);return (np.clip((v-lo)/(hi-lo),0,1)*255).astype('uint8')
Image.fromarray(np.dstack([u8(wolke+.32*fein),(a*255).astype('uint8'),u8(rausch(.55,1,1,20)+.5*fein)])).save('../../site/assets/img/3d-marmor.webp',quality=58,method=6)
import os;print(os.path.getsize('../../site/assets/img/3d-marmor.webp'))
im=np.asarray(Image.open('../../site/assets/img/3d-marmor.webp')).astype(float)/255
c=np.array([242,236,225])*(1-.10*(im[...,:1]-.5)*2)*(1-.18*im[...,1:2]);Image.fromarray(np.clip(np.tile(c,(1,1,1)),0,255).astype('uint8')).save('/private/tmp/claude-501/s/443735418413/scratchpad/marmor.png')

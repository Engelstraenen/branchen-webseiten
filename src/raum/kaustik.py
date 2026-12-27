"""Lichtnetz am Beckenboden: nahtlose Kachel (KM Meter), nahtlose Schleife (T Sekunden), 24 Bilder übereinander -> kaustik.webp.
Strahlen werden an der Welle gebrochen und am Boden gezählt; Helligkeit 1 = 255/5"""
import numpy as np,pathlib
from PIL import Image
KM,T,B,N,SS=2.4,4.0,24,256,3;n=N*SS;r=np.random.default_rng(5);W=[]
while len(W)<34:
    u,v=(int(q) for q in r.integers(-13,14,2));k=np.hypot(u,v)
    if not 1.8<k<13:continue
    om=np.sqrt(9.81*2*np.pi*k/KM)*.62;m=max(1,round(om*T/2/np.pi));L=KM/k;W.append((u,v,2*np.pi*m/T,r.uniform(0,6.283),.00135*L**.85*r.uniform(.5,1.3)))
g=(np.arange(n)*KM/n).astype('f4');X,Z=np.meshgrid(g,g);q=2.4*1.35*(1-1/1.333);gl=np.exp(-2*(np.pi*.75)**2*(np.fft.fftfreq(N)[:,None]**2+np.fft.rfftfreq(N)[None]**2));out=[]
for i in range(B):
    # Wellen im Frequenzraum aufsummieren
    S=np.zeros((n,n),'c8');P=S.copy()
    for u,v,o,p,h in W:e=h*np.exp(1j*(p-o*i*T/B))*n*n*2*np.pi/KM;S[v,u]+=u*e;P[v,u]+=v*e
    hx=np.fft.ifft2(S).real;hz=np.fft.ifft2(P).real
    ix=np.floor((X-hx*q)/KM*N).astype(int)%N;iz=np.floor((Z-hz*q)/KM*N).astype(int)%N;H=np.bincount((iz*N+ix).ravel(),minlength=N*N).reshape(N,N)/SS**2;out.append(np.fft.irfft2(np.fft.rfft2(H)*gl,(N,N)))
A=np.concatenate(out);print('Mittel',A.mean().round(3),'1/50/99 %',np.percentile(A,[1,50,99]).round(2))
z=pathlib.Path(__file__).parents[2]/'site/assets/raum/kaustik.webp';im=Image.fromarray((np.clip(A/5,0,1)*255).astype('u1')).convert('RGB');im.save(z,quality=72,method=4);print(z.stat().st_size//1024,'KB')

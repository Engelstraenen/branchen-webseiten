"""Zeichnet acht Büsche der Macchia (Blatt für Blatt) in ein Bild: Rot/Grün Normale, Blau Helligkeit (Blattfarbe x Verdeckung), Alpha Umriss."""
import numpy as np, pathlib
from PIL import Image, ImageDraw
W=pathlib.Path(__file__).parents[2];rg=np.random.default_rng(11);Z=256;S=3;n=Z*S;O=Image.new('RGBA',(Z*4,Z*2))
for b in range(8):
    kiefer=b>=6;im=Image.new('RGBA',(n,n),(128,150,60,0));d=ImageDraw.Draw(im)
    # Ballen aus kleineren Ballen, unten breit
    k=[];ho=rg.uniform(.55,.82);wt=rg.uniform(.36,.45)
    if kiefer:
        for i in range(95):
            y=rg.uniform(0,1);a=rg.uniform(0,6.283);r=(1-y**1.6)*.38*np.sqrt(rg.uniform(.15,1))+.03;k.append((.5+r*np.cos(a),.24+y*.68+rg.normal(0,.02),r*np.sin(a),rg.uniform(.03,.062)))
    else:
        for i in range(120):
            u=rg.normal(size=3);u/=np.linalg.norm(u);u[1]=abs(u[1]);q=rg.uniform(.45,1)**.5*(1+.16*np.sin(u[0]*5+b)+.13*np.sin(u[2]*7+u[1]*6+b*2));k.append((.5+u[0]*q*wt,max(.02,u[1]*q*ho),u[2]*q*wt,rg.uniform(.035,.075)))
    if kiefer:
        x=n*.5
        for i in range(24):y0=.02+i*.027;x1=x+rg.normal(0,1.6);d.line([(x,n*(1-y0)),(x1,n*(1-y0-.03))],fill=(128,128,70,255),width=int(S*(6-i*.16)));x=x1
        for q in k[::6]:d.line([(n*.5,n*(1-q[1]+.14)),(n*q[0],n*(1-q[1]))],fill=(128,128,60,255),width=S)
    L=[]
    for x,y,z,r in k:
        c=int(16000*r*r)+25;v=rg.normal(size=(c,3));v/=np.linalg.norm(v,axis=1,keepdims=True);t=rg.uniform(.55,1.06,c);L.append(np.concatenate([np.array([[x,y,z]])+v*r*t[:,None]*[1,.86,1],v,t[:,None]],1))
    L=np.concatenate(L);L=L[np.argsort(L[:,2])];zmin,zmax=L[:,2].min(),L[:,2].max()
    for x,y,z,nx,ny,nz,t in L:
        if y<.0:continue
        a=rg.uniform(0,6.283);g=rg.uniform(.006,.0125)*n;w=g*(.34 if not kiefer else .13);c,s=np.cos(a),np.sin(a);p=[(x*n+c*g-0,(1-y)*n+s*g),(x*n-s*w,(1-y)*n+c*w),(x*n-c*g,(1-y)*n-s*g),(x*n+s*w,(1-y)*n-c*w)]
        tief=(z-zmin)/(zmax-zmin);aussen=np.clip(np.hypot((x-.5)/.4,(y-(.0 if not kiefer else .5))/(.75 if not kiefer else .5)),.35,1.05);h=(.35+.65*np.clip((t-.55)/.5,0,1))*(aussen**1.3)*1.25*(.45+.55*tief)*(.55+.45*np.clip(ny*.6+.6,0,1))*rg.uniform(.75,1.2);q=np.array([nx*.5+(x-.5)*1.7,ny*.6+y*.9,max(nz,.1)*.6+.25])+rg.normal(0,.2,3);q/=np.linalg.norm(q)
        d.polygon(p,fill=(int(128+q[0]*120),int(np.clip(128+q[1]*120,0,255)),int(np.clip(h*235,0,255)),255))
    a=np.asarray(im).astype(float);w=a[:,:,3:]/255;f=a[:,:,:3]*w;kl=lambda x:x.reshape(Z,S,Z,S,-1).mean((1,3));al=kl(w);c=kl(f)/np.maximum(al,1e-3)
    # Rand mit Nachbarfarben füllen, sonst dunkle Säume
    from scipy import ndimage as nd
    ix=nd.distance_transform_edt(al[:,:,0]<.02,return_distances=False,return_indices=True);c=c[ix[0],ix[1]];O.paste(Image.fromarray(np.concatenate([c,al*255],2).clip(0,255).astype('u1')),((b%4)*Z,(b//4)*Z))
O.save(W/'site/assets/raum/busch.webp',quality=82,method=6,exact=True,alpha_quality=85);print((W/'site/assets/raum/busch.webp').stat().st_size//1024,'KB');h=Image.new('RGB',O.size,(120,140,170));h.paste(Image.merge('RGB',[O.split()[2]]*3),mask=O.split()[3]);h.save('/private/tmp/claude-501/s/471258415476/scratchpad/busch.jpg')

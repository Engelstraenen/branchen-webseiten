// Bauhilfen: Profile, Leisten, Drehkörper, Kästen. Reine Funktionen, gleiche Punktfolge im Browser und im Backskript.
export class Bau{
  constructor(){this.p=[];this.n=[];this.i=[];this.a=[];this.art=0;this.o=[0,0,0];this.c=1;this.s=0;this.sx=1}
  // Ursprung und Drehung für alles Folgende; sx=-1 spiegelt
  wo(x=0,y=0,z=0,w=0,sx=1){this.o=[x,y,z];this.c=Math.cos(w);this.s=Math.sin(w);this.sx=sx;return this}
  pkt(x,y,z,nx,ny,nz){const c=this.c,s=this.s,o=this.o,k=this.sx
    this.p.push(o[0]+k*(c*x+s*z),o[1]+y,o[2]-s*x+c*z);this.n.push(k*(c*nx+s*nz),ny,-s*nx+c*nz);this.a.push(this.art);return this.p.length/3-1}
  tri(a,b,c){const P=this.p,N=this.n,e=(i,k)=>P[3*i+k]-P[3*a+k],ux=e(b,0),uy=e(b,1),uz=e(b,2),vx=e(c,0),vy=e(c,1),vz=e(c,2),nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx
    if(nx*nx+ny*ny+nz*nz<1e-14)return
    let f=0;for(const i of[a,b,c])f+=nx*N[3*i]+ny*N[3*i+1]+nz*N[3*i+2];if(f>=0)this.i.push(a,b,c);else this.i.push(a,c,b)}
  netz(st,reihen,spalten){for(let r=0;r<reihen-1;r++)for(let s=0;s<spalten-1;s++){const a=st+r*spalten+s;this.tri(a,a+1,a+spalten);this.tri(a+1,a+spalten+1,a+spalten)}}
  // ebenes Vieleck (Fächer), Normale n
  flaeche(pkte,n){const i=pkte.map(q=>this.pkt(...q,...n));for(let k=1;k<i.length-1;k++)this.tri(i[0],i[k],i[k+1])}
  // Rechteckfeld u x v mit Teilung (für gebackenes Licht)
  feld(o,u,v,n,tu=1,tv=1){const st=this.p.length/3;for(let r=0;r<=tv;r++)for(let s=0;s<=tu;s++){const a=s/tu,b=r/tv;this.pkt(o[0]+u[0]*a+v[0]*b,o[1]+u[1]*a+v[1]*b,o[2]+u[2]*a+v[2]*b,...n)}this.netz(st,tv+1,tu+1)}
  // Kasten mit Fase f; ohne = weggelassene Seiten ('uohvlr')
  kasten(x0,y0,z0,x1,y1,z1,f=0,ohne='',t=99){const F=(a,b)=>Math.max(1,Math.ceil(Math.abs(b-a)/t)),X=[x0,x1],Y=[y0,y1],Z=[z0,z1],k=s=>!ohne.includes(s),a=x0+f,b=x1-f,c=y0+f,d=y1-f,e=z0+f,g=z1-f,U=F(x0,x1),V=F(y0,y1),W=F(z0,z1)
    if(k('v'))this.feld([a,c,z1],[b-a,0,0],[0,d-c,0],[0,0,1],U,V);if(k('h'))this.feld([a,c,z0],[b-a,0,0],[0,d-c,0],[0,0,-1],U,V)
    if(k('r'))this.feld([x1,c,e],[0,0,g-e],[0,d-c,0],[1,0,0],W,V);if(k('l'))this.feld([x0,c,e],[0,0,g-e],[0,d-c,0],[-1,0,0],W,V)
    if(k('o'))this.feld([a,y1,e],[b-a,0,0],[0,0,g-e],[0,1,0],U,W);if(k('u'))this.feld([a,y0,e],[b-a,0,0],[0,0,g-e],[0,-1,0],U,W)
    if(!f)return;const q=Math.SQRT1_2
    for(const i of[0,1])for(const j of[0,1]){const sx=i?1:-1,sy=j?1:-1
      if(k(i?'r':'l')||k(j?'v':'h')){const z=j?1:-1;this.flaeche([[X[i],c,j?g:e],[X[i],d,j?g:e],[i?b:a,d,Z[j]],[i?b:a,c,Z[j]]],[sx*q,0,z*q])}
      if(k(i?'o':'u')||k(j?'v':'h')){const y=i?1:-1,z=j?1:-1;this.flaeche([[a,Y[i],j?g:e],[b,Y[i],j?g:e],[b,i?d:c,Z[j]],[a,i?d:c,Z[j]]],[0,y*q,z*q])}
      if(k(i?'r':'l')||k(j?'o':'u')){this.flaeche([[X[i],j?d:c,e],[X[i],j?d:c,g],[i?b:a,Y[j],g],[i?b:a,Y[j],e]],[sx*q,sy*q,0])}}
  }
}
// Profil: Ecken [a,b,radius]; Normale rechts der Laufrichtung
export function profil(ecken,{zu=false,n=2,max=9}={}){
  if(zu){let f=0;ecken.forEach(([x,y],i)=>{const h=ecken[(i+1)%ecken.length];f+=x*h[1]-h[0]*y});if(f<0)ecken=[...ecken].reverse()}
  const k=ecken.length,aus=[],pt=(a,b,na,nb)=>aus.push({a,b,na,nb})
  const strecke=(a,b,na,nb)=>{const l=aus[aus.length-1];if(l){const d=Math.hypot(a-l.a,b-l.b),t=Math.ceil(d/max);for(let i=1;i<t;i++)pt(l.a+(a-l.a)*i/t,l.b+(b-l.b)*i/t,na,nb)}pt(a,b,na,nb)}
  for(let j=0;j<(zu?k+1:k);j++){const i=j%k,[x,y,r=0]=ecken[i],v=ecken[(i+k-1)%k],h=ecken[(i+1)%k]
    let ex=x-v[0],ey=y-v[1],fx=h[0]-x,fy=h[1]-y;const el=Math.hypot(ex,ey)||1,fl=Math.hypot(fx,fy)||1;ex/=el;ey/=el;fx/=fl;fy/=fl
    if(!zu&&i==0){pt(x,y,fy,-fx);continue}if(!zu&&i==k-1){strecke(x,y,ey,-ex);continue}
    if(!r){strecke(x,y,ey,-ex);pt(x,y,fy,-fx);continue}
    const w=Math.acos(Math.max(-1,Math.min(1,ex*fx+ey*fy)));if(w<.01){strecke(x,y,ey,-ex);continue}
    const t=Math.min(r*Math.tan(w/2),el*.49,fl*.49),q=t/Math.tan(w/2),sg=Math.sign(ex*fy-ey*fx),mx=x-ex*t-ey*sg*q,my=y-ey*t+ex*sg*q
    for(let s=0;s<=n;s++){const g=w*s/n*sg,c=Math.cos(g),d=Math.sin(g),nx=ey*c+ex*d,ny=ey*d-ex*c,X=mx+nx*sg*q,Y=my+ny*sg*q;s?pt(X,Y,nx,ny):strecke(X,Y,nx,ny)}}
  return aus}
// Leiste von A nach E, Profilachsen U (a) und W (b), Gehrung m0/m1
export function leiste(B,pr,A,E,U,W,{m0=0,m1=0,teil=99,kappe=0}={}){
  const d=[E[0]-A[0],E[1]-A[1],E[2]-A[2]],L=Math.hypot(...d),e=d.map(v=>v/L),n=Math.max(1,Math.ceil(L/teil)),st=B.p.length/3
  for(let r=0;r<=n;r++)for(const q of pr){const a0=m0*q.a,l=a0+(L+m1*q.a-a0)*r/n
    B.pkt(A[0]+e[0]*l+U[0]*q.a+W[0]*q.b,A[1]+e[1]*l+U[1]*q.a+W[1]*q.b,A[2]+e[2]*l+U[2]*q.a+W[2]*q.b,U[0]*q.na+W[0]*q.nb,U[1]*q.na+W[1]*q.nb,U[2]*q.na+W[2]*q.nb)}
  B.netz(st,n+1,pr.length)
  if(kappe)for(const [P,s] of[[A,-1],[E,1]]){const alt=B.art;if(kappe>1){B.art=kappe;const m=B.pkt(P[0],P[1],P[2],e[0]*s,e[1]*s,e[2]*s),j=pr.map(q=>B.pkt(P[0]+U[0]*q.a+W[0]*q.b,P[1]+U[1]*q.a+W[1]*q.b,P[2]+U[2]*q.a+W[2]*q.b,e[0]*s,e[1]*s,e[2]*s));for(let k=0;k<j.length-1;k++)B.tri(m,j[k],j[k+1]);B.art=alt;continue}const i=pr.map(q=>B.pkt(P[0]+U[0]*q.a+W[0]*q.b,P[1]+U[1]*q.a+W[1]*q.b,P[2]+U[2]*q.a+W[2]*q.b,e[0]*s,e[1]*s,e[2]*s));for(let k=1;k<i.length-1;k++)B.tri(i[0],i[k],i[k+1])}}
// Rahmen auf Gehrung um ein Rechteck; a wächst nach außen (g=-1) oder innen (g=1), b = z
export function rahmen(B,pr,x0,y0,x1,y1,z,{g=1,seiten='urol',W=[0,0,1],teil=99}={}){const o={m0:g,m1:-g,teil},u=seiten.includes('u')
  if(u)leiste(B,pr,[x0,y0,z],[x1,y0,z],[0,g,0],W,o)
  if(seiten.includes('r'))leiste(B,pr,[x1,y0,z],[x1,y1,z],[-g,0,0],W,u?o:{...o,m0:0})
  if(seiten.includes('o'))leiste(B,pr,[x1,y1,z],[x0,y1,z],[0,-g,0],W,o)
  if(seiten.includes('l'))leiste(B,pr,[x0,y1,z],[x0,y0,z],[g,0,0],W,u?o:{...o,m1:0})}
// Drehkörper um senkrechte Achse: Profil a = Radius, b = Höhe
export function ring(B,pr,seg,cx=0,cz=0,w0=0,w1=Math.PI*2,y=0){const st=B.p.length/3
  for(let r=0;r<=seg;r++){const w=w0+(w1-w0)*r/seg,c=Math.cos(w),s=Math.sin(w);for(const q of pr)B.pkt(cx+c*q.a,y+q.b,cz+s*q.a,c*q.na,q.nb,s*q.na)}B.netz(st,seg+1,pr.length)}
// Zug: Profil (a nach außen, b hoch) entlang eines Grundrisses [x,z], Ecken auf Gehrung, vorne = +z
export function zug(B,pr,plan,y=0){const k=plan.length,nor=[];for(let i=0;i<k-1;i++){const dx=plan[i+1][0]-plan[i][0],dz=plan[i+1][1]-plan[i][1],l=Math.hypot(dx,dz);nor.push([-dz/l,dx/l])}
  for(let i=0;i<k-1;i++){const n=nor[i],st=B.p.length/3;for(const e of[0,1]){const j=i+e,a=nor[j-1]||n,b=nor[j]||n,m=1+a[0]*b[0]+a[1]*b[1],mx=(a[0]+b[0])/m,mz=(a[1]+b[1])/m
      for(const q of pr)B.pkt(plan[j][0]+mx*q.a,y+q.b,plan[j][1]+mz*q.a,n[0]*q.na,q.nb,n[1]*q.na)}B.netz(st,2,pr.length)}}
// Bogen: Profil (a radial, b nach vorn) um cx,cy
export function bogen(B,pr,cx,cy,r,w0,w1,seg,z=0,ry=1){const st=B.p.length/3;for(let k=0;k<=seg;k++){const w=w0+(w1-w0)*k/seg,c=Math.cos(w),s=Math.sin(w);for(const q of pr)B.pkt(cx+c*(r+q.a),cy+s*(r+q.a)*ry,z+q.b,c*q.na,s*q.na,q.nb)}B.netz(st,seg+1,pr.length)}
// Kugel/Ellipsoid
export function kugel(B,x,y,z,rx,ry,rz,s=12,t=8){const st=B.p.length/3;for(let j=0;j<=t;j++)for(let i=0;i<=s;i++){const u=i/s*2*Math.PI,v=j/t*Math.PI,a=Math.sin(v)*Math.cos(u),b=Math.cos(v),c=Math.sin(v)*Math.sin(u),l=Math.hypot(a/rx,b/ry,c/rz);B.pkt(x+a*rx,y+b*ry,z+c*rz,a/rx/l,b/ry/l,c/rz/l)}B.netz(st,t+1,s+1)}
export const zufall=(a,b=0,c=0)=>{const x=Math.sin(a*127.1+b*311.7+c*74.7+3.1)*43758.5453;return x-Math.floor(x)}

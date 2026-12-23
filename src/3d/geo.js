// Geometrie der Fassade und der Drehtür. Reine Funktionen, gleiche Punktfolge in Browser und Backskript (licht.mjs).
// Maße in Metern, z zeigt zur Straße, Tür-Achse = y-Achse.
export const MASS={R:1.8,RF:1.72,H:3.3,PX:3.4,PY:5.15,AUF:48*Math.PI/180}

export class Bau{
  constructor(){this.p=[];this.n=[];this.t=[];this.u=[];this.m=[];this.i=[];this.c=1;this.s=0;this.art=0}
  dreh(w){this.c=Math.cos(w);this.s=Math.sin(w);return this}
  pkt(x,y,z,nx,ny,nz,tx,ty,tz,u,v){
    const c=this.c,s=this.s
    this.p.push(c*x+s*z,y,-s*x+c*z);this.n.push(c*nx+s*nz,ny,-s*nx+c*nz);this.t.push(c*tx+s*tz,ty,-s*tx+c*tz)
    this.u.push(u,v);this.m.push(this.art);return this.p.length/3-1
  }
  // Gitter aus Reihen verbinden, Umlaufsinn aus der Normale
  netz(start,reihen,spalten){
    const P=this.p,N=this.n
    for(let r=0;r<reihen-1;r++)for(let s=0;s<spalten-1;s++){
      const a=start+r*spalten+s,b=a+1,c=a+spalten,d=c+1
      const e=(i,k)=>P[3*i+k]-P[3*a+k]
      let ux=e(b,0),uy=e(b,1),uz=e(b,2);const vx=e(c,0)||0,vy=e(c,1),vz=e(c,2)
      const f=((uy*vz-uz*vy)*(N[3*a]+N[3*d])+(uz*vx-ux*vz)*(N[3*a+1]+N[3*d+1])+(ux*vy-uy*vx)*(N[3*a+2]+N[3*d+2]))
      if(f>=0)this.i.push(a,b,c,b,d,c);else this.i.push(a,c,b,b,c,d)
    }
  }
}

// Profil: Ecken [a,b,radius]; Normale rechts der Laufrichtung. max = größte Teilstrecke (für das gebackene Licht)
export function profil(ecken,{zu=false,n=3,max=9}={}){
  if(zu){let f=0;ecken.forEach(([x,y],i)=>{const h=ecken[(i+1)%ecken.length];f+=x*h[1]-h[0]*y});if(f<0)ecken=[...ecken].reverse()}
  const k=ecken.length,aus=[],pt=(a,b,na,nb)=>{const l=aus[aus.length-1],s=l?l.s+Math.hypot(a-l.a,b-l.b):0;aus.push({a,b,na,nb,s})}
  const strecke=(a,b,na,nb)=>{const l=aus[aus.length-1];if(l){const d=Math.hypot(a-l.a,b-l.b),t=Math.ceil(d/max);for(let i=1;i<t;i++)pt(l.a+(a-l.a)*i/t,l.b+(b-l.b)*i/t,na,nb)}pt(a,b,na,nb)}
  for(let j=0;j<(zu?k+1:k);j++){
    const i=j%k,[x,y,r=.002]=ecken[i],v=ecken[(i+k-1)%k],h=ecken[(i+1)%k]
    let ex=x-v[0],ey=y-v[1],fx=h[0]-x,fy=h[1]-y;const el=Math.hypot(ex,ey)||1,fl=Math.hypot(fx,fy)||1;ex/=el;ey/=el;fx/=fl;fy/=fl
    if(!zu&&i==0){pt(x,y,fy,-fx);continue}
    if(!zu&&i==k-1){strecke(x,y,ey,-ex);continue}
    const w=Math.acos(Math.max(-1,Math.min(1,ex*fx+ey*fy)));
    if(w<.01){strecke(x,y,ey,-ex);continue}
    const t=Math.min(r*Math.tan(w/2),el*.49,fl*.49),q=t/Math.tan(w/2),sg=Math.sign(ex*fy-ey*fx)
    const mx=x-ex*t-ey*sg*q,my=y-ey*t+ex*sg*q
    for(let s=0;s<=n;s++){const g=w*s/n*sg,c=Math.cos(g),d=Math.sin(g),nx=ey*c+ex*d,ny=ey*d-ex*c
      const X=mx+nx*sg*q,Y=my+ny*sg*q;s?pt(X,Y,nx,ny):strecke(X,Y,nx,ny)}
  }
  return aus
}

// Leiste von A nach B, Profilachsen U (a) und W (b), Gehrung m0/m1
export function leiste(B,pr,A,E,U,W,{m0=0,m1=0,teil=9,u0=0}={}){
  const d=[E[0]-A[0],E[1]-A[1],E[2]-A[2]],L=Math.hypot(...d),e=d.map(v=>v/L),n=Math.max(1,Math.ceil(L/teil)),st=B.p.length/3
  for(let r=0;r<=n;r++)for(const q of pr){
    const a0=m0*q.a,l=a0+(L+m1*q.a-a0)*r/n
    B.pkt(A[0]+e[0]*l+U[0]*q.a+W[0]*q.b,A[1]+e[1]*l+U[1]*q.a+W[1]*q.b,A[2]+e[2]*l+U[2]*q.a+W[2]*q.b,
      U[0]*q.na+W[0]*q.nb,U[1]*q.na+W[1]*q.nb,U[2]*q.na+W[2]*q.nb,...e,l+u0,q.s)
  }
  B.netz(st,n+1,pr.length)
}
// Rahmen auf Gehrung: Rechteck x0..x1,y0..y1, a zeigt nach innen (innen=1) oder außen (-1); b = z
export function rahmen(B,pr,x0,y0,x1,y1,z,{innen=1,seiten='uroL',teil=9}={}){
  const g=innen,W=[0,0,1],o={m0:g,m1:-g,teil},ab=(p)=>g>0?p:p
  if(seiten.includes('u'))leiste(B,ab(pr),[x0,y0,z],[x1,y0,z],[0,g,0],W,o)
  if(seiten.includes('r'))leiste(B,ab(pr),[x1,y0,z],[x1,y1,z],[-g,0,0],W,seiten.includes('u')?o:{...o,m0:0})
  if(seiten.includes('o'))leiste(B,ab(pr),[x1,y1,z],[x0,y1,z],[0,-g,0],W,o)
  if(seiten.includes('L'))leiste(B,ab(pr),[x0,y1,z],[x0,y0,z],[g,0,0],W,seiten.includes('u')?o:{...o,m1:0})
}
// Ring um die y-Achse (oder um cx,cz): Profil a = Radius, b = Höhe
export function ring(B,pr,w0,w1,seg,cx=0,cz=0){
  const st=B.p.length/3
  for(let r=0;r<=seg;r++){const w=w0+(w1-w0)*r/seg,c=Math.cos(w),s=Math.sin(w)
    for(const q of pr)B.pkt(cx+c*q.a,q.b,cz+s*q.a,c*q.na,q.nb,s*q.na,-s,0,c,w*(q.a||.01),q.s)}
  B.netz(st,seg+1,pr.length)
}
// Wandzug: Grundriss (x,z) mal Aufriss (Versatz, Höhe)
export function wandzug(B,plan,auf,spiegel=1){
  const st=B.p.length/3
  for(const e of auf)for(const q of plan)
    B.pkt(spiegel*(q.a+q.na*e.a),e.b,q.b+q.nb*e.a,spiegel*q.na*e.na,e.nb,q.nb*e.na,0,1,0,q.s,e.b)
  B.netz(st,auf.length,plan.length)
}
// runder Stab, senkrecht, mit Kuppen
export const stab=(r,y0,y1)=>profil([[0.0005,y0,.0002],[r*.72,y0,r*.3],[r,y0+r*.5,r*.5],[r,y1-r*.5,r*.5],[r*.72,y1,r*.3],[.0005,y1,.0002]],{n:3,max:.4})

const scheibe=(G,x0,y0,x1,y1,z,w=0)=>{ // ebene Glasscheibe, [x,y] innen, Maße für die Facette
  const c=Math.cos(w),s=Math.sin(w),st=G.p.length/3
  for(const [i,j] of [[0,0],[1,0],[0,1],[1,1]]){const x=x0+(x1-x0)*i,y=y0+(y1-y0)*j
    G.p.push(c*x+s*z,y,-s*x+c*z);G.n.push(s,0,c);G.t.push(c,0,-s);G.u.push(i*(x1-x0),j*(y1-y0));G.g.push(x1-x0,y1-y0)}
  G.i.push(st,st+1,st+2,st+1,st+3,st+2)
}
const glasBau=()=>({p:[],n:[],t:[],u:[],g:[],i:[]})

// ---------- Drehflügel ----------
export function fluegel(){
  const B=new Bau,G=glasBau(),{RF,H}=MASS,yo=H-.03,yu=.035
  // Rahmenprofile (a nach innen, b Dicke)
  const aussen=profil([[0,.034,.006],[.0,-.034,.006],[.034,-.034,.008],[.039,-.026,.004],[.039,.026,.004],[.034,.034,.008]],{zu:1,n:2})
  const fuge=profil([[.037,.02,.002],[.037,-.02,.002],[.057,-.02,.002],[.057,.02,.002]],{zu:1,n:1})
  const innen=profil([[.055,.026,.005],[.055,-.026,.005],[.076,-.026,.010],[.093,-.0115,.004],[.097,-.008,.002],[.097,.008,.002],[.093,.0115,.004],[.076,.026,.010]],{zu:1,n:2})
  const fuss=profil([[0,.03,.004],[0,-.03,.004],[.15,-.03,.006],[.17,-.014,.004],[.17,.014,.004],[.15,.03,.006]],{zu:1,n:2})
  const T={teil:.45}
  for(let k=0;k<4;k++){
    const w=k*Math.PI/2;B.dreh(w)
    const x0=.055,x1=RF-.022
    B.art=0;rahmen(B,aussen,x0,yu,x1,yo,0,T);rahmen(B,innen,x0,yu,x1,yo,0,T)
    B.art=1;rahmen(B,fuge,x0,yu,x1,yo,0,T)
    B.art=0;leiste(B,fuss,[x0+.094,yu+.094,0],[x1-.094,yu+.094,0],[0,1,0],[0,0,1],{teil:.3})
    // Bürstendichtung außen
    B.art=1;leiste(B,profil([[0,.012,.003],[0,-.012,.003],[.03,-.005,.002],[.03,.005,.002]],{zu:1,n:1}),[x1-.002,yu,0],[x1-.002,yo,0],[1,0,0],[0,0,1],T)
    leiste(B,profil([[0,.012,.003],[0,-.012,.003],[.03,-.005,.002],[.03,.005,.002]],{zu:1,n:1}),[x0,yu+.002,0],[x1,yu+.002,0],[0,-1,0],[0,0,1],T)
    scheibe(G,x0+.087,yu+.253,x1-.087,yo-.087,0,w)
    // Griffstangen beidseitig, nahe der Außenkante
    for(const s of [1,-1]){
      const gx=x1-.245,gz=s*.085
      B.art=0
      ring(B,stab(.0165,.62,1.98),0,2*Math.PI,14,gx,gz)
      B.art=1;ring(B,profil([[.0178,1.06],[.0186,1.063],[.0186,1.537],[.0178,1.54]],{n:1,max:.3}),0,2*Math.PI,14,gx,gz)
      B.art=0
      for(const y of [1.05,1.55]){ring(B,profil([[.0165,y-.014],[.0215,y-.012,.003],[.0215,y+.012,.003],[.0165,y+.014]],{n:2}),0,2*Math.PI,14,gx,gz)}
      for(const y of [.74,1.86]){ // Halter zur Scheibe
        const h=profil(Array.from({length:10},(_,i)=>[.0095*Math.cos(-i*Math.PI/5),.0095*Math.sin(-i*Math.PI/5),.004]),{zu:1,n:1})
        leiste(B,h,[gx,y,s*.006],[gx,y,gz],[1,0,0],[0,1,0]);
        const ro=profil([[.0005,0],[.027,0,.004],[.027,.008,.004],[.012,.012,.003]],{n:2}).map(q=>q)
        // Rosette: Drehkörper um z
        const st=B.p.length/3,sg=18
        for(let r=0;r<=sg;r++){const v=r/sg*2*Math.PI,c=Math.cos(v),d=Math.sin(v);for(const q of ro)B.pkt(gx+c*q.a,y+d*q.a,s*(.004+q.b),c*q.na,d*q.na,s*q.nb,-d,c,0,v*.02,q.s)}
        B.netz(st,sg+1,ro.length)
      }
    }
  }
  B.dreh(0);B.art=0
  // Mittelsäule: kanneliert, mit dunklen Fugen
  const kreis=[];const F=8
  for(let i=0;i<F;i++){const w=-i/F*2*Math.PI,d=2*Math.PI/F
    for(const [f,r,q] of [[-.36,.060,.005],[-.12,.0635,.015],[.12,.0635,.015],[.36,.060,.005],[.42,.053,.003],[.58,.053,.003]])kreis.push([Math.cos(w-f*d)*r,Math.sin(w-f*d)*r,q])}
  leiste(B,profil(kreis,{zu:1,n:2}),[0,0,0],[0,H,0],[1,0,0],[0,0,1],{teil:.4})
  for(const [y0,y1,r] of [[0,.07,.10],[.07,.1,.085],[H-.09,H,.09],[1.0,1.012,.066],[2.2,2.212,.066]])
    ring(B,profil([[.05,y0],[r,y0,.004],[r,y1,.006],[.05,y1]],{n:2}),0,2*Math.PI,40)
  return{B,G}
}

// ---------- stehende Messinganlage ----------
export function anlage(){
  const B=new Bau,G=glasBau(),{R,H,PX,PY,AUF}=MASS,P2=Math.PI*2,T={teil:.4}
  // Kranz: glatte Blende zwischen Perlstab und Kehle
  B.art=0
  const kranz=profil([[1.70,H+.02],[1.70,H,.004],[1.86,H,.012],[1.885,H+.02,.012],[1.885,H+.045,.012],[1.862,H+.06,.006],[1.862,H+.085,.004],[1.85,H+.09,.003],[1.85,H+.40,.003],
    [1.862,H+.405,.004],[1.868,H+.425,.01],[1.885,H+.44,.01],[1.905,H+.50,.05],[1.965,H+.545,.03],[1.985,H+.55,.006],[1.985,H+.59,.012],[1.965,H+.615,.012],[1.90,H+.625,.006],[1.88,H+.66,.01],[1.80,H+.675,.02],[1.2,H+.75,.3],[.01,H+.77]],{n:3,max:.3})
  ring(B,kranz,0,P2,132)
  // Laufring unter dem Kranz innen
  ring(B,profil([[1.70,H],[1.70,H-.05,.006],[1.76,H-.05,.006],[1.76,H-.075,.006],[1.845,H-.075,.012],[1.845,H]],{n:2}),0,P2,120)
  // Decke in der Trommel: dunkles, poliertes Messing mit zwei Ringen
  ring(B,profil([[.09,H-.004],[.52,H-.004],[.525,H-.016,.004],[.56,H-.016,.004],[.565,H-.004],[1.20,H-.004],[1.205,H-.016,.004],[1.24,H-.016,.004],[1.245,H-.004],[1.70,H-.004]].reverse(),{n:1,max:.25}).map(q=>({...q,na:q.nb>0?-q.na:q.na,nb:q.nb>0?-q.nb:q.nb})),0,P2,72)
  // Bodenring und Schwelle
  ring(B,profil([[1.885,0],[1.875,.009,.003],[1.71,.009,.003],[1.71,0]],{n:1}),0,P2,120)
  B.art=2;ring(B,profil([[.1,.0055],[1.71,.0055]].reverse(),{max:.2}).map(q=>({...q,na:0,nb:1})),0,P2,72)
  // Trommelwände links und rechts mit Sockel, Pfosten, Kopfband
  const pfosten=(w,b=.055,d=.05)=>{ // Pfosten im Trommelkreis, w = Winkel ab +x
    const er=[Math.cos(w),0,Math.sin(w)],et=[-Math.sin(w),0,Math.cos(w)],M=[er[0]*R,0,er[2]*R],q=(h,y)=>[M[0],y,M[2]]
    B.art=0
    for(const s of [-1,1])leiste(B,profil([[s*b,-d,.007],[s*.012,-d,.004],[s*.012,d,.004],[s*b,d,.007],[s*(b+.008),d*.55,.006],[s*(b+.008),-d*.55,.006]]  ,{zu:1,n:2}),q(0,0),q(0,H-.06),et,er,T)
    B.art=1;leiste(B,profil([[-.014,-d*.7],[.014,-d*.7],[.014,d*.7],[-.014,d*.7]],{zu:1,n:1}),q(0,0),q(0,H-.06),et,er,T)
    B.art=0
  }
  for(const s of [0,Math.PI]){
    const a0=s-(Math.PI/2-AUF),a1=s+(Math.PI/2-AUF)
    pfosten(a0);pfosten(a1)
    ring(B,profil([[R-.045,0],[R-.045,.15,.006],[R-.02,.175,.01],[R+.02,.175,.01],[R+.045,.15,.006],[R+.045,0]].reverse(),{n:2,max:.09}),a0,a1,30)
    B.art=1;ring(B,profil([[R-.012,.17],[R-.012,.187,.002],[R+.012,.187,.002],[R+.012,.17]].reverse(),{n:1}),a0,a1,30);B.art=0
    // gebogenes Glas
    const N=28,st=G.p.length/3,L=(a1-a0)*R
    for(let r=0;r<=N;r++){const w=a0+(a1-a0)*r/N,c=Math.cos(w),d=Math.sin(w);for(const y of [.18,H-.07]){G.p.push(c*R,y,d*R);G.n.push(c,0,d);G.t.push(-d,0,c);G.u.push(L*r/N,y-.18);G.g.push(L,H-.25)}}
    for(let r=0;r<N;r++){const a=st+2*r;G.i.push(a,a+1,a+2,a+1,a+3,a+2)}
  }
  // ---- Portalwand z=0 ----
  const st=(x,y0,y1,b=.05,d=.075,o=T)=>{B.art=0
    leiste(B,profil([[-b,-d,.006],[-b-.012,-d*.45,.01],[-b-.012,d*.45,.01],[-b,d,.006],[-b*.45,d,.004],[-b*.4,d+.014,.007],[b*.4,d+.014,.007],[b*.45,d,.004],[b,d,.006],[b+.012,d*.45,.01],[b+.012,-d*.45,.01],[b,-d,.006]].reverse(),{zu:1,n:2}),[x,y0,0],[x,y1,0],[1,0,0],[0,0,1],o)}
  const qu=(y,x0,x1,b=.05,d=.075,zier=0)=>{B.art=0
    leiste(B,profil([[-b,-d,.006],[-b,d,.006],[-b*.5,d,.004],[-b*.42,d+.016+zier,.008],[b*.42,d+.016+zier,.008],[b*.5,d,.004],[b,d,.006],[b,-d,.006]].reverse(),{zu:1,n:2}).map(q=>q),[x0,y,0],[x1,y,0],[0,1,0],[0,0,1],T)}
  const br=profil([[0,-.07,.004],[0,.075,.006],[.035,.075,.004],[.04,.095,.01],[.075,.095,.01],[.08,.05,.004],[.10,.045,.004],[.10,-.07,.004]].reverse(),{zu:1,n:2})
  rahmen(B,br,-PX,0,PX,PY,0,{seiten:'roL',teil:.35})
  const yk=2.86 // Kämpfer
  for(const s of [-1,1]){
    const x0=1.90,x1=PX-.10,xk=1.80
    qu(yk,Math.min(s*xk,s*x1),Math.max(s*xk,s*x1),.095,.085,.03)
    B.art=1;leiste(B,profil([[-.006,0],[.006,0],[.006,.09],[-.006,.09]].reverse(),{zu:1,n:1}),[Math.min(s*xk,s*x1),yk+.075,0],[Math.max(s*xk,s*x1),yk+.075,0],[0,1,0],[0,0,1],T)
    // Seitentüren, zwei Flügel mit eigenem Rahmen
    st(s*1.885,0,yk-.09,.045,.07)
    const m=(x0+.035+x1)/2,fl=profil([[0,.036,.005],[0,-.036,.005],[.058,-.036,.007],[.074,-.012,.004],[.074,.012,.004],[.058,.036,.007]],{zu:1,n:2})
    for(const [a,b] of [[1.935,m-.006],[m+.006,x1-.004]]){
      const l=Math.min(s*a,s*b),r=Math.max(s*a,s*b);B.art=0
      rahmen(B,fl,l,.012,r,yk-.10,.01,{teil:.35})
      leiste(B,profil([[0,.032,.004],[0,-.032,.004],[.13,-.032,.007],[.145,-.012,.004],[.145,.012,.004],[.13,.032,.007]],{zu:1,n:2}),[l+.07,.082,.01],[r-.07,.082,.01],[0,1,0],[0,0,1],T)
      B.art=1;rahmen(B,profil([[.07,.013],[.07,-.013],[.078,-.013],[.078,.013]],{zu:1,n:1}),l,.012,r,yk-.10,.01,{teil:.5})
      scheibe(G,l+.072,.225,r-.072,yk-.172,.01)
      B.art=0;const gx=s*(a<m-.1?m-.045:m+.045)
      ring(B,stab(.0125,.8,1.75),0,P2,12,gx,.095)
      for(const y of [.88,1.67])ring(B,profil([[.0125,y-.02],[.017,y-.018,.003],[.017,y+.018,.003],[.0125,y+.02]],{n:2}),0,P2,12,gx,.095)
    }
    // Oberlichter: Pfosten und Rahmen
    st(s*1.92,yk+.09,PY-.09,.05,.08);st(s*1.34,H+.55,PY-.09,.05,.08)
    const zw=(1.98+x1)/2
    for(const [a,b,y0] of [[1.985,x1+.005,yk+.095],[1.405,1.855,H+.45]]){const l=Math.min(s*a,s*b),r=Math.max(s*a,s*b)
      B.art=0;rahmen(B,fl,l,y0,r,PY-.095,.005,{teil:.35});scheibe(G,l+.072,y0+.072,r-.072,PY-.167,.005)
      B.art=1;rahmen(B,profil([[.07,.013],[.07,-.013],[.078,-.013],[.078,.013]],{zu:1,n:1}),l,y0,r,PY-.095,.005,{teil:.5})}
    B.art=0;leiste(B,profil([[-.016,-.03,.004],[-.016,.03,.004],[.016,.03,.004],[.016,-.03,.004]].reverse(),{zu:1,n:2}),[s*zw,yk+.16,.005],[s*zw,PY-.16,.005],[1,0,0],[0,0,1],T)
    B.art=0
  }
  { const fl=profil([[0,.036,.005],[0,-.036,.005],[.058,-.036,.007],[.074,-.012,.004],[.074,.012,.004],[.058,.036,.007]],{zu:1,n:2})
    rahmen(B,fl,-1.275,H+.45,1.275,PY-.095,.005,{teil:.35});scheibe(G,-1.203,H+.52,1.203,PY-.167,.005) }
  return{B,G}
}

// Stirnseiten der Kämpfer (eigenes Netz, damit das gebackene Licht gültig bleibt)
export function kappen(){
  const B=new Bau
  for(const s of [-1,1]){const p=[[-.095,-.085],[-.095,.085],[-.0475,.085],[-.04,.131],[.04,.131],[.0475,.085],[.095,.085],[.095,-.085]],o=B.p.length/3,x=s*1.801
    B.pkt(x,2.86,0,-s,0,0,0,1,0,0,0);for(const [y,z] of p)B.pkt(x,2.86+y,z,-s,0,0,0,1,0,y,z)
    for(let i=0;i<8;i++){const a=o+1+i,b=o+1+(i+1)%8;s>0?B.i.push(o,b,a):B.i.push(o,a,b)}}
  return B
}

// ---------- Naturstein ----------
export function stein(){
  const B=new Bau,{PX,PY}=MASS
  // Gewände: tiefe Laibung, dann gestufte Faszien, Karnies, Abschlussleiste
  const gw=profil([[0,-.45],[0,.40,.006],[.035,.40,.004],[.035,.47,.016],[.065,.49,.012],[.07,.50,.004],[.19,.50,.005],[.19,.545,.005],[.205,.555,.012],[.215,.57,.004],[.36,.57,.005],[.36,.62,.005],
    [.385,.63,.016],[.41,.655,.02],[.43,.70,.03],[.475,.735,.02],[.485,.75,.004],[.58,.75,.006],[.58,.70,.006],[.70,.70]].map(([a,b,r])=>[a,b,r]),{n:3,max:.14}).map(q=>({...q,na:q.na,nb:q.nb}))
  const rech=gw.map(q=>({...q,na:-q.na,nb:-q.nb}))
  B.art=2
  rahmen(B,orient(gw),-PX,0,PX,PY,0,{innen:-1,seiten:'roL',teil:.22})
  // Pfeiler und Wand: Grundriss ab Gewändekante
  const plan=orient(profil([[4.0,.70],[4.06,.70,.004],[4.06,1.0,.008],[4.98,1.0,.008],[4.98,.87,.006],[5.62,.87,.008],[5.62,.77,.006],[5.86,.77,.008],[5.86,.68,.006],[13,.68]],{n:2,max:.24}))
  const sockel=profil([[.075,0],[.075,.70,.006],[.062,.715,.008],[.062,.745,.012],[.035,.775,.03],[.018,.80,.012],[.018,.825,.008],[0,.84,.004],[0,6.04,.004]].reverse(),{n:3,max:.15})
  const auf=nachAussen(sockel)
  B.art=1
  for(const s of [1,-1])wandzug(B,plan,auf,s)
  // Gebälk über die ganze Breite
  const planO=orient(profil([[0,.70],[4.06,.70,.004],[4.06,1.0,.008],[4.98,1.0,.008],[4.98,.87,.006],[5.62,.87,.008],[5.62,.77,.006],[5.86,.77,.008],[5.86,.68,.006],[13,.68]],{n:2,max:.26}))
  const geb=nachAussen(profil([[0,5.72],[0,6.02,.004],[.022,6.035,.01],[.022,6.075,.006],[.05,6.08,.004],[.05,6.21,.004],[.075,6.215,.004],[.09,6.24,.02],[.14,6.275,.02],[.30,6.275,.006],[.30,6.40,.006],[.315,6.41,.004],[.33,6.45,.03],[.385,6.49,.02],[.385,6.525,.006],[.06,6.58,.01],[.06,6.80,.006],[0,6.82,.006],[0,12.4]].reverse(),{n:3,max:.3}))
  B.art=3
  for(const s of [1,-1])wandzug(B,planO,geb,s)
  // Zahnschnitt
  const zahn=(x,z)=>{const w=.045,h0=6.095,h1=6.2,d=.075,g=[[x-w,z],[x-w,z+d],[x+w,z+d],[x+w,z]]
    const F=(A,b,C,D,n)=>{const st=B.p.length/3;for(const q of [A,b,C,D])B.pkt(...q,...n,0,1,0,0,0);B.i.push(st,st+1,st+2,st,st+2,st+3)}
    const q=(i,y)=>[g[i][0],y,g[i][1]]
    F(q(1,h0),q(2,h0),q(2,h1),q(1,h1),[0,0,1]);F(q(0,h0),q(1,h0),q(1,h1),q(0,h1),[-1,0,0]);F(q(2,h0),q(3,h0),q(3,h1),q(2,h1),[1,0,0]);F(q(0,h0),q(3,h0),q(2,h0),q(1,h0),[0,-1,0])}
  for(const [a,b,z] of [[-4.0,4.0,.70],[4.06,4.98,1.0],[5.0,5.62,.87],[5.9,9.5,.68]])for(const s of a<0?[1]:[1,-1]){const n=Math.round((b-a)/.145),o=(b-a)/n;for(let i=0;i<n;i++)zahn(s*(a+o*(i+.5)),z+.045)}
  // Innenseite der Wand (sichtbar beim Eintreten)
  B.art=1
  const flach=(x0,y0,x1,y1,z)=>{const st=B.p.length/3,nx=Math.ceil(Math.abs(x1-x0)/.5),ny=Math.ceil((y1-y0)/.5);for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++)B.pkt(x0+(x1-x0)*i/nx,y0+(y1-y0)*j/ny,z,0,0,-1,0,1,0,x0+(x1-x0)*i/nx,y0+(y1-y0)*j/ny);B.netz(st,ny+1,nx+1)}
  flach(PX,0,9,PY,-.45);flach(-9,0,-PX,PY,-.45);flach(-9,PY,9,8,-.45)
  return B
}
// Normalen eines offenen Profils so drehen, dass sie zur Straße (+b) bzw. nach außen (+a) schauen
const orient=p=>{let s=0;for(const q of p)s+=q.nb;return s<0?p.map(q=>({...q,na:-q.na,nb:-q.nb})):p}
const nachAussen=p=>{let s=0;for(const q of p)s+=q.na;return (s<0?p.map(q=>({...q,na:-q.na,nb:-q.nb})):p)}

// Boden vor der Fassade: Gitter, zur Wand hin feiner
export function boden(){
  const B=new Bau,xs=[],zs=[];B.art=4
  for(let x=-14;x<=14.001;x+=Math.abs(x)<6?.14:.7)xs.push(+x.toFixed(3))
  for(let z=0;z<=17;z+=z<.6?.2:z<2.2?.065:z<3.2?.14:z<6?.35:1.2)zs.push(z)
  for(const z of zs)for(const x of xs)B.pkt(x,0,z,0,1,0,1,0,0,x,z)
  B.netz(0,zs.length,xs.length);return B
}

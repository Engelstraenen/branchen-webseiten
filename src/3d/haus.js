// Das Haus außen. Maße in Metern, x nach rechts, y ab Terrasse, z zum See. Bauteile stehen lokal, Standorte je Bauteil als [x,y,z,Geschoss].
import{Bau,profil,leiste,rahmen,ring,zug,bogen,kugel,zufall}from'./geo.js'
export const M={P:4,EG:5.8,F:4.1,N:17,TIEF:5.5,RZ:-.5,B:.75,Y0:.1,Y1:2.95,FB:.68,FU:.14,FO:2.12,GZ:-.37,BR:1.2,BK:2.9,BZ:-.62,KANTE:35.3,TRAUF:26.3}
export const ax=a=>(a-9)*M.P, ey=e=>e<1?0:M.EG+(e-1)*M.F
export const zs=a=>a<=3||a>=15?.5:a>=7&&a<=11?.9:0
export const ART={wand:0,quader:1,zier:2,ziegel:3,eisen:4,holz:5,markise:6,pflaster:7,wiese:8,rinde:9,laub:10,topf:11,tuch:12,leuchte:13,schnitt:14,zink:15,block:16,kern:17}
const PLAN=[[-35.3,-3],[-35.3,.5],[-22,.5],[-22,0],[-10,0],[-10,.9],[10,.9],[10,0],[22,0],[22,.5],[35.3,.5],[35.3,-3]]
const PI=Math.PI
// ---------- Fensterachse: Wandfeld mit Öffnung, Gewände, Verdachung, Balkonplatte ----------
export function fensterfeld(typ){
  const B=new Bau,{B:b,Y0:u,Y1:o,F}=M;B.art=ART.wand
  B.feld([-2,0,0],[2-b,0,0],[0,F,0],[0,0,1]);B.feld([b,0,0],[2-b,0,0],[0,F,0],[0,0,1]);B.feld([-b,0,0],[2*b,0,0],[0,u,0],[0,0,1]);B.feld([-b,o,0],[2*b,0,0],[0,F-o,0],[0,0,1])
  B.feld([-b,u,-.45],[0,0,.45],[0,o-u,0],[1,0,0]);B.feld([b,u,-.45],[0,0,.45],[0,o-u,0],[-1,0,0]);B.feld([-b,o,-.45],[2*b,0,0],[0,0,.45],[0,-1,0]);B.feld([-b,u,-.45],[2*b,0,0],[0,0,.55],[0,1,0])
  // Gewände, zweimal abgetreppt, mit Ohren
  B.art=ART.zier
  const ge=profil([[0,-.02],[0,.045,.008],[.09,.045],[.09,.075,.01],[.2,.075,.012],[.235,.05,.02],[.25,0]])
  rahmen(B,ge,-b,.06,b,o,0,{g:-1,seiten:'rol'})
  for(const s of[-1,1])B.kasten(s>0?b+.13:-b-.36,o-.42,0,s>0?b+.36:-b-.13,o+.02,.062,.012,'h')
  // Verdachung
  if(typ==0){ // Segmentgiebel auf Konsolen
    B.kasten(-b-.16,o+.24,0,b+.16,o+.46,.05,.01,'h')
    const g=profil([[-.02,0],[-.02,.2],[.05,.24,.02],[.09,.33,.03],[.15,.33],[.17,0]]);const R=2.05,w=Math.asin((b+.42)/R),cy=o+.98-R
    bogen(B,g,0,cy,R-.12,PI/2-w,PI/2+w,14);leiste(B,profil([[0,0],[0,.22],[.04,.27,.02],[.09,.33,.02],[.13,.33],[.15,0]]),[-b-.44,o+.46,0],[b+.44,o+.46,0],[0,1,0],[0,0,1],{kappe:1})
    B.art=ART.zier;const st=[];for(let k=0;k<=12;k++){const a=PI/2-w+2*w*k/12;st.push([Math.cos(a)*(R-.12),cy+Math.sin(a)*(R-.12),.09])}for(let k=0;k<12;k++)B.flaeche([[st[k][0],o+.6,.09],[st[k+1][0],o+.6,.09],st[k+1],st[k]],[0,0,1])
    kartusche(B,0,o+.72,.12,.75)
  }else if(typ==1||typ==2){ // gerade Verdachung mit Kartusche
    B.kasten(-b-.2,o+.235,0,b+.2,o+.42,.045,.01,'h')
    leiste(B,profil([[0,0],[0,.13],[.035,.16,.015],[.075,.25,.03],[.075,.29],[.13,.29,.01],[.155,.25],[.17,0]]),[-b-.38,o+.42,0],[b+.38,o+.42,0],[0,1,0],[0,0,1],{kappe:1})
    kartusche(B,0,o+.2,.1,typ==1?1:.8)
  }else{ // schlichter: Schlussstein mit Ohrenleiste
    leiste(B,profil([[0,0],[0,.1],[.05,.17,.02],[.09,.17],[.1,0]]),[-b-.3,o+.27,0],[b+.3,o+.27,0],[0,1,0],[0,0,1],{kappe:1})
    B.flaeche([[-.1,o-.02,.12],[.1,o-.02,.12],[.15,o+.36,.17],[-.15,o+.36,.17]],[0,-.1,1]);for(const s of[-1,1])B.flaeche([[s*.1,o-.02,0],[s*.1,o-.02,.12],[s*.15,o+.36,.17],[s*.15,o+.36,0]],[s,0,0]);B.flaeche([[-.15,o+.36,0],[.15,o+.36,0],[.15,o+.36,.17],[-.15,o+.36,.17]],[0,1,0]);B.flaeche([[-.1,o-.02,0],[.1,o-.02,0],[.1,o-.02,.12],[-.1,o-.02,.12]],[0,-1,0])
  }
  for(const s of typ<3?[-1,1]:[]){const x=s*(b+.24);konsole(B,x,o+(typ?.42:.46),.17,.2,.4)}
  // Balkonplatte mit Unterzug und Konsolen
  const X=1.16,Z=.86;zug(B,profil([[0,-.2],[.0,-.13],[.03,-.12],[.05,-.05,.03],[.05,-.02],[.085,-.02,.008],[.085,.045,.01],[0,.055]]),[[-X,0],[-X,Z-.06],[X,Z-.06],[X,0]],.0)
  B.feld([-X-.0,.054,0],[2*X,0,0],[0,0,Z-.06],[0,1,0]);B.feld([-X,-.2,0],[2*X,0,0],[0,0,Z-.06],[0,-1,0])
  for(const s of[-1,1])konsole(B,s*.86,-.2,.2,.62,.56)
  // Lisene an den Feldgrenzen, halb
  B.art=ART.wand
  for(const s of[-1,1]){const x0=s*1.74,x1=s*2;B.feld([Math.min(x0,x1),0,.07],[.26,0,0],[0,F,0],[0,0,1]);B.feld([x0,0,0],[0,0,.07],[0,F,0],[-s,0,0])}
  return B}
function konsole(B,x,y,br,t,h){ // geschwungene Konsole, oben an y, Tiefe t
  const k=[[0,0],[0,t],[-.16*h,t],[-.3*h,t*.93],[-.42*h,t*.72],[-.52*h,t*.45],[-.62*h,t*.34],[-.78*h,t*.36],[-.9*h,t*.3],[-h,t*.12],[-h,0]].map((q,i)=>[q[0],q[1],i>1&&i<9?.03:0])
  leiste(B,profil(k,{n:1}),[x-br/2,y,0],[x+br/2,y,0],[0,1,0],[0,0,1],{kappe:1})}
function kartusche(B,x,y,z,s){kugel(B,x,y,z,.13*s,.19*s,.07*s,10,6);bogen(B,profil([[-.03*s,.0],[-.02*s,.05*s,.01],[.02*s,.05*s,.01],[.035*s,0]]),x,y,.17*s,0,2*PI,14,z,1.32)
  for(const e of[-1,1]){kugel(B,x+e*.25*s,y+.16*s,z-.01,.075*s,.075*s,.06*s,8,5);kugel(B,x+e*.23*s,y-.15*s,z-.01,.06*s,.06*s,.05*s,8,5);kugel(B,x+e*.36*s,y+.05*s,z-.02,.09*s,.05*s,.05*s,8,5)}kugel(B,x,y+.3*s,z,.1*s,.08*s,.07*s,8,5)}
// ---------- Fenster ----------
export function fensterrahmen(){const B=new Bau,{B:b,Y0:u,Y1:o,FB:f,FU:v,FO:w}=M;B.art=ART.holz
  B.kasten(-b,u,-.43,-f,o,-.31,.01,'l');B.kasten(f,u,-.43,b,o,-.31,.01,'r');B.kasten(-f,o-.07,-.43,f,o,-.31,.01,'o');B.kasten(-f,u,-.43,f,v,-.29,.01);B.kasten(-f,w,-.43,f,w+.09,-.29,.014)
  B.kasten(-.022,w+.09,-.4,.022,o-.07,-.34,.008,'ou');return B}
export function fluegel(){const B=new Bau,{FB:f,FU:v,FO:w}=M;B.art=ART.holz;const z0=-.405,z1=-.345,q=.004
  for(const s of[-1,1]){const K=(a,c,y0,y1,t=0,fa=.009)=>B.kasten(s<0?-c:a,y0,z0+t,s<0?-a:c,y1,z1-t,fa)
    K(q,.062,v+q,w-q);K(f-.06,f-q,v+q,w-q);K(.06,f-.058,v+q,v+.09);K(.06,f-.058,w-.066,w-q);K(.06,f-.058,v+.4,v+.46);K(.06,f-.058,v+.09,v+.4,.014,0);K(.06,f-.058,1.4,1.424,.012,.004)}
  B.kasten(-.05,1.02,z1,-.03,1.16,z1+.035,.006);return B}
export function scheiben(fl){const B=new Bau,{Y1:o,FB:f,FU:v,FO:w}=M;const z=-.375 // je Scheibe leicht anders geneigt, wie altes Glas
  const q=(x0,x1,y0,y1,k)=>{const nx=(zufall(k,1)-.5)*.03,ny=(zufall(k,2)-.5)*.03;B.feld([x0,y0,z],[x1-x0,0,0],[0,y1-y0,0],[nx,ny,1])}
  if(fl)for(const s of[-1,1]){const a=s<0?-f+.058:.06,c=s<0?-.06:f-.058;q(a,c,v+.46,1.4,s+3);q(a,c,1.424,w-.066,s+7)}
  else for(const s of[-1,1])q(s<0?-f:.022,s<0?-.022:f,w+.09,o-.07,s+11);return B}
export function innenfeld(){const B=new Bau,b=M.B+.02;B.feld([-b,M.Y0-.02,-.455],[2*b,0,0],[0,M.Y1-M.Y0+.04,0],[0,0,1]);return B}
// Balkongitter: Felder mit gezeichnetem Muster, Handlauf und Fußleiste aus Eisen
export function gitterstab(){const B=new Bau;B.art=ART.eisen;const X=1.13,Z=.78
  for(const [y,h,d] of[[1.0,.035,.03],[.12,.02,.016]]){B.kasten(-X-d,y,Z-d,X+d,y+h,Z+d,.006);for(const s of[-1,1])B.kasten(s*X-d,y,.02,s*X+d,y+h,Z-d,.006,'v')}
  for(const s of[-1,1]){B.kasten(s*X-.018,.05,Z-.018,s*X+.018,1.0,Z+.018,.004);kugel(B,s*X,1.075,Z,.035,.04,.035,8,5)}return B}
export function gitterfeld(){const g={p:[],n:[],u:[],i:[]},X=1.13,Z=.78,q=(a,b,n,u0,u1)=>{const s=g.p.length/3;for(const[P,u]of[[a,u0],[b,u1]])for(const v of[0,1]){g.p.push(P[0],.13+v*.88,P[1]);g.n.push(...n);g.u.push(u,v)}g.i.push(s,s+2,s+1,s+1,s+2,s+3)}
  q([-X,Z],[X,Z],[0,0,1],0,.75);q([-X,.03],[-X,Z],[-1,0,0],.75,1);q([X,Z],[X,.03],[1,0,0],1,.75);return g}
// Fenstermarkise aus Malachitstoff, aus = Ausfall
export function markise(aus){const B=new Bau;B.art=ART.markise;const b=.86,y1=2.98,y0=y1-(aus>.5?.95:.34),z0=.1,z1=z0+aus,n=[0,z1-z0,y1-y0],l=Math.hypot(n[1],n[2]),N=[0,n[1]/l,n[2]/l]
  B.feld([-b,y0,z1],[2*b,0,0],[0,y1-y0,z0-z1],N,8,2);B.feld([-b,y0-.012,z1-.01],[2*b,0,0],[0,y1-y0,z0-z1],N.map(v=>-v),1,1)
  for(const s of[-1,1])B.flaeche([[s*b,y1,z0],[s*b,y0,z1],[s*b,y0,z0]],[s,0,0])
  const k=9,d=2*b/k;for(let i=0;i<k;i++){const x=-b+i*d,p=[];for(let j=0;j<=6;j++){const a=PI*j/6;p.push([x+d/2-Math.cos(a)*d/2,y0-.17-Math.sin(a)*.06,z1+.005])}B.flaeche([[x,y0,z1+.005],...p,[x+d,y0,z1+.005]],[0,.1,1])}
  B.art=ART.holz;B.kasten(-b-.03,y1-.02,.06,b+.03,y1+.1,.2,.02);return B}
// ---------- Eckpilaster je Geschoss, breite b, links beginnend bei 0 ----------
export function pilaster(b,fuss,kapitell){const B=new Bau,{F}=M,t=.2;B.art=ART.quader;const h=8,q=F/h
  const y0=fuss?.55:0,y1=kapitell?F-.95:F
  // Quader einzeln, echte Fugen
  const n=Math.round((y1-y0)/q),hh=(y1-y0)/n;B.art=ART.block;for(let k=0;k<n;k++)B.kasten(0,y0+k*hh+.014,0,b,y0+(k+1)*hh-.014,t,.022,'h')
  B.art=ART.schnitt;B.kasten(.02,y0,0,b-.02,y1,t-.03,0,'huo');B.art=ART.zier
  if(fuss){B.kasten(-.07,0,0,b+.07,.36,t+.09,.02,'h');B.kasten(-.04,.36,0,b+.04,.55,t+.05,.03,'h')}
  if(kapitell){const y=F-.95;B.kasten(-.03,y,0,b+.03,y+.08,t+.04,.02,'h');B.kasten(0,y+.08,0,b,y+.72,t+.02,.02,'h');B.kasten(-.09,y+.72,0,b+.09,y+.95,t+.12,.03,'h')
    for(const s of[0,1]){const x=s?b-.1:.1,yy=y+.58;bogen(B,profil([[-.05,0],[-.04,.07,.01],[.04,.07,.01],[.05,0]]),x,yy,.1,0,2*PI,14,t+.02);kugel(B,x,yy,t+.05,.05,.05,.05,8,5)}
    for(let k=0;k<5;k++){const x=b*(.16+.17*k);kugel(B,x,y+.24+.1*Math.sin(PI*k/4),t+.03,.075,.17,.05,8,6)}kugel(B,b/2,y+.6,t+.04,.11,.1,.07,8,6)}
  return B}
// ---------- Erdgeschoss ----------
export function bogenfeld(){const B=new Bau,{P,EG,BR:r,BK:k,BZ:z}=M,H=EG-.75,n=20;B.art=ART.quader
  const pts=[];for(let i=0;i<=n;i++){const w=PI-PI*i/n;pts.push([Math.cos(w)*r,k+Math.sin(w)*r])}
  const lage=15,kante=[];for(const s of[-1,1])kante.push(s)
  // Wand in Quaderlagen neben der Öffnung, oben Fächer
  B.feld([-2,0,0],[2-r,0,0],[0,k,0],[0,0,1]);B.feld([r,0,0],[2-r,0,0],[0,k,0],[0,0,1])
  const rand=([x,y])=>{const w=Math.atan2(y-k,x);const c=Math.cos(w),s=Math.sin(w),t=Math.min(Math.abs(c)>1e-6?2/Math.abs(c):1e9,s>1e-6?(H-k)/s:1e9);return[c*t,k+s*t]}
  const eck=Math.atan2(H-k,2);for(let i=0;i<n;i++){const a=pts[i],b=pts[i+1],p=rand(a),q=rand(b),wa=Math.atan2(a[1]-k,a[0]),wb=Math.atan2(b[1]-k,b[0]),poly=[[...a,0],[...b,0],[...q,0]];for(const w of[eck,PI-eck])if(wa>w&&wb<w)poly.push([w===eck?2:-2,H,0]);poly.push([...p,0]);B.flaeche(poly,[0,0,1])}
  // Laibung
  B.art=ART.wand;B.feld([-r,0,z-.1],[0,0,-z+.1],[0,k,0],[1,0,0]);B.feld([r,0,z-.1],[0,0,-z+.1],[0,k,0],[-1,0,0])
  const st=B.p.length/3;for(const[i,q]of pts.entries()){const w=PI-PI*i/n;for(const zz of[z-.1,0])B.pkt(q[0],q[1],zz,-Math.cos(w),-Math.sin(w),0)}B.netz(st,n+1,2)
  // Keilsteine, Kämpfer, Schlussstein
  B.art=ART.zier;const K=11;for(let i=0;i<K;i++){const f=.013,w0=PI*i/K+f,w1=PI*(i+1)/K-f,ra=r+(i==5?.62:i%2?.42:.52),t=i==5?.16:.075,m=(w0+w1)/2,P2=(w,R,zz)=>[Math.cos(w)*R,k+Math.sin(w)*R,zz],q=[P2(w0,r-.02,t),P2(w1,r-.02,t),P2(w1,ra,t),P2(w0,ra,t)],h=q.map(v=>[v[0],v[1],0])
    B.flaeche(q,[0,0,1]);B.flaeche([h[0],q[0],q[3],h[3]],[Math.sin(m),-Math.cos(m),0]);B.flaeche([h[1],q[1],q[2],h[2]],[-Math.sin(m),Math.cos(m),0]);B.flaeche([h[3],h[2],q[2],q[3]],[Math.cos(m),Math.sin(m),0]);B.flaeche([h[0],h[1],q[1],q[0]],[-Math.cos(m),-Math.sin(m),0])}
  kartusche(B,0,k+r+.3,.18,.8)
  for(const s of[-1,1]){B.kasten(s>0?r-.03:-2,k-.16,z,s>0?2:-r+.03,k,.09,.02,'h'+(s>0?'r':'l'));B.kasten(s>0?r-.03:-2,0,z,s>0?2:-r+.03,.5,.07,.02,'h'+(s>0?'r':'l'))}
  return B}
export function bogentuer(auf){const B=new Bau,{BR:r,BK:k,BZ:z}=M;B.art=ART.holz;const pr=profil([[0,-.05],[0,.05,.01],[-.08,.05,.01],[-.08,-.05]])
  bogen(B,pr,0,k,r,0,PI,18,z);for(const s of[-1,1])B.kasten(s>0?r-.08:-r,0,z-.05,s>0?r:-r+.08,k,z+.05,.01);B.kasten(-r+.08,k-.12,z-.06,r-.08,k+.02,z+.07,.015)
  // Oberlicht: Sprossenfächer mit Mittelbogen
  bogen(B,profil([[.018,-.02],[.018,.02],[-.018,.02],[-.018,-.02]]),0,k,.48,0,PI,14,z);for(const g of[.25,.5,.75]){const w=PI*g,c=Math.cos(w),s=Math.sin(w);leiste(B,profil([[-.017,-.02],[-.017,.02],[.017,.02],[.017,-.02]]),[c*.48,k+s*.48,z],[c*(r-.07),k+s*(r-.07),z],[-s,c,0],[0,0,1])}
  // offene Flügel, 120 Grad nach innen geschlagen: von vorn verdeckt sie der Bogen
  if(auf){for(const s of[-1,1]){B.wo(s*(r-.08),0,z-.05,-s*.5);B.kasten(-.03,.02,-.97,.03,k-.13,0,.01)}B.wo();return B}
  for(const s of[-1,1]){B.kasten(s>0?.55:-.6,0,z-.03,s>0?.6:-.55,k-.12,z+.04,.01);for(const[a,b]of[[.012,.07],[.48,.55],[.6,.66],[r-.14,r-.08]])B.kasten(s>0?a:-b,.02,z-.025,s>0?b:-a,k-.12,z+.03,.008)
    for(const[a,b]of[[.07,.48],[.66,r-.14]])for(const[c,d,e]of[[.02,.12,0],[.12,.62,.014],[.62,.68,0],[1.62,1.645,.01],[k-.2,k-.12,0]])B.kasten(s>0?a:-b,c,z-.02+e,s>0?b:-a,d,z+.025-e,.004)}
  return B}
export function bogeninnen(){const B=new Bau,{BR:r,BK:k,BZ:z}=M;B.feld([-r,0,z-.07],[2*r,0,0],[0,k+r,0],[0,0,1]);return B}
export function bogenglas(){const B=new Bau,{BR:r,BK:k,BZ:z}=M;B.feld([-r,.1,z-.01],[2*r,0,0],[0,k+r-.1,0],[.01,.006,1]);return B}
// ---------- Gesimse, Attika, Giebel, Dach (ein Stück, Geschoss 6; Gurt = Geschoss 0) ----------
export function gurt(){const B=new Bau;B.art=ART.zier;const y=M.EG
  zug(B,profil([[0,-.76],[.05,-.74],[.05,-.6],[.09,-.58,.01],[.09,-.4],[.13,-.36,.03],[.2,-.26,.04],[.34,-.22,.01],[.34,-.1,.012],[.38,-.06,.02],[.38,-.02],[-.6,.0]]),PLAN,y);return B}
export function band(){const B=new Bau;B.art=ART.zier;zug(B,profil([[0,-.3],[.07,-.28],[.07,-.16],[.16,-.08,.03],[.2,-.06],[.2,.02,.01],[0,.05]]),PLAN,0);return B}
export function hauptgesims(){const B=new Bau,y=M.TRAUF;B.art=ART.zier
  zug(B,profil([[0,-.02],[.06,0],[.06,.34],[.1,.36,.01],[.1,.42],[.2,.44],[.2,.6],[.26,.64,.02],[.26,.68],[.78,.7],[.78,.88,.01],[.84,.9],[.92,1.0,.05],[.98,1.1,.03],[.98,1.15],[-.3,1.2]]),PLAN,y);return B}
export const standKragstein=()=>{const o=[];for(let i=0;i<PLAN.length-1;i++){const[a,b]=[PLAN[i],PLAN[i+1]];if(a[1]!==b[1])continue;const L=b[0]-a[0],n=Math.round(L/.8);for(let k=0;k<n;k++)o.push([a[0]+L*(k+.5)/n,M.TRAUF,a[1],6])}return o}
export function kragstein(){const B=new Bau;B.art=ART.zier;konsole(B,0,.7,.2,.74,.3);for(const s of[-1,1])B.kasten(s*.2-.07,.45,.18,s*.2+.07,.58,.29,.01,'h');B.kasten(-.07,.45,.18,.07,.58,.29,.01,'h');return B}
export function attika(){const B=new Bau,y=M.TRAUF+1.17;B.art=ART.zier // Sockel und Handlauf der Balustrade, Postamente
  const innen=PLAN.map(([x,z])=>[x*(Math.abs(x)>30?.992:1),z-.12]);zug(B,profil([[-.18,0],[.18,0],[.18,.16,.01],[.13,.2],[-.13,.2]]),innen,y);zug(B,profil([[-.14,1.0],[.14,1.0],[.19,1.05,.02],[.19,1.16,.02],[.12,1.2],[-.12,1.2],[-.19,1.05]]),innen,y)
  for(const x of standPostament())B.kasten(x[0]-.3,y,x[2]-.33,x[0]+.3,y+1.22,x[2]+.1,.02),B.kasten(x[0]-.36,y+1.2,x[2]-.39,x[0]+.36,y+1.33,x[2]+.16,.03)
  return B}
export const standPostament=()=>{const o=[];for(let a=1;a<=18;a++){const x=(a-9.5)*4;if(Math.abs(x)<5)continue;const z=a<=1||a==18?.5:Math.max(zs(a-1),zs(a));o.push([Math.abs(x)>33?Math.sign(x)*34.9:x,M.TRAUF+1.17,z,6])}for(const s of[-1,1])o.push([s*22.3,M.TRAUF+1.17,.5,6],[s*9.7,M.TRAUF+1.17,.9,6]);return o.filter((q,i)=>!(Math.abs(Math.abs(q[0])-22)<.1||Math.abs(Math.abs(q[0])-10)<.1))}
export function baluster(){const B=new Bau;B.art=ART.zier;B.kasten(-.085,.2,-.085,.085,.27,.085,.008);B.kasten(-.085,.92,-.085,.085,1.0,.085,.008);ring(B,profil([[.05,.27],[.075,.3,.01],[.045,.36,.02],[.1,.5,.05],[.085,.6,.05],[.045,.78,.05],[.045,.84],[.07,.87,.01],[.05,.92]],{n:1}),8);return B}
export const standBaluster=()=>{const o=[],P=standPostament().map(q=>q[0]);for(let i=0;i<PLAN.length-1;i++){const[a,b]=[PLAN[i],PLAN[i+1]];if(a[1]!==b[1])continue;for(let x=a[0]+.5;x<b[0]-.3;x+=.36)if(Math.abs(x)>4.6&&!P.some(p=>Math.abs(p-x)<.42))o.push([x,M.TRAUF+1.17,a[1]-.12,6])}return o}
export function vase(){const B=new Bau;B.art=ART.zier;ring(B,profil([[.0,0],[.2,0],[.2,.07],[.09,.12,.02],[.07,.2,.02],[.17,.3,.05],[.27,.5,.08],[.27,.62],[.32,.66,.02],[.3,.72],[.16,.74],[.12,.84,.03],[.05,.95,.03],[0,1]],{n:2}),14);return B}
export function giebel(){const B=new Bau,y=M.TRAUF+1.17,z=.78,b=4.2;B.art=ART.wand
  B.kasten(-b,y,-1.4,b,y+3.1,z,0,'uh');B.art=ART.block;for(const s of[-1,1]){const x=s>0?b-.75:-b-.05;for(let k=0;k<6;k++)B.kasten(x,y+.32+k*.42+.012,z,x+.8,y+.32+(k+1)*.42-.012,z+.16,.02,'h')}
  B.art=ART.zier;B.kasten(-b-.12,y,z-.4,b+.12,y+.32,z+.24,.03);const g=profil([[0,0],[0,.18],[.05,.2],[.09,.34,.04],[.18,.42,.03],[.24,.42],[.27,-.5]])
  // Segmentgiebel mit verkröpftem Gebälk
  leiste(B,g,[-b-.2,y+2.86,z],[b+.2,y+2.86,z],[0,1,0],[0,0,1],{kappe:1});const R=6.1,w=Math.asin((b+.2)/R),cy=y+4.62-R;bogen(B,g,0,cy,R-.2,PI/2-w,PI/2+w,26,z)
  const bo=[];for(let k=0;k<=16;k++){const a=PI/2-w+2*w*k/16;bo.push([Math.cos(a)*(R-.18),cy+Math.sin(a)*(R-.18)])}for(let k=0;k<16;k++){B.flaeche([[bo[k][0],y+3.05,z+.06],[bo[k+1][0],y+3.05,z+.06],[...bo[k+1],z+.06],[...bo[k],z+.06]],[0,0,1]);B.flaeche([[bo[k][0]*1.04,bo[k][1]+.26,z],[bo[k+1][0]*1.04,bo[k+1][1]+.26,z],[bo[k+1][0]*1.04,bo[k+1][1]+.26,-1.4],[bo[k][0]*1.04,bo[k][1]+.26,-1.4]],[0,1,0])}
  // Medaillon, blank, mit Kranz und Girlanden
  const my=y+1.72;bogen(B,profil([[-.1,.02],[-.06,.12,.03],[.05,.14,.04],[.12,.06,.03],[.14,0]]),0,my,.86,0,2*PI,40,z);B.art=ART.wand;const sc=[];for(let k=0;k<=32;k++)sc.push([Math.cos(k/32*2*PI)*.8,my+Math.sin(k/32*2*PI)*.8,z+.05]);B.flaeche([[0,my,z+.1],...sc],[0,0,1]);B.art=ART.zier
  for(let k=0;k<34;k++){const a=k/34*2*PI,rr=1.14;B.wo(Math.cos(a)*rr,my+Math.sin(a)*rr,z);kugel(B,0,0,.05,.1,.1,.075,6,4);B.wo()}
  for(const s of[-1,1])for(let k=0;k<=9;k++){const t=k/9;kugel(B,s*(1.35+t*1.75),my+.55-Math.sin(PI*t)*.55-t*.1,z+.05,.13,.12+.05*Math.sin(PI*t),.09,8,5)}
  // Anschwünge zur Balustrade
  for(const s of[-1,1]){const pr=[];for(let k=0;k<=14;k++){const t=k/14,x=b+.02+t*2.1,h=2.5*Math.pow(1-t,1.9)+.62;pr.push([s*x,y+h])}for(let k=0;k<14;k++){const a=pr[k],c=pr[k+1];B.flaeche([[a[0],y,z-.3],[c[0],y,z-.3],[...c,z-.3],[...a,z-.3]],[0,0,1]);const dx=c[0]-a[0],dy=c[1]-a[1],l=Math.hypot(dx,dy)*s,n=[-dy/l,dx/l,0];B.flaeche([[...a,z-.62],[...a,z-.12],[...c,z-.12],[...c,z-.62]],n);B.flaeche([[a[0],a[1]-.17,z-.12],[c[0],c[1]-.17,z-.12],[...c,z-.12],[...a,z-.12]],[0,0,1])}
    bogen(B,profil([[-.1,0],[-.08,.12,.02],[.08,.12,.02],[.1,0]]),s*(b+1.98),y+.78,.26,0,2*PI,18,z-.3);kugel(B,s*(b+1.98),y+.78,z-.24,.12,.12,.12,8,6)}
  B.wo(0,y+4.72,z-.35);B.kasten(-.4,-.1,-.35,.4,.35,.35,.03);B.wo()
  // Fahnenmast ohne Fahne
  B.art=ART.eisen;ring(B,profil([[.045,0],[.03,5.2],[0,5.22]]),8,0,z-.35,0,PI*2,y+5);return B}
export function dach(){const B=new Bau,y=M.TRAUF+1.25;B.art=ART.ziegel
  const walm=(x0,x1,z0,z1,h,yy)=>{const d=(z1-z0)/2,zm=(z0+z1)/2,a=[x0,yy,z1],b=[x1,yy,z1],c=[x1-d,yy+h,zm],e=[x0+d,yy+h,zm],l=Math.hypot(d,h),n=[0,d/l,h/l];B.flaeche([a,b,c,e],n);B.flaeche([[x0,yy,z0],a,e],[-h/l,d/l,0]);B.flaeche([[x1,yy,z0],b,c],[h/l,d/l,0]);B.flaeche([[x0,yy,z0],[x1,yy,z0],c,e],[0,d/l,-h/l]);B.art=ART.zink;leiste(B,profil([[0,0],[.1,.12],[0,.2],[-.1,.12]]),e,c,[0,0,1],[0,1,0]);B.art=ART.ziegel}
  walm(-33,33,-14,-1.2,3.3,y);for(const s of[-1,1])walm(s*28.4-6.6,s*28.4+6.6,-12.5,-.75,3.9,y+.15)
  B.art=ART.wand;for(const x of[-19,-13.5,13.5,19,-26,26]){B.kasten(x-.55,y+1.2,-6.6,x+.55,y+4.4,-5.7,.03);B.art=ART.zier;B.kasten(x-.65,y+4.4,-6.7,x+.65,y+4.62,-5.6,.03);B.art=ART.topf;for(const d of[-.28,.28])ring(B,profil([[.13,0],[.11,.5],[.14,.52],[.14,.58],[0,.58]]),8,x+d,-6.15,0,PI*2,y+4.6);B.art=ART.wand}
  B.art=ART.pflaster;B.feld([-35,y-.05,-14],[70,0,0],[0,0,14.6],[0,1,0]);return B}
export function gaube(){ // Dachfenster der Eckpavillons, lokal wie ein Fenster (Fuß y=0)
  const B=new Bau,b=.62,h=1.95;B.art=ART.wand;B.feld([-1.15,0,0],[1.15-b,0,0],[0,2.5,0],[0,0,1]);B.feld([b,0,0],[1.15-b,0,0],[0,2.5,0],[0,0,1]);B.feld([-b,h,0],[2*b,0,0],[0,2.5-h,0],[0,0,1]);B.feld([-b,0,0],[2*b,0,0],[0,.3,0],[0,0,1])
  for(const s of[-1,1]){B.feld([s*1.15,0,-3],[0,0,3],[0,2.5,0],[s,0,0]);B.feld([s*b,.3,-.3],[0,0,.3],[0,h-.3,0],[-s,0,0])}B.feld([-b,h,-.3],[2*b,0,0],[0,0,.3],[0,-1,0])
  B.art=ART.zier;rahmen(B,profil([[0,0],[0,.06],[.15,.06],[.18,0]]),-b,.3,b,h,0,{g:-1});const g=profil([[0,0],[0,.14],[.05,.2,.02],[.1,.28,.02],[.16,.28],[.18,-.2]]);leiste(B,g,[-1.3,2.4,0],[1.3,2.4,0],[0,1,0],[0,0,1],{kappe:1})
  for(const s of[-1,1])leiste(B,g,[s*1.34,2.52,0],[0,3.22,0],[s*.46,.888,0],[0,0,1],{});B.art=ART.wand;B.flaeche([[-1.2,2.5,.05],[1.2,2.5,.05],[0,3.2,.05]],[0,0,1]);B.art=ART.zink;for(const s of[-1,1])B.flaeche([[s*1.38,2.68,.2],[0,3.42,.2],[0,3.42,-3.5],[s*1.38,2.68,-3.5]],[s*.46,.888,0])
  B.art=ART.holz;rahmen(B,profil([[0,-.04],[0,.04],[.07,.04],[.07,-.04]]),-b,.3,b,h,-.2);B.kasten(-.035,.3,-.24,.035,h,-.17,.006);B.kasten(-b,1.35,-.22,b,1.375,-.18,0)
  return B}
// Rücksprünge zwischen den Baukörpern und Mauerstreifen an den Hausecken
export function ecken(e){const B=new Bau,y=ey(e),h=e?M.F:M.EG-.76;B.art=ART.wand
  for(const s of[-1,1]){B.feld([s*22,y,0],[0,0,.5],[0,h,0],[-s,0,0]);B.feld([s*10,y,0],[0,0,.9],[0,h,0],[s,0,0]);B.feld([s>0?34:-35.3,y,.5],[1.3,0,0],[0,h,0],[0,0,1]);B.feld([s*35.3,y,-3],[0,0,3.5],[0,h,0],[s,0,0])}return B}
// ---------- Vorbau vor den drei Mittelbögen ----------
export const VB={z:4.3,x:[-6.2,-2,2,6.2]}
export function vorbau(){const B=new Bau,z=VB.z,H=4.95;B.art=ART.zier
  for(const x of VB.x){B.wo(x,0,z);B.kasten(-.42,0,-.42,.42,.22,.42,.02);ring(B,profil([[.4,.22],[.41,.3,.04],[.36,.36,.02],[.33,.4],[.345,.46,.03],[.31,.52,.02],[.31,1.6],[.262,H-.62],[.262,H-.58],[.3,H-.55,.01],[.3,H-.5],[.27,H-.48],[.27,H-.38],[.38,H-.26,.06],[.38,H-.2]],{n:2}),22);B.kasten(-.4,H-.2,-.4,.4,H,.4,.015);B.wo()}
  for(const s of[-1,1])B.kasten(s*6.2-.34,0,.88,s*6.2+.34,H,1.0,.02)
  const pl=[[-6.62,.9],[-6.62,z+.36],[6.62,z+.36],[6.62,.9]];zug(B,profil([[0,H],[0,H+.2],[.03,H+.21],[.03,H+.42],[.08,H+.46,.02],[.08,H+.5],[.3,H+.56],[.3,H+.68,.01],[.38,H+.76,.04],[.38,H+.8],[-.3,H+.82]]),pl)
  B.feld([-6.6,H,.9],[13.2,0,0],[0,0,z-.54],[0,-1,0]);B.feld([-5.8,H+.02,.9],[11.6,0,0],[0,0,z-1.3],[0,-1,0]);B.feld([-6.6,H+.8,.9],[13.2,0,0],[0,0,z-.5],[0,1,0]);B.feld([-6.2,H,z-.36],[12.4,0,0],[0,.4,0],[0,0,-1])
  // Brüstung der Terrasse darüber
  const y=H+.8;const p2=[[-6.4,1.2],[-6.4,z+.14],[6.4,z+.14],[6.4,1.2]];zug(B,profil([[-.14,0],[.14,0],[.14,.1],[-.14,.1]]),p2,y);zug(B,profil([[-.12,.8],[.12,.8],[.15,.84,.01],[.15,.92,.01],[-.15,.92]]),p2,y);for(const x of VB.x)B.kasten(x-.24,y,z-.1,x+.24,y+.98,z+.38,.02)
  // Laternen in den Jochen
  for(const x of[-4,0,4]){B.wo(x,0,2.7);B.art=ART.eisen;ring(B,profil([[.012,H-1.0],[.012,H]]),6);ring(B,profil([[.0,H-1.55],[.05,H-1.55],[.16,H-1.45],[.17,H-1.42]]),6);ring(B,profil([[.2,H-1.02],[.12,H-.95],[.03,H-.85],[0,H-.84]]),6);for(let k=0;k<6;k++){const a=k/6*2*PI;B.kasten(Math.cos(a)*.17-.008,H-1.45,Math.sin(a)*.17-.008,Math.cos(a)*.17+.008,H-1.0,Math.sin(a)*.17+.008)}B.art=ART.leuchte;ring(B,profil([[.0,H-1.42],[.13,H-1.42],[.15,H-1.03],[0,H-1.03]]),6);B.art=ART.zier;B.wo()}
  return B}
export const standBaluster2=()=>{const o=[];const y=5.75-.17;for(let x=-6.0;x<6.05;x+=.3)if(!VB.x.some(v=>Math.abs(v-x)<.34))o.push([x,y,VB.z+.14,0]);for(const s of[-1,1])for(let z=1.5;z<VB.z-.1;z+=.3)o.push([s*6.4,y,z,0]);return o}
// ---------- Terrasse, Treppe, Promenade, Ufer ----------
export const UFER={T:8.2,Py:-1.5,Kai:19,Wy:-3.1}
export function gelaende(){const B=new Bau,{T,Py,Kai,Wy}=UFER;B.art=ART.pflaster
  B.feld([-42,0,-4],[84,0,0],[0,0,T+4],[0,1,0]);B.feld([-190,Py,T-14],[380,0,0],[0,0,Kai-T+14],[0,1,0])
  B.art=ART.quader;B.feld([-42,Py,T],[33,0,0],[0,-Py-.12,0],[0,0,1]);B.feld([9,Py,T],[33,0,0],[0,-Py-.12,0],[0,0,1]);for(const s of[-1,1])B.feld([s*42,Py,-4],[0,0,T+4],[0,-Py,0],[s,0,0])
  B.art=ART.zier;for(const s of[-1,1])B.kasten(s>0?9:-42.1,-.13,T-.3,s>0?42.1:-9,.02,T+.1,.02)
  // Freitreppe
  const n=9,h=-Py/n,t=.36;for(let k=0;k<n;k++){const y=-k*h,z=T-1.2+k*t;B.kasten(-9+(k?-.0:0),y-h,z-.4,9,y,z+t,.012,'hlru')}
  for(const s of[-1,1]){B.kasten(s*9-.32,Py,T-.3,s*9+.32,.12,T+2.5,.02);B.kasten(s*9-.38,.12,T-.36,s*9+.38,.24,T+2.56,.03)}
  // Kai: Mauer und Deckplatten, unten nass
  B.art=ART.quader;B.feld([-190,Wy-.8,Kai],[380,0,0],[0,Py-Wy+.62,0],[0,0,1]);B.art=ART.zier;B.kasten(-190,Py-.2,Kai-.7,190,Py+.06,Kai+.12,.02)
  B.art=ART.wiese;for(const s of[-1,1])B.feld([s>0?12:-190,Py+.03,Kai-4.6],[178,0,0],[0,0,3.6],[0,1,0]);
  return B}
export const standBaluster3=()=>{const o=[];for(const s of[-1,1])for(let x=9.6;x<41.6;x+=.36)if((x-9)%4>.42&&(x-9)%4<3.6)o.push([s*x,-.02-.16,UFER.T-.1,0]);return o}
export function terrassenbruestung(){const B=new Bau,T=UFER.T;B.art=ART.zier;for(const s of[-1,1]){const a=s>0?9:-42,b=s>0?42:-9;B.kasten(a,.0,T-.26,b,.05,T+.06,.01);B.kasten(a,.83,T-.27,b,.97,T+.07,.025);for(let x=9;x<=41.1;x+=4)B.kasten(s*x-.28,0,T-.38,s*x+.28,1.06,T+.18,.02),B.kasten(s*x-.33,1.06,T-.43,s*x+.33,1.15,T+.23,.02)}return B}
// Terrassenmarkise über einer Achse: Tuch, Volant, zwei dünne Stützen
export function terrassendach(){const B=new Bau;B.art=ART.markise;const b=1.94,y1=4.55,y0=3.35,z0=.12,z1=3.9,l=Math.hypot(y1-y0,z1-z0),N=[0,(z1-z0)/l,(y1-y0)/l]
  const st=B.p.length/3;for(let r=0;r<=6;r++)for(let s=0;s<=10;s++){const v=r/6,u=s/10,dh=-.09*Math.sin(PI*v)*(1-.0*u);B.pkt(-b+2*b*u,y1+(y0-y1)*v+dh,z0+(z1-z0)*v,0,N[1],N[2]+.1*Math.cos(PI*v))}B.netz(st,7,11);const s2=B.p.length/3;for(let r=0;r<=6;r++)for(const u of[0,1]){const v=r/6;B.pkt(-b+2*b*u,y1+(y0-y1)*v-.09*Math.sin(PI*v)-.015,z0+(z1-z0)*v,0,-N[1],-N[2])}B.netz(s2,7,2)
  const k=13,d=2*b/k;for(let i=0;i<k;i++){const x=-b+i*d,p=[];for(let j=0;j<=6;j++){const a=PI*j/6;p.push([x+d/2-Math.cos(a)*d/2,y0-.24-Math.sin(a)*.09,z1+.004])}B.flaeche([[x,y0,z1+.004],...p,[x+d,y0,z1+.004]],[0,.1,1])}
  B.art=ART.eisen;for(const s of[-1,1]){ring(B,profil([[.03,0],[.022,y0]]),7,s*1.94,z1-.06);}B.kasten(-b,y0-.02,z1-.06,b,y0+.02,z1-.02);return B}
export function tisch(){const B=new Bau;B.art=ART.tuch;ring(B,profil([[0,.76],[.42,.76,.02],[.45,.5],[.47,.22]].reverse().map(q=>q)),14);B.art=ART.leuchte;B.kasten(-.035,.77,-.035,.035,.9,.035,.01)
  for(const w of[.5,.5+PI]){B.wo(Math.cos(w)*.78,0,Math.sin(w)*.78,-w-PI/2);B.art=ART.holz;for(const a of[-1,1])for(const c of[-1,1])B.kasten(a*.19-.012,0,c*.19-.012,a*.19+.012,c<0?.92:.45,c*.19+.012);B.kasten(-.21,.43,-.21,.21,.47,.21,.01);for(const y of[.62,.76,.88])B.kasten(-.2,y,-.2,.2,y+.05,-.18,.004);B.wo()}return B}
export function kuebel(){const B=new Bau;B.art=ART.topf;B.kasten(-.34,0,-.34,.34,.08,.34,.01);B.kasten(-.31,.08,-.31,.31,.6,.31,.015);B.kasten(-.36,.6,-.36,.36,.7,.36,.02);B.art=ART.wiese;B.feld([-.32,.66,-.32],[.64,0,0],[0,0,.64],[0,1,0]);B.art=ART.rinde;ring(B,profil([[.045,.6],[.035,2.0]]),7);return B}
export function laterne(){const B=new Bau;B.art=ART.eisen;ring(B,profil([[.0,0],[.2,0],[.2,.1],[.12,.2,.03],[.1,.7,.03],[.05,.8,.02],[.04,2.7],[.07,2.76],[.03,2.84],[.03,2.95]],{n:1}),10);ring(B,profil([[.02,2.95],[.1,3.0],[.13,3.03]]),6);ring(B,profil([[.2,3.46],[.08,3.6],[.03,3.72],[0,3.74]]),6);for(let k=0;k<6;k++){const a=k/6*2*PI;leiste(B,profil([[-.01,-.01],[-.01,.01],[.01,.01],[.01,-.01]]),[Math.cos(a)*.13,3.03,Math.sin(a)*.13],[Math.cos(a)*.19,3.46,Math.sin(a)*.19],[Math.cos(a),0,Math.sin(a)],[-Math.sin(a),0,Math.cos(a)])}B.art=ART.leuchte;ring(B,profil([[0,3.04],[.11,3.04],[.17,3.45],[0,3.45]]),6);return B}
export function stamm(){const B=new Bau;B.art=ART.rinde;const st=B.p.length/3,R=[[.42,0],[.3,.5],[.26,2],[.24,4],[.2,6],[.12,9],[.03,12]];for(const[r,y]of R)for(let k=0;k<=9;k++){const a=k/9*2*PI,q=r*(1+.12*Math.sin(3*a+y));B.pkt(Math.cos(a)*q+Math.sin(y*.5)*.2,y,Math.sin(a)*q,Math.cos(a),.05,Math.sin(a))}B.netz(st,R.length,10)
  for(let k=0;k<9;k++){const w=k*2.4,y=4+k*.7,l=3.2-k*.15,e=[Math.cos(w)*l,y+2.2,Math.sin(w)*l];leiste(B,profil([[-.07,-.07],[-.07,.07],[.07,.07],[.07,-.07]]),[0,y,0],e,[-Math.sin(w),0,Math.cos(w)],[0,1,0])}return B}
// Laub aus Blattkarten: Ballen b=[x,y,z,rx,ry,rz,Anzahl], Kartengröße g
export function laub(ballen,g,seed=1){const o={p:[],n:[],u:[],i:[],bl:[]};let k=0;for(const[x,y,z,rx,ry,rz,n]of ballen)for(let j=0;j<n;j++,k++){const a=zufall(k,seed)*2*PI,h=1-2*zufall(k,seed,2),q=Math.sqrt(1-h*h),r=.62+.42*Math.pow(zufall(k,seed,3),.6),N=[q*Math.cos(a),h,q*Math.sin(a)],P=[x+N[0]*rx*r,y+N[1]*ry*r,z+N[2]*rz*r]
    let v=[zufall(k,seed,4)-.5+N[0]*.7,zufall(k,seed,5)-.5+N[1]*.7,zufall(k,seed,6)-.5+N[2]*.7+.35],l=Math.hypot(...v);v=v.map(q=>q/l);let t=[v[2],0,-v[0]],m=Math.hypot(...t)||1;t=t.map(q=>q/m);const b=[v[1]*t[2]-v[2]*t[1],v[2]*t[0]-v[0]*t[2],v[0]*t[1]-v[1]*t[0]],w=zufall(k,seed,7)*6.28,c=Math.cos(w),s=Math.sin(w),gg=g*(.7+.6*zufall(k,seed,8)),st=o.p.length/3
    const N2=[N[0]*.8+v[0]*.35,N[1]*.8+v[1]*.35+.12,N[2]*.8+v[2]*.35],nl=Math.hypot(...N2);for(const[U,V]of[[-1,-1],[1,-1],[-1,1],[1,1]]){const p=U*c-V*s,q2=U*s+V*c;for(let d=0;d<3;d++)o.p.push(P[d]+(t[d]*p+b[d]*q2)*gg/2);o.n.push(...N2.map(q=>q/nl));o.u.push(U*.5+.5,V*.5+.5);o.bl.push(Math.round(127*Math.min(1,Math.max(0,(r-.62)/.42*.7+.3*(h*.5+.5)))),Math.round(255*zufall(k,seed,9)))}
    o.i.push(st,st+1,st+2,st+1,st+3,st+2)}return o}
export function laubkern(ballen){const B=new Bau;B.art=ART.kern;for(const[x,y,z,a,b,c]of ballen)kugel(B,x,y,z,a*.74,b*.74,c*.74,10,7);return B}
// Rohbau im Schnitt: Rückwand, Außenwände, Dachgeschossdecke, Decke über dem Erdgeschoss
export function rohbau(){const B=new Bau;B.art=16;const o=26.3;B.kasten(-35.3,5.35,-6.4,-34,o+.15,-.5,0);B.kasten(34,5.35,-6.4,35.3,o+.15,-.5,0);B.kasten(-35.3,o-.02,-6.4,35.3,o+1.15,-.5,0);B.kasten(-34,5.3,-6.4,34,5.775,-.51,0);B.kasten(-34,5.8,-6.4,34,o,-6.05,0);return B}
// Fenstertunnel vom Rahmen bis zur Zimmerkante
export function leibung(){const B=new Bau;B.art=1;const x=.76,y0=.09,y1=2.96,a=-.42,b=-.52;B.feld([-x,y0,b],[2*x,0,0],[0,0,a-b],[0,1,0]);B.feld([-x,y1,b],[2*x,0,0],[0,0,a-b],[0,-1,0]);B.feld([-x,y0,b],[0,0,a-b],[0,y1-y0,0],[1,0,0]);B.feld([x,y0,b],[0,0,a-b],[0,y1-y0,0],[-1,0,0])
  // Zimmerseite der Außenwand rund um das Fenster
  return B}

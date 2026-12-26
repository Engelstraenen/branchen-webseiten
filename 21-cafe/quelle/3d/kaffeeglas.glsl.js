// Glas, Espresso, Crema und Strahl: Strahlenverfolgung durch echte Wandstärken.
// Alle Maße in Zentimetern, y = 0 ist das Abtropfgitter.
import { HINTERGRUND } from './hintergrund.glsl.js';

export const GLAS = { radius: 4.3, hoehe: 4.9, boden: 1.25, auslauf: 6.8 };

export const KAFFEEGLAS = /* glsl */`
precision highp float;
uniform sampler2D tBild, tTiefe, tRausch;
uniform samplerCube tUm;
uniform mat4 uVP;
uniform vec3 uKam;
uniform vec2 uFlaeche;
uniform float uNah,uFern,uZeit,uPegel,uCrema,uStrom,uEnde,uHell,uTropfY,uTropfR,uHals,uZug,uHaenger,uBeschlag,uPix,uTisch;
varying vec3 vOrt;
${HINTERGRUND}
const float RO=4.3, HG=4.9, BO=1.25, WA=.48, AUS=6.8, ECKE=1.9;
const float ETA=1.5;

float smin(float a,float b,float k){ float h=max(k-abs(a-b),0.)/k; return min(a,b)-h*h*k*.25; }
float aussenR(float y){ return RO-.30+.06*y; }
float innenR(float y){ return aussenR(y)-WA; }
// tatsächlicher Innenradius auf Höhe y, mit runder Bodenecke
float innenY(float y){ float h=max(BO+ECKE-y,0.); return innenR(y)-ECKE+sqrt(max(ECKE*ECKE-h*h,0.)); }
float innen(vec2 q){ vec2 b=vec2(q.x-innenR(q.y)+ECKE,BO-q.y+ECKE); return length(max(b,0.))+min(max(b.x,b.y),0.)-ECKE; }
float sdGlas(vec2 q){
  vec2 a=vec2(q.x-aussenR(q.y)+.42,abs(q.y-HG*.5)-HG*.5+.42);
  float o=length(max(a,0.))+min(max(a.x,a.y),0.)-.42;
  o=max(o,.10-.10*smoothstep(0.,3.2,q.x)-q.y);
  float i=-innen(q);
  float h=max(.30-abs(o-i),0.)/.30;
  return max(o,i)+h*h*.075;
}
vec2 rz(vec3 p){ return vec2(length(p.xz),p.y); }
vec3 nGlas(vec3 p){
  vec2 q=rz(p); const float e=.006;
  float gx=sdGlas(q+vec2(e,0.))-sdGlas(q-vec2(e,0.));
  float gy=sdGlas(q+vec2(0.,e))-sdGlas(q-vec2(0.,e));
  vec2 r=p.xz/max(q.x,1e-4);
  return normalize(vec3(gx*r.x,gy,gx*r.y));
}
float fres(float c,float n1,float n2){ float f=(n1-n2)/(n1+n2); f*=f; return f+(1.-f)*pow(1.-clamp(c,0.,1.),5.); }
vec3 um(vec3 d,float l){ return min(textureLod(tUm,d,l).rgb,vec3(9.)); }
vec3 licht(vec3 n){ return textureLod(tUm,n,6.).rgb; }

// Abtropfgitter, wie es durch den Glasboden erscheint
vec3 gitter(vec3 q){
  float b=abs(fract(q.x/.82)-.5)*2.; float st=smoothstep(.75,.28,b);
  vec3 c=mix(vec3(.050,.045,.041),vec3(.125,.116,.108)*(.7+.6*pow(1.-b,2.)),st);
  float r=length(q.xz); c*=mix(.42,1.,smoothstep(2.6,5.2,r));
  return c+vec3(.16,.058,.012)*exp(-dot(q.xz-vec2(1.2,-.8),q.xz-vec2(1.2,-.8))*.16)*(.3+.7*st);
}
vec3 hinten(vec3 p,vec3 d){
  vec3 q;
  if(uTisch>.5&&d.y<-.02){ vec3 g=p+d*((p.y+.05)/-d.y); if(length(g.xz)<9.&&g.z<6.) return gitter(g); }
  if(d.y<-.02){ float t=(p.y+.02)/-d.y; q=p+d*min(t,24.); } else q=p+d*24.;
  vec4 s=uVP*vec4(q,1.);
  vec2 u=s.xy/s.w*.5+.5;
  vec3 e=um(d,1.);
  if(s.w<=0.) return e;
  vec2 r=smoothstep(vec2(-.02),vec2(.05),u)*smoothstep(vec2(-.02),vec2(.05),1.-u);
  return mix(e,textureLod(tBild,clamp(u,.002,.998),0.).rgb,r.x*r.y);
}

// ---- Strahl -------------------------------------------------------------
float sdStrahl(vec3 p){
  float s=max(AUS-p.y,0.);
  float d=9.;
  if(uStrom>.01){
    float e=exp(-s*1.30);
    float spitz=smoothstep(-.05,1.7,p.y-uEnde); // solange der Strahl kurz ist, läuft er spitz zu
    float auf=.50*e*spitz;
    vec2 w=vec2(sin(s*1.1-uZeit*2.1),cos(s*.9-uZeit*1.7))*.018*smoothstep(1.,5.,s);
    float dick=(mix(.125,.215,e)-.030*smoothstep(1.,4.5,s))*mix(.55,1.,uStrom)*mix(.62,1.,smoothstep(.1,1.5,p.y-uEnde));
    for(int i=0;i<3;i++){
      float a=float(i)*2.094+.55+s*.42+.10*sin(uZeit*.8+float(i)*2.);
      vec2 c=auf*vec2(cos(a),sin(a)*.8)+w;
      d=smin(d,length(p.xz-c)-dick*(i==1?.84:1.),.10+.22*e);
    }
    // dünne Haut zwischen den Strängen, direkt unter dem Auslauf
    float haut=abs(length((p.xz-w)*vec2(1.,1.25))-auf)-.030*smoothstep(1.7,.2,s);
    d=smin(d,haut+.12*smoothstep(1.0,1.9,s),.16);
    d-=.13*exp(-max(p.y-uPegel,0.)*7.)*step(uEnde,uPegel); // Fuß des Strahls auf der Crema
    d-=.010*sin(s*4.2-uZeit*13.)*smoothstep(.8,2.4,s)+.006*sin(s*9.-uZeit*21.+atan(p.z,p.x)*2.)*(1.-e);
    // unteres Ende mit Tropfen, solange der Strahl noch wächst
    d=-smin(-d,p.y-uEnde-.06,.24);
    vec3 k=p-vec3(w.x,uEnde+.10,w.y);
    k.y*=1.-.38*smoothstep(-.05,.25,k.y);
    d=smin(d,length(k)-.23,.20);
  }
  // Kaffee, der sich in der Öffnung sammelt: flache Kuppe, nie breiter als die Öffnung
  if(uHaenger>.01){
    vec3 r=vec3(.46,.09+.09*uHaenger,.46), k=p-vec3(0.,AUS+.07,0.);
    float k0=length(k/r), k1=length(k/(r*r));
    d=smin(d,k0*(k0-1.)/max(k1,.001),.10);
  }
  // Tropfen: derselbe Körper hängt, schnürt sich ein, reißt ab und fällt. Größe bleibt gleich (4,6 mm)
  if(uTropfR>.01){
    vec3 k=p-vec3(0.,uTropfY,0.); k.y*=1.-.30*uZug*smoothstep(-.05,.25,k.y);
    float t=length(k)-uTropfR;
    if(uHals>.004){
      float oben=AUS+.04, m=clamp((p.y-uTropfY)/max(oben-uTropfY,.01),0.,1.);
      float r=uHals*(1.+.9*pow(m,3.)+.7*pow(1.-m,3.));
      vec3 c=vec3(p.x,p.y-clamp(p.y,uTropfY,oben),p.z);
      t=smin(t,length(c)-r,.14);
      d=smin(d,t,.16);
    } else d=min(d,t);
  }
  return d;
}
vec4 strahl(vec3 ro,vec3 rd,float tM){
  float A=dot(rd.xz,rd.xz),B=dot(ro.xz,rd.xz),C=dot(ro.xz,ro.xz)-.92*.92;
  float D=B*B-A*C; if(D<0.||A<1e-6) return vec4(0.);
  D=sqrt(D); float t=max((-B-D)/A,0.), t1=min((-B+D)/A,tM); if(t1<=t) return vec4(0.);
  float ya=ro.y+rd.y*t, yb=ro.y+rd.y*t1; if(min(ya,yb)>AUS+.16||max(ya,yb)<uPegel-.02) return vec4(0.);
  float px=uPix*(t+length(ro-uKam)), nah=9.,tn=t; bool tr=false;
  for(int i=0;i<SCHRITTE_S;i++){
    vec3 p=ro+rd*t; float d=sdStrahl(p);
    if(p.y>AUS+.16) d=max(d,.05);
    if(d<nah){ nah=d; tn=t; }
    if(d<.0025){ tr=true; break; }
    t+=max(d*.82,.004); if(t>t1) break;
  }
  float deck=tr?1.:1.-smoothstep(0.,px*1.3,nah);
  if(deck<=0.) return vec4(0.);
  if(!tr) t=tn;
  vec3 p=ro+rd*t;
  // Tiefenvergleich mit der Maschine
  vec4 s=uVP*vec4(p,1.); vec2 u=s.xy/s.w*.5+.5;
  float z=textureLod(tTiefe,u,0.).r; float vz=uNah*uFern/(uFern-z*(uFern-uNah));
  if(vz<s.w-.05) return vec4(0.);
  vec2 h=vec2(.012,0.); float d0=sdStrahl(p);
  vec3 n=normalize(vec3(sdStrahl(p+h.xyy)-d0,sdStrahl(p+h.yxy)-d0,sdStrahl(p+h.yyx)-d0));
  if(!tr) n=normalize(n-rd*dot(n,rd));
  // Weg durch die Flüssigkeit
  vec3 ri=refract(rd,n,1./1.34); float w=.02;
  for(int i=0;i<9;i++){ float d=sdStrahl(p+ri*w); if(d>0.) break; w+=max(-d*1.1,.022); }
  float oben=exp(-(AUS-p.y)*.95);
  w=clamp(w,.085+.13*oben,.9);
  float frueh=smoothstep(.75,.12,uPegel-BO); // die ersten Tropfen sind fast schwarz
  float dicht=mix(1.55,.60,uHell)*(1.+1.5*oben)*mix(2.0,1.,uStrom)*(1.+1.6*frueh);
  vec3 T=exp(-w*dicht*vec3(1.0,2.75,9.));
  vec3 heck=hinten(p+ri*w,normalize(mix(ri,rd,.35)));
  heck=max(heck,.75*licht(-n));
  vec3 streu=mix(vec3(.285,.108,.016),vec3(.47,.235,.058),uHell)*mix(1.,.24,oben*(1.-.4*uHell))*mix(1.,.38,frueh);
  vec3 L=licht(normalize(n+vec3(0.,.25,0.)))*.62+um(-rd+n*.3,5.)*.18;
  vec3 c=heck*T*1.05+streu*L*(1.-exp(-w*dicht*5.));
  float F=fres(dot(n,-rd),1.,1.36);
  c=mix(c,um(reflect(rd,n),.8),F*.70);
  return vec4(c*deck,deck);
}

// ---- Crema und Espresso --------------------------------------------------
vec3 cremaFarbe(float n,float m){
  vec3 a=lin(vec3(.500,.335,.200)),b=lin(vec3(.665,.485,.310)),c=lin(vec3(.800,.655,.475));
  vec3 k=mix(a,b,smoothstep(.22,.56,n)); k=mix(k,c,smoothstep(.55,.88,n)*.65);
  return mix(k,k*vec3(1.13,1.12,1.10),uHell)*mix(.88,1.08,m);
}
vec3 cremaOben(vec3 p,vec3 rd){
  float r=length(p.xz), R=innenY(uPegel);
  float dreh=.10*uZeit*exp(-r*.6)+1.1*exp(-r*.9);
  mat2 M=mat2(cos(dreh),-sin(dreh),sin(dreh),cos(dreh)); vec2 q=M*p.xz;
  vec4 a=texture(tRausch,q*.055), b=texture(tRausch,q*.17+a.rg*.10), bl=texture(tRausch,q*.23), b2=texture(tRausch,q*.55+.3);
  float n=.10+a.r*.40+b.g*.52; n=mix(n,b.a+.06,.28);
  float wel=sin(r*9.-uZeit*8.)*exp(-r*1.35)*uStrom;
  n+=.12*wel+.42*exp(-r*r*2.4)*uStrom*(.4+.6*uHell);
  float rand=smoothstep(R-.42,R-.02,r);
  n=mix(n,.80,rand*.45);
  vec3 c=cremaFarbe(n,b.r);
  float ring=smoothstep(.16,.0,abs(bl.b-.92))*mix(.10,.55,rand);
  float loch=smoothstep(.75,.35,bl.b)*mix(.10,.45,rand)+smoothstep(.7,.3,b2.b)*.10;
  c*=1.-.34*loch; c+=c*ring*.16;
  vec3 N=normalize(vec3((b.r-.5)*.16+wel*.22*p.x/max(r,.05),1.,(b.g-.5)*.16+wel*.22*p.z/max(r,.05)));
  float ao=mix(1.,.62,smoothstep(R-.7,R,r))*mix(.74,1.,smoothstep(.12,.55,r));
  vec3 col=c*licht(N)*ao*1.08;
  float F=fres(dot(N,-rd),1.,1.33);
  return mix(col,um(reflect(rd,N),3.4),F*.42);
}
vec3 innenleben(vec3 p,vec3 rd,vec3 n){
  // p liegt an der Innenwand, n zeigt nach außen
  float az=atan(p.x,p.z), tief=uPegel-p.y;
  vec2 u=vec2(az*3.3,p.y);
  vec4 a=texture(tRausch,vec2(u.x*.060,u.y*.09-uZeit*.004)), b=texture(tRausch,u*.19+.2), k=texture(tRausch,u*.30), k2=texture(tRausch,u*.75+.4);
  float unten=uCrema*(.86+.55*(a.r-.5)+.30*(b.g-.5));
  float s=tief-unten;
  // Schlieren: feiner Schaum sinkt und steigt an der Grenze
  float schl=texture(tRausch,vec2(u.x*.21,u.y*.035-uZeit*.010)).g;
  float g=smoothstep(-.10,.16+.40*schl,s);
  float hoch=clamp(tief/max(uCrema,.05),0.,1.);
  float nn=mix(.80,.34,hoch)+.55*(b.r-.5)+.25*(a.g-.5);
  vec3 cr=cremaFarbe(nn,b.a);
  float ring=smoothstep(.17,.0,abs(k.b-.90)), loch=smoothstep(.80,.30,k.b);
  float ob=exp(-tief*3.2);
  cr*=1.-(.08+.26*ob)*loch-.10*smoothstep(.7,.3,k2.b); cr+=cr*ring*(.03+.12*ob);
  vec3 L=licht(normalize(n+vec3(0.,.22,0.)))*.95;
  cr*=L*(1.+.16*exp(-tief*9.));
  // Espresso: Weg bis zur gegenüberliegenden Wand
  float A=dot(rd.xz,rd.xz), t=max(-2.*dot(p.xz,rd.xz)/max(A,1e-4),0.);
  if(rd.y<0.) t=min(t,(p.y-BO)/-rd.y); else t=min(t,(uPegel-uCrema-p.y)/max(rd.y,1e-3));
  t=max(t,0.);
  vec3 T=exp(-t*vec3(1.35,3.9,10.));
  vec3 es=lin(vec3(.205,.092,.045))*L*(.85+.5*(b.r-.5)*exp(-max(s,0.)*2.))+hinten(p+rd*t,rd)*T*.9;
  es+=lin(vec3(.52,.24,.08))*L*.16*exp(-max(s,0.)*3.5);
  return mix(cr,es,g);
}

float lauf(vec3 p,vec3 rd,float vz,float tM){
  float t=0.,d=1.;
  for(int i=0;i<SCHRITTE_G;i++){ d=vz*sdGlas(rz(p+rd*t)); if(d<.0018) return t; t+=max(d*.97,.0035); if(t>tM) return -1.; }
  return d<(vz<0.?.05:.008)?t:-1.;
}
vec4 spur(vec3 ort){
  vec3 rd=normalize(ort-uKam), p=ort, thr=vec3(1.), col=vec3(0.);
  int m=0; bool getroffen=false;
  for(int i=0;i<GRENZEN;i++){
    if(m==0){
      float tS=1e4;
      if(rd.y<0.&&p.y>uPegel&&uPegel>BO+.01){ float t=(uPegel-p.y)/rd.y; vec3 s=p+rd*t; if(length(s.xz)<innenY(uPegel)+.01) tS=t; }
      // Ausgang aus dem Hüllzylinder
      float A=dot(rd.xz,rd.xz),B=dot(p.xz,rd.xz),C=dot(p.xz,p.xz)-4.60*4.60;
      float tM=(-B+sqrt(max(B*B-A*C,0.)))/max(A,1e-5);
      if(abs(rd.y)>1e-4) tM=min(tM,((rd.y>0.?7.05:-.02)-p.y)/rd.y);
      float tG=(rd.y>0.&&p.y>HG)?-1.:lauf(p,rd,1.,min(tM,tS));
      float t=tG>=0.?tG:min(tS,tM);
      vec4 st=strahl(p,rd,t);
      col+=thr*st.rgb; thr*=1.-st.a; if(st.a>0.) getroffen=true;
      if(thr.x<.01) break;
      if(tG>=0.){
        getroffen=true; p+=rd*tG; vec3 n=nGlas(p);
        float F=fres(dot(n,-rd),1.,ETA);
        col+=thr*F*um(reflect(rd,n),i>2?3.:1.3); thr*=1.-F;
        rd=refract(rd,n,1./ETA); p-=n*.006; m=1;
      } else if(tS<tM){
        p+=rd*tS; col+=thr*mix(hinten(p,rd),cremaOben(p,rd),i>0?1.-.92*smoothstep(1.7,2.5,ort.y-uPegel):1.); thr=vec3(0.); getroffen=true; break;
      } else {
        if(!getroffen) return vec4(0.);
        if(i==0) col+=thr*textureLod(tBild,gl_FragCoord.xy/uFlaeche,0.).rgb;
        else col+=thr*hinten(p+rd*max(tM,0.),rd);
        thr=vec3(0.); break;
      }
    } else {
      float t=max(lauf(p,rd,-1.,11.),0.); p+=rd*t;
      thr*=exp(-t*vec3(.062,.036,.044));
      vec2 q=rz(p); vec3 n=nGlas(p);
      bool drin=innen(q)<.03&&q.y<HG-.12;
      if(drin&&p.y<uPegel){
        vec3 rl=refract(rd,-n,ETA/1.34); if(dot(rl,rl)<.1) rl=rd;
        col+=thr*innenleben(p,rl,vec3(-n.x,n.y,-n.z)); thr=vec3(0.); break;
      }
      if(drin){
        // Beschlag über dem heißen Kaffee
        float az=atan(p.x,p.z); vec4 a=texture(tRausch,vec2(az*.16,p.y*.075)), f=texture(tRausch,vec2(az*3.6,p.y)*.42);
        float hb=uBeschlag*smoothstep(2.4,.1,p.y-uPegel)*smoothstep(.34,.80,a.r+.25*exp(-(p.y-uPegel)));
        hb*=.62+.30*f.a;
        hb=clamp(hb*.62,0.,.26)*(i<3?1.:.5);
        col+=thr*hb*licht(-n)*vec3(.80,.78,.76); thr*=1.-hb;
      }
      vec3 r=refract(rd,-n,ETA);
      if(dot(r,r)<.1){ rd=reflect(rd,n); p-=n*.006; }
      else { float F=fres(dot(r,n),1.,ETA); vec3 rr=reflect(rd,n); col+=thr*F*um(rr,i>2?3.5:1.6)*.8; thr*=1.-F; rd=r; p+=n*.006; m=0; }
    }
  }
  if(!getroffen) return vec4(0.);
  col+=thr*um(rd,4.);
  return vec4(min(col,vec3(12.)),1.);
}
void main(){
  vec3 dx=dFdx(vOrt),dy=dFdy(vOrt);
  // zweiter Strahl nur dort, wo Nachbarpixel stark abweichen: Glaskanten, Spiegelungen, Strahlrand
  vec4 a=spur(vOrt); vec3 k=a.rgb/(1.+a.rgb); float u=max(fwidth(k.g),fwidth(k.r))+fwidth(a.a);
  if(u>KANTE){
    vec4 b=spur(vOrt+dx*.42+dy*.36); vec3 h=textureLod(tBild,gl_FragCoord.xy/uFlaeche,0.).rgb;
    if(a.a+b.a<.5) discard;
    // helle Ausreißer gedämpft mitteln, sonst funkelt die Kante
    vec3 A=a.a>.5?a.rgb:h, B=b.a>.5?b.rgb:h; float wa=1./(1.+max(A.r,A.g)), wb=1./(1.+max(B.r,B.g));
    gl_FragColor=vec4((A*wa+B*wb)/(wa+wb),1.);
  } else { if(a.a<.5) discard; gl_FragColor=vec4(a.rgb,1.); }
}`;

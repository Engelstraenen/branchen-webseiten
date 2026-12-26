import{A as ce,B as J,E as ye,F as x,H as Oe,J as Ie,K as we,L as Le,N as ee,P as _e,Q as Ze,S as L,T as We,U as te,V as ae,W as be,X as Ve,a as De,b as Ge,ba as Ye,c as Q,ca as T,da as g,ea as A,fa as je,ga as re,ha as $e,ja as _,k as Ue,ka as Qe,l as xe,n as He,o as Ne,r as ge,t as X,w as Ke,y as I,z as C}from"./drei-NNCMUZWW.js";var Z=`
vec3 lin(vec3 c){ return pow(c,vec3(2.2)); }
float feld(float x,float a,float b,float w){ return smoothstep(a-w,a+w,x)*(1.-smoothstep(b-w,b+w,x)); }
uniform float uDreh;
vec3 gastraum(vec3 d){
  float az=atan(d.x,-d.z)+uDreh, el=asin(clamp(d.y,-1.,1.));
  // links k\xFChl, rechts w\xE4rmer und heller
  vec3 c=mix(lin(vec3(.268,.277,.280)),lin(vec3(.455,.432,.420)),smoothstep(-.42,.10,az));
  c=mix(c,lin(vec3(.262,.288,.304)),.65*smoothstep(-.02,-.22,el)*smoothstep(-.12,-.42,az));
  // dunkler Maschinenk\xF6rper, schr\xE4g angeschnitten
  float kante=-.300+.42*max(-el-.02,0.);
  c=mix(c,lin(vec3(.172,.156,.150)),.84*feld(az,kante,-.085-.10*smoothstep(-.02,-.16,el),.066)*smoothstep(-.185,-.03,el));
  c=mix(c,lin(vec3(.170,.155,.150)),.70*smoothstep(.10,.17,el)*smoothstep(-.33,-.20,az));
  // Fensterschein auf der R\xFCckwand
  c+=vec3(.120,.106,.100)*feld(az,-.105,-.030,.034)*feld(el,-.115,.055,.045);
  c+=vec3(.060,.055,.052)*feld(az,.085,.30,.05)*feld(el,-.20,.10,.06);
  c+=vec3(.030,.028,.027)*feld(az,-.150,-.115,.018)*smoothstep(-.02,-.12,el);
  return c;
}`;var W={radius:4.3,hoehe:4.9,boden:1.25,auslauf:6.8},Xe=`
precision highp float;
uniform sampler2D tBild, tTiefe, tRausch;
uniform samplerCube tUm;
uniform mat4 uVP;
uniform vec3 uKam;
uniform vec2 uFlaeche;
uniform float uNah,uFern,uZeit,uPegel,uCrema,uStrom,uEnde,uHell,uTropfY,uTropfR,uHals,uZug,uHaenger,uBeschlag,uPix,uTisch;
varying vec3 vOrt;
${Z}
const float RO=4.3, HG=4.9, BO=1.25, WA=.48, AUS=6.8, ECKE=1.9;
const float ETA=1.5;

float smin(float a,float b,float k){ float h=max(k-abs(a-b),0.)/k; return min(a,b)-h*h*k*.25; }
float aussenR(float y){ return RO-.30+.06*y; }
float innenR(float y){ return aussenR(y)-WA; }
// tats\xE4chlicher Innenradius auf H\xF6he y, mit runder Bodenecke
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
    float spitz=smoothstep(-.05,1.7,p.y-uEnde); // solange der Strahl kurz ist, l\xE4uft er spitz zu
    float auf=.50*e*spitz;
    vec2 w=vec2(sin(s*1.1-uZeit*2.1),cos(s*.9-uZeit*1.7))*.018*smoothstep(1.,5.,s);
    float dick=(mix(.125,.215,e)-.030*smoothstep(1.,4.5,s))*mix(.55,1.,uStrom)*mix(.62,1.,smoothstep(.1,1.5,p.y-uEnde));
    for(int i=0;i<3;i++){
      float a=float(i)*2.094+.55+s*.42+.10*sin(uZeit*.8+float(i)*2.);
      vec2 c=auf*vec2(cos(a),sin(a)*.8)+w;
      d=smin(d,length(p.xz-c)-dick*(i==1?.84:1.),.10+.22*e);
    }
    // d\xFCnne Haut zwischen den Str\xE4ngen, direkt unter dem Auslauf
    float haut=abs(length((p.xz-w)*vec2(1.,1.25))-auf)-.030*smoothstep(1.7,.2,s);
    d=smin(d,haut+.12*smoothstep(1.0,1.9,s),.16);
    d-=.13*exp(-max(p.y-uPegel,0.)*7.)*step(uEnde,uPegel); // Fu\xDF des Strahls auf der Crema
    d-=.010*sin(s*4.2-uZeit*13.)*smoothstep(.8,2.4,s)+.006*sin(s*9.-uZeit*21.+atan(p.z,p.x)*2.)*(1.-e);
    // unteres Ende mit Tropfen, solange der Strahl noch w\xE4chst
    d=-smin(-d,p.y-uEnde-.06,.24);
    vec3 k=p-vec3(w.x,uEnde+.10,w.y);
    k.y*=1.-.38*smoothstep(-.05,.25,k.y);
    d=smin(d,length(k)-.23,.20);
  }
  // Kaffee, der sich in der \xD6ffnung sammelt: flache Kuppe, nie breiter als die \xD6ffnung
  if(uHaenger>.01){
    vec3 r=vec3(.46,.09+.09*uHaenger,.46), k=p-vec3(0.,AUS+.07,0.);
    float k0=length(k/r), k1=length(k/(r*r));
    d=smin(d,k0*(k0-1.)/max(k1,.001),.10);
  }
  // Tropfen: derselbe K\xF6rper h\xE4ngt, schn\xFCrt sich ein, rei\xDFt ab und f\xE4llt. Gr\xF6\xDFe bleibt gleich (4,6 mm)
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
  // Weg durch die Fl\xFCssigkeit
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
  // p liegt an der Innenwand, n zeigt nach au\xDFen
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
  // Espresso: Weg bis zur gegen\xFCberliegenden Wand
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
      // Ausgang aus dem H\xFCllzylinder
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
        // Beschlag \xFCber dem hei\xDFen Kaffee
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
    // helle Ausrei\xDFer ged\xE4mpft mitteln, sonst funkelt die Kante
    vec3 A=a.a>.5?a.rgb:h, B=b.a>.5?b.rgb:h; float wa=1./(1.+max(A.r,A.g)), wb=1./(1.+max(B.r,B.g));
    gl_FragColor=vec4((A*wa+B*wb)/(wa+wb),1.);
  } else { if(a.a<.5) discard; gl_FragColor=vec4(a.rgb,1.); }
}`;function Je(n,v,l,i){let t=new _e,a=n/2-i,d=v/2-i;t.absarc(a,d,i,0,Math.PI/2),t.absarc(-a,d,i,Math.PI/2,Math.PI),t.absarc(-a,-d,i,Math.PI,Math.PI*1.5),t.absarc(a,-d,i,Math.PI*1.5,Math.PI*2);let f=.35,h=new Ze(t,{depth:l-2*f,bevelEnabled:!0,bevelSize:f,bevelThickness:f,bevelSegments:6,curveSegments:10,bevelOffset:-f});return h.translate(0,0,-l/2+f),h}function et(n,v){let l=n?88:160,i=(p,P=15921132)=>{let S=new ae({color:P,metalness:1,roughness:p});return S.onBeforeCompile=y=>{y.uniforms.tRausch={value:v},y.vertexShader=y.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position;`),y.fragmentShader=y.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vO; uniform sampler2D tRausch;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
          vec2 wz=vec2(atan(vO.x,vO.z)*1.4,vO.y*.5);
          float wi=texture2D(tRausch,wz*vec2(.35,.9)).r;
          roughnessFactor=clamp(roughnessFactor+.10*smoothstep(.52,.80,wi)+.05*texture2D(tRausch,wz*2.3).a*wi,.0,1.);`)},S},t={},a=new C;t.auslauf=new C;let d=new x(_([[.7,7.9],[.7,6.94,.06],[.8,6.8,.07],[.93,6.8,.09],[.985,7.02,.1],[.965,7.7,.06],[1.055,7.78,.07],[1.055,7.93,.07],[.93,8,.05],[.86,8.02]],l),i(.035));d.material.side=Q,t.auslauf.add(d),t.schale=new C;let f=new x(_([[.8,7.95],[.8,8.1,.06],[1.02,8.4,.25],[2.7,8.58,.55],[3.02,9.05,.3],[3.1,9.86,.06],[3.34,9.92,.1],[3.38,10.42,.1],[3.12,10.48]],l,12),i(.05));f.material.side=Q,t.schale.add(f),t.gruppe=new C;let h=new x(new ee(3.22,3.12,.34,l,1,!0),new ae({color:1380879,roughness:.7,metalness:.1}));h.position.y=10.56;let o=new x(_([[3.1,10.72],[3.92,10.66,.16],[4.02,11.05,.12],[4.02,12.1,.2],[3.7,12.28,.12],[3.62,13.4]],l,10),i(.06)),u=new x(new ee(3.93,3.93,.02,l),new ae({color:2827812,roughness:.5,metalness:.6}));u.position.y=10.7,t.gruppe.add(h,o,u);let M=new C;for(let p of[-.55,Math.PI-.55]){let P=new x(Je(1.25,.42,.75,.16),i(.08));P.position.set(Math.sin(p)*3.42,10.18,Math.cos(p)*3.42),P.rotation.y=p,M.add(P)}let R=new C,k=new x(_([[.02,0],[.98,0,.1],[.9,.5,.2],[.72,1.7,.4],[.8,2.6,.08],[.93,2.66,.06],[.93,2.92,.06],[.7,2.98]],l>>1),i(.06)),q=new x(_([[.7,2.95],[.9,3,.06],[1.02,4.6,.8],[1.22,9.2,1.6],[1.05,12.4,.7],[.02,12.7]],l>>1),new be({color:1841173,roughness:.55,clearcoat:.25,clearcoatRoughness:.25}));R.add(k,q),R.position.set(0,9.55,0);let E=new C;R.rotation.z=-Math.PI/2-.1,R.position.x=2.72,E.add(R),E.rotation.y=-.62,t.griff=E,E.position.y=0,t.schale.add(M,E);let oe=new be({color:new ce(3420206),roughness:.55,metalness:0,clearcoat:.2,clearcoatRoughness:.45}),U=new x(Je(26,12,13,1.1),oe);U.position.set(3.5,18.2,-1.2),t.gehaeuse=U;let H=new Le(.2,26,6,14);H.rotateX(Math.PI/2);let N=48,D=new Oe(H,i(.22,12169900),N),K=new I;for(let p=0;p<N;p++)K.makeTranslation((p-N/2+.5)*.82,-.2,0),D.setMatrixAt(p,K);let F=new x(new L(60,40),new ae({color:1907224,roughness:.8,metalness:.2}));F.rotation.x=-Math.PI/2,F.position.set(0,-1.6,-4);let O=p=>{let P=p.onBeforeCompile;return p.onBeforeCompile=(S,y)=>{P?.call(p,S,y),S.vertexShader=S.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <project_vertex>",`#include <project_vertex>
          vec4 wo=vec4(transformed,1.);
          #ifdef USE_INSTANCING
          wo=instanceMatrix*wo;
          #endif
          vW=(modelMatrix*wo).xyz;`),S.fragmentShader=S.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <opaque_fragment>",`
          float sr=length(vW.xz-vec2(.25,-.1)); float ko=smoothstep(3.2,4.9,sr);
          outgoingLight*=mix(.30,1.,ko);
          outgoingLight*=mix(.55,1.,smoothstep(3.0,10.,length(vW.xz-vec2(2.4,-1.2))));
          float gg=length((vW.xz-vec2(3.6,-1.6))/vec2(2.6,1.5));
          outgoingLight+=vec3(.20,.075,.018)*exp(-gg*gg*2.2)*.8;
          #include <opaque_fragment>`)},p.customProgramCacheKey=()=>"schatten"+p.roughness,p};return O(D.material),O(F.material),t.tisch=new C,t.tisch.add(D,F),t.gitter=D,a.add(t.tisch,t.auslauf,t.schale,t.gruppe,t.gehaeuse),{wurzel:a,teile:t}}var V=(n,v,l,i,t,a,d,f,h=[0,0,0])=>{let o=new ye({side:Q});o.color.set(d).multiplyScalar(f);let u=new x(new L(v,l),o);return u.position.set(i,t,a),u.lookAt(...h),n.add(u),u};function tt(){let n=new J;n.add(new x(new We(60,48,32),new te({side:Ge,depthWrite:!1,uniforms:{uDreh:{value:0}},vertexShader:"varying vec3 vD; void main(){ vD=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec3 vD; ${Z}
      void main(){ vec3 d=normalize(vD); 
        vec3 raum=mix(lin(vec3(.20,.175,.16)),lin(vec3(.50,.47,.445)),smoothstep(-.10,.75,d.y));
        raum=mix(raum,lin(vec3(.27,.215,.175)),smoothstep(-.10,-.45,d.y));
        raum*=1.-.55*feld(d.y,-.16,.02,.05);
        gl_FragColor=vec4(mix(raum,gastraum(d),smoothstep(.15,-.25,d.z)),1.); }`})));for(let t=0;t<3;t++){let a=-1.02+t*.36,d=Math.sin(a)*22,f=Math.cos(a)*22;V(n,6.9,9.6,d,10.6,f,16774894,4.6,[0,10.6,0]),V(n,6.9,5.4,d,2.2,f,15328996,2.3,[0,2.2,0])}V(n,1.5,17,20,7,5,16771542,4.2),V(n,4.5,7,15,7,15,16768192,.9),V(n,20,9,-2,21,4,16773606,1.25),V(n,2.2,12,11,9,-19,16773348,1.6);let v=new ye({color:1643794}),l=new x(new we(50,1.2,9),v);l.position.set(0,-4.2,17),n.add(l);let i=new x(new we(3.2,30,1),v);return i.position.set(5,4,20),n.add(i),n}var st=[{p:0,h:7.2,ym:6.6,fx:.8,a:.3,ky:5.45,d:17},{p:.35,h:8.4,ym:5.5,fx:.8,a:0,ky:5.22,d:17.5},{p:.75,h:7.7,ym:5.05,fx:.79,a:-.32,ky:6.3,d:16.5},{p:1,h:7.2,ym:5.1,fx:.78,a:-.42,ky:6.95,d:16.5}],lt=[{p:0,h:19.4,ym:8.9,fx:.5,a:.3,ky:7,d:33},{p:.35,h:19,ym:8.7,fx:.5,a:0,ky:7.4,d:32},{p:.75,h:18.4,ym:8.3,fx:.5,a:-.34,ky:8.6,d:31},{p:1,h:18,ym:8.3,fx:.5,a:-.44,ky:9,d:31}];function ct(n,v){let l=0;for(;l<n.length-2&&v>n[l+1].p;)l++;let i=n[Math.max(0,l-1)],t=n[l],a=n[l+1],d=n[Math.min(n.length-1,l+2)],f=a.p-t.p,h=T((v-t.p)/f),o={};for(let u of["h","ym","fx","a","ky","d"]){let M=t===i?(a[u]-t[u])/f:(a[u]-i[u])/(a.p-i.p),R=d===a?(a[u]-t[u])/f:(d[u]-t[u])/(d.p-t.p),k=h*h,q=k*h;o[u]=(2*q-3*k+1)*t[u]+(q-2*k+h)*f*M+(-2*q+3*k)*a[u]+(q-k)*f*R}return o}async function St(n,{handy:v=!1,ruhig:l=!1,voll:i=!1,melde:t=null}={}){let a=je(n,!1),d=$e(a),f={value:d.texture},h=new J,o=new Ve(26,1,4,80),{wurzel:u,teile:M}=et(v,d.texture);h.add(u);let R=new Ye(a),k=tt(),q=v?256:512,E=R.fromScene(k,0,.1,100,{size:q,position:new X(0,6,0)});h.environment=E.texture;let oe=[E],U=(e,c,r)=>{k.add(u),k.environment=E.texture,r.forEach(b=>{M[b].visible=!1}),M.gitter.visible=!1;let s=R.fromScene(k,0,.05,100,{size:256,position:new X(0,c,0)});return r.forEach(b=>{M[b].visible=!0}),M.gitter.visible=!0,oe.push(s),(b=>b.traverse(z=>{z.isMesh&&z.material.metalness>.9&&(z.material.envMap=s.texture,z.material.needsUpdate=!0)}))(M[e]),s};U("gruppe",11.4,["gruppe","schale"]),U("schale",9,["schale","auslauf"]),U("auslauf",7.4,["auslauf"]),h.add(u),R.dispose();let H={value:0},N={value:new I},D={value:new X},K=new x(new L(2,2),new te({depthTest:!1,depthWrite:!1,uniforms:{uIVP:N,uKam:D,uDreh:H},vertexShader:"varying vec2 vU; void main(){ vU=position.xy; gl_Position=vec4(position.xy,1.,1.); }",fragmentShader:`varying vec2 vU; uniform mat4 uIVP; uniform vec3 uKam; ${Z}
      void main(){ vec4 w=uIVP*vec4(vU,1.,1.); gl_FragColor=vec4(gastraum(normalize(w.xyz/w.w-uKam)),1.); }`}));K.frustumCulled=!1,K.renderOrder=-10,h.add(K);let F={value:new ge(1,1)},O={value:0},p={value:4},P={value:80},S=e=>new Ke(4,4,{type:Ne,minFilter:xe,magFilter:xe,...e}),y=S({samples:4,depthTexture:new Ie(4,4,He)});y.depthTexture.minFilter=y.depthTexture.magFilter=Ue;let ne=S({depthBuffer:!1}),Y=S({depthBuffer:!1}),j=S({depthBuffer:!1}),ze={value:17},ke={value:.02},Se=new re(`
    varying vec2 vUv; uniform sampler2D tA,tT; uniform vec2 uF; uniform float uNah,uFern,uFok,uBl;
    float tiefe(vec2 u){ float z=textureLod(tT,u,0.).r; return uNah*uFern/(uFern-z*(uFern-uNah)); }
    float kreis(float d){ float a=abs(d-uFok); return d>uFern*.96?uBl*.42:min(max(a-1.4,0.)/d*uBl,uBl*.42); }
    void main(){
      float d=tiefe(vUv), c=kreis(d); vec4 s=vec4(textureLod(tA,vUv,0.).rgb,1.);
      float w=6.2831*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
      float gr=uBl*.42; vec2 px=vec2(uF.y/uF.x,1.);
      for(int i=0;i<PROBEN;i++){
        float r=sqrt((float(i)+.5)/float(PROBEN)); float a=w+float(i)*2.39996;
        vec2 u=vUv+vec2(cos(a),sin(a))*px*r*gr;
        float ds=tiefe(u), cs=kreis(ds); if(ds>d) cs=min(cs,c*1.5);
        float g=smoothstep(r*gr-1.5/uF.y,r*gr+1.5/uF.y,cs);
        s+=vec4(min(textureLod(tA,u,0.).rgb,vec3(2.6)),1.)*g;
      }
      gl_FragColor=vec4(s.rgb/s.a,max(c,(s.a-1.)/float(PROBEN)*gr)*uF.y/64.);
    }`,{tA:{value:y.texture},tT:{value:y.depthTexture},uF:F,uNah:p,uFern:P,uFok:ze,uBl:ke},{defines:{PROBEN:v?18:22}}),Me=new re(`varying vec2 vUv; uniform sampler2D t; uniform vec2 uF; void main(){
    vec4 m=textureLod(t,vUv,0.); vec3 s=m.rgb; float g=1.; float cp=m.a*64.; float ma=smoothstep(0.,2.5,cp);
    if(ma>.01) for(int i=0;i<14;i++){ float r=sqrt((float(i)+.5)/14.),a=float(i)*2.39996; vec4 q=textureLod(t,vUv+vec2(cos(a),sin(a))*r*clamp(cp*.42,1.2,11.)/uF,0.); float w=ma*smoothstep(0.,2.5,q.a*64.); s+=q.rgb*w; g+=w; }
    gl_FragColor=vec4(s/g,1.); }`,{t:{value:ne.texture},uF:F}),Re=new re("varying vec2 vUv; uniform sampler2D t; void main(){ gl_FragColor=textureLod(t,vUv,0.); }",{t:{value:Y.texture}}),m={tBild:{value:Y.texture},tTiefe:{value:y.depthTexture},tRausch:f,tUm:{value:E.texture},uVP:{value:new I},uKam:D,uDreh:H,uFlaeche:F,uNah:p,uFern:P,uZeit:O,uPix:{value:.001},uPegel:{value:0},uCrema:{value:0},uStrom:{value:0},uEnde:{value:0},uHell:{value:0},uTropfY:{value:0},uTropfR:{value:0},uHals:{value:0},uZug:{value:0},uHaenger:{value:0},uBeschlag:{value:0},uTisch:{value:0}},Fe=new ee(4.58,4.58,7.04,40,1);Fe.translate(0,3.51,0);let se=new x(Fe,new te({uniforms:m,side:De,depthTest:!1,depthWrite:!1,defines:{SCHRITTE_S:v?26:32,SCHRITTE_G:v?46:58,GRENZEN:v?7:8,KANTE:v?".11":".05"},vertexShader:"varying vec3 vOrt; void main(){ vOrt=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:Xe}));se.frustumCulled=!1;let ie=new J;ie.add(se);let ue={value:0},Te={value:0},Ee={value:new ge(.8,.3)},at=new ce(15852511),fe=new re(`
    varying vec2 vUv; uniform sampler2D tC,tRausch; uniform vec2 uF,uKa; uniform float uZeit,uD,uSl; uniform vec3 uRose;
    vec3 film(vec3 x){ x*=1.0; x=clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); return mix(vec3(dot(x,vec3(.2126,.7152,.0722))),x,.90); }
    vec3 ton(vec3 c){ c=film(c); return mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c)); }
    vec3 hole(vec2 u){ return ton(textureLod(tC,u,0.).rgb); }
    float hl(vec3 c){ return dot(c,vec3(.299,.587,.114)); }
    void main(){
      vec2 e=1./uF; vec3 m=hole(vUv);
      float lm=hl(m),a=hl(hole(vUv+e*vec2(-1,-1))),b=hl(hole(vUv+e*vec2(1,-1))),c=hl(hole(vUv+e*vec2(-1,1))),d=hl(hole(vUv+e*vec2(1,1)));
      float lo=min(lm,min(min(a,b),min(c,d))),hi=max(lm,max(max(a,b),max(c,d)));
      vec3 f=m;
      if(hi-lo>max(.035,hi*.09)){
        vec2 r=vec2(-((a+b)-(c+d)),(a+c)-(b+d)); float q=1./(min(abs(r.x),abs(r.y))+max((a+b+c+d)*.03125,.0078));
        r=clamp(r*q,-6.,6.)*e;
        vec3 A=.5*(hole(vUv+r*(1./3.-.5))+hole(vUv+r*(2./3.-.5))), B=A*.5+.25*(hole(vUv-r*.5)+hole(vUv+r*.5));
        float lb=hl(B); f=(lb<lo||lb>hi)?A:B;
      }
      // Dampf
      vec2 s=vec2((vUv.x-.5)*uF.x/uF.y,vUv.y);
      float z=uZeit, st=uD*1.25;
      vec2 w0=texture2D(tRausch,s*.10+vec2(.13,-z*.0045-st*.10)).rg-.5;
      vec2 w1=texture2D(tRausch,s*vec2(.21,.15)+w0*.30+vec2(z*.002,-z*.011-st*.22)).rg-.5;
      vec2 q=s+w0*.55+w1*.42;
      float n1=texture2D(tRausch,q*vec2(.24,.15)+vec2(.4,-z*.016-st*.30)).r;
      float n2=texture2D(tRausch,q*vec2(.62,.36)+w1*.35+vec2(.7,-z*.034-st*.55)).g;
      float n3=texture2D(tRausch,q*vec2(1.25,.75)+w1*.5+vec2(.2,-z*.05-st*.8)).r;
      float n=n1*.66+n2*.26+n3*.08;
      if(uD<.9995){
        float breit=mix(.55,2.4,uD);
        float saeule=exp(-pow((s.x-uKa.x-w0.x*.5)/breit,2.));
        float front=uD*3.1-s.y*1.05-(1.-saeule)*.75*(1.-uD);
        float di=smoothstep(-.10,1.15,front-.14+(n-.5)*1.45)*smoothstep(0.,.05,uD);
        // feiner Dampf \xFCber dem Glas w\xE4hrend des Bezugs
        float hy=s.y-uKa.y, fa=exp(-pow((s.x-uKa.x-w0.x*.22-w1.x*.10*(1.+hy*3.))/(.10+.20*max(hy,0.)),2.))*smoothstep(-.02,.16,hy)*exp(-max(hy,0.)*2.6);
        di=max(di,uSl*fa*smoothstep(.40,.80,n2*.6+n3*.4)*.42);
        di=mix(di,1.,smoothstep(.70,.985,uD));
        float schat=mix(.80+.26*smoothstep(.25,.75,n2*.6+n3*.4)+.16*(n1-.5),1.,smoothstep(.45,.97,uD));
        f=mix(f,min(uRose*schat,vec3(1.)),di);
        float k=fract(52.9829189*fract(dot(gl_FragCoord.xy+fract(z*7.3)*vec2(47.,17.),vec2(.06711056,.00583715))))-.5;
        f+=k*(.022-.018*di)*(1.-smoothstep(.9,.99,uD));
      } else f=uRose;
      gl_FragColor=vec4(f,1.);
    }`,{tC:{value:j.texture},tRausch:f,uF:F,uKa:Ee,uZeit:O,uD:ue,uSl:Te,uRose:{value:new X}});{let e=at.getHex();fe.material.uniforms.uRose.value.set((e>>16)/255,(e>>8&255)/255,(e&255)/255)}let rt=.28,B=0,Pe=1,$=!1,me=0,Be=-1,ve=new I;function de(){let e=Math.max(2,n.clientWidth||n.width),c=Math.max(2,n.clientHeight||n.height),r=Math.min(window.devicePixelRatio||1,1.75,i?9:Math.sqrt((v?11e5:18e5)/(e*c)))*Pe;a.setPixelRatio(r),a.setSize(e,c,!1);let s=Math.floor(e*r),w=Math.floor(c*r);[y,ne,j,Y].forEach(b=>b.setSize(s,w)),F.value.set(s,w),o.aspect=e/c,$=!1}function Ae(){let e=o.aspect<.85,r=ct(e?lt:st,l?.35:B);if(!e&&o.aspect<1.35&&(r.h*=A(1.5,1,T((o.aspect-.85)/.5)),r.fx=A(.6,r.fx,T((o.aspect-.85)/.5))),e){let G=r.h*o.aspect;G<9&&(r.ym+=(r.h*9/G-r.h)*.5*.9,r.h*=9/G)}o.position.set(Math.sin(r.a)*r.d,r.ky,Math.cos(r.a)*r.d),o.lookAt(0,r.ky,0);let s=r.h/2/r.d*o.near,w=s*o.aspect,b=(1-2*r.fx)*w,z=(r.ym-r.ky)/r.d*o.near;o.projectionMatrix.makePerspective(b-w,b+w,z+s,z-s,o.near,o.far),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.updateMatrixWorld(),ve.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),m.uVP.value.copy(ve),N.value.copy(ve).invert(),D.value.copy(o.position),m.uPix.value=r.h/r.d/F.value.y,M.tisch.visible=e,m.uTisch.value=e?1:0,H.value=r.a*.9,ze.value=r.d,ke.value=e?.1:.2,Ee.value.set((r.fx-.5)*o.aspect,(W.hoehe-.8-r.ym)/r.h+.5)}let Ce=.23;function ot(e,c){let r=A(.35,1,g(0,1.7,e)),s=Math.pow(T((e-.9)/1.3),2),w=2.2,b=W.auslauf-.78;if(m.uTropfR.value=0,m.uHals.value=0,m.uZug.value=0,e<w)m.uTropfR.value=A(.17,Ce,g(0,1.5,e)),m.uTropfY.value=A(W.auslauf-.02-.16*g(0,1.5,e),b,s),m.uHals.value=A(.13,.016,g(1.3,w,e)),m.uZug.value=s;else{let z=e-w,G=b-.25*z-4.6*z*z;G>m.uPegel.value-.3&&(m.uTropfR.value=Ce,m.uTropfY.value=G,m.uZug.value=1-g(0,.28,z))}m.uHaenger.value=(e<w?r:A(.45,1,g(w,w+.9,e)))*(1-c)}function nt(e){let c=l?99:e-me,r=c<2.6?.07*T(c/2.6):A(.07,rt,g(2.2,7.4,c)),s=r+(1-r)*Math.min(B,.75)/.75;s!==Be&&(Be=s,t?.(s));let w=g(.1,.2,s),b=g(.075,.13,s)*(1-.3*g(.8,1,s)),z=A(W.auslauf+.12,.9,Math.pow(T((s-.085)/.12),1.7)),G=Math.pow(T((s-.1)/.9),.96),qe=.05*g(.085,.2,s)+.62*g(.1,.6,s)+.1*g(.6,1,s);return m.uStrom.value=b,m.uEnde.value=z,m.uCrema.value=qe,m.uPegel.value=W.boden+qe*g(0,.16,s)+1*G,m.uHell.value=g(.5,1,s),m.uBeschlag.value=g(.12,.55,s),ot(c,b),Te.value=g(.08,.4,s),ue.value=g(0,1,(B-.745)/.25)*.25+T((B-.745)/.25)*.75,B>=.9985&&(ue.value=1),w}function le(e){let c=B>=.9985;c&&$||(O.value=e,he=e,Ae(),nt(e),c||(a.setRenderTarget(y),a.render(h,o),Se.zeichne(a,ne),Me.zeichne(a,Y),a.autoClear=!1,Re.zeichne(a,j),a.setRenderTarget(j),a.render(ie,o),a.autoClear=!0),fe.zeichne(a,null),$=c)}let he=0;de(),Ae(),await a.compileAsync(h,o),await a.compileAsync(ie,o),le(0);let pe=Qe(n,le,e=>{Pe=e,de()});return{los(){me=he},setze(e){let c=T(+e||0);c!==B&&(B=c,B<.9985&&($=!1))},groesse(){de(),pe.laeuft()||le(he)},pause(e){pe.pause(e)},weg(){pe.weg(),h.traverse(e=>{e.isMesh&&(e.geometry.dispose(),[].concat(e.material).forEach(c=>c.dispose()),e.dispose?.())}),k.traverse(e=>{e.isMesh&&(e.geometry.dispose(),e.material.dispose())}),oe.forEach(e=>e.dispose()),[y,ne,j,Y,d].forEach(e=>e.dispose()),se.geometry.dispose(),se.material.dispose(),[Se,Me,Re,fe].forEach(e=>e.weg()),a.dispose()},_bild(e,c=9){me=0,B=T(e),$=!1,le(c)},_renderer:a}}export{St as startBuehne};

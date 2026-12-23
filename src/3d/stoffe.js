/* Oberflächen: ein gemeinsamer Shader für Stein, Decke, Holz, Messing und Glasfronten.
   Weiches Licht kommt aus gerechneten Lichtkarten (Himmel in drei Höhen, Lampen), die Sonne wird je Bildpunkt durch die Glaskuppel verfolgt. */
export const RAUSCH = /* glsl */`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}`;

export const AUSGABE = /* glsl */`
uniform float uRoh,uHell;
vec3 film(vec3 c){c*=uHell;c=c*(1.+c/5.3)/(1.+c);float g=dot(c,vec3(.3,.59,.11));c=clamp(mix(vec3(g),c,1.16),0.,1.); vec3 q=pow(c,vec3(.4545)); q=mix(q,q*q*(3.-2.*q),.34); return pow(q,vec3(2.2));}
vec3 zeige(vec3 c){if(uRoh>.5)return c;c=film(c);return mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c))+(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.;}`;

/* Sonne durch die ovale Öffnung: Strahl bis zur Kuppel verfolgen, dazwischen nur die eigene Deckenkante */
export const SONNE = /* glsl */`
uniform vec3 uSonne; uniform vec2 uHalb; uniform float uDach;
float oval(vec2 p,float w){float r=length(p/uHalb);return smoothstep(1.+w,1.-w,r);}
float sonne(vec3 p,float unter){
  float t=(uDach-p.y)/uSonne.y; if(t<0.)return 0.;
  vec2 o=p.xz+uSonne.xz*t; float w=.004+t*.0055, l=oval(o,w/8.6*1.6);
  if(unter>0.){float r=length((p.xz+uSonne.xz*unter/uSonne.y)/vec2(14.,8.6));l*=smoothstep(1.008,1.,r);}
  vec2 g=abs(fract(o/vec2(3.5,3.44)+vec2(0.,0.))-.5)*vec2(3.5,3.44); float b=.11,ww=.02+w*1.4;
  float balken=max(1.-smoothstep(b-ww,b+ww,g.x),1.-smoothstep(b-ww,b+ww,g.y));
  vec2 f=abs(fract(o/.7)-.5)*.7; float fein=max(1.-smoothstep(.02-ww,.02+ww,f.x),1.-smoothstep(.02-ww,.02+ww,f.y));
  return l*(1.-balken*.9)*(1.-fein*.45);
}`;

export const HAUS_V = /* glsl */`
attribute vec2 lm; attribute float mat;
varying vec3 vW,vN,vT; varying vec2 vU,vL,vR; varying float vM,vE;
void main(){ vR=uv; vT=mat3(instanceMatrix)*vec3(normal.z,0.,-normal.x); vec4 w=instanceMatrix*vec4(position,1.); vW=w.xyz; vN=mat3(instanceMatrix)*normal; vU=vec2(uv.x*sign(instanceMatrix[0][0]*instanceMatrix[2][2])+(instanceMatrix[2][2]<0.?40.:0.),uv.y); vL=lm; vM=mat; vE=instanceMatrix[3].y; gl_Position=projectionMatrix*viewMatrix*w; }`;

export const HAUS_F = /* glsl */`
#define TEIL TEILNR
uniform sampler2D tLicht,tStein,tZimmer,tZahl; uniform samplerCube tUm; uniform vec4 uStaerke; uniform vec3 uStufe,uLampe,uNah; uniform float uUm; uniform vec3 uKam;
varying vec3 vW,vN,vT; varying vec2 vU,vL,vR; varying float vM,vE;
${RAUSCH}${AUSGABE}${SONNE}
float karte(vec2 o,vec2 g){float a=texture2D(tLicht,(vec2(o.x,3072.-o.y-g.y)+vL*g)/vec2(2048.,3072.)).r;return a*a;}
float fuge(float x,float b){float w=fwidth(x)*.75+1e-4;return 1.-smoothstep(b,b+w,abs(x))*1.;}
vec3 spiegel(vec3 r,float rau){return uUm*textureLod(tUm,vec3(r.x,r.y,r.z),rau*6.).rgb;}
void main(){
  vec3 n=normalize(vN), v=normalize(uKam-vW); int m=int(vM+.5);
  float himmel,lampe,hoch=vE;
#if TEIL==0
  float k=clamp((hoch-uStufe.x)/(uStufe.y-uStufe.x),0.,1.), k2=clamp((hoch-uStufe.y)/(uStufe.z-uStufe.y),0.,1.);
  himmel=hoch<uStufe.y?mix(karte(vec2(0),vec2(1024.))*uStaerke.x,karte(vec2(1024.,0),vec2(1024.))*uStaerke.y,k):mix(karte(vec2(1024.,0),vec2(1024.))*uStaerke.y,karte(vec2(0,1024.),vec2(1024.))*uStaerke.z,k2);
  lampe=karte(vec2(1024.),vec2(1024.))*uLampe.x;
#elif TEIL==1
  himmel=karte(vec2(0,2048.),vec2(1024.,512.))*uNah.x; lampe=karte(vec2(1024.,2048.),vec2(1024.,512.))*uLampe.y;
#else
  himmel=karte(vec2(0,2560.),vec2(1024.,512.))*uNah.z; lampe=karte(vec2(1024.,2560.),vec2(1024.,512.))*uLampe.z;
#endif
  vec2 tu=abs(n.y)>.6?vW.zx:vU; vec4 s=texture2D(tStein,tu*.27); vec4 s2=texture2D(tStein,tu*.071+.37);
  if(m==0||m==7)himmel=max(himmel,TEILNR==2?.36:.13);   // Fugen, in die beim Backen kein Licht fiel
  vec3 alb=vec3(.7); float rau=.55,glanz=.04,metall=0.; vec3 glut=vec3(0.);
  if(m==0){ // Travertin
    alb=mix(vec3(.61,.50,.365),vec3(.76,.665,.525),s.r*.75+s2.r*.4-.05); alb=mix(alb,alb*vec3(.70,.60,.48),s.g*.8);
    float platte=h21(floor(vec2(vU.x/1.3,vU.y/1.4+7.))); alb*=.93+.12*platte;
    if(abs(n.y)<.6){ float f=fuge(fract(vU.x/1.3+.5)-.5,.0035); alb*=1.-.45*f; }
#if TEIL!=1
    if(abs(vW.x)<1.5&&vW.z<0.&&n.z>.7&&vU.y<-.13&&vU.y>-1.02){ // Etagennummer, mit dem Meißel geschlagen
      float nr=floor((hoch-4.6)/4.+1.5); vec2 z=vec2(vW.x/1.86+.5,(vU.y+1.045)/.93);
      if(z.x>0.&&z.x<1.&&z.y>0.&&z.y<1.){ vec2 u=(vec2(mod(nr-1.,4.),3.-floor((nr-1.)/4.))+z)/4.; vec4 t=texture2D(tZahl,u); vec2 g=(t.xy-.5)*2.;
        n=normalize(n+vec3(g.x,g.y,0.)*2.1); alb*=mix(1.,.50,t.z); himmel*=clamp(1.+g.y*1.7+g.x*.5,.10,2.4)*mix(1.,.72,t.z); lampe*=clamp(1.-g.y*1.1,.2,1.9); }
    }
#endif
    himmel*=1.-s.b*.55; lampe*=1.-s.b*.4; alb*=1.-s.b*.25; alb*=mix(vec3(1.),vec3(.62,.54,.45),smoothstep(.45,.95,-n.y)); rau=.42+s.r*.2; glanz=.045;
  } else if(m==1){ // Untersicht: warme Holztafeln mit Lichtpunkten
    float d=3.4-vU.y; alb=vec3(.33,.195,.095)*(.80+.28*texture2D(tStein,vec2(vU.y*.9,vU.x*.10)).r); 
    float f=max(fuge(fract(vU.x/1.634)-.5,.006),fuge(d-1.75,.012)); alb*=1.-.55*f; rau=.35; glanz=.05;
    vec2 q=vec2((fract(vU.x/1.634+.5)-.5)*1.634,d-1.18); float r=length(q),w=fwidth(r)+.002; glut=vec3(1.,.80,.55)*(5.5*(1.-smoothstep(.055-w,.055+w,r))+.16*exp(-r*7.)); alb*=1.-.5*(smoothstep(.055-w,.055,r)-smoothstep(.075,.075+w,r));
  } else if(m==2){ // Galerieboden
    alb=mix(vec3(.52,.42,.30),vec3(.66,.56,.43),s.r); float d=vU.y; vec2 p=vec2(vU.x/.9,d/.9); alb*=1.-.35*max(fuge(fract(p.x)-.5,.004),fuge(fract(p.y)-.5,.004)); float l=smoothstep(.95,.97,d)*smoothstep(2.65,2.63,d); alb=mix(alb,vec3(.16,.19,.27)*(.8+.4*h21(floor(vU*90.))),l); rau=mix(.16,.95,l); glanz=.05;
  } else if(m==3){ // Holz
    float fas=fbm(vec2(vU.x*34.,vU.y*1.6)); alb=mix(vec3(.17,.085,.04),vec3(.36,.20,.10),fas); vec2 q=vec2(abs(fract(vW.x/1.5)-.5)*1.5,vU.y); float rn=max(abs(q.x-.02)-.52,abs(q.y-1.25)-1.0); alb*=1.-.5*(smoothstep(-.03,0.,rn)-smoothstep(0.,.03,rn)); alb*=1.-.8*fuge(vW.x,.006); rau=.32; glanz=.045;
  } else if(m==4){ metall=1.; alb=vec3(.72,.50,.235); rau=.28+.1*s.r; }
  else if(m==5){ // Glasfront: Raum dahinter mit eigener Tiefe
    float k=floor(vR.y/4.), feld=h21(vec2(k*3.1+sign(vW.x)*7.3+sign(vW.z)*17.9,hoch*.73+2.)), nr=floor(feld*3.99);
#if TEIL==1
    nr=abs(vW.x)<2.6?1.:feld<.5?3.:1.; vec2 g=vec2(2.5,3.);
#else
    vec2 g=vec2(2.42,2.62);
#endif
    vec2 dr=clamp(vec2(dot(-v,vT),-v.y)/max(dot(v,n),.12),-2.,2.)*1.5/3.3, u=clamp((vec2(vR.x,vR.y-k*4.)/g-.5)*.72+.5+dr,.008,.992);
    vec3 z=texture2D(tZimmer,vec2((u.x+nr)/4.,u.y)).rgb; z=pow(z,vec3(2.2)); glut=z*vec3(1.55,1.34,1.05)*1.25*(.75+.5*fract(feld*7.7));
    alb=vec3(.02); rau=.04; glanz=.05;
  } else if(m==6){ glut=vec3(1.,.76,.46)*4.6*(.55+.45*max(dot(n,v),0.)); alb=vec3(.3); }
  else { alb=mix(vec3(.60,.47,.32),vec3(.72,.59,.43),s2.r*.6+s.r*.3); }
  float so=max(dot(n,uSonne),0.);
#if TEIL==0
  if(so>0.)so*=sonne(vW+n*.02,max(vE+2.8-vW.y,.02));
#elif TEIL==1
  if(so>0.)so*=sonne(vW+n*.02,max(3.4-vW.y,0.));
#else
  if(so>0.)so*=sonne(vW+n*.02,0.);
#endif
  vec3 hl=vec3(1.,.965,.90)*himmel; hl=mix(hl*vec3(1.07,.95,.77),hl,clamp(himmel*1.3,0.,1.));
  vec3 li=hl+vec3(1.,.70,.40)*lampe+vec3(1.,.93,.80)*so*2.5; float ao=clamp((himmel+lampe)*1.8,0.,1.);
  float fr=pow(1.-max(dot(n,v),0.),5.); vec3 r=reflect(-v,n), f0=mix(vec3(glanz),alb,metall), F=f0+(max(vec3(1.-rau),f0)-f0)*fr;
  vec3 c=alb*(1.-metall)*li+spiegel(r,rau)*F*mix(ao,min(1.,ao+.25),metall)+glut; if(metall>.5)c+=alb*li*.22;
  gl_FragColor=vec4(zeige(c),1.); }`;

export const BODEN_V = `varying vec3 vW; void main(){ vW=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }`;
export const BODEN_F = /* glsl */`
uniform sampler2D tBoden,tStein,tRose; uniform samplerCube tUm; uniform vec4 uStaerke; uniform vec3 uNah; uniform float uUm; uniform vec3 uKam; varying vec3 vW;
${RAUSCH}${AUSGABE}${SONNE}
float fuge(float x,float b){float w=fwidth(x)*.75+1e-4;return 1.-smoothstep(b,b+w,abs(x));}
void main(){ vec2 p=vW.xz; vec3 v=normalize(uKam-vW); vec2 l=vec2(p.x/35.2+.5,-p.y/24.4+.5); float hi=texture2D(tBoden,vec2(l.x,l.y*.5+.5)).r, la=texture2D(tBoden,vec2(l.x,l.y*.5)).r; hi*=hi*uNah.y; la*=la;
  vec4 s=texture2D(tStein,p*.16),s2=texture2D(tStein,p.yx*.05); vec2 q=p/1.4; vec2 i=floor(q);
  vec3 alb=mix(vec3(.50,.385,.25),vec3(.70,.575,.41),s.r*.7+s2.r*.4)*(.93+.12*h21(i)); alb*=1.-.35*max(fuge(fract(q.x)-.5,.0025),fuge(fract(q.y)-.5,.0025));
  float r=length(p/vec2(14.,8.6)); float band=smoothstep(.006,0.,abs(r-.955)-.012)+smoothstep(.006,0.,abs(r-.91)-.004); alb=mix(alb,vec3(.20,.13,.085),band*.8);
  float rr=length(p); if(rr<ROSE){ vec4 t=texture2D(tRose,p*vec2(1.,-1.)/(2.*ROSE)+.5); alb=mix(alb,pow(t.rgb,vec3(2.2))*(.8+.4*s.r),t.a); }
  float so=sonne(vW,3.4); vec3 li=mix(hi*vec3(1.02,.93,.78),hi*vec3(.95,.97,1.),clamp(hi*1.2,0.,1.))+vec3(1.,.70,.40)*la*uStaerke.w+vec3(1.,.93,.8)*so*2.1*uSonne.y;
  float fr=pow(1.-max(v.y,0.),5.); vec3 re=reflect(-v,vec3(0.,1.,0.)); re=normalize(re+vec3((s.r-.5)*.03,0.,(s2.r-.5)*.03)); vec3 sp=uUm*textureLod(tUm,re,1.3).rgb;
  gl_FragColor=vec4(zeige(alb*li+sp*(.05+.75*fr)*clamp((hi+la)*2.,.25,1.)),1.); }`;

export const HIMMEL_V = `varying vec3 vW; void main(){ vW=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }`;
export const HIMMEL_F = /* glsl */`
uniform vec3 uKam; varying vec3 vW; ${RAUSCH}${AUSGABE}
float stab(vec2 p,vec2 a,float b){vec2 g=abs(fract(p/a)-.5)*a; float w=max(fwidth(p.x),fwidth(p.y)); vec2 d=smoothstep(b+w*.8,b-w*.8,g); return max(d.x,d.y);}
void main(){ vec2 p=vW.xz; vec3 d=normalize(vW-uKam); vec2 q=d.xz/max(d.y,.15);
  float wo=smoothstep(.52,.86,fbm(q*2.1+vec2(3.1,1.7)+fbm(q*4.3)*.5)); vec3 c=mix(vec3(.10,.27,.56),vec3(.25,.46,.74),smoothstep(-.35,.5,q.y+q.x*.25)); c=mix(c,vec3(.86,.90,.96),wo*.62)*1.15;
  float fein=stab(p,vec2(.7,.7),.022), mitt=stab(p+vec2(1.75,1.72),vec2(3.5,3.44),.085); vec3 st=vec3(.105,.10,.092); c=mix(c,st*1.6,fein*.72); c=mix(c,st,mitt);
  if(uRoh>.5)c*=2.8; gl_FragColor=vec4(zeige(c),1.); }`;

/* Einzelteile: Kabine, Messingtüren. Punktnormalen, Messing oder dunkle Bronze */
export const TEIL_V = `varying vec3 vW,vN,vP; void main(){ vP=position; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vN=mat3(modelMatrix)*normal; gl_Position=projectionMatrix*viewMatrix*w; }`;
export const TEIL_F = /* glsl */`
uniform samplerCube tUm; uniform float uUm,uLicht; uniform vec3 uKam,uFarbe; varying vec3 vW,vN,vP; ${RAUSCH}${AUSGABE}
void main(){ vec3 n=normalize(vN),v=normalize(uKam-vW); float rau=.30, ao=1.; vec3 f=uFarbe; vec2 st=vec2(.0);
#ifdef TUER
  vec2 q=vP.xy; float kx=TUERB*.5-abs(q.x), ky=min(q.y,TUERH-q.y); float rahmen=min(kx,ky);
  if(abs(vN.z)>.5){ float innen=smoothstep(.17,.185,rahmen); 
    float a=(q.x+TUERB*.5)/TUERB*3.14159*14.; float mitte=abs(q.y-TUERH*.5); float sch=smoothstep(.40,.39,mitte)*innen;            // Kannelur, in der Mitte ein glattes Band
    float kan=innen*(1.-sch); n=normalize(n+vec3(cos(a*2.)*.34*kan*smoothstep(1.6,.5,fwidth(a)),0.,0.)); ao*=mix(1.,mix(.86,.62+.38*abs(sin(a)),smoothstep(1.6,.5,fwidth(a))),kan);
    float w=.012; float nut=smoothstep(w,0.,abs(rahmen-.178))+smoothstep(w,0.,abs(mitte-.395))*innen; ao*=1.-.6*min(nut,1.); n=normalize(n+vec3(0.,(smoothstep(.0,.02,abs(mitte-.40))-1.)*.4*innen*sign(q.y-TUERH*.5),0.));
    float fe=fwidth(q.y), g1=smoothstep(.8,.25,fe*420.), g2=smoothstep(.8,.25,fe*170.); n.y+=(vn(vec2(q.x*2.,q.y*420.))-.5)*.05*g1; n=normalize(n); f*=1.+.10*(vn(vec2(q.x*2.5,q.y*170.))-.5)*g2; rau=mix(.30,.62,kan); } 
#else
   
#endif
  vec3 r=reflect(-v,n); float fr=pow(1.-max(dot(n,v),0.),5.); vec3 F=f+(vec3(.9)-f)*fr*GLATT;
  vec3 c=(uUm*textureLod(tUm,r,rau*6.).rgb*F*1.15+f*uLicht*(.35+.65*max(n.y*.5+.5,0.)))*ao; gl_FragColor=vec4(zeige(c),1.); }`;

/* Glas: Brüstung und Kabinenfront, nur Spiegelung und leichter Ton */
export const GLAS_V = /* glsl */`varying vec3 vW,vN; varying vec2 vU; void main(){ vU=uv;
#ifdef USE_INSTANCING
  mat4 m=instanceMatrix;
#else
  mat4 m=modelMatrix;
#endif
  vec4 w=m*vec4(position,1.); vW=w.xyz; vN=mat3(m)*normal; gl_Position=projectionMatrix*viewMatrix*w; }`;
export const GLAS_F = /* glsl */`uniform samplerCube tUm; uniform float uUm,uSpiegel,uTon; uniform vec3 uKam; varying vec3 vW,vN; varying vec2 vU; ${RAUSCH}${AUSGABE}
void main(){ vec3 n=normalize(vN),v=normalize(uKam-vW); if(dot(n,v)<0.)n=-n; float fr=.045+.95*pow(1.-dot(n,v),5.); vec3 c=film(uUm*textureLod(tUm,reflect(-v,n),.8).rgb*uSpiegel);
#ifdef KABINE
  float st=smoothstep(.35,.0,abs(fract(vU.x*.9+vW.y*.035-vU.y*.18)-.5))*.5+smoothstep(.12,0.,abs(fract(vU.x*1.7+vW.y*.021-vU.y*.3+.3)-.5)); c=vec3(1.,.95,.86)*st*(.10+.9*fr); float a=uTon; float al=max(c.r*.5,a); gl_FragColor=vec4(sqrt(c*.5)*.42*uSpiegel,a);
#else
  float f=smoothstep(.012,0.,abs(fract(vU.x/1.1)-.5)*1.1); vec3 o=pow(c*fr,vec3(1./2.2)); gl_FragColor=vec4(o*.8+vec3(.62,.72,.66)*(uTon+f*.18),uTon*1.4+f*.18+fr*.35);
#endif
}`;

export const GRUPPE_V = `attribute float mat; varying vec3 vW,vN; varying float vA,vM; void main(){ vA=uv.x; vM=mat; vec4 w=instanceMatrix*vec4(position,1.); vW=w.xyz; vN=mat3(instanceMatrix)*normal; gl_Position=projectionMatrix*viewMatrix*w; }`;
export const GRUPPE_F = /* glsl */`uniform sampler2D tBoden; uniform vec4 uStaerke; uniform vec3 uKam; varying vec3 vW,vN; varying float vA,vM; ${RAUSCH}${AUSGABE}${SONNE}
void main(){ vec3 n=normalize(vN),v=normalize(uKam-vW); int m=int(vM+.5); vec2 l=vec2(vW.x/35.2+.5,-vW.z/24.4+.5); float hi=.34*uStaerke.x,la=texture2D(tBoden,vec2(l.x,l.y*.5)).r; la=max(la*la,.18);
  vec3 a=m==0?vec3(.15,.105,.07):m==1?vec3(.84,.78,.68):m==2?vec3(.86,.85,.82):m==3?vec3(.75,.74,.70):m==4?vec3(.07,.04,.025):vec3(.62,.12,.09);
  float o=vA*(.55+.45*n.y); vec3 li=vec3(.98,.95,.88)*hi*o*2.1+vec3(1.,.72,.44)*la*uStaerke.w*(.6+.4*vA); float so=max(dot(n,uSonne),0.); if(so>0.)so*=sonne(vW,3.4); li+=vec3(1.,.93,.8)*so*2.4;
  float g=pow(1.-max(dot(n,v),0.),4.); gl_FragColor=vec4(zeige(a*li+vec3(.9,.75,.55)*g*.05),1.); }`;

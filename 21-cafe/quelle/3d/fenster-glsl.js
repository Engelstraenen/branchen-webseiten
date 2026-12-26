// Shader der Bühne „Fenster am Abend“. Licht kommt fertig gerechnet aus der Vorberechnung,
// hier wird es nur je Lichtgruppe gewichtet; dazu Glanzlichter, Spiegelung und Kerzen.
export const ECKEN = /* glsl */`
  attribute vec2 aUv; attribute vec4 aFarbe; attribute vec4 aArt;
  #ifdef KARTE
  attribute vec2 aKarte; varying vec2 vKarte;
  #else
  attribute float aLicht; uniform highp sampler2D tEcken; uniform vec2 uEckMass; varying vec3 vE0, vE1;
  #endif
  uniform float uSkala[6]; uniform float uGamma;
  varying vec3 vP, vN; varying vec2 vUv; varying vec4 vF, vA;
  void main(){
    vP=position; vN=normal; vUv=aUv; vF=aFarbe; vA=aArt;
    #ifdef KARTE
    vKarte=aKarte;
    #else
    int i=int(aLicht+.5), b=int(uEckMass.x), y=i/b, x=i-y*b;
    vE0=pow(texelFetch(tEcken,ivec2(x,y),0).rgb,vec3(uGamma))*vec3(uSkala[0],uSkala[1],uSkala[2]);
    vE1=pow(texelFetch(tEcken,ivec2(x,y+int(uEckMass.y)),0).rgb,vec3(uGamma))*vec3(uSkala[3],uSkala[4],uSkala[5]);
    #endif
    gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
  }`;

export const FLAECHEN = /* glsl */`
  precision highp sampler2DArray;
  varying vec3 vP, vN; varying vec2 vUv; varying vec4 vF, vA;
  #ifdef KARTE
  varying vec2 vKarte; uniform sampler2D tK0, tK1;
  #else
  varying vec3 vE0, vE1;
  #endif
  uniform float uSkala[6]; uniform float uGamma;
  uniform sampler2DArray tStoff; uniform vec3 uL[6];
  #ifdef AUSSEN
  uniform vec3 uHimmel, uHorizont, uLaterne; uniform vec4 uGlut; uniform vec4 uFelder[2];
  #else
  uniform samplerCube tRaum; uniform float uRaum; uniform vec3 uRaumTag; uniform vec4 uLampe[5]; uniform vec4 uKerze[4];
  #endif
  float ggx(float nh,float a){ float d=nh*nh*(a*a-1.)+1.; return a*a/(3.14159*d*d); }
  void main(){
    int s=int(vF.a*255.+.5);
    vec4 t=texture(tStoff,vec3(vUv,float(s)));
    vec3 grund=pow(vF.rgb,vec3(2.2)), alb=grund*pow(max(t.r*2.,.02),1.45*(1.-.55*smoothstep(.22,.45,grund.g)));
    float rauh=clamp(vA.x+(t.g-.5)*.42,.05,1.), metall=vA.y;
    vec3 N0=normalize(vN); if(!gl_FrontFacing) N0=-N0;
    vec3 V=normalize(cameraPosition-vP), N=N0;
    { // Normale aus der Textur, Tangenten aus den Bildschirmableitungen
      vec2 k=t.ba*2.-1.; vec3 q0=dFdx(vP), q1=dFdy(vP); vec2 s0=dFdx(vUv), s1=dFdy(vUv);
      vec3 a=cross(q1,N0), b=cross(N0,q0); vec3 T=a*s0.x+b*s1.x, B=a*s0.y+b*s1.y; float m=max(dot(T,T),dot(B,B));
      if(m>0.) N=normalize(N0+(T*k.x+B*k.y)/sqrt(m)*NORMALE);
    }
    #ifdef KARTE
    vec3 e0=pow(texture2D(tK0,vKarte).rgb,vec3(uGamma))*vec3(uSkala[0],uSkala[1],uSkala[2]), e1=pow(texture2D(tK1,vKarte).rgb,vec3(uGamma))*vec3(uSkala[3],uSkala[4],uSkala[5]);
    #else
    vec3 e0=vE0, e1=vE1;
    #endif
    vec3 E=uL[0]*e0.x+uL[1]*e0.y+uL[2]*e0.z+uL[3]*e1.x+uL[4]*e1.y+uL[5]*e1.z;
    vec3 F0=mix(vec3(.04),grund,metall), glanz=vec3(0.); float nv=max(dot(N,V),.02);
    vec3 R=reflect(-V,N);
    #ifdef AUSSEN
      // Himmel als weiches Oberlicht: Neigung der Normale verändert die Helligkeit leicht
      E*=.72+.62*max(dot(N,normalize(vec3(-.55,.62,.56))),0.);
      float r2=rauh*rauh;
      vec3 um=mix(uHorizont,uHimmel,smoothstep(-.12-r2*.5,.35+r2*.6,R.y))*mix(.25,1.,smoothstep(-.5,.2,R.z));
      vec3 F=F0+(1.-F0)*pow(1.-nv,5.)*(1.-rauh*.8);
      glanz+=um*F*clamp(e1.z*1.1,0.,1.);
      // Straßenlaterne schräg links: streift Rahmen und Fensterbank
      { vec3 l=vec3(-5.2,4.6,5.4)-vP; float d2=dot(l,l); l*=inversesqrt(d2); float nl=max(dot(N,l),0.); vec3 h=normalize(l+V); float a=max(r2,.05);
        float sicht=smoothstep(.02,.35,e1.z);
        E+=uLaterne*nl*sicht*26./d2; glanz+=uLaterne*sicht*26./d2*nl*ggx(max(dot(N,h),0.),a)*.25/(.25+nl*nv)*(F0+(1.-F0)*pow(1.-max(dot(h,V),0.),5.)); }
      if(vP.y<.004&&vP.z>.0){ // feuchter Gehweg: Widerschein des Fensters, mit der Entfernung weicher
        vec3 Rg=normalize(vec3(R.x*.75+(N.x)*.4,abs(R.y)+.04,R.z)); 
        vec3 Rf=reflect(-V,normalize(mix(vec3(0.,1.,0.),N,.35)));
        if(Rf.z<-.02){ float w=-vP.z/Rf.z; vec2 q=vP.xy+Rf.xy*w; float weichh=.10+.16*w; float g=0.;
          for(int i=0;i<2;i++){ vec4 f=uFelder[i]; g+=smoothstep(f.x-weichh,f.x+weichh,q.x)*smoothstep(f.y+weichh,f.y-weichh,q.x)*smoothstep(f.z-weichh,f.z+weichh,q.y)*smoothstep(f.w+weichh*1.5,f.w-weichh*1.5,q.y); }
          float fr=.05+.6*pow(1.-max(dot(V,vec3(0.,1.,0.)),0.),4.); glanz+=uGlut.rgb*g*fr*(1.4-rauh*1.2); } }
    #else
      float eg[5]; eg[0]=e0.x; eg[1]=e0.y; eg[2]=e0.z; eg[3]=e1.x; eg[4]=e1.x;
      float a=max(rauh*rauh,.03); vec3 weg=vec3(0.); float gew=1e-4;
      for(int i=0;i<5;i++){
        vec3 l=uLampe[i].xyz-vP; float d2=dot(l,l); l*=inversesqrt(d2); float n0=max(dot(N0,l),0.);
        float frei=clamp(eg[i]/((max(l.y,0.)+.24)*n0/d2*.8+.02),0.,1.), kr=uLampe[i].w;
        float w=kr*eg[i]; weg+=l*w; gew+=w;
        float aL=clamp(a+.055/sqrt(d2),0.,1.); vec3 h=normalize(l+V); float nl=max(dot(N,l),0.);
        glanz+=vec3(1.,.70,.40)*kr*frei*nl/d2*(max(l.y,0.)*.8+.25)*ggx(max(dot(N,h),0.),aL)*(a*a)/(aL*aL)*.25/(.25+nl*nv)*(F0+(1.-F0)*pow(1.-max(dot(h,V),0.),5.))*2.2;
      }
      weg=normalize(weg+vec3(0.,.02,0.)); E*=clamp(1.+1.15*(dot(N,weg)-dot(N0,weg)),.35,1.8);
      for(int i=0;i<4;i++) if(uKerze[i].w>.004){ vec3 l=uKerze[i].xyz-vP; float d2=dot(l,l); float w=dot(N,l*inversesqrt(d2)); E+=vec3(1.,.52,.18)*uKerze[i].w*(.18+.82*clamp(w*.9+.1,0.,1.))*.016/(d2+.0035); }
      // Raumspiegelung aus einer Würfelkarte, auf die Raumwände bezogen
      vec3 lo=vec3(-1.5,0.,-6.3), hi=vec3(2.7,3.,-.2), mi=vec3(.4,1.45,-2.9);
      vec3 q=max((hi-vP)/R,(lo-vP)/R); float w=min(min(q.x,q.y),q.z); vec3 Rb=vP+R*max(w,.3)-mi;
      float hell=dot(E,vec3(.3,.5,.2)), dicht=clamp((e0.x+e0.y+e0.z+e1.x+e1.y+e1.z)*3.2,0.,1.);
      vec3 um=textureLod(tRaum,Rb,rauh*6.2).rgb*uRaum+uRaumTag*smoothstep(-.1,.9,R.z)*smoothstep(-.3,.5,R.y)*(1.-rauh*.6);
      vec3 F=F0+(1.-F0)*pow(1.-nv,5.)*(1.-rauh*.75);
      glanz+=um*F*mix(dicht,1.,metall*.35);
    #endif
    vec3 c=alb*(1.-metall)*E+glanz;
    #ifndef AUSSEN
    if(vA.z>.0){ int g=int(vA.w*255.+.5); vec3 q=g==4?uL[4]:g==0?uL[0]:uL[3]; c+=vec3(1.,.93,.8)*q*vA.z*vA.z*9.; }
    #endif
    gl_FragColor=vec4(c,1.);
  }`;

// Glasglocke der Pendelleuchten: satiniertes Glas, heller Kern der Birne scheint durch
export const GLOCKE = {
  ecken: /* glsl */`attribute vec4 aLampe; varying vec3 vP,vN,vO; varying float vG; void main(){ vO=position; vec3 p=position+aLampe.xyz; vP=p; vN=normal; vG=aLampe.w; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,
  flaechen: /* glsl */`varying vec3 vP,vN,vO; varying float vG; uniform vec3 uL[6]; uniform samplerCube tRaum; uniform float uRaum;
    void main(){
      int g=int(vG+.5); vec3 f=g==0?uL[0]:g==1?uL[1]:g==2?uL[2]:uL[3]; vec3 V=normalize(cameraPosition-vP), N=normalize(vN); bool innen=!gl_FrontFacing; if(innen) N=-N;
      vec3 D=-V, m=vec3(0.,.085,0.)-(vO+(cameraPosition-vP)); float b=dot(m,D); float d2=max(dot(m,m)-b*b,0.);   // Abstand des Sehstrahls zur Birne
      float kern=exp(-d2/.00042), hof=exp(-d2/.0042), nv=max(dot(N,V),0.);
      float rand=smoothstep(.016,.002,vO.y), hals=smoothstep(.150,.198,vO.y);
      float koerper=(.17+.46*hof+.15*(1.-nv))*(1.-.62*hals)*(.88+.12*smoothstep(.0,.05,vO.y))+rand*.42;
      vec3 glut=f*(vec3(1.,.86,.62)*koerper*1.05+vec3(1.,.93,.78)*kern*6.); if(innen) glut=f*vec3(1.,.9,.72)*(1.7+4.*hof+16.*kern);
      vec3 E=uL[5]*mix(.05,.15,smoothstep(-.4,.9,N.z))+uL[4]*.05;
      vec3 R=reflect(-V,N); float F=.04+.96*pow(1.-nv,5.);
      vec3 c=glut+vec3(.80,.74,.64)*E+textureLod(tRaum,R,1.5).rgb*uRaum*F*.8+uL[5]*F*smoothstep(.1,.9,R.z)*.4;
      gl_FragColor=vec4(c,1.); }`
};

// Trinkgläser: nur Spiegelung und dunkler Rand
export const KLAR = {
  ecken: /* glsl */`varying vec3 vP,vN; void main(){ vP=position; vN=normal; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,
  flaechen: /* glsl */`varying vec3 vP,vN; uniform vec3 uL[6]; uniform samplerCube tRaum; uniform float uRaum; uniform vec3 uRaumTag; uniform vec4 uKerze[4];
    void main(){ vec3 V=normalize(cameraPosition-vP),N=normalize(vN); if(!gl_FrontFacing)N=-N; float nv=max(dot(N,V),0.),F=.04+.96*pow(1.-nv,4.); vec3 R=reflect(-V,N);
      vec3 c=vec3(.9,.66,.42)*uRaum*(.012+.13*pow(1.-nv,2.))+(textureLod(tRaum,R,.6).rgb*uRaum*3.+uRaumTag*smoothstep(.0,.8,R.z))*F; for(int i=0;i<4;i++){ vec3 l=uKerze[i].xyz-vP; c+=vec3(1.,.55,.20)*uKerze[i].w*.0011/(dot(l,l)+.0011)*(.4+F); }
      float a=.05+.30*pow(1.-nv,2.5); gl_FragColor=vec4(c,a); }`
};

export const FLAMME = {
  ecken: /* glsl */`attribute vec4 aOrt; varying vec2 vQ; varying float vI; uniform vec4 uKerze[4]; uniform float uZeit; void main(){ vQ=position.xy; int i=int(aOrt.w+.5); vI=uKerze[i].w; float fl=sin(uZeit*7.+aOrt.w*9.)*.5+sin(uZeit*12.3+aOrt.w*4.)*.3;
      vec4 m=viewMatrix*vec4(aOrt.xyz,1.); m.xy+=vec2(position.x*.020+fl*.0012*(position.y+1.),position.y*.024*(1.+.05*fl)+.004); gl_Position=projectionMatrix*m; }`,
  flaechen: /* glsl */`varying vec2 vQ; varying float vI; void main(){ vec2 q=vQ; q.y=q.y*.5+.5; float b=.42*sqrt(max(q.y,0.))*(1.-q.y)*2.1; float k=smoothstep(b,b*.35,abs(q.x))*smoothstep(0.,.06,q.y)*smoothstep(1.,.9,q.y); float hof=exp(-dot(vQ,vQ)*3.2);
      vec3 c=mix(vec3(1.,.42,.10),vec3(1.,.86,.55),k)*(k*14.+hof*.8)*vI; gl_FragColor=vec4(c,0.); }`
};

// Schaufensterglas: Raum dahinter, davor die Straße im Spiegel (Bäume 11 m, Häuser 70 m entfernt)
export const SCHEIBE = {
  ecken: /* glsl */`attribute vec4 aScheibe; varying vec3 vP; varying vec4 vS; void main(){ vP=position; vS=aScheibe; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,
  flaechen: /* glsl */`varying vec3 vP; varying vec4 vS; uniform sampler2D tInnen,tFern,tNah,tRausch; uniform vec2 uF; uniform float uTag,uStadt; uniform vec3 uDaemm; uniform vec4 uMassF,uMassN; uniform float uUnschF,uUnschN;
    void main(){
      vec2 w=texture2D(tRausch,vP.xy*.085+vS.xy*7.).rg-.5; vec3 N=normalize(vec3(vS.xy+w*.020,1.)), D=normalize(vP-cameraPosition), R=reflect(D,N);
      float c=clamp(-dot(D,N),0.,1.), F=.04+.96*pow(1.-c,5.); F=1.-pow(1.-F,2.6);
      vec3 innen=texture2D(tInnen,gl_FragCoord.xy/uF+w*.0016).rgb*vS.z;
      float z=max(R.z,.05); vec2 qf=vP.xy+R.xy*(70./z), qn=vP.xy+R.xy*(11./z);
      vec4 f=textureLod(tFern,(qf-uMassF.xz)/(uMassF.yw-uMassF.xz),uUnschF), n=textureLod(tNah,(qn-uMassN.xz)/(uMassN.yw-uMassN.xz),uUnschN);
      vec3 fern=f.rgb*uTag+f.rgb*uDaemm+vec3(1.,.66,.36)*f.a*uStadt, nah=n.rgb*(uTag*.8+uDaemm*.5);
      // eine Laterne auf der anderen Straßenseite
      vec2 l=qn-vec2(-5.6,4.5); vec3 lat=vec3(1.,.74,.44)*uStadt*(.22*smoothstep(.26,.10,length(l))+.05*exp(-dot(l,l)*1.2));
      vec3 sp=mix(fern,vec3(0.),n.a)+nah+lat;
      float staub=texture2D(tRausch,vP.xy*.9).a*texture2D(tRausch,vP.xy*.21+.4).r; vec3 schleier=(uTag*vec3(1.,.90,.86)+uDaemm)*staub*.012;
      gl_FragColor=vec4(innen*(1.-F)*vec3(.93,.95,.92)+sp*F*vS.w+schleier,1.); }`
};

export const UNSCHARF = /* glsl */`
  varying vec2 vUv; uniform sampler2D tA,tT; uniform vec2 uF; uniform float uNah,uFern,uFok,uBl; uniform vec4 uAus;
  float tiefe(vec2 u){ float z=textureLod(tT,u,0.).r; return uNah*uFern/(uFern-z*(uFern-uNah)); }
  float kreis(float d){ return min(uBl*abs(1./uFok-1./d),uBl*.20); }
  void main(){
    if(vUv.x<uAus.x||vUv.y<uAus.y||vUv.x>uAus.z||vUv.y>uAus.w){ gl_FragColor=vec4(0.); return; }
    float d=tiefe(vUv), c=kreis(d); vec4 s=vec4(textureLod(tA,vUv,0.).rgb,1.);
    float w=6.2831*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))); vec2 px=vec2(uF.y/uF.x,1.); float gr=uBl*.20;
    float weit=0.;
    for(int i=0;i<PROBEN;i++){ float r=sqrt((float(i)+.5)/float(PROBEN)),a=w+float(i)*2.39996; vec2 u=vUv+vec2(cos(a),sin(a))*px*r*gr; float ds=tiefe(u),cs=kreis(ds); if(ds>d) cs=min(cs,c*1.4);
      float g=smoothstep(r*gr-2./uF.y,r*gr+2./uF.y,cs); s+=vec4(min(textureLod(tA,u,0.).rgb,vec3(7.)),1.)*g; }
    gl_FragColor=vec4(s.rgb/s.a,clamp(max(c,(s.a-1.)/float(PROBEN)*gr)*uF.y/24.,0.,1.));
  }`;
export const MISCHEN = /* glsl */`varying vec2 vUv; uniform sampler2D tA,tB; uniform vec2 uH; void main(){ vec3 s=textureLod(tA,vUv,0.).rgb; vec4 b=vec4(0.); float g=0.;
    for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ float k=(x==0?2.:1.)*(y==0?2.:1.); b+=textureLod(tB,vUv+vec2(x,y)*uH,0.)*k; g+=k; } b/=g;
    gl_FragColor=vec4(mix(s,b.rgb,smoothstep(.02,.10,b.a)),1.); }`;
export const AB = /* glsl */`varying vec2 vUv; uniform sampler2D t; uniform vec2 uP; uniform float uSchw; void main(){ vec3 s=vec3(0.); float g=0.;
    for(int y=-1;y<=2;y++)for(int x=-1;x<=2;x++){ vec3 c=textureLod(t,vUv+(vec2(x,y)-.5)*uP,0.).rgb; float w=1./(1.+max(c.r,max(c.g,c.b))); s+=c*w; g+=w; } s/=g; float h=max(s.r,max(s.g,s.b)); gl_FragColor=vec4(s*(uSchw>0.?smoothstep(uSchw,uSchw*3.,h):1.),1.); }`;
export const AUF = /* glsl */`varying vec2 vUv; uniform sampler2D t,tD; uniform vec2 uP; uniform float uW; void main(){ vec3 s=vec3(0.); for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++) s+=textureLod(t,vUv+vec2(x,y)*uP,0.).rgb*(x==0?2.:1.)*(y==0?2.:1.)/16.; gl_FragColor=vec4(textureLod(tD,vUv,0.).rgb+s*uW,1.); }`;

export const SCHLUSS = /* glsl */`
  varying vec2 vUv; uniform sampler2D tC,tB; uniform vec2 uF; uniform float uBel,uBluete,uSchleier,uKorn,uVig,uUnten; uniform vec3 uRose;
  vec3 film(vec3 x){ x=clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); return mix(vec3(dot(x,vec3(.2126,.7152,.0722))),x,.92); }
  vec3 ton(vec3 c){ c=film(c*uBel); return mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c)); }
  vec3 bl; vec3 hole(vec2 u){ return ton(textureLod(tC,u,0.).rgb+bl); }
  float hl(vec3 c){ return dot(c,vec3(.299,.587,.114)); }
  void main(){
    vec2 e=1./uF; bl=textureLod(tB,vUv,0.).rgb*uBluete; vec3 m=hole(vUv);
    float lm=hl(m),a=hl(hole(vUv+e*vec2(-1,-1))),b=hl(hole(vUv+e*vec2(1,-1))),c=hl(hole(vUv+e*vec2(-1,1))),d=hl(hole(vUv+e*vec2(1,1)));
    float lo=min(lm,min(min(a,b),min(c,d))),hi=max(lm,max(max(a,b),max(c,d))); vec3 f=m;
    if(hi-lo>max(.035,hi*.09)){ vec2 r=vec2(-((a+b)-(c+d)),(a+c)-(b+d)); float q=1./(min(abs(r.x),abs(r.y))+max((a+b+c+d)*.03125,.0078)); r=clamp(r*q,-6.,6.)*e;
      vec3 A=.5*(hole(vUv+r*(1./3.-.5))+hole(vUv+r*(2./3.-.5))), B=A*.5+.25*(hole(vUv-r*.5)+hole(vUv+r*.5)); float lb=hl(B); f=(lb<lo||lb>hi)?A:B; }
    vec2 v=vUv-.5; f*=1.-uVig*smoothstep(.12,.62,dot(v,v)*1.6); f*=1.-uUnten*smoothstep(.44,.10,vUv.y);
    // Anschluss an den hellen Abschnitt darüber
    f=mix(f,uRose,uSchleier*(.08+.92*smoothstep(.40,1.02,vUv.y)));
    float k=fract(52.9829189*fract(dot(gl_FragCoord.xy+uKorn*vec2(47.,17.),vec2(.06711056,.00583715))))-.5; f+=k*.016;
    gl_FragColor=vec4(f,1.);
  }`;

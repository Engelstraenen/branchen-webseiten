/* Gemeinsame Shader-Bausteine: Licht im Studio, Haarform, Gewebe, aufgeschnittene Haarkanäle. */
export const BASIS = /* glsl */`
  uniform sampler2D uTex; uniform vec3 uBlock; uniform float uPuls;
  vec3 s(float r,float g,float b){ return pow(vec3(r,g,b)/255.,vec3(2.2)); }
  float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
  vec3 studio(vec3 r){
    vec3 c=mix(vec3(.40,.36,.42),vec3(.84,.83,.89),smoothstep(-.35,.85,r.y));
    float a=smoothstep(.60,.84,dot(r,normalize(vec3(-.5,.72,.52))));
    float b=smoothstep(.13,.02,abs(r.x-.70))*smoothstep(-.45,.05,r.y)*smoothstep(.95,.5,r.y);
    return c+a*vec3(1.45,1.40,1.36)+b*vec3(.75,.76,.82); }
  float ggx(vec3 n,vec3 l,vec3 v,float a){ vec3 h=normalize(l+v); float d=max(dot(n,h),0.); a*=a; float k=d*d*(a*a-1.)+1.; return a*a/(3.1416*k*k)*max(dot(n,l),0.); }
  const vec3 LICHT=vec3(-.462,.665,.587);
  float licht(vec3 n,float um){ return max(0.,(dot(n,LICHT)+um)/(1.+um)); }`;

export const FORM = /* glsl */`
  // w = Tiefe minus Wurzeltiefe (0 = unterstes Ende), g = 1 Wachstum .. 0 Ruhe
  float haarR(float w,float g){
    float an=mix(.027,.098,smoothstep(-.44,-.15,w)), te=mix(.024,.043,smoothstep(-.15,-.055,w));
    float r=mix(te,an,g), e=mix(.045,.115,g), q=clamp((w+e)/e,0.,1.);
    return r*sqrt(max(0.,1.-q*q)); }
  float kanalR(float w,float g){
    float an=mix(.080,.150,smoothstep(-.50,-.16,w)), te=mix(.072,.086,smoothstep(-.25,-.06,w));
    float r=mix(te,an,g), e=mix(.08,.15,g), q=clamp((w+e-.055)/e,0.,1.);
    return r*sqrt(max(0.,1.-q*q)); }`;

/* Schnittfläche vorn: Gewebe, darin die vorderste Reihe Haarkanäle im Längsschnitt */
export const SCHNITT = /* glsl */`
  uniform vec4 uA[VORN]; // x, Neigung, Bogen, Tiefe
  uniform vec4 uB[VORN]; // Zwiebel, Strang, Kanal, Dicke
  uniform vec4 uC[VORN]; // Hitze bis, Hitze, matt, Hub
  vec3 gewebe(vec2 p,out vec3 n,out float nass){
    float d=-p.y;
    vec4 gross=texture2D(uTex,p*.23), f=texture2D(uTex,vec2(p.x*.42+gross.r*.10,p.y*.62-gross.r*.16)), k=texture2D(uTex,p*1.9);
    vec3 c=mix(s(231.,176.,158.),s(240.,199.,182.),smoothstep(.05,.75,d+gross.r*.25-.12));
    c=mix(c,s(244.,214.,196.),smoothstep(.7,1.5,d+gross.r*.3-.15));
    float faser=f.g; c*=.955+.09*faser; c*=.93+.14*gross.r; c=mix(c,c*vec3(1.04,.95,.93),k.r*.45);
    float hoch=faser*.7+k.r*.25;
    // weiches Polster ganz unten
    float tf=smoothstep(1.45,1.95,d+(gross.r-.5)*.5); c=mix(c,s(247.,222.,204.),tf*.75);
    // Oberhaut: dünner Saum mit welliger Unterkante
    float welle=.082+.020*sin(p.x*17.+gross.r*9.)+.016*(k.r-.5);
    float ob=1.-smoothstep(welle-.012,welle+.012,d);
    c=mix(c,mix(s(214.,150.,122.),s(196.,128.,106.),smoothstep(.0,welle,d)),ob);
    c=mix(c,s(172.,106.,96.),.40*exp(-pow((d-welle)/.014,2.)));
    c=mix(c,s(232.,190.,166.),smoothstep(.022,.004,d));
    nass=1.; float e=.012;
    float hx=texture2D(uTex,vec2((p.x+e)*.42+gross.r*.10,p.y*.62-gross.r*.16)).g*.7+texture2D(uTex,(p+vec2(e,0.))*1.9).r*.25;
    float hy=texture2D(uTex,vec2(p.x*.42+gross.r*.10,(p.y+e)*.62-gross.r*.16)).g*.7+texture2D(uTex,(p+vec2(0.,e))*1.9).r*.25;
    float h0=faser*.7+k.r*.25; vec2 g=vec2(hx-h0,hy-h0)/e*.026*(1.-.6*tf);
    n=normalize(vec3(-g,1.));
    return c; }
  // Abstand zur Kanalwand der vordersten Reihe (negativ = innen)
  float imKanal(vec2 p){ float m=1.; float d=-p.y; for(int i=0;i<VORN;i++){ vec4 a=uA[i]; float xc=a.x+a.y*d+a.z*d*d; if(abs(p.x-xc)>.3) continue; m=min(m,abs(p.x-xc)-kanalR(d-a.w,uB[i].x)*mix(.0,1.,uB[i].z)); } return m; }
  vec3 kanaele(vec2 p,vec3 c,inout vec3 n,inout float nass,float px){
    float d=-p.y;
    for(int i=0;i<VORN;i++){
      vec4 a=uA[i],b=uB[i],h=uC[i]; float st=a.y+2.*a.z*d, xc=a.x+a.y*d+a.z*d*d; float u=(p.x-xc)/sqrt(1.+st*st); if(abs(u)>.42) continue;
      float w=d-a.w, g=b.x, ka=b.z, sicht=smoothstep(0.,.35,ka);
      float R=kanalR(w,g)*mix(.12,1.,ka), innen=kanalR(w+mix(.024,.036,g),g)*mix(.12,1.,ka)-mix(.022,.034,g)*mix(.3,1.,ka)*smoothstep(.05,-.10,w), au=abs(u);
      float da=au-R, unten=step(w,.056);
      // weicher Schatten um den Kanal
      float um=smoothstep(.12,0.,max(da,0.))*smoothstep(.22,.0,w)*sicht; c*=1.-.17*um*vec3(.75,1.,.9);
      // Epithelstrang (Übergang) und Haarpapille unterhalb des Kolbens
      float sL=.34*b.y, strang=b.y*smoothstep(px,-px,au-.017)*smoothstep(.0,.03,w)*smoothstep(sL+.02,sL-.02,w);
      c=mix(c,s(206.,150.,164.),strang*.8);
      float pw=mix(.115,sL+.05,step(.02,b.y)); float pr=length(vec2(u,(w-pw)*.86)); float frei=(1.-g)*sicht;
      c*=1.-.20*frei*smoothstep(.085,.035,pr); c=mix(c,mix(s(236.,184.,196.),s(203.,138.,158.),smoothstep(.0,.05,pr)),frei*smoothstep(.040+px,.040-px,pr));
      // Kanalwand: helle Hülle mit feiner Haut
      float band=smoothstep(px,-px,da)*unten*sicht;
      float inn=smoothstep(px,-px,au-innen)*smoothstep(.0,.014,innen);
      vec3 cb=mix(s(222.,166.,170.),s(242.,203.,198.),smoothstep(R,innen,au)); cb*=.95+.1*texture2D(uTex,vec2(u*3.,d*2.2)).r;
      c=mix(c,cb,band); c=mix(c,s(166.,100.,122.),band*.75*smoothstep(.0075+px*.5,.002,abs(da+.004)));
      n=normalize(mix(n,vec3(clamp(u*22.,-1.,1.)*.35,0.,1.),band*.6));
      float un=clamp(u/max(innen,.001),-1.,1.);
      vec3 cn=mix(s(150.,92.,112.),s(214.,156.,162.),un*un*.8+.1*un); // Hohlkehle: Tiefe dunkler, rechte Wand heller
      c=mix(c,cn,inn*sicht*ka); n=normalize(mix(n,vec3(-un*.8,0.,1.),inn*sicht)); nass=mix(nass,1.1,band);
      // Zwiebel im Schnitt
      float wh=w+h.w, r=haarR(wh,g)*b.w, zs=g*step(.02,b.w)*smoothstep(-.50,-.46,wh);
      if(zs>.0&&wh<.02){
        float im=smoothstep(px,-px,au-r)*zs;
        float t=clamp((wh+.40)/.40,0.,1.); float zelle=texture2D(uTex,vec2(u*2.6+wh*.4*clamp(u*40.,-1.,1.),wh*.55)).g;
        vec3 dunkel=mix(s(44.,24.,38.),s(92.,54.,74.),smoothstep(.45,1.,au/max(r,.001))*.75+.25*zelle*t);
        dunkel=mix(dunkel,s(150.,128.,136.),h.z*.8);
        // Papille: Tropfen, der von unten in die Zwiebel ragt
        float ph=clamp((wh+.205)/.205,0.,1.05), pb=.043*pow(max(0.,sin(min(ph/.80,1.)*1.5708)),1.15)*(1.-.32*smoothstep(.55,1.05,ph)); float pp=smoothstep(px,-px,au-pb)*step(-.205,wh);
        vec3 cp=mix(s(240.,192.,202.),s(196.,124.,150.),smoothstep(.05,1.,au/max(pb,.001))); cp*=.92+.16*texture2D(uTex,vec2(u*2.2,wh*1.3)).g; cp=mix(cp,s(206.,140.,162.),smoothstep(.45,1.,ph)*.6); cp=mix(cp,s(214.,196.,200.),h.z*.7);
        dunkel=mix(dunkel,s(120.,74.,96.),smoothstep(pb+.012,pb,au)*step(-.2,wh)*.7);
        vec3 cz=mix(dunkel,cp,pp);
        float ho=h.y*smoothstep(h.x+.10,h.x-.08,d); cz=mix(cz,mix(s(238.,120.,88.),s(255.,196.,160.),pp*.7),ho*.86);
        c=mix(c,cz,im); n=normalize(mix(n,vec3(u/max(r,.01)*.55,-.15,1.),im)); nass=mix(nass,1.25,im);
      }
      // Wärmehof um die getroffene Wurzel
      c=mix(c,s(250.,164.,130.),h.y*g*.60*smoothstep(a.w-.1,a.w+.18,h.x)*exp(-pow(length(vec2(u,(w+.12)*.7))/.20,2.))*(1.-inn*.6));
    }
    return c; }
  // Licht auf der feuchten Schnittfläche
  vec3 beleuchte(vec3 c,vec3 n,float nass,vec3 p,vec3 v){
    float d=-p.y; float b=licht(n,.55); vec3 o=c*(.50+.56*b);
    float kante=exp(-min(uBlock.x*.5-abs(p.x),d+.02)*7.); o+=c*vec3(.30,.16,.13)*kante*.55; // Durchscheinen an den Rändern
    o*=mix(1.,.90,smoothstep(.4,2.,d))*mix(vec3(1.),vec3(.97,.95,1.02),smoothstep(.6,2.,d));
    o+=c*vec3(1.,.72,.52)*uPuls*.34*exp(-d*1.25);
    float f=.03+.32*pow(1.-max(dot(n,v),0.),4.); o+=(studio(reflect(-v,n))*f+ggx(n,LICHT,v,.26)*.040)*nass*.75;
    return o; }`;

export const HAUT_OBEN = /* glsl */`
  uniform vec4 uGel; // Mitte x, z, halbe Breite, halbe Tiefe
  uniform float uKopfY;
  vec3 hautOben(vec2 p,vec3 v,vec3 ng){
    vec4 a=texture2D(uTex,p*.16),k=texture2D(uTex,p*1.15); float e=.010;
    float h0=smoothstep(0.,.32,k.b)+k.a*.25, hx=smoothstep(0.,.32,texture2D(uTex,(p+vec2(e,0.))*1.15).b)+texture2D(uTex,(p+vec2(e,0.))*1.15).a*.25, hy=smoothstep(0.,.32,texture2D(uTex,(p+vec2(0.,e))*1.15).b)+texture2D(uTex,(p+vec2(0.,e))*1.15).a*.25;
    vec2 q=abs(p-uGel.xy)-uGel.zw*vec2(1.10,1.18)+.35; float sd=length(max(q,0.))+min(max(q.x,q.y),0.)-.35+(a.r-.5)*.34;
    float gel=smoothstep(.05,-.05,sd), wulst=exp(-pow((sd+.05)/.045,2.));
    vec2 g=vec2(hx-h0,hy-h0)/e*mix(.0062,.0020,gel); vec3 n=normalize(ng+vec3(-g.x,0.,-g.y)+vec3((a.r-.5)*.25,0.,(a.g-.5)*.25)*gel+vec3(sign(p.x-uGel.x),0.,sign(p.y-uGel.y))*wulst*.35);
    vec3 c=mix(s(214.,157.,128.),s(226.,174.,147.),a.r); c=mix(c,s(206.,140.,118.),.35*k.r); c*=.955+.045*smoothstep(0.,.3,k.b); c=mix(c,c*vec3(.93,.88,.88),gel*.35);
    vec2 u=abs(p-uGel.xy)-uGel.zw+.12; float sk=length(max(u,0.))+min(max(u.x,u.y),0.)-.12; float nah=exp(-uKopfY*2.6);
    c*=1.-.62*nah*smoothstep(.34+uKopfY*.5,-.05,sk);
    vec3 o=c*(.52+.60*licht(n,.45)); o+=c*vec3(1.,.72,.52)*uPuls*.22*smoothstep(.5,-.1,sk);
    float f=.028+.5*pow(1.-max(dot(n,v),0.),5.); o+=studio(reflect(-v,n))*f*mix(.42,1.25,gel)+ggx(n,LICHT,v,mix(.42,.13,gel))*mix(.035,.05,gel); 
    return o; }`;

export const RAUSCH = /* glsl */`
  varying vec2 vUv;
  float h1(vec2 p,vec2 m){ p=mod(p,m); p=fract(p*vec2(.1031,.1030)+.017); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x*7.13); }
  vec2 h2(vec2 p,float m){ return vec2(h1(p,vec2(m)),h1(mod(p,m)+vec2(31.,57.),vec2(999.))); }
  float vn(vec2 p,vec2 m){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i,m),h1(i+vec2(1,0),m),f.x),mix(h1(i+vec2(0,1),m),h1(i+vec2(1,1),m),f.x),f.y); }
  float fbm(vec2 u,float m){ float a=.5,o=0.; for(int i=0;i<5;i++){ o+=a*vn(u*m,vec2(m)); m*=2.; a*=.5; } return o/.97; }
  float vn1(vec2 p,float m){ return vn(p,vec2(m)); }
  void main(){ vec2 u=vUv;
    float r=fbm(u,5.);
    // Fasern: langgezogenes Rauschen, vom groben Rauschen verbogen
    vec2 w=u+vec2(fbm(u+.37,3.)-.5,fbm(u+.71,3.)-.5)*.20; float f=0.; 
    f+=.55*(1.-abs(2.*vn(vec2(w.x*8.,w.y*40.),vec2(8.,40.))-1.)); f+=.45*vn(vec2(w.x*20.,w.y*100.),vec2(20.,100.));
    // Hautfelder: Abstand zur Zellgrenze
    float m=22.; vec2 p=(u+vec2(vn1(u*44.,44.)-.5,vn1(u*44.+9.,44.)-.5)*.018)*m, i=floor(p),q=fract(p); float d1=9.,d2=9.;
    for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ vec2 o=vec2(x,y); vec2 c=o+.12+.76*h2(i+o,m)-q; float d=dot(c,c); if(d<d1){d2=d1;d1=d;} else if(d<d2) d2=d; }
    gl_FragColor=vec4(r,f,sqrt(d2)-sqrt(d1),vn1(u*160.,160.)); }`;

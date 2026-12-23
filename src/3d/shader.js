// Gemeinsame Lichtfunktionen und die fünf Oberflächen der Bühne
const KOPF=/*glsl*/`
precision highp float;
uniform sampler2D uStr,uMar,uA,uB,uH;   // Straße rundum, Stein, Welt links, Welt rechts, Halle
uniform vec4 uRa,uRb;                   // Bildausschnitt je Welt: Versatz, Maß
uniform float uModus,uSplit,uGrad,uKlar,uZa,uZb,uGen;
uniform vec2 uPix;
vec3 hell(vec3 c){return pow(c,vec3(2.2));}
vec3 ton(vec3 x){vec3 s=.62+.38*(1.-exp(-(max(x,.62)-.62)/.38));x=mix(x,s,step(.62,x));return pow(max(x,0.),vec3(1./2.2));}
vec2 rund(vec3 d){return vec2(atan(d.z,d.x)*.15915494+.5,asin(clamp(d.y,-1.,1.))*.31830989+.5);}
vec3 strasse(vec3 d,float l){vec3 c=hell(textureLod(uStr,rund(d),l).rgb);float h=max(c.g,c.b);return c*(1.+1.7*h*h*h);}
vec3 foto(sampler2D t,vec2 p,float l){return hell(textureLod(t,clamp(p,.02,.98),l).rgb);}
vec3 halle(vec3 d,float l){return foto(uH,vec2(.5+.46*d.x,.42+.5*d.y),l+1.5)*mix(.75,1.5,smoothstep(.1,.8,d.y));}
float strei(float a){return pow(.5+.5*sin(a),2.);}
vec3 welten(vec3 d,float l){
  float az=atan(d.x,abs(d.z)+.12);vec2 p=vec2(.5+.30*az,.45+.42*d.y);
  vec3 a=foto(uA,p,l+2.),b=foto(uB,p,l+2.),c=mix(a,b,smoothstep(-.5,.5,d.x+.25*d.z));
  float k=.22+1.9*strei(az*4.3+.7)*(.55+.45*smoothstep(-.6,.7,d.y));      // Lichtbahnen und dunkle Felder im Raum
  return mix(vec3(dot(c,vec3(.3,.6,.1))),c,.8)*k;
}
vec3 umwelt(vec3 P,vec3 d,float l){
  if(uModus>.5)return welten(d,l);
  float w=.05+.12*l*.3;
  vec3 c=mix(halle(d,l)*.85,strasse(d,l),smoothstep(-.06,.06,d.z));
  float r=length(P.xz);
  if(r<1.77&&P.y<3.32){                                                  // unter der Trommeldecke
    if(d.y>.05){vec2 q=P.xz+d.xz*(3.3-P.y)/d.y;float e=length(q);c=mix(c,vec3(.20,.135,.065)*(1.+3.5*smoothstep(.16,.0,abs(e-.95))),smoothstep(1.85,1.6,e));}
    if(d.y<-.02){vec2 q=P.xz-d.xz*P.y/d.y;c=mix(c,vec3(.035,.028,.022),smoothstep(1.85,1.6,length(q)));}
    return c;
  }
  if(d.y<-.02){vec3 q=P-d*(P.y/d.y);c=mix(c,vec3(.52,.49,.44)*(.55+.45*smoothstep(0.,2.5,q.z)),smoothstep(-.2,.3,q.z)*smoothstep(9.,4.,q.z));}
  float sx=d.x<0.?-1.:1.,t=(sx*3.4-P.x)/(abs(d.x)<1e-3?sx*1e-3:d.x);vec3 q=P+d*t;
  c=mix(c,vec3(.60,.54,.46)*(.25+.75*smoothstep(-.1,.75,q.z)),step(0.,t)*smoothstep(-.5-w,-.4+w,q.z)*smoothstep(.76+w,.70-w,q.z)*step(q.y,5.15)*step(0.,q.y));
  if(d.y>.02){t=(5.15-P.y)/d.y;q=P+d*t;c=mix(c,vec3(.42,.37,.31)*(.3+.7*smoothstep(0.,.75,q.z)),step(0.,t)*smoothstep(-.5-w,-.4+w,q.z)*smoothstep(.76+w,.70-w,q.z)*step(abs(q.x),3.4));}
  return c;
}
// Bildschirm-Ausschnitt der Welten, 0..1 von links unten
vec3 bild(sampler2D t,vec4 r,float da,vec2 p){vec2 u=r.xy+r.zw*p;
  u=1.-abs(1.-abs(u));vec3 c=texture(t,u,-.6).rgb;return mix(vec3(.90,.87,.81),c,da);}
vec3 hinten(vec2 p,vec3 d){
  if(uModus>.5)return p.x<uSplit?bild(uA,uRa,uZa,p):bild(uB,uRb,uZb,p);
  vec3 h=bild(uB,uRb,uZb,p);
  if(uGrad<.999){vec2 u=1.-abs(1.-abs(uRb.xy+uRb.zw*p));vec3 l=hell(mix(textureLod(uB,u,1.7*(1.-uGrad)).rgb,h,uGrad));l=mix(l*l*.62+l*.05,l,uGrad)*mix(vec3(1.08,.90,.66),vec3(1),uGrad);h=ton(l);}
  if(d.z<=0.)return h;
  return ton(pow(hell(textureLod(uStr,rund(d),0.).rgb),vec3(1.18))*.95);
}
float zuf(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453);}
`
const PUNKT=/*glsl*/`
attribute vec3 tang;attribute vec4 licht;
varying vec3 vP,vN,vT;varying vec2 vU;varying vec4 vL;varying vec3 vO;
void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vO=position;vN=mat3(modelMatrix)*normal;vT=mat3(modelMatrix)*tang;vU=uv;vL=licht;gl_Position=projectionMatrix*viewMatrix*w;}`
const EIN=KOPF+/*glsl*/`varying vec3 vP,vN,vT,vO;varying vec2 vU;varying vec4 vL;\n`

export const messing={vertexShader:PUNKT,fragmentShader:EIN+/*glsl*/`
void main(){
  vec3 V=normalize(cameraPosition-vP),N=normalize(vN),G=normalize(vT);float art=floor(vL.a*5.+.5);
  vec3 lt=vL.rgb*vL.rgb;
  if(art>1.5){ // Sauberlaufmatte
    float k=texture(uMar,vP.xz*3.).b,s=.5+.5*sin(vP.x*220.);vec3 R=reflect(-V,N);
    vec3 c=vec3(.060,.050,.041)*(.6+.6*k)*(.85+.15*s)*(.4+1.6*lt.r+lt.b);c+=umwelt(vP,R,4.)*(.02+.25*pow(1.-max(dot(N,V),0.),4.));gl_FragColor=vec4(ton(c),1.);return;}
  if(art>.5){vec3 c=vec3(.012,.0105,.009)*(.4+2.*lt.r+lt.b)+umwelt(vP,reflect(-V,N),4.5)*.035*(.2+vL.r);gl_FragColor=vec4(ton(c),1.);return;}
  vec3 T=normalize(cross(N,G));
  // Bürstung: feine Riefen längs, Glanz läuft quer auseinander
  float a=texture(uMar,vec2(vU.x*.11,vU.y*17.)).b-.5,b=texture(uMar,vec2(vU.x*.07+.3,vU.y*1.3)).r-.5;
  N=normalize(N+T*(a*.030+b*.012)+G*b*.010);
  float nv=max(dot(N,V),0.);
  vec3 e=vec3(0);float g=0.;
  for(int i=-2;i<=2;i++){float f=float(i),q=exp(-f*f*.32);vec3 M=normalize(N+T*f*.050+G*f*.008);vec3 R=reflect(-V,M);e+=umwelt(vP,R,2.6)*q;g+=q;}
  e/=g;{float h=dot(e,vec3(.3,.6,.1));e*=.20+2.1*h*h/(h*h+.17);e/=1.+.18*max(h-1.,0.);}
  float oc=uModus>.5?clamp(.45+1.2*vL.b,0.,1.):clamp(lt.r*1.15+lt.b*1.0+lt.g*.35+.05,0.,1.);
  vec3 F0=vec3(.70,.475,.215)*(1.+.16*a+.12*b);vec3 F=F0+(vec3(.95,.86,.70)-F0)*pow(1.-nv,5.);
  vec3 c=F*e*mix(oc,1.,.12)*1.12;
  c+=F0*(lt.r*.10+lt.b*.10+(uModus>.5?.035:0.));
  gl_FragColor=vec4(ton(c),1.);
}`}

const TAG=/*glsl*/`vec3 tag(vec3 l){l*=l;l=l*.90+vec3(.045,.02,.05);return l.r*vec3(.92,.965,1.03)+l.g*vec3(.60,.572,.535)+l.b*vec3(.78,.725,.655);}\n`
export const marmor={vertexShader:PUNKT,fragmentShader:EIN+TAG+/*glsl*/`
uniform vec3 uMarmor;
float fuge(float x,float w){float a=abs(x),f=fwidth(x);return (1.-smoothstep(w-f*.5,w+f,a))*min(1.,w*2.2/max(f,1e-4));}
void main(){
  vec3 V=normalize(cameraPosition-vP),N=normalize(vN);float art=floor(vL.a*5.+.5);
  vec2 id=vec2(0);float f=0.,kante=0.;vec2 q=vU;
  if(art==1.||art==3.){
    float y=vP.y,b=art==1.?.84:6.82,h=.735;
    if(y>b&&(art==1.?y<5.99:true)){float r=(y-b)/h,k=floor(r);id.y=k+1.;float dy=(r-floor(r+.5))*h;if(floor(r+.5)>.5||art==3.)f=fuge(dy,.006);kante=smoothstep(.022,.0,dy)*step(0.,dy);
      if(abs(vP.x)>5.87||art==3.){float L=1.46,x=(art==3.?vP.x+.73:abs(vP.x))/L+.5*mod(k,2.);id.x=floor(x)+1.;f=max(f,fuge((x-floor(x+.5))*L,.005));}}
    else{float L=2.2,x=art==3.?vP.x/L+.5:abs(vP.x)/L+.17;id=vec2(floor(x),-3.);if(abs(vP.x)>5.87||art==3.)f=fuge((x-floor(x+.5))*L,.004);}
    id.x+=vP.x<0.&&art==1.?17.:0.;if(art==1.)id.x+=floor(abs(vP.x)*1.02);
  }else if(art==2.){float s=vU.x,L=1.47,r=s/L+.12;id=vec2(floor(r),abs(vN.y)>.7||abs(vP.x)<3.39?3.:vP.x>0.?5.:9.);f=fuge((r-floor(r+.5))*L,.004);q=vU.yx;}
  float z=zuf(id+3.7),z2=zuf(id.yx+11.1);
  vec2 u=(q.yx*vec2(.42,.27)+vec2(z,z2)*7.);vec2 dx=dFdx(q.yx)*vec2(.42,.27),dy=dFdy(q.yx)*vec2(.42,.27);
  vec3 m=textureGrad(uMar,u,dx,dy).rgb;float k=texture(uMar,q*2.3).b;
  vec3 c=uMarmor*vec3(.98,.99,1.02)*(1.+.19*(m.r-.55)+.07*(k-.5)+.085*(z-.5));
  c=mix(c,c*vec3(.80,.77,.735),m.g*.7);c*=mix(vec3(1.),vec3(1.02,.985,.95),z2*.8);
  c*=1.-.44*f;c*=1.+.05*kante;
  float al=max(vL.r,vL.b);c*=mix(vec3(.90,.84,.76),vec3(1),smoothstep(.25,.75,al)); // Patina in den Kehlen
  vec3 li=vL.rgb;if(vP.z<-.44)li.b=max(li.b,.93);vec3 o=c*tag(li)*vec3(1.02,1.03,1.05);
  float fr=.03+.32*pow(1.-max(dot(N,V),0.),5.);o+=umwelt(vP+vec3(0,0,1.2),reflect(-V,N),4.5)*fr*vL.r*.55;
  gl_FragColor=vec4(ton(o),1.);
}`}

export const boden={vertexShader:PUNKT,fragmentShader:EIN+TAG+/*glsl*/`
uniform sampler2D uSp;uniform vec3 uMarmor;
float fuge(float x,float w){float a=abs(x),f=fwidth(x);return (1.-smoothstep(w-f*.5,w+f,a))*min(1.,w*2.2/max(f,1e-4));}
void main(){
  vec3 V=normalize(cameraPosition-vP);vec2 q=vP.xz/vec2(1.5,.9);float r=floor(q.y);q.x+=.5*mod(r,2.);vec2 id=floor(q);
  float f=max(fuge((q.x-floor(q.x+.5))*1.5,.0035),fuge((q.y-floor(q.y+.5))*.9,.0035));
  float z=zuf(id),z2=zuf(id.yx+5.);vec2 p=vP.xz*.33+vec2(z,z2)*9.;vec2 dx=dFdx(vP.xz)*.33,dy=dFdy(vP.xz)*.33;if(z2>.5){p=p.yx;dx=dx.yx;dy=dy.yx;}
  vec3 m=textureGrad(uMar,p,dx,dy).rgb;
  vec3 c=uMarmor*vec3(.93,.935,.94)*(1.+.20*(m.r-.55)+.07*(z-.5));c=mix(c,c*vec3(.72,.70,.68),m.g*.7);c*=1.-.4*f;
  vec3 o=c*tag(vL.rgb)*.93;
  float w=max(vP.z-.95,0.),l=.6+min(w*.75,3.2);vec2 s=gl_FragCoord.xy*uPix;s.y=1.-s.y;s+=(m.rb-.5)*.004;
  vec3 sp=vec3(0);float g=0.;for(int i=-2;i<=2;i++){float h=float(i),k=exp(-h*h*.4);sp+=hell(textureLod(uSp,s+vec2(0,h*.006*(.4+w)),l).rgb)*k;g+=k;}sp/=g;
  float fr=.05+.62*pow(1.-max(V.y,0.),4.);fr*=1.-.5*f;
  o=mix(o,sp*vec3(1.,.985,.96),fr*(.75+.35*m.r));
  gl_FragColor=vec4(ton(o),smoothstep(16.5,8.,length(vP.xz*vec2(.8,1.))));
}`}

export const glas={vertexShader:/*glsl*/`
attribute vec3 tang;attribute vec2 mass;varying vec3 vP,vN,vT;varying vec2 vU,vM;
void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vN=mat3(modelMatrix)*normal;vT=mat3(modelMatrix)*tang;vU=uv;vM=mass;gl_Position=projectionMatrix*viewMatrix*w;}`,
fragmentShader:KOPF+/*glsl*/`varying vec3 vP,vN,vT;varying vec2 vU,vM;uniform float uSpiegel;
void main(){
  vec3 V=normalize(cameraPosition-vP),N=normalize(vN),T=normalize(vT);if(dot(N,V)<0.){N=-N;}
  vec2 e=min(vU,vM-vU);float b=min(e.x,e.y),fz=smoothstep(.0215,.0200,b);
  vec2 h=vU+vM*13.7,n=.5*vec2(sin(h.x*2.3+1.3*sin(h.y*1.1))+.5*sin(h.y*3.1+h.x),sin(h.y*1.9+1.1*sin(h.x*1.7))+.5*sin(h.x*2.9-h.y));
  N=normalize(N+(T*n.x+vec3(0,1,0)*n.y)*mix(.004,.011,uGen));
  vec2 k=e.x<e.y?vec2(vU.x<vM.x*.5?-1.:1.,0.):vec2(0.,vU.y<vM.y*.5?-1.:1.);
  vec3 K=normalize(N+(T*k.x+vec3(0,1,0)*k.y)*.30*fz);
  float c=max(dot(K,V),0.),F=.04+.96*pow(1.-c,5.);F=2.*F/(1.+F);
  vec3 R=reflect(-V,K);vec2 p=gl_FragCoord.xy*uPix;if(uSpiegel>.5)p.y=1.-p.y;vec3 r;
  if(uModus>.5){ // die jeweils andere Welt läuft gespiegelt über das Glas
    float az=atan(R.x,abs(R.z)+.05);vec2 q=vec2(.5-.40*az,.45+.55*R.y);
    r=p.x<uSplit?foto(uB,q,1.2):foto(uA,q,1.2);r*=1.15;F=.075+F*.95;
  }else{vec3 q=R;q.y+=.10*uGen*step(0.,q.z)*smoothstep(.55,1.,uGen);r=umwelt(vP,normalize(q),0.);r*=mix(vec3(1),vec3(.86,.99,1.16),uGen*step(0.,q.z)*smoothstep(2.4,3.4,vP.y));F=mix(.0,mix(.17,.62,smoothstep(2.6,3.6,vP.y)),smoothstep(.45,1.,uGen))+F;}
  F=min(F,.93);
  vec3 o=ton(r)*F;float a=F+.045*(1.-F);
  if(fz>0.&&uSpiegel<.5){ // geschliffene Kante bricht das Bild dahinter
    vec3 h=hinten(clamp(p+vec2(k.x*sign(dot(cross(vec3(0,1,0),V),T))*.0-k.x*.035,-k.y*.05),0.,1.),-normalize(V+T*k.x*.35+vec3(0,1,0)*k.y*.3));
    vec3 g=mix(h*.94+.03,ton(r),F);float d=smoothstep(.0,.012,abs(b-.0105)*.0+.012);o=mix(o,g,fz*.86*d);a=mix(a,1.,fz*.86);}
  o+=.10*smoothstep(.0035,.0,abs(b-.0207))*(.3+ton(r));
  gl_FragColor=vec4(o,a);
}`}

export const hintergrund={vertexShader:/*glsl*/`varying vec3 vD;varying vec2 vQ;
void main(){vQ=position.xy;vec4 a=inverse(projectionMatrix)*vec4(position.xy,1.,1.);vD=transpose(mat3(viewMatrix))*(a.xyz/a.w);gl_Position=vec4(position.xy,.99999,1.);}`,
fragmentShader:KOPF+/*glsl*/`varying vec3 vD;varying vec2 vQ;uniform float uSpiegel;
void main(){vec2 p=vQ*.5+.5;if(uSpiegel>.5)p.y=1.-p.y;gl_FragColor=vec4(hinten(p,normalize(vD)),1.);}`}

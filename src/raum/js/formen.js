/* Feste Räume: ein Netz je Raum, alle Stoffe in einem Zeichenaufruf. */
import * as THREE from 'three';
import { GLSL, TIEFE } from './himmel.js';
/* Reihenfolge wie STOFFE in blender/bausatz.py: Lage, Kachel (1/m), Rauheit, Spiegelung · Tönung · Normalenstärke, Bodenspiegel */
const L = { boden: [0, 1 / 1.6, .19, 1, .70, .73, .78, .8, 1], kante: [0, 1 / 1.6, .55, .35, .84, .875, .93, 1.6, .32], putz: [1, 1 / 2.5, .80, .35, 1.02, 1.0, .965, 1, 0], decke: [1, 1 / 2.5, .85, .3, 1.07, 1.05, 1.02, .7, 0],
  fels: [2, 1 / 4, .9, .3, .74, .715, .67, 1.3, 0], creme: [3, 1 / .32, .95, .25, .93, .89, .80, 1, 0], weiss: [3, 1 / .32, .95, .25, 1.05, 1.05, 1.05, .6, 0], dunkel: [3, 1 / .32, .95, .25, .105, .10, .095, 1, 0], blau: [3, 1 / .32, .95, .25, .30, .42, .58, 1, 0],
  eiche: [4, 1 / .9, .46, .7, .40, .43, .48, 1, 0], nuss: [4, 1 / .9, .42, .7, .25, .27, .285, 1, 0], schwarz: [1, 1 / 2.5, .10, 1, .022, .022, .024, .15, 0], topf: [1, 1 / .8, .52, .8, .075, .07, .062, 2.2, 0], metall: [1, 1 / 2.5, .32, 6, .42, .42, .42, .1, 0],
  naturstein: [5, 1 / 2, .9, .3, .74, .715, .67, 1.5, 0], erde: [2, 1 / .5, 1, .1, .16, .10, .065, 1, 0], rinde: [4, 1 / .42, .95, .2, .24, .30, .36, 2.2, 0], terrasse: [0, 1 / 1.6, .60, .6, .80, .83, .87, 2.6, 0], nass: [0, 1 / 1.6, .09, 1, .66, .64, .60, .5, 1],
  figur: [1, 1 / .5, .75, .5, .135, .118, .095, 2.4, 0], leuchte: [3, 1 / .32, .9, .2, 1, .93, .80, .5, 0], rinne: [1, 1 / 2.5, .3, .5, .10, .16, .24, .3, 0], bast: [3, 1 / .22, .95, .25, .36, .31, .255, 1.3, 0] };
const NAMEN = Object.keys(L);
export const lagen = { uS: { value: NAMEN.map(n => new THREE.Vector4(...L[n].slice(0, 4))) }, uT: { value: NAMEN.map(n => new THREE.Vector3(...L[n].slice(4, 7).map(x => x ))) }, uX: { value: NAMEN.map(n => new THREE.Vector2(L[n][7], L[n][8])) } };
export const toene = t => ({ value: NAMEN.map(n => new THREE.Vector3(...(t[n] || L[n].slice(4, 7)))) }); // eigene Tönung je Raum
const NR = n => NAMEN.indexOf(n);

export const SCHATTEN = /* glsl */`
uniform highp sampler2DShadow uSchatten;uniform mat4 uSM;uniform vec2 uSP;
float sonnenschatten(vec3 w,vec3 n){
 if(uSonneF.r<.001)return 0.;
 vec4 q=uSM*vec4(w+n*uSP.y,1.);vec3 s=q.xyz*.5+.5;if(s.x<.002||s.y<.002||s.x>.998||s.y>.998||s.z>1.)return 1.;
 float r=0.,a=0.;s.z-=.00025;
 for(int i=-WEITE;i<=WEITE;i++)for(int j=-WEITE;j<=WEITE;j++){r+=texture(uSchatten,vec3(s.xy+vec2(float(i),float(j))*uSP.x,s.z));a+=1.;}
 return r/a;}
`;
const VS = /* glsl */`precision highp float;precision highp int;
in vec4 ort;in vec4 nor;in vec4 uvs;uniform vec3 uSk,uOf;uniform float uUV;out vec3 vW,vN;out vec2 vU,vL;flat out ivec2 vM;
${TIEFE}
void main(){vW=ort.xyz*uSk+uOf;vN=nor.xyz;vU=uvs.xy*uUV;vL=uvs.zw*.5+.5;int m=int(ort.w*65535.+.5);vM=ivec2(m&255,m>>8);gl_Position=nah(projectionMatrix*viewMatrix*vec4(vW,1.));}`;
const FS = /* glsl */`precision highp float;precision highp int;precision highp sampler2DArray;
in vec3 vW,vN;in vec2 vU,vL;flat in ivec2 vM;out vec4 aus;
uniform sampler2DArray uTex,uNor,uLS;uniform sampler2D uLH,uSpiegel,uWelle;uniform vec2 uAufl;uniform vec4 uS[${NAMEN.length}];uniform vec3 uT[${NAMEN.length}];uniform vec2 uX[${NAMEN.length}];
uniform vec4 uGewicht;uniform vec2 uGewicht2;uniform vec4 uNass;uniform vec3 uLampe,uHimF;uniform float uMax[7];uniform float uSpiegelAn,uMip,uFuell,uPol;uniform vec2 uFliess;
${GLSL}
#define STEINM vec3(.792,.757,.710)
#define WEITE 2
${SCHATTEN}
float quad(float x){return x*x;}
float hash(float n){return fract(sin(n*127.1)*43758.5453);}
void main(){
 KLIPP(vW.y)
 int m=vM.x;float ton=float(vM.y)/255.;vec4 S=uS[m];vec2 X=uX[m];vec3 V=normalize(cameraPosition-vW);float weit=distance(cameraPosition,vW);
 vec3 N=normalize(vN);vec2 u=vU,ux=dFdx(vU),uy=dFdy(vU);float fuge=0.,hell=1.+(ton-.5)*.07;
 if(m==${NR('boden')}){ // große Platten, jede aus einem anderen Stück Stein
  vec2 g=vec2(1.2,2.4),p=u/g;p.y+=.5*step(.5,fract(floor(p.x)*.5));vec2 id=floor(p),f=(fract(p)-.5)*g;vec2 k=g*.5-abs(f);float d=min(k.x,k.y),w=max(length(fwidth(u))*.7,.0015);
  fuge=1.-smoothstep(.0012,.0012+w,d);fuge*=clamp(.004/w,.12,1.);float z=hash(id.x*3.1+id.y*17.7);u=(hash(id.x+id.y*7.3)>.5?u:-u)+vec2(z*7.,z*3.3);hell*=.965+.07*hash(z*91.);
 }else u+=vec2(ton*5.3,ton*2.1);
 vec3 c=textureGrad(uTex,vec3(u*S.y,S.x),ux*S.y,uy*S.y).rgb;vec3 q=textureGrad(uNor,vec3(u*S.y,S.x),ux*S.y,uy*S.y).rgb;
 float senk=1.-abs(N.y),relief=1.;vec2 ng2=vec2(0.);
 if(S.x==1.){vec3 c2=textureGrad(uTex,vec3(u.yx*S.y*.23+.37,S.x),ux.yx*S.y*.23,uy.yx*S.y*.23).rgb;c*=mix(vec3(1.),c2/vec3(.79,.75,.70),.55);}
 if(S.x==2.||S.x==5.){ // Stein: dieselbe Aufnahme noch zweimal größer darübergelegt, sonst wird sie aus der Ferne zu gleichmäßigem Grau
  const vec3 LU=vec3(.3,.59,.11);const mat2 D1=mat2(.80,.60,-.60,.80),D2=mat2(.28,.96,-.96,.28);float mw=S.x==2.?.683:.768;
  vec2 u1=D1*u*S.y*.21+.37,u2=D2*u*S.y*.057+.71;vec2 x1=D1*ux*S.y*.21,y1=D1*uy*S.y*.21,x2=D2*ux*S.y*.057,y2=D2*uy*S.y*.057;
  vec3 a1=textureGrad(uTex,vec3(u1,2.),x1,y1).rgb/.683,a2=textureGrad(uTex,vec3(u2,2.),x2,y2).rgb/.683;float f1=smoothstep(2.,16.,weit),f2=smoothstep(12.,60.,weit),mauer=S.x==5.?.28:1.;a1=mix(vec3(dot(a1,LU)),a1,.30);a2=mix(vec3(dot(a2,LU)),a2,.30);c=mix(vec3(dot(c,LU))*vec3(1.012,1.,.975),c,S.x==5.?.26:.36);
  c*=mix(vec3(1.),pow(a1,vec3(1.25)),(.45+.45*f1)*mauer)*mix(vec3(1.),pow(a2,vec3(1.35)),(.35+.60*f2)*mauer);
  vec2 n1=textureGrad(uNor,vec3(u1,2.),x1,y1).xy*2.-1.,n2=textureGrad(uNor,vec3(u2,2.),x2,y2).xy*2.-1.;ng2=((n1*D1)*(.55+.75*f1)+(n2*D2)*(.35+1.15*f2))*mauer;
  relief=clamp(dot(a1,LU)*.55+dot(a2,LU)*.45,.2,1.25);
  float g1=textureLod(uWelle,u*.043+.13,0.).b,g2=textureLod(uWelle,u.yx*.017+.6,0.).b;c*=mix(vec3(1.),vec3(1.07,.95,.80),smoothstep(.50,.72,g1)*(S.x==5.?.22:.42))*mix(vec3(1.),vec3(.66,.68,.72),smoothstep(.50,.30,g2)*.85);}
 if((S.x==2.||S.x==5.)&&senk>.4){ // Regenspuren: laufen an Wänden senkrecht herunter
  float q1=dot(vW.xz,vec2(.83,.56)),l1=textureLod(uWelle,vec2(q1*.21,vW.y*.011),0.).b,l2=textureLod(uWelle,vec2(q1*.73+.4,vW.y*.023+.2),0.).b;float sp=smoothstep(.54,.36,l1*.6+l2*.4)*smoothstep(.4,.8,senk);c*=mix(vec3(1.),vec3(.60,.57,.53),sp*(S.x==5.?.30:.55));}
 if(S.x==0.){vec3 c3=textureGrad(uTex,vec3(u.yx*S.y*.31+.61,0.),ux.yx*S.y*.31,uy.yx*S.y*.31).rgb;vec3 c4=textureGrad(uTex,vec3(mat2(.8,.6,-.6,.8)*u*S.y*.115+.2,0.),mat2(.8,.6,-.6,.8)*ux*S.y*.115,mat2(.8,.6,-.6,.8)*uy*S.y*.115).rgb;const vec3 LU=vec3(.3,.59,.11);float l0=dot(STEINM,LU),l1=dot(c,LU),l2=max(mix(l0,l1,mix(1.25,1.7,smoothstep(1.5,6.,weit))),.1);c=mix(vec3(l1),c,.82)*l2/max(l1,.05)*pow(c3/STEINM,vec3(1.0))*pow(c4/STEINM,vec3(.65));} // Adern kräftiger, dazu große Wolken im Stein
 c=c*c*(.7+.3*c); // Anzeige -> linear, genähert
 c*=uT[m]*hell*(1.-fuge*.45);float feucht=0.;
 if(uNass.y>0.&&(S.x==2.||S.x==5.)&&N.z>.05){float v=uNass.z-vW.y,z=textureLod(uWelle,vW.xy*vec2(.55,.16),1.).b-.5,z2=textureLod(uWelle,vW.xy*vec2(2.1,.5)+.3,0.).b-.5;feucht=smoothstep(uNass.y*(1.+.30*max(v,0.)),uNass.y*.45,abs(vW.x-uNass.x)+z*.9+z2*.25)*smoothstep(-.02,.30,v)*step(vW.z,uNass.w);c*=mix(vec3(1.),vec3(.23,.24,.22),feucht);} // nasser Fels hinter dem Fall
 // Normale aus Bild, Achsen aus den Ableitungen
 vec3 dx=dFdx(vW),dy=dFdy(vW);vec3 t=dx*uy.y-dy*ux.y,b=-dx*uy.x+dy*ux.x;float inv=inversesqrt(max(max(dot(t,t),dot(b,b)),1e-20));float vz=dot(cross(dx,dy),N)<0.?-1.:1.;
 vec2 nb=(q.xy*2.-1.)*X.x*(S.x==2.||S.x==5.?1.35:1.)+ng2;if(S.x==3.&&m!=${NR('bast')}){vec2 kn=textureLod(uWelle,u*vec2(.62,.34)+ton*3.,2.2).xy-.5,k2=textureLod(uWelle,u.yx*vec2(1.7,.8)+ton*7.,2.).xy-.5;nb+=(kn*.80+k2*.30)*X.x;c*=1.+(kn.y+k2.x)*.16;}vec3 Ng=N;N=normalize(N+(t*inv*nb.x+b*inv*nb.y)*sign(ux.x*uy.y-ux.y*uy.x+1e-20));if(!gl_FrontFacing&&dot(Ng,V)<0.){}
 if(m==${NR('figur')}){c*=mix(.16,1.55,smoothstep(.10,.85,ton))/hell;}float rau=clamp(S.z*mix(.7,1.3,q.b),.04,1.)+fuge*.4;rau=mix(rau,.30,feucht);
 // Licht: Himmel, Rückstrahlung der Sonne, Lampen aus dem Lichtbild
 float H=quad(texture(uLH,vL).r)*uMax[0];vec4 B4=vec4(texture(uLS,vec3(vL,0.)).r,texture(uLS,vec3(vL,1.)).r,texture(uLS,vec3(vL,2.)).r,texture(uLS,vec3(vL,3.)).r);vec2 B2=vec2(texture(uLS,vec3(vL,4.)).r,texture(uLS,vec3(vL,5.)).r);B4*=B4;B2*=B2;
 float R=dot(B4*vec4(uMax[1],uMax[2],uMax[3],uMax[4]),uGewicht)+B2.x*uMax[5]*uGewicht2.x;float Lp=B2.y*uMax[6];H=pow(H,mix(.98,.80,float(S.x==3.||S.x==4.)))*uFuell*1.04;R=pow(R,.92)*uFuell;
 float form=clamp(.72+.28*dot(N,Ng)+.9*(N.y-Ng.y)*.5,.5,1.25);
 vec3 E=(uHimF*H*mix(vec3(1.05,.99,.93),vec3(1.),clamp(H*1.5,0.,1.))+uSonneF*R*vec3(1.02,.99,.93)+uLampe*Lp)*form;
 float ng=dot(Ng,uSonne),nl=mix(ng,dot(N,uSonne),Ng.y>.9?.12+.88*smoothstep(.04,.42,ng):1.);float sch=(ng>0.&&nl>0.)?sonnenschatten(vW,Ng):0.;
 float stoffig=S.x==3.?1.:0.;vec3 D=uSonneF*sch*mix(nl,pow(max(nl,0.),.8)*.92,stoffig);
 if(m==${NR('leuchte')})E+=uLampe*3.2;
 if(relief!=1.){float ho=smoothstep(.30,.95,relief);float st=S.x==5.?.45:1.;E*=mix(1.-.58*st,1.08,ho);D*=mix(1.-.42*st,1.05,ho);} // Ritzen bleiben dunkel
 vec3 L=c*(E+D);
 // Glanz
 vec3 hv=normalize(uSonne+V);float nv=max(dot(N,V),1e-3),nh=max(dot(N,hv),0.),a2=pow(rau,4.)+1e-5,F0=.04*min(S.w,1.),ds=a2/(3.1416*pow(nh*nh*(a2-1.)+1.,2.));
 float F=F0+(1.-F0)*pow(1.-nv,5.)*(1.-rau*.85)*min(S.w,1.);bool met=m==${NR('metall')};
 float k=(rau+1.)*(rau+1.)/8.;L+=uSonneF*sch*max(nl,0.)*min(ds*(F0+(1.-F0)*pow(1.-max(dot(V,hv),0.),5.))/(4.*(nv*(1.-k)+k)*(max(nl,.05)*(1.-k)+k)),S.x==0.?.11:7.)*3.1416*min(S.w,1.);
 vec3 r=reflect(-V,N);vec3 sp=himmel(vec3(r.x,abs(r.y),r.z),clamp(rau*1.6,0.,1.))*smoothstep(-.25,.3,r.y)*clamp(H*1.4,0.,1.)+uSonneF*R*.45+uLampe*Lp*.4;
 if(X.y>0.&&uSpiegelAn>.5&&Ng.y>.9){
  vec2 st=gl_FragCoord.xy/uAufl;vec3 nn=N;
  if(m==${NR('nass')}){vec2 w=texture(uWelle,vW.xz*.9+uFliess*uZeit*.35).xy+texture(uWelle,vW.xz*2.3+uFliess*uZeit*.6+.4).xy-1.;nn=normalize(vec3(w.x*.07,1.,w.y*.07));F=min(.02+.98*pow(1.-max(dot(nn,V),0.),5.),.30);rau=.22;}
  st+=nn.xz*vec2(.55,.30)*vec2(1.,-1.)*(viewMatrix[0][0]>=0.?1.:1.)/(1.+weit*.12);
  float lod=uMip+rau*rau*46.*smoothstep(0.,5.,weit)/(1.+weit*.04);sp=textureLod(uSpiegel,st,lod).rgb;F*=mix(1.,X.y,.5);if(m==${NR('boden')}){float z=.016+.03/(1.+weit*.25);sp=sp*.4+(textureLod(uSpiegel,st+vec2(0.,z),lod+.7).rgb+textureLod(uSpiegel,st-vec2(0.,z),lod+.7).rgb)*.3;float gb=dot(sp,vec3(.3,.5,.2));sp=mix(vec3(gb)*vec3(1.02,1.,.97),sp,.45);F=(F*.98+uPol)*(1.-fuge*.6);}
 }
 if(met){float gs=dot(sp,vec3(.3,.5,.2));L=mix(vec3(gs),sp,.25)*uT[m]*.62+c*(E*.75+D*.55);}else L=L*(1.-F)+sp*F;
 aus=ausgabe(L,1.);}`;
export function stoffmaterial(gemein, raum) {
  return new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: VS, fragmentShader: FS, uniforms: { ...gemein, ...lagen, ...raum }, side: THREE.DoubleSide });
}
/* Nur Tiefe, für die Schattenkarte */
export function schattenmaterial(raum) {
  return new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: raum, side: THREE.DoubleSide, colorWrite: false, vertexShader: 'in vec4 ort;uniform vec3 uSk,uOf;void main(){gl_Position=projectionMatrix*viewMatrix*vec4(ort.xyz*uSk+uOf,1.);}', fragmentShader: 'precision mediump float;out vec4 a;void main(){a=vec4(1.);}' });
}

/* Laub: jedes Blatt eine geknickte Raute */
const LV = /* glsl */`precision highp float;in vec3 position;in vec3 o;in vec4 r;in vec4 n;uniform float uZeit,uWind;uniform vec3 uLO,uLSk;out vec3 vW,vN;out float vT;out vec2 vP;
${TIEFE}
void main(){vec3 O=o*uLSk+uLO,d=normalize(r.xyz),q=normalize(n.xyz),s=normalize(cross(d,q));float g=(r.w*.5+.5)*.12;float w=sin(uZeit*1.3+O.x*1.7+O.z*2.1+O.y)*.5+sin(uZeit*2.9+O.y*5.)*.2;
 vec3 p=O+(d*position.y+s*position.x+q*position.z)*g;p+=(vec3(.012,.002,.008)*w+q*w*.004)*uWind;vW=p;vN=normalize(q+s*position.x*1.6);vT=n.w*.5+.5;vP=position.xy;gl_Position=nah(projectionMatrix*viewMatrix*vec4(p,1.));}`;
const LF = /* glsl */`precision highp float;precision highp int;in vec3 vW,vN;in float vT;in vec2 vP;out vec4 aus;uniform vec3 uHimF;uniform float uLaubH;uniform vec3 uLaubF,uLampe;
${GLSL}
#define WEITE 1
${SCHATTEN}
void main(){vec3 V=normalize(cameraPosition-vW),N=normalize(vN);if(dot(N,V)<0.)N=-N;float nl=dot(N,uSonne),s=uSonneF.r>.001?sonnenschatten(vW,vec3(0.,.03,0.)):0.;
 vec3 c=uLaubF*mix(vec3(.75,.8,.6),vec3(1.25,1.2,1.35),vT);c*=.85+.3*smoothstep(.0,.05,abs(vP.x));
 vec3 L=c*(uHimF*uLaubH*(.65+.35*N.y)*(.6+.6*vT)+uSonneF*(s*(max(nl,0.)*.85+max(-nl,0.)*.55*vec3(1.1,1.25,.45))+.018)+uLampe*.05);
 vec3 h=normalize(uSonne+V);L+=uSonneF*s*pow(max(dot(N,h),0.),38.)*.12+himmel(reflect(-V,N),1.)*.03*uLaubH;aus=ausgabe(L,1.);}`;
export function laub(gemein, daten, farbe, licht) {
  const g = new THREE.InstancedBufferGeometry(), b = .115;
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([0, 0, 0, b, .45, .05, 0, .5, 0, -b, .45, .05, 0, 1, -.06]), 3)); g.setIndex([0, 1, 2, 0, 2, 3, 1, 4, 2, 2, 4, 3]);
  const ib = new THREE.InstancedInterleavedBuffer(daten.werte, 16, 1), i16 = new Int16Array(daten.werte.buffer, daten.werte.byteOffset, daten.werte.byteLength / 2);
  const b16 = new THREE.InstancedInterleavedBuffer(i16, 8, 1);
  g.setAttribute('o', new THREE.InterleavedBufferAttribute(b16, 3, 0, true)); g.setAttribute('r', new THREE.InterleavedBufferAttribute(ib, 4, 8, true)); g.setAttribute('n', new THREE.InterleavedBufferAttribute(ib, 4, 12, true));
  g.instanceCount = daten.n; const eigen = { uLO: { value: new THREE.Vector3(...daten.mitte) }, uLSk: { value: new THREE.Vector3(...daten.halb) }, uLaubF: { value: new THREE.Vector3(...farbe) }, uLaubH: { value: licht }, uWind: { value: 1 } };
  const m = new THREE.Mesh(g, new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, side: THREE.DoubleSide, vertexShader: 'uniform mat4 viewMatrix,projectionMatrix;\n' + LV, fragmentShader: 'precision highp float;uniform mat4 viewMatrix;uniform vec3 cameraPosition;\n' + LF, uniforms: { ...gemein, ...eigen } })); m.frustumCulled = false; return m;
}
/* Glas: spiegelt den Himmel, tönt kaum */
export function glasmaterial(gemein, eigen) {
  return new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, transparent: true, depthWrite: false, side: THREE.DoubleSide, premultipliedAlpha: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
    uniforms: { ...gemein, ...eigen }, vertexShader: TIEFE + 'out vec3 vW,vN;void main(){vW=position;vN=normal;gl_Position=nah(projectionMatrix*viewMatrix*vec4(position,1.));}',
    fragmentShader: `precision highp float;uniform vec3 uGlas;in vec3 vW,vN;out vec4 aus;${GLSL}
void main(){vec3 V=normalize(cameraPosition-vW),N=normalize(vN);if(dot(N,V)<0.)N=-N;float nv=dot(N,V),F=.04+.96*pow(1.-nv,5.);bool rand=abs(N.y)>.5;vec3 r=reflect(-V,N);vec3 h=himmel(vec3(r.x,abs(r.y),r.z),.1)*smoothstep(-.3,.1,r.y+.1);
 float g=dot(h,vec3(.3,.45,.25));vec3 c=mix(vec3(g),h,.45)*uGlas.x;float a=min(F*uGlas.y,uGlas.z)+.016;if(rand){c=uHorizont*vec3(.20,.27,.25);a=.6;}vec4 o=ausgabe(c,1.);aus=vec4(o.rgb*a,a);}` });
}
export { NR };

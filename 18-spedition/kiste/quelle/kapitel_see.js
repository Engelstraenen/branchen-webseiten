// Kapitel 4 und 5: Schiff frontal mit Bugwelle, dann sinkt die Kamera zur Wasserlinie. Das Schiff steht, das Meer läuft ihm entgegen.
import { BufferAttribute, BufferGeometry, DoubleSide, Group, Mesh, PlaneGeometry, Points, ShaderMaterial, Vector2, Vector3, Vector4 } from 'three';
import { klemm, misch, rauschkachel, stufe, zufall, PI } from './bausatz_b.js';
import { schiff, KISTENPLATZ, CONTAINER } from './modelle_see.js';

const FAHRT = 7.5; // m/s

/* ====================================================================== Meer (GLSL) */
const SEE = /* glsl */`
uniform float uZeit;
// Dünung: vier Wellenzüge, nach vorn etwas spitzer. p in Metern, läuft dem Schiff entgegen
const vec4 Z1=vec4(.62,.78,31.,.30), Z2=vec4(-.45,.89,19.,.20), Z3=vec4(.93,.36,11.5,.13), Z4=vec4(-.80,.60,7.3,.075);
void zug(vec4 z,vec2 p,float fein,inout vec3 o,inout vec2 g){ float k=6.2831853/z.z, w=sqrt(9.81*k)*uZeit, f=k*dot(z.xy,p)+w, a=z.w*smoothstep(fein*2.2,fein*5.,z.z*2.); float s=sin(f), c=cos(f); o+=vec3(-z.xy.x*c*a*.8,a*s,-z.xy.y*c*a*.8); g+=z.xy*k*a*c; }
float breite(float z){ float t=clamp((91.-z)/74.,0.,1.); return 16.1*(1.-pow(1.-t,1.85)); }
// Lage zum Rumpf an der Wasserlinie: x = Abstand zur Bordwand, y = Weg hinter dem Steven
vec2 lage(vec2 p){ float s=91.-p.y; float d=s>0.?(abs(p.x)-breite(p.y))*mix(.80,1.,smoothstep(0.,60.,s)):length(vec2(p.x,p.y-91.)); return vec2(d,s); }
// Bugwelle: Wasserberg am Steven, davon laufen zwei Kämme schräg nach außen
float bugberg(vec2 p){ vec2 l=lage(p); float s=l.y, d=max(l.x,0.); float vor=smoothstep(-5.,1.5,s); float berg=2.5*exp(-d/(1.7+.06*max(s,0.)))*vor*(.35+.65*exp(-max(s-2.,0.)/17.));
  float m=.9+.27*max(s,0.)+.0010*s*s, w=1.0+.055*max(s,0.); float q=(d-m)/w; float kamm=1.15*exp(-q*q*(q>0.?1.7:.55))*smoothstep(-1.,5.,s)*exp(-max(s,0.)/52.); float tal=-.45*exp(-pow((d-m*.42)/(w*1.1),2.))*smoothstep(4.,14.,s)*exp(-max(s,0.)/60.); return berg+kamm+tal; }
float schaumkraft(vec2 p){ vec2 l=lage(p); float s=l.y, d=max(l.x,0.); float m=.9+.27*max(s,0.)+.0010*s*s, w=1.0+.055*max(s,0.), q=(d-m)/w; float kamm=(q>0.?exp(-q*q*3.2):exp(-q*q*.16))*smoothstep(-1.6,2.5,s)*exp(-max(s,0.)/58.); float wand=exp(-d/(1.1+.022*max(s,0.)))*smoothstep(-2.6,.6,s)*(.45+.55*exp(-max(s,0.)/30.)); return clamp(max(kamm*1.05,wand*1.15),0.,1.); }
`;
const MEER_VORNE = /* glsl */`
${SEE} uniform float uNah; uniform sampler2D uSchaum; varying vec3 vW; varying vec2 vP, vG; varying float vS, vB;
void main(){
  vec3 w=(modelMatrix*vec4(position,1.)).xyz; vec2 p=w.xz; float r=distance(p,cameraPosition.xz), fein=uNah>.5?.35:max(.6,r*.03); vec2 q=p+vec2(0.,${FAHRT.toFixed(1)}*uZeit); vec3 o=vec3(0.); vec2 g=vec2(0.);
  zug(Z1,q,fein,o,g); zug(Z2,q,fein,o,g); zug(Z3,q,fein,o,g); zug(Z4,q,fein,o,g); float stille=1.-.55*exp(-max(lage(p).x,0.)/5.)*step(p.y,95.); o*=stille; g*=stille;
  float b=bugberg(p), e=.35, S=schaumkraft(p); vec2 gb=vec2(bugberg(p+vec2(e,0.))-b,bugberg(p+vec2(0.,e))-b)/e; float kr=0.;
  if(S>.02){ float s=91.-p.y; vec2 u=vec2(p.x-sign(p.x)*.3*uZeit*2.,p.y+${FAHRT.toFixed(1)}*uZeit); kr=(textureLod(uSchaum,u*.052,1.).r*.55+textureLod(uSchaum,u*.021+.3,1.).b*.9-.55)*S*1.1; }
  w+=o+vec3(0.,b+kr,0.); vW=w; vP=q; vG=g+gb; vS=S; vB=b; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
}`;
const MEER_HINTEN = (B) => /* glsl */`
precision highp float; ${B.HIMMEL} ${TAUCH} uniform sampler2D uWasser,uSchaum,uSpiegel; uniform mat4 uSpiegelM; uniform float uNah,uSpiegelt; varying vec3 vW; varying vec2 vP,vG; varying float vS,vB;
float wurf(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
void main(){
  if(unterWasser()) discard; if(uNah<.5&&abs(vW.x)<58.&&vW.z>44.&&vW.z<118.) discard;
  vec3 a=cameraPosition-vW; float weit=length(a); vec3 V=a/weit; vec2 q=vP;
  // Kräuselung in fünf Größen, jede läuft für sich
  vec2 n=(texture2D(uWasser,q/43.+vec2(.010,.022)*uZeit).rg*.050+texture2D(uWasser,q.yx/17.3+vec2(-.03,.041)*uZeit).gr*.046+texture2D(uWasser,q/6.1+vec2(.055,-.07)*uZeit).rg*.040+texture2D(uWasser,q.yx/2.3+vec2(.11,.09)*uZeit).gr*.040), n2=texture2D(uWasser,q/.83+vec2(-.13,.21)*uZeit).rg*.034;
  float boe=texture2D(uSchaum,q/310.).b; n=(n+n2)*(.40+1.05*boe); vec2 g=vG+n*1.5; vec3 N=normalize(vec3(-g.x,1.,-g.y)), Nw=normalize(vec3(-vG.x-n.x*.7,1.,-vG.y-n.y*.7)); float rau=clamp(weit/1100.,0.,1.);
  // Fresnel über die Streuung der Kräusel gemittelt, sonst zerfällt das Wasser in Weiß und Petrol
  float vn=clamp(dot(V,Nw),.015,1.), si=.20+.10*rau; float F=.02+.98*pow(1.-vn,5.*exp(-2.69*si))/(1.+22.7*pow(si,1.5)); F*=.86+.55*pow(1.-max(dot(V,N),0.),4.)-.22;
  vec3 R=reflect(-V,N); R.y=abs(R.y)+.05+.12*rau; R=normalize(R); vec3 sp=mix(himmel(R),himmel(normalize(vec3(R.x,.05,R.z))),.55)*mix(vec3(.53,.66,.75),vec3(.68,.79,.87),rau);
  if(uSpiegelt>.5){ vec4 pr=uSpiegelM*vec4(vW.x,0.,vW.z,1.); vec2 u=pr.xy/pr.w+vec2(g.x*.10,-abs(g.y)*.10-g.y*.05)*min(1.,26./weit+.18); vec2 rnd=smoothstep(vec2(0.),vec2(.04),u)*smoothstep(vec2(1.),vec2(.96),u); vec3 s2=textureLod(uSpiegel,u,2.2).rgb*.6+textureLod(uSpiegel,u+vec2(0.,.012),3.6).rgb*.4; s2*=mix(vec3(.55,.68,.77),vec3(.68,.79,.87),rau); sp=mix(sp,s2,rnd.x*rnd.y*.92*smoothstep(46.,19.,abs(vW.x))); }
  float kamm=smoothstep(-.3,.9,vW.y-vB*.4); vec3 tiefe=mix(vec3(.022,.036,.044),vec3(.046,.082,.090),clamp(kamm*.7+.25*boe,0.,1.)); float durch=pow(max(dot(-V.xz,normalize(uSonne.xz)),0.),2.); tiefe+=vec3(.022,.046,.044)*kamm*(.3+.7*durch)*max(uSonne.y+.3,0.);
  vec3 c=mix(tiefe,sp,F);
  float gl=pow(max(dot(normalize(V+uSonne),N),0.),mix(520.,90.,rau)); c+=uGlut*gl*mix(.6,.9,rau)*(1.-smoothstep(1500.,3500.,weit));
  // Schaum: Netz und Blasen auf dem Wasser, dichter Kamm an der Bugwelle
  float s=91.-vW.z; vec2 u=vec2(vW.x-sign(vW.x)*.6*uZeit,vW.z+${FAHRT.toFixed(1)}*uZeit); vec4 t1=texture2D(uSchaum,u*.052), t2=texture2D(uSchaum,u*.17+.3), t3=texture2D(uSchaum,u*.021+.3); float netz=t1.r*.55+t2.r*.40+t2.g*.22;
  float k=vS*(.62+.75*t3.b+.25*t1.b); float schaum=smoothstep(.70-.95*k,1.10-.75*k,netz+.18*k)*smoothstep(.02,.12,vS); schaum=max(schaum,smoothstep(.62,.95,vS*(.7+.5*netz)));
  if(schaum>.003){ vec2 e=vec2(.006,0.); vec2 gs=vec2(texture2D(uSchaum,u*.17+.3+e.xy).r-t2.r,texture2D(uSchaum,u*.17+.3+e.yx).r-t2.r)*1.2+vec2(texture2D(uSchaum,u*.052+e.xy).r-t1.r,texture2D(uSchaum,u*.052+e.yx).r-t1.r)*1.6; vec3 Ns=normalize(vec3(-vG.x*.8-gs.x,1.,-vG.y*.8-gs.y)); float li=max(dot(Ns,uSonne),0.); vec3 sc=himmel(normalize(Ns+vec3(0.,.4,0.)))*.66+uGlut*li*.62; sc*=mix(.72,1.05,smoothstep(.2,.9,netz)); c=mix(c,sc,schaum*.96); }
  c=nebeln(c,cameraPosition,vW,1.); gl_FragColor=vec4(c,1.);
}`;

/* ====================================================================== Gischt am Bug, Strahl für Strahl */
const GISCHT = () => /* glsl */`
${TAUCH} ${SEE.replace('uniform float uZeit;', '')} uniform vec4 uWall; // Höhe der Gischtwand vor der Linse, Dichte, –, Bugstärke
float korn=0.;
float bug(vec3 p,bool grob){ vec2 l=lage(p.xz); float s=l.y,d=max(l.x,0.); if(s<-5.||s>46.||d>16.) return 0.; float b=bugberg(p.xz), S=schaumkraft(p.xz); float h=p.y-b-.10; if(S<.03||h>.8+3.4*exp(-abs(s-4.)/8.)||h<-.8) return 0.; if(grob) return S*exp(-max(h,0.)*.9)*.8;
  vec3 q=vec3(p.x-sign(p.x)*2.6*uZeit,p.y*.9-1.1*uZeit,p.z+5.5*uZeit); vec4 n=texture(uKorn,q*.15), v=texture(uKorn,vec3(p.x*.03,.2,(p.z+${FAHRT.toFixed(1)}*uZeit)*.03)); float hoch=(.25+1.9*exp(-abs(s-4.)/8.)*(.35+1.3*v.a)+.6*S)*(.35+.9*n.a+.45*n.r); if(h>hoch) return 0.; vec4 f=texture(uKorn,q*.47+.4); float o=1.-smoothstep(0.,hoch,h); float x=S*o*smoothstep(-.8,.1,h); vec4 k=texture(uKorn,q*1.25+.7); korn=clamp(n.g*.42+f.g*.45+k.g*.38-.12+.30*(h/hoch),0.,1.); return smoothstep(.44,.66,x*(.10+.55*f.g+.42*f.b+.42*n.g+.55*k.g)); }
vec4 strahl(vec3 ro,vec3 rd,float ende,float wurf,out float weit){ weit=0.; vec3 f=vec3(0.); float a=0.,sw=0.; bool nass=uLinie.w>.5&&v.y<linieBei(v.x)+uLinie.z*.95;
  if(uWall.w>0.&&!nass){ vec3 A=vec3(-26.,-.8,48.), E=vec3(26.,6.0,96.5), t0=(A-ro)/rd, t1=(E-ro)/rd, mi=min(t0,t1), ma=max(t0,t1); float vo=max(max(mi.x,mi.y),max(mi.z,0.)), h=min(min(ma.x,ma.y),min(ma.z,ende)); if(h>vo){ float dt=(h-vo)/float(SCHRITTE); dt=max(dt,.22); float t=vo+dt*wurf; for(int i=0;i<SCHRITTE;i++){ if(t>h||a>.97) break; vec3 p=ro+rd*t; float d=bug(p,false); if(d>.01){ float da=(1.-exp(-d*dt*2.6))*smoothstep(0.,.5,ende-t+.15)*uWall.w; float ko=korn, sch=bug(p+uSonne*.7,true); vec3 c=himmel(vec3(rd.x,.5,rd.z))*vec3(.93,.97,1.)*(.26+.50*ko)+uGlut*.85*ko*exp(-sch*1.5); c=mix(c,himmel(rd),dunst(ro,p)); f+=(1.-a)*da*c; sw+=(1.-a)*da*t; a+=(1.-a)*da; } t+=dt; } } }
  if(uWall.y>0.){ // Wand aus Gischt, steigt vor der Kamera hoch und wird zur Wolke
    float A2=a; vec3 F2=vec3(0.); float a2=0.; for(int i=0;i<14;i++){ float t=1.2+(float(i)+wurf)*1.1; vec3 p=ro+rd*t, q=vec3(p.x,p.y-uZeit*.8-uWall.x*.6,p.z); vec4 n=texture(uKorn,q*.055), g=texture(uKorn,q*.16+.3); float o=uWall.x+(n.a-.5)*5.+(n.r-.4)*2.4-(p.y-ro.y); float d=smoothstep(0.,1.6,o-(1.-g.g)*1.1)*(.35+.9*g.g*n.a+.45*g.b); float da=1.-exp(-d*uWall.y*1.1); vec4 l=texture(uKorn,(q+uSonne*1.6)*.055); float hl=clamp(.55+(n.a-l.a)*3.6+(n.r-l.r)*1.0+(g.g-.5)*.8,0.,1.); vec3 c=himmel(vec3(rd.x,.35,rd.z))*mix(.62,1.04,hl)+uGlut*.14*hl; F2+=(1.-a2)*da*c; a2+=(1.-a2)*da; } f=F2+(1.-a2)*f; a=a2+(1.-a2)*a; sw=mix(sw,6.*a,a2); }
  weit=a>0.?sw/a:0.; return vec4(f,a); }`;

/* ====================================================================== Unterwasser: gemeinsame Regeln für Rumpf, Wasserraum und Linse */
const TAUCH = /* glsl */`
uniform vec4 uLinie; uniform vec2 uBild; uniform vec3 uTiefL,uTiefD; uniform float uTauchZ; // Linie: Höhe im Bild, Wellenhöhe, Banddicke, an
float linieBei(float x){ float a=(x-.5)*uBild.x/uBild.y; float t=uTauchZ; return uLinie.x+uLinie.y*(.55*sin(a*3.1+t*.9)+.32*sin(a*7.3-t*1.4+1.7)+.20*sin(a*13.1+t*1.9+.6)+.10*sin(a*27.-t*2.3)); }
bool unterWasser(){ return uLinie.w>.5&&gl_FragCoord.y/uBild.y<linieBei(gl_FragCoord.x/uBild.x); }
`;
const RAUMFARBE = /* glsl */`
vec3 wasserraum(vec2 s,sampler2D r){ float o=linieBei(s.x), t=clamp((o-s.y)/.62,0.,1.); vec3 c=mix(uTiefL,uTiefD,pow(t,.62)); float a=(s.x-.5)*uBild.x/uBild.y; vec2 q=vec2(a-.55,s.y-1.75); float w=atan(q.x,-q.y); float st=texture2D(r,vec2(w*1.15+uTauchZ*.006,.13+uTauchZ*.004)).r*texture2D(r,vec2(w*2.9-uTauchZ*.010,.61)).g; st=smoothstep(.16,.46,st); c+=uTiefL*st*.95*exp(-t*2.3)*smoothstep(-.9,.9,a); c*=.90+.22*texture2D(r,s*vec2(.6,.4)).r; c*=1.-.22*a*a; return c; }`;

export function baueSee(B) {
  const g = new Group(), u = (v) => ({ value: v }), T = { uLinie: u(new Vector4(-1, 0.012, 0.1, 0)), uBild: u(new Vector2(1440, 900)), uTiefL: u(B.licht('#3f8b90').clone()), uTiefD: u(B.licht('#08303c').clone()), uTauchZ: B.U.uZeit };
  const tauch = {
    name: 'tauch', uniforms: T, kopf: TAUCH + RAUMFARBE,
    farbe: 'bool nass=unterWasser(); if(nass&&vWelt.y>9.) discard; if(!nass&&uLinie.w>.5&&vWelt.y<-1.5) discard;',
    ende: `if(nass){ vec3 nW=inverseTransformDirection(normal,viewMatrix); float weit=length(vWelt-cameraPosition), kau=texture2D(uRausch,vWelt.xz*.09+vWelt.y*.05+uTauchZ*.02).a*texture2D(uRausch,vWelt.zx*.12-uTauchZ*.017).a; kau=smoothstep(.10,.0,kau); vec2 su=gl_FragCoord.xy/uBild; vec3 wf=wasserraum(su,uRausch);
      vec3 lichtU=uTiefL*(.42+.55*smoothstep(-.7,.5,nW.y)+1.25*smoothstep(-.15,.85,dot(nW,normalize(vec3(.72,.12,.66)))))*exp(min(vWelt.y,0.)*.085); vec3 k=diffuseColor.rgb*3.0*lichtU*(1.+.9*kau*smoothstep(-.35,.25,nW.y)*exp(vWelt.y*.16)); k+=uTiefL*.10*pow(1.-abs(dot(normal,normalize(vViewPosition))),3.); gl_FragColor.rgb=mix(wf,k,exp(-max(weit-72.,0.)*.0095)*(.95-.10*smoothstep(0.,-9.,vWelt.y))); }`,
  };
  const S = schiff({ B, tauch, offen: true }); g.add(S);

  /* ---------- Meer: Fächer um die Kamera, feines Stück um den Bug ---------- */
  const meerU = { ...B.U, ...T, uNah: u(0), uSpiegelt: u(0) }, meer = (nah) => new ShaderMaterial({ vertexShader: MEER_VORNE, fragmentShader: MEER_HINTEN(B), uniforms: { ...meerU, uNah: u(nah) } });
  const faecher = (() => { const nr = B.klein ? 130 : 200, na = B.klein ? 120 : 220, p = [], ix = []; for (let i = 0; i <= nr; i++) { const r = 0.6 * Math.pow(6500 / 0.6, i / nr); for (let j = 0; j <= na; j++) { const a = (j / na - 0.5) * PI * 1.02; p.push(Math.sin(a) * r, 0, -Math.cos(a) * r); } } for (let i = 0; i < nr; i++) for (let j = 0; j < na; j++) { const a = i * (na + 1) + j, b = a + na + 1; ix.push(a, a + 1, b, b, a + 1, b + 1); } const geo = new BufferGeometry(); geo.setAttribute('position', new BufferAttribute(new Float32Array(p), 3)); geo.setIndex(ix); return geo; })();
  const weite = new Mesh(faecher, meer(0)); const stueck = new PlaneGeometry(116, 74, B.klein ? 150 : 260, B.klein ? 110 : 180); stueck.rotateX(-PI / 2); stueck.translate(0, 0, 81); const nahes = new Mesh(stueck, meer(1)); for (const m of [weite, nahes]) { m.frustumCulled = false; g.add(m); }
  // Ebene 1 fehlt im Spiegelbild: das Meer selbst und die hinteren Containerreihen
  B.kamera.layers.enable(1); for (const m of [weite, nahes, S.userData.fern]) m.layers.set(1);

  /* ---------- Hügel am Horizont ---------- */
  const huegel = (() => {
    const p = [], n = [], ix = [], r = zufall(9), ph = Array.from({ length: 40 }, () => r() * 6.28), ber = (a, k) => { let h = 0; for (let i = 0; i < 9; i++) h += Math.sin(a * (3.1 + i * 2.7 * (1 + i * 0.35)) + ph[i + k]) / (1 + i * 0.95); return h; };
    const zug = (R, a0, a1, hoch, k) => { const na = 260, nr = 12, o = p.length / 3, H = (a, t0) => { const t = klemm(t0), e = Math.min(1, (a - a0) / 0.12, (a1 - a) / 0.12), s = Math.max(0, e) ** 0.6, w = 0.5 + 0.23 * ber(a, k); return Math.max(0, (w * Math.sin(t * PI / 2) ** 0.8 + 0.06 * ber(a * 5 + t * 1.3, k + 3) * t + 0.022 * Math.sin(a * 420 + t * 17) * t) * hoch * s); }; for (let i = 0; i <= na; i++) for (let j = 0; j <= nr; j++) { const a = misch(a0, a1, i / na), t = j / nr, q = R * (1 + t * 0.35), y = H(a, t) - 3; p.push(Math.sin(a) * q, y, -Math.cos(a) * q); const e = 0.004, dx = (H(a + e, t) - H(a - e, t)) / (2 * e * q), dz = (H(a, t + 0.04) - H(a, t - 0.04)) / (0.08 * 0.35 * R), N = new Vector3(-dx * Math.cos(a) - dz * Math.sin(a), 1, -dx * Math.sin(a) + dz * Math.cos(a)).normalize(); n.push(N.x, N.y, N.z); } for (let i = 0; i < na; i++) for (let j = 0; j < nr; j++) { const a = o + i * (nr + 1) + j, b = a + nr + 1; ix.push(a, b, a + 1, b, b + 1, a + 1); } };
    zug(2600, -1.25, -0.16, 210, 0); zug(4300, -1.3, 0.05, 300, 5); zug(3500, 0.2, 1.3, 250, 9); zug(5200, 0.02, 1.35, 420, 13);
    const geo = new BufferGeometry(); geo.setAttribute('position', new BufferAttribute(new Float32Array(p), 3)); geo.setAttribute('normal', new BufferAttribute(new Float32Array(n), 3)); geo.setIndex(ix);
    return new Mesh(geo, new ShaderMaterial({ side: DoubleSide, uniforms: { ...B.U, ...T, uRausch: u(rauschkachel()) }, vertexShader: 'varying vec3 vW,vN; void main(){ vN=normal; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }',
      fragmentShader: `precision highp float; ${B.HIMMEL} ${TAUCH} uniform sampler2D uRausch; varying vec3 vW,vN; void main(){ if(unterWasser()) discard; vec3 q=vW*.0045; float w=texture2D(uRausch,q.xz+q.y).g*.6+texture2D(uRausch,q.xz*3.1+q.y*2.).b*.4, f=texture2D(uRausch,q.xz*.22).r; vec3 N=normalize(vN+vec3(w-.5,0.,w-.5)*.7); vec3 c=mix(vec3(.050,.066,.046),vec3(.13,.125,.085),smoothstep(.42,.62,f))*(.55+.9*w); float li=max(dot(N,uSonne),0.); c=c*(himmel(vec3(0.,1.,0.))*.75+uGlut*li*2.4); vec3 hh=himmel(normalize(vW-cameraPosition)); c=mix(c,hh*vec3(.60,.70,.76),.42); c=mix(c,hh,clamp(dunst(cameraPosition,vW)*.74+.10*exp(-vW.y*.02),0.,1.)); c*=mix(vec3(.90,.975,1.03),vec3(1.),smoothstep(3200.,6500.,length(vW.xz))); c=mix(c,uSchleierF,uNebel.z); gl_FragColor=vec4(c,1.); }` }));
  })(); huegel.frustumCulled = false; huegel.position.z = 60; g.add(huegel);

  /* ---------- Hohe Schleier und Wolkenbänke über dem Horizont ---------- */
  const wolken = new Mesh(new PlaneGeometry(2, 1, 1, 1), new ShaderMaterial({ transparent: true, depthWrite: false, side: DoubleSide, uniforms: { ...B.U, uRausch: u(rauschkachel()) }, vertexShader: 'varying vec3 d; void main(){ d=vec3(position.x*2.4,(position.y+.5)*1.35-.01,-1.); vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(d*100.,1.); gl_Position=p.xyww; }',
    fragmentShader: `precision highp float; ${B.HIMMEL} ${TAUCH} uniform sampler2D uRausch,uSchaum; varying vec3 d; void main(){ if(unterWasser()) discard; vec3 r=normalize(d); vec2 q=vec2(d.x,d.y); vec2 w=vec2(q.x*.9+q.y*.5,q.y*3.2-q.x*.55); w+=.06*(texture2D(uRausch,q*.8).rg-.5); float z1=texture2D(uRausch,w*vec2(.16,.42)+uTauchZ*.0006).r*.6+texture2D(uRausch,w*vec2(.5,1.5)+.2).g*.28+texture2D(uRausch,w*vec2(1.6,4.)).b*.12; float schl=smoothstep(.42,.72,z1)*smoothstep(.10,.40,q.y);
      vec2 b=vec2(q.x*.55,q.y*2.6); float ba=texture2D(uRausch,b*vec2(.45,.8)+.37).r*.62+texture2D(uRausch,b*vec2(1.6,2.1)+.1).g*.38; float bank=smoothstep(.47,.66,ba+.10*smoothstep(.0,.6,abs(q.x)))*smoothstep(.02,.10,q.y)*smoothstep(.50,.22,q.y); float s=max(dot(r,uSonne),0.);
      vec3 h=himmel(r), hell=h*vec3(1.10,1.05,1.01)+uGlut*.10, dun=h*vec3(.80,.80,.83); float kante=smoothstep(.0,.05,texture2D(uRausch,b*vec2(.45,.8)+.37+vec2(0.,.035)).r-texture2D(uRausch,b*vec2(.45,.8)+.37).r+.02); vec3 cb=mix(hell,dun,kante*.75); float al=max(schl*.55,bank*.8); vec3 c=mix(hell,cb,step(schl*.55,bank*.8)); al*=smoothstep(2.4,1.7,abs(d.x)); gl_FragColor=vec4(mix(c,uSchleierF,uNebel.z),al); }` })); wolken.material.uniforms = { ...wolken.material.uniforms, ...T }; wolken.frustumCulled = false; wolken.renderOrder = -4; g.add(wolken);

  /* ---------- Unter der Linie: Wasserraum, Blasen, Linsenwelle ---------- */
  const voll = new PlaneGeometry(2, 2), schirm = (frag, tief, rang, extra = {}) => { const m = new Mesh(voll, new ShaderMaterial({ uniforms: { ...B.U, ...T, uRausch: u(rauschkachel()) }, vertexShader: `varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,${tief},1.); }`, fragmentShader: `precision highp float; ${B.HIMMEL} ${TAUCH} ${RAUMFARBE} uniform sampler2D uRausch,uWasser,uSchaum; varying vec2 v; ${frag}`, depthWrite: false, ...extra })); m.frustumCulled = false; m.renderOrder = rang; g.add(m); return m; };
  const raumbild = schirm('void main(){ vec2 s=gl_FragCoord.xy/uBild; if(!unterWasser()) discard; vec3 c=wasserraum(s,uRausch); c=mix(c,uSchleierF,uNebel.z); gl_FragColor=vec4(c,1.); }', '.99999', -2);
  /* Linsenwelle: unten die scharfe Haut am Glas, oben der unscharfe Kamm davor */
  const band = schirm(`uniform float uDeck; 
    float kamm(float a){ float t=uTauchZ; return .82+.20*sin(a*2.3+t*.55+.8)+.17*sin(a*5.1-t*.8+2.1)+.11*sin(a*9.7+t*1.2)+.06*sin(a*19.-t*1.7); }
    void main(){ vec2 s=gl_FragCoord.xy/uBild; float a=(s.x-.5)*uBild.x/uBild.y, o=linieBei(s.x), px=1./uBild.y; float d=uLinie.z*kamm(a), y=(s.y-o)/max(d,1e-4); float haut=smoothstep(-px*1.2,px*1.2,s.y-o), oben=1.-smoothstep(1.-.22-.0022/max(d,.004),1.+.10,y); float al=haut*oben;
      vec2 q=vec2(a*1.1,y*.42+a*.12); float n1=texture2D(uWasser,q*vec2(.22,.30)+vec2(uTauchZ*.008,uTauchZ*.013)).b, n2=texture2D(uWasser,q*vec2(.55,.62)+vec2(-uTauchZ*.016,.3)).b, n3=texture2D(uRausch,q*vec2(.9,.55)+uTauchZ*.01).r; float w=n1*1.2+n2*.55+n3*.45;
      float hell=smoothstep(.98,1.55,w+.40*y-.1), dunkel=smoothstep(1.05,.45,w+.10*y); vec3 him=himmel(normalize(vec3(a*.6,.22,-1.)))*vec3(.84,.92,.97); vec3 c=mix(vec3(.030,.052,.060),him*.42,hell); c=mix(c,vec3(.018,.036,.042),dunkel*.75); c+=him*.10*smoothstep(.65,1.05,y);
      c+=uGlut*smoothstep(.0,1.3,a)*.9*pow(clamp(hell,0.,1.),4.)*smoothstep(.2,.8,y);
      // Glanzlichter wie unscharfe Tropfen Sonne
      for(int i=0;i<7;i++){ float f=float(i); vec2 m=vec2(-.35+f*.19+.05*sin(f*7.+uTauchZ*.3),.30+.42*fract(f*.37+.1)); float ax=(a-m.x*1.1), ay=(y-m.y)*d; float R=(.010+.012*fract(f*.71))*(.7+.3*sin(uTauchZ*1.3+f*2.)); float kr=smoothstep(R,R*.45,length(vec2(ax*.8,ay))); c+=uGlut*kr*(.55+.5*fract(f*.53))*smoothstep(-.1,.75,m.x); }
      float menis=exp(-pow((s.y-o)/(px*3.2),2.)); float unten=smoothstep(0.,-px*26.,s.y-o)*0.; c=mix(c,him*.85,menis*.65); al=max(al,exp(-pow((s.y-o+px*1.5)/(px*2.),2.))*.75);
      float schatten=(1.-haut)*exp((s.y-o)/(px*16.))*.55; if(haut<.5&&menis<.2){ c=mix(uTiefL*1.25,him*.5,.25); al=schatten; }
      c=mix(c,uSchleierF,uNebel.z); gl_FragColor=vec4(c,al*uDeck); }`, '0.', 60, { transparent: true, depthTest: false }); band.material.uniforms.uDeck = u(0); band.material.uniforms.uWasser = B.U.uWasser;
  // Luftblasen, die am Rumpf aufsteigen
  const blasen = (() => { const n = B.klein ? 500 : 1100, r = zufall(5), p = new Float32Array(n * 3), w = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const strom = i % 5 < 3, k = r() > 0.5 ? 1 : -1; if (strom) { const s = Math.floor(r() * 4); p[i * 3] = k * ([9.5, 13.2, 4.2, 15.8][s] + (r() - 0.5) * 1.5 * r()); p[i * 3 + 2] = [84, 76, 96, 66][s] + (r() - 0.5) * 2; } else { p[i * 3] = (r() - 0.5) * 46; p[i * 3 + 2] = 100 + r() * 90; } p[i * 3 + 1] = r(); w[i * 3] = 0.6 + r() * r() * 2.6; w[i * 3 + 1] = 0.5 + r(); w[i * 3 + 2] = r() * 6.28; }
    const geo = new BufferGeometry(); geo.setAttribute('position', new BufferAttribute(p, 3)); geo.setAttribute('wert', new BufferAttribute(w, 3)); const m = new Points(geo, new ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { ...B.U, ...T }, vertexShader: `attribute vec3 wert; uniform float uZeit; uniform vec2 uBild; varying float vA; void main(){ vec3 p=position; float y=fract(p.y+uZeit*.055*wert.y); p.x+=sin(uZeit*1.1*wert.y+wert.z)*.18; p.z+=cos(uZeit*.9+wert.z)*.18; p.y=-11.*(1.-y); vA=smoothstep(0.,.15,y)*smoothstep(1.,.93,y); vec4 q=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*q; gl_PointSize=clamp(wert.x*.042*projectionMatrix[1][1]*uBild.y/-q.z,1.4,13.); vA*=.62; }`,
      fragmentShader: `precision highp float; ${TAUCH} varying float vA; uniform vec4 uNebel; void main(){ if(!unterWasser()) discard; vec2 q=gl_PointCoord*2.-1.; float r=length(q); if(r>1.) discard; float ring=smoothstep(.45,.95,r)*smoothstep(1.,.86,r), gl=smoothstep(.45,.0,length(q-vec2(-.35,-.4))); gl_FragColor=vec4(uTiefL*1.5+vec3(.35)*gl,(ring*.75+gl*.8+.12)*vA*(1.-uNebel.z)); }` })); m.frustumCulled = false; m.renderOrder = 40; g.add(m); return m; })();

  // Tropfen, die der Steven hochwirft: Wurfbahn als reine Funktion der Zeit
  const tropfen = (() => { const n = B.klein ? 700 : 1500, r = zufall(21), p = new Float32Array(n * 3), w = new Float32Array(n * 3); for (let i = 0; i < n; i++) { p[i * 3] = r() > 0.5 ? 1 : -1; p[i * 3 + 1] = r() ** 1.5; p[i * 3 + 2] = r(); w[i * 3] = 0.9 + 1.0 * r(); w[i * 3 + 1] = r(); w[i * 3 + 2] = r(); }
    const geo = new BufferGeometry(); geo.setAttribute('position', new BufferAttribute(p, 3)); geo.setAttribute('wert', new BufferAttribute(w, 3)); const m = new Points(geo, new ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { ...B.U, ...T }, vertexShader: `${SEE} attribute vec3 wert; uniform vec2 uBild; varying float vA; void main(){ float t=fract(uZeit/wert.x+wert.y)*wert.x, s=1.+position.y*20.; vec2 a=vec2(position.x*(breite(91.-s)+.6+position.z*.9),91.-s); float hub=(3.2+4.6*wert.z)*exp(-s*.055); vec3 q=vec3(a.x+position.x*(1.2+3.2*wert.z)*t,bugberg(a)*.8+hub*t-4.6*t*t,a.y-4.5*t); vA=smoothstep(0.,.12,t)*(1.-smoothstep(wert.x*.7,wert.x,t)); vec4 v=viewMatrix*vec4(q,1.); gl_Position=projectionMatrix*v; gl_PointSize=clamp((.035+.05*wert.y*wert.y)*projectionMatrix[1][1]*uBild.y/-v.z,1.,9.); }`,
      fragmentShader: `precision highp float; ${B.HIMMEL} ${TAUCH} varying float vA; void main(){ if(unterWasser()) discard; float r=length(gl_PointCoord*2.-1.); vec3 c=himmel(vec3(0.,.4,-1.))*.86+uGlut*.25; gl_FragColor=vec4(c,vA*.8*smoothstep(1.,.3,r)*(1.-uNebel.z)); }` })); m.frustumCulled = false; m.renderOrder = 30; m.layers.set(1); g.add(m); return m; })();

  const gischt = B.raum({ code: GISCHT().replaceAll('SCHRITTE', B.klein ? '24' : '32'), uniforms: { ...T, uWall: u(new Vector4(0, 0, 0, 1)) } });

  /* ====================================================================== Fahrt */
  const NEBEL = { farbe: '#ede2d7', nah: 400, fern: 9500 }, HIMMEL = { zenit: '#cdd2d3', glut: 0.8, wolken: 0 }, KZ = KISTENPLATZ[2] + CONTAINER.l / 2 - 1.5, KORT0 = [0, KISTENPLATZ[1] + 0.19, KZ + 2.75];
  const see = (hoch) => (hoch ? { ort: [0.8, 6.4, 236], blick: [0.8, 6.4, 60], fov: 35, versatz: [0, 0.18] } : { ort: [2.2, 6.4, 226], blick: [2.2, 6.4, 60], fov: 21, versatz: [0.075, 0.19] });
  const grundbild = { nebel: NEBEL, himmel: HIMMEL, sonne: { richtung: [0.74, 0.34, 0.42], farbe: '#ffd7ab', staerke: 2.5 }, schatten: { mitte: [0, 12, 72], radius: 48 }, ao: { radius: 1.6, kraft: 1 }, umgebung: 1, fokus: 130, unschaerfe: 0, nahfern: [0.3, 9000] };
  // Weicher Weg durch Punkte (Catmull-Rom), t = 0..1
  const weg = (P, t) => { const n = P.length - 1, x = klemm(t) * n, i = Math.min(n - 1, Math.floor(x)), f = x - i, p = (k) => P[klemm(k, 0, n)], [a, b, c, d] = [p(i - 1), p(i), p(i + 1), p(i + 2)]; return b.map((_, k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * f + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * f * f + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * f ** 3)); };

  function setze(T0, z, hoch) {
    const t = T0, gr = B.gl.getDrawingBufferSize(T.uBild.value), Z = see(hoch); void gr;
    // Schiff stampft und rollt kaum merklich
    const ruhe = stufe(3.85, 4, t); S.position.y = 0.22 * Math.sin(z * 0.55) * ruhe; S.rotation.x = 0.0045 * Math.sin(z * 0.62 + 1) * ruhe; S.rotation.z = 0.005 * Math.sin(z * 0.47) * ruhe;
    S.userData.fern.castShadow = t < 4; S.userData.tuer(1 - stufe(3.86, 3.98, t));
    const KORT = [0, KORT0[1], misch(KORT0[2], KZ, stufe(3.725, 3.80, t))]; let o;
    if (t < 4) { // vom Containerplatz zurück, im Bogen vor den Bug
      const k = stufe(3.74, 4, t), na = B.naht({ ort: KORT0, drehung: 0 }, hoch), W = [na.ort, [-7, 31, 84], [-20, 27, 150], Z.ort], L = [na.blick, [0, 28, 57], [0, 17, 66], Z.blick];
      o = { ...grundbild, ort: weg(W, k), blick: weg(L, k), fov: misch(30, Z.fov, stufe(0.5, 1, k)), versatz: Z.versatz.map((x) => x * stufe(0.6, 1, k)), kiste: { ort: KORT, drehung: 0, sichtbar: t < 3.985 } };
      o = B.mische({ ...na, kiste: o.kiste }, o, stufe(3.72, 3.84, t)); if (t > 3.84) o.nebel = NEBEL;
    } else { // Sinken zur Wasserlinie, kurz darunter, dann nimmt die Gischt das Bild
      const k = stufe(4.45, 5, t), n = hoch ? { ort: [0.8, 0.34, 212], blick: [0.8, 0.34, 60], fov: 38, versatz: [0, 0.16] } : { ort: [-1.6, 0.34, 206], blick: [-1.6, 0.34, 60], fov: 23, versatz: [0.05, 0.02] }, e = stufe(5.45, 5.64, t);
      const y = Math.exp(misch(Math.log(Z.ort[1]), Math.log(n.ort[1]), k)) + e * 1.2; o = { ...grundbild, ...B.mische({ ort: Z.ort, blick: Z.blick, fov: Z.fov, versatz: Z.versatz }, n, k) }; o.ort[1] = y; o.blick[1] = y;
    }
    // Wasserlinie auf dem Glas: 12 cm vor dem Auge
    const auge = o.ort[1], hub = 0.05 * Math.sin(z * 0.8) + 0.03 * Math.sin(z * 1.37 + 1), sinkt = t >= 4.45, f = 1 / Math.tan(o.fov * PI / 360), ziel = hoch ? 0.37 : 0.53;
    const hoehe = sinkt ? misch(-0.24, ziel, stufe(4.80, 5.0, t)) : -3; const an = sinkt && hoehe > -0.2; void f; void auge;
    T.uLinie.value.set(hoehe + hub * 0.12, hoch ? 0.008 : 0.012, (hoch ? 0.075 : 0.105) * stufe(4.8, 5, t), an ? 1 : 0); raumbild.visible = blasen.visible = an; tropfen.visible = t > 3.86 && t < 5.5; band.visible = an; band.material.uniforms.uDeck.value = 1;
    weite.position.set(o.ort[0], 0, o.ort[2]); const wand = klemm((t - 5.43) / 0.21); gischt.uniforms.uWall.value.set(misch(-6.2, 4.6, wand), wand > 0 ? 0.62 : 0, 0, stufe(3.9, 4, t));
    const spiegelt = t > 3.84 && t < 4.93; for (const m of [weite, nahes]) m.material.uniforms.uSpiegelt.value = spiegelt ? 1 : 0;
    if (t >= 4) { o.kiste = null; o.schleier = stufe(5.595, 5.64, t); if (t > 4.45) { o.ao = { radius: 1.6, kraft: 1 - 0.75 * stufe(4.8, 5, t) }; o.sonne = { ...grundbild.sonne, richtung: [0.74, misch(0.34, 0.30, stufe(4.5, 5, t)), 0.42] }; } }
    o.spiegel = spiegelt ? 0 : null; o.raum = [gischt]; return o;
  }
  return { gruppe: g, raeume: [gischt], spiegelt: true, setze };
}

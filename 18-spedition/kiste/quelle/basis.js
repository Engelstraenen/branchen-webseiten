// Grundlage der Bühne: Zeichner, Licht, Himmel, Nebel, Werkstoffe, Spiegelboden und Nachbild. Beschreibung in SCHNITTSTELLE.md
import {
  Color, DataTexture, DepthTexture, DirectionalLight, DoubleSide, DynamicDrawUsage, FrontSide, HalfFloatType, InstancedBufferAttribute, InstancedMesh, LinearFilter, LinearMipmapLinearFilter, Matrix4, Mesh, MeshDepthMaterial, MeshStandardMaterial, NearestFilter,
  NoBlending, NoToneMapping, PCFShadowMap, PerspectiveCamera, Plane, PlaneGeometry, Scene, ShaderChunk, ShaderMaterial, SphereGeometry, UnsignedByteType, Vector2, Vector3, Vector4, WebGLRenderer, WebGLRenderTarget, BackSide, Quaternion, Euler,
} from 'three';
import { klemme, mix, stufe, weich, tafel, ART } from './satz.js';
import { maler, oberflaechen, umgebung, VOLL } from './oberflaechen.js';
export * from './satz.js';

const PI = Math.PI;
// Schatten: zwölf statt fünf Proben je Bildpunkt, sonst körnt der Halbschatten
ShaderChunk.shadowmap_pars_fragment = ShaderChunk.shadowmap_pars_fragment.replace(/shadow = \(\s*texture\( shadowMap, vec3\( shadowCoord\.xy \+ vogelDiskSample\( 0, 5, phi \)[\s\S]*?\) \* 0\.2;/, 'shadow = 0.0; for ( int i = 0; i < 12; i ++ ) shadow += texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( i, 12, phi ) * radius, shadowCoord.z ) ); shadow /= 12.0;');

/* ====================================================================== Farbe */
// Tonkurve des Nachbilds je Kanal; licht() rechnet eine Bildschirmfarbe in den Lichtwert zurück, der sie ergibt
const KURVE = 'vec3 ton(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }';
const zurueck = (y) => { y = Math.min(y, 0.985); const a = 2.51 - 2.43 * y, b = 0.03 - 0.59 * y, c = -0.14 * y; return (-b + Math.sqrt(b * b - 4 * a * c)) / (2 * a); };
export function licht(hex, ziel = new Color()) { if (hex.isColor) return ziel.copy(hex); if (Array.isArray(hex)) return ziel.setRGB(...hex); ziel.set(hex); return ziel.setRGB(zurueck(ziel.r), zurueck(ziel.g), zurueck(ziel.b)); }

/* ====================================================================== Himmel und Nebel (GLSL, überall gleich) */
const HIMMEL = /* glsl */`
uniform vec3 uHorizont,uZenit,uGlut,uSonne,uSchleierF; uniform vec4 uNebel; uniform vec3 uBodenN; uniform float uZeit;
// Himmel in Blickrichtung r (ohne Wolken); derselbe Wert ist die Nebelfarbe, darum gibt es keine Kante am Horizont
vec3 himmel(vec3 r){ float y=max(r.y,0.); vec3 c=mix(uHorizont,uZenit,1.-exp(-y*2.1)); float s=max(dot(normalize(vec3(r.x,y,r.z)),uSonne),0.); return c+uGlut*(.42*pow(s,5.)+.75*pow(s,34.)); }
// Anteil Nebel zwischen Auge a und Punkt w: Luft (nah/fern) und Bodennebel (Dichte, Oberkante, Auslauf)
float dunst(vec3 a,vec3 w){ vec3 d=w-a; float l=length(d), k=max(l-uNebel.x,0.)/max(uNebel.y-uNebel.x,.01), t=k*(.9+2.*k);
  if(uBodenN.x>0.){ float y0=max((a.y-uBodenN.y)/uBodenN.z,-3.), y1=max((w.y-uBodenN.y)/uBodenN.z,-3.), dy=y1-y0; t+=uBodenN.x*l*(abs(dy)<.01?exp(-y0):(exp(-y0)-exp(-y1))/dy); }
  return 1.-exp(-t); }
// uNebel.z = Schleier (alles weiß), eigen = wie stark ein Stoff davon betroffen ist
vec3 nebeln(vec3 c,vec3 a,vec3 w,float eigen){ c=mix(c,himmel(normalize(w-a)),dunst(a,w)); return mix(c,uSchleierF,uNebel.z*eigen); }
`;

const TOR = /* glsl */`
uniform float uInnen; uniform vec4 uSperre; uniform vec2 uSperreM; uniform float uTorG; uniform vec3 uTorE,uTorU,uTorV,uTorN,uTorL,uInnenA,uInnenB; uniform mat4 uInnenM;
// Licht durch eine rechteckige Öffnung (Hecktür, Bugklappe): Raumwinkel für das Streulicht, Spiegelbild fürs Glanzlicht
float torKante(vec3 a,vec3 b,vec3 n){ vec3 c=cross(a,b); float l=length(c); return l<1e-5?0.:acos(clamp(dot(a,b),-1.,1.))*dot(c/l,n); }
float torFluss(vec3 p,vec3 n){ vec3 a=normalize(uTorE-p),b=normalize(uTorE+uTorU-p),c=normalize(uTorE+uTorU+uTorV-p),d=normalize(uTorE+uTorV-p); return clamp(abs(torKante(a,b,n)+torKante(b,c,n)+torKante(c,d,n)+torKante(d,a,n))/6.2832*step(0.,max(max(dot(a,n),dot(b,n)),max(dot(c,n),dot(d,n)))),0.,1.); }
float torSpiegel(vec3 p,vec3 r,float rauh){ float k=dot(r,uTorN); if(k<=.001) return 0.; float t=dot(uTorE-p,uTorN)/k; if(t<0.) return 0.; vec3 q=p+r*t-uTorE; float lu=length(uTorU),lv=length(uTorV); vec2 u=vec2(dot(q,uTorU/lu),dot(q,uTorV/lv)); float w=.02+t*rauh*rauh*1.5; vec2 e=smoothstep(-w,w,u)*smoothstep(-w,w,vec2(lu,lv)-u); float f=e.x*e.y; if(uSperre.w>0.){ float ts=dot(uSperre.xyz-p,uTorN)/k; if(ts>0.){ vec3 s=p+r*ts-uSperre.xyz; float ws=.03+ts*rauh*rauh; f*=1.-.93*smoothstep(ws,-ws,abs(dot(s,uTorU/lu))-uSperre.w)*smoothstep(ws,-ws,s.y-uSperreM.x)*smoothstep(-ws,ws,s.y); } } return f; }
`;
const TORLICHT = /* glsl */`
if(uInnen>0.){ vec3 pI=(uInnenM*vec4(vWelt,1.)).xyz, ab=min(pI-uInnenA,uInnenB-pI); float drin=uInnen*smoothstep(-.02,.06,min(ab.x,min(ab.y,ab.z)));
            if(drin>0.){ vec3 nW=inverseTransformDirection(normal,viewMatrix), vW=normalize(cameraPosition-vWelt), rW=reflect(-vW,nW); float tiefe=max(-dot(vWelt-uTorE,uTorN),0.); vec3 streu=uTorL*(torFluss(vWelt,nW)*1.25+(.045+uTorG+.15*exp(-tiefe*.20))*(.85+.25*nW.y));
              vec3 sp=uTorL*(torSpiegel(vWelt,rW,material.roughness)*.95+(.04+.12*exp(-tiefe*.20))); vec3 fr=EnvironmentBRDF(normal,geometryViewDir,material.specularColorBlended,material.specularF90,material.roughness);
              reflectedLight.indirectDiffuse=mix(reflectedLight.indirectDiffuse,material.diffuseContribution*streu,drin); reflectedLight.indirectSpecular=mix(reflectedLight.indirectSpecular,sp*fr,drin); } }`;

/* ====================================================================== Werkstoff: ein Shader für alles Gebaute */
const DETAIL_KOPF = /* glsl */`
varying vec3 vWelt,vLok,vNl; varying vec4 vStoff; varying mat3 vDreh; varying float vExemplar;
uniform sampler2D uBeton,uHolz,uBlech,uSchaum,uWasser,uBoden; uniform sampler2D uSpiegel; uniform mat4 uSpiegelM; 
${HIMMEL}
float linie(float x,float b){ float w=fwidth(x)+1e-5; return smoothstep(b+w,b-w*.3,abs(x)); }
float fuge(float x,float p,float b){ x=abs(fract(x/p+.5)-.5)*p; float w=fwidth(x)+1e-5; return smoothstep(b+w,b-w*.3,x)*clamp(b*2.5/w,0.,1.); }
float zufall2(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
vec3 relief=vec3(0.); // Gefälle in Modellrichtung, wird der Normalen abgezogen
vec2 gefaelle(sampler2D t,vec2 u,vec2 e,vec4 k){ float m=dot(texture2D(t,u),k); return vec2(dot(texture2D(t,u+vec2(e.x,0.)),k)-m,dot(texture2D(t,u+vec2(0.,e.y)),k)-m); }
${TOR}
`;
const DETAIL = /* glsl */`
{ float art=floor(vStoff.z+.5), sz=vStoff.w+vExemplar; vec3 an=abs(vNl), tu,tv; vec2 p; if(an.y>=an.x&&an.y>=an.z){ p=vLok.xz; tu=vec3(1,0,0); tv=vec3(0,0,1); } else if(an.x>=an.z){ p=vLok.zy; tu=vec3(0,0,1); tv=vec3(0,1,0); } else { p=vLok.xy; tu=vec3(1,0,0); tv=vec3(0,1,0); }
  float steht=1.-smoothstep(.4,.8,an.y); vec2 vs=vec2(sz*7.31,sz*3.17);
  if(art<.5){ // Lack: leichte Ungleichheit im Glanz, Staubschleier, Regenläufer
    vec4 b=texture2D(uBlech,p*.21+vs), g=texture2D(uBeton,p*.06+vs); float lf=texture2D(uBlech,p*vec2(.33,.11)+vs).a*steht; diffuseColor.rgb*=(.955+.08*g.g)*(1.-.10*lf*lf); rauhB=clamp(rauhB+.16*(b.g-.42)+.10*lf,.04,1.); }
  else if(art<3.5){ // Holz entlang x, y oder z
    vec3 ax=art<1.5?vec3(1,0,0):art<2.5?vec3(0,1,0):vec3(0,0,1); float hirn=step(.72,dot(an,ax)), laengs=dot(vLok,ax); vec3 qr=normalize(cross(vNl,ax)+1e-4); vec3 qa=abs(tu-ax*dot(tu,ax)); vec3 quer3=dot(qa,qa)>.5?tu:tv; float quer=dot(vLok,quer3);
    vec2 u=vec2(laengs/2.3,quer/.46)+vs; vec4 h=texture2D(uHolz,u); vec2 gf=gefaelle(uHolz,u,vec2(.0012,.0016),vec4(0.,1.,0.,0.));
    if(hirn>.5){ vec2 r=p-vec2(.03,.31)+vs*.02; float ring=.5+.5*sin(length(r)*520.+4.*h.a); h=vec4(ring*.7,h.g,0.,h.a); gf*=.4; }
    vec4 f=texture2D(uHolz,u*.31+.4); vec3 ton=mix(vec3(1.04,1.02,1.),vec3(.70,.57,.44),h.r*.60); ton*=.74+.36*sz1(sz)+.26*(f.a-.45)+.10*(h.g-.4); ton=mix(ton,vec3(.27,.18,.115),h.b*.72); float grau=smoothstep(.30,.72,f.a)*.55; ton=mix(ton,vec3(dot(ton,vec3(.33)))*vec3(1.0,.98,.95),grau); ton*=1.-.24*hirn;
    float dreck=smoothstep(.45,.8,texture2D(uBeton,p*.35+vs).g); ton*=1.-.16*dreck; diffuseColor.rgb*=ton; rauhB=.74+.16*h.g; relief=(ax*gf.x*.4+quer3*gf.y)*(1.6-hirn); }
  else if(art<4.5){ // Beton
    vec2 u=p*.212+vs*.3; vec4 b=texture2D(uBeton,u), g=texture2D(uBeton,u*.25+.3); float lf=texture2D(uSchaum,vec2(p.x*.11+sz,p.y*.05)).a; diffuseColor.rgb*=(.52+.86*b.r)*(.72+.52*g.g)*mix(1.,.62+.68*lf,steht*.8); vec2 gf=gefaelle(uBeton,u,vec2(.0014),vec4(0.,0.,1.,0.)); relief=(tu*gf.x+tv*gf.y)*1.1; }
  else if(art<5.5){ // Aluminium und Blech: gebürstet, beschlagen, Kratzer
    vec4 b=texture2D(uBlech,p*vec2(.9,.9)+vs), g=texture2D(uBlech,p*.17+vs+.3); float lf=texture2D(uBlech,p*vec2(.4,.13)+vs).a*steht; diffuseColor.rgb*=(.80+.20*b.r+.22*(g.g-.4))*(1.-.22*lf); rauhB=clamp(rauhB+.42*(g.g-.42)+.16*(b.r-.5)+.15*lf,.12,1.); vec2 gf=gefaelle(uBlech,p*.17+vs+.3,vec2(.02),vec4(0.,0.,1.,0.)); relief=(tu*gf.x+tv*gf.y)*.10; vec2 gk=gefaelle(uBlech,p*.9+vs,vec2(.0,.0012),vec4(1.,0.,0.,0.)); relief+=tv*gk.y*.10; }
  else if(art<6.5){ // gestrichene Sperrholztafel: Pinselspur, Poren, matte und blanke Stellen
    vec4 h=texture2D(uHolz,p*vec2(.42,.9)+vs), g=texture2D(uBeton,p*.31+vs), g2=texture2D(uBeton,p*.9+vs*2.); float lf=texture2D(uBlech,p*vec2(.35,.17)+vs).a; vec3 k=diffuseColor.rgb; k*=.78+.30*g.g+.22*(g2.r-.5)+.30*(h.g-.4)-.10*h.r; k=mix(k,k*vec3(.60,.66,.68),lf*.38); k=mix(k,k*1.25+vec3(.012,.018,.017),smoothstep(.50,.85,g.r)*.5); diffuseColor.rgb=k; rauhB=clamp(.56+.30*(g.g-.4)+.18*(h.g-.5),.25,1.);
    vec2 gf=gefaelle(uHolz,p*vec2(.42,.9)+vs,vec2(.0016),vec4(0.,1.,0.,0.)), gb=gefaelle(uBeton,p*.31+vs,vec2(.003),vec4(1.,0.,0.,0.)); relief=(tu*gf.x+tv*gf.y)*.6+(tu*gb.x+tv*gb.y)*.12; }
  else if(art<7.5){ // gestrichener Stahl: Abrieb, Rostläufer, Schmutz in großen Flecken
    vec4 g=texture2D(uBeton,p*.13+vs), f=texture2D(uBoden,p*.27+vs); float lf=texture2D(uBlech,p*vec2(.24,.08)+vs).a*steht; vec3 k=diffuseColor.rgb*(.82+.30*g.g)*(1.-.26*lf); float ro=smoothstep(.66,.78,g.r*.55+f.a*.45+lf*.12)*smoothstep(.40,.65,f.g+.3*g.a); k=mix(k,vec3(.12,.078,.055)*(.6+.8*g.a),ro*.7); diffuseColor.rgb=k; rauhB=clamp(rauhB+.25*(g.g-.4)+.35*ro+.12*lf,.1,1.); metallB*=1.-ro; vec2 gf=gefaelle(uBlech,p*.06+vs,vec2(.02),vec4(0.,0.,1.,0.)); relief=(tu*gf.x+tv*gf.y)*.10; }
  else if(art<8.5){ // Asphalt
    vec4 a=texture2D(uBeton,p*.42), b=texture2D(uBeton,p*.047); diffuseColor.rgb*=(.55+.9*a.a)*(.72+.6*b.g); vec2 gf=gefaelle(uBeton,p*.42,vec2(.0012),vec4(0.,0.,0.,1.)); relief=(tu*gf.x+tv*gf.y)*.9; }
  else if(art<9.5){ float g=texture2D(uBeton,p*1.3+vs).r; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.10,.088,.072),.35*g+.12); }
  else if(art<10.5){ // Siebdruckboden: feines Riffelmuster, abgelaufen, in Fahrtrichtung verkratzt
    vec2 r=p*vec2(56.,56.); r.x+=.5*mod(floor(r.y),2.); vec2 z=fract(r)-.5; float fw=max(fwidth(r.x),fwidth(r.y)), da=1.-smoothstep(.35,1.1,fw), ho=smoothstep(.36,.14,length(z*vec2(.8,1.15))); vec4 g=texture2D(uBeton,p*.33+vs), b=texture2D(uBlech,p.yx*vec2(.35,.7)+vs); float ab=smoothstep(.35,.7,g.g+.25*b.r); diffuseColor.rgb*=(.72+.5*g.g+.25*b.r)*(1.+.35*ho*da); rauhB=clamp(rauhB+.32*(g.g-.42)-.12*ab,.10,1.); vec2 zz=-z*ho*(1.-ho)*4.; relief=(tu*zz.x+tv*zz.y)*.42*da; }
  else if(art<11.5){ // Plane: Gewebe und weiche Falten
    vec4 g=texture2D(uBlech,p*.16+vs); float lf=texture2D(uBlech,p*vec2(.4,.12)+vs).a*steht; diffuseColor.rgb*=(.92+.12*g.g)*(1.-.12*lf); vec2 gf=gefaelle(uBlech,p*.16+vs,vec2(.012),vec4(0.,0.,1.,0.)); relief=(tu*gf.x+tv*gf.y)*.22; rauhB=clamp(rauhB+.12*(g.g-.4),.1,1.); }
}`;

// Safari übersetzt jedes Grafikprogramm beim ersten Mal nach Metal; das kostet je Stück ein Vielfaches von Chrome. Dort (und auf jedem Handy) zählt jedes Programm
const SAFARI = /AppleWebKit/.test(navigator.userAgent) && !/Chrome|Chromium|Edg|Android/.test(navigator.userAgent);
const KENNUNG = new Map(), kurz = (lang) => { let k = KENNUNG.get(lang); if (!k) KENNUNG.set(lang, k = `k${KENNUNG.size}`); return k; }; // kurzer Schlüssel statt kilobytelangem Text

export function basis(leinwand, { ruhig = false, klein = false } = {}) {
  const gl = new WebGLRenderer({ canvas: leinwand, antialias: false, alpha: false, powerPreference: 'high-performance' });
  gl.toneMapping = NoToneMapping; gl.shadowMap.enabled = true; gl.shadowMap.type = PCFShadowMap; gl.shadowMap.autoUpdate = false; gl.info.autoReset = false; // Tonwerte macht das Nachbild
  gl.debug.checkShaderErrors = false; // sonst wartet three nach jedem Programm einzeln; geprüft wird in uebersetzt()
  const szene = new Scene(), kamera = new PerspectiveCamera(35, 1, 0.2, 3000), tex = oberflaechen(gl, klein), sparsam = klein || SAFARI, morgen = umgebung(gl, !sparsam), nachVerlust = []; tex.tafel = tafel(klein); szene.environment = morgen.textur || morgen.malen();
  const sonne = new DirectionalLight('#ffd9ae', 2.6); sonne.castShadow = true; sonne.shadow.mapSize.setScalar(klein ? 1536 : 2560); sonne.shadow.bias = -0.0003; sonne.shadow.normalBias = 0.03; sonne.shadow.radius = 3; szene.add(sonne, sonne.target);
  const u = (v) => ({ value: v }), leer = new DataTexture(new Uint8Array([200, 190, 180, 255]), 1, 1); leer.needsUpdate = true;
  // Gemeinsame Regler aller Stoffe. Kapitel ändern sie nur über das, was setze() zurückgibt
  const U = {
    uZeit: u(0), uHorizont: u(new Color()), uZenit: u(new Color()), uGlut: u(new Color()), uSonne: u(new Vector3(0.6, 0.4, 0.4).normalize()), uSchleierF: u(licht('#efe6df')), uNebel: u(new Vector4(20, 200, 0, 0)), uBodenN: u(new Vector3()),
    uBeton: u(tex.beton), uHolz: u(tex.holz), uBlech: u(tex.blech), uSchaum: u(tex.schaum), uWasser: u(tex.wasser), uBoden: u(tex.boden), uKorn: u(tex.korn), uSpiegel: u(leer), uSpiegelM: u(new Matrix4()),
    uInnen: u(0), uTorE: u(new Vector3()), uTorU: u(new Vector3(1, 0, 0)), uTorV: u(new Vector3(0, 1, 0)), uTorN: u(new Vector3(0, 0, 1)), uTorL: u(new Color(1, 1, 1)), uInnenM: u(new Matrix4()), uSperre: u(new Vector4()), uTorG: u(0), uSperreM: u(new Vector2()), uInnenA: u(new Vector3()), uInnenB: u(new Vector3()),
  };

  /* ---------- Stoffe ---------- */
  // Bausteine: vorne/welle = Eckenrechnung (transformed verschieben, objectNormal steht bereit), kopf/farbe/normale/ende/schluss = Bildpunktrechnung
  // Aufdruck der Kiste. In Safari und auf dem Handy steckt er im selben Programm wie der Lack (uDruck wählt), das spart dort eine große Übersetzung
  const DRUCK = '{ float m=texture2D(map,vMapUv).r, ab=texture2D(uBeton,vLok.xy*.9+vLok.z*.7).r, f=texture2D(uHolz,vLok.yx*vec2(.55,.9)).g; diffuseColor=vec4(vec3(.80,.79,.73)*(.75+.35*ab),smoothstep(.35,.65,m)*smoothstep(.14,.42,ab+f*.35-.10)*.93); }';
  const lackStoff = ({ druck = false, ...o } = {}) => !sparsam ? stoff(druck ? { ...o, farbe: DRUCK } : o) : stoff({ ...o, uniforms: { uDruck: u(druck ? 1 : 0) }, kopf: 'uniform float uDruck;', farbe: `if(uDruck>.5) ${DRUCK}`, ...(druck ? {} : { blending: NoBlending }) }); // ohne Mischen gilt der Lack three nicht als „OPAQUE“, sonst wären es wieder zwei Programme
  function stoff({ vorne = '', welle = '', kopf = '', farbe = '', normale = '', ende = '', schluss = '', uniforms = {}, eigen = 1, karte = true, detail = true, ecken = true, tor = true, map = null, ...rest } = {}) {
    const mat = new MeshStandardMaterial({ vertexColors: ecken, map: karte ? map || tex.tafel : null, ...rest }), key = kurz([vorne, welle, kopf, farbe, normale, ende, schluss, detail, ecken, tor].join('|')), eigenU = u(eigen);
    mat.userData.uniforms = uniforms;
    mat.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, U, uniforms, { uEigen: eigenU });
      s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\n${ecken ? 'attribute vec4 stoff;' : 'const vec4 stoff=vec4(.5,0.,0.,0.);'} varying vec3 vWelt,vLok,vNl; varying vec4 vStoff; varying mat3 vDreh; varying float vExemplar; uniform float uZeit;\n${vorne}`)
        .replace('#include <begin_vertex>', `vec3 transformed=position; vLok=position; vNl=normal; vStoff=stoff; vExemplar=0.;
          ${welle}
          mat3 dreh=normalMatrix;
          #ifdef USE_INSTANCING
          vExemplar=fract(sin(dot(instanceMatrix[3].xyz,vec3(12.99,78.23,37.72)))*4375.85); { mat3 im=mat3(instanceMatrix); im[0]=normalize(im[0]); im[1]=normalize(im[1]); im[2]=normalize(im[2]); dreh=normalMatrix*im; }
          #endif
          vDreh=dreh;`)
        .replace('#include <project_vertex>', `#include <project_vertex>
          { vec4 wP=vec4(transformed,1.);
          #ifdef USE_INSTANCING
          wP=instanceMatrix*wP;
          #endif
          vWelt=(modelMatrix*wP).xyz; }`);
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\n#define sz1(x) fract((x)*5.77)\n${DETAIL_KOPF}\nuniform float uEigen${tor === 'wahl' ? ',uTorAn' : ''};\n${kopf}`)
        .replace('#include <color_fragment>', `#include <color_fragment>\nfloat rauhB=${ecken ? 'vStoff.x' : 'roughness'}, metallB=${ecken ? 'vStoff.y' : 'metalness'};\n${detail ? DETAIL : ''}\n${farbe}`)
        .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=clamp(rauhB,.03,1.);').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=clamp(metallB,0.,1.);')
        .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\nnormal=normalize(normal-vDreh*relief*${rest.side === DoubleSide ? 'faceDirection' : '1.'});\n${normale}`)
        .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
          ${tor === 'wahl' ? `if(uTorAn>.5){ ${TORLICHT} }` : tor ? TORLICHT : ''}
          ${ende}`)
        .replace('#include <fog_fragment>', `${schluss}\ngl_FragColor.rgb=nebeln(gl_FragColor.rgb,cameraPosition,vWelt,uEigen);`);
    };
    mat.customProgramCacheKey = () => key; return mat;
  }
  // Stoffe, die nur der Übersetzung wegen als zweiseitig gelten: beim Zeichnen bleiben ihre Rückseiten weg
  const EINSEITIG = new WeakSet(), setzeStoff = gl.state.setMaterial;
  if (sparsam) gl.state.setMaterial = (m, cw) => { setzeStoff(m, cw); if (EINSEITIG.has(m)) gl.state.enable(gl.getContext().CULL_FACE); };
  // Eigene Stoffe (MeshStandardMaterial mit eigenem onBeforeCompile oder ohne) an Nebel, Schleier und Türlicht anschließen
  function anschliessen(mat, { eigen = 1, tor = true } = {}) {
    const torAn = u(tor ? 1 : 0); if (sparsam) tor = true;
    const alt = mat.onBeforeCompile, altKey = mat.customProgramCacheKey ? mat.customProgramCacheKey.bind(mat) : () => '', standard = mat.isMeshStandardMaterial;
    mat.onBeforeCompile = (s, r) => {
      alt?.call(mat, s, r); for (const k of Object.keys(U)) s.uniforms[k] ||= U[k];
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWeltB;').replace('#include <project_vertex>', `#include <project_vertex>
          { vec4 wP=vec4(transformed,1.);
          #ifdef USE_INSTANCING
          wP=instanceMatrix*wP;
          #endif
          vWeltB=(modelMatrix*wP).xyz; }`);
      let f = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vWeltB;\n${HIMMEL}\n${TOR}`).replace('#include <fog_fragment>', `gl_FragColor.rgb=nebeln(gl_FragColor.rgb,cameraPosition,vWeltB,${Number(eigen).toFixed(3)});`);
      if (tor && standard) f = f.replace('#include <lights_fragment_end>', `#include <lights_fragment_end>\n${sparsam ? 'if(uTorAn>.5)' : ''}{ ${TORLICHT.replaceAll('vWelt', 'vWeltB')} }`); s.fragmentShader = f;
      if (sparsam) { s.uniforms.uTorAn = torAn; s.fragmentShader = `uniform float uTorAn;\n${f}`; }
    };
    if (sparsam && standard) { if (mat.side === FrontSide) EINSEITIG.add(mat); mat.side = DoubleSide; mat.shadowSide = BackSide; } // ein Programm für Außenhaut, Innenhaut und dünne Bleche
    mat.customProgramCacheKey = () => `${altKey()}|an|${eigen}|${tor}`; return mat;
  }
  // Sparsame Geräte: Einzelteile laufen als „Serie mit einem Stück“, damit sie dasselbe Programm nehmen wie die echten Serien. Das Bild bleibt gleich
  const EINS = new InstancedBufferAttribute(new Float32Array(new Matrix4().elements), 16), WEISS = new InstancedBufferAttribute(new Float32Array([1, 1, 1]), 3);
  function vereinen(wurzel) {
    if (sparsam) wurzel.traverse((o) => {
      if (!o.isMesh || !o.material.isMeshStandardMaterial) return;
      if (!o.isInstancedMesh) { o.isInstancedMesh = true; o.count = 1; o.instanceMatrix = EINS; o.instanceColor = WEISS; o.morphTexture = null; }
      else o.instanceColor ||= new InstancedBufferAttribute(new Float32Array(o.instanceMatrix.count * 3).fill(1), 3);
    });
    return wurzel;
  }
  const lack = lackStoff();
  function netz(geo, mat = lack, { wirft = true, faengt = true, immer = false } = {}) { const o = new Mesh(geo, mat); o.castShadow = wirft; o.receiveShadow = faengt; o.frustumCulled = !immer; return o; }
  const Q = new Quaternion(), E = new Euler(), P = new Vector3(), G = new Vector3(), MM = new Matrix4();
  // Lage: [x, y, z, gier, nick, roll, größe] oder fertige Matrix
  const lage = (l) => l.isMatrix4 ? l : MM.compose(P.set(l[0], l[1], l[2]), Q.setFromEuler(E.set(l[4] || 0, l[3] || 0, l[5] || 0, 'YXZ')), G.setScalar(l[6] ?? 1));
  function schar(geo, lagen, mat = lack, { wirft = true, faengt = true } = {}) {
    const n = typeof lagen === 'number' ? lagen : lagen.length, o = new InstancedMesh(geo, mat, n); if (Array.isArray(lagen)) { lagen.forEach((l, i) => o.setMatrixAt(i, lage(l))); o.computeBoundingSphere(); } else { o.instanceMatrix.setUsage(DynamicDrawUsage); o.frustumCulled = false; }
    o.castShadow = wirft; o.receiveShadow = faengt; o.setze = (i, ...l) => { o.setMatrixAt(i, lage(l)); o.instanceMatrix.needsUpdate = true; }; return o;
  }

  /* ---------- Himmelskuppel ---------- */
  const kuppel = new Mesh(new SphereGeometry(1, 32, 24), new ShaderMaterial({ side: BackSide, depthWrite: false, depthTest: true, uniforms: { ...U, uWolken: u(0) }, vertexShader: 'varying vec3 d; void main(){ d=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position*100.,1.); gl_Position=p.xyww; }',
    fragmentShader: `${HIMMEL} varying vec3 d; uniform sampler2D uBeton,uSchaum,uBoden; uniform float uWolken;
    void main(){ vec3 r=normalize(d), c=himmel(r); if(uWolken>0.&&r.y>0.){ vec2 q=r.xz/(r.y+.11)*.075+uZeit*.0005; vec2 vz=vec2(texture2D(uBeton,q*.8).g,texture2D(uBeton,q*.8+.4).g)-.5; q+=vz*.22; float a=texture2D(uBeton,q*.55).g, b=texture2D(uBoden,q*.9+.3).a, e=texture2D(uBeton,q*2.6+.1).g, f=texture2D(uSchaum,q*4.7).b; float m=a*.45+b*.32+e*.16+f*.09, w=smoothstep(.40,.60,m)*smoothstep(.015,.16,r.y)*(1.-.55*smoothstep(.45,.9,r.y)), dick=smoothstep(.46,.70,m); float s=max(dot(r,uSonne),0.);
        vec3 wf=c*mix(vec3(1.10,1.05,1.0),vec3(.70,.69,.70),dick)+uGlut*.30*pow(s,6.)*(1.-dick); c=mix(c,wf,w*uWolken); }
      gl_FragColor=vec4(mix(c,uSchleierF,uNebel.z),1.); }` })); kuppel.frustumCulled = false; kuppel.renderOrder = -5; szene.add(kuppel);

  /* ---------- Spiegelboden ---------- */
  const spZiel = new WebGLRenderTarget(4, 4, { type: HalfFloatType, samples: sparsam ? 4 : 0, generateMipmaps: true, minFilter: LinearMipmapLinearFilter, magFilter: LinearFilter }), spKam = new PerspectiveCamera(), spE = new Plane(), spV = new Vector4(), spQ = new Vector4();
  function spiegeln(h) {
    const c = kamera.position, w = kamera.matrixWorld.elements, v = new Vector3(-w[8], -w[9], -w[10]), o = new Vector3(w[4], w[5], w[6]);
    spKam.position.set(c.x, 2 * h - c.y, c.z); spKam.up.set(o.x, -o.y, o.z); spKam.lookAt(c.x + v.x, 2 * h - c.y - v.y, c.z + v.z); spKam.near = kamera.near; spKam.far = kamera.far; spKam.updateMatrixWorld(); spKam.projectionMatrix.copy(kamera.projectionMatrix);
    U.uSpiegelM.value.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(spKam.projectionMatrix).multiply(spKam.matrixWorldInverse);
    // Schräge Nahebene: nichts unterhalb des Bodens darf ins Spiegelbild
    spE.setFromNormalAndCoplanarPoint(P.set(0, 1, 0), G.set(0, h + 0.004, 0)).applyMatrix4(spKam.matrixWorldInverse); spV.set(spE.normal.x, spE.normal.y, spE.normal.z, spE.constant); const m = spKam.projectionMatrix.elements;
    spQ.set((Math.sign(spV.x) + m[8]) / m[0], (Math.sign(spV.y) + m[9]) / m[5], -1, (1 + m[10]) / m[14]); spV.multiplyScalar(2 / spV.dot(spQ)); m[2] = spV.x; m[6] = spV.y; m[10] = spV.z + 1; m[14] = spV.w; spKam.projectionMatrixInverse.copy(spKam.projectionMatrix).invert();
    U.uSpiegel.value = leer; gl.setRenderTarget(spZiel); gl.clear(); gl.render(szene, spKam); U.uSpiegel.value = spZiel.texture;
  }

  /* ---------- Rauminhalt: Nebelbänke, Wolken, Gischt, Strahl für Strahl ---------- */
  const TZ = 'uniform sampler2D uTiefe; uniform vec2 uNF; float tz(vec2 u){ float z=texture2D(uTiefe,u).x*2.-1.; return 2.*uNF.x*uNF.y/(uNF.y+uNF.x-z*(uNF.y-uNF.x)); }';
  const NF = u(new Vector2(0.2, 3000)), tiefeU = u(null), auge = { uProjInv: u(new Matrix4()), uZuWelt: u(new Matrix4()), uAuge: u(new Vector3()) };
  /* code muss vec4 strahl(vec3 ro, vec3 rd, float ende, float wurf, out float weit) liefern: vormultiplizierte Farbe + Deckung,
     weit = mittlere Entfernung. ende = Strecke bis zum festen Bild. himmel(), dunst(), nebeln(), uKorn, uZeit, uSonne stehen bereit. */
  function raum({ code, uniforms = {} }) {
    const mat = new ShaderMaterial({ vertexShader: VOLL, depthTest: false, depthWrite: false, blending: NoBlending, uniforms: { ...U, uTiefe: tiefeU, uNF: NF, ...auge, ...uniforms }, fragmentShader: `precision highp float; precision highp sampler3D; varying vec2 v; uniform sampler3D uKorn; uniform sampler2D uBeton,uSchaum; uniform mat4 uProjInv,uZuWelt; uniform vec3 uAuge; layout(location=1) out vec4 aTiefe; ${TZ} ${HIMMEL} ${code}
      void main(){ vec4 e=uProjInv*vec4(v*2.-1.,1.,1.); vec3 vs=normalize(e.xyz/e.w), rd=normalize((uZuWelt*vec4(vs,0.)).xyz); float weit=0., wurf=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))); vec4 f=strahl(uAuge,rd,tz(v)/max(-vs.z,.01),wurf,weit); f.rgb=mix(f.rgb,uSchleierF*f.a,uNebel.z); gl_FragColor=f; aTiefe=vec4(weit*max(-vs.z,.01),0.,0.,1.); }` });
    return { mat, uniforms };
  }
  // Fertiger Nebel: Bank zwischen unten und oben (Weltmeter), wellige Oberkante, vom Morgenlicht durchschienen
  function nebelbank({ schritte = klein ? 22 : 34 } = {}) {
    const uniforms = { uBank: u(new Vector4(-20, 0, 0.05, 0.02)), uBankW: u(new Vector4(6, 0.6, 0, 400)), uBankF: u(new Vector3(1, 1, 1)), uLoch: u(new Vector4(0, 0, 0, 0)) }; // Bank: unten, oben, Dichte, Kornmaß (1/m) · W: Wellenhöhe, Fetzen 0..1, Windstärke, Reichweite · Loch: Mitte + Radius
    const code = `uniform vec4 uBank,uBankW,uLoch; uniform vec3 uBankF;
      float dichte(vec3 p){ vec3 w=vec3(uZeit*uBankW.z,uZeit*uBankW.z*.12,uZeit*uBankW.z*.35); vec4 n=texture(uKorn,(p*vec3(1.,1.35,1.)+w)*uBank.w), g=texture(uKorn,(p*vec3(1.,1.,1.)+w*.5)*uBank.w*.23+.31), f=texture(uKorn,(p+w*1.6)*uBank.w*3.7); float h=uBank.y+uBankW.x*((g.a-.5)*2.6+(n.a-.5)*1.1+(n.r-.5)*.35); float d=smoothstep(0.,uBankW.x*.9+.15,h-p.y)*smoothstep(uBank.x-.01,uBank.x+.01+abs(uBank.x)*.0,p.y); d*=mix(1.,smoothstep(.36,.66,n.a*.62+g.a*.5+(f.a-.5)*.42),uBankW.y); if(uLoch.w>0.) d*=smoothstep(uLoch.w*.5,uLoch.w,length((p-uLoch.xyz)*vec3(1.,.6,1.))); return d; }
      vec4 strahl(vec3 ro,vec3 rd,float ende,float wurf,out float weit){ weit=0.; float o=uBank.y+uBankW.x*1.9, t0=0., t1=min(ende,uBankW.w); if(ro.y>o){ if(rd.y>=-.0005) return vec4(0.); t0=(ro.y-o)/-rd.y; } else if(rd.y>0.) t1=min(t1,(o-ro.y)/rd.y); if(rd.y<0.) t1=min(t1,(uBank.x-ro.y)/rd.y); if(t1<=t0) return vec4(0.);
        float a=0.,s=0.; vec3 f=vec3(0.); vec3 hf=himmel(normalize(vec3(rd.x,max(rd.y,0.)+.02,rd.z)))*uBankF; float L=t1-t0; for(int i=0;i<${schritte};i++){ float k0=(float(i)+wurf)/${schritte}., k=k0*k0*.65+k0*.35, dk=(2.*k0*.65+.35)/${schritte}.; float t=t0+L*k, dt=L*dk; vec3 p=ro+rd*t; float d=dichte(p); if(d<.004) continue; float da=1.-exp(-d*uBank.z*dt); da*=smoothstep(0.,1.2,ende-t+.3); 
          float tief=dichte(p+uSonne*2.5/(uBank.w*40.+.02)); float tief2=dichte(p+uSonne*6./(uBank.w*40.+.02)+vec3(0.,.06/uBank.w,0.)); float li=exp(-tief*1.1-tief2*.7); vec3 c=hf*mix(vec3(.66,.69,.74),vec3(1.10,1.05,1.),li); c=mix(c,himmel(rd),dunst(ro,p)); f+=(1.-a)*da*c; s+=(1.-a)*da*t; a+=(1.-a)*da; if(a>.985) break; }
        weit=a>0.?s/a:0.; return vec4(f,a); }`;
    return raum({ code, uniforms });
  }

  /* ---------- Nachbild ---------- */
  const male = maler(gl), ziel = new WebGLRenderTarget(4, 4, { type: HalfFloatType, samples: 4, depthTexture: new DepthTexture(4, 4) }), halb = (o = {}) => new WebGLRenderTarget(4, 4, { type: HalfFloatType, depthBuffer: false, ...o }); tiefeU.value = ziel.depthTexture;
  const wz = halb({ count: 2 }), ao1 = halb({ type: UnsignedByteType }), ao2 = halb({ type: UnsignedByteType }), m1 = halb(), m2 = halb(), blur = halb(), gl1 = halb(), gl2 = halb(), fert = halb({ type: UnsignedByteType }); wz.textures[1].minFilter = wz.textures[1].magFilter = NearestFilter;
  const mat = (f, un) => new ShaderMaterial({ vertexShader: VOLL, fragmentShader: `precision highp float; varying vec2 v; ${f}`, uniforms: un, depthTest: false, depthWrite: false, blending: NoBlending }), d = { uTiefe: tiefeU, uNF: NF }, uP = u(new Vector4());
  const mA = mat(`${TZ} uniform vec4 uP; uniform float uR; vec3 ort(vec2 u){ float z=tz(u); return vec3((u*2.-1.+uP.zw)*z/uP.xy,-z); }
    void main(){ vec3 p=ort(v); if(-p.z>400.){ gl_FragColor=vec4(1.); return; } vec2 px=1./vec2(textureSize(uTiefe,0)); vec3 l=p-ort(v-vec2(px.x*1.5,0.)), r=ort(v+vec2(px.x*1.5,0.))-p, u=p-ort(v-vec2(0.,px.y*1.5)), o=ort(v+vec2(0.,px.y*1.5))-p; vec3 n=normalize(cross(abs(l.z)<abs(r.z)?l:r,abs(u.z)<abs(o.z)?u:o));
      ivec2 k=ivec2(gl_FragCoord.xy)&3; float w=float((k.x*5+k.y*7+(k.x^k.y)*3)&15)/16., s=0.; float rad=max(uR,-p.z*.012); vec2 g=rad*uP.xy*.5/-p.z; g*=min(1.,.2/max(g.y,1e-4));
      for(int i=0;i<${klein ? 12 : 20};i++){ float f=(float(i)+w)/${klein ? '12.' : '20.'}, a=f*18.85+w*6.283; vec3 q=ort(v+vec2(cos(a),sin(a))*g*(.05+.95*f*f))-p; float l2=dot(q,q); s+=max(0.,dot(q,n)-.006-.0016*-p.z)/(l2/rad*1.6+.03*rad)*smoothstep(rad*rad*1.3,rad*rad*.3,l2); }
      gl_FragColor=vec4(clamp(1.-s*${klein ? '.135' : '.082'},0.,1.)); }`, { ...d, uP, uR: u(1) });
  const mAb = mat(`${TZ} uniform sampler2D b; void main(){ float z=tz(v),s=0.,g=0.; vec2 px=1./vec2(textureSize(b,0)); for(int y=-2;y<2;y++) for(int x=-2;x<2;x++){ vec2 u=v+(vec2(x,y)+.5)*px; float w=1./(.004+abs(tz(u)-z)/z); s+=texture2D(b,u).r*w; g+=w; } gl_FragColor=vec4(s/g); }`, { ...d, b: u(ao1.texture) });
  // Verdeckung aufs Bild, im Nebel schwächer; Alpha = Entfernung fürs Objektiv
  const mM = mat(`${TZ} ${HIMMEL} uniform sampler2D b,ao; uniform mat4 uProjInv,uZuWelt; uniform vec3 uAuge; uniform float uKraft;
    void main(){ float z=tz(v); vec3 c=texture2D(b,v).rgb; if(z<uNF.y*.9){ vec4 e=uProjInv*vec4(v*2.-1.,1.,1.); vec3 vs=e.xyz/e.w; vs*=z/-vs.z; vec3 w=(uZuWelt*vec4(vs,1.)).xyz; float a=(1.-texture2D(ao,v).r)*(1.-dunst(uAuge,w))*(1.-uNebel.z)*uKraft, hell=dot(c,vec3(.3,.6,.1)); c*=mix(vec3(1.),mix(vec3(.26,.27,.31),vec3(.66,.66,.68),smoothstep(.4,1.4,hell)),a); } else z=2500.; gl_FragColor=vec4(min(c,vec3(8.)),z); }`, { ...U, ...d, ...auge, b: u(ziel.texture), ao: u(ao2.texture), uKraft: u(1) });
  // Rauminhalt mit nach Tiefe gewichteter Vergrößerung einsetzen
  const mR = mat(`${TZ} uniform sampler2D b,wf,wt; uniform float uAn;
    void main(){ vec4 m=texture2D(b,v); float z=tz(v); vec2 gr=vec2(textureSize(wf,0)), p=v*gr-.5, i=floor(p), f=p-i; vec4 w=vec4(0.); float wz=0.,k=0.; for(int y=-1;y<3;y++) for(int x=-1;x<3;x++){ vec2 u=(i+vec2(x,y)+.5)/gr; vec2 q2=abs(vec2(x,y)-f); float dz=tz(u), e=max(0.,2.-q2.x)*max(0.,2.-q2.y)/(1.+80.*abs(dz-z)/z)+1e-5; vec4 q=texture2D(wf,u); w+=q*e; wz+=texture2D(wt,u).r*q.a*e; k+=e; }
      wz/=max(w.a,1e-5); w*=uAn/k; if(w.a>.002) gl_FragColor=vec4(m.rgb*(1.-w.a)+w.rgb,mix(m.a,max(wz,.2),smoothstep(.45,.9,w.a))); else gl_FragColor=m; }`, { ...d, b: u(null), wf: u(wz.textures[0]), wt: u(wz.textures[1]), uAn: u(1) });
  const KREIS = 'uniform float uF,uS; float kreis(float z){ float k=(z-uF)/z; return sign(k)*clamp((abs(k)-.05)*1.5*uS,0.,1.); }', L = { uF: u(30), uS: u(0), uG: u(0.02), uAr: u(1), uK: u(1) }, tap = klein ? 24 : 40, bild = u(null);
  const mB = mat(`uniform sampler2D b; uniform float uG,uAr,uK; ${KREIS} vec4 hol(vec2 u){ ivec2 g=textureSize(b,0); return texelFetch(b,clamp(ivec2(u*vec2(g)),ivec2(0),g-1),0); } void main(){ vec4 m=hol(v); float c=kreis(m.a), ac=abs(c); vec3 s=m.rgb; float g=1., n=ac; float w=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.283;
      for(int i=1;i<${tap};i++){ float r=pow(float(i)/${tap}.,.62), a=float(i)*2.39996+w*.12; vec4 q=hol(v+vec2(cos(a)*uAr,sin(a))*r*uG*uK); float k=abs(kreis(q.a)); if(q.a>m.a*1.02) k=min(k,ac); float e=smoothstep(r-.1,r+.1,k/uK)*smoothstep(.02,.07,k); s+=mix(s/g,q.rgb,e); g+=1.; n=max(n,e*k*step(q.a,m.a*.99)*(1.-r*.35)); } gl_FragColor=vec4(s/g,n); }`, { b: bild, ...L });
  const mH = mat(`uniform sampler2D b; uniform vec2 uD; uniform float uE; void main(){ vec3 s=vec3(0.); float g=0.; for(int i=-6;i<=6;i++){ float w=exp(-float(i*i)*.07); vec3 c=texture2D(b,v+uD*float(i)).rgb; if(uE>0.){ float l=max(c.r,max(c.g,c.b)); c*=smoothstep(uE,uE+1.2,l); } s+=min(c,vec3(3.))*w; g+=w; } gl_FragColor=vec4(s/g,1.); }`, { b: u(null), uD: u(new Vector2()), uE: u(0) });
  const mE = mat(`uniform sampler2D b,u,h; uniform float uGlanz; ${KREIS} ${KURVE}
    void main(){ vec4 m=texture2D(b,v); vec3 c=m.rgb; float k=0.; if(uS>.01){ vec4 q=texture2D(u,v); vec2 hp=1.15/vec2(textureSize(u,0)); vec4 a=texture2D(u,v+hp*vec2(1.,.35))+texture2D(u,v+hp*vec2(-1.,-.35))+texture2D(u,v+hp*vec2(-.35,1.))+texture2D(u,v+hp*vec2(.35,-1.)); q=mix(q,q*.3+a*.175,smoothstep(.1,.45,max(q.a,abs(kreis(m.a))))); k=max(abs(kreis(m.a)),q.a); c=mix(c,q.rgb,smoothstep(.03,.12,k)); }
      if(k<.05&&m.a<900.){ vec2 px=1./vec2(textureSize(b,0)); vec3 n=texture2D(b,v+vec2(px.x,0.)).rgb+texture2D(b,v-vec2(px.x,0.)).rgb+texture2D(b,v+vec2(0.,px.y)).rgb+texture2D(b,v-vec2(0.,px.y)).rgb; c=max(c+clamp((c-n*.25)*.45,-c*.12-.004,c*.12+.004),0.); }
      c+=texture2D(h,v).rgb*.10*uGlanz; vec2 r=v-.5; c*=1.-.16*dot(r,r); float l=dot(c,vec3(.25,.65,.1)); c=mix(vec3(l),c,1.04); c+=vec3(.0035,.0045,.0065); // Dunst in den Schatten, leicht kühl
      c=ton(max(c,0.)); gl_FragColor=sRGBTransferOETF(vec4(c,1.)); gl_FragColor.a=dot(gl_FragColor.rgb,vec3(.3,.59,.11)); }`, { b: bild, u: u(blur.texture), h: u(gl2.texture), uGlanz: u(1), ...L });
  // Kantenglättung: Stufen entlang der Kante verschleifen, dazu feines Filmkorn
  const mK = mat(`uniform sampler2D b; uniform float uZeit; void main(){ vec2 px=1./vec2(textureSize(b,0)); vec4 m=texture2D(b,v); float n=texture2D(b,v+vec2(0.,px.y)).a, s=texture2D(b,v-vec2(0.,px.y)).a, o=texture2D(b,v+vec2(px.x,0.)).a, w=texture2D(b,v-vec2(px.x,0.)).a, h=max(m.a,max(max(n,s),max(o,w))), t=min(m.a,min(min(n,s),min(o,w))), sp=h-t; vec3 c=m.rgb;
      if(sp>max(.035,h*.07)){ float no=texture2D(b,v+px).a, sw=texture2D(b,v-px).a, nw=texture2D(b,v+vec2(-px.x,px.y)).a, so=texture2D(b,v+vec2(px.x,-px.y)).a; bool quer=abs(n+s-2.*m.a)*2.+abs(no+so-2.*o)+abs(nw+sw-2.*w)>=abs(o+w-2.*m.a)*2.+abs(no+nw-2.*n)+abs(so+sw-2.*s);
        float a1=quer?s:w, a2=quer?n:o; bool minus=abs(a1-m.a)>=abs(a2-m.a); float g=.25*max(abs(a1-m.a),abs(a2-m.a)), len=quer?px.y:px.x; if(minus) len=-len; float mit=.5*((minus?a1:a2)+m.a); vec2 u=v; if(quer) u.y+=len*.5; else u.x+=len*.5; vec2 st=quer?vec2(px.x,0.):vec2(0.,px.y);
        float d1=0.,d2=0.,e1=0.,e2=0.; vec2 u1=u,u2=u; for(int i=0;i<9;i++){ float k=i<3?1.:i<6?1.5:3.; if(abs(e1)<g){ u1-=st*k; e1=texture2D(b,u1).a-mit; } if(abs(e2)<g){ u2+=st*k; e2=texture2D(b,u2).a-mit; } }
        d1=quer?v.x-u1.x:v.y-u1.y; d2=quer?u2.x-v.x:u2.y-v.y; bool nah1=d1<d2; float e=nah1?e1:e2; float vers=((m.a-mit<0.)!=(e<0.))?.5-min(d1,d2)/(d1+d2):0.; float mi=(2.*(n+s+o+w)+no+sw+nw+so)/12., sub=smoothstep(0.,1.,clamp(abs(mi-m.a)/sp,0.,1.)); vers=max(vers,sub*sub*.55); vec2 z=v; if(quer) z.y+=vers*len; else z.x+=vers*len; c=texture2D(b,z).rgb; }
      float ko=fract(sin(dot(gl_FragCoord.xy+fract(uZeit)*61.,vec2(12.9898,78.233)))*43758.5453)-.5; float l=dot(c,vec3(.33)); gl_FragColor=vec4(c+ko*(.008+.016*(1.-l)),1.); }`, { b: u(fert.texture), uZeit: U.uZeit });

  /* ---------- Programme vorab übersetzen ----------
     Alles wird auf einmal bestellt und nebenher übersetzt; der Hauptfaden fragt nur nach, statt bei jedem Programm zu warten. */
  const hSzene = new Scene(), hNetz = new Mesh(new PlaneGeometry(2, 2)), hKam = new PerspectiveCamera(), GEGEN = { [FrontSide]: BackSide, [BackSide]: FrontSide, [DoubleSide]: DoubleSide }, tiefen = new Map(); hNetz.frustumCulled = false; hSzene.add(hNetz);
  function einzeln(stoffe, wohin = wz) { const alt = gl.getRenderTarget(); gl.setRenderTarget(wohin); for (const m of stoffe) { hNetz.material = m; gl.compile(hSzene, hKam); } gl.setRenderTarget(alt); return stoffe; }
  // Schattenstoffe legt three erst beim ersten Schatten an; hier dieselben Programme mit gleichen Schaltern vorweg
  const tiefe = (m) => { const map = m.map || null, k = `${map?.uuid}|${m.alphaTest}|${m.side}|${m.shadowSide}`; let t = tiefen.get(k); if (!t) { t = new MeshDepthMaterial(); t.side = m.shadowSide ?? GEGEN[m.side]; t.map = map; t.alphaTest = m.alphaTest; tiefen.set(k, t); } return t; };
  // Bestellt alle Programme eines Kapitels, gibt die Stoffe zurück (für uebersetzt())
  function bestellen(wurzel, raeume = []) {
    const alt = gl.getRenderTarget(), stoffe = new Set(), werfer = []; gl.setRenderTarget(ziel); gl.compile(wurzel, kamera, szene);
    wurzel.traverse((o) => { if (!o.material) return; stoffe.add(o.material); if (o.castShadow) werfer.push([o, o.material]); });
    for (const [o, m] of werfer) o.material = tiefe(m); if (werfer.length) gl.compile(wurzel, kamera, szene); for (const [o, m] of werfer) { stoffe.add(o.material); o.material = m; }
    gl.setRenderTarget(alt); return [...stoffe, ...einzeln(raeume.filter(Boolean).map((r) => r.mat))];
  }
  const programme = (stoffe) => stoffe.flatMap((m) => [...(gl.properties.get(m).programs?.values() || [])]);
  // Fragt höchstens ein unfertiges Programm je Aufruf ab (jede Frage ist ein Gang zum Grafikprozess)
  function offen(liste) { while (liste.length && liste[liste.length - 1].isReady()) { const p = liste.pop(), g = gl.getContext(); if (!g.getProgramParameter(p.program, g.LINK_STATUS) && !g.isContextLost()) console.error('Grafikprogramm fehlerhaft:', g.getProgramInfoLog(p.program), g.getShaderInfoLog(p.fragmentShader) || g.getShaderInfoLog(p.vertexShader)); } return liste.length > 0; }
  const uebersetzt = (stoffe) => new Promise((gut) => { const l = programme(stoffe); (function frag() { if (gl.getContext().isContextLost() || !offen(l)) gut(); else setTimeout(frag, 30); })(); });
  // Wartet, bis die Grafikkarte alles Bisherige wirklich gezeichnet hat. Chrome nimmt Aufträge sonst sofort an und hält die Seite später in einem Stück auf
  const gemalt = () => new Promise((gut) => { const g = gl.getContext(); if (SAFARI || g.isContextLost()) { gut(); return; } const f = g.fenceSync(g.SYNC_GPU_COMMANDS_COMPLETE, 0); g.flush(); (function frag() { if (g.isContextLost() || !f || g.getSyncParameter(f, g.SYNC_STATUS) === g.SIGNALED) { if (f) g.deleteSync(f); gut(); } else setTimeout(frag, 8); })(); });
  // Zutaten des Nachbilds, die das erste Bild nicht braucht: kommen dazu, sobald sie übersetzt sind, und blenden weich ein
  const ZUTAT = { ao: { stoffe: [mA, mAb] }, linse: { stoffe: [mB] }, glanz: { stoffe: [mH] }, raum: { stoffe: [mR] } }; for (const z of Object.values(ZUTAT)) z.an = 0;
  const kern = [mM, mE], male0 = [mK];
  let erste = null; const auftraege = [];
  // Erster Schritt: alles fürs erste Bild bestellen. wurzel = Kapitel, raeume = dessen Nebel
  function anfang(wurzeln, raeume = []) {
    const l = [...wurzeln.flatMap((w) => bestellen(w)), ...bestellen(kuppel), ...einzeln(tex.stoffe), ...einzeln(morgen.stoffe), ...einzeln(kern), ...einzeln(male0, null), ...einzeln(auftraege.map((a) => a.stoff))]; if (!sparsam) { l.push(...zutaten(raeume)); erste = null; for (const z of Object.values(ZUTAT)) z.an = 1; } return l;
  }
  // Bestellt den Rest des Nachbilds; auf sparsamen Geräten erst nach dem ersten Bild, damit es nichts aufhält
  function zutaten(raeume = []) {
    const nebel = einzeln(raeume.filter(Boolean).map((r) => r.mat)), spaet = Object.values(ZUTAT).flatMap((z) => einzeln(z.stoffe)).concat(nebel);
    erste = Object.values(ZUTAT).map((z) => [z, programme(z === ZUTAT.raum ? [...z.stoffe, ...nebel] : z.stoffe)]); return spaet;
  }
  // Kacheln und Himmelslicht malen (Programme müssen da sein)
  function malen() { tex.malen(); szene.environment = morgen.malen(); }
  function nachmalen() { for (const a of auftraege.splice(0)) a.tu(); }

  /* ---------- Bild ---------- */
  const deckel = Math.sqrt((klein ? 0.95e6 : 2.1e6) / (leinwand.clientWidth * leinwand.clientHeight || 1e6)); let dichte = Math.min(devicePixelRatio || 1, klein ? 1.7 : 1.5, Math.max(1, deckel));
  const NORM = {
    ort: [0, 2, 10], blick: [0, 1, 0], fov: 35, rolle: 0, versatz: [0, 0], fokus: 10, unschaerfe: 0, schleier: 0, nahfern: [0.2, 3000], nebel: { farbe: '#eadfd8', nah: 20, fern: 200 }, boden: { dichte: 0, hoehe: 0, abfall: 3 }, himmel: { zenit: '#dcd9d6', glut: 1, wolken: 0 },
    sonne: { richtung: [0.6, 0.42, 0.5], farbe: '#ffd9ae', staerke: 2.6 }, umgebung: 1, schatten: { mitte: null, radius: 20 }, ao: { radius: 0.8, kraft: 1 }, tor: null, spiegel: null, raum: null, kiste: null,
  };
  const farbeA = new Color(), farbeB = new Color(), blickV = new Vector3(), HOCH = new Vector3(0, 1, 0), t3 = new Vector3();
  // Zwei Rückgaben mischen (t = 0..1): Zahlen, Listen, Farben (#hex) und Untergruppen; Fehlendes kommt aus der Norm
  function mische(a, b, t, n = NORM) {
    if (t <= 0) return a; if (t >= 1) return b; const o = {};
    for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) {
      const x = a[k] ?? n?.[k], y = b[k] ?? n?.[k];
      if (typeof x === 'number' && typeof y === 'number') o[k] = mix(x, y, t);
      else if (typeof x === 'string' && x[0] === '#' && y?.[0] === '#') o[k] = '#' + farbeA.set(x).lerp(farbeB.set(y), t).getHexString();
      else if (Array.isArray(x) && Array.isArray(y) && typeof x[0] === 'number' && x.length === y.length) o[k] = x.map((w, i) => mix(w, y[i], t));
      else if (x && y && typeof x === 'object' && typeof y === 'object' && !Array.isArray(x)) o[k] = mische(x, y, t, n?.[k] || null);
      else o[k] = t < 0.5 ? x : y;
    } return o;
  }
  // Fester Blick auf die Kiste an den Nähten T = 3,72 und 7,72: alles weiß, nur die Kiste steht im Bild. kiste = { ort, drehung (Gier), mass }
  function naht(kiste, hoch) {
    const g = (Array.isArray(kiste.drehung) ? kiste.drehung[1] : kiste.drehung) || 0, m = kiste.mass ?? 1, a = g - 0.42, anteil = hoch ? 0.22 : 0.3, w = 2 * m / (2 * anteil * Math.tan(15 * PI / 180)), h = 0.13, [x, y, z] = kiste.ort, M = [x, y + m, z];
    const s = g + 0.55; return { ...NORM, ort: [M[0] + Math.sin(a) * Math.cos(h) * w, M[1] + Math.sin(h) * w, M[2] + Math.cos(a) * Math.cos(h) * w], blick: M, fov: 30, fokus: w, schleier: 1, nebel: { farbe: '#eadfd8', nah: w * 1.5, fern: w * 8 }, sonne: { richtung: [Math.sin(s) * 0.86, 0.5, Math.cos(s) * 0.86], farbe: '#ffd9ae', staerke: 2.2 }, schatten: { mitte: M, radius: 6 }, kiste };
  }

  function groesse() {
    const b = leinwand.clientWidth, h = leinwand.clientHeight; gl.setPixelRatio(dichte); gl.setSize(b, h, false); const B = Math.round(b * dichte), H = Math.round(h * dichte), g = (o, k) => o.setSize(Math.max(2, Math.round(B * k)), Math.max(2, Math.round(H * k)));
    for (const o of [ziel, m1, m2, fert]) o.setSize(B, H); g(wz, 0.5); g(ao1, 0.5); g(ao2, 0.5); g(blur, 0.5); g(gl1, 0.25); g(gl2, 0.25); g(spZiel, klein ? 0.4 : 0.5); L.uAr.value = H / B; kamera.aspect = b / h;
  }
  let bilder = 0, vorher = '';
  function einstellen(o) {
    const w = { ...NORM, ...o }, n = { ...NORM.nebel, ...o.nebel }, hi = { ...NORM.himmel, ...o.himmel }, so = { ...NORM.sonne, ...o.sonne }, bo = { ...NORM.boden, ...o.boden }, sch = { ...NORM.schatten, ...o.schatten }, ao = { ...NORM.ao, ...o.ao };
    licht(n.farbe, U.uHorizont.value); licht(hi.zenit, U.uZenit.value); U.uNebel.value.set(n.nah, n.fern, w.schleier, 0); U.uBodenN.value.set(bo.dichte, bo.hoehe, bo.abfall); kuppel.material.uniforms.uWolken.value = hi.wolken;
    U.uSonne.value.set(...so.richtung).normalize(); sonne.color.set(so.farbe); sonne.intensity = so.staerke; U.uGlut.value.copy(sonne.color).multiplyScalar(0.62 * hi.glut);
    szene.environmentIntensity = w.umgebung; szene.environmentRotation.y = Math.atan2(-U.uSonne.value.z, U.uSonne.value.x);
    kamera.position.set(...w.ort); blickV.set(...w.blick); kamera.up.copy(HOCH); if (Math.abs(t3.copy(blickV).sub(kamera.position).normalize().y) > 0.995) kamera.up.set(0, 0, -1); kamera.lookAt(blickV); if (w.rolle) kamera.rotateZ(w.rolle); kamera.fov = w.fov; [kamera.near, kamera.far] = w.nahfern;
    const b = leinwand.clientWidth, h = leinwand.clientHeight; if (w.versatz[0] || w.versatz[1]) kamera.setViewOffset(b, h, -w.versatz[0] * b, -w.versatz[1] * h, b, h); else kamera.clearViewOffset(); kamera.updateProjectionMatrix(); kamera.updateMatrixWorld();
    // Schattenkarte auf ganze Bildpunkte einrasten, sonst flimmern die Kanten bei bewegter Mitte
    const r = sch.radius, M = sch.mitte ? t3.set(...sch.mitte) : t3.copy(blickV), S = sonne.shadow.camera, px = 2 * r / sonne.shadow.mapSize.x; S.left = S.bottom = -r; S.right = S.top = r; S.near = 0.5; S.far = r * 6; S.updateProjectionMatrix(); sonne.shadow.normalBias = Math.max(0.012, px * 1.6);
    sonne.target.position.copy(M); sonne.position.copy(M).addScaledVector(U.uSonne.value, r * 3);
    const tor = w.tor; U.uInnen.value = tor ? tor.staerke ?? 1 : 0; if (tor) { U.uTorE.value.set(...tor.ecke); U.uTorU.value.set(...tor.breite); U.uTorV.value.set(...tor.hoehe); U.uTorN.value.set(...tor.nach).normalize(); licht(tor.licht || n.farbe, U.uTorL.value); if (tor.sperre) { const q = tor.sperre; U.uSperre.value.set(q[0], q[1], q[2], q[3]); U.uSperreM.value.set(q[4], 0); } else U.uSperre.value.w = 0; if (tor.matrix) U.uInnenM.value.copy(tor.matrix); else U.uInnenM.value.identity(); U.uInnenA.value.set(...tor.innen[0]); U.uInnenB.value.set(...tor.innen[1]); }
    U.uTorG.value = w.torGrund || 0; NF.value.set(...w.nahfern); mA.uniforms.uR.value = ao.radius; mM.uniforms.uKraft.value = ao.kraft * ZUTAT.ao.an; L.uF.value = w.fokus; L.uS.value = w.unschaerfe * ZUTAT.linse.an; mR.uniforms.uAn.value = ZUTAT.raum.an; mE.uniforms.uGlanz.value = ZUTAT.glanz.an; L.uK.value = klemme(1.43 * L.uS.value, 0.02, 1); L.uG.value = klein ? 0.02 : 0.026; return w;
  }
  const B = {
    gl, szene, kamera, klein, ruhig, tex, U, stoff, lackStoff, anschliessen, lack, netz, schar, lage, raum, nebelbank, licht, mische, naht, NORM, HIMMEL, groesse, sonne, get dichte() { return dichte; }, set dichte(x) { dichte = x; groesse(); }, sparsam, vereinen, bestellen, uebersetzt, gemalt, anfang, zutaten, malen, nachmalen, nachVerlust,
    // Einmalige Malarbeit eines Kapitels (z. B. Fernbild der Bäume): läuft, sobald ihr Programm übersetzt ist
    auftrag(stoff, tu) { auftraege.push({ stoff, tu }); nachVerlust.push({ stoff, tu }); }, auftragsStoffe: () => einzeln(auftraege.map((a) => a.stoff)),
    // Nach einem Grafikverlust ist alles Gemalte leer und alles Übersetzte weg
    neu() { tex.tafel.userData.male(); auftraege.length = 0; auftraege.push(...nachVerlust); bilder = 0; for (const z of Object.values(ZUTAT)) z.an = 0; },
    // Ohne Warten (Standbilder, Prüfwerkzeuge)
    sofort() { malen(); nachmalen(); erste = null; for (const z of Object.values(ZUTAT)) z.an = 1; },
    // Zeichnet die Szene mit dem, was setze() zurückgegeben hat
    zeichne(o, z, { still = false, dt = 0 } = {}) {
      if (erste) { for (const e of erste) if (!offen(e[1])) e[0].an = dt ? Math.min(1, e[0].an + dt / 0.8) : 1; if (erste.every((e) => e[0].an >= 1)) erste = null; }
      U.uZeit.value = z; const w = einstellen(o); szene.updateMatrixWorld(); gl.info.reset();
      const e = kamera.projectionMatrix.elements; uP.value.set(e[0], e[5], e[8], e[9]); auge.uProjInv.value.copy(kamera.projectionMatrixInverse); auge.uZuWelt.value.copy(kamera.matrixWorld); auge.uAuge.value.copy(kamera.position);
      const m = `${w.ort}${w.schatten.mitte}`; gl.shadowMap.needsUpdate = !still && (bilder < 4 || m !== vorher || bilder % 2 === 0); vorher = m; bilder++;
      if (w.spiegel !== null && w.spiegel !== undefined) { const n = U.uNebel.value.y; U.uNebel.value.y = n * (w.spiegelNebel ?? 1); spiegeln(w.spiegel); U.uNebel.value.y = n; } else U.uSpiegel.value = leer;
      gl.setRenderTarget(ziel); gl.clear(); gl.render(szene, kamera); B.dreiecke = gl.info.render.triangles;
      if (ZUTAT.ao.an) { male(mA, ao1); male(mAb, ao2); } male(mM, m1); let a = m1, c = m2; for (const r of (ZUTAT.raum.an && w.raum) || []) { if (!r) continue; male(r.mat, wz); mR.uniforms.b.value = a.texture; male(mR, c); [a, c] = [c, a]; }
      bild.value = a.texture; if (L.uS.value > 0.01) male(mB, blur);
      if (ZUTAT.glanz.an) { mH.uniforms.b.value = a.texture; mH.uniforms.uE.value = 1.25; mH.uniforms.uD.value.set(1.4 / gl1.width, 0); male(mH, gl1); mH.uniforms.b.value = gl1.texture; mH.uniforms.uE.value = 0; mH.uniforms.uD.value.set(0, 1.4 / gl1.height); male(mH, gl2); } male(mE, fert); male(mK, null);
    },
    neuerSchatten() { bilder = 0; }, spiegelZiel: spZiel,
    dreiecke: 0,
  };
  groesse(); return B;
}
export { ART, klemme, mix, stufe, weich };

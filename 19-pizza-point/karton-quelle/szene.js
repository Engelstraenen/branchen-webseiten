// 3D-Bühne „Der Karton“: Pizza-Point-Lieferkarton aus Wellpappe auf einem Drehteller.
// Maße in Metern (33 × 33 × 4,2 cm). Der Karton steht immer auf dem Boden, gedreht wird der Teller,
// die Kamera ändert nur Höhe und Abstand. Alles hängt am Scrollstand p (0…1), vor und zurück gleich.
import {
  BufferAttribute, BufferGeometry, CanvasTexture, Color, DataTexture, DirectionalLight, DoubleSide, ExtrudeGeometry,
  Group, Mesh, MeshBasicMaterial, MeshStandardMaterial, NeutralToneMapping, PCFShadowMap, PerspectiveCamera,
  PlaneGeometry, PMREMGenerator, Points, Scene, ShaderMaterial, ShadowMaterial, Shape, SRGBColorSpace, Vector3, WebGLRenderer,
} from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { druckDeckel, druckDeckelInnen, druckWand, fettpapier, kontaktSchatten } from './drucke.js';

const W = 0.33, D = 0.33, H = 0.042, T = 0.0038;      // Breite, Tiefe, Höhe, Pappstärke (B-Welle)
const R = 0.24;                                       // Bezugsradius für den Bildausschnitt
// Weiß gestrichene Wellpappe wie im Story-Film, brauner Kern an den Schnittkanten
const WEISS = new Color('#dedbd6'), KERN = new Color('#b4895d'), TINTE = new Color('#2c2723');
const klemme = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const weich = (x) => x * x * (3 - 2 * x);
const grad = Math.PI / 180;

/* Kamerafahrt: [p, Drehteller°, Kamerahöhe°, Abstand, Deckel°]
   Haltepunkte: Deckel-Logo von oben, dann jede Seitenwand frontal, dann klappt der Deckel auf. */
const WEG = [
  [0.00, 32, 34, 1.16, 0],
  [0.07, 14, 58, 1.04, 0],
  [0.15, 0, 80, 0.96, 0],
  [0.23, 0, 80, 0.96, 0],
  [0.33, 0, 13, 0.8, 0],
  [0.38, 0, 13, 0.8, 0],
  [0.47, -90, 13, 0.8, 0],
  [0.51, -90, 13, 0.8, 0],
  [0.60, -180, 13, 0.8, 0],
  [0.64, -180, 13, 0.8, 0],
  [0.73, -270, 13, 0.8, 0],
  [0.77, -270, 13, 0.8, 0],
  [0.89, -332, 38, 1.34, -106],
  [1.00, -338, 41, 1.3, -106],
];
export const ANSICHTEN = [[0, 'Deckel'], [0.28, 'Vorderseite'], [0.43, 'Rechte Seite'], [0.555, 'Rückseite'], [0.685, 'Linke Seite'], [0.82, 'Innen']];

function zustand(p) {
  let i = 0; while (i < WEG.length - 2 && p > WEG[i + 1][0]) i++;
  const a = WEG[i], b = WEG[i + 1], t = weich(klemme((p - a[0]) / (b[0] - a[0])));
  return a.map((v, k) => (k ? v + (b[k] - v) * t : p));
}

/* ---------- Material: Wellpappe mit Fasern, Riffeln, Schnittkante und Flexodruck ---------- */
const SHADER_KOPF = `
uniform vec3 uFarbe, uKern, uTinte, uDuenn; uniform float uDicke, uOhneY;
uniform sampler2D uD1, uD2; uniform vec3 uD1n, uD1u, uD1v, uD2n, uD2u, uD2v; uniform vec2 uD1s, uD2s; uniform float uD1a, uD2a;
varying vec3 vLp; varying vec3 vLn;
float kh(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float kn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(kh(i),kh(i+vec2(1.,0.)),f.x), mix(kh(i+vec2(0.,1.)),kh(i+1.),f.x), f.y); }
vec2 druck(sampler2D t, vec3 n, vec3 u, vec3 v, vec2 s, float an){
  if(an<.5 || dot(vLn,n)<.9) return vec2(0.);
  vec2 uv=vec2(dot(vLp,u)/s.x+.5, dot(vLp,v)/s.y+.5);
  if(uv.x<0.||uv.x>1.||uv.y<0.||uv.y>1.) return vec2(0.);
  return texture2D(t,uv).rg; }
`;
const SHADER_FARBE = `
vec3 ln=normalize(vLn); vec3 an=abs(ln);
vec2 q=(an.y>an.x&&an.y>an.z ? vLp.xz : (an.x>an.z ? vLp.zy : vLp.xy))*1000.;   // Millimeter auf der Fläche
float wolke=kn(q*.018)*.6+kn(q*.06+7.)*.4;
float faser=kn(vec2(q.x*1.1,q.y*.07))*.6+kn(vec2(q.x*.05,q.y*1.3)+3.)*.4;
float korn=kh(floor(q*4.));
vec3 pappe=uFarbe*(.95+.05*wolke+.035*(faser-.5)+.02*(korn-.5));
pappe*=1.+.022*sin(q.x*6.2832/4.4);                                               // Welle zeichnet sich durch die Deckbahn ab
float kante=1.-abs(dot(ln,uDuenn));
if(uDicke>0. && kante>.55 && (uOhneY<.5 || an.y<.5)){
  float t=dot(vLp,uDuenn)/uDicke+.5;
  float s=dot(vLp,normalize(cross(uDuenn,ln)))*1000.;
  float welle=.5+.3*sin(s*6.2832/3.4);
  float bahn=max(smoothstep(.2,.14,t),smoothstep(.8,.86,t));
  float steg=smoothstep(.12,.04,abs(t-welle));
  pappe=mix(mix(uKern*vec3(.30,.27,.24), uKern, steg), pappe, bahn);
}
vec2 d1=druck(uD1,uD1n,uD1u,uD1v,uD1s,uD1a), d2=druck(uD2,uD2n,uD2u,uD2v,uD2s,uD2a);
float tinte=max(d1.r,d2.r)*(.84+.16*faser)*(.94+.06*korn);                     // Farbe zieht ungleich in die Fasern
pappe=mix(pappe, uTinte*(.85+.3*wolke), clamp(tinte,0.,1.));
float loch=max(d1.g,d2.g);
pappe=mix(pappe, vec3(.018,.014,.01), loch);
diffuseColor.rgb*=pappe;
`;

let leer;
function pappe({ duenn = new Vector3(0, 1, 0), dicke = T, ohneY = 0, d1, d2 } = {}) {
  const m = new MeshStandardMaterial({ color: 0xffffff, roughness: 0.86, metalness: 0 });
  const slot = (d) => d ? [d.tex, d.n, d.u, d.v, d.s, 1] : [leer, new Vector3(0, 1, 0), new Vector3(1, 0, 0), new Vector3(0, 0, 1), { x: 1, y: 1 }, 0];
  const [t1, n1, u1, v1, s1, a1] = slot(d1), [t2, n2, u2, v2, s2, a2] = slot(d2);
  const uni = {
    uFarbe: { value: WEISS }, uKern: { value: KERN }, uTinte: { value: TINTE }, uDuenn: { value: duenn }, uDicke: { value: dicke }, uOhneY: { value: ohneY },
    uD1: { value: t1 }, uD1n: { value: n1 }, uD1u: { value: u1 }, uD1v: { value: v1 }, uD1s: { value: [s1.x, s1.y] }, uD1a: { value: a1 },
    uD2: { value: t2 }, uD2n: { value: n2 }, uD2u: { value: u2 }, uD2v: { value: v2 }, uD2s: { value: [s2.x, s2.y] }, uD2a: { value: a2 },
  };
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, uni);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vLp; varying vec3 vLn;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvLp=position; vLn=normal;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + SHADER_KOPF)
      .replace('#include <map_fragment>', SHADER_FARBE)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = roughness - .12*clamp(tinte,0.,1.) + .06*(faser-.5);');
  };
  m.customProgramCacheKey = () => 'pappe2';
  return m;
}

/* ---------- Teile ---------- */
function teil(geo, mat, x, y, z) {
  const m = new Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; return m;
}
// Seitenlasche des Deckels: Trapez, an der Oberkante gefalzt
function lasche(lang, hoch) {
  const s = new Shape(); const e = hoch * 0.9;
  s.moveTo(-lang / 2, 0); s.lineTo(lang / 2, 0); s.lineTo(lang / 2 - e, -hoch); s.lineTo(-lang / 2 + e, -hoch); s.closePath();
  const g = new ExtrudeGeometry(s, { depth: T, bevelEnabled: true, bevelThickness: 0.0004, bevelSize: 0.0005, bevelSegments: 1, curveSegments: 1 });
  g.translate(0, 0, -T / 2); g.rotateY(Math.PI / 2);   // Dicke liegt jetzt auf x
  return g;
}
// Fettpapier: leicht verknittert, Ecken stehen etwas an den Wänden hoch
function papierGeo(gr) {
  const g = new PlaneGeometry(gr, gr, 44, 44); g.rotateX(-Math.PI / 2);
  const p = g.attributes.position; const h = gr / 2;
  const rausch = (x, z) => Math.sin(x * 61 + z * 23) * 0.5 + Math.sin(x * 23 - z * 71 + 1.3) * 0.35 + Math.sin(x * 140 + z * 97) * 0.15;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i);
    const rand = Math.max(Math.abs(x), Math.abs(z)) / h, ecke = (Math.abs(x) / h) * (Math.abs(z) / h);
    p.setY(i, 0.0011 * rausch(x, z) * (0.4 + rand) + 0.0016 + Math.pow(klemme((rand - 0.86) / 0.14), 2) * 0.009 + Math.pow(ecke, 6) * 0.012);
  }
  g.computeVertexNormals(); return g;
}

/* ---------- Dampf: wenige weiche Schwaden, steigen nur bei offenem Deckel ---------- */
function dampf(anzahl) {
  const g = new BufferGeometry(); const sa = new Float32Array(anzahl * 4);
  for (let i = 0; i < anzahl; i++) sa.set([(Math.random() - 0.5) * 0.24, (Math.random() - 0.5) * 0.22, Math.random(), 0.6 + Math.random() * 0.8], i * 4);
  g.setAttribute('position', new BufferAttribute(new Float32Array(anzahl * 3), 3));
  g.setAttribute('aSaat', new BufferAttribute(sa, 4));
  const m = new ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: { uZeit: { value: 0 }, uStaerke: { value: 0 }, uPx: { value: 600 } },
    vertexShader: `attribute vec4 aSaat; uniform float uZeit, uPx; varying float vA; varying vec2 vS;
      void main(){ float l=fract(aSaat.z+uZeit*.09*aSaat.w);
        vec3 p=vec3(aSaat.x+sin(uZeit*.6+aSaat.z*9.)*.012*l, .012+l*.17, aSaat.y+cos(uZeit*.5+aSaat.z*7.)*.01*l);
        vec4 mv=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*mv;
        gl_PointSize=(.05+l*.12)*uPx/-mv.z; vA=sin(3.1416*l)*(1.-l*.4); vS=aSaat.zw; }`,
    fragmentShader: `uniform float uStaerke; varying float vA; varying vec2 vS;
      void main(){ vec2 c=gl_PointCoord-.5; float r=length(c);
        float w=smoothstep(.5,.0,r)*(.75+.25*sin(c.x*9.+vS.x*20.)*sin(c.y*7.+vS.y*11.));
        gl_FragColor=vec4(vec3(1.,.985,.96), w*vA*uStaerke*.16); }`,
  });
  const pt = new Points(g, m); pt.frustumCulled = false; return pt;
}

export async function buehne(leinwand, { ruhig = false, handy = false } = {}) {
  const r = new WebGLRenderer({ canvas: leinwand, antialias: true, alpha: true, powerPreference: 'high-performance' });
  r.setClearColor(0x000000, 0);
  r.toneMapping = NeutralToneMapping; r.toneMappingExposure = 1.0; r.outputColorSpace = SRGBColorSpace;
  r.shadowMap.enabled = true; r.shadowMap.type = PCFShadowMap;
  const aniso = Math.min(8, r.capabilities.getMaxAnisotropy());
  leer = new DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); leer.needsUpdate = true;

  const szene = new Scene();
  const pm = new PMREMGenerator(r); szene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; pm.dispose();
  szene.environmentIntensity = 0.62;

  const kamera = new PerspectiveCamera(24, 1, 0.02, 10);
  const licht = new DirectionalLight('#fff1df', 2.5);
  licht.position.set(-0.42, 0.95, 0.5); licht.castShadow = true;
  Object.assign(licht.shadow.camera, { left: -0.38, right: 0.38, top: 0.38, bottom: -0.38, near: 0.3, far: 2.2 });
  licht.shadow.mapSize.set(handy ? 1024 : 2048, handy ? 1024 : 2048);
  licht.shadow.radius = handy ? 5 : 7; licht.shadow.bias = -0.0003; licht.shadow.normalBias = 0.0015;
  szene.add(licht, licht.target);
  const gegen = new DirectionalLight('#e8eefc', 0.45); gegen.position.set(0.6, 0.4, -0.7); szene.add(gegen);

  const boden = new Mesh(new PlaneGeometry(4, 4), new ShadowMaterial({ color: '#3a2a1c', opacity: 0.3 }));
  boden.rotation.x = -Math.PI / 2; boden.receiveShadow = true; szene.add(boden);

  /* Druckbilder */
  const fein = handy ? 0.5 : 1;
  const [tDeckel, tInnen, tPapier, tSchatten, ...tWand] = await Promise.all([
    druckDeckel(2048 * fein), druckDeckelInnen(1024 * fein), fettpapier(1024 * fein), kontaktSchatten(),
    druckWand(0, fein), druckWand(1, fein), druckWand(2, fein), druckWand(3, fein),
  ]);
  for (const t of [tDeckel, tInnen, tPapier, ...tWand]) t.anisotropy = aniso;
  tPapier.colorSpace = SRGBColorSpace;

  /* Karton */
  const teller = new Group(); szene.add(teller);
  const schatten = new Mesh(new PlaneGeometry(W * 1.5, D * 1.5), new MeshBasicMaterial({ map: tSchatten, transparent: true, depthWrite: false, color: '#2a1d12', opacity: 0.55 }));
  schatten.rotation.x = -Math.PI / 2; schatten.position.y = 0.0004; teller.add(schatten);

  const quer = new Vector3(1, 0, 0), tief = new Vector3(0, 0, 1), hoch = new Vector3(0, 1, 0);
  const minus = (v) => v.clone().negate();
  const seg = handy ? 2 : 3;
  // Boden
  teller.add(teil(new RoundedBoxGeometry(W - 0.002, T, D - 0.002, 2, T * 0.3), pappe(), 0, T / 2, 0));
  // Vorderwand, doppelt gerollt (Einstecklasche des Deckels sitzt darin)
  const wv = { tex: tWand[0], n: tief, u: quer, v: hoch, s: { x: W, y: H } };
  teller.add(teil(new RoundedBoxGeometry(W, H, 2 * T, seg, T * 0.96), pappe({ duenn: tief, dicke: 2 * T, ohneY: 1, d1: wv }), 0, H / 2, D / 2 - T));
  // Rückwand, einfach, geht oben in den Deckel über
  const wh = { tex: tWand[2], n: minus(tief), u: minus(quer), v: hoch, s: { x: W, y: H } };
  teller.add(teil(new RoundedBoxGeometry(W, H, T, 2, T * 0.42), pappe({ duenn: tief, d1: wh }), 0, H / 2, -D / 2 + T / 2));
  // Seitenwände, doppelt gerollt, zwischen Vorder- und Rückwand
  const lang = D - 3 * T - 0.0012, zs = -T / 2;
  const wr = { tex: tWand[1], n: quer, u: minus(tief), v: hoch, s: { x: lang, y: H } };
  const wl = { tex: tWand[3], n: minus(quer), u: tief, v: hoch, s: { x: lang, y: H } };
  const seiteGeo = new RoundedBoxGeometry(2 * T, H - 0.0006, lang, seg, T * 0.96);
  teller.add(teil(seiteGeo, pappe({ duenn: quer, dicke: 2 * T, ohneY: 1, d1: wr }), W / 2 - T, (H - 0.0006) / 2, zs));
  teller.add(teil(seiteGeo, pappe({ duenn: quer, dicke: 2 * T, ohneY: 1, d1: wl }), -W / 2 + T, (H - 0.0006) / 2, zs));

  // Fettpapier
  const papier = new Mesh(papierGeo(0.292), new MeshStandardMaterial({ map: tPapier, roughness: 0.62, metalness: 0, side: DoubleSide }));
  papier.position.set(0, T, -T / 2); papier.rotation.y = 2.2 * grad; papier.receiveShadow = true; papier.castShadow = !handy;
  teller.add(papier);

  // Deckel mit Scharnier hinten oben
  const deckel = new Group(); deckel.position.set(0, H, -D / 2 + T / 2); teller.add(deckel);
  const oben = { tex: tDeckel, n: hoch, u: quer, v: minus(tief), s: { x: W, y: D } };
  const innen = { tex: tInnen, n: minus(hoch), u: quer, v: tief, s: { x: W * 0.62, y: D * 0.31 } };
  const platte = teil(new RoundedBoxGeometry(W, T, D, 2, T * 0.34), pappe({ duenn: hoch, d1: oben, d2: innen }), 0, T / 2, D / 2 - T / 2);
  deckel.add(platte);
  // Einstecklasche vorne (verschwindet geschlossen in der doppelten Vorderwand)
  deckel.add(teil(new RoundedBoxGeometry(W - 4 * T - 0.006, 0.03, T * 0.92, 2, T * 0.3), pappe({ duenn: tief }), 0, -0.015 + T * 0.2, D - 1.5 * T));
  // Seitenlaschen, klappen geschlossen nach innen an die Seitenwände
  const lg = lasche(D * 0.66, 0.026);
  for (const sx of [-1, 1]) deckel.add(teil(lg, pappe({ duenn: quer }), sx * (W / 2 - 2 * T - T / 2 - 0.0009), 0, D * 0.5));

  const schwaden = dampf(handy ? 18 : 30); schwaden.position.set(0, T, -T / 2); teller.add(schwaden);

  /* Bildausschnitt: Karton neben (Quer) bzw. über (Hoch) dem Text */
  let breit = 1, hochPx = 1, mitte = [0.5, 0.5], radiusPx = 200;
  function groesse() {
    breit = leinwand.clientWidth || 1; hochPx = leinwand.clientHeight || 1;
    r.setPixelRatio(Math.min(handy ? 1.75 : 2, devicePixelRatio || 1));
    r.setSize(breit, hochPx, false);
    const kopf = 76;
    if (breit / hochPx >= 1.05) {               // Laptop und Handy quer: Text links, Karton rechts
      const x0 = breit * (breit < 900 ? 0.47 : 0.42);
      mitte = [(x0 + breit) / 2, kopf + (hochPx - kopf) / 2];
      radiusPx = Math.min(breit - x0, hochPx - kopf) * (breit < 900 ? 0.44 : 0.43);
    } else {                                    // Handy hoch: Karton oben, Text unten
      const y1 = hochPx * 0.53;                 // Text beginnt frühestens hier
      mitte = [breit / 2, kopf + (hochPx * 0.6 - kopf) / 2];
      radiusPx = Math.min(breit, y1 - kopf) * 0.47;
    }
    kamera.aspect = breit / hochPx;
    kamera.setViewOffset(breit, hochPx, -(mitte[0] - breit / 2), -(mitte[1] - hochPx / 2), breit, hochPx);
    kamera.updateProjectionMatrix();
    schwaden.material.uniforms.uPx.value = hochPx * r.getPixelRatio() / (2 * Math.tan(kamera.fov * grad / 2));
  }
  groesse();

  const ziel = new Vector3();
  function zeichne(p, zeit) {
    const [, dreh, hoehe, abstand, auf] = ruhig ? zustand(1) : zustand(p);
    teller.rotation.y = dreh * grad;
    deckel.rotation.x = auf * grad;
    const offen = klemme(-auf / 106);
    // Abstand so, dass der Bezugsradius radiusPx Pixel groß erscheint
    const d = (R * (hochPx / 2)) / (Math.tan(kamera.fov * grad / 2) * radiusPx) * abstand;
    ziel.set(0, H * 0.5 + offen * 0.105, offen * -0.05);
    kamera.position.set(0, ziel.y + Math.sin(hoehe * grad) * d, ziel.z + Math.cos(hoehe * grad) * d);
    kamera.lookAt(ziel);
    schwaden.material.uniforms.uZeit.value = zeit;
    schwaden.material.uniforms.uStaerke.value = weich(klemme((offen - 0.55) / 0.45));
    schwaden.visible = offen > 0.5;
    r.render(szene, kamera);
  }

  return { zeichne, groesse, renderer: r, offenAb: WEG[11][0] };
}

// Das Weltrad: drei Bahnen (Land, See, Luft) auf einer Trommel. Scrollen dreht sie, am Ende rollt sie sich flach aus.
import {
  AmbientLight, BackSide, BufferAttribute, BufferGeometry, Color, CylinderGeometry, DepthTexture, DirectionalLight, DoubleSide, DynamicDrawUsage, Fog, Group, HalfFloatType, InstancedMesh, Matrix4, Mesh, MeshDepthMaterial,
  MeshStandardMaterial, NeutralToneMapping, OrthographicCamera, PCFShadowMap, PerspectiveCamera, PlaneGeometry, PMREMGenerator, RGBADepthPacking, RingGeometry, Scene, ShaderMaterial, ShadowMaterial, Vector2, Vector3, Vector4, WebGLRenderer, WebGLRenderTarget,
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import * as B from './modelle.js';
import { F, Satz, zufall } from './modelle.js';

const PI = Math.PI, R = 30, LAND = [-18, -5], MEER = [-5, 7], LUFT = [7, 18];
const klemme = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), weich = (x) => x * x * (3 - 2 * x), mix = (a, b, t) => a + (b - a) * t;
const stufe = (a, b, x) => weich(klemme((x - a) / (b - a)));

// Orte auf dem Rad (Winkel)
const O = { strasse: 0.62, lager: 1.3, hafen: 3.7, schiff: 4.5, start: 5.12, flug: 5.75, ende: 2 * PI };
const strasseX = (t) => -10.5 + 3 * Math.cos(t - O.lager) + 0.75 * Math.sin(4 * (t - O.lager));

/* Kamera relativ zum obersten Punkt der Trommel: ort, blick, winkel (Brennweite). t = Radstellung,
   vq/vh = Bildversatz quer/hoch [rechts, runter, Abstand], tief = Miniatur-Unschärfe, r = Schattenbereich */
const KAPITEL = [
  { t: -1.32, ort: [46, -20, 108], blick: [0, -30.5, 0], fov: 34, vq: [0.215, 0.05, 1.1], vh: [0, 0.17, 1.8], tief: 0, r: 62, nebel: [240, 420] },
  { t: O.strasse, ort: [-3.4, 3.6, 9.4], blick: [-8.4, 0.3, -0.4], fov: 32, vq: [0.17, 0.31, 1.34], vh: [0, 0.19, 1.45], tief: 0.85, r: 14, nebel: [40, 90] },
  { t: O.lager, ort: [-1.6, 7.6, 15.5], blick: [-12.6, 1.7, 0], fov: 32, vq: [0.18, 0.12, 1.1], vh: [0, 0.16, 1.6], tief: 0.6, r: 17, nebel: [45, 100] },
  { t: O.hafen, ort: [5.4, 6.8, 15.5], blick: [-5.6, 2.3, -0.4], fov: 34, vq: [0.2, 0.17, 1.24], vh: [0, 0.2, 1.62], tief: 0.6, r: 18, nebel: [45, 100] },
  { t: O.schiff, ort: [-7.4, 4.9, 17.2], blick: [1, 0.9, 0.4], fov: 34, vq: [0.13, 0.14, 1.08], vh: [0, 0.17, 1.55], tief: 0.55, r: 17, nebel: [45, 100] },
  { t: O.schiff, ort: [-9.4, 8.2, 14.6], blick: [1, 3.4, 0], fov: 36, vq: [0.15, 0.06, 1.12], vh: [0, 0.13, 1.75], tief: 0.4, r: 18, nebel: [50, 110] },
  { t: O.start, ort: [-3.4, 4.2, 15.6], blick: [7, 4.3, 0], fov: 34, vq: [0.13, 0.1, 1.1], vh: [0.02, 0.16, 1.95], tief: 0.45, r: 19, nebel: [50, 110] },
  { t: O.flug, ort: [23.4, 9.4, 7.6], blick: [12.3, 5.7, 0.6], fov: 34, vq: [0.13, 0.15, 1.08], vh: [0.02, 0.15, 2.1], tief: 0.6, r: 16, nebel: [40, 95] },
  { t: O.ende, ort: [0, 19, 34], blick: [0, 0, -7], fov: 38, vq: [0, 0.29, 1.02], vh: [0, 0.29, 1.75], tief: 0, r: 40, nebel: [50, 88] },
];

const RAUSCHEN = /* glsl */`
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
`;
// Ausrollen: Punkte auf der Trommel (Achse x) werden auf einen größer werdenden Radius gelegt, bis sie flach sind.
const ROLLE = /* glsl */`
uniform float uRoll, uZeit; varying vec3 vRad;
float wrap(float a){ return atan(sin(a), cos(a)); }
vec3 rolle(vec3 p, float am){ if(uRoll<=0.) return p; float a=am+wrap(atan(p.z,p.y)-am), h=length(p.yz)-${R}., k=1.-uRoll, bogen=a*${R}.;
  if(k<.002) return vec3(p.x, ${R}.+h, bogen); float q=${R}./k; float b=bogen/q; return vec3(p.x, ${R}.-q+(q+h)*cos(b), (q+h)*sin(b)); }
vec3 dreh(vec3 n, vec3 p){ if(uRoll<=0.) return n; float a=-atan(p.z,p.y)*uRoll, c=cos(a), s=sin(a); return vec3(n.x, n.y*c-n.z*s, n.y*s+n.z*c); }
`;

export function welt(leinwand, { ruhig = false, ansicht = null } = {}) {
  const klein = Math.min(innerWidth, innerHeight) < 600, hoch = () => leinwand.clientWidth < leinwand.clientHeight;
  const gl = new WebGLRenderer({ canvas: leinwand, antialias: false, powerPreference: 'high-performance' });
  gl.toneMapping = NeutralToneMapping; gl.toneMappingExposure = 0.94; gl.shadowMap.enabled = true; gl.shadowMap.type = PCFShadowMap;
  // Auflösung nach Bildfläche begrenzen, sonst rechnet die Unschärfe auf großen Schirmen zu lange
  const deckel = Math.sqrt((klein ? 0.95e6 : 2.1e6) / (leinwand.clientWidth * leinwand.clientHeight || 1e6)); let dichte = Math.min(devicePixelRatio || 1, klein ? 1.7 : 1.5, Math.max(1, deckel));
  const szene = new Scene(), kamera = new PerspectiveCamera(34, 1, 0.5, 700), grund = new Color('#dfe9ee');
  szene.background = grund; szene.fog = new Fog(grund, 60, 160);
  const pm = new PMREMGenerator(gl); szene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; szene.environmentIntensity = 0.46;
  szene.add(new AmbientLight('#dbe8f2', 0.3));
  const sonne = new DirectionalLight('#fff0d6', 2.9); sonne.castShadow = true; sonne.shadow.mapSize.setScalar(klein ? 1536 : 2048); sonne.shadow.bias = -0.0005; sonne.shadow.normalBias = 0.035; sonne.shadow.radius = 3.5; szene.add(sonne, sonne.target);
  const rad = new Group(); szene.add(rad);
  const U = { uRoll: { value: 0 }, uZeit: { value: 0 }, uSchiffe: { value: [new Vector3(), new Vector3(), new Vector3()] }, uSchnitt: { value: 0 } };

  /* ---------- Material auf der Trommel ---------- */
  function anpassen(mat, { vorne = '', welle = '', farbe = '' } = {}) {
    mat.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, U);
      s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\n${ROLLE}${RAUSCHEN}${vorne}varying vec3 vLok; vec3 radP;`)
        .replace('#include <begin_vertex>', `vLok=position; vec3 transformed=position;
          #ifdef USE_INSTANCING
          transformed=(instanceMatrix*vec4(position,1.)).xyz;
          #endif
          ${welle} radP=transformed; vRad=transformed;
          float mitteW=atan(transformed.z,transformed.y);
          #ifdef USE_INSTANCING
          mitteW=atan(instanceMatrix[3].z,instanceMatrix[3].y);
          #endif
          transformed=rolle(transformed,mitteW);`)
        .replace('#include <project_vertex>', 'vec4 mvPosition=modelViewMatrix*vec4(transformed,1.); gl_Position=projectionMatrix*mvPosition;')
        .replace('#include <worldpos_vertex>', 'vec4 worldPosition=modelMatrix*vec4(transformed,1.);')
        .replace('#include <defaultnormal_vertex>', `vec3 nR=objectNormal; vec3 pR=position;
          #ifdef USE_INSTANCING
          mat3 im=mat3(instanceMatrix); nR/=vec3(dot(im[0],im[0]),dot(im[1],im[1]),dot(im[2],im[2])); nR=im*nR; pR=(instanceMatrix*vec4(position,1.)).xyz;
          #endif
          vec3 transformedNormal=normalMatrix*dreh(nR,pR);`);
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vLok, vRad; uniform float uZeit, uSchnitt; uniform vec3 uSchiffe[3];${RAUSCHEN}`).replace('#include <color_fragment>', `#include <color_fragment>\n${farbe}`);
    };
    mat.customProgramCacheKey = () => vorne + welle + farbe; return mat;
  }
  const tiefe = anpassen(new MeshDepthMaterial({ depthPacking: RGBADepthPacking }));
  const lack = anpassen(new MeshStandardMaterial({ vertexColors: true, roughness: 0.5 }));
  const matt = anpassen(new MeshStandardMaterial({ vertexColors: true, roughness: 0.95 }), { farbe: 'diffuseColor.rgb*=.8+.4*vn(vRad*9.);' });

  const w0 = (a) => Math.atan2(Math.sin(a), Math.cos(a));
  const I = new Matrix4(), J = new Matrix4(), K = new Matrix4();
  // Lage auf dem Rad: Winkel, seitlich, Höhe, Gieren, Nicken, Rollen, Größe
  const lage = (t, x, h, gier = 0, nick = 0, roll = 0, g = 1, gy = g) => { I.makeRotationX(t); J.makeTranslation(x, R + h, 0); I.multiply(J); if (gier) I.multiply(K.makeRotationY(gier)); if (nick) I.multiply(K.makeRotationX(nick)); if (roll) I.multiply(K.makeRotationZ(roll)); if (g !== 1 || gy !== 1) I.multiply(K.makeScale(g, gy, g)); return I; };
  function schar(geo, lagen, mat = lack, wirft = true) {
    const n = typeof lagen === 'number' ? lagen : lagen.length, o = new InstancedMesh(geo, mat, n);
    if (Array.isArray(lagen)) lagen.forEach((l, i) => o.setMatrixAt(i, lage(...l))); else o.instanceMatrix.setUsage(DynamicDrawUsage);
    o.castShadow = wirft; o.receiveShadow = true; o.frustumCulled = false; o.customDepthMaterial = tiefe; rad.add(o); return o;
  }

  const TEILE = 18, abschnitte = [];
  function bestand(nah, fern, lagen, mat, wirft = true) {
    const topf = Array.from({ length: TEILE }, () => []); for (const l of lagen) topf[Math.floor((((w0(l[0]) + PI) / (2 * PI)) % 1) * TEILE)].push(l);
    topf.forEach((l, i) => { if (!l.length) return; abschnitte.push({ mitte: -PI + (i + 0.5) / TEILE * 2 * PI, nah: schar(nah, l, mat, wirft), fern: schar(fern, l, mat, wirft) }); });
  }
  // Nur zeichnen, was die Kamera sehen kann: nah fein, weiter weg grob, Rückseite gar nicht
  function sichten(T, flach) {
    const weit = T < 0.75 || flach;
    for (const a of abschnitte) { const d = flach ? a.mitte : w0(a.mitte + rad.rotation.x), b = Math.abs(d); let n = 0, f = 0; if (flach) { n = d > -0.1 && d < 0.75; f = !n && d > -2.2 && d < 1.3; } else if (weit) f = d > -0.7 && d < 2.8; else { n = b < 0.5; f = !n && b < 1.15; } a.nah.visible = !!n; a.fern.visible = !!f; }
  }

  /* ---------- Gelände ---------- */
  const rng = zufall(3);
  const nn = (x, y) => { const h = (i, j) => { const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5; return s - Math.floor(s); }, i = Math.floor(x), j = Math.floor(y), f = weich(x - i), g = weich(y - j); return mix(mix(h(i, j), h(i + 1, j), f), mix(h(i, j + 1), h(i + 1, j + 1), f), g); };
  const platz = (t, x) => Math.max(1 - stufe(5.4, 7.2, Math.abs(w0(t - O.lager)) * R) * 1, 0) * (1 - stufe(-8.9, -8.2, x)); // Lagerfläche
  const kai = (t, x) => (1 - stufe(8.6, 9.6, Math.abs(w0(t - O.hafen)) * R)) * stufe(-10.6, -10, x);
  function hoehe(t, x) {
    const cx = Math.cos(t) * 9, sx = Math.sin(t) * 9, n = nn(cx + x * 0.45 + 40, sx + x * 0.3 + 40), fein = nn(cx * 3 + x + 80, sx * 3 + x * 1.3 + 80);
    const frei = stufe(1.7, 3.6, Math.abs(x - strasseX(t))), rand = stufe(-5, -6.6, x);
    let h = 0.1 + frei * (n * n * 2.7 + fein * 0.45) * (0.5 + 0.5 * stufe(-6, -12, x)); h = mix(-0.55, h, rand);
    return mix(mix(h, 0.08, platz(t, x)), 0.05, kai(t, x));
  }
  function bahn(von, bis, nt, nx, f, faerbe) {
    const p = new Float32Array((nt + 1) * (nx + 1) * 3), farb = new Float32Array(p.length), idx = [], col = new Color();
    for (let i = 0; i <= nt; i++) for (let j = 0; j <= nx; j++) { const t = -PI + i / nt * 2 * PI, x = mix(von, bis, j / nx), h = f(t, x), k = (i * (nx + 1) + j) * 3, tt = i === nt ? PI - 1e-5 : i === 0 ? -PI + 1e-5 : t; p.set([x, (R + h) * Math.cos(tt), (R + h) * Math.sin(tt)], k); faerbe(col, t, x, h); farb.set([col.r, col.g, col.b], k); if (i < nt && j < nx) { const a = i * (nx + 1) + j, b = a + nx + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); } }
    const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(p, 3)); g.setAttribute('color', new BufferAttribute(farb, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
  }
  const auf = (geo, mat, wirft = false) => { const o = new Mesh(geo, mat); o.receiveShadow = true; o.castShadow = wirft; o.customDepthMaterial = tiefe; o.frustumCulled = false; rad.add(o); return o; };
  const gras = new Color('#6d7040'), gras2 = new Color('#858253'), fels = new Color('#8f877a'), sand = new Color('#b8a987'), betonF = new Color('#a9acaa');
  auf(bahn(...LAND, klein ? 420 : 760, klein ? 18 : 28, hoehe, (c, t, x, h) => { c.lerpColors(gras, gras2, nn(t * 40, x)); c.lerp(fels, stufe(1.5, 2.3, h) * 0.8); c.lerp(sand, 1 - stufe(-0.25, 0.12, h)); c.lerp(betonF, Math.max(platz(t, x), kai(t, x)) * 0.9); }), matt, true);

  // Straße mit Markierung und Leitplanken
  const breite = 1.35, teer = new Color(F.asphalt);
  { const g = bahn(-1, 1, 900, 1, () => 0, (c) => c.copy(teer)), p = g.attributes.position; for (let i = 0; i <= 900; i++) for (let j = 0; j < 2; j++) { const t = -PI + i / 900 * 2 * PI, k = i * 2 + j, h = 0.21; p.setXYZ(k, strasseX(t) + (j ? 1 : -1) * breite, (R + h) * Math.cos(t), (R + h) * Math.sin(t)); } g.computeVertexNormals(); auf(g, matt); }
  const richtung = (t, s = 1) => Math.atan((strasseX(t + 0.01) - strasseX(t - 0.01)) / (0.02 * R)) + (s < 0 ? PI : 0);
  const strich = [], planke = [], pfosten = [];
  for (let i = 0; i < 300; i++) { const t = -PI + i / 300 * 2 * PI, x = strasseX(t), g = richtung(t); if (i % 2) for (const k of [-0.66, 0.66]) strich.push([t, x + k, 0.215, g]); for (const k of [-breite - 0.12, breite + 0.12]) { planke.push([t, x + k, 0.42, g]); pfosten.push([t, x + k, 0.2, g]); } }
  schar(new Satz().box(F.weiss, 0, 0, 0, 0.05, 0.012, 0.34).fertig(), strich, lack, false);
  schar(new Satz().box(F.hell, 0, 0, 0, 0.03, 0.09, 0.66).fertig(), planke); schar(new Satz().box(F.grau, 0, 0.1, 0, 0.035, 0.3, 0.035).fertig(), pfosten);
  { const l = [], g = 2 * PI / 300; for (let i = 0; i < 300; i++) { const t = -PI + (i + 0.5) * g; for (const k of [-1.27, 1.27, -0.02, 0.02]) l.push([t, strasseX(t) + k, 0.213, richtung(t)]); } schar(new Satz().box(F.gelb, 0, 0, 0, 0.022, 0.01, 0.64).fertig(), l, lack, false); }

  // Bäume und Felsen
  const baeume = [[], [], []], steine = [];
  for (let i = 0; i < (klein ? 2400 : 4200); i++) {
    const t = -PI + rng() * 2 * PI, x = mix(-17.8, -5.9, rng()); if (Math.abs(x - strasseX(t)) < 2 || platz(t, x) > 0.02 || kai(t, x) > 0.02 || nn(t * 17 + 60, x * 0.5) < 0.38) continue;
    const h = hoehe(t, x); if (rng() < 0.07) steine.push([t, x, h, rng() * 6, 0, 0, 0.12 + rng() * 0.3]); else baeume[i % 3].push([t, x, h - 0.04, rng() * 6, 0, 0, 0.62 + rng() * 0.7]);
  }
  baeume.forEach((l, i) => bestand(B.baum(i * 7 + 2, 2), B.baum(i * 7 + 2, 1), l, matt)); { const s = new Satz(); s.rein(B.wolke(4, 2), null); const a = s.t[0].attributes.color; for (let i = 0; i < a.count; i++) a.setXYZ(i, 0.42, 0.39, 0.34); schar(s.fertig(), steine, matt); }

  // Verkehr
  const verkehr = [[B.lkw(), klein ? 12 : 16, 0.034, 0.34], [B.lkw('kuehl'), 5, 0.034, 0.34], [B.lkw('tank'), 4, 0.034, 0.34], [B.auto('#e9e9e4'), 9, 0.05, 1.0], [B.auto(F.gelb), 6, 0.05, 1.0], [B.auto('#39424a'), 7, 0.05, 1.0]]
    .map(([geo, n, tempo, spur], a) => ({ o: schar(geo, n), n, tempo, spur, p: Array.from({ length: n }, (_, i) => ({ t: (i + a * 0.17) / n * 2 * PI + a * 0.4, s: i % 2 ? 1 : -1 })) }));

  // Lager
  schar(B.lagerhaus(), [[O.lager, -12.9, 0.02]]); const dach = schar(B.dach(), 1);
  schar(B.lkw('kuehl'), [[O.lager + 0.045, -9.5, 0.2, PI / 2]]); schar(B.lkw('tank'), [[O.lager + 0.125, -9.9, 0.2, 0.25]]); schar(B.lkw(), [[O.lager - 0.045, -9.5, 0.2, PI / 2]]);
  schar(B.stapler(), [[O.lager + 0.09, -11.6, 0.2, 1.9], [O.lager + 0.15, -12.3, 0.2, 2.8], [O.lager - 0.1, -10.2, 0.2, 4], [O.hafen + 0.1, -9.2, 0.2, 1]]);

  // Hafen
  schar(new Satz().box(F.beton, 0, -0.35, 0, 4.9, 1.1, 18, 0.04).box(F.gelb, 2.4, 0.21, 0, 0.1, 0.02, 18).fertig(), [[O.hafen, -7.45, 0]]);
  const krane = [-0.17, 0, 0.17]; schar(B.kran(), krane.map((d) => [O.hafen + d, -6.7, 0.18])); const katzen = schar(B.katze(), 3), seile = schar(new Satz().box(F.dunkel, -0.18, -0.5, -0.4, 0.02, 1, 0.02).box(F.dunkel, 0.18, -0.5, -0.4, 0.02, 1, 0.02).box(F.dunkel, -0.18, -0.5, 0.4, 0.02, 1, 0.02).box(F.dunkel, 0.18, -0.5, 0.4, 0.02, 1, 0.02).fertig(), 3), last = schar(new Satz().rein(B.kiste(F.gelb), null).box(F.dunkel, 0, 0.46, 0, 0.4, 0.05, 1.1).fertig(), 3);
  const kf = [F.weiss, F.gelb, F.hell, F.blau], stapel = kf.map(() => []);
  for (let i = 0; i < 9; i++) for (let j = 0; j < 3; j++) { const n = 1 + Math.floor(rng() * 3.4); for (let h = 0; h < n; h++) stapel[Math.floor(rng() ** 1.4 * 4)].push([O.hafen - 0.24 + i * 0.043 + (i > 4 ? 0.02 : 0), -9.7 + j * 0.5, 0.2 + h * 0.43]); }
  stapel.forEach((l, i) => l.length && schar(B.kiste(kf[i]), l));

  /* ---------- Meer ---------- */
  const meer = anpassen(new MeshStandardMaterial({ color: '#ffffff', roughness: 0.16, metalness: 0 }), {
    vorne: `varying float vHoch; float wog(float a,float x){ float s=a*${R}.; float b=smoothstep(4.6,7.,x);
      return .12*sin(s*.9+x*.7+uZeit*1.1)+.08*sin(s*1.7-x*1.3+uZeit*1.5)+.17*(vn(vec3(s*.9,x*.9,uZeit*.45))-.5)+.1*(vn(vec3(s*2.4,x*2.4,uZeit*.7))-.5)+b*b*(1.15+.95*sin(s*.5+uZeit*.45)+.5*vn(vec3(s*.8,x,uZeit*.3))); }`,
    welle: 'float aW=atan(transformed.z,transformed.y), hW=wog(aW,transformed.x); vHoch=hW; transformed.yz*=(float(30.)+hW)/length(transformed.yz);',
    farbe: `float aF=atan(vRad.z,vRad.y), sF=aF*30.; float schaum=0.;
      for(int i=0;i<3;i++){ float ds=atan(sin(aF-uSchiffe[i].x),cos(aF-uSchiffe[i].x))*30.*uSchiffe[i].z, dx=abs(vRad.x-uSchiffe[i].y); float vorn=6.9-ds;
        float bug=exp(-pow((dx-.25-vorn*.16)*2.2,2.))*smoothstep(0.,.6,vorn)*exp(-max(vorn,0.)*.13); float heck=exp(-dx*dx*.5)*smoothstep(5.8,7.6,-ds)*exp(-max(-ds-6.,0.)*.09); float rumpf=exp(-pow((dx-1.45)*2.6,2.))*step(abs(ds),6.4)*.8; schaum+=bug*1.3+heck*1.1+rumpf; }
      float nz=vn(vec3(sF*3.2,vRad.x*3.2,uZeit*.5))*.6+vn(vec3(sF*8.,vRad.x*8.,uZeit*.8))*.4; float hF=length(vRad.yz)-30.;
      schaum=smoothstep(.42,.75,schaum*.75+nz*.5)+smoothstep(.2,.42,hF)*smoothstep(.45,.75,nz)*.8+smoothstep(6.,6.9,vRad.x)*smoothstep(.3,.6,nz)+smoothstep(-4.6,-5.,vRad.x)*.7*nz;
      vec3 wa=mix(vec3(.022,.085,.17),vec3(.05,.22,.32),smoothstep(-.2,.3,hF)+nz*.15); wa=mix(wa,vec3(.16,.46,.46),smoothstep(.5,1.7,hF)); diffuseColor.rgb=mix(wa,vec3(.93,.96,.97),clamp(schaum,0.,1.));`,
  });
  { const g = bahn(...MEER, klein ? 560 : 900, klein ? 34 : 52, () => 0, (c) => c.set('#fff')); g.deleteAttribute('color'); const o = auf(g, meer); // Normalen aus Bildschirm-Ableitung: scharf wie Gießharz
    const alt = meer.onBeforeCompile; meer.onBeforeCompile = (s) => { alt(s); s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nvec3 nF=normalize(cross(dFdx(vViewPosition),dFdy(vViewPosition))); normal=normalize(mix(normal,nF*sign(dot(nF,normal)),.86)); normal=normalize(normal+.07*(vec3(vn(vRad*6.+uZeit*.5),vn(vRad*6.+7.),vn(vRad*6.+13.))-.5));'); }; o.renderOrder = 1; }

  /* ---------- Schiffe: 0 Hauptschiff, 1 im Hafen, 2 Vorderseite ---------- */
  const SCHIFFE = [[O.schiff, 1, 1], [O.hafen + 0.02, -2.9, 1], [0.24, 1.2, -1]]; SCHIFFE.forEach((s, i) => U.uSchiffe.value[i].set(s[0], s[1], i === 1 ? 0 : s[2]));
  U.uSchiffe.value[1].y = 99; // am Kai kein Kielwasser
  const ruempfe = schar(B.schiffsrumpf(), 3), ladung = kf.map(() => []), offen = [];
  SCHIFFE.forEach((_, s) => { for (let b = 0; b < 8; b++) for (let l = 0; l < 4; l++) for (let x = -2; x <= 2; x++) { if (Math.abs(x) === 2 && b > 6) continue; if (s !== 0 && l > 1 + (b * 7 + x + s) % 3) continue; if (s === 0 && l === 2 && b === 5 && x === -2) { offen.push({ s, b, l, x }); continue; } ladung[Math.floor(rng() ** 1.5 * 4)].push({ s, b, l, x }); } });
  const kisten = ladung.map((l, i) => ({ o: schar(B.kiste(kf[i]), l.length), l })); const auflage = { o: schar(B.kiste(F.blau, true), 1), l: offen };

  /* ---------- Luft ---------- */
  const watte = anpassen(new MeshStandardMaterial({ color: '#e9edf0', roughness: 1, emissive: '#cfdde8', emissiveIntensity: 0.16 }), { farbe: 'diffuseColor.rgb*=.93+.12*vn(vRad*7.);' });
  const FLUG = [[O.flug, 12.4, 5.3, 0, 0, 0], [O.start, 8.2, 5.6, 0.95, -0.34, -0.12], [0.05, 12.6, 4.4, PI, 0, 0], [2.4, 13, 4.2, 0, 0, 0]];
  const wolken = [[], [], []];
  for (let i = 0; i < (klein ? 1250 : 1500); i++) { const t = -PI + rng() * 2 * PI, x = mix(7.2, 17.9, rng()), g = 0.55 + rng() ** 2 * 1.35; const tal = nn(Math.cos(t) * 7 + x * 0.35 + 20, Math.sin(t) * 7 + 20); wolken[i % 3].push([t, Math.min(17.9 - g * 0.5, x), 0.1 + tal * 1.7 + rng() * 0.5, rng() * 6, 0, 0, g, g * 0.78]); }
  for (let i = 0; i < 170; i++) { const t = O.start - 0.36 + rng() * 0.62, k = rng(); wolken[i % 3].push([t, 5.7 + k * 3.4, 0.6 + k * 1.5 + rng() * 0.7, rng() * 6, 0, 0, 0.35 + rng() * 0.6]); } // Welle wird Wolke
  wolken.forEach((l, i) => bestand(B.wolke(i * 3 + 1, klein ? 5 : 6), B.wolke(i * 3 + 1, 3), l, watte, !klein)); auf(bahn(6.6, 18, 240, 4, () => 0.15, (c) => c.set('#ffffff')), watte);
  const schale = anpassen(new MeshStandardMaterial({ vertexColors: true, roughness: 0.38, side: DoubleSide }), { farbe: 'if(uSchnitt>0. && abs(atan(vRad.z,vRad.y)-(' + (O.flug - 2 * PI).toFixed(4) + '))<.3){ vec2 q=abs(vec2(vLok.z-.1,vLok.y-.1))-vec2(3.55*uSchnitt,.3); float d=length(max(q,0.))+min(max(q.x,q.y),0.)-.14; if(vLok.x>0. && d<0.) discard; if(vLok.x>0. && d<.035) diffuseColor.rgb=vec3(.25,.28,.3); } if(!gl_FrontFacing) diffuseColor.rgb*=.62;' });
  const flieger = [schar(B.flugzeugRumpf(), 4, schale), schar(B.flugzeugTeile(), 4), schar(B.flugzeugLadung(), 1)];

  /* ---------- Trommel, Ständer, Studioboden ---------- */
  const blech = new MeshStandardMaterial({ vertexColors: true, roughness: 0.5, metalness: 0.15 }), geruest = new Group(); szene.add(geruest);
  { const s = new Satz(); for (const k of [-1, 1]) { const x = k * 18.05; s.rein(new RingGeometry(3, R + 0.1, 96, 1).toNonIndexed(), '#dfe3e4', x, 0, 0, 0, k * PI / 2); s.rolle(F.hell, x, 0, 0, 3.4, 0.9, 'x', 40).rolle(F.grau, x + k * 0.5, 0, 0, 1.5, 1.4, 'x', 32); s.rein(new CylinderGeometry(R + 0.25, R + 0.25, 0.7, 160, 1, true), '#e9eced', x, 0, 0, 0, 0, PI / 2); for (let i = 0; i < 16; i++) { const a = i / 16 * 2 * PI; s.strebe('#c9cfd1', [x + k * 0.1, Math.cos(a) * 4, Math.sin(a) * 4], [x + k * 0.1, Math.cos(a) * 29, Math.sin(a) * 29], 0.35); } }
    const o = new Mesh(s.fertig(), blech); o.castShadow = o.receiveShadow = true; rad.add(o); rad.userData.scheiben = o; }
  { const s = new Satz(); for (const k of [-1, 1]) { const x = k * 21; for (const z of [-15, 15]) { s.strebe(F.grau, [x, 0, 0], [x + k * 2, -34, z], 1.1); s.strebe(F.grau, [x, 0, 0], [x + k * 2, -34, z * 0.45], 0.7); s.box(F.beton, x + k * 2, -34, z, 5, 1.6, 6, 0.2); } for (let i = 1; i < 5; i++) s.box(F.grau, x + k * 2 * i / 5, -34 * i / 5, 0, 0.5, 0.5, 30 * i / 5); s.rolle(F.dunkel, x, 0, 0, 2.2, 1.6, 'x', 32); } const o = new Mesh(s.fertig(), blech); o.castShadow = o.receiveShadow = true; geruest.add(o);
    const b = new Mesh(new PlaneGeometry(500, 500), new ShadowMaterial({ opacity: 0.2, color: '#1c3444' })); b.rotation.x = -PI / 2; b.position.y = -34.8; b.receiveShadow = true; geruest.add(b); }

  /* ---------- Bewegung ---------- */
  const setz = (o, i, ...a) => o.setMatrixAt(i, lage(...a));
  function bewege(T, z) {
    for (const v of verkehr) { v.p.forEach((p, i) => { const t = p.t + p.s * z * v.tempo * 0.55, q = (t % (2 * PI)); setz(v.o, i, w0(q), strasseX(q) + p.s * -v.spur, 0.215, richtung(q, p.s)); }); v.o.instanceMatrix.needsUpdate = true; }
    const auf2 = klemme((T - 1.45) / 0.55) * (1 - klemme((T - 2.6) / 0.4)); setz(dach, 0, O.lager, -12.9, 2.62 + weich(auf2) * 2.1, 0, 0, weich(auf2) * 0.05); dach.instanceMatrix.needsUpdate = true;
    krane.forEach((d, i) => { const f = (z * 0.09 + i * 0.37) % 1, x = -6.7 + mix(-1.6, 4.2, weich(klemme(Math.sin(f * 2 * PI) * 0.75 + 0.5))), l = mix(0.7, 2.5, weich(klemme(-Math.cos(f * 4 * PI) * 0.5 + 0.5))); setz(katzen, i, O.hafen + d, x, 4.85); setz(seile, i, O.hafen + d, x, 4.7, 0, 0, 0, 1, l); setz(last, i, O.hafen + d, x, 4.7 - l - 0.48); }); for (const o of [katzen, seile, last]) o.instanceMatrix.needsUpdate = true;
    const hub = weich(klemme((T - 4.4) / 0.6)) * (1 - weich(klemme((T - 5.5) / 0.4))), wiege = SCHIFFE.map((s, i) => [Math.sin(z * 0.8 + i) * 0.05, i === 1 ? 0 : Math.sin(z * 0.6 + i) * 0.018, i === 1 ? 0 : Math.sin(z * 0.5 + i * 2) * 0.02]);
    SCHIFFE.forEach((s, i) => setz(ruempfe, i, s[0], s[1], wiege[i][0] - 0.05, s[2] < 0 ? PI : 0, wiege[i][1], wiege[i][2])); ruempfe.instanceMatrix.needsUpdate = true;
    for (const k of [...kisten, auflage]) { k.l.forEach((c, i) => { const s = SCHIFFE[c.s], w = wiege[c.s], h = c.s === 0 ? hub * c.l * 1.25 : 0; const v = c.s === 0 ? hub * Math.sin(z * 0.7 + c.l) * 0.05 : 0; lage(s[0], s[1], w[0] - 0.05, s[2] < 0 ? PI : 0, w[1], w[2]); I.multiply(J.makeTranslation(c.x * 0.465, 0.95 + c.l * 0.435 + h + v, -3.55 + c.b * 1.21)); if (k === auflage) I.multiply(K.makeRotationY(PI)); k.o.setMatrixAt(i, I); }); k.o.instanceMatrix.needsUpdate = true; }
    const steig = klemme((T - 5.5) / 1.1); FLUG.forEach((f, i) => { const a = [...f]; a[2] += Math.sin(z * 0.6 + i) * 0.1; if (i === 1) { a[0] += (steig - 0.45) * 0.16; a[1] += (steig - 0.45) * 4; a[2] += (steig - 0.45) * 4.4; } if (i === 3) a[0] += z * 0.02; for (const o of flieger.slice(0, i ? 2 : 3)) setz(o, i, ...a); }); flieger.forEach((o) => { o.instanceMatrix.needsUpdate = true; });
    U.uSchnitt.value = weich(klemme((T - 6.45) / 0.5));
    flieger[2].visible = T > 6.2 && T < 7.9;
  }

  const HOCH = new Vector3(0, 1, 0), blick = new Vector3(), zeiger = { x: 0, y: 0, zx: 0, zy: 0 }; let fokus = 30, unscharf = 0;
  const versatz = (x, y) => { const b = leinwand.clientWidth, h = leinwand.clientHeight; kamera.setViewOffset(b, h, -x * b, -y * h, b, h); };
  function kameraSetzen(T, z) {
    const h = hoch(), flach = !h && leinwand.clientHeight < 500, k = Math.min(KAPITEL.length - 1, Math.floor(T)), A = KAPITEL[k], C = KAPITEL[Math.min(KAPITEL.length - 1, k + 1)], t = weich(klemme((T - k - 0.34) / 0.66)), m = (n, i) => mix(A[n][i], C[n][i], t);
    const roll = weich(klemme((T - 7.42) / 0.52)); U.uRoll.value = roll;
    // Beim Ausrollen muss die Radstellung schon auf voller Umdrehung stehen
    const dt = k === 7 ? weich(klemme((T - 7.2) / 0.26)) : t; rad.rotation.x = -mix(A.t, C.t, dt) + (ruhig ? 0 : 0.012 * Math.sin(z * 0.22)) * (1 - klemme(T - 6.9)) - (T < 0.6 && !ruhig ? Math.sin(z * 0.12) * 0.1 * (1 - T / 0.6) : 0);
    if (roll > 0) rad.rotation.x = 0;
    const s = rad.userData.scheiben; s.visible = roll < 0.05; geruest.visible = roll < 0.05 && (T < 1 || T > 7.3);
    kamera.position.set(m('ort', 0), R + m('ort', 1), m('ort', 2)); blick.set(m('blick', 0), R + m('blick', 1), m('blick', 2));
    // Zwischen den Nahaufnahmen etwas zurückfahren, damit man die Drehung sieht
    const fern = 1 + Math.sin(t * PI) * (k === 0 ? 0 : k === 4 ? 0.12 : 0.75), v = h ? 'vh' : 'vq'; let ab = m(v, 2) * fern; if (h) ab *= 1 + klemme((kamera.aspect - 0.47) * 1.2, 0, 0.16); if (flach) ab *= 1.12;
    kamera.position.sub(blick); if (ansicht) kamera.position.applyAxisAngle(HOCH, ansicht.dreh); kamera.position.multiplyScalar(ab * (ansicht?.weit ?? 1)).add(blick); if (k > 0) kamera.position.y += Math.sin(t * PI) * 1.5;
    zeiger.x += (zeiger.zx - zeiger.x) * 0.05; zeiger.y += (zeiger.zy - zeiger.y) * 0.05; const w = kamera.position.distanceTo(blick);
    if (!ruhig) { kamera.position.x += zeiger.x * w * 0.03 + Math.sin(z * 0.25) * w * 0.006; kamera.position.y -= zeiger.y * w * 0.02; }
    kamera.fov = mix(A.fov, C.fov, t); if (ansicht?.x !== undefined) versatz(ansicht.x, ansicht.y); else versatz(m(v, 0) + (flach && T < 7.6 ? 0.07 : 0), m(v, 1) + (h ? klemme((kamera.aspect - 0.47) * 0.6, 0, 0.1) : flach && T > 7.5 ? 0.09 : 0)); kamera.lookAt(blick); kamera.updateProjectionMatrix();
    szene.fog.near = m('nebel', 0) * Math.max(1, ab); szene.fog.far = m('nebel', 1) * Math.max(1, ab);
    const r = mix(A.r, C.r, t) * (h ? 1.05 : 1); sonne.target.position.copy(blick); sonne.position.set(blick.x + r * 0.95, blick.y + r * 1.7, blick.z + r * 0.8); const c = sonne.shadow.camera; c.left = c.bottom = -r * 1.2; c.right = c.top = r * 1.2; c.near = 1; c.far = r * 5; c.updateProjectionMatrix();
    fokus = w; unscharf = mix(A.tief, C.tief, t) * (1 - Math.sin(t * PI) * 0.5);
  }

  /* ---------- Miniatur-Unschärfe ---------- */
  const ziel = new WebGLRenderTarget(4, 4, { type: HalfFloatType, samples: 4, depthTexture: new DepthTexture(4, 4) });
  const linse = new ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { b: { value: ziel.texture }, d: { value: ziel.depthTexture }, uF: { value: 30 }, uS: { value: 0 }, uP: { value: new Vector2() }, uNF: { value: new Vector2(0.5, 700) }, uK: { value: 1 }, uAr: { value: new Vector2(1, 1) } },
    vertexShader: 'varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }',
    fragmentShader: `uniform sampler2D b,d; uniform float uF,uS,uK; uniform vec2 uP,uNF,uAr; varying vec2 v;
      float tz(vec2 u){ float z=texture2D(d,u).x*2.-1.; return 2.*uNF.x*uNF.y/(uNF.y+uNF.x-z*(uNF.y-uNF.x)); }
      float kreis(float z){ return clamp((abs(z-uF)/uF-.12)*1.9*uS,0.,1.); }
      // Verdeckung aus der Tiefe: gegenüberliegende Punkte, nur Mulden werden dunkel
      float ecke(float z){ float o=0.; for(int i=0;i<6;i++){ float a=float(i)*.5236+.3, r=(i%2==0?.16:.42); vec2 u=vec2(cos(a),sin(a))*r*uK/z; float p1=tz(v+u*uAr), p2=tz(v-u*uAr); float m=z-.5*(p1+p2); o+=smoothstep(.012,.2,m/r)*(1.-smoothstep(1.4,3.2,m/r)); } return o/6.; }
      void main(){ float z=tz(v), c=kreis(z); vec3 s=texture2D(b,v).rgb; if(z<300.) s*=mix(vec3(1.),vec3(.40,.43,.52),ecke(z)*.95); float g=1.; float gross=${klein ? '9.' : '15.'};
        if(uS>.01) for(int i=1;i<${klein ? 18 : 28};i++){ float fi=float(i), r=sqrt(fi/${klein ? '18.' : '28.'}), a=fi*2.39996; vec2 u=v+vec2(cos(a),sin(a))*r*gross*uP; float zi=tz(u), ci=kreis(zi); if(zi>z) ci=min(ci,c*1.2); float w=smoothstep(r-.12,r+.12,ci); s+=texture2D(b,u).rgb*w; g+=w; }
        s/=g; float l=dot(s,vec3(.3,.59,.11)); s=mix(vec3(l),s,1.08); gl_FragColor=vec4(s,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` });
  const leinen = new Scene(), flachK = new OrthographicCamera(-1, 1, 1, -1, 0, 1); leinen.add(new Mesh(new PlaneGeometry(2, 2), linse));

  function groesse() { const b = leinwand.clientWidth, h = leinwand.clientHeight; gl.setPixelRatio(dichte); gl.setSize(b, h, false); ziel.setSize(Math.round(b * dichte), Math.round(h * dichte)); linse.uniforms.uP.value.set(dichte / (b * dichte), dichte / (h * dichte)); kamera.aspect = b / h; }
  addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') { zeiger.zx = e.clientX / innerWidth * 2 - 1; zeiger.zy = e.clientY / innerHeight * 2 - 1; } }, { passive: true });
  groesse(); let langsam = 0.016, bilder = 0; const p3 = new Vector3();
  return {
    groesse,
    winkel: () => rad.rotation.x,
    zeichne(T, z, dt, drall = 0) {
      U.uZeit.value = z; kameraSetzen(T, z); rad.rotation.x += drall; sichten(T, U.uRoll.value > 0); bewege(T, z); gl.setRenderTarget(ziel); gl.render(szene, kamera); gl.setRenderTarget(null); linse.uniforms.uF.value = fokus; linse.uniforms.uK.value = 0.5 / Math.tan(kamera.fov * PI / 360); linse.uniforms.uAr.value.set(1 / kamera.aspect, 1); linse.uniforms.uS.value = unscharf; gl.render(leinen, flachK);
      if (++bilder > 40 && dt) { langsam = langsam * 0.95 + dt * 0.05; if (langsam > 0.023 && dichte > 0.85) { dichte = Math.max(0.85, dichte - 0.25); langsam = 0.016; groesse(); } }
    },
    // Mitte einer Bahn auf dem ausgerollten Streifen, für die Beschriftung am Schluss
    spur(x, z) { p3.set(x, R, z).project(kamera); return [(p3.x * 0.5 + 0.5) * leinwand.clientWidth, (-p3.y * 0.5 + 0.5) * leinwand.clientHeight]; },
    info: gl.info, messe() { gl.setRenderTarget(ziel); gl.render(szene, kamera); const r = { ...gl.info.render }; gl.setRenderTarget(null); return r; },
  };
}

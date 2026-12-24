// Das Weltrad: drei Bahnen (Land, See, Luft) auf einer Trommel. Scrollen dreht sie, am Ende rollt sie sich flach aus.
import { Frustum, Sphere,
  BufferAttribute, BufferGeometry, Color, DirectionalLight, DoubleSide, DynamicDrawUsage, Group, HemisphereLight, InstancedMesh, Matrix4, Mesh, MeshDepthMaterial, MeshStandardMaterial, NoToneMapping, PCFShadowMap, PerspectiveCamera, PlaneGeometry,
  RGBADepthPacking, Scene, ShaderChunk, ShaderMaterial, ShadowMaterial, Vector3, WebGLRenderer,
} from 'three';
import * as B from './modelle.js';
import { F, zufall } from './modelle.js';
import * as N from './natur.js';
import { schilder } from './schilder.js';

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
  { t: O.strasse, ort: [-4.7, 4.5, 9.8], blick: [-8.9, 0.3, 0], fov: 32, vq: [0.16, 0.3, 1.04], vh: [-0.02, 0.235, 1.32], tief: 0.7, r: 14, nebel: [40, 90] },
  { t: O.lager, ort: [-1.6, 7.6, 15.5], blick: [-12.6, 1.7, 0], fov: 32, vq: [0.18, 0.12, 1.1], vh: [0, 0.16, 1.6], tief: 0.45, r: 17, nebel: [45, 100] },
  { t: O.hafen, ort: [5.4, 6.8, 15.5], blick: [-5.6, 2.3, -0.4], fov: 34, vq: [0.2, 0.17, 1.24], vh: [0, 0.2, 1.62], tief: 0.45, r: 18, nebel: [45, 100] },
  { t: O.schiff, ort: [-7.4, 4.9, 17.2], blick: [1, 0.9, 0.4], fov: 34, vq: [0.13, 0.14, 1.08], vh: [0, 0.17, 1.55], tief: 0.36, r: 17, nebel: [45, 100] },
  { t: O.schiff, ort: [-9.4, 8.2, 14.6], blick: [1, 3.4, 0], fov: 36, vq: [0.15, 0.06, 1.12], vh: [0, 0.13, 1.75], tief: 0.3, r: 18, nebel: [50, 110] },
  { t: O.start, ort: [-3.4, 4.2, 15.6], blick: [7, 4.3, 0], fov: 34, vq: [0.13, 0.1, 1.1], vh: [0.02, 0.16, 1.95], tief: 0.34, r: 19, nebel: [50, 110] },
  { t: O.flug, ort: [23.4, 9.4, 7.6], blick: [12.3, 5.7, 0.6], fov: 34, vq: [0.13, 0.15, 1.08], vh: [0.02, 0.15, 2.1], tief: 0.6, r: 16, nebel: [40, 95] },
  { t: O.ende, ort: [0, 19, 34], blick: [0, 0, -7], fov: 38, vq: [0, 0.29, 1.02], vh: [0, 0.29, 1.75], tief: 0, r: 40, nebel: [50, 88] },
];

// Ausrollen: Punkte auf der Trommel (Achse x) werden auf einen größer werdenden Radius gelegt, bis sie flach sind.
const ROLLE = /* glsl */`
uniform float uRoll, uZeit; varying vec3 vRad;
float wrap(float a){ return atan(sin(a), cos(a)); }
vec3 rolle(vec3 p, float am){ if(uRoll<=0.) return p; float a=am+wrap(atan(p.z,p.y)-am), h=length(p.yz)-${R}., k=1.-uRoll, bogen=a*${R}.;
  if(k<.002) return vec3(p.x, ${R}.+h, bogen); float q=${R}./k; float b=bogen/q; return vec3(p.x, ${R}.-q+(q+h)*cos(b), (q+h)*sin(b)); }
vec3 dreh(vec3 n, vec3 p){ if(uRoll<=0.) return n; float a=-atan(p.z,p.y)*uRoll, c=cos(a), s=sin(a); return vec3(n.x, n.y*c-n.z*s, n.y*s+n.z*c); }
`;


// Schatten: zwölf statt fünf Proben je Bildpunkt, sonst körnt der Halbschatten
ShaderChunk.shadowmap_pars_fragment = ShaderChunk.shadowmap_pars_fragment.replace(/shadow = \(\s*texture\( shadowMap, vec3\( shadowCoord\.xy \+ vogelDiskSample\( 0, 5, phi \)[\s\S]*?\) \* 0\.2;/, 'shadow = 0.0; for ( int i = 0; i < 12; i ++ ) shadow += texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( i, 12, phi ) * radius, shadowCoord.z ) ); shadow /= 12.0;');

export function welt(leinwand, { ruhig = false, ansicht = null } = {}) {
  const klein = Math.min(innerWidth, innerHeight) < 600, hoch = () => leinwand.clientWidth < leinwand.clientHeight;
  const gl = new WebGLRenderer({ canvas: leinwand, antialias: false, powerPreference: 'high-performance' });
  gl.toneMapping = NoToneMapping; gl.shadowMap.enabled = true; gl.shadowMap.type = PCFShadowMap; // Tonwerte macht das Nachbild
  // Auflösung nach Bildfläche begrenzen, sonst rechnet die Unschärfe auf großen Schirmen zu lange
  const deckel = Math.sqrt((klein ? 0.95e6 : 2.1e6) / (leinwand.clientWidth * leinwand.clientHeight || 1e6)); let dichte = Math.min(devicePixelRatio || 1, klein ? 1.7 : 1.5, Math.max(1, deckel));
  const szene = new Scene(), kamera = new PerspectiveCamera(34, 1, 0.5, 700), grund = new Color('#dfe9ee'); szene.background = grund;
  const T0 = N.oberflaechen(gl, klein); szene.environment = N.studio(gl); szene.environmentIntensity = 0.44;
  szene.add(new HemisphereLight('#dcebf7', '#8b8a80', 0.2));
  const sonne = new DirectionalLight('#ffefd6', 2.3); sonne.castShadow = true; sonne.shadow.mapSize.setScalar(klein ? 1536 : 2560); sonne.shadow.bias = -0.0004; sonne.shadow.normalBias = 0.03; sonne.shadow.radius = 2.6; szene.add(sonne, sonne.target);
  const rad = new Group(); szene.add(rad);
  const U = { uRoll: { value: 0 }, uZeit: { value: 0 }, uSchiffe: { value: [new Vector3(), new Vector3(), new Vector3()] }, uSchnitt: { value: 0 }, uSturm: { value: O.start }, uBoden: { value: T0.boden }, uBeton: { value: T0.beton }, uSchaum: { value: T0.schaum }, uWasser: { value: T0.wasser } };

  /* ---------- Material auf der Trommel ---------- */
  // Bausteine: vorne/welle = Eckenrechnung, kopf/farbe/rau/metall/normale/ende = Bildpunktrechnung. fest = dreht sich mit, rollt aber nicht aus
  function anpassen(mat, { vorne = '', welle = '', kopf = '', farbe = '', rau = '', metall = '', normale = '', ende = '', bau = false, fest = false } = {}) {
    if (bau) { vorne += 'attribute vec2 stoff; varying vec2 vStoff, vArt; '; welle += '\nvStoff=stoff; vArt=uv;\n'; }
    mat.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, U); const ortung = kopf || normale;
      s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\n${ROLLE}${vorne}varying vec3 vLok, vNr;`)
        .replace('#include <begin_vertex>', `vLok=position; vec3 transformed=position;
          #ifdef USE_INSTANCING
          transformed=(instanceMatrix*vec4(position,1.)).xyz;
          #endif
          ${welle} vRad=transformed;
          float mitteW=atan(transformed.z,transformed.y);
          #ifdef USE_INSTANCING
          mitteW=atan(instanceMatrix[3].z,instanceMatrix[3].y);
          #endif
          ${fest ? '' : 'transformed=rolle(transformed,mitteW);'}`)
        .replace('#include <project_vertex>', 'vec4 mvPosition=modelViewMatrix*vec4(transformed,1.); gl_Position=projectionMatrix*mvPosition;')
        .replace('#include <worldpos_vertex>', 'vec4 worldPosition=modelMatrix*vec4(transformed,1.);')
        .replace('#include <defaultnormal_vertex>', `vec3 nR=objectNormal; vec3 pR=position;
          #ifdef USE_INSTANCING
          mat3 im=mat3(instanceMatrix); nR/=vec3(dot(im[0],im[0]),dot(im[1],im[1]),dot(im[2],im[2])); nR=im*nR; pR=(instanceMatrix*vec4(position,1.)).xyz;
          #endif
          vNr=nR; vec3 transformedNormal=normalMatrix*${fest ? 'nR' : 'dreh(nR,pR)'};`);
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vLok, vRad; uniform float uZeit, uSchnitt;${ortung ? N.ORT : ''}${kopf}`)
        .replace('#include <color_fragment>', `${farbe.includes('vColor') ? '' : '#include <color_fragment>'}\n${farbe}`)
        .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>\n${rau}`).replace('#include <metalnessmap_fragment>', `#include <metalnessmap_fragment>\n${metall}`)
        .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\n${normale}`).replace('#include <lights_fragment_end>', `#include <lights_fragment_end>\n${ende}`);
    };
    mat.customProgramCacheKey = () => vorne + welle + kopf + farbe + rau + metall + normale + ende + fest; return mat;
  }
  const tiefe = anpassen(new MeshDepthMaterial({ depthPacking: RGBADepthPacking })), tiefeLaub = anpassen(new MeshDepthMaterial({ depthPacking: RGBADepthPacking }));
  // Fahrzeuge und Bauten aus modelle.js: Farbe je Ecke, Schilder-Atlas, Rauheit und Metall aus dem Attribut „stoff“
  const tafel = schilder(), stoffig = { vorne: 'attribute vec2 stoff; varying vec2 vStoff;', welle: '\nvStoff=stoff;\n', kopf: 'varying vec2 vStoff;', rau: 'roughnessFactor=clamp(vStoff.x,.05,1.);', metall: 'metalnessFactor=vStoff.y;' };
  const lack = anpassen(new MeshStandardMaterial({ vertexColors: true, map: tafel }), stoffig);
  const bau = anpassen(new MeshStandardMaterial({ vertexColors: true, side: DoubleSide }), { ...N.BAU, farbe: N.BAU.farbe(false), normale: N.BAU.normale(false), bau: true });
  const bauFest = anpassen(new MeshStandardMaterial({ vertexColors: true, side: DoubleSide }), { ...N.BAU, farbe: N.BAU.farbe(true), normale: N.BAU.normale(true), bau: true, fest: true });
  const erde = anpassen(new MeshStandardMaterial({ vertexColors: true }), { ...N.BODEN, kopf: N.BAU.kopf.replace('varying vec2 vStoff, vArt;', '') });
  const laub = anpassen(new MeshStandardMaterial({ vertexColors: true, map: T0.laub, roughness: 0.62, side: DoubleSide, alphaTest: 0.5, alphaToCoverage: true }), N.LAUB);

  const w0 = (a) => Math.atan2(Math.sin(a), Math.cos(a));
  const I = new Matrix4(), J = new Matrix4(), K = new Matrix4();
  // Lage auf dem Rad: Winkel, seitlich, Höhe, Gieren, Nicken, Rollen, Größe
  const lage = (t, x, h, gier = 0, nick = 0, roll = 0, g = 1, gy = g) => { I.makeRotationX(t); J.makeTranslation(x, R + h, 0); I.multiply(J); if (gier) I.multiply(K.makeRotationY(gier)); if (nick) I.multiply(K.makeRotationX(nick)); if (roll) I.multiply(K.makeRotationZ(roll)); if (g !== 1 || gy !== 1) I.multiply(K.makeScale(g, gy, g)); return I; };
  // Lage auf einer ebenen Platte (Lagerhof), die bei t0 auf dem Rad liegt: z entlang der Platte statt Winkel
  const platte = (t0, x, z, h, gier = 0) => { const M = new Matrix4().makeRotationX(t0).multiply(J.makeTranslation(x, R + h, z)); if (gier) M.multiply(K.makeRotationY(gier)); return M; };
  function schar(geo, lagen, mat = lack, wirft = true) {
    const n = typeof lagen === 'number' ? lagen : lagen.length, o = new InstancedMesh(geo, mat, n);
    if (Array.isArray(lagen)) lagen.forEach((l, i) => o.setMatrixAt(i, lage(...l))); else o.instanceMatrix.setUsage(DynamicDrawUsage);
    o.castShadow = wirft; o.receiveShadow = true; o.frustumCulled = false; o.customDepthMaterial = mat === laub ? tiefeLaub : tiefe; rad.add(o); return o;
  }
  // Heutige Modelle kennen „stoff“ und „uv“ noch nicht: fehlende Attribute mit neutralen Werten auffüllen
  function nimm(geo) {
    const n = geo.attributes.position.count, voll = (k, a, b) => { if (geo.attributes[k]) return; const f = new Float32Array(n * 2); for (let i = 0; i < n; i++) { f[i * 2] = a; f[i * 2 + 1] = b; } geo.setAttribute(k, new BufferAttribute(f, 2)); };
    voll('stoff', 0.5, 0); voll('uv', 0.5, 0.5); return geo;
  }

  /* ---------- Fein oder grob ---------- */
  // Jedes Modell liegt in zwei Fassungen vor. Je Bild bekommt jede Stelle die feine, wenn sie auf dem Schirm mindestens „ab“ Bildpunkte groß ist
  const trupps = [], welt3 = new Vector3();
  function trupp([fein, grob], lagen, { mat = lack, wirft = true, lang = 2.3, ab = 170 } = {}) {
    const n = typeof lagen === 'number' ? lagen : lagen.length, f = schar(nimm(fein), n, mat, wirft), g = schar(nimm(grob), n, mat, wirft), m = new Float32Array(n * 16);
    const o = { n, f, g, m, lang, ab: ab * (klein ? 0.95 : 1), visible: true, setMatrixAt(i, M) { M.toArray(m, i * 16); } }; if (Array.isArray(lagen)) lagen.forEach((l, i) => o.setMatrixAt(i, l.isMatrix4 ? l : lage(...l))); trupps.push(o); return o;
  }
  function staffeln(T, flach) {
    const k = 0.5 / Math.tan(kamera.fov * PI / 360) * leinwand.clientHeight * dichte, dr = rad.rotation.x, weit = T < 0.75;
    for (const o of trupps) {
      let a = 0, b = 0; const { m, f, g } = o, F1 = f.instanceMatrix.array, G1 = g.instanceMatrix.array;
      if (o.visible) for (let i = 0; i < o.n; i++) {
        const q = i * 16, x = m[q + 12], y = m[q + 13], z = m[q + 14], w = Math.atan2(z, y), r = Math.hypot(y, z), d = flach ? w : w0(w + dr);
        if (flach) { if (d < -2.3 || d > 1.4) continue; const roll = U.uRoll.value, k1 = 1 - roll, bg = w * R; if (k1 < 0.002) welt3.set(x, r, bg); else { const Q = R / k1, v = bg / Q; welt3.set(x, R - Q + (Q + r - R) * Math.cos(v), (Q + r - R) * Math.sin(v)); } }
        else { if (weit ? d < -0.75 || d > 2.9 : Math.abs(d) > 1.2) continue; welt3.set(x, r * Math.cos(d), r * Math.sin(d)); }
        const nah = o.lang / Math.max(1, welt3.distanceTo(kamera.position)) * k > o.ab, Z = nah ? F1 : G1, s = (nah ? a++ : b++) * 16; for (let j = 0; j < 16; j++) Z[s + j] = m[q + j];
      }
      f.count = a; g.count = b; f.visible = a > 0; g.visible = b > 0; f.instanceMatrix.needsUpdate = g.instanceMatrix.needsUpdate = true;
    }
  }
  const paar = (f, ...a) => [f(...a), f(...a, true)];

  const TEILE = 32, abschnitte = [];
  function bestand(nah, fern, lagen, mat, wirft = true, sparsam = false) { // sparsam: nahe Bäume werfen den Schatten ihrer groben Fassung
    const topf = Array.from({ length: TEILE }, () => []); for (const l of lagen) topf[Math.floor((((w0(l[0]) + PI) / (2 * PI)) % 1) * TEILE)].push(l);
    topf.forEach((l, i) => { if (!l.length) return; abschnitte.push({ mitte: -PI + (i + 0.5) / TEILE * 2 * PI, nah: schar(nah, l, mat, wirft), fern: fern && schar(fern, l, mat, wirft) }); if (sparsam) { const a = abschnitte.at(-1), s = schar(fern, l, mat, true), n = l.length; a.nah.castShadow = false; s.onBeforeShadow = () => { s.count = n; }; s.onAfterShadow = () => { s.count = 0; }; s.count = 0; a.schatten = s; } });
  }
  // Nur zeichnen, was die Kamera sehen kann: groß im Bild fein, sonst grob, Rückseite und Abschnitte neben dem Bild gar nicht
  const blickfeld = new Frustum(), kugel = new Sphere();
  function sichten(T, flach) {
    const weit = T < 0.75 || flach, k1 = 1 - U.uRoll.value, halb = PI / TEILE * R, k = 0.5 / Math.tan(kamera.fov * PI / 360) * leinwand.clientHeight;
    kamera.updateMatrixWorld(); blickfeld.setFromProjectionMatrix(I.multiplyMatrices(kamera.projectionMatrix, kamera.matrixWorldInverse)); kugel.radius = Math.hypot(halb, 6.6) + 0.6;
    for (const a of abschnitte) {
      const d = flach ? a.mitte : w0(a.mitte + rad.rotation.x); let da = flach ? d > -2.3 && d < 1.4 : weit ? d > -0.8 && d < 2.9 : Math.abs(d) < 1.15, nah = false;
      if (da) { const Q = flach && k1 > 0.002 ? R / k1 : R, v = flach ? (k1 > 0.002 ? d * R / Q : 0) : d, r = Q + 0.8; kugel.center.set(-11.6, R - Q + r * Math.cos(v), flach && k1 <= 0.002 ? d * R : r * Math.sin(v)); da = blickfeld.intersectsSphere(kugel); nah = k / Math.max(1, kugel.center.distanceTo(kamera.position) - halb) > (klein ? 50 : 64); }
      a.nah.visible = da && nah; if (a.fern) a.fern.visible = da && !nah; if (a.schatten) a.schatten.visible = da && nah;
    }
  }

  /* ---------- Gelände ---------- */
  const rng = zufall(3);
  const nn = (x, y) => { const h = (i, j) => { const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5; return s - Math.floor(s); }, i = Math.floor(x), j = Math.floor(y), f = weich(x - i), g = weich(y - j); return mix(mix(h(i, j), h(i + 1, j), f), mix(h(i, j + 1), h(i + 1, j + 1), f), g); };
  const platz = (t, x) => Math.max(1 - stufe(5.4, 7.2, Math.abs(w0(t - O.lager)) * R) * 1, 0) * (1 - stufe(-8.9, -8.2, x)); // Lagerfläche
  const kai = (t, x) => (1 - stufe(8.6, 9.6, Math.abs(w0(t - O.hafen)) * R)) * stufe(-10.6, -10, x);
  // Hinter der Überschrift im Straßen-Kapitel bleibt der Himmel frei: flachere Hügel, kleinere Bäume
  const ruecken = (t, x) => stufe(-0.62, -0.4, w0(t - O.strasse)) * (1 - stufe(0.12, 0.3, w0(t - O.strasse))) * (1 - stufe(-8.6, -7.6, x));
  function hoehe(t, x) {
    const cx = Math.cos(t) * 9, sx = Math.sin(t) * 9, n = nn(cx + x * 0.45 + 40, sx + x * 0.3 + 40), fein = nn(cx * 3 + x + 80, sx * 3 + x * 1.3 + 80), korn = nn(cx * 11 + x * 3.1 + 20, sx * 11 + x * 3.7 + 70), grat = 1 - Math.abs(2 * nn(cx * 5 + x * 1.4 + 50, sx * 5 - x * 1.7 + 30) - 1);
    const s = Math.abs(x - strasseX(t)), frei = stufe(1.8, 3.9, s), senke = 1 - stufe(1.5, 2.6, s), rand = stufe(-5.3, -7.2, x), aussen = stufe(-18, -16.4, x);
    let h = 0.12 + (frei * (n * n * 2.35 + fein * 0.5 + grat * grat * 0.42 * stufe(0.35, 0.75, n)) + korn * 0.13 * (0.4 + frei)) * (0.42 + 0.58 * stufe(-6, -12, x)) * (1 - 0.62 * ruecken(t, x)); h = mix(0.02 + korn * 0.1, h, rand); h = mix(h, -0.72 + korn * 0.12, senke); h = mix(0.1 + korn * 0.1, h, aussen);
    return mix(mix(h, 0.08, platz(t, x)), 0.05, kai(t, x));
  }
  // Ein Stück Gelände; Normalen aus dem Gitter mit Rand, damit benachbarte Stücke ohne Naht zusammenlaufen
  function gelaende(t0, t1, nt, nx) {
    const W = nx + 3, H = new Float32Array((nt + 3) * W), dt = (t1 - t0) / nt, dx = (LAND[1] - LAND[0]) / nx; for (let i = -1; i <= nt + 1; i++) for (let j = -1; j <= nx + 1; j++) H[(i + 1) * W + j + 1] = hoehe(t0 + i * dt, LAND[0] + j * dx);
    const p = [], n = [], f = [], idx = [];
    for (let i = 0; i <= nt; i++) for (let j = 0; j <= nx; j++) {
      const t = t0 + i * dt, x = LAND[0] + j * dx, k = (i + 1) * W + j + 1, h = H[k], gx = (H[k + 1] - H[k - 1]) / (2 * dx), gs = (H[k + W] - H[k - W]) / (2 * dt * R), l = Math.hypot(gx, 1, gs), c = Math.cos(t), s = Math.sin(t);
      p.push(x, (R + h) * c, (R + h) * s); n.push(-gx / l, (c + gs * s) / l, (s - gs * c) / l);
      const be = Math.max(platz(t, x), kai(t, x)), ki = Math.max(1 - stufe(-0.45, 0.05, h), stufe(-7.4, -5.8, x) * 0.8, 0.35 * stufe(0.45, 0.75, nn(t * 60, x * 2))) * (1 - be), fe = stufe(1.45, 2.2, h) * 0.75 * (1 - be) * (1 - ki); f.push((1 - be) * (1 - ki) - fe, ki, fe);
      if (i < nt && j < nx) { const a = i * (nx + 1) + j, b = a + nx + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); }
    }
    const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(p), 3)); g.setAttribute('normal', new BufferAttribute(new Float32Array(n), 3)); g.setAttribute('color', new BufferAttribute(new Float32Array(f), 3)); g.setIndex(idx); return g;
  }
  const auf = (geo, mat, wirft = false) => { const o = new Mesh(geo, mat); o.receiveShadow = true; o.castShadow = wirft; o.customDepthMaterial = tiefe; o.frustumCulled = false; rad.add(o); return o; };
  for (let i = 0; i < TEILE; i++) { const g = 2 * PI / TEILE, a = -PI + i * g; abschnitte.push({ mitte: a + g / 2, nah: auf(gelaende(a, a + g, klein ? 64 : 100, klein ? 64 : 104), erde, true), fern: auf(gelaende(a, a + g, klein ? 24 : 36, klein ? 24 : 36), erde, true) }); }

  /* ---------- Straße: Fahrbahn auf Stützen, Kappe, Leitplanke ---------- */
  const richtung = (t, s = 1) => Math.atan((strasseX(t + 0.01) - strasseX(t - 0.01)) / (0.02 * R)) + (s < 0 ? PI : 0), stahl = '#aeb4b6', beton = '#b4b5b1', NT = klein ? 540 : 900;
  { const b = new N.Bau().stoff(0.85, 0, N.ART.fahrbahn).band([[-1.4, 0.21, 1.4, 0.21, '#fff', -1.4, 1.4]], -PI, PI, NT, strasseX);
    b.stoff(0.92, 0, N.ART.ring).band([[1.4, 0.21, 1.42, 0.275, beton], [1.42, 0.275, 1.66, 0.275, beton], [1.66, 0.275, 1.68, 0.25, beton], [1.68, 0.25, 1.68, -0.03, beton], [1.68, -0.03, 1.52, -0.09, beton], [1.52, -0.09, 1.05, -0.16, beton], [1.05, -0.16, 0.95, -0.44, beton], [0.95, -0.44, -0.95, -0.44, beton], [-0.95, -0.44, -1.05, -0.16, beton], [-1.05, -0.16, -1.52, -0.09, beton], [-1.52, -0.09, -1.68, -0.03, beton], [-1.68, -0.03, -1.68, 0.25, beton]], -PI, PI, NT, strasseX);
    const tor = 0.155; b.band([[-1.68, 0.25, -1.66, 0.275, beton], [-1.66, 0.275, -1.42, 0.275, beton], [-1.42, 0.275, -1.4, 0.21, beton]], O.lager + tor, O.lager - tor + 2 * PI, NT, strasseX); auf(b.fertig(), bau, true);
    // Doppelwellen-Profil und Holm; vor dem Lager ist die Seite offen
    const w = [[0, -0.058], [-0.022, -0.04], [-0.024, -0.022], [0, -0.006], [0, 0.006], [-0.024, 0.022], [-0.022, 0.04], [0, 0.058]], p = new N.Bau().stoff(0.38, 0.75), l = [];
    for (const k of [-1, 1]) { const von = k < 0 ? O.lager + tor : -PI, bis = k < 0 ? O.lager - tor + 2 * PI : PI, x0 = k * 1.5, ka = []; for (let i = 0; i < w.length - 1; i++) { const a = w[i], c = w[i + 1]; ka.push(k > 0 ? [x0 + a[0], 0.45 + a[1], x0 + c[0], 0.45 + c[1], stahl] : [x0 - c[0], 0.45 + c[1], x0 - a[0], 0.45 + a[1], stahl]); }
      const q = 0.016, y = 0.6, x = k * 1.555; ka.push([x - q, y - q, x - q, y + q, stahl], [x - q, y + q, x + q, y + q, stahl], [x + q, y + q, x + q, y - q, stahl]); p.band(ka, von, bis, NT, strasseX);
      for (let i = 0; i < 300; i++) { const t = -PI + (i + 0.5) / 300 * 2 * PI; if (k < 0 && Math.abs(w0(t - O.lager)) < tor) continue; l.push([t, strasseX(t) + k * 1.545, 0.27, richtung(t) + (k < 0 ? PI : 0)]); } }
    auf(p.fertig(), bau, true); schar(new N.Bau().stoff(0.42, 0.7).box(stahl, 0, 0.165, 0, 0.026, 0.33, 0.045).box(stahl, 0, 0.008, 0, 0.09, 0.016, 0.1).box('#7d8486', -0.03, 0.18, 0, 0.03, 0.07, 0.03).fertig(), l, bau);
    const st = []; for (let i = 0; i < 60; i++) { const t = -PI + (i + 0.5) / 60 * 2 * PI; if (kai(t, strasseX(t) + 1.8) + platz(t, strasseX(t) - 1.8) < 0.3) st.push([t, strasseX(t), 0, richtung(t)]); }
    schar(new N.Bau().stoff(0.93, 0).fase(beton, 0, -0.75, 0, 1.5, 0.9, 0.3, 0.05).fase(beton, 0, -0.33, 0, 2.7, 0.2, 0.36, 0.04).fertig(), st, bau); }

  /* ---------- Trennstege zwischen den Bahnen, Ringe außen ---------- */
  const steg = (x, b, h, unten, f) => [[x - b, unten, x - b, h - 0.05, f], [x - b, h - 0.05, x - b + 0.05, h, f], [x - b + 0.05, h, x + b - 0.05, h, f], [x + b - 0.05, h, x + b, h - 0.05, f], [x + b, h - 0.05, x + b, unten, f]];
  { const s = new N.Bau().stoff(0.93, 0, N.ART.ring), h = 0.305; s.band(steg(-5.12, 0.2, 0.36, -1, '#b9b9b4'), O.hafen + h, O.hafen - h + 2 * PI, NT); s.band(steg(7.15, 0.17, 0.4, -1, '#c4c8c8'), -PI, PI, NT); for (const k of [-1, 1]) s.band(steg(k * 18.08, 0.3, 0.46, -1.8, '#b9bab6'), -PI, PI, NT); s.stoff(0.95, 0, 0).band([[7.2, 0, 18, 0, '#e8edf0']], -PI, PI, 180); auf(s.fertig(), bau, true);
    const r = []; for (let i = 0; i < 144; i++) { const t = -PI + (i + 0.5) / 144 * 2 * PI; if (Math.abs(w0(t - O.hafen)) > h) r.push([t, -4.9, 0]); r.push([t, 6.96, 0.02]); } schar(new N.Bau().stoff(0.93, 0).fase('#b1b1ac', 0, -0.2, 0, 0.16, 0.86, 0.2, 0.03).fertig(), r, bau);
    const k = []; for (const d of [-h - 0.004, h + 0.004]) k.push([O.hafen + d, -5.05, 0]); schar(new N.Bau().stoff(0.93, 0).fase('#b4b4af', 0, -0.2, 0, 0.7, 1.3, 0.6, 0.05).fertig(), k, bau); }

  /* ---------- Bewuchs und Felsen ---------- */
  const arten = [['krone', 1], ['krone', 2], ['oval', 3], ['krone', 4], ['busch', 5], ['busch', 6]], baeume = arten.map(() => []), steine = [[], [], []], halme = [[], []], kraut = [[], []], fernSicht = (t, x) => x > -7.9 && w0(t - O.schiff) > 0.1 && w0(t - O.schiff) < 1; // vor der Kamera bleibt die See frei
  const erlaubt = (t, x, a) => Math.abs(x - strasseX(t)) > a && platz(t, x) < 0.02 && kai(t, x) < 0.02;
  for (let i = 0; i < (klein ? 4200 : 8200); i++) {
    const t = -PI + rng() * 2 * PI, x = mix(-17.6, -5.6, rng()), dicht = nn(t * 17 + 60, x * 0.5), z = rng(); if (!erlaubt(t, x, 1.95)) continue; const h = hoehe(t, x), g = 0.55 + rng() * 0.62;
    if (z < 0.05) { steine[i % 3].push([t, x, h - 0.02, rng() * 6, (rng() - 0.5) * 0.6, (rng() - 0.5) * 0.6, 0.12 + rng() ** 3 * 0.75]); continue; }
    const strauch = z < 0.42 || Math.abs(x - strasseX(t)) < 2.35 || fernSicht(t, x) || x > -6.3; const zwerg = 1 - 0.4 * ruecken(t, x); if (dicht < (strauch ? 0.2 : 0.34)) continue; baeume[strauch ? 4 + i % 2 : i % 4].push([t, x, h - 0.03, rng() * 6, (rng() - 0.5) * 0.12, (rng() - 0.5) * 0.12, (strauch ? 0.45 + rng() * 0.75 : g) * zwerg]);
  }
  for (let i = 0; i < (klein ? 260 : 460); i++) { const t = -PI + rng() * 2 * PI, x = -5.5 - rng() ** 2 * 0.9; if (erlaubt(t, x, 1.8)) steine[i % 3].push([t, x, hoehe(t, x), rng() * 6, 0, 0, 0.05 + rng() ** 2 * 0.2]); }
  arten.forEach(([a, s], i) => bestand(N.baum(s, a), N.baum(s, a, true), baeume[i], laub, true, true)); steine.forEach((l, i) => bestand(N.fels(i + 1, klein ? 5 : 7), N.fels(i + 1, 2), l, erde));
  for (let i = 0; i < (klein ? 9000 : 36000); i++) { const t = -PI + rng() * 2 * PI, x = mix(-17.7, -5.5, rng()); if (erlaubt(t, x, 1.75) && nn(t * 40, x * 1.3) > 0.3) halme[i % 2].push([t, x, hoehe(t, x) - 0.015, rng() * 6, 0, 0, 0.55 + rng() * 0.75]); }
  for (let i = 0; i < (klein ? 3400 : 7200); i++) { const t = -PI + rng() * 2 * PI, x = mix(-17.7, -5.6, rng()); if (erlaubt(t, x, 1.8) && nn(t * 26 + 9, x * 0.9) > 0.36) kraut[i % 2].push([t, x, hoehe(t, x) - 0.02, rng() * 6, 0, 0, 0.16 + rng() ** 2 * 0.34]); }
  kraut.forEach((l, i) => bestand(N.baum(8 + i, 'busch', 'kraut'), null, l, laub, false));
  halme.forEach((l, i) => bestand(N.gras(i), null, l, laub, false));

  // Verkehr
  // Rechte Spur vorwärts: gleichmäßige Reihe gelber Container-Lkw, damit in Kapitel 1 immer einer ganz im Bild fährt. Je Spur gleiches Tempo, also kein Auffahren
  const REIHE = 28, TAKT = 2 * PI / REIHE, PHASE = 0.1, gegen = ['container', 'kuehl', 'tank', 'container', 'kuehl', 'container', 'tank', 'kuehl', 'container', 'kuehl'], farben = ['#e9e9e4', '#39424a', F.gelb, '#e9e9e4', '#39424a'];
  const plaetze = (n, s, v) => Array.from({ length: n }, (_, i) => ({ t: (i + (v && (rng() - 0.5) * v)) / n * 2 * PI + (s > 0 ? PHASE : 0.31), s })), hin = plaetze(REIHE, 1, 0), her = plaetze(gegen.length, -1, 0.3), pkw = [...plaetze(11, 1, 0.5), ...plaetze(11, -1, 0.5)];
  const verkehr = [['container', hin.concat(her.filter((_, i) => gegen[i] === 'container'))], ...['kuehl', 'tank'].map((a) => [a, her.filter((_, i) => gegen[i] === a)]), ...[...new Set(farben)].map((f) => [f, pkw.filter((_, i) => farben[i % 5] === f)])]
    .map(([a, p]) => { const auto = a[0] === '#'; return { o: trupp(auto ? paar(B.auto, a) : paar(B.lkw, a), p.length, auto ? { lang: 0.62, ab: 46 } : { ab: klein ? 170 : 112 }), tempo: auto ? 0.05 : 0.034, spur: auto ? 0.36 : 0.96, p }; });
  // Der Lkw, der in Kapitel 1 dem Bildmittelpunkt am nächsten ist: Winkel und Phase (-0.5 bis 0.5) in der Reihe
  const TEMPO = 0.034 * 0.55, held = (z) => { const f = (((O.strasse - PHASE - z * TEMPO) / TAKT + 0.5) % 1 + 1) % 1 - 0.5; return -f; };

  // Lager
  trupp(paar(B.lagerhaus), [[O.lager, -13.65, 0.02]], { lang: 10, ab: 420 }); const dach = trupp(paar(B.dach), 1, { lang: 7, ab: 300 });
  for (const [art, x, z, gier] of [['kuehl', -10.25, 1.0, PI / 2], ['tank', -10.45, 3.55, 0.25], ['container', -10.25, -1.8, PI / 2]]) trupp(paar(B.lkw, art), [platte(O.lager, x, z, 0.2, gier)], { ab: klein ? 150 : 100 });
  trupp(paar(B.stapler), [[-12.35, 2.55, 0.44, 1.9], [-13.0, 4.35, 0.2, 2.8], [-10.95, -4.3, 0.2, 4], [-16.6, 4.2, 0.2, 0.7], [-11.75, 4.1, 0.2, 5.2]].map(([x, z, h, g]) => platte(O.lager, x, z, h, g)).concat([[O.hafen + 0.09, -6.9, 0.2, 1]]), { lang: 0.6, ab: 20 });

  /* ---------- Hafen: Kai aus Betonplatten, Spundwand, Fender, Poller, Kranschienen ---------- */
  { const d = 0.3, a = O.hafen - d, e = O.hafen + d, zack = (t) => { const u = ((t * R / 0.3) % 1 + 1) % 1; return -0.06 * klemme(Math.min(u, 1 - u) * 5 - 0.6, 0, 1); }, s = new N.Bau();
    s.stoff(0.9, 0, N.ART.platten).band([[-9.95, 0.2, -5.4, 0.2, '#b2b3af']], a, e, 120); s.stoff(0.92, 0, N.ART.ring).band([[-5.4, 0.2, -5.38, 0.25, beton], [-5.38, 0.25, -5.0, 0.25, beton], [-5.0, 0.25, -4.96, 0.21, beton], [-4.96, 0.21, -4.96, 0.0, beton], [-4.96, 0.0, -5.08, 0.0, beton], [-9.95, -0.6, -9.95, 0.2, beton]], a, e, 120);
    s.stoff(0.62, 0.55).band([[-5.03, 0.02, -5.03, -1.3, '#6d5a4c']], a, e, klein ? 420 : 640, zack); s.stoff(0.8, 0).band([[-5.36, 0.253, -5.28, 0.253, '#c99a12']], a, e, 120);
    for (const x of [-8.0, -5.6]) { s.stoff(0.9, 0).band([[x - 0.09, 0.204, x - 0.03, 0.204, '#4b4d4d'], [x + 0.03, 0.204, x + 0.09, 0.204, '#4b4d4d']], a, e, 120); s.stoff(0.3, 0.9).band([[x - 0.025, 0.2, x - 0.02, 0.235, '#8f9698'], [x - 0.02, 0.235, x + 0.02, 0.235, '#d5d9da'], [x + 0.02, 0.235, x + 0.025, 0.2, '#8f9698']], a, e, 120); } auf(s.fertig(), bau, true);
    const f = [], p = []; for (let i = -6; i <= 6; i++) { f.push([O.hafen + i * 0.045, -4.93, 0]); p.push([O.hafen + (i + 0.5) * 0.045, -5.18, 0.25]); } schar(new N.Bau().stoff(0.75, 0).fase('#24282b', 0.05, -0.3, 0, 0.12, 0.62, 0.2, 0.03).rolle('#1b1e20', 0.16, -0.12, 0, 0.09, 0.26, 'z', 16).stoff(0.45, 0.6).box('#c99a12', 0.12, 0.03, 0, 0.02, 0.05, 0.22).fertig(), f, bau);
    schar(new N.Bau().stoff(0.42, 0.55).rolle('#2b3034', 0, 0.008, 0, 0.075, 0.016, 'y', 16).rolle('#c99a12', 0, 0.05, 0, 0.034, 0.09, 'y', 14).rolle('#c99a12', 0, 0.1, 0, 0.055, 0.03, 'y', 14, 0.045).fertig(), p, bau); }
  const krane = [-0.17, 0, 0.17]; trupp(paar(B.kran), krane.map((d) => [O.hafen + d, -6.7, 0.18]), { lang: 9, ab: 300 }); const katzen = trupp(paar(B.katze), 3, { lang: 0.9, ab: 50 }), seil = new N.Bau().stoff(0.5, 0.6); for (const x of [-0.18, 0.18]) for (const z of [-0.4, 0.4]) seil.rolle('#2a2f33', x, -0.5, z, 0.009, 1, 'y', 5);
  const seile = schar(seil.fertig(), 3, bau), last = trupp(paar(B.kiste, F.gelb), 3, { lang: 1.2, ab: 90 }), gehaenge = trupp(paar(B.greifer), 3, { lang: 1.2, ab: 90 });
  const kf = [F.weiss, F.gelb, F.hell, F.blau], stapel = kf.map(() => []), kisteP = kf.map((f) => paar(B.kiste, f));
  for (let i = 0; i < 9; i++) for (let j = 0; j < 3; j++) { const n = 1 + Math.floor(rng() * 3.4); for (let h = 0; h < n; h++) stapel[Math.floor(rng() ** 1.4 * 4)].push([O.hafen - 0.24 + i * 0.043 + (i > 4 ? 0.02 : 0), -9.62 + j * 0.5, 0.205 + h * 0.43]); }
  stapel.forEach((l, i) => l.length && trupp(kisteP[i], l, { lang: 1.2, ab: 90 }));

  /* ---------- Meer ---------- */
  const see = { vorne: N.WOGE, welle: 'float aW=atan(transformed.z,transformed.y), hW=wog(aW,transformed.x); transformed.yz*=(30.+hW)/length(transformed.yz);', kopf: N.WOGE };
  const meer = anpassen(new MeshStandardMaterial({ color: '#ffffff' }), { ...see, ...N.MEER });
  { const nt = klein ? 560 : 940, nx = klein ? 34 : 56, p = [], n = [], idx = []; for (let i = 0; i <= nt; i++) for (let j = 0; j <= nx; j++) { const t = -PI + klemme(i / nt, 1e-6, 1 - 1e-6) * 2 * PI, c = Math.cos(t), s = Math.sin(t); p.push(mix(...MEER, j / nx), R * c, R * s); n.push(0, c, s); if (i < nt && j < nx) { const a = i * (nx + 1) + j, b = a + nx + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); } }
    const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(p), 3)); g.setAttribute('normal', new BufferAttribute(new Float32Array(n), 3)); g.setIndex(idx); auf(g, meer).renderOrder = 1; }
  auf(N.welle(O.start, !klein), anpassen(new MeshStandardMaterial({ color: '#ffffff', side: DoubleSide }), { vorne: 'varying vec2 vArt;', welle: '\nvArt=uv;\n', kopf: 'varying vec2 vArt;', ...N.BRANDUNG }), true);

  /* ---------- Schiffe: 0 Hauptschiff, 1 im Hafen, 2 Vorderseite ---------- */
  const SCHIFFE = [[O.schiff, 1, 1], [O.hafen + 0.02, -2.9, 1], [0.24, 1.2, -1]]; SCHIFFE.forEach((s, i) => U.uSchiffe.value[i].set(s[0], s[1], i === 1 ? 0 : s[2])); // am Kai kein Kielwasser
  const ruempfe = trupp(paar(B.schiffsrumpf), 3, { lang: 13, ab: 420 }), ladung = kf.map(() => []), offen = [];
  SCHIFFE.forEach((_, s) => { for (let b = 0; b < 8; b++) for (let l = 0; l < 4; l++) for (let x = -2; x <= 2; x++) { if (Math.abs(x) === 2 && b > 6) continue; if (s !== 0 && l > 1 + (b * 7 + x + s) % 3) continue; if (s === 0 && l === 2 && x === -2 && (b === 4 || b === 5)) { if (b === 4) offen.push({ s, b: 4.5, l, x }); continue; } ladung[Math.floor(rng() ** 1.5 * 4)].push({ s, b, l, x }); } });
  const kisten = ladung.map((l, i) => ({ o: trupp(kisteP[i], l.length, { lang: 1.2, ab: 90 }), l })); const auflage = { o: trupp(paar(B.offenerContainer), 1, { lang: 2.4, ab: 0 }), l: offen }, fluegel = [1, -1].map((k) => schar(nimm(B.containerTuer(k)), 1));

  /* ---------- Luft ---------- */
  const FLUG = [[O.flug, 12.4, 5.3, 0, 0, 0], [O.start, 8.2, 5.6, 0.95, -0.34, -0.12], [0.05, 12.6, 4.4, PI, 0, 0], [2.4, 13, 4.2, 0, 0, 0]];
  const schale = anpassen(new MeshStandardMaterial({ vertexColors: true, map: tafel, side: DoubleSide }), { ...stoffig, farbe: 'if(uSchnitt>0. && abs(atan(vRad.z,vRad.y)-(' + (O.flug - 2 * PI).toFixed(4) + '))<.3){ vec2 q=abs(vec2(vLok.z-.1,vLok.y-.1))-vec2(3.55*uSchnitt,.3); float d=length(max(q,0.))+min(max(q.x,q.y),0.)-.14; if(vLok.x>0. && d<0.) discard; if(vLok.x>0. && d<.035) diffuseColor.rgb=vec3(.25,.28,.3); } if(!gl_FrontFacing) diffuseColor.rgb*=.62;' });
  const flieger = [trupp(paar(B.flugzeugRumpf), 4, { mat: schale, lang: 10, ab: 330 }), trupp(paar(B.flugzeugTeile), 4, { lang: 10, ab: 330 }), trupp(paar(B.flugzeugLadung), 1, { lang: 8, ab: 300 })];

  /* ---------- Trommel, Ständer, Studioboden ---------- */
  const geruest = new Group(); szene.add(geruest); const teil = (b, wo, mat = bauFest) => { const o = new Mesh(b.fertig(), mat); o.castShadow = o.receiveShadow = true; wo.add(o); return o; };
  { const s = new N.Bau(), scheiben = new Group(), hell = '#dfe1df'; rad.add(scheiben); rad.userData.scheiben = scheiben;
    for (const k of [-1, 1]) {
      const X = (l) => l.map(([x, r]) => [k * x, r]); s.stoff(0.9, 0).dreh(hell, X([[18.38, 28.95], [18.42, 28.8], [18.42, 27.5], [18.3, 27.35], [18.12, 27.3], [18.12, 23.9], [18.34, 23.8], [18.34, 22.3], [18.12, 22.2], [18.05, 12.4], [18.3, 12.25], [18.3, 10.9], [18.05, 10.75], [17.95, 6.1]]), klein ? 120 : 180);
      s.stoff(0.42, 0.55).dreh('#a3a9ab', X([[17.95, 6.1], [18.7, 5.9], [18.75, 5.7], [18.75, 3.6], [19.5, 3.3], [19.55, 3.1], [19.55, 1.9], [19.6, 0.01]]), 96).rolle('#8d9497', k * 20.4, 0, 0, 1.75, 2.6, 'x', 48);
      s.stoff(0.95, 0); for (let i = 0; i < 24; i++) { const a = (i + 0.5) / 24 * 2 * PI, b = (y, h) => s.box('#7f8280', k * 18.1, Math.cos(a) * y, Math.sin(a) * y, 0.06, h, 0.055, a, 0, 0); b(25.6, 3.4); if (i % 2) b(17.3, 9.8); b(8.4, 4.7); }
      for (let i = 0; i < 8; i++) { const a = (i + 0.25) / 8 * 2 * PI, y = Math.cos(a) * 17.2, z = Math.sin(a) * 17.2; s.stoff(0.5, 0.45).fase('#b3b8b9', k * 18.12, y, z, 0.24, 3.5, 2.4, 0.09, a, 0, 0).stoff(0.8, 0.1).fase('#5d6466', k * 18.2, y, z, 0.16, 2.9, 1.8, 0.05, a, 0, 0); s.stoff(0.4, 0.7).box('#c5cacb', k * 18.3, y, z, 0.1, 0.9, 0.14, a, 0, 0); }
      const bolzen = (r, n, g) => { for (let i = 0; i < n; i++) { const a = (i + 0.5) / n * 2 * PI; s.rolle('#7c8386', k * 18.5, Math.cos(a) * r, Math.sin(a) * r, g, 0.22, 'x', 6); } }; s.stoff(0.4, 0.8); bolzen(28.15, 96, 0.15); bolzen(23.05, 72, 0.17); bolzen(11.6, 36, 0.17); for (let i = 0; i < 18; i++) { const a = i / 18 * 2 * PI; s.rolle('#6f7679', k * 18.85, Math.cos(a) * 4.7, Math.sin(a) * 4.7, 0.26, 0.4, 'x', 6); }
    } s.stoff(0.9, 0).dreh('#b9bab6', [[-18, 29.1], [18, 29.1]], 96); teil(s, scheiben); }
  { const s = new N.Bau(), P = (a, b, t) => a.map((v, i) => mix(v, b[i], t)), g = '#9ba2a5';
    // Lagerbock: zwei Fachwerkbeine je Seite, Querriegel, Lagergehäuse, Fundamente mit Ankerbolzen
    const bein = (a, b, q0, q1, n) => { const E = [[-1, -1], [1, -1], [1, 1], [-1, 1]], pkt = (t, [i, j]) => { const c = P(a, b, t), w = mix(q0, q1, t); return [c[0] + i * w * 0.75, c[1], c[2] + j * w]; }; E.forEach((e, i) => { const f = E[(i + 1) % 4]; s.strebe(g, pkt(0, e), pkt(1, e), 0.34); for (let k = 0; k < n; k++) { const t0 = k / n, t1 = (k + 1) / n; s.strebe(g, pkt(t0, k % 2 ? e : f), pkt(t1, k % 2 ? f : e), 0.17); s.strebe(g, pkt(t1, e), pkt(t1, f), 0.17); } }); };
    for (const k of [-1, 1]) { const x = k * 21.2; s.stoff(0.45, 0.6); for (const z of [-1, 1]) { bein([x, -1.4, z * 1.6], [x + k * 1.6, -33, z * 13.5], 0.75, 1.35, 9); } for (const t of [0.42, 0.74]) { const y = mix(-1.4, -33, t), z = mix(1.6, 13.5, t), X = x + k * 1.6 * t; s.strebe(g, [X, y, -z], [X, y, z], 0.5, 0.4); s.strebe(g, [X, y - 1.1, -z], [X, y - 1.1, z], 0.3); for (let i = 0; i < 8; i++) s.strebe(g, [X, y - (i % 2) * 1.1, mix(-z, z, i / 8)], [X, y - ((i + 1) % 2) * 1.1, mix(-z, z, (i + 1) / 8)], 0.16); }
      s.stoff(0.5, 0.4).fase('#8b9295', x, -1.2, 0, 2.6, 2.2, 5.6, 0.12).rolle('#a9afb1', x, 0, 0, 2.5, 2.2, 'x', 40).rolle('#6c7477', x + k * 1.2, 0, 0, 1.5, 0.3, 'x', 32); s.stoff(0.4, 0.8); for (let i = 0; i < 10; i++) s.rolle('#6c7477', x + k * 1.16, Math.cos(i * 0.628) * 2, Math.sin(i * 0.628) * 2, 0.17, 0.24, 'x', 6);
      for (const z of [-1, 1]) { const Z = z * 13.7, X = x + k * 1.7; s.stoff(0.93, 0).fase('#b9bab6', X, -34.15, Z, 6.4, 1.3, 7, 0.14).fase('#c2c3bf', X, -33.3, Z, 4.6, 0.7, 4.8, 0.1); s.stoff(0.45, 0.6).fase(g, X, -32.9, Z, 3.4, 0.16, 3.9, 0.04); for (const i of [-1.35, 1.35]) for (const j of [-1.6, 0, 1.6]) s.rolle('#6c7477', X + i, -32.75, Z + j, 0.16, 0.36, 'y', 6); } }
    teil(s, geruest);
    const b = new Mesh(new PlaneGeometry(700, 700), new ShadowMaterial({ opacity: 0.3, color: '#22333f' })); b.rotation.x = -PI / 2; b.position.y = -34.8; b.receiveShadow = true; geruest.add(b);
    const k = new Mesh(new PlaneGeometry(110, 110), new ShaderMaterial({ transparent: true, depthWrite: false, vertexShader: 'varying vec2 p; void main(){ p=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'varying vec2 p; void main(){ vec2 q=vec2(max(abs(p.x)-14.,0.)/11.,p.y/13.); gl_FragColor=vec4(.05,.08,.11,.46*exp(-dot(q,q))+.10*exp(-dot(p,p)/900.)); }' })); k.rotation.x = -PI / 2; k.position.y = -34.78; geruest.add(k); }

  /* ---------- Bewegung ---------- */
  const setz = (o, i, ...a) => o.setMatrixAt(i, lage(...a)), dueseA = new Vector3();
  function bewege(T, z) {
    for (const v of verkehr) v.p.forEach((p, i) => { const t = p.t + p.s * z * v.tempo * 0.55, q = (t % (2 * PI)); setz(v.o, i, w0(q), strasseX(q) + p.s * -v.spur, 0.215, richtung(q, p.s)); });
    const auf2 = klemme((T - 1.45) / 0.55) * (1 - klemme((T - 2.6) / 0.4)); setz(dach, 0, O.lager, -13.65, 2.62 + weich(auf2) * 2.1, 0, 0, weich(auf2) * 0.05);
    krane.forEach((d, i) => { const f = (z * 0.09 + i * 0.37) % 1, x = -6.7 + mix(-1.6, 4.2, weich(klemme(Math.sin(f * 2 * PI) * 0.75 + 0.5))), l = mix(0.7, 2.5, weich(klemme(-Math.cos(f * 4 * PI) * 0.5 + 0.5))); setz(katzen, i, O.hafen + d, x, 4.85); setz(seile, i, O.hafen + d, x, 4.7, 0, 0, 0, 1, l); setz(last, i, O.hafen + d, x, 4.7 - l - 0.48); setz(gehaenge, i, O.hafen + d, x, 4.7 - l - 0.48); }); seile.instanceMatrix.needsUpdate = true;
    const hub = weich(klemme((T - 4.4) / 0.6)) * (1 - weich(klemme((T - 5.5) / 0.4))), wiege = SCHIFFE.map((s, i) => [Math.sin(z * 0.8 + i) * 0.05, i === 1 ? 0 : Math.sin(z * 0.6 + i) * 0.018, i === 1 ? 0 : Math.sin(z * 0.5 + i * 2) * 0.02]);
    SCHIFFE.forEach((s, i) => setz(ruempfe, i, s[0], s[1], wiege[i][0] - 0.05, s[2] < 0 ? PI : 0, wiege[i][1], wiege[i][2]));
    const lade = (c) => { const s = SCHIFFE[c.s], w = wiege[c.s], eins = c.s === 0, h = eins ? hub * c.l * 1.25 : 0, v = eins ? hub * Math.sin(z * 0.7 + c.l) * 0.05 : 0; lage(s[0], s[1], w[0] - 0.05, s[2] < 0 ? PI : 0, w[1], w[2]); return I.multiply(J.makeTranslation(c.x * 0.465, 0.95 + c.l * 0.435 + h + v, -3.55 + c.b * 1.21)); };
    for (const k of kisten) k.l.forEach((c, i) => k.o.setMatrixAt(i, lade(c)));
    // Der blaue 40-Fuß-Container: im Stapel zu, in der gehobenen Lage rückt er heraus und klappt die Längsseite auf
    { const nah = T > 2.7 && T < 6.8, tuer = weich(klemme((hub - 0.45) / 0.55)); auflage.o.ab = nah ? 0 : 1e9; lade(offen[0]); I.multiply(J.makeTranslation(-1.5 * weich(klemme(hub * 1.4)), 0.3 * hub, 0)).multiply(K.makeRotationY(PI)); auflage.o.setMatrixAt(0, I); const A = I.clone(); fluegel.forEach((f, i) => { const k = i ? -1 : 1; f.visible = nah; f.setMatrixAt(0, I.copy(A).multiply(J.makeTranslation(0.226, 0, k * 1.163)).multiply(K.makeRotationY(-k * tuer * (i ? 2.95 : 2.1)))); f.instanceMatrix.needsUpdate = true; }); }
    const steig = klemme((T - 5.5) / 1.1); FLUG.forEach((f, i) => { const a = [...f]; a[2] += Math.sin(z * 0.6 + i) * 0.1; if (i === 1) { a[0] += (steig - 0.45) * 0.16; a[1] += (steig - 0.45) * 4; a[2] += (steig - 0.45) * 4.4; } if (i === 3) a[0] += z * 0.02; for (const o of flieger.slice(0, i ? 2 : 3)) setz(o, i, ...a); nb.wolke.uFlug.value[i].set(a[1], a[2], w0(a[0]) * R, a[3]);
      if (i === 1) for (const k of [0, 1]) { dueseA.set(k ? 1.75 : -1.75, -0.62, 0.1).applyMatrix4(I); nb.wolke.uFahneA.value[k].set(dueseA.x, Math.hypot(dueseA.y, dueseA.z) - R, Math.atan2(dueseA.z, dueseA.y) * R); nb.wolke.uFahneB.value[k].set(8.7 + k * 0.7, 2.5, w0(O.start - 0.03 + k * 0.05) * R); } });
    U.uSchnitt.value = weich(klemme((T - 6.45) / 0.5)); flieger[2].visible = T > 6.2 && T < 7.9;
    nb.wolke.uFahne.value = stufe(5.35, 5.8, T) * (1 - stufe(6.35, 6.75, T)); nb.wolke.uHoch.value = nb.wolke.uFahne.value > 0 ? 8.6 : 5.2;
  }

  const HOCH = new Vector3(0, 1, 0), blick = new Vector3(), zeiger = { x: 0, y: 0, zx: 0, zy: 0 }; let fokus = 30, unscharf = 0;
  const versatz = (x, y) => { const b = leinwand.clientWidth, h = leinwand.clientHeight; kamera.setViewOffset(b, h, -x * b, -y * h, b, h); };
  function kameraSetzen(T, z) {
    const h = hoch(), flach = !h && leinwand.clientHeight < 500, k = Math.min(KAPITEL.length - 1, Math.floor(T)), A = KAPITEL[k], C = KAPITEL[Math.min(KAPITEL.length - 1, k + 1)], t = weich(klemme((T - k - 0.34) / 0.66)), m = (n, i) => mix(A[n][i], C[n][i], t);
    const roll = weich(klemme((T - 7.42) / 0.52)); U.uRoll.value = roll;
    // Beim Ausrollen muss die Radstellung schon auf voller Umdrehung stehen
    const dt = k === 7 ? weich(klemme((T - 7.2) / 0.26)) : t; rad.rotation.x = -mix(A.t, C.t, dt) + (ruhig ? 0 : 0.012 * Math.sin(z * 0.22)) * (1 - klemme(T - 6.9)) - (T < 0.6 && !ruhig ? Math.sin(z * 0.12) * 0.1 * (1 - T / 0.6) : 0);
    // Kapitel 1: das Rad geht ein Stück mit dem vordersten Lkw mit, die Schärfe liegt auf ihm
    const dabei = klemme((T - 0.5) / 0.4) * klemme((1.7 - T) / 0.35), ph = held(z); rad.rotation.x -= dabei * TAKT * (0.83 * Math.sin(ph * 2 * PI) - 0.2 * Math.sin(ph * 4 * PI)) / PI; // fährt mit, gleitet dann zum nächsten zurück
    if (roll > 0) rad.rotation.x = 0;
    const s = rad.userData.scheiben; s.visible = roll < 0.05; geruest.visible = roll < 0.05 && (T < 1 || T > 7.3);
    kamera.position.set(m('ort', 0), R + m('ort', 1), m('ort', 2)); blick.set(m('blick', 0), R + m('blick', 1), m('blick', 2));
    // Zwischen den Nahaufnahmen etwas zurückfahren, damit man die Drehung sieht
    const fern = 1 + Math.sin(t * PI) * (k === 0 ? 0 : k === 4 ? 0.12 : 0.75), v = h ? 'vh' : 'vq'; let ab = m(v, 2) * fern; if (h) ab *= 1 + klemme((kamera.aspect - 0.47) * 1.2, 0, 0.16); if (flach) ab *= 1.12;
    kamera.position.sub(blick); if (ansicht) kamera.position.applyAxisAngle(HOCH, ansicht.dreh); kamera.position.multiplyScalar(ab * (ansicht?.weit ?? 1)).add(blick); if (k > 0) kamera.position.y += Math.sin(t * PI) * 1.5;
    zeiger.x += (zeiger.zx - zeiger.x) * 0.05; zeiger.y += (zeiger.zy - zeiger.y) * 0.05; const w = kamera.position.distanceTo(blick);
    if (!ruhig) { kamera.position.x += zeiger.x * w * 0.03 + Math.sin(z * 0.25) * w * 0.006; kamera.position.y -= zeiger.y * w * 0.02; }
    kamera.fov = mix(A.fov, C.fov, t); if (ansicht?.x !== undefined) versatz(ansicht.x, ansicht.y); else versatz(m(v, 0) + (flach && T < 7.6 ? 0.07 : 0), m(v, 1) + (h ? klemme((kamera.aspect - 0.47) * 0.6, 0, 0.1) : flach && T > 7.5 ? 0.09 : 0)); kamera.lookAt(blick); kamera.updateProjectionMatrix();
    nebel[0] = m('nebel', 0) * Math.max(1, ab); nebel[1] = m('nebel', 1) * Math.max(1, ab);
    const r = mix(A.r, C.r, t) * (h ? 1.05 : 1); sonne.target.position.copy(blick); sonne.position.set(blick.x + r * 0.95, blick.y + r * 1.7, blick.z + r * 0.8); const c = sonne.shadow.camera; c.left = c.bottom = -r * 1.2; c.right = c.top = r * 1.2; c.near = 1; c.far = r * 5; c.updateProjectionMatrix();
    fokus = w; if (dabei > 0) { const f = (p) => { const t = O.strasse + p * TAKT, d = t + rad.rotation.x; return welt3.set(strasseX(t) - 0.34, (R + 0.6) * Math.cos(d), (R + 0.6) * Math.sin(d) + 0.6).distanceTo(kamera.position); }, g = klemme(Math.abs(ph) * 2 - 0.72, 0, 0.28) / 0.28 * 0.5; fokus = mix(w, mix(f(ph), f(ph - Math.sign(ph || 1)), g), dabei); }
    unscharf = mix(A.tief, C.tief, t) * (1 - Math.sin(t * PI) * 0.5);
  }


  /* ---------- Nachbild ---------- */
  const nb = N.nachbild(gl, klein, T0, grund); nb.wolke.uSturm.value = O.start; nb.wolke.uRuhe.value = O.schiff; const zurSonne = new Vector3(), nebel = [60, 160];
  function groesse() { const b = leinwand.clientWidth, h = leinwand.clientHeight; gl.setPixelRatio(dichte); gl.setSize(b, h, false); nb.groesse(Math.round(b * dichte), Math.round(h * dichte)); kamera.aspect = b / h; }
  addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') { zeiger.zx = e.clientX / innerWidth * 2 - 1; zeiger.zy = e.clientY / innerHeight * 2 - 1; } }, { passive: true });
  groesse(); nb.vorab(szene, kamera); leinwand.addEventListener('webglcontextrestored', () => { T0.neu(); szene.environment = N.studio(gl); });
  let langsam = 0.016, bilder = 0, vorT = -1; const p3 = new Vector3();
  return {
    groesse,
    winkel: () => rad.rotation.x,
    zeichne(T, z, dt, drall = 0) {
      const flach = U.uRoll.value > 0; U.uZeit.value = z; kameraSetzen(T, z); rad.rotation.x += drall; sichten(T, flach || U.uRoll.value > 0); bewege(T, z); staffeln(T, U.uRoll.value > 0);
      // Steht die Seite still, reicht jedes zweite Bild ein neuer Schatten
      gl.shadowMap.autoUpdate = !dt || bilder < 4 || Math.abs(T - vorT) > 0.002 || bilder % 2 === 0; vorT = T;
      zurSonne.copy(sonne.position).sub(sonne.target.position).normalize(); szene.updateMatrixWorld(); nb.zeichne(szene, kamera, rad, { fokus, tief: unscharf, nebel, sonne: zurSonne, roll: U.uRoll.value, zeit: z, radius: klemme(fokus * 0.04, 0.45, 5) });
      if (++bilder > 40 && dt) { langsam = langsam * 0.95 + dt * 0.05; if (langsam > 0.023 && dichte > 0.85) { dichte = Math.max(0.85, dichte - 0.25); langsam = 0.016; groesse(); } }
    },
    // Mitte einer Bahn auf dem ausgerollten Streifen, für die Beschriftung am Schluss
    spur(x, z) { p3.set(x, R, z).project(kamera); return [(p3.x * 0.5 + 0.5) * leinwand.clientWidth, (-p3.y * 0.5 + 0.5) * leinwand.clientHeight]; },
    info: gl.info, messe() { gl.setRenderTarget(nb.ziel); gl.render(szene, kamera); const r = { ...gl.info.render }; gl.setRenderTarget(null); return r; },
  };
}

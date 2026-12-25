/*
 * Die Ausstellungshalle in Echtzeit. Licht und Schatten sind vorgerechnet (quelle/halle/), hier wird nur gezeichnet:
 * ein Durchgang gespiegelt für den Boden, einer für das Bild. Gezeichnet wird nur, wenn sich etwas geändert hat.
 */
import * as T from '../vendor/three-halle-r188.min.js';
import { BILDMASS, ANSCHNITT, KASTEN, FREI, PLATZ, LETTERN, kameraBei } from './hallenweg.js?v=7';
import { ECKE as LETTER_ECKE, STOFF as LETTER_STOFF, lies as liesLettern, baueLettern } from './lettern.js?v=7';

const ORT = new URL('../halle/', import.meta.url), VER = new URL(import.meta.url).search;
const klemme = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const weich = (x) => x * x * (3 - 2 * x);

/* ---------- Schattierer ---------- */
const KOPF = `precision highp float; precision highp int;
uniform float uSpiegel, uMaxE, uMaxK; uniform vec3 uAuge, uTag;   // uTag: Licht der Halle, 1 = Tag, bei der GARTEN wird es kurz Abend
layout(location = 0) out vec4 aus;
vec3 film(vec3 x) {                                   // Filmkurve nach Hill, hält warmes Licht warm
  x *= BELICHTUNG;
  const mat3 a = mat3(.59719,.076,.0284, .35458,.90834,.13383, .04823,.01566,.83777), b = mat3(1.60475,-.10208,-.00327, -.53108,1.10813,-.07276, -.07367,-.00605,1.07602);
  x = a * x; x = (x * (x + .0245786) - .000090537) / (x * (.983729 * x + .432951) + .238081); x = clamp(b * x, 0., 1.);
  return mix(x * 12.92, 1.055 * pow(max(x, vec3(1e-5)), vec3(1. / 2.4)) - .055, step(.0031308, x));
}
float korn(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))) - .5; }
void schreibe(vec3 f, float y) {
  if (uSpiegel > .5) aus = vec4(sqrt(clamp(f / 4., 0., 1.)), clamp(y / 4., 0., 1.));
  else aus = vec4(film(f) + korn(gl_FragCoord.xy) / 255., 1.);
}`;
const ECKE = `precision highp float;
in vec4 position; in vec2 aN; in vec2 aUv; in vec4 aTon; in vec4 aLicht;
uniform mat4 modelMatrix, viewMatrix, projectionMatrix; uniform vec3 uMin, uSpanne; uniform vec4 uDreh; uniform float uMaxE;
out vec3 vP; out vec3 vN; out vec2 vUv; out vec4 vTon; out vec4 vLicht;
vec3 oct(vec2 e) { vec3 n = vec3(e, 1. - abs(e.x) - abs(e.y)); if (n.z < 0.) n.xy = (1. - abs(n.yx)) * vec2(n.x >= 0. ? 1. : -1., n.y >= 0. ? 1. : -1.); return normalize(n); }
void main() {
  vec3 p = position.xyz * uSpanne + uMin, n = oct(aN);
  if (uDreh.w > .5) { float c = cos(uDreh.z), s = sin(uDreh.z); mat2 r = mat2(c, -s, s, c); p.xz = uDreh.xy + r * (p.xz - uDreh.xy); n.xz = r * n.xz; }
  vP = p; vN = n; vUv = vec2(aUv.x * 5. - 1., aUv.y); vTon = vec4(aTon.rgb * aTon.rgb * 1.4, aTon.a); vLicht = aLicht;
  gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(p, 1.);
}`;
const DING = `${KOPF}
in vec3 vP; in vec3 vN; in vec2 vUv; in vec4 vTon; in vec4 vLicht; uniform sampler2D uHolz; uniform float uStrahler; uniform float uRot;
void main() {
  vec3 l = vLicht.rgb * vLicht.rgb * uMaxE;
  if (uStrahler > .5) l = l * mix(vec3(1.), uTag, .4) + vLicht.a * vLicht.a * uRot * (vTon.a > .9 ? vec3(.3, .043, .002) : vec3(1.05, .24, .075));   // INFRAROT: vierter Wert ist der Schein der Strahler
  else l *= mix(vec3(1.), uTag, vLicht.a);
  if (vTon.a > .9) { schreibe(l, vP.y); return; }
  vec3 f = vTon.rgb; if (vTon.a > .3) f *= texture(uHolz, vUv).rgb;
  vec3 V = normalize(uAuge - vP), N = normalize(vN), R = reflect(-V, N); float nv = clamp(abs(dot(N, V)), 0., 1.);
  float fr = .035 + .5 * pow(1. - nv, 5.), hell = dot(l, vec3(.3, .55, .15));
  vec3 um = mix(vec3(.42, .39, .35), vec3(.95, .94, .92), smoothstep(-.4, .7, R.y)) * min(1., hell * 1.1);
  schreibe(l * f * (1. - fr) + um * fr, vP.y);
}`;
/* Halle als Kasten: Was sieht ein Strahl, der von P in Richtung R geht? */
const RAUM = `uniform float uFenster; uniform sampler2D uKarten; uniform vec4 uKDecke, uKLinks, uKRechts, uKBoden; uniform vec4 uHalle; // xl xr za ze
vec3 karte(vec4 k, vec2 q, bool dreh) { q = clamp(q, .002, .998); if (dreh) q = q.yx; vec3 c = texture(uKarten, k.xy + q * k.zw).rgb; return c * c * uMaxK * mix(vec3(1.), uTag, texture(uKarten, k.xy + q * k.zw + vec2(0., .5)).r); }
vec3 raum(vec3 P, vec3 R) {
  vec3 i = 1. / (sign(R) * max(abs(R), vec3(1e-4)));
  float tx = ((R.x > 0. ? uHalle.y : uHalle.x) - P.x) * i.x, ty = ((R.y > 0. ? 4.2 : 0.) - P.y) * i.y, tz = ((R.z > 0. ? uHalle.z : uHalle.w) - P.z) * i.z;
  float L = uHalle.z - uHalle.w, B = uHalle.y - uHalle.x; vec3 f;
  if (ty < tx && ty < tz) {
    vec3 q = P + R * ty; if (R.y < 0.) return karte(uKBoden, vec2((q.x - uHalle.x) / B, (uHalle.z - q.z) / L), true) * .5;
    f = karte(uKDecke, vec2((q.x - uHalle.x) / B, (q.z - uHalle.w) / L), true) * .77;
    q = P + R * (3.81 - P.y) * i.y; float z = mod(uHalle.z - 1.2 - q.z + 1.3, 2.6) - 1.3, w = .012 + fwidth(q.x) * .8;
    float s = smoothstep(.03 + w, .03 - w * .3, abs(abs(q.x) - 1.15)) * smoothstep(.76, .7, abs(z)) * min(1., .06 / (fwidth(q.x) + .001)); return f + vec3(5.6, 5.3, 4.8) * uTag * s;
  }
  if (tx < tz) {
    vec3 q = P + R * tx;
    if (R.x < 0.) return karte(uKLinks, vec2((uHalle.z - q.z) / L, q.y / 4.2), false) * .79;
    f = karte(uKRechts, vec2((q.z - uHalle.w) / L, min(q.y / 2.96, 1.)), false) * .79; float z = abs(mod(q.z - uHalle.w, 3.4) - 1.7);
    return mix(f, vec3(3.3, 3.5, 3.7) * uFenster * uTag * uTag * uTag, smoothstep(2.96, 3., q.y) * smoothstep(3.88, 3.84, q.y) * smoothstep(1.47, 1.43, z) * smoothstep(.02, .05, z));
  }
  return (R.z < 0. ? vec3(.62, .62, .6) : vec3(.5, .49, .47)) * uTag;
}`;
const GLAS = `${KOPF} ${RAUM}
in vec3 vP; in vec3 vN; in vec4 vTon; uniform float uKlar, uDampf, uHauch;
float wn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); vec4 h = fract(sin(vec4(dot(i, vec2(41.3, 289.1)), dot(i + vec2(1., 0.), vec2(41.3, 289.1)), dot(i + vec2(0., 1.), vec2(41.3, 289.1)), dot(i + 1., vec2(41.3, 289.1)))) * 43758.5); return mix(mix(h.x, h.y, f.x), mix(h.z, h.w, f.x), f.y); }
void main() {
  vec3 V = normalize(uAuge - vP), N = normalize(vN); if (dot(N, V) < 0.) N = -N; float nv = dot(N, V);
  if (vTon.r < .8) { aus = vec4(film(vec3(.2, .26, .24)) * .55, .55); return; }        // Schnittkante der Scheibe
  float fr = 0.04 + .55 * pow(1. - nv, 5.); vec3 r = film(raum(vP, reflect(-V, N)) * fr * 1.15) * uKlar;
  float a = (.03 + .5 * fr) * uKlar, d = uDampf * (1. - .35 * smoothstep(1.9, 3.3, vP.y));                 // beschlagen wie die Tür nach dem Aufguss
  vec3 farbe = vec3(.885, .872, .85);
  if (uHauch > 0.) {                                                                    // BIO: die Scheibe ist beschlagen und klart von unten auf
    float w = wn(vP.zy * vec2(1.6, 2.4)) * .6 + wn(vP.zy * vec2(6., 7.)) * .28 + wn(vP.zy * 24.) * .12;
    d = smoothstep(-.4, .4, vP.y - 2.5 + uHauch * 2.9 + (w - .5) * .9) * (.52 + .36 * w); farbe = vec3(.86, .74, .6);
  }
  aus = vec4(r * (1. - d) + farbe * d, a + d * (1. - a));
}`;
const FLAECHE = `precision highp float;
in vec3 position; in vec2 uv; in vec2 uv1; uniform mat4 modelMatrix, viewMatrix, projectionMatrix; out vec3 vP; out vec2 vK; out vec2 vL;
void main() { vP = position; vK = uv; vL = uv1; gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.); }`;
const PUTZ = `${KOPF}
in vec3 vP; in vec2 vK; in vec2 vL; uniform sampler2D uKarten, uBeton; uniform vec3 uTon; uniform float uDecke, uRot;
vec3 kartenlicht(vec2 k) { vec3 c = texture(uKarten, k).rgb, n = texture(uKarten, k + vec2(0., .5)).rgb; return c * c * uMaxK * mix(vec3(1.), uTag, n.r) + n.g * n.g * uRot * vec3(1.05, .24, .075); }
void main() {
  vec3 l = kartenlicht(vK); vec2 q = uDecke > .5 ? vP.xz : vec2(vP.z, vP.y);
  float n = texture(uBeton, q * .55).r - .5; vec3 f = uTon * (1. + n * .1);
  if (uDecke > .5) { vec2 g = vec2(1.75, 1.7), a = abs(fract(vec2(vP.x + 3.4, vP.z) / g) - .5) * g, w = fwidth(vP.xz) + .002; vec2 s = 1. - smoothstep(vec2(.004), vec2(.004) + w, g * .5 - a); f *= 1. - .34 * max(s.x * min(1., .012 / w.x), s.y * min(1., .012 / w.y)); }
  schreibe(l * f, vP.y);
}`;
const BODEN = `${KOPF}
in vec3 vP; in vec2 vK; in vec2 vL; uniform sampler2D uKarten, uBeton, uBild; uniform vec3 uTon; uniform vec2 uAufl; uniform float uGlanz, uSteht; uniform vec2 uZeile; uniform float uRot;
vec3 kartenlicht(vec2 k) { vec3 c = texture(uKarten, k).rgb, n = texture(uKarten, k + vec2(0., .5)).rgb; return c * c * uMaxK * mix(vec3(1.), uTag, n.r) + n.g * n.g * uRot * vec3(1.05, .24, .075); }
vec4 sp(vec2 p, float l) { vec4 c = textureLod(uBild, p, l); return vec4(c.rgb * c.rgb * 4., c.a * 4.); }
void main() {
  vec3 l = kartenlicht(vK);
  vec2 b1 = texture(uBeton, vP.xz / 4.6).rg, b2 = texture(uBeton, vP.zx / 11.7 + .37).rg; float n = (b1.x - .5) + .9 * (b2.x - .5);
  vec3 f = uTon * (1. + 1.25 * n) * mix(vec3(1.02, 1., .97), vec3(.985, 1., 1.02), b2.x);
  vec2 g = vec2(4.375, 4.25), a = abs(fract(vec2(vP.x + 3.4, vP.z - 13.) / g) - .5) * g, w = fwidth(vP.xz); vec2 s = 1. - smoothstep(vec2(.003), vec2(.003) + w, g * .5 - a);
  f *= 1. - .5 * max(s.x * min(1., .01 / w.x), s.y * min(1., .01 / w.y));
  vec3 V = normalize(uAuge - vP); float nv = clamp(V.y, 0., 1.), d = length(uAuge - vP); vec2 p = gl_FragCoord.xy / uAufl;
  float h = sp(p, 3.).a, r = clamp(h * 1.5 / (nv * d * .28 + .55), .25, 1.7);        // je höher das Ding, desto weicher sein Spiegelbild
  float lod = 1.1 + r * 1.9, k = r * .011; vec3 c = vec3(0.); float su = 0., dr = korn(gl_FragCoord.xy) * 1.4;
  for (int i = -3; i <= 3; i++) { float t = (float(i) + dr * .7) / 3., q = exp(-t * t * 1.6); c += q * sp(p + vec2(t * k * .35 * (uAufl.y / uAufl.x), t * k * 1.5), lod).rgb; su += q; }
  float fr = (.10 + .7 * pow(1. - nv, 3.)) * mix(.66, 1.2, b1.y) * uGlanz;
  if (uSteht > 0.) { float z = vP.z - (LETTERN); l *= 1. - uSteht * .55 * smoothstep(uZeile.x - .2, uZeile.x + .2, vP.x) * smoothstep(uZeile.y + .2, uZeile.y - .2, vP.x) * (.6 * exp(-z * z * 40.) + .4 * exp(-z * z * 5.)); }
  schreibe(l * f * (1. - fr * .6) + c / su * fr, 0.);
}`;

const DAMPFV = `precision highp float; in vec4 position; in vec2 uv; uniform mat4 viewMatrix, projectionMatrix; uniform vec3 uQuelle; uniform float uZeit; out vec2 vU; out float vA; out float vZ;
void main() { float s = position.w, t = fract(uZeit * (.05 + .03 * fract(s * 7.3)) + s), w = s * 43.; vec3 p = uQuelle + position.xyz * (.1 + t * .35); p.y += pow(t, .8) * .95; p.z += sin(w + t * 5.) * .14 * t + t * .75; p.x += t * .3;
  float g = .06 + t * .4; vec4 v = viewMatrix * vec4(p, 1.); float c = cos(w + t), q = sin(w + t); v.xy += mat2(c, q, -q, c) * (uv - .5) * g * 2.; vU = uv; vA = smoothstep(0., .035, t) * smoothstep(1., .45, t); vZ = w; gl_Position = projectionMatrix * v; }`;
const DAMPF = `precision highp float; in vec2 vU; in float vA; in float vZ; uniform float uStark; layout(location = 0) out vec4 aus;
float h(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); } float n(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1., 0.)), f.x), mix(h(i + vec2(0., 1.)), h(i + 1.), f.x), f.y); }
void main() { vec2 q = vU - .5; float r = length(q) * 2., w = n(vU * vec2(4., 2.6) + vZ) * .55 + n(vU * vec2(11., 6.) + vZ * 1.7) * .45, a = smoothstep(1., .25, r + (w - .5) * .9) * smoothstep(.25, .75, w) * vA * uStark * .3; aus = vec4(vec3(1., .94, .85) * a, a); }`;

/* ---------- Laden ---------- */
async function entpacke(antwort) {
  const roh = new Uint8Array(await antwort.arrayBuffer());
  if (roh[0] !== 0x1f) return roh.buffer; // Server hat schon entpackt
  return new Response(new Blob([roh]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
}
function lies(puffer, meta) {
  const n = meta.ecken, m = meta.indizes; let o = 0;
  const spalten = (Typ, breite, ziel, delta) => {
    const aus = new Typ(n * ziel);
    for (let s = 0; s < breite; s++) { const q = new Typ(puffer, o, n); o += q.byteLength; let v = 0; for (let i = 0; i < n; i++) { v = delta ? v + q[i] : q[i]; aus[i * ziel + s] = v; } }
    return aus;
  };
  const d = { p: spalten(Uint16Array, 3, 4, true), n: spalten(Int16Array, 2, 2), uv: spalten(Uint16Array, 2, 2, true), ton: spalten(Uint8Array, 4, 4, true), licht: spalten(Uint8Array, 4, 4, true) };
  if (o % 4) { puffer = puffer.slice(o); o = 0; }
  const q = new Int32Array(puffer, o, m), idx = new Uint32Array(m); let v = 0; for (let i = 0; i < m; i++) idx[i] = v += q[i];
  d.idx = idx; return d;
}
const bild = async (name) => createImageBitmap(await (await fetch(new URL(name + VER, ORT))).blob(), { colorSpaceConversion: 'none', premultiplyAlpha: 'none' });
const warte = () => new Promise((f) => setTimeout(f));

export async function baueHalle(flaeche, { sparsam = false, dichte = 0 } = {}) {
  if (typeof DecompressionStream === 'undefined') throw new Error('Browser zu alt für die Halle');
  const [meta, puffer, holz, licht, beton, lettern] = await Promise.all([fetch(new URL('halle.json' + VER, ORT)).then((r) => r.json()), fetch(new URL('halle.bin' + VER, ORT)).then(entpacke), bild('holz.webp'), bild('licht.webp'), bild('beton.webp'), fetch(new URL('lettern.bin' + VER, ORT)).then(entpacke)]);
  await warte();
  const d = lies(puffer, meta); await warte();

  const r = new T.WebGLRenderer({ canvas: flaeche, antialias: true, alpha: true, powerPreference: 'high-performance', stencil: false });
  r.outputColorSpace = T.LinearSRGBColorSpace; r.autoClear = false; r.setClearColor(0xb9b4ad, 1); r.info.autoReset = false;
  const textur = (b, { srgb = false, mip = true, wdh = true } = {}) => { const t = new T.Texture(b); t.flipY = false; t.colorSpace = srgb ? T.SRGBColorSpace : ''; t.generateMipmaps = mip; t.minFilter = mip ? T.LinearMipmapLinearFilter : T.LinearFilter; t.wrapS = wdh ? T.RepeatWrapping : T.ClampToEdgeWrapping; t.wrapT = wdh ? T.RepeatWrapping : T.ClampToEdgeWrapping; t.anisotropy = mip ? (sparsam ? 4 : 8) : 1; t.needsUpdate = true; return t; };
  const tHolz = textur(holz, { srgb: true }), tLicht = textur(licht, { mip: false, wdh: false }), tBeton = textur(beton);

  const { xl, xr, za, ze, h: H } = meta.halle, k4 = (n) => ({ value: new T.Vector4(...meta.flaechen[n].uv) });
  const u = {
    uSpiegel: { value: 0 }, uTag: { value: new T.Vector3(1, 1, 1) }, uRot: { value: 0 }, uMaxE: { value: meta.maxE }, uMaxK: { value: meta.maxK }, uAuge: { value: new T.Vector3() }, uHolz: { value: tHolz }, uKarten: { value: tLicht }, uBeton: { value: tBeton },
    uMin: { value: new T.Vector3(...meta.min) }, uSpanne: { value: new T.Vector3(...meta.max.map((x, i) => x - meta.min[i])) }, uHalle: { value: new T.Vector4(xl, xr, za, ze) },
    uKDecke: k4('decke'), uKLinks: k4('links'), uKRechts: k4('rechts'), uKBoden: k4('boden'), uBild: { value: null }, uAufl: { value: new T.Vector2(1, 1) },
  };
  const stoff = (v, f, eigene = {}, werte = {}) => new T.RawShaderMaterial({ glslVersion: T.GLSL3, vertexShader: v, fragmentShader: f.replaceAll('BELICHTUNG', '1.8').replaceAll('LETTERN', (LETTERN + 0.06).toFixed(3)), uniforms: { ...u, uDreh: { value: new T.Vector4() }, uStrahler: { value: 0 }, uHauch: { value: 0 }, ...eigene }, ...werte });

  /* Teile: alle teilen sich die Eckdaten, jedes hat seinen Ausschnitt der Dreiecke */
  const szene = new T.Scene(), spiegel = new T.Scene(), attr = { position: new T.BufferAttribute(d.p, 4, true), aN: new T.BufferAttribute(d.n, 2, true), aUv: new T.BufferAttribute(d.uv, 2, true), aTon: new T.BufferAttribute(d.ton, 4, true), aLicht: new T.BufferAttribute(d.licht, 4, true) };
  // Werkstatt: vom Gang aus nur durch die Glaswand zu sehen, sonst gar nicht zeichnen. Kleinteile spiegeln sich erst aus der Nähe
  const hinten = [], hintenSp = [], mSicht = new T.Matrix4(), eck = new T.Vector4();
  const glasImBild = (s) => { const aus = [0, 0, 0, 0, 0]; for (const x of [xl, xr]) for (const y of [0, 3.45 * s]) { eck.set(x, y, ze, 1).applyMatrix4(mSicht); aus[0] += eck.x < -eck.w; aus[1] += eck.x > eck.w; aus[2] += eck.y < -eck.w; aus[3] += eck.y > eck.w; aus[4] += eck.w < 0; } return !aus.includes(4); };
  const tueren = {}, eigen = {}, sp = u.uSpanne.value, mi = u.uMin.value;
  const ding = stoff(ECKE, DING), scheibe = stoff(ECKE, GLAS, { uKlar: { value: 1 }, uDampf: { value: 0 }, uFenster: { value: 1 } }, { transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor, premultipliedAlpha: true });
  const glaswand = stoff(ECKE, GLAS, { uKlar: { value: 1 }, uDampf: { value: 0 }, uFenster: { value: 0.3 } }, { transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor, premultipliedAlpha: true });
  for (const t of meta.teile) {
    const g = new T.BufferGeometry(); for (const [n, a] of Object.entries(attr)) g.setAttribute(n, a);
    const idx = d.idx.subarray(t.iab, t.iab + t.dreiecke * 3); g.setIndex(new T.BufferAttribute(idx.map((x) => x + t.ab), 1));
    const a = [1e9, 1e9, 1e9], b = [-1e9, -1e9, -1e9];
    for (let i = t.ab; i < t.ab + t.ecken; i++) for (let k = 0; k < 3; k++) { const x = d.p[i * 4 + k]; if (x < a[k]) a[k] = x; if (x > b[k]) b[k] = x; }
    const w = (v) => new T.Vector3(...v).divideScalar(65535).multiply(sp).add(mi), p0 = w(a), p1 = w(b); g.boundingSphere = new T.Sphere(p0.clone().add(p1).multiplyScalar(0.5), p0.distanceTo(p1) / 2 + 0.9 * t.name.includes('tuer'));
    const glas = t.name.endsWith('-glas'), tuer = t.name.match(/^(\w+)-tuer/)?.[1];
    let m = glas ? (t.name.startsWith('glaswand') ? glaswand : scheibe) : ding;
    if (tuer || t.name.startsWith('infrarot') || t.name === 'bio-glas') { m = m.clone(); Object.assign(m.uniforms, u); m.uniforms.uStrahler.value = +t.name.startsWith('infrarot'); eigen[t.name] = m; }
    if (tuer) { m.uniforms.uDreh = (tueren[tuer] ??= { value: new T.Vector4(meta.pivots[tuer].x, meta.pivots[tuer].z, 0, 1) }); }
    const o = new T.Mesh(g, m); o.matrixAutoUpdate = false; o.renderOrder = glas ? 5 : 0; szene.add(o);
    if (!glas) { const s = new T.Mesh(g, m); s.scale.y = -1; s.updateMatrix(); s.matrixAutoUpdate = false; spiegel.add(s); if (t.name.startsWith('werkstatt')) hintenSp.push(s); s.name = t.name; }
    if (t.name.startsWith('werkstatt')) hinten.push(o);
  }
  /* Holzlettern am Ende des Gangs: ein Netz, je Buchstabe eine eigene Lage. Hoch- und Querformat haben einen eigenen Satz, gebaut wird er erst bei Bedarf */
  const buchstaben = liesLettern(lettern), saetze = {}, uSteht = { value: 0 }, uZeile = { value: new T.Vector2() }; let schrift, oSchrift, sSchrift;
  function setze(l) {
    if (schrift === saetze[l] && schrift) return;
    if (schrift) oSchrift.visible = sSchrift.visible = false;
    if (!saetze[l]) {
      const satz = (saetze[l] = baueLettern(buchstaben, l)), m = stoff(LETTER_ECKE.replace('ANZAHL', satz.lagen.length), KOPF + LETTER_STOFF, { uLage: { value: satz.lagen } });
      satz.o = new T.Mesh(satz.geometrie, m); satz.s = new T.Mesh(satz.geometrie, m); satz.s.scale.y = -1; satz.s.updateMatrix(); satz.s.matrixAutoUpdate = false; satz.o.frustumCulled = satz.s.frustumCulled = false; szene.add(satz.o); spiegel.add(satz.s);
    }
    schrift = saetze[l]; oSchrift = schrift.o; sSchrift = schrift.s; uZeile.value.set(schrift.von, schrift.bis);
  }
  /* Boden, Wände, Decke mit Lichtkarte */
  const boeden = [];
  for (const [name, f] of Object.entries(meta.flaechen)) {
    const O = new T.Vector3(...f.o), U = new T.Vector3(...f.u), V = new T.Vector3(...f.v), g = new T.BufferGeometry(), po = [], uv = [], u1 = [];
    for (const [a, b] of [[0, 0], [1, 0], [1, 1], [0, 1]]) { po.push(...O.clone().addScaledVector(U, a).addScaledVector(V, b).toArray()); const [x, y] = f.dreh ? [b, a] : [a, b]; uv.push(f.uv[0] + x * f.uv[2], f.uv[1] + y * f.uv[3]); u1.push(a, b); }
    g.setAttribute('position', new T.BufferAttribute(new Float32Array(po), 3)); g.setAttribute('uv', new T.BufferAttribute(new Float32Array(uv), 2)); g.setAttribute('uv1', new T.BufferAttribute(new Float32Array(u1), 2)); g.setIndex([0, 1, 2, 0, 2, 3]);
    const bo = name.includes('boden'), m = stoff(FLAECHE, bo ? BODEN : PUTZ, { uTon: { value: new T.Vector3(...f.ton) }, uDecke: { value: +(name === 'decke') }, uGlanz: { value: name === 'boden' ? 1 : 0.45 }, uSteht: name === 'boden' ? uSteht : { value: 0 }, uZeile });
    const o = new T.Mesh(g, m); o.frustumCulled = false; szene.add(o);
    if (bo) boeden.push(o); else { const s = new T.Mesh(g, m); s.scale.y = -1; s.updateMatrix(); s.frustumCulled = false; spiegel.add(s); }
  }

  /* Dampf in der BIO: steigt über dem Verdampfer auf und bleibt in der Kabine */
  const uD = { uQuelle: { value: new T.Vector3(2.61, 0.88, PLATZ.bio - 0.69) }, uZeit: { value: 0 }, uStark: { value: 0 } }; let dampf;
  { const n = sparsam ? 22 : 34, po = [], uv = [], ix = []; for (let i = 0; i < n; i++) { const q = (k) => (Math.sin(i * 91.7 + k * 13.1) * 9301.3) % 1; for (const [a, b] of [[0, 0], [1, 0], [1, 1], [0, 1]]) { po.push(q(1) * 0.7, q(2) * 0.2, q(3) * 0.7, i / n); uv.push(a, b); } ix.push(...[0, 1, 2, 0, 2, 3].map((x) => x + i * 4)); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(po), 4)); g.setAttribute('uv', new T.BufferAttribute(new Float32Array(uv), 2)); g.setIndex(ix);
    dampf = new T.Mesh(g, stoff(DAMPFV, DAMPF, uD, { transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor, premultipliedAlpha: true })); dampf.frustumCulled = false; dampf.renderOrder = 4; szene.add(dampf); }

  const kamera = new T.PerspectiveCamera(50, 1, 0.08, 70); kamera.matrixAutoUpdate = true;
  const zielbild = () => new T.WebGLRenderTarget(4, 4, { minFilter: T.LinearMipmapLinearFilter, magFilter: T.LinearFilter, generateMipmaps: true, depthBuffer: true });
  const rSpiegel = zielbild();

  let b = 1, h = 1, dpr = 1, dicht = 1, lage = 'quer';
  const zustand = { u: 0, frei: null, zeit: 0 }; // frei: Platz neben der Karte je Station, sonst gelten die Werte der Standbilder
  function groesse(faktor = dicht) {
    dicht = faktor; b = flaeche.clientWidth || 1; h = flaeche.clientHeight || 1; lage = b / h < 1 ? 'hoch' : 'quer'; setze(lage);
    dpr = dichte || Math.max(1, Math.min(devicePixelRatio, 1.75) * dicht); r.setPixelRatio(dpr); r.setSize(b, h, false);
    const s = sparsam ? 0.42 : 0.5; rSpiegel.setSize(Math.round(b * dpr * s), Math.round(h * dpr * s));
  }
  function stelle() {
    const uu = zustand.u; let k = kameraBei(uu, lage);
    if (zustand.kamera) k = zustand.kamera;
    const [x, y, z, blick, weite, sx, sy] = k, B = BILDMASS[lage], [ax, ay] = ANSCHNITT[lage], th = lage === 'quer' ? weite : weite * B, tv = lage === 'quer' ? weite / B : weite, a = b / h;
    let hx = a > B ? th : tv * a, hy = a > B ? th / a : tv, cx = (2 * ax - 1) * (th - hx) - sx * th, cy = (1 - 2 * ay) * (tv - hy) - sy * tv; const n = kamera.near;
    // Ausschnitt so legen, dass die Kabine (oder die Schrift) ganz in den freien Platz neben der Karte passt
    const bl = (blick * Math.PI) / 180, vx = Math.sin(bl), vz = -Math.cos(bl);
    if (!zustand.kamera) for (const [name, fuer] of Object.entries(KASTEN)) {
      const q = { ...fuer, ...fuer[lage] };
      const w = weich(klemme(1 - Math.max((q.von - uu) / q.davor, (uu - q.bis) / q.danach, 0))); if (!w) continue;
      let x0 = 9, x1 = -9, y0 = 9, y1 = -9;
      for (const X of q.x) for (const Y of q.y) for (const Z of q.z) { const dx = X - x, dz = Z - z, t = Math.max(0.3, dx * vx + dz * vz), s = (dx * -vz + dz * vx) / t, h = (Y - y) / t; x0 = Math.min(x0, s); x1 = Math.max(x1, s); y0 = Math.min(y0, h); y1 = Math.max(y1, h); }
      const [li, ob, re, un] = zustand.frei?.[name] ?? FREI[lage][name], HX = Math.max((x1 - x0) / 2 / (re - li), (a * (y1 - y0)) / 2 / (un - ob)), HY = HX / a;
      hx += (HX - hx) * w; hy += (HY - hy) * w; cx += ((x0 + x1) / 2 - (li + re - 1) * HX - cx) * w; cy += ((y0 + y1) / 2 - (1 - ob - un) * HY - cy) * w;
    }
    kamera.position.set(x, y, z); kamera.rotation.set(0, (-blick * Math.PI) / 180, 0); kamera.updateMatrixWorld();
    kamera.projectionMatrix.makePerspective((cx - hx) * n, (cx + hx) * n, (cy + hy) * n, (cy - hy) * n, n, kamera.far, kamera.coordinateSystem); kamera.projectionMatrixInverse.copy(kamera.projectionMatrix).invert();
    u.uAuge.value.set(x, y, z);
    const p = meta.pivots, auf = (n, t) => { if (tueren[n]) tueren[n].value.z = -p[n].sinn * p[n].offen * (1 - t); }, stufe = (a, c) => weich(klemme((uu - a) / (c - a)));
    // KUBUS: Tür schwingt auf, wenn man davorsteht. INFRAROT: die Strahler gehen an. BIO: die Scheibe klart auf, innen steht Dampf. GARTEN: in der Halle wird es Abend
    auf('kubus', 0.12 + 0.88 * stufe(0.72, 1.03) * (1 - 0.8 * stufe(1.12, 1.6))); auf('infrarot', 0.08);
    u.uRot.value = stufe(3.6, 4.05) * (1 - 0.6 * stufe(4.3, 5));
    eigen['bio-glas'].uniforms.uHauch.value = 1.02 * (1 - stufe(4.55, 5.02)) + 1e-4;
    dampf.visible = uu > 4.2 && uu < 5.9; uD.uStark.value = 1; uD.uZeit.value = 40 + zustand.zeit;
    const abend = 0.62 * stufe(6.88, 7.03) * (1 - stufe(7.1, 7.5)); u.uTag.value.set(1 - abend, 1 - 0.94 * abend, 1 - 0.8 * abend);
    // Holzlettern: Stand 4 in lettern.js heißt „alle stehen“
    const v = uu - 4; oSchrift.visible = sSchrift.visible = uu > 6.6 && uu < 8.75; uSteht.value = oSchrift.visible ? schrift.stelle(v) : 0;
    glaswand.uniforms.uKlar.value = klemme(Math.abs(z - (ze - 0.08)) / 0.9);
    // Solange die Lettern stehen, beschlägt die Glaswand: Die Schrift liest sich ruhig, danach wird der Blick in die Werkhalle frei
    glaswand.uniforms.uDampf.value = 0.74 * weich(klemme((v - 3.5) / 0.4)) * (1 - weich(klemme((v - 4.06) / 0.34)));
  }
  function zeichne() {
    r.info.reset(); stelle();
    const gespiegelt = kamera.position.y > 0;
    kamera.updateMatrixWorld(); mSicht.multiplyMatrices(kamera.projectionMatrix, kamera.matrixWorldInverse); const drin = kamera.position.z < ze + 0.2, nah = kamera.position.z < ze + 5;
    for (const o of hinten) o.visible = drin || glasImBild(1); for (const o of hintenSp) o.visible = (drin || glasImBild(-1)) && (nah || o.name !== 'werkstatt-klein');
    if (gespiegelt) { u.uSpiegel.value = 1; u.uBild.value = null; r.setRenderTarget(rSpiegel); r.clear(); r.render(spiegel, kamera); u.uSpiegel.value = 0; }
    u.uBild.value = rSpiegel.texture; r.getDrawingBufferSize(u.uAufl.value);
    r.setRenderTarget(null); r.clear();
    r.render(szene, kamera);
  }
  groesse(); zeichne();
  return { zustand, zeichne, groesse, renderer: r, kamera, get dichte() { return dpr; }, get zahlen() { return { ...r.info.render }; } };
}

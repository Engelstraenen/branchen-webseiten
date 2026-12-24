/*
 * Die sechs Saunen in Echtzeit. Licht und Schatten sind je Sauna vorgerechnet (quelle/saunen/), hier wird nur gezeichnet:
 * einmal gespiegelt für den Boden, einmal für das Bild. Jede Sauna kann vom Foto zur Strichzeichnung werden (papier, strich)
 * und waagerecht aufgeschnitten werden wie ein echter Grundriss (schnitt).
 */
import * as T from '../vendor/three-halle-r188.min.js';

const ORT = new URL('../saunen/', import.meta.url), VER = new URL(import.meta.url).search;
const klemme = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const linear = (hex) => new T.Vector3(...[1, 3, 5].map((i) => { const c = parseInt(hex.slice(i, i + 2), 16) / 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; }));

const KOPF = `precision highp float; precision highp int;
uniform vec3 uAuge, uGrund, uBlatt; uniform float uSpiegel, uPlan; layout(location = 0) out vec4 aus;
vec3 film(vec3 x) {                                   // Filmkurve nach Hill, hält warmes Licht warm
  const mat3 a = mat3(.59719,.076,.0284, .35458,.90834,.13383, .04823,.01566,.83777), b = mat3(1.60475,-.10208,-.00327, -.53108,1.10813,-.07276, -.07367,-.00605,1.07602);
  x = a * x; x = (x * (x + .0245786) - .000090537) / (x * (.983729 * x + .432951) + .238081); return clamp(b * x, 0., 1.);
}
vec3 srgb(vec3 x) { return mix(x * 12.92, 1.055 * pow(max(x, vec3(1e-5)), vec3(1. / 2.4)) - .055, step(.0031308, x)); }
uniform vec4 uSchwebe;   // halbe Breite, halbe Tiefe, Weichheit, Stärke
float schwebt(vec2 p) { if (uSchwebe.w < .002) return 1.; vec2 a = smoothstep(uSchwebe.xy + uSchwebe.z, uSchwebe.xy - uSchwebe.z, abs(p)); return 1. - uSchwebe.w * a.x * a.y; }
float korn(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))) - .5; }
float blatt(vec2 p) { return smoothstep(0., 1., (uPlan * 15. - length(p)) / 1.6 + .02) * step(.001, uPlan); }   // das Zeichenblatt breitet sich von der Mitte aus
void schreibe(vec3 f) { aus = vec4(srgb(f) + korn(gl_FragCoord.xy) / 255., 1.); }`;
const SCHNITT = `uniform vec4 uSchraege; uniform float uSchnitt; in vec3 vO;
bool weg() { return vO.y > uSchnitt || (uSchraege.w > .5 && vO.y > uSchraege.x + uSchraege.y * (vO.z - uSchraege.z)); }`;
const LAGE = `uniform mat4 modelMatrix, viewMatrix, projectionMatrix; uniform vec3 uMin, uSpanne, uVersatz; uniform vec4 uDreh;
mat2 dreh() { float c = cos(uDreh.z), s = sin(uDreh.z); return mat2(c, -s, s, c); }
vec3 ort(vec3 q) { vec3 p = q * uSpanne + uMin; if (uDreh.w > .5) p.xz = uDreh.xy + dreh() * (p.xz - uDreh.xy); return p; }`;
const ECKE = `precision highp float; ${LAGE}
in vec4 position; in vec2 aN; in vec2 aUv; in vec4 aTon; in vec4 aLicht; in vec4 aWarm;
out vec3 vO; out vec3 vP; out vec3 vN; out vec2 vUv; out vec4 vTon; centroid out vec4 vLicht; centroid out vec3 vWarm;
vec3 oct(vec2 e) { vec3 n = vec3(e, 1. - abs(e.x) - abs(e.y)); if (n.z < 0.) n.xy = (1. - abs(n.yx)) * vec2(n.x >= 0. ? 1. : -1., n.y >= 0. ? 1. : -1.); return normalize(n); }
void main() {
  vO = ort(position.xyz); vec3 n = oct(aN); if (uDreh.w > .5) n.xz = dreh() * n.xz;
  vec4 w = modelMatrix * vec4(vO + uVersatz, 1.); vP = w.xyz; vN = mat3(modelMatrix) * n;
  vUv = vec2(aUv.x * 5. - 1., aUv.y); vTon = vec4(aTon.rgb * aTon.rgb * 1.4, aTon.a); vLicht = aLicht; vWarm = aWarm.rgb; gl_Position = projectionMatrix * viewMatrix * w;
}`;
const DING = `${KOPF} ${SCHNITT}
in vec3 vP; in vec3 vN; in vec2 vUv; in vec4 vTon; centroid in vec4 vLicht; centroid in vec3 vWarm;
uniform sampler2D uHolz; uniform vec3 uHell; uniform vec3 uFuge; uniform float uPapier, uSicht, uDa, uMaxE, uMaxW, uBelichtung;
void main() {
  if (weg() || (uDa < .999 && korn(gl_FragCoord.xy) + .5 >= uDa)) discard;
  vec3 st = vLicht.rgb * vLicht.rgb * uMaxE, l = st * uHell.x + vWarm * vWarm * uMaxW * uHell.y + (vTon.a > .7 ? 0. : vLicht.a * vLicht.a) * uMaxE * vec3(1.2, .3, .08) * uHell.z, f = vTon.rgb, c;
  vec3 V = normalize(uAuge - vP), N = normalize(vN), R = reflect(-V, N); float nv = clamp(abs(dot(N, V)), 0., 1.);
  if (vTon.a > .9) c = vWarm * vWarm * uMaxW * uHell.y + st * .5;
  else {
    if (vTon.a > .3 && vTon.a < .6) { vec3 h = texture(uHolz, vUv).rgb; f *= h * mix(vec3(1.), h, .35) * vec3(1.1, 1.06, 1.);
      if (vTon.a < .482) {   // Fugen zwischen Brettern: Anteil der Fuge am Bildpunkt, so bleibt sie auch weit weg eine ruhige Linie
        float y = vUv.y * 32., q = fract(y), h = vTon.a < .38 ? .017 : vTon.a < .435 ? .026 : .056, d = min(q - .07, .93 - q), g = max(length(vec2(dFdx(y), dFdy(y))) * 1.35, 1e-4);
        f *= mix(vec3(1.), vec3(.13, .1, .08), clamp((min(d + g * .5, h) - max(d - g * .5, -h)) / g, 0., 1.)) * (1. - .22 * smoothstep(h + .05, h, d) * smoothstep(.05, .012, g)); }
      if (uFuge.y > 0. && vN.y > .8) { float z = (vO.z - uFuge.x) / uFuge.y, b = max(fwidth(vO.z), 1e-4), d = abs(fract(z + .5) - .5) * uFuge.y; f *= 1. - .82 * step(.3, z) * step(z, uFuge.z - .3) * clamp((.0032 - d) / b + .5, 0., 1.) * min(1., .0064 / b); }   // Dachfugen gerechnet statt gebaut: in der Ferne werden sie blass statt zu zerfallen
    }
    float fr = .035 + (vTon.a > .3 ? .13 : .5) * pow(1. - nv, 5.) * (1. - clamp(length(fwidth(vN)) * 2.5 - .15, 0., 1.)), hell = dot(l, vec3(.3, .55, .15));
    vec3 um = mix(vec3(.42, .4, .37), vec3(1., .98, .95), smoothstep(-.3, .6, R.y)) + vec3(1.5) * smoothstep(.72, .9, -R.x + R.y * .3) * smoothstep(-.1, .3, R.y);
    if (vTon.a > .7) { float g = vLicht.a * vLicht.a; c = (st * uHell.x + vWarm * vWarm * uMaxW * uHell.y) * f + uHell.z * g * mix(vec3(.7, .045, .006), vec3(1.15, .085, .012), nv); } else c = l * f * (1. - fr) + um * fr * min(1., hell * 1.1);
  }
  c = film(c * uBelichtung);
  if (uPapier > .001) {
    float s = clamp((vO.y * .55 + vO.x * .28 - vO.z * .22 + .8) / 2.8, 0., 1.), a = smoothstep(-.05, .05, uPapier * 1.12 - .06 - s), ao = clamp(dot(st, vec3(.34)) * .62, 0., 1.);
    vec3 p = mix(uBlatt * mix(.62, 1.03, ao) * (vN.y > .5 && vP.y < .2 ? schwebt(vP.xz) : 1.), uBlatt, max(uPlan, 0.)); c = mix(c, p, a);
  }
  c = mix(mix(uGrund, uBlatt, blatt(vP.xz)), c, uSicht); schreibe(c);
}`;
const GLAS = `${KOPF} ${SCHNITT}
in vec3 vP; in vec3 vN; in vec4 vTon; uniform float uPapier, uSicht;
void main() {
  if (weg()) discard;
  vec3 V = normalize(uAuge - vP), N = normalize(vN); if (dot(N, V) < 0.) N = -N; float nv = dot(N, V), da = (1. - uPapier) * uSicht;
  if (abs(vN.y) > .5 || vTon.r < .8) { aus = vec4(srgb(vec3(.2, .27, .25)) * .6, .6) * da; return; }
  float fr = .045 + .75 * pow(1. - nv, 4.); vec3 R = reflect(-V, N), Q = vP + R * ((R.x < 0. ? -8.9 : 8.9) - vP.x) / (abs(R.x) < .001 ? .001 : R.x);   // Fenster im Studio als Spiegelung
  float fe = R.x < 0. ? smoothstep(-1.2, -.9, Q.z) * smoothstep(7.2, 6.9, Q.z) * smoothstep(.8, 1., Q.y) * smoothstep(5.8, 5.6, Q.y) * smoothstep(.05, .08, abs(mod(Q.z, 1.55) - .77)) : 0.;
  vec3 r = mix(vec3(.62, .61, .59), vec3(.95), smoothstep(-.2, .6, R.y)) + fe * vec3(2.6, 2.7, 2.8);
  float a = clamp(fr * (1. + fe * 1.3), 0., .8); aus = vec4(srgb(film(r)) * a, a * .96) * da;
}`;
/* Zeichenlinien: jede Kante ein schmales Rechteck in Bildpunkten, das sich der Länge nach aufzieht */
const LINIE = `precision highp float; ${LAGE}
in vec4 position; in vec4 aB; in vec2 aS; uniform float uSchnitt, uStrich, uFein; uniform vec4 uSchraege; uniform vec2 uAufl; out vec2 vS;
void main() {
  vec3 a = ort(position.xyz), b = ort(aB.xyz); float art = floor(aB.w * 65535. + .5), z = fract(sin(dot(a + b, vec3(12.98, 78.23, 37.7))) * 43758.5);
  float g = min(uSchnitt, uSchraege.w > .5 ? uSchraege.x + uSchraege.y * ((a.z + b.z) * .5 - uSchraege.z) : 99.); bool raus = min(a.y, b.y) > g + .0005;
  if (a.y > g && !raus) a = mix(b, a, (g - b.y) / (a.y - b.y)); if (b.y > g && !raus) b = mix(a, b, (g - a.y) / (b.y - a.y));
  float zug = clamp(uStrich * 1.7 - z * .7, 0., 1.); zug = zug * zug * (3. - 2. * zug); b = mix(a, b, zug);
  vec4 A = projectionMatrix * viewMatrix * modelMatrix * vec4(a + uVersatz, 1.), B = projectionMatrix * viewMatrix * modelMatrix * vec4(b + uVersatz, 1.);
  vec2 d = (B.xy / B.w - A.xy / A.w) * uAufl; float L = length(d); d = L > .001 ? d / L : vec2(1., 0.); float w = (art < 1.5 ? 1.5 : art < 2.5 ? 1.05 : .95) * uFein;
  vec4 P = aS.x < .5 ? A : B; P.xy += (vec2(-d.y, d.x) * aS.y * (w * .5 + .8) + d * (aS.x < .5 ? -.35 : .35) * w) / uAufl * 2. * P.w; P.z -= .0009 * P.w * projectionMatrix[1][1] * .25;
  vS = vec2(aS.y * (w * .5 + .8), w); if (raus || zug < .002) P = vec4(2., 2., 2., 1.); gl_Position = P; vS.y = w * (art < 1.5 ? 1. : art < 2.5 ? -1. : -3.);
}`;
const TINTE = `precision highp float; in vec2 vS; uniform float uSicht, uSpiegel, uDa; layout(location = 0) out vec4 aus;
void main() { float k = vS.y > 0. ? .88 : vS.y > -2. ? .5 : .3, w = vS.y > 0. ? vS.y : vS.y > -2. ? -vS.y : -vS.y / 3., a = k * uSicht * uDa * clamp(w * .5 + .5 - abs(vS.x), 0., 1.) * min(1., w); aus = vec4(vec3(.11, .106, .114) * a, a); }`;
const FLACH = `precision highp float; in vec3 position; uniform mat4 modelMatrix, viewMatrix, projectionMatrix; out vec3 vO; out vec3 vP; void main() { vO = position; vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`;
/* Schnittfläche der Wände: Holzfaser im Foto, Schraffur in der Zeichnung */
const KAPPE = `${KOPF} in vec3 vO; in vec3 vP; uniform float uPapier, uSicht;
void main() { float q = (vO.x + vO.z) * .7071 / .034, w = fwidth(q), h = 1. - smoothstep(.0, 1.2, abs(fract(q) - .5) / w - .25); vec3 p = mix(uBlatt * .93, vec3(.012), h * .62 * min(1., .35 / w)); aus = vec4(srgb(mix(vec3(.5, .34, .19), p, smoothstep(.2, .7, uPapier))) * uSicht, uSicht); }`;
const BODEN = `${KOPF} in vec3 vP; uniform sampler2D uKarten, uBeton, uBild; uniform vec2 uAufl; uniform vec4 uOrt[6], uKachel[6]; uniform int uZahl; uniform float uBreite, uGlanz, uRaster, uHalb;
float gitter(vec2 p, float g, float d) { vec2 a = abs(fract(p / g - .5) - .5) * g, w = fwidth(p) + 1e-5; vec2 s = 1. - smoothstep(w * d, w * (d + 1.), a); return max(s.x, s.y); }
void main() {
  float z = blatt(vP.xz), r = length(vP.xz); vec3 S = vec3(1.), W = vec3(0.);
  for (int i = 0; i < 6; i++) { if (i >= uZahl) break;
    vec2 q = vP.xz - uOrt[i].xy; float c = cos(uOrt[i].z), s = sin(uOrt[i].z); q = vec2(c * q.x - s * q.y, s * q.x + c * q.y); vec2 k = vec2(q.x + uHalb, uHalb - q.y) / (2. * uHalb);
    if (k.x < 0. || k.y < 0. || k.x > 1. || k.y > 1.) continue; k = clamp(k, .004, .996); vec2 t = vec2((uKachel[i].x + k.x) * uBreite, k.y * .5);
    vec3 a = textureLod(uKarten, t, 0.).rgb, b = textureLod(uKarten, t + vec2(0., .5), 0.).rgb; S *= mix(vec3(1.), min(a * a * 1.2, vec3(1.06)), uOrt[i].w); W += b * b * 3. * uKachel[i].y;
  }
  S *= schwebt(vP.xz);
  float nah = exp(-r * r / 90.) * (1. - z), n = texture(uBeton, vP.xz / 4.6).r - .5 + .8 * (texture(uBeton, vP.zx / 11.7 + .37).r - .5);
  vec3 f = mix(uGrund, uBlatt, z), c = f * (1. + n * .3 * nah); c *= 1. - .16 * nah * gitter(vP.xz + vec2(1.4, .9), 2.8, .6);
  c = c * mix(S, vec3(1.), z) + W * vec3(.6, .57, .52) * .8 * (1. - z);
  if (uGlanz > .001 && z < .999) {
    vec3 V = normalize(uAuge - vP); float nv = clamp(V.y, 0., 1.), k = .006; vec2 p = gl_FragCoord.xy / uAufl; vec4 m = vec4(0.); float su = 0., dr = korn(gl_FragCoord.xy);
    for (int i = -3; i <= 3; i++) { float t = (float(i) + dr) / 3., q = exp(-t * t * 1.6); m += q * textureLod(uBild, p + vec2(t * k * .4 * (uAufl.y / uAufl.x), t * k), 1.9); su += q; }
    m /= su; float fr = (.09 + .62 * pow(1. - nv, 3.)) * (1. + n * .8) * uGlanz * (1. - z); c = c * (1. - fr * m.a) + m.rgb * m.rgb * fr;
  }
  if (uRaster > .001) { float g = max(gitter(vP.xz, .5, .0) * .1, gitter(vP.xz, .1, 0.) * .045 * smoothstep(.02, .006, fwidth(vP.x))); c = mix(c, vec3(.03), g * uRaster * z * smoothstep(4.2, 2.4, r)); }
  schreibe(c);
}`;
const WAND = `${KOPF} in vec3 vP; in vec2 vK; uniform sampler2D uTafel; uniform float uSicht; uniform vec4 uKnick;
void main() { if (vP.z < uKnick.w && vP.y > uKnick.x + uKnick.y * (vP.z - uKnick.z) + .012) discard; vec3 l = texture(uTafel, vK).rgb; l = l * l * 4.; float h = dot(l, vec3(.3, .5, .2)); vec3 c = mix(uGrund, uBlatt, .75) * clamp(.5 + h * .42, 0., 1.04) * mix(vec3(1.), l / (h + .01), .35); aus = vec4(srgb(mix(c, uBlatt, uPlan)) * uSicht, uSicht); }`;
const WANDV = `precision highp float; in vec3 position; in vec2 uv; uniform mat4 modelMatrix, viewMatrix, projectionMatrix; out vec3 vP; out vec2 vK; void main() { vP = position; vK = uv; gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.); }`;
/* Dampf: weiche Schwaden, die sich zur Kamera drehen */
const DAMPFV = `precision highp float; in vec4 position; in vec2 uv; uniform mat4 viewMatrix, projectionMatrix; uniform vec3 uQuelle; uniform float uZeit; out vec2 vU; out float vA; out float vZ;
void main() { float s = position.w, t = fract(uZeit * (.05 + .03 * fract(s * 7.3)) + s), w = s * 43.; vec3 p = uQuelle + vec3(position.xyz) * (.12 + t * .75); p.y += pow(t, .8) * 1.18; p.x += sin(w + t * 5.) * .16 * t + t * .5; p.z -= t * .4;
  float g = .06 + t * .46; vec4 v = viewMatrix * vec4(p, 1.); float c = cos(w + t), q = sin(w + t); v.xy += mat2(c, q, -q, c) * (uv - .5) * g * 2.; vU = uv; vA = smoothstep(0., .035, t) * smoothstep(1., .45, t); vZ = w; gl_Position = projectionMatrix * v; }`;
const DAMPF = `precision highp float; in vec2 vU; in float vA; in float vZ; uniform float uDampf; layout(location = 0) out vec4 aus;
float h(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); } float n(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1., 0.)), f.x), mix(h(i + vec2(0., 1.)), h(i + 1.), f.x), f.y); }
void main() { vec2 q = vU - .5; float r = length(q) * 2., w = n(vU * vec2(4., 2.6) + vZ) * .55 + n(vU * vec2(11., 6.) + vZ * 1.7) * .45, a = smoothstep(1., .25, r + (w - .5) * .9) * smoothstep(.25, .75, w) * vA * uDampf * .27; aus = vec4(vec3(.95, .95, .945) * a, a); }`;

async function entpacke(name) {
  const a = await fetch(new URL(name + VER, ORT)); if (!a.ok) throw new Error(name); const roh = new Uint8Array(await a.arrayBuffer());
  return roh[0] === 0x1f && roh[1] === 0x8b ? new Response(new Blob([roh]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer() : roh.buffer;
}
function lies(puffer, m) {
  const n = m.ecken; let o = 0;
  const spalten = (Typ, zahl, breite, ziel, delta) => { const aus = new Typ(zahl * ziel); for (let s = 0; s < breite; s++) { const q = new Typ(puffer, o, zahl); o += q.byteLength; let v = 0; for (let i = 0; i < zahl; i++) { v = delta ? v + q[i] : q[i]; aus[i * ziel + s] = v; } } return aus; };
  const d = { p: spalten(Uint16Array, n, 3, 4, true), n: spalten(Int16Array, n, 2, 2), uv: spalten(Uint16Array, n, 2, 2, true), strich: spalten(Uint16Array, m.striche, 8, 8, true), ton: spalten(Uint8Array, n, 4, 4, true), licht: spalten(Uint8Array, n, 4, 4, true), warm: spalten(Uint8Array, n, 3, 4, true) };
  o += (4 - (o % 4)) % 4; const q = new Int32Array(puffer, o, m.indizes), idx = new Uint32Array(m.indizes); let v = 0; for (let i = 0; i < idx.length; i++) idx[i] = v += q[i];
  d.idx = idx; return d;
}
const bild = async (name) => { const a = await fetch(new URL(name + VER, ORT)); if (!a.ok) throw new Error(name); return createImageBitmap(await a.blob(), { colorSpaceConversion: 'none', premultiplyAlpha: 'none' }); };
/* Studiolicht und Saunalicht je Modell: viel Glas und helles Holz brauchen weniger von außen, mehr von innen */
const STIMMUNG = { panorama: [0.7, 1.7], infrarot: [0.84, 1.3], bio: [0.84, 1.15] };
const warte = () => new Promise((f) => setTimeout(f));

export async function baueBuehne(flaeche, { sparsam = false, dichte = 1.75 } = {}) {
  if (typeof DecompressionStream === 'undefined') throw new Error('Browser zu alt');
  const meta = await (await fetch(new URL('saunen.json' + VER, ORT))).json();
  const [holz, beton, boden] = await Promise.all([bild(sparsam ? 'holz-klein.webp' : 'holz.webp'), bild('../halle/beton.webp'), bild('boden.webp')]);
  const r = new T.WebGLRenderer({ canvas: flaeche, antialias: true, alpha: false, powerPreference: 'high-performance', stencil: false });
  r.outputColorSpace = T.LinearSRGBColorSpace; r.autoClear = false; r.info.autoReset = false;
  const textur = (b, { farbe = false, mip = true, wdh = true } = {}) => { const t = new T.Texture(b); t.flipY = false; t.colorSpace = farbe ? T.SRGBColorSpace : ''; t.generateMipmaps = mip; t.minFilter = mip ? T.LinearMipmapLinearFilter : T.LinearFilter; t.wrapS = t.wrapT = wdh ? T.RepeatWrapping : T.ClampToEdgeWrapping; t.anisotropy = mip ? (sparsam ? 4 : 8) : 1; t.needsUpdate = true; return t; };
  const w = (value) => ({ value }), glatt = { mip: false, wdh: false };
  const u = { uSpiegel: w(0), uAuge: w(new T.Vector3()), uGrund: w(linear('#dddbd6')), uBlatt: w(linear('#f1efeb')), uPlan: w(0), uHolz: w(textur(holz, { farbe: true })), uMaxE: w(meta.maxE), uMaxW: w(meta.maxW), uAufl: w(new T.Vector2(1, 1)), uFein: w(1), uBelichtung: w(1.05), uSchwebe: w(new T.Vector4()) };
  const misch = { transparent: true, depthWrite: false, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor, premultipliedAlpha: true };
  const stoff = (v, f, eigene = {}, werte = {}) => new T.RawShaderMaterial({ glslVersion: T.GLSL3, vertexShader: v, fragmentShader: f, uniforms: { ...u, ...eigene }, ...werte });
  const szene = new T.Scene(), spiegel = new T.Scene(); szene.matrixWorldAutoUpdate = spiegel.matrixWorldAutoUpdate = false;
  const kamera = new T.PerspectiveCamera(30, 1, 0.1, 100); kamera.matrixAutoUpdate = false; kamera.matrixWorldAutoUpdate = false;
  const viereck = (punkte, uv) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(punkte.flat()), 3)); if (uv) g.setAttribute('uv', new T.BufferAttribute(new Float32Array(uv.flat()), 2)); const i = []; for (let k = 0; k < punkte.length; k += 4) i.push(k, k + 1, k + 2, k, k + 2, k + 3); g.setIndex(i); return g; };
  const fest = (g, m, ord = 0) => { const o = new T.Mesh(g, m); o.frustumCulled = false; o.matrixAutoUpdate = false; o.renderOrder = ord; return o; };

  /* ---------- Boden ---------- */
  const ziel = new T.WebGLRenderTarget(4, 4, { minFilter: T.LinearMipmapLinearFilter, magFilter: T.LinearFilter, generateMipmaps: true, depthBuffer: true });
  const uB = { uKarten: w(textur(boden, glatt)), uBeton: w(textur(beton)), uBild: w(ziel.texture), uOrt: w(Array.from({ length: 6 }, () => new T.Vector4())), uKachel: w(Array.from({ length: 6 }, () => new T.Vector4())), uZahl: w(0), uBreite: w(1 / meta.boden.namen.length), uGlanz: w(1), uRaster: w(0), uHalb: w(meta.KARTE) };
  szene.add(fest(viereck([[-60, 0, 60], [60, 0, 60], [60, 0, -60], [-60, 0, -60]]), stoff(FLACH, BODEN, uB), -1));

  /* ---------- Saunen, einzeln nachgeladen ---------- */
  const modelle = {}, laufend = {};
  function baue(name, d, kappen) {
    const m = meta.saunen[name], A = (a, n, norm = true) => new T.BufferAttribute(a, n, norm), eck = { position: A(d.p, 4), aN: A(d.n, 2), aUv: A(d.uv, 2), aTon: A(d.ton, 4), aLicht: A(d.licht, 4), aWarm: A(d.warm, 4) };
    const e = { uHell: w(new T.Vector3(1, 1, 0)), uPapier: w(0), uStrich: w(0), uSicht: w(1), uSchnitt: w(99), uSchraege: w(new T.Vector4(0, 0, 0, 0)), uMin: w(new T.Vector3(...m.min)), uSpanne: w(new T.Vector3(...m.max.map((x, i) => x - m.min[i]))) }, teile = [], netze = [];
    for (const t of m.teile) {
      const g = new T.BufferGeometry(); for (const [k, a] of Object.entries(eck)) g.setAttribute(k, a);
      g.setIndex(new T.BufferAttribute(d.idx.subarray(t.iab, t.iab + t.dreiecke * 3).map((x) => x + t.ab), 1));
      const tuer = t.name.startsWith('tuer'), p = m.pivots.tuer, te = { name: t.name, uVersatz: w(new T.Vector3()), uDreh: w(new T.Vector4(p?.x ?? 0, p?.z ?? 0, 0, tuer ? 1 : 0)), uDa: w(1), uFuge: w(new T.Vector3(...(['dach', 'schraeg'].includes(t.name) ? m.pivots.fuge ?? [0, 0, 0] : [0, 0, 0]))), glas: t.name.includes('glas') }, un = { ...e, uVersatz: te.uVersatz, uDreh: te.uDreh, uDa: te.uDa, uFuge: te.uFuge }; if (t.name === 'first') un.uSchraege = w(new T.Vector4());   // Firstbrett liegt auf dem Schnitt und wird nicht mitgeschnitten
     
      const ma = te.glas ? stoff(ECKE, GLAS, un, { ...misch, side: T.DoubleSide }) : stoff(ECKE, DING, un), o = fest(g, ma, te.glas ? 6 : 0); szene.add(o); te.netze = [o]; te.feste = [o];
      if (!te.glas) { const s = fest(g, ma); spiegel.add(s); te.spiegel = s; te.netze.push(s); }
      if (t.striche) {
        const q = d.strich, n = t.striche, a = new Uint16Array(n * 16), b = new Uint16Array(n * 16), s = new Int8Array(n * 8), ix = new Uint32Array(n * 6);
        for (let i = 0; i < n; i++) { const z = (t.sab + i) * 8; for (let k = 0; k < 4; k++) { const v = i * 4 + k; for (let c = 0; c < 3; c++) { a[v * 4 + c] = q[z + c]; b[v * 4 + c] = q[z + 4 + c]; } b[v * 4 + 3] = q[z + 3]; s[v * 2] = k >> 1; s[v * 2 + 1] = k === 0 || k === 3 ? -1 : 1; } ix.set([0, 1, 2, 0, 2, 3].map((x) => x + i * 4), i * 6); }
        const lg = new T.BufferGeometry(); lg.setAttribute('position', A(a, 4)); lg.setAttribute('aB', A(b, 4)); lg.setAttribute('aS', A(s, 2, false)); lg.setIndex(new T.BufferAttribute(ix, 1));
        te.linien = fest(lg, stoff(LINIE, TINTE, un, { ...misch, side: T.DoubleSide }), 4); szene.add(te.linien);
      }
      teile.push(te);
    }
    let kappe = null; if (kappen?.length) { kappe = fest(viereck(kappen.flatMap(([a, b, c, d1]) => [[a, 0, d1], [c, 0, d1], [c, 0, b], [a, 0, b]])), stoff(FLACH, KAPPE, { uPapier: e.uPapier, uSicht: w(1) }, { ...misch, depthWrite: true, side: T.DoubleSide }), 3); szene.add(kappe); }
    modelle[name] = { m, e, teile, kappe, karte: meta.boden.namen.indexOf(name) }; zeigeKeine(name);
  }
  const zeigeKeine = (n) => { const M = modelle[n]; for (const t of M.teile) { for (const x of t.netze) x.visible = false; if (t.linien) t.linien.visible = false; } if (M.kappe) M.kappe.visible = false; };
  const lade = (name, kappen) => (laufend[name] ??= (async () => { const p = await entpacke(name + '.bin'); await warte(); const d = lies(p, meta.saunen[name]); await warte(); baue(name, d, kappen); })());

  /* Freie Strichzeichnung (Garten, Raumecke): [x, y, z, x, y, z, Strichart] */
  const skizzen = {};
  function skizze(name, striche) {
    const n = striche.length, a = new Float32Array(n * 16), b = new Float32Array(n * 16), s = new Int8Array(n * 8), ix = new Uint32Array(n * 6);
    striche.forEach((q, i) => { for (let k = 0; k < 4; k++) { const v = i * 4 + k; a.set([q[0], q[1], q[2], 1], v * 4); b.set([q[3], q[4], q[5], q[6] / 65535], v * 4); s[v * 2] = k >> 1; s[v * 2 + 1] = k === 0 || k === 3 ? -1 : 1; } ix.set([0, 1, 2, 0, 2, 3].map((x) => x + i * 4), i * 6); });
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(a, 4)); g.setAttribute('aB', new T.BufferAttribute(b, 4)); g.setAttribute('aS', new T.BufferAttribute(s, 2)); g.setIndex(new T.BufferAttribute(ix, 1));
    const e = { uStrich: w(0), uSicht: w(1), uSchnitt: w(99), uSchraege: w(new T.Vector4(0, 0, 0, 0)), uMin: w(new T.Vector3()), uSpanne: w(new T.Vector3(1, 1, 1)), uVersatz: w(new T.Vector3()), uDreh: w(new T.Vector4()), uDa: w(1) }, o = fest(g, stoff(LINIE, TINTE, e, { ...misch, side: T.DoubleSide }), 4); o.visible = false; szene.add(o); skizzen[name] = { e, o };
  }

  /* ---------- Raumecke für die ECK ---------- */
  let wand = null;
  const ladeWand = () => (laufend.wand ??= (async () => {
    const t = textur(await bild('wand.webp'), glatt), Z = meta.SCHRAEGE, e = { uTafel: w(t), uSicht: w(0), uKnick: w(new T.Vector4(Z.y, Z.neigung, Z.z, 0.42)) }; wand = { e, netze: {} };
    for (const [k, f] of Object.entries(meta.wand)) { const p = (a, b) => f.o.map((x, i) => x + f.u[i] * a + f.v[i] * b), q = (a, b) => [f.uv[0] + a * f.uv[2], f.uv[1] + b * f.uv[3]]; const o = fest(viereck([p(0, 0), p(1, 0), p(1, 1), p(0, 1)], [q(0, 0), q(1, 0), q(1, 1), q(0, 1)]), stoff(WANDV, WAND, e, { ...misch, depthWrite: true }), -0.5); o.visible = false; szene.add(o); wand.netze[k] = o; }
  })());

  /* ---------- Dampf ---------- */
  const uD = { uQuelle: w(new T.Vector3()), uZeit: w(0), uDampf: w(0) }; let dampf;
  { const n = sparsam ? 26 : 40, po = [], uv = [], ix = []; for (let i = 0; i < n; i++) { const z = (k) => ((Math.sin(i * 91.7 + k * 13.1) * 9301.3) % 1); for (const [a, b] of [[0, 0], [1, 0], [1, 1], [0, 1]]) { po.push(z(1) * 0.7, z(2) * 0.2, z(3) * 0.7, i / n); uv.push(a, b); } ix.push(...[0, 1, 2, 0, 2, 3].map((x) => x + i * 4)); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(po), 4)); g.setAttribute('uv', new T.BufferAttribute(new Float32Array(uv), 2)); g.setIndex(ix); dampf = fest(g, stoff(DAMPFV, DAMPF, uD, { ...misch, side: T.DoubleSide }), 5); dampf.visible = false; szene.add(dampf); }

  /* ---------- Bild ---------- */
  let B = 1, H = 1, dpr = 1, faktor = 1; const M4 = new T.Matrix4(), S4 = new T.Matrix4().set(1, 0, 0, 0, 0, -1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), VP = new T.Matrix4(), v4 = new T.Vector4(), v3 = new T.Vector3();
  function groesse(f = faktor) {
    faktor = f; B = flaeche.clientWidth || 1; H = flaeche.clientHeight || 1; dpr = Math.max(Math.min(devicePixelRatio || 1, dichte), 1.5) * f; r.setPixelRatio(dpr); r.setSize(B, H, false);
    r.getDrawingBufferSize(u.uAufl.value); const k = sparsam ? 0.4 : 0.5; ziel.setSize(Math.max(2, Math.round(u.uAufl.value.x * k)), Math.max(2, Math.round(u.uAufl.value.y * k)));
  }
  /* k: Blickrichtung (az, el in Grad), Öffnung (fov), Ziel, Punkte je Meter am Ziel (pxm) und wo das Ziel im Bild sitzt (cx, cy in Bildpunkten) */
  function stelle(k) {
    const az = (k.az * Math.PI) / 180, el = (k.el * Math.PI) / 180, ab = H / (2 * Math.tan((k.fov * Math.PI) / 360) * k.pxm), ce = Math.cos(el), se = Math.sin(el), ca = Math.cos(az), sa = Math.sin(az);
    const hin = [sa * ce, se, ca * ce], re = [ca, 0, -sa], ob = [-sa * se, ce, -ca * se], A = k.ziel.map((x, i) => x + hin[i] * ab);
    kamera.matrix.set(re[0], ob[0], hin[0], A[0], re[1], ob[1], hin[1], A[1], re[2], ob[2], hin[2], A[2], 0, 0, 0, 1); kamera.matrixWorld.copy(kamera.matrix); kamera.matrixWorldInverse.copy(kamera.matrix).invert();
    kamera.near = Math.max(0.06, ab * 0.12); kamera.far = ab + 60; kamera.fov = k.fov; kamera.aspect = B / H; kamera.updateProjectionMatrix();
    kamera.projectionMatrix.elements[8] = -((2 * k.cx) / B - 1); kamera.projectionMatrix.elements[9] = (2 * k.cy) / H - 1; kamera.projectionMatrixInverse.copy(kamera.projectionMatrix).invert(); u.uAuge.value.set(...A); VP.multiplyMatrices(kamera.projectionMatrix, kamera.matrixWorldInverse);
  }
  const punkt = (x, y, z) => { v4.set(x, y, z, 1).applyMatrix4(VP); return [((v4.x / v4.w + 1) * B) / 2, ((1 - v4.y / v4.w) * H) / 2]; };

  /* bild = { kam, saunen: [...], plan, raster, glanz, wand, dampf } */
  function zeichne(bild) {
    stelle(bild.kam); u.uSchwebe.value.set(...(bild.schwebe ?? [0, 0, 1, 0])); u.uPlan.value = bild.plan ?? 0; uB.uRaster.value = bild.raster ?? 0; u.uFein.value = dpr * klemme(bild.kam.pxm / 85, 0.55, 1); r.info.reset();
    for (const n in modelle) zeigeKeine(n); let z = 0;
    for (const s of bild.saunen) {
      const M = modelle[s.name]; if (!M || (s.sicht ?? 1) <= 0.002) continue; const { e } = M, ry = s.ry ?? 0, y = s.hoehe ?? 0, c = Math.cos(ry), q = Math.sin(ry);
      M4.set(c, 0, q, s.x ?? 0, 0, 1, 0, y, -q, 0, c, s.z ?? 0, 0, 0, 0, 1); if (s.strecke) M4.scale(v3.set(...s.strecke)); const pa = s.papier ?? 0, st = s.strich ?? 0;
      { const l = s.licht ?? [1, 1, 0], g = STIMMUNG[s.name] ?? [1, 1]; e.uHell.value.set(l[0] * g[0], l[1] * g[1], l[2]); } e.uPapier.value = pa; e.uStrich.value = st; e.uSicht.value = s.sicht ?? 1; e.uSchnitt.value = s.schnitt ?? 99; if (s.schraege) e.uSchraege.value.set(...s.schraege, 1); else e.uSchraege.value.w = 0;
      for (const t of M.teile) {
        const dach = ['dach', 'schraeg', 'first'].includes(t.name), wert = s.teile?.[t.name] ?? +(t.name !== 'first'), hoch = dach ? s.dach ?? 0 : 0, da = !s.ohne?.includes(t.name) && (!s.nur || s.nur.includes(t.name)) && hoch < 0.999 && wert > 0.002; if (!da) continue; t.uDa.value = wert * (s.da ?? 1);
        const v = t.uVersatz.value.set(0, 0, 0); if (dach) v.set(0, hoch * 3.4, 0); if (t.glas && s.glas) { const g = s.glas[t.name] ?? 0; if (Array.isArray(g)) v.set(...g); } if (s.versatz) v.add(v4.set(...s.versatz, 0)); if (t.uDreh.value.w > 0.5) t.uDreh.value.z = s.tuer ?? 0;
        for (const x of t.feste) { x.visible = pa < 0.999 || !t.glas; x.matrixWorld.copy(M4); }
        if (t.spiegel) { t.spiegel.visible = bild.glanz !== 0; t.spiegel.matrixWorld.multiplyMatrices(S4, M4); }
        if (t.linien && st > 0.002) { t.linien.visible = true; t.linien.matrixWorld.copy(M4); }
      }
      if (M.kappe && (s.schnitt ?? 99) < 90) { M.kappe.visible = true; M.kappe.matrixWorld.copy(M4); M.kappe.matrixWorld.elements[13] += s.schnitt - 0.001; }
      if (M.karte >= 0 && z < 6 && !s.nur) { const k = klemme(1 - y / 1.6) * (s.sicht ?? 1), li = s.licht ?? [1, 1, 0]; uB.uOrt.value[z].set(s.x ?? 0, s.z ?? 0, ry, k * (1 - pa * 0.55) * (s.schatten ?? 1)); uB.uKachel.value[z++].set(M.karte, li[1] * k * (1 - pa), 0, 0); }
    }
    uB.uZahl.value = z; if (wand) { const da = bild.wand?.sicht ?? 0; wand.e.uSicht.value = da; for (const [k, o] of Object.entries(wand.netze)) { o.visible = da > 0.002; o.matrixWorld.makeTranslation(...(bild.wand?.weg?.[k] ?? [0, 0, 0])); } }
    for (const n in skizzen) { const s = bild.skizzen?.[n], { e, o } = skizzen[n]; o.visible = !!s && s.strich > 0.002; if (o.visible) { e.uStrich.value = s.strich; e.uSicht.value = s.sicht ?? 1; e.uVersatz.value.set(...(s.versatz ?? [0, 0, 0])); } }
    dampf.visible = !!bild.dampf?.k; if (dampf.visible) { uD.uDampf.value = bild.dampf.k; uD.uZeit.value = bild.dampf.zeit; uD.uQuelle.value.set(...bild.dampf.ort); }
    const gl = bild.glanz ?? 1; uB.uGlanz.value = gl;
    if (gl > 0.001 && (bild.plan ?? 0) < 0.99) { u.uSpiegel.value = 1; r.setRenderTarget(ziel); r.setClearColor(0, 0); r.clear(); r.render(spiegel, kamera); u.uSpiegel.value = 0; r.setRenderTarget(null); }
    r.setClearColor(0xefeeec, 1); r.clear(); r.render(szene, kamera);
  }
  groesse();
  return { meta, lade, ladeWand, skizze, zeichne, groesse, punkt, stelle, renderer: r, da: (n) => !!modelle[n], masse: () => [B, H], zahlen: () => ({ aufrufe: r.info.render.calls, dreiecke: r.info.render.triangles, dpr }) };
}

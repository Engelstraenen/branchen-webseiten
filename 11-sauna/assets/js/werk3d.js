/*
 * Die Werkhalle in Echtzeit. Gleiches Verfahren wie halle3d.js: Licht und Schatten sind vorgerechnet (quelle-manufaktur/werk/).
 * Neu ist, dass sich fast alles bewegt: Jedes Bauteil trägt eine Nummer, seine Lage steht in einer kleinen Tabelle,
 * und für jeden Bauzustand liegt ein eigenes Licht vor. Dazwischen wird gemischt. Was wann passiert, steht in werkregie.js.
 */
import * as T from '../vendor/three-werk-r188.min.js';
import { BUEHNE, LINIE } from './werklagen.js?v=7';
import { zeichnung } from './werklinien.js?v=7';

const ORT = new URL('../werk/', import.meta.url), VER = new URL(import.meta.url).search;
const TB = 2048;

/* ---------- Schattierer ---------- */
const KOPF = `precision highp float; precision highp int;
uniform float uSpiegel, uMaxE, uMaxK, uTag; uniform vec3 uAuge; uniform vec2 uFern;
layout(location = 0) out vec4 aus;
vec3 film(vec3 x) {
  x *= 1.8;
  const mat3 a = mat3(.59719,.076,.0284, .35458,.90834,.13383, .04823,.01566,.83777), b = mat3(1.60475,-.10208,-.00327, -.53108,1.10813,-.07276, -.07367,-.00605,1.07602);
  x = a * x; x = (x * (x + .0245786) - .000090537) / (x * (.983729 * x + .432951) + .238081); x = clamp(b * x, 0., 1.);
  return mix(x * 12.92, 1.055 * pow(max(x, vec3(1e-5)), vec3(1. / 2.4)) - .055, step(.0031308, x));
}
float korn(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))) - .5; }
void schreibe(vec3 f, float y) {
  if (uSpiegel > .5) { if (y < -.002) discard; aus = vec4(sqrt(clamp(f / 4., 0., 1.)), clamp(y / 4., 0., 1.)); }
  else aus = vec4(film(f) + korn(gl_FragCoord.xy) / 255., uFern.y > 0. ? smoothstep(uFern.x, uFern.y, 1. / gl_FragCoord.w) : 1.);   // beim Vorbild für die Unschärfe: wie weit weg?
}
/* Was spiegelt sich? Fensterwand hinten, Lichtbänder oben, helle Wände, grauer Boden */
vec3 umgebung(vec3 R) {
  vec3 c = mix(vec3(.40, .385, .36), vec3(.86, .85, .82), smoothstep(-.35, .5, R.y));
  float a = R.x / max(.08, abs(R.z)), h = R.y / max(.08, abs(R.z)), f = smoothstep(.0, .06, -R.z) * smoothstep(-.12, -.02, h) * smoothstep(.62, .5, h);
  float s = abs(fract(a * 1.9 + .3) - .5); f *= smoothstep(.40, .34, s) * smoothstep(.1, .45, -R.z); c = mix(c, vec3(2.7, 2.85, 3.), f * .85);
  float d = abs(fract(R.x / max(.2, R.y) * 1.4) - .5); c += vec3(3.4, 3.3, 3.1) * smoothstep(.08, .03, d) * smoothstep(.55, .75, R.y) * .7;
  return c * uTag;
}`;
const OKT = `vec3 oct(vec2 e) { vec3 n = vec3(e, 1. - abs(e.x) - abs(e.y)); if (n.z < 0.) n.xy = (1. - abs(n.yx)) * vec2(n.x >= 0. ? 1. : -1., n.y >= 0. ? 1. : -1.); return normalize(n); }`;
const FEST = `precision highp float;
in vec4 position; in vec2 aN; in vec2 aUv; in vec4 aTon; in vec4 aLicht;
uniform mat4 modelMatrix, viewMatrix, projectionMatrix; uniform vec3 uMin, uSpanne; uniform vec2 uUv; uniform float uMaxE, uTag;
out vec3 vP; out vec3 vL; out vec3 vN; out vec2 vUv; out vec3 vTon; out vec3 vLicht; out vec3 vWarm; flat out float vMat; flat out float vHitze; ${OKT}
void main() {
  vec3 p = position.xyz * uSpanne + uMin; vP = p; vL = p; vN = oct(aN); vUv = aUv * uUv.y + uUv.x; vTon = aTon.rgb * aTon.rgb * 1.4; vMat = floor(aTon.a * 255. + .5); vLicht = aLicht.rgb * aLicht.rgb * uMaxE * (vMat == 7. ? mix(uTag, 1., .5) : uTag); vWarm = vec3(0.); vHitze = 0.;
  gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(p, 1.);
}`;
/* Lage aus uLage: 4 Bildpunkte je Bauteil: (Ort, Größe) (Drehung) (Licht A, Licht B, Mischung, frei) (Warmlicht, Stärke, Schnitt z, Hitze) */
const TEIL = `precision highp float; precision highp int; precision highp sampler2D;
in vec4 position; in vec2 aN; in vec2 aUv; in vec4 aTon;
uniform mat4 modelMatrix, viewMatrix, projectionMatrix; uniform vec3 uBuehne; uniform vec2 uUv; uniform float uTeilspanne, uMaxE, uTag; uniform sampler2D uLage, uTafel; uniform vec3 uSh[9];
out vec3 vP; out vec3 vL; out vec3 vN; out vec2 vUv; out vec3 vTon; out vec3 vLicht; out vec3 vWarm; flat out float vMat; flat out float vHitze; out float vSchnitt; ${OKT}
vec3 dreh(vec4 q, vec3 v) { return v + 2. * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
vec3 tafel(float ab) { if (ab < -1e6) return vec3(0.); int i = int(ab) + gl_VertexID; vec3 c = texelFetch(uTafel, ivec2(i % ${TB}, i / ${TB}), 0).rgb; return c * c * uMaxE; }
void main() {
  int nr = int(position.w * 65535. + .5); vec4 a = texelFetch(uLage, ivec2(0, nr), 0), q = texelFetch(uLage, ivec2(1, nr), 0), l = texelFetch(uLage, ivec2(2, nr), 0), w = texelFetch(uLage, ivec2(3, nr), 0);
  vec3 o = (position.xyz * 2. - 1.) * uTeilspanne, p = dreh(q, o * a.w) + a.xyz, n = dreh(q, oct(aN)); vP = p + uBuehne; vL = o; vN = n; vUv = aUv * uUv.y + uUv.x; vTon = aTon.rgb * aTon.rgb * 1.4; vMat = floor(aTon.a * 255. + .5); vHitze = w.w; vSchnitt = p.z - w.z;
  vec3 t = mix(tafel(l.x), tafel(l.y), l.z), s = uSh[0] + uSh[1] * n.y + uSh[2] * n.z + uSh[3] * n.x + uSh[4] * n.x * n.y + uSh[5] * n.y * n.z + uSh[6] * (3. * n.z * n.z - 1.) + uSh[7] * n.x * n.z + uSh[8] * (n.x * n.x - n.y * n.y);
  vLicht = mix(t, max(s, vec3(.05)), l.w) * uTag; vWarm = w.y > 0. ? tafel(w.x) * w.y : vec3(0.);
  gl_Position = a.w <= 0. ? vec4(2., 2., 2., 1.) : projectionMatrix * viewMatrix * modelMatrix * vec4(vP, 1.);
}`;
const DING = `${KOPF}
in vec3 vP; in vec3 vL; in vec3 vN; in vec2 vUv; in vec3 vTon; in vec3 vLicht; in vec3 vWarm; flat in float vMat; flat in float vHitze; SCHNITTEIN
uniform sampler2D uHolz, uFichte, uHirn, uFaser, uFolie, uPlanke; uniform float uFein;
vec3 kippe(vec3 N, float h, float s) {                 // Relief aus der Helligkeit der Maserung
  vec3 a = dFdx(vP), b = dFdy(vP), r1 = cross(b, N), r2 = cross(N, a); float d = dot(a, r1); vec3 g = sign(d) * (dFdx(h) * r1 + dFdy(h) * r2);
  return normalize(abs(d) * N - s * g);
}
void main() {
  SCHNITTAUS
  vec3 l = vLicht + vWarm, f = vTon, N = normalize(vN), V = normalize(uAuge - vP); float glanz = .035, rau = 1.;
  if (vMat == 7.) { vec3 c = vLicht; if (vHitze >= 0.) c = MATT; schreibe(c, vP.y); return; }
  if (dot(N, V) < 0.) N = -N; vec3 N0 = N;
  if (vMat == 1.) f *= texture(uHolz, vUv).rgb;
  else if (vMat == 2.) { vec3 t = texture(uFichte, vUv).rgb; f *= t; N = kippe(N, t.g, .0011 * uFein); }
  else if (vMat == 8.) { vec3 t = texture(uPlanke, vUv).rgb; f *= t; N = kippe(N, t.g, .0011 * uFein); }
  else if (vMat == 3.) { vec3 t = texture(uHirn, vUv).rgb; f *= t; N = kippe(N, t.g, .0004 * uFein); }
  else if (vMat == 4.) {   // aus der Entfernung mittelt sich die Faser weg: dort Büschel und Relief verstärken
    vec3 t = texture(uFaser, vUv).rgb; float fern = smoothstep(.0014, .0026, min(length(dFdx(vP)), length(dFdy(vP)))); if (fern > 0.) t = max(mix(t, textureGrad(uFaser, vUv, dFdx(vUv) * .4, dFdy(vUv) * .4).rgb, fern) * (1. + .35 * fern) - vec3(.457, .326, .175) * .35 * fern, vec3(.05, .035, .015));
    f *= t * mix(vec3(1.12), vec3(.92, .84, .76), fern); N = kippe(N, t.g, .0045 * uFein * (1. + .5 * fern)); glanz = .01;
  }
  else if (vMat == 5. || vMat == 6. || vMat == 11.) {   // Alufolie leicht geknittert, Klebeband glatt, Sägeblatt gebürstet
    vec2 ku = dot(fwidth(vUv), vec2(1.)) < 1e-5 ? vec2(vL.x + vL.z, vL.y) * 2.7 : vUv; vec3 n = texture(uFolie, ku * .31, 2.6).xyz * 2. - 1., n2 = texture(uFolie, ku * .8 + .3, 1.6).xyz * 2. - 1.; vec3 U = normalize(dFdx(vP) + 1e-6), W = normalize(cross(N, U)); U = cross(W, N);
    vec2 kn = (n.xy * .75 + n2.xy * .16) * (vMat == 5. ? .24 : vMat == 11. ? .05 : 0.); N = normalize(N + U * kn.x + W * kn.y);
    vec3 R = reflect(-V, N); float h = dot(l, vec3(.3, .55, .15)), weit = vMat == 6. ? .20 : .3; vec3 u = vec3(0.);
    for (int i = 0; i < 9; i++) { float w = float(i) * 2.4, r = weit * sqrt((float(i) + .5) / 9.); vec3 e = umgebung(normalize(R + (U * cos(w) + W * sin(w)) * r)); u += e / (1. + .55 * e); }   // neun Blicke in den Glanzkegel
    if (vMat != 6.) { vec2 o = (n.xy * .8 + n2.xy * .5); float w = vL.y * 3.4 + (vL.x + vL.z) * 1.7 + R.y * 5. + R.x * 2. + o.x * 1.3 + o.y; u = vMat == 11. ? mix(u, vec3(9.) * (.78 + .14 * sin(w * .5)), .8) : mix(u, vec3(9.) * mix(.2, 1.2, smoothstep(-1.1, 1.1, sin(w) * .75 + .25 * sin(w * 2.3 + 1.))), .78); }   // die Halle spiegelt sich als weiche helle und dunkle Bahnen
    u *= min(1.15, .22 + h * 1.05) / 9.; if (vMat == 6.) u *= .54 + .82 * smoothstep(.45, 1.15, u.g);
    schreibe(u * (vMat == 6. ? vec3(.62, .63, .64) : vMat == 5. ? vec3(.80, .815, .83) : vec3(.98, .985, .99)) + l * (vMat == 6. ? .12 : .2), vP.y); return;
  }
  vec3 Li = normalize(vec3(-.25, .75, .45)); l *= clamp(1. + 1.1 * (dot(N, Li) - dot(N0, Li)), .5, 1.6);
  vec3 R = reflect(-V, N); float nv = clamp(dot(N, V), 0., 1.), fr = glanz + (glanz > .02 ? .42 : .05) * pow(1. - nv, 5.), hell = dot(l, vec3(.3, .55, .15));
  vec3 um = mix(vec3(.42, .39, .35), vec3(.95, .94, .92), smoothstep(-.4, .7, R.y)) * min(1., hell * 1.1);
  vec3 c = l * f * (1. - fr) + um * fr;
  schreibe(c, vP.y);
}`;
const GLAS = `${KOPF}
in vec3 vP; in vec3 vL; in vec3 vN; in vec2 vUv; in vec3 vTon; in vec3 vLicht; in vec3 vWarm; flat in float vMat; flat in float vHitze;
void main() {   // klares Glas: nur Spiegelung, die Kante grünlich
  vec3 V = normalize(uAuge - vP), N = normalize(vN); if (dot(N, V) < 0.) N = -N; float nv = dot(N, V), schmal = 1. - step(.5, dot(vTon, vec3(1.)) * .33);
  if (schmal > .5) { aus = vec4(film(vec3(.13, .30, .24) * uTag) * .82, .82); return; }
  vec2 rand = min(vUv, 1. - vUv) / max(fwidth(vUv), 1e-6); float kante = 1. - smoothstep(1.1, 2.1, min(rand.x, rand.y)), fr = .04 + .6 * pow(1. - nv, 5.); vec3 r = film(umgebung(reflect(-V, N)) * fr * .5); aus = mix(vec4(r, .03 + .45 * fr), vec4(film(vec3(.10, .25, .20) * uTag) * .8, .8), kante);
}`;
const FLAECHE = `precision highp float;
in vec3 position; in vec2 uv; uniform mat4 modelMatrix, viewMatrix, projectionMatrix; out vec3 vP; out vec2 vK;
void main() { vP = position; vK = uv; gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.); }`;
const PUTZ = `${KOPF}
in vec3 vP; in vec2 vK; uniform sampler2D uKarten, uBeton; uniform vec3 uTon;
void main() { vec3 l = texture(uKarten, vK).rgb; l = l * l * uMaxK * uTag; float n = texture(uBeton, vec2(vP.z, vP.y) * .55).r - .5; schreibe(l * uTon * (1. + n * .1), vP.y); }`;
const BODEN = `${KOPF}
in vec3 vP; in vec2 vK; uniform sampler2D uKarten, uBeton, uBild; uniform vec3 uTon; uniform vec2 uAufl; uniform vec4 uRahmen, uK0, uK1, uK2, uKW, uGew; uniform float uGlanz;
vec4 sp(vec2 p, float l) { vec4 c = textureLod(uBild, p, l); return vec4(c.rgb * c.rgb * 4., c.a * 4.); }
vec3 karte(vec4 k, vec2 q) { vec3 c = texture(uKarten, k.xy + q * k.zw).rgb; return c * c * uMaxK; }
void main() {
  vec3 l = texture(uKarten, vK).rgb; l = l * l * uMaxK; vec2 q = (vP.xz - uRahmen.xy) / uRahmen.zw; vec3 warm = vec3(0.);
  if (q.x > 0. && q.y > 0. && q.x < 1. && q.y < 1.) {   // Bühne: eigene Schatten je Bauzustand
    vec2 r = min(q, 1. - q) * abs(uRahmen.zw); float in_ = smoothstep(0., .7, min(r.x, r.y)); vec2 c = clamp(q, .002, .998);
    l = mix(l, karte(uK0, c) * uGew.x + (uGew.y > 0. ? karte(uK1, c) * uGew.y : vec3(0.)) + (uGew.z > 0. ? karte(uK2, c) * uGew.z : vec3(0.)), in_); if (uGew.w > 0.) warm = karte(uKW, c) * uGew.w * in_;
  }
  l = l * uTag + warm;
  vec2 b1 = texture(uBeton, vP.xz / 4.6).rg, b2 = texture(uBeton, vP.zx / 11.7 + .37).rg; float n = (b1.x - .5) + .9 * (b2.x - .5);
  vec3 f = uTon * (1. + 1.25 * n) * mix(vec3(1.02, 1., .97), vec3(.985, 1., 1.02), b2.x);
  vec2 g = vec2(4.375, 4.25), a = abs(fract(vec2(vP.x + 3.4, vP.z - 13.) / g) - .5) * g, w = fwidth(vP.xz); vec2 s = 1. - smoothstep(vec2(.003), vec2(.003) + w, g * .5 - a);
  f *= 1. - .5 * max(s.x * min(1., .01 / w.x), s.y * min(1., .01 / w.y));
  vec3 V = normalize(uAuge - vP); float nv = clamp(V.y, 0., 1.), d = length(uAuge - vP); vec2 p = gl_FragCoord.xy / uAufl;
  float h = sp(p, 3.).a, r = clamp(h * 1.5 / (nv * d * .28 + .55), .25, 1.7), lod = 1.1 + r * 1.9, k = r * .011, su = 0., dr = korn(gl_FragCoord.xy) * 1.4; vec3 c = vec3(0.);
  for (int i = -3; i <= 3; i++) { float t = (float(i) + dr * .7) / 3., e = exp(-t * t * 1.6); c += e * sp(p + vec2(t * k * .35 * (uAufl.y / uAufl.x), t * k * 1.5), lod).rgb; su += e; }
  float fr = (.10 + .7 * pow(1. - nv, 3.)) * mix(.66, 1.2, b1.y) * uGlanz;
  schreibe(l * f * (1. - fr * .6) + c / su * fr, 0.);
}`;
const QUAD = `precision highp float; in vec3 position; out vec2 vU; void main() { vU = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }`;
const NEBEL = `precision highp float; in vec2 vU; uniform sampler2D uBild; uniform float uWeich; uniform vec2 uAufl; layout(location = 0) out vec4 aus;
void main() { vec4 c = vec4(0.); float s = 0.; for (int y = -2; y <= 2; y++) for (int x = -2; x <= 2; x++) { float w = exp(-float(x * x + y * y) * .22); vec4 t = textureLod(uBild, vU + vec2(x, y) * uAufl, 1.2); c += w * vec4(t.rgb * t.a, t.a); s += w; } aus = c / s * uWeich; }`;
/* Zeichnung auf dem Hallenboden und im Raum: jede Linie wächst entlang ihres Wegs */
const LINIEV = `precision highp float; in vec3 position; in vec4 aWeg; uniform mat4 viewMatrix, projectionMatrix; uniform vec3 uBuehne; uniform float uDicke; out vec2 vW; out float vArt;
void main() { vec4 a = projectionMatrix * viewMatrix * vec4(position + uBuehne, 1.); vW = aWeg.xy; vArt = aWeg.z; gl_Position = a; }`;
const LINIEF = `precision highp float; in vec2 vW; in float vArt; uniform float uZug, uHoch, uKraft; uniform vec3 uRot, uTinte; layout(location = 0) out vec4 aus;
void main() { float z = vArt > 1.5 ? uHoch : uZug; if (vW.x > z) discard; float a = uKraft * (vArt > 1.5 ? .8 : 1.); vec3 c = vArt > .5 && vArt < 1.5 ? uTinte : uRot; aus = vec4(c * a, a); }`;
/* Feiner Sägestaub: steigt am Blatt auf und verschwindet im Saugmaul, die Zeit kommt vom Scrollstand */
const STAUBV = `precision highp float; in vec3 position; in vec4 aSaat, aSaat2; uniform mat4 viewMatrix, projectionMatrix, modelMatrix; uniform vec3 uQuelle, uMaul; uniform vec4 uZeit; out float vK;
void main() {
  float t = aSaat2.w < 1. ? uZeit.x : aSaat2.w < 2. ? uZeit.y : aSaat2.w < 3. ? uZeit.z : uZeit.w; t = clamp((t - aSaat.w * .5) / .5, 0., 1.); vK = sin(3.1416 * t) * (.16 + .3 * aSaat2.x);
  vec3 a = uQuelle + vec3((aSaat.x - .75) * .13, 0., (aSaat.y - .5) * .02), b = uMaul + vec3(0., (aSaat.y - .5) * .07, (aSaat.z - .5) * .18), p = mix(a, b, t * t * (1.6 - .6 * t));
  p.y += sin(3.1416 * sqrt(t)) * (.02 + .07 * aSaat2.y); p.z += sin(3.1416 * t) * (aSaat.z - .5) * .16;
  vec4 v = viewMatrix * vec4(p, 1.); v.xy += position.xy * (.0008 + .0011 * aSaat2.z) * step(.001, vK); gl_Position = projectionMatrix * v;
}`;
const STAUBF = `${KOPF} in float vK; void main() { aus = vec4(film(vec3(.86, .70, .48) * .9 * uTag) * vK, vK); }`;

/* ---------- Laden ---------- */
async function entpacke(a) { const roh = new Uint8Array(await a.arrayBuffer()); return roh[0] !== 0x1f ? roh.buffer : new Response(new Blob([roh]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(); }
function lies(puffer, meta) {
  let o = 0; const n = meta.ecken;
  const spalten = (Typ, breite, ziel, delta, m = n, aus = new Typ(m * ziel), ab = 0) => { for (let s = 0; s < breite; s++) { const q = new Typ(puffer, o, m); o += q.byteLength; let v = 0; for (let i = 0; i < m; i++) { v = delta ? v + q[i] : q[i]; aus[i * ziel + s + ab] = v; } } return aus; };
  const p = spalten(Uint16Array, 3, 4, true); spalten(Uint16Array, 1, 4, true, n, p, 3);
  const d = { p, n: spalten(Int16Array, 2, 2), uv: spalten(Uint16Array, 2, 2, true), ton: spalten(Uint8Array, 4, 4, true), licht: spalten(Uint8Array, 3, 4, true) };
  const h = Math.ceil(meta.tafel / TB); d.tafel = spalten(Uint8Array, 3, 4, true, meta.tafel, new Uint8Array(TB * h * 4)); d.tafelHoehe = h; if (o % 4) o += 4 - (o % 4);
  const q = new Int32Array(puffer, o, meta.indizes), idx = new Uint32Array(meta.indizes); let v = 0; for (let i = 0; i < idx.length; i++) idx[i] = v += q[i]; d.idx = idx; return d;
}
const hol = async (url) => { const a = await fetch(url); if (!a.ok) throw new Error(url); return a; };
const bild = async (name) => createImageBitmap(await (await hol(new URL(name + VER, ORT))).blob(), { colorSpaceConversion: 'none', premultiplyAlpha: 'none' });
const warte = () => new Promise((f) => setTimeout(f));

export async function ladeWerk(canvas, { sparsam = false, dichte = 0 } = {}) {
  if (typeof DecompressionStream === 'undefined') throw new Error('Browser zu alt');
  const nah = (n) => (sparsam ? `${n}-m.webp` : n === 'planke' ? 'planke.webp' : `../wand/${n}.webp`);
  const [meta, puffer, holz, licht, beton, planke, fichte, hirn, faser, folie] = await Promise.all([hol(new URL('werk.json' + VER, ORT)).then((r) => r.json()), hol(new URL('werk.bin' + VER, ORT)).then(entpacke),
    ...['holz.webp', 'licht.webp', '../halle/beton.webp', ...['planke', 'fichte', 'hirnholz', 'faser', 'folie'].map(nah)].map(bild)]);
  await warte(); const d = lies(puffer, meta); await warte();

  const r = new T.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance', stencil: false });
  r.outputColorSpace = T.LinearSRGBColorSpace; r.autoClear = false; r.setClearColor(0xb9b4ad, 1); r.info.autoReset = false;
  const textur = (b, { srgb = false, mip = true, wdh = true, an = sparsam ? 4 : 8 } = {}) => { const t = new T.Texture(b); t.flipY = false; t.colorSpace = srgb ? T.SRGBColorSpace : ''; t.generateMipmaps = mip; t.minFilter = mip ? T.LinearMipmapLinearFilter : T.LinearFilter; t.wrapS = t.wrapT = wdh ? T.RepeatWrapping : T.ClampToEdgeWrapping; t.anisotropy = mip ? an : 1; t.needsUpdate = true; return t; };
  const s = { srgb: true }, N = meta.bauteile.length, lage = new Float32Array(N * 16), tLage = new T.DataTexture(lage, 4, N, T.RGBAFormat, T.FloatType), tTafel = new T.DataTexture(d.tafel, TB, d.tafelHoehe, T.RGBAFormat);
  tLage.minFilter = tLage.magFilter = tTafel.minFilter = tTafel.magFilter = T.NearestFilter; tLage.needsUpdate = tTafel.needsUpdate = true;
  const B = new T.Vector3(BUEHNE.x, 0, BUEHNE.z), f = meta.flaechen, k4 = (n) => new T.Vector4(...f[n].uv);
  const u = {
    uSpiegel: { value: 0 }, uFern: { value: new T.Vector2(0, 0) }, uMaxE: { value: meta.maxE }, uMaxK: { value: meta.maxK }, uAuge: { value: new T.Vector3() }, uTag: { value: 1 }, uFein: { value: 1 }, uBuehne: { value: B }, uUv: { value: new T.Vector2(...meta.uv) }, uTeilspanne: { value: meta.spanne }, 
    uMin: { value: new T.Vector3(...meta.min) }, uSpanne: { value: new T.Vector3(...meta.max.map((x, i) => x - meta.min[i])) }, uSh: { value: meta.sh.map((x) => new T.Vector3(...x)) }, uLage: { value: tLage }, uTafel: { value: tTafel },
    uHolz: { value: textur(holz, s) }, uKarten: { value: textur(licht, { mip: false, wdh: false }) }, uBeton: { value: textur(beton) }, uPlanke: { value: textur(planke, { ...s, an: 8 }) }, uFichte: { value: textur(fichte, s) }, uHirn: { value: textur(hirn, s) }, uFaser: { value: textur(faser, s) }, uFolie: { value: textur(folie) },
    uBild: { value: null }, uAufl: { value: new T.Vector2(1, 1) },
  };
  const stoff = (v, fr, eigene = {}, werte = {}) => new T.RawShaderMaterial({ glslVersion: T.GLSL3, vertexShader: v, fragmentShader: fr, uniforms: { ...u, ...eigene }, ...werte });
  const durch = { transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor, premultipliedAlpha: true };
  const dingFest = stoff(FEST, DING.replace('SCHNITTEIN', '').replace('SCHNITTAUS', '').replace('MATT', 'vLicht')), dingTeil = stoff(TEIL, DING.replace('SCHNITTEIN', 'in float vSchnitt;').replace('SCHNITTAUS', 'if (vSchnitt < 0.) discard;').replace('MATT', 'mix(vLicht * vec3(.86, .84, .78), vec3(5., 3.3, 1.7), vHitze)'), {}, { side: T.DoubleSide });
  const glasFest = stoff(FEST, GLAS, {}, durch), glasTeil = stoff(TEIL, GLAS, {}, durch);

  const fest = new T.Scene(), bewegt = new T.Scene(), spiegel = new T.Scene(), attr = { position: new T.BufferAttribute(d.p, 4, true), aN: new T.BufferAttribute(d.n, 2, true), aUv: new T.BufferAttribute(d.uv, 2, true), aTon: new T.BufferAttribute(d.ton, 4, true), aLicht: new T.BufferAttribute(d.licht, 4, true) };
  const netze = {}, ab = {};
  for (const t of meta.teile) {
    const g = new T.BufferGeometry(); for (const [n, a] of Object.entries(attr)) if (t.fest || n !== 'aLicht') g.setAttribute(n, a);
    g.setIndex(new T.BufferAttribute(d.idx.subarray(t.iab, t.iab + t.dreiecke * 3).map((x) => x + t.ab), 1)); ab[t.name] = t.ab;
    const glas = t.name.endsWith('-glas'), o = new T.Mesh(g, t.fest ? (glas ? glasFest : dingFest) : glas ? glasTeil : dingTeil); o.matrixAutoUpdate = false; o.frustumCulled = false; o.renderOrder = glas ? 5 : 0; (t.fest ? fest : bewegt).add(o); (netze[t.name] ??= []).push(o);
    if (!glas) { const q = new T.Mesh(g, o.material); q.scale.y = -1; q.updateMatrix(); q.matrixAutoUpdate = false; q.frustumCulled = false; spiegel.add(q); netze[t.name].push(q); }
  }
  /* Boden mit den Schatten der Bühne, linke Wand */
  const le = f.leer, boden = { uRahmen: { value: new T.Vector4(le.o[0], le.o[2], le.u[0], le.v[2]) }, uK0: { value: k4('leer') }, uK1: { value: k4('leer') }, uK2: { value: k4('leer') }, uKW: { value: k4('Zw' in f ? 'Zw' : 'leer') }, uGew: { value: new T.Vector4(1, 0, 0, 0) }, uGlanz: { value: 0.62 } };
  for (const name of ['boden', 'wand']) {
    const q = f[name], O = new T.Vector3(...q.o), U = new T.Vector3(...q.u), V = new T.Vector3(...q.v), g = new T.BufferGeometry(), po = [], uv = [];
    for (const [a, b] of [[0, 0], [1, 0], [1, 1], [0, 1]]) { po.push(...O.clone().addScaledVector(U, a).addScaledVector(V, b).toArray()); const [x, y] = q.dreh ? [b, a] : [a, b]; uv.push(q.uv[0] + x * q.uv[2], q.uv[1] + y * q.uv[3]); }
    g.setAttribute('position', new T.BufferAttribute(new Float32Array(po), 3)); g.setAttribute('uv', new T.BufferAttribute(new Float32Array(uv), 2)); g.setIndex([0, 1, 2, 0, 2, 3]);
    const m = stoff(FLAECHE, name === 'boden' ? BODEN : PUTZ, { uTon: { value: new T.Vector3(...q.ton) }, ...(name === 'boden' ? boden : {}) }), o = new T.Mesh(g, m); o.frustumCulled = false; fest.add(o);
    if (name === 'wand') { const x = new T.Mesh(g, m); x.scale.y = -1; x.updateMatrix(); x.frustumCulled = false; spiegel.add(x); }
  }
  /* Zeichnung */
  const zl = zeichnung(), gl = new T.BufferGeometry(); gl.setAttribute('position', new T.BufferAttribute(zl.pos, 3)); gl.setAttribute('aWeg', new T.BufferAttribute(zl.weg, 4)); gl.setIndex(new T.BufferAttribute(zl.idx, 1));
  const mLinie = stoff(LINIEV, LINIEF, { uZug: { value: 0 }, uHoch: { value: 0 }, uKraft: { value: 1 }, uRot: { value: new T.Vector3(0.66, 0.27, 0.18) }, uTinte: { value: new T.Vector3(0.11, 0.106, 0.114) } }, { ...durch }), linien = new T.Mesh(gl, mLinie); linien.frustumCulled = false; linien.renderOrder = 2; bewegt.add(linien);
  /* Staub */
  const ns = sparsam ? 360 : 800, gs = new T.InstancedBufferGeometry(); gs.setAttribute('position', new T.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)); gs.setIndex([0, 1, 2, 0, 2, 3]); gs.instanceCount = ns;
  { let w = 99; const z = () => (w = (w * 16807) % 2147483647) / 2147483647, a = new Float32Array(ns * 4), b = new Float32Array(ns * 4); for (let i = 0; i < ns; i++) { a.set([z(), z(), z(), z()], i * 4); b.set([z(), z(), z(), i % 4], i * 4); } gs.setAttribute('aSaat', new T.InstancedBufferAttribute(a, 4)); gs.setAttribute('aSaat2', new T.InstancedBufferAttribute(b, 4)); }
  const mStaub = stoff(STAUBV, STAUBF, { uQuelle: { value: new T.Vector3(LINIE.x, LINIE.y + 0.02, LINIE.saege) }, uMaul: { value: new T.Vector3(LINIE.x - 0.28, 1.05, LINIE.saege) }, uZeit: { value: new T.Vector4() } }, durch), staub = new T.Mesh(gs, mStaub); staub.frustumCulled = false; staub.renderOrder = 6; bewegt.add(staub);

  const kamera = new T.PerspectiveCamera(40, 1, 0.06, 40), ziel = () => new T.WebGLRenderTarget(4, 4, { minFilter: T.LinearMipmapLinearFilter, magFilter: T.LinearFilter, generateMipmaps: true, depthBuffer: true }), rSpiegel = ziel(), rNebel = ziel(), nebel = new T.Scene();
  const mNebel = new T.RawShaderMaterial({ glslVersion: T.GLSL3, vertexShader: QUAD, fragmentShader: NEBEL, uniforms: { uBild: { value: rNebel.texture }, uWeich: { value: 0 }, uAufl: { value: new T.Vector2() } }, ...durch, depthTest: false });
  { const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3)); const o = new T.Mesh(g, mNebel); o.frustumCulled = false; nebel.add(o); }

  let b = 1, h = 1, dpr = 1, dicht = 1; const v = new T.Vector3();
  function groesse(faktor = dicht) {
    dicht = faktor; b = canvas.clientWidth || 1; h = canvas.clientHeight || 1; dpr = dichte || Math.max(1, Math.min(devicePixelRatio, 1.75) * dicht); r.setPixelRatio(dpr); r.setSize(b, h, false);
    const q = sparsam ? 0.42 : 0.5; rSpiegel.setSize(Math.round(b * dpr * q), Math.round(h * dpr * q)); const n = 420 / Math.max(b, h); rNebel.setSize(Math.round(b * n), Math.round(h * n)); mNebel.uniforms.uAufl.value.set(1.5 / (b * n), 1.5 / (h * n));
  }
  /* bild: { kamera: { p, z, fov, sx, sy }, weich, tag, glut, boden: [[name, gewicht] …], warm, zug, hoch, kraft, span: [4] } */
  function stelle(bild) {
    const c = bild.kamera, n = kamera.near, a = b / h, t = Math.tan((c.fov * Math.PI) / 360), hy = t, hx = t * a;
    kamera.position.set(...c.p).add(B); kamera.up.set(0, 1, 0); kamera.lookAt(v.set(...c.z).add(B)); kamera.updateMatrixWorld();
    kamera.projectionMatrix.makePerspective((-hx - c.sx * hx) * n, (hx - c.sx * hx) * n, (hy - c.sy * hy) * n, (-hy - c.sy * hy) * n, n, kamera.far, kamera.coordinateSystem); kamera.projectionMatrixInverse.copy(kamera.projectionMatrix).invert();
    u.uAuge.value.copy(kamera.position); u.uTag.value = bild.tag; tLage.needsUpdate = true;
    const g = boden.uGew.value.set(0, 0, 0, bild.warm), ks = [boden.uK0, boden.uK1, boden.uK2]; bild.boden.slice(0, 3).forEach(([name, w], i) => { ks[i].value.set(...(f[name] ?? f.leer).uv); g.setComponent(i, w); });
    mLinie.uniforms.uZug.value = bild.zug; mLinie.uniforms.uHoch.value = bild.hoch; mLinie.uniforms.uKraft.value = bild.kraft; linien.visible = bild.kraft > 0 && bild.zug > 0;
    mStaub.uniforms.uZeit.value.set(...bild.span); staub.visible = bild.saege && bild.span.some((x) => x > 0 && x < 1);
    for (const [n2, sicht] of Object.entries(bild.netze)) for (const o of netze[n2] ?? []) o.visible = sicht;
    zustand.weich = bild.weich; zustand.fern = bild.fern;
  }
  const zustand = { weich: 0 };
  function zeichne() {
    r.info.reset(); const w = zustand.weich;
    { u.uSpiegel.value = 1; u.uBild.value = null; r.setRenderTarget(rSpiegel); r.clear(); r.render(spiegel, kamera); u.uSpiegel.value = 0; }
    u.uBild.value = rSpiegel.texture; r.getDrawingBufferSize(u.uAufl.value);
    if (w > 0) { const a = u.uAufl.value.clone(); u.uAufl.value.set(rNebel.width, rNebel.height); r.setRenderTarget(rNebel); r.clear(); u.uFern.value.set(...zustand.fern); r.render(fest, kamera); u.uFern.value.set(0, 0); u.uAufl.value.copy(a); }
    r.setRenderTarget(null); r.clear(); r.render(fest, kamera);
    if (w > 0) { mNebel.uniforms.uWeich.value = w; r.render(nebel, kamera); }
    r.render(bewegt, kamera);
  }
  /* Punkt der Bühne → Bildpunkt */
  const punkt = (p) => { v.set(...p).add(B).project(kamera); return [(v.x * 0.5 + 0.5) * b, (0.5 - v.y * 0.5) * h, v.z < 1]; };
  groesse();
  return { meta, lage, ab, stelle, zeichne, groesse, punkt, renderer: r, get dichte() { return dpr; }, get zahlen() { return { ...r.info.render }; } };
}

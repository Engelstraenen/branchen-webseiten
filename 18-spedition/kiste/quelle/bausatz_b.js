// Bausatz für See und Luft (Teil B): Teile sammeln, Häute über Gitter spannen, Beschriftung malen, ein Stoff für alles.
// Maße in Metern, y oben. Jede Geometrie trägt position, normal, color, stoff (Rauheit, Metall, Art) und uv (Schildertafel).
import {
  BoxGeometry, BufferAttribute, BufferGeometry, CanvasTexture, Color, CylinderGeometry, DataTexture, Euler, LatheGeometry, LinearFilter, LinearMipmapLinearFilter, Matrix4, MeshStandardMaterial,
  Quaternion, RepeatWrapping, RGBAFormat, SphereGeometry, SRGBColorSpace, UnsignedByteType, Vector2, Vector3,
} from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export const PI = Math.PI;
export const klemm = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const misch = (a, b, t) => a + (b - a) * t;
export const stufe = (a, b, x) => { x = klemm((x - a) / (b - a)); return x * x * (3 - 2 * x); };
export const zufall = (saat) => () => { saat = (saat + 0x6d2b79f5) | 0; let t = Math.imul(saat ^ (saat >>> 15), 1 | saat); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

// Oberflächenarten, die der Stoff unten kennt
export const ART = { glatt: 0, rumpf: 1, wellblech: 2, flieger: 3, blech: 4, alu: 5 };

/* ---------- Schildertafel ---------- */
const N = 1024;
export const FELD = { weiss: [0, 0, 32, 32], schiffsname: [0, 40, 1024, 96], reederei: [0, 144, 1024, 176], cname: [0, 330, 512, 96], cdaten: [520, 330, 240, 200], warn: [770, 330, 120, 120], fluglinie: [0, 540, 1024, 170], tiefgang: [900, 330, 60, 200], hersteller: [0, 440, 512, 60], schild: [0, 720, 300, 200], kennung: [320, 720, 400, 90], scheibe: [740, 720, 200, 200] };
export const imFeld = (name, u, v) => { const [x, y, b, h] = FELD[name]; return [(x + 1 + u * (b - 2)) / N, 1 - (y + 1 + (1 - v) * (h - 2)) / N]; };
const LEER = imFeld('weiss', 0.5, 0.5);
let tafel;
export function schildertafel() {
  if (tafel) return tafel;
  const c = document.createElement('canvas'); c.width = c.height = N; const x = c.getContext('2d'), F = (n) => FELD[n];
  x.fillStyle = '#fff'; x.fillRect(0, 0, N, N);
  const schrift = (n, text, grad, farbe, weite = 0, stil = '700', lage = 0.5) => { const [a, b, w, h] = F(n); x.save(); x.beginPath(); x.rect(a, b, w, h); x.clip(); x.fillStyle = farbe; x.font = `${stil} ${grad}px "Helvetica Neue", Arial, sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; try { x.letterSpacing = `${weite}px`; } catch { /* ältere Browser */ } x.fillText(text, a + w / 2 + weite / 2, b + h * lage, w - 8); x.restore(); };
    // Am Rumpf stehen die Buchstaben schwarz auf Weiß, der Stoff macht daraus helle Farbe auf der Bordwand
  schrift('schiffsname', 'LADEMETER HALLIG', 74, '#000', 14, '600');
  schrift('reederei', 'LADEMETER', 158, '#000', 34, '800', 0.54);
  schrift('cname', 'Lademeter', 78, '#0f5e6b', 0, '700');
  { const [a, b, w] = F('cdaten'); x.fillStyle = '#39454b'; x.font = '600 25px "Helvetica Neue", Arial, sans-serif'; x.fillText('LDMU 471 108 4', a + 10, b + 30, w - 20); x.font = '600 22px "Helvetica Neue", Arial, sans-serif'; x.fillText('45G1', a + 10, b + 60); x.font = '500 15px "Helvetica Neue", Arial, sans-serif'; ['MAX GR.   30 480 KG', 'TARE       3 890 KG', 'NET       26 590 KG', 'CU.CAP.   76,4 CU.M'].forEach((t, i) => x.fillText(t, a + 10, b + 92 + i * 24, w - 20)); }
  { const [a, b, w, h] = F('warn'); x.strokeStyle = '#39454b'; x.lineWidth = 6; x.strokeRect(a + 8, b + 8, w - 16, h - 16); x.beginPath(); x.moveTo(a + w / 2, b + 24); x.lineTo(a + w - 26, b + h - 28); x.lineTo(a + 26, b + h - 28); x.closePath(); x.stroke(); }
  schrift('fluglinie', 'Lademeter', 168, '#0f5e6b', -2, '700', 0.5);
  { const [a, b, w, h] = F('tiefgang'); x.fillStyle = '#000'; x.font = '700 24px "Helvetica Neue", Arial, sans-serif'; for (let i = 0; i < 6; i++) x.fillText(`${12 - i * 2}M`, a + 6, b + 28 + i * (h - 34) / 5.4, w - 8); }
  schrift('hersteller', 'AIR CARGO · MAX 6 804 KG', 32, '#4b565b', 1, '600');
  { const [a, b, w, h] = F('schild'); x.fillStyle = '#eef0ee'; x.fillRect(a, b, w, h); x.fillStyle = '#0f5e6b'; x.fillRect(a, b, w, 46); x.fillStyle = '#5b676c'; for (let i = 0; i < 5; i++) x.fillRect(a + 20, b + 70 + i * 24, w * (0.55 + 0.3 * ((i * 37) % 10) / 10), 7); }
  schrift('kennung', 'D-ALDM', 72, '#2f3c42', 2, '600');
  { const [a, b, w, h] = F('scheibe'); const g = x.createLinearGradient(a, b, a + w * 0.3, b + h); g.addColorStop(0, '#5e7078'); g.addColorStop(0.5, '#2a353b'); g.addColorStop(1, '#151c20'); x.fillStyle = g; x.fillRect(a, b, w, h); }
  tafel = new CanvasTexture(c); tafel.colorSpace = SRGBColorSpace; tafel.anisotropy = 8; tafel.generateMipmaps = true; tafel.minFilter = LinearMipmapLinearFilter; tafel.magFilter = LinearFilter; return tafel;
}

/* ---------- Rauschkachel 256², nahtlos: R weich, G mittel, B fein, A Zellen (Rost, Schaum) ---------- */
let kachel;
export function rauschkachel() {
  if (kachel) return kachel;
  const n = 256, d = new Uint8Array(n * n * 4), r = zufall(77), G = (k) => { const a = new Float32Array(k * k); for (let i = 0; i < a.length; i++) a[i] = r(); return a; };
  const lage = (k) => { const g = G(k), o = new Float32Array(n * n), s = k / n; for (let y = 0; y < n; y++) { const fy = y * s, iy = fy | 0; let ty = fy - iy; ty = ty * ty * (3 - 2 * ty); const a = iy * k, b = ((iy + 1) % k) * k; for (let x = 0; x < n; x++) { const fx = x * s, ix = fx | 0; let tx = fx - ix; tx = tx * tx * (3 - 2 * tx); const jx = (ix + 1) % k; o[y * n + x] = misch(misch(g[a + ix], g[a + jx], tx), misch(g[b + ix], g[b + jx], tx), ty); } } return o; };
  const L = [4, 8, 16, 32, 64, 128].map(lage), P = Array.from({ length: 90 }, () => [r() * n, r() * n]);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const i = y * n + x; let a = 1e9, b = 1e9; for (const [px, py] of P) { let u = Math.abs(px - x), v = Math.abs(py - y); if (u > n / 2) u = n - u; if (v > n / 2) v = n - v; const q = u * u + v * v; if (q < a) { b = a; a = q; } else if (q < b) b = q; }
    d[i * 4] = 255 * (0.5 * L[0][i] + 0.27 * L[1][i] + 0.14 * L[2][i] + 0.09 * L[3][i]); d[i * 4 + 1] = 255 * (0.45 * L[2][i] + 0.33 * L[3][i] + 0.22 * L[4][i]); d[i * 4 + 2] = 255 * (0.5 * L[4][i] + 0.5 * L[5][i]); d[i * 4 + 3] = 255 * klemm((Math.sqrt(b) - Math.sqrt(a)) / 12);
  }
  kachel = new DataTexture(d, n, n, RGBAFormat, UnsignedByteType); kachel.wrapS = kachel.wrapT = RepeatWrapping; kachel.generateMipmaps = true; kachel.minFilter = LinearMipmapLinearFilter; kachel.magFilter = LinearFilter; kachel.anisotropy = 8; kachel.needsUpdate = true; return kachel;
}

/* ---------- Teile sammeln ---------- */
const c = new Color(), m = new Matrix4(), q = new Quaternion(), e = new Euler(), eins = new Vector3(1, 1, 1);
const ECKE = (() => {
  const t = [], ach = [[0, 1, 2], [1, 2, 0], [2, 0, 1]];
  for (const [a, b, d] of ach) for (const s of [-1, 1]) { const E = (p, r) => { const v = [0, 0, 0]; v[a] = s; v[b] = p; v[d] = r; return [...v, a]; }; const k = [E(-1, -1), E(1, -1), E(1, 1), E(-1, 1)]; t.push(...(s > 0 ? [k[0], k[1], k[2], k[0], k[2], k[3]] : [k[0], k[2], k[1], k[0], k[3], k[2]])); }
  for (const [a, b, d] of ach) for (const s of [-1, 1]) for (const r of [-1, 1]) { const E = (p, n) => { const v = [0, 0, 0]; v[a] = p; v[b] = s; v[d] = r; return [...v, n]; }; const k = [E(-1, b), E(1, b), E(1, d), E(-1, d)]; t.push(...(s * r > 0 ? [k[0], k[2], k[1], k[0], k[3], k[2]] : [k[0], k[1], k[2], k[0], k[2], k[3]])); }
  for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) { const k = [0, 1, 2].map((a) => [x, y, z, a]); t.push(...(x * y * z > 0 ? k : [k[0], k[2], k[1]])); }
  return t;
})();
// Quader mit gebrochener Kante, das Licht läuft über die Fase
function fase(b, h, l, r) {
  const n = ECKE.length, p = new Float32Array(n * 3), no = new Float32Array(n * 3), uv = new Float32Array(n * 2), H = [b / 2, h / 2, l / 2];
  ECKE.forEach((k, i) => { const a = k[3]; for (let j = 0; j < 3; j++) p[i * 3 + j] = k[j] * (j === a ? H[j] : H[j] - r); no[i * 3 + a] = k[a]; const [u, v] = a === 0 ? [2, 1] : a === 1 ? [0, 2] : [0, 1]; uv[i * 2] = (k[u] + 1) / 2; uv[i * 2 + 1] = (k[v] + 1) / 2; });
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(p, 3)); g.setAttribute('normal', new BufferAttribute(no, 3)); g.setAttribute('uv', new BufferAttribute(uv, 2)); return g;
}

// Werkstoff: [Farbe, Rauheit, Metall, Art]
export class Satz {
  constructor() { this.t = []; this.f = null; }
  feld(name = null) { this.f = name; return this; }
  rein(geo, w, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
    const g = geo.index ? geo.toNonIndexed() : geo, n = g.attributes.position.count;
    for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'color', 'uv', 'stoff'].includes(k)) g.deleteAttribute(k);
    g.morphAttributes = {}; g.clearGroups(); g.applyMatrix4(m.compose(new Vector3(x, y, z), q.setFromEuler(e.set(rx, ry, rz)), eins));
    if (w) {
      c.set(w[0]); const a = new Float32Array(n * 3), s = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; s[i * 3] = w[1]; s[i * 3 + 1] = w[2] ?? 0; s[i * 3 + 2] = w[3] ?? 0; }
      g.setAttribute('color', new BufferAttribute(a, 3)); g.setAttribute('stoff', new BufferAttribute(s, 3));
      const alt = g.attributes.uv, u = new Float32Array(n * 2); for (let i = 0; i < n; i++) { const t = this.f && alt ? imFeld(this.f, alt.getX(i), alt.getY(i)) : LEER; u[i * 2] = t[0]; u[i * 2 + 1] = t[1]; } g.setAttribute('uv', new BufferAttribute(u, 2));
    }
    this.t.push(g); return this;
  }
  box(w, x, y, z, b, h, l, rund = 0, rx = 0, ry = 0, rz = 0) { return this.rein(rund ? fase(b, h, l, Math.min(rund, b / 2.1, h / 2.1, l / 2.1)) : new BoxGeometry(b, h, l), w, x, y, z, rx, ry, rz); }
  rolle(w, x, y, z, r, l, achse = 'x', teile = 14, r2 = r) { return this.rein(new CylinderGeometry(r2, r, l, teile), w, x, y, z, achse === 'z' ? PI / 2 : 0, 0, achse === 'x' ? PI / 2 : 0); }
  // Profil [Radius, Lage auf der Achse]
  dreh(w, profil, x, y, z, achse = 'y', teile = 20) { return this.rein(new LatheGeometry(profil.map(([r, h]) => new Vector2(Math.max(r, 1e-4), h)), teile), w, x, y, z, achse === 'z' ? PI / 2 : 0, 0, achse === 'x' ? -PI / 2 : 0); }
  ei(w, x, y, z, a, b, l, teile = 16) { const g = new SphereGeometry(1, teile, Math.round(teile * 0.7)); g.scale(a, b, l); return this.rein(g, w, x, y, z); }
  strebe(w, a, b, dick, rohr = 0) {
    const A = new Vector3(...a), B = new Vector3(...b), d = B.clone().sub(A), l = d.length(), g = rohr ? new CylinderGeometry(dick / 2, dick / 2, l, rohr, 1, true) : new BoxGeometry(dick, l, dick);
    g.applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), d.normalize())); return this.rein(g, w, ...A.add(B).multiplyScalar(0.5).toArray());
  }
  draht(w, punkte, dick, seiten = 4) { for (let i = 0; i < punkte.length - 1; i++) this.strebe(w, punkte[i], punkte[i + 1], dick, seiten); return this; }
  flaeche(w, a, b, d, f, uv = [0, 0, 1, 1]) {
    const g = new BufferGeometry(), [u0, v0, u1, v1] = uv; g.setAttribute('position', new BufferAttribute(new Float32Array([...a, ...b, ...d, ...a, ...d, ...f]), 3)); g.setAttribute('uv', new BufferAttribute(new Float32Array([u0, v0, u1, v0, u1, v1, u0, v0, u1, v1, u0, v1]), 2)); g.computeVertexNormals(); return this.rein(g, w);
  }
  /* Gewölbte Haut über ein Gitter P(i, j), i = 0..n, j = 0..k. stoff(i, j) -> Werkstoff je Masche (null = Loch), feld/uv für Schilder.
     Kanten über `knick` Grad bleiben scharf, um dreht die Außenseite. */
  haut(P, n, k, { stoff, uv, feld, knick = 38, um = false, ring = false }) {
    const pt = []; for (let i = 0; i <= n; i++) { pt.push([]); for (let j = 0; j <= k; j++) pt[i].push(P(i, j)); }
    const M = [], sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], s = um ? -1 : 1;
    for (let i = 0; i < n; i++) { M.push([]); for (let j = 0; j < k; j++) { const u = sub(pt[i + 1][j + 1], pt[i][j]), v = sub(pt[i][j + 1], pt[i + 1][j]), x = [(u[1] * v[2] - u[2] * v[1]) * s, (u[2] * v[0] - u[0] * v[2]) * s, (u[0] * v[1] - u[1] * v[0]) * s], l = Math.hypot(...x); M[i].push(l > 1e-9 ? [x[0] / l, x[1] / l, x[2] / l] : null); } }
    const grenze = Math.cos(knick * PI / 180), p = [], no = [], fa = [], st = [], t = [];
    const normal = (i, j, a, b) => { const o = M[i][j], r = [0, 0, 0]; for (let x = a - 1; x <= a; x++) for (let y = b - 1; y <= b; y++) { const w = M[x]?.[ring ? (y + k) % k : y]; if (w && w[0] * o[0] + w[1] * o[1] + w[2] * o[2] > grenze) { r[0] += w[0]; r[1] += w[1]; r[2] += w[2]; } } const l = Math.hypot(...r) || 1; return [r[0] / l, r[1] / l, r[2] / l]; };
    for (let i = 0; i < n; i++) for (let j = 0; j < k; j++) {
      const w = typeof stoff === 'function' ? stoff(i, j) : stoff; if (!w || !M[i][j]) continue; c.set(w[0]); const fe = typeof feld === 'function' ? feld(i, j) : feld;
      for (const [a, b] of um ? [[0, 0], [1, 1], [1, 0], [0, 0], [0, 1], [1, 1]] : [[0, 0], [1, 0], [1, 1], [0, 0], [1, 1], [0, 1]]) { p.push(...pt[i + a][j + b]); no.push(...normal(i, j, i + a, j + b)); fa.push(c.r, c.g, c.b); st.push(w[1], w[2] ?? 0, w[3] ?? 0); t.push(...(fe ? imFeld(fe, ...uv(i + a, j + b)) : LEER)); }
    }
    const g = new BufferGeometry(); for (const [name, d, z] of [['position', p, 3], ['normal', no, 3], ['color', fa, 3], ['stoff', st, 3], ['uv', t, 2]]) g.setAttribute(name, new BufferAttribute(new Float32Array(d), z)); return this.rein(g, null);
  }
  // Alles, was tu() baut, zusätzlich an x = 0 gespiegelt
  spiegel(tu) {
    const von = this.t.length; tu(); const neu = this.t.slice(von);
    for (const g of neu) { const h = g.clone(); for (const name of ['position', 'normal']) { const a = h.attributes[name].array; for (let i = 0; i < a.length; i += 3) a[i] *= -1; } for (const name of Object.keys(h.attributes)) { const { array: a, itemSize: z } = h.attributes[name]; for (let i = 0; i < a.length; i += 3 * z) for (let d = 0; d < z; d++) { const v = a[i + z + d]; a[i + z + d] = a[i + 2 * z + d]; a[i + 2 * z + d] = v; } } this.t.push(h); }
    return this;
  }
  teil(geo, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) { return this.rein(geo.clone(), null, x, y, z, rx, ry, rz); }
  fertig() { const g = mergeGeometries(this.t, false); g.computeBoundingSphere(); return g; }
}

/* ---------- Ein Stoff für Schiff, Container und Flugzeug ----------
   tauch: Uniforms der Unterwasseransicht { uLinie, … } aus seeluft.js, ohne sie bleibt der Stoff rein über Wasser. */
export const TAUCH_AUS = { uTauch: { value: 0 } };
export function stoff({ tauch = null, instanzen = false, gegen = { value: new Color(0.30, 0.31, 0.31) }, ...rest } = {}) { // gegen: Licht, das Wasser oder Boden von unten zurückwirft
  const mat = new MeshStandardMaterial({ vertexColors: true, map: schildertafel(), roughness: 1, metalness: 1, ...rest });
  mat.onBeforeCompile = (s) => {
    s.uniforms.uRausch = { value: rauschkachel() }; s.uniforms.uGegen = gegen; if (tauch) Object.assign(s.uniforms, tauch.uniforms);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 stoff; varying vec3 vStoff, vOrt, vNo, vWelt; varying float vLos;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vStoff=stoff; vOrt=position; vNo=normal; vLos=0.;
        #ifdef USE_INSTANCING
          vLos=fract(sin(dot(instanceMatrix[3].xyz,vec3(12.7,31.1,7.3)))*917.3);
          vWelt=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
        #else
          vWelt=(modelMatrix*vec4(position,1.)).xyz;
        #endif`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying vec3 vStoff, vOrt, vNo, vWelt; varying float vLos; uniform sampler2D uRausch; uniform vec3 uGegen;
      float fuge(float x,float p,float b){ x=abs(fract(x/p+.5)-.5)*p; float w=fwidth(x)+1e-4; return smoothstep(b+w,b-w*.4,x)*clamp(b*3./w,0.,1.); }
      ${tauch ? tauch.kopf : ''}`)
      .replace('#include <map_fragment>', `#include <map_fragment>
        int art=int(vStoff.z+.5); vec3 an=abs(vNo); float rauh=vStoff.x, met=vStoff.y; vec3 stups=vec3(0.);
        float fern=length(vViewPosition);
        if(art==1){ diffuseColor.rgb=mix(vColor.rgb,vec3(.74,.73,.70),smoothstep(.7,.3,texture2D(map,vMapUv).r)); // Schiffswand: Plattengänge, Beulen zwischen den Spanten, Rostfahnen, Salz über der Wasserlinie
          vec2 u=vec2(vOrt.z,vOrt.y); vec4 g=texture2D(uRausch,u*.011), f=texture2D(uRausch,u*vec2(.09,.012)+.3), k=texture2D(uRausch,u*.13);
          float naht=max(fuge(vOrt.y+1.1,2.7,.012),fuge(vOrt.z+step(1.35,mod(vOrt.y+1.1,5.4))*4.5,9.,.012));
          diffuseColor.rgb*=.86+.34*g.r; diffuseColor.rgb*=1.-.30*naht;
          float salz=smoothstep(5.5,.0,vOrt.y)*smoothstep(-.4,.3,vOrt.y)*smoothstep(.36,.62,f.g*.7+k.r*.3); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.42,.44,.43),salz*.30);
          float fahne=smoothstep(.60,.78,texture2D(uRausch,vec2(vOrt.z*.21,vOrt.y*.013+.1)).b)*smoothstep(.45,.62,g.g); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.20,.115,.07),fahne*.38);
          float algen=smoothstep(.9,-.6,vOrt.y+(k.g-.5)*1.6)*smoothstep(-2.6,-.4,vOrt.y); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.055,.075,.06),algen*.7);
          float s1=fract(vOrt.z/.82)-.5; stups.z=s1*.07*smoothstep(.5,.3,abs(s1))*smoothstep(.22,.05,fwidth(vOrt.z))*(.3+g.g); stups.y=(k.r-.5)*.05-(fract((vOrt.y+1.1)/2.7)-.5)*.03; rauh+=.22*(f.g-.5)+.18*salz;
        } else if(art==2){ // Containerwand: Sicken stehen, der Schmutz läuft herunter
          float q=an.x>an.z?vOrt.z:vOrt.x; vec4 g=texture2D(uRausch,vec2(q*.07+vLos*7.,vOrt.y*.05+vLos*3.)), f=texture2D(uRausch,vec2(q*.55+vLos*5.,vOrt.y*.035+vLos));
          if(an.y<.5&&vStoff.z>1.5&&vStoff.z<2.2){ float p=q/.278, t=fract(p); float flanke=smoothstep(.10,.16,t)*smoothstep(.36,.30,t)-smoothstep(.60,.66,t)*smoothstep(.86,.80,t); float nah=smoothstep(1.,.25,fwidth(p)); if(an.x>an.z) stups.z=flanke*.62*nah; else stups.x=flanke*.62*nah; diffuseColor.rgb*=1.-.13*nah*smoothstep(.34,.40,t)*smoothstep(.62,.56,t); }
          diffuseColor.rgb*=.80+.36*g.r; diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.72,.62,.52),smoothstep(.45,.95,f.b)*.45); vec4 h2=texture2D(uRausch,vec2(q,vOrt.y)*.31+vLos*9.); float rost=smoothstep(.62,.86,g.g*.45+h2.g*.35+f.b*.25); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.17,.085,.05),rost*.55); rauh+=.2*(g.g-.5)+.25*rost;
        } else if(art==3||art==6){ // Flugzeughaut: Blechstöße, Nietreihen, leichte Welligkeit
          if(art==6){ float yo=vOrt.y; float sb=.16+.10*smoothstep(-6.,-30.,vOrt.z); float ys=6.55+.9*smoothstep(-16.,-32.,vOrt.z); float ww=fwidth(yo)+.002; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.0048,.1119,.1470),smoothstep(sb+ww,sb-ww,abs(yo-ys))*step(vOrt.z,26.72)*step(1.5,abs(vOrt.x)+step(vOrt.z,-20.)*2.)); }
          float um=art==6?atan(vOrt.x,vOrt.y-6.)*3.5:vOrt.x*1.1; float s1=max(fuge(vOrt.z,3.05,.006),fuge(um+.4,1.72,.006)*step(an.z,.75)); vec4 g=texture2D(uRausch,vec2(vOrt.z,um)*.035);
          diffuseColor.rgb*=1.-.26*s1; diffuseColor.rgb*=.955+.075*g.r; float niet=(1.-smoothstep(.010,.018,abs(abs(fract(vOrt.z/3.05+.5)-.5)*3.05-.05)))*step(.5,fract(um*9.))*smoothstep(26.,8.,fern); diffuseColor.rgb*=1.-.13*niet; stups.xy=(vec2(g.g,g.b)-.5)*.018; stups.z=(texture2D(uRausch,vec2(vOrt.z,um)*.09).g-.5)*.02; rauh+=.12*(g.g-.5);
        } else if(art==4){ // Blech und Deck: Schmutz in den Flächen
          vec4 g=texture2D(uRausch,(an.y>.6?vOrt.xz:an.x>.6?vOrt.zy:vOrt.xy)*.13); diffuseColor.rgb*=.80+.40*g.r; diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.62,.55,.48),smoothstep(.45,.95,g.g)*.45); rauh+=.3*(g.g-.5);
        } else if(art==5){ // gebürstetes, benutztes Aluminium
          vec4 g=texture2D(uRausch,vOrt.zx*vec2(.25,.6)), f=texture2D(uRausch,vec2(vOrt.x*3.1,vOrt.z*.2+vOrt.y)); diffuseColor.rgb*=.76+.32*g.r+.22*(f.b-.5); rauh+=.34*(g.g-.5)+.2*(f.b-.5); stups=vec3((f.b-.5)*.12,0.,0.);
        }
        ${tauch ? tauch.farbe : ''}`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=clamp(rauh,.04,1.);').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=clamp(met,0.,1.);')
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        if(dot(stups,stups)>0.){ vec3 dx=dFdx(vOrt), dy=dFdy(vOrt), vx=dFdx(-vViewPosition), vy=dFdy(-vViewPosition); // Stups aus Modellachsen in Sichtachsen drehen
          float a=dot(dx,dx), b=dot(dx,dy), d=dot(dy,dy), det=max(a*d-b*b,1e-12), px=dot(stups,dx), py=dot(stups,dy); vec3 t=vx*(d*px-b*py)/det+vy*(a*py-b*px)/det; normal=normalize(normal+t); }`);
    s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', 'outgoingLight+=diffuseColor.rgb*(1.-metalnessFactor)*uGegen*smoothstep(.25,-.9,inverseTransformDirection(normal,viewMatrix).y);\n#include <opaque_fragment>');
    if (tauch) s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', `#include <opaque_fragment>\n${tauch.ende}`);
  };
  mat.customProgramCacheKey = () => `b${tauch ? tauch.name : ''}`; return mat;
}

// Bausatz für alle Modelle in echter Größe (Meter, y oben) und der Schilder-Atlas (alles Gedruckte).
// Jede Ecke trägt position, normal, color, stoff (Rauheit, Metall, Werkstoffart, Zufall) und uv (Lage im Atlas).
import { BoxGeometry, BufferAttribute, BufferGeometry, CanvasTexture, Color, CylinderGeometry, Euler, LatheGeometry, Matrix4, Quaternion, SRGBColorSpace, Vector2, Vector3 } from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const PI = Math.PI;
export const klemme = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const weich = (x) => x * x * (3 - 2 * x);
export const stufe = (a, b, x) => weich(klemme((x - a) / (b - a)));
export const mix = (a, b, t) => a + (b - a) * t;
export const zufall = (saat) => () => { saat = (saat + 0x6d2b79f5) | 0; let t = Math.imul(saat ^ (saat >>> 15), 1 | saat); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

/* ---------- Werkstoffarten: der Shader in basis.js gibt jeder Art ihre Oberfläche ---------- */
export const ART = { glatt: 0, holzX: 1, holzY: 2, holzZ: 3, beton: 4, alu: 5, tafel: 6, stahl: 7, asphalt: 8, gummi: 9, siebdruck: 10, plane: 11, glas: 12 };

/* ---------- Schilder-Atlas ---------- */
const BREIT = 4096, HOCH = 2048, FELDER = new Map(); let gepackt = false;
// Feld anmelden (beim Laden des Moduls): Name, Breite, Höhe in Pixeln, male(k, b, h) zeichnet in ein eigenes Koordinatensystem
export function schild(name, b, h, male) { if (gepackt) throw new Error(`Schild ${name} zu spät angemeldet`); FELDER.set(name, { b, h, male, x: 0, y: 0 }); }
schild('weiss', 32, 32, () => {});
function packen() {
  if (gepackt) return; gepackt = true; let x = 0, y = 0, z = 0;
  for (const f of [...FELDER.values()].sort((a, c) => c.h - a.h)) { if (x + f.b + 8 > BREIT) { x = 0; y += z; z = 0; } f.x = x + 4; f.y = y + 4; x += f.b + 8; z = Math.max(z, f.h + 8); if (y + f.h + 8 > HOCH) console.warn('Schilder-Atlas voll'); }
}
// Punkt im Feld (u, v von 0 bis 1, v nach oben) als Texturkoordinate
export function imFeld(name, u, v) { packen(); const f = FELDER.get(name); if (!f) throw new Error(`Schild ${name} fehlt`); return [(f.x + 1 + u * (f.b - 2)) / BREIT, 1 - (f.y + 1 + (1 - v) * (f.h - 2)) / HOCH]; }
export const SCHRIFT = '"Helvetica Neue", Helvetica, Arial, "Liberation Sans", sans-serif';
export function tafel(klein) {
  packen(); const s = klein ? 0.5 : 1, bild = document.createElement('canvas'), t = new CanvasTexture(bild); t.colorSpace = SRGBColorSpace; t.anisotropy = 8;
  const leeren = () => { bild.width = bild.height = 0; t.onUpdate = null; }; // nach dem Hochladen Speicher freigeben
  t.userData.male = () => {
    bild.width = BREIT * s; bild.height = HOCH * s; const k = bild.getContext('2d'); k.scale(s, s); k.fillStyle = '#fff'; k.fillRect(0, 0, BREIT, HOCH);
    for (const f of FELDER.values()) { k.save(); k.beginPath(); k.rect(f.x - 4, f.y - 4, f.b + 8, f.h + 8); k.clip(); k.translate(f.x, f.y); f.male(k, f.b, f.h); k.restore(); }
    t.onUpdate = leeren; t.needsUpdate = true;
  }; t.userData.male(); return t; // male() noch einmal, wenn die Grafik verloren war
}
let schreibt = null;
export function schriftbreite(text, gr, dick = 700) { schreibt ||= document.createElement('canvas').getContext('2d'); schreibt.font = `${dick} ${gr}px ${SCHRIFT}`; return schreibt.measureText(text).width; }

/* ---------- Satz ---------- */
const c = new Color(), m = new Matrix4(), q = new Quaternion(), e = new Euler(), eins = new Vector3(1, 1, 1), P0 = new Vector3();
// Quader mit gefasten Kanten: Flächen flach, Fasen mit verlaufenden Normalen, das Licht läuft über die Kante
const ECKE = (() => {
  const t = [], ach = [[0, 1, 2], [1, 2, 0], [2, 0, 1]];
  for (const [a, b, d] of ach) for (const s of [-1, 1]) { const E = (p, r) => { const v = [0, 0, 0]; v[a] = s; v[b] = p; v[d] = r; return [...v, a]; }, k = [E(-1, -1), E(1, -1), E(1, 1), E(-1, 1)]; t.push(...(s > 0 ? [k[0], k[1], k[2], k[0], k[2], k[3]] : [k[0], k[2], k[1], k[0], k[3], k[2]])); }
  for (const [a, b, d] of ach) for (const s of [-1, 1]) for (const r of [-1, 1]) { const E = (p, n) => { const v = [0, 0, 0]; v[a] = p; v[b] = s; v[d] = r; return [...v, n]; }, k = [E(-1, b), E(1, b), E(1, d), E(-1, d)]; t.push(...(s * r > 0 ? [k[0], k[2], k[1], k[0], k[3], k[2]] : [k[0], k[1], k[2], k[0], k[2], k[3]])); }
  for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) { const k = [[x, y, z, 0], [x, y, z, 1], [x, y, z, 2]]; t.push(...(x * y * z > 0 ? k : [k[0], k[2], k[1]])); }
  return t;
})();
export function fase(b, h, l, r) {
  const n = ECKE.length, p = new Float32Array(n * 3), no = new Float32Array(n * 3), uv = new Float32Array(n * 2), H = [b / 2, h / 2, l / 2];
  ECKE.forEach((k, i) => { const a = k[3]; for (let j = 0; j < 3; j++) p[i * 3 + j] = k[j] * (j === a ? H[j] : H[j] - r); no[i * 3 + a] = k[a]; const [u, v] = a === 0 ? [2, 1] : a === 1 ? [0, 2] : [0, 1]; uv[i * 2] = (k[u] * (H[u] - r) / H[u] + 1) / 2; uv[i * 2 + 1] = (k[v] * (H[v] - r) / H[v] + 1) / 2; });
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(p, 3)); g.setAttribute('normal', new BufferAttribute(no, 3)); g.setAttribute('uv', new BufferAttribute(uv, 2)); return g;
}
const RAUH = 0.5;
// Werkstoff = '#farbe' oder [farbe, Rauheit, Metall, Art]
export class Satz {
  constructor(saat = 1) { this.t = []; this.f = null; this.w = zufall(saat); }
  // Nächste Teile bekommen ein Feld aus dem Schilder-Atlas; ohne Namen wieder glatt
  feld(name = null) { this.f = name; return this; }
  rein(geo, stoff, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
    const g = geo.index ? geo.toNonIndexed() : geo, n = g.attributes.position.count; if (!g.attributes.normal) g.computeVertexNormals();
    for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'color', 'uv', 'stoff'].includes(k)) g.deleteAttribute(k);
    g.morphAttributes = {}; g.clearGroups(); g.applyMatrix4(m.compose(P0.set(x, y, z), q.setFromEuler(e.set(rx, ry, rz)), eins));
    const w = Array.isArray(stoff) ? stoff : stoff ? [stoff, RAUH, 0, 0] : null;
    if (w) { c.set(w[0]); const a = new Float32Array(n * 3), s = new Float32Array(n * 4), zf = this.w(); for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; s[i * 4] = w[1] ?? RAUH; s[i * 4 + 1] = w[2] || 0; s[i * 4 + 2] = w[3] || 0; s[i * 4 + 3] = zf; } g.setAttribute('color', new BufferAttribute(a, 3)); g.setAttribute('stoff', new BufferAttribute(s, 4)); }
    if (!g.userData.atlas) { const alt = g.attributes.uv, a = new Float32Array(n * 2), L = imFeld('weiss', 0.5, 0.5); for (let i = 0; i < n; i++) { const t = this.f && alt ? imFeld(this.f, alt.getX(i), alt.getY(i)) : L; a[i * 2] = t[0]; a[i * 2 + 1] = t[1]; } g.setAttribute('uv', new BufferAttribute(a, 2)); }
    this.t.push(g); return this;
  }
  // Quader um (x, y, z); rund = gebrochene Kante
  box(stoff, x, y, z, b, h, l, rund = 0, rx = 0, ry = 0, rz = 0) { return this.rein(rund ? fase(b, h, l, Math.min(rund, b / 2.1, h / 2.1, l / 2.1)) : new BoxGeometry(b, h, l), stoff, x, y, z, rx, ry, rz); }
  // Zylinder, Achse 'x' | 'y' | 'z'
  rolle(stoff, x, y, z, r, l, achse = 'x', teile = 16, r2 = r) { return this.rein(new CylinderGeometry(r2, r, l, teile), stoff, x, y, z, achse === 'z' ? PI / 2 : 0, 0, achse === 'x' ? PI / 2 : 0); }
  // Drehteil: Profil [Radius, Lage auf der Achse]
  dreh(stoff, profil, x, y, z, achse = 'x', teile = 24) { return this.rein(new LatheGeometry(profil.map(([r, h]) => new Vector2(Math.max(r, 1e-4), h)), teile), stoff, x, y, z, achse === 'z' ? PI / 2 : 0, 0, achse === 'x' ? -PI / 2 : 0); }
  // Strebe zwischen zwei Punkten: eckig (dick x dick2) oder als Rohr mit so vielen Seiten
  strebe(stoff, a, b, dick, rohr = 0, dick2 = dick) {
    const A = new Vector3(...a), B = new Vector3(...b), d = B.clone().sub(A), l = d.length(), g = rohr ? new CylinderGeometry(dick / 2, dick / 2, l, rohr, 1, true) : new BoxGeometry(dick, l, dick2);
    g.applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), d.normalize())); return this.rein(g, stoff, ...A.add(B).multiplyScalar(0.5).toArray());
  }
  draht(stoff, punkte, dick, seiten = 5) { for (let i = 0; i < punkte.length - 1; i++) this.strebe(stoff, punkte[i], punkte[i + 1], dick, seiten); return this; }
  // Fläche aus vier Punkten gegen den Uhrzeigersinn, von links unten
  flaeche(stoff, a, b, d, f, uv = [0, 0, 1, 1]) {
    const g = new BufferGeometry(), [u0, v0, u1, v1] = uv; g.setAttribute('position', new BufferAttribute(new Float32Array([...a, ...b, ...d, ...a, ...d, ...f]), 3)); g.setAttribute('uv', new BufferAttribute(new Float32Array([u0, v0, u1, v0, u1, v1, u0, v0, u1, v1, u0, v1]), 2)); g.computeVertexNormals(); return this.rein(g, stoff);
  }
  /* Gewölbte Haut über ein Gitter P(i, j), i = 0..n, j = 0..k. stoff(i, j) -> Werkstoff je Masche (null = Loch),
     uv(i, j) -> Lage im Feld, feld(i, j) -> Feldname. Kanten über „knick“ Grad bleiben scharf. um dreht die Außenseite. */
  haut(P, n, k, { stoff, uv, feld, knick = 38, um = false, ring = false, PN = null }) {
    const pt = []; for (let i = 0; i <= n; i++) { pt.push([]); for (let j = 0; j <= k; j++) pt[i].push(P(i, j)); }
    const ps = PN ? pt.map((z, i) => z.map((_, j) => PN(i, j))) : pt, zf = this.w(), L = imFeld('weiss', 0.5, 0.5);
    const N = [], sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], s = um ? -1 : 1;
    for (let i = 0; i < n; i++) { N.push([]); for (let j = 0; j < k; j++) { const u = sub(ps[i + 1][j + 1], ps[i][j]), v = sub(ps[i][j + 1], ps[i + 1][j]), x = [(u[1] * v[2] - u[2] * v[1]) * s, (u[2] * v[0] - u[0] * v[2]) * s, (u[0] * v[1] - u[1] * v[0]) * s], l = Math.hypot(...x); N[i].push(l > 1e-12 ? [x[0] / l, x[1] / l, x[2] / l] : null); } }
    const grenze = Math.cos(knick * PI / 180), p = [], no = [], fa = [], st = [], t = [];
    const normal = (i, j, a, b) => { const o = N[i][j], r = [0, 0, 0]; for (let x = a - 1; x <= a; x++) for (let y = b - 1; y <= b; y++) { const yy = ring ? (y + k) % k : y, w = N[x]?.[yy]; if (w && w[0] * o[0] + w[1] * o[1] + w[2] * o[2] > grenze) { r[0] += w[0]; r[1] += w[1]; r[2] += w[2]; } } const l = Math.hypot(...r) || 1; return [r[0] / l, r[1] / l, r[2] / l]; };
    for (let i = 0; i < n; i++) for (let j = 0; j < k; j++) {
      const w = typeof stoff === 'function' ? stoff(i, j) : stoff; if (!w || !N[i][j]) continue; const [f, r, me, art] = Array.isArray(w) ? w : [w, RAUH, 0, 0]; c.set(f); const fe = feld ? (typeof feld === 'function' ? feld(i, j) : feld) : null;
      for (const [a, b] of um ? [[0, 0], [1, 1], [1, 0], [0, 0], [0, 1], [1, 1]] : [[0, 0], [1, 0], [1, 1], [0, 0], [1, 1], [0, 1]]) { p.push(...pt[i + a][j + b]); no.push(...normal(i, j, i + a, j + b)); fa.push(c.r, c.g, c.b); st.push(r ?? RAUH, me || 0, art || 0, zf); t.push(...(fe ? imFeld(fe, ...uv(i + a, j + b)) : L)); }
    }
    const g = new BufferGeometry(); for (const [name, d, z] of [['position', p, 3], ['normal', no, 3], ['color', fa, 3], ['stoff', st, 4], ['uv', t, 2]]) g.setAttribute(name, new BufferAttribute(new Float32Array(d), z));
    g.userData.atlas = true; return this.rein(g, null);
  }
  // Alles, was tu() baut, zusätzlich an x = 0 gespiegelt
  spiegel(tu) {
    const von = this.t.length; tu(); const neu = this.t.slice(von);
    for (const g of neu) { const h = g.clone(); for (const name of ['position', 'normal']) { const a = h.attributes[name].array; for (let i = 0; i < a.length; i += 3) a[i] *= -1; } for (const name of Object.keys(h.attributes)) { const { array: a, itemSize: z } = h.attributes[name]; for (let i = 0; i < a.length; i += 3 * z) for (let d = 0; d < z; d++) { const v = a[i + z + d]; a[i + z + d] = a[i + 2 * z + d]; a[i + 2 * z + d] = v; } } h.userData = { atlas: true }; this.t.push(h); }
    return this;
  }
  // Fertige Geometrie einsetzen
  teil(geo, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) { const g = geo.clone(); g.userData = { atlas: true }; return this.rein(g, null, x, y, z, rx, ry, rz); }
  fertig() { const g = mergeGeometries(this.t, false); g.userData.atlas = true; g.computeBoundingSphere(); this.t = []; return g; }
}

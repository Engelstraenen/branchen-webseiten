// Bausatz für die Miniaturwelt: Fahrzeuge, Kran, Lager, Schiff, Flugzeug, Bäume.
// Alle Modelle: Länge in z (Bug/Front zeigt nach +z), Höhe in y, Breite in x, Unterkante bei y = 0.
// Jede Geometrie trägt position, normal, color, stoff (Rauheit, Metall) und uv (Schilder-Atlas).
import { BoxGeometry, BufferAttribute, BufferGeometry, Color, CylinderGeometry, Euler, IcosahedronGeometry, LatheGeometry, Matrix4, Quaternion, SphereGeometry, Vector2, Vector3 } from 'three';
import { mergeGeometries, mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { imFeld, LEER } from './schilder.js';

export const F = { gelb: '#e8b100', weiss: '#e6e6e2', hell: '#c9cccb', grau: '#9aa1a4', beton: '#c3c5c2', dunkel: '#2a3036', glas: '#141b21', blau: '#24405c', rot: '#8e3527', holz: '#b98d55', pappe: '#c9a473', asphalt: '#565b5e' };
// Werkstoffe: [Farbe, Rauheit, Metall]
const M = {
  lackW: ['#ecece9', 0.34, 0], lackG: [F.gelb, 0.34, 0], lackD: ['#20272d', 0.36, 0], glas: ['#1a272f', 0.07, 0.1], scheibe: ['#ffffff', 0.06, 0.05], gummi: ['#191b1d', 0.86, 0], kunst: ['#23282c', 0.62, 0], fuge: ['#0c0e10', 0.9, 0],
  stahl: ['#a9b0b3', 0.4, 0.55], alu: ['#d3d8da', 0.32, 0.6], chrom: ['#eef1f2', 0.14, 0.9], rahmen: ['#31373c', 0.55, 0.15], seil: ['#1f2428', 0.6, 0.3], rost: ['#7d4a30', 0.85, 0.1], licht: ['#fffdf2', 0.2, 0], blech: ['#dfe2e2', 0.5, 0.1], grauD: ['#7c868b', 0.6, 0.05], voll: ['#ffffff', 0.5, 0],
};
const RAUH = { [F.gelb]: 0.42, [F.weiss]: 0.45, [F.hell]: 0.5, [F.grau]: 0.55, [F.beton]: 0.92, [F.dunkel]: 0.55, [F.glas]: 0.08, [F.blau]: 0.45, [F.holz]: 0.85, [F.pappe]: 0.9 };

export const zufall = (saat) => () => { saat = (saat + 0x6d2b79f5) | 0; let t = Math.imul(saat ^ (saat >>> 15), 1 | saat); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

const c = new Color(), m = new Matrix4(), q = new Quaternion(), e = new Euler(), eins = new Vector3(1, 1, 1), PI = Math.PI;
const klemm = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), weich = (a, b, x) => { x = klemm((x - a) / (b - a)); return x * x * (3 - 2 * x); }, misch = (a, b, t) => a + (b - a) * t;

// Kugelgitter mit gemeinsamen Ecken, sonst wirken Kronen und Wolken facettiert
const kugel = (r, d) => { const g = new IcosahedronGeometry(r, d); g.deleteAttribute('uv'); g.deleteAttribute('normal'); return mergeVertices(g, 1e-4); };

// Quader mit gefasten Kanten: Flächen flach, Fasen mit verlaufenden Normalen, das Licht läuft über die Kante
const ECKE = (() => {
  const t = [], P = (x, y, z, a) => [x, y, z, a], ach = [[0, 1, 2], [1, 2, 0], [2, 0, 1]];
  for (const [a, b, d] of ach) for (const s of [-1, 1]) { const E = (p, r) => { const v = [0, 0, 0]; v[a] = s; v[b] = p; v[d] = r; return P(...v, a); }; const k = [E(-1, -1), E(1, -1), E(1, 1), E(-1, 1)]; t.push(...(s > 0 ? [k[0], k[1], k[2], k[0], k[2], k[3]] : [k[0], k[2], k[1], k[0], k[3], k[2]])); }
  for (const [a, b, d] of ach) for (const s of [-1, 1]) for (const r of [-1, 1]) { const E = (p, n) => { const v = [0, 0, 0]; v[a] = p; v[b] = s; v[d] = r; return P(...v, n); }; const k = [E(-1, b), E(1, b), E(1, d), E(-1, d)]; t.push(...(s * r > 0 ? [k[0], k[2], k[1], k[0], k[3], k[2]] : [k[0], k[1], k[2], k[0], k[2], k[3]])); }
  for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) { const k = [P(x, y, z, 0), P(x, y, z, 1), P(x, y, z, 2)]; t.push(...(x * y * z > 0 ? k : [k[0], k[2], k[1]])); }
  return t;
})();
function fase(b, h, l, r) {
  const n = ECKE.length, p = new Float32Array(n * 3), no = new Float32Array(n * 3), uv = new Float32Array(n * 2), H = [b / 2, h / 2, l / 2];
  ECKE.forEach((k, i) => { const a = k[3]; for (let j = 0; j < 3; j++) p[i * 3 + j] = k[j] * (j === a ? H[j] : H[j] - r); no[i * 3 + a] = k[a]; const [u, v] = a === 0 ? [2, 1] : a === 1 ? [0, 2] : [0, 1]; uv[i * 2] = (k[u] * (H[u] - r) / H[u] + 1) / 2; uv[i * 2 + 1] = (k[v] * (H[v] - r) / H[v] + 1) / 2; });
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(p, 3)); g.setAttribute('normal', new BufferAttribute(no, 3)); g.setAttribute('uv', new BufferAttribute(uv, 2)); return g;
}

export class Satz {
  constructor() { this.t = []; this.f = null; }

  // Nächste Teile bekommen ein Feld aus dem Schilder-Atlas; ohne Namen wieder glatt
  feld(name = null) { this.f = name; return this; }

  rein(geo, farbe, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
    const g = geo.index ? geo.toNonIndexed() : geo, n = g.attributes.position.count;
    for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'color', 'uv', 'stoff'].includes(k)) g.deleteAttribute(k);
    g.morphAttributes = {}; g.clearGroups();
    g.applyMatrix4(m.compose(new Vector3(x, y, z), q.setFromEuler(e.set(rx, ry, rz)), eins));
    const w = Array.isArray(farbe) ? farbe : farbe ? [farbe, RAUH[farbe] ?? 0.55, 0] : null;
    if (w) { c.set(w[0]); const a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; } g.setAttribute('color', new BufferAttribute(a, 3)); }
    if (w || !g.attributes.stoff) { const a = new Float32Array(n * 2); for (let i = 0; i < n; i++) { a[i * 2] = w ? w[1] : 0.9; a[i * 2 + 1] = w ? w[2] : 0; } g.setAttribute('stoff', new BufferAttribute(a, 2)); }
    if (!g.userData.atlas) { const alt = g.attributes.uv, a = new Float32Array(n * 2); for (let i = 0; i < n; i++) { const t = this.f && alt ? imFeld(this.f, alt.getX(i), alt.getY(i)) : LEER; a[i * 2] = t[0]; a[i * 2 + 1] = t[1]; } g.setAttribute('uv', new BufferAttribute(a, 2)); }
    this.t.push(g); return this;
  }

  // Quader; rund = gebrochene Kante, damit Licht an den Kanten bricht wie bei einem echten Modell
  box(farbe, x, y, z, b, h, l, rund = 0, rx = 0, ry = 0, rz = 0) { return this.rein(rund ? fase(b, h, l, Math.min(rund, b / 2.1, h / 2.1, l / 2.1)) : new BoxGeometry(b, h, l), farbe, x, y, z, rx, ry, rz); }

  // Zylinder, Achse 'x' | 'y' | 'z'
  rolle(farbe, x, y, z, r, l, achse = 'x', teile = 14, r2 = r) { return this.rein(new CylinderGeometry(r2, r, l, teile), farbe, x, y, z, achse === 'z' ? PI / 2 : 0, 0, achse === 'x' ? PI / 2 : 0); }

  // Drehteil: Profil [Radius, Lage auf der Achse]
  dreh(farbe, profil, x, y, z, achse = 'x', teile = 20) { return this.rein(new LatheGeometry(profil.map(([r, h]) => new Vector2(Math.max(r, 1e-4), h)), teile), farbe, x, y, z, achse === 'z' ? PI / 2 : 0, 0, achse === 'x' ? -PI / 2 : 0); }

  // Strebe zwischen zwei Punkten: eckig oder als Rohr mit so vielen Seiten
  strebe(farbe, a, b, dick, rohr = 0) {
    const A = new Vector3(...a), B = new Vector3(...b), d = B.clone().sub(A), l = d.length();
    const g = rohr ? new CylinderGeometry(dick / 2, dick / 2, l, rohr, 1, true) : new BoxGeometry(dick, l, dick);
    g.applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), d.normalize()));
    return this.rein(g, farbe, ...A.add(B).multiplyScalar(0.5).toArray());
  }
  // dünner Draht (3 Seiten) durch mehrere Punkte
  draht(farbe, punkte, dick, seiten = 3) { for (let i = 0; i < punkte.length - 1; i++) this.strebe(farbe, punkte[i], punkte[i + 1], dick, seiten); return this; }

  // Fläche aus vier Punkten gegen den Uhrzeigersinn, von links unten
  flaeche(farbe, a, b, d, f, uv = [0, 0, 1, 1]) {
    const g = new BufferGeometry(), [u0, v0, u1, v1] = uv; g.setAttribute('position', new BufferAttribute(new Float32Array([...a, ...b, ...d, ...a, ...d, ...f]), 3)); g.setAttribute('uv', new BufferAttribute(new Float32Array([u0, v0, u1, v0, u1, v1, u0, v0, u1, v1, u0, v1]), 2)); g.computeVertexNormals(); return this.rein(g, farbe);
  }

  /* Gewölbte Haut über ein Gitter P(i, j), i = 0..n, j = 0..k. stoff(i, j) -> Werkstoff je Masche (null = Loch),
     uv(i, j) -> Lage im Feld, feld(i, j) -> Feldname. Kanten über `knick` Grad bleiben scharf. um dreht die Außenseite. */
  haut(P, n, k, { stoff, uv, feld, knick = 38, um = false, ring = false, PN = null }) {
    const pt = []; for (let i = 0; i <= n; i++) { pt.push([]); for (let j = 0; j <= k; j++) pt[i].push(P(i, j)); }
    const ps = PN ? pt.map((z, i) => z.map((_, j) => PN(i, j))) : pt; // PN: Form nur fürs Licht
    const N = [], sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], s = um ? -1 : 1;
    for (let i = 0; i < n; i++) { N.push([]); for (let j = 0; j < k; j++) { const u = sub(ps[i + 1][j + 1], ps[i][j]), v = sub(ps[i][j + 1], ps[i + 1][j]), x = [(u[1] * v[2] - u[2] * v[1]) * s, (u[2] * v[0] - u[0] * v[2]) * s, (u[0] * v[1] - u[1] * v[0]) * s], l = Math.hypot(...x); N[i].push(l > 1e-12 ? [x[0] / l, x[1] / l, x[2] / l] : null); } }
    const grenze = Math.cos(knick * PI / 180), p = [], no = [], fa = [], st = [], t = [];
    const normal = (i, j, a, b) => { const o = N[i][j], r = [0, 0, 0]; for (let x = a - 1; x <= a; x++) for (let y = b - 1; y <= b; y++) { const yy = ring ? (y + k) % k : y, w = N[x]?.[yy]; if (w && w[0] * o[0] + w[1] * o[1] + w[2] * o[2] > grenze) { r[0] += w[0]; r[1] += w[1]; r[2] += w[2]; } } const l = Math.hypot(...r) || 1; return [r[0] / l, r[1] / l, r[2] / l]; };
    for (let i = 0; i < n; i++) for (let j = 0; j < k; j++) {
      const w = typeof stoff === 'function' ? stoff(i, j) : stoff; if (!w || !N[i][j]) continue; const [f, r, me] = Array.isArray(w) ? w : [w, RAUH[w] ?? 0.5, 0]; c.set(f); const fe = feld ? (typeof feld === 'function' ? feld(i, j) : feld) : null;
      for (const [a, b] of um ? [[0, 0], [1, 1], [1, 0], [0, 0], [0, 1], [1, 1]] : [[0, 0], [1, 0], [1, 1], [0, 0], [1, 1], [0, 1]]) { p.push(...pt[i + a][j + b]); no.push(...normal(i, j, i + a, j + b)); fa.push(c.r, c.g, c.b); st.push(r, me); t.push(...(fe ? imFeld(fe, ...uv(i + a, j + b)) : LEER)); }
    }
    const g = new BufferGeometry(); for (const [name, d, z] of [['position', p, 3], ['normal', no, 3], ['color', fa, 3], ['stoff', st, 2], ['uv', t, 2]]) g.setAttribute(name, new BufferAttribute(new Float32Array(d), z));
    g.userData.atlas = true; return this.rein(g, null);
  }

  // Alles, was tu() baut, zusätzlich an x = 0 gespiegelt
  spiegel(tu) {
    const von = this.t.length; tu(); const neu = this.t.slice(von);
    for (const g of neu) { const h = g.clone(); for (const name of ['position', 'normal']) { const a = h.attributes[name].array; for (let i = 0; i < a.length; i += 3) a[i] *= -1; } for (const name of Object.keys(h.attributes)) { const { array: a, itemSize: z } = h.attributes[name]; for (let i = 0; i < a.length; i += 3 * z) for (let d = 0; d < z; d++) { const v = a[i + z + d]; a[i + z + d] = a[i + 2 * z + d]; a[i + 2 * z + d] = v; } } h.userData = { atlas: true }; this.t.push(h); }
    return this;
  }

  // Fertiges Teil einsetzen
  teil(geo, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) { const g = geo.clone(); g.userData = { atlas: true }; return this.rein(g, null, x, y, z, rx, ry, rz); }

  // staub: untere Kante läuft bis zu dieser Höhe in Straßenschmutz aus
  fertig(staub = 0) {
    const g = mergeGeometries(this.t, false);
    if (staub) { const p = g.attributes.position, a = g.attributes.color, s = g.attributes.stoff; for (let i = 0; i < p.count; i++) { const n = 0.5 + 0.5 * Math.sin(p.getZ(i) * 23 + p.getX(i) * 31) * Math.sin(p.getY(i) * 37 + p.getZ(i) * 11), k = (1 - klemm(p.getY(i) / (staub * (0.7 + 0.5 * n)))) * 0.42; a.setXYZ(i, misch(a.getX(i), 0.19, k), misch(a.getY(i), 0.165, k), misch(a.getZ(i), 0.13, k)); s.setX(i, misch(s.getX(i), 0.95, k)); } }
    g.userData.atlas = true; return g;
  }
}

/* ---------- Container ---------- */
const feldZu = (farbe) => farbe === F.blau ? ['seiteC', 'seiteC', 'tuerC', M.voll] : farbe === F.gelb ? ['seiteA', 'seiteB', 'tuer', null] : farbe === F.weiss ? ['seiteB', 'seiteA', 'tuer', null] : ['seiteA', 'seiteB', 'tuer', null];
// Trapezblech: Bahn von a nach b (Länge in z), Wellen nach innen; x = Außenseite mit Vorzeichen
const trapezInnen = (s, w, ...a) => trapez(s, w, null, ...a, false, true);
function trapez(s, w, feld, x, y0, y1, z0, z1, wellen, tief, quer = false, innen = false, uvT = [0, 1]) {
  const st = [0, 0.13, 0.36, 0.64, 0.87], k = Math.sign(x) || 1, lage = []; for (let i = 0; i < wellen; i++) for (let j = 1; j < 5; j++) lage.push([(i + st[j]) / wellen, j === 2 || j === 3 ? 1 : 0]); lage.unshift([0, 0]); lage.push([1, 0]);
  // Seiten mit Schrift: Sicken fast flach, sonst zerhackt der Versatz die Buchstaben in Schrägsicht; Licht rechnet mit der vollen Tiefe
  const P = (i, j, T = feld ? tief * 0.16 : tief) => { const [t, d] = lage[i], a = x - k * d * T, z = misch(z0, z1, t), y = j ? y1 : y0; return quer ? [z, y, a] : [a, y, z]; };
  s.haut(P, lage.length - 1, 1, { PN: feld && ((i, j) => P(i, j, tief * 0.8)), stoff: w, knick: 12, um: (quer ? k < 0 : k > 0) !== innen, feld, uv: (i, j) => [misch(uvT[0], uvT[1], (quer ? k > 0 : k < 0) ? lage[i][0] : 1 - lage[i][0]), j] });
}
// Mitte (x, y, z), Türen hinten (-z)
function container(s, farbe, x, y, z, b, h, l, { grob = false, wellen = Math.round(l / 0.082) } = {}) {
  const [fa, fb, ft, voll] = feldZu(farbe), w = [voll ? '#ffffff' : farbe, 0.46, 0], fest = [farbe, 0.42, 0], X = b / 2, Y = h / 2, Z = l / 2, r = 0.02, o = 0.006;
  const viereck = (feld, wk, ...a) => s.feld(feld).flaeche(wk, ...a).feld();
  viereck('blechdach', fest, [x - X, y + Y - 0.004, z + Z], [x + X, y + Y - 0.004, z + Z], [x + X, y + Y - 0.004, z - Z], [x - X, y + Y - 0.004, z - Z]);
  if (grob) {
    viereck(fa, w, [x + X, y - Y, z + Z], [x + X, y - Y, z - Z], [x + X, y + Y, z - Z], [x + X, y + Y, z + Z]); viereck(fb, w, [x - X, y - Y, z - Z], [x - X, y - Y, z + Z], [x - X, y + Y, z + Z], [x - X, y + Y, z - Z]);
    viereck(ft, w, [x + X, y - Y, z - Z], [x - X, y - Y, z - Z], [x - X, y + Y, z - Z], [x + X, y + Y, z - Z]); viereck('blechdach', fest, [x - X, y - Y, z + Z], [x + X, y - Y, z + Z], [x + X, y + Y, z + Z], [x - X, y + Y, z + Z]); return;
  }
  trapez(s, w, fa, x + X - o, y - Y + r, y + Y - r, z - Z + r, z + Z - r, wellen, 0.008); trapez(s, w, fb, x - X + o, y - Y + r, y + Y - r, z - Z + r, z + Z - r, wellen, 0.008);
  trapez(s, fest, null, z + Z - o, y - Y + r, y + Y - r, x - X + r, x + X - r, 6, 0.008, true);
  viereck(ft, w, [x + X - r, y - Y + r, z - Z + o], [x - X + r, y - Y + r, z - Z + o], [x - X + r, y + Y - r, z - Z + o], [x + X - r, y + Y - r, z - Z + o]);
  for (const k of [-1, 1]) for (const v of [-1, 1]) {
    s.box(fest, x + k * (X - r / 2), y, z + v * (Z - r / 2), r, h - 2 * r, r); s.box(fest, x + k * (X - r / 2), y + v * (Y - r / 2), z, r, r, l - 2 * r); s.box(fest, x, y + k * (Y - r / 2), z + v * (Z - r / 2), b - 2 * r, r, r);
    for (const u of [-1, 1]) s.feld('beschlag').box([farbe === F.blau ? '#7d8fa0' : farbe, 0.5, 0.1], x + k * (X - 0.013), y + v * (Y - 0.0135), z + u * (Z - 0.018), 0.031, 0.031, 0.04).feld();
  }
  for (const k of [-0.34, -0.12, 0.12, 0.34]) { s.strebe(M.stahl, [x + k * b, y - Y + 0.012, z - Z - 0.004], [x + k * b, y + Y - 0.012, z - Z - 0.004], 0.0085, 4); s.box(M.stahl, x + k * b + 0.022, y - h * 0.13, z - Z - 0.006, 0.05, 0.009, 0.006); }
}

/* ---------- Räder ---------- */
// Reifen mit Profilrillen, Felge mit Schüssel, Nabe und Radmuttern; k = Außenseite
function rad(s, k, x, y, z, r, b, { grob = false, zwilling = false, felge = M.alu } = {}) {
  const n = grob ? 10 : 22; if (grob) { s.rolle(M.gummi, x, y, z, r, b, 'x', n); s.rolle(felge, x + k * b * 0.46, y, z, r * 0.56, b * 0.12, 'x', 8); return; }
  const a = b / 2, d = (w, p) => s.dreh(w, k > 0 ? p : p.map(([u, v]) => [u, -v]).reverse(), x, y, z, 'x', n);
  s.feld('reifen'); d(M.gummi, [[r * 0.95, -a], [r, -a * 0.72], [r, a * 0.72], [r * 0.95, a]]); s.feld();
  d(M.gummi, [[r * 0.95, a], [r * 0.8, a * 1.06], [r * 0.62, a * 0.92]]); d(felge, zwilling ? [[r * 0.62, a * 0.92], [r * 0.58, a * 0.3], [r * 0.5, -a * 0.1], [r * 0.3, -a * 0.1], [r * 0.26, a * 0.5], [0, a * 0.55]] : [[r * 0.62, a * 0.92], [r * 0.57, a * 0.6], [r * 0.46, a * 0.98], [r * 0.3, a * 1.05], [r * 0.25, a * 1.4], [0, a * 1.45]]);
  for (let i = 0; i < 8; i++) { const w = i / 8 * 2 * PI; s.box(M.fuge, x + k * a * (zwilling ? 0.02 : 1.0), y + Math.cos(w) * r * 0.4, z + Math.sin(w) * r * 0.4, 0.004, r * 0.09, r * 0.09); }
}
// Kotflügelbogen über einem Rad
function bogen(s, w, x0, x1, y, z, r, von = 0.05, bis = 0.95, n = 9) { const P = (i, j) => { const a = PI * misch(von, bis, i / n), R = r + (j === 1 || j === 2 ? 0 : -0.012); return [j < 2 ? x0 : x1, y + Math.sin(a) * R, z + Math.cos(a) * R]; }; s.haut(P, n, 3, { stoff: w, knick: 40, um: true }); }

/* ---------- Fahrerhaus (Frontlenker) ---------- */
// Umriss je Höhe: [y, Front z, halbe Breite, Eckradius]
const HAUS = [[0.105, 1.245, 0.262, 0.05], [0.13, 1.262, 0.276, 0.06], [0.205, 1.268, 0.28, 0.062], [0.29, 1.262, 0.28, 0.06], [0.49, 1.25, 0.28, 0.058], [0.515, 1.247, 0.28, 0.058], [0.72, 1.196, 0.274, 0.06], [0.755, 1.186, 0.272, 0.064], [0.8, 1.15, 0.266, 0.075], [0.845, 1.085, 0.256, 0.09], [0.874, 1.0, 0.244, 0.1], [0.886, 0.9, 0.232, 0.1]];
const HINTEN = 0.745;
function hausForm(y) { let i = 1; while (i < HAUS.length - 1 && HAUS[i][0] < y) i++; const a = HAUS[i - 1], b = HAUS[i], t = klemm((y - a[0]) / (b[0] - a[0])); return [1, 2, 3].map((k) => misch(a[k], b[k], t)); }
// u: 0..1 Front, 1..2 Ecke, ab 2 Seite; oder {z}. aus = Abstand vor der Haut
function hausPunkt(u, y, aus = 0) {
  const [zf, w, r] = hausForm(y), in_ = w - r, bug = 0.03 * (in_ / w) ** 2;
  if (u.z !== undefined) return [w + aus, y, Math.min(u.z, zf - bug - r)];
  if (u <= 1) { const x = u * in_; return [x + aus * 0.1 * u, y, zf - 0.03 * (x / w) ** 2 + aus]; }
  const a = (Math.min(u, 2) - 1) * PI / 2; return [in_ + (r + aus) * Math.sin(a), y, zf - bug - r + (r + aus) * Math.cos(a)];
}
// Aufgesetztes Teil, das der Front folgt (rechte Hälfte oder über die Mitte, wenn u0 < 0)
function auflage(s, w, u0, u1, y0, y1, aus, { n = 6, k = 1, feld = null, rand = true, uv0 = 0, uv1 = 1 } = {}) {
  const P = (i, j) => { const u = misch(u0, u1, i / n), y = misch(y0, y1, j === 0 ? 0 : j === k + 2 ? 1 : (j - 1) / k), p = hausPunkt(Math.abs(u), y, j === 0 || j === k + 2 ? -0.004 : aus); if (u < 0) p[0] *= -1; return p; };
  if (rand) s.haut(P, n, k + 2, { stoff: w, knick: 30, feld: feld && ((i, j) => (j > 0 && j < k + 1 ? feld : null)), uv: (i, j) => [misch(uv0, uv1, i / n), klemm((j - 1) / k)] });
  else s.haut((i, j) => P(i, j + 1), n, k, { stoff: w, knick: 30, feld, uv: (i, j) => [misch(uv0, uv1, i / n), j / k] });
}
function kabine(s, farbe, grob) {
  const L = [farbe, 0.32, 0];
  const ys = grob ? [0.13, 0.29, 0.515, 0.72, 0.8, 0.886] : [0.105, 0.13, 0.205, 0.284, 0.29, 0.4, 0.49, 0.508, 0.515, 0.62, 0.72, 0.727, 0.755, 0.8, 0.845, 0.874, 0.886];
  const spalten = grob ? [0, 0.88, 1.4, 2, { z: 1.075 }, { z: 0.9 }, { z: HINTEN }] : [0, 0.3, 0.6, 0.86, 0.885, 1, 1.25, 1.5, 1.75, 2, { z: 1.128 }, { z: 1.122 }, { z: 1.092 }, { z: 1.085 }, { z: 0.905 }, { z: 0.898 }, { z: 0.856 }, { z: 0.85 }, { z: HINTEN }];
  const glasV = grob ? 0 : 2, glasS = grob ? 4 : 13;
  const wahl = (i, j) => { const y = (ys[i] + ys[i + 1]) / 2, sp = spalten[j], seite = sp.z !== undefined || sp === 2;
    if (y < 0.284 && seite && (sp.z ?? 2) !== 2 && sp.z <= 1.09) return null; // Radlauf
    if (y > 0.29 && y < 0.755) { if (grob) { if (y > 0.515 && y < 0.72 && (j === 0 || j === glasS)) return M.glas; } else {
      if (y > 0.508 && y < 0.727 && j <= glasV + 1) return y > 0.515 && y < 0.72 && j <= glasV ? M.glas : M.fuge; // Frontscheibe mit Gummi
      if (y > 0.508 && y < 0.727 && j >= 12 && j <= 14) return y > 0.515 && y < 0.72 && j === 13 ? M.glas : M.fuge;
      if (j === 10 || j === 16) return M.fuge; } } // Türfugen
    if (!grob && i === 3 && seite) return M.fuge;
    return y < 0.13 ? M.kunst : L; };
  s.spiegel(() => {
    s.haut((i, j) => hausPunkt(spalten[j], ys[i]), ys.length - 1, spalten.length - 1, { stoff: wahl, knick: 32, um: true });
    // Dach und Rückwand bis zur Mitte
    const oben = ys[ys.length - 1]; s.haut((i, j) => { const p = hausPunkt(spalten[i], oben); return j ? p : [0, oben + 0.004, p[2]]; }, spalten.length - 1, 1, { stoff: L, knick: 60 });
    s.haut((i, j) => [j ? hausPunkt({ z: HINTEN }, ys[i])[0] : 0, ys[i], HINTEN], ys.length - 1, 1, { stoff: (i) => (ys[i] < 0.29 ? null : grob ? L : M.kunst) });
    if (grob) { s.box(M.kunst, 0.325, 0.62, 1.2, 0.04, 0.16, 0.05); auflage(s, M.kunst, 0, 0.9, 0.32, 0.47, 0.004, { n: 1, rand: false }); s.feld('scheinwerfer'); auflage(s, M.voll, 0.95, 1.7, 0.215, 0.27, 0.004, { n: 1, rand: false, feld: 'scheinwerfer' }); s.feld(); return; }
    s.feld('scheibe').flaeche(M.scheibe, [0.2815, 0.516, 1.084], [0.2815, 0.516, 0.906], [0.2755, 0.719, 0.906], [0.2755, 0.719, 1.084]).feld();
    // Leuchten, Nebellampen, Eckstufen im Stoßfänger
    auflage(s, M.kunst, 0.86, 1.86, 0.2, 0.284, 0.004, { n: 6 }); auflage(s, [M.voll[0], 0.12, 0.1], 0.93, 1.78, 0.21, 0.275, 0.008, { n: 6, feld: 'scheinwerfer', rand: false });
    auflage(s, M.kunst, 0.8, 1.5, 0.135, 0.18, 0.003, { n: 4 }); auflage(s, M.licht, 0.86, 0.98, 0.147, 0.168, 0.007, { n: 1 });
    // Trittstufen unter der Tür, Türgriff, Seitenblinker, Regenleiste
    for (const y of [0.155, 0.215]) s.box(M.kunst, 0.268, y, 1.118, 0.03, 0.012, 0.05, 0.003); s.box(M.kunst, 0.285, 0.485, 0.885, 0.012, 0.014, 0.05, 0.004); s.box(['#e08416', 0.3, 0], 0.283, 0.42, 1.15, 0.006, 0.016, 0.03, 0.003); s.box(M.kunst, 0.276, 0.735, 0.985, 0.012, 0.008, 0.25, 0.003);
    // Haltegriff hinter der Tür, Spiegel mit zwei Armen und Glas, Rampenspiegel
    s.draht(M.kunst, [[0.287, 0.34, 0.832], [0.296, 0.36, 0.832], [0.296, 0.62, 0.832], [0.285, 0.64, 0.832]], 0.008, 4);
    s.draht(M.kunst, [[0.262, 0.71, 1.165], [0.335, 0.705, 1.21], [0.335, 0.53, 1.215], [0.27, 0.525, 1.2]], 0.011, 4); s.box(L, 0.342, 0.655, 1.212, 0.05, 0.1, 0.03, 0.012, 0, 0.25); s.box(M.kunst, 0.342, 0.565, 1.212, 0.048, 0.062, 0.028, 0.012, 0, 0.25); s.box(M.chrom, 0.339, 0.655, 1.195, 0.04, 0.085, 0.004, 0, 0, 0.25).box(M.chrom, 0.339, 0.565, 1.195, 0.038, 0.048, 0.004, 0, 0, 0.25);
    // Wischer, Sonnenblende, Positionsleuchten auf dem Dach
    s.strebe(M.kunst, [0.03, 0.512, 1.258], [0.165, 0.556, 1.232], 0.007); auflage(s, [M.lackD[0], 0.2, 0], 0, 1.35, 0.715, 0.757, 0.034, { n: 7, k: 2 }); s.box(['#f0a23a', 0.2, 0], 0.19, 0.833, 1.106, 0.03, 0.01, 0.018, 0.003);
    // Seitenverkleidung hinter dem Fahrerhaus, Seitenschürze
    s.box(L, 0.268, 0.58, 0.7, 0.012, 0.56, 0.09, 0.005); s.box(M.kunst, 0.268, 0.58, 0.65, 0.008, 0.55, 0.014); s.haut((i, j) => [misch(0.268, 0.272, j), [0.085, 0.1, 0.27, 0.285][j], misch(0.782, 0.44, i)], 1, 3, { stoff: (i, j) => (j === 1 ? L : M.kunst), um: false }); s.box(M.fuge, 0.2725, 0.185, 0.61, 0.003, 0.16, 0.005);
    bogen(s, M.kunst, 0.17, 0.284, 0.112, 0.95, 0.142, 0.02, 0.98); bogen(s, M.kunst, 0.13, 0.272, 0.112, 0.28, 0.136, 0.0, 1, 9);
    s.feld('ruecklicht').box(M.voll, 0.2, 0.215, 0.108, 0.1, 0.03, 0.008).feld();
  });
  s.box(M.kunst, 0, 0.21, 0.61, 0.52, 0.2, 0.33); // dunkler Kern hinter Tank und Batterien
  if (grob) return;
  auflage(s, M.scheibe, -0.862, 0.862, 0.516, 0.719, 0.0015, { n: 10, k: 2, rand: false, feld: 'scheibe' });
  // Kühlergrill: dunkle Mulde, Lamellen, Einfassung, Markenfeld
  auflage(s, M.fuge, -0.86, 0.86, 0.315, 0.472, 0.001, { n: 10, rand: false }); for (let i = 0; i < 5; i++) auflage(s, i % 2 ? M.kunst : M.lackD, -0.83, 0.83, 0.322 + i * 0.03, 0.342 + i * 0.03, 0.011, { n: 10 }); auflage(s, M.chrom, -0.84, 0.84, 0.474, 0.481, 0.01, { n: 10 });
  auflage(s, M.fuge, -0.7, 0.7, 0.145, 0.192, 0.002, { n: 8, rand: false, feld: 'gitter' }); s.rein(new LatheGeometry([new Vector2(0.026, 0), new Vector2(0.026, 0.005), new Vector2(0.018, 0.007), new Vector2(0.018, 0.002), new Vector2(0.001, 0.002)], 18), M.chrom, 0, 0.425, 1.268, PI / 2);
  s.feld('kenn').flaeche(M.voll, [-0.055, 0.2, 1.276], [0.055, 0.2, 1.276], [0.055, 0.226, 1.276], [-0.055, 0.226, 1.276]).feld(); s.box(M.fuge, 0, 0.287, 1.262, 0.4, 0.005, 0.012); s.box(M.fuge, 0, 0.497, 1.25, 0.42, 0.005, 0.006);
  for (const x of [-0.12, 0, 0.12]) s.rolle(M.alu, x, 0.42, 0.69, 0.028, 0.012, 'z', 10);
  s.draht(['#b3241c', 0.5, 0], [[-0.05, 0.4, 0.735], [-0.06, 0.31, 0.7], [-0.05, 0.36, 0.63]], 0.01, 5).draht(['#25405c', 0.5, 0], [[0.05, 0.4, 0.735], [0.06, 0.3, 0.7], [0.05, 0.36, 0.63]], 0.01, 5);
}

/* ---------- Sattelzug: Zugmaschine mit Auflieger ---------- */
const HECK = -1.45, ACHSEN = [-0.72, -0.965, -1.21];
function fahrgestell(s, grob) {
  s.box(M.rahmen, 0, 0.225, 0.5, 0.2, 0.06, 1.05); s.box(M.rahmen, 0, 0.2, -0.95, 0.36, 0.05, 0.9);
  if (grob) { for (const k of [-1, 1]) { for (const z of [0.95, 0.28, ...ACHSEN]) rad(s, k, k * 0.215, 0.112, z, 0.112, 0.12, { grob }); s.box(M.kunst, k * 0.262, 0.2, -0.33, 0.01, 0.06, 0.46); } s.box(M.rahmen, 0, 0.27, -0.42, 0.24, 0.05, 2.0); return; }
  s.box(M.rahmen, 0, 0.268, 0.28, 0.24, 0.02, 0.26, 0.008).box(M.stahl, 0, 0.282, 0.26, 0.2, 0.01, 0.2, 0.004); // Sattelplatte
  s.spiegel(() => {
    for (const z of [0.95]) rad(s, 1, 0.222, 0.112, z, 0.112, 0.096); rad(s, 1, 0.226, 0.112, 0.28, 0.112, 0.09, { zwilling: true }); s.rolle(M.gummi, 0.13, 0.112, 0.28, 0.111, 0.08, 'x', 16); for (const z of ACHSEN) rad(s, 1, 0.216, 0.112, z, 0.112, 0.112, { felge: M.stahl });
    s.box(M.rahmen, 0.105, 0.262, -0.45, 0.022, 0.066, 1.98); s.box(M.rahmen, 0.105, 0.231, -0.45, 0.05, 0.006, 1.98); // Längsträger als I-Profil
    for (const z of ACHSEN) s.haut((i, j) => [misch(0.155, 0.274, j), 0.112 + Math.sin(PI * misch(0.12, 0.88, i / 6)) * 0.13, z + Math.cos(PI * misch(0.12, 0.88, i / 6)) * 0.13], 6, 1, { stoff: M.kunst, um: true });
    for (const y of [0.15, 0.215]) s.box(M.alu, 0.262, y, -0.27, 0.01, 0.028, 0.6, 0.004); for (const z of [-0.5, -0.05]) s.box(M.rahmen, 0.255, 0.21, z, 0.012, 0.14, 0.02); // Seitenanfahrschutz
    s.box(M.stahl, 0.14, 0.155, 0.05, 0.03, 0.2, 0.034, 0.004).box(M.rahmen, 0.14, 0.05, 0.05, 0.06, 0.014, 0.06, 0.003); // Stützen
    s.box(M.lackD, 0.262, 0.262, HECK + 0.012, 0.012, 0.03, 0.02); s.feld('ruecklicht').flaeche(M.voll, [0.255, 0.166, HECK - 0.004], [0.125, 0.166, HECK - 0.004], [0.125, 0.202, HECK - 0.004], [0.255, 0.202, HECK - 0.004]).feld(); s.box(['#b02a1f', 0.25, 0], 0.274, 0.29, -0.2, 0.004, 0.012, 0.024).box(['#e08416', 0.25, 0], 0.274, 0.29, -0.62, 0.004, 0.012, 0.024);
    s.haut((i, j) => [misch(0.15, 0.27, j), misch(0.235, 0.055, i), ACHSEN[2] - 0.148], 1, 1, { stoff: M.gummi, um: true }); s.box(M.rahmen, 0.09, 0.2, HECK + 0.03, 0.02, 0.12, 0.03);
  });
  for (let i = 0; i < 9; i++) s.box(M.rahmen, 0, 0.283, 0.5 - i * 0.235, 0.5, 0.022, 0.022); s.strebe(M.stahl, [-0.14, 0.12, 0.05], [0.14, 0.12, 0.05], 0.014, 5);
  s.feld('warn').box(M.voll, 0, 0.135, HECK + 0.01, 0.52, 0.034, 0.018).feld(); s.box(M.lackD, 0, 0.184, HECK + 0.006, 0.53, 0.044, 0.016); s.feld('kenn').flaeche(M.voll, [0.055, 0.172, HECK - 0.005], [-0.055, 0.172, HECK - 0.005], [-0.055, 0.198, HECK - 0.005], [0.055, 0.198, HECK - 0.005]).feld();
  for (const z of ACHSEN) s.rolle(M.rahmen, 0, 0.112, z, 0.022, 0.32, 'x', 8); for (const z of [0.95, 0.28]) s.rolle(M.rahmen, 0, 0.112, z, 0.03, 0.34, 'x', 8); s.rolle(M.stahl, 0, 0.2, -0.33, 0.034, 0.36, 'x', 12);
}
export function lkw(art = 'container', grob = false) {
  const s = new Satz(), lack = art === 'container' ? F.weiss : F.gelb, z0 = 0.6, mitte = (z0 + HECK) / 2, lang = z0 - HECK; kabine(s, lack, grob); fahrgestell(s, grob);
  if (art === 'container') container(s, F.gelb, 0, 0.605, mitte, 0.545, 0.61, lang, { grob, wellen: 24 });
  if (art === 'kuehl') {
    const vorn = 0.54, lz = vorn - HECK, mz = (vorn + HECK) / 2, X = 0.275, u = 0.32, o = 0.915, W = [F.weiss, 0.3, 0];
    s.feld('kuehl').flaeche(W, [X, u, vorn], [X, u, HECK], [X, o, HECK], [X, o, vorn]).flaeche(W, [-X, u, HECK], [-X, u, vorn], [-X, o, vorn], [-X, o, HECK]).feld('tuer').flaeche(W, [X, u, HECK], [-X, u, HECK], [-X, o, HECK], [X, o, HECK]).feld('schmutz').flaeche(W, [-X, o, vorn], [X, o, vorn], [X, o, HECK], [-X, o, HECK]).flaeche(W, [-X, u, vorn], [X, u, vorn], [X, o, vorn], [-X, o, vorn]).feld();
    if (grob) s.box(F.hell, 0, 0.7, 0.6, 0.42, 0.34, 0.1);
    else {
      for (const k of [-1, 1]) { s.box(M.alu, k * X, 0.306, mz, 0.014, 0.04, lz + 0.01, 0.004).box(M.alu, k * X, o, mz, 0.018, 0.018, lz + 0.01, 0.005); for (const z of [vorn, HECK]) s.box(M.alu, k * X, 0.61, z, 0.018, 0.62, 0.018, 0.005); for (const x of [0.07, 0.2]) { s.strebe(M.stahl, [k * x, u, HECK - 0.008], [k * x, o, HECK - 0.008], 0.01, 5); s.box(M.stahl, k * x, 0.5, HECK - 0.012, 0.05, 0.012, 0.008); } }
      s.box(M.alu, 0, o, vorn, 0.55, 0.018, 0.018, 0.005).box(M.alu, 0, o, HECK, 0.55, 0.018, 0.018, 0.005); for (let i = 0; i < 4; i++) s.box(M.kunst, 0.279, 0.38 + i * 0.15, HECK + 0.01, 0.01, 0.03, 0.03);
      // Kälteaggregat: Haube, Lüfter, Lamellen
      s.box(F.weiss, 0, 0.72, 0.6, 0.46, 0.36, 0.1, 0.02).box(M.kunst, 0, 0.6, 0.652, 0.38, 0.09, 0.006); for (let i = 0; i < 5; i++) s.box(M.stahl, 0, 0.566 + i * 0.017, 0.656, 0.37, 0.006, 0.006); for (const x of [-0.1, 0.1]) { s.dreh(M.kunst, [[0.072, 0], [0.068, 0.008], [0.06, 0], [0.02, -0.004], [0, 0.002]], x, 0.76, 0.651, 'z', 16); for (let i = 0; i < 4; i++) s.box(M.stahl, x, 0.76, 0.66, 0.13, 0.003, 0.003, 0, 0, 0, i * PI / 4); }
      s.rolle(M.stahl, 0, 0.215, -0.1, 0.05, 0.44, 'x', 14).box(F.weiss, -0.2, 0.2, -0.1, 0.1, 0.12, 0.2, 0.015);
    }
  }
  if (art === 'tank') {
    const W = ['#dfe4e6', 0.22, 0.35], r = 0.268, y = 0.61, a = 0.565, b = HECK + 0.03, n = grob ? 14 : 36; s.dreh(W, [[0, b], [r * 0.5, b + 0.012], [r * 0.82, b + 0.036], [r * 0.96, b + 0.07], [r, b + 0.11], [r, a - 0.11], [r * 0.96, a - 0.07], [r * 0.82, a - 0.036], [r * 0.5, a - 0.012], [0, a]], 0, y, 0, 'z', n);
    const ringe = grob ? [-1.0, -0.45, 0.1] : [-1.31, -1.0, -0.72, -0.44, -0.16, 0.12, 0.4]; ringe.forEach((z, i) => s.dreh(i === 1 || i === ringe.length - 2 || grob ? M.lackG : M.alu, [[r, z - 0.014], [r + 0.007, z - 0.01], [r + 0.007, z + 0.01], [r, z + 0.014]], 0, y, 0, 'z', n));
    s.box(M.alu, 0, y + r + 0.008, -0.44, 0.14, 0.012, 1.5); for (const k of [-1, 1]) s.box(M.rahmen, k * 0.15, 0.33, -0.45, 0.02, 0.09, 1.8);
    if (!grob) {
      for (const z of [0.25, -0.3, -0.85]) { s.rolle(M.alu, 0, y + r + 0.024, z, 0.062, 0.03, 'y', 18).dreh(M.stahl, [[0.066, 0], [0.066, 0.008], [0.04, 0.018], [0, 0.02]], 0, y + r + 0.036, z, 'y', 18); for (let i = 0; i < 5; i++) { const w = i / 5 * 2 * PI; s.box(M.stahl, Math.cos(w) * 0.066, y + r + 0.034, z + Math.sin(w) * 0.066, 0.012, 0.03, 0.012); } }
      for (let i = 0; i < 8; i++) s.box(M.stahl, 0, y + r + 0.016, 0.24 - i * 0.2, 0.15, 0.004, 0.008); for (const k of [-1, 1]) s.draht(M.alu, [[k * 0.09, y + r, 0.3], [k * 0.1, y + r + 0.05, 0.3], [k * 0.1, y + r + 0.05, -1.17], [k * 0.09, y + r, -1.17]], 0.007, 4); for (let i = 1; i < 6; i++) for (const k of [-1, 1]) s.strebe(M.alu, [k * 0.09, y + r, 0.3 - i * 0.245], [k * 0.1, y + r + 0.05, 0.3 - i * 0.245], 0.006, 3);
      for (const x of [0.1, 0.18]) s.strebe(M.alu, [x, 0.24, HECK - 0.006], [x, y + r + 0.05, HECK + 0.03], 0.01, 4); for (let i = 0; i < 11; i++) s.box(M.alu, 0.14, 0.27 + i * 0.056, HECK - 0.005 + i * 0.0025, 0.08, 0.008, 0.008);
      for (const k of [-1, 1]) { s.rolle(M.stahl, k * 0.235, 0.32, -0.45, 0.022, 1.1, 'z', 8); s.box(M.lackG, k * 0.24, 0.3, -0.2, 0.05, 0.08, 0.16, 0.01); const X = k * (r + 0.004), t = 0.07, v = 0.5; s.feld('nameweiss').flaeche(W, [X, y - t, k * v - 0.42], [X, y - t, -k * v - 0.42], [X, y + t, -k * v - 0.42], [X, y + t, k * v - 0.42]).feld('raute').flaeche(M.voll, [k * 0.262, 0.36, -1.1 + k * 0.04], [k * 0.262, 0.36, -1.1 - k * 0.04], [k * 0.262, 0.44, -1.1 - k * 0.04], [k * 0.262, 0.44, -1.1 + k * 0.04]).feld(); }
      s.feld('raute').flaeche(M.voll, [-0.05, 0.42, HECK + 0.02], [-0.15, 0.42, HECK + 0.02], [-0.15, 0.52, HECK + 0.02], [-0.05, 0.52, HECK + 0.02]).feld();
    }
  }
  return s.fertig(grob ? 0 : 0.2);
}

/* ---------- Pkw ---------- */
// Kombi-Limousine: Karosserie als Haut mit ausgeschnittenen Radläufen, Kanzel mit Säulen und Scheiben
const kurve = (P, z) => { let i = 1; while (i < P.length - 1 && P[i][0] < z) i++; const a = P[i - 1], b = P[i], t = weich(0, 1, (z - a[0]) / (b[0] - a[0])) * 0.45 + klemm((z - a[0]) / (b[0] - a[0])) * 0.55; return misch(a[1], b[1], t); };
export function auto(farbe, grob = false) {
  const s = new Satz(), L = [farbe, 0.22, 0], RZ = [0.215, -0.215], RR = 0.076;
  const breit = [[-0.355, 0.118], [-0.33, 0.142], [-0.25, 0.152], [0.1, 0.154], [0.27, 0.149], [0.33, 0.134], [0.355, 0.1]], gurt = [[-0.355, 0.165], [-0.33, 0.2], [-0.2, 0.205], [0.1, 0.192], [0.2, 0.178], [0.31, 0.15], [0.355, 0.118]], unten = [[-0.355, 0.085], [-0.31, 0.055], [0.31, 0.05], [0.355, 0.07]];
  const Z = grob ? [-0.355, -0.3, 0.12, 0.3, 0.355] : [-0.355, -0.345, -0.325, -0.292, -0.283, -0.262, -0.238, -0.215, -0.192, -0.168, -0.147, -0.138, -0.03, 0.06, 0.138, 0.147, 0.168, 0.192, 0.215, 0.238, 0.262, 0.283, 0.292, 0.318, 0.34, 0.355], Q = grob ? [[1, 0], [1, 0.7], [0.88, 1], [0, 1.06]] : [[0.97, 0], [1, 0.16], [1, 0.5], [0.985, 0.72], [0.95, 0.88], [0.89, 0.98], [0.8, 1.02], [0.4, 1.07], [0, 1.085]];
  const fuss = (z) => { let u = kurve(unten, z); if (!grob) for (const c2 of RZ) { const d = Math.abs(z - c2); if (d < RR) u = Math.max(u, 0.063 + Math.sqrt(RR * RR - d * d)); } return u; }, P = (z, j) => { const [x, h] = Q[j], u = fuss(z), o = kurve(gurt, z); return [kurve(breit, z) * x, misch(u, Math.max(o, u + 0.012), h), z]; };
  // Kanzel: [z unten, z oben, Höhe], von hinten nach vorn
  const K = [[-0.318, -0.262, 0.302], [-0.2, -0.19, 0.314], [-0.188, -0.18, 0.314], [-0.058, -0.052, 0.318], [-0.044, -0.04, 0.318], [0.085, 0.028, 0.312], [0.1, 0.036, 0.31], [0.165, 0.062, 0.302]], KQ = (i, j) => { const [zu, zo, y] = K[i], t = [0, 0.1, 0.8, 0.93, 1][j], z = misch(zu, zo, t), bu = kurve(breit, zu) * 0.9; return [misch(bu, 0.108, t ** 1.25), misch(kurve(gurt, zu) - 0.004, y, t), z]; };
  s.spiegel(() => {
    s.haut((i, j) => P(Z[i], j), Z.length - 1, Q.length - 1, { stoff: L, knick: 48, um: true }); for (const i of [0, Z.length - 1]) s.haut((a, j) => { const p = P(Z[i], j); return [a ? 0 : p[0], p[1], p[2]]; }, 1, Q.length - 1, { stoff: L, um: i > 0 });
    s.haut(KQ, K.length - 1, 4, { stoff: (i, j) => (j === 1 && [0, 2, 4].includes(i) ? M.glas : j === 1 && (i === 1 || i === 3 || i === 5) ? M.fuge : L), knick: 34, um: true });
    // Heck- und Frontscheibe, Dach
    const vorn = K.length - 1; s.haut((i, j) => { const p = KQ(vorn, j); return [i ? 0 : p[0], p[1] + (i ? 0.004 : 0), p[2] + (i ? 0.018 : 0)]; }, 1, 4, { stoff: (i, j) => (j < 3 ? M.glas : L), um: true, knick: 20 }); s.haut((i, j) => { const p = KQ(0, j); return [i ? 0 : p[0], p[1], p[2] - (i ? 0.012 : 0)]; }, 1, 4, { stoff: (i, j) => (j === 1 || j === 2 ? M.glas : L), knick: 20 }); s.haut((i, j) => { const p = KQ(i, 4); return [j ? 0 : p[0], p[1] + (j ? 0.01 : 0), p[2] + (i === vorn && j ? 0.018 : i === 0 && j ? -0.012 : 0)]; }, vorn, 1, { stoff: L, um: true, knick: 30 });
    for (const z of RZ) { rad(s, 1, 0.13, 0.063, z, 0.063, 0.042, { grob, felge: M.alu }); if (!grob) s.haut((i, j) => { const a = i / 10 * PI; return [j ? 0.06 : 0.149, 0.063 + Math.sin(a) * (RR - 0.001), z + Math.cos(a) * (RR - 0.001)]; }, 10, 1, { stoff: M.fuge, um: true }); }
    if (grob) { s.box(M.licht, 0.1, 0.13, 0.34, 0.05, 0.02, 0.03); return; }
    // Leuchten, Spiegel, Griffe, Türfugen, Schweller
    const leuchte = (w, z0, z1, h0, h1, aus) => s.haut((i, j) => { const z = misch(z0, z1, i / 3), u = kurve(unten, z), o = kurve(gurt, z); return [(kurve(breit, z) + aus) * misch(0.99, 0.95, j), misch(u, o, misch(h0, h1, j)), z + (z > 0 ? aus : -aus)]; }, 3, 1, { stoff: w, um: true, knick: 60 }); leuchte(M.licht, 0.3, 0.354, 0.6, 0.86, 0.003); leuchte(['#a3211a', 0.16, 0], -0.354, -0.3, 0.6, 0.86, 0.003); s.box(M.licht, 0.075, 0.105, 0.354, 0.05, 0.018, 0.008, 0.003).box(['#a3211a', 0.16, 0], 0.09, 0.145, -0.355, 0.055, 0.024, 0.008, 0.003);
    s.box(L, 0.17, 0.212, 0.092, 0.036, 0.026, 0.02, 0.008).box(M.chrom, 0.17, 0.212, 0.0815, 0.028, 0.019, 0.002); for (const z of [-0.075, 0.055]) s.box(L, 0.1555, 0.168, z, 0.006, 0.008, 0.032, 0.002); for (const z of [-0.136, -0.05, 0.125]) s.haut((i, j) => { const q2 = P(z, i + 1); return [q2[0] + 0.0012, q2[1], z + (j ? 0.0022 : -0.0022)]; }, 3, 1, { stoff: M.fuge }); s.box(M.kunst, 0.15, 0.058, 0, 0.012, 0.018, 0.29, 0.004);
  });
  if (!grob) { s.box(M.kunst, 0, 0.082, 0.35, 0.15, 0.03, 0.014, 0.005).box(M.kunst, 0, 0.09, -0.35, 0.19, 0.03, 0.014, 0.005); s.feld('kenn').flaeche(M.voll, [-0.036, 0.094, 0.3585], [0.036, 0.094, 0.3585], [0.036, 0.11, 0.3585], [-0.036, 0.11, 0.3585]).flaeche(M.voll, [0.036, 0.135, -0.3565], [-0.036, 0.135, -0.3565], [-0.036, 0.152, -0.3565], [0.036, 0.152, -0.3565]).feld(); s.strebe(M.kunst, [0.09, 0.196, 0.172], [0.01, 0.205, 0.182], 0.006, 3); s.box(M.kunst, 0, 0.325, -0.2, 0.012, 0.016, 0.03, 0.005); }
  s.box(M.fuge, 0, 0.062, 0, 0.2, 0.03, 0.62); return s.fertig(grob ? 0 : 0.08);
}

/* ---------- Paletten und Ladung ---------- */
// Europalette, die Hölzer stehen im Atlas
function palette(s, x, y, z, b, l, dreh = 0) { const h = 0.036; s.feld('palette').box([F.weiss, 0.9, 0], x, y + h / 2, z, b, h, l, 0, 0, dreh).feld(); }
// art 0: gewickelt, 1: Kartons im Verband, 2: Kartons mit Lücke, 3: hoher Einzelkarton
function stueckgut(s, r, x, y, z, b, h, l, art, ton = F.weiss) {
  palette(s, x, y, z, b, l); const u = y + 0.036, d = (r() - 0.5) * 0.05;
  if (art === 0) { s.feld('folie').box([ton, 0.28, 0], x, u + h / 2, z, b * 0.95, h, l * 0.95, 0.018, 0, d).feld(); return; }
  if (art === 3) { s.feld(r() > 0.5 ? 'karton1' : 'karton2').box([F.weiss, 0.88, 0], x, u + h / 2, z, b * 0.92, h, l * 0.92, 0, 0, d).feld(); return; }
  const nx = 2, nz = 2, ny = h > 0.24 ? 3 : 2; for (let k = 0; k < ny; k++) for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { if (art === 2 && k === ny - 1 && r() < 0.45) continue; const w = b * 0.94 / nx, t = l * 0.94 / nz, hh = h / ny; s.feld(['karton1', 'karton2', 'karton3'][Math.floor(r() * 3)]).box([['#ffffff', '#f3e9da', '#fff6e8'][Math.floor(r() * 3)], 0.88, 0], x + (i - 0.5) * w, u + (k + 0.5) * hh, z + (j - 0.5) * t, w * 0.965, hh * 0.98, t * 0.965, 0, 0, (r() - 0.5) * 0.07).feld(); }
}

/* ---------- Gegengewichtsstapler ---------- */
export function stapler(grob = false) {
  const s = new Satz(), L = M.lackG, r = zufall(9);
  // Rahmen mit rundem Gegengewicht
  s.haut((i, j) => { const z = [0.1, 0.02, -0.12, -0.21, -0.255, -0.27][i], b = [0.112, 0.12, 0.12, 0.112, 0.085, 0.05][i], o = [0.17, 0.17, 0.27, 0.285, 0.275, 0.25][i], u = 0.055, w = [[0, u], [b, u + 0.012], [b, o - 0.014], [b - 0.014, o], [0, o]][j < 5 ? j : 8 - j]; return [j < 5 ? w[0] : -w[0], w[1], z]; }, 5, 8, { stoff: (i) => (i > 1 ? L : M.lackD), knick: 42 });
  s.box(L, 0, 0.15, -0.262, 0.1, 0.17, 0.02, 0.008).box(L, 0, 0.12, 0.1, 0.22, 0.1, 0.02, 0.005);
  s.spiegel(() => {
    rad(s, 1, 0.112, 0.062, 0.075, 0.062, 0.05, { grob, felge: M.lackW }); rad(s, 1, 0.106, 0.052, -0.17, 0.052, 0.045, { grob, felge: M.lackW });
    if (!grob) bogen(s, M.lackD, 0.085, 0.14, 0.062, 0.075, 0.074, 0.05, 0.95, 6);
    // Fahrerschutzdach
    s.draht(M.lackD, [[0.1, 0.17, 0.1], [0.098, 0.4, 0.075], [0.095, 0.545, 0.045], [0.095, 0.56, 0.02], [0.095, 0.56, -0.15], [0.1, 0.52, -0.175], [0.105, 0.27, -0.215]], 0.017, grob ? 3 : 5);
    // Hubmast: Außen- und Innenprofil, Kette, Zylinder, Gabelzinke
    s.box(M.lackD, 0.082, 0.4, 0.148, 0.022, 0.7, 0.034); s.box(M.stahl, 0.058, 0.41, 0.152, 0.016, 0.68, 0.026); s.box(M.fuge, 0.03, 0.43, 0.164, 0.008, 0.6, 0.005); s.rolle(M.chrom, 0.044, 0.38, 0.138, 0.008, 0.6, 'y', 6);
    s.box(M.lackD, 0.062, 0.12, 0.196, 0.036, 0.14, 0.012); s.box(M.stahl, 0.062, 0.052, 0.318, 0.034, 0.01, 0.25, 0.003);
  });
  for (const y of [0.09, 0.185]) s.box(M.lackD, 0, y, 0.184, 0.2, 0.022, 0.016, 0.003); for (const y of [0.735, 0.42, 0.075]) s.box(M.lackD, 0, y, 0.148, 0.17, 0.022, 0.024); 
  if (grob) s.box(M.lackD, 0, 0.563, -0.065, 0.19, 0.012, 0.18).box(M.kunst, 0, 0.33, -0.12, 0.11, 0.12, 0.1);
  if (!grob) {
    for (let i = 0; i < 6; i++) s.box(M.lackD, 0, 0.563, 0.02 - i * 0.034, 0.19, 0.012, 0.009); for (const x of [-0.06, -0.02, 0.02, 0.06]) s.box(M.lackD, x, 0.25, 0.186, 0.007, 0.13, 0.007); s.box(M.lackD, 0, 0.318, 0.186, 0.19, 0.012, 0.009);
    s.box(M.kunst, 0, 0.29, -0.09, 0.11, 0.035, 0.11, 0.012).box(M.kunst, 0, 0.36, -0.145, 0.105, 0.13, 0.03, 0.013, -0.15); s.strebe(M.kunst, [0, 0.17, 0.07], [0, 0.33, 0.02], 0.014, 5); s.rein(new LatheGeometry([new Vector2(0.034, 0), new Vector2(0.039, 0.004), new Vector2(0.034, 0.008), new Vector2(0.031, 0.004), new Vector2(0.034, 0)], 14), M.kunst, 0, 0.33, 0.017, 0.45); s.box(M.lackD, 0, 0.23, 0.07, 0.17, 0.12, 0.03, 0.01);
    s.rolle(['#e98a12', 0.25, 0], 0.06, 0.585, -0.13, 0.014, 0.03, 'y', 10); s.box(M.licht, 0.082, 0.52, 0.09, 0.03, 0.022, 0.016, 0.004).box(M.licht, -0.082, 0.52, 0.09, 0.03, 0.022, 0.016, 0.004); s.box(['#a3211a', 0.25, 0], 0.07, 0.262, -0.255, 0.028, 0.014, 0.012).box(['#a3211a', 0.25, 0], -0.07, 0.262, -0.255, 0.028, 0.014, 0.012);
  }
  stueckgut(s, r, 0, 0.058, 0.33, 0.25, 0.23, 0.24, grob ? 0 : 1); return s.fertig(grob ? 0 : 0.08);
}

/* ---------- Gemeinsames für Kran, Halle, Schiff ---------- */
// Geländer entlang einer Punktfolge: Pfosten, Handlauf, Knieleiste
function gelaender(s, punkte, h = 0.09, { w = M.lackG, dick = 0.007, abstand = 0.18 } = {}) {
  for (const y of [h, h * 0.52]) s.draht(w, punkte.map(([x, a, z]) => [x, a + y, z]), dick);
  for (let i = 0; i < punkte.length - 1; i++) { const a = punkte[i], b = punkte[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), n = Math.max(1, Math.round(l / abstand)); for (let j = 0; j < n + (i === punkte.length - 2 ? 1 : 0); j++) { const p = [0, 1, 2].map((k) => misch(a[k], b[k], j / n)); s.strebe(w, p, [p[0], p[1] + h, p[2]], dick, 3); } }
}
// Leiter mit Sprossen, optional Rückenschutz; Richtung n = Vorderseite in x oder z
function leiter(s, w, x, y0, y1, z, breite = 0.07, seite = 'z', korb = 0) {
  const P = (u, y, d = 0) => (seite === 'z' ? [x + u, y, z + d] : [x + d, y, z + u]); for (const k of [-1, 1]) s.strebe(w, P(k * breite / 2, y0), P(k * breite / 2, y1), 0.009, 3); const n = Math.round((y1 - y0) / 0.055); for (let i = 1; i < n; i++) s.strebe(w, P(-breite / 2, misch(y0, y1, i / n)), P(breite / 2, misch(y0, y1, i / n)), 0.006, 3);
  if (korb) for (let y = y0 + 0.4; y < y1; y += 0.2) s.draht(w, [P(-breite / 2, y), P(-breite * 0.6, y, korb * 0.06), P(0, y, korb * 0.09), P(breite * 0.6, y, korb * 0.06), P(breite / 2, y)], 0.006);
}
// Fachwerkträger in x von a nach b bei festem z: Ober- und Untergurt, Pfosten, Diagonalen
function fachwerk(s, w, a, b, y0, y1, z, felder, dick, fuell) { for (const y of [y0, y1]) s.box(w, (a + b) / 2, y, z, b - a, dick, dick, dick * 0.14); for (let i = 0; i <= felder; i++) { const x = misch(a, b, i / felder); s.strebe(w, [x, y0, z], [x, y1, z], fuell, 4); if (i < felder) { const x2 = misch(a, b, (i + 1) / felder); s.strebe(w, i % 2 ? [x, y1, z] : [x, y0, z], i % 2 ? [x2, y0, z] : [x2, y1, z], fuell, 4); } } }

/* ---------- Containerbrücke ---------- */
export function kran(grob = false) {
  const s = new Satz(), W = M.lackW, G = M.lackG, seiten = grob ? 4 : 8;
  // Fahrwerke: Schwinge, zwei Drehgestelle mit je vier Rädern, Puffer
  for (const x of [-1.3, 1.1]) for (const z of [-1, 1]) {
    if (grob) s.box(M.rahmen, x, 0.08, z, 0.2, 0.16, 0.66); else {
      s.box(G, x, 0.215, z, 0.13, 0.09, 0.44, 0.02); for (const k of [-1, 1]) { s.box(G, x, 0.135, z + k * 0.17, 0.15, 0.09, 0.27, 0.02); for (const l of [-0.075, 0.075]) for (const q2 of [-1, 1]) s.dreh(M.stahl, [[0.055, -0.014], [0.055, 0.008], [0.062, 0.012], [0.03, 0.016], [0.03, 0.026], [0, 0.026]].map(([r, h]) => [r, h * q2])[q2 > 0 ? 'slice' : 'reverse'](), x + q2 * 0.045, 0.062, z + k * 0.17 + l, 'x', 14); s.rolle(M.gummi, x, 0.14, z + k * 0.345, 0.028, 0.05, 'z', 10); }
      s.feld('warn').box(M.voll, x, 0.2, z, 0.136, 0.05, 0.18).feld(); s.box(M.rahmen, x + 0.12, 0.17, z, 0.06, 0.12, 0.12, 0.01);
    }
    // Portalbein: verjüngter Kasten mit Flanschen
    const B = (i) => [0.13, 0.115, 0.105, 0.1, 0.1][i], Y = [0.26, 1.02, 2.4, 3.6, 4.42]; s.haut((i, j) => { const b = B(i), a = [[-1, -1], [1, -1], [1, 1], [-1, 1], [-1, -1]][j]; return [x + a[0] * b, Y[i], z + a[1] * b * 0.85]; }, 4, 4, { stoff: W, knick: 20, ring: true });
    if (!grob) for (const y of [0.27, 1.72, 3.1]) s.box(W, x, y, z, 0.245, 0.022, 0.215, 0.004);
  }
  for (const x of [-1.3, 1.1]) { s.box(W, x, 1.1, 0, 0.17, 0.2, 1.86, 0.02).box(W, x, 4.42, 0, 0.19, 0.2, 2.2, 0.02); for (const k of [-1, 1]) s.strebe(W, [x, 1.2, k * 0.92], [x, 2.6, k * 0.95], 0.03, 4); }
  for (const z of [-1, 1]) { s.strebe(W, [-1.22, 1.2, z], [1.0, 4.3, z], 0.085, seiten); s.strebe(W, [1.0, 1.2, z], [-0.14, 2.76, z], 0.07, seiten); s.box(W, -0.1, 4.42, z, 2.24, 0.17, 0.14, 0.02).box(W, -0.1, 1.1, z, 2.24, 0.13, 0.12, 0.02); if (!grob) { s.box(W, -0.11, 2.75, z, 0.24, 0.24, 0.03, 0.01); for (const [a, b] of [[-1.16, 1.24], [0.94, 4.22]]) s.box(W, a, b, z, 0.16, 0.16, 0.026, 0.008, 0, 0, 0.6); } }
  // Ausleger: zwei Fachwerkträger, Kopfträger, Laufschienen, obere Verbände
  for (const z of [-0.4, 0.4]) { fachwerk(s, G, -2.95, 6.35, 4.58, 5.02, z, grob ? 12 : 26, 0.07, 0.034); if (!grob) s.box(M.stahl, 1.7, 4.63, z - Math.sign(z) * 0.05, 9.3, 0.022, 0.03); }
  const quer = grob ? 8 : 26; for (let i = 0; i <= quer; i++) { const x = misch(-2.95, 6.35, i / quer), x2 = misch(-2.95, 6.35, (i + 1) / quer); s.strebe(G, [x, 5.02, -0.4], [x, 5.02, 0.4], 0.032, 4); if (!grob && i < quer) s.strebe(G, [x, 5.02, i % 2 ? -0.4 : 0.4], [x2, 5.02, i % 2 ? 0.4 : -0.4], 0.02, 4); }
  s.box(G, 6.38, 4.8, 0, 0.08, 0.5, 0.9, 0.02).box(G, -2.98, 4.8, 0, 0.08, 0.5, 0.9, 0.02);
  // Pylon mit Kopf, Umlenkrollen und Abspannungen
  for (const z of [-1, 1]) { s.strebe(W, [1.1, 4.5, z * 0.92], [0.86, 7.2, z * 0.12], 0.125, seiten).strebe(W, [-1.3, 4.5, z * 0.92], [0.7, 7.12, z * 0.12], 0.1, seiten); s.strebe(W, [1.0, 5.75, z * 0.54], [-0.32, 5.75, z * 0.54], 0.05, 6); }
  s.strebe(W, [1.0, 5.75, -0.54], [1.0, 5.75, 0.54], 0.06, 6).box(W, 0.8, 7.2, 0, 0.36, 0.2, 0.42, 0.03);
  for (const z of [-0.36, 0.36]) { for (const [x, y] of [[6.1, 5.04], [3.5, 5.04]]) { s.strebe(M.stahl, [0.9, 7.24, z * 0.4], [x, y, z], 0.034, 6); if (!grob) { const t = 0.5; s.box(W, misch(0.9, x, t), misch(7.24, y, t), misch(z * 0.4, z, t), 0.16, 0.06, 0.03, 0.01, 0, 0, Math.atan2(y - 7.24, x - 0.9)); s.box(G, x, 5.08, z, 0.14, 0.12, 0.05, 0.01); } } s.strebe(M.stahl, [0.7, 7.24, z * 0.4], [-2.75, 5.04, z], 0.034, 6); }
  // Maschinenhaus
  s.box(M.rahmen, -2.1, 5.06, 0, 1.36, 0.05, 1.04).feld('paneel').box([F.weiss, 0.45, 0], -2.1, 5.4, 0, 1.22, 0.62, 0.9).feld().box(M.grauD, -2.1, 5.73, 0, 1.3, 0.05, 0.98, 0.012);
  if (!grob) {
    for (const z of [-1, 1]) { s.feld('nameweiss').flaeche([M.voll[0], 0.45, 0], [-2.1 - z * 0.5, 5.36, z * 0.453], [-2.1 + z * 0.5, 5.36, z * 0.453], [-2.1 + z * 0.5, 5.52, z * 0.453], [-2.1 - z * 0.5, 5.52, z * 0.453]).feld('gitter').box(M.voll, -2.5, 5.22, z * 0.452, 0.3, 0.12, 0.012).box(M.voll, -1.75, 5.22, z * 0.452, 0.3, 0.12, 0.012).feld(); gelaender(s, [[-2.76, 5.085, z * 0.51], [-1.44, 5.085, z * 0.51]], 0.1); s.rolle(M.stahl, -2.1 + z * 0.3, 5.79, 0, 0.07, 0.08, 'y', 12); }
    s.box(M.rahmen, -1.485, 5.32, 0.2, 0.012, 0.4, 0.2); gelaender(s, [[-2.76, 5.085, -0.51], [-2.76, 5.085, 0.51]], 0.1);
    // Laufsteg am Ausleger
    s.feld('gitter').box(M.voll, 1.8, 4.57, 0.53, 9.0, 0.012, 0.16).feld(); gelaender(s, [[-1.3, 4.575, 0.605], [6.3, 4.575, 0.605]], 0.12, { abstand: 0.3 });
    // Treppenturm am hinteren Bein, Podeste und Läufe im Zickzack
    const X = -1.52; for (let i = 0; i < 6; i++) { const y = 0.75 + i * 0.62, k = i % 2 ? 1 : -1; s.feld('gitter').box(M.voll, X, y, 1.0 + k * 0.32, 0.17, 0.014, 0.16).feld(); if (i < 5) { for (const q2 of [-0.07, 0.07]) s.strebe(G, [X + q2, y, 1.0 + k * 0.25], [X + q2, y + 0.62, 1.0 - k * 0.25], 0.016, 4); for (let j = 1; j < 11; j++) s.box(M.stahl, X, y + j * 0.0564, 1.0 + k * misch(0.25, -0.25, j / 11), 0.13, 0.006, 0.04); s.draht(G, [[X - 0.08, y + 0.1, 1.0 + k * 0.25], [X - 0.08, y + 0.72, 1.0 - k * 0.25]], 0.008); } gelaender(s, [[X - 0.08, y, 1.0 + k * 0.24], [X - 0.08, y, 1.0 + k * 0.4], [X + 0.08, y, 1.0 + k * 0.4]], 0.1); }
    for (let i = 0; i < 6; i++) s.strebe(W, [X, 0.72 + i * 0.62, 1.0 + (i % 2 ? 0.3 : -0.3)], [-1.4, 0.62 + i * 0.62, 1.0 + (i % 2 ? 0.08 : -0.08)], 0.026, 4); leiter(s, G, X, 0.02, 0.76, 0.6, 0.08, 'z');
    leiter(s, G, 0.99, 5.1, 7.1, 0, 0.08, 'x', 1);
    // Umlenkrollen, Leuchten, Seile
    for (const z of [-0.12, -0.04, 0.04, 0.12]) { s.dreh(M.rahmen, [[0.09, -0.012], [0.075, 0], [0.09, 0.012], [0, 0.012]], 0.95, 7.36, z, 'z', 14); s.strebe(M.seil, [1.0, 7.42, z], [6.3, 5.1, z * 1.4], 0.008, 3); s.strebe(M.seil, [0.88, 7.4, z], [-1.6, 5.76, z * 2], 0.008, 3); }
    for (const x of [-0.6, 0.6, 1.9, 3.1, 4.4, 5.6]) for (const z of [-0.47, 0.47]) s.box(M.rahmen, x, 4.52, z, 0.09, 0.03, 0.05, 0.006).box(M.licht, x, 4.503, z, 0.07, 0.006, 0.036); s.box(['#c22a1c', 0.3, 0], 0.8, 7.33, 0.17, 0.03, 0.05, 0.03, 0.008); s.rolle(M.stahl, 6.38, 5.13, 0, 0.012, 0.16, 'y', 6);
    s.dreh(M.lackG, [[0, -0.05], [0.24, -0.05], [0.24, -0.04], [0.15, -0.035], [0.15, 0.035], [0.24, 0.04], [0.24, 0.05], [0.05, 0.055], [0, 0.07]], 1.25, 1.1, -0.45, 'x', 22);
  }
  return s.fertig();
}
export function katze(grob = false) { // Laufkatze mit Fahrerkabine, Ursprung am Ausleger
  const s = new Satz(), W = M.lackW; s.box(M.lackG, 0, -0.1, 0.26, 0.72, 0.07, 0.05, 0.01).box(M.lackG, 0, -0.1, -0.26, 0.72, 0.07, 0.05, 0.01); for (const x of [-0.33, -0.1, 0.12, 0.33]) s.box(M.lackG, x, -0.1, 0, 0.05, 0.06, 0.5, 0.008);
  if (grob) { s.box(W, 0.5, -0.4, 0, 0.36, 0.34, 0.36, 0.04).box(M.glas, 0.69, -0.4, 0, 0.01, 0.22, 0.3); return s.fertig(); }
  for (const x of [-0.27, 0.27]) for (const z of [-1, 1]) s.rolle(M.stahl, x, -0.17, z * 0.32, 0.05, 0.05, 'z', 14); for (const x of [-0.22, 0.02]) { s.dreh(M.rahmen, [[0, -0.19], [0.08, -0.19], [0.08, -0.17], [0.055, -0.165], [0.055, 0.165], [0.08, 0.17], [0.08, 0.19], [0, 0.19]], x, -0.04, 0, 'z', 16); } s.box(M.rahmen, 0.2, -0.02, 0.1, 0.12, 0.1, 0.16, 0.015);
  // Kabine mit schräger Front und Bodenfenster
  for (const x of [0.38, 0.62]) for (const z of [-0.13, 0.13]) s.strebe(M.rahmen, [x, -0.1, z], [x, -0.23, z], 0.02, 4);
  const Q = [[0.33, -0.24], [0.69, -0.24], [0.73, -0.36], [0.68, -0.56], [0.33, -0.56], [0.33, -0.24]]; for (const k of [-1, 1]) { s.haut((i, j) => { const [x, y] = Q[[0, 1, 2, 3, 4][Math.min(4, i)]]; return j ? [x, y, k * 0.18] : [0.5, -0.4, k * 0.18]; }, 4, 1, { stoff: W, um: k > 0 }); s.feld('scheibe').flaeche(M.scheibe, [0.53 - k * 0.13, -0.47, k * 0.183], [0.53 + k * 0.13, -0.47, k * 0.183], [0.53 + k * 0.13, -0.29, k * 0.183], [0.53 - k * 0.13, -0.29, k * 0.183]).feld(); }
  s.haut((i, j) => [Q[i][0], Q[i][1], j ? 0.18 : -0.18], 5, 1, { stoff: (i) => (i === 1 || i === 2 ? M.fuge : W), knick: 10, um: true }); s.feld('scheibe').flaeche(M.scheibe, [0.688, -0.545, 0.16], [0.688, -0.545, -0.16], [0.733, -0.368, -0.16], [0.733, -0.368, 0.16]).flaeche(M.scheibe, [0.734, -0.352, 0.16], [0.734, -0.352, -0.16], [0.698, -0.25, -0.16], [0.698, -0.25, 0.16]).feld();
  gelaender(s, [[0.33, -0.56, 0.2], [0.33, -0.56, 0.3], [0.7, -0.56, 0.3], [0.7, -0.56, 0.2]], 0.1); s.feld('gitter').box(M.voll, 0.515, -0.565, 0.25, 0.38, 0.012, 0.12).feld(); s.box(M.licht, 0.66, -0.225, 0, 0.03, 0.02, 0.2, 0.006); return s.fertig();
}
// Greifrahmen: liegt auf einer Kiste mit Unterkante y = 0 auf, Seile greifen bei y = 0.5 an
export function greifer(grob = false) {
  const s = new Satz(), G = M.lackG, y = 0.455; s.box(G, 0, y, 0, 0.12, 0.06, 0.92, 0.012); for (const z of [-1, 1]) s.box(G, 0, y, z * 0.545, 0.44, 0.055, 0.06, 0.012); if (grob) { s.box(G, 0, 0.51, 0, 0.42, 0.05, 0.9); return s.fertig(); }
  s.box(M.rahmen, 0, y, 0.44, 0.09, 0.045, 0.2).box(M.rahmen, 0, y, -0.44, 0.09, 0.045, 0.2); for (const x of [-1, 1]) for (const z of [-1, 1]) { s.box(M.stahl, x * 0.2, 0.424, z * 0.555, 0.03, 0.012, 0.03); s.box(G, x * 0.228, 0.4, z * 0.5, 0.012, 0.11, 0.05, 0.004, 0, 0, x * 0.12); s.strebe(G, [x * 0.19, 0.48, z * 0.54], [x * 0.05, 0.5, z * 0.2], 0.022, 4); }
  s.box(G, 0, 0.51, 0, 0.36, 0.045, 0.42, 0.01); for (const z of [-0.4, 0.4]) { s.box(G, 0, 0.51, z, 0.42, 0.04, 0.06, 0.008); for (const x of [-0.18, 0.18]) s.dreh(M.rahmen, [[0.05, -0.014], [0.04, 0], [0.05, 0.014], [0, 0.014]], x, 0.545, z, 'x', 14); } s.box(G, 0, 0.51, 0, 0.05, 0.035, 0.84, 0.006); s.feld('warn').box(M.voll, 0, 0.487, 0.576, 0.44, 0.03, 0.006).box(M.voll, 0, 0.487, -0.576, 0.44, 0.03, 0.006).feld(); s.draht(M.seil, [[0.06, 0.53, 0.05], [0.09, 0.62, 0.08], [0.02, 0.7, 0.06]], 0.016, 5); return s.fertig();
}

/* ---------- Schiffscontainer (20 Fuß) ---------- */
export function kiste(farbe, grob = false) { const s = new Satz(); container(s, farbe, 0, 0.21, 0, 0.44, 0.42, 1.16, { grob, wellen: 13 }); return s.fertig(); }

/* ---------- Seitlich offener 40-Fuß-Container (Open-Side) ---------- */
const WEIT = 1.185; // halbe Länge, Tür-Angeln bei z = ±(WEIT - 0.02), x = 0.226
export function offenerContainer(grob = false) {
  const s = new Satz(); if (grob) { container(s, F.blau, 0, 0.21, 0, 0.44, 0.42, 2 * WEIT, { grob }); return s.fertig(); }
  const r = zufall(21), w = M.voll, fest = [F.blau, 0.42, 0], innen = ['#a9b6bf', 0.6, 0], X = 0.22, Z = WEIT;
  trapez(s, w, 'seiteC', -X + 0.006, 0.02, 0.4, -Z + 0.02, Z - 0.02, 27, 0.008); trapezInnen(s, innen, -X + 0.0095, 0.02, 0.4, -Z + 0.02, Z - 0.02, 27, 0.008);
  for (const k of [-1, 1]) { trapez(s, fest, null, k * (Z - 0.006), 0.02, 0.4, -0.2, 0.2, 6, 0.008, true); trapez(s, innen, null, k * (Z - 0.0095), 0.02, 0.4, -0.2, 0.2, 6, 0.008, true, true); for (const y of [0.012, 0.408]) s.box(fest, k * 0.21, y, 0, 0.02, 0.024, 2 * Z - 0.04); for (const z of [-Z + 0.01, Z - 0.01]) { s.box(fest, k * 0.21, 0.21, z, 0.022, 0.38, 0.022); for (const y of [0.0135, 0.4065]) s.feld('beschlag').box(['#7d8fa0', 0.5, 0.1], k * 0.207, y, z - Math.sign(z) * 0.008, 0.031, 0.031, 0.04).feld(); s.box(fest, 0, k > 0 ? 0.41 : 0.01, z, 0.4, 0.02, 0.02); } }
  s.feld('blechdach').flaeche(fest, [-X, 0.416, Z], [X, 0.416, Z], [X, 0.416, -Z], [-X, 0.416, -Z]).feld().flaeche(innen, [X, 0.404, Z], [-X, 0.404, Z], [-X, 0.404, -Z], [X, 0.404, -Z]).flaeche(fest, [X, 0, Z], [-X, 0, Z], [-X, 0, -Z], [X, 0, -Z]);
  s.feld('holz').box([F.weiss, 0.8, 0], 0, 0.02, 0, 0.4, 0.012, 2 * Z - 0.03).feld(); s.box(M.licht, 0.02, 0.399, 0, 0.022, 0.007, 2 * Z - 0.3);
  for (let i = 0; i < 10; i++) for (const x of [-0.1, 0.09]) { const h = [0.27, 0.2, 0.29, 0.16, 0.24, 0.3, 0.18][(i + (x > 0 ? 3 : 0)) % 7] * (x > 0 ? 0.72 : 1); stueckgut(s, r, x, 0.026, -0.99 + i * 0.219 + (r() - 0.5) * 0.008, 0.178, h, 0.2, i % 4 === 3 && x < 0 ? 0 : 1 + Math.floor(r() * 2), F.weiss); }
  return s.fertig();
}
// Türflügel, Ursprung an der Angel; seite = 1 schließt von +z zur Mitte, -1 von -z zur Mitte
export function containerTuer(seite) {
  const s = new Satz(), l = WEIT - 0.022, fest = [F.blau, 0.42, 0], innen = ['#8b9ba8', 0.6, 0], a = seite > 0 ? -l : 0, b = seite > 0 ? 0 : l;
  trapez(s, M.voll, 'seiteC', 0, 0.024, 0.396, a, b, 13, 0.008, false, false, seite > 0 ? [0, 0.5] : [0.5, 1]);
  s.flaeche(innen, [-0.012, 0.024, a], [-0.012, 0.024, b], [-0.012, 0.396, b], [-0.012, 0.396, a]);
  for (const y of [0.03, 0.39]) s.box(fest, -0.005, y, (a + b) / 2, 0.014, 0.014, l); for (const z of [a + 0.007, b - 0.007]) s.box(fest, -0.005, 0.21, z, 0.014, 0.366, 0.014);
  for (const t of [0.2, 0.8]) { const z = misch(a, b, t); s.strebe(M.stahl, [0.006, 0.03, z], [0.006, 0.39, z], 0.008, 5); s.box(M.stahl, 0.009, 0.17, z + 0.025, 0.006, 0.008, 0.05); } for (const y of [0.09, 0.21, 0.33]) s.box(M.stahl, 0.002, y, 0, 0.016, 0.03, 0.02);
  return s.fertig();
}

/* ---------- Logistikhalle ---------- */
export const TORE = [-3.2, -1.8, -0.4, 1.0, 2.4]; // z der fünf Tore
export function lagerhaus(grob = false) {
  const s = new Satz(), r = zufall(5), B0 = 0.2, HB = 0.42, OBEN = 2.46, st = M.lackW, dunkel = ['#59636a', 0.5, 0.1], blau = [F.blau, 0.45, 0], orange = [F.gelb, 0.45, 0];
  const platte = (feld, w, x0, x1, y0, y1, z0, z1, kachel) => { // senkrechte Wand mit gekachelten Feldern, x0 = x1 oder z0 = z1
    const quer = x0 === x1, l = quer ? z1 - z0 : x1 - x0, n = Math.max(1, Math.round(Math.abs(l) / kachel)), m2 = Math.max(1, Math.round((y1 - y0) / kachel)); s.haut((i, j) => (quer ? [x0, misch(y0, y1, j), misch(z0, z1, i / n)] : [misch(x0, x1, i / n), misch(y0, y1, j), z0]), n, 1, { stoff: null }); s.feld(feld);
    for (let i = 0; i < n; i++) for (let j = 0; j < m2; j++) { const a = i / n, b = (i + 1) / n, c0 = misch(y0, y1, j / m2), c1 = misch(y0, y1, (j + 1) / m2); const P = (t, y) => (quer ? [x0, y, misch(z0, z1, t)] : [misch(x0, x1, t), y, z0]); s.flaeche(w, P(a, c0), P(b, c0), P(b, c1), P(a, c1)); } s.feld(); };
  // Bodenplatte des Hofs
  s.box([F.beton, 0.9, 0], 0, 0.03, 0, 8.6, 0.3, 10, 0.03); s.feld('boden'); for (let i = 0; i < 6; i++) for (let j = 0; j < 7; j++) { const x0 = -4.27 + i * 1.423, z0 = -4.97 + j * 1.42; s.flaeche(['#d2d4d1', 0.85, 0], [x0, 0.182, z0 + 1.42], [x0 + 1.423, 0.182, z0 + 1.42], [x0 + 1.423, 0.182, z0], [x0, 0.182, z0]); } s.feld();
  // Betonsockel und Hallenboden auf Rampenhöhe
  s.box([F.beton, 0.9, 0], -1, 0.29, -0.45, 5.7, 0.24, 6.98); s.feld('boden'); for (let i = 0; i < 4; i++) for (let j = 0; j < 5; j++) s.flaeche(['#aeb4b5', 0.34, 0], [-3.75 + i * 1.375, HB, -3.85 + (j + 1) * 1.36], [-3.75 + (i + 1) * 1.375, HB, -3.85 + (j + 1) * 1.36], [-3.75 + (i + 1) * 1.375, HB, -3.85 + j * 1.36], [-3.75 + i * 1.375, HB, -3.85 + j * 1.36]); s.feld();
  // Rückwand und Seitenwand geschlossen (Paneele auf Sockel), innen heller
  for (const [w, ...p] of [[-3.88, 1.0], [0, 0]].slice(0, 1)) { platte('paneel', [F.hell, 0.42, 0.05], -3.86, -3.86, 0.85, OBEN, -3.96, 3.06, 0.82); platte('beton', [F.beton, 0.9, 0], -3.88, -3.88, B0 - 0.02, 0.85, -3.98, 3.08, 0.7); platte('paneel', ['#e2e4e2', 0.6, 0], -3.78, -3.78, HB, OBEN, 3.0, -3.9, 0.9); }
  platte('paneel', [F.hell, 0.42, 0.05], 1.8, -3.86, 0.85, OBEN, -3.96, -3.96, 0.82); platte('beton', [F.beton, 0.9, 0], 1.84, -3.88, B0 - 0.02, 0.85, -3.98, -3.98, 0.7); platte('paneel', ['#e2e4e2', 0.6, 0], -3.78, 1.8, HB, OBEN, -3.88, -3.88, 0.9);
  // Stirnseite +z: Betonsockel, links Paneelfeld, sonst offenes Tragwerk
  platte('beton', [F.beton, 0.9, 0], -3.88, 1.92, B0 - 0.02, 0.85, 3.08, 3.08, 0.66); platte('beton', [F.beton, 0.9, 0], 1.92, -3.88, HB, 0.85, 2.96, 2.96, 0.66); s.box([F.beton, 0.9, 0], -1, 0.86, 3.02, 5.84, 0.03, 0.15, 0.006); platte('paneel', [F.hell, 0.42, 0.05], -3.86, -2.6, 0.875, OBEN, 3.06, 3.06, 0.8); platte('paneel', ['#e2e4e2', 0.6, 0], -2.6, -3.86, 0.875, OBEN, 2.98, 2.98, 0.8);
  // Torseite +x: Sockelwand mit fünf Andockstationen
  platte('beton', [F.beton, 0.9, 0], 1.9, 1.9, B0 - 0.02, 1.22, 3.08, -3.98, 0.7); platte('beton', [F.beton, 0.9, 0], 1.78, 1.78, HB, 1.22, -3.98, 3.08, 0.7); s.box([F.beton, 0.9, 0], 1.84, 1.235, -0.45, 0.17, 0.03, 7.1, 0.006);
  TORE.forEach((z, i) => {
    s.feld(`tor${i + 1}`).flaeche([M.voll[0], 0.45, 0], [1.912, HB, z + 0.33], [1.912, HB, z - 0.33], [1.912, 1.08, z - 0.33], [1.912, 1.08, z + 0.33]).feld();
    if (grob) { s.box(M.kunst, 1.96, 0.76, z, 0.1, 0.74, 0.86); s.box(M.lackG, 2.02, 1.18, z, 0.3, 0.03, 0.96); return; }
    // Torabdichtung: Kopf- und Seitenkissen, gelbe Fahrmarken, Puffer, Überladebrücke
    for (const k of [-1, 1]) { s.box(['#1b1e20', 0.8, 0], 1.975, 0.77, z + k * 0.385, 0.15, 0.72, 0.12, 0.03).feld('warn').box(M.voll, 2.052, 0.62, z + k * 0.385, 0.004, 0.4, 0.045).feld().box(M.gummi, 1.955, 0.34, z + k * 0.24, 0.1, 0.12, 0.09, 0.015); const px = 2.42, pz = z + k * 0.42; s.dreh(M.lackG, [[0.032, 0], [0.032, 0.25], [0.022, 0.275], [0, 0.28]], px, 0.18, pz, 'y', 12); for (const y of [0.27, 0.36]) s.rolle(M.fuge, px, y, pz, 0.033, 0.03, 'y', 12); s.box(M.lackG, 2.75, 0.215, z + k * 0.33, 1.3, 0.05, 0.04, 0.012); }
    s.box(['#1b1e20', 0.8, 0], 1.975, 1.115, z, 0.15, 0.14, 0.89, 0.03); s.box(M.stahl, 1.95, 0.425, z, 0.12, 0.014, 0.5, 0.003).feld('warn').box(M.voll, 1.945, 0.392, z, 0.1, 0.04, 0.42).feld();
    // Vordach mit Zugstangen, Lampe, Ampel
    s.box(M.blech, 2.08, 1.29, z, 0.4, 0.02, 1.04, 0.006, 0, 0, -0.08).box(M.lackG, 2.275, 1.272, z, 0.022, 0.045, 1.04, 0.006); for (const k of [-1, 1]) s.strebe(M.stahl, [2.25, 1.285, z + k * 0.46], [1.86, 1.52, z + k * 0.46], 0.012, 4); s.box(M.kunst, 1.945, 0.82, z + 0.52, 0.03, 0.12, 0.05, 0.006).box(['#2f9a4c', 0.2, 0], 1.963, 0.795, z + 0.52, 0.006, 0.03, 0.03).box(['#7a1f18', 0.2, 0], 1.963, 0.845, z + 0.52, 0.006, 0.03, 0.03); s.box(M.licht, 2.2, 1.252, z, 0.05, 0.012, 0.2);
  });
  // Tragwerk: Stützen als I-Profil, Riegel, Ober- und Untergurt mit Gitter, Verbände
  const stuetze = (x, z, y0, q2) => { const b = 0.075, d = 0.012; if (grob) { s.box(st, x, (y0 + OBEN) / 2, z, b, OBEN - y0, b); return; } s.box(st, x, (y0 + OBEN) / 2, z, q2 ? d : b, OBEN - y0, q2 ? b : d); for (const k of [-1, 1]) s.box(st, x + (q2 ? k * b / 2 : 0), (y0 + OBEN) / 2, z + (q2 ? 0 : k * b / 2), q2 ? d : b, OBEN - y0, q2 ? b : d); s.box(st, x, y0 + 0.008, z, 0.12, 0.016, 0.12, 0.003); };
  const vorn = 1.82, seite = 3.02; for (let i = 0; i < 9; i++) stuetze(vorn, misch(-3.9, seite, i / 8), 1.25, true); for (let i = 1; i < 7; i++) stuetze(misch(vorn, -2.6, i / 6), seite, 0.875, false);
  const gurt = (a, b) => { const n = Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.3), P = (t, y) => [misch(a[0], b[0], t), y, misch(a[1], b[1], t)]; for (const y of [OBEN, OBEN - 0.24]) s.strebe(st, P(0, y), P(1, y), 0.045); if (!grob) for (let i = 0; i < n; i++) s.strebe(st, P(i / n, i % 2 ? OBEN : OBEN - 0.24), P((i + 1) / n, i % 2 ? OBEN - 0.24 : OBEN), 0.02, 4); for (const y of [1.62, 1.95]) s.strebe(st, P(0, y), P(1, y), 0.026); };
  gurt([vorn, -3.9], [vorn, seite]); gurt([vorn, seite], [-2.6, seite]); s.strebe(st, [vorn, OBEN, -3.92], [-3.82, OBEN, -3.92], 0.05).strebe(st, [-3.82, OBEN, -3.92], [-3.82, OBEN, seite], 0.05);
  if (!grob) { const kreuz = (a, b, y0, y1) => { s.strebe(st, [a[0], y0, a[1]], [b[0], y1, b[1]], 0.014, 4).strebe(st, [a[0], y1, a[1]], [b[0], y0, b[1]], 0.014, 4); }; kreuz([vorn, seite], [vorn, seite - 0.865], 1.27, 2.2); kreuz([vorn, -3.9], [vorn, -3.035], 1.27, 2.2); kreuz([vorn, seite], [vorn - 0.737, seite], 0.9, 2.2);
    // Fallrohre, Eckwinkel, Sektionaltor-Lampen, Wandleuchten
    for (const [x, z] of [[1.94, 3.05], [1.94, -3.95], [-3.9, 3.1]]) s.strebe(M.stahl, [x, 0.2, z], [x, OBEN, z], 0.035, 7); s.box([F.dunkel, 0.5, 0], -3.2, 0.62, 3.09, 0.34, 0.74, 0.02, 0.004).box(M.stahl, -3.07, 0.6, 3.106, 0.02, 0.05, 0.012).box(M.blech, -3.2, 1.06, 3.2, 0.5, 0.018, 0.24, 0.004); s.feld('nameweiss').flaeche([M.voll[0], 0.45, 0], [-3.78, 1.95, 3.068], [-2.68, 1.95, 3.068], [-2.68, 2.13, 3.068], [-3.78, 2.13, 3.068]).feld(); for (let i = 0; i < 4; i++) s.box([F.beton, 0.9, 0], -3.2, 0.21 + i * 0.03, 3.36 - i * 0.075, 0.6, 0.06 * (i + 0.4), 0.075); gelaender(s, [[-2.88, 0.2, 3.4], [-2.88, 0.44, 3.1]], 0.16); }
  // Hochregale: Ständerrahmen mit Verstrebung, Riegel, Paletten mit Ware
  const EB = [0.46, 0.94, 1.42, 1.9], tiefe = 0.2, vonZ = -3.6;
  for (let a = 0; a < 4; a++) {
    const x = -3.25 + a * 1.25; for (let i = 0; i <= 6; i++) { const z = vonZ + i; for (const k of [-1, 1]) s.box(blau, x + k * tiefe, (HB + 2.3) / 2, z, 0.045, 2.3 - HB, 0.045); if (!grob) { for (let h = 0; h < 5; h++) s.strebe(blau, [x + (h % 2 ? tiefe : -tiefe), 0.5 + h * 0.36, z], [x + (h % 2 ? -tiefe : tiefe), 0.86 + h * 0.36, z], 0.018, 3); for (const k of [-1, 1]) s.box(M.lackG, x + k * tiefe, HB + 0.06, z, 0.075, 0.12, 0.075, 0.008); } }
    EB.forEach((y, h) => {
      if (h) for (const k of [-1, 1]) s.box(orange, x + k * (tiefe + 0.012), y - 0.026, vonZ + 3, 0.024, 0.05, 6);
      for (let i = 0; i < 12; i++) { const t = r(); if (t < 0.1) continue; const z = vonZ + 0.27 + Math.floor(i / 2) + (i % 2) * 0.46, hoch = [0.24, 0.3, 0.34, 0.2][Math.floor(r() * 4)], art = t < 0.42 ? 0 : t < 0.5 ? 3 : t < 0.86 ? 1 : 2; stueckgut(s, r, x + (r() - 0.5) * 0.02, h ? y : HB, z + (r() - 0.5) * 0.02, 0.4, hoch, 0.4, grob ? 0 : art, [F.weiss, F.gelb, F.gelb, '#cfd6da'][Math.floor(r() * 4)]); }
    });
  }
  // Bereitstellung im Hof, Bodenmarkierung
  for (let i = 0; i < 9; i++) stueckgut(s, r, -1.4 - (i % 3) * 0.48, 0.183, 4.45 - Math.floor(i / 3) * 0.48, 0.4, [0.22, 0.32, 0.27][(i * 7) % 3], 0.4, grob ? 0 : [0, 1, 3, 2, 0, 1, 1, 0, 2][i], [F.gelb, F.weiss, F.weiss][i % 3]);
  for (let i = 0; i < 6; i++) s.box([F.weiss, 0.7, 0], 3.2, 0.184, -3.9 + i * 1.4, 2.1, 0.006, 0.04); s.box([F.gelb, 0.7, 0], -1.9, 0.184, 4.76, 1.7, 0.006, 0.035).box([F.gelb, 0.7, 0], -1.9, 0.184, 3.36, 1.7, 0.006, 0.035); for (const x of [-2.625, -1.375, -0.125]) for (const k of [-0.36, 0.36]) s.box([F.gelb, 0.6, 0], x + k, HB + 0.004, -0.6, 0.025, 0.004, 6);
  return s.fertig();
}
export function dach(grob = false) {
  const s = new Satz(), D = ['#4a545b', 0.5, 0.15], W = M.lackW, X0 = -3.85, X1 = 1.85, Z0 = -4.05, Z1 = 3.15;
  for (const k of [0, 1]) { s.box(D, k ? X1 : X0, 0, -0.45, 0.12, 0.24, 7.3, 0.012).box(D, -1, 0, k ? Z1 : Z0, 5.7, 0.24, 0.12, 0.012); s.box(M.alu, k ? X1 + 0.02 : X0 - 0.02, 0.125, -0.45, 0.17, 0.02, 7.36, 0.004).box(M.alu, -1, 0.125, k ? Z1 + 0.02 : Z0 - 0.02, 5.8, 0.02, 0.17, 0.004); }
  // Binder als Fachwerk, Pfetten, Lichtbänder
  const n = grob ? 5 : 9; for (let i = 0; i < n; i++) { const z = misch(Z0 + 0.4, Z1 - 0.4, i / (n - 1)); for (const y of [-0.1, 0.08]) s.box(W, -1, y, z, 5.6, 0.03, 0.04); if (!grob) for (let j = 0; j < 16; j++) s.strebe(W, [X0 + 0.1 + j * 0.35, j % 2 ? 0.08 : -0.1, z], [X0 + 0.1 + (j + 1) * 0.35, j % 2 ? -0.1 : 0.08, z], 0.018, 3); }
  for (let i = 0; i < 13; i++) s.box(W, misch(X0 + 0.2, X1 - 0.2, i / 12), 0.1, -0.45, 0.035, 0.03, 7.1); if (!grob) { for (const x of [-2.9, -1.0, 0.9]) for (let i = 0; i < 5; i++) s.box(M.licht, x, -0.125, -3.3 + i * 1.42, 0.05, 0.02, 0.8, 0.005); for (const x of [-2, 0.1]) s.strebe(M.lackG, [x, -0.04, Z0 + 0.2], [x, -0.04, Z1 - 0.2], 0.022, 5); }
  // Dachhaut: Paneele mit durchscheinenden Bändern, Kuppeln und Lüfter
  s.feld('paneel'); for (let i = 0; i < 5; i++) for (let j = 0; j < 6; j++) { const x0 = X0 + 0.06 + i * 1.116, z0 = Z0 + 0.06 + j * 1.18, licht = i % 2 === 1; const w = licht ? ['#a9c0cb', 0.12, 0.1] : ['#cfd4d4', 0.6, 0]; s.flaeche(w, [x0, 0.128, z0 + 1.18], [x0 + 1.116, 0.128, z0 + 1.18], [x0 + 1.116, 0.128, z0], [x0, 0.128, z0]).flaeche(licht ? M.licht : ['#cdd2d2', 0.7, 0], [x0 + 1.116, 0.12, z0 + 1.18], [x0, 0.12, z0 + 1.18], [x0, 0.12, z0], [x0 + 1.116, 0.12, z0]); } s.feld();
  if (!grob) { for (const [x, z] of [[-2.7, -2.6], [-2.7, 1.6], [0.6, -0.6]]) { s.box(M.blech, x, 0.2, z, 0.5, 0.14, 0.36, 0.015); s.feld('gitter').box(M.voll, x, 0.2, z + 0.182, 0.42, 0.09, 0.004).feld(); s.dreh(M.rahmen, [[0.11, 0], [0.11, 0.025], [0.09, 0.03], [0.085, 0.01], [0, 0.01]], x, 0.27, z, 'y', 16); } }
  return s.fertig();
}

// Kaimauer, 18 lang, Oberkante y = 0.2: Betonplatten, Kranschienen, Poller, Fender, Stellplatzlinien. ansatz = x der beiden Schienen
export function kaimauer(schienen = [-0.55, 1.85]) {
  const s = new Satz(), B1 = ['#d9dad5', 0.88, 0], o = 0.2, X = 2.45; s.box([F.beton, 0.9, 0], 0, -0.36, 0, 4.88, 1.1, 18);
  s.feld('boden'); for (let i = 0; i < 3; i++) for (let j = 0; j < 11; j++) { const x0 = -X + i * 1.633, z0 = -9 + j * 1.636; s.flaeche(B1, [x0, o, z0 + 1.636], [x0 + 1.633, o, z0 + 1.636], [x0 + 1.633, o, z0], [x0, o, z0]); }
  s.feld('beton'); for (let j = 0; j < 15; j++) { const a = 9 - j * 1.2; s.flaeche(B1, [X, -0.9, a], [X, -0.9, a - 1.2], [X, o, a - 1.2], [X, o, a]).flaeche(B1, [-X, -0.9, a - 1.2], [-X, -0.9, a], [-X, o, a], [-X, o, a - 1.2]); } for (const k of [-1, 1]) for (let i = 0; i < 4; i++) { const a = k * (-X + i * 1.225), b = a + k * 1.225; s.flaeche(B1, [a, -0.9, k * 9], [b, -0.9, k * 9], [b, o, k * 9], [a, o, k * 9]); } s.feld();
  s.box(['#c9cac4', 0.85, 0], X - 0.06, o + 0.012, 0, 0.16, 0.05, 18.02, 0.012).box([F.gelb, 0.6, 0], X - 0.25, o + 0.004, 0, 0.07, 0.006, 18);
  for (const x of schienen) { s.box(M.rahmen, x, o + 0.001, 0, 0.1, 0.006, 18).box(M.stahl, x, o + 0.006, 0, 0.026, 0.016, 18); }
  for (let i = 0; i < 12; i++) { const z = -8.25 + i * 1.5; s.dreh(M.lackD, [[0.055, 0], [0.045, 0.03], [0.04, 0.09], [0.07, 0.105], [0.066, 0.135], [0, 0.145]], X - 0.09, o + 0.03, z, 'y', 14); s.rolle(M.gummi, X + 0.07, -0.12, z + 0.75, 0.085, 0.5, 'y', 14); s.box(M.rahmen, X + 0.005, -0.12, z + 0.75, 0.03, 0.62, 0.24); } for (let i = 0; i < 5; i++) leiter(s, M.lackG, X + 0.02, -0.7, o + 0.03, -7 + i * 3.5, 0.09, 'x');
  for (const x of [-2.33, -1.0]) s.box([F.weiss, 0.7, 0], x, o + 0.003, 0, 0.03, 0.005, 17.6); for (let i = 0; i < 14; i++) s.box([F.weiss, 0.7, 0], -1.665, o + 0.003, -8.8 + i * 1.354, 1.33, 0.005, 0.03);
  return s.fertig();
}

/* ---------- Containerschiff ---------- */
const SL = 13, SB = 1.35, SU = -0.75, SH = 1.87, DECK = 0.92;
// Rumpfform: s = 0 Heck … 1 Steven, h = 0 Kiel … 1 Oberkante Schanzkleid
const sprung = (s) => 0.3 * weich(0.82, 1, s) + 0.05 * (1 - weich(0, 0.12, s));
function rumpf(s, h, aus = 0) {
  const k = Math.max(0, (s - 0.7) / 0.3), a = Math.max(0, (0.09 - s) / 0.09), oben = 1 - k ** 2.9, unten = Math.max(0, 1 - k ** 1.15 * 1.06), kimm = Math.sqrt(Math.min(1, 0.32 + h * 1.9));
  const b = SB * kimm * (unten + (oben - unten) * h ** 1.25) * (1 - a * a * 0.16) * (1 - weich(0.02, 0.16, 0.16 - s) * 0.75 * Math.max(0, 1 - h / 0.36));
  return [Math.max(0, b) + aus, SU + h * (SH + sprung(s)), -SL / 2 + s * SL + k * 0.94 * h ** 1.4 - 0.1 * a * (1 - h)];
}
const deckH = (s) => (DECK - SU) / (SH + sprung(s));
export function schiffsrumpf(grob = false) {
  const s = new Satz(), n = grob ? 26 : 64, H = grob ? [0, 0.2, 0.33, 0.64, 0.945, 1] : [0, 0.07, 0.16, 0.25, 0.33, 0.42, 0.52, 0.64, 0.74, 0.85, 0.945, 1], S = (i) => { const t = i / n; return t < 0.5 ? t * 1.3 : 0.65 + (t - 0.5) * 0.7; }, W = [M.voll[0], 0.42, 0], w = M.lackW;
  for (const k of [-1, 1]) {
    s.haut((i, j) => { const p = rumpf(S(i), H[j]); p[0] *= k; return p; }, n, H.length - 1, { stoff: (i, j) => (j < (grob ? 2 : 4) ? [M.voll[0], 0.75, 0] : W), feld: 'schiff', uv: (i, j) => [S(i), H[j]], um: k > 0 });
    s.haut((i, j) => { const u = rumpf(S(i), j ? 1 : deckH(S(i))); return [k * Math.max(0, u[0] - 0.035), u[1], u[2]]; }, n, 1, { stoff: ['#d9dbd6', 0.6, 0], um: k < 0 }); // Innenseite des Schanzkleids
    s.haut((i, j) => { const u = rumpf(S(i), 1); return [k * Math.max(0, u[0] + [0.008, 0.008, -0.043, -0.043][j]), u[1] + [-0.012, 0.014, 0.014, -0.012][j], u[2]]; }, n, 3, { stoff: w, um: k > 0, knick: 20 });
  }
  s.haut((i, j) => { const p = rumpf(S(i), deckH(S(i))); return [(j ? 1 : -1) * p[0], DECK, p[2]]; }, n, 1, { stoff: ['#7d8a86', 0.7, 0], feld: 'boden', uv: (i, j) => [(i % 6) / 6, j] });
  s.haut((i, j) => { const p = rumpf(0, H[i]); return [(j - 1) * p[0], p[1], p[2]]; }, H.length - 1, 2, { stoff: W, feld: 'schiff', uv: (i, j) => [j * 0.1, H[i]], um: false }); s.haut((i, j) => { const p = rumpf(0, i ? 1 : deckH(0)); return [(j ? 1 : -1) * (p[0] - 0.03), p[1], p[2] + 0.035]; }, 1, 1, { stoff: ['#d9dbd6', 0.6, 0], um: true });
  { const g = new SphereGeometry(1, grob ? 10 : 24, grob ? 6 : 14); g.scale(0.24, 0.25, 0.72); s.rein(g, ['#8b3225', 0.7, 0], 0, -0.5, 6.35); } // Wulstbug
  // Luken unter der Decksladung
  s.box(M.rahmen, 0, DECK + 0.012, 0.09, 2.36, 0.03, 8.46).box(M.rahmen, 0, DECK + 0.012, 4.92, 1.42, 0.03, 1.2); 
  if (grob) { s.feld('fenster').box(w, 0, 1.95, -4.7, 2.0, 2.06, 0.72).feld().box(w, 0, 3.05, -4.62, 2.7, 0.36, 0.72, 0.04).box(M.glas, 0, 3.07, -4.25, 2.5, 0.16, 0.02).box(M.lackG, 0, 2.6, -5.45, 0.5, 1.6, 0.62, 0.08).box(M.lackD, 0, 3.44, -5.45, 0.52, 0.12, 0.64, 0.05).strebe(w, [0, 1, 6.7], [0, 2.3, 6.7], 0.05); return s.fertig(); }
  // Flicken auf der Bordwand: Name am Bug, Schriftzug mittschiffs, Tiefgangsmarken
  const flicken = (k, feld, s0, s1, h0, h1, m2 = 10) => s.haut((i, j) => { const p = rumpf(misch(s0, s1, i / m2), misch(h0, h1, j), 0.005); p[0] *= k; return p; }, m2, 1, { stoff: W, feld, uv: (i, j) => [k > 0 ? 1 - i / m2 : i / m2, j], um: k > 0 });
  for (const k of [-1, 1]) {
    flicken(k, 'namedunkel', 0.36, 0.625, 0.365, 0.625); flicken(k, 'bugname', 0.83, 0.925, 0.735, 0.815); 
    // Anker in der Klüse
    const [ax, ay, az] = rumpf(0.945, 0.66, 0.012), g = 0.42; s.rein(new CylinderGeometry(0.085, 0.085, 0.03, 18), M.lackD, k * ax, ay + 0.05, az, 0, k * g, k * PI / 2 - k * 0.5); s.box(M.kunst, k * (ax - 0.01), ay - 0.05, az, 0.045, 0.24, 0.05, 0.01, 0, -k * g, -k * 0.35); s.box(M.kunst, k * (ax - 0.035), ay - 0.16, az, 0.06, 0.07, 0.24, 0.02, 0, -k * g, -k * 0.35);
    s.box(M.lackD, k * 1.16, DECK + 0.02, 0.09, 0.035, 0.05, 8.46); // Süll
    // Reling auf dem Schanzkleid, an Heck und Back
    for (const [a, b] of [[0.005, 0.12], [0.86, 0.985]]) { const p = Array.from({ length: 6 }, (_, i) => { const q2 = rumpf(misch(a, b, i / 5), 1, -0.02); return [k * Math.max(0.02, q2[0]), q2[1], q2[2]]; }); gelaender(s, p, 0.11, { w, abstand: 0.2 }); }
    // Rettungsboot in Davits
    const x = k * 1.14, y = 1.62, z = -4.72, b = new SphereGeometry(1, 16, 10); b.scale(0.12, 0.125, 0.33); s.rein(b, ['#d8661c', 0.4, 0], x, y, z); s.box(['#d8661c', 0.4, 0], x, y + 0.09, z - 0.12, 0.12, 0.1, 0.16, 0.03); for (const d of [-0.2, 0.2]) s.draht(w, [[k * 0.98, 1.36, z + d], [k * 1.16, 1.4, z + d], [k * 1.24, 1.78, z + d], [k * 1.14, 1.86, z + d]], 0.028, 4).strebe(M.seil, [k * 1.14, 1.86, z + d], [k * 1.14, 1.74, z + d], 0.01, 3); s.draht(M.seil, [[k * 1.24, 1.6, z - 0.3], [k * 1.26, 1.6, z + 0.3]], 0.008);
  }
  gelaender(s, [[-1.02, SU + SH + sprung(0), -6.47], [1.02, SU + SH + sprung(0), -6.47]], 0.11, { w });
  // Lukenbügel zwischen den Containerbuchten
  for (let i = -1; i < 8; i++) { const z = -2.945 + i * 1.21, hoch = i < 0 || i === 7 ? 0.62 : 0.98; const eng = i === 7, X = eng ? 0.7 : 1.16; for (let j = eng ? 1 : 0; j < (eng ? 5 : 6); j++) s.box(['#c3c8c6', 0.5, 0.1], -1.1625 + j * 0.465, DECK + hoch / 2, z, 0.025, hoch, 0.032); for (let y = 0.32; y <= hoch + 0.01; y += 0.33) s.box(['#c3c8c6', 0.5, 0.1], 0, DECK + y, z, 2 * X + 0.04, 0.022, 0.034); for (const k of [-1, 1]) { s.strebe(['#c3c8c6', 0.5, 0.1], [k * X, DECK, z], [k * (X - 0.46), DECK + 0.32, z], 0.016, 3); s.box(M.lackG, k * (X + 0.04), DECK + hoch - 0.02, z, 0.05, 0.05, 0.03); } }
  // Aufbau: fünf Decks mit Fensterbändern, umlaufenden Balkonen und Reling
  const fen = (feld, y, h, b, zv, zh, vorn = true) => { const d = 0.004; s.feld(feld); if (vorn) s.flaeche(W, [-b, y, zv + d], [b, y, zv + d], [b, y + h, zv + d], [-b, y + h, zv + d]).flaeche(W, [b, y, zh - d], [-b, y, zh - d], [-b, y + h, zh - d], [b, y + h, zh - d]); const x = b / 0.97 + d, m2 = (zv - zh) * 0.04; s.feld('fensterS').flaeche(W, [x, y, zv - m2], [x, y, zh + m2], [x, y + h, zh + m2], [x, y + h, zv - m2]).flaeche(W, [-x, y, zh + m2], [-x, y, zv - m2], [-x, y + h, zv - m2], [-x, y + h, zh + m2]).feld(); };
  for (let d = 0; d < 5; d++) { const y = DECK + d * 0.395, b = d < 1 ? 1.12 : 0.96, zv = -4.345, zh = -5.02, zb = d < 1 ? 0 : 0.14; s.feld('schmutz').box([w[0], 0.4, 0], 0, y + 0.1975, (zv + zh) / 2, 2 * b, 0.395, zv - zh).feld(); fen('fenster', y + 0.13, 0.16, b * 0.97, zv, zh); s.box(w, 0, y + 0.395, (zv + zh) / 2 - 0.06, 2 * b + 0.12, 0.022, zv - zh + 0.17, 0.005); if (d < 4) { const g = b + 0.05, y2 = y + 0.406; gelaender(s, [[-g, y2, zv - 0.02], [-g, y2, zh - 0.13], [g, y2, zh - 0.13], [g, y2, zv - 0.02]], 0.1, { w, abstand: 0.22, dick: 0.0065 }); } if (d) for (const k of [-1, 1]) s.strebe(w, [k * 0.55, y + 0.01, zh - 0.1], [k * 0.15, y + 0.385, zh - 0.1], 0.03, 4); }
  // Brücke mit geneigten Scheiben und Nocken bis zur Bordwand
  const by = 2.9; s.box(w, 0, by, -4.66, 2.76, 0.03, 0.8, 0.008); s.haut((i, j) => { const q2 = [[-1.0, by + 0.015, 0], [-1.0, by + 0.13, 0], [-1.03, by + 0.29, 0.045], [-1.03, by + 0.33, 0.045]][j], e2 = [[1, 1], [1, -1], [-1, -1], [-1, 1], [1, 1]][i], aus = q2[2]; return [e2[0] * (1.0 + aus * 0.6), q2[1], e2[1] > 0 ? -4.33 + aus : -5.0 - aus * 0.4]; }, 4, 3, { stoff: (i, j) => (j === 1 ? M.fuge : w), knick: 10, um: true });
  for (let i = 0; i < 12; i++) { const x0 = -0.985 + i * 0.1645, x1 = x0 + 0.15; s.feld('scheibe').flaeche(M.scheibe, [x0, by + 0.137, -4.323], [x1, by + 0.137, -4.323], [x1, by + 0.283, -4.281], [x0, by + 0.283, -4.281]).feld(); }
  for (const k of [-1, 1]) { for (let i = 0; i < 4; i++) { const a = -4.34 - i * 0.165, b = a - 0.15, x = k * 1.006, t = k * 1.032, v = k > 0 ? [a, b] : [b, a]; s.feld('scheibe').flaeche(M.scheibe, [x, by + 0.137, v[0]], [x, by + 0.137, v[1]], [t, by + 0.283, v[1]], [t, by + 0.283, v[0]]).feld(); } s.box(w, k * 1.37, by + 0.075, -4.62, 0.02, 0.14, 0.62, 0.004).box(w, k * 1.2, by + 0.075, -4.31, 0.36, 0.14, 0.02, 0.004).box(w, k * 1.2, by + 0.075, -4.94, 0.36, 0.14, 0.02, 0.004); s.strebe(w, [k * 1.3, by, -4.62], [k * 0.98, by - 0.36, -4.62], 0.035, 4); s.box(M.kunst, k * 1.28, by + 0.13, -4.38, 0.05, 0.1, 0.05, 0.01); s.box(['#b3241c', 0.3, 0], k * 1.375, by + 0.05, -4.4, 0.02, 0.04, 0.05); }
  s.box(w, 0, by + 0.345, -4.66, 2.14, 0.03, 0.8, 0.008); gelaender(s, [[-1.0, by + 0.36, -4.32], [1.0, by + 0.36, -4.32], [1.0, by + 0.36, -5.0], [-1.0, by + 0.36, -5.0], [-1.0, by + 0.36, -4.32]], 0.09, { w, abstand: 0.22, dick: 0.0065 });
  // Radarmast, Antennenkuppeln
  for (const [a, b] of [[-0.12, -4.5], [0.12, -4.5], [0, -4.82]]) s.strebe(w, [a, by + 0.36, b], [a * 0.2, by + 1.1, -4.62], 0.026, 5); for (const y of [0.62, 0.84]) s.box(w, 0, by + y, -4.6, 0.3, 0.014, 0.2); s.strebe(w, [0, by + 1.05, -4.62], [0, by + 1.45, -4.62], 0.02, 5); s.box(w, 0, by + 1.1, -4.62, 0.56, 0.018, 0.018); s.box(M.lackD, 0, by + 0.69, -4.54, 0.42, 0.028, 0.03, 0.008, 0, 0.35).box(M.lackD, 0, by + 0.91, -4.55, 0.32, 0.024, 0.026, 0.008, 0, -0.5); s.rolle(w, 0, by + 0.655, -4.54, 0.022, 0.05, 'y', 8).rolle(w, 0, by + 0.875, -4.55, 0.02, 0.05, 'y', 8);
  for (const [x, z, r] of [[-0.7, -4.75, 0.085], [0.72, -4.78, 0.07], [0.45, -4.5, 0.05]]) { s.rein(new SphereGeometry(r, 14, 10), w, x, by + 0.36 + r * 1.5, z); s.rolle(w, x, by + 0.36 + r * 0.4, z, r * 0.6, r, 'y', 10); } for (const x of [-0.27, 0.27]) s.strebe(M.stahl, [x, by + 1.1, -4.62], [x, by + 1.36, -4.62], 0.008, 3);
  // Schornstein mit Bildmarke, Abgasrohre, Lüfter; Maschinenschacht darunter
  s.feld('schmutz').box([w[0], 0.45, 0], 0, 1.36, -5.52, 1.5, 0.86, 0.8).feld(); gelaender(s, [[-0.73, 1.79, -5.2], [-0.73, 1.79, -5.9], [0.73, 1.79, -5.9], [0.73, 1.79, -5.2]], 0.1, { w, abstand: 0.22 }); s.box(M.lackG, 0, 2.5, -5.48, 0.52, 1.44, 0.66, 0.1); s.box(M.lackD, 0, 3.27, -5.48, 0.5, 0.12, 0.64, 0.05); for (const k of [-1, 1]) s.feld('leitwerk').flaeche([F.gelb, 0.34, 0], [k * 0.263, 2.45, -5.48 + k * 0.26], [k * 0.263, 2.45, -5.48 - k * 0.26], [k * 0.263, 2.97, -5.48 - k * 0.26], [k * 0.263, 2.97, -5.48 + k * 0.26], [0, 0.02, 0.6, 0.98]).feld();
  for (const [x, z, r, h] of [[-0.09, -5.32, 0.05, 0.22], [0.09, -5.32, 0.05, 0.2], [0, -5.5, 0.07, 0.26], [-0.1, -5.68, 0.035, 0.18], [0.1, -5.68, 0.035, 0.16]]) s.rolle(M.kunst, x, 3.3 + h / 2, z, r, h, 'y', 12); s.feld('gitter').box(M.voll, 0, 2.2, -5.815, 0.36, 0.3, 0.01).box(M.voll, 0.755, 1.4, -5.5, 0.01, 0.3, 0.4).box(M.voll, -0.755, 1.4, -5.5, 0.01, 0.3, 0.4).feld(); for (const x of [-0.95, 0.95]) s.dreh(w, [[0.045, 0], [0.045, 0.16], [0.085, 0.17], [0.085, 0.22], [0, 0.25]], x, DECK, -5.5, 'y', 12);
  // Verholdeck achtern und Back: Winden, Poller, Vormast, Wellenbrecher, kleiner Kran
  const winde = (x, z, r = 0.075) => { for (const d of [-0.12, 0.12]) s.box(['#4b6a5d', 0.5, 0], x + d, DECK + 0.07, z, 0.03, 0.15, 0.16, 0.01); s.dreh(M.seil, [[r * 1.35, -0.1], [r * 1.35, -0.085], [r * 0.85, -0.08], [r * 0.85, 0.08], [r * 1.35, 0.085], [r * 1.35, 0.1]], x, DECK + 0.1, z, 'x', 14); s.box(['#4b6a5d', 0.5, 0], x + 0.19, DECK + 0.09, z, 0.1, 0.12, 0.12, 0.02); }, poller = (x, z) => { s.box(M.lackD, x, DECK + 0.01, z, 0.07, 0.02, 0.18); for (const d of [-0.05, 0.05]) s.dreh(M.lackD, [[0.022, 0], [0.022, 0.08], [0.032, 0.085], [0.03, 0.1], [0, 0.1]], x, DECK, z + d, 'y', 10); };
  for (const x of [-0.5, 0.5]) { winde(x, -6.15); winde(x * 0.55, 6.12, 0.075); poller(x * 1.7, -6.2); poller(x * 0.9, 6.35); s.draht(M.kunst, [[x * 0.55, DECK + 0.16, 6.17], [x * 0.5, DECK + 0.05, 6.45], [x * 0.46, DECK + 0.02, 6.6]], 0.024, 4); }
  s.haut((i, j) => [[-0.6, 0, 0.6][i], DECK + j * 0.26, [5.64, 5.84, 5.64][i] - j * 0.05], 2, 1, { stoff: w }).haut((i, j) => [[-0.6, 0, 0.6][i], DECK + j * 0.26, [5.625, 5.825, 5.625][i] - j * 0.05], 2, 1, { stoff: w, um: true });
  s.strebe(w, [0, DECK, 6.75], [0, 2.35, 6.72], 0.05, 8); for (const k of [-1, 1]) s.strebe(w, [k * 0.16, DECK, 6.5], [0, 1.75, 6.72], 0.022, 5); s.box(w, 0, 1.95, 6.76, 0.22, 0.015, 0.16).box(M.licht, 0, 2.38, 6.72, 0.05, 0.05, 0.05, 0.015).box(w, 0, 2.2, 6.72, 0.36, 0.016, 0.016); leiter(s, w, 0, DECK, 1.94, 6.79, 0.05);
  s.rolle(w, 0.62, 1.12, -5.95, 0.05, 0.42, 'y', 12); s.strebe(M.lackG, [0.62, 1.32, -5.95], [0.05, 1.62, -6.3], 0.05, 5).strebe(M.seil, [0.05, 1.6, -6.3], [0.05, 1.2, -6.3], 0.008, 3);
  return s.fertig();
}

/* ---------- Frachtflugzeug ---------- */
const FR = 0.62;
const rumpfR = (z) => { if (z > 3.3) { const t = klemm((z - 3.3) / 1.7); return [FR * (1 - t ** 2.15) ** 0.58, -0.15 * t * t]; } if (z < -2.35) { const t = klemm((-2.35 - z) / 2.65); return [FR * (1 - 0.9 * t ** 1.75), 0.4 * t ** 1.6]; } return [FR, 0]; };
// Punkt auf der Haut: phi = 0 oben, PI/2 Seite, PI Bauch
const hautP = (z, phi, k = 1, aus = 0) => { const [r, y] = rumpfR(z); return [k * Math.sin(phi) * (r + aus), y + Math.cos(phi) * (r + aus), z]; };
// Rumpfschale getrennt, damit sie sich im Shader aufschneiden lässt
export function flugzeugRumpf(grob = false) {
  const s = new Satz(), W = [M.voll[0], 0.3, 0.02], ZL = []; const nk = grob ? 6 : 18, nm = grob ? 6 : 14, nh = grob ? 7 : 18, ring = grob ? 10 : 26;
  for (let i = 0; i <= nh; i++) ZL.push(misch(-5, -2.35, i / nh)); for (let i = 1; i <= nm; i++) ZL.push(misch(-2.35, 3.3, i / nm)); for (let i = 1; i <= nk; i++) ZL.push(3.3 + 1.7 * Math.sin(i / nk * PI / 2) ** 1.0);
  for (const k of [-1, 1]) s.haut((i, j) => hautP(Math.min(ZL[i], 4.9995), PI * (1 - j / ring), k), ZL.length - 1, ring, { stoff: W, feld: 'flieger', uv: (i, j) => [(ZL[i] + 5) / 10, j / ring], um: k > 0, knick: 60 });
  { const [r, y] = rumpfR(-5); s.dreh(M.kunst, [[0.001, -5.05], [r * 0.7, -5.04], [r, -5]], 0, y, 0, 'z', 14); } // Auslass der Hilfsturbine
  const flick = (k, w, z0, z1, z2, z3, a, b, aus, n = 3, opt = {}) => s.haut((i, j) => { const u = i / n, v = j / n, z = misch(misch(z0, z1, u), misch(z2, z3, u), v); return hautP(z, misch(a, b, v), k, aus); }, n, n, { stoff: w, um: k < 0, knick: 60, ...opt }), g = PI / 180;
  if (grob) { for (const k of [-1, 1]) flick(k, M.glas, 4.3, 4.62, 4.2, 4.42, 4 * g, 74 * g, 0.004); return s.fertig(); }
  // Cockpit: sechs Scheiben im dunklen Rahmen; vorne geneigt, hinten schmaler
  for (const k of [-1, 1]) {
    flick(k, M.kunst, 4.385, 4.665, 4.33, 4.615, 0, 34 * g, 0.003, 4); flick(k, M.kunst, 4.33, 4.615, 4.2, 4.47, 34 * g, 64 * g, 0.003, 4); flick(k, M.kunst, 4.2, 4.47, 4.13, 4.33, 64 * g, 80 * g, 0.003, 3);
    flick(k, M.glas, 4.405, 4.645, 4.36, 4.605, 2.4 * g, 31 * g, 0.007, 4); flick(k, M.glas, 4.35, 4.592, 4.235, 4.467, 36 * g, 61 * g, 0.007, 4); flick(k, M.glas, 4.225, 4.44, 4.16, 4.33, 66 * g, 78 * g, 0.007, 3);
    // Schriftzug über dem gelben Streifen, Statikdruckfeld, Wartungstür
    s.haut((i, j) => hautP(misch(-1.95, 1.55, i / 10), misch(85, 40, j / 5) * g, k, 0.004), 10, 5, { stoff: W, feld: 'nameweiss', uv: (i, j) => [k > 0 ? 1 - i / 10 : i / 10, j / 5], um: k > 0, knick: 60 });
  }
  // Antennen, Blinklicht, Staurohre
  for (const [z, h] of [[2.6, 0.1], [0.4, 0.08], [-1.9, 0.07]]) s.haut((i, j) => { const e2 = [[0, 0.09], [0.012, 0], [0, -0.09], [-0.012, 0], [0, 0.09]][i]; return [e2[0] * (1 - j * 0.6), FR - 0.004 + j * h, z + e2[1] * (1 - j * 0.45) - j * 0.05]; }, 4, 1, { stoff: W, um: true }); s.rein(new SphereGeometry(0.025, 8, 6), ['#c22a1c', 0.2, 0], 0, FR + 0.005, -0.8); for (const k of [-1, 1]) for (const y of [0, -0.06]) { const p = hautP(4.35, 1.75 - y * 2, k, 0.012); s.strebe(M.stahl, [p[0] * 0.96, p[1], p[2] - 0.02], [p[0] * 1.05, p[1], p[2] + 0.06], 0.009, 4); }
  return s.fertig();
}
// Flügelhaut über Schnitte { p: Nasenpunkt, t: Tiefe, d: Dicke, n: [Dickenrichtung x, y] }
const PROFIL = [1, 0.75, 0.5, 0.28, 0.12, 0.035, 0, 0.035, 0.12, 0.28, 0.5, 0.75, 1];
const dicke = (x) => 5 * (0.2969 * Math.sqrt(x) - 0.126 * x - 0.3516 * x * x + 0.2843 * x ** 3 - 0.1036 * x ** 4);
function trag(s, stoff, feld, S, um, wolb = 0, grob = false) {
  const X = grob ? [1, 0.4, 0, 0.4, 1] : PROFIL, k = X.length - 1, sp = S.map((_, i) => i / (S.length - 1));
  s.haut((i, j) => { const { p, t, d, n } = S[i], x = X[j], h = (j <= k / 2 ? 1 : -0.72) * dicke(x) * d * t + wolb * 4 * x * (1 - x) * t; return [p[0] + n[0] * h, p[1] + n[1] * h, p[2] - x * t]; }, S.length - 1, k, { stoff, feld, uv: (i, j) => [X[j], S[i].v ?? sp[i]], um, knick: 62 });
  const L = S.length - 1; s.haut((i, j) => { const q2 = S[L], x = X[j], h = (j <= k / 2 ? 1 : -0.72) * dicke(x) * q2.d * q2.t + wolb * 4 * x * (1 - x) * q2.t; return i ? [q2.p[0], q2.p[1], q2.p[2] - x * q2.t] : [q2.p[0] + q2.n[0] * h, q2.p[1] + q2.n[1] * h, q2.p[2] - x * q2.t]; }, 1, k, { stoff: Array.isArray(stoff) ? stoff : M.lackW, um });
}
export function flugzeugTeile(grob = false) {
  const s = new Satz(), n = grob ? 18 : 40, FW = ['#f1f3f3', 0.32, 0.12], ell = (r, x, y, z, a, b, c2, w) => { const g = new SphereGeometry(1, r, Math.round(r * 0.7)); g.scale(a, b, c2); s.rein(g, w, x, y, z); };
  ell(grob ? 10 : 24, 0, -0.42, 0.35, 0.5, 0.3, 1.75, [F.weiss, 0.32, 0]); // Flügelwurzel-Verkleidung
  s.spiegel(() => {
    // Tragflügel mit Knick und hochgezogener Spitze
    const S = [], E = grob ? [0, 0.34, 1] : [0, 0.08, 0.2, 0.34, 0.5, 0.66, 0.82, 0.94, 1]; for (const e2 of E) S.push({ p: [0.3 + e2 * 4.75, -0.34 + 0.18 * e2 + 0.42 * e2 * e2, 1.62 - e2 * 2.4], t: e2 < 0.34 ? misch(2.25, 1.24, e2 / 0.34) : misch(1.24, 0.46, (e2 - 0.34) / 0.66), d: misch(0.135, 0.095, e2), n: [-0.06 - 0.14 * e2, 1], v: e2 * 0.97 });
    if (!grob) for (const [a, x, y, z, t] of [[25, 0.07, 0.02, 0.05, 0.42], [55, 0.13, 0.08, 0.13, 0.36], [74, 0.165, 0.2, 0.24, 0.29], [80, 0.2, 0.42, 0.42, 0.17]]) S.push({ p: [5.05 + x, 0.26 + y, -0.78 - z], t, d: 0.09, n: [-Math.sin(a * PI / 180), Math.cos(a * PI / 180)], v: 0.985 });
    trag(s, (i) => (i > 9 ? M.lackG : FW), 'fluegel', S, true, 0.012, grob);
    // Höhenflosse
    trag(s, FW, 'fluegel', [0, 0.35, 0.7, 1].map((e2) => ({ p: [0.1 + e2 * 1.85, 0.34 + e2 * 0.18, -3.75 - e2 * 1.05], t: misch(0.98, 0.4, e2), d: 0.1, n: [-0.1, 1] })), true, 0, grob);
    const tx = 1.75, ty = -0.66, tz = 0.95; // Triebwerk, Achse in z
    if (grob) { s.dreh(M.lackW, [[0.2, -0.55], [0.29, 0], [0.3, 0.4], [0.27, 0.52], [0.23, 0.5], [0.22, 0.3], [0, 0.3]], tx, ty, tz, 'z', n); s.box(FW, tx, -0.36, 0.75, 0.05, 0.26, 0.9); return; }
    s.dreh([F.weiss, 0.26, 0.05], [[0.232, -0.5], [0.262, -0.38], [0.292, -0.15], [0.307, 0.1], [0.306, 0.3], [0.298, 0.42]], tx, ty, tz, 'z', n); s.dreh([F.gelb, 0.28, 0], [[0.3, -0.06], [0.309, -0.055], [0.3125, 0.06], [0.306, 0.065]], tx, ty, tz, 'z', n);
    s.dreh(M.chrom, [[0.298, 0.42], [0.292, 0.47], [0.28, 0.505], [0.264, 0.518], [0.25, 0.505], [0.24, 0.47]], tx, ty, tz, 'z', n); s.dreh(['#8d969a', 0.5, 0.3], [[0.24, 0.47], [0.236, 0.38], [0.244, 0.26]], tx, ty, tz, 'z', n); s.dreh(M.fuge, [[0.246, 0.2], [0, 0.2]], tx, ty, tz, 'z', n);
    for (let i = 0; i < 22; i++) { const a = i / 22 * 2 * PI, P = (r, w, z) => [tx + Math.cos(a + w) * r, ty + Math.sin(a + w) * r, tz + z]; const b = [P(0.065, -0.14, 0.27), P(0.065, 0.16, 0.33), P(0.236, 0.02, 0.36), P(0.236, -0.24, 0.27)]; s.flaeche(['#77848c', 0.3, 0.6], b[0], b[1], b[2], b[3]).flaeche(['#77848c', 0.3, 0.6], b[3], b[2], b[1], b[0]); }
    s.dreh(M.kunst, [[0.078, 0.29], [0.07, 0.35], [0.045, 0.405], [0.015, 0.43], [0, 0.432]], tx, ty, tz, 'z', 20); for (let i = 0; i < 9; i++) { const a = i * 0.55, r = 0.066 - i * 0.0058; s.box(M.licht, tx + Math.cos(a) * r, ty + Math.sin(a) * r, tz + 0.352 + i * 0.0088, 0.016, 0.011, 0.012, 0, 0, 0, a); }
    s.dreh(M.fuge, [[0.14, -0.44], [0.232, -0.5]].reverse(), tx, ty, tz, 'z', n); s.dreh(M.stahl, [[0, -0.86], [0.03, -0.84], [0.075, -0.68]], tx, ty, tz, 'z', 20).dreh(['#9b9a95', 0.35, 0.8], [[0.105, -0.72], [0.15, -0.6], [0.17, -0.42]], tx, ty, tz, 'z', 24); s.dreh(M.fuge, [[0.075, -0.69], [0.106, -0.71]].reverse(), tx, ty, tz, 'z', 20);
    s.dreh(M.fuge, [[0.2935, -0.142], [0.2945, -0.134]], tx, ty, tz, 'z', n); s.box(FW, tx + 0.24, ty + 0.2, tz + 0.12, 0.01, 0.075, 0.26, 0.004, 0, 0, -0.87);
    // Pylon: schlank, läuft vorn auf der Gondel aus
    s.haut((i, j) => { const e2 = [[0, 0.32], [0.035, 0.12], [0.038, -0.35], [0.022, -0.85], [0, -1.12], [-0.022, -0.85], [-0.038, -0.35], [-0.035, 0.12], [0, 0.32]][i], u = ty + (e2[1] > -0.45 ? 0.285 : 0.27), o = e2[1] > 0.1 ? u + 0.05 : misch(-0.27, -0.16, klemm(-e2[1])); return [tx + e2[0], j ? o : u, tz + e2[1]]; }, 8, 1, { stoff: FW, um: false, knick: 50 });
    // Klappenträger unter der Hinterkante, Entlader, Randlichter
    for (const e2 of [0.2, 0.42, 0.6, 0.78]) { const t = e2 < 0.34 ? misch(2.25, 1.24, e2 / 0.34) : misch(1.24, 0.46, (e2 - 0.34) / 0.66); ell(10, 0.3 + e2 * 4.75, -0.375 + 0.18 * e2 + 0.42 * e2 * e2, 1.62 - e2 * 2.4 - t * 0.9, 0.032, 0.045, 0.27 * (1.2 - e2 * 0.5), FW); }
    s.box(['#d8d2b0', 0.2, 0], 5.08, 0.265, -0.86, 0.05, 0.02, 0.05, 0.008);
  });
  // Seitenleitwerk mit Rückenflosse und Ruder
  trag(s, [F.gelb, 0.3, 0], 'leitwerk', (grob ? [0, 1] : [0, 0.17, 0.35, 0.55, 0.79, 0.95, 1]).map((e2) => ({ p: [0, 0.42 + e2 * 1.75, -3.12 - e2 * 1.55 - (e2 === 1 ? 0.06 : 0)], t: misch(1.5, 0.66, e2) - (e2 === 1 ? 0.08 : 0), d: e2 === 1 ? 0.05 : 0.1, n: [1, 0], v: grob ? 0 : klemm((e2 - 0.17) / 0.62) })), false, 0, grob);
  for (const k of [-1, 1]) s.haut((i, j) => [[k * (j ? 0.004 : 0.05), [0.6, 0.47][j ? 0 : 1], -2.35], [k * 0.05, j ? 0.78 : 0.45, -3.5]][i], 1, 1, { stoff: [F.gelb, 0.3, 0], um: k > 0 });
  return s.fertig();
}
export function flugzeugLadung() { // Hauptdeck: Innenverkleidung, Spanten, Rollenboden, Luftfrachtpaletten unter Netzen
  const s = new Satz(), r = zufall(12), ZV = 3.78, ZH = -3.55, innen = ['#e4e7e4', 0.6, 0], spant = ['#c9d0cf', 0.45, 0.25], breit = (z, y, d) => { const [R, m2] = rumpfR(z); return Math.sqrt(Math.max(0, (R - d) ** 2 - (y - m2) ** 2)); }, n = 34;
  // Verkleidung nur an der Rückseite und oben, damit der Schnitt freien Blick lässt
  const schale = (d, von, bis, z0, z1, nz, nw, w) => s.haut((i, j) => { const z = misch(z0, z1, i / nz), a = misch(von, bis, j / nw), [R, m2] = rumpfR(z); return [Math.sin(a) * (R - d), m2 + Math.cos(a) * (R - d), z]; }, nz, nw, { stoff: w, um: true, knick: 60 });
  schale(0.028, -PI * 0.67, 0.5, ZH, ZV, n, 14, innen); for (let i = 0; i <= 17; i++) { const z = misch(ZH + 0.1, ZV - 0.1, i / 17); schale(0.05, -PI * 0.66, 0.46, z - 0.016, z + 0.016, 1, 10, spant); s.flaeche(M.fuge, ...[[-0.2, z + 0.03], [-0.2, z + 0.02]].flatMap(([a, b]) => { const R = rumpfR(z)[0] - 0.026; return [[Math.sin(a * PI) * R, Math.cos(a * PI) * R, b], [Math.sin(-0.45 * PI) * R, Math.cos(-0.45 * PI) * R, b]]; }).filter((_, i2) => i2 < 4)); }
  for (const a of [-0.36, 0.3]) schale(0.052, a - 0.035, a + 0.035, ZH + 0.2, ZV - 0.2, 1, 2, M.licht); // Lichtleisten
  schale(0.045, -PI * 0.52, -PI * 0.49, ZH + 0.05, ZV - 0.05, n, 1, M.lackG);
  // Ladeboden mit Rollenbahnen, Führungsschienen und Unterflurträgern
  s.haut((i, j) => { const z = misch(ZH, ZV, i / n), b = breit(z, -0.27, 0.03); return [(j ? 1 : -1) * b, -0.27, z]; }, n, 1, { stoff: ['#8e989c', 0.45, 0.4], feld: 'boden', uv: (i, j) => [(i % 4) / 4, j] }); s.haut((i, j) => { const z = misch(ZH, ZV, i / n), b = breit(z, -0.3, 0.03); return [b, j ? -0.27 : -0.31, z]; }, n, 1, { stoff: spant, um: true });
  for (const x of [-0.27, -0.09, 0.09, 0.27]) { s.box(M.alu, x, -0.262, 0.1, 0.05, 0.012, 7.2); for (let i = 0; i < 52; i++) s.box(M.chrom, x, -0.252, -3.45 + i * 0.139, 0.036, 0.014, 0.022); } for (const x of [-0.445, 0.445]) s.box(M.lackG, x, -0.245, 0.35, 0.018, 0.035, 6.6, 0.004);
  for (let i = 0; i < 14; i++) s.box(spant, 0, -0.335, -3.2 + i * 0.52, 0.9, 0.05, 0.03);
  // Schnittkante der Außenhaut: Blech, Dämmung und Spantkante
  const rand = []; for (const [cz, cy, a0] of [[3.55, 0.3, 0], [-3.55, 0.3, 90], [-3.55, -0.3, 180], [3.55, -0.3, 270]]) for (let i = 0; i <= 6; i++) { const a = (a0 + i * 15) * PI / 180; rand.push([0.1 + cz + Math.cos(a) * 0.14, 0.1 + cy + Math.sin(a) * 0.14]); } const alle = []; rand.forEach(([z, y], i) => { const [z2, y2] = rand[(i + 1) % rand.length], m2 = Math.max(1, Math.round(Math.hypot(z2 - z, y2 - y) / 0.22)); for (let j = 0; j < m2; j++) alle.push([misch(z, z2, j / m2), misch(y, y2, j / m2)]); }); alle.push(alle[0]);
  s.haut((i, j) => { const [z, y] = alle[i]; return [breit(z, y, [0.001, 0.012, 0.012, 0.05][j]), y, z]; }, alle.length - 1, 3, { stoff: (i, j) => (j === 0 ? M.alu : j === 1 ? M.fuge : ['#d9c98a', 0.9, 0]), um: false }); s.haut((i, j) => { const [z, y] = alle[i]; return [breit(z, y, [0.001, 0.012, 0.012, 0.05][j]), y, z]; }, alle.length - 1, 3, { stoff: (i, j) => (j === 0 ? M.alu : j === 1 ? M.fuge : ['#d9c98a', 0.9, 0]), um: true });
  // Sieben Paletten: Alublech, Ware unter Folie oder Kartons im Verband, Netz mit Spanngurten
  for (let i = 0; i < 7; i++) {
    const z = -2.86 + i * 0.98, b = i ? 0.8 : 0.7, l = 0.84, h = [0.5, 0.62, 0.56, 0.64, 0.5, 0.62, 0.54][i], y = -0.225; s.box(M.lackG, 0, -0.234, z, b + 0.05, 0.03, l + 0.03, 0.006);
    s.feld('folie').box([[F.weiss, '#dfe3e2', F.weiss, '#f3e3ae', F.weiss, '#dfe3e2', F.weiss][i], 0.28, 0], 0, y + h / 2, z, b * 0.97, h, l * 0.97, 0.075).feld();
    const X = b / 2 - 0.004, Z = l / 2 - 0.004, o = y + h + 0.004, N = i % 2 ? ['#4a5963', 0.8, 0] : ['#d9a50a', 0.7, 0], d = 0.06; for (let a = -2; a <= 2; a++) { const u = a * 0.17; s.draht(N, [[u * b / 0.8, y, z - Z], [u * b / 0.8, o - d, z - Z], [u * b / 0.8, o, z - Z + d], [u * b / 0.8, o, z + Z - d], [u * b / 0.8, o - d, z + Z], [u * b / 0.8, y, z + Z]], 0.009).draht(N, [[-X, y, z + u], [-X, o - d, z + u], [-X + d, o, z + u], [X - d, o, z + u], [X, o - d, z + u], [X, y, z + u]], 0.009); } for (let a = 1; a < 4; a++) { const v = y + a * h / 4; s.draht(N, [[-X, v, z - Z], [X, v, z - Z], [X, v, z + Z], [-X, v, z + Z], [-X, v, z - Z]], 0.009); }
    for (const u of [-1, 0]) s.draht(N, [[X + 0.003, y + 0.02, z + u * 0.36], [X + 0.003, o - d - 0.02, z + u * 0.36 + 0.36]], 0.011).draht(N, [[X + 0.003, o - d - 0.02, z + u * 0.36], [X + 0.003, y + 0.02, z + u * 0.36 + 0.36]], 0.011);
    s.feld('kenn').flaeche(M.voll, [X + 0.004, y + 0.2, z + 0.25], [X + 0.004, y + 0.2, z + 0.1], [X + 0.004, y + 0.27, z + 0.1], [X + 0.004, y + 0.27, z + 0.25]).feld();
  }
  return s.fertig();
}

export function baum(saat, fein = 3) {
  const s = new Satz(), r = zufall(saat), v = new Vector3();
  s.rolle('#6d5038', 0, 0.2, 0, 0.05, 0.42, 'y', 6, 0.03);
  for (let i = 0; i < 5; i++) {
    const g = kugel(0.2 + r() * 0.13, fein), p = g.attributes.position;
    for (let k = 0; k < p.count; k++) { v.fromBufferAttribute(p, k); const n = 1 + 0.16 * Math.sin(v.x * 26 + saat) * Math.sin(v.y * 23) * Math.sin(v.z * 24 + i) + 0.11 * Math.sin(v.x * 71 + v.y * 40) * Math.sin(v.z * 67 + saat + v.y * 30); p.setXYZ(k, v.x * n, v.y * n * 0.92, v.z * n); }
    g.computeVertexNormals();
    s.rein(g, ['#6a6f38', '#5a6130', '#787a42', '#4f5a2d', '#666b34'][i], (r() - 0.5) * 0.3, 0.45 + r() * 0.3, (r() - 0.5) * 0.3);
  }
  return s.fertig();
}

export function wolke(saat, fein = 6) {
  const g = kugel(1, fein), p = g.attributes.position, v = new Vector3();
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const n = 1 + 0.13 * Math.sin(v.x * 5 + saat) * Math.sin(v.y * 6 + saat * 2) + 0.08 * Math.sin(v.z * 11 + saat) * Math.sin(v.x * 12) + 0.05 * Math.sin(v.y * 19 + v.x * 6) * Math.sin(v.z * 21 + v.x * 9) + 0.02 * Math.sin(v.x * 43) * Math.sin(v.y * 47 + v.z * 20); p.setXYZ(i, v.x * n, v.y * n, v.z * n); }
  g.computeVertexNormals(); return new Satz().rein(g, '#ffffff').fertig();
}

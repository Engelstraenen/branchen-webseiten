// Bausatz für die Miniaturwelt: Fahrzeuge, Kran, Lager, Schiff, Flugzeug, Bäume.
// Alle Modelle: Länge in z (Bug/Front zeigt nach +z), Höhe in y, Breite in x, Unterkante bei y = 0.
import { BoxGeometry, BufferAttribute, BufferGeometry, Color, CylinderGeometry, Euler, IcosahedronGeometry, LatheGeometry, Matrix4, Quaternion, Vector2, Vector3 } from 'three';
import { mergeGeometries, mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

export const F = { gelb: '#e2a900', weiss: '#e4e3de', hell: '#c9cccb', grau: '#9aa1a4', beton: '#c3c5c2', dunkel: '#2a3036', glas: '#1b242b', blau: '#24405c', rot: '#8e3527', holz: '#b98d55', pappe: '#c9a473', asphalt: '#565b5e' };

export const zufall = (saat) => () => { saat = (saat + 0x6d2b79f5) | 0; let t = Math.imul(saat ^ (saat >>> 15), 1 | saat); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

const c = new Color(), m = new Matrix4(), q = new Quaternion(), e = new Euler(), eins = new Vector3(1, 1, 1);

// Kugelgitter mit gemeinsamen Ecken, sonst wirken Kronen und Wolken facettiert
const kugel = (r, d) => { const g = new IcosahedronGeometry(r, d); g.deleteAttribute('uv'); g.deleteAttribute('normal'); return mergeVertices(g, 1e-4); };

export class Satz {
  constructor() { this.t = []; }

  rein(geo, farbe, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
    let g = geo.index ? geo.toNonIndexed() : geo;
    for (const n of Object.keys(g.attributes)) if (!['position', 'normal', 'color'].includes(n)) g.deleteAttribute(n);
    g.applyMatrix4(m.compose(new Vector3(x, y, z), q.setFromEuler(e.set(rx, ry, rz)), eins));
    if (farbe) {
      c.set(farbe); const n = g.attributes.position.count, a = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) a.set([c.r, c.g, c.b], i * 3);
      g.setAttribute('color', new BufferAttribute(a, 3));
    }
    this.t.push(g); return this;
  }

  // Quader; rund = Kantenradius, damit Licht an den Kanten bricht wie bei einem echten Modell
  box(farbe, x, y, z, b, h, l, rund = 0, rx = 0, ry = 0, rz = 0) {
    return this.rein(rund ? new RoundedBoxGeometry(b, h, l, 1, Math.min(rund, b / 2.1, h / 2.1, l / 2.1)) : new BoxGeometry(b, h, l), farbe, x, y, z, rx, ry, rz);
  }

  // Zylinder, Achse 'x' | 'y' | 'z'
  rolle(farbe, x, y, z, r, l, achse = 'x', teile = 14, r2 = r) {
    return this.rein(new CylinderGeometry(r2, r, l, teile), farbe, x, y, z, achse === 'z' ? Math.PI / 2 : 0, 0, achse === 'x' ? Math.PI / 2 : 0);
  }

  // Strebe zwischen zwei Punkten
  strebe(farbe, a, b, dick) {
    const A = new Vector3(...a), B = new Vector3(...b), d = B.clone().sub(A), l = d.length();
    const g = new BoxGeometry(dick, l, dick);
    g.applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), d.normalize()));
    return this.rein(g, farbe, ...A.add(B).multiplyScalar(0.5).toArray());
  }

  fertig() { return mergeGeometries(this.t, false); }
}

function container(s, farbe, x, y, z, b, h, l) {
  s.box(farbe, x, y, z, b, h, l, 0.012);
  const n = Math.round(l / 0.145); // Trapezblech
  for (let i = 1; i < n; i++) for (const k of [-1, 1]) s.box(farbe, x + k * (b / 2 + 0.006), y, z - l / 2 + i * l / n, 0.014, h * 0.86, l / n * 0.45);
}

function zugmaschine(s, farbe) {
  s.box(farbe, 0, 0.5, 1.02, 0.56, 0.62, 0.46, 0.05).box(farbe, 0, 0.86, 0.94, 0.52, 0.16, 0.34, 0.06, 0.28);
  s.box(F.glas, 0, 0.6, 1.245, 0.48, 0.24, 0.02, 0.01).box(F.dunkel, 0, 0.3, 1.25, 0.46, 0.13, 0.02);
  for (const k of [-1, 1]) { s.box(F.glas, k * 0.281, 0.62, 1.08, 0.01, 0.19, 0.2); s.box('#fff8dc', k * 0.2, 0.25, 1.255, 0.09, 0.05, 0.02); s.box(F.dunkel, k * 0.33, 0.62, 1.2, 0.05, 0.17, 0.05, 0.015); }
  s.box(F.dunkel, 0, 0.2, 0, 0.3, 0.09, 2.3);
}
function raeder(s, zs) { for (const z of zs) for (const k of [-1, 1]) { s.rolle('#1d2023', k * 0.225, 0.115, z, 0.115, 0.11); s.rolle(F.hell, k * 0.282, 0.115, z, 0.055, 0.012); } }

export function lkw(art = 'container') {
  const s = new Satz(); zugmaschine(s, art === 'container' ? F.weiss : F.gelb); raeder(s, [0.98, 0.5, -0.55, -0.78, -1.0]);
  if (art === 'container') container(s, F.gelb, 0, 0.58, -0.28, 0.56, 0.64, 1.86);
  if (art === 'kuehl') { s.box(F.weiss, 0, 0.6, -0.3, 0.57, 0.7, 1.84, 0.03); s.box(F.hell, 0, 0.72, 0.65, 0.42, 0.32, 0.08, 0.02); s.box(F.gelb, 0.288, 0.42, -0.3, 0.006, 0.08, 1.7).box(F.gelb, -0.288, 0.42, -0.3, 0.006, 0.08, 1.7); }
  if (art === 'tank') { s.rolle(F.hell, 0, 0.56, -0.3, 0.27, 1.7, 'z', 24); for (const z of [-1.1, -0.7, -0.3, 0.1, 0.5]) s.rolle(F.gelb, 0, 0.56, z, 0.279, 0.035, 'z', 24); s.box(F.grau, 0, 0.85, -0.3, 0.12, 0.03, 1.5); }
  return s.fertig();
}

export function auto(farbe) {
  const s = new Satz(); s.box(farbe, 0, 0.13, 0, 0.27, 0.12, 0.62, 0.05).box(F.glas, 0, 0.225, -0.03, 0.23, 0.1, 0.33, 0.04).box(farbe, 0, 0.27, -0.03, 0.21, 0.02, 0.24, 0.01);
  for (const z of [0.19, -0.19]) for (const k of [-1, 1]) s.rolle('#1d2023', k * 0.125, 0.06, z, 0.06, 0.04); return s.fertig();
}

export function stapler() {
  const s = new Satz(); s.box(F.gelb, 0, 0.17, -0.05, 0.24, 0.17, 0.36, 0.03).box(F.dunkel, 0, 0.29, -0.16, 0.2, 0.08, 0.1, 0.02);
  for (const k of [-1, 1]) { s.box(F.dunkel, k * 0.09, 0.4, 0.15, 0.025, 0.7, 0.03); s.box(F.dunkel, k * 0.1, 0.4, 0.06, 0.018, 0.3, 0.018).box(F.dunkel, k * 0.1, 0.4, -0.16, 0.018, 0.3, 0.018); s.box(F.grau, k * 0.07, 0.09, 0.3, 0.04, 0.02, 0.28); for (const z of [0.08, -0.17]) s.rolle('#1d2023', k * 0.12, 0.06, z, 0.06, 0.05); }
  s.box(F.gelb, 0, 0.56, -0.05, 0.24, 0.02, 0.28).box(F.holz, 0, 0.12, 0.31, 0.24, 0.03, 0.26).box(F.pappe, 0, 0.24, 0.31, 0.22, 0.2, 0.24, 0.01); return s.fertig();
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

export function kran() {
  const s = new Satz(), W = F.weiss, G = F.gelb;
  for (const x of [-1.3, 1.1]) for (const z of [-1, 1]) { s.box(W, x, 2.3, z, 0.2, 4.6, 0.2, 0.02); s.box(F.dunkel, x, 0.08, z, 0.26, 0.16, 0.6, 0.03); }
  for (const x of [-1.3, 1.1]) { s.box(W, x, 1.1, 0, 0.16, 0.18, 2); s.box(W, x, 4.5, 0, 0.18, 0.2, 2.1); }
  for (const z of [-1, 1]) { s.strebe(W, [-1.3, 1.1, z], [1.1, 4.4, z], 0.1); s.box(W, -0.1, 4.5, z, 2.6, 0.18, 0.16); }
  for (const z of [-0.32, 0.32]) { s.box(G, 1.7, 4.75, z, 9.4, 0.22, 0.1); }
  for (let i = 0; i < 16; i++) s.box(G, -2.8 + i * 0.6, 4.75, 0, 0.05, 0.06, 0.64);
  s.strebe(W, [-1.3, 4.6, -0.9], [0.2, 7.3, 0], 0.13).strebe(W, [-1.3, 4.6, 0.9], [0.2, 7.3, 0], 0.13).strebe(W, [1.1, 4.6, -0.9], [0.2, 7.3, 0], 0.13).strebe(W, [1.1, 4.6, 0.9], [0.2, 7.3, 0], 0.13);
  for (const z of [-0.3, 0.3]) { s.strebe(F.grau, [0.2, 7.3, 0], [6.1, 4.85, z], 0.035); s.strebe(F.grau, [0.2, 7.3, 0], [3.6, 4.85, z], 0.035); s.strebe(F.grau, [0.2, 7.3, 0], [-2.7, 4.85, z], 0.035); }
  s.box(W, -2.1, 5.15, 0, 1.2, 0.6, 0.9, 0.05); return s.fertig();
}
export function katze() { // Laufkatze mit Seilen und Spreader, Ursprung am Ausleger
  const s = new Satz(); s.box(F.dunkel, 0, -0.1, 0, 0.7, 0.2, 0.6, 0.03).box(F.weiss, 0.5, -0.36, 0, 0.36, 0.4, 0.42, 0.04).box(F.glas, 0.69, -0.36, 0, 0.01, 0.26, 0.34); return s.fertig();
}
export function kiste(farbe, offen = false) {
  const s = new Satz(); if (!offen) { container(s, farbe, 0, 0.21, 0, 0.44, 0.42, 1.16); return s.fertig(); }
  s.box(farbe, 0, 0.015, 0, 0.44, 0.03, 1.16).box(farbe, 0, 0.405, 0, 0.44, 0.03, 1.16).box(farbe, -0.205, 0.21, 0, 0.03, 0.4, 1.16).box(farbe, 0, 0.21, -0.565, 0.44, 0.4, 0.03);
  for (let i = 0; i < 4; i++) for (let h = 0; h < 2; h++) s.box(h ? F.pappe : '#b98f5c', 0.02, 0.1 + h * 0.13, -0.4 + i * 0.26, 0.3, 0.12, 0.22, 0.008);
  s.box(farbe, 0.4, 0.21, 0.6, 0.4, 0.4, 0.02, 0, 0, 0.5).box(farbe, -0.32, 0.21, 0.74, 0.02, 0.4, 0.3, 0, 0, -0.3); return s.fertig();
}

export function lagerhaus() {
  const s = new Satz(), r = zufall(5);
  s.box(F.beton, 0, 0.05, 0, 8.6, 0.3, 10, 0.03);
  for (const z of [-3.9, 3.0]) s.box(F.hell, -1, 1.35, z, 5.6, 2.3, 0.12); s.box(F.hell, -3.8, 1.35, -0.45, 0.12, 2.3, 7);
  // offene Front mit Toren
  s.box(F.hell, 1.8, 0.62, -0.45, 0.14, 0.85, 7); for (let i = 0; i < 5; i++) { s.box(F.dunkel, 1.89, 0.62, -3.2 + i * 1.4, 0.03, 0.7, 0.8); s.box(F.gelb, 1.95, 1.02, -3.2 + i * 1.4, 0.2, 0.05, 0.9); }
  for (let i = 0; i < 8; i++) s.box(F.weiss, 1.8, 1.75, -3.9 + i * 0.98, 0.07, 1.5, 0.07); s.box(F.weiss, 1.8, 2.48, -0.45, 0.09, 0.09, 7);
  for (let a = 0; a < 4; a++) { // Regale
    const x = -3.2 + a * 1.25;
    for (let i = 0; i <= 6; i++) for (const k of [-0.2, 0.2]) s.box(F.blau, x + k, 1.3, -3.5 + i, 0.05, 2.2, 0.05);
    for (let h = 0; h < 4; h++) { for (const k of [-0.2, 0.2]) s.box(F.gelb, x + k, 0.3 + h * 0.55, -0.5, 0.03, 0.06, 6); for (let i = 0; i < 13; i++) if (r() > 0.13) s.box([F.gelb, F.weiss, F.pappe, F.hell, F.gelb][Math.floor(r() * 5)], x, 0.5 + h * 0.55, -3.3 + i * 0.46, 0.36, 0.26 + r() * 0.1, 0.38, 0.012); }
  }
  for (let i = 0; i < 9; i++) s.box([F.weiss, F.pappe, F.gelb][i % 3], -1.4 - (i % 3) * 0.42, 0.36, 4.4 - Math.floor(i / 3) * 0.45, 0.36, 0.32, 0.38, 0.015);
  for (let i = 0; i < 6; i++) s.box(F.weiss, 3.1, 0.206, -3.9 + i * 1.4, 2.3, 0.008, 0.05);
  return s.fertig();
}
export function dach() {
  const s = new Satz();
  for (const k of [-1, 1]) { s.box(F.dunkel, k * 2.85 - 1, 0, -0.45, 0.14, 0.24, 7.3); s.box(F.dunkel, -1, 0, k * 3.6 - 0.45, 5.8, 0.24, 0.14); }
  for (let i = 0; i < 17; i++) s.box(F.weiss, -1, 0.1, -3.9 + i * 0.43, 5.6, 0.05, 0.07); for (let i = 0; i < 7; i++) s.box(F.weiss, -3.6 + i * 0.87, 0.03, -0.45, 0.06, 0.07, 7);
  s.box('#e8eceb', -2.4, 0.15, -0.45, 2.7, 0.03, 7).box('#e8eceb', 0.4, 0.15, -0.45, 2.7, 0.03, 7); return s.fertig();
}

// Rumpf aus Spanten; Farbe je Höhe: Unterwasser rot, dunkel, gelbes Band
export function schiffsrumpf(L = 13, B = 1.35, H = 1.9) {
  const st = 44, hs = [[-0.75, F.rot], [-0.2, F.rot], [-0.2, F.dunkel], [0.42, F.dunkel], [0.42, F.gelb], [0.98, F.gelb], [0.98, F.weiss], [1.12, F.weiss]];
  const halb = (s, y) => { const h = (y + 0.75) / H, k = Math.max(0, (s - 0.72) / 0.28), a = Math.max(0, (0.07 - s) / 0.07), oben = 1 - k ** 2.7, unten = Math.max(0, 1 - k ** 1.2 * 1.05); return B * Math.sqrt(Math.min(1, 0.35 + h * 1.6)) * (unten + (oben - unten) * h ** 1.3) * (1 - a * 0.28); };
  const zp = (s, y) => -L / 2 + s * L + Math.max(0, s - 0.72) * 3.2 * ((y + 0.75) / H) ** 1.4;
  const p = [], f = [];
  const drei = (a, b, d, k) => { p.push(...a, ...b, ...d); c.set(k); for (let i = 0; i < 3; i++) f.push(c.r, c.g, c.b); };
  for (const seite of [-1, 1]) for (let i = 0; i < st; i++) for (let j = 0; j < hs.length - 1; j++) {
    const [y0, k0] = hs[j], [y1] = hs[j + 1]; if (y0 === y1) continue; const s0 = i / st, s1 = (i + 1) / st;
    const P = (s, y) => [seite * halb(s, y), y, zp(s, y)], a = P(s0, y0), b = P(s1, y0), d = P(s1, y1), g = P(s0, y1);
    if (seite > 0) { drei(a, d, b, k0); drei(a, g, d, k0); } else { drei(a, b, d, k0); drei(a, d, g, k0); }
  }
  for (let i = 0; i < st; i++) { const s0 = i / st, s1 = (i + 1) / st, y = 0.92, a = halb(s0, y), b = halb(s1, y), z0 = zp(s0, y), z1 = zp(s1, y); drei([-a, y, z0], [b, y, z1], [a, y, z0], '#7f8788'); drei([-a, y, z0], [-b, y, z1], [b, y, z1], '#7f8788'); }
  for (let j = 0; j < hs.length - 1; j++) { const [y0, k0] = hs[j], [y1] = hs[j + 1]; if (y0 === y1) continue; const a = halb(0, y0), b = halb(0, y1), z = zp(0, 0); drei([-a, y0, z], [b, y1, z], [a, y0, z], k0); drei([-a, y0, z], [-b, y1, z], [b, y1, z], k0); }
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(p), 3)); g.setAttribute('color', new BufferAttribute(new Float32Array(f), 3)); g.computeVertexNormals();
  const s = new Satz(); s.t.push(g);
  s.box(F.weiss, 0, 1.95, -4.7, 2.1, 2.1, 0.8, 0.04).box(F.weiss, 0, 3.05, -4.62, 2.7, 0.36, 0.72, 0.04).box(F.glas, 0, 3.07, -4.25, 2.5, 0.16, 0.02);
  for (let i = 0; i < 4; i++) s.box(F.glas, 0, 1.35 + i * 0.4, -4.295, 1.8, 0.08, 0.012);
  s.rolle(F.gelb, 0, 2.9, -5.45, 0.26, 1.3, 'y', 16).rolle(F.dunkel, 0, 3.6, -5.45, 0.265, 0.12, 'y', 16).box(F.weiss, 0, 3.7, -4.7, 0.05, 1, 0.05).box(F.weiss, 0, 3.95, -4.7, 0.7, 0.04, 0.05);
  s.box(F.weiss, 0, 1.6, 7.0, 0.05, 1.3, 0.05).box(F.gelb, 0, 1.1, 6.2, 0.5, 0.2, 0.4, 0.03);
  return s.fertig();
}

function fluegel(s, farbe, wx, wy, wz, spann, tief, spitz, pfeil, hub, dick) {
  for (const k of [-1, 1]) {
    const p = [], n = 10, prof = [];
    for (let i = 0; i <= n; i++) prof.push([i / n, Math.sin((i / n) ** 0.6 * Math.PI) * 0.5]); for (let i = n; i >= 0; i--) prof.push([i / n, -Math.sin((i / n) ** 0.6 * Math.PI) * 0.35]);
    const P = (w, [u, h]) => { const t = tief + (spitz - tief) * w; return [k * (wx + w * spann), wy + w * hub + h * dick * (1 - w * 0.6), wz - w * pfeil - u * t]; };
    const N = 8; for (let j = 0; j < N; j++) for (let i = 0; i < prof.length - 1; i++) { const a = P(j / N, prof[i]), b = P((j + 1) / N, prof[i]), d = P((j + 1) / N, prof[i + 1]), e2 = P(j / N, prof[i + 1]); if (k > 0) p.push(...a, ...b, ...d, ...a, ...d, ...e2); else p.push(...a, ...d, ...b, ...a, ...e2, ...d); }
    const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(p), 3)); g.computeVertexNormals(); s.rein(g, farbe);
  }
}
const FL = 10, FR = 0.62;
// Rumpfschale getrennt, damit sie sich im Shader aufschneiden lässt
export function flugzeugRumpf() {
  const pkt = [], n = 48;
  for (let i = 0; i <= n; i++) { const t = i / n, z = t * FL; const r = t < 0.3 ? FR * (0.12 + 0.88 * Math.sin(t / 0.3 * Math.PI / 2)) : t > 0.86 ? FR * Math.sqrt(Math.max(0, 1 - ((t - 0.86) / 0.14) ** 2)) : FR; pkt.push(new Vector2(Math.max(0.001, r), z)); }
  const g = new LatheGeometry(pkt, 40); g.rotateX(Math.PI / 2); const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const z = p.getZ(i); let y = -p.getY(i); const t = z / FL; if (t < 0.3) y += (1 - Math.sin(t / 0.3 * Math.PI / 2)) * 0.42; p.setY(i, y); p.setX(i, -p.getX(i)); p.setZ(i, z - FL / 2); }
  g.computeVertexNormals(); const s = new Satz(); s.rein(g.toNonIndexed(), F.weiss); const o = s.fertig(), a = o.attributes.color, o2 = o.attributes.position;
  for (let i = 0; i < o2.count; i++) { const y = o2.getY(i); if (Math.abs(y + 0.02) < 0.055) { c.set(F.gelb); a.setXYZ(i, c.r, c.g, c.b); } } return o;
}
export function flugzeugTeile() {
  const s = new Satz(); fluegel(s, F.hell, 0.35, -0.28, 1.5, 4.9, 2.1, 0.55, 2.4, 0.55, 0.3); fluegel(s, F.weiss, 0.12, 0.3, -3.9, 1.8, 0.95, 0.4, 0.8, 0.12, 0.12);
  const f = new BufferGeometry(), p = []; for (const k of [-1, 1]) { const a = [k * 0.05, 0.42, -3.3], b = [k * 0.05, 0.42, -4.75], d = [0, 2.25, -5.35], e2 = [0, 2.25, -4.75]; if (k > 0) p.push(...a, ...b, ...d, ...a, ...d, ...e2); else p.push(...a, ...d, ...b, ...a, ...e2, ...d); } f.setAttribute('position', new BufferAttribute(new Float32Array(p), 3)); f.computeVertexNormals(); s.rein(f, F.gelb);
  for (const k of [-1, 1]) { s.rolle(F.weiss, k * 1.75, -0.62, 0.95, 0.27, 1, 'z', 24, 0.3).rolle(F.gelb, k * 1.75, -0.62, 1.42, 0.305, 0.09, 'z', 24).rolle(F.dunkel, k * 1.75, -0.62, 1.47, 0.25, 0.02, 'z', 24).rolle(F.grau, k * 1.75, -0.62, 0.36, 0.13, 0.3, 'z', 16, 0.2); s.box(F.hell, k * 1.75, -0.33, 0.75, 0.06, 0.3, 0.9); s.box(F.glas, k * 0.2, 0.3, 4.62, 0.26, 0.1, 0.14, 0.02, 0.75, k * 0.6); }
  return s.fertig();
}
export function flugzeugLadung() { // Hauptdeck mit Luftfrachtpaletten unter Netzen
  const s = new Satz(); s.box(F.grau, 0, -0.27, 0.1, 1.1, 0.04, 7.6); for (const k of [-0.35, 0, 0.35]) s.box(F.hell, k, -0.24, 0.1, 0.05, 0.02, 7.5); for (let i = 0; i < 9; i++) s.box('#e9ecec', -0.56, 0.05, -3.3 + i * 0.85, 0.03, 0.7, 0.04);
  for (let i = 0; i < 7; i++) { const z = -2.9 + i * 0.98, w = i % 2 ? F.weiss : '#ded8c8'; s.box(F.grau, 0, -0.21, z, 0.84, 0.03, 0.84).box(w, 0, 0.04, z, 0.76, 0.46, 0.76, 0.05); for (const a of [-0.24, 0, 0.24]) { s.box(F.gelb, a, 0.04, z, 0.025, 0.475, 0.775).box(F.gelb, 0, 0.04, z + a, 0.775, 0.475, 0.025).box(F.gelb, 0, 0.04 + a * 0.7, z, 0.778, 0.022, 0.778); } }
  return s.fertig();
}
export function wolke(saat, fein = 6) {
  const g = kugel(1, fein), p = g.attributes.position, v = new Vector3();
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const n = 1 + 0.13 * Math.sin(v.x * 5 + saat) * Math.sin(v.y * 6 + saat * 2) + 0.08 * Math.sin(v.z * 11 + saat) * Math.sin(v.x * 12) + 0.05 * Math.sin(v.y * 19 + v.x * 6) * Math.sin(v.z * 21 + v.x * 9) + 0.02 * Math.sin(v.x * 43) * Math.sin(v.y * 47 + v.z * 20); p.setXYZ(i, v.x * n, v.y * n, v.z * n); }
  g.computeVertexNormals(); return new Satz().rein(g, '#ffffff').fertig();
}

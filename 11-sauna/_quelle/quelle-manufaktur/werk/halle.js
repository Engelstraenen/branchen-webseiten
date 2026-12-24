/*
 * Baukasten der Werkhalle: Quader, Rohre, Lichter und die Maschinen aus quelle/halle/szene.js (Stand 23.12.2026), ohne Saunen und Ausstellung.
 * Bei Änderungen dort die Funktionen hier nachziehen, damit beide Hallen gleich aussehen.
 */
import * as T from '/planer/vendor/three-r188.min.js';
import { holztafel, BRETTER } from '/planer/js/holz.js?v=6';

export const W = { xl: -9, xr: 11, za: -21.16, ze: -39, h: 5.8 };   // Werkstatt

/* ---------- Holz: eine Tafel für alle, je Holzart 8 Zeilen, unten eine weiße Zeile ---------- */
export const ARTEN = ['innen', 'fichte', 'kelo', 'thermo'];
const MASERUNG = {
  innen: { grund: '#dcb888', dunkel: '#c0935c', hell: '#efd7ae', streuung: 0.05, ringe: 9, risse: 0, aeste: 0.1 },
  fichte: { grund: '#cfa26b', dunkel: '#a87845', hell: '#e6c391', streuung: 0.09, ringe: 11, risse: 0, aeste: 0.2 },
  kelo: { grund: '#7d6f62', dunkel: '#443a32', hell: '#a19384', streuung: 0.13, ringe: 12, risse: 8, aeste: 0.4 },
  thermo: { grund: '#5e412e', dunkel: '#38251a', hell: '#7f5b41', streuung: 0.13, ringe: 9, risse: 0, aeste: 0.22 },
};
const ZEILEN = ARTEN.length * BRETTER;
export function holzatlas() {
  const c = document.createElement('canvas'), tafeln = ARTEN.map((a, i) => holztafel(MASERUNG[a], [41, 5, 23, 11][i]));
  c.width = tafeln[0].width; c.height = tafeln[0].height * ARTEN.length;
  tafeln.forEach((t, i) => c.getContext('2d').drawImage(t, 0, i * t.height));
  return c;
}
export const lin = (s) => { const c = new T.Color(s); return [c.r, c.g, c.b]; };
export const MITTEL = Object.fromEntries(ARTEN.map((a) => [a, lin(MASERUNG[a].grund)]));

/* ---------- Teile sammeln ---------- */
export const teile = {};
export const lichter = [];
export const karten = [];   // Flächen mit eigener Lichtkarte
export const pivots = {};
const neu = () => ({ pos: [], nrm: [], uv: [], ton: [], alb: [], glut: [], probe: [], idx: [] });
export const teil = (n) => (teile[n] ??= neu());
let wuerfel = 7;
export const saat = (n) => { wuerfel = n; };
export const zuf = () => { wuerfel = (wuerfel * 16807) % 2147483647; return wuerfel / 2147483647; };
export const zw = (a, b) => a + zuf() * (b - a);

/* Stoff: { art: Holzart | null, farbe: [r,g,b] linear, ton: Helligkeit je Brett, glut: Leuchtkraft } */
export const FARBE = (hex, k = 1) => ({ art: null, farbe: lin(hex).map((x) => x * k) });
export const HOLZ = (art, ton = 1) => ({ art, ton });

export function ecke(p, stoff, P, N, uv, probe) {
  p.pos.push(P.x, P.y, P.z); p.nrm.push(N.x, N.y, N.z);
  const t = stoff.ton ?? 1;
  if (stoff.art) {
    const a = ARTEN.indexOf(stoff.art), v = ((uv[1] % 1) + 1) % 1;
    p.uv.push(uv[0], (a * BRETTER + (1 - v) * BRETTER) / ZEILEN);
    const c = stoff.stich ?? [1, 1, 1]; p.ton.push(t * c[0], t * c[1], t * c[2], 1); p.alb.push(...MITTEL[stoff.art].map((x, i) => x * t * c[i]));
  } else { p.uv.push(...(stoff.mituv ? uv : [0, 0])); p.ton.push(...stoff.farbe, 0); p.alb.push(...stoff.farbe); }
  p.glut.push(...(stoff.glut ?? [0, 0, 0]));
  p.probe.push(probe.x, probe.y, probe.z);
  return p.pos.length / 3 - 1;
}
export const v3 = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
const A = v3(), B = v3(), C = v3();
export function dreieck(p, a, b, c, n) {
  const g = (i, o) => o.set(p.pos[i * 3], p.pos[i * 3 + 1], p.pos[i * 3 + 2]);
  g(a, A); g(b, B).sub(A); g(c, C).sub(A);
  B.cross(C).dot(n) < 0 ? p.idx.push(a, c, b) : p.idx.push(a, b, c);
}
export const viereck = (p, a, b, c, d, n) => { dreieck(p, a, b, c, n); dreieck(p, a, c, d, n); };

/* Quader mit gebrochenen Kanten. M: Lage, s: Maße, uvs(achse, seite, [x,y,z]) → [u, v] */
export function scheibe(p, M, s) {
  const ab = p.ton.length / 4, d = s.indexOf(Math.min(...s)); quader(p, M, s, { ...FARBE('#ffffff'), mituv: true }, { fase: 0, seg: 9, uvs: (a, v, l) => [(a + 1) % 3, (a + 2) % 3].map((i) => 0.5 + l[i] / s[i]) });   // uv 0…1 bis zur Kante, der Shader zieht daraus die Glaskante
  for (let i = ab; i < p.ton.length / 4; i++) if (Math.floor((i - ab) / 8) !== d) for (const c of [0, 1, 2]) p.ton[i * 4 + c] = 0.2;
}
export function quader(p, M, s, stoff, { fase = 0.004, seg = 0.17, uvs = null, ohne = '' } = {}) {
  const h = s.map((x) => x / 2), f = Math.min(fase, Math.min(...h) * 0.45), i = h.map((x) => x - f);
  const n = s.map((x) => Math.min(40, Math.max(1, Math.round(x / seg))));
  uvs ??= stoff.art ? holzUV(s) : () => [0, 0];
  const R = M.clone().setPosition(0, 0, 0), gitter = {};
  for (let a = 0; a < 3; a++) for (const v of [-1, 1]) {
    const b = (a + 1) % 3, c = (a + 2) % 3, reihe = [];
    const N = v3().setComponent(a, v).applyMatrix4(R).normalize();
    for (let k = 0; k <= n[c]; k++) for (let j = 0; j <= n[b]; j++) {
      const l = [0, 0, 0], q = [0, 0, 0];
      l[a] = v * h[a]; l[b] = -i[b] + (2 * i[b] * j) / n[b]; l[c] = -i[c] + (2 * i[c] * k) / n[c];
      const rein = (x, m) => Math.max(-Math.max(0, m - f - 0.006), Math.min(Math.max(0, m - f - 0.006), x));
      q[a] = v * h[a]; q[b] = rein(l[b], h[b]); q[c] = rein(l[c], h[c]);
      const probe = v3(...q).applyMatrix4(M).addScaledVector(N, 0.002);
      reihe.push(ecke(p, stoff, v3(...l).applyMatrix4(M), N, uvs(a, v, l), probe));
    }
    for (let k = 0; k < n[c]; k++) for (let j = 0; j < n[b]; j++) {
      const o = k * (n[b] + 1) + j;
      viereck(p, reihe[o], reihe[o + 1], reihe[o + n[b] + 2], reihe[o + n[b] + 1], N);
    }
    gitter[a * 2 + (v > 0)] = { N, at: (l) => { const m = [l[b], l[c]]; return reihe[m[1] * (n[b] + 1) + m[0]]; } };
  }
  if (f < 0.0008) return;
  // Kanten und Ecken schließen; die weichen Normalen der Nachbarflächen ergeben die Rundung
  for (let a = 0; a < 3; a++) {
    const b = (a + 1) % 3, c = (a + 2) % 3;
    for (const va of [0, 1]) for (const vb of [0, 1]) {
      const F = gitter[a * 2 + va], G = gitter[b * 2 + vb], N = F.N.clone().add(G.N);
      const an = (k) => { const l = []; l[b] = vb * n[b]; l[c] = k; l[a] = va * n[a]; return l; };
      for (let k = 0; k < n[c]; k++) viereck(p, F.at(an(k)), F.at(an(k + 1)), G.at(an(k + 1)), G.at(an(k)), N);
    }
  }
  for (const x of [0, 1]) for (const y of [0, 1]) for (const z of [0, 1]) {
    const l = [x * n[0], y * n[1], z * n[2]], [F, G, K] = [gitter[x], gitter[2 + y], gitter[4 + z]];
    dreieck(p, F.at(l), G.at(l), K.at(l), F.N.clone().add(G.N).add(K.N));
  }
}
/* Faser entlang der längsten Kante, jedes Brett mit eigenem Ausschnitt */
export function holzUV(s) {
  const g = s.indexOf(Math.max(...s)), zeile = Math.floor(zuf() * BRETTER), ab = zuf();
  return (a, v, l) => {
    if (a === g) return [ab + l[(g + 1) % 3] / 2.1, (zeile + 0.5 + (l[(g + 2) % 3] / s[(g + 2) % 3]) * 0.8) / BRETTER];
    const q = 3 - a - g;
    return [ab + l[g] / 2.1, (zeile + 0.5 + (l[q] / s[q]) * 0.86) / BRETTER];
  };
}
export const lage = (x, y, z, ry = 0, rz = 0, rx = 0) => new T.Matrix4().makeRotationY(ry).multiply(new T.Matrix4().makeRotationZ(rz)).multiply(new T.Matrix4().makeRotationX(rx)).setPosition(x, y, z);
export const kasten = (p, x, y, z, sx, sy, sz, stoff, o = {}) => quader(p, lage(x, y, z, o.ry, o.rz, o.rx), [sx, sy, sz], stoff, o);

export function rohr(p, von, nach, r, stoff, n = 14, m = 1) {
  const a = v3(...von), d = v3(...nach).sub(a), l = d.length(); d.normalize();
  const u = Math.abs(d.y) > 0.9 ? v3(1, 0, 0) : v3(0, 1, 0), w = u.clone().cross(d).normalize(); u.copy(d).cross(w);
  const reihe = [];
  for (let k = 0; k <= m; k++) for (let i = 0; i <= n; i++) {
    const t = (i / n) * Math.PI * 2, N = w.clone().multiplyScalar(Math.cos(t)).addScaledVector(u, Math.sin(t));
    const P = a.clone().addScaledVector(d, (l * k) / m).addScaledVector(N, r);
    reihe.push(ecke(p, stoff, P, N, [0, 0], P.clone().addScaledVector(N, 0.003)));
  }
  for (let k = 0; k < m; k++) for (let i = 0; i < n; i++) {
    const o = k * (n + 1) + i, N = v3(p.nrm[reihe[o] * 3], p.nrm[reihe[o] * 3 + 1], p.nrm[reihe[o] * 3 + 2]);
    viereck(p, reihe[o], reihe[o + 1], reihe[o + n + 2], reihe[o + n + 1], N);
  }
  for (const [s, P0] of [[-1, a], [1, a.clone().addScaledVector(d, l)]]) {
    const N = d.clone().multiplyScalar(s), q = P0.clone().addScaledVector(N, 0.003), mitte = ecke(p, stoff, P0, N, [0, 0], q), rand = [];
    for (let i = 0; i <= n; i++) { const t = (i / n) * Math.PI * 2; rand.push(ecke(p, stoff, P0.clone().addScaledVector(w, Math.cos(t) * r).addScaledVector(u, Math.sin(t) * r), N, [0, 0], q)); }
    for (let i = 0; i < n; i++) dreieck(p, mitte, rand[i], rand[i + 1], N);
  }
}

/* ebene Fläche als Gitter */
export function flaeche(p, o, u, v, stoff, seg = 0.4) {
  const O = v3(...o), U = v3(...u), V = v3(...v), N = U.clone().cross(V).normalize(), nu = Math.max(1, Math.round(U.length() / seg)), nv = Math.max(1, Math.round(V.length() / seg)), r = [];
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
    const P = O.clone().addScaledVector(U, i / nu).addScaledVector(V, j / nv), kl = (x, n) => Math.min(1 - 0.02 / n, Math.max(0.02 / n, x));
    const q = O.clone().addScaledVector(U, kl(i / nu, U.length())).addScaledVector(V, kl(j / nv, V.length())).addScaledVector(N, 0.003);
    r.push(ecke(p, stoff, P, N, [0, 0], q));
  }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i; viereck(p, r[a], r[a + 1], r[a + nu + 2], r[a + nu + 1], N); }
}

/* Fläche mit Lichtkarte: o Ecke, u/v Kanten, Normale = u × v */
export function karte(name, o, u, v, albedo, dichte) { karten.push({ name, o, u, v, albedo, dichte }); }
/* Rechtecklicht, strahlt entlang n */
export function licht(mitte, hu, hv, n, farbe, gruppe) { lichter.push({ mitte, hu, hv, n, farbe, gruppe }); }

/* heller Himmel hinter einem Fenster, nach unten etwas Grün */
export function himmel(p, o, u, v, stufen, gruen = 0) {
  const U = v3(...u), V = v3(...v), N = U.clone().cross(V).normalize(), O = v3(...o), r = [];
  for (let j = 0; j <= stufen; j++) for (let i = 0; i <= 1; i++) {
    const t = j / stufen, g = Math.max(0, 1 - t * 2.4) * gruen, P = O.clone().addScaledVector(U, i).addScaledVector(V, t);
    const f = [3.3, 3.5, 3.7].map((x, k) => x * (1 - g) + [0.62, 0.8, 0.45][k] * g);
    r.push(ecke(p, { art: null, farbe: [1, 1, 1], glut: f }, P, N, [0, 0], P));
  }
  for (let j = 0; j < stufen; j++) viereck(p, r[j * 2], r[j * 2 + 1], r[j * 2 + 3], r[j * 2 + 2], N);
}

/* ---------- Werkstatt ---------- */
export function werkbank(p, x, z, ry, l = 2.4, t = 1.0, voll = 1) {
  const M = lage(x, 0, z, ry), k = (a, b, c, s, st, o = {}) => quader(p, M.clone().multiply(lage(a, b, c, o.ry)), s, st, o);
  const n = Math.round(t / 0.16), bb = t / n;
  for (let i = 0; i < n; i++) k(0, 0.86, -t / 2 + (i + 0.5) * bb, [l, 0.055, bb - 0.004], HOLZ('innen', zw(0.88, 1.04)), { seg: 0.4 });
  for (const a of [-1, 1]) { for (const c of [-1, 1]) k(a * (l / 2 - 0.16), 0.415, c * (t / 2 - 0.12), [0.09, 0.83, 0.09], HOLZ('fichte', 0.9), { seg: 0.28 }); k(a * (l / 2 - 0.16), 0.77, 0, [0.07, 0.11, t - 0.3], HOLZ('fichte', 0.88), {}); }
  for (const c of [-1, 1]) k(0, 0.77, c * (t / 2 - 0.12), [l - 0.4, 0.11, 0.05], HOLZ('fichte', 0.9), { seg: 0.4 });
  for (let i = 0; i < 4; i++) k(0, 0.24, -t / 2 + 0.2 + i * (t - 0.4) / 3, [l - 0.36, 0.024, (t - 0.4) / 3 - 0.02], HOLZ('innen', 0.85), { seg: 0.4 });
  if (voll) { for (let i = 0; i < 3; i++) k(zw(-0.4, 0.3), 0.905 + i * 0.03, zw(-0.12, 0.12), [zw(1.0, 1.7), 0.028, 0.13], HOLZ('fichte', zw(0.9, 1.05)), { ry: zw(-0.07, 0.07), seg: 0.4 });
    const v = FARBE('#5a6063'), x = -l / 2 + 0.3, z = t / 2 - 0.12; k(x, 0.93, z - 0.06, [0.16, 0.09, 0.2], v, { fase: 0.012 }); k(x, 1.0, z - 0.02, [0.19, 0.07, 0.045], v, { fase: 0.008 }); k(x, 1.0, z + 0.07, [0.19, 0.07, 0.045], v, { fase: 0.008 }); k(x, 0.985, z + 0.13, [0.035, 0.035, 0.14], FARBE('#a7a9a8')); k(x, 0.985, z + 0.2, [0.2, 0.014, 0.014], FARBE('#a7a9a8')); }
}
export function stapel(p, x, z, ry, l, b, lagen, art = 'innen', brett = 0.14) {
  const M = lage(x, 0, z, ry), k = (a, y, c, s, st, o = {}) => quader(p, M.clone().multiply(lage(a, y, c, o.ry)), s, st, { seg: 0.45, ...o });
  for (const a of [-1, 0, 1]) k(a * (l / 2 - 0.12), 0.05, 0, [0.1, 0.1, b], HOLZ('fichte', 0.75));
  const n = Math.round(b / brett);
  for (let i = 0; i < lagen; i++) {
    const y = 0.118 + i * 0.058;
    for (let j = 0; j < n; j++) k(zw(-0.025, 0.025), y, -b / 2 + (j + 0.5) * brett, [l, 0.034, brett - 0.006], HOLZ(art, zw(0.86, 1.05)));
    if (i < lagen - 1) for (const a of [-0.8, 0, 0.8]) k(a * (l / 2 - 0.1), y + 0.029, 0, [0.035, 0.024, b + 0.02], HOLZ('fichte', 0.8));
  }
}
export function kreuzstapel(p, x, z, ry, l, lagen) {   // quer gelegte Rahmenhölzer wie vorn rechts in Panel 6
  const M = lage(x, 0, z, ry);
  for (let i = 0; i < lagen; i++) for (let j = 0; j < 5; j++) {
    const q = -l * 0.36 + j * l * 0.18, y = 0.04 + i * 0.075, s = i % 2 ? [l, 0.07, 0.13] : [0.13, 0.07, l * 0.86];
    quader(p, M.clone().multiply(i % 2 ? lage(0, y, q) : lage(q, y, 0)), s, HOLZ('fichte', zw(0.88, 1.06)), { seg: 0.3 });
  }
  for (let j = 0; j < 7; j++) quader(p, M.clone().multiply(lage(0, 0.055 + lagen * 0.075, -l * 0.42 + j * l * 0.14)), [l * 1.04, 0.035, l * 0.136], HOLZ('innen', zw(0.92, 1.04)), { seg: 0.3 });
}
export function kreissaege(p, x, z, ry) {
  const M = lage(x, 0, z, ry), k = (a, y, c, s, st, o = {}) => quader(p, M.clone().multiply(lage(a, y, c)), s, st, { seg: 0.3, fase: 0.012, ...o });
  k(0, 0.42, 0, [1.05, 0.76, 0.78], FARBE('#4a4e50')); k(0, 0.03, 0, [0.95, 0.06, 0.7], FARBE('#1d1b1c')); k(0.1, 0.84, 0, [1.5, 0.06, 0.92], FARBE('#a9aaa8')); k(-0.72, 0.84, 0.75, [0.36, 0.05, 2.6], FARBE('#b9bab8'));
  k(1.15, 0.84, 0.1, [0.62, 0.03, 0.8], FARBE('#a9aaa8')); k(0.5, 0.94, -0.1, [0.05, 0.13, 0.9], FARBE('#c4c5c3')); k(-0.05, 1.18, 0.05, [0.05, 0.16, 0.46], FARBE('#2a2c2e')); k(-0.05, 1.3, 0.5, [0.04, 0.04, 1.1], FARBE('#8f918f')); k(-0.05, 1.08, 1.02, [0.04, 0.48, 0.04], FARBE('#8f918f')); k(-0.5, 0.55, 0.42, [0.26, 0.3, 0.05], FARBE('#23262a'));
}
/* ab hier Kleinteile und Maschinen aus Panel 6 und 7, sparsam: ohne Fasen, je Fläche ein Viereck */
export const ruf = (p, M) => (a, y, c, s, st, o = {}) => quader(p, M.clone().multiply(lage(a, y, c, o.ry, o.rz, o.rx)), s, st, { fase: 0, seg: 0.6, ...o });
export function walze(p, M, von, nach, r, stoff, n = 12) {   // Zylinder mit zwei Deckeln
  const a = v3(...von).applyMatrix4(M), b = v3(...nach).applyMatrix4(M), d = b.clone().sub(a).normalize(), u = Math.abs(d.y) > 0.9 ? v3(1, 0, 0) : v3(0, 1, 0), w = u.clone().cross(d).normalize(); u.copy(d).cross(w);
  rohr(p, a.toArray(), b.toArray(), r, stoff, n);
  for (const [m, N] of [[a, d.clone().negate()], [b, d]]) {
    const e0 = (P) => ecke(p, stoff, P, N, [0, 0], P.clone().addScaledVector(N, 0.004)), mi = e0(m), ring = [];
    for (let i = 0; i < n; i++) { const t = (i / n) * Math.PI * 2; ring.push(e0(m.clone().addScaledVector(w, Math.cos(t) * r).addScaledVector(u, Math.sin(t) * r))); }
    for (let i = 0; i < n; i++) dreieck(p, mi, ring[i], ring[(i + 1) % n], N);
  }
}
export const DUNKEL = FARBE('#26282a'), GRAFIT = FARBE('#3b3f42'), GRAU = FARBE('#b4b6b5'), ROST = FARBE('#a8452e'), GELB = FARBE('#d6a21c'), BLAU = FARBE('#33435c'), GRUEN = FARBE('#52685b'), CREME = FARBE('#dedad0');
export const DINGE = [
  (k, w) => { const f = [ROST, BLAU, GRUEN][Math.floor(zuf() * 3)], o = { fase: 0.012 }; k(0, 0.19, 0, [0.17, 0.07, 0.062], f, o); w([0.085, 0.19, 0], [0.15, 0.19, 0], 0.021, DUNKEL, 8); k(-0.05, 0.1, 0, [0.045, 0.13, 0.04], DUNKEL, { rz: -0.16, fase: 0.008 }); k(-0.045, 0.026, 0, [0.12, 0.05, 0.072], DUNKEL, o); },
  (k, w) => { w([0, 0, 0], [0, 0.15, 0], 0.038, CREME, 8); w([0, 0.15, 0], [0, 0.19, 0], 0.015, ROST, 6); w([0.11, 0, 0.03], [0.11, 0.11, 0.03], 0.045, GRAU, 9); },
  (k) => { k(0, 0.035, 0, [0.27, 0.06, 0.065], HOLZ('innen', 0.8)); k(0.07, 0.09, 0, [0.04, 0.06, 0.04], HOLZ('thermo')); k(-0.07, 0.1, 0, [0.09, 0.07, 0.03], HOLZ('thermo')); },
  (k) => { for (let i = 0; i < 4; i++) k(zw(-0.03, 0.03), 0.014 + i * 0.027, zw(-0.02, 0.02), [zw(0.2, 0.4), 0.025, zw(0.08, 0.14)], HOLZ(i % 2 ? 'fichte' : 'innen', zw(0.85, 1.05)), { ry: zw(-0.25, 0.25) }); },
  (k) => { const f = [HOLZ('fichte', 0.85), GRAFIT, ROST, BLAU][Math.floor(zuf() * 4)]; k(0, 0.09, 0, [0.38, 0.18, 0.27], f); k(0, 0.183, 0, [0.33, 0.008, 0.22], DUNKEL); k(0.05, 0.2, 0.02, [0.2, 0.05, 0.08], HOLZ('innen')); },
  (k) => { k(0, 0.02, 0, [0.62, 0.014, 0.03], GRAU); k(-0.28, 0.045, 0, [0.05, 0.11, 0.035], DUNKEL); k(0.08, 0.045, 0, [0.05, 0.1, 0.035], DUNKEL); k(0.18, 0.05, 0, [0.14, 0.035, 0.035], ROST); },
  (k, w) => { w([0, 0, 0], [0, 0.17, 0], 0.085, CREME, 14); w([0, 0.17, 0], [0, 0.185, 0], 0.085, GRAU, 14); k(0.2, 0.012, 0.05, [0.2, 0.02, 0.035], HOLZ('thermo'), { ry: 0.5 }); },
  (k) => { k(0, 0.006, 0, [0.5, 0.01, 0.035], GRAU); k(-0.24, 0.012, 0.09, [0.03, 0.022, 0.2], HOLZ('thermo')); },
];
/* n Dinge der Reihe nach auf eine Platte l × t in Höhe h legen */
export function kleinteile(p, M, l, t, n, h = 0.888) {
  let i = Math.floor(zuf() * DINGE.length);
  for (let j = 0; j < n; j++) {
    const O = M.clone().multiply(lage(-l / 2 + 0.2 + ((l - 0.4) * (j + zw(0.2, 0.8))) / n, h, zw(-0.36, 0.36) * t, zw(-0.7, 0.7)));
    DINGE[(i += 3) % DINGE.length](ruf(p, O), (a, b, r, st, m) => walze(p, O, a, b, r, st, m));
  }
}
/* Gelockte Hobelspäne und Schnittreste am Boden */
export function spaene(p, x, z, r, n) {
  for (let i = 0; i < n; i++) {
    const a = zuf() * 6.283, d = r * Math.sqrt(zuf()) * (0.35 + 0.65 * zuf()), f = zw(0.008, 0.026), b = zw(0.005, 0.012), M = lage(x + Math.cos(a) * d, 0.006 + zuf() * 0.03 * (1 - d / r), z + Math.sin(a) * d, zuf() * 6.283, zw(-0.25, 0.25), zw(-0.3, 0.3)), st = HOLZ(zuf() < 0.6 ? 'innen' : 'fichte', zw(0.85, 1.15)), r0 = [];
    for (let j = 0; j < 3; j++) for (const s of [-1, 1]) { const P = v3((j - 1) * f, j === 1 ? 0 : 0.009, s * b).applyMatrix4(M); P.y = Math.max(0.004, P.y); r0.push(ecke(p, st, P, v3(0, 1, 0), [zuf(), 0.3], P.clone().setY(P.y + 0.02))); }
    for (let j = 0; j < 2; j++) viereck(p, r0[j * 2], r0[j * 2 + 1], r0[j * 2 + 3], r0[j * 2 + 2], v3(0, 1, 0));
  }
}
export function werkzeugwagen(p, x, z, ry, tueren = 0) {
  const M = lage(x, 0, z, ry), k = ruf(p, M);
  k(0, 0.5, 0, [1.02, 0.74, 0.6], GRAFIT, { seg: 0.26, fase: 0.012 }); k(0, 0.895, 0, [1.06, 0.05, 0.64], FARBE('#2a2c2e'), { fase: 0.01, seg: 0.3 });
  if (tueren) for (const a of [-0.25, 0.25]) { k(a, 0.5, 0.303, [0.47, 0.66, 0.014], FARBE('#464b4e'), { seg: 0.25 }); k(a * 0.32, 0.62, 0.318, [0.02, 0.16, 0.02], GRAU); }
  else for (let i = 0; i < 5; i++) { k(0, 0.2 + i * 0.145, 0.303, [0.94, 0.128, 0.014], FARBE('#464b4e'), { seg: 0.32 }); k(0, 0.24 + i * 0.145, 0.318, [0.5, 0.014, 0.018], GRAU); }
  for (const a of [-0.4, 0.4]) for (const c of [-0.2, 0.2]) { walze(p, M, [a - 0.02, 0.06, c], [a + 0.02, 0.06, c], 0.06, FARBE('#171717'), 10); k(a, 0.11, c, [0.07, 0.03, 0.07], GRAU); }
  kleinteile(p, M, 1, 0.5, 3, 0.92);
}
export function bandsaege(p, x, z, ry) {   // schwarz und gelb wie links im Panel
  const M = lage(x, 0, z, ry), k = ruf(p, M), o = { fase: 0.012, seg: 0.3 };
  k(0, 0.36, 0, [0.72, 0.72, 0.5], DUNKEL, o); k(-0.3, 1.2, -0.02, [0.16, 1.1, 0.3], DUNKEL, o); k(0.05, 0.98, 0.02, [0.72, 0.05, 0.62], GRAU, o); k(0.05, 0.88, 0.02, [0.24, 0.16, 0.24], DUNKEL, o);
  k(-0.02, 1.76, 0, [0.68, 0.5, 0.28], GELB, { fase: 0.05, seg: 0.24 }); k(0.27, 1.38, 0.02, [0.04, 0.72, 0.03], GRAU, o); k(0.27, 1.5, 0.05, [0.09, 0.22, 0.1], GELB, o); k(0, 0.42, 0.26, [0.5, 0.42, 0.02], GELB, o); k(0.05, 1.06, 0.24, [0.7, 0.09, 0.03], FARBE('#8f918f')); walze(p, M, [-0.42, 0.32, 0], [-0.6, 0.32, 0], 0.11, FARBE('#5b5f61'), 12);
}
export function staenderbohrer(p, x, z, ry, f = DUNKEL) {
  const M = lage(x, 0, z, ry), k = ruf(p, M), o = { fase: 0.01, seg: 0.3 };
  k(0, 0.04, 0.05, [0.42, 0.08, 0.56], DUNKEL, o); walze(p, M, [0, 0.08, -0.1], [0, 1.86, -0.1], 0.045, GRAU, 10); k(0, 0.98, 0.12, [0.4, 0.04, 0.4], GRAU, o); k(0, 1.62, 0.08, [0.26, 0.34, 0.5], f, o); k(0, 1.82, 0, [0.3, 0.12, 0.66], DUNKEL, o); walze(p, M, [0, 1.45, 0.2], [0, 1.2, 0.2], 0.03, GRAU, 8); walze(p, M, [0, 1.45, -0.26], [0, 1.78, -0.26], 0.09, DUNKEL, 10);
  for (const w of [0, 2.1, 4.2]) k(0.17, 1.55 + Math.cos(w) * 0.09, 0.12 + Math.sin(w) * 0.09, [0.015, 0.18, 0.015], GRAU, { rx: w });
}
export function fraestisch(p, x, z, ry) {   // schwarzer Tisch in der Bildmitte von Panel 6
  const M = lage(x, 0, z, ry), k = ruf(p, M), o = { fase: 0.012, seg: 0.3 };
  k(0, 0.86, 0, [1.5, 0.06, 0.95], FARBE('#2b2d30'), o); k(-0.1, 0.44, 0, [0.62, 0.78, 0.56], DUNKEL, o); k(0.46, 0.42, 0, [0.34, 0.6, 0.5], GRAFIT, o); k(0, 0.95, -0.25, [1.3, 0.12, 0.05], GRAU, o); k(0, 0.99, -0.36, [0.3, 0.2, 0.18], GRAFIT, o); k(0.55, 0.93, 0.18, [0.34, 0.06, 0.24], HOLZ('innen'), o); walze(p, M, [0, 1.09, -0.36], [0, 1.32, -0.36], 0.05, GRAU, 10);
}
export function plattenhobel(p, x, z, ry) {   // hellgraue Maschine auf der Bank rechts im Panel
  const M = lage(x, 0, z, ry), k = ruf(p, M), o = { fase: 0.02, seg: 0.3 }, hell = FARBE('#c3c5c4');
  k(0, 0.95, 0, [1.9, 0.12, 0.8], hell, o); k(0, 1.05, -0.1, [1.78, 0.1, 0.5], FARBE('#d2d4d2'), o); k(0.05, 1.115, 0.05, [1.6, 0.03, 0.34], FARBE('#8e9193'), { rx: 0.18, ...o }); k(-0.84, 1.12, -0.1, [0.16, 0.18, 0.4], GRAFIT, o); k(0.7, 0.97, 0.41, [0.3, 0.06, 0.02], DUNKEL);
}
export function schwenkkran(p, x, z, arm) {   // roter Gittermast
  const r = 0.11, h = 4.4, M = lage(x, 0, z), stab = (a, b, d) => rohr(p, v3(...a).applyMatrix4(M).toArray(), v3(...b).applyMatrix4(M).toArray(), d, ROST, 5, 2);
  ruf(p, M)(0, 0.03, 0, [0.5, 0.06, 0.5], GRAFIT);
  for (const a of [-r, r]) for (const c of [-r, r]) stab([a, 0.05, c], [a, h, c], 0.021);
  for (let i = 0; i < 13; i++) { const y = 0.2 + i * 0.32, w = i % 2 ? 1 : -1; for (const c of [-r, r]) { stab([-r * w, y, c], [r * w, y + 0.32, c], 0.01); stab([c, y, r * w], [c, y + 0.32, -r * w], 0.01); } }
  kasten(p, x + Math.cos(arm) * 1.4, 3.7, z - Math.sin(arm) * 1.4, 2.9, 0.16, 0.09, ROST, { ry: arm, seg: 0.5 }); kasten(p, x + Math.cos(arm) * 2.1, 3.5, z - Math.sin(arm) * 2.1, 0.22, 0.26, 0.18, DUNKEL, { ry: arm }); rohr(p, [x + Math.cos(arm) * 2.1, 3.4, z - Math.sin(arm) * 2.1], [x + Math.cos(arm) * 2.1, 2.5, z - Math.sin(arm) * 2.1], 0.008, DUNKEL, 5, 2);
}
/* Werkzeugwand: Platte mit Sägen, Zwingen, Stechbeiteln, Winkeln in Reihen; +z zeigt in den Raum */
export function werkzeugwand(p, x, z, ry, b, hoehe = 1.25, y0 = 1.18, dichte = 1) {
  const M = lage(x, 0, z, ry), k = ruf(p, M); k(0, y0 + hoehe / 2, 0, [b, hoehe, 0.025], HOLZ('innen', 0.82), { seg: 0.42 });
  const reihen = Math.round(hoehe / 0.36), hr = hoehe / reihen;
  for (let r = 0; r < reihen; r++) for (let q = -b / 2 + 0.08; q < b / 2 - 0.08;) {
    const y = y0 + (r + 0.92) * hr, platz = b / 2 - 0.04 - q, passt = [0.42, 0.08, 0.22, 0.17, 0.25, 0.24].map((x, i) => (x < platz ? i : -1)).filter((x) => x >= 0); if (!passt.length) break; const art = passt[Math.floor(zuf() * passt.length)], z1 = 0.035, l = hr * zw(0.72, 1.02), griff = [HOLZ('thermo'), DUNKEL, ROST, HOLZ('fichte', 0.8), GELB][Math.floor(zuf() * 5)]; let w = 0.09;
    if (art === 0) { w = 0.4; k(q + 0.24, y - 0.09, z1, [0.3, 0.14, 0.012], GRAU, { rz: 0.12 }); k(q + 0.05, y - 0.1, z1, [0.1, 0.18, 0.035], griff); }
    else if (art === 1) { k(q + 0.03, y - l / 2, z1, [0.026, l, 0.014], GRAFIT); k(q + 0.03, y - 0.02, z1 + 0.02, [0.03, 0.03, 0.09], DUNKEL); k(q + 0.03, y - l * 0.7, z1 + 0.02, [0.03, 0.03, 0.09], DUNKEL); k(q + 0.03, y - l * 0.7, z1 + 0.09, [0.032, 0.032, 0.1], griff); }
    else if (art === 2) { w = 0.24; for (let i = 0; i < 4; i++) { k(q + 0.03 + i * 0.055, y - 0.07, z1, [0.03, 0.13, 0.03], griff); k(q + 0.03 + i * 0.055, y - 0.2, z1, [0.018, 0.14, 0.006], GRAFIT); } }
    else if (art === 3) { w = 0.16; k(q + 0.06, y - 0.03, z1, [0.17, 0.065, 0.05], DUNKEL); k(q + 0.06, y - l / 2, z1, [0.032, l - 0.06, 0.022], griff); }
    else if (art === 4) { w = 0.24; k(q + 0.03, y - l / 2, z1, [0.036, l, 0.016], griff); k(q + 0.13, y - 0.02, z1, [0.2, 0.036, 0.01], DUNKEL); }
    else { w = 0.26; k(q + 0.11, y - l / 2, z1 + 0.02, [0.2, l * 0.7, 0.06], [GRAFIT, BLAU, HOLZ('fichte', 0.9)][Math.floor(zuf() * 3)]); k(q + 0.11, y - l * 0.35, z1 + 0.054, [0.14, 0.05, 0.004], CREME); }
    q += w / dichte;
  }
}
export function regal(p, x, z, ry, b, faecher = 4) {   // offenes Regal voller Kisten, Dosen und Reststücke
  const M = lage(x, 0, z, ry), k = ruf(p, M), hr = 0.52;
  for (const a of [-1, 1]) for (const c of [-0.2, 0.2]) k(a * (b / 2 - 0.02), (faecher * hr + 0.1) / 2, c, [0.04, faecher * hr + 0.1, 0.04], GRAFIT);
  for (let i = 0; i <= faecher; i++) { k(0, 0.1 + i * hr, 0, [b, 0.025, 0.46], HOLZ('fichte', 0.85), { seg: 0.7 }); if (i === faecher) break;
    for (let q = -b / 2 + 0.08; q < b / 2 - 0.2;) { const w = zw(0.14, 0.38), h = zw(0.12, 0.38); if (zuf() < 0.85) k(q + w / 2, 0.113 + i * hr + h / 2, zw(-0.03, 0.05), [w - 0.02, h, 0.34], [HOLZ('innen', zw(0.8, 1)), HOLZ('fichte', zw(0.75, 1)), GRAFIT, HOLZ('thermo', 0.9), BLAU, CREME, DUNKEL][Math.floor(zuf() * 7)]); q += w; } }
}
/* Bretter und Platten, die an einer Wand oder im Bock lehnen; +z zeigt in den Raum */
export function lehnen(p, x, z, ry, n, breite, hoch) {
  const k = ruf(p, lage(x, 0, z, ry)); for (let i = 0; i < n; i++) { const h = zw(hoch * 0.72, hoch), w = zw(0.14, 0.32) * (i % 4 ? 1 : 2.2), r = zw(0.09, 0.16); k(-breite / 2 + (breite * (i + 0.5)) / n, h / 2, 0.12 + zw(0, 0.12), [w, h, 0.028], HOLZ(['fichte', 'innen', 'innen', 'thermo'][i % 4], zw(0.82, 1.06)), { rx: -r, rz: zw(-0.02, 0.02), seg: 0.7 }); }
}
export function gruenbank(p, x, z, ry) {   // Panel 7: Stahlgestell in Grün, Holzplatte
  const M = lage(x, 0, z, ry), k = ruf(p, M), o = { fase: 0.004, seg: 0.4 };
  for (let i = 0; i < 4; i++) k(0, 0.86, -0.39 + i * 0.26, [2.5, 0.07, 0.256], HOLZ('innen', zw(0.9, 1.05)), { fase: 0.005, seg: 0.4 });
  for (const a of [-1.1, 1.1]) for (const c of [-0.42, 0.42]) k(a, 0.41, c, [0.08, 0.82, 0.08], GRUEN, o);
  for (const c of [-0.42, 0.42]) { k(0, 0.78, c, [2.2, 0.08, 0.05], GRUEN, o); k(0, 0.2, c, [2.2, 0.06, 0.05], GRUEN, o); } for (const a of [-1.1, 1.1]) for (const y of [0.78, 0.2]) k(a, y, 0, [0.05, 0.07, 0.8], GRUEN, o);
  for (let i = 0; i < 5; i++) k(zw(-0.7, 0.7), 0.26 + i * 0.05, zw(-0.12, 0.12), [zw(0.7, 1.4), 0.045, zw(0.12, 0.3)], HOLZ(i % 2 ? 'fichte' : 'thermo', zw(0.8, 1)), { ry: zw(-0.12, 0.12) });
  for (let i = 0; i < 3; i++) k(0.3 + zw(-0.1, 0.1), 0.912 + i * 0.032, zw(-0.1, 0.1), [1.2, 0.03, 0.14], HOLZ('innen', zw(0.9, 1.05)), { ry: zw(-0.08, 0.08), seg: 0.5 });
  kleinteile(p, M, 2.4, 0.8, 6, 0.895);
}
export function go2() { return 3.45; }


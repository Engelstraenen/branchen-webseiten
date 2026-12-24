/*
 * Baut die sechs Saunen einzeln für das Backprogramm (licht.c). Läuft nur beim Bauen im Browser, nie auf der Webseite.
 * Grundform aus der Klasse `Sauna` des Planers, dazu Lattenrost, Licht, Ofengitter, Handtücher und die Sondermomente je Modell.
 * Meter, Boden auf y = 0, Front nach +z, jede Sauna steht im Nullpunkt eines hellen Studios.
 */
import * as T from '/planer/vendor/three-r188.min.js';
import { Sauna } from '/planer/js/sauna3d.js?v=6';
import { MODELLE } from '/planer/js/daten.js?v=6';
import { grundriss, ofenplatz } from '/planer/js/flaeche.js?v=6';
import { BRETTER } from '/planer/js/holz.js?v=6';

/* Holztafel (holz.py): je Art 8 Zeilen */
const ARTEN = ['innen', 'fichte', 'kelo', 'thermo'], GRUND = ['#efd8b2', '#dec092', '#978a7c', '#75543f'];
const ZEILEN = ARTEN.length * BRETTER;
const lin = (s) => { const c = new T.Color(s); return [c.r, c.g, c.b]; };
const MITTEL = Object.fromEntries(ARTEN.map((a, i) => [a, lin(GRUND[i])]));

/* ---------- Teile sammeln ---------- */
let teile, lichter, karten, pivots;   // karten: Flächen mit eigener Lichtkarte
const neu = () => ({ pos: [], nrm: [], uv: [], ton: [], alb: [], glut: [], glut2: [], probe: [], idx: [], kanten: [] });
const teil = (n) => (teile[n] ??= neu());
let wuerfel = 7;
const zuf = () => { wuerfel = (wuerfel * 16807) % 2147483647; return wuerfel / 2147483647; };
const zw = (a, b) => a + zuf() * (b - a);

/* Stoff: { art: Holzart | null, farbe: [r,g,b] linear, ton: Helligkeit je Brett, glut: Leuchtkraft } */
const FARBE = (hex, k = 1) => ({ art: null, farbe: lin(hex).map((x) => x * k) });
const HOLZ = (art, ton = 1) => ({ art, ton });

function ecke(p, stoff, P, N, uv, probe) {
  p.pos.push(P.x, P.y, P.z); p.nrm.push(N.x, N.y, N.z);
  const t = stoff.ton ?? 1;
  if (stoff.art) {
    const a = ARTEN.indexOf(stoff.art), v = ((uv[1] % 1) + 1) % 1;
    p.uv.push(uv[0], (a * BRETTER + (1 - v) * BRETTER) / ZEILEN);
    p.ton.push(t, t, t, stoff.fuge ?? 1); p.alb.push(...MITTEL[stoff.art].map((x) => x * t));
  } else { p.uv.push(0, 0); p.ton.push(...stoff.farbe, 0); p.alb.push(...stoff.farbe); }
  p.glut.push(...(stoff.glut ?? [0, 0, 0])); p.glut2.push(...(stoff.glut2 ?? [0, 0, 0]));
  p.probe.push(probe.x, probe.y, probe.z);
  return p.pos.length / 3 - 1;
}
const v3 = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
const A = v3(), B = v3(), C = v3();
function dreieck(p, a, b, c, n) {
  const g = (i, o) => o.set(p.pos[i * 3], p.pos[i * 3 + 1], p.pos[i * 3 + 2]);
  g(a, A); g(b, B).sub(A); g(c, C).sub(A);
  B.cross(C).dot(n) < 0 ? p.idx.push(a, c, b) : p.idx.push(a, b, c);
}
const viereck = (p, a, b, c, d, n) => { dreieck(p, a, b, c, n); dreieck(p, a, c, d, n); };

/* Quader mit gebrochenen Kanten. M: Lage, s: Maße, uvs(achse, seite, [x,y,z]) → [u, v] */
function scheibe(p, M, s) {
  const ab = p.ton.length / 4, d = s.indexOf(Math.min(...s)); quader(p, M, s, FARBE('#ffffff'), { fase: 0, seg: 9, linie: 1 });
  for (let i = ab; i < p.ton.length / 4; i++) if (Math.floor((i - ab) / 8) !== d) p.ton[i * 4] = 0.3;
}
/* Zeichenlinien eines Quaders: linie = Strichart (0 keine, 1 Bauteil, 2 Brett, 3 Bodenlatte), vorn = nur die Sichtseite */
function striche(p, M, h, linie, vorn) {
  if (!linie || Math.max(...h) < 0.03) return;
  const e = (x, y, z) => v3(x * h[0], y * h[1], z * h[2]).applyMatrix4(M).toArray(), k = (a, b) => p.kanten.push(...e(...a), ...e(...b), linie);
  for (const z of vorn ? [1] : [-1, 1]) { k([-1, -1, z], [1, -1, z]); k([1, -1, z], [1, 1, z]); k([1, 1, z], [-1, 1, z]); k([-1, 1, z], [-1, -1, z]); }
  if (!vorn) for (const x of [-1, 1]) for (const y of [-1, 1]) k([x, y, -1], [x, y, 1]);
}
/* fug = { quer, luft, art, frei }: Bretter liegen lückenlos, die Fuge (luft breit, an den Kanten der Achse quer) rechnet der Schattierer.
   Gebaute Spalten sind aus der Entfernung schmaler als ein Bildpunkt und zerfallen in Striche. frei: Seite ohne Nachbarbrett (-1 | 1) */
const FUGE = { innen: 0.35, aussen: 0.41, weit: 0.46 };
function quader(p, M, s, stoff, { fase = 0.004, seg = 0.17, uvs = null, linie = stoff.art ? 2 : 1, vorn = false, fug = null } = {}) {
  striche(p, M, s.map((x) => x / 2), linie, vorn);
  if (fug) { s = s.map((x, i) => (i === fug.quer ? x + fug.luft : x)); fase = 0; uvs = fugUV(s, fug); }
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
      reihe.push(ecke(p, fug && a !== fug.quer ? { ...stoff, fuge: FUGE[fug.art] } : stoff, v3(...l).applyMatrix4(M), N, uvs(a, v, l), probe));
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
function holzUV(s) {
  const g = s.indexOf(Math.max(...s)), zeile = Math.floor(zuf() * BRETTER), ab = zuf();
  return (a, v, l) => {
    if (a === g) return [ab + l[(g + 1) % 3] / 2.1, (zeile + 0.5 + (l[(g + 2) % 3] / s[(g + 2) % 3]) * 0.8) / BRETTER];
    const q = 3 - a - g;
    return [ab + l[g] / 2.1, (zeile + 0.5 + (l[q] / s[q]) * 0.86) / BRETTER];
  };
}
function fugUV(s, { quer, frei = 0 }) {
  const zeile = Math.floor(zuf() * BRETTER), ab = zuf(), lo = frei < 0 ? 0.18 : 0.07, hi = frei > 0 ? 0.82 : 0.93, rest = holzUV(s);
  return (a, v, l) => (a === quer ? rest(a, v, l) : [ab + l[3 - a - quer] / 2.1, (zeile + lo + (l[quer] / s[quer] + 0.5) * (hi - lo)) / BRETTER]);
}
const lage = (x, y, z, ry = 0, rz = 0, rx = 0) => new T.Matrix4().makeRotationY(ry).multiply(new T.Matrix4().makeRotationZ(rz)).multiply(new T.Matrix4().makeRotationX(rx)).setPosition(x, y, z);
const kasten = (p, x, y, z, sx, sy, sz, stoff, o = {}) => quader(p, lage(x, y, z, o.ry, o.rz, o.rx), [sx, sy, sz], stoff, o);

function rohr(p, von, nach, r, stoff, n = 14, m = 1) {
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
function flaeche(p, o, u, v, stoff, seg = 0.4) {
  const O = v3(...o), U = v3(...u), V = v3(...v), N = U.clone().cross(V).normalize(), nu = Math.max(1, Math.round(U.length() / seg)), nv = Math.max(1, Math.round(V.length() / seg)), r = [];
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
    const P = O.clone().addScaledVector(U, i / nu).addScaledVector(V, j / nv), kl = (x, n) => Math.min(1 - 0.02 / n, Math.max(0.02 / n, x));
    const q = O.clone().addScaledVector(U, kl(i / nu, U.length())).addScaledVector(V, kl(j / nv, V.length())).addScaledVector(N, 0.003);
    r.push(ecke(p, stoff, P, N, [0, 0], q));
  }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i; viereck(p, r[a], r[a + 1], r[a + nu + 2], r[a + nu + 1], N); }
}

function karte(name, o, u, v, albedo, dichte) { karten.push({ name, o, u, v, albedo, dichte }); }
function licht(mitte, hu, hv, n, farbe, gruppe) { lichter.push({ mitte, hu, hv, n, farbe, gruppe }); }   // Gruppe 0 Studio, 1 Saunalicht, 2 Strahler

/* ---------- Studio: großes Fenster links vorn, Lichtdecke, etwas Aufhellung von rechts ---------- */
const R = 9, H = 7, WEISS = [0.84, 0.83, 0.81], BODEN = [0.6, 0.59, 0.565];
export const KARTE = 4.2;   // halbe Kantenlänge der Bodenkarte
function studio() {
  karte('boden', [-KARTE, 0, KARTE], [2 * KARTE, 0, 0], [0, 0, -2 * KARTE], BODEN, 0.035);
  karte('-weit', [-R, -0.004, R], [2 * R, 0, 0], [0, 0, -2 * R], BODEN, 3);
  karte('-decke', [-R, H, -R], [2 * R, 0, 0], [0, 0, 2 * R], WEISS, 3);
  karte('-links', [-R, 0, R], [0, 0, -2 * R], [0, H, 0], WEISS, 3); karte('-rechts', [R, 0, -R], [0, 0, 2 * R], [0, H, 0], WEISS, 3);
  karte('-hinten', [-R, 0, -R], [2 * R, 0, 0], [0, H, 0], WEISS, 3); karte('-vorn', [R, 0, R], [-2 * R, 0, 0], [0, H, 0], WEISS, 3);
  licht([-R + 0.1, 3.3, 3.2], [0, 0, 3.8], [0, 2.4, 0], [1, 0, 0], [9.2, 9.5, 9.9], 0);
  licht([-0.6, H - 0.1, 2.2], [2.8, 0, 0], [0, 0, 2.2], [0, -1, 0], [8.2, 8, 7.7], 0);
  licht([R - 0.1, 3, 1], [0, 0, 3], [0, 2, 0], [-1, 0, 0], [1.7, 1.65, 1.6], 0);
}

/* ---------- Dach, Blenden, Steine ---------- */
/* konvexen Umriss [x, z] um a nach außen schieben */
function versetzt(poly, a) {
  const n = poly.length, mx = poly.reduce((q, p) => q + p[0], 0) / n, mz = poly.reduce((q, p) => q + p[1], 0) / n;
  const k = poly.map((p, i) => { const q = poly[(i + 1) % n], l = Math.hypot(q[0] - p[0], q[1] - p[1]); let N = [(q[1] - p[1]) / l, -(q[0] - p[0]) / l]; if (N[0] * (p[0] - mx) + N[1] * (p[1] - mz) < 0) N = N.map((x) => -x); return { N, c: N[0] * p[0] + N[1] * p[1] + a }; });
  return poly.map((_, i) => { const g = k[(i + n - 1) % n], h = k[i], d = g.N[0] * h.N[1] - g.N[1] * h.N[0]; return [(g.c * h.N[1] - h.c * g.N[1]) / d, (g.N[0] * h.c - h.N[0] * g.c) / d]; });
}
/* stehender Streifen von a nach b (jeweils [x, z]), Faser läuft mit */
function streifen(p, a, b, y0, y1, N, stoff, uv0 = [zuf(), Math.floor(zuf() * BRETTER)], seg = 0.16) {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(l / seg)), r = [], NV = v3(...N).normalize();
  for (let i = 0; i <= n; i++) for (const s of [0, 1]) { const P = v3(a[0] + ((b[0] - a[0]) * i) / n, s ? y1 : y0, a[1] + ((b[1] - a[1]) * i) / n), q = P.clone().addScaledVector(NV, 0.003); q.y += s ? -0.004 : 0.004; r.push(ecke(p, stoff, P, NV, [uv0[0] + (l * i) / n / 2.1, (uv0[1] + 0.5 + (s - 0.5) * Math.min(0.86, (y1 - y0) / 0.13)) / BRETTER], q)); }
  for (let i = 0; i < n; i++) viereck(p, r[i * 2], r[i * 2 + 2], r[i * 2 + 3], r[i * 2 + 1], NV);
}
/* Dach aus Brettern, die ohne Lücke aneinanderliegen (die Fuge zeichnet der Schattierer, damit sie in der Ferne nicht flimmert), darunter eine Blende auf Gehrung */
const UEBER = 0.014;
function deckel(p, poly, h, d, art) {
  const rand = versetzt(poly, UEBER), xs = poly.map((q) => q[0]), zs = poly.map((q) => q[1]), z0 = Math.min(...zs), z1 = Math.max(...zs), n = Math.round((z1 - z0) / 0.16), bb = (z1 - z0) / n, yo = h, yu = h - 0.024;
  const quer = (z) => { const x = []; rand.forEach((a, i) => { const b = rand[(i + 1) % rand.length]; if (Math.abs(a[1] - b[1]) > 1e-6 && z >= Math.min(a[1], b[1]) - 1e-9 && z <= Math.max(a[1], b[1]) + 1e-9) x.push(a[0] + ((b[0] - a[0]) * (z - a[1])) / (b[1] - a[1])); }); return [Math.min(...x), Math.max(...x)]; };
  for (let i = 0; i < n; i++) {
    const a = i ? z0 + i * bb : z0 - UEBER, b = i < n - 1 ? z0 + (i + 1) * bb : z1 + UEBER, knick = rand.map((q) => q[1]).filter((z) => z > a + 1e-4 && z < b - 1e-4), reihen = [a, ...new Set(knick.map((z) => +z.toFixed(6))), b], stoff = HOLZ(art, zw(0.92, 1.07)), ab = zuf(), zeile = Math.floor(zuf() * BRETTER), m = 13, r = [];
    for (const z of reihen) { const [l, re] = quer(z); for (let j = 0; j <= m; j++) { const x = l + ((re - l) * j) / m; r.push(ecke(p, stoff, v3(x, yo, z), v3(0, 1, 0), [ab + x / 2.1, (zeile + 0.07 + ((z - a) / (b - a)) * 0.86) / BRETTER], v3(x, yo + 0.003, z))); } }
    for (let k = 0; k < reihen.length - 1; k++) for (let j = 0; j < m; j++) { const o = k * (m + 1) + j; viereck(p, r[o], r[o + 1], r[o + m + 2], r[o + m + 1], v3(0, 1, 0)); }
    if (i) p.kanten.push(quer(a)[0], yo, a, quer(a)[1], yo, a, 2);
  }
  const ring = (P, y0, y1, st) => P.forEach((a, i) => { const b = P[(i + 1) % P.length], N = [b[1] - a[1], 0, a[0] - b[0]], mx = (a[0] + b[0]) / 2, mz = (a[1] + b[1]) / 2; if (N[0] * mx + N[2] * mz < 0) { N[0] *= -1; N[2] *= -1; } streifen(p, a, b, y0, y1, N, st()); p.kanten.push(a[0], y1, a[1], b[0], y1, b[1], 1); p.kanten.push(a[0], y0, a[1], a[0], y1, a[1], 1); });
  ring(rand, yu, yo, () => HOLZ(art, zw(0.9, 1)));
  const aus = versetzt(poly, 0.01), inn = versetzt(poly, -0.03); ring(aus, h - d, yu, () => HOLZ(art, zw(0.94, 1.05)));
  aus.forEach((a, i) => { const j = (i + 1) % aus.length, N = v3(0, -1, 0), e = (q) => ecke(p, HOLZ(art, 0.9), v3(q[0], h - d, q[1]), N, [q[0] / 3, 0.05], v3(q[0], h - d - 0.003, q[1])); viereck(p, e(a), e(aus[j]), e(inn[j]), e(inn[i]), N); p.kanten.push(a[0], h - d, a[1], aus[j][0], h - d, aus[j][1], 1); });
  pivots.fuge = [z0, bb, n];
}
/* gebrochene Saunasteine: Dodekaeder mit verschobenen Ecken, je Fläche eine Normale */
function brocken(p, x, y, z, r, grau) {
  const g = new T.DodecahedronGeometry(r, 0), po = g.attributes.position, M = lage(x, y, z, zw(0, 6), zw(0, 6), zw(0, 6)), ver = new Map(), sk = [zw(0.95, 1.2), zw(0.72, 0.92), zw(0.85, 1.05)], q = [];
  for (let i = 0; i < po.count; i++) { const a = v3().fromBufferAttribute(po, i), k = a.toArray().map((w) => Math.round(w * 1e5)).join(); if (!ver.has(k)) ver.set(k, zw(0.84, 1.1)); a.multiplyScalar(ver.get(k)); a.set(a.x * sk[0], a.y * sk[1], a.z * sk[2]); q.push(a.applyMatrix4(M)); }
  const m = v3(x, y, z), st = FARBE(grau, zw(0.85, 1.15));
  for (let i = 0; i < q.length; i += 3) { const N = q[i + 1].clone().sub(q[i]).cross(q[i + 2].clone().sub(q[i])).normalize(); if (N.dot(q[i].clone().sub(m)) < 0) N.negate(); const e = (P) => ecke(p, st, P, N, [0, 0], P.clone().addScaledVector(N, 0.003)); dreieck(p, e(q[i]), e(q[i + 1]), e(q[i + 2]), N); }
  for (const [a, c] of knicke(g, M.clone().multiply(new T.Matrix4().makeScale(...sk)), 30)) if (zuf() < 0.6) p.kanten.push(...a.toArray(), ...c.toArray(), 3);
}
/* Steine füllen die Öffnung [x0, z0, x1, z1] bis an den Rand, eine Lage und darüber einzelne */
function steinlage(p, [x0, z0, x1, z1], y, frei) {
  const lagen = [[0.06, 0.036, 0, 1], [0.078, 0.034, 0.036, 0.8]];
  for (const [ab, r, hoch, anteil] of lagen) { const nx = Math.max(1, Math.round((x1 - x0) / ab)), nz = Math.max(1, Math.round((z1 - z0) / ab)); for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { if (zuf() > anteil) continue; const x = x0 + ((i + 0.5) * (x1 - x0)) / nx + zw(-0.008, 0.008), z = z0 + ((j + 0.5) * (z1 - z0)) / nz + zw(-0.008, 0.008); if (frei && Math.hypot(x - frei[0], z - frei[1]) < 0.1) continue; brocken(p, x, y + hoch + zw(-0.006, 0.006), z, r * zw(0.9, 1.18), zuf() < 0.35 ? '#6b6661' : '#8b8681'); } }
}
const kreis = (p, x, y, z, r, n = 32, art = 1) => { for (let i = 0; i < n; i++) { const a = (i / n) * 6.28319, b = ((i + 1) / n) * 6.28319; p.kanten.push(x + Math.cos(a) * r, y + Math.sin(a) * r, z, x + Math.cos(b) * r, y + Math.sin(b) * r, z, art); } };

/* ---------- Saunen ---------- */
const HOLZART = { kubus: 'kelo', panorama: 'fichte', infrarot: 'fichte', bio: 'fichte', eck: 'thermo', garten: 'thermo' };
const WARM = [1.22, 0.78, 0.4], warm = (k) => WARM.map((x) => x * k);
const METALLE = { '#343235': '#3b393b', '#b9b7b3': '#b4b2ae', '#232123': '#1d1b1c', '#5f5a54': '#a89f93', '#77736f': '#8b8681', '#575350': '#6b6661' };
function stoffFuer(m, aussenholz, istAussen) {
  const f = '#' + (m.color?.getHexString() ?? 'ffffff');
  if (istAussen) return { ...HOLZ(aussenholz), wieBrett: true };
  if (m.emissiveMap) return { ...HOLZ('innen'), wieBrett: true };
  return { ...FARBE(METALLE[f] ?? f) };
}

export function masse(k, klein) { const m = MODELLE[k]; return klein ? m.groessen[0] : m.groessen.find((x) => x.id === m.vorauswahl) ?? m.groessen[0]; }

/* Kanten mit deutlichem Knick (wie EdgesGeometry, nur schon in Weltmaßen) */
function knicke(geo, M, grad = 38) {
  const g = geo.index ? geo.toNonIndexed() : geo, po = g.attributes.position, m = new Map(), aus = [], grenze = Math.cos((grad * Math.PI) / 180);
  const s = (q) => `${Math.round(q.x * 1e4)},${Math.round(q.y * 1e4)},${Math.round(q.z * 1e4)}`;
  for (let i = 0; i < po.count; i += 3) {
    const q = [0, 1, 2].map((j) => v3().fromBufferAttribute(po, i + j).applyMatrix4(M)), n = q[1].clone().sub(q[0]).cross(q[2].clone().sub(q[0])); if (n.length() < 1e-9) continue; n.normalize();
    for (let j = 0; j < 3; j++) { const a = q[j], b = q[(j + 1) % 3], x = s(a), y = s(b); if (x === y) continue; const k = x < y ? x + '|' + y : y + '|' + x, e = m.get(k); if (e) e.n.push(n); else m.set(k, { a, b, n: [n] }); }
  }
  for (const e of m.values()) if (e.a.distanceTo(e.b) > 0.008 && (e.n.length === 1 || e.n.some((n) => n.dot(e.n[0]) < grenze))) aus.push([e.a, e.b]);
  return aus;
}

/* nur: Teile, die behalten werden (Rest beschattet nur mit) */
function stelleSauna(k, { klein = false, ofen = MODELLE[k].oefen[0], ohneDach = false } = {}) {
  const g = masse(k, klein), art = HOLZART[k], s = new Sauna(); s.baue({ modell: k, groesse: g, holz: 'zeder', ofen });
  const { b, t, h } = g, y0 = 0.06, G = s.gruppe, hinten = -t / 2 + 0.085, oben = y0 + s.wh, W = v3();
  const tueren = [];
  G.traverse((o) => { if (o.isGroup && o.children.some((c) => c.geometry?.type === 'CylinderGeometry' && c.geometry.parameters.height === 0.8)) tueren.push(o); });
  for (const o of tueren) o.rotation.y = 0;
  if (k === 'kubus') for (const o of s.aussen) if (Math.abs(o.position.z + 0.013) < 1e-4) o.position.z = -0.0085;   // Eckbretter bündig, sonst schaut die Stirn der Seitenwand heraus
  G.updateMatrixWorld(true);
  const aussen = new Set(s.aussen), ofenTeile = new Set(); s.ofenGruppe.traverse((o) => ofenTeile.add(o));
  if (tueren[0]) { const q = v3().setFromMatrixPosition(tueren[0].matrixWorld), m = v3(1, 0, 0).transformDirection(tueren[0].matrixWorld), mx = tueren[0].children[0].position.x; pivots.tuer = { x: q.x, z: q.z, sinn: Math.sign(mx), rx: m.x, rz: m.z, breit: Math.abs(mx) * 2 }; }
  const ort = (o) => tueren.includes(o.parent) ? 'tuer' : ofenTeile.has(o) && ofen !== 'infrarot' ? 'ofen' : W.setFromMatrixPosition(o.matrixWorld).y > oben - 0.01 ? 'dach' : 'korpus';
  const p = teil('korpus'), dach = teil('dach');
  const lk = (x, y, z, sx, sy, sz, stoff, o = {}) => quader(o.in ? teil(o.in) : p, lage(x, y, z, o.ry, o.rz, o.rx), [sx, sy, sz], stoff, o);
  const leiste = (x, y, z, hu, hv, n, kraft, gr = 1) => licht([x, y, z], hu, hv, v3(...n).normalize().toArray(), gr === 2 ? [1.9 * kraft, 0.5 * kraft, 0.16 * kraft] : warm(kraft), gr);
  const GLUT = { ...FARBE('#ffffff'), glut: warm(9).map((x, i) => x + [0, 1.6, 1.3][i]) };
  let glasNr = 0;
  const og = s.ofenGruppe.position, ox = og.x, oz = og.z, platz = ofenplatz(k, g, ofen), lose = k === 'garten' ? 'lose' : 'korpus', loseSteine = k === 'garten' ? 'steine' : 'ofen';   // auf dem Kranhaken fährt nichts Loses mit

  G.traverse((o) => {
    if (!o.isMesh || !o.visible) return;
    const mat = o.material, geo = o.geometry;
    if (mat.blending === T.AdditiveBlending || mat.isMeshBasicMaterial) return;
    const P = geo.parameters, istInnen = !!mat.emissiveMap, wo = ort(o), ziel = teil(wo), hexe = '#' + mat.color?.getHexString();
    if (geo.type.startsWith('Dodeca') || geo.name === 'steine' || o.userData.gitter || o.userData.aufsatz || (k === 'infrarot' && ofenTeile.has(o))) return;   // Steine, Gitter und Strahler kommen unten
    if (aussen.has(o) && wo === 'dach') return;                                                             // Dachbretter und Blenden kommen aus deckel()
    if (wo === 'tuer' && P.width === 0.05 && P.height === 0.07) return;                                     // Türbänder ebenfalls
    if (k === 'kubus' && istInnen && geo.type === 'BoxGeometry' && P.height === 0.08) return;   // Lehne ersetzt die Relieftafel
    if ('#' + mat.color?.getHexString() === '#5f5a54') return;   // Boden kommt unten
    if (mat.transparent) { scheibe(teil(wo === 'tuer' ? 'tuer-glas' : k === 'panorama' ? `glas${glasNr++}` : 'glas0'), o.matrixWorld, [P.width, P.height, P.depth]); return; }
    const stoff = stoffFuer(mat, art, aussen.has(o));
    if (hexe === '#232123' && P.depth === 0.05 && P.width > 0.1 && P.height > 0.1) { quader(ziel, o.matrixWorld.clone().multiply(lage(0, 0, 0.0085)), [P.width - 0.005, P.height, 0.067], stoff, { fase: 0, seg: 0.16, linie: 0 }); return; }   // Wandkern bis knapp hinter die Schalung: Fugen bleiben dunkel und an den Ecken scheint nichts durch
    if (stoff.wieBrett) stoff.ton = zw(0.92, 1.07);
    if (geo.type === 'PlaneGeometry' && istInnen) {           // Futter wird zu einzelnen Brettern
      const n = Math.max(1, Math.round(P.height / 0.112)), bb = P.height / n, rx = v3(1, 0, 0).transformDirection(o.matrixWorld), m = v3().setFromMatrixPosition(o.matrixWorld), ax = Math.abs(rx.x) > 0.5 ? 'x' : 'z', gr = (ax === 'x' ? b : t) / 2 - 0.03;
      const lo = Math.max(-gr, m[ax] - P.width / 2), hi = Math.min(gr, m[ax] + P.width / 2), mv = ((lo + hi) / 2 - m[ax]) * Math.sign(rx[ax]);   // Futter endet vor der Außenschale, sonst blitzt es dort in den Fugen
      for (let i = 0; i < n; i++) quader(ziel, o.matrixWorld.clone().multiply(lage(mv, -P.height / 2 + (i + 0.5) * bb, 0.006)), [hi - lo, bb - 0.0025, 0.012], HOLZ('innen', zw(0.93, 1.05)), { seg: 0.1, vorn: true, fug: { quer: 1, luft: 0.0025, art: 'innen' } });
      return;
    }
    if (geo.type === 'BoxGeometry') {
      const uv = geo.attributes.uv, po = geo.attributes.position;
      const uvs = stoff.art ? (a, v, l) => {
        const i = (a * 2 + (v > 0 ? 0 : 1)) * 4, e = (j) => v3().fromBufferAttribute(po, i + j), q0 = e(0), e1 = e(1).sub(q0), e2 = e(2).sub(q0), d = v3(...l).sub(q0);
        const s1 = d.dot(e1) / e1.lengthSq(), s2 = d.dot(e2) / e2.lengthSq(), U = (j) => uv.getX(i + j), V = (j) => uv.getY(i + j);
        return [U(0) + s1 * (U(1) - U(0)) + s2 * (U(2) - U(0)), V(0) + s1 * (V(1) - V(0)) + s2 * (V(2) - V(0))];
      } : null;
      const satt = aussen.has(o) ? 0.0052 : 0, [sx, sy, sz] = [P.width, P.height + (P.height > 0.05 ? satt : 0), P.depth], kleinteil = Math.max(sx, sy, sz) < 0.12;
      const gluehen = !!stoff.glut2;
      if (aussen.has(o) && stoff.art) { quader(ziel, o.matrixWorld, [P.width, P.height, P.depth], stoff, { seg: kleinteil ? 1 : 0.16, vorn: true, fug: { quer: 1, luft: 0.007, art: 'aussen' } }); return; }
      if (istInnen && Math.abs(P.depth - 0.028) < 1e-6) {   // Banklatten: nur an der Vorderkante gibt es kein Nachbarbrett
        const zv = W.setFromMatrixPosition(o.matrixWorld).z + (P.height + 0.014) / 2 - hinten, vorne = (k === 'infrarot' ? [0.5] : [W.y > y0 + 0.7 ? 0.58 : 0.96, 1.36]).some((x) => Math.abs(x - zv) < 0.004);
        quader(ziel, o.matrixWorld, [P.width, P.height, P.depth], stoff, { seg: 0.1, fug: { quer: 1, luft: 0.014, art: 'weit', frei: vorne ? -1 : 0 } }); return;
      }
      quader(ziel, o.matrixWorld, [sx, sy, sz], stoff, { uvs, fase: gluehen ? 0 : stoff.art ? 0.0045 : Math.min(sx, sy, sz) > 0.015 ? 0.003 : 0, seg: kleinteil ? 1 : istInnen ? 0.1 : 0.16, vorn: aussen.has(o), linie: Math.max(sx, sy, sz) < 0.09 || (wo === 'korpus' && !stoff.art && sz === 0.05 && sx > 0.1 && sy > 0.2) ? 0 : undefined });
      return;
    }
    // alles Runde und Freie: Dreiecke übernehmen
    if (geo.type === 'ExtrudeGeometry' && istInnen) return; // ECK-Decke kommt unten als Bretter
    if (geo.type === 'BufferGeometry' || !stoff.glut2) for (const [a, c] of knicke(geo, o.matrixWorld)) ziel.kanten.push(...a.toArray(), ...c.toArray(), geo.type.startsWith('Dodeca') ? 3 : 1);
    const ng = geo.index ? geo.toNonIndexed() : geo, po = ng.attributes.position, no = ng.attributes.normal;
    const Ro = o.matrixWorld.clone().setPosition(0, 0, 0), eb = (q, N) => ecke(ziel, stoff, q, N, [0, 0], q.clone().addScaledVector(N, 0.003));
    const flach = mat.flatShading || geo.type === 'ExtrudeGeometry';
    const teilen = (a, b1, c, n, tiefe) => {
      if (tiefe && Math.max(a[0].distanceTo(b1[0]), b1[0].distanceTo(c[0]), c[0].distanceTo(a[0])) > 0.35) {
        const mi = (x, y) => [x[0].clone().lerp(y[0], 0.5), x[1].clone().add(y[1]).normalize()], ab = mi(a, b1), bc = mi(b1, c), ca = mi(c, a);
        teilen(a, ab, ca, n, tiefe - 1); teilen(ab, b1, bc, n, tiefe - 1); teilen(ca, bc, c, n, tiefe - 1); teilen(ab, bc, ca, n, tiefe - 1); return;
      }
      dreieck(ziel, eb(...a), eb(...b1), eb(...c), n);
    };
    for (let i = 0; i < po.count; i += 3) {
      const q = [0, 1, 2].map((j) => v3().fromBufferAttribute(po, i + j).applyMatrix4(o.matrixWorld));
      let N = [0, 1, 2].map((j) => v3().fromBufferAttribute(no, i + j).applyMatrix4(Ro).normalize());
      const fl = q[1].clone().sub(q[0]).cross(q[2].clone().sub(q[0])).normalize(); if (fl.lengthSq() < 0.5) continue;
      if (fl.dot(N[0]) < 0) fl.negate();
      if (flach && !(geo.type === 'ExtrudeGeometry' && Math.abs(fl.y) < 0.99 && k !== 'eck')) N = [fl, fl, fl];
      teilen([q[0], N[0]], [q[1], N[1]], [q[2], N[2]], fl, geo.type === 'ExtrudeGeometry' && k === 'eck' ? 4 : 0);
    }
  });

  const l = b - 0.17;
  if (k !== 'garten') deckel(dach, grundriss(k, g), h, 0.1, art);
  /* Tür: zwei Bänder, innen ein Holzgriff (Edelstahl wird innen zu heiß) */
  for (const o of tueren) {
    const M = o.matrixWorld, sinn = Math.sign(o.children[0].position.x), gx = o.children.find((c) => c.geometry.type === 'CylinderGeometry').position.x, e0 = { garten: 0.0425, bio: 0.01, eck: 0.014 }[k] ?? 0, tu = teil('tuer'), e = (x, y, z) => v3(x, y, z).applyMatrix4(M).toArray(), st = FARBE('#a9a7a2'), hh = o.children[0].geometry.parameters.height;
    for (const y of [-0.34 * hh, 0.34 * hh]) {
      quader(tu, M.clone().multiply(lage(sinn * (e0 + 0.036), y, 0.014)), [0.056, 0.085, 0.02], st, { fase: 0.002, seg: 1 }); quader(tu, M.clone().multiply(lage(sinn * (e0 + 0.036), y, -0.013)), [0.056, 0.085, 0.012], st, { fase: 0.002, seg: 1, linie: 0 });
      rohr(tu, e(sinn * e0, y - 0.05, 0.03), e(sinn * e0, y + 0.05, 0.03), 0.009, st, 12); const w = { bio: 0.018, eck: 0.022, panorama: 0.022 }[k] ?? 0.034; quader(p, M.clone().multiply(lage(sinn * (e0 - 0.006 - w / 2), y, 0.0335)), [w, 0.085, 0.009], st, { fase: 0.002, seg: 1 });
    }
    rohr(tu, e(gx, -0.16, -0.05), e(gx, 0.2, -0.05), 0.015, FARBE('#8a5a35'), 14); for (const y of [-0.1, 0.14]) rohr(tu, e(gx, y, -0.045), e(gx, y, -0.006), 0.007, st, 8);
  }
  /* Steinplatte unter Ofen und Gitter, reicht rundum über das Gitter; der Lattenrost ist dort ausgespart */
  const nl = Math.round((t - 0.14) / 0.1), bl = (t - 0.14) / nl, zl = -t / 2 + 0.07; let platte = null;
  if (k !== 'infrarot') {
    platte = platz.platte;
    const [x0, z0, x1, z1] = platte, nx = Math.round((x1 - x0) / 0.38), nz = Math.max(2, Math.round((z1 - z0) / 0.36)), fx = (x1 - x0) / nx, fz = (z1 - z0) / nz; quader(p, lage((x0 + x1) / 2, y0 + 0.011, (z0 + z1) / 2), [x1 - x0, 0.022, z1 - z0], FARBE('#5e5a55'), { fase: 0, seg: 0.1, linie: 0 });
    for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) quader(p, lage(x0 + (i + 0.5) * fx, y0 + 0.014, z0 + (j + 0.5) * fz), [fx - 0.004, 0.026, fz - 0.004], FARBE('#8d8982', zw(0.92, 1.06)), { fase: 0.0015, seg: 0.09, linie: 0, vorn: false });
    // Fugen nur zeichnen, wo kein Ofen darüber steht
    const yf = y0 + 0.028, zug = (a, c, d, f, art) => p.kanten.push(a, yf, c, d, yf, f, art), [ax, az] = k === 'kubus' ? [0.285, 0.285] : [0.225, ofen === 'holz' || k === 'garten' ? 0.225 : 0.195];
    zug(x0, z0, x1, z0, 1); zug(x1, z0, x1, z1, 1); zug(x0, z0, x0, z1, 1);
    for (let i = 1; i < nx; i++) { const x = x0 + i * fx, frei = Math.abs(x - ox) > ax ? [[z0, z1]] : [[z0, oz - az], [oz + az, z1]]; for (const [a, c] of frei) if (c - a > 0.02) zug(x, a, x, c, 3); }
    for (let j = 1; j < nz; j++) { const z = z0 + j * fz, frei = Math.abs(z - oz) > az ? [[x0, x1]] : [[x0, ox - ax], [ox + ax, x1]]; for (const [a, c] of frei) if (c - a > 0.02) zug(a, z, c, z, 3); }
  }
  // Lattenrost auf dem Boden
  for (let i = 0; i < nl; i++) {
    const z = zl + (i + 0.5) * bl, kurz = k === 'eck' ? Math.max(0, z + bl / 2 - (t / 2 - b * 0.46)) : 0, xa = -b / 2 + 0.07, xb = b / 2 - 0.07 - kurz, holz = HOLZ('innen', zw(0.8, 0.95)), frei = platte && z > platte[1];
    for (const [a, c] of frei ? [[xa, platte[0] - 0.006], [platte[2] + 0.006, xb]] : [[xa, xb]]) if (c - a > 0.04) lk((a + c) / 2, y0 + 0.014, z, c - a, 0.024, bl - 0.012, holz, { seg: 0.1, linie: 3, vorn: false, fug: { quer: 2, luft: 0.012, art: 'weit' } });
  }
  if (k !== 'infrarot') {
    // Licht: hinter der Lehne nach oben, unter der oberen Bank nach unten, dazu zwei Deckenspots
    if (k !== 'kubus') { leiste(0, y0 + 1.352, hinten + 0.024, [l / 2 - 0.05, 0, 0], [0, 0, 0.009], [0, 1, 0], k === 'panorama' ? 40 : 78); lk(0, y0 + 1.346, hinten + 0.024, l - 0.1, 0.006, 0.018, GLUT, { fase: 0, seg: 9, linie: 0 }); }
    leiste(0, y0 + 0.845, hinten + 0.53, [l / 2 - 0.05, 0, 0], [0, 0, 0.008], [0, -1, 0], 66);
    lk(0, y0 + 0.852, hinten + 0.53, l - 0.1, 0.008, 0.016, GLUT, { fase: 0, seg: 9, linie: 0 });
    const sx = b > 2.6 ? 0.28 : 0.24;
    for (const s1 of [-1, 1]) { leiste(s1 * b * sx, oben - 0.018, 0.1, [0.035, 0, 0], [0, 0, 0.035], [0, -1, 0], b > 2.6 ? 80 : 60); lk(s1 * b * sx, oben - 0.012, 0.1, 0.09, 0.006, 0.09, GLUT, { fase: 0.002, seg: 9, linie: 0, in: 'dach' }); }
  }
  // Dunkler Grund hinter der Schalung, sonst scheint in den Fugen das Studio durch
  const fu = (x, y, z, ...m) => quader(p, lage(x, y, z), m, FARBE('#1c130d'), { fase: 0, seg: 9, linie: 0 });
  if (k !== 'eck') fu(0, y0 + s.wh / 2, -t / 2 + 0.045, b - 0.12, s.wh - 0.04, 0.004);
  for (const s1 of { kubus: [-1, 1], bio: [-1, 1], infrarot: [-1, 1], panorama: [1] }[k] ?? []) fu(s1 * (b / 2 - 0.045), y0 + s.wh / 2, 0, 0.004, s.wh - 0.04, t - 0.12);
  if (k === 'kubus') {
    // Relieftafel aus gespaltenem Holz, links und rechts von unten bis oben beleuchtet (Panel 2)
    const br = 1.2, x0 = -br / 2, u0 = y0 + 0.94, u1 = oben - 0.02, reihen = Math.round((u1 - u0) / 0.056), rh = (u1 - u0) / reihen;
    fu(0, (u0 + u1) / 2, hinten + 0.005, br - 0.006, u1 - u0 - 0.006, 0.006);
    for (let r = 0; r < reihen; r++) for (let x = x0; x < x0 + br - 0.01;) {
      let w = Math.min(zw(0.1, 0.34), x0 + br - x); if (x0 + br - x - w < 0.07) w = x0 + br - x;
      const d = zw(0.022, 0.05); lk(x + w / 2, u0 + (r + 0.5) * rh, hinten + d / 2, w - 0.003, rh - 0.003, d, HOLZ('fichte', zw(0.5, 0.74)), { fase: 0.004, seg: 0.12, vorn: true }); x += w;
    }
    for (const s1 of [-1, 1]) {
      leiste(s1 * (br / 2 + 0.012), (u0 + u1) / 2, hinten + 0.016, [0, (u1 - u0) / 2 - 0.02, 0], [0, 0, 0.008], [s1, 0, 0], 70);
      leiste(s1 * (b / 2 - 0.115), oben - 0.1, -0.1, [0, 0, t / 2 - 0.25], [0.008, 0, 0], [0, 1, 0], 46);   // Voute an der Decke
      lk(s1 * (b / 2 - 0.115), oben - 0.108, -0.1, 0.02, 0.012, t - 0.5, GLUT, { fase: 0, seg: 9, linie: 0, in: 'dach' });
      lk(s1 * (b / 2 - 0.15), oben - 0.12, -0.1, 0.018, 0.075, t - 0.46, HOLZ('innen'), { in: 'dach' });
      for (const y of [1.14, 1.27]) lk(s1 * (b / 2 - 0.105), y0 + y, -0.35, 0.022, 0.085, t - 0.95, HOLZ('innen', zw(0.95, 1.05)), {});
    }
    lk(-b / 2 + 0.083, y0 + 1.58, 0.42, 0.03, 0.16, 0.12, HOLZ('thermo'), {}); lk(-b / 2 + 0.1, y0 + 1.58, 0.42, 0.008, 0.1, 0.085, FARBE('#e8e3d8'), { fase: 0.002 });   // Thermometer
  } else if (k !== 'infrarot') {
    for (const x of [0.3, 0.52]) { lk(x, y0 + 1.62, hinten + 0.012, 0.13, 0.15, 0.022, HOLZ('thermo'), {}); lk(x, y0 + 1.62, hinten + 0.026, 0.085, 0.095, 0.008, FARBE('#e8e3d8'), { fase: 0.002 }); }
  }
  if (k !== 'infrarot') {
    const st = teil(loseSteine), yo = og.y;
    // Schutzgitter: Maße aus ofenplatz(), bei der KUBUS dunkles Thermoholz an Stahlpfosten, sonst helle Latten
    const dunkel = k === 'kubus', GL = (a, c) => (dunkel ? HOLZ('thermo', zw(0.8, 1)) : HOLZ('innen', zw(a, c)));
    for (const [x, y, z, ...m] of platz.latten) lk(ox + x, y0 + y, oz + z, ...m, GL(0.88, 0.95), { fase: dunkel ? 0.005 : 0.004, in: 'ofen' });
    for (const [x, y, z, ...m] of platz.pfosten) lk(ox + x, y0 + y, oz + z, ...m, dunkel ? FARBE('#1d1b1c') : GL(0.84, 0.88), { in: 'ofen', ...(dunkel ? { linie: 0 } : {}) });
    if (ofen === 'holz') steinlage(st, [ox - 0.19, oz - 0.19, ox + 0.19, oz + 0.19], yo + 0.815, [ox, oz]);
    else if (k === 'bio') {   // Bio-Ofen: Steine links, rechts daneben der Wassertank mit Schale
      steinlage(st, [ox - 0.195, oz - 0.165, ox + 0.05, oz + 0.165], yo + 0.69); lk(ox + 0.128, yo + 0.684, oz, 0.13, 0.036, 0.33, FARBE('#86837f'), { in: 'ofen', fase: 0.004 }); lk(ox, yo + 0.665, oz, 0.38, 0.02, 0.32, FARBE('#1d1b1c'), { in: 'ofen', linie: 0 });
      const q = teil('ofen'), e = (y, z = 0.03) => [ox + 0.128, yo + y, oz + z]; rohr(q, e(0.7), e(0.738), 0.052, FARBE('#a9a7a2'), 26); rohr(q, e(0.739), e(0.741), 0.045, FARBE('#4d5a5a'), 26);
    } else if (k === 'kubus') steinlage(st, [ox - 0.13, oz - 0.13, ox + 0.13, oz + 0.13], yo + 0.896);
    else steinlage(st, [ox - 0.19, oz - 0.16, ox + 0.19, oz + 0.16], yo + 0.69);
  }
  if (k === 'kubus' || k === 'panorama' || k === 'garten' || k === 'eck') {  // Kübel mit Kelle auf der unteren Bank
    const P = [k === 'kubus' ? 0.62 : 0.72, y0 + 0.475, hinten + 0.78], e = (y) => [P[0], P[1] + y, P[2]];
    const p = teil(lose); rohr(p, e(0), e(0.2), 0.105, FARBE('#b98a58'), 20); for (const y of [0.035, 0.15]) rohr(p, e(y), e(y + 0.014), 0.108, FARBE('#8f8b85'), 20);
    rohr(p, e(0.201), e(0.203), 0.092, FARBE('#2b2521'), 20); rohr(p, [P[0] + 0.03, P[1] + 0.17, P[2]], [P[0] - 0.12, P[1] + 0.42, P[2] + 0.12], 0.009, FARBE('#c69a63'), 8);
  }
  // Gefaltete Handtücher
  const tuch = (x, y, z, ry, farben) => farben.forEach((f, i) => { const M = lage(x + (i % 2) * 0.008, y + 0.024 + i * 0.046, z - (i % 2) * 0.006, ry); quader(teil(lose), M, [0.36, 0.043, 0.25], FARBE(f), { fase: 0.019, seg: 0.09, linie: 1 }); });
  if (k === 'panorama') tuch(-0.84, y0 + 0.915, hinten + 0.3, 0.06, ['#efebe3', '#a8452e', '#efebe3']);
  if (k === 'bio') tuch(0.76, y0 + 0.915, hinten + 0.28, -0.08, ['#efebe3', '#efebe3']);
  if (k === 'garten') tuch(klein ? -0.68 : -0.95, y0 + 0.915, hinten + 0.3, 0.05, ['#a8452e', '#efebe3']);
  if (k === 'eck') tuch(-0.66, y0 + 0.915, hinten + 0.3, -0.05, ['#efebe3', '#d9d3c7']);
  if (k === 'infrarot') tuch(0.42, y0 + 0.455, hinten + 0.27, 0.08, ['#efebe3', '#a8452e']);
  // Bankstützen
  if (k !== 'infrarot') for (const a of [-0.33, 0.33]) { lk(a * b, y0 + 0.215, hinten + 0.9, 0.07, 0.4, 0.045, HOLZ('innen', 0.95), {}); lk(a * b, y0 + 0.655, hinten + 0.52, 0.07, 0.33, 0.045, HOLZ('innen', 0.95), {}); }
  else {
    leiste(0, oben - 0.014, 0.05, [b * 0.26, 0, 0], [0, 0, 0.014], [0, -1, 0], 60); lk(0, oben - 0.01, 0.05, b * 0.52, 0.008, 0.03, GLUT, { fase: 0.001, seg: 9, linie: 0, in: 'dach' });
    leiste(0, y0 + 0.37, hinten + 0.46, [b * 0.38, 0, 0], [0, 0, 0.008], [0, -1, 0], 34);
    const ab = (b - 0.24) / 3; for (let i = 0; i < 3; i++) leiste(-b / 2 + 0.12 + (i + 0.5) * ab, y0 + 1.08, hinten + 0.06, [0.12, 0, 0], [0, 0.42, 0], [0, 0, 1], 2.6, 2);
    for (const a of [-0.36, 0.36]) lk(a * b, y0 + 0.2, hinten + 0.44, 0.06, 0.38, 0.04, HOLZ('innen', 0.95), {});
  }
  if (k === 'infrarot') {   // Strahler: Blechrahmen, dunkler Grund, zwei Heizstäbe, davor ein feines Gitter
    const ab = (b - 0.24) / 3, dunkel = FARBE('#1b191a'), blech = FARBE('#3b393b'), gl = (g, f = '#4a3f3b') => ({ ...FARBE(f), glut2: [g, 0, 0] });
    for (let i = 0; i < 3; i++) {
      const cx = -b / 2 + 0.12 + (i + 0.5) * ab, y = y0 + 1.08, z = hinten + 0.012, xs = [-0.13, -0.1, -0.075, -0.055, -0.035, -0.012, 0.012, 0.035, 0.055, 0.075, 0.1, 0.13], ys = [-0.44, -0.4, -0.34, -0.2, 0, 0.2, 0.34, 0.4, 0.44], r = [];
      lk(cx, y, z - 0.004, 0.296, 0.916, 0.008, blech, { linie: 0, fase: 0 });
      for (const s1 of [-1, 1]) { lk(cx + s1 * 0.14, y, z + 0.022, 0.02, 0.92, 0.05, blech, { fase: 0.002 }); lk(cx, y + s1 * 0.45, z + 0.022, 0.26, 0.02, 0.05, blech, { fase: 0.002 }); rohr(p, [cx + s1 * 0.055, y - 0.4, z + 0.02], [cx + s1 * 0.055, y + 0.4, z + 0.02], 0.007, gl(1), 10, 8); for (const s2 of [-1, 1]) lk(cx + s1 * 0.055, y + s2 * 0.415, z + 0.02, 0.022, 0.035, 0.022, dunkel, { linie: 0, fase: 0 }); }
      for (const v of ys) for (const u of xs) { const g = (0.012 + 0.15 * Math.exp(-(((Math.abs(u) - 0.055) / 0.026) ** 2))) * Math.min(1, Math.max(0.1, (0.45 - Math.abs(v)) / 0.09)); r.push(ecke(p, gl(g, '#2c2726'), v3(cx + u, y + v, z + 0.001), v3(0, 0, 1), [0, 0], v3(cx + u, y + v, z + 0.004))); }
      for (let q = 0; q < ys.length - 1; q++) for (let j = 0; j < xs.length - 1; j++) { const o = q * xs.length + j; viereck(p, r[o], r[o + 1], r[o + xs.length + 1], r[o + xs.length], v3(0, 0, 1)); }
      for (let j = 1; j < 16; j++) lk(cx, y - 0.44 + j * 0.055, z + 0.04, 0.262, 0.004, 0.004, dunkel, { linie: j % 3 ? 0 : 2, fase: 0, seg: 1, vorn: true });
      lk(cx, y, z + 0.037, 0.0045, 0.88, 0.004, dunkel, { linie: 0, fase: 0, seg: 0.3 });
    }
  }
  if (k === 'eck') { // Deckenbretter auf Länge der Schräge
    const n = Math.round(t / 0.112), bb = t / n, sch = b * 0.46;
    for (let i = 0; i < n; i++) { const z = -t / 2 + (i + 0.5) * bb, kurz = Math.max(0, z + bb / 2 - (t / 2 - sch)) + 0.09, L = b - 0.08 - kurz; if (Math.abs(z) < t / 2 - 0.06) lk(-b / 2 + 0.08 + L / 2, oben - 0.002, z, L, 0.012, bb - 0.003, HOLZ('innen', zw(0.93, 1.05)), { seg: 0.1, in: 'dach', vorn: true, fug: { quer: 2, luft: 0.003, art: 'innen' } }); }
  }
  if (k === 'eck') {   // Firstbrett: deckt die gerechnete Schnittkante des waagerechten Dachs ab, die sonst ausgefranst wirkt; nur unter der Dachschräge zu sehen
    const f = teil('first'), st = HOLZ('thermo', 0.98), O = v3(0, 1, 0), X = 1 + UEBER, za = (2.1 - SCHRAEGE.y + SCHRAEGE.luft) / SCHRAEGE.neigung + SCHRAEGE.z - 0.0045, m = 14, r = [];
    for (const q of [0, 1]) for (let j = 0; j <= m; j++) { const x = -X + (2 * X * j) / m; r.push(ecke(f, st, v3(x, 2.1006, za + q * 0.07), O, [0.3 + x / 2.1, (3.07 + q * 0.86) / BRETTER], v3(Math.max(-X + 0.01, Math.min(X - 0.01, x)), 2.104, za + 0.01 + q * 0.05))); }
    for (let j = 0; j < m; j++) viereck(f, r[j], r[j + 1], r[j + m + 2], r[j + m + 1], O);
  }
  if (ohneDach) { delete teile.dach; delete teile.first; }
}
/* ---------- Sondermomente ---------- */
export const SCHRAEGE = { y: 1.8, z: -1.055, neigung: 0.445, luft: 0.045 };   // Unterkante der Dachschräge: y + neigung * (Z - z)
function dachschraege() {   // Raumecke mit Dachschräge und das passend geschnittene Kabinendach
  const S = SCHRAEGE, x0 = -1.055, L = 3.3, w = [0.84, 0.83, 0.8], zv = 0.42;
  karte('eckhinten', [x0, 0, S.z], [L, 0, 0], [0, S.y, 0], w, 0.045);
  karte('ecklinks', [x0, 0, 1.75], [0, 0, S.z - 1.75], [0, S.y + S.neigung * (zv - S.z), 0], w, 0.045);
  karte('eckdecke', [x0, S.y, S.z], [L, 0, 0], [0, S.neigung * (zv - S.z), zv - S.z], w, 0.045);
  /* Schräges Dach: Fläche ohne Lücken, sie liegt auf der Blende auf; seitlich und an der niedrigen Kante Blenden wie am übrigen Dach */
  const p = teil('schraeg'), wi = Math.atan(S.neigung), co = Math.cos(wi), si = Math.sin(wi), von = -1.0 - UEBER, bis = (2.1 - S.y + S.luft) / S.neigung + S.z, n = 8, dz = (bis - von) / n, X = 1 + UEBER, yb = (z) => Math.min(2.1, S.y - S.luft + S.neigung * (z - S.z)), ende = bis + 0.004, N = v3(0, co, -si);
  for (let i = 0; i < n; i++) {
    const a = von + i * dz, st = HOLZ('thermo', zw(0.92, 1.07)), ab = zuf(), zeile = Math.floor(zuf() * BRETTER), r = [], m = 13;
    for (const q of [0, 1]) for (let j = 0; j <= m; j++) { const z = a + q * dz, P = v3(-X + (2 * X * j) / m, yb(z), z); r.push(ecke(p, st, P, N, [ab + P.x / 2.1, (zeile + 0.07 + q * 0.86) / BRETTER], P.clone().addScaledVector(N, 0.003))); }
    for (let j = 0; j < m; j++) viereck(p, r[j], r[j + 1], r[j + m + 2], r[j + m + 1], N); if (i) p.kanten.push(-X, yb(a), a, X, yb(a), a, 2);
    quader(p, lage(0, yb(a + dz / 2) - 0.09 / co, a + dz / 2, 0, 0, -wi), [1.84, 0.012, dz / co], HOLZ('innen', zw(0.95, 1.03)), { seg: 0.12, fase: 0.002 });
  }
  const seite = (x, nx, y0, y1, st, zu) => { const r = [], m = 14, z0 = von + zu, ab = zuf(); for (let j = 0; j <= m + 1; j++) for (const q of [0, 1]) { const z = j > m ? ende : z0 + ((bis - z0) * j) / m, P = v3(x, yb(z) - (q ? y1 : y0), z); r.push(ecke(p, st, P, v3(nx, 0, 0), [ab + z / 2.1, (2.5 + (q - 0.5) * Math.min(0.86, (y1 - y0) / 0.13)) / BRETTER], P.clone().add(v3(nx * 0.003, q ? 0.004 : -0.004, 0)))); } for (let j = 0; j <= m; j++) viereck(p, r[j * 2], r[j * 2 + 2], r[j * 2 + 3], r[j * 2 + 1], v3(nx, 0, 0)); };
  for (const s1 of [-1, 1]) {
    seite(s1 * (X + 0.0015), s1, 0, 0.026, HOLZ('thermo', 0.95), 0); seite(s1 * (1 + 0.012), s1, 0.024, 0.115, HOLZ('thermo', zw(0.96, 1.04)), 0.004);
    for (const [y, z0] of [[0, von], [0.026, von], [0.115, von + 0.004]]) p.kanten.push(s1 * X, yb(z0) - y, z0, s1 * X, yb(bis) - y, bis, 1, s1 * X, yb(bis) - y, bis, s1 * X, yb(bis) - y, ende, 1); p.kanten.push(s1 * X, yb(von), von, s1 * X, yb(von) - 0.115, von, 1);
  }
  streifen(p, [-X, von], [X, von], yb(von) - 0.026, yb(von), [0, 0, -1], HOLZ('thermo', 0.95)); streifen(p, [-1.012, von + 0.004], [1.012, von + 0.004], yb(von) - 0.115, yb(von) - 0.024, [0, 0, -1], HOLZ('thermo'));
  p.kanten.push(-X, yb(von), von, X, yb(von), von, 1); quader(p, lage(0, yb((von + bis) / 2) - 0.045, (von + bis) / 2, 0, 0, -wi), [1.98, 0.05, (bis - von) / co - 0.05], FARBE('#1d1b1c'), { fase: 0, seg: 0.4, linie: 0 });
  pivots.fuge = [von, dz, n];   // am First keine Fuge
}
/* runder Strang entlang einer Punktfolge in der Ebene z = 0, ohne Nähte */
function strang(p, pu, r, stoff, n = 14) {
  const zu = Math.hypot(pu[0][0] - pu.at(-1)[0], pu[0][1] - pu.at(-1)[1]) < 1e-6, reihe = [];
  pu.forEach((q, i) => { const a = pu[i ? i - 1 : zu ? pu.length - 2 : 0], b = pu[i < pu.length - 1 ? i + 1 : zu ? 1 : i], l = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [-(b[1] - a[1]) / l, (b[0] - a[0]) / l], ra = Array.isArray(r) ? r[0] + ((r[1] - r[0]) * i) / (pu.length - 1) : r; for (let k = 0; k <= n; k++) { const w = (k / n) * 6.28319, N = v3(u[0] * Math.cos(w), u[1] * Math.cos(w), Math.sin(w)), P = v3(q[0], q[1], 0).addScaledVector(N, ra); reihe.push(ecke(p, stoff, P, N, [0, 0], P.clone().addScaledVector(N, 0.004))); } });
  for (let i = 0; i < pu.length - 1; i++) for (let k = 0; k < n; k++) { const o = i * (n + 1) + k, x = reihe[o] * 3; viereck(p, reihe[o], reihe[o + 1], reihe[o + n + 2], reihe[o + n + 1], v3(p.nrm[x], p.nrm[x + 1], p.nrm[x + 2])); }
}
/* Kranmontage (FACHWISSEN gartensauna-kranmontage.md): zwei breite Gurte unter dem Boden durch, senkrecht hoch zur Traverse, darüber der Haken */
const G3 = { b: 3, t: 2.5, h: 2.4 }, GX = G3.b / 2 + 0.086, GZ = 0.74, YT = G3.h + 0.34;
function gurte() {
  const p = teil('gurte'), S = FARBE('#a8452e'), K = FARBE('#2a2829'), band = (a, b) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]); for (const z of [-GZ, GZ]) { quader(p, lage((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, z, 0, Math.atan2(b[1] - a[1], b[0] - a[0])), [d + 0.004, 0.008, 0.13], S, { fase: 0.002, seg: 0.12, linie: 1 }); } };
  const GU = G3.b / 2 + 0.024;   // Kantenschutz deckt Sockel und Schalung ab, der Gurt läuft außen darüber
  band([-GU, -0.008], [GU, -0.008]);
  for (const s1 of [-1, 1]) { band([s1 * GU, -0.01], [s1 * GU, 0.1]); band([s1 * GU, 0.098], [s1 * GX, G3.h - 0.12]); band([s1 * GX, G3.h - 0.124], [s1 * GX, YT]); for (const z of [-GZ, GZ]) { quader(p, lage(s1 * (G3.b / 2 - 0.001), 0.046, z), [0.04, 0.1, 0.17], K, { fase: 0.004 }); quader(p, lage(s1 * (G3.b / 2 + 0.073), G3.h + 0.002, z), [0.024, 0.03, 0.17], K, { fase: 0.004 }); } }
}
function kran() {
  const p = teil('kran'), S = FARBE('#3b393b'), H = FARBE('#a8452e'), C = FARBE('#8b8681'), yr = YT + 0.98;
  for (const s1 of [-1, 1]) {
    quader(p, lage(s1 * GX, YT + 0.05, 0), [0.1, 0.12, 2 * GZ + 0.24], S, { fase: 0.006 }); for (const z of [-GZ, GZ]) quader(p, lage(s1 * GX, YT + 0.005, z), [0.13, 0.05, 0.15], C, { fase: 0.004 });
    quader(p, lage(s1 * 0.8, YT + 0.29, 0), [0.07, 0.06, 0.03], C, { fase: 0.004 }); rohr(p, [s1 * 0.8, YT + 0.31, 0], [s1 * 0.03, yr, 0], 0.013, C, 8, 6);
  }
  quader(p, lage(0, YT + 0.18, 0), [2 * GX + 0.16, 0.16, 0.12], S, { fase: 0.006 });
  const bogen = (x, y, r, a0, a1, n) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + ((a1 - a0) * i) / n; return [x + Math.cos(a) * r, y + Math.sin(a) * r]; });
  strang(p, bogen(0, yr + 0.045, 0.055, 0, 6.28319, 28), 0.012, C, 10);                                                                          // Aufhängering
  strang(p, [...bogen(0, yr + 0.17, 0.085, 2.6, 7.2, 30), [0.035, yr + 0.262], [0.01, yr + 0.29], [0, yr + 0.36]], [0.016, 0.03], H);             // Lasthaken
  quader(p, lage(0, yr + 0.48, 0), [0.26, 0.32, 0.14], H, { fase: 0.03 }); for (const x of [-0.06, 0.06]) rohr(p, [x, yr + 0.62, 0], [x, yr + 9, 0], 0.009, S, 6, 6);
}
const fundament = () => { quader(teil('platte'), lage(0, 0.05, 0), [3.4, 0.1, 2.9], FARBE('#d9d6cf'), { fase: 0, seg: 0.2 }); };

const LAEUFE = {
  leer: () => {}, kubus: () => stelleSauna('kubus'), panorama: () => stelleSauna('panorama'), infrarot: () => stelleSauna('infrarot'), bio: () => stelleSauna('bio'), eck: () => stelleSauna('eck'),
  garten: () => stelleSauna('garten'), garten2: () => stelleSauna('garten', { klein: true }), gartenholz: () => stelleSauna('garten', { ofen: 'holz' }),
  eckraum: () => { stelleSauna('eck', { ohneDach: true }); dachschraege(); }, kran, gurte, fundament,
};
export const NAMEN = Object.keys(LAEUFE);
export function lauf(name) {
  teile = {}; lichter = []; karten = []; pivots = {}; wuerfel = 7 + NAMEN.indexOf(name) * 131;
  studio(); LAEUFE[name](); return { teile, lichter, karten, pivots };
}

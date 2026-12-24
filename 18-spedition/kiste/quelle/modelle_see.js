// Containerschiff „Lademeter Hallig“, rund 200 m lang, 32 m breit. Bug zeigt nach +z, Wasserlinie bei y = 0.
import { Color, Group, InstancedMesh, Matrix4, Mesh, TorusGeometry } from 'three';
import { Satz, klemm, misch, stufe, stoff, zufall, PI } from './bausatz_b.js';

const TEAL = '#0f5e6b', HAUT = ['#74828a', 0.40, 0.04, 1], HELL = ['#d9dad6', 0.5, 0, 4], WEISS = ['#e4e3de', 0.48, 0, 4], DECK = ['#6d7675', 0.8, 0, 4], STAHL = ['#8f989a', 0.5, 0.4, 0], DUNKEL = ['#1d2428', 0.6, 0.1, 0], GLAS = ['#17232a', 0.08, 0.1, 0], SCHILD = HAUT;
export const SCHIFF = { laenge: 200, breite: 32.2, bugZ: 101, tiefgang: 10.5, deck: 11.2 };
const B2 = SCHIFF.breite / 2, HECK = -98;

/* ---------- Rumpfform ---------- */
// Oberkante der Bordwand: mittschiffs 11 m, zum Bug geschwungen auf 15,6 m
const kante = (z) => 11.2 + 4.4 * stufe(50, 84, z) + 0.7 * stufe(84, 102, z);
// Vorderkante (Steven) auf der Höhe y, unten der Wulstbug
const steven = (y) => {
  const o = y >= 0 ? 91 + 8.6 * Math.pow(klemm(y / 16), 1.15) : 91 - 1.2 * stufe(0, -5, y) - 7 * stufe(-7.5, -10.5, y);
  const w = 1 - ((y + 6.1) / 3.7) ** 2, b = w > 0 ? 88 + 12.2 * Math.sqrt(w) : -1e3; return Math.max(o, b) + (Math.abs(o - b) < 3 ? (3 - Math.abs(o - b)) ** 2 / 12 : 0);
};
// Halbe Breite auf der Höhe y an der Stelle z
export function halb(z, y) {
  const o = y >= 0 ? klemm(y / 15.6) : 0, zs = y >= 0 ? 91 + 8.6 * Math.pow(klemm(y / 16), 1.15) : 91 - 1.2 * stufe(0, -5, y) - 7 * stufe(-7.5, -10.5, y);
  const lang = misch(74, 33, stufe(0, 1, o) * 0.55 + o * 0.45), t = klemm((zs - z) / lang), hoch = misch(1.85, 2.25, o), weg = misch(1.0, 0.56, o * o * 0.75 + o * 0.25);
  let b = B2 * Math.pow(1 - Math.pow(1 - t, hoch), weg);
  if (y < 0) { const tief = klemm(-y / 10.5), kimm = klemm((tief - 0.62) / 0.38), v = 1 - stufe(30, 88, z); b *= misch(1 - 0.45 * tief ** 1.5, 1, v); b *= Math.sqrt(Math.max(0, 1 - kimm * kimm * 0.985)) * misch(1, 0.97, kimm); }
  if (z < -52) { const h = klemm((-52 - z) / 46), n = y < 0 ? klemm(-y / 10.5) : 0; b *= 1 - 0.1 * h * h - 0.88 * n * stufe(0, 1, h) ** 0.8; }
  const w = 1 - ((y + 6.1) / 3.7) ** 2; // Wulst: Tropfen vor dem Steven, weich in den Rumpf gezogen
  if (w > 0 && z > 62) { const l = klemm((100.2 - 12.2 * (1 - Math.sqrt(w)) - z) / 12.2), k = 2.55 * Math.sqrt(w) * Math.sqrt(1 - (1 - l) ** 2) * stufe(62, 82, z); const d = 1.5; b = Math.max(b, k) + Math.max(0, d - Math.abs(b - k)) ** 2 / (4 * d) * klemm(Math.min(b, k)); }
  return b;
}
// Punkt auf der Bordwand: t = 0 Heck … 1 Steven, h = 0 Kiel … 1 Oberkante, aus = Abstand von der Haut
function wand(t, h, k, aus = 0) {
  const bug = klemm((t - 0.45) / 0.55), z0 = misch(HECK, 98, t), z45 = misch(HECK, 98, 0.45), w = stufe(0, 0.12, bug), v = 1 - (1 - bug) ** 1.9; let z = z0, y = 0, zs = 98;
  for (let i = 0; i < 4; i++) { y = misch(-10.4, kante(z), h); zs = steven(y); z = misch(z0, misch(z45, zs, v), w); } // Oberkante hängt von z ab und umgekehrt
  if (t >= 1) z = zs;
  return [k * (t >= 1 ? 0 : halb(z, y) + aus), y, z + (t >= 1 ? aus : 0)];
}
// Lage zu festem z suchen (fürs Aufsetzen von Schildern und Ankern)
const tZu = (z, h) => { let a = 0, b = 1; for (let i = 0; i < 26; i++) { const m = (a + b) / 2; wand(m, h, 1)[2] < z ? (a = m) : (b = m); } return (a + b) / 2; };

export function rumpfGeo(grob = false) {
  const s = new Satz(), n = grob ? 34 : 96, T = Array.from({ length: n + 1 }, (_, i) => { const u = i / n; return u < 0.35 ? u / 0.35 * 0.45 : 0.45 + 0.55 * (1 - (1 - (u - 0.35) / 0.65) ** 1.25); });
  const H = grob ? [0, 0.07, 0.16, 0.28, 0.4, 0.46, 0.7, 1] : Array.from({ length: 41 }, (_, j) => j / 40);
  // Beide Seiten in einem Zug um den Steven: unten scharfe Kante, oben rund
  const m = 2 * n, P = (i, j) => { const k = i <= n ? 1 : -1, t = T[i <= n ? i : m - i]; return wand(t, H[j], k); };
  s.haut((i, j) => P(m - i, j), m, H.length - 1, { stoff: HAUT, knick: 46 });
  s.haut((i, j) => { const p = wand(0, H[i], 1); return [p[0] * (j - 1), p[1], p[2]]; }, H.length - 1, 2, { stoff: HAUT, um: true }); // Spiegelheck
  // Deck, vorn eine Stufe tiefer als die Bordkante
  const z2 = Array.from({ length: 31 }, (_, i) => misch(HECK, 97, 1 - (1 - i / 30) ** 1.3));
  s.haut((i, j) => { const y = kante(z2[i]) - (z2[i] > 62 ? 1.1 : 0.05); return [(j ? 1 : -1) * Math.max(0, halb(z2[i], y) - 0.1), y, z2[i]]; }, 30, 1, { stoff: DECK });
  // Schanzkleid am Vorschiff: heller Kranz, nach innen geneigt
  const N = grob ? 24 : 84, t0 = tZu(56, 1);
  const rand = (u, y, ein) => { const a = 2 * u - 1, t = 1 - Math.abs(a) ** 1.25 * (1 - t0), p = wand(t, 1, Math.sign(a) || 1), w = stufe(56, 68, p[2]), l = Math.hypot(p[0], (p[2] - 76) * 1.1) || 1; return [p[0] * (1 - ein * 0.062 * w), p[1] + y * w, p[2] - ein * w * Math.max(0, (p[2] - 76) / l) * 1.0]; };
  s.haut((i, j) => rand(i / N, [0, 1.35, 2.75][j], [0.02, 0.62, 1.25][j]), N, 2, { stoff: HELL, knick: 50, um: true }); s.haut((i, j) => rand(i / N, [0, 2.75][j], [0.35, 1.5][j]), N, 1, { stoff: HELL });
  s.haut((i, j) => rand(i / N, [2.68, 2.86, 2.86, 2.68][j], [1.18, 1.2, 1.62, 1.6][j]), N, 3, { stoff: HELL, knick: 20, um: true });
  if (grob) return s.fertig();
  // Scheuerleiste an der Bordkante
  s.haut((i, j) => { const t = T[i <= n ? i : m - i], k = i <= n ? 1 : -1, p = wand(t, 1, k, [0.02, 0.2, 0.2, 0.02][j]); p[1] += [-0.34, -0.26, 0.02, 0.1][j]; return p; }, m, 3, { stoff: ['#222c32', 0.55, 0.1, 0], um: false, knick: 30 });
  s.spiegel(() => {
    // Teil flach auf die Bordwand setzen: eigene z-Achse zeigt nach außen
    const auf = (z, h) => {
      const t = tZu(z, h), a = wand(t, h, 1), b = wand(Math.min(1, t + 0.006), h, 1), d = wand(t, h - 0.05, 1), u = b.map((x, i) => x - a[i]), w = d.map((x, i) => x - a[i]); let q = [w[1] * u[2] - w[2] * u[1], w[2] * u[0] - w[0] * u[2], w[0] * u[1] - w[1] * u[0]]; const l = Math.hypot(...q); q = q.map((x) => x / l); if (q[0] < 0) q = q.map((x) => -x);
      const ry = Math.atan2(q[0], q[2]), rx = -Math.asin(q[1]), cx = Math.cos(rx), sx = Math.sin(rx), cy = Math.cos(ry), sy = Math.sin(ry);
      return (g, w2, dx, dy, dz, rz = 0) => { const y1 = dy * cx - dz * sx, z1 = dy * sx + dz * cx; g.rotateZ(rz); g.rotateX(rx); g.rotateY(ry); s.rein(g, w2, a[0] + dx * cy + z1 * sy, a[1] + y1, a[2] - dx * sy + z1 * cy); };
    };
    const scheibe = (r) => { const S = new Satz(); S.dreh(['#0b0f12', 0.9, 0, 0], [[r, 0], [0.001, 0.02]], 0, 0, 0, 'z', 20); return S.t[0]; };
    // Klüsen: ovale Löcher mit Wulst in der Bordkante
    for (const z of [58, 64, 70, 76, 81, 85.5, 89.5, 93, 95.8]) { const n = auf(z, 0.958), r = new TorusGeometry(0.4, 0.085, 8, 20); r.scale(1.4, 0.85, 1); n(r, ['#7c8a91', 0.45, 0.1, 0], 0, 0, 0.03); const g = scheibe(0.4); g.scale(1.4, 0.85, 1); n(g, ['#0b0f12', 0.9, 0, 0], 0, 0, 0.03); }
    // Ankertasche: Wulstring, Schatten im Rohr, Stockanker mit zwei Flunken
    { const n = auf(88.2, 0.8), EIS = ['#4a545a', 0.62, 0.25, 4], ring = new TorusGeometry(1.12, 0.3, 12, 30); ring.scale(1, 1.12, 1.5); n(ring, HAUT, 0, 0, 0.12); n(scheibe(1), ['#0b0f12', 0.9, 0, 0], 0, 0, 0.2);
      const K = (b2, h2, l2, r) => { const X = new Satz(); X.box(EIS, 0, 0, 0, b2, h2, l2, r); return X.t[0]; };
      n(K(0.42, 1.9, 0.42, 0.1), EIS, 0, 0.25, 0.42); n(K(1.9, 0.62, 0.72, 0.16), EIS, 0, -0.85, 0.55); for (const k of [-1, 1]) { n(K(0.5, 1.75, 0.3, 0.12), EIS, k * 0.86, 0.02, 0.62, k * -0.16); n(K(0.34, 0.5, 0.26, 0.1), EIS, k * 0.7, 0.98, 0.62, k * 0.3); } }
  });
  // Name am Bug, Reederei mittschiffs, Tiefgangsmarken
  const flicken = (k, feld, z0, z1, h0, h1, n2, w2 = SCHILD) => s.haut((i, j) => { const h = misch(h0, h1, j / 4); return wand(tZu(misch(z0, z1, i / n2), h), h, k, 0.03); }, n2, 4, { stoff: w2, feld, uv: (i, j) => [k > 0 ? 1 - i / n2 : i / n2, j / 4], um: k > 0, knick: 60 });
  for (const k of [-1, 1]) { flicken(k, 'schiffsname', 66, 84.5, 0.895, 0.955, 18); flicken(k, 'reederei', -34, 34, 0.56, 0.93, 8); }
  for (const k of [-1, 1]) s.haut((i, j) => { const h = misch(0.44, 0.66, i / 4), p = wand(0.9995, h, k); return [k * (0.05 + halb(p[2] - 0.9 - j * 0.75, p[1])), p[1], p[2] - 0.9 - j * 0.75]; }, 4, 1, { stoff: SCHILD, feld: 'tiefgang', uv: (i, j) => [k > 0 ? 1 - j : j, i / 4], um: k < 0, knick: 60 });
  return s.fertig();
}

/* ---------- Container ---------- */
const C = { b: 2.438, h: 2.896, l: 12.192 }; const LUFT = 0.075;
const CW = ['#ffffff', 0.56, 0.02, 2], CR = ['#ffffff', 0.5, 0.02, 2.4];
// Farbe kommt über die Instanz; tueren = Stirnseite +z als zweiflügelige Tür, sonst Sickenwand
export function containerGeo({ stirn = 'sicken', offen = false, fern = false } = {}) {
  const s = new Satz(), X = C.b / 2, Y = C.h, Z = C.l / 2, r = 0.07;
  // Seiten, Dach, Rückwand glatt, die Sicken rechnet der Stoff
  s.flaeche(CW, [X - 0.03, 0.1, Z - 0.1], [X - 0.03, 0.1, -Z + 0.1], [X - 0.03, Y - 0.1, -Z + 0.1], [X - 0.03, Y - 0.1, Z - 0.1]).flaeche(CW, [-X + 0.03, 0.1, -Z + 0.1], [-X + 0.03, 0.1, Z - 0.1], [-X + 0.03, Y - 0.1, Z - 0.1], [-X + 0.03, Y - 0.1, -Z + 0.1]);
  s.flaeche(CR, [-X, Y - 0.03, Z], [X, Y - 0.03, Z], [X, Y - 0.03, -Z], [-X, Y - 0.03, -Z]).flaeche(CW, [X, 0, -Z + 0.04], [-X, 0, -Z + 0.04], [-X, Y, -Z + 0.04], [X, Y, -Z + 0.04]).flaeche(CR, [-X, 0.02, -Z], [X, 0.02, -Z], [X, 0.02, Z], [-X, 0.02, Z]);
  if (fern) { s.flaeche(CW, [-X, 0, Z - 0.02], [X, 0, Z - 0.02], [X, Y, Z - 0.02], [-X, Y, Z - 0.02]); if (fern === 'mittel') for (const k of [-1, 1]) { for (const z of [-1, 1]) s.box(CR, k * (X - r), Y / 2, z * (Z - r), r * 2, Y, r * 2); for (const y of [0.08, Y - 0.07]) s.box(CR, k * (X - 0.04), y, 0, 0.08, 0.13, 2 * Z - 0.3); } return s.fertig(); }
  for (const k of [-1, 1]) { for (const z of [-1, 1]) { s.box(CR, k * (X - r), Y / 2, z * (Z - r), r * 2, Y, r * 2, 0.012); for (const y of [0.06, Y - 0.06]) s.box(['#b9bdbb', 0.6, 0.1, 2.4], k * (X - 0.085), y, z * (Z - 0.085), 0.185, 0.125, 0.185, 0.012); } for (const y of [0.08, Y - 0.07]) s.box(CR, k * (X - 0.04), y, 0, 0.08, 0.13, 2 * Z - 0.3); }
  for (const y of [0.08, Y - 0.07]) for (const z of [-1, 1]) s.box(CR, 0, y, z * (Z - 0.05), 2 * X - 0.3, 0.14, 0.09, 0.01);
  if (stirn === 'sicken') { const lage = [], w = 8; for (let i = 0; i < w; i++) for (const [a, d] of [[0, 0], [0.24, 0], [0.38, 1], [0.76, 1], [0.9, 0]]) lage.push([(i + a) / w, d]); lage.push([1, 0]); s.haut((i, j) => [misch(-X + 0.13, X - 0.13, lage[i][0]), j ? Y - 0.13 : 0.14, Z - 0.03 - lage[i][1] * 0.045], lage.length - 1, 1, { stoff: CR, knick: 14 }); }
  else if (!offen) for (const k of [-1, 1]) tuerfluegel(s, k);
  return s.fertig();
}
// Ein Türflügel, Angel außen bei x = k·(X − 0.1), geschlossen in der Ebene z = Z
function tuerfluegel(s, k, ox = 0, oz = C.l / 2 - 0.03) {
  const X = C.b / 2, Y = C.h, mx = k * (X - 0.12) / 2 + ox, b = X - 0.13;
  s.box(CR, mx, Y / 2, oz, b, Y - 0.3, 0.05, 0.012); for (const y of [0.42, 0.95, 1.48, 2.01, 2.5]) s.box(CR, mx, y, oz + 0.032, b - 0.12, 0.2, 0.03, 0.012);
  for (const t of [0.24, 0.72]) { const x = k * (X - 0.12) * t + ox; s.rolle(['#c6cbca', 0.4, 0.5, 0], x, Y / 2, oz + 0.085, 0.021, Y - 0.16, 'y', 8); for (const y of [0.2, 0.75, 1.4, 2.1, Y - 0.2]) s.box(['#aab0b0', 0.5, 0.3, 0], x, y, oz + 0.075, 0.13, 0.08, 0.06, 0.008); s.box(['#c6cbca', 0.4, 0.5, 0], x - k * 0.17, 1.12, oz + 0.1, 0.42, 0.035, 0.03, 0.006); }
  for (const y of [0.35, 1.05, 1.8, Y - 0.35]) s.box(['#aab0b0', 0.5, 0.3, 0], k * (X - 0.13) + ox, y, oz + 0.03, 0.12, 0.16, 0.07, 0.01); s.box(['#20282c', 0.8, 0, 0], 0.012 * k + ox, Y / 2, oz + 0.02, 0.022, Y - 0.32, 0.05);
}
export const fluegelGeo = (k) => { const s = new Satz(); tuerfluegel(s, k, -k * (C.b / 2 - 0.12), 0); return s.fertig(); };
export const CONTAINER = C;
// Innenraum des offenen Teal-Containers: Holzboden, helle Sickenwände, Licht unter dem Dach
function innenGeo() {
  const s = new Satz(), X = C.b / 2 - 0.09, Y = C.h, Z = C.l / 2, I = ['#c3cccb', 0.62, 0, 2], H = ['#8d6d4c', 0.8, 0, 4];
  s.flaeche(I, [-X, 0.16, Z - 0.05], [-X, 0.16, -Z + 0.1], [-X, Y - 0.14, -Z + 0.1], [-X, Y - 0.14, Z - 0.05]).flaeche(I, [X, 0.16, -Z + 0.1], [X, 0.16, Z - 0.05], [X, Y - 0.14, Z - 0.05], [X, Y - 0.14, -Z + 0.1]).flaeche(I, [-X, 0.16, -Z + 0.1], [X, 0.16, -Z + 0.1], [X, Y - 0.14, -Z + 0.1], [-X, Y - 0.14, -Z + 0.1]).flaeche(I, [X, Y - 0.14, Z - 0.05], [-X, Y - 0.14, Z - 0.05], [-X, Y - 0.14, -Z + 0.1], [X, Y - 0.14, -Z + 0.1]);
  for (let i = 0; i < 8; i++) s.box(H, -X + 0.14 + i * (2 * X) / 8, 0.155, 0, (2 * X) / 8 - 0.012, 0.05, 2 * Z - 0.2, 0.006); return s.fertig();
}

/* ---------- Aufbauten ---------- */
function decksGeo(grob) {
  const s = new Satz(), D = 11.2;
  // Lukendeckel und Laschbrücken zwischen den Reihen
  for (let i = 0; i < REIHEN; i++) { const z = reiheZ(i); s.box(['#59646a', 0.7, 0.05, 4], 0, D + 0.75, z, 30, 1.5, 12.4, 0.05); }
  const g = ['#7d888b', 0.55, 0.15, 0];
  for (let i = 0; i <= REIHEN; i++) { const z = reiheZ(0) + 7.05 - i * TAKT, hoch = 6.2; if (i === 0 || i === REIHEN) { /* vorn und hinten freistehend */ } for (let k = -6; k <= 6; k += grob ? 6 : 1) s.box(g, k * 2.51 + (k < 0 ? -0.0 : 0), D + hoch / 2, z, 0.14, hoch, 0.22); if (!grob) { for (const y of [1.5, 4.4, hoch]) s.box(g, 0, D + y, z, 31.2, 0.12, 0.62); for (const y of [2.5, 5.4, 7.2]) s.box(g, 0, D + y, z + 0.3, 31.2, 0.045, 0.045); } }
  if (grob) { s.box(WEISS, 0, 25, -76, 28, 27, 11).box(GLAS, 0, 36, -70.4, 26, 1.6, 0.3); return s.fertig(); }
  // Laschstangen über Kreuz an der vordersten Reihe
  { const z = reiheZ(0) + 6.5, st = ['#9aa3a5', 0.45, 0.5, 0]; for (let k = -6; k <= 6; k++) { const x = k * (C.b + LUFT), y0 = D + 1.6; s.strebe(st, [x - 1.05, y0, z + 0.3], [x + 1.05, y0 + C.h + 0.05, z - 0.28], 0.045, 5).strebe(st, [x + 1.05, y0, z + 0.34], [x - 1.05, y0 + C.h + 0.05, z - 0.24], 0.045, 5); } }
  /* Deckshaus mit Brücke */
  { const z = -76, h0 = D; for (let i = 0; i < 7; i++) { const y = h0 + i * 2.85, b = i < 5 ? 27 : 24; s.box(WEISS, 0, y + 1.36, z, b, 2.72, 11.5, 0.06); s.box(HELL, 0, y + 2.78, z, b + 1.6, 0.12, 13, 0.03); for (let k = 0; k < 11; k++) { const x = (k - 5) * b / 11.8; s.box(['#b9bcb9', 0.5, 0.1, 0], x, y + 1.6, z + 5.76, 1.02, 1.0, 0.05, 0.02).box(GLAS, x, y + 1.6, z + 5.79, 0.84, 0.82, 0.05, 0.02); } for (const k of [-1, 1]) for (let q = 0; q < 4; q++) s.box(GLAS, k * (b / 2 + 0.01), y + 1.6, z - 3.9 + q * 2.6, 0.05, 0.82, 0.84); for (const k of [-1, 1]) s.strebe(g, [k * (b / 2 + 0.7), y + 3.9, z - 6.4], [k * (b / 2 + 0.7), y + 3.9, z + 6.4], 0.05); s.strebe(g, [-b / 2 - 0.7, y + 3.9, z + 6.4], [b / 2 + 0.7, y + 3.9, z + 6.4], 0.05); }
    const y = h0 + 7 * 2.85; s.box(WEISS, 0, y + 0.55, z + 1, 32.4, 1.1, 5.4, 0.1).box(HELL, 0, y + 3.12, z + 1, 33, 0.24, 6.2, 0.08); s.box(['#263138', 0.4, 0.1, 0], 0, y + 2.05, z + 1, 31.8, 1.9, 4.8, 0.05); for (let k = 0; k < 24; k++) { const x = (k - 11.5) * 1.32; s.flaeche(['#ffffff', 0.06, 0.05, 0], [x - 0.58, y + 1.15, z + 3.62], [x + 0.58, y + 1.15, z + 3.62], [x + 0.58, y + 2.95, z + 3.98], [x - 0.58, y + 2.95, z + 3.98]); s.strebe(WEISS, [x + 0.66, y + 1.1, z + 3.64], [x + 0.66, y + 3.0, z + 4.0], 0.12); }
    // Schornstein im Akzent, Radarmast, Satellitenkuppeln, Freifallboot
    s.box([TEAL, 0.42, 0, 4], 0, y + 3.2, z - 11, 8, 13, 6.4, 0.5).box(DUNKEL, 0, y + 9.9, z - 11, 7.2, 0.7, 5.6, 0.2); for (const [a, b] of [[-1.8, 1], [0, -0.6], [1.7, 0.9]]) s.rolle(DUNKEL, a, y + 10.9, z - 11 + b, 0.5, 2.2, 'y', 14);
    s.box(WEISS, 0, y + 6.2, z, 1.0, 6, 1.0, 0.1); for (const [h, b] of [[4.6, 3], [6.4, 4.4], [8.2, 2.4]]) s.box(WEISS, 0, y + h, z + 0.2, b, 0.16, 0.7, 0.04); s.box(WEISS, 0, y + 7.0, z + 0.6, 3.6, 0.26, 0.3, 0.08).box(WEISS, 0, y + 5.1, z + 0.6, 2.4, 0.22, 0.26, 0.08); s.strebe(STAHL, [0, y + 9, z], [0, y + 13, z], 0.1, 6); for (const k of [-1, 1]) { s.ei(WEISS, k * 9, y + 4.4, z - 0.4, 1.2, 1.25, 1.2, 18); s.rolle(WEISS, k * 9, y + 3.4, z - 0.4, 0.5, 0.8, 'y', 12); s.strebe(STAHL, [k * 13, y + 3.2, z], [k * 13, y + 7, z], 0.07, 5); }
  }
  /* Vormast und Back: weißer Mast mit Tritten, Plattformen, Lichtern, Stagen */
  { const z = 87.5, y = 14.6; s.dreh(WEISS, [[0.85, 0], [0.62, 1.2], [0.5, 8], [0.36, 17.5]], 0, y, z, 'y', 18); s.dreh(WEISS, [[0.16, 0], [0.09, 4.6]], 0, y + 17.4, z, 'y', 10);
    for (const [h, b] of [[9.4, 1.5], [14.2, 2.0], [17.3, 1.3]]) { s.box(WEISS, 0, y + h, z + 0.25, b * 2, 0.12, 1.5, 0.03); for (const k of [-1, 1]) { s.strebe(WEISS, [k * b, y + h, z + 0.95], [k * b, y + h + 1.0, z + 0.95], 0.05).strebe(WEISS, [k * b, y + h, z - 0.4], [k * b, y + h + 1.0, z - 0.4], 0.05).strebe(WEISS, [k * b, y + h + 1, z - 0.4], [k * b, y + h + 1, z + 0.95], 0.045); s.strebe(WEISS, [k * 0.3, y + h - 0.9, z + 0.2], [k * b * 0.9, y + h, z + 0.2], 0.08); } s.strebe(WEISS, [-b, y + h + 1, z + 0.95], [b, y + h + 1, z + 0.95], 0.045).strebe(WEISS, [-b, y + h + 0.5, z + 0.95], [b, y + h + 0.5, z + 0.95], 0.035); }
    for (let i = 0; i < 40; i++) s.box(STAHL, 0, y + 0.8 + i * 0.42, z + 0.72 - i * 0.006, 0.42, 0.035, 0.035); for (const k of [-1, 1]) s.strebe(STAHL, [k * 0.21, y + 0.4, z + 0.72], [k * 0.21, y + 17.5, z + 0.5], 0.04);
    for (const [h, x] of [[10.1, -0.9], [10.1, 0.9], [14.9, 0]]) { s.rolle(['#2c363c', 0.5, 0.2, 0], x, y + h, z + 0.8, 0.2, 0.42, 'y', 12); s.rolle(['#fff6e2', 0.2, 0, 0], x, y + h, z + 0.8, 0.205, 0.2, 'y', 12); } s.box(STAHL, 0, y + 19.6, z, 1.9, 0.07, 0.07).box(STAHL, 0, y + 20.6, z, 1.2, 0.06, 0.06); for (const k of [-1, 1]) s.rolle(STAHL, k * 0.9, y + 19.9, z, 0.05, 0.6, 'y', 6);
    for (const k of [-1, 1]) { s.strebe(STAHL, [0, y + 16.8, z], [k * 9.5, 15.2, 72], 0.05, 4); s.strebe(STAHL, [0, y + 16.8, z], [k * 2.6, 17.4, 95], 0.045, 4); }
    s.spiegel(() => { s.box(['#5e6b6e', 0.6, 0.2, 4], 4.4, 15.7, 80, 3.2, 1.5, 3.4, 0.15).rolle(['#7f8b8d', 0.5, 0.3, 0], 4.4, 16.0, 83, 0.9, 2.8, 'x', 20).rolle(['#7f8b8d', 0.5, 0.3, 0], 8.4, 15.8, 76, 0.8, 2.4, 'x', 18); for (const [px, pz] of [[7.6, 86], [10.6, 80], [12.4, 73]]) for (const d of [-0.45, 0.45]) s.rolle(DUNKEL, px, 15.6, pz + d, 0.26, 1.1, 'y', 14); s.rolle(WEISS, 11, 16.1, 66, 0.35, 1.6, 'y', 14).ei(WEISS, 11, 16.9, 66, 0.55, 0.35, 0.55, 14); });
    // Wellenbrecher vor der ersten Containerreihe
    s.haut((i, j) => { const x = (i / 12 - 0.5) * 29; return [x, 12.4 + j * 4.2, 63.6 - Math.abs(x) * 0.22 - j * 0.5]; }, 12, 1, { stoff: HELL, knick: 60 }); s.haut((i, j) => { const x = (i / 12 - 0.5) * 29; return [x, 12.4 + j * 4.2, 63.4 - Math.abs(x) * 0.22 - j * 0.5]; }, 12, 1, { stoff: HELL, um: true, knick: 60 }); }
  return s.fertig();
}

/* ---------- Ladung ---------- */
const REIHEN = 8, TAKT = 14.4, reiheZ = (i) => 52 - i * TAKT, SPALTEN = 13, LUKE = 11.2 + 1.5;
// Schornstein und Haus stehen bei −76; die achte Reihe endet davor bei −55
const TOENE = [['#d6d7d2', 5], ['#c4c8c6', 3], ['#8d9da6', 3], ['#5f727e', 2.4], ['#b3aa9d', 1.6], ['#a9b4b8', 2], ['#77685d', 0.7], ['#3f5058', 1]];
const wuerfeln = (r) => { let s = r() * TOENE.reduce((a, t) => a + t[1], 0); for (const [f, g] of TOENE) if ((s -= g) < 0) return f; return TOENE[0][0]; };
export const TEALBLOCK = { spalten: [4, 8], hoch: 6 }; // Mitte, eine Lage höher als die Nachbarn
export const KISTENPLATZ = [0, LUKE + 5 * (C.h + 0.02), reiheZ(0)]; // Boden des obersten mittleren Containers

/* schiff(): Gruppe zum Einhängen. B = Grundlage (schließt Nebel und Schleier an), grob = weit entfernt (Kapitel 0), tauch = Unterwasser-Uniforms aus seeluft.js,
   offen = mittlerer Teal-Container mit beweglichen Türen (userData.tuer(0 … 1)). */
export function schiff({ B = null, grob = false, tauch = null, offen = false } = {}) {
  const an = (m) => (B ? B.anschliessen(m) : m), g = new Group(), mat = an(stoff({ tauch })), matI = an(stoff({ tauch, instanzen: true }));
  const teil = (geo, m = mat) => { const n = new Mesh(geo, m); n.castShadow = n.receiveShadow = true; g.add(n); return n; };
  g.userData.rumpf = teil(rumpfGeo(grob)); teil(decksGeo(grob));
  const r = zufall(41), vorn = [], fern = [], f = new Color(), M = new Matrix4();
  for (let i = 0; i < REIHEN; i++) {
    const grund = i === 0 ? 5 : 5 + (r() > 0.5 ? 1 : 0);
    for (let k = 0; k < SPALTEN; k++) {
      const mitte = k >= TEALBLOCK.spalten[0] && k <= TEALBLOCK.spalten[1], rand = Math.min(k, SPALTEN - 1 - k), hoch = i === 0 ? (mitte ? 6 : rand === 0 ? 4 : 5) : grund - (rand === 0 && r() > 0.5 ? 1 : 0);
      for (let l = 0; l < hoch; l++) {
        const teal = i === 0 ? mitte && l > 2 : r() < 0.05, x = (k - (SPALTEN - 1) / 2) * (C.b + LUFT), y = LUKE + l * (C.h + 0.02);
        if (offen && i === 0 && k === 6 && l === 5) continue;
        const sicht = i === 0 || l === hoch - 1 || k === 0 || k === SPALTEN - 1 || l > hoch - 3; if (!sicht) continue;
        const e = { x, y, z: reiheZ(i) + (r() - 0.5) * 0.03, f: teal ? TEAL : wuerfeln(r), d: r() > 0.5, tuer: i === 0 && (teal ? true : r() > 0.45) }; (i === 0 && !grob ? vorn : fern).push(e);
      }
    }
  }
  const setzen = (liste, geo) => { if (!liste.length) return; const n = new InstancedMesh(geo, matI, liste.length); liste.forEach((e, i) => { M.makeRotationY(0).setPosition(e.x, e.y, e.z); n.setMatrixAt(i, M); f.set(e.f); if (e.f !== TEAL) f.offsetHSL(0, 0, (((i * 7919) % 13) / 13 - 0.5) * 0.06); n.setColorAt(i, f); }); n.castShadow = n.receiveShadow = true; n.frustumCulled = false; g.add(n); return n; };
  setzen(vorn.filter((e) => e.tuer), containerGeo({ stirn: 'tuer' })); setzen(vorn.filter((e) => !e.tuer), containerGeo()); g.userData.fern = setzen(fern, containerGeo({ fern: grob || 'mittel' }));
  if (offen) {
    const [x, y, z] = KISTENPLATZ, faerben = (geo) => { const a = geo.attributes.color, s = geo.attributes.stoff; f.set(TEAL); for (let i = 0; i < a.count; i++) if (s.getZ(i) > 1.5) a.setXYZ(i, a.getX(i) * f.r, a.getY(i) * f.g, a.getZ(i) * f.b); return geo; };
    teil(faerben(containerGeo({ stirn: 'tuer', offen: true }))).position.set(x, y, z); teil(innenGeo()).position.set(x, y, z); const fl = [-1, 1].map((k) => { const n = teil(faerben(fluegelGeo(k))); n.position.set(x + k * (C.b / 2 - 0.12), y, z + C.l / 2 - 0.03); return n; });
    g.userData.tuer = (auf) => fl.forEach((n, i) => { n.rotation.y = (i ? 1 : -1) * auf * PI * 0.72; });
  }
  g.userData.stoffe = [mat, matI]; return g;
}

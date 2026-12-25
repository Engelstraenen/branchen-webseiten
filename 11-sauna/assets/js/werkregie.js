/*
 * Drehbuch der Manufaktur: Aus einer Zahl q (Scrollstand) folgt das ganze Bild. Vor und zurück gleich, nichts läuft von selbst.
 */
import { GRUPPEN, LINIE, BUEHNE, EINS, LAGEN, gruppenlage, gekippt, ausgelegt, verpackt, planke, fugenlage, vorschub, dreh, mal, quat, kugelweg } from './werklagen.js?v=7';

const klemme = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const s = (q, a, b) => { const t = klemme((q - a) / (b - a)); return t * t * (3 - 2 * t); };
const linear = (q, a, b) => klemme((q - a) / (b - a));
const hub = (q, m, w) => { const t = Math.abs(q - m) / w; return t >= 1 ? 0 : (1 - t * t) ** 2; };
const mix = (a, b, t) => a.map((x, i) => x + (b[i] - x) * t);

/* Abschnitte: Name, Beginn, Ende. Der Text steht zwischen beiden Werten */
export const AKTE = [
  ['einstieg', 0, 0.75], ['zuschnitt', 1.05, 3.0], ['wand', 4.05, 4.85], ['schicht-1', 4.85, 5.65], ['schicht-2', 5.65, 6.45], ['schicht-3', 6.45, 7.25], ['schicht-4', 7.25, 8.05], ['schicht-5', 8.05, 8.85], ['alle', 8.85, 9.7],
  ['woche-1', 10.05, 11.45], ['woche-2', 11.45, 12.6], ['woche-3', 12.6, 14.9], ['woche-4', 14.9, 16.0], ['woche-5', 16.0, 17.7], ['woche-6', 17.7, 19.6],
  ['zukauf', 19.85, 20.65], ['zukauf-ofen', 20.65, 21.4], ['zukauf-glas', 21.4, 22.1], ['zukauf-fundament', 22.1, 22.85], ['schluss', 23.4, 24.3],
];
export const ENDE = 24.3;
/* Haltepunkte: wo ein Sprung landet und wo das Standbild entsteht. Bei den Wochen erst dort, wo alles liegt oder steht */
export const HALT = Object.fromEntries(AKTE.map(([n, a, b]) => [n, a + (b - a) * ({ schluss: 1, 'woche-1': 0.6, 'woche-2': 0.78, 'woche-3': 0.5, 'woche-4': 0.93, 'woche-5': 0.88, 'woche-6': 0.94 }[n] ?? 0.55)]));
const A = Object.fromEntries(AKTE.map(([n, a, b]) => [n, [a, b]]));
const in_ = (name, x) => A[name][0] + (A[name][1] - A[name][0]) * x;

/* ---------- Kamera: Ort, Blickpunkt (Bühnenmaße), Bildwinkel senkrecht, Verschiebung des Bildes in halben Breiten/Höhen ---------- */
const KAMERA = {
  quer: [
    [0, -5.05, 1.14, 9.52, -5.2, 0.9, 4.2, 40, 0.34, -0.04], [0.75, -4.95, 1.2, 9.3, -5.2, 0.88, 4.2, 40, 0.32, -0.04],
    [1.35, -2.75, 1.8, 3.0, -5.3, 0.98, 3.12, 37, 0.24, 0], [2.0, -2.8, 1.85, 2.7, -5.3, 0.96, 2.9, 38, 0.24, 0], [2.62, -2.55, 2.15, 3.9, -5.3, 0.86, 1.6, 50, 0.3, 0.04], [2.95, -2.5, 2.1, 4.0, -5.1, 0.86, 1.4, 50, 0.28, 0], [3.6, -3.4, 1.55, 4.6, -3.0, 0.75, 0.2, 34, 0.18, 0],
    [4.4, -3.55, 0.92, 4.2, -1.0, 0.37, 0.6, 14, 0.28, 0], [4.85, -3.3, 0.84, 4.3, -1.0, 0.36, 0.7, 12, 0.26, -0.08], [6.9, -2.95, 0.8, 4.4, -0.99, 0.36, 0.72, 13.5, 0.26, -0.13], [8.85, -2.35, 0.78, 4.5, -0.98, 0.36, 0.74, 14, 0.27, -0.14], [9.7, -2.9, 0.95, 4.4, -1.0, 0.36, 0.7, 14, 0.24, 0],
    [10.45, -3.2, 3.3, 6.2, 0, 0.55, 0.1, 35, 0.26, 0.06], [11.45, -2.2, 3.5, 6.6, 0, 0.75, 0, 35, 0.26, 0.05],
    [12.1, -0.5, 4.1, 7.0, 0.05, 0.3, -0.7, 44, 0.34, 0.12], [12.8, -0.3, 4.0, 7.2, 0.05, 0.4, -0.8, 45, 0.34, 0.16], [13.7, 0.6, 3.6, 7.6, 0.15, 0.6, -0.8, 45, 0.33, 0.2], [14.4, 1.0, 2.8, 7.2, 0, 0.75, -0.4, 40, 0.3, 0.08], [14.9, 0.9, 2.3, 6.2, 0, 0.85, -0.2, 36, 0.26, 0],
    [15.7, 0.5, 2.0, 4.9, -0.05, 0.86, -0.2, 36, 0.24, 0], [16.4, 1.4, 1.8, 5.8, 0, 0.98, 0.2, 34, 0.24, 0], [17.5, 0.85, 1.5, 5.1, -0.02, 0.98, 0.5, 34, 0.24, 0],
    [18.3, 0.5, 2.6, 7.4, 0.2, 0.75, 0.1, 40, 0.28, 0.04], [19.2, 0.3, 2.7, 6.7, 0.35, 0.55, -0.1, 41, 0.35, 0.14], [19.6, 0.3, 2.7, 6.7, 0.35, 0.55, -0.1, 41, 0.35, 0.14], [20.2, 0.1, 2.3, 8.4, 0.35, 0.95, 0.3, 43, 0.35, 0.12], [20.6, -0.1, 2.2, 8.2, 0.35, 0.92, 0.3, 43, 0.35, 0.12],
    [20.95, 0.5, 1.45, 5.5, 1.03, 0.6, 2.0, 30, 0.28, 0], [21.2, 0.6, 1.43, 5.4, 1.03, 0.6, 2.0, 30, 0.28, 0], [21.65, -1.0, 1.55, 5.7, -2.05, 1.02, 0.8, 34, 0.28, 0], [21.9, -0.8, 1.5, 5.6, -2.05, 1.02, 0.8, 34, 0.28, 0], [22.35, 2.75, 1.65, 3.75, 2.9, 0.35, -0.2, 40, 0.26, 0], [22.7, 2.9, 1.6, 3.65, 2.9, 0.35, -0.2, 40, 0.26, 0],
    [23.5, 0.95, 1.5, 6.0, 0, 0.98, 0.4, 32, 0.34, 0], [24.3, 0.75, 1.45, 5.7, 0, 0.98, 0.4, 32, 0.36, 0],
  ],
  hoch: [
    [0, -5.1, 1.2, 9.6, -5.26, 0.86, 4.2, 50, 0.12, -0.2], [0.75, -5.05, 1.26, 9.4, -5.24, 0.84, 4.2, 50, 0.1, -0.2],
    [1.35, -2.5, 1.9, 2.7, -5.3, 1.0, 3.42, 46, 0, 0.28], [2.0, -2.55, 2.0, 2.4, -5.3, 0.96, 3.25, 48, 0, 0.28], [2.62, -2.9, 2.6, 4.3, -5.3, 0.85, 0.15, 54, 0, 0.27], [2.95, -2.8, 2.6, 4.4, -5.25, 0.85, 0.1, 54, 0, 0.27], [3.45, -3.2, 1.75, 2.5, -3.75, 1.0, -0.8, 48, 0, 0.02], [3.8, -2.9, 1.3, 2.7, -1.75, 0.62, -0.3, 47, 0, 0.05], [4.15, -3.2, 1.0, 3.7, -1.1, 0.42, 0.15, 36, 0, 0.18],
    [4.4, -3.55, 0.92, 4.2, -1.0, 0.36, 0.6, 24, 0, 0.28], [4.85, -3.3, 0.84, 4.3, -1.0, 0.34, 0.7, 22, 0, 0.28], [6.9, -2.95, 0.8, 4.4, -0.99, 0.32, 0.72, 25, 0, 0.27], [8.4, -2.45, 0.78, 4.5, -0.94, 0.31, 0.74, 31, 0, 0.26], [8.85, -2.35, 0.78, 4.5, -0.94, 0.31, 0.74, 32, 0, 0.26], [9.7, -2.9, 0.95, 4.4, -1.0, 0.36, 0.7, 25, 0, 0.28],
    [10.45, -2.0, 3.7, 7.6, -0.1, 0.55, 0.3, 50, 0, 0.28], [11.45, -0.6, 3.75, 8.0, 0, 0.75, 0, 47, 0, 0.28],
    [12.1, 0.9, 3.75, 9.7, 0.03, 0.1, -0.9, 61, 0, 0.27], [12.8, 0.7, 3.75, 10.8, 0.03, 0.3, -0.7, 66, 0, 0.27], [13.7, 0.6, 3.75, 11.0, 0.05, 0.4, -0.5, 66, 0, 0.26], [14.9, 1.3, 2.7, 7.8, 0, 0.8, -0.2, 46, 0, 0.26],
    [15.7, 0.45, 2.1, 5.5, -0.05, 0.8, -0.3, 51, 0, 0.26], [16.4, 1.4, 1.9, 7.2, 0, 0.95, 0.2, 46, 0, 0.26], [17.5, 0.85, 1.55, 6.3, -0.02, 0.95, 0.5, 46.5, 0, 0.26],
    [18.3, 1.6, 3.0, 8.8, 0.3, 0.65, 0.1, 54, 0, 0.26], [19.2, 1.6, 3.3, 8.8, 0.62, 0.45, -0.1, 54, 0, 0.26], [19.6, 1.6, 3.3, 8.8, 0.62, 0.45, -0.1, 54, 0, 0.26], [20.3, -0.7, 2.6, 10.6, -0.62, 0.9, 0.3, 57, 0, 0.26], [20.64, -0.7, 2.55, 10.4, -0.62, 0.9, 0.3, 57, 0, 0.26],
    [20.95, 0.6, 1.5, 6.1, 1.06, 0.52, 2.0, 40, 0, 0.26], [21.2, 0.7, 1.48, 6.0, 1.06, 0.52, 2.0, 40, 0, 0.26], [21.65, -1.1, 1.6, 6.9, -2.05, 1.0, 0.8, 44, 0, 0.26], [21.9, -0.9, 1.55, 6.8, -2.05, 1.0, 0.8, 44, 0, 0.26], [22.35, 2.4, 1.9, 6.2, 2.9, 0.3, -0.2, 50, 0, 0.26], [22.7, 2.5, 1.85, 6.1, 2.9, 0.3, -0.2, 50, 0, 0.26],
    [23.5, 0.95, 1.5, 7.6, 0, 0.98, 0.4, 43, 0, 0.27], [24.3, 0.75, 1.45, 7.1, 0, 0.98, 0.4, 44, 0, 0.27],
  ],
};
/* glatter Verlauf ohne Überschwingen (Fritsch-Carlson) */
function verlauf(liste) {
  const n = liste.length, m = liste[0].length - 1, t = liste.map((x) => x[0]), st = Array.from({ length: n }, () => new Array(m).fill(0));
  for (let k = 0; k < m; k++) { const d = t.slice(1).map((x, i) => (liste[i + 1][k + 1] - liste[i][k + 1]) / (x - t[i])); for (let i = 1; i < n - 1; i++) st[i][k] = d[i - 1] * d[i] <= 0 ? 0 : (3 * (t[i + 1] - t[i - 1])) / ((2 * t[i + 1] - t[i] - t[i - 1]) / d[i - 1] + (t[i + 1] + t[i] - 2 * t[i - 1]) / d[i]); }
  return (q) => {
    if (q <= t[0]) return liste[0].slice(1); if (q >= t[n - 1]) return liste[n - 1].slice(1); let i = 0; while (q > t[i + 1]) i++;
    const h = t[i + 1] - t[i], x = (q - t[i]) / h, a = (1 + 2 * x) * (1 - x) ** 2, b = x * (1 - x) ** 2 * h, c = x * x * (3 - 2 * x), d = x * x * (x - 1) * h;
    return Array.from({ length: m }, (_, k) => a * liste[i][k + 1] + b * st[i][k] + c * liste[i + 1][k + 1] + d * st[i + 1][k]);
  };
}
const FAHRT = { quer: verlauf(KAMERA.quer), hoch: verlauf(KAMERA.hoch) };

/* ---------- Schatten auf dem Boden je Bauzustand ---------- */
const BODEN = [[0, 'leer'], [3.9, 'leer'], [4.45, 'G'], [4.85, 'G'], [7.7, 'E'], [9.25, 'E'], [9.7, 'G'], [10.1, 'G'], [10.45, 'leer'], [11.5, 'leer'], [12.2, 'A'], [12.95, 'A'], [13.5, 'T'], [14.25, 'T'], [14.75, 'W'], [16.1, 'W'], [16.9, 'Z'], [17.95, 'Z'], [19.25, 'P'], [19.7, 'P'], [20.45, 'X'], [22.85, 'X'], [23.35, 'Z']];
function bodenBei(q) { let i = 0; while (i < BODEN.length - 1 && q >= BODEN[i + 1][0]) i++; if (i === BODEN.length - 1) return [[BODEN[i][1], 1]]; const [a, n] = BODEN[i], [b, m] = BODEN[i + 1], t = s(q, a, b); return n === m || t <= 0 ? [[n, 1]] : [[n, 1 - t], [m, t]]; }

/* ---------- Säge ---------- */
const SCHNITT = [1.62, 1.98, 2.28, 2.52], RAST = 0.06, ANTRITT = 1.12;
function vorBei(q) {
  if (q <= ANTRITT) return 0; let v = 0, a = ANTRITT;
  for (let i = 0; i < 4; i++) { const z = vorschub(i), e = SCHNITT[i] - RAST; if (q < e) return v + (z - v) * s(q, a, e); v = z; a = SCHNITT[i] + RAST; if (q < a) return v; }
  return v + 0.22 * s(q, a, a + 0.12);
}
/* ---------- Schichten der Wand ---------- */
const SPALT = [0.17, 0.185, 0.13, 0.135], SUMME = 0.62;
const spaltBei = (q) => SPALT.map((_, k) => s(q, in_(`schicht-${k + 1}`, -0.12), in_(`schicht-${k + 1}`, 0.5)) * (1 - s(q, 9.22, 9.7)));

/* ---------- Bauteile ---------- */
/* Woche 3: [Beginn, Abstand der Bretter, Anzahl]. Die rechte Wand bleibt bis nach dem Haltepunkt offen, damit man die Dämmung sieht */
const VOR3 = { aussen: [0.02, 0.125, 15], staender: [0.165, 0.06, 7], daemm: [0.235, 0.055, 4], folie: [0.305, 0, 1], alutape: [0.35, 0, 1], latte: [0.365, 0.05, 5], inner: [0.565, 0.13, 15] };
const SPAET = { folie: 0.555, alutape: 0.59, latte: 0.6, inner: 0.635 }, DECK = { aussen: 0.36, staender: 0.4, daemm: 0.4, folie: 0.745, alutape: 0.745, latte: 0.745 }, DECKR = { aussen: 0.35, staender: 0.665, daemm: 0.665, folie: 0.82, alutape: 0.82, latte: 0.82 };
const W3 = A['woche-3'], W4 = A['woche-4'], W5 = A['woche-5'], W6 = A['woche-6'];
const u3 = (x) => W3[0] + (W3[1] - W3[0]) * x, u4 = (x) => W4[0] + (W4[1] - W4[0]) * x, u5 = (x) => W5[0] + (W5[1] - W5[0]) * x, u6 = (x) => W6[0] + (W6[1] - W6[0]) * x;
/* Verpacken und wieder aufbauen: Zeitfenster je Baugruppe */
const PACKEN = { steine: [0.03, 0.17], tuer: [0.05, 0.3], glas: [0.05, 0.3], front: [0.05, 0.3], klein: [0.12, 0.26], ofen: [0.17, 0.36], gitter: [0.17, 0.36], decke: [0.1, 0.84], relief: [0.27, 0.92], einzel: [0.52, 0.72], bankO: [0.33, 0.5], bankL: [0.4, 0.62], bankU: [0.42, 0.58], links: [0.44, 0.6], hinten: [0.5, 0.66], rechts: [0.56, 0.72], sockel: [0.62, 0.78] };
const AUF = { sockel: [0, 0.3], rechts: [0.05, 0.4], hinten: [0.1, 0.45], links: [0.15, 0.5], bankU: [0.25, 0.55], bankL: [0.28, 0.58], bankO: [0.32, 0.62], einzel: [0.3, 0.66], relief: [0.38, 0.7], klein: [0.4, 0.7], decke: [0, 0.8], front: [0.45, 0.82], glas: [0.45, 0.92], tuer: [0.45, 0.95], ofen: [0.35, 0.85], gitter: [0.35, 0.75], steine: [0.35, 0.85] };
/* Beim Packen stehen die Paletten neben der Kabine, danach rücken sie zusammen */
const PALETTE = { links: 1, hinten: 1, rechts: 1, sockel: 1, decke: 1, relief: 1, bankO: 2, bankU: 2, bankL: 2, einzel: 2, front: 3, glas: 3, tuer: 3, ofen: 4, gitter: 4, steine: 4, klein: 4 }, ABSTAND = [0, [-1.25, 0, 0], [1.1, 0, 0.35], [0.45, 0, -0.75], [0, 0, 0.55]];
const X0 = 19.65, X1 = 20.5, Z0 = 22.85, Z1 = 23.4;
const rueck = (n, q) => ABSTAND[n].map((x) => x * (1 - s(q, u6(0.78), u6(0.93))));

/* Alles, was fliegt, wird gehoben, über das Ziel gefahren und von oben abgesetzt */
function kran(a, b, t, h) {
  const oben = Math.max(a.p[1], b.p[1]) + h, u = s(t, 0.12, 0.7), y = t < 0.4 ? a.p[1] + (oben - a.p[1]) * s(t, 0, 0.4) : b.p[1] + (oben - b.p[1]) * (1 - s(t, 0.55, 1));
  return { p: [a.p[0] + (b.p[0] - a.p[0]) * u, y, a.p[2] + (b.p[2] - a.p[2]) * u], q: kugelweg(a.q, b.q, s(t, 0.12, 0.66)) };
}
/* Bis wann (Anteil an Woche 6) die nächste Lage auf dem Stapel fehlt */
const DRAUF = { links: 0.66, hinten: 0.72, rechts: 0.78, sockel: 0.84, decke: 0.92, bankO: 0.72, bankU: 0.72 };
const HOEHE = { decke: 1.75, relief: 1.2, links: 1.15, hinten: 1.15, rechts: 1.15, front: 0.2, glas: 0.2, tuer: 0.2, sockel: 0.35 };
function gruppeBei(g, q, t) {   // t: Bauteil mit eigenem Platz im Bündel
  const zu = (L) => (t?.pack != null ? { p: L === 'P' ? verpackt(t.pack, t.achse).p : t.c, q: L === 'P' ? verpackt(t.pack, t.achse).q : EINS } : gruppenlage(L, g)), h = HOEHE[g] ?? 0.7;
  if (q >= Z0) return { G: kran(zu('X'), zu('Z'), s(q, Z0, Z1), 0.1), a: 'X', b: 'Z', t: s(q, Z0, Z1), f: 0 };
  if (q >= X0) { const [a, b] = AUF[g], e = linear(q, X0 + (X1 - X0) * a, X0 + (X1 - X0) * b); return { G: kran(zu('P'), zu('X'), e, h), a: 'P', b: 'X', t: s(e, 0, 1), f: Math.sin(Math.PI * e) }; }
  if (q > W6[0]) { const [a, b] = PACKEN[g], e = linear(q, u6(a), u6(b)), P = zu('P'), r = rueck(PALETTE[g], q); return { G: kran(zu('Z'), { p: P.p.map((x, i) => x + r[i]), q: P.q }, e, h), a: 'Z', b: 'P', t: s(e, 0, 1), f: Math.sin(Math.PI * e) }; }
  return { G: zu('Z'), a: 'W', b: 'Z', t: s(q, u5(0.25), u5(0.6)), f: 0 };
}

export function regisseur(werk) {
  const { meta, lage, ab } = werk, B = meta.bauteile, off = (satz, z) => (meta.tafelab[satz]?.[z] ?? -1e7 + ab[satz]) - ab[satz];
  const O = Object.fromEntries(['kabine', 'planke', 'saege'].map((k) => [k, Object.fromEntries(['A', 'T', 'W', 'Z', 'Zw', 'P', 'X', 'S', 'S2', 'G', 'E'].map((z) => [z, off(k, z)]))]));
  const setze = (i, p, q, { gr = 1, a, b = a, t = 0, f = 0, w = -1e7, ws = 0, schnitt = -99, hitze = 0 }) => { lage.set([p[0], p[1], p[2], gr, q[0], q[1], q[2], q[3], a, b, t, f, w, ws, schnitt, hitze], i * 16); };
  const weg = (i) => { lage[i * 16 + 3] = 0; };
  const AL = B.map((t) => (t.sorte ? ausgelegt(t.sorte, t.n, t.achse, t.flach) : null)), r = B.map((t) => (t.pack != null ? [0, 0, 0] : GRUPPEN[t.g] ? t.c.map((x, i) => x - GRUPPEN[t.g][i]) : null));
  const an = (i, G) => { const v = dreh(G.q, r[i]); return { p: G.p.map((x, k) => x + v[k]), q: G.q }; };
  const ablauf = B.map((t, i) => (t.sorte ? { aussen: 0, inner: 0.18, holz: 0.36, latte: 0.5, espe: 0.58 }[t.sorte] + (t.n / { aussen: 45, inner: 45, holz: 21, latte: 15, espe: 13 }[t.sorte]) * 0.2 : 0));

  function kabine(i, t, q) {
    const g = t.g, o = O.kabine, warm = heiz(q), sorte = !!t.sorte;
    if (q < A['woche-2'][0] - 0.05) return weg(i);
    // Hilfsteile kommen von oben und gehen nach oben
    if (['boecke', 'lager', 'palette1', 'palette2', 'palette3', 'palette4', 'platte', 'halter'].includes(g)) {
      let e = 0, z = 'P', dy = 0.5, dx = [0, 0, 0];
      if (g === 'lager') { e = s(q, 11.45, 11.6) * (1 - s(q, u4(0.62), u4(0.78))); z = 'A'; }
      else if (g === 'boecke') { e = s(q, u3(0), u3(0.05)) * (1 - s(q, u3(0.93), u3(1))); z = 'T'; }
      else if (g === 'platte' || g === 'halter') { e = s(q, X0 + 0.45, X1) * (1 - s(q, Z0 + 0.1, Z1)); z = 'X'; }
      else { const gu = t.name === 'gurt'; dx = rueck(+g.slice(7), q); e = (gu ? s(q, u6(0.86), u6(0.92)) : s(q, u6(0.0), u6(0.05))) * (1 - (gu ? s(q, X0 - 0.03, X0 + 0.04) : s(q, X0 + 0.32, X0 + 0.5))); if (gu) dy = 0.1; }
      if (e <= 0) return weg(i); return setze(i, [t.c[0] + dx[0], t.c[1] + (1 - e) * dy, t.c[2] + dx[2]], EINS, { gr: 0.3 + 0.7 * e, a: o[z], f: Math.max(1 - e, g === 'lager' ? 0.85 * Math.max(1 - s(q, 11.95, 12.3), s(q, u3(0), u3(0.3))) : g === 'boecke' ? 0.8 * Math.max(1 - s(q, u3(0.08), u3(0.2)), s(q, u3(0.8), u3(0.88))) : t.name === 'palette' ? 0.85 * Math.max(1 - s(q, u6(0.62), u6(0.8)), s(q, X0, X0 + 0.15)) : 0) });
    }
    // Woche 2: aus der Säge auf die Lagerhölzer
    const aufA = () => { const z = AL[i], e = linear(q, 11.48 + ablauf[i] * 0.7, 11.48 + ablauf[i] * 0.7 + 0.14); return { ...kran({ p: [-4.4, 1.05 + (t.n % 5) * 0.03, -0.2 + (t.n % 3) * 0.2], q: mal(quat(0, 1, 0, 0.5), z.q) }, z, e, 0.45), e }; };
    const element = g === 'links' || g === 'rechts' || g === 'hinten', bank = g.startsWith('bank');
    if (q < W3[0]) { if (!sorte) return weg(i); const z = aufA(); return z.e <= 0 ? weg(i) : setze(i, z.p, z.q, { gr: Math.min(1, z.e * 6), a: o.A, f: Math.max(1 - s(z.e, 0.75, 1), 0.85 * (1 - s(q, 12.12, 12.33))) }); }
    if (element && q < W4[0]) {
      const offen = g === 'rechts', [a, spreiz, n] = VOR3[t.name], st = { links: 0, hinten: 0.012, rechts: 0.024 }[g], von = (offen ? SPAET[t.name] ?? a : a) + st + ((t.folge ?? 0) / n) * spreiz * (offen && SPAET[t.name] ? 0.75 : 1), e = linear(q, u3(von), u3(von + 0.05));
      const kipp = { hinten: [0.8, 0.92], links: [0.83, 0.955], rechts: [0.86, 0.99] }[g], w = 1 - s(q, u3(kipp[0]), u3(kipp[1])), G = gekippt(g, w), z = an(i, G);
      let p = z.p, d = z.q; if (sorte) { const k = kran(AL[i], z, e, 0.55); if (e < 1) { p = k.p; d = k.q; } } else p = [p[0], p[1] + (1 - s(e, 0, 1)) * 0.9, p[2]];
      const deck = (offen ? DECKR : DECK)[t.name], frei = deck ? 1 - s(q, u3(deck - 0.05), u3(deck)) : 1 - s(e, 0.6, 1); if (!sorte && e <= 0) return weg(i);
      const auf = 1 - w; return setze(i, p, d, { gr: sorte ? 1 : Math.min(1, e * 4), a: e <= 0 ? o.A : o.T, b: o.W, t: e <= 0 ? 0 : auf, f: e <= 0 ? (sorte ? 0.85 * s(q, u3(0.05), u3(0.35)) : 0) : Math.max(frei * (1 - auf), (t.name === 'inner' ? 0.75 : 0.35) * (t.name === 'inner' ? auf : Math.sin(Math.PI * auf))) });
    }
    if (g === 'sockel' && q < W4[0]) { const e = s(q, u3(0.29), u3(0.37)); return e <= 0 ? weg(i) : setze(i, [t.c[0], t.c[1] + (1 - e) * 0.8, t.c[2]], EINS, { gr: Math.min(1, e * 4), a: o.T, b: o.W, t: s(q, u3(0.8), u3(0.95)), f: 1 - e }); }
    if ((bank || ['einzel', 'relief', 'klein'].includes(g)) && q < W5[0]) {   // Leisten an die Wand, dann die Bänke von unten nach oben, zuletzt Lehnen und Relieftafel
      const ORT = { bankU: 0.05, bankL: 0.22, bankO: 0.36, relief: 0.6, klein: 0.72 }, nr = g === 'einzel' ? (t.name === 'leiste' ? 0 : t.name === 'lehne' ? 0.68 : ORT[t.zu] - 0.03) : ORT[g], von = nr + (t.name === 'latte-bank' ? 0.06 + t.folge * 0.03 : 0), e = linear(q, u4(von), u4(von + 0.15)), z = t.c;
      if (sorte) { if (e <= 0) return setze(i, AL[i].p, AL[i].q, { a: o.A, f: 0.85 }); const k = kran(AL[i], { p: z, q: EINS }, e, 1.5); return setze(i, k.p, k.q, { a: o.W, f: 1 - s(e, 0.7, 1) }); }
      return e <= 0 ? weg(i) : setze(i, [z[0], z[1] + (1 - s(e, 0, 1)) * 1.5, z[2]], EINS, { gr: Math.min(1, e * 5), a: o.W, f: 1 - s(e, 0.6, 1) });
    }
    const Y = gruppeBei(g, q, t), z = an(i, Y.G); let f = Y.f * 0.6, gr = 1, p = z.p, d = z.q;
    // Das Licht ist für den fertigen Zustand gerechnet. Solange Deckel, Bänke oder die nächste Lage im Stapel fehlen, hellt das freie Hallenlicht auf
    if (q < W5[0]) { if (t.name === 'inner' || g === 'sockel') f = Math.max(f, (g === 'sockel' ? 0.5 : 0.75) * (1 - s(q, u4(g === 'sockel' ? 0.1 : 0.4), u4(0.78)))); }
    else if (q > W6[0] && q < Z0 && !['front', 'glas', 'tuer'].includes(g)) {
      const auf = q < X0 ? 1 - Y.t : Y.t, offen = q < X0 ? s(q, u6(0.1), u6(0.26)) : 1 - s(q, X0 + 0.55, X1), D = DRAUF[g] ?? 0, unten = q < X0 ? 1 - s(q, u6(D - 0.05), u6(D)) : s(q, X0, X0 + 0.15);
      f = Math.max(f, (t.name === 'inner' ? 0.72 : 0.6) * auf * offen, D ? 0.8 * (1 - auf) * unten : 0);
    }
    const spaeter = ['ofen', 'gitter', 'steine', 'decke', 'front', 'glas', 'tuer'].includes(g);
    if (q < W6[0]) {   // Woche 5: Ofen, Gitter, Steine, Decke, Front, Glas, Tür
      const k = { ofen: [0, 0.15, [0.4, 0.25, 2.6]], gitter: [0.08, 0.21, [0, 1.5, 0]], steine: [0.15, 0.27, [0, 1.3, 0]], decke: [0.2, 0.34, [0, 1.6, 0]], front: [0.28, 0.42, [0, 0.0, 2.2]], glas: [0.37, 0.53, [-0.5, 0.05, 2.4]], tuer: [0.44, 0.6, [0.9, 0.05, 2.2]] }[g];
      if (k) {
        const e = s(q, u5(k[0]), u5(k[1])); if (e <= 0) return weg(i); gr = Math.min(1, e * 5); p = p.map((x, j) => x + k[2][j] * (1 - e)); f = 1 - s(e, 0.65, 1);
        if (g === 'tuer') { const w = quat(0, 1, 0, 1.25 * (1 - s(q, u5(0.54), u5(0.68)))), H = [0.8, 0, 0.99], v = dreh(w, t.c.map((x, j) => x - H[j])); p = H.map((x, j) => x + v[j] + k[2][j] * (1 - e)); d = w; }
      }
    }
    const spaet = q < W6[0] && spaeter, xl = s(q, X1 - 0.25, X1) * (1 - s(q, Z0, Z1));   // gibt es im Zustand W noch nicht
    setze(i, p, d, { gr, a: spaet ? o.Z : o[Y.a], b: o[Y.b], t: Y.t, f, w: o.Zw, ws: g === 'ofen' || g === 'steine' ? warm * (1 - xl) : Math.max(warm, 0.5 * xl), hitze: t.name === 'licht' ? Math.max(warm, 0.6 * xl) : 0 });
  }
  const heiz = (q) => Math.max(s(q, u5(0.64), u5(0.84)) * (1 - s(q, u6(-0.05), u6(0.06))), s(q, Z1 - 0.1, Z1 + 0.25));
  const grad = (q) => s(q, u5(0.62), u5(0.85));

  const GANZ = vorschub(3);
  function stueck(i, t, q) {   // die fünf Teile der Planke
    const o = O.planke, n = t.stueck, vor = vorBei(q);
    if (q > 10.48) return weg(i);
    const S = planke(n, 'S', vor), Z = planke(n, 'S2'), los = SCHNITT[Math.min(n, 3)] + RAST + (n < 4 ? 0 : 0.1), m0 = (v) => 0.8 * klemme(v / GANZ); let p = S.p, d = S.q, frei = 0, m = m0(vor);
    if (q > los) { const e = s(q, los, los + 0.34); p = mix(planke(n, 'S', vorBei(los)).p, Z.p, e); m = m0(vorBei(los)); m += (1 - m) * e; }
    if (n === 4) { const e = linear(q, 2.72, 2.95); if (e > 0) { p = mix(Z.p, [LINIE.x + 0.78 - BUEHNE.x, 0.56, LINIE.aus + 0.75 - BUEHNE.z], e); p[1] += 0.42 * Math.sin(Math.PI * e * 0.9) - 0; d = mal(quat(0, 0, 1, -e * 2.2), mal(quat(0, 1, 0, e * 1.1), Z.q)); frei = s(e, 0, 0.4); } }
    if (n > 1) return q > 5.5 ? weg(i) : setze(i, p, d, { a: o.S, b: o.S2, t: m, f: frei });
    return wandteil(i, t, q, q > 3 ? { p: Z.p, q: Z.q } : { p, q: d }, m, 3.0 + n * 0.16, 3.85 + n * 0.16);
  }
  function fuge(i, t, q) {   // das Holz in der Sägefuge, bis das Blatt durch ist
    if (q >= SCHNITT[t.fuge] + 0.005) return weg(i); const vor = vorBei(q), L = fugenlage(t.fuge, vor); setze(i, L.p, L.q, { a: O.planke.S, b: O.planke.S2, t: 0.8 * klemme(vor / GANZ) });
  }
  function wandteil(i, t, q, von, m, a, b) {
    const o = O.planke, e = s(q, a, b), sp = spaltBei(q), ges = sp.reduce((x, y, k) => x + y * SPALT[k], 0); let x = -(0.30 / SUMME) * ges; for (let k = 0; k < t.schicht; k++) x += sp[k] * SPALT[k]; if (t.schicht > 2) x += 0.0025;
    const ziel = [t.c[0] + x, t.c[1], t.c[2]], offen = Math.max(sp[t.schicht - 1] ?? 0, sp[t.schicht] ?? 0, t.schicht === 4 ? sp[2] * 0.75 : 0); let p = ziel, d = EINS;
    if (e < 1) { p = mix(von.p, ziel, e); p[1] += (von.bogen ?? 0.75) * Math.sin(Math.PI * e); d = kugelweg(von.q, EINS, s(e, 0.05, 0.95)); }
    const schnitt = q > 9.9 ? 0.5 + 0.54 * s(q, 10.0, 10.45) : t.schicht === 0 ? -1.2 + 1.7 * s(q, 4.3, 4.6) : -9;
    const fl = e >= 1 ? 0 : m != null ? s(e, 0, 0.15) * (1 - s(e, 0.8, 1)) : 1 - s(e, 0.8, 1);
    setze(i, p, d, e < 0.5 && m != null ? { a: o.S, b: o.S2, t: m, f: fl, schnitt: -99 } : { a: o.G, b: o.E, t: offen, f: fl, schnitt });
  }
  function brett(i, t, q) {
    if (q > 10.48) return weg(i);
    if (t.schicht === 0) { const n = +t.name.slice(-1) - 2, a = 3.3 + n * 0.12; return q < a ? weg(i) : wandteil(i, t, q, { p: [-4.6, 1.0, -1.6 - n * 0.2], q: planke(0, 'S2').q }, null, a, a + 0.72); }
    const a = 3.72 + t.schicht * 0.06; return q < a ? weg(i) : wandteil(i, t, q, { p: [t.c[0] + 0.9, t.c[1] + 0.05, t.c[2] + 0.25], q: EINS, bogen: 0.05 }, null, a, a + 0.44);
  }
  function saege(i, t, q) {
    const a = O.saege.S, da = s(q, 0.78, 1.04); if (da <= 0) return weg(i); let auf = 0;   // im Einstieg ist die Säge unscharfer Hintergrund
 for (const c of SCHNITT) auf = Math.max(auf, hub(q, c, 0.075));
    if (t.name === 'blatt') return setze(i, [t.ort[0], t.ort[1] - 0.02 + auf * 0.24, t.ort[2]], quat(0, 0, 1, q * 41), { gr: da, a, f: 0.35 * auf });
    if (t.name === 'schieber') return setze(i, [t.ort[0], t.ort[1], Math.max(LINIE.saege - BUEHNE.z + 0.5, t.ort[2] - vorBei(q) + 1.35 * (1 - s(q, 0.72, 1.08)))], EINS, { gr: da, a });
    let d = 0; for (const c of SCHNITT) d = Math.max(d, s(q, c - 0.13, c - 0.07) * (1 - s(q, c + 0.05, c + 0.1))); setze(i, [t.ort[0], t.ort[1] + 0.035 * (1 - d) - 0.02, t.ort[2]], EINS, { gr: da, a });
  }
  return function bildBei(q, format) {
    B.forEach((t, i) => (t.satz === 'kabine' ? kabine(i, t, q) : t.satz === 'saege' ? saege(i, t, q) : t.fuge != null ? fuge(i, t, q) : t.stueck >= 0 ? stueck(i, t, q) : brett(i, t, q)));
    const k = FAHRT[format](q), warm = heiz(q), zug = s(q, 10.05, 10.55), hoch = s(q, 10.35, 10.75);
    return {
      kamera: { p: k.slice(0, 3), z: k.slice(3, 6), fov: k[6], sx: k[7], sy: k[8] }, weich: Math.max(1 - s(q, 0.7, 1.1), s(q, 4.0, 4.45) * (1 - s(q, 9.75, 10.25))), fern: q < 2 ? [1.6, 4.6] : [4.7, 7.5], tag: 1 - 0.2 * warm - 0.22 * s(q, Z1, Z1 + 0.35), boden: bodenBei(q), warm,
      zug, hoch: hoch * (1 - s(q, 11.5, 11.8)), kraft: q > 10 && q < 13.1 ? 0.92 * (1 - 0.35 * s(q, 11.5, 12)) * (1 - s(q, 12.62, 12.95)) : 0,
      span: SCHNITT.map((c) => linear(q, c - 0.06, c + 0.12)), saege: q < 4.7, grad: Math.round(20 + 70 * grad(q)), masse: s(q, 10.55, 10.75) * (1 - s(q, 11.42, 11.55)),
      schild: s(q, X1 - 0.12, X1 + 0.05) * (1 - s(q, Z0 - 0.08, Z0 + 0.02)),
      netze: { planke: q < 10.48, kabine: q > 11.35, 'kabine-glas': q > W5[0] },
    };
  };
}

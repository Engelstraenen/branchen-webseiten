// Drehbuch: welche Einstellung bei welchem Scrollstand, wie sich die Geräte bewegen, welche Beschriftung steht.
// Zeit t läuft in „Schritten“, 1 Schritt = eine Scrollhöhe (siehe TAKT in start.js).
import { CD, CH, LB } from './masse.js';
import { ORT, REIHE } from './raum.js';

const klemme = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const sanft = (x) => { x = klemme(x); return x * x * (3 - 2 * x); };
const RX = ORT.reformer.x, RZ = ORT.reformer.z, C = ORT.cadillac, W = ORT.chair, L = ORT.barrel, MT = ORT.matte;
const MITTE = (REIHE[0] + REIHE[5]) / 2;

/* Kamera: t, Blickpunkt, Winkel (Grad, 0 = von vorn, 90 = von der Fensterseite), Höhe (Grad),
   Motivgröße [breit, hoch] in Metern, Brennweite, Schattenradius, Dunst [ab, voll, Stärke], Helligkeit.
   hoch: Abweichung hochkant · fern: Winkel, wenn die Kamera weit weg steht (sonst ragen andere Geräte ins Bild) */
const BILDER = [
  { t: -0.90, z: [2.2, 1.10, -1.5], w: -30, h: 13, m: [9.2, 3.5], f: 36, r: 5.2, d: [6, 18, 0.45], hoch: { z: [2.0, 0.9, -1.6], m: [5.2, 3.0] } },
  { t: 0.50, z: [1.8, 0.95, -1.7], w: -12, h: 11, m: [7.6, 3.0], f: 36, r: 5.2, d: [5, 16, 0.5], hoch: { z: [1.2, 0.8, -1.8], m: [4.6, 2.6] } },
  { t: 1.10, z: [RX, 0.40, RZ + 0.05], w: 48, h: 15, m: [2.5, 1.15], f: 30, r: 2.4, d: [1.2, 9, 0.86], hoch: { m: [2.75, 1.2] } },
  { t: 1.60, z: [RX, 0.44, RZ + 0.30], w: 66, h: 13, m: [2.0, 0.95], f: 30, r: 2.4, d: [1.2, 8, 0.86], hoch: { z: [RX, 0.44, RZ + 0.05], m: [2.6, 1.2] } },
  { t: 2.02, z: [RX, 0.46, RZ - 0.45], w: 58, h: 12, m: [1.7, 0.95], f: 30, r: 2.4, d: [1.2, 8, 0.86], hoch: { m: [2.0, 1.1] } },
  // abtauchen: neben dem Holm auf Bodenhöhe, dann unter dem Rahmen hindurch
  { t: 2.36, z: [RX, 0.34, RZ + 0.45], w: 104, h: 1, m: [1.15, 0.72], l: 1.55, r: 2.4, d: [1, 7, 0.8] },
  { t: 2.60, z: [RX, 0.29, RZ + 0.66], w: 146, h: -8, m: [0.95, 0.72], l: 1.15, r: 2.4, d: [1, 7, 0.75], hell: 1.08 },
  { t: 2.90, z: [RX, 0.27, RZ + 0.75], w: 202, h: -9, m: [0.86, 0.68], l: 0.96, r: 2.4, d: [1, 7, 0.7], hell: 1.14 },
  { t: 3.50, z: [RX, 0.27, RZ + 0.72], w: 184, h: -9, m: [0.86, 0.68], l: 0.98, r: 2.4, d: [1, 7, 0.7], hell: 1.14 },
  { t: 3.70, z: [RX + 0.1, 0.31, RZ + 0.55], w: 138, h: -6, m: [1.2, 0.8], l: 1.25, r: 2.4, d: [1, 7, 0.75], hell: 1.06 },
  { t: 3.88, z: [2.0, 0.62, RZ], w: 55, h: 5, m: [2.4, 1.7], f: 34, r: 2.6, d: [1.4, 8, 0.8] },
  { t: 4.14, z: [C.x - 0.05, 1.03, C.z], w: -30, h: 9, m: [2.7, 2.35], f: 30, r: 2.6, d: [1.4, 8, 0.8], fern: 10 },
  { t: 4.60, z: [C.x, 1.06, C.z], w: 12, h: 6, m: [2.5, 2.25], f: 30, r: 2.6, d: [1.4, 8, 0.8], fern: 12 },
  { t: 5.15, z: [W.x - 0.06, 0.58, W.z], w: -46, h: 12, m: [1.15, 1.32], f: 30, r: 1.9, d: [1, 7, 0.86] },
  { t: 5.65, z: [W.x - 0.08, 0.56, W.z], w: -24, h: 9, m: [1.05, 1.28], f: 30, r: 1.9, d: [1, 7, 0.86] },
  { t: 6.25, z: [L.x - 0.02, 0.50, L.z], w: -34, h: 13, m: [1.75, 1.15], f: 30, r: 2.1, d: [1.1, 7, 0.86] },
  { t: 6.75, z: [L.x + 0.02, 0.48, L.z], w: 6, h: 9, m: [1.6, 1.1], f: 30, r: 2.1, d: [1.1, 7, 0.86] },
  { t: 7.30, z: [MT.x - 0.35, 0.05, MT.z], w: 24, h: 26, m: [1.9, 0.7], f: 32, r: 2.1, d: [1.6, 8, 0.8] },
  { t: 7.80, z: [MT.x - 0.05, 0.04, MT.z], w: 2, h: 36, m: [2.1, 0.8], f: 32, r: 2.1, d: [1.6, 8, 0.8] },
  { t: 8.42, z: [MITTE, 0.2, RZ], w: 0, h: 89.9, m: [6.9, 2.75], f: 34, r: 4.6, d: [6, 16, 0.2], voll: 1, hoch: { w: 90, m: [2.9, 6.9] } },
  { t: 9.70, z: [MITTE, 0.2, RZ], w: 0, h: 89.9, m: [6.5, 2.6], f: 34, r: 4.6, d: [6, 16, 0.2], voll: 1, hoch: { w: 90, m: [2.75, 6.6] } },
];
export const ANFANG = -0.9, AUS = 8.8; // davor öffnen, danach schließen sich die Lamellen
/* Haltepunkte der Geräteliste und Gültigkeit der Texte */
export const KAPITEL = [
  { von: 0.72, halt: 1.35, daten: 1.74, federn: 2.44, bis: 3.85 }, { von: 3.85, halt: 4.2, daten: 4.5, bis: 4.88 }, { von: 4.88, halt: 5.25, daten: 5.5, bis: 5.98 },
  { von: 5.98, halt: 6.35, daten: 6.6, bis: 7.05 }, { von: 7.05, halt: 7.6, daten: 7.62, bis: 8.12 },
];

/* Beschriftung: Bauteil, Punkt am Bauteil, von/bis, Ort des Textes im freien Bildfeld q (quer) und h (hoch): [x, y] 0 … 1.
   ph: anderer Punkt hochkant · bis: Maßlinie zwischen zwei Punkten. */
export const MARKEN = [
  { text: 'Fußstange', an: 'reformer', p: [-1.035, 0.75, -0.1], t: [0.98, 1.5], q: [0.05, 0.12], h: [0.06, 0.2] },
  { text: 'Schlitten', an: 'schlitten', p: [-0.2, 0.402, -0.12], t: [1.05, 1.95], q: [0.42, 0.06], h: [0.42, 0.1] },
  { text: 'Seilrolle und Schlaufe', an: 'reformer', p: [1.13, 0.742, 0.318], t: [1.98, 2.34], q: [0.74, 0.05], h: [0.5, 0.12] },
  { text: '240 cm', an: 'reformer', p: [-1.2, 0.004, 0.46], bis: [1.2, 0.004, 0.46], t: [0.98, 1.62] },
  { text: 'Federn 1–5, einzeln einhängbar', an: 'reformer', p: [-0.7, 0.268, 0.17], t: [2.86, 3.62], q: [0.5, 0.95], h: [0.1, 0.95] },
  { text: 'Trapez', an: 'trapez', p: [0, -0.2, 0.28], t: [4.05, 4.8], q: [0.80, 0.34], h: [0.72, 0.42] },
  { text: 'Push-Through-Stange', an: 'buegel', p: [-CD.arm, 0, 0.1], t: [4.36, 4.8], q: [0.62, 0.04], h: [0.36, 0.17] },
  { text: 'Arm- und Beinfedern', an: 'cadillac', p: [-1.075, 1.3, 0.2], t: [4.0, 4.62], q: [0.0, 0.18], h: [0.0, 0.03] },
  { text: 'Liege, 71 cm breit', an: 'cadillac', p: [0.3, 0.53, 0.345], t: [4.05, 4.75], q: [0.62, 0.97], h: [0.42, 0.97] },
  { text: 'Pedal', an: 'pedal', p: [CH.lang - 0.05, 0.01, 0.05], t: [5.08, 5.8], q: [0.06, 0.34], h: [0.0, 0.34] },
  { text: '2 Federn, Pedal teilbar', an: 'chair', p: [0.1, 0.36, 0.12], t: [5.3, 5.85], q: [0.52, 0.98], h: [0.34, 0.97] },
  { text: 'Griffe', an: 'chair', p: [0.165, 1.14, 0.31], ph: [0.165, 1.14, -0.31], t: [5.05, 5.7], q: [0.86, 0.1], h: [0.02, 0.05] },
  { text: 'Leiter mit 8 Sprossen', an: 'barrel', p: [LB.leiter, 0.75, 0.1], t: [6.16, 6.72], q: [0.0, 0.08], h: [0.02, 0.18] },
  { text: 'Abstand verstellbar', an: 'barrel', p: [-0.3, 0.07, 0.3], t: [6.3, 6.92], q: [0.3, 0.98], h: [0.1, 0.97] },
  { text: 'Gepolsterte Rundung', an: 'tonne', p: [0.12, 0.905, 0.1], t: [6.2, 6.92], q: [0.72, 0.05], h: [0.5, 0.02] },
  { text: '183 cm', an: 'matte', p: [0, 0.004, 0.4], bis: [1.83, 0.004, 0.4], t: [7.72, 8.04] },
  { text: 'Der sechste Platz', an: 'schlitten', p: [0.15, 0.4, 0], t: [8.4, 9.2], q: [0.8, 1.07], h: [0.3, 1.045] },
];

/* Monotone kubische Kurve (Fritsch–Carlson): läuft weich durch alle Bilder und schwingt nie über */
function kurve(ts, ys) {
  const n = ts.length, d = [], m = [];
  for (let i = 0; i < n - 1; i++) d.push((ys[i + 1] - ys[i]) / (ts[i + 1] - ts[i]));
  m[0] = 0; m[n - 1] = 0;
  for (let i = 1; i < n - 1; i++) { if (d[i - 1] * d[i] <= 0) m[i] = 0; else { const a = 2 * (ts[i + 1] - ts[i]) + ts[i] - ts[i - 1], b = ts[i + 1] - ts[i] + 2 * (ts[i] - ts[i - 1]); m[i] = (a + b) / (a / d[i - 1] + b / d[i]); } }
  return (t) => {
    if (t <= ts[0]) return ys[0]; if (t >= ts[n - 1]) return ys[n - 1];
    let i = 0; while (t > ts[i + 1]) i++;
    const h = ts[i + 1] - ts[i], x = (t - ts[i]) / h, x2 = x * x, x3 = x2 * x;
    return ys[i] * (2 * x3 - 3 * x2 + 1) + m[i] * h * (x3 - 2 * x2 + x) + ys[i + 1] * (3 * x2 - 2 * x3) + m[i + 1] * h * (x3 - x2);
  };
}

const SPUREN = ['x', 'y', 'z', 'w', 'h', 'f', 'l', 'r', 'd0', 'd1', 'd2', 'hell', 'mx', 'my'];
/* Rechnet die Bilder für eine Bildfläche aus. feld = freier Bereich neben dem Text, voll = Bereich im Schlussbild,
   beide [x0, y0, x1, y1] in Anteilen der Leinwand. Ergebnis: t → alle Kamerawerte. */
export function regie(breite, hoehe, feld, voll, hoch, weitwinkel) {
  const seite = breite / hoehe, T = BILDER.map((b) => b.t);
  const werte = BILDER.map((b0) => {
    const b = { ...b0, f: b0.f * (weitwinkel ? 1.28 : 1), ...(hoch && b0.hoch) }, F = b.voll ? voll : feld, fb = F[2] - F[0], fh = F[3] - F[1];
    // f fest: der Abstand passt sich an · l fest (enge Stellen): die Brennweite passt sich an
    const halb = Math.max(b.m[1] / (2 * fh), b.m[0] / (2 * seite * fb));
    const l = b.l || halb / Math.tan((b.f * Math.PI) / 360);
    return { x: b.z[0], y: b.z[1], z: b.z[2], w: b.fern && l > 6.8 ? b.fern : b.w, h: b.h, r: b.r, d0: b.d[0], d1: b.d[1], d2: b.d[2], hell: b.hell || 1, mx: (F[0] + F[2]) / 2, my: (F[1] + F[3]) / 2,
      l: Math.log(l), f: b.l ? Math.min(74, (Math.atan(halb / b.l) * 360) / Math.PI) : b.f };
  });
  const S = Object.fromEntries(SPUREN.map((k) => [k, kurve(T, werte.map((w) => w[k]))]));
  return (t) => { const o = {}; for (const k of SPUREN) o[k] = S[k](t); return o; };
}
/* Zwischenstand zweier Kamera- oder Bewegungszustände, für den Flug zu einem angetippten Gerät */
export function misch(a, b, k) {
  const o = {};
  for (const n of Object.keys(b)) o[n] = Array.isArray(b[n]) ? b[n].map((v, i) => a[n][i] + (v - a[n][i]) * k) : a[n] + (b[n] - a[n]) * k;
  return o;
}

/* Gerätebewegung bei t. weg = Schlittenweg der gewählten Federstufe in Metern. */
const wiege = (t, a, b, n) => (t <= a || t >= b ? 0 : 0.5 - 0.5 * Math.cos(((t - a) / (b - a)) * Math.PI * 2 * n));
export function bewegung(t, weg, federn) {
  return {
    federn,
    zug: weg * (t < 2.5 ? wiege(t, 0.75, 2.5, 2) : sanft((t - 2.55) / 0.85) * (1 - sanft((t - 3.5) / 0.4))),
    trapez: -0.3 * Math.sin((t - 3.7) * 7.2) * sanft((t - 3.7) / 0.3) * (1 - sanft((t - 4.75) / 0.35)),
    zieh: wiege(t, 3.95, 4.75, 1),
    buegel: 0.12 + 0.95 * wiege(t, 4.1, 4.95, 1),
    // erst drücken beide Seiten, danach nur noch eine
    pedalL: Math.max(wiege(t, 4.95, 5.45, 1), wiege(t, 5.45, 5.95, 1)), pedalR: wiege(t, 4.95, 5.45, 1) + 0.12 * wiege(t, 5.45, 5.95, 1),
    tonne: wiege(t, 6.1, 6.98, 1),
    matte: sanft((t - 7.02) / 0.82),
    platz: sanft((t - 8.24) / 0.26),
  };
}

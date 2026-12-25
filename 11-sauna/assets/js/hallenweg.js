/*
 * Der Weg der Kamera durch die Halle, abhängig nur vom Stand u:
 * 0 Eingang · 1 KUBUS · 2 PANORAMA über Eck · 3 PANORAMA von vorn · 4 INFRAROT · 5 BIO · 6 ECK · 7 GARTEN · 8 Holzlettern · 9 in der Werkhalle.
 * Jede Zeile: u, Ort x y z, Blick in Grad (0 = den Gang entlang, 90 = zur Saunareihe), Weite, Verschiebung x y.
 * Der Blick bleibt immer waagerecht, der Ausschnitt wird wie bei einer Fachkamera verschoben: So bleiben Kanten senkrecht.
 */
export const BILDMASS = { quer: 16 / 9, hoch: 390 / 844 };
/* Anschnitt, wenn das Fenster nicht zum Bildmaß passt (entspricht object-position der Standbilder) */
export const ANSCHNITT = { quer: [0.5, 0.5], hoch: [0.5, 0.4] };

/* Plätze der Saunen im Gang (Mitte, z), Glaswand und Holzlettern. Gilt auch beim Bauen der Halle (quelle/halle/szene.js). */
export const PLATZ = { kubus: 4.6, panorama: 0.2, infrarot: -3.6, bio: -7.4, eck: -11.4, garten: -16.2 };
export const ENDE = -27.8, LETTERN = -23.8;
const K = PLATZ.kubus, P = PLATZ.panorama, I = PLATZ.infrarot, B = PLATZ.bio, E = PLATZ.eck, G = PLATZ.garten, L = LETTERN;

const QUER = [
  [0, -2.4, 1.62, 12.75, 12, 0.66, -0.03, 0.05],
  [0.5, -2.2, 1.45, K + 4.1, 42, 0.66, -0.1, 0.06],
  [1, -2.7, 1.25, K + 0.35, 90, 0.6, -0.2, 0.1],
  [1.5, -1.9, 1.36, K - 0.2, 66, 0.62, -0.2, 0.1],
  [2, -0.75, 1.42, P + 3.55, 44, 0.66, -0.2, 0.1],
  [2.5, -1.9, 1.38, P + 2.1, 66, 0.62, -0.2, 0.1],
  [3, -2.7, 1.3, P + 0.55, 90, 0.6, -0.2, 0.1],
  [3.5, -1.9, 1.3, P - 0.9, 68, 0.62, 0, 0.1],
  [4, -0.9, 1.2, I + 0.75, 76, 0.6, 0.2, 0.1],
  [4.5, -1.8, 1.3, I - 1.1, 64, 0.62, 0, 0.1],
  [5, -2.6, 1.32, B + 0.4, 90, 0.6, -0.2, 0.1],
  [5.5, -2.1, 1.7, B - 0.9, 62, 0.62, 0, 0.1],
  [6, -0.9, 3.05, E + 3.9, 45, 0.64, 0.2, 0.1],
  [6.4, -1.7, 1.5, E + 2.2, 62, 0.62, 0.1, 0.1],
  [6.7, -2.4, 1.3, G + 3, 70, 0.62, -0.1, 0.1],
  [7, -2.7, 1.15, G + 1.3, 84, 0.6, -0.2, 0.1],
  [7.4, -2.1, 1.4, G + 0.6, 52, 0.66, -0.05, 0.08],
  [7.7, -0.8, 1.5, L + 7.2, 9, 0.7, 0, 0.06],
  [8, -0.6, 1.5, L + 5.8, 0, 0.7, 0, 0.05],
  [8.4, -0.6, 1.5, L + 0.6, 0, 0.72, 0, 0.04],
  [8.7, 0.247, 1.5, ENDE - 0.3, 0, 0.72, 0, 0.02],
  [9, 0.247, 1.5, ENDE - 3.6, 2, 0.74, 0, 0],
];
const HOCH = [
  [0, -2.3, 1.62, 12.75, 14, 0.9, -0.25, -0.22],
  [0.5, -2.2, 1.45, K + 4, 42, 0.82, -0.2, 0.1],
  [1, -2.9, 1.25, K, 90, 0.8, 0, 0.3],
  [1.5, -2.2, 1.36, K - 0.2, 66, 0.8, 0, 0.3],
  [2, -1.3, 1.42, P + 3.9, 43, 0.82, 0, 0.3],
  [2.5, -2.3, 1.38, P + 2.1, 66, 0.8, 0, 0.3],
  [3, -2.9, 1.3, P, 90, 0.8, 0, 0.3],
  [3.5, -2.2, 1.3, P - 1.2, 68, 0.8, 0, 0.3],
  [4, -1.6, 1.2, I + 0.7, 78, 0.8, 0, 0.3],
  [4.5, -2.2, 1.3, I - 1.1, 64, 0.8, 0, 0.3],
  [5, -2.9, 1.32, B + 0.2, 90, 0.8, 0, 0.3],
  [5.5, -2.3, 1.7, B - 0.9, 62, 0.8, 0, 0.3],
  [6, -1.3, 3.05, E + 4.3, 45, 0.82, 0, 0.3],
  [6.4, -2, 1.5, E + 2.4, 62, 0.8, 0, 0.3],
  [6.7, -2.7, 1.3, G + 2.8, 72, 0.8, 0, 0.3],
  [7, -2.9, 1.15, G + 0.9, 86, 0.8, 0, 0.3],
  [7.4, -1.9, 1.4, G + 0.4, 30, 0.8, 0, 0.1],
  [7.7, -0.8, 1.5, L + 6, 9, 0.8, 0, 0.06],
  [8, -0.6, 1.5, L + 3.8, 0, 0.8, 0, 0.05],
  [8.4, -0.6, 1.5, L + 0.8, 0, 0.8, 0, 0],
  [8.7, 0.247, 1.5, ENDE - 0.3, 0, 0.8, 0, -0.04],
  [9, 0.247, 1.5, ENDE - 3.6, 2, 0.8, 0, 0.44],
];

/* Was an einer Station ganz im Bild stehen muss: Kasten in der Halle (x, y, z je von/bis), gültig von/bis u, weich davor und danach.
 * Der freie Platz neben oder über der Karte kommt von der Seite (Anteile des Fensters: links, oben, rechts, unten). */
const kabine = (z, b, t, h, von, bis, davor = 0.4, danach = 0.4, vor = 0.03) => ({ x: [2.2 - vor, 2.2 + t + 0.03], y: [0, h + 0.02], z: [z - b / 2 - 0.03, z + b / 2 + 0.03], von, bis, davor, danach });
export const KASTEN = {
  eingang: { x: [2.2, 4.2], y: [0, 2.2], z: [G - 1.6, K + 1.03], von: -1, bis: 0.03, davor: 1, danach: 0.4 },   // die ganze Reihe neben bzw. unter dem Titel
  kubus: kabine(K, 2, 2, 2.1, 0.92, 1.08),
  panorama: kabine(P, 2.4, 2, 2.1, 1.95, 3.05),
  infrarot: kabine(I, 1.5, 1.2, 2, 3.92, 4.08),
  bio: kabine(B, 2.2, 1.8, 2.1, 4.9, 5.1),
  eck: kabine(E, 2, 2, 2.1, 5.9, 6.3, 0.4, 0.25),
  garten: kabine(G, 3.3, 2.65, 2.4, 6.93, 7.08, 0.35, 0.3, 0.18),
  schrift: { x: [-3.12, 1.92], y: [0, 3.74], z: [L, L + 0.1], von: 7.97, bis: 8.03, davor: 0.3, danach: 0.25, hoch: { x: [-1.74, 0.54], y: [0, 3.83] } },
};
const RECHTS = [0.07, 0.13, 0.67, 0.89], LINKS = [0.33, 0.13, 0.93, 0.89], OBEN = [0.06, 0.17, 0.94, 0.5];
export const FREI = {
  quer: { eingang: [0.46, 0.22, 0.985, 0.86], kubus: RECHTS, panorama: RECHTS, infrarot: LINKS, bio: RECHTS, eck: LINKS, garten: [0.05, 0.13, 0.6, 0.89], schrift: [0.09, 0.12, 0.9, 0.88] },
  hoch: { eingang: [0.2, 0.42, 0.985, 0.74], kubus: OBEN, panorama: OBEN, infrarot: OBEN, bio: OBEN, eck: OBEN, garten: [0.06, 0.17, 0.94, 0.47], schrift: [0.045, 0.06, 0.955, 0.9] },
};

/* Stetige Kurve ohne Überschwinger durch alle Zeilen */
export function steigungen(z) {
  const n = z.length, m = z.map(() => []);
  for (let k = 1; k < z[0].length; k++) {
    const d = []; for (let i = 0; i < n - 1; i++) d.push((z[i + 1][k] - z[i][k]) / (z[i + 1][0] - z[i][0]));
    for (let i = 0; i < n; i++) { const a = d[i - 1] ?? 0, b = d[i] ?? 0; m[i][k] = a * b <= 0 ? 0 : (2 * a * b) / (a + b); }
  }
  return m;
}
const WEGE = { quer: { z: QUER, m: steigungen(QUER) }, hoch: { z: HOCH, m: steigungen(HOCH) } };

export function kameraBei(u, lage) {
  return kurve(WEGE[lage], u);
}
export function kurve({ z, m }, u) {
  let i = 0; while (i < z.length - 2 && u > z[i + 1][0]) i++;
  const a = z[i], b = z[i + 1], h = b[0] - a[0], t = Math.min(1, Math.max(0, (u - a[0]) / h)), t2 = t * t, t3 = t2 * t;
  const aus = [];
  for (let k = 1; k < a.length; k++) aus.push((2 * t3 - 3 * t2 + 1) * a[k] + (t3 - 2 * t2 + t) * h * m[i][k] + (3 * t2 - 2 * t3) * b[k] + (t3 - t2) * h * m[i + 1][k]);
  return aus;
}

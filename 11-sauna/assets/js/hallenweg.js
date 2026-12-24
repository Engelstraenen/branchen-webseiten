/*
 * Der Weg der Kamera durch die Halle, abhängig nur vom Stand u:
 * 0 Eingang · 1 KUBUS von vorn · 2 PANORAMA von vorn · 3 PANORAMA über Eck · 4 Holzlettern · 5 in der Werkhalle.
 * Jede Zeile: u, Ort x y z, Blick in Grad (0 = den Gang entlang, 90 = zur Saunareihe), Weite, Verschiebung x y.
 * Der Blick bleibt immer waagerecht, der Ausschnitt wird wie bei einer Fachkamera verschoben: So bleiben Kanten senkrecht.
 */
export const BILDMASS = { quer: 16 / 9, hoch: 390 / 844 };
/* Anschnitt, wenn das Fenster nicht zum Bildmaß passt (entspricht object-position der Standbilder) */
export const ANSCHNITT = { quer: [0.5, 0.5], hoch: [0.5, 0.4] };

const QUER = [
  [0, -1.05, 1.55, 10.9, 0, 0.66, -0.03, 0.05],
  [0.5, -1.7, 1.45, 4.4, 40, 0.68, -0.1, 0.06],
  [1, -2.7, 1.25, 0.35, 90, 0.6, -0.2, 0.1],
  [1.5, -2.35, 1.3, -2.5, 84, 0.62, -0.1, 0.1],
  [2, -2.7, 1.3, -3.95, 90, 0.6, -0.2, 0.1],
  [2.5, -2.1, 1.38, -2.5, 65, 0.62, -0.2, 0.1],
  [3, -0.75, 1.42, -1.05, 44, 0.66, -0.2, 0.1],
  [3.4, -0.3, 1.45, -5.9, 24, 0.7, 0, 0.08],
  [3.7, -0.5, 1.5, -8.9, 7, 0.7, 0, 0.06],
  [4, -0.6, 1.5, -11.2, 0, 0.7, 0, 0.05],
  [4.4, -0.6, 1.5, -16.4, 0, 0.72, 0, 0.04],
  [4.7, 0.247, 1.5, -21.3, 0, 0.72, 0, 0.02],
  [5, 0.247, 1.5, -24.6, 2, 0.74, 0, 0],
];
const HOCH = [
  [0, 0, 1.58, 8.4, 0, 0.84, -0.42, -0.22],
  [0.5, -1.7, 1.45, 4.2, 40, 0.82, -0.2, 0.1],
  [1, -2.9, 1.25, -0.1, 90, 0.8, 0, 0.3],
  [1.5, -2.7, 1.3, -2.4, 87, 0.8, 0, 0.3],
  [2, -2.9, 1.3, -4.6, 90, 0.8, 0, 0.3],
  [2.5, -2.4, 1.38, -2.4, 65, 0.8, 0, 0.3],
  [3, -1.3, 1.42, -0.7, 43, 0.82, 0, 0.3],
  [3.4, -0.3, 1.45, -5.6, 30, 0.8, 0, 0.1],
  [3.7, -0.5, 1.5, -9.2, 7, 0.8, 0, 0.06],
  [4, -0.6, 1.5, -13.2, 0, 0.8, 0, 0.05],
  [4.4, -0.6, 1.5, -16.2, 0, 0.8, 0, 0],
  [4.7, 0.247, 1.5, -21.3, 0, 0.8, 0, -0.04],
  [5, 0.247, 1.5, -24.6, 2, 0.8, 0, 0.44],
];

/* Was an einer Station ganz im Bild stehen muss: Kasten in der Halle (x, y, z je von/bis), gültig von/bis u, weich davor und danach.
 * Der freie Platz neben oder über der Karte kommt von der Seite (Anteile des Fensters: links, oben, rechts, unten). */
export const KASTEN = {
  kubus: { x: [2.17, 4.23], y: [0, 2.12], z: [-1.03, 1.03], von: 0.95, bis: 1.05, davor: 0.4, danach: 0.45 },
  panorama: { x: [2.17, 4.23], y: [0, 2.12], z: [-5.82, -3.38], von: 1.95, bis: 3.05, davor: 0.45, danach: 0.35 },
  schrift: { x: [-3.12, 1.92], y: [0, 3.74], z: [-17, -16.9], von: 3.97, bis: 4.03, davor: 0.3, danach: 0.25, hoch: { x: [-1.74, 0.54], y: [0, 3.83] } },
};
export const FREI = {
  quer: { kubus: [0.07, 0.13, 0.67, 0.89], panorama: [0.07, 0.13, 0.67, 0.89], schrift: [0.09, 0.12, 0.9, 0.88] },
  hoch: { kubus: [0.06, 0.17, 0.94, 0.5], panorama: [0.05, 0.17, 0.95, 0.5], schrift: [0.045, 0.06, 0.955, 0.9] },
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

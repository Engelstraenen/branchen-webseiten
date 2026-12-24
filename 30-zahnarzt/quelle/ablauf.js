// Drehbuch: alles hängt nur am Reisestand u (0 bis 4). Vorwärts und rückwärts gleich.
const klemm = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const weich = (a, b, u) => { const t = klemm((u - a) / (b - a)); return t * t * (3 - 2 * t); };
const mix = (a, b, t) => a + (b - a) * t;

/* Lage des Zahns: Maße im Modell (Wurzelspitze -0,34, Höcker 1,66) in den Raum, Spitzen auf der Platte. Gleich in modell/zahn.py */
export const MASS = .92, HUB = .34;
export const imRaum = (x, y, z) => [x * MASS, (y + HUB) * MASS, z * MASS];

/* Kamera: Winkel um den Zahn, Höhe (Grad), Abstand, Blickpunkt, Schärfe vor/hinter dem Blickpunkt, Blende */
const FELDER = ['az', 'el', 'ab', 'x', 'y', 'z', 'sf', 'bl'];
const QUER = [
  [0.00, 46, 7, 7.25, 0, .885, 0, .30, 0.17],
  [0.10, 46, 7, 7.15, 0, .895, 0, .30, 0.17],
  [0.52, 27, 27, 4.1, 0, 1.31, 0, .2, 0.17],
  [0.86, 8, 40, 1.49, -.018, 1.656, .018, .028, 0.8],
  [1.00, 2, 37, 1.104, .00, 1.651, .00, .018, 1.0],
  [1.22, -2, 35, 1.306, .018, 1.647, .00, .028, 0.8],
  [1.50, -2, 24, 3.6, .02, 1.24, 0, .1, 0.34],
  [1.80, -3, 9, 5.9, 0, .90, 0, .20, 0.17],
  [2.00, -4, 7, 5.9, 0, .885, 0, .22, 0.17],
  [2.40, -4, 8, 5.7, 0, .89, 0, .22, 0.17],
  [2.85, -4, 7, 5.75, 0, .87, 0, .22, 0.17],
  [3.00, -4, 7, 5.75, 0, .87, 0, .22, 0.17],
  [3.40, -6, 8, 5.85, 0, .885, 0, .18, 0.17],
  [3.72, -17, 9, 6.5, -.26, .87, 0, .11, 0.17],
  [4.00, -25, 7, 6.8, -.40, .87, 0, .05, 0.17],
];
function kurve(tab, sp) { // monotone kubische Kurve, kein Überschwingen
  const n = tab.length, x = tab.map((z) => z[0]), y = tab.map((z) => sp === 3 ? Math.log(z[sp]) : z[sp]);
  const d = [], m = []; for (let i = 0; i < n - 1; i++) d.push((y[i + 1] - y[i]) / (x[i + 1] - x[i]));
  m[0] = 0; m[n - 1] = 0; for (let i = 1; i < n - 1; i++) { if (d[i - 1] * d[i] <= 0) m[i] = 0; else { const a = x[i] - x[i - 1], b = x[i + 1] - x[i], w1 = 2 * b + a, w2 = b + 2 * a; m[i] = (w1 + w2) / (w1 / d[i - 1] + w2 / d[i]); } }
  return (u) => {
    if (u <= x[0]) return sp === 3 ? Math.exp(y[0]) : y[0]; if (u >= x[n - 1]) return sp === 3 ? Math.exp(y[n - 1]) : y[n - 1];
    let i = 0; while (u > x[i + 1]) i++; const h = x[i + 1] - x[i], t = (u - x[i]) / h, t2 = t * t, t3 = t2 * t;
    const v = (2 * t3 - 3 * t2 + 1) * y[i] + (t3 - 2 * t2 + t) * h * m[i] + (-2 * t3 + 3 * t2) * y[i + 1] + (t3 - t2) * h * m[i + 1]; return sp === 3 ? Math.exp(v) : v;
  };
}
const spuren = FELDER.map((f, i) => [f, kurve(QUER, i + 1)]);
export const kamera = (u) => Object.fromEntries(spuren.map(([f, k]) => [f, k(u)]));

/* Bildfenster: wohin die Mitte des Produktbilds auf dem Schirm wandert (Rechtecke der Standbilder) */
export function fenster(u, r) {
  const i = Math.min(r.length - 2, Math.floor(klemm(u, 0, r.length - 1))), t = weich(.28, .80, u - i), a = r[i], b = r[i + 1];
  return { x: mix(a.x, b.x, t), y: mix(a.y, b.y, t), w: mix(a.w, b.w, t), h: Math.exp(mix(Math.log(a.h), Math.log(b.h), t)) };
}

export function zustand(u) {
  const auf = weich(1.40, 1.80, u) * (1 - weich(3.46, 3.86, u));
  return {
    oben: mix(1.80, -.42, auf), auf, // Höhe, bis zu der die vordere Hälfte abgetragen ist
    hohl: weich(1.72, 1.86, u), fuell: mix(1.27, 1.80, weich(1.85, 2.02, u)),
    bohr: mix(1.80, .80, weich(2.40, 2.60, u)), gewebe: mix(1.30, -.36, weich(2.54, 2.71, u)),
    gutta: mix(-.32, .745, weich(2.72, 2.90, u)), aufbau: mix(.70, 1.85, weich(2.92, 3.16, u)),
    nah: weich(.45, .85, u) * (1 - weich(1.25, 1.55, u)),
  };
}

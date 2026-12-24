/*
 * Wo steht welches Bauteil? Eine Stelle für beide: den Lichtrechner (quelle-manufaktur/werk) und die Seite (werk3d.js).
 * Maße in Metern, Ursprung = Mitte der Kabine auf dem Hallenboden, x nach rechts, z zum Betrachter.
 */
export const BUEHNE = { x: 0.9, z: -31.4 };
export const LINIE = { x: -4.35, y: 0.90, ein: -22.7, saege: -28.0, aus: -34.0 };
export const BRETT = 1.94 / 15;                                   // Deckbreite, 15 Reihen ergeben die Wandhöhe
export const SOCKEL = 0.08;
export const FUGE = 0.004;                                        // so viel nimmt das Sägeblatt je Schnitt weg
export const STUECKE = [1.96, 1.96, 0.62, 0.44, 0.104];           // Zuschnitt der Planke, mit vier Sägefugen zusammen 5,10 m
export const SCHNITTE = STUECKE.map((_, i) => STUECKE.slice(0, i).reduce((a, b) => a + b + FUGE, 0));

/* ---------- Drehen ---------- */
export const quat = (x, y, z, w) => { const s = Math.sin(w / 2); return [x * s, y * s, z * s, Math.cos(w / 2)]; };
export const mal = (a, b) => [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0], a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]];
export const dreh = (q, v) => { const [x, y, z, w] = q, [a, b, c] = v, ix = w * a + y * c - z * b, iy = w * b + z * a - x * c, iz = w * c + x * b - y * a, iw = -x * a - y * b - z * c; return [ix * w - iw * x - iy * z + iz * y, iy * w - iw * y - iz * x + ix * z, iz * w - iw * z - ix * y + iy * x]; };
export const EINS = [0, 0, 0, 1];
export function kugelweg(a, b, t) {
  let d = a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3], s = 1; if (d < 0) { d = -d; s = -1; }
  let p = 1 - t, q = t; if (d < 0.9995) { const w = Math.acos(d), n = Math.sin(w); p = Math.sin((1 - t) * w) / n; q = Math.sin(t * w) / n; }
  const r = [0, 1, 2, 3].map((i) => a[i] * p + b[i] * q * s), l = Math.hypot(...r); return r.map((x) => x / l);
}
const R90 = Math.PI / 2;

/* Baugruppen: Mittelpunkt im fertigen Zustand. Grundriss wie im Planer (site/planer/js/sauna3d.js) */
export const GRUPPEN = {
  sockel: [0, 0.04, 0], links: [-0.945, 1.05, 0], rechts: [0.945, 1.05, 0], hinten: [0, 1.05, -0.945], decke: [0, 2.06, 0], front: [0, 1.05, 0.97],
  glas: [-0.33, 1.0, 0.972], tuer: [0.471, 1.0, 0.972], bankO: [0, 0.92, -0.6075], bankL: [-0.67, 0.48, 0.251], bankU: [0, 0.48, -0.185], ofen: [-0.14, 0.42, 0.58], gitter: [-0.14, 0.44, 0.58], steine: [-0.14, 1.05, 0.58], relief: [0, 1.45, -0.865], klein: [-0.87, 1.64, 0.42], einzel: [0, 0, 0],
  platte: [2.9, 0.13, -0.3], halter: [-2.0, 0.05, 0.8], palette1: [-1.0, 0.07, -0.6], palette2: [1.5, 0.07, 0.35], palette3: [1.75, 0.07, -1.25], palette4: [0.2, 0.07, 1.35], boecke: [0, 0.3, 0], lager: [0, 0.03, 0],
};
/* Paletten: Mitte x/z, Breite, Tiefe */
export const PALETTEN = { palette1: [-1.0, -0.6, 2.1, 2.1], palette2: [1.5, 0.35, 2.0, 1.05], palette3: [1.75, -1.25, 2.15, 0.85], palette4: [0.2, 1.35, 1.2, 0.8] };
/* Wandelement um seine Unterkante gekippt: w = 0 steht, w = 1 liegt auf den Böcken, Außenseite unten */
const ACHSE = { links: [0, 0, 1, 1, -1.0, 0], rechts: [0, 0, 1, -1, 1.0, 0], hinten: [1, 0, 0, -1, 0, -1.0] };
export const BOCK = 0.62;
export const TISCH = { links: [-2.31, -0.7], rechts: [2.31, -0.1], hinten: [0, -2.31] };   // Mitte der Bockpaare
export function gekippt(g, w) {
  const [ax, ay, az, s, hx, hz] = ACHSE[g], q = quat(ax, ay, az, s * w * R90), h = [hx, SOCKEL, hz], c = GRUPPEN[g], v = dreh(q, c.map((x, i) => x - h[i]));
  const weg = 0.34 * w * w, hoch = (BOCK - SOCKEL) * w * w * (3 - 2 * w), seit = g === 'hinten' ? 0 : TISCH[g][1] * w * w;
  return { p: [h[0] + v[0] + Math.sign(hx) * weg, h[1] + v[1] + hoch, h[2] + v[2] + Math.sign(hz) * weg + seit], q };
}
/* Feste Lagen der Baugruppen: P verpackt, X Zukaufteile herausgetreten */
export const NEIGUNG = 0.1;                                       // so lehnt die Glasfront am Transportgestell
const liegt = quat(1, 0, 0, -R90), front = { p: [1.75, 1.117, -1.15], q: quat(1, 0, 0, -NEIGUNG) }, mit = (g, L) => ({ p: dreh(L.q, GRUPPEN[g].map((x, i) => x - GRUPPEN.front[i])).map((x, i) => x + L.p[i]), q: L.q });
export const LAGEN = {
  P: {
    links: { p: [-1.0, 0.2005, -0.6], q: quat(0, 0, 1, R90) }, hinten: { p: [-1.0, 0.3125, -0.6], q: mal(quat(0, 1, 0, R90), liegt) }, rechts: { p: [-1.0, 0.4245, -0.6], q: quat(0, 0, 1, -R90) },
    sockel: { p: [-1.0, 0.5215, -0.6], q: EINS }, decke: { p: [-1.0, 0.634, -0.6], q: quat(0, 0, 1, 2 * R90) }, relief: { p: [-1.0, 0.697, -0.6], q: liegt },   // Dach kopfüber, die Relieftafel liegt darin
    bankO: { p: [1.5, 0.216, 0.105], q: EINS }, bankU: { p: [1.5, 0.206, 0.63], q: EINS }, bankL: { p: [0.78, 0.332, 0.26], q: EINS },
    front, glas: mit('glas', front), tuer: mit('tuer', front), ofen: { p: [-0.11, 0.466, 1.35], q: EINS }, gitter: { p: [-0.11, 0.486, 1.35], q: EINS }, steine: { p: [0.5, 0.235, 1.48], q: EINS }, klein: { p: [0.5, 0.276, 1.15], q: EINS },
  },
  X: { ofen: { p: [1.0, 0.33, 2.0], q: quat(0, 1, 0, -0.3) }, glas: { p: [-1.7, 0.921, 0.35], q: quat(0, 1, 0, 0.3) }, tuer: { p: [-2.3, 0.918, 1.2], q: quat(0, 1, 0, 0.55) } },
};
LAGEN.X.steine = { p: dreh(LAGEN.X.ofen.q, [0, GRUPPEN.steine[1] - GRUPPEN.ofen[1], 0]).map((x, i) => x + LAGEN.X.ofen.p[i]), q: LAGEN.X.ofen.q };
export const gruppenlage = (lage, g) => (lage === 'T' && ACHSE[g] ? gekippt(g, 1) : LAGEN[lage]?.[g] ?? { p: GRUPPEN[g], q: EINS });
/* Leisten, Lehnen und Stützen liegen beim Verpacken als Bündel auf den Bänken: [x, z, halbe Höhe] je Fach */
const BUENDEL = [[0, 0.33, 0.0225], [0.3, -0.27, 0.0425], [0.3, -0.24, 0.0425], [0.3, -0.21, 0.0425], [0.3, -0.18, 0.0425], [0.03, -0.13, 0.0225], [0.03, -0.09, 0.0225], [-0.05, -0.04, 0.035], [0.3, -0.04, 0.035], [0.56, -0.13, 0.0225], [0.53, -0.09, 0.0225], [0.65, -0.04, 0.035], [0.3, 0.06, 0.035], [0.65, 0.06, 0.0225], [-0.05, 0.06, 0.035]];
export function verpackt(fach, achse) { const [x, z, h] = BUENDEL[fach], [px, pz] = PALETTEN.palette2; return { p: [px + x, (z > 0.03 ? 0.26 : 0.27) + h, pz + z], q: achse === 0 ? EINS : achse === 1 ? quat(0, 0, 1, R90) : quat(0, 1, 0, R90) }; }

/* Zugeschnittene Teile, nach Sorten auf Lagerhölzern ausgelegt. n: laufende Nummer in der Sorte */
export const SORTEN = {
  aussen: { x: -2.95, z: -2.8, breit: 5, b: 0.146, h: 0.0215, d: 0.019, q: quat(0, 0, 1, R90) }, inner: { x: -2.05, z: -2.8, breit: 5, b: 0.146, h: 0.0175, d: 0.015, q: quat(0, 0, 1, R90) },
  holz: { x: 1.75, z: -2.3, breit: 7, b: 0.075, h: 0.062, d: 0.06, q: null }, latte: { x: 2.36, z: -2.3, breit: 5, b: 0.058, h: 0.018, d: 0.015, q: null }, espe: { x: 3.0, z: -2.3, breit: 5, b: 0.105, h: 0.031, d: 0.028, q: null },
};
/* achse: Richtung der Faser im fertigen Zustand (0 x, 1 y, 2 z), flach: Achse der Brettstärke */
export function ausgelegt(sorte, n, achse, flach) {
  const s = SORTEN[sorte], r = Math.floor(n / s.breit), i = n % s.breit;
  const p = [s.x + (i - (s.breit - 1) / 2) * s.b, 0.062 + s.d / 2 + r * s.h, s.z + (((n * 7) % 5) - 2) * 0.006];
  // Faser nach z drehen, Brettstärke nach y
  let q = EINS;
  if (achse === 0) q = quat(0, 1, 0, R90); else if (achse === 1) q = quat(1, 0, 0, R90);
  const f = dreh(q, [0, 1, 2].map((k) => +(k === flach))); if (Math.abs(f[0]) > 0.5) q = mal(quat(0, 0, 1, R90), q);
  return { p, q };
}

/* Planke und Wandstück. Stück i: Lage auf der Einlaufseite (ganz), im Auslauf (geschnitten), in der Wand */
const flachLiegend = mal(quat(0, 0, 1, -R90), EINS);              // Sichtseite nach oben
const LUECKE = 0.1;
export function planke(i, lage, vor = 0) {
  const x = LINIE.x + BRETT / 2 - 0.12 - BUEHNE.x, y = LINIE.y + 0.0095, m = SCHNITTE[i] + STUECKE[i] / 2;
  if (lage === 'S') return { p: [x, y, LINIE.ein - 0.02 - (5.1 - m) - vor - BUEHNE.z], q: flachLiegend };       // Stück 0 läuft voraus
  return { p: [x, y, LINIE.aus + 0.12 + m + i * LUECKE - BUEHNE.z], q: flachLiegend };
}
/* Das Stück Holz in der Sägefuge i: hält die Planke bis zum Schnitt zusammen, danach ist es Staub */
export const fugenlage = (i, vor = 0) => ({ p: [LINIE.x + BRETT / 2 - 0.12 - BUEHNE.x, LINIE.y + 0.0095, LINIE.ein - 0.02 - 5.1 + SCHNITTE[i + 1] - FUGE / 2 - vor - BUEHNE.z], q: flachLiegend });
/* Vorschub, bei dem das Blatt genau zwischen Stück i und i+1 steht (Stück 0 läuft voraus) */
export const vorschub = (i) => LINIE.ein - 0.02 - 5.1 + SCHNITTE[i + 1] - FUGE / 2 - LINIE.saege;
export const SPREIZ = [-0.30, -0.13, 0.055, 0.185, 0.32];         // gelöste Schichten, quer zur Wand
export const wandlage = (schicht, offen) => ({ p: [SPREIZ[schicht] * offen, 0, 0], q: EINS });

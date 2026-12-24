/*
 * Alles, was sich auf der Seite bewegt: die KUBUS in Einzelteilen, die Planke mit dem Wandstück, Blatt und Schieber der Säge.
 * Jedes Bauteil hat eine Nummer; seine Lage je Bauzustand steht in site/assets/js/werklagen.js.
 */
import { zw, saat, zuf, FARBE, HOLZ, v3, lage, quader, scheibe, rohr, ecke, dreieck, viereck, lin, MITTEL, DUNKEL, GRAFIT, GRAU, ROST } from './halle.js';
import { BRETT as P, SOCKEL, GRUPPEN, BUEHNE, LINIE, LAGEN, PALETTEN, TISCH, SORTEN, NEIGUNG } from '/assets/js/werklagen.js';
import { wandteile } from './wandstueck.js';

export const MATERIAL = { farbe: 0, holz: 1, fichte: 2, hirn: 3, faser: 4, folie: 5, metall: 6, glut: 7, planke: 8, glas: 9, stein: 10, band: 11 };
const neu = () => ({ pos: [], nrm: [], uv: [], ton: [], alb: [], glut: [], probe: [], idx: [], mat: [], teil: [] });
export const saetze = { kabine: neu(), planke: neu(), saege: neu() };
export const bauteile = [];                                     // { satz, name, gruppe, c, sorte?, n?, achse?, flach?, folge? }
const zaehler = {};

function bauteil(satz, name, gruppe, baue, extra = {}, mat = null) {
  const s = saetze[satz], a = s.pos.length / 3; baue(s);
  const b = s.pos.length / 3, mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9], nr = bauteile.length;
  for (let i = a; i < b; i++) for (let k = 0; k < 3; k++) { mn[k] = Math.min(mn[k], s.pos[i * 3 + k]); mx[k] = Math.max(mx[k], s.pos[i * 3 + k]); }
  const c = extra.c ?? mn.map((x, k) => (x + mx[k]) / 2);
  for (let i = a; i < b; i++) {
    for (let k = 0; k < 3; k++) { s.pos[i * 3 + k] -= c[k]; s.probe[i * 3 + k] -= c[k]; }
    if (s.mat.length <= i) s.mat.push(mat != null ? MATERIAL[mat] : s.glut[i * 3] > 0 ? MATERIAL.glut : s.ton[i * 4 + 3] > 0 ? MATERIAL.holz : MATERIAL.farbe);
    s.teil.push(nr); if (mat === 'faser') for (let k = 0; k < 3; k++) s.ton[i * 4 + k] *= 0.8;   // Farbe steckt schon in der Textur
  }
  const e = { satz, name, gruppe, c, ...extra }; if (e.sorte) { zaehler[e.sorte] ??= 0; e.n = zaehler[e.sorte]++; }
  bauteile.push(e); return e;
}
const k = (s, x, y, z, a, b, c, st, o = {}) => quader(s, lage(x, y, z, o.ry, o.rz, o.rx), [a, b, c], st, { fase: 0.003, seg: 0.2, ...o });

/* Balken von A nach B */
const balken = (s, A, B, b, h, st, o = {}) => { const d = B.map((x, i) => x - A[i]), l = Math.hypot(...d); quader(s, lage(...A.map((x, i) => x + d[i] / 2), Math.atan2(d[0], d[2]), 0, -Math.asin(d[1] / l)), [b, h, l], st, { fase: 0.003, seg: 0.2, ...o }); };
/* Spanngurt entlang eines Linienzugs, achse 0: läuft quer (x/y), achse 2: läuft in die Tiefe (z/y) */
const gurtzug = (s, achse, fest, pk) => pk.slice(1).forEach((q, i) => { const p = pk[i], e = (u) => (achse === 0 ? [u[0], u[1], fest] : [fest, u[1], u[0]]), d = Math.hypot(q[0] - p[0], q[1] - p[1]); if (d > 0.002) achse === 0 ? k(s, (p[0] + q[0]) / 2, (p[1] + q[1]) / 2, fest, d, 0.004, 0.04, ROST, { rz: Math.atan2(q[1] - p[1], q[0] - p[0]), fase: 0 }) : balken(s, e(p), e(q), 0.04, 0.004, ROST, { fase: 0 }); });

/* Die KUBUS. Grundriss wie im Planer und auf der Seite Saunen (site/planer/js/sauna3d.js, quelle/saunen/szene.js):
 * Bank oben und unten hinten quer, Seitenteil unten links, Ofen mit Holzgitter vorn, Festglas links, Tür rechts mit Bändern rechts. */
/* Ofen 32 × 32 cm, 93 cm hoch, ringsum 10 cm Luft, Gitter innen 52 × 52, außen 56 × 56 cm: für alle Seiten verbindlich */
export const OFEN = { x: -0.14, z: 0.58, oben: 1.029 };
export function baueKabine() {
  saat(4711);
  const H0 = SOCKEL, HW = 1.94, hell = () => zw(0.86, 1.05), OX = OFEN.x, OZ = OFEN.z, SW = FARBE('#242224'), LICHT = { ...FARBE('#ffffff'), glut: [1, 0.72, 0.42] };
  // Bodenelement: Sockelrahmen, Platte, Fliesen unter dem Ofen (rundum gut 10 cm größer als das Gitter), sonst Lattenrost
  const FL = [OX - 0.38, 0.2, OX + 0.38, 0.93], OO = OFEN.oben;
  bauteil('kabine', 'sockel', 'sockel', (s) => {
    for (const a of [-1, 1]) { k(s, 0, 0.04, a * 0.965, 1.98, 0.08, 0.05, DUNKEL); k(s, a * 0.965, 0.04, 0, 0.05, 0.08, 1.88, DUNKEL); } k(s, 0, 0.066, 0, 1.86, 0.02, 1.86, FARBE('#4d4843'), { seg: 0.3, fase: 0 });
    const fx = (FL[2] - FL[0]) / 2, fz = (FL[3] - FL[1]) / 2; for (const i of [0, 1]) for (const j of [0, 1]) k(s, FL[0] + (i + 0.5) * fx, 0.087, FL[1] + (j + 0.5) * fz, fx - 0.004, 0.024, fz - 0.004, FARBE('#8d8982', zw(0.92, 1.06)), { fase: 0.0015, seg: 0.09 });
    const n = 18, b = 1.82 / n; for (let i = 0; i < n; i++) { const z = -0.89 + (i + 0.5) * b, st = HOLZ('innen', zw(0.8, 0.95)); for (const [u, v] of z > FL[1] ? [[-0.885, FL[0] - 0.006], [FL[2] + 0.006, 0.885]] : [[-0.885, 0.885]]) k(s, (u + v) / 2, 0.088, z, v - u, 0.024, b - 0.012, st, { seg: 0.13 }); }
  });
  // Drei Wandelemente. e: Richtung entlang der Wand, a: nach außen
  const WAND = { links: { ax: 2, vor: -1, l: 2.0, m: 0 }, rechts: { ax: 2, vor: 1, l: 2.0, m: 0 }, hinten: { ax: 0, vor: -1, l: 1.78, m: 0 } };
  for (const [g, w] of Object.entries(WAND)) {
    const quer = w.ax === 2 ? 0 : 2, L = w.l;
    // t: Abstand der Mitte einer Schicht von der Außenkante
    const ort = (e, y, t, le, h, d) => { const p = [0, y, 0], m = [0, h, 0]; p[w.ax] = e; p[quer] = w.vor * (1.0 - t); m[w.ax] = le; m[quer] = d; return [p, m]; };
    const stab = (name, folge, e, y, t, le, h, d, st, sorte, o = {}) => {
      const [p, m] = ort(e, y, t, le, h, d), achse = le > h ? w.ax : 1;
      return bauteil('kabine', name, g, (s) => k(s, ...p, ...m, st, o), { sorte, achse, flach: quer, folge });
    };
    for (let i = 0; i < 15; i++) stab('aussen', i, 0, H0 + (i + 0.5) * P, 0.0095, L, P - 0.0012, 0.019, HOLZ('innen', hell()), 'aussen', { fase: 0.0035 });
    let n = 0; for (const y of [H0 + 0.0225, H0 + HW - 0.0225]) stab('staender', n++, 0, y, 0.049, L, 0.045, 0.06, HOLZ('innen', zw(0.86, 1)), 'holz', { fase: 0.002 });
    const felder = 4, z = Array.from({ length: felder + 1 }, (_, i) => -L / 2 + 0.0225 + (i * (L - 0.045)) / felder);
    for (const e of z) stab('staender', n++, e, H0 + HW / 2, 0.049, 0.045, HW - 0.09, 0.06, HOLZ('innen', zw(0.9, 1.04)), 'holz', { fase: 0.002 });
    for (let i = 0; i < felder; i++) { // zwei Matten je Feld, leicht wellig und eine Spur tiefer als die Ständer; die Textur ist grob gelegt, damit die Fasern auch von weitem zu sehen sind
      const e0 = (z[i] + z[i + 1]) / 2; bauteil('kabine', 'daemm', g, (s) => { const h = (HW - 0.092) / 2; for (const a of [-1, 1]) { const [p, m] = ort(e0, H0 + HW / 2 + a * h / 2, 0.0455, (L - 0.045) / felder - 0.047, h - 0.005, 0.051), ab = s.pos.length / 3; k(s, ...p, ...m, { art: null, farbe: lin('#a9834f'), mituv: true }, { fase: 0.008, seg: 0.09, uvs: (x, v, l) => { const q = [0, 1, 2].filter((y) => y !== x); return [l[q[0]] / 0.6 + i * 0.37 + a * 0.21, l[q[1]] / 0.6 + i * 0.23]; } });
        for (let j = ab; j < s.pos.length / 3; j++) { const y = s.pos[j * 3 + 1], u = s.pos[j * 3 + w.ax], f = 0.98 + 0.14 * Math.sin(y * 9.7 + i * 2.1) * Math.sin(u * 23 + i) + 0.1 * Math.sin(y * 31 + u * 17); [0.96, 0.8, 0.6].forEach((c, x) => { s.ton[j * 4 + x] = f * c; }); } } }, { folge: i }, 'faser'); }
    { const [p, m] = ort(0, H0 + HW / 2, 0.0797, L, HW, 0.0012); bauteil('kabine', 'folie', g, (s) => k(s, ...p, ...m, FARBE('#c9ccce'), { fase: 0, seg: 0.1, uvs: (a, v, l) => { const q = [0, 1, 2].filter((x) => x !== a); return [l[q[0]] * 1.3, l[q[1]] * 1.3]; } }), {}, 'folie'); }
    { const [p, m] = ort(0, H0 + HW * 0.55, 0.0805, L - 0.004, 0.075, 0.0006); bauteil('kabine', 'alutape', g, (s) => k(s, ...p, ...m, FARBE('#dfe1e2'), { fase: 0, seg: 0.2 }), {}, 'band'); }
    z.forEach((e, i) => stab('latte', i, e, H0 + HW / 2, 0.0884, 0.04, HW, 0.0145, HOLZ('innen', zw(0.92, 1.04)), 'latte', { fase: 0.0015 }));
    const li = w.ax === 2 ? 1.88 : 1.78;
    for (let i = 0; i < 15; i++) stab('inner', i, 0, H0 + (i + 0.5) * P, 0.1032, li, P - 0.0012, 0.015, HOLZ('innen', hell()), 'inner', { fase: 0.0035, seg: 0.1 });
  }
  // Decke: Tafel mit Brettern innen und Blende außen herum, seitlich je eine Blende mit Lichtleiste dahinter
  bauteil('kabine', 'decke', 'decke', (s) => {
    for (let i = 0; i < 14; i++) k(s, 0, 2.029, -0.93 + i * 0.143, 1.86, 0.016, 0.141, HOLZ('innen', hell()), { fase: 0.003, seg: 0.13 });
    k(s, 0, 2.066, 0, 1.96, 0.055, 1.96, FARBE('#4a4744'), { seg: 0.3 });
    for (const a of [-1, 1]) { k(s, a * 1.004, 2.066, 0, 0.022, 0.092, 2.05, HOLZ('innen', 0.98)); k(s, 0, 2.066, a * 1.014, 1.99, 0.092, 0.022, HOLZ('innen', 1.0)); k(s, a * 0.83, 1.945, -0.097, 0.018, 0.08, 1.494, HOLZ('innen', 0.98), { seg: 0.12 }); for (const z of [-0.7, 0, 0.5]) k(s, a * 0.83, 2.0, z, 0.018, 0.045, 0.05, HOLZ('innen', 0.9)); }
    k(s, 0, 1.945, -0.835, 1.678, 0.08, 0.018, HOLZ('innen', 0.98), { seg: 0.12 }); for (const x of [-0.6, 0, 0.6]) k(s, x, 2.0, -0.835, 0.05, 0.045, 0.018, HOLZ('innen', 0.9));   // die Blende läuft hinten weiter, sonst endet sie frei vor der Rückwand
  });
  bauteil('kabine', 'licht', 'decke', (s) => { for (const a of [-1, 1]) k(s, a * 0.858, 1.93, -0.1, 0.02, 0.012, 1.46, LICHT, { fase: 0 }); }, { c: GRUPPEN.decke });
  // Front: außen Fichte, links Festglas, rechts die Tür, darüber die Blenden aus unserer Planke
  bauteil('kabine', 'frontrahmen', 'front', (s) => {
    for (const a of [-1, 1]) { k(s, a * 0.845, H0 + 0.97, 0.962, 0.088, 1.94, 0.074, HOLZ('innen', 0.96)); for (const x of [0.8505, 0.9505]) k(s, a * x, H0 + 0.97, 1.008, 0.097, 1.94, 0.016, HOLZ('innen', zw(0.93, 1.04))); k(s, a * 0.793, H0 + 0.905, 0.972, 0.014, 1.81, 0.05, SW); }
    k(s, 0, H0 + 1.875, 0.955, 1.6, 0.13, 0.05, HOLZ('innen', 0.92)); k(s, 0, H0 + 1.803, 0.972, 1.6, 0.014, 0.05, SW); k(s, 0, H0 + 0.014, 0.972, 1.6, 0.028, 0.05, SW); k(s, 0.14, H0 + 0.905, 0.972, 0.03, 1.81, 0.05, SW);
  });
  bauteil('kabine', 'blende', 'front', (s) => { k(s, 0.488, H0 + 1.875, 0.99, 0.62, P, 0.019, HOLZ('innen', 1.03)); k(s, -0.313, H0 + 1.875, 0.99, 0.972, P, 0.019, HOLZ('innen', 0.98)); });
  bauteil('kabine', 'glas', 'glas', (s) => scheibe(s, lage(-0.3305, H0 + 0.912, 0.972), [0.907, 1.766, 0.008]), { c: GRUPPEN.glas }, 'glas');
  bauteil('kabine', 'tuer', 'tuer', (s) => scheibe(s, lage(0.471, H0 + 0.912, 0.972), [0.626, 1.76, 0.008]), { c: GRUPPEN.tuer }, 'glas');
  // Bänder rechts, außen eine Edelstahlstange, innen ein Holzgriff
  bauteil('kabine', 'beschlag', 'tuer', (s) => { const E = FARBE('#a9a7a2'); for (const y of [0.31, 1.51]) { k(s, 0.757, H0 + y, 0.984, 0.062, 0.085, 0.016, E); k(s, 0.757, H0 + y, 0.962, 0.062, 0.085, 0.012, E); rohr(s, [0.794, H0 + y - 0.045, 0.996], [0.794, H0 + y + 0.045, 0.996], 0.01, E, 12); }
    rohr(s, [0.215, H0 + 0.55, 1.022], [0.215, H0 + 1.35, 1.022], 0.0125, E, 14); rohr(s, [0.215, H0 + 0.78, 0.922], [0.215, H0 + 1.12, 0.922], 0.015, FARBE('#8a5a35'), 14); for (const y of [0.83, 1.07]) rohr(s, [0.215, H0 + y, 0.93], [0.215, H0 + y, 1.02], 0.007, E, 8); }, { c: GRUPPEN.tuer });
  // Bänke aus Espe: Latten von unten verschraubt, Rahmen auf Wandleisten, Stützen vorn
  const espe = (t = zw(1.0, 1.1)) => ({ ...HOLZ('innen', t), stich: [0.99, 1.02, 1.08] }), latten = (g, x0, x1, z0, z1, y, n) => {
    const b = (z1 - z0 + 0.012) / n; for (let i = 0; i < n; i++) bauteil('kabine', 'latte-bank', g, (s) => k(s, (x0 + x1) / 2, y, z0 + b * (i + 0.5) - 0.006, x1 - x0, 0.028, b - 0.012, espe(), { fase: 0.004, seg: 0.13 }), { sorte: 'espe', achse: 0, flach: 1, folge: i });
  };
  const gestell = (g, x0, x1, z0, z1, y, frei) => bauteil('kabine', 'bankrahmen', g, (s) => {
    const st = espe(0.96); for (const z of [z0 + 0.03, z1 - 0.036]) k(s, (x0 + x1) / 2, y - 0.05, z, x1 - x0, 0.07, 0.04, st); for (const x of x1 - x0 > 1 ? [x0 + 0.1, (x0 + x1) / 2, x1 - 0.1] : [x0 + 0.05, x1 - 0.06]) k(s, x, y - 0.05, (z0 + z1) / 2, 0.04, 0.06, z1 - z0 - 0.1, st);
    k(s, (x0 + x1) / 2, y - 0.045, z1 - 0.004, x1 - x0, 0.09, 0.022, espe(1.05), { seg: 0.08 }); if (frei) k(s, x1 - 0.004, y - 0.045, (z0 + z1) / 2 - 0.008, 0.022, 0.09, z1 - z0 - 0.02, espe(1.05), { seg: 0.08 });
  }, { folge: -1 });
  const YO = 0.945, YU = 0.505;
  gestell('bankU', -0.88, 0.88, -0.415, 0.045, YU); latten('bankU', -0.88, 0.88, -0.415, 0.045, YU + 0.014, 4);
  gestell('bankL', -0.88, -0.46, 0.057, 0.445, YU, true); latten('bankL', -0.88, -0.46, 0.057, 0.445, YU + 0.014, 4);
  gestell('bankO', -0.88, 0.88, -0.88, -0.335, YO); latten('bankO', -0.88, 0.88, -0.88, -0.335, YO + 0.014, 5);
  bauteil('kabine', 'licht', 'bankO', (s) => k(s, 0, YO - 0.09, -0.372, 1.2, 0.008, 0.014, LICHT, { fase: 0 }), { folge: -1 });
  // Einzelteile, die beim Verpacken im Bündel liegen: Wandleisten, Stützen, Rückenlehnen
  let fach = 0; const einzel = (name, zu, x, y, z, a, b, c, st, o) => { const m = [a, b, c]; bauteil('kabine', name, 'einzel', (s) => k(s, x, y, z, a, b, c, st, o), { zu, pack: fach++, achse: m.indexOf(Math.max(...m)), c: [x, y, z] }); };
  einzel('leiste', 'bankO', 0, YO - 0.107, -0.872, 1.7, 0.045, 0.034, espe(0.94));
  for (const a of [-1, 1]) einzel('lehne', 'relief', a * 0.876, 1.36, -0.35, 0.024, 0.085, 1.05, espe(), { seg: 0.12 }); for (const a of [-1, 1]) einzel('lehne', 'relief', a * 0.876, 1.23, -0.35, 0.024, 0.085, 1.05, espe(), { seg: 0.12 });
  for (const a of [-1, 1]) { einzel('leiste', 'bankO', a * 0.872, YO - 0.107, -0.6, 0.034, 0.045, 0.5, espe(0.94)); einzel('leiste', 'bankU', a * 0.872, YU - 0.107, -0.19, 0.034, 0.045, 0.42, espe(0.94)); einzel('stuetze', 'bankU', a * 0.66, 0.261, -0.012, 0.07, 0.317, 0.045, espe(0.98)); einzel('stuetze', 'bankO', a * 0.66, 0.697, -0.392, 0.07, 0.325, 0.045, espe(0.98)); }
  einzel('leiste', 'bankL', -0.872, YU - 0.107, 0.25, 0.034, 0.045, 0.36, espe(0.94)); einzel('stuetze', 'bankL', -0.565, 0.261, 0.408, 0.07, 0.317, 0.045, espe(0.98));
  // Relieftafel aus gespaltenem Holz, links und rechts von Licht gefasst
  bauteil('kabine', 'relief', 'relief', (s) => {
    const br = 1.2, x0 = -br / 2, u0 = 1.0, u1 = 1.9, n = 16, rh = (u1 - u0) / n; k(s, 0, (u0 + u1) / 2, -0.884, br - 0.006, u1 - u0 - 0.006, 0.008, FARBE('#1c130d'), { fase: 0, seg: 0.4 });
    for (let r = 0; r < n; r++) for (let x = x0; x < x0 + br - 0.01;) { let w = Math.min(zw(0.1, 0.34), x0 + br - x); if (x0 + br - x - w < 0.07) w = x0 + br - x; const d = zw(0.022, 0.046); k(s, x + w / 2, u0 + (r + 0.5) * rh, -0.88 + d / 2, w - 0.003, rh - 0.003, d, HOLZ('fichte', zw(0.5, 0.74)), { fase: 0.004, seg: 0.16 }); x += w; }
  }, { c: GRUPPEN.relief });
  bauteil('kabine', 'licht', 'relief', (s) => { for (const a of [-1, 1]) k(s, a * 0.606, 1.445, -0.878, 0.008, 0.85, 0.012, LICHT, { fase: 0 }); }, { c: GRUPPEN.relief });
  bauteil('kabine', 'thermometer', 'klein', (s) => { k(s, -0.874, 1.64, 0.42, 0.03, 0.16, 0.12, HOLZ('thermo')); k(s, -0.857, 1.64, 0.42, 0.008, 0.1, 0.085, FARBE('#e8e3d8'), { fase: 0.002 }); }, { c: GRUPPEN.klein });
  // Ofen, Steine und das Schutzgitter aus Latten an vier Pfosten, so hoch wie der Ofen
  bauteil('kabine', 'ofen', 'ofen', (s) => {
    const F = FARBE('#2b2a2c'), R = 0.16, yo = OO - 0.075; k(s, OX, 0.12, OZ, 0.26, 0.042, 0.26, DUNKEL); k(s, OX, (0.14 + yo) / 2, OZ, 2 * R, yo - 0.14, 2 * R, F, { fase: 0.016, seg: 0.1 }); for (let i = 0; i < 9; i++) k(s, OX, 0.27 + i * 0.03, OZ + R + 0.002, 0.22, 0.01, 0.006, FARBE('#151415'), { fase: 0 });
    k(s, OX, yo + 0.007, OZ, 2 * R, 0.02, 2 * R, DUNKEL); for (const a of [-1, 1]) { k(s, OX + a * (R - 0.01), OO - 0.03, OZ, 0.02, 0.06, 2 * R, DUNKEL); k(s, OX, OO - 0.03, OZ + a * (R - 0.01), 2 * R - 0.04, 0.06, 0.02, DUNKEL); }
  }, { c: GRUPPEN.ofen });
  bauteil('kabine', 'steine', 'steine', (s) => {
    for (let i = 0; i < 40; i++) { const w = zuf() * 6.28, r = Math.sqrt(zuf()), h = i < 26 ? 0 : i < 36 ? 1 : 2, x = OX + Math.cos(w) * r * (0.11 - h * 0.03), z = OZ + Math.sin(w) * r * (0.11 - h * 0.03), y = OO - 0.016 + h * 0.042 + zuf() * 0.018; stein(s, x, y, z, zw(0.032, 0.046), FARBE(['#77736e', '#66625e', '#85807a', '#5c5855'][i % 4])); }
  }, { c: GRUPPEN.steine }, 'stein');
  bauteil('kabine', 'gitter', 'gitter', (s) => {
    for (let i = 0; i < 11; i++) for (const a of [-1, 1]) { const y = 0.17 + (i * (OO - 0.203)) / 10; k(s, OX, y, OZ + a * 0.27, 0.56, 0.066, 0.02, HOLZ('thermo', zw(0.8, 1)), { fase: 0.005, seg: 0.13 }); k(s, OX + a * 0.27, y, OZ, 0.02, 0.066, 0.52, HOLZ('thermo', zw(0.8, 1)), { fase: 0.005, seg: 0.13 }); }
    for (const a of [-1, 1]) for (const c of [-1, 1]) k(s, OX + a * 0.245, (OO + 0.1) / 2, OZ + c * 0.245, 0.03, OO - 0.1, 0.03, FARBE('#1d1b1c'));
  }, { c: GRUPPEN.gitter });
  // Bodenplatte der GARTEN, nur beim Zukauf zu sehen
  bauteil('kabine', 'platte', 'platte', (s) => { const [x, , z] = GRUPPEN.platte; k(s, x, 0.13, z, 1.9, 0.24, 1.7, FARBE('#a5a29b'), { fase: 0.012, seg: 0.12 }); k(s, x, 0.012, z, 2.06, 0.024, 1.86, FARBE('#7d7a74'), { fase: 0.004, seg: 0.2 }); }, { c: GRUPPEN.platte });
  // Standklötze mit Nut für die beiden Scheiben
  bauteil('kabine', 'halter', 'halter', (s) => { for (const [g, d] of [['glas', 0.3], ['tuer', 0.2]]) { const { p: [x, , z] } = LAGEN.X[g], w = { glas: 0.3, tuer: 0.55 }[g]; for (const a of [-d, d]) for (const c of [-1, 1]) quader(s, lage(x + a * Math.cos(w) + c * 0.073 * Math.sin(w), 0.045, z - a * Math.sin(w) + c * 0.073 * Math.cos(w), w), [0.07, 0.09, 0.13], HOLZ('fichte', 0.85), { fase: 0.004 }); } }, { c: GRUPPEN.halter });
  // Paletten mit Gurten
  const PA = PALETTEN, palette = (g) => { const [x, z, b, t] = PA[g]; bauteil('kabine', 'palette', g, (s) => { const n = Math.round(t / 0.15); for (let i = 0; i < n; i++) k(s, x, 0.134, z - t / 2 + (i + 0.5) * (t / n), b, 0.02, t / n - 0.035, HOLZ('fichte', zw(0.78, 0.95)), { fase: 0.002 }); for (const a of [-1, 0, 1]) { k(s, x + a * (b / 2 - 0.05), 0.07, z, 0.09, 0.108, t, HOLZ('fichte', 0.82)); k(s, x + a * (b / 2 - 0.05), 0.008, z, 0.1, 0.016, t, HOLZ('fichte', 0.75)); } }, { c: GRUPPEN[g] }); };
  for (const g of Object.keys(PA)) palette(g);
  const gurt = (g, zuege) => bauteil('kabine', 'gurt', g, (s) => zuege.forEach(([a, f, pk]) => gurtzug(s, a, f, pk)), { c: GRUPPEN[g] });
  { const [x, z] = PA.palette1; gurt('palette1', [-0.55, 0.45].map((d) => [0, z + d, [[x - 1.02, 0.13], [x - 1.02, 0.684], [x - 0.845, 0.793], [x + 0.845, 0.793], [x + 1.02, 0.684], [x + 1.02, 0.13]]])); }
  { const [x, z] = PA.palette2, zug = (d, pk) => [2, x + d, pk.map(([a, y]) => [z + a, y])], B1 = [[-0.53, 0.13], [-0.53, 0.273], [-0.29, 0.358], [-0.16, 0.358], [0.09, 0.334], [0.35, 0.308], [0.518, 0.262], [0.518, 0.13]];
    gurt('palette2', [zug(-0.72, [[-0.53, 0.13], [-0.53, 0.273], [-0.3, 0.388], [0.12, 0.388], [0.518, 0.262], [0.518, 0.13]]), zug(0.12, B1), zug(0.62, B1)]); }
  { const [x, , z] = LAGEN.P.ofen.p; gurt('palette4', [[0, z, [[x - 0.284, 0.13], [x - 0.284, OO + 0.049], [x + 0.284, OO + 0.049], [x + 0.284, 0.13]]]]); }
  // Kartons für Steine und Kleinteile, oben offen bzw. geschlossen
  bauteil('kabine', 'karton', 'palette4', (s) => {
    const P1 = [LAGEN.P.steine.p[0], LAGEN.P.steine.p[2]], PP = FARBE('#b08a5e'), y = 0.146; for (const a of [-1, 1]) { k(s, P1[0] + a * 0.222, y + 0.12, P1[1], 0.006, 0.24, 0.36, PP, { fase: 0, seg: 0.12 }); k(s, P1[0], y + 0.12, P1[1] + a * 0.18, 0.45, 0.24, 0.006, PP, { fase: 0, seg: 0.12 }); k(s, P1[0] + a * 0.275, y + 0.215, P1[1], 0.006, 0.12, 0.35, FARBE('#bb9668'), { rz: a * 1.08, fase: 0, seg: 0.12 }); }
    k(s, P1[0], y + 0.004, P1[1], 0.44, 0.006, 0.35, PP, { fase: 0 }); const P2 = [LAGEN.P.klein.p[0], LAGEN.P.klein.p[2]]; k(s, P2[0], y + 0.13, P2[1], 0.36, 0.26, 0.3, FARBE('#b8936a'), { fase: 0.003, seg: 0.12 }); k(s, P2[0], y + 0.2605, P2[1], 0.36, 0.001, 0.05, FARBE('#d8c6a2'), { fase: 0 }); k(s, P2[0], y + 0.23, P2[1] + 0.1505, 0.05, 0.06, 0.001, FARBE('#d8c6a2'), { fase: 0 });
  }, { c: GRUPPEN.palette4 });
  // Transportgestell: Die Glasfront lehnt daran, unten stehen Klötze davor, oben hält ein Gurt
  bauteil('kabine', 'reff', 'palette3', (s) => {
    const [fx, fy, fz] = LAGEN.P.front.p, U = [0, Math.cos(NEIGUNG), -Math.sin(NEIGUNG)], N = [0, Math.sin(NEIGUNG), Math.cos(NEIGUNG)], e = (x, u, n) => [fx + x, fy + U[1] * u + N[1] * n, fz + U[2] * u + N[2] * n], st = () => HOLZ('fichte', zw(0.8, 0.92));
    for (const x of [-0.86, 0, 0.86]) { balken(s, e(x, -0.965, -0.085), e(x, 0.62, -0.085), 0.07, 0.07, st()); const fuss = [fx + x, 0.18, PA.palette3[1] - PA.palette3[3] / 2 + 0.05]; balken(s, e(x, 0.45, -0.12), fuss, 0.06, 0.05, st()); balken(s, [fx + x, 0.17, fuss[2]], [fx + x, 0.17, fz + 0.2], 0.07, 0.05, st()); }
    for (const u of [-0.6, 0.5]) k(s, fx, fy + U[1] * u - N[1] * 0.136, fz + U[2] * u - N[2] * 0.136, 1.9, 0.09, 0.03, st(), { rx: -NEIGUNG });
    for (const x of [-0.8, 0.8]) k(s, fx + x, 0.175, fz + 0.185, 0.16, 0.06, 0.05, st());
    for (const a of [-1, 1]) for (const u of [-0.95, 0.945]) k(s, ...e(a * 0.985, u, 0.008), 0.05, 0.12, 0.125, FARBE('#b08a5e'), { rx: -NEIGUNG, fase: 0 });
    for (const u of [0.3]) { const p = [e(-1.012, u, -0.1), e(-1.012, u, 0.052), e(1.012, u, 0.052), e(1.012, u, -0.1)]; for (let i = 0; i < 3; i++) balken(s, p[i], p[i + 1], 0.004, 0.04, ROST, { fase: 0 }); }
  }, { c: GRUPPEN.palette3 });
  // Böcke unter den Wandelementen: Balken, vier Beine, oben und unten verbunden
  const bock = (s, x, z, l, quer) => {
    const M = (a, y, c) => (quer ? [x + c, y, z + a] : [x + a, y, z + c]), st = () => HOLZ('fichte', zw(0.8, 0.92)); balken(s, M(-l / 2, 0.585, 0), M(l / 2, 0.585, 0), 0.07, 0.07, st());
    for (const a of [-1, 1]) { const e = a * (l / 2 - 0.16); for (const c of [-1, 1]) balken(s, M(e, 0.6, c * 0.048), M(e, 0.0, c * 0.2), 0.05, 0.045, st()); balken(s, M(e + a * 0.045, 0.2, -0.17), M(e + a * 0.045, 0.2, 0.17), 0.05, 0.022, st()); } balken(s, M(-l / 2 + 0.16, 0.225, 0), M(l / 2 - 0.16, 0.225, 0), 0.03, 0.05, st());
  };
  for (const g of ['links', 'rechts', 'hinten']) bauteil('kabine', 'boecke', 'boecke', (s) => { const [x, z] = TISCH[g]; for (const d of [-0.62, 0.62]) g === 'hinten' ? bock(s, x, z + d, 1.7, false) : bock(s, x + d, z, 1.9, true); }, {});
  bauteil('kabine', 'lager', 'lager', (s) => { for (const o of Object.values(SORTEN)) for (const z of [-0.65, 0.65]) k(s, o.x, 0.03, o.z + z, o.breit * o.b + 0.06, 0.06, 0.07, HOLZ('fichte', 0.75)); }, { c: GRUPPEN.lager });
}
/* Zwanzigflach, jede Fläche einmal geteilt */
const KUGEL = (() => {
  const g = (1 + Math.sqrt(5)) / 2, e = [[-1, g, 0], [1, g, 0], [-1, -g, 0], [1, -g, 0], [0, -1, g], [0, 1, g], [0, -1, -g], [0, 1, -g], [g, 0, -1], [g, 0, 1], [-g, 0, -1], [-g, 0, 1]].map((x) => v3(...x).normalize()), aus = [];
  for (const f of [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]]) {
    const [a, b, c] = f.map((i) => e[i]), m = (p, q) => p.clone().add(q).normalize(), x = m(a, b), y = m(b, c), z = m(c, a); aus.push(a, x, z, x, b, y, z, y, c, x, y, z);
  }
  return aus;
})();
/* Lavastein: verbeultes Zwanzigflach */
function stein(s, x, y, z, r, st) {
  const p = KUGEL, mk = [zw(0.8, 1.2), zw(0.65, 0.95), zw(0.8, 1.2)], dw = zuf() * 6, merk = new Map();
  for (let i = 0; i < p.length; i += 3) {
    const e = [0, 1, 2].map((j) => { const v = p[i + j].clone(), key = v.toArray().map((q) => q.toFixed(3)).join(); if (!merk.has(key)) merk.set(key, zw(0.78, 1.12)); v.multiplyScalar(r * merk.get(key)); return v3(v.x * mk[0], v.y * mk[1], v.z * mk[2]).applyAxisAngle(v3(0, 1, 0), dw).add(v3(x, y, z)); });
    const n = e[1].clone().sub(e[0]).cross(e[2].clone().sub(e[0])).normalize(); if (n.dot(e[0].clone().sub(v3(x, y, z))) < 0) n.negate();
    const id = e.map((v) => ecke(s, st, v, n, [0, 0], v.clone().addScaledVector(n, 0.002))); dreieck(s, ...id, n);
  }
}

/* Planke und Wandstück: Netze aus wandstueck.js übernehmen */
const ALB = { fichte: lin('#dcbd90'), planke: lin('#dcbd90'), hirn: lin('#bf9a6c'), faser: lin('#a9834f'), folie: [0.72, 0.73, 0.74], band: [0.78, 0.79, 0.8], schraube: [0.3, 0.29, 0.28] };
const ALS = { fichte: 'fichte', planke: 'planke', hirn: 'hirn', faser: 'faser', folie: 'folie', band: 'band', schraube: 'metall' };
export function bauePlanke() {
  for (const t of wandteile()) bauteil('planke', t.name, /^(stueck|fuge)/.test(t.name) ? 'planke' : 'wand', (s) => {
    for (const [m, n] of Object.entries(t.netze)) for (let i = 0; i < n.pos.length / 3; i++) {
      const o = i * 3, N = [n.nor[o], n.nor[o + 1], n.nor[o + 2]], h = Math.max(0.62, n.col[o]);
      s.idx.push(s.pos.length / 3); for (let q = 0; q < 3; q++) { s.pos.push(n.pos[o + q]); s.nrm.push(N[q]); s.probe.push(n.pos[o + q] + N[q] * 0.0016); }
      s.uv.push(n.uv[i * 2], n.uv[i * 2 + 1]); s.ton.push(h, h, h, 1); s.alb.push(...ALB[m].map((x) => x * h)); s.glut.push(0, 0, 0); s.mat.push(MATERIAL[ALS[m]]);
    }
  }, { schicht: t.schicht, stueck: t.stueck ?? -1, ...(t.fuge != null ? { fuge: t.fuge } : {}) });
}
/* Bewegte Teile der Säge, Maße in Hallenkoordinaten relativ zur Bühne */
export function baueBlatt() {
  const x = LINIE.x - BUEHNE.x, z = LINIE.saege - BUEHNE.z, y = LINIE.y;
  bauteil('saege', 'blatt', 'blatt', (s) => {
    const r = 0.25, n = 48, F = FARBE('#c3c6c8');
    for (const d of [-1, 1]) { const N = v3(0, 0, d), m = ecke(s, F, v3(0, 0, d * 0.0018), N, [0, 0], v3(0, 0, d * 0.006)), ring = []; for (let i = 0; i <= n * 2; i++) { const w = (i / (n * 2)) * Math.PI * 2, q = i % 2 ? r : r - 0.013; ring.push([0.33, 0.66, 1].map((f) => { const P0 = v3(Math.cos(w) * q * f, Math.sin(w) * q * f, d * 0.0018); return ecke(s, F, P0, N, [0, 0], P0.clone().addScaledVector(N, 0.004)); })); }
      for (let i = 0; i < n * 2; i++) { dreieck(s, m, ring[i][0], ring[i + 1][0], N); viereck(s, ring[i][0], ring[i][1], ring[i + 1][1], ring[i + 1][0], N); viereck(s, ring[i][1], ring[i][2], ring[i + 1][2], ring[i + 1][1], N); } }
    rohr(s, [0, 0, -0.02], [0, 0, 0.02], 0.045, GRAFIT, 20);
  }, { c: [0, 0, 0], ort: [x + 0.02, y - 0.4, z] }, 'metall');
  bauteil('saege', 'schieber', 'schieber', (s) => { quader(s, lage(-0.36, 0.115, 0), [0.15, 0.09, 0.26], GRAFIT, { fase: 0.008, seg: 0.1 }); quader(s, lage(-0.2, 0.1, -0.07), [0.24, 0.03, 0.05], GRAU, { fase: 0.003, seg: 0.1 }); quader(s, lage(-0.09, 0.055, -0.08), [0.05, 0.1, 0.03], ROST, { fase: 0.003, seg: 0.1 }); }, { c: [0, 0, 0], ort: [x, y, LINIE.ein - 0.02 - BUEHNE.z + 0.09] });
  bauteil('saege', 'druck', 'druck', (s) => { for (const a of [-1, 1]) { quader(s, lage(0, 0.06, a * 0.16), [0.2, 0.03, 0.16], GRAFIT, { fase: 0.004, seg: 0.1 }); rohr(s, [0, 0.07, a * 0.16], [0, 0.3, a * 0.16], 0.016, GRAU, 12); } }, { c: [0, 0, 0], ort: [x, y, z] });
}

/*
 * Werkhalle der Seite Manufaktur: gleiche Halle, gleiche Maschinen wie auf der Hauptseite, aber mit freier Bühne in der Mitte
 * und einer Kappanlage links. Alles, was sich bewegt, steht in kabine.js und planke.js.
 */
import { W, teil, zw, FARBE, HOLZ, v3, lage, kasten, quader, rohr, flaeche, karte, licht, himmel, werkbank, stapel, kreuzstapel, kreissaege, walze, ruf,
  kleinteile, werkzeugwagen, bandsaege, staenderbohrer, fraestisch, plattenhobel, schwenkkran, werkzeugwand, regal, lehnen,
  DUNKEL, GRAFIT, GRAU, ROST, BLAU, GELB, GRUEN, CREME, go2 } from './halle.js';

export const BUEHNE = { x: 0.9, z: -31.4, b: 9.6, t: 8.4 };          // Mitte der Kabine und Fläche mit eigenen Bodenschatten
export const LINIE = { x: -4.35, y: 0.90, ein: -22.7, saege: -28.0, aus: -34.0 };   // Kappanlage, läuft in Richtung Fenster
const BET = [0.48, 0.465, 0.44];

export function baueHalle() {
  const p = teil('halle'), q = teil('klein'), wand = FARBE('#d5d2cb'), stahl = FARBE('#c3c1bc'), tief = W.za - W.ze, br = W.xr - W.xl;
  karte('boden', [W.xl, 0, W.za], [br, 0, 0], [0, 0, -tief], BET, 0.05);
  karte('wand', [W.xl, 0, W.za], [0, 0, -tief], [0, W.h, 0], [0.66, 0.645, 0.61], 0.09); flaeche(p, [W.xr, 0, W.ze], [0, 0, tief], [0, W.h, 0], wand, 0.6);
  flaeche(p, [W.xl, W.h, W.ze], [br, 0, 0], [0, 0, tief], FARBE('#bdbab3'), 0.6);
  flaeche(p, [W.xr, go2(), W.za], [-br, 0, 0], [0, W.h - go2(), 0], wand, 0.6);
  // Richtung Ausstellung: die Glaswand, dahinter die helle Halle
  himmel(p, [W.xr, 0, W.za + 0.3], [-br, 0, 0], [0, go2(), 0], 2);
  for (let i = 0; i <= 6; i++) kasten(p, W.xl + (br * i) / 6, go2() / 2, W.za - 0.05, 0.06, go2(), 0.1, FARBE('#2a2829'), { seg: 0.6, fase: 0 });
  licht([(W.xl + W.xr) / 2, go2() / 2, W.za + 0.1], [br / 2, 0, 0], [0, go2() / 2, 0], [0, 0, -1], [0.62, 0.61, 0.58], 0);
  // Rückwand mit hohen Fenstern
  flaeche(p, [W.xl, 0, W.ze], [br, 0, 0], [0, 1.3, 0], wand, 0.5); flaeche(p, [W.xl, 4.7, W.ze], [br, 0, 0], [0, W.h - 4.7, 0], wand, 0.5);
  for (let i = 0; i < 7; i++) {
    const z = W.ze, x = W.xl + 1.45 + i * 2.85, b = 2.1;
    kasten(p, x - 1.425, 3, z, 0.75, 3.4, 0.2, wand, { fase: 0.002, seg: 0.4 });
    himmel(p, [x - b / 2, 1.3, z - 0.02], [b, 0, 0], [0, 3.4, 0], 8, 1);
    licht([x, 3.2, z + 0.03], [b / 2, 0, 0], [0, 1.4, 0], [0, 0, 1], [4.4, 4.6, 4.8], 0);
    for (const y of [1.33, 2.45, 3.57, 4.67]) kasten(p, x, y, z + 0.02, b, 0.05, 0.05, FARBE('#2a2829'), { seg: 0.5 });
    for (const a of [-1, 0, 1]) kasten(p, x + a * (b / 2 - 0.02), 3, z + 0.02, 0.045, 3.4, 0.05, FARBE('#2a2829'), { seg: 0.5 });
  }
  // Fachwerkbinder, Pfetten, Oberlichter, Lichtbänder
  for (let i = 0; i < 5; i++) {
    const z = W.za - 1.6 - i * 3.5, u = 4.55, o = 5.35;
    kasten(p, (W.xl + W.xr) / 2, u, z, br, 0.1, 0.1, stahl, { seg: 0.7 }); kasten(p, (W.xl + W.xr) / 2, o, z, br, 0.12, 0.12, stahl, { seg: 0.7 }); kasten(p, W.xl + 0.09, 2.68, z, 0.18, 5.36, 0.2, stahl, { seg: 0.5 });
    for (let j = 0; j < 14; j++) { const a = W.xl + j * (br / 14), b = a + br / 14, d = j % 2; quader(p, lage((a + b) / 2, (u + o) / 2, z, 0, (d ? -1 : 1) * Math.atan2(o - u, b - a)), [Math.hypot(b - a, o - u), 0.055, 0.055], stahl, { seg: 0.8, fase: 0.002 }); }
    for (const x of [-7.6, -5.4, -3.2, -1, 1.2, 3.4, 5.6, 7.8]) {
      const zl = z - 1.75 + (Math.round(x * 5) % 2 ? 0.5 : -0.3), y = 4.42;
      kasten(p, x, y, zl, 0.07, 0.05, 1.9, FARBE('#e4e2dd'), { seg: 1, fase: 0 }); kasten(p, x, y - 0.03, zl, 0.058, 0.012, 1.86, { ...FARBE('#ffffff'), glut: [6, 5.8, 5.4] }, { fase: 0, seg: 3 });
      licht([x, y - 0.04, zl], [0.029, 0, 0], [0, 0, 0.93], [0, -1, 0], [16, 15.4, 14.2], 0); for (const a of [-0.7, 0.7]) kasten(q, x, 5, zl + a, 0.008, 1.1, 0.008, DUNKEL, { fase: 0, seg: 2 });
    }
    if (i < 4) for (const x of [6.4, -1.6]) { himmel(p, [x, W.h - 0.02, z - 0.6], [2.2, 0, 0], [0, 0, -2.3], 1); licht([x + 1.1, W.h - 0.03, z - 1.75], [1.1, 0, 0], [0, 0, 1.15], [0, -1, 0], [3.2, 3.35, 3.5], 0); }
  }
  for (const x of [-8, -6.6, -5.2, -3.8, -2.4, 1.4, 2.8, 4.2, 5.6, 9.4]) kasten(p, x, 5.52, (W.za + W.ze) / 2, 0.08, 0.2, tief, FARBE('#a9a7a2'), { fase: 0, seg: 1.4 });
  for (const [x, y] of [[-6.9, 4.7], [0.2, 4.72], [6.6, 4.74]]) rohr(p, [x, y, W.za - 0.2], [x, y, W.ze + 0.3], 0.022, FARBE('#d6d5d1'), 6, 12);
  for (const y of [1.1, 2.9, 4.4]) kasten(p, W.xl + 0.035, y, (W.za + W.ze) / 2, 0.07, 0.05, tief, FARBE('#c9c6bf'), { fase: 0, seg: 0.8 });
  // Absaugung: Hauptrohr, der Abgang über der Kappsäge im Ziegelrot der Marke
  const silber = FARBE('#c4c3bf'), za = LINIE.saege;
  rohr(p, [-7.8, 4.1, W.za - 5], [-7.8, 4.1, W.ze + 0.4], 0.11, silber, 14, 14); rohr(p, [-7.8, 4.1, za - 0.1], [9.8, 4.1, za - 0.1], 0.1, silber, 14, 18);
  rohr(p, [LINIE.x - 0.12, 4.1, za - 0.1], [LINIE.x - 0.12, 1.66, za - 0.1], 0.07, ROST, 14, 8); rohr(p, [7.6, 4.1, za - 0.1], [7.6, 1.35, za - 0.1], 0.07, silber, 12, 8); rohr(p, [-7.8, 4.1, W.za - 6.2], [-7.8, 2.2, W.za - 6.2], 0.07, silber, 12, 8);
  schwenkkran(p, 5.35, W.za - 15.6, 2.7);
  const bank = (x, d, ry, l, b, n = 7, w = p) => { werkbank(w, x, W.za - d, ry, l, b); if (n) kleinteile(q, lage(x, 0, W.za - d, ry), l, b, n); };
  // Linke Seite: Werkbankzeile, Werkzeugwände, Regale, lehnende Bretter, Maschinen
  for (const [d, l] of [[6.0, 2.5], [9.4, 2.7], [12.4, 2.5]]) bank(-8.35, d, 1.571, l, 0.75, 9, q);
  for (const [d, l, h] of [[4.0, 2.6, 1.3], [7.3, 2.9, 1.5], [10.7, 2.9, 1.5]]) werkzeugwand(q, W.xl + 0.24, W.za - d, 1.571, l, h, 1.12);
  regal(q, W.xl + 0.45, W.za - 14.9, 1.571, 1.7, 5); lehnen(q, W.xl + 0.25, W.za - 16.6, 1.571, 7, 1.7, 2.9); lehnen(q, W.xl + 0.25, W.za - 2.2, 1.571, 5, 1.3, 2.3);
  bandsaege(q, -7.3, W.za - 7.6, 0.95); staenderbohrer(q, -7.6, W.za - 13.9, 0.9, FARBE('#5b6a5f')); werkzeugwagen(q, -6.7, W.za - 11.0, 1.3, 0); werkzeugwagen(q, -7.0, W.za - 3.3, 1.45, 1);
  stapel(p, -7.0, W.za - 5.35, 1.571, 2.6, 1.0, 7, 'fichte');
  // Rückwand
  for (const x of [-6.3, 2.4]) bank(x, 17.1, 0, 2.4, 0.8, 10, q);
  for (const x of [-6.13, -3.28, 2.42, 5.27]) werkzeugwand(q, x, W.ze + 0.13, 0, 0.66, 1.9, 1.35, 1.3);
  regal(q, -8.1, W.ze + 0.4, 0, 1.6, 2); regal(q, 0.9, W.ze + 0.4, 0, 1.5, 2); lehnen(q, -4.3, W.ze + 0.2, 0, 8, 1.6, 2.7); lehnen(q, 4.6, W.ze + 0.2, 0, 7, 1.5, 2.6); lehnen(q, -0.9, W.ze + 0.2, 0, 7, 1.7, 1.9);
  const schrank = ruf(q, lage(7.4, 0, W.ze + 0.45)); schrank(0, 0.95, 0, [1.3, 1.9, 0.6], BLAU, { fase: 0.01, seg: 0.35 });
  for (const a of [-0.32, 0.32]) { schrank(a, 0.95, 0.305, [0.6, 1.76, 0.012], FARBE('#3c4d68'), { seg: 0.35 }); for (let i = 0; i < 4; i++) schrank(a, 1.6 - i * 0.05, 0.314, [0.34, 0.016, 0.004], DUNKEL); }
  // Rechte Seite: Stapel, Maschinen, Bretterregal
  stapel(p, 7.6, W.za - 6.4, 1.571, 2.8, 1.1, 9, 'fichte'); stapel(p, 7.6, W.za - 9.7, 1.571, 2.8, 1.1, 7, 'thermo'); kreuzstapel(p, 6.7, W.za - 3.6, -0.1, 1.5, 7);
  kreissaege(p, 7.9, W.za - 13, 1.57); fraestisch(q, 8.3, W.za - 15.6, -1.4); staenderbohrer(q, 9.9, W.za - 14.4, -1.4); bandsaege(q, 9.7, W.za - 11.8, -1.2); werkzeugwagen(q, 6.6, W.za - 14.9, -1.1, 1);
  for (let j = 0; j < 4; j++) { for (let i = 0; i < 6; i++) kasten(p, W.xr - 0.55, 0.6 + j * 0.85 + (i > 2 ? 0.05 : 0), W.za - 3.6 - (i % 3) * 0.02 - j * 0.1, 0.24 - (i % 3) * 0.02, 0.04, 4.4, HOLZ(j % 2 ? 'innen' : 'fichte', zw(0.88, 1.05)), { seg: 0.8 }); for (let i = 0; i < 4; i++) kasten(p, W.xr - 0.5, 0.55 + j * 0.85, W.za - 1.8 - i * 1.3, 0.8, 0.06, 0.06, FARBE('#a8452e', 0.8), {}); }
  for (let i = 0; i < 4; i++) kasten(p, W.xr - 0.1, 1.9, W.za - 1.8 - i * 1.3, 0.08, 3.8, 0.08, FARBE('#4a4e50'), { seg: 0.8 });
  werkzeugwand(q, W.xr - 0.05, W.za - 9.4, -1.571, 2.8, 1.5, 1.12); werkzeugwand(q, W.xr - 0.05, W.za - 14.6, -1.571, 2.8, 1.5, 1.12); lehnen(q, W.xr - 0.25, W.za - 12, -1.571, 6, 1.5, 2.8);
}

/* Kappanlage mit Schubsystem: Rollenbahn, Schieber auf der Führung, Sägekasten (Blatt kommt von unten), Auslauf */
export function baueSaege() {
  const p = teil('saege'), g = teil('saege-glas'), { x, y, ein, saege, aus } = LINIE, hell = FARBE('#c9cbc9'), grau = FARBE('#8d9294'), o = { fase: 0.004, seg: 0.24 };
  const rolle = 0.034, yr = y - rolle, br = 0.52;
  const bahn = (za, ze, xm, n) => {
    const l = Math.abs(ze - za), m = (za + ze) / 2;
    for (const s of [-1, 1]) kasten(p, xm + s * (br / 2 + 0.03), yr - 0.012, m, 0.045, 0.11, l, hell, { fase: 0.004, seg: 0.16 });
    for (let i = 0; i < n; i++) { const z = za + Math.sign(ze - za) * (0.09 + (i * (l - 0.18)) / (n - 1)); rohr(p, [xm - br / 2, yr, z], [xm + br / 2, yr, z], rolle, FARBE('#b9bcbc'), 14, 4); }
    const f = Math.max(2, Math.round(l / 1.7)); for (let i = 0; i < f; i++) { const z = za + Math.sign(ze - za) * (0.35 + (i * (l - 0.7)) / (f - 1)); for (const s of [-1, 1]) { kasten(p, xm + s * 0.25, (yr - 0.07) / 2, z, 0.07, yr - 0.07, 0.07, GRAFIT, { seg: 0.18 }); kasten(p, xm + s * 0.25, 0.012, z, 0.14, 0.024, 0.14, GRAFIT, {}); } kasten(p, xm, 0.3, z, 0.5, 0.05, 0.05, GRAFIT, o); }
  };
  bahn(ein, saege + 0.42, x, 38); bahn(saege - 0.42, aus, x, 40);
  // Anschlag und Führungsschiene des Schiebers, dahinter Messband
  kasten(p, x - 0.2, y + 0.022, (ein + saege + 0.4) / 2, 0.024, 0.045, ein - saege - 0.5, grau, { seg: 0.16 }); kasten(p, x - 0.2, y + 0.022, (aus + saege - 0.4) / 2, 0.024, 0.045, saege - aus - 0.5, grau, { seg: 0.16 });
  kasten(p, x - 0.36, y + 0.03, (ein + 1.3 + saege + 0.4) / 2, 0.09, 0.12, ein + 1.3 - saege - 0.4, FARBE('#d5d6d3'), { seg: 0.2 }); kasten(p, x - 0.36, y + 0.095, (ein + 1.3 + saege + 0.4) / 2, 0.034, 0.014, ein + 1.3 - saege - 0.44, FARBE('#6d7274'), { seg: 0.3 });
  // Sägekasten: unten der Schrank mit dem Motor, oben die Brücke mit dem Druckzylinder, vorn Klarsicht
  const M = lage(x, 0, saege), k = (a, b, c, s, st, oo = {}) => quader(p, M.clone().multiply(lage(a, b, c, oo.ry, oo.rz, oo.rx)), s, st, { ...o, ...oo });
  k(0, 0.38, 0.0, [0.86, 0.7, 0.8], hell, { fase: 0.014 }); k(0, 0.04, 0, [0.78, 0.08, 0.72], DUNKEL);
  k(0.436, 0.4, 0, [0.012, 0.5, 0.6], FARBE('#b4b7b6'), { fase: 0.004 }); k(0.446, 0.42, 0.2, [0.02, 0.12, 0.03], DUNKEL);
  for (let i = 0; i < 5; i++) k(0.444, 0.24 + i * 0.03, -0.12, [0.006, 0.012, 0.26], GRAFIT, { fase: 0 });
  for (const s of [-1, 1]) k(0, y - 0.087, s * 0.2095, [0.82, 0.17, 0.411], grau, { fase: 0.002 });   // Tisch, dazwischen 8 mm Schlitz für das Blatt
  k(0.413, y - 0.09, 0, [0.008, 0.164, 0.82], grau, { fase: 0.002 });
  walze(p, M, [-0.1, 1.6, -0.1], [-0.1, 1.68, -0.1], 0.095, GRAFIT, 18); k(-0.31, 1.06, 0, [0.06, 0.15, 0.3], GRAFIT, { fase: 0.01 }); k(-0.278, 1.05, 0, [0.006, 0.1, 0.24], FARBE('#0e0d0e'), { fase: 0 });   // Stutzen und Saugmaul der Absaugung
  k(-0.38, 1.16, 0, [0.1, 0.62, 0.8], hell, { fase: 0.012 }); k(-0.02, 1.52, 0, [0.82, 0.16, 0.8], hell, { fase: 0.03 }); k(0.392, 1.52, 0, [0.004, 0.06, 0.5], ROST, { fase: 0 });
  for (const s of [-1, 1]) k(0.37, 1.16, s * 0.385, [0.03, 0.56, 0.03], GRAFIT);
  quader(g, M.clone().multiply(lage(0.386, 1.2, 0)), [0.008, 0.46, 0.72], { ...FARBE('#ffffff'), mituv: true }, { fase: 0, seg: 9, uvs: (a, v, l) => (a ? [0, 0] : [0.5 + l[1] / 0.46, 0.5 + l[2] / 0.72]) });
  walze(p, M, [0, 1.44, 0.16], [0, 1.12, 0.16], 0.038, GRAU, 14); walze(p, M, [0, 1.44, -0.16], [0, 1.12, -0.16], 0.038, GRAU, 14);
  // Schaltpult auf eigener Säule, zeigt den Schnittplan der Planke
  const PU = lage(x + 0.98, 0, saege + 1.02, -0.28), u = (a, b, c, s, st, oo = {}) => quader(p, PU.clone().multiply(lage(a, b, c, 0, oo.rz)), s, st, { ...o, ...oo }), TI = 0.62;
  u(0, 0.4, 0, [0.07, 0.78, 0.07], GRAFIT); u(0, 0.012, 0, [0.3, 0.024, 0.3], GRAFIT); u(0.01, 0.82, 0, [0.05, 0.3, 0.44], GRAFIT, { rz: TI, fase: 0.012 });
  const f = (v, w, h, l, st) => { const n = [Math.cos(TI), Math.sin(TI)], t2 = [-Math.sin(TI), Math.cos(TI)]; u(0.01 + n[0] * 0.028 + t2[0] * v, 0.82 + n[1] * 0.028 + t2[1] * v, w, [0.003, h, l], st, { rz: TI, fase: 0, seg: 0.2 }); }, hl = (c, g) => ({ ...FARBE(c), glut: g });
  f(0, 0, 0.23, 0.38, hl('#cfd8d8', [0.5, 0.54, 0.53])); let w = 0.17; for (const l of [196, 196, 62, 44, 10]) { const b = (l / 508) * 0.34; w -= b / 2; f(0.05, w, 0.036, b - 0.004, hl('#c79a5f', l === 10 ? [0.42, 0.12, 0.07] : [0.5, 0.33, 0.17])); w -= b / 2; }
  for (const [v, b, c] of [[0.0, 0.3, 0.12], [-0.024, 0.24, 0.12], [-0.048, 0.27, 0.12]]) f(v, 0.17 - b / 2 + 0.0, 0.007, b, hl('#5b6466', [c, c * 1.05, c * 1.1])); f(-0.085, 0.12, 0.03, 0.1, hl('#a8452e', [0.42, 0.08, 0.04])); f(-0.085, -0.01, 0.03, 0.1, hl('#8d9294', [0.3, 0.32, 0.33]));
  // Kiste für die Abschnitte neben dem Auslauf
  const K = lage(x + 0.78, 0, aus + 0.75), kk = ruf(p, K); for (const s of [-1, 1]) { kk(s * 0.29, 0.27, 0, [0.022, 0.46, 0.78], HOLZ('fichte', 0.9), { seg: 0.2 }); kk(0, 0.27, s * 0.38, [0.56, 0.46, 0.022], HOLZ('fichte', 0.95), { seg: 0.2 }); } kk(0, 0.05, 0, [0.58, 0.02, 0.76], HOLZ('fichte', 0.7), { seg: 0.2 });
  for (let i = 0; i < 15; i++) kk(zw(-0.17, 0.17), 0.12 + i * 0.025, zw(-0.25, 0.25), [zw(0.1, 0.26), 0.022, 0.13], HOLZ('fichte', zw(0.85, 1.06)), { ry: zw(0, 3), rz: zw(-0.25, 0.25), seg: 0.1, fase: 0.002 });
}

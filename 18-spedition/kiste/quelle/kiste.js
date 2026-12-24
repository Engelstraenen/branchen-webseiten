// Die Heldin: Frachtkiste 2,2 x 2,0 x 2,2 m. Teal gestrichene Tafeln im Fichtenrahmen, Palettenfuß, Winkel, Schrauben, Schablonenzeichen.
// Ursprung unten mittig, Schauseite nach +z.
import { Group } from 'three';
import { ART, SCHRIFT, Satz, schild } from './satz.js';

const HOLZ = '#a58d73', H = { x: [HOLZ, 0.8, 0, ART.holzX], y: [HOLZ, 0.8, 0, ART.holzY], z: [HOLZ, 0.8, 0, ART.holzZ] }, TAFEL = ['#0a434f', 0.6, 0, ART.tafel], ZINK = ['#b9bcb9', 0.42, 0.75, ART.alu], KOPF = ['#9b9d9a', 0.35, 0.85], DUNKEL = ['#2a211a', 0.95, 0];
export const KISTE = { b: 2.2, h: 2.0, t: 2.2, fuss: 0.165 };

/* ---------- Schablonen: weiß auf schwarz, wird als Farbauftrag gelesen ---------- */
const rahmen = (k, b, h) => { k.fillStyle = '#000'; k.fillRect(-4, -4, b + 8, h + 8); k.strokeStyle = k.fillStyle = '#fff'; k.lineJoin = 'round'; };
schild('zerbrechlich', 256, 256, (k, b, h) => {
  rahmen(k, b, h); k.lineWidth = 13; k.beginPath(); k.roundRect(16, 16, b - 32, h - 32, 14); k.stroke();
  k.beginPath(); k.moveTo(80, 48); k.lineTo(176, 48); k.bezierCurveTo(182, 108, 168, 140, 137, 146); k.lineTo(137, 190); k.lineTo(166, 204); k.lineTo(166, 212); k.lineTo(90, 212); k.lineTo(90, 204); k.lineTo(119, 190); k.lineTo(119, 146); k.bezierCurveTo(88, 140, 74, 108, 80, 48); k.fill();
  k.strokeStyle = '#000'; k.lineWidth = 8; k.beginPath(); k.moveTo(136, 44); k.lineTo(122, 74); k.lineTo(140, 90); k.lineTo(124, 120); k.stroke();
});
schild('oben', 256, 256, (k, b, h) => {
  rahmen(k, b, h); k.lineWidth = 13; k.beginPath(); k.roundRect(16, 16, b - 32, h - 32, 14); k.stroke(); k.fillRect(48, 198, 160, 13);
  for (const x of [88, 168]) { k.beginPath(); k.moveTo(x, 46); k.lineTo(x + 34, 98); k.lineTo(x + 11, 98); k.lineTo(x + 11, 184); k.lineTo(x - 11, 184); k.lineTo(x - 11, 98); k.lineTo(x - 34, 98); k.fill(); }
});
schild('ladeschein', 640, 200, (k, b, h) => { rahmen(k, b, h); k.textBaseline = 'middle'; k.font = `800 92px ${SCHRIFT}`; k.fillText('LM 4711', 18, 56); k.font = `600 46px ${SCHRIFT}`; k.fillText('640 KG   220 × 220 × 200', 20, 150); });

export function kiste(B) {
  const s = new Satz(41), z = new Satz(3), { b, h, t, fuss } = KISTE, X = b / 2, Z = t / 2, d = 0.042, br = 0.145, r = 0.006, oben = h, unten = fuss, hoch = oben - unten;
  // Palettenfuß: Laufbretter, Klötze, Querbretter, Deck
  for (const x of [-X + 0.09, 0, X - 0.09]) { s.box(H.z, x, 0.013, 0, 0.13, 0.026, t - 0.02, 0.004); for (const w of [-Z + 0.12, 0, Z - 0.12]) s.box(H.z, x + (w ? 0.002 : 0), 0.076, w, 0.125, 0.1, 0.16, r); }
  for (const w of [-Z + 0.12, 0, Z - 0.12]) s.box(H.x, 0, 0.138, w, b - 0.01, 0.024, 0.13, 0.004);
  for (let i = 0; i < 9; i++) s.box(H.z, -X + 0.13 + i * (b - 0.26) / 8, 0.158, 0, 0.2, 0.018, t - 0.03, 0.003);
  // Innenkern und Tafeln (vier Seiten, Deckel), leicht zurückgesetzt
  const tief = d - 0.004; s.box(DUNKEL, 0, unten + hoch / 2, 0, b - 0.14, hoch - 0.08, t - 0.14);
  for (const k of [-1, 1]) { s.box(TAFEL, 0, unten + hoch / 2, k * (Z - tief - 0.009), b - 0.06, hoch - 0.02, 0.018); s.box(TAFEL, k * (X - tief - 0.009), unten + hoch / 2, 0, 0.018, hoch - 0.02, t - 0.06); }
  s.box(TAFEL, 0, oben - tief - 0.006, 0, b - 0.05, 0.018, t - 0.05);
  const schraube = (x, y, w, a) => s.rolle(KOPF, x, y, w, 0.0085, 0.006, a, 8);
  // Rahmen: Schauseiten (z) mit durchlaufenden Pfosten, Flanken (x) mit Mittelpfosten dazwischen
  for (const k of [-1, 1]) {
    const w = k * (Z - d / 2), wx = k * (X - d / 2), v = k * (Z + 0.001), vx = k * (X + 0.001);
    for (const u of [-1, 1]) { s.box(H.y, u * (X - br / 2), unten + hoch / 2, w, br, hoch, d, r); for (const y of [unten + 0.045, unten + 0.11, oben - 0.045, oben - 0.11]) for (const e of [0.04, 0.105]) schraube(u * (X - e), y, v, 'z'); }
    for (const y of [unten + br / 2, oben - br / 2]) s.box(H.x, 0, y, w, b - 2 * br - 0.004, br, d, r);
    for (const u of [-1, 1]) s.box(H.y, wx, unten + hoch / 2, u * (Z - d - br / 2 + 0.018), d, hoch, br - 0.036, r);
    for (const y of [unten + br / 2, oben - br / 2]) s.box(H.z, wx, y, 0, d, br, t - 2 * d - 2 * br + 0.068, r);
    s.box(H.y, wx, unten + hoch / 2, 0, d, hoch - 2 * br - 0.004, br * 0.92, r); for (const y of [unten + br + 0.03, unten + br + 0.09, oben - br - 0.03, oben - br - 0.09]) for (const e of [-0.035, 0.035]) schraube(vx, y, e, 'x');
    for (const u of [-1, 1]) for (const y of [unten + 0.045, unten + 0.105, oben - 0.045, oben - 0.105]) schraube(vx, y, u * (Z - d - 0.055), 'x');
    // Schrauben entlang der Riegel, halten die Tafel
    for (let i = 1; i < 6; i++) for (const y of [unten + br / 2, oben - br / 2]) schraube(-X + b * i / 6, y, v, 'z'); for (let i = 1; i < 5; i++) for (const u of [-1, 1]) schraube(u * (X - br / 2), unten + br + (hoch - 2 * br) * i / 5, v, 'z');
  }
  // Deckelrahmen
  for (const k of [-1, 1]) { s.box(H.x, 0, oben + 0.004, k * (Z - 0.066), b, 0.03, 0.13, r); s.box(H.z, k * (X - 0.066), oben + 0.004, 0, 0.13, 0.03, t - 0.266, r); }
  s.box(H.z, 0, oben + 0.002, 0, 0.12, 0.03, t - 0.266, r);
  // Verzinkte Eckwinkel oben, Bandstahl unten
  for (const x of [-1, 1]) for (const w of [-1, 1]) for (const y of [oben - 0.055, unten + 0.05]) {
    const e = 0.004, g = 0.13, hy = 0.085; s.box(ZINK, x * (X - g / 2 + e), y, w * (Z + e / 2), g, hy, e, 0.0012); s.box(ZINK, x * (X + e / 2), y, w * (Z - g / 2 + e), e, hy, g, 0.0012);
    for (const q of [0.035, 0.095]) for (const v of [-0.022, 0.022]) { s.dreh(KOPF, [[0.011, 0], [0.009, 0.004], [0.001, 0.006]], x * (X - q), y + v, w * (Z + e), 'z', 10); s.dreh(KOPF, [[0.011, 0], [0.009, 0.004], [0.001, 0.006]], x * (X + e), y + v, w * (Z - q), 'x', 10); }
    if (y > 1) s.box(ZINK, x * (X - g / 2 + e), oben + 0.021, w * (Z - g / 2 + e), g, e, g, 0.0012);
  }
  // Zeichen
  const vorn = Z - tief + 0.0015, a = 0.17, y0 = unten + br + 0.07, zeichen = (name, x, y, br2, ho, seite) => { z.feld(name); const P = (u, v) => (seite === 0 ? [x + u * br2, y + v * ho, vorn] : seite === 2 ? [x - u * br2, y + v * ho, -vorn] : [seite * (X - tief + 0.0015), y + v * ho, x - seite * u * br2]); z.flaeche(['#e9e6da', 0.7, 0], P(0, 0), P(1, 0), P(1, 1), P(0, 1)).feld(); };
  zeichen('oben', X - br - 0.07 - 2 * a - 0.03, y0, a, a, 0); zeichen('zerbrechlich', X - br - 0.07 - a, y0, a, a, 0); zeichen('oben', X - br - 0.07 - 2 * a - 0.03, y0, a, a, 2); zeichen('zerbrechlich', X - br - 0.07 - a, y0, a, a, 2);
  zeichen('ladeschein', -Z + br + 0.2, y0, 0.5, 0.156, -1); zeichen('oben', 0.36, y0, a, a, 1);
  const farbe = B.lackStoff({ druck: true, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, eigen: 0 });
  const g = new Group(), koerper = B.netz(s.fertig(), B.lackStoff({ eigen: 0 })), druck = B.netz(z.fertig(), farbe, { wirft: false }); g.add(koerper, druck); g.name = 'kiste'; return g;
}

// Hafenkran, Spreader und Kaikante in echten Maßen
import { Group } from 'three';
import { ART, Satz, mix, schild, SCHRIFT, zufall } from './satz.js';
import { W } from './modelle_land.js';

const T = ['#20555d', 0.5, 0.05, ART.stahl], TD = ['#173c43', 0.5, 0.05, ART.stahl], GELB = ['#b08a30', 0.5, 0, ART.stahl], SEIL = ['#23282a', 0.55, 0.3, 0], ROST = ['#6f6a64', 0.5, 0.5, ART.stahl], GRUND = ['#2b3133', 0.6, 0.2, ART.stahl], BETON = ['#a59f95', 0.9, 0, ART.beton];
schild('last', 360, 90, (k, b, h) => { k.fillStyle = '#b08a30'; k.fillRect(-4, -4, b + 8, h + 8); k.fillStyle = '#17191a'; k.font = `700 60px ${SCHRIFT}`; k.textAlign = 'center'; k.textBaseline = 'middle'; k.fillText('SWL 41 t', b / 2, h / 2 + 3); });
// Kastenträger mit Flanschen und Steifen zwischen zwei Punkten
function traeger(s, a, b, h, br, w = T, steifen = 0) {
  s.strebe(w, a, b, br, 0, h); const d = [0, 1, 2].map((i) => b[i] - a[i]), l = Math.hypot(...d), u = d.map((x) => x / l);
  for (let i = 1; i < steifen; i++) { const t = i / steifen, p = a.map((x, q) => x + d[q] * t), e = 0.035; s.strebe(w, p.map((x, q) => x - u[q] * e), p.map((x, q) => x + u[q] * e), br + 0.07, 0, h + 0.07); }
}
const gelaender = (s, p, h = 1.1) => { for (let i = 0; i < p.length - 1; i++) { const a = p[i], b = p[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), n = Math.max(1, Math.round(l / 1.1)); for (const y of [h, h * 0.55]) s.strebe(GELB, [a[0], a[1] + y, a[2]], [b[0], b[1] + y, b[2]], 0.045, 7); for (let j = 0; j <= n; j++) { const q = a.map((x, k) => mix(x, b[k], j / n)); s.strebe(GELB, q, [q[0], q[1] + h, q[2]], 0.04, 6); } s.strebe(GELB, [a[0], a[1] + 0.07, a[2]], [b[0], b[1] + 0.07, b[2]], 0.02, 0, 0.12); } };
/* Portalkran: Beine bei x = ±spur, offen nach vorn und hinten, Katzbahn weit über der Kamera */
export function portalkran(B, spur = 8.2) {
  const s = new Satz(61);
  for (const k of [-1, 1]) {
    const x = k * spur; traeger(s, [x, 1.75, -11], [x, 1.75, 8.5], 1.25, 0.95, T, 9); // Fahrträger
    traeger(s, [x, 2.3, -2.6], [x + k * 5.2, 26, 1.5], 1.3, 1.0, T, 12); traeger(s, [x, 2.3, -10.2], [x + k * 5.2, 26, -11.5], 1.1, 0.9, T, 11); traeger(s, [x + k * 0.2, 3.0, -3.4], [x + k * 2.4, 13.2, -10.2], 0.6, 0.55, T, 6);
    traeger(s, [x + k * 0.85, 5.5, -11], [x + k * 0.85, 5.5, -0.6], 0.8, 0.7, T, 8);
    // Laufsteg mit Geländer, Schaltkasten, Leiter, Leitungen
    const bx = x + k * 0.75, by = 6.0; for (let i = 0; i < 22; i++) s.box(ROST, bx, by, -10.8 + i * 0.5, 1.7, 0.05, 0.44, 0.006); for (const e of [-0.86, 0.86]) s.box(TD, bx + e, by - 0.06, -5.6, 0.07, 0.2, 11); gelaender(s, [[bx - k * 0.84, by, -11], [bx - k * 0.84, by, -0.2], [bx + k * 0.84, by, -0.2]]); s.box(['#8d9594', 0.5, 0.2, ART.stahl], bx + k * 0.3, by + 0.95, -7.2, 0.8, 1.8, 1.5, 0.03).box(W.schwarz, bx - k * 0.11, by + 1.2, -7.2, 0.02, 0.5, 0.9, 0.01); s.box(GELB, bx + k * 0.2, by + 0.45, -4.6, 0.6, 0.85, 0.8, 0.03); s.rolle(['#8d9594', 0.5, 0.2, ART.stahl], bx + k * 0.2, by + 0.45, -9.2, 0.35, 1.0, 'z', 24);
    for (const q of [0.52, 0.6]) s.draht(SEIL, [[x - k * q, 2.6, -2.2], [x - k * (q - 2.2), 13, -0.4]], 0.05, 6); for (let i = 0; i < 13; i++) s.strebe(GELB, [x - k * 0.62, 2.0 + i * 0.3, -9.6], [x - k * 0.62, 2.0 + i * 0.3, -10.05], 0.03, 6); for (const q of [-9.6, -10.05]) s.strebe(GELB, [x - k * 0.62, 1.8, q], [x - k * 0.62, 7.0, q], 0.05, 6);
    // Fahrwerke: Schwingen, Räder, Puffer, Warnfarbe
    for (const z of [-9.4, 6.4]) { s.box(TD, x, 1.0, z, 0.8, 0.5, 3.2, 0.05); for (const e of [-1.15, -0.4, 0.4, 1.15]) { s.rolle(ROST, x, 0.42, z + e, 0.36, 0.2, 'x', 28); s.rolle(GRUND, x, 0.42, z + e, 0.15, 0.62, 'x', 14); } s.box(GRUND, x - k * 0.44, 0.75, z, 0.12, 0.4, 2.6, 0.03); s.rolle(GELB, x - k * 0.62, 0.85, z - 0.5, 0.2, 0.36, 'x', 18).rolle(GELB, x - k * 0.62, 0.85, z + 0.6, 0.2, 0.36, 'x', 18); for (let i = 0; i < 6; i++) s.box(i % 2 ? GELB : W.schwarz, x, 1.0, z + (z > 0 ? 1.62 : -1.62), 0.8 - 0.0, 0.5, 0.05).box(i % 2 ? GELB : W.schwarz, x - 0.33 + i * 0.132, 0.8, z + (z > 0 ? 1.65 : -1.65), 0.132, 0.36, 0.04); s.rolle(W.gummi, x, 0.95, z + (z > 0 ? 1.85 : -1.85), 0.16, 0.36, 'z', 16); }
    for (let i = 0; i < 5; i++) s.box(GELB, x - k * 0.49, 1.8, -8 + i * 3.6, 0.03, 0.34, 0.9, 0.005); s.feld('last').flaeche(W.voll, ...(k > 0 ? [[x - 0.485, 1.55, 3.0], [x - 0.485, 1.55, 4.6], [x - 0.485, 1.95, 4.6], [x - 0.485, 1.95, 3.0]] : [[x + 0.485, 1.55, 4.6], [x + 0.485, 1.55, 3.0], [x + 0.485, 1.95, 3.0], [x + 0.485, 1.95, 4.6]])).feld();
  }
  return B.netz(s.fertig());
}
/* Spreader: y = 0 ist die Unterkante der Greifzapfen. Rückgabe Group; Seile reichen bis hoch */
export function spreader(B, hoch = 24) {
  const s = new Satz(71), g = new Group();
  for (const z of [-0.72, 0.72]) { traeger(s, [-2.05, 0.55, z], [2.05, 0.55, z], 0.34, 0.26, T, 5); s.box(TD, 0, 0.55, z, 1.9, 0.42, 0.36, 0.02); }
  for (const x of [-2.12, 2.12]) { traeger(s, [x, 0.5, -1.25], [x, 0.5, 1.25], 0.42, 0.34, T, 5); for (const z of [-1.18, 1.18]) { s.box(TD, x, 0.36, z, 0.42, 0.46, 0.36, 0.03); s.rolle(ROST, x, 0.08, z, 0.06, 0.2, 'y', 12); s.box(ROST, x, 0.0, z, 0.2, 0.05, 0.09, 0.012); s.haut((i, j) => [x + Math.sign(x) * mix(0.2, 0.36, i), mix(0.34, -0.22, i), z + mix(-0.17, 0.17, j)], 1, 1, { stoff: GELB, um: x < 0 }).haut((i, j) => [x + Math.sign(x) * mix(0.215, 0.375, i), mix(0.34, -0.22, i), z + mix(-0.17, 0.17, j)], 1, 1, { stoff: GELB, um: x > 0 }); } }
  for (const x of [-1.05, -0.35, 0.35, 1.05]) traeger(s, [x, 0.6, -0.72], [x, 0.6, 0.72], 0.2, 0.16, T);
  // Aggregat, Schläuche, Kabeltrommel
  s.box(GRUND, -0.15, 0.95, -0.1, 0.8, 0.42, 0.7, 0.03).box(['#7f8988', 0.5, 0.2, ART.stahl], 0.65, 0.92, 0.12, 0.45, 0.36, 0.5, 0.03).rolle(GRUND, -0.85, 0.98, 0.0, 0.17, 0.62, 'z', 20).rolle(ROST, -0.85, 0.98, 0.33, 0.1, 0.1, 'z', 14); const r = zufall(6);
  for (let i = 0; i < 9; i++) { const x = -1.5 + i * 0.36, z = (i % 2 ? 1 : -1) * 0.5, h = 0.86 + 0.16 * r(); s.draht(SEIL, [[x, 0.72, z], [x + 0.1, h, z * 0.8], [x + 0.3, h + 0.05, z * 0.3], [x + 0.42, 0.8, -z * 0.2]], 0.035, 6); }
  for (const z of [-0.9, 0.9]) s.draht(SEIL, [[-2.0, 0.76, z], [-1.2, 0.8, z], [0, 0.78, z], [1.2, 0.8, z], [2.0, 0.76, z]], 0.045, 6); s.feld('last').flaeche(W.voll, [-0.38, 0.46, 0.903], [0.38, 0.46, 0.903], [0.38, 0.65, 0.903], [-0.38, 0.65, 0.903]).feld();
  // Oberflasche mit Seilrollen
  for (const z of [-0.6, 0.6]) traeger(s, [-1.35, 1.45, z], [1.35, 1.45, z], 0.26, 0.2, T, 5); for (const x of [-1.25, 0, 1.25]) traeger(s, [x, 1.45, -0.6], [x, 1.45, 0.6], 0.22, 0.18, T); for (const x of [-1.25, 1.25]) for (const z of [-0.6, 0.6]) { s.strebe(TD, [x, 1.35, z], [x * 1.05, 0.72, z * 1.1], 0.12, 0, 0.09); s.box(GELB, x * 1.12, 1.58, z, 0.32, 0.3, 0.3, 0.03); for (const e of [-0.07, 0.07]) s.dreh(GRUND, [[0.06, -0.03], [0.27, -0.03], [0.24, 0], [0.27, 0.03], [0.06, 0.03]], x * 1.12 + e * 1.6, 1.85, z, 'x', 28); }
  for (const x of [-1.4, 1.4]) for (const z of [-0.6, 0.6]) for (const e of [-0.11, 0.11]) for (const q of [-0.25, 0.25]) s.strebe(SEIL, [x + e, 1.85, z + q], [x * 1.25 + e, hoch, z * 1.6 + q], 0.032, 5);
  // Anschlagketten zur Kiste
  for (const x of [-1, 1]) for (const z of [-1, 1]) { const A = [x * 1.02, 0.4, z * 0.72], b = [x * 0.95, -0.34, z * 0.95]; for (let i = 0; i < 9; i++) { const t = i / 9, u = (i + 1) / 9, p = A.map((v, k) => mix(v, b[k], t)), q = A.map((v, k) => mix(v, b[k], u)); s.strebe(ROST, p, q, i % 2 ? 0.045 : 0.02, 0, i % 2 ? 0.02 : 0.045); } s.box(GELB, b[0], b[1] - 0.02, b[2], 0.12, 0.1, 0.05, 0.015); }
  g.add(B.netz(s.fertig())); return g;
}
export function kaikante(B, { x = 13.4, z0 = -120, z1 = 60 } = {}) { // Kante parallel zu z bei x, Wasser rechts
  const s = new Satz(81), l = z1 - z0, m = (z0 + z1) / 2; s.box(BETON, x - 0.5, -2.4, m, 1.0, 5.1, l, 0.05); s.box(GELB, x - 0.5, 0.155, m, 0.24, 0.01, l); s.box(ROST, x + 0.02, 0.06, m, 0.12, 0.2, l, 0.02);
  for (let z = z0 + 4; z < z1; z += 12) { s.box(W.gummi, x + 0.35, -1.0, z, 0.6, 1.9, 1.5, 0.1); s.box(['#3b4043', 0.6, 0.3, ART.stahl], x + 0.7, -1.0, z, 0.1, 2.2, 1.9, 0.03); const p = z + 6; s.dreh(GELB, [[0.32, 0], [0.32, 0.06], [0.19, 0.1], [0.18, 0.42], [0.3, 0.5], [0.3, 0.62], [0.16, 0.68], [0, 0.68]], x - 1.25, 0.0, p, 'y', 20); }
  return B.netz(s.fertig());
}

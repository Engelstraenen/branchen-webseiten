// Vor der Bugklappe: Hochlader mit Rollenbahn, Luftfrachtpalette, Halle in der Ferne. Maße in Metern, Rollbahn-Oberkante auf y = 0.
import { CylinderGeometry } from 'three';
import { Satz, zufall } from './bausatz_b.js';
const ZINK = ['#9da2a1', 0.42, 0.65, 5], STAHL = ['#c2c5c3', 0.2, 0.95, 0], GRAU = ['#7d8486', 0.5, 0.35, 4], TEAL = ['#0f5e6b', 0.45, 0.1, 4], DUNKEL = ['#2a3033', 0.7, 0.2, 0];
export const BAHN = { von: 26.95, bis: 41, breit: 4.0 };

export function hochlader() {
  const s = new Satz(), L = BAHN.bis - BAHN.von, M = (BAHN.von + BAHN.bis) / 2, r = zufall(3);
  // Deck, Querträger, vier Rollenbahnen
  s.box(['#3d4447', 0.7, 0.2, 4], 0, -0.24, M, 3.72, 0.1, L); for (const x of [-1.32, -0.44, 0.44, 1.32]) for (const d of [-0.405, 0.405]) s.box(ZINK, x + d, -0.10, M, 0.035, 0.17, L, 0.008);
  const n = Math.floor(L / 0.235); for (const x of [-1.32, -0.44, 0.44, 1.32]) for (let i = 0; i < n; i++) { const z = BAHN.von + 0.1 + i * 0.235; s.rein(rolle(0.062, 0.73, z > 31.5 ? 20 : 12), [r() > 0.12 ? '#bdc0be' : '#a9aba8', 0.2 + 0.14 * r(), 0.95, 5], x, -0.066, z); if (z > 29) { s.rolle(DUNKEL, x - 0.38, -0.066, z, 0.026, 0.05, 'x', 8); s.rolle(DUNKEL, x + 0.38, -0.066, z, 0.026, 0.05, 'x', 8); } }
  // Laufstege aus Riffelblech, Seitenführungen in Stücken, Geländer
  s.spiegel(() => {
    s.box(ZINK, 1.9, -0.05, M, 0.1, 0.34, L, 0.012); for (let i = 0; i < 6; i++) { const z = BAHN.von + 1.4 + i * 2.32; s.box(['#b4b8b6', 0.4, 0.55, 5], 1.93, 0.17, z, 0.2, 0.26, 2.05, 0.03); s.box(['#8c9293', 0.45, 0.5, 5], 1.815, 0.17, z, 0.035, 0.1, 1.9, 0.01); for (const d of [-0.8, 0, 0.8]) { s.rolle(DUNKEL, 1.805, 0.1, z + d, 0.045, 0.05, 'x', 12); s.rolle(['#d5d8d6', 0.3, 0.8, 0], 1.93, 0.305, z + d, 0.022, 0.02, 'y', 6); } }
    s.box(['#6f7678', 0.55, 0.4, 4], 2.42, -0.16, M, 0.8, 0.06, L, 0.01); s.box(TEAL, 2.84, -0.24, M, 0.08, 0.34, L, 0.015);
    for (let i = 0; i <= 5; i++) { const z = BAHN.von + 1 + i * 2.55; s.strebe(ZINK, [2.8, -0.1, z], [2.8, 1.0, z], 0.045, 8); } for (const y of [0.5, 1.0]) s.strebe(ZINK, [2.8, y, BAHN.von + 1], [2.8, y, BAHN.von + 13.75], 0.045, 8); s.box(ZINK, 2.8, 0.0, M + 0.3, 0.02, 0.14, L - 1.2);
    // Hubschere und Fahrgestell
    for (const [a, b] of [[28.6, 37.6], [37.6, 28.6]]) s.strebe(TEAL, [1.45, -3.55, a], [1.45, -0.42, b], 0.24); s.box(TEAL, 1.5, -3.6, 33.2, 0.3, 0.34, 11, 0.03); for (const z of [29.4, 36.6]) s.dreh(['#1f2122', 0.9, 0, 0], [[0.28, -0.17], [0.5, -0.17], [0.54, -0.1], [0.54, 0.1], [0.5, 0.17], [0.28, 0.17]], 1.95, -3.76, z, 'x', 24);
  });
  s.box(TEAL, 0, -0.42, M, 3.6, 0.26, L - 0.4, 0.02); s.rolle(['#55595a', 0.8, 0, 0], 0, -0.09, BAHN.von - 0.06, 0.09, 3.7, 'x', 14);
  return s.fertig();
}
function rolle(r, l, n) { const g = new CylinderGeometry(r, r, l, n); g.rotateZ(Math.PI / 2); return g; }

// Luftfrachtpalette 3,18 x 2,44 m, Oberkante auf y = 0.11
export function palette() {
  const s = new Satz(), A = ['#b9bcba', 0.36, 0.75, 5]; s.box(A, 0, 0.055, 0, 3.18, 0.05, 2.6, 0.012); s.spiegel(() => { s.box(A, 1.55, 0.06, 0, 0.09, 0.085, 2.6, 0.015); for (let i = -4; i <= 4; i++) s.box(['#6d7375', 0.45, 0.7, 0], 1.55, 0.106, i * 0.28, 0.04, 0.012, 0.12); }); for (const z of [-1.27, 1.27]) { s.box(A, 0, 0.06, z, 3.18, 0.085, 0.09, 0.015); for (let i = -5; i <= 5; i++) s.box(['#6d7375', 0.45, 0.7, 0], i * 0.28, 0.106, z, 0.12, 0.012, 0.04); }
  return s.fertig();
}

export function hallen() {
  const s = new Satz(), W = ['#c9c6bf', 0.8, 0, 4]; for (const [x, z, b, h, l] of [[-150, -190, 110, 24, 60], [-20, -260, 90, 20, 60], [135, -210, 130, 27, 70]]) { s.box(W, x, h / 2, z, b, h, l); s.box(['#9aa09f', 0.7, 0.1, 0], x, h + 0.8, z, b + 2, 1.6, l + 2); const n = Math.floor(b / 9); for (let i = 0; i < n; i++) s.box(['#8a9192', 0.6, 0.1, 0], x - b / 2 + 6 + i * 9, h * 0.36, z + l / 2 + 0.2, 7.4, h * 0.7, 0.4); }
  for (const x of [-85, 78]) { s.strebe(['#8c9293', 0.6, 0.2, 0], [x, 0, -120], [x, 28, -120], 0.55, 8); s.box(['#8c9293', 0.6, 0.2, 0], x, 28, -120, 5, 0.7, 0.6); } return s.fertig();
}

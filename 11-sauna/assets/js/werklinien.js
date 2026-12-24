/* Grundriss der KUBUS als Zeichnung auf dem Hallenboden, dazu die Kanten der Kabine im Raum. Maße in Metern, Ursprung = Mitte der Kabine. */
export const MASSE = [{ p: [0, 0, 1.78], t: '200' }, { p: [-1.42, 0, 0], t: '200' }, { p: [1.0, 1.05, 1.0], t: '210' }];
export function zeichnung() {
  const pos = [], weg = [], idx = [];
  // art 0 Ziegelrot auf dem Boden, 1 Tinte auf dem Boden, 2 Kante im Raum; a…b Anteil am Zeichenweg
  const band = (P, Q, br, art, a, b) => {
    const d = Q.map((x, i) => x - P[i]), l = Math.hypot(...d), quer = Math.abs(d[1]) > 0.01 ? [[br / 2, 0, 0], [0, 0, br / 2]] : art === 2 ? [[-d[2] / l * br / 2, 0, d[0] / l * br / 2], [0, br / 2, 0]] : [[-d[2] / l * br / 2, 0, d[0] / l * br / 2]];
    for (const q of quer) { const o = pos.length / 3; for (const [E, w] of [[P, a], [Q, b]]) for (const s of [-1, 1]) { pos.push(...E.map((x, i) => x + q[i] * s)); weg.push(w, s, art, 0); } idx.push(o, o + 1, o + 2, o + 1, o + 3, o + 2); }
  };
  const zug = (punkte, br, art, a, b, y = 0.004) => {
    const l = punkte.slice(1).map((p, i) => Math.hypot(...p.map((x, k) => x - punkte[i][k]))), g = l.reduce((x, y2) => x + y2, 0); let s = 0;
    const d3 = (p) => (p.length === 3 ? p : [p[0], y, p[1]]);
    l.forEach((x, i) => { band(d3(punkte[i]), d3(punkte[i + 1]), br, art, a + ((b - a) * s) / g, a + ((b - a) * (s + x)) / g); s += x; });
  };
  const R = 0.022, F = 0.011;
  zug([[-1, 1.02], [-1, -1], [1, -1], [1, 1], [-1.011, 1]], R, 0, 0, 0.5);                         // Außenkante, beginnt dort, wo das Wandstück stand
  zug([[-0.89, 0.92], [-0.89, -0.89], [0.89, -0.89], [0.89, 0.92]], F, 1, 0.34, 0.62); zug([[-0.89, 0.92], [0.89, 0.92]], F, 1, 0.6, 0.68);
  zug([[-0.89, -0.335], [0.89, -0.335]], F, 1, 0.62, 0.74); zug([[-0.89, 0.045], [0.89, 0.045]], F, 1, 0.66, 0.78); zug([[-0.46, 0.045], [-0.46, 0.445], [-0.89, 0.445]], F, 1, 0.72, 0.82);     // Bank oben, Bank unten, Seitenteil unten
  zug([[-0.42, 0.3], [0.14, 0.3], [0.14, 0.86], [-0.42, 0.86], [-0.42, 0.3]], F, 0, 0.78, 0.88); zug([[-0.3, 0.42], [0.02, 0.42], [0.02, 0.74], [-0.3, 0.74], [-0.3, 0.42]], F * 0.7, 0, 0.85, 0.91); zug([[-0.3, 0.42], [0.02, 0.74]], F * 0.7, 0, 0.88, 0.92); zug([[0.02, 0.42], [-0.3, 0.74]], F * 0.7, 0, 0.89, 0.93);   // Ofen mit Gitter
  for (const x of [-0.8, 0.14, 0.8]) zug([[x, 0.92], [x, 0.99]], F, 1, 0.8, 0.84); zug(Array.from({ length: 19 }, (_, i) => { const w = (i / 18) * Math.PI / 2; return [0.8 - Math.cos(w) * 0.66, 1.0 + Math.sin(w) * 0.66]; }), F * 0.8, 1, 0.84, 0.96); zug([[0.8, 1.0], [0.8, 1.66]], F, 1, 0.92, 0.97);      // Tür: Bänder rechts, öffnet nach außen
  // Maßketten
  const kette = (P, Q, n, a, b) => { zug([P, Q], F * 0.7, 1, a, b); for (const E of [P, Q]) { zug([[E[0] - n[0] * 0.09, E[1] - n[1] * 0.09], [E[0] + n[0] * 0.09, E[1] + n[1] * 0.09]], F * 0.7, 1, b - 0.02, b); const s = 0.055; zug([[E[0] - s, E[1] + s], [E[0] + s, E[1] - s]], R * 0.8, 0, b - 0.01, b); } };
  kette([-1, 1.78], [1, 1.78], [0, 1], 0.8, 0.95); kette([-1.42, -1], [-1.42, 1], [1, 0], 0.82, 0.98);
  // Kabine im Raum
  const E = [[-1, 1], [-1, -1], [1, -1], [1, 1]];
  E.forEach(([x, z], i) => { zug([[x, 0.004, z], [x, 2.1, z]], 0.011, 2, 0.02 * i, 0.55 + 0.02 * i); const [x2, z2] = E[(i + 1) % 4]; zug([[x, 2.1, z], [x2, 2.1, z2]], 0.011, 2, 0.55, 1); });
  zug([[-0.8, 0.08, 1], [-0.8, 1.89, 1], [0.8, 1.89, 1], [0.8, 0.08, 1]], 0.008, 2, 0.2, 0.9); zug([[-0.8, 0.08, 1], [0.8, 0.08, 1]], 0.008, 2, 0.1, 0.5); zug([[0.14, 0.08, 1], [0.14, 1.89, 1]], 0.008, 2, 0.4, 0.95);   // Glasfront und Tür
  return { pos: new Float32Array(pos), weg: new Float32Array(weg), idx: new Uint16Array(idx) };
}

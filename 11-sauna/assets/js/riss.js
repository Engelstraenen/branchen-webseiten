/* Grundrissdaten der sechs Saunen in Metern, deckungsgleich mit dem 3D-Modell (planer/js/sauna3d.js). x nach rechts, z nach vorn. */
import { ofenplatz } from '../../planer/js/flaeche.js?v=7';
export const SCHNITTHOEHE = 1.12, WAND = 0.085;

export function riss(k, { b, t, h }) {
  const x = b / 2, z = t / 2, w = WAND, s = k === 'eck' ? b * 0.46 : 0, hinten = -z + 0.085, l = x - w;
  const li = { kubus: 0.2, infrarot: 0.12, garten: b > 2.5 ? 0.62 : 0.26 }[k] ?? w, re = { kubus: 0.2, infrarot: 0.12, garten: b > 2.5 ? 0.4 : 0.26 }[k] ?? w;
  const aussen = [[-x, -z], [x, -z], [x, z - s], [x - s, z], [-x, z]];
  let waende, kappen;   // Umrisse für die Tinte, Rechtecke [x0, z0, x1, z1] für die Schnittfläche
  if (k === 'panorama') { waende = [[[-x, -z], [x, -z], [x, z], [x - w, z], [x - w, -z + w], [-x, -z + w]]]; kappen = [[-x, -z, x, -z + w], [x - w, -z + w, x, z]]; }
  else if (k === 'eck') { waende = [[[x - s, z], [-x, z], [-x, -z], [x, -z], [x, z - s], [x - w, z - s], [x - w, -z + w], [-x + w, -z + w], [-x + w, z - w], [x - s, z - w]]]; kappen = [[-x, -z, x, -z + w], [-x, -z + w, -x + w, z], [x - w, -z + w, x, z - s], [-x + w, z - w, x - s, z]]; }
  else if (k === 'garten') {
    const f = 0.26; waende = [[[x, -f], [x, -z], [-x, -z], [-x, z], [-x + li, z], [-x + li, z - w], [-l, z - w], [-l, -z + w], [l, -z + w], [l, -f]], [[x, f], [x, z], [x - re, z], [x - re, z - w], [l, z - w], [l, f]]];
    kappen = [[-x, -z, x, -z + w], [-x, -z + w, -l, z], [-l, z - w, -x + li, z], [l, -z + w, x, -f], [l, f, x, z], [x - re, z - w, l, z]];
  } else { waende = [[[-x + li, z], [-x, z], [-x, -z], [x, -z], [x, z], [x - re, z], [x - re, z - w], [l, z - w], [l, -z + w], [-l, -z + w], [-l, z - w], [-x + li, z - w]]]; kappen = [[-x, -z, x, -z + w], [-x, -z + w, -l, z], [l, -z + w, x, z], ...(li > w ? [[-l, z - w, -x + li, z], [x - re, z - w, l, z]] : [])]; }
  const { x: ox, z: oz } = ofenplatz(k, { b, t, h }) ?? { x: 0, z: 0 };
  const worte = k === 'infrarot' ? [['Bank', -0.24, hinten + 0.27]] : [['Bank oben', k === 'garten' && b < 2.5 ? 0.22 : 0, hinten + 0.242], ['Bank unten', 0, hinten + 0.73], [k === 'bio' ? 'Bio-Ofen' : 'Ofen', ox + (k === 'kubus' ? 0.42 : 0.5), oz, 'start']];
  return { b, t, h, aussen, waende, kappen, worte };
}

/* Zeichnung im Freien und in der Raumecke: Striche [x, y, z, x, y, z, Strichart], wie von Hand skizziert */
export function garten(hochkant) {
  let w = 90210; const zf = () => (w = (w * 16807) % 2147483647) / 2147483647, zw = (a, b) => a + zf() * (b - a), aus = [], zug = (q, art) => { for (let i = 1; i < q.length; i++) aus.push([...q[i - 1], ...q[i], art]); };
  const dreh = (d, k, a) => { const v = [d[0] + Math.cos(a) * k, d[1], d[2] + Math.sin(a) * k], m = Math.hypot(...v); return v.map((x) => x / m); };
  /* Ast als durchgehender Bogen; jeder Zweig beginnt genau auf einem Punkt seines Astes */
  const ast = (p, d, l, tiefe) => {
    const n = 7, q = [p]; let r = d; const bieg = zw(0, 6.28); for (let i = 0; i < n; i++) { r = dreh(r, 0.09, bieg + i * 0.5); r[1] += 0.035; q.push(q[i].map((x, k) => x + (r[k] * l) / n)); }
    zug(q, tiefe > 1 ? 1 : 2); if (!tiefe) return; const z = tiefe > 1 ? 4 : 3, a0 = zw(0, 6.28); for (let i = 0; i < z; i++) ast(q[3 + ((i * 4) / z | 0)], dreh(r, zw(0.6, 1), a0 + i * 2.4), l * zw(0.5, 0.68), tiefe - 1);
  };
  for (const [x, z, h, g] of hochkant ? [[-2.5, -3.6, 1.5, 1.25]] : [[-4.3, -2.7, 1.35, 1.15], [-1.7, -7.4, 1.7, 1.35]]) {   // Stamm mit zwei Umrisslinien, nach oben schmaler
    const n = 8, mitte = (i) => [x + Math.sin(i * 0.5) * 0.05, (i / n) * h, z], dick = (i) => 0.055 - 0.047 * (i / n) + (i ? 0 : 0.03), li = [], re = []; for (let i = 0; i <= n; i++) { const m = mitte(i); li.push([m[0] - dick(i) * 0.87, m[1], m[2] + dick(i) * 0.5]); re.push([m[0] + dick(i) * 0.87, m[1], m[2] - dick(i) * 0.5]); } zug(li, 1); zug(re, 1); zug([li[0], [x - 0.02, 0, z + 0.07], [x + 0.03, 0, z + 0.05], re[0]], 1);
    const k = mitte(n); const a0 = zw(0, 6.28); for (let i = 0; i < 5; i++) ast(i < 2 ? k : mitte(n - 1 - (i % 2)), dreh([0, 1, 0], i ? 0.75 : 0.15, a0 + i * 1.9), g * zw(0.75, 1), 2);
  }
  for (let i = 0; i < 90; i++) { const a = zf() * 6.28, r = zw(2.6, 5), x = Math.cos(a) * r, z = Math.sin(a) * r; if ((Math.abs(x) < 2.1 && Math.abs(z) < 1.9) || x * 0.87 - z * 0.5 > 1.9 || z > 1.6) continue; /* rechts und unten steht Text */ for (let k = 0; k < 3; k++) aus.push([x + k * 0.02, 0, z, x + k * 0.02 + zw(-0.04, 0.04), zw(0.05, 0.13), z + zw(-0.03, 0.03), 2]); }
  return aus;
}
export function ecke({ y, z, neigung }) {
  const x0 = -1.055, x1 = 2.245, zv = 0.42, yo = y + neigung * (zv - z), zl = 1.75;
  return [[x0, 0, z, x1, 0, z], [x0, 0, z, x0, 0, zl], [x0, 0, z, x0, y, z], [x0, y, z, x1, y, z], [x0, y, z, x0, yo, zv], [x0, yo, zv, x1, yo, zv], [x1, y, z, x1, yo, zv], [x1, 0, z, x1, y, z], [x0, 0, zl, x0, yo, zl], [x0, yo, zl, x0, yo, zv]].map((s) => [...s, 1]);
}

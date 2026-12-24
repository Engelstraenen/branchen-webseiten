/* Laserkopf wie auf dem Foto: Chromspitze mit Saphirfenster, schmale Fuge, weißes Gehäuse. Gelofteter Rechteckquerschnitt. */
import { BufferGeometry, Float32BufferAttribute } from 'three';
const N = 72;
function ring(b, t, r) { // abgerundetes Rechteck, gleichmäßig nach Winkel
  const p = [], q = N / 4;
  for (let e = 0; e < 4; e++) for (let i = 0; i < q; i++) {
    const w = (e + i / q) * Math.PI / 2, mx = (e === 0 || e === 3 ? 1 : -1) * (b - r), mz = (e < 2 ? 1 : -1) * (t - r);
    p.push([mx + Math.cos(w) * r, mz + Math.sin(w) * r]);
  }
  return p;
}
/* Abschnitte: [Höhe, halbe Breite, halbe Tiefe, Eckradius, Versatz x] · Art: 0 Weiß, 1 Chrom, 2 Fuge, 3 Fenster */
const TEILE = [
  { art: 3, s: [[0, 0.02, 0.02, 0.02], [0, 1.5, 0.52, 0.07]] },
  { art: 1, s: [[0, 1.5, 0.52, 0.07], [0.02, 1.6, 0.58, 0.09], [0.05, 1.66, 0.62, 0.1], [0.86, 2.05, 0.86, 0.22], [0.92, 2.07, 0.88, 0.24], [0.95, 2.05, 0.87, 0.24]] },
  { art: 2, s: [[0.95, 1.98, 0.83, 0.24], [1.07, 1.98, 0.83, 0.24]] },
  { art: 1, s: [[1.07, 2.05, 0.87, 0.24], [1.09, 2.1, 0.9, 0.26], [1.24, 2.12, 0.92, 0.28], [1.27, 2.09, 0.9, 0.28]] },
  { art: 2, s: [[1.27, 2.04, 0.87, 0.28], [1.31, 2.04, 0.87, 0.28]] },
  { art: 0, s: [[1.31, 2.1, 0.9, 0.32], [1.35, 2.19, 0.97, 0.36], [1.5, 2.26, 1.02, 0.42], [2.6, 2.52, 1.2, 0.62, 0.04], [4.2, 2.72, 1.36, 0.8, 0.1], [6, 2.74, 1.4, 0.95, 0.2], [8.2, 2.5, 1.34, 1.05, 0.32], [10.5, 2.05, 1.2, 1.05, 0.44], [13, 1.55, 1.1, 0.98, 0.56], [15, 1.25, 1.05, 0.95, 0.64]] },
];
export function kopfGeometrie() {
  const pos = [], nor = [], art = [], idx = [];
  for (const { art: a, s } of TEILE) {
    const ringe = [];
    s.forEach((q, i) => {
      ringe.push({ y: q[0], p: ring(q[1], q[2], q[3]).map(([x, z]) => [x + (q[4] || 0), z]) });
      const n = s[i + 1]; if (n && n[0] - q[0] > 1) for (let k = 1; k < 5; k++) { const t = k / 5, m = (j) => (q[j] || 0) + ((n[j] || 0) - (q[j] || 0)) * t; ringe.push({ y: m(0), p: ring(m(1), m(2), m(3)).map(([x, z]) => [x + m(4), z]) }); }
    });
    const start = pos.length / 3;
    ringe.forEach((r, i) => r.p.forEach(([x, z], j) => {
      const v = ringe[Math.max(0, i - 1)], w = ringe[Math.min(ringe.length - 1, i + 1)], l = r.p[(j + N - 1) % N], m = r.p[(j + 1) % N];
      const tx = m[0] - l[0], tz = m[1] - l[1], ux = w.p[j][0] - v.p[j][0], uy = w.y - v.y, uz = w.p[j][1] - v.p[j][1];
      let nx = uy * tz, ny = tx * uz - tz * ux, nz = -uy * tx; const L = Math.hypot(nx, ny, nz) || 1;
      if (a === 3) { nx = 0; ny = -L; nz = 0; }
      pos.push(x, r.y, z); nor.push(nx / L, ny / L, nz / L); art.push(a);
    }));
    for (let i = 0; i < ringe.length - 1; i++) for (let j = 0; j < N; j++) { const A = start + i * N + j, B = start + i * N + (j + 1) % N, C = A + N, D = B + N; idx.push(A, C, B, B, C, D); }
  }
  const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new Float32BufferAttribute(nor, 3)); g.setAttribute('aArt', new Float32BufferAttribute(art, 1)); g.setIndex(idx);
  return g;
}

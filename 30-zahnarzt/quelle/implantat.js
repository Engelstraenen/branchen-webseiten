// Titanimplantat mit Gewinde und Abutment, als Drehkörper gerechnet (gleiche Formel: modell/implantat.py)
import { BufferAttribute, BufferGeometry } from 'three';
export const ORT = [-0.61, -0.975];
const PROFIL = [[-.16, 0], [-.16, .10], [-.13, .135], [-.02, .165], [.10, .178], [.80, .190], [.86, .196], [.90, .200], [.915, .194], [.92, .178], [.935, .172], [.945, .176], [.975, .218], [.985, .224], [1.0, .224], [1.012, .216], [1.25, .165], [1.265, .156], [1.265, .085], [1.22, .080], [1.22, 0]];
const stufe = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
export function implantat(nw = 96) {
  const ys = [], rs = [];
  for (let i = 0; i < PROFIL.length - 1; i++) {
    const [y0, r0] = PROFIL[i], [y1, r1] = PROFIL[i + 1], k = Math.max(3, Math.round(Math.hypot(y1 - y0, r1 - r0) / .008));
    for (let j = 0; j < k; j++) { ys.push(y0 + (y1 - y0) * j / k); rs.push(r0 + (r1 - r0) * j / k); }
  }
  const n = ys.length, pos = new Float32Array(n * (nw + 1) * 3), tal = new Float32Array(n * (nw + 1)), idx = [];
  for (let i = 0; i < n; i++) for (let j = 0; j <= nw; j++) {
    const a = j / nw * Math.PI * 2, y = ys[i], ph = ((y / .078 - j / nw) % 1 + 1) % 1; let z = Math.min(1, Math.max(0, 1 - Math.abs(ph - .5) / .3)); z = z * z * (3 - 2 * z);
    const ein = stufe(-.1, .02, y) * (1 - stufe(.8, .86, y)), r = rs[i] + z * .042 * ein, k = i * (nw + 1) + j;
    pos.set([ORT[0] + r * Math.cos(a), y, ORT[1] + r * Math.sin(a)], k * 3); tal[k] = 1 - ein * (1 - z) * .62;
    if (i < n - 1 && j < nw) idx.push(k, k + nw + 1, k + 1, k + 1, k + nw + 1, k + nw + 2);
  }
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(pos, 3)); g.setAttribute('tal', new BufferAttribute(tal, 1)); g.setIndex(idx); g.computeVertexNormals();
  const N = g.attributes.normal; // Naht schließen
  for (let i = 0; i < n; i++) { const a = i * (nw + 1), b = a + nw; const v = [0, 1, 2].map((q) => N.array[a * 3 + q] + N.array[b * 3 + q]), l = Math.hypot(...v) || 1; v.forEach((w, q) => { N.array[a * 3 + q] = N.array[b * 3 + q] = w / l; }); }
  return g;
}

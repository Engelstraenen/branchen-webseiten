// Masse und Formen des Hautblocks. Einheit: etwa 0,8 mm in der Lederhaut, die Oberhaut ist staerker vergroessert.
import { BufferGeometry, BufferAttribute } from 'three';
export const B = 5, TIEF = -6.7;                    // halbe Kantenlaenge, Unterkante
const s = Math.sin;
// Diese drei Funktionen stehen Zeichen fuer Zeichen auch im Shader (stoffe.js), damit Schnittbild und Kante zusammenpassen
export const eH = (x, z) => -.60 + .085 * s(3.3 * x + 1.7 * s(.8 * z + .5)) * s(2.9 * z + 1.5 * s(.9 * x)) + .045 * s(5.9 * x + 2.3 * z + 1.1 * s(1.7 * z)) + .03 * s(8.3 * z - 3.1 * x);
export const dH = (x, z) => -4.0 + .16 * s(1.15 * x + .8 * s(.7 * z)) * s(1.25 * z + .6) + .10 * s(2.4 * x - 1.3 * z + 1.2);
export const linie = z => .045 * (z - 1) * (z - 1) - .72;        // Verlauf der Tattoolinie auf der Haut, vorn bei x = 0
const rand = d => d < .16 ? -(.16 - d) * (.16 - d) * 2.4 : 0;     // weiche Oberkante
export const oben = (x, z) => rand(B - Math.max(Math.abs(x), Math.abs(z)));

/** Waagerechte Flaeche nach Hoehenfunktion */
export function decke(f, n, unten = false, halb = B) {
  const p = new Float32Array((n + 1) * (n + 1) * 3), nn = new Float32Array(p.length), i = new Uint32Array(n * n * 6); let a = 0, b = 0;
  const sch = t => { const k = 2 * t - 1; return halb * k; }, h = 1e-3;
  for (let q = 0; q <= n; q++) for (let r = 0; r <= n; r++, a += 3) {
    const x = sch(r / n), z = sch(q / n), y = f(x, z), nx = -(f(x + h, z) - f(x - h, z)) / 2 / h, nz = -(f(x, z + h) - f(x, z - h)) / 2 / h, l = Math.hypot(nx, 1, nz) * (unten ? -1 : 1);
    p[a] = x; p[a + 1] = y; p[a + 2] = z; nn[a] = nx / l; nn[a + 1] = 1 / l; nn[a + 2] = nz / l;
  }
  for (let q = 0; q < n; q++) for (let r = 0; r < n; r++) { const k = q * (n + 1) + r, m = k + n + 1; for (const v of unten ? [k, k + 1, m, k + 1, m + 1, m] : [k, m, k + 1, k + 1, m, m + 1]) i[b++] = v; }
  return geo(p, nn, i);
}
/** Eine Schnittflaeche zwischen zwei Hoehenlinien. seite 0 vorn, 1 rechts, 2 hinten, 3 links */
export function schnitt(fo, fu, seite, n) {
  const m = 6, p = new Float32Array((n + 1) * (m + 1) * 3), nn = new Float32Array(p.length), i = new Uint32Array(n * m * 6); let a = 0, b = 0;
  const N = [[0, 0, 1], [1, 0, 0], [0, 0, -1], [-1, 0, 0]][seite];
  for (let q = 0; q <= m; q++) for (let r = 0; r <= n; r++, a += 3) {
    const t = 2 * B * r / n - B, x = [t, B, -t, -B][seite], z = [B, -t, -B, t][seite], o = fo(x, z), u = fu(x, z);
    p[a] = x; p[a + 1] = o + (u - o) * q / m; p[a + 2] = z; nn.set(N, a);
  }
  for (let q = 0; q < m; q++) for (let r = 0; r < n; r++) { const k = q * (n + 1) + r, l = k + n + 1; for (const v of [k, l, k + 1, k + 1, l, l + 1]) i[b++] = v; }
  return geo(p, nn, i);
}
function geo(p, n, i) { const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(p, 3)); g.setAttribute('normal', new BufferAttribute(n, 3)); g.setAttribute('uv', new BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.setIndex(new BufferAttribute(i, 1)); return g; }
/** Texturkoordinaten: oben aus x/z, Schnitt vorn aus x/y, rechts aus z/y */
export function uv(g, art) {
  const p = g.attributes.position, u = g.attributes.uv;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); if (art === 'oben') u.setXY(i, (x + B) / 2 / B, (B - z) / 2 / B); else u.setXY(i, ((art === 'vorn' ? x : -z) + B) / 2 / B, (y + 6.8) / 7); }
  return g;
}

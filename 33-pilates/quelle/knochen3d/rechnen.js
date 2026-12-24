// Kleines Rechenzeug: Quaternionen [x, y, z, w] und starre Lagen { q, t }
export const klemme = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
export const stufe = (t, a, b) => { const k = klemme((t - a) / (b - a)); return k * k * (3 - 2 * k); };
export const mal = (a, b) => [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0], a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]];
export const um = (x, y, z, grad) => { const w = grad * Math.PI / 360, s = Math.sin(w); return [x * s, y * s, z * s, Math.cos(w)]; };
export const drehe = (q, v) => { const [x, y, z, w] = q, a = 2 * (y * v[2] - z * v[1]), b = 2 * (z * v[0] - x * v[2]), c = 2 * (x * v[1] - y * v[0]); return [v[0] + w * a + y * c - z * b, v[1] + w * b + z * a - x * c, v[2] + w * c + x * b - y * a]; };
/* Blick aus drei Winkeln in Grad: gier = um die Längsachse des Körpers, nick = Kopf zum Betrachter hin, roll = im Bild gegen den Uhrzeigersinn */
export const blick = (gier, nick = 0, roll = 0) => mal(um(0, 0, 1, roll), mal(um(1, 0, 0, nick), um(0, 1, 0, gier)));
export function zwischen(a, b, k) {
  let c = a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3], v = 1; if (c < 0) { c = -c; v = -1; }
  let x = 1 - k, y = k; if (c < 0.9995) { const w = Math.acos(c), s = Math.sin(w); x = Math.sin((1 - k) * w) / s; y = Math.sin(k * w) / s; }
  const r = a.map((n, i) => n * x + b[i] * y * v), l = Math.hypot(...r); return r.map((n) => n / l);
}
export const FEST = { q: [0, 0, 0, 1], t: [0, 0, 0] };
export const lege = (l, p) => { const r = drehe(l.q, p); return [r[0] + l.t[0], r[1] + l.t[1], r[2] + l.t[2]]; };
export const nach = (a, b) => ({ q: mal(a.q, b.q), t: lege(a, b.t) }); // erst b, dann a
export const drehUm = (q, p) => { const r = drehe(q, p); return { q, t: [p[0] - r[0], p[1] - r[1], p[2] - r[2]] }; }; // Drehung um einen Punkt
export function matrix({ q: [x, y, z, w], t }) {
  return [1 - 2 * (y * y + z * z), 2 * (x * y + z * w), 2 * (x * z - y * w), 0, 2 * (x * y - z * w), 1 - 2 * (x * x + z * z), 2 * (y * z + x * w), 0, 2 * (x * z + y * w), 2 * (y * z - x * w), 1 - 2 * (x * x + y * y), 0, t[0], t[1], t[2], 1];
}
export function produkt(a, b) { const r = new Float32Array(16); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { let s = 0; for (let k = 0; k < 4; k++) s += a[k * 4 + j] * b[i * 4 + k]; r[i * 4 + j] = s; } return r; }

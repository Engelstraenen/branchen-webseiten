// Netzbau: Dreh-, Zieh- und Rohrkoerper mit echten Rundungen und gleichmaessig feinen Dreiecken
import { Matrix4, Matrix3, Vector3, ShapeUtils, Vector2 } from 'three'
export const V = (x, y, z) => new Vector3(x, y, z), TAU = Math.PI * 2
const { sin, cos, hypot, max, min, ceil, abs, PI, atan2, acos, tan } = Math
export class Netz {
  constructor() { this.teile = {}; this.m = new Matrix4(); this.stapel = []; this.stoff = 'lack'; this.fein = .010; this.st = 4; this.ton = 0 }
  push(m) { this.stapel.push(this.m.clone()); this.m.multiply(m); return this } pop() { this.m = this.stapel.pop(); return this }
  in(m, f) { this.push(m); f(); this.pop() }
  get t() { return this.teile[this.stoff] ||= { p: [], n: [], u: [], i: [], f: [] } }
  /** Punkte mit Normalen und uv anhaengen; Dreiecke werden bei Spiegelung gedreht */
  netz(P, N, U, I) {
    const t = this.t, o = t.p.length / 3, m = this.m, nm = new Matrix3().getNormalMatrix(m), v = V(0, 0, 0), sp = m.determinant() < 0
    for (let k = 0; k < P.length; k++) { v.fromArray(P[k]).applyMatrix4(m); t.p.push(v.x, v.y, v.z); v.fromArray(N[k]).applyMatrix3(nm).normalize(); t.n.push(v.x, v.y, v.z); t.u.push(U[k][0], U[k][1]); t.f.push(this.ton) }
    for (let k = 0; k < I.length; k += 3) sp ? t.i.push(o + I[k], o + I[k + 2], o + I[k + 1]) : t.i.push(o + I[k], o + I[k + 1], o + I[k + 2])
  }
  /** Gitter aus f(i,j) -> [p, n, uv]; Umlaufsinn wird aus der Normalen bestimmt */
  gitter(a, b, f) {
    const P = [], N = [], U = [], I = []; for (let i = 0; i <= a; i++) for (let j = 0; j <= b; j++) { const [p, n, u] = f(i, j); P.push(p); N.push(n); U.push(u) }
    const q = (i, j) => i * (b + 1) + j, d = (x, y, z) => { const A = P[x], B = P[y], C = P[z], e = [B[0] - A[0], B[1] - A[1], B[2] - A[2]], g = [C[0] - A[0], C[1] - A[1], C[2] - A[2]], c = [e[1] * g[2] - e[2] * g[1], e[2] * g[0] - e[0] * g[2], e[0] * g[1] - e[1] * g[0]], l = hypot(...c); if (l < 1e-14) return; const n = N[x], m2 = N[y], m3 = N[z], s = c[0] * (n[0] + m2[0] + m3[0]) + c[1] * (n[1] + m2[1] + m3[1]) + c[2] * (n[2] + m2[2] + m3[2]); s >= 0 ? I.push(x, y, z) : I.push(x, z, y) }
    for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) { d(q(i, j), q(i + 1, j), q(i + 1, j + 1)); d(q(i, j), q(i + 1, j + 1), q(i, j + 1)) } this.netz(P, N, U, I)
  }
  /** Drehkoerper um die z-Achse, prof = [[r, z, rundung]], w = [von, bis] */
  dreh(prof, seg = 64, w = [0, TAU], zu = false) {
    if (!zu) { const q = [[0, prof[0][1]], ...prof, [0, prof.at(-1)[1]]]; let f = 0; q.forEach((a, i) => { const b = q[(i + 1) % q.length]; f += a[0] * b[1] - b[0] * a[1] }); if (f < 0) prof = [...prof].reverse() }
    const k = rund(prof, zu, this.fein), full = w[1] - w[0] > TAU - 1e-6
    this.gitter(k.length - 1, seg, (i, j) => { const a = w[0] + (w[1] - w[0]) * j / seg, c = cos(a), s = sin(a), q = k[i]; return [[q.x * c, q.x * s, q.y], [q.nx * c, q.nx * s, q.ny], [q.s, a * max(q.x, .02)]] })
    if (!full && zu) for (const e of [0, 1]) { const a = w[e], c = cos(a), s = sin(a), u = kappe(k.map(q => [q.x, q.y]), [], this.fein), n = e ? [-s, c, 0] : [s, -c, 0]; this.dreiecke(u.P.map(([x, y]) => [x * c, x * s, y]), n, u.P, u.I) }
  }
  dreiecke(P, n, U, I) { const a = [], g = (x, y, z) => { const e = P[y].map((v, i) => v - P[x][i]), f = P[z].map((v, i) => v - P[x][i]), s = (e[1] * f[2] - e[2] * f[1]) * n[0] + (e[2] * f[0] - e[0] * f[2]) * n[1] + (e[0] * f[1] - e[1] * f[0]) * n[2]; s >= 0 ? a.push(x, y, z) : a.push(x, z, y) }; for (let i = 0; i < I.length; i += 3) g(I[i], I[i + 1], I[i + 2]); this.netz(P, P.map(() => n), U, a) }
  /** Ziehkoerper in z: um = [[x,y,rundung]], loecher ebenso, r = Kantenradius */
  zieh(um, z0, z1, r = .002, loecher = [], stufen = this.st) {
    const F = this.fein, ko = [rund(um, true, F, 1), ...loecher.map(l => rund(l, true, F, -1))]
    for (const k of ko) { const h = z1 - z0 - 2 * r, ns = max(1, ceil(h / F / 1.6)), R = []; for (let i = 0; i <= stufen; i++) { const f = i / stufen * PI / 2; R.push([r * (1 - sin(f)), z0 + r * (1 - cos(f)), sin(f), -cos(f)]) } for (let i = 1; i < ns; i++) R.push([0, z0 + r + h * i / ns, 1, 0]); for (let i = stufen; i >= 0; i--) { const f = i / stufen * PI / 2; R.push([r * (1 - sin(f)), z1 - r * (1 - cos(f)), sin(f), cos(f)]) }
      const K = [...k, k[0]]; let L = k[k.length - 1].s + hypot(k[0].x - k.at(-1).x, k[0].y - k.at(-1).y); this.gitter(R.length - 1, K.length - 1, (i, j) => { const q = K[j], [e, z, a, b] = R[i], s = j === K.length - 1 ? L : q.s; return [[q.x - q.nx * e, q.y - q.ny * e, z], [q.nx * a, q.ny * a, b], [s, z]] }) }
    const inn = k => k.map(q => [q.x - q.nx * r, q.y - q.ny * r]), c = kappe(inn(ko[0]), ko.slice(1).map(inn), F)
    this.dreiecke(c.P.map(([x, y]) => [x, y, z1]), [0, 0, 1], c.P, c.I); this.dreiecke(c.P.map(([x, y]) => [x, y, z0]), [0, 0, -1], c.P, c.I)
  }
  quader(x0, y0, z0, x1, y1, z1, r = .002, e = .0) { this.zieh([[x0, y0, e], [x1, y0, e], [x1, y1, e], [x0, y1, e]], z0, z1, r) }
  /** Rohr entlang Punkten (Vector3), Radius Zahl oder f(t) */
  rohr(pts, r, seg = 12, zu = false, kappen = true, uS = 1) {
    const n = pts.length, T = pts.map((p, i) => { const a = zu ? pts[(i + n - 1) % n] : pts[max(0, i - 1)], b = zu ? pts[(i + 1) % n] : pts[min(n - 1, i + 1)]; return b.clone().sub(a).normalize() }); let u = abs(T[0].y) < .9 ? V(0, 1, 0) : V(1, 0, 0); const U = [], S = [0]
    for (let i = 0; i < n; i++) { u = u.clone().addScaledVector(T[i], -u.dot(T[i])).normalize(); U.push(u); if (i) S.push(S[i - 1] + pts[i].distanceTo(pts[i - 1])) }
    let dreh = 0; if (zu) { const e = U[n - 1].clone().addScaledVector(T[0], -U[n - 1].dot(T[0])).normalize(); dreh = atan2(e.clone().cross(U[0]).dot(T[0]), e.dot(U[0])) }
    const rr = typeof r === 'function' ? r : () => r, m = zu ? n : n - 1
    this.gitter(m, seg, (i, j) => { const k = i % n, a = -j / seg * TAU - (zu ? dreh * i / n : 0) * -1, b = T[k].clone().cross(U[k]), d = U[k].clone().multiplyScalar(cos(a)).addScaledVector(b, sin(a)), R = rr(i / m), s = i === n ? S[n - 1] + pts[0].distanceTo(pts[n - 1]) : S[k]; return [pts[k].clone().addScaledVector(d, R).toArray(), d.toArray(), [s * uS, j / seg * TAU * R]] })
    if (!zu && kappen) for (const e of [0, n - 1]) { const R = rr(e ? 1 : 0), b = T[e].clone().cross(U[e]), nn = T[e].clone().multiplyScalar(e ? 1 : -1), P = [pts[e].toArray()], I = []; for (let j = 0; j < seg; j++) { const a = j / seg * TAU; P.push(pts[e].clone().addScaledVector(U[e], cos(a) * R).addScaledVector(b, sin(a) * R).toArray()); I.push(0, j + 1, (j + 1) % seg + 1) } this.dreiecke(P, nn.toArray(), P.map(p => [p[0], p[1]]), I) }
  }
}
/** Linienzug mit gerundeten Ecken, dicht abgetastet, mit Normalen (nach aussen bei CCW) */
export function rund(pts, zu, F = .01, seite = 1) {
  const n = pts.length; let fl = 0; for (let i = 0; i < n; i++) { const a = pts[i], b = pts[(i + 1) % n]; fl += a[0] * b[1] - b[0] * a[1] } const sg = zu ? (fl > 0 ? 1 : -1) * seite : 1, A = []
  const add = (x, y, nx, ny) => { const l = A.at(-1); if (l && hypot(l.x - x, l.y - y) < 1e-7 && l.nx * nx + l.ny * ny > .9999) return; A.push({ x, y, nx: nx * sg, ny: ny * sg }) }
  const ecke = i => { const p = pts[i], a = pts[(i + n - 1) % n], b = pts[(i + 1) % n], d1 = [p[0] - a[0], p[1] - a[1]], d2 = [b[0] - p[0], b[1] - p[1]], l1 = hypot(...d1), l2 = hypot(...d2); d1[0] /= l1; d1[1] /= l1; d2[0] /= l2; d2[1] /= l2; const w = acos(max(-1, min(1, d1[0] * d2[0] + d1[1] * d2[1]))), dr = d1[0] * d2[1] - d1[1] * d2[0] > 0 ? 1 : -1; if (w < 1e-3) return { ein: p, aus: p, d1, d2, w: 0, dr, R: 0 }; let t = min((p[2] || 0) * tan(w / 2), l1 * .499, l2 * .499); const R = t / tan(w / 2); return { ein: [p[0] - d1[0] * t, p[1] - d1[1] * t], aus: [p[0] + d2[0] * t, p[1] + d2[1] * t], d1, d2, w, dr, R } }
  const E = pts.map((_, i) => !zu && (i === 0 || i === n - 1) ? null : ecke(i)), ger = (a, b, d) => { const l = hypot(b[0] - a[0], b[1] - a[1]); if (l < 1e-8) return; const k = max(1, ceil(l / F)); for (let i = 0; i <= k; i++) add(a[0] + (b[0] - a[0]) * i / k, a[1] + (b[1] - a[1]) * i / k, d[1], -d[0]) }
  for (let i = 0; i < (zu ? n : n - 1); i++) {
    const j = (i + 1) % n, a = E[i] ? E[i].aus : pts[i], b = E[j] ? E[j].ein : pts[j], l = hypot(pts[j][0] - pts[i][0], pts[j][1] - pts[i][1]), d = [(pts[j][0] - pts[i][0]) / l, (pts[j][1] - pts[i][1]) / l]; ger(a, b, d); const e = E[j]; if (!e || !e.R) continue
    const cx = e.ein[0] - d[1] * e.R * e.dr, cy = e.ein[1] + d[0] * e.R * e.dr, k = max(4, ceil(e.w / .22), ceil(e.w * e.R / F)); for (let q = 1; q <= k; q++) { const f = e.w * q / k * e.dr, nx = d[1] * cos(f) + d[0] * sin(f), ny = -d[0] * cos(f) + d[1] * sin(f); add(cx + nx * e.R * e.dr, cy + ny * e.R * e.dr, nx, ny) }
  }
  if (zu) { const a = A[0], b = A.at(-1); if (hypot(a.x - b.x, a.y - b.y) < 1e-7 && a.nx * b.nx + a.ny * b.ny > .9999) A.pop() } let s = 0; A.forEach((q, i) => { if (i) s += hypot(q.x - A[i - 1].x, q.y - A[i - 1].y); q.s = s }); return A
}
export const kreis = (x, y, r) => { const n = 16; return Array.from({ length: n }, (_, i) => [x + cos(i / n * TAU) * r / cos(PI / n), y + sin(i / n * TAU) * r / cos(PI / n), r]) }
/** Flaeche mit inneren Punkten: Delaunay (Bowyer-Watson) ueber Rand + Sechseckraster */
export function kappe(um, lo, F) {
  const P = [], ent = (a) => { const o = []; for (const p of a) if (!o.length || hypot(p[0] - o.at(-1)[0], p[1] - o.at(-1)[1]) > 1e-6) o.push(p); if (hypot(o[0][0] - o.at(-1)[0], o[0][1] - o.at(-1)[1]) < 1e-6) o.pop(); return o }, R = [um, ...lo].map(ent)
  const drin = (x, y, k) => { let c = false; for (let i = 0, j = k.length - 1; i < k.length; j = i++) { const [xi, yi] = k[i], [xj, yj] = k[j]; if (yi > y !== yj > y && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c } return c }, innen = (x, y) => drin(x, y, R[0]) && !R.slice(1).some(k => drin(x, y, k))
  for (const k of R) P.push(...k); const rand = P.length, xs = R[0].map(p => p[0]), ys = R[0].map(p => p[1]), x0 = min(...xs), x1 = max(...xs), y0 = min(...ys), y1 = max(...ys)
  const zelle = new Map(), key = (x, y) => Math.floor(x / F) + ',' + Math.floor(y / F); for (const p of P) { const k = key(...p); zelle.has(k) ? zelle.get(k).push(p) : zelle.set(k, [p]) }
  const nah = (x, y) => { const a = Math.floor(x / F), b = Math.floor(y / F); for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (const p of zelle.get((a + i) + ',' + (b + j)) || []) if (hypot(p[0] - x, p[1] - y) < F * .62) return true; return false }
  let z = 0; for (let y = y0 + F * .5; y < y1; y += F * .866, z++) for (let x = x0 + F * (z % 2 ? .25 : .75); x < x1; x += F) if (innen(x, y) && !nah(x, y)) P.push([x + sin(x * 9e3 + y * 7e3) * F * .02, y + cos(x * 5e3 - y * 8e3) * F * .02])
  const Q = P.map((p, i) => [p[0] + sin(i * 12.9) * 1e-8, p[1] + cos(i * 78.2) * 1e-8]), n = Q.length, m = max(x1 - x0, y1 - y0) * 20, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2; Q.push([cx - m, cy - m], [cx + m, cy - m], [cx, cy + m])
  const um3 = (a, b, c) => { const [ax, ay] = Q[a], [bx, by] = Q[b], [dx, dy] = Q[c], d = 2 * (ax * (by - dy) + bx * (dy - ay) + dx * (ay - by)), A = ax * ax + ay * ay, B = bx * bx + by * by, C = dx * dx + dy * dy, ux = (A * (by - dy) + B * (dy - ay) + C * (ay - by)) / d, uy = (A * (dx - bx) + B * (ax - dx) + C * (bx - ax)) / d; return { a, b, c, x: ux, y: uy, r: (ux - ax) ** 2 + (uy - ay) ** 2 } }
  const ord = [...Array(n).keys()].sort((i, j) => Q[i][0] - Q[j][0]); let offen = [um3(n, n + 1, n + 2)], fertig = []
  for (const i of ord) { const [x, y] = Q[i], kan = new Map(), bl = []; for (const t of offen) { const dx = x - t.x; if (dx > 0 && dx * dx > t.r) { fertig.push(t); continue } if (dx * dx + (y - t.y) ** 2 > t.r) { bl.push(t); continue } for (const [p, q] of [[t.a, t.b], [t.b, t.c], [t.c, t.a]]) { const k = p < q ? p + '_' + q : q + '_' + p; kan.has(k) ? kan.set(k, null) : kan.set(k, [p, q]) } } for (const e of kan.values()) if (e) bl.push(um3(e[0], e[1], i)); offen = bl }
  const I = []; for (const t of [...fertig, ...offen]) { if (t.a >= n || t.b >= n || t.c >= n) continue; const x = (P[t.a][0] + P[t.b][0] + P[t.c][0]) / 3, y = (P[t.a][1] + P[t.b][1] + P[t.c][1]) / 3; if (t.a < rand && t.b < rand && t.c < rand && !innen(x, y)) continue; if (!innen(x, y)) continue; I.push(t.a, t.b, t.c) } return { P, I }
}
/** kubischer B-Spline durch Stuetzwerte (glatt, naehernd) */
export const bs = (k, t) => { const n = k.length - 1, i = min(n - 1, Math.floor(t)), f = t - i, g = j => k[max(0, min(n, j))], a = (1 - f) ** 3 / 6, b = (3 * f ** 3 - 6 * f * f + 4) / 6, c = (-3 * f ** 3 + 3 * f * f + 3 * f + 1) / 6, d = f ** 3 / 6; return k[0].map((_, q) => { const e = i === 0 ? 2 * g(0)[q] - g(1)[q] : g(i - 1)[q], h = i === n - 1 ? 2 * g(n)[q] - g(n - 1)[q] : g(i + 2)[q]; return a * e + b * g(i)[q] + c * g(i + 1)[q] + d * h }) }

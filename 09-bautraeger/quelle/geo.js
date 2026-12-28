// Netzbau: alle Teile werden hier aus Kanten, Rohren und Profilen gesetzt und je Material zu einem Netz vereint.
import * as T from 'three'
export { T }
export const klemm = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x))
export const weich = (a, b, x) => { x = klemm((x - a) / (b - a)); return x * x * (3 - 2 * x) }
export const misch = (a, b, t) => a + (b - a) * t
export const wuerfel = s => () => (s = s * 16807 % 2147483647) / 2147483647
const V = (x, y, z) => new T.Vector3(x, y, z)
export { V }

export class Netz {
  constructor() { this.p = []; this.n = []; this.u = []; this.c = []; this.w = []; this.i = []; this.f = [1, 1, 1]; this.wu = null; this.m = new T.Matrix4(); this.uv = [0, 0] }
  /** Wuchs: fn(x,y,z) -> [Ankerpunkt x,y,z, Startzeit]; null = von Anfang an da */
  wuchs(fn) { this.wu = fn; return this }
  farbe(r, g = r, b = r) { this.f = [r, g, b]; return this }
  lage(x = 0, y = 0, z = 0, ry = 0, rx = 0, rz = 0) { this.m.compose(V(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz, 'YXZ')), V(1, 1, 1)); return this }
  ecke(x, y, z, nx, ny, nz, u, v) {
    const e = this.m.elements, X = e[0] * x + e[4] * y + e[8] * z + e[12], Y = e[1] * x + e[5] * y + e[9] * z + e[13], Z = e[2] * x + e[6] * y + e[10] * z + e[14]
    this.p.push(X, Y, Z); this.n.push(e[0] * nx + e[4] * ny + e[8] * nz, e[1] * nx + e[5] * ny + e[9] * nz, e[2] * nx + e[6] * ny + e[10] * nz); this.u.push(u + this.uv[0], v + this.uv[1]); this.c.push(...this.f)
    if (this.wu) this.w.push(...this.wu(X, Y, Z)); else this.w.push(0, 0, 0, -99); return this.p.length / 3 - 1
  }
  /** Quader mit gebrochenen Kanten, UV in Metern */
  box(x0, y0, z0, x1, y1, z1, k = .012) {
    k = Math.min(k, (x1 - x0) * .45, (y1 - y0) * .45, (z1 - z0) * .45); const L = [x0, y0, z0], H = [x1, y1, z1], id = {}
    for (let a = 0; a < 3; a++) for (const s of [0, 1]) for (const i of [0, 1]) for (const j of [0, 1]) {
      const b = (a + 1) % 3, c = (a + 2) % 3, q = [0, 0, 0], n = [0, 0, 0]; q[a] = s ? H[a] : L[a]; q[b] = i ? H[b] - k : L[b] + k; q[c] = j ? H[c] - k : L[c] + k; n[a] = s ? 1 : -1
      const [u, v] = a === 0 ? [q[2], q[1]] : a === 1 ? [q[0], q[2]] : [q[0], q[1]], e = [0, 0, 0]; e[a] = s; e[b] = i; e[c] = j; id[a + '' + e.join('')] = this.ecke(...q, ...n, u, v)
    }
    const g = (a, x, y, z) => id[a + '' + x + y + z], dr = (a, b, c, s) => s ? this.i.push(a, b, c) : this.i.push(a, c, b)
    for (let a = 0; a < 3; a++) {
      const b = (a + 1) % 3, c = (a + 2) % 3, P = (s, i, j, ach = a) => { const e = [0, 0, 0]; e[a] = s; e[b] = i; e[c] = j; return g(ach, ...e) }
      for (const s of [0, 1]) { dr(P(s, 0, 0), P(s, 1, 0), P(s, 1, 1), s); dr(P(s, 0, 0), P(s, 1, 1), P(s, 0, 1), s) }
      if (k > 0) for (const i of [0, 1]) for (const j of [0, 1]) { const f = i === j; dr(P(0, i, j, b), P(1, i, j, b), P(1, i, j, c), !f); dr(P(0, i, j, b), P(1, i, j, c), P(0, i, j, c), !f) }
    }
    if (k > 0) for (const x of [0, 1]) for (const y of [0, 1]) for (const z of [0, 1]) dr(g(0, x, y, z), g(1, x, y, z), g(2, x, y, z), (x + y + z) % 2 === 1)
    return this
  }
  /** Rohr von a nach b */
  rohr(a, b, r, s = 8, r2 = r, deckel = true) {
    const A = V(...a), B = V(...b), d = B.clone().sub(A), L = d.length(); d.divideScalar(L); const x = (Math.abs(d.y) < .9 ? V(0, 1, 0) : V(1, 0, 0)).cross(d).normalize(), y = d.clone().cross(x), i0 = this.p.length / 3
    for (let i = 0; i <= s; i++) { const w = i / s * Math.PI * 2, c = Math.cos(w), q = Math.sin(w), n = x.clone().multiplyScalar(c).addScaledVector(y, q); for (const [P, R, v] of [[A, r, 0], [B, r2, L]]) this.ecke(P.x + n.x * R, P.y + n.y * R, P.z + n.z * R, n.x, n.y, n.z, w * r, v) }
    for (let i = 0; i < s; i++) { const k = i0 + i * 2; this.i.push(k, k + 2, k + 1, k + 1, k + 2, k + 3) }
    if (deckel) for (const [P, R, z] of [[A, r, -1], [B, r2, 1]]) { const m = this.ecke(P.x, P.y, P.z, d.x * z, d.y * z, d.z * z, 0, 0); for (let i = 0; i <= s; i++) { const w = i / s * Math.PI * 2, n = x.clone().multiplyScalar(Math.cos(w)).addScaledVector(y, Math.sin(w)); this.ecke(P.x + n.x * R, P.y + n.y * R, P.z + n.z * R, d.x * z, d.y * z, d.z * z, n.x * R, n.y * R) } for (let i = 1; i <= s; i++) z < 0 ? this.i.push(m, m + i + 1, m + i) : this.i.push(m, m + i, m + i + 1) }
    return this
  }
  /** Vierkantstab (Gitterwerk) */
  stab(a, b, w) { return this.rohr(a, b, w * .7071, 4, w * .7071, false) }
  /** fertige three-Geometrie dazu; uv: 'kasten' = Metermass je Seite, sonst wie geliefert oder fn(x,y,z,n) */
  geo(g, uv = 'kasten') {
    const p = g.attributes.position, n = g.attributes.normal, u = g.attributes.uv, i0 = this.p.length / 3
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = n.getX(i), b = n.getY(i), c = n.getZ(i); let q
      if (typeof uv === 'function') q = uv(x, y, z, a, b, c); else if (uv === 'kasten') q = Math.abs(a) > Math.abs(b) && Math.abs(a) > Math.abs(c) ? [z, y] : Math.abs(b) > Math.abs(c) ? [x, z] : [x, y]; else q = [u.getX(i) * (uv[0] ?? 1), u.getY(i) * (uv[1] ?? 1)]
      this.ecke(x, y, z, a, b, c, ...q)
    }
    if (g.index) for (let i = 0; i < g.index.count; i++) this.i.push(i0 + g.index.getX(i)); else for (let i = 0; i < p.count; i++) this.i.push(i0 + i)
    return this
  }
  /** Platte aus Umriss [[x,y]...] in der Ebene z=0, Dicke nach +z, mit Fase */
  profil(P, dicke, fase = .008, loecher = [], uv = 'kasten') {
    const f = q => { const s = q instanceof T.Path ? q : new T.Path(q.map(([x, y]) => new T.Vector2(x, y))); return s }, s = new T.Shape(P.map(([x, y]) => new T.Vector2(x, y))); s.holes = loecher.map(f)
    const g = new T.ExtrudeGeometry(s, { depth: dicke - fase * 2, bevelEnabled: fase > 0, bevelThickness: fase, bevelSize: fase, bevelOffset: -fase, bevelSegments: 2, curveSegments: 20 }); g.translate(0, 0, fase); return this.geo(g, uv)
  }
  dreh(P, seg = 40, uv = [1, 1]) { return this.geo(new T.LatheGeometry(P.map(([r, y]) => new T.Vector2(Math.max(r, 1e-4), y)), seg), uv) }
  /** Rohr entlang Punkten */
  schlauch(P, r, seg = 40, rad = 8, zu = false, uv) { const k = new T.CatmullRomCurve3(P.map(q => V(...q)), zu, 'centripetal'); return this.geo(new T.TubeGeometry(k, seg, r, rad, zu), uv || [k.getLength(), r * 6.28]) }
  bau(mat, { wirft = true, faengt = true } = {}) {
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(this.n, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(this.u, 2)); g.setAttribute('color', new T.Float32BufferAttribute(this.c, 3))
    if (mat.userData.wuchs) g.setAttribute('wuchs', new T.Float32BufferAttribute(this.w, 4)); g.setIndex(this.p.length / 3 > 65535 ? new T.Uint32BufferAttribute(this.i, 1) : new T.Uint16BufferAttribute(this.i, 1))
    const m = new T.Mesh(g, mat); m.castShadow = wirft; m.receiveShadow = faengt; if (mat.userData.tiefe) m.customDepthMaterial = mat.userData.tiefe; this.p = this.n = this.u = this.c = this.w = this.i = null; return m
  }
}
/** Mehrere Netze je Material auf einmal: teile('beton') liefert das passende Netz */
export class Satz {
  constructor(mats) { this.mats = mats; this.n = {} }
  get(k) { return this.n[k] ??= new Netz() }
  alle(fn) { for (const k in this.mats) fn(this.get(k)); return this }
  bau(ziel, opt = {}) { for (const k in this.n) if (this.n[k].p.length) ziel.add(this.n[k].bau(this.mats[k], opt[k] || {})); return ziel }
}
/** Rundstahlkette von a nach b: Glieder abwechselnd um 90 Grad, straff */
export function kette(a, b, { d = .012, l = .085, br = .044 } = {}, ziel = []) {
  const A = V(...a), B = V(...b), D = B.clone().sub(A), L = D.length(), n = Math.max(2, Math.round(L / (l - d * 1.9))), q = new T.Quaternion().setFromUnitVectors(V(0, 1, 0), D.clone().divideScalar(L)), s = L / n / (l - d * 1.9)
  for (let i = 0; i < n; i++) ziel.push(new T.Matrix4().compose(A.clone().addScaledVector(D, (i + .5) / n), q.clone().multiply(new T.Quaternion().setFromAxisAngle(V(0, 1, 0), i % 2 * Math.PI / 2 + .35)), V(1, s, 1)))
  ziel.mass = { d, l, br }; return ziel
}
export function gliedGeo({ d, l, br }, fein = 1) {
  const r = (br - d) / 2, h = (l - d) / 2 - r, P = [], n = fein > .7 ? 6 : 4; for (let i = 0; i <= n; i++) { const w = i / n * Math.PI; P.push(V(Math.cos(w) * r, h + Math.sin(w) * r, 0)) } for (let i = 0; i <= n; i++) { const w = Math.PI + i / n * Math.PI; P.push(V(Math.cos(w) * r, -h + Math.sin(w) * r, 0)) }
  class K extends T.Curve { getPoint(t, o = V(0, 0, 0)) { t = (t % 1) * P.length; const i = Math.floor(t); return o.copy(P[i % P.length]).lerp(P[(i + 1) % P.length], t - i) } }
  return new T.TubeGeometry(new K(), P.length, d / 2, fein > .7 ? 7 : 5, true)
}
export function vieleMal(geo, mat, mats, farben) { if (!geo.attributes.color) geo.setAttribute('color', new T.Float32BufferAttribute(new Float32Array(geo.attributes.position.count * 3).fill(1), 3)); const m = new T.InstancedMesh(geo, mat, mats.length); mats.forEach((q, i) => { m.setMatrixAt(i, q); if (farben) m.setColorAt(i, farben[i]) }); m.castShadow = m.receiveShadow = true; m.computeBoundingSphere(); return m }

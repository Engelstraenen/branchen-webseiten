// Alles, was am Haken haengt. Ursprung jeder Gruppe = tiefster Punkt im Hakenmaul, Last haengt lotrecht darunter. Gewichte aus den Massen.
import { T, V, Netz, Satz, kette, gliedGeo, vieleMal, wuerfel, misch } from './geo.js'
export const BETON = 2.5, STAHL = 7.85
const ring = (n, y = -.02, r = .075, h = .17, d = .013) => { const P = []; for (let i = 0; i < 24; i++) { const w = i / 24 * Math.PI * 2; P.push([Math.sin(w) * r, y - h / 2 + Math.cos(w) * h / 2 + d, 0]) } n.schlauch(P, d, 48, 10, true); return y - h + d }
const los = (n, M) => { const m = n.bau(M.stahl); m.userData.los = true; return m }
const haken2 = (n, x, y, z, s = 1) => { n.farbe(.8); n.rohr([x, y, z], [x, y + .035 * s, z], .012 * s, 8); n.schlauch([[x, y + .03 * s, z], [x + .03 * s, y + .06 * s, z], [x, y + .1 * s, z], [x - .03 * s, y + .06 * s, z]], .008 * s, 20, 7, true) }
function gehaenge(g, M, punkte, y0, mass) { const L = []; for (const [p, vx = 0, vz = 0] of punkte) kette([vx, y0, vz], p, mass, L); g.add(vieleMal(gliedGeo(L.mass, mass?.fein ?? 1), M.kette, L)) }

export function korb(M) {                                                            // Bewehrungskorb 1,10 x 0,90 x 2,80 m
  const g = new T.Group(), n = new Netz(), r = wuerfel(3), H = 2.2, y1 = -1.45, y0 = y1 - H, a = .5, b = .4, ds = .028, db = .014; let v = 0
  const st = [], nx = 8, nz = 6; for (let i = 0; i < nx; i++) for (const s of [-1, 1]) st.push([misch(-a, a, i / (nx - 1)), s * b]); for (let i = 1; i < nz - 1; i++) for (const s of [-1, 1]) st.push([s * a, misch(-b, b, i / (nz - 1))])
  const er = [st[0], st[1], st[nx * 2 - 2], st[nx * 2 - 1]]
  for (const [x, z] of st) { const o = (r() - .5) * .05, f = .8 + r() * .35; n.farbe(f, f * .95, f * .9); n.rohr([x + (r() - .5) * .01, y0 + o, z + (r() - .5) * .01], [x, y1 + .06 + o, z], ds / 2, 7); v += H * ds * ds * .785 }
  for (let y = y0 + .12; y < y1 - .04; y += .125) { const yy = y + (r() - .5) * .014, A = a + ds / 2 + db / 2, B = b + ds / 2 + db / 2, f = .85 + r() * .35; n.farbe(f, f * .94, f * .88); for (const [p, q] of [[[-A, -B], [A, -B]], [[A, -B], [A, B]], [[A, B], [-A, B]], [[-A, B], [-A, -B]]]) n.rohr([p[0], yy, p[1]], [q[0], yy + (r() - .5) * .008, q[1]], db / 2, 6); v += 4 * (a + b) * db * db * .785; if ((y * 8 | 0) % 2 === 0) for (const x of [-.24, .24]) { n.rohr([x, yy + .015, -B], [x, yy + .015, B], db / 2, 6); v += 2 * b * db * db * .785 } }
  const u = new Netz(), rn = new Netz(), yr = ring(rn); g.add(n.bau(M.bewehrung), u.bau(M.stahl), los(rn, M)); gehaenge(g, M, er.map(([x, z]) => [[x, y1 - .06, z], x * .03, z * .03]), yr, { d: .013, l: .092, br: .048 })
  g.userData = { t: v * STAHL, unten: y0, name: 'Bewehrungskorb' }; return g
}
export function kuebel(M) {                                                          // 1000-l-Kuebel
  const g = new T.Group(), n = new Netz(), u = new Netz(), gu = new Netz(), y1 = -.62, R = .69, r = .15, hz = .42, hk = 1.02, w = .007, P = [[R - .01, y1], [R + .022, y1 + .006], [R + .026, y1 - .03], [R, y1 - .036], [R, y1 - hz + .012], [R + .012, y1 - hz], [R, y1 - hz - .012], [r + .012, y1 - hz - hk], [r + .014, y1 - hz - hk - .02]]
  n.dreh([...P].reverse(), 72, [4.4, 1.9]); n.farbe(.62); n.dreh([[R - .012, y1 - .001], [R - w - .004, y1 - .03], [R - w - .004, y1 - hz], [r, y1 - hz - hk]], 60, [4.4, 1.6]); n.farbe(1)
  const yk = y1 - hz - hk; n.dreh([[r + .012, yk - .19], [r + .016, yk - .19], [r + .05, yk - .185], [r + .05, yk - .165], [r + .018, yk - .16], [r + .018, yk - .05], [r + .055, yk - .045], [r + .055, yk - .015], [r + .014, yk - .012]], 40, [1, .3])
  for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283; u.rohr([Math.cos(a) * (r + .038), yk - .058, Math.sin(a) * (r + .038)], [Math.cos(a) * (r + .038), yk - .004, Math.sin(a) * (r + .038)], .009, 6) }
  // Schauglas-Rippen, Gestell mit vier Beinen und Fussring, Schieberhebel
  for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283 + .3, c = Math.cos(a), s = Math.sin(a); n.farbe(.9).rohr([c * (R + .003), y1 - hz - .02, s * (R + .003)], [c * (r + .03), yk + .06, s * (r + .03)], .006, 6) } n.farbe(1)
  const F = .72, yf = yk - .16; for (let i = 0; i < 4; i++) { const a = i / 4 * 6.283 + .62, c = Math.cos(a), s = Math.sin(a); u.farbe(.85); u.rohr([c * (R + .03), y1 - .05, s * (R + .03)], [c * F, yf, s * F], .021, 10); u.box(c * (R + .02) - .05, y1 - .12, s * (R + .02) - .05, c * (R + .02) + .05, y1 - .03, s * (R + .02) + .05, .006); u.rohr([c * (F), yf + .1, s * F], [c * (r + .04), yk - .03, s * (r + .04)], .012, 8); u.rohr([c * F, yf - .012, s * F], [c * F, yf + .006, s * F], .055, 12) }
  const K = []; for (let i = 0; i < 24; i++) { const a = i / 24 * 6.283; K.push([Math.cos(a) * F, yf + .1, Math.sin(a) * F]) } u.schlauch(K, .013, 72, 8, true)
  u.farbe(1); u.rohr([.17, yk - .09, .05], [.62, yk + .22, .12], .013, 8); u.rohr([.62, yk + .22, .12], [.74, yk + .24, .13], .019, 10); u.rohr([-.18, yk - .1, 0], [.18, yk - .1, .05], .016, 8)
  gu.dreh([[.128, yk - .34], [.142, yk - .34], [.146, yk - .32], [.15, yk - .24], [.166, yk - .235], [.166, yk - .195], [.15, yk - .19], [.13, yk - .19]], 32, [1, .5]); gu.dreh([[.126, yk - .2], [.126, yk - .34]].reverse(), 24)
  const rn = new Netz(), yr = ring(rn); for (const s of [-1, 1]) { u.farbe(1); u.box(s * (R - .01) - .02, y1 - .06, -.05, s * (R - .01) + .02, y1 + .075, .05, .008) } g.add(n.bau(M.kuebel), u.bau(M.stahl), los(rn, M), gu.bau(M.gummi)); gehaenge(g, M, [[[-R + .02, y1 + .05, 0], -.03], [[R - .02, y1 + .05, 0], .03]], yr, { d: .017, l: .118, br: .06 })
  const V1 = Math.PI * R * R * hz + Math.PI * hk / 3 * (R * R + R * r + r * r); g.userData = { t: V1 * .96 * BETON + .32, leer: .32, vol: V1 * .96, unten: yk - .34, name: 'Betonkübel' }; return g
}
export const STUFE = { n: 9, s: .27, h: .18333, br: 1.4 }   // 2 Steigungen + 1 Auftritt = 63,7 cm
export function treppe(M) {                                                          // Fertigteillauf, 9 Stufen, steigt nach +x
  const { n: k, s, h, br } = STUFE, L = k * s, H = k * h, wa = .2, g = new T.Group(), n = new Netz(), u = new Netz(), dy = -4.3, P = [[-L / 2, 0]]
  for (let i = 0; i < k; i++) P.push([-L / 2 + i * s, (i + 1) * h], [-L / 2 + (i + 1) * s, (i + 1) * h])
  const c = Math.atan2(h, s), un = wa / Math.cos(c); P.push([L / 2, H - .26], [L / 2 - .12, H - .26]); P.push([-L / 2 + .26, h * (.26 / s) - un + h * .55], [-L / 2 + .2, 0])
  let A = 0; for (let i = 0; i < P.length; i++) { const [a, b] = P[i], [d, e] = P[(i + 1) % P.length]; A += (a * e - d * b) / 2 }
  n.lage(0, dy, -br / 2); n.profil(P.reverse(), br, .009, [], (x, y, z, a, b, c) => Math.abs(c) > .7 ? [x, y] : Math.abs(b) > .7 ? [z + .4, x] : [z + .9, y + .37]); n.lage()
  const auge = []; for (const i of [1, k - 2]) for (const z of [-.42, .42]) { const p = [-L / 2 + (i + .5) * s, dy + (i + 1) * h, z]; haken2(u, ...p, 1.15); auge.push([p[0], p[1] + .1, p[2]]) }
  const rn = new Netz(), yr = ring(rn); g.add(n.bau(M.beton), u.bau(M.stahl), los(rn, M)); gehaenge(g, M, auge.map(p => [p, p[0] * .02, p[2] * .06]), yr, { d: .016, l: .11, br: .056 }); g.userData = { t: Math.abs(A) * br * BETON, unten: dy, hoch: H, lang: L, name: 'Treppenlauf' }; return g
}
/** Wandscheibe W x H x D mit Fensterloch, Aussenseite +z, Ursprung unten Mitte innen */
export const WAND = { w: 3.36, h: 3.28, d: .3, fb: 1.5, fh: 1.7, fy: .86 }
export function scheibe(n, w, h, d, F, k = .012) {
  const e = (x, y, z, a, b, c, u, v) => n.ecke(x, y, z, a, b, c, u, v), q = (a, b, c, f) => { n.i.push(a, b, c, a, c, f) }, x0 = -w / 2, x1 = w / 2
  for (const s of [1, -1]) {                                                        // Vorder- und Rueckseite als Rahmen
    const z = s > 0 ? d : 0, A = [[x0 + k, k], [x1 - k, k], [x1 - k, h - k], [x0 + k, h - k]], B = F ? [[-F.b / 2, F.y], [F.b / 2, F.y], [F.b / 2, F.y + F.h], [-F.b / 2, F.y + F.h]] : null
    const a = A.map(([x, y]) => e(x, y, z, 0, 0, s, x, y)); if (!B) { s > 0 ? q(...a) : q(a[3], a[2], a[1], a[0]); continue }
    const b = B.map(([x, y]) => e(x, y, z, 0, 0, s, x, y)); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; s > 0 ? q(a[i], a[j], b[j], b[i]) : q(b[i], b[j], a[j], a[i]) }
  }
  const S = [[x0, x1, 0, 0, 0, -1], [x1, x1, 0, h, 1, 0], [x1, x0, h, h, 0, 1], [x0, x0, h, 0, -1, 0]]
  for (const [xa, xb, ya, yb, nx, ny] of S) {
    const ex = Math.sign(xb - xa) * k, ey = Math.sign(yb - ya) * k, ix = -nx * k, iy = -ny * k, u = (x, y, z) => nx ? [z, y] : [x, z]
    const a = [[xa + ex, ya + ey, k], [xb - ex, yb - ey, k], [xb - ex, yb - ey, d - k], [xa + ex, ya + ey, d - k]].map(([x, y, z]) => e(x, y, z, nx, ny, 0, ...u(x, y, z))); q(a[0], a[1], a[2], a[3])
    for (const s of [1, -1]) { const z = s > 0 ? d : 0, f = [[xa + ex + ix, ya + ey + iy], [xb - ex + ix, yb - ey + iy]].map(([x, y]) => e(x, y, z, 0, 0, s, x, y)); s > 0 ? q(a[3], a[2], f[1], f[0]) : q(a[1], a[0], f[0], f[1]) }
  }
  if (F) { const [l, r, u, o] = [-F.b / 2, F.b / 2, F.y, F.y + F.h]; for (const [xa, ya, xb, yb, nx, ny] of [[l, u, r, u, 0, 1], [r, u, r, o, -1, 0], [r, o, l, o, 0, -1], [l, o, l, u, 1, 0]]) { const a = [[xa, ya, 0], [xb, yb, 0], [xb, yb, d], [xa, ya, d]].map(([x, y, z]) => e(x, y, z, nx, ny, 0, ...(nx ? [z, y] : [x, z]))); q(a[3], a[2], a[1], a[0]) } }
}
/** Fenster dunkelgrau, zwei Fluegel; r = Rahmennetz, gl = Glasnetz, bl = Fensterbank */
export function fenster(r, gl, F, z, bank = true, riegel = 0) {
  const { b, h, y } = F, x0 = -b / 2, t = .07, z0 = z - .045, z1 = z + .045, fl = b > 1.1 ? 2 : 1
  r.box(x0, y, z0, x0 + t, y + h, z1, .004); r.box(-x0 - t, y, z0, -x0, y + h, z1, .004); r.box(x0 + t, y, z0, -x0 - t, y + t, z1, .004); r.box(x0 + t, y + h - t, z0, -x0 - t, y + h, z1, .004)
  const w = (b - 2 * t) / fl; for (let i = 0; i < fl; i++) { const a = x0 + t + i * w, c = a + w, s = .055, q0 = z - .03, q1 = z + .06; r.box(a, y + t, q0, a + s, y + h - t, q1, .005); r.box(c - s, y + t, q0, c, y + h - t, q1, .005); r.box(a + s, y + t, q0, c - s, y + t + s, q1, .005); r.box(a + s, y + h - t - s, q0, c - s, y + h - t, q1, .005); if (riegel) r.box(a + s, y + riegel, q0, c - s, y + riegel + .05, q1, .004); gl.box(a + s, y + t + s, z + .005, c - s, y + h - t - s, z + .025, 0) }
  if (bank) r.box(x0 - .02, y - .012, z + .04, -x0 + .02, y + .016, z + .17 + .04, .004)
}
export function wandteil(M) {
  const g = new T.Group(), n = new Netz(), r = new Netz(), gl = new Netz(), u = new Netz(), { w, h, d, fb, fh, fy } = WAND, dy = -h - 3.1, F = { b: fb, h: fh, y: fy }
  for (const q of [n, r, gl]) q.lage(0, dy, -d / 2); scheibe(n, w, h, d, F, .012); fenster(r, gl, F, d - .17); const P = []; for (const x of [-1.05, 1.05]) { haken2(u, x, dy + h, 0, 1.3); P.push([[x, dy + h + .11, 0], x * .02]) }
  const rn = new Netz(), yr = ring(rn); g.add(n.bau(M.fassade), r.bau(M.rahmen), gl.bau(M.klarglas), u.bau(M.stahl), los(rn, M)); gehaenge(g, M, P, yr, { d: .018, l: .125, br: .064 }); g.userData = { t: (w * h - fb * fh) * .22 * BETON + .13, unten: dy, name: 'Wandteil' }; return g   // 14 + 8 cm Beton, dazwischen Daemmung
}
export function kranz(M, viel) {                                                     // Richtkranz: Ring, vier Boegen, Baender
  const g = new T.Group(), k = new Netz(), u = new Netz(), ba = new Netz(), r = wuerfel(17), y0 = -2.35, H = 1.5, R = .98, sg = new Netz(), W = [], bahn = []
  const kr = w => V(Math.cos(w) * R, y0, Math.sin(w) * R), bo = (a, t) => { const rr = R * Math.max(0, Math.cos(t * 1.5707)) ** .62; return V(Math.cos(a) * rr, y0 + H * Math.max(0, Math.sin(t * 1.5707)) ** .9, Math.sin(a) * rr) }
  for (let i = 0; i < 44; i++) bahn.push([i / 44, 1 / 44 * 6.283 * R, t => kr(t * 6.283), .25]); for (let j = 0; j < 4; j++) for (let i = 0; i < 17; i++) bahn.push([i / 17.5, .125, t => bo(j * 1.5708 + .55, t), .25])
  k.schlauch(Array.from({ length: 24 }, (_, i) => kr(i / 24 * 6.283).toArray()),  .13, 64, 9, true); for (let j = 0; j < 4; j++) k.schlauch(Array.from({ length: 12 }, (_, i) => bo(j * 1.5708 + .55, i / 11).toArray()), .13, 28, 9)
  const Q = new T.Quaternion(), F = []; for (const [t, L, f, d] of bahn) {
    const p = f(t), tg = f(t + .01).sub(p).normalize(), n1 = V(0, 1, 0).cross(tg); if (n1.lengthSq() < .01) n1.set(1, 0, 0); n1.normalize(); const n2 = tg.clone().cross(n1), m = Math.round(viel * L / .13)
    for (let i = 0; i < m; i++) { const w = r() * 6.283, o = n1.clone().multiplyScalar(Math.cos(w)).addScaledVector(n2, Math.sin(w)), P = f(t + (r() - .5) * .024).addScaledVector(o, d * (.40 + .30 * r())), dir = tg.clone().multiplyScalar(r() < .75 ? .9 : -.5).addScaledVector(o, .5 + r() * .7).normalize(), x = dir.clone().cross(o).normalize(), z = x.clone().cross(dir); W.push(new T.Matrix4().makeBasis(x, dir, z).scale(V(.17, .2, .17).multiplyScalar((.80 + r() * .5) * (viel < 18 ? 1.16 : 1))).setPosition(P)); const h = .34 + r() * .46; F.push(new T.Color(h * .92, h, h * .84)) }
  }
  const zw = new T.PlaneGeometry(1, 1, 1, 2).translate(0, .42, 0), zp = zw.attributes.position; for (let i = 0; i < zp.count; i++) zp.setZ(i, -((zp.getY(i) - .1) ** 2) * .22); zw.computeVertexNormals(); g.add(vieleMal(zw, M.tanne, W, F))
  // Baender: schmale Streifen, unten ausschwingend und schraeg geschnitten
  const band = (a, L, br, rot, sch) => { const p = kr(a), i0 = ba.p.length / 3, q = V(-Math.sin(a), 0, Math.cos(a)), N = 26; ba.farbe(...(rot ? [.60, .035, .025] : [.86, .85, .82])); for (let i = 0; i <= N; i++) { const t = i / N, dr = a + sch * t * 1.1, e = V(-Math.sin(dr), 0, Math.cos(dr)), aus = .13 + .05 * Math.sin(t * 6 + a * 3) * t + sch * .22 * t * t, m = p.clone().add(V(Math.cos(a) * aus, .05 - t * L, Math.sin(a) * aus)).addScaledVector(q, Math.sin(t * 4.4 + a * 5) * .05 * t + sch * .2 * t * t); for (const s of [-1, 1]) { const f = m.clone().addScaledVector(e, s * br / 2); if (i === N && s > 0) f.y += br * .5; ba.ecke(f.x, f.y, f.z, Math.cos(dr + Math.sin(t * 5 + a) * .5), .12 * Math.cos(t * 6), Math.sin(dr + Math.sin(t * 5 + a) * .5), s, t * L) } } for (let i = 0; i < N; i++) { const k = i0 + i * 2; ba.i.push(k, k + 1, k + 2, k + 1, k + 3, k + 2) } }
  const B = [[.92, 1.2, 1, -.55], [1.04, 1.38, 0, -.35], [1.2, 1.5, 1, -.18], [1.4, 1.22, 0, .1], [1.55, 1.42, 1, .22], [1.72, 1.18, 0, .3], [1.86, 1.52, 0, .5], [2.02, 1.36, 1, .75], [4.1, 1.2, 1, 0], [4.5, 1.3, 0, .2], [4.9, 1.15, 1, .3]]; for (const [a, L, ro, s] of B) band(a, L, .105, ro, s)
  const rn = new Netz(), yr = ring(rn); for (let j = 0; j < 4; j++) { const p = bo(j * 1.5708 + .55, .82); sg.farbe(...(j % 2 ? [.86, .85, .82] : [.60, .035, .025])); sg.rohr([p.x * .06, yr, p.z * .06], p.toArray(), .016, 5) }
  g.add(k.bau(M.zweigkern), u.bau(M.stahl), los(rn, M), ba.bau(M.band), sg.bau(M.schleife)); g.userData = { t: .05, unten: y0 - 1.4, name: 'Richtkranz' }; return g
}
export function gestell(M) {                                                         // gelbes Stapelgestell mit 24 Baustuetzen, lange Ketten
  const g = new T.Group(), n = new Netz(), s = new Netz(), u = new Netz(), a = .62, b = .42, h = 1.05, dy = -4.9, w = .06; let v = 0
  for (const x of [-a, a]) for (const z of [-b, b]) { n.box(x - w / 2, dy, z - w / 2, x + w / 2, dy + h, z + w / 2, .006); haken2(u, x, dy + h, z, .8) }
  for (const y of [dy + .12, dy + .55, dy + h - .06]) { for (const z of [-b, b]) n.box(-a, y - .025, z - .025, a, y + .025, z + .025, .005); for (const x of [-a, a]) n.box(x - .025, y - .025, -b, x + .025, y + .025, b, .005) }
  for (let i = 0; i < 24; i++) { const y = dy + .19 + (i / 6 | 0) * .1, z = -.3 + i % 6 * .12, L = 1.45; s.farbe(.8 + (i * 37 % 10) * .03); s.rohr([-L, y, z], [.25, y, z], .032, 9); s.rohr([.25, y, z], [L, y, z], .026, 9); s.box(-L - .008, y - .055, z - .055, -L, y + .055, z + .055, .002); v += .0186 }
  const rn = new Netz(), yr = ring(rn); g.add(n.bau(M.krangelb), s.bau(M.zink), u.bau(M.stahl), los(rn, M)); gehaenge(g, M, [[-a, -b], [a, -b], [-a, b], [a, b]].map(([x, z]) => [[x, dy + h + .08, z], x * .05, z * .05]), yr, { d: .014, l: .1, br: .052, fein: .5 }); g.userData = { t: v + .085, unten: dy, name: 'Stützengestell' }; return g
}
/** Gitterstueck des Auslegers, 10 m, dreieckiger Querschnitt wie am Kran */
export function auslegerstueck(M) {
  const g = new T.Group(), n = new Netz(), u = new Netz(), dy = -3.6, L = 10.2; const v = gitter(n, -L / 2, L / 2, dy, 6); const L4 = []; const rn = new Netz(), yr = ring(rn)
  for (const x of [-2.6, 2.6]) for (const z of [-.62, .62]) L4.push([x, dy + .06, z]); const S = new Netz(); for (const p of L4) S.rohr([p[0] * .01, yr, p[2] * .02], p, .012, 6); g.add(n.bau(M.krangelb), u.bau(M.stahl), los(rn, M), S.bau(M.seil)); g.userData = { t: v * STAHL + .25, unten: dy - .1, name: 'Auslegerstück' }; return g
}
/** Auslegergitter von x0 bis x1, Untergurte bei y, Obergurt 1,5 m hoeher; gibt Stahlvolumen zurueck */
export function gitter(n, x0, x1, y, felder, B = .62, H = 1.35) {
  const f = (x1 - x0) / felder, gu = .11, di = .055; let v = 0; const st = (a, b, w, t = .006) => { n.stab(a, b, w); v += Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) * 4 * w * t }
  for (const z of [-B, B]) st([x0, y, z], [x1, y, z], gu, .009); st([x0, y + H, 0], [x1, y + H, 0], gu * 1.1, .01)
  for (let i = 0; i < felder; i++) { const a = x0 + i * f, m = a + f / 2, b = a + f; for (const z of [-B, B]) { st([a, y, z], [m, y + H, 0], di); st([m, y + H, 0], [b, y, z], di) } st([a, y, -B], [a, y, B], di); st([a, y, i % 2 ? -B : B], [b, y, i % 2 ? B : -B], di * .8) } st([x1, y, -B], [x1, y, B], di); return v
}

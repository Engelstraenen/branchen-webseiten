// Innenausbau der vier mittleren Achsen hinter der geoeffneten Suedfassade, dazu die Aussenanlagen.
// Startzeiten 10..13 = Abschnitt "Bautenstand" (Rate 4 beginnt bei 10, Rate 5 bei 11, Rate 6 bei 12)
import { T, V, Satz, wuerfel, misch } from './geo.js'
import { Y } from './haus.js'
const ZH = 5.7, ZV = 10.72                                                            // Rueckwand, vordere Deckenkante
/** Vier Geschosse, je zwei Felder; in jedem Feld ein grosser und ein kleiner Raum (Bad oder Kueche) */
export function ausbau(M) {
  const g = new T.Group(), s = new Satz(M), r = wuerfel(31), roh = s.get('steinW'), bu = s.get('buntW'), pu = s.get('putzW'), es = s.get('deckeW'), fl = s.get('flieseW'), pa = s.get('parkettW'), mo = s.get('buntW'), ho = s.get('holzW')
  const auf = (n, y, t) => n.wuchs((x, yy, z) => [x, y, z, t]), quer = (n, x0, t, d = .22) => n.wuchs((x, y, z) => [x0, y, z, t]), punkt = (n, a, t) => n.wuchs(() => [...a, t])
  const RAEUME = [['bad', 'wohnen', 0], ['schlafen', 'kueche', 1], ['kueche', 'wohnen', 1], ['bad', 'schlafen', 0]]
  for (let l = 1; l < 5; l++) for (const f of [0, 1]) {
    const y = Y[l], h = Y[l + 1] - y - .28, o = y + h, x0 = f ? .22 : -6.38, x1 = f ? 6.38 : -.22, klein = 2.35, [ra, rb, li] = RAEUME[(l + f * 2) % 4], xt = li ^ f ? x0 + klein : x1 - klein, ks = li ^ f ? [x0, xt - .06] : [xt + .06, x1], gs = li ^ f ? [xt + .06, x1] : [x0, xt - .06], art = ra === 'bad' || rb === 'bad' ? 'bad' : 'kueche', gross = ra === 'wohnen' || rb === 'wohnen' ? 'wohnen' : 'schlafen', v = (l - 1) * .035 + f * .02
    // Trennwaende aus Kalksandstein
    auf(roh, y, 10.02 + v); roh.farbe(.95 + r() * .06); roh.box(x0, y, ZH - .17, x1, o, ZH, .004); roh.box(xt - .055, y, ZH, xt + .055, o, ZV - .5, .004)
    // Heizung: Verteiler und Schleifen auf der Daemmung
    const hz = [.72, .10, .05], ka = [.10, .23, .52], gr = [.46, .47, .47], or = [.80, .33, .05], sw = [.05, .05, .055]
    for (const [a, b] of [gs, ks]) { const P = [], n = Math.floor((ZV - ZH - .9) / .4); for (let i = 0; i <= n; i++) { const z = ZH + .3 + i * .4, L = i % 2 ? [b - .22, a + .22] : [a + .22, b - .22]; P.push([L[0], y + .03, z], [L[1], y + .03, z]) } punkt(bu, [P[0][0], y, ZH + .1], 10.2 + v); bu.farbe(...hz); for (let i = 0; i < P.length - 1; i++) bu.rohr(P[i], P[i + 1], .02, 6, .02, false) }
    const sx = li ^ f ? xt - .35 : xt + .35; auf(bu, y, 10.12 + v); for (const [d, c, w] of [[0, hz, .05], [.16, ka, .05], [.34, gr, .085]]) { bu.farbe(...c).rohr([sx + (li ^ f ? -d : d), y, ZH + .09], [sx + (li ^ f ? -d : d), o, ZH + .09], w, 10) }
    // Sanitaer: Leitung zu den Anschluessen im kleinen Raum
    const kx = li ^ f ? ks[0] + .35 : ks[1] - .35; quer(bu, sx, 10.24 + v); bu.farbe(...hz).rohr([sx, y + 1.05, ZH + .05], [kx, y + 1.05, ZH + .05], .034, 8); bu.farbe(...ka).rohr([sx, y + .92, ZH + .05], [kx, y + .92, ZH + .05], .034, 8); bu.farbe(...gr).rohr([sx, y + .35, ZH + .08], [kx, y + .42, ZH + .08], .05, 10)
    // Elektro: Leerrohre unter der Decke, Abgaenge zu Dosen
    quer(bu, x0, 10.3 + v); bu.farbe(...or); for (const d of [0, .07, .14]) bu.rohr([x0 + .1, o - .05, ZH + .3 + d], [x1 - .1, o - .05, ZH + .3 + d], .024, 6); auf(bu, y, 10.36 + v); for (const q of [gs[0] + .5, (gs[0] + gs[1]) / 2, gs[1] - .5, (ks[0] + ks[1]) / 2]) { bu.farbe(...or).rohr([q, y + .35, ZH + .02], [q, o - .05, ZH + .02], .026, 6); bu.farbe(...sw); for (const e of [.3, 1.05]) bu.box(q - .045, y + e, ZH, q + .045, y + e + .09, ZH + .04, .01) }
    // Innenputz und Decke
    auf(pu, y, 10.58 + v); pu.farbe(1).box(x0, y, ZH + .1, xt - .055, o, ZH + .125, .003); pu.box(xt + .055, y, ZH + .1, x1, o, ZH + .125, .003); for (const e of [-1, 1]) pu.box(xt + e * .067 - .012, y, ZH + .12, xt + e * .067 + .012, o, ZV - .5, .003); pu.box(xt - .079, y, ZV - .5, xt + .079, o, ZV - .485, .002)
    pu.wuchs((x, yy, z) => [x, o, ZH, 10.72 + v]); pu.farbe(1.02).box(x0, o - .025, ZH, x1, o - .002, ZV, .002); for (const [a, e] of [[x0, 1], [x1, -1]]) { auf(pu, y, 10.66 + v); pu.box(Math.min(a, a + e * .02), y, ZH, Math.max(a, a + e * .02), o, ZV - .1, .002) }
    // Estrich
    quer(es, x0, 11.04 + v * 1.4); es.uv = [r() * 9, r() * 9]; es.farbe(1.12).box(x0, y - .005, ZH + .12, x1, y + .075, ZV - .02, .006)
    // Fliesen im kleinen Raum, Bodenbelag im grossen
    const [ka0, ka1] = ks, [ga0, ga1] = gs, yb = y + .08, ton = [[.80, .84, .82], [.52, .62, .60], [.86, .82, .74], [.40, .45, .50]][(l + f) % 4]
    if (art === 'bad') { auf(fl, yb, 11.5 + v); fl.farbe(...ton).box(ka0 + .02, yb, ZH + .125, ka1 - .02, yb + 2.05, ZH + .14, 0); for (const [a, e] of [[ka0 + .02, 1], [ka1 - .02, -1]]) fl.box(Math.min(a, a + e * .014), yb, ZH + .14, Math.max(a, a + e * .014), yb + 1.25, ZV - .55, 0); quer(fl, ka0, 11.42 + v); fl.farbe(ton[0] * .7, ton[1] * .7, ton[2] * .7).box(ka0, yb - .005, ZH + .12, ka1, yb + .008, ZV - .02, 0) }
    else { auf(fl, yb + .9, 11.52 + v); fl.farbe(...ton).box(ka0 + .02, yb + .9, ZH + .125, ka1 - .02, yb + 1.5, ZH + .14, 0); quer(pa, ka0, 12.06 + v); pa.farbe(.9).box(ka0, yb - .005, ZH + .12, ka1, yb + .01, ZV - .02, 0) }
    quer(pa, ga0, 12.02 + v); pa.uv = [r() * 5, r() * 5]; pa.farbe(1).box(ga0, yb - .005, ZH + .12, ga1, yb + .01, ZV - .02, 0); pa.uv = [0, 0]
    // Bezugsfertig: Tueren, Kueche, Bad, dazu Moebel als Massstab
    const t = 12.2 + v * 1.6, tx = misch(ga0, ga1, li ^ f ? .84 : .16), B = (c, a, b, d, e, q, u, k = .008) => mo.farbe(...c).box(a, b, d, e, q, u, k), W = [.80, .79, .75], D = [.11, .12, .13]; auf(mo, yb, t); auf(ho, yb, t)
    B(D, tx - .5, yb, ZH + .12, tx + .5, yb + 2.1, ZH + .15); B([.62, .60, .55], tx - .44, yb + .01, ZH + .13, tx + .44, yb + 2.04, ZH + .165)
    if (art === 'bad') { const a = ka0 + .12, b = ka1 - .12; B(W, a, yb, ZH + .16, b, yb + .56, ZH + .92, .03); B([.62, .66, .68], a + .08, yb + .5, ZH + .24, b - .08, yb + .565, ZH + .84, .02); const wx = li ^ f ? ka0 + .3 : ka1 - .3; B(W, wx - .2, yb + .3, 8.3, wx + .2, yb + .43, 8.85, .04); B(W, wx - .26, yb + .75, 9.35, wx + .26, yb + .88, 9.9, .03) }
    else { B([.24, .30, .27], ka0 + .05, yb + .1, ZH + .15, ka1 - .05, yb + .86, ZH + .72); B([.70, .68, .63], ka0 + .03, yb + .86, ZH + .14, ka1 - .03, yb + .9, ZH + .75, .004); B([.24, .30, .27], ka0 + .05, yb + 1.5, ZH + .15, ka1 - .05, yb + 2.15, ZH + .5); B(D, ka0 + .7, yb + .9, ZH + .25, ka0 + 1.3, yb + .91, ZH + .65, .002) }
    const m = (ga0 + ga1) / 2 + (li ^ f ? -.35 : .35); if (gross === 'wohnen') { const c = l % 2 ? [.40, .10, .06] : [.22, .30, .36]; B(c, m - 1.0, yb + .1, 6.5, m + 1.0, yb + .44, 7.35, .05); B(c, m - 1.0, yb + .1, 6.3, m + 1.0, yb + .82, 6.52, .05); for (const e of [-1, 1]) B(c, m + e * 1.08 - .11, yb + .1, 6.3, m + e * 1.08 + .11, yb + .6, 7.35, .05); ho.farbe(.8).box(m - .5, yb + .34, 8.0, m + .5, yb + .38, 8.55, .01); for (const e of [-.42, .42]) for (const q of [8.06, 8.49]) ho.box(m + e - .02, yb, q - .02, m + e + .02, yb + .34, q + .02, .002); B([.52, .47, .40], m - 1.3, yb, 6.9, m + 1.3, yb + .012, 9.2, .002); B([.70, .52, .33], m - .55, yb + 1.25, ZH + .13, m + .55, yb + 1.95, ZH + .155) }
    else { ho.farbe(.75).box(m - .95, yb + .12, 6.0, m + .95, yb + .32, 8.15, .02); ho.box(m - .95, yb, 5.86, m + .95, yb + .95, 5.95, .01); B([.84, .82, .77], m - .9, yb + .32, 6.02, m + .9, yb + .5, 8.1, .06); B(l % 2 ? [.30, .36, .32] : [.50, .22, .14], m - .92, yb + .4, 6.8, m + .92, yb + .54, 8.12, .05); for (const e of [-.45, .45]) B([.9, .89, .86], m + e - .34, yb + .5, 6.06, m + e + .34, yb + .62, 6.5, .05) }
    mo.wuchs((x, yy, z) => [x, o, z, t]); B(D, m - .006, o - .55, 7.9, m + .006, o - .03, 7.912, 0); B([.86, .80, .66], m - .2, o - .72, 7.7, m + .2, o - .55, 8.1, .06)
  }
  s.bau(g); g.children.forEach(c => { c.castShadow = false }); return g
}
/** Baum aus Laubkarten, wie in der Stadt, aber dichter */
export function baum(l, st, x, z, s, r, dicht = 4) {
  const H = 9.5 * s, br = 3.3 * s, F = .62 + r() * .25; st.lage().farbe(.16, .14, .115).rohr([x, 0, z], [x + .2 * s, H * .42, z], .15 * s, 7, .1 * s, false)
  for (let b = 0; b < 9; b++) { const a = b * 2.4 + r(), e = .28 + .55 * r(), by = H * (b === 0 ? .84 : .38 + .42 * r()), bx = Math.cos(a) * br * (b === 0 ? .1 : e), bz = Math.sin(a) * br * (b === 0 ? .1 : e), w0 = br * (.34 + .2 * r()); st.rohr([x + .15 * s, H * .34, z], [x + bx * .9, by, z + bz * .9], .05 * s, 5, .015 * s, false)
    for (let i = 0; i < dicht; i++) { const ry = i / dicht * 3.14 + r() * .7, rx = (r() - .5) * 1.1, ax = V(Math.cos(ry), 0, Math.sin(ry)), up = V(-Math.sin(ry) * Math.sin(rx), Math.cos(rx), Math.cos(ry) * Math.sin(rx)), w = w0 * (1.15 + r() * .35), ui = r() < .5
      const q = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => { const o = ax.clone().multiplyScalar(a * w).addScaledVector(up, b * w * .92), no = V(bx * 1.3 + o.x, by - H * .52 + o.y * .8, bz * 1.3 + o.z).normalize(), li = Math.min(1, Math.max(0, (by + o.y - H * .22) / (H * .75))), f = F * (.55 + .72 * li); l.farbe(f * 1.06, f, f * .84); return l.ecke(x + bx + o.x, by + o.y, z + bz + o.z, no.x, no.y * .8 + .35, no.z, ui ? (a + 1) / 2 : (1 - a) / 2, (b + 1) / 2) }); l.i.push(q[0], q[1], q[2], q[0], q[2], q[3]) } }
}
/** Aussenanlagen vor dem Haus: Rasen, Hecken, Baeume, Bank */
export function garten(M) {
  const g = new T.Group(), s = new Satz(M), r = wuerfel(12), l = s.get('laub'), st = s.get('fern'), ra = s.get('rasen'), b = s.get('beton'), h = s.get('holz')
  ra.box(-22, .04, 20.2, 3.2, .1, 43.6, .02); ra.box(7.4, .04, 20.2, 27, .1, 43.6, .02); b.farbe(1.0).box(3.2, .03, 20, 7.4, .085, 43.7, .01); for (let i = 0; i < 12; i++) b.farbe(.9 + r() * .12).box(3.3, .06, 20.2 + i * 1.95, 7.3, .1, 22.1 + i * 1.95, .008)
  for (const [x, z, k] of [[-18, 30, .8], [-19.5, 40, .6], [12, 37, .66], [21.5, 29, .84], [25, 40, .6]]) baum(l, st, x, z, k, r)
  for (const [x0, x1, z] of [[-21, 1.6, 43], [9, 26.5, 43]]) for (let x = x0; x < x1; x += .34) for (let i = 0; i < 3; i++) { const y = .3 + r() * .55, w = .42, ry = r() * 3.14, f = .4 + y * .42; l.farbe(f * 1.05, f, f * .8); const q = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, c]) => l.ecke(x + Math.cos(ry) * a * w, y + c * w * .8, z + Math.sin(ry) * a * w * .7, Math.cos(ry + 1.57) * .4, .7, .5, (a + 1) / 2, (c + 1) / 2)); l.i.push(q[0], q[1], q[2], q[0], q[2], q[3]) }
  for (const x of [-4, 11]) { b.farbe(.9).box(x - .9, .1, 25, x - .7, .5, 25.5, .01); b.box(x + .7, .1, 25, x + .9, .5, 25.5, .01); for (let i = 0; i < 4; i++) h.farbe(.8 + r() * .2).box(x - 1.1, .5, 24.98 + i * .14, x + 1.1, .55, 25.1 + i * .14, .005) }
  s.bau(g); return g
}

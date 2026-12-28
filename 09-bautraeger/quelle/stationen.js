// Zwei weitere Auftritte derselben Welt: der Schieber "Bautenstand" und die leere Nachbarflaeche beim Kontakt.
import { T, V, Netz, klemm, weich, misch } from './geo.js'
import { U } from './stoff.js'
import { bahn } from './ablauf.js'
import * as K from './kran.js'
import { ausbau, garten } from './ausbau.js'
const R = Math.PI / 180, folge = (a, x) => a.reduce((s, [x0, x1, y0, y1]) => x >= x0 ? misch(y0, y1, klemm((x - x0) / (x1 - x0))) : s, a[0][2])
export function stationen(w) {
  const { M, sc, tk, mob, kab, hk, seile, last, grube, rand, bau, fas, fuell, frisch, leine, platz, fertig, strahl, so, HIM, stelle, kam, A, setzeUn } = w, neu = new T.Group(); neu.visible = false; sc.add(neu)
  let da = null                                                                       // Innenausbau und Garten entstehen erst, wenn der Leser in die Naehe kommt
  const hole = () => { if (da) return da; const e = new Netz(); e.box(-14.95, -6.3, -12.55, 14.95, 0, 12.55, 0); da = { innen: ausbau(M), garten: garten(M), aushub: e.bau(M.erde), grund: grundstueck(M) }; da.aushub.position.y = 0; da.dazu = [da.innen, da.garten, da.aushub, da.grund.g]; sc.add(...da.dazu); return da }
  const alles = [tk, mob, hk, grube, rand, bau, fas, fuell, frisch, leine, platz, fertig, strahl], aus = () => { alles.forEach(o => { o.visible = false }); seile.forEach(s => { s.m.visible = false }); for (const k in last) last[k].visible = false; kab.visible = false; da?.dazu.forEach(o => { o.visible = false }) }
  const an = () => { fertig.children[fertig.children.length - 1].visible = true; fas.userData.vorn.forEach(g => { g.scale.y = 1; g.position.y = 0 }); last.wand.rotation.y = 0; seile.forEach(s => { s.m.visible = true }); da?.dazu.forEach(o => { o.visible = false }); tk.visible = hk.visible = true }
  const licht = (r, m, h) => { so.target.position.set(...m); so.position.set(...r).normalize().multiplyScalar(110).add(so.target.position); const c = so.shadow.camera; c.left = c.bottom = -h; c.right = c.top = h; c.near = 1; c.far = 230; c.updateProjectionMatrix() }
  const seil = (o, d, oben, wo) => { const uh = hk.userData, yb = o.y + uh.oben; hk.visible = true; hk.position.copy(o); hk.rotation.y = d; seile.forEach(s => { const x = s.x * uh.rolle, z = uh.seilZ[s.z], c = Math.cos(d), q = Math.sin(d), dick = Math.max(1, o.distanceTo(wo) / 16); s.m.visible = true; s.m.position.set(o.x + x * c + z * q, yb, o.z - x * q + z * c); s.m.scale.set(dick, oben - yb, dick) }) }
  const sicht = K8 => { const wege = bahn(K8, 8); return q => { const [x, y, z, a, n, f, h, c] = wege.map(k => k(q)); return { P: V(x, y, z), a: a * R, n: n * R, f, hor: h, cx: c } } }
  // --- Bautenstand: q = bezahlte Raten 0..7
  const QB = sicht([[0, [-15, 8, 45, -77, 0, 700, 372, -205]], [1.2, [-15, 9, 46, -77, 0, 700, 372, -205]], [2, [-13, 11, 47, -79, 0, 700, 372, -205]], [3, [-10, 11, 45, -81, 0, 740, 372, -205]], [3.35, [-6, 9.4, 33, -82, 0, 800, 350, -215]], [5.6, [-3.4, 9.4, 32, -85.5, 0, 820, 350, -205]], [6.1, [-10, 8, 46, -80, 0, 740, 400, -205]], [7, [-15, 5, 52, -75, 0, 740, 440, -205]]])
  const HB = q => { const k = QB(q); k.cx = q > 3 && q < 6 ? 14 : 0; k.f *= 1.24; k.hor += 34; return k }                 // Handy: Buehne ist nur gut halb so hoch, Haus in die Mitte
  function bautenstand(q, hoch) {
    const d = hole(), kr = tk.userData; aus(); const p = folge([[0, 1, 1, 1.2], [1, 1.5, 1.24, 2.0], [1.5, 2, 3.24, 4.0], [2, 2.05, 4, 5.42], [2.05, 2.95, 5.42, 6.9], [2.95, 3, 6.9, 10], [3, 6, 10, 13]], q); U.uP.value = p; U.uDach.value = -99
    const t = klemm(q); d.aushub.visible = t < 1; d.aushub.position.y = -6.35 * weich(.06, .92, t); grube.visible = q > .02 && p < 1.75; rand.visible = q > .7 && p < 1.46; bau.visible = q > 1; fas.visible = q > 2; fuell.visible = p > 1.34; frisch.visible = p > 3; const ua = frisch.userData; ua.uR.value = 40; ua.uH.value = 0; ua.uNass.value = 0; last.wand.visible = q > 2.9; last.wand.position.copy(A.steht.wand[2]); last.wand.rotation.y = Math.PI; last.wand.children.forEach(c => { c.visible = !(c.isInstancedMesh || c.userData.los) })
    const offen = weich(3.02, 3.3, q) * (1 - weich(5.62, 5.92, q)); fas.userData.vorn.forEach((g, i) => { const s = Math.max(.001, 1 - weich(i * .12, .64 + i * .12, offen)); g.visible = s > .002; g.scale.y = s; g.position.y = g.userData.y * (1 - s) }); d.innen.visible = q > 3 && q < 5.95
    // Aussenanlagen, Kran weg
    const kran = q < 5.75; platz.visible = q < 5.75; fertig.visible = !platz.visible; fertig.children[fertig.children.length - 1].visible = false; d.garten.visible = q > 6; d.garten.scale.y = Math.max(.01, weich(6.02, 6.6, q)); tk.visible = kran
    const wo = hoch ? HB(q) : QB(q)
    if (kran) { kr.hoch.visible = false; kr.kopf.visible = kr.unten.visible = kr.fern.visible = true; kr.kurz.visible = false; kr.kabAussen.visible = true
      const la = q > .75 && q < 1.05 ? 'korb' : q > 1.05 && q < 1.92 ? 'kuebel' : q > 2.02 && q < 2.98 ? 'wand2' : null, sch = q * 9, o = V(misch(-9, 9, .5 + .5 * Math.sin(sch * .7)), Math.max(19.5, 0) + 2.2 * Math.sin(sch), q > 2 && q < 3 ? 13.4 : misch(-2, 6, .5 + .5 * Math.cos(sch * .5))); if (q < 1.05) o.y = misch(20, 9, weich(.7, .95, q)); if (q >= 3) { o.set(17, 21.5, 14) }
      const a = Math.atan2(o.z - K.TK.z, o.x - K.TK.x); kr.kopf.rotation.y = -a; kr.kopf.position.y = 0; kr.katze.position.x = Math.hypot(o.x - K.TK.x, o.z - K.TK.z); seil(o, -.4, K.TK.yJ - .3, wo.P); if (la && last[la]) { const g = last[la]; g.visible = true; g.children.forEach(c => { c.visible = true }); g.position.copy(o); g.rotation.y = .5 } }
    stelle(wo); HIM.position.copy(kam.position); setzeUn(0, 90, 260); licht([-.42, .78, .62], [0, 5, 6], hoch ? 32 : 36)
  }
  // --- Kontakt: leere Nachbarflaeche links vom fertigen Haus. t = 0..1 Einfahrt, wahl = Weg, m2 und geschosse aus dem Formular
  const QK = sicht([[0, [-34, 9, 66, -84, 0, 700, 330, 215]], [1, [-35, 4.6, 58, -86, 0, 720, 372, 215]]]), HKo = sicht([[0, [-34, 10, 70, -86, 0, 700, 330, 0]], [1, [-35, 5.4, 62, -86, 0, 760, 380, 0]]])
  const kz = { m2: 900, etagen: 4, wahl: 0, h: 5.7 }, ziel = { m2: 900, etagen: 4, h: 5.7 }
  function kontakt(t, hoch, dt) {
    const d = hole(); aus(); U.uP.value = 13; U.uDach.value = 15.6; for (const o of [bau, fas, fuell, frisch, fertig, d.garten]) o.visible = true; fertig.children[fertig.children.length - 1].visible = false; d.garten.scale.y = 1; frisch.userData.uR.value = 40; frisch.userData.uNass.value = 0; frisch.userData.uH.value = 0; fas.userData.vorn.forEach(g => { g.visible = true; g.scale.y = 1; g.position.y = 0 }); last.wand.visible = true; last.wand.position.copy(A.steht.wand[2]); last.wand.rotation.y = Math.PI; last.wand.children.forEach(c => { c.visible = !(c.isInstancedMesh || c.userData.los) })
    let rege = false; for (const k of ['m2', 'etagen', 'h']) { const u = ziel[k] - kz[k]; if (Math.abs(u) > (k === 'm2' ? 1 : .004)) { kz[k] += u * (1 - Math.exp(-(dt || .016) * 6)); rege = true } else kz[k] = ziel[k] }
    d.grund.g.visible = true; d.grund.stelle(kz.m2, kz.etagen, kz.wahl); const wo = hoch ? HKo(t) : QK(t), o = hoch ? V(-34.7, misch(14, kz.h + .75, weich(.1, .95, t)), 56) : V(-34.9, misch(14, kz.h, weich(.1, .95, t)), 53); seil(o, -.35, 40, wo.P)
    stelle(wo); HIM.position.copy(kam.position); setzeUn(0, 90, 260); licht([.5, .8, .55], [-24, 4, 18], 46); return rege
  }
  return { bautenstand, kontakt, ziel, kz, an, hole }
}
/** Abgestecktes Grundstueck: Pfloecke, Schnur, Schnurgeruest an den Ecken, darueber das gedachte Haus als Linien */
function grundstueck(M) {
  const g = new T.Group(), mz = 17; let alt = ''
  function stelle(m2, et, wahl) {
    const key = [Math.round(m2 / 4), et.toFixed(2), wahl].join(); if (key === alt) return; alt = key; g.traverse(o => o.geometry?.dispose()); g.clear()
    const b = Math.sqrt(m2 * 1.25), t = m2 / b, mx = Math.min(-38, -21 - b / 2), h = new Netz(), s = new Netz(), x0 = mx - b / 2, x1 = mx + b / 2, z0 = mz - t / 2 , z1 = mz + t / 2
    for (const [x, z, ex, ez] of [[x0, z0, -1, -1], [x1, z0, 1, -1], [x1, z1, 1, 1], [x0, z1, -1, 1]]) { h.farbe(.95).box(x - .06, 0, z - .06, x + .06, 1.3, z + .06, .006); s.farbe(1).box(x - .065, 1.02, z - .065, x + .065, 1.3, z + .065, .004); if (wahl !== 1) for (const [px, pz] of [[x + ex * 1.2, z + ez * .1], [x + ex * .1, z + ez * 1.2], [x + ex * 1.2, z + ez * 1.2]]) h.box(px - .05, 0, pz - .05, px + .05, .95, pz + .05, .004); if (wahl !== 1) { const a = Math.min(x + ex * 1.25, x + ex * .05), c = Math.max(x + ex * 1.25, x + ex * .05), e = Math.min(z + ez * 1.25, z + ez * .05), f = Math.max(z + ez * 1.25, z + ez * .05); h.farbe(1.1).box(a, .78, z + ez * 1.2 - .02, c, .93, z + ez * 1.2 + .02, .004); h.box(x + ex * 1.2 - .02, .78, e, x + ex * 1.2 + .02, .93, f, .004) } }
    for (const [a, c] of [[[x0, z0], [x1, z0]], [[x1, z0], [x1, z1]], [[x1, z1], [x0, z1]], [[x0, z1], [x0, z0]]]) s.farbe(1).rohr([a[0], .9, a[1]], [c[0], .9, c[1]], .06, 6)
    if (wahl === 1) { const B = Math.min(b * .74, 26), D = Math.min(t * .62, 14), a0 = mx - B / 2, a1 = mx + B / 2, c0 = mz - D / 2, c1 = mz + D / 2, H = 3, w = .13; for (let i = 0; i <= Math.ceil(et); i++) { const y = Math.min(i, et) * H + .1; for (const [p, q] of [[[a0, c0], [a1, c0]], [[a1, c0], [a1, c1]], [[a1, c1], [a0, c1]], [[a0, c1], [a0, c0]]]) s.stab([p[0], y, p[1]], [q[0], y, q[1]], w) } for (let i = 0, n = Math.round(B / 5.2); i <= n; i++) for (const z of [c0, c1]) s.stab([misch(a0, a1, i / n), .1, z], [misch(a0, a1, i / n), et * H + .1, z], w) }
    g.add(h.bau(M.holz), s.bau(M.leine))
  }
  return { g, stelle }
}

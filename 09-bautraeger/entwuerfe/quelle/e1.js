import { T, buehne, lade, gruen, lauf, fahrt, weich, klemm, eur, handy } from './kern.js'
const b = buehne({ papier: '#dedcd6', dunst: [62, 150], schatten: 40 }); b.richte(40, 42)
const PREIS = 489000, RATE = [0, 30, 58, 70.6, 86, 100], $ = s => document.querySelector(s)
const D = await lade('haus1'), G = D.G; for (const g of Object.values(G)) b.welt.add(g)
const gart = new T.Group(), ort = new T.Group(); b.welt.add(gart, ort); await gruen(ort, { baum: { o: D.baum.ort || [] }, hecke: {} }, '6a8349'); await gruen(gart, { baum: { g: D.baum.garten || [] }, hecke: D.hecke })
const rasen = new T.Mesh(new T.PlaneGeometry(56, 40).translate(14, 7, .015), (await import('./kern.js')).material('rasen:7d9152:.95')); rasen.receiveShadow = true; b.welt.add(rasen)
document.documentElement.classList.add('bereit')
const wachse = (g, f, basis = 0) => { g.visible = f > .002; g.scale.z = Math.max(f, .002); g.position.z = basis * (1 - g.scale.z) }
const senke = (g, f, h) => { g.visible = f > .002; g.position.z = (1 - f) * h }
const Q = [[0, [-19, -33, 17], [13, 5, 3], 34], [1, [-14, -25, 17], [13, 6, -1], 34], [2, [-20, -29, 13], [13, 5, 6], 36], [3, [2, -34, 15], [13, 4, 6.5], 34], [4, [24, -20, 9.5], [14, 3, 6.8], 34], [5, [-14, -30, 12], [13, 4, 6], 36]]
const H = [[0, [-24, -50, 27], [13, 4, 5], 48], [1, [-20, -42, 32], [13, 5, 0], 46], [2, [-26, -44, 21], [13, 4, 6], 48], [3, [0, -54, 22], [13, 4, 6.5], 46], [4, [34, -38, 17], [13, 3, 6.8], 48], [5, [-18, -50, 19], [13, 4, 6], 48]]
let alt = -1
lauf(b, s => {
  const grube = s > .45 && s < 1.72; G.erde.visible = grube; rasen.visible = !grube; rasen.material.color.set(s > .45 && s < 4.2 ? '#b39c7c' : '#8d9f66')
  G.pflock.visible = s < .5; senke(G.keller, weich(.5, .95, s), -4); if (s > 1.7) G.keller.visible = false
  for (let k = 0; k < 5; k++) { const r = weich(1.25 + k * .13, 1.5 + k * .13, s), f = weich((k === 4 ? 2.45 : 3.0 + k * .16), (k === 4 ? 2.8 : 3.3 + k * .16), s); wachse(G['roh' + k], f > .998 ? 0 : r, k * 3 - .22); wachse(G['fertig' + k], f, k * 3 - .22) }
  wachse(G.geruest, weich(1.6, 2, s) * (1 - weich(3.75, 4.05, s))); wachse(G.kran, weich(.9, 1.25, s) * (1 - weich(2.8, 3.2, s))); G.innen.visible = s > 3.4
  G.zaun.visible = s > .5 && s < 4.15; const ga = weich(4.1, 4.75, s); wachse(G.garten, ga); gart.visible = ga > .002; gart.scale.setScalar(1); gart.scale.z = Math.max(ga, .002)
  const h = b.hoch(), [p, z, f] = fahrt(h ? H : Q, s); b.blick(p, z, f, h ? 0 : .13, h ? .13 : -.02)
  if (Math.abs(s - alt) > .001) {
    alt = s; const i = Math.min(4, Math.floor(s)), q = RATE[i] + (RATE[i + 1] - RATE[i]) * weich(.35, .95, s - i); $('#pz').textContent = q.toLocaleString('de-DE', { maximumFractionDigits: 1, minimumFractionDigits: q % 1 ? 1 : 0 }) + ' %'; $('#eu').textContent = eur(PREIS * q / 100); $('#fu').style.transform = `scaleY(${q / 100})`
    document.querySelectorAll('.lot a').forEach((a, j) => a.classList.toggle('an', j === 5 - Math.round(s)))
  }
})

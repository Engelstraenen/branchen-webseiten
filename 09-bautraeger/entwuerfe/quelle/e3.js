import { T, buehne, lade, gruen, lauf, weich, misch, klemm, eur, material } from './kern.js'
const b = buehne({ papier: '#e1e6d3', dunst: [70, 170], schatten: 30, mitte: [15.6, 6, 2] }), $ = s => document.querySelector(s); b.richte(44, -34); b.himmel('#c3d8ea', '#f6f8ea', .8, '#a9ad95')
const D = await lade('haus3'); b.welt.add(D.G.haus); await gruen(b.welt, D, '6b8845')
const boden = new T.Mesh(new T.PlaneGeometry(500, 500).translate(0, 0, -.03), material('beton:cdd2bd:.95')); boden.receiveShadow = true; b.welt.add(boden)
const N = [['EG', 'Garten'], ['1. OG', 'Loggia'], ['2. OG', 'Loggia'], ['3. OG', 'Loggia'], ['4. OG', 'Loggia']], frei = new Set([1, 4, 5, 7, 9, 11, 12, 14]), Z = [], T3 = []
for (let k = 0; k < 5; k++) for (let f = 0; f < 3; f++) {
  const n = k * 3 + f, v = (k * 2 + f) % 3, g = new T.Group(); D.G['zelle' + v].children.forEach(m => { const c = new T.Mesh(m.geometry, m.material); c.castShadow = m.castShadow; c.receiveShadow = true; g.add(c) })
  const wand = new T.MeshStandardMaterial({ color: '#efeadd', roughness: 1, emissive: '#ffb45e', emissiveIntensity: frei.has(n) ? .95 : 0 }); if (!frei.has(n)) wand.color.set('#8d9184'); D.G['wand' + v].children.forEach(m => g.add(new T.Mesh(m.geometry, wand)))
  g.position.set(f * 10.4, 0, k * 3); b.welt.add(g); const t = new T.Mesh(new T.PlaneGeometry(10.4, 3).rotateX(Math.PI / 2).translate(f * 10.4 + 5.2, -.15, k * 3 + 1.26), new T.MeshBasicMaterial({ transparent: true, opacity: 0, color: '#7a1f3d', depthWrite: false })); t.userData.n = n; b.welt.add(t); T3.push(t)
  Z.push({ n, k, f, g, wand, frei: frei.has(n), qm: [98, 98, 98][f], preis: 468000 + k * 17500 + [6000, 0, 9000][f] })
}
const wo = D.G.wohnung; b.welt.add(wo); wo.visible = false; const schacht = new T.Mesh(new T.BoxGeometry(10.3, 9, 2.7).translate(5.2, 5.2, 1.35), new T.MeshStandardMaterial({ color: '#e9e8dc', side: T.BackSide, roughness: 1 })); schacht.receiveShadow = true; schacht.visible = false; b.welt.add(schacht); wo.children.forEach(() => 0)
let wahl = null, aus = 0, ziel = 0, naechste, hover = -1, kx = 15.6, kz = 7, letzter = -1, nah = 0
const li = $('#liste'); Z.filter(z => z.frei).forEach(z => { const e = document.createElement('button'); e.innerHTML = `<b>${N[z.k][0]} ${['links', 'Mitte', 'rechts'][z.f]}</b><span>98 m²</span><span>${eur(z.preis)}</span>`; e.dataset.n = z.n; e.onclick = () => nimm(z.n); li.append(e) })
function nimm(n) { if (!Z[n].frei) return; if (wahl === n) { ziel = ziel ? 0 : 1; zeig(); return } naechste = n; ziel = wahl === null ? 1 : 0; if (wahl === null) setze(n); zeig() }
function setze(n) { if (wahl !== null) Z[wahl].g.visible = true; wahl = n; naechste = undefined; if (n === null) return; const z = Z[n]; z.g.visible = false; wo.position.set(z.f * 10.4, 0, z.k * 3); schacht.position.copy(wo.position); ziel = 1 }
function zeig() { const n = naechste ?? wahl, auf = n !== null && n !== undefined && (ziel || naechste !== undefined); document.documentElement.classList.toggle('offen', !!auf); li.querySelectorAll('button').forEach(e => e.setAttribute('aria-pressed', auf && +e.dataset.n === n)); if (auf) { const z = Z[n]; $('#wt').textContent = `${N[z.k][0]} ${['links', 'Mitte', 'rechts'][z.f]}`; $('#wp').textContent = eur(z.preis); $('#wr').textContent = eur((z.preis * .8) * (.037 + .02) / 12) } }
$('#zu').onclick = () => { ziel = 0; naechste = undefined; zeig() }; addEventListener('keydown', e => e.key === 'Escape' && $('#zu').click())
const ray = new T.Raycaster(), P = new T.Vector2(), treff = e => { const r = b.r.domElement.getBoundingClientRect(); P.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); ray.setFromCamera(P, b.kam); const t = ray.intersectObjects(T3)[0]; return t ? t.object.userData.n : -1 }
const flaeche = document.querySelector('main'); flaeche.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const n = e.target.closest('button,a,.tafel') ? -1 : treff(e); hover = n >= 0 && Z[n].frei ? n : -1; flaeche.style.cursor = hover >= 0 ? 'pointer' : '' }); flaeche.addEventListener('click', e => { if (e.target.closest('button,a,.tafel')) return; const n = treff(e); if (n >= 0) nimm(n) })
document.documentElement.classList.add('bereit')
let auto = false
lauf(b, s => {
  if (s > .75 && !auto && wahl === null) { auto = true; nimm(7) } if (s < .3 && auto && ziel) { auto = false; ziel = 0; naechste = undefined; zeig() } if (s < .3) auto = false
  const d = ziel - aus; aus += Math.abs(d) < .001 ? d : Math.sign(d) * Math.min(Math.abs(d), .014 + Math.abs(d) * .045)
  if (aus === 0 && wahl !== null && !ziel) { if (naechste !== undefined) setze(naechste); else setze(null) }
  const e = weich(0, 1, aus); wo.visible = wahl !== null; schacht.visible = wahl !== null && aus > .01; wo.position.y = -9.9 * e; let bew = Math.abs(d) > .001
  T3.forEach(t => { const o = t.userData.n === hover && !ziel ? .26 : 0, q = o - t.material.opacity; if (Math.abs(q) > .004) { t.material.opacity += q * .2; bew = true } else t.material.opacity = o; t.visible = t.material.opacity > 0 || true })
  const z = wahl !== null ? Z[wahl] : null, X = z ? z.f * 10.4 + 5.2 : 15.6, Y = z ? z.k * 3 : 6, dn = (ziel || naechste !== undefined ? 1 : 0) - nah; nah += dn * .045; kx += (X - kx) * .06; kz += (Y - kz) * .06; if (Math.abs(dn) > .002 || Math.abs(X - kx) > .01) bew = true
  const h = b.hoch(), n = weich(0, 1, nah), A = h ? [15.6, -72, 9] : [15.6, -50, 8], B = h ? [15.6, 0, 7.4] : [15.6, 0, 7.2], C = h ? [kx + 1.5, -29, kz + 21] : [kx - 4.5, -23, kz + 15], E = h ? [kx, -5.6, kz + .5] : [kx + .2, -5.4, kz + .4], m = (a, c) => a.map((q, i) => misch(q, c[i], n))
  b.blick(m(A, C), m(B, E), misch(h ? 40 : 25, h ? 36 : 32, n), h ? 0 : misch(.2, .17, n), h ? misch(-.07, .17, n) : misch(-.01, 0, n)); return bew
})

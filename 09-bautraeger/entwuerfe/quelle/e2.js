import { T, buehne, lade, gruen, lauf, weich, misch, klemm, material, handy } from './kern.js'
const b = buehne({ papier: '#f5e6d8', dunst: [60, 150], schatten: 32, mitte: [15, 5, -4] }), $ = s => document.querySelector(s)
const D = await lade('haus2'); b.welt.add(D.G.haus); D.baum.x = [[-6, 27, 0, 10, 1], [-22, 12, 0, 11, 0], [50, 4, 0, 11, 1], [54, 20, 0, 12, 2], [-26, 30, 0, 12, 2]]; await gruen(b.welt, D)
const lampe = new T.MeshStandardMaterial({ color: '#f3e6d0', emissive: '#ffb763', emissiveIntensity: 0, roughness: 1 }), W = []
for (let k = 0; k < 5; k++) for (let w = 0; w < 3; w++) for (const [a, c] of [[.4, 7], [7.5, 10]]) { const m = new T.Mesh(new T.PlaneGeometry(c - a, 2.6).rotateX(Math.PI / 2), lampe.clone()); m.position.set(w * 10.4 + (a + c) / 2, k * 2.3 + 5.17, k * 3 + 1.35); m.userData.n = (k * 7 + w * 3 + (a > 1 ? 5 : 0)) % 9; b.welt.add(m); W.push(m) }
document.documentElement.classList.add('bereit')
const rad = Math.PI / 180
function sonne(u) { const w = 15 * (u - 2 + 6.85 / 15 - .03 - 12) * rad, f = 51.3 * rad, d = 23.44 * rad, h = Math.asin(Math.sin(f) * Math.sin(d) + Math.cos(f) * Math.cos(d) * Math.cos(w)); return [h / rad, Math.atan2(Math.sin(w), Math.cos(w) * Math.sin(f) - Math.tan(d) * Math.cos(f)) / rad] }
const ZEIT = [10, 7.2, 13.6, 17.4, 20.6, 22.2]
const F = [[4, '#f1cdb9', '#9fb0d8', '#ffc9a3'], [7.2, '#f6dccb', '#b3cbe9', '#ffdcb8'], [10, '#f5e6d8', '#b9d3f0', '#fff3e2'], [15, '#f3e9dd', '#b4d2f2', '#fffaf0'], [18, '#f5e0cc', '#b7cdea', '#ffe6c4'], [20.6, '#f0bf9f', '#8d94c4', '#ffab70'], [21.6, '#b98fa0', '#5a5a94', '#e08d74'], [22.4, '#6d5a7e', '#33356a', '#8c6a86']]
const A = new T.Color(), C = new T.Color(), f3 = (u, i) => { let j = 0; while (j < F.length - 2 && u > F[j + 1][0]) j++; A.set(F[j][i]); C.set(F[j + 1][i]); return '#' + A.lerp(C, klemm((u - F[j][0]) / (F[j + 1][0] - F[j][0]))).getHexString() }
let uhr = ZEIT[0], frei = null, ls = -1, le = -1
const reg = $('#uhr'); reg.addEventListener('input', () => { frei = +reg.value; ls = -1 }); document.querySelectorAll('[data-z]').forEach(e => e.addEventListener('click', () => { frei = +e.dataset.z })); addEventListener('scroll', () => { if (frei !== null && Math.abs(scrollY - fs) > 90) frei = null }, { passive: true }); let fs = 0; ['pointerdown', 'click', 'keydown'].forEach(t => $('.uhr').addEventListener(t, () => fs = scrollY)); reg.addEventListener('input', () => fs = scrollY)
const TX = u => { const [h, a] = sonne(u); return h < 0 ? 'Die Sonne ist weg, die Terrasse ist noch warm.' : a < -88 ? 'Sonne auf der Ostseite. Kaffee am Schlafzimmerfenster.' : a < 88 ? 'Alle 15 Terrassen liegen in der Sonne.' : 'Abendsonne auf der Westseite, Wohnungen 1, 4, 7, 10 und 13.' }
lauf(b, s => {
  const i = Math.min(ZEIT.length - 2, Math.floor(s)), z = frei ?? misch(ZEIT[i], ZEIT[i + 1], weich(.1, .9, s - i)), d = z - uhr; uhr += Math.abs(d) < .002 ? d : d * .1
  const [h, a] = sonne(uhr), t = klemm(h / 40)
  if (Math.abs(uhr - ls) > .004) {
    ls = uhr; b.richte(Math.max(h, 1.2), a); b.sonne.intensity = 4.5 * weich(-.5, 9, h) + .001; A.set('#ff9a52'); C.set('#fff3df'); b.sonne.color.copy(A.lerp(C, Math.sqrt(t))); const p = f3(uhr, 1); b.bg.set(p); b.sc.fog.color.set(p); document.documentElement.style.setProperty('--papier', p); document.documentElement.classList.toggle('nacht', uhr > 21.5)
    if (Math.abs(uhr - le) > .12) { le = uhr; b.himmel(f3(uhr, 2), f3(uhr, 3), misch(.55, 1.05, weich(-3, 22, h)), '#a9a48f') }
    for (const m of W) m.material.emissiveIntensity = m.userData.n > 6 ? 0 : 1.25 * weich(19.4 + m.userData.n * .22, 20.6 + m.userData.n * .22, uhr)
    const mi = Math.round(uhr * 60 / 5) * 5; $('#zeit').textContent = `${mi / 60 | 0}:${String(mi % 60).padStart(2, '0')}`; $('#satz').textContent = TX(uhr); if (document.activeElement !== reg || frei === null) reg.value = uhr; reg.style.setProperty('--w', (uhr - 5) / 17.5)
  }
  const q = b.hoch(), g = misch(-36, 44, klemm((uhr - 7) / 14.5)) * rad * -1, R = q ? 58 : 46, x = 15 + Math.sin(g) * R, y = 3 - Math.cos(g) * R
  b.blick([x, y, q ? 9 : 4.2], [15, 3, q ? 6.4 : 6.6], q ? 38 : 33, q ? 0 : .2, q ? .12 : -.03); return Math.abs(d) > .002
})

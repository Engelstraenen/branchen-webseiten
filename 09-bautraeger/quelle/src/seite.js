// Buehne mit sieben Szenen: der Scrollstand schiebt die naechste Farbflaeche hoch, der Haken faehrt mit der alten Last hinunter und zieht die neue herauf
const $ = s => document.querySelector(s), such = new URLSearchParams(location.search), wurzel = document.documentElement, schema = wurzel.dataset.schema, pruef = such.has('pruef'), ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches
const klemm = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), glatt = (a, b, x) => { const t = klemm((x - a) / (b - a)); return t * t * (3 - 2 * t) }, mi = (a, b, k) => a + (b - a) * k
// ---- Farben der Teile und der Wand je Schema
const GELB = { wand: '#ffc400', boden: '#ffb000', schatten: '#8a4600', k: .42, kette: '#f2f3f4' }, WEISS = { wand: '#ffffff', schatten: '#1a1a1c', k: .26, hell: 0, kraft: .52, kette: '#ffc400' }, BLAU = { wand: '#1433d6', schatten: '#020a48', k: .55, kette: '#ff8fc4' }, ROSA = { wand: '#ff9ccb', schatten: '#a80f5e', k: .42, kette: '#1433d6' }, k3 = '#ffc800'
const F = {
  1: { lack: '#0a0b0d', haken: '#c6c9cd', hakenstahl: 1, druck: '#ffffff', schild: '#e3131b', schnur: '#26272b', fassade: '#d9d7d2', schrift: '900 $px "Archivo Breit"', w: [{ ...GELB, hell: .5 }, WEISS, GELB, WEISS, GELB, WEISS, GELB] },
  2: { lack: '#ff8fc4', haken: '#c6c9cd', hakenstahl: 1, druck: '#1433d6', schild: '#ffffff', schnur: '#1433d6', fassade: '#d6d4d6', schrift: '400 $px "Bricolage Gross"', w: [BLAU, ROSA, BLAU, ROSA, BLAU, ROSA, BLAU] },
  3: { lack: '#ee2b1a', haken: '#0c0d0f', druck: '#ffffff', schild: '#ffffff', fassade: '#d9d7d3', schrift: '400 $px "Unbounded Gross"', w: [{ wand: '#ffffff', schatten: '#15161a', k: .26, hell: 0, kraft: .60, kette: k3 }, { wand: '#0a4dff', schatten: '#00156e', k: .50, kette: k3 }, { wand: '#00873f', schatten: '#002e14', k: .46, kette: k3 }, { wand: '#e2210f', schatten: '#5a0500', k: .42, kette: k3 }, { wand: '#ff7a00', schatten: '#7a2600', k: .42, kette: k3 }, { wand: '#6a1fd0', schatten: '#1e0055', k: .52, kette: k3 }, { wand: '#00a7c2', schatten: '#003f4c', k: .44, kette: k3 }] }
}[schema]
// ---- Lasten. p = Hoehe des Bezugspunkts am Haken in m, blick = [gier, nick], quer = Lage im Querformat [x, y, Bildhoehe in m] fuer Schema 1/2 und 3, hoch = [Unterkante unter p, gezeigte Hoehe, gezeigte Breite]
const LAST = [
  { haken: 'hakenA', p: -.35, blick: [.05, -.055], quer: { 1: [.838, .60, 1.60], 2: [.765, .53, 1.30], 3: [.50, .50, 1.36] }[schema] },
  { haken: 'hakenC', last: 'haus', p: -2.05, blick: [0, .27], quer: schema === '3' ? [.545, .665, 2.40] : [.67, .665, 2.40], hoch: [.70, 2.02, 1.90] },
  { haken: 'hakenB', last: 'rohr', p: -2.42, blick: [.03, .02], quer: schema === '3' ? [.525, .70, 3.05] : [.655, .705, 2.85], hoch: [.615, 2.42, 2.45] },
  { haken: 'hakenC', last: 'wand', p: -2.87, blick: [-.02, .03], quer: schema === '3' ? [.525, .65, 4.1] : [.685, .66, 4.0], hoch: [1.25, 3.5, 2.6] },
  { haken: 'hakenB', last: 'traeger', p: -1.95, blick: [0, .05], quer: schema === '3' ? [.53, .70, 3.0] : [.66, .70, 2.75], hoch: [.40, 1.95, 2.55] },
  { haken: 'hakenC', last: 'altbau', p: -2.95, blick: [0, .035], quer: schema === '3' ? [.545, .64, 4.15] : [.69, .64, 4.15], hoch: [1.32, 3.6, 2.55] },
  { haken: 'hakenB', last: 'bad', p: -3.10, blick: [0, .055], quer: schema === '3' ? [.665, .635, 4.55] : [.68, .635, 4.55], hoch: [1.42, 3.95, 3.1] }]
const HOCH0 = { 1: { x: .62, y: .612, m: 2.16 }, 2: { x: .64, y: .652, m: 2.36 }, 3: { x: .615, y: .50, m: 2.45 } }[schema]
// ---- Seite
const cv = $('#kran'), sek = [...document.querySelectorAll('.szene')], kopf = $('.kopf'), N = sek.length, blatt = sek.map(s => s.querySelector('.bild')), danach = [...document.querySelectorAll('[data-kopf]')], H = { bilder: 0 }; if (pruef) window.H = H
let buehne = $('.buehne'); if (!buehne) { buehne = document.createElement('div'); buehne.className = 'buehne'; sek[0].before(buehne); buehne.append(cv, ...sek) }
let b = 0, h = 0, weg = 1; const messen = () => { b = buehne.clientWidth; h = blatt[0].offsetHeight; weg = (buehne.offsetHeight - h) / (N - 1 + .1875) }; messen(); addEventListener('resize', messen)
/** Scrollstand in Szenen: 0 = Einstieg, 6 = letzte Last */
const stand = () => klemm(-buehne.getBoundingClientRect().top / weg, 0, N - 1)
/** Oberkante der naechsten Flaeche (0..1 der Bildhoehe): erst kurz stehen lassen, dann hochschieben */
const kante = q => { const t = klemm((q - .20) / .78); return 1 - (.5 * t + .5 * t * t * (3 - 2 * t)) }
const lage = []; function flaechen(p) { const i = Math.min(N - 2, Math.floor(p)), e = kante(p - i); blatt.forEach((x, k) => { const y = k <= i ? 0 : k === i + 1 ? e : 1, da = k === i ? e > 0 : k === i + 1 ? e < 1 : false; if (lage[k] === y + '|' + da) return; lage[k] = y + '|' + da; x.style.transform = y ? `translate3d(0,${(y * h).toFixed(1)}px,0)` : 'none'; x.classList.toggle('da', da) }) }
// Kopfzeile: auf der Buehne in der Schriftfarbe der Szene, darunter nur beim Zurueckscrollen und dann auf der Farbe des Abschnitts
let altY = scrollY, hoch = false, zu = true
function kopfzeile(p) {
  if (!zu) return; const y = scrollY, u = buehne.getBoundingClientRect().bottom; if (Math.abs(y - altY) > 4) { hoch = y < altY; altY = y }
  if (u > 50) { const i = Math.min(N - 2, Math.floor(p)), k = kante(p - i) * h < 40 ? i + 1 : i; kopf.style.setProperty('--kopf', `var(--f-${sek[k].dataset.farbe || sek[k].id}-s)`); kopf.classList.remove('weg', 'auf-grund'); return }
  const a = danach.findLast?.(e => e.getBoundingClientRect().top <= 40) || danach[0]; if (!a) return; const oben = a.getBoundingClientRect().top > -50; kopf.style.setProperty('--kopf', a.dataset.kopf === 'hell' ? getComputedStyle(a).color : getComputedStyle(a).color); kopf.style.setProperty('--grund', getComputedStyle(a).backgroundColor); kopf.classList.toggle('weg', !oben && !hoch && !kopf.contains(document.activeElement)); kopf.classList.toggle('auf-grund', !oben)
}
const auf = $('.auf'), menue = $('#menue'), klapp = z => { menue.hidden = !z; zu = !z; auf.setAttribute('aria-expanded', z); auf.textContent = z ? 'Schließen' : 'Menü'; if (z) { kopf.classList.remove('weg', 'auf-grund'); kopf.style.setProperty('--kopf', 'var(--a)') } else kopfzeile(st.p ?? stand()) }
auf.onclick = () => klapp(menue.hidden); menue.onclick = e => e.target.closest('a') && klapp(false); addEventListener('keydown', e => { if (e.key === 'Escape' && !menue.hidden) { klapp(false); auf.focus() } })
// Tastatur: ein Link in einer verdeckten Szene holt seine Szene nach vorn
buehne.addEventListener('focusin', e => { const k = sek.indexOf(e.target.closest('.szene')); if (k >= 0 && Math.abs(stand() - k) > .3) scrollTo({ top: scrollY + buehne.getBoundingClientRect().top + k * weg, behavior: 'instant' }) })
const st = { p: null, a: 0, va: 0, b: 0, vb: 0, lauf: 0, vx: 0, xalt: null, ein: ruhig || pruef ? 1 : 0, tein: 0 }
let drei = null // Zeichner, sobald das 3D bereit ist
let alt = 0, takt = 0, zeiten = []
function lauf(t) {
  requestAnimationFrame(lauf); if (document.hidden) { alt = 0; return } const dt = alt ? Math.min(.05, (t - alt) / 1000) : .016, roh = t - alt, z = stand(), d = st.p == null ? 0 : z - st.p, sicht = buehne.getBoundingClientRect().bottom > 0
  const still = Math.abs(d) < .0004 && st.ein >= 1 && Math.abs(st.va) + Math.abs(st.vb) < .002 && !(drei?.kommt()); if (st.p == null) st.p = z; if (!sicht) { st.p = z; alt = t; kopfzeile(z); drei?.vorrat(z); return } if (still && takt++ & 1) return; alt = t
  st.p = ruhig || Math.abs(d) < .0002 ? z : st.p + d * (1 - Math.exp(-dt * 11)); st.lauf += (klemm(d * .9, -.25, .25) - st.lauf) * (1 - Math.exp(-dt * 5)); flaechen(st.p); kopfzeile(st.p); if (!drei) return; drei.vorrat(z)
  if (st.ein < 1) { st.tein += dt; st.ein = 1 - (1 - Math.min(1, st.tein / 1.25)) ** 3; if (st.ein > .999) st.ein = 1 }
  drei.bild(st.p, dt, t); if (!still && roh < 200) { zeiten.push(roh); if (zeiten.length > 40) { const m = zeiten.sort((x, y) => x - y)[20]; zeiten = []; if (m > 22 && !such.has('fest')) drei.leichter() } }
}
flaechen(stand()); kopfzeile(stand()); wurzel.classList.add('laeuft')
if (!pruef) requestAnimationFrame(lauf)

async function start() {
  const { szene } = await import('./szene.js'); await document.fonts.load(F.schrift.replace('$', 40), 'HAKENHÖHE 12 t').catch(() => { })
  const klein = Math.min(innerWidth, innerHeight) < 600, s = await szene(cv, { ...F, kette: F.w[1].kette, gestell: F.w[1].kette }, { pruef, klein }); H.s = s; let dpr = Math.min(devicePixelRatio, 2), hs = '', hr = null
  const masse = () => { messen(); hs = ''; s.gross(b, h, dpr) }; masse(); addEventListener('resize', masse); s.zeig('hakenA')
  // Lasten kommen erst, wenn die Szene davor zu sehen ist, beim Scrollen eine weiter voraus
  const bestand = LAST.map((_, i) => ({ da: i ? 0 : 1, k: i ? 0 : 1 })), hole = i => { const L = LAST[i], e = bestand[i]; if (!L || e.lade || e.da) return e?.lade; return e.lade = Promise.all([s.hol(L.haken), s.hol(L.last)]).then(() => s.vorwaermen()).then(() => { e.da = 1; e.k = ruhig || pruef || Math.abs((st.p ?? 0) - i) > .6 ? 1 : 0 }).catch(() => { e.lade = null }) }
  let holt = false; const vorrat = z => { if (holt) return; const i = [Math.round(z), Math.floor(z) + 1, ...(z > .1 ? [Math.floor(z) + 2] : [])].find(k => LAST[k] && !bestand[k].da); if (i == null) return; holt = true; Promise.resolve(hole(i)).finally(() => { setTimeout(() => { holt = false }, bestand[i].da ? 0 : 2500) }) }
  /** Hochkant: die Last haengt genau zwischen Kopfzeile und Titel, egal wie hoch das Geraet ist */
  const quer = LAST.map(L => ({ x: L.quer[0], y: L.quer[1], m: L.quer[2], p: L.p })), flach = quer.map((q, i) => i ? { ...q, x: Math.max(q.x, .65) } : q), rahmen = () => {
    if (b / h >= 1) return h < 540 ? flach : quer; if (hs === b + '.' + h && hr) return hr; hs = b + '.' + h
    const ort = e => { const o = e.closest('.bild').getBoundingClientRect().top, r = e.getBoundingClientRect(); return [r.top - o, r.bottom - o] }, v = innerHeight, [, t1] = ort($('#start h1')), [p0] = ort($('#start p')), A = { ...HOCH0, p: LAST[0].p }
    if (schema !== '3') { const o = t1 - 6, u = p0 - 14; A.m = Math.max(1.75, 1.125 * h / (u - o)); A.y = (o + u) / 2 / h + .02 / A.m }
    return hr = [A, ...LAST.slice(1).map((L, i) => { const [unten, spanne, breit] = L.hoch, [q] = ort(sek[i + 1].querySelector('h2')), u = q - 20, m = Math.max(spanne * h / u, breit * h / b), frei = u - spanne * h / m; return { x: .55, p: L.p, m, y: (u - Math.min(frei * .75, v * .27)) / h - unten / m } })]
  }
  function bild(p, dt, zeit) {
    const i = Math.min(N - 2, Math.floor(p)), q = p - i, R = rahmen(), A = R[i], B = R[i + 1], k = glatt(.12, .92, q), nach = q > .5, n = nach ? i + 1 : i, f = {}; for (const e of ['x', 'y', 'p']) f[e] = mi(A[e], B[e], k); f.m = Math.exp(mi(Math.log(A.m), Math.log(B.m), k))
    if (b / h > 1 && b / h < 1.6) f.m *= 1.6 / (b / h)
    const L = LAST[n], e = bestand[n]; if (e.da && e.k < 1) e.k = Math.min(1, e.k + dt / .9); s.zeig(e.da ? L.haken : 'hakenA', e.da ? L.last : null); const w0 = F.w[n], kf = L.last ? w0.kette : F.w[1].kette; if (st.kf !== kf) { s.S.kette.color.set(st.kf = kf); s.S.gestell.color.set(kf) }
    const [gi, ni] = L.blick, fov = 13, g = Math.tan(fov * Math.PI / 360), d = f.m / 2 / g, C = s.cam; C.fov = fov; C.position.set(Math.sin(gi) * Math.cos(ni) * d, f.p + Math.sin(ni) * d, Math.cos(gi) * Math.cos(ni) * d); C.lookAt(0, f.p, 0); C.near = Math.max(.5, d - 6); C.far = d + 8; C.setViewOffset(b, h, (.5 - f.x) * b, (.5 - f.y) * h, b, h)
    // hinunter, unterhalb des Bilds wechseln, wieder herauf
    const unten = (1 - f.y) * f.m + .4 + (e.da ? Math.max(.66, -.5 - L.p) : 1.5), tief = Math.max(nach ? 1 - glatt(.5, .99, q) : glatt(.04, .5, q), n ? 1 - glatt(0, 1, e.k) : 0); s.st.y = -tief * unten + (1 - st.ein) * f.m * 1.05
    // Pendel: die Katze zieht, die Last haengt nach
    const xs = f.x * f.m * b / h + st.lauf; if (st.xalt == null) st.xalt = xs; const v = dt ? (xs - st.xalt) / dt : 0, ax = dt ? klemm((v - st.vx) / dt, -9, 9) : 0; st.vx = v; st.xalt = xs
    if (dt && !ruhig) for (let j = 0; j < 2; j++) { const u = dt / 2, wa = 1.9, wb = 3.4; st.va += (-wa * wa * st.a - .32 * wa * st.va - ax * (n ? .030 : .042)) * u; st.a += st.va * u; st.vb += (-wb * wb * (st.b - st.a * 1.35) - .30 * wb * st.vb) * u; st.b += st.vb * u }
    const leise = ruhig || pruef ? 0 : Math.sin(zeit * .0011) * .0032; s.st.a = st.a * .55 + leise; s.st.a2 = (st.b - st.a * .55) * (n ? 1 : 0) + leise * 1.4; s.st.b = leise * .5; s.st.x = 0; s.st.dreh = st.a * .12
    s.U.uRaum.value = n ? .10 : .30; s.U.uSpiegel.value = n ? .30 : .85; s.W.lichtY = n ? L.p * .87 : -.35; s.W.halb = Math.max(1.25, f.m * .82); s.W.mitte = n ? mi(-.4, f.p, .8) : -.35; s.W.abst = n ? .85 : .48; s.W.weich = .30
    s.farben(F.w[i], F.w[i + 1], 1 - kante(q)); s.zeichne(); H.bilder++
  }
  H.bild = p => { flaechen(p); kopfzeile(p); bild(p, 0, 0) }; H.stand = stand; H.LAST = LAST; H.F = F; H.lauf = () => { alt = 0; requestAnimationFrame(lauf) }
  bild(st.p ?? stand(), 0, 0); drei = { bild, vorrat, kommt: () => { const e = bestand[Math.round(st.p)]; return !e.da || e.k < 1 }, leichter() { if (dpr > 1.25) { dpr = Math.max(1.25, dpr - .25); masse() } } }; wurzel.classList.add('da'); if (such.has('mass')) window.LAGE = () => !drei.kommt()
  if (pruef) { for (let i = 1; i < N; i++) await hole(i); H.bereit = 1 }
}
start().catch(e => { console.info('Ohne 3D, stehende Bilder:', e.message); wurzel.classList.add('ohne3d'); cv.remove(); sek.forEach((s, i) => { const x = new Image(), m = innerWidth < innerHeight ? '-m' : ''; x.src = i ? `bild/last-${s.id}${m}.webp` : `bild/haken-${schema}.webp`; x.alt = ''; x.decoding = 'async'; x.className = 'ersatz'; s.querySelector('.bild').prepend(x) }) })

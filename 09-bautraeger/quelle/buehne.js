// Scrollen, Titel, Skala, Bedienung der Kabine
import { klemm, weich } from './geo.js'
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)]
export function buehne(b) {
  const { st, ruhig, such, U, r } = b, weg = $('#weg'), titel = $$('.titel'), skala = $$('.skala a'), zeiger = $('.zeiger'), fest = such.has('p') ? +such.get('p') : null, N = titel.length
  const hochkant = matchMedia('(max-aspect-ratio: 99999/100000)'), knopf = matchMedia('(max-aspect-ratio: 99999/100000), (max-width: 1100px), (max-height: 500px)')
  const ziel = () => { const h = weg.offsetHeight - innerHeight, q = klemm(-weg.getBoundingClientRect().top / h) * (N - 1 + .4); return ruhig ? Math.min(N - 1, Math.round(q)) : q }
  let p = fest ?? ziel(), vor = -1, t0 = 0, sicht = true, erst = false, zeiten = [], lang = 0, nachher = false
  new IntersectionObserver(e => { sicht = e[0].isIntersecting }).observe(weg)
  const schrift = q => { titel.forEach((t, i) => { const d = q - i, a = i === N - 1 ? weich(-.26, -.1, d) : (i === 6 && hochkant.matches ? weich(-.11, -.04, d) : weich(-.24, -.1, d)) * (1 - weich(.13, .27, d)); t.style.opacity = a.toFixed(3); t.style.visibility = a < .01 ? 'hidden' : 'visible'; t.style.transform = `translate3d(0,${(d * -34 * (1 - a)).toFixed(1)}px,0)` }); const k = Math.round(Math.min(N - 1, q)); skala.forEach((s, i) => { i === k ? s.setAttribute('aria-current', 'step') : s.removeAttribute('aria-current') }); zeiger.style.transform = `translateY(${(klemm(q / (N - 1)) * 100).toFixed(2)}cqh)`; document.body.dataset.kap = k + 1; document.body.classList.toggle('dunkel-r', knopf.matches && q > 5.8 && q < 6.24); document.body.classList.toggle('dunkel', (!hochkant.matches && q > 1.17 && q < 1.44) || (q > 5.38 && q < (hochkant.matches ? 5.9 : 5.84)) || (q > (hochkant.matches ? 6.23 : 6.12) && q < 6.59)); const kab = q > 3.92 && q < 4.1; $('#kabine').hidden = !kab }
  function bild(t) {
    requestAnimationFrame(bild); if (document.hidden || !sicht) { t0 = t; return } const dt = Math.min(.05, (t - t0) / 1000 || .016); t0 = t
    const z = b.HH.fest ?? fest ?? ziel(), d = z - p; p = ruhig || b.HH.fest != null || Math.abs(d) < .0003 ? z : p + d * (1 - Math.exp(-dt * 7)); const w = p > 3.88 && p < 4.16 ? 1 : 0, dreht = steuern(dt, w), fliesst = !ruhig && ((p > 1.95 && p < 2.34) || (p > 4.7 && p < 5.36)), an = b.neu() || Math.abs(p - vor) > 1e-5 || dreht || fliesst || !erst
    if (fliesst) U.uZeit.value += dt; if (!an) { lang = 0; if (nachher) { nachher = false; b.ruht?.(true); b.setze(p); b.zeichne() } return } nachher = lang > 0; b.ruht?.(lang < 1 || b.HH.fest != null); b.setze(p); b.zeichne(); schrift(p); vor = p
    if (!erst) { erst = true; document.documentElement.classList.add('da'); b.HH.bereit = true }
    // Pixeldichte senken, wenn der Rechner nicht mitkommt
    if (lang++ > 4 && t - (b.HH.t || 0) < 200) { zeiten.push(t - b.HH.t); if (zeiten.length > 45) { const m = zeiten.sort((a, c) => a - c)[22]; zeiten = []; const s = b.istStufe(); if (m > 24 && s > 1 && !such.has('fest')) b.stufe(Math.max(1, s - .25)) } } b.HH.t = t
  }
  const steuern = b.steuern
  // Menueblatt auf dem Handy: <dialog> haelt den Fokus und schliesst mit Escape
  const blatt = $('#blatt'), auf = $('.auf'); auf.addEventListener('click', () => { blatt.showModal(); document.documentElement.style.overflow = 'hidden' }); $('.zu').addEventListener('click', () => blatt.close()); blatt.addEventListener('close', () => { document.documentElement.style.overflow = ''; auf.focus({ preventScroll: true }) }); blatt.addEventListener('click', e => { if (e.target.closest('a')) blatt.close() })
  // Kabine: am Dachrand laesst sich nicht absetzen
  const hin = $('.hinweis'); let aus = 0; b.randmeldung.zeig = () => { if (!hin.classList.contains('an')) hin.textContent = 'Am Dachrand kippt die Last.\nWeiter zur Mitte.'; hin.classList.add('an'); clearTimeout(aus); aus = setTimeout(() => { hin.classList.remove('an'); setTimeout(() => { if (!hin.classList.contains('an')) hin.textContent = '' }, 250) }, 2600) }
  // Skala springt zum Kapitel
  skala.forEach((s, i) => s.addEventListener('click', e => { e.preventDefault(); const h = weg.offsetHeight - innerHeight; scrollTo({ top: weg.offsetTop + h * i / (N - 1 + .4) + 1, behavior: ruhig ? 'auto' : 'smooth' }) }))
  // Maus: ziehen auf der Buehne. Touch: nur auf den beiden Hebeln, damit das Scrollen frei bleibt
  const ka = $('#kabine'), heb = $$('.hebel'); let zieh = null
  ka.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || e.target.closest('.hebel')) return; zieh = [e.clientX, e.clientY]; ka.setPointerCapture(e.pointerId) }); ka.addEventListener('pointermove', e => { if (!zieh) return; st.jx = klemm((e.clientX - zieh[0]) / 120, -1, 1); st.jy = klemm((zieh[1] - e.clientY) / 120, -1, 1) }); const los = () => { zieh = null; st.jx = st.jy = 0 }; ka.addEventListener('pointerup', los); ka.addEventListener('pointercancel', los)
  heb.forEach((h, i) => { let a = null; const k = h.firstElementChild, setz = (x, y) => { k.style.transform = `translate(${x * 26}px,${y * 26}px)`; if (i) st.jh = -y; else { st.jx = x; st.jy = -y } }; h.addEventListener('pointerdown', e => { a = [e.clientX, e.clientY]; h.setPointerCapture(e.pointerId); e.stopPropagation() }); h.addEventListener('pointermove', e => { if (a) setz(i ? 0 : klemm((e.clientX - a[0]) / 40, -1, 1), klemm((e.clientY - a[1]) / 40, -1, 1)) }); const o = () => { a = null; setz(0, 0) }; h.addEventListener('pointerup', o); h.addEventListener('pointercancel', o); h.addEventListener('blur', () => { st.taste = {} }); h.addEventListener('keydown', e => { if (/^(Arrow|Page)/.test(e.key)) { e.preventDefault(); const q = i && /Up|Down/.test(e.key) ? e.key.replace('Arrow', 'Page') : e.key; st.taste[q] = true } }); h.addEventListener('keyup', e => { st.taste[e.key] = st.taste[e.key.replace('Arrow', 'Page')] = false }) })
  addEventListener('keydown', e => { if (/^[wasdrf]$/i.test(e.key) && !e.metaKey && !e.ctrlKey && !/INPUT|TEXTAREA/.test(e.target.tagName)) st.taste[e.key.toLowerCase()] = true }); addEventListener('keyup', e => { st.taste[e.key.toLowerCase()] = false }); addEventListener('blur', () => { st.taste = {} })
  Object.assign(b.HH, { st, U, setze: b.setze, zeichne: b.zeichne }); if (such.has('pruef')) globalThis.HH = b.HH; schrift(p); requestAnimationFrame(bild)
}

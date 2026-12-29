// Abschnitte unter den Szenen: Hof, Haeuser, Bewerbung, Anfrage
const $ = (s, w = document) => w.querySelector(s), $$ = (s, w = document) => [...w.querySelectorAll(s)]
// Hof: ein Punkt an, ein Text
const punkte = $$('.punkt')
punkte.forEach(p => p.addEventListener('click', () => { punkte.forEach(q => q.setAttribute('aria-pressed', q === p)); $$('.hoftext li').forEach(l => { l.hidden = l.id !== 'hof-' + p.dataset.hof }) }))
// Haeuser: Pfeile schieben um eine Karte
const strasse = $('.strasse'), pfeile = $$('.blaettern button')
if (strasse) {
  const breite = () => strasse.children[1].offsetLeft - strasse.children[0].offsetLeft
  pfeile.forEach(b => b.addEventListener('click', () => strasse.scrollBy({ left: b.dataset.r * breite(), behavior: 'smooth' })))
  const rand = () => { pfeile[0].disabled = strasse.scrollLeft < 8; pfeile[1].disabled = strasse.scrollLeft > strasse.scrollWidth - strasse.clientWidth - 8 }
  strasse.addEventListener('scroll', rand, { passive: true }); addEventListener('resize', rand); rand()
}
/** Pflichtfelder: erstes leeres Feld melden und anspringen */
const pruefe = (w, m) => { const f = $$('input[required]', w).find(i => !i.value.trim()); $$('input[required]', w).forEach(i => i.toggleAttribute('aria-invalid', i === f)); m.textContent = f ? `Hier fehlt noch: ${f.closest('label').firstChild.textContent.trim()}.` : ''; f?.focus(); return !f }
// Bewerbung
const dlg = $('#bewerbung')
if (dlg) {
  const form = $('form', dlg), schritte = $$('fieldset', dlg), stelle = $('.stelle', dlg), m = $('.meldung', dlg), ende = $('.ende', dlg), rueck = $('.zurueck', dlg), vor = $('.weiter', dlg); let n = 0
  const zeig = () => { schritte.forEach((s, i) => { s.hidden = i !== n }); stelle.textContent = n < 4 ? `${n + 1} von 4` : 'Fertig'; rueck.hidden = n === 0 || n > 3; ende.hidden = n < 4; vor.textContent = n < 3 ? 'Weiter' : n === 3 ? 'Aufhängen' : 'Schließen'; m.textContent = '' }
  const weiter = () => { if (n > 3) return dlg.close(); const s = schritte[n], r = $('input[type=radio]', s); if (r ? !$('input:checked', s) : !pruefe(s, m)) { if (r) m.textContent = 'Bitte eine Antwort antippen.'; return } n++; zeig(); (n < 4 ? $('input', schritte[n]) : ende).focus({ preventScroll: true }) }
  $('#bw-auf').addEventListener('click', () => { if (n > 3) { n = 0; form.reset() } zeig(); dlg.showModal() })
  form.addEventListener('submit', e => { e.preventDefault(); weiter() }); rueck.addEventListener('click', () => { n--; zeig() }); $('.zu', dlg).addEventListener('click', () => dlg.close())
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close() })
}
// Anfrage
const an = $('#anfrage')
if (an) { const e = $('.kontakt .ende'); an.addEventListener('submit', x => { x.preventDefault(); if (pruefe(an, $('.meldung', an))) { an.hidden = true; e.hidden = false; e.focus() } }); $('.neu', e).addEventListener('click', () => { an.reset(); e.hidden = true; an.hidden = false }) }
// ---------------------------------------------------------------- Bereichsseiten: Kopfzeile, Menue, Rechner
if (document.body.classList.contains('unterseite')) {
  const auf = $('.auf'), menue = $('#menue'), kopf = $('.kopf'), felder = $$('[data-kopf]'), F = { dunkel: 'var(--tinte)', hell: 'var(--papier)', akzent: 'var(--akz-s)', bereich: 'var(--fs)', naechste: 'var(--nfs)' }
  let altY = scrollY, hoch = false; const grund = e => { for (; e; e = e.parentElement) { const c = getComputedStyle(e).backgroundColor; if (!/, 0\)$|transparent/.test(c)) return c } return '#fff' }
  // beim Runterscrollen weg, beim Zurueckscrollen auf der Farbe des Abschnitts
  const farbe = () => { let f = felder[0]; for (const e of felder) if (e.getBoundingClientRect().top < 44) f = e; const y = scrollY, oben = f.getBoundingClientRect().top > -24; if (Math.abs(y - altY) > 4) { hoch = y < altY; altY = y }; kopf.style.setProperty('--kopf', F[f.dataset.kopf]); kopf.style.setProperty('--grund', grund(f)); kopf.classList.toggle('weg', !oben && !hoch && !kopf.contains(document.activeElement)); kopf.classList.toggle('auf-grund', !oben) }
  const klapp = z => { menue.hidden = !z; auf.setAttribute('aria-expanded', z); auf.textContent = z ? 'Schließen' : 'Menü'; document.documentElement.style.overflow = z ? 'hidden' : ''; if (z) { kopf.classList.remove('weg', 'auf-grund'); kopf.style.setProperty('--kopf', 'var(--a)') } else farbe() }
  auf.addEventListener('click', () => klapp(menue.hidden)); menue.addEventListener('click', e => e.target.closest('a') && klapp(false)); addEventListener('keydown', e => { if (e.key === 'Escape' && !menue.hidden) { klapp(false); auf.focus() } }); addEventListener('scroll', () => menue.hidden && farbe(), { passive: true }); farbe()
}
const klemm = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), zahl = (n, k = 0) => n.toLocaleString('de-DE', { minimumFractionDigits: k, maximumFractionDigits: k }), pfad = P => 'M' + P.map(p => p.map(v => v.toFixed(2)).join(' ')).join('L')
const setz = (id, t) => { $('#' + id).textContent = t }, marke = (g, x, y) => { const m = $('.punktmarke', g); m.style.left = x + '%'; m.style.top = y / 62 * 100 + '%' }
const R = {
  projektentwicklung(g) { const P = [30, 28, 14.7, 10.5, 4.9, 8.4, 3.5], li = $$('.raten li', g); return () => { const n = +$('#fort').value, p = +$('#preis').value, s = P.slice(0, n).reduce((a, b) => a + b, 0); li.forEach((l, i) => l.classList.toggle('an', i < n)); setz('fortw', n); setz('preisw', zahl(p)); setz('summe', zahl(p * s / 100)); setz('proz', zahl(s, 1)) } },
  tiefbau(g) { return () => { const t = +$('#tief').value, w = +$('input[name=bo]:checked', g).value, steil = t <= 1.25, a = steil ? 0 : t / Math.tan(w * Math.PI / 180), oben = 2.2 + 2 * a, m = 9.6, x = 80, u = 8 + t * m; setz('tiefw', zahl(t, 1)); setz('obenb', zahl(oben, 1)); $('.loch', g).setAttribute('d', `M${x - oben / 2 * m} 7.5L${x - 1.1 * m} ${u}H${x + 1.1 * m}L${x + oben / 2 * m} 7.5Z`); $$('circle', g).forEach(c => { c.setAttribute('cx', x); c.setAttribute('cy', u - 7.6) }) } },
  wohnungsbau(g) { const U = (c, l) => 1 / (.17 + .14 / 2.3 + .08 / 2.3 + c / 100 / l), X = c => (c - 4) / 20 * 100, Y = v => 62 - v * 72; return () => { const c = +$('#dicke').value, l = +$('input[name=la]:checked', g).value, u = U(c, l), P = [], ok = Math.round(u * 100) <= 28; for (let i = 4; i <= 24; i += .5) P.push([X(i), Y(U(i, l))]); $('.linie', g).setAttribute('d', pfad(P)); $('.lot', g).setAttribute('d', `M${X(c)} 62V${Y(u)}`); marke(g, X(c), Y(u)); setz('dickew', c); setz('uw', zahl(u, 2)); $('.urteil', g).textContent = ok ? 'Erreicht den Referenzwert 0,28' : 'Verfehlt den Referenzwert 0,28' } },
  gewerbebau(g) { const T = x => Math.min(12, 210 / x), X = x => x / 62 * 100, Y = t => 62 - t * 4.4, P = []; for (let x = 4; x <= 62; x++) P.push([X(x), Y(T(x))]); $('.linie', g).setAttribute('d', pfad(P)); return () => { const x = +$('#aus').value, t = T(x); setz('ausw', x); setz('tl', zahl(t, 1)); marke(g, X(x), Y(t)); $('.lot', g).setAttribute('d', `M${X(x)} 62V${Y(t)}`); $$('[data-t]', g).forEach(l => { const ok = t >= +l.dataset.t; l.classList.toggle('geht', ok); $('b', l).textContent = ok ? 'geht' : 'zu schwer' }) } },
  sanierung(g) { return () => { const H = +$('#gh').value, N = +$('#stufen').value, s = H / N * 100, a = 63 - 2 * s, A = Math.max(12, a) / 100; setz('ghw', zahl(H, 2)); setz('stw', N); setz('sth', zahl(s, 1)); setz('auf', zahl(Math.max(0, a), 1)); setz('lfl', zahl(Math.max(0, a) * (N - 1) / 100, 2)); setz('urteil', s >= 14 && s <= 19 && a >= 26 && a <= 37 ? 'Passt nach DIN 18065' : s > 19 ? 'Zu steil, mehr Stufen nötig' : s < 14 || a > 37 ? 'Zu flach, Stufe weglassen' : 'Auftritt zu schmal, mehr Stufen nötig'); let d = 'M0 0', x = 0, y = 0; for (let i = 0; i < N; i++) { y -= s / 100; d += `V${y.toFixed(3)}`; if (i < N - 1) { x += A; d += `H${x.toFixed(3)}` } } const b = x + .9; $('.stufen', g).setAttribute('d', d + `H${b.toFixed(3)}V${(y + .2).toFixed(3)}H${(x - .02).toFixed(3)}L${(A * .75).toFixed(3)} 0Z`); $('.lauf', g).setAttribute('viewBox', `-.1 -3.95 ${Math.max(6.4, b + .2).toFixed(2)} 4.05`) } },
  schluesselfertig(g) { const M = ['Der Bagger hebt aus.', 'Die Grube wird übergeben.', 'Der Turmdrehkran steht.', 'Der Rohbau wächst Geschoss für Geschoss.', 'Richtfest am 17. September.', 'Innen beginnt der Ausbau, außen die Fassade.', 'Die ersten Mieter ziehen ein.'], ab = [0, 3, 4, 5, 14, 15, 29]; return () => { const m = +$('#monat').value; setz('mw', new Date(2025, 6 + m, 1).toLocaleDateString('de-DE', { month: 'long', year: 'numeric' })); setz('ms', M[ab.filter(a => m >= a).length - 1]); setz('mp', Math.round(m / 29 * 100)); $$('.balken i', g).forEach(b => b.style.setProperty('--v', klemm((m - b.dataset.a) / (b.dataset.b - b.dataset.a)))) } }
}
const rg = $('.rechner')
if (rg) { const z = R[document.body.dataset.art](rg), alle = () => { $$('input[type=range]', rg).forEach(r => r.style.setProperty('--w', (r.value - r.min) / (r.max - r.min) * 100 + '%')); z() }; rg.addEventListener('input', alle); alle() }
// Farbwelt zum Vergleichen (?schema=1|2) beim Weiterklicken behalten
const fa = /[?&]schema=[12]/.exec(location.search)
if (fa) $$('a[href]').forEach(a => { const h = a.getAttribute('href'); if (/^[a-z]+\.html/.test(h)) { const [d, k] = h.split('#'); a.setAttribute('href', d + '?' + fa[0].slice(1) + (k ? '#' + k : '')) } })

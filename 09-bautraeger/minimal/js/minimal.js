// Menü, Beispielpreis und zwei Formulare. Es wird nichts verschickt und nichts gespeichert.
const $ = (s, w = document) => w.querySelector(s), $$ = (s, w = document) => [...w.querySelectorAll(s)]
const zahl = n => Math.round(n).toLocaleString('de-DE')

// Kopfzeile bekommt Papier, sobald das Startbild vorbei ist
const auftakt = $('.auftakt')
if (auftakt) new IntersectionObserver(([e]) => document.body.classList.toggle('unten-angekommen', !e.isIntersecting), { rootMargin: '-68px 0px 0px' }).observe(auftakt)

const blatt = $('#blatt'), schmal = matchMedia('(max-width: 900px)')
$('.auf').addEventListener('click', () => blatt.showModal())
$('.zu').addEventListener('click', () => blatt.close())
$$('a', blatt).forEach(a => a.addEventListener('click', () => blatt.close()))
schmal.addEventListener('change', () => blatt.close())

const preis = $('#preis')
if (preis) {
  const lies = () => Math.min(9999999, +preis.value.replace(/\D/g, '')) || 0
  preis.addEventListener('input', () => $$('.eur').forEach(z => { z.textContent = zahl(lies() * z.dataset.r / 100) + ' €' }))
  preis.addEventListener('blur', () => { preis.value = zahl(lies() || 480000); preis.dispatchEvent(new Event('input')) })
}

function formular(form, fertig) {
  const ende = form.nextElementSibling, meldung = $('.meldung', form)
  const pruefe = () => {
    const fehlt = $$('input, select', form).filter(f => {
      const schlecht = !f.disabled && !f.checkValidity()
      if (f.type === 'radio') f.closest('fieldset').classList.toggle('fehlt', schlecht)
      else if (schlecht) f.setAttribute('aria-invalid', 'true')
      else f.removeAttribute('aria-invalid')
      return schlecht
    })
    meldung.textContent = fehlt.length ? form.dataset.fehler : ''
    return fehlt[0]
  }
  let geprueft = false
  form.addEventListener('input', () => { if (geprueft) pruefe() })
  form.addEventListener('submit', e => {
    e.preventDefault(); geprueft = true
    const erstes = pruefe()
    if (erstes) return erstes.focus()
    fertig?.(new FormData(form), ende); form.hidden = true; ende.hidden = false; ende.focus()
  })
  $('.neu', ende).addEventListener('click', () => { geprueft = false; form.reset(); form.dispatchEvent(new Event('change')); form.hidden = false; ende.hidden = true; $('input', form).focus() })
}

const bewerbung = $('#bewerbung form')
if (bewerbung) {
  formular(bewerbung, (daten, ende) => $('.angaben', ende).replaceChildren(...['beruf', 'praxis', 'start', 'name'].map(n => { const li = document.createElement('li'); li.textContent = n === 'name' ? `${daten.get('name')}, ${daten.get('tel')}` : daten.get(n); return li })))
  $$('[data-beruf]').forEach(a => a.addEventListener('click', () => { const r = $$('input[name=beruf]', bewerbung).find(x => x.value === a.dataset.beruf); if (r) r.checked = true }))
}

const anfrage = $('#anfrage')
if (anfrage) {
  // Besuche: die naechsten vier Freitage, ohne Weihnachtspause und 1. Mai
  const wann = new Intl.DateTimeFormat('de-DE', { weekday: 'long', day: 'numeric', month: 'long' }), tag = new Date(), termin = $('#termin')
  tag.setDate(tag.getDate() + ((5 - tag.getDay() + 7) % 7 || 7))
  for (; termin.options.length < 4; tag.setDate(tag.getDate() + 7)) {
    const m = tag.getMonth(), t = tag.getDate()
    if ((m === 11 && t > 22) || (m === 0 && t < 7) || (m === 4 && t === 1)) continue
    termin.add(new Option(wann.format(tag) + ', 14 Uhr'))
  }
  const stelle = () => {
    const wahl = $$('input[name=weg]', anfrage).findIndex(w => w.checked)
    $$('.teilform', anfrage).forEach((t, i) => { t.hidden = i !== wahl; $$('input, select', t).forEach(f => { f.disabled = i !== wahl }) })
    $('#m2w').textContent = zahl($('#m2').value); $('#etw').textContent = $('#etagen').value
    $$('input[type=range]', anfrage).forEach(r => r.style.setProperty('--w', (r.value - r.min) / (r.max - r.min) * 100 + '%'))
  }
  anfrage.addEventListener('input', stelle); anfrage.addEventListener('change', stelle); stelle(); formular(anfrage)
}

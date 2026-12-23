(() => {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], euro = n => n.toLocaleString('de-DE') + ' €', menue = $('.menue');
  $('.menue-knopf').onclick = () => menue.showModal(); $('.menue-zu').onclick = () => menue.close();

  /* Alle Zimmer: passende Fenster leuchten, das gewählte bekommt sein Schild */
  if ($('.suche')) {
    const D = JSON.parse($('#daten').textContent), knopf = Object.fromEntries($$('.ansicht button').map(b => [b.dataset.nr, b])), preis = $('#preis'); let wahl = null;
    const schild = () => { const r = D.raeume.find(x => x.nr === wahl), a = D.arten[r.art]; $('.schild').innerHTML = `<p class="nr">${r.nr}</p><div><h2>${a.name}, ${a.qm} m²</h2><p>${D.hoehe[r.etage]} ${a.plus}. Bett ${a.bett}. ${a.bad}. Wände in ${D.toene[r.ton]}.</p></div><p class="ab">ab ${euro(r.ab)}</p><a class="knopf" href="index.html?zimmer=${r.nr}#abend">Wann ist es frei?</a>`; Object.values(knopf).forEach(b => b.setAttribute('aria-pressed', b.dataset.nr === wahl)); };
    const filtere = () => { const t = $$('.toene input:checked').map(i => i.value), g = +$('#gaeste').value, p = +preis.value; $('#p-wert').textContent = euro(p); const treffer = D.raeume.filter(r => r.ab <= p && t.includes(r.ton) && r.gaeste >= g); D.raeume.forEach(r => knopf[r.nr].classList.toggle('an', treffer.includes(r))); $('.treffer').textContent = treffer.length ? `${treffer.length} ${treffer.length === 1 ? 'Zimmer passt' : 'Zimmer passen'}` : 'Kein Zimmer passt. Schieben Sie den Preis etwas höher.'; if (treffer.length && !treffer.some(r => r.nr === wahl)) wahl = treffer[Math.floor(treffer.length / 2)].nr; if (wahl) schild(); };
    preis.oninput = filtere; $('#gaeste').onchange = filtere; $$('.toene input').forEach(i => i.onchange = filtere); Object.values(knopf).forEach(b => b.onclick = () => { wahl = b.dataset.nr; schild(); }); filtere();
  }
  /* Ganze Etagen */
  if ($('.mieten')) {
    const D = JSON.parse($('#etagen').textContent), reihen = $$('.reihe'); const zeige = () => { const s = reihen.filter(r => r.getAttribute('aria-pressed') === 'true').map(r => D[r.dataset.etage]), z = k => s.reduce((a, x) => a + x[k], 0); $('.summe').innerHTML = s.length ? `<p class="nr">${s.length === 5 ? 'Das ganze Haus' : s.length === 1 ? 'Eine Etage' : `${s.length} Etagen`}</p><p>${z('zimmer')} Zimmer, Platz für ${z('betten')} Gäste</p><p class="ab">ab ${euro(z('preis'))} pro Nacht</p><a class="knopf" href="mailto:${$('.fuss address a').textContent}?subject=Anfrage%20${s.length}%20Etage(n)">Etage anfragen</a>` : '<p class="nr">Noch keine Etage</p><p>Tippen Sie links ein Stockwerk an.</p>'; };
    reihen.forEach(r => r.onclick = () => { r.setAttribute('aria-pressed', r.getAttribute('aria-pressed') !== 'true'); zeige(); }); zeige();
  }
  const svg = $('.gang svg'); if (svg) new IntersectionObserver(([x], o) => { if (x.isIntersecting) { svg.classList.add('an'); o.disconnect(); } }, { threshold: .4 }).observe(svg);
})();

(() => {
  const $ = (s, w = document) => w.querySelector(s), $$ = (s, w = document) => [...w.querySelectorAll(s)], menue = $('.menue');
  $('.menue-knopf').onclick = () => menue.showModal(); $('.menue-zu').onclick = () => menue.close();
  const druecke = (b, liste) => liste.forEach(x => x.setAttribute('aria-pressed', x === b));

  /* Grundriss: Liste und Zeichnung zeigen aufeinander */
  $$('.riss').forEach(r => { const k = $$('button', r), m = $$('.moebel', r), zeige = n => { k.forEach((b, i) => b.setAttribute('aria-pressed', i === n)); m.forEach((g, i) => g.classList.toggle('an', i === n)); }; k.forEach((b, i) => b.onclick = () => zeige(i)); m.forEach((g, i) => g.onclick = () => zeige(i)); zeige(0); });

  $$('.umschalter button').forEach((b, _, l) => b.onclick = () => { druecke(b, l); $$('[data-menue]').forEach(o => o.hidden = o.dataset.menue !== b.value); });

  /* Becken: belegte Bahnen je Stunde */
  const uhr = $('#uhr'); if (uhr) { const tag = JSON.parse($('#tag').textContent), bahnen = $$('.bahn'); const z = () => { const [n, t] = tag[uhr.value]; bahnen.forEach((b, i) => b.classList.toggle('belegt', i < n)); $('.uhrzeit').innerHTML = `<b>${uhr.value} Uhr</b> ${t}`; uhr.setAttribute('aria-valuetext', `${uhr.value} Uhr, ${n} von 5 Bahnen belegt`); }; uhr.oninput = z; z(); }

  /* Ballsaal: Tischplan je Gästezahl */
  const sg = $('.saal-gross'); if (sg) {
    const P = JSON.parse($('#saalplan').textContent), text = $('.s-text'), knoepfe = $$('button', sg);
    const waehle = n => { knoepfe.forEach(k => k.setAttribute('aria-pressed', +k.value === n)); $$('.saal-m svg').forEach(s => s.toggleAttribute('hidden', +s.dataset.s !== n)); const o = P.saal.find(x => x.gaeste === n); text.innerHTML = `<b>${o.art}.</b> ${o.text}`; };
    knoepfe.forEach(b => b.onclick = () => waehle(+b.value)); waehle(150);
  }
})();

(() => {
  const $ = (s, w = document) => w.querySelector(s), $$ = (s, w = document) => [...w.querySelectorAll(s)], menue = $('.menue');
  $('.menue-knopf').onclick = () => menue.showModal(); $('.menue-zu').onclick = () => menue.close();
  const druecke = (b, liste) => liste.forEach(x => x.setAttribute('aria-pressed', x === b));

  /* Grundriss: Liste und Zeichnung zeigen aufeinander */
  $$('.riss').forEach(r => { const k = $$('button', r), m = $$('.moebel', r), zeige = n => { k.forEach((b, i) => b.setAttribute('aria-pressed', i === n)); m.forEach((g, i) => g.classList.toggle('an', i === n)); }; k.forEach((b, i) => b.onclick = () => zeige(i)); m.forEach((g, i) => g.onclick = () => zeige(i)); zeige(0); });

  $$('.umschalter button').forEach((b, _, l) => b.onclick = () => { druecke(b, l); $$('[data-menue]').forEach(o => o.hidden = o.dataset.menue !== b.value); });

  /* Becken: belegte Bahnen je Stunde */
  const uhr = $('#uhr'); if (uhr) { const tag = JSON.parse($('#tag').textContent), bahnen = $$('.bahn'); const z = () => { const [n, t] = tag[uhr.value]; bahnen.forEach((b, i) => b.classList.toggle('belegt', i < n)); $('.uhrzeit').innerHTML = `<b>${uhr.value} Uhr</b> ${t}`; uhr.setAttribute('aria-valuetext', `${uhr.value} Uhr, ${n} von 5 Bahnen belegt`); }; uhr.oninput = z; z(); }

  /* Ballsaal */
  const sg = $('.saal-gross'); if (sg) {
    const P = JSON.parse($('#saalplan').textContent), text = $('.s-text'), knoepfe = $$('button', sg); let modell = null, n = 150;
    const waehle = b => { if (b) { druecke(b, knoepfe); n = +b.value; if (modell) modell.stelle(n); } const o = P.saal.find(x => x.gaeste === n); text.innerHTML = `<b>${o.art}.</b> ${o.text}`; };
    knoepfe.forEach(b => b.onclick = () => waehle(b)); waehle();
    /* Minimal-Fassung: kein Modell, nur der gezeichnete Plan */
    if (!P.js) { knoepfe.forEach(b => b.addEventListener('click', () => $$('.saal-m svg').forEach(s => s.toggleAttribute('hidden', s.dataset.s !== b.value)))); return; }
    const j = document.createElement('script'); j.src = P.js; j.onload = () => { try { const m = Saal3D($('canvas', sg), { handy: innerWidth <= 900 }); m.bereit.then(() => { modell = m; sg.classList.add('bereit'); if (n !== 150) m.stelle(n); new IntersectionObserver(([x]) => m.zeige(x.isIntersecting)).observe(sg); }); addEventListener('resize', () => m.messen()); addEventListener('pointermove', x => m.maus([x.clientX / innerWidth - .5, x.clientY / innerHeight - .5]), { passive: true }); } catch { $('canvas', sg).remove(); sg.classList.add('ohne'); } }; document.head.append(j);
  }
})();

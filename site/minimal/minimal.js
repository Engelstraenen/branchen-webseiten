/* Auswahl und Menü; der Kalender in assets/js/buchung.js liest WAHL. */
(() => {
  const I = JSON.parse(document.getElementById('inhalt').textContent), $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], menue = $('.menue');
  const w = window.WAHL = { zimmer: I.zimmer[1], tisch: null, saal: null }, melden = () => dispatchEvent(new CustomEvent('wahl')), druecke = (l, v) => l.forEach(b => b.setAttribute('aria-pressed', b.value === String(v)));
  window.ZIMMER = id => { w.zimmer = I.zimmer.find(z => z.id === id) || w.zimmer; melden(); };
  const saal = n => { const o = I.saal.find(s => s.gaeste === n); $$('.saal-m svg').forEach(s => { s.toggleAttribute('hidden', s.dataset.s !== String(n)); }); $('.s-text').textContent = `${o.art}. ${o.text}`; };
  $$('.tische button').forEach((b, _, l) => b.onclick = () => { w.tisch = w.tisch === b.value ? null : b.value; druecke(l, w.tisch); melden(); });
  $$('.saal button').forEach((b, _, l) => b.onclick = () => { w.saal = +b.value; druecke(l, w.saal); saal(w.saal); melden(); }); saal(150);
  $$('.nimm').forEach(b => b.onclick = () => { ZIMMER(b.value); location.hash = ''; location.hash = 'buchen'; });
  $('.menue-knopf').onclick = () => menue.showModal(); $('.menue-zu').onclick = () => menue.close(); menue.addEventListener('click', e => { if (e.target.closest('a')) menue.close(); });
  const q = new URLSearchParams(location.search).get('zimmer'); if (q) ZIMMER(q);
})();

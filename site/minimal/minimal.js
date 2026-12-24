/* Auswahl und Menü. Der Kalender kommt aus assets/js/buchung.js und liest WAHL. */
(() => {
  const I = JSON.parse(document.getElementById('inhalt').textContent), $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], menue = $('.menue');
  const w = window.WAHL = { zimmer: I.zimmer[1], tisch: null, pool: null }, melden = () => dispatchEvent(new CustomEvent('wahl'));
  window.ZIMMER = id => { w.zimmer = I.zimmer.find(z => z.id === id) || w.zimmer; melden(); };
  const tisch = t => { w.tisch = w.tisch === t ? null : t; $$('.zeiten button').forEach(b => b.setAttribute('aria-pressed', b.value === w.tisch)); melden(); };
  $$('.zeiten button').forEach(b => b.onclick = () => tisch(b.value)); $$('.nimm').forEach(a => a.addEventListener('click', () => ZIMMER(a.dataset.zimmer)));
  $('.menue-knopf').onclick = () => menue.showModal(); $('.menue-zu').onclick = () => menue.close(); menue.addEventListener('click', e => { if (e.target.closest('a')) menue.close(); });
  const q = new URLSearchParams(location.search), p = +q.get('pool'); if (q.get('zimmer')) ZIMMER(q.get('zimmer')); if (I.tische.includes(q.get('tisch'))) tisch(q.get('tisch')); if (p >= 7 && p <= 22) w.pool = `${Math.floor(p)}:${p % 1 ? '30' : '00'}`;
  const s = $$('.stapel blockquote'); let i = 0; if (s.length) { s[0].classList.add('an'); setInterval(() => { s[i].classList.remove('an'); i = (i + 1) % s.length; s[i].classList.add('an'); }, 6000); }
})();

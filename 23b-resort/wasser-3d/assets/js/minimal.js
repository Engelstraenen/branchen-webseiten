/* Minimal-Fassung: Wahl der Suite und der Stunde an die Buchung geben, Stimmen wechseln. */
(() => {
  const $m = document.querySelector('.menue'), menue = [...document.querySelectorAll('.menue-knopf')];
  menue.forEach(b => b.onclick = () => $m.open ? $m.close() : $m.showModal()); $m.querySelectorAll('a').forEach(a => a.addEventListener('click', () => $m.close()));
  if (!document.getElementById('inhalt')) return;
  const I = JSON.parse(document.getElementById('inhalt').textContent), $$ = s => [...document.querySelectorAll(s)];
  const wahl = window.WAHL = { suite: I.suiten[1], spa: null, platz: null, monat: null }, melden = () => dispatchEvent(new CustomEvent('wahl'));
  $$('[data-suite]').forEach(b => b.onclick = () => { wahl.suite = I.suiten.find(s => s.id === b.dataset.suite); melden(); const h = document.getElementById('b-titel'); h.tabIndex = -1; document.getElementById('buchen').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); h.focus({ preventScroll: true }); });
  $$('.stunden button').forEach(b => b.onclick = () => { wahl.spa = wahl.spa === b.value ? null : b.value; $$('.stunden button').forEach(x => x.setAttribute('aria-pressed', x.value === wahl.spa)); melden(); });
  const st = $$('.stimmen blockquote'); let i = 0; if (st[0]) { st[0].classList.add('an'); setInterval(() => { st[i].classList.remove('an'); i = (i + 1) % st.length; st[i].classList.add('an'); }, 6000); }
})();

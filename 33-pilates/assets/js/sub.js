/* HALTUNG Pilates – Unterseiten: Menü */
(() => {
  const b = document.getElementById('burger'), m = document.getElementById('mnav');
  if (!b) return;
  const set = open => {
    document.body.classList.toggle('menu-open', open);
    b.setAttribute('aria-expanded', open);
    b.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen');
    m.setAttribute('aria-hidden', !open);
    document.documentElement.style.overflow = open ? 'hidden' : '';
  };
  b.addEventListener('click', () => set(!document.body.classList.contains('menu-open')));
  m.querySelectorAll('a').forEach(a => a.addEventListener('click', () => set(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape' && document.body.classList.contains('menu-open')) { set(false); b.focus(); } });
})();

/* Waagerechte Leisten (Hallen, Tische, Fotos): mit Finger wischen, mit Maus ziehen, Auswahl fährt in die Mitte */
(() => {
  const ALLE = '.sp__ha,.chips,.rail,.nz__p,.vor,.th__r,.vb__w', ruhig = matchMedia('(prefers-reduced-motion: reduce)'), stand = {};
  const name = l => l.classList[0], max = l => l.scrollWidth - l.clientWidth;
  /* Der Rand blendet nur dort aus, wo noch etwas kommt */
  const rand = l => { const m = max(l); l.classList.toggle('li-l', l.scrollLeft > 4); l.classList.toggle('li-r', l.scrollLeft < m - 4); };
  const hin = (l, x) => l.scrollTo({ left: Math.max(0, Math.min(max(l), x)), behavior: ruhig.matches ? 'auto' : 'smooth' });
  const mitte = (l, k) => { const a = l.getBoundingClientRect(), b = k.getBoundingClientRect(); return l.scrollLeft + b.left - a.left - (a.width - b.width) / 2; };

  function an(l) {
    if (l.dataset.li || !l.clientWidth) return; l.dataset.li = 1;
    const wahl = l.querySelector('[aria-selected="true"]');
    if (wahl) { l.scrollLeft = stand[name(l)] || 0; requestAnimationFrame(() => hin(l, mitte(l, wahl))); }
    l.addEventListener('scroll', () => { if (wahl) stand[name(l)] = l.scrollLeft; rand(l); }, { passive: true }); rand(l);
  }
  let geplant = 0; const suche = () => { geplant = 0; document.querySelectorAll(ALLE).forEach(an); };
  new MutationObserver(() => { geplant = geplant || requestAnimationFrame(suche); }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden'] });
  addEventListener('resize', () => document.querySelectorAll('[data-li]').forEach(rand)); suche();

  /* Ziehen mit der Maus. Finger übernimmt der Browser selbst */
  let z = null, stumm = false;
  addEventListener('pointerdown', e => { stumm = false; if (e.pointerType !== 'mouse' || e.button) return; const l = e.target.closest?.(ALLE); if (l && max(l) > 0) z = { l, x: e.clientX, s: l.scrollLeft, v: 0, lx: e.clientX, lt: e.timeStamp }; });
  addEventListener('pointermove', e => {
    if (!z) return; const d = e.clientX - z.x; if (!z.zog && Math.abs(d) < 5) return;
    if (!z.zog) { z.zog = true; z.l.classList.add('li-zug'); }
    z.l.scrollLeft = z.s - d; const t = e.timeStamp - z.lt; if (t > 0) { z.v = (e.clientX - z.lx) / t; z.lx = e.clientX; z.lt = e.timeStamp; }
  });
  const los = e => {
    if (!z) return; const { l, zog, v, lt } = z; z = null; if (!zog) return; stumm = e.type === 'pointerup';
    let ziel = l.scrollLeft - (e.timeStamp - lt < 80 ? v * 180 : 0);
    if (l.matches('.rail,.th__r')) { const w = [...l.children].map(k => mitte(l, k)); ziel = w.reduce((a, b) => Math.abs(b - ziel) < Math.abs(a - ziel) ? b : a, w[0]); }
    hin(l, ziel); setTimeout(() => l.classList.remove('li-zug'), 420);
  };
  addEventListener('pointerup', los); addEventListener('pointercancel', los);
  addEventListener('click', e => { if (stumm) { stumm = false; e.preventDefault(); e.stopPropagation(); } }, true);
  addEventListener('dragstart', e => { if (e.target.closest?.(ALLE)) e.preventDefault(); });
})();

/* Lamellen-Übergang: 24 Streifen (= 24 Wirbel) öffnen nacheinander von oben nach unten.
   HALTUNG.lamellen(el, k, 'auf')  – el wird sichtbar, k 0 → 1
   HALTUNG.lamellen(el, k, 'zu')   – el löst sich auf und gibt frei, was dahinter liegt */
window.HALTUNG = window.HALTUNG || {};
(() => {
  'use strict';
  const N = 24, STAGGER = .62;
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  HALTUNG.lamellen = (el, k, art = 'auf') => {
    k = Math.min(1, Math.max(0, k));
    if (still.matches) k = k < .5 ? 0 : 1;
    const voll = art === 'auf' ? k === 1 : k === 0;
    const leer = art === 'auf' ? k === 0 : k === 1;
    el.style.visibility = leer ? 'hidden' : '';
    if (voll || leer) { el.style.clipPath = ''; return; }
    const kante = art === 'auf' ? '0%' : '100%', pts = [];
    for (let i = 0; i < N; i++) {
      const t = ease(Math.min(1, Math.max(0, (k - (i / N) * STAGGER) / (1 - STAGGER))));
      const x = (t * 100).toFixed(2) + '%';
      const y0 = (i / N * 100).toFixed(3) + '%', y1 = ((i + 1) / N * 100 + (i < N - 1 ? .06 : 0)).toFixed(3) + '%';
      pts.push(`${kante} ${y0}`, `${x} ${y0}`, `${x} ${y1}`, `${kante} ${y1}`);
    }
    el.style.clipPath = `polygon(${pts.join(',')})`;
  };
})();

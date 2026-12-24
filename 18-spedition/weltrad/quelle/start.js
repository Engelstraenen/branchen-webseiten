import './planer.js';
import { welt } from './welt.js';

const $ = (s, w = document) => w.querySelector(s), $$ = (s, w = document) => [...w.querySelectorAll(s)];
const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches, leinwand = $('.buehne__bild');

/* ---------- 3D-Bühne ---------- */
function starte() {
  let w; try { w = welt(leinwand, { ruhig, ansicht: leinwand.dataset.dreh ? { dreh: +leinwand.dataset.dreh, weit: innerWidth < innerHeight ? +leinwand.dataset.weit || 1 : 1 } : null }); } catch (f) { document.documentElement.classList.add('ohne-3d'); return; }
  const strecke = $('.strecke'), szenen = $$('.szene'), fest = leinwand.dataset.stand ? +leinwand.dataset.stand : null;
  const uhr = $('.raduhr'), nadel = $('.raduhr__nadel'), teile = $$('.raduhr a');
  let T = fest ?? 0, ziel = T, da = true, vorher = 0, drall = 0, zug = null;
  const lies = () => { if (strecke) ziel = Math.max(0, Math.min(1, -strecke.getBoundingClientRect().top / (strecke.offsetHeight - innerHeight))) * (szenen.length - 0.72); };
  addEventListener('scroll', lies, { passive: true }); new ResizeObserver(() => { w.groesse(); lies(); }).observe(leinwand);
  new IntersectionObserver(([e]) => { da = e.isIntersecting; }, { rootMargin: '50px' }).observe(strecke || leinwand);
  lies(); T = ziel;
  teile.forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); scrollTo({ top: strecke.offsetTop + (+a.dataset.zu + 0.12) / (szenen.length - 0.72) * (strecke.offsetHeight - innerHeight), behavior: ruhig ? 'auto' : 'smooth' }); }));
  // Unterseiten: Ziehen dreht das Rad
  if (fest !== null) { leinwand.style.touchAction = 'pan-y'; leinwand.addEventListener('pointerdown', (e) => { zug = e.clientX; leinwand.setPointerCapture(e.pointerId); }); leinwand.addEventListener('pointermove', (e) => { if (zug === null) return; drall += (e.clientX - zug) * 0.0016; zug = e.clientX; }); for (const n of ['pointerup', 'pointercancel']) leinwand.addEventListener(n, () => { zug = null; }); }
  function bild(jetzt) {
    requestAnimationFrame(bild); const dt = Math.min(0.1, (jetzt - vorher) / 1000); vorher = jetzt; if (!da || document.hidden) return;
    T += (ziel - T) * (1 - Math.exp(-dt * 6)); if (Math.abs(ziel - T) < 0.0004) T = ziel;
    if (zug === null) drall *= Math.exp(-dt * 0.9);
    w.zeichne(T, ruhig ? 3 : jetzt / 1000, dt, drall);
    szenen.forEach((s, i) => { const a = T - i, an = a > (i ? -0.17 : -1) && a < (i === szenen.length - 1 ? 9 : 0.46); if (s.classList.contains('an') !== an) { s.classList.toggle('an', an); s.inert = !an; } });
    if (uhr) { uhr.classList.toggle('an', T > 0.7 && T < 7.6); nadel.style.transform = `rotate(${-w.winkel() * 57.2958}deg)`; const b = T < 3.6 ? 0 : T < 5.6 ? 1 : 2; teile.forEach((a, i) => a.classList.toggle('an', i === b)); }
    if (!leinwand.dataset.fertig) leinwand.dataset.fertig = '1';
  }
  requestAnimationFrame(bild);
}
if (leinwand) starte();


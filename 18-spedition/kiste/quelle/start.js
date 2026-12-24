import './mass.js';
import { welt } from './welt.js';

const $ = (s, w = document) => w.querySelector(s), $$ = (s, w = document) => [...w.querySelectorAll(s)];
const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches, leinwand = $('.buehne__bild');

/* ---------- 3D-Bühne: Scrollstand T, Kapitel i steht von i bis i + 0,45 ---------- */
function starte() {
  const strecke = $('.strecke'), szenen = $$('.szene'), stand = leinwand.dataset.stand ? +leinwand.dataset.stand : null;
  if (!strecke) $('.kopf').dataset.art = leinwand.parentNode.dataset.kopf || '';
  let w;
  try { w = welt(leinwand, { ruhig, stand }); } catch (f) { document.documentElement.classList.add('ohne-3d'); return; }
  const weg = $('.weg'), marke = $('.weg__kiste'), stuecke = $$('.weg a'), route = $('.route'), kopf = $('.kopf'), ENDE = szenen.length - 0.6;
  let T = stand ?? 0, ziel = T, da = true, vorher = 0;
  const klemme = (x) => Math.max(0, Math.min(1, x));
  const lies = () => {
    // Unterseiten: das Kopfbild fährt beim Scrollen ein Stück weiter
    ziel = strecke ? klemme(-strecke.getBoundingClientRect().top / (strecke.offsetHeight - innerHeight)) * ENDE : stand + klemme(scrollY / innerHeight) * 0.35;
  };
  addEventListener('scroll', lies, { passive: true });
  new ResizeObserver(() => { w.groesse(); lies(); }).observe(leinwand);
  new IntersectionObserver(([e]) => { da = e.isIntersecting; }, { rootMargin: '50px' }).observe(strecke || leinwand);
  lies(); T = ziel;
  stuecke.forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault();
    scrollTo({ top: strecke.offsetTop + (+a.dataset.zu + 0.15) / ENDE * (strecke.offsetHeight - innerHeight), behavior: ruhig ? 'auto' : 'smooth' });
  }));
  function bild(jetzt) {
    requestAnimationFrame(bild);
    const dt = Math.min(0.1, (jetzt - vorher) / 1000); vorher = jetzt;
    if (!da || document.hidden) return;
    T += (ziel - T) * (1 - Math.exp(-dt * 6)); if (Math.abs(ziel - T) < 0.0004) T = ziel;
    w.zeichne(T, ruhig ? 3 : jetzt / 1000, dt);
    szenen.forEach((s, i) => {
      const a = T - i, an = a > (i ? -0.14 : -1) && a < (i === szenen.length - 1 ? 9 : 0.5);
      if (s.classList.contains('an') !== an) { s.classList.toggle('an', an); s.inert = !an; if (an) kopf.dataset.art = s.dataset.kopf || ''; else if (kopf.dataset.art === s.dataset.kopf) kopf.dataset.art = ''; }
    });
    if (weg) {
      weg.classList.toggle('an', T > 0.6 && T < 7.6 && !(T > 4.8 && T < 5.6));
      marke.style.left = `${klemme((T - 0.7) / 6.9) * 100}%`;
      const b = T < 3.6 ? 0 : T < 5.7 ? 1 : 2; stuecke.forEach((a, i) => a.classList.toggle('an', i === b));
      route.style.setProperty('--weg', klemme((T - 4.86) / 0.5));
    }
    if (!leinwand.dataset.fertig) leinwand.dataset.fertig = '1';
  }
  requestAnimationFrame(bild);
}
if (leinwand) starte();

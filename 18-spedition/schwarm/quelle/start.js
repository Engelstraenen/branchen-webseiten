import './teile.js';
import { buehne } from './buehne.js';

const $ = (s, w = document) => w.querySelector(s), $$ = (s, w = document) => [...w.querySelectorAll(s)];
const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- 3D ---------- */
// Größtes verfügbares Containerschiff, TEU. Notteboom/Pallis/Rodrigue, Port Economics, Management and Policy (2026)
const SCHIFFE = [[1972, 2400], [1981, 3430], [1988, 4500], [1996, 6000], [1997, 8000], [2006, 12500], [2011, 14100], [2013, 18000], [2019, 24000]];
const leinwand = $('.buehne__bild');

function starteBuehne() {
  let b;
  const modell = leinwand.dataset.modell || null;
  try { b = buehne(leinwand, { diagramm: SCHIFFE.map((s) => s[1] / 24000), ruhig, modell }); } catch (fehler) { document.documentElement.classList.add('ohne-3d'); return; }
  document.documentElement.classList.add('mit-3d');
  const strecke = $('.strecke'), szenen = $$('.szene'), form = $('.fracht-kurz'), platz = $('.platz-frei'), balken = $$('.weg__stueck'), weg = $('.weg');
  const lagen = $$('.lage'), LAGE_Y = [12.6, 9.1, 5.85, 2.3], saeulen = $$('.saeule');
  let T = 0, ziel = 0, sichtbar = true, vorher = 0;
  const lies = () => { if (strecke) ziel = Math.max(0, Math.min(1, -strecke.getBoundingClientRect().top / (strecke.offsetHeight - innerHeight))) * (szenen.length - 0.7); };
  addEventListener('scroll', lies, { passive: true });
  new ResizeObserver(() => { b.groesse(); lies(); }).observe(leinwand);
  new IntersectionObserver(([e]) => { sichtbar = e.isIntersecting; }, { rootMargin: '50px' }).observe(strecke || leinwand);
  lies(); T = ziel;

  function beschriften() {
    const breit = leinwand.clientWidth;
    szenen.forEach((s, i) => {
      const a = T - i, an = a > (i ? -0.16 : -1) && a < (i === szenen.length - 1 ? 9 : 0.5);
      s.classList.toggle('an', an); s.inert = !an;
    });
    weg.classList.toggle('an', T > 0.8 && T < 7.8);
    balken.forEach((s, i) => s.classList.toggle('an', T >= +s.dataset.ab - 0.2 && T < +s.dataset.bis - 0.2));
    if (Math.abs(T - 2) < 0.6) lagen.forEach((l, i) => {
      const [x, y] = b.punkt(8.3, LAGE_Y[i], 0); const rechts = breit > 700;
      l.style.transform = rechts ? `translate(${Math.min(x + 14, breit - (breit > 900 ? 330 : 190))}px, ${y - 22}px)` : `translate(20px, ${b.punkt(1.4, LAGE_Y[i] + [1.55, 0.62, 1.4, 1.5][i], 1.3)[1] - 24}px)`;
    });
    if (Math.abs(T - 5) < 0.6) saeulen.forEach((s, i) => {
      const h = Math.max(0.5, SCHIFFE[i][1] / 24000 * 11), schritt = 31.5 / SCHIFFE.length, [x, y] = b.punkt(-21 + schritt * (i + 0.5), 6.5 + h, 0);
      s.style.transform = `translate(${x}px, ${y - 8}px) translate(-50%, -100%)`;
    });
    if (T > 7.6) for (const [el, name] of [[form, 'anfrage'], [platz, 'fahrer']]) {
      if (!el) continue; const f = b.front(name);
      el.style.cssText = `transform:translate(${f.links}px,${f.oben}px);width:${f.breite}px;height:${f.hoehe}px`;
    }
  }
  function bild(jetzt) {
    requestAnimationFrame(bild);
    const dt = Math.min(0.1, (jetzt - vorher) / 1000); vorher = jetzt;
    if (!sichtbar || document.hidden) return;
    T += (ziel - T) * (1 - Math.exp(-dt * 7)); if (Math.abs(ziel - T) < 0.0004) T = ziel;
    b.zeichne(T, ruhig ? 3 : jetzt / 1000, dt); if (strecke) beschriften();
    if (!leinwand.dataset.fertig) leinwand.dataset.fertig = '1';
  }
  requestAnimationFrame(bild);
}
if (leinwand) starteBuehne();


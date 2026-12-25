import { monatsblatt, naechsterOffener, kurz } from './kalender.js?v=7';
import { steigungen, kurve } from './hallenweg.js?v=7';

/* ---------- Gang: scrollen heißt laufen ---------- */
const gang = document.getElementById('gang');
const buehne = gang.querySelector('.gang__buehne'), leinwand = gang.querySelector('.gang__halle');
const stationen = [...gang.querySelectorAll('.station')], bilder = stationen.map((s) => s.querySelector('.station__bild')), knoepfe = [...gang.querySelectorAll('[data-halt]')], pfeile = [...gang.querySelectorAll('[data-schritt]')];
const jetzt = gang.querySelector('.weg__jetzt'), linie = gang.querySelector('.weg__linie i');
const gestapelt = matchMedia('(prefers-reduced-motion: reduce), (max-height: 540px)'), maus = matchMedia('(hover: hover) and (pointer: fine)');
const klemme = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const weich = (x) => x * x * (3 - 2 * x);
const stufe = (a, b, x) => weich(klemme((x - a) / (b - a)));

/* Fahrplan: Bildschirm → Stand der Kamera (hallenweg.js). Wo sich der Stand kaum ändert, bleibt man stehen und schaut. */
const WEG = [[0, 0], [0.12, 0.01], [0.9, 0.93], [1.5, 1.08], [2.15, 1.97], [2.4, 2.04], [2.95, 2.97], [3.25, 3.02], [3.85, 3.93], [4.4, 4.08], [5.05, 4.93], [5.65, 5.09], [6.3, 5.95], [7, 6.28], [7.7, 6.94], [8.5, 7.07], [9.6, 7.95], [10.3, 8.05], [11.4, 8.98], [12, 9]];
/* Je Station: ab wann ihre Karte steht und bis wann. Dazwischen ist immer nur Halle zu sehen. Die vorletzte ist die Fahrt durch die Holzlettern. */
const STEHT = [[-1, 0.2], [0.9, 1.5], [2.15, 3.25], [3.85, 4.4], [5.05, 5.65], [6.3, 6.98], [7.7, 8.5], [9.6, 10.4], [11.35, 99]], BLENDE = 0.2;
const HALT = [0, 1.2, 2.25, 4.15, 5.35, 6.4, 8.1, 12];  // Ziele der Leiste unten
const WECHSEL = [0.6, 1.8, 3.55, 4.75, 5.95, 7.35, 9.1]; // ab hier gilt die nächste Station der Leiste
const letzte = WEG.at(-1)[0];
let hoehe = innerHeight, strecke = 1, aktiv = -1, bestellt = false, lauf = -1, zuletzt = 0, halle = null;

const fahrt = { z: WEG, m: steigungen(WEG) }, stand = (p) => kurve(fahrt, p)[0];
/* Freier Platz neben oder über der Karte, als Anteil des Fensters: dort hinein passt die Halle die Kabine ein. */
function freierPlatz() {
  const b = buehne.clientWidth, kopf = Math.min(64, hoehe * 0.07), fuss = gang.querySelector('.weg').offsetHeight, hoch = b < hoehe, frei = {};
  for (const s of gang.querySelectorAll('.schild:not(.schild--werk)')) {
    const rand = hoch ? 16 : Math.max(28, b * 0.04), links = s.offsetLeft < b / 3, von = links ? s.offsetLeft + s.offsetWidth + rand : rand, bis = links ? b - rand : s.offsetLeft - rand;
    frei[s.parentNode.id] = hoch ? [rand / b, kopf / hoehe, 1 - rand / b, (s.offsetTop - 18) / hoehe] : [von / b, kopf / hoehe, bis / b, (hoehe - fuss - 26) / hoehe];
  }
  const text = gang.querySelector('.station__text'), unter = (e) => { let y = 0; for (let k = e; k && k !== buehne; k = k.offsetParent) y += k.offsetTop; return y; }, absatz = text.querySelector('p');
  frei.eingang = hoch ? [0.2, (unter(absatz) + absatz.offsetHeight + 8) / hoehe, 0.985, (unter(text.querySelector('.knoepfe')) - 14) / hoehe] : [Math.min(0.62, Math.max(0.46, (text.offsetLeft + absatz.offsetWidth + 24) / b)), 0.22, 0.985, (hoehe - fuss - 26) / hoehe];
  frei.schrift = [hoch ? 0.045 : 0.09, (kopf * 0.8) / hoehe, hoch ? 0.955 : 0.91, (hoehe - fuss - 34) / hoehe];
  return frei;
}
function messen() {
  gang.classList.toggle('gang--stapel', gestapelt.matches);
  hoehe = buehne.clientHeight; strecke = Math.max(1, gang.offsetHeight - hoehe); lauf = -1;
  if (halle && !gestapelt.matches) { halle.groesse(); halle.zustand.frei = freierPlatz(); }
  zeichnen(performance.now());
}
function zeichnen(zeit) {
  bestellt = false;
  if (gestapelt.matches) { stationen.forEach((s, i) => { s.style.cssText = ''; s.inert = false; bilder[i].style.cssText = ''; }); return; }
  const kante = gang.getBoundingClientRect(), ziel = klemme(-kante.top / strecke) * letzte, dt = Math.min(50, zeit - zuletzt);
  zuletzt = zeit;
  // Mausräder springen in Stufen: der Blick folgt mit einer kleinen Verzögerung. Finger führen direkt.
  if (lauf < 0 || !maus.matches || Math.abs(ziel - lauf) > 1.6 || Math.abs(ziel - lauf) < 0.0004) lauf = ziel;
  else { lauf += (ziel - lauf) * (1 - Math.exp(-dt / 70)); bestelle(); }
  const p = lauf;
  stationen.forEach((s, i) => {
    const [von, bis] = STEHT[i], d = p < von ? von - p : p > bis ? bis - p : 0, da = 1 - stufe(0, BLENDE, Math.abs(d));
    s.style.visibility = da > 0 ? 'visible' : 'hidden'; s.inert = da < 0.5;
    if (da > 0) { s.style.setProperty('--d', (d / BLENDE).toFixed(4)); s.style.setProperty('--da', da.toFixed(4)); }
    if (halle) return;                                  // ohne 3D: Standbilder, das nächste schiebt sich mit fester Kante über das vorige
    const vor = i ? (STEHT[i - 1][1] + von) / 2 : -9;
    bilder[i].style.display = p > vor - 0.3 && (i === stationen.length - 1 || p < (bis + STEHT[i + 1][0]) / 2 + 0.3) ? 'block' : 'none';
    bilder[i].style.clipPath = `inset(0 0 0 ${(100 - 100 * stufe(vor - 0.3, vor + 0.3, p)).toFixed(2)}%)`;
  });
  let k = 0; while (k < HALT.length - 2 && p > HALT[k + 1]) k++;
  linie.style.transform = `scaleX(${(k + klemme((p - HALT[k]) / (HALT[k + 1] - HALT[k]))) / (HALT.length - 1)})`;
  const n = WECHSEL.filter((w) => p >= w).length;
  if (n !== aktiv) {
    aktiv = n;
    knoepfe.forEach((q, i) => { i === n ? q.setAttribute('aria-current', 'step') : q.removeAttribute('aria-current'); });
    pfeile[0].disabled = n === 0; pfeile[1].disabled = n === HALT.length - 1;
    jetzt.textContent = `${n + 1} von ${knoepfe.length}: ${knoepfe[n].textContent}`;
  }
  if (halle && kante.bottom > 0 && kante.top < hoehe) { halle.zustand.u = stand(p); if (p > 4.6 && p < 6.3) { halle.zustand.zeit += dt / 1000; bestelle(); } halle.zeichne(); takt(zeit); }   // solange die BIO im Bild ist, zieht ihr Dampf auch ohne Scrollen weiter
}
const bestelle = () => { if (!bestellt) { bestellt = true; requestAnimationFrame(zeichnen); } };
const zuHalt = (i) => gang.offsetTop + (HALT[i] / letzte) * strecke;
addEventListener('scroll', bestelle, { passive: true });
addEventListener('resize', messen);
document.fonts?.ready.then(messen);
gestapelt.addEventListener('change', () => { aktiv = -1; messen(); ladeHalle(); });
gang.addEventListener('click', (e) => {
  const k = e.target.closest('[data-halt], [data-schritt]');
  if (k) scrollTo({ top: zuHalt(k.dataset.halt ? Number(k.dataset.halt) : klemme(aktiv + Number(k.dataset.schritt), 0, HALT.length - 1)), behavior: 'smooth' });
});

/* ---------- Die Halle in 3D übernimmt, sobald sie geladen ist. Bis dahin und ohne WebGL stehen die Standbilder. ---------- */
let bildzeiten = [], voriges = 0, dichte = 1, versucht = false;
function takt(zeit) { // wird das Gerät zu langsam, sinkt die Auflösung statt der Bildrate
  const dt = zeit - voriges; voriges = zeit;
  if (dt > 100) return;
  bildzeiten.push(dt);
  if (bildzeiten.length < 45) return;
  const mitte = bildzeiten.sort((a, b) => a - b)[22]; bildzeiten = [];
  if (mitte > 21 && dichte > 0.6) { dichte *= 0.84; halle.groesse(dichte); }
}
async function ladeHalle() {
  if (versucht || gestapelt.matches || navigator.connection?.saveData) return;
  versucht = true;
  // Ohne echte Grafikkarte bleiben die Standbilder, dann wird auch nichts geladen
  if (!leinwand.getContext('webgl2', { alpha: true, antialias: true, stencil: false, powerPreference: 'high-performance', failIfMajorPerformanceCaveat: true })) return;
  try {
    const { baueHalle } = await import('./halle3d.js?v=7');
    const h = await baueHalle(leinwand, { sparsam: !maus.matches });
    const an = () => { halle = h; if (gestapelt.matches) return; h.groesse(dichte); h.zustand.frei = freierPlatz(); lauf = -1; zeichnen(performance.now()); gang.classList.add('gang--live'); };
    leinwand.addEventListener('webglcontextlost', () => { halle = null; gang.classList.remove('gang--live'); bestelle(); });
    leinwand.addEventListener('webglcontextrestored', () => setTimeout(an, 60));
    an();
  } catch (f) { console.info('Halle bleibt als Standbild:', f.message); }
}
messen();
const ANKER = ['#eingang', '#kubus', '#panorama', '#infrarot', '#bio', '#eck', '#garten', '#werkstatt'];
const zumAnker = () => { const i = ANKER.indexOf(location.hash); if (i > 0 && !gestapelt.matches) requestAnimationFrame(() => scrollTo(0, zuHalt(i))); };
zumAnker(); addEventListener('hashchange', zumAnker);
if (document.readyState === 'complete') ladeHalle(); else addEventListener('load', ladeHalle);

/* ---------- Kalender: ein Tag führt zur Terminseite ---------- */
monatsblatt({ start: naechsterOffener(), beiWahl: (d) => { location.href = `termin/?tag=${kurz(d)}`; } });

/* ---------- Bewertungen wechseln, solange man hinsieht ---------- */
const stimmen = [...document.getElementById('stimmen').children], halt = document.getElementById('stimmen-halt');
let dran = 0, gesehen = false, angehalten = matchMedia('(prefers-reduced-motion: reduce)').matches;
const zeigeHalt = () => { halt.textContent = angehalten ? 'Weiter wechseln' : 'Anhalten'; halt.setAttribute('aria-pressed', angehalten); };
new IntersectionObserver(([e]) => { gesehen = e.isIntersecting; }).observe(document.getElementById('stimmen'));
halt.addEventListener('click', () => { angehalten = !angehalten; zeigeHalt(); });
setInterval(() => {
  if (!gesehen || angehalten) return;
  stimmen[dran].setAttribute('aria-hidden', 'true');
  dran = (dran + 1) % stimmen.length;
  stimmen[dran].removeAttribute('aria-hidden');
}, 5200);
zeigeHalt();

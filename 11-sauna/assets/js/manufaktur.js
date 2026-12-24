/* Manufaktur: Der Scrollstand führt Bild, Text und Beschriftung. Ohne 3D bleibt die Bildfolge aus dem HTML stehen. */
import { AKTE, ENDE, HALT as mitte, regisseur } from './werkregie.js?v=6';
import { MASSE } from './werklinien.js?v=6';
import { LAGEN, GRUPPEN } from './werklagen.js?v=6';

const wurzel = document.documentElement, werkEl = document.getElementById('werk'), leinwand = werkEl.querySelector('.werk__halle'), buehne = werkEl.querySelector('.werk__buehne');
const akte = Object.fromEntries([...werkEl.querySelectorAll('.akt')].map((a) => [a.dataset.akt, a])), takt = werkEl.querySelector('.takt'), taktKnoepfe = [...takt.querySelectorAll('button')], taktLinie = takt.querySelector('i');
const zettelEl = werkEl.querySelector('.werk__zettel'), svg = zettelEl.querySelector('svg'), Z = (w) => [...zettelEl.querySelectorAll(`[data-${w}]`)], stuecke = Z('stueck'), lagen = Z('lage'), masse = Z('mass'), kauf = Z('kauf'), grade = werkEl.querySelector('.grade'), gradZahl = grade.querySelector('b');
const linien = lagen.map(() => svg.appendChild(document.createElementNS('http://www.w3.org/2000/svg', 'line')));
const maus = matchMedia('(hover: hover) and (pointer: fine)'), hochkant = matchMedia('(orientation: portrait)'), flach = matchMedia('(orientation: landscape) and (max-height: 520px)'), ruhig = matchMedia('(prefers-reduced-motion: reduce)');
/* Schilder am Zukauf: Oberkante von Ofen, Festglas und Bodenplatte */
const KAUF = [[LAGEN.X.ofen.p[0], 1.12, LAGEN.X.ofen.p[2]], [LAGEN.X.glas.p[0], LAGEN.X.glas.p[1] + 0.9, LAGEN.X.glas.p[2]], [GRUPPEN.platte[0] - 0.1, 0.3, GRUPPEN.platte[2]]];
const klemme = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), stufe = (q, a, b) => { const t = klemme((q - a) / (b - a)); return t * t * (3 - 2 * t); };
let werk = null, bildBei = null, lauf = -1, zuletzt = 0, bestellt = false, jetzt = '', gezeigt = -1, hoehe = 1, breite = 1, links = 0, index = {};

const einheit = () => (werkEl.offsetHeight - buehne.offsetHeight) / ENDE;
const zu = (name, art = 'smooth') => scrollTo({ top: werkEl.offsetTop + mitte[name] * einheit(), behavior: art });

function text(q) {
  let name = ''; for (const [n, a, b] of AKTE) if (q >= a && (q < b || n === 'schluss')) name = n;
  if (name !== jetzt) {
    akte[jetzt]?.classList.remove('akt--an'); akte[name]?.classList.add('akt--an'); jetzt = name;
    const w = name.startsWith('woche-') ? +name.slice(6) : 0; takt.classList.toggle('takt--an', w > 0);
    taktKnoepfe.forEach((k, i) => (i + 1 === w ? k.setAttribute('aria-current', 'step') : k.removeAttribute('aria-current')));
  }
  if (!werk) { let b = 'einstieg'; for (const [n, a] of AKTE) if (q >= a && akte[n].querySelector('.akt__bild')) b = n; for (const [n, a] of Object.entries(akte)) a.classList.toggle('akt--bild', n === b); }
  const w = AKTE.findIndex(([n]) => n === 'woche-1'), felder = taktKnoepfe.map((k) => k.offsetWidth), ges = felder.reduce((a, b) => a + b, 0); let s = 0;
  if (ges && q > AKTE[w][1] - 0.2 && q < AKTE[w + 5][2] + 0.3) { felder.forEach((f, i) => { const [, a, b] = AKTE[w + i]; s += f * klemme((q - a) / (b - a)); }); taktLinie.style.setProperty('--teil', (s / ges).toFixed(4)); }
}

const setze = (el, x, y, a) => { if (el.a0 !== a > 0.01) { el.a0 = a > 0.01; el.style.visibility = a > 0.01 ? 'visible' : 'hidden'; } if (a > 0.01) { el.style.opacity = a.toFixed(3); el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`; } };
function zettel(q, bild) {
  const ort = (i, d) => werk.punkt([0, 1, 2].map((k) => werk.lage[i * 16 + k] + d[k])), hoch = hochkant.matches;
  // Maße an den Stücken der Planke
  const an = stufe(q, 1.18, 1.34); const belegt = [];
  stuecke.forEach((el, n) => {
    let a = an * (1 - stufe(q, n < 2 ? 2.96 : 2.86 + n * 0.02, n < 2 ? 3.08 : 2.98 + n * 0.02)); if (n === 4) a *= 1 - stufe(q, 2.7, 2.78);
    if (!a) return setze(el, 0, 0, 0); const [x, y] = ort(index.stueck[n], [0, 0.1, 0]), b = el.offsetWidth, h = el.offsetHeight, l = x - b / 2, oben = y - h - 10;
    const frei = stufe(l - links, 4, 24) * stufe(breite - l - b, 4, 24) * stufe(oben, 64, 90) * stufe(Math.max(l - karte.right, karte.top - oben - h), 0, 14); const eng = belegt.some(([p, r, s]) => l < r + 6 && l + b > p - 6 && Math.abs(oben - s) < h + 4); if (a * frei > 0.02 && !eng) belegt.push([l, l + b, oben]); setze(el, l, oben, eng ? 0 : a * frei);
  });
  // Namen der fünf Schichten mit Linien
  const alle = stufe(q, 8.0, 8.3) * (1 - stufe(q, 9.1, 9.25)), nr = jetzt.startsWith('schicht-') ? +jetzt.slice(8) - 1 : -1, dy = 30, kopf = Math.min(...index.lage.map((n, k) => ort(n, index.ober[k])[1])), y0 = Math.max(hoch ? 64 : links ? 12 : 86, kopf - 5 * dy - 14);
  lagen.forEach((el, k) => {
    const a = Math.max(k === nr ? stufe(q, AKTE[3 + k][1] + 0.12, AKTE[3 + k][1] + 0.3) * (1 - stufe(q, AKTE[3 + k][2] - 0.14, AKTE[3 + k][2])) : 0, alle);
    linien[k].style.opacity = a; el.classList.toggle('ist', k === nr); linien[k].classList.toggle('ist', k === nr); if (!a) return setze(el, 0, 0, 0);
    const [x, y] = ort(index.lage[k], index.ober[k]), b = el.offsetWidth, h = el.offsetHeight, l = klemme(x - (k < 3 ? b - 14 : 14), links + 8, breite - b - 8), oben = y - h - 28 + (y0 + (4 - k) * dy - y + h + 28) * alle;
    setze(el, l, oben, a); for (const [n, w] of [['x1', x], ['y1', oben + h], ['x2', x], ['y2', y]]) linien[k].setAttribute(n, w.toFixed(1));
  });
  masse.forEach((el, i) => { if (!bild.masse) return setze(el, 0, 0, 0); const [x, y] = werk.punkt(MASSE[i].p); setze(el, klemme(x - el.offsetWidth / 2, links + 10, breite - el.offsetWidth - 10), y - el.offsetHeight / 2, bild.masse); });
  const frei = []; kauf.forEach((el, i) => { if (!bild.schild) return setze(el, 0, 0, 0); let [x, y] = werk.punkt(KAUF[i]); const b = el.offsetWidth, h = el.offsetHeight + 6; let l = x - b / 2; for (const [u, v, o, n] of frei) if (l < v + 6 && l + b > u - 6 && y > o && y - h < n) { if (x > (u + v) / 2 && v + 24 + b < breite) l = v + 8; else y = o - 2; } frei.push([l, l + b, y - h, y]); const a = stufe(l - links, 0, 16) * stufe(breite - l - b, 0, 16); el.classList.toggle('ist', jetzt === 'zukauf-' + el.dataset.kauf); setze(el, l, y - h, bild.schild * a); });
  if (jetzt === 'woche-5') { gradZahl.textContent = bild.grad; grade.style.setProperty('--warm', ((bild.grad - 20) / 70).toFixed(3)); }
}

function zeichnen(zeit) {
  bestellt = false; if (!wurzel.classList.contains('buehne-an')) return;
  const kante = werkEl.getBoundingClientRect(), ziel = klemme(-kante.top / einheit(), 0, ENDE), dt = Math.min(50, zeit - zuletzt); zuletzt = zeit;
  if (lauf < 0 || !maus.matches || Math.abs(ziel - lauf) > 2.5 || Math.abs(ziel - lauf) < 0.0008) lauf = ziel; else { lauf += (ziel - lauf) * (1 - Math.exp(-dt / 85)); bestelle(); }
  if (lauf === gezeigt || kante.bottom < 0) return; gezeigt = lauf; text(lauf);
  if (werk) { const b = bildBei(lauf, hochkant.matches ? 'hoch' : 'quer'); const hoch = hochkant.matches; if (hoch) platz(b.kamera, lauf);
    if (!hoch && !links && breite < hoehe * 1.55) b.kamera.fov = (Math.atan(Math.tan((b.kamera.fov * Math.PI) / 360) * ((1.55 * hoehe) / breite)) * 360) / Math.PI;   // fast quadratische Fenster: Szene bleibt so breit wie auf dem Laptop
    if (hoch || links) { const a = stufe(lauf, 7.9, 8.3) * (1 - stufe(lauf, 9.1, 9.4)) * (hoch ? klemme((1000 - hoehe) / 336) : 1); b.kamera.fov *= 1 + (hoch ? 0.34 : 0.42) * a; b.kamera.sy -= (hoch ? 0.09 : 0.14) * a; }   // Luft für fünf Schilder über der Wand
    werk.stelle(b); werk.zeichne(); zettel(lauf, b); messe(zeit); }
}
const bestelle = () => { if (!bestellt) { bestellt = true; requestAnimationFrame(zeichnen); } };
/* Hochkant steht der Text unten. Ist seine Tafel höher als gedacht (kurze Handys), rückt das Bild nach oben und wird kleiner. */
const TAFEL = 0.37; let tafeln = [], karte = { right: 0, top: 0 };
const messeTafeln = () => {
  const b0 = buehne.getBoundingClientRect(), k0 = akte.zuschnitt.querySelector('.akt__text').getBoundingClientRect(); karte = { right: k0.right - b0.left, top: k0.top - b0.top };   // Maße verschwinden, bevor sie unter die Textkarte geraten
  tafeln = AKTE.flatMap(([n, a, b], i) => {
    const f = n === 'einstieg' ? TAFEL : klemme(akte[n].querySelector('.akt__text').offsetHeight / hoehe, TAFEL, 0.6), r = Math.min(0.12, (b - a) / 3), p = [[a + r, f, f], [b - r, f, f]], dann = AKTE[i + 1]?.[1] ?? b;
    if (b > 8 && dann - b > 0.35) p.push([b + 0.14, f, 0.08], [dann - 0.14, f, 0.08]);   // ohne Tafel rückt die Szene in die Bildmitte
    return p;
  });
};
function platz(k, q) {
  let i = 0; while (i < tafeln.length - 1 && q > tafeln[i + 1][0]) i++;
  const [a, f, u] = tafeln[i], [b, g, v] = tafeln[Math.min(i + 1, tafeln.length - 1)], t = stufe(q, a, Math.max(b, a + 0.01)), w = f + (g - f) * t;
  k.sy += (u + (v - u) * t - TAFEL) * 0.9; k.fov = (Math.atan(Math.tan((k.fov * Math.PI) / 360) * ((1 - TAFEL) / (1 - w))) * 360) / Math.PI;
}
function groesse() { hoehe = buehne.clientHeight; breite = buehne.clientWidth; links = flach.matches ? breite * 0.41 : 0; werk?.groesse(); messeTafeln(); gezeigt = -1; bestelle(); }

/* Wird das Gerät zu langsam, sinkt die Auflösung statt der Bildrate */
let zeiten = [], voriges = 0, dichte = 1;
function messe(zeit) { const dt = zeit - voriges; voriges = zeit; if (dt > 100) return; zeiten.push(dt); if (zeiten.length < 45) return; const m = zeiten.sort((a, b) => a - b)[22]; zeiten = []; if (m > 21 && dichte > 0.62) { dichte *= 0.86; werk.groesse(dichte); } }

/* Zurück zur ruhigen Bildfolge, ohne dass der Leser seine Stelle verliert */
function ruhigeFassung() {
  if (!wurzel.classList.contains('buehne-an')) return;
  let ziel = 'einstieg'; for (const [n, a] of AKTE) if (lauf >= a) ziel = n; const unterwegs = lauf > 0.4 && werkEl.getBoundingClientRect().bottom > 0;
  werk = null; wurzel.classList.remove('buehne-an'); werkEl.classList.remove('werk--live'); if (unterwegs) akte[ziel].scrollIntoView({ block: 'start', behavior: 'instant' });
}

async function lade() {
  if (!leinwand.getContext('webgl2', { alpha: false, antialias: true, stencil: false, powerPreference: 'high-performance', failIfMajorPerformanceCaveat: true })) return ruhigeFassung();
  try {
    const { ladeWerk } = await import('./werk3d.js?v=6'), w = await ladeWerk(leinwand, { sparsam: !maus.matches }), B = w.meta.bauteile, finde = (f) => B.findIndex(f);
    index = { stueck: [0, 1, 2, 3, 4].map((n) => finde((t) => t.stueck === n)), lage: ['brett4', 'staender', 'dampfsperre', 'latten', 'innenseite'].map((n) => finde((t) => t.satz === 'planke' && t.name === n)), ober: w.meta.ober };
    const an = () => { werk = w; bildBei = regisseur(w); w.groesse(dichte); gezeigt = -1; zeichnen(performance.now()); werkEl.classList.add('werk--live'); };
    leinwand.addEventListener('webglcontextlost', (e) => { e.preventDefault(); ruhigeFassung(); });
    an(); if (new URLSearchParams(location.search).has('werk')) window.werk = w;
  } catch (f) { console.info('Die Werkhalle bleibt als Bildfolge:', f.message); ruhigeFassung(); }
}

if (wurzel.classList.contains('buehne-an')) {
  addEventListener('scroll', bestelle, { passive: true }); addEventListener('resize', groesse); ruhig.addEventListener('change', () => ruhig.matches && ruhigeFassung());
  takt.addEventListener('click', (e) => { const k = e.target.closest('button'); if (k) zu(k.dataset.zu); });
  document.addEventListener('click', (e) => { const a = e.target.closest('a[href^="#"]'), n = a?.hash.slice(1); if (n in mitte) { e.preventDefault(); zu(n, 'instant'); akte[n].querySelector('a')?.focus({ preventScroll: true }); } });
  groesse(); if (location.hash.slice(1) in mitte) requestAnimationFrame(() => zu(location.hash.slice(1), 'instant'));
  if (document.readyState === 'complete') lade(); else addEventListener('load', lade);
}

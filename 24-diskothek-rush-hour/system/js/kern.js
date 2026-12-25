/* Kleine Werkzeuge, die jede Seite braucht: Icons, Zahlen, Daten, Rückfrage, Hinweis, Tooltip, Speicher des Systems. */
import { START } from './daten.js';

export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const ruhig = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export const handy = () => matchMedia('(max-width: 899px)').matches;

const PFADE = {
  home: 'M3 11 12 4l9 7M5.5 9.500V20h13V9.500', cal: 'M4 6h16v14H4zM4 10.500h16M8 3.500v4M16 3.500v4', pic: 'M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M15.500 9h.1',
  tick: 'M3 7h18v3.500a1.800 1.800 0 0 0 0 3.500V17H3v-3a1.800 1.800 0 0 0 0-3.500zM14 7v10', bell: 'M6 16V11a6 6 0 0 1 12 0v5l1.500 2h-15zM10 21h4',
  heart: 'M12 20S4 15 4 9.300A4.300 4.300 0 0 1 12 7a4.300 4.300 0 0 1 8 2.300C20 15 12 20 12 20z', glass: 'M6 4h12l-1.500 16h-9zM6.600 10h10.800M14 4l3-3',
  menu: 'M4 7h16M4 12h16M4 17h16', chat: 'M4 5h16v11H10l-4 4v-4H4z', star: 'M12 3l2.700 5.800 6.300.8-4.600 4.400 1.200 6.300L12 17.200 6.400 20.300l1.200-6.300L3 9.600l6.300-.8z',
  x: 'M6 6l12 12M18 6 6 18', ok: 'M4 12.500l5 5L20 6.500', plus: 'M12 5v14M5 12h14', weg: 'M5 7h14M9.500 7V4.500h5V7M7 7l.8 12.500h8.400L17 7M10.500 10.500v5.500M13.500 10.500v5.500',
  pfeil: 'M4 12h15M13 6l6 6-6 6', links: 'M20 12H5M11 6l-6 6 6 6', auf: 'M6 9l6 6 6-6', mehr: 'M5 12h.1M12 12h.1M19 12h.1', bild: 'M12 16V5M8 9l4-4 4 4M5 14v6h14v-6',
  schloss: 'M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3', schild: 'M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6zM8.500 12l2.500 2.500 4.500-5', aus: 'M4 4l16 16M9.500 6.300A9.500 9.500 0 0 1 12 6c5 0 8 4.500 9 6-.5.8-1.500 2.200-3 3.500M6.500 8C4.700 9.300 3.500 11 3 12c1 1.500 4 6 9 6 1.300 0 2.500-.3 3.500-.8',
  neu: 'M4 12a8 8 0 1 0 2.600-5.900M4 4v5h5', play: 'M8 5l11 7-11 7z', raus: 'M13 5h6v6M19 5l-9 9M11 6H5v13h13v-6',
};
export const ic = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${PFADE[n]}"/></svg>`;

/* ---------- Zahlen und Daten ---------- */
export const zahl = n => Math.round(n).toLocaleString('de-DE');
export const euro = n => Number(n).toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';
const TAGE = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
const aus = iso => { const [j, m, t] = iso.split('-').map(Number); return new Date(j, m - 1, t); };
const zwei = n => String(n).padStart(2, '0');
export const alsIso = d => `${d.getFullYear()}-${zwei(d.getMonth() + 1)}-${zwei(d.getDate())}`;
export const heute = () => alsIso(new Date());
export const tag = iso => iso ? TAGE[aus(iso).getDay()] : '';
export const kurz = iso => iso ? `${zwei(aus(iso).getDate())}.${zwei(aus(iso).getMonth() + 1)}.` : '';
export const datum = iso => iso ? `${tag(iso)} ${kurz(iso)}` : 'ohne Datum';
export const uhr = ms => { const d = new Date(ms); return `${zwei(d.getHours())}:${zwei(d.getMinutes())}`; };
export const letzterSamstag = () => { const d = new Date(); d.setDate(d.getDate() - (d.getDay() + 1) % 7); return alsIso(d); };
export const samstag = () => { const d = new Date(); d.setDate(d.getDate() + (6 - d.getDay())); return alsIso(d); };
/* Montag der Woche, damit „eine Meldung pro Reihe und Woche“ zählbar ist */
export const woche = ms => { const d = new Date(ms); d.setDate(d.getDate() - (d.getDay() + 6) % 7); return alsIso(d); };
export const kennung = t => t.toLowerCase().replace(/[äöüß]/g, c => ({ ä: 'ae', ö: 'oe', ü: 'ue', ß: 'ss' }[c])).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 24) + '-' + Date.now().toString(36).slice(-5);

/* Pfade im Datenstand gelten ab Seitenwurzel, das System liegt eine Ebene tiefer */
export const bild = p => !p || /^(data:|blob:|https?:|img\/)/.test(p) ? p || '' : '../' + p;

/* ---------- Speicher des Systems (alles, was nicht auf App oder Webseite erscheint) ---------- */
const K = 'rh_system', hoerer = new Set();
const alles = () => { try { return JSON.parse(localStorage.getItem(K)) || {}; } catch { return {}; } };
export const sys = {
  lies: k => alles()[k] ?? structuredClone(START[k]),
  setze(k, v) { localStorage.setItem(K, JSON.stringify({ ...alles(), [k]: v })); hoerer.forEach(f => f()); },
  aendere(k, id, neu) { sys.setze(k, sys.lies(k).map(x => x.id === id ? { ...x, ...neu } : x)); },
  zurueck() { localStorage.removeItem(K); hoerer.forEach(f => f()); },
  bei: f => { hoerer.add(f); return () => hoerer.delete(f); },
};
addEventListener('storage', e => { if (e.key === K || e.key === 'rh_book') hoerer.forEach(f => f()); });
/* Alte Beispielpreise (mit Cocktail) durch die belegten ersetzen */
if (alles().getraenke?.some(g => g.id === 'cocktail')) try { const { getraenke, gaben, ...rest } = alles(); localStorage.setItem(K, JSON.stringify(rest)); } catch { /* privates Fenster */ }
/* Startwerte einmal ablegen, damit die App die Getränkepreise von Anfang an lesen kann */
if (!alles().getraenke || !alles().stupse) try { localStorage.setItem(K, JSON.stringify({ getraenke: START.getraenke, stupse: START.stupse, ...alles() })); } catch { /* privates Fenster: läuft mit Startwerten */ }

/* ---------- Hinweis unten, auf Wunsch mit „Rückgängig“ ---------- */
let hinweisZeit;
export function hinweis(text, zurueck) {
  const el = $('.hinweis');
  el.innerHTML = `<p>${esc(text)}</p>${zurueck ? '<button type="button">Rückgängig</button>' : ''}`;
  el.classList.add('ist-da');
  const zu = () => el.classList.remove('ist-da');
  if (zurueck) $('button', el).onclick = () => { zurueck(); zu(); };
  clearTimeout(hinweisZeit);
  hinweisZeit = setTimeout(zu, zurueck ? 7000 : 3600);
}

/* ---------- Rückfrage im Programm, gibt bei „Nein“ null zurück ---------- */
export function frage({ titel, text, ja, nein = 'Abbrechen', feld = '' }) {
  const d = $('.frage');
  d.innerHTML = `<form method="dialog"><h2 id="frage-t">${esc(titel)}</h2><p>${esc(text)}</p>${feld}<div class="frage__knopf"><button class="k" value="nein" formnovalidate>${esc(nein)}</button><button class="k k--rot" value="ja">${esc(ja)}</button></div></form>`;
  d.returnValue = '';
  d.showModal();
  $('.k', d).focus();
  return new Promise(fertig => d.addEventListener('close', () => fertig(d.returnValue === 'ja' ? Object.fromEntries(new FormData($('form', d))) : null), { once: true }));
}

/* ---------- Tooltip: jedes Element mit data-tipp, bei Maus, Fokus und Antippen ---------- */
const tipp = $('#tipp');
export function tippZeigen(html, x, y) {
  tipp.innerHTML = html;
  tipp.hidden = false;
  const b = tipp.offsetWidth, h = tipp.offsetHeight;
  tipp.style.left = Math.max(8, Math.min(innerWidth - b - 8, x - b / 2)) + 'px';
  tipp.style.top = (y - h - 10 < 8 ? y + 18 : y - h - 10) + 'px';
}
export const tippWeg = () => { tipp.hidden = true; };
const tippAn = e => {
  const el = e.target.closest?.('[data-tipp]') || (e.type === 'focusin' && e.target.querySelector?.('[data-tipp]'));
  if (!el) return tippWeg();
  const m = $('[data-marke]', el) || el, r = m.getBoundingClientRect();
  tippZeigen(el.dataset.tipp.split('|').map((z, i) => i ? `<span>${esc(z)}</span>` : `<b>${esc(z)}</b>`).join(''), r.left + r.width / 2, r.top);
};
addEventListener('pointerover', tippAn);
addEventListener('focusin', e => { if (e.target.matches?.(':focus-visible')) tippAn(e); });
addEventListener('focusout', tippWeg);
addEventListener('scroll', tippWeg, true);
addEventListener('keydown', e => { if (e.key === 'Escape') tippWeg(); });

/* ---------- Zahlen laufen beim Öffnen hoch ---------- */
export function hochzaehlen(wurzel) {
  const ziele = $$('[data-zahl]', wurzel);
  if (ruhig() || document.hidden) return;
  const start = performance.now(), dauer = 700;
  const schritt = t => {
    const p = Math.min(1, (t - start) / dauer), k = 1 - (1 - p) ** 4;
    ziele.forEach(el => { if (el.isConnected) el.textContent = zahl(el.dataset.zahl * k); });
    if (p < 1) requestAnimationFrame(schritt);
  };
  ziele.forEach(el => { el.textContent = '0'; });
  requestAnimationFrame(schritt);
}

/* ---------- Foto vom Gerät: verkleinern und als Data-URL ablegen ---------- */
export async function bildLesen(datei, max = 900) {
  if (!datei.type.startsWith('image/')) throw new Error('Das ist kein Bild. Bitte JPG, PNG oder WebP nehmen.');
  let b;
  try { b = await createImageBitmap(datei, { imageOrientation: 'from-image' }); } catch { throw new Error('Dieses Bild lässt sich nicht öffnen. Bitte JPG, PNG oder WebP nehmen.'); }
  const f = Math.min(1, max / Math.max(b.width, b.height)), c = document.createElement('canvas');
  c.width = Math.round(b.width * f); c.height = Math.round(b.height * f);
  const x = c.getContext('2d');
  x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height);
  x.imageSmoothingQuality = 'high'; x.drawImage(b, 0, 0, c.width, c.height);
  b.close();
  return c.toDataURL('image/jpeg', .8);
}

/* Schreiben mit Fangnetz: der Browser fasst rund 5 MB */
export function sicher(tun) {
  try { tun(); return true; } catch (f) {
    hinweis(f.name === 'QuotaExceededError' ? 'Speicher der Vorschau ist voll. Lösch ein paar Fotos und versuch es noch mal.' : 'Das hat nicht geklappt. Versuch es noch mal.');
    return false;
  }
}

export const schalter = (name, text, an, zusatz = '') => `<label class="schalter"><input type="checkbox" role="switch" name="${name}" ${an ? 'checked' : ''} ${zusatz}><i></i><span>${text}</span></label>`;
export const wo = x => `<span class="wo" aria-label="Erscheint: ${[x.web && 'Webseite', x.app && 'App'].filter(Boolean).join(' und ') || 'nirgends'}"><i class="${x.web ? 'an' : ''}" title="Webseite">${ic('menu')}</i><i class="${x.app ? 'an' : ''}" title="App">${ic('chat')}</i></span>`;

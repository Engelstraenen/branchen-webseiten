// Rahmen um die Szene: entscheidet über Tag und Nacht, füllt Kennzahlen, Verlauf und die Anzeige „Geschlossen“
import { start } from './start.js';
import { amTag, GANZE_NACHT, lage, neuLesen, rest, stand, tagLang, uhrzeit } from './betrieb.js';
const $ = (s, w = document) => w.querySelector(s), $$ = (s, w = document) => [...w.querySelectorAll(s)], wurzel = document.documentElement;
const setz = (s, v) => { for (const e of $$(s)) if (e.textContent !== String(v)) e.textContent = v; }, tausend = (n) => n.toLocaleString('de-DE');
const f = new URLSearchParams(location.search); if (f.has('roh')) wurzel.dataset.roh = '1';
const TEXT = { rein: ['Einlass', 'Gast eingelassen'], ab: ['Tür', 'Freundlich abgewiesen'], bus: ['Partybus', 'Hält, Gäste steigen aus'], taxi: ['Taxi', 'Neue Gäste am Eingang'] };
const VORSCHAU = { minuten: 90, uhr: 30 * 60 }; // zeigt 00:30, anderthalb Stunden nach Einlass

let api = null, vorschau = f.get('nacht') === '1', dach = f.get('offen') === '1', jetzt = Date.now(), plan = lage(jetzt), gilt = null, beginn = 0;
const schluessel = () => (vorschau ? 'vorschau' : plan.offen ? plan.offen.id : 'zu');
const minuten = () => (vorschau ? VORSCHAU.minuten + (api ? (api.verkehr.zeit - beginn) / 60 : 0) : plan.offen ? (jetzt - plan.offen.von) / 6e4 : 0);
const dauer = () => (vorschau || !plan.offen ? 360 : (plan.offen.bis - plan.offen.von) / 6e4), soll = () => stand(minuten(), dauer());
const nachtstart = () => { const s = soll(); return { rein: s.rein, ab: s.ab, gegangen: s.gegangen, menge: Math.round(34 * s.andrang * Math.min(1, minuten() / 3)) }; };
const alsUhr = (s) => [s / 3600 % 24, s / 60 % 60, s % 60].map((v) => String(Math.floor(v)).padStart(2, '0')).join(':');
const uhrVon = (simzeit) => (vorschau ? alsUhr(VORSCHAU.uhr + simzeit - beginn) : uhrzeit(jetzt - (api.verkehr.zeit - simzeit) * 1000));

function verlauf() {
  const zusammen = []; for (const m of api.verkehr.meldungen) { m.uhr ||= uhrVon(m.zeit); const v = zusammen[zusammen.length - 1]; if (v && v.text === m.text && m.text === 'rein' && v.n < 6) v.n++; else zusammen.push({ ...m, n: 1 }); }
  $('.verlauf ol').replaceChildren(...zusammen.slice(0, 5).map((m) => { const e = document.createElement('li'); e.className = m.text; const [a, b] = TEXT[m.text]; e.innerHTML = '<time></time><b></b><span></span>'; $('time', e).textContent = m.uhr; $('b', e).textContent = a; $('span', e).textContent = m.text === 'rein' && m.n > 1 ? m.n + ' Gäste eingelassen' : b; return e; }));
}
// Leiste und Schild zeigen denselben Zählstand; ohne laufendes Bild zählt die Leiste allein weiter
let gezaehlt = null, standZeit = 0; const zahlen = () => gezaehlt && performance.now() - standZeit < 900 ? gezaehlt : api.stats;
function anzeigen() {
  const uhr = vorschau ? alsUhr(VORSCHAU.uhr + (api ? api.verkehr.zeit - beginn : 0)) : uhrzeit(jetzt);
  // Kopfzeile: immer Datum und echte Uhrzeit. Vorschau-Uhr nur im roten Band
  setz('.stand .lang', tagLang(jetzt)); setz('.stand .kurz', amTag(jetzt)); setz('.stand b', uhrzeit(jetzt).slice(0, 5)); setz('.vorschau p span', uhr.slice(0, 5)); setz('.verlauf h2 time', vorschau || !eingebettet ? '' : `${amTag(jetzt)}, ${uhr.slice(0, 5)}`);
  if (gilt !== 'zu') {
    const w = soll(), s = api && api.verkehr.an ? zahlen() : { drin: w.rein - w.gegangen, wartend: 11 /* so viele stehen auf dem Standbild */, rein: w.rein, abgewiesen: w.ab, unterwegs: 2, quote: w.rein / Math.max(1, w.rein + w.ab) };
    for (const [k, v] of Object.entries({ drin: s.drin, wartend: s.wartend, rein: s.rein, abgewiesen: s.abgewiesen, busse: s.unterwegs })) setz(`[data-zahl=${k}]`, tausend(v));
    setz('[data-zahl=quote]', s.rein ? Math.round(s.quote * 100) + ' % Einlass' : ''); if (api) verlauf(); return;
  }
  const n = plan.naechste, l = plan.letzte; setz('.zu__jetzt h3', eingebettet ? `${amTag(jetzt)}, ${uhr.slice(0, 5)}` : l ? `Seit ${amTag(l.bis)}, ${uhrzeit(l.bis).slice(0, 5)}` : 'Heute');
  setz('.zu__naechste b', n ? n.name : 'Noch kein Termin'); setz('.zu__naechste span', n ? `${amTag(n.von)}, Einlass ${n.einlass}` : 'Neue Nächte kommen aus dem Kalender'); $('.zu__rest').hidden = !n; if (n) setz('.zu__rest b', rest(n.von - jetzt));
  $('.zu__letzte').hidden = !l; if (l) { setz('.zu__letzte h3', `Letzte Nacht, ${amTag(l.von)}`); setz('[data-letzte=rein]', tausend(GANZE_NACHT.rein)); setz('[data-letzte=ab]', tausend(GANZE_NACHT.abgewiesen)); setz('[data-letzte=hoechst]', tausend(GANZE_NACHT.hoechst)); }
}
function rahmen() { wurzel.dataset.betrieb = gilt === 'zu' ? 'tag' : 'nacht'; wurzel.toggleAttribute('data-vorschau', vorschau); setz('.verlauf h2 span', vorschau ? 'Verlauf der Vorschau' : 'Live'); standbild(); fuss(); }

// Ohne laufendes 3D (lädt noch, Kontext verloren, kein WebGL) steht hinter der Bedienung das passende Standbild
let laeuft = false;
function standbild() { if (laeuft) return; wurzel.dataset.licht = wurzel.dataset.betrieb; wurzel.dataset.bild = wurzel.dataset.betrieb + (dach ? '-auf' : ''); wurzel.toggleAttribute('data-dach-auf', dach); }
function zeigt3d(an) { laeuft = an; standbild(); wurzel.classList.toggle('bereit', an); wurzel.classList.toggle('ohne3d', !an); }

// Jede halbe Sekunde: Ist gerade Nacht? Beim Wechsel dreht das Licht in sechs Sekunden
function takt() {
  jetzt = Date.now(); plan = lage(jetzt); const neu = schluessel();
  if (neu !== gilt) {
    const vor = gilt; gilt = neu; rahmen();
    if (api) { const V = api.verkehr; beginn = V.zeit; gezaehlt = null; if (neu === 'zu') { V.grenze = null; V.schliesse(); } else { const frisch = !vorschau && vor === 'zu' && jetzt - plan.offen.von < 3e4; V.beginne(frisch ? {} : nachtstart()); V.grenze = vorschau ? null : () => soll().rein; } api.zustand({ nacht: neu !== 'zu' }); }
  }
  if (api && gilt !== 'zu') { const s = soll(), V = api.verkehr; V.andrang = s.andrang; V.basis.gegangen = s.gegangen; if (!vorschau && s.rein - V.stats.rein > 25) { V.basis.ab += Math.max(0, s.ab - V.stats.abgewiesen); V.basis.rein += s.rein - V.stats.rein; } }
  anzeigen();
}
// Höhe der unteren Leiste weitergeben, damit die Knöpfe auf dem Handy direkt darüber sitzen
function fuss() { const e = $$('[data-fuss]').find((x) => x.getClientRects().length); if (e) wurzel.style.setProperty('--fuss', Math.round(e.offsetHeight) + 'px'); }

// Im Verwaltungsprogramm (iframe) fehlt die Kopfzeile: Bildmitte um die halbe Kopfhöhe nach oben
const eingebettet = wurzel.classList.contains('im-rahmen');
const rand = () => { const b = innerWidth, h = innerHeight, kopf = eingebettet ? (h > b ? 54 : h <= 500 ? 24 : 31) / h : 0; if (b > h && b > 900) api.versatz(gilt === 'zu' ? 0 : 0.055, kopf); else api.versatz(0, (b < h ? 0.03 : 0) + kopf); };

function dachKnopf() { const k = $('.dach'); k.setAttribute('aria-pressed', dach); $('span', k).textContent = dach ? 'Dach zu' : 'Dach auf'; standbild(); }
const warte = (ms) => new Promise((f) => setTimeout(f, ms));
// Zwei Anläufe: Ist die Grafikkarte gerade belegt, klappt es oft kurz darauf mit einer frischen Leinwand in der leichten Stufe
async function szene(o) {
  for (let i = 0; ; i++) {
    try { return await start($('#buehne'), i ? { ...o, stufe: 'leicht' } : o); }
    catch (e) { console.warn('3D nicht verfügbar:', e.message); $('.schilder').replaceChildren(); if (i) return null; const alt = $('#buehne'); alt.replaceWith(alt.cloneNode()); await warte(1500); }
  }
}
(async () => {
  if (window.RHCMS) window.RHCMS.bei(() => { neuLesen(); takt(); });
  gilt = schluessel(); rahmen(); dachKnopf(); anzeigen(); new ResizeObserver(fuss).observe($('.zu')); new ResizeObserver(fuss).observe($('.werte')); setInterval(takt, 500);
  $('[data-vorschau-an]').addEventListener('click', () => { vorschau = true; takt(); $('[data-vorschau-aus]').focus({ preventScroll: true }); }); $('[data-vorschau-aus]').addEventListener('click', () => { vorschau = false; takt(); $('[data-vorschau-an]').focus({ preventScroll: true }); });
  for (const b of $$('.reiter button')) b.addEventListener('click', () => { for (const a of $$('.reiter button')) a.removeAttribute('aria-current'); b.setAttribute('aria-current', 'page'); dispatchEvent(new CustomEvent('rh3d:reiter', { detail: b.textContent })); });
  $('.dach').addEventListener('click', () => { dach = !dach; dachKnopf(); if (api) api.zustand({ offen: dach }); });
  const nacht = gilt !== 'zu', a = await szene({ schilder: $('.schilder'), nacht, offen: dach, nachtstart: nacht ? nachtstart() : null, halt: f.has('halt'), vorlauf: Number(f.get('vorlauf') || 9), ruhig: matchMedia('(prefers-reduced-motion: reduce)').matches, dichte: Number(f.get('dichte')) || undefined, stufe: f.get('stufe') || undefined });
  if (!a) return zeigt3d(false);
  api = a; api.an('bild', zeigt3d); api.an('stand', (s) => { gezaehlt = s; standZeit = performance.now(); anzeigen(); }); if (nacht && !vorschau) api.verkehr.grenze = () => soll().rein; rand(); addEventListener('resize', rand); if (api.aktuell.offen !== dach) api.zustand({ offen: dach }, 0.01); takt();
    for (const b of $$('[data-zoom]')) b.addEventListener('click', () => { b.dataset.zoom === '0' ? api.fokus(null) : api.zoom(b.dataset.zoom === '+' ? 0.78 : 1.28); });
  zeigt3d(true);
})();

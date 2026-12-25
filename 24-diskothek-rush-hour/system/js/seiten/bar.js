/* Getränke + Tische: Preise der fünf Stufen, ausgegebene Getränke, Tischanfragen. */
import { $, esc, ic, sys, zahl, euro, datum, uhr, hinweis, frage, hochzaehlen } from '../kern.js';
import { reiter } from './inhalte.js';

const R = [['bar', 'Getränke'], ['bar/tische', 'Tische']];
const GST = { offen: ['offen', ''], abgeholt: ['abgeholt', 'gut'], zurueck: ['Geld zurück', 'aus'] };
const TST = { neu: ['neu', 'rot'], bestaetigt: ['bestätigt', 'gut'], storniert: ['storniert', 'aus'] };
const marke = ([t, f]) => `<span class="marke ${f ? 'marke--' + f : ''}">${t}</span>`;

/* Getränke, die in der App auf diesem Gerät ausgegeben wurden */
function gaben() {
  const da = sys.lies('gaben'), bekannt = new Set(da.map(g => g.id)), preise = sys.lies('getraenke');
  const live = RHCMS.log().filter(l => l.typ === 'getraenk' && !bekannt.has('log-' + l.zeit)).map(l => {
    const g = preise.find(p => [l.id, l.g, l.getraenk, l.t, l.was].some(w => w && (w === p.id || w === p.t)));
    return { id: 'log-' + l.zeit, zeit: uhr(l.zeit), von: l.von || 'Du', vonF: '', an: l.an || l.fuer || l.name || 'Gast', anF: '', t: g?.t || l.was || l.t || 'Getränk', eur: Number(l.eur ?? l.preis ?? g?.eur ?? 0), st: 'offen', ort: 'gerade in der App verschickt' };
  });
  return [...live, ...da];
}

export function getraenke(el) {
  let filter = 'alle';
  el.innerHTML = `${reiter('bar', R)}<div class="bar"><section class="kasten bar__preise"><h2>Was es kostet</h2><ul class="preise"></ul><p class="klein">Unter jedem Getränk steht, woher der Preis kommt. Trag hier die aktuelle Karte ein, die App übernimmt sie sofort.</p><h2 class="bar__st">Stupse nachkaufen</h2><ul class="preise preise--st"></ul><p class="klein">Ein Stups am Tag ist für jeden frei. Wer mehr will, kauft ein Paket. Die Paketpreise mit Stern sind ein Vorschlag.</p></section>
    <div class="bar__stapel"><ul class="summen"></ul><section class="kasten"><div class="kasten__kopf"><h2>Verschickte Cheers</h2><div class="reiter reiter--k" role="group" aria-label="Filter"></div></div><ul class="tafel tafel--g"></ul><p class="klein">30 Tage nicht abgeholt oder abgelehnt: Das Geld geht zurück.</p></section></div></div>`;

  const zeigePreise = () => {
    $('.preise--st', el).innerHTML = sys.lies('stupse').map(g => `<li><span class="preise__n"><b>${g.n} Stupse</b></span><label class="preise__ein"><input class="ein" type="text" inputmode="decimal" value="${g.eur.toFixed(2).replace('.', ',')}" data-paket="${g.id}" aria-label="Preis für ${g.n} Stupse in Euro"><span>€*</span></label><label class="schalter schalter--solo"><input type="checkbox" role="switch" ${g.an ? 'checked' : ''} data-pan="${g.id}" aria-label="${g.n} Stupse in der App anbieten"><i></i></label></li>`).join('');
    $('.preise', el).innerHTML = sys.lies('getraenke').map((g, i) => `<li><span class="preise__n"><b>${esc(g.t)}</b><small>${esc(g.q || 'Stufe ' + (i + 1))}</small></span>${g.fest
      ? `<span class="preise__fest">${euro(g.eur)}${ic('schloss')}<span>steht fest</span></span>`
      : `<label class="preise__ein"><input class="ein" type="text" inputmode="decimal" value="${g.eur.toFixed(2).replace('.', ',')}" data-preis="${g.id}" aria-label="Preis ${esc(g.t)} in Euro"><span>€</span></label><label class="schalter schalter--solo"><input type="checkbox" role="switch" ${g.an ? 'checked' : ''} data-an="${g.id}" aria-label="${esc(g.t)} in der App anbieten"><i></i></label>`}</li>`).join('');
  };
  function zeige() {
    const l = gaben(), sum = st => l.filter(g => g.st === st), s = x => x.reduce((a, g) => a + g.eur, 0);
    $('.summen', el).innerHTML = [['offen', 'warten an der Bar'], ['abgeholt', 'abgeholt'], ['zurueck', 'zurückgezahlt']].map(([st, t]) => `<li><b data-zahl="${sum(st).length}">${sum(st).length}</b><span>${t}</span><em>${euro(s(sum(st)))}</em></li>`).join('');
    $('.reiter--k', el).innerHTML = [['alle', 'Alle'], ['offen', 'Offen'], ['abgeholt', 'Abgeholt'], ['zurueck', 'Zurück']].map(([w, t]) => `<button type="button" data-filter="${w}" aria-pressed="${w === filter}">${t}</button>`).join('');
    const sicht = l.filter(g => filter === 'alle' || g.st === filter), kopf = (f, n) => f ? `<img src="img/f-${f}.webp" alt="">` : `<i class="initial">${esc(n[0])}</i>`;
    $('.tafel', el).innerHTML = sicht.length ? sicht.map(g => `<li><span class="t-zeit">${esc(g.zeit)}</span><span class="t-paar">${kopf(g.vonF, g.von)}${kopf(g.anF, g.an)}</span><span class="t-wer"><b>${esc(g.von)} an ${esc(g.an)}</b><small>${esc(g.ort)}</small></span><span class="t-was"><b>${esc(g.t)}</b><small>${euro(g.eur)}</small></span>${marke(GST[g.st])}<span class="t-tat">${g.st === 'offen' ? `<button type="button" class="k k--klein" data-g="abgeholt" data-id="${esc(g.id)}">Abgeholt</button><button type="button" class="k k--klein" data-g="zurueck" data-id="${esc(g.id)}">Geld zurück</button>` : ''}</span></li>`).join('')
      : `<li class="leer">${ic('glass')}<p><b>Nichts dabei</b><span>In dieser Ansicht liegt gerade kein Cheers.</span></p></li>`;
  }
  const setzen = (id, st) => { const l = sys.lies('gaben'), g = gaben().find(x => x.id === id); if (!l.some(x => x.id === id)) l.unshift(g); sys.setze('gaben', l.map(x => x.id === id ? { ...x, st } : x)); return g; };

  el.addEventListener('click', async e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.filter) { filter = b.dataset.filter; zeige(); $(`[data-filter="${filter}"]`, el).focus(); return; }
    if (!b.dataset.g) return;
    const { id, g: st } = b.dataset, g = gaben().find(x => x.id === id);
    if (st === 'zurueck' && !await frage({ titel: 'Geld zurückzahlen?', text: `${g.von} bekommt ${euro(g.eur)} für ${g.t} zurück. Der Code von ${g.an} gilt dann nicht mehr.`, ja: 'Zurückzahlen' })) return;
    setzen(id, st);
    hinweis(st === 'zurueck' ? `${euro(g.eur)} gehen zurück an ${g.von}.` : `${g.t} ist abgeholt.`, () => setzen(id, 'offen'));
  });
  el.addEventListener('change', e => {
    const { preis, an, paket, pan } = e.target.dataset;
    if (pan) { sys.aendere('stupse', pan, { an: e.target.checked }); hinweis(`Paket ist in der App ${e.target.checked ? 'wieder zu haben' : 'ausgeschaltet'}.`); }
    if (paket) {
      const w = parseFloat(e.target.value.replace(',', '.')), g = sys.lies('stupse').find(x => x.id === paket);
      if (!(w >= .5 && w <= 100)) { e.target.value = g.eur.toFixed(2).replace('.', ','); return hinweis('Bitte einen Preis zwischen 0,50 und 100 Euro eintragen.'); }
      sys.aendere('stupse', paket, { eur: w }); hinweis(`${g.n} Stupse kosten jetzt ${euro(w)}.`);
    }
    if (an) { sys.aendere('getraenke', an, { an: e.target.checked }); const g = sys.lies('getraenke').find(x => x.id === an); hinweis(`${g.t} ist in der App ${g.an ? 'wieder zu haben' : 'ausgeschaltet'}.`); }
    if (preis) {
      const w = parseFloat(e.target.value.replace(',', '.')), g = sys.lies('getraenke').find(x => x.id === preis);
      if (!(w >= 1 && w <= 200)) { e.target.value = g.eur.toFixed(2).replace('.', ','); return hinweis('Bitte einen Preis zwischen 1 und 200 Euro eintragen.'); }
      e.target.value = w.toFixed(2).replace('.', ',');
      sys.aendere('getraenke', preis, { eur: w }); hinweis(`${g.t} kostet jetzt ${euro(w)}.`);
    }
  });
  zeigePreise(); zeige(); hochzaehlen(el);
  return { neu() { if (!el.contains(document.activeElement) || !document.activeElement.matches('.preise *')) zeigePreise(); zeige(); } };
}

/* Tischanfragen aus der App auf diesem Gerät: rh_book, die App zeigt den neuen Stand unter „Deine Anfragen“ */
const buch = () => { try { return JSON.parse(localStorage.getItem('rh_book')) || []; } catch { return []; } };
const ausApp = () => buch().map((b, i) => ({ id: 'app-' + i, name: 'Dieses Gerät', tisch: b.t, frei: b.s, st: /best/i.test(b.st) ? 'bestaetigt' : /storn/i.test(b.st) ? 'storniert' : 'neu', eur: 0, vk: false, wunsch: '' }));

export function tische(el) {
  let filter = 'neu';
  el.innerHTML = `${reiter('bar/tische', R)}<div class="bar"><section class="kasten bar__regeln"><h2>So läuft eine Anfrage</h2><ol class="ablauf"><li><b>Prüfen</b>Ihr seht jede Anfrage und könnt sie ablehnen.</li><li><b>Bestätigen</b>Der Gast bekommt die Zusage aufs Handy. Die Gruppe kommt zusammen.</li><li><b>An der Tür</b>Eine Zusage ist keine Garantie für den Einlass. Hausrecht haben die Türsteher.</li><li><b>Storno</b>Wer in Vorkasse war und nicht reinkommt, bekommt sein Geld zurück.</li></ol></section>
    <section class="kasten"><div class="kasten__kopf"><h2>Tischanfragen</h2><div class="reiter reiter--k" role="group" aria-label="Filter"></div></div><ul class="tafel tafel--t"></ul></section></div>`;
  const alle = () => [...ausApp(), ...sys.lies('tische')];
  function zeige() {
    const l = alle();
    $('.reiter--k', el).innerHTML = [['neu', 'Neu'], ['bestaetigt', 'Bestätigt'], ['storniert', 'Storniert'], ['alle', 'Alle']].map(([w, t]) => `<button type="button" data-filter="${w}" aria-pressed="${w === filter}">${t}<em>${w === 'alle' ? l.length : l.filter(x => x.st === w).length}</em></button>`).join('');
    const sicht = l.filter(t => filter === 'alle' || t.st === filter);
    $('.tafel', el).innerHTML = sicht.length ? sicht.map(t => `<li><span class="t-zeit">${t.iso ? datum(t.iso) : 'App'}</span><span class="t-wer"><b>${esc(t.name)}</b><small>${t.frei ? esc(t.frei) : `${t.p} Personen${t.wunsch ? ' · ' + esc(t.wunsch) : ''}`}</small></span><span class="t-was"><b>${esc(t.tisch)}</b><small>${t.halle ? `${esc(t.halle)} · ab ${zahl(t.eur)} €` : 'von diesem Gerät'}${t.grund ? ' · ' + esc(t.grund) : t.vk ? ' · Vorkasse bezahlt' : ''}</small></span>${marke(TST[t.st])}<span class="t-tat">${t.st === 'neu' ? `<button type="button" class="k k--klein k--ink" data-t="bestaetigt" data-id="${t.id}">Bestätigen</button>` : ''}${t.st !== 'storniert' ? `<button type="button" class="k k--klein" data-t="storniert" data-id="${t.id}">Stornieren</button>` : ''}</span></li>`).join('')
      : `<li class="leer">${ic('ok')}<p><b>${filter === 'neu' ? 'Alle Anfragen sind beantwortet' : 'Nichts dabei'}</b><span>${filter === 'neu' ? 'Neue kommen automatisch dazu.' : 'In dieser Ansicht liegt gerade kein Tisch.'}</span></p></li>`;
  }
  function setzen(t, st, grund) {
    if (t.id.startsWith('app-')) { const b = buch(); b[+t.id.slice(4)].st = { neu: 'Angefragt', bestaetigt: 'Bestätigt', storniert: 'Storniert' }[st]; localStorage.setItem('rh_book', JSON.stringify(b)); zeige(); }
    else sys.aendere('tische', t.id, { st, grund });
  }
  el.addEventListener('click', async e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.filter) { filter = b.dataset.filter; zeige(); $(`[data-filter="${filter}"]`, el).focus(); return; }
    if (!b.dataset.t) return;
    const t = alle().find(x => x.id === b.dataset.id), st = b.dataset.t, alt = [t.st, t.grund];
    let grund;
    if (st === 'storniert') {
      const a = await frage({ titel: `${t.tisch} stornieren?`, text: t.vk ? `${zahl(t.eur)} € gehen sofort zurück an ${t.name.replace(/\.$/, '')}. Der Tisch ist wieder frei.` : 'Es wurde nichts vorab bezahlt. Der Tisch ist wieder frei.', ja: 'Stornieren', nein: 'Tisch behalten',
        feld: '<label class="feld"><span class="feld__name">Grund (nur intern)</span><select class="ein" name="grund"><option>Tisch doppelt vergeben</option><option>Gruppe abgesagt</option><option>Hausverbot</option><option>Halle bleibt zu</option></select></label><p class="klein">Name, Herkunft und Geschlecht sind nie ein Grund.</p>' });
      if (!a) return;
      grund = a.grund;
    }
    setzen(t, st, grund);
    hinweis(st === 'bestaetigt' ? `${t.tisch} ist bestätigt. ${t.name} bekommt eine Nachricht.` : t.vk ? `Storniert. ${zahl(t.eur)} € gehen zurück an ${t.name.replace(/\.$/, '')}.` : 'Storniert. Der Tisch ist wieder frei.', () => setzen(t, ...alt));
  });
  zeige();
  return { neu: zeige };
}

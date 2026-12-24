/* Spotted: gemeldete Profile und Kommentare prüfen, Haken vergeben. Links die Warteschlange, rechts der Fall. */
import { $, esc, ic, sys, hinweis, frage, uhr } from '../kern.js';

const ARTEN = [['alle', 'Alle'], ['profil', 'Profile'], ['kommentar', 'Kommentare'], ['verifizierung', 'Haken'], ['fertig', 'Erledigt']];
const ARTNAME = { profil: 'Profil', kommentar: 'Kommentar', verifizierung: 'Verifizierung' };
const TATEN = {
  profil: [['frei', 'Freigeben', 'ok', 'Alles in Ordnung, das Profil bleibt sichtbar.'], ['aus', 'Ausblenden', 'aus', 'Niemand sieht es mehr, bis der Gast es ändert.'], ['sperre', 'Konto sperren', 'x', 'Kein Zugang mehr. Handynummer und Ausweis werden bei einer Neuanmeldung erkannt.']],
  kommentar: [['frei', 'Freigeben', 'ok', 'Der Kommentar bleibt stehen.'], ['aus', 'Ausblenden', 'aus', 'Der Kommentar verschwindet, der Gast erfährt den Grund.'], ['sperre', 'Konto sperren', 'x', 'Kommentar weg, Konto zu.']],
  verifizierung: [['frei', 'Haken geben', 'schild', 'Das Profil bekommt den Haken, alle sehen ihn.'], ['aus', 'Neues Foto anfordern', 'pic', 'Der Gast bekommt eine Nachricht und schickt ein neues Selfie.']],
};
const FERTIG = { frei: ['freigegeben', 'ok'], aus: ['ausgeblendet', 'aus'], sperre: ['gesperrt', 'x'] };
const FERTIGV = { frei: ['Haken vergeben', 'schild'], aus: ['neues Foto angefordert', 'pic'] };

/* Kommentare aus der App auf diesem Gerät kommen als echte Fälle dazu */
function faelle() {
  const da = sys.lies('faelle'), bekannt = new Set(da.map(f => f.id));
  /* Den Wortlaut merkt sich die App beim Foto. Das Protokoll läuft von neu nach alt, die Kommentare von alt nach neu. */
  const eigene = {};
  const worte = id => { try { eigene[id] ??= JSON.parse(localStorage.getItem('rh_fo_k_' + id) || '[]').filter(k => k.w === 'ich').map(k => k.t); return eigene[id].pop(); } catch { return ''; } };
  const live = RHCMS.log().filter(l => l.typ === 'kommentar' && !bekannt.has('log-' + l.zeit)).slice(0, 12).map(l => ({ id: 'log-' + l.zeit, art: 'kommentar', name: l.von || l.name || 'Gast', bild: '', gesicht: '', grund: 'Neu geschrieben', von: 0, zeit: uhr(l.zeit) + ' Uhr', text: l.text || worte(l.foto) || 'Kommentar unter einem Foto', seit: 'gerade in der App auf diesem Gerät', st: 'offen', live: true }));
  return [...live, ...da];
}
const kopf = f => f.gesicht ? `<img src="img/${f.gesicht}.webp" alt="">` : `<i class="initial">${esc(f.name[0])}</i>`;

export function spotted(el) {
  let art = 'alle', an = null, modus = 'liste';
  const passt = f => art === 'fertig' ? f.st !== 'offen' : f.st === 'offen' && (art === 'alle' || f.art === art);
  el.innerHTML = `<div class="reiter reiter--k" role="group" aria-label="Filter"></div><div class="pruef" data-modus="liste"><section class="kasten pruef__liste"><h2>Zu prüfen</h2><ul class="posten"></ul></section><section class="kasten pruef__fall" aria-live="polite"></section></div>`;
  const huelle = $('.pruef', el);

  function zeige() {
    const l = faelle(), sicht = l.filter(passt);
    if (!sicht.some(f => f.id === an)) an = sicht[0]?.id ?? null;
    $('.reiter', el).innerHTML = ARTEN.map(([w, t]) => { const n = l.filter(f => w === 'fertig' ? f.st !== 'offen' : f.st === 'offen' && (w === 'alle' || f.art === w)).length; return `<button type="button" data-art="${w}" aria-pressed="${w === art}">${t}<em>${n}</em></button>`; }).join('');
    $('.pruef__liste h2', el).textContent = art === 'fertig' ? 'Erledigt' : 'Zu prüfen';
    $('.posten', el).innerHTML = sicht.length ? sicht.map(f => { const z = (f.art === 'verifizierung' ? FERTIGV : FERTIG)[f.st]; return `<li class="${f.id === an ? 'ist-an' : ''}"><button type="button" class="posten__auf" data-fall="${esc(f.id)}" ${f.id === an ? 'aria-current="true"' : ''}><span class="post post--kopf">${kopf(f)}<span><small>${ARTNAME[f.art]} · ${esc(f.zeit)}</small><b>${esc(f.name)}${f.alter ? ', ' + f.alter : ''}</b><em>${z ? z[0] : esc(f.grund)}</em></span></span></button></li>`; }).join('')
      : `<li class="leer">${ic('ok')}<p><b>${art === 'fertig' ? 'Noch nichts entschieden' : 'Alles geprüft'}</b><span>${art === 'fertig' ? 'Entschiedene Fälle stehen hier und lassen sich zurückholen.' : 'Neue Meldungen erscheinen hier sofort.'}</span></p></li>`;
    zeigeFall(l.find(f => f.id === an));
    huelle.dataset.modus = modus;
  }

  function zeigeFall(f) {
    const z = $('.pruef__fall', el);
    if (!f) { modus = 'liste'; z.innerHTML = `<div class="leer leer--gross">${ic('heart')}<p><b>Kein Fall offen</b><span>Wähl links einen aus oder schau unter Erledigt.</span></p></div>`; return; }
    const fertig = f.st !== 'offen' && (f.art === 'verifizierung' ? FERTIGV : FERTIG)[f.st];
    const bilder = f.art === 'verifizierung'
      ? `<div class="doppel"><figure><img src="img/${f.bild}.webp" alt="Profilbild von ${esc(f.name)}"><figcaption>Profilbild</figcaption></figure><figure><img src="img/${f.gesicht.replace('f-', 's-')}.webp" alt="Selfie von ${esc(f.name)}"><figcaption>Selfie von eben</figcaption></figure></div>`
      : f.bild ? `<figure class="fallbild"><img src="img/${f.bild}.webp" alt="${f.art === 'profil' ? 'Profilbild von ' + esc(f.name) : 'Foto, unter dem der Kommentar steht'}">${f.art === 'kommentar' ? `<blockquote><b>${esc(f.name)}</b>${esc(f.text)}</blockquote>` : ''}</figure>`
        : `<blockquote class="solo"><b>${esc(f.name)}</b>${esc(f.text)}</blockquote>`;
    z.innerHTML = `<button type="button" class="zurueck" data-liste>${ic('links')}Zur Liste</button><div class="fall"><div class="fall__bild">${bilder}</div><div class="fall__text">
      <p class="schild">${ARTNAME[f.art]}</p><h2>${esc(f.name)}${f.alter ? ', ' + f.alter : ''}</h2><p class="fall__seit">${esc(f.seit)}</p>
      <dl><div><dt>${f.art === 'verifizierung' ? 'Wunsch' : 'Grund'}</dt><dd>${esc(f.grund)}</dd></div>${f.von ? `<div><dt>Gemeldet von</dt><dd>${f.von} ${f.von > 1 ? 'Gästen' : 'Gast'}</dd></div>` : ''}${f.art === 'kommentar' ? '' : `<div><dt>${f.art === 'verifizierung' ? 'Geprüft' : 'Was war los'}</dt><dd>${esc(f.text)}</dd></div>`}</dl>
      ${fertig ? `<p class="gesendet">${ic(fertig[1])}Entschieden: ${fertig[0]}</p><button type="button" class="k" data-tat="offen">${ic('neu')}Noch mal prüfen</button>`
        : `<ul class="taten">${TATEN[f.art].map(([w, t, i, s]) => `<li><button type="button" class="k ${w === 'frei' ? 'k--ink' : w === 'sperre' ? 'k--warn' : ''}" data-tat="${w}">${ic(i)}${t}</button><span>${s}</span></li>`).join('')}</ul>`}
    </div></div>`;
  }

  async function entscheide(st) {
    const f = faelle().find(x => x.id === an); if (!f) return;
    if (st === 'sperre' && !await frage({ titel: `${f.name} sperren?`, text: 'Das Konto ist sofort zu. Tickets und bezahlte Cheers werden erstattet.', ja: 'Konto sperren' })) return;
    const l = sys.lies('faelle'), alt = f.st;
    if (!l.some(x => x.id === f.id)) { const { live, ...r } = f; l.unshift(r); }
    sys.setze('faelle', l.map(x => x.id === f.id ? { ...x, st } : x));
    if (st !== 'offen') hinweis(`${f.name}: ${(f.art === 'verifizierung' ? FERTIGV : FERTIG)[st][0]}.`, () => sys.aendere('faelle', f.id, { st: alt }));
  }

  el.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.art) { art = b.dataset.art; modus = 'liste'; zeige(); $(`[data-art="${art}"]`, el).focus(); }
    else if (b.dataset.fall) { an = b.dataset.fall; modus = 'fall'; zeige(); $(`[data-fall="${CSS.escape(an)}"]`, el)?.focus({ preventScroll: true }); if (matchMedia('(max-width:899px)').matches) scrollTo(0, 0); }
    else if (b.dataset.tat) entscheide(b.dataset.tat);
    else if ('liste' in b.dataset) { modus = 'liste'; zeige(); }
  });
  el.addEventListener('keydown', e => {
    if (!/^Arrow(Up|Down)$/.test(e.key) || !e.target.matches('[data-fall]')) return;
    const li = e.target.closest('li')[e.key === 'ArrowDown' ? 'nextElementSibling' : 'previousElementSibling'];
    if (li) { e.preventDefault(); $('button', li)?.click(); }
  });
  zeige();
  return { neu: zeige };
}

/* „Einmal eintragen“ (Bauplan 7A): links das Formular, daneben sofort Webseite und App, darunter die Liste.
   Jede Inhaltsart beschreibt nur ihre Felder, der Ablauf ist überall gleich. */
import { $, $$, esc, ic, frage, hinweis, uhr, woche, sicher, kennung, handy, bildLesen, bild, schalter, heute } from './kern.js';
import { vorschau } from './vorschau.js';
import { REIHEN } from './daten.js';

export const reihenName = id => (REIHEN.find(r => r[0] === id) || [])[1] || '';
export const reiheBelegt = (reihe, ausser) => RHCMS.liste('news').find(n => n.push && n.reihe === reihe && n.id !== ausser && n.gesendet && woche(n.gesendet) === woche(Date.now()));

/* ---------- Feldbausteine ---------- */
export const feld = (name, text, eingabe, hilfe = '') => `<div class="feld" data-feld="${name}"><label for="f-${name}">${text}</label>${eingabe}${hilfe ? `<p class="feld__hilfe">${hilfe}</p>` : ''}<p class="feld__fehler" id="fehler-${name}" hidden></p></div>`;
export const textfeld = (name, text, wert, mehr = '', hilfe = '') => feld(name, text, `<input class="ein" id="f-${name}" name="${name}" value="${esc(wert)}" autocomplete="off" ${mehr}>`, hilfe);
export const absatz = (name, text, wert, mehr = '') => feld(name, text, `<textarea class="ein" id="f-${name}" name="${name}" rows="2" ${mehr}>${esc(wert)}</textarea>`);
export const wahl = (name, text, wert, liste, hilfe = '') => feld(name, text, `<span class="wahl"><select class="ein" id="f-${name}" name="${name}">${liste.map(([w, t]) => `<option value="${w}" ${w === wert ? 'selected' : ''}>${t}</option>`).join('')}</select>${ic('auf')}</span>`, hilfe);
export const chips = (name, text, wert, liste) => `<fieldset class="feld"><legend>${text}</legend><div class="chips">${liste.map(([w, t]) => `<label class="chip"><input type="radio" name="${name}" value="${w}" ${w === wert ? 'checked' : ''}><span>${t}</span></label>`).join('')}</div></fieldset>`;
export const zweier = (a, b) => `<div class="zweier">${a}${b}</div>`;
export const bildfeld = (name, text, wert, mehrere, hilfe) => `<div class="feld" data-feld="${name}"><span class="feld__name" id="l-${name}">${text}</span><div class="ablage ${wert ? 'ist-voll' : ''}" data-ablage="${name}">${wert ? `<img src="${bild(wert)}" alt="Aktuelles Bild">` : ''}<label class="ablage__wahl"><input type="file" accept="image/*" id="f-${name}" ${mehrere ? 'multiple' : ''} aria-labelledby="l-${name}"><span>${ic('bild')}<b>${wert ? 'Anderes Bild' : mehrere ? 'Fotos wählen' : 'Bild wählen'}</b></span></label>${wert ? `<button type="button" class="k-ic" data-bildweg aria-label="Bild entfernen">${ic('weg')}</button>` : ''}</div>${hilfe ? `<p class="feld__hilfe">${hilfe}</p>` : ''}<p class="feld__fehler" id="fehler-${name}" hidden></p></div>`;
export const pushfeld = e => `${schalter('push', 'Meldung aufs Handy', e.push, 'data-push')}<div class="push" ${e.push ? '' : 'hidden'}>${wahl('reihe', 'An alle, die dieser Reihe folgen', e.reihe || 'special', REIHEN.map(([id, n]) => { const b = reiheBelegt(id, 'm-' + e.id); return [id, n + (b ? ' (diese Woche schon gesendet)' : '')]; }), 'Höchstens eine Meldung pro Reihe und Woche.')}</div>`;

const entwuerfe = new Map();   // angefangene Einträge überleben den Seitenwechsel

export function redaktion(ziel, k) {
  const leer = () => ({ web: true, app: true, ...k.leer() });
  let stand = entwuerfe.get(k.schluessel) || { id: null, e: leer(), modus: 'liste', gespeichert: 0 };
  const eintrag = id => RHCMS.liste(k.art).find(x => x.id === id);

  ziel.innerHTML = `<div class="red" data-modus="${stand.modus}">
    <div class="red__form"><button type="button" class="zurueck" data-liste>${ic('links')}Zur Liste</button><form class="kasten" novalidate></form>${k.hilfe ? `<section class="kasten red__hilfe">${k.hilfe()}</section>` : ''}</div>
    <section class="red__schau"><button type="button" class="klappe" data-klappe aria-expanded="false" aria-controls="red-schau">So sieht es aus${ic('auf')}</button><div class="red__zwei" id="red-schau"><div class="red__web"><p class="schild">Webseite</p><div data-web></div></div><div class="red__app"><p class="schild">App</p><div data-app></div></div></div></section>
    <section class="kasten red__liste"><div class="kasten__kopf"><h2>${k.listeTitel}</h2><button type="button" class="k k--klein" data-neu>${ic('plus')}${k.neuTitel}</button></div><ul class="posten"></ul></section>
  </div>`;
  const red = $('.red', ziel), form = $('form', ziel), schau = $('.red__schau', ziel), liste = $('.posten', ziel);
  $('[data-klappe]', schau).addEventListener('click', ev => ev.currentTarget.setAttribute('aria-expanded', ev.currentTarget.getAttribute('aria-expanded') !== 'true'));

  const knopfText = e => stand.id ? 'Änderung speichern' : e.web && e.app ? 'Überall veröffentlichen' : e.web ? 'Auf der Webseite zeigen' : e.app ? 'In der App zeigen' : 'Als Entwurf ablegen';

  function zeigeVorschau() {
    const v = vorschau(k.art, stand.e);
    $('[data-web]', ziel).innerHTML = v.web;
    $('[data-app]', ziel).innerHTML = v.app;
    const b = $('[data-senden]', form);
    if (b) b.textContent = knopfText(stand.e);
  }

  function zeigeForm() {
    const e = stand.e;
    form.innerHTML = `<div class="kasten__kopf"><h2>${stand.id ? k.aendernTitel : k.neuTitel}</h2>${stand.id ? `<button type="button" class="k k--klein nur-breit" data-neu>${ic('plus')}Neu</button>` : ''}</div>
      ${k.felder(e, stand.id)}
      <fieldset class="feld feld--wo"><legend>${k.woText || 'Wo erscheint es'}</legend>${schalter('web', 'Webseite', e.web)}${schalter('app', k.appText, e.app)}${k.push && !stand.id ? pushfeld(e) : ''}</fieldset>
      <p class="feld__fehler" id="fehler-reihe2" hidden></p>
      <button type="submit" class="k k--rot k--breit" data-senden>${knopfText(e)}</button>
      ${stand.gespeichert ? `<div class="fertig"><p>${ic('ok')}Gespeichert um ${uhr(stand.gespeichert)}</p><a class="k" href="../app/index.html#${k.appZiel}" target="_blank" rel="noopener">In der App ansehen${ic('raus')}</a><a class="k" href="../index.html" target="_blank" rel="noopener">Auf der Webseite ansehen${ic('raus')}</a></div>` : ''}
      ${stand.id ? `<button type="button" class="weglink" data-weg="${esc(stand.id)}">${ic('weg')}${k.was} löschen</button>` : ''}`;
  }

  function zeigeListe() {
    const l = k.sortiert ? k.sortiert(RHCMS.liste(k.art).filter(k.filter || (() => true))) : RHCMS.liste(k.art).filter(k.filter || (() => true));
    liste.innerHTML = l.length ? l.map(x => `<li class="${x.id === stand.id ? 'ist-an' : ''}"><button type="button" class="posten__auf" data-auf="${esc(x.id)}" ${x.id === stand.id ? 'aria-current="true"' : ''}>${k.zeile(x)}</button><button type="button" class="k-ic" data-weg="${esc(x.id)}" aria-label="${esc(x.t)} löschen">${ic('weg')}</button></li>`).join('')
      : `<li class="leer">${ic(k.icon)}<p><b>${k.leerTitel}</b><span>${k.leerText}</span></p></li>`;
  }

  const modus = m => { stand.modus = m; red.dataset.modus = m; if (handy()) scrollTo(0, 0); };
  const merken = () => entwuerfe.set(k.schluessel, stand);

  function oeffne(id) {
    stand = { id, e: id ? { ...leer(), ...eintrag(id) } : leer(), modus: 'formular', gespeichert: 0 };
    merken(); zeigeForm(); zeigeVorschau(); zeigeListe(); modus('formular');
    if (!handy()) form.querySelector('.ein')?.focus({ preventScroll: true });
    if (!handy()) red.scrollIntoView({ block: 'nearest' });
  }

  async function loesche(id) {
    const e = eintrag(id);
    if (!e || !await frage({ titel: `${k.was} löschen?`, text: `„${e.t}“ verschwindet sofort aus App und Webseite.`, ja: 'Löschen', nein: 'Behalten' })) return;
    if (!sicher(() => RHCMS.loeschen(k.art, id))) return;
    if (stand.id === id) { stand = { id: null, e: leer(), modus: 'liste', gespeichert: 0 }; merken(); zeigeForm(); zeigeVorschau(); modus('liste'); }
    hinweis(`„${e.t}“ ist gelöscht.`, () => sicher(() => RHCMS.speichern(k.art, e)));
  }

  function fehler(liste) {
    $$('.feld__fehler', form).forEach(p => { p.hidden = true; });
    $$('[aria-invalid]', form).forEach(i => i.removeAttribute('aria-invalid'));
    liste.forEach(([name, text], i) => {
      const p = $(`#fehler-${name}`, form), f = $(`#f-${name}`, form);
      if (p) { p.textContent = text; p.hidden = false; }
      if (f) { f.setAttribute('aria-invalid', 'true'); f.setAttribute('aria-describedby', `fehler-${name}`); if (!i) f.focus(); }
    });
  }

  function sende(ev) {
    ev.preventDefault();
    const e = lies(), f = k.pruefe(e, stand.id);
    if (e.push && !stand.id && k.push && reiheBelegt(e.reihe)) f.push(['reihe', `${reihenName(e.reihe)} hatte diese Woche schon eine Meldung. Nimm eine andere Reihe oder schalte die Meldung aus.`]);
    if (f.length) return fehler(f);
    const neu = !stand.id, id = stand.id || e.id || kennung(e.t), satz = k.fertig({ ...e, id }, eintrag(id));
    const { push, reihe, ...rein } = satz;
    const ok = sicher(() => {
      if (k.speichere) k.speichere(satz, neu); else RHCMS.speichern(k.art, k.push ? rein : satz);
      if (k.push && push && neu) RHCMS.speichern('news', { id: 'm-' + id, t: satz.t, txt: k.pushText(satz), ab: heute(), bis: satz.bis || satz.iso, web: false, app: true, push: true, reihe, gesendet: Date.now(), zu: k.appZiel });
    });
    if (!ok) return;
    stand = k.speichere && neu ? { id: null, e: leer(), modus: 'formular', gespeichert: Date.now() } : { id, e: { ...leer(), ...eintrag(id) }, modus: 'formular', gespeichert: Date.now() };
    merken(); zeigeForm(); zeigeVorschau(); zeigeListe();
    $('.fertig a', form)?.focus({ preventScroll: true });
    $('.fertig', form)?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    hinweis(push && neu && k.push ? `Steht online. Meldung geht an Follower von ${reihenName(reihe)}.` : e.web && e.app ? 'Steht jetzt auf der Webseite und in der App.' : e.web ? 'Steht jetzt auf der Webseite.' : e.app ? 'Steht jetzt in der App.' : 'Als Entwurf abgelegt, noch nirgends zu sehen.');
  }

  const lies = () => { const fd = new FormData(form); return { ...stand.e, web: fd.has('web'), app: fd.has('app'), push: fd.has('push'), reihe: fd.get('reihe') ?? stand.e.reihe, ...k.lies(fd, form) }; };
  const tippt = ev => {
    if (ev?.target.type === 'file') return;
    if (ev?.target.getAttribute('aria-invalid')) { ev.target.removeAttribute('aria-invalid'); $(`#${ev.target.getAttribute('aria-describedby')}`, form).hidden = true; }
    stand.e = lies(); stand.gespeichert = 0; merken();
    if (ev?.target.matches('[data-push]')) $('.push', form).hidden = !stand.e.push;
    $('.fertig', form)?.remove();
    zeigeVorschau();
    if (ev?.target.matches('[data-neuzeichnen]')) { zeigeForm(); $('[data-neuzeichnen]:checked', form)?.focus(); }
  };

  async function dateien(name, l) {
    if (!l.length) return;
    const a = $(`[data-ablage="${name}"]`, form);
    a.classList.add('laedt');
    try {
      const fertig = [];
      for (const d of [...l].slice(0, 12)) fertig.push(await bildLesen(d));
      stand.e = { ...lies(), ...k.bilder(fertig, name) }; stand.gespeichert = 0; merken(); zeigeForm(); zeigeVorschau();
    } catch (f) { a.classList.remove('laedt'); fehler([[name, f.message]]); }
  }

  form.addEventListener('submit', sende);
  form.addEventListener('input', tippt);
  form.addEventListener('change', ev => { if (ev.target.type === 'file') dateien(ev.target.id.slice(2), ev.target.files); });
  form.addEventListener('dragover', ev => { const a = ev.target.closest('[data-ablage]'); if (a) { ev.preventDefault(); a.classList.add('ist-drueber'); } });
  form.addEventListener('dragleave', ev => ev.target.closest('[data-ablage]')?.classList.remove('ist-drueber'));
  form.addEventListener('drop', ev => { const a = ev.target.closest('[data-ablage]'); if (a) { ev.preventDefault(); dateien(a.dataset.ablage, ev.dataTransfer.files); } });
  ziel.addEventListener('click', ev => {
    const b = ev.target.closest('button'); if (!b) return;
    if (b.dataset.auf) oeffne(b.dataset.auf);
    else if (b.dataset.weg) loesche(b.dataset.weg);
    else if ('neu' in b.dataset) oeffne(null);
    else if ('liste' in b.dataset) modus('liste');
    else if ('bildweg' in b.dataset) { stand.e = { ...lies(), ...k.bilder([], b.closest('[data-ablage]').dataset.ablage) }; merken(); zeigeForm(); zeigeVorschau(); }
    else if (k.klick?.(b, form)) { tippt(); }
  });

  zeigeForm(); zeigeVorschau(); zeigeListe();
  return {
    neu() { if (stand.id && !eintrag(stand.id)) { stand = { id: null, e: leer(), modus: 'liste', gespeichert: 0 }; merken(); zeigeForm(); modus('liste'); } zeigeListe(); zeigeVorschau(); $('[data-hilfe]', ziel) && ($('.red__hilfe', ziel).innerHTML = k.hilfe()); },
  };
}

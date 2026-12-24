/* Events, Sonderaktionen, Fotos + Videos, Coupons, Meldungen: was sich unterscheidet, steht hier. */
import { $, esc, ic, bild, datum, tag, kurz, heute, samstag, letzterSamstag, alsIso, wo, zahl } from '../kern.js';
import { redaktion, feld, textfeld, absatz, wahl, chips, zweier, bildfeld, reihenName, reiheBelegt } from '../redaktion.js';
import { REIHEN, FOLGER, HALLEN, FUER, CLIPS } from '../daten.js';

const tagfeld = (name, text, wert, hilfe) => feld(name, text, `<input class="ein" type="date" id="f-${name}" name="${name}" value="${esc(wert)}">`, hilfe);
const pflicht = (e, namen) => namen.filter(([n]) => !String(e[n] ?? '').trim()).map(([n, t]) => [n, t]);
const zeit = (ab, bis) => ab === bis || !ab ? datum(bis) : `${datum(ab)} bis ${datum(bis)}`;
const reihenfeld = (e, frei) => wahl('reihe', 'Partyreihe', e.reihe || '', [['', frei], ...REIHEN]);

/* ---------- Coupons (Bauplan 7A) ---------- */
export const eingeloest = c => c.used || 0;
const COUPONS = {
  schluessel: 'coupons', art: 'coupons', was: 'Coupon', icon: 'tick', neuTitel: 'Neuer Coupon', aendernTitel: 'Coupon ändern', listeTitel: 'So laufen deine Coupons',
  leerTitel: 'Noch kein Coupon', leerText: 'Leg den ersten an, zum Beispiel Garderobe frei bis 0 Uhr.', appText: 'App, Reiter Coupons', appZiel: 'coupons', push: true, woText: 'Wo erscheint er',
  leer: () => ({ t: '', txt: '', n: 200, used: 0, ab: heute(), bis: samstag(), fuer: 'alle' }),
  felder: e => textfeld('t', 'Titel', e.t, 'maxlength="28" placeholder="Garderobe frei"') + textfeld('txt', 'Text', e.txt, 'maxlength="80" placeholder="Für alle, die vor 0 Uhr da sind"')
    + zweier(textfeld('n', 'Anzahl', e.n, 'type="number" min="1" max="5000" inputmode="numeric"'), tagfeld('bis', 'Gilt am', e.bis)) + chips('fuer', 'Für wen', e.fuer, FUER),
  lies: fd => ({ t: fd.get('t').trim(), txt: fd.get('txt').trim(), n: +fd.get('n') || 0, bis: fd.get('bis'), fuer: fd.get('fuer') }),
  pruefe: (e, id) => [...pflicht(e, [['t', 'Der Coupon braucht einen Titel.'], ['txt', 'Ein kurzer Satz, was der Gast bekommt.'], ['bis', 'An welchem Tag gilt er?']]), ...(e.n < 1 ? [['n', 'Mindestens 1.']] : []), ...(e.bis && e.bis < heute() && !id ? [['bis', 'Der Tag ist schon vorbei.']] : [])],
  fertig: e => ({ ...e, ab: e.ab > e.bis ? e.bis : e.ab }), pushText: e => e.txt,
  zeile: c => { const n = eingeloest(c), p = Math.min(100, n / c.n * 100), f = FUER.find(x => x[0] === c.fuer); return `<span class="lauf" data-tipp="${esc(c.t)}|${zahl(n)} eingelöst, ${zahl(Math.max(0, c.n - n))} übrig|${datum(c.bis)}, ${f ? f[1] : 'Alle'}"><b>${esc(c.t)}</b><i class="spur"><i data-marke style="width:${p}%"></i></i><span class="lauf__z">${zahl(n)} von ${zahl(c.n)}</span></span>${wo(c)}`; },
  hilfe: () => '<h2>An der Tür oder Bar</h2><p>Das Personal scannt den Code. Danach ist der Coupon verbraucht und zählt hier sofort mit.</p>',
};

/* ---------- Events ---------- */
const actfeld = (l = ['Arena', ''], i = 0) => `<div class="act"><span class="wahl"><select class="ein" name="halle" aria-label="Halle ${i + 1}">${[...new Set([...HALLEN, l[0]])].map(h => `<option ${h === l[0] ? 'selected' : ''}>${esc(h)}</option>`).join('')}</select>${ic('auf')}</span><input class="ein" name="act" value="${esc(l[1])}" aria-label="Wer spielt, Halle ${i + 1}" placeholder="DJ oder Act" maxlength="60" autocomplete="off"><button type="button" class="k-ic" data-actweg aria-label="Zeile entfernen">${ic('x')}</button></div>`;
const EVENTS = {
  schluessel: 'events', art: 'events', was: 'Party', icon: 'cal', neuTitel: 'Neue Party', aendernTitel: 'Party ändern', listeTitel: 'Alle Partys',
  leerTitel: 'Kein Termin im Kalender', leerText: 'Leg die nächste Party an, sie steht sofort auf der Webseite und in der App.', appText: 'App, Reiter Events', appZiel: 'events', push: true,
  leer: () => ({ t: '', sub: '', iso: samstag(), time: '23:00', fly: '', lu: [['Arena', '']], note: '', reihen: [], reihe: '' }),
  felder: e => textfeld('t', 'Titel', e.t, 'maxlength="40" placeholder="The Last Dance"') + textfeld('sub', 'Untertitel', e.sub, 'maxlength="50" placeholder="kann leer bleiben"')
    + zweier(tagfeld('iso', 'Datum', e.iso), feld('time', 'Einlass ab', `<input class="ein" type="time" id="f-time" name="time" value="${esc(e.time)}">`))
    + `<fieldset class="feld"><legend>Wer spielt wo</legend><div class="acts">${(e.lu.length ? e.lu : [['Arena', '']]).map(actfeld).join('')}</div><button type="button" class="k k--klein" data-actneu>${ic('plus')}Halle dazu</button></fieldset>`
    + textfeld('note', 'Hinweis', e.note, 'maxlength="90" placeholder="Eintritt frei bis 0 Uhr"')
    + bildfeld('fly', 'Flyer', e.fly, false, 'Hochformat. Wird automatisch verkleinert.')
    + wahl('gruppe', 'Partyreihe', (e.reihen || [])[0] || '', [['', 'Aus Titel und Halle erkennen'], ...REIHEN]),
  lies: fd => { const a = fd.getAll('act'); return { t: fd.get('t').trim(), sub: fd.get('sub').trim(), iso: fd.get('iso'), time: fd.get('time') || '23:00', note: fd.get('note').trim(), lu: fd.getAll('halle').map((h, i) => [h, a[i].trim()]).filter(l => l[1]), reihen: fd.get('gruppe') ? [fd.get('gruppe')] : [] }; },
  bilder: b => ({ fly: b[0] || '' }),
  pruefe: e => pflicht(e, [['t', 'Wie heißt die Party?'], ['iso', 'An welchem Tag?']]),
  fertig(e, alt) { const id = alt ? e.id : RHCMS.liste('events').some(x => x.id === e.iso) ? e.iso + '-' + Date.now().toString(36).slice(-3) : e.iso; const { gruppe, ...r } = e; return { ...r, id, wd: tag(e.iso), d: kurz(e.iso) }; },
  pushText: e => `${datum(e.iso)} ab ${e.time} Uhr`,
  klick(b, form) {
    if ('actneu' in b.dataset) { const a = $('.acts', form), n = a.children.length; a.insertAdjacentHTML('beforeend', actfeld([HALLEN[n] || 'Arena', ''], n)); $('.act:last-child input', a).focus(); return true; }
    if ('actweg' in b.dataset) { const a = $('.acts', form); a.children.length > 1 ? b.closest('.act').remove() : ($('input', a).value = ''); return true; }
  },
  sortiert: l => [...l.filter(e => e.iso >= heute()), ...l.filter(e => e.iso < heute()).reverse()],
  zeile: e => `<span class="post ${e.iso < heute() ? 'ist-alt' : ''}">${e.fly ? `<img src="${bild(e.fly)}" alt="" loading="lazy">` : `<i class="post__leer">${ic('bild')}</i>`}<span><small>${datum(e.iso)} · ${esc(e.time)}${e.iso < heute() ? ' · vorbei' : ''}</small><b>${esc(e.t)}</b></span></span>${wo(e)}`,
  hilfe: () => '<h2>Nach dem Speichern</h2><p>Die Party steht sofort nach Datum sortiert im Kalender, auf der Webseite und in der App. Vergangene Partys bleiben hier als Vorlage.</p>',
};

/* ---------- Sonderaktionen ---------- */
const AKTIONEN = {
  schluessel: 'aktionen', art: 'aktionen', was: 'Aktion', icon: 'star', neuTitel: 'Neue Sonderaktion', aendernTitel: 'Sonderaktion ändern', listeTitel: 'Geplante Aktionen',
  leerTitel: 'Keine Aktion geplant', leerText: 'Etwas Besonderes am Samstag? Hier eintragen.', appText: 'App, Startseite', appZiel: 'heute', push: true,
  leer: () => ({ t: '', txt: '', ab: samstag(), bis: samstag() }),
  felder: e => textfeld('t', 'Titel', e.t, 'maxlength="28" placeholder="Rote Minute"') + absatz('txt', 'Was passiert', e.txt, 'maxlength="140" placeholder="Um 1 Uhr geht alles auf Rot."') + zweier(tagfeld('ab', 'Von', e.ab), tagfeld('bis', 'Bis', e.bis)),
  lies: fd => ({ t: fd.get('t').trim(), txt: fd.get('txt').trim(), ab: fd.get('ab'), bis: fd.get('bis') }),
  pruefe: e => [...pflicht(e, [['t', 'Die Aktion braucht einen Namen.'], ['txt', 'Was genau passiert?'], ['ab', 'Ab wann?'], ['bis', 'Bis wann?']]), ...(e.ab && e.bis && e.bis < e.ab ? [['bis', 'Das Ende liegt vor dem Anfang.']] : [])],
  fertig: e => e, pushText: e => e.txt,
  zeile: a => `<span class="post"><span><small>${zeit(a.ab, a.bis)}${a.bis < heute() ? ' · vorbei' : ''}</small><b>${esc(a.t)}</b><em>${esc(a.txt)}</em></span></span>${wo(a)}`,
  hilfe: () => '<h2>Gut zu wissen</h2><p>Außerhalb des Zeitraums blendet sich die Aktion von selbst aus. Du musst nichts abschalten.</p>',
};

/* ---------- Fotos + Videos ---------- */
const MEDIEN = {
  schluessel: 'medien', art: 'videos', was: 'Eintrag', icon: 'pic', neuTitel: 'Neue Fotos oder Videos', aendernTitel: 'Eintrag ändern', listeTitel: 'Alle Fotos und Videos',
  leerTitel: 'Noch nichts hochgeladen', leerText: 'Fotos vom Samstag wählen, mehrere auf einmal gehen auch.', appText: 'App, Reiter Fotos', appZiel: 'fotos',
  leer: () => ({ typ: 'foto', t: '', nacht: letzterSamstag(), halle: 'Arena', src: '', post: '', stapel: [] }),
  felder: (e, id) => `<fieldset class="feld"><legend>Was lädst du hoch</legend><div class="chips">${[['foto', 'Fotos'], ['video', 'Video']].map(([w, t]) => `<label class="chip"><input type="radio" name="typ" value="${w}" data-neuzeichnen ${(e.typ || 'video') === w ? 'checked' : ''} ${id ? 'disabled' : ''}><span>${t}</span></label>`).join('')}</div></fieldset>`
    + (e.typ === 'foto' ? bildfeld('src', 'Fotos vom Gerät', e.src, !id, e.stapel?.length > 1 ? `${e.stapel.length} Fotos gewählt, alle bekommen denselben Titel.` : id ? '' : 'Bis zu zwölf auf einmal.')
      : wahl('clip', 'Video', (e.src || '').replace(/^assets\/video\/|-m\.mp4$/g, ''), CLIPS, 'In der Vorschau stehen die Filme bereit, die schon auf der Webseite liegen.'))
    + textfeld('t', 'Titel', e.t, 'maxlength="40" placeholder="Fotos vom Samstag"') + zweier(tagfeld('nacht', 'Nacht', e.nacht || ''), wahl('halle', 'Halle', e.halle || 'Arena', HALLEN.map(h => [h, h]))),
  lies(fd, form) { const typ = ($('[name=typ]:checked', form) || {}).value || 'video', c = fd.get('clip'); return { typ, t: fd.get('t').trim(), nacht: fd.get('nacht'), halle: fd.get('halle'), ...(typ === 'video' ? { src: `assets/video/${c || 'c1'}-m.mp4`, post: `assets/video/${c || 'c1'}-poster-m.webp`, stapel: [] } : c ? { src: '', post: '' } : {}) }; },
  bilder: b => ({ src: b[0] || '', post: b[0] || '', stapel: b }),
  pruefe: e => [...(e.src ? [] : [['src', 'Wähl mindestens ein Foto.']]), ...pflicht(e, [['t', 'Ein kurzer Titel, damit man es wiederfindet.']])],
  fertig: e => e,
  speichere(e, neu) {
    const { stapel = [], push, reihe, ...r } = e, l = neu && e.typ === 'foto' ? stapel : [e.src];
    l.forEach((b, i) => RHCMS.speichern('videos', { ...r, id: l.length > 1 ? `${e.id}-${i + 1}` : e.id, src: b, post: e.typ === 'foto' ? b : e.post }));
  },
  zeile: v => `<span class="post">${v.post || v.src ? `<img src="${bild(v.post || v.src)}" alt="" loading="lazy">` : ''}<span><small>${v.typ === 'foto' ? 'Foto' : 'Video'}${v.nacht ? ' · ' + datum(v.nacht) : ''}${v.halle ? ' · ' + esc(v.halle) : ''}</small><b>${esc(v.t)}</b></span></span>${wo(v)}`,
  hilfe: () => '<h2>Wer auf dem Foto ist</h2><p>Gäste können sich in der App selbst markieren oder ein Foto melden. Gemeldete Fotos landen unter Spotted zur Prüfung.</p>',
};

/* ---------- Meldungen ---------- */
const MELDUNGEN = {
  schluessel: 'news', art: 'news', was: 'Meldung', icon: 'bell', neuTitel: 'Neue Meldung', aendernTitel: 'Meldung ändern', listeTitel: 'Was gerade läuft',
  leerTitel: 'Keine Meldung aktiv', leerText: 'Schreib eine kurze Neuigkeit, zum Beispiel zu Tickets.', appText: 'App, Startseite', appZiel: 'news',
  leer: () => ({ t: '', txt: '', ab: heute(), bis: samstag(), push: false, reihe: '' }),
  felder: (e, id) => textfeld('t', 'Titel', e.t, 'maxlength="36" placeholder="Silvester: Tickets sind da"') + absatz('txt', 'Text', e.txt, 'maxlength="120" placeholder="Einlass ab 22 Uhr, drei Areas."') + zweier(tagfeld('ab', 'Von', e.ab), tagfeld('bis', 'Bis', e.bis))
    + (e.gesendet ? `<p class="gesendet">${ic('bell')}Ging am ${datum(alsIso(new Date(e.gesendet)))} an ${zahl(FOLGER[e.reihe] || 0)} Follower von ${reihenName(e.reihe)}.</p>`
      : reihenfeld(e, 'Alle sehen es, ohne Handymeldung') + `<label class="schalter"><input type="checkbox" role="switch" name="push" ${e.push ? 'checked' : ''}><i></i><span>Zusätzlich aufs Handy der Follower</span></label>`),
  lies: fd => ({ t: fd.get('t').trim(), txt: fd.get('txt').trim(), ab: fd.get('ab'), bis: fd.get('bis'), ...(fd.has('reihe') ? { reihe: fd.get('reihe'), push: fd.has('push') } : { push: true }) }),
  pruefe(e, id) {
    const f = [...pflicht(e, [['t', 'Die Meldung braucht einen Titel.'], ['txt', 'Ein Satz, worum es geht.'], ['bis', 'Bis wann soll sie stehen?']]), ...(e.ab && e.bis && e.bis < e.ab ? [['bis', 'Das Ende liegt vor dem Anfang.']] : [])];
    if (e.push && !e.gesendet) {
      const b = e.reihe && reiheBelegt(e.reihe, id);
      if (!e.reihe) f.push(['reihe', 'Aufs Handy geht es nur an Follower einer Reihe. Bitte eine wählen.']);
      else if (b) f.push(['reihe', `Diese Woche ging schon „${b.t}“ an ${reihenName(e.reihe)}. Ab Montag wieder.`]);
    }
    return f;
  },
  fertig: e => ({ ...e, ...(e.push && !e.gesendet ? { gesendet: Date.now(), app: true } : {}) }),
  zeile: n => `<span class="post"><span><small>${n.push ? `aufs Handy, ${esc(reihenName(n.reihe))}` : zeit(n.ab, n.bis)}${n.bis < heute() ? ' · vorbei' : ''}</small><b>${esc(n.t)}</b><em>${esc(n.txt)}</em></span></span>${wo(n)}`,
  hilfe: () => `<h2 data-hilfe>Diese Woche aufs Handy</h2><p>Eine Meldung pro Reihe und Woche. Wer keiner Reihe folgt, bekommt nichts.</p><ul class="reihen">${REIHEN.map(([id, n]) => { const b = reiheBelegt(id); return `<li data-tipp="${esc(n)}|${zahl(FOLGER[id])} Follower (Beispiel)|${b ? 'gesendet: ' + esc(b.t) : 'diese Woche noch frei'}" tabindex="0"><span>${n}</span><b class="${b ? 'ist-weg' : ''}">${b ? 'gesendet' : 'frei'}</b></li>`; }).join('')}</ul>`,
};

const reiter = (an, l) => `<nav class="reiter" aria-label="Ansicht">${l.map(([h, t]) => `<a href="#${h}" ${h === an ? 'aria-current="page"' : ''}>${t}</a>`).join('')}</nav>`;
const seite = (k, r) => el => { el.innerHTML = `${r || ''}<div></div>`; const s = redaktion(el.lastElementChild, k); return { neu: s.neu }; };
const ER = [['events', 'Partys'], ['events/aktionen', 'Sonderaktionen']];
export const events = seite(EVENTS, reiter('events', ER));
export const aktionen = seite(AKTIONEN, reiter('events/aktionen', ER));
export const medien = seite(MEDIEN);
export const coupons = seite(COUPONS);
export const meldungen = seite(MELDUNGEN);
export { reiter };

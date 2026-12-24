/* Night-Chat: Räume je Area, offen nur in Öffnungsnächten (Kalender) und nur für Leute, die im Club sind.
   Der Standort zeigt nur, ob jemand im Club ist. Die Area wählt der Gast selbst, GPS trennt Räume im Gebäude nicht.
   Vorschau: Personen, Zahlen und Antworten sind Beispiele, es wird nichts gesendet. */
(() => {
  const { $, esc, store, toast, V, voll, zu, ic, merke } = RH, sp = RH.spotted;
  const CLUB = [51.5210, 7.4878], SCHLUSS = 5;
  const RAUM = [
    { id: 'arena', n: 'Arena', m: 'Hip-Hop · Afrobeats', z: 64, b: 'arena', l: ['jonas', 'emma', 'tim', 'lea', 'noah', 'sara'], t: [['emma', 'Wer kommt gleich nach vorne?'], ['noah', 'Bar links ist gerade leer.'], ['lea', 'Welcher Song war das eben?'], ['tim', 'Longdrink', 'lea']] },
    { id: 'biergarten', n: 'Cuba Garden', m: 'Biergarten · Rauchen · Essen', z: 52, b: 'biergarten', l: ['emma', 'noah', 'jonas', 'sara'], t: [['noah', 'Wer steht auch am Essen an?'], ['emma', 'Hat jemand Feuer?'], ['jonas', 'Hinten links ist noch Platz.']] },
    { id: 'velvet', n: 'Velvet', m: 'Latin · Old School', z: 38, b: 'luxor', l: ['sara', 'noah', 'emma'], t: [['sara', 'Zweite Lounge, wir haben noch Platz.'], ['noah', 'Bin in zwei Minuten da.']] },
    { id: 'latino', n: 'Latino', m: 'Reggaeton', z: 41, b: 'latino', l: ['lea', 'jonas', 'sara'], t: [['lea', 'Tanzt hier eigentlich jemand Bachata?'], ['jonas', 'Ich kann es versuchen.']] },
    { id: 'golden', n: 'Golden Club', m: 'Russian · House', z: 27, b: 'golden-club', l: ['tim', 'emma'], t: [['tim', 'Der DJ spielt gerade nur Klassiker.']] },
    { id: 'tutti', n: 'Tutti Frutti', m: 'Mottopartys', z: 19, b: 'tutti-frutti', l: ['noah', 'lea', 'jonas'], t: [['noah', 'Wer hat noch Leuchtstäbe?']] },
  ];
  const raum = id => RAUM.find(r => r.id === id);
  const zeitVon = e => new Date(`${e.iso}T${e.time || '23:00'}:00`), bis = e => { const d = zeitVon(e); d.setDate(d.getDate() + 1); d.setHours(SCHLUSS, 0, 0, 0); return d; };
  const alle = () => RHCMS.liste('events', 'app').slice().sort((a, b) => a.iso.localeCompare(b.iso));
  const jetzt = () => alle().find(e => zeitVon(e) <= new Date() && new Date() < bis(e)), naechste = () => alle().find(e => zeitVon(e) > new Date());
  let probe = new URLSearchParams(location.search).has('nacht');
  RH.nacht = () => probe || !!jetzt(); RH.naechste = naechste;
  const bereich = () => store.get('nc_teil', '') || (RH.nacht() ? 'chat' : 'wisch');
  const kopfzeile = () => `<div class="nc__s" role="tablist">${[['chat', 'Night-Chat'], ['wisch', 'Wischen']].map(x => `<button role="tab" aria-selected="${bereich() === x[0]}" data-nct="${x[0]}">${x[1]}${x[0] === 'chat' && RH.nacht() ? '<i></i>' : ''}</button>`).join('')}</div>`;
  const rest = d => { let s = Math.max(0, (d - Date.now()) / 1e3); const t = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60); return [[t, t === 1 ? 'Tag' : 'Tage'], [h, 'Std'], [m, 'Min']]; };

  const zuHtml = () => { const e = naechste(); return `<div class="nc nc--zu"><img src="../assets/img/floor/arena.webp" alt=""><div class="nc__z"><p class="kick">Nur in der Nacht, nur im Club</p><h1>Der Chat<br>schläft noch.</h1>
      ${e ? `<p>Er öffnet mit den Türen: ${e.wd} ${e.d} um ${e.time} Uhr, ${esc(e.t)}.</p><div class="nc__c">${rest(zeitVon(e)).map(x => `<span><b>${String(x[0]).padStart(2, '0')}</b><small>${x[1]}</small></span>`).join('')}</div>` : '<p>Sobald die nächste Nacht im Kalender steht, siehst du sie hier.</p>'}
      <button class="b b--red b--wide" data-nct="wisch">Solange wischen</button><button class="b b--wide b--hell" data-ncprobe>Vorschau der Nacht ansehen</button></div></div>`; };
  const raeume = () => { const e = jetzt() || naechste(), hier = store.get('nc_raum', ''); return `<div class="nc"><div class="nc__k"><p class="kick">${probe && !jetzt() ? 'Vorschau' : 'Heute Nacht'}${e ? ` · ${e.wd} ${e.d}` : ''}</p><h1>Wo bist du<br>gerade?</h1></div>
      <div class="nc__l">${RAUM.map(r => `<button class="nr${hier === r.id ? ' on' : ''}" data-ncr="${r.id}"><img src="../assets/img/floor/${r.b}.webp" alt=""><span><b>${r.n}</b><small>${r.m}</small></span><em><b>${r.z}</b><small>im Chat</small></em>${hier === r.id ? '<i>Du bist hier</i>' : ''}</button>`).join('')}</div>
      <p class="fine">Der Standort zeigt uns nur, ob du im Club bist. Die Area wählst du selbst, mit Schluss um 5 Uhr ist alles gelöscht. Zahlen sind Beispiele.</p>${probe && !jetzt() ? '<div class="rand"><button class="b b--wide b--hell" data-ncende>Vorschau beenden</button></div>' : ''}</div>`; };
  const wisch = V.spotted;
  V.spotted = () => { if (!store.get('sp_start', false)) return wisch(); const c = bereich() === 'chat'; return `<div class="ncw">${kopfzeile()}${c ? (RH.nacht() ? raeume() : zuHtml()) : wisch()}</div>`; };
  const neu = () => { if (RH.wo() === 'spotted') RH.zeige('spotted'); };

  /* Einloggen: Standort einmal prüfen, danach gilt er bis zum Schluss */
  const meter = (a, b) => { const r = Math.PI / 180, x = (b[1] - a[1]) * r * Math.cos((a[0] + b[0]) / 2 * r), y = (b[0] - a[0]) * r; return Math.hypot(x, y) * 6371e3; };
  function rein(id) {
    if (!RH.ich()) return RH.anmelden();
    if (probe || store.get('nc_da', 0) > Date.now()) return offen(id);
    if (!navigator.geolocation) return toast('Dein Handy gibt keinen Standort weiter.');
    toast('Wir prüfen, ob du im Club bist …');
    navigator.geolocation.getCurrentPosition(p => { const d = meter(CLUB, [p.coords.latitude, p.coords.longitude]);
      if (d > 150 + Math.min(150, p.coords.accuracy)) return toast('Du bist noch nicht im Club. Der Chat geht erst drinnen auf.');
      const e = jetzt(); store.set('nc_da', e ? +bis(e) : 0); offen(id); }, () => toast('Ohne Standort geht der Night-Chat nicht. Du kannst ihn in den Einstellungen erlauben.'), { enableHighAccuracy: true, timeout: 12000, maximumAge: 6e4 });
  }
  const text = id => { const s = store.get('nc_' + id, []); return [...raum(id).t.map(x => ({ w: x[0], t: x[1], an: x[2] })), ...s]; };
  const zeile = m => m.an ? `<li class="nm nm--c">${ic('glass')}<div><b>Cheers!</b><small>${m.w === 'ich' ? 'Du schickst' : sp.person(m.w).n + ' schickt'} ${sp.person(m.an).n} ${m.t === 'Shot' ? 'einen Shot' : esc(['Bier', 'Sekt'].includes(m.t) ? 'ein ' + m.t : 'einen ' + m.t).replace('ein Sekt', 'einen Sekt')}</small></div></li>`
    : m.w === 'ich' ? `<li class="nm nm--i"><p>${esc(m.t)}</p></li>` : `<li class="nm"><button data-ncp="${m.w}" aria-label="${sp.person(m.w).n} ansehen">${sp.kopf(m.w)}</button><p><b>${sp.person(m.w).n}</b>${esc(m.t)}</p></li>`;
  const block = () => store.get('sp_block', []), da = r => r.l.filter(x => !block().includes(x));
  let akt = null;
  function malen() { const l = $('#nc-l'); if (!l || !akt) return; l.innerHTML = text(akt).filter(m => !block().includes(m.w)).map(zeile).join(''); l.scrollTop = l.scrollHeight; }
  function offen(id) { const r = raum(id), war = akt; akt = id; store.set('nc_raum', id); neu(); if (war !== id) merke('nightchat', { area: r.n });
    voll(`<div class="nz"><header><img src="../assets/img/floor/${r.b}.webp" alt=""><button data-ncraus aria-label="Zurück zu den Areas">${ic('back')}</button><h1>${r.n}</h1><span>${r.z} Leute hier</span></header>
      <div class="nz__p">${da(r).map(x => `<button data-ncp="${x}">${sp.kopf(x)}<b>${sp.person(x).n}</b></button>`).join('')}</div><ul class="nz__l" id="nc-l" aria-live="polite"></ul>
      <form class="tx" data-nctx><input name="t" maxlength="160" placeholder="An alle in der Area …" aria-label="Nachricht an alle in ${r.n}" autocomplete="off"><button aria-label="Senden">${ic('send')}</button></form></div>`); malen(); }
  /* Wer aus dem Raum heraus stupst oder ein Cheers schickt, steht danach wieder im Raum */
  new MutationObserver(() => setTimeout(() => { if (akt && !$('#full').classList.contains('is-on') && RH.wo() === 'spotted' && !$('#sheet').classList.contains('is-on')) offen(akt); }, 0)).observe($('#full'), { attributes: true, attributeFilter: ['class'] });
  const dazu = (id, m) => { store.set('nc_' + id, [...store.get('nc_' + id, []), m].slice(-40)); if (akt === id) malen(); };
  function wer(id) { const p = sp.person(id), r = raum(akt);
    voll(`<div class="np"><img src="img/${p.bilder[0]}.webp" alt="${p.n}" style="object-position:${p.pos}"><header><button data-ncback aria-label="Zurück in den Raum">${ic('back')}</button><button data-schutz="${id}" aria-label="Melden oder blockieren">${ic('shield')}</button></header>
      <div class="np__u"><span class="sk__h">Gerade: ${r ? r.n : p.h}</span><h1>${p.n} <em>${p.a}</em></h1><button class="chb" data-samml="${id}">${ic('glass')}<b>${p.c.reduce((a, b) => a + b, 0)}</b> Cheers bekommen</button>
      <form class="tx" data-tx="${id}"><input name="t" maxlength="200" value="Möchtest du einen Drink?" aria-label="Nachricht an ${p.n}" autocomplete="off"><button aria-label="Senden">${ic('send')}</button></form>
      <button class="b b--red b--wide" data-spgl="${id}">${ic('glass')}Cheers schicken</button><div class="np__z"><button class="b b--hell" data-spst="${id}">Stupsen</button><button class="b b--hell" data-nclike="${id}">Gefällt mir</button></div></div></div>`); }

  document.addEventListener('submit', e => { const f = e.target.closest('[data-nctx]'); if (!f) return; e.preventDefault(); const t = f.t.value.trim(), id = akt; if (!t) return; f.reset(); dazu(id, { w: 'ich', t }); merke('chat', { mit: raum(id).n });
    const l = da(raum(id)); if (l.length) setTimeout(() => dazu(id, { w: l[store.get('nc_' + id, []).length % l.length], t: ['Bin dabei.', 'Komm nach vorne, hier ist Platz.', 'Ha, genau das dachte ich auch.'][store.get('nc_' + id, []).length % 3] }), 2200); });
  document.addEventListener('click', e => { const q = s => e.target.closest(s); let b;
    if (b = q('[data-nct]')) { store.set('nc_teil', b.dataset.nct); return neu(); }
    if (q('[data-ncprobe]')) { probe = true; store.set('nc_teil', 'chat'); return neu(); }
    if (q('[data-ncende]')) { probe = false; store.set('nc_raum', ''); store.set('nc_teil', ''); return neu(); }
    if (b = q('[data-ncr]')) return rein(b.dataset.ncr);
    if (q('[data-ncraus]')) { akt = null; return zu(); }
    if (b = q('[data-ncp]')) return wer(b.dataset.ncp);
    if (q('[data-ncback]')) return akt ? offen(akt) : zu();
    if (b = q('[data-nclike]')) { const p = sp.person(b.dataset.nclike); merke('like', { an: p.n }); if (p.mag) return sp.treff(p); toast(`${p.n} erfährt es nur, wenn es passt.`); }
  });
  /* Ein Cheers aus dem Raum erscheint dort für alle, der Betrag nie */
  RHCMS.bei(q => { if (q !== 'log' || !akt) return; const l = RHCMS.log()[0]; if (!l || l.typ !== 'getraenk' || l.zeit === store.get('nc_letzt', 0)) return; store.set('nc_letzt', l.zeit); const p = sp.LEUTE.find(x => x.n === l.an); if (p) dazu(akt, { w: 'ich', t: l.was, an: p.id }); });
  /* Öffnet oder schließt die Nacht, während die App offen ist, zieht die Ansicht nach */
  let war = RH.nacht(); setInterval(() => { const n = RH.nacht(); if (n !== war) { war = n; if (!n) { RAUM.forEach(r => localStorage.removeItem('rh_nc_' + r.id)); store.set('nc_raum', ''); if (akt) { akt = null; zu(); toast('Feierabend. Der Night-Chat ist zu, bis zum nächsten Mal.'); } } store.set('nc_teil', ''); neu(); } else if (!n && bereich() === 'chat' && !$('#full').classList.contains('is-on')) neu(); }, 30000);
})();

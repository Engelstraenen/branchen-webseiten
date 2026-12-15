/* rush hour App: Hash-Routing, Members-Bereich, Buchungen/Tickets im localStorage (Demo, nichts wird gesendet) */
(() => {
  const D = JSON.parse(document.getElementById('d').textContent);
  const $ = (s, r = document) => r.querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const store = { get: (k, d) => { try { return JSON.parse(localStorage.getItem('rh_' + k)) ?? d; } catch { return d; } }, set: (k, v) => localStorage.setItem('rh_' + k, JSON.stringify(v)) };
  const ARROW = '→';
  const MEMBERS = ['tische', 'bus', 'fotos', 'card'];
  let me = store.get('me', null);

  /* Mini-QR (dekorativ, aus dem Text abgeleitet) */
  const qr = txt => { let h = 2166136261; for (const c of txt) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
    let s = '', x = h >>> 0; for (let i = 0; i < 121; i++) { x = Math.imul(x ^ (x >>> 15), 2246822519) >>> 0; const r = Math.floor(i / 11), c = i % 11;
      const fin = (r < 3 && c < 3) || (r < 3 && c > 7) || (r > 7 && c < 3); const on = fin ? !(r === 1 && c === 1 || r === 1 && c === 9 || r === 9 && c === 1) : (x & 3) === 0 || (x & 7) === 5;
      s += `<i${on ? '' : ' class="o"'}></i>`; } return `<div class="qr" aria-hidden="true">${s}</div>`; };

  const toast = msg => { const t = $('#toast'); t.textContent = msg; t.classList.add('is-on'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('is-on'), 2600); };

  /* Sheet */
  const sheet = $('#sheet');
  let lastFocus = null;
  const open = html => { lastFocus = document.activeElement; $('#sheet-body').innerHTML = html; sheet.classList.add('is-on'); sheet.setAttribute('aria-hidden', 'false'); $('.sheet__in').scrollTop = 0; setTimeout(() => $('.sheet__x').focus(), 60); };
  const close = () => { sheet.classList.remove('is-on'); sheet.setAttribute('aria-hidden', 'true'); lastFocus && lastFocus.focus(); };
  sheet.addEventListener('click', e => { if (e.target.closest('[data-close]')) close(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && sheet.classList.contains('is-on')) close(); });

  /* Nächstes Event + Countdown */
  const next = () => { const now = Date.now(); return D.events.find(ev => new Date(ev.iso + 'T' + ev.time + ':00').getTime() + 6 * 36e5 > now) || D.events[0]; };
  const flyer = (ev, cls) => ev.fly ? `<img class="${cls}" src="${ev.fly}" alt="Flyer ${esc(ev.t)}" loading="lazy">` : `<span class="ev__nofly" aria-hidden="true">${ev.d.slice(0, 2)}</span>`;

  const V = {
    heute() {
      const ev = next();
      return `<div class="hero">${ev.fly ? `<img class="hero__img" src="${ev.fly}" alt="">` : ''}<div class="hero__in">
        <p class="kick">Nächste Nacht · ${ev.wd} ${ev.d}</p><h1 class="hero__t">${esc(ev.t)}</h1><p class="hero__m">Einlass ab ${ev.time} · ${esc(D.addr)}</p>
        <div class="cd" data-cd="${ev.iso}T${ev.time}:00" aria-label="Countdown bis Einlass"><div><b>0</b><span>Tage</span></div><div><b>0</b><span>Std</span></div><div><b>0</b><span>Min</span></div><div><b>0</b><span>Sek</span></div></div>
        <button class="b b--red b--wide" data-ev="${ev.iso}">Ticket sichern ${ARROW}</button></div></div>
        <div class="quick">
          <a class="q q--ink" href="#tische"><b>Tisch</b><span>Lounge wählen, Mindestverzehr sehen</span></a>
          <a class="q q--red" href="#bus"><b>Gratis-Bus</b><span>Platz für Samstag sichern</span></a>
          <a class="q" href="${D.ladies}" target="_blank" rel="noopener"><b>Ladies</b><span>Gästeliste per WhatsApp bis Sa 12 Uhr</span></a>
          <button class="q" data-go="card"><b>Membercard</b><span>Check-in, Geburtstag, Travel-Bonus</span></button>
        </div>
        ${'Notification' in window ? `<div class="push${Notification.permission === 'granted' ? ' is-done' : ''}"><p><b>Meldungen an</b><br><span class="lead" style="padding:0">Line-up, Ticket-Drops, Bus-Abfahrt und deine Fotos der Nacht kommen als Meldung aufs Handy.</span></p>
          ${Notification.permission === 'granted' ? '<p class="fine">Meldungen sind aktiv.</p>' : '<button class="b b--ink" data-push>Meldungen erlauben</button>'}</div>` : ''}
        ${wallet()}`;
    },
    events() {
      return `<div class="v__h"><h1>Events</h1><small>${D.events.length} Nächte</small></div><p class="lead">Jeden Samstag ab 23 Uhr. Tippen für Line-up und Ticket.</p>
        <ul class="evl">${D.events.map(ev => `<li><button class="ev" data-ev="${ev.iso}">${flyer(ev, 'ev__fly')}<span><span class="ev__d">${ev.wd} ${ev.d} · ${ev.time}</span><span class="ev__t">${esc(ev.t)}</span><span class="ev__s">${esc(ev.sub || (ev.lu[0] ? ev.lu.map(a => a[0]).join(' · ') : ev.note || 'Rush Hour Dortmund'))}</span></span></button></li>`).join('')}</ul>`;
    },
    tische() {
      const sel = store.get('hall', D.halls[0].slug); const h = D.halls.find(x => x.slug === sel) || D.halls[0];
      return `<div class="v__h"><h1>Tische</h1><small>${D.halls.reduce((a, x) => a + x.lounges.length, 0)} Bereiche</small></div>
        <p class="lead">Wähl deinen Floor, dann deinen Tisch. Mindestverzehr gilt für den ganzen Tisch.</p>
        <div class="chips" role="tablist">${D.halls.map(x => `<button class="chip${x.slug === h.slug ? ' is-on' : ''}" role="tab" aria-selected="${x.slug === h.slug}" data-hall="${x.slug}">${esc(x.name)}</button>`).join('')}</div>
        <ul class="tl">${h.lounges.map((l, i) => `<li><button class="t" data-t="${h.slug}:${i}"><b>${esc(l.n)}</b><span class="t__eur">${l.eur} €<small>min.</small></span><small>bis ${l.p} Personen · ca. ${Math.ceil(l.eur / l.p)} € p. P.</small></button></li>`).join('')}</ul>
        ${mine('book', 'Deine Anfragen')}`;
    },
    bus() {
      return `<div class="v__h"><h1>Bus</h1><small>Members</small></div>
        <div class="bus"><p class="kick">Samstag · hin und zurück</p><p class="bus__t">Gratis<br><em>Bus</em></p>
        <ol><li>Für den Samstag in der App anmelden</li><li>Bus-Platz buchen, beim Einsteigen QR zeigen</li><li>Zurück um 3:00 oder 5:00, Meldung 20 Min vorher</li></ol></div>
        <form class="box f" data-form="bus"><label>Samstag<select name="ev" required>${D.events.filter(e => e.wd === 'Sa').map(ev => `<option value="${ev.iso}">${ev.d} · ${esc(ev.t)}</option>`).join('')}</select></label>
          <label>Deine Stadt<input name="city" required maxlength="40" placeholder="z. B. Bochum" autocomplete="address-level2"></label>
          <label>Plätze<div class="step" data-step="1" data-min="1" data-max="6"><button type="button" data-d="-1" aria-label="Weniger">−</button><b>1</b><button type="button" data-d="1" aria-label="Mehr">+</button></div></label>
          <button class="b b--red b--wide" type="submit">Platz sichern ${ARROW}</button><p class="fine">Nur mit Anmeldung für den Abend. Haltestellen und Zeiten legt der Club je Samstag fest, du bekommst sie per Meldung.</p></form>
        ${mine('bus', 'Deine Bus-Plätze')}`;
    },
    fotos() {
      const tot = D.gal.reduce((a, g) => a + g.n, 0);
      return `<div class="v__h"><h1>Fotos</h1><small>${tot.toLocaleString('de-DE')} Bilder</small></div>
        <p class="lead">Alle Party-Pics, Nacht für Nacht. Neue Alben kommen sonntags, du bekommst eine Meldung.</p>
        <ul class="gl">${D.gal.map(g => `<li><a class="g" href="${g.url}" target="_blank" rel="noopener"><span class="g__d">${g.day}<small>${g.mon}</small></span><span class="g__t">${esc(g.t)}</span><span class="g__n">${g.n}<br>Fotos</span></a></li>`).join('')}</ul>`;
    },
    mehr() {
      return `<div class="v__h"><h1>Mehr</h1></div>
        <ul class="ml"><li><button data-go="card">Membercard</button></li><li><button data-go="lost">Lost &amp; Found</button></li><li><button data-go="kontakt">Kontakt &amp; Raummiete</button></li>
          <li><a href="../rundgang.html">Rundgang durch den Club</a></li><li><a href="../floors.html">Alle Floors</a></li><li><a href="../karriere.html">Jobs im Rush Hour</a></li><li><a href="../index.html">Zur Webseite</a></li></ul>
        <div class="box"><p class="kick">Folgen</p><div class="soc">${D.social.map(s => `<a href="${s.u}" target="_blank" rel="noopener">${s.n}</a>`).join('')}</div>
        <p class="fine">${esc(D.addr)}, ${esc(D.plz)} · <a href="${D.maps}" target="_blank" rel="noopener">Route</a></p>${me ? '<p class="fine"><button class="b" data-logout style="min-height:44px">Abmelden</button></p>' : ''}</div>`;
    },
  };

  /* Meine Buchungen */

  const TIERS = [{ n: 'Neu', d: 14, v: 0, p: 'Begrüßungsdrink, Fotos, Gästeliste' }, { n: 'Stamm', d: 90, v: 5, p: 'Eintritt frei bis 0 Uhr, Garderobe frei' }, { n: 'Gold', d: 180, v: 12, p: 'schnelle Spur, Drink pro Monat, Geburtstagsflasche' }, { n: 'Black', d: 365, v: 25, p: 'Tisch-Upgrade, 2 Gäste frei pro Monat, Secret Night' }];
  function loyal() {
    if (!me) return '';
    if (!me.since) { me.since = new Date().toISOString().slice(0, 10); me.v = 0; store.set('me', me); }
    const [y, m, d] = me.since.split('-').map(Number); const days = Math.floor((new Date() - new Date(y, m - 1, d)) / 864e5); const v = me.v || 0;
    let cur = -1; TIERS.forEach((x, i) => { if (days >= x.d && v >= x.v) cur = i; });
    const nx = TIERS[cur + 1];
    return `<div class="loy"><div class="loy__h"><span>Mitglied seit ${d}.${m}.${y}</span><b>Tag ${days}</b></div>
      <ol class="loy__l">${TIERS.map((x, i) => `<li class="${i <= cur ? 'on' : ''}${i === cur + 1 ? ' nx' : ''}"><b>${x.n}</b><small>ab ${x.d < 30 ? 'Tag ' + x.d : Math.round(x.d / 30) + ' Mon.'}${x.v ? ' · ' + x.v + ' Besuche' : ''}</small><span>${x.p}</span></li>`).join('')}</ol>
      <p class="fine">${nx ? `Noch ${Math.max(0, nx.d - days)} Tage${nx.v > v ? ' und ' + (nx.v - v) + ' Besuche' : ''} bis ${nx.n}.` : 'Höchste Stufe.'} Gezählt wird ab Kontoanlage, nicht ab Download. Vorteile gibt es ab Tag 14 und nach dem ersten Check-in, einmal pro Abend, auch alkoholfrei.</p></div>`;
  }
  function mine(kind, title) {
    const list = store.get(kind, []); if (!list.length) return '';
    return `<div class="my"><h2>${title}</h2>${list.map(x => `<div class="pass"><div><b>${esc(x.t)}</b><span>${esc(x.s)}</span><br><span class="pass__st">${esc(x.st)}</span></div>${qr(x.t + x.s)}</div>`).join('')}</div>`;
  }
  function wallet() {
    const all = [...store.get('ticket', []), ...store.get('book', []), ...store.get('bus', [])];
    if (!all.length) return '';
    return `<div class="my"><h2>Deine Nacht</h2>${all.map(x => `<div class="pass"><div><b>${esc(x.t)}</b><span>${esc(x.s)}</span><br><span class="pass__st">${esc(x.st)}</span></div>${qr(x.t + x.s)}</div>`).join('')}</div>`;
  }
  const add = (kind, item) => { const l = store.get(kind, []); l.unshift(item); store.set(kind, l.slice(0, 8)); };

  /* Sheets */
  const S = {
    ev(iso) {
      const ev = D.events.find(e => e.iso === iso);
      return `${ev.fly ? `<img class="det__fly" src="${ev.fly}" alt="Flyer ${esc(ev.t)}">` : ''}<p class="kick">${ev.wd} ${ev.d} · Einlass ${ev.time}</p><h2 class="sh__t">${esc(ev.t)}</h2>
        ${ev.lu.length ? `<ul class="lu">${ev.lu.map(a => `<li><b>${esc(a[0])}</b><span>${esc(a[1])}</span></li>`).join('')}</ul>` : ''}${ev.note ? `<p class="sh__p">${esc(ev.note)}</p>` : ''}
        <p class="sh__p">Ab 18 · Abendkasse oder Ticket in der App · ${esc(D.addr)}</p>
        <button class="b b--red b--wide" data-ticket="${ev.iso}">Ticket sichern ${ARROW}</button><button class="b b--wide" style="margin-top:10px" data-go="tische">Tisch dazu buchen</button>
        <p class="fine">Demo: Das Ticket wird nur auf diesem Gerät angelegt.</p>`;
    },
    t(key) {
      const [slug, i] = key.split(':'); const h = D.halls.find(x => x.slug === slug); const l = h.lounges[+i];
      return `<p class="kick">${esc(h.name)} · ${esc(h.floor)}</p><h2 class="sh__t">${esc(l.n)}</h2>
        <div class="sh__meta"><span>bis <b>${l.p}</b> Personen</span><span><b>${l.eur} €</b> Mindestverzehr</span><span>ca. <b>${Math.ceil(l.eur / l.p)} €</b> p. P.</span></div>
        <form class="f" data-form="book" data-k="${key}"><label>Nacht<select name="ev" required>${D.events.map(ev => `<option value="${ev.iso}">${ev.wd} ${ev.d} · ${esc(ev.t)}</option>`).join('')}</select></label>
        <label>Personen<div class="step" data-step="${Math.min(4, l.p)}" data-min="2" data-max="${l.p}"><button type="button" data-d="-1" aria-label="Weniger">−</button><b>${Math.min(4, l.p)}</b><button type="button" data-d="1" aria-label="Mehr">+</button></div></label>
        <label>Anlass (optional)<select name="why"><option value="">Einfach feiern</option><option>Geburtstag</option><option>JGA</option><option>Firmenfeier</option></select></label>
        <button class="b b--red b--wide" type="submit">Anfrage senden ${ARROW}</button>
        <p class="fine">Das Team bestätigt per Meldung. Geburtstag mit Membercard: Flasche aufs Haus ab 4 Freunden.</p></form>`;
    },
    card() {
      const no = me ? me.no : 'RH-0000-0000';
      return `<p class="kick">Membercard</p><div class="mc"><div class="mc__logo">${$('.top__logo').innerHTML}</div><i class="mc__tri"></i><p class="mc__n">${esc(me ? me.n : 'Gast')}</p><p class="mc__no">${no}</p></div>
        <div style="display:grid;grid-template-columns:auto 1fr;gap:16px;align-items:center;margin:18px 0">${qr(no).replace('class="qr"', 'class="qr" style="width:110px;height:110px"')}<p class="sh__p" style="margin:0">Beim Einlass scannen lassen. Damit sammelst du Besuche, löst Gutscheine ein und bist im Gewinnspiel.</p></div>
        ${loyal()}<h3 class="kick" style="color:var(--ink)">Geburtstag mit Freunden</h3><ul class="stf">${D.bday.map(b => `<li><b>${b.n}</b><span>Freunde dabei: ${esc(b.gift)} aufs Haus</span></li>`).join('')}</ul>
        <p class="fine">Travel-Bonus ab 50 km Anreise. Gilt mit gültiger Membercard.</p>`;
    },
    lost() {
      return `<p class="kick">Fundbüro</p><h2 class="sh__t">Lost &amp; Found</h2><p class="sh__p">Handy, Jacke, Schlüssel weg? Melde es hier, wir gleichen mit der Fundliste ab.</p>
        <form class="f" data-form="lost"><label>Was fehlt?<select name="what"><option>Handy</option><option>Jacke</option><option>Schlüssel</option><option>Geldbörse</option><option>Ausweis</option><option>Schmuck</option><option>Sonstiges</option></select></label>
        <label>Nacht<select name="ev">${D.gal.slice(0, 6).map(g => `<option>${g.day}. ${g.mon} · ${esc(g.t.split('·')[0].split('//')[0].trim())}</option>`).join('')}</select></label>
        <label>Floor<select name="fl">${D.halls.map(h => `<option>${esc(h.name)}</option>`).join('')}<option>Garderobe</option><option>Weiß ich nicht</option></select></label>
        <label>Beschreibung<textarea name="txt" required maxlength="400" placeholder="Farbe, Marke, Hülle …"></textarea></label>
        <button class="b b--red b--wide" type="submit">Verlust melden ${ARROW}</button><p class="fine">Demo: Es wird nichts gesendet.</p></form>`;
    },
    kontakt() {
      return `<p class="kick">Kontakt</p><h2 class="sh__t">Raummiete &amp; Feiern</h2><p class="sh__p">Firmenfeier, Weihnachtsfeier, Abiball oder eine eigene Partyreihe: Schreib uns, was du vorhast.</p>
        <form class="f" data-form="kontakt"><label>Anliegen<select name="a"><option>Raummiete</option><option>Weihnachtsfeier</option><option>Firmenfeier</option><option>Eigene Partyreihe</option><option>Sonstiges</option></select></label>
        <label>Gäste (ca.)<input name="g" inputmode="numeric" maxlength="5" placeholder="120"></label>
        <label>Nachricht<textarea name="m" required maxlength="600"></textarea></label>
        <button class="b b--red b--wide" type="submit">Anfrage senden ${ARROW}</button><p class="fine">Demo: Es wird nichts gesendet. ${esc(D.addr)}, ${esc(D.plz)}</p></form>`;
    },
  };

  /* Routing */
  const tabs = [...document.querySelectorAll('.tabs a')];
  const go = name => {
    if (S[name] && !V[name]) { if (MEMBERS.includes(name) && !me) return gate(true); return open(S[name]()); }
    if (!V[name]) name = 'heute';
    if (MEMBERS.includes(name) && !me) { gate(true); }
    document.querySelectorAll('.v').forEach(v => v.classList.toggle('is-on', v.id === 'v-' + name));
    const el = $('#v-' + name); el.innerHTML = V[name](); el.scrollTop = 0;
    tabs.forEach(a => { const on = a.dataset.t === name; a.classList.toggle('is-on', on); on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
    tick();
  };
  addEventListener('hashchange', () => go(location.hash.slice(1)));

  /* Countdown */
  const tick = () => { const cd = $('.v.is-on [data-cd]'); if (!cd) return; let s = Math.max(0, (new Date(cd.dataset.cd) - Date.now()) / 1000);
    const v = [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, Math.floor(s) % 60]; cd.querySelectorAll('b').forEach((b, i) => b.textContent = String(v[i]).padStart(2, '0')); };
  setInterval(tick, 1000);

  /* Klicks */
  document.addEventListener('click', e => {
    const t = e.target;
    const g = t.closest('[data-go]'); if (g) { e.preventDefault(); const n = g.dataset.go; if (V[n]) { close(); location.hash = n; } else go(n); return; }
    const ev = t.closest('[data-ev]'); if (ev) return open(S.ev(ev.dataset.ev));
    const tb = t.closest('[data-t]:not(a)'); if (tb && tb.classList.contains('t')) return open(S.t(tb.dataset.t));
    const hall = t.closest('[data-hall]'); if (hall) { store.set('hall', hall.dataset.hall); return go('tische'); }
    const st = t.closest('[data-d]'); if (st) { const w = st.closest('.step'); const v = Math.min(+w.dataset.max, Math.max(+w.dataset.min, +w.dataset.step + +st.dataset.d)); w.dataset.step = v; w.querySelector('b').textContent = v; return; }
    const tk = t.closest('[data-ticket]'); if (tk) { if (!me) return gate(true); const x = D.events.find(e => e.iso === tk.dataset.ticket); add('ticket', { iso: x.iso, t: x.t, s: `${x.wd} ${x.d} · Einlass ${x.time}`, st: 'Ticket · Demo' }); close(); toast('Ticket liegt in „Deine Nacht“.'); return go('heute'); }
    if (t.closest('[data-push]')) { Notification.requestPermission().then(p => { toast(p === 'granted' ? 'Meldungen sind an.' : 'Meldungen bleiben aus.'); go('heute'); }); return; }
    if (t.closest('[data-logout]')) { me = null; store.set('me', null); toast('Abgemeldet.'); return go('heute'); }
  });

  /* Formulare */
  document.addEventListener('submit', e => {
    const f = e.target.closest('[data-form]'); if (!f) return; e.preventDefault();
    const k = f.dataset.form, fd = new FormData(f), step = f.querySelector('.step');
    if (k === 'book') { const [slug, i] = f.dataset.k.split(':'); const h = D.halls.find(x => x.slug === slug); const l = h.lounges[+i]; const ev = D.events.find(x => x.iso === fd.get('ev'));
      add('book', { t: l.n, s: `${h.name} · ${ev.wd} ${ev.d} · ${step.dataset.step} Pers. · min. ${l.eur} €`, st: 'Angefragt' }); close(); toast('Anfrage ist raus. Bestätigung kommt als Meldung.'); return go('tische'); }
    if (k === 'bus') { const ev = D.events.find(x => x.iso === fd.get('ev')); if (!store.get('ticket', []).some(x => x.iso === ev.iso)) { toast('Erst für diesen Samstag anmelden, dann gibt es den Bus-Platz.'); return go('events'); } add('bus', { t: 'Gratis-Bus', s: `${ev.d} · ab ${fd.get('city')} · ${step.dataset.step} Platz${step.dataset.step > 1 ? 'e' : ''}`, st: 'Angemeldet' }); toast('Bus-Platz gesichert.'); return go('bus'); }
    close(); toast(k === 'lost' ? 'Verlustmeldung angelegt (Demo).' : 'Anfrage angelegt (Demo).');
  });

  /* Anmeldung */
  const gateEl = $('#gate');
  function gate(show) { gateEl.hidden = !show; if (show) setTimeout(() => gateEl.querySelector('input').focus(), 50); }
  $('#gate-f').addEventListener('submit', e => {
    e.preventDefault(); const fd = new FormData(e.target); const y = +fd.get('y');
    if (new Date().getFullYear() - y < 18) { toast('Rush Hour ist ab 18.'); return; }
    me = { since: new Date().toISOString().slice(0, 10), v: 0, n: String(fd.get('n')).trim(), no: 'RH-' + Math.floor(1000 + Math.random() * 9000) + '-' + Math.floor(1000 + Math.random() * 9000) };
    store.set('me', me); gate(false); $('#ini').textContent = me.n.slice(0, 2).toUpperCase(); toast(`Willkommen, ${me.n}. Deine Membercard ist aktiv.`); go(location.hash.slice(1) || 'heute');
  });
  const guest = document.createElement('button'); guest.type = 'button'; guest.className = 'b'; guest.style.cssText = 'border-color:rgb(241 238 232 / .3);color:var(--bg)'; guest.textContent = 'Erst umschauen';
  guest.addEventListener('click', () => { gate(false); if (MEMBERS.includes(location.hash.slice(1))) location.hash = 'heute'; });
  $('#gate-f').appendChild(guest);

  if (me) $('#ini').textContent = me.n.slice(0, 2).toUpperCase();
  go(location.hash.slice(1) || 'heute');
  if (!me && !store.get('seen', false)) { store.set('seen', true); gate(true); }
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
})();

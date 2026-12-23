/* rush hour App: Hash-Routing, Members-Bereich, Buchungen/Tickets im localStorage (Demo, nichts wird gesendet) */
(() => {
  const D = JSON.parse(document.getElementById('d').textContent);
  const $ = (s, r = document) => r.querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const store = { get: (k, d) => { try { return JSON.parse(localStorage.getItem('rh_' + k)) ?? d; } catch { return d; } }, set: (k, v) => localStorage.setItem('rh_' + k, JSON.stringify(v)) };
  const ARROW = '→';
  const SERIES = [
    { id: 'afro', n: 'Afro · Amapiano', w: 'Arena · samstags' },
    { id: 'russian', n: 'Russian · Golden Night', w: 'Golden Club · samstags' },
    { id: 'latin', n: 'Latin · Reggaeton', w: 'Latino · samstags' },
    { id: 'ladies', n: 'Ladies Rush', w: 'Gästeliste · Verlosungen' },
    { id: 'live', n: 'Live-Acts', w: 'Konzerte · Showacts' },
    { id: 'special', n: 'Große Nächte', w: 'Silvester · Jubiläen · Secret Night' },
    { id: 'asia', n: 'Asia Night', w: 'neu · Seoul to Dortmund' },
    { id: 'pop', n: 'Pop Girls Night', w: 'neu · Tutti Frutti' },
    { id: 'techno', n: 'Techno', w: 'neu · freitags + Feiertage' },
    { id: 'student', n: 'Ersti & Abi Rush', w: 'neu · freitags' },
  ];
  const tags = ev => { const t = (ev.t + ' ' + (ev.sub || '') + ' ' + (ev.note || '')).toLowerCase(), h = ev.lu.map(a => a[0]), r = new Set();
    if (h.includes('Arena') || /moulaga|amapiano|afro|bad gyal/.test(t)) r.add('afro'); if (h.includes('Golden Club') || /russian|golden/.test(t)) r.add('russian');
    if (/latin|reggaeton|perreo/.test(t)) r.add('latin'); if (/ladies/.test(t)) r.add('ladies'); if (/ live|showact/.test(' ' + t)) r.add('live');
    if (/silvester|welcome|year|secret|last dance/.test(t)) r.add('special'); if (/asia|seoul|k-pop/.test(t)) r.add('asia'); if (/pop girls/.test(t)) r.add('pop');
    if (/techno|unreal/.test(t)) r.add('techno'); if (/ersti|abi /.test(t)) r.add('student'); return [...r]; };
  const lastSat = () => { const n = new Date(); for (let k = 0; k < 2; k++) { const y = n.getFullYear(), m = n.getMonth() + k; const d = new Date(y, m + 1, 0); while (d.getDay() !== 6) d.setDate(d.getDate() - 1); d.setHours(23, 59, 0, 0); if (d > n) return d; } };
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}T23:59:00`;
  const UNIS = ['TU Dortmund', 'FH Dortmund', 'Ruhr-Uni Bochum', 'Uni Duisburg-Essen', 'ISM Dortmund', 'IU Dortmund', 'Andere Hochschule'];
  const GOOD = {
    stud: [['Ersti Rush & Studentenpartys', 'freitags Eintritt 5 €'], ['Early Bird', '24 Stunden vor allen anderen'], ['Fachschafts-Ticket', 'ab 10 Leuten ein Ticket gratis'], ['Gratis-Bus', 'von der Uni zum Club und zurück']],
    abi: [['Abi Rush freitags', 'Jahrgangs-Ticket, eure Abikasse verdient pro Ticket mit'], ['Mottowoche', 'mit Jahrgangs-Code bis 0 Uhr ohne Eintritt'], ['Abiball-Aftershow', 'ab 2. Juli, Gratis-Bus für den ganzen Jahrgang'], ['Unter 18', 'gelbes Bändchen, bis Mitternacht, kein Alkohol']],
  };
  const sName = id => (SERIES.find(x => x.id === id) || {}).n;
  const follows = () => store.get('follow', []);
  const isMine = ev => tags(ev).some(x => follows().includes(x));
  const chipsHTML = () => `<div class="sr">${SERIES.map(x => { const on = follows().includes(x.id); return `<button class="sr__c${on ? ' is-on' : ''}" aria-pressed="${on}" data-follow="${x.id}"><b>${x.n}</b><span>${x.w}</span><i aria-hidden="true">${on ? '✓' : '+'}</i></button>`; }).join('')}</div>`;
  const FLOORS = [
    { no: '01', lvl: 'UG', n: 'Arena', mus: 'Afrobeats · Amapiano · Dancehall · Shatta', img: 'arena.webp', post: 'hall-arena-poster-m.webp', hall: 'arena', page: 'arena.html', acc: '#3fb6c9' },
    { no: '02', lvl: 'OG', n: 'Arena OG', mus: 'Grey-Goose-Lounges · White Bar', img: 'arena-og.webp', post: '', hall: 'arena-og', page: 'arena.html', acc: '#3fb6c9' },
    { no: '03', lvl: 'UG', n: 'Velvet', mus: 'Russian · La Vida Latina · Old School Latin', img: 'luxor.webp', post: 'hall-velvet-poster-m.webp', hall: 'luxor', page: 'luxor.html', acc: '#1a9e95' },
    { no: '04', lvl: 'OG', n: 'Velvet OG', mus: 'Lounges über dem Velvet', img: 'luxor-og.webp', post: '', hall: '', page: 'luxor.html', acc: '#1a9e95' },
    { no: '05', lvl: 'UG', n: 'Latino', mus: 'Reggaeton · Latin', img: 'latino.webp', post: 'hall-latino-poster-m.webp', hall: 'latino', page: 'latino.html', acc: '#d4876c' },
    { no: '06', lvl: 'UG', n: 'Tutti Frutti', mus: 'Musikrichtung folgt', img: 'tutti-frutti.webp', post: 'hall-tutti-frutti-poster-m.webp', hall: '', page: 'tutti-frutti.html', acc: '#f2a33a' },
    { no: '07', lvl: 'OG · VIP', n: 'Golden Club', mus: 'Russian · Charts · House', img: 'golden-club.webp', post: 'hall-golden-club-poster-m.webp', hall: 'golden-club', page: 'golden-club.html', acc: '#c9a44c' },
  ];
  const MEMBERS = ['tische', 'bus', 'fotos', 'card', 'status'];
  /* Regeln für Tische: stehen vor jeder Anfrage und im Link an die Gruppe */
  const RULES = [['Keine Garantie', 'Ein Tisch oder Link sichert nicht den Einlass.'], ['Die Tür entscheidet', 'Sie hat Hausrecht und kann einzelne Freunde abweisen, auch mit Link.'], ['Kommt zusammen', 'Seid als ganze Gruppe gleichzeitig an der Tür.'], ['Prüfung durch den Club', 'Wir sehen uns jede Reservierung an und können sie stornieren. Hast du schon bezahlt und kommst nicht rein, bekommst du dein Geld zurück.']];
  const rules = () => `<ul class="rul">${RULES.map(r => `<li><b>${r[0]}</b><span>${r[1]}</span></li>`).join('')}</ul>`;
  /* Ein Gast, ein Konto: Handynummer, E-Mail oder Name + Geburtsdatum */
  const norm = { tel: s => String(s).replace(/[^\d+]/g, '').replace(/^(\+|00)49/, '0').replace(/^\+/, '00'), mail: s => { const [u, d = ''] = String(s).trim().toLowerCase().split('@'); return u.split('+')[0] + '@' + d; }, name: s => String(s).trim().toLowerCase().replace(/\s+/g, ' ') };
  const known = a => { const l = store.get('konten', []); return [['Handynummer', x => x.tel === a.tel], ['E-Mail-Adresse', x => x.mail === a.mail], ['Name und Geburtsdatum', x => x.name === a.name && x.geb === a.geb]].map(([w, t]) => [w, l.find(t)]).find(x => x[1]); };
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
  const close = () => { if ($('#sheet-body .sr')) setTimeout(() => go(location.hash.slice(1) || 'heute'), 0); sheet.classList.remove('is-on'); sheet.setAttribute('aria-hidden', 'true'); lastFocus && lastFocus.focus(); };
  sheet.addEventListener('click', e => { if (e.target.closest('[data-close]')) close(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && sheet.classList.contains('is-on')) close(); });

  /* Nächstes Event + Countdown */
  const next = () => { const now = Date.now(); return D.events.find(ev => new Date(ev.iso + 'T' + ev.time + ':00').getTime() + 6 * 36e5 > now) || D.events[0]; };
  const flyer = (ev, cls) => ev.fly ? `<img class="${cls}" src="${ev.fly}" alt="Flyer ${esc(ev.t)}" loading="lazy">` : `<span class="ev__nofly" aria-hidden="true">${ev.d.slice(0, 2)}</span>`;

  const V = {
    heute() {
      const ev = next();
      return `<div class="hx"><video class="hx__img" src="../assets/video/c1-m.mp4" poster="../assets/video/c1-poster-m.webp" muted playsinline autoplay loop preload="auto" aria-hidden="true"></video>
                <div class="hx__in"><p class="kick">Nächste Nacht · ${ev.wd} ${ev.d}</p><h1 class="hx__t">${esc(ev.t)}</h1><p class="hx__m">${esc(D.addr)} · ab 18</p>
        <div class="cd" data-cd="${ev.iso}T${ev.time}:00" aria-label="Countdown bis Einlass"><div><b>0</b><span>Tage</span></div><div><b>0</b><span>Std</span></div><div><b>0</b><span>Min</span></div><div><b>0</b><span>Sek</span></div></div>
        <button class="b b--red b--wide" data-ev="${ev.iso}">Ticket sichern ${ARROW}</button></div></div>
        ${wallet()}
        <div class="sec"><p class="kick">Samstags · 23:00 · Im Spähenfelde 51</p><h2 class="sec__h">Deine Nacht</h2></div>
        <div class="ph">
          <a class="pt" href="#tische"><img src="../assets/video/hall-velvet-poster-m.webp" alt="" loading="lazy"><b>Tisch</b><span>Lounge wählen · Mindestverzehr sehen</span></a>
          <button class="pt" data-go="card"><img src="../assets/img/membercard-m.webp" alt="" loading="lazy" style="object-fit:contain;background:#0d0c0d"><b>Membercard</b><span>Check-in · Geburtstag · Travel-Bonus</span></button>
          <a class="pt pt--red" href="#bus"><span class="pt__n">Members</span><b>Gratis-<br>Bus</b><span>Hin und zurück · Platz sichern</span></a>
          <a class="pt pt--ink" href="${D.ladies}" target="_blank" rel="noopener"><span class="pt__n">Bis Sa 12 Uhr</span><b>Ladies</b><span>Gästeliste per WhatsApp</span></a>
        </div>
        <div class="sec"><p class="kick">7 Floors · ein Dach</p><h2 class="sec__h">Wo willst du hin?</h2></div>
        <div class="rail">${FLOORS.filter(f => f.post && f.post !== 'hall-velvet-poster-m.webp').map(f => `<a class="pt" href="#floors"><img src="../assets/video/${f.post}" alt="" loading="lazy"><span class="pt__n">${f.no} · ${f.lvl}</span><b>${f.n}</b><span>${f.mus}</span></a>`).join('')}</div>
        <div class="sec"><p class="kick">Nur was du feierst</p><h2 class="sec__h">Deine Reihen</h2>
          <p class="lead" style="padding:0;margin:0 0 14px">${follows().length ? `Du folgst ${follows().length} Reihe${follows().length > 1 ? 'n' : ''}. Meldungen und Angebote bekommst du nur dazu, höchstens eine pro Reihe und Woche.` : 'Folg den Reihen, die dich interessieren. Dann bekommst du nur dazu Meldungen, nichts sonst.'}</p></div>
        <div style="padding:0 var(--pad)">${chipsHTML()}${pushBox()}</div>
        <div class="sec"><p class="kick">Jeden Monat</p><h2 class="sec__h">Verlosung</h2></div>
        <div class="lot"><p class="lot__k">Verlosung des Monats · Beispielpreis</p><p class="lot__p">Lounge für dich + 5 Freunde</p>
          <div class="cd" data-cd2="${iso(lastSat())}"><div><b>0</b><span>Tage</span></div><div><b>0</b><span>Std</span></div><div><b>0</b><span>Min</span></div><div><b>0</b><span>Sek</span></div></div>
          <p class="lot__s">${me ? `Du bist im Lostopf · <b>${1 + store.get('inv', 0)} Los${store.get('inv', 0) ? 'e' : ''}</b>.` : 'Mit der App bist du automatisch im Lostopf.'} Jeder neue Freund bringt ein Los mehr, sobald er an der Tür gescannt ist. Er zählt nur einmal. Die Einladung ist keine Garantie für den Einlass, Hausrecht haben die Türsteher. Gezogen wird am letzten Samstag im Monat, live auf dem Floor.</p>
          <button class="b b--red b--wide" data-invite>Freund einladen ${ARROW}</button></div>
        <div class="sec"><p class="kick">Studierende & Abi 2027</p><h2 class="sec__h">Extra für euch</h2></div>
        <div class="ph"><button class="pt pt--ink" data-go="status" data-k="stud"><span class="pt__n">Mit Studi-Ausweis</span><b>Studis</b><span>${me && me.st && me.st.k === 'stud' ? '✓ ' + esc(me.st.u) : 'Freitags 5 €, Early Bird, Fachschafts-Ticket'}</span></button>
          <button class="pt pt--red" data-go="status" data-k="abi"><span class="pt__n">Mit Jahrgangs-Code</span><b>Abi 2027</b><span>${me && me.st && me.st.k === 'abi' ? '✓ ' + esc(me.st.u) : 'Abi Rush, Mottowoche, Aftershow'}</span></button></div>`;
    },
    floors() {
      return `<div class="v__h"><h1>Floors</h1><small>7 Floors</small></div><p class="lead">Jeden Samstag alle Floors offen. Wähl deinen Sound, dann deinen Tisch.</p>
        <ul class="fl">${FLOORS.map(f => `<li><div class="fc" style="--acc:${f.acc}"><img src="../assets/img/floorpage/${f.img}" alt="${f.n}" loading="lazy">
          <div class="fc__top"><span>${f.no} · ${f.lvl}</span><i></i></div>
          <div class="fc__in"><h2>${f.n}</h2><p>${f.mus}</p><div class="fc__b">${f.hall ? `<button class="b b--red" data-hall="${f.hall}">Tisch wählen</button>` : `<span></span>`}<a class="b" href="../${f.page}">Reinschauen</a></div></div></div></li>`).join('')}</ul>`;
    },
    events() {
      const only = store.get('evMine', false) && follows().length; const list = only ? D.events.filter(isMine) : D.events;
      return `<div class="v__h"><h1>Events</h1><small>${list.length} Nächte</small></div><p class="lead">Jeden Samstag ab 23 Uhr. Tippen für Line-up und Ticket.</p>
        <div class="seg" role="tablist"><button role="tab" aria-selected="${!only}" class="${!only ? 'is-on' : ''}" data-evf="0">Alle</button><button role="tab" aria-selected="${!!only}" class="${only ? 'is-on' : ''}" data-evf="1">Meine Reihen${follows().length ? ' · ' + follows().length : ''}</button></div>
        ${only && !list.length ? '<p class="lead">Gerade keine Nacht aus deinen Reihen im Kalender. Wir melden uns, sobald eine kommt.</p>' : ''}
        <ul class="evl">${list.map(ev => `<li><button class="ev" data-ev="${ev.iso}">${flyer(ev, 'ev__fly')}<span><span class="ev__d">${ev.wd} ${ev.d} · ${ev.time}</span><span class="ev__t">${esc(ev.t)}</span><span class="ev__s">${esc(ev.sub || (ev.lu[0] ? ev.lu.map(a => a[0]).join(' · ') : ev.note || 'Rush Hour Dortmund'))}</span><span class="ev__tg">${tags(ev).map(x => `<em class="${follows().includes(x) ? 'on' : ''}">${sName(x)}</em>`).join('')}</span></span></button></li>`).join('')}</ul>`;
    },
    tische() {
      const sel = store.get('hall', D.halls[0].slug); const h = D.halls.find(x => x.slug === sel) || D.halls[0];
      return `<div class="v__h"><h1>Tische</h1><small>${D.halls.reduce((a, x) => a + x.lounges.length, 0)} Bereiche</small></div>
        <p class="lead">Wähl deinen Floor, dann deinen Tisch. Mindestverzehr gilt für den ganzen Tisch. Ein Tisch ist keine Garantie für den Einlass, die Tür entscheidet.</p>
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
      const row = (attr, img, t, sub, ph) => `<li><${attr.startsWith('href') ? 'a' : 'button'} ${attr}>${img ? `<img src="${img}" alt="" loading="lazy">` : `<span class="mr__ph${ph === 'red' ? ' mr__ph--red' : ''}">${ph && ph !== 'red' ? ph : t[0]}</span>`}<span><b>${t}</b><small>${sub}</small></span><em>${ARROW}</em></${attr.startsWith('href') ? 'a' : 'button'}></li>`;
      return `<div class="v__h"><h1>Mehr</h1><small>Alles vom Club</small></div>
        <ul class="mr">
          ${row('data-go="reihen"', '', 'Meine Reihen', follows().length ? follows().map(sName).join(' · ') : 'Wählen, wozu du Meldungen bekommst', '♪')}
          ${row('data-go="status"', '', 'Studis & Abi 2027', 'Ausweis oder Jahrgangs-Code: eigene Goodies', '%')}
          ${row('data-go="card"', '../assets/img/membercard-m.webp', 'Membercard', 'Treue-Stufen, Geburtstag, Travel-Bonus')}
          ${row('href="#bus"', '', 'Gratis-Bus', 'Samstags hin und zurück, nur mit App', 'red')}
          ${row('href="../rundgang.html"', '../assets/video/hall-rundgang-poster-m.webp', 'Rundgang', 'Drohnenflug durch alle 7 Floors')}
          ${row('href="../events.html"', '../assets/img/h-events-m.webp', 'Events & Flyer', 'Alle Nächte auf der Webseite')}
          ${row('href="../karriere.html"', '../assets/img/k-bar-m.webp', 'Karriere', 'Bar, Tür, Content, Technik: jetzt bewerben')}
          ${row('href="../instagram.html"', '', 'Instagram', '@rushhournachtpalast', 'IG')}
          ${row('data-go="lost"', '', 'Lost & Found', 'Etwas verloren? Hier melden')}
          ${row('data-go="kontakt"', '', 'Raummiete', 'Firmenfeier, Abiball, eigene Partyreihe', 'red')}
          ${row('href="../index.html"', '', 'Zur Webseite', 'rushhour-dortmund.de', 'RH')}
        </ul>
        <div class="box" style="margin:0 var(--pad) 24px"><p class="kick">Folgen</p><div class="soc">${D.social.map(s => `<a href="${s.u}" target="_blank" rel="noopener">${s.n}</a>`).join('')}</div>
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
  function pushBox() {
    if (!('Notification' in window)) return '';
    const on = Notification.permission === 'granted';
    return `<div class="push${on ? ' is-done' : ''}"><p><b>${on ? 'Meldungen sind an' : 'Meldungen aufs Handy'}</b><br><span class="lead" style="padding:0">${follows().length ? 'Nur zu deinen Reihen: Line-up, Ticket-Drop, Bus-Abfahrt, deine Fotos.' : 'Erst Reihen wählen, dann kommt nur, was dich interessiert.'}</span></p>${on ? '' : '<button class="b b--ink" data-push>Meldungen erlauben</button>'}</div>`;
  }
  const S = {
    status(k = store.get('stk', 'stud')) {
      const st = me && me.st; const g = GOOD[k];
      return `<p class="kick">Extra für euch</p><h2 class="sh__t">${k === 'stud' ? 'Studis' : 'Abi 2027'}</h2>
        <div class="seg" style="margin:0 0 16px"><button class="${k === 'stud' ? 'is-on' : ''}" data-stk="stud">Studierende</button><button class="${k === 'abi' ? 'is-on' : ''}" data-stk="abi">Abi 2027</button></div>
        <ul class="gd">${g.map(x => `<li><b>${x[0]}</b><span>${x[1]}</span></li>`).join('')}</ul>
        ${st && st.k === k ? `<div class="pass" style="margin-top:16px"><div><b>${k === 'stud' ? 'Studi-Status' : 'Abi 2027'}</b><span>${esc(st.u)}</span><br><span class="pass__st">${st.ok ? 'Bestätigt' : 'Wird beim nächsten Einlass am Memberstand bestätigt'}</span></div>${qr(me.no + k)}</div>` :
        `<form class="f" data-form="status" data-k="${k}" style="margin-top:16px">${k === 'stud' ? `<label>Hochschule<select name="u" required>${UNIS.map(u => `<option>${u}</option>`).join('')}</select></label>
          <label>Foto vom Studierendenausweis<input type="file" name="f" accept="image/*" capture="environment" required></label>` :
          `<label>Schule<input name="u" required maxlength="60" placeholder="z. B. Helmholtz-Gymnasium Dortmund"></label><label>Jahrgangs-Code vom Abikomitee<input name="c" required maxlength="12" placeholder="ABI27-XXXX" autocapitalize="characters"></label>`}
          <button class="b b--red b--wide" type="submit">${k === 'stud' ? 'Ausweis hinterlegen' : 'Jahrgang freischalten'} ${ARROW}</button>
          <p class="fine">${k === 'stud' ? 'Das Foto bleibt auf deinem Handy. Beim nächsten Einlass zeigst du den Ausweis am Memberstand, dann ist der Status ein Semester lang aktiv.' : 'Den Code bekommt euer Abikomitee vom Club. Unter 18 gilt das gelbe Bändchen: Einlass ab 16, bis Mitternacht, kein Alkohol.'}</p></form>`}`;
    },
    reihen() {
      return `<p class="kick">Was feierst du?</p><h2 class="sh__t">Deine Reihen</h2><p class="sh__p">Wähl, was dich interessiert. Meldungen, Ticket-Drops und Angebote bekommst du nur dazu, höchstens eine Meldung pro Reihe und Woche. Ändern kannst du das jederzeit unter Mehr.</p>
        ${chipsHTML()}<button class="b b--red b--wide" style="margin-top:16px" data-close>Fertig ${ARROW}</button>
        <p class="kick" style="margin-top:22px;color:var(--ink)">Was kommt als Meldung</p><ul class="stf"><li><b>Line-up</b><span>wenn deine Reihe einen Termin hat</span></li><li><b>Ticket-Drop</b><span>Early Bird nur in der App</span></li><li><b>Bus</b><span>20 Minuten vor Abfahrt, nur mit Buchung</span></li><li><b>Fotos</b><span>Sonntag, wenn das Album deiner Nacht online ist</span></li></ul>`;
    },
    ev(iso) {
      const ev = D.events.find(e => e.iso === iso);
      return `${ev.fly ? `<img class="det__fly" src="${ev.fly}" alt="Flyer ${esc(ev.t)}">` : ''}<p class="kick">${ev.wd} ${ev.d} · Einlass ${ev.time}</p><h2 class="sh__t">${esc(ev.t)}</h2>
        ${ev.lu.length ? `<ul class="lu">${ev.lu.map(a => `<li><b>${esc(a[0])}</b><span>${esc(a[1])}</span></li>`).join('')}</ul>` : ''}${ev.note ? `<p class="sh__p">${esc(ev.note)}</p>` : ''}
        <p class="sh__p">Ab 18 · Abendkasse oder Ticket in der App · ${esc(D.addr)}<br>Ticket, Gästeliste und Einladung sind keine Garantie für den Einlass. Hausrecht haben die Türsteher.</p>
        ${tags(ev).length ? `<p class="kick" style="margin-top:14px">Reihe folgen: nur dazu Meldungen</p><div class="fw">${tags(ev).map(x => { const on = follows().includes(x); return `<button class="b${on ? ' b--ink' : ''}" aria-pressed="${on}" data-follow="${x}">${on ? '✓ ' : '+ '}${sName(x)}</button>`; }).join('')}</div>` : ''}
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
        <h3 class="kick rul__h">Bevor du anfragst</h3>${rules()}
        <label class="ok"><input type="checkbox" name="ok" required><span>Verstanden. Ich sage es auch meiner Gruppe.</span></label>
        <button class="b b--red b--wide" type="submit">Anfrage senden ${ARROW}</button>
        <p class="fine">Das Team bestätigt per Meldung. Geburtstag mit Membercard: Flasche aufs Haus ab 4 Freunden.</p></form>`;
    },
    card() {
      const no = me ? me.no : 'RH-0000-0000';
      return `<p class="kick">Membercard</p><div class="mc"><div class="mc__logo">${$('.top__logo').innerHTML}</div><i class="mc__tri"></i><p class="mc__n">${esc(me ? me.n : 'Gast')}</p><p class="mc__no">${no}${me && me.st ? ` · ${me.st.k === 'stud' ? 'STUDI' : 'ABI 27'}` : ''}</p></div>
        <div style="display:grid;grid-template-columns:auto 1fr;gap:16px;align-items:center;margin:18px 0">${qr(no).replace('class="qr"', 'class="qr" style="width:110px;height:110px"')}<p class="sh__p" style="margin:0">Beim Einlass scannen lassen. Damit sammelst du Besuche, löst Gutscheine ein und bist im Gewinnspiel.</p></div>
        ${loyal()}<h3 class="kick" style="color:var(--ink)">Geburtstag mit Freunden</h3><ul class="stf">${D.bday.map(b => `<li><b>${b.n}</b><span>Freunde dabei: ${esc(b.gift)} aufs Haus</span></li>`).join('')}</ul>
        <p class="fine">Travel-Bonus ab 50 km Anreise. Gilt mit gültiger Membercard. Keine Aktion garantiert den Einlass, Hausrecht haben die Türsteher.</p>`;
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
  const tick = () => { document.querySelectorAll('.v.is-on [data-cd], .v.is-on [data-cd2]').forEach(cd => { let s = Math.max(0, (new Date(cd.dataset.cd || cd.dataset.cd2) - Date.now()) / 1000);
    const v = [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, Math.floor(s) % 60]; cd.querySelectorAll('b').forEach((b, i) => b.textContent = String(v[i]).padStart(2, '0')); }); };
  setInterval(tick, 1000);

  /* Klicks */
  document.addEventListener('click', e => {
    const t = e.target;
    const g = t.closest('[data-go]'); if (g) { e.preventDefault(); const n = g.dataset.go; if (g.dataset.k) store.set('stk', g.dataset.k); if (V[n]) { close(); location.hash = n; } else go(n); return; }
    const sk = t.closest('[data-stk]'); if (sk) { store.set('stk', sk.dataset.stk); $('#sheet-body').innerHTML = S.status(sk.dataset.stk); return; }
    if (t.closest('[data-invite]')) { const url = location.href.split('#')[0]; const txt = 'Hol dir die Rush Hour App, dann bekomme ich ein Los mehr, sobald du das erste Mal da bist. Ob du reinkommst, entscheidet die Tür.'; if (!me) return gate(true);
      (navigator.share ? navigator.share({ title: 'Rush Hour', text: txt, url }) : navigator.clipboard.writeText(txt + ' ' + url)).then(() => { toast('Einladung raus. Dein Los kommt, wenn dein Freund das erste Mal an der Tür gescannt wird.'); go('heute'); }).catch(() => {}); return; }
    const fo = t.closest('[data-follow]'); if (fo) { const id = fo.dataset.follow; let l = follows(); l = l.includes(id) ? l.filter(x => x !== id) : [...l, id]; store.set('follow', l);
      toast(l.includes(id) ? `Du folgst ${sName(id)}. Meldungen nur dazu.` : `${sName(id)} entfernt.`);
      document.querySelectorAll(`[data-follow="${id}"]`).forEach(b => { const on = l.includes(id); b.setAttribute('aria-pressed', on); b.classList.toggle('is-on', on); if (b.classList.contains('b')) { b.classList.toggle('b--ink', on); b.textContent = (on ? '✓ ' : '+ ') + sName(id); } else b.querySelector('i').textContent = on ? '✓' : '+'; });
      return; }
    const ef = t.closest('[data-evf]'); if (ef) { if (ef.dataset.evf === '1' && !follows().length) { open(S.reihen()); return; } store.set('evMine', ef.dataset.evf === '1'); return go('events'); }
    const ev = t.closest('[data-ev]'); if (ev) return open(S.ev(ev.dataset.ev));
    const tb = t.closest('[data-t]:not(a)'); if (tb && tb.classList.contains('t')) return open(S.t(tb.dataset.t));
    const hall = t.closest('[data-hall]'); if (hall) { store.set('hall', hall.dataset.hall); if (location.hash !== '#tische') { location.hash = 'tische'; return; } return go('tische'); }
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
      add('book', { t: l.n, s: `${h.name} · ${ev.wd} ${ev.d} · ${step.dataset.step} Pers. · min. ${l.eur} €`, st: 'Angefragt' }); close(); toast('Anfrage ist raus. Kommt zusammen, die Tür entscheidet über den Einlass.'); return go('tische'); }
    if (k === 'bus') { const ev = D.events.find(x => x.iso === fd.get('ev')); if (!store.get('ticket', []).some(x => x.iso === ev.iso)) { toast('Erst für diesen Samstag anmelden, dann gibt es den Bus-Platz.'); return go('events'); } add('bus', { t: 'Gratis-Bus', s: `${ev.d} · ab ${fd.get('city')} · ${step.dataset.step} Platz${step.dataset.step > 1 ? 'e' : ''}`, st: 'Angemeldet' }); toast('Bus-Platz gesichert.'); return go('bus'); }
    if (k === 'status') { me.st = { k: f.dataset.k, u: String(fd.get('u')).trim(), ok: false }; store.set('me', me); $('#sheet-body').innerHTML = S.status(f.dataset.k); toast(f.dataset.k === 'stud' ? 'Ausweis hinterlegt. Am Memberstand zeigen.' : 'Jahrgang freigeschaltet.'); return; }
    close(); toast(k === 'lost' ? 'Verlustmeldung angelegt (Demo).' : 'Anfrage angelegt (Demo).');
  });

  /* Anmeldung */
  const gateEl = $('#gate');
  function gate(show) { gateEl.hidden = !show; if (show) setTimeout(() => gateEl.querySelector('input').focus(), 50); }
  $('#gate-f').addEventListener('submit', e => {
    e.preventDefault(); const fd = new FormData(e.target); const geb = String(fd.get('geb')); const lim = new Date(); lim.setFullYear(lim.getFullYear() - 18);
    if (!geb || new Date(geb) > lim) { toast('Rush Hour ist ab 18.'); return; }
    const acc = { name: norm.name(fd.get('n') + ' ' + fd.get('nn')), geb, tel: norm.tel(fd.get('tel')), mail: norm.mail(fd.get('mail')) }; const hit = known(acc);
    if (hit) { me = hit[1].me; store.set('me', me); gate(false); $('#ini').textContent = me.n.slice(0, 2).toUpperCase(); toast(`${hit[0]} schon bekannt. Du bist wieder in deinem alten Konto.`); go(location.hash.slice(1) || 'heute'); return; }
    me = { since: new Date().toISOString().slice(0, 10), v: 0, n: String(fd.get('n')).trim(), no: 'RH-' + Math.floor(1000 + Math.random() * 9000) + '-' + Math.floor(1000 + Math.random() * 9000) };
    store.set('konten', [...store.get('konten', []), { ...acc, me }]); store.set('me', me); gate(false); $('#ini').textContent = me.n.slice(0, 2).toUpperCase(); toast(`Willkommen, ${me.n}. Deine Membercard ist aktiv.`); go(location.hash.slice(1) || 'heute'); if (!follows().length) setTimeout(() => open(S.reihen()), 400);
  });
  const guest = document.createElement('button'); guest.type = 'button'; guest.className = 'b'; guest.style.cssText = 'border-color:rgb(241 238 232 / .3);color:var(--bg)'; guest.textContent = 'Erst umschauen';
  guest.addEventListener('click', () => { gate(false); if (MEMBERS.includes(location.hash.slice(1))) location.hash = 'heute'; });
  $('#gate-f').appendChild(guest);

  if (me) $('#ini').textContent = me.n.slice(0, 2).toUpperCase();
  go(location.hash.slice(1) || 'heute');
  if (!me && !store.get('seen', false)) { store.set('seen', true); gate(true); }
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
})();

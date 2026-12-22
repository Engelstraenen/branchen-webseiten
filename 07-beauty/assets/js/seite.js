/* Alles außerhalb der Bühne: Menü, Preise, Rückrechner, Buchung, Karte nach Einwilligung, Schaubilder */
(() => {
  const E = window.ELAN, B = E.beh, $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
  const euro = n => n.toLocaleString('de-DE', { maximumFractionDigits: 0 }) + ' €', TAG = 864e5;
  const datum = (d, o = { weekday: 'short', day: 'numeric', month: 'long' }) => d.toLocaleDateString('de-DE', o);
  const heute = new Date(); heute.setHours(12, 0, 0, 0);
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

  // Kopf und Menü
  const kopf = $('.kopf'), burger = $('.burger'), menue = $('.menue'), karte = $('#karte');
  const dicht = () => { const unten = karte ? karte.offsetTop + karte.offsetHeight - 80 : 10; kopf.classList.toggle('kopf--dicht', scrollY > unten - (karte ? 0 : 0)); };
  addEventListener('scroll', dicht, { passive: true }); dicht();
  const auf = an => { menue.classList.toggle('menue--auf', an); burger.setAttribute('aria-expanded', an); burger.setAttribute('aria-label', an ? 'Menü schließen' : 'Menü öffnen'); menue.inert = !an; document.documentElement.style.overflow = an ? 'hidden' : ''; };
  burger.addEventListener('click', () => auf(burger.getAttribute('aria-expanded') !== 'true'));
  menue.addEventListener('click', e => e.target.closest('a') && auf(false)); addEventListener('menuezu', () => auf(false));
  addEventListener('keydown', e => { if (e.key === 'Escape' && burger.getAttribute('aria-expanded') === 'true') { auf(false); burger.focus(); } });
  matchMedia('(min-width:1081px)').addEventListener('change', () => auf(false));

  // Faden
  const faden = $('.faden');
  if (faden) { const f = () => { const r = faden.getBoundingClientRect(); faden.style.setProperty('--zug', Math.min(1, Math.max(0, (innerHeight * .72 - r.top) / r.height)).toFixed(4)); }; addEventListener('scroll', f, { passive: true }); f(); }
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('gesehen'); io.unobserve(e.target); } }), { threshold: .15 });
  $$('[data-sehen]').forEach(e => io.observe(e));

  // Preise
  const liste = $('#preisliste'), blatt = $('#blatt');
  if (liste) {
    let art = 'dauer'; const monat = b => (b.wochen > 40 && b.zone !== 'koerper' ? b.preis : b.preis) / (b.wochen / 4.35);
    const zeilen = $$('.zeile', liste), log = w => 6 + 94 * Math.log(w / 1.6) / Math.log(130 / 1.6);
    const balken = () => { const max = Math.max(...zeilen.map(z => monat(B[z.dataset.b]))); zeilen.forEach(z => { const b = B[z.dataset.b]; $('i', z).style.setProperty('--w', art === 'dauer' ? log(b.wochen) : Math.max(3, monat(b) / max * 100)); $('.balken span', z).textContent = art === 'dauer' ? (b.zone === 'koerper' && b.wochen > 40 ? b.haelt : 'hält ' + b.haelt) : b.wochen > 40 && b.zone === 'koerper' ? 'je Sitzung, 6–8 nötig' : 'rund ' + euro(monat(b)) + ' pro Monat'; }); };
    $$('.umschalt button').forEach(k => k.addEventListener('click', () => { art = k.dataset.art; $$('.umschalt button').forEach(x => x.setAttribute('aria-pressed', x === k)); balken(); }));
    const zeige = (id, ruf) => {
      const b = B[id]; zeilen.forEach(z => z.setAttribute('aria-expanded', z.dataset.b === id));
      blatt.innerHTML = `<div class="blatt__kopf"><h3>${b.name}</h3><p>${E.namen[b.zone]}</p></div><dl>
        <div><dt>Preise</dt><dd><span>${b.zone === 'koerper' && b.wochen > 40 ? 'Je Sitzung' : 'Behandlung'}</span><b>${euro(b.preis)}</b></dd><dd><span>Auffrischung</span><b>${b.wieder}</b></dd></div>
        <div><dt>Dauer</dt><dd>ca. ${b.min} Minuten</dd><dd>mit Beratung und Nachsorge</dd></div>
        <div><dt>So geht es weiter</dt>${b.plan.map(p => `<dd><span>${p[0]}</span></dd><dd>${p[1]}</dd>`).join('')}</div>
        <div><dt>Beratung und Test</dt><dd>Beratung kostenlos</dd><dd>${b.test}</dd></div></dl>
        <a class="knopf" href="#termin" data-buche="${id}">${b.name.split(' ')[0]} buchen</a>`;
      const klein = matchMedia('(max-width:1080px)').matches, z = zeilen.find(z => z.dataset.b === id); if (klein) z.parentNode.after(blatt); else $('.preise').append(blatt);
      if (ruf && klein) z.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    };
    zeilen.forEach(z => z.addEventListener('click', () => zeige(z.dataset.b, true))); balken(); zeige('microblading');
    let kl = innerWidth < 1081; addEventListener('resize', () => { if (kl !== innerWidth < 1081) { kl = !kl; zeige(zeilen.find(z => z.getAttribute('aria-expanded') === 'true').dataset.b); } });
  }

  // Rückrechner
  const rr = $('#rueckform');
  if (rr) {
    const dF = rr.elements.tag, d0 = new Date(+heute + 98 * TAG); while (d0.getDay() !== 6) d0.setDate(d0.getDate() + 1); dF.value = iso(d0); dF.min = iso(new Date(+heute + TAG));
    const rechne = () => {
      const [j, m, t] = dF.value.split('-').map(Number), ziel = dF.value ? new Date(j, m - 1, t, 12) : null, aus = $('#zeitstrahl'); if (!ziel || isNaN(ziel)) return;
      const wahl = $$('input[name=b]:checked', rr).map(i => i.value), p = [];
      wahl.forEach(id => {
        const b = B[id], d = new Date(+ziel - b.vorlauf * TAG), sp = d < heute;
        const statt = { microblading: 'lamination', powder: 'lamination', lipblush: 'hydra', eyeliner: 'lifting', laser: 'waxing', needling: 'hydra', peeling: 'hydra' }[id];
        p.push({ d, sp, k: b.name, t: sp ? `Dafür reicht die Zeit nicht mehr.${statt ? ' Nimm für diesen Termin ' + B[statt].name + '.' : ''}` : b.warum });
        if (!sp && b.plan[0][0] === 'Nachbehandlung') p.push({ d: new Date(+d + (id === 'lipblush' ? 56 : 45) * TAG), k: 'Nachbehandlung ' + b.name, t: 'Wir füllen Lücken und passen den Ton an. Im Preis enthalten.' });
      });
      const erst = p.filter(x => !x.sp).sort((a, b) => a.d - b.d)[0];
      if (erst && wahl.some(id => /48/.test(B[id].test) && !(+ziel - B[id].vorlauf * TAG < +heute))) { const d = new Date(Math.max(+erst.d - 7 * TAG, +heute)); p.push({ d, k: 'Beratung und Farbtest', t: 'Mindestens 48 Stunden vor der ersten Behandlung, besser eine Woche.' }); }
      p.sort((a, b) => a.d - b.d); p.push({ d: ziel, ziel: 1, k: rr.elements.anlass.value, t: p.length ? 'Alles verheilt, nichts gerötet.' : 'Wähle mindestens eine Behandlung.' });
      aus.innerHTML = p.map(x => `<li class="${x.sp ? 'spaet' : x.ziel ? 'ziel' : ''}"><time datetime="${iso(x.d)}">${x.sp ? 'zu knapp' : datum(x.d)}</time><div><b>${x.k}</b>${x.t}</div></li>`).join('');
    };
    rr.addEventListener('input', rechne); rr.addEventListener('submit', e => e.preventDefault()); rechne();
  }

  // Buchung: Demo, es wird nichts übertragen
  const bf = $('#buchform');
  if (bf) {
    const F = bf.elements, tage = $('.tage', bf), zeiten = $('.zeiten', bf); let look = '';
    let d = new Date(heute), n = 0; while (n < 14) { d = new Date(+d + TAG); if (d.getDay() === 0) continue; const zu = d.getDay() === 1 || (d.getMonth() === 11 && d.getDate() > 23 && d.getDate() < 27) || (d.getMonth() === 0 && d.getDate() === 1); tage.insertAdjacentHTML('beforeend', `<label><input type="radio" name="tag" value="${iso(d)}" ${zu ? 'disabled' : ''}><span><small>${datum(d, { weekday: 'short' })}</small><br>${datum(d, { day: 'numeric', month: 'numeric' })}</span></label>`); n++; }
    const slots = () => { const v = F.tag.value; if (!v) return; const s = +v.replaceAll('-', '') % 97; const h = ['9:00', '10:30', '12:00', '13:30', '15:00', '16:30', '18:00']; zeiten.innerHTML = h.map((z, i) => `<label><input type="radio" name="zeit" value="${z}" ${(s + i * 3) % 5 < 2 ? 'disabled' : ''}><span>${z}</span></label>`).join(''); };
    const zettel = () => { const b = B[F.beh.value]; $('#z-beh').textContent = b.name + (look ? ` (${look})` : ''); $('#z-min').textContent = `ca. ${b.min} Min.`; $('#z-tag').textContent = F.tag.value ? datum(new Date(F.tag.value + 'T12:00')) + (F.zeit?.value ? ', ' + F.zeit.value + ' Uhr' : '') : 'noch offen'; const a = Math.min(50, b.preis); $('#z-an').textContent = euro(a); $('#z-rest').textContent = euro(b.preis - a); $('#z-test').textContent = b.test + '.'; };
    bf.addEventListener('change', e => { if (e.target.name === 'tag') slots(); if (e.target.name === 'beh') look = ''; zettel(); });
    const setze = (id, l = '') => { F.beh.value = id; look = l; zettel(); };
    document.addEventListener('click', e => { const a = e.target.closest('[data-buche]'); if (a) setze(a.dataset.buche); });
    addEventListener('buche', e => { setze(e.detail.beh, e.detail.text); $('#termin').scrollIntoView({ behavior: 'smooth' }); });
    const q = new URLSearchParams(location.search).get('b'); if (q && B[q]) setze(q);
    bf.addEventListener('submit', e => {
      e.preventDefault(); if (F.website.value) return; const f = $('.fehler', bf); let m = '', ziel;
      $$('[aria-invalid]', bf).forEach(x => x.removeAttribute('aria-invalid'));
      if (!F.tag.value) [m, ziel] = ['Wähle einen Tag.', $('input[name=tag]:not(:disabled)', bf)]; else if (!F.zeit?.value) [m, ziel] = ['Wähle eine Uhrzeit.', $('input[name=zeit]:not(:disabled)', bf)];
      else if (F.name.value.trim().length < 2) [m, ziel] = ['Trage deinen Namen ein.', F.name]; else if (!/^\S+@\S+\.\S{2,}$/.test(F.mail.value)) [m, ziel] = ['Die E-Mail-Adresse stimmt noch nicht.', F.mail]; else if (!F.ok.checked) [m, ziel] = ['Bestätige die Terminregeln.', F.ok];
      f.textContent = m; if (m) { ziel.setAttribute('aria-invalid', true); ziel.focus(); return; }
      const b = B[F.beh.value], [h, mi] = F.zeit.value.split(':').map(Number), s = new Date(F.tag.value + 'T00:00'); s.setHours(h, mi); const en = new Date(+s + b.min * 6e4), z = x => iso(x).replaceAll('-', '') + 'T' + String(x.getHours()).padStart(2, '0') + String(x.getMinutes()).padStart(2, '0') + '00';
      const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Atelier Elan//Demo//DE', 'BEGIN:VEVENT', 'UID:' + z(s) + '@atelier-elan.example', 'DTSTAMP:' + z(new Date()), 'DTSTART:' + z(s), 'DTEND:' + z(en), 'SUMMARY:' + b.name + ' (Demo-Termin)', 'LOCATION:Atelier Élan\\, Ratingen', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
      const o = document.createElement('div'); o.className = 'fertig'; o.tabIndex = -1; o.innerHTML = `<h3>${b.name} am ${datum(s)} um ${F.zeit.value} Uhr</h3><p>Das ist eine Demo: Es wurde nichts verschickt und nichts abgebucht. Im echten Studio käme jetzt der Link für die Anzahlung von ${euro(Math.min(50, b.preis))} per E-Mail. ${b.test}.</p><a class="knopf" download="atelier-elan-termin.ics" href="data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}">In den Kalender</a>`;
      $('.buchung').replaceChildren(o); o.focus({ preventScroll: true }); $('#termin').scrollIntoView({ behavior: 'smooth' });
    });
    zettel();
  }

  // Stadtplan erst nach Einwilligung
  const plan = $('.plan'); if (plan) $('button', plan).addEventListener('click', () => { plan.innerHTML = '<iframe title="Stadtplan Ratingen Mitte" src="https://www.openstreetmap.org/export/embed.html?bbox=6.838%2C51.292%2C6.862%2C51.304&layer=mapnik"></iframe>'; });

  // Stimmen
  const st = $$('.stimmen blockquote'); if (st.length) { let i = 0, uhr; const zeig = n => { st[i].classList.remove('an'); i = (n + st.length) % st.length; st[i].classList.add('an'); st.forEach((b, j) => b.setAttribute('aria-hidden', j !== i)); }; const start = () => uhr = setInterval(() => zeig(i + 1), 7000); const halt = $('#stimmehalt'); zeig(0); start(); $('#stimmeweiter').addEventListener('click', () => { zeig(i + 1); clearInterval(uhr); if (halt.textContent === 'Anhalten') start(); }); halt.addEventListener('click', () => { if (halt.textContent === 'Anhalten') { clearInterval(uhr); halt.textContent = 'Weiterlaufen'; } else { start(); halt.textContent = 'Anhalten'; } }); }

  // Auge mit Wimpern: Lifting, Extensions, Eyeliner
  const AUGE = art => {
    const n = art === 'extensions' ? 46 : 26, L = art === 'extensions' ? 50 : art === 'lifting' ? 42 : 24, o = [], P = t => { const u = 1 - t; return [u * u * u * 40 + 3 * u * u * t * 92 + 3 * u * t * t * 196 + t * t * t * 262, u * u * u * 118 + 3 * u * u * t * 40 + 3 * u * t * t * 38 + t * t * t * 108]; };
    for (let i = 0; i < n; i++) { const t = .06 + .9 * i / (n - 1), [x, y] = P(t), w = -2.25 + t * 1.75, l = L * (.62 + .5 * Math.sin(Math.PI * (.12 + .78 * t))), k = art === 'natur' || art === 'eyeliner' ? .2 : .62; const cx = x + Math.cos(w + k * .2) * l * .55, cy = y + Math.sin(w) * l * .3; o.push(`M${x.toFixed(1)} ${y.toFixed(1)}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${(x + Math.cos(w) * l * (k > .5 ? .8 : 1)).toFixed(1)} ${(y + Math.sin(w) * l).toFixed(1)}`); }
    const strich = art === 'eyeliner' ? '<path d="M40 118C92 36 196 32 262 106L296 84C276 118 262 118 256 112C196 50 96 52 40 118Z" fill="#2a2530"/>' : '';
    return `<svg viewBox="0 0 320 170" aria-hidden="true" fill="none" stroke="#2a2530" stroke-linecap="round"><circle cx="152" cy="98" r="33" fill="#a39678" stroke="none"/><circle cx="152" cy="98" r="14" fill="#2a2530" stroke="none"/><circle cx="143" cy="88" r="5" fill="#fff" stroke="none"/><path d="M40 118C92 40 196 38 262 108C200 160 100 158 40 118Z" stroke-width="2.4"/><path d="M52 86C100 14 206 14 272 84" style="stroke:var(--akzent-text)" stroke-width="1.4"/>${strich}<path d="${o.join('')}" stroke-width="${art === 'extensions' ? 1.7 : 1.9}"/></svg>`;
  };
  $$('[data-auge]').forEach(e => e.insertAdjacentHTML('afterbegin', AUGE(e.dataset.auge)));
  $$('.wimpernproben').forEach(g => g.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; $$('button', g).forEach(x => x.setAttribute('aria-pressed', x === b)); const t = B[b.dataset.auge], w = $('#wimpernwerte'); if (w) w.innerHTML = `<li><b>${t.name}</b><span>${euro(t.preis)}</span></li><li><b>Dauer</b><span>${t.min} Minuten</span></li><li><b>Hält</b><span>${t.haelt}</span></li>`; }));

  // Schaubild Heilung (Brauen, Lippen)
  const h = $('#heilung');
  if (h) {
    const lippe = h.dataset.art === 'lippen', c = $('canvas', h), x = c?.getContext('2d'), r = $('input', h);
    const ST = lippe ? [[0, 1.25, 'Direkt danach', 'Die Farbe wirkt kräftig, die Lippen sind leicht geschwollen. Das geht über Nacht zurück.'], [2, 1.1, 'Spannen und Schälen', 'Die oberste Schicht löst sich. Nicht zupfen, alle zwei Stunden Pflege auftragen.'], [6, .35, 'Fast weg', 'Unter der neuen Haut ist der Ton kaum zu sehen. Das ist normal und bleibt nicht so.'], [21, .6, 'Die Farbe kommt zurück', 'Der Ton zieht wieder an, zuerst in der Mitte der Lippen.'], [42, .78, 'Endton', 'Jetzt siehst du, was bleibt. In der Nachbehandlung gleichen wir helle Stellen aus.']]
      : [[0, 1.2, 'Direkt danach', 'Bis zu 40 Prozent dunkler als das Endergebnis. Plane keine Fotos für diese Woche.'], [4, 1.05, 'Es schuppt', 'Feine Schüppchen lösen sich. Nicht kratzen, nicht nass werden lassen.'], [9, .38, 'Zu hell', 'Neue Haut liegt wie Milchglas über den Härchen. Fast alle rufen uns an Tag 9 an.'], [21, .62, 'Die Farbe kommt zurück', 'Die Haut wird klarer, die Zeichnung tritt wieder hervor.'], [38, .8, 'Endergebnis', 'Der Ton steht. Ab der sechsten Woche füllen wir in der Nachbehandlung Lücken.']];
    const wert = t => { for (let i = 1; i < ST.length; i++) if (t <= ST[i][0]) { const a = ST[i - 1], b = ST[i], f = (t - a[0]) / (b[0] - a[0]); return a[1] + (b[1] - a[1]) * f * f * (3 - 2 * f); } return ST.at(-1)[1]; };
    const kurve = $('.kurve', h), pt = t => [60 + t / 42 * 600, 200 - wert(t) * 135];
    kurve.innerHTML = `<path d="M60 200H660" stroke="#8d86a0"/><path d="M${Array.from({ length: 85 }, (_, i) => pt(i / 2).map(v => v.toFixed(1)).join(' ')).join('L')}" fill="none" style="stroke:var(--akzent)" stroke-width="3"/>${[0, 7, 14, 21, 28, 42].map(t => `<text x="${60 + t / 42 * 600}" y="228" text-anchor="middle">${t ? 'Tag ' + t : 'heute'}</text>`).join('')}<circle r="9" style="fill:var(--akzent-text)"/>`;
    const male = () => { const t = +r.value, w = wert(t), s = ST.filter(q => q[0] <= t).at(-1); $('output', h).textContent = `Tag ${t}: ${s[2]}`; $('output+p', h).textContent = s[3]; const [a, b] = pt(t), k = $('circle', kurve); k.setAttribute('cx', a); k.setAttribute('cy', b); r.setAttribute('aria-valuetext', `Tag ${t}, ${s[2]}`);
      if (c) { x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = '#d8b19a'; x.fillRect(0, 0, c.width, c.height); if (t < 6) { x.fillStyle = `rgba(190,80,70,${.16 * (1 - t / 6)})`; x.fillRect(0, 0, c.width, c.height); } x.setTransform(2.2, 0, 0, 2.2, -2425 * 2.2, -385 * 2.2); Brauen.male(x, { form: 'natur', farbe: 'mokka', seiten: ['r'], stark: Math.min(1, w * .82), schatten: w > .9 }); }
      const lp = $('#lippenfarbe', h); if (lp) lp.style.opacity = Math.min(1, w * .8); };
    r.addEventListener('input', male); male();
  }

  // Schaubild Hautschichten
  const sch = $('#schichten');
  if (sch) { const T = { hydra: [.02, 'Hydrafacial', 'Bleibt auf der Hornschicht: Wasserwirbel lösen Talg und tragen Serum ein. Keine Ausfallzeit.'], peeling: [.08, 'Chemisches Peeling', 'Fruchtsäure löst die Kittsubstanz zwischen den oberen Zellen. Bis zu sieben Tage feine Schuppung.'], needling: [.5, 'Microneedling', 'Nadeln bis 0,5 Millimeter reizen die Lederhaut. Sie bildet neues Kollagen, sichtbar nach vier bis sechs Wochen.'] };
    const y = mm => 70 + (mm < .1 ? mm / .1 * 90 : 90 + (mm - .1) / .5 * 190); const nadeln = $('#nadeln');
    const zeig = id => { $$('button', sch).forEach(b => b.setAttribute('aria-pressed', b.dataset.t === id)); const [mm, , t] = T[id]; $('p', sch).textContent = t; const tief = y(mm); nadeln.innerHTML = id === 'needling' ? Array.from({ length: 9 }, (_, i) => `<path d="M${170 + i * 45} 40L${174 + i * 45} ${tief}L${178 + i * 45} 40Z" style="fill:var(--akzent-text)"/>`).join('') : `<rect x="150" y="64" width="400" height="${tief - 64}" style="fill:var(--akzent)" opacity=".55"/>`; nadeln.insertAdjacentHTML('beforeend', `<path d="M150 ${tief}H604" style="stroke:var(--akzent-text)" stroke-dasharray="5 5"/><text x="604" y="${tief + 20}" text-anchor="end" style="font-weight:600">${mm.toLocaleString('de-DE')} mm</text>`); };
    sch.addEventListener('click', e => { const b = e.target.closest('button'); if (b) zeig(b.dataset.t); }); zeig('needling'); }

  // Schaubild Laser
  const la = $('#laser');
  if (la) { const r = $('input', la), g = $('g', la); let s = 7; const R = Array.from({ length: 170 }, () => { s = (s * 16807) % 2147483647; const a = s / 2147483647; s = (s * 16807) % 2147483647; const b = s / 2147483647; s = (s * 16807) % 2147483647; return [30 + a * 600, 40 + b * 250, s / 2147483647]; });
    g.innerHTML = R.map(q => `<path d="M${q[0].toFixed(0)} ${q[1].toFixed(0)}q4 -14 ${(10 + q[2] * 6).toFixed(0)} -24" stroke="#2a2530" stroke-width="1.8" fill="none" stroke-linecap="round" style="transition:opacity .4s"/>`).join(''); const ps = $$('path', g);
    const m = () => { const n = +r.value, rest = Math.max(.14, Math.pow(.78, n)); ps.forEach((p, i) => p.style.opacity = R[i][2] < rest ? 1 : 0); $('output', la).textContent = n ? `Nach Sitzung ${n}: rund ${Math.round((1 - rest) * 100)} % weniger` : 'Vor der ersten Sitzung'; $('output+p', la).textContent = n === 0 ? 'Rasiere dich am Tag vorher. Nicht zupfen, nicht wachsen: Der Laser braucht die Wurzel.' : n < 4 ? 'Pro Sitzung trifft der Laser nur die Haare, die gerade wachsen. An den Beinen ist das etwa jedes fünfte.' : n < 7 ? 'Was nachkommt, ist feiner und heller. Die Abstände werden länger, sechs bis acht Wochen.' : 'Der Rest bleibt fein. Ein bis zwei Sitzungen im Jahr halten das Ergebnis.'; };
    r.addEventListener('input', m); m(); }
})();

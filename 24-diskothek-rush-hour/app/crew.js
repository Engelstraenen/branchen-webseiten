/* Freunde und Verabreden: Freunde hinzufügen, sehen, wer zu einem Event kommt, einladen und in der Gruppe über Zeit und Treffpunkt abstimmen.
   Vorschau: Freunde und Antworten sind Beispiele, es wird nichts gesendet. */
(() => {
  const { $, esc, store, toast, V, S, full, voll, zu, ic, merke, banner } = RH, sp = RH.spotted;
  const NAME = { nina: 'Nina', ben: 'Ben', ...Object.fromEntries(sp.LEUTE.map(p => [p.id, p.n])) };
  const n = id => id === 'ich' ? 'Du' : NAME[id], ges = id => `<img class="vb__g" src="${id === 'ich' ? RH.bild() : `img/f-${id}.webp`}" alt="" draggable="false">`;
  const liste = l => l.length < 2 ? (l[0] || '') : l.slice(0, -1).join(', ') + ' und ' + l.at(-1);
  const ORTE = ['Vor dem Eingang', 'Garderobe', 'Bar Arena', 'Cuba Garden'], TUER = 'Die Verabredung ist kein Eintritt. Die Tür entscheidet bei jedem einzeln, Hausrecht haben die Türsteher.';
  const PLUS = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7M2.500 20c0-4 2.500-6 6.500-6s6.500 2 6.500 6M19 8v6M16 11h6"/></svg>';

  /* ---------- Freunde ---------- */
  const demo = () => !!RH.ich()?.demo, block = () => store.get('sp_block', []);
  const freunde = () => RH.ich() ? store.get('fr', demo() ? ['sara', 'emma', 'jonas', 'tim', 'lea'] : []).filter(x => !block().includes(x)) : [];
  const anfragen = () => RH.ich() ? store.get('fr_neu', ['noah']).filter(x => !freunde().includes(x) && !block().includes(x)) : [];
  const gefragt = () => store.get('fr_an', []), zeigt = () => store.get('fr_zeig', true);
  const alter = { nina: 21, ben: 24 }, jahre = id => alter[id] || sp.person(id).a;
  const vorschlag = () => { const t = store.get('sp_treffer', []).map(x => x.id); return [...t.map(x => [x, 'Aus deinen Spotted-Treffern']), ...(demo() ? [['nina', 'Mit Sara und Emma befreundet'], ['ben', 'Kam über deine Einladung']] : [['sara', 'War am 19.12. auch da'], ['jonas', 'War am 19.12. auch da']])].filter(([x], i, l) => !freunde().includes(x) && !anfragen().includes(x) && !block().includes(x) && l.findIndex(y => y[0] === x) === i); };
  const dazu = id => { store.set('fr', [...freunde().filter(x => x !== id), id]); store.set('fr_an', gefragt().filter(x => x !== id)); store.set('fr_neu', store.get('fr_neu', ['noah']).filter(x => x !== id)); merke('freund', { mit: n(id) }); frisch(); };
  const zeile = (id, text, rechts) => `<li><span>${ges(id)}<span><b>${n(id)}, ${jahre(id)}</b><small>${text}</small></span>${rechts}</span></li>`;
  function freundeBlatt() { if (!RH.ich()) return RH.anmelden(); const f = freunde(), a = anfragen(), v = vorschlag(), e = naechstes();
    RH.open(`<div id="vb-fr"><p class="kick">Nur wer zustimmt</p><h2 class="sh__t">Freunde</h2>
      ${a.length ? `<h3 class="vb__h">Anfragen</h3><ul class="li vb__l">${a.map(x => zeile(x, 'Möchte dich als Freund', `<button data-frnein="${x}" aria-label="${n(x)} ablehnen">${ic('x')}</button><button class="vb__r" data-frja="${x}">Annehmen</button>`)).join('')}</ul>` : ''}
      <div class="vb__qr">${RH.qr('freund' + RH.ich().no)}<div><b>Ihr steht nebeneinander?</b><p>Zeig deinen Code. Einmal scannen, und ihr seid befreundet.</p></div></div>
      ${v.length ? `<h3 class="vb__h">Vielleicht kennst du</h3><ul class="li vb__l">${v.map(([x, t]) => zeile(x, t, gefragt().includes(x) ? '<em>Angefragt</em>' : `<button class="vb__r" data-frfrag="${x}">Anfragen</button>`)).join('')}</ul>` : ''}
      <h3 class="vb__h">Deine Freunde <i>${f.length}</i></h3>${f.length ? `<ul class="li vb__l">${f.map(x => zeile(x, { ja: `Kommt ${e.wd} ${e.d}`, vl: `Vielleicht ${e.wd} ${e.d}`, '': 'Hat noch nichts gesagt' }[kommt(x, e.iso)], `<button data-frweg="${x}" aria-label="${n(x)} entfernen">${ic('x')}</button>`)).join('')}</ul>` : '<p class="sh__p">Noch keine. Zeig deinen Code, frag jemanden an oder schick den Link.</p>'}
      <button class="b b--wide b--ink" data-invite>Einladungslink teilen</button>
      <label class="ok vb__ok"><input type="checkbox" data-frzeig ${zeigt() ? 'checked' : ''}><span>Freunde dürfen sehen, wann ich komme</span></label>
      <p class="fine">Andere Gäste sehen das nie. Entfernst du jemanden, erfährt die Person es nicht. Beispielpersonen, es wird nichts gesendet.</p></div>`); }
  const blattNeu = () => { if ($('#sheet').classList.contains('is-on') && $('#vb-fr')) { const s = $('.sheet__in').scrollTop; freundeBlatt(); $('.sheet__in').scrollTop = s; } };

  /* ---------- Wer kommt ---------- */
  const evs = () => RH.events().filter(e => new Date(`${e.iso}T${e.time}:00`).getTime() + 6 * 36e5 > Date.now()), naechstes = () => evs()[0] || RH.events()[0], ev = iso => RH.events().find(e => e.iso === iso);
  /* Beispiel: feste Verteilung je Nacht, damit nichts springt */
  const PLAN = [['ja', 'ja', 'ja', 'vl', 'vl', 'ja'], ['ja', 'vl', 'ja', 'ja', 'ja', ''], ['vl', 'ja', 'vl', '', '', 'ja'], ['ja', '', 'ja', 'vl', '', ''], ['', 'vl', '', '', 'ja', '']], REIHE = ['sara', 'emma', 'jonas', 'tim', 'lea', 'noah'];
  const kommt = (id, iso) => { const g = store.get('fr_antw', {})[iso + id]; if (g) return g; const i = evs().findIndex(e => e.iso === iso), k = REIHE.indexOf(id); return k < 0 ? (i === 0 ? 'vl' : '') : (PLAN[Math.max(0, i) % 5][k] || ''); };
  const wer = (iso, w) => freunde().filter(x => kommt(x, iso) === w);
  const ich = iso => store.get('dabei', {})[iso] || '', gruppe = iso => store.get('gruppen', {})[iso];
  const gruppeAn = (iso, f) => { const g = store.get('gruppen', {}); if (!g[iso]) return; f(g[iso]); g[iso].chat = g[iso].chat.slice(-80); store.set('gruppen', g); };
  /* Einladung, die auf dich wartet (Beispielkonto) */
  const einladung = iso => { const e = evs()[1]; return demo() && e && e.iso === iso && !store.get('einl_weg', []).includes(iso) && !gruppe(iso) ? { von: 'jonas', mit: ['jonas', 'tim'], zeit: zeiten(e)[1], ort: 'Vor dem Eingang' } : null; };
  const setzIch = (iso, w) => { const d = store.get('dabei', {}); w ? d[iso] = w : delete d[iso]; store.set('dabei', d); if (w === 'ja') merke('dabei', { was: ev(iso).t }); frisch(); };
  const zeiten = e => { const [h, m] = e.time.split(':').map(Number); return [0, 30, 60, 90].map(p => { const x = h * 60 + m + p; return `${String(Math.floor(x / 60) % 24).padStart(2, '0')}:${String(x % 60).padStart(2, '0')}`; }); };
  const tag = e => `${e.wd} ${e.d}`;

  const koepfe = l => `<span class="vb__ks">${l.slice(0, 4).map(ges).join('')}</span>`;
  /* Zeile im Event und auf der Startseite */
  const text = iso => { const g = gruppe(iso), l = wer(iso, 'ja'), a = einladung(iso); if (g) return [`Um ${g.zeit}, ${g.ort}`, `Mit ${liste(g.mit.map(n))}`]; if (a) return [`${n(a.von)} lädt dich ein`, `${a.zeit}, ${a.ort}`]; if (!RH.ich()) return ['Wer kommt mit?', 'Mit Freunden verabreden']; if (!l.length) return [ich(iso) === 'ja' ? 'Du bist dabei' : 'Wer kommt mit?', freunde().length ? 'Noch keiner hat zugesagt' : 'Hol deine Freunde dazu']; return [ich(iso) === 'ja' ? 'Du bist dabei' : 'Wer kommt mit?', `${liste(l.length > 3 ? [...l.slice(0, 2).map(n), `${l.length - 2} weitere`] : l.map(n))} ${l.length > 1 ? 'kommen' : 'kommt'}`]; };
  const balken = iso => { const g = gruppe(iso), a = einladung(iso), t = text(iso), l = g ? g.mit : a ? a.mit : wer(iso, 'ja'); return `<button class="vb__b${g || a ? ' vb__b--an' : ''}" data-vb="${iso}">${l.length ? koepfe(l) : `<span class="vb__pl">${PLUS}</span>`}<span><b>${esc(t[0])}</b><small>${esc(t[1])}</small></span>${ic('chat')}</button>`; };
  RH.crew = { name: n, chat, gruppen: () => evs().filter(e => gruppe(e.iso)).map(e => { const g = gruppe(e.iso), m = g.chat.at(-1); return { iso: e.iso, t: `${e.t} · ${tag(e)}`, mit: g.mit, letzte: !m ? `Um ${g.zeit}, ${g.ort}` : m.ab || m.sys || `${n(m.w)}: ${m.t}` }; }),
    einladungen: () => evs().map(e => [e, einladung(e.iso)]).filter(x => x[1]).map(([e, a]) => ({ iso: e.iso, tag: tag(e), ...a })), balken, freunde, anfragen, naechstes, zahl: iso => wer(iso, 'ja').length, koepfe: iso => koepfe(wer(iso, 'ja')), istFreund: id => freunde().includes(id), offen: () => evs().filter(e => gruppe(e.iso) || einladung(e.iso)).map(e => e.iso) };
  const frisch = () => { if (['heute', 'events'].includes(RH.wo())) document.querySelectorAll('.v.is-on [data-vbz]').forEach(z => { z.innerHTML = z.dataset.vbz === 'liste' ? RH.crew.heute() : RH.crew.zeile(z.dataset.vbz); }); };
  RH.crew.heute = () => { const a = naechstes(); if (!a) return ''; const l = [a.iso, ...RH.crew.offen().filter(x => x !== a.iso)].slice(0, 2); return l.map(i => `<p class="kick vb__d">${tag(ev(i))} · ${esc(ev(i).t)}</p>${balken(i)}`).join(''); };
  RH.crew.zeile = iso => { const g = gruppe(iso), w = ich(iso), z = wer(iso, 'ja'); return g ? `<span class="vb__zl"><b>Verabredet um ${g.zeit}</b></span>` : z.length || w === 'ja' ? `<span class="vb__zl">${koepfe([...(w === 'ja' ? ['ich'] : []), ...z])}<b>${w === 'ja' ? 'Du bist dabei' : z.length > 1 ? z.length + ' Freunde dabei' : n(z[0]) + ' ist dabei'}</b></span>` : ''; };

  /* ---------- 11A: Du ziehst dich zu deinen Freunden ---------- */
  let da = null;
  function seite(iso) { if (!RH.ich()) return RH.anmelden(); if (gruppe(iso)) return chat(iso); RH.close(); const alle = evs(), a = freunde(); da = { i: Math.max(0, alle.findIndex(e => e.iso === iso)), alle };
    voll(`<div class="vb"><header><button data-zurueck aria-label="Zurück">${ic('back')}</button><b>Wer kommt?</b><button class="vb__fb" data-freunde>${PLUS}<span>Freunde</span>${anfragen().length ? `<em>${anfragen().length}</em>` : ''}</button></header>
      <div class="vb__f"></div><nav class="vb__n" aria-label="Event wählen"><button data-vbe="-1" aria-label="Voriges Event">${ic('back')}</button><p aria-live="polite"><b></b><span></span></p><button data-vbe="1" aria-label="Nächstes Event" class="vb__vor">${ic('back')}</button></nav>
      <div class="vb__z" id="vb-ja"><h3></h3></div><div class="vb__z vb__z--v" id="vb-vl"><h3></h3></div><div class="vb__u"></div>
      ${[...REIHE, 'nina', 'ben'].map(x => `<div class="vb__p" data-p="${x}">${ges(x)}${n(x)}</div>`).join('')}<button class="vb__p vb__ich" data-vbich aria-label="Ich bin dabei. Ziehen oder antippen.">${ges('ich')}Du</button></div>`);
    griff(); zeig(true); }
  const el = s => full.querySelector(s);
  function griff() { const m = el('.vb__ich'), w = el('.vb'); let an = null, zug = false; const xy = e => { const r = w.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    const ziel = ([x, y]) => { for (const [s, k] of [['#vb-vl', 'vl'], ['#vb-ja', 'ja']]) { const b = el(s); if (x >= b.offsetLeft && x < b.offsetLeft + b.offsetWidth && y >= b.offsetTop && y < b.offsetTop + b.offsetHeight) return k; } return y < el('.vb__u').offsetTop ? 'ja' : ''; };
    m.addEventListener('pointerdown', e => { an = xy(e); zug = false; da.gezogen = false; m.setPointerCapture(e.pointerId); });
    m.addEventListener('pointermove', e => { if (!an) return; const p = xy(e); if (!zug && Math.hypot(p[0] - an[0], p[1] - an[1]) < 7) return; zug = da.gezogen = true; m.classList.add('zieht'); m.classList.remove('wartet'); m.style.transform = `translate(${p[0] - 30}px,${p[1] - 30}px)`; const z = ziel(p); el('#vb-ja').classList.toggle('ziel', z === 'ja'); el('#vb-vl').classList.toggle('ziel', z === 'vl'); });
    const los = (e, gilt) => { if (an && zug) { m.classList.remove('zieht'); w.querySelectorAll('.ziel').forEach(x => x.classList.remove('ziel')); gilt ? sagIch(ziel(xy(e))) : zeig(); } an = null; };
    m.addEventListener('pointerup', e => los(e, true)); m.addEventListener('pointercancel', e => los(e, false)); }
  function sagIch(w) { const e = da.alle[da.i], vor = ich(e.iso); if (w !== vor) { setzIch(e.iso, w); if (w) { navigator.vibrate?.(10); toast(w === 'ja' ? (zeigt() ? 'Du bist dabei. Deine Freunde sehen es.' : 'Du bist dabei. Nur du siehst es.') : 'Vielleicht. Umziehen geht jederzeit.'); } } zeig(); }
  function zeig(neu) { const w = el('.vb'); if (!w || !da) return; const e = da.alle[da.i], ist = ich(e.iso), ja = wer(e.iso, 'ja'), vl = wer(e.iso, 'vl'), B = w.clientWidth;
    if (neu) { el('.vb__f').innerHTML = e.fly ? `<img src="${e.fly}" alt="Flyer ${esc(e.t)}">` : `<b>${e.d.slice(0, 2)}</b>`; el('.vb__n b').textContent = e.t; el('.vb__n p span').textContent = `${tag(e)} · ab ${e.time} Uhr`; el('[data-vbe="-1"]').disabled = !da.i; el('[data-vbe="1"]').disabled = da.i === da.alle.length - 1; }
    el('#vb-ja h3').innerHTML = `Dabei <i>${ja.length + (ist === 'ja')}</i>`; el('#vb-vl h3').innerHTML = `Vielleicht <i>${vl.length + (ist === 'vl')}</i>`;
    const m = el('.vb__ich'), a = einladung(e.iso), u = el('.vb__u'); m.classList.toggle('wartet', !ist && !a);
    u.innerHTML = a ? `<p class="vb__t"><b>${n(a.von)} lädt dich ein:</b> ${a.zeit}, ${a.ort}, mit ${liste(a.mit.filter(x => x !== a.von).map(n))}.</p><div class="vb__2"><button class="b" data-einein="${e.iso}">Diesmal nicht</button><button class="b b--red" data-einja="${e.iso}">Bin dabei</button></div>` : ist === 'ja' ? '<button class="b b--red b--wide" data-vbplan>Mit Freunden verabreden</button>' : ist === 'vl' ? '<button class="b b--ink b--wide" data-vbdoch>Doch dabei</button>' : '<p class="vb__t vb__t--z">Zieh dich nach oben oder tipp dich an.</p>';
    const leg = (l, s) => { const z = el(s), y = z.offsetTop + z.querySelector('h3').offsetHeight + 15, x0 = z.offsetLeft + 16, st = Math.min(74, (z.offsetWidth - 92) / Math.max(1, l.length - 1)); l.forEach((x, i) => { const p = x === 'ich' ? m : el(`.vb__p[data-p="${x}"]`); p.style.opacity = 1; p.style.transform = `translate(${x0 + i * st}px,${y}px)`; }); };
    w.querySelectorAll('.vb__p[data-p]').forEach(p => { if (!ja.includes(p.dataset.p) && !vl.includes(p.dataset.p)) { p.style.opacity = 0; p.style.transform = `translate(${B + 20}px,300px)`; } });
    leg(ist === 'ja' ? ['ich', ...ja] : ja, '#vb-ja'); leg(ist === 'vl' ? ['ich', ...vl] : vl, '#vb-vl'); m.style.opacity = a ? 0 : 1; m.style.pointerEvents = a ? 'none' : ''; if (a) m.tabIndex = -1; else m.removeAttribute('tabindex');
    if (!ist) m.style.transform = `translate(18px,${u.offsetTop + 4}px)`; }
  addEventListener('resize', () => zeig());

  /* ---------- Einladen ---------- */
  let wahl;
  function planBlatt() { const e = da.alle[da.i], f = freunde().sort((a, b) => 'ja vl'.indexOf(kommt(b, e.iso) || 'zz') - 'ja vl'.indexOf(kommt(a, e.iso) || 'zz')); if (!f.length) { toast('Hol zuerst einen Freund dazu.'); return freundeBlatt(); }
    const l = [...wer(e.iso, 'ja'), ...f.filter(x => kommt(x, e.iso) !== 'ja')]; wahl = { iso: e.iso, mit: new Set(l.slice(0, 2)), zeit: zeiten(e)[1], ort: 'Garderobe' };
    RH.open(`<p class="kick">${tag(e)} · ${esc(e.t)}</p><h2 class="sh__t">Wer kommt mit?</h2><div class="vb__w">${l.map(x => `<button data-vbmit="${x}" aria-pressed="${wahl.mit.has(x)}">${ges(x)}${n(x)}</button>`).join('')}</div>
      <h3 class="vb__h">Wann?</h3><div class="vb__c">${zeiten(e).map(x => `<button data-vbzeit="${x}" aria-pressed="${x === wahl.zeit}">${x}</button>`).join('')}</div><h3 class="vb__h">Wo trefft ihr euch?</h3><div class="vb__c">${ORTE.map(x => `<button data-vbort="${x}" aria-pressed="${x === wahl.ort}">${x}</button>`).join('')}</div>
      <button class="b b--red b--wide" data-vblos>Einladung schicken</button><p class="fine">${TUER}</p>`); }
  const uhr = () => { const d = new Date(); return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; };
  function gruenden(iso, d) { const g = store.get('gruppen', {}); g[iso] = { chat: [], ...d }; store.set('gruppen', g); merke('verabredet', { was: ev(iso).t }); frisch(); }
  function los() { const { iso, zeit, ort } = wahl, mit = [...wahl.mit]; gruenden(iso, { zeit, ort, mit, ok: [] }); RH.close(); sag(iso, { w: 'ich', t: `Um ${zeit}, ${ort}. Seid ihr dabei?` }); chat(iso);
    const WORTE = ['Bin dabei.', 'Klar, bis dann.', 'Ich auch.', 'Passt.', 'Dabei.']; mit.forEach((x, i) => setTimeout(() => { if (!gruppe(iso)?.mit.includes(x) || gruppe(iso).ok.includes(x)) return; gruppeAn(iso, g => g.ok.push(x)); const a = store.get('fr_antw', {}); a[iso + x] = 'ja'; store.set('fr_antw', a); sag(iso, { w: x, t: WORTE[i % 5] }); }, 1500 + i * 1300)); }

  /* ---------- 11C: Gruppenchat mit Abstimmung ---------- */
  const offen = iso => { const c = $('#vb-chat'); return full.classList.contains('is-on') && c && c.dataset.iso === iso ? c : null; };
  function sag(iso, m) { if (!gruppe(iso)) return; gruppeAn(iso, g => g.chat.push({ ...m, z: uhr() })); const c = offen(iso); RH.post.kam('g' + iso, !m.w || m.w === 'ich', c); if (c) { c.innerHTML = verlauf(iso); c.scrollTop = c.scrollHeight; kopf(iso); } else if (m.w && m.w !== 'ich') banner(m.w, `${n(m.w)} · ${tag(ev(iso))}`, m.t, () => chat(iso)); frisch(); }
  const umfrage = (m, i) => { const g = m.st, sum = Object.keys(g).length; return `<div class="vb__ab${m.zu ? ' zu' : ''}"><h3>${esc(m.ab)}</h3>${m.wahl.map(o => { const l = Object.keys(g).filter(x => g[x] === o); return `<button data-vbst="${i}:${esc(o)}" aria-pressed="${g.ich === o}" style="--q:${sum ? l.length / m.von : 0}"><span>${esc(o)}</span><span class="vb__ks">${l.map(ges).join('')}</span></button>`; }).join('')}</div>`; };
  const verlauf = iso => '<p class="ch__d">Beispielchat, es wird nichts gesendet</p>' + gruppe(iso).chat.map((m, i) => m.ab ? umfrage(m, i) : m.sys ? `<p class="ch__d">${esc(m.sys)}</p>` : m.w === 'ich' ? `<p class="bl bl--i">${esc(m.t)}<small>${m.z}</small></p>` : `<div class="vb__m">${ges(m.w)}<p class="bl"><b>${n(m.w)}</b>${esc(m.t)}<small>${m.z}</small></p></div>`).join('');
  function kopf(iso) { const g = gruppe(iso), k = el('.vb__k'); if (!k) return; const alt = k.dataset.s, neu = g.zeit + g.ort; k.dataset.s = neu; k.innerHTML = `<p><b>${g.zeit}</b><span>${esc(g.ort)}</span></p><ul>${['ich', ...g.mit].map(x => `<li class="${x === 'ich' || g.ok.includes(x) ? '' : 'offen'}">${ges(x)}<span class="nur-vor">${n(x)}${x === 'ich' || g.ok.includes(x) ? ' ist dabei' : ' hat noch nicht geantwortet'}</span></li>`).join('')}</ul>`; if (alt && alt !== neu) k.firstElementChild.animate([{ transform: 'scale(1.18)' }, { transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.2,1.4,.4,1)' }); }
  function chat(iso) { const g = gruppe(iso), e = ev(iso); if (!g || !e) return; RH.close(); RH.post.gelesen('g' + iso);
    voll(`<div class="ch vb__ch"><header><button data-zurueck aria-label="Zurück">${ic('back')}</button><div><b>${esc(e.t)}</b><small>${tag(e)} · ${g.mit.length + 1} Leute</small></div><button data-vbinfo="${iso}" aria-label="Gruppe bearbeiten">${PLUS}</button></header><section class="vb__k" aria-label="Euer Plan" aria-live="polite"></section>
      <div class="ch__v" id="vb-chat" data-iso="${iso}" aria-live="polite">${verlauf(iso)}</div><div class="ch__q vb__q"><button data-vbfrag="zeit">Zeit abstimmen</button><button data-vbfrag="ort">Treffpunkt abstimmen</button></div>
      <form class="tx" data-vbtx="${iso}"><input name="t" maxlength="200" placeholder="Schreib was …" aria-label="Nachricht an die Gruppe" autocomplete="off"><button aria-label="Senden">${ic('send')}</button></form></div>`); kopf(iso); const c = $('#vb-chat'); c.scrollTop = c.scrollHeight; }
  function fragen(iso, art) { const g = gruppe(iso); if (g.chat.some(m => m.ab && !m.zu)) return toast('Erst die laufende Abstimmung zu Ende bringen.'); sag(iso, { w: 'ich', ab: art === 'zeit' ? 'Wann treffen wir uns?' : 'Wo treffen wir uns?', art, wahl: art === 'zeit' ? zeiten(ev(iso)) : ORTE, st: {}, von: g.mit.length + 1 }); }
  /* Du stimmst ab, die anderen ziehen nach. Die Mehrheit gewinnt, bei Gleichstand bleibt der Plan. */
  function stimme(iso, i, o) { const g = gruppe(iso), m = g.chat[i]; if (!m || m.zu || m.st.ich) return; const id = m.id = Date.now(), neu = () => { const c = offen(iso); if (c) { const y = c.scrollTop; c.innerHTML = verlauf(iso); c.scrollTop = y; } };
    const an = f => gruppeAn(iso, x => { const u = x.chat.find(y => y.id === id); if (u) f(u, x); }); gruppeAn(iso, x => { x.chat[i].id = id; x.chat[i].st.ich = o; }); neu(); navigator.vibrate?.(8);
    g.mit.forEach((x, k) => setTimeout(() => { an(u => { u.st[x] = k % 3 === 2 ? m.wahl[1] : o; }); if (gruppe(iso)) neu(); }, 700 + k * 550));
    setTimeout(() => { if (!gruppe(iso)) return; let sieg; an((u, x) => { u.zu = true; const z = {}; Object.values(u.st).forEach(v => z[v] = (z[v] || 0) + 1); const r = Object.entries(z).sort((a, b) => b[1] - a[1]); sieg = r[1] && r[1][1] === r[0][1] ? x[m.art] : r[0][0]; x[m.art] = sieg; }); neu(); if (sieg) sag(iso, { sys: m.art === 'zeit' ? `Neue Zeit: ${sieg}` : `Neuer Treffpunkt: ${sieg}` }); }, 1100 + g.mit.length * 550); }
  function info(iso) { const g = gruppe(iso), frei = freunde().filter(x => !g.mit.includes(x)); RH.open(`<p class="kick">${tag(ev(iso))} · ${g.zeit}, ${esc(g.ort)}</p><h2 class="sh__t">Eure Gruppe</h2><ul class="li vb__l">${g.mit.map(x => zeile(x, g.ok.includes(x) ? 'Ist dabei' : 'Noch keine Antwort', '')).join('')}</ul>${frei.length ? `<h3 class="vb__h">Dazuholen</h3><ul class="li vb__l">${frei.map(x => zeile(x, { ja: 'Kommt an dem Abend', vl: 'Vielleicht da', '': 'Hat noch nichts gesagt' }[kommt(x, iso)], `<button class="vb__r" data-vbdazu="${iso}:${x}">Einladen</button>`)).join('')}</ul>` : ''}<button class="b b--wide" data-vbraus="${iso}">Ich komme doch nicht</button><p class="fine">${TUER} Kommt am besten zusammen.</p>`); }

  document.addEventListener('submit', e => { const f = e.target.closest('[data-vbtx]'); if (!f) return; e.preventDefault(); const t = f.t.value.trim(), iso = f.dataset.vbtx; if (!t) return; f.reset(); sag(iso, { w: 'ich', t }); const g = gruppe(iso), k = g.chat.filter(m => m.w === 'ich' && m.t).length; if (g.mit.length) setTimeout(() => sag(iso, { w: g.mit[k % g.mit.length], t: ['Alles klar.', 'Ich bring noch jemanden mit, okay?', 'Bis dann.', 'Schreib, wenn du losfährst.'][k % 4] }), 1700); });
  document.addEventListener('change', e => { if (e.target.matches('[data-frzeig]')) { store.set('fr_zeig', e.target.checked); toast(e.target.checked ? 'Freunde sehen, wann du kommst.' : 'Nur du siehst, wann du kommst.'); } });
  document.addEventListener('click', e => { const q = s => e.target.closest(s); let b;
    if (b = q('[data-vb]')) return seite(b.dataset.vb);
    if (q('[data-freunde]')) return freundeBlatt();
    if (b = q('[data-frja]')) { dazu(b.dataset.frja); toast(`${n(b.dataset.frja)} und du seid befreundet.`); blattNeu(); return el('.vb') && (el('.vb__fb em')?.remove(), zeig()); }
    if (b = q('[data-frnein]')) { store.set('fr_neu', store.get('fr_neu', ['noah']).filter(x => x !== b.dataset.frnein)); el('.vb__fb em')?.remove(); return blattNeu(); }
    if (b = q('[data-frfrag]')) { const id = b.dataset.frfrag; if (!RH.ich()) return RH.anmelden(); if (gefragt().includes(id) || freunde().includes(id)) return; store.set('fr_an', [...gefragt(), id]); blattNeu(); if (b.isConnected) { b.textContent = 'Angefragt'; b.disabled = true; } toast(`${n(id)} hat deine Anfrage.`);
      return void setTimeout(() => { if (!gefragt().includes(id)) return; dazu(id); blattNeu(); zeig(); document.querySelectorAll(`#chat[data-id="${id}"]`).forEach(() => el(`[data-frfrag="${id}"]`)?.remove()); banner(id, `${n(id)} hat angenommen`, 'Ihr seid jetzt befreundet', freundeBlatt); }, 2600); }
    if (b = q('[data-frweg]')) { const id = b.dataset.frweg; if (!b.dataset.sicher) { b.dataset.sicher = 1; b.className = 'vb__r'; b.textContent = 'Entfernen?'; return void setTimeout(() => b.isConnected && blattNeu(), 4000); } store.set('fr', freunde().filter(x => x !== id)); toast(`${n(id)} entfernt.`); blattNeu(); zeig(); return frisch(); }
    if (b = q('[data-vbe]')) { da.i = Math.max(0, Math.min(da.alle.length - 1, da.i + +b.dataset.vbe)); return zeig(true); }
    if (q('[data-vbich]')) { if (da.gezogen) return void (da.gezogen = false); return sagIch(ich(da.alle[da.i].iso) === 'ja' ? '' : 'ja'); }
    if (q('[data-vbdoch]')) return sagIch('ja');
    if (q('[data-vbplan]')) { const iso = da.alle[da.i].iso; return gruppe(iso) ? chat(iso) : planBlatt(); }
    if (b = q('[data-vbmit]')) { const x = b.dataset.vbmit; wahl.mit.has(x) ? wahl.mit.delete(x) : wahl.mit.add(x); b.setAttribute('aria-pressed', wahl.mit.has(x)); $('[data-vblos]').disabled = !wahl.mit.size; return; }
    if (b = q('[data-vbzeit],[data-vbort]')) { b.dataset.vbzeit ? wahl.zeit = b.dataset.vbzeit : wahl.ort = b.dataset.vbort; [...b.parentElement.children].forEach(x => x.setAttribute('aria-pressed', x === b)); return; }
    if (q('[data-vblos]')) return los();
    if (b = q('[data-einja]')) { const iso = b.dataset.einja, a = einladung(iso); setzIch(iso, 'ja'); gruenden(iso, { zeit: a.zeit, ort: a.ort, mit: a.mit, ok: [...a.mit], chat: [{ w: a.von, t: `Um ${a.zeit}, ${a.ort}. Kommst du mit?`, z: uhr() }] }); sag(iso, { w: 'ich', t: 'Bin dabei.' }); chat(iso); return void setTimeout(() => sag(iso, { w: 'tim', t: 'Sehr gut, dann sind wir zu dritt.' }), 1500); }
    if (b = q('[data-einein]')) { store.set('einl_weg', [...store.get('einl_weg', []), b.dataset.einein]); toast('Jonas weiß Bescheid.'); frisch(); return zeig(); }
    if (b = q('[data-vbfrag]')) return fragen($('#vb-chat').dataset.iso, b.dataset.vbfrag);
    if (b = q('[data-vbst]')) { const [i, ...o] = b.dataset.vbst.split(':'); return stimme($('#vb-chat').dataset.iso, +i, o.join(':')); }
    if (b = q('[data-vbinfo]')) return info(b.dataset.vbinfo);
    if (b = q('[data-vbdazu]')) { const [iso, x] = b.dataset.vbdazu.split(':'); gruppeAn(iso, g => g.mit.push(x)); RH.close(); sag(iso, { sys: `Du hast ${n(x)} dazugeholt` }); chat(iso); return void setTimeout(() => { gruppeAn(iso, g => g.mit.includes(x) && !g.ok.includes(x) && g.ok.push(x)); sag(iso, { w: x, t: 'Danke, bin dabei.' }); }, 1700); }
    if (b = q('[data-vbraus]')) { const iso = b.dataset.vbraus, g = store.get('gruppen', {}); delete g[iso]; store.set('gruppen', g); store.set('einl_weg', [...store.get('einl_weg', []), iso]); setzIch(iso, ''); RH.close(); zu(); return toast('Abgesagt. Deine Gruppe weiß Bescheid.'); }
  });
  S.freunde = freundeBlatt;
})();

/* Postfach: Brief mit Zahl neben dem Profilbild. Sammelt alles, was privat an dich geht:
   Einladungen, Freundschaftsanfragen, Cheers, Stupse, Markierungen und ungelesene Nachrichten. Der Night-Chat ist öffentlich und zählt nicht. */
(() => {
  const { $, esc, store, S, V, ic, full, open } = RH, sp = RH.spotted, crew = RH.crew, brief = $('#post');
  const setz = store.set, sperre = () => store.get('sp_block', []);

  /* Was auf eine Antwort wartet und nicht schon woanders gespeichert ist: Cheers, Stupse, Foto */
  const wartet = () => store.get('post', RH.ich()?.demo && store.get('sp_bsp', 0) > 8 ? [{ id: 'tim', art: 'cheers' }] : []).filter(x => !sperre().includes(x.id));
  const dazu = (art, id) => { if (!wartet().some(x => x.art === art && x.id === id)) store.set('post', [...wartet(), { id, art }]); };
  const weg = (art, id) => { const l = wartet(); if (l.some(x => x.art === art && x.id === id)) store.set('post', l.filter(x => x.art !== art || x.id !== id)); };

  /* Ungelesen je Gespräch. Schlüssel: Person oder „g“ plus Datum der Gruppe */
  const stand = () => store.get('post_neu', {}), ungelesen = k => stand()[k]?.n || 0;
  const setzStand = (k, n) => store.set('post_neu', { ...stand(), [k]: { n, t: Date.now() } });
  const kam = (k, ich, offen) => setzStand(k, ich || offen ? 0 : ungelesen(k) + 1), gelesen = k => ungelesen(k) && store.set('post_neu', { ...stand(), [k]: { ...stand()[k], n: 0 } });

  const offen = () => { if (!RH.ich()) return []; const l = [];
    crew.einladungen().forEach(e => l.push({ von: e.von, t: `${crew.name(e.von)} lädt dich ein`, u: `${e.tag}, ${e.zeit}, ${e.ort}`, tu: `data-vb="${e.iso}"`, s: 'cal' }));
    crew.anfragen().forEach(id => l.push({ von: id, t: `${crew.name(id)} möchte mit dir befreundet sein`, frage: id }));
    wartet().forEach(x => { const n = crew.name(x.id); l.push({ cheers: { von: x.id, t: `${n} schickt dir ein Cheers`, u: 'Annehmen oder zurückgeben', tu: `data-poauf="cheers:${x.id}"`, s: 'glass' }, stups: { von: x.id, t: `${n} stupst dich an`, u: 'Tanzfläche?', tu: `data-poauf="stups:${x.id}"`, s: 'poke' }, foto: { von: x.id, t: 'Bist du das?', u: `${n} hat dich auf einem Foto gesucht`, tu: `data-poauf="foto:${x.id}"`, s: 'pic' } }[x.art]); });
    const g = store.get('sp_gegen', 0) === 1 && sp.gegen(); if (g) l.push({ von: g.id, t: `${crew.name(g.id)} mag ${g.was}`, u: g.sagt, tu: `data-spgegen="${g.id}"`, s: 'heart' });
    return l; };
  const chats = () => { if (!RH.ich()) return []; const s = stand();
    return [...crew.gruppen().map(g => ({ k: 'g' + g.iso, t: g.t, u: g.letzte, gs: g.mit, tu: `data-pogr="${g.iso}"` })),
      ...sp.innen.treffer().filter(x => !sperre().includes(x.id)).map(x => { const m = store.get('chat_' + x.id, []).at(-1); return { k: x.id, von: x.id, t: crew.name(x.id), u: m ? (m.ich ? 'Du: ' : '') + m.t : 'Ihr könnt euch jetzt schreiben', tu: `data-chat="${x.id}"`, z: x.zeit }; })]
      .map(c => ({ ...c, n: ungelesen(c.k), z: s[c.k]?.t || c.z || 0 })).sort((a, b) => b.z - a.z); };
  const zahl = () => offen().length + chats().reduce((a, c) => a + c.n, 0);

  const gesicht = id => `<img class="av" src="img/f-${id}.webp" alt="">`;
  const zeileO = x => x.frage ? `<li class="po__f"><span>${gesicht(x.von)}<span><b>${esc(x.t)}</b></span></span><div><button data-frnein="${x.frage}">Ablehnen</button><button class="po__r" data-frja="${x.frage}">Annehmen</button></div></li>` : `<li><button ${x.tu}>${gesicht(x.von)}<span><b>${esc(x.t)}</b><small>${esc(x.u)}</small></span>${ic(x.s)}</button></li>`;
  const zeileC = c => `<li><button ${c.tu} class="${c.n ? 'po__n' : ''}">${c.gs ? `<span class="av po__g">${c.gs.slice(0, 2).map(gesicht).join('')}</span>` : gesicht(c.von)}<span><b>${esc(c.t)}</b><small>${esc(c.u)}</small></span>${c.n ? `<em class="po__z" aria-label="${c.n} ungelesen">${c.n}</em>` : ''}</button></li>`;
  const inhalt = () => { const o = offen(), c = chats(); return `<p class="kick">Nur für dich</p><h2 class="sh__t">Postfach</h2>
      ${o.length ? `<h3 class="vb__h">Wartet auf deine Antwort <i>${o.length}</i></h3><ul class="li">${o.map(zeileO).join('')}</ul>` : ''}
      ${c.length ? `<h3 class="vb__h">Nachrichten</h3><ul class="li">${c.map(zeileC).join('')}</ul>` : ''}
      ${o.length || c.length ? '' : '<p class="sh__p">Gerade ist nichts Neues da. Einladungen, Anfragen und Nachrichten landen hier.</p><button class="b b--wide b--ink" data-freunde>Freunde finden</button>'}
      <p class="fine">Beispielpersonen, es wird nichts gesendet.</p>`; };
  const blatt = () => { if (!RH.ich()) return RH.anmelden(); open(`<div id="po">${inhalt()}</div>`); };

  /* Zahl am Brief. Kommt etwas dazu, hüpft er kurz. */
  /* Startseite: die oberste Meldung liegt als Karte über dem Video. Beantwortet oder weggetippt rückt die nächste nach. */
  const spaeter = new Set(), schl = x => x.k ? x.k + ':' + x.z : x.t;
  const karte = () => { const l = [...offen(), ...chats().filter(c => c.n)].filter(x => !spaeter.has(schl(x))), x = l[0]; if (!x) return '';
    return `<div class="hm__k${l.length > 1 ? ' hm__k--st' : ''}"><button class="hm__a" ${x.frage ? 'data-post' : x.tu}>${x.gs ? `<span class="av po__g">${x.gs.slice(0, 2).map(gesicht).join('')}</span>` : gesicht(x.von)}<span><b>${esc(x.t)}</b><small>${esc(x.frage ? 'Annehmen oder ablehnen' : x.u)}</small></span></button><button class="hm__x" data-mspaeter="${esc(schl(x))}" aria-label="Meldung ausblenden, sie bleibt im Postfach">×</button></div>`; };
  let war = null, geplant = 0;
  const zeig = () => { geplant = 0; const n = zahl(), text = n ? `Postfach, ${n} neu` : 'Postfach, nichts Neues';
    document.querySelectorAll('.top__p[data-post]').forEach(b => { b.setAttribute('aria-label', text); const e = b.querySelector('em'); if (!e) return; e.textContent = n > 99 ? '99+' : n; e.hidden = !n; });
    document.querySelectorAll('[data-meld]').forEach(m => { const h = karte(); if (m.dataset.h !== h) { if (m.dataset.h !== undefined || !m.children.length !== !h) m.innerHTML = h; m.dataset.h = h; } });
    if (war !== null && n > war) brief.animate([{ transform: 'none' }, { transform: 'translateY(-5px) rotate(-9deg)' }, { transform: 'rotate(7deg)' }, { transform: 'none' }], { duration: 520, easing: 'ease-out' });
    if (n !== war) { n ? navigator.setAppBadge?.(n)?.catch(() => {}) : navigator.clearAppBadge?.()?.catch(() => {}); } war = n;
    const p = $('#po'); if (p && $('#sheet').classList.contains('is-on')) { const neu = inhalt(); if (p.dataset.h !== neu) { p.innerHTML = neu; p.dataset.h = neu; } } };
  const plan = () => { geplant ||= setTimeout(zeig, 30); };
  store.set = (k, v) => { setz(k, v); plan(); }; addEventListener('storage', plan);

  /* Antworten auf Cheers und Stupse nehmen den Eintrag heraus, egal wo sie gegeben wurden */
  document.addEventListener('click', e => { const q = s => e.target.closest(s); let b; plan();
    if (b = q('[data-nimm]')) weg('cheers', b.dataset.nimm.split(':')[0]); if (b = q('[data-nein]')) weg('cheers', b.dataset.nein); if (b = q('[data-stant]')) weg('stups', b.dataset.stant.split(':')[0]);
  }, true);
  document.addEventListener('click', e => { const q = s => e.target.closest(s); let b;
    if (q('[data-post]')) return blatt();
    if (b = q('[data-mspaeter]')) { spaeter.add(b.dataset.mspaeter); return plan(); }
    if (b = q('[data-pogr]')) return crew.chat(b.dataset.pogr);
    if (b = q('[data-poauf]')) { const [art, id] = b.dataset.poauf.split(':'); RH.close(); if (art === 'cheers') return sp.bekommen(id); if (art === 'stups') return sp.gestupst(id); weg('foto', id); return RH.bistDuDas(); } });

  S.post = blatt; RH.post = { dazu, weg, kam, gelesen, zahl, karte, knopf: () => `<button class="top__p" data-post aria-label="Postfach">${ic('mail')}<em${zahl() ? '' : ' hidden'}>${zahl()}</em></button>` };
  addEventListener('DOMContentLoaded', plan);
})();

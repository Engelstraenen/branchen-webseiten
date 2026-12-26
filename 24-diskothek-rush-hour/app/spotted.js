/* Spotted: Personen, Chat, Anstupsen mit Frage, Cheers (Drink schicken) mit Sammlung. Karten, Steckbrief und Treffer stehen in wischen.js.
   Vorschau: Personen und Antworten sind Beispiele, es wird nichts gesendet und nichts abgebucht. */
(() => {
  const { $, esc, store, toast, V, full, voll, zu, ic, merke, banner } = RH;

  /* f = Sätze mit Vorschlägen zum Antworten, t = Frage bei einem Treffer (Frage, zwei Antworten, welche die Person nimmt), r = ihre Reaktion darauf.
     % ist der Wochentag der nächsten Nacht aus dem Kalender. */
  const LEUTE = [
    { id: 'jonas', c: [3, 2, 0, 1, 0], n: 'Jonas', a: 23, g: 'm', h: 'Arena', m: 'Hip-Hop', z: 'Zum dritten Mal hier', da: 1, ok: 1, mag: 1, pos: '52% 0', nah: '50% 8%', bilder: ['jonas'], sa: '%? Klar, wir sind zu fünft.', song: ['Not Like Us', 'Kendrick Lamar'],
      f: [['Man findet mich', 'Vorne links in der Arena, bis das Licht angeht.', ['Dann sind wir Nachbarn.', 'Und wo danach?', 'Halt mir einen Platz frei.']], ['Das kann ich richtig gut', 'Taxis finden, wenn es regnet.', ['Dich nehme ich mit.', 'Rekordzeit?', 'Ich kann Schirme verlieren.']]],
      t: ['Hip-Hop oder Reggaeton?', 'Hip-Hop', 'Reggaeton', 0], r: ['Dann treffen wir uns in der Arena.', 'Dann musst du mir das im Latino zeigen.'] },
    { id: 'sara', c: [5, 1, 4, 3, 1], n: 'Sara', a: 22, g: 'w', h: 'Velvet', m: 'Latin', z: 'Mit drei Mädels da', da: 1, ok: 1, mag: 1, pos: '82% 30%', nah: '80% 30%', bilder: ['sara', 'gruppe'], gruppe: '82% 40%', sa: '% mit drei Mädels.', song: ['Danza Kuduro', 'Don Omar'],
      f: [['Sprich mich an, wenn', 'du beim zweiten Refrain noch mitsingst.', ['Ich kann sogar den dritten.', 'Laut oder richtig?', 'Welcher Song?']], ['Nach der Party', 'Pommes. Immer.', ['Rot oder weiß?', 'Ich kenne den Laden dafür.', 'Teilst du?']]],
      t: ['Pommes rot oder weiß?', 'Rot', 'Weiß', 0], r: ['Endlich jemand mit Geschmack.', 'Weiß? Darüber reden wir noch.'] },
    { id: 'lea', c: [4, 0, 3, 2, 2], n: 'Lea', a: 21, g: 'w', h: 'Latino', m: 'Reggaeton', z: 'Zum ersten Mal hier', da: 1, ok: 1, mag: 1, pos: '50% 20%', nah: '50% 14%', bilder: ['lea'], sa: '% bin ich im Latino.', song: ['Gasolina', 'Daddy Yankee'],
      f: [['Zieh mich auf die Tanzfläche', 'dann vergesse ich, dass ich müde bin.', ['Mach ich. %.', 'Auch bei Reggaeton?', 'Ich bin immer wach.']], ['Mein Fächer', 'ist keine Deko. Im Latino wird es warm.', ['Leihst du ihn mir?', 'Ich stelle mich daneben.', 'Wo gibt es den?']]],
      t: ['Reggaeton oder Bachata?', 'Reggaeton', 'Bachata', 0], r: ['Dann im Latino, gleich vorne.', 'Kann ich nicht. Bring es mir bei.'] },
    { id: 'tim', c: [1, 2, 0, 0, 0], n: 'Tim', a: 24, g: 'm', h: 'Golden Club', m: 'House', z: 'Zum achten Mal hier', da: 1, ok: 0, mag: 0, pos: '84% 30%', nah: '84% 24%', bilder: ['tim'], sa: '% weiß ich noch nicht.', song: ['One More Time', 'Daft Punk'],
      f: [['Größte Stärke', 'Ich finde jeden Freund wieder, auch ohne Netz.', ['Find mich mal.', 'Ich bin immer an der Garderobe.', 'Wie machst du das?']], ['Ich warte auf', 'den Moment, wenn der Bass kurz weg ist.', ['Und dann alle Hände hoch.', 'Gänsehaut, jedes Mal.', 'Ich auch.']]],
      t: ['Früh oder spät?', 'Ab 23 Uhr', 'Ab eins', 0], r: ['Bin dabei.', 'Dann bin ich schon warm.'] },
    { id: 'noah', c: [2, 3, 0, 1, 0], n: 'Noah', a: 25, g: 'm', h: 'Tutti Frutti', m: 'Charts', drauss: 1, z: 'Zwischendurch im Cuba Garden', da: 0, ok: 1, mag: 0, pos: '14% 50%', nah: '20% 44%', bilder: ['noah'], sa: '% habe ich frei.', song: ['Mr. Brightside', 'The Killers'],
      f: [['Ich bin der mit', 'dem weißen Shirt. Jedes Mal.', ['Hast du nur eins?', 'Dann erkenne ich dich.', 'Rotwein ist nicht dein Freund.']], ['Frag mich nach', 'dem Abend, an dem meine Garderobenmarke weg war.', ['Erzähl.', 'Hast du die Jacke wieder?', 'Meine war mal im Schuh.']]],
      t: ['Bleiben oder losziehen?', 'Bleiben', 'Losziehen', 0], r: ['Bis das Licht angeht.', 'Wohin denn?'] },
    { id: 'emma', c: [6, 1, 5, 4, 2], n: 'Emma', a: 20, g: 'w', h: 'Arena', m: 'Afrobeats', drauss: 1, z: 'Luft holen im Cuba Garden', da: 0, ok: 1, mag: 1, pos: '6% 46%', nah: '10% 24%', bilder: ['emma', 'gruppe'], gruppe: '100% 40%', sa: '% bin ich ab halb zwölf da.', song: ['Water', 'Tyla'],
      f: [['Zwei Wahrheiten, eine Lüge', 'Ich tanze gut, ich komme pünktlich, ich mag Techno.', ['Pünktlich ist gelogen.', 'Techno? Beweis es.', 'Das mit dem Tanzen will ich sehen.']], ['Das bringt mich zum Lachen', 'Leute, die den Refrain falsch mitsingen und es nicht merken.', ['Also ich.', 'Welcher Refrain war es zuletzt?', 'Ich singe sogar die Strophe falsch.']]],
      t: ['Was machen wir zuerst?', 'Tanzen', 'An die Bar', 0], r: ['Gut. Ich stehe vorne links in der Arena.', 'Aber nur einen, dann ziehst du mich nach vorne.'] },
    { id: 'mia', c: [3, 0, 2, 2, 1], n: 'Mia', a: 22, g: 'w', h: 'Arena', m: 'Hip-Hop', z: 'Zum zweiten Mal hier', da: 1, ok: 1, mag: 1, pos: '50% 28%', nah: '50% 24%', bilder: ['mia'], sa: '% bin ich dabei.', song: ['HUMBLE.', 'Kendrick Lamar'],
      f: [['Erkennungszeichen', 'Ich lache lauter als die Anlage.', ['Dann höre ich dich ja.', 'Worüber zuletzt?', 'Ich lache mit.']], ['Ich bin zuerst', 'an der Garderobe. Gelernt ist gelernt.', ['Stell mich mit an.', 'Und wer ist die Letzte?', 'Respekt.']]],
      t: ['Erste Reihe oder hinten?', 'Vorne', 'Hinten', 0], r: ['Bis gleich.', 'Da ist mehr Platz.'] },
  ];
  /* „Heute hier“ gibt es nur in einer Öffnungsnacht */
  LEUTE.forEach(p => Object.defineProperty(p, 'hier', { get: () => !!p.da && !!(RH.nacht && RH.nacht()) }));
  /* Nächste Nacht aus dem Kalender (nacht.js), ohne Eintrag gilt der Samstag */
  const TAGE = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];
  const tag = () => { const e = RH.naechste && RH.naechste(); return e ? TAGE[new Date(e.iso + 'T12:00').getDay()] : 'Samstag'; };
  const mitTag = t => t.replace(/%/g, tag());
  const HALLEN = ['Alle', 'Arena', 'Cuba Garden', 'Latino', 'Velvet', 'Golden Club', 'Tutti Frutti'];
  const person = id => LEUTE.find(p => p.id === id);
  const er = p => (p.g === 'm' ? { wer: 'Er', ihm: 'ihm', ihn: 'ihn' } : { wer: 'Sie', ihm: 'ihr', ihn: 'sie' });
  const kopf = (id, cls = 'av') => `<img class="${cls}" src="img/f-${id}.webp" alt="">`;
  const profil = () => store.get('sp_profil', null);
  const treffer = () => store.get('sp_treffer', []);
  const weg = () => store.get('sp_weg', []);
  const uhr = (plus = 0) => { const d = new Date(Date.now() + plus * 6e4); return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; };
  const spaeter = [15, 30, 60];

  /* Cheers-Sammlung: Anzahl je Sorte, [Shot, Bier, Prosecco, Lillet Wildberry, Longdrink] */
  const summe = c => c.reduce((a, b) => a + b, 0), SORTEN = [['shot', 'Shots'], ['bier', 'Bier'], ['sekt', 'Prosecco'], ['lillet', 'Lillet Wildberry'], ['long', 'Longdrinks']];
  const meine = () => store.get('sp_cheers', RH.ich() && RH.ich().demo ? [3, 0, 2, 2, 1] : [0, 0, 0, 0, 0]);
  const sammlung = (id) => { const p = person(id), c = id === 'ich' ? meine() : p.c;
    RH.open(`<p class="kick">${id === 'ich' ? 'Deine Sammlung' : p.n + ' sammelt'}</p><h2 class="sh__t">${summe(c)} Cheers</h2><ul class="cs">${SORTEN.map((s, i) => `<li class="${c[i] ? '' : 'leer'}">${glas(s[0])}<b>${c[i]}</b><span>${s[1]}</span></li>`).join('')}</ul>
      ${id === 'ich' ? '<p class="sh__p">Andere sehen Anzahl und Sorte, nie von wem. Ausschalten kannst du das im Spotted-Profil.</p><button class="b b--wide" data-sprofil>Spotted-Profil</button>' : `<p class="sh__p">So oft hat ${p.n} schon einen Drink bekommen. Wer ihn geschickt hat, sieht nur ${er(p).wer.toLowerCase()} selbst.</p><button class="b b--red b--wide" data-spgl="${id}">${ic('glass')}Cheers schicken</button>`}<p class="fine">Beispielzahlen.</p>`); };

  /* Stapel */
  const stapel = (schon = weg()) => {
    const me = RH.ich(), p = profil() || {}, h = store.get('sp_halle', 'Alle');
    return LEUTE.filter(x => !(me && me.demo && x.id === 'mia') && !schon.includes(x.id) && !store.get('sp_block', []).includes(x.id)
      && (h === 'Alle' || x.h === h || (h === 'Cuba Garden' && x.drauss)) && (!p.sucht || p.sucht === 'alle' || x.g === p.sucht));
  };
  V.spotted = () => `<div class="si"><img src="img/login.webp" alt=""><div class="si__in"><p class="kick">Neu · freiwillig · ab 18</p><h1>Wer war<br>das denn?</h1>
      <p>Finde die Person wieder, die dir gestern an der Bar aufgefallen ist. Du siehst nur Leute, die wirklich im Rush Hour waren.</p>
      <button class="b b--red b--wide" data-sprofil>Profil anlegen</button><button class="b b--wide b--hell" data-spstart>Erst ansehen</button>
      <p class="fine">Beispielprofile. Sichtbar bist du erst mit eigenem Profil, löschen geht jederzeit.</p></div></div>`;
  const neu = () => { if (RH.wo() === 'spotted') RH.zeige('spotted'); };
  const oben = () => { const k = document.querySelectorAll('#sp-k .sk:not(.geht)'); return k[k.length - 1]; };

  /* Treffer */
  const verbinden = p => { if (!treffer().some(t => t.id === p.id)) { store.set('sp_treffer', [{ id: p.id, zeit: Date.now() }, ...treffer()]); merke('treffer', { mit: p.n }); } if (!weg().includes(p.id)) store.set('sp_weg', [...weg(), p.id]); };

  /* Chat */
  const chat = id => store.get('chat_' + id, []);
  const sag = (id, m) => { store.set('chat_' + id, [...chat(id), { ...m, z: uhr() }].slice(-60)); const c = full.classList.contains('is-on') && $('#chat'); RH.post.kam(id, m.ich || m.fr, c && c.dataset.id === id); if (c && c.dataset.id === id) { c.innerHTML = blasen(id); c.scrollTop = c.scrollHeight; } };
  /* „Später antworten“ beim Treffer: Die Frage wartet oben im Chat */
  const offeneFrage = id => { if (!store.get('sp_frage', []).includes(id)) return ''; const f = person(id).t; return `<div class="ch__fr"><small>Frage an euch beide: ${esc(f[0])}</small><div class="ch__fz">${[0, 1].map(n => `<button data-spfr="${id}:${n}">${esc(f[n + 1])}</button>`).join('')}</div></div>`; };
  const blasen = id => `<p class="ch__d">Beispielchat, es wird nichts gesendet</p>` + offeneFrage(id) + chat(id).map(m => m.fr ? `<div class="ch__fr"><small>${esc(m.k)}</small><p><img class="av" src="${RH.bild()}" alt=""><span>Du: <b>${esc(m.du)}</b></span></p><p>${kopf(id)}<span>${person(id).n}: <b>${esc(m.sie)}</b></span></p></div>` : `<p class="bl${m.ich ? ' bl--i' : ''}${m.k ? ' bl--k' : ''}">${m.k ? `<b>${esc(m.k)}</b>` : ''}${esc(m.t)}<small>${m.z}</small></p>`).join('');
  const ANT = { jonas: ['Ha, ich wusste es. Bist du noch da?', 'Bin vorne links, komm rüber.', 'Geil, bis gleich.'], sara: ['Hi! Du warst das neben dem DJ, oder?', 'Wir sind im Velvet, zweite Lounge.', 'Okay, ich warte auf dich.'], lea: ['Na endlich schreibt mal wer.', 'Tanzt du überhaupt?', 'Dann Latino, in fünf Minuten.'], emma: ['Hey, warst du Samstag auch da?', 'Nächste Woche bin ich wieder im Rush.', 'Dann sehen wir uns da.'], mia: ['Hi du.', 'Ich steh an der Bar.', 'Bis gleich.'], noah: ['Yo, alles gut?', 'Bin nächsten Samstag wieder da.', 'Passt.'], tim: ['Hey, danke fürs Schreiben.', 'Golden Club, Lounge 4.', 'Alles klar.'] };
  const antworte = (id, t, ms = 1700) => { const c = $('#chat'); if (c && c.dataset.id === id) { c.insertAdjacentHTML('beforeend', '<p class="bl bl--w" aria-label="schreibt"><i></i><i></i><i></i></p>'); c.scrollTop = c.scrollHeight; }
    setTimeout(() => { const n = chat(id).filter(m => !m.ich && !m.k).length; const text = t || (ANT[id] || ANT.noah)[n % 3]; sag(id, { t: text }); if (!$('#chat')) banner(id, person(id).n, text, () => oeffne(id)); }, ms); };
  function oeffne(id) { const p = person(id); RH.post.gelesen(id);
    voll(`<div class="ch"><header><button data-zurueck aria-label="Zurück">${ic('back')}</button>${kopf(id)}<div><b>${p.n}</b><small>${p.hier ? 'heute hier · ' + p.h : p.da ? 'war am 19.12. da' : p.z}</small></div><button data-schutz="${id}" aria-label="Melden oder blockieren">${ic('shield')}</button></header>
      <div class="ch__v" id="chat" data-id="${id}" aria-live="polite">${blasen(id)}</div>
      <div class="ch__q"><button data-treff="${id}">Treffpunkt</button><button data-spst="${id}">Stupsen</button><button data-spgl="${id}">Cheers</button></div>${RH.crew.istFreund(id) ? '' : `<button class="vb__cf" data-frfrag="${id}">${p.n} als Freund anfragen</button>`}
      <form class="tx" data-tx="${id}"><input name="t" maxlength="200" placeholder="Schreib was …" aria-label="Nachricht an ${p.n}" autocomplete="off"><button aria-label="Senden">${ic('send')}</button></form></div>`);
    const c = $('#chat'); c.scrollTop = c.scrollHeight; }
  const chats = () => { const g = RH.spotted.gegen(), t = treffer().filter(x => !store.get('sp_block', []).includes(x.id));
    RH.open(`<p class="kick">Spotted</p><h2 class="sh__t">Deine Treffer</h2>${g ? `<button class="w-lm" data-spgegen="${g.id}">${kopf(g.id)}<span><b>${person(g.id).n} mag ${g.was}</b><small>${esc(g.sagt)}</small></span>${ic('heart')}</button>` : ''}${t.length ? `<ul class="li">${t.map(x => { const p = person(x.id), m = chat(x.id).slice(-1)[0]; return `<li><button data-chat="${x.id}">${kopf(x.id)}<span><b>${p.n}, ${p.a}</b><small>${m ? esc(m.t) : 'Noch nichts geschrieben'}</small></span>${ic('chat')}</button></li>`; }).join('')}</ul>` : '<p class="sh__p">Noch keiner. Wenn ihr euch beide spottet, steht ihr hier und könnt schreiben.</p>'}
      <button class="b b--wide" data-sprofil>Mein Spotted-Profil</button>`); };

  /* Anstupsen mit Frage */
  const FRAGEN = p => !p.hier ? [[`${tag()} dabei?`, 'Ich bin ab 23 Uhr da'], ['Erste Runde?', 'Treffpunkt Bar ' + p.h], ['Zusammen hin?', 'Im Gratis-Bus'], ['Treffen wir uns?', 'An der Garderobe']] : [['Tanzfläche?', p.h + ', vorne links'], ['An die Bar?', 'Ich steh schon da'], ['Kurz raus?', 'In den Cuba Garden'], ['Foto zusammen?', 'An der Fotowand']];
  /* Ein Tag geht bis 6 Uhr morgens, damit eine Partynacht als eine Nacht zählt */
  const heute = () => new Date(Date.now() - 216e5).toDateString();
  /* Ein Stups am Tag ist frei, mehr gibt es als Guthaben. Preise kommen aus der Verwaltung, bis dahin Beispiele. */
  const frei = () => store.get('stups_frei', '') !== heute(), guthaben = () => store.get('stups_gut', 0);
  const PAKETE = () => { let l; try { l = JSON.parse(localStorage.rh_system || '{}').stupse; } catch { /* Vorschlagspreise */ } return (l || [{ n: 5, eur: 1.99 }, { n: 15, eur: 4.99 }, { n: 40, eur: 9.99 }]).filter(x => x.an !== false); };
  const stand = () => { const g = guthaben(), v = `${g} ${g === 1 ? 'Stups' : 'Stupse'} im Guthaben`; return frei() ? `<b>1 Stups frei</b>${g ? ' + ' + v : ' für heute'}` : g ? `<b>${v}</b>` : '<b>Freier Stups ist weg</b>'; };
  const standNeu = () => { const s = $('.stp__g span'); if (s) s.innerHTML = stand(); };
  let paket = 1;
  function laden() { if (!RH.ich()) return RH.anmelden(); const l = PAKETE(); if (!l.length) return toast('Gerade gibt es keine Stupse zu kaufen. Morgen hast du wieder einen frei.'); paket = Math.min(paket, l.length - 1);
    RH.open(`<p class="kick">Mehr Stupse</p><h2 class="sh__t">${frei() ? 'Einer ist frei' : 'Weiter stupsen'}</h2><p class="sh__p">Jeden Tag hast du einen Stups frei. Gekaufte Stupse verfallen nicht.</p>
      <div class="pk" role="radiogroup" aria-label="Paket">${l.map((x, i) => `<button role="radio" aria-checked="${i === paket}" data-pk="${i}"><b>${x.n}</b><span>Stupse</span><em>${eur(+x.eur)}*</em></button>`).join('')}</div>
      <button class="b b--red b--wide" data-pkzahl>${eur(+l[paket].eur)} bezahlen</button><p class="fine">* Beispielpreise, die echten legt der Club fest. Vorschau: Es wird nichts abgebucht.</p>`); }
  function stups(id) { if (!RH.ich()) return RH.anmelden(); const p = person(id), g = store.get('stups', {});
    if (store.get('stups_nein', {})[id] === heute()) return toast(`${p.n} möchte heute nicht. Morgen geht es wieder.`);
    voll(`<div class="fx fx--s"><img class="stp__b" src="img/${p.bilder[0]}.webp" alt="${p.n}" style="object-position:${p.pos}"><button class="fx__x" data-zurueck aria-label="Schließen">${ic('x')}</button>
      <div class="stp"><h1 class="fx__t">Stups ${p.n}<br>an mit</h1>${FRAGEN(p).map((f, i) => `<button class="stp__f" data-stups="${id}:${i}"><span><b>${f[0]}</b><small>${esc(f[1])}</small></span>${ic('poke')}</button>`).join('')}<div class="stp__g"><span>${stand()}</span><button data-stkauf>Mehr Stupse</button></div><p class="fine">Sagt jemand „Heute nicht“, ist für heute Schluss.</p></div></div>`); }
  function stupsen(id, i, btn) { const p = person(id), f = FRAGEN(p)[i]; if (btn.closest('.stp').dataset.weg) return; if (frei()) store.set('stups_frei', heute()); else if (guthaben() > 0) store.set('stups_gut', guthaben() - 1); else return laden(); btn.closest('.stp').dataset.weg = 1; standNeu(); store.set('stups', { ...store.get('stups', {}), [id]: heute() }); merke('stups', { an: p.n, frage: f[0] });
    btn.classList.add('ist-weg'); navigator.vibrate?.(60); document.querySelector('.stp__b').classList.add('wackelt');
    setTimeout(() => { zu(); toast(`Stups ist raus. ${p.n} sieht: ${f[0]}`); setTimeout(() => { if (p.mag) { verbinden(p); sag(id, { ich: 1, k: 'Angestupst', t: f[0] }); sag(id, { t: 'Komme.' }); banner(id, `${p.n}: Komme.`, `Antwort auf „${f[0]}“`, () => oeffne(id)); neu(); } else { store.set('stups_nein', { ...store.get('stups_nein', {}), [id]: heute() }); banner(id, `${p.n}: Heute nicht`, 'Kein Problem, vielleicht nächsten Samstag.'); } }, 2600); }, 900); }
  function gestupst(id) { const p = person(id); voll(`<div class="fx fx--rot"><div class="fx__o"><p>${p.n} fragt</p><h1 class="fx__t fx__t--g">Tanzfläche?</h1><img class="fx__f" src="img/arenahoch.webp" alt="Die Tanzfläche in der Arena"><div class="zl">${kopf(id)}<span>${p.h}, vorne links</span></div></div>
      <div class="fx__u"><button class="b b--w b--wide" data-stant="${id}:Komme.">Komme</button><button class="b b--wide b--hell" data-stant="${id}:In zehn Minuten.">In zehn Minuten</button><button class="lk" data-stant="${id}:">Heute nicht</button></div></div>`); }

  /* Cheers: Drink mit echtem Geld schicken, immer möglich. Einlösbar heute oder beim nächsten Besuch. Preise belegt: Bier und Prosecco Getränkekarte (Foto 2018), Lillet Wildberry Aktion des Clubs 19.09.2026, Longdrink laut Gästen 2026. Aktuelle Karte fehlt. */
  const GLAS = { shot: ['M30 40h40l-5 50H35z', 'M32 58h36l-3 30H35z'], bier: ['M30 12h40l-4 78H34z', 'M31.500 32h37l-3 56H35.500z'], sekt: ['M38 8h24l-3 44q-9 10-18 0zM50 57v31M37 90h26', 'M39 24h22l-2 27q-9 9-18 0z'], long: ['M32 10h36l-4 82H36z', 'M33.500 34h33l-2.600 56H36z'], lillet: ['M28 10h44l-3 26q-4 18-19 18T31 36zM50 54v34M34 90h32', 'M30 24h40l-2 12q-4 15-18 15T32 36z'] };
  const DRINKS = () => { const d = [['shot', 'Shot', 2.5], ['bier', 'Bier', 3.5], ['sekt', 'Prosecco', 4.5], ['lillet', 'Lillet Wildberry', 6], ['long', 'Longdrink', 8]];
    try { const s = JSON.parse(localStorage.rh_system || '{}').getraenke?.filter((x, i, l) => !l.some(y => y.id === 'cocktail')) || [], aus = s.filter(y => y.an === false).map(y => y.t.toLowerCase()); if (aus.length < d.length) d.splice(0, d.length, ...d.filter(x => !aus.some(a => a.includes(x[1].toLowerCase())))); d.forEach(x => { const g = s.find(y => y.t.toLowerCase().includes(x[1].toLowerCase()) && y.an !== false); if (g && +g.eur > 0) x[2] = +g.eur; }); } catch { /* Preise aus der Verwaltung fehlen: Startpreise */ } return d; };
  const eur = v => v.toFixed(2).replace('.', ',') + '\u00a0€';
  const glas = k => `<svg class="gl" viewBox="0 0 100 100" aria-hidden="true"><path class="gl__f" d="${GLAS[k][1]}"/><path class="gl__r" d="${GLAS[k][0]}"/></svg>`;
  let wahl = 3;
  function theke(id) { if (!RH.ich()) return RH.anmelden(); const p = person(id), d = DRINKS();
    voll(`<div class="fx fx--s th" data-an="${id}"><button class="fx__x" data-zurueck aria-label="Schließen">${ic('x')}</button><p class="kick th__k">Cheers für ${p.n}</p><h1 class="fx__t th__n" aria-live="polite"></h1>
      <div class="th__r" tabindex="0" aria-label="Getränk aussuchen">${d.map(x => `<div class="th__g">${glas(x[0])}</div>`).join('')}</div>
      <div class="th__p"></div><div class="th__s">${d.map(() => '<i></i>').join('')}</div><div class="th__l"><span>Nett</span><span>Interessiert</span><span>Ernst</span></div>
      <div class="fx__u"><p class="th__h">Hochwischen zum Schicken</p><button class="b b--red b--wide" data-ruber>${ic('up')}Cheers schicken</button><p class="fine">${er(p).wer} kann auch etwas ohne Alkohol nehmen.</p></div></div>`);
    const r = $('.th__r'); const setz = i => { wahl = i; $('.th__n').textContent = d[i][1]; $('.th__p').textContent = eur(d[i][2]); document.querySelectorAll('.th__s i').forEach((s, j) => s.classList.toggle('on', j <= i)); document.querySelectorAll('.th__g').forEach((s, j) => s.classList.toggle('on', j === i)); };
    r.addEventListener('scroll', () => { const i = Math.max(0, Math.min(d.length - 1, Math.round(r.scrollLeft / (r.scrollWidth - r.clientWidth) * (d.length - 1)))); if (i !== wahl) { setz(i); navigator.vibrate?.(8); } }, { passive: true });
    r.addEventListener('keydown', e => { const s = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (s) { e.preventDefault(); zeig(Math.max(0, Math.min(d.length - 1, wahl + s))); } });
    const zeig = i => document.querySelectorAll('.th__g')[i].scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
    document.querySelectorAll('.th__g').forEach((g, i) => g.addEventListener('click', () => zeig(i)));
    const st = Math.min(3, d.length - 1); r.scrollLeft = (r.scrollWidth - r.clientWidth) * st / Math.max(1, d.length - 1); setz(st);
    let y0 = null; const t = $('.th'); t.addEventListener('touchstart', e => { y0 = [e.touches[0].clientX, e.touches[0].clientY]; }, { passive: true });
    t.addEventListener('touchend', e => { if (!y0) return; const c = e.changedTouches[0]; if (y0[1] - c.clientY > 90 && Math.abs(c.clientX - y0[0]) < 60) zahlen(); y0 = null; }, { passive: true }); }
  function zahlen() { const p = person($('.th').dataset.an), x = DRINKS()[wahl];
    RH.open(`<p class="kick">Cheers für ${p.n}</p><h2 class="sh__t">${x[1]} · ${eur(x[2])}</h2><ul class="gd"><li><b>${er(p).wer} sieht sofort, was es ist</b><span>Name, Getränk und Wert, dazu dein Foto.</span></li><li><b>Geld zurück</b><span>Wenn ${er(p).wer.toLowerCase()} ablehnt oder ${p.hier ? 'es bis 5 Uhr nicht abholt' : 'es 30 Tage nicht abholt'}.</span></li><li><b>Abholen an der Bar</b><span>${p.hier ? 'Heute Nacht' : 'Beim nächsten Besuch'}, mit Code, ab 18 mit Ausweis.</span></li></ul>
      <button class="b b--red b--wide" data-zahl="${p.id}">${eur(x[2])} bezahlen</button><p class="fine">Vorschau: Es wird nichts abgebucht. In der fertigen App zahlst du hier mit Karte oder Apple Pay.</p>`); }
  function bezahlt(id) { const p = person(id), x = DRINKS()[wahl]; RH.close(); merke('getraenk', { an: p.n, was: x[1], eur: x[2] });
    const th = $('.th'); th.classList.add('ist-weg'); navigator.vibrate?.([20, 40, 120]);
    setTimeout(() => { zu(); toast(`Cheers! ${x[1]} ist unterwegs zu ${p.n}.`); setTimeout(() => { verbinden(p); sag(id, { ich: 1, k: 'Cheers!', t: `${x[1]} im Wert von ${eur(x[2])}` }); sag(id, { t: p.g === 'm' ? 'Stark, danke dir!' : 'Du bist ja süß. Danke!' }); banner(id, `${p.n} hat angenommen`, `${x[1]} · Holt es euch zusammen ab?`, () => prost(id, x[1])); neu(); }, 2600); }, 850); }
  function bekommen(id) { const p = person(id); voll(`<div class="fx fx--bar"><img class="fx__bg" src="img/barhoch.webp" alt=""><div class="fx__u"><div class="zl">${kopf(id)}<span><b>${p.n}</b>, ${p.a}<br>sagt Cheers</span></div><h1 class="fx__t fx__t--g">Longdrink</h1><p class="mono">Im Wert von ${eur(DRINKS().find(x => x[0] === 'long')?.[2] || 8)} · Stufe 5 von 5</p>
      <button class="b b--red b--wide" data-nimm="${id}:Longdrink">Annehmen</button><button class="b b--wide b--hell" data-nimm="${id}:Longdrink ohne Alkohol">Lieber ohne Alkohol</button><button class="lk" data-nein="${id}">Nein danke</button><p class="fine">Bei Nein bekommt ${p.n} das Geld zurück.</p></div></div>`); }
  function prost(id, was) { const p = person(id); let t = 1; const z = spaeter.map(uhr);
    voll(`<div class="fx fx--bar fx--prost"><img class="fx__bg" src="img/barhoch.webp" alt=""><div class="fx__o"><h1 class="fx__t fx__t--g">Prost.</h1><p>Du und ${p.n}, ihr seid jetzt verbunden. Holt es euch zusammen ab?</p>
      <div class="bon"><p class="kick">Treffpunkt</p><h2>Bar ${p.h}</h2><div class="zeiten" role="radiogroup" aria-label="Uhrzeit">${z.map((x, i) => `<button role="radio" aria-checked="${i === t}" data-zeit="${x}">${x}</button>`).join('')}</div>${RH.qr(id + was)}<p class="mono">${esc(was)} · ${p.hier ? 'heute bis 05:00' : '30 Tage gültig'}<br>ab 18 mit Ausweis</p></div>
      <button class="b b--red b--wide" data-um="${id}">Um ${z[t]} treffen</button><button class="b b--wide b--hell" data-zu>Lieber allein abholen</button></div></div>`); }
  function treffpunkt(id) { const p = person(id); RH.open(`<p class="kick">Treffpunkt mit ${p.n}</p><h2 class="sh__t">Wo und wann?</h2><form class="f" data-tp="${id}"><label>Ort<select name="o"><option>Bar ${p.h}</option><option>Tanzfläche ${p.h}</option><option>Fotowand</option><option>Garderobe</option><option>Cuba Garden</option></select></label><label>Uhrzeit<select name="z">${[10, ...spaeter].map(m => `<option>${uhr(m)}</option>`).join('')}</select></label><button class="b b--red b--wide">Vorschlagen</button></form>`); }

  /* Eigenes Profil: freiwillig, mit Selfie bestätigt */
  function profilBlatt() { if (!RH.ich()) return RH.anmelden(); const p = profil() || {}, me = RH.ich();
    RH.open(`<p class="kick">Spotted · freiwillig · ab 18</p><h2 class="sh__t">${p.an ? 'Dein Profil' : 'Zeig dich'}</h2><form class="f" data-spprofil>
      <div class="pb"><img src="${p.bild || me.bild || (me.demo ? 'img/f-mia.webp' : 'img/f-leer.svg')}" alt="Dein Profilbild" id="pb-i"><label class="b">Foto wählen<input type="file" accept="image/*" name="bild" hidden></label></div>
      <label>Ein Satz über dich<input name="satz" maxlength="80" value="${esc(p.satz || '')}" placeholder="Man findet mich vorne links in der Arena"></label>
      <label>Deine Halle<select name="h">${HALLEN.slice(1).map(h => `<option${p.h === h ? ' selected' : ''}>${h}</option>`).join('')}</select></label>
      <label>Du willst sehen<select name="sucht">${[['alle', 'Alle'], ['w', 'Frauen'], ['m', 'Männer']].map(o => `<option value="${o[0]}"${p.sucht === o[0] ? ' selected' : ''}>${o[1]}</option>`).join('')}</select></label>
      <label class="ok"><input type="checkbox" name="ok"${p.ok ? ' checked' : ''}><span>Mit Selfie bestätigen, dass ich es bin</span></label>
      <label class="ok"><input type="checkbox" name="an" ${p.an === false ? '' : 'checked'}><span>Andere dürfen mich sehen</span></label>
      <label class="ok"><input type="checkbox" name="cheers" ${p.cheers === false ? '' : 'checked'}><span>Meine Cheers am Profil zeigen</span></label>
      <button class="b b--red b--wide">Speichern</button>${p.an !== undefined ? '<button type="button" class="b b--wide" data-splosch>Spotted-Profil löschen</button>' : ''}
      <p class="fine">Name und Alter kommen aus deinem Konto. Fotos und Profile prüft der Club, bevor andere sie sehen. In der Vorschau bleibt alles auf diesem Gerät.</p></form>`); }

  document.addEventListener('change', async e => { if (!e.target.closest('[data-spprofil]') || e.target.type !== 'file' || !e.target.files[0]) return; $('#pb-i').src = await RH.klein(e.target.files[0], 700); });
  document.addEventListener('submit', e => {
    const tx = e.target.closest('[data-tx]'); if (tx) { e.preventDefault(); const t = tx.t.value.trim(); if (!t) return; const id = tx.dataset.tx; tx.reset(); sag(id, { ich: 1, t }); merke('chat', { mit: person(id).n }); if (!$('#chat')) oeffne(id); antworte(id); return; }
    const tp = e.target.closest('[data-tp]'); if (tp) { e.preventDefault(); const id = tp.dataset.tp, t = `${tp.o.value}, ${tp.z.value} Uhr?`; RH.close(); verbinden(person(id)); sag(id, { ich: 1, k: 'Treffpunkt', t }); oeffne(id); antworte(id, 'Passt, bin da.'); return; }
    const pf = e.target.closest('[data-spprofil]'); if (pf) { e.preventDefault(); const alt = profil(), fd = new FormData(pf), src = $('#pb-i').src; store.set('sp_profil', { satz: fd.get('satz'), h: fd.get('h'), sucht: fd.get('sucht'), ok: !!fd.get('ok'), an: !!fd.get('an'), cheers: !!fd.get('cheers'), bild: src.startsWith('data:') ? src : (alt || {}).bild });
      if (src.startsWith('data:')) { const me = RH.ich(); me.bild = src; RH.ichIst(me); merke('profilbild'); } if (!alt) merke('spotted'); store.set('sp_start', true); RH.close(); toast(fd.get('an') ? 'Profil steht. Viel Glück heute Nacht.' : 'Gespeichert. Du bist gerade unsichtbar.'); location.hash === '#spotted' ? neu() : (location.hash = 'spotted'); besuch(); }
  });
  document.addEventListener('click', e => {
    const q = s => e.target.closest(s), k = oben(), da = x => (x || (k && k.dataset.sk)); let b;
    if (q('[data-spstart]')) { store.set('sp_start', true); neu(); return besuch(); }
    if (b = q('[data-sph]')) { store.set('sp_halle', b.dataset.sph); return neu(); }
    if (b = q('[data-spst]')) return stups(da(b.dataset.spst));
    if (b = q('[data-samml]')) return RH.ich() || b.dataset.samml !== 'ich' ? sammlung(b.dataset.samml) : RH.anmelden();
    if (b = q('[data-spgl]')) { RH.close(); return theke(da(b.dataset.spgl)); }
    if (q('[data-stkauf]')) return laden();
    if (b = q('[data-pk]')) { paket = +b.dataset.pk; document.querySelectorAll('[data-pk]').forEach(x => x.setAttribute('aria-checked', x === b)); $('[data-pkzahl]').textContent = `${eur(+PAKETE()[paket].eur)} bezahlen`; return navigator.vibrate?.(8); }
    if (q('[data-pkzahl]')) { const x = PAKETE()[paket]; store.set('stups_gut', guthaben() + x.n); merke('stupskauf', { was: `${x.n} Stupse`, eur: +x.eur }); RH.close(); standNeu(); navigator.vibrate?.([12, 40, 12]); return toast(`${x.n} Stupse sind drauf. Du hast jetzt ${guthaben()}.`); }
    if (b = q('[data-stups]')) { const [id, i] = b.dataset.stups.split(':'); return stupsen(id, +i, b); }
    if (b = q('[data-stant]')) { const [id, t] = b.dataset.stant.split(':'); zu(); if (!t) return toast('Okay, wir sagen es nett weiter.'); verbinden(person(id)); sag(id, { k: 'Hat dich angestupst', t: 'Tanzfläche?' }); sag(id, { ich: 1, t }); neu(); return oeffne(id); }
    if (q('[data-ruber]')) return zahlen();
    if (b = q('[data-zahl]')) return bezahlt(b.dataset.zahl);
    if (b = q('[data-nimm]')) { const [id, was] = b.dataset.nimm.split(':'); const c = [...meine()]; c[4]++; store.set('sp_cheers', c); verbinden(person(id)); sag(id, { k: 'Cheers für dich', t: was }); neu(); return prost(id, was); }
    if (b = q('[data-nein]')) { zu(); return toast(`${person(b.dataset.nein).n} bekommt das Geld zurück.`); }
    if (b = q('[data-zeit]')) { document.querySelectorAll('[data-zeit]').forEach(x => x.setAttribute('aria-checked', x === b)); $('[data-um]').textContent = `Um ${b.dataset.zeit} treffen`; return; }
    if (b = q('[data-um]')) { const id = b.dataset.um, z = $('[data-zeit][aria-checked="true"]').dataset.zeit; sag(id, { ich: 1, k: 'Treffpunkt', t: `Bar ${person(id).h}, ${z} Uhr` }); oeffne(id); return antworte(id, 'Bis gleich.'); }
    if (b = q('[data-treff]')) return treffpunkt(b.dataset.treff);
    if (q('[data-spchats]')) return RH.ich() ? chats() : RH.anmelden();
    if (b = q('[data-chat]')) { RH.close(); return oeffne(b.dataset.chat); }
    if (q('[data-sprofil]')) return profilBlatt();
    if (q('[data-spneu]')) { store.set('sp_weg', treffer().map(t => t.id)); store.set('sp_halle', 'Alle'); if (!stapel().length) store.set('sp_weg', []); return neu(); }
    if (q('[data-splosch]')) { localStorage.removeItem('rh_sp_profil'); RH.close(); toast('Spotted-Profil gelöscht.'); return neu(); }
    if (b = q('[data-schutz]')) { const p = person(b.dataset.schutz); return RH.open(`<p class="kick">Sicher bleiben</p><h2 class="sh__t">${p.n}</h2><div class="f"><button class="b b--wide" data-melde="${p.id}">Melden</button><button class="b b--wide b--ink" data-block="${p.id}">Blockieren</button></div><p class="fine">Gemeldete Profile prüft das Team. Fühlst du dich im Club unwohl, sprich sofort die Security oder das Barteam an.</p>`); }
    if (b = q('[data-melde]')) { RH.close(); return toast('Danke. Das Team schaut es sich an.'); }
    if (b = q('[data-block]')) { const id = b.dataset.block; store.set('sp_block', [...store.get('sp_block', []), id]); store.set('sp_treffer', treffer().filter(t => t.id !== id)); RH.close(); zu(); toast(`${person(id).n} sieht dich nicht mehr.`); return neu(); }
  });

  /* Beispiel: Beim ersten Besuch stupst dich jemand an, später kommt ein Cheers */
  function besuch() { if (!RH.ich() || store.get('sp_bsp', 0) > 1) return; const n = store.get('sp_bsp', 0); store.set('sp_bsp', n + 1);
    setTimeout(() => { if (full.classList.contains('is-on')) return store.set('sp_bsp', n); const id = n ? 'tim' : (RH.ich().demo ? 'jonas' : 'lea'); RH.post.dazu(n ? 'cheers' : 'stups', id); n ? banner(id, 'Cheers von Tim', 'Longdrink für dich, abholen an der Bar', () => bekommen(id)) : banner(id, `${person(id).n}: Tanzfläche?`, `${person(id).h}, vorne links. Kommst du?`, () => gestupst(id)); navigator.vibrate?.([30, 40, 30]); }, n ? 16000 : 7000); }
  addEventListener('hashchange', () => { if (location.hash === '#spotted' && store.get('sp_start', false)) besuch(); });

  /* treff und gegen kommen aus wischen.js dazu */
  RH.spotted = { summe: () => summe(meine()), sammlung, person, LEUTE, oeffne, verbinden, sag, kopf, theke, stups, treff: () => {}, gegen: () => null, bekommen, gestupst, prost,
    innen: { HALLEN, SORTEN, summe, stapel, weg, treffer, profil, er, tag, mitTag, neu, antworte } };
})();

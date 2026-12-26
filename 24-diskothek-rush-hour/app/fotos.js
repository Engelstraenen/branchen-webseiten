/* Fotos: Nacht für Nacht, liken, kommentieren, Gesicht markieren, Accounts verlinken, teilen und als Story-Bild ausgeben */
(() => {
  const { $, esc, store, toast, V, voll, zu, ic, merke, banner } = RH;
  /* Rahmen in Prozent vom Bild: x, y, Breite, Höhe. wer = Account, der sich schon gezeigt hat */
  const FOTOS = [
    { id: 'gruppe', n: '19.12.', h: 'Velvet', b: 'gruppe', l: 128, r: 1.05, g: [[6, 17, 20, 27, '', 'lena'], [31, 22, 22, 28], [62, 27, 19, 25, 'sara'], [84, 29, 16, 25, 'emma']], k: [['emma', 'Bestes Geburtstagskind.', '19.12.']] },
    { id: 'lolli', n: '19.12.', h: 'Arena', b: 'rhl-0', l: 96, r: .563, g: [[49, 27, 11, 22]], k: [['tim', 'Wo kriegt man den Lolli?', '20.12.']] },
    { id: 'sofa', n: '12.12.', h: 'Latino', b: 'sofa', l: 74, r: 1.05, g: [[15, 29, 14, 15], [34, 41, 10, 12], [44, 38, 12, 13], [67, 34, 12, 14, 'noah'], [84, 35, 10, 13], [31, 62, 16, 18]], k: [] },
    { id: 'faecher', n: '12.12.', h: 'Latino', b: 'rhl-6', l: 143, r: .563, g: [[41, 10, 12, 22, 'lea'], [12, 14, 10, 20], [25, 5, 9, 19], [63, 16, 8, 19], [88, 25, 10, 22]], k: [['sara', 'Lea, der Fächer!', '13.12.']] },
    { id: 'stab', n: '12.12.', h: 'Arena', b: 'rhl-8', l: 211, r: .563, g: [], k: [] },
    { id: 'blasen', n: '05.12.', h: 'Velvet', b: 'rhl-10', l: 187, r: .563, g: [], k: [] },
    { id: 'box', n: '05.12.', h: 'Fotobox', b: 'rhv-0', l: 59, r: .563, g: [[14, 27, 12, 21], [26, 7, 9, 17], [35, 11, 8, 17], [44, 13, 8, 17], [36, 36, 14, 25], [56, 21, 9, 16]], k: [] },
    { id: 'konf', n: '05.12.', h: 'Arena', b: 'rhv-3', l: 164, r: .563, g: [], k: [] },
  ];
  const ALBEN = window.RHALBEN || [];
  const KONTEN = ['sara', 'emma', 'lea', 'jonas', 'noah', 'tim', 'mia', 'lena', 'ben', 'nina'];
  const alle = () => [...RHCMS.liste('videos', 'app').filter(x => x.typ === 'foto').map(x => ({ id: 'c-' + x.id, n: x.nacht || 'Neu', h: x.halle || x.t, src: RH.pfad(x.src || x.post), l: 0, r: .75, g: [], k: [], neu: 1 })), ...FOTOS];
  const foto = id => alle().find(f => f.id === id);
  const bild = f => f.src || `img/${f.b}.webp`;
  const likes = () => store.get('fo_likes', []);
  const marken = id => store.get('fo_m_' + id, []);
  const komm = f => [...f.k.map(k => ({ w: k[0], t: k[1], s: k[2] })), ...store.get('fo_k_' + f.id, [])];
  const wort = s => s[0].toUpperCase() + s.slice(1);
  const at = t => esc(t).replace(/@([a-zäöüß]{2,20})/gi, (m, n) => KONTEN.includes(n.toLowerCase()) ? `<button class="at" data-profil="${n.toLowerCase()}">@${n}</button>` : m);
  const kopf = w => w === 'ich' ? `<img class="av" src="${RH.bild()}" alt="">` : KONTEN.slice(0, 7).concat('ben', 'nina').includes(w) ? `<img class="av" src="img/f-${w}.webp" alt="">` : `<span class="av av--l">${esc(wort(w)[0])}</span>`;
  const name = w => w === 'ich' ? (RH.ich() || { n: 'Du' }).n.split(' ')[0] : wort(w);
  const zahl = f => f.l + (likes().includes(f.id) ? 1 : 0);

  const alben = () => `<div class="sec"><p class="kick">Alle Nächte</p><h2 class="sec__h">Alben</h2></div><ul class="als">${ALBEN.slice(0, store.get('fo_alben', 7)).map((g, i) => `<li><button class="al${i ? '' : ' al--g'}" data-album="${g.id}"><img src="../assets/img/alben/${g.id}.webp" alt="" loading="lazy"><span><small>${g.day}. ${g.mon} ${g.y}</small><b>${esc(g.t.split(' // ')[0])}</b></span><em>${g.n}</em></button></li>`).join('')}</ul>
      ${store.get('fo_alben', 7) >= ALBEN.length ? '' : `<div class="rand"><button class="b b--wide" data-alben>Mehr Alben (${ALBEN.length - store.get('fo_alben', 7)})</button></div>`}`;
  V.fotos = () => {
    const f = store.get('fo_f', 'alle');
    const l = alle().filter(x => f === 'alle' || (f === 'likes' ? likes().includes(x.id) : marken(x.id).some(m => m.w === 'ich')));
    const v = RHCMS.liste('videos', 'app').filter(x => x.typ !== 'foto');
    return `<div class="v__h"><h1>Fotos</h1><small>${f === 'alle' ? 'Such dich' : l.length === 1 ? '1 Foto' : l.length + ' Fotos'}</small></div>
      <div class="seg seg--3" role="tablist">${[['alle', 'Alle Fotos'], ['likes', 'Mag ich'], ['ich', 'Von mir']].map(x => `<button role="tab" aria-selected="${f === x[0]}" class="${f === x[0] ? 'is-on' : ''}" data-fof="${x[0]}">${x[1]}</button>`).join('')}</div>
      ${f === 'alle' && v.length ? `<div class="rail vd">${v.map(x => `<div class="vd__k"><video src="${RH.pfad(x.src)}" poster="${RH.pfad(x.post)}" muted playsinline loop autoplay preload="metadata"></video><b>${esc(x.t)}</b></div>`).join('')}</div>` : ''}
      ${f === 'alle' || (f === 'ich' && !l.length) ? finder(f) : ''}${l.length ? `<div class="fg">${l.map((x, i) => `<button class="fg__i${i % 5 === 0 ? ' fg__i--g' : ''}" data-foto="${x.id}" aria-label="Foto vom ${x.n}, ${esc(x.h)} öffnen"><img src="${bild(x)}" alt="" loading="lazy"><span>${x.n} · ${esc(x.h)}</span><em>${ic('heart')}${zahl(x)}</em></button>`).join('')}</div>` : `<p class="lead">${f === 'likes' ? 'Hier sammeln sich die Fotos, denen du ein Herz gibst. Noch ist keins dabei.' : 'Hier liegen alle Fotos, auf denen du markiert bist. Noch ist keins dabei.'}</p>`}${f === 'alle' ? alben() : ''}`;
  };
  /* Album: ein Tipp, und die Fotos sind da. Titelbild und Zahl kommen vom Club, der Rest sind Beispielfotos, bis der Club seine Bilder exportiert */
  let blatt = null;
  const album = id => { const g = ALBEN.find(a => a.id === id), tag = `${g.day}.${{ Jan: '01', Feb: '02', Mär: '03', Apr: '04', Mai: '05', Jun: '06', Jul: '07', Aug: '08', Sep: '09', Okt: '10', Nov: '11', Dez: '12' }[g.mon] || ''}.`, l = [...FOTOS.filter(f => f.n === tag), ...FOTOS.filter(f => f.n !== tag)], neben = g.t.split(' // ').slice(1).join(' · '); blatt = id;
    voll(`<div class="ab"><header><button data-zurueck aria-label="Zurück zu den Alben">${ic('back')}</button><div><b>${esc(g.t.split(' // ')[0])}</b><small>${g.day}. ${g.mon} ${g.y} · ${g.n} Fotos</small></div></header>
      <div class="ab__v">${neben ? `<p class="ab__n">${esc(neben)}</p>` : ''}<img class="ab__t" src="../assets/img/alben/${g.id}.webp" alt="Titelbild vom ${g.day}. ${g.mon}"><div class="ab__g">${l.map(f => `<button data-foto="${f.id}" aria-label="Foto öffnen"><img src="${bild(f)}" alt="" loading="lazy"></button>`).join('')}</div>
      <p class="fine">Vorschau mit Beispielfotos. Die ${g.n} Bilder dieser Nacht kommen dazu, sobald der Club sie freigibt.</p><a class="lk lk--d" href="${g.url}" target="_blank" rel="noopener">Bis dahin in der bisherigen App ansehen</a></div></div>`); };
  /* „Bist du das?“: Die App vergleicht nur mit Zustimmung und nur das eigene Gesicht. In der Vorschau sind die Vorschläge fest hinterlegt. */
  const VOR = [['gruppe', [31, 22, 22, 28]], ['blasen', [36, 59, 9, 17]], ['sofa', [44, 38, 12, 13]]];
  const such = () => store.get('fo_find', { an: 0, nein: [] }), offen = () => VOR.filter(([id, g]) => !such().nein.includes(id) && !marken(id).some(m => m.w === 'ich'));
  function finder(f) { if (f === 'likes') return ''; const n = offen().length;
    if (!such().an) return `<button class="fi" data-find><img src="${RH.bild()}" alt=""><span><b>Find dich</b><small>Die App sucht Fotos, auf denen du drauf bist.</small></span>${ic('back')}</button>`;
    if (n) return `<button class="fi fi--n" data-find>${gesicht(...offen()[0])}<span><b>Bist du das?</b><small>${n} ${n === 1 ? 'Vorschlag wartet' : 'Vorschläge warten'} auf dich</small></span>${ic('back')}</button>`;
    return '<div class="fi fi--z"><span><b>Suche ist an</b><small>Nach der nächsten Nacht schauen wir wieder nach dir.</small></span><button data-findaus>Ausschalten</button></div>'; }
  /* Ausschnitt um ein Gesicht, ohne eigene Bilddatei */
  function gesicht(id, g) { const f = foto(id), s = Math.max(g[2], g[3] * f.r) * 1.7, x = g[0] + g[2] / 2 - s / 2, y = (g[1] + g[3] / 2) * f.r - s / 2; return `<i class="ge"><img src="${bild(f)}" alt="" style="width:${1e4 / s}%;left:${-x / s * 100}%;top:${-y / s * 100}%"></i>`; }
  function finde() { if (!RH.ich()) return RH.anmelden(); if (such().an) return vorschlag();
    RH.open(`<p class="kick">Find dich</p><h2 class="sh__t">Auf welchen Fotos bist du?</h2><div class="fi__w"><img src="${RH.bild()}" alt="Dein Profilbild"></div><ul class="gd"><li><b>Wir vergleichen dein Profilbild</b><span>Mit den Fotos der Nächte, in denen du da warst.</span></li><li><b>Du bestätigst selbst</b><span>Erst wenn du Ja sagst, bist du auf dem Foto markiert.</span></li><li><b>Nur dein eigenes Gesicht</b><span>Andere kannst du so nicht suchen. Ausschalten löscht den Abgleich.</span></li></ul>
      <button class="b b--red b--wide" data-findan>Einverstanden, such mich</button><p class="fine">Freiwillig. Vorschau: Die Vorschläge sind Beispiele, dein Bild bleibt auf diesem Gerät.</p>`); }
  function sucht() { store.set('fo_find', { ...such(), an: 1 }); RH.close();
    voll(`<div class="fx fx--s su"><p class="kick">Deine Nächte</p><h1 class="fx__t">Wir suchen<br>dich</h1><div class="su__g">${FOTOS.map(f => `<img src="${bild(f)}" alt="">`).join('')}<i></i></div></div>`); setTimeout(() => { if ($('.su')) vorschlag(); }, matchMedia('(prefers-reduced-motion: reduce)').matches ? 500 : 2300); }
  function vorschlag() { const l = offen(); if (!l.length) { const n = marken2(); zu(); store.set('fo_f', 'ich'); RH.zeige('fotos'); return toast(n ? `Fertig. ${n === 1 ? 'Ein Foto liegt' : n + ' Fotos liegen'} unter „Von mir“.` : 'Fertig. Diesmal war keins dabei.'); }
    const [id, g] = l[0], f = foto(id);
    voll(`<div class="fx fx--s bv"><button class="fx__x" data-zurueck aria-label="Schließen">${ic('x')}</button><p class="kick">${f.n} · ${esc(f.h)}${l.length > 1 ? ` · noch ${l.length}` : ''}</p><h1 class="fx__t">Bist du das?</h1><div class="bv__b">${gesicht(id, g)}<div class="bv__g" style="aspect-ratio:1/${f.r}"><img src="${bild(f)}" alt="Das ganze Foto">${rahmen(...g, '', 'rk--w')}</div></div>
      <div class="bv__k"><button class="b b--wide b--hell" data-bv="nein">Nein</button><button class="b b--red b--wide" data-bv="ja">Ja, das bin ich</button></div></div>`); }
  const marken2 = () => alle().filter(f => marken(f.id).some(m => m.w === 'ich')).length;
  const rahmen = (x, y, w, h, t, c = '') => `<span class="rk ${c}" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%">${t ? `<b>${t}</b>` : ''}</span>`;
  function zeig(id, rauf) {
    const f = foto(id), l = likes().includes(id), k = komm(f);
    voll(`<div class="fo" data-fid="${id}"><header><button ${blatt ? 'data-abzur' : 'data-zurueck'} aria-label="Zurück">${ic('back')}</button><div><b>${f.n} · ${esc(f.h)}</b><small>${k.length} Kommentar${k.length === 1 ? '' : 'e'}</small></div><button data-story="${id}" aria-label="Als Story-Bild">${ic('pic')}</button></header>
      <div class="fo__v"><div class="fo__b" id="fo-b" style="aspect-ratio:1/${f.r}"><img src="${bild(f)}" alt="Foto vom ${f.n}, ${esc(f.h)}">${marken(id).map(m => rahmen(...m.g, m.w ? '@' + esc(m.w === 'ich' ? name('ich').toLowerCase() : m.w) : 'Wer bist du?', m.w ? 'rk--w' : 'rk--r')).join('')}</div>
      <div class="fo__a"><button data-like="${id}" class="${l ? 'on' : ''}" aria-pressed="${l}" aria-label="Gefällt mir">${ic('heart')}</button><button data-kfokus aria-label="Kommentieren">${ic('chat')}</button><button data-teil="${id}" aria-label="Teilen">${ic('share')}</button><b>${zahl(f)} Likes</b></div>
      <ul class="ko">${k.map(c => `<li${c.neu ? ' class="neu"' : ''}>${kopf(c.w)}<div><p><b>${esc(name(c.w))}</b> ${at(c.t)}</p><small>${c.i || c.s || 'gerade eben'}</small></div>${c.w !== 'ich' ? `<button data-kmeld aria-label="Kommentar melden">${ic('shield')}</button>` : ''}</li>`).join('') || '<li class="ko__0">Noch kein Kommentar. Schreib den ersten.</li>'}</ul></div>
      <div class="fo__u"><form class="tx" data-kom="${id}"><input name="t" maxlength="200" placeholder="Kommentar, @name verlinkt" aria-label="Kommentar" autocomplete="off"><button aria-label="Senden">${ic('send')}</button></form><div class="vor" id="vor"></div><button class="b b--red b--wide" data-mark="${id}">Person markieren</button></div></div>`);
    if (rauf) $('.ko').scrollIntoView({ block: 'end', behavior: 'smooth' });
  }
  /* Markieren: Gesicht antippen, Rahmen springt auf das nächste erkannte Gesicht im Bild oder sitzt da, wo getippt wurde */
  let wahl = null;
  function markiere(id) { if (!RH.ich()) return RH.anmelden(); const f = foto(id); wahl = null;
    voll(`<div class="fo fo--m" data-fid="${id}"><header><button data-fzur="${id}" aria-label="Zurück">${ic('back')}</button><div><b>Person markieren</b><small>Tipp auf das Gesicht</small></div><span></span></header>
      <div class="fo__v"><div class="fo__b" id="fo-b" style="aspect-ratio:1/${f.r}"><img src="${bild(f)}" alt=""><div class="fo__d"></div>${f.g.map(g => rahmen(...g.slice(0, 4), '', 'rk--leise')).join('')}</div>
      <form class="mk" data-mk="${id}" hidden><div class="seg"><button type="button" class="is-on" data-mkart="wer">Wer bist du?</button><button type="button" data-mkart="acc">Ich kenne sie</button></div>
        <div data-mkteil="wer"><h2>Was willst du sagen?</h2><textarea name="t" maxlength="160" rows="3" aria-label="Deine Nachricht">Wer bist du? Meld dich mal bei mir.</textarea><p class="hin">${ic('shield')}<span>Wir fragen alle, die in der Nacht da waren. Nur die Person selbst kann sich melden.</span></p><button class="b b--red b--wide">Unter das Foto schreiben</button></div>
        <div data-mkteil="acc" hidden><h2>Wer ist das?</h2><div class="kt">${['ich', ...KONTEN.slice(0, 7)].map(w => `<button type="button" data-konto="${w}">${kopf(w)}<b>${w === 'ich' ? 'Das bin ich' : '@' + w}</b></button>`).join('')}</div><p class="hin">${ic('shield')}<span>Die Person bekommt eine Frage und kann ablehnen.</span></p></div></form></div></div>`); }
  document.addEventListener('click', e => { const b = e.target.closest('.fo--m #fo-b'); if (!b) return; const f = foto(b.closest('.fo').dataset.fid), r = b.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 100, y = (e.clientY - r.top) / r.height * 100;
    const t = f.g.map(g => [g, Math.hypot(g[0] + g[2] / 2 - x, (g[1] + g[3] / 2 - y) * f.r)]).sort((a, c) => a[1] - c[1])[0];
    const w = 14, h = w * 1.2 / f.r; wahl = t && t[1] < 14 ? t[0] : [Math.max(0, Math.min(100 - w, x - w / 2)), Math.max(0, Math.min(100 - h, y - h / 2)), w, h];
    b.querySelectorAll('.rk').forEach(k => k.remove()); b.insertAdjacentHTML('beforeend', rahmen(...wahl.slice(0, 4), '', 'rk--w rk--neu')); b.querySelector('.fo__d').style.cssText = `--x:${wahl[0]}%;--y:${wahl[1]}%;--r:${wahl[0] + wahl[2]}%;--u:${wahl[1] + wahl[3]}%;opacity:1`;
    const m = $('.mk'); if (m.hidden) { m.hidden = false; navigator.vibrate?.(12); setTimeout(() => m.scrollIntoView({ block: 'end', behavior: 'smooth' }), 60); } });
  const schreib = (id, c) => store.set('fo_k_' + id, [...store.get('fo_k_' + id, []), c]);
  const setzMarke = (id, g, w) => store.set('fo_m_' + id, [...marken(id).filter(m => m.g[0] !== g[0] || m.g[1] !== g[1]), { g, w }]);

  /* Teilen: Bild als Datei, wenn das Handy das kann, sonst Link kopieren */
  const zaehl = (id, wohin) => merke('geteilt', { foto: id, wohin });
  async function teile(id) { const f = foto(id), url = location.href.split('#')[0] + '#foto-' + id;
    try { const d = await (await fetch(bild(f))).blob(); const file = new File([d], `rush-hour-${id}.${d.type.split('/')[1] || 'jpg'}`, { type: d.type });
      if (navigator.canShare?.({ files: [file] })) await navigator.share({ files: [file], text: `Rush Hour Dortmund, ${f.n}` }); else if (navigator.share) await navigator.share({ title: 'Rush Hour Dortmund', url }); else { await navigator.clipboard.writeText(url); toast('Link kopiert.'); } zaehl(id, 'geteilt'); } catch (er) { if (er.name !== 'AbortError') toast('Teilen geht hier gerade nicht.'); } }
  const lad = s => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = s; });
  async function storyBild({ src, titel, klein }) { const c = Object.assign(document.createElement('canvas'), { width: 1080, height: 1920 }), x = c.getContext('2d'); await document.fonts.load('italic 800 120px Archivo');
    x.fillStyle = '#d7141e'; x.fillRect(0, 0, 1080, 1920);
    if (src) { const i = await lad(src), R = 880, H = Math.min(1180, R * i.height / i.width), k = Math.max(R / i.width, H / i.height), w = R / k, h = H / k; x.save(); x.translate(540, 830); x.rotate(-.035); x.fillStyle = '#fff'; x.fillRect(-R / 2 - 26, -H / 2 - 26, R + 52, H + 52); x.drawImage(i, (i.width - w) / 2, (i.height - h) / 2, w, h, -R / 2, -H / 2, R, H); x.restore(); }
    x.fillStyle = '#fff'; x.textAlign = 'center'; x.font = 'italic 800 118px Archivo'; titel.toUpperCase().split('\n').forEach((t, i) => x.fillText(t, 540, 1560 + i * 112, 960)); x.font = '500 36px "JB Mono"'; x.fillText(klein, 540, 1700 + (titel.includes('\n') ? 60 : 0), 960);
    const l = await lad('../assets/logo/rh-logo.svg').catch(() => null); if (l) { const w = 300; x.filter = 'brightness(0) invert(1)'; x.drawImage(l, 540 - w / 2, 90, w, w * 384.7 / 847.5); x.filter = 'none'; }
    return new Promise(ok => c.toBlob(ok, 'image/jpeg', .9)); }
  RH.story = async o => { toast('Story-Bild wird gebaut …'); const b = await storyBild(o), f = new File([b], 'rush-hour-story.jpg', { type: 'image/jpeg' }); const u = URL.createObjectURL(b);
    RH.open(`<p class="kick">Für deine Story</p><h2 class="sh__t">Dein Story-Bild</h2><img class="st__b" src="${u}" alt="Story-Bild"><button class="b b--red b--wide" id="st-t">Teilen</button><a class="b b--wide" style="margin-top:10px" href="${u}" download="rush-hour-story.jpg">Speichern</a>`);
    $('#st-t').onclick = async () => { try { if (navigator.canShare?.({ files: [f] })) await navigator.share({ files: [f] }); else return toast('Dieses Gerät teilt keine Bilder direkt. Nimm Speichern.'); merke('geteilt', { foto: o.id || 'story', wohin: 'Story' }); } catch { /* abgebrochen */ } }; };

  /* „Bist du das?“ kommt bei der markierten Person an */
  function bistDuDas() { const id = 'blasen'; voll(`<div class="fx fx--s bd"><img class="fx__bg" src="img/rhl-10.webp" alt=""><div class="bd__k"><p class="bd__m">${RH.tri}<span><b>Bist du das? Jonas sucht dich</b>„Du mit den Händen in den Blasen. Meld dich mal bei mir.“</span></p><img src="img/rhl-10.webp" alt="Ausschnitt aus dem Foto" style="object-position:36% 70%">
      <button class="b b--red b--wide" data-bd="ja">Ich bin das</button><button class="b b--wide" data-profil="jonas">Profil ansehen</button><div class="bd__2"><button class="b" data-bd="aus">Ausblenden</button><button class="b" data-bd="meld">Melden</button></div></div></div>`); }

  document.addEventListener('submit', e => {
    const k = e.target.closest('[data-kom]'); if (k) { e.preventDefault(); if (!RH.ich()) return RH.anmelden(); const t = k.t.value.trim(); if (!t) return; const id = k.dataset.kom; schreib(id, { w: 'ich', t }); merke('kommentar', { foto: id }); return zeig(id, 1); }
    const m = e.target.closest('[data-mk]'); if (m) { e.preventDefault(); const id = m.dataset.mk, t = m.t.value.trim(), g = wahl; if (!g || !t) return toast('Schreib noch einen Satz dazu.'); setzMarke(id, g.slice(0, 4), ''); schreib(id, { w: 'ich', t, i: 'sucht diese Person' }); merke('markiert', { foto: id }); merke('kommentar', { foto: id }); zeig(id, 1); toast('Steht unter dem Foto. Wir fragen rum.');
      const w = g[4]; if (w) setTimeout(() => { setzMarke(id, g.slice(0, 4), w); schreib(id, { w, t: `Das bin ich. Hi ${name('ich')}!`, i: 'hat sich gemeldet', neu: 1 }); if (RH.spotted.person(w)) RH.spotted.verbinden(RH.spotted.person(w)); const o = $('.fo'); if (o && o.dataset.fid === id && !o.classList.contains('fo--m')) zeig(id, 1); banner(w, `${wort(w)} hat sich gemeldet`, 'Das bin ich.', () => RH.spotted.person(w) ? RH.spotted.oeffne(w) : zeig(id, 1)); }, 5200); }
  });
  document.addEventListener('input', e => { if (!e.target.closest('[data-kom]')) return; const m = e.target.value.match(/@([a-zäöüß]*)$/i); $('#vor').innerHTML = m ? KONTEN.filter(k => k.startsWith(m[1].toLowerCase())).slice(0, 4).map(k => `<button type="button" data-at="${k}">@${k}</button>`).join('') : ''; });
  document.addEventListener('click', e => { const q = s => e.target.closest(s); let b;
    if (b = q('[data-fof]')) { store.set('fo_f', b.dataset.fof); return RH.zeige('fotos'); }
    if (q('[data-find]')) return finde();
    if (q('[data-findan]')) return sucht();
    if (q('[data-findaus]')) { store.set('fo_find', { an: 0, nein: [] }); RH.zeige('fotos'); return toast('Suche ist aus, der Abgleich ist gelöscht. Deine Markierungen bleiben.'); }
    if (b = q('[data-bv]')) { const o = offen()[0]; if (!o) return; const ja = b.dataset.bv === 'ja'; if (ja) { setzMarke(o[0], o[1], 'ich'); merke('markiert', { foto: o[0], wer: 'ich' }); } else store.set('fo_find', { ...such(), nein: [...such().nein, o[0]] }); navigator.vibrate?.(ja ? [10, 30, 16] : 8); const k = $('.bv__b'); if (k.dataset.weg) return; k.dataset.weg = 1; k.classList.add(ja ? 'ist-ja' : 'ist-nein'); return setTimeout(() => { if ($('.bv')) vorschlag(); }, 380); }
    if (b = q('[data-album]')) return album(b.dataset.album);
    if (q('[data-alben]')) { store.set('fo_alben', store.get('fo_alben', 7) + 24); const y = $('#v-fotos').scrollTop; RH.zeige('fotos'); $('#v-fotos').scrollTop = y; return; }
    if (q('[data-abzur]')) return album(blatt);
    if (q('.ab [data-zurueck]')) blatt = null;
    if (b = q('[data-foto]')) { if (!q('.ab')) blatt = null; zeig(b.dataset.foto); if (RH.ich() && RH.ich().demo && !store.get('bdd', 0)) { store.set('bdd', 1); setTimeout(() => { RH.post.dazu('foto', 'jonas'); banner('jonas', 'Bist du das? Jonas sucht dich', '„Meld dich mal bei mir.“', () => { RH.post.weg('foto', 'jonas'); bistDuDas(); }); }, 14000); } return; }
    if (b = q('[data-fzur]')) return zeig(b.dataset.fzur);
    if (b = q('[data-like]')) { const id = b.dataset.like, l = likes(); store.set('fo_likes', l.includes(id) ? l.filter(x => x !== id) : [id, ...l]); b.classList.toggle('on'); b.setAttribute('aria-pressed', b.classList.contains('on')); b.closest('.fo__a').querySelector('b').textContent = zahl(foto(id)) + ' Likes'; if (b.classList.contains('on')) merke('like', { foto: id }); return; }
    if (q('[data-kfokus]')) return $('.fo__u input').focus();
    if (b = q('[data-at]')) { const i = $('.fo__u input'); i.value = i.value.replace(/@[a-zäöüß]*$/i, '@' + b.dataset.at + ' '); $('#vor').innerHTML = ''; return i.focus(); }
    if (b = q('[data-mark]')) return markiere(b.dataset.mark);
    if (b = q('[data-mkart]')) { document.querySelectorAll('[data-mkart]').forEach(x => x.classList.toggle('is-on', x === b)); document.querySelectorAll('[data-mkteil]').forEach(x => { x.hidden = x.dataset.mkteil !== b.dataset.mkart; }); return; }
    if (b = q('[data-konto]')) { const id = q('.fo').dataset.fid, w = b.dataset.konto; if (!wahl) return; setzMarke(id, wahl.slice(0, 4), w); merke('markiert', { foto: id, wer: w }); zeig(id); return toast(w === 'ich' ? 'Du bist markiert. Das Foto liegt unter „Von mir“.' : `@${w} ist markiert und bekommt eine Meldung.`); }
    if (b = q('[data-teil]')) return teile(b.dataset.teil);
    if (b = q('[data-story]')) { const f = foto(b.dataset.story); return RH.story({ src: bild(f), titel: 'Ich war da.', klein: `RUSH HOUR DORTMUND · ${f.n}`, id: f.id }); }
    if (q('[data-kmeld]')) return toast('Danke. Das Team schaut sich den Kommentar an.');
    if (b = q('[data-bd]')) { const a = b.dataset.bd; zu(); if (a === 'aus') return toast('Ausgeblendet. Du wirst zu diesem Foto nicht mehr gefragt.'); if (a === 'meld') return toast('Gemeldet. Das Team schaut es sich an.'); setzMarke('blasen', [36, 59, 9, 17], 'ich'); schreib('blasen', { w: 'jonas', t: 'Du mit den Händen in den Blasen. Meld dich mal bei mir.', i: 'sucht diese Person' }); schreib('blasen', { w: 'ich', t: 'Das bin ich.', i: 'hat sich gemeldet' }); RH.spotted.verbinden(RH.spotted.person('jonas')); return zeig('blasen', 1); }
    if (b = q('[data-profil]')) { const p = RH.spotted.person(b.dataset.profil); if (!p) return toast(`@${b.dataset.profil} hat kein öffentliches Profil.`); return RH.open(`<img class="pf__b" src="img/${p.bilder[0]}.webp" alt="${p.n}" style="object-position:${p.pos}"><h2 class="sh__t">${p.n} ${p.a}</h2><p class="sh__p">${p.h} · ${p.m}<br>${p.z}</p>${p.f.map(f => `<div class="pf__f"><small>${esc(f[0])}</small><b>${esc(f[1])}</b></div>`).join('')}<div class="bd__2"><button class="b" data-prst="${p.id}">Anstupsen</button><button class="b b--red" data-prgl="${p.id}">Getränk</button></div>`); }
    if (b = q('[data-prst]')) { RH.close(); return RH.spotted.stups(b.dataset.prst); }
    if (b = q('[data-prgl]')) { RH.close(); return RH.spotted.theke(b.dataset.prgl); }
  });
  RH.foto = zeig;
  RH.bistDuDas = bistDuDas;
})();

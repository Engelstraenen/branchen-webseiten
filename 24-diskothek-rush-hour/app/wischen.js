/* Wischen in Spotted: Kartenstapel mit Federn, Steckbrief mit einzeln likebaren Teilen, Treffer, Gegenblick.
   Rechts mögen, links weiter, hoch öffnet die Cheers-Theke aus spotted.js. Vorschau: Personen und Antworten sind Beispiele. */
(() => {
  const { $, esc, store, toast, V, voll, zu, merke, banner } = RH, sp = RH.spotted;
  const { HALLEN, SORTEN, summe, stapel, weg, treffer, profil, tag, mitTag, neu, antworte } = sp.innen, { person, kopf, verbinden, sag } = sp;
  const APP = $('#app'), ruhig = matchMedia('(prefers-reduced-motion: reduce)');
  const klemm = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), misch = (a, b, t) => a + (b - a) * t;
  /* Chrome meldet einen Fehler, wenn vor der ersten Berührung vibriert wird */
  const vib = m => { if (navigator.userActivation && navigator.userActivation.hasBeenActive && navigator.vibrate) navigator.vibrate(m); };
  const spaeter = (ms, f) => setTimeout(f, ms), frei = () => !$('#full').classList.contains('is-on') && !$('#sheet').classList.contains('is-on');

  const ZEICHEN = { undo: 'M9 5 4.500 9.500 9 14M5 9.500h9a5 5 0 0 1 0 10h-3', hoch: 'M6 14l6-6 6 6', play: 'M8 5v14l11-7z', pause: 'M8 5v14M16 5v14' };
  const ic = n => ZEICHEN[n] ? `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${ZEICHEN[n]}"/></svg>` : RH.ic(n);
  /* Gläser, die sich füllen: Umriss, Füllung, Füllhöhe voll und leer */
  const GLAS = { shot: ['M28 22h44l-7 68H35z', 'M31 24h38l-6.400 63H37.400z', 24, 88], bier: ['M30 12h40l-4 78H34z', 'M32.500 15h35l-3.600 72H36.100z', 15, 88], sekt: ['M38 8h24l-3 44q-9 10-18 0zM50 57v31M37 90h26', 'M40.300 11h19.400l-2.700 40q-7 8-14 0z', 11, 56], long: ['M32 10h36l-4 82H36z', 'M34.500 13h31l-3.700 76H38.200z', 13, 89], lillet: ['M28 10h44l-3 26q-4 18-19 18T31 36zM50 54v34M34 90h32', 'M30.500 13h39l-2.700 23q-4 15-16.800 15T33.200 36z', 13, 51] };
  let nr = 0;
  const glas = art => { const g = GLAS[art], id = `wgl${++nr}`; return `<svg class="w-glas" viewBox="0 0 100 100" data-voll="${g[2]}" data-leer="${g[3]}" aria-hidden="true"><clipPath id="${id}"><rect x="0" width="100" height="100" y="${g[3]}"/></clipPath><path class="w-glas__f" d="${g[1]}" clip-path="url(#${id})"/><path class="w-glas__u" d="${g[0]}"/></svg>`; };
  const fuell = (svg, q) => svg.querySelector('rect').setAttribute('y', misch(+svg.dataset.leer, +svg.dataset.voll, klemm(q)).toFixed(2));

  /* ---------- Federn: ein Takt für alles, was sich bewegt ---------- */
  const takt = { l: new Set(), id: 0, t: 0, an(f) { this.l.add(f); if (!this.id) { this.t = performance.now(); this.id = requestAnimationFrame(lauf); } } };
  const lauf = t => { const dt = klemm((t - takt.t) / 1000, .001, .034); takt.t = t; takt.l.forEach(f => { if (f(dt) === false) takt.l.delete(f); }); takt.id = takt.l.size ? requestAnimationFrame(lauf) : 0; };
  function feder(start, zeig, k0 = 240, d0 = 24) {
    const w = { ...start }, z = { ...start }, t = {}; let k = k0, d = d0, laeuft = false, fertig = null;
    Object.keys(w).forEach(n => { t[n] = 0; });
    const schritt = dt => {
      if (!laeuft) return false; let ruhe = true; const kk = ruhig.matches ? 420 : k, dd = ruhig.matches ? 41 : d;
      for (let s = 0; s < 3; s++) for (const n in w) { t[n] += (-kk * (w[n] - z[n]) - dd * t[n]) * dt / 3; w[n] += t[n] * dt / 3; }
      for (const n in w) { const e = n === 's' || n === 'o' || n === 'q' ? .002 : .3; if (Math.abs(w[n] - z[n]) > e || Math.abs(t[n]) > e * 12) ruhe = false; }
      if (ruhe) { for (const n in w) { w[n] = z[n]; t[n] = 0; } laeuft = false; }
      zeig(w, z, t); if (ruhe && fertig) { const f = fertig; fertig = null; f(); }
      return laeuft;
    };
    const f = { w, z,
      setz(o) { laeuft = false; fertig = null; for (const n in o) w[n] = z[n] = o[n]; for (const n in t) t[n] = 0; zeig(w, z, t); return f; },
      ziel(o, opt = {}) { Object.assign(z, o); if (opt.tempo) Object.assign(t, opt.tempo); k = opt.k || k0; d = opt.d || d0; fertig = opt.fertig || null; if (!laeuft) { laeuft = true; takt.an(schritt); } return f; },
      halt() { laeuft = false; fertig = null; for (const n in w) z[n] = w[n]; } };
    zeig(w, z, t); return f;
  }

  /* ---------- Finger und Maus, Maße immer in App-Pixeln ---------- */
  const lokal = e => { const r = APP.getBoundingClientRect(), s = r.width / APP.offsetWidth || 1; return { x: (e.clientX - r.left) / s, y: (e.clientY - r.top) / s }; };
  const feld = el => { const a = APP.getBoundingClientRect(), s = a.width / APP.offsetWidth || 1, r = el.getBoundingClientRect(); return { x: (r.left - a.left) / s, y: (r.top - a.top) / s, w: r.width / s, h: r.height / s }; };
  function zieh(el, h) {
    let g = null, letzt = { t: 0, x: 0, y: 0 };
    el.addEventListener('pointerdown', e => {
      if (g || e.button > 0 || (h.darf && !h.darf(e))) return;
      const o = lokal(e); g = { id: e.pointerId, o, knopf: !!e.target.closest('button'), spur: [{ ...o, t: performance.now() }], zog: false };
      addEventListener('pointermove', bewegt); addEventListener('pointerup', ende); addEventListener('pointercancel', ende);
    });
    /* am Fenster, sonst verliert eine schnelle Maus die Karte */
    const bewegt = e => {
      if (!g || e.pointerId !== g.id) return;
      const q = lokal(e), dx = q.x - g.o.x, dy = q.y - g.o.y; g.spur.push({ ...q, t: performance.now() }); if (g.spur.length > 8) g.spur.shift();
      if (!g.zog) { if (Math.hypot(dx, dy) < 7) return; g.zog = true; try { el.setPointerCapture(e.pointerId); } catch { /* Finger schon weg */ } if (h.an) h.an(g.o); }
      if (h.zug) h.zug({ dx, dy });
    };
    const ende = e => {
      if (!g || e.pointerId !== g.id) return; const G = g; g = null;
      removeEventListener('pointermove', bewegt); removeEventListener('pointerup', ende); removeEventListener('pointercancel', ende);
      if (!el.isConnected) return;
      const q = lokal(e), ab = e.type !== 'pointerup', jetzt = performance.now(), alt = G.spur.find(s => jetzt - s.t < 110), neu2 = G.spur[G.spur.length - 1], dt = alt && neu2.t - alt.t > 8 ? (neu2.t - alt.t) / 1000 : 0;
      if (G.zog) { if (h.los) h.los({ dx: q.x - G.o.x, dy: q.y - G.o.y, vx: dt ? (neu2.x - alt.x) / dt : 0, vy: dt ? (neu2.y - alt.y) / dt : 0, ab }); return; }
      if (ab || G.knopf) return;
      if (h.doppel && e.timeStamp - letzt.t < 400 && Math.hypot(q.x - letzt.x, q.y - letzt.y) < 34) { letzt.t = 0; return h.doppel(q); }
      letzt = { t: e.timeStamp, ...q }; if (h.tipp) h.tipp(q);
    };
  }

  /* ---------- Ansicht ---------- */
  const start = V.spotted;
  V.spotted = () => {
    if (!store.get('sp_start', false)) return start();
    queueMicrotask(beleben);
    const da = !RH.nacht() && RH.naechste();
    return `<div class="sp${da ? ' sp--da' : ''}"><div class="sp__top"><div class="sp__ha" role="tablist" aria-label="Halle">${HALLEN.map(h => `<button role="tab" aria-selected="${h === store.get('sp_halle', 'Alle')}" data-sph="${h}">${h}</button>`).join('')}</div>
        <button class="sp__ch" data-spchats></button></div>
      ${da ? '<div class="w-da" id="w-da"></div>' : ''}<div class="sp__k" id="sp-k"></div><div class="w-gl" aria-hidden="true">${glas('shot')}<b>Cheers</b></div>
      <div class="sp__b"><button class="rd" data-spzur aria-label="Letzte Karte zurückholen">${ic('undo')}</button><button class="rd rd--g" data-sw="-1" aria-label="Weiter">${ic('x')}</button><button class="rd" data-spst aria-label="Stupsen">${ic('poke')}</button><button class="rd" data-spgl aria-label="Cheers schicken">${ic('glass')}</button><button class="rd rd--g rd--r" data-sw="1" aria-label="Gefällt mir">${ic('heart')}</button></div></div>`;
  };
  let akt = null;
  function beleben() { const st = $('#sp-k'); if (!st || st.dataset.an) return; st.dataset.an = 1; akt = karten(st); zahl(); samstag(); }
  /* Zähler am Chat: Treffer und wer gerade etwas von dir mag */
  function zahl() { const b = $('.sp__ch'); if (!b) return; const n = treffer().length + (gegen() ? 1 : 0); b.setAttribute('aria-label', n ? `Chats öffnen, ${n} offen` : 'Chats öffnen'); b.innerHTML = RH.ic('chat') + (n ? `<b>${n}</b>` : ''); }

  /* „Kommst du auch Samstag?“ fragt immer nach der nächsten Nacht im Kalender */
  function samstag(frage) {
    const s = $('#w-da'), e = RH.naechste(); if (!s || !e) return;
    const da = store.get('sp_dabei', {})[e.iso], auch = ['emma', 'sara', 'lea'].filter(x => !store.get('sp_block', []).includes(x)).map(x => person(x).n);
    s.innerHTML = frage ? `<p><b>Kommst du auch ${tag()}?</b></p><button data-spda="1">Ja</button><button data-spda="0">Noch offen</button>`
      : da === undefined ? `<p>Nächste Nacht<b>${e.wd} ${e.d}</b></p><button data-spda="?">Kommst du auch ${tag()}?</button>`
        : `<p><b>${da ? `Du kommst ${tag()}` : `${tag()} noch offen`}</b>${da ? (auch.length > 1 ? `${auch.slice(0, -1).join(', ')} und ${auch.slice(-1)} auch` : `${e.wd} ${e.d}`) : `Nächste Nacht ${e.wd} ${e.d}`}</p><button data-spda="?">Ändern</button>`;
  }

  /* ---------- Karten ---------- */
  const richtung = {}; let vorn = '', gewischt = 0;
  const liste = () => { const l = stapel(); return vorn ? l.sort((a, b) => (b.id === vorn) - (a.id === vorn)) : l; };
  /* Zurückholen geht für alle, die keine Treffer sind und zum Filter passen */
  const letzte = () => { const t = treffer().map(x => x.id), passt = stapel([]).map(x => x.id); return weg().filter(id => passt.includes(id) && !t.includes(id)).pop(); };
  const seiten = p => [{ b: p.bilder[0], pos: p.pos }, ...(p.gruppe ? [{ b: 'gruppe', pos: p.gruppe }] : []), ...p.f.map(f => ({ b: p.bilder[0], pos: p.nah, f }))];

  function karten(st) {
    const sp0 = st.closest('.sp'), W = () => sp0.offsetWidth, H = () => sp0.offsetHeight, quer = () => W() > H(), leiste = sp0.querySelector('.sp__b');
    const gl = sp0.querySelector('.w-gl'), glSvg = gl.querySelector('svg'), glT = gl.querySelector('b');
    let oben = null, unten = null, offen = null;

    function karte(p) {
      const el = document.createElement('article'), sn = seiten(p); el.className = 'sk'; el.dataset.sk = p.id; el.setAttribute('aria-label', `${p.n}, ${p.a}`);
      el.innerHTML = `<div class="sk__f">${sn.map((s, k) => `<img class="sk__b${k ? '' : ' on'}${s.f ? ' sk__b--n' : ''}" src="img/${s.b}.webp" alt="${k ? '' : p.n}" style="object-position:${s.pos}" draggable="false">`).join('')}</div><div class="sk__v"></div><div class="sk__st" aria-hidden="true">${sn.map((_, k) => `<i class="${k ? '' : 'on'}"></i>`).join('')}</div>
        <b class="sk__ja" aria-hidden="true">${ic('heart')}</b><b class="sk__no" aria-hidden="true">Weiter</b>
        <div class="sk__t"><span class="sk__h${p.hier ? '' : ' sk__h--n'}">${p.hier ? 'Heute hier' : esc(mitTag(p.sa))}</span><h2>${p.n} <em>${p.a}</em>${p.ok ? RH.ic('shield') : ''}</h2><div class="sk__p"></div>
          <div class="sk__z"><button class="chb" data-samml="${p.id}">${RH.ic('glass')}<b>${summe(p.c)}</b> Cheers</button><button class="chb chb--s" data-spsb>${ic('hoch')}Steckbrief</button></div></div><div class="sk__d"></div>`;
      const ja = el.querySelector('.sk__ja'), no = el.querySelector('.sk__no'), foto = el.querySelector('.sk__f'), k = { el, p, sn, seite: 0, weg: false, dunkel: el.querySelector('.sk__d') };
      k.f = feder({ x: 0, y: 0, r: 0, s: 1, k: 0 }, w => {
        const q = w.x / (W() * .32), hoch = Math.abs(w.y) > Math.abs(w.x) * 1.15;
        el.style.transform = `translate3d(${w.x}px, ${w.y}px, 0) rotate(${w.r}deg) scale(${w.s}) rotateY(${w.k}deg)`;
        ja.style.opacity = hoch ? 0 : klemm(q * 1.2); ja.style.transform = `scale(${.5 + klemm(q) * .5}) rotate(${-14 + klemm(q) * 6}deg)`;
        no.style.opacity = hoch ? 0 : klemm(-q * 1.2); no.style.transform = `rotate(${12 - klemm(-q) * 4}deg) scale(${1.25 - klemm(-q) * .25})`;
        foto.style.transform = `translate3d(${-w.x * .06}px, 0, 0) scale(1.06)`;
        if (k !== oben) return; if (unten && !k.weg) heben(klemm(Math.hypot(w.x, w.y) / (W() * .55)));
        kelch(hoch && w.y < 0 && !k.weg && !k.fragt ? -w.y / (H() * .22) : 0);
      }, 260, 21);
      text(k); return k;
    }
    const text = k => { const f = k.sn[k.seite].f; k.el.classList.toggle('ist-frage', !!f); k.el.querySelector('.sk__p').innerHTML = f ? `<span>${esc(f[0])}</span><b>${esc(f[1])}</b>` : `<span>${k.p.h} · ${k.p.m}</span><span>${k.p.z}</span>`; };
    const heben = q => { unten.f.setz({ s: .92 + .08 * q }); unten.dunkel.style.opacity = .55 * (1 - q); };
    /* Hochziehen füllt das Glas, voll heißt loslassen */
    let randvoll = false;
    const kelch = q => { gl.style.opacity = klemm(q * 2.2); gl.style.transform = `translate(-50%, -50%) scale(${.7 + klemm(q) * .3})`; fuell(glSvg, q); if (q >= 1 !== randvoll) { randvoll = q >= 1; glT.textContent = randvoll ? 'Loslassen' : 'Cheers'; gl.classList.toggle('ist-voll', randvoll); if (randvoll) vib(18); } };

    function legen() {
      const l = liste();
      if (!oben && l[0]) { oben = karte(l[0]); st.append(oben.el); }
      if (oben) greifbar(oben); const n = l.find(x => !oben || x.id !== oben.p.id);
      if (oben && n && !unten) { unten = karte(n); unten.el.inert = true; st.prepend(unten.el); heben(0); }
      if (!oben && !st.querySelector('.sp__leer')) st.insertAdjacentHTML('afterbegin', '<div class="sp__leer"><h2>Alle <br>gesehen.</h2><p>Mehr Leute siehst du, sobald die nächsten an der Tür gescannt werden.</p><button class="b b--red" data-spneu>Noch mal von vorn</button><button class="b" data-sprofil>Profil und Suche</button></div>');
      leiste.classList.toggle('ist-aus', !oben); leiste.querySelector('[data-spzur]').disabled = !letzte();
    }
    function greifbar(k) {
      k.el.inert = false; if (k.bereit) return; k.bereit = true; let an = { x: 0, y: 0 }, kippt = 1;
      zieh(k.el, { darf: () => k === oben && !k.weg && !k.fragt,
        an: o => { an = { x: k.f.w.x, y: k.f.w.y }; kippt = o.y - feld(sp0).y > H() * .55 ? -1 : 1; k.f.halt(); k.el.classList.add('zieht'); if (offen) offen.zu(); },
        zug: g => { const x = an.x + g.dx, y = an.y + (g.dy > 0 ? g.dy * .35 : g.dy); k.f.ziel({ x, y, r: x / W() * 15 * kippt, s: 1, k: 0 }, { k: 1100, d: 58 }); },
        los: g => { k.el.classList.remove('zieht'); if (k.weg) return; const { x, y } = k.f.z, hoch = -y > Math.abs(x) * 1.15;
          if (!g.ab && hoch && (-y > H() * .22 || (g.vy < -900 && -y > 50))) return hochgewischt();
          if (!g.ab && !hoch && (Math.abs(x) > W() * .32 || (Math.abs(g.vx) > 620 && Math.abs(x) > 28 && Math.sign(g.vx) === Math.sign(x)))) return fort(Math.sign(x), { x: g.vx, y: g.vy });
          ruhe(k, { x: g.vx * .5, y: g.vy * .3 }); },
        tipp: q => { if (offen) return offen.zu(); const f = feld(sp0), x = q.x - f.x; if (quer() ? x > W() * .5 : q.y - f.y > H() * .66) return steckbrief(); blaettern(k, x > (quer() ? W() * .25 : W() / 2) ? 1 : -1); } });
    }
    const ruhe = (k, tempo) => k.f.ziel({ x: 0, y: 0, r: 0, s: 1 }, { k: 300, d: 18, tempo });
    function blaettern(k, r) { const n = klemm(k.seite + r, 0, k.sn.length - 1), fest = n === k.seite; if (!fest) { k.seite = n; k.el.querySelectorAll('.sk__b').forEach((b, j) => b.classList.toggle('on', j === n)); k.el.querySelectorAll('.sk__st i').forEach((b, j) => b.classList.toggle('on', j <= n)); text(k); vib(6); } k.f.ziel({ k: 0 }, { k: 300, d: 15, tempo: { k: r * (fest ? 150 : 70) } }); }

    /* r = 1 mögen, -1 weiter. teil: Das Herz kam schon mit einem Teil aus dem Steckbrief */
    function fort(r, tempo = { x: 0, y: 0 }, teil) {
      const k = oben, p = k && k.p; if (!k || k.weg || k.fragt) return;
      if (r > 0 && !RH.ich()) { ruhe(k); return RH.anmelden(); }
      if (offen) offen.zu(); k.weg = true; k.el.classList.add('geht'); kelch(0); vib(r < 0 ? 8 : [10, 30, 16]); vorn = ''; richtung[p.id] = r; store.set('sp_weg', [...weg().filter(x => x !== p.id), p.id]);
      if (r > 0) { if (!teil) merke('like', { an: p.n }); if (p.mag) { frageOffen(p.id); verbinden(p); } }
      k.f.ziel({ x: r * W() * 1.55, y: k.f.w.y + tempo.y * .18, r: r * 24 * (Math.sign(k.f.w.r * r) || 1) }, { k: 95, d: 19, tempo: { x: tempo.x, y: tempo.y, r: tempo.x * .02 }, fertig: () => k.el.remove() });
      const stempel = k.el.querySelector(r > 0 ? '.sk__ja' : '.sk__no'); requestAnimationFrame(() => { stempel.style.opacity = 1; });
      oben = unten; unten = null; if (oben) { oben.f.ziel({ s: 1 }, { k: 260, d: 20 }); oben.dunkel.style.transition = 'opacity .3s'; oben.dunkel.style.opacity = 0; } legen(); zahl();
      if (r > 0) p.mag ? spaeter(260, () => treff(p)) : toast(teil ? `Ist bei ${p.n}.` : `${p.n} erfährt es nur, wenn es passt.`);
      if (++gewischt === 2) spaeter(1600, melden);
    }
    function zurueck() {
      const id = letzte(); if (!id) return; if (offen) offen.zu(); store.set('sp_weg', weg().filter(x => x !== id)); vorn = id; vib(10);
      const leer = st.querySelector('.sp__leer'); if (leer) leer.remove(); if (unten) { unten.el.remove(); unten = null; }
      if (oben) { unten = oben; oben = null; unten.f.setz({ x: 0, y: 0, r: 0, k: 0 }); unten.el.inert = true; heben(0); }
      const r = richtung[id] || -1; oben = karte(person(id)); st.append(oben.el); oben.f.setz({ x: r * W() * 1.3, y: 20, r: r * 20 }); oben.f.ziel({ x: 0, y: 0, r: 0 }, { k: 170, d: 19 }); legen(); zahl();
    }
    /* Hoch geht in die vorhandene Theke, dahinter liegt die Karte wieder an ihrem Platz */
    function hochgewischt() {
      const k = oben; if (!k || k.fragt || k.weg) return; if (!RH.ich()) { ruhe(k); return RH.anmelden(); }
      k.fragt = true; kelch(0); k.f.ziel({ x: 0, y: -H() * .07, r: 0, s: .95 }, { k: 260, d: 22 }); sp.theke(k.p.id); spaeter(420, () => { k.fragt = false; ruhe(k); });
    }

    /* ---------- Steckbrief: zieht von unten hoch, jeder Teil lässt sich einzeln mögen ---------- */
    function steckbrief() {
      const k = oben; if (!k || offen) return; const p = k.p, b = document.createElement('section'), mag = store.get('sp_teile', {})[p.id] || []; b.className = 'w-sb'; b.setAttribute('aria-label', `Steckbrief von ${p.n}`);
      const herz = was => `<button class="w-hz${mag.includes(was) ? ' on' : ''}" data-spherz aria-label="${esc(was)} mögen">${ic('heart')}</button>`;
      const teil = (art, name, innen, i = '') => `<div class="w-t w-t--${art}" data-art="${art}" data-name="${esc(name)}" data-i="${i}">${innen}${herz(name)}</div>`;
      const satz = i => teil('f', p.f[i][0], `<small>${esc(p.f[i][0])}</small><q>${esc(p.f[i][1])}</q>`, i);
      b.innerHTML = `<button class="w-sb__g" aria-label="Steckbrief schließen"><i></i></button><div class="w-sb__i"><header><h3>${p.n}, ${p.a}</h3><p>${p.h} · ${p.m} · ${p.z}</p><p class="w-sb__h">Tipp zweimal auf etwas, das dir gefällt.</p></header>
        ${satz(0)}${teil('song', 'Mein Song', `<div class="w-so"><button class="w-so__p" data-spsong aria-label="Song anhalten">${ic('pause')}</button><div><small>Mein Song</small><b>${esc(p.song[0])}</b><span>${esc(p.song[1])}</span></div><canvas aria-hidden="true"></canvas></div>`)}
        ${teil('cs', 'Cheers-Sammlung', `<h4>${summe(p.c)} Cheers</h4><ul class="w-cs">${SORTEN.map((s, i) => `<li${p.c[i] ? '' : ' class="leer"'}>${glas(s[0])}<b>${p.c[i]}</b><span>${s[1]}</span></li>`).join('')}</ul>`)}
        ${p.gruppe ? teil('foto', 'Foto', `<img src="img/gruppe.webp" alt="${p.n} mit Freundinnen" draggable="false">`) : ''}${satz(1)}${teil('sa', p.hier ? 'Heute hier' : tag(), `<small>${p.hier ? 'Heute Nacht' : 'Nächste Nacht'}</small><q>${p.hier ? `Du findest mich hier: ${p.h}.` : esc(mitTag(p.sa))}</q>`)}
        <footer><button class="b b--red" data-spgl="${p.id}">${RH.ic('glass')}Schick ${p.n} ein Cheers</button><button class="b" data-spst="${p.id}">Stupsen</button><button class="b" data-schutz="${p.id}">Melden</button></footer></div>`;
      sp0.append(b); const hoch = b.offsetHeight + 4; song(b, p); sammeln(b.querySelector('.w-t--cs'), p); leiste.classList.add('ist-unten');
      const f = feder({ y: hoch }, w => { b.style.transform = `translate3d(0, ${w.y}px, 0)`; if (!quer()) st.style.transform = `translate3d(0, ${-(1 - w.y / hoch) * H() * .13}px, 0)`; }, 270, 26).ziel({ y: 0 }); vib(8);
      const meins = offen = { zu(t = 0) { if (offen === meins) offen = null; b.style.pointerEvents = 'none'; b.inert = true; leiste.classList.remove('ist-unten'); f.ziel({ y: hoch + 10 }, { tempo: { y: t }, d: 30, fertig: () => { b.remove(); if (!offen) st.style.transform = ''; } }); } };
      const g = b.querySelector('.w-sb__g'); g.focus({ preventScroll: true }); g.addEventListener('click', () => { if (offen === meins && f.w.y < 8) meins.zu(); });
      [g, b.querySelector('header')].forEach(e => zieh(e, { zug: q => f.ziel({ y: Math.max(-10, q.dy) }, { k: 1100, d: 60 }), los: q => (q.dy > 90 || q.vy > 500) ? meins.zu(q.vy) : f.ziel({ y: 0 }) }));
      b.querySelectorAll('.w-t').forEach(t => { zieh(t, { doppel: q => { if (RH.ich()) knospe(q); spaeter(160, () => heb(t, p, k)); } }); t.querySelector('[data-spherz]').addEventListener('click', () => heb(t, p, k)); });
    }

    /* Der Teil hebt sich heraus, dazu ein Satz, dann fliegt beides los */
    function heb(t, p, k) {
      if (!RH.ich()) return RH.anmelden(); if ($('.w-hl') || !t.isConnected || k !== oben) return;
      const r = feld(t), l = document.createElement('div'), schm = APP.offsetWidth > APP.offsetHeight, AW = APP.offsetWidth, AH = APP.offsetHeight, name = t.dataset.name; l.className = 'w-hl'; sp0.style.transition = '';
      const vor = t.dataset.i ? p.f[t.dataset.i][2] : { foto: ['Welcher Abend war das?', 'Wer hat das Foto gemacht?', 'Da war ich auch.'], song: ['Den wünsche ich mir %.', 'Kannst du die zweite Strophe?', 'Mein Song ist besser. Wetten?'], cs: ['Auf wen hast du zuletzt angestoßen?', 'Team Sekt, alles klar.', `Von mir kommt Nummer ${summe(p.c) + 1}.`], sa: p.hier ? ['Ich komme rüber.', 'Wo genau?', 'Erst tanzen oder erst Bar?'] : ['Ich komme auch.', 'Wann seid ihr da?', 'Treffen wir uns an der Garderobe?'] }[t.dataset.art];
      l.innerHTML = `<div class="w-hl__d"></div><div class="w-hl__t"></div><form role="dialog" aria-modal="true" aria-label="Satz an ${p.n}"><label for="w-satz">Dein Satz an ${p.n}</label><input id="w-satz" autocomplete="off" maxlength="120" placeholder="Schreib was dazu" enterkeyhint="send"><div class="w-vor">${vor.map(s => `<button type="button">${esc(mitTag(s))}</button>`).join('')}</div><div class="w-zwei"><button type="button" class="b b--hell" data-ab>Doch nicht</button><button class="b b--red">${ic('heart')}Schicken</button></div></form>`;
      const kl = t.cloneNode(true), box = l.querySelector('.w-hl__t'); kl.style.width = r.w + 'px'; kl.style.height = r.h + 'px'; kl.inert = true; box.append(kl); APP.append(l); t.style.visibility = 'hidden'; const cv = kl.querySelector('canvas'); if (cv) welle(cv, p);
      kl.querySelectorAll('.w-glas rect').forEach((x, i) => x.setAttribute('y', t.querySelectorAll('.w-glas rect')[i].getAttribute('y')));
      const form = l.querySelector('form'), inp = l.querySelector('input'), d = l.querySelector('.w-hl__d');
      const platzH = schm ? AH - 40 : Math.max(110, AH - form.offsetHeight - 64), platzB = schm ? AW * .46 - 30 : AW - 36, s = Math.min(1, platzB / r.w, platzH / r.h), zx = schm ? (AW * .46 - r.w * s) / 2 + 6 : (AW - r.w * s) / 2, zy = schm ? (AH - r.h * s) / 2 : 22 + Math.max(0, (platzH - r.h * s) * .4);
      let flug = false; const lage = feder({ x: r.x, y: r.y, s: 1, r: 0, o: 0 }, w => { box.style.transform = `translate3d(${w.x}px, ${w.y}px, 0) scale(${w.s}) rotate(${w.r}deg)`; if (!flug) { d.style.opacity = klemm(w.o); sp0.style.scale = 1 - klemm(w.o) * .06; } }, 250, 20).ziel({ x: zx, y: zy, s, r: -1.4, o: 1 }, { tempo: { s: .9 } });
      if (!schm) form.style.top = `${zy + r.h * s + 18}px`; const fo = feder({ y: 60, o: 0 }, w => { form.style.transform = `translate3d(0, ${w.y}px, 0)`; form.style.opacity = klemm(w.o); }, 260, 25); spaeter(130, () => fo.ziel({ y: 0, o: 1 })); vib(10);
      let schreibt = null; const knoepfe = [...l.querySelectorAll('.w-vor button')];
      inp.addEventListener('input', () => { schreibt = null; knoepfe.forEach(b => b.classList.remove('on')); });
      knoepfe.forEach(b => b.addEventListener('click', () => { knoepfe.forEach(x => x.classList.toggle('on', x === b)); vib(6); const ganz = schreibt = b.textContent; let n = 0; (function m() { if (schreibt !== ganz || !l.isConnected) return; inp.value = ganz.slice(0, ++n); if (n < ganz.length) spaeter(16, m); })(); }));
      const ab = () => { if (flug) return; l.style.pointerEvents = 'none'; fo.ziel({ y: 50, o: 0 }, { d: 34 }); sp0.style.scale = ''; const n = feld(t); lage.ziel({ x: n.x, y: n.y, s: 1, r: 0, o: 0 }, { fertig: () => { t.style.visibility = ''; sp0.style.scale = ''; l.remove(); } }); };
      l.querySelector('[data-ab]').addEventListener('click', ab); d.addEventListener('click', ab); l.addEventListener('keydown', e => { if (e.key === 'Escape') { e.stopPropagation(); ab(); } });
      form.addEventListener('submit', e => { e.preventDefault(); if (flug || l.dataset.weg) return; l.dataset.weg = 1; const satz = (schreibt || inp.value).trim(); schreibt = null; inp.blur();
        if (satz) { const z = document.createElement('p'); z.className = 'w-hl__z'; z.style.fontSize = 17 / s + 'px'; z.textContent = satz; box.append(z); feder({ q: .3 }, w => { z.style.transform = `scale(${w.q}) rotate(-2deg)`; }, 400, 19).ziel({ q: 1 }); }
        merke('like', { an: p.n, teil: name, satz }); const m = store.get('sp_teile', {}); store.set('sp_teile', { ...m, [p.id]: [...(m[p.id] || []).filter(x => x !== name), name] });
        sag(p.id, { ich: 1, k: satz ? `Zu: ${name}` : 'Herz für', t: satz || name });
        fo.ziel({ y: 40, o: 0 }, { d: 34 }); vib([10, 60, 24]);
        spaeter(satz ? 620 : 140, () => { flug = true; lage.ziel({ x: zx - 26, y: zy + 26, r: -5, s: s * .94 }, { k: 420, d: 30 });
          spaeter(170, () => { lage.ziel({ x: AW * 1.25, y: -AH * .35, r: 26, s: s * .5 }, { k: 70, d: 13, tempo: { x: 300, y: -500 }, fertig: () => l.remove() }); d.style.transition = 'opacity .35s'; d.style.opacity = 0; l.style.pointerEvents = 'none'; sp0.style.transition = 'scale .3s'; sp0.style.scale = ''; if (k === oben) fort(1, { x: 500, y: -120 }, true); }); }); });
    }

    oben = null; legen(); kelch(0); hinweis(sp0);
    leiste.addEventListener('click', e => { const b = e.target.closest('.rd'); if (b) feder({ s: .8 }, w => { b.style.transform = w.s === 1 ? '' : `scale(${w.s})`; }, 420, 13).ziel({ s: 1 }); });
    return { st, fort, zurueck, hochgewischt, steckbrief, get offen() { return offen; } };
  }

  /* Einmal beim ersten Mal, verschwindet mit der ersten Berührung */
  function hinweis(sp0) {
    if (store.get('sp_hin', false)) return; store.set('sp_hin', true); const h = document.createElement('div'); h.className = 'w-hin'; h.setAttribute('role', 'status');
    h.innerHTML = `<span>${RH.ic('heart')}<b>Rechts</b>mögen</span><span>${RH.ic('x')}<b>Links</b>weiter</span><span>${RH.ic('glass')}<b>Hoch</b>Cheers</span>`; sp0.append(h);
    const raus = () => { h.classList.add('ist-weg'); spaeter(300, () => h.remove()); }; sp0.addEventListener('pointerdown', raus, { once: true }); spaeter(6000, raus);
  }
  /* Herz genau da, wo getippt wurde */
  function knospe(q) { vib(12); const h = document.createElement('div'); h.className = 'w-kn'; h.innerHTML = RH.ic('heart'); APP.append(h); feder({ s: .2, y: 0 }, w => { h.style.transform = `translate3d(${q.x}px, ${q.y + w.y}px, 0) translate(-50%, -50%) scale(${w.s}) rotate(-10deg)`; }, 420, 13).ziel({ s: 1, y: -18 }); spaeter(620, () => { h.style.opacity = 0; spaeter(260, () => h.remove()); }); }

  /* Wellenform zum Song, in der Vorschau ohne Ton */
  function welle(cv, p) {
    let s = 7; for (const z of p.id + p.song[0]) s = (s * 31 + z.charCodeAt(0)) % 9973;
    const zufall = () => (s = (s * 16807) % 2147483647) / 2147483647, n = 46, a = Array.from({ length: n }, (_, i) => .22 + .78 * Math.pow(zufall(), 1.3) * (.55 + .45 * Math.sin(i / n * Math.PI)));
    const x = cv.getContext('2d'), z = { an: true, q: .18 }; let sicht = true, w = 0, h = 0, t0 = 0;
    const mass = () => { const d = Math.min(2, devicePixelRatio || 1); w = cv.offsetWidth; h = cv.offsetHeight; cv.width = w * d; cv.height = h * d; x.setTransform(d, 0, 0, d, 0, 0); };
    mass(); new ResizeObserver(mass).observe(cv); new IntersectionObserver(e => { sicht = e[e.length - 1].isIntersecting; }).observe(cv);
    takt.an(dt => { if (!cv.isConnected) return false; if (!sicht || !w) return true; if (z.an) { t0 += dt; z.q = (z.q + dt / 34) % 1; }
      x.clearRect(0, 0, w, h); const b = w / n, bei = z.q * n;
      for (let i = 0; i < n; i++) { const nah = Math.max(0, 1 - Math.abs(i - bei) / 5), hub = z.an && !ruhig.matches ? .16 * Math.sin(t0 * 9 + i * .9) * (.35 + nah) : 0, y = Math.max(3, (a[i] + hub) * h * .92); x.fillStyle = i < bei ? '#d7141e' : 'rgba(241,238,232,.42)'; x.fillRect(i * b + b * .2, (h - y) / 2, b * .6, y); }
      return true; });
    return z;
  }
  function song(b, p) { const z = welle(b.querySelector('canvas'), p), k = b.querySelector('[data-spsong]'); k.addEventListener('click', () => { z.an = !z.an; k.innerHTML = ic(z.an ? 'pause' : 'play'); k.setAttribute('aria-label', z.an ? 'Song anhalten' : 'Song abspielen'); if (z.an) toast('In der Vorschau läuft der Song ohne Ton.'); }); }
  /* Gläser füllen sich, sobald die Sammlung im Bild ist */
  function sammeln(t, p) { const g = [...t.querySelectorAll('.w-glas')], max = Math.max(...p.c, 1); let lief = false; new IntersectionObserver((e, o) => { if (lief || !e.some(k => k.isIntersecting)) return; lief = true; o.disconnect(); g.forEach((s, i) => { const f = feder({ q: 0 }, w => fuell(s, w.q), 70, 9); spaeter(i * 90, () => f.ziel({ q: p.c[i] ? .3 + .7 * p.c[i] / max : 0 })); }); }, { threshold: .4 }).observe(t); }

  /* ---------- Treffer: beide Fotos prallen aufeinander, dann eine gemeinsame Frage ---------- */
  const ichBild = () => { const me = RH.ich(); return me && me.demo && !me.bild ? 'img/mia.webp' : RH.bild(); };
  const beantwortet = id => store.get('chat_' + id, []).some(m => m.fr);
  const frageOffen = id => { if (!beantwortet(id)) store.set('sp_frage', [...store.get('sp_frage', []).filter(x => x !== id), id]); };
  function antwort(id, n) { const p = person(id), f = p.t; store.set('sp_frage', store.get('sp_frage', []).filter(x => x !== id)); merke('chat', { mit: p.n, frage: f[0] });
    sag(id, { fr: 1, k: f[0], du: f[n + 1], sie: f[f[3] + 1], t: n === f[3] ? `Ihr sagt beide: ${f[n + 1]}` : `Du: ${f[n + 1]}. ${p.n}: ${f[f[3] + 1]}.` }); }
  function splitter(wo) { for (let n = 0; n < 14; n++) { const s = document.createElement('i'), w = n / 14 * 6.283 + .2, d = 130 + (n * 47) % 90; s.className = 'w-spl'; wo.append(s); s.animate([{ transform: `translate(-50%, -50%) rotate(${w}rad) scale(1.3)`, opacity: 1 }, { transform: `translate(calc(-50% + ${Math.cos(w) * d}px), calc(-50% + ${Math.sin(w) * d}px)) rotate(${w + 3}rad) scale(.2)`, opacity: 0 }], { duration: 620 + (n * 31) % 200, easing: 'cubic-bezier(.1,.7,.3,1)' }).onfinish = () => s.remove(); } }
  function treff(p) {
    verbinden(p); if (beantwortet(p.id)) return sp.oeffne(p.id); frageOffen(p.id); const f = p.t, B = APP.offsetWidth, HO = APP.offsetHeight;
    voll(`<div class="w-tr"><div class="w-tr__r"></div><div class="w-tr__i"><div class="w-tr__f"><figure><img src="${ichBild()}" alt="Du" style="object-position:50% 28%"></figure><figure><img src="img/${p.bilder[0]}.webp" alt="${p.n}" style="object-position:${p.nah}"></figure></div>
      <div class="w-tr__u"><h1>Ihr passt.</h1><small class="w-tr__k">Eine Frage an euch beide</small><p>${esc(f[0])}</p><div class="w-zwei">${[0, 1].map(n => `<button class="b w-tr__a" data-trant="${n}"><span>${esc(f[n + 1])}</span></button>`).join('')}</div><small class="w-tr__h">Tipp deine Antwort an. Danach siehst du, was ${p.n} sagt.</small><button class="lk" data-zu data-spsp="${p.n}">Später antworten</button></div></div></div>`);
    const t = $('.w-tr'), [l, r] = t.querySelectorAll('figure'), ti = t.querySelector('h1'), innen = t.querySelector('.w-tr__i'), rot = t.querySelector('.w-tr__r'), u = [...t.querySelectorAll('.w-tr__u > :not(h1)')]; let knall = false;
    feder({ s: 0 }, w => { rot.style.transform = `scaleY(${w.s})`; }, 200, 28).ziel({ s: 1 });
    const ruettel = feder({ x: 0, y: 0 }, w => { innen.style.transform = `translate3d(${w.x}px, ${w.y}px, 0)`; }, 900, 22), titel = feder({ s: 2.1, o: 0 }, w => { ti.style.transform = `scale(${w.s}) rotate(-3deg)`; ti.style.opacity = klemm(w.o); }, 420, 22);
    u.forEach(e => { e.style.opacity = 0; });
    const stoss = feder({ x: B * .95, r: 34 }, (w, z, tempo) => {
      l.style.transform = `translate3d(${-w.x}px, 0, 0) rotate(${-7 - w.r}deg)`; r.style.transform = `translate3d(${w.x}px, ${HO * .02}px, 0) rotate(${6 + w.r}deg)`; if (knall || w.x >= 0) return;
      knall = true; vib([24, 40, 60]); tempo.x = Math.abs(tempo.x) * (ruhig.matches ? 0 : .34); tempo.r = -60; if (!ruhig.matches) { ruettel.ziel({ x: 0, y: 0 }, { tempo: { x: 420, y: -520 } }); splitter(t.querySelector('.w-tr__f')); }
      titel.ziel({ s: 1, o: 1 }); u.forEach((e, n) => spaeter(260 + n * 110, () => { feder({ y: 26, o: 0 }, q => { e.style.opacity = klemm(q.o); e.style.transform = `translateY(${q.y}px)`; }, 260, 24).ziel({ y: 0, o: 1 }); }));
    }, 190, 19); spaeter(170, () => stoss.ziel({ x: 0, r: 0 }, { tempo: { x: -500 } }));
    t.addEventListener('click', e => { const a = e.target.closest('[data-trant]'); if (!a || t.dataset.fertig) return; t.dataset.fertig = 1; vib(14); const n = +a.dataset.trant, wahl = t.querySelectorAll('.w-tr__a'), ihr = f[3];
      a.classList.add('ist-ich'); a.insertAdjacentHTML('beforeend', `<img class="av" src="${RH.bild()}" alt="">`); t.querySelector('.lk').style.visibility = t.querySelector('.w-tr__h').style.visibility = 'hidden'; antwort(p.id, n);
      spaeter(850, () => { if (!t.isConnected) return; wahl[ihr].insertAdjacentHTML('beforeend', kopf(p.id)); wahl[ihr].classList.add('ist-sie'); vib(12); t.querySelector('.w-tr__u > p').textContent = n === ihr ? `${p.n} sagt das auch.` : `${p.n} sagt: ${f[ihr + 1]}.`; });
      spaeter(2100, () => { if (!t.isConnected || !$('#full').classList.contains('is-on')) return; sp.oeffne(p.id); antworte(p.id, p.r[n], 1300); }); });
  }

  /* ---------- Gegenblick: jemand mag einen Teil von dir ---------- */
  const DAZU = { lea: ['Dann höre ich dich ja bis ins Latino.', 'Okay, %. Ich bringe den Fächer mit.'], emma: ['Dann finde ich dich ja sofort.', 'Abgemacht. Arena, vorne links.'], sara: ['Zweiter Refrain, wir zwei. Laut.', 'Gut, dann sehen wir uns im Velvet.'], jonas: ['Dann stell dich neben mich.', 'Passt. Du erkennst mich am Platz vorne links.'] };
  const meinTeil = () => { const me = RH.ich(), p = profil() || {}; if (!me || p.an === false) return null; return p.satz ? { titel: 'Dein Satz', t: p.satz, was: 'deinen Satz' } : me.demo ? { titel: 'Erkennungszeichen', t: 'Ich lache lauter als die Anlage.', was: 'deine Antwort', vor: ['Komm rüber, dann lachst du mit.', 'Nur bei schlechten Witzen.'] } : null; };
  function gegen() { const m = meinTeil(); if (!m) return null; const suche = (profil() || {}).sucht || 'alle', alle = Object.keys(DAZU).filter(x => !weg().includes(x) && !store.get('sp_block', []).includes(x) && (suche === 'alle' || person(x).g === suche)); if (!alle.length || store.get('sp_gegen', 0) > 1) return null; const id = alle[0]; return { ...m, id, sagt: m.vor ? DAZU[id][0] : 'Das gefällt mir. Erzähl mehr.', vor: m.vor || [`Erzähl ich dir ${tag()}.`, 'Nur, wenn du auch was erzählst.'] }; }
  function melden() { const g = gegen(); if (!g || store.get('sp_gegen', 0) || RH.wo() !== 'spotted') return; if (!frei() || $('.w-hl')) return spaeter(4000, melden); store.set('sp_gegen', 1); vib(12); banner(g.id, `${person(g.id).n} mag ${g.was}`, g.sagt, gegenblick); }
  function gegenblick() {
    const m = gegen(); if (!m) return; const p = person(m.id);
    voll(`<div class="w-gb"><div class="w-gb__o"><img src="img/${p.bilder[0]}.webp" alt="${p.n}" style="object-position:${p.nah}"><h1>${p.n} mag<br>${m.was}.</h1><button class="fx__x" data-zurueck aria-label="Schließen">${ic('x')}</button></div>
      <div class="w-gb__u"><div class="w-gb__k"><small>${esc(m.titel)}</small><q>${esc(m.t)}</q><i>${ic('heart')}</i></div><p class="w-gb__s">${kopf(p.id)}<span>${esc(m.sagt)}</span></p>
      <form class="tx" data-spgbf><input maxlength="200" aria-label="Antwort an ${p.n}" placeholder="Antworte ${p.n}" autocomplete="off" enterkeyhint="send"><button aria-label="Antwort schicken">${ic('send')}</button></form><div class="w-vor">${m.vor.map(x => `<button type="button" data-spgbv>${esc(x)}</button>`).join('')}</div><button class="lk lk--d" data-schutz="${p.id}">Melden oder blockieren</button></div></div>`);
    const g = $('.w-gb'), k = g.querySelector('.w-gb__k'), s = g.querySelector('.w-gb__s'), h = k.querySelector('i'); h.style.transform = 'scale(0)'; s.style.opacity = 0;
    feder({ y: 90, r: 5 }, w => { k.style.transform = `translate3d(0, ${w.y}px, 0) rotate(${w.r - 1.4}deg)`; }, 170, 15).ziel({ y: 0, r: 0 });
    spaeter(620, () => feder({ s: 0 }, w => { h.style.transform = `scale(${w.s})`; }, 420, 12).ziel({ s: 1 })); spaeter(840, () => feder({ x: -40, o: 0 }, w => { s.style.opacity = klemm(w.o); s.style.transform = `translate3d(${w.x}px, 0, 0)`; }, 260, 21).ziel({ x: 0, o: 1 }));
    const senden = t => { t = t.trim(); if (!t || g.dataset.weg) return; g.dataset.weg = 1; vib([10, 50, 20]); const a = feld(g.querySelector('form')), o = feld(g), z = document.createElement('p'); z.className = 'w-gb__z'; z.textContent = t; g.append(z);
      feder({ x: a.x - o.x, y: a.y - o.y, s: 1 }, w => { z.style.transform = `translate3d(${w.x}px, ${w.y}px, 0) scale(${w.s}) rotate(${(1 - w.s) * -12}deg)`; }, 130, 16).ziel({ x: g.offsetWidth * .3, y: g.offsetHeight * .12, s: .7 }); g.querySelector('.w-gb__u').classList.add('ist-weg');
      store.set('sp_gegen', 2); verbinden(p); sag(p.id, { k: `${p.n} mag: ${m.titel}`, t: m.sagt }); sag(p.id, { ich: 1, t }); merke('chat', { mit: p.n });
      spaeter(900, () => { if (!g.isConnected) return; sp.oeffne(p.id); antworte(p.id, m.vor.includes(t) && (RH.ich() || {}).demo && !(profil() || {}).satz ? mitTag(DAZU[p.id][1]) : 'Klingt gut. Dann sehen wir uns.', 1400); }); };
    g.addEventListener('click', e => { const b = e.target.closest('[data-spgbv]'); if (b) senden(b.textContent); }); g.querySelector('form').addEventListener('submit', e => { e.preventDefault(); senden(g.querySelector('input').value); });
  }

  /* ---------- Knöpfe und Tasten ---------- */
  document.addEventListener('click', e => { const q = s => e.target.closest(s); let b;
    if (akt && akt.st.isConnected) { if (b = q('[data-sw]')) { const r = +b.dataset.sw; return akt.fort(r, { x: r * 500, y: -90 }); } if (q('[data-spzur]')) return akt.zurueck(); if (q('[data-spsb]')) return akt.steckbrief(); }
    if (b = q('[data-spda]')) { const w = b.dataset.spda, n = RH.naechste(); if (w !== '?' && n) { store.set('sp_dabei', { [n.iso]: +w }); if (+w) merke('zusage', { nacht: n.iso }); vib(12); } samstag(w === '?'); const k = $('#w-da button'); return k && k.focus({ preventScroll: true }); }
    if (b = q('[data-spsp]')) return toast(`${b.dataset.spsp} wartet im Chat auf deine Antwort.`);
    if (q('[data-spgegen]')) { RH.close(); return gegenblick(); }
    if (b = q('[data-spfr]')) { const [id, n] = b.dataset.spfr.split(':'); antwort(id, +n); return antworte(id, person(id).r[+n], 1400); } });
  document.addEventListener('keydown', e => { if (!akt || !akt.st.isConnected || RH.wo() !== 'spotted' || !frei() || $('.w-hl') || APP.classList.contains('ist-zu') || e.target.closest('input, textarea, select, [role="tablist"]')) return;
    const r = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (r) { e.preventDefault(); akt.fort(r, { x: r * 500, y: 0 }); } if (e.key === 'ArrowUp' && !akt.offen) { e.preventDefault(); akt.hochgewischt(); } if (e.key === 'Escape' && akt.offen) akt.offen.zu(); });

  Object.assign(sp, { treff, gegen, gegenblick });
})();

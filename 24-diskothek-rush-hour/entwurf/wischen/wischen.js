/* Kennenlernen in der App, drei Versionen zum Vergleichen: 10A Karten, 10B Steckbrief, 10C Tanzfläche.
   Vorschau: alle Personen und Antworten sind Beispiele, es wird nichts gesendet und nichts abgebucht. */
(() => {
  'use strict';
  const IMG = '../../app/img/';
  const ruhig = matchMedia('(prefers-reduced-motion: reduce)');
  const klemm = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const misch = (a, b, t) => a + (b - a) * t;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  /* Chrome meldet einen Fehler, wenn vor der ersten Berührung vibriert wird */
  const vib = m => { if (navigator.userActivation && navigator.userActivation.hasBeenActive && navigator.vibrate) navigator.vibrate(m); };

  /* ---------- Personen ---------- */
  const LEUTE = {
    emma: { n: 'Emma', a: 20, g: 'w', h: 'Arena', m: 'Afrobeats', art: 'hip', c: [6, 1, 5, 4, 2], mag: 1, pos: '6% 34%', nah: '10% 24%', gruppe: '100% 40%', sa: 'Samstag bin ich ab halb zwölf da.', song: ['Water', 'Tyla'],
      f: [['Zwei Wahrheiten, eine Lüge', 'Ich tanze gut, ich komme pünktlich, ich mag Techno.', ['Pünktlich ist gelogen.', 'Techno? Beweis es.', 'Das mit dem Tanzen will ich sehen.']], ['Das bringt mich zum Lachen', 'Leute, die den Refrain falsch mitsingen und es nicht merken.', ['Also ich.', 'Welcher Refrain war es zuletzt?', 'Ich singe sogar die Strophe falsch.']]],
      t: ['Was machen wir zuerst?', 'Tanzen', 'An die Bar', 0], r: ['Gut. Ich stehe vorne links in der Arena.', 'Aber nur einen, dann ziehst du mich nach vorne.'] },
    jonas: { n: 'Jonas', a: 23, g: 'm', h: 'Arena', m: 'Hip-Hop', art: 'hip', c: [3, 2, 0, 1, 0], mag: 1, pos: '52% 0', nah: '50% 8%', sa: 'Samstag? Klar, wir sind zu fünft.', song: ['Not Like Us', 'Kendrick Lamar'],
      f: [['Man findet mich', 'Vorne links in der Arena, bis das Licht angeht.', ['Dann sind wir Nachbarn.', 'Und wo danach?', 'Halt mir einen Platz frei.']], ['Das kann ich richtig gut', 'Taxis finden, wenn es regnet.', ['Dich nehme ich mit.', 'Rekordzeit?', 'Ich kann Schirme verlieren.']]],
      t: ['Wer sucht den Song aus?', 'Ich', 'Du', 1], r: ['Okay, aber wehe, es ist Schlager.', 'Dann wird es Hip-Hop. Beschwer dich nicht.'] },
    sara: { n: 'Sara', a: 22, g: 'w', h: 'Velvet', m: 'Latin', art: 'lat', c: [5, 1, 4, 3, 1], mag: 1, pos: '82% 30%', nah: '80% 30%', gruppe: '82% 40%', sa: 'Samstag mit drei Mädels.', song: ['Danza Kuduro', 'Don Omar'],
      f: [['Sprich mich an, wenn', 'du beim zweiten Refrain noch mitsingst.', ['Ich kann sogar den dritten.', 'Laut oder richtig?', 'Welcher Song?']], ['Nach der Party', 'Pommes. Immer.', ['Rot oder weiß?', 'Ich kenne den Laden dafür.', 'Teilst du?']]],
      t: ['Pommes rot oder weiß?', 'Rot', 'Weiß', 0], r: ['Endlich jemand mit Geschmack.', 'Weiß? Darüber reden wir noch.'] },
    tim: { n: 'Tim', a: 24, g: 'm', h: 'Golden Club', m: 'House', art: 'hou', c: [1, 2, 0, 0, 0], mag: 0, pos: '84% 30%', nah: '84% 24%', sa: 'Samstag weiß ich noch nicht.', song: ['One More Time', 'Daft Punk'],
      f: [['Größte Stärke', 'Ich finde jeden Freund wieder, auch ohne Netz.', ['Find mich mal.', 'Ich bin immer an der Garderobe.', 'Wie machst du das?']], ['Ich warte auf', 'den Moment, wenn der Bass kurz weg ist.', ['Und dann alle Hände hoch.', 'Gänsehaut, jedes Mal.', 'Ich auch.']]],
      t: ['Früh oder spät?', 'Ab 23 Uhr', 'Ab eins', 0], r: ['Bin dabei.', 'Dann bin ich schon warm.'] },
    lea: { n: 'Lea', a: 21, g: 'w', h: 'Latino', m: 'Reggaeton', art: 'lat', c: [4, 0, 3, 2, 2], mag: 1, pos: '50% 20%', nah: '50% 14%', sa: 'Samstag bin ich im Latino.', song: ['Gasolina', 'Daddy Yankee'],
      f: [['Zieh mich auf die Tanzfläche', 'dann vergesse ich, dass ich müde bin.', ['Mach ich. Samstag.', 'Auch bei Reggaeton?', 'Ich bin immer wach.']], ['Mein Fächer', 'ist keine Deko. Im Latino wird es warm.', ['Leihst du ihn mir?', 'Ich stelle mich daneben.', 'Wo gibt es den?']]],
      t: ['Wer führt beim Tanzen?', 'Ich', 'Du', 0], r: ['Das sagen alle. Zeig mal.', 'Gut, dann halt dich fest.'] },
    noah: { n: 'Noah', a: 25, g: 'm', h: 'Tutti Frutti', m: 'Charts und House', art: 'hou', c: [2, 3, 0, 1, 0], mag: 0, pos: '14% 40%', nah: '20% 44%', sa: 'Samstag habe ich frei.', song: ['Mr. Brightside', 'The Killers'],
      f: [['Ich bin der mit', 'dem weißen Shirt. Jedes Mal.', ['Hast du nur eins?', 'Dann erkenne ich dich.', 'Rotwein ist nicht dein Freund.']], ['Frag mich nach', 'dem Abend, an dem meine Garderobenmarke weg war.', ['Erzähl.', 'Hast du die Jacke wieder?', 'Meine war mal im Schuh.']]],
      t: ['Bleiben oder losziehen?', 'Bleiben', 'Losziehen', 0], r: ['Bis das Licht angeht.', 'Wohin denn?'] },
    ben: { n: 'Ben', a: 24, g: 'm', h: 'Arena', m: 'Hip-Hop', art: 'hip', c: [0, 0, 0, 0, 0], mag: 0, nur: 1, sa: 'Samstag fahre ich, tanzen geht trotzdem.', song: ['HUMBLE.', 'Kendrick Lamar'], f: [['Ich trinke', 'Cola. Einer muss ja fahren.', []]], t: ['Erste Reihe oder hinten?', 'Vorne', 'Hinten', 0], r: ['Bis gleich.', 'Da ist mehr Platz.'] },
    nina: { n: 'Nina', a: 23, g: 'w', h: 'Golden Club', m: 'House', art: 'hou', c: [1, 0, 3, 0, 1], mag: 1, nur: 1, sa: 'Samstag ab Mitternacht.', song: ['Losing It', 'FISHER'], f: [['Ich tanze', 'auch, wenn noch keiner tanzt.', []]], t: ['Tanzen, wenn noch keiner tanzt?', 'Klar', 'Nach dir', 0], r: ['Dann sind wir schon zwei.', 'Abgemacht, du kommst nach.'] },
  };
  Object.entries(LEUTE).forEach(([id, p]) => { p.id = id; p.er = p.g === 'm' ? ['er', 'ihm', 'ihn'] : ['sie', 'ihr', 'sie']; });
  const ICH = { id: 'mia', n: 'Mia', f: ['Erkennungszeichen', 'Ich lache lauter als die Anlage.'] };
  const SORTEN = [['shot', 'Shots'], ['bier', 'Bier'], ['sekt', 'Sekt'], ['long', 'Longdrinks'], ['cock', 'Cocktails']];
  const summe = c => c.reduce((a, b) => a + b, 0);
  const gross = s => s[0].toUpperCase() + s.slice(1);

  /* ---------- Zeichen ---------- */
  const ICON = { heart: 'M12 20S4 15 4 9.3A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 8 2.3C20 15 12 20 12 20z', x: 'M6 6l12 12M18 6 6 18', glass: 'M6 4h12l-1.5 16h-9zM6.6 10h10.8M14 4l3-3', poke: 'M9 11V5a1.6 1.6 0 0 1 3.2 0v5l5 1.2c1.2.3 1.8 1 1.6 2.3L18 20H11l-5-6c-.8-1.2.6-2.4 1.8-1.6L9 13.5M3.5 6.5 5.5 7.5M5 2.5 6.5 4', shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM12 8.500v4.500M12 16h.1', back: 'M15 5l-7 7 7 7', send: 'M4 12h15M13 6l6 6-6 6', up: 'M6 14l6-6 6 6', undo: 'M9 5 4.500 9.500 9 14M5 9.500h9a5 5 0 0 1 0 10h-3', play: 'M8 5v14l11-7z', pause: 'M8 5v14M16 5v14', chat: 'M4 5h16v11H10l-4 4v-4H4z' };
  const ic = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON[n]}"/></svg>`;
  /* Umriss, Füllung, Füllhöhe von/bis */
  const GLAS = { shot: ['M28 22h44l-7 68H35z', 'M31 24h38l-6.400 63H37.400z', 24, 88], bier: ['M30 12h40l-4 78H34z', 'M32.500 15h35l-3.600 72H36.100z', 15, 88], sekt: ['M38 8h24l-3 44q-9 10-18 0zM50 57v31M37 90h26', 'M40.300 11h19.400l-2.700 40q-7 8-14 0z', 11, 56], long: ['M32 10h36l-4 82H36z', 'M34.500 13h31l-3.700 76H38.200z', 13, 89], cock: ['M18 18h64L50 56zM50 56v32M34 90h32', 'M25 21h50L50 52z', 21, 52] };
  let nr = 0;
  const glas = (art, q = 1) => { const g = GLAS[art], id = `gl${++nr}`; return `<svg class="glas" viewBox="0 0 100 100" data-von="${g[2]}" data-bis="${g[3]}" aria-hidden="true"><clipPath id="${id}"><rect x="0" width="100" height="100" y="${misch(g[3], g[2], q)}"/></clipPath><path class="glas__f" d="${g[1]}" clip-path="url(#${id})"/><path class="glas__u" d="${g[0]}"/></svg>`; };
  const fuell = (svg, q) => { if (svg) svg.querySelector('rect').setAttribute('y', misch(+svg.dataset.bis, +svg.dataset.von, klemm(q)).toFixed(2)); };
  const bild = (id, cls = '', pos = '', alt = '') => `<img class="${cls}" src="${IMG}${id}.webp" alt="${alt}" draggable="false"${pos ? ` style="object-position:${pos}"` : ''}>`;
  const kopf = id => bild('f-' + id, 'gesicht');

  /* ---------- Takt und Federn ---------- */
  const takt = { l: new Set(), id: 0, t: 0, an(f) { this.l.add(f); if (!this.id) { this.t = performance.now(); this.id = requestAnimationFrame(this.lauf); } },
    lauf: null };
  takt.lauf = t => { const dt = klemm((t - takt.t) / 1000, .001, .034); takt.t = t; takt.l.forEach(f => { if (f(dt, t) === false) takt.l.delete(f); }); takt.id = takt.l.size ? requestAnimationFrame(takt.lauf) : 0; };
  function feder(start, zeig, k0 = 240, d0 = 24) {
    const w = { ...start }, z = { ...start }, t = {}; let k = k0, d = d0, laeuft = false, fertig = null;
    Object.keys(w).forEach(n => { t[n] = 0; });
    const schritt = dt => {
      if (!laeuft) return false; let ruhe = true;
      const kk = ruhig.matches ? 420 : k, dd = ruhig.matches ? 41 : d;
      for (let s = 0; s < 3; s++) for (const n in w) { t[n] += (-kk * (w[n] - z[n]) - dd * t[n]) * dt / 3; w[n] += t[n] * dt / 3; }
      for (const n in w) { const e = n === 's' || n === 'o' || n === 'q' ? .002 : .3; if (Math.abs(w[n] - z[n]) > e || Math.abs(t[n]) > e * 12) ruhe = false; }
      if (ruhe) { for (const n in w) { w[n] = z[n]; t[n] = 0; } laeuft = false; }
      zeig(w, z, t); if (ruhe && fertig) { const f = fertig; fertig = null; f(); }
      return laeuft;
    };
    const f = { w, z, t, get laeuft() { return laeuft; },
      setz(o) { laeuft = false; fertig = null; for (const n in o) { w[n] = z[n] = o[n]; } for (const n in t) t[n] = 0; zeig(w, z, t); return f; },
      ziel(o, opt = {}) { Object.assign(z, o); if (opt.tempo) Object.assign(t, opt.tempo); k = opt.k || k0; d = opt.d || d0; fertig = opt.fertig || null; if (!laeuft) { laeuft = true; takt.an(schritt); } return f; },
      halt() { laeuft = false; fertig = null; for (const n in w) z[n] = w[n]; } };
    zeig(w, z, t); return f;
  }

  /* ---------- Finger und Maus ---------- */
  function zieh(v, el, h) {
    let g = null, letzt = { t: 0, x: 0, y: 0 };
    el.addEventListener('pointerdown', e => {
      if (g || e.button > 0 || (h.darf && !h.darf(e))) return;
      const o = v.lokal(e); g = { id: e.pointerId, o, spur: [{ ...o, t: performance.now() }], zog: false };
      if (h.fang) { try { el.setPointerCapture(e.pointerId); } catch { /* gespielter Finger */ } }
      addEventListener('pointermove', bewegt); addEventListener('pointerup', ende); addEventListener('pointercancel', ende);
      if (h.druck) h.druck(o);
    });
    /* am Fenster, sonst verliert eine schnelle Maus das Gesicht, bevor es gefangen ist */
    const bewegt = e => {
      if (!g || e.pointerId !== g.id) return;
      const q = v.lokal(e), dx = q.x - g.o.x, dy = q.y - g.o.y; g.spur.push({ ...q, t: performance.now() }); if (g.spur.length > 8) g.spur.shift();
      if (!g.zog) { if (Math.hypot(dx, dy) < 7) return; g.zog = true; try { el.setPointerCapture(e.pointerId); } catch { /* gespielter Finger */ } if (h.an) h.an(g.o); }
      if (h.zug) h.zug({ dx, dy, x: q.x, y: q.y, o: g.o });
    };
    const ende = e => {
      if (!g || e.pointerId !== g.id) return; const G = g; g = null; frei();
      const q = v.lokal(e), ab = e.type !== 'pointerup', jetzt = performance.now(), alt = G.spur.find(s => jetzt - s.t < 110), neu = G.spur[G.spur.length - 1];
      const dt = alt && neu.t - alt.t > 8 ? (neu.t - alt.t) / 1000 : 0;
      if (G.zog) { if (h.los) h.los({ dx: q.x - G.o.x, dy: q.y - G.o.y, x: q.x, y: q.y, vx: dt ? (neu.x - alt.x) / dt : 0, vy: dt ? (neu.y - alt.y) / dt : 0, ab }); return; }
      if (h.auf) h.auf();
      if (ab) return;
      if (h.doppel && e.timeStamp - letzt.t < 400 && Math.hypot(q.x - letzt.x, q.y - letzt.y) < 34) { letzt.t = 0; return h.doppel(q); }
      letzt = { t: e.timeStamp, ...q }; if (h.tipp) h.tipp(q);
    };
    const frei = () => { removeEventListener('pointermove', bewegt); removeEventListener('pointerup', ende); removeEventListener('pointercancel', ende); };
  }

  /* ---------- Gemeinsamer Rahmen je Version ---------- */
  const HALT = Symbol('halt');
  function version(id, bau) {
    const sec = document.getElementById('v-' + id), app = sec.querySelector('.app'), inh = app.querySelector('.inh'), meld = app.querySelector('.meld');
    let uhren = new Set(), lauf = null, leben = 0;
    const v = { id, sec, app, inh, sa: 0,
      get w() { return app.offsetWidth; }, get h() { return app.offsetHeight; }, get leben() { return leben; }, get da() { return app.offsetParent !== null; }, get spielt() { return !!lauf; },
      $: s => inh.querySelector(s), $$: s => [...inh.querySelectorAll(s)],
      lokal(e) { const r = app.getBoundingClientRect(), s = r.width / app.offsetWidth || 1; return { x: (e.clientX - r.left) / s, y: (e.clientY - r.top) / s }; },
      feld(el) { const a = app.getBoundingClientRect(), s = a.width / app.offsetWidth || 1, r = el.getBoundingClientRect(); return { x: (r.left - a.left) / s, y: (r.top - a.top) / s, w: r.width / s, h: r.height / s }; },
      nach(ms, f) { const u = setTimeout(() => { uhren.delete(u); f(); }, ms); uhren.add(u); return u; },
      sag(t) { meld.textContent = t; meld.classList.remove('is-on'); void meld.offsetWidth; meld.classList.add('is-on'); },
      los() { leben++; uhren.forEach(clearTimeout); uhren.clear(); meld.classList.remove('is-on'); meld.textContent = ''; v.sa = 0; inh.innerHTML = ''; v.teile = bau(v); },
      halt() { if (!lauf) return; const l = lauf; lauf = null; l.aus = true; if (l.unten) schick(l.unten, 'pointercancel', l); app.classList.remove('spielt'); },
      warte() { clearTimeout(v.start); v.start = setTimeout(() => { if (v.da && !document.hidden) v.spiel(); }, 2500); },
      async spiel() {
        v.halt(); const l = lauf = { aus: false, x: v.w / 2, y: v.h * .8, unten: null }; app.classList.add('spielt'); setz(l);
        try { await v.teile.vormachen(hand(l)); if (l.aus) return; v.halt(); v.nach(1400, () => { v.los(); v.sag('Jetzt du.'); }); } catch (e) { if (e !== HALT) throw e; }
      } };
    const punkt = app.querySelector('.finger'), setz = l => { punkt.style.transform = `translate3d(${l.x}px, ${l.y}px, 0) scale(${l.unten ? .78 : 1})`; };
    const schick = (ziel, art, l) => { const a = app.getBoundingClientRect(), s = a.width / app.offsetWidth || 1; ziel.dispatchEvent(new PointerEvent(art, { bubbles: true, cancelable: true, clientX: a.left + l.x * s, clientY: a.top + l.y * s, pointerId: 77, pointerType: 'touch', isPrimary: true })); };
    /* Der gespielte Finger löst dieselben Ereignisse aus wie ein echter */
    const hand = l => {
      const bahn = (ms, f) => new Promise((ja, nein) => { let t0 = 0; const s = t => { if (l.aus) return nein(HALT); if (!t0) t0 = t; const q = klemm((t - t0) / ms); if (f) f(q); q < 1 ? requestAnimationFrame(s) : ja(); }; requestAnimationFrame(s); });
      const weich = q => q < .5 ? 4 * q * q * q : 1 - Math.pow(-2 * q + 2, 3) / 2;
      const f = {
        warte: ms => bahn(ms),
        async geh(x, y, ms = 520) { const a = l.x, b = l.y; await bahn(ms, q => { const e = weich(q); l.x = misch(a, x, e); l.y = misch(b, y, e) - Math.sin(e * Math.PI) * 14; setz(l); }); },
        async tipp(was, x, y) { const el = typeof was === 'string' ? v.$(was) : was; if (!el) return; const r = v.feld(el); x = x === undefined ? r.x + r.w / 2 : x; y = y === undefined ? r.y + r.h / 2 : y; await f.geh(x, y); await f.druck(el); },
        async druck(el) { l.unten = el; setz(l); schick(el, 'pointerdown', l); punkt.classList.add('is-tipp'); await bahn(110); l.unten = null; setz(l); punkt.classList.remove('is-tipp'); schick(el, 'pointerup', l); if (el.matches('button, input')) el.click(); await bahn(120); },
        async zieh(el, x, y, ms = 700, { art = 'weich', halten = 0, start = null } = {}) {
          if (start) await f.geh(start[0], start[1]); const a = l.x, b = l.y; l.unten = el; setz(l); schick(el, 'pointerdown', l); await bahn(140);
          const zx = typeof x === 'function' ? x : () => [x, y];
          await bahn(ms, q => { const e = art === 'schnell' ? q * q : weich(q), [cx, cy] = zx(); l.x = misch(a, cx, e); l.y = misch(b, cy, e); setz(l); schick(el, 'pointermove', l); });
          if (halten) { await bahn(halten); schick(el, 'pointermove', l); }
          l.unten = null; setz(l); schick(el, 'pointerup', l); await bahn(60); },
        async rolle(el, um, ms = 900) { const a = el.scrollTop, y0 = v.h * .7; await f.geh(v.w * .72, y0, 380); l.unten = null; await bahn(ms, q => { const e = weich(q); el.scrollTop = a + um * e; l.y = y0 - Math.min(um, v.h * .4) * e; setz(l); }); },
      };
      return f;
    };
    const echt = e => { if (!e.isTrusted) return; clearTimeout(v.start); v.halt(); };
    ['pointerdown', 'touchstart', 'wheel', 'keydown'].forEach(n => app.addEventListener(n, echt, { capture: true, passive: true }));
    app.addEventListener('keydown', e => { if (e.key === 'Escape') { const b = v.$('.blatt [data-zu]'); if (b) b.click(); } });
    return v;
  }

  /* Kopfzeile: jeden Tag offen, nächste Nacht, Frage nach Samstag */
  const zeile = () => `<header class="hd"><svg class="hd__l" role="img" aria-label="rush hour"><use href="#rh"/></svg><div class="hd__s"></div></header>`;
  function samstag(v) {
    const s = v.$('.hd__s'); if (!s) return;
    const mal = () => {
      s.innerHTML = v.sa === 0 ? `<p><b>Jeden Tag offen</b><span>Nächste Nacht Sa 26.12.</span></p><button data-sa="1">Kommst du<br>auch Samstag?</button>`
        : v.sa === 1 ? `<p><b>Kommst du auch Samstag?</b></p><button data-sa="2">Ja</button><button data-sa="3">Noch offen</button>`
          : `<p><b>${v.sa === 2 ? 'Du kommst Samstag' : 'Samstag noch offen'}</b><span>${v.sa === 2 ? 'Emma, Sara und Lea auch' : 'Hier ist jeden Tag offen'}</span></p><button data-sa="1">Ändern</button>`;
    };
    s.addEventListener('click', e => { const b = e.target.closest('[data-sa]'); if (!b) return; v.sa = +b.dataset.sa; mal(); if (v.sa > 1) vib(12); const n = s.querySelector('button'); if (n) n.focus({ preventScroll: true }); });
    mal();
  }

  /* Blatt von unten, für Cheers und Melden */
  function blatt(v, cls, html, zu) {
    const b = document.createElement('div'); b.className = `blatt ${cls}`; b.innerHTML = `<div class="blatt__d"></div><div class="blatt__i" role="dialog" aria-modal="true">${html}</div>`; v.inh.append(b);
    const i = b.querySelector('.blatt__i'), d = b.querySelector('.blatt__d'), hoch = i.offsetHeight + 40;
    const f = feder({ y: hoch }, w => { i.style.transform = `translate3d(0, ${w.y}px, 0)`; d.style.opacity = klemm(1 - w.y / hoch); }, 300, 27).ziel({ y: 0 });
    let weg = false; const raus = ok => { if (weg) return; weg = true; b.classList.add('geht'); f.ziel({ y: hoch }, { k: 320, d: 36, fertig: () => b.remove() }); if (zu) zu(ok); };
    b.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-zu]')) raus(false); else if (e.target.closest('[data-ok]')) raus(true); });
    return { el: b, raus };
  }
  /* Cheers kosten Geld, darum fragt die App nach der Geste immer noch einmal */
  const cheers = (v, p, zu) => { const b = blatt(v, 'blatt--ch', `<div class="chs">${glas('shot', 0)}<div><h3>Schick ${p.n}<br>ein Cheers</h3><p>Shot, 2,50 €. ${gross(p.er[0])} holt ihn beim nächsten Besuch an der Bar ab.</p></div></div><div class="zwei"><button class="b b--hell" data-zu>Doch nicht</button><button class="b b--rot" data-ok>Schicken</button></div>`, zu);
    const g = b.el.querySelector('.glas'); feder({ q: 0 }, w => fuell(g, w.q), 90, 13).ziel({ q: 1 }); return b; };
  const schutz = (v, p, weg) => { const b = blatt(v, 'blatt--sch', `<h3>${p.n}</h3><p>Melden geht ans Team. Nach dem Blockieren seht ihr euch gegenseitig nicht mehr.</p><button class="b" data-melden>Melden</button><button class="b b--ink" data-block>Blockieren</button><button class="lk" data-zu>Abbrechen</button>`);
    b.el.addEventListener('click', e => { if (e.target.closest('[data-melden]')) { b.raus(); v.sag('Danke. Das Team schaut sich das Profil an.'); } if (e.target.closest('[data-block]')) { b.raus(); v.sag(`${p.n} ist blockiert.`); weg(); } }); };
  const gestupst = new Map();
  const stups = (v, p) => { const k = v.id + v.leben + p.id; if (gestupst.has(k)) { v.sag(`${p.n} hast du heute schon gestupst.`); return false; } gestupst.set(k, 1); vib([14, 50, 14]); v.sag(`Stups ist bei ${p.n}.`); return true; };

  /* Chat, der mit der gemeinsamen Antwort oder dem Kommentar anfängt */
  function chat(v, p, start, zurueck) {
    const c = document.createElement('div'); c.className = 'chat';
    c.innerHTML = `<header><button data-weg aria-label="Zurück">${ic('back')}</button>${kopf(p.id)}<div><b>${p.n}, ${p.a}</b><small>${p.h}, ${p.m}</small></div><button data-schutz aria-label="${p.n} melden oder blockieren">${ic('shield')}</button></header>
      <div class="chat__l" aria-live="polite"><div class="chat__k">${start.html}</div></div>
      <div class="chat__v"><button>Kommst du auch Samstag?</button><button>Treffen wir uns vorne links?</button><button data-ch>Cheers schicken</button></div>
      <form class="chat__f"><input aria-label="Nachricht an ${p.n}" placeholder="Schreib ${p.n}" autocomplete="off" enterkeyhint="send"><button aria-label="Senden">${ic('send')}</button></form>`;
    v.inh.append(c); const l = c.querySelector('.chat__l'), inp = c.querySelector('input');
    const f = feder({ x: v.w }, w => { c.style.transform = `translate3d(${w.x}px, 0, 0)`; }, 260, 30).ziel({ x: 0 });
    const blase = (t, ich) => { const m = document.createElement('p'); m.className = ich ? 'bl bl--ich' : 'bl'; m.textContent = t; l.append(m); feder({ s: .7, y: 14 }, w => { m.style.transform = `translateY(${w.y}px) scale(${w.s})`; }, 380, 24).ziel({ s: 1, y: 0 }); l.scrollTo({ top: 9e4, behavior: 'smooth' }); return m; };
    const antwort = t => { const m = blase('', 0); m.classList.add('bl--tippt'); m.innerHTML = '<i></i><i></i><i></i>'; v.nach(1300, () => { m.classList.remove('bl--tippt'); m.textContent = t; vib(10); l.scrollTo({ top: 9e4, behavior: 'smooth' }); }); };
    const vorrat = [`${p.sa} Und du?`, 'Haha, gut. Schreib mir, wenn ihr da seid.', 'Klingt nach einem Plan.', 'Ich zeig dir dann meinen Lieblingsplatz.']; let n = 0;
    const senden = t => { t = t.trim(); if (!t) return; blase(t, 1); inp.value = ''; v.nach(700, () => antwort(vorrat[n++ % vorrat.length])); };
    c.querySelector('form').addEventListener('submit', e => { e.preventDefault(); senden(inp.value); });
    c.addEventListener('click', e => {
      if (e.target.closest('[data-weg]')) { c.style.pointerEvents = 'none'; f.ziel({ x: v.w }, { d: 34, fertig: () => c.remove() }); if (zurueck) zurueck(); }
      else if (e.target.closest('[data-schutz]')) schutz(v, p, () => { f.ziel({ x: v.w }, { fertig: () => c.remove() }); if (zurueck) zurueck(); });
      else if (e.target.closest('[data-ch]')) cheers(v, p, ok => { if (ok) { vib([12, 40, 20]); blase('Cheers! Ein Shot für dich.', 1); v.nach(700, () => antwort('Danke dir! Den holen wir zusammen ab.')); } });
      else { const s = e.target.closest('.chat__v button'); if (s) senden(s.textContent); }
    });
    if (start.sagt) v.nach(650, () => antwort(start.sagt));
    return c;
  }

  /* Wellenform, läuft ohne Ton */
  function welle(v, cv, id) {
    let s = 7; for (const z of id) s = (s * 31 + z.charCodeAt(0)) % 9973;
    const zufall = () => (s = (s * 16807) % 2147483647) / 2147483647, n = 46, a = Array.from({ length: n }, (_, i) => .22 + .78 * Math.pow(zufall(), 1.3) * (.55 + .45 * Math.sin(i / n * Math.PI)));
    const x = cv.getContext('2d'), z = { an: true, q: .18 }; let sicht = true, w = 0, h = 0, t0 = 0;
    const mass = () => { const d = Math.min(2, devicePixelRatio || 1); w = cv.offsetWidth; h = cv.offsetHeight; cv.width = w * d; cv.height = h * d; x.setTransform(d, 0, 0, d, 0, 0); };
    mass(); new ResizeObserver(mass).observe(cv); new IntersectionObserver(e => { sicht = e[e.length - 1].isIntersecting; }).observe(cv);
    takt.an(dt => { if (!cv.isConnected) return false; if (!sicht || !w) return true; if (z.an) { t0 += dt; z.q = (z.q + dt / 34) % 1; }
      x.clearRect(0, 0, w, h); const b = w / n, kopf = z.q * n;
      for (let i = 0; i < n; i++) { const nah = Math.max(0, 1 - Math.abs(i - kopf) / 5), hub = z.an && !ruhig.matches ? .16 * Math.sin(t0 * 9 + i * .9) * (.35 + nah) : 0, y = Math.max(3, (a[i] + hub) * h * .92); x.fillStyle = i < kopf ? '#d7141e' : 'rgba(241,238,232,.42)'; x.fillRect(i * b + b * .2, (h - y) / 2, b * .6, y); }
      return true; });
    return z;
  }
  const songTeil = p => `<div class="song"><button class="song__p" aria-label="Song anhalten" data-song>${ic('pause')}</button><div><small>Mein Song</small><b>${p.song[0]}</b><span>${p.song[1]}</span></div><canvas class="song__w" aria-hidden="true"></canvas></div>`;
  const songAn = (v, el, p) => { const z = welle(v, el.querySelector('canvas'), p.id + p.song[0]), b = el.querySelector('[data-song]'); b.addEventListener('click', e => { e.stopPropagation(); z.an = !z.an; b.innerHTML = ic(z.an ? 'pause' : 'play'); b.setAttribute('aria-label', z.an ? 'Song anhalten' : 'Song abspielen'); }); };
  const sammlung = p => `<ul class="cs">${SORTEN.map((s, i) => `<li${p.c[i] ? '' : ' class="leer"'}>${glas(s[0], 0)}<b>${p.c[i]}</b><span>${s[1]}</span></li>`).join('')}</ul>`;
  const sammlungAn = (wurzel, p) => { const g = [...wurzel.querySelectorAll('.cs .glas')], max = Math.max(...p.c, 1); let lief = false; new IntersectionObserver((e, o) => { if (!lief && e.some(k => k.isIntersecting)) { lief = true; o.disconnect(); g.forEach((s, i) => { const f = feder({ q: 0 }, w => fuell(s, w.q), 70, 9); setTimeout(() => f.ziel({ q: p.c[i] ? .3 + .7 * p.c[i] / max : 0 }), i * 90); }); } }, { threshold: .4 }).observe(wurzel.querySelector('.cs')); };

  /* ====================================================================== 10A Karten */
  function karten(v) {
    const FOLGE = ['emma', 'jonas', 'sara', 'tim', 'lea', 'noah'];
    v.inh.innerHTML = `<div class="a"><div class="a__st"></div>${zeile()}<div class="a__gl" aria-hidden="true">${glas('shot', 0)}<b></b></div>
      <div class="a__b"><button class="rd rd--k" data-t="zurueck" aria-label="Letzte Karte zurückholen">${ic('undo')}</button><button class="rd rd--g" data-t="weg" aria-label="Weiter">${ic('x')}</button><button class="rd rd--k" data-t="stups" aria-label="Stupsen">${ic('poke')}</button><button class="rd rd--k" data-t="cheers" aria-label="Cheers schicken">${ic('glass')}</button><button class="rd rd--g rd--r" data-t="mag" aria-label="Gefällt mir">${ic('heart')}</button></div></div>`;
    samstag(v);
    const st = v.$('.a__st'), gl = v.$('.a__gl'), glSvg = gl.querySelector('.glas'), glT = gl.querySelector('b'), leiste = v.$('.a__b');
    let i = 0, oben = null, unten = null, offen = null; const verlauf = [];
    const undo = v.$('[data-t="zurueck"]'), undoStand = () => { undo.disabled = !verlauf.length; };
    const seiten = p => [{ b: p.id, pos: p.pos }, ...(p.gruppe ? [{ b: 'gruppe', pos: p.gruppe }] : []), ...p.f.map(f => ({ b: p.id, pos: p.nah, f }))];

    function karte(id) {
      const p = LEUTE[id], el = document.createElement('article'), sn = seiten(p); el.className = 'ak'; el.setAttribute('aria-label', `${p.n}, ${p.a}`);
      el.innerHTML = `<div class="ak__f">${sn.map((s, k) => bild(s.b, `ak__b${k ? '' : ' on'}${s.f ? ' ak__b--n' : ''}`, s.pos, k ? '' : p.n)).join('')}</div><div class="ak__v"></div><div class="ak__se">${sn.map((_, k) => `<i class="${k ? '' : 'on'}"></i>`).join('')}</div>
        <b class="ak__ja" aria-hidden="true">${ic('heart')}</b><b class="ak__no" aria-hidden="true">Weiter</b>
        <div class="ak__t"><span class="ak__sa">${p.sa}</span><h3>${p.n} <em>${p.a}</em></h3><div class="ak__w"></div><span class="ak__m">${ic('up')}Steckbrief</span></div><div class="ak__d"></div>`;
      const ja = el.querySelector('.ak__ja'), no = el.querySelector('.ak__no'), dunkel = el.querySelector('.ak__d'), foto = el.querySelector('.ak__f');
      const k = { el, p, sn, seite: 0, weg: false, unter: 0 };
      k.f = feder({ x: 0, y: 0, r: 0, s: 1, k: 0 }, w => {
        const b = v.w; el.style.transform = `translate3d(${w.x}px, ${w.y}px, 0) rotate(${w.r}deg) scale(${w.s}) rotateY(${w.k}deg)`;
        const q = w.x / (b * .32), hoch = Math.abs(w.y) > Math.abs(w.x) * 1.15;
        ja.style.opacity = hoch ? 0 : klemm(q * 1.2); ja.style.transform = `scale(${.5 + klemm(q) * .5}) rotate(${-14 + klemm(q) * 6}deg)`;
        no.style.opacity = hoch ? 0 : klemm(-q * 1.2); no.style.transform = `rotate(${12 - klemm(-q) * 4}deg) scale(${1.25 - klemm(-q) * .25})`;
        foto.style.transform = `translate3d(${-w.x * .06}px, 0, 0) scale(1.06)`;
        if (k === oben && unten && !k.weg) heben(klemm(Math.hypot(w.x, w.y) / (b * .55)));
        if (k === oben) kelch(hoch && w.y < 0 && !k.weg && !k.fragt ? -w.y / (v.h * .22) : 0);
      }, 260, 21);
      k.dunkel = dunkel; text(k); return k;
    }
    const text = k => { const s = k.sn[k.seite], w = k.el.querySelector('.ak__w'); k.el.classList.toggle('ist-f', !!s.f); w.innerHTML = s.f ? `<small>${s.f[0]}</small><q>${esc(s.f[1])}</q>` : `<p>${k.p.h}, ${k.p.m}</p>`; };
    const heben = q => { unten.f.setz({ s: .92 + .08 * q }); unten.dunkel.style.opacity = .55 * (1 - q); };
    let voll = false; const kelch = q => { gl.style.opacity = klemm(q * 2.2); gl.style.transform = `translate(-50%, -50%) scale(${.7 + klemm(q) * .3})`; fuell(glSvg, q); if (q >= 1 !== voll) { voll = q >= 1; glT.textContent = voll ? 'Loslassen' : 'Cheers'; gl.classList.toggle('is-voll', voll); if (voll) vib(18); } };
    glT.textContent = 'Cheers';

    function legen() {
      if (oben) greifbar(oben);
      if (i + 1 < FOLGE.length && !unten) { unten = karte(FOLGE[i + 1]); unten.el.inert = true; st.prepend(unten.el); heben(0); }
      if (!oben && !v.$('.a__leer')) { const l = document.createElement('div'); l.className = 'a__leer'; l.innerHTML = '<h3>Alle<br>gesehen.</h3><p>Morgen kommen neue Leute dazu. Bis dahin kannst du die letzte Karte zurückholen.</p><button class="b b--rot">Noch mal ansehen</button>'; l.querySelector('button').onclick = () => { v.los(); }; st.prepend(l); }
      leiste.classList.toggle('ist-aus', !oben); undoStand();
    }
    function greifbar(k) {
      k.el.inert = false; if (k.bereit) return; k.bereit = true;
      let start = { x: 0, y: 0 }, kippt = 1;
      zieh(v, k.el, { fang: true, darf: () => k === oben && !k.weg && !k.fragt,
        an: o => { start = { x: k.f.w.x, y: k.f.w.y }; kippt = o.y > v.h * .55 ? -1 : 1; k.f.halt(); k.el.classList.add('zieht'); if (offen) offen.zu(); },
        zug: g => { const x = start.x + g.dx, y = start.y + (g.dy > 0 ? g.dy * .35 : g.dy); k.f.ziel({ x, y, r: x / v.w * 15 * kippt, s: 1, k: 0 }, { k: 1100, d: 58 }); },
        los: g => { k.el.classList.remove('zieht'); const { x, y } = k.f.z, w = v.w, h = v.h, hoch = -y > Math.abs(x) * 1.15;
          if (!g.ab && hoch && (-y > h * .22 || (g.vy < -900 && -y > 50))) return hochgewischt();
          if (!g.ab && !hoch && (Math.abs(x) > w * .32 || (Math.abs(g.vx) > 620 && Math.abs(x) > 28 && Math.sign(g.vx) === Math.sign(x)))) return fort(Math.sign(x), { x: g.vx, y: g.vy });
          k.f.ziel({ x: 0, y: 0, r: 0, s: 1 }, { k: 300, d: 18, tempo: { x: g.vx * .5, y: g.vy * .3 } }); },
        tipp: q => { if (offen) return offen.zu(); if (quer() ? q.x > v.w * .5 : q.y > v.h * .66) return steckbrief(); blaettern(k, q.x > (quer() ? v.w * .25 : v.w / 2) ? 1 : -1); } });
    }
    const quer = () => v.w > v.h;
    function blaettern(k, r) { const n = klemm(k.seite + r, 0, k.sn.length - 1), fest = n === k.seite; if (!fest) { k.seite = n; k.el.querySelectorAll('.ak__b').forEach((b, j) => b.classList.toggle('on', j === n)); k.el.querySelectorAll('.ak__se i').forEach((b, j) => b.classList.toggle('on', j <= n)); text(k); vib(6); } k.f.ziel({ k: 0 }, { k: 300, d: 15, tempo: { k: r * (fest ? 150 : 70) } }); }

    function fort(r, tempo = { x: 0, y: 0 }, still) {
      const k = oben; if (!k || k.weg) return; if (offen) offen.zu(); k.weg = true; k.el.style.pointerEvents = 'none'; kelch(0); const hoch = r === 0;
      verlauf.push({ id: k.p.id, r }); vib(r < 0 ? 8 : [10, 30, 16]);
      k.f.ziel(hoch ? { y: -v.h * 1.3, x: 0, r: 4 } : { x: r * v.w * 1.55, y: k.f.w.y + tempo.y * .18, r: r * 24 * (Math.sign(k.f.w.r * r) || 1) }, { k: 95, d: 19, tempo: { x: tempo.x, y: tempo.y, r: tempo.x * .02 }, fertig: () => k.el.remove() });
      if (!hoch) { const st2 = k.el.querySelector(r > 0 ? '.ak__ja' : '.ak__no'); requestAnimationFrame(() => { st2.style.opacity = 1; }); }
      i++; oben = unten; unten = null; if (oben) { oben.f.ziel({ s: 1 }, { k: 260, d: 20 }); const d = oben.dunkel; d.style.transition = 'opacity .3s'; d.style.opacity = 0; } legen();
      if (r > 0 && !still) k.p.mag ? v.nach(240, () => treffer(k.p)) : v.sag(`Dein Herz ist bei ${k.p.n}.`);
    }
    function zurueck() {
      const l = verlauf.pop(); if (!l) return; if (offen) offen.zu(); const leer = v.$('.a__leer'); if (leer) leer.remove(); if (unten) { unten.el.remove(); unten = null; }
      if (oben) { unten = oben; oben = null; unten.el.inert = true; unten.bereit = true; heben(0); }
      i--; oben = karte(l.id); st.append(oben.el); oben.f.setz(l.r ? { x: l.r * v.w * 1.3, y: 20, r: l.r * 20 } : { x: 0, y: -v.h * 1.1, r: 3 }); oben.f.ziel({ x: 0, y: 0, r: 0 }, { k: 170, d: 19 }); vib(10); legen();
    }
    function hochgewischt() {
      const k = oben; if (!k || k.fragt) return; k.fragt = true; kelch(0); k.f.ziel({ x: 0, y: -v.h * .07, r: 0, s: .95 }, { k: 260, d: 22 });
      cheers(v, k.p, ok => { if (ok) return prost(k); k.f.ziel({ x: 0, y: 0, r: 0, s: 1 }, { fertig: () => { k.fragt = false; } }); });
    }
    function prost(k) { const g = document.createElement('div'); g.className = 'a__wurf'; g.innerHTML = glas('shot', 1); v.inh.append(g); const x = v.w / 2, y0 = v.h * .86, y1 = v.h * .34; vib([12, 40, 30]);
      feder({ q: 0 }, w => { g.style.transform = `translate3d(${x + Math.sin(w.q * 3) * 26}px, ${misch(y0, y1, w.q)}px, 0) translate(-50%, -50%) scale(${1.5 - w.q * .5}) rotate(${Math.sin(w.q * 5) * 14}deg)`; g.style.opacity = w.q > .97 ? 0 : 1; }, 60, 13).ziel({ q: 1 }, { fertig: () => g.remove() });
      v.nach(520, () => { k.f.ziel({ s: 1, y: 0 }, { tempo: { s: 2.4 }, k: 300, d: 14 }); }); v.nach(1000, () => { if (oben !== k) return; fort(0, undefined, true); k.p.mag ? v.nach(300, () => treffer(k.p)) : v.sag(`Dein Cheers ist unterwegs zu ${k.p.n}.`); }); }

    function steckbrief() {
      const k = oben; if (!k) return; const p = k.p, b = document.createElement('div'); b.className = 'sb'; b.innerHTML = `<button class="sb__g" aria-label="Steckbrief schließen"><i></i></button><div class="sb__i"><h3>${p.n}, ${p.a}</h3><p>${p.h}, ${p.m}. ${p.sa}</p>${p.f.map(f => `<div class="sb__f"><small>${f[0]}</small><q>${esc(f[1])}</q></div>`).join('')}${songTeil(p)}<div class="sb__f"><small>${summe(p.c)} Cheers bekommen</small>${sammlung(p)}</div><button class="lk lk--l" data-schutz>${ic('shield')}Melden oder blockieren</button></div>`;
      v.$('.a').append(b); const hoch = b.offsetHeight; songAn(v, b, p); sammlungAn(b, p); leiste.classList.add('ist-unten');
      const f = feder({ y: hoch }, w => { b.style.transform = `translate3d(0, ${w.y}px, 0)`; if (k === oben && !k.weg && !quer()) st.style.transform = `translate3d(0, ${-(1 - w.y / hoch) * v.h * .16}px, 0)`; }, 270, 26).ziel({ y: 0 }); vib(8);
      offen = { zu(t = 0) { offen = null; b.style.pointerEvents = 'none'; leiste.classList.remove('ist-unten'); f.ziel({ y: hoch + 10 }, { tempo: { y: t }, d: 30, fertig: () => { b.remove(); if (!offen) st.style.transform = ''; } }); } };
      const meins = offen; zieh(v, b.querySelector('.sb__g'), { fang: true, zug: g => f.ziel({ y: Math.max(-10, g.dy) }, { k: 1100, d: 60 }), los: g => (g.dy > 90 || g.vy > 500) ? meins.zu(g.vy) : f.ziel({ y: 0 }) });
      b.querySelector('.sb__g').addEventListener('click', () => { if (offen === meins && f.w.y < 8) meins.zu(); });
      b.querySelector('[data-schutz]').addEventListener('click', () => schutz(v, p, () => fort(-1, undefined, true)));
    }

    /* Treffer: beide Fotos fliegen aufeinander zu und prallen ab */
    function treffer(p) {
      const t = document.createElement('div'); t.className = 'tr'; t.innerHTML = `<div class="tr__fl"></div><div class="tr__in"><div class="tr__fo"><figure>${bild('mia', '', '50% 28%', 'Du')}</figure><figure>${bild(p.id, '', p.nah, p.n)}</figure></div><div class="tr__u"><h3>Ihr passt.</h3><p>${p.t[0]}</p><div class="zwei">${[1, 2].map(n => `<button class="b tr__a" data-a="${n - 1}"><span>${p.t[n]}</span></button>`).join('')}</div><button class="lk" data-spaeter>Später antworten</button></div></div>`;
      v.inh.append(t); const [l, r] = t.querySelectorAll('figure'), ti = t.querySelector('h3'), fl = t.querySelector('.tr__fl'), innen = t.querySelector('.tr__in'), u = [...t.querySelectorAll('.tr__u > :not(h3)')]; let knall = false;
      feder({ s: 0 }, w => { fl.style.transform = `scaleY(${w.s})`; }, 200, 28).ziel({ s: 1 });
      const ruettel = feder({ x: 0, y: 0 }, w => { innen.style.transform = `translate3d(${w.x}px, ${w.y}px, 0)`; }, 900, 22);
      const titel = feder({ s: 2.1, o: 0 }, w => { ti.style.transform = `scale(${w.s}) rotate(-3deg)`; ti.style.opacity = klemm(w.o); }, 420, 22);
      u.forEach(e => { e.style.opacity = 0; });
      const stoss = feder({ x: v.w * .95, r: 34 }, (w, z, tempo) => {
        l.style.transform = `translate3d(${-w.x}px, 0, 0) rotate(${-7 - w.r}deg)`; r.style.transform = `translate3d(${w.x}px, ${v.h * .02}px, 0) rotate(${6 + w.r}deg)`;
        if (!knall && w.x < 0) { knall = true; vib([24, 40, 60]); tempo.x = Math.abs(tempo.x) * (ruhig.matches ? 0 : .34); tempo.r = -60;
          if (!ruhig.matches) { ruettel.ziel({ x: 0, y: 0 }, { tempo: { x: 420, y: -520 } }); splitter(t.querySelector('.tr__fo')); }
          titel.ziel({ s: 1, o: 1 }); u.forEach((e, n) => v.nach(260 + n * 110, () => { feder({ y: 26, o: 0 }, q => { e.style.opacity = klemm(q.o); e.style.transform = `translateY(${q.y}px)`; }, 260, 24).ziel({ y: 0, o: 1 }); })); }
      }, 190, 19); v.nach(170, () => stoss.ziel({ x: 0, r: 0 }, { tempo: { x: -500 } }));
      const zu = () => { t.style.pointerEvents = 'none'; feder({ y: 0 }, w => { t.style.transform = `translate3d(0, ${w.y}px, 0)`; }, 220, 30).ziel({ y: v.h }, { fertig: () => t.remove() }); };
      t.addEventListener('click', e => {
        if (e.target.closest('[data-spaeter]')) { zu(); v.sag(`${p.n} wartet im Chat auf deine Antwort.`); return; }
        const a = e.target.closest('.tr__a'); if (!a || t.dataset.fertig) return; t.dataset.fertig = 1; vib(14); const n = +a.dataset.a, wahl = [...t.querySelectorAll('.tr__a')], ihr = p.t[3];
        a.classList.add('is-ich'); a.insertAdjacentHTML('beforeend', kopf('mia')); t.querySelector('[data-spaeter]').style.visibility = 'hidden';
        v.nach(850, () => { wahl[ihr].insertAdjacentHTML('beforeend', kopf(p.id)); wahl[ihr].classList.add('is-sie'); vib(12); t.querySelector('.tr__u > p').textContent = n === ihr ? `${p.n} sagt das auch.` : `${p.n} sagt: ${p.t[ihr + 1]}.`; });
        v.nach(2100, () => { chat(v, p, { html: `<small>${p.t[0]}</small><p>${kopf('mia')}<span>Du: <b>${p.t[n + 1]}</b></span></p><p>${kopf(p.id)}<span>${p.n}: <b>${p.t[ihr + 1]}</b></span></p>`, sagt: p.r[n] }); v.nach(500, () => t.remove()); });
      });
    }
    const splitter = wo => { for (let n = 0; n < 14; n++) { const s = document.createElement('i'), w = n / 14 * 6.283 + .2, d = 130 + (n * 47) % 90; s.className = 'splitter'; wo.append(s); s.animate([{ transform: `translate(-50%, -50%) rotate(${w}rad) scale(1.3)`, opacity: 1 }, { transform: `translate(calc(-50% + ${Math.cos(w) * d}px), calc(-50% + ${Math.sin(w) * d}px)) rotate(${w + 3}rad) scale(.2)`, opacity: 0 }], { duration: 620 + (n * 31) % 200, easing: 'cubic-bezier(.1,.7,.3,1)' }).onfinish = () => s.remove(); } };

    leiste.addEventListener('click', e => { const b = e.target.closest('[data-t]'); if (!b) return; const t = b.dataset.t; feder({ s: .8 }, w => { b.style.transform = `scale(${w.s})`; }, 420, 13).ziel({ s: 1 });
      if (t === 'zurueck') return zurueck(); if (!oben) return; if (t === 'mag') fort(1, { x: 500, y: -120 }); if (t === 'weg') fort(-1, { x: -500, y: -60 }); if (t === 'cheers') hochgewischt();
      if (t === 'stups' && stups(v, oben.p)) oben.f.ziel({ x: 0, r: 0 }, { k: 420, d: 12, tempo: { x: 620, r: 40 } }); });
    v.inh.querySelector('.a').addEventListener('keydown', e => { if (e.target.closest('input, .blatt, .chat, .tr')) return; const r = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (r) { e.preventDefault(); fort(r, { x: r * 500, y: 0 }); } if (e.key === 'ArrowUp') { e.preventDefault(); hochgewischt(); } });
    oben = karte(FOLGE[0]); st.append(oben.el); legen();

    return { async vormachen(f) {
      const m = () => [v.w * .5, v.h * .5];
      await f.tipp(oben.el, v.w * (quer() ? .36 : .8), v.h * .42); await f.warte(900);
      await f.zieh(oben.el, v.w * .06, v.h * .5, 520, { art: 'schnell', start: [v.w * .66, v.h * .5] }); await f.warte(650);
      await f.tipp(undo); await f.warte(900);
      await f.zieh(oben.el, v.w * .52, v.h * .28, 1100, { start: [v.w * .5, v.h * .62], halten: 500 }); await f.warte(900);
      await f.tipp('.blatt [data-zu]'); await f.warte(600);
      await f.zieh(oben.el, v.w * .95, v.h * .44, 760, { start: [v.w * .4, v.h * .5] }); await f.warte(1900);
      await f.tipp('.tr__a'); await f.warte(5200); void m;
    } };
  }

  /* ====================================================================== 10B Steckbrief */
  function steckbriefe(v) {
    const FOLGE = ['sara', 'jonas', 'emma', 'noah', 'tim']; let i = 0, akt = null, gesendet = 0, lea = true;
    v.inh.innerHTML = `<div class="b1">${zeile()}<div class="b1__p"></div><div class="b1__u"><button class="rd rd--ink" data-weiter aria-label="Nächstes Profil">${ic('x')}</button><button class="b1__m" data-lea>${kopf('lea')}<span><b>Lea mag</b> deine Antwort</span></button></div></div>`;
    samstag(v); const buehne = v.$('.b1__p'), unten = v.$('.b1__u');
    const herz = was => `<button class="hz" data-hz aria-label="${was} mögen">${ic('heart')}</button>`;
    function profil(id) {
      const p = LEUTE[id], el = document.createElement('article'); el.className = 'bp'; el.tabIndex = -1;
      const antwort = f => `<section class="teil teil--f" data-v="${esc(JSON.stringify(f[2]))}"><small>${f[0]}</small><q>${esc(f[1])}</q>${herz('Antwort')}</section>`;
      el.innerHTML = `<section class="teil teil--foto" data-art="foto">${bild(p.id, '', p.pos, p.n)}<h3>${p.n} <em>${p.a}</em></h3><p>${p.h}, ${p.m}</p>${herz('Foto')}</section>
        ${antwort(p.f[0])}
        <section class="teil teil--song" data-art="song">${songTeil(p)}${herz('Song')}</section>
        <section class="teil teil--cs" data-art="cs"><h4>${summe(p.c)} Cheers</h4>${sammlung(p)}<button class="b b--ink" data-ch>${ic('glass')}Schick ${p.n} ein Cheers</button><span class="preis">Shot 2,50 €</span>${herz('Cheers-Sammlung')}</section>
        ${p.gruppe ? `<section class="teil teil--foto teil--gr" data-art="foto">${bild('gruppe', '', '50% 40%', `${p.n} mit Freundinnen`)}${herz('Gruppenfoto')}</section>` : ''}
        ${antwort(p.f[1])}
        <section class="teil teil--sa" data-art="sa"><small>Sa 26.12.</small><q>${p.sa}</q>${herz('Samstag')}</section>
        <footer class="bp__f"><button class="b" data-stups>${ic('poke')}Stupsen</button><button class="b" data-schutz>${ic('shield')}Melden</button></footer>`;
      buehne.append(el); songAn(v, el, p); sammlungAn(el, p);
      el.querySelectorAll('.teil').forEach(t => { zieh(v, t, { darf: e => !e.target.closest('button'), doppel: q => { knospe(q); v.nach(160, () => heb(t, p)); } }); t.addEventListener('dblclick', e => e.preventDefault()); });
      el.addEventListener('click', e => { const h = e.target.closest('[data-hz]'); if (h) return heb(h.closest('.teil'), p);
        if (e.target.closest('[data-ch]')) return cheers(v, p, ok => { if (ok) { vib([12, 40, 20]); v.sag(`Dein Cheers ist unterwegs zu ${p.n}.`); const b = el.querySelector('.teil--cs h4'); b.textContent = `${summe(p.c) + 1} Cheers`; feder({ s: 1 }, w => { b.style.transform = `scale(${w.s})`; }, 300, 12).ziel({ s: 1 }, { tempo: { s: 6 } }); } });
        if (e.target.closest('[data-stups]')) return stups(v, p) && feder({ x: 0 }, w => { el.style.transform = `translate3d(${w.x}px, 0, 0)`; }, 420, 12).ziel({ x: 0 }, { tempo: { x: 420 } });
        if (e.target.closest('[data-schutz]')) return schutz(v, p, () => naechstes(-1)); });
      return { el, p };
    }
    /* Herz genau da, wo getippt wurde */
    const knospe = q => { vib(12); const h = document.createElement('div'); h.className = 'knospe'; h.innerHTML = ic('heart'); v.inh.append(h); feder({ s: .2, y: 0 }, w => { h.style.transform = `translate3d(${q.x}px, ${q.y + w.y}px, 0) translate(-50%, -50%) scale(${w.s}) rotate(-10deg)`; }, 420, 13).ziel({ s: 1, y: -18 }); v.nach(620, () => { h.style.opacity = 0; v.nach(260, () => h.remove()); }); };

    /* Der Teil hebt sich heraus, dazu ein Satz, dann fliegt beides weg */
    function heb(t, p) {
      if (v.$('.hl')) return; const r = v.feld(t), l = document.createElement('div'), schm = v.w > v.h; l.className = 'hl';
      const vor = t.dataset.v ? JSON.parse(t.dataset.v) : { foto: ['Welcher Abend war das?', 'Wer hat das Foto gemacht?', 'Da war ich auch.'], song: ['Den wünsche ich mir Samstag.', 'Kannst du die zweite Strophe?', 'Mein Song ist besser. Wetten?'], cs: ['Auf wen hast du zuletzt angestoßen?', 'Team Sekt, alles klar.', `Von mir kommt Nummer ${summe(p.c) + 1}.`], sa: ['Ich komme auch.', 'Wann seid ihr da?', 'Treffen wir uns an der Garderobe?'] }[t.dataset.art];
      l.innerHTML = `<div class="hl__d"></div><div class="hl__t"></div><form class="hl__f" role="dialog" aria-label="Kommentar an ${p.n}"><label for="hl-${v.leben}-${nr}">Dein Satz an ${p.n}</label><input id="hl-${v.leben}-${nr}" autocomplete="off" maxlength="120" placeholder="Schreib was dazu" enterkeyhint="send"><div class="hl__v">${vor.map(s => `<button type="button">${esc(s)}</button>`).join('')}</div><div class="zwei"><button type="button" class="b" data-ab>Doch nicht</button><button class="b b--rot">${ic('heart')}<span>Schicken</span></button></div></form>`;
      const kl = t.cloneNode(true); kl.style.width = r.w + 'px'; kl.style.height = r.h + 'px'; kl.querySelectorAll('button').forEach(b => { b.tabIndex = -1; }); const box = l.querySelector('.hl__t'); box.append(kl); v.inh.append(l); t.style.visibility = 'hidden';
      const cv = kl.querySelector('canvas'); if (cv) welle(v, cv, p.id + p.song[0]);
      const form = l.querySelector('form'), inp = l.querySelector('input'), d = l.querySelector('.hl__d');
      const platzH = schm ? v.h - 40 : Math.max(120, v.h - form.offsetHeight - 64), platzB = schm ? v.w * .46 - 30 : v.w - 36, s = Math.min(1, platzB / r.w, platzH / r.h), zx = schm ? (v.w * .46 - r.w * s) / 2 + 6 : (v.w - r.w * s) / 2, zy = schm ? (v.h - r.h * s) / 2 : 22 + Math.max(0, (platzH - r.h * s) * .4);
      let flug = false; const lage = feder({ x: r.x, y: r.y, s: 1, r: 0, o: 0 }, w => { box.style.transform = `translate3d(${w.x}px, ${w.y}px, 0) scale(${w.s}) rotate(${w.r}deg)`; if (!flug) { d.style.opacity = klemm(w.o); akt.el.style.scale = 1 - klemm(w.o) * .06; } }, 250, 20).ziel({ x: zx, y: zy, s, r: -1.4, o: 1 }, { tempo: { s: .9 } });
      form.style.top = schm ? '' : `${zy + r.h * s + 18}px`; const fo = feder({ y: 60, o: 0 }, w => { form.style.transform = `translate3d(0, ${w.y}px, 0)`; form.style.opacity = klemm(w.o); }, 260, 25); v.nach(130, () => fo.ziel({ y: 0, o: 1 })); vib(10); unten.classList.add('ist-weg');
      const tippen = txt => { let n = 0; const eigen = tippen.n = {}; inp.value = ''; (function m() { if (tippen.n !== eigen || !l.isConnected) return; inp.value = txt.slice(0, ++n); if (n < txt.length) v.nach(16, m); })(); };
      inp.addEventListener('input', () => { tippen.n = null; });
      l.querySelector('.hl__v').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; l.querySelectorAll('.hl__v button').forEach(x => x.classList.toggle('on', x === b)); vib(6); tippen(b.textContent); form.dataset.satz = b.textContent; });
      const ab = () => { if (flug) return; l.style.pointerEvents = 'none'; fo.ziel({ y: 50, o: 0 }, { d: 34 }); const n = v.feld(t); lage.ziel({ x: n.x, y: n.y, s: 1, r: 0, o: 0 }, { fertig: () => { t.style.visibility = ''; akt.el.style.scale = ''; l.remove(); } }); unten.classList.remove('ist-weg'); };
      l.querySelector('[data-ab]').addEventListener('click', ab); d.addEventListener('click', ab);
      form.addEventListener('submit', e => { e.preventDefault(); if (flug) return; const voll = [...l.querySelectorAll('.hl__v .on')].map(b => b.textContent)[0], satz = tippen.n && voll ? voll : inp.value.trim(); tippen.n = null; inp.blur();
        if (satz) { const z = document.createElement('p'); z.className = 'hl__z'; z.style.transformOrigin = '0 100%'; z.style.fontSize = 17 / s + 'px'; z.textContent = satz; box.append(z); feder({ q: .3 }, w => { z.style.transform = `scale(${w.q}) rotate(-2deg)`; }, 400, 19).ziel({ q: 1 }); }
        fo.ziel({ y: 40, o: 0 }, { d: 34 }); vib([10, 60, 24]);
        v.nach(satz ? 620 : 120, () => { flug = true; gesendet++; lage.ziel({ x: zx - 26, y: zy + 26, r: -5, s: s * .94 }, { k: 420, d: 30 });
          v.nach(170, () => { lage.ziel({ x: v.w * 1.25, y: -v.h * .35, r: 26, s: s * .5 }, { k: 70, d: 13, tempo: { x: 300, y: -500 }, fertig: () => l.remove() }); d.style.transition = 'opacity .35s'; d.style.opacity = 0; naechstes(1); v.nach(350, () => v.sag(`Ist bei ${p.n}.`)); }); });
      });
    }
    function naechstes(r) {
      const alt = akt; i = (i + 1) % FOLGE.length; akt = profil(FOLGE[i]); const n = akt.el; alt.el.inert = true; alt.el.style.scale = '';
      feder({ x: 0 }, w => { alt.el.style.transform = `translate3d(${w.x}px, 0, 0) rotate(${w.x / v.w * 5}deg)`; }, 190, 26).ziel({ x: -v.w * 1.1 }, { tempo: { x: r < 0 ? -900 : 0 }, fertig: () => alt.el.remove() });
      feder({ x: v.w }, w => { n.style.transform = w.x ? `translate3d(${w.x}px, 0, 0)` : ''; }, 200, 23).ziel({ x: 0 }); unten.classList.remove('ist-weg');
      if (r < 0) vib(8);
    }
    /* Gegenblick: jemand mag einen Teil von dir */
    function gegenblick() {
      if (v.$('.gb') || !lea) return; const p = LEUTE.lea, g = document.createElement('div'); g.className = 'gb';
      g.innerHTML = `<div class="gb__o">${bild('lea', '', '50% 12%', 'Lea')}<h3>Lea mag<br>deine Antwort.</h3><button class="rd rd--ink" data-zu2 aria-label="Schließen">${ic('x')}</button></div>
        <div class="gb__u"><div class="gb__k"><small>${ICH.f[0]}</small><q>${ICH.f[1]}</q><i>${ic('heart')}</i></div><p class="gb__s">${kopf('lea')}<span>Dann höre ich dich ja bis ins Latino.</span></p>
        <form><input aria-label="Antwort an Lea" placeholder="Antworte Lea" autocomplete="off" enterkeyhint="send"><button class="gb__send" aria-label="Antwort schicken">${ic('send')}</button></form><div class="hl__v"><button type="button">Komm rüber, dann lachst du mit.</button><button type="button">Nur bei schlechten Witzen.</button></div><button class="lk lk--l" data-schutz>${ic('shield')}Melden oder blockieren</button></div>`;
      v.inh.append(g); vib(12); const k = g.querySelector('.gb__k'), s = g.querySelector('.gb__s'), h = g.querySelector('.gb__k i');
      const f = feder({ y: v.h }, w => { g.style.transform = `translate3d(0, ${w.y}px, 0)`; }, 230, 27).ziel({ y: 0 });
      s.style.opacity = 0; h.style.transform = 'scale(0)'; feder({ y: 90, r: 5 }, w => { k.style.transform = `translate3d(0, ${w.y}px, 0) rotate(${w.r - 1.4}deg)`; }, 170, 15).ziel({ y: 0, r: 0 });
      v.nach(620, () => feder({ s: 0 }, w => { h.style.transform = `scale(${w.s})`; }, 420, 12).ziel({ s: 1 })); v.nach(840, () => feder({ x: -40, o: 0 }, w => { s.style.opacity = klemm(w.o); s.style.transform = `translate3d(${w.x}px, 0, 0)`; }, 260, 21).ziel({ x: 0, o: 1 }));
      const zu = () => (g.style.pointerEvents = 'none', f).ziel({ y: v.h }, { d: 32, fertig: () => g.remove() });
      const senden = t => { t = t.trim(); if (!t || g.dataset.weg) return; g.dataset.weg = 1; lea = false; vib([10, 50, 20]); const z = document.createElement('p'); z.className = 'gb__z'; z.textContent = t; g.append(z); const a = v.feld(g.querySelector('form'));
        feder({ x: a.x, y: a.y, s: 1 }, w => { z.style.transform = `translate3d(${w.x}px, ${w.y}px, 0) scale(${w.s}) rotate(${(1 - w.s) * -12}deg)`; }, 130, 16).ziel({ x: v.w * .42, y: v.h * .12, s: .7 }); g.querySelector('.gb__u').classList.add('ist-weg');
        const m = v.$('.b1__m'); if (m) m.innerHTML = `${kopf('lea')}<span><b>Lea</b> im Chat</span>`;
        v.nach(900, () => { chat(v, p, { html: `<small>${ICH.f[0]}: ${ICH.f[1]}</small><p>${kopf('lea')}<span>Lea: <b>Dann höre ich dich ja bis ins Latino.</b></span></p><p>${kopf('mia')}<span>Du: <b>${esc(t)}</b></span></p>`, sagt: 'Okay, Samstag. Ich bringe den Fächer mit.' }); v.nach(500, () => g.remove()); }); };
      g.addEventListener('click', e => { if (e.target.closest('[data-zu2]')) return zu(); if (e.target.closest('[data-schutz]')) return schutz(v, p, () => { lea = false; const m = v.$('.b1__m'); if (m) m.remove(); zu(); }); const b = e.target.closest('.hl__v button'); if (b) senden(b.textContent); });
      g.querySelector('form').addEventListener('submit', e => { e.preventDefault(); senden(g.querySelector('input').value); });
    }
    v.$('.b1__m').addEventListener('click', () => lea ? gegenblick() : chat(v, LEUTE.lea, { html: '<small>Du und Lea</small>', sagt: 'Bis Samstag!' }));
    v.$('[data-weiter]').addEventListener('click', () => { if (!v.$('.hl')) naechstes(-1); });
    akt = profil(FOLGE[0]);
    v.nach(5200, () => { const m = v.$('.b1__m'); if (m && lea) feder({ s: 1 }, w => { m.style.transform = `scale(${w.s})`; }, 300, 9).ziel({ s: 1 }, { tempo: { s: 2.2 } }); });

    return { async vormachen(f) {
      const s = akt.el, t = s.querySelector('.teil--f'); await f.rolle(s, Math.max(60, v.feld(t).y - v.h * .34), 1000); await f.warte(500);
      const r = v.feld(t); await f.geh(r.x + r.w * .4, r.y + r.h * .55); await f.druck(t); await f.druck(t); await f.warte(1000);
      await f.tipp('.hl__v button'); await f.warte(900); await f.tipp('.hl__f .b--rot'); await f.warte(2500);
      await f.rolle(akt.el, v.h * .8, 1300); await f.warte(500);
      await f.tipp('[data-lea]'); await f.warte(1900); await f.tipp('.gb .hl__v button'); await f.warte(4200);
    } };
  }

  /* ====================================================================== 10C Tanzfläche */
  function flaeche(v) {
    const leben = v.leben, TAKT = 1.95; /* Schläge je Sekunde */
    const REGLER = [['alle', 'Alle'], ['hip', 'Hip-Hop'], ['lat', 'Latin'], ['hou', 'House']];
    const HEMD = { jonas: '#e9e5de', emma: '#e9e5de', noah: '#e9e5de', sara: '#2b282b', lea: '#25304a', tim: '#2b282b', ben: '#3a3538', nina: '#5a1f25' };
    v.inh.innerHTML = `<div class="c"><canvas class="c__b" aria-hidden="true"></canvas><div class="c__w">${REGLER.slice(1).map(r => `<span class="c__m" data-m="${r[0]}" aria-hidden="true">${r[1]}</span>`).join('')}<div class="c__ich"><img src="${IMG}f-mia.webp" alt="Du" draggable="false"></div><span class="c__bl" aria-hidden="true"></span></div>${zeile()}
      <div class="c__r" role="radiogroup" aria-label="Musik">${REGLER.map((r, n) => `<button role="radio" aria-checked="${!n}" data-r="${r[0]}">${r[1]}</button>`).join('')}<i class="c__k" aria-hidden="true"><b></b></i></div>
      <p class="c__h" aria-live="polite"></p><div class="c__t"><span>Glas auf ein<br>Gesicht werfen</span><span>Shot<br>2,50 €</span></div><button class="c__g" aria-label="Cheers werfen">${glas('shot', 1)}</button></div>`;
    samstag(v);
    const cv = v.$('.c__b'), x = cv.getContext('2d'), welt = v.$('.c__w'), ich = v.$('.c__ich'), hinw = v.$('.c__h'), theke = v.$('.c__t'), becher = v.$('.c__g'), knopf = v.$('.c__k');
    let W = 0, H = 0, mode = 'alle', zeit = 0, zieht = null, paar = null, wahl = null, ringQ = 0, wellen = [], spuren = [], zielt = null;
    const mitte = { x: 0, y: 0 }, kam = feder({ x: 0, y: 0, s: 1 }, () => {}, 150, 22), quer = () => W > H;
    const HEIM = { hoch: { jonas: [-.6, -.74], emma: [.02, -.92], ben: [-.86, -.26], sara: [.7, -.66], lea: [.88, .02], tim: [-.74, .36], noah: [-.26, .8], nina: [.5, .7] },
      quer: { jonas: [-.92, .1], emma: [-.62, -.9], ben: [-.44, .75], sara: [.34, -.9], lea: [.86, -.75], tim: [.26, .72], noah: [.92, .8], nina: [.58, .3] } };
    const SCHILD = { hoch: { hip: [-.42, -.5], lat: [.55, -.3], hou: [.02, .56] }, quer: { hip: [-.66, .1], lat: [.6, -.7], hou: [.62, .85] } };
    let s0 = 5; const zuf = () => (s0 = (s0 * 16807) % 2147483647) / 2147483647;

    const leute = Object.keys(HEIM.hoch).map((id, n) => { const p = LEUTE[id], el = document.createElement('button'); el.className = 'c__p'; el.setAttribute('aria-label', `${p.n}, ${p.m}`); el.innerHTML = `<img src="${IMG}f-${id}.webp" alt="" draggable="false"><i></i>`; welt.append(el);
      return { p, el, img: el.querySelector('img'), x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0, r: 33, al: 1, ph: n * 1.7, dreh: 0, um: 0, kick: 0, weg: false, naeh: 0, kommt: id === 'nina' || id === 'jonas', wart: id === 'nina' ? 2 : 6, schritt: 0 }; });
    /* Wer nicht sichtbar sein will, tanzt nur als Umriss mit */
    const andere = Array.from({ length: 30 }, (_, n) => ({ a: ['hip', 'lat', 'hou'][n % 3], u: zuf() * 2 - 1, w: zuf() * 2 - 1, x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0, r: 13, ph: zuf() * 6, dreh: zuf() * 6, f: ['#2a272a', '#332f33', '#242124', '#3a2023'][n % 4], schritt: 0 }));
    const gruppe = () => leute.filter(l => l.p.art === mode && !l.weg);

    function plan(sofort) {
      const o = quer() ? 'quer' : 'hoch', rx = W / 2 - 46, ry = (H - oben() - unten()) / 2 - 30, g = gruppe(); let rand = 0;
      leute.forEach(l => { const h = HEIM[o][l.p.id], drin = mode === 'alle' || l.p.art === mode; l.drin = drin;
        if (mode === 'alle') { l.tx = h[0] * rx; l.ty = h[1] * ry; }
        else if (drin) { const n = g.indexOf(l), w = -1.57 + n / g.length * 6.283 + .35, R = Math.min(rx * .84, ry * .78); l.tx = Math.cos(w) * R * (quer() ? 3.2 : 1); l.ty = Math.sin(w) * R; }
        else { const n = rand++, seite = n % 2 ? 1 : -1; l.tx = seite * (rx + 22); l.ty = misch(-ry * .95, ry * .95, (n >> 1) / 2) + (n % 2) * 40; } });
      andere.forEach((l, n) => { const drin = mode === 'alle' || l.a === mode, s = SCHILD[o][l.a]; l.drin = drin;
        if (mode === 'alle') { l.tx = klemm(s[0] + l.u * .75, -1.12, 1.12) * rx; l.ty = klemm(s[1] + l.w * .5, -1.05, 1.05) * ry; }
        else if (drin) { const w = n * 2.39, R = Math.min(rx, ry) * (.62 + .5 * Math.abs(l.w)); l.tx = Math.cos(w) * R * (quer() ? 1.8 : 1.05); l.ty = Math.sin(w) * R * 1.15; }
        else { l.tx = Math.sign(l.u) * (rx + 34 + 16 * Math.abs(l.w)); l.ty = l.w * ry; } });
      v.$$('.c__m').forEach(m => { const s = SCHILD[o][m.dataset.m], an = mode === m.dataset.m; m.dataset.x = an ? 0 : s[0] * rx; m.dataset.y = an ? 0 : s[1] * ry; m.classList.toggle('aus', mode !== 'alle' && !an); m.classList.toggle('an', an); });
      if (sofort) [...leute, ...andere].forEach(l => { l.x = l.tx; l.y = l.ty; });
    }
    const oben = () => quer() ? 58 : 128, unten = () => quer() ? 84 : 128;
    const mass = () => { const w = v.w, h = v.h; if (!w || (w === W && h === H)) return; const erst = !W; W = w; H = h; const d = Math.min(2, devicePixelRatio || 1); cv.width = W * d; cv.height = H * d; x.setTransform(d, 0, 0, d, 0, 0); mitte.x = W / 2; mitte.y = oben() + (H - oben() - unten()) / 2; plan(erst); reglerZu(true); becherF.setz(becherHeim()); };
    const schirm = (px, py) => ({ x: mitte.x + (px - kam.w.x) * kam.w.s, y: mitte.y + (py - kam.w.y) * kam.w.s });
    const boden = q => ({ x: (q.x - mitte.x) / kam.w.s + kam.w.x, y: (q.y - mitte.y) / kam.w.s + kam.w.y });
    const sag = t => { hinw.textContent = t; };

    /* Regler */
    let rf; const reglerZu = sofort => { const b = v.$$('.c__r button'), n = REGLER.findIndex(r => r[0] === mode), k = b[n]; if (!k) return; const o = { x: k.offsetLeft, w: k.offsetWidth }; if (!rf) rf = feder(o, w => { knopf.style.transform = `translate3d(${w.x}px, 0, 0)`; knopf.style.width = w.w + 'px'; }, 340, 24); sofort ? rf.setz(o) : rf.ziel(o); b.forEach((e, j) => { e.setAttribute('aria-checked', j === n); e.tabIndex = j === n ? 0 : -1; }); };
    const stell = m => { if (m === mode) return reglerZu(); mode = m; vib(10); schliessen(); trennen(); plan(); reglerZu(); wellen.push({ x: 0, y: 0, t: 0 }); sag(m === 'alle' ? 'Alle auf der Fläche' : `${REGLER.find(r => r[0] === m)[1]}: ${gruppe().map(l => l.p.n).join(', ')}`); };
    const regler = v.$('.c__r'), anStelle = q => { const r = v.feld(regler), n = klemm(Math.floor((q.x - r.x) / r.w * 4), 0, 3); return REGLER[n][0]; };
    zieh(v, regler, { zug: g => { const r = v.feld(regler), w = r.w / 4; rf.ziel({ x: klemm(g.x - r.x - w / 2, 0, r.w - w), w }, { k: 900, d: 55 }); const m = anStelle(g); if (m !== mode) { const alt = rf.z.x; stell(m); rf.ziel({ x: alt }, { k: 900, d: 55 }); } }, los: () => reglerZu(), tipp: q => stell(anStelle(q)) });
    regler.addEventListener('keydown', e => { const r = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!r) return; e.preventDefault(); stell(REGLER[klemm(REGLER.findIndex(q => q[0] === mode) + r, 0, 3)][0]); v.$('.c__r [aria-checked="true"]').focus(); });

    /* Gesichter: antippen, ziehen */
    leute.forEach(l => { zieh(v, l.el, { darf: () => !l.weg && !l.um,
      an: () => { if (wahl) return; if (paar && paar.l === l) trennen(); zieht = { l, x: l.x, y: l.y, nah: false }; l.el.classList.add('zieht'); vib(8); sag(`Zieh ${l.p.n} zu dir`); },
      zug: g => { if (!zieht || zieht.l !== l) return; const b = boden(g); zieht.x = b.x; zieht.y = b.y; },
      los: g => { if (!zieht || zieht.l !== l) return; const nah = zieht.nah; zieht = null; l.el.classList.remove('zieht'); if (nah && !g.ab) frag(l); else sag(''); } });
      l.el.addEventListener('click', e => { if (!e.isTrusted && e.detail === 0 && !v.spielt) { /* Vorleser */ } if (l.gezogen) return; if (wahl === l) return schliessen(); oeffnen(l); }); 
      l.el.addEventListener('pointerdown', () => { l.gezogen = false; }); l.el.addEventListener('pointermove', () => { if (zieht && zieht.l === l) l.gezogen = true; }); });

    let tafel = null;
    const tafelZu = () => { if (!tafel) return; const t = tafel; tafel = null; t.el.style.pointerEvents = 'none'; t.f.ziel({ y: t.h + 20 }, { d: 34, fertig: () => t.el.remove() }); [theke, hinw, becher].forEach(e => e.classList.remove('ist-weg')); };
    function tafelAuf(html, klick) { tafelZu(); const el = document.createElement('div'); el.className = 'c__s'; el.innerHTML = html; v.$('.c').append(el); const h = el.offsetHeight; tafel = { el, h, f: feder({ y: h + 20 }, w => { el.style.transform = `translate3d(0, ${w.y}px, 0)`; }, 260, 24).ziel({ y: 0 }) }; [theke, hinw, becher].forEach(e => e.classList.add('ist-weg')); el.addEventListener('click', e => { const b = e.target.closest('[data-t]'); if (b) klick(b.dataset.t); }); return el; }
    function oeffnen(l) {
      if (l.weg) return; trennen(); wahl = l; vib(8); const p = l.p, f = p.f[0]; const s = quer() ? 1.7 : 2;
      const el = tafelAuf(`<button class="c__x" data-t="zu" aria-label="Schließen">${ic('x')}</button><h3>${p.n} <em>${p.a}</em></h3><p>${p.m}. ${p.sa}</p><div class="sb__f"><small>${f[0]}</small><q>${esc(f[1])}</q></div><div class="c__a"><button class="b b--rot" data-t="tanz">Tanz mit mir</button><button class="b b--hell" data-t="cheers">Cheers</button><button class="b b--hell" data-t="stups">Stupsen</button></div><button class="lk lk--l" data-t="schutz">${ic('shield')}Melden oder blockieren</button>`, t => {
        if (t === 'zu') schliessen(); if (t === 'tanz') { schliessen(); holen(l); } if (t === 'cheers') cheers(v, p, ok => { if (ok) { schliessen(); prost(l); } }); if (t === 'stups' && stups(v, p)) l.kick = 1; if (t === 'schutz') schutz(v, p, () => { schliessen(); l.weg = true; l.el.classList.add('ist-weg'); }); });
      const frei = quer() ? 0 : H - el.offsetHeight, zx = quer() ? W * .24 : W / 2, zy = quer() ? H * .56 : 110 + (frei - 110) / 2; kamZu = () => kam.ziel({ s, x: l.x - (zx - mitte.x) / s, y: l.y - (zy - mitte.y) / s }); if (ruhig.matches) kamZu(); else kamZu();
    }
    let kamZu = null; function schliessen() { if (!wahl) return; wahl = null; kamZu = null; tafelZu(); kam.ziel({ x: 0, y: 0, s: 1 }, { d: 25 }); }
    cv.addEventListener('click', schliessen);

    /* Tanz mit mir: kommt mit oder dreht sich freundlich weg */
    const holen = l => { l.hol = 1; sag(`Du winkst ${l.p.n} rüber`); v.nach(ruhig.matches ? 200 : 900, () => { l.hol = 0; frag(l); }); };
    function frag(l) {
      l.wartet = 1; sag(`${l.p.n} überlegt`); vib(12);
      v.nach(850, () => { l.wartet = 0; if (l.p.mag || l.froh) { paar = { l, w: Math.atan2(l.y, l.x), t: 0 }; vib([14, 60, 14, 60, 24]); wellen.push({ x: 0, y: 0, t: 0, rot: 1 }); sag('');
        tafelAuf(`<h3 class="lang">${l.p.n} tanzt mit dir.</h3><p>${l.p.f[0][0]}: ${l.p.f[0][1]}</p><div class="c__a c__a--2"><button class="b b--rot" data-t="chat">Schreib ${l.p.er[1]}</button><button class="b b--hell" data-t="weiter">Weitertanzen</button></div>`, t => { if (t === 'chat') chat(v, l.p, { html: `<small>Ihr tanzt</small><p>${kopf('mia')}${kopf(l.p.id)}<span><b>Du und ${l.p.n}</b></span></p>`, sagt: `Na? ${l.p.sa}` }); if (t === 'weiter') trennen(); });
        if (quer()) kam.ziel({ s: 1.15, x: (mitte.x - W * .24) / 1.15, y: 0 }); else { const frei = (118 + H - tafel.h) / 2; kam.ziel({ s: 1.3, x: 0, y: (mitte.y - frei) / 1.3 }); } }
      else { l.um = .001; vib(10); sag(`${l.p.n} lacht und tanzt weiter. Vielleicht Samstag.`); v.nach(3400, () => sag('')); } });
    }
    function trennen() { if (!paar) return; const l = paar.l; paar = null; l.vx += Math.sign(l.x || 1) * 120; tafelZu(); kam.ziel({ x: 0, y: 0, s: 1 }, { d: 25 }); }

    /* Glas werfen */
    const becherHeim = () => ({ x: W / 2, y: H - (quer() ? 42 : 52), s: 1, r: 0 });
    const becherF = feder({ x: 0, y: 0, s: 1, r: 0 }, w => { becher.style.transform = `translate3d(${w.x - 38}px, ${w.y - 38}px, 0) scale(${w.s}) rotate(${w.r}deg)`; }, 260, 20);
    let flug = null; const treffbar = () => leute.filter(l => !l.weg && l.drin && !l.um);
    const naechster = q => { const b = boden(q); let best = null, n = 1e9; treffbar().forEach(l => { const d = Math.hypot(l.x - b.x, l.y - b.y); if (d < n) { n = d; best = l; } }); return n < 38 ? best : null; };
    const inRichtung = (q, vx, vy) => { const b = boden(q), w = Math.atan2(vy, vx); let best = null, n = .52; treffbar().forEach(l => { let d = Math.abs(Math.atan2(l.y - b.y, l.x - b.x) - w); if (d > Math.PI) d = 2 * Math.PI - d; if (d < n) { n = d; best = l; } }); return best; };
    zieh(v, becher, { fang: true, darf: () => !flug && !wahl, an: () => { theke.classList.add('wirft'); sag('Wisch es in Richtung Gesicht'); }, zug: g => { becherF.ziel({ x: g.x, y: g.y - 10, s: 1.12, r: klemm((g.x - becherF.w.x) * .6, -22, 22) }, { k: 900, d: 50 }); const h = becherHeim(); zielt = naechster(g) || (g.y < h.y - 24 ? inRichtung(g, g.x - h.x, g.y - h.y) : null); },
      los: g => { const q = { x: becherF.w.x, y: becherF.w.y }, tempo = Math.hypot(g.vx, g.vy), h = becherHeim(), wurf = tempo > 260 && g.vy < 80 ? inRichtung(h, g.x - h.x, g.y - h.y) : null, l = g.ab ? null : tempo > 450 ? wurf || zielt : zielt || wurf; zielt = null; theke.classList.remove('wirft');
        if (l) return werfen(q, l, klemm(tempo, 500, 1500), g); if (!g.ab && tempo > 260) { flug = 1; becherF.ziel({ x: klemm(q.x + g.vx * .28, 40, W - 40), y: klemm(q.y + g.vy * .28, oben(), H - 60), r: 160, s: .9 }, { k: 60, d: 15 }); sag('Daneben. Noch mal.'); return v.nach(900, () => { flug = null; becherF.ziel(becherHeim()); }); }
        sag(''); becherF.ziel(becherHeim()); }, tipp: () => { sag('Wisch das Glas nach oben auf ein Gesicht'); becherF.ziel(becherHeim(), { tempo: { y: -420 }, d: 13 }); } });
    becher.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); const l = treffbar()[0]; if (l) werfen(becherHeim(), l, 700, { vx: 0, vy: -700 }); } });
    function werfen(q, l, tempo, g) {
      const z = schirm(l.x, l.y), d = Math.hypot(z.x - q.x, z.y - q.y), T = klemm(d / tempo, .3, .7), m = { x: q.x + g.vx * T * .32, y: q.y + g.vy * T * .32 }; let t = 0; flug = 1; vib(8); sag('');
      takt.an(dt => { if (v.leben !== leben) return false; t += dt / T; const e = klemm(t), zz = schirm(l.x, l.y), u = 1 - e; becherF.setz({ x: u * u * q.x + 2 * u * e * m.x + e * e * zz.x, y: u * u * q.y + 2 * u * e * m.y + e * e * zz.y, s: 1.1 + Math.sin(e * Math.PI) * .55 - e * .45, r: Math.sin(e * 6) * 24 });
        if (t < 1) return true; l.kick = 1; vib([16, 30, 30]); wellen.push({ x: l.x, y: l.y, t: 0, rot: 1 }); becher.style.visibility = 'hidden'; cheers(v, l.p, ok => { becher.style.visibility = ''; const h = becherHeim(); becherF.setz({ ...h, y: h.y + 90 }); becherF.ziel(h); flug = null; if (ok) prost(l); }); return false; });
    }
    const prost = l => { l.kick = 1; l.froh = 1; l.prost = 3; vib([12, 40, 20]); if (!l.kommt) { l.kommt = true; l.wart = 1.2; l.naeh = 0; } wellen.push({ x: l.x, y: l.y, t: 0 }); sag(`${l.p.n} sagt danke und kommt rüber`); v.nach(3600, () => sag('')); };

    /* Laufen, abstoßen, im Takt wippen */
    const bewegen = (l, dt, k, zx, zy) => { const d = 5.2, dx = zx - l.x, dy = zy - l.y; l.vx += (dx * k - l.vx * d) * dt; l.vy += (dy * k - l.vy * d) * dt; const t = Math.hypot(l.vx, l.vy), m = 330; if (t > m) { l.vx *= m / t; l.vy *= m / t; } l.x += l.vx * dt; l.y += l.vy * dt;
      l.schritt += t * dt; if (l.schritt > 24 && t > 34 && !ruhig.matches) { l.schritt = 0; l.fuss = -(l.fuss || 1); const nx = -l.vy / t, ny = l.vx / t; spuren.push({ x: l.x + nx * 7 * l.fuss, y: l.y + ny * 7 * l.fuss, w: Math.atan2(l.vy, l.vx), t: 0, rot: l.kommt && l.drin }); if (spuren.length > 190) spuren.shift(); } };
    const kachel = 46;
    function bild1(dt) {
      if (v.leben !== leben || !cv.isConnected) return false; if (!v.da) return true; mass(); if (!W) return true;
      zeit += dt; const schlag = zeit * TAKT, puls = ruhig.matches ? 0 : Math.pow(1 - schlag % 1, 2.4), taktNr = Math.floor(schlag);
      leute.forEach(l => { l.kick = Math.max(0, l.kick - dt * 2.4); if (l.prost) l.prost = Math.max(0, l.prost - dt); if (l.weg) return; let zx = l.tx, zy = l.ty, k = 7;
        if (l.kommt && l.drin && !paar) { l.wart -= dt; if (l.wart < 0) l.naeh = Math.min(1, l.naeh + dt / (l.froh ? 3 : 15)); const d = Math.hypot(zx, zy) || 1, R = misch(d, quer() ? 72 : 84, l.naeh); zx = zx / d * R; zy = zy / d * R; if (l.naeh === 1 && !l.gemeldet && !wahl && !zieht && !tafel) { l.gemeldet = 1; if (!v.spielt) { sag(`${l.p.n} steht neben dir`); v.nach(3000, () => sag('')); } } }
        if (paar && paar.l !== l && l.drin) { const d = Math.hypot(zx, zy) || 1, R = Math.max(d, 138); zx = zx / d * R; zy = zy / d * R; }
        if (zieht && zieht.l === l) { zx = zieht.x; zy = zieht.y; l.vx += ((zx - l.x) * 190 - l.vx * 22) * dt; l.vy += ((zy - l.y) * 190 - l.vy * 22) * dt; l.x += l.vx * dt; l.y += l.vy * dt; const n = Math.hypot(l.x, l.y) < 78; if (n !== zieht.nah) { zieht.nah = n; if (n) vib(16); sag(n ? 'Loslassen: Tanz mit mir' : `Zieh ${l.p.n} zu dir`); } return; }
        if (paar && paar.l === l) { paar.t += dt; paar.w += dt * (ruhig.matches ? .25 : 1.5); zx = Math.cos(paar.w) * 54; zy = Math.sin(paar.w) * 54; k = 40; }
        else if (l.hol || l.wartet) { const d = Math.hypot(l.x, l.y) || 1; zx = l.x / d * 70; zy = l.y / d * 70; k = 18; }
        if (l.um) { l.um += dt / 2.6; if (l.um >= 1) l.um = 0; }
        if (wahl === l) { zx = l.x; zy = l.y; }
        bewegen(l, dt, k, zx, zy); });
      andere.forEach(l => { let zx = l.tx, zy = l.ty; if (paar) { const d = Math.hypot(zx, zy) || 1, R = Math.max(d, 150); zx = zx / d * R; zy = zy / d * R; } bewegen(l, dt, 6, zx, zy); });
      const alle = [...leute.filter(l => !l.weg), ...andere];
      for (let a = 0; a < alle.length; a++) { const p = alle[a]; const di = Math.hypot(p.x, p.y) || 1, mi = p.p ? (paar && paar.l === p || p.hol || p.wartet || (zieht && zieht.l === p) ? 0 : 72) : 54; if (di < mi) { p.x += p.x / di * (mi - di) * dt * 7; p.y += p.y / di * (mi - di) * dt * 7; }
        for (let b = a + 1; b < alle.length; b++) { const q = alle[b], dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy) || 1, soll = p.p && q.p ? (p.drin && q.drin ? (quer() ? 72 : 88) : 54) : p.p || q.p ? 48 : 30; if (d < soll) { const s = (soll - d) / d * dt * 6, lp = p.p && !q.p ? .15 : q.p && !p.p ? .85 : .5; if (!(zieht && zieht.l === p)) { p.x -= dx * s * lp; p.y -= dy * s * lp; } if (!(zieht && zieht.l === q)) { q.x += dx * s * (1 - lp); q.y += dy * s * (1 - lp); } } } }
      malen(schlag, puls, taktNr, dt); return true;
    }
    const wipp = (l, schlag, puls) => { if (ruhig.matches) return [0, 0, 0]; const a = l.p ? l.p.art : l.a, f = schlag * Math.PI; return a === 'lat' ? [Math.cos(f + l.ph) * 3.6, Math.sin(f + l.ph) * 3.6, Math.sin(f + l.ph) * .5] : a === 'hou' ? [Math.sin(f * 2 + l.ph) * 1.6, 0, Math.sin(f + l.ph) * .22] : [Math.sin(f + l.ph) * 3, puls * 2.4, Math.sin(f + l.ph) * .34]; };
    function koerper(px, py, r, w, farbe, al) { x.save(); x.globalAlpha = al; x.translate(px, py); x.rotate(w); x.fillStyle = farbe; x.beginPath(); x.ellipse(0, r * .16, r * 1.46, r * .74, 0, 0, 7); x.fill(); x.restore(); }
    function malen(schlag, puls, taktNr, dt) {
      const s = kam.w.s, m0 = schirm(0, 0); x.globalAlpha = 1; x.fillStyle = '#121112'; x.fillRect(0, 0, W, H);
      /* Lichtboden */
      const k = kachel * s, sx = ((m0.x - k / 2) % k + k) % k - k, sy = ((m0.y - k / 2) % k + k) % k - k;
      for (let a = sx; a < W; a += k) for (let b = sy; b < H; b += k) { const c = Math.round((a - m0.x + k / 2) / k), d = Math.round((b - m0.y + k / 2) / k), z = Math.abs((Math.sin(c * 12.9 + d * 78.2 + taktNr * 3.7) * 43758) % 1); let al = .045 + (z > .84 ? .2 * puls : 0), rot = z > .975 && puls > .02;
        if (paar) { const e = Math.hypot(c, d), wl = (schlag * 2) % 7; if (Math.abs(e - wl) < .8) { al = .34 * (1 - wl / 7); rot = true; } }
        x.fillStyle = rot ? `rgba(215,20,30,${al})` : `rgba(241,238,232,${al})`; x.fillRect(a + 1, b + 1, k - 2, k - 2); }
      spuren = spuren.filter(f => (f.t += dt) < 2.6); spuren.forEach(f => { const q = schirm(f.x, f.y); x.save(); x.globalAlpha = (1 - f.t / 2.6) * (f.rot ? .8 : .3); x.fillStyle = f.rot ? '#d7141e' : '#f1eee8'; x.translate(q.x, q.y); x.rotate(f.w); x.beginPath(); x.ellipse(0, 0, 5 * s, 2.3 * s, 0, 0, 7); x.fill(); x.restore(); });
      wellen = wellen.filter(f => (f.t += dt / .9) < 1); wellen.forEach(f => { const q = schirm(f.x, f.y); x.globalAlpha = 1 - f.t; x.strokeStyle = f.rot ? '#d7141e' : '#f1eee8'; x.lineWidth = 5 * (1 - f.t); x.beginPath(); x.arc(q.x, q.y, (24 + 210 * (1 - Math.pow(1 - f.t, 3))) * s, 0, 7); x.stroke(); });
      /* Dein Kreis */
      ringQ += ((zieht ? 1 : 0) - ringQ) * Math.min(1, dt * 10); x.globalAlpha = 1; const R = (38 + 40 * ringQ + puls * 2) * s; if (ringQ > .02) { x.globalAlpha = ringQ * (zieht && zieht.nah ? .5 : .16); x.fillStyle = '#d7141e'; x.beginPath(); x.arc(m0.x, m0.y, R, 0, 7); x.fill(); } x.globalAlpha = 1; x.strokeStyle = '#d7141e'; x.lineWidth = 2; x.setLineDash(ringQ > .3 ? [7, 7] : []); x.beginPath(); x.arc(m0.x, m0.y, R, schlag * .4, schlag * .4 + 6.283); x.stroke(); x.setLineDash([]);
      if (zieht) { const q = schirm(zieht.l.x, zieht.l.y), d = Math.hypot(q.x - m0.x, q.y - m0.y), n = Math.floor((d - R) / 18); x.fillStyle = '#f1eee8'; for (let j = 1; j < n; j++) { const t = (R + j * 18 - (schlag * 18) % 18) / d; x.globalAlpha = .7; x.beginPath(); x.arc(misch(m0.x, q.x, t), misch(m0.y, q.y, t), 2.4, 0, 7); x.fill(); } }
      andere.forEach(l => { const [wx, wy, wr] = wipp(l, schlag, puls), q = schirm(l.x + wx, l.y + wy), r = l.r * s * (1 + puls * .05), al = l.drin ? 1 : .35; koerper(q.x, q.y, r, l.dreh + wr, l.f, al); x.globalAlpha = al; x.fillStyle = '#4a4447'; x.beginPath(); x.arc(q.x, q.y, r * .78, 0, 7); x.fill(); });
      { const [wx, wy, wr] = wipp({ a: mode === 'alle' ? 'hip' : mode, ph: 0 }, schlag, puls), q = schirm(wx, wy), g = s * (1 + puls * .05); koerper(q.x, q.y, 28 * g, (paar ? paar.w + 1.57 : 0) + wr, '#f1eee8', 1); ich.style.transform = `translate3d(${q.x - 66}px, ${q.y - 66}px, 0) scale(${28 / 66 * g})`; }
      x.textAlign = 'center'; x.textBaseline = 'middle';
      let spricht = null;
      leute.forEach(l => { if (l.weg) return; const zr = l.drin ? (zieht && zieht.l === l ? 38 : quer() ? 27 : 33) : 20; l.r += (zr - l.r) * Math.min(1, dt * 7); l.al += ((l.drin ? 1 : .4) - l.al) * Math.min(1, dt * 6);
        const [wx, wy, wr] = wipp(l, schlag, puls), q = schirm(l.x + wx, l.y + wy), kick = 1 + Math.sin(l.kick * Math.PI) * .3, r = l.r * s * (1 + puls * .055) * kick; let dreh = Math.sin(l.ph) * .3, schau = 1; if (paar && paar.l === l) dreh = paar.w - 1.57; if (l.um) { schau = Math.cos(klemm(l.um < .5 ? l.um * 5 : (1 - l.um) * 5) * Math.PI); dreh += (1 - schau) * 1.57; }
        koerper(q.x, q.y, r, dreh + wr, HEMD[l.p.id], l.al); l.el.style.transform = `translate3d(${q.x - 66}px, ${q.y - 66}px, 0) scale(${r / 66 * Math.max(.06, Math.abs(schau))}, ${r / 66})`; l.el.style.opacity = l.al; l.img.style.opacity = schau < 0 ? 0 : 1;
        if (zielt === l) { x.globalAlpha = 1; x.strokeStyle = '#f1eee8'; x.lineWidth = 3; x.beginPath(); x.arc(q.x, q.y, r + 9 + puls * 3, 0, 7); x.stroke(); }
        if (l.drin && (!wahl || wahl === l) && s < 1.35) { x.globalAlpha = l.al * klemm((1.35 - s) * 4); x.font = '700 14px Archivo, sans-serif'; const t = l.p.n, b = x.measureText(t).width + 12, ny = q.y + r + 13; x.fillStyle = l.kommt && l.naeh > .02 ? '#d7141e' : '#121112'; x.fillRect(q.x - b / 2, ny - 10, b, 20); x.fillStyle = '#fff'; x.fillText(t, q.x, ny + .5); }
        if (l.wartet || l.prost || (l.um > .08 && l.um < .6)) spricht = [q.x, q.y - r - 12, l.wartet ? '...' : l.prost ? 'Danke!' : 'Gerade nicht']; });
      spricht ? blase(...spricht) : blase(0, 0, '');
      v.$$('.c__m').forEach(m => { const q = schirm(+m.dataset.x, +m.dataset.y); m.style.transform = `translate3d(${q.x}px, ${q.y}px, 0) translate(-50%, -50%) scale(${s * (1 + puls * .015)})`; });
      x.globalAlpha = 1;
    }
    const bl = v.$('.c__bl'); let blT = '';
    const blase = (px, py, t) => { if (t !== blT) { blT = t; bl.textContent = t; bl.classList.toggle('is-on', !!t); } if (t) bl.style.transform = `translate3d(${klemm(px, 60, W - 60)}px, ${py}px, 0) translate(-50%, -100%)`; };
    mass(); takt.an(bild1);

    return { async vormachen(f) {
      const von = id => leute.find(l => l.p.id === id), ort = l => { const q = schirm(l.x, l.y); return [q.x, q.y]; };
      const r = v.feld(regler); await f.zieh(regler, r.x + r.w * .625, r.y + r.h / 2, 700, { start: [r.x + r.w * .125, r.y + r.h / 2] }); await f.warte(1900);
      const s = von('sara'); await f.tipp(s.el, ...ort(s)); await f.warte(2000); await f.tipp('.c__x'); await f.warte(700);
      await f.tipp('.c__r [data-r="alle"]', r.x + r.w * .125, r.y + r.h / 2); await f.warte(1500);
      const t = von('tim'); await f.zieh(t.el, () => [mitte.x, mitte.y + 40], 0, 900, { start: ort(t), halten: 300 }); await f.warte(2600);
      const l = von('lea'); await f.zieh(l.el, () => [mitte.x + 20, mitte.y], 0, 900, { start: ort(l), halten: 300 }); await f.warte(3000);
      await f.tipp('.c__s [data-t="weiter"]'); await f.warte(900);
      const e = von('emma'), h = becherHeim(); await f.zieh(becher, () => { const o = ort(e); return [misch(h.x, o[0], .55), misch(h.y, o[1], .55)]; }, 0, 300, { art: 'schnell', start: [h.x, h.y] }); await f.warte(1500);
      await f.tipp('.blatt [data-ok]'); await f.warte(2600);
    } };
  }

  /* ---------- Seite ---------- */
  const V = { a: version('a', karten), b: version('b', steckbriefe), c: version('c', flaeche) };
  const breit = matchMedia('(min-width: 1000px) and (min-height: 560px)');
  const gesehen = new Set(); let aktiv = 'a';
  const passe = () => { const s = breit.matches ? klemm(Math.min((innerHeight - 244) / 800, (innerWidth - 96) / 3 / 412), .62, 1) : 1; document.documentElement.style.setProperty('--s', s.toFixed(4)); };
  const anlauf = k => { if (!gesehen.has(k)) { gesehen.add(k); V[k].warte(); } };
  function zeig(k, still) {
    if (!V[k]) return; if (k !== aktiv) V[aktiv].halt(); aktiv = k; document.querySelectorAll('.ver').forEach(s => s.classList.toggle('is-on', s.dataset.ver === k)); document.querySelectorAll('.wahl [data-v]').forEach(b => { const an = b.dataset.v === k; b.setAttribute('aria-selected', an); b.tabIndex = an ? 0 : -1; });
    if (!still) history.replaceState(null, '', '#10' + k); if (!breit.matches) anlauf(k);
  }
  document.querySelector('.wahl').addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (b) zeig(b.dataset.v); });
  document.querySelector('.wahl').addEventListener('keydown', e => { const r = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!r) return; const k = 'abc'[klemm('abc'.indexOf(aktiv) + r, 0, 2)]; zeig(k); document.getElementById('t-' + k).focus(); });
  document.addEventListener('click', e => { const b = e.target.closest('.vorn'); if (!b) return; const v = V[b.dataset.vorn || aktiv]; v.halt(); v.los(); v.warte(); });
  addEventListener('resize', passe); passe();
  const umbau = () => { if (breit.matches) Object.keys(V).forEach(anlauf); else anlauf(aktiv); }; breit.addEventListener('change', () => { passe(); umbau(); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) takt.t = performance.now(); });
  Object.values(V).forEach(v => v.los());
  const h = /^#10([abc])$/i.exec(location.hash); zeig(h ? h[1].toLowerCase() : 'a', true); umbau();
  window.WISCHEN = V;
})();

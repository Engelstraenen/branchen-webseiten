/* Matte Sieben · Seitenlogik */
(() => {
  const SKRIPT = (document.currentScript && document.currentScript.src) || new URL('assets/app.js', document.baseURI).href;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const ATEM = 10000; // ein Atemzug = 10 s (4 ein, 1,5 halten, 4,5 aus)

  /* Kopfzeile + Menü */
  const kopf = $('[data-kopf]');
  const onScroll = () => kopf.classList.toggle('ist-unten', scrollY > innerHeight * 0.6);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const burger = $('[data-burger]'), menue = $('[data-menue]');
  const setMenue = auf => {
    burger.setAttribute('aria-expanded', auf); menue.hidden = !auf;
    document.documentElement.style.overflow = auf ? 'hidden' : '';
  };
  burger.addEventListener('click', () => setMenue(burger.getAttribute('aria-expanded') !== 'true'));
  $$('a', menue).forEach(a => a.addEventListener('click', () => setMenue(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape') setMenue(false); });

  /* Atemphase-Anzeige im Hero */
  const phase = $('[data-atemphase]');
  const t0 = performance.now();
  const atemWert = t => { // 0..1..0 über einen Atemzug
    const p = ((t - t0) % ATEM) / ATEM;
    if (p < 0.4) return 0.5 - 0.5 * Math.cos(Math.PI * p / 0.4);
    if (p < 0.55) return 1;
    return 0.5 + 0.5 * Math.cos(Math.PI * (p - 0.55) / 0.45);
  };
  const phaseText = t => { const p = ((t - t0) % ATEM) / ATEM; return p < 0.4 ? 'ein' : p < 0.55 ? 'halten' : 'aus'; };

  /* Atemlinie: eine Linie, die vom Hero bis zum Fuß durch die Seite läuft */
  const svg = $('[data-atem]'), pfad = $('[data-atem-pfad]');
  let stuetz = [], laenge = 0;
  // Die Linie läuft am Rand entlang und wechselt die Seite nur in den Lücken zwischen den Kapiteln,
  // so kreuzt sie nie Text. Beim Einatmen schwingt sie weiter aus.
  let rand = 30;
  const baueLinie = () => {
    const h = document.documentElement.scrollHeight, w = document.documentElement.clientWidth;
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`); svg.style.height = h + 'px';
    const pad = parseFloat(getComputedStyle($('.hero__text')).paddingLeft) || 40; // --rand ist clamp(), darum am Element messen
    rand = Math.max(7, Math.min(pad * 0.4, 34));
    const L = rand, R = w - rand;
    const wechsel = $$('[data-wechsel]').map(s => s.getBoundingClientRect().top + scrollY + (parseFloat(getComputedStyle(s).paddingTop) || 80) * 0.45);
    stuetz = [{ x: L, y: $('.hero').offsetHeight * 0.55 }];
    let seite = L;
    const handy = w < 768;
    wechsel.forEach(y => { stuetz.push({ x: seite, y: y - 40, gerade: 1 }); if (!handy) seite = seite === L ? R : L; stuetz.push({ x: seite, y: y + 40, gerade: handy ? 1 : 0 }); });
    stuetz.push({ x: seite, y: h - 60, gerade: 1 });
    zeichne(0.5);
    laenge = pfad.getTotalLength();
    pfad.style.strokeDasharray = laenge;
  };
  const zeichne = a => {
    let d = `M${stuetz[0].x} ${stuetz[0].y}`;
    for (let i = 1; i < stuetz.length; i++) {
      const p = stuetz[i - 1], q = stuetz[i];
      if (q.gerade) { // senkrechtes Stück am Rand: leichte Welle, die mitatmet
        const n = Math.max(1, Math.round((q.y - p.y) / 420)), st = (q.y - p.y) / n;
        for (let k = 0; k < n; k++) { const s = k % 2 ? -1 : 1, y0 = p.y + st * k; d += ` C${p.x + s * rand * (0.25 + 0.5 * a)} ${y0 + st * 0.33}, ${p.x + s * rand * (0.25 + 0.5 * a)} ${y0 + st * 0.66}, ${p.x} ${y0 + st}`; }
      } else { const my = (p.y + q.y) / 2; d += ` C${p.x} ${my + 10 * a}, ${q.x} ${my - 10 * a}, ${q.x} ${q.y}`; }
    }
    pfad.setAttribute('d', d);
  };
  const fortschritt = () => {
    const sichtbar = scrollY + innerHeight * 0.75;
    let s = 0;
    // grob: Anteil der Linie bis zur aktuellen Bildschirmposition
    const h = document.documentElement.scrollHeight;
    s = Math.max(0, Math.min(1, (sichtbar - stuetz[0].y) / (h - stuetz[0].y)));
    pfad.style.strokeDashoffset = laenge * (1 - s);
  };
  const tick = t => {
    const a = atemWert(t);
    if (stuetz.length) zeichne(a);
    if (phase) phase.textContent = phaseText(t);
    fortschritt();
    requestAnimationFrame(tick);
  };
  addEventListener('load', () => { baueLinie(); requestAnimationFrame(tick); });
  let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(baueLinie, 200); });
  new ResizeObserver(() => { clearTimeout(rz); rz = setTimeout(baueLinie, 200); }).observe(document.body);

  /* Übergänge: Oberkante der Kapitel als Welle, flacht ab, sobald das Kapitel oben ankommt */
  const NS = 'http://www.w3.org/2000/svg';
  const kanten = $$('[data-kante]').map((el, n) => {
    const s = document.createElementNS(NS, 'svg'), p = document.createElementNS(NS, 'path');
    s.setAttribute('class', 'kante'); s.setAttribute('aria-hidden', 'true'); s.append(p); el.append(s);
    return { el, p, n, zu: false, verdeckt: false };
  });
  const davor = { 0: $('.hero__film'), 2: $('.stil--yin video') };
  const welleKanten = () => {
    const h = innerHeight, w = document.documentElement.clientWidth;
    kanten.forEach(k => {
      const top = k.el.getBoundingClientRect().top, zu = top <= 1, film = davor[k.n];
      if (film && zu !== k.verdeckt) { k.verdeckt = zu; if (zu) film.pause(); else if (film.src) film.play().catch(() => {}); }
      if (top > h * 1.2) return;
      if (h <= 560 && k.n !== 1) { k.el.style.clipPath = ''; k.p.setAttribute('d', ''); return; } // Handy quer: Kapitel stehen nicht fest, nur die 3D-Bühne
      if (zu) { if (!k.zu) { k.zu = true; k.el.style.clipPath = ''; k.p.setAttribute('d', ''); } return; }
      k.zu = false;
      const rest = Math.min(1, top / h), zug = rest * 2.6 + k.n * 1.7;
      const A = Math.min(150, h * 0.17) * Math.sin(Math.PI * Math.min(1, 0.12 + rest * 0.7)) * Math.min(1, rest * 6);
      let d = '';
      for (let i = 0; i <= 28; i++) {
        const u = i / 28, y = A * (0.5 + 0.34 * Math.sin(u * 5.2 + zug) + 0.16 * Math.sin(u * 9.4 - zug * 1.3));
        d += `${i ? 'L' : 'M'}${(u * w).toFixed(1)} ${y.toFixed(1)}`;
      }
      k.p.setAttribute('d', d);
      k.el.style.clipPath = `path('${d}L${w} 9999L0 9999Z')`;
    });
  };
  addEventListener('scroll', welleKanten, { passive: true }); addEventListener('resize', welleKanten); welleKanten();

  /* Szenen einblenden */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('sichtbar'); io.unobserve(e.target); } }), { threshold: 0.25 });
  $$('[data-szene]').forEach(s => io.observe(s));

  /* Zahlen zählen hoch */
  const zio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; zio.unobserve(e.target);
    const ziel = +e.target.dataset.zahl, start = performance.now();
    const lauf = t => { const p = Math.min(1, (t - start) / 1600); e.target.textContent = Math.round(ziel * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(lauf); };
    requestAnimationFrame(lauf);
  }), { threshold: 0.6 });
  $$('[data-zahl]').forEach(z => zio.observe(z));

  /* Stundenplan als Welle */
  const TAGE = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];
  const LEHR = { lena: 'Lena Brandt', jonas: 'Jonas Keller', hanne: 'Hanne Wolff', mira: 'Mira Sander', tom: 'Tom Albers', ida: 'Ida Roth' };
  const STIL = { hatha: ['Hatha', 2], vinyasa: ['Vinyasa', 3], power: ['Power', 4], yin: ['Yin', 1], praenatal: ['Pränatal', 1.5], einsteiger: ['Einsteiger', 1.5] };
  // [Tag, Uhrzeit, Stil, Lehrkraft, Minuten, belegt]
  const PLAN = [
    [0,'06:45','vinyasa','lena',60,11],[0,'09:30','hatha','jonas',75,8],[0,'12:15','power','tom',45,9],[0,'17:30','einsteiger','jonas',75,13],[0,'19:30','vinyasa','mira',75,14],[0,'21:00','yin','ida',60,6],
    [1,'06:45','power','tom',60,10],[1,'10:00','praenatal','hanne',75,7],[1,'18:00','hatha','jonas',75,12],[1,'19:45','vinyasa','lena',75,14],
    [2,'06:45','vinyasa','mira',60,9],[2,'09:30','hatha','ida',75,6],[2,'12:15','power','tom',45,11],[2,'17:30','praenatal','hanne',75,9],[2,'19:30','power','lena',75,13],[2,'21:00','yin','ida',60,8],
    [3,'06:45','hatha','jonas',60,7],[3,'10:00','praenatal','hanne',75,6],[3,'18:00','vinyasa','mira',75,12],[3,'19:30','yin','hanne',75,14],
    [4,'06:45','vinyasa','lena',60,12],[4,'09:30','hatha','ida',75,5],[4,'12:15','vinyasa','tom',45,8],[4,'17:30','power','tom',75,11],[4,'19:15','hatha','jonas',75,10],
    [5,'08:30','vinyasa','lena',75,14],[5,'10:15','hatha','jonas',90,13],[5,'12:15','einsteiger','mira',75,10],[5,'16:00','yin','ida',90,9],
    [6,'09:00','hatha','ida',90,11],[6,'11:00','vinyasa','mira',75,12],[6,'16:30','yin','hanne',90,13]
  ];
  const TAGLANG = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonntag'];
  const ZEIT = { frueh: h => h < 11, mittag: h => h >= 11 && h < 16, abend: h => h >= 16 };
  const svgW = $('[data-welle-svg]'), info = $('[data-info]'), tageEl = $('[data-tage]'), liste = $('[data-liste]');
  TAGE.forEach(t => { const s = document.createElement('span'); s.textContent = t; tageEl.append(s); });
  let filter = 'alle', zeitF = null, aktiv = null, w3 = null;
  const std = k => { const [h, m] = k[1].split(':').map(Number); return h + m / 60; };
  const passt = i => { const k = PLAN[i]; return (filter === 'alle' || k[2] === filter) && (!zeitF || ZEIT[zeitF](std(k))); };
  const frei = k => 14 - k[5];
  const buchLink = k => frei(k) ? `probestunde.html?stunde=${k[0]}-${k[1]}` : `probestunde.html?warteliste=${k[0]}-${k[1]}`;
  const zeichneWelle = () => {
    const W = svgW.clientWidth || 1000, H = svgW.clientHeight || 300, unten = H - 34, oben = 30;
    const xVon = (tag, zeit) => { const [h, m] = zeit.split(':').map(Number); return (tag + (h + m / 60 - 6) / 16.5) * (W / 7); };
    const yVon = st => unten - (STIL[st][1] / 4) * (unten - oben);
    let d = `M0 ${unten}`, punkte = '', ende = 0;
    PLAN.forEach((k, i) => {
      const x = xVon(k[0], k[1]), y = yVon(k[2]), b = Math.max(7, (k[4] / 60) * (W / 7) * 0.075);
      const a = Math.max(ende, x - b * 1.8);
      d += ` L${a} ${unten} C${(a + x) / 2} ${unten}, ${x - b * 0.7} ${y}, ${x} ${y} C${x + b * 0.7} ${y}, ${x + b * 0.9} ${unten}, ${x + b * 1.8} ${unten}`;
      ende = x + b * 1.8;
      punkte += `<g class="punkt" tabindex="0" role="button" data-i="${i}" aria-label="${TAGE[k[0]]} ${k[1]} ${STIL[k[2]][0]} mit ${LEHR[k[3]]}"><circle class="treffer" cx="${x}" cy="${y}" r="20"/><circle cx="${x}" cy="${y}" r="5.5"/><text x="${x}" y="${y - 14}" text-anchor="middle">${k[1]}</text></g>`;
    });
    d += ` L${W} ${unten}`;
    const tagLinien = TAGE.map((_, i) => `<line x1="${i * W / 7}" x2="${i * W / 7}" y1="${oben - 20}" y2="${unten}" stroke="rgba(30,42,49,.08)"/>`).join('');
    svgW.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svgW.innerHTML = tagLinien + `<path class="bahn" d="${d}"/>` + punkte;
    const b = $('.bahn', svgW), l = b.getTotalLength();
    b.style.setProperty('--l', l);
    filtere();
  };
  const zeige = i => {
    aktiv = i;
    $$('.punkt', svgW).forEach(p => p.classList.toggle('aktiv', +p.dataset.i === i));
    if (i === null) { info.classList.remove('offen'); info.innerHTML = '<p class="stunde-info__leer">Tippe eine Perle an.</p>'; return; }
    const k = PLAN[i], f = frei(k);
    info.classList.add('offen');
    info.innerHTML = `<div class="stunde-info__text"><p class="kicker">${TAGLANG[k[0]]} · ${k[1]} · ${k[4]} Min.</p><h3>${STIL[k[2]][0]} mit ${LEHR[k[3]]}</h3><div class="belegt" role="img" aria-label="${f} von 14 Matten frei">${Array.from({ length: 14 }, (_, j) => `<i class="${j < k[5] ? '' : 'frei'}"></i>`).join('')}</div><p class="stunde-info__frei">${f ? `${f} von 14 Matten frei` : 'Ausgebucht. Die Warteliste rückt meist bis zum Vortag nach.'}</p></div>` +
      (f ? `<a class="knopf" href="${buchLink(k)}">Probestunde buchen</a>` : `<a class="knopf knopf--hell" href="${buchLink(k)}">Auf die Warteliste</a>`) +
      `<button class="stunde-info__zu" type="button" aria-label="Karte schließen" data-info-zu></button>`;
  };
  const filtere = () => {
    $$('.punkt', svgW).forEach(p => p.classList.toggle('aus', !passt(+p.dataset.i)));
    $$('[data-zeile]', liste).forEach(z => { z.hidden = !passt(+z.dataset.zeile); });
    $$('.stundenliste__tag', liste).forEach(t => { t.hidden = !$$('[data-zeile]', t).some(z => !z.hidden); });
    if (aktiv !== null && !passt(aktiv)) zeige(null);
  };
  info.addEventListener('click', e => { if (e.target.closest('[data-info-zu]')) zeige(null); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && aktiv !== null) zeige(null); });
  svgW.addEventListener('click', e => { const p = e.target.closest('.punkt'); if (p) zeige(+p.dataset.i); });
  svgW.addEventListener('keydown', e => { const p = e.target.closest('.punkt'); if (p && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); zeige(+p.dataset.i); } });
  $$('[data-filter] button').forEach(b => b.addEventListener('click', () => {
    if (b.dataset.stil) {
      filter = b.dataset.stil;
      $$('[data-stil]').forEach(x => x.setAttribute('aria-pressed', x === b));
    } else {
      zeitF = zeitF === b.dataset.zeit ? null : b.dataset.zeit;
      $$('[data-zeit]').forEach(x => x.setAttribute('aria-pressed', x.dataset.zeit === zeitF));
    }
    filtere();
  }));
  // Zugängliche Liste: jede Stunde mit Link, nach Tagen gruppiert
  liste.innerHTML = TAGLANG.map((t, d) => `<section class="stundenliste__tag"><h3>${t}</h3><ul>${PLAN.map((k, i) => k[0] !== d ? '' :
    `<li data-zeile="${i}"><span class="stundenliste__zeit">${k[1]}</span><span>${STIL[k[2]][0]} · ${LEHR[k[3]]} · ${k[4]}\u00a0Min.</span><a href="${buchLink(k)}" aria-label="${frei(k) ? `${frei(k)} frei · buchen` : 'Warteliste'}: ${t} ${k[1]} ${STIL[k[2]][0]}">${frei(k) ? `${frei(k)} frei · buchen` : 'Warteliste'}</a></li>`).join('')}</ul></section>`).join('');
  zeichneWelle();
  const wio = new IntersectionObserver(es => { if (es[0].isIntersecting) { $('.bahn', svgW)?.classList.add('bahn--zeichnen'); wio.disconnect(); } }, { threshold: 0.3 });
  wio.observe(svgW);
  let wr; new ResizeObserver(() => { if (!svgW.clientWidth) return; clearTimeout(wr); wr = setTimeout(() => { const war = $('.bahn--zeichnen', svgW); zeichneWelle(); if (war) $('.bahn', svgW).style.strokeDasharray = 'none'; if (aktiv !== null) zeige(aktiv); }, 150); }).observe(svgW);

  /* Stundenplan in Echtzeit-3D: lädt erst kurz vor dem Kapitel, ohne WebGL bleibt die SVG-Welle */
  const html = document.documentElement, bahnEl = $('[data-bahn]');
  const kannGL = (() => {
    if (navigator.connection && navigator.connection.saveData) return false;
    try { const c = document.createElement('canvas'), g = c.getContext('webgl2'); if (!g) return false; const l = g.getExtension('WEBGL_lose_context'); if (l) l.loseContext(); return true; } catch (e) { return false; }
  })();
  if (kannGL) {
    html.classList.add('welle-3d');
    const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const modul = new URL(`welle3d.js?v=${window.MS_V || 1}`, SKRIPT).href;
    const zurueck = () => { html.classList.remove('welle-3d', 'welle-3d-bereit'); requestAnimationFrame(zeichneWelle); };
    const lade = new IntersectionObserver(es => {
      if (!es.some(e => e.isIntersecting)) return; lade.disconnect();
      import(modul).then(m => {
        tageEl.innerHTML = TAGE.map((t, j) => `<button type="button" aria-label="${TAGLANG[j]} anfahren">${t}</button>`).join('');
        w3 = m.starte({
          huelle: $('[data-welle-3d]'), bahn: bahnEl, marken: $('[data-marken]'), oben: tageEl, unten: $('[data-filter]'), plan: PLAN, ruhig,
          stufe: i => STIL[PLAN[i][2]][1], passt, aktiv: () => aktiv, filterAktiv: () => filter !== 'alle' || !!zeitF,
          waehle: i => zeige(i),
          schild: i => `${PLAN[i][1]} ${STIL[PLAN[i][2]][0]}`,
          tipp: i => { const k = PLAN[i]; return `${TAGE[k[0]]} ${k[1]} · ${STIL[k[2]][0]} · ${LEHR[k[3]]} · ${frei(k) ? frei(k) + ' frei' : 'ausgebucht'}`; },
          tag: t => $$('button', tageEl).forEach((b, j) => { b.classList.toggle('jetzt', j === t); b.setAttribute('aria-current', j === t ? 'true' : 'false'); }),
        });
        $$('button', tageEl).forEach((b, j) => b.addEventListener('click', () => w3.zuTag(j)));
        html.classList.add('welle-3d-bereit');
      }).catch(zurueck);
    }, { rootMargin: '120% 0px' });
    lade.observe(bahnEl);
  }

  /* Krankenkassen-Rechner */
  const anteil = $('[data-anteil]');
  const rechne = () => {
    const a = +anteil.value, kurs = 160, k = Math.min(kurs * a / 100, 150);
    $('[data-anteil-out]').textContent = a + ' %';
    $('[data-kasse-betrag]').textContent = Math.round(k) + ' €';
    $('[data-eigen]').textContent = Math.round(kurs - k) + ' €';
  };
  anteil.addEventListener('input', rechne); rechne();

  /* Lehrerfotos erst kurz vor Sicht laden */
  const lio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; lio.unobserve(e.target);
    const n = e.target.dataset.bild, f = $('.lehrer__foto', e.target), m = innerWidth < 768;
    const src = `assets/img/lehrer-${n}${m ? '-m' : ''}.webp?v=1`;
    const img = new Image(); img.onload = () => { f.style.backgroundImage = `url(${src})`; e.target.dataset.geladen = ''; }; img.src = src;
  }), { rootMargin: '400px' });
  $$('[data-bild]').forEach(k => lio.observe(k));

  /* Beispiel-Stimmen nacheinander */
  const st = $$('.stimme'); let si = 0;
  if (st.length) { st[0].classList.add('zeigen'); setInterval(() => { st[si].classList.remove('zeigen'); si = (si + 1) % st.length; st[si].classList.add('zeigen'); }, 7000); }

  /* Filme: erst laden, wenn die Datei existiert; Standbild bleibt sonst stehen */
  const FILME = window.MS_FILME || {};
  const probe = document.createElement('video');
  const TYPEN = { av1: 'video/mp4; codecs="av01.0.08M.08"', hevc: 'video/mp4; codecs="hvc1"' };
  const waehle = basis => {
    for (const k of ['av1', 'hevc']) if (probe.canPlayType(TYPEN[k]) === 'probably') return `${basis}.${k}.mp4?v=${window.MS_V || 1}`;
    return `${basis}.mp4?v=${window.MS_V || 1}`;
  };
  const fio = new IntersectionObserver(es => es.forEach(e => {
    const v = e.target, f = FILME[v.dataset.film];
    if (!f) return;
    if (e.isIntersecting) {
      if (!v.src) { v.src = waehle(innerWidth < 768 && innerHeight > 500 ? f.m : f.d); }
      v.play().then(() => v.classList.add('laeuft')).catch(() => {});
    } else v.pause();
  }), { rootMargin: '200px' });
  $$('video[data-film]').forEach(v => fio.observe(v));
  addEventListener('touchstart', () => $$('video[data-film]').forEach(v => v.src && v.paused && v.play().catch(() => {})), { once: true, passive: true });
})();

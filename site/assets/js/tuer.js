/* Scrollweg → Stelle z im Haus. z = 0 vor der Tür, jede ganze Zahl ein Foto; dazwischen führt entweder
   derselbe Gegenstand ins nächste Bild (Messing → Messing, Strauß → Strauß) oder der Türflügel zieht vorbei. */
(() => {
  const I = JSON.parse(document.getElementById('inhalt').textContent);
  const $ = (s, w = document) => w.querySelector(s), $$ = (s, w = document) => [...w.querySelectorAll(s)];
  const klemm = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sanft = x => x * x * (3 - 2 * x), misch = (a, b, t) => a + (b - a) * t;
  const weg = $('.weg'), buehne = $('.buehne'), orte = [$('.fassade'), ...$$('.welt')], ENDE = orte.length - 1;
  const ID = ['strasse', ...I.welten.map(w => w.id)], STUMM = [0, ...I.welten.map(w => w.stumm)];
  const hochkant = matchMedia('(max-aspect-ratio:3/4)'), ruhig = matchMedia('(prefers-reduced-motion:reduce)');

  /* Verbindungen: Punkt im alten Bild, Punkt im neuen Bild (0..1), Größenverhältnis. Ohne Eintrag kommt der Flügel. */
  const NAHT = [{ q: [.53, .62, .278, .62, 4.3], h: [.5, .5, .298, .5, 3] }, { q: [.744, .46, .498, .56, 1.32], h: [.905, .43, .503, .53, 1.15] }, { q: [.498, .56, .24, .5, 1.26] }];
  const FOKUS = { fluss: [.2, .42, 1.32], salon: [.9, .47, 1.75] };      // Suite: die Kamera geht zum gewählten Zimmerteil

  /* Weg in Bildschirmhöhen: Halt, Übergang, Halt … */
  const HALT = ID.map((n, i) => i === 0 ? .2 : STUMM[i] ? .25 : 1), GEH = 1.15;
  const filmIn = n => I.filme.find(f => f.in === n), filmVon = i => I.filme.find(f => f.von && i >= ID.indexOf(f.von) && i < ID.indexOf(f.bis));
  ID.forEach((n, i) => { if (filmIn(n)) HALT[i] = 2; if (filmVon(i)) HALT[i] = Math.max(HALT[i], .8); });
  const START = []; let LAENGE = 0; ID.forEach((_, i) => { START[i] = LAENGE; LAENGE += HALT[i] + (i < ENDE ? GEH : 0); });
  weg.style.setProperty('--laenge', LAENGE + 1);
  const vonWeg = q => { let i = ENDE; while (i && q < START[i]) i--; const r = q - START[i]; return r <= HALT[i] || i === ENDE ? { i, halt: klemm(r / HALT[i]), u: 0 } : { i, halt: 1, u: (r - HALT[i]) / GEH }; };
  const zuWeg = z => { const i = Math.floor(z), u = z - i; return u < 1e-4 ? START[i] + HALT[i] * (i ? .25 : 0) : START[i] + HALT[i] + u * GEH; };
  let vw = 1, vh = 1; const messen = () => { vw = buehne.clientWidth; vh = buehne.clientHeight; letzte = ''; }; let letzte = '';
  const rolle = (z, art = 'instant') => scrollTo({ top: zuWeg(z) * vh, behavior: art });

  /* Bilder kurz vorher laden, Filme ganz laden (spulen sonst nicht sauber) */
  const lade = i => { const p = orte[i] && $('picture', orte[i]), b = p && $('img', p); if (!b || !b.dataset.src) return; const q = $('source', p); q.srcset = q.dataset.srcset; b.src = b.dataset.src; delete b.dataset.src; b.decode && b.decode().catch(() => {}); };
  let ladeFilm = false;
  const holeFilm = async f => {
    if (!f || f.v !== undefined || ladeFilm) return; ladeFilm = true; f.v = null;
    try {
      const v = document.createElement('video'); v.muted = v.playsInline = true; v.preload = 'auto'; v.className = 'film';
      v.src = URL.createObjectURL(await (await fetch(f.datei[hochkant.matches ? 1 : 0])).blob());
      await new Promise((ja, nein) => { v.onloadeddata = ja; v.onerror = nein; }); await v.play().then(() => v.pause()).catch(() => {});
      buehne.append(v); f.v = v; letzte = '';
    } catch { /* Fotos bleiben */ }
    ladeFilm = false;
  };

  /* Tür anschieben: waagerecht ziehen führt weiter, beim Loslassen läuft sie nach und rastet im nächsten Raum ein */
  let z = 0, griff = null, schwung = null, maus = [0, 0], sm = [0, 0];
  const raum = (x, r) => { let i = klemm(Math.round(x), 0, ENDE); while (STUMM[i]) i += r < 0 ? -1 : 1; return i; };
  buehne.addEventListener('pointerdown', e => { if (e.button || e.target.closest('a,button,.leiste,.schild')) return; schwung = null; griff = { x: e.clientX, z, v: 0, t: e.timeStamp, lx: e.clientX, zog: false }; });
  addEventListener('pointermove', e => {
    maus = [e.clientX / innerWidth - .5, e.clientY / innerHeight - .5]; if (!griff) return;
    const dx = e.clientX - griff.x; if (!griff.zog && Math.abs(dx) < 8) return;
    if (!griff.zog) { griff.zog = true; buehne.classList.add('schiebt'); }
    const dt = Math.max(1, e.timeStamp - griff.t), jePixel = (hochkant.matches ? 1.25 : 1) / innerWidth;
    griff.v = griff.v * .7 - (e.clientX - griff.lx) * jePixel / dt * 1000 * .3; griff.t = e.timeStamp; griff.lx = e.clientX;
    rolle(klemm(griff.z - dx * jePixel, 0, ENDE));
  }, { passive: true });
  for (const n of ['pointerup', 'pointercancel']) addEventListener(n, () => {
    buehne.classList.remove('schiebt'); const g = griff; griff = null; if (!g || !g.zog) return;
    const r = Math.sign(z - g.z) || 1; gehe(raum(z + klemm(g.v, -3, 3) * .3 + r * .2, r), g.v);
  });
  const gehe = (ziel, v = 0) => { if (ruhig.matches || Math.abs(ziel - z) < .001) return rolle(ziel); schwung = { ziel, x: z, v, k: Math.abs(ziel - z) > 1.2 ? 5 : 11 }; };
  for (const n of ['wheel', 'touchstart', 'keydown']) addEventListener(n, () => schwung = null, { passive: true });

  /* Punkt eines Fotos in Bildschirmpixeln (object-fit: cover, mittig) */
  const punkt = (x, y) => { const v = hochkant.matches ? 9 / 16 : 16 / 9, b = Math.max(vw, vh * v), h = b / v; return [(vw - b) / 2 + x * b, (vh - h) / 2 + y * h]; };
  const lege = (el, k, x = 0, y = 0) => { const t = `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0) scale(${k.toFixed(5)})`; if (el._t !== t) el.style.transform = el._t = t; };
  /* Punkt p wandert nach q, dabei Maßstab k; der Rand bleibt immer bedeckt */
  const zoome = (el, p, q, k) => lege(el, k, klemm(q[0] - p[0] * k, vw - vw * k, 0), klemm(q[1] - p[1] * k, vh - vh * k, 0));
  const setze = (el, n, w) => { if (el['_' + n] !== w) { el.style.setProperty(n, w); el['_' + n] = w; } };

  const bilder = orte.map(o => $('picture', o)), achse = $('.achse'), kante = $('.kante'), glas = $('.glas'), leiste = $('.leiste'), titel = $('.titel'), eintritt = $$('.eintritt'), schilder = orte.map(o => $('.schild', o));
  const nah = ID.map(() => 0); let sq = scrollY, vor = 0, aktiv = -1, ruhe = 0, fokus = [.5, .5, 1], fokusZiel = [.5, .5, 1];
  const RUHE = 1.045;                                    // jedes Foto ist etwas größer als der Schirm, die Kamera steht nie ganz still

  const bild = jetzt => {
    requestAnimationFrame(bild); const dt = Math.min(.05, (jetzt - vor) / 1000 || 0); vor = jetzt;
    if (schwung) {
      const c = schwung; c.v += ((c.ziel - c.x) * c.k - c.v * 2 * Math.sqrt(c.k)) * dt; c.x = klemm(c.x + c.v * dt, 0, ENDE);
      if (Math.abs(c.ziel - c.x) < .003 && Math.abs(c.v) < .03) { rolle(c.ziel); schwung = null; } else rolle(c.x);
    }
    sq += (scrollY - sq) * (griff || schwung ? 1 : 1 - Math.exp(-dt * 10)); if (Math.abs(scrollY - sq) < .3) sq = scrollY;
    const { i, halt, u } = vonWeg(klemm(sq / vh, 0, LAENGE)); z = i + u;
    document.body.classList.toggle('auf-papier', sq > LAENGE * vh + vh - 70); if (sq >= (LAENGE + 1) * vh) return;
    sm[0] += (maus[0] - sm[0]) * .05; sm[1] += (maus[1] - sm[1]) * .05; fokus = fokus.map((f, n) => f + (fokusZiel[n] - f) * .06);
    nah.forEach((n, k) => nah[k] += ((k < i ? 1 : k > i ? 0 : halt) - n) * .12);              // Hineinfahren, geglättet
    const stand = `${nah[i].toFixed(3)}|${z.toFixed(4)}|${halt.toFixed(4)}|${sm.map(m => m.toFixed(3))}|${fokus.map(f => f.toFixed(3))}|${vw}|${vh}`;
    if (stand === letzte) { if (++ruhe > 40) return; } else { letzte = stand; ruhe = 0; }

    const hier = u < .5 ? i : i + 1; if (hier !== aktiv) { aktiv = hier; document.body.dataset.welt = ID[hier]; }
    [i, i + 1, i + 2, i - 1].forEach(lade); [filmVon(i), filmIn(ID[i]), filmIn(ID[i + 1])].forEach(holeFilm);
    const n = u > 0 && NAHT[i] && NAHT[i][hochkant.matches ? 'h' : 'q'], fl = u > 0 && !n;

    /* Fotos */
    orte.forEach((o, k) => {
      const da = k === i || (k === i + 1 && u > 0); o.classList.toggle('da', da); o.inert = !(k === i && u < .1) && !(k === i + 1 && u > .9); if (!da) return;
      const mx = -sm[0] * vw * .018, my = -sm[1] * vh * .014, tiefe = RUHE + nah[k] * (STUMM[k] ? .05 : .035);
      let s = tiefe, p = [vw / 2, vh / 2], q = [vw / 2 + mx, vh / 2 + my], sicht = 1, clip = 'none';
      if (ID[k] === 'suite' && fokus[2] > 1.002) { p = punkt(fokus[0], fokus[1]); const w = (fokus[2] - 1) / .5; q = [misch(q[0], vw * .5, klemm(w)), misch(q[1], vh * .42, klemm(w))]; s *= fokus[2]; }
      if (n) {
        const a = punkt(n[0], n[1]), b = punkt(n[2], n[3]), e = sanft(u);
        if (k === i) { const t = tiefe * Math.pow(n[4], e), a0 = [(a[0] - vw / 2) * tiefe + vw / 2 + mx, (a[1] - vh / 2) * tiefe + vh / 2 + my], b1 = [(b[0] - vw / 2) * RUHE + vw / 2 + mx, (b[1] - vh / 2) * RUHE + vh / 2 + my]; p = a; q = [misch(a0[0], b1[0], e), misch(a0[1], b1[1], e)]; s = t; }
        else { sicht = sanft(klemm((u - .6) / .26)); s = tiefe; }
      } else if (fl) {
        if (k === i) q = [q[0] - sanft(u) * vw * .05, q[1]], s = tiefe + sanft(u) * .06; else { q = [q[0] + (1 - sanft(u)) * vw * .05, q[1]]; s = tiefe + (1 - sanft(u)) * .1; }
      }
      zoome(bilder[k], p, q, s); setze(o, 'opacity', sicht === 1 ? '1' : sicht.toFixed(3));
      if (fl && k === i + 1) clip = `inset(0 0 0 ${klemm(achsX(u) + achsB(u) * .5, 0, vw).toFixed(1)}px)`; setze(o, 'clip-path', clip);
    });

    /* Türflügel: die Achse zieht von rechts nach links, das Blatt dreht sich dabei auf und wieder zu */
    for (const el of [achse, kante, glas]) setze(el, 'visibility', fl ? 'visible' : 'hidden');
    if (fl) {
      const x = achsX(u), b = achsB(u) / achse.offsetWidth, w = u * Math.PI, blatt = vw * (hochkant.matches ? .62 : .34) * (.25 + .75 * Math.sin(w)), kb = .8 + .3 * Math.cos(w * .9), kx = x - blatt;
      achse.style.transform = `translate3d(${x.toFixed(1)}px,0,0) scaleX(${b.toFixed(3)})`; kante.style.transform = `translate3d(${kx.toFixed(1)}px,0,0) scaleX(${kb.toFixed(3)})`;
      const gl = kx + kante.offsetWidth * kb; glas.style.transform = `translate3d(${gl.toFixed(1)}px,0,0) scaleX(${(Math.max(0, x - gl) / 100).toFixed(3)})`;
    }

    /* Filme liegen über den Fotos und folgen dem Scrollweg */
    for (const f of I.filme) {
      const v = f.v; if (!v) continue; const a = f.in ? ID.indexOf(f.in) : ID.indexOf(f.von), e = f.in ? a : ID.indexOf(f.bis), von = START[a], bis = f.in ? von + HALT[a] : START[e], q = sq / vh, an = q >= von && q <= bis;
      setze(v, 'visibility', an ? 'visible' : 'hidden'); const soll = klemm((q - von) / (bis - von)) * (v.duration - .05); if (Math.abs(q - klemm(q, von - 1, bis + 1)) < .01 && !v.seeking && Math.abs(soll - v.currentTime) > .02) v.currentTime = soll;
    }

    /* Schrift und Schilder */
    const t0 = klemm(1 - (z + (i ? 1 : 0)) * 5); setze(titel, '--sicht', t0.toFixed(3)); titel.style.visibility = t0 ? 'visible' : 'hidden'; eintritt.forEach(a => { setze(a, '--sicht', t0.toFixed(3)); a.style.visibility = t0 ? 'visible' : 'hidden'; });
    schilder.forEach((s, k) => s && setze(s, '--sicht', (k === i ? klemm(1 - u * 6) : k === i + 1 ? klemm((u - .84) * 6.25) : 0).toFixed(3)));
    const su = ID.indexOf('suite'), l = i === su ? klemm(1 - u * 5) : i === su - 1 ? klemm((u - .75) * 4) : 0; setze(leiste, '--da', sanft(l).toFixed(3)); leiste.style.visibility = l ? 'visible' : 'hidden'; leiste.inert = l < .5;
  };
  const achsX = u => misch(vw * 1.02 + vw * (hochkant.matches ? .2 : .3), -vw * .2, u * .92 + sanft(u) * .08), achsB = u => achse.offsetWidth * (.78 + .5 * Math.sin(u * Math.PI));
  new ResizeObserver(messen).observe(buehne); messen();

  /* Sprungziele */
  const menue = $('.menue'); $('.menue-knopf').onclick = () => menue.showModal(); $('.menue-zu').onclick = () => menue.close();
  const springe = (id, sofort) => {
    if (id === 'buchen') { schwung = null; scrollTo({ top: $('#buchen').offsetTop, behavior: 'instant' }); sq = scrollY; return true; }
    const ziel = ID.indexOf(id); if (ziel < 0) return false;
    if (sofort || document.body.classList.contains('auf-papier') || Math.abs(ziel - z) > 2.5) { schwung = null; rolle(ziel); sq = scrollY; } else gehe(ziel); return true;
  };
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { if (menue.open) menue.close(); if (springe(a.hash.slice(1))) { e.preventDefault(); history.replaceState(null, '', a.hash); } }));
  if (location.hash) { history.scrollRestoration = 'manual'; const hin = () => { messen(); springe(location.hash.slice(1), true); }; hin(); addEventListener('load', () => requestAnimationFrame(hin), { once: true }); }

  /* Entscheidungen laufen als WAHL bis in die Buchung mit */
  const wahl = window.WAHL = { zimmer: I.zimmer[1], tisch: null, saal: null, fest: false };
  const melden = () => { $('.mit').innerHTML = [wahl.fest && wahl.zimmer.name, wahl.tisch && `Tisch um ${wahl.tisch}`].filter(Boolean).map(t => `<span>${t}</span>`).join(''); dispatchEvent(new CustomEvent('wahl')); };
  window.ZIMMER = id => { wahl.fest = true; wahl.zimmer = I.zimmer.find(k => k.id === id); fokusZiel = FOKUS[id] || [.5, .5, 1]; melden(); };
  const reihe = Object.keys(FOKUS); let dran = -1; $('.l-zimmer').onclick = () => ZIMMER(reihe[dran = (Math.max(dran, reihe.indexOf(wahl.fest ? wahl.zimmer.id : 'fluss')) + 1) % reihe.length]);
  const ausLink = new URLSearchParams(location.search).get('zimmer'); if (I.zimmer.some(k => k.id === ausLink)) addEventListener('load', () => ZIMMER(ausLink), { once: true });
  $$('.tische button').forEach(b => b.onclick = () => { wahl.tisch = wahl.tisch === b.value ? null : b.value; $$('.tische button').forEach(k => k.setAttribute('aria-pressed', k.value === wahl.tisch)); melden(); });

  window.ROLLE = rolle; requestAnimationFrame(bild);
})();

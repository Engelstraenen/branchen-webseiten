/* Scrollweg → Stellung s der Drehtür.  s 0..1 Anfahrt, 1..2 hinein in die Halle, danach je Welt eine Vierteldrehung. */
(() => {
  const I = JSON.parse(document.getElementById('inhalt').textContent);
  const $ = (s, w = document) => w.querySelector(s), $$ = (s, w = document) => [...w.querySelectorAll(s)];
  const klemm = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sanft = x => x * x * (3 - 2 * x);
  const weg = $('.weg'), buehne = $('.buehne'), fassade = $('.fassade'), welten = $$('.welt'), N = welten.length, ENDE = N + 1;
  const hochkant = matchMedia('(max-aspect-ratio:3/4)'), ruhig = matchMedia('(prefers-reduced-motion:reduce)');

  /* Weg in Bildschirmhöhen: Anfahrt, Eintritt, dann Halt und Drehung im Wechsel */
  const AN = 1.3, DREH = 1.15, HALT = 1.15, LAENGE = AN + N * (DREH + HALT);
  weg.style.setProperty('--laenge', LAENGE + 1);
  let vh = 1; const messen = () => { vh = buehne.clientHeight; T && T.messen(); };
  const vonWeg = q => {
    if (q < AN) return { s: klemm(q / AN), halt: 0 };
    const r = q - AN, k = Math.min(N - 1, Math.floor(r / (DREH + HALT))), u = r - k * (DREH + HALT);
    return { s: 1 + k + klemm(u / DREH), halt: klemm((u - DREH) / HALT) };
  };
  const zuWeg = s => s <= 1 ? s * AN : AN + (Math.ceil(s) - 2) * (DREH + HALT) + (s % 1 || 1) * DREH + (s % 1 ? 0 : HALT * .35);
  const rolle = (s, art = 'instant') => scrollTo({ top: zuWeg(s) * vh, behavior: art });

  /* Bilder und Filme erst kurz vorher laden */
  const lade = i => { const p = welten[i] && $('picture', welten[i]), b = p && $('img', p); if (!b || !b.dataset.src) return; const q = $('source', p); q.srcset = q.dataset.srcset; b.src = b.dataset.src; delete b.dataset.src; };
  const film = []; let ladeFilm = false;
  const holeFilm = async i => {
    const u = I.welten[i] && I.welten[i].film; if (!u || film[i] !== undefined || ladeFilm) return; ladeFilm = true; film[i] = null;
    try {
      const v = document.createElement('video'); v.muted = v.playsInline = true; v.preload = 'auto';
      v.src = URL.createObjectURL(await (await fetch(u[hochkant.matches ? 1 : 0])).blob());
      await new Promise((ja, nein) => { v.onloadeddata = ja; v.onerror = nein; }); await v.play().then(() => v.pause()).catch(() => {});
      $('picture', welten[i]).append(v); film[i] = v;
    } catch { /* Standbild bleibt */ }
    ladeFilm = false;
  };

  /* 3D-Bühne: kommt dazu, sobald sie bereit ist. Ohne WebGL übernimmt der flache Flügel. */
  let T = null, dreiD = false;
  const canvas = $('.tuer3d'), fluegel = $('.fluegel');
  const ohne3D = () => { T = null; dreiD = false; document.body.classList.remove('drei-d'); canvas.style.visibility = 'hidden'; };
  const starte3D = () => {
    if (!window.Tuer3D) return;
    try {
      const t = Tuer3D(canvas, { welten: I.welten, farben: { marmor: I.farben.marmor, akzent: I.farben.akzent }, name: I.name }); T = t; window.TUER = t;
      t.bereit.then(() => { dreiD = true; document.body.classList.add('drei-d'); }, ohne3D);
    } catch { ohne3D(); }
  };
  requestAnimationFrame(() => setTimeout(starte3D, 60));   // erst Titel und Standbild zeigen, dann 3D laden

  /* Tür anschieben: waagerecht ziehen dreht sie, beim Loslassen läuft sie mit Schwung nach und bremst */
  let s = 0, halt = 0, griff = null, schwung = null, maus = [0, 0], sm = [0, 0];
  const rasten = x => x < .5 ? 0 : x < 2 ? 2 : Math.round(x);
  buehne.addEventListener('pointerdown', e => { if (e.button || e.target.closest('a,button,.leiste,.karte,.plan')) return; schwung = null; griff = { x: e.clientX, s, v: 0, t: e.timeStamp, lx: e.clientX, zog: false }; });
  addEventListener('pointermove', e => {
    maus = [e.clientX / innerWidth - .5, e.clientY / innerHeight - .5]; if (!griff) return;
    const dx = e.clientX - griff.x; if (!griff.zog && Math.abs(dx) < 8) return;
    if (!griff.zog) { griff.zog = true; buehne.classList.add('schiebt'); }
    const dt = Math.max(1, e.timeStamp - griff.t), proPixel = (hochkant.matches ? 1.25 : .95) / innerWidth;
    griff.v = griff.v * .7 - (e.clientX - griff.lx) * proPixel / dt * 1000 * .3; griff.t = e.timeStamp; griff.lx = e.clientX;
    rolle(klemm(griff.s - dx * proPixel, 0, ENDE));
  }, { passive: true });
  for (const n of ['pointerup', 'pointercancel']) addEventListener(n, () => {
    buehne.classList.remove('schiebt'); if (!griff) return; const g = griff; griff = null; if (!g.zog) return;
    const von = Math.round(g.s), weit = von < 2 || Math.abs(g.v) > 4.5 ? 2 : 1, ziel = klemm(rasten(s + klemm(g.v, -6, 6) * .38), Math.max(0, von - weit), Math.min(ENDE, von + weit)); drehe(ziel === 1 ? 2 : ziel, g.v);
  });
  const drehe = (ziel, v = 0) => { if (ruhig.matches || Math.abs(ziel - s) < .001) return rolle(ziel); schwung = { ziel, x: s, v }; };
  for (const n of ['wheel', 'touchstart', 'keydown']) addEventListener(n, () => schwung = null, { passive: true });

  /* Ruheausschnitt je Welt, die Suite schwenkt zum gewählten Blick */
  const fx = I.welten.map(k => ({ x: k.fx, z: k.fx }));
  const plan = $('.plan'), planTuer = $('.plan g'), planLinks = $$('.plan a'), leiste = $('.leiste');
  const setze = (el, n, w) => { if (el['_' + n] !== w) { el.style.setProperty(n, w); el['_' + n] = w; } };
  let sq = scrollY, vor = 0, aktiv = -2, letzte = '', ruhe = 0;

  const bild = jetzt => {
    requestAnimationFrame(bild); const dt = Math.min(.05, (jetzt - vor) / 1000 || 0); vor = jetzt;
    if (schwung) {                                        // gedämpfte Feder, schwingt nicht über
      const c = schwung; c.v += ((c.ziel - c.x) * 16 - c.v * 8) * dt; c.x = klemm(c.x + c.v * dt, 0, ENDE);
      if (Math.abs(c.ziel - c.x) < .002 && Math.abs(c.v) < .02) { rolle(c.ziel); schwung = null; } else rolle(c.x);
    }
    const hart = griff || schwung; sq += (scrollY - sq) * (hart ? 1 : 1 - Math.exp(-dt * 10)); if (Math.abs(scrollY - sq) < .3) sq = scrollY;
    ({ s, halt } = vonWeg(klemm(sq / vh, 0, LAENGE)));
    const sichtbar = sq < (LAENGE + 1) * vh; document.body.classList.toggle('auf-papier', sq > LAENGE * vh + vh - 70); if (T) T.halt(!sichtbar); if (!sichtbar) return;
    sm[0] += (maus[0] - sm[0]) * .06; sm[1] += (maus[1] - sm[1]) * .06; fx.forEach(f => f.x += (f.z - f.x) * .07);
    const stand = `${s.toFixed(4)}|${halt.toFixed(4)}|${sm[0].toFixed(3)},${sm[1].toFixed(3)}|${fx.map(f => f.x.toFixed(3))}|${dreiD}|${vh}|${film.map(v => v ? 1 : 0)}`;
    if (stand === letzte && s > .001) { if (++ruhe > 60) return; } else { letzte = stand; ruhe = 0; }

    const an = klemm(s), dreh = Math.max(0, s - 1), hin = Math.round(dreh) - 1, r = dreh % 1;
    document.body.classList.toggle('im-fach', an > .35 && hin < 0);
    if (hin !== aktiv) { aktiv = hin; document.body.dataset.welt = hin < 0 ? 'strasse' : I.welten[hin].id; planLinks.forEach((a, i) => i === hin ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')); }
    [hin, hin + 1, hin - 1].forEach(lade); [hin, hin + 1].forEach(holeFilm);
    const f = fx[Math.max(0, hin)], steht = r < .0005 && dreh > .5;
    if (T) T.setze({ an: sanft(an), dreh, fx: f.x, maus: sm, zeit: jetzt / 1000 });
    canvas.style.visibility = dreiD && !(steht && film[hin]) ? 'visible' : 'hidden';
    fluegel.style.visibility = !dreiD && r > .001 && dreh > 0 ? 'visible' : 'hidden';

    /* Flacher Flügel: teilt das Bild zwischen alter und neuer Welt */
    const kante = 104 - r * 112; if (!dreiD) fluegel.style.transform = `translateX(${kante}vw) scaleX(${1 - Math.abs(r - .5) * .7})`;
    fassade.classList.toggle('da', dreh < 1); if (!dreiD) $('picture', fassade).style.transform = `scale(${1 + sanft(an) * 1.1})`;
    fassade.style.clipPath = !dreiD && dreh > 0 ? `inset(0 ${100 - kante}% 0 0)` : 'none';
    const t0 = $('.titel'); setze(t0, '--sicht', klemm(1 - an * 2.4).toFixed(3)); t0.style.transform = `scale(${1 + an * .5})`;
    welten.forEach((w, i) => {
      const d = dreh - 1 - i, da = Math.abs(d) < 1; w.classList.toggle('da', da); w.inert = Math.abs(d) > .25; if (!da) return;
      if (!dreiD) w.style.clipPath = d < 0 ? `inset(0 0 0 ${klemm(104 - (1 + d) * 112, 0, 100)}%)` : d > 0 ? `inset(0 ${klemm(100 - (104 - d * 112), 0, 100)}% 0 0)` : 'none'; else w.style.clipPath = 'none';
      setze(w, '--sicht', klemm(1 - Math.abs(d) * 3.4).toFixed(3)); setze(w, '--schub', `${(-d * 14).toFixed(2)}vw`);
      const pos = `${(fx[i].x * 100).toFixed(2)}% 50%`; if (w._pos !== pos) { w._pos = pos; $$('img,video', w).forEach(b => b.style.objectPosition = pos); }
      const v = film[i]; if (v && !v.seeking && v.readyState > 1) { const soll = (d === 0 ? halt : d > 0 ? 1 : 0) * (v.duration - .05); if (Math.abs(soll - v.currentTime) > .02) v.currentTime = soll; }
    });
    planTuer.setAttribute('transform', `rotate(${(45 - (an * 20 + dreh * 90) - (s < .001 ? jetzt / 90 % 360 : 0)).toFixed(2)})`); plan.classList.toggle('vor-der-tuer', dreh < .5);
    const l = klemm(1 - Math.abs(dreh - 4) * 3); setze(leiste, '--da', l.toFixed(3)); leiste.style.visibility = l < .02 ? 'hidden' : 'visible'; leiste.inert = l < .5;
  };
  new ResizeObserver(messen).observe(buehne); messen();

  /* Sprungziele */
  const menue = $('.menue'); $('.menue-knopf').onclick = () => menue.showModal(); $('.menue-zu').onclick = () => menue.close();
  const springe = (id, sofort) => {
    if (id === 'buchen') { schwung = null; scrollTo({ top: $('#buchen').offsetTop, behavior: 'instant' }); sq = scrollY; return true; }
    const i = I.welten.findIndex(w => w.id === id), ziel = id === 'strasse' ? 0 : i + 2; if (id !== 'strasse' && i < 0) return false;
    if (sofort || document.body.classList.contains('auf-papier')) { rolle(ziel); sq = scrollY; } else drehe(ziel); return true;
  };
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { if (menue.open) menue.close(); if (springe(a.hash.slice(1))) { e.preventDefault(); history.replaceState(null, '', a.hash); } }));
  $('.plan svg').addEventListener('click', () => drehe(s < 1.5 ? 2 : Math.min(ENDE, Math.round(s) + 1)));
  if (location.hash) { history.scrollRestoration = 'manual'; const hin = () => { messen(); springe(location.hash.slice(1), true); }; hin(); addEventListener('load', () => requestAnimationFrame(hin), { once: true }); }

  /* Entscheidungen laufen als WAHL bis in die Buchung mit */
  const wahl = window.WAHL = { zimmer: I.zimmer[1], tisch: null, saal: null, fest: false };
  const druecke = (gruppe, wert) => $$('button', gruppe).forEach(b => b.setAttribute('aria-pressed', b.value === String(wert)));
  const melden = () => { $('.mit').innerHTML = [wahl.fest && wahl.zimmer.name, wahl.tisch && `Tisch um ${wahl.tisch}`, wahl.saal && `Ballsaal für ${wahl.saal}`].filter(Boolean).map(t => `<span>${t}</span>`).join(''); dispatchEvent(new CustomEvent('wahl')); };
  const suite = $('#suite'), saal = $('#ballsaal');
  const zeigeZimmer = z => { wahl.zimmer = z; druecke($('.wahl', suite), z.id); $('.masse', suite).innerHTML = `<span>${z.name}</span><span>${z.qm} m²</span><span>Bett ${z.bett}</span>`; $('.z-text').textContent = z.text; fx[3].z = z.fx; };
  window.ZIMMER = id => { wahl.fest = true; zeigeZimmer(I.zimmer.find(z => z.id === id)); melden(); };
  $$('.zimmer button').forEach(b => b.onclick = () => ZIMMER(b.value)); zeigeZimmer(wahl.zimmer);
  const ausLink = new URLSearchParams(location.search).get('zimmer'); if (I.zimmer.some(z => z.id === ausLink)) addEventListener('load', () => ZIMMER(ausLink), { once: true });
  $$('.tische button').forEach(b => b.onclick = () => { wahl.tisch = wahl.tisch === b.value ? null : b.value; druecke($('.tische'), wahl.tisch); melden(); });
  const zeigeSaal = o => { druecke($('.wahl', saal), wahl.saal); $('.masse', saal).innerHTML = `<span>${o.art}</span>`; $('.s-text').textContent = o.text; dispatchEvent(new CustomEvent('saal', { detail: o })); };
  $$('.saal button').forEach(b => b.onclick = () => { wahl.saal = +b.value; zeigeSaal(I.saal.find(o => o.gaeste === wahl.saal)); melden(); }); zeigeSaal(I.saal[1]);

  /* Ballsaal umstellen: Das Modell lädt beim ersten Annähern, nach der Wahl löst es das Foto ab */
  let modell = null, holt = false; const saalCanvas = $('.saal3d', saal);
  const saalLaden = () => { if (holt) return; holt = true; const j = document.createElement('script'); j.src = I.saal3d; delete window.__THREE__; j.onload = () => { try { const m = Saal3D(saalCanvas, { handy: innerWidth <= 900 }); m.bereit.then(() => { modell = m; if (wahl.saal) m.stelle(wahl.saal); saalZeigen(); }); } catch { saalCanvas.remove(); } }; document.head.append(j); };
  const saalZeigen = () => { if (!modell) return; const hier = document.body.dataset.welt === 'ballsaal'; saal.classList.toggle('umgestellt', !!wahl.saal); modell.zeige(hier && !!wahl.saal); };
  addEventListener('saal', () => { saalLaden(); if (modell) { modell.zeige(true); modell.stelle(wahl.saal); } saalZeigen(); });
  addEventListener('resize', () => modell && modell.messen()); addEventListener('pointermove', () => modell && wahl.saal && modell.maus(maus), { passive: true });
  new MutationObserver(() => { const w = document.body.dataset.welt; if (w === 'suite' || w === 'ballsaal') saalLaden(); saalZeigen(); }).observe(document.body, { attributes: true, attributeFilter: ['data-welt'] });
  requestAnimationFrame(bild);
})();

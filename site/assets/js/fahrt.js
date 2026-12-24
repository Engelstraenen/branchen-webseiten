/* Fahrt: Scrollweg → Stellung der Kabine. An jeder Etage hält sie, dazwischen fährt sie. */
(() => {
  const I = JSON.parse(document.getElementById('inhalt').textContent), $ = (s, w = document) => w.querySelector(s), $$ = (s, w = document) => [...w.querySelectorAll(s)];
  const klemm = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sanft = x => x * x * x * (x * (x * 6 - 15) + 10), euro = n => n.toLocaleString('de-DE') + ' €';
  const schacht = $('.schacht'), kabine = $('.kabine'), et = $$('.etage'), N = et.length; let SCHRITT = 9;
  /* 3D nur mit echter Grafikkarte, sonst läuft die flache Fassung */
  const skript = document.currentScript.src, kann3d = !/[?&]flach\b/.test(location.search) && 'DecompressionStream' in window && (() => { try { const g = document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: true }); if (!g) return false; const i = g.getExtension('WEBGL_debug_renderer_info'), n = String(g.getParameter(i ? i.UNMASKED_RENDERER_WEBGL : g.RENDERER)); g.getExtension('WEBGL_lose_context')?.loseContext(); return !/swiftshader|llvmpipe|software|basic render/i.test(n); } catch { return false; } })();
  if (kann3d) document.documentElement.classList.add('mit-3d'); const HALT = kann3d ? .44 : .56; schacht.dataset.halt = HALT; let raum = null, fertig = null;
  const wahl = window.WAHL = { zimmer: I.zimmer[1], tisch: null, pool: null, fest: false };
  const melden = () => { $('.mit').innerHTML = [wahl.fest && wahl.zimmer.name, wahl.tisch && `Tisch ${wahl.tisch}`, wahl.pool && `Dach ${wahl.pool}`].filter(Boolean).map(t => `<span>${t}</span>`).join(''); dispatchEvent(new CustomEvent('wahl')); };
  const hoch = matchMedia('(max-aspect-ratio:3/4)'), ruhig = matchMedia('(prefers-reduced-motion:reduce)');

  /* Bilder und Filme erst kurz vor der Etage */
  const lade = i => { const p = et[i] && $('picture', et[i]), b = p && $('img', p); if (!b || !b.dataset.src) return; const s = $('source', p); s.srcset = s.dataset.srcset; b.src = b.dataset.src; delete b.dataset.src; };
  let ladeFilm = false; const film = [];
  const holeFilm = async i => {
    const k = I.etagen[i], u = k && I.filme[k.img]; if (!u || film[i] !== undefined || ladeFilm) return; ladeFilm = true; film[i] = null;
    try { const v = document.createElement('video'); v.muted = v.playsInline = true; v.setAttribute('playsinline', ''); v.preload = 'auto'; v.src = URL.createObjectURL(await (await fetch(u[hoch.matches ? 1 : 0])).blob());
      await new Promise((j, n) => { v.onloadeddata = j; v.onerror = n; }); await v.play().then(() => v.pause()).catch(() => {}); $('picture', et[i]).append(v); film[i] = v; } catch { /* Bild bleibt */ }
    ladeFilm = false;
  };

  /* Scrollweg ↔ Stellung */
  let L = 1, vh = 1;
  const messen = () => { vh = kabine.clientHeight; L = (schacht.offsetHeight - vh) / (N - 1 + HALT); };
  const stellung = y => { const q = klemm(y / L, 0, N - 1 + HALT), i = Math.min(N - 1, Math.floor(q)); return i + (i < N - 1 ? sanft(klemm((q - i - HALT) / (1 - HALT))) : 0); };
  const ruecken = p => { const i = Math.floor(p), r = p - i; if (r < .002) return (i + (i ? HALT * (i === N - 1 ? .75 : .4) : 0)) * L; let a = 0, b = 1; for (let n = 0; n < 18; n++) { const m = (a + b) / 2; sanft(m) < r ? a = m : b = m; } return (i + HALT + a * (1 - HALT)) * L; };

  /* Umsehen: ziehen oder wischen schwenkt das Bild */
  const blick = I.etagen.map(k => ({ x: k.fx, z: k.fx })); let zieht = null, maus = [0, 0], sm = [0, 0], aktiv = -1;
  kabine.addEventListener('pointerdown', e => { if (e.target.closest('.anzeige,.bedien,a,button')) return; zieht = [e.clientX, blick[aktiv].z]; });
  addEventListener('pointermove', e => { maus = [e.clientX / innerWidth - .5, e.clientY / innerHeight - .5]; if (zieht) blick[aktiv].z = klemm(zieht[1] - (e.clientX - zieht[0]) / innerWidth * (hoch.matches ? .55 : .9)); }, { passive: true });
  for (const n of ['pointerup', 'pointercancel']) addEventListener(n, () => zieht = null);

  /* Anzeige: antippen oder drehen */
  const anzeige = $('.anzeige'), ziffern = $$('a', anzeige); let dreht = false;
  const leiste = $('.leiste'), skala = () => { SCHRITT = innerHeight <= 560 ? 5 : innerWidth <= 900 ? 16 : 9; ziffern.forEach((z, i) => z.style.setProperty('--a', `${(i - 2.5) * SCHRITT}deg`)); }; skala(); addEventListener('resize', skala);
  const fahre = (p, art) => scrollTo({ top: ruecken(p), behavior: art || (ruhig.matches ? 'auto' : 'smooth') });
  const vonWinkel = e => { const r = anzeige.getBoundingClientRect(), w = Math.atan2(e.clientX - (r.left + r.width / 2), (r.top + r.height / 2) - e.clientY) * 180 / Math.PI; return klemm(w / SCHRITT + 2.5, 0, 5) + 1; };
  let start = 0, bewegt = false;
  anzeige.addEventListener('pointerdown', e => { dreht = true; bewegt = false; start = e.clientX; });
  addEventListener('pointermove', e => { if (!dreht) return; if (!bewegt && Math.abs(e.clientX - start) < 6) return; if (!bewegt) { bewegt = true; try { anzeige.setPointerCapture(e.pointerId); } catch {} } scrollTo({ top: ruecken(vonWinkel(e)), behavior: 'instant' }); });
  for (const n of ['pointerup', 'pointercancel']) addEventListener(n, e => { if (dreht && bewegt) fahre(Math.round(vonWinkel(e))); dreht = false; });
  anzeige.addEventListener('dragstart', e => e.preventDefault());
  anzeige.addEventListener('click', e => { if (bewegt) { e.preventDefault(); e.stopPropagation(); bewegt = false; } }, true);

  let sy = scrollY, vor = 0, reflex = 0, letzte = '', ruhe = 0;
  const setze = (el, n, w) => { if (el['_' + n] !== w) { el.style.setProperty(n, w); el['_' + n] = w; } };
  const bild = jetzt => {
    requestAnimationFrame(bild); const dt = Math.min(.05, (jetzt - vor) / 1000 || 0); vor = jetzt;
    sy += (scrollY - sy) * (1 - Math.exp(-dt * (dreht ? 22 : 9))); if (Math.abs(scrollY - sy) < .3) sy = scrollY;
    const bewegung = `${raum ? 1 : 0}|${sy.toFixed(1)}|${maus}|${vh}|${film.map(v => v ? 1 : 0)}|${blick.map(b => b.z)}`; if (bewegung !== letzte) { letzte = bewegung; ruhe = 0; } else if (++ruhe > 90) return;
    const p = stellung(sy), q = klemm(sy / L, 0, N - 1 + HALT), hin = Math.round(p); document.body.classList.toggle('auf-papier', $('#buchen').getBoundingClientRect().top < 60);
    if (hin !== aktiv) { aktiv = hin; zieht = null; document.body.dataset.etage = I.etagen[hin].id; ziffern.forEach((z, i) => i + 1 === hin ? z.setAttribute('aria-current', 'true') : z.removeAttribute('aria-current')); }
    [hin, hin + 1, hin - 1, hin + 2].forEach(lade); [hin, hin + 1, hin - 1].forEach(holeFilm);
    sm[0] += (maus[0] - sm[0]) * .06; sm[1] += (maus[1] - sm[1]) * .06; reflex += ((p % 1 ? Math.sin(p * Math.PI * 2) * 60 : 0) + sm[0] * 40 - reflex) * .1;
    const u = klemm((q - Math.floor(q) - HALT) / (1 - HALT)); if (fertig && !raum && !u) { raum = window.HAUS = fertig; document.documentElement.classList.add('raum'); }   // nur an einem Halt umschalten, dort sind beide Fassungen gleich
    const blende = klemm((u - .3) / .4), still = ruhig.matches, h = raum && (still ? (q < 1 ? { ...raum.zeichne(0), fotos: {}, opak: 1 - blende } : { opak: 0, fotos: {} }) : raum.zeichne(q, sm));
    if (h) { const w = haus.style; w.opacity = h.opak.toFixed(3); w.visibility = h.opak > 0 ? 'visible' : 'hidden'; }
    et.forEach((s, i) => {
      const d = p - i, tuer = i === N - 1, da = Math.abs(d) < 1; s.classList.toggle('da', da); s.inert = Math.abs(d) > .3; if (!da) { $('.wort', s).style.visibility = $('.bild', s).style.visibility = 'hidden'; return; }
      const w = $('.wort', s); let y = d * 1.24, sicht = klemm(1 - Math.abs(d) * 3.2);
      if (h || still) {                                       // Foto hinter dem Portal des 3D-Hauses, bei ruhiger Fassung nur überblenden
        const b = $('.bild', s), f = still ? { css: 'none', clip: 'none', a: i > Math.floor(q) ? blende : 1 } : h.fotos[i]; y = 0; s.style.transform = s.style.clipPath = 'none'; s.style.opacity = 1; b.style.visibility = f && f.a > 0 ? 'inherit' : 'hidden';
        if (f) { b.style.transform = u || !i ? f.css : 'none'; b.style.clipPath = u ? f.clip : 'none'; b.style.opacity = f.a; }
        if (h && !still) sicht = klemm(1 - (i === Math.floor(q) ? u : 1 - u) / (i ? .17 : .3));   // Text erst, wenn das Foto fast das Bild füllt
      } else if (i < 2 && p < 1) {                                   // Lichtoval → Boden der Halle
        if (!i) { s.style.transform = `scale(${1 + p * p * 2.4})`; s.style.opacity = 1; }
        else { const r = 19 * (1 + p * p * 2.4) + p ** 3 * 60, o = klemm(p * 4); s.style.transform = 'none'; s.style.clipPath = `ellipse(${r}% ${r}% at 50% ${21 + p * 29}%)`; s.style.opacity = o; sicht = klemm((p - .8) * 5); }
      } else { s.style.clipPath = 'none'; s.style.opacity = 1; s.style.transform = `translate3d(0,${(y * 100).toFixed(3)}%,0)`; }
      if (!h && !still) $('.bild', s).style.visibility = 'inherit';
      if (tuer) { const auf = still ? 1 : sanft(klemm((q - i) / .3)); $('.links', s).style.transform = `translateX(${-auf * 101}%)`; $('.rechts', s).style.transform = `translateX(${auf * 101}%)`; sicht = Math.min(still ? sicht : 1, klemm(auf * 3 - 2)); }
      setze(w, '--sicht', sicht.toFixed(3)); w.style.visibility = sicht < .02 ? 'hidden' : 'visible';
      const b = blick[i]; b.x += (b.z - b.x) * .08; const v = film[i], halt = klemm((q - i) / HALT), nah = 1 + (v ? 0 : halt * .05);
      $('picture', s).style.transform = `translate3d(${-sm[0] * 1.6}%,${-y * 9 - sm[1] * 1.6}%,0) scale(${nah})`;
      const pos = `${(b.x * 100).toFixed(2)}% 50%`; if (s._pos !== pos) { $('img', s).style.objectPosition = pos; if (v) v.style.objectPosition = pos; s._pos = pos; }
      if (v && !v.seeking && v.readyState > 1) { const soll = halt * (v.duration - .05); if (Math.abs(soll - v.currentTime) > .02) v.currentTime = soll; kabine.dataset.film = `${i} ${v.currentTime.toFixed(2)}`; }
    });
    const mobil = innerWidth <= 900, raus = klemm((p - 6) * 2.2), rein = mobil ? 1 : klemm((p - .55) * 2.4);
    const da = raum && !ruhig.matches ? klemm(1 - (q >= 6 && q < 7 ? u : q >= 5 && q < 6 ? 1 - u : 1) / .2) : klemm(1 - Math.abs(p - 6) * 3), hub = innerWidth > 900 && innerHeight > 560 ? leiste.offsetHeight * da : 0; setze(leiste, '--da', da.toFixed(3)); leiste.style.visibility = da < .02 ? 'hidden' : 'visible'; leiste.inert = da < .5;
    anzeige.style.opacity = innerHeight <= 560 && da > .3 ? 0 : 1; setze(anzeige, '--versenkt', `calc(${((1 - sanft(rein) + raus) * 40).toFixed(2)}% - ${hub.toFixed(1)}px)`); setze(anzeige, '--w', `${((klemm(p - 1, 0, 5) - 2.5) * SCHRITT + (p % 1 > .02 && p % 1 < .98 ? Math.sin(jetzt / 45) * .22 : 0)).toFixed(2)}deg`); setze(anzeige, '--lx', `${(42 + sm[0] * 46).toFixed(1)}%`); anzeige.inert = raus > .5 || rein < .5;
    const g = $('.glas'); setze(g, '--glas', (klemm((p - .6) * 3) * klemm((7 - p) * 3)).toFixed(2)); setze(g, '--reflex', `${reflex.toFixed(1)}px`);
  };
  new ResizeObserver(messen).observe(schacht); messen();

  /* 3D-Haus erst nach Titel und Startbild holen; einblenden, wenn das erste Bild fertig gezeichnet ist */
  const haus = $('.haus'), flach = () => { raum = fertig = null; document.documentElement.classList.remove('raum'); letzte = ''; et.forEach(s => { $('.bild', s).removeAttribute('style'); }); };
  const baue = async () => { try {
    const v = skript.includes('?') ? skript.slice(skript.indexOf('?')) : '', { haus: bau } = await import(new URL('haus.js' + v, skript)), NR = I.etagen.map(k => k.nr === 'Dach' ? 13 : +k.nr || 0);
    const h = await bau($('canvas', haus), { etagen: NR, halt: HALT, basis: { u: new URL('../3d/', skript), v } }); h.zeichne(ruhig.matches ? 0 : klemm(sy / L, 0, N - 1 + HALT)); await new Promise(f => requestAnimationFrame(() => setTimeout(f, 60)));
    fertig = h; letzte = ''; } catch (f) { console.info('3D aus:', f.message); haus.remove(); } };
  addEventListener('haus-weg', flach); if (kann3d) { const los = () => setTimeout(baue, 250); document.readyState === 'complete' ? los() : addEventListener('load', los, { once: true }); }

  /* Sprungziele */
  const menue = $('.menue'); $('.menue-knopf').onclick = () => menue.showModal(); $('.menue-zu').onclick = () => menue.close();
  const springe = (id, sofort) => { if (id === 'buchen') { scrollTo({ top: $('#buchen').offsetTop, behavior: 'instant' }); return true; } const i = et.findIndex(s => s.id === id); if (i < 0) return false; fahre(i, sofort || Math.abs(ruecken(i) - scrollY) > L * 6 ? 'instant' : 0); return true; };
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { menue.open && menue.close(); if (springe(a.hash.slice(1))) { e.preventDefault(); history.replaceState(null, '', a.hash); } }));
  if (location.hash) { history.scrollRestoration = 'manual'; const hin = () => { messen(); springe(location.hash.slice(1), true); sy = scrollY; }; hin(); addEventListener('load', () => requestAnimationFrame(hin), { once: true }); }

  /* Wahl des Gastes */
  const zi = $('#zimmer'), zeige = z => { wahl.zimmer = z; $$('.wahl button', zi).forEach(b => b.setAttribute('aria-pressed', b.value === z.id)); if (z.etage !== 6) return; $('h3', zi).textContent = z.name; $('.masse', zi).innerHTML = `<span>${z.qm} m²</span><span>Bett ${z.bett}</span><span>ab ${euro(Math.round(z.preis * Math.min(...I.saison) / 5) * 5)}</span>`; $('.z-text', zi).textContent = z.text; blick[4].z = z.pan; };
  window.ZIMMER = id => { wahl.fest = true; zeige(I.zimmer.find(z => z.id === id)); melden(); };
  $$('.wahl button', zi).forEach(b => b.onclick = () => ZIMMER(b.value)); zeige(wahl.zimmer);
  $('.royal-preis').textContent = 'ab ' + euro(Math.round(I.zimmer[3].preis * Math.min(...I.saison) / 5) * 5); $('#royal-nehmen').onclick = () => { ZIMMER('royal'); springe('buchen'); };
  $$('.zeiten button').forEach(b => b.onclick = () => { wahl.tisch = wahl.tisch === b.value ? null : b.value; $$('.zeiten button').forEach(x => x.setAttribute('aria-pressed', x.value === wahl.tisch)); melden(); });

  /* Dach: Sonnenuntergang am 51. Breitengrad, berechnet für heute */
  const tag = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 864e5), dek = -.4092 * Math.cos(2 * Math.PI / 365 * (tag + 10)), br = 51 * Math.PI / 180;
  const B = 2 * Math.PI * (tag - 81) / 364, glei = (9.87 * Math.sin(2 * B) - 7.53 * Math.cos(B) - 1.5 * Math.sin(B)) / 60;
  const halb = Math.acos((Math.sin(-.01454) - Math.sin(br) * Math.sin(dek)) / (Math.cos(br) * Math.cos(dek))) * 12 / Math.PI, sommer = -new Date().getTimezoneOffset() / 60 > 1 ? 1 : 0;
  const unter = 12 + (15 - 13.7) / 15 - glei + halb + sommer, uhr = h => `${Math.floor(h + 1e-6)}:${String(Math.round((h % 1) * 60) % 60).padStart(2, '0')}`;
  /* Verlässt die Bühne oben das Bild, blendet der Dachtext aus, bevor er das Logo erreicht */
  { const s = $('.schacht'), w = $('#dach .wort'); addEventListener('scroll', () => { const weg = scrollY - (s.offsetTop + s.offsetHeight - innerHeight), m = weg > 1 ? `linear-gradient(180deg, transparent ${Math.round(weg) + 74}px, #000 ${Math.round(weg) + 124}px)` : ''; if (w.style.maskImage !== m) w.style.maskImage = m; }, { passive: true }); }
  const st = $('#stunde'), dach = $('#dach'), licht = () => {
    const h = +st.value, d = h - unter; $('.uhr').textContent = uhr(h); st.setAttribute('aria-valuetext', `${uhr(h)} Uhr`); wahl._pool = uhr(h);
    $('.sonne-text').textContent = d < -.5 ? `Sonnenuntergang heute um ${uhr(unter)}, ${uhr(-d)} Stunden vorher` : d <= .5 ? 'Die Sonne geht gerade unter.' : 'Es ist dunkel, das Becken ist beleuchtet.';
    const nacht = klemm(d / 1.6), hell = klemm(-d / 4); dach.style.setProperty('--licht', nacht ? '18 28 66' : '196 220 255'); dach.style.setProperty('--art', nacht ? 'multiply' : 'soft-light'); dach.style.setProperty('--staerke', (nacht ? nacht * .8 : hell * .75).toFixed(2)); };
  st.value = klemm(Math.round(unter * 2) / 2, 7, 22); st.oninput = licht; licht();
  $('#pool').onclick = e => { wahl.pool = wahl.pool === wahl._pool ? null : wahl._pool; e.target.textContent = wahl.pool ? `${wahl.pool} ist vorgemerkt` : 'Diese Zeit vormerken'; melden(); };
  /* Auswahl aus den Unterseiten: ?zimmer=…&tisch=…&pool=… */
  const q = new URLSearchParams(location.search), ausLink = () => { if (I.zimmer.some(z => z.id === q.get('zimmer'))) ZIMMER(q.get('zimmer')); if (I.tische.includes(q.get('tisch'))) $(`.zeiten button[value="${q.get('tisch')}"]`).click(); if (+q.get('pool') >= 7 && +q.get('pool') <= 22) { st.value = q.get('pool'); st.dispatchEvent(new Event('input')); $('#pool').click(); } }; addEventListener('load', ausLink, { once: true });

  const sb = $$('.stimmen blockquote'); let n = 0; sb[0].classList.add('an'); setInterval(() => { sb[n].classList.remove('an'); sb[n].setAttribute('aria-hidden', 'true'); n = (n + 1) % sb.length; sb[n].classList.add('an'); sb[n].removeAttribute('aria-hidden'); }, 6500);
  requestAnimationFrame(bild);
})();

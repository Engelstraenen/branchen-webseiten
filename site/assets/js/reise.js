/* Reise: Scrollweg → Kapitel, Übergänge, Navigation, Wahl des Gastes. */
(() => {
  const I = JSON.parse(document.getElementById('inhalt').textContent);
  const $ = (s, w = document) => w.querySelector(s), $$ = (s, w = document) => [...w.querySelectorAll(s)];
  const euro = n => n.toLocaleString('de-DE') + ' €', klemm = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const kaps = $$('.kap'), innen = kaps.map(k => $('.kap-innen', k)), papier = $('#buchen');
  const wahl = window.WAHL = { suite: I.suiten[1], stunde: null, spa: null, platz: null, monat: null };
  const melden = () => {
    $('.mit').innerHTML = [wahl.fest && wahl.suite.terrasse, wahl.spa && `Höhle ${wahl.spa} Uhr`, wahl.platz && `Tafel, Platz ${wahl.platz}`].filter(Boolean).map(t => `<span>${t}</span>`).join('');
    dispatchEvent(new CustomEvent('wahl'));
  };

  /* Bilder: Textur je Kapitel, erst das aktuelle und die Nachbarn */
  const hoch = matchMedia('(max-aspect-ratio: 3/4)');
  const buehne = $('.buehne'), wasser = new Wasser($('canvas', buehne));
  const szenen = I.kapitel.map(k => ({ k, tex: null, s: 16 / 9, laedt: false }));
  const holen = i => {
    const z = szenen[i]; if (!z || z.laedt || !wasser.gl) return; z.laedt = true;
    const b = new Image(); b.decoding = 'async';
    b.onload = () => { z.tex = wasser.laden(b); z.s = b.naturalWidth / b.naturalHeight; if (!i) document.documentElement.classList.add('gl'); };
    b.src = I.bilder[z.k.img][hoch.matches ? 1 : 0];
  };
  holen(0);

  /* Filme: ganz vorladen (Blob), einer nach dem anderen, dann per Scrollweg spulen */
  let ladeFilm = false;
  const holeFilm = async i => {
    const z = szenen[i], url = z && I.filme[z.k.img] && I.filme[z.k.img][hoch.matches ? 1 : 0];
    if (!url || z.filmDa || ladeFilm || !z.tex) return; ladeFilm = z.filmDa = true;
    try {
      const v = document.createElement('video'); v.muted = v.playsInline = true; v.setAttribute('playsinline', ''); v.preload = 'auto';
      v.src = URL.createObjectURL(await (await fetch(url)).blob());
      await new Promise((ja, nein) => { v.onloadeddata = ja; v.onerror = nein; });
      await v.play().then(() => v.pause()).catch(() => {}); z.film = v; z.soll = -1;
    } catch { /* ohne Film bleibt das Bild mit bewegtem Wasser */ }
    ladeFilm = false;
  };
  const spule = (z, p) => {
    const v = z.film; if (!v) return; const soll = Math.min(v.duration - .05, p * v.duration);
    if (!v.seeking && v.readyState >= 2) { if (z.ist !== v.currentTime) { z.s = v.videoWidth / v.videoHeight; wasser.frisch(z); z.ist = v.currentTime; buehne.dataset.film = `${z.k.id} ${z.ist.toFixed(2)}`; } if (Math.abs(soll - v.currentTime) > .02) v.currentTime = soll; }
  };

  /* Jedes Kapitel ist ein gerechneter Raum, Halle und Suite zusammen einer. Bis er da ist und ohne WebGL 2 steht das Standbild. */
  const HALLE = I.kapitel.findIndex(k => k.id === 'halle'), SUITE = HALLE + 1, version = new URL(document.currentScript.src).search, ruhig = matchMedia('(prefers-reduced-motion: reduce)');
  let raum = null, raumLaedt = false, raumAn = false;
  const raumSzenen = I.kapitel.map((k, i) => ({ k: { ...k, fx: .5 }, tex: null, s: 1, raum: true, neu: 1, platz: i === HALLE || i === SUITE ? 0 : i % 2 === (HALLE + 1) % 2 ? 1 : 0 }));
  I.kapitel.forEach((k, i) => { if (i !== HALLE && i !== SUITE) raumSzenen[i].platz = i < HALLE ? (HALLE - i) % 2 : (i - SUITE) % 2; }); // Nachbarn zeichnen nie ins selbe Bild
  const holeRaum = async () => {
    if (raumLaedt || !wasser.gl || !wasser.gl.bindVertexArray) return; raumLaedt = true;
    try {
      await new Promise((ja, nein) => { const s = document.createElement('script'); s.src = 'assets/js/raum.js' + version; s.onload = ja; s.onerror = () => nein(new Error('raum.js fehlt')); document.head.append(s); });
      const r = new Raum3D(wasser.gl, wasser.cv, { basis: 'assets/raum/', version, klein: Math.min(innerWidth, innerHeight) < 600, ruhig: ruhig.matches, nach: () => wasser.zurueck() }); r.suite = wahl.suite.id; r.hole(raumName(Math.max(0, aktiv))).catch(() => {}); // Kapitel und Grundstoffe gleichzeitig laden
     
      r.groesse(innerWidth, wasser.cv.clientHeight, devicePixelRatio || 1); wasser.zurueck(); await r.start(); wasser.zurueck(); raum = r; if (r.suite !== wahl.suite.id) r.setzeSuite(wahl.suite.id);
    } catch (e) { console.warn('Raum bleibt Bild:', e.message); wasser.zurueck(); }
  };
  const raumName = i => i === HALLE ? 'halle' : i === SUITE ? wahl.suite.id : (I.kapitel[i] || {}).id;
  /* Räume der Nachbarn vorladen, ferne freigeben */
  let raumStand = -1;
  const raeumeOrdnen = async a => {
    if (!raum || raumStand === a) return; raumStand = a; const nah = [a, a + 1, a - 1, a + 2].filter(i => I.kapitel[i]);
    raum.nur([...nah.map(raumName), ...(nah.includes(SUITE) ? ['t2', 't5', 't8'] : [])]);
    for (const i of nah) { if (raumStand !== a) return; try { await raum.hole(raumName(i)); await new Promise(j => setTimeout(j, 60)); } catch { /* Standbild bleibt */ } }
  };
  /* Scrollweg → Weg der Kamera: 0 Halle, 3 Suite, 6 Höhle */
  const raumWeg = () => { const l = tops[SUITE] - tops[HALLE], m = tops[SUITE + 1] - tops[SUITE], d = sy - tops[HALLE]; return d < 0 ? d / vh : d < l ? d / l * 3 : 3 + (d - l) / m * 3; };
  /* Ein Kapitel bewegt sich vom ersten sichtbaren Moment bis zum letzten */
  const kapWeg = i => klemm(i ? (sy - tops[i] + vh) / (tops[i + 1] - tops[i] + vh) : sy / tops[1]);

  /* Zeiger und Finger bewegen das Wasser */
  const zeiger = [.5, .5], ziel = [.5, .5]; let vorher = null;
  const spur = (e, kraft) => {
    const x = e.clientX / innerWidth, y = e.clientY / innerHeight; ziel[0] = x; ziel[1] = y;
    if (raumAn) { const n = vorher && !kraft ? Math.min(6, Math.ceil(Math.hypot(x - vorher[0], y - vorher[1]) * 40)) : 1; for (let i = 1; i <= n; i++) { const f = i / n, o = vorher || [x, y]; raum.tippen(o[0] + (x - o[0]) * f, o[1] + (y - o[1]) * f, kraft ? .85 : .16, kraft ? .20 : .13); } }
    if (vorher && !kraft) { const w = Math.hypot(x - vorher[0], y - vorher[1]), n = Math.min(8, Math.ceil(w * 60)); for (let i = 1; i <= n; i++) wasser.gl && wasser.tropfen(vorher[0] + (x - vorher[0]) * i / n, vorher[1] + (y - vorher[1]) * i / n, .16, 1.6); }
    if (kraft && wasser.gl) wasser.tropfen(x, y, kraft, 3.4); vorher = [x, y];
  };
  addEventListener('pointermove', e => spur(e), { passive: true });
  addEventListener('pointerdown', e => { vorher = null; spur(e, 2.4); }, { passive: true });
  addEventListener('touchmove', e => { const t = e.touches[0]; spur(t); }, { passive: true });

  /* Zustand aus dem Scrollweg */
  let tops = [], vh = innerHeight, aktiv = -1, warm = 0, warmZiel = 0, sy = scrollY;
  const messen = () => { vh = innerHeight; tops = kaps.map(k => k.offsetTop); tops.push(papier.offsetTop); if (wasser.gl) { wasser.messen(); if (raum) raum.groesse(innerWidth, wasser.cv.clientHeight, devicePixelRatio || 1); } };
  const lauf = $('.lauf'), punkte = $$('.lauf a'), fluss = $('.fluss');
  const weg = () => {
    const r = punkte.map((p, i) => [i % 2 ? 28.5 : 15.5, p.offsetTop + p.offsetHeight / 2]);
    let d = `M${r[0]}`; for (let i = 1; i < r.length; i++) { const m = (r[i - 1][1] + r[i][1]) / 2; d += `C${r[i - 1][0]} ${m} ${r[i][0]} ${m} ${r[i]}`; }
    $$('path', lauf).forEach(p => p.setAttribute('d', d)); fluss.style.strokeDasharray = fluss.getTotalLength();
  };
  /* ohne WebGL: das Standbild des Kapitels */
  const ohneGl = i => { const b = $('img', buehne), u = I.bilder[I.kapitel[i].img]; $$('source', buehne).forEach(q => q.remove()); b.removeAttribute('srcset'); b.src = u[hoch.matches ? 1 : 0]; };
  let zeit = 0, letzte = 0, verloren = false;
  const bild = jetzt => {
    requestAnimationFrame(bild); const dt = Math.min(.05, (jetzt - letzte) / 1000 || 0); letzte = jetzt; zeit += dt;
    sy += (scrollY - sy) * (1 - Math.exp(-dt * 11)); if (Math.abs(scrollY - sy) < .3) sy = scrollY;
    let i = 0; while (i < kaps.length - 1 && sy >= tops[i + 1] - vh * .5) i++;
    let a = 0; while (a < kaps.length - 1 && sy >= tops[a + 1]) a++;
    const t = a < kaps.length - 1 ? klemm((sy - (tops[a + 1] - vh)) / vh) : 0;
    kaps.forEach((k, j) => {
      const an = j ? klemm((sy - tops[j] + vh * .25) / (vh * .25)) : 1, ab = klemm(((j + 1 < kaps.length ? tops[j + 1] : tops[j + 1]) - vh * .88 - sy) / (vh * .24));
      const s = Math.min(an, ab); if (innen[j]._s !== s) { innen[j].style.setProperty('--sicht', s.toFixed(3)); innen[j].inert = s < .35; innen[j]._s = s; }
    });
    if (i !== aktiv) { aktiv = i; if (verloren || !wasser.gl) ohneGl(i); document.body.dataset.kap = I.kapitel[i].id; punkte.forEach((p, j) => j === i ? p.setAttribute('aria-current', 'true') : p.removeAttribute('aria-current')); }
    [a, a + 1, a - 1, a + 2].forEach(holen); [a, a + 1, a + 2, a - 1].forEach(holeFilm);
    const g = sy + vh * .5, j = klemm(tops.findIndex(y => y > g) - 1, 0, kaps.length - 1), anteil = klemm((j + klemm((g - tops[j]) / (tops[j + 1] - tops[j]))) / (kaps.length - 1));
    fluss.style.strokeDashoffset = fluss.getTotalLength() * (1 - anteil);
    document.body.classList.toggle('auf-papier', papier.getBoundingClientRect().top < 60);
    zeiger[0] += (ziel[0] - zeiger[0]) * .06; zeiger[1] += (ziel[1] - zeiger[1]) * .06;
    warmZiel = I.kapitel[a].id === 'suite' || (I.kapitel[a + 1] || {}).id === 'suite' && t > .4 ? ((wahl.stunde ?? 13) - 13) / 7 : 0; warm += (warmZiel - warm) * .07;
    if (szenen[a].tex) holeRaum(); raeumeOrdnen(a);
    raumAn = false; if (!wasser.gl || verloren || document.hidden || papier.getBoundingClientRect().top < -40) return;
    let A = szenen[a], B = szenen[Math.min(a + 1, szenen.length - 1)], T = t;
    if (raum) {
      const w = { stunde: wahl.stunde, dt, zeit, zeiger }, haus = i => i === HALLE || i === SUITE;
      const male = (i, platz = raumSzenen[i].platz) => { const z = raumSzenen[i]; z.tex = haus(i) ? raum.zeichne({ ...w, p: raum.ruhig ? (i === HALLE ? 0 : 3.4) : raumWeg() }, platz) : raum.zeichne({ ...w, kapitel: I.kapitel[i].id, t: kapWeg(i) }, platz); z.s = wasser.seite; return z.tex && z; };
      const zA = male(a), eins = t > 0 && a === HALLE && !raum.ruhig, zB = t > 0 && !eins && raumSzenen[a + 1] ? male(a + 1, raum.ruhig && a === HALLE ? 1 : undefined) : null; w.dt = 0;
      wasser.zurueck();
      if (zA) { if (!zA.da) { zA.da = true; zA.neu = szenen[a].tex ? 0 : 1; } if (eins) { A = B = zA; T = 0; } else A = zA; } if (zB) { zB.da = true; B = zB; }
      raumAn = T < .5 ? !!A.raum : !!B.raum;
      if (zA && zA.neu < 1) { zA.neu = t > 0 ? 1 : Math.min(1, zA.neu + dt / 1.1); if (zA.neu < 1) { B = zA; A = szenen[a]; T = zA.neu; } } // kam er zu spät, löst er das Standbild durch Wasser ab
    }
    if (raum) document.documentElement.classList.toggle('raum', raumAn);
    if (!A.tex) return;
    if (Math.random() < dt * 1.3) wasser.tropfen(Math.random(), .35 + Math.random() * .6, .7, 2);
    const pa = klemm((sy - tops[a]) / (tops[a + 1] - tops[a]));
    if (!A.raum) spule(A, pa); if (B !== A && !B.raum) spule(B, 0);
    wasser.zeichnen({ a: A, b: B.tex ? B : A, t: B.tex ? T : 0, zeit, warm, zeiger, na: A.film || A.raum ? 0 : pa * .10, nb: 0 });
  };
  $('canvas', buehne).addEventListener('webglcontextlost', () => { verloren = true; raum = null; document.documentElement.classList.remove('gl', 'raum'); ohneGl(Math.max(0, aktiv)); });
  new ResizeObserver(() => { messen(); weg(); }).observe(document.body); messen(); weg(); requestAnimationFrame(bild);

  /* Suite */
  const suite = $('#suite');
  const zeigeSuite = s => {
    wahl.suite = s; if (raum) raum.setzeSuite(s.id); $$('.wahl button', suite).forEach(b => b.setAttribute('aria-pressed', b.value === s.id));
    $('h3', suite).textContent = s.name; $('.lauf a[href="#suite"] span').textContent = `Suite, ${s.hoehe} m`; $('.masse', suite).innerHTML = `<span>${s.qm} m²</span><span>Bett ${s.bett}</span><span>${s.hoehe} m über dem Meer</span>`;
    $('.suite-text', suite).textContent = s.text; $('.suite-preis', suite).textContent = `ab ${euro(Math.round(s.preis * Math.min(...I.saison) / 10) * 10)} pro Nacht`;
  };
  $$('.wahl button', suite).forEach(b => b.onclick = () => { wahl.fest = true; zeigeSuite(I.suiten.find(s => s.id === b.value)); melden(); });
  $('#uhr').oninput = e => { wahl.stunde = +e.target.value; $('#uhr-aus').textContent = `${wahl.stunde}:00 Uhr`; };
  zeigeSuite(wahl.suite);

  /* Höhle und Tafel: noch einmal antippen nimmt die Wahl zurück */
  const gruppe = (sel, feld) => $$(sel).forEach(b => b.onclick = () => { wahl[feld] = wahl[feld] === b.value ? null : b.value; $$(sel).forEach(x => x.setAttribute('aria-pressed', x.value === wahl[feld])); melden(); });
  gruppe('.stunden button', 'spa'); gruppe('.tisch button', 'platz');

  /* Meer: Monat wählen, die Buchung springt mit */
  const MON = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
  const stab = $$('.saeulen i'), zeigeMonat = m => { stab.forEach((s, i) => s.classList.toggle('an', i === m)); $('.grad').textContent = I.meer[m].toLocaleString('de-DE', { minimumFractionDigits: 1 }) + ' °C'; $('#monat-aus').textContent = MON[m]; $('#monat').setAttribute('aria-valuetext', `${MON[m]}, ${I.meer[m]} Grad`); };
  if ($('#monat')) { $('#monat').oninput = e => { wahl.monat = e.target.value - 1; zeigeMonat(wahl.monat); melden(); }; zeigeMonat(5);
  new IntersectionObserver((e, o) => e[0].isIntersecting && ($('.saeulen').style.setProperty('--auf', 1), o.disconnect())).observe($('.saeulen')); }

  /* Sprünge: in die Mitte des Kapitels, wo der Text steht */
  const menue = $('.menue');
  $('.menue-knopf').onclick = () => menue.showModal(); $('.menue-zu').onclick = () => menue.close();
  const springe = (id, sofort) => { const i = kaps.findIndex(k => k.id === id); if (id === 'buchen') { scrollTo(0, tops[kaps.length]); return true; } if (i < 0) return false; scrollTo({ top: i ? tops[i] + vh * .25 : 0, behavior: sofort || matchMedia('(prefers-reduced-motion: reduce)').matches || Math.abs(tops[i] - scrollY) > vh * 4 ? 'auto' : 'smooth' }); return true; };
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { menue.open && menue.close(); if (springe(a.hash.slice(1))) { e.preventDefault(); history.replaceState(null, '', a.hash); } }));
  if (location.hash) {
    history.scrollRestoration = 'manual';
    const hin = () => { messen(); springe(location.hash.slice(1), true); sy = scrollY; };
    hin(); addEventListener('load', () => requestAnimationFrame(hin), { once: true });
  }

  /* Beispielstimmen wechseln */
  const st = $$('.stimmen blockquote'); let n = 0; st[0].classList.add('an');
  setInterval(() => { st[n].classList.remove('an'); st[n].setAttribute('aria-hidden', 'true'); n = (n + 1) % st.length; st[n].classList.add('an'); st[n].removeAttribute('aria-hidden'); }, 6500);
})();

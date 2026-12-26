/* Gepinnte Fahrten durch die Fotos: sechster Platz + Team, Körper (Rücken, Schwangerschaft, Reha) + Ausbildung.
   Alles hängt nur am Scrollstand. */
(() => {
  'use strict';
  const $$ = (s, r) => [...r.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const sanft = t => t * t * (3 - 2 * t);
  const mix = (a, b, t) => a + (b - a) * t;
  const BW = 2048, BH = 1136;
  const ruhig = matchMedia('(prefers-reduced-motion: reduce)');

  // Kamera je Schritt: Bildpunkt (x, y) und Vergrößerung. Der erste Eintrag ist die Totale.
  const KAMERA = {
    ruecken: [[1180, 560, 1], [1120, 660, 1.3], [1240, 640, 1.22], [1090, 800, 1.12]],
    schwanger: [[1480, 560, 1], [1390, 640, 1.2], [1395, 800, 1.34], [1620, 640, 1.24]],
    reha: [[1300, 560, 1], [1080, 420, 1.08], [1230, 580, 1.36], [1060, 760, 1.3]],
    kurse: [[1150, 200, 1.32], [1024, 420, 1], [1150, 330, 1.12], [1715, 850, 1.45]],
    team: [[1200, 568, 1], [620, 520, 1.3], [970, 500, 1.3], [1310, 520, 1.3], [1655, 500, 1.3]],
    ausbildung: [[1250, 568, 1], [1330, 420, 1.24], [1450, 440, 1.55], [1650, 420, 1.2]]
  };
  const RAND = { team: .2 };          // gespiegelte Wand links, Anteil der Bildbreite
  const SCHRITT = .6, WECHSEL = .8;  // in Bildschirmhöhen
  const INNEN = .4;                   // Anteil von Schritt 1, nach dem die Innenansicht (innen.js) übernimmt; danach geht es mit Schritt 2 weiter

  function starte(fahrt) {
  const lagen = $$('.lage', fahrt).map(el => {
    const n = el.querySelectorAll('.schritte li').length, innen = window.HALTUNG && HALTUNG.innen ? HALTUNG.innen.starte(el) : null;
    return {
      el, n, innen, kam: KAMERA[el.dataset.lage], rand: RAND[el.dataset.lage] || 0,
      kamera: el.querySelector('.kamera'), bild: el.querySelector('.lage__bild'), pfade: $$('path', el),
      hinweise: $$('.hinweis', el).map(h => ({ el: h, x: +h.dataset.x, y: +h.dataset.y })),
      schritte: $$('.schritte li', el), liste: el.querySelector('.schritte'), ist: -1
    };
  });
  let ende = 0;
  const ueberPreisen = fahrt.classList.contains('fahrt--koerper'); // öffnet sich mit Lamellen über dem stehenden Preis-Kapitel
  function planen() {
    let start = ueberPreisen ? .75 : .1;
    lagen.forEach((l, i) => {
      const von = start; l.mehr = l.innen ? l.innen.dauer - (1 - INNEN) * SCHRITT : 0;
      const bis = von + l.n * SCHRITT + l.mehr; l.plan = [i || ueberPreisen ? von - .7 : null, von, bis]; start = bis + .75;
      // Die Kapitelhöhe in innen.css rechnet mit allen Innenansichten; fehlt eine, fällt ihr Scrollweg weg
      const ort = l.el.querySelector('.innen'); if (ort && !l.innen) fahrt.style.setProperty('--innen-' + ort.dataset.innen, 0);
    });
    ende = start;
  }
  planen();
  // Modell nicht ladbar: Das Kapitel läuft ohne Innenansicht weiter, der Leser bleibt an seiner Stelle
  function ausfall(l) {
    const zuviel = clamp((scrollY - oben) / vh - l.plan[1] - INNEN * SCHRITT, 0, l.mehr);
    l.innen.weg(); l.innen = null; planen(); messen();
    if (zuviel > 0) scrollTo({ top: scrollY - zuviel * vh, behavior: 'instant' });
    s = -1; scroll();
  }

  let vh = 1, bw = 1, bh = 1, w0 = 1, h0 = 1, hoch = false, flach = false, oben = 0;
  function messen() {
    vh = fahrt.querySelector('.fahrt__buehne').clientHeight;
    hoch = matchMedia('(max-width: 900px) and (orientation: portrait)').matches;
    flach = !hoch && innerWidth <= 900; // quer: unten liegt die Buchungsleiste
    bw = lagen[0].bild.clientWidth; bh = lagen[0].bild.clientHeight;
    const f = Math.max(bw / BW, bh / BH); w0 = BW * f; h0 = BH * f;
    lagen.forEach(l => {
      l.kamera.style.width = w0 + 'px'; l.kamera.style.height = h0 + 'px';
      l.hinweise.forEach(h => { h.b = h.el.offsetWidth; });
    });
    lagen.forEach(l => l.innen && l.innen.messen({ bw, bh, hoch, flach, kopf: flach ? 58 : 78, fuss: hoch || flach ? 75 : 0 }));
    // --vor: so viele Bildschirmhöhen liegt die Bühne vorher noch hinter dem Geräte-Kapitel (geraete3d.css)
    oben = fahrt.getBoundingClientRect().top + scrollY + (parseFloat(getComputedStyle(fahrt).getPropertyValue('--vor')) || 0) * vh;
  }

  function lage(l, s, naechste) {
    const [ab, von] = l.plan, bis = l.plan[2] - l.mehr;
    if (l.innen && l.innen.nahe && s > von - l.innen.nahe && s < l.plan[2] + 1) l.innen.laden(() => ausfall(l), echt => { l.innen = echt; messen(); if (!laeuft) { s = -1; scroll(); } });
    if (ab !== null) HALTUNG.lamellen(l.el, clamp((s - ab) / WECHSEL), 'auf');
    const weg = naechste && s >= naechste.plan[0] + WECHSEL;
    if (weg || (ab !== null && s < ab)) { l.el.style.visibility = 'hidden'; return; }
    if (ab === null) l.el.style.visibility = '';

    // Innenansicht: hält den Ablauf der Schritte an, solange sie läuft
    const roh = s, halt = von + INNEN * SCHRITT;
    if (l.innen && s > halt) s = s < halt + l.innen.dauer - WECHSEL * HALTUNG.innen.TEMPO ? halt : Math.max(von + SCHRITT + .001, s - l.mehr);
    const q = clamp((s - von) / (bis - von), 0, .9999) * l.n, n = Math.floor(q), t = q - n;
    // Kamera: im ersten Drittel jedes Schritts fahren, danach langsam weiterdriften
    const a = l.kam[n], b = l.kam[n + 1], e = ruhig.matches ? 1 : sanft(clamp(t / .5));
    const drift = ruhig.matches ? 0 : clamp((s - von + .8) / (bis - von + .8)) * .05;
    const x = mix(a[0], b[0], e), y = mix(a[1], b[1], e), z = mix(a[2], b[2], e) + drift;
    const zx = hoch ? .5 : .7, zy = hoch ? .52 : .52;
    const tx = clamp(bw * zx - x / BW * w0 * z, bw - w0 * z, hoch ? 0 : l.rand * w0 * z), ty = clamp(bh * zy - y / BH * h0 * z, bh - h0 * z, 0);
    const v = l.innen && l.innen.bild(roh - halt, { x: tx, y: ty, z: z * w0 / BW }, clamp((s - von + .15) / (halt - von)));
    l.kamera.style.transform = v ? `translate3d(${v.x.toFixed(2)}px,${v.y.toFixed(2)}px,0) scale(${(v.z * BW / w0).toFixed(4)})` : `translate3d(${tx.toFixed(2)}px,${ty.toFixed(2)}px,0) scale(${z.toFixed(4)})`;

    const gestartet = s > von - .25;
    l.pfade.forEach((p, i) => {
      const auf = i === n && gestartet ? clamp((t - .22) / .4) : 0;
      const letzter = i === l.n - 1 && n === i;
      p.style.setProperty('--z', auf.toFixed(3));
      p.style.setProperty('--da', auf > 0 ? (letzter ? 1 : 1 - clamp((t - .9) / .1)).toFixed(2) : 0);
      const h = l.hinweise[i], sicht = clamp((auf - .6) / .4) * (letzter ? 1 : 1 - clamp((t - .9) / .1));
      h.el.style.opacity = sicht.toFixed(2);
      if (sicht > 0) {
        const hx = clamp(h.x / BW * w0 * z + tx, 12, bw - h.b - 12), hy = Math.min(h.y / BH * h0 * z + ty + 24, bh - (flach ? 122 : 48));
        h.el.style.transform = `translate3d(${hx.toFixed(1)}px,${(hy + (1 - sicht) * 10).toFixed(1)}px,0)`;
      }
    });
    if (l.ist !== n) { l.ist = n; l.schritte.forEach((li, i) => li.classList.toggle('ist', i === n)); }
    l.liste.style.setProperty('--lauf', (q / l.n).toFixed(4));
  }

  // Gedämpfter Scrollstand: läuft weich nach und stoppt bei Ruhe
  let ziel = 0, s = -1, laeuft = false;
  function bild() {
    s = s < 0 || ruhig.matches || Math.abs(ziel - s) > 2.5 ? ziel : s + (ziel - s) * .16;
    if (Math.abs(ziel - s) < .0006) s = ziel;
    lagen.forEach((l, i) => lage(l, s, lagen[i + 1]));
    if (s !== ziel) requestAnimationFrame(bild); else laeuft = false;
  }
  function scroll() {
    ziel = clamp((scrollY - oben) / vh, 0, ende + 1);
    if (!laeuft && ziel !== s) { laeuft = true; requestAnimationFrame(bild); }
  }
  function neu() { messen(); s = -1; scroll(); }
  addEventListener('scroll', scroll, { passive: true });
  new ResizeObserver(neu).observe(document.querySelector('main'));
  addEventListener('resize', neu);
  document.fonts.ready.then(neu);
  neu();

  }
  const preise = document.querySelector('.stapel > #preise');
  if (preise) new ResizeObserver(() => preise.style.setProperty('--hoehe', preise.offsetHeight + 'px')).observe(preise);
  $$('.fahrt', document).forEach(starte);

  /* Überschriften der Textblöcke fahren aus einer Maske hoch */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('da'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
  $$('.block h2', document).forEach(h => { h.classList.add('maske'); io.observe(h); });
})();

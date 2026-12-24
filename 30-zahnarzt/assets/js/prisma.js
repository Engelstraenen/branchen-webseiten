(() => {
  const hier = new URL(document.currentScript.src), basis = new URL('../3d/', hier).href, version = hier.search;
  const $ = (s, w = document) => w.querySelector(s), $$ = (s, w = document) => [...w.querySelectorAll(s)];
  const ruhig = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const klemm = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const euro = (n) => Math.round(n).toLocaleString('de-DE') + '\u00a0€';

  /* Glas: echte Lichtbrechung am Rand. Nur Chromium kann SVG-Filter als backdrop-filter, sonst greift die CSS-Fassung. */
  const linsen = new Map();
  function linse(w, h) {
    const key = w + 'x' + h; if (linsen.has(key)) return linsen.get(key);
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const g = c.getContext('2d'), bild = g.createImageData(w, h), r = Math.min(w, h) / 2, rand = r * .72;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const cx = klemm(x, r, w - r), cy = klemm(y, r, h - r), dx = x - cx, dy = y - cy, l = Math.hypot(dx, dy) || 1;
      const t = klemm((l - (r - rand)) / rand), k = t * t * (l <= r ? 1 : 0), i = (y * w + x) * 4;
      bild.data[i] = 128 - dx / l * k * 127; bild.data[i + 1] = 128 - dy / l * k * 127; bild.data[i + 2] = 128; bild.data[i + 3] = 255;
    }
    g.putImageData(bild, 0, 0);
    const id = 'linse-' + key; let halter = $('#linsen');
    if (!halter) { document.body.insertAdjacentHTML('beforeend', '<svg id="linsen" width="0" height="0" style="position:absolute" aria-hidden="true"></svg>'); halter = $('#linsen'); }
    halter.insertAdjacentHTML('beforeend', `<filter id="${id}" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feImage href="${c.toDataURL()}" width="${w}" height="${h}" result="k"/><feGaussianBlur in="SourceGraphic" stdDeviation="1.1" result="b"/><feDisplacementMap in="b" in2="k" scale="${Math.round(r * 1.5)}" xChannelSelector="R" yChannelSelector="G"/></filter>`);
    linsen.set(key, id); return id;
  }
  if (window.chrome && CSS.supports('backdrop-filter', 'url(#a)')) {
    const ro = new ResizeObserver((es) => es.forEach(({ target: t }) => { const w = t.offsetWidth, h = t.offsetHeight; if (w && h) t.style.setProperty('--linse', `url(#${linse(w, h)})`); }));
    $$('.glas').forEach((e) => ro.observe(e));
  }
  document.addEventListener('pointermove', (e) => { const g = e.target.closest?.('.glas'); if (!g) return; const b = g.getBoundingClientRect(); g.style.setProperty('--lx', e.clientX - b.left + 'px'); g.style.setProperty('--ly', e.clientY - b.top + 'px'); }, { passive: true });

  /* Menü */
  const burger = $('.burger'), menue = $('.menue');
  if (burger) {
    const stelle = (auf) => { burger.setAttribute('aria-expanded', auf); menue.classList.toggle('auf', auf); menue.inert = !auf; document.documentElement.style.overflow = auf ? 'hidden' : ''; };
    stelle(false); burger.onclick = () => stelle(burger.getAttribute('aria-expanded') !== 'true');
    menue.addEventListener('click', (e) => e.target.closest('a') && stelle(false));
    addEventListener('keydown', (e) => { if (e.key === 'Escape') stelle(false); });
  }

  /* Reise durch den Zahn: Texte und Kamera hängen am selben Scrollstand. 3D lädt nach, bis dahin (und ohne WebGL) stehen Standbilder. */
  const reise = $('.reise'), kopf = $('.kopf');
  if (reise) {
    const schichten = $$('.schicht', reise), stationen = $$('.station', reise), auftakt = $('.auftakt'), buehne = $('.buehne'), leinwand = $('.fahrt', reise), n = schichten.length;
    const hoch = matchMedia('(max-width:820px) and (orientation:portrait)');
    let ist = 0, laeuft = false, fahrt = null, bilderDa = false, gezeigt = -1, zuletzt = 0, langsam = 0;
    const ziel = () => klemm(-reise.getBoundingClientRect().top / (reise.offsetHeight - innerHeight)) * (n - 1);
    const holeBilder = () => { if (bilderDa) return; bilderDa = true; $$('source[data-srcset]', reise).forEach((e) => { e.srcset = e.dataset.srcset; }); $$('img[data-src]', reise).forEach((e) => { e.src = e.dataset.src; }); };
    const rechtecke = () => schichten.map((s) => { const c = getComputedStyle($('img', s)), h = parseFloat(c.height) / (hoch.matches ? 2.6 : 1); return { x: parseFloat(c.left), y: parseFloat(c.top), h, w: h * 1.6 }; });
    const zeigeStandbilder = () => schichten.forEach((s, i) => { const d = ist - i, rein = i ? klemm((d + .58) / .3) : 1; s.style.opacity = rein; s.style.visibility = d > .8 || d < -.6 ? 'hidden' : 'visible'; });
    const ueberblende = () => { // ruhige Fassung: letztes Bild kurz stehen lassen, dann weich auflösen
      const k = document.createElement('canvas'); k.className = 'fahrt nachbild'; k.width = leinwand.width; k.height = leinwand.height; k.getContext('2d').drawImage(leinwand, 0, 0); leinwand.after(k);
      requestAnimationFrame(() => requestAnimationFrame(() => { k.style.transition = 'opacity .45s'; k.style.opacity = 0; setTimeout(() => k.remove(), 500); }));
    };
    const male = (jetzt) => {
      const soll = ziel(), dt = Math.min(50, jetzt - zuletzt || 16.7); zuletzt = jetzt;
      ist = ruhig ? soll : ist + (soll - ist) * (1 - Math.exp(-dt / 95)); if (Math.abs(soll - ist) < .0006) ist = soll;
      if (fahrt) {
        const stand = ruhig ? Math.round(ist) : ist;
        if (ruhig && gezeigt >= 0 && stand !== gezeigt) { fahrt.male(gezeigt, true); ueberblende(); }
        fahrt.male(stand); gezeigt = stand;
        if (dt < 220) { langsam = langsam * .94 + Math.min(dt, 80) * .06; if (langsam > 27 && fahrt.langsamer()) langsam = 16; }
      } else zeigeStandbilder();
      const a = klemm(ist / .3); auftakt.style.opacity = 1 - a; auftakt.style.transform = `translateY(${-a * 60}px)`; auftakt.style.visibility = a === 1 ? 'hidden' : ''; buehne.style.setProperty('--schleier', 1 - a);
      stationen.forEach((k, j) => { const d = ist - (j + 1), v = Math.min(klemm((d + .3) / .22), j === n - 2 ? 1 : klemm((.4 - d) / .16)); k.classList.toggle('an', v > 0); k.style.opacity = v; k.style.transform = `translateY(${(1 - v) * (d < 0 ? 60 : -40)}px)`; });
      if (ist !== soll) requestAnimationFrame(male); else laeuft = false;
    };
    const los = () => { if (!laeuft) { laeuft = true; zuletzt = 0; requestAnimationFrame(male); } };
    const passe = () => { if (fahrt) fahrt.groesse(buehne.clientWidth, buehne.clientHeight, rechtecke()); los(); };
    addEventListener('scroll', los, { passive: true }); new ResizeObserver(passe).observe(buehne); los();
    const ohne3d = () => { fahrt = null; leinwand.classList.remove('an'); leinwand.style.visibility = 'hidden'; holeBilder(); los(); };
    const lade3d = async () => {
      try {
        const probe = document.createElement('canvas').getContext('webgl2'); if (!probe) throw new Error('kein WebGL 2'); probe.getExtension('WEBGL_lose_context')?.loseContext();
        const { starte } = await import(basis + 'zahnfahrt.js' + version);
        const f = await starte(leinwand, { basis, version, klein: Math.min(screen.width, screen.height) < 700, fehler: ohne3d });
        f.groesse(buehne.clientWidth, buehne.clientHeight, rechtecke()); f.male(ruhig ? Math.round(ist) : ist, true); fahrt = f; leinwand.fahrt = f; leinwand.classList.add('an'); los();
      } catch (e) { ohne3d(); }
    };
    if (document.readyState === 'complete') lade3d(); else addEventListener('load', () => setTimeout(lade3d, 60));
    const legeAnker = () => $$('.anker', reise).forEach((e, i) => { e.style.top = (reise.offsetHeight - innerHeight) * (i + 1) / (n - 1) + 'px'; e.style.scrollMarginTop = '0px'; });
    legeAnker(); addEventListener('resize', legeAnker);
    if (location.hash) requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView());
  }
  let alt = scrollY;
  const bilder = $$('.bild picture img');
  const beiScroll = () => {
    if (kopf) { if (Math.abs(scrollY - alt) > 6) { kopf.classList.toggle('weg', scrollY > innerHeight * .5 && scrollY > alt); alt = scrollY; } if (scrollY < 60) kopf.classList.remove('weg'); }
    if (!ruhig) bilder.forEach((b) => { const r = b.closest('.bild').getBoundingClientRect(); if (r.bottom > -99 && r.top < innerHeight + 99) b.style.setProperty('--py', (klemm(-r.top / innerHeight, -1, 1) * 5 - 5).toFixed(2) + '%'); });
  };
  addEventListener('scroll', beiScroll, { passive: true }); beiScroll();
  const seher = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add('gesehen')), { threshold: .2 }); $$('.ablauf').forEach((e) => seher.observe(e));

  /* Eigenanteil. Festzuschüsse: G-BA-Beschluss vom 17.12.2026, gültig ab 01.01.2027. Gesamtpreise: Beispielpreise der Demo-Praxis. */
  const R = $('.rechner');
  if (R) {
    const D = {
      krone: { zuschuss: { 0: 206.02, 5: 247.22, 10: 267.82 }, stufen: [['Metallkrone (Regelversorgung)', 412.03], ['Metallkrone, zahnfarben verblendet', 690], ['Krone aus Vollkeramik', 890]] },
      luecke: { zuschuss: { 0: 476.55, 5: 571.86, 10: 619.52 }, stufen: [['Metallbrücke (Regelversorgung)', 953.1], ['Brücke aus Vollkeramik', 1890], ['Implantat mit Keramikkrone', 3200]] } };
    const regler = $('#stufe'), schalter = $('.schalter', R), out = $('output', R); let privat = false, zahl = 0, lauf;
    const rechne = () => {
      const art = D[$('[name=art]:checked', R).value], [name, gesamt] = art.stufen[+regler.value];
      const anteil = privat ? gesamt * +$('[name=tarif]:checked', R).value / 100 : art.zuschuss[$('[name=bonus]:checked', R).value], eigen = Math.max(0, gesamt - anteil);
      $('.regler', R).style.setProperty('--k', regler.value / 2); $('.schiene', R).style.setProperty('--f', regler.value * 50 + '%');
      regler.setAttribute('aria-valuetext', name); $('#stufe-name').textContent = name;
      $('#r-gesamt').textContent = euro(gesamt); $('#r-anteil').textContent = euro(anteil); $('#r-traeger').textContent = privat ? 'Ihre Versicherung' : 'Festzuschuss der Kasse';
      const [i, k] = $$('.balken i', R); i.style.flexGrow = eigen / gesamt; k.style.flexGrow = anteil / gesamt;
      $('#bonus-feld').hidden = privat; $('#tarif-feld').hidden = !privat;
      cancelAnimationFrame(lauf); const von = zahl, t0 = performance.now();
      const tick = (t) => { const p = ruhig ? 1 : klemm((t - t0) / 550), e = 1 - (1 - p) ** 3; zahl = von + (eigen - von) * e; out.textContent = euro(zahl); if (p < 1) lauf = requestAnimationFrame(tick); }; tick(t0); if (!ruhig) lauf = requestAnimationFrame(tick);
    };
    $$('button', schalter).forEach((b, i) => b.onclick = () => { privat = !!i; schalter.classList.toggle('rechts', privat); $$('button', schalter).forEach((x, j) => x.setAttribute('aria-pressed', i === j)); rechne(); });
    R.addEventListener('input', rechne); rechne();
  }

  /* Terminwahl */
  const B = $('.buchung:not(.bew)');
  if (B) {
    const schritte = $$('.schritt', B), vor = $('.vor', B), zur = $('.zurueck', B), fehler = $('.fehler', B); let i = 0;
    const tage = $('#tage'), fmt = new Intl.DateTimeFormat('de-DE', { weekday: 'short', day: 'numeric', month: 'short' });
    for (let d = new Date(), k = 0; k < 6;) { d = new Date(+d + 864e5); if (d.getDay() % 6 === 0 || (d.getMonth() === 11 && d.getDate() > 23) || (d.getMonth() === 0 && d.getDate() === 1)) continue; const t = fmt.format(d); tage.insertAdjacentHTML('beforeend', `<label><input type="radio" name="tag" value="${t}" ${k ? '' : 'checked'}><span>${t}</span></label>`); k++; }
    const zaehne = () => { const q = $('[name=seite]:checked', B)?.value; $('#zaehne').innerHTML = q ? Array.from({ length: 8 }, (_, k) => `<label><input type="radio" name="zahn" value="${q}${k + 1}"><span>${q}${k + 1}</span></label>`).join('') : ''; $('#zahn-hilfe').hidden = !q; };
    $$('[name=seite]', B).forEach((e) => e.onchange = zaehne);
    const wunsch = new URLSearchParams(location.search).get('anliegen'); if (wunsch) { const e = $$('[name=anliegen]', B).find((x) => x.dataset.k === wunsch); if (e) e.checked = true; }
    const wert = (n) => $(`[name=${n}]:checked`, B)?.value;
    const schmerz = () => { $('#schmerz').hidden = wert('anliegen') !== 'Schmerzen'; }; $$('[name=anliegen]', B).forEach((e) => e.addEventListener('change', schmerz)); schmerz();
    const zeige = (k) => { i = k; schritte.forEach((s, j) => s.hidden = j !== k); $('.fortschritt i', B).style.width = Math.min(100, (k + 1) * 25) + '%'; zur.hidden = !k || k === 4; vor.hidden = k === 4; vor.firstChild.textContent = k === 3 ? 'Termin anfragen' : 'Weiter'; fehler.textContent = ''; };
    vor.onclick = () => {
      if (i === 0 && !wert('anliegen')) return void (fehler.textContent = 'Bitte wählen Sie ein Anliegen.');
      if (i === 3) { const f = $$('input[required]', schritte[3]).find((x) => !x.checkValidity()); if (f) { fehler.textContent = f.dataset.fehler; return void f.focus(); }
        $('#fazit').textContent = `${wert('anliegen')}${wert('zahn') ? ', Zahn ' + wert('zahn') : ''}, ${wert('tag')} um ${wert('zeit')} Uhr`; }
      zeige(i + 1); const l = $('legend', schritte[i]); l.tabIndex = -1; l.focus({ preventScroll: true }); };
    zur.onclick = () => zeige(i - 1); zeige(0);
    B.addEventListener('submit', (e) => { e.preventDefault(); vor.click(); });
  }
  const J = $('#bewerbung'); if (J) J.addEventListener('submit', (e) => { e.preventDefault(); J.innerHTML = '<h2 tabindex="-1">Danke, das war alles.</h2><p>Bei einer echten Praxis läge Ihre Nachricht jetzt bei der Praxisleitung. In dieser Demo wurde nichts gesendet.</p>'; $('h2', J).focus(); });

  const st = $$('.stimmen blockquote'); if (st.length) { let k = 0; st[0].classList.add('an'); if (!ruhig) setInterval(() => { st[k].classList.remove('an'); k = (k + 1) % st.length; st[k].classList.add('an'); }, 6500); }
})();

/* HOFGLUT · Seitenlogik */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Kopfzeile: hell, sobald der Held verlassen ist, dunkel über der Feuer-Bühne */
  const kopf = $('#kopf');
  const held = $('#start');
  const feuer = $('#feuer');
  const kopfStand = () => {
    const y = scrollY + 40;
    const imHeld = y < held.offsetHeight - 40;
    const r = feuer.getBoundingClientRect();
    const imFeuer = r.top < 40 && r.bottom > 40;
    kopf.classList.toggle('kopf--hell', !imHeld && !imFeuer);
  };
  addEventListener('scroll', kopfStand, { passive: true });
  kopfStand();

  /* Menü */
  const burger = $('.burger');
  const menue = $('#menue');
  const menueZu = () => {
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Menü öffnen');
    menue.classList.remove('menue--auf');
    document.body.classList.remove('menue-offen');
    setTimeout(() => { if (!menue.classList.contains('menue--auf')) menue.hidden = true; }, 500);
  };
  burger.addEventListener('click', () => {
    if (burger.getAttribute('aria-expanded') === 'true') return menueZu();
    menue.hidden = false;
    requestAnimationFrame(() => menue.classList.add('menue--auf'));
    burger.setAttribute('aria-expanded', 'true');
    burger.setAttribute('aria-label', 'Menü schließen');
    document.body.classList.add('menue-offen');
  });
  $$('a', menue).forEach(a => a.addEventListener('click', menueZu));
  addEventListener('keydown', e => { if (e.key === 'Escape' && burger.getAttribute('aria-expanded') === 'true') { menueZu(); burger.focus(); } });

  /* Aktiver Menüpunkt */
  const navLinks = $$('.kopf nav a');
  const navZiele = navLinks.map(a => $(a.getAttribute('href')));

  /* Sichtbarkeit: Einblenden, Diagramm zeichnen, Zähler */
  $$('.kapitel__kopf, .herkunft__raster, .rind, .reife__raster, .baukasten, .tisch__raster, .gutschein__raster').forEach(el => el.classList.add('auf'));
  $$('.diagramm__verlust, .diagramm__aroma').forEach(p => { const l = Math.ceil(p.getTotalLength()); p.style.setProperty('--l', l); p.classList.add('zieh'); });
  const route = $('#route');
  if (route) { const l = Math.ceil(route.getTotalLength()); route.style.strokeDasharray = `7 7`; route.dataset.l = l; }

  const zaehlen = el => {
    const ziel = +el.dataset.ziel; if (el.dataset.fertig) return; el.dataset.fertig = 1;
    if (ruhig) { el.textContent = ziel; return; }
    const t0 = performance.now(), d = 1400;
    const schritt = t => { const p = Math.min((t - t0) / d, 1); el.textContent = Math.round(ziel * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(schritt); };
    requestAnimationFrame(schritt);
  };

  const io = new IntersectionObserver(eintraege => {
    eintraege.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('sichtbar');
      $$('.zaehler', e.target).forEach(zaehlen);
      if (e.target.matches('.reife__raster')) $('.diagramm').classList.add('sichtbar');
      io.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -12% 0px', threshold: .12 });
  $$('.auf, .feuer, .teller, .karte').forEach(el => io.observe(el));

  const navIo = new IntersectionObserver(eintraege => {
    eintraege.forEach(e => {
      if (!e.isIntersecting) return;
      navLinks.forEach((a, i) => a.toggleAttribute('aria-current', navZiele[i] === e.target));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  navZiele.forEach(z => z && navIo.observe(z));

  /* Zerlegung: Teilstücke */
  const TEILE = {
    hochrippe: { name: 'Hochrippe', cut: 'wird zum Ribeye', text: 'Zwischen 6. und 12. Rippe. Der Fettkern („Eye“) schmilzt auf der Glut und hält das Steak saftig. Unser meistbestellter Cut.', anteil: 'ca. 2,5 %', fett: 'stark marmoriert' },
    roastbeef: { name: 'Roastbeef', cut: 'wird zum Entrecôte', text: 'Der hintere Rücken, ein langer, gleichmäßiger Muskel mit Fettdeckel. Kräftiger Biss, klares Rindaroma.', anteil: 'ca. 3 %', fett: 'Fettrand außen' },
    filet: { name: 'Filet', cut: 'bleibt Filet', text: 'Liegt unter dem Rücken und arbeitet kaum, deshalb so zart. Je Rind nur rund 2 % des Schlachtgewichts.', anteil: 'ca. 2 %', fett: 'mager' },
    tbone: { name: 'Short Loin', cut: 'wird zum T-Bone', text: 'Rücken und Filet bleiben am T-förmigen Knochen. Zwei Steaks in einem, der Knochen leitet Hitze und gibt Aroma ab.', anteil: 'ca. 1,5 %', fett: 'mittel' }
  };
  const info = $('.rind__info');
  const zeigeTeil = key => {
    const t = TEILE[key]; if (!t) return;
    $$('.rind__teil').forEach(p => p.classList.toggle('aktiv', p.dataset.teil === key));
    $$('.rind__wahl button').forEach(b => b.setAttribute('aria-pressed', b.dataset.teil === key));
    info.innerHTML = `<p class="rind__name">${t.name}</p><p class="rind__cut">${t.cut}</p><p class="rind__text">${t.text}</p><dl class="rind__werte"><div><dt>Anteil am Tier</dt><dd>${t.anteil}</dd></div><div><dt>Fett</dt><dd>${t.fett}</dd></div></dl>`;
    info.classList.remove('wechsel'); void info.offsetWidth; info.classList.add('wechsel');
  };
  $$('.rind__teil').forEach(p => {
    p.addEventListener('click', () => zeigeTeil(p.dataset.teil));
    p.addEventListener('mouseenter', () => matchMedia('(hover: hover)').matches && zeigeTeil(p.dataset.teil));
  });
  $$('.rind__wahl button').forEach(b => b.addEventListener('click', () => zeigeTeil(b.dataset.teil)));
  zeigeTeil('hochrippe');

  /* Reifung: Regler steuert Diagramm und Text */
  const STUFEN = [
    [0, 'Frisch geschlachtet', 'Fest, wässrig, metallisch. Kein Steakhaus serviert Rind ohne Reifung, das Fleisch ist noch in der Totenstarre gespannt.'],
    [7, 'Kurz gereift', 'Die Starre löst sich, das Fleisch wird weicher. So kommt Supermarktware meist in die Theke, oft im Vakuum statt am Haken.'],
    [21, 'Zart', 'Die Enzyme haben die Fasern deutlich gelockert. Mildes Aroma. So reifen wir unser Filet.'],
    [28, 'Unser Standard', 'Nussig, deutlich mürber, das Fleischaroma wird konzentrierter. Der Punkt, an dem die meisten Gäste sagen: Das ist ein anderes Steak.'],
    [42, 'Intensiv', 'Butterartig, leicht nach Haselnuss und Blauschimmel. Die Kruste außen wird großzügig weggeschnitten, darum kostet jeder Tag mehr.'],
    [56, 'Für Kenner', 'Kräftig, fast käsig, sehr mürbe. Bei uns nur auf Vorbestellung und bei der Tasting Night.']
  ];
  const regler = $('#tage'), aus = $('#tage-out'), stufe = $('#tage-stufe'), text = $('#tage-text');
  const marke = $('#marke'), punkt = $('#punkt'), kurve = $('.diagramm__verlust');
  const reife = () => {
    const v = +regler.value;
    aus.textContent = v;
    regler.style.setProperty('--p', (v / 60 * 100) + '%');
    const s = STUFEN.filter(s => v >= s[0]).pop();
    if (stufe.textContent !== s[1]) { stufe.textContent = s[1]; text.textContent = s[2]; }
    const x = 60 + v / 60 * 560;
    marke.setAttribute('x1', x); marke.setAttribute('x2', x);
    const L = kurve.getTotalLength();
    let lo = 0, hi = L;
    for (let i = 0; i < 18; i++) { const m = (lo + hi) / 2; (kurve.getPointAtLength(m).x < x ? lo = m : hi = m); }
    const p = kurve.getPointAtLength(lo);
    punkt.setAttribute('cx', p.x); punkt.setAttribute('cy', p.y);
  };
  regler.addEventListener('input', reife);
  reife();

  /* Baukasten */
  const GAR = {
    'rare': ['#b8343f', 4, 'Kühler, roter Kern, sehr saftig. Für Filet beliebt, für Ribeye zu kalt, weil das Fett nicht schmilzt.'],
    'medium-rare': ['#c9505a', 8, 'Rosa bis zum Rand, warmer Kern. So empfiehlt unser Grillmeister jedes Dry-Aged-Steak.'],
    'medium': ['#c97a6f', 14, 'Rosa Mitte, grauer Saum. Das Fett im Ribeye ist ganz geschmolzen, das Fleisch fester.'],
    'medium-well': ['#ae8c7c', 22, 'Nur noch ein Hauch Rosa. Machen wir gerne, aber wir sagen Ihnen ehrlich: Die Reifung schmeckt man dann weniger.']
  };
  const CUTS = { ribeye: ['Ribeye', 39], tbone: ['T-Bone', 58], filet: ['Filet', 46], entrecote: ['Entrecôte', 42] };
  const bk = $('#baukasten');
  const kern = $('.anschnitt__kern');
  let auswahl = '';
  const rechnen = () => {
    const c = CUTS[bk.cut.value], g = bk.gar.value, gl = $(`input[name=gar][value="${g}"]`).nextElementSibling.firstChild.textContent.trim();
    const bei = $$('input[name=beilage]:checked', bk);
    const summe = c[1] + bei.reduce((s, i) => s + +i.dataset.preis, 0);
    kern.style.setProperty('--kern', GAR[g][0]); kern.style.setProperty('--saum', GAR[g][1] + 'px');
    $('#gar-text').textContent = GAR[g][2];
    auswahl = `${c[0]}, ${gl.toLowerCase()}${bei.length ? ' · ' + bei.map(i => i.value).join(', ') : ''}`;
    $('#auswahl-text').textContent = auswahl;
    $('#auswahl-preis').textContent = summe + ' €';
  };
  bk.addEventListener('change', rechnen);
  rechnen();
  $('#auswahl-uebernehmen').addEventListener('click', () => {
    const n = $('#r-notiz');
    n.value = `Vormerken: ${auswahl}` + (n.value && !n.value.startsWith('Vormerken:') ? ' · ' + n.value : '');
  });

  /* Reservierung */
  const form = $('#reservierung');
  const datum = $('#r-datum');
  const heute = new Date(); heute.setMinutes(heute.getMinutes() - heute.getTimezoneOffset());
  datum.min = heute.toISOString().slice(0, 10);
  const WOCHE = { 2: 'Dienstag ist Butcher\'s-Cut-Abend: 300 g Metzger-Empfehlung für 29 €.', 3: 'Mittwoch ist Zweierabend: T-Bone 900 g zum Teilen für 79 €.', 4: 'Donnerstag sind die Plätze am Grill-Tresen frei buchbar. Im Wunschfeld vermerken.' };
  datum.addEventListener('change', () => {
    const h = $('#tag-hinweis');
    if (!datum.value) { h.hidden = true; return; }
    const tag = new Date(datum.value + 'T12:00').getDay();
    if (tag === 1) { h.textContent = 'Montag ist Ruhetag. Bitte wählen Sie einen anderen Tag.'; h.hidden = false; datum.setAttribute('aria-invalid', 'true'); return; }
    datum.removeAttribute('aria-invalid');
    h.textContent = WOCHE[tag] || ''; h.hidden = !WOCHE[tag];
  });
  const pers = $('#r-personen');
  $$('.zahl button').forEach(b => b.addEventListener('click', () => {
    pers.value = Math.min(12, Math.max(1, (+pers.value || 2) + +b.dataset.schritt));
  }));
  form.addEventListener('submit', e => {
    e.preventDefault();
    let ok = true;
    $$('[required]', form).forEach(f => { const leer = !f.value.trim(); f.toggleAttribute('aria-invalid', leer); if (leer) ok = false; });
    if (datum.getAttribute('aria-invalid') === 'true') ok = false;
    const st = $('#r-status');
    if (!ok) { st.textContent = 'Bitte Datum, Name und Kontakt ausfüllen.'; $('[aria-invalid]', form)?.focus(); return; }
    const d = new Date(datum.value + 'T12:00').toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' });
    st.textContent = `Danke. Ihre Anfrage für ${pers.value} ${+pers.value === 1 ? 'Person' : 'Personen'} am ${d} um ${$('#r-zeit').value} Uhr ist notiert. Dies ist eine Beispielseite, es wird nichts versendet.`;
  });

  /* Gutschein */
  const gs = $('#gs-form');
  const GS = { 50: 'Reicht für ein Steak mit Beilage und ein Getränk.', 100: 'Reicht für zwei Steaks mit Beilage und ein Glas Wein.', 150: 'Reicht für ein Menü zu zweit mit Weinbegleitung.', tasting: 'Ein Platz bei der Tasting Night: fünf Cuts, fünf Reifegrade, Weinbegleitung. 119 €.' };
  const gsNeu = () => {
    const w = gs.wert.value;
    $('#gs-wert').textContent = w === 'tasting' ? '119' : w;
    $('#gs-info').textContent = GS[w] + ' Als PDF sofort per E-Mail oder als gedruckte Karte im Umschlag.';
    const f = $('#gs-fuer').value.trim();
    $('#gs-name').textContent = f || (w === 'tasting' ? 'eine Tasting Night' : 'einen Abend am Feuer');
    $('#gs-knopf').href = `mailto:gutschein@hofglut.example?subject=${encodeURIComponent('Gutschein ' + (w === 'tasting' ? 'Tasting Night' : w + ' €'))}`;
  };
  gs.addEventListener('input', gsNeu); gs.addEventListener('change', gsNeu); gsNeu();

  /* Stimmen: nacheinander */
  const st = $$('.stimme');
  let i = 0; st[0].classList.add('aktiv');
  if (st.length > 1 && !ruhig) setInterval(() => { st[i].classList.remove('aktiv'); i = (i + 1) % st.length; st[i].classList.add('aktiv'); }, 6500);
})();

if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));

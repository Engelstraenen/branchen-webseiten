(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const klemme = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const euro = n => Math.round(n).toLocaleString('de-DE') + '\u00a0€';

  /* Menue */
  const burger = $('.burger'), menue = $('.menue');
  const stelle = auf => {
    burger.setAttribute('aria-expanded', auf);
    burger.setAttribute('aria-label', auf ? 'Menü schließen' : 'Menü öffnen');
    menue.classList.toggle('auf', auf);
    document.documentElement.style.overflow = auf ? 'hidden' : '';
  };
  burger.addEventListener('click', () => stelle(!menue.classList.contains('auf')));
  addEventListener('keydown', e => { if (e.key === 'Escape' && menue.classList.contains('auf')) { stelle(false); burger.focus(); } });
  $$('a', menue).forEach(a => a.addEventListener('click', () => stelle(false)));

  /* Linie, Szenen, waagerechte Fahrt */
  const kopf = $('.kopf'), linie = $('.linie'), name = $('#linie-name'), wert = $('#linie-wert');
  const szenen = $$('.szene'), wege = $('.wege'), zug = $('.wege-zug'), einzeln = $$('.weg');
  const stationen = $$('[data-station]');
  const schmal = matchMedia('(max-width:767px)');
  /* Die Fahrt haelt an der Urne an: RUHE Bildschirmhoehen fuer die sechs Wochen bis zur Beisetzung */
  const feuer = $('.w-feuer'), F = einzeln.indexOf(feuer), SCHRITT = 1.25;
  const ruhe = () => wege ? parseFloat(getComputedStyle(wege).getPropertyValue('--ruhe')) || 0 : 0;
  const wochen = $('.wochen'), woche = $('.wochen b');
  let orte = [], hoehe = 0, R = 0, raum = null, laedt = false, stand3d = [-1, 0];
  const holeRaum = async () => {
    if (laedt) return; laedt = true;
    const feld = $('.raum', feuer), v = new URL(document.currentScript?.src || $('script[src*="site.js"]').src).search;
    try {
      const { starten } = await import(new URL('assets/js/urne.js' + v, document.baseURI));
      raum = await starten($('canvas', feld), 'assets/3d/', v, () => [kopf.offsetHeight, $('.weg-text', feuer).offsetTop]); male(); feld.classList.add('da');
    } catch (e) { $('canvas', feld).remove(); }
  };
  const wenig = matchMedia('(prefers-reduced-motion:reduce)');
  const male = () => { if (raum && Math.abs(stand3d[0]) < 1) raum.zeichne(...stand3d, wenig.matches); };

  /* Unterseite Feuerbestattung: Blick in die Urne */
  const innen = $('.innen'), schritte = $$('.innen-text'); let raumI = null, laedtI = false, tI = 0;
  const holeInnen = async () => {
    if (laedtI) return; laedtI = true;
    const feld = $('.raum', innen), v = new URL($('script[src*="site.js"]').src).search;
    try {
      const { starten } = await import(new URL('assets/js/urne.js' + v, document.baseURI));
      raumI = await starten($('canvas', feld), 'assets/3d/', v, () => [$('.innen h2').offsetTop + $('.innen h2').offsetHeight, $('.innen-karten').offsetTop], true); maleInnen(); feld.classList.add('da');
    } catch (e) { $('canvas', feld).remove(); }
  };
  const maleInnen = () => {
    const k = innen.getBoundingClientRect(), weg = k.height - innerHeight;
    tI = klemme(-k.top / weg) * (schritte.length - 1);
    const n = Math.round(tI); schritte.forEach((s, i) => s.classList.toggle('dran', i === n));
    if (k.top < innerHeight * 2.5 && k.bottom > 0) holeInnen();
    if (raumI && k.top < innerHeight && k.bottom > 0) raumI.zeichneInnen(tI, wenig.matches);
  };

  const messen = () => {
    hoehe = innerHeight; R = ruhe();
    szenen.forEach(s => {
      if (!s.classList.contains('frei')) s.style.setProperty('--halt', Math.min(0, hoehe - s.offsetHeight) + 'px');
    });
    /* offsetTop klebender Elemente wandert mit, deshalb Summe der Hoehen */
    let y = 0; orte = [];
    const haupt = $('main'); if (!haupt) return;
    [...haupt.children].forEach(k => { orte.push({ k, y, h: k.offsetHeight }); y += k.offsetHeight; });
  };

  const ortVon = el => {
    const o = orte.find(o => o.k === el || o.k.contains(el));
    if (!o) return 0;
    if (el.classList.contains('weg')) {
      const i = einzeln.indexOf(el);
      return o.y + hoehe * (i * (schmal.matches ? 1 : SCHRITT) + (i > F ? R : 0));
    }
    return o.y;
  };

  const zeichne = () => {
    const y = scrollY, ende = document.documentElement.scrollHeight - innerHeight;
    linie.style.setProperty('--w', klemme(ende > 0 ? y / ende : 0).toFixed(4));
    kopf.classList.toggle('fest', y > 40 || !szenen.length);
    orte.forEach(o => o.k.style.setProperty('--p', klemme((y - o.y + hoehe) / hoehe).toFixed(3)));
    if (wege && zug) {
      const o = orte.find(o => o.k === wege);
      if (!schmal.matches) {
        const d = klemme((y - o.y) / hoehe, 0, (einzeln.length - 1) * SCHRITT + R), an = F * SCHRITT;
        const t = d < an ? d / SCHRITT : d < an + R ? F : (d - R) / SCHRITT;
        stand3d = [klemme((d < an ? d - an : d > an + R ? d - an - R : 0) / SCHRITT, -1, 1), klemme((d - an) / R)];
        zug.style.transform = `translate3d(${-t * innerWidth}px,0,0)`;
        einzeln.forEach((w, i) => w.style.setProperty('--x', klemme(t - i, -1, 1).toFixed(3)));
      } else {
        einzeln.forEach((w, i) => w.style.setProperty('--p', klemme((y - o.y) / hoehe - i - (i > F ? R : 0) + 1).toFixed(3)));
        const d = (y - o.y) / hoehe - F;
        stand3d = [klemme(d < 0 ? d : d > R ? d - R : 0, -1, 1), klemme(d / R)];
      }
      if (y > o.y - 2.5 * hoehe && y < o.y + o.h) holeRaum();
      wochen.style.setProperty('--h', stand3d[1].toFixed(4)); woche.textContent = Math.min(6, 1 + Math.floor(stand3d[1] * 6 + .01));
      male();
    }
    if (innen) maleInnen();
    let jetzt = stationen[0];
    stationen.forEach(s => { if (ortVon(s) <= y + hoehe * .5) jetzt = s; });
    if (jetzt && name.textContent !== jetzt.dataset.station) name.textContent = jetzt.dataset.station;
    if (jetzt) wert.textContent = jetzt.id === 'kosten' ? ($('#summe')?.value || '') : (jetzt.dataset.wert || '');
  };
  let wartet = false;
  const anstoss = () => { if (!wartet) { wartet = true; requestAnimationFrame(() => { wartet = false; zeichne(); }); } };

  /* Klebende Szenen brauchen berechnete Sprungziele */
  const springe = (id, sanft) => {
    const el = document.getElementById(id); if (!el || !szenen.length) return false;
    scrollTo({ top: ortVon(el) + 1, behavior: sanft && !matchMedia('(prefers-reduced-motion:reduce)').matches ? 'smooth' : 'instant' });
    return true;
  };
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (a && springe(a.hash.slice(1), true)) { e.preventDefault(); history.pushState(null, '', a.hash); }
  });
  /* Tastatur: verdeckte Szene beim Fokussieren nach vorn holen */
  document.addEventListener('focusin', e => {
    const s = e.target.closest('.weg,.szene'); if (!s || !e.target.matches(':focus-visible')) return;
    const z = ortVon(s); if (Math.abs(scrollY - z) > hoehe * .5 && s.offsetHeight <= hoehe * 1.2) scrollTo({ top: z + 1, behavior: 'instant' });
  });

  /* Checkliste je Sterbeort */
  const erster = {
    zuhause: ['Ärztin oder Arzt rufen', 'Hausarztpraxis, nachts und am Wochenende 116 117. Der Arzt stellt die Todesbescheinigung aus.'],
    klinik: ['Mit der Station sprechen', 'Die Klinik veranlasst die Leichenschau. Fragen Sie, bis wann die Abholung möglich ist.'],
    heim: ['Mit der Pflegeleitung sprechen', 'Das Heim veranlasst die Leichenschau. Sie dürfen in Ruhe am Bett Abschied nehmen.']
  };
  $$('input[name=sterbeort]').forEach(i => i.addEventListener('change', () => {
    const [t, s] = erster[i.value]; $('#s1-t').textContent = t; $('#s1-s').textContent = s;
  }));

  /* Kostenrechner */
  const r = $('#rechner');
  if (r) {
    const D = JSON.parse($('#preise').textContent); let lauf, stand = 0;
    const rechne = () => {
      const f = new FormData(r), art = D.arten[f.get('art')];
      const eiche = f.get('gefaess') === '1';
      $('#g0').textContent = art.gefaess[0][0]; $('#g1').textContent = art.gefaess[1][0];
      $('#gefaess-titel').textContent = art.sarg ? 'Sarg' : 'Urne';
      const p = [[art.name + ', Grundleistung', art.ab], [art.gefaess[+eiche][0], art.gefaess[+eiche][1]],
        ['Leistungsumfang: ' + D.umfang[f.get('umfang')][0], D.umfang[f.get('umfang')][1]],
        [D.ort[f.get('ort')][0], D.ort[f.get('ort')][1]],
        [f.get('feier') === '1' ? 'Abschiedsfeier' : 'Ohne Abschiedsfeier', f.get('feier') === '1' ? D.feier : 0]];
      const summe = p.reduce((a, b) => a + b[1], 0);
      $('#posten').replaceChildren(...p.flatMap(([n, w]) => {
        const dt = document.createElement('dt'), dd = document.createElement('dd');
        dt.textContent = n; dd.textContent = w ? euro(w) : 'enthalten'; return [dt, dd];
      }));
      $('#fremd').textContent = art.fremd;
      $('.skala').style.setProperty('--s', klemme((summe - D.min) / (D.max - D.min)));
      const von = stand || summe, t0 = performance.now(); stand = summe; cancelAnimationFrame(lauf);
      const tick = t => { const k = klemme((t - t0) / 600); $('#summe').value = euro(von + (summe - von) * (1 - (1 - k) ** 3)); anstoss(); if (k < 1) lauf = requestAnimationFrame(tick); };
      lauf = requestAnimationFrame(tick);
    };
    r.addEventListener('change', rechne);
    const vor = new URLSearchParams(location.search).get('art');
    if (vor && D.arten[vor]) r.elements.art.value = vor;
    rechne();
  }

  /* Fristenrechner */
  $('#todeszeit')?.addEventListener('change', e => {
    const t = new Date(e.target.value); if (isNaN(t)) return;
    const plus = h => new Date(t.getTime() + h * 36e5), tag = { weekday: 'long', day: 'numeric', month: 'long' };
    $('#f36').textContent = 'bis ' + plus(36).toLocaleString('de-DE', { ...tag, hour: '2-digit', minute: '2-digit' }) + ' Uhr';
    $('#f10').textContent = 'bis ' + plus(240).toLocaleDateString('de-DE', tag);
  });

  /* Trauerkarte zum Mitschreiben */
  $$('[data-probe]').forEach(i => i.addEventListener('input', () => { $(i.dataset.probe).textContent = i.value || i.placeholder; }));

  /* Formulare: Beispielseite, es wird nichts uebertragen */
  $$('form[data-beispiel]').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault(); const m = $('.meldung', f); m.hidden = false; m.focus();
  }));
  $('#drucken')?.addEventListener('click', () => print());

  addEventListener('scroll', anstoss, { passive: true });
  const neu = () => { messen(); zeichne(); };
  addEventListener('resize', neu);
  const start = () => { neu(); if (location.hash) springe(location.hash.slice(1), false); };
  document.fonts.ready.then(start); addEventListener('load', start);
  new ResizeObserver(neu).observe($('main'));
  neu();
})();

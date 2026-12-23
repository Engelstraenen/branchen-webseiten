/* Scrollweg → Zustand des Hauses. Alle Übergänge sind reine Funktionen von q (Scrollweg in Bildschirmhöhen). */
(() => {
  const $ = (s, w = document) => w.querySelector(s), $$ = (s, w = document) => [...w.querySelectorAll(s)], I = JSON.parse($('#inhalt').textContent);
  const R = Object.fromEntries(I.raeume.map(r => [r.nr, r])), weg = $('.weg'), buehne = $('.buehne'), haus = $('.haus'), canvas = $('.haus3d');
  const klemm = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), von = (q, a, b) => klemm((q - a) / (b - a)), weich = t => t * t * (3 - 2 * t), mix = (a, b, t) => a + (b - a) * t;
  const euro = n => n.toLocaleString('de-DE') + ' €', plus = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n), kurz = d => d.toLocaleDateString('de-DE', { day: 'numeric', month: 'long' });
  /* Haltepunkte: [Anfang, Ende] der ruhigen Strecke je Kapitel */
  const HALT = { haus: [0, .35], fenster: [1.3, 2.3], blick: [3.5, 4.4], zimmer: [5.3, 6.3], schnitt: [7.2, 8.4], garten: [9.6, 10.7], bad: [11.7, 12.8], abend: [14, 15.6] }, ENDE = 15.6;
  weg.style.setProperty('--strecke', ENDE + 1);

  let H = 1, B = 1, q = 0, maus = [0, 0], mausZ = [0, 0], ort = '', wahl = I.start, paar = [...I.vergleich], teil = 0, sichtbar = true;
  let h = HausFlach(haus, { raeume: I.raeume, achsen: I.achsen });
  const F = Object.fromEntries($$('.foto').map(f => [f.dataset.f, f])), WORT = $$('.wort'), rahmen = $$('.rahmen'), decke = $('.decke');

  /* Freie Zimmer: feste Zufallsfolge je Zimmer und Tag, damit jede Woche gleich bleibt (Demo) */
  const heute = new Date(); heute.setHours(0, 0, 0, 0); let an, ab, woche;
  const frei = (nr, d) => { const t = Math.floor(d.getTime() / 864e5 / 2.6 + +nr * .37); let x = Math.imul(t ^ (+nr * 2654435), 1597334677); x = (x ^ (x >>> 15)) >>> 0; return x % 100 < ([5, 6].includes(d.getDay()) ? 46 : 66); };
  const naechte = () => ab ? Math.round((ab - an) / 864e5) : 1;
  const istFrei = nr => { for (let i = 0; i < naechte(); i++) if (!frei(nr, plus(an, i))) return false; return true; };
  /* Vorschlag: die ersten zwei Nächte ab übernächster Woche, in denen das Startzimmer frei ist */
  for (let i = 14; i < 60; i++) { an = plus(heute, i); ab = plus(an, 2); if (istFrei(wahl)) break; } woche = plus(an, -3);
  const nacht = (nr, d) => { const r = R[nr]; return Math.round((I.arten[r.art].preis + (r.etage - 1) * 20) * I.saison[d.getMonth()] * ([5, 6].includes(d.getDay()) ? 1.15 : 1) / 10) * 10; };
  const summe = nr => { let s = 0; for (let i = 0; i < naechte(); i++) s += nacht(nr, plus(an, i)); return s; };

  const lichter = () => h.licht(ort === 'schnitt' ? I.raeume.map(r => r.nr) : ort === 'abend' ? I.raeume.map(r => r.nr).filter(istFrei) : [wahl]);
  const zeige = () => {
    const r = R[wahl], a = I.arten[r.art], fr = istFrei(wahl), n = naechte(), nt = n === 1 ? '1 Nacht' : `${n} Nächte`, zahl = I.raeume.filter(x => istFrei(x.nr)).length;
    $$('.nr').forEach(s => s.value = wahl); rahmen[0].querySelector('b').textContent = `${a.name} ${wahl}, ${a.qm} m²`;
    $('.blick-titel').textContent = ['', 'Erster', 'Zweiter', 'Dritter', 'Vierter', 'Fünfter'][r.etage] + ' Stock, Seeseite'; $('.blick-text').textContent = I.hoehe[r.etage];
    $('.gross-nr').textContent = wahl; $('.z-name').textContent = `${a.name}, ${a.qm} m²`; $('.z-text').textContent = `${a.plus}. Bett ${a.bett}. Wände in ${I.toene[r.ton]}.`;
    $('.tage ol').innerHTML = [0, 1, 2, 3, 4, 5, 6].map(i => { const d = plus(woche, i), k = +d === +an ? 'an' : ab && +d === +ab ? 'ab' : ab && d > an && d < ab ? 'zw' : ''; return `<li class="${k}"><button type="button" data-d="${+d}" ${d < heute ? 'disabled' : ''} aria-pressed="${!!k}" aria-label="${d.toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' })}"><span>${d.toLocaleDateString('de-DE', { weekday: 'short' })}</span><b>${d.getDate()}</b></button></li>`; }).join('');
    $('.tage .z').disabled = woche <= heute;
    $('.hinweis').textContent = !ab ? `Anreise ${kurz(an)}. Und wann reisen Sie ab?` : `${zahl} von ${I.raeume.length} Zimmern sind frei, dort brennt Licht.`;
    $('.l-zimmer b').textContent = `${a.name} ${wahl}`; $('.l-zimmer span').textContent = fr ? `${a.qm} m², frei` : 'An diesen Tagen belegt'; $('.leiste').classList.toggle('belegt', !fr);
    $('.l-zeit b').textContent = ab ? `${kurz(an)} bis ${kurz(ab)}` : kurz(an); $('.l-zeit span').textContent = nt; $('.l-preis b').textContent = fr ? euro(summe(wahl)) : '–'; $('.l-preis span').textContent = 'mit Frühstück';
    $('.zeilen').innerHTML = [['Zimmer', `${a.name} ${wahl}, ${a.qm} m²`], ['Anreise', kurz(an)], ['Abreise', ab ? kurz(ab) : 'Noch offen'], [ab ? nt : 'Summe', !ab ? '–' : fr ? euro(summe(wahl)) : 'Belegt']].map(([x, y]) => `<div><dt>${x}</dt><dd>${y}</dd></div>`).join('');
    /* quer: ein Zimmer je Zeile, damit die Räume darüber frei bleiben; hochkant: ein Zimmer je Spalte */
    const Z = paar.map((x, i) => { const r = R[x], a = I.arten[r.art]; return [`<button type="button" data-teil="${i}" aria-pressed="${teil === i}">${x}</button>`, a.name, `${a.qm} m²`, I.toene[r.ton], a.bad, 'ab ' + euro(Math.round((a.preis + (r.etage - 1) * 20) * Math.min(...I.saison) / 10) * 10)]; });
    $('.vergleich').classList.toggle('quer', B / H > .75);
    $('.vergleich tbody').innerHTML = B / H > .75 ? Z.map(z => `<tr><th scope="row">${z[0]}</th>${z.slice(1).map(x => `<td>${x}</td>`).join('')}</tr>`).join('') : ['Zimmer', 'Art', 'Fläche', 'Wände', 'Bad', 'Preis'].map((t, i) => `<tr class="${i ? '' : 'kopfzeile'}"><th scope="row">${t}</th><td>${Z[0][i]}</td><td>${Z[1][i]}</td></tr>`).join('');
    paar.forEach((x, i) => rahmen[i].dataset.paar = x); lichter();
  };
  const waehle = nr => { if (!R[nr]) return; wahl = nr; zeige(); };

  /* Bild a so zuschneiden, dass es genau in der Öffnung o sitzt; t = 1 füllt das ganze Fenster */
  const oeffnung = (f, o, rund = 0) => { f.style.clipPath = `inset(${klemm(o.y, 0, H)}px ${klemm(B - o.x - o.b, 0, B)}px ${klemm(H - o.y - o.h, 0, H)}px ${klemm(o.x, 0, B)}px round ${rund}px ${rund}px 0 0)`; };
  const foto = (n, da, stil = 'none', deck = 1) => { const f = F[n]; f.style.visibility = da ? 'visible' : 'hidden'; if (!da) return f; f.style.opacity = deck; f.firstElementChild.style.transform = stil; f.style.clipPath = 'none'; f.style.transform = 'none'; return f; };
  const kapitel = () => { let k = 'haus'; for (const n in HALT) if (q >= HALT[n][0] - .45) k = n; return k; };

  /* Platz, den Leiste und Tabelle über dem Haus brauchen */
  const rand = (auf, abend, tief) => { const hoch = B / H < .75, flachB = H < 500, w = hoch ? (auf ? [.1, .4] : abend ? [.06, 0] : [0, 0]) : auf ? (flachB ? [.14, .4] : [.1, .33]) : abend ? (flachB ? [.34, .1] : [.2, .07]) : [0, 0]; return auf ? w.map(x => x * (1 - weich(klemm(tief * 1.6)))) : w; };
  const takt = zeit => {
    requestAnimationFrame(takt); if (!sichtbar) return;
    const zq = klemm((scrollY - weg.offsetTop) / H, 0, ENDE); q = Math.abs(zq - q) > 3 ? zq : mix(q, zq, .16);
    mausZ = mausZ.map((m, i) => mix(m, maus[i], .06)); const neu = kapitel();
    if (neu !== ort) { ort = neu; document.body.dataset.ort = ort; $$('.stock a').forEach(a => a.toggleAttribute('aria-current', a.hash === '#' + (ort === 'blick' ? 'fenster' : ort))); lichter(); }
    if (document.body.classList.contains('oben') !== q < .3) document.body.classList.toggle('oben', q < .3);
    /* Haus */
    const s = q < 7 ? weich(von(q, .25, 1.25)) + von(q, 2.3, 3.4) : 0, auf = q > 6 && q < 11 ? 1 : 0, tief = von(q, 8.4, 9.6), abend = q > 11.6;
    const atem = abend ? .1 * (1 - weich(von(q, 12.9, 13.9))) : 0;
    if (q < 3.45 || (q > 6.3 && q < 9.62) || q > 12.8) h.setze({ s: s + atem, nacht: abend ? 1 : 0, auf, tief: auf ? tief : 0, ziel: auf ? paar[teil] : wahl, rand: rand(auf, abend, tief), maus: mausZ, zeit });
    haus.style.transform = abend ? `translateY(${(1 - weich(von(q, 12.8, 13.9))) * 100}%)` : 'none';
    /* Durchs Fenster: das Foto sitzt in der Öffnung, bis sie das Bild füllt */
    const fb = foto('blick', q > 2.75 && q < 5.25, `scale(${mix(1.16, 1, weich(von(q, 2.75, 4)))}) translate(${mausZ[0] * -1.2}%,${mausZ[1] * -.8}%)`, von(q, 2.75, 3.1)); if (q > 2.75 && q < 3.4) oeffnung(fb, h.ort(wahl, 'mitte'));
    /* Rückwärts ins Zimmer: die Balkontür der Suite war eben noch das ganze Bild */
    const zu = weich(von(q, 4.4, 5.3)), tz = mix(B / H < .75 ? 2.1 : 4.6, 1, zu), raus = weich(von(q, 6.3, 7.1));
    const fs = foto('suite', q > 4.4 && q < 7.1, `scale(${tz}) translate(${mausZ[0] * -.8 * zu}%,0)`, von(q, 4.4, 4.75) * (1 - von(q, 6.95, 7.1))); fs.firstElementChild.style.transformOrigin = '52.5% 47%';
    if (raus > 0 && q < 7.1) { const o = h.ort(paar[teil]), z = { x: mix(0, o.x, raus), y: mix(0, o.y, raus), b: mix(B, o.b, raus), h: mix(H, o.h, raus) }; const m = Math.max(z.b / B, z.h / H); fs.firstElementChild.style.transform = `translate(${z.x + z.b / 2 - B / 2}px,${z.y + z.h / 2 - H / 2}px) scale(${m})`; fs.firstElementChild.style.transformOrigin = '50% 50%'; oeffnung(fs, z); }
    /* Wintergarten im Mittelbogen, dann eine Decke tiefer ins Badehaus, von dort hinauf aus dem Wasser */
    const runter = weich(von(q, 10.7, 11.7)), hinauf = weich(von(q, 12.8, 13.9));
    const fg = foto('garten', q > 8.95 && runter < 1, `scale(${mix(1.14, 1, weich(von(q, 9, 10.2)))}) translate(${mausZ[0] * -1}%,0)`, von(q, 8.95, 9.2)); if (q > 8.95 && q < 9.6) { const o = h.ort('bogen'); oeffnung(fg, o, Math.max(0, o.b / 2 * (1 - von(q, 9.35, 9.6)))); } fg.style.transform = `translateY(${-runter * 108}%)`;
    const fd = foto('bad', runter > 0 && hinauf < 1, `scale(1.05) translate(${mausZ[0] * -1.4}%,${mausZ[1] * -1}%)`); fd.style.transform = `translateY(${(1 - runter) * 108 - hinauf * 100}%)`;
    decke.style.transform = `translateY(${((1 - runter) * 1.08 - .08) * H}px)`; decke.style.visibility = runter > 0 && runter < 1 ? 'visible' : 'hidden';
    /* Rahmen am Fenster */
    const zeig = ort === 'schnitt' && q > 7 && q < 8.45 ? 2 : (ort === 'fenster' && q > 1 && q < 2.75) || (ort === 'abend' && q > 13.85) ? 1 : 0;
    rahmen.forEach((r, i) => { const da = i < zeig; r.classList.toggle('an', da); if (!da) return; const nr = zeig === 2 ? paar[i] : wahl, o = h.ort(nr); r.style.transform = `translate(${o.x}px,${o.y}px)`; r.firstElementChild.style.width = o.b + 'px'; r.firstElementChild.style.height = o.h + 'px'; r.lastElementChild.style.transform = `translate(${klemm(o.b / 2, 90 - o.x, B - 90 - o.x)}px,${zeig === 2 ? 0 : o.h + 8}px) translateX(-50%)`; const t = `${I.arten[R[nr].art].name} ${nr}, ${I.arten[R[nr].art].qm} m²`; if (r.lastElementChild.textContent !== t) r.lastElementChild.textContent = t; });
    WORT.forEach(w => { const [a, b] = HALT[w.dataset.w], letzte = w.dataset.w === 'abend', d = w.dataset.w === 'haus' ? 1 - von(q, .2, .6) : von(q, a - .3, a) * (letzte ? 1 : 1 - von(q, b, b + .25)); w.style.opacity = d; w.style.visibility = d > .02 ? 'visible' : 'hidden'; if (w.dataset.w !== 'haus') w.style.transform = `translateY(${(1 - d) * -22}px)`; });
  };

  /* Bedienung */
  const messen = () => { B = buehne.clientWidth; H = buehne.clientHeight; h.messen(); }; messen(); addEventListener('resize', () => { messen(); zeige(); });
  addEventListener('pointermove', e => { maus = [e.clientX / B - .5, e.clientY / H - .5]; if (e.pointerType === 'mouse' && e.target.closest('.buehne')) buehne.style.cursor = ['fenster', 'schnitt', 'abend'].includes(ort) && h.treffe(e.clientX, e.clientY) ? 'pointer' : ''; }, { passive: true });
  buehne.addEventListener('click', e => { if (e.target.closest('button,a,select,label,table,.leiste')) return; if (!['haus', 'fenster', 'schnitt', 'abend'].includes(ort)) return; const y = e.clientY - buehne.getBoundingClientRect().top, nr = h.treffe(e.clientX, y); if (!nr) return; if (ort === 'schnitt') { if (paar.includes(nr)) return; paar[teil] = nr; teil = 1 - teil; zeige(); } else waehle(nr); });
  $('.vergleich').onclick = e => { const b = e.target.closest('button'); if (b) { teil = +b.dataset.teil; zeige(); } };
  $$('.nr').forEach(s => s.onchange = () => waehle(s.value));
  $('.tage').onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.classList.contains('z') || b.classList.contains('v')) woche = plus(woche, b.classList.contains('v') ? 7 : -7); else { const d = new Date(+b.dataset.d); if (ab || d <= an) { an = d; ab = null; } else ab = d; } const f = b.dataset.d; zeige(); if (f) $(`[data-d="${f}"]`).focus({ preventScroll: true }); };
  const TEXT = { morgen: 'Von sieben bis elf. Die Sonne kommt über den Berg und steht dann genau in der Kuppel.', nachmittag: 'Von 14 bis 17 Uhr. Kuchen vom Wagen, Tee in der Kanne, Zeitung am Stock.', abend: 'Ab 18:30 Uhr. Fünf Gänge, dazu Fisch aus dem See, wenn die Fischer etwas gefangen haben.' };
  const zeiten = $$('.zeiten button'), zeitWahl = v => { zeiten.forEach(b => b.setAttribute('aria-pressed', b.value === v)); F.garten.dataset.zeit = v; $('.g-text').textContent = TEXT[v]; }; zeiten.forEach(b => b.onclick = () => zeitWahl(b.value)); zeitWahl('abend');
  const menue = $('.menue'); $('.menue-knopf').onclick = () => menue.showModal(); $('.menue-zu').onclick = () => menue.close();
  const springe = (id, sanft) => { if (!HALT[id]) return false; scrollTo({ top: weg.offsetTop + (HALT[id][0] + (id === 'haus' ? 0 : .12)) * H, behavior: sanft && Math.abs(scrollY / H - HALT[id][0]) < 3 ? 'smooth' : 'instant' }); return true; };
  document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (!a) return; if (menue.open) menue.close(); if (springe(a.hash.slice(1), true)) { e.preventDefault(); history.replaceState(null, '', a.hash); } });
  const ausLink = new URLSearchParams(location.search).get('zimmer'); if (R[ausLink]) waehle(ausLink);
  if (location.hash) springe(location.hash.slice(1)); new IntersectionObserver(([x]) => { sichtbar = x.isIntersecting; h.halt(!sichtbar); }).observe(weg);
  new IntersectionObserver(([x]) => document.body.classList.toggle('auf-papier', x.isIntersecting), { rootMargin: '0px 0px -92% 0px' }).observe($('.papier'));
  $('#anfrage').onsubmit = e => { e.preventDefault(); const f = e.target, m = $('.meldung'); m.classList.remove('ok'); if (!ab) return m.textContent = 'Bitte wählen Sie oben noch den Abreisetag.'; if (!istFrei(wahl)) return m.textContent = `Zimmer ${wahl} ist an diesen Tagen belegt. Bitte wählen Sie ein Fenster mit Licht.`; if (!f.elements.name.value.trim()) { f.elements.name.focus(); return m.textContent = 'Auf welchen Namen dürfen wir reservieren?'; } if (!f.elements.mail.value || !f.elements.mail.checkValidity()) { f.elements.mail.focus(); return m.textContent = 'Bitte prüfen Sie die E-Mail-Adresse.'; } m.classList.add('ok'); m.textContent = 'Das ist eine Demo: Es wurde nichts verschickt. In der echten Seite käme jetzt die Bestätigung.'; };

  /* Dampf: weiche Schwaden, die dem Finger ausweichen */
  { const c = $('.dampf'), g = c.getContext('2d'), puff = document.createElement('canvas'); puff.width = puff.height = 128; const pg = puff.getContext('2d'), v = pg.createRadialGradient(64, 64, 0, 64, 64, 64); v.addColorStop(0, 'rgba(236,244,238,.5)'); v.addColorStop(.5, 'rgba(236,244,238,.18)'); v.addColorStop(1, 'rgba(236,244,238,0)'); pg.fillStyle = v; pg.fillRect(0, 0, 128, 128);
    const P = Array.from({ length: 46 }, (_, i) => ({ x: (i * .618) % 1, y: .35 + (i * .377) % .7, r: .16 + (i * .271) % .2, vx: 0, vy: 0, a: i })); let px = -9, py = -9, pt = 0;
    c.parentElement.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(); px = (e.clientX - r.left) / r.width; py = (e.clientY - r.top) / r.height; pt = 1; }, { passive: true });
    const mal = () => { requestAnimationFrame(mal); if (!sichtbar || q < 10.8 || q > 13.8) return; const b = c.width = Math.round(B / 3), hh = c.height = Math.round(H / 3), ar = b / hh; pt *= .97; for (const p of P) { const dx = (p.x - px) * ar, dy = p.y - py, d = Math.hypot(dx, dy) + .001; if (d < .26 && pt > .05) { p.vx += dx / d * .0022 * pt; p.vy += dy / d * .0022 * pt; } p.vx *= .95; p.vy *= .95; p.a += .004; p.x += p.vx + Math.sin(p.a) * .0003; p.y += p.vy - .0007; if (p.y < .1) { p.y = 1.1; p.x = Math.random(); } if (p.x < -.2) p.x = 1.2; if (p.x > 1.2) p.x = -.2; const r = p.r * hh * 2; g.globalAlpha = klemm((p.y - .1) * 1.6) * .46; g.drawImage(puff, p.x * b - r / 2, p.y * hh - r / 2, r, r); } }; mal(); }

  zeige(); requestAnimationFrame(takt);
  /* 3D-Haus erst nach dem ersten Bild laden, dann ohne Sprung übernehmen */
  if (I.haus3d) requestAnimationFrame(() => setTimeout(() => { const j = document.createElement('script'); j.src = I.haus3d; j.onload = () => { try { const d = Haus3D(canvas, { raeume: I.raeume, farben: I.farben, handy: B / H < .75 }); d.bereit.then(() => { h = window.HAUS = d; messen(); lichter(); document.body.classList.add('drei-d'); }, () => {}); } catch { /* flache Fassung bleibt */ } }; document.head.append(j); }, 60));
  window.FASSADE = { springe, waehle, stand: () => ({ q, ort, wahl, paar }) };
})();

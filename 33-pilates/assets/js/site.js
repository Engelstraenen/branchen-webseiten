/* HALTUNG Pilates – Technik-Fassung */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const mqMobile = matchMedia('(max-width: 900px)');
  const NS = 'http://www.w3.org/2000/svg';
  const svgEl = (n, a = {}) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); return e; };

  /* ---------- 24 Wirbel ---------- */
  const VERT = [];
  for (let i = 1; i <= 7; i++) VERT.push({ id: 'C' + i, seg: 'hals' });
  for (let i = 1; i <= 12; i++) VERT.push({ id: 'T' + i, seg: 'brust' });
  for (let i = 1; i <= 5; i++) VERT.push({ id: 'L' + i, seg: 'lende' });
  VERT[0].nick = 'Atlas'; VERT[1].nick = 'Axis';

  // S-Kurve: Halslordose, Brustkyphose, Lendenlordose (x-Versatz in px) und Breite
  const curveX = i => Math.round(Math.sin((i / 23) * Math.PI * 2 - .4) * 5);
  const width = i => Math.round(14 + (i / 23) * 14);

  const sections = $$('main > section[data-v]').filter((s, i, a) => a.findIndex(x => x.dataset.v === s.dataset.v) === i);
  const ranges = sections.map((s, i) => ({ el: s, from: +s.dataset.v, to: (sections[i + 1] ? +sections[i + 1].dataset.v : 25) - 1, name: s.dataset.name }));
  const rangeFor = v => ranges.find(r => v >= r.from && v <= r.to) || ranges[0];

  const list = $('#spineList');
  VERT.forEach((v, i) => {
    const r = rangeFor(i + 1);
    const li = document.createElement('li');
    if (i === 7 || i === 19) li.className = 'gap';
    li.style.setProperty('--x', curveX(i) + 'px');
    li.style.setProperty('--w', width(i) + 'px');
    const a = document.createElement('a');
    a.href = '#' + r.el.id;
    a.setAttribute('aria-label', `${v.id}${v.nick ? ' ' + v.nick : ''}: ${r.name}`);
    const lbl = document.createElement('span');
    lbl.className = 'lbl'; lbl.textContent = `${v.id} · ${r.name}`; lbl.setAttribute('aria-hidden', 'true');
    li.append(a, lbl); list.append(li);
  });
  const lis = $$('li', list);
  const spine = $('#spine'), spineNow = $('#spineNow'), dockNow = $('#dockNow'), dock = $('#dock'), hd = $('#hd');
  let lastV = -1;
  function setVert(v) {
    if (v === lastV) return; lastV = v;
    lis.forEach((li, i) => { li.classList.toggle('is-now', i === v - 1); li.classList.toggle('is-past', i < v - 1); });
    const vt = VERT[v - 1], r = rangeFor(v);
    spineNow.textContent = `${vt.id} · ${r.name}`;
    dockNow.textContent = `${vt.nick || vt.id} · ${r.name}`;
  }

  /* ---------- Hero: rote Linie entlang der Wirbelsäule ---------- */
  const heroPath = $('#heroPath'), heroDots = $('#heroDots');
  const L = heroPath.getTotalLength();
  heroPath.style.setProperty('--len', L);
  const dots = VERT.map((v, i) => {
    // Halswirbel enger, Lendenwirbel weiter auseinander
    const t = Math.pow(i / 23, 1.18);
    const p = heroPath.getPointAtLength(t * L);
    const c = svgEl('circle', { cx: p.x.toFixed(1), cy: p.y.toFixed(1), r: (2.6 + i * .06).toFixed(2) });
    heroDots.append(c); return { c, t };
  });
  // Handy: 9:16-Ausschnitt des Hero-Bildes (x0 = 0,755 · Breite − halbe Ausschnittbreite)
  const heroSvg = $('#heroSpine');
  const setVB = () => heroSvg.setAttribute('viewBox', mqMobile.matches ? '611 0 324 576' : '0 0 1024 576');
  setVB(); mqMobile.addEventListener('change', setVB);
  let drawStart = null;
  function drawHero(ts) {
    if (!drawStart) drawStart = ts;
    const k = clamp((ts - drawStart - 500) / 1900);
    const e = 1 - Math.pow(1 - k, 3);
    heroPath.style.setProperty('--draw', e);
    dots.forEach(d => d.c.classList.toggle('on', d.t <= e + .001 && e > 0));
    if (k < 1) requestAnimationFrame(drawHero);
  }
  requestAnimationFrame(drawHero);

  /* ---------- Scroll ---------- */
  const chaps = $$('.chap');
  const heroSec = $('.hero'), ft = $('.ft');
  let ticking = false;
  function onScroll() {
    ticking = false;
    const vh = innerHeight, y = scrollY;
    hd.classList.toggle('is-solid', y > vh * .6);
    const past = heroSec.getBoundingClientRect().bottom < vh * 1.4;
    spine.classList.toggle('is-on', past);
    spine.classList.toggle('is-hid', ft.getBoundingClientRect().top < vh * .9);
    dock.classList.toggle('is-on', past && !document.body.classList.contains('menu-open'));

    // aktiver Wirbel
    const mid = vh * .45;
    let cur = ranges[0];
    for (const r of ranges) if (r.el.getBoundingClientRect().top <= mid) cur = r;
    const rect = cur.el.getBoundingClientRect();
    const p = clamp((mid - rect.top) / Math.max(rect.height, 1));
    const n = cur.to - cur.from + 1;
    setVert(Math.min(cur.to, cur.from + Math.floor(p * n)));

    if (!mqMobile.matches) {
      for (const s of chaps) {
        const b = s.getBoundingClientRect();
        if (b.bottom < -vh || b.top > vh * 1.2) continue;
        const inn = clamp((vh - b.top) / vh);
        const prog = clamp(-b.top / Math.max(b.height - vh, 1));
        const t = clamp((inn - .55) / .35);
        const nx = s.nextElementSibling;
        const out = nx && nx.classList.contains('chap') ? clamp((vh - nx.getBoundingClientRect().top) / vh) : 0;
        s.style.setProperty('--out', out.toFixed(4));
        s.style.setProperty('--in', inn.toFixed(4));
        s.style.setProperty('--p', prog.toFixed(4));
        s.style.setProperty('--t', Math.min(1, t).toFixed(3));
      }
    }
  }
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener('resize', onScroll);
  mqMobile.addEventListener('change', () => { chaps.forEach(s => ['--in', '--p', '--t', '--out'].forEach(k => s.style.removeProperty(k))); onScroll(); });
  onScroll();

  /* ---------- Menü ---------- */
  const burger = $('#burger'), mnav = $('#mnav');
  function menu(open) {
    document.body.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen');
    mnav.setAttribute('aria-hidden', !open);
    document.documentElement.style.overflow = open ? 'hidden' : '';
    onScroll();
  }
  burger.addEventListener('click', () => menu(!document.body.classList.contains('menu-open')));
  $$('a', mnav).forEach(a => a.addEventListener('click', () => menu(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape' && document.body.classList.contains('menu-open')) { menu(false); burger.focus(); } });

  /* ---------- Anatomie ---------- */
  const SEG = {
    hals: { t: 'Halswirbelsäule · C1–C7', p: 'Der Kopf wiegt fünf bis sechs Kilo. Schiebt er beim Blick aufs Handy nach vorn, arbeitet der Nacken gegen einen langen Hebel. Wir trainieren die tiefen Halsbeuger und lösen die Schultern vom Ohr.', d: [['7', 'Wirbel, der erste heißt Atlas, der zweite Axis'], ['Ziel', 'Kopf über dem Brustkorb, nicht davor']] },
    brust: { t: 'Brustwirbelsäule · T1–T12', p: 'An jedem Brustwirbel hängt ein Rippenpaar. Deshalb wird dieser Abschnitt beim Sitzen schnell steif. Am Barrel und Reformer holen wir Streckung und Drehung zurück.', d: [['12', 'Wirbel, 12 Rippenpaare'], ['Ziel', 'Aufrichten ohne Hohlkreuz']] },
    lende: { t: 'Lendenwirbelsäule · L1–L5', p: 'Die fünf größten Wirbel tragen am meisten Last. Hier sitzen die meisten Bandscheibenprobleme, oft zwischen L4 und L5. Wir bauen Kraft von innen auf, bevor die Bewegung größer wird.', d: [['5', 'Wirbel, die kräftigsten der Säule'], ['Ziel', 'Stabil, dann beweglich']] },
    becken: { t: 'Kreuzbein & Becken', p: 'Kreuzbein und Steißbein sind verwachsen und zählen nicht zu den 24 freien Wirbeln. Sie sind das Fundament: Beckenboden, tiefe Bauchmuskeln und Gesäß arbeiten hier zusammen.', d: [['5', 'Kreuzbeinwirbel, zu einem Knochen verschmolzen'], ['Ziel', 'Neutrales Becken als Ausgangslage']] }
  };
  // Klammer am Modell: y-Bereiche im Bild (gemessen am Startbild S2, 2048 × 1136)
  const anat = $('#anatSvg');
  const SEGY = { hals: [50, 250], brust: [250, 610], lende: [610, 830], becken: [830, 1095] };
  const setAnatVB = () => anat.setAttribute('viewBox', mqMobile.matches ? '1020 0 909 1136' : '0 0 2048 1136');
  setAnatVB(); mqMobile.addEventListener('change', setAnatVB);
  function drawBracket(k) {
    const [a, b] = SEGY[k], x = 1555;
    anat.innerHTML = '';
    anat.append(svgEl('path', { class: 'br', pathLength: 1, d: `M${x - 26} ${a} H${x} V${b} H${x - 26}` }));
    const t = svgEl('text', { x: x + 26, y: (a + b) / 2 + 12 });
    t.textContent = { hals: 'C1–C7', brust: 'T1–T12', lende: 'L1–L5', becken: 'Kreuzbein' }[k];
    anat.append(t);
  }
  function selSeg(k) {
    $$('#anatFig [role=tab]').forEach(b => b.setAttribute('aria-selected', b.dataset.seg === k));
    drawBracket(k);
    const s = SEG[k];
    $('#seg').innerHTML = `<h3>${s.t}</h3><p>${s.p}</p><dl>${s.d.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl>`;
  }
  $$('#anatFig [role=tab]').forEach(b => {
    b.addEventListener('click', () => selSeg(b.dataset.seg));
    b.addEventListener('keydown', e => {
      const tabs = $$('#anatFig [role=tab]'), i = tabs.indexOf(b);
      if (['ArrowRight','ArrowLeft','ArrowDown','ArrowUp'].includes(e.key)) { e.preventDefault(); const fw = e.key === 'ArrowRight' || e.key === 'ArrowDown'; const n = tabs[(i + (fw ? 1 : tabs.length - 1)) % tabs.length]; n.focus(); selSeg(n.dataset.seg); }
    });
  });
  selSeg('hals');

  /* ---------- Einblenden + Zähler ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const t = e.target; io.unobserve(t);
    if (t.id === 'stat') {
      $$('.bar', t).forEach(b => b.style.setProperty('--go', 1));
      $$('[data-count]', t).forEach(n => {
        const to = +n.dataset.count, t0 = performance.now();
        const step = ts => { const k = clamp((ts - t0) / 1400); n.textContent = (to * (1 - Math.pow(1 - k, 3))).toFixed(1).replace('.', ',') + ' %'; if (k < 1) requestAnimationFrame(step); };
        requestAnimationFrame(step);
      });
    } else t.classList.add('in');
  }), { threshold: .35 });
  io.observe($('#stat'));
  $$('.reveal').forEach((el, i) => { el.style.transitionDelay = (i % 4) * 90 + 'ms'; io.observe(el); });

  /* ---------- Geräte ---------- */
  const GEAR = [
    { k: 'reformer', n: 'Reformer', s: 'Schlitten auf Schienen', h: 'Reformer', p: 'Ein Schlitten rollt auf Schienen, Federn ziehen ihn zurück. Liegen, knien, stehen: über 100 Übungen auf einem Gerät. Bei uns stehen sechs davon.', li: [['Federn', '5, einzeln zuschaltbar'], ['Gut für', 'Einstieg, Kraft, Kontrolle'], ['Bei uns', 'Gruppe bis 6']],
      svg: `<path class="ln draw" pathLength="1" d="M40 210 H760 M60 210 V240 M740 210 V240"/><path class="ln draw" pathLength="1" d="M60 196 H740"/><rect class="ln draw" pathLength="1" x="300" y="150" width="220" height="36" rx="8"/><path class="ln draw" pathLength="1" d="M330 150 V118 M352 150 V118 M318 118 H364"/><path class="ln draw" pathLength="1" d="M680 196 V120 Q680 96 704 96 H720"/><path class="ln draw" pathLength="1" d="M80 196 V104 M80 104 H120"/>`, springs: true },
    { k: 'cadillac', n: 'Cadillac', s: 'Tower · Trapeze Table', h: 'Cadillac', p: 'Eine Liege in einem Stahlrahmen, oben eine Trapezstange, an den Seiten Federn auf verschiedenen Höhen. Der Zug kann helfen statt bremsen. Deshalb arbeiten wir hier mit Reha und Einsteigern.', li: [['Federn', 'Arm-, Bein-, Push-Through'], ['Gut für', 'Reha, Mobilität, 1 : 1'], ['Bei uns', 'Privat & Reha']],
      svg: `<path class="ln draw" pathLength="1" d="M120 240 V60 H680 V240 M120 160 H680"/><rect class="ln draw" pathLength="1" x="120" y="160" width="560" height="26" rx="6"/><path class="ln draw" pathLength="1" d="M300 60 V92 M500 60 V92 M300 92 H500"/><path class="sp draw" pathLength="1" d="M660 72 l-10 6 l20 6 l-20 6 l20 6 l-20 6 l10 6"/><path class="sp draw" pathLength="1" d="M140 72 l10 6 l-20 6 l20 6 l-20 6 l20 6 l-10 6"/>` },
    { k: 'chair', n: 'Wunda Chair', s: 'Kasten mit Pedal', h: 'Wunda Chair', p: 'Ein gepolsterter Kasten, vorne ein Pedal auf Federn. Klein, aber unbequem ehrlich: Auf dem Chair merkt man sofort, welche Seite schwächer ist.', li: [['Federn', '2, Pedal geteilt möglich'], ['Gut für', 'Beine, Gleichgewicht, Schultern'], ['Bei uns', 'Tower-Kurs & Privat']],
      svg: `<rect class="ln draw" pathLength="1" x="300" y="80" width="200" height="160" rx="6"/><path class="ln draw" pathLength="1" d="M300 196 L220 170 L214 186 L300 214"/><path class="sp draw" pathLength="1" d="M310 226 l12 -8 l12 8 l12 -8 l12 8 l12 -8 l12 8"/><path class="ln draw" pathLength="1" d="M270 240 H530"/>` },
    { k: 'barrel', n: 'Ladder Barrel', s: 'Leiter und Rundung', h: 'Ladder Barrel', p: 'Eine gepolsterte Halbrolle, gegenüber eine Holzleiter. Man liegt über der Rundung und öffnet den Brustkorb, Wirbel für Wirbel. Das Gerät für steife Rücken.', li: [['Federn', 'keine, Abstand verstellbar'], ['Gut für', 'Streckung, Seitbeuge, Hüfte'], ['Bei uns', 'Rücken-Kurse']],
      svg: `<path class="ln draw" pathLength="1" d="M420 240 V140 A120 120 0 0 1 660 140 V240 Z"/><path class="ln draw" pathLength="1" d="M160 240 V70 M240 240 V70 M160 100 H240 M160 140 H240 M160 180 H240 M160 220 H240"/><path class="ln draw" pathLength="1" d="M240 230 H420"/>` },
    { k: 'matte', n: 'Matte', s: 'Das Original', h: 'Matte', p: 'Joseph Pilates hat mit 34 Mattenübungen angefangen. Ohne Federn fehlt die Hilfe, also ist die Matte schwerer, als sie aussieht. Jede Gerätestunde baut darauf auf.', li: [['Übungen', '34 Originale'], ['Gut für', 'Rumpf, Zuhause, Basis'], ['Bei uns', 'Teil jeder Ausbildung']],
      svg: `<path class="ln draw" pathLength="1" d="M100 230 L700 230 L740 250 L140 250 Z"/><circle class="ln draw" pathLength="1" cx="560" cy="196" r="22"/><path class="sp draw" pathLength="1" d="M540 204 Q440 196 360 220 Q300 230 220 226"/>` }
  ];
  const gearList = $('#gearList'), gearDraw = $('#gearDraw'), gearInfo = $('#gearInfo');
  const SPR = [['Leicht', 'eine gelbe Feder: Arme, Feinarbeit'], ['Mittel', 'blau + rot: die meisten Liegeübungen'], ['Kräftig', 'zwei rote + blau: Beinarbeit'], ['Schwer', 'drei rote + grün: Springen, Sprints']];
  GEAR.forEach((g, i) => {
    const li = document.createElement('li');
    li.innerHTML = `<button role="tab" id="gt-${g.k}" aria-selected="${i === 0}" aria-controls="gearView" tabindex="${i === 0 ? 0 : -1}"><span class="n">0${i + 1}</span><span>${g.n}</span><small>${g.s}</small></button>`;
    gearList.append(li);
  });
  function showGear(i) {
    const g = GEAR[i];
    $$('button', gearList).forEach((b, j) => { b.setAttribute('aria-selected', j === i); b.tabIndex = j === i ? 0 : -1; });
    gearDraw.innerHTML = `<svg viewBox="0 0 800 280" aria-hidden="true">${g.svg}</svg>`;
    gearInfo.innerHTML = `<div><h3>${g.h}</h3><p>${g.p}</p>${g.springs ? `<div class="springs"><label for="spr"><span>Federeinstellung</span><output id="sprOut">${SPR[1][0]}</output></label><input id="spr" type="range" min="0" max="3" value="1" aria-describedby="sprTxt"><p class="src" id="sprTxt">${SPR[1][1]}</p></div>` : ''}</div><ul>${g.li.map(([a, b]) => `<li><span>${a}</span><span>${b}</span></li>`).join('')}</ul>`;
    if (g.springs) {
      const r = $('#spr');
      const upd = () => { const v = +r.value; $('#sprOut').textContent = SPR[v][0]; $('#sprTxt').textContent = SPR[v][1] + '. Farben je Hersteller verschieden.'; const sl = gearDraw.querySelector('rect'); if (sl) sl.setAttribute('x', 300 + (3 - v) * 40 - 60); };
      r.addEventListener('input', upd); upd();
    }
  }
  $$('button', gearList).forEach((b, i) => {
    b.addEventListener('click', () => showGear(i));
    b.addEventListener('keydown', e => {
      const n = GEAR.length; let j = null;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') j = (i + 1) % n;
      if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') j = (i + n - 1) % n;
      if (j !== null) { e.preventDefault(); $$('button', gearList)[j].focus(); showGear(j); }
    });
  });
  showGear(0);

  /* ---------- Kursplan ---------- */
  const DAYS = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
  const K = { einstieg: 'Einstieg', ruecken: 'Rücken am Reformer', flow: 'Reformer Flow', schwanger: 'Prä/Postnatal', tower: 'Tower & Chair' };
  const PLAN = [
    [['07:15', 'flow', 5], ['09:30', 'schwanger', 2], ['12:15', 'ruecken', 6], ['18:00', 'einstieg', 4], ['19:15', 'flow', 6]],
    [['07:15', 'ruecken', 3], ['10:00', 'tower', 2], ['17:45', 'flow', 5], ['19:00', 'ruecken', 4]],
    [['07:15', 'flow', 6], ['09:30', 'schwanger', 3], ['12:15', 'einstieg', 2], ['18:00', 'ruecken', 5], ['19:15', 'flow', 3]],
    [['07:15', 'einstieg', 1], ['10:00', 'tower', 3], ['17:45', 'ruecken', 6], ['19:00', 'flow', 4]],
    [['07:15', 'flow', 4], ['12:15', 'ruecken', 2], ['16:30', 'schwanger', 1], ['18:00', 'flow', 6]],
    [['09:00', 'einstieg', 3], ['10:15', 'flow', 5], ['11:30', 'ruecken', 4], ['12:45', 'tower', 1]]
  ];
  const week = $('#week');
  const today = new Date(); const mon = new Date(today); mon.setDate(today.getDate() - ((today.getDay() + 6) % 7) + (today.getDay() === 0 ? 1 : 0));
  PLAN.forEach((slots, d) => {
    const dt = new Date(mon); dt.setDate(mon.getDate() + d);
    const col = document.createElement('div'); col.className = 'day';
    col.innerHTML = `<h3>${DAYS[d]}<small>${dt.toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit' })}</small></h3>`;
    slots.forEach(([t, k, taken]) => {
      const max = k === 'schwanger' || k === 'tower' ? 4 : 6, free = max - taken;
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'slot' + (free === 0 ? ' full' : ''); b.dataset.k = k;
      b.disabled = free === 0;
      b.setAttribute('aria-label', `${DAYS[d]} ${t} Uhr, ${K[k]}, ${free === 0 ? 'ausgebucht' : free + ' von ' + max + ' Plätzen frei'}`);
      b.innerHTML = `<span class="t">${t}</span><span class="k">${K[k]}</span><span class="seats" aria-hidden="true">${'<i></i>'.repeat(taken)}${'<i class="f"></i>'.repeat(free)}<span class="fr">${free === 0 ? 'voll' : free + ' frei'}</span></span>`;
      b.addEventListener('click', () => {
        $$('.slot', week).forEach(s => s.classList.remove('is-pick'));
        b.classList.add('is-pick');
        $('#bookPick').innerHTML = `<span>Gewählte Stunde</span><b>${DAYS[d]} ${dt.toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit' })}, ${t} Uhr · ${K[k]}</b><a class="link" href="#buchen">Weiter zur Anfrage</a>`;
        $('#planNote').textContent = `${DAYS[d]} ${t} Uhr vorgemerkt.`;
      });
      col.append(b);
    });
    week.append(col);
  });
  const note = document.createElement('p'); note.id = 'planNote'; note.className = 'vh'; note.setAttribute('aria-live', 'polite'); week.after(note);
  $$('#filters button').forEach(f => f.addEventListener('click', () => {
    $$('#filters button').forEach(x => x.setAttribute('aria-pressed', x === f));
    $$('.slot', week).forEach(s => { s.hidden = f.dataset.f !== 'alle' && s.dataset.k !== f.dataset.f; });
  }));

  /* ---------- Preisrechner ---------- */
  const freq = $('#freq');
  function calc() {
    const w = +freq.value, n = Math.round(w * 4.33);
    $('#freqOut').textContent = (w === .5 ? 'alle zwei Wochen' : String(w).replace('.', ',') + '×');
    const opts = [];
    opts.push({ c: n * 39, t: 'Einzelstunden' });
    opts.push({ c: n * 35, t: '10er-Karte (35 € je Stunde)' });
    if (n <= 4) opts.push({ c: 139, t: 'Abo 4 × im Monat' });
    if (n <= 8) opts.push({ c: 249, t: 'Abo 8 × im Monat' });
    if (n > 4) opts.push({ c: 139 + (n - 4) * 35, t: 'Abo 4 + 10er-Karte' });
    if (n > 8) opts.push({ c: 249 + (n - 8) * 35, t: 'Abo 8 + 10er-Karte' });
    const best = opts.sort((a, b) => a.c - b.c)[0];
    $('#calcOut').textContent = best.c.toLocaleString('de-DE') + ' €';
    $('#calcWhy').textContent = `Am günstigsten: ${best.t}.` + (n <= 2 ? ' Bei so wenigen Stunden lohnt kein Abo.' : '');
    $('#calcPer').textContent = (best.c / n).toLocaleString('de-DE', { maximumFractionDigits: 2, minimumFractionDigits: 2 }) + ' €';
    $('#calcN').textContent = n;
  }
  freq.addEventListener('input', calc); calc();

  /* ---------- Bewerbung in 60 Sekunden ---------- */
  const ap = $('#applyForm'); let step = 1;
  ap.addEventListener('submit', e => {
    e.preventDefault();
    if (step === 3) {
      const req = $$('[required]', ap).filter(i => !i.value.trim());
      if (req.length) { req[0].focus(); req[0].setAttribute('aria-invalid', 'true'); return; }
      $('#applyDone').hidden = false; $('#applyBtn').disabled = true; return;
    }
    step++;
    $$('.step', ap).forEach(s => s.hidden = +s.dataset.step !== step);
    $$('.steps i', ap).forEach((s, i) => s.classList.toggle('on', i < step));
    $('#applyBtn').textContent = step === 3 ? 'Bewerbung abschicken' : 'Weiter';
    $(`.step[data-step="${step}"] input, .step[data-step="${step}"] select`, ap)?.focus();
  });

  /* ---------- Probestunde ---------- */
  $('#bookForm').addEventListener('submit', e => {
    e.preventDefault();
    const f = e.target, miss = $$('[required]', f).filter(i => !i.value.trim() || (i.type === 'email' && !i.validity.valid));
    $$('[required]', f).forEach(i => i.removeAttribute('aria-invalid'));
    if (miss.length) { miss.forEach(i => i.setAttribute('aria-invalid', 'true')); miss[0].focus(); return; }
    const pick = $('#bookPick b').textContent;
    const d = $('#bookDone'); d.hidden = false;
    d.innerHTML = `<b>Fast geschafft, ${f.name.value.split(' ')[0]}.</b> In einer echten Seite käme jetzt die Bestätigung an ${f.mail.value}${pick.startsWith('Noch') ? '' : ' für ' + pick}. Dies ist eine Demo, es wurde nichts gesendet.`;
  });

  /* ---------- Stimmen ---------- */
  const rvs = $$('.rv'); let rvI = 0;
  if (rvs.length > 1) setInterval(() => { if (document.hidden) return; rvs[rvI].classList.remove('on'); rvI = (rvI + 1) % rvs.length; rvs[rvI].classList.add('on'); }, 6500);
})();

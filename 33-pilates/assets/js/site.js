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

  /* ---------- Geräte: technische Seitenansichten ----------
     Jede Zeichnung ist ein Patentplan in Nutzer-Einheiten: viewBox 1000 × 460, Boden bei y = 410.
     Konturen (.draw) zeichnen sich per stroke-dashoffset nacheinander auf (ca. 0,9 s),
     Flächen (.face) und Beschriftungen (.txt) blenden danach ein.
     Ochsenblut nur für Federn (.sp) und Bewegungspfeile (.mv).
     Laptop: Hinweise als Text mit Führungslinie. Handy: eigener Bildausschnitt (vbM),
     nummerierte Marken in der Zeichnung, Klartext als Legende darunter. */
  const GZ = (() => {
    const r = n => Math.round(n * 10) / 10;
    const P = (x, y) => `${r(x)} ${r(y)}`;
    const ln = (d, c = '') => `<path class="draw${c ? ' ' + c : ''}" pathLength="1" d="${d}"/>`;
    const face = (d, c = '') => `<path class="face${c ? ' ' + c : ''}" d="${d}"/>`;
    const part = (d, c = '') => face(d, c) + ln(d);
    const wood = d => face(d) + face(d, 'hatch') + ln(d);
    const tube = (d, w = '') => ln(d, 'tube' + w) + ln(d, 'tube-in' + w);
    const box = (x, y, w, h, k = 0) => k
      ? `M${x + k} ${y}H${x + w - k}A${k} ${k} 0 0 1 ${x + w} ${y + k}V${y + h - k}A${k} ${k} 0 0 1 ${x + w - k} ${y + h}H${x + k}A${k} ${k} 0 0 1 ${x} ${y + h - k}V${y + k}A${k} ${k} 0 0 1 ${x + k} ${y}Z`
      : `M${x} ${y}H${x + w}V${y + h}H${x}Z`;
    const ring = (cx, cy, k) => `M${r(cx - k)} ${r(cy)}A${k} ${k} 0 1 0 ${r(cx + k)} ${r(cy)}A${k} ${k} 0 1 0 ${r(cx - k)} ${r(cy)}Z`;
    const oval = (cx, cy, rx, ry, rot) => {
      const a = rot * Math.PI / 180, dx = Math.cos(a) * rx, dy = Math.sin(a) * rx;
      return `M${P(cx - dx, cy - dy)}A${rx} ${ry} ${rot} 1 0 ${P(cx + dx, cy + dy)}A${rx} ${ry} ${rot} 1 0 ${P(cx - dx, cy - dy)}Z`;
    };
    const poly = pts => 'M' + pts.map(p => P(p[0], p[1])).join('L') + 'Z';
    // Verjüngte Kapsel (Gliederpuppe, Rohre): Mittelpunkt 1 → 2, Radien r1 → r2
    const caps = (x1, y1, x2, y2, r1, r2) => {
      const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, nx = -uy, ny = ux;
      return `M${P(x1 + nx * r1, y1 + ny * r1)}L${P(x2 + nx * r2, y2 + ny * r2)}A${r2} ${r2} 0 0 0 ${P(x2 - nx * r2, y2 - ny * r2)}L${P(x1 - nx * r1, y1 - ny * r1)}A${r1} ${r1} 0 0 0 ${P(x1 + nx * r1, y1 + ny * r1)}Z`;
    };
    // Zugfeder als Zickzack zwischen zwei Haken
    const coil = (x1, y1, x2, y2, a = 3.4, p = 7) => {
      const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, nx = -uy, ny = ux;
      const lead = Math.min(10, L * .14), n = Math.max(2, Math.round((L - 2 * lead) / p)), st = (L - 2 * lead) / n;
      const at = (s, o) => P(x1 + ux * s + nx * o, y1 + uy * s + ny * o);
      let d = `M${at(0, 0)}L${at(lead, 0)}`;
      for (let i = 0; i < n; i++) d += `L${at(lead + st * (i + .5), i % 2 ? -a : a)}`;
      return d + `L${at(L - lead, 0)}L${at(L, 0)}`;
    };
    const spring = (x1, y1, x2, y2, a, p) => `<g class="sp">${ln(coil(x1, y1, x2, y2, a, p))}${ln(ring(x1, y1, 2.4))}${ln(ring(x2, y2, 2.4))}</g>`;
    const head = (x, y, ang, s = 11) => `M${P(x + Math.cos(ang + 2.7) * s, y + Math.sin(ang + 2.7) * s)}L${P(x, y)}L${P(x + Math.cos(ang - 2.7) * s, y + Math.sin(ang - 2.7) * s)}`;
    const floor = (x1, x2) => {
      let t = '';
      for (let x = x1 + 10; x < x2; x += 16) t += `M${x} 412l-9 9`;
      return ln(`M${x1} 410H${x2}`) + ln(t, 'thin');
    };
    const txt = (x, y, label, c, anchor = 'middle', rot, off = 0) => {
      const lines = label.split('|');
      const sp = lines.map((l, i) => `<tspan x="${x}" dy="${i ? 1.2 : r(off - (lines.length - 1) * .6)}em">${l}</tspan>`).join('');
      return `<text class="txt ${c}" x="${x}" y="${y}" text-anchor="${anchor}"${rot ? ` transform="rotate(${rot} ${x} ${y})"` : ''}>${sp}</text>`;
    };
    // Maßkette waagerecht: o1/o2 = y der Bauteilkanten, Hilfslinien laufen 7 E über die Maßlinie, Maßzahl unterbricht die Linie (Hof per paint-order)
    const dimH = (x1, x2, y, label, o1, o2) => {
      const ext = (x, o) => o > y ? `M${x} ${o - 5}V${y - 7}` : `M${x} ${o + 5}V${y + 7}`;
      return ln(ext(x1, o1) + ext(x2, o2), 'thin') + ln(`M${x1 - 10} ${y}H${x2 + 10}`, 'thin')
        + ln(`M${x1 - 5} ${y + 5}L${x1 + 5} ${y - 5}M${x2 - 5} ${y + 5}L${x2 + 5} ${y - 5}`)
        + txt((x1 + x2) / 2, y, label.replace(' ', '\u202f'), 't-dim');
    };
    const dimV = (y1, y2, x, label, o1, o2) => {
      const ext = (yy, o) => o < x ? `M${o + 5} ${yy}H${x + 7}` : `M${o - 5} ${yy}H${x - 7}`;
      return ln(ext(y1, o1) + ext(y2, o2), 'thin') + ln(`M${x} ${y1 + 10}V${y2 - 10}`, 'thin')
        + ln(`M${x - 5} ${y1 + 5}L${x + 5} ${y1 - 5}M${x - 5} ${y2 + 5}L${x + 5} ${y2 - 5}`)
        + txt(x, (y1 + y2) / 2, label.replace(' ', '\u202f'), 't-dim', 'middle', -90);
    };
    // Hinweis: p = Punkt am Bauteil, t = Ende der Führungslinie (Laptop), s = Textseite (−1 links, 1 rechts), m = Marke (Handy)
    const callout = (c, i) => {
      const [px, py] = c.p, [tx, ty] = c.t, [mx, my] = c.m, s = c.s;
      return `<g class="co">${ln(`M${px} ${py}L${tx} ${ty}h${s * 16}`, 'thin co-d')}${ln(`M${px} ${py}L${mx} ${my}`, 'thin co-m')}`
        + `<circle class="txt dot" cx="${px}" cy="${py}" r="3"/>`
        + txt(tx + s * 22, ty, c.l, 't-co co-d', s < 0 ? 'end' : 'start')
        + `<g class="txt mk co-m"><circle cx="${mx}" cy="${my}" r="11.5"/><text x="${mx}" y="${my}">${i + 1}</text></g></g>`;
    };
    const defs = `<defs>
      <pattern id="gz-grid" width="20" height="20" patternUnits="userSpaceOnUse"><path class="grid-ln" d="M20 0H0V20"/></pattern>
      <pattern id="gz-wood" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path class="hatch-ln" d="M0 0V6"/></pattern>
      <clipPath id="gz-detail"><circle cx="170" cy="226" r="56"/></clipPath>
    </defs><rect class="grid" x="-200" y="-100" width="1400" height="660"/>`;

    /* --- 01 Reformer, 240 cm (3,5 E = 1 cm). Fußende links, Kopfende rechts. --- */
    const RF = { gear: 158, plate: 472, rows: [325, 334, 343, 352, 361] };
    const reformer = () => {
      const { gear, plate, rows } = RF;
      return floor(40, 960)
        + wood(box(98, 372, 24, 38)) + wood(box(488, 372, 24, 38)) + wood(box(878, 372, 24, 38))
        + face(box(140, 320, 424, 48), 'chalk')
        + part(box(150, 322, 8, 44, 1), 'ink')
        // ausgehängte Federn hängen locker an der Federleiste
        + `<g class="rf-off">${rows.map(y => `<g>${ln(coil(gear, y, gear + 66, y + 3, 2.6, 6), 'thin')}</g>`).join('')}</g>`
        // eingehängte Federn: werden mit dem Schlitten gedehnt (scaleX ab der Federleiste)
        + `<g class="rf-on rf-stretch">${rows.map(y => `<g>${spring(gear, y, plate, y, 3.2, 8)}</g>`).join('')}</g>`
        // Schlitten: fährt als Ganzes (translateX)
        + `<g class="rf-car">`
        + part(box(plate, 294, 10, 74, 1))
        + part(ring(500, 302, 6)) + part(ring(742, 302, 6))
        + part(box(470, 282, 300, 16, 2))
        + part(box(474, 270, 292, 12, 6))
        + part(box(688, 232, 26, 38, 6))
        + part(poly([[716, 271], [768, 253], [772, 263], [720, 281]]))
        + part(ring(720, 276, 3.5))
        + ln('M560 252H640', 'mv') + ln(head(640, 252, 0), 'mv')
        + `</g>`
        // Rahmen mit Sichtfenster auf die Federn
        + `<path class="face" fill-rule="evenodd" d="${box(80, 314, 840, 58, 3)}${box(140, 320, 424, 48)}"/>`
        + wood(box(80, 314, 14, 58)) + wood(box(906, 314, 14, 58))
        + ln(box(80, 314, 840, 58, 3)) + ln(box(140, 320, 424, 48), 'thin')
        + ln('M100 362H134M570 362H900', 'thin')
        + part(box(96, 308, 808, 6, 1), 'chalk')
        // Fußstange mit Gelenk und Stütze
        + tube('M190 314L226 204') + tube('M214 314L208 262', '-s')
        + part(ring(230, 196, 14)) + ln(ring(230, 196, 7), 'thin') + part(ring(190, 314, 4))
        // Kopfende: Steher, Seilrolle, Seil mit Schlaufe
        + tube('M900 314V214')
        + part(ring(900, 202, 13)) + part(ring(900, 202, 3))
        + ln('M887 203C874 228 868 246 866 262', 'thin')
        + ln('M866 262C848 268 846 298 862 302C878 300 882 268 866 262Z')
        + dimH(80, 920, 96, '240 cm', 314, 314);
    };

    /* --- 02 Cadillac, 220 × 205 cm (1,6 E = 1 cm). --- */
    const cadillac = () => floor(150, 850)
      + part(box(318, 404, 26, 6, 1)) + part(box(656, 404, 26, 6, 1))
      + tube('M331 404V87', '-l') + tube('M669 404V87', '-l') + tube('M331 87H669', '-l')
      + part(box(330, 306, 340, 16, 2))
      + part(box(334, 292, 332, 14, 7))
      + ln('M344 322V340H656V322', 'thin')
      // Trapez an zwei Federn
      + part(ring(462, 96, 3)) + part(ring(538, 96, 3))
      + spring(462, 100, 462, 140, 4, 6) + spring(538, 100, 538, 140, 4, 6)
      + ln('M462 142L456 176M538 142L544 176')
      + part(box(448, 174, 104, 9, 4.5))
      // Push-Through-Stange, von oben gefedert
      + part(ring(336, 214, 6)) + tube('M342 214H446', '-s') + part(ring(450, 214, 7))
      + spring(432, 92, 432, 206, 4, 7)
      + ln('M472 214H512', 'mv') + ln(head(472, 214, Math.PI), 'mv') + ln(head(512, 214, 0), 'mv')
      // Bein- und Armfedern am Steher
      + part(ring(664, 124, 3)) + spring(664, 128, 600, 212, 3.6, 7) + ln(oval(592, 222, 16, 9, 30))
      + part(ring(664, 196, 3)) + spring(664, 200, 618, 256, 3.6, 7) + ln('M618 256c-8 4-14 14-10 22c6 8 20 4 22-6c2-8-4-14-12-16Z')
      + dimH(331, 669, 444, '220 cm', 410, 410)
      + dimV(87, 410, 714, '205 cm', 675, 690);

    /* --- 03 Wunda Chair, 75 × 65 cm (3 E = 1 cm). Pedal vorne links. --- */
    const CH = { hx: 472, hy: 382, L: 165, rest: -109.9, down: -154 };
    const chair = () => {
      const { hx, hy, L } = CH, rad = d => d * Math.PI / 180;
      const tip = deg => [hx + Math.cos(rad(deg)) * L, hy + Math.sin(rad(deg)) * L];
      const [tx, ty] = tip(CH.rest), [gx, gy] = tip(CH.down);
      const along = t => [hx + (tx - hx) * t, hy + (ty - hy) * t];
      const [a1x, a1y] = along(.45), [a2x, a2y] = along(.62);
      const R = 186, a0 = rad(CH.rest - 4), a2 = rad(CH.down + 4);
      const arcA = [hx + Math.cos(a0) * R, hy + Math.sin(a0) * R], arcB = [hx + Math.cos(a2) * R, hy + Math.sin(a2) * R];
      return floor(230, 820)
        + wood(box(474, 392, 20, 18)) + wood(box(671, 392, 20, 18))
        + part(box(470, 229, 225, 163, 3))
        + face(box(488, 270, 112, 66), 'chalk') + ln(box(488, 270, 112, 66), 'thin')
        + ln('M680 243V378', 'thin')
        + part(box(466, 215, 233, 14, 7))
        // Griffe
        + tube('M660 229V102Q660 76 634 76H604', '-s') + part(box(592, 70, 24, 12, 6))
        // Pedal in Ruhe, gedrückt als Strichlinie
        + `<path class="ghost" d="M${P(hx, hy)}L${P(gx, gy)}"/>`
        + tube(`M${P(hx, hy)}L${P(tx, ty)}`) + part(ring(tx, ty, 12)) + ln(ring(tx, ty, 6), 'thin') + `<path class="ghost" d="${ring(gx, gy, 12)}"/>`
        + part(ring(hx, hy, 7)) + part(ring(hx, hy, 2.5))
        // zwei Federn vom Pedal in den Kasten
        + part(ring(588, 312, 4), 'ink') + part(ring(588, 290, 4), 'ink')
        + spring(a1x, a1y, 588, 312, 3.4, 7) + spring(a2x, a2y, 588, 290, 3.4, 7)
        + ln(`M${P(...arcA)}A${R} ${R} 0 0 0 ${P(...arcB)}`, 'mv') + ln(head(arcB[0], arcB[1], Math.atan2(-Math.cos(a2), Math.sin(a2))), 'mv')
        + dimH(470, 695, 40, '75 cm', 215, 215)
        + dimV(215, 410, 734, '65 cm', 699, 695);
    };

    /* --- 04 Ladder Barrel, 150 cm (3 E = 1 cm). Leiter links, Fass auf Schlitten rechts. --- */
    const barrel = () => {
      let rungs = '', holes = '';
      for (let i = 0; i < 8; i++) rungs += part(ring(300, 132 + i * 34, 5.5));
      for (let x = 340; x <= 460; x += 24) holes += ln(ring(x, 395, 3), 'thin');
      return floor(200, 820)
        + wood(box(278, 404, 22, 6)) + wood(box(700, 404, 22, 6))
        + part(box(275, 388, 450, 16, 2)) + holes
        + wood(box(290, 104, 20, 284, 4)) + rungs
        + part(box(486, 376, 239, 12, 2))
        + wood('M528 250L544 250L530 376L512 376Z') + wood('M676 250L692 250L708 376L690 376Z')
        + part(box(524, 312, 172, 12, 2))
        + part('M510 252A100 100 0 0 1 710 252Z')
        + ln('M524 252A86 86 0 0 1 696 252', 'thin')
        + part(ring(492, 383, 7)) + ln('M480 383H485', 'thin')
        + ln('M318 352H496', 'mv') + ln(head(318, 352, Math.PI), 'mv') + ln(head(496, 352, 0), 'mv')
        + dimH(275, 725, 444, '150 cm', 410, 410)
        + dimV(104, 410, 244, '100 cm', 290, 278);
    };

    /* --- 05 Matte, 183 × 61 × 1,5 cm (4 E = 1 cm), Gliederpuppe in „The Hundred“. --- */
    const matte = () => floor(60, 940)
      + part(box(134, 404, 732, 6, 2))
      // Bein, 45° gestreckt
      + part(caps(536, 368, 664, 240, 21, 15)) + part(ring(664, 240, 8.5))
      + part(caps(664, 240, 790, 114, 15, 10)) + part(ring(790, 114, 6.5))
      + part(caps(792, 112, 822, 84, 8, 4.5))
      // Gliederpuppe: Becken, Taille, Brustkorb, Hals, Kopf
      + part(caps(548, 382, 492, 380, 22, 22))
      + part(caps(482, 376, 438, 362, 17, 17))
      + part(caps(430, 352, 372, 334, 30, 26))
      + part(caps(352, 326, 330, 314, 9, 9))
      + part(oval(300, 298, 31, 26, -28))
      + part(ring(536, 368, 10))
      // Arm, lang nach vorn
      + part(caps(378, 336, 474, 350, 11, 9)) + part(ring(476, 351, 7))
      + part(caps(478, 352, 566, 360, 9, 7)) + part(caps(568, 361, 604, 364, 7, 5))
      + part(ring(378, 336, 9))
      // Pumpen der Arme
      + ln('M622 334V392', 'mv') + ln(head(622, 334, -Math.PI / 2), 'mv') + ln(head(622, 392, Math.PI / 2), 'mv')
      // Detail A: Mattenstärke
      + ln(ring(140, 407, 12), 'thin') + ln('M143 395L160 281', 'thin')
      + `<g clip-path="url(#gz-detail)">${face(box(100, 228, 96, 28))}${ln('M100 228H188A8 8 0 0 1 196 236V256H100')}${ln('M100 256H240')}${ln('M112 259l-9 9M128 259l-9 9M144 259l-9 9M160 259l-9 9M176 259l-9 9M192 259l-9 9M208 259l-9 9M224 259l-9 9', 'thin')}</g>`
      + ln(ring(170, 226, 56)) + ln('M210 228V256', 'thin') + ln('M205 233L215 223M205 261L215 251')
      + txt(170, 140, '1,5 cm', 't-dim')
      + dimH(134, 866, 444, '183 cm', 410, 410);

    const DEV = {
      reformer: { draw: reformer, vbM: [24, 60, 952, 400], calls: [
        { l: 'Fußstange', p: [222, 186], t: [176, 150], s: -1, m: [176, 146] },
        { l: 'Schlitten', p: [572, 270], t: [490, 170], s: -1, m: [560, 196] },
        { l: 'Seilrolle und Schlaufe', p: [894, 190], t: [846, 150], s: -1, m: [840, 140] },
        { l: 'Federn 1–5, einzeln einhängbar', p: [330, 343], t: [380, 444], s: 1, m: [370, 440] }] },
      cadillac: { draw: cadillac, vbM: [250, 50, 520, 416], calls: [
        { l: 'Trapez', p: [452, 180], t: [270, 150], s: -1, m: [400, 150] },
        { l: 'Push-Through-|Stange', p: [404, 214], t: [290, 262], s: -1, m: [390, 270] },
        { l: 'Arm- und|Beinfedern', p: [634, 172], t: [750, 150], s: 1, m: [580, 140] },
        { l: 'Liege,|71 cm breit', p: [626, 299], t: [750, 318], s: 1, m: [560, 362] }] },
      chair: { draw: chair, vbM: [262, 14, 516, 412], calls: [
        { l: 'Pedal', p: [407, 218], t: [350, 160], s: -1, m: [360, 180] },
        { l: '2 Federn, Pedal teilbar', p: [560, 312], t: [600, 446], s: 1, m: [560, 364] },
        { l: 'Griffe', p: [660, 150], t: [760, 120], s: 1, m: [710, 140] }] },
      barrel: { draw: barrel, vbM: [210, 60, 560, 406], calls: [
        { l: 'Leiter mit|8 Sprossen', p: [300, 132], t: [220, 70], s: -1, m: [350, 110] },
        { l: 'Abstand|verstellbar', p: [408, 352], t: [336, 238], s: 1, m: [408, 300] },
        { l: 'Gepolsterte|Rundung', p: [660, 166], t: [770, 110], s: 1, m: [720, 120] },
        { l: 'Schlitten|arretierbar', p: [498, 383], t: [780, 330], s: 1, m: [560, 340] }] },
      matte: { draw: matte, vbM: [96, 64, 790, 402], calls: [
        { l: 'Kopf und Schultern|gehoben', p: [306, 272], t: [330, 190], s: 1, m: [330, 220] },
        { l: 'Arme pumpen,|100 Schläge', p: [606, 364], t: [720, 352], s: 1, m: [690, 336] },
        { l: 'Beine lang,|45° gehoben', p: [716, 196], t: [780, 250], s: 1, m: [640, 160] }] }
    };

    return {
      svg: (k, mobile) => {
        const d = DEV[k];
        return `<svg class="gz gz--${k}" viewBox="${(mobile ? d.vbM : [0, 0, 1000, 460]).join(' ')}" aria-hidden="true" focusable="false">${defs}${d.draw()}${d.calls.map(callout).join('')}</svg>`;
      },
      legend: k => DEV[k].calls.map((c, i) => `<li><b>${i + 1}</b><span>${c.l.replace('-|', '-').replace('|', ' ')}</span></li>`).join(''),
      viewBox: (k, mobile) => (mobile ? DEV[k].vbM : [0, 0, 1000, 460]).join(' ')
    };
  })();

  const GEAR = [
    { k: 'reformer', n: 'Reformer', s: 'Schlitten auf Schienen', h: 'Reformer', sheet: 'Seitenansicht · Maße in cm', p: 'Ein Schlitten rollt auf Schienen, Federn ziehen ihn zurück. Liegen, knien, stehen: über 100 Übungen auf einem Gerät. Bei uns stehen sechs davon.', li: [['Federn', '5, einzeln zuschaltbar'], ['Gut für', 'Einstieg, Kraft, Kontrolle'], ['Bei uns', 'Gruppe bis 6']], springs: true },
    { k: 'cadillac', n: 'Cadillac', s: 'Tower · Trapeze Table', h: 'Cadillac', sheet: 'Seitenansicht · Maße in cm', p: 'Eine Liege in einem Stahlrahmen, oben eine Trapezstange, an den Seiten Federn auf verschiedenen Höhen. Der Zug kann helfen statt bremsen. Deshalb arbeiten wir hier mit Reha und Einsteigern.', li: [['Federn', 'Arm-, Bein-, Push-Through'], ['Gut für', 'Reha, Mobilität, 1 : 1'], ['Bei uns', 'Privat & Reha']] },
    { k: 'chair', n: 'Wunda Chair', s: 'Kasten mit Pedal', h: 'Wunda Chair', sheet: 'Seitenansicht · Maße in cm', p: 'Ein gepolsterter Kasten, vorne ein Pedal auf Federn. Klein, aber unbequem ehrlich: Auf dem Chair merkt man sofort, welche Seite schwächer ist.', li: [['Federn', '2, Pedal geteilt möglich'], ['Gut für', 'Beine, Gleichgewicht, Schultern'], ['Bei uns', 'Tower-Kurs & Privat']] },
    { k: 'barrel', n: 'Ladder Barrel', s: 'Leiter und Rundung', h: 'Ladder Barrel', sheet: 'Seitenansicht · Maße in cm', p: 'Eine gepolsterte Halbrolle, gegenüber eine Holzleiter. Man liegt über der Rundung und öffnet den Brustkorb, Wirbel für Wirbel. Das Gerät für steife Rücken.', li: [['Federn', 'keine, Abstand verstellbar'], ['Gut für', 'Streckung, Seitbeuge, Hüfte'], ['Bei uns', 'Rücken-Kurse']] },
    { k: 'matte', n: 'Matte', s: 'Das Original', h: 'Matte', sheet: 'Seitenansicht · Übung „Hundred“', p: 'Joseph Pilates hat mit 34 Mattenübungen angefangen. Ohne Federn fehlt die Hilfe, also ist die Matte schwerer, als sie aussieht. Jede Gerätestunde baut darauf auf.', li: [['Übungen', '34 Originale'], ['Gut für', 'Rumpf, Zuhause, Basis'], ['Bei uns', 'Teil jeder Ausbildung']] }
  ];
  const gearList = $('#gearList'), gearDraw = $('#gearDraw'), gearInfo = $('#gearInfo');
  const SPR = [['Leicht', 'eine gelbe Feder: Arme, Feinarbeit'], ['Mittel', 'blau + rot: die meisten Liegeübungen'], ['Kräftig', 'zwei rote + blau: Beinarbeit'], ['Schwer', 'drei rote + grün: Springen, Sprints']];
  // Schlittenweg je Federstufe in Nutzer-Einheiten (3,5 E = 1 cm): gleicher Druck, mehr Federn, kürzerer Weg
  const SLIDE = [60, 42, 28, 16];
  let gearCur = 0;
  GEAR.forEach((g, i) => {
    const li = document.createElement('li');
    li.innerHTML = `<button role="tab" id="gt-${g.k}" aria-selected="${i === 0}" aria-controls="gearView" tabindex="${i === 0 ? 0 : -1}"><span class="n">0${i + 1}</span><span>${g.n}</span><small>${g.s}</small></button>`;
    gearList.append(li);
  });
  // Strichstärken und Schrift bleiben auf dem Bildschirm gleich groß: --u = 1 / Maßstab der Zeichnung
  const gearFit = () => {
    const svg = $('svg', gearDraw), m = svg && svg.getScreenCTM();
    if (m && m.a) svg.style.setProperty('--u', (1 / m.a).toFixed(3));
  };
  const RF_SPAN = 472 - 158; // Federleiste bis Hakenplatte in Ruhe
  // Reformer: v = 0–3 → 1–4 eingehängte Federn, Schlitten fährt passend weit
  const setSprings = v => {
    const svg = $('svg', gearDraw), dx = SLIDE[v], n = v + 1;
    $('.rf-car', svg).style.transform = `translateX(${dx}px)`;
    $('.rf-stretch', svg).style.transform = `scaleX(${((RF_SPAN + dx) / RF_SPAN).toFixed(4)})`;
    $$('.rf-on > g', svg).forEach((g, i) => g.classList.toggle('is-off', i >= n));
    $$('.rf-off > g', svg).forEach((g, i) => g.classList.toggle('is-off', i < n));
  };
  function showGear(i) {
    const g = GEAR[i];
    gearCur = i;
    $$('button', gearList).forEach((b, j) => { b.setAttribute('aria-selected', j === i); b.tabIndex = j === i ? 0 : -1; });
    gearDraw.innerHTML = `<p class="gear__sheet"><span>Blatt 0${i + 1} / 0${GEAR.length}</span><span>${g.sheet}</span></p>`
      + `<div class="gear__plate">${GZ.svg(g.k, mqMobile.matches)}</div>`
      + `<ol class="gear__legend">${GZ.legend(g.k)}</ol>`;
    const draws = $$('.draw', gearDraw);
    draws.forEach((p, j) => p.style.setProperty('--dl', (j / draws.length * .42).toFixed(3) + 's'));
    gearFit();
    gearInfo.innerHTML = `<div><h3>${g.h}</h3><p>${g.p}</p>${g.springs ? `<div class="springs"><label for="spr"><span>Federeinstellung</span><output id="sprOut">${SPR[1][0]}</output></label><input id="spr" type="range" min="0" max="3" value="1" aria-describedby="sprTxt"><p class="src" id="sprTxt">${SPR[1][1]}</p></div>` : ''}</div><ul>${g.li.map(([a, b]) => `<li><span>${a}</span><span>${b}</span></li>`).join('')}</ul>`;
    if (g.springs) {
      const rg = $('#spr');
      const upd = () => { const v = +rg.value; $('#sprOut').textContent = SPR[v][0]; $('#sprTxt').textContent = SPR[v][1] + '. Farben je Hersteller verschieden.'; setSprings(v); };
      rg.addEventListener('input', upd); upd();
    }
  }
  if ('ResizeObserver' in window) new ResizeObserver(gearFit).observe(gearDraw);
  mqMobile.addEventListener('change', () => {
    const svg = $('svg', gearDraw);
    if (svg) { svg.setAttribute('viewBox', GZ.viewBox(GEAR[gearCur].k, mqMobile.matches)); gearFit(); }
  });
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

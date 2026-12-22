/* HALTUNG Pilates · Einstieg
   Eine gepinnte Kamerafahrt als reine Funktion des Scrollwegs t (0 … 550):
     0 Titelbild · 52 Knochen erscheinen Wirbel für Wirbel auf der roten Linie · 150 Übersicht (Panel 2)
   212 Hals · 280 Brust · 362 Lende · 408 Statistik an L4/L5 · 476 Becken · danach 100svh Lamellen
   Die Säule liegt als Sprite-Bogen vor (saeule.webp, 23 freigestellte Teile), jeder Wirbel ist einzeln beweglich. */
(() => {
  'use strict';
  const sec = document.getElementById('top'), stage = document.getElementById('einstieg');
  if (!sec || !stage) return;
  const $ = (s, r = stage) => r.querySelector(s);
  const $$ = (s, r = stage) => [...r.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
  const mix = (a, b, k) => a + (b - a) * k;
  const zmix = (a, b, k) => a * Math.pow(b / a, k);
  const lin = (t, a, b) => clamp((t - a) / (b - a));
  const S = (t, a, b) => { const k = lin(t, a, b); return k * k * (3 - 2 * k); };
  const sinus = k => (1 - Math.cos(Math.PI * k)) / 2;
  const ruhig = matchMedia('(prefers-reduced-motion: reduce)');
  const ENDE = 550;

  /* ---------- Sprite-Bogen (erzeugt aus S2-wirbelsaeule, 4 Einheiten = 1 Bildpunkt) ---------- */
  const ATLAS = {
    d: [[1370,0,779,405],[0,1862,494,278],[2080,1862,451,250],[1073,1862,477,259],[1554,1862,522,259],[498,1862,571,275],[857,1546,606,291],[1467,1546,616,286],[773,2144,392,220],[1562,2144,391,213],[1169,2144,389,216],[391,2144,378,228],[1957,2144,384,201],[0,2144,387,250],[0,1546,404,312],[2087,1546,422,280],[408,1546,445,306],[1036,1150,465,356],[1505,1150,487,346],[0,1150,520,392],[524,1150,508,360],[1996,1150,499,314],[0,0,1366,1146]],
    m: [[851,0,487,253],[389,1161,309,174],[632,1344,282,156],[0,1344,298,162],[302,1344,326,162],[968,1161,357,172],[847,962,379,182],[0,1161,385,179],[0,1510,243,136],[492,1510,242,132],[247,1510,241,134],[1162,1344,234,141],[738,1510,238,125],[918,1344,240,155],[313,962,250,193],[702,1161,262,174],[567,962,276,190],[645,715,288,221],[937,715,302,215],[0,715,322,243],[326,715,315,223],[0,962,309,195],[0,0,847,711]]
  };
  const WELT = [[984,73,487,253],[1035,236,309,174],[1043,344,282,156],[1044,426,298,162],[1047,519,326,162],[1063,597,357,172],[1081,687,379,182],[1111,787,385,179],[1143,860,392,220],[1169,987,391,213],[1194,1123,389,216],[1213,1252,378,228],[1222,1416,384,201],[1210,1551,387,250],[1168,1708,404,312],[1123,1908,422,280],[1062,2080,445,306],[1004,2269,465,356],[945,2466,487,346],[892,2630,520,392],[865,2795,508,360],[864,2993,499,314],[186,3177,1366,1146]];
  const MITTE = [[1130,205],[1120,330],[1115,405],[1105,520],[1110,615],[1125,700],[1160,800],[1205,890],[1240,1000],[1275,1115],[1293,1240],[1305,1375],[1315,1515],[1310,1670],[1285,1830],[1240,1995],[1190,2190],[1130,2385],[1065,2585],[1000,2790],[968,3000],[960,3180],[1150,3560]];
  // Das Modell zeigt 22 freie Wirbel. T4 und T8 kommen deshalb zweimal vor, damit es wirklich 24 sind.
  const DOPPELT = { 10: [21, 130], 13: [-11, 164] };
  const TEIL = [];
  { let dx = 0, dy = 0;
    for (let i = 0; i < 23; i++) {
      TEIL.push({ i, dx, dy });
      if (DOPPELT[i]) { dx += DOPPELT[i][0]; dy += DOPPELT[i][1]; TEIL.push({ i, dx, dy }); }
    } }
  const P = TEIL.map(s => [MITTE[s.i][0] + s.dx, MITTE[s.i][1] + s.dy]);
  const BODEN = 4312 + TEIL[24].dy, OBEN = 75;
  P[24] = [890, 3660 + TEIL[24].dy];
  const NEIG = P.map((p, i) => {
    if (i === 24) return 0;
    const a = P[Math.max(0, i - 2)], b = P[Math.min(23, i + 2)];
    return Math.atan2(b[0] - a[0], b[1] - a[1]);
  });
  const WEG = [0]; for (let i = 1; i < 24; i++) WEG[i] = WEG[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]);
  const KETTE = WEG[23];
  const bei = (arr, a) => { const n = Math.min(arr.length - 2, Math.floor(a)), f = a - n; return mix(arr[n], arr[n + 1], f); };
  const PX = P.map(p => p[0]), PY = P.map(p => p[1]);
  const fokus = a => { // Catmull-Rom entlang der Säule
    const n = Math.min(23, Math.floor(a)), f = a - n, g = i => P[clamp(i, 0, 24)];
    const h = c => { const p0 = g(n - 1)[c], p1 = g(n)[c], p2 = g(n + 1)[c], p3 = g(n + 2)[c];
      return .5 * (2 * p1 + (p2 - p0) * f + (2 * p0 - 5 * p1 + 4 * p2 - p3) * f * f + (3 * p1 - p0 - 3 * p2 + p3) * f * f * f); };
    return n >= 22 ? [bei(PX, a), bei(PY, a)] : [h(0), h(1)];
  };

  /* ---------- Wirbel ---------- */
  const ORD = ['Erster', 'Zweiter', 'Dritter', 'Vierter', 'Fünfter', 'Sechster', 'Siebter'];
  const V = [];
  for (let i = 1; i <= 7; i++) V.push({ id: 'C' + i, zu: ORD[i - 1] + ' Halswirbel' });
  for (let i = 1; i <= 12; i++) V.push({ id: 'T' + i, zu: 'Hier setzt Rippenpaar ' + i + ' an' });
  for (let i = 1; i <= 5; i++) V.push({ id: 'L' + i, zu: ORD[i - 1] + ' Lendenwirbel' });
  V[0].name = 'Atlas'; V[0].zu = 'Der Atlas trägt den Kopf';
  V[1].name = 'Axis'; V[1].zu = 'Um die Axis dreht sich der Kopf';
  V[6].zu = 'Im Nacken mit dem Finger tastbar';
  V[23].zu = 'Trägt die meiste Last';
  V.push({ id: 'S', name: 'Becken', zu: '' });

  /* ---------- Fahrplan ---------- */
  const FAHRT = [[200, 0], [213, 0], [280, 6.7], [361, 18.7], [405, 23], [472, 23], [500, 24], [ENDE, 24]];
  const aRoh = t => { for (let i = 1; i < FAHRT.length; i++) if (t <= FAHRT[i][0]) return mix(FAHRT[i - 1][1], FAHRT[i][1], lin(t, FAHRT[i - 1][0], FAHRT[i][0])); return 24; };
  const rasten = a => { if (a >= 23) return a; const n = Math.floor(a), f = a - n; return n + mix(f, f * f * (3 - 2 * f), .8); };
  const tVon = a => { if (a >= 24) return 520; for (let i = 2; i < FAHRT.length; i++) if (a <= FAHRT[i][1]) return mix(FAHRT[i - 1][0], FAHRT[i][0], (a - FAHRT[i - 1][1]) / (FAHRT[i][1] - FAHRT[i - 1][1] || 1)); return 400; };
  const TAFEL = { kopf: [122, 186], hals: [203, 276], brust: [288, 356], lende: [368, 402], stat: [414, 472], becken: [487, 999] };
  const GROSS = [[0, 'hals'], [5, 'hals'], [9, 'brust'], [17, 'brust'], [20, 'lende'], [23, 'lende'], [24, 'becken']];

  /* ---------- Aufbau im DOM ---------- */
  const foto = $('.e-foto'), bild = $('.e-foto picture img'), nah = $('#eNah'), schleier = $('.e-schleier'), grau = $('.e-grau'), boden = $('.e-boden');
  const zahl = $('.e-zahl'), band = $('.e-zahl__band'), marke = $('.e-marke'), mB = $('b', marke), mS = $('span', marke);
  const liste = $('.e-liste'), ol = $('ol', liste), titel = $('.e-titel'), hint = $('.scrollhint');
  const balken = $('.e-balken'), bs = $$('.e-b').map(e => ({ v: +e.dataset.wert, i: $('i', e), s: $('span', e), b: $('b', e) }));
  const quelle = $('.e-stat a');
  band.innerHTML = V.map(v => `<span><b>${v.id[0]}</b><i>${v.id.slice(1)}</i></span>`).join('');
  V.forEach((v, i) => {
    const li = document.createElement('li');
    li.innerHTML = `<button type="button"><i></i><em>${i < 24 ? String(i + 1).padStart(2, '0') : ''}</em><span>${v.name || v.id}</span></button>`;
    const b = li.firstChild;
    if (i < 24) b.setAttribute('aria-label', `Wirbel ${i + 1}, ${v.name ? v.name + ' ' : ''}${v.id}`);
    b.addEventListener('click', () => gehe(i));
    b.addEventListener('focus', () => { liste.scrollTop = 0; if (b.matches(':focus-visible')) gehe(i); });
    ol.append(li);
  });
  const punkt = document.createElement('li'); punkt.className = 'e-punkt'; punkt.setAttribute('aria-hidden', 'true'); ol.append(punkt);
  const rows = $$('li button', ol).map(b => ({ b, s: $('span', b), e: $('em', b) }));
  // Titel in Buchstaben teilen, damit er sich einzeln auflöst
  const buch = $$('.zeile > span').map(z => {
    const out = [];
    [...z.childNodes].forEach(function teile(n) {
      if (n.nodeType === 3) {
        const f = document.createDocumentFragment();
        for (const c of n.textContent) { const s = document.createElement('span'); s.className = 'bu'; s.textContent = c; f.append(s); out.push(s); }
        n.replaceWith(f);
      } else [...n.childNodes].forEach(teile);
    });
    return out;
  });
  const aus = $$('[data-aus]');
  const tafeln = $$('[data-panel]').map(el => ({ el, k: TAFEL[el.dataset.panel], kids: [...el.children].filter(c => !c.classList.contains('nur-vorlesen')), an: null }));

  /* ---------- Maße (nur bei Größenänderung) ---------- */
  const cv = $('#eCanvas'), ctx = cv.getContext('2d');
  let W, H, hoch, flach, dpr, G, einheit, FO, Z, liniePfad;
  // Rote Linie im Foto (Anteile von Breite und Höhe): Kragen → leichte S-Kurve → Saum
  const BEZ = [[768, 147], [771, 196], [785, 238], [783, 298], [781, 368], [762, 398], [764, 452], [765, 484], [769, 500], [770, 520]].map(([x, y]) => [x / 1024, y / 576]);
  const bez = (u) => {
    const n = Math.min(2, Math.floor(u * 3)), f = u * 3 - n, q = 1 - f, b = BEZ.slice(n * 3, n * 3 + 4);
    const w = [q * q * q, 3 * q * q * f, 3 * q * f * f, f * f * f];
    return [0, 1].map(c => w[0] * b[0][c] + w[1] * b[1][c] + w[2] * b[2][c] + w[3] * b[3][c]);
  };
  function masse() {
    W = stage.clientWidth; H = stage.clientHeight;
    hoch = innerWidth <= 900 && innerHeight > innerWidth; flach = innerWidth <= 950 && innerHeight <= 500;
    einheit = (sec.offsetHeight - 2 * H) / ENDE;
    dpr = Math.min(devicePixelRatio || 1, 2);
    const cw = Math.round(W * dpr), ch = Math.round(H * dpr);
    if (cv.width !== cw || cv.height !== ch) { cv.width = cw; cv.height = ch; }
    const f = { x: bild.offsetLeft, y: bild.offsetTop, w: bild.offsetWidth, h: bild.offsetHeight };
    FO = { ...f, nx: nah.offsetLeft, ny: nah.offsetTop };
    const zuBild = ([x, y]) => [f.x + (hoch ? (x - .5967) / .3164 : x) * f.w, f.y + y * f.h];
    liniePfad = []; let l = 0, v;
    for (let i = 0; i <= 90; i++) { const p = zuBild(bez(i / 90)); if (v) l += Math.hypot(p[0] - v[0], p[1] - v[1]); liniePfad.push([p[0], p[1], l]); v = p; }
    const kopf = flach ? 62 : 78, dock = hoch || flach ? 75 : 0;
    const st = (k, x) => stage.style.setProperty(k, typeof x === 'number' ? x.toFixed(1) + 'px' : x);
    // Bildschirmanker und Vergrößerungen (CSS-Pixel je Bildpunkt der Vorlage)
    if (hoch) {
      const hoehe = Math.max(...tafeln.filter(p => p.el.dataset.panel !== 'kopf' && p.el.dataset.panel !== 'stat').map(p => p.el.offsetHeight));
      const pt = H - dock - 18 - Math.min(hoehe, H * .5), sicht = pt - 6, s = Math.min(W / 390, H / 760);
      st('--pt', pt); st('--zy', pt + 24);
      Z = { ax: W * .7, ay: kopf + (sicht - kopf) * .56, hals: 2.9 * s, brust: 2.25 * s, lende: 1.95 * s, stat: 2.3 * s, becken: .92 * s,
        ox: W * .76, oy: H * .5, uebersicht: H * .86 / 1140, sax: W * .92, say: H * .45, bax: W * .5, bay: kopf + (sicht - kopf) * .54, bh: Math.min(60, H * .078) };
      G = { pt, rh: 44, lh: Math.min(sicht - kopf, 7 * 44), lt: kopf + 4, voll: false };
    } else if (flach) {
      Z = { ax: W * .785, ay: kopf + (H - kopf - dock) * .5, hals: 2.7, brust: 2.1, lende: 1.85, stat: 2.3, becken: .95,
        ox: W * .78, oy: H * .5, uebersicht: H * .86 / 1140, sax: W * .82, say: kopf + (H - kopf - dock) * .4, bax: W * .83, bay: H * .46, bh: 42 };
      G = { rh: 44, lh: H - kopf - dock, lt: kopf, voll: false };
    } else {
      const s = Math.min(H / 900, W / 1240);
      Z = { ax: W * .655, ay: H * .53, hals: 4 * s, brust: 3.15 * s, lende: 2.75 * s, stat: 3.5 * s, becken: 1.95 * s,
        ox: W * .69, oy: H * .585, uebersicht: H * .97 / 1140, sax: W * (W < 1200 ? .83 : .775), say: H * .53, bax: W * .72, bay: H * .53, bh: clamp(H * .115, 70, 124) };
      const voll = H >= 720;
      G = voll ? { rh: clamp((H - kopf - 36) / 25, 24, 32), voll } : { rh: 36, lh: H - kopf - 24, lt: kopf + 8, voll };
      if (voll) { G.lh = 25 * G.rh; G.lt = kopf + (H - kopf - G.lh) / 2; }
    }
    if (hoch) G.zoom = Math.max(.34, (H * .5 + 12) / (f.h - (liniePfad[42][1] - f.y)) - 1);
    G.tt = titel.offsetTop; st('--tt', G.tt);
    st('--rh', G.rh); st('--lh', G.lh); st('--lt', G.lt); liste.classList.toggle('fenster', !G.voll);
    const tl = $('[data-panel=hals]').offsetLeft, sx = hoch || flach ? liste.offsetLeft : tl;
    const bx = Z.sax - 118 * Z.stat / 4;
    G.bx = bx; G.bw = bx - sx; G.e = 70 * Z.stat / 4; G.tl = tl; G.lr = liste.offsetLeft + 112;
    st('--sx', sx); st('--bh', Z.bh); st('--by', Z.say - Z.bh - 6); st('--bx', bx + G.e); st('--bw', G.bw + G.e);
    if (!hoch) { st('--zx', Z.ax + 6); st('--zy', flach ? Z.ay : H * .53); }
    G.marke = hoch ? 0 : Math.min(W - 164, Z.ax + 64 * Z.hals + 12);
  }

  /* ---------- Zeichnen ---------- */
  let atlas = null, plan = null, auftritt = 0;
  const NAT = [];
  function kamera(t, a) {
    const O = { x: 1160, y: (OBEN + BODEN) / 2, z: Z.uebersicht / 4, r: 0, ax: Z.ox, ay: Z.oy };
    if (ruhig.matches) {
      const ziel = t < 206 ? null : t < 282 ? [3, .62, 'hals'] : t < 362 ? [12.4, .42, 'brust'] : t < 408 ? [21, .75, 'lende'] : t < 482 ? [22.5, 1, 'stat'] : [24, 1, 'becken'];
      if (!ziel) return O;
      const f = fokus(ziel[0]), s = ziel[2] === 'stat', b = ziel[2] === 'becken';
      return { x: f[0], y: f[1], z: Z[ziel[2]] * ziel[1] / 4, r: s ? bei(NEIG, 22.5) * .9 : 0, ax: s ? Z.sax : b ? Z.bax : Z.ax, ay: s ? Z.say : b ? Z.bay : Z.ay };
    }
    O.y += (t - 160) * 1.1; O.z *= 1 + (t - 160) * .0006;             // Übersicht steht nie ganz still
    const d = sinus(lin(t, 184, 214)); if (d <= 0) return O;
    let f = fokus(a), z = Z.hals;
    for (let i = 1; i < GROSS.length; i++) if (a <= GROSS[i][0]) { z = zmix(Z[GROSS[i - 1][1]], Z[GROSS[i][1]], S(a, GROSS[i - 1][0], GROSS[i][0])); break; }
    const st = S(t, 402, 420) * (1 - S(t, 472, 494)), be = S(t, 474, 502);
    z = zmix(z, Z.stat, st) * (1 + (t - 520) * .0009 * be);
    const fs = fokus(22.5); f = [mix(f[0], fs[0], st), mix(f[1], fs[1], st)];
    const R = { x: f[0], y: f[1] + (t - 445) * .5 * st, z: z / 4, r: mix(bei(NEIG, a) * .62, bei(NEIG, a) * .95, st), ax: mix(mix(Z.ax, Z.sax, st), Z.bax, be), ay: mix(mix(Z.ay, Z.say, st), Z.bay, be) };
    return { x: mix(O.x, R.x, d), y: mix(O.y, R.y, d), z: zmix(O.z, R.z, d), r: R.r * d, ax: mix(O.ax, R.ax, d), ay: mix(O.ay, R.ay, d) };
  }
  const fotoLage = t => { // Kamera fährt auf den Rücken zu; Fixpunkt = Mitte der Linie
    const k = ruhig.matches ? 0 : lin(t, 0, 66), e = .88 * k * (2 - k) + (ruhig.matches ? 0 : .12 * lin(t, 40, 130));
    const F = liniePfad[42]; let s = 1 + (hoch ? G.zoom : .38) * e;
    const ty = mix(F[1], hoch ? H * .5 : H * .53, e);
    if (hoch && !ruhig.matches) s = Math.max(s, mix(s, (H - ty + 4) / (FO.y + FO.h - F[1]), S(t, 6, 36))); // Unterkante des Fotos nie im Bild
    const zielX = Math.max(mix(F[0], hoch ? W * .6 : Z.ox, e), W - s * (FO.x + FO.w - F[0])), ziel = [Math.min(zielX, s * (F[0] - FO.x)), ty];
    return { s, F, T: ziel, zu: p => [ziel[0] + s * (p[0] - F[0]), ziel[1] + s * (p[1] - F[1])] };
  };
  const linieBei = u => { // u nach Bogenlänge
    const L = liniePfad[90][2] * u; let i = 1; while (i < 90 && liniePfad[i][2] < L) i++;
    const a = liniePfad[i - 1], b = liniePfad[i], f = (L - a[2]) / (b[2] - a[2] || 1);
    return [mix(a[0], b[0], f), mix(a[1], b[1], f), Math.atan2(b[0] - a[0], b[1] - a[1])];
  };
  function sprite(n, alpha = 1) {
    const q = NAT[n]; if (!q || q.al * alpha <= .003) return;
    const i = TEIL[n].i, r = plan[i], w = WELT[i], c = P[n], z = q.z;
    if (q.y + 900 * z < 0 || q.y - 900 * z > H) return;
    const cs = Math.cos(q.r) * z * dpr, sn = Math.sin(q.r) * z * dpr;
    ctx.setTransform(cs, sn, -sn, cs, q.x * dpr, q.y * dpr);
    ctx.globalAlpha = q.al * alpha;
    ctx.drawImage(atlas, r[0], r[1], r[2], r[3], w[0] + TEIL[n].dx - c[0], w[1] + TEIL[n].dy - c[1], w[2], w[3]);
  }
  function zeichne(t, a, k, fl) {
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.clearRect(0, 0, cv.width, cv.height);
    const T0 = 50, TS = 2.7, RM = ruhig.matches;
    // 1 · rote Linie mit 24 Punkten, wird von oben nach unten durch Knochen ersetzt
    const front = RM ? 0 : clamp((t - T0 - 3) / (TS * 23));
    const lAlpha = RM ? 1 - S(t, 92, 112) : 1;
    if (front < 1 && lAlpha > 0) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.globalAlpha = lAlpha;
      const u0 = front * .99, u1 = Math.max(u0, auftritt);
      ctx.beginPath();
      for (let j = 0; j <= 60; j++) { const p = fl.zu(linieBei(mix(u0, u1, j / 60))); j ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }
      const dick = (hoch ? 2.6 : 3) * (.7 + .3 * fl.s);
      // Hochformat: Linie blendet hinter dem Titelblock aus, solange er steht
      const frei = hoch && !RM ? S(t, 14, 62) : hoch ? S(t, 30, 60) : 1, unter = y => frei >= 1 ? 1 : mix(1 - clamp((y - G.tt + 70) / 60), 1, frei);
      if (frei < 1) {
        const g = ctx.createLinearGradient(0, G.tt - 70, 0, G.tt - 10); g.addColorStop(0, 'rgb(110,31,42)'); g.addColorStop(1, `rgba(110,31,42,${frei})`); ctx.strokeStyle = g;
      } else ctx.strokeStyle = '#6e1f2a';
      ctx.lineWidth = dick; ctx.lineCap = 'round'; if (u1 > u0) ctx.stroke();
      for (let i = 0; i < 24; i++) {
        const u = WEG[i] / KETTE, da = clamp((auftritt - u) * 9), weg = RM ? 1 : 1 - clamp((t - T0 - i * TS) / 6);
        if (da * weg <= 0) continue;
        const p = fl.zu(linieBei(u)); ctx.globalAlpha = lAlpha * unter(p[1]); ctx.beginPath(); ctx.arc(p[0], p[1], (hoch ? 2.6 : 3) * fl.s * da * (1 + .5 * Math.sin(Math.PI * da)) * weg, 0, 7);
        ctx.fillStyle = '#f4f1ea'; ctx.fill(); ctx.lineWidth = 1.6; ctx.stroke();
      }
    }
    if (!atlas || t < 46) return;
    // 2 · Lage jedes Wirbels: auf der Linie (Foto) → natürliche Kurve (Kamera)
    const cr = Math.cos(k.r) * k.z, sr = Math.sin(k.r) * k.z, akt = RM ? 0 : S(t, 206, 216) * (1 - S(t, 480, 498));
    const zl = liniePfad[90][2] * fl.s / KETTE;
    for (let n = 0; n < 25; n++) {
      const d = n - a, sp = n === 24 ? 0 : 13 * Math.tanh(d * 1.15) * akt, th = n < 24 ? NEIG[n] : 0;
      const wx = P[n][0] + Math.sin(th) * sp - k.x, wy = P[n][1] + Math.cos(th) * sp - k.y;
      let x = k.ax + cr * wx - sr * wy, y = k.ay + sr * wx + cr * wy, z = k.z, r = k.r + (akt ? -.035 * Math.tanh(d) * Math.exp(-d * d * .35) * akt : 0), al = 1;
      if (RM) al = S(t, 95, 118) * Math.min(...[206, 282, 362, 408, 482].map(c => clamp(Math.abs(t - c) / 4, .35)));
      else if (t < 170) {
        const e = clamp((t - T0 - n * TS) / 15); al = clamp(e * 3);
        const pop = 1 + 1.9 * Math.pow(e - 1, 3) + .9 * Math.pow(e - 1, 2);
        const m = sinus(lin(t, 96 + n * .7, 134 + n * .7)), u = Math.min(1, (n < 24 ? WEG[n] : KETTE) / KETTE), l = linieBei(u);
        const q = fl.zu(l), un = n === 24 ? [(P[24][0] - P[23][0]) * zl, (P[24][1] - P[23][1]) * zl] : [0, 0];
        x = mix(q[0] + un[0], x, m); y = mix(q[1] + un[1], y, m);
        z = zmix(zl, k.z, m) * mix(.25, 1, clamp(pop, 0, 1.2)); r = mix(n < 24 ? th - l[2] : 0, r, m);
        if (n === 24) al = S(t, 112, 132);
      }
      NAT[n] = { x, y, z, r, al };
    }
    // Bodenschatten unter dem Becken
    const b = NAT[24];
    if (b.al > .5 && t > 130) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      for (const [x0, y0, rx] of [[560, BODEN - 18, 420], [1190, BODEN - 45, 260]]) {
        const X = b.x + (x0 - P[24][0]) * b.z, Y = b.y + (y0 - P[24][1]) * b.z, R = rx * b.z;
        if (Y - R > H) continue;
        ctx.save(); ctx.translate(X, Y); ctx.scale(1, .13); ctx.globalAlpha = .42 * S(t, 130, 150);
        const g = ctx.createRadialGradient(0, 0, 0, 0, 0, R); g.addColorStop(0, '#3a3633'); g.addColorStop(.6, 'rgba(58,54,51,.45)'); g.addColorStop(1, 'rgba(58,54,51,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, R, 0, 7); ctx.fill(); ctx.restore();
      }
    }
    // 3 · Knochen, von unten nach oben (oberer Wirbel liegt auf der Bandscheibe)
    sprite(23); sprite(24); for (let n = 22; n >= 0; n--) sprite(n);
    // 4 · Übrige abdunkeln, aktiven Wirbel hell darüber
    const licht = RM ? S(t, 210, 216) * (1 - S(t, 476, 482)) : akt, st = S(t, 404, 420) * (1 - S(t, 470, 486));
    if (licht > 0) {
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'source-atop'; ctx.globalAlpha = 1;
      ctx.fillStyle = `rgba(74,69,66,${(.46 * licht).toFixed(3)})`; ctx.fillRect(0, 0, cv.width, cv.height);
      ctx.globalCompositeOperation = 'source-over';
      if (st > 0) { sprite(23, st * licht); sprite(24, st * licht); sprite(22, st * licht); }
      for (let n = Math.min(23, Math.floor(a) + 1); n >= Math.max(0, Math.floor(a)); n--) if (n < 24) sprite(n, clamp(1.35 - Math.abs(n - a) * 1.55) * licht * (st > 0 ? 1 - st : 1));
      if (st > 0) { // Bandscheibe L4/L5 färbt sich
        const p = [mix(NAT[22].x, NAT[23].x, .5), mix(NAT[22].y, NAT[23].y, .5)], R = 200 * k.z * (1 + .06 * Math.sin(t * .35));
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.globalCompositeOperation = 'source-atop'; ctx.globalAlpha = st;
        ctx.save(); ctx.translate(p[0], p[1]); ctx.scale(1, .5);
        const g = ctx.createRadialGradient(0, 0, 0, 0, 0, R); g.addColorStop(0, 'rgba(110,31,42,.82)'); g.addColorStop(.45, 'rgba(110,31,42,.5)'); g.addColorStop(1, 'rgba(110,31,42,0)');
        ctx.fillStyle = g; ctx.fillRect(-R, -R, 2 * R, 2 * R); ctx.restore(); ctx.globalCompositeOperation = 'source-over';
      }
    }
    // 5 · Hinweislinie vom aktiven Wirbel zum Schild (Hochformat: zur Liste)
    const n = clamp(Math.round(a), 0, 23), nahe = RM ? 1 : clamp(1.5 - Math.abs(a - n) * 3.4), li = licht * (1 - st) * nahe;
    if (li > .01 && !flach) {
      const q = NAT[n], ziel = hoch ? G.lr : G.marke - 12;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.globalAlpha = Math.min(1, li * 1.4); ctx.strokeStyle = ctx.fillStyle = '#6e1f2a'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(q.x, q.y, 4, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.moveTo(q.x, q.y); ctx.lineTo(mix(q.x, ziel, li), q.y); ctx.stroke();
      if (!hoch) { if (marke.n !== n) { marke.n = n; mB.textContent = V[n].name || V[n].id; mS.textContent = V[n].zu; } marke.style.transform = `translate(${G.marke.toFixed(1)}px,${(q.y - 13).toFixed(1)}px)`; }
    }
    marke.style.opacity = hoch || flach ? 0 : clamp(li * 1.5 - .4).toFixed(3);
  }

  /* ---------- Ein Bild der Fahrt ---------- */
  const sicht = (el, o) => { el.style.opacity = o.toFixed(3); el.style.visibility = o > .004 ? 'inherit' : 'hidden'; };
  function bildAn(s) {
    const t = Math.min(ENDE, s / einheit), RM = ruhig.matches, a = RM ? Math.round(aRoh(t)) : rasten(aRoh(t));
    const fl = fotoLage(t), g = RM ? S(t, 92, 116) : S(t, 78, 122);
    if (g < 1) {
      const T = (ox, oy) => `translate(${(fl.T[0] - fl.s * (fl.F[0] - ox) - ox).toFixed(2)}px,${(fl.T[1] - fl.s * (fl.F[1] - oy) - oy).toFixed(2)}px) scale(${fl.s.toFixed(5)})`;
      bild.style.transform = T(FO.x, FO.y); nah.style.transform = T(FO.nx, FO.ny);
    }
    foto.style.visibility = g < 1 ? '' : 'hidden'; grau.style.opacity = g.toFixed(3);
    schleier.style.opacity = (1 - S(t, 14, 62)).toFixed(3);
    // Titel löst sich: Zeile 1 nach links, Zeile 2 nach oben, danach der Rest
    const weg = S(t, 66, 70);
    titel.style.visibility = weg < 1 ? '' : 'hidden';
    if (weg < 1) {
      buch.forEach((z, r) => z.forEach((b, i) => {
        const x = r ? lin(t, 10 + i * 2.1, 36 + i * 2.1) : lin(t, 1 + i * 2, 27 + i * 2), e = x * x * (2 - x);
        b.style.transform = RM || !e ? '' : r ? `translateY(${(-128 * e).toFixed(1)}%) rotate(${(-7 * e).toFixed(2)}deg)` : `translateX(${(-e * (1.1 + i * .22)).toFixed(3)}em)`;
        b.style.opacity = RM ? 1 - S(t, 60, 88) : (1 - (r ? lin(x, .2, .6) : lin(x, .15, .75))).toFixed(3);
      }));
      aus.forEach((el, i) => { const e = RM ? S(t, 30, 60) : S(t, [2, 10, 22, 14][i], [20, 34, 46, 38][i]); el.style.opacity = (1 - e).toFixed(3); el.style.transform = RM || !e ? '' : `translateY(${(-46 * e).toFixed(1)}px)`; el.style.visibility = e < 1 ? '' : 'hidden'; });
    }
    hint.style.opacity = (1 - S(t, 2, 14)).toFixed(3);

    const k = kamera(t, a);
    zeichne(t, a, k, fl);

    const st = RM ? S(t, 409, 414) * (1 - S(t, 474, 479)) : S(t, 406, 418) * (1 - S(t, 470, 482));
    const eng = hoch || flach, lv = eng ? S(t, 192, 206) * (1 - S(t, 400, 408)) : S(t, 134, 150);
    sicht(liste, lv);
    if (lv > 0) {
      ol.style.transform = G.voll ? '' : `translateY(${(G.lh / 2 - (a + .5) * G.rh).toFixed(1)}px)`;
      punkt.style.transform = `translateY(${(a * G.rh).toFixed(1)}px)`;
      const an = S(t, 196, 212);
      rows.forEach((r, i) => { const w = Math.exp(-(i - a) * (i - a) / 1.7) * an; r.s.style.transform = `translateX(${(w * 7).toFixed(1)}px) scale(${(1 + w * .38).toFixed(3)})`; r.b.style.opacity = (.92 + .08 * w).toFixed(2); });
      const n = Math.round(a); if (liste.n !== n) { rows.forEach((r, i) => i === n ? r.b.setAttribute('aria-current', 'step') : r.b.removeAttribute('aria-current')); liste.n = n; }
    }
    // Für die feste Leiste: aktueller Wirbel während der Fahrt
    const wn = t < 160 ? 0 : clamp(Math.round(a), 0, 24);
    if (wn !== bildAn.n) { bildAn.n = wn; dispatchEvent(new CustomEvent('einstieg:wirbel', { detail: { nr: wn + 1, id: V[wn].id, name: V[wn].name || V[wn].id } })); }
    sicht(zahl, hoch ? S(t, 210, 218) * (1 - S(t, 396, 404)) : .5 * S(t, 200, 216) * (1 - S(t, 402, 412)));
    band.style.transform = `translateY(${(-a * 4).toFixed(3)}%)`;
    if (hoch) { boden.style.opacity = S(t, 196, 212).toFixed(3); boden.style.transform = `translateY(${(Math.max(0, Z.say + Z.bh - 14 - G.pt + 90) * st).toFixed(1)}px)`; }

    for (const p of tafeln) {
      const [t0, t1] = p.k, an = t > t0 - 3 && t < t1 + 12;
      if (an !== p.an) { p.an = an; p.el.style.visibility = an ? '' : 'hidden'; p.el.style.opacity = an ? 1 : 0; }
      if (an) p.kids.forEach((c, j) => {
        const i = RM ? S(t, t0, t0 + 6) : S(t, t0 + j * 2, t0 + 9 + j * 2), o = RM ? S(t, t1 - 4, t1) : S(t, t1 - 7 + j * 1.5, t1 + 2 + j * 1.5);
        c.style.opacity = (i * (1 - o)).toFixed(3); c.style.transform = RM ? '' : `translateY(${((1 - i) * 34 - o * 30).toFixed(1)}px)`;
      });
    }
    sicht(balken, st);
    if (st > 0) bs.forEach((b, j) => {
      const x = RM ? 1 : lin(t, 410 + j * 4, 428 + j * 4), e = 1 - Math.pow(1 - x, 3), len = b.v / 24.4 * G.bw * e;
      b.i.style.clipPath = `inset(0 0 0 ${(G.bw - len).toFixed(1)}px)`;
      b.s.style.transform = `translateX(${(G.bx - len + Math.min(24, G.bw * .04)).toFixed(1)}px)`;
      b.s.style.opacity = S(x, .3, .6).toFixed(3);
      const v = (b.v * e).toFixed(1).replace('.', ',') + ' %'; if (b.t !== v) b.b.textContent = b.t = v;
    });
    quelle.style.visibility = st > .5 ? '' : 'hidden';
  }

  /* ---------- Antrieb: gedämpfter Scrollwert, steht still, wenn nichts passiert ---------- */
  let ist = null, laeuft = false, zuletzt = 0, start = 0, drinnen = null;
  function schritt(z) {
    const dt = Math.min(64, z - zuletzt || 16); zuletzt = z;
    const max = ENDE * einheit + H, soll = clamp(scrollY, 0, max);
    if (ist === null || ruhig.matches || Math.abs(soll - ist) > H * 6) ist = soll;
    ist += (soll - ist) * (1 - Math.exp(-dt / 95));
    if (Math.abs(soll - ist) < .4) ist = soll;
    if (!start) start = z;
    const e = ruhig.matches ? 1 : clamp((z - start - 420) / 1700); auftritt = 1 - Math.pow(1 - e, 2.4);
    const kl = clamp((ist - ENDE * einheit) / H);
    const innen = kl < .5; if (innen !== drinnen) { drinnen = innen; document.body.classList.toggle('im-einstieg', innen); }
    if (kl < 1) bildAn(ist);
    if (window.HALTUNG && HALTUNG.lamellen) HALTUNG.lamellen(stage, kl, 'zu');
    stage.style.visibility = kl < 1 ? '' : 'hidden'; stage.inert = kl >= 1; // danach nichts Unsichtbares im Tab-Weg
    stage.style.pointerEvents = kl > 0 ? 'none' : '';
    if (ist !== soll || (auftritt < 1 && ist < H)) requestAnimationFrame(schritt); else laeuft = false;
  }
  const los = () => { if (!laeuft) { laeuft = true; zuletzt = performance.now(); requestAnimationFrame(schritt); } };
  function gehe(i) { scrollTo({ top: tVon(i) * einheit, behavior: ruhig.matches ? 'auto' : 'smooth' }); }
  const neu = () => { masse(); los(); };
  addEventListener('scroll', los, { passive: true });
  new ResizeObserver(neu).observe(stage);
  ruhig.addEventListener('change', neu);
  document.fonts && document.fonts.ready.then(neu);
  neu();

  // Säule und Nahaufnahme laden, sobald das Titelbild steht
  function lade() {
    const klein = innerWidth <= 900, im = new Image();
    im.src = `assets/img/saeule${klein ? '-m' : ''}.webp`;
    im.decode().then(() => { plan = ATLAS[klein ? 'm' : 'd']; atlas = im; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = .01; ctx.drawImage(im, 0, 0, 2, 2); los(); }).catch(() => {});
    nah.decoding = 'async'; nah.onload = () => nah.classList.add('da');
    nah.src = `assets/img/hero-nah${klein ? '-m' : ''}.webp`;
  }
  if (bild.complete) lade(); else { bild.addEventListener('load', lade, { once: true }); bild.addEventListener('error', lade, { once: true }); }
})();

/* Bühne: ein Gesicht als Karte. Scrollen fährt die Kamera, Konturen öffnen sich zur Nahaufnahme. */
(() => {
  const { zonen: Z, reihe } = window.ELAN, W = 3584, H = 2016, $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
  let gesicht = $('.gesicht'); const karte = $('#karte'), buehne = $('.buehne'), svg = $('.linien'), schleier = $('.schleier'), kompass = $('.kompass');
  const labor = $('.brauen'), neu = $('.brauen__neu'), leinwand = $('.brauen canvas'), teiler = $('.teiler'), regler = $('.regler');
  const nah = reihe.map(k => $(`.nah[data-zone=${k}]`)), tafel = reihe.map(k => $(`.tafel[data-zone=${k}]`)), tStart = $('.tafel--start'), tLabor = $('.tafel--labor'), weg = $('.wegweiser');
  const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const NS = 'http://www.w3.org/2000/svg', neuEl = (n, a = {}) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); return svg.appendChild(e); };
  const MARKE = { brauen: [2940, 500, 3130, 400], augen: [2230, 760, 3130, 740], haut: [2150, 1090, 3130, 1070], lippen: [2660, 1340, 3130, 1400], koerper: [2900, 1800, 3130, 1730] };
  const pfade = {}, fuehrung = {}, marker = {};
  reihe.forEach(k => {
    pfade[k] = neuEl('path'); fuehrung[k] = [neuEl('line'), neuEl('circle', { r: 3 })]; marker[k] = $(`.marker[data-ziel=${k}]`);
    const heiss = an => () => { pfade[k].classList.toggle('heiss', an); marker[k].classList.toggle('heiss', an); };
    for (const e of [pfade[k], marker[k]]) { e.addEventListener('pointerenter', heiss(true)); e.addEventListener('pointerleave', heiss(false)); }
    pfade[k].addEventListener('click', () => geh(k));
  });
  const box = Object.fromEntries(reihe.map(k => { const x = Z[k].map(p => p[0]), y = Z[k].map(p => p[1]); const a = Math.min(...x), b = Math.max(...x), c = Math.min(...y), d = Math.max(...y); return [k, { x: (a + b) / 2, y: (c + d) / 2, w: b - a, h: d - c }]; }));

  // Filme: laufen, solange ihre Zone offen ist. Quelle wird genau einmal gesetzt, einer lädt nach dem anderen.
  const film = {};
  function filmeLaden() {
    const v0 = document.createElement('video'), art = v0.canPlayType('video/mp4; codecs="av01.0.12M.08"') === 'probably' ? '.av1' : v0.canPlayType('video/mp4; codecs="hvc1.1.6.L150.90"') ? '.hevc' : '';
    const g = hoch ? 'm' : 'd', offen = [...window.ELAN.filme];
    const weiter = () => {
      if (!offen.length) return; const jetzt = plan.findIndex(s => ist <= s.e); offen.sort((a, b) => Math.abs(reihe.indexOf(a) - jetzt) - Math.abs(reihe.indexOf(b) - jetzt));
      const k = offen.shift(), v = document.createElement('video'); Object.assign(v, { muted: true, loop: true, playsInline: true, preload: 'auto' }); v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('aria-hidden', 'true');
      let art2 = art, fertig = 0; const n = () => { if (!fertig++) weiter(); };
      v.addEventListener('canplaythrough', n, { once: true }); v.addEventListener('error', () => { if (art2) { art2 = ''; v.src = `assets/film/${k}-${g}.mp4`; } else n(); });
      v.addEventListener('playing', () => v.classList.add('laeuft'), { once: true });
      v.src = `assets/film/${k}-${g}${art2}.mp4`; $('picture', nah[reihe.indexOf(k)]).after(v); film[k] = v; zeichnen(ist);
    };
    weiter();
  }
  const spiele = (k, an) => { const v = film[k]; if (!v) return; if (an && v.paused) { const p = v.play(); if (p) p.catch(() => {}); } else if (!an && !v.paused) v.pause(); };
  addEventListener('pointerdown', () => { const k = Object.keys(film).find(k => k === letzterOrt); if (k) spiele(k, true); }, { passive: true });

  let vw, vh, hoch, s0, ax, ay, kopf, plan, laenge, ist = -1, soll = 0;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t, glatt = t => t * t * (3 - 2 * t);
  function messen() {
    const r = buehne.getBoundingClientRect(); vw = r.width; vh = r.height; hoch = vw / vh < .9;
    kopf = hoch ? 64 : 0;
    if (hoch) { s0 = Math.max(vw / 1750, vh * .6 / H); ax = vw / 2; ay = vh * .34; }
    else { s0 = Math.max(vw / W, vh / H); ax = vw * .63; ay = vh * .5; }
    gesicht.style.cssText = `width:${W * s0}px;height:${H * s0}px;object-fit:fill`;
    if (hoch) { gesicht.style.width = 2200 * s0 + 'px'; }
    svg.setAttribute('viewBox', `0 0 ${vw} ${vh}`);
    // Fahrplan in Bildschirmhöhen
    const f = hoch ? .8 : 1; let p = .2; plan = [];
    reihe.forEach((k, i) => { const s = { k, i, a: p }; s.b = s.a + .6 * f; s.c = s.b + .55 * f; s.d = s.c + .95 * f; s.h = s.d + (k === 'koerper' ? Haut.laenge * (hoch ? .86 : 1) : 0); s.e = s.h + .45 * f; p = s.e; plan.push(s); });
    plan.labor = { a: p, b: p + .7 * f, d: p + .7 * f + 1.1 }; laenge = plan.labor.d;
    karte.style.height = (laenge + 1) * vh + 'px';
    const L = kLabor(), ls = s0 * L.z, m = hoch ? ax : clamp(ax - L.x * ls, vw - W * ls, 0) + 2350 * ls, halb = Math.min(vw - m, 720 * ls);
    regler.style.left = m - halb + 'px'; regler.style.width = halb * 2 + 'px';
    Haut.messen(vw, vh, hoch); ist = -1; lesen();
  }
  const kStart = () => hoch ? { x: 2350, y: (ay - kopf) / s0, z: 1 } : { x: (ax - Math.min(0, Math.max(vw - W * s0, vw * .655 - 2350 * s0))) / s0, y: ay / s0, z: 1 };
  const kZone = k => { const b = box[k], z = clamp(Math.min((hoch ? .84 : .52) * vw / (b.w * s0), (hoch ? .4 : .5) * vh / (b.h * s0)), hoch ? 1 : 1.25, hoch ? 3 : 3.4); return { x: b.x, y: b.y, z }; };
  const kLabor = () => hoch ? { x: 2350, y: 760, z: clamp(vw / (1420 * s0), 1, 2) } : { x: 2350, y: 760, z: 1.22 };
  const fahrt = (a, b, t, tauchen = .3) => { t = glatt(t); const z = Math.exp(mix(Math.log(a.z), Math.log(b.z), t) - tauchen * Math.sin(Math.PI * t)); return { x: mix(a.x, b.x, t), y: mix(a.y, b.y, t), z: Math.max(1, z) }; };
  const naeher = (c, f) => ({ ...c, z: c.z * f });

  function zustand(p) {
    if (p <= plan[0].a) return { kam: kStart(), offen: 0, ort: 'start' };
    for (const s of plan) {
      if (p > s.e) continue;
      const hier = kZone(s.k), vor = s.i ? kZone(plan[s.i - 1].k) : kStart();
      if (p <= s.b) return { kam: fahrt(vor, hier, (p - s.a) / (s.b - s.a), s.i ? .38 : 0), offen: 0, ort: s.i ? 'fahrt' : p < s.a + .22 ? 'start' : 'fahrt', s };
      if (p <= s.c) { const t = (p - s.b) / (s.c - s.b); return { kam: naeher(hier, 1 + (hoch ? .12 : .3) * t), offen: glatt(t), ort: s.k, s, halt: 0 }; }
      if (p <= s.d) return { kam: hier, offen: 1, ort: s.k, s, halt: (p - s.c) / (s.d - s.c) };
      if (p < s.h) return { kam: hier, offen: 1, ort: s.k, s, halt: 1, haut: (p - s.d) / (s.h - s.d) };
      const t = (p - s.h) / (s.e - s.h); return { kam: naeher(hier, 1 + (hoch ? .12 : .3) * (1 - t)), offen: 1 - glatt(t), ort: s.k, s, halt: 1 };
    }
    const L = plan.labor, t = clamp((p - L.a) / (L.b - L.a), 0, 1);
    return { kam: fahrt(kZone(reihe.at(-1)), kLabor(), t, .1), offen: 0, ort: t > .72 ? 'labor' : 'fahrt', labor: clamp((t - .35) / .4, 0, 1) };
  }

  let letzterOrt;
  function zeichnen(p) {
    const Zt = zustand(p), k = Zt.kam, s = s0 * k.z;
    let ox = ax - k.x * s, oy = ay - k.y * s;
    if (hoch) { oy = clamp(oy, Math.min(kopf, vh * .63 - H * s), kopf); if (Zt.ort !== 'start') ox = clamp(ox, vw - 3450 * s, -1250 * s); }
    else { ox = clamp(ox, vw - W * s, 0); oy = clamp(oy, vh - H * s, 0); }
    if (!hoch && k.z === 1) oy = 0;
    const X = x => ox + x * s, Y = y => oy + y * s;
    gesicht.style.transform = `translate3d(${hoch ? X(1250) : ox}px,${oy}px,0) scale(${k.z})`;
    const uebersicht = Zt.ort === 'start' ? 1 : 0;
    schleier.style.opacity = hoch ? 1 : Zt.ort === 'start' ? 1 : Zt.labor ? 1 : clamp(1 - (k.z - 1) * 1.6, .25, 1);
    const R = Math.hypot(vw, vh) * .78, aktiv = Zt.s && Zt.ort === Zt.s.k ? Zt.s.k : null;
    for (const z of reihe) {
      let pts = Z[z].map(q => [X(q[0]), Y(q[1])]);
      if (z === aktiv && Zt.offen > 0) {
        const cx = X(box[z].x), cy = Y(box[z].y), e = Math.pow(Zt.offen, 1.7);
        pts = pts.map(([x, y]) => { const w = Math.atan2(y - cy, x - cx); return [mix(x, vw / 2 + Math.cos(w) * R, e), mix(y, vh / 2 + Math.sin(w) * R, e)]; });
      }
      const d = 'M' + pts.map(q => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + 'Z', el = pfade[z];
      el.setAttribute('d', d); el.classList.toggle('ein', !!uebersicht);
      el.style.opacity = aktiv && z !== aktiv ? 0 : Zt.labor ? .16 : z === aktiv || uebersicht ? 1 : .5;
      if (z === aktiv) { const n = nah[Zt.s.i]; n.style.visibility = Zt.offen > .001 ? 'visible' : 'hidden'; n.style.clipPath = Zt.offen >= 1 ? 'none' : `path('${d}')`; }
      const m = MARKE[z], sicht = uebersicht && !hoch ? 1 : 0, mx = Math.min(X(m[2]), vw - marker[z].offsetWidth - 24), my = vh < 500 ? 82 + ['brauen', 'augen', 'haut', 'lippen', 'koerper'].indexOf(z) * (vh - 116) / 4 : Y(m[3]);
      marker[z].style.transform = `translate(${mx}px,${my - 22}px)`; marker[z].style.opacity = sicht; marker[z].style.visibility = sicht ? 'visible' : 'hidden';
      const [l, c] = fuehrung[z]; l.style.opacity = c.style.opacity = sicht;
      l.setAttribute('x1', X(m[0])); l.setAttribute('y1', Y(m[1])); l.setAttribute('x2', mx); l.setAttribute('y2', my); c.setAttribute('cx', X(m[0])); c.setAttribute('cy', Y(m[1]));
    }
    nah.forEach((n, i) => { const an = aktiv === reihe[i] && Zt.offen > .001; spiele(reihe[i], an); if (!an) n.style.visibility = 'hidden'; else { n.style.setProperty('--o', clamp((Zt.offen - .35) / .35, 0, 1).toFixed(3)); const m = mix(1.4, 1, Zt.offen) + .07 * (Zt.halt || 0), g = reihe[i] === 'koerper' ? Haut.zeichne(Zt.haut ?? null, m) : `scale(${m.toFixed(4)})`; $('picture', n).style.transform = g; if (film[reihe[i]]) film[reihe[i]].style.transform = g; } });
    if (aktiv !== 'koerper') Haut.zeichne(null, 1);
    if (p > plan.at(-2).a) Haut.lade();
    // Brauen-Vorschau
    const q = Zt.labor || 0; labor.style.visibility = q ? 'visible' : 'hidden'; labor.style.opacity = q;
    labor.style.transform = `translate3d(${X(1740)}px,${Y(380)}px,0) scale(${s})`;
    const d = +regler.value / 100, tx = parseFloat(regler.style.left) + 23 + d * (parseFloat(regler.style.width) - 46);
    neu.style.clipPath = `inset(0 0 0 ${clamp((tx - X(1740)) / (1240 * s) * 100, 0, 100)}%)`;
    teiler.style.transform = `translateX(${tx}px)`; const tz = Zt.ort === 'labor'; teiler.style.visibility = regler.style.visibility = tz ? 'visible' : 'hidden';
    if (Zt.ort === aktiv && Zt.offen < .74) ort('fahrt'); else ort(Zt.haut ? 'haut3d' : Zt.ort);
    schild(Zt); kompass.classList.toggle('kompass--an', Zt.ort !== 'start');
    $$('path', kompass).forEach(e => e.classList.toggle('hier', Zt.labor ? e.dataset.z === 'brauen' : !!Zt.s && e.dataset.z === Zt.s.k));
  }
  function schild(Zt) {
    const an = letzterOrt === 'fahrt'; weg.classList.toggle('wegweiser--an', an); if (!an) return;
    const zu = Zt.s && Zt.ort === Zt.s.k && Zt.halt === 1 ? plan[Zt.s.i + 1] : Zt.s, t = zu ? window.ELAN.namen[zu.k] : 'Dein Look'; if (weg.lastChild.textContent !== t) { weg.firstChild.textContent = zu ? `Zone ${zu.i + 1} von 5` : 'Und jetzt du'; weg.lastChild.textContent = t; }
  }
  function ort(o) {
    if (o === letzterOrt) return; letzterOrt = o;
    const an = (e, w) => { e.classList.toggle('tafel--an', w); e.inert = !w; };
    an(tStart, o === 'start'); an(tLabor, o === 'labor'); tafel.forEach((e, i) => an(e, reihe[i] === o));
    const nm = $('span', kompass); if (window.ELAN.namen[o]) nm.textContent = window.ELAN.namen[o]; else if (o === 'haut3d') nm.textContent = window.ELAN.namen.koerper; else if (o === 'labor') nm.textContent = 'Augenbrauen';
    regler.tabIndex = o === 'labor' ? 0 : -1;
  }
  function lesen() { soll = clamp(-karte.getBoundingClientRect().top / vh, 0, laenge); anstossen(); }
  let laeuft = 0;
  function anstossen() { if (!laeuft) laeuft = requestAnimationFrame(tick); }
  function tick() {
    laeuft = 0; if (ist < 0 || ruhig) ist = soll; const d = soll - ist; ist = Math.abs(d) < .0006 ? soll : ist + d * (Math.abs(d) > 1.6 ? .3 : .17);
    zeichnen(ist); if (ist !== soll) anstossen();
  }
  function geh(k, sofort) {
    const p = k === 'start' ? 0 : k === 'labor' ? plan.labor.b + .3 : (s => s.c + (s.d - s.c) * .35)(plan[reihe.indexOf(k)]);
    const y = karte.offsetTop + p * vh; if (sofort) { ist = -1; } scrollTo({ top: y, behavior: sofort || ruhig ? 'instant' : 'smooth' });
  }
  document.addEventListener('click', e => { const a = e.target.closest('[data-ziel]'); if (a) { e.preventDefault(); geh(a.dataset.ziel); dispatchEvent(new Event('menuezu')); } });
  addEventListener('scroll', lesen, { passive: true });
  let alt = 0; addEventListener('resize', () => { if (innerWidth === alt && hoch) return; alt = innerWidth; messen(); }); alt = innerWidth;
  regler.addEventListener('input', () => { zeichnen(ist); });

  // Auswahl der Braue
  const form = $('#brauenwahl'), ctx = leinwand.getContext('2d'); leinwand.width = 2480; leinwand.height = 600;
  function brauenMalen() {
    const w = Object.fromEntries(new FormData(form)); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, 2480, 600); ctx.setTransform(2, 0, 0, 2, -3480, -760);
    Brauen.male(ctx, { ...w, schatten: true }); const t = window.ELAN.beh[w.technik];
    $('#brauentext').textContent = `${t.name}, ${Brauen.FORM[w.form].name}, ${Brauen.FARBE[w.farbe][0]}: ${t.preis} € inklusive Nachbehandlung.`;
    window.ELAN.look = { beh: w.technik, text: `${Brauen.FORM[w.form].name}, ${Brauen.FARBE[w.farbe][0]}` };
  }
  form.addEventListener('change', brauenMalen);
  form.addEventListener('submit', e => { e.preventDefault(); dispatchEvent(new CustomEvent('buche', { detail: window.ELAN.look })); });
  $$('[data-form]', form).forEach(e => e.insertAdjacentHTML('beforeend', Brauen.symbol(e.dataset.form)));
  Haut.init(); messen(); brauenMalen();
  const m = location.hash.match(/^#karte-(\w+)/); if (m && (reihe.includes(m[1]) || m[1] === 'labor')) requestAnimationFrame(() => geh(m[1], true));
  // Nahaufnahmen nach dem Hero laden
  const lade = () => { filmeLaden(); nah.forEach(n => $$('[data-src],[data-srcset]', n).forEach(e => { if (e.dataset.srcset) e.srcset = e.dataset.srcset; if (e.dataset.src) e.src = e.dataset.src; })); };
  // Für die Kamerafahrt das Gesicht in voller Auflösung nachladen
  const scharf = () => { lade(); const u = `assets/img/gesicht-${hoch ? 'ml' : 'l'}.webp`, i = new Image(); i.src = u; i.decode().then(() => { i.className = 'gesicht'; i.alt = gesicht.alt; i.style.cssText = gesicht.style.cssText; gesicht.closest('picture').replaceWith(i); gesicht = i; }).catch(() => {}); };
  if (document.readyState === 'complete') scharf(); else addEventListener('load', scharf);
})();

(() => {
'use strict';
const $ = (s, w = document) => w.querySelector(s), $$ = (s, w = document) => [...w.querySelectorAll(s)];
const grenze = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const weich = t => t * t * (3 - 2 * t);
const teil = (p, a, b) => grenze((p - a) / (b - a));
const wurzel = document.documentElement;
const handy = () => matchMedia('(max-width:820px)').matches && matchMedia('(orientation:portrait)').matches;

/* ---------- Kopf und Menü ---------- */
const kopf = $('.kopf'), burger = $('.burger');
const menueZu = () => { wurzel.classList.remove('offen'); burger.setAttribute('aria-expanded', 'false'); document.body.style.overflow = ''; };
burger.addEventListener('click', () => {
  const auf = wurzel.classList.toggle('offen');
  burger.setAttribute('aria-expanded', auf);
  document.body.style.overflow = auf ? 'hidden' : '';
});
$$('.menue a').forEach(a => a.addEventListener('click', menueZu));
addEventListener('keydown', e => { if (e.key === 'Escape' && wurzel.classList.contains('offen')) { menueZu(); burger.focus(); } });
document.addEventListener('pointerenter', e => {
  const k = e.target.closest && e.target.closest('.knopf'); if (!k) return;
  const r = k.getBoundingClientRect();
  k.style.setProperty('--mx', e.clientX - r.left + 'px'); k.style.setProperty('--my', e.clientY - r.top + 'px');
}, true);

/* ---------- Motive: Linien auf Canvas, Flächen stanzen Dahinterliegendes aus ---------- */
const MOTIVE = window.MOTIVE || [];
const pfade = new Map();
function zeichne(cv, id, { farbe = '#f1e6d6', dicke = 2.3, fein = 1, bis = 1 } = {}) {
  const m = MOTIVE.find(x => x.id === id); if (!m) return;
  if (!pfade.has(id)) pfade.set(id, m.p.map(([d, k]) => [new Path2D(d), k]));
  const g = cv.getContext('2d'), s = cv.width / 400, alle = pfade.get(id), n = Math.ceil(alle.length * bis);
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height); g.setTransform(s, 0, 0, s, 0, 0);
  g.lineJoin = g.lineCap = 'round'; g.strokeStyle = farbe;
  for (let i = 0; i < n; i++) {
    const [p, k] = alle[i];
    if (k === 'k') { g.globalCompositeOperation = 'destination-out'; g.fill(p); g.globalCompositeOperation = 'source-over'; }
    g.lineWidth = k === 'z' ? fein : dicke; g.stroke(p);
  }
}
window.FS = { zeichne, MOTIVE, wahl: { motiv: 'flora', art: 'Tattoo', stelle: '', groesse: 12 } };
const melde = () => document.dispatchEvent(new CustomEvent('wahl'));

/* ---------- Bühne: Kapitel 1 bis 4 ---------- */
const buehne = $('.buehne');
const licht = $$('.licht');
let malen = () => {};
if (buehne) {
  const lage = $$('.lage', buehne), wort = $$('.wort', buehne), blende = $('.blende', buehne), linie = $('.ladelinie', buehne);
  // Abschnitte auf der Strecke 0..1: sichtbar von/bis, Text von/bis, Filmstück von/bis (Anteil)
  const S = [
    { l: [0, .27], w: [-1, .1] },
    { l: [.2, .5], w: [.29, .46] },
    { l: [.5, .75], w: [.56, .71] },
    { l: [.75, 1.01], w: [.8, .93] }];
  const wechsel = [.5, .75, .965];
  const filme = {};
  malen = () => {
    const r = buehne.getBoundingClientRect(), p = grenze(-r.top / (r.height - innerHeight));
    if (r.bottom < -50 || r.top > innerHeight + 50) return p;
    const h = handy(), zoom = weich(teil(p, .04, .27)), rein = teil(p, .2, .265);
    const f1 = filme.f1 && filme.f1.bereit;
    lage.forEach((e, i) => {
      const s = S[i]; let an = p >= s.l[0] && p < s.l[1], o = 1, t = '';
      if (i === 0) { const z = f1 ? 1 : 1 + zoom * (h ? 1.5 : 2.6); t = `scale(${z})`; e.style.transformOrigin = h ? '38% 18%' : '23.5% 44%'; if (f1) an = p < .5; }
      if (i === 1) { if (f1) an = false; o = rein; t = `scale(${1.22 - .22 * weich(rein) + .06 * teil(p, .27, .5)})`; }
      if (i > 1) { const q = teil(p, s.l[0], s.l[1]); t = `scale(${1.1 - .1 * weich(teil(q, 0, .35)) + .05 * teil(q, .35, 1)})`; }
      e.classList.toggle('sicht', an); if (an) { e.style.opacity = o; e.style.transform = t; }
    });
    let kreis = 120;
    for (const w of wechsel) { const d = Math.abs(p - w); if (d < .035) kreis = Math.min(kreis, -16 + 136 * weich(d / .035)); }
    if (p > .965) kreis = -16;
    blende.style.setProperty('--r', kreis);
    wort.forEach((e, i) => {
      const [a, b] = S[i].w, o = Math.min(teil(p, a, a + .025), 1 - teil(p, b - .02, b));
      e.style.opacity = o; e.style.visibility = o > .01 ? 'visible' : 'hidden';
    });
    for (const f of Object.values(filme)) f.spule(p);
    return p;
  };
  /* Scroll-Filme: komplett als Blob laden, genau einmal setzen, dann bildgenau spulen */
  const lade = async (v, von, bis) => {
    const f = { bereit: false, ziel: 0, spule(p) {
      if (!f.bereit) return; const t = teil(p, von, bis) * (v.duration - .05);
      if (Math.abs(t - v.currentTime) > .02 && !v.seeking) v.currentTime = t; } };
    filme[v.dataset.film] = f;
    const a = await fetch(handy() ? v.dataset.m : v.dataset.d); if (!a.ok) return;
    const ganz = +a.headers.get('content-length') || 0, teile = []; let da = 0; const le = a.body.getReader();
    for (;;) { const { done, value } = await le.read(); if (done) break; teile.push(value); da += value.length; if (ganz) linie.style.transform = `scaleX(${da / ganz})`; }
    v.src = URL.createObjectURL(new Blob(teile, { type: 'video/mp4' }));
    v.addEventListener('loadeddata', () => { f.bereit = true; v.classList.add('da'); v.addEventListener('seeked', takt); takt(); }, { once: true }); v.load();
  };
  const strecke = { f1: [.015, .47], f2: [.52, .73], f3: [.77, .945] };
  (async () => { for (const v of $$('video[data-film]', buehne)) { try { await lade(v, ...strecke[v.dataset.film]); } catch { /* Foto bleibt stehen */ } } linie.style.opacity = 0; })();
}

/* ---------- Lichtkapitel und Lichter-Navigation ---------- */
const punkte = $$('.lichter a');
const marken = punkte.map(a => ({ a, ziel: $(a.getAttribute('href')), anteil: +a.dataset.p || 0 }));
const ort = m => { const r = m.ziel.getBoundingClientRect(), oben = r.top + scrollY;
  return m.anteil ? oben + m.anteil * (r.height - innerHeight) : oben + (m.ziel.classList.contains('licht') ? innerHeight * .7 : 0); };
$$('a[data-p]').forEach(a => a.addEventListener('click', e => { const z = $(a.hash); if (!z) return; e.preventDefault(); scrollTo({ top: ort({ ziel: z, anteil: +a.dataset.p }), behavior: 'smooth' }); history.replaceState(null, '', a.hash); }));
let wartet = false;
function takt() { if (wartet) return; wartet = true; requestAnimationFrame(() => {
  wartet = false; malen();
  kopf.classList.toggle('unten', scrollY > 90 && ![buehne, ...licht].some(e => e && (x => x.top <= 40 && x.bottom > innerHeight * .5)(e.getBoundingClientRect())));
  for (const e of licht) {
    const r = e.getBoundingClientRect(); if (r.bottom < -80 || r.top > innerHeight + 80) continue;
    const q = grenze(-r.top / Math.max(1, r.height - innerHeight));
    const zu = grenze((r.bottom - innerHeight * 1.3) / (innerHeight * .45));
    const auf = weich(grenze((innerHeight * .3 - r.top) / (innerHeight * .85))) * weich(zu);
    e.style.setProperty('--da', Math.min(1, zu * 1.6, grenze((innerHeight * .26 - r.top) / (innerHeight * .3))).toFixed(3));
    e.classList.toggle('wach', r.top < innerHeight * .1 && zu > .4);
    e.style.setProperty('--auf', auf.toFixed(4)); e.style.setProperty('--zeichne', grenze((innerHeight * .25 - r.top) / (innerHeight * .8)).toFixed(4));
    e.dispatchEvent(new CustomEvent('lauf', { detail: { q, auf } }));
  }
  if (marken.length) { let an = 0; marken.forEach((m, i) => { if (scrollY + innerHeight * .4 >= ort(m)) an = i; }); marken.forEach((m, i) => m.a.classList.toggle('an', i === an)); }
}); }
addEventListener('scroll', takt, { passive: true }); addEventListener('resize', takt); takt();

/* ---------- 5 Motivwand ---------- */
const gross = $('#motiv');
if (gross) {
  let lauf = 0;
  const zeig = (id, sofort) => {
    const m = MOTIVE.find(x => x.id === id); FS.wahl.motiv = id;
    $('#motivname').firstChild.textContent = m.name; $('#motivnr').textContent = 'N° ' + m.nr; $('#motivtext').textContent = m.text;
    $$('.reihe button').forEach(b => b.setAttribute('aria-pressed', b.dataset.id === id));
    const ich = ++lauf, start = performance.now();
    const schritt = t => { if (ich !== lauf) return; const b = sofort ? 1 : grenze((t - start) / 1100); zeichne(gross, id, { bis: weich(b) }); if (b < 1) requestAnimationFrame(schritt); };
    requestAnimationFrame(schritt); melde();
  };
  $$('.reihe button').forEach(b => { zeichne($('canvas', b), b.dataset.id, { dicke: 5, fein: 1.4 }); b.addEventListener('click', () => zeig(b.dataset.id)); });
  zeig('flora', true);
}

/* ---------- 6 Schmuck ---------- */
$$('.wahl button').forEach(b => b.addEventListener('click', () => {
  $$('.wahl button').forEach(x => x.setAttribute('aria-pressed', x === b));
  const d = $('.daten'); d.classList.add('weg');
  setTimeout(() => { $$('[data-ti]', d).forEach(e => e.textContent = e.dataset[b.dataset.m]); d.classList.remove('weg'); }, 220);
}));
// 3D-Fassung des Kapitels: laedt erst kurz vorher, bis dahin und ohne WebGL bleibt das Foto
const sm = $('#schmuck');
if (sm) {
  const kann = (() => { try { return !!document.createElement('canvas').getContext('webgl2'); } catch { return false; } })();
  if (kann) {
    sm.classList.add('raum'); sm.dataset.stand = 'daten';
    const io = new IntersectionObserver(e => { if (!e[0].isIntersecting) return; io.disconnect();
      import(new URL($('.foto', sm).dataset.skript, document.baseURI).href).then(m => m.start(sm)).then(takt).catch(f => { sm.classList.remove('raum', 'raum-da'); console.warn('Schmuck bleibt beim Foto:', f.message); });
    }, { rootMargin: '160% 0px' });
    io.observe(sm);
  }
}

/* ---------- 7 Heilung ---------- */
const heil = $('.heil');
if (heil) {
  const kn = $$('.zeit button', heil), rt = $('.rat', heil); let akt = -1, hand = 0;
  const tag = i => { if (i === akt) return; akt = i;
    kn.forEach((b, k) => b.setAttribute('aria-pressed', k === i));
    heil.style.setProperty('--tag', i / 4 * .8 + (i === 4 ? .2 : 0));
    rt.classList.add('weg'); setTimeout(() => { $('h3', rt).textContent = kn[i].dataset.t; $('p', rt).textContent = kn[i].dataset.x; rt.classList.remove('weg'); }, 200); };
  kn.forEach((b, i) => b.addEventListener('click', () => { hand = performance.now(); tag(i); }));
  heil.addEventListener('lauf', e => { if (performance.now() - hand > 2500) tag(Math.min(4, Math.floor(grenze((e.detail.q - .16) / .62) * 5))); });
  tag(0);
}

/* ---------- 8 Bewerbung ---------- */
const bew = $('.bewerbung');
if (bew) {
  const fr = $$('.frage', bew), st = $$('.stand i', bew), antwort = [];
  const zeig = n => { fr.forEach((f, i) => f.hidden = i !== n); st.forEach((s, i) => s.classList.toggle('an', i <= n)); };
  fr.forEach((f, n) => $$('button', f).forEach(b => b.addEventListener('click', () => { antwort[n] = b.textContent; zeig(n + 1); $('button,input', fr[n + 1])?.focus({ preventScroll: true }); })));
  bew.addEventListener('submit', e => { e.preventDefault(); const f = $('.frage:last-of-type p', bew);
    f.textContent = `Danke. Das würde jetzt im Studio landen: ${antwort.join(', ')}. FEINSTRICH ist ein Beispielstudio, es wird nichts verschickt.`; $$('label,button', fr[fr.length - 1]).forEach(x => x.remove()); });
  zeig(0);
}

/* ---------- 9 Termin ---------- */
const form = $('.formular');
if (form) {
  const art = () => form.elements.art.value;
  const um = () => { const t = art(); $$('[data-nur]', form).forEach(e => { const an = e.dataset.nur.includes(t); e.hidden = !an; $$('input,select,textarea', e).forEach(i => i.disabled = !an); }); };
  $$('[name=art]', form).forEach(r => r.addEventListener('change', um)); um();
  document.addEventListener('wahl', () => { const w = FS.wahl, m = MOTIVE.find(x => x.id === w.motiv);
    if (form.elements.motiv) form.elements.motiv.value = m ? `${m.name} N° ${m.nr}` : ''; if (w.stelle && form.elements.stelle) form.elements.stelle.value = w.stelle; if (form.elements.groesse) form.elements.groesse.value = w.groesse; });
  form.addEventListener('submit', e => { e.preventDefault();
    const d = new FormData(form), z = $('.fehler', form); if (!d.get('name') || !d.get('kontakt') || !d.get('alter')) { z.textContent = 'Es fehlen noch Name, Kontakt oder die Altersangabe.'; return; }
    const o = document.createElement('div'); o.className = 'fertig'; o.tabIndex = -1;
    const h = document.createElement('h3'), p = document.createElement('p'); h.textContent = `${d.get('art')}: alles beisammen, ${d.get('name')}.`;
    p.textContent = 'Im echten Betrieb käme innerhalb von zwei Werktagen eine Antwort mit Preisrahmen und Terminvorschlag. FEINSTRICH ist ein Beispielstudio, es wurde nichts verschickt.';
    o.append(h, p); form.replaceWith(o); o.focus(); });
  melde();
}

/* ---------- Preisrahmen ---------- */
const rcm = $('#rcm');
if (rcm) {
  const f = { 'Nur Linien': .085, 'Linien und Punkte': .125, 'Mit Schatten': .19 };
  const rechne = () => { const cm = +rcm.value, std = Math.max(1, Math.round((.5 + cm * f[$('[name=dichte]:checked').value] * (1 + cm / 60)) * 2) / 2), a = Math.round(std * 120 / 10) * 10, b = Math.round(a * 1.25 / 10) * 10;
    $('#rcmo').textContent = cm + ' cm'; $('#rstd').textContent = std.toLocaleString('de-DE') + ' Std.'; $('#reur').textContent = `${a.toLocaleString('de-DE')} bis ${b.toLocaleString('de-DE')} €`; $('#rsit').textContent = Math.ceil(std / 4); };
  $$('#rcm,[name=dichte]').forEach(e => e.addEventListener('input', rechne)); rechne();
}
/* ---------- Ring in echter Größe: 1 Einheit = 1/2 mm, Stärke 1,2 mm ---------- */
const ring = $('#ring');
if (ring) {
  const male = () => { const d = +$('#rd').value, r = d + 1.2, v = $('[name=vs]:checked').value, k = +$('#eich').value / 100, ti = 'url(#ti)';
    const bogen = (a, b) => { const p = w => `${(r * Math.sin(w)).toFixed(2)} ${(r * Math.cos(w)).toFixed(2)}`; return `M${p(a)}A${r} ${r} 0 ${b - a > Math.PI ? 1 : 0} 0 ${p(b)}`; };
    const kugel = (w, q) => `<circle cx="${r * Math.sin(w)}" cy="${r * Math.cos(w)}" r="${q}" fill="url(#ku)"/>`, l = v === 'huf' ? .75 : v === 'kugel' ? .22 : .012;
    ring.innerHTML = `<defs><linearGradient id="ti" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#f4f6f6"/><stop offset=".45" stop-color="#7f8a8d"/><stop offset=".7" stop-color="#dfe5e6"/><stop offset="1" stop-color="#566063"/></linearGradient><radialGradient id="ku" cx=".35" cy=".3"><stop stop-color="#fff"/><stop offset=".5" stop-color="#a3adb0"/><stop offset="1" stop-color="#3f484b"/></radialGradient></defs><path d="${bogen(l, 2 * Math.PI - l)}" fill="none" stroke="${ti}" stroke-width="2.4"/>${v === 'segment' ? `<path d="M${r - 1.4} 0h2.8" stroke="#222b2c" stroke-width=".35"/>` : v === 'kugel' ? kugel(0, 3) : kugel(l, 3) + kugel(-l, 3)}<path d="M${-d} 0H${d}M${-d} -2v4M${d} -2v4" stroke="#c2703d" stroke-width=".4"/>`;
    const g = 40 * k; ring.style.width = g * 3.7795 + 'px'; ring.setAttribute('viewBox', '-40 -40 80 80'); $('.eichkarte').style.width = 85.6 * 3.7795 * k + 'px';
    $('#rdo').textContent = d + ' mm'; $('#eicho').textContent = $('#eich').value + ' %'; };
  $$('.pult input').forEach(e => e.addEventListener('input', male)); male();
}

/* ---------- Leises Erscheinen, nur wo es führt ---------- */
wurzel.classList.add('js');
const io = new IntersectionObserver(l => l.forEach(e => { if (e.isIntersecting) { e.target.classList.add('da'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
$$('.auf').forEach(e => io.observe(e));
})();

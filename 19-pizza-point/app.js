// Pizza Point – Seite: Speisekarte, Back-Animation, Baukasten, Warenkorb, Bewertungen
(() => {
const q = (s, r = document) => r.querySelector(s), qa = (s, r = document) => [...r.querySelectorAll(s)];
const eur = n => n.toFixed(2).replace('.', ',') + ' €';
const FOTOS = window.PP_FOTOS || {};             // Schlüssel (PZ10, PA42 …) → Datei in assets/gerichte/
const slugK = n => n.toUpperCase().replace(/Ä/g, 'AE').replace(/Ö/g, 'OE').replace(/Ü/g, 'UE').replace(/\+/g, 'UND').replace(/[^A-Z0-9]/g, '');
const keyOf = (c, it) => (c.id === 'pizza' ? 'PZ' : c.id === 'pasta' ? 'PA' : c.id.toUpperCase()) + (it.nr || '_' + slugK(it.name));
const photoOf = (c, it) => FOTOS[keyOf(c, it)] ? (window.PP_BASE||'') + 'assets/gerichte/' + FOTOS[keyOf(c, it)] : null;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Kopfzeile + Menü ---------- */
const top = q('#top'); const onScroll = () => top.classList.toggle('solid', scrollY > 30); addEventListener('scroll', onScroll, { passive: true }); onScroll();
const menu = q('#menu'), openM = o => { menu.classList.toggle('open', o); menu.setAttribute('aria-hidden', !o); };
q('#burger').onclick = () => openM(true); q('#menux').onclick = () => openM(false); qa('a', menu).forEach(a => a.addEventListener('click', () => openM(false)));
qa('[data-bau]').forEach(a => a.addEventListener('click', () => setBau(a.dataset.bau)));

/* ---------- Speisekarte ---------- */
const chips = q('#chips'), cats = q('#cats');
CATS.forEach(c => {
  chips.insertAdjacentHTML('beforeend', `<a href="#k-${c.id}" data-c="${c.id}">${c.name}</a>`);
  const sec = document.createElement('div'); sec.className = 'cat'; sec.id = 'k-' + c.id;
  sec.innerHTML = `<h3>${c.name}</h3>${c.note ? `<p class="note">${c.note}</p>` : '<p class="note"></p>'}`;
  const cardMode = c.items.some(it => it.build || photoOf(c, it));
  const box = document.createElement('div'); box.className = cardMode ? 'grid' : 'list';
  c.items.forEach(it => {
    it.id = it.id || c.id + it.nr; const ph = photoOf(c, it);
    if (cardMode) {
      const el = document.createElement('article'); el.className = 'card';
      el.innerHTML = `<div class="ph">${ph ? `<img src="${ph}" alt="${c.name} ${it.name}" loading="lazy" width="800" height="800">` : '<div class="stg"></div>'}${it.nr ? `<span class="nr">Nr. ${it.nr}</span>` : ''}</div><div class="bd"><h4>${it.name}</h4><p>${it.desc || ''}</p><div class="ft"><span class="pr">${eur(it.price)}</span><button class="add">In den Warenkorb</button></div></div>`;
      if (!ph && it.build) lazyStage(q('.stg', el), c, it);
      q('.add', el).onclick = ev => openExtras(c, it, ev.currentTarget);
      box.appendChild(el);
    } else {
      const el = document.createElement('div'); el.className = 'row';
      el.innerHTML = `<div class="nm"><b>${it.nr ? it.nr + ' · ' : ''}${it.name}</b><span>${it.desc || ''}</span></div><span class="pr">${eur(it.price)}</span><button class="add" aria-label="${it.name} in den Warenkorb">+</button>`;
      q('.add', el).onclick = ev => EXTRAS_FOR(c) ? openExtras(c, it, ev.currentTarget) : (Cart.add({ k: it.id, name: it.name, sub: it.desc, price: it.price, img: null }), fly(ev.currentTarget, null));
      box.appendChild(el);
    }
  });
  sec.appendChild(box); cats.appendChild(sec);
});
// aktive Kategorie markieren
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { qa('a', chips).forEach(a => a.classList.toggle('on', a.dataset.c === e.target.id.slice(2))); const on = q('a.on', chips); if (on) chips.scrollTo({ left: on.offsetLeft - 20, behavior: 'smooth' }); } }), { rootMargin: '-40% 0px -55% 0px' });
qa('.cat').forEach(s => io.observe(s));

function presetSel(c, it) { const base = c.kind === 'pizza' ? { size: 's28', sauce: 'tomate', oel: 'ohne' } : { base: 'penne', sauce: 'sahne', bake: 'nein', oel: 'ohne' }; const s = { ...base, ...JSON.parse(JSON.stringify(it.preset || {})) }; s.extras = s.extras || {}; if (s.base === 'lasagne') s.base = 'penne'; return s; }
function lazyStage(host, c, it) {
  const ob = new IntersectionObserver(es => { if (es[0].isIntersecting) { ob.disconnect(); const st = new Stage(host, c.kind, it, { static: true }); st.apply(presetSel(c, it), false); if (c.kind === 'pizza') { st.bake(false); if (it.preset && it.preset.calzone) st.fold(false); } } }, { rootMargin: '300px' });
  ob.observe(host);
}

/* ---------- Belegen + Aufbacken beim Hinzufügen (ca. 1,4 s) ---------- */
const oven = q('#oven'); let busy = false;
function addDish(c, it, btn) {
  const img = photoOf(c, it);
  if (!it.build || reduce || busy || window.PP_MIN) { Cart.add({ k: it.id, name: it.name, sub: c.name, price: it.price, img }); fly(btn, img); return; }
  busy = true; const host = q('.stg', oven), pic = q('img', oven), lbl = q('.lbl', oven);
  pic.style.opacity = 0; pic.removeAttribute('src'); if (img) pic.src = img;
  const st = new Stage(host, c.kind, it, {}); const full = presetSel(c, it); const cur = { ...full, extras: {} };
  st.apply(JSON.parse(JSON.stringify(cur)), false);
  oven.classList.add('on'); lbl.textContent = 'Wird belegt …';
  const ks = Object.entries(full.extras); const per = Math.min(120, 300 / Math.max(1, ks.length));
  ks.forEach(([id, n], i) => setTimeout(() => { cur.extras[id] = n; st.apply(JSON.parse(JSON.stringify(cur)), true); }, 60 + i * per));
  const tBake = 600;
  setTimeout(() => { lbl.textContent = c.kind === 'pizza' ? 'Kurz in den Ofen …' : 'Wird geschwenkt …'; oven.classList.add('bake'); if (c.kind === 'pizza') { st.bake(true, 560); if (it.preset && it.preset.calzone) setTimeout(() => st.fold(true), 200); } else st.finish(560); }, tBake);
  setTimeout(() => { if (img) pic.style.opacity = 1; lbl.textContent = 'Im Warenkorb ✓'; }, tBake + 480);
  setTimeout(() => { oven.classList.remove('on', 'bake'); Cart.add({ k: it.id, name: it.name, sub: c.name, price: it.price, img }); fly(q('.box', oven), img); busy = false; }, tBake + 850);
}
function fly(from, img) {
  const b = q('#cartbtn'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump');
  if (!img || reduce) return; const r = from.getBoundingClientRect(), t = b.getBoundingClientRect();
  const f = document.createElement('img'); f.className = 'fly'; f.src = img; f.style.left = (r.left + r.width / 2 - 35) + 'px'; f.style.top = (r.top + r.height / 2 - 35) + 'px'; document.body.appendChild(f);
  requestAnimationFrame(() => { f.style.transform = `translate(${t.left + t.width / 2 - r.left - r.width / 2}px,${t.top + t.height / 2 - r.top - r.height / 2}px) scale(.3)`; f.style.opacity = .2; });
  setTimeout(() => f.remove(), 750);
}

/* ---------- Warenkorb ---------- */
const Cart = {
  a: JSON.parse(localStorage.getItem('pp_cart') || '[]'),
  save() { localStorage.setItem('pp_cart', JSON.stringify(this.a)); this.draw(); },
  add(o) { const f = this.a.find(x => x.k === o.k && x.sub === o.sub && x.price === o.price); f ? f.n++ : this.a.push({ ...o, n: 1 }); this.save(); },
  ch(i, d) { this.a[i].n += d; if (this.a[i].n < 1) this.a.splice(i, 1); this.save(); },
  draw() {
    q('#cartn').textContent = this.a.reduce((s, x) => s + x.n, 0);
    const sum = this.a.reduce((s, x) => s + x.n * x.price, 0); q('#sum').textContent = eur(sum);
    const rest = Math.max(0, MIN_ORDER - sum), mb = q('#minbar');
    if (mb) { mb.querySelector('i').style.transform = 'scaleX(' + Math.min(1, sum / MIN_ORDER) + ')'; mb.querySelector('span').textContent = rest > 0 ? 'Noch ' + eur(rest) + ' bis zum Mindestbestellwert von ' + eur(MIN_ORDER) : 'Mindestbestellwert erreicht'; mb.classList.toggle('ok', rest === 0); q('#order').classList.toggle('off', rest > 0); }
    const box = q('#items'); box.innerHTML = this.a.length ? '' : '<p class="empty">Noch nichts drin. Such dir was Leckeres aus.</p>';
    this.a.forEach((x, i) => { const el = document.createElement('div'); el.className = 'it'; el.innerHTML = `${x.img ? `<img src="${x.img}" alt="">` : ''}<div class="nm">${x.name}<small>${x.sub || ''} · ${eur(x.price)}</small></div><div class="q"><button aria-label="weniger">−</button><span>${x.n}</span><button aria-label="mehr">+</button></div>`; const [m, p] = qa('button', el); m.onclick = () => this.ch(i, -1); p.onclick = () => this.ch(i, 1); box.appendChild(el); });
  },
};
Cart.draw();
const drawer = q('#drawer'), shade = q('#shade'), openC = o => { drawer.classList.toggle('open', o); shade.classList.toggle('on', o); };
q('#cartbtn').onclick = () => openC(true); q('#cartx').onclick = () => openC(false); shade.onclick = () => openC(false);

/* ---------- Baukasten (Build your Pizza / Pasta) ---------- */
const bstage = q('#bstage'), bsteps = q('#bsteps'); let B = null;
const NAMES = { tomate: 'Tomatensauce', hollandaise: 'Hollandaise', sahne: 'Sahnesauce', tomatensauce: 'Tomatensauce', rosa: 'Rosa Sahnesauce', kaese: 'Käse-Sahnesauce', bolognese: 'Bolognese', carbonara: 'Carbonara', pesto: 'Pesto', oel: 'Olivenöl & Knoblauch' };
function setBau(k) {
  qa('.bau .tabs button').forEach(b => b.classList.toggle('on', b.dataset.k === k));
  q('#bauh').textContent = k === 'pizza' ? 'Build your Pizza' : 'Build your Pasta';
  const kind = k === 'pizza' ? 'pizza' : 'pan', cfg = k === 'pizza' ? PIZZA_BUILD : PASTA_BUILD;
  const item = { id: 'bau-' + k, name: k === 'pizza' ? 'Deine Pizza' : 'Deine Pasta', price: cfg.base };
  const st = new Stage(bstage, kind, item, {});
  const sel = k === 'pizza' ? { size: 's28', sauce: 'tomate', oel: 'ohne', extras: { cheese: 1 } } : { base: 'penne', sauce: 'sahne', bake: 'nein', oel: 'ohne', extras: {} };
  B = { k, kind, cfg, item, st, sel }; st.apply(JSON.parse(JSON.stringify(sel)), false); drawSteps();
}
function opts(step, list) { return list.map(o => `<button data-s="${step}" data-v="${o.id}" class="${B.sel[step] === o.id ? 'on' : ''}">${o.name}${o.price ? ' +' + eur(o.price) : ''}</button>`).join(''); }
function drawSteps() {
  const { k, cfg, sel } = B; const ks = KINDS[B.kind].steps; let h = '';
  if (k === 'pizza') {
    h += `<div class="step"><h4>Sauce</h4><div class="opts">${opts('sauce', [{ id: 'tomate', name: 'Tomatensauce' }, { id: 'hollandaise', name: 'Hollandaise' }])}</div></div>`;
    h += `<div class="step"><h4>Belag · je ${eur(EXTRA_PRICE)} · nochmal tippen = doppelt</h4><div class="opts">${cfg.toppings.map(t => tbtn(t)).join('')}</div></div>`;
  } else {
    h += `<div class="step"><h4>Nudeln / Beilage</h4><div class="opts">${opts('base', ks.find(s => s.k === 'base').opts.filter(o => cfg.bases.includes(o.id)))}</div></div>`;
    h += `<div class="step"><h4>Sauce</h4><div class="opts">${opts('sauce', cfg.sauces.map(id => ({ id, name: NAMES[id] || id })))}</div></div>`;
    h += `<div class="step"><h4>Zutaten · je ${eur(EXTRA_PRICE)}</h4><div class="opts">${cfg.extras.map(t => tbtn(t)).join('')}</div></div>`;
    h += `<div class="step"><h4>Überbacken mit Gouda</h4><div class="opts">${opts('bake', [{ id: 'nein', name: 'Nein' }, { id: 'ja', name: 'Ja', price: 1.5 }])}</div></div>`;
  }
  h += `<div class="sum"><span class="pr" id="bpr">${eur(bprice())}</span><button class="btn" id="badd">${k === 'pizza' ? 'Backen & in den Warenkorb' : 'Kochen & in den Warenkorb'}</button></div>`;
  bsteps.innerHTML = h;
  qa('[data-s]', bsteps).forEach(b => b.onclick = () => { B.sel[b.dataset.s] = b.dataset.v; B.st.apply(JSON.parse(JSON.stringify(B.sel)), true); drawSteps(); });
  qa('[data-t]', bsteps).forEach(b => b.onclick = () => { const id = b.dataset.t, n = B.sel.extras[id] || 0; if (n >= 2) delete B.sel.extras[id]; else B.sel.extras[id] = n + 1; B.st.apply(JSON.parse(JSON.stringify(B.sel)), true); drawSteps(); });
  q('#badd').onclick = () => bake();
}
function tbtn(t) { const n = B.sel.extras[t] || 0; return `<button data-t="${t}" class="${n ? 'on' : ''}">${(typeof T !== 'undefined' && T[t] ? T[t].n : t)}${n > 1 ? '<span class="q">2×</span>' : ''}</button>`; }
function bprice() {
  const { k, cfg, sel } = B; let p = cfg.base;
  if (k === 'pizza' && sel.size === 's41') p += SIZE_EXTRA_41;
  if (k === 'pasta') { if (['tagliatelle', 'tortellini'].includes(sel.base)) p += 1; if (sel.bake === 'ja') p += 1.5; }
  Object.entries(sel.extras).forEach(([id, n]) => { if (!(k === 'pizza' && id === 'cheese')) p += n * EXTRA_PRICE; });
  return Math.round(p * 100) / 100;
}
function bake() {
  const btn = q('#badd'), p = bprice(); btn.disabled = true; btn.textContent = B.k === 'pizza' ? 'Im Ofen …' : 'In der Pfanne …';
  bstage.classList.add('baking'); B.k === 'pizza' ? B.st.bake(true, 1300) : B.st.finish(1300);
  const desc = Object.keys(B.sel.extras).filter(x => x !== 'cheese').map(x => (T[x] ? T[x].n : x)).join(', ');
  setTimeout(() => { Cart.add({ k: B.item.id + JSON.stringify(B.sel), name: B.item.name, sub: desc || 'nach Wahl', price: p, img: null }); fly(bstage, null); openC(true); setBau(B.k); }, 1450);
}
qa('.bau .tabs button').forEach(b => b.onclick = () => setBau(b.dataset.k));
setBau('pizza');

/* ---------- Öffnungszeiten ---------- */
const H = [['Montag', '11:30–14:45 · 16:00–21:45'], ['Dienstag', '11:30–14:45 · 16:00–21:45'], ['Mittwoch', '11:30–14:45 · 16:00–21:45'], ['Donnerstag', '11:30–14:45 · 16:00–00:00'], ['Freitag', '11:30–14:45 · 16:00–03:00'], ['Samstag', '11:30–03:00'], ['Sonntag', '11:30–22:00']];
const today = (new Date().getDay() + 6) % 7;
q('#hours').innerHTML = H.map((h, i) => `<tr class="${i === today ? 'today' : ''}"><td>${h[0]}</td><td>${h[1]}</td></tr>`).join('');

/* ---------- Bewertungen: hochzählen, Sterne, Balken, Laufband ---------- */
const G = [[5, 471], [4, 36], [3, 11], [2, 3], [1, 7]];
q('#gbars').innerHTML = G.map(([s, n]) => `<div><span>${s}★</span><i><b data-w="${(n / 528 * 100).toFixed(1)}"></b></i><span>${n}</span></div>`).join('');
const TH = ['bestellt (30)', 'Pizzabrötchen (16)', 'Nudeln (15)', 'Lieferung (14)', 'Team (12)', 'perfekt (10)', 'Zutaten (6)', 'Belag (6)', 'Jungs (5)', 'Schinken (5)'];
q('#ticker').innerHTML = [...TH, ...TH].map(t => `<span>„${t.replace(/ \(/, '“ · ').replace(')', '× erwähnt')}</span>`).join('');
const rio = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; rio.disconnect();
  qa('[data-to]').forEach(el => { const to = +el.dataset.to, dec = +(el.dataset.dec || 0), t0 = performance.now(); const tick = t => { const k = Math.min(1, (t - t0) / 1400), v = to * (1 - Math.pow(1 - k, 3)); el.textContent = v.toLocaleString('de-DE', { minimumFractionDigits: dec, maximumFractionDigits: dec }); if (k < 1) requestAnimationFrame(tick); }; requestAnimationFrame(tick); });
  qa('.stars').forEach(s => s.style.setProperty('--p', s.dataset.p + '%')); qa('#gbars b').forEach(b => b.style.width = b.dataset.w + '%');
}), { threshold: .3 });
rio.observe(q('#bewertungen'));

/* ---------- Extras zu jedem Gericht ---------- */
const XS = s => s.split(' ');
const EXTRA_SETS = {
  pizza: PIZZA_BUILD.toppings.filter(t => t !== 'cheese'),
  pasta: PASTA_BUILD.extras, auflauf: PASTA_BUILD.extras, reis: PASTA_BUILD.extras,
  salat: XS('chicken tuna feta mozz egg olive onion paprika shrimp ham mushroom tomato peperoni rucola parmesan'),
  schnitzel: XS('mushroom broccoli onion paprika ham pineapple'),
  panini: XS('ham salami sucuk tuna mozz feta onion peperoni olive mushroom paprika tomato rucola'),
  broetchen: XS('ham salami sucuk tuna mozz feta spinach onion peperoni olive mushroom paprika')
};
/* echte Zusatzoptionen laut Speisekarte (alte Seite / Flyer) */
const EXTRA_OPTS = {
  pasta: [['ueberbacken', 'Mit Gouda überbacken', 1.5]],
  auflauf: [['holl', 'Mit Sauce Hollandaise', 1.5]],
  broetchen: [['aioli', 'Dip Aioli', 1.5], ['kraeuter', 'Dip Kräuterbutter', 1.5]],
  snacks: [['aioli', 'Dip Aioli', 1.5], ['mayo', 'Dip Mayo', 1.5], ['ketchup', 'Dip Ketchup', 1.5], ['suesssauer', 'Dip Süß-Sauer', 1.5], ['bbq', 'Dip BBQ', 1.5]]
};
const EXTRAS_FOR = c => EXTRA_SETS[c.id] || EXTRA_OPTS[c.id];
const xsheet = document.createElement('div'); xsheet.className = 'xs'; xsheet.setAttribute('role', 'dialog'); xsheet.setAttribute('aria-modal', 'true'); xsheet.setAttribute('aria-labelledby', 'xsh'); xsheet.hidden = true;
xsheet.innerHTML = '<div class="xs-shade"></div><div class="xs-box"><button class="xs-x" aria-label="Schließen">×</button><div class="xs-hd"><div class="xs-ph"></div><div><p class="eyebrow xs-sub"></p><h3 id="xsh"></h3><p class="xs-desc"></p></div></div><div class="xs-body"></div><div class="xs-ft"><span class="xs-sum"></span><button class="btn xs-go">In den Warenkorb</button></div></div>';
document.body.appendChild(xsheet);
let XS_ST = null;
function pieceSrc(id) { return (typeof PHOTO !== 'undefined' && PHOTO.pieces && PHOTO.pieces[id]) ? (window.PP_BASE||'') + 'assets/web/' + id + '_0.webp' : null; }
function openExtras(c, it, btn) {
  const set = EXTRA_SETS[c.id] || [], opts = EXTRA_OPTS[c.id] || [];
  if (!set.length && !opts.length) return addDish(c, it, btn);
  XS_ST = { c, it, btn, sel: {}, opt: {} };
  const ph = photoOf(c, it);
  q('.xs-ph', xsheet).innerHTML = ph ? `<img src="${ph}" alt="">` : '';
  q('.xs-sub', xsheet).textContent = c.name + (it.nr ? ' · Nr. ' + it.nr : '');
  q('#xsh').textContent = it.name; q('.xs-desc', xsheet).textContent = it.desc || '';
  let h = '';
  if (opts.length) h += `<h4>Dazu</h4><div class="xs-opts">${opts.map(o => `<button data-o="${o[0]}"><b>${o[1]}</b><span>+ ${eur(o[2])}</span></button>`).join('')}</div>`;
  if (set.length) h += `<h4>Extra-Zutaten <small>je ${eur(EXTRA_PRICE)} · nochmal tippen = doppelt</small></h4><div class="xs-grid">${set.map(t => { const src = pieceSrc(t); return `<button data-x="${t}">${src ? `<img src="${src}" alt="" loading="lazy">` : '<i></i>'}<span>${T[t] ? T[t].n : t}</span><em></em></button>`; }).join('')}</div>`;
  q('.xs-body', xsheet).innerHTML = h;
  qa('[data-x]', xsheet).forEach(b => b.onclick = () => { const id = b.dataset.x, n = XS_ST.sel[id] || 0; if (n >= 2) delete XS_ST.sel[id]; else XS_ST.sel[id] = n + 1; xsDraw(); });
  qa('[data-o]', xsheet).forEach(b => b.onclick = () => { const id = b.dataset.o; XS_ST.opt[id] = !XS_ST.opt[id]; xsDraw(); });
  xsDraw(); xsheet.hidden = false; requestAnimationFrame(() => xsheet.classList.add('open')); q('.xs-go', xsheet).focus({ preventScroll: true });
}
function xsPrice() { const s = XS_ST; let p = s.it.price; Object.values(s.sel).forEach(n => p += n * EXTRA_PRICE); (EXTRA_OPTS[s.c.id] || []).forEach(o => { if (s.opt[o[0]]) p += o[2]; }); return p; }
function xsDraw() {
  qa('[data-x]', xsheet).forEach(b => { const n = XS_ST.sel[b.dataset.x] || 0; b.classList.toggle('on', !!n); q('em', b).textContent = n > 1 ? '2×' : n ? '✓' : ''; });
  qa('[data-o]', xsheet).forEach(b => b.classList.toggle('on', !!XS_ST.opt[b.dataset.o]));
  q('.xs-sum', xsheet).textContent = eur(xsPrice());
}
function closeExtras() { xsheet.classList.remove('open'); setTimeout(() => { xsheet.hidden = true; }, 260); }
q('.xs-x', xsheet).onclick = closeExtras; q('.xs-shade', xsheet).onclick = closeExtras;
addEventListener('keydown', e => { if (e.key === 'Escape' && !xsheet.hidden) closeExtras(); });
q('.xs-go', xsheet).onclick = () => {
  const { c, it, btn, sel, opt } = XS_ST; const keys = Object.keys(sel), ok = (EXTRA_OPTS[c.id] || []).filter(o => opt[o[0]]);
  const names = keys.map(k => (sel[k] > 1 ? '2× ' : '') + (T[k] ? T[k].n : k)).concat(ok.map(o => o[1]));
  const it2 = { ...it, id: it.id + (names.length ? '+' + keys.map(k => k + sel[k]).concat(ok.map(o => o[0])).join('.') : ''), price: xsPrice(), desc: names.length ? 'mit ' + names.join(', ') : it.desc };
  if (it.build) it2.preset = { ...(it.preset || {}), extras: { ...((it.preset || {}).extras || {}) } }, keys.forEach(k => { it2.preset.extras[k] = Math.min(2, (it2.preset.extras[k] || 0) + sel[k]); });
  closeExtras();
  if (!it.build && !photoOf(c, it)) { Cart.add({ k: it2.id, name: it.name, sub: it2.desc, price: it2.price, img: null }); fly(btn, null); return; }
  setTimeout(() => addDishX(c, it2, btn), 280);
};
function addDishX(c, it, btn) { const sub0 = c.name; const add0 = Cart.add.bind(Cart); Cart.add = o => { Cart.add = add0; add0({ ...o, sub: it.desc && it.desc.startsWith('mit ') ? it.desc : sub0 }); }; addDish(c, it, btn); }

})();
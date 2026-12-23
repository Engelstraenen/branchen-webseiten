// Seitenlogik: Scrollstand → Bühne, Bon-Navigation, Preisrechner, Prüflisten
const $ = (s, w = document) => w.querySelector(s), $$ = (s, w = document) => [...w.querySelectorAll(s)];
const klemme = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), euro = (n) => n.toLocaleString('de-DE', { minimumFractionDigits: 2 }) + ' €';
const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---- Menü ---- */
const mk = $('.kopf__menue'), menue = $('#menue');
function menueZu(auf) { menue.hidden = !auf; mk.setAttribute('aria-expanded', auf); mk.textContent = auf ? 'Schließen' : 'Menü'; document.documentElement.classList.toggle('menue-auf', auf); }
mk.addEventListener('click', () => menueZu(menue.hidden)); menue.addEventListener('click', (e) => e.target.closest('a') && menueZu(false));
addEventListener('keydown', (e) => e.key === 'Escape' && !menue.hidden && (menueZu(false), mk.focus()));

const rollen = () => document.documentElement.classList.toggle('gescrollt', scrollY > 60); addEventListener('scroll', rollen, { passive: true }); rollen();

/* ---- Bühne ---- */
const cv = $('.buehne__bild'), strecke = $('.strecke'), kopfModell = $('[data-modell]');
const schriften = Promise.all(['500 20px Aleo', '20px "Fira Mono"', '500 20px "Fira Mono"', '500 20px "Fira Sans"'].map((f) => document.fonts.load(f)));
async function ladeBuehne(opt) {
  await schriften; const { buehne } = await import('./buehne.js');
  try { return buehne(cv, opt); } catch (e) { document.documentElement.classList.add('ohne-3d'); return null; }
}
if (strecke) hauptseite();
if (kopfModell) unterseite();

async function hauptseite() {
  const szenen = $$('.szene'), n = szenen.length, zeilen = $$('.mitlauf li'), summe = $('.mitlauf__summe output'), leiste = $('.leiste output'), spalte = $('.blatt .bon');
  const ziel = () => klemme(-strecke.getBoundingClientRect().top / (strecke.offsetHeight - innerHeight)) * (n - 1);
  const WERT = [0, 29, 88, 88, 88, 88, 88, 88, 88]; let T = ziel(), alt = -1, zuletzt = 0, maus = 0;
  const text = (t) => {
    szenen.forEach((s, i) => { const d = t - i, an = i === 0 ? d < 0.32 : i === n - 1 ? d > -0.05 : d > -0.3 && d < 0.38; s.classList.toggle('an', an); s.inert = !an; });
    const k = Math.round(t); zeilen.forEach((z, i) => { z.classList.toggle('da', t >= i - 0.35); z.classList.toggle('jetzt', i === Math.min(k, zeilen.length - 1)); });
    summe.textContent = leiste.textContent = euro(k === 3 ? 112 : WERT[k]);
  };
  $$('[data-station]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); scrollTo({ top: strecke.offsetTop + (strecke.offsetHeight - innerHeight) * a.dataset.station / (n - 1), behavior: ruhig ? 'auto' : 'smooth' }); }));
  text(T); addEventListener('scroll', () => { text(ziel()); document.documentElement.classList.toggle('strecke-vorbei', strecke.getBoundingClientRect().bottom < innerHeight * 0.6); }, { passive: true });
  const b = await ladeBuehne({ ruhig }); if (!b) return;
  addEventListener('pointermove', () => { maus = 40; }, { passive: true });
  addEventListener('resize', () => { b.groesse(); alt = -1; });
  T = ziel(); let erst = true;
  requestAnimationFrame(function bild(z) {
    requestAnimationFrame(bild); const dt = Math.min(0.1, (z - zuletzt) / 1000); zuletzt = z;
    if (strecke.getBoundingClientRect().bottom < -50 || document.hidden) return;
    const zl = ziel(); T += (zl - T) * (ruhig ? 1 : 1 - Math.exp(-dt * 7)); if (Math.abs(zl - T) < 0.0004) T = zl;
    if (T === alt && T > 0.9 && maus <= 0) return; maus--; alt = T;
    const r = spalte.getBoundingClientRect();
    b.zeichne(T, z / 1000, dt, { spalte: r.width, mitte: r.left + r.width / 2 - cv.clientWidth / 2 });
    if (erst) { erst = false; requestAnimationFrame(() => document.documentElement.classList.add('mit-3d')); }
    window.fertig = T === zl;
  });
}

async function unterseite() {
  const b = await ladeBuehne({ ruhig, modell: kopfModell.dataset.modell }); if (!b) return;
  addEventListener('resize', b.groesse);
  const kn = $('.oeffnen'), start = performance.now(); let auf = 0, zl = 0, vor = 0;
  if (kn) { const an = kn.textContent; kn.addEventListener('click', () => { zl = zl ? 0 : 1; kn.setAttribute('aria-pressed', !!zl); kn.textContent = zl ? kn.dataset.zu : an; }); }
  requestAnimationFrame(function bild(z) {
    requestAnimationFrame(bild); const dt = Math.min(0.1, (z - vor) / 1000); vor = z;
    if (cv.getBoundingClientRect().bottom < 0 || document.hidden) return;
    const s = klemme(dt / 1.5); auf = zl > auf ? Math.min(zl, auf + s) : Math.max(zl, auf - s);
    const falten = ruhig ? 1 : klemme((z - start - 250) / 2300);
    b.zeichne(0, z / 1000, dt, { auf, falten }); document.documentElement.classList.add('mit-3d'); window.fertig = falten === 1;
  });
}

/* ---- Preisrechner ---- */
const rechner = $('.rechner');
if (rechner) {
  const LEIST = { tuer: ['Öffnung', 59, 0], zu: ['Öffnung', 89, 24], auto: ['Öffnung', 79, 0], tresor: ['Öffnung ab', 149, 0], zylinder: ['Montage', 35, 24], fenster: ['Montage', 45, 39] };
  const wert = $('.rechner__summe output'), posten = $('.rechner__posten'), balken = $('.vergleich'); let jetzt = 0, lauf;
  const rechne = () => {
    const [name, arbeit, mat] = LEIST[rechner.leistung.value], nacht = rechner.nacht.checked, we = rechner.wochenende.checked, zu = (nacht ? 20 : 0) + (we ? 20 : 0), s = 29 + arbeit + mat + zu;
    posten.innerHTML = [['Anfahrt', 29], [name, arbeit], ...(mat ? [['Material', mat]] : []), ['Zuschlag', zu]].map(([a, w]) => `<li><span>${a}</span><span>${w ? euro(w) : '0 €'}</span></li>`).join('');
    rechner.tag.checked = !nacht && !we; cancelAnimationFrame(lauf); const von = jetzt, t0 = performance.now();
    (function zaehle(t) { const k = ruhig ? 1 : klemme((t - t0) / 420); jetzt = von + (s - von) * (1 - (1 - k) ** 3); wert.textContent = euro(Math.round(jetzt)); if (k < 1) lauf = requestAnimationFrame(zaehle); })(t0);
    const teuer = nacht || we, richt = teuer ? 180 : 100, tuer = 88 + zu; balken.style.setProperty('--wir', tuer / 200); balken.style.setProperty('--richt', richt / 200);
    $('.vergleich__wir').textContent = `${tuer} €`; $('.vergleich__richt').textContent = `rund ${richt} €`; $('.vergleich__wann').textContent = teuer ? 'nachts oder am Wochenende' : 'werktags am Tag';
  };
  rechner.addEventListener('change', (e) => { if (e.target.name === 'tag' && rechner.tag.checked) rechner.nacht.checked = rechner.wochenende.checked = false; rechne(); }); rechne();
  $$('[data-leistung]').forEach((a) => a.addEventListener('click', () => { rechner.leistung.value = a.dataset.leistung; rechne(); }));
}

/* ---- Prüflisten ---- */
$$('.pruefung').forEach((p) => { const e = $('.pruefung__urteil', p), texte = JSON.parse(p.dataset.texte); const f = () => { const n = $$('input:checked', p).length; e.textContent = texte[Math.min(n, texte.length - 1)]; e.dataset.n = n; }; p.addEventListener('change', f); f(); });

/* ---- Schließplan ---- */
const plan = $('.schliessplan');
if (plan) { const f = () => { const n = $$('input:checked', plan).length, wer = $$('tbody tr', plan).map((r) => [$('th', r).textContent, $$('input:checked', r).length]); $('.schliessplan__text').textContent = `${wer.length} Schlüssel, ${n} Berechtigungen. ${wer.map(([a, z]) => `${a}: ${z} von 5 Türen`).join(', ')}.`; }; plan.addEventListener('change', f); f(); }

/* ---- Formulare der Demo ---- */
$$('form[data-demo]').forEach((f) => f.addEventListener('submit', (e) => { e.preventDefault(); const m = $('[role=status]', f); if (!f.checkValidity()) { f.reportValidity(); return; } m.textContent = 'Danke. Das ist eine Demo, es wurde nichts verschickt.'; }));

/* ---- Einblenden und Hochzählen ---- */
const io = new IntersectionObserver((es) => es.forEach((e) => { if (!e.isIntersecting) return; io.unobserve(e.target); e.target.classList.add('gesehen');
  const z = e.target.dataset.zahl; if (z && !ruhig) { const t0 = performance.now(), k = (z.split(',')[1] || '').length, v = parseFloat(z.replace(',', '.')); (function l(t) { const q = klemme((t - t0) / 1200); e.target.textContent = (v * (1 - (1 - q) ** 3)).toLocaleString('de-DE', { minimumFractionDigits: k, maximumFractionDigits: k }); if (q < 1) requestAnimationFrame(l); })(t0); } }), { threshold: 0.35 });
$$('.sterne, .balken, .vergleich, [data-zahl], .unterschrift').forEach((e) => io.observe(e));

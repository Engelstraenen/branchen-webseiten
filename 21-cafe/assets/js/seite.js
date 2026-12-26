const $ = (s, w = document) => w.querySelector(s), $$ = (s, w = document) => [...w.querySelectorAll(s)];
const V = new URL(import.meta.url).search;
const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
const handy = matchMedia('(max-width: 860px), (max-height: 500px)').matches;
const euro = (n) => n.toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';
const klemme = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const weich = (x, a, b) => { const t = klemme((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const weg = (el) => klemme(-el.getBoundingClientRect().top / Math.max(1, el.offsetHeight - innerHeight));

/* Menü */
const burger = $('.burger'), menue = $('.menue');
function menueStellen(auf) {
  burger.setAttribute('aria-expanded', auf); menue.classList.toggle('auf', auf); menue.inert = !auf;
  document.documentElement.style.overflow = auf ? 'hidden' : '';
}
burger.addEventListener('click', () => menueStellen(burger.getAttribute('aria-expanded') !== 'true'));
menue.addEventListener('click', (e) => { if (e.target.closest('a')) menueStellen(false); });
addEventListener('keydown', (e) => { if (e.key === 'Escape' && menue.classList.contains('auf')) { menueStellen(false); burger.focus(); } });

/* Öffnungszeiten: Mo–Fr 8–18, Sa–So 9–17 */
const lokal = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const inTagen = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return d; };
const wieTag = (s) => new Date(s + 'T12:00').toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' });
function zeiten(tag, schritt, vorlauf = 15, schluss = 15) {
  const we = [0, 6].includes(tag.getDay()), jetzt = new Date(), heute = lokal(tag) === lokal(jetzt), liste = [];
  const frueh = heute ? jetzt.getHours() * 60 + jetzt.getMinutes() + vorlauf : 0;
  for (let m = we ? 540 : 480; m <= (we ? 1020 : 1080) - schluss; m += schritt) if (m >= frueh) liste.push(`${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`);
  return liste;
}
const optionen = (feld, werte, texte = werte) => feld.replaceChildren(...werte.map((w, i) => new Option(texte[i], w)));
function tagUndZeit(form, abTagen, schritt, schluss) {
  const { tag, zeit } = form.elements;
  tag.min = lokal(inTagen(abTagen)); tag.max = lokal(inTagen(90));
  const fuelle = () => {
    const alt = zeit.value, w = tag.value ? zeiten(new Date(tag.value + 'T12:00'), schritt, 30, schluss) : [];
    if (w.length) optionen(zeit, w, w.map((x) => x + ' Uhr')); else zeit.replaceChildren(new Option('Heute nichts mehr frei', ''));
    if (w.includes(alt)) zeit.value = alt; else if (!alt && w.includes('10:00')) zeit.value = '10:00';
  };
  tag.value = lokal(inTagen(Math.max(1, abTagen))); tag.addEventListener('change', fuelle); fuelle();
}

/* Korb */
let korb = [];
try { korb = JSON.parse(localStorage.fensterplatz || '[]'); if (!Array.isArray(korb)) korb = []; } catch { korb = []; }
const korbFenster = $('#korb');
function korbZeigen() {
  try { korb.length ? localStorage.fensterplatz = JSON.stringify(korb) : localStorage.removeItem('fensterplatz'); } catch { /* privater Modus */ }
  const n = korb.reduce((s, k) => s + k.menge, 0);
  $('.korb-knopf').hidden = !n; $('[data-anzahl]').textContent = n;
  $('.bon').replaceChildren(...korb.map((k, i) => {
    const li = document.createElement('li'), name = document.createElement('span'), preis = document.createElement('span'), raus = document.createElement('button');
    name.textContent = `${k.menge} × ${k.name}`; preis.textContent = euro(k.preis * k.menge);
    raus.type = 'button'; raus.textContent = '−'; raus.setAttribute('aria-label', `Ein ${k.name} weniger`);
    raus.addEventListener('click', () => { if (!--k.menge) korb.splice(i, 1); korbZeigen(); });
    li.append(name, preis, raus); return li;
  }));
  $('[data-gesamt]').textContent = euro(korb.reduce((s, k) => s + k.preis * k.menge, 0));
  $('.leer').hidden = !!n; $('.mit-ware').hidden = !n;
  $$('.zettel').forEach((z) => z.classList.toggle('drin', korb.some((k) => k.id === z.dataset.id)));
}
function dazu(id, name, preis) {
  const k = korb.find((x) => x.id === id); k ? k.menge++ : korb.push({ id, name, preis, menge: 1 });
  $('.melde', korbFenster).textContent = ''; korbZeigen();
}
$$('.zettel').forEach((z) => z.addEventListener('click', () => dazu(z.dataset.id, z.dataset.name, +z.dataset.preis)));
korbZeigen();

/* Fenster für Korb und Tisch */
$$('[data-auf]').forEach((b) => b.addEventListener('click', () => {
  const f = $('#' + b.dataset.auf); $('.melde', f).textContent = '';
  if (f === korbFenster) {
    let n = 0, w = [];
    while (!w.length) w = zeiten(inTagen(n++), 15);
    const wann = n === 1 ? 'Heute' : n === 2 ? 'Morgen' : wieTag(lokal(inTagen(n - 1)));
    optionen(f.querySelector('select'), w, w.map((x) => `${wann}, ${x} Uhr`));
  }
  menueStellen(false); f.showModal();
}));
$$('dialog').forEach((d) => {
  d.addEventListener('click', (e) => { if (e.target === d) d.close(); });
  $('form', d).addEventListener('submit', (e) => {
    if (e.submitter?.value === 'zu') return;
    e.preventDefault(); const f = e.target.elements;
    if (d === korbFenster) {
      const wann = f.zeit.selectedOptions[0].text; korb = []; korbZeigen(); $('.leer', d).hidden = true;
      $('.melde', d).textContent = `Danke, ${f.name.value}. ${wann} liegt alles bereit. (Demo: Es wurde nichts verschickt.)`;
    } else $('.melde', d).textContent = `Danke, ${f.name.value}. ${wieTag(f.tag.value)}, ${f.zeit.value} Uhr, ${f.p.value === '1' ? 'eine Person' : f.p.value + ' Personen'}. (Demo: Es wurde nichts verschickt.)`;
  });
});
tagUndZeit($('#tisch form'), 0, 30, 60);

/* Ganzer Kuchen */
const torte = $('#torte-form');
if (torte) {
  tagUndZeit(torte, 2, 30, 30);
  const PREIS = { 8: 32, 12: 42, 16: 54 };
  const rechne = () => { $('output', torte).textContent = euro(PREIS[torte.elements.st.value]); };
  torte.addEventListener('change', rechne); rechne();
  torte.addEventListener('submit', (e) => { e.preventDefault(); const f = torte.elements; $('.melde', torte).textContent = `Danke, ${f.name.value}. Beerenkuchen, ${f.st.value} Stücke, ${wieTag(f.tag.value)} um ${f.zeit.value} Uhr. (Demo: Es wurde nichts verschickt.)`; });
}

/* Dein Kaffee */
const dein = $('.dein');
if (dein) {
  const regler = $('[name=ml]'), leinwand = $('[data-tassen]');
  const NAME = { schwarz: 'Kaffee schwarz', milch: 'Kaffee mit Milch', hafer: 'Kaffee mit Haferdrink' }, AUF = { schwarz: 0, milch: .3, hafer: .4 };
  let tassen;
  const stand = () => { const milch = $('[name=milch]:checked').value, ml = +regler.value; return { milch, ml, preis: Math.round((3.1 + (ml - 230) * .005 + AUF[milch]) * 10) / 10 }; };
  const zeige = () => {
    const s = stand(); regler.style.setProperty('--w', (s.ml - 120) / 2.3 + '%');
    $('.groesse output').textContent = s.ml + ' ml'; $('.summe strong').textContent = euro(s.preis); tassen?.waehle(s);
  };
  dein.addEventListener('input', zeige); zeige();
  $('[data-kaffee]').addEventListener('click', () => { const s = stand(); dazu(`kaffee-${s.milch}-${s.ml}`, `${NAME[s.milch]}, ${s.ml} ml`, s.preis); $('.korb-knopf').click(); });
  let geholt = false;
  new IntersectionObserver(async ([e]) => {
    if (e.isIntersecting && !geholt) {
      geholt = true;
      try { const m = await import('./tassen.js' + V); tassen = await m.startTassen(leinwand, { handy, ruhig }); zeige(); new ResizeObserver(() => tassen.groesse()).observe(leinwand); }
      catch (f) { const i = new Image(); i.src = 'assets/img/tassen.webp' + V; i.alt = leinwand.getAttribute('aria-label'); i.onerror = () => i.remove(); leinwand.replaceWith(i); }
    }
    tassen?.pause(!e.isIntersecting);
  }, { rootMargin: '600px 0px' }).observe(leinwand);
}

/* Scrollstrecken */
const bezug = $('.bezug'), milchTeil = $('.milch');
if (bezug) {
  const hell = $('.aufhellen'), text = $('.bezug__text'), uhr = $('.uhr'), sek = $('[data-sek]'), gramm = $('[data-gramm]'), strich = $('.uhr__strich i'), leinwand = $('canvas', bezug);
  let b;
  const zaehle = (q) => {
    const s = q * 25; sek.textContent = Math.round(s) + ' s';
    gramm.textContent = Math.round(36 * klemme((s - 5) / 20) ** 1.12) + ' g'; strich.style.transform = `scaleX(${q})`;
  };
  const stelle = () => {
    const p = weg(bezug);
    if (b) b.setze(p); else zaehle(klemme(p / .75));
    const da = 1 - weich(p, .72, .84); text.style.opacity = uhr.style.opacity = da; text.inert = da < .1;
    hell.style.opacity = weich(p, .84, .97);
    if (milchTeil) {
      const q = weg(milchTeil), auf = weich(q, .02, .2), zu = weich(q, .42, .56) * (1 - weich(q, .6, .76));
      $('.schleier').style.opacity = Math.max(1 - auf, zu); $('[data-lage=dampf]').style.opacity = 1 - weich(q, .52, .6);
      $('[data-lage=dampf]').style.transform = `scale(${1 + q * .16})`; $('[data-lage=tasse]').style.transform = `scale(${1.14 - .14 * weich(q, .5, 1)})`;
      $('.milch__satz').style.opacity = weich(q, .16, .24) * (1 - weich(q, .4, .48)); $('.herkunft').style.opacity = weich(q, .74, .84);
    }
  };
  addEventListener('scroll', stelle, { passive: true }); addEventListener('resize', stelle); stelle();
  requestAnimationFrame(() => setTimeout(async () => {
    try {
      const m = await import('./buehne.js' + V); b = await m.startBuehne(leinwand, { handy, ruhig, melde: zaehle }); stelle(); leinwand.classList.add('da'); b.los();
      new ResizeObserver(() => b.groesse()).observe(leinwand);
      new IntersectionObserver(([e]) => b.pause(!e.isIntersecting)).observe(bezug);
    } catch (f) { document.documentElement.classList.add('ohne-3d'); }
  }, 60));
}

/* Kopf über hellen Flächen */
const kopf = $('.kopf');
const kopfStellen = () => {
  const imBezug = bezug && bezug.getBoundingClientRect().bottom > 60, inMilch = !imBezug && milchTeil && milchTeil.getBoundingClientRect().bottom > 60;
  const offen = menue.classList.contains('auf');
  kopf.classList.toggle('hell', !offen && !!imBezug && weg(bezug) < .85); kopf.classList.toggle('fest', !offen && !imBezug && !inMilch);
};
new MutationObserver(kopfStellen).observe(menue, { attributeFilter: ['class'] });
addEventListener('scroll', kopfStellen, { passive: true }); kopfStellen();

/* Stimmen wechseln nacheinander */
$$('[data-stimmen]').forEach((a, i) => {
  const texte = JSON.parse(a.dataset.stimmen), q = $('blockquote', a); let n = 0; q.textContent = texte[0];
  if (!ruhig) setInterval(() => { q.style.opacity = 0; setTimeout(() => { q.textContent = texte[n = (n + 1) % texte.length]; q.style.opacity = 1; }, 420); }, 7000 + i * 1800);
});
/* Kurve zeichnet sich */
const kurve = $('.kurve');
if (kurve && !ruhig) new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); kurve.animate([{ strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDasharray: 1, strokeDashoffset: 0 }], { duration: 2500, easing: 'ease-in' }); } }, { threshold: .5 }).observe(kurve);

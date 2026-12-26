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
    } else $('.melde', d).textContent = `Danke, ${f.name.value}. ${f.platz.value ? f.platz.selectedOptions[0].text.split(',')[0] + ', ' : ''}${wieTag(f.tag.value)}, ${f.zeit.value} Uhr, ${f.p.value === '1' ? 'eine Person' : f.p.value + ' Personen'}. (Demo: Es wurde nichts verschickt.)`;
  });
});
tagUndZeit($('#tisch form'), 0, 30, 60);
$('#tisch form').addEventListener('change', ({ target: t, currentTarget: { elements: f } }) => {
  const max = { 'glas-links': 2, 'glas-rechts': 2, mitte: 4 }[f.platz.value] || 6;
  if (+f.p.value <= max) return;
  if (t.name === 'platz') f.p.value = String(max); else f.platz.value = +f.p.value > 4 ? 'lang' : 'mitte';
});

/* Jetzt offen? */
{
  const j = new Date(), we = [0, 6].includes(j.getDay()), m = j.getHours() * 60 + j.getMinutes(), auf = we ? 540 : 480, zu = we ? 1020 : 1080, morgenWe = [5, 6].includes(j.getDay());
  const t = m < auf ? `Heute ab ${auf / 60} Uhr offen` : m < zu ? `Jetzt offen, bis ${zu / 60} Uhr` : `Morgen ab ${morgenWe ? 9 : 8} Uhr offen`;
  $$('[data-offen]').forEach((e) => { e.textContent = t; });
}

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

/* Eine 3D-Bühne holen, sobald ihr Kapitel näher kommt */
function buehneHolen(teil, datei, starte, fertig) {
  const leinwand = $('canvas', teil); let b, geholt = false, nah = false;
  const hole = async () => {
    if (!geholt) {
      geholt = true;
      try {
        const m = await import(`./${datei}.js${V}`); b = await m[starte](leinwand, { handy, ruhig });
        leinwand.classList.add('da'); teil.classList.add('bereit'); b.pause(!nah); fertig(b); new ResizeObserver(() => { b.groesse(); fertig(b); }).observe(leinwand);
      } catch (f) { teil.classList.add('ohne-3d', 'bereit'); }
    }
  };
  new IntersectionObserver(([e]) => { if (e.isIntersecting) hole(); }, { rootMargin: '300% 0px' }).observe(teil);
  new IntersectionObserver(([e]) => { nah = e.isIntersecting; b?.pause(!nah); }, { rootMargin: '10% 0px' }).observe(teil);
}

/* Milch: aufschäumen, eingießen, Herz */
if (milchTeil) {
  const saetze = $$('.milch__satz', milchTeil), schild = $('.herkunft'), grad = $('[data-grad]'), hell = $('.aufhellen', milchTeil); let m;
  const stelle = () => {
    const q = weg(milchTeil), p = klemme(q / .88);
    m?.setze(p); grad.textContent = Math.round(4 + 58 * klemme((p - .1) / .27));
    saetze.forEach((s) => { const a = +s.dataset.von, z = +s.dataset.bis, d = weich(p, a, a + .03) * (1 - weich(p, z - .03, z)); s.style.opacity = d; s.style.transform = `translateY(${(1 - weich(p, a, a + .05)) * 26}px)`; });
    schild.style.opacity = weich(p, .90, .96) * (1 - weich(q, .95, .985)); hell.style.opacity = weich(q, .945, 1);
  };
  addEventListener('scroll', stelle, { passive: true }); addEventListener('resize', stelle); stelle();
  buehneHolen(milchTeil, 'milch', 'startMilch', (b) => { m = b; stelle(); });
}

/* Fenster am Abend: Lampen gehen an, Tisch wählen, zurück auf die Straße zu den Bewertungen */
const abend = $('.abend');
const abendStand = () => { const q = weg(abend); return q < .72 ? klemme(q / .46) : 1 - .4 * weich(q, .72, .86); };
if (abend) {
  const satz = $('.abend__satz'), platz = $('.platz'), stimmen = $('.abend .stimmen'), orte = $('.orte'), was = $('.platz__was'); let f, wahl = null;
  const TISCH = { 'glas-links': ['Links am Glas', 'Zwei Plätze an der Ziegelwand. Hier siehst du zuerst, wer kommt.', 2], 'glas-rechts': ['Rechts am Glas', 'Zwei Plätze, nah an der Theke.', 2], mitte: ['Runder Tisch', 'Bis zu vier Plätze, mitten im Raum.', 4], lang: ['Langer Tisch', 'Bis zu sechs Plätze, hinten vor der Maschine.', 6] };
  const knoepfe = Object.entries(TISCH).map(([id, [n, , p]]) => {
    const k = document.createElement('button'); k.type = 'button'; k.dataset.id = id; k.setAttribute('aria-label', `${n}, ${p} Plätze`); k.setAttribute('aria-pressed', 'false'); k.textContent = p;
    k.addEventListener('click', () => waehle(wahl === id ? null : id)); orte.append(k); return k;
  });
  const waehle = (id) => {
    wahl = id; f?.waehle(id); knoepfe.forEach((k) => k.setAttribute('aria-pressed', k.dataset.id === id));
    was.textContent = id ? TISCH[id][1] : 'Tipp auf einen Tisch.'; $('h2', platz).textContent = id ? TISCH[id][0] + '.' : 'Such dir deinen Platz.';
  };
  const lege = () => f?.orte().forEach((o) => { const k = knoepfe.find((x) => x.dataset.id === o.id); k.style.transform = `translate(${o.x}px,${o.y}px) translate(-50%,-50%)`; });
  $('[data-platz]').addEventListener('click', () => {
    const form = $('#tisch form').elements; form.platz.value = wahl || ''; if (wahl) form.p.value = String(TISCH[wahl][2]);
    $('#tisch .melde').textContent = ''; $('#tisch').showModal();
  });
  $('canvas', abend).addEventListener('click', (e) => { if (platz.inert) return; const r = e.currentTarget.getBoundingClientRect(), id = f?.trifft(e.clientX - r.left, e.clientY - r.top); if (id) waehle(id); });
  const stelle = () => {
    const q = weg(abend), p = abendStand(); f?.setze(p);
    satz.style.opacity = weich(q, .1, .16) * (1 - weich(q, .27, .33));
    const t = weich(q, .42, .47) * (1 - weich(q, .70, .74)), s = weich(q, .82, .9);
    platz.style.opacity = orte.style.opacity = t; platz.inert = orte.inert = t < .5; stimmen.style.opacity = s; stimmen.inert = s < .5;
    platz.style.pointerEvents = t < .5 ? 'none' : ''; $('.leiste').classList.toggle('weg', t > .5); if (t > 0) lege();
    if (q > .74 && wahl) waehle(null);
  };
  addEventListener('scroll', stelle, { passive: true }); addEventListener('resize', stelle); stelle();
  buehneHolen(abend, 'fenster', 'startFenster', (b) => { f = b; f.waehle(wahl); stelle(); requestAnimationFrame(lege); });
}
/* Links auf Stationen innerhalb des Fensters */
const STATION = { '#platz': .56, '#stimmen': 1, '#milch': .3 };
function springe(h) {
  const teil = h === '#milch' ? milchTeil : abend; if (!(h in STATION) || !teil) return false;
  scrollTo({ top: scrollY + teil.getBoundingClientRect().top + (teil.offsetHeight - innerHeight) * STATION[h], behavior: 'instant' }); return true;
}
document.addEventListener('click', (e) => { const a = e.target.closest('a[href^="#"]'); if (a && springe(a.hash)) { e.preventDefault(); history.replaceState(null, '', a.hash); } });
if (location.hash in STATION) {
  // Browser springen beim Laden selbst zum Anfang des Kapitels, manche erst nach dem load-Ereignis
  let selbst = false; ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach((e) => addEventListener(e, () => { selbst = true; }, { once: true, passive: true }));
  const los = () => { if (!selbst) springe(location.hash); };
  addEventListener('load', () => { los(); setTimeout(los, 150); setTimeout(los, 600); });
}

/* Kopf über hellen Flächen */
const kopf = $('.kopf');
const kopfStellen = () => {
  const drin = (t) => { if (!t) return false; const r = t.getBoundingClientRect(); return r.top <= 1 && r.bottom > 60; };
  const imBezug = drin(bezug), inMilch = drin(milchTeil), imAbend = drin(abend), hoch = innerHeight > innerWidth, offen = menue.classList.contains('auf');
  const dunkel = imBezug ? weg(bezug) < .85 : inMilch ? weg(milchTeil) > .05 && weg(milchTeil) < .37 : imAbend && abendStand() > (hoch ? .56 : .12);
  kopf.classList.toggle('hell', !offen && dunkel); kopf.classList.toggle('fest', !offen && !imBezug && !inMilch && !imAbend);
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

/* Mahlgrad: Richtwerte für 18 g Kaffee und 36 g in der Tasse */
const mahl = $('[name=mahl]');
if (mahl) {
  const stufe = [[17, 'sauer und dünn', 'Zu grob. Das Wasser rauscht durch und nimmt fast nur die Säure mit.'], [22, 'spritzig, wenig Körper', 'Etwas zu grob. Eine Raste feiner.'], [28.5, 'rund und süß', 'So soll es sein. Säure, Süße und Bitteres halten sich die Waage.'], [36, 'kräftig, leicht bitter', 'Etwas zu fein. Eine Raste gröber.'], [99, 'bitter und trocken', 'Zu fein. Das Wasser kommt kaum durch und löst die Bitterstoffe.']];
  const x = (s) => 40 + s * 13.1;
  const zeige = () => {
    const v = mahl.value / 100, sek = 25 * Math.exp((.5 - v) * 1.12), [, g, t] = stufe.find((k) => sek < k[0]), a = Math.min(sek * .22, 9), e = x(sek);
    mahl.style.setProperty('--w', v * 100 + '%'); $('[data-mzeit]').textContent = Math.round(sek) + ' s'; $('[data-mgeschmack]').textContent = g; $('[data-mtext]').textContent = t;
    $('.mahl__kurve').setAttribute('d', `M40 210L${x(a)} 208C${x(a + sek * .2)} 190 ${x(sek * .7)} 100 ${e} 47`); $('.mahl__ende').setAttribute('cx', e); $('.mahl__ende').setAttribute('cy', 47);
  };
  mahl.addEventListener('input', zeige); zeige();
}

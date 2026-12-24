const $ = (s, w = document) => w.querySelector(s);
const $$ = (s, w = document) => [...w.querySelectorAll(s)];

/* Kurse: Alter in Monaten, Demo-Termine */
const KURSE = [
  { id: 'welpe', name: 'Welpengruppe', von: 2, bis: 5, text: 'Höchstens sechs Welpen. Untergründe, Geräusche, Pausen und der erste Rückruf.', start: '16.01.2027', umfang: '6 × 45 Min.', preis: 129, frei: 3 },
  { id: 'erstgespraech', name: 'Erstbesuch zu Hause', von: 2, bis: 5, text: 'Schlafplatz, Stubenreinheit, Alleinbleiben. Wir kommen, solange noch alles neu ist.', start: 'nach Absprache', umfang: '1 × 75 Min.', preis: 85, frei: 4 },
  { id: 'sachkunde', name: 'Sachkundenachweis', von: 2, bis: 4, text: 'Für den ersten Hund: zwei Theorieabende, am besten vor dem Einzug, und die Praxisprüfung im ersten Jahr.', start: '19.01.2027', umfang: '2 Abende + Praxis', preis: 149, frei: 5 },
  { id: 'junghund', name: 'Junghundekurs', von: 5, bis: 14, text: 'Wenn plötzlich nichts mehr klappt: Leine, Impulskontrolle, Begegnungen.', start: '23.01.2027', umfang: '8 × 60 Min.', preis: 199, frei: 4 },
  { id: 'alltag', name: 'Alltagstraining', von: 6, bis: 99, text: 'Café, Bahnsteig, Markt. Wir üben da, wo es im Alltag hakt.', start: '30.01.2027', umfang: '6 × 90 Min.', preis: 179, frei: 6 },
  { id: 'rueckruf', name: 'Rückruf intensiv', von: 6, bis: 99, text: 'Mit zehn Metern Schleppleine, bis das Kommen auch bei Wild und Joggern sitzt.', start: '06.02.2027', umfang: '5 × 60 Min.', preis: 149, frei: 3 },
  { id: 'einzel', name: 'Einzeltraining', von: 15, bis: 99, text: 'Leinenpöbeln, Angst, Ressourcen verteidigen: erst Anamnese, dann Trainingsplan.', start: 'nach Absprache', umfang: '1 × 90 Min.', preis: 95, frei: 2 },
];

const regler = $('#alter');
if (regler) {
  const karten = $('.karten'), aus = $('.regler output');
  const zeigen = () => {
    const m = +regler.value;
    aus.textContent = m >= 24 ? '24 Monate und älter' : `${m} Monate`;
    regler.setAttribute('aria-valuetext', aus.textContent);
    regler.style.setProperty('--fuell', `${(m - 2) / 22 * 100}%`);
    const passend = KURSE.filter(k => m >= k.von && m <= k.bis).sort((a, b) => a.bis - a.von - (b.bis - b.von)).slice(0, 3);
    const schluessel = passend.map(k => k.id).join();
    if (karten.dataset.stand === schluessel) return;
    karten.dataset.stand = schluessel;
    karten.innerHTML = passend.map(k => `<li class="karte"><h3>${k.name}</h3><p>${k.text}</p>
      <dl><div><dt>Start</dt><dd>${k.start}</dd></div><div><dt>Umfang</dt><dd>${k.umfang}</dd></div><div><dt>Preis</dt><dd>${k.preis} €</dd></div><div><dt>Frei</dt><dd>${k.frei} Plätze</dd></div></dl>
      <a class="knopf" href="#buchen" data-kurs="${k.id}">Platz anfragen</a></li>`).join('');
  };
  regler.addEventListener('input', zeigen);
  zeigen();
}

/* Anfrage: ein Formular für Kurse, Sachkunde und Bewerbung */
const formular = $('#anfrage');
if (formular) {
  const wahl = formular.elements.thema;
  wahl.insertAdjacentHTML('afterbegin', KURSE.map(k => `<option value="${k.id}">${k.name} · ${k.preis} €</option>`).join(''));
  const setzen = id => { if ([...wahl.options].some(o => o.value === id)) wahl.value = id; umstellen(); };
  const umstellen = () => {
    const job = wahl.value === 'bewerbung';
    $('[data-hund]', formular).hidden = job;
    $('[data-text]', formular).textContent = job ? 'Was hast du bisher mit Hunden gemacht?' : 'Was klappt gerade nicht?';
  };
  wahl.addEventListener('change', umstellen);
  document.addEventListener('click', e => { const a = e.target.closest('[data-kurs]'); if (a) setzen(a.dataset.kurs); });
  setzen(new URLSearchParams(location.search).get('kurs') || 'alltag');
  formular.addEventListener('submit', e => {
    e.preventDefault();
    $('.meldung', formular).textContent = 'Das ist eine Demo-Seite. Deine Angaben wurden nicht verschickt und nicht gespeichert.';
  });
}

/* Menü */
const kopf = $('.kopf'), auf = $('.menue-auf');
const menue = an => { kopf.classList.toggle('offen', an); auf.setAttribute('aria-expanded', an); auf.textContent = an ? 'Schließen' : 'Menü'; document.body.style.overflow = an ? 'hidden' : ''; };
auf.addEventListener('click', () => menue(!kopf.classList.contains('offen')));
$$('.kopf nav a').forEach(a => a.addEventListener('click', () => menue(false)));
addEventListener('keydown', e => { if (e.key === 'Escape') menue(false); });

/* Faden: kommt als Augenlinie von links herein und läuft die sechs Orte ab */
const alltag = $('.alltag');
const faden = alltag && { svg: $('.faden', alltag), halte: $$('.orte li', alltag), laenge: 0, stufen: [] };
const fadenLegen = () => {
  const breit = innerWidth > 900;
  const a = alltag.getBoundingClientRect(), b = $('.orte', alltag).getBoundingClientRect();
  const x = Math.round(faden.halte[0].getBoundingClientRect().left - a.left) - (breit ? 39 : 35);
  const ys = faden.halte.map(li => li.getBoundingClientRect().top - a.top + Math.min(46, Math.max(26, innerWidth * .03)) + 11);
  const oben = breit ? 48 : Math.max(30, b.top - a.top - 34), w = breit ? 26 : 13;
  const r = Math.min(70, ys[0] - oben, x + 20);
  let d = `M-20 ${oben}H${x - r}Q${x} ${oben} ${x} ${oben + r}`;
  if (ys[0] > oben + r) d += `L${x} ${ys[0]}`;
  const stufen = [d];
  ys.slice(1).forEach((y, i) => {
    const y0 = ys[i], s = i % 2 ? -1 : 1, h = y - y0;
    d += `C${x + s * w} ${y0 + h * .3} ${x + s * w} ${y0 + h * .7} ${x} ${y}`;
    stufen.push(d);
  });
  const ende = a.height + 20, letzter = ys[ys.length - 1];
  d += `C${x} ${letzter + (ende - letzter) * .5} ${x + 10} ${ende - 30} ${x + 10} ${ende}`;
  const wege = $$('path', faden.svg);
  faden.stufen = stufen.map(t => { wege[0].setAttribute('d', t); return wege[0].getTotalLength(); });
  wege.forEach(p => p.setAttribute('d', d));
  Object.assign(faden, { laenge: wege[0].getTotalLength(), oben, ys, ende });
};
const fadenZiehen = () => {
  const y = innerHeight * .72 - alltag.getBoundingClientRect().top;
  /* Scrollhöhe in Fadenlänge: erst quer herein, dann von Halt zu Halt */
  const marken = [[faden.oben - innerHeight * .28, 0], ...faden.ys.map((h, i) => [h, faden.stufen[i]]), [faden.ende, faden.laenge]];
  let l = 0;
  for (let i = 1; i < marken.length; i++) {
    const [y0, l0] = marken[i - 1], [y1, l1] = marken[i];
    if (y >= y0) l = l0 + (l1 - l0) * Math.min(1, (y - y0) / (y1 - y0));
  }
  const rest = faden.laenge + 20, [schatten, wolle, drall] = $$('path', faden.svg);
  [schatten, wolle].forEach(p => { p.style.strokeDasharray = `${l} ${rest}`; p.style.visibility = l > 1 ? 'visible' : 'hidden'; });
  drall.style.strokeDasharray = '5 6 '.repeat(Math.floor(l / 11)) + `0 ${rest}`;
  faden.halte.forEach((li, i) => li.classList.toggle('erreicht', l >= faden.stufen[i] - 1));
};
if (faden) new ResizeObserver(() => { fadenLegen(); fadenZiehen(); }).observe(alltag);

/* Scroll: Szenen öffnen sich aus der Augenlinie */
const strecken = $$('.strecke').map(el => ({ el, szenen: $$('.szene', el) }));
const linie = $('.augenlinie');
const punkte = linie ? $$('a', linie) : [];
const zielY = id => {
  const el = document.getElementById(id);
  if (!el) return 0;
  const s = strecken.find(s => s.szenen.includes(el));
  if (!s) return el.getBoundingClientRect().top + scrollY;
  const weg = s.el.offsetHeight - innerHeight, i = s.szenen.indexOf(el);
  return s.el.getBoundingClientRect().top + scrollY + weg * (i ? (i + .42) / s.szenen.length : 0);
};
const klemm = x => Math.min(1, Math.max(0, x));
let wartet = false;
const malen = () => {
  wartet = false;
  kopf.classList.toggle('fest', scrollY > 40);
  if (faden?.laenge) fadenZiehen();
  for (const { el, szenen } of strecken) {
    const r = el.getBoundingClientRect(), n = szenen.length;
    const t = klemm(-r.top / (r.height - innerHeight)) * n;
    szenen.forEach((s, i) => {
      const auf = i ? klemm((t - i) / .35) : 1;
      const verdeckt = i < n - 1 && t - i - 1 >= .35;
      s.style.setProperty('--auf', (1 - (1 - auf) ** 3).toFixed(4));
      s.classList.toggle('da', auf > 0 && !verdeckt);
      s.inert = !(auf > .5 && !(i < n - 1 && t - i - 1 > .17));
      const film = $('video', s);
      if (film?.readyState > 1 && s.classList.contains('da')) film.currentTime = klemm((t - i) / 1.2) * (film.duration - .05);
    });
  }
  if (linie) {
    const y = scrollY + innerHeight * .4;
    let aktiv = 0;
    punkte.forEach((p, i) => { if (zielY(p.hash.slice(1)) <= y) aktiv = i; });
    punkte.forEach((p, i) => i === aktiv ? p.setAttribute('aria-current', 'step') : p.removeAttribute('aria-current'));
    linie.classList.toggle('weg', !strecken.some(({ el }) => { const r = el.getBoundingClientRect(); return r.top <= 1 && r.bottom >= innerHeight - 1; }));
  }
};
const planen = () => { if (!wartet) { wartet = true; requestAnimationFrame(malen); } };
addEventListener('scroll', planen, { passive: true });
addEventListener('resize', planen);
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]');
  if (!a || !document.getElementById(a.hash.slice(1))) return;
  e.preventDefault();
  history.replaceState(null, '', a.hash);
  scrollTo({ top: zielY(a.hash.slice(1)) });
});
addEventListener('load', () => { if (location.hash.length > 1) scrollTo({ top: zielY(location.hash.slice(1)), behavior: 'instant' }); });
malen();

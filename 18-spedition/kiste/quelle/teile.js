// Menü, Rechner, Sendung, Bewerbung, Stimmen. Läuft auch ohne 3D (Minimal-Fassung).
const $ = (s, w = document) => w.querySelector(s), $$ = (s, w = document) => [...w.querySelectorAll(s)];
const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
const zahl = new Intl.NumberFormat('de-DE');

/* ---------- Menü ---------- */
const knopf = $('.kopf__knopf'), menue = $('.menue');
function menueSchalten(auf) {
  knopf.setAttribute('aria-expanded', auf); knopf.textContent = auf ? 'Schließen' : 'Menü';
  menue.hidden = !auf; document.documentElement.classList.toggle('fest', auf);
}
knopf?.addEventListener('click', () => menueSchalten(menue.hidden));
menue?.addEventListener('click', (e) => { if (e.target.closest('a')) menueSchalten(false); });
addEventListener('keydown', (e) => { if (e.key === 'Escape' && menue && !menue.hidden) { menueSchalten(false); knopf.focus(); } });

// Kopfzeile bekommt Grund, sobald sie über Text läuft
const kopf = $('.kopf'), ersteFlaeche = $('.strecke') || $('.modell') || $('.auftakt') || $('.kopfbild');
const kopfPruefen = () => kopf.classList.toggle('kopf--grund', !ersteFlaeche || ersteFlaeche.getBoundingClientRect().bottom < innerHeight - 40);
addEventListener('scroll', kopfPruefen, { passive: true }); kopfPruefen();

/* ---------- Frachtrechner ---------- */
export const ORTE = {
  Hamburg: [53.55, 9.99, 'EU'], Berlin: [52.52, 13.4, 'EU'], Dortmund: [51.51, 7.47, 'EU'], Frankfurt: [50.11, 8.68, 'EU'], Leipzig: [51.34, 12.37, 'EU'], München: [48.14, 11.58, 'EU'], Stuttgart: [48.78, 9.18, 'EU'],
  Lyon: [45.76, 4.84, 'EU'], Mailand: [45.46, 9.19, 'EU'], Posen: [52.41, 16.93, 'EU'], Rotterdam: [51.92, 4.48, 'EU'], Wien: [48.21, 16.37, 'EU'], Barcelona: [41.39, 2.17, 'EU'],
  Singapur: [1.35, 103.82, 'Asien'], Schanghai: [31.23, 121.47, 'Asien'], 'New York': [40.71, -74.01, 'Amerika'], Santos: [-23.96, -46.33, 'Amerika'], Dubai: [25.2, 55.27, 'Golf'],
};
export const luftlinie = (a, b) => { const r = Math.PI / 180, [x, y] = ORTE[a], [u, w] = ORTE[b]; const k = Math.sin((u - x) * r / 2) ** 2 + Math.cos(x * r) * Math.cos(u * r) * Math.sin((w - y) * r / 2) ** 2; return 12742 * Math.asin(Math.sqrt(k)); };
const SEE = { Asien: [30, 40, 118], Amerika: [14, 26, 96], Golf: [22, 32, 104] };

// Beispiel-Tarif der Demo: bewusst einfach und auf der Seite offengelegt.
export function rechne({ von, nach, paletten, kg }) {
  const km = luftlinie(von, nach), ldm = paletten * 0.4, cbm = paletten * 1.44, fern = ORTE[von][2] !== ORTE[nach][2], wege = [];
  const zuschlag = kg > 0 ? Math.max(1, kg / (paletten * 750)) : 1;
  if (!fern) { const s = km * 1.24; wege.push({ weg: 'Land', tage: s < 450 ? '1 Tag' : s < 1000 ? '1–2 Tage' : '2–4 Tage', preis: Math.max(110, s * 1.62 * Math.pow(Math.min(1, ldm / 13.6), 0.74) * Math.min(1.4, zuschlag)) }); }
  else { const g = ORTE[von][2] === 'EU' ? ORTE[nach][2] : ORTE[von][2], [a, b, satz] = SEE[g]; wege.push({ weg: 'See', tage: `${a}–${b} Tage`, preis: 190 + Math.max(cbm, kg / 1000) * satz }); }
  if (km > 900) wege.push({ weg: 'Luft', tage: fern ? '2–5 Tage' : '1–2 Tage', preis: 140 + Math.max(kg, cbm * 167) * (fern ? 4.1 : 2.3) });
  return { wege, ldm, km };
}

const rechner = $('.rechner');
if (rechner) {
  for (const s of $$('select[data-orte]')) { s.innerHTML = Object.keys(ORTE).map((o) => `<option>${o}</option>`).join(''); s.value = s.dataset.orte; }
  $('.fracht-kurz')?.addEventListener('click', () => { if (innerWidth <= 900 || innerHeight < 500) $('#rechner').scrollIntoView({ behavior: 'smooth' }); });
  const plan = $('.ladeplan__flaeche'), pal = $('#paletten'), kg = $('#gewicht'), aus = $('.ergebnis');
  // 33 Stellplätze: 11 Reihen à 3 Europaletten längs
  plan.innerHTML = Array.from({ length: 33 }, (_, i) => `<button type="button" aria-label="${i + 1} ${i ? 'Paletten' : 'Palette'}" data-n="${i + 1}"></button>`).join('');
  const euro = (x) => zahl.format(Math.round(x / 10) * 10);
  function neu() {
    const von = $('#von').value, nach = $('#nach').value, n = +pal.value, g = +kg.value;
    $('#paletten-wert').textContent = n; $('#gewicht-wert').textContent = `${zahl.format(g)} kg`;
    $$('button', plan).forEach((b, i) => { b.classList.toggle('voll', i < n); b.setAttribute('aria-pressed', i < n); });
    $('.ladeplan__mass').textContent = `${zahl.format(Math.round(n * 0.4 * 10) / 10)} von 13,6 Lademetern`;
    if (von === nach) { aus.innerHTML = '<p class="ergebnis__hinweis">Start und Ziel sind gleich. Wählen Sie zwei verschiedene Orte.</p>'; return; }
    const { wege } = rechne({ von, nach, paletten: n, kg: g });
    aus.innerHTML = wege.map((w) => `<div class="ergebnis__weg"><h3>${w.weg}</h3><p class="ergebnis__preis">${euro(w.preis * 0.88)}–${euro(w.preis * 1.14)} €</p><p>${w.tage} Laufzeit</p></div>`).join('')
      + (g > 24000 ? '<p class="ergebnis__hinweis">Über 24 t passt die Ladung nicht mehr auf einen Sattelzug. Wir teilen sie auf zwei Fahrzeuge auf.</p>' : '');
  }
  rechner.addEventListener('input', neu);
  plan.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { pal.value = b.dataset.n; if (+kg.value < pal.value * 120) kg.value = pal.value * 350; neu(); } });
  rechner.addEventListener('submit', (e) => {
    e.preventDefault(); const m = $('#mail');
    if (!m.checkValidity()) { m.reportValidity(); return; }
    $('.rechner__danke').textContent = `Demo: Hier ginge die Anfrage ${$('#von').value}–${$('#nach').value} mit ${pal.value} Paletten an die Disposition. Es wurde nichts gesendet.`;
  });
  $('.fracht-kurz')?.addEventListener('submit', (e) => {
    e.preventDefault(); $('#von').value = $('#k-von').value; $('#nach').value = $('#k-nach').value; pal.value = Math.max(1, Math.min(33, +$('#k-paletten').value || 1)); kg.value = pal.value * 350; neu();
    $('#rechner').scrollIntoView({ behavior: ruhig ? 'auto' : 'smooth' });
  });
  neu();
}

/* ---------- Sendungsverfolgung ---------- */
const spur = $('.spur');
if (spur) {
  const SENDUNGEN = {
    'LM-4711': ['Hamburg – Singapur', 'See', 3, ['Abgeholt in Hamburg-Billbrook', 'Zoll freigegeben', 'Auf See, Rotes Meer', 'Ankunft Hafen Singapur', 'Zugestellt'], 'Ankunft in 11 Tagen'],
    'LM-2033': ['Dortmund – Lyon', 'Land', 4, ['Geladen, 5,2 Lademeter', 'Grenze passiert', 'Umschlag Mulhouse', 'In Zustellung', 'Zugestellt'], 'Heute, 14–16 Uhr'],
    'LM-0815': ['Frankfurt – New York', 'Luft', 5, ['Abgeholt', 'Sicherheitskontrolle bestanden', 'Abflug Frankfurt', 'Zoll New York', 'Zugestellt'], 'Zugestellt um 09:42 Uhr'],
  };
  const zeige = (nr) => {
    const s = SENDUNGEN[nr.trim().toUpperCase()], aus = $('.spur__aus', spur);
    if (!s) { aus.innerHTML = '<p>Diese Nummer kennt die Demo nicht. Probieren Sie LM-4711, LM-2033 oder LM-0815.</p>'; return; }
    aus.innerHTML = `<p class="spur__weg"><strong>${s[0]}</strong> ${s[1]} · ${s[4]}</p><ol>${s[3].map((t, i) => `<li class="${i < s[2] ? 'fertig' : ''}${i === s[2] - 1 ? ' jetzt' : ''}">${t}</li>`).join('')}</ol>`;
  };
  $('form', spur).addEventListener('submit', (e) => { e.preventDefault(); zeige($('#nummer').value); });
  $$('[data-nr]', spur).forEach((b) => b.addEventListener('click', () => { $('#nummer').value = b.dataset.nr; zeige(b.dataset.nr); }));
  zeige('LM-4711');
}

/* ---------- Bewerbung in 60 Sekunden ---------- */
const bew = $('.bewerbung');
if (bew) {
  const schritte = $$('fieldset', bew), uhr = $('.bewerbung__uhr'); let i = 0, start = 0;
  const zeig = (n) => { i = n; schritte.forEach((s, k) => { s.hidden = k !== n; }); $('.bewerbung__stand').textContent = `Frage ${n + 1} von ${schritte.length}`; };
  bew.addEventListener('change', (e) => {
    if (e.target.type !== 'radio') return;
    if (!start) { start = Date.now(); const t = setInterval(() => { const s = Math.min(60, Math.round((Date.now() - start) / 1000)); uhr.textContent = `${s} s`; if (s >= 60 || bew.dataset.fertig) clearInterval(t); }, 1000); }
    if (i < schritte.length - 1) setTimeout(() => zeig(i + 1), 220);
  });
  $$('[data-zurueck]', bew).forEach((b) => b.addEventListener('click', () => zeig(Math.max(0, i - 1))));
  bew.addEventListener('submit', (e) => { e.preventDefault(); bew.dataset.fertig = 1; bew.innerHTML = '<p class="bewerbung__fertig">Fertig.</p><p>Demo: Es wurde nichts gesendet. Im echten Betrieb ruft die Disposition am nächsten Werktag zurück.</p>'; bew.tabIndex = -1; bew.focus(); });
  zeig(0);
}

/* ---------- Balken und Kundenstimmen ---------- */
const io = new IntersectionObserver((l) => l.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('da'); io.unobserve(e.target); } }), { threshold: 0.3 });
$$('.balken').forEach((b) => io.observe(b));
const stimmen = $$('.stimme');
if (stimmen.length) { let k = 0; const zeig = (n) => { k = (n + stimmen.length) % stimmen.length; stimmen.forEach((s, i) => { s.classList.toggle('an', i === k); s.inert = i !== k; }); }; $('[data-stimme="1"]').onclick = () => zeig(k + 1); $('[data-stimme="-1"]').onclick = () => zeig(k - 1); zeig(0); if (!ruhig) setInterval(() => { if (!$('.stimmen').matches(':hover,:focus-within')) zeig(k + 1); }, 7000); }

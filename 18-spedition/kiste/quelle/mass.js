// Kistenmaß: Maße einstellen, die Kiste wächst mit. Daneben steht, wo sie hineinpasst und was der Weg kostet.
import { ORTE, luftlinie } from './teile.js';

const $ = (s, w = document) => w.querySelector(s), $$ = (s, w = document) => [...w.querySelectorAll(s)];
const zahl = (x, n = 0) => new Intl.NumberFormat('de-DE', { maximumFractionDigits: n }).format(x);
const euro = (x) => zahl(Math.round(x / 10) * 10);
const SEE = { Asien: [30, 40, 118], Amerika: [14, 26, 96], Golf: [22, 32, 104] };

// Übliche Lademaße in cm: [Name, Breite, Höhe, Länge], Luft zum Rangieren ist abgezogen
const RAUM = [
  ['Sattelauflieger', 240, 260, 1350], ['Container, Standard', 229, 223, 1195], ['Container, High Cube', 229, 253, 1195],
  ['Passagierflugzeug, Unterdeck', 240, 158, 310], ['Frachtflugzeug, Hauptdeck', 240, 290, 600],
];
const BEISPIEL = { Kiste: [120, 80, 100, 350], Maschine: [280, 180, 210, 4200], Ersatzteil: [60, 40, 40, 35], Anlagenteil: [520, 220, 240, 6800] };

const feld = $('.mass');
if (feld) {
  for (const s of $$('select[data-orte]')) { s.innerHTML = Object.keys(ORTE).map((o) => `<option>${o}</option>`).join(''); s.value = s.dataset.orte; }
  const wert = (id) => +$(`#m-${id}`).value, koerper = $('.koerper');

  function wege(von, nach, m3, kg, ldm) {
    const km = luftlinie(von, nach), fern = ORTE[von][2] !== ORTE[nach][2], aus = {};
    if (!fern) {
      const s = km * 1.24, flaeche = ldm * 1750;
      aus.Land = { tage: s < 450 ? '1 Tag' : s < 1000 ? '1–2 Tage' : '2–4 Tage', preis: Math.max(95, s * 1.62 * Math.min(1, Math.max(flaeche, kg) / 23800) ** 0.74), zaehlt: Math.max(kg, flaeche), grund: flaeche > kg ? 'die Fläche' : 'das Gewicht' };
    } else {
      const [a, b, satz] = SEE[ORTE[von][2] === 'EU' ? ORTE[nach][2] : ORTE[von][2]];
      aus.See = { tage: `${a}–${b} Tage`, preis: 190 + Math.max(m3, kg / 1000, 1) * satz, zaehlt: Math.max(kg, m3 * 1000), grund: m3 * 1000 > kg ? 'das Volumen' : 'das Gewicht' };
    }
    if (km > 900) aus.Luft = { tage: fern ? '2–5 Tage' : '1–2 Tage', preis: 140 + Math.max(kg, m3 * 167) * (fern ? 4.1 : 2.3), zaehlt: Math.max(kg, m3 * 167), grund: m3 * 167 > kg ? 'das Volumen' : 'das Gewicht' };
    return aus;
  }

  function passt(l, b, h, [, B, H, L]) {
    const quer = Math.min(l, b), lang = Math.max(l, b);
    if (h > H) return `${h - H} cm zu hoch`;
    if (quer > B) return `${quer - B} cm zu breit`;
    return lang > L ? `${lang - L} cm zu lang` : '';
  }

  function neu() {
    const [l, b, h, kg] = ['l', 'b', 'h', 'kg'].map(wert), von = $('#m-von').value, nach = $('#m-nach').value;
    const m3 = l * b * h / 1e6, ldm = l * b / 24000;
    $('#m-l-wert').textContent = `${l} cm`; $('#m-b-wert').textContent = `${b} cm`; $('#m-h-wert').textContent = `${h} cm`; $('#m-kg-wert').textContent = `${zahl(kg)} kg`;
    koerper.style.setProperty('--l', l); koerper.style.setProperty('--b', b); koerper.style.setProperty('--h', h);
    koerper.style.setProperty('--mass', Math.min(1, 300 / Math.max(l * 0.8 + b * 0.62, h * 1.25, 180)));
    $('.koerper__daten').textContent = `${zahl(m3, 2)} m³ · ${zahl(ldm, 2)} Lademeter · Platz von ${Math.max(1, Math.ceil(ldm / 0.4 - 0.01))} ${ldm <= 0.404 ? 'Europalette' : 'Europaletten'}`;
    $('.passt').innerHTML = RAUM.map((r) => { const f = passt(l, b, h, r); return `<li class="${f ? 'nein' : 'ja'}"><span>${r[0]}</span><b>${f || 'passt'}</b></li>`; }).join('');
    $('.strecken').innerHTML = von === nach ? '<p>Start und Ziel sind gleich. Wählen Sie zwei verschiedene Orte.</p>'
      : Object.entries(wege(von, nach, m3, kg, ldm)).map(([n, x]) => `<div><h3>${n}</h3><p class="strecken__preis">${euro(x.preis * 0.88)}–${euro(x.preis * 1.14)} €</p><p>${x.tage}</p><p class="klein">Berechnet werden ${zahl(Math.round(x.zaehlt))} kg, hier zählt ${x.grund}.</p></div>`).join('');
  }
  const setze = (art) => { BEISPIEL[art].forEach((x, i) => { $(`#m-${['l', 'b', 'h', 'kg'][i]}`).value = x; }); neu(); };

  feld.addEventListener('input', neu);
  $$('[data-kiste]').forEach((k) => k.addEventListener('click', () => setze(k.dataset.kiste)));
  feld.addEventListener('submit', (e) => {
    e.preventDefault(); const m = $('#m-mail'); if (!m.checkValidity()) { m.reportValidity(); return; }
    $('.mass__danke').textContent = 'Demo: Hier ginge die Anfrage an die Disposition. Es wurde nichts gesendet.';
  });
  $('.zettel')?.addEventListener('submit', (e) => {
    e.preventDefault(); $('#m-von').value = $('#z-von').value; $('#m-nach').value = $('#z-nach').value; setze($('#z-art').value);
    $('#kiste').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  });
  neu();
}

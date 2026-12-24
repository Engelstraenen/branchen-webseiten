export const heute = new Date(); heute.setHours(0, 0, 0, 0);
export const letzter = new Date(heute.getFullYear(), heute.getMonth() + 3, 0);

// Feiertage in Nordrhein-Westfalen, dazu Heiligabend und Silvester
function feiertage(j) {
  const a = j % 19, b = Math.floor(j / 100), c = j % 100, d = b >> 2, e = b % 4, g = Math.floor((8 * b + 13) / 25);
  const h = (19 * a + b - d - g + 15) % 30, i = c >> 2, k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  const n = h + l - 7 * m + 114, ostern = new Date(j, Math.floor(n / 31) - 1, n % 31 + 1);
  const um = (t) => new Date(j, ostern.getMonth(), ostern.getDate() + t);
  return new Set([new Date(j, 0, 1), um(-2), um(1), new Date(j, 4, 1), um(39), um(50), um(60), new Date(j, 9, 3), new Date(j, 10, 1), new Date(j, 11, 24), new Date(j, 11, 25), new Date(j, 11, 26), new Date(j, 11, 31)].map((x) => x.toDateString()));
}
export const offen = (d) => d > heute && d <= letzter && d.getDay() !== 0 && !feiertage(d.getFullYear()).has(d.toDateString());
export const lang = (d) => d.toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
export const kurz = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

/* Monatsblatt mit den Knöpfen #zurueck, #vor und dem Tabellenkörper #tage */
export function monatsblatt({ start = heute, gewaehlt = () => null, beiWahl }) {
  const $ = (id) => document.getElementById(id);
  let monat = new Date(start.getFullYear(), start.getMonth(), 1);
  function zeige() {
    $('monat').textContent = monat.toLocaleDateString('de-DE', { month: 'long', year: 'numeric' });
    $('zurueck').disabled = monat <= heute;
    $('vor').disabled = new Date(monat.getFullYear(), monat.getMonth() + 1, 1) > letzter;
    const koerper = $('tage'); koerper.replaceChildren();
    const anfang = (monat.getDay() + 6) % 7, anzahl = new Date(monat.getFullYear(), monat.getMonth() + 1, 0).getDate();
    let zeile;
    for (let i = 0; i < Math.ceil((anfang + anzahl) / 7) * 7; i++) {
      if (i % 7 === 0) zeile = koerper.insertRow();
      const zelle = zeile.insertCell(), nr = i - anfang + 1;
      if (nr < 1 || nr > anzahl) continue;
      const d = new Date(monat.getFullYear(), monat.getMonth(), nr);
      const b = Object.assign(document.createElement('button'), { type: 'button', textContent: nr, disabled: !offen(d) });
      b.setAttribute('aria-label', lang(d));
      b.setAttribute('aria-pressed', gewaehlt()?.getTime() === d.getTime());
      b.addEventListener('click', () => { beiWahl(d); zeige(); });
      zelle.append(b);
    }
  }
  const blaettern = (n) => { monat = new Date(monat.getFullYear(), monat.getMonth() + n, 1); zeige(); };
  $('zurueck').addEventListener('click', () => blaettern(-1));
  $('vor').addEventListener('click', () => blaettern(1));
  zeige();
}
/* erster Monat, in dem noch ein Tag frei ist */
export function naechsterOffener() { const d = new Date(heute); do d.setDate(d.getDate() + 1); while (!offen(d) && d <= letzter); return d; }

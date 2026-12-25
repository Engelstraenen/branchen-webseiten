/*
 * Kalibriermodus: planer/?kalibrieren=1&ort=garten&format=quer
 * Foto laden, vier Ecken eines Rechtecks mit bekannten Maßen anfassen, Kamera berechnen lassen,
 * Licht einstellen, Werte nach js/daten.js kopieren.
 */
import { insFoto, kameraAusEcken } from './kamera.js?v=7';
import { freieMasse } from './flaeche.js?v=7';
import { ORTE } from './daten.js?v=7';

const REGLER = [
  ['Kamera', 'kamera', [['neigung', 10, 90, 0.1], ['drehung', -180, 180, 0.1], ['brennweite', 14, 200, 0.1], ['massstab', 0.02, 0.4, 0.0005], ['mitte.0', 0, 1, 0.001], ['mitte.1', 0, 1, 0.001]]],
  ['Licht', 'licht', [['richtung', 0, 360, 1], ['hoehe', 10, 90, 1], ['staerke', 0, 2, 0.01], ['himmel', 0, 2, 0.01], ['schatten', 0, 1, 0.01]]],
];

export function starteKalibrierung(buehne, wahl, aendere) {
  const css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = new URL('../css/kalibrieren.css?v=7', import.meta.url).href;
  document.head.append(css);
  document.body.dataset.kalibrieren = '';
  buehne.formatFest = new URLSearchParams(location.search).get('format') === 'hoch' ? 'hoch' : 'quer';
  buehne.platziere();

  const kali = document.createElement('section');
  kali.className = 'kali';
  kali.setAttribute('aria-label', 'Kalibrieren');
  document.body.append(kali);
  const ecken = document.createElement('div');
  ecken.className = 'kali-ecken';
  buehne.el.append(ecken);

  let modus = 'foto', punkte = [], rechteck = [0, 0];
  const auf = () => buehne.aufnahme;
  const seiten = () => [auf().breite, auf().hoehe];
  const flaeche = () => auf().flaeche ?? ORTE[wahl().ort].flaeche;
  const lies = (o, p) => p.split('.').reduce((x, k) => x[k], o);
  const schreib = (o, p, v) => { const k = p.split('.'), l = k.pop(); k.reduce((x, q) => x[q], o)[l] = v; };

  function groesseSetzen() {
    const platzB = innerWidth - 360, platzH = innerHeight, k = Math.min(platzB / auf().breite, platzH / auf().hoehe);
    buehne.el.style.width = `${auf().breite * k}px`;
    buehne.el.style.height = `${auf().hoehe * k}px`;
  }

  function neuerOrt() {
    const a = wahl();
    buehne.ortId = null; // erzwingt die Aufnahme des gewählten Formats
    buehne.setzeAuswahl(a.ort, buehne.wahl);
    groesseSetzen();
    rechteck = freieMasse(flaeche()).map((x) => Math.round(x * 100) / 100);
    eckenAusKamera();
    baue();
  }

  function eckenAusKamera() {
    const [b, t] = rechteck;
    punkte = [[-b / 2, -t / 2], [b / 2, -t / 2], [b / 2, t / 2], [-b / 2, t / 2]].map((p) => insFoto(auf().kamera, seiten(), p));
  }

  function anwenden() {
    buehne.raum?.werteAnwenden();
    if (buehne.raum) buehne.raum.setzeOrt(buehne.ort, auf());
    buehne.flaeche = flaeche();
    buehne.plan.setzeOrt(buehne.ort, auf());
    buehne.verschiebe(buehne.lage.x, buehne.lage.z);
    zeigeEcken();
    ausgabe();
  }

  function zeigeEcken() {
    const orte = modus === 'foto' ? punkte : flaeche().punkte.map((p) => insFoto(auf().kamera, seiten(), p));
    const w = buehne.el.clientWidth, h = buehne.el.clientHeight;
    if (ecken.querySelectorAll('button').length !== orte.length) {
      ecken.innerHTML = '<svg><path/></svg>' + orte.map((_, i) => `<button type="button" class="kali-ecke" data-i="${i}" data-nr="${i + 1}" aria-label="Ecke ${i + 1}"></button>`).join('');
    }
    ecken.querySelector('svg').setAttribute('viewBox', `0 0 ${w} ${h}`);
    ecken.querySelector('path').setAttribute('d', `M${orte.map((p) => `${p[0] * w} ${p[1] * h}`).join('L')}Z`);
    ecken.querySelectorAll('button').forEach((b, i) => { b.style.left = `${orte[i][0] * 100}%`; b.style.top = `${orte[i][1] * 100}%`; });
  }

  let zug = null;
  ecken.addEventListener('pointerdown', (e) => { const b = e.target.closest('.kali-ecke'); if (b) { e.preventDefault(); zug = Number(b.dataset.i); b.setPointerCapture(e.pointerId); } });
  ecken.addEventListener('pointermove', (e) => {
    if (zug === null) return;
    const r = buehne.el.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    if (modus === 'foto') punkte[zug] = [x / r.width, y / r.height];
    else {
      const p = buehne.raum?.aufBoden(x, y);
      if (!p) return;
      eigeneFlaeche().punkte[zug] = p.map((v) => Math.round(v * 100) / 100);
      anwenden();
    }
    zeigeEcken();
  });
  ecken.addEventListener('pointerup', () => { zug = null; ausgabe(); });

  function eigeneFlaeche() {
    return (auf().flaeche ??= structuredClone(ORTE[wahl().ort].flaeche));
  }

  function berechne() {
    const e = kameraAusEcken(punkte, ...rechteck, seiten());
    auf().kamera = e.kamera;
    const [b, t] = rechteck.map((x) => x / 2);
    eigeneFlaeche().punkte = [[-b, -t], [b, -t], [b, t], [-b, t]];
    anwenden();
    baue();
    kali.querySelector('#kali-fehler').textContent = `Abweichung je Ecke: ${(e.abweichung * 100).toLocaleString('de-DE', { maximumFractionDigits: 2 })} % der Fotobreite${e.abweichung > 0.01 ? '. Zu viel: Ecken oder Maße prüfen, das Rechteck hat im Foto keine rechten Winkel.' : '. Passt.'}`;
    return e;
  }

  function ausgabe() {
    const a = auf(), o = { foto: a.foto?.startsWith('blob:') ? `fotos/${wahl().ort}-${buehne.format}.webp` : a.foto, breite: a.breite, hoehe: a.hoehe, ton: a.ton, fokus: a.fokus, kamera: a.kamera, licht: a.licht };
    if (a.flaeche) o.flaeche = a.flaeche;
    if (a.umfeld) o.umfeld = a.umfeld;
    if (a.start) o.start = a.start;
    const t = kali.querySelector('textarea');
    if (t) t.value = `// ORTE.${wahl().ort}.${buehne.format}\n${JSON.stringify(o, null, 2).replace(/"(\w+)":/g, '$1:').replace(/\[\s+([-\d.]+),\s+([-\d.]+)\s+\]/g, '[$1, $2]')}`;
  }

  function baue() {
    const o = wahl().ort, a = auf();
    kali.innerHTML = `
      <h2>Kalibrieren</h2>
      <label>Ort <select id="kali-ort">${Object.keys(ORTE).map((k) => `<option${k === o ? ' selected' : ''}>${k}</option>`).join('')}</select></label>
      <label>Format <select id="kali-format"><option${buehne.format === 'quer' ? ' selected' : ''}>quer</option><option${buehne.format === 'hoch' ? ' selected' : ''}>hoch</option></select></label>
      <label>Schrift auf dem Foto <select id="kali-ton"><option value="dunkel"${a.ton === 'dunkel' ? ' selected' : ''}>hell (dunkles Foto)</option><option value="hell"${a.ton === 'hell' ? ' selected' : ''}>dunkel (helles Foto)</option></select></label>
      <label class="breit">Testfoto (bleibt auf diesem Gerät) <input type="file" id="kali-datei" accept="image/*"></label>
      <h3>1. Kamera aus vier Ecken</h3>
      <p>Ecken 1 bis 4 (hinten links, hinten rechts, vorn rechts, vorn links) auf ein Rechteck im Foto ziehen, dessen Maße Sie kennen.</p>
      <label>Breite in m <input type="number" id="kali-b" step="0.01" min="0.5" value="${rechteck[0]}"></label>
      <label>Tiefe in m <input type="number" id="kali-t" step="0.01" min="0.5" value="${rechteck[1]}"></label>
      <button type="button" class="haupt" id="kali-los">Kamera berechnen</button>
      <p id="kali-fehler" role="status"></p>
      <h3>2. Freie Fläche</h3>
      <button type="button" id="kali-flaeche" aria-pressed="${modus === 'boden'}">Ecken der freien Fläche ziehen</button>
      ${REGLER.map(([titel, gruppe, r]) => `<h3>${gruppe === 'kamera' ? '3' : '4'}. ${titel}</h3>` + r.map(([k, min, max, s]) => `<label>${k.replace('mitte.0', 'mitte x').replace('mitte.1', 'mitte y')} <input type="number" data-pfad="${gruppe}.${k}" step="${s}" value="${lies(a[gruppe], k)}"><input type="range" data-pfad="${gruppe}.${k}" min="${min}" max="${max}" step="${s}" value="${lies(a[gruppe], k)}" aria-label="${k}"></label>`).join('')).join('')}
      <label>schattenfarbe <input type="color" data-pfad="licht.schattenfarbe" value="${a.licht.schattenfarbe}"></label>
      <h3>5. Nach js/daten.js kopieren</h3>
      <textarea readonly aria-label="Werte"></textarea>
      <button type="button" id="kali-kopie">Kopieren</button>`;
    zeigeEcken();
    ausgabe();
  }

  kali.addEventListener('input', (e) => {
    const p = e.target.dataset.pfad;
    if (!p) return;
    const v = e.target.type === 'color' ? e.target.value : Number(e.target.value);
    if (Number.isNaN(v)) return;
    schreib(auf(), p, v);
    for (const x of kali.querySelectorAll(`[data-pfad="${p}"]`)) if (x !== e.target) x.value = v;
    if (p.startsWith('kamera')) eckenAusKamera();
    anwenden();
  });
  kali.addEventListener('change', async (e) => {
    const { id, value } = e.target;
    if (id === 'kali-ort') { aendere({ ort: value }); neuerOrt(); }
    if (id === 'kali-format') { buehne.formatFest = value; neuerOrt(); }
    if (id === 'kali-ton') { auf().ton = value; ausgabe(); }
    if (id === 'kali-b') rechteck[0] = Number(value) || rechteck[0];
    if (id === 'kali-t') rechteck[1] = Number(value) || rechteck[1];
    if (id === 'kali-datei' && e.target.files[0]) {
      const url = URL.createObjectURL(e.target.files[0]), i = new Image();
      i.src = url;
      await i.decode();
      Object.assign(auf(), { foto: url, breite: i.naturalWidth, hoehe: i.naturalHeight });
      neuerOrt();
    }
  });
  kali.addEventListener('click', (e) => {
    if (e.target.id === 'kali-los') berechne();
    if (e.target.id === 'kali-flaeche') { modus = modus === 'foto' ? 'boden' : 'foto'; if (modus === 'foto') eckenAusKamera(); baue(); }
    if (e.target.id === 'kali-kopie') { const t = kali.querySelector('textarea'); t.select(); navigator.clipboard?.writeText(t.value).catch(() => {}); }
  });
  addEventListener('resize', () => { groesseSetzen(); zeigeEcken(); });

  /* Für die Bedienung per Skript (Playwright): Ecken als Anteile 0 bis 1 des Fotos, Maße in Metern */
  window.holmbergKalibrieren = {
    berechne(ecken4, breite, tiefe) { punkte = ecken4.map((p) => [...p]); rechteck = [breite, tiefe]; return berechne(); },
    werte: () => kali.querySelector('textarea').value,
  };
  neuerOrt();
  window.dispatchEvent(new Event('kalibrierung-bereit'));
}

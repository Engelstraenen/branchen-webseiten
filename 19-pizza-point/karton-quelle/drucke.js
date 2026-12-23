// Druckbilder für den Karton, im Browser auf Canvas gezeichnet.
// Pappe: Rotkanal = Druckfarbe (einfarbiger Flexodruck), Grünkanal = ausgestanzte Lüftungslöcher.
// Fettpapier: echtes Farbbild (rotes Pizza-Point-Muster auf gebrochenem Weiß).
import { CanvasTexture } from 'three';

const V = '?v=1';
const W = 0.33, H = 0.042;
const bilder = {};
const lade = (name) => bilder[name] || (bilder[name] = new Promise((ok, fehler) => {
  const b = new Image(); b.decoding = 'async';
  b.onload = () => ok(b); b.onerror = fehler;
  b.src = new URL('assets/karton/' + name + '.png' + V, document.baseURI).href;
}));
let schriften;
const schriftenDa = () => schriften || (schriften = Promise.all([
  document.fonts.load('800 64px "Bricolage Grotesque"'), document.fonts.load('600 64px Inter'), document.fonts.load('500 64px Inter'),
]).catch(() => {}));

function leinwand(b, h, grund = '#000') {
  const c = document.createElement('canvas'); c.width = Math.round(b); c.height = Math.round(h);
  const x = c.getContext('2d'); x.fillStyle = grund; x.fillRect(0, 0, c.width, c.height); return [c, x];
}
// Graue Maske (weiß = Farbe) in eine Farbe umsetzen, Rest durchsichtig
const eingefaerbt = new Map();
function faerben(bild, farbe) {
  const k = bild.src + farbe; if (eingefaerbt.has(k)) return eingefaerbt.get(k);
  const [c, x] = leinwand(bild.naturalWidth, bild.naturalHeight, 'rgba(0,0,0,0)'); x.clearRect(0, 0, c.width, c.height);
  x.drawImage(bild, 0, 0); const d = x.getImageData(0, 0, c.width, c.height), p = d.data;
  const [r, g, b] = farbe.match(/\w\w/g).map((h) => parseInt(h, 16));
  for (let i = 0; i < p.length; i += 4) { p[i + 3] = p[i]; p[i] = r; p[i + 1] = g; p[i + 2] = b; }
  x.putImageData(d, 0, 0); eingefaerbt.set(k, c); return c;
}
function zeile(x, text, px, y, mitte, { schnitt = '600', familie = 'Inter', sperren = 0.16 } = {}) {
  x.font = `${schnitt} ${px}px ${familie}, system-ui, sans-serif`;
  x.textAlign = 'center'; x.textBaseline = 'middle';
  if ('letterSpacing' in x) x.letterSpacing = `${sperren * px}px`;
  x.fillText(text, mitte, y);
  if ('letterSpacing' in x) x.letterSpacing = '0px';
}
function textur(c) { const t = new CanvasTexture(c); t.needsUpdate = true; return t; }

/* Deckel außen: Rund-Logo, feiner Doppelrahmen, Adresse */
export async function druckDeckel(S) {
  const [logo] = await Promise.all([lade('deckel'), schriftenDa()]);
  const [c, x] = leinwand(S, S);
  x.globalCompositeOperation = 'lighter';
  x.strokeStyle = '#f00';
  x.lineWidth = S * 0.0042; x.strokeRect(S * 0.05, S * 0.05, S * 0.9, S * 0.9);
  x.lineWidth = S * 0.0016; x.strokeRect(S * 0.064, S * 0.064, S * 0.872, S * 0.872);
  const g = S * 0.6; x.drawImage(faerben(logo, 'ff0000'), (S - g) / 2, S * 0.47 - g / 2, g, g);
  x.fillStyle = '#f00';
  zeile(x, 'LIEFERSERVICE · ABHOLUNG · FOODTRUCK', S * 0.026, S * 0.115, S / 2);
  zeile(x, 'Gerhardstraße 90 · 40878 Ratingen', S * 0.034, S * 0.83, S / 2, { sperren: 0.02 });
  zeile(x, '02102 8678877 · bestellen-pizzapoint.de', S * 0.03, S * 0.885, S / 2, { schnitt: '500', sperren: 0.04 });
  return textur(c);
}

/* Deckel innen: kurzer Gruß, liest sich bei offenem Deckel */
export async function druckDeckelInnen(S) {
  await schriftenDa();
  const [c, x] = leinwand(S, S / 2); const h = S / 2;
  x.fillStyle = '#f00';
  zeile(x, 'Guten Appetit.', h * 0.25, h * 0.4, S / 2, { schnitt: '800', familie: '"Bricolage Grotesque"', sperren: -0.01 });
  zeile(x, 'DANKE FÜRS BESTELLEN · DEIN PIZZA POINT', h * 0.062, h * 0.72, S / 2, { sperren: 0.12 });
  return textur(c);
}

/* Seitenwände: Wortmarke auf jeder Seite, dazu je Seite eine eigene Zeile; links/rechts Lüftungslöcher */
const WAENDE = [
  'SEIT 2010 · LIEFERSERVICE RATINGEN',
  'BESTELLEN: 02102 8678877',
  'GERHARDSTRASSE 90 · 40878 RATINGEN',
  'BESTELLEN-PIZZAPOINT.DE · AUCH PER APP',
];
export async function druckWand(i, fein) {
  const [wort, stueck] = await Promise.all([lade('wort'), lade('stueck'), schriftenDa()]);
  const S = 2048 * fein, h = Math.round(S * H / (i % 2 ? W - 0.0126 : W));
  const [c, x] = leinwand(S, h);
  x.globalCompositeOperation = 'lighter';
  const wh = h * 0.36, ww = wh * wort.naturalWidth / wort.naturalHeight;
  const sh = h * 0.5, sw = sh * stueck.naturalWidth / stueck.naturalHeight, luft = h * 0.22;
  const x0 = (S - (sw + luft + ww)) / 2, y0 = h * 0.41;
  x.drawImage(faerben(stueck, 'ff0000'), x0, y0 - sh / 2, sw, sh);
  x.drawImage(faerben(wort, 'ff0000'), x0 + sw + luft, y0 - wh / 2, ww, wh);
  x.fillStyle = '#f00';
  zeile(x, WAENDE[i], h * 0.105, h * 0.82, S / 2, { sperren: 0.22 });
  if (i % 2) {   // Lüftung: zwei ausgestanzte Halbrund-Laschen je Seite
    x.fillStyle = '#0f0';
    for (const px of [0.075, 0.925]) {
      const cx = S * px, cy = h * 0.5, rx = S * 0.019, ry = h * 0.16;
      x.beginPath(); x.ellipse(cx, cy, rx, ry, 0, Math.PI, 0, true); x.lineTo(cx - rx, cy); x.closePath(); x.fill();
    }
  }
  return textur(c);
}

/* Fettpapier: rotes Muster im Versatz, Fasern, ein paar Fettflecken */
export async function fettpapier(S) {
  const [wort, stueck] = await Promise.all([lade('wort'), lade('stueck')]);
  const [c, x] = leinwand(S, S, '#efe9dc');
  let saat = 7; const zufall = () => ((saat = (saat * 16807) % 2147483647) / 2147483647);
  x.globalAlpha = 0.05;
  for (let i = 0; i < 1400; i++) {
    x.strokeStyle = zufall() > 0.5 ? '#8f7a5c' : '#ffffff'; x.lineWidth = 0.6 + zufall();
    const a = zufall() * S, b = zufall() * S, w = zufall() * Math.PI, l = 4 + zufall() * 18;
    x.beginPath(); x.moveTo(a, b); x.lineTo(a + Math.cos(w) * l, b + Math.sin(w) * l); x.stroke();
  }
  x.globalAlpha = 0.86;
  const zelle = S / 7, stk = faerben(stueck, 'c7343b'), wrt = faerben(wort, 'c7343b');
  for (let r = 0; r < 8; r++) for (let k = -1; k < 8; k++) {
    const cx = (k + 0.5 + (r % 2) * 0.5) * zelle, cy = (r + 0.5) * zelle;
    if ((r + k) % 2 === 0) { const hh = zelle * 0.4, bb = hh * stueck.naturalWidth / stueck.naturalHeight; x.drawImage(stk, cx - bb / 2, cy - hh / 2, bb, hh); }
    else { const bb = zelle * 0.78, hh = bb * wort.naturalHeight / wort.naturalWidth; x.drawImage(wrt, cx - bb / 2, cy - hh / 2, bb, hh); }
  }
  x.globalAlpha = 1; x.globalCompositeOperation = 'multiply';
  for (let i = 0; i < 4; i++) {           // Fett macht das Papier stellenweise glasig und etwas dunkler
    const a = S * (0.2 + zufall() * 0.6), b = S * (0.2 + zufall() * 0.6), rr = S * (0.025 + zufall() * 0.04);
    const g = x.createRadialGradient(a, b, rr * 0.2, a, b, rr);
    g.addColorStop(0, 'rgba(222,204,176,.55)'); g.addColorStop(0.82, 'rgba(226,210,184,.45)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.beginPath(); x.ellipse(a, b, rr, rr * (0.7 + zufall() * 0.4), zufall() * 3, 0, Math.PI * 2); x.fill();
  }
  return textur(c);
}

/* Weicher Kontaktschatten unter dem Karton (abgerundetes Rechteck, nach außen auslaufend) */
export async function kontaktSchatten() {
  const n = 128, [c, x] = leinwand(n, n, 'rgba(0,0,0,0)'); x.clearRect(0, 0, n, n);
  const d = x.createImageData(n, n), p = d.data, halb = (1 / 1.5) / 2;
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const u = Math.abs((i + 0.5) / n - 0.5), v = Math.abs((j + 0.5) / n - 0.5);
    const qx = Math.max(u - halb + 0.03, 0), qy = Math.max(v - halb + 0.03, 0);
    const ab = Math.hypot(qx, qy) - 0.03;                       // Abstand zur Kartonkante
    const a = ab < 0 ? 1 : Math.exp(-ab * 38);
    p.set([255, 255, 255, Math.round(255 * a * a)], (j * n + i) * 4);
  }
  x.putImageData(d, 0, 0); return textur(c);
}

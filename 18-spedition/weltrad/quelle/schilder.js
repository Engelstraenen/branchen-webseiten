// Schilder-Atlas: alles, was auf den Modellen gedruckt, geschweißt, gefugt oder verwittert ist.
// Wird mit der Eckenfarbe multipliziert. Maße in Pixeln auf 2048 x 2048, Ursprung links oben.
import { CanvasTexture, SRGBColorSpace } from 'three';

const N = 2048;
export const FELD = {
  schiff: [0, 0, 2048, 256], flieger: [0, 264, 2048, 384],
  seiteA: [0, 656, 1000, 330], seiteB: [1008, 656, 1000, 330],
  seiteC: [0, 994, 1000, 330], tuer: [1008, 994, 330, 330], tuerC: [1346, 994, 330, 330], blechdach: [1684, 994, 360, 330],
  paneel: [0, 1332, 340, 340], beton: [348, 1332, 340, 340], boden: [696, 1332, 340, 340], kuehl: [1044, 1332, 1000, 340],
  karton1: [0, 1680, 180, 180], karton2: [188, 1680, 180, 180], karton3: [376, 1680, 180, 180], folie: [564, 1680, 180, 180], palette: [752, 1680, 180, 60], ruecklicht: [752, 1748, 120, 44], scheinwerfer: [752, 1800, 120, 60], beschlag: [880, 1748, 52, 52],
  tor1: [940, 1680, 130, 130], tor2: [1078, 1680, 130, 130], tor3: [1216, 1680, 130, 130], tor4: [1354, 1680, 130, 130], tor5: [1492, 1680, 130, 130], fluegel: [1630, 1680, 414, 180],
  warn: [940, 1818, 268, 42], raute: [1216, 1818, 42, 42], kenn: [1266, 1818, 120, 30], reifen: [1394, 1818, 60, 42], gitter: [1462, 1818, 160, 42],
  fenster: [0, 1868, 640, 56], fensterS: [648, 1868, 250, 56], nameweiss: [906, 1868, 560, 84], leitwerk: [1476, 1868, 172, 172], weiss: [1656, 1868, 96, 96], schmutz: [1760, 1868, 140, 172], scheibe: [1908, 1868, 132, 172],
  namedunkel: [0, 1932, 760, 108], bugname: [768, 1960, 420, 44], marken: [768, 2010, 420, 30], holz: [1196, 1960, 272, 80],
};
// Punkt im Feld (u, v von 0 bis 1, v nach oben) als Texturkoordinate
export const imFeld = (name, u, v) => { const [x, y, b, h] = FELD[name]; return [(x + 1 + u * (b - 2)) / N, 1 - (y + 1 + (1 - v) * (h - 2)) / N]; };
export const LEER = imFeld('weiss', 0.5, 0.5);

const SCHRIFT = '"Helvetica Neue", Helvetica, Arial, "Liberation Sans", sans-serif';
export const LACK = { gelb: '#e8b100', dunkel: '#27323c', blau: '#1f3a57', rot: '#8b3225', weiss: '#edeeec' };

export function schilder(mass = N) {
  const bild = document.createElement('canvas'); bild.width = bild.height = mass;
  const k = bild.getContext('2d'); k.scale(mass / N, mass / N);
  let saat = 7; const z = () => { saat = (saat * 16807) % 2147483647; return saat / 2147483647; }, zw = (a, b) => a + (b - a) * z();
  const rahmen = (name, tu) => { const [x, y, b, h] = FELD[name]; k.save(); k.beginPath(); k.rect(x - 4, y - 4, b + 8, h + 8); k.clip(); k.translate(x, y); tu(b, h); k.restore(); };
  const voll = (farbe, b, h) => { k.fillStyle = farbe; k.fillRect(-4, -4, b + 8, h + 8); };
  const linie = (farbe, dick, ...p) => { k.strokeStyle = farbe; k.lineWidth = dick; k.beginPath(); k.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) k.lineTo(p[i], p[i + 1]); k.stroke(); };
  const text = (t, x, y, g, farbe, { dick = 700, sperr = 0, mitte = false, rechts = false, breit = 1 } = {}) => { k.save(); k.translate(x, y); k.scale(breit, 1); k.font = `${dick} ${g}px ${SCHRIFT}`; k.fillStyle = farbe; k.textAlign = mitte ? 'center' : rechts ? 'right' : 'left'; k.textBaseline = 'middle'; if ('letterSpacing' in k) k.letterSpacing = `${sperr}px`; k.fillText(t, 0, 0); k.restore(); };
  // Bildmarke: Rad aus drei Bögen
  const marke = (x, y, r, a, b, c2) => { [[a, -1.5, 0.45], [b, 0.62, 2.55], [c2, 2.72, 4.62]].forEach(([f, v, n]) => { k.strokeStyle = f; k.lineWidth = r * 0.42; k.beginPath(); k.arc(x, y, r * 0.79, v, n); k.stroke(); }); };
  // Feine Verwitterung: Läufer von oben nach unten, Staub am Rand, Abrieb
  const laeufer = (b, h, n, farbe, stark, von = 0) => { for (let i = 0; i < n; i++) { const x = z() * b, l = h * zw(0.12, 0.7), y = von + z() * h * 0.4, g = k.createLinearGradient(0, y, 0, y + l); g.addColorStop(0, `rgba(${farbe},${stark * zw(0.4, 1)})`); g.addColorStop(1, `rgba(${farbe},0)`); k.fillStyle = g; k.fillRect(x, y, zw(1, 5), l); } };
  const flecken = (b, h, n, farbe, stark, gmax = 26) => { for (let i = 0; i < n; i++) { const x = z() * b, y = z() * h, r = zw(3, gmax), g = k.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${farbe},${stark * z()})`); g.addColorStop(1, `rgba(${farbe},0)`); k.fillStyle = g; k.fillRect(x - r, y - r, 2 * r, 2 * r); } };
  const korn = (b, h, n, stark) => { for (let i = 0; i < n; i++) { k.fillStyle = z() > 0.5 ? `rgba(255,255,255,${stark})` : `rgba(30,30,30,${stark})`; k.fillRect(z() * b, z() * h, zw(1, 3), zw(1, 3)); } };
  const rost = (x, y, r, stark = 0.8) => { for (let i = 0; i < 9; i++) { const a = z() * 6.3, d = z() * r, q = r * zw(0.15, 0.5), g = k.createRadialGradient(x + Math.cos(a) * d, y + Math.sin(a) * d, 0, x + Math.cos(a) * d, y + Math.sin(a) * d, q); g.addColorStop(0, `rgba(122,68,34,${stark * zw(0.4, 1)})`); g.addColorStop(1, 'rgba(122,68,34,0)'); k.fillStyle = g; k.fillRect(x - 2 * r, y - 2 * r, 4 * r, 4 * r); } };
  const staubUnten = (b, h, stark, anteil = 0.35) => { const g = k.createLinearGradient(0, h, 0, h * (1 - anteil)); g.addColorStop(0, `rgba(96,84,66,${stark})`); g.addColorStop(1, 'rgba(96,84,66,0)'); k.fillStyle = g; k.fillRect(-4, 0, b + 8, h + 4); };

  voll('#ffffff', N, N);

  /* ---------- Container ---------- */
  const seite = (name, grund, tinte, bogen, art) => rahmen(name, (b, h) => {
    voll(grund, b, h); flecken(b, h, 60, '70,60,48', 0.09, 60); laeufer(b, h, 90, '60,54,46', 0.14); korn(b, h, 900, 0.05);
    if (art === 'wort') { marke(118, h * 0.53, 70, ...bogen); text('LADEMETER', 214, h * 0.56, 124, tinte, { dick: 800, sperr: 0, breit: 0.96 }); }
    else { marke(215, h * 0.52, 118, ...bogen); text('LADEMETER', 958, h * 0.78, 58, tinte, { dick: 800, rechts: true }); }
    for (const x of [14, b - 14]) { rost(x, h - 8, 13); rost(x, 10, 8, 0.5); } for (let i = 0; i < 9; i++) rost(z() * b, h - 5, zw(3, 9), 0.55);
    for (let i = 0; i < 16; i++) { const x = z() * b, y = zw(0.2, 0.95) * h; linie(`rgba(70,64,58,${zw(0.1, 0.32)})`, zw(0.6, 1.6), x, y, x + zw(-34, 34), y + zw(-9, 9)); }
    staubUnten(b, h, 0.3);
  });
  seite('seiteA', '#fbfbfa', '#16293b', ['#16293b', '#16293b', '#16293b'], 'wort');
  seite('seiteB', '#fafaf8', '#16293b', ['#16293b', '#8c7a3a', '#4b5a68'], 'marke');
  seite('seiteC', '#1f3a57', '#eef0ee', [LACK.gelb, '#eef0ee', '#eef0ee'], 'wort');
  const tuer = (name, grund, tinte) => rahmen(name, (b, h) => {
    voll(grund, b, h); laeufer(b, h, 40, '60,54,46', 0.16); flecken(b, h, 26, '70,60,48', 0.1, 40);
    linie('rgba(18,20,22,.9)', 6, b / 2, 0, b / 2, h); for (const x of [2, b - 2]) linie('rgba(18,20,22,.75)', 5, x, 0, x, h); for (const y of [2, h - 2]) linie('rgba(18,20,22,.75)', 5, 0, y, b, y);
    for (const y of [0.2, 0.4, 0.6, 0.8]) for (const x of [0, b / 2]) { linie('rgba(0,0,0,.16)', 4, x + 12, y * h, x + b / 2 - 12, y * h); linie('rgba(255,255,255,.35)', 2, x + 12, y * h + 4, x + b / 2 - 12, y * h + 4); }
    text('LDMU 418 207 3', b * 0.75, 32, 15, tinte, { dick: 700, mitte: true }); text('22G1', b * 0.75, 50, 14, tinte, { dick: 700, mitte: true });
    marke(b * 0.25, 60, 26, tinte, tinte, tinte); rost(10, h - 8, 12); rost(b - 10, h - 8, 12); rost(b / 2, h - 5, 8, 0.6); staubUnten(b, h, 0.35);
  });
  tuer('tuer', '#f8f8f6', '#16293b'); tuer('tuerC', '#1f3a57', '#eef0ee');
  rahmen('blechdach', (b, h) => { voll('#f3f3f1', b, h); for (let i = 0; i < 26; i++) { const y = (i + 0.5) / 26 * h; k.fillStyle = 'rgba(40,44,48,.2)'; k.fillRect(-4, y, b + 8, 3.4); k.fillStyle = 'rgba(255,255,255,.7)'; k.fillRect(-4, y - 2.6, b + 8, 2.4); } flecken(b, h, 70, '86,78,64', 0.22, 46); for (let i = 0; i < 6; i++) rost(z() * b, z() * h, zw(4, 10), 0.5); korn(b, h, 500, 0.07); });
  rahmen('beschlag', (b, h) => { voll('#cfcfcb', b, h); k.fillStyle = '#17191a'; k.beginPath(); k.ellipse(b / 2, h / 2, b * 0.2, h * 0.3, 0, 0, 7); k.fill(); linie('rgba(0,0,0,.35)', 3, 0, 0, b, 0, b, h, 0, h, 0, 0); });

  /* ---------- Kühlkoffer ---------- */
  rahmen('kuehl', (b, h) => {
    voll('#fcfcfb', b, h); laeufer(b, h, 60, '74,68,58', 0.09); for (let i = 1; i < 8; i++) { linie('rgba(40,50,58,.16)', 1.6, i * b / 8, 0, i * b / 8, h); linie('rgba(255,255,255,.9)', 1.4, i * b / 8 + 2, 0, i * b / 8 + 2, h); }
    marke(150, h * 0.42, 76, '#e0a900', '#16293b', '#5d7386'); text('LADEMETER', 256, h * 0.45, 112, '#16293b', { dick: 800, sperr: -2 });
    k.fillStyle = '#e0a900'; k.beginPath(); k.moveTo(-4, h * 0.8); k.lineTo(b + 4, h * 0.7); k.lineTo(b + 4, h * 0.78); k.lineTo(-4, h * 0.88); k.fill();; staubUnten(b, h, 0.24, 0.25);
  });

  /* ---------- Schiffsrumpf: Unterwasser rot, Bordwand dunkel, Band gelb, Schanzkleid weiß ---------- */
  rahmen('schiff', (b, h) => {
    const y = (a) => h * (1 - a); // a = Höhe 0 bis 1
    k.fillStyle = LACK.gelb; k.fillRect(-4, y(1) - 4, b + 8, h); k.fillStyle = '#eceeed'; k.fillRect(-4, y(1) - 4, b + 8, h * 0.055 + 4); k.fillStyle = LACK.dunkel; k.fillRect(-4, y(0.64), b + 8, h); k.fillStyle = '#e9ebea'; k.fillRect(-4, y(0.645), b + 8, 3); k.fillStyle = LACK.rot; k.fillRect(-4, y(0.33), b + 8, h); k.fillStyle = '#d9dcda'; k.fillRect(-4, y(0.335), b + 8, 2);
    for (let r = 1; r < 9; r++) linie('rgba(12,16,20,.3)', 1.2, 0, r * h / 9, b, r * h / 9); for (let r = 0; r < 9; r++) for (let x = (r % 2) * 38; x < b; x += 76) linie('rgba(12,16,20,.26)', 1.1, x, r * h / 9, x, (r + 1) * h / 9);
    for (let i = 0; i < 260; i++) { k.fillStyle = `rgba(${z() > 0.5 ? '255,255,255' : '0,0,0'},${zw(0.015, 0.05)})`; k.fillRect(Math.floor(z() * 27) * 76, Math.floor(z() * 9) * h / 9, 76, h / 9); }
    laeufer(b, h, 260, '118,64,34', 0.4); laeufer(b, h, 160, '225,228,226', 0.12); laeufer(b, h, 90, '20,20,20', 0.25, h * 0.4); for (let i = 0; i < 60; i++) rost(z() * b, h * zw(0.05, 0.7), zw(2, 6), 0.7);
    const g = k.createLinearGradient(0, y(0.44), 0, y(0.3)); g.addColorStop(0, 'rgba(160,166,150,0)'); g.addColorStop(1, 'rgba(160,166,150,.35)'); k.fillStyle = g; k.fillRect(-4, y(0.44), b + 8, h * 0.14);
  });
  const nameAuf = (feld, t, g, tinte, sperr) => rahmen(feld, (b, h) => { text(t, b / 2, h * 0.54, g, tinte, { dick: 800, mitte: true, sperr }); });
  rahmen('namedunkel', (b, h) => { voll(LACK.dunkel, b, h); laeufer(b, h, 30, '118,64,34', 0.22); marke(56, h / 2, 42, LACK.gelb, '#eef0ee', '#eef0ee'); text('LADEMETER', 116, h * 0.55, 108, '#eef0ee', { dick: 800, breit: 0.95 }); });
  rahmen('bugname', (b, h) => { voll(LACK.gelb, b, h); laeufer(b, h, 14, '118,64,34', 0.2); }); nameAuf('bugname', 'LADEMETER HALLIG', 37, '#1b2630', 2);
  rahmen('marken', (b, h) => { voll(LACK.dunkel, b, h); for (let i = 0; i < 10; i++) text(String(18 - i), 18 + i * 42, h / 2, 24, '#eef0ee', { mitte: true }); });

  /* ---------- Flugzeugrumpf: u = Heck nach Bug, v = Rücken (oben) nach Bauch ---------- */
  rahmen('flieger', (b, h) => {
    voll('#fbfbfa', b, h); const X = (t) => t * b, Y = (p) => p * h;
    k.fillStyle = '#d6dadc'; k.fillRect(-4, Y(0.8), b + 8, h); // Bauch
    // Schweif: am Heck breit, zur Nase fein
    k.fillStyle = LACK.gelb; k.beginPath(); k.moveTo(-4, Y(0.02)); k.lineTo(X(0.1), Y(0.02)); k.bezierCurveTo(X(0.19), Y(0.34), X(0.26), Y(0.55), X(0.42), Y(0.565)); k.lineTo(X(0.955), Y(0.565)); k.lineTo(X(0.955), Y(0.6)); k.lineTo(X(0.36), Y(0.6)); k.bezierCurveTo(X(0.2), Y(0.6), X(0.1), Y(0.62), -4, Y(0.4)); k.fill();
    k.strokeStyle = LACK.blau; k.lineWidth = 5; k.beginPath(); k.moveTo(X(0.12), Y(0.62)); k.bezierCurveTo(X(0.2), Y(0.635), X(0.3), Y(0.625), X(0.4), Y(0.625)); k.lineTo(X(0.95), Y(0.625)); k.stroke();
    for (let i = 1; i < 26; i++) linie('rgba(60,70,78,.26)', 1.2, i * b / 26, 0, i * b / 26, h); for (const p of [0.12, 0.3, 0.48, 0.68, 0.84]) linie('rgba(60,70,78,.22)', 1.1, 0, Y(p), b, Y(p));
    for (let i = 0; i < 80; i++) { k.fillStyle = `rgba(80,92,100,${zw(0.01, 0.04)})`; k.fillRect(Math.floor(z() * 26) * b / 26, Y([0, 0.12, 0.3, 0.48, 0.68, 0.84][Math.floor(z() * 6)]), b / 26, h * 0.18); }
    const tuerchen = (t, p, l, g, r = 7) => { k.strokeStyle = 'rgba(34,42,48,.8)'; k.lineWidth = 2; k.beginPath(); k.roundRect(X(t), Y(p), l, g * h, r); k.stroke(); };
    tuerchen(0.885, 0.4, 34, 0.18); tuerchen(0.72, 0.18, 190, 0.34, 10); tuerchen(0.2, 0.72, 90, 0.12); tuerchen(0.7, 0.72, 110, 0.12); k.fillStyle = '#26313a'; k.fillRect(X(0.885) + 13, Y(0.44), 9, 13);
    laeufer(b, h, 70, '80,84,84', 0.1, h * 0.4); flecken(b, h, 40, '90,88,80', 0.06, 40);
  });
  rahmen('nameweiss', (b, h) => { voll('#fbfbfa', b, h); marke(44, h / 2, 34, '#e0a900', '#16293b', '#5d7386'); text('LADEMETER', 92, h * 0.55, 76, '#16293b', { dick: 800, breit: 0.92 }); });
  rahmen('leitwerk', (b, h) => { voll('#ffffff', b, h); marke(b * 0.47, h * 0.55, 40, '#16293b', '#16293b', '#16293b'); linie('rgba(30,36,40,.55)', 2, b * 0.7, 0, b * 0.7, h); for (const y of [0.33, 0.66]) linie('rgba(30,36,40,.4)', 1.4, b * 0.7, y * h, b, y * h); laeufer(b, h, 12, '80,70,50', 0.1); });
  rahmen('fluegel', (b, h) => { // u = Vorderkante nach Hinterkante, v = Wurzel (unten) nach Spitze
    voll('#f2f3f2', b, h); const f = 'rgba(38,46,52,.62)'; linie(f, 2, b * 0.13, 0, b * 0.13, h); linie(f, 2.4, b * 0.7, h, b * 0.7, h * 0.02); for (const y of [0.1, 0.3, 0.33, 0.62, 0.65, 0.93]) linie(f, 2, b * 0.7, h * y, b, h * y); for (const y of [0.22, 0.42, 0.63, 0.84]) linie(f, 1.4, 0, h * y, b * 0.13, h * y);
    for (let i = 1; i < 11; i++) linie('rgba(60,70,78,.24)', 1.1, b * 0.13, i * h / 11, b * 0.7, i * h / 11); for (const x of [0.32, 0.52]) linie('rgba(60,70,78,.2)', 1, b * x, 0, b * x, h); k.fillStyle = 'rgba(60,66,70,.12)'; k.fillRect(b * 0.55, 0, b * 0.15, h * 0.68); for (let i = 1; i < 5; i++) linie(f, 1.6, b * 0.55, h * i * 0.15, b * 0.7, h * i * 0.15); linie(f, 1.6, b * 0.55, 0, b * 0.55, h * 0.68); flecken(b, h, 24, '60,60,56', 0.12, 30);
  });

  /* ---------- Fenster ---------- */
  const reihe = (name, n) => rahmen(name, (b, h) => { voll('#eceeed', b, h); for (let i = 0; i < n; i++) { const x = (i + 0.5) * b / n, w = b / n * 0.56; k.fillStyle = '#aab1b4'; k.beginPath(); k.roundRect(x - w / 2 - 3, h * 0.2 - 3, w + 6, h * 0.56 + 6, 6); k.fill(); const g = k.createLinearGradient(0, h * 0.2, 0, h * 0.76); g.addColorStop(0, '#1a242c'); g.addColorStop(1, i % 5 === 3 ? '#8d7c52' : '#3a4a56'); k.fillStyle = g; k.beginPath(); k.roundRect(x - w / 2, h * 0.2, w, h * 0.56, 4); k.fill(); } laeufer(b, h, 26, '118,72,40', 0.26, h * 0.5); linie('rgba(0,0,0,.2)', 2, 0, h - 1, b, h - 1); });
  reihe('fenster', 14); reihe('fensterS', 4);

  /* ---------- Halle ---------- */
  rahmen('paneel', (b, h) => { voll('#f4f5f4', b, h); for (let i = 0; i < 5; i++) { const y = i * h / 5; k.fillStyle = 'rgba(30,38,44,.42)'; k.fillRect(-4, y, b + 8, 3); k.fillStyle = 'rgba(255,255,255,.8)'; k.fillRect(-4, y + 3, b + 8, 2); for (let j = 1; j < 6; j++) { k.fillStyle = 'rgba(40,50,58,.09)'; k.fillRect(-4, y + j * h / 30, b + 8, 1.4); } } linie('rgba(30,38,44,.4)', 3, b / 2, 0, b / 2, h); linie('rgba(30,38,44,.4)', 3, 0, 0, 0, h); laeufer(b, h, 34, '78,72,62', 0.14); staubUnten(b, h, 0.16); });
  rahmen('beton', (b, h) => { voll('#e6e6e2', b, h); flecken(b, h, 90, '80,80,74', 0.16, 50); korn(b, h, 1500, 0.09); for (const x of [0, b / 2]) linie('rgba(40,42,42,.34)', 2.4, x, 0, x, h); linie('rgba(40,42,42,.34)', 2.4, 0, h / 2, b, h / 2); for (const x of [0.12, 0.38, 0.62, 0.88]) for (const y of [0.13, 0.37, 0.63, 0.87]) { k.fillStyle = 'rgba(40,42,42,.5)'; k.beginPath(); k.arc(x * b, y * h, 3.4, 0, 7); k.fill(); } laeufer(b, h, 44, '60,58,50', 0.24); staubUnten(b, h, 0.22, 0.2); });
  rahmen('boden', (b, h) => { voll('#e4e5e2', b, h); flecken(b, h, 80, '70,72,70', 0.1, 70); korn(b, h, 1200, 0.07); for (let i = 0; i < 2; i++) { linie('rgba(36,40,42,.4)', 2, i * b / 2, 0, i * b / 2, h); linie('rgba(36,40,42,.4)', 2, 0, i * h / 2, b, i * h / 2); } for (let i = 0; i < 12; i++) { const x = z() * b, y = z() * h; k.strokeStyle = `rgba(30,32,34,${zw(0.03, 0.08)})`; k.lineWidth = zw(4, 7); k.beginPath(); k.arc(x, y, zw(70, 220), z() * 6, z() * 6 + 1); k.stroke(); } });
  for (let i = 1; i < 6; i++) rahmen(`tor${i}`, (b, h) => { voll('#e9ebea', b, h); for (let j = 0; j < 6; j++) { linie('rgba(24,30,34,.5)', 2.2, 0, j * h / 6, b, j * h / 6); linie('rgba(255,255,255,.8)', 1.6, 0, j * h / 6 + 2.4, b, j * h / 6 + 2.4); linie('rgba(24,30,34,.12)', 1.4, 0, (j + 0.5) * h / 6, b, (j + 0.5) * h / 6); } k.fillStyle = '#26323b'; for (const x of [0.12, 0.38, 0.64]) k.fillRect(b * x, h * 0.36, b * 0.22, h * 0.09); text(String(i), b / 2, h * 0.7, 48, '#16293b', { dick: 800, mitte: true }); laeufer(b, h, 16, '70,64,54', 0.2); staubUnten(b, h, 0.3); });
  rahmen('warn', (b, h) => { voll('#e8b100', b, h); k.fillStyle = '#191b1d'; for (let i = -2; i < 14; i++) { k.beginPath(); k.moveTo(i * 24, h + 4); k.lineTo(i * 24 + 12, h + 4); k.lineTo(i * 24 + 12 + h, -4); k.lineTo(i * 24 + h, -4); k.fill(); } flecken(b, h, 12, '60,54,46', 0.3, 18); });

  /* ---------- Ladung ---------- */
  const karton = (name, grund, art) => rahmen(name, (b, h) => {
    voll(grund, b, h); korn(b, h, 260, 0.05); flecken(b, h, 12, '80,56,30', 0.12, 40); k.fillStyle = 'rgba(240,222,180,.55)'; k.fillRect(b * 0.43, -4, b * 0.14, h + 8); linie('rgba(70,46,22,.5)', 2, 0, 0, b, 0, b, h, 0, h, 0, 0); linie('rgba(70,46,22,.28)', 1.4, b / 2, 0, b / 2, h);
    if (art > 0) { k.fillStyle = '#f2f1ec'; k.fillRect(b * 0.1, h * 0.52, b * 0.32, h * 0.26); for (let i = 0; i < 14; i++) { k.fillStyle = '#23282c'; k.fillRect(b * 0.13 + i * 3.6, h * 0.65, zw(1, 2.6), h * 0.09); } linie('#23282c', 2, b * 0.13, h * 0.57, b * 0.38, h * 0.57); }
    if (art > 1) for (const x of [0.7, 0.84]) { linie('rgba(50,34,18,.85)', 4, b * x, h * 0.84, b * x, h * 0.62); linie('rgba(50,34,18,.85)', 4, b * x - 7, h * 0.7, b * x, h * 0.61, b * x + 7, h * 0.7); }
  });
  karton('karton1', '#c79f6b', 1); karton('karton2', '#b88d58', 2); karton('karton3', '#d3b07f', 0);
  rahmen('folie', (b, h) => { voll('#eef0ef', b, h); for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { k.fillStyle = `rgba(${zw(120, 170)},${zw(110, 140)},${zw(80, 110)},.16)`; k.fillRect(i * b / 3, j * h / 3, b / 3, h / 3); } for (let i = 1; i < 3; i++) { linie('rgba(60,60,56,.4)', 2, i * b / 3, 0, i * b / 3, h); linie('rgba(60,60,56,.4)', 2, 0, i * h / 3, b, i * h / 3); } for (let i = 0; i < 34; i++) { const y = z() * h; linie(z() > 0.45 ? 'rgba(255,255,255,.65)' : 'rgba(110,122,128,.3)', zw(0.8, 3), -4, y, b * 0.5, y + zw(-9, 9), b + 4, y + zw(-16, 16)); } });
  rahmen('palette', (b, h) => { voll('#c69a62', b, h); k.fillStyle = '#231a10'; for (const x of [0.13, 0.565]) k.fillRect(b * x, h * 0.3, b * 0.305, h * 0.46); linie('rgba(60,38,16,.8)', 2, 0, h * 0.28, b, h * 0.28); linie('rgba(60,38,16,.8)', 2, 0, h * 0.78, b, h * 0.78); korn(b, h, 160, 0.1); });
  rahmen('holz', (b, h) => { voll('#c69a62', b, h); for (let i = 0; i < 7; i++) { k.fillStyle = '#2b2013'; k.fillRect(i * b / 7, -4, 7, h + 8); } for (let i = 0; i < 40; i++) linie('rgba(90,60,28,.25)', 1, z() * b, 0, z() * b, h); });

  /* ---------- Fahrzeugteile ---------- */
  rahmen('scheinwerfer', (b, h) => { voll('#20272c', b, h); for (const [x, r] of [[0.27, 0.36], [0.66, 0.3]]) { const g = k.createRadialGradient(b * x, h * 0.5, 1, b * x, h * 0.5, h * r); g.addColorStop(0, '#ffffff'); g.addColorStop(0.55, '#e7ebea'); g.addColorStop(0.8, '#8f999d'); g.addColorStop(1, '#39434a'); k.fillStyle = g; k.beginPath(); k.arc(b * x, h * 0.5, h * r, 0, 7); k.fill(); } k.fillStyle = '#f3f7f8'; k.fillRect(b * 0.04, h * 0.06, b * 0.9, h * 0.1); k.fillStyle = '#e88a1a'; k.fillRect(b * 0.86, h * 0.24, b * 0.1, h * 0.6); });
  rahmen('ruecklicht', (b, h) => { voll('#1c2023', b, h); [['#b3201a', 0.04], ['#b3201a', 0.28], ['#d9821e', 0.52], ['#e6e6e2', 0.76]].forEach(([f, x]) => { k.fillStyle = f; k.fillRect(b * x, h * 0.14, b * 0.2, h * 0.72); k.fillStyle = 'rgba(255,255,255,.35)'; k.fillRect(b * x + 3, h * 0.2, b * 0.2 - 6, 5); }); });
  rahmen('kenn', (b, h) => { voll('#f1f1ec', b, h); k.strokeStyle = '#15181a'; k.lineWidth = 3; k.strokeRect(2, 2, b - 4, h - 4); k.fillStyle = '#c9cac5'; k.fillRect(b * 0.16, h * 0.36, b * 0.68, h * 0.28); });
  rahmen('raute', (b, h) => { voll('#eceeed', b, h); k.fillStyle = '#e08a17'; k.strokeStyle = '#1a1d1f'; k.lineWidth = 2; k.beginPath(); k.moveTo(b / 2, 2); k.lineTo(b - 2, h / 2); k.lineTo(b / 2, h - 2); k.lineTo(2, h / 2); k.closePath(); k.fill(); k.stroke(); });
  rahmen('reifen', (b, h) => { voll('#ffffff', b, h); k.fillStyle = 'rgba(0,0,0,.8)'; for (const x of [0.26, 0.5, 0.74]) k.fillRect(b * x - 2, -4, 4, h + 8); for (let i = 0; i < 6; i++) { k.fillRect(-4, i * h / 6, b * 0.26 + 4, 3); k.fillRect(b * 0.74, i * h / 6 + 3, b * 0.3, 3); } });
  rahmen('gitter', (b, h) => { voll('#3a4248', b, h); for (let i = 0; i < 40; i++) { k.fillStyle = '#0f1315'; k.fillRect(i * 4, -4, 2.2, h + 8); } });
  // Frontscheibe: Himmel spiegelt sich oben, unten dunkles Armaturenbrett mit Lenkrad und Sitzen
  rahmen('scheibe', (b, h) => { const g = k.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#8fa3af'); g.addColorStop(0.3, '#4d616e'); g.addColorStop(0.62, '#22303a'); g.addColorStop(1, '#10181d'); k.fillStyle = g; k.fillRect(-4, -4, b + 8, h + 8); k.fillStyle = 'rgba(12,18,22,.5)'; for (const x of [0.27, 0.73]) { k.beginPath(); k.roundRect(b * x - 19, h * 0.42, 38, h * 0.5, 9); k.fill(); k.beginPath(); k.roundRect(b * x - 9, h * 0.3, 18, 24, 6); k.fill(); } k.strokeStyle = 'rgba(8,12,15,.9)'; k.lineWidth = 5; k.beginPath(); k.ellipse(b * 0.72, h * 0.86, 21, 15, 0, 0, 7); k.stroke(); k.fillStyle = '#0b1114'; k.fillRect(-4, h * 0.9, b + 8, h); k.fillStyle = 'rgba(225,238,244,.2)'; k.beginPath(); k.moveTo(b * 0.08, 0); k.lineTo(b * 0.4, 0); k.lineTo(b * 0.12, h); k.lineTo(-b * 0.2, h); k.fill(); k.beginPath(); k.moveTo(b * 0.5, 0); k.lineTo(b * 0.58, 0); k.lineTo(b * 0.3, h); k.lineTo(b * 0.22, h); k.fill(); });
  rahmen('schmutz', (b, h) => { voll('#fbfbfa', b, h); flecken(b, h, 40, '90,80,64', 0.1, 50); laeufer(b, h, 26, '84,72,56', 0.11); korn(b, h, 400, 0.04); });
  k.fillStyle = '#fff'; k.fillRect(FELD.weiss[0], FELD.weiss[1], 96, 96);

  const t = new CanvasTexture(bild); t.colorSpace = SRGBColorSpace; t.anisotropy = 8; t.generateMipmaps = true; return t;
}

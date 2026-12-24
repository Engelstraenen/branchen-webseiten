// Modelle an Land in echten Maßen: Sattelzug (16,5 m) und das Innere des Aufliegers. Bug nach +z, Räder auf y = 0.
import { Group, Matrix4 } from 'three';
import { ART, SCHRIFT, Satz, klemme, mix, schild } from './satz.js';

const PI = Math.PI;
export const TEAL = '#0f5e6b';
export const W = {
  lack: ['#cfcdc8', 0.28, 0, 0], plane: ['#cbc9c3', 0.5, 0, 0], teal: [TEAL, 0.4, 0, 0], kunst: ['#33383a', 0.62, 0, 0], schwarz: ['#17191a', 0.5, 0, 0], fuge: ['#0b0d0e', 0.9, 0, 0], glas: ['#0e1519', 0.05, 0, ART.glas], gummi: ['#1d1e1f', 0.9, 0, ART.gummi], stahl: ['#8f9596', 0.42, 0.7, ART.alu], alu: ['#c3c6c5', 0.36, 0.85, ART.alu],
  chrom: ['#e8e9e8', 0.12, 1, 0], rahmen: ['#3b4043', 0.6, 0.1, ART.stahl], zink: ['#a7aba9', 0.5, 0.6, ART.alu], voll: ['#ffffff', 0.4, 0, 0], rot: ['#8f1d17', 0.22, 0, 0], gelb: ['#c98016', 0.22, 0, 0], licht: ['#fdf6e6', 0.15, 0, 0], beton: ['#a9a59d', 0.9, 0, ART.beton], tealStahl: ['#15606c', 0.48, 0.05, ART.stahl],
};
const KOFFER = { vorn: 5.35, hinten: -8.25, unten: 1.08, oben: 4.0, b: 2.55 }, KL = KOFFER.vorn - KOFFER.hinten;
export const LADEBODEN = 1.2;

/* ---------- Beschriftung ---------- */
const seite = (rechts) => (k, b, h) => {
  k.fillStyle = '#fff'; k.fillRect(-4, -4, b + 8, h + 8); if (!rechts) { k.translate(b, 0); k.scale(-1, 1); } const px = b / KL, y0 = h - 0.52 * px, d = 0.34 * px; // links = Heck
  k.fillStyle = TEAL; k.beginPath(); k.moveTo(b + 5, y0); k.lineTo(b + 5, y0 - d); k.lineTo(2.5 * px, y0 - d); k.lineTo(1.28 * px, 0.62 * px); k.lineTo(0.88 * px, 0.62 * px); k.lineTo(2.18 * px, y0); k.fill();
  if (!rechts) { k.translate(b, 0); k.scale(-1, 1); } k.textBaseline = 'alphabetic'; k.font = `700 ${0.86 * px}px ${SCHRIFT}`; try { k.letterSpacing = `${0.035 * px}px`; } catch { /* ältere Browser setzen enger */ } k.textAlign = 'center'; k.fillText('lademeter', b * (rechts ? 0.43 : 0.57), h * 0.565); try { k.letterSpacing = '0px'; } catch { /* siehe oben */ }
  k.fillStyle = 'rgba(40,46,48,.75)'; k.font = `600 ${0.13 * px}px ${SCHRIFT}`; k.fillText('Kofferauflieger 13,60 m   ·   33 Palettenplätze', b * (rechts ? 0.43 : 0.57), h * 0.66);
};
schild('kofferL', 2700, 520, seite(false)); schild('kofferR', 2700, 520, seite(true));
schild('scheinwerfer', 420, 200, (k, b, h) => { const g = k.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#5d686c'); g.addColorStop(1, '#20282b'); k.fillStyle = g; k.fillRect(-4, -4, b + 8, h + 8); for (const [x, r] of [[110, 62], [255, 52]]) { const l = k.createRadialGradient(x - 8, 92, 4, x, 100, r); l.addColorStop(0, '#fffdf6'); l.addColorStop(0.35, '#e9ecec'); l.addColorStop(0.6, '#7f8b90'); l.addColorStop(0.85, '#2a3236'); l.addColorStop(1, '#a9b2b5'); k.fillStyle = l; k.beginPath(); k.arc(x, 100, r, 0, 7); k.fill(); } k.fillStyle = '#fff9ea'; k.fillRect(16, 168, 380, 14); k.fillStyle = '#d58a22'; k.fillRect(332, 34, 60, 104); });
schild('ruecklicht', 360, 110, (k, b, h) => { k.fillStyle = '#1b1c1d'; k.fillRect(-4, -4, b + 8, h + 8); [['#a81c14', 8, 104], ['#c97c18', 118, 74], ['#a81c14', 198, 74], ['#e8e4da', 278, 74]].forEach(([f, x, w]) => { k.fillStyle = f; k.fillRect(x, 10, w, h - 20); k.fillStyle = 'rgba(255,255,255,.22)'; for (let i = 4; i < w; i += 9) k.fillRect(x + i, 10, 2, h - 20); }); });
schild('kennzeichen', 360, 80, (k, b, h) => { k.fillStyle = '#f4f3ee'; k.fillRect(-4, -4, b + 8, h + 8); k.strokeStyle = '#17191a'; k.lineWidth = 4; k.strokeRect(4, 4, b - 8, h - 8); k.fillStyle = '#23407a'; k.fillRect(6, 6, 34, h - 12); k.fillStyle = '#17191a'; k.font = `700 58px ${SCHRIFT}`; k.textBaseline = 'middle'; k.fillText('LM  EK 136', 52, h / 2 + 3); });
schild('marke', 700, 120, (k, b, h) => { k.fillStyle = '#33383a'; k.fillRect(-4, -4, b + 8, h + 8); k.fillStyle = '#dcdedd'; k.font = `700 108px ${SCHRIFT}`; k.textAlign = 'center'; k.textBaseline = 'middle'; k.fillText('lademeter', b / 2, h * 0.46); });
schild('hecktuer', 256, 256, (k, b, h) => { k.fillStyle = '#fff'; k.fillRect(-4, -4, b + 8, h + 8); k.fillStyle = TEAL; k.beginPath(); k.moveTo(30, 226); k.lineTo(120, 30); k.lineTo(226, 30); k.lineTo(136, 226); k.fill(); });

/* ---------- Räder ---------- */
function rad(zwilling, felge = W.alu) {
  const s = new Satz(9), r = 0.52, b = 0.31, n = 40, R = (x0, aussen) => {
    s.dreh(W.gummi, [[r * 0.6, x0 - b / 2 + 0.02], [r * 0.82, x0 - b / 2], [r * 0.955, x0 - b / 2 + 0.018], [r * 0.995, x0 - b / 2 + 0.05]], 0, 0, 0, 'x', n); s.dreh(W.gummi, [[r * 0.995, x0 + b / 2 - 0.05], [r * 0.955, x0 + b / 2 - 0.018], [r * 0.82, x0 + b / 2], [r * 0.58, x0 + b / 2 - 0.02]], 0, 0, 0, 'x', n);
    const l = b - 0.1; for (let i = 0; i < 5; i++) { const a = x0 - l / 2 + i * l / 5, c = a + l / 5; s.dreh(W.gummi, [[r * 0.995, a], [r, a + 0.003], [r, c - 0.012], [r * 0.985, c - 0.009], [r * 0.985, c]], 0, 0, 0, 'x', n); }
    if (!aussen) s.dreh(W.fuge, [[r * 0.58, x0 + b / 2 - 0.02], [0.02, x0 + b / 2 - 0.06]], 0, 0, 0, 'x', 20);
  };
  const nabe = (w, p) => s.dreh(w, p, 0, 0, 0, 'x', n);
  if (zwilling) { R(-0.34, false); R(0, true); nabe(felge, [[r * 0.58, 0.135], [r * 0.56, 0.12], [r * 0.545, 0.02], [r * 0.5, -0.05], [r * 0.32, -0.055], [r * 0.3, 0.02], [r * 0.25, 0.1], [r * 0.2, 0.125], [0, 0.13]]); }
  else { R(0, true); nabe(felge, [[r * 0.58, 0.135], [r * 0.565, 0.13], [r * 0.545, 0.075], [r * 0.5, 0.1], [r * 0.36, 0.155], [r * 0.3, 0.16], [r * 0.28, 0.2], [r * 0.2, 0.215], [0, 0.22]]); }
  const x = zwilling ? -0.049 : 0.137, y = zwilling ? -0.05 : 0.158;
  for (let i = 0; i < 10; i++) { const a = i / 10 * 2 * PI, c = Math.cos(a), d = Math.sin(a); s.rolle(W.fuge, x, c * r * 0.44, d * r * 0.44, 0.028, 0.02, 'x', 10); const e = a + PI / 10; s.rolle(W.stahl, y + 0.012, Math.cos(e) * r * 0.335, Math.sin(e) * r * 0.335, 0.014, 0.03, 'x', 6); }
  return s.fertig();
}

/* ---------- Fahrerhaus ---------- */
const BUG = 8.25, HINTEN = 6.0, VA = 6.86; // Vorderkante, Rückwand, Vorderachse
// Umriss je Höhe: [y, Rücksprung der Front, halbe Breite, Eckradius]
const HAUS = [[0.3, 0.13, 1.17, 0.24], [0.38, 0.05, 1.235, 0.28], [0.62, 0.0, 1.265, 0.3], [1.02, 0.0, 1.27, 0.29], [1.3, 0.035, 1.27, 0.27], [2.02, 0.10, 1.268, 0.26], [2.95, 0.33, 1.245, 0.27], [3.12, 0.39, 1.235, 0.29], [3.36, 0.55, 1.205, 0.34], [3.6, 0.85, 1.155, 0.4], [3.76, 1.22, 1.1, 0.44], [3.84, 1.65, 1.05, 0.44]];
function form(y) { let i = 1; while (i < HAUS.length - 1 && HAUS[i][0] < y) i++; const a = HAUS[i - 1], b = HAUS[i], c = HAUS[Math.max(0, i - 2)], d = HAUS[Math.min(HAUS.length - 1, i + 1)], h = b[0] - a[0], t = klemme((y - a[0]) / h);
  return [1, 2, 3].map((k) => { const m0 = i > 1 ? (b[k] - c[k]) / (b[0] - c[0]) * h : b[k] - a[k], m1 = d !== b ? (d[k] - a[k]) / (d[0] - a[0]) * h : b[k] - a[k], q = t * t, w = q * t; return (2 * w - 3 * q + 1) * a[k] + (w - 2 * q + t) * m0 + (3 * q - 2 * w) * b[k] + (w - q) * m1; }); }
// u 0..1 Front, 1..2 Ecke, { z } Seite; aus = Abstand vor der Haut
function haut(u, y, aus = 0) {
  const [zr, w, r] = form(y), zf = BUG - zr, innen = w - r, bogen = 0.15 * (innen / w) ** 2;
  if (u.z !== undefined) return [w + aus, y, Math.min(u.z, zf - bogen - r)];
  if (u <= 1) { const x = u * innen; return [x + aus * 0.15 * u, y, zf - 0.15 * (x / w) ** 2 + aus]; }
  const a = (Math.min(u, 2) - 1) * PI / 2; return [innen + (r + aus) * Math.sin(a), y, zf - bogen - r + (r + aus) * Math.cos(a)];
}
function auflage(s, w, u0, u1, y0, y1, aus, { n = 10, k = 1, feld = null, rand = true, um = false } = {}) {
  const Y = (u, t) => mix(typeof y0 === 'function' ? y0(u) : y0, typeof y1 === 'function' ? y1(u) : y1, t);
  const P = (i, j) => { const u = mix(u0, u1, i / n), t = j === 0 ? 0 : j === k + 2 ? 1 : (j - 1) / k, p = haut(Math.abs(u), Y(Math.abs(u), t), j === 0 || j === k + 2 ? -0.02 : aus); if (u < 0) p[0] *= -1; return p; };
  if (rand) { s.haut(P, n, k + 2, { stoff: w, knick: 30, um, feld: feld && ((i, j) => (j > 0 && j < k + 1 ? feld : null)), uv: (i, j) => [i / n, klemme((j - 1) / k)] }); for (const [i, v] of [[0, 0], [n, 1]]) if (Math.abs(i ? u1 : u0) > 0) s.haut((a, j) => { const u = v ? u1 : u0, p = haut(Math.abs(u), Y(Math.abs(u), j / k), a === (v ? 0 : 1) ? aus : -0.02); if (u < 0) p[0] *= -1; return p; }, 1, k, { stoff: w, um }); }
  else s.haut((i, j) => P(i, j + 1), n, k, { stoff: w, knick: 30, um, feld, uv: (i, j) => [i / n, j / k] });
}
const bogenY = (z, r = 0.64) => (Math.abs(z - VA) < r ? 0.52 + Math.sqrt(r * r - (z - VA) ** 2) : 0);
function kabine(s) {
  const L = W.lack, ys = [0.3, 0.38, 0.5, 0.62, 0.8, 1.02, 1.045, 1.06, 1.18, 1.3, 1.6, 1.9, 1.965, 2.0, 2.25, 2.5, 2.75, 2.93, 2.965, 3.12, 3.24, 3.36, 3.48, 3.6, 3.68, 3.76, 3.8, 3.84];
  const front = []; for (let i = 0; i <= 10; i++) front.push(i / 10 * 0.985); front.push(1.0); for (let i = 1; i <= 8; i++) front.push(1 + i / 8);
  const zs = [7.62, 7.605, 7.5]; for (let i = 1; i < 12; i++) zs.push(VA + 0.638 * Math.cos(PI * i / 12)); zs.push(6.42, 6.405, 6.222, 6.1, HINTEN); zs.sort((a, b) => b - a); const sp = [...front, ...zs.map((z) => ({ z }))];
  const mitZ = (j) => (sp[j].z !== undefined ? sp[j].z : 9), tuer = [7.605, 6.42], fv = [7.4, 6.56];
  const P = (i, j) => { const z = mitZ(j), y = z < 9 ? Math.max(ys[i], Math.min(bogenY(z), 1.3)) : ys[i]; return haut(sp[j], y); };
  s.spiegel(() => {
    s.haut(P, ys.length - 1, sp.length - 1, { knick: 30, um: true, stoff: (i, j) => {
      const y = (ys[i] + ys[i + 1]) / 2, u0 = sp[j], u1 = sp[j + 1], vorn = u1 !== undefined && u1.z === undefined;
      if (y < 0.5) return W.kunst; if (i === 5 || i === 6) return i === 6 && !vorn ? L : W.fuge;
      if (y > 1.965 && y < 2.965 && vorn) { if (u1 <= 1.51) return y > 2 && y < 2.93 && u1 <= 1.4 ? W.glas : W.schwarz; }
      if (!vorn && u0.z !== undefined) { const zm = (u0.z + u1.z) / 2; if ((Math.abs(zm - tuer[0]) < 0.012 || Math.abs(zm - (tuer[1] - 0.008)) < 0.012) && y > 1.05 && y < 3.1) return W.fuge; }
      return L; } });
    const oben = ys[ys.length - 1]; s.haut((i, j) => { const p = haut(sp[i], oben); return j ? p : [0, oben + 0.02, p[2]]; }, sp.length - 1, 1, { stoff: L, knick: 60 });
    s.haut((i, j) => [j ? haut({ z: HINTEN }, ys[i])[0] : 0, ys[i], HINTEN], ys.length - 1, 1, { stoff: (i) => (ys[i] < 1.0 ? null : W.kunst) });
    // Seitenfenster mit Gummi und Dreieck hinter dem Spiegel
    const X = 1.262, fen = (w, a, u, o, x) => s.haut((i, j) => [form(mix(u, o, j))[1] + x, mix(u, o, j), mix(a[0] - (j ? 0.16 : 0), a[1], i)], 1, 1, { stoff: w });
    fen(W.fuge, [7.52, 6.5], 1.98, 2.86, 0.004); fen(W.glas, [7.485, 6.535], 2.015, 2.825, 0.008); s.box(W.fuge, X + 0.006, 2.42, 7.2, 0.012, 0.82, 0.02);
    // Türgriff, Zierleiste, Trittstufen, Blinker, Regenrinne, Seitenleuchte
    s.box(W.schwarz, X + 0.015, 1.78, 6.56, 0.03, 0.055, 0.2, 0.012).box(W.fuge, X + 0.006, 1.78, 6.56, 0.01, 0.1, 0.26, 0.004);
    for (const y of [0.5, 0.82]) { s.box(W.kunst, 1.2, y, 7.62, 0.14, 0.05, 0.28, 0.01); } s.box(W.fuge, 1.245, 0.66, 7.62, 0.05, 0.24, 0.27, 0.01); s.box(W.gelb, 1.275, 1.52, 7.72, 0.014, 0.05, 0.12, 0.005); s.haut((i, j) => [form(2.93)[1] + 0.022 * (j ? 1 : 0.4), 2.9 + 0.035 * j, mix(7.45, 6.45, i)], 1, 1, { stoff: W.kunst });
    // Kotflügel innen mit Lippe
    s.haut((i, j) => { const a = PI * mix(-0.06, 1.06, i / 20), R = [0.7, 0.64, 0.62][j]; return [[1.27, 1.288, 0.72][j], 0.52 + Math.max(-0.2, Math.sin(a)) * R, VA + Math.cos(a) * R]; }, 20, 2, { stoff: W.kunst, knick: 50, um: true });
    // Haltegriffe hinter der Tür
    s.draht(W.kunst, [[1.28, 1.25, 6.33], [1.335, 1.32, 6.33], [1.335, 2.7, 6.33], [1.275, 2.78, 6.33]], 0.034, 7);
    // Spiegel: zwei Arme, Gehäuse mit Haupt- und Weitwinkelglas, Rampenspiegel
    s.draht(W.kunst, [[1.2, 2.86, 7.62], [1.44, 2.83, 7.82], [1.46, 2.7, 7.83]], 0.05, 6).draht(W.kunst, [[1.24, 2.02, 7.72], [1.44, 2.05, 7.84], [1.46, 2.2, 7.84]], 0.05, 6); s.box(L, 1.5, 2.55, 7.86, 0.25, 0.46, 0.15, 0.055, 0, 0.3).box(W.schwarz, 1.5, 2.17, 7.86, 0.24, 0.27, 0.14, 0.05, 0, 0.3); s.box(W.chrom, 1.478, 2.55, 7.785, 0.2, 0.4, 0.012, 0.004, 0, 0.3).box(W.chrom, 1.478, 2.17, 7.785, 0.19, 0.21, 0.012, 0.004, 0, 0.3);
    // Scheinwerfer in der Stoßfängerecke, darunter Nebellicht und Einstieg
    auflage(s, W.schwarz, 0.8, 1.9, (u) => 0.72 + 0.05 * klemme(u - 1), (u) => 1.03 + 0.05 * klemme(u - 0.9), 0.012, { n: 14 }); auflage(s, [W.voll[0], 0.05, 0.1, ART.glas], 0.84, 1.8, (u) => 0.755 + 0.05 * klemme(u - 1), (u) => 1.0 + 0.05 * klemme(u - 0.9), 0.028, { n: 14, feld: 'scheinwerfer', rand: false });
    auflage(s, W.kunst, 0.78, 1.5, 0.42, 0.6, 0.012, { n: 8 }); auflage(s, W.licht, 0.88, 1.08, 0.475, 0.55, 0.026, { n: 3 });
    // Wischer, Dachleuchte, Horn
    s.strebe(W.schwarz, [0.08, 1.985, 8.2], [0.78, 2.16, 8.1], 0.022, 0); s.strebe(W.schwarz, [0.35, 1.97, 8.17], [0.42, 2.09, 8.17], 0.03, 0); s.box(W.gelb, 0.86, 3.41, 7.56, 0.15, 0.05, 0.08, 0.02, 0.5);
    // Luftleitbleche hinter dem Haus und Seitenverkleidung bis zur Antriebsachse
    s.haut((i, j) => [mix(1.262, 1.235, j), [1.02, 1.05, 3.5, 3.72][i], mix(HINTEN + 0.02, 5.52, j) - (i === 3 ? 0.05 : 0)], 3, 1, { stoff: L, um: true }); s.haut((i, j) => [mix(1.245, 1.215, j), [1.02, 1.05, 3.5, 3.72][i], mix(HINTEN + 0.02, 5.52, j)], 3, 1, { stoff: W.kunst }); s.box(W.schwarz, 1.236, 2.3, 5.5, 0.02, 2.5, 0.05, 0.008);
    s.haut((i, j) => [[1.2, 1.255, 1.262, 1.262, 1.25, 1.16][j], [0.34, 0.37, 0.5, 0.88, 1.0, 1.03][j], mix(6.2, 3.96, i)], 1, 5, { stoff: (i, j) => (j < 2 ? W.kunst : L), knick: 40 }); for (const z of [5.45, 4.7]) s.box(W.fuge, 1.264, 0.68, z, 0.006, 0.6, 0.014); s.box(W.kunst, 1.27, 0.95, 5.05, 0.02, 0.03, 0.5, 0.008);
  });
  s.box(W.kunst, 0, 0.72, 5.0, 2.3, 0.56, 2.1); // dunkler Kern zwischen Tank und Batterien
  // Scheibe über die Mitte, Sonnenblende
  auflage(s, ['#1c2224', 0.12, 0, ART.glas], -1.42, 1.42, (u) => 2.9 - 0.02 * u, (u) => 3.13 - 0.03 * u, (0.17), { n: 26, k: 2 });
  // Kühlergrill: Mulde, Lamellen, Einfassung, Marke, unterer Einlass
  const gb = (u) => 1.1 + 0.02 * u * u, gt = 1.8; auflage(s, W.fuge, -0.93, 0.93, gb, gt, 0.004, { n: 20, rand: false });
  for (let i = 0; i < 7; i++) { const y = 1.115 + i * 0.097; auflage(s, W.schwarz, -0.95, 0.95, y, y + 0.06, 0.04, { n: 20 }); auflage(s, W.stahl, -0.93, 0.93, y + 0.052, y + 0.06, 0.047, { n: 20 }); } for (const u of [-0.6, 0, 0.6]) auflage(s, W.kunst, u - 0.012, u + 0.012, 1.11, 1.79, 0.03, { n: 1 }); auflage(s, W.kunst, -0.97, 0.97, 1.79, 1.95, 0.03, { n: 20 });
  auflage(s, W.voll, -0.42, 0.42, 1.815, 1.92, 0.036, { n: 8, rand: false, feld: 'marke' });
  auflage(s, W.fuge, -0.72, 0.72, 0.42, 0.66, 0.006, { n: 14, rand: false }); for (let i = 0; i < 3; i++) auflage(s, W.kunst, -0.71, 0.71, 0.44 + i * 0.075, 0.48 + i * 0.075, 0.024, { n: 14 }); s.feld('kennzeichen').flaeche(W.voll, [-0.26, 0.7, BUG + 0.02], [0.26, 0.7, BUG + 0.02], [0.26, 0.81, BUG + 0.02], [-0.26, 0.81, BUG + 0.02]).feld();
  // Dachspoiler
  s.haut((i, j) => { const t = i / 8, x = (j / 10 * 2 - 1), z = mix(7.3, 5.86, t), y = 3.72 + 0.34 * Math.sin(t * PI * 0.46), a = Math.abs(x); return [x * mix(0.72, 1.06, t), y - 0.12 * a ** 4 - (a === 1 ? 0.24 : 0), z - 0.0 * a]; }, 8, 10, { stoff: W.lack, knick: 45, um: true });
  s.draht(['#7b241c', 0.5, 0, 0], [[-0.25, 1.7, 5.98], [-0.3, 1.25, 5.7], [-0.25, 1.6, 5.38]], 0.035, 7).draht(['#26394f', 0.5, 0, 0], [[0.25, 1.7, 5.98], [0.3, 1.2, 5.7], [0.25, 1.6, 5.38]], 0.035, 7).draht(W.schwarz, [[0, 1.7, 5.98], [0, 1.1, 5.68], [0, 1.6, 5.38]], 0.04, 7);
}

/* ---------- Auflieger ---------- */
const ACHSEN = [-3.55, -4.86, -6.17];
function auflieger(s) { // Fahrwerk
  s.spiegel(() => {
    s.box(W.rahmen, 0.5, 0.9, -1.7, 0.16, 0.36, 12.4, 0.01); s.box(W.rahmen, 0.5, 0.74, -1.7, 0.24, 0.025, 12.4);
    for (const z of ACHSEN) s.haut((i, j) => { const a = PI * mix(0.1, 0.9, i / 12); return [mix(0.82, 1.24, j), 0.5 + Math.sin(a) * 0.6, z + Math.cos(a) * 0.6]; }, 12, 1, { stoff: W.kunst, um: true });
    for (const y of [0.5, 0.84]) s.box(W.alu, 1.225, y, -0.55, 0.035, 0.12, 4.6, 0.012); for (const z of [-2.6, -0.9, 0.9, 1.6]) s.box(W.rahmen, 1.18, 0.75, z, 0.05, 0.66, 0.08);
    s.box(W.stahl, 0.66, 0.72, 2.35, 0.13, 0.95, 0.13, 0.01).box(W.rahmen, 0.66, 0.24, 2.35, 0.26, 0.04, 0.26, 0.01).strebe(W.rahmen, [0.66, 0.95, 2.35], [0.66, 0.6, 1.8], 0.05);
    s.box(W.rahmen, 0.42, 0.62, -8.05, 0.08, 0.6, 0.1); s.box(['#d9d6cc', 0.5, 0, ART.stahl], 0.6, 0.5, -8.18, 1.2, 0.13, 0.08, 0.02); s.box(W.kunst, 0.85, 0.92, -8.19, 0.62, 0.2, 0.08, 0.02); s.feld('ruecklicht').flaeche(W.voll, [1.12, 0.84, -8.235], [0.6, 0.84, -8.235], [0.6, 0.99, -8.235], [1.12, 0.99, -8.235]).feld();
    s.haut((i, j) => [mix(0.75, 1.24, j), mix(1.0, 0.22, i), ACHSEN[2] - 0.68], 1, 1, { stoff: W.gummi, um: true }); for (const z of [-1.8, 0.4, 2.5, -7.4]) s.box(W.gelb, 1.262, 1.03, z, 0.02, 0.04, 0.11, 0.008);
  });
  for (let i = 0; i < 24; i++) s.box(W.rahmen, 0, 1.03, 4.9 - i * 0.56, 2.44, 0.09, 0.06); s.box(W.rahmen, 0, 0.98, 4.3, 1.6, 0.06, 1.8); s.box(W.rahmen, 0, 0.5, 2.35, 1.3, 0.05, 0.05);
  s.box(W.kunst, 0.0, 0.78, 0.3, 1.5, 0.34, 0.6, 0.03); s.feld('kennzeichen').flaeche(W.voll, [0.26, 0.6, -8.23], [-0.26, 0.6, -8.23], [-0.26, 0.71, -8.23], [0.26, 0.71, -8.23]).feld();
}
function koffer(s) { // Aufbau, eigenes Netz, damit er durchsichtig werden kann
  const { vorn: V, hinten: H, unten: U, oben: O, b } = KOFFER, X = b / 2, r = 0.05;
  for (const k of [-1, 1]) {
    s.feld(k < 0 ? 'kofferR' : 'kofferL'); const x = k * (X - 0.012), a = H + 0.06, e = V - 0.06, n = 20; // Wandtafeln mit leichter Bauchung zwischen den Stößen
    s.haut((i, j) => { const t = i / n, f = (t * 10) % 1; return [x + k * 0.004 * Math.sin(PI * (i % 2 ? 0.5 : 0)) * (j % 2), mix(U + 0.12, O - 0.07, j / 2), mix(a, e, t)]; }, n, 2, { stoff: W.plane, um: k > 0, knick: 40, feld: k < 0 ? 'kofferR' : 'kofferL', uv: (i, j) => [k < 0 ? i / n : 1 - i / n, j / 2] }); s.feld();
    s.box(W.alu, k * (X - 0.02), U + 0.06, (V + H) / 2, 0.05, 0.13, KL - 0.04, 0.008); s.box(W.alu, k * (X - 0.02), O - 0.035, (V + H) / 2, 0.05, 0.075, KL - 0.04, 0.012);
    for (const z of [V - 0.03, H + 0.03]) s.box(W.alu, k * (X - 0.02), (U + O) / 2, z, 0.05, O - U, 0.07, 0.014); for (let i = 1; i < 11; i++) s.box(['#c9c7c1', 0.5, 0, 0], k * (X - 0.009), (U + O) / 2 + 0.02, mix(a, e, i / 11), 0.006, O - U - 0.2, 0.012);
    for (let i = 0; i < 40; i++) s.box(i % 3 === 2 ? ['#d8d4c8', 0.3, 0] : i % 3 ? ['#d8d4c8', 0.3, 0] : ['#8f1d17', 0.3, 0], k * (X + 0.006), U + 0.06, mix(a, e, (i + 0.5) / 40), 0.003, 0.05, 0.3);
  }
  s.haut((i, j) => { const t = j / 6 * 2 - 1; return [t * (X - 0.02), O + 0.012 - 0.025 * t * t, mix(H, V, i / 24)]; }, 24, 6, { stoff: ['#d3d2cc', 0.6, 0, ART.beton], um: false, knick: 60 }); for (let i = 1; i < 12; i++) s.box(W.zink, 0, O + 0.008, mix(H, V, i / 12), b - 0.12, 0.012, 0.04);
  s.box(W.plane, 0, (U + O) / 2, V - 0.02, b - 0.08, O - U - 0.05, 0.03, 0.01); s.box(W.kunst, 0, 3.3, V + 0.02, 1.4, 0.7, 0.1, 0.03);
  // Hecktüren mit Drehstangen, Scharnieren und Griffen
  for (const k of [-1, 1]) { s.box(W.plane, k * 0.615, (U + O) / 2 + 0.03, H + 0.02, 1.2, O - U - 0.2, 0.04, 0.01); for (const x of [0.32, 0.86]) { s.strebe(W.zink, [k * x, U + 0.06, H - 0.02], [k * x, O - 0.05, H - 0.02], 0.032, 8); for (const y of [U + 0.1, 2.2, O - 0.12]) s.box(W.zink, k * x, y, H - 0.012, 0.1, 0.07, 0.04, 0.008); s.box(W.zink, k * (x - 0.13), 1.75, H - 0.03, 0.3, 0.035, 0.025, 0.008); } for (const y of [1.45, 2.1, 2.9, 3.6]) s.box(W.zink, k * 1.2, y, H - 0.005, 0.12, 0.05, 0.03, 0.006); }
  s.box(W.alu, 0, O - 0.05, H + 0.01, b - 0.06, 0.1, 0.06, 0.012).box(W.alu, 0, U + 0.05, H + 0.01, b - 0.06, 0.1, 0.06, 0.012); s.feld('hecktuer').flaeche(W.voll, [0.95, 2.9, H - 0.004], [0.55, 2.9, H - 0.004], [0.55, 3.3, H - 0.004], [0.95, 3.3, H - 0.004]).feld();
}
// Räder: [x, z, Seite, Art]
const RAEDER = [...[-1, 1].flatMap((k) => [[k * 1.04, VA, k, 0], [k * 1.08, 3.05, k, 1], ...ACHSEN.map((z) => [k * 1.02, z, k, 2])])];
/* Sattelzug. Rückgabe Group mit .koffer (Netz), .fahre(strecke) und .durchsicht(0..1) */
export function sattelzug(B, { glas = true } = {}) { // glas: der Koffer kann durchsichtig werden (Kapitel 2)
  const g = new Group(), s = new Satz(17), k = new Satz(23), M = new Matrix4(), D = new Matrix4(), uGlas = { value: 0 };
  s.box(W.rahmen, 0, 0.78, 4.6, 0.85, 0.26, 5.4, 0.01); s.box(W.rahmen, 0, 1.0, 3.6, 1.0, 0.1, 1.1, 0.02); kabine(s); auflieger(s); koffer(k);
  s.spiegel(() => { s.haut((i, j) => { const a = PI * mix(0.04, 0.96, i / 14); return [mix(0.62, 1.27, j), 0.52 + Math.sin(a) * 0.63, 3.05 + Math.cos(a) * 0.63]; }, 14, 1, { stoff: W.kunst, um: true }); });
  const mat = !glas ? B.lack : B.stoff({ transparent: true, uniforms: { uGlas }, kopf: 'uniform float uGlas;', schluss: '{ float ra=pow(1.-abs(dot(normalize(vNormal),normalize(vViewPosition))),2.); gl_FragColor.a=mix(1.,.10+.45*ra,uGlas); }' }), dach = B.netz(k.fertig(), mat); dach.renderOrder = 3;
  g.add(B.netz(s.fertig()), dach); g.koffer = dach; const geos = [rad(false), rad(true), rad(false, W.stahl)], scharen = geos.map((geo, a) => { const o = B.schar(geo, RAEDER.filter((r) => r[3] === a).length); g.add(o); return o; });
  g.fahre = (weg) => { const n = [0, 0, 0]; for (const [x, z, k, a] of RAEDER) { M.makeRotationX(weg / 0.52); if (k < 0) M.premultiply(D.makeRotationY(PI)), M.multiply(D.makeRotationX(-2 * weg / 0.52)); M.setPosition(x, 0.52, z); scharen[a].setMatrixAt(n[a]++, M); } for (const o of scharen) o.instanceMatrix.needsUpdate = true; };
  g.fahre(0); g.durchsicht = (t) => { uGlas.value = t; dach.castShadow = t < 0.5; }; return g;
}

/* ---------- Laderaum von innen ----------
   Heckkante bei z = 0, Boden y = 0, Stirnwand bei z = 13,2. Rückgabe Group mit .stirn (0 = da, 1 = offen). */
export const RAUM = { b: 2.48, h: 2.68, l: 13.2 };
schild('siebdruck', 64, 64, (k, b, h) => { k.fillStyle = '#fff'; k.fillRect(-4, -4, b + 8, h + 8); });
let raumGeo = null, stirnGeo = null;
export function laderaum(B) {
  if (!raumGeo) {
    const s = new Satz(77), { b, h, l } = RAUM, X = b / 2, WAND = ['#8d8a84', 0.42, 0.45, ART.alu], ALU = ['#b9bbb9', 0.32, 0.8, ART.alu], BODEN = ['#2c2723', 0.34, 0, ART.siebdruck], DUNKEL = ['#22211f', 0.7, 0, 0], DACH = ['#bdb8ae', 0.55, 0.1, ART.alu], ROST = ['#565350', 0.45, 0.7, ART.alu];
    // Boden: drei Bahnen Siebdruck, Mittelschiene, zwei Aluleisten
    for (const k of [-1, 1]) { for (let i = 0; i < 6; i++) { s.box(BODEN, k * 0.39, -0.02, 1.1 + i * 2.2, 0.62, 0.04, 2.192, 0.003); s.box(BODEN, k * 0.985, -0.02, 1.1 + i * 2.2 + (k > 0 ? 0 : 0.0), 0.5, 0.04, 2.192, 0.003); } s.box(ALU, k * 0.717, -0.012, l / 2, 0.022, 0.032, l, 0.004); s.box(DUNKEL, k * 0.702, -0.016, l / 2, 0.012, 0.03, l); s.box(DUNKEL, k * 0.732, -0.016, l / 2, 0.012, 0.03, l); }
    s.box(DUNKEL, 0, -0.035, l / 2, 0.16, 0.03, l); for (const k of [-1, 1]) s.box(ALU, k * 0.066, -0.012, l / 2, 0.022, 0.03, l, 0.004); for (let i = 0; i < 160; i++) s.box(ROST, 0, -0.016, 0.06 + i * l / 160, 0.1, 0.012, 0.045, 0.004);
    s.box(ALU, 0, -0.03, 0.02, b, 0.075, 0.09, 0.01); for (let i = 0; i < 46; i++) s.box(ROST, -X + 0.03 + i * (b - 0.06) / 45, 0.0085, 0.02, 0.018, 0.005, 0.07);
    for (const k of [-1, 1]) {
      const x = k * X, nach = -k, tafel = (z0, z1) => { const n = 6; s.haut((i, j) => { const t = i / n; return [x + nach * 0.004 * Math.sin(t * PI) * Math.sin(j / 4 * PI), 0.0 + j / 4 * h, mix(z0, z1, t)]; }, n, 4, { stoff: WAND, um: k < 0, knick: 60 }); };
      for (let i = 0; i < 11; i++) { tafel(i * 1.2 + 0.004, i * 1.2 + 1.196); s.box(['#8b8983', 0.4, 0.6, ART.alu], x + nach * 0.004, h / 2, i * 1.2, 0.01, h, 0.035, 0.003); for (let j = 0; j < 16; j++) s.rolle(ALU, x + nach * 0.01, 0.12 + j * 0.16, i * 1.2 - 0.008, 0.006, 0.006, 'x', 6); }
      // Scheuerleiste, Ankerschiene mit Schlitzen, zwei Holmleisten
      s.box(ALU, x + nach * 0.018, 0.13, l / 2, 0.034, 0.26, l, 0.008); s.box(DUNKEL, x + nach * 0.012, 0.012, l / 2, 0.05, 0.024, l);
      s.box(DUNKEL, x + nach * 0.006, 0.62, l / 2, 0.012, 0.15, l); for (const y of [0.555, 0.685]) s.box(ALU, x + nach * 0.014, y, l / 2, 0.028, 0.034, l, 0.006); for (let i = 0; i < 176; i++) s.box(ALU, x + nach * 0.012, 0.62, 0.05 + i * l / 176, 0.022, 0.1, 0.026, 0.004);
      for (const y of [1.36, 1.98]) { s.box(ALU, x + nach * 0.011, y, l / 2, 0.022, 0.15, l, 0.007); for (const e of [-0.05, 0.05]) s.box(['#85857f', 0.4, 0.7, ART.alu], x + nach * 0.0235, y + e, l / 2, 0.004, 0.012, l); }
      s.haut((i, j) => [x + nach * [0, 0.1, 0.13][i], h - [0.16, 0.12, 0.0][i], j * l], 2, 1, { stoff: ALU, um: k > 0, knick: 10 });
      // Heckrahmen: Säule, Dichtung, Scharniere, aufgeschlagene Tür dahinter
      s.box(ALU, x - k * 0.012, h / 2, -0.02, 0.075, h, 0.16, 0.012); s.box(DUNKEL, x + nach * 0.056, h / 2, -0.05, 0.022, h, 0.03, 0.008); s.box(DUNKEL, x + nach * 0.03, h / 2, 0.085, 0.05, h, 0.018, 0.005); for (const y of [0.3, 1.0, 1.75, 2.4]) { s.rolle(ROST, x + nach * 0.03, y, -0.115, 0.022, 0.16, 'y', 12); s.box(ROST, x + nach * 0.03, y, -0.09, 0.07, 0.05, 0.03, 0.006); }
      s.box(WAND, x + k * 0.05, h / 2, -0.75, 0.04, h - 0.04, 1.2, 0.008); s.strebe(ROST, [x + nach * 0.012, 0.03, -0.85], [x + nach * 0.012, h, -0.85], 0.034, 10); s.strebe(ROST, [x + nach * 0.012, 0.03, -0.4], [x + nach * 0.012, h, -0.4], 0.034, 10);
      s.strebe(ROST, [x + nach * 0.03, h - 0.34, 0.12], [x + nach * 0.24, h - 0.09, 0.05], 0.03, 8).rolle(DUNKEL, x + nach * 0.24, h - 0.09, 0.05, 0.03, 0.12, 'x', 10);
    }
    // Dach mit Spriegeln
    s.haut((i, j) => [mix(-X, X, j), h, mix(0, l, i / 11)], 11, 1, { stoff: DACH, um: true }); for (let i = 1; i < 22; i++) s.box(ALU, 0, h - 0.02, i * 0.6, b - 0.2, 0.04, 0.05, 0.008); s.box(ALU, 0, h - 0.075, -0.01, b, 0.16, 0.14, 0.012); s.box(DUNKEL, 0, h - 0.162, -0.04, b - 0.08, 0.02, 0.04, 0.006); for (const x of [-0.8, 0.8]) s.box(ROST, x, h - 0.17, 0.05, 0.09, 0.05, 0.08, 0.01);
    raumGeo = s.fertig(); const t = new Satz(5); t.box(WAND, 0, h / 2, l, b, h, 0.02); for (let i = 0; i < 7; i++) t.box(ALU, -X + 0.2 + i * 0.345, h / 2, l - 0.02, 0.05, h, 0.03, 0.006); stirnGeo = t.fertig();
  }
  const g = new Group(), a = B.netz(raumGeo), c = B.netz(stirnGeo, B.lack, { wirft: false }); g.add(a, c); g.raum = a; g.stirn = c; return g;
}
// Ladebordwand: Plattform 2,45 x 1,9 m, Oberkante y = 0, Gelenk bei z = 0, reicht nach −z
export function ladebord(B) {
  const s = new Satz(12), A = ['#a9acab', 0.42, 0.75, ART.alu], S = ['#4b4f51', 0.55, 0.3, ART.stahl]; s.box(A, 0, -0.035, -1.35, 2.45, 0.07, 2.6, 0.006); for (let i = 0; i < 36; i++) s.box(A, 0, 0.003, -0.1 - i * 0.072, 2.4, 0.008, 0.02, 0.003);
  s.flaeche(A, [-1.225, -0.07, -2.8], [-1.225, 0, -2.65], [1.225, 0, -2.65], [1.225, -0.07, -2.8]); for (const k of [-1, 1]) { s.box(S, k * 1.0, -0.1, -0.6, 0.1, 0.07, 1.2, 0.01); s.box(['#c8a02a', 0.5, 0, ART.stahl], k * 1.19, 0.004, -2.5, 0.05, 0.012, 0.24, 0.002); s.box(['#8f1d17', 0.3, 0], k * 1.236, -0.035, -1.5, 0.004, 0.05, 0.3); } return B.netz(s.fertig());
}

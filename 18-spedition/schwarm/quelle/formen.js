// Baut die Zielformen des Schwarms. Jede Form ist eine Liste von Containern: Ort, Drehung, Maß, Farbe.
import { Vector3, Matrix4, Quaternion, Color } from 'three';

const ROT = ['#d8402a', '#cc3a24', '#e0452b', '#bd3320', '#d23c26', '#c63622', '#e34d33', '#b22e1c'];
const WEISS = ['#f3f1ec', '#e9e7e1', '#ffffff'];
const PAPPE = ['#c79a63', '#bd8f58', '#d2a772'];
const SCHWARZ = ['#1d1d1f', '#242427'];
const GLAS = ['#15181c'];
const STAHL = ['#9b9a96', '#8b8a87'];
const LICHT = ['#fffdf4'];

const GLATT = new Set([GLAS, SCHWARZ, LICHT, PAPPE, STAHL]);

const zufall = (saat) => () => {
  saat = (saat + 0x6d2b79f5) | 0;
  let t = Math.imul(saat ^ (saat >>> 15), 1 | saat);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const X = new Vector3(), Y = new Vector3(), Z = new Vector3(), M = new Matrix4();
const v = (x, y, z) => new Vector3(x, y, z);

class Bau {
  constructor(saat) { this.teile = []; this.r = zufall(saat); }

  teil(p, q, s, farben, frei = 0) {
    this.teile.push({ p, q, s, f: farben[Math.floor(this.r() * farben.length)], frei, glatt: GLATT.has(farben) ? 1 : 0 });
  }

  // Fläche f(u,v) mit Containern belegen; die lange Seite folgt immer der längeren Kante.
  flaeche(f, nu, nv, dicke, farben, { luft = 0.955, weg = null, versatz = 0 } = {}) {
    const e = 1e-3;
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
      const u = (i + 0.5) / nu, w = (j + 0.5) / nv;
      if (weg && weg(u, w)) continue;
      const p = f(u, w);
      const du = f(u + e, w).sub(f(u - e, w)).multiplyScalar(1 / (2 * e * nu));
      const dv = f(u, w + e).sub(f(u, w - e)).multiplyScalar(1 / (2 * e * nv));
      let lu = du.length(), lv = dv.length();
      if (lu < 1e-4 || lv < 1e-4) continue;
      if (lv > lu) { X.copy(dv); Y.copy(du).negate(); [lu, lv] = [lv, lu]; } else { X.copy(du); Y.copy(dv); }
      X.normalize(); Z.crossVectors(X, Y).normalize(); Y.crossVectors(Z, X);
      const q = new Quaternion().setFromRotationMatrix(M.makeBasis(X, Y, Z));
      if (versatz) p.addScaledVector(Z, (this.r() - 0.5) * versatz);
      this.teil(p, q, v(lu * luft, lv * luft, dicke), farben);
    }
  }

  tafel(o, a, b, nu, nv, dicke, farben, opt) {
    this.flaeche((u, w) => o.clone().addScaledVector(a, u).addScaledVector(b, w), nu, nv, dicke, farben, opt);
  }

  // Quader aus Containern, m = Mitte, g = Größe, n = Teilung je Achse
  quader(m, g, n, dicke, farben, seiten = 'xXyYzZ', opt) {
    const a = m.clone().addScaledVector(g, -0.5);
    const gx = v(g.x, 0, 0), gy = v(0, g.y, 0), gz = v(0, 0, g.z);
    if (seiten.includes('z')) this.tafel(a.clone(), gx, gy, n[0], n[1], dicke, farben, opt);
    if (seiten.includes('Z')) this.tafel(a.clone().add(gz), gx, gy, n[0], n[1], dicke, farben, opt);
    if (seiten.includes('y')) this.tafel(a.clone(), gx, gz, n[0], n[2], dicke, farben, opt);
    if (seiten.includes('Y')) this.tafel(a.clone().add(gy), gx, gz, n[0], n[2], dicke, farben, opt);
    if (seiten.includes('x')) this.tafel(a.clone(), gz, gy, n[2], n[1], dicke, farben, opt);
    if (seiten.includes('X')) this.tafel(a.clone().add(gx), gz, gy, n[2], n[1], dicke, farben, opt);
  }

  klotz(m, g, farben, drehung) {
    this.teil(m, drehung ? drehung.clone() : new Quaternion(), g, farben);
  }

  // Rad mit Achse in z
  rad(m, radius, breite, d) {
    const n = Math.round(16 * d);
    this.flaeche((u, w) => v(m.x + Math.cos(u * 6.2832) * radius, m.y + Math.sin(u * 6.2832) * radius, m.z + (w - 0.5) * breite), n, 1, 0.12, ['#a8321f', '#9c2d1c']);
    for (const z of [-breite / 2, breite / 2]) {
      this.flaeche((u, w) => v(m.x + Math.cos(u * 6.2832) * radius * (0.45 + 0.42 * w), m.y + Math.sin(u * 6.2832) * radius * (0.45 + 0.42 * w), m.z + z * 0.96), Math.round(10 * d), 1, 0.06, ROT);
      this.klotz(v(m.x, m.y, m.z + z), v(radius * 0.62, radius * 0.62, 0.05), STAHL, new Quaternion().setFromAxisAngle(v(0, 0, 1), Math.PI / 4));
    }
  }
}

const freieDrehung = (r) => new Quaternion(r() - 0.5, r() - 0.5, r() - 0.5, r() - 0.5).normalize();

// Panel 1: brechende Welle
export function welle(n) {
  const b = new Bau(11), r = b.r;
  for (let i = 0; i < n; i++) {
    const lose = r() < 0.13;
    const t = Math.pow(r(), 0.82);
    const w = r();
    let x, y, richtung;
    if (t < 0.4) {
      const k = t / 0.4;
      x = -13 + k * 17.5; y = 0.25 + Math.pow(k, 3) * 1.6;
      richtung = Math.atan2(3 * k * k * 1.6, 17.5);
    } else {
      const k = (t - 0.4) / 0.6, a = -1.45 + k * 4.75, rad = 5.1 - k * 1.7;
      x = 4.3 + Math.cos(a) * rad; y = 6.4 + Math.sin(a) * rad * 0.94;
      richtung = a + Math.PI / 2;
    }
    const dick = (r() - 0.5) * (t < 0.4 ? 0.5 : 1.5);
    const streu = lose ? 3.6 : 0.16;
    const p = v(x - Math.sin(richtung) * dick + (r() - 0.5) * streu, Math.max(0.2, y + Math.cos(richtung) * dick + (r() - 0.5) * streu), (w - 0.5) * (t < 0.4 ? 9 : 7.5) + (r() - 0.5) * streu);
    const q = new Quaternion().setFromAxisAngle(v(0, 0, 1), richtung + (r() - 0.5) * 0.35)
      .multiply(new Quaternion().setFromAxisAngle(v(1, 0, 0), (r() - 0.5) * 0.7));
    if (lose) q.slerp(freieDrehung(r), 0.6);
    const g = lose ? 0.55 + r() * 0.35 : 0.8 + r() * 0.25;
    b.teil(p, q, v(g, g * 0.44, g * 0.42), ROT, 1);
  }
  return b.teile;
}

function fahrerhaus(b, d) {
  const k = (n) => Math.max(1, Math.round(n * d));
  // Front leicht geneigt, x zeigt nach hinten
  const vorn = (y) => -8.25 + Math.max(0, y - 1.6) * 0.13;
  b.flaeche((u, w) => v(vorn(0.45 + w * 1.25) + Math.pow(Math.abs(u - 0.5) * 2, 4) * 0.18, 0.45 + w * 1.25, (u - 0.5) * 2.5), k(5), k(5), 0.12, ROT);
  b.flaeche((u, w) => v(vorn(3 + w * 0.55), 3 + w * 0.55, (u - 0.5) * 2.5), k(5), 2, 0.14, ROT);
  b.klotz(v(-8.12, 2.36, 0), v(0.06, 1.16, 2.24), GLAS, new Quaternion().setFromAxisAngle(v(0, 0, 1), -0.13));
  b.flaeche((u, w) => v(-7.95 + u * 2.25, 3.55 + Math.sin(u * 1.5) * 0.5, (w - 0.5) * 2.45), k(5), k(4), 0.12, ROT);
  for (const s of [-1, 1]) {
    b.tafel(v(-8.05, 0.55, s * 1.25), v(2.35, 0, 0), v(0, 1.2, 0), k(5), k(4), 0.1, ROT, { weg: (u, w) => u > 0.34 && u < 0.84 && w < 0.5 });
    b.tafel(v(-7.0, 1.75, s * 1.25), v(1.3, 0, 0), v(0, 1.8, 0), k(3), k(5), 0.1, ROT);
    b.tafel(v(-7.9, 2.85, s * 1.25), v(0.9, 0, 0), v(0, 0.7, 0), 2, 2, 0.1, ROT);
    b.klotz(v(-7.5, 2.3, s * 1.24), v(0.86, 0.98, 0.07), GLAS);
    b.klotz(v(-8.2, 0.92, s * 0.92), v(0.12, 0.22, 0.42), LICHT);
    b.klotz(v(-8.1, 2.3, s * 1.52), v(0.16, 0.72, 0.26), ROT);
  }
  for (let i = 0; i < 4; i++) b.klotz(v(-8.27, 0.86 + i * 0.17, 0), v(0.08, 0.1, 1.2), SCHWARZ);
  b.klotz(v(-8.24, 0.42, 0), v(0.16, 0.24, 2.4), ROT);
  b.quader(v(-5.72, 2.15, 0), v(0.1, 2.9, 2.4), [1, k(5), k(4)], 0.08, ROT, 'X');
}

function fahrgestell(b, d, mitAufbau) {
  for (const s of [-1, 1]) {
    b.tafel(v(-5.6, 1.0, s * 0.55), v(13.8, 0, 0), v(0, 0.22, 0), Math.round(18 * d), 1, 0.14, ROT);
    for (const x of [-6.75, -3.7]) b.rad(v(x, 0.52, s * 1.02), 0.52, 0.36, d);
    for (const x of [3.7, 5.0, 6.3]) b.rad(v(x, 0.5, s * 1.02), 0.5, 0.36, d);
    if (mitAufbau) b.tafel(v(-1.6, 0.5, s * 1.2), v(4.2, 0, 0), v(0, 0.5, 0), Math.round(6 * d), 2, 0.05, ROT);
    b.klotz(v(-5.0, 0.72, s * 0.95), v(1.1, 0.5, 0.5), ROT);
  }
  b.tafel(v(-5.6, 1.24, -1.24), v(13.8, 0, 0), v(0, 0, 2.48), Math.round(16 * d), 3, 0.1, ROT);
}

// Panel 2: Sattelzug, am Heck noch im Anflug
export function lkw(d) {
  const b = new Bau(22), r = b.r, k = (n) => Math.round(n * d);
  fahrerhaus(b, d); fahrgestell(b, d, true);
  const von = -5.35, lang = 13.6, hoch = 2.72;
  const loch = (u) => u > 0.8 && r() < (u - 0.8) * 3.2;
  for (const s of [-1, 1]) b.tafel(v(von, 1.3, s * 1.27), v(lang, 0, 0), v(0, hoch, 0), k(17), k(9), 0.12, ROT, { weg: loch, versatz: 0.12 });
  b.tafel(v(von, 1.3 + hoch, -1.27), v(lang, 0, 0), v(0, 0, 2.54), k(17), k(5), 0.12, ROT, { weg: loch, versatz: 0.12 });
  b.tafel(v(von, 1.3, -1.27), v(0, 0, 2.54), v(0, hoch, 0), k(4), k(8), 0.12, ROT);
  for (let i = 0; i < 190 * d; i++) {
    const t = Math.pow(r(), 1.7), g = 0.34 + r() * 0.4;
    b.teil(v(6.6 + t * 9, 1 + r() * 3.6 + t * (r() - 0.25) * 3.6, (r() - 0.5) * (2.6 + t * 6)), new Quaternion().slerp(freieDrehung(r), Math.min(1, t * 1.6)), v(g, g * 0.44, g * 0.44), ROT, 0.6);
  }
  return b.teile;
}

// Panel 3: vier Ladungsarten übereinander
export function lagen(d) {
  const b = new Bau(33), k = (n) => Math.round(n * d);
  fahrerhaus(b, d); fahrgestell(b, d, false);
  const boden = (y, f = ROT) => b.quader(v(1.45, y, 0), v(13.6, 0.12, 2.5), [k(15), 1, 3], 0.12, f, 'Y');
  // Gefahrgut: Tankcontainer im Rahmen
  const ty = 2.35;
  b.flaeche((u, w) => v(-3.3 + w * 7.4, ty + Math.sin(u * 6.2832) * 0.92, Math.cos(u * 6.2832) * 0.92), k(14), k(9), 0.05, WEISS);
  for (const [x, s] of [[-3.3, -1], [4.1, 1]]) b.flaeche((u, w) => v(x + s * Math.sqrt(Math.max(0, 1 - w * w)) * 0.4, ty + Math.sin(u * 6.2832) * 0.92 * w, Math.cos(u * 6.2832) * 0.92 * w), k(8), 2, 0.05, WEISS);
  for (const x of [-3.75, 4.55]) for (const z of [-1.18, 1.18]) b.klotz(v(x, ty, z), v(0.16, 2.2, 0.16), ROT);
  for (const y of [1.36, 3.42]) for (const z of [-1.18, 1.18]) b.klotz(v(0.4, y, z), v(8.4, 0.14, 0.14), ROT);
  // Kühlgut: drei weiße Kühlcontainer
  boden(4.55);
  for (let i = 0; i < 3; i++) {
    const m = v(-3.1 + i * 4.55, 5.85, 0);
    b.quader(m, v(4.35, 2.4, 2.4), [k(5), k(4), k(3)], 0.07, WEISS, 'xXYzZ');
    b.klotz(v(m.x - 2.2, 5.85, 0), v(0.08, 1.5, 1.9), STAHL);
  }
  // Komplettladung: 33 Europaletten
  boden(7.95);
  for (let i = 0; i < 11; i++) for (let j = 0; j < 3; j++) {
    const x = -4.7 + i * 1.23, z = -0.82 + j * 0.82;
    b.klotz(v(x, 8.12, z), v(1.16, 0.13, 0.78), ['#a87d4a']);
    for (let h = 0; h < (d > 0.8 ? 3 : 2); h++) { const g = 1.65 / (d > 0.8 ? 3 : 2); b.klotz(v(x, 8.2 + g * (h + 0.5), z), v(1.1, g * 0.96, 0.74), PAPPE); }
  }
  // Teilladung: einzelne Stellplätze gebucht
  boden(11.05);
  b.quader(v(1.45, 12.5, 0), v(13.6, 2.6, 2.5), [k(12), k(4), k(3)], 0.1, ROT, 'xXYzZ', { weg: (u, w) => u > 0.36 && u < 0.62 });
  for (let i = 0; i < 3; i++) b.klotz(v(0.15 + i * 1.25, 11.95, 0.4), v(1.1, 1.5, 1.4), PAPPE);
  return b.teile;
}

// Panel 4: Strom zum Horizont
export function strom(n) {
  const b = new Bau(44), r = b.r;
  for (let i = 0; i < n; i++) {
    const t = Math.pow(r(), 1.25), weit = 1 - t;
    const g = 1.25 + r() * 0.5;
    b.teil(v(-22 + t * 120, 0.9 + r() * (1.2 + weit * 6.4) + Math.sin(t * 9) * 0.8, -t * 60 + (r() - 0.5) * (5 + weit * 7)),
      new Quaternion().setFromAxisAngle(v(0, 1, 0), 0.5 + (r() - 0.5) * 0.25).slerp(freieDrehung(r), r() * 0.12), v(g * 1.5, g * 0.66, g * 0.62), ROT, 1);
  }
  return b.teile;
}

// Rumpf: s = 0 Heck … 1 Bug, h = 0 Kiel … 1 Deck
const L = 62, B = 5.6, H = 6.4;
function spant(s, h) {
  const heck = Math.min(1, 0.72 + s * 3), bugStart = 0.7;
  const k = Math.max(0, (s - bugStart) / (1 - bugStart));
  const oben = 1 - Math.pow(k, 2.6), unten = Math.max(0, 1 - Math.pow(k, 1.25) * 1.04);
  const voll = unten + (oben - unten) * Math.pow(h, 1.5);
  return B * heck * voll * Math.pow(Math.min(1, 0.55 + h * 1.6), 0.6);
}
const rumpf = (seite) => (s, h) => v(L / 2 - s * L - Math.pow(h, 1.4) * Math.max(0, s - 0.7) * 9, -1.4 + h * H, seite * spant(s, h));

function schiffsrumpf(b, d) {
  const k = (n) => Math.round(n * d);
  for (const s of [-1, 1]) b.flaeche(rumpf(s), k(42), k(10), 0.34, ROT, { versatz: 0.5 });
  b.flaeche((u, w) => { const z = spant(0.002, w); return v(L / 2, -1.4 + w * H, (u - 0.5) * 2 * z); }, k(6), k(6), 0.3, ROT);
  // Wulstbug
  b.flaeche((u, w) => { const e = Math.sqrt(Math.max(0, 1 - w * w)); return v(-29 - w * 4.6, -0.55 + Math.sin(u * 6.2832) * 1.25 * e, Math.cos(u * 6.2832) * 1.05 * e); }, k(10), k(6), 0.25, ROT);
  // Deck
  b.flaeche((u, w) => { const s = 0.01 + u * 0.95, p = rumpf(1)(s, 1); return v(p.x, H - 1.45, (w - 0.5) * 2 * p.z); }, k(30), k(5), 0.22, ['#c23a24', '#b8351f']);
  // Brückenhaus
  const m = v(15, 0, 0);
  b.quader(v(m.x, 8.6, 0), v(3, 7.4, 9.4), [2, k(6), k(5)], 0.2, WEISS, 'xXzZ');
  b.quader(v(m.x - 0.3, 12.9, 0), v(2.8, 1.5, 12.4), [2, 1, k(6)], 0.2, WEISS, 'xXYyzZ');
  b.klotz(v(m.x - 1.78, 12.95, 0), v(0.1, 0.62, 12), GLAS);
  b.klotz(v(m.x, 15.2, 0), v(0.24, 3.4, 0.24), WEISS); b.klotz(v(m.x, 15.6, 0), v(0.16, 0.16, 3), WEISS);
  b.quader(v(m.x + 4, 9.2, 0), v(2.2, 5.6, 2.6), [2, k(4), 2], 0.2, ROT, 'xXYzZ');
}

// Panel 5: Schiff mit Decksladung
export function schiff(d) {
  const b = new Bau(55), r = b.r;
  schiffsrumpf(b, d);
  for (let i = 0; i < 17; i++) {
    const x = -23.5 + i * 3.05; if (x > 12 && x < 21.5) continue;
    const breit = Math.min(4, Math.floor(spant((L / 2 - x) / L, 1) / 1.28));
    const hoch = Math.max(1, Math.round((x < -17 ? 2 : 4) + (r() - 0.5) * 1.6));
    for (let j = -breit; j < breit; j++) for (let h = 0; h < hoch; h++) {
      if (h < hoch - 1 && j > -breit && j < breit - 1) continue; // innen nicht sichtbar
      b.klotz(v(x, 5.75 + h * 1.28, (j + 0.5) * 1.28), v(2.92, 1.22, 1.22), ROT);
    }
  }
  return b.teile;
}

// Panel 6: Decksladung wird zum Diagramm. werte = 0…1
export function schiffDiagramm(d, werte) {
  const b = new Bau(66);
  schiffsrumpf(b, d);
  const n = werte.length, von = -21, bis = 10.5, schritt = (bis - von) / n;
  for (let i = 0; i < 17; i++) {
    const x = -23.5 + i * 3.05; if (x > 12 && x < 21.5) continue;
    const breit = Math.min(4, Math.floor(spant((L / 2 - x) / L, 1) / 1.28));
    for (let j = -breit; j < breit; j++) b.klotz(v(x, 5.72, (j + 0.5) * 1.28), v(2.92, 1.16, 1.22), ['#c93c26', '#c03822', '#d24029']);
  }
  werte.forEach((w, i) => {
    const h = Math.max(0.5, w * 11), lagen = Math.max(1, Math.round(h / 1.25));
    for (let a = 0; a < lagen; a++) for (const z of [-0.66, 0.66]) b.klotz(v(von + schritt * (i + 0.5), 6.3 + (a + 0.5) * (h / lagen), z), v(2.7, (h / lagen) * 0.95, 1.26), ['#ef5236', '#e84a2f']);
  });
  return b.teile;
}

// Panel 7: Wirbel vom Deck in den Himmel
export function wirbel(n, d) {
  const b = new Bau(77), r = b.r;
  schiffsrumpf(b, d);
  for (let i = 0; i < 17; i++) {
    const x = -23.5 + i * 3.05; if (x > 12 && x < 21.5) continue;
    const breit = Math.min(4, Math.floor(spant((L / 2 - x) / L, 1) / 1.28));
    for (let j = -breit; j < breit; j++) if (r() < 0.75) b.klotz(v(x, 5.72, (j + 0.5) * 1.28), v(2.92, 1.16, 1.22), ROT);
  }
  for (let i = 0; i < n; i++) {
    const t = Math.pow(r(), 0.72), a = t * 9 + r() * 6.2832, rad = (3.2 + Math.pow(t, 1.4) * 15) * (0.25 + r() * 0.85);
    const g = (0.7 + r() * 0.7) * (1 + t * 0.35);
    b.teil(v(2 - t * 14 + Math.sin(t * 4.4) * 7 + Math.cos(a) * rad, 7 + t * 44, Math.sin(a) * rad * 0.8),
      new Quaternion().setFromAxisAngle(v(0, 1, 0), -a).slerp(freieDrehung(r), 0.35), v(g * 1.6, g * 0.68, g * 0.66), ROT, 1);
  }
  return b.teile;
}

// Panel 8: vierstrahliger Frachter, Nase zeigt nach −x, Mitte bei y0
export function flugzeug(d, y0 = 34) {
  const b = new Bau(88), k = (n) => Math.round(n * d), R = 3.1;
  const dicke = (t) => t < 0.16 ? Math.sqrt(1 - Math.pow(1 - t / 0.16, 2)) : t > 0.66 ? Math.max(0.1, 1 - Math.pow((t - 0.66) / 0.34, 1.5) * 0.9) : 1;
  const achse = (t) => t > 0.66 ? Math.pow((t - 0.66) / 0.34, 1.5) * 1.9 : t < 0.16 ? -Math.pow(1 - t / 0.16, 2) * 0.7 : 0;
  b.flaeche((u, t) => { const e = R * dicke(t); return v(-30 + t * 60, y0 + achse(t) + Math.sin(u * 6.2832) * e, Math.cos(u * 6.2832) * e); }, k(20), k(42), 0.24, ROT, { versatz: 0.24 });
  // Cockpit
  for (const s of [-1, 1]) for (let i = 0; i < 2; i++) b.klotz(v(-28.1 + i * 0.95, y0 + 1.15 + i * 0.32, s * (0.62 + i * 0.75)), v(0.9, 0.66, 0.12), GLAS, new Quaternion().setFromAxisAngle(v(0, 1, 0), s * (0.95 - i * 0.35)));
  const fluegel = (wx, wy, wz, spann, tief, spitz, pfeil, hub, dick, nu, nv) => {
    for (const s of [-1, 1]) for (const o of [-1, 1]) b.flaeche((u, w) => {
      const c = tief + (spitz - tief) * w, prof = Math.sin(Math.pow(u, 0.6) * Math.PI) * dick * (1 - w * 0.65);
      return v(wx + w * pfeil + u * c, wy + w * hub + o * prof, s * (wz + w * spann));
    }, nu, nv, 0.2, ROT, { versatz: 0.12 });
  };
  fluegel(-9, y0 - 1.5, 2.4, 27, 12.5, 3.2, 17, 3.6, 0.62, k(6), k(18));
  fluegel(22, y0 + 1.6, 1, 9.5, 5.6, 2.2, 5.2, 0.9, 0.3, k(4), k(7));
  for (const o of [-1, 1]) b.flaeche((u, w) => v(18.5 + w * 7.6 + u * (8.6 - w * 5), y0 + 2 + w * 10, o * Math.sin(u * Math.PI) * 0.36), k(5), k(8), 0.16, ROT);
  for (const s of [-1, 1]) for (const [x, y, z] of [[-6.5, -3.4, 10.5], [-0.4, -2.2, 18.8]]) {
    b.flaeche((u, w) => { const e = 1.42 - Math.pow(w, 2) * 0.5; return v(x + w * 5.2, y0 + y + Math.sin(u * 6.2832) * e, s * z + Math.cos(u * 6.2832) * e); }, k(12), k(4), 0.16, ROT);
    b.flaeche((u, w) => v(x + 0.5, y0 + y + Math.sin(u * 6.2832) * 1.2 * (0.25 + w * 0.7), s * z + Math.cos(u * 6.2832) * 1.2 * (0.25 + w * 0.7)), 10, 1, 0.08, SCHWARZ);
    b.klotz(v(x + 3.8, y0 + y + 1.7, s * z), v(4, 1.2, 0.24), ROT);
  }
  return b.teile;
}

// Panel 9: Stapel mit offenem Anfrage-Container und leerem Fahrerplatz
export const STAPEL = { breite: 5.4, hoehe: 7, tiefe: 3.4, anfrage: v(-2.95, 5.1, 0), fahrer: v(2.95, 5.1, 0) };
export function stapel(d) {
  const b = new Bau(99), k = (n) => Math.round(n * d), T = STAPEL.tiefe;
  const kiste = (m, g, n) => b.quader(m, g, n, 0.12, ROT, 'xXYyzZ');
  kiste(v(-2.95, 0.75, 0), v(5.8, 1.4, T), [k(7), 2, 3]); kiste(v(2.95, 0.75, 0), v(5.8, 1.4, T), [k(7), 2, 3]);
  kiste(v(-2.95, 9.4, 0), v(5.8, 1.4, T), [k(7), 2, 3]); kiste(v(2.95, 9.4, 0), v(5.8, 1.4, T), [k(7), 2, 3]);
  kiste(v(-7.2, 2.3, -0.8), v(2.4, 4.4, T), [3, k(5), 3]); kiste(v(-6.9, 7, -1), v(1.8, 4.6, T), [2, k(5), 3]);
  for (const s of [-1, 1]) {
    const m = v(s * 2.95, 5.1, 0);
    for (const a of [-1, 1]) {
      b.tafel(v(m.x + a * 2.8, 1.55, -T / 2), v(0, 0, T), v(0, 7.1, 0), 3, k(6), 0.12, ROT);
      b.klotz(v(m.x + a * 2.78, 5.1, T / 2), v(0.24, 7.1, 0.24), ROT);
    }
    b.klotz(v(m.x, 5.1, -T / 2 + 0.1), v(5.4, 7, 0.1), s < 0 ? ['#fbfaf7'] : STAHL);
    b.klotz(v(m.x, 1.62, 0), v(5.5, 0.12, T), STAHL);
  }
  // Fahrertüren offen, Fahrersitz
  for (const a of [-1, 1]) b.flaeche((u, w) => v(2.95 + a * (2.8 + u * 0.7), 1.6 + w * 7, T / 2 + u * 2.4), 3, k(6), 0.12, ROT);
  const sx = 2.95, sz = 0.2;
  b.klotz(v(sx, 2.0, sz), v(1.5, 0.3, 1.4), SCHWARZ); b.klotz(v(sx, 2.5, sz), v(0.7, 0.8, 0.7), SCHWARZ);
  b.klotz(v(sx, 3.05, sz), v(1.75, 0.42, 1.6), SCHWARZ);
  b.klotz(v(sx, 4.35, sz - 0.75), v(1.6, 2.4, 0.36), SCHWARZ, new Quaternion().setFromAxisAngle(v(1, 0, 0), -0.12));
  b.klotz(v(sx, 5.9, sz - 0.95), v(0.95, 0.62, 0.3), SCHWARZ);
  for (const a of [-1, 1]) { b.klotz(v(sx + a * 0.86, 4.2, sz - 0.6), v(0.24, 2, 0.5), SCHWARZ); b.klotz(v(sx + a * 1.0, 3.75, sz), v(0.22, 0.18, 1.1), SCHWARZ); }
  return b.teile;
}

// Unterseite Lager: Hochregal mit fünf Ebenen und einem Schubmaststapler
export function regal(d) {
  const b = new Bau(101), r = b.r;
  for (const z of [-2.6, 2.6]) {
    for (let i = 0; i <= 6; i++) for (const t of [-0.6, 0.6]) b.klotz(v(-9 + i * 3, 4.9, z + t), v(0.14, 9.8, 0.14), ['#3c4046']);
    for (let e = 0; e < 5; e++) for (const t of [-0.6, 0.6]) b.klotz(v(0, 0.3 + e * 2, z + t), v(18, 0.16, 0.1), ROT);
    for (let i = 0; i < 6; i++) for (let e = 0; e < 5; e++) for (let k = 0; k < 3; k++) {
      if (r() < 0.12) continue;
      const x = -9 + i * 3 + 0.55 + k * 0.95, y = 0.42 + e * 2, h = 0.8 + r() * 0.6;
      b.klotz(v(x, y + 0.07, z), v(0.86, 0.13, 1.18), ['#a87d4a']);
      const f = r() < 0.55 ? PAPPE : r() < 0.6 ? ROT : WEISS;
      for (let a = 0; a < 2; a++) b.klotz(v(x, y + 0.14 + h * (a + 0.5) / 2, z), v(0.8, h / 2 * 0.96, 1.08), f);
    }
  }
  const x = 3.4;
  b.klotz(v(x + 0.9, 0.75, 0), v(1.5, 1.1, 1.3), ROT); b.klotz(v(x + 1.2, 1.5, 0), v(0.8, 0.5, 1.1), SCHWARZ);
  for (const s of [-1, 1]) { b.klotz(v(x, 3.4, s * 0.42), v(0.16, 6.4, 0.14), SCHWARZ); b.klotz(v(x + 1.45, 1.9, s * 0.58), v(0.08, 1.7, 0.08), SCHWARZ); b.klotz(v(x + 0.35, 1.9, s * 0.58), v(0.08, 1.7, 0.08), SCHWARZ); b.klotz(v(x - 0.6, 4.6, s * 0.3), v(1.2, 0.06, 0.14), STAHL); b.klotz(v(x - 0.5, 0.2, s * 0.55), v(1.5, 0.22, 0.2), ROT); }
  b.klotz(v(x + 0.9, 2.76, 0), v(1.3, 0.08, 1.3), SCHWARZ);
  b.klotz(v(x - 0.65, 4.72, 0), v(0.86, 0.13, 1.18), ['#a87d4a']); b.klotz(v(x - 0.65, 5.3, 0), v(0.8, 1, 1.08), PAPPE);
  return b.teile;
}

// Alle Formen auf gleiche Anzahl bringen und in schnelle Felder packen.
export function packen(formen) {
  const n = Math.max(...formen.map((f) => f.length)), c = new Color(), r = zufall(7);
  return { n, formen: formen.map((teile) => {
    const liste = teile.slice().sort((a, b) => (a.p.x + (r() - 0.5) * 2) - (b.p.x + (r() - 0.5) * 2));
    // Fehlende Container verschwinden im Inneren eines vorhandenen, gleichmäßig verteilt.
    const voll = new Array(n);
    for (let i = 0; i < n; i++) voll[i] = null;
    liste.forEach((t, i) => { voll[Math.floor(i * n / liste.length)] = t; });
    let letzter = liste[0];
    const F = { p: new Float32Array(n * 3), q: new Float32Array(n * 4), s: new Float32Array(n * 3), c: new Float32Array(n * 3), frei: new Float32Array(n), glatt: new Float32Array(n), x: new Float32Array(n) };
    let min = Infinity, max = -Infinity;
    for (const t of liste) { min = Math.min(min, t.p.x); max = Math.max(max, t.p.x); }
    for (let i = 0; i < n; i++) {
      const t = voll[i] || letzter; const da = !!voll[i]; letzter = t;
      F.p.set([t.p.x, t.p.y, t.p.z], i * 3); F.q.set([t.q.x, t.q.y, t.q.z, t.q.w], i * 4);
      F.s.set(da ? [t.s.x, t.s.y, t.s.z] : [0, 0, 0], i * 3);
      c.set(t.f); F.c.set([c.r, c.g, c.b], i * 3); F.frei[i] = t.frei; F.glatt[i] = t.glatt; F.x[i] = (t.p.x - min) / (max - min || 1);
    }
    return F;
  }) };
}

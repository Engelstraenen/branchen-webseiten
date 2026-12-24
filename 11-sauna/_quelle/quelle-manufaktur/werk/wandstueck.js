/*
 * Das Wandstück der KUBUS: Bretter mit Nut und Feder, Ständerwerk, Holzweichfaser, Dampfsperre, Latten.
 * Formen aus site/assets/js/wand3d.js (Stand 23.12.2026) übernommen, damit das Kapitel gleich gebaut ist.
 */
import * as T from '/planer/vendor/three-r188.min.js';
import { BRETT as P, STUECKE, SCHNITTE, FUGE } from '/assets/js/werklagen.js';

const REIHEN = 5, HOCH = P * REIHEN, TIEF = 0.5;
const X0 = -1.002, ZM = 0.751, Z0 = ZM - TIEF / 2, Z1 = ZM + TIEF / 2;
const DICKEN = [0.019, 0.060, 0.0006, 0.015, 0.015];
const LAGE = [0, 0.019, 0.0793, 0.0802, 0.0952];
const klemme = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const zwischen = (a, b, t) => a + (b - a) * t;

function wuerfel(saat) {
  let a = saat >>> 0;
  return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const gitter = (() => { const z = wuerfel(5); return Float32Array.from({ length: 4096 }, z); })();
function rauschen(x, y, z) {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
  const s = (v) => v * v * (3 - 2 * v), fx = s(x - xi), fy = s(y - yi), fz = s(z - zi);
  const w = (i, j, k) => gitter[(Math.imul(xi + i, 73856093) ^ Math.imul(yi + j, 19349663) ^ Math.imul(zi + k, 83492791)) & 4095];
  const e = (k) => zwischen(zwischen(w(0, 0, k), w(1, 0, k), fx), zwischen(w(0, 1, k), w(1, 1, k), fx), fy);
  return zwischen(e(0), e(1), fz) * 2 - 1;
}

/* ---------- Geometrie sammeln: je Material ein Netz ---------- */
class Sammler {
  constructor() { this.teile = {}; }
  /* faerbe(px, py, pz, nx, ny, nz, stirn) liefert [material, u, v, helligkeit] in den Koordinaten vor der Matrix */
  dazu(geo, faerbe, matrix) {
    const g = geo.index ? geo.toNonIndexed() : geo;
    const p = g.attributes.position, n = g.attributes.normal, u = g.attributes.uv;
    const stirnBis = g.groups.length === 2 ? g.groups[0].count : 0;
    const v = new T.Vector3(), w = new T.Vector3();
    for (let i = 0; i < p.count; i++) {
      const [mat, a, b, hell] = faerbe(p.getX(i), p.getY(i), p.getZ(i), n.getX(i), n.getY(i), n.getZ(i), i < stirnBis, u?.getX(i), u?.getY(i));
      const z = (this.teile[mat] ??= { pos: [], nor: [], uv: [], col: [] });
      v.fromBufferAttribute(p, i); w.fromBufferAttribute(n, i);
      if (matrix) { v.applyMatrix4(matrix); w.transformDirection(matrix); }
      z.pos.push(v.x, v.y, v.z); z.nor.push(w.x, w.y, w.z); z.uv.push(a, b); z.col.push(hell, hell, hell);
    }
    if (g !== geo) g.dispose();
    geo.dispose();
  }
}

/* ---------- Hölzer ---------- */
const FASE = 0.0006;
function strang(form, laenge) {
  const g = new T.ExtrudeGeometry(form, { depth: laenge - 2 * FASE, bevelEnabled: true, bevelThickness: FASE, bevelSize: FASE, bevelOffset: -FASE, bevelSegments: 1, steps: 1 });
  g.translate(0, 0, FASE);
  return g;
}
const vieleck = (punkte) => { const f = new T.Shape(); punkte.forEach(([x, y], i) => (i ? f.lineTo(x, y) : f.moveTo(x, y))); f.closePath(); return f; };

/* Profilbrett mit Nut (unten), Feder (oben) und V-Fuge auf der Sichtseite x = 0; gespiegelt für innen */
function profil(d, spiegel) {
  const g = 0.0005, c = d * 0.15, a = d * 0.36, b = d * 0.64, f = 0.0075, s = 0.0004;
  return vieleck([[c, g], [0, c + g], [0, P - c - g], [c, P - g], [a, P - g], [a + s, P + f], [b - s, P + f], [b, P - g], [d, P - g], [d, g],
    [b + s, g], [b + s, g + f + 0.0012], [a - s, g + f + 0.0012], [a - s, g]].map(([x, y]) => [spiegel ? d - x : x, y]));
}

/* Texturbild fichte.webp: 8 Bretter à 129 mm übereinander, 1 m lang */
const holzfarbe = ({ reihe, versatz, breite = P, kern = [0.05, 0], profiliert = false }) => (x, y, z, nx, ny, nz, stirn) => {
  if (stirn) return ['hirn', 0.5 + (x + kern[0]) / 0.26, 0.5 + (y - breite / 2 + kern[1]) / 0.26, 1];
  const quer = Math.abs(ny) > 0.9 ? x : y;
  let hell = 1;
  if (profiliert && Math.abs(nz) > 0.3 && (y < 0.0092 || y > breite - 0.0012)) hell = 0.3;
  else if (profiliert) hell = Math.abs(ny) > 0.9 ? 0.42 : Math.abs(ny) > 0.3 && Math.abs(nz) < 0.3 ? 0.74 : 1;
  return ['fichte', z + versatz, (reihe + 0.03 + klemme(quer / 0.1294) * 0.94) / 8, hell];
};

function kantholz(b, h, laenge) {
  const r = Math.min(b, h) * 0.06;
  return strang(vieleck([[r, 0], [b - r, 0], [b, r], [b, h - r], [b - r, h], [r, h], [0, h - r], [0, r]]), laenge);
}

const REIHE_AUSSEN = [1, 3, 6, 0, 4, 2, 7, 5], REIHE_INNEN = [2, 0, 7, 3, 5];
const versatzAussen = (i) => [0.02, 0.61, 0.33, 0.17, 0.88][i % 5] + Math.floor(i / 5) * 0.37;

/* ---------- Dämmung ---------- */
function daemmblock(b, h, t) {
  const g = new T.BoxGeometry(b, h, t, Math.round(b / 0.0055), Math.round(h / 0.0075), Math.round(t / 0.0075));
  const p = g.attributes.position, r = 0.006, summe = new Map();
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const kx = klemme(x, -b / 2 + r, b / 2 - r), ky = klemme(y, -h / 2 + r, h / 2 - r), kz = klemme(z, -t / 2 + r, t / 2 - r);
    const l = Math.hypot(x - kx, y - ky, z - kz) || 1, k = Math.min(1, r / l);
    x = kx + (x - kx) * k; y = ky + (y - ky) * k; z = kz + (z - kz) * k;
    const s = (f, v) => rauschen(x * f + v, y * f, z * f + v);
    p.setXYZ(i, x + s(26, 0) * 0.0011 + s(95, 9) * 0.0013 + s(210, 4) * 0.0007, y + s(30, 20) * 0.0016 + s(120, 3) * 0.0011, z + s(24, 40) * 0.0026 + s(90, 70) * 0.0016 + s(210, 8) * 0.0008);
  }
  g.computeVertexNormals();
  const n = g.attributes.normal, schluessel = (i) => `${Math.round(p.getX(i) * 4e4)},${Math.round(p.getY(i) * 4e4)},${Math.round(p.getZ(i) * 4e4)}`;
  for (let i = 0; i < p.count; i++) { const k = schluessel(i), s = summe.get(k) ?? [0, 0, 0]; s[0] += n.getX(i); s[1] += n.getY(i); s[2] += n.getZ(i); summe.set(k, s); }
  for (let i = 0; i < p.count; i++) { const s = summe.get(schluessel(i)), l = Math.hypot(...s) || 1; n.setXYZ(i, s[0] / l, s[1] / l, s[2] / l); }
  return g;
}
const faserfarbe = (vx, vy, vz) => (x, y, z, nx, ny, nz) => {
  const ax = Math.abs(nx), ay = Math.abs(ny), az = Math.abs(nz);
  const [u, v] = ax > ay && ax > az ? [z + vz, y + vy] : ay > az ? [z + vz, x + vx] : [x + vx, y + vy];
  return ['faser', u / 0.22, v / 0.22, 1];
};

/* abstehende Fasern an den Schnittkanten */
function flusen(anzahl, bloecke, z) {
  const pos = [], nor = [], uv = [], col = [];
  for (let i = 0; i < anzahl; i++) {
    const [x0, x1, y0, y1, z0, z1] = bloecke[Math.floor(z() * bloecke.length)];
    const seite = z();
    const p = [zwischen(x0, x1, z()), zwischen(y0, y1, z()), zwischen(z0, z1, z())];
    let n;
    if (seite < 0.42) { p[2] = z1; n = [0, 0, 1]; } else if (seite < 0.62) { p[1] = y1; n = [0, 1, 0]; } else if (seite < 0.86) { p[0] = x0; n = [-1, 0, 0]; } else { p[0] = x1; n = [1, 0, 0]; }
    const w = [z() - 0.5, z() - 0.5, z() - 0.5], a = z() * 0.55 + 0.15;
    let d = [w[0] * 2 + n[0] * a, w[1] * 2 + n[1] * a, w[2] * 2 + n[2] * a];
    let l = Math.hypot(...d); d = d.map((v) => v / l);
    const lang = 0.004 + z() * 0.010, breit = 0.00016 + z() * 0.00016, hell = 0.75 + z() * 0.65, kr = [z() - 0.5, z() - 0.5, z() - 0.5];
    const quer = [d[1] * n[2] - d[2] * n[1], d[2] * n[0] - d[0] * n[2], d[0] * n[1] - d[1] * n[0]]; l = Math.hypot(...quer) || 1;
    const c = p.map((v, k) => v - n[k] * 0.0006), punkte = [];
    for (let s = 0; s <= 3; s++) { const t = s / 3; punkte.push(c.map((v, k) => v + d[k] * lang * t + (kr[k] * 0.7 - n[k] * 0.25) * lang * t * t)); }
    const u = z() * 4, v = z() * 4;
    for (let s = 0; s < 3; s++) {
      const b0 = breit * (1 - s * 0.28), b1 = breit * (1 - (s + 1) * 0.28), A = punkte[s], B = punkte[s + 1];
      const e = (q, b) => q.map((x, k) => x + quer[k] / l * b);
      for (const q of [e(A, b0), e(A, -b0), e(B, b1), e(B, b1), e(A, -b0), e(B, -b1)]) { pos.push(...q); nor.push(...n); uv.push(u, v); col.push(hell, hell, hell); }
    }
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setAttribute('color', new T.Float32BufferAttribute(col, 3));
  return g;
}

/* ---------- Folie ---------- */
const PFOSTEN_Z = [Z0 + 0.0225, Z0 + 0.3725];
function folienlage(y, z) {
  const frei = Math.min(...PFOSTEN_Z.map((p) => klemme((Math.abs(z - p) - 0.018) / 0.07)));
  const kante = klemme((z - (Z1 - 0.03)) / 0.034) ** 2, oben = klemme((y - HOCH + 0.03) / 0.036) ** 2;
  return (rauschen(y * 7, z * 9, 3) * 0.0011 + rauschen(y * 19, z * 15, 8) * 0.0003) * frei
    + (rauschen(y * 17, 2, 2) * 0.004) * kante + (rauschen(z * 15, 5, 2) * 0.003) * oben;
}
function folie(y0, y1, z0, z1, dx) {
  const g = new T.PlaneGeometry(z1 - z0, y1 - y0, Math.max(8, Math.round((z1 - z0) / 0.007)), Math.max(4, Math.round((y1 - y0) / 0.007)));
  const p = g.attributes.position, u = g.attributes.uv;
  for (let i = 0; i < p.count; i++) {
    const z = (z0 + z1) / 2 + p.getX(i), y = (y0 + y1) / 2 + p.getY(i);
    p.setXYZ(i, folienlage(y, z) + dx, y, z); u.setXY(i, z * 2, y * 2);
  }
  g.computeVertexNormals();
  return g;
}


/* ---------- Teile ---------- */
/* liefert [{ name, schicht, netze: { material: {pos, nor, uv, col} } }] in Kabinenmaßen, die beiden unteren Außenbretter sind Stücke der Planke */
export function wandteile() {
  const z = wuerfel(21), M = () => new T.Matrix4(), aus = [], reihe = [1, 3, 6, 0, 4], innen = [2, 0, 7, 3, 5];
  const strangL = (form, l, n) => { const g = new T.ExtrudeGeometry(form, { depth: l - 2 * FASE, bevelEnabled: true, bevelThickness: FASE, bevelSize: FASE, bevelOffset: -FASE, bevelSegments: 1, steps: n }); g.translate(0, 0, FASE); return g; };
  const glatt = (form, l, n) => new T.ExtrudeGeometry(form, { depth: l, bevelEnabled: false, steps: n });   // Stücke der Planke ohne Fase, sonst sieht man die Schnitte vorher
  const rein = (name, schicht, s, extra = {}) => aus.push({ name, schicht, netze: s.teile, ...extra });
  const LB = 1.96, ZB = Z1 - LB;
  for (let i = 0; i < REIHEN; i++) {
    const s = new Sammler(), pl = i < 2;
    const f = holzfarbe({ reihe: reihe[i], versatz: [0.02, 0.61, 0.33, 0.17, 0.88][i], kern: [0.03 + z() * 0.05, (z() - 0.5) * 0.06], profiliert: true });
    const g = pl ? (x, y, w, nx, ny, nz, st) => { const e = f(x, y, w, nx, ny, nz, st); return st ? e : ['planke', (SCHNITTE[i] + w) / 5.1, klemme((Math.abs(ny) > 0.9 ? x : y) / P) * 0.96 + 0.02, e[3]]; } : f;
    s.dazu(pl ? glatt(profil(DICKEN[0]), LB, 14) : strangL(profil(DICKEN[0]), LB, 14), g, M().makeTranslation(X0, i * P, ZB));
    rein(pl ? `stueck${i}` : `brett${i}`, 0, s, { stueck: pl ? i : -1 });
  }
  for (let i = 0; i < 4; i++) {          // Fugen: 4 mm Holz, die das Blatt gleich zu Staub macht; schließen bis dahin die Planke
    const s = new Sammler(), l = FUGE + 0.0006, f = holzfarbe({ reihe: 0, versatz: 0, profiliert: true }); s.dazu(glatt(profil(DICKEN[0]), l, 1), (x, y, w, nx, ny, nz, st) => { const e = f(x, y, w, nx, ny, nz, false); return ['planke', (SCHNITTE[i + 1] - FUGE - 0.0003 + w) / 5.1, klemme((Math.abs(ny) > 0.9 ? x : y) / P) * 0.96 + 0.02, e[3]]; }, M()); rein(`fuge${i}`, 0, s, { fuge: i });
  }
  for (let i = 2; i < 5; i++) {          // Türblende, Leiste, Rest: dieselbe Planke, in der Wand kommen sie nicht vor
    const s = new Sammler(), l = STUECKE[i], f = holzfarbe({ reihe: 0, versatz: 0, kern: [0.02 * i - 0.04, 0.03], profiliert: true });
    s.dazu(glatt(profil(DICKEN[0]), l, Math.max(1, Math.round(l / 0.14))), (x, y, w, nx, ny, nz, st) => { const e = f(x, y, w, nx, ny, nz, st); return st ? e : ['planke', (SCHNITTE[i] + w) / 5.1, klemme((Math.abs(ny) > 0.9 ? x : y) / P) * 0.96 + 0.02, e[3]]; }, M());
    rein(`stueck${i}`, 0, s, { stueck: i });
  }
  // Ständerwerk und Holzweichfaser in einer Ebene
  let s = new Sammler(); const xs = X0 + LAGE[1], d = DICKEN[1], schwelle = 0.042, pb = 0.045, kante = (b, h, l) => { const r = Math.min(b, h) * 0.06; return strangL(vieleck([[r, 0], [b - r, 0], [b, r], [b, h - r], [b - r, h], [r, h], [0, h - r], [0, r]]), l, Math.max(2, Math.round(l / 0.05))); };
  s.dazu(kante(d, schwelle, TIEF), holzfarbe({ reihe: 3, versatz: 0.4, breite: schwelle, kern: [0.01, 0.075] }), M().makeTranslation(xs, 0, Z0));
  PFOSTEN_Z.forEach((pz, i) => s.dazu(kante(d, pb, HOCH - schwelle), holzfarbe({ reihe: [5, 2][i], versatz: 0.2 + i * 0.3, breite: pb, kern: [-0.02 + i * 0.05, 0.05] }), M().makeRotationX(-Math.PI / 2).setPosition(xs, schwelle, pz + pb / 2)));
  const bloecke = [];
  for (const [a, b] of [[PFOSTEN_Z[0] + pb / 2, PFOSTEN_Z[1] - pb / 2], [PFOSTEN_Z[1] + pb / 2, Z1]]) {
    const h = HOCH - schwelle, my = schwelle + h / 2 - 0.0015, mz = (a + b) / 2 - 0.001;
    s.dazu(daemmblock(d - 0.002, h, b - a - 0.001), faserfarbe(xs + 1.3, my, mz), M().makeTranslation(xs + d / 2, my, mz));
    bloecke.push([xs + 0.002, xs + d - 0.002, schwelle + 0.004, HOCH - 0.003, a + 0.004, b - 0.002]);
  }
  s.dazu(flusen(900, bloecke, z), (x, y, w, nx, ny, nz, st, u, v) => ['faser', u, v, 1.18]);
  rein('staender', 1, s);
  // Dampfsperre: zwei Bahnen, Stoß mit Alu-Klebeband
  s = new Sammler(); const xf = X0 + LAGE[2], naht = HOCH * 0.6, alu = (n) => (x, y, w, nx, ny, nz, st, u, v) => [n, u, v, 1];
  s.dazu(folie(0.001, naht + 0.02, Z0, Z1 + 0.004, 0), alu('folie'), M().makeTranslation(xf, 0, 0)); s.dazu(folie(naht - 0.02, HOCH + 0.004, Z0, Z1 + 0.004, 0.0005), alu('folie'), M().makeTranslation(xf, 0, 0));
  s.dazu(folie(naht - 0.0375, naht + 0.0375, Z0, Z1 + 0.004, 0.0011), alu('band'), M().makeTranslation(xf, 0, 0)); s.dazu(folie(naht - 0.0375, naht + 0.0375, Z0, Z1 + 0.004, -0.0011), alu('band'), M().makeTranslation(xf, 0, 0));
  rein('dampfsperre', 2, s);
  s = new Sammler();
  PFOSTEN_Z.forEach((pz, i) => {
    s.dazu(kante(DICKEN[3] - 0.0002, 0.04, HOCH), holzfarbe({ reihe: [0, 5][i], versatz: 0.55 + i * 0.2, breite: 0.04, kern: [0.02, 0.06] }), M().makeRotationX(-Math.PI / 2).setPosition(X0 + LAGE[3], 0, pz + 0.02));
    for (const y of [0.09, 0.32, 0.56]) s.dazu(new T.CylinderGeometry(0.0036, 0.0036, 0.0008, 10), () => ['schraube', 0, 0, 1], M().makeRotationZ(Math.PI / 2).setPosition(X0 + LAGE[3] + DICKEN[3] - 0.0001, y, pz));
  });
  rein('latten', 3, s);
  s = new Sammler();
  for (let i = 0; i < REIHEN; i++) s.dazu(strangL(profil(DICKEN[4], true), TIEF, 6), holzfarbe({ reihe: innen[i], versatz: 0.13 + i * 0.41, kern: [0.02 + z() * 0.05, (z() - 0.5) * 0.06], profiliert: true }), M().makeTranslation(X0 + LAGE[4], i * P, Z0));
  rein('innenseite', 4, s);
  return aus;
}

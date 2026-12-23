// Die fünf Geräte, Maße wie in der Zeichnung (GEAR / GZ in site.js): Reformer 240 cm, Cadillac 220 × 205 cm, Wunda Chair 75 × 65 cm,
// Ladder Barrel 150 × 100 cm, Matte 183 × 61 × 1,5 cm. Fußende bzw. Vorderseite liegt bei −x.
// Aufbau abgeglichen mit Produktfotos von Balanced Body (Allegro, Studio Reformer, Trapeze Table, Wunda Chair, Ladder Barrel).
import { BufferAttribute, Matrix4 } from 'three';
import { mergeGeometries, mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { CD, CH, LB, RF } from './masse.js';
import { Path, Shape, platte, quader, ring, rohr, walze } from './formen.js';

const M = (x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => new Matrix4().makeRotationFromEuler({ isEuler: true, _x: rx, _y: ry, _z: rz, _order: 'XYZ', x: rx, y: ry, z: rz, order: 'XYZ' }).setPosition(x, y, z);

/* Sammelt Teile je Material zu einem Netz. Maserung läuft entlang der gewählten Achse. */
class Knoten {
  constructor(ort = [0, 0, 0]) { this.ort = ort; this.teile = {}; }
  dazu(stoff, g, m, faser = 'x') {
    if (Array.isArray(g)) { g.forEach((e) => this.dazu(stoff, e, m, faser)); return this; }
    g = g.index ? g : mergeVertices(g);
    if (m) g.applyMatrix4(m);
    for (const k of Object.keys(g.attributes)) if (!['position', 'normal'].includes(k)) g.deleteAttribute(k);
    const p = g.attributes.position, n = g.attributes.normal, uv = new Float32Array(p.count * 2);
    const versatz = (this.zahl = (this.zahl || 0) + 1) * 0.37; // jedes Brett ein anderer Ausschnitt der Maserung
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = Math.abs(n.getX(i)), b = Math.abs(n.getY(i)), c = Math.abs(n.getZ(i));
      let u, v;
      if (faser === 'x') { if (a > b && a > c) { u = z; v = y; } else if (b > c) { u = x; v = z; } else { u = x; v = y; } }
      else if (faser === 'y') { if (b > a && b > c) { u = x; v = z; } else if (a > c) { u = y; v = z; } else { u = y; v = x; } }
      else if (c > a && c > b) { u = x; v = y; } else if (b > a) { u = z; v = x; } else { u = z; v = y; }
      uv[i * 2] = u + versatz; uv[i * 2 + 1] = v + versatz * 1.7;
    }
    g.setAttribute('uv', new BufferAttribute(uv, 2));
    (this.teile[stoff] ||= []).push(g);
    return this;
  }
  brett(form, t, m, faser) { const { deck, kante } = platte(form, t); this.dazu('holz', deck, m, faser).dazu('schicht', kante, m, faser); return this; }
  fertig() { return { ort: this.ort, netze: Object.fromEntries(Object.entries(this.teile).map(([k, l]) => [k, mergeGeometries(l)])) }; }
}
const rechteck = (x0, y0, x1, y1, r) => {
  const s = new Shape(); s.moveTo(x0 + r, y0); s.lineTo(x1 - r, y0); s.quadraticCurveTo(x1, y0, x1, y0 + r); s.lineTo(x1, y1 - r); s.quadraticCurveTo(x1, y1, x1 - r, y1);
  s.lineTo(x0 + r, y1); s.quadraticCurveTo(x0, y1, x0, y1 - r); s.lineTo(x0, y0 + r); s.quadraticCurveTo(x0, y0, x0 + r, y0); return s;
};
const schraube = (k, x, y, z, achse, r = 0.009) => k.dazu('stahl', walze(r, 0.008, achse, 0.002, 14), M(x, y, z));
/* Naht einer Polsterkante: dünner Keder */
const keder = (b, t, r, y) => rohr([[-b / 2 + r, y, -t / 2], [b / 2 - r, y, -t / 2], [b / 2, y, -t / 2 + r], [b / 2, y, t / 2 - r], [b / 2 - r, y, t / 2], [-b / 2 + r, y, t / 2], [-b / 2, y, t / 2 - r], [-b / 2, y, -t / 2 + r], [-b / 2 + r, y, -t / 2]], 0.0032, { rund: 0.02, seiten: 6, enden: false });

/* ---------- Reformer ---------- */
export function reformer() {
  const f = new Knoten();
  for (const s of [-1, 1]) {
    // Aluprofil mit zwei Längsnuten, innen die Laufschiene für die Rollen
    f.dazu('alu', quader(2.2, 0.036, 0.046, 0.005), M(0, 0.327, s * 0.325));
    f.dazu('alu', quader(2.2, 0.030, 0.034, 0.003), M(0, 0.292, s * 0.323));
    f.dazu('alu', quader(2.2, 0.036, 0.046, 0.005), M(0, 0.258, s * 0.325));
    f.dazu('stahl', quader(2.14, 0.008, 0.034, 0.002), M(0, 0.262, s * 0.286));
    f.dazu('alu', quader(2.14, 0.036, 0.004, 0.0015, 1), M(0, 0.282, s * 0.304));
    // Beine mit Gummifuß
    for (const x of [-1.03, 1.03]) {
      f.dazu('holz', quader(0.13, 0.225, 0.062, 0.008), M(x, 0.1275, s * 0.325), 'y');
      f.dazu('gummi', walze(0.026, 0.018, 'y', 0.004), M(x, 0.009, s * 0.325));
      schraube(f, x - 0.035, 0.205, s * 0.357, 'z'); schraube(f, x + 0.035, 0.205, s * 0.357, 'z');
    }
  }
  // Kopfstück aus Holz, das Fußende bleibt unter der Standplatte offen (Zugang zur Federstange)
  f.dazu('holz', quader(0.09, 0.118, 0.7, 0.012), M(1.155, 0.292, 0), 'z');
  for (const s of [-1, 1]) f.dazu('holz', quader(0.09, 0.118, 0.055, 0.012), M(-1.155, 0.292, s * 0.3225), 'x');
  f.dazu('holz', quader(0.2, 0.026, 0.7, 0.01), M(-1.1, 0.364, 0), 'z');
  f.dazu('gummi', quader(0.13, 0.004, 0.56, 0.0015, 1), M(-1.1, 0.378, 0));
  f.dazu('alu', quader(0.03, 0.03, 0.56, 0.004), M(0.72, 0.232, 0));
  // Federstange: Stahlprofil mit fünf Haken
  f.dazu('schwarz', quader(0.026, 0.05, 0.606, 0.004), M(RF.feder.x - 0.02, 0.27, 0));
  f.dazu('stahl', walze(0.007, 0.5, 'z', 0.002, 14), M(RF.feder.x + 0.004, 0.268, 0));
  for (const z of RF.feder.z) for (const d of [-0.018, 0.018]) f.dazu('stahl', quader(0.03, 0.026, 0.004, 0.0015, 1), M(RF.feder.x - 0.004, 0.268, z + d));
  // Fußbügel: Rohr mit Schaumrolle, Gelenkscheibe und Stütze
  f.dazu('stahl', rohr([[-0.8, 0.375, -0.372], [-1.01, 0.66, -0.372], [-1.035, 0.72, -0.35], [-1.035, 0.72, 0.35], [-1.01, 0.66, 0.372], [-0.8, 0.375, 0.372]], 0.0145, { rund: 0.06, seiten: 18 }));
  f.dazu('schaum', walze(0.027, 0.56, 'z', 0.008, 26), M(-1.035, 0.72, 0));
  for (const s of [-1, 1]) {
    f.dazu('schwarz', walze(0.036, 0.018, 'z', 0.004, 28), M(-0.8, 0.352, s * 0.36));
    schraube(f, -0.8, 0.352, s * 0.371, 'z', 0.012);
    f.dazu('stahl', rohr([[-0.99, 0.352, s * 0.36], [-0.905, 0.52, s * 0.372]], 0.007, { seiten: 10 }));
    // Umlenkrollen am Kopfende
    f.dazu('stahl', rohr([[RF.rolle[0], 0.3, s * 0.342], [RF.rolle[0], 0.77, s * 0.342]], 0.0125, { seiten: 16 }));
    f.dazu('schwarz', quader(0.045, 0.05, 0.034, 0.005), M(RF.rolle[0], 0.345, s * 0.342));
    f.dazu('schwarz', walze(0.021, 0.028, 'y', 0.004), M(RF.rolle[0], 0.714, s * 0.342));
    f.dazu('schwarz', ring(0.027, 0.006, 8, 28), M(RF.rolle[0], RF.rolle[1], s * RF.rolle[2]));
    f.dazu('stahl', walze(0.024, 0.008, 'z', 0.002, 24), M(RF.rolle[0], RF.rolle[1], s * RF.rolle[2]));
    schraube(f, RF.rolle[0], RF.rolle[1], s * (RF.rolle[2] - 0.008), 'z', 0.008);
  }

  // Schlitten: Platte, Polster, zwei Schulterblöcke, Kopfstütze, acht Rollen, Federplatte
  const k = new Knoten([RF.ruhe, 0, 0]);
  k.dazu('holz', quader(1.0, 0.018, 0.56, 0.005), M(0, 0.33, 0));
  k.dazu('schwarz', quader(0.94, 0.012, 0.5, 0.004), M(0, 0.316, 0));
  for (const x of [-0.42, -0.38, 0.38, 0.42]) for (const s of [-1, 1]) if (Math.abs(x) === 0.42) {
    k.dazu('gummi', walze(0.021, 0.018, 'z', 0.005), M(x, 0.287, s * 0.284));
    k.dazu('stahl', walze(0.009, 0.022, 'z', 0.002), M(x, 0.287, s * 0.284));
    k.dazu('schwarz', quader(0.07, 0.03, 0.014, 0.003), M(x, 0.302, s * 0.262));
  } else k.dazu('gummi', walze(0.012, 0.014, 'y', 0.003), M(x, 0.298, s * 0.288));
  k.dazu('polster', quader(0.74, 0.056, 0.6, 0.02, 4), M(-0.13, 0.372, 0));
  k.dazu('naht', keder(0.732, 0.594, 0.02, 0), M(-0.13, 0.354, 0));
  const nk = M(0.4, 0.394, 0, 0, 0, 0.14);
  k.dazu('polster', quader(0.27, 0.05, 0.3, 0.02, 4), nk);
  k.dazu('naht', keder(0.262, 0.294, 0.02, 0), nk.clone().multiply(M(0, -0.016, 0)));
  k.dazu('schwarz', quader(0.18, 0.03, 0.05, 0.004), M(0.38, 0.352, 0));
  for (const s of [-1, 1]) {
    k.dazu('polster', quader(0.082, 0.165, 0.115, 0.03, 6), M(0.305, 0.49, s * 0.205));
    k.dazu('schwarz', quader(0.05, 0.085, 0.07, 0.006), M(0.318, 0.379, s * 0.205));
    k.dazu('stahl', walze(0.008, 0.07, 'z', 0.003, 12), M(0.335, 0.455, s * 0.27));
    k.dazu('stahl', ring(0.0125, 0.0025, 8, 18), M(0.36, 0.455, s * 0.247, Math.PI / 2));
    // Schlaufe liegt am Schulterblock
    k.dazu('gurt', schlaufe(0.052, 0.2, 0.028), M(0.36, 0.45, s * 0.302, 0, 0, 0.06));
  }
  k.dazu('stahl', quader(0.012, 0.045, 0.44, 0.002), M(RF.anker.x - RF.ruhe + 0.012, 0.29, 0));
  for (const z of RF.feder.z) k.dazu('stahl', ring(0.0085, 0.0024, 8, 16), M(RF.anker.x - RF.ruhe, RF.anker.y, z, Math.PI / 2));
  return { gestell: f.fertig(), schlitten: k.fertig() };
}
/* Flache Gurtschlaufe, hängt von (0,0) nach unten */
function schlaufe(b, h, breit) {
  const P = [];
  for (let i = 0; i <= 40; i++) { const a = (i / 40) * Math.PI * 2; const y = -h / 2 + Math.cos(a) * h / 2, x = Math.sin(a) * b * (0.62 + 0.38 * ((1 - Math.cos(a)) / 2)); P.push([x, y, 0]); }
  const r = rohr(P, 0.0035, { rund: 0.001, seiten: 8, enden: false })[0];
  r.scale(1, 1, breit / 0.007); r.computeVertexNormals();
  return r;
}

/* ---------- Cadillac ---------- */
export function cadillac() {
  const g = new Knoten(), [px, pz] = CD.pfosten, r = 0.0165;
  for (const x of [-1, 1]) for (const z of [-1, 1]) {
    g.dazu('holz', quader(0.085, 0.4, 0.085, 0.01), M(x * 0.99, 0.2, z * 0.285), 'y');
    g.dazu('stahl', rohr([[x * px, 0.13, z * pz], [x * px, CD.oben, z * pz]], r, { seiten: 18 }));
    for (const y of [0.2, 0.44]) {
      g.dazu('schwarz', quader(0.05, 0.042, 0.05, 0.008), M(x * px, y, z * pz));
      g.dazu('schwarz', quader(0.07, 0.03, 0.036, 0.004), M(x * (px - 0.035), y, z * (pz - 0.014)));
    }
    g.dazu('stahl', walze(0.024, 0.05, 'y', 0.005, 22), M(x * px, CD.oben, z * pz));
    g.dazu('stahl', walze(0.0225, 0.04, 'x', 0.005, 22), M(x * (px - 0.03), CD.oben, z * pz));
    g.dazu('stahl', walze(0.0225, 0.04, 'z', 0.005, 22), M(x * px, CD.oben, z * (pz - 0.03)));
  }
  for (const z of [-1, 1]) {
    g.dazu('stahl', rohr([[-px, CD.oben, z * pz], [px, CD.oben, z * pz]], r, { seiten: 18, enden: false }));
    g.dazu('holz', quader(2.1, 0.13, 0.032, 0.008), M(0, 0.435, z * 0.335));
  }
  for (const x of [-1, 1]) {
    g.dazu('stahl', rohr([[x * px, CD.oben, -pz], [x * px, CD.oben, pz]], r, { seiten: 18, enden: false }));
    g.dazu('holz', quader(0.032, 0.13, 0.64, 0.008), M(x * 1.035, 0.435, 0), 'z');
    for (const z of [-0.18, 0.18]) schraube(g, x * 1.052, 0.435, z, 'x');
  }
  // Querstange links mit Ösen für Arm- und Beinfedern
  g.dazu('stahl', rohr([[-px, CD.haken[1], -pz], [-px, CD.haken[1], pz]], r, { seiten: 18, enden: false }));
  for (const z of [-1, 1]) g.dazu('stahl', walze(0.0225, 0.05, 'y', 0.005, 20), M(-px, CD.haken[1], z * pz));
  for (const z of [-0.2, -0.07, 0.07, 0.2]) g.dazu('stahl', ring(0.012, 0.0026, 8, 18), M(-px, CD.haken[1] - 0.028, z));
  // Verschiebbare Querstange für das Trapez
  g.dazu('stahl', rohr([[CD.trapez[0], CD.oben, -pz], [CD.trapez[0], CD.oben, pz]], 0.0145, { seiten: 16, enden: false }));
  for (const z of [-1, 1]) {
    g.dazu('schwarz', quader(0.06, 0.052, 0.05, 0.009), M(CD.trapez[0], CD.oben, z * pz));
    g.dazu('schwarz', walze(0.021, 0.022, 'z', 0.005), M(CD.trapez[0], CD.oben, z * CD.trapez[2]));
    g.dazu('stahl', ring(0.012, 0.0026, 8, 18), M(CD.trapez[0], CD.oben - 0.033, z * CD.trapez[2]));
    // Ösen oben für die Federn des Push-Through-Bügels, Gelenke
    g.dazu('stahl', ring(0.011, 0.0025, 8, 18), M(px - 0.2, CD.oben - 0.028, z * pz, 0, Math.PI / 2));
    g.dazu('schwarz', quader(0.052, 0.06, 0.046, 0.008), M(px, CD.bar[1], z * pz));
    // Beinschlaufen an den hinteren Pfosten rechts
    g.dazu('stahl', ring(0.011, 0.0025, 8, 18), M(px - 0.03, 1.02, z * pz));
  }
  g.dazu('polster', quader(2.1, 0.068, 0.69, 0.024, 4), M(0, 0.535, 0));
  g.dazu('naht', keder(2.092, 0.684, 0.024, 0.514));

  // Trapez: hängt an zwei Federn, Drehpunkt an der Querstange. Nullpunkt = Unterende der Federn.
  const t = new Knoten();
  for (const z of [-1, 1]) {
    t.dazu('stahl', ring(0.012, 0.0026, 8, 18), M(0, 0.0, z * CD.trapez[2]));
    t.dazu('gurt', quader(0.026, 0.19, 0.005, 0.002, 1), M(0, -0.105, z * CD.trapez[2]), 'y');
    t.dazu('schaum', quader(0.034, 0.085, 0.014, 0.006), M(0, -0.115, z * CD.trapez[2]));
    t.dazu('schwarz', walze(0.0205, 0.03, 'z', 0.004), M(0, -0.21, z * CD.trapez[2]));
  }
  t.dazu('holz', walze(0.0165, 0.62, 'z', 0.005, 22), M(0, -0.21, 0), 'z');

  // Push-Through-Bügel: Gelenk an den Pfosten rechts, zeigt zur Liege
  const b = new Knoten([CD.bar[0], CD.bar[1], 0]);
  b.dazu('stahl', rohr([[0, 0, -pz + 0.03], [-CD.arm, 0, -pz + 0.03], [-CD.arm, 0, pz - 0.03], [0, 0, pz - 0.03]], 0.0125, { rund: 0.05, seiten: 16 }));
  b.dazu('schaum', walze(0.0215, 0.4, 'z', 0.006, 22), M(-CD.arm, 0, 0));
  for (const z of [-1, 1]) { b.dazu('schwarz', walze(0.02, 0.02, 'z', 0.004), M(0, 0, z * (pz - 0.036))); b.dazu('stahl', ring(0.011, 0.0025, 8, 18), M(-CD.arm + 0.075, 0.022, z * (pz - 0.03), 0, Math.PI / 2)); }

  // Rollstange an den Armfedern links (Nullpunkt = Unterende der Federn)
  const a = new Knoten();
  a.dazu('holz', walze(0.0155, 0.54, 'z', 0.005, 22), M(0, -0.035, 0), 'z');
  for (const z of [-0.2, 0.2]) a.dazu('stahl', ring(0.012, 0.0026, 8, 18), M(0, -0.006, z));
  // Beinschlaufe mit Futter
  const s = new Knoten();
  s.dazu('stahl', ring(0.012, 0.0026, 8, 18), M(0, 0, 0));
  s.dazu('futter', schlaufe(0.062, 0.2, 0.05), M(0, -0.012, 0));
  return { gestell: g.fertig(), trapez: t.fertig(), buegel: b.fertig(), rollstange: a.fertig(), schlaufe: s.fertig() };
}

/* ---------- Wunda Chair ---------- */
export function chair() {
  const k = new Knoten(), b2 = 0.27;
  // Seitenwange: Kasten mit Bodenkufe nach vorn, große Öffnung mit Blick auf die Federn
  const form = new Shape();
  form.moveTo(-0.375, 0.012); form.lineTo(0.355, 0.012); form.quadraticCurveTo(0.375, 0.012, 0.375, 0.032); form.lineTo(0.345, 0.56); form.quadraticCurveTo(0.343, 0.582, 0.32, 0.582);
  form.lineTo(-0.2, 0.582); form.quadraticCurveTo(-0.222, 0.582, -0.224, 0.56); form.quadraticCurveTo(-0.262, 0.24, -0.285, 0.1); form.quadraticCurveTo(-0.29, 0.062, -0.33, 0.056);
  form.lineTo(-0.365, 0.052); form.quadraticCurveTo(-0.375, 0.05, -0.375, 0.04); form.closePath();
  const loch = new Path();
  loch.moveTo(-0.115, 0.17); loch.quadraticCurveTo(-0.118, 0.12, -0.07, 0.12); loch.lineTo(0.235, 0.12); loch.quadraticCurveTo(0.29, 0.12, 0.287, 0.17);
  loch.lineTo(0.272, 0.44); loch.quadraticCurveTo(0.27, 0.49, 0.22, 0.49); loch.lineTo(-0.045, 0.49); loch.quadraticCurveTo(-0.09, 0.49, -0.095, 0.44); loch.closePath(); form.holes.push(loch);
  for (const s of [-1, 1]) {
    k.brett(form, 0.022, M(0, 0, s * (b2 + 0.011)), 'y');
    for (const x of [-0.16, 0.3]) schraube(k, x, 0.045, s * (b2 + 0.024), 'z');
    for (const x of [-0.16, 0.27]) schraube(k, x, 0.545, s * (b2 + 0.024), 'z');
    // Griffe: Rohr in Hülsen an der Rückseite, oben nach vorn gebogen
    k.dazu('stahl', rohr([[0.31, 0.2, s * (b2 + 0.04)], [0.31, 1.12, s * (b2 + 0.04)], [0.09, 1.12, s * (b2 + 0.04)]], 0.0145, { rund: 0.09, seiten: 18 }));
    k.dazu('schaum', walze(0.021, 0.14, 'x', 0.006, 22), M(0.165, 1.12, s * (b2 + 0.04)));
    for (const y of [0.26, 0.5]) k.dazu('schwarz', quader(0.046, 0.05, 0.04, 0.006), M(0.31, y, s * (b2 + 0.041)));
    for (const x of [-0.33, 0.32]) k.dazu('gummi', walze(0.018, 0.014, 'y', 0.003), M(x, 0.007, s * (b2 + 0.011)));
  }
  k.dazu('holz', quader(0.7, 0.02, 0.54, 0.004), M(0, 0.03, 0), 'z');
  k.dazu('holz', quader(0.52, 0.02, 0.54, 0.004), M(0.06, 0.571, 0), 'z');
  k.dazu('holz', quader(0.02, 0.12, 0.54, 0.004), M(0.31, 0.5, 0), 'z');
  k.dazu('polster', quader(0.62, 0.066, 0.62, 0.024, 4), M(0.055, 0.616, 0));
  k.dazu('naht', keder(0.612, 0.614, 0.024, 0.596), M(0.055, 0, 0));
  // Federbaum: zwei Leisten mit je vier Haken
  for (const z of CH.z) {
    k.dazu('schwarz', quader(0.026, 0.3, 0.03, 0.005), M(0.297, 0.36, z));
    for (const y of [0.28, 0.34, 0.4, 0.46]) k.dazu('schwarz', quader(0.05, 0.02, 0.026, 0.006), M(0.27, y - 0.008, z, 0, 0, -0.3));
  }
  k.dazu('stahl', walze(0.008, 0.54, 'z', 0.002, 14), M(CH.gelenk[0], CH.gelenk[1], 0));
  for (const z of [-0.2, -0.05, 0.05, 0.2]) k.dazu('schwarz', quader(0.05, 0.032, 0.02, 0.005), M(CH.gelenk[0], 0.054, z));

  // Pedalhälfte: Brett entlang +x ab Gelenk, vorn gepolsterte Trittkante. Oben zeigt nach +y.
  const p = new Knoten([CH.gelenk[0], CH.gelenk[1], 0]);
  p.brett(rechteck(0.012, -0.123, CH.lang, 0.123, 0.016), 0.018, M(0, 0, 0, Math.PI / 2), 'x');
  p.dazu('polster', quader(0.09, 0.034, 0.24, 0.015, 5), M(CH.lang - 0.05, -0.024, 0));
  p.dazu('gummi', quader(0.075, 0.004, 0.2, 0.0015, 1), M(CH.lang - 0.05, 0.0105, 0));
  p.dazu('schwarz', quader(0.06, 0.012, 0.05, 0.004), M(0.03, -0.012, 0.06)).dazu('schwarz', quader(0.06, 0.012, 0.05, 0.004), M(0.03, -0.012, -0.06));
  p.dazu('stahl', ring(0.011, 0.0028, 8, 18), M(CH.zug, -0.02, 0));
  return { kasten: k.fertig(), pedal: p.fertig() };
}

/* ---------- Ladder Barrel ---------- */
export function barrel() {
  const g = new Knoten(), w = 0.3;
  for (const s of [-1, 1]) {
    g.dazu('holz', quader(1.5, 0.062, 0.042, 0.007), M(0, 0.047, s * w));
    g.dazu('stahl', quader(0.72, 0.004, 0.02, 0.0015, 1), M(0.3, 0.08, s * w));
    g.dazu('holz', quader(0.066, 0.94, 0.042, 0.009), M(LB.leiter, 0.53, s * w), 'y');
    for (const x of [-0.68, 0.7]) g.dazu('gummi', walze(0.02, 0.018, 'y', 0.004), M(x, 0.009, s * w));
    for (const y of [0.1, 0.14]) schraube(g, LB.leiter, y, s * (w + 0.022), 'z');
    // Winkel zwischen Leiter und Schiene
    const winkel = new Shape(); winkel.moveTo(0, 0); winkel.lineTo(0.12, 0); winkel.lineTo(0, 0.12); winkel.closePath();
    const { deck, kante } = platte(winkel, 0.005, { fase: 0.001 });
    g.dazu('stahl', deck, M(LB.leiter + 0.034, 0.078, s * (w + 0.0235))).dazu('stahl', kante, M(LB.leiter + 0.034, 0.078, s * (w + 0.0235)));
  }
  for (let i = 0; i < 8; i++) g.dazu('holz', walze(0.0165, i === 7 ? 0.8 : 0.6, 'z', 0.005, 20), M(LB.leiter, 0.18 + i * 0.112, 0), 'z');
  g.dazu('holz', quader(0.03, 0.09, 0.56, 0.006), M(LB.leiter, 0.1, 0), 'z');
  g.dazu('holz', quader(0.042, 0.062, 0.56, 0.007), M(0.729, 0.047, 0), 'z');
  // Lochleiste für die Arretierung
  g.dazu('schwarz', quader(0.62, 0.02, 0.045, 0.004), M(0.12, 0.052, 0));
  for (let i = 0; i < 9; i++) g.dazu('stahl', walze(0.0075, 0.006, 'y', 0.001, 12), M(-0.14 + i * 0.065, 0.0605, 0));

  // Tonne auf Schlitten: Wangen oben rund (Radius 33 cm), Holzboden, Polster
  const t = new Knoten(), R = 0.315, mitte = 0.555;
  const wange = new Shape(); wange.moveTo(-R + 0.025, 0.09); wange.lineTo(R - 0.025, 0.09); wange.lineTo(R, mitte); wange.absarc(0, mitte, R, 0, Math.PI, false); wange.closePath();
  const griff = new Path(); griff.moveTo(-0.045, 0.68); griff.absarc(-0.045, 0.7, 0.02, -Math.PI / 2, Math.PI / 2, true); griff.lineTo(0.045, 0.72); griff.absarc(0.045, 0.7, 0.02, Math.PI / 2, -Math.PI / 2, true); griff.closePath(); wange.holes.push(griff);
  for (const s of [-1, 1]) {
    t.brett(wange, 0.022, M(0, 0, s * 0.245), 'y');
    for (const x of [-0.2, 0.2]) { schraube(t, x, 0.52, s * 0.258, 'z', 0.012); schraube(t, x, 0.16, s * 0.258, 'z'); }
    t.dazu('schwarz', quader(0.56, 0.012, 0.06, 0.003), M(0, 0.088, s * 0.268));
  }
  t.dazu('holz', quader(0.5, 0.02, 0.468, 0.004), M(0, 0.12, 0), 'z');
  for (const x of [-0.27, 0.27]) t.dazu('holz', quader(0.028, 0.07, 0.468, 0.006), M(x, 0.4, 0), 'z');
  t.dazu('polster', schale(R, 0.05, 0.53, mitte)); t.dazu('naht', schaleNaht(R, 0.53, mitte));
  // Arretierung mit Fußhebel
  t.dazu('schwarz', quader(0.13, 0.03, 0.06, 0.006), M(-0.29, 0.106, 0)).dazu('stahl', walze(0.009, 0.05, 'y', 0.002, 14), M(-0.27, 0.085, 0)).dazu('gummi', quader(0.06, 0.012, 0.07, 0.004), M(-0.34, 0.126, 0, 0, 0, -0.18));
  return { basis: g.fertig(), tonne: t.fertig() };
}
/* Polster als halbe Schale mit runden Kanten */
function schale(R, d, b, mitte) {
  const r = R + d / 2, bogen = Math.PI + 0.36, fein = latte(d, b), P = fein.attributes.position, N = fein.attributes.normal;
  for (let i = 0; i < P.count; i++) {
    const a = P.getX(i) * bogen, rr = r + P.getY(i), nx = N.getX(i), ny = N.getY(i), c = Math.cos(a), s = Math.sin(a);
    const unten = Math.max(0, Math.abs(a) - Math.PI / 2);
    P.setXYZ(i, unten ? Math.sign(a) * (rr - unten * 0.05) : s * rr, unten ? mitte - unten * r : mitte + c * rr, P.getZ(i));
    unten ? N.setXYZ(i, Math.sign(a) * ny, -Math.abs(nx), N.getZ(i)) : N.setXYZ(i, c * nx + s * ny, -s * nx + c * ny, N.getZ(i));
  }
  fein.computeVertexNormals();
  return fein;
}
/* Gerades Polster, Länge auf −0,5…0,5 normiert (Bogenlänge ≈ 1,1 m), Punkte verschweißt, damit die Biegung keine Kanten zeigt */
function latte(d, b) {
  const L = 1.12, roh = quader(L, d, b, 0.022, 4), p = roh.attributes.position;
  for (let i = 0; i < p.count; i++) p.setX(i, p.getX(i) / L);
  roh.deleteAttribute('normal');
  const g = mergeVertices(roh, 1e-6);
  g.computeVertexNormals();
  return g;
}
function schaleNaht(R, b, mitte) {
  const l = [];
  for (const s of [-1, 1]) { const P = []; for (let i = 0; i <= 40; i++) { const a = (i / 40 - 0.5) * Math.PI; P.push([Math.sin(a) * (R + 0.008), mitte + Math.cos(a) * (R + 0.008), s * (b / 2 + 0.0005)]); } l.push(...rohr(P, 0.0032, { rund: 0.001, seiten: 6, enden: false })); }
  return l;
}

export const GERAETE = { reformer, cadillac, chair, barrel };

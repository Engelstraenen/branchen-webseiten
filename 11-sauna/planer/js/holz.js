/*
 * Gezeichnete Holzmaserung. Eine Tafel enthält 8 Bretter übereinander, Faser waagerecht.
 * Die Jahresringe entstehen wie im Sägewerk: ein Schnitt durch einen leicht kegeligen Stamm.
 */
export const BRETTER = 8;
const B = 1024, BH = 96;

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));

function zufall(saat) {
  let a = saat >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function rauschen(saat) {
  const z = zufall(saat);
  const g = Float32Array.from({ length: 4096 }, z);
  const w = (x, y) => g[((x * 73) ^ (y * 179)) & 4095];
  return (x, y) => {
    const xi = Math.floor(x), yi = Math.floor(y);
    let fx = x - xi, fy = y - yi;
    fx *= fx * (3 - 2 * fx); fy *= fy * (3 - 2 * fy);
    const a = w(xi, yi), b = w(xi + 1, yi), c = w(xi, yi + 1), d = w(xi + 1, yi + 1);
    return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy;
  };
}

export function holztafel(m, saat = 7) {
  const tafel = document.createElement('canvas');
  tafel.width = B; tafel.height = BH * BRETTER;
  const ctx = tafel.getContext('2d');
  const bild = ctx.createImageData(tafel.width, tafel.height);
  const px = bild.data;
  const z = zufall(saat), n = rauschen(saat + 1);
  const grund = hex(m.grund), dunkel = hex(m.dunkel), hell = hex(m.hell);

  for (let brett = 0; brett < BRETTER; brett++) {
    const ton = (z() - 0.5) * 2 * m.streuung;
    const kern = (z() - 0.5) * 1.6;        // Lage des Kerns zum Brett
    const tief = 0.15 + z() * 0.9;         // Abstand der Schnittebene vom Kern
    const kegel = (z() < 0.5 ? -1 : 1) * (0.5 + z() * 1.1);
    const v = z() * 90;
    const aeste = [];
    for (let i = 0; i < 3; i++) if (z() < m.aeste * 0.34) aeste.push([0.08 + z() * 0.84, 0.32 + z() * 0.36, 0.009 + z() * 0.011]);

    for (let y = 0; y < BH; y++) {
      const q = y / BH;
      for (let x = 0; x < B; x++) {
        const l = x / B;
        let qq = q - kern + (n(l * 5 + v, q * 1.5 + v) - 0.5) * 0.34;
        let dunkelAst = 0;
        for (const [ax, ay, ar] of aeste) {
          const dx = l - ax, dy = (q - ay) * 0.066, d = Math.sqrt(dx * dx * 0.62 + dy * dy) / ar;
          if (d < 3) {
            qq += Math.sign(q - ay) * Math.exp(-d * 1.3) * 0.45;
            dunkelAst = Math.max(dunkelAst, d < 0.8 ? 0.5 + 0.26 * Math.sin(d * 21) : Math.max(0, 0.75 - (d - 0.8) * 2.6));
          }
        }
        const ring = (Math.sqrt(qq * qq + tief * tief) + l * kegel * 0.55 + n(l * 3 + v, 3) * 0.12) * m.ringe;
        const f = ring - Math.floor(ring);
        const spaetholz = f < 0.72 ? f * 0.45 : 0.32 + (1 - Math.abs(f - 0.86) / 0.14) * 0.68;
        const faser = n(l * 46 + v, q * 60 + brett * 70) - 0.5;
        const pore = n(l * 150 + v, q * 30 + brett * 40) - 0.5;
        const wolke = n(l * 2.4 + v, q * 1.2 + brett * 9) - 0.5;
        let t = 0.06 + spaetholz * 0.58 + faser * 0.3 + pore * 0.12 + wolke * 0.42 + dunkelAst;
        if (m.risse) {
          const riss = n(l * 3.2 + v, q * m.risse * 2.4 + brett * 31);
          if (riss > 0.8) t += (riss - 0.8) * 4.2;
        }
        t = Math.max(-0.35, Math.min(1.15, t));
        const rand = y < 2 || y > BH - 4 ? 0.72 : 1;
        const i = ((brett * BH + y) * B + x) * 4;
        for (let k = 0; k < 3; k++) {
          const ziel = t >= 0 ? dunkel[k] : hell[k];
          const basis = t >= 0 ? hell[k] * 0.45 + grund[k] * 0.55 : grund[k];
          px[i + k] = (basis + (ziel - basis) * Math.abs(t)) * (1 + ton) * rand;
        }
        px[i + 3] = 255;
      }
    }
  }
  ctx.putImageData(bild, 0, 0);
  return tafel;
}

/* Materialmuster für die Auswahlkarte: liegende Bretter mit Schattenfuge */
export function zeichneMuster(ziel, tafel, bretter = 5) {
  const ctx = ziel.getContext('2d');
  const { width: b, height: h } = ziel;
  const bh = h / bretter;
  ctx.imageSmoothingQuality = 'high';
  for (let i = 0; i < bretter; i++) {
    const zeile = (i * 3 + 1) % BRETTER;
    const breit = Math.min(B, (BH * b) / bh * 1.51);
    ctx.drawImage(tafel, (i * 173 + 40) % Math.max(1, B - breit), zeile * BH, breit, BH, 0, i * bh, b, bh);
    const v = ctx.createLinearGradient(0, i * bh, 0, (i + 1) * bh);
    v.addColorStop(0, 'rgba(255,255,255,.16)');
    v.addColorStop(0.05, 'rgba(255,255,255,0)');
    v.addColorStop(0.9, 'rgba(0,0,0,0)');
    v.addColorStop(0.97, 'rgba(0,0,0,.34)');
    v.addColorStop(1, 'rgba(0,0,0,.72)');
    ctx.fillStyle = v;
    ctx.fillRect(0, i * bh, b, bh);
  }
}

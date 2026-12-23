// Ringe in Millimetern. Der Segmentring wird als exakte Form (Abstandsfunktion) gerechnet, damit Fuge, Scharnier und Kanten stimmen.
import { BufferGeometry, BufferAttribute, SphereGeometry, Matrix4, Color } from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export const R = 3.6, DRAHT = .6;             // Mittellinie und Drahtradius: 6 mm innen, 1,2 mm stark
export const SEG = 1.78;                       // Laenge des Segments im Bogenmass
const E = .27, RHO = .3, FUGE = .036, KANTE = .075;
export const STIFT = [R + E, 0];               // Scharnierachse, laeuft in z
const hyp = Math.hypot;
const smax = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.max(a, b) + h * h * k * .25; };
const smin = (a, b, k) => -smax(-a, -b, k);
const cS = Math.cos(SEG), sS = Math.sin(SEG);

function teile(x, y, z, seg, schluss) {
  const t = hyp(hyp(x, y) - R, z) - DRAHT, az = Math.abs(z);
  if (schluss) {                                         // Verschlussende: v = 0 ist die Fuge
    const u = x * cS + y * sS, v = -x * sS + y * cS, nase = hyp(u - R, v + .06, z) - .2;
    return seg ? smin(smax(t, v + FUGE / 2, KANTE), nase, .05) : smax(smax(t, -v + FUGE / 2, KANTE), -(nase - FUGE), .04);
  }
  const st = hyp(x - STIFT[0], y - STIFT[1]);
  const huelse = smax(st - RHO, t - .05, .09);          // Scharnierhuelse, steht kaum merklich vor
  if (seg) {
    const d = smax(smax(t, -y + FUGE / 2, KANTE), -Math.max(st - RHO - FUGE, .19 - az), .03);
    return smin(d, smax(huelse, az - .19 + FUGE / 2, .05), .05);
  }
  const kopf = smax(st - .15, az - .645, .06);             // Stiftkopf
  const d = smin(smax(t, y + FUGE / 2, KANTE), smax(smin(huelse, kopf, .07), .19 + FUGE / 2 - az, .05), .06);
  return smax(d, -Math.max(st - RHO - FUGE, az - .19 - FUGE / 2), .03);
}

// Oberflaechennetz in einem Kasten um ein Ringende, danach exakt auf die Form gezogen
function ende(seg, schluss, halb, h) {
  const mitte = schluss ? SEG : 0;
  const c = Math.cos(mitte), s = Math.sin(mitte), wx = .76, wy = R * halb + .16, wz = .72;
  const f = (a, b, z) => teile(a * c - b * s, a * s + b * c, z, seg, schluss);
  const nx = Math.ceil(2 * wx / h), ny = Math.ceil(2 * wy / h), nz = Math.ceil(2 * wz / h), sx = nx + 1, sy = ny + 1;
  const W = new Float32Array(sx * sy * (nz + 1)), px = i => R - wx + i * h, py = j => -wy + j * h, pz = k => -wz + k * h;
  for (let k = 0, n = 0; k <= nz; k++) for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) W[n++] = f(px(i), py(j), pz(k));
  const id = new Int32Array(nx * ny * nz).fill(-1), P = [], I = [], at = (i, j, k) => W[i + sx * (j + sy * k)];
  const EC = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
  for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const v = [at(i, j, k), at(i + 1, j, k), at(i, j + 1, k), at(i + 1, j + 1, k), at(i, j, k + 1), at(i + 1, j, k + 1), at(i, j + 1, k + 1), at(i + 1, j + 1, k + 1)];
    let m = 0; for (let q = 0; q < 8; q++) if (v[q] < 0) m |= 1 << q; if (m === 0 || m === 255) continue;
    let a = 0, b = 0, d = 0, n = 0;
    for (const [p, q] of EC) if ((v[p] < 0) !== (v[q] < 0)) { const t = v[p] / (v[p] - v[q]);
      a += (p & 1) + t * ((q & 1) - (p & 1)); b += (p >> 1 & 1) + t * ((q >> 1 & 1) - (p >> 1 & 1)); d += (p >> 2) + t * ((q >> 2) - (p >> 2)); n++; }
    id[i + nx * (j + ny * k)] = P.length / 3; P.push(px(i) + a / n * h, py(j) + b / n * h, pz(k) + d / n * h);
  }
  const N = new Float32Array(P.length), e = .006, winkel = new Float32Array(P.length / 3);
  for (let q = 0; q < P.length; q += 3) {
    let x = P[q], y = P[q + 1], z = P[q + 2], gx, gy, gz;
    for (let w = 0; w < 4; w++) {
      gx = f(x + e, y, z) - f(x - e, y, z); gy = f(x, y + e, z) - f(x, y - e, z); gz = f(x, y, z + e) - f(x, y, z - e);
      const l = hyp(gx, gy, gz) || 1; gx /= l; gy /= l; gz /= l;
      if (w < 3) { const d = Math.max(-h * .6, Math.min(h * .6, f(x, y, z))); x -= gx * d; y -= gy * d; z -= gz * d; }
    }
    P[q] = x * c - y * s; P[q + 1] = x * s + y * c; P[q + 2] = z; N[q] = gx * c - gy * s; N[q + 1] = gx * s + gy * c; N[q + 2] = gz; winkel[q / 3] = Math.atan2(y, x);
  }
  const quad = (a, b, c2, d, um) => {
    if (a < 0 || b < 0 || c2 < 0 || d < 0) return;
    if (Math.max(Math.abs(winkel[a]), Math.abs(winkel[b]), Math.abs(winkel[c2]), Math.abs(winkel[d])) > halb) return;
    um ? I.push(a, c2, b, a, d, c2) : I.push(a, b, c2, a, c2, d);
  };
  const g = (i, j, k) => id[i + nx * (j + ny * k)];
  for (let k = 1; k < nz; k++) for (let j = 1; j < ny; j++) for (let i = 1; i < nx; i++) {
    const o = at(i, j, k) < 0;
    if (o !== at(i + 1, j, k) < 0) quad(g(i, j - 1, k - 1), g(i, j, k - 1), g(i, j, k), g(i, j - 1, k), !o);
    if (o !== at(i, j + 1, k) < 0) quad(g(i - 1, j, k - 1), g(i - 1, j, k), g(i, j, k), g(i, j, k - 1), !o);
    if (o !== at(i, j, k + 1) < 0) quad(g(i - 1, j - 1, k), g(i, j - 1, k), g(i, j, k), g(i - 1, j, k), !o);
  }
  const G = new BufferGeometry();
  G.setAttribute('position', new BufferAttribute(new Float32Array(P), 3)); G.setAttribute('normal', new BufferAttribute(N, 3)); G.setIndex(I); return G;
}

// Draht entlang eines Bogens. radius(w) erlaubt Fugen und Perlschliff
function draht(Rm, us, nv, radius = () => DRAHT) {
  const P = [], N = [], I = [], e = .002;
  for (const w of us) {
    const r = radius(w), dr = (radius(w + e) - radius(w - e)) / (2 * e), c = Math.cos(w), s = Math.sin(w);
    for (let j = 0; j <= nv; j++) {
      const a = j / nv * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a), q = Rm + r * ca;
      P.push(q * c, q * s, r * sa);
      let nx = ca * c + dr / q * s, ny = ca * s - dr / q * c, nz = sa; const l = hyp(nx, ny, nz); N.push(nx / l, ny / l, nz / l);
    }
  }
  for (let i = 0; i < us.length - 1; i++) for (let j = 0; j < nv; j++) { const a = i * (nv + 1) + j, b = a + nv + 1; I.push(a, b, b + 1, a, b + 1, a + 1); }
  const G = new BufferGeometry(); G.setAttribute('position', new BufferAttribute(new Float32Array(P), 3)); G.setAttribute('normal', new BufferAttribute(new Float32Array(N), 3)); G.setIndex(I); return G;
}
const strecke = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n);

export async function segmentring(fein, atem) {
  const h = fein ? .025 : .034, nv = fein ? 72 : 48, z0 = .3, z1 = .2, enden = [];
  for (const [seg, schluss] of [[false, false], [false, true], [true, false], [true, true]]) { enden.push(ende(seg, schluss, schluss ? z1 : z0, h)); await atem(); }
  const koerper = mergeGeometries([enden[0], enden[1], draht(R, strecke(SEG + z1 - .012, Math.PI * 2 - z0 + .012, fein ? 220 : 130), nv)]);
  const segment = mergeGeometries([enden[2], enden[3], draht(R, strecke(z0 - .012, SEG - z1 + .012, fein ? 80 : 48), nv)]);
  segment.translate(-STIFT[0], -STIFT[1], 0);           // dreht sich um den Scharnierstift
  return { koerper, segment };
}

// Alle liegenden Ringe zu zwei Netzen verschmelzen (Titan, Gold)
export function liegende(liste, fein) {
  const nv = fein ? 22 : 16, n = fein ? 110 : 80, ti = [], au = [], T = Math.PI * 2;
  for (const [art, stoff, cx, cy, dm, g1, g2] of liste) {
    if (art === 'held') continue;
    const Rm = dm / 2 - DRAHT, teil = [], w1 = (g1 || 0) * Math.PI / 180, w2 = (g2 || 0) * Math.PI / 180;
    const kugel = (w, r) => { const k = new SphereGeometry(r, fein ? 32 : 20, fein ? 20 : 14); k.deleteAttribute('uv'); k.translate(Rm * Math.cos(w), Rm * Math.sin(w), 0); teil.push(k); };
    let kr = 0, kw = 0;
    if (art === 'seg') {
      const f0 = cx * 1.7 + cy, f1 = f0 + 1.6, tiefe = w => { let t = 0; for (const f of [f0, f1]) { const d = Math.abs(((w - f) % T + T * 1.5) % T - Math.PI) * Rm; t = Math.max(t, Math.exp(-((d / .05) ** 2))); } return DRAHT * (1 - .3 * t); };
      const us = strecke(f0 - .2, f0 - .2 + T, n); for (const f of [f0, f1]) for (let i = -8; i <= 8; i++) us.push(f + i * .0045); us.sort((a, b) => a - b);
      teil.push(draht(Rm, us, nv, tiefe));
    } else if (art === 'huf') {
      let u = w1, v = w2; if (((v - u) % T + T) % T > Math.PI) [u, v] = [v, u]; const lang = T - ((v - u) % T + T) % T;
      teil.push(draht(Rm, strecke(v, v + lang, n), nv)); kr = 1.12; kw = u + (((v - u) % T + T) % T) / 2; kugel(u, kr); kugel(v, kr);
    } else {
      const lueck = .3;
      teil.push(art === 'perl' ? draht(Rm, strecke(w1 + lueck * .7, w1 + T - lueck * .7, fein ? 480 : 340), nv, w => DRAHT * (1 + .05 * Math.cos(w * 52) * Math.min(1, Math.abs(Math.sin((w - w1) / 2)) * 1.6))) : draht(Rm, strecke(w1 + lueck * .7, w1 + T - lueck * .7, n), nv));
      kr = art === 'perl' ? .95 : 1.12; kw = w1; kugel(w1, kr);
    }
    const g = mergeGeometries(teil), m = new Matrix4();
    // Kugeln sind dicker als der Draht: der Ring liegt hinten auf und lehnt vorne auf der Kugel
    if (kr) { const k = Math.atan2((kr - DRAHT) * .72, Rm * 1.9); g.applyMatrix4(m.makeRotationAxis({ x: Math.sin(kw), y: -Math.cos(kw), z: 0 }, k)); }
    g.translate(cx, cy, DRAHT - .07 + (kr ? (kr - DRAHT) * .36 : 0));
    const farbe = new Color(...(stoff === 'ti' ? [.68, .705, .73] : stoff === 'au' ? [1, .70, .33] : [.96, .76, .47])), z = g.attributes.position.count, F = new Float32Array(z * 3);
    for (let i = 0; i < z; i++) F.set([farbe.r, farbe.g, farbe.b], i * 3);
    g.setAttribute('color', new BufferAttribute(F, 3)); (stoff === 'ti' ? ti : au).push(g);
  }
  return [mergeGeometries(ti), mergeGeometries(au)];
}

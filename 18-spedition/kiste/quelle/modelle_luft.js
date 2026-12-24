// Frachtflugzeug mit Bugklappe: zwei Triebwerke, Laderaum mit Spanten und Rollenboden. Bug +z, Räder bei y = 0, Maße in Metern.
import { DoubleSide, Group, Mesh, Vector3 } from 'three';
import { ART, klemm, misch, PI, Satz, stoff } from './bausatz_b.js';

const HAUT = ['#e9e8e4', 0.3, 0, 6], FLAECHE = ['#dcdcd8', 0.34, 0.05, ART.flieger], GRAU = ['#a9adad', 0.42, 0.25, 0], DUNKEL = ['#1b2023', 0.75, 0.1, 0], CHROM = ['#d9d9d6', 0.16, 0.95, 0], TITAN = ['#6f7476', 0.36, 0.8, 0], GUMMI = ['#1d1e1f', 0.9, 0, 0], TEAL = ['#0f5e6b', 0.32, 0, 3], INNEN = ['#c3bcab', 0.72, 0, 4], SPANT = ['#a59d88', 0.6, 0.1, 4], ALUB = ['#a3a6a5', 0.42, 0.7, 5];
export const FLUG = { bug: 30, heck: -33, schnitt: 26.7, achse: 7.45, boden: 4.3, mitte: 6, halb: 2.4, spanne: 32.5 }; // schnitt = Ebene der Bugöffnung, achse = Höhe des Scharniers

/* ---------- Rumpfform: Ober-, Unterkante und halbe Breite über dem Abstand s von der Nasenspitze ---------- */
const oben = (s) => (s < 9 ? 5.1 + 4.6 * (1 - (1 - s / 9) ** 1.9) ** 0.62 : s > 44 ? 9.7 - 0.95 * ((s - 44) / 19) ** 1.6 : 9.7);
const unten = (s) => (s < 7 ? 5.1 - 2.8 * (1 - (1 - s / 7) ** 2) ** 0.55 : s > 39 ? 2.3 + 5.5 * ((s - 39) / 24) ** 1.35 : 2.3);
const breit = (s) => (s < 8 ? 3.35 * (1 - (1 - s / 8) ** 2) ** 0.56 : s > 38 ? 3.35 * (1 - 0.93 * ((s - 38) / 25) ** 1.7) : 3.35);
const schale = (z, phi, aus = 0) => { const s = klemm(FLUG.bug - z, 1e-4, 62.9), o = oben(s), u = unten(s); return [(breit(s) + aus) * Math.sin(phi), (o + u) / 2 + ((o - u) / 2 + aus) * Math.cos(phi), z]; };
const F = (x, y, z) => { const s = klemm(FLUG.bug - z, 2e-3, 62.99), o = oben(s), u = unten(s); return Math.hypot((2 * y - o - u) / (o - u), x / breit(s)) - 1; };
// Normalen aus der Form selbst, damit Klappe, Cockpit und Rumpf ohne Kante ineinander laufen
function glaetten(geo) { const p = geo.attributes.position, n = geo.attributes.normal, e = 0.004, v = new Vector3(); for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = Math.min(p.getZ(i), FLUG.bug - 0.02); v.set(F(x + e, y, z) - F(x - e, y, z), F(x, y + e, z) - F(x, y - e, z), F(x, y, z + e) - F(x, y, z - e)); if (p.getZ(i) > FLUG.bug - 0.004) v.set(0, 0, 1); v.normalize(); if (isFinite(v.x)) n.setXYZ(i, v.x, v.y, v.z); } }
const phiBei = (z, y) => { const s = FLUG.bug - z, o = oben(s), u = unten(s); return Math.acos(klemm((2 * y - o - u) / (o - u), -1, 1)); };
// Punkt auf der Nase in Richtung alpha (von vorn gemessen) auf Höhe y
function nase(alpha, y, aus = 0) { let a = 0, b = 9; const z0 = FLUG.bug - 7, sx = Math.sin(alpha), cz = Math.cos(alpha); for (let i = 0; i < 26; i++) { const m = (a + b) / 2; if (F(sx * m, y, z0 + cz * m) > 0) b = m; else a = m; } return [sx * (a + aus), y + aus * 0.5, z0 + cz * (a + aus)]; }

/* ---------- Tragflächen ---------- */
function profil(m, dick) { const p = []; for (let i = 0; i <= 2 * m; i++) { const a = (i / m) * PI, x = 0.5 + 0.5 * Math.cos(a), t = 5 * dick * (0.2969 * Math.sqrt(x) - 0.126 * x - 0.3516 * x * x + 0.2843 * x ** 3 - 0.1036 * x ** 4); p.push([x, (i <= m ? t * 1.12 : -t * 0.88) + 0.018 * Math.sin(PI * x)]); } return p; }
// Stationen [x, y, z der Vorderkante, Tiefe, Dicke, Kippung der Rippe]; Rippe steht in der yz-Ebene, bei Winglets legt sie sich
function tragflaeche(s, ST, m, werk, hoch = false) {
  const n = ST.length - 1; s.haut((i, j) => { const [x, y, z, t, d, k = 0] = ST[i], [px, py] = profil(m, d)[j], q = py * t; return hoch ? [x + q, y, z - px * t] : [x - q * Math.sin(k), y + q * Math.cos(k), z - px * t]; }, n, 2 * m, { stoff: werk, ring: true, knick: 50, um: hoch });
}

/* ---------- Triebwerk ---------- */
function gondel(s, x, y, z, grob) {
  const t = grob ? 24 : 48, G = ['#e4e4e0', 0.28, 0, 0];
  s.dreh(CHROM, [[1.50, -0.45], [1.485, -0.2], [1.52, -0.04], [1.60, 0], [1.68, -0.05], [1.74, -0.22]].reverse(), x, y, z, 'z', t); // Lippe
  s.dreh(G, [[1.74, -0.22], [1.83, -0.8], [1.87, -1.7], [1.80, -2.9], [1.62, -4.0], [1.42, -4.7]].reverse(), x, y, z, 'z', t);
  s.dreh(['#5b6063', 0.55, 0.4, 0], [[1.50, -0.45], [1.47, -0.9], [1.46, -1.4]], x, y, z, 'z', t); s.dreh(DUNKEL, [[1.46, -1.75], [0.3, -1.8]], x, y, z, 'z', t);
  s.dreh(TITAN, [[1.38, -4.6], [1.0, -4.8], [0.86, -5.6], [0.72, -6.1]].reverse(), x, y, z, 'z', t); s.dreh(TITAN, [[0.6, -5.8], [0.34, -6.6], [0.02, -7.2]].reverse(), x, y, z, 'z', 20); s.dreh(DUNKEL, [[1.4, -4.6], [0.1, -4.62]].reverse(), x, y, z, 'z', 20);
  for (const zz of [-1.72, -2.95]) s.dreh(['#9a9d9c', 0.5, 0.1, 0], [[(zz > -2 ? 1.872 : 1.797), zz], [(zz > -2 ? 1.872 : 1.792), zz - 0.02]].reverse(), x, y, z, 'z', t);
  // Aufhängung
  s.haut((i, j) => { const zz = [-0.9, -2.0, -4.2, -7.2][i], b = [0.05, 0.24, 0.26, 0.05][i], u = [1.7, 1.75, 1.5, 1.5][i], o = [1.9, 2.05, 1.95, 1.75][i]; return [x + [-b, -b * 0.8, 0, b * 0.8, b][j], y + [u, o - 0.12, o, o - 0.12, u][j], z + zz]; }, 3, 4, { stoff: G, um: true, knick: 60 });
}
function schaufelrad(grob) {
  const s = new Satz(), n = 22; for (let k = 0; k < n; k++) { const a = (k / n) * 2 * PI, ca = Math.cos(a), sa = Math.sin(a); s.haut((i, j) => { const r = misch(0.42, 1.45, i / 6), dreh = misch(0.55, 1.12, i / 6), t = 0.36 + 0.10 * Math.sin((i / 6) * PI), u = (j / 3 - 0.5) * t, h = u * Math.sin(dreh) + 0.10 * (i / 6) ** 2, d = -u * Math.cos(dreh) - 0.05 * Math.cos((j / 3 - 0.5) * PI); return [ca * r - sa * h, sa * r + ca * h, d]; }, 6, 3, { stoff: ['#565c60', 0.34, 0.75, 0] }); }
  s.dreh(['#33383b', 0.45, 0.3, 0], [[0.44, -0.25], [0.43, 0], [0.34, 0.28], [0.18, 0.48], [0.001, 0.56]].reverse(), 0, 0, 0, 'z', 28);
  if (!grob) { const P = []; for (let i = 0; i <= 22; i++) { const t = i / 22, r = misch(0.08, 0.36, t), zz = misch(0.55, 0.26, t * t), a = t * 4.6; P.push([r * Math.cos(a), r * Math.sin(a), zz]); } s.draht(['#e8e8e4', 0.4, 0, 0], P, 0.035, 5); }
  return s.fertig();
}

/* ---------- Bugklappe: alles vor der Öffnung und unter dem Scharnier ---------- */
function klappe(grob) {
  const s = new Satz(), n = grob ? 12 : 26, k = grob ? 28 : 64, C = FLUG.schnitt, S = FLUG.bug - C, haut = (aus, werk, um) => { s.haut((i, j) => { const z = FLUG.bug - S * (i / n) ** 1.9, p0 = oben(FLUG.bug - z) > FLUG.achse ? phiBei(z, FLUG.achse) : 0; return schale(z - (aus ? 0.05 : 0), misch(p0, 2 * PI - p0, j / k), aus); }, n, k, { stoff: werk, um }); };
  haut(0, HAUT, true); glaetten(s.t[0]);
  if (!grob) { haut(-0.16, INNEN, false); // innen: Wanne mit Spanten und Randprofil
    const p0 = phiBei(C, FLUG.achse); for (const [d, a, b, w] of [[0.02, 0, -0.26, ['#7e8488', 0.5, 0.4, 0]], [0.03, -0.02, -0.07, GUMMI]]) s.haut((i, j) => schale(C + d, misch(p0, 2 * PI - p0, i / 60), j ? b : a), 60, 1, { stoff: w });
    for (const zz of [27.3, 28, 28.7, 29.3]) { const q = Math.max(0.2, phiBei(zz, FLUG.achse)); s.haut((i, j) => { const p = schale(zz + [-0.05, -0.05, 0.05, 0.05][j], misch(q, 2 * PI - q, i / 40), [-0.16, -0.3, -0.3, -0.16][j]); return p; }, 40, 3, { stoff: SPANT, knick: 30 }); } }
  const g = s.fertig(); g.translate(0, -FLUG.achse, -C); return g;
}

/* ---------- Laderaum ---------- */
export const LADERAUM = { vorn: 26.7, hinten: 9.7 };
const bogen = (z, a, ein = 0) => { const W = breit(FLUG.bug - z) - 0.24 - ein, sa = Math.sin(a); return [W * Math.cos(a), 5.5 + (sa > 0 ? 1.9 : 2.4) * (1 - ein / 2.2) * sa, z]; };
function raum() {
  const s = new Satz(), A0 = -PI / 6, A1 = PI + PI / 6, V = LADERAUM.vorn, H = LADERAUM.hinten, n = 23, k = 44;
  s.haut((i, j) => bogen(misch(V, H, i / n), misch(A0, A1, j / k)), n, k, { stoff: INNEN, um: true });
  for (let i = 0; i <= 18; i++) { const z = V - 0.35 - i * 0.88; s.haut((a, j) => bogen(z + [0.06, 0.06, -0.06, -0.06][j], misch(A0, A1, a / 44), [0, 0.15, 0.15, 0][j]), 44, 3, { stoff: SPANT, knick: 30 }); } // Spanten
  for (const a of [0.12, 0.42, 0.72, 1.02, 1.32]) for (const q of [a, PI - a]) for (let i = 0; i < 12; i++) s.strebe(SPANT, bogen(misch(V, H, i / 12), q, 0.05), bogen(misch(V, H, (i + 1) / 12), q, 0.05), 0.07); // Stringer
  s.spiegel(() => { for (let i = 0; i < 12; i++) { const a = misch(V, H, i / 12), b = misch(V, H, (i + 1) / 12); s.strebe(['#8b9396', 0.5, 0.5, 0], bogen(a, 0.55, 0.2), bogen(b, 0.55, 0.2), 0.055, 6); s.strebe(['#d6d0c2', 0.6, 0, 0], bogen(a, 0.66, 0.2), bogen(b, 0.66, 0.2), 0.035, 5); } for (let i = 0; i < 7; i++) { const p = bogen(V - 1.6 - i * 2.4, 1.15, 0.2); s.box(['#fff6e4', 0.5, 0, 0], p[0], p[1], p[2], 0.34, 0.06, 0.9, 0.02, 0, 0, -0.42); } });
  // Boden mit Rollenbahnen, Seitenschienen und Verriegelungen
  const B = FLUG.boden, L = V - H, M = (V + H) / 2; s.haut((i, j) => { const z = misch(V + 0.02, H, i / 12); return [(j * 2 - 1) * (bogen(Math.min(z, V), A0)[0] + 0.12), B, z]; }, 12, 1, { stoff: ['#878b8a', 0.5, 0.55, 5], um: false }); { const p0 = phiBei(V, B); s.haut((i, j) => { const p = schale(V - 0.02, misch(p0, 2 * PI - p0, i / 40), -0.01); return j ? p : [p[0], B - 0.02, V - 0.02]; }, 40, 1, { stoff: ['#6d7274', 0.55, 0.4, 4] }); } s.box(ALUB, 0, B - 0.09, V + 0.05, 4.1, 0.16, 0.14, 0.02);
  for (const x of [-1.3, -0.45, 0.45, 1.3]) { for (const d of [-0.17, 0.17]) s.box(ALUB, x + d, B + 0.035, M, 0.03, 0.09, L); for (let i = 0; i < 62; i++) s.rolle(['#b9bcbb', 0.24, 0.92, 0], x, B + 0.05, V - 0.12 - i * 0.27, 0.036, 0.3, 'x', 8); }
  s.spiegel(() => { s.box(ALUB, 1.92, B + 0.09, M, 0.07, 0.2, L); s.box(ALUB, 1.86, B + 0.2, M, 0.2, 0.035, L); for (let i = 0; i < 14; i++) s.box(['#4d5558', 0.5, 0.6, 0], 1.78, B + 0.1, V - 0.7 - i * 1.2, 0.13, 0.15, 0.22, 0.02); });
  s.haut((i, j) => { const p = bogen(H + 0.02, misch(A0, A1, j / 30)); return i ? p : [0, FLUG.boden - 0.05, H + 0.02]; }, 1, 30, { stoff: ['#a8a294', 0.7, 0, 0] });
  // Rahmen der Öffnung: Stirnfläche, Dichtung, Riegel
  const aus = (a) => { const [x, y] = bogen(V, a), sa = Math.sin(a), r = Math.atan2(x, y - 5.57); const q = schale(V, r, -0.01); return sa > 0 && q[1] > FLUG.achse ? [klemm(x * 1.06, -2.5, 2.5), FLUG.achse] : q; };
  const R = (t, a, d) => { const o = aus(a), i = bogen(V, a); return [misch(o[0], i[0], t), misch(o[1], i[1], t), V + d]; };
  s.haut((i, j) => R(j, misch(A0 - 0.25, A1 + 0.25, i / 70), 0), 70, 1, { stoff: ['#767c7f', 0.5, 0.45, 0], um: true }); { const D = (a, w, d) => { const [x, y] = bogen(V, a), l = Math.hypot(x, y - 5.5); return [x * (1 + w / l), 5.5 + (y - 5.5) * (1 + w / l), V + d]; }; s.haut((i, j) => D(misch(A0, A1, i / 70), [0, 0.015, 0.06, 0.075][j], [0, 0.05, 0.05, 0][j]), 70, 3, { stoff: GUMMI, um: true }); }
  for (let i = 0; i <= 26; i++) { const a = misch(A0 + 0.05, A1 - 0.05, i / 26), p = R(0.55, a, 0.03); s.box(i % 2 ? ['#a6abac', 0.35, 0.8, 0] : ['#3a4043', 0.5, 0.6, 0], ...p, 0.1, 0.17, 0.12, 0.02, 0, 0, a); }
  return s.fertig();
}

/* ---------- Fester Teil ---------- */
function zelle(grob) {
  const s = new Satz(), C = FLUG.schnitt, k = grob ? 32 : 72, n = grob ? 24 : 60;
  const zz = (i) => { const t = i / n; return t < 0.4 ? misch(C, 20, (t / 0.4)) : t < 0.62 ? misch(20, -9, (t - 0.4) / 0.22) : misch(-9, FLUG.heck + 0.06, (t - 0.62) / 0.38); };
  s.haut((i, j) => schale(zz(i), (j / k) * 2 * PI), n, k, { stoff: HAUT, ring: true, um: true }); glaetten(s.t.at(-1)); s.ei(TITAN, 0, 8.32, FLUG.heck + 0.1, 0.24, 0.48, 0.3, 12);
  // Cockpitdach vor der Öffnung, darunter die Scharnierkante
  const z1 = FLUG.bug - 1.765, m = grob ? 6 : 14; s.haut((i, j) => { const z = misch(z1, C, i / m), p = phiBei(z, FLUG.achse); return schale(z, misch(-p, p, j / 24)); }, m, 24, { stoff: HAUT, um: true }); glaetten(s.t.at(-1));
  s.haut((i, j) => { const z = misch(z1, C, i / m), p = phiBei(z, FLUG.achse); return [schale(z, p)[0] * (j - 1), FLUG.achse + 0.005, z]; }, m, 2, { stoff: ['#8a9092', 0.5, 0.3, 0] });
  // Scheiben: je Seite drei, mit Rahmen
  const F1 = [[1.2, 25, 7.62, 7.6, 8.32, 8.36], [27.5, 49, 7.6, 7.6, 8.36, 8.34], [51.5, 68, 7.62, 7.74, 8.33, 8.2]], g = PI / 180;
  s.spiegel(() => { for (const [a, b, ua, ub, oa, ob] of F1) for (const [r, aus, w] of [[1, 0.012, ['#70787b', 0.45, 0.4, 0]], [0, 0.022, ['#1c2529', 0.06, 0.25, 0]]]) { const da = r * 0.9, dy = r * 0.045; s.haut((i, j) => { const t = i / 8, v = j / 5, al = misch(a - da, b + da, t), yy = misch(misch(ua - dy, ub - dy, t), misch(oa + dy, ob + dy, t), v); return nase(al * g, yy, aus); }, 8, 5, { stoff: w, knick: 60 }); } });
  if (!grob) { // feine Fugen, Nase, Türen, Antennen, Schriftzug
    const FU = ['#8d9291', 0.6, 0, 0], L = [], O = []; for (let i = 0; i <= 60; i++) { const p0 = phiBei(C, FLUG.achse); L.push(schale(C, misch(p0, 2 * PI - p0, i / 60), 0.002)); O.push(nase(misch(-72, 72, i / 60) * g, FLUG.achse, 0.004)); } s.draht(FU, L, 0.018, 3); s.draht(FU, O, 0.016, 3);
    s.spiegel(() => { const T = (z0, z1, y0, y1) => { const P = [], W = (z, y) => schale(z, phiBei(z, y), 0.003); for (let i = 0; i <= 6; i++) P.push(W(z0, misch(y0, y1, i / 6))); for (let i = 1; i <= 4; i++) P.push(W(misch(z0, z1, i / 4), y1)); for (let i = 1; i <= 6; i++) P.push(W(z1, misch(y1, y0, i / 6))); for (let i = 1; i <= 4; i++) P.push(W(misch(z1, z0, i / 4), y0)); s.draht(FU, P, 0.022, 3); }; T(22.6, 21.5, 4.3, 6.3); T(16, 12.8, 2.95, 4.2); T(-14, -15.1, 4.3, 6.3); for (let i = 0; i < 3; i++) s.strebe(GRAU, schale(25.6 - i * 0.1, phiBei(25.6 - i * 0.1, 5.0 + i * 0.3), 0.0), schale(25.9 - i * 0.1, phiBei(25.9 - i * 0.1, 5.0 + i * 0.3), 0.16), 0.03, 5); });
    for (const [z, y] of [[12, 9.7], [-2, 9.7]]) s.haut((i, j) => [[0.03, 0, -0.03][j], y + i * 0.42, z + [0.0, 0.28 - i * 0.12, 0][j] - i * 0.25], 1, 2, { stoff: HAUT }).strebe(HAUT, [0, y, z], [0, y + 0.4, z - 0.2], 0.05);
    for (const k2 of [1, -1]) { s.feld('fluglinie'); s.haut((i, j) => { const z = misch(18.6, 7.2, i / 14), y = misch(6.95, 8.75, j / 6); return schale(z, k2 * phiBei(z, y), 0.006); }, 14, 6, { stoff: ['#e9e8e4', 0.3, 0, 6], um: k2 < 0, feld: 'fluglinie', uv: (i, j) => [k2 > 0 ? i / 14 : 1 - i / 14, j / 6] }); s.feld(null); glaetten(s.t.at(-1)); }
  }
  s.ei(['#dcdbd6', 0.34, 0, 3], 0, 3.15, 0.2, 3.05, 1.35, 9.2, grob ? 16 : 36); // Verkleidung am Flügel
  const mm = grob ? 8 : 16; s.spiegel(() => {
    const ST = [[2.2, 3.75, 9.6, 12.4, 0.135], [3.4, 3.88, 8.6, 11.3, 0.13], [6.5, 4.32, 6.4, 8.9, 0.122], [10, 4.82, 4.0, 7.0, 0.115], [15, 5.42, 0.6, 5.5, 0.108], [20, 5.98, -2.8, 4.3, 0.103], [25, 6.56, -6.2, 3.2, 0.1], [29.2, 7.12, -9.0, 2.35, 0.1], [30.4, 7.38, -9.9, 2.0, 0.1, 0.45], [31.15, 7.85, -10.6, 1.65, 0.1, 0.95], [31.6, 8.55, -11.4, 1.2, 0.1, 1.2], [31.85, 9.2, -12.1, 0.72, 0.1, 1.25]];
    tragflaeche(s, ST, mm, (i) => (i > 7 ? TEAL : FLAECHE)); s.strebe(FLAECHE, [31.85, 9.2, -12.2], [31.87, 9.23, -12.7], 0.05);
    // blanke Vorderkanten
    if (!grob) { const vor = (x, st) => { let i = 0; while (i < st.length - 2 && st[i + 1][0] < x) i++; const t = (x - st[i][0]) / (st[i + 1][0] - st[i][0]); return [0, 1, 2, 3, 4].map((q) => misch(st[i][q], st[i + 1][q], t)); }; for (const [a, b] of [[3.6, 9.2], [10.8, 29]]) s.haut((i, j) => { const x = misch(a, b, i / 16), q = vor(x, ST), p = profil(14, q[4]).slice(10, 19)[j]; return [x, q[1] + p[1] * q[3] * 1.02, q[2] - p[0] * q[3] + 0.012]; }, 16, 8, { stoff: ['#c9cac7', 0.24, 0.85, 0] });
      for (const x of [6.6, 13.6, 18.6, 23]) { const q = vor(x, ST); s.ei(FLAECHE, x, q[1] - q[3] * 0.055 - 0.1, q[2] - q[3] * 0.86, 0.17, 0.24, q[3] * 0.27, 12); } for (const x of [12.5, 17, 21.5]) { const q = vor(x, ST); s.strebe(['#8c9190', 0.6, 0, 0], [x, q[1] + 0.03, q[2] - q[3] * 0.72], [x + 4.2, q[1] + 0.03 + 4.2 * 0.115, q[2] - 4.2 * 0.68 - q[3] * 0.60], 0.02); } }
    tragflaeche(s, [[0.6, 7.6, -23.6, 6.2, 0.1], [4.5, 7.95, -26.3, 4.3, 0.095], [9.2, 8.4, -29.6, 2.3, 0.09], [9.7, 8.45, -30.3, 1.6, 0.06]], mm, FLAECHE); gondel(s, 10, 2.95, 9.4, grob);
  });
  tragflaeche(s, [[0, 9.2, -19.4, 10, 0.07], [0, 10.4, -21.6, 8.2, 0.09], [0, 14.2, -25.2, 5.9, 0.09], [0, 17.4, -28.2, 4.0, 0.085], [0, 17.75, -28.9, 3.0, 0.05]], mm, (i) => (i > 0 ? TEAL : HAUT), true); s.strebe(TEAL, [0, 17.75, -29.2], [0, 17.77, -31.5], 0.09);
  return s.fertig();
}

function fahrwerk() {
  const s = new Satz(), ST = ['#c9cbc9', 0.35, 0.35, 0], RAD = (x, y, z, r, b) => { s.dreh(GUMMI, [[r * 0.6, -b / 2], [r * 0.93, -b / 2], [r, -b * 0.3], [r, b * 0.3], [r * 0.93, b / 2], [r * 0.6, b / 2]], x, y, z, 'x', 28); s.dreh(['#c2c4c2', 0.4, 0.4, 0], [[r * 0.62, b * 0.36], [r * 0.42, b * 0.16], [r * 0.16, b * 0.4], [0.001, b * 0.42]].reverse(), x, y, z, 'x', 20); s.dreh(['#c2c4c2', 0.4, 0.4, 0], [[r * 0.62, -b * 0.36], [r * 0.42, -b * 0.16], [r * 0.16, -b * 0.4], [0.001, -b * 0.42]], x, y, z, 'x', 20); };
  RAD(-0.36, 0.55, 21.6, 0.55, 0.36); RAD(0.36, 0.55, 21.6, 0.55, 0.36); s.strebe(ST, [0, 0.55, 21.6], [0, 3.2, 21.3], 0.24, 14); s.strebe(CHROM, [0, 0.6, 21.6], [0, 1.5, 21.5], 0.17, 12); s.strebe(ST, [0, 1.6, 21.5], [0, 2.8, 23.2], 0.13, 8); s.rolle(ST, 0, 0.55, 21.6, 0.09, 0.9, 'x', 10); s.box(['#fff3dc', 0.2, 0, 0], 0, 1.9, 21.72, 0.6, 0.2, 0.12, 0.04);
  s.spiegel(() => { s.box(FLAECHE, 0.62, 2.0, 21.6, 0.05, 0.9, 2.3, 0.02, 0, 0, 0.18); for (const z of [-1.0, -2.8]) for (const x of [4.9, 6.0]) RAD(x, 0.72, z, 0.72, 0.52); s.strebe(ST, [5.45, 0.72, -0.8], [5.45, 0.72, -3.0], 0.3, 10); for (const z of [-1, -2.8]) s.rolle(ST, 5.45, 0.72, z, 0.12, 1.2, 'x', 10); s.strebe(ST, [5.45, 0.8, -1.9], [5.6, 4.2, -1.7], 0.38, 16); s.strebe(CHROM, [5.45, 0.8, -1.9], [5.5, 1.9, -1.83], 0.28, 14); s.strebe(ST, [5.5, 2.1, -1.8], [3.2, 3.6, -1.6], 0.17, 8); s.strebe(ST, [5.5, 1.5, -1.8], [5.5, 3.7, 0.4], 0.14, 8); s.box(FLAECHE, 6.15, 2.6, -1.8, 0.06, 1.9, 1.5, 0.02, 0, 0, -0.1); });
  return s.fertig();
}

const LAGER = new Map(), einmal = (name, tu) => { if (!LAGER.has(name)) LAGER.set(name, tu()); return LAGER.get(name); };
/* flugzeug(): Bug +z, Räder bei y = 0. grob = weit entfernt, fahrwerk = ausgefahren, laderaum = Innenraum mit bauen.
   userData: klappe(0..1) öffnet den Bug, raeder(an) zeigt das Fahrwerk, schaufeln(winkel). */
export function flugzeug({ B = null, grob = false, fahrwerk: raeder = true, laderaum = !grob, gegen } = {}) {
  const an = (m, tor = false) => (B ? B.anschliessen(m, { tor }) : m), g = new Group(), mat = an(stoff({ gegen })), beid = an(stoff({ side: DoubleSide, gegen })), innen = an(stoff({ side: DoubleSide }), true), v = grob ? 'g' : '', netz = (n, tu, m = mat, wo = g) => { const o = new Mesh(einmal(n, tu), m); o.castShadow = o.receiveShadow = true; wo.add(o); return o; };
  netz('zelle' + v, () => zelle(grob)); const k = netz('klappe' + v, () => klappe(grob)); k.position.set(0, FLUG.achse, FLUG.schnitt);
  const fan = [-10, 10].map((x) => { const o = netz('fan' + v, () => schaufelrad(grob), beid); o.position.set(x, 2.95, 9.4 - 1.35); return o; }), rad = netz('rad', fahrwerk); rad.visible = raeder; if (laderaum) netz('raum', raum, innen);
  g.userData = { klappe: (t) => { k.rotation.x = -t * 1.78; }, raeder: (t) => { rad.visible = t; }, schaufeln: (w) => { fan[0].rotation.z = w; fan[1].rotation.z = w + 0.1; }, fan, rad, klappenteil: k }; return g;
}

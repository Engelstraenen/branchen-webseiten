// Der Club: Halle mit Membrandach, Anbauten, Eingang, Terrasse. Maße aus OpenStreetMap, Höhen aus Fotos geschätzt.
import { BufferAttribute, BufferGeometry, Color, DoubleSide, Group, Mesh, PlaneGeometry, TorusGeometry } from 'three';
import { Sammler, stoff, klotz, versetzt, leinen, zeichneMittig, mix, zufall, rund, flaeche, CylinderGeometry } from './werk.js';

export const BODEN = 1.9;                 // Höhe der Terrasse
export const HALLE = [[-29.1, -18], [29.9, -18.2], [34.6, -14.2], [35.1, 13.4], [30.3, 18], [-29, 18], [-34.6, 14.2], [-35.1, -13.7]];
const TRAUFE = 8.4, SCHNITT = 4.6;
export const RIPPEN = [-29.5, -17.7, -5.9, 5.9, 17.7, 29.5];
const PROFIL = [[18.2, 0], [16.1, 3.0], [-10.8, 7.9], [-18.1, 0]]; // z, Höhe über Traufe: flach im Süden, steil im Norden
function dachhoehe(z) { for (let i = 0; i < 3; i++) { const [a, h] = PROFIL[i], [b, k] = PROFIL[i + 1]; if (z <= a && z >= b) return mix(h, k, (a - z) / (a - b)); } return 0; }

export function clubStoffe(B) {
  const blau = ['#1c3fc0', '#1b3bb4'];
  stoff('blau', ...blau, { roughness: 0.62 });
  stoff('blauHell', '#4a78c4', '#4470b8', { roughness: 0.5, metalness: 0.1 });   // Dachband und Rippen
  stoff('rippe', '#3d6cc0', '#3a66b4', { roughness: 0.42, metalness: 0.12 });
  stoff('blauFuge', '#1733a0', '#132c8c', { roughness: 0.7 });
  stoff('terrasse', '#d3cdc2', '#7d7871', { roughness: 0.92 });
  stoff('stufe', '#c4beb3', '#75706a', { roughness: 0.92 });
  stoff('weissLack', '#f6f6f4', '#dfe2e6', { roughness: 0.4 });
  stoff('stahl', '#a9aeb3', '#8d9298', { roughness: 0.38, metalness: 0.65 });
  stoff('schwarz', '#17171a', '#141416', { roughness: 0.5 });
  stoff('innenDunkel', '#1a1718', '#141011', { roughness: 0.9, gluehen: '#7a1512', gluehModell: 0, gluehNacht: 1.1 });
  stoff('glas', '#22304a', '#1a2438', { roughness: 0.12, metalness: 0.35 });
  stoff('rotLack', '#d7141e', '#d7141e', { roughness: 0.38 });
  stoff('sandstein', '#c9b48f', '#8d7c60', { roughness: 0.95 });
  stoff('luefter', '#d9dad8', '#a3a5a6', { roughness: 0.5, metalness: 0.3 });

  const naht = leinen(256, 1024, (c, b, h) => {
    c.fillStyle = '#fff'; c.fillRect(0, 0, b, h);
    for (let i = 0; i < 22; i++) { const y = (i + 0.5) / 22 * h; c.fillStyle = 'rgba(80,92,112,.30)'; c.fillRect(0, y, b, 2.4); c.fillStyle = 'rgba(255,255,255,.9)'; c.fillRect(0, y + 2.4, b, 2); }
    const g = c.createLinearGradient(0, 0, b, 0); g.addColorStop(0, 'rgba(70,82,104,.38)'); g.addColorStop(0.09, 'rgba(70,82,104,0)'); g.addColorStop(0.91, 'rgba(70,82,104,0)'); g.addColorStop(1, 'rgba(70,82,104,.38)');
    c.fillStyle = g; c.fillRect(0, 0, b, h);
  });
  const licht = leinen(128, 256, (c, b, h) => {
    c.fillStyle = '#000'; c.fillRect(0, 0, b, h);
    for (const [x, y, r, f] of [[64, 190, 150, 'rgba(255,232,204,.95)'], [58, 90, 130, 'rgba(255,238,224,.6)'], [70, 235, 80, 'rgba(255,206,170,.55)']]) { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, f); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, b, h); }
    for (let i = 0; i < 22; i++) { c.fillStyle = 'rgba(0,0,0,.28)'; c.fillRect(0, (i + 0.5) / 22 * h, b, 1.2); }
  });
  stoff('membran', '#bfc7d1', '#8d94a4', { map: naht, emissiveMap: licht, roughness: 0.36, metalness: 0.14, side: DoubleSide, gluehen: '#ffffff', gluehModell: 0.05, gluehNacht: 1.9 });

  // Wand mit rot-weiß-blau geschwungenen Streifen
  const streifen = leinen(2048, 512, (c, b, h) => {
    const r = zufall(51), f = ['#d3202a', '#f1f2f5', '#2b4fae', '#18286a', '#e9ebf0', '#7f9ed4', '#b8141f', '#ffffff'];
    c.fillStyle = '#23367c'; c.fillRect(0, 0, b, h);
    for (let i = 0; i < 190; i++) {
      const x = r() * b, w = 10 + r() * 34, k = (r() - 0.5) * 110, l = (r() - 0.5) * 110, s = (r() - 0.5) * 70;
      c.fillStyle = f[i % f.length]; c.globalAlpha = 0.9; c.beginPath(); c.moveTo(x, -10);
      c.bezierCurveTo(x + k, h * 0.33, x + l, h * 0.66, x + s, h + 10); c.lineTo(x + s + w * 0.5, h + 10);
      c.bezierCurveTo(x + l + w * 1.5, h * 0.66, x + k + w * 1.2, h * 0.33, x + w * 0.6, -10); c.fill();
    }
    c.globalAlpha = 1; for (let i = 1; i < 6; i++) { c.fillStyle = 'rgba(10,20,60,.35)'; c.fillRect(i * b / 6, 0, 3, h); }
  }, { wiederholen: [1, 1] });
  stoff('streifen', '#ffffff', '#ffffff', { map: streifen, roughness: 0.6, emissiveMap: streifen, gluehen: '#ffffff', gluehNacht: 0.12 });

  const schild = leinen(1024, 512, (c, b, h) => { c.fillStyle = '#0f0f12'; c.fillRect(0, 0, b, h); c.strokeStyle = '#3a3a40'; c.lineWidth = 8; c.strokeRect(6, 6, b - 12, h - 12); zeichneMittig(c, B.logoHell, b / 2, h / 2 + 4, 860); });
  stoff('schild', '#ffffff', '#ffffff', { map: schild, emissiveMap: schild, gluehen: '#ffffff', gluehModell: 0.3, gluehNacht: 0.5, roughness: 0.9 });

  const plakat = (nr) => leinen(1024, 512, (c, b, h) => {
    const g = c.createLinearGradient(0, 0, b, h); g.addColorStop(0, nr === 1 ? '#8e0d14' : '#15161c'); g.addColorStop(1, nr === 1 ? '#d7141e' : '#2c3a4e'); c.fillStyle = g; c.fillRect(0, 0, b, h);
    c.globalAlpha = nr === 1 ? 0.16 : 0.2; for (let i = 0; i < 16; i++) { c.fillStyle = '#fff'; c.beginPath(); c.moveTo(i * 90 - 240, h); c.lineTo(i * 90 - 214, h); c.lineTo(i * 90 + 90, 0); c.lineTo(i * 90 + 66, 0); c.fill(); }
    c.globalAlpha = 1; c.fillStyle = '#fff'; c.textBaseline = 'middle';
    if (nr === 0) zeichneMittig(c, B.logoHell, b / 2, h / 2, 640);
    if (nr === 1) { zeichneMittig(c, B.dreieckWeiss, 250, h / 2, 300); c.font = '800 104px Archivo'; c.fillText('JEDEN', 440, 196); c.fillText('SAMSTAG', 440, 316); }
    if (nr === 2) { c.font = '800 128px Archivo'; c.textAlign = 'center'; c.fillText('NACHTPALAST', b / 2, 200); zeichneMittig(c, B.wortWeiss, b / 2, 350, 520); }
  });
  for (let i = 0; i < 3; i++) { const t = plakat(i); stoff('plakat' + i, '#ffffff', '#ffffff', { map: t, emissiveMap: t, gluehen: '#ffffff', gluehNacht: 0.55, roughness: 0.5 }); }
  const blech = (f, d) => leinen(256, 256, (c, b, h) => { c.fillStyle = f; c.fillRect(0, 0, b, h); for (let i = 0; i < 8; i++) { c.fillStyle = d; c.fillRect(i * 32, 0, 5, h); c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(i * 32 + 5, 0, 4, h); } }, { wiederholen: [0.18, 0.18] });
  stoff('blechdach', '#dfe2df', '#7b8583', { map: blech('#ffffff', 'rgba(70,84,84,.34)'), roughness: 0.55, metalness: 0.1 });
}

function schildflaeche(b, h) { return new PlaneGeometry(b, h); }

function membran() {
  const g = [], nz = 44;
  const bauen = (punkt, nt) => {
    const pos = [], uv = [], idx = [];
    for (let j = 0; j <= nz; j++) for (let i = 0; i <= nt; i++) { const t = i / nt, v = j / nz; pos.push(...punkt(t, v)); uv.push(t, 1 - v); if (i && j) { const a = j * (nt + 1) + i, b = a - 1, c = a - nt - 1, d = c - 1; idx.push(d, b, a, d, a, c); } }
    const q = new BufferGeometry(); q.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3)); q.setAttribute('uv', new BufferAttribute(new Float32Array(uv), 2)); q.setIndex(idx); q.computeVertexNormals(); return q;
  };
  // Stützstellen so, dass Knick und First genau getroffen werden
  const zv = (v) => (v < 0.1 ? mix(18.2, 16.1, v / 0.1) : v < 0.78 ? mix(16.1, -10.8, (v - 0.1) / 0.68) : mix(-10.8, -18.1, (v - 0.78) / 0.22));
  for (let r = 0; r < 5; r++) g.push(bauen((t, v) => { const z = zv(v), f = Math.pow(Math.abs(2 * t - 1), 1.75); return [mix(RIPPEN[r], RIPPEN[r + 1], t), TRAUFE + dachhoehe(z) * mix(0.24, 1, f), z]; }, 20));
  // Stirnseiten: von der letzten Rippe hinunter zur abgeschrägten Traufe
  for (const s of [1, -1]) {
    const rand = s > 0 ? [[30.3, 18.2], [35.4, 13.5], [34.9, -14.3], [29.9, -18.3]] : [[-29, 18.2], [-34.9, 14.3], [-35.4, -13.8], [-29.1, -18.2]];
    const grenze = [0, 0.14, 0.86, 1];
    const aussen = (v) => { for (let i = 0; i < 3; i++) if (v <= grenze[i + 1] + 1e-6) { const k = (v - grenze[i]) / (grenze[i + 1] - grenze[i]); return [mix(rand[i][0], rand[i + 1][0], k), mix(rand[i][1], rand[i + 1][1], k)]; } return rand[3]; };
    const q = bauen((t, v) => { if (s < 0) t = 1 - t; const z = zv(v), a = aussen(v), h = dachhoehe(z); return [mix(29.5 * s, a[0], t), TRAUFE + h * Math.pow(1 - t, 1.22), mix(z, a[1], t)]; }, 12);
    g.push(q);
  }
  return g;
}

export function club() {
  const fest = new Group(), deckel = new Group();
  const S = new Sammler(), D = new Sammler();

  // Hallenwände: unterer Teil bleibt stehen, oberer Teil geht mit dem Dach nach oben
  const innen = versetzt(HALLE, 0.55);
  S.roh('blau', klotz(HALLE, SCHNITT, { loch: innen, kante: 0.05 }));
  D.roh('blau', klotz(HALLE, TRAUFE - 0.7 - SCHNITT, { y: SCHNITT, loch: innen, kante: 0 }));
  // Dachband mit Überstand, oben schräg abgesetzt
  const band1 = versetzt(HALLE, -0.75), band2 = versetzt(HALLE, -0.42);
  D.roh('blauHell', klotz(band1, 0.95, { y: TRAUFE - 0.95, loch: versetzt(HALLE, 0.5), kante: 0.08 }));
  D.roh('rippe', klotz(band2, 0.34, { y: TRAUFE - 0.02, loch: versetzt(HALLE, 0.7), kante: 0.06 }));
  D.roh('blauFuge', klotz(versetzt(HALLE, -0.3), 0.18, { y: TRAUFE - 1.12, loch: versetzt(HALLE, 0.4), kante: 0 }));
  // Rippen
  for (const x of RIPPEN) {
    for (let i = 0; i < 3; i++) {
      const [z1, h1] = PROFIL[i], [z2, h2] = PROFIL[i + 1], o = 0.16;
      D.strebe('rippe', [x, TRAUFE + h1 + o, z1], [x, TRAUFE + h2 + o, z2], 0.62, 0.7);
      D.strebe('blauHell', [x, TRAUFE + h1 + o + 0.36, z1], [x, TRAUFE + h2 + o + 0.36, z2], 0.1, 0.95);
    }
    for (const [z, h] of PROFIL.slice(1, 3)) D.dazu('rippe', rund(0.74, 0.8, 0.8, 0.1), x, TRAUFE + h + 0.2, z);
    D.kasten('rippe', 0.95, 1.1, 0.9, x, TRAUFE - 0.7, 18.35); D.kasten('rippe', 0.95, 1.1, 0.9, x, TRAUFE - 0.7, -18.3);
    // Lüfterkasten knapp unter der Spitze
    const zl = -8.9, hl = TRAUFE + dachhoehe(zl) + 0.35;
    D.kasten('stahl', 1.1, 0.4, 1.3, x, hl, zl, 0, 0.03); D.kasten('luefter', 1.5, 1.15, 1.75, x, hl + 0.36, zl, 0, 0.08); D.kasten('stahl', 1.7, 0.14, 1.95, x, hl + 1.5, zl, 0, 0.04);
  }
  for (const g of membran()) D.roh('membran', g);

  // Ostwand: Fugen, drei große Plakate, Strahler
  const ost = (z) => (z > 13.4 || z < -14.2 ? null : mix(35.1, 34.6, (13.4 - z) / 27.6));
  for (const z of [13.2, 4, -4.8, -13.9]) { D.kasten('blauFuge', 0.16, 3, 0.18, ost(z) + 0.05, SCHNITT, z, 0, 0.02); S.kasten('blauFuge', 0.16, 2.7, 0.18, ost(z) + 0.05, BODEN, z, 0, 0.02); }
  [[8.6, 0], [-0.4, 1], [-9.3, 2]].forEach(([z, n]) => {
    D.kasten('schwarz', 0.14, 2.5, 5, ost(z) + 0.1, 4.78, z, 0, 0.04);
    D.dazu('plakat' + n, schildflaeche(4.8, 2.3), ost(z) + 0.19, 6.03, z, Math.PI / 2);
    for (const d of [-1.6, 1.6]) { D.kasten('stahl', 0.5, 0.06, 0.06, ost(z) + 0.35, 7.36, z + d, 0, 0); D.kasten('luefter', 0.24, 0.16, 0.42, ost(z) + 0.62, 7.24, z + d, 0, 0.03); }
  });
  // Südostecke: weiße Doppeltür mit Oberlicht
  const wx = 32.7, wz = 15.7, wr = Math.atan2(0.692, 0.722);
  S.dazu('weissLack', rund(2.1, 2.5, 0.12, 0.03), wx + 0.02, BODEN + 1.25, wz + 0.02, wr); S.dazu('blauFuge', rund(0.07, 2.3, 0.16, 0.01), wx + 0.03, BODEN + 1.2, wz + 0.03, wr);

  /* Südanbau mit Eingang (Ostseite) */
  const T1 = 25.0, T2 = 28.3, TH = BODEN + 2.75, AH = BODEN + 4.0;
  S.roh('blau', klotz([[-29, 18.3], [30.3, 18.3], [30.4, T1], [26, T1], [26, T2], [30.4, T2], [30.4, 28.8], [-29, 28.8]], AH, { kante: 0.08 }));
  S.kasten('blau', 4.4, AH - TH, T2 - T1 + 0.02, 28.2, TH, (T1 + T2) / 2, 0, 0);
  S.kasten('innenDunkel', 0.1, 2.8, T2 - T1, 26.1, BODEN, (T1 + T2) / 2, 0, 0); S.kasten('innenDunkel', 4.2, 0.04, T2 - T1, 28.2, BODEN + 0.01, (T1 + T2) / 2, 0, 0);
  S.kasten('innenDunkel', 4.2, 2.7, 0.06, 28.2, BODEN, T1 + 0.03, 0, 0); S.kasten('innenDunkel', 4.2, 2.7, 0.06, 28.2, BODEN, T2 - 0.03, 0, 0);
  S.roh('blechdach', flaeche([[-28.4, 18.9], [29.8, 18.9], [29.8, 28.2], [-28.4, 28.2]], AH + 0.05));
  for (let i = 0; i < 6; i++) S.kasten('luefter', 1.6, 0.8, 1.2, -24 + i * 9.4, AH, 23 + (i % 2) * 2.4, 0, 0.08);
  // Streifenwand: neben und über den Türen
  const wand = (z1, z2, y1, y2, x, uv) => { const g = schildflaeche(z2 - z1, y2 - y1), u = g.attributes.uv; for (let i = 0; i < 4; i++) u.setXY(i, mix(uv[0], uv[1], u.getX(i)), mix((y1 - BODEN) / 4, (y2 - BODEN) / 4, u.getY(i))); S.dazu('streifen', g, x, (y1 + y2) / 2, (z1 + z2) / 2, Math.PI / 2); };
  wand(18.35, T1, BODEN, AH - 0.05, 30.42, [0.45, 1]); wand(T1, 28.8, TH, AH - 0.05, 30.42, [0.16, 0.45]); wand(T2, 28.8, BODEN, TH, 30.42, [0.12, 0.16]);
  S.kasten('blauHell', 0.35, 0.16, 10.6, 30.35, AH - 0.04, 23.55, 0, 0.03);
  // Verglaste blaue Türen, die mittlere steht offen
  for (const z of [T1 + 0.06, 25.85, 27.45, T2 - 0.06]) S.kasten('blau', 0.16, 2.75, 0.13, 30.36, BODEN, z, 0, 0.02);
  S.kasten('blau', 0.18, 0.16, T2 - T1, 30.36, BODEN + 2.05, 26.65, 0, 0.02);
  for (const z of [(T1 + 25.85) / 2, (27.45 + T2) / 2]) { S.kasten('glas', 0.05, 2.7, 0.75, 30.34, BODEN, z, 0, 0); S.kasten('blau', 0.1, 0.12, 0.8, 30.36, BODEN, z, 0, 0); }
  S.kasten('glas', 0.05, 0.6, T2 - T1 - 0.2, 30.34, BODEN + 2.15, 26.65, 0, 0);
  const fluegel = [[25.92, -1], [27.38, 1]].map(([z, ri]) => { const F = new Sammler(), g = new Group(); F.kasten('glas', 0.68, 2, 0.05, 0.36, 0, 0, 0, 0); F.kasten('blau', 0.06, 2, 0.08, 0.69, 0, 0, 0, 0.01); F.kasten('blau', 0.68, 0.12, 0.07, 0.36, 0, 0, 0, 0.01); F.netze(g); g.position.set(30.4, BODEN + 0.03, z); g.userData.ri = ri; return g; });
  // Vordach mit schwarzem Schild und echtem Logo
  const VZ1 = 22.3, VZ2 = 30.4;
  S.dazu('blechdach', rund(2.62, 0.12, VZ2 - VZ1, 0.03), 31.72, BODEN + 3.02, (VZ1 + VZ2) / 2, 0, 0, -0.125);
  S.kasten('stahl', 0.12, 0.26, VZ2 - VZ1 + 0.1, 33.0, BODEN + 2.7, (VZ1 + VZ2) / 2, 0, 0.03); S.kasten('blau', 0.16, 0.16, VZ2 - VZ1, 32.7, BODEN + 2.62, (VZ1 + VZ2) / 2, 0, 0.02);
  for (const z of [VZ1 + 0.2, VZ2 - 0.2]) S.zyl('blau', 0.07, 2.65, 32.7, BODEN, z);
  S.kasten('schwarz', 0.4, 2.5, 5, 31.9, BODEN + 3.02, 26.65, 0, 0.05);
  S.dazu('schild', schildflaeche(4.8, 2.4), 32.12, BODEN + 4.27, 26.65, Math.PI / 2);
  for (const z of [24.8, 28.5]) S.strebe('stahl', [31.7, BODEN + 5, z], [30.4, BODEN + 3.9, z], 0.07, 0.07);
  // Seitenwand mit Streifen, Pfeiler, Sandsteinbogen
  S.kasten('blau', 0.3, 3.5, 5, 30.25, BODEN, 31.3, 0, 0.03); wand(28.8, 33.7, BODEN, BODEN + 3.45, 30.42, [0, 0.16]);
  S.kasten('blau', 4.4, 3.5, 0.3, 32.5, BODEN, 33.85, 0, 0.03);
  for (const [z, r] of [[33.69, Math.PI], [34.01, 0]]) { const g = schildflaeche(4.3, 3.4), u = g.attributes.uv; for (let i = 0; i < 4; i++) u.setXY(i, 0.2 + u.getX(i) * 0.24, u.getY(i) * 0.85); S.dazu('streifen', g, 32.45, BODEN + 1.72, z, r); }
  S.kasten('blau', 1.0, 3.9, 0.9, 35.05, BODEN, 33.85, 0, 0.06);
  S.kasten('sandstein', 0.7, 1.9, 0.6, 31.3, BODEN, 29.6, 0, 0.1); S.kasten('sandstein', 0.7, 1.9, 0.6, 31.3, BODEN, 31.8, 0, 0.1); S.dazu('sandstein', new TorusGeometry(1.1, 0.3, 8, 14, Math.PI), 31.3, BODEN + 1.85, 30.7, Math.PI / 2);

  /* Terrasse mit blauer Stützmauer */
  const N = -10, SU = 37.3, R = 39;
  S.roh('terrasse', flaeche([[30.4, 18], [35, 13.4], [34.6, N], [R - 0.2, N], [R - 0.2, SU], [1.5, SU], [1.5, 28.8], [30.4, 28.8]], BODEN));
  S.roh('blau', klotz([[34, N], [R, N], [R, SU], [30.6, SU], [30.6, 17], [34, 13]], BODEN - 0.03, { kante: 0 })); S.roh('stufe', klotz([[30.6, SU], [1.5, SU], [1.5, 28.6], [30.6, 28.6]], BODEN - 0.03, { kante: 0 }));
  S.kasten('blau', 0.34, 0.42, SU - N, R - 0.17, BODEN - 0.02, (N + SU) / 2, 0, 0.03);
  const luecken = [[-7.5, -5], [-3.5, -1], [1.5, 4], [11.5, 14.5], [18, 21.2], [23.6, 26.6], [29.2, 31.6]]; let von = N;
  for (const [a, b] of [...luecken, [SU, SU]]) {
    if (a > von) S.kasten('blau', 0.34, 1.0, a - von, R - 0.17, BODEN, (von + a) / 2, 0, 0.04);
    if (b > a) { const m = (a + b) / 2; for (const y of [0.55, 0.78, 1.0]) S.kasten('stahl', 0.05, 0.05, b - a, R - 0.17, BODEN + y - 0.05, m, 0, 0); for (let i = 0; i <= 8; i++) S.kasten('stahl', 0.035, 0.6, 0.035, R - 0.17, BODEN + 0.4, mix(a + 0.05, b - 0.05, i / 8), 0, 0); }
    von = b;
  }
  S.kasten('blauFuge', 0.05, 0.07, SU - N, R + 0.01, 1.35, (N + SU) / 2, 0, 0); for (let z = N + 4; z < SU; z += 6.6) S.kasten('blauFuge', 0.05, 2.6, 0.06, R + 0.01, 0.05, z, 0, 0);
  for (const z of [27, 9, -6]) { S.kasten('schwarz', 0.06, 0.5, 1.2, R + 0.02, 0.75, z, 0, 0); S.kasten('stahl', 0.1, 0.08, 1.35, R + 0.03, 0.68, z, 0, 0); }
  // Südrand der Terrasse; hinter der Treppe offen
  S.kasten('blau', 5, 1.0, 0.3, 33.05, BODEN, SU - 0.15, 0, 0.03); S.kasten('stufe', 29.1, 0.3, 0.3, 16, BODEN, SU - 0.15, 0, 0.03);
  // Treppen links (Süden) und rechts (Norden), beide längs zur Straße
  const treppe = (z0, dir) => { const n = 9, a = 0.44; for (let i = 0; i < n; i++) S.kasten('stufe', 3.1, BODEN * (n - i) / (n + 0.0) - BODEN / n * 0.0, a + 0.02, 37.2, 0, z0 + dir * (i + 0.5) * a, 0, 0.02);
    const l = n * a; S.kasten('blau', 0.3, 1.0, l + 0.3, 38.85, 0, z0 + dir * l / 2, 0, 0.03);
    for (const x of [35.72, 38.72]) { S.strebe('stahl', [x, BODEN + 0.95, z0], [x, 0.95, z0 + dir * l], 0.06, 0.06, 8); for (let i = 0; i <= 3; i++) { const t = i / 3; S.zyl('stahl', 0.028, 1, x, BODEN * (1 - t) - 0.03, z0 + dir * l * t, 8); } } };
  treppe(SU, 1); treppe(N, -1);
  S.kasten('blau', 0.3, 2.9, 4.2, 35.5, 0, SU + 2.1, 0, 0.03);
  // Zwei große Werbetafeln an der Stützmauer (eigene Motive)
  for (const [z, n] of [[34.9, 1], [30.4, 0]]) { S.kasten('stahl', 0.22, 2.55, 4.3, R + 0.13, 0.25, z, 0, 0.05); S.dazu('plakat' + n, schildflaeche(4.05, 2.3), R + 0.255, 1.52, z, Math.PI / 2); }

  /* Nordanbauten */
  S.roh('blau', klotz([[-29.1, -18.4], [-29.2, -28.9], [16.6, -29.1], [16.6, -40.9], [29.7, -40.9], [29.8, -18.4]], 5.2, { kante: 0.08 }));
  S.roh('blechdach', flaeche([[-28.6, -18.9], [-28.7, -28.4], [17.1, -28.6], [17.1, -40.4], [29.2, -40.4], [29.3, -18.9]], 5.25));
  S.roh('blau', klotz([[30, -18.6], [37.2, -17], [37.2, -47], [30, -47]], 4.1, { kante: 0.08 }));
  S.roh('blechdach', flaeche([[30.4, -19], [37.6, -17.4], [37.6, -46.7], [30.4, -46.7]], 4.2)); S.kasten('blauHell', 0.5, 0.2, 30, 37.35, 4.05, -32, 0, 0.03);
  for (const [z, n] of [[-24.4, 2], [-29.6, 1]]) { S.kasten('stahl', 0.2, 2.6, 4.7, 37.32, 0.7, z, 0, 0.05); S.dazu('plakat' + n, schildflaeche(4.4, 2.3), 37.44, 2.0, z, Math.PI / 2); }
  S.kasten('blauFuge', 0.1, 2.6, 3, 37.22, 0.3, -36.5, 0, 0.02); for (let i = 0; i < 5; i++) S.kasten('luefter', 1.5, 0.9, 1.5, -22 + i * 10, 5.2, -23.5 - (i % 2) * 2, 0, 0.08);
  for (const z of [-41, -44.2]) S.kasten('weissLack', 5.8, 2.4, 2.6, 33.6, 4.2, z, 0, 0.08);

  const festNetze = S.netze(fest), deckNetze = D.netze(deckel);
  fest.add(...fluegel); return { fest, deckel, festNetze, deckNetze, fluegel };
}

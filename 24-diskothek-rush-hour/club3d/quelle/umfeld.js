// Umgebung: Straße mit Brücke, Gleise, Zug, Turm und Bürobau, Mietstation, Häuser aus OSM, Bäume, Laternen.
import { AdditiveBlending, BoxGeometry, BufferAttribute, BufferGeometry, Color, Group, IcosahedronGeometry, InstancedMesh, Matrix4, Mesh, MeshBasicMaterial, MeshStandardMaterial, PlaneGeometry } from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { Sammler, stoff, holStoff, klotz, versetzt, flaeche, band, strecke, leinen, zufall, mix, weich, klemme, buckel, rund, zeichneMittig, CylinderGeometry } from './werk.js';
import { BAUTEN, WEGE } from './daten.js';

// Straßenachse: gerade am Club entlang, im Süden biegt sie nach Westen
const ACHSE = [[-170, 53], [-116, 52.3], [-51, 52], [69, 51.8], [85, 49.4], [100.8, 42.2], [115.7, 32.6], [157.9, 4.7], [200, -23]];
export function strasseX(z) { for (let i = 1; i < ACHSE.length; i++) if (z <= ACHSE[i][0]) { const [a, x] = ACHSE[i - 1], [b, y] = ACHSE[i]; return mix(x, y, klemme((z - a) / (b - a))); } return -23; }
const strG = (() => { const t = []; for (let z = -170; z <= 200; z += 2) { let s = 0; for (let d = -8; d <= 8; d += 2) s += strasseX(z + d); t.push(s / 9); } return (z) => { const i = klemme((z + 170) / 2, 0, 184.99), k = Math.floor(i); return mix(t[k], t[k + 1], i - k); }; })();
export const spur = (z) => strG(z) - 52;

function fenster(m, an) {
  m.onBeforeCompile = (s) => {
    s.uniforms.uNacht = an;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vOrt; varying vec3 vNo;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvOrt=(modelMatrix*vec4(position,1.)).xyz; vNo=normalize(mat3(modelMatrix)*normal);');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vOrt; varying vec3 vNo; uniform float uNacht;\nfloat wuerfel(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}')
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        if(abs(vNo.y)<.3){ float u=abs(vNo.x)>abs(vNo.z)?vOrt.z:vOrt.x; vec2 c=vec2(u/3.2,(vOrt.y-.7)/3.1), f=fract(c); vec2 r=smoothstep(vec2(.24,.24),vec2(.27,.27),f)*(1.-smoothstep(vec2(.73,.70),vec2(.76,.73),f));
          float w=r.x*r.y*step(0.,c.y); float h=wuerfel(floor(c)+floor(vOrt.xz/19.)*7.); diffuseColor.rgb*=1.-w*mix(.20,.72,uNacht);
          totalEmissiveRadiance+=w*uNacht*step(.80,h)*mix(vec3(1.,.66,.34),vec3(.86,.88,1.),step(.95,h))*(.35+h*.45); }`);
  };
  m.customProgramCacheKey = () => 'fenster';
}

export function umfeld(B, uNacht) {
  const g = new Group(), S = new Sammler();
  stoff('grund', '#e6e1d7', '#3b3a38', { roughness: 0.96 });
  stoff('hof', '#dcd6cb', '#444240', { roughness: 0.95 });
  stoff('wiese', '#dcdccd', '#2b3226', { roughness: 1 });
  stoff('asphalt', '#cbc6bd', '#2b2b2e', { roughness: 0.9 });
  stoff('gehweg', '#e9e5dc', '#5b5853', { roughness: 0.92 });
  stoff('bord', '#f4f1ea', '#807c76', { roughness: 0.85 });
  stoff('strich', '#fbfaf6', '#b9b7b1', { roughness: 0.8 });
  const stein = leinen(256, 256, (c, b, h) => { const r = zufall(3); c.fillStyle = '#b9b2a6'; c.fillRect(0, 0, b, h); for (let j = 0; j < 12; j++) for (let i = 0; i < 9; i++) { const t = 214 + r() * 41; c.fillStyle = `rgb(${t},${t - 4},${t - 12})`; c.beginPath(); c.roundRect(i * 28.4 + (j % 2 ? -14 : 0) + 1.5, j * 21.33 + 1.5, 25.4, 18.3, 5); c.fill(); } }, { wiederholen: [1.4, 0.45] });
  stoff('pflaster', '#e2dbce', '#6b665d', { map: stein, roughness: 0.92 });
  stoff('schotter', '#d3ccc0', '#37342f', { roughness: 1 });
  stoff('schiene', '#a49f98', '#6d6a66', { roughness: 0.4, metalness: 0.6 });
  stoff('schwelle', '#c0b9ad', '#2c2825', { roughness: 1 });
  stoff('beton', '#e4e0d7', '#6a6762', { roughness: 0.9 });
  fenster(stoff('haus', '#f1eee8', '#77726b', { roughness: 0.85 }), uNacht); fenster(stoff('hausB', '#e9e4da', '#5f5a55', { roughness: 0.85 }), uNacht);
  stoff('halleGrau', '#ece8df', '#565350', { roughness: 0.85 }); stoff('dach', '#e4dfd5', '#454341', { roughness: 0.9 }); stoff('dachB', '#d9d3c8', '#3b3837', { roughness: 0.9 });
  const rillen = (f) => leinen(128, 32, (c, b, h) => { c.fillStyle = '#fff'; c.fillRect(0, 0, b, h); for (let i = 0; i < 8; i++) { c.fillStyle = f; c.fillRect(i * 16, 0, 6, h); } }, { wiederholen: [0.7, 0.7] });
  stoff('turm', '#dfd0c6', '#785a48', { map: rillen('rgba(96,58,44,.30)'), roughness: 0.8 }); stoff('turmHell', '#e7dad1', '#94705a', { map: rillen('rgba(120,70,54,.24)'), roughness: 0.8 });
  stoff('turmDach', '#d9d0c8', '#3d3331', { roughness: 0.9 });
  stoff('lack', '#f5f3ee', '#b8babd', { roughness: 0.35 }); stoff('reifen', '#3a3a3c', '#111113', { roughness: 0.9 }); stoff('scheibe', '#6f7780', '#10151d', { roughness: 0.12, metalness: 0.3 });
  stoff('laterne', '#fff6e2', '#ffe3b0', { gluehen: '#ffd79a', gluehModell: 0, gluehNacht: 3.2 });
  stoff('rotweiss', '#ffffff', '#ffffff', { map: leinen(16, 64, (c) => { c.fillStyle = '#fff'; c.fillRect(0, 0, 16, 64); c.fillStyle = '#d7141e'; c.fillRect(0, 0, 16, 20); c.fillRect(0, 40, 16, 12); }), roughness: 0.6 });

  /* Boden: Süden und Norden, dazwischen der Gleiseinschnitt */
  S.roh('grund', flaeche([[-230, -57], [230, -57], [230, 230], [-230, 230]], 0)); S.roh('wiese', flaeche([[-230, -230], [230, -230], [230, -101], [-230, -101]], 0));
  S.roh('schotter', flaeche([[-230, -98], [230, -98], [230, -60], [-230, -60]], -3.2));
  const hang = (z1, y1, z2, y2) => { const q = new BufferGeometry(); q.setAttribute('position', new BufferAttribute(new Float32Array([-230, y1, z1, 230, y1, z1, -230, y2, z2, 230, y2, z2]), 3)); q.setIndex([0, 2, 1, 1, 2, 3]); q.computeVertexNormals(); if (q.attributes.normal.getY(0) < 0) { q.setIndex([0, 1, 2, 1, 3, 2]); q.computeVertexNormals(); } return q; };
  S.roh('wiese', hang(-57, 0, -60.5, -3.2)); S.roh('wiese', hang(-97.5, -3.2, -101, 0));
  const gleise = [-62.6, -66.8, -71.4, -75.8, -82.5, -88.5];
  const schwelle = new Matrix4(), schw = [];
  for (const z of gleise) { for (const d of [-0.72, 0.72]) S.kasten('schiene', 420, 0.16, 0.09, 0, -3.02, z + d, 0, 0); S.kasten('schotter', 420, 0.16, 3.4, 0, -3.2, z, 0, 0); for (let x = -120; x < 130; x += 0.9) schw.push([x, z]); }
  for (let x = -110; x < 130; x += 44) { for (const z of [-64.7, -79.2, -92]) { S.zyl('stahl', 0.13, 7.2, x, -3.2, z, 8); S.strebe('stahl', [x, 3.4, z], [x, 3.6, z - 3.4], 0.08, 0.08); } }

  /* Straße Im Spähenfelde */
  const zN = 185, achse = (dx) => Array.from({ length: 178 }, (_, i) => { const z = -170 + i * 2; return [strG(z) + dx, z]; });
  S.roh('asphalt', band(achse(0.35), 13.4, 0.035, buckel));
  S.roh('gehweg', band(achse(9.1).filter((p) => p[1] < 80), 3.6, 0.13, buckel)); S.roh('bord', band(achse(7.2).filter((p) => p[1] < 80), 0.24, 0.15, buckel));
  // Westseite: Gehweg vor dem Club, Pflasterbucht, Bordstein
  S.roh('gehweg', band(achse(-11.2).filter((p) => p[1] <= -14), 4.1, 0.03, buckel)); S.roh('gehweg', band(achse(-11.3).filter((p) => p[1] >= -14 && p[1] < 82), 3.7, 0.03, buckel));
  S.roh('bord', band(achse(-9.3).filter((p) => p[1] < 80), 0.22, 0.045, buckel));
  S.roh('pflaster', band(achse(-7.8).filter((p) => p[1] >= -26 && p[1] <= 30), 2.9, 0.03, buckel)); S.roh('gehweg', band(achse(-7.8).filter((p) => p[1] >= 30 && p[1] < 80), 2.9, 0.025, buckel)); S.roh('gehweg', band(achse(-7.8).filter((p) => p[1] <= -26), 2.9, 0.025, buckel));
  const strich = (dx, l, frei, b, von, bis) => { for (let z = von; z < bis; z += l + frei) S.roh('strich', band([[strG(z) + dx, z], [strG(z + l) + dx, z + l]], b, 0.05, buckel)); };
  strich(-3, 3, 4.6, 0.16, -140, 80); strich(3.65, 3, 4.6, 0.16, -140, 80); strich(0.2, 5, 2.4, 0.14, -140, 80); strich(0.52, 5, 2.4, 0.14, -140, 80); strich(-6.35, 200, 1, 0.14, -112, -26);
  S.roh('gehweg', flaeche([[29, -9], [38.95, -9], [38.95, -36], [36.8, -36], [36.8, -17.2], [29.6, -18.8]], 0.03)); S.roh('gehweg', band(achse(-14.15).filter((p) => p[1] <= -34 && p[1] >= -58), 2.4, 0.026, buckel));
  // Brücke
  S.roh('beton', band(strecke([52, -102], [52, -55], 24), 21, 0.01, (z) => buckel(z))); 
  for (const x of [41.6, 62.8]) { for (let i = 0; i < 24; i++) { const z = -103 + i * 2.05; S.kasten('beton', 0.35, 1.9, 2.1, x, buckel(z) - 0.95, z, 0, 0); } }
  for (const z of [-60.2, -69.1, -79.2, -97.6]) S.kasten('beton', 21, buckel(z) + 2.4, 1.1, 52, -3.2, z, 0, 0.05);
  // Nebenwege
  WEGE.forEach((w, i) => S.roh('asphalt', band(w.p, w.b, 0.012 + (i % 5) * 0.003)));
  S.roh('hof', flaeche([[-30, -57], [29.5, -57], [29.5, -29], [-30, -29]], 0.02)); S.roh('hof', flaeche([[8, 57], [39, 57], [39, 80], [8, 80]], 0.02)); S.roh('hof', flaeche([[0, 38], [40, 38], [40, 57], [0, 57]], 0.024));

  /* Poller, Haltestelle, Taxischild, Papierkorb, Litfaßsäule */
  for (let k = -9; k < 34; k++) { const z = k * 2.2, x = 42.3 + spur(z); if (z > 78) break; if (Math.abs(z - 4.4) < 0.3) continue; if (z > 24 && k % 3 === 0) S.dazu('rotweiss', new CylinderGeometry(0.055, 0.055, 1.05, 10), x, 0.56, z); else S.zyl('weissLack', 0.05, 1.05, x, 0.03, z, 10); }
  S.zyl('rotLack', 0.055, 3.7, 42.3, 0.03, 4.4, 10); S.kasten('weissLack', 0.62, 0.72, 0.1, 42.3, 3.1, 4.4, Math.PI / 2, 0.03); S.kasten('rotLack', 0.64, 0.2, 0.12, 42.3, 3.55, 4.4, Math.PI / 2, 0.02); S.kasten('weissLack', 0.5, 0.42, 0.24, 42.3, 1.35, 4.4, Math.PI / 2, 0.03);
  S.zyl('stahl', 0.2, 0.75, 42.35, 0.35, 0.95, 12); S.zyl('stahl', 0.04, 1.1, 42.35, 0.03, 0.95, 8);
  S.zyl('stahl', 0.045, 2.9, 42.3, 0.03, -20.9, 8); S.kasten('blau', 0.07, 0.8, 0.6, 42.3, 2.2, -20.9, 0, 0.02);
  const saeule = leinen(1024, 512, (c, b, h) => { c.fillStyle = '#d7141e'; c.fillRect(0, 0, b, h); for (const x of [256, 768]) { zeichneMittig(c, B.dreieckWeiss, x, 190, 210); zeichneMittig(c, B.wortWeiss, x, 340, 330); } });
  stoff('saeule', '#ffffff', '#ffffff', { map: saeule, emissiveMap: saeule, gluehen: '#ffffff', gluehNacht: 0.45, roughness: 0.5 });
  S.dazu('saeule', new CylinderGeometry(0.72, 0.72, 3.1, 32, 1, true), 38.75, 1.95, -19.6, 1.2); S.zyl('beton', 0.78, 0.42, 38.75, 0, -19.6, 28); S.zyl('weissLack', 0.82, 0.3, 38.75, 3.48, -19.6, 28); S.zyl('stahl', 0.7, 0.16, 38.75, 3.78, -19.6, 28, 0.5);

  /* Rostbrauner Turm mit Antennen, Bürobau */
  const turmA = [[-35.5, 52.7], [-37.5, 50.7], [-36.2, 48.7], [-37.6, 46.5], [-36, 44.7], [-37.4, 42.5], [-35.8, 40.8], [-37.1, 38.7], [-34.9, 36.5], [-31.8, 35.5], [-27.8, 35.7], [-28, 38.6], [-22.1, 38.8], [-22.1, 36], [-13.6, 36], [-13.6, 38.6], [-6.9, 38.5], [1.9, 39.7], [2.6, 46], [0.5, 50.4], [-9.8, 50.6], [-9.8, 52.5], [-14, 53.9], [-18.2, 52.8], [-19, 50.3], [-27.9, 50.3], [-27.9, 52.7]];
  S.roh('turm', klotz(turmA, 19.2, { kante: 0.15 })); S.roh('turmDach', flaeche(versetzt(turmA, 0.5), 19.25));
  const turmB = [[-10.1, 32.5], [-6.8, 32.6], [-6.8, 28.9], [1.5, 28.9], [1.5, 33], [4.5, 33.2], [6.7, 35], [6.7, 39.7], [-6.9, 39.7]];
  S.roh('turm', klotz(turmB, 21.6, { kante: 0.15 })); S.roh('turmHell', klotz([[-4.6, 28.4], [2.2, 28.4], [2.2, 35], [-4.6, 35]], 24.6, { kante: 0.15 })); S.roh('turmDach', flaeche([[-4.1, 28.9], [1.7, 28.9], [1.7, 34.5], [-4.1, 34.5]], 24.66));
  stoff('scheibeAn', '#6f7780', '#3a2c1c', { roughness: 0.3, gluehen: '#ffc583', gluehModell: 0, gluehNacht: 0.95 });
  for (let j = 0; j < 5; j++) for (let i = 0; i < 6; i++) S.kasten([2, 11, 13, 20, 27].includes(j * 6 + i) ? 'scheibeAn' : 'scheibe', 0.08, 1.25, 1.1, i < 4 ? 1.93 + (0.95 + i * 1.4) / 9 : 6.72, 3.2 + j * 3.3, i < 4 ? 40.65 + i * 1.4 : 35.9 + (i - 4) * 1.9, i < 4 ? 0.111 : 0, 0.02);
  for (const [x, z] of [[-3.7, 29.4], [1.3, 29.4], [1.3, 34], [-3.7, 34]]) { S.zyl('stahl', 0.09, 5.2, x, 24.6, z, 8); S.kasten('weissLack', 0.34, 2.2, 0.26, x, 28.6, z + 0.2, 0, 0.05); S.kasten('weissLack', 0.3, 1.5, 0.24, x + 0.4, 27.4, z - 0.1, 0.8, 0.05); }
  S.zyl('stahl', 0.12, 8.6, -1.2, 24.6, 31.7, 8); S.kasten('weissLack', 0.34, 2.6, 0.3, -1.2, 31.2, 31.9, 0, 0.05); for (const y of [27, 29.3]) { for (const [a, b] of [[[-3.7, 29.4], [1.3, 29.4]], [[1.3, 29.4], [1.3, 34]], [[1.3, 34], [-3.7, 34]], [[-3.7, 34], [-3.7, 29.4]], [[-3.7, 29.4], [1.3, 34]]]) S.strebe('stahl', [a[0], y, a[1]], [b[0], y, b[1]], 0.07, 0.07); }
  for (let i = 0; i < 4; i++) S.zyl('stahl', 0.05, 3.4, -30 + i * 6, 19.2, 41 + (i % 2) * 5, 6);
  const buero = [[-35.5, 52.7], [-35.4, 70.6], [-18.9, 70.6], [-19, 50.3], [-27.9, 50.3], [-27.9, 52.7]];
  S.roh('hausB', klotz(buero, 16.3, { kante: 0.12 })); S.roh('dachB', flaeche(versetzt(buero, 0.6), 16.35)); for (let i = 0; i < 4; i++) for (let j = 0; j < 5; j++) S.kasten('scheibe', 2.6, 0.1, 1.5, -32.6 + i * 3.4, 16.5, 56 + j * 2.7, 0, 0.02);
  const flachbau = [[18, 38.6], [0.3, 57.5], [0.1, 70.2], [21.3, 70.4], [21.3, 58]]; S.roh('halleGrau', klotz(flachbau, 3.6, { kante: 0.1 })); S.roh('dach', flaeche([[17.6, 40], [1, 57.7], [0.9, 69.5], [20.7, 69.7], [20.7, 58]], 3.66));

  /* Mietwagen-Station: Vordach, neutral */
  S.kasten('lack', 17.4, 1.15, 13.6, 30, 4.7, 64, 0, 0.14); S.kasten('bord', 17.7, 0.34, 13.9, 30, 5.0, 64, 0, 0.08); for (const [x, z] of [[23.5, 59], [36.4, 59], [23.5, 69], [36.4, 69]]) S.kasten('beton', 0.42, 4.7, 0.42, x, 0, z, 0, 0.06);
  S.kasten('scheibe', 0.12, 2.7, 9.5, 21.6, 0.3, 64, 0, 0); 
  const kasten = (x, z, r) => { const T = new Sammler(); const k = (n, b, h, t, dx, y, dz, rr) => { const c = Math.cos(r), s = Math.sin(r); S.dazu(n, rund(b, h, t, rr), x + dx * c + dz * s, y + h / 2, z - dx * s + dz * c, r); };
    k('lack', 2, 1.75, 5.5, 0, 0.62, 0, 0.28); k('lack', 1.98, 0.9, 1.4, 0, 0.6, 2.5, 0.25); k('scheibe', 1.8, 0.62, 0.9, 0, 1.55, 2.42, 0.12); for (const a of [-1, 1]) for (const b of [-1.7, 1.75]) { const c = Math.cos(r), s = Math.sin(r), dx = a * 0.88, dz = b; S.dazu('reifen', new CylinderGeometry(0.36, 0.36, 0.26, 16), x + dx * c + dz * s, 0.38, z - dx * s + dz * c, r, 0, Math.PI / 2); } };
  kasten(26, 62, 0.02); kasten(29.4, 62.2, 0); kasten(32.8, 62, -0.03); kasten(35, 51.5, 1.35); kasten(35.3, 47.8, 1.36); kasten(34.8, 44, 1.33); kasten(24.5, 50, 0.7); kasten(30, 76, 1.5); kasten(-4, -46, 1.6); kasten(-15, -50, 1.5);

  /* Häuser aus OSM */
  const r = zufall(12), daecher = { turm: [-20, 19.4, 44], buero: [-27, 16.6, 62], flachbau: [13, 3.8, 63] };
  for (const b of BAUTEN) {
    const p = b.p, mx = p.reduce((s, q) => s + q[0], 0) / p.length, mz = p.reduce((s, q) => s + q[1], 0) / p.length, a = b.a;
    if (mx > 36 && mx < 62 && mz < 80) continue;
    if (a < 45) { const ps = p; S.roh('haus', klotz(ps, 2.7, { kante: 0.06 })); S.roh('dachB', klotz(versetzt(ps, -0.28), 0.36, { y: 2.65, kante: 0.1 })); continue; }
    const halle = a > 900, h = halle ? 7.2 + r() * 1.6 : 0.95 + 3.1 * (a < 130 ? 1 : a < 330 ? (r() < 0.45 ? 3 : 2) : 2) + 0.25;
    S.roh(halle ? 'halleGrau' : r() < 0.6 ? 'haus' : 'hausB', klotz(p, h, { kante: 0.12 }));
    daecher[b.id] = [mx, h, mz]; let q; try { q = versetzt(p, 0.7); } catch { q = p; } S.roh(r() < 0.5 ? 'dach' : 'dachB', flaeche(q, h + 0.04));
    if (halle) { const l = p.reduce((m, c, i) => { const d = p[(i + 1) % p.length], w = Math.hypot(d[0] - c[0], d[1] - c[1]); return w > m[0] ? [w, Math.atan2(-(d[1] - c[1]), d[0] - c[0])] : m; }, [0, 0]); const n = Math.min(7, Math.floor(l[0] / 9)); for (let i = 0; i < n; i++) { const t = (i - (n - 1) / 2) * 8.2; S.kasten('scheibe', 1.5, 0.35, Math.min(9, a / l[0] * 0.45), mx + Math.cos(l[1]) * t, h, mz - Math.sin(l[1]) * t, l[1], 0.05); } }
    else if (a > 130) for (let i = 0; i < 2; i++) S.kasten('lack', 1.6, 0.9, 1.3, mx + (r() - 0.5) * 4, h, mz + (r() - 0.5) * 4, r(), 0.08);
  }
  // Geparkte Autos sparsam
  /* Laternen */
  const laternen = []; for (const [dx, z, s] of [[-10.6, -34, 1], [10.9, -52, -1], [10.9, -22, -1], [10.9, 8, -1], [10.9, 38, -1], [10.9, 68, -1], [-9.0, 44, 1], [-9.0, 72, 1], [-10.6, -112, 1], [10.9, -84, -1]]) {
    const x = strG(z) + dx, y = buckel(z); S.zyl('stahl', 0.1, 8.4, x, y, z, 10, 0.06); S.strebe('stahl', [x, y + 8.35, z], [x + s * 2.1, y + 8.75, z], 0.09, 0.09); S.kasten('stahl', 1.1, 0.16, 0.36, x + s * 2.5, y + 8.72, z, 0, 0.05); S.kasten('laterne', 0.9, 0.05, 0.28, x + s * 2.5, y + 8.68, z, 0, 0); laternen.push([x + s * 2.9, y, z]); }
  for (const [x, z] of [[20, 46], [12, -50], [-20, -52]]) { S.zyl('stahl', 0.08, 5, x, 0, z, 8); S.kasten('laterne', 0.7, 0.12, 0.7, x, 5, z, 0, 0.04); laternen.push([x, 0, z]); }

  S.netze(g);
  // Schwellen
  const sg = new InstancedMesh(new BoxGeometry(0.26, 0.12, 2.5), holStoff('schwelle'), schw.length); schw.forEach(([x, z], i) => sg.setMatrixAt(i, schwelle.makeTranslation(x, -3.02, z))); sg.receiveShadow = true; g.add(sg);

  /* Bäume */
  const orte = [], rb = zufall(77); const reihe = (x1, z1, x2, z2, n, s = 2) => { for (let i = 0; i < n; i++) orte.push([mix(x1, x2, i / (n - 1 || 1)) + (rb() - 0.5) * s, mix(z1, z2, i / (n - 1 || 1)) + (rb() - 0.5) * s, 0.8 + rb() * 0.6]); };
  reihe(-43, -30, -41.5, 36, 13); reihe(-88, -30, -86, 62, 12, 4); reihe(-20, 78, 6, 79, 5); reihe(7.2, 44.2, 6.6, 45.2, 1, 0); reihe(-5.5, 57.5, -6.5, 66, 2, 0.6); reihe(85, 44, 86, 52, 2); reihe(98, 58, 104, 66, 3); reihe(66, 74, 74, 78, 2); reihe(66.5, -46, 66, -30, 3); reihe(-60, 76, -48, 74, 3); reihe(64.5, 24, 64.5, 38, 2, 0.5);
  for (let i = 0; i < 64; i++) orte.push([-120 + rb() * 250, -106 - rb() * 50, 0.7 + rb() * 0.8]);
  // Kein Baum steht in einem Haus oder ragt mit dem Stamm hinein, auch nicht bei den selbst gebauten
  const frei = (x, z, p, luft) => { let i = false, m = 1e9; for (let j = 0, k = p.length - 1; j < p.length; k = j++) { const [a, b] = p[j], [c, d] = p[k]; if ((b > z) !== (d > z) && x < (c - a) * (z - b) / (d - b) + a) i = !i; const l = (c - a) ** 2 + (d - b) ** 2, t = klemme(((x - a) * (c - a) + (z - b) * (d - b)) / l); m = Math.min(m, Math.hypot(a + (c - a) * t - x, b + (d - b) * t - z)); } return !i && m > luft; };
  const gut = orte.filter(([x, z]) => !(x > 38 && x < 65 && z < -40) && [...BAUTEN.map((b) => b.p), turmA, turmB, buero, flachbau].every((p) => frei(x, z, p, 1.2)));
  const krone = []; for (const [x, y, z, s] of [[0, 4.6, 0, 2.05], [1.1, 3.9, 0.5, 1.4], [-1, 4, -0.6, 1.5], [0.2, 5.9, -0.2, 1.45], [-0.4, 3.7, 1.1, 1.25]]) { const k = new IcosahedronGeometry(s, 3), p = k.attributes.position; for (let i = 0; i < p.count; i++) { const a = p.getX(i), b = p.getY(i), c = p.getZ(i), f = 1 + 0.09 * Math.sin(a * 3.1 + x * 5) * Math.sin(b * 3.7) * Math.sin(c * 2.9 + 1) + 0.05 * Math.sin(a * 7 + b * 6.1); p.setXYZ(i, a * f, b * f * 0.92, c * f); } k.computeVertexNormals(); k.translate(x, y, z); krone.push(k); }
  stoff('laub', '#dfe0d3', '#33402c', { roughness: 0.95 }); stoff('stamm', '#cfc6b8', '#3a2f26', { roughness: 0.95 });
  const kg = mergeGeometries(krone.map((k) => { k.deleteAttribute('uv'); return k; })), st = new CylinderGeometry(0.12, 0.2, 3.4, 8); st.translate(0, 1.7, 0);
  const kr = new InstancedMesh(kg, holStoff('laub'), gut.length), sm = new InstancedMesh(st, holStoff('stamm'), gut.length), m = new Matrix4(), q = new Matrix4(), f = new Color();
  gut.forEach(([x, z, s], i) => { m.makeRotationY(rb() * 6); m.scale({ x: s, y: s * (0.9 + rb() * 0.25), z: s }); m.setPosition(x, 0, z); kr.setMatrixAt(i, m); sm.setMatrixAt(i, m); const h = 0.9 + rb() * 0.16; kr.setColorAt(i, f.setRGB(h, h * (0.98 + rb() * 0.04), h * 0.96)); });
  kr.castShadow = kr.receiveShadow = sm.castShadow = true; g.add(kr, sm);

  /* Lichtkreise auf dem Boden */
  const kreis = leinen(256, 256, (c) => { const v = c.createRadialGradient(128, 128, 0, 128, 128, 128); v.addColorStop(0, 'rgba(255,255,255,1)'); v.addColorStop(0.35, 'rgba(255,255,255,.46)'); v.addColorStop(0.7, 'rgba(255,255,255,.12)'); v.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = v; c.fillRect(0, 0, 256, 256); });
  const lk = new MeshBasicMaterial({ map: kreis, color: '#ffd0a0', transparent: true, opacity: 0, blending: AdditiveBlending, depthWrite: false, fog: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 });
  const lg = mergeGeometries(laternen.map(([x, y, z], i) => { const w = i < 10 ? 25 : 15, p = new PlaneGeometry(w, w, 1, 10); p.rotateX(-Math.PI / 2); const a = p.attributes.position; for (let k = 0; k < a.count; k++) a.setY(k, buckel(z + a.getZ(k)) + 0.17); p.translate(x, 0, z); return p; }));
  const lm = new Mesh(lg, lk); lm.renderOrder = 2; g.add(lm);
  const clubSchein = new MeshBasicMaterial({ map: kreis, color: '#5b7cff', transparent: true, opacity: 0, blending: AdditiveBlending, depthWrite: false, fog: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 });
  const cs = new Mesh(new PlaneGeometry(26, 62).rotateX(-Math.PI / 2).translate(44, 0.16, 6), clubSchein); cs.renderOrder = 2; g.add(cs);

  return { gruppe: g, lichtkreise: lk, clubSchein, kreis, daecher };
}

/* Weißer Schnellzug ohne Logo */
export function zug() {
  const g = new Group();
  const tex = leinen(1024, 256, (c, b, h) => { c.fillStyle = '#f7f7f5'; c.fillRect(0, 0, b, h); for (const y of [0, 128]) { c.fillStyle = '#23272e'; c.fillRect(0, y + 38, b, 26); for (let i = 0; i < 14; i++) { c.fillStyle = '#3c4552'; c.fillRect(i * 73 + 8, y + 41, 56, 20); } c.fillStyle = '#b9bdc2'; c.fillRect(0, y + 84, b, 5); } });
  const licht = leinen(1024, 256, (c, b, h) => { c.fillStyle = '#000'; c.fillRect(0, 0, b, h); for (const y of [0, 128]) for (let i = 0; i < 14; i++) { c.fillStyle = '#ffe2b0'; c.fillRect(i * 73 + 8, y + 41, 56, 20); } });
  stoff('zug', '#ffffff', '#d5d9de', { map: tex, emissiveMap: licht, gluehen: '#ffffff', gluehNacht: 1.1, roughness: 0.28, metalness: 0.1 });
  const wagen = (l, nase) => { const nx = nase ? 34 : 6, na = 28, pos = [], uv = [], idx = [];
    for (let i = 0; i <= nx; i++) { const x = i / nx * l, k = nase ? klemme((x - (l - 8.5)) / 8.5) : Math.max(0, 1 - Math.min(x, l - x) / 0.25) * 0.02, w = 1.46 * (1 - Math.pow(k, 2.6) * 0.86), h = 3.75 * (1 - Math.pow(k, 1.7) * 0.8);
      for (let j = 0; j <= na; j++) { const a = j / na * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), e = 0.42; pos.push(x, 0.35 + h * (0.5 + 0.5 * Math.sign(s) * Math.pow(Math.abs(s), e)), w * Math.sign(c) * Math.pow(Math.abs(c), e));
        const y = 0.5 + 0.5 * Math.sign(s) * Math.pow(Math.abs(s), e); uv.push(nase && x > l - 7 ? 0.004 : x / l * (nase ? 0.9 : 1), c >= 0 ? 0.5 + y * 0.5 : y * 0.5); } }
    for (let i = 0; i < nx; i++) for (let j = 0; j < na; j++) { const a = i * (na + 1) + j, b = a + na + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
    const q = new BufferGeometry(); q.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3)); q.setAttribute('uv', new BufferAttribute(new Float32Array(uv), 2)); q.setIndex(idx); q.computeVertexNormals(); return q; };
  const S = new Sammler(); const L = 24.6, n = 7; let x = 0;
  const kopf = wagen(L, true); S.dazu('zug', kopf, x, 0, 0); S.dazu('scheibe', rund(2.6, 0.62, 1.8, 0.28, 3), L - 4.6, 3.12, 0, 0, 0, -0.34); S.zyl('reifen', 1.1, 0.35, 5, 0, 0, 10);
  for (let i = 1; i < n; i++) { x -= L + 0.4; S.dazu('zug', wagen(L, false), x, 0, 0); S.kasten('schwarz', 0.6, 3, 2.3, x + L + 0.2, 0.7, 0, 0, 0.05); }
  S.dazu('zug', wagen(L, true), x - 0.4, 0, 0, Math.PI);
  for (let i = 0; i < n + 1; i++) for (const d of [4, L - 4]) S.kasten('reifen', 3.4, 0.7, 2.1, L - 24.6 - (i - 0) * (L + 0.4) + d, 0.05, 0, 0, 0.1);
  S.netze(g); g.position.set(0, -2.95, -66.8); return { gruppe: g, laenge: (L + 0.4) * (n + 1) };
}

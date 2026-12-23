// 3D-Bühne: Ein Kassenbon läuft von der Haustür durch die Stadt ins Treppenhaus und bis auf die Werkbank.
import {
  BoxGeometry, Color, CylinderGeometry, DirectionalLight, ExtrudeGeometry, Fog, Group, IcosahedronGeometry, InstancedMesh, Matrix4, Mesh, MeshStandardMaterial,
  NeutralToneMapping, PCFShadowMap, PerspectiveCamera, PlaneGeometry, PMREMGenerator, Quaternion, RepeatWrapping, Scene, Shape, TorusGeometry, Vector2, Vector3, WebGLRenderer, HemisphereLight,
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { FARBE, auftaktBon, band, endBon, klemme, kleingedruckt, leinwand, mix, papierAuto, papierFenster, papierStoff, papierTresor, papierTuer, preisBon, rechteck, relief, textur, weich, zufall } from './papier.js';
import { chrom, drehknauf, fensterschloss, griff, profil, schluessel, schwarz, stahl, tastenknauf, zylinder } from './metall.js';
import { schnittZylinder } from './schnitt.js';

const B = 0.9; // Breite des Bons
/* Kamera je Kapitel: [Ort, Blickpunkt, Winkel], q = quer, h = hoch; r = Schattenradius; hub = Bogen auf dem Weg zum nächsten */
const KAPITEL = [
  { q: [[0.75, 1.32, 4.3], [-0.5, 1.12, 0], 30], h: [[0.5, 1.3, 4.9], [-0.03, 1.12, 0], 34], r: 4, hub: 1.4 },
  { q: [[-5.2, 4.9, 15.2], [0.9, -0.2, 8.8], 34], h: [[-4.4, 7.2, 18.2], [0.25, 0, 11.6], 40], r: 9, hub: 2.4 },
  { q: [[1.2, 1.5, 27.2], [-0.75, 1.22, 21], 36], h: [[0.45, 1.5, 28.4], [0.05, 1.75, 21], 42], r: 5, hub: 0.6 },
  { q: [[0.2, 3.25, 29.75], [-0.62, 0, 28.6], 30], h: [[0.3, 4.4, 29.8], [0.0, 0, 28.42], 33], r: 4, hub: 0.3 },
  { q: [[-4.2, 1.75, 35.9], [0.1, 0.5, 33.0], 32], h: [[-5.0, 2.7, 35.6], [0, 0.85, 33.55], 34], r: 4, hub: 0 },
  { q: [[-4.9, 1.95, 36.7], [0.1, 0.86, 35.45], 32], h: [[-5.0, 2.5, 37.3], [0, 0.85, 36.02], 32], r: 4, hub: 0 },
  { q: [[-5.9, 2.15, 38.2], [0.1, 0.95, 37.0], 34], h: [[-5.0, 2.5, 39.6], [0, 0.85, 38.5], 34], r: 5, hub: 0 },
  { q: [[-2.7, 3.5, 46.9], [-1.0, 0, 43.25], 35], h: [[-1.5, 5.0, 47.3], [-0.05, 0.1, 43.75], 37], r: 4, hub: 0.4 },
  { q: [[0, 6, 51.05], [0, 0, 51], 30], h: [[0, 6, 51.05], [0, 0, 51], 30], r: 4, hub: 0 },
];
export const STATIONEN = KAPITEL.length;

function putz(norm) { const n = norm.clone(); n.repeat.set(5, 5); n.needsUpdate = true; return n; }

function haustuer(putzN) {
  const g = new Group(), wand = new MeshStandardMaterial({ color: '#c9cfc5', roughness: 0.95, normalMap: putzN, normalScale: new Vector2(1.1, 1.1) }), lack = new MeshStandardMaterial({ color: '#8d9f88', roughness: 0.5 });
  const x = -0.95, m = (geo, st, p) => { const o = new Mesh(geo, st); o.position.set(...p); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
  const f = rechteck(16, 7, [[x - 0.62, 0, 1.24, 2.42]]);
  const w = new Mesh(new ExtrudeGeometry(f, { depth: 0.22, bevelEnabled: false }), wand); w.position.z = -0.26; w.receiveShadow = w.castShadow = true; g.add(w);
  // Türblatt mit abgesetzter Zarge
  const zarge = new MeshStandardMaterial({ color: '#7f917b', roughness: 0.5 });
  m(new BoxGeometry(0.07, 2.42, 0.1), zarge, [x - 0.585, 1.21, -0.2]); m(new BoxGeometry(0.07, 2.42, 0.1), zarge, [x + 0.585, 1.21, -0.2]); m(new BoxGeometry(1.24, 0.07, 0.1), zarge, [x, 2.385, -0.2]);
  m(new BoxGeometry(1.09, 2.34, 0.05), lack, [x, 1.17, -0.225]);
  const kn = drehknauf(); kn.scale.setScalar(0.27); kn.rotation.x = Math.PI / 2; kn.position.set(x - 0.42, 1.08, -0.2); g.add(kn);
  const ro = m(new CylinderGeometry(0.036, 0.036, 0.012, 32), chrom, [x - 0.42, 0.95, -0.195]); ro.rotation.x = Math.PI / 2;
  m(new BoxGeometry(1.5, 0.1, 0.5), new MeshStandardMaterial({ color: '#b9bdb3', roughness: 0.9 }), [x, 0.0, 0.02]);
  // Buchsbaum neben der Tür
  const r = zufall(5), blatt = new InstancedMesh(new IcosahedronGeometry(0.05, 0), new MeshStandardMaterial({ color: '#6f8266', roughness: 0.8, flatShading: true }), 620), M = new Matrix4(), q = new Quaternion();
  for (let i = 0; i < 620; i++) { const a = r() * 6.28, b = Math.acos(2 * r() - 1), R = 0.42 * Math.cbrt(0.35 + r() * 0.65); M.compose(new Vector3(x - 1.25 + R * Math.sin(b) * Math.cos(a), 0.72 + R * Math.cos(b) * 0.95, 0.35 + R * Math.sin(b) * Math.sin(a)), q.setFromAxisAngle(new Vector3(r(), r(), r()).normalize(), r() * 6), new Vector3(0.7 + r() * 0.5, 0.28, 0.5 + r() * 0.4)); blatt.setMatrixAt(i, M); blatt.setColorAt(i, new Color('#6f8266').offsetHSL(0, 0, (r() - 0.5) * 0.12)); }
  blatt.castShadow = blatt.receiveShadow = true; g.add(blatt);
  m(new CylinderGeometry(0.27, 0.2, 0.4, 40), new MeshStandardMaterial({ color: '#e2e2da', roughness: 0.8 }), [x - 1.25, 0.2, 0.35]);
  const sch = m(new RoundedBoxGeometry(0.16, 0.24, 0.03, 3, 0.012), stahl, [0.12, 1.35, -0.03]); sch.receiveShadow = false;
  return g;
}

function stadt(klein) {
  const g = new Group(), r = zufall(29), X = 13, Z0 = 2.6, Z1 = 18.6, lz = Z1 - Z0;
  const quer = [4.7, 8.1, 11.6, 15.2], laengs = [-9.6, -5.6, -2.4, 2.4, 5.6, 9.6];
  const [c, k] = leinwand(2048, Math.round(2048 * lz / (2 * X))), px = 2048 / (2 * X), U = (x) => (x + X) * px, V = (z) => (z - Z0) * px;
  k.fillStyle = '#a9b99f'; k.fillRect(0, 0, c.width, c.height);
  for (let i = 0; i < 90; i++) { k.fillStyle = ['#b6c5ab', '#9fb195', '#c2ccb6'][i % 3]; k.fillRect(r() * c.width, r() * c.height, 60 + r() * 160, 40 + r() * 120); }
  // Anger-Bach
  k.strokeStyle = '#a8c3c4'; k.lineWidth = 34; k.lineCap = 'round'; k.beginPath(); k.moveTo(U(6.9), 0); k.bezierCurveTo(U(8.6), V(6), U(6.4), V(10), U(7.8), V(19)); k.stroke();
  const strasse = (b, f) => { k.strokeStyle = f; k.lineWidth = b; k.lineCap = 'butt'; for (const z of quer) { k.beginPath(); k.moveTo(0, V(z)); k.lineTo(c.width, V(z)); k.stroke(); } for (const x of laengs) { k.beginPath(); k.moveTo(U(x), 0); k.lineTo(U(x), c.height); k.stroke(); } };
  strasse(52, '#d5d6cc'); strasse(38, '#e9e8e1');
  // weicher Rand
  k.globalCompositeOperation = 'destination-out';
  for (const [x0, y0, x1, y1] of [[0, 0, 0, 190], [0, c.height, 0, c.height - 190], [0, 0, 260, 0], [c.width, 0, c.width - 260, 0]]) { const v = k.createLinearGradient(x0, y0, x1, y1); v.addColorStop(0, '#000'); v.addColorStop(1, 'rgba(0,0,0,0)'); k.fillStyle = v; k.fillRect(0, 0, c.width, c.height); }
  const b = new Mesh(new PlaneGeometry(2 * X, lz), new MeshStandardMaterial({ map: textur(c), roughness: 1, transparent: true })); b.rotation.x = -Math.PI / 2; b.position.set(0, 0.004, (Z0 + Z1) / 2); b.receiveShadow = true; g.add(b);

  // Häuser aus Papier mit Satteldach, Fenster aufgedruckt
  const [hc, hk] = leinwand(256, 256); hk.fillStyle = '#fbfaf5'; hk.fillRect(0, 0, 256, 256); for (let y = 0; y < 3; y++) for (let x = 0; x < 4; x++) { hk.fillStyle = '#8b96a0'; hk.fillRect(22 + x * 58, 24 + y * 78, 34, 46); hk.fillStyle = '#e4e2da'; hk.fillRect(37 + x * 58, 24 + y * 78, 4, 46); }
  const giebel = new Shape([[-0.5, 0], [0.5, 0], [0, 0.5]].map(([x, y]) => new Vector2(x, y)));
  const wandG = new BoxGeometry(1, 1, 1); wandG.translate(0, 0.5, 0);
  const giebelG = new ExtrudeGeometry(giebel, { depth: 0.98, bevelEnabled: false }); giebelG.translate(0, 0, -0.49);
  const dachG = (s) => { const q = new BoxGeometry(0.78, 0.045, 1.1); q.translate(-0.33, 0, 0); q.rotateZ(-s * Math.PI / 4); if (s < 0) q.scale(-1, 1, 1); return q; };
  const dl = new BoxGeometry(0.8, 0.05, 1.12); dl.rotateZ(Math.PI / 4); dl.translate(-0.27, 0.27, 0); const dr = new BoxGeometry(0.8, 0.05, 1.12); dr.rotateZ(-Math.PI / 4); dr.translate(0.27, 0.27, 0);
  const orte = [];
  for (const z of quer) for (const s of [-1, 1]) for (let x = -12; x < 12; x += 0.78 + r() * 0.5) {
    const hz = z + s * (0.62 + r() * 0.1);
    if (Math.abs(x) < 1.0 || laengs.some((l) => Math.abs(x - l) < 0.62) || (x > 6.3 && x < 8.5) || r() < 0.2) continue;
    if (Math.hypot(x + 3.9, hz - 9.8) < 1.25) continue;
    orte.push([x, hz, 0.42 + r() * 0.22, 0.34 + r() * 0.34, 0.42 + r() * 0.16, r() < 0.5 ? 0 : Math.PI / 2, r()]);
  }
  const n = orte.length, stW = new MeshStandardMaterial({ map: textur(hc), roughness: 0.9 }), stG = new MeshStandardMaterial({ color: '#f7f5ee', roughness: 0.9 }), stD = new MeshStandardMaterial({ roughness: 0.8 });
  const I = [new InstancedMesh(wandG, stW, n), new InstancedMesh(giebelG, stG, n), new InstancedMesh(dl, stD, n), new InstancedMesh(dr, stD, n)], M = new Matrix4(), q = new Quaternion(), oben = new Vector3(0, 1, 0);
  const DACH = ['#b9705a', '#c4806a', '#a9634f', '#8f8a86', '#bd7a63'];
  orte.forEach(([x, z, b1, h, t, w, f], i) => { q.setFromAxisAngle(oben, w); M.compose(new Vector3(x, 0, z), q, new Vector3(b1, h, t)); I[0].setMatrixAt(i, M); M.compose(new Vector3(x, h, z), q, new Vector3(b1, b1 * 0.8, t)); for (let j = 1; j < 4; j++) I[j].setMatrixAt(i, M); const cd = new Color(DACH[Math.floor(f * 5)]); I[2].setColorAt(i, cd); I[3].setColorAt(i, cd); });
  for (const o of I) { o.castShadow = o.receiveShadow = true; g.add(o); }
  // Kirche am Markt
  const kirche = new Group(), kst = (geo, st, x, y, z, ry = 0) => { const o = new Mesh(geo, st); o.position.set(x, y, z); o.rotation.y = ry; o.castShadow = o.receiveShadow = true; kirche.add(o); };
  const schiefer = new MeshStandardMaterial({ color: '#7d8590', roughness: 0.7 });
  kst(new BoxGeometry(0.62, 0.62, 1.3), stG, 0, 0.31, 0.2); const kd = new Mesh(giebelG, schiefer); kd.scale.set(0.72, 0.8, 1.36); kd.position.set(0, 0.62, 0.2); kd.castShadow = true; kirche.add(kd);
  kst(new BoxGeometry(0.42, 1.25, 0.42), stG, 0, 0.625, -0.6); kst(new CylinderGeometry(0, 0.33, 0.85, 4), schiefer, 0, 1.67, -0.6, Math.PI / 4); kirche.position.set(-3.9, 0, 9.85); kirche.rotation.y = 0.12; g.add(kirche);
  // Bäume
  const m = klein ? 230 : 420, krone = new InstancedMesh(new IcosahedronGeometry(0.17, 1), new MeshStandardMaterial({ roughness: 0.95, flatShading: true }), m), stamm = new InstancedMesh(new CylinderGeometry(0.016, 0.02, 0.14, 5), new MeshStandardMaterial({ color: '#8c7a68' }), m);
  let i = 0, v = 0; while (i < m && v++ < 9000) { const x = (r() - 0.5) * 24, z = Z0 + 0.6 + r() * (lz - 1.2); if (Math.abs(x) < 0.68 || laengs.some((l) => Math.abs(x - l) < 0.36) || quer.some((a) => Math.abs(z - a) < 0.36) || orte.some((o) => Math.hypot(o[0] - x, o[1] - z) < 0.42) || Math.hypot(x + 3.9, z - 9.8) < 0.9) continue;
    const s = 0.6 + r() * 0.75; M.compose(new Vector3(x, 0.12 + 0.12 * s, z), q.setFromAxisAngle(oben, r() * 6), new Vector3(s, s * (0.95 + r() * 0.4), s)); krone.setMatrixAt(i, M); krone.setColorAt(i, new Color('#8ea383').offsetHSL((r() - 0.5) * 0.03, 0, (r() - 0.5) * 0.12)); M.compose(new Vector3(x, 0.07, z), q, new Vector3(1, 1, 1)); stamm.setMatrixAt(i, M); i++; }
  krone.count = stamm.count = i; krone.castShadow = krone.receiveShadow = true; g.add(krone, stamm);
  return g;
}

function transporter() { // Fahrtrichtung +z, Länge ca. 1,5
  const g = new Group(), lack = new MeshStandardMaterial({ color: '#f3f2ee', roughness: 0.35, metalness: 0.05 });
  const P = [[-0.76, 0.12], [-0.77, 0.7], [-0.72, 0.77], [0.3, 0.79], [0.44, 0.74], [0.6, 0.5], [0.76, 0.42], [0.79, 0.34], [0.79, 0.12]], s = new Shape(P.map(([x, y]) => new Vector2(x, y)));
  const b = 0.6, geo = new ExtrudeGeometry(s, { depth: b - 0.07, bevelSize: 0.03, bevelThickness: 0.035, bevelSegments: 5 }); geo.translate(0, 0, -(b - 0.07) / 2); geo.rotateY(-Math.PI / 2);
  const k = new Mesh(geo, lack); k.castShadow = k.receiveShadow = true; g.add(k);
  // Seiten: Fenster, Fugen, Schriftzug als Aufdruck
  const maler = (spiegel) => { const [c, x] = leinwand(1024, 512), X = (z) => spiegel ? 1024 - (z + 0.8) * 640 : (z + 0.8) * 640, Y = (y) => 512 - (y - 0.05) * 640;
    const poly = (pts) => { x.beginPath(); pts.forEach(([a, d], i) => (i ? x.lineTo(X(a), Y(d)) : x.moveTo(X(a), Y(d)))); x.closePath(); };
    x.fillStyle = '#39434a'; poly([[0.2, 0.5], [0.2, 0.71], [0.4, 0.71], [0.53, 0.5]]); x.fill();
    x.strokeStyle = 'rgba(70,72,76,.55)'; x.lineWidth = 3; poly([[0.14, 0.17], [0.14, 0.75], [0.44, 0.75], [0.6, 0.47], [0.6, 0.17]]); x.stroke(); poly([[-0.36, 0.17], [-0.36, 0.74], [0.12, 0.74], [0.12, 0.17]]); x.stroke();
    x.beginPath(); x.moveTo(X(-0.76), Y(0.44)); x.lineTo(X(0.12), Y(0.44)); x.stroke(); x.fillStyle = '#5b5f62'; x.fillRect(X(-0.75) - (spiegel ? 970 : 0), Y(0.2), 970, 30);
    x.fillStyle = FARBE.aubergine; x.textAlign = 'center'; x.font = '500 86px Aleo'; x.fillText('OFFENBAR', X(-0.33), Y(0.55)); x.font = '32px "Fira Mono"'; x.fillText('Schlüsseldienst Ratingen', X(-0.33), Y(0.485));
    x.fillStyle = '#c0392b'; x.fillRect(X(-0.755) - (spiegel ? 14 : 0), Y(0.52), 14, 90); return textur(c); };
  for (const s1 of [-1, 1]) { const f = new Mesh(new PlaneGeometry(1.6, 0.8), new MeshStandardMaterial({ map: maler(s1 > 0), transparent: true, roughness: 0.3 })); f.rotation.y = s1 * Math.PI / 2; f.position.set(s1 * (b / 2 + 0.002), 0.45, 0); g.add(f); }
  const glas = new MeshStandardMaterial({ color: '#39434a', roughness: 0.12, metalness: 0.4 });
  const wz = new Mesh(new PlaneGeometry(0.5, 0.25), glas); wz.position.set(0, 0.632, 0.553); wz.rotation.x = -0.6; g.add(wz);
  for (const x of [-0.21, 0.21]) { const l = new Mesh(new RoundedBoxGeometry(0.12, 0.06, 0.02, 3, 0.01), chrom); l.position.set(x, 0.33, 0.815); g.add(l); }
  const gr = new Mesh(new RoundedBoxGeometry(0.34, 0.05, 0.02, 2, 0.01), schwarz); gr.position.set(0, 0.23, 0.815); g.add(gr);
  g.userData.raeder = [];
  for (const x of [-0.25, 0.25]) for (const z of [-0.47, 0.5]) { const r = new Group(), a = new Mesh(new CylinderGeometry(0.115, 0.115, 0.09, 28), schwarz), d = new Mesh(new CylinderGeometry(0.07, 0.07, 0.094, 6), stahl); a.rotation.z = d.rotation.z = Math.PI / 2; a.castShadow = true; r.add(a, d); r.position.set(x, 0.115, z); g.add(r); g.userData.raeder.push(r); }
  for (const x of [-0.34, 0.34]) { const s2 = new Mesh(new RoundedBoxGeometry(0.05, 0.1, 0.04, 2, 0.01), schwarz); s2.position.set(x, 0.52, 0.47); g.add(s2); }
  return g;
}

function treppenhaus(putzN) {
  const g = new Group(), wand = new MeshStandardMaterial({ color: '#e9ebe3', roughness: 0.95, normalMap: putzN, normalScale: new Vector2(0.45, 0.45) }), Z = 21, H = 3, W = 2.35, L = 5;
  const klappen = [], scharnier = (x, z, ry) => { const a = new Group(), b = new Group(); a.position.set(x, 0, z); a.rotation.y = ry; a.add(b); g.add(a); klappen.push(b); return b; };
  // Boden: Terrazzo
  const [c, k] = leinwand(1024, 1024), r = zufall(3); k.fillStyle = '#cfd1c8'; k.fillRect(0, 0, 1024, 1024); for (let i = 0; i < 5200; i++) { k.fillStyle = ['#b9bbb1', '#e3e3da', '#a4a79e', '#c3b9ae'][i % 4]; k.beginPath(); k.ellipse(r() * 1024, r() * 1024, 1.5 + r() * 5, 1 + r() * 3.5, r() * 3, 0, 7); k.fill(); }
  k.strokeStyle = '#aeb1a7'; k.lineWidth = 3; for (let i = 0; i < 3; i++) { k.strokeRect(-2, i * 341, 1030, 341); k.strokeRect(i * 341, -2, 341, 1030); }
  const bt = textur(c); bt.wrapS = bt.wrapT = RepeatWrapping; bt.repeat.set(2, 2.1);
  const boden = new Mesh(new BoxGeometry(2 * W, 0.02, L), new MeshStandardMaterial({ map: bt, roughness: 0.5 })); boden.position.set(0, -0.004, Z + L / 2); boden.receiveShadow = true; g.add(boden);
  const platte = (an, form, st = wand) => { const m = new Mesh(new ExtrudeGeometry(form, { depth: 0.1, bevelEnabled: false }), st); m.position.z = -0.1; m.castShadow = m.receiveShadow = true; an.add(m); return m; };
  const hinten = scharnier(0, Z, 0); platte(hinten, rechteck(2 * W, H, [[-0.56, 0, 1.12, 2.2]]));
  const links = scharnier(-W, Z + L / 2, Math.PI / 2), rechts = scharnier(W, Z + L / 2, -Math.PI / 2); platte(links, rechteck(L, H)); platte(rechts, rechteck(L, H));
  // Sockelleiste
  const sockel = new MeshStandardMaterial({ color: '#aab7a4', roughness: 0.7 });
  for (const [an, b, x] of [[hinten, W - 0.56, -(W + 0.56) / 2], [hinten, W - 0.56, (W + 0.56) / 2], [links, L, 0], [rechts, L, 0]]) { const m = new Mesh(new BoxGeometry(b, 0.12, 0.02), sockel); m.position.set(x, 0.06, 0.01); m.receiveShadow = true; an.add(m); }
  // Wohnungstür, Bänder rechts, innen im Hausflur gesehen: fester Knauf
  const lack = new MeshStandardMaterial({ color: '#8fa38a', roughness: 0.45 }), zarge = new MeshStandardMaterial({ color: '#7d9078', roughness: 0.5 });
  for (const [x, y, b, h] of [[-0.525, 1.1, 0.07, 2.2], [0.525, 1.1, 0.07, 2.2], [0, 2.165, 1.12, 0.07]]) { const m = new Mesh(new BoxGeometry(b, h, 0.16), zarge); m.position.set(x, y, -0.04); m.castShadow = m.receiveShadow = true; hinten.add(m); }
  const blatt = new Group(); blatt.position.set(0.49, 0.012, -0.06); hinten.add(blatt);
  const bl = new Mesh(new BoxGeometry(0.98, 2.11, 0.05), lack); bl.position.set(-0.49, 1.055, 0); bl.castShadow = bl.receiveShadow = true; blatt.add(bl);
  for (const [y, h] of [[0.52, 0.72], [1.5, 0.94]]) { const f = new Mesh(new ExtrudeGeometry(rechteck(0.7, h, [[-0.325, 0.025, 0.65, h - 0.05]]), { depth: 0.012, bevelEnabled: false }), lack); f.position.set(-0.49, y - h / 2 + (y > 1 ? 0.03 : 0), 0.025); f.castShadow = true; blatt.add(f); }
  const kn = drehknauf(); kn.scale.setScalar(0.24); kn.rotation.x = Math.PI / 2; kn.position.set(-0.915, 1.02, 0.025); blatt.add(kn);
  const zy = new Mesh(new ExtrudeGeometry(profil(0.017, 0.01, 0.033), { depth: 0.008, bevelEnabled: false }), chrom); zy.position.set(-0.915, 0.9, 0.025); blatt.add(zy);
  const spion = new Mesh(new CylinderGeometry(0.012, 0.012, 0.01, 20), chrom); spion.rotation.x = Math.PI / 2; spion.position.set(-0.49, 1.5, 0.028); blatt.add(spion);
  // Falle und Schließkante
  const falle = new Mesh(new RoundedBoxGeometry(0.035, 0.05, 0.022, 2, 0.005), chrom); falle.position.set(-0.985, 1.02, 0); blatt.add(falle);
  // Wohnung dahinter: helles Zimmer
  const raum = new Group(); hinten.add(raum); const hell = new MeshStandardMaterial({ color: '#f4f1e8', roughness: 0.95, emissive: '#fff3dd', emissiveIntensity: 0.28 }), holz = new MeshStandardMaterial({ color: '#c8ab86', roughness: 0.6, emissive: '#c8ab86', emissiveIntensity: 0.12 });
  const rm = (b, h, t, x, y, z, st) => { const m = new Mesh(new BoxGeometry(b, h, t), st); m.position.set(x, y, z); m.receiveShadow = true; raum.add(m); };
  rm(3.2, 2.6, 0.04, 0, 1.3, -2.3, hell); rm(0.04, 2.6, 2.2, -1.6, 1.3, -1.2, hell); rm(0.04, 2.6, 2.2, 1.6, 1.3, -1.2, hell); rm(3.2, 0.03, 2.2, 0, 0.0, -1.2, holz); rm(3.2, 0.04, 2.2, 0, 2.62, -1.2, hell);
  rm(0.8, 0.34, 0.34, -0.1, 0.17, -2.1, new MeshStandardMaterial({ color: FARBE.aubergine, roughness: 0.8 })); rm(0.8, 0.95, 0.03, -0.1, 1.55, -2.27, new MeshStandardMaterial({ color: '#dfe6e4', emissive: '#ffffff', emissiveIntensity: 0.5 }));
  // Treppe rechts mit Geländer
  const beton = new MeshStandardMaterial({ color: '#c9ccc3', roughness: 0.85 }), treppe = new Group(); g.add(treppe);
  for (let i = 0; i < 8; i++) { const s = new Mesh(new BoxGeometry(1.05, 0.17 * (i + 1), 0.29), beton); s.position.set(W - 0.53, 0.085 * (i + 1), Z + 3.3 - i * 0.29); s.castShadow = s.receiveShadow = true; treppe.add(s); }
  const rohr = (a, b, d) => { const v = new Vector3().subVectors(b, a), m = new Mesh(new CylinderGeometry(d, d, v.length(), 12), stahl); m.position.copy(a).addScaledVector(v, 0.5); m.quaternion.setFromUnitVectors(oben2, v.normalize()); m.castShadow = true; treppe.add(m); }, oben2 = new Vector3(0, 1, 0), gx = W - 1.02;
  rohr(new Vector3(gx, 1.05, Z + 3.4), new Vector3(gx, 2.45, Z + 1.05), 0.021); rohr(new Vector3(gx, 0.62, Z + 3.4), new Vector3(gx, 2.02, Z + 1.05), 0.012);
  for (let i = 0; i < 5; i++) { const z = Z + 3.38 - i * 0.58, y = i * 0.34; rohr(new Vector3(gx, y, z), new Vector3(gx, y + 1.06, z), 0.013); }
  // Einkauf vor der Tür
  const tuete = new MeshStandardMaterial({ color: '#c9b08c', roughness: 0.9 }); const tt = new Group();
  const t1 = new Mesh(new BoxGeometry(0.3, 0.4, 0.17), tuete); t1.position.y = 0.2; t1.castShadow = true; tt.add(t1); for (const z of [-0.06, 0.06]) { const h = new Mesh(new TorusGeometry(0.06, 0.006, 6, 20, Math.PI), tuete); h.position.set(0, 0.4, z); h.castShadow = true; tt.add(h); } tt.position.set(-0.92, 0.01, Z + 0.55); tt.rotation.y = 0.3; treppe.add(tt);
  return { gruppe: g, setze(auf, tuer) { klappen.forEach((b, i) => { b.rotation.x = (i ? 1 : -1) * 0 - (1 - weich((auf - i * 0.08) / 0.8)) * Math.PI / 2; b.visible = auf > 0.01; }); const tr = weich((auf - 0.35) / 0.6); treppe.scale.y = Math.max(0.001, tr); treppe.visible = auf > 0.3; raum.visible = auf > 0.75 && tuer > 0; falle.position.x = -0.985 + weich(tuer / 0.22) * 0.03; blatt.rotation.y = -weich((tuer - 0.2) / 0.8) * 1.35; } };
}

function werkbank() {
  const g = new Group(), [c, k] = leinwand(1024, 1024), r = zufall(17); k.fillStyle = '#c9a77c'; k.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 4; i++) { k.fillStyle = `rgba(${120 + i * 14},${84 + i * 10},50,.10)`; k.fillRect(i * 256, 0, 256, 1024); for (let j = 0; j < 90; j++) { k.strokeStyle = `rgba(110,74,40,${0.05 + r() * 0.12})`; k.lineWidth = 0.6 + r() * 2.2; const x = i * 256 + r() * 256, w = 4 + r() * 14; k.beginPath(); k.moveTo(x, 0); k.bezierCurveTo(x + w, 340, x - w, 680, x + w * 0.4, 1024); k.stroke(); } k.fillStyle = 'rgba(70,45,25,.5)'; k.fillRect(i * 256, 0, 2, 1024); }
  const p = new Mesh(new RoundedBoxGeometry(3.1, 0.09, 4.6, 3, 0.012), new MeshStandardMaterial({ map: textur(c), roughness: 0.62 })); p.position.set(0, -0.037, 43.2); p.receiveShadow = p.castShadow = true; g.add(p);
  const y0 = 0.02, lege = (o, x, y, z, ry = 0, rx = 0, s = 1) => { const h = new Group(); h.add(o); o.rotation.x = rx; h.position.set(x, y + y0, z); h.rotation.y = ry; h.scale.setScalar(s); g.add(h); return h; };
  const teile = [
    lege(zylinder(0.74), -0.16, 0.17, 42.55, 0.9), lege(zylinder(0.66, true), 0.42, 0.17, 42.05, 0.75),
    lege(griff(), 0.95, 0, 43.2, 0.16), lege(fensterschloss(), -0.95, 0, 42.6, 0.4), lege(tastenknauf(), 0.24, 0, 43.75, -0.32),
    lege(schluessel(), -0.42, 0.006, 43.55, 0.5, -Math.PI / 2, 0.85), lege(schluessel(), -0.36, 0.028, 43.7, 0.95, -Math.PI / 2, 0.85), lege(drehknauf(), -1.0, 0, 43.9, 0),
  ];
  for (const o of teile.slice(0, 2)) o.children[0].rotation.z = Math.PI / 2; // Zylinder liegen auf der Seite
  return { gruppe: g, setze(t) { teile.forEach((o, i) => { const k2 = weich((t - i * 0.07) / 0.45); o.position.y = y0 + [0.17, 0.17, 0, 0, 0, 0.006, 0.028, 0][i] + (1 - k2) * 1.6; o.visible = k2 > 0.005; }); } };
}

/* Unterseiten: ein Modell, das man drehen kann */
const SOLO = {
  tuer: { bau: papierTuer, y: 0.7, weit: 4.0, w: 0.55 }, auto: { bau: papierAuto, y: 0.36, weit: 3.6, w: 2.2 }, tresor: { bau: papierTresor, y: 0.45, weit: 3.7, w: -0.55 }, fenster: { bau: papierFenster, y: 0.5, weit: 3.9, w: -0.5 }, zylinder: { schnitt: true, y: 0.62, weit: 4.4, w: 0.12 },
};

export function buehne(cv, { ruhig = false, modell = null } = {}) {
  const solo = SOLO[modell], klein = Math.min(innerWidth, innerHeight) < 600, hoch = () => cv.clientWidth < cv.clientHeight * 0.85;
  const gl = new WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' });
  gl.toneMapping = NeutralToneMapping; gl.toneMappingExposure = 1; gl.shadowMap.enabled = true; gl.shadowMap.type = PCFShadowMap;
  let dichte = Math.min(devicePixelRatio || 1, 1.75);
  const szene = new Scene(), kamera = new PerspectiveCamera(34, 1, 0.1, 90), grund = new Color(FARBE.salbei);
  szene.background = grund; szene.fog = new Fog(grund, 16, 34);
  szene.environment = new PMREMGenerator(gl).fromScene(new RoomEnvironment(), 0.04).texture; szene.environmentIntensity = 0.55;
  szene.add(new HemisphereLight('#ffffff', '#b9c4b4', 0.35));
  const sonne = new DirectionalLight('#fff3e2', 2.35); sonne.castShadow = true; sonne.shadow.mapSize.setScalar(klein ? 1024 : 2048); sonne.shadow.radius = 5; sonne.shadow.normalBias = 0.02; sonne.shadow.bias = -0.0004; szene.add(sonne, sonne.target);
  const papierN = relief(256, 1, 1, 7), putzN = putz(relief(256, 3, 0.5, 19));
  const bodenN = putzN.clone(); bodenN.repeat.set(70, 70);
  const boden = new Mesh(new PlaneGeometry(140, 140), new MeshStandardMaterial({ color: '#97a290', roughness: 1, normalMap: bodenN, normalScale: new Vector2(0.09, 0.09) })); boden.rotation.x = -Math.PI / 2; boden.position.set(0, -0.012, 26); boden.receiveShadow = true; szene.add(boden);
  const druck = kleingedruckt(), falzDruck = druck.clone(); falzDruck.repeat.set(1.3, 0.65); falzDruck.needsUpdate = true; const falz = papierStoff(falzDruck, papierN);

  let zeichneWelt;
  if (solo) {
    szene.fog.near = 9; szene.fog.far = 20;
    const m = solo.schnitt ? schnittZylinder() : solo.bau(falz); szene.add(m.gruppe);
    const dreh = { a: 0, zug: null, v: 0 };
    cv.style.touchAction = 'pan-y';
    cv.addEventListener('pointerdown', (e) => { dreh.zug = e.clientX; cv.setPointerCapture(e.pointerId); });
    cv.addEventListener('pointermove', (e) => { if (dreh.zug === null) return; dreh.v = (e.clientX - dreh.zug) * 0.007; dreh.a += dreh.v; dreh.zug = e.clientX; });
    for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, () => { dreh.zug = null; });
    zeichneWelt = (t, zeit, dt, werte) => {
      if (dreh.zug === null) { dreh.a += dreh.v; dreh.v *= 0.94; }
      m.auf = werte.auf ?? 0; m.setze(werte.falten ?? 1, zeit);
      m.gruppe.rotation.y = solo.w + dreh.a + (ruhig ? 0 : Math.sin(zeit * 0.35) * 0.12);
      const w = solo.weit * (hoch() ? 2.1 : Math.max(1, 1.5 / kamera.aspect)); kamera.fov = 30; kamera.position.set(0, solo.y + w * 0.3, w); kamera.lookAt(0, solo.y, 0);
      kamera.setViewOffset(cv.clientWidth, cv.clientHeight, hoch() ? 0 : -cv.clientWidth * 0.2, hoch() ? -cv.clientHeight * 0.11 : -cv.clientHeight * 0.02, cv.clientWidth, cv.clientHeight);
      licht(new Vector3(0, 0.3, 0), 2.6);
    };
  } else {
    szene.add(haustuer(putzN));
    const st = stadt(klein); szene.add(st);
    const wagen = transporter(); szene.add(wagen);
    const flur = treppenhaus(putzN); szene.add(flur.gruppe);
    const bank = werkbank(); szene.add(bank.gruppe);
    // Der Bon
    const prof = []; for (let i = 0; i <= 14; i++) { const w = Math.PI * (1.18 - i / 14 * 1.18); prof.push([0.02 + Math.cos(w) * 0.17, 1.86 + Math.sin(w) * 0.17]); }
    for (let i = 1; i <= 26; i++) { const t = i / 26, u = 1 - t; prof.push([u ** 3 * 0.19 + 3 * u * u * t * 0.24 + 3 * u * t * t * 0.42 + t ** 3 * 1.7, u ** 3 * 1.86 + 3 * u * u * t * 0.75 + 3 * u * t * t * 0.03 + t ** 3 * 0.014]); }
    prof.push([54, 0.014]);
    let bogen = 0; for (let i = 1; i < prof.length - 1; i++) bogen += Math.hypot(prof[i][0] - prof[i - 1][0], prof[i][1] - prof[i - 1][1]);
    const sBeiZ = (z) => bogen + z - 1.7, stueck = (ab, bis, map, teile, w = 0.006) => { const m = new Mesh(band(prof, B, ab, bis, teile, w), papierStoff(map, papierN)); m.castShadow = m.receiveShadow = true; szene.add(m); return m; };
    const wind = { value: 0 }, auftakt = stueck(0, bogen, auftaktBon(bogen, B), 70, 0);
    auftakt.material.onBeforeCompile = (s) => { s.uniforms.uWind = wind; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uWind;').replace('#include <begin_vertex>', '#include <begin_vertex>\nfloat fr = smoothstep(.15, 1.5, position.y); transformed.z += fr * (sin(uWind * 1.3 + position.y * 2.2 + position.x * 1.5) * .022 + sin(uWind * 2.1 + position.x * 4.) * .008);'); };
    const lauf = (a, b) => { const l = sBeiZ(b) - sBeiZ(a), t = druck.clone(); t.repeat.set(1, l / (B * 2)); t.needsUpdate = true; stueck(sBeiZ(a), sBeiZ(b), t, Math.round(l * 6)); };
    lauf(1.7, 27.4); const pl = 3.7, preis = stueck(sBeiZ(27.4), sBeiZ(27.4 + pl), preisBon(pl, B), 24, 0.004); lauf(27.4 + pl, 46.6); stueck(sBeiZ(46.6), sBeiZ(50), null, 16, 0.004); stueck(sBeiZ(50), sBeiZ(52), endBon(2, B), 10, 0); stueck(sBeiZ(52), sBeiZ(54), null, 8, 0.004);
    const druckstand = { value: 0 };
    preis.material.onBeforeCompile = (s) => { s.uniforms.uStand = druckstand; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uStand;').replace('#include <map_fragment>', `#include <map_fragment>
      float zeile = floor((1. - vMapUv.y) * 26.); float ort = (zeile + vMapUv.x) / 26.; diffuseColor.rgb = mix(vec3(.93,.92,.88), diffuseColor.rgb, 1. - smoothstep(uStand - .002, uStand + .004, ort));`); };
    // Faltmodelle liegen auf dem Bon
    const auto = papierAuto(falz), tresor = papierTresor(falz), fenster = papierFenster(falz);
    auto.gruppe.position.set(0, 0.022, 33.4); tresor.gruppe.position.set(0, 0.022, 36.0); fenster.gruppe.position.set(0, 0.022, 38.45);
    szene.add(auto.gruppe, tresor.gruppe, fenster.gruppe);
    const blick = new Vector3(), zeiger = { x: 0, y: 0, zx: 0, zy: 0 };
    addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') { zeiger.zx = e.clientX / innerWidth * 2 - 1; zeiger.zy = e.clientY / innerHeight * 2 - 1; } }, { passive: true });
    zeichneWelt = (T, zeit, dt, werte) => {
      const art = hoch() ? 'h' : 'q', k = Math.min(KAPITEL.length - 1, Math.floor(T)), A = KAPITEL[k], C = KAPITEL[Math.min(KAPITEL.length - 1, k + 1)], f = T - k, t = weich((f - 0.3) / 0.7);
      const a = A[art], c = C[art], halt = klemme(f / 0.5) * (1 - t);
      const ende = (s) => { const v = [...s]; if (s === KAPITEL[8][art]) { v[0] = [0, B * cv.clientHeight / (2 * Math.tan(15 * Math.PI / 180) * (werte.spalte || 600)) + 0.022, 51.04]; const dx = -(werte.mitte || 0) / (werte.spalte || 600) * B; v[0][0] = dx; v[1] = [dx, 0, 51]; } return v; }, a2 = ende(a), c2 = ende(c);
      kamera.position.set(mix(a2[0][0], c2[0][0], t), mix(a2[0][1], c2[0][1], t) + Math.sin(t * Math.PI) * A.hub, mix(a2[0][2], c2[0][2], t));
      blick.set(mix(a2[1][0], c2[1][0], t), mix(a2[1][1], c2[1][1], t), mix(a2[1][2], c2[1][2], t));
      if (T < 7.9) kamera.position.lerp(blick, halt * 0.035);
      zeiger.x += (zeiger.zx - zeiger.x) * 0.05; zeiger.y += (zeiger.zy - zeiger.y) * 0.05;
      const w = kamera.position.distanceTo(blick), frei = ruhig ? 0 : klemme(7.6 - T); kamera.position.x += zeiger.x * w * 0.025 * frei; kamera.position.y -= zeiger.y * w * 0.015 * frei; kamera.position.y = Math.max(0.35, kamera.position.y);
      kamera.fov = mix(a2[2], c2[2], t); kamera.clearViewOffset(); const kipp = weich((T - 7.25) / 0.45); kamera.up.set(0, 1 - kipp, -kipp).normalize(); kamera.lookAt(blick);
      // Handlung, alles nur vom Scrollstand abhängig
      const fahrt = klemme((T - 0.45) / 1.35), z = mix(4.4, 17.2, fahrt); wagen.position.set(0, 0.03, z); wagen.visible = T > 0.3; for (const r of wagen.userData.raeder) r.rotation.x = z / 0.115;
      wind.value = zeit;
      st.visible = T > 0.12 && T < 3; bank.gruppe.visible = T > 5.2;
      flur.setze(klemme((T - 1.42) / 0.42), klemme((T - 1.95) / 0.75)); flur.gruppe.visible = T > 1.3 && T < 4;
      druckstand.value = klemme((T - 2.72) / 0.72) * 1.02;
      auto.setze(klemme((T - 3.35) / 0.68)); tresor.auf = klemme((T - 5.15) / 0.5) * (1 - klemme((T - 6.2) / 0.4) * 0); tresor.setze(klemme((T - 4.3) / 0.68)); fenster.auf = klemme((T - 6.05) / 0.45); fenster.setze(klemme((T - 5.3) / 0.65));
      auto.gruppe.rotation.y = weich((T - 3.9) / 0.5) * -0.42; tresor.gruppe.rotation.y = -Math.PI / 2 + weich((T - 4.8) / 0.4) * 0.3; fenster.gruppe.rotation.y = -Math.PI / 2 + weich((T - 5.7) / 0.4) * 0.16;
      bank.setze(klemme((T - 6.4) / 0.62));
      licht(blick, mix(A.r, C.r, t), weich((T - 3.4) / 0.5) * (1 - weich((T - 6.4) / 0.5)));
    };
  }
  function licht(m, r, seite = 0) { // seite 1: Licht flacher von links, für die Papiermodelle
    sonne.target.position.set(m.x, 0, m.z); sonne.position.set(m.x - r * mix(0.95, 1.9, seite), r * mix(2, 1.75, seite), m.z + r * mix(1.05, 0.75, seite));
    const c = sonne.shadow.camera; c.left = c.bottom = -r * 1.5; c.right = c.top = r * 1.5; c.near = 0.1; c.far = r * 5; c.updateProjectionMatrix();
  }
  function groesse() { const b = cv.clientWidth, h = cv.clientHeight; gl.setPixelRatio(dichte); gl.setSize(b, h, false); kamera.aspect = b / h; }
  groesse();
  let langsam = 0.016, bilder = 0;
  return {
    groesse,
    zeichne(T, zeit, dt, werte = {}) {
      zeichneWelt(T, zeit, dt, werte); kamera.updateProjectionMatrix(); gl.render(szene, kamera);
      if (++bilder > 30 && dt) { langsam = langsam * 0.95 + Math.min(dt, 0.1) * 0.05; if (langsam > 0.027 && dichte > 0.9) { dichte = Math.max(0.9, dichte - 0.2); langsam = 0.016; groesse(); } }
    },
  };
}

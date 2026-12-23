/* Baut die Modelle, rechnet das Umgebungslicht je Punkt und auf dem Boden aus und schreibt
   assets/3d/geraete.bin.gz + assets/3d/boden-licht.png. Aufruf: node backen.mjs <zielordner> [strahlen] */
import { writeFileSync, mkdirSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { BufferGeometry, DoubleSide, Matrix4, Ray, Vector3 } from 'three';
import { mergeGeometries, mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { MeshBVH } from 'three-mesh-bvh';
import png from 'pngjs';
import { GERAETE } from './modelle.js';
import { GUETE } from './formen.js';
import { CD, CH, RF } from './masse.js';
import { BODEN, ORT, REIHE } from './raum.js';

const ziel = process.argv[2], STRAHLEN = +(process.argv[3] || 96);
mkdirSync(ziel, { recursive: true });
const uhr = performance.now();

// Ruhelage der beweglichen Teile, nur für die Verschattung
const dreh = (x, y, z, rz) => new Matrix4().makeRotationZ(rz).setPosition(x, y, z);
const LAGE = {
  reformer: { schlitten: [dreh(RF.ruhe, 0, 0, 0)] },
  cadillac: { trapez: [dreh(CD.trapez[0], 1.52, 0, 0)], buegel: [dreh(CD.bar[0], CD.bar[1], 0, 0)], rollstange: [dreh(CD.haken[0], 1.08, 0, 0)], schlaufe: [dreh(1.045, 0.66, 0.352, 0)] },
  chair: { pedal: [-1, 1].map((s) => dreh(CH.gelenk[0], CH.gelenk[1], s * 0.13, CH.auf)) },
  barrel: { tonne: [dreh(0.24, 0, 0, 0)] },
};
const nurOrt = (g) => { const n = new BufferGeometry(); n.setAttribute('position', g.attributes.position.clone()); n.setIndex(g.index.clone()); return n; };

// Gleichmäßig verteilte, kosinusgewichtete Richtungen
const HALTON = (i, b) => { let f = 1, r = 0; while (i > 0) { f /= b; r += f * (i % b); i = Math.floor(i / b); } return r; };
const RICHT = Array.from({ length: STRAHLEN }, (_, i) => { const u = HALTON(i + 1, 2), a = HALTON(i + 1, 3) * Math.PI * 2, s = Math.sqrt(u); return [s * Math.cos(a), s * Math.sin(a), Math.sqrt(1 - u)]; });
const strahl = new Ray(), T = new Vector3(), B = new Vector3(), N = new Vector3();
function licht(bvh, p, n, weit, start, boden) {
  N.copy(n); Math.abs(N.y) < 0.99 ? T.set(0, 1, 0) : T.set(1, 0, 0); T.cross(N).normalize(); B.crossVectors(N, T);
  let s = 0;
  for (const [a, b, c] of RICHT) {
    strahl.direction.set(T.x * a + B.x * b + N.x * c, T.y * a + B.y * b + N.y * c, T.z * a + B.z * b + N.z * c);
    strahl.origin.copy(p).addScaledVector(N, start);
    const h = bvh.raycastFirst(strahl, DoubleSide, 0, weit);
    if (h) { s += 0.06 + 0.34 * (h.distance / weit) ** 1.5; continue; } // Treffer: etwas Licht kommt vom getroffenen Teil zurück
    if (boden && strahl.direction.y < 0) { const d = -strahl.origin.y / strahl.direction.y; const o = strahl.origin.clone().addScaledVector(strahl.direction, d); // heller Boden wirft Licht zurück, außer unter dem Gerät
      s += 0.42 + 0.4 * Math.min(1, Math.max(0, Math.max(Math.abs(o.x) - boden[0], Math.abs(o.z) - boden[1]) / 0.5 + 0.35)); continue; }
    s += 1;
  }
  return s / RICHT.length;
}

const kopf = { netze: [] }, brocken = []; let ort = 0;
const lege = (arr) => { const b = Buffer.from(arr.buffer, arr.byteOffset, arr.byteLength); const start = ort; brocken.push(b); ort += b.length; const rest = (4 - (ort % 4)) % 4; if (rest) { brocken.push(Buffer.alloc(rest)); ort += rest; } return start; };
const weltTeile = []; let punkte = 0, dreiecke = 0;

// reihe = gröberer Reformer für die fünf Geräte, die nie nah zu sehen sind
for (const [name, bau] of [...Object.entries(GERAETE), ['reihe', GERAETE.reformer]]) {
  if (name === 'reihe') { GUETE.raster = 0.16; GUETE.fein = 0.45; }
  const art = name === 'reihe' ? 'reformer' : name, knoten = bau(), alle = [];
  for (const [k, { netze }] of Object.entries(knoten)) for (const g of Object.values(netze)) for (const m of LAGE[art][k] || [new Matrix4()]) alle.push(nurOrt(g).applyMatrix4(m));
  const summe = mergeGeometries(alle), bvh = new MeshBVH(summe);
  const o = ORT[art], orte = name === 'reformer' ? [o] : name === 'reihe' ? REIHE.slice(0, 5).map((x) => ({ ...o, x })) : [o];
  for (const q of orte) weltTeile.push(nurOrt(summe).applyMatrix4(new Matrix4().makeRotationY(q.dreh).setPosition(q.x, 0, q.z)));
  summe.computeBoundingBox(); const halb = [summe.boundingBox.max.x, summe.boundingBox.max.z];
  const p = new Vector3(), n = new Vector3();
  for (const [k, { netze }] of Object.entries(knoten)) for (const [stoff, g0] of Object.entries(netze)) {
    const g = mergeVertices(g0, 1e-5), m = (LAGE[art][k] || [new Matrix4()])[0], P = g.attributes.position, NN = g.attributes.normal, UV = g.attributes.uv, zahl = P.count;
    P.array.some(Number.isNaN) && console.warn('NaN in', name, k, stoff);
    g.computeBoundingBox(); const { min, max } = g.boundingBox, spanne = [max.x - min.x, max.y - min.y, max.z - min.z].map((v) => v || 1);
    const pos = [0, 1, 2].map(() => new Uint16Array(zahl)), nor = new Int8Array(zahl * 4), uv = [new Int16Array(zahl), new Int16Array(zahl)];
    const minA = [min.x, min.y, min.z]; let uMin = 0, vMin = 0; for (let i = 0; i < zahl; i++) { uMin = Math.min(uMin, UV.getX(i)); vMin = Math.min(vMin, UV.getY(i)); } uMin = Math.floor(uMin); vMin = Math.floor(vMin);
    for (let i = 0; i < zahl; i++) {
      for (let a = 0; a < 3; a++) pos[a][i] = Math.round((P.getComponent(i, a) - minA[a]) / spanne[a] * 65535);
      n.fromBufferAttribute(NN, i).normalize(); nor.set([n.x * 127, n.y * 127, n.z * 127].map(Math.round), i * 4);
      p.fromBufferAttribute(P, i).applyMatrix4(m); n.transformDirection(m);
      nor[i * 4 + 3] = Math.round(Math.min(1, licht(bvh, p, n, 0.75, 0.0012, halb)) * 127);
      uv[0][i] = Math.round((UV.getX(i)) * 2048) | 0; uv[1][i] = Math.round((UV.getY(i)) * 2048) | 0;
    }
    // Spalten getrennt und als Differenzen ablegen, das packt gzip viel kleiner
    const diff = (a) => { for (let i = a.length - 1; i > 0; i--) a[i] -= a[i - 1]; return a; };
    const norS = [0, 1, 2, 3].map((c) => diff(Int8Array.from({ length: zahl }, (_, i) => nor[i * 4 + c])));
    const idx = diff(Int32Array.from(g.index.array));
    kopf.netze.push({ geraet: name, knoten: k, stoff, n: zahl, i: idx.length, min: minA, spanne, ort: knoten[k].ort,
      p: pos.map((a) => lege(diff(a))), q: norS.map(lege), t: uv.map((a) => lege(diff(a))), x: lege(idx) });
    punkte += zahl; dreiecke += idx.length / 3;
  }
  console.log(name, summe.attributes.position.count, 'Punkte', summe.index.count / 3, 'Dreiecke', ((performance.now() - uhr) / 1000).toFixed(1) + ' s');
}

const k = Buffer.from(JSON.stringify(kopf)), vor = Buffer.alloc(8 + Math.ceil(k.length / 4) * 4); vor.write('HG3D', 0); vor.writeUInt32LE(k.length, 4); k.copy(vor, 8);
const gz = gzipSync(Buffer.concat([vor, ...brocken]), { level: 9 });
writeFileSync(`${ziel}/geraete.bin.gz`, gz);

// Boden: weiche Verschattung unter allen Geräten
const welt = mergeGeometries(weltTeile), bvh = new MeshBVH(welt); welt.computeBoundingBox();
const bw = Math.round(BODEN.b / BODEN.px), bh = Math.round(BODEN.t / BODEN.px), bild = new png.PNG({ width: bw, height: bh, colorType: 0 }), auf = new Vector3(0, 1, 0), p = new Vector3();
const kaesten = weltTeile.map((g) => { g.computeBoundingBox(); return g.boundingBox; });
for (let j = 0; j < bh; j++) for (let i = 0; i < bw; i++) {
  p.set(BODEN.x0 + (i + 0.5) * BODEN.px, 0.001, BODEN.z0 + (j + 0.5) * BODEN.px);
  const nah = kaesten.some((b) => p.x > b.min.x - 0.9 && p.x < b.max.x + 0.9 && p.z > b.min.z - 0.9 && p.z < b.max.z + 0.9);
  const a = nah ? licht(bvh, p, auf, 1.1, 0, null) : 1, c = Math.round(a * 255), o = (j * bw + i) * 4;
  bild.data[o] = bild.data[o + 1] = bild.data[o + 2] = c; bild.data[o + 3] = 255;
}
writeFileSync(`${ziel}/boden-licht.png`, png.PNG.sync.write(bild, { colorType: 0 }));
console.log(`${punkte} Punkte, ${Math.round(dreiecke)} Dreiecke, ${(gz.length / 1024).toFixed(0)} KB, Boden ${bw}×${bh}, ${((performance.now() - uhr) / 1000).toFixed(1)} s`);

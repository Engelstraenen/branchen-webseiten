import * as THREE from 'three';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
const hole = async u => { const r = await fetch(u); if (!r.ok) throw new Error(u + ' ' + r.status); return r; };
export async function pixel(url) {
  const b = await createImageBitmap(await (await hole(url)).blob(), { colorSpaceConversion: 'none', premultiplyAlpha: 'none' }), c = document.createElement('canvas'); c.width = b.width; c.height = b.height;
  const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(b, 0, 0); b.close(); return x.getImageData(0, 0, c.width, c.height);
}
export async function lagenbild(url, n, aniso) {
  const d = await pixel(url), t = new THREE.DataArrayTexture(new Uint8Array(d.data.buffer), d.width, d.height / n, n); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = aniso; t.needsUpdate = true; return t;
}
export async function bild(url, wdh, aniso = 1) { const d = await pixel(url), t = new THREE.DataTexture(new Uint8Array(d.data.buffer), d.width, d.height); t.wrapS = t.wrapT = wdh ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = aniso; t.needsUpdate = true; return t; }
/* Lichtbild: oben Himmel, darunter sechs halb so große Felder */
export async function lichtbild(url) {
  const d = await pixel(url), w = d.width, h = w / 2, q = d.data, a = new Uint8Array(w * w), b = new Uint8Array(h * h * 6); for (let i = 0; i < w * w; i++) a[i] = q[i * 4];
  for (let f = 0; f < 6; f++) { const ox = (f % 2) * h, oy = w + (f >> 1) * h; for (let y = 0; y < h; y++) for (let x = 0, k = ((oy + y) * w + ox) * 4, z = (f * h + y) * h; x < h; x++, k += 4) b[z + x] = q[k]; }
  const f = t => { t.magFilter = t.minFilter = THREE.LinearFilter; t.unpackAlignment = 1; t.generateMipmaps = false; t.needsUpdate = true; return t; };
  // Bild steht auf dem Kopf (oben = v 1): Zeilen spiegeln
  const kipp = (s, w, n) => { const z = new Uint8Array(w); for (let k = 0; k < n; k++) for (let y = 0; y < w >> 1; y++) { const i = (k * w + y) * w, j = (k * w + w - 1 - y) * w; z.set(s.subarray(i, i + w)); s.copyWithin(i, j, j + w); s.set(z, j); } return s; };
  const arr = new THREE.DataArrayTexture(kipp(b, h, 6), h, h, 6); arr.format = THREE.RedFormat;
  return { himmel: f(new THREE.DataTexture(kipp(a, w, 1), w, w, THREE.RedFormat)), klein: f(arr) };
}
export async function netz(url) {
  await MeshoptDecoder.ready; let p = await (await hole(url)).arrayBuffer(); if (new DataView(p).getUint16(0) === 0x1f8b) p = await new Response(new Blob([p]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(); const l = new DataView(p).getUint32(0, true), k = JSON.parse(new TextDecoder().decode(new Uint8Array(p, 4, l))); let o = 4 + l; const t = k.teile.map(n => { const a = new Uint8Array(p, o, n); o += n; return a; });
  const D = MeshoptDecoder, V = new Uint8Array(k.punkte * 20); D.decodeVertexBuffer(V, k.punkte, 20, t[0]); const I = new Uint32Array(k.dreiecke * 3); D.decodeIndexBuffer(new Uint8Array(I.buffer), I.length, 4, t[1]);
  const g = new THREE.BufferGeometry(), u16 = new THREE.InterleavedBuffer(new Uint16Array(V.buffer), 10), i8 = new THREE.InterleavedBuffer(new Int8Array(V.buffer), 20), i16 = new THREE.InterleavedBuffer(new Int16Array(V.buffer), 10);
  g.setAttribute('ort', new THREE.InterleavedBufferAttribute(u16, 4, 0, true)); g.setAttribute('nor', new THREE.InterleavedBufferAttribute(i8, 4, 8, true)); g.setAttribute('uvs', new THREE.InterleavedBufferAttribute(i16, 4, 6, true)); g.setIndex(new THREE.BufferAttribute(k.punkte < 65536 ? new Uint16Array(I) : I, 1));
  const gl = new THREE.BufferGeometry(); if (k.glasP) { const a = new Float32Array(k.glasP * 3), n = new Float32Array(k.glasP * 3), i = new Uint32Array(k.glasF * 3); D.decodeVertexBuffer(new Uint8Array(a.buffer), k.glasP, 12, t[2]); D.decodeVertexBuffer(new Uint8Array(n.buffer), k.glasP, 12, t[3]); D.decodeIndexBuffer(new Uint8Array(i.buffer), i.length, 4, t[4]); gl.setAttribute('position', new THREE.BufferAttribute(a, 3)); gl.setAttribute('normal', new THREE.BufferAttribute(n, 3)); gl.setIndex(new THREE.BufferAttribute(i, 1)); }
  let blatt = null; if (k.blatt) { const b = new Int8Array(k.blatt * 16); D.decodeVertexBuffer(new Uint8Array(b.buffer), k.blatt, 16, t[5]); blatt = { werte: b, n: k.blatt, mitte: k.blattM, halb: k.blattH }; }
  return { k, geometrie: g, glas: gl, blatt };
}
/* Küste samt Büschen, fertig gerechnet: Kopf, Gitter (x · Normale · Sonnensicht · Verdeckung), Buschliste */
export async function kueste(url) {
  await MeshoptDecoder.ready; const p = await new Response((await hole(url)).body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(), l = new DataView(p).getUint32(0, true), k = JSON.parse(new TextDecoder().decode(new Uint8Array(p, 4, l))), { NS, NZ, ZV, b } = k, n = NS * NZ;
  let o = 4 + l; const teil = m => { const a = new Uint8Array(p, o, m); o += m; return a; }, V = new Uint8Array(n * 16), W = new Uint8Array(b * 28); MeshoptDecoder.decodeVertexBuffer(V, n, 16, teil(k.teile[0])); MeshoptDecoder.decodeVertexBuffer(W, b, 28, teil(k.teile[1]));
  const X = new Float32Array(n), N = new Int8Array(n * 4), S = new Uint8Array(n * 4), Q = new Uint8Array(n * 4), vi = new Int32Array(V.buffer), vb = new Int8Array(V.buffer);
  for (let i = 0; i < n; i++) { X[i] = vi[i * 4] / 128; const e = i * 16, q = i * 4; for (let c = 0; c < 4; c++) { N[q + c] = vb[e + 4 + c]; S[q + c] = V[e + 8 + c]; Q[q + c] = V[e + 12 + c]; } }
  const wi = new Int32Array(W.buffer), ort = new Float32Array(b * 4), art = new Float32Array(b * 4), li = new Uint8Array(b * 4), li2 = new Uint8Array(b);
  for (let i = 0; i < b; i++) { for (let c = 0; c < 4; c++) { ort[i * 4 + c] = wi[i * 7 + c] / 128; li[i * 4 + c] = W[i * 28 + 20 + c]; } const e = i * 28 + 16; art.set([W[e], W[e + 1] / 255, W[e + 2] / 255, W[e + 3] ? 1 : -1], i * 4); li2[i] = W[i * 28 + 24]; }
  return { gitter: { NS, NZ, ZV, X, N, S, Q, Y: Float32Array.from(k.Y), zs: Float32Array.from(k.zs) }, macchia: { ort, art, li, li2 } };
}

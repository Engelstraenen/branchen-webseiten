// Staucht die rohen Netze mit meshoptimizer: node packen.mjs <roh-ordner> <ziel-ordner> raum …
import { readFileSync, writeFileSync } from 'node:fs'; import { createRequire } from 'node:module'; import { pathToFileURL } from 'node:url';
const M = await import(pathToFileURL(process.env.MODULE + '/meshoptimizer/index.js')); const { MeshoptEncoder: E } = M; await E.ready;
const [, , roh, ziel, ...raeume] = process.argv;
for (const r of raeume) {
  const d = readFileSync(`${roh}/${r}.roh`), l = d.readUInt32LE(0), k = JSON.parse(d.subarray(4, 4 + l)); let o = 4 + l; const nimm = n => { const b = new Uint8Array(d.subarray(o, o + n)); o += n; return b; };
  const V = nimm(k.punkte * 20), I = new Uint32Array(nimm(k.dreiecke * 12).buffer), gp = nimm(k.glasP * 12), gn = nimm(k.glasP * 12), gf = new Uint32Array(nimm(k.glasF * 12).buffer), bl = k.blatt ? nimm(k.blatt * 16) : null;
  const [re, n] = E.reorderMesh(I, true, true), W = new Uint8Array(n * 20); for (let i = 0; i < k.punkte; i++) if (re[i] !== 0xffffffff) W.set(V.subarray(i * 20, i * 20 + 20), re[i] * 20); k.punkte = n;
  const teile = [E.encodeVertexBuffer(W, n, 20), E.encodeIndexBuffer(new Uint8Array(I.buffer), I.length, 4), E.encodeVertexBuffer(gp, k.glasP, 12), E.encodeVertexBuffer(gn, k.glasP, 12), E.encodeIndexBuffer(new Uint8Array(gf.buffer), gf.length, 4)]; if (bl) teile.push(E.encodeVertexBuffer(bl, k.blatt, 16));
  k.teile = teile.map(t => t.length); let j = Buffer.from(JSON.stringify(k)); j = Buffer.concat([j, Buffer.alloc((4 - j.length % 4) % 4, 32)]); const h = Buffer.alloc(4); h.writeUInt32LE(j.length); const aus = Buffer.concat([h, j, ...teile.map(t => Buffer.from(t))]); writeFileSync(`${ziel}/${r}.bin`, aus); console.log(r, (aus.length / 1024 | 0) + ' KB', k.teile);
}

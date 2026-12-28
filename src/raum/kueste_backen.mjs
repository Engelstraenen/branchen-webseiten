// Rechnet Küste und Büsche einmal vorab: node kueste_backen.mjs → site/assets/raum/kueste.bin, kueste-m.bin (nach jeder Änderung an rechneKueste/macchiaListe)
import { writeFileSync } from 'node:fs'; import { gzipSync } from 'node:zlib'; import { MeshoptEncoder } from 'meshoptimizer';
import { rechneKueste, kuesteAus, macchiaListe } from './js/kueste.js';
await MeshoptEncoder.ready;
for (const klein of [false, true]) {
  const r = await rechneKueste(klein), { NS, NZ, X, N, S, Q } = r, n = NS * NZ, V = new Uint8Array(n * 16), vi = new Int32Array(V.buffer), m = macchiaListe(kuesteAus(r), klein), b = m.li2.length, W = new Uint8Array(b * 28), wi = new Int32Array(W.buffer);
  for (let i = 0; i < n; i++) { vi[i * 4] = Math.round(X[i] * 128); for (let c = 0; c < 4; c++) { V[i * 16 + 4 + c] = N[i * 4 + c]; V[i * 16 + 8 + c] = S[i * 4 + c]; V[i * 16 + 12 + c] = Q[i * 4 + c]; } }
  for (let i = 0; i < b; i++) { for (let c = 0; c < 4; c++) { wi[i * 7 + c] = Math.round(m.ort[i * 4 + c] * 128); W[i * 28 + 20 + c] = m.li[i * 4 + c]; } W.set([m.art[i * 4], m.art[i * 4 + 1] * 255, m.art[i * 4 + 2] * 255, m.art[i * 4 + 3] > 0 ? 1 : 0], i * 28 + 16); W[i * 28 + 24] = m.li2[i]; }
  const t = [MeshoptEncoder.encodeVertexBuffer(V, n, 16), MeshoptEncoder.encodeVertexBuffer(W, b, 28)]; let k = JSON.stringify({ NS, NZ, ZV: r.ZV, b, teile: t.map(x => x.length), Y: [...r.Y].map(x => +x.toFixed(4)), zs: [...r.zs].map(x => +x.toFixed(4)) }); while ((k.length + 4) % 4) k += ' ';
  const kopf = Buffer.alloc(4); kopf.writeUInt32LE(k.length); const o = gzipSync(Buffer.concat([kopf, Buffer.from(k), ...t]), { level: 9 }); writeFileSync(`../../site/assets/raum/kueste${klein ? '-m' : ''}.bin`, o); console.log(klein ? 'Handy' : 'Laptop', n, 'Punkte', b, 'Büsche', o.length >> 10, 'KB');
}

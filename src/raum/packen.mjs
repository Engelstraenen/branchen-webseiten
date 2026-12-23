// Staucht die rohen Netze mit meshoptimizer und gzip: node packen.mjs <roh-ordner> <ziel-ordner> raum …
// Je Raum zwei Dateien: <raum>.bin und <raum>-m.bin (Handy: Polster, Gefäße und Figur bis 12 mm, Felsen bis 35 mm Abweichung)
import { readFileSync, writeFileSync } from 'node:fs'; import { pathToFileURL } from 'node:url'; import { gzipSync } from 'node:zlib';
const M = await import(pathToFileURL(process.env.MODULE + '/meshoptimizer/index.js')); const { MeshoptEncoder: E, MeshoptSimplifier: V } = M; await E.ready; await V.ready;
const [, , roh, ziel, ...raeume] = process.argv, FLACH = new Set([0, 1, 2, 3, 13, 17, 18, 21]); // ebene Platten und Rahmen bleiben, wie sie sind
function leicht(P, I, k) { // P: 20 Bytes je Punkt
  const u = new Uint16Array(P.buffer), n8 = new Int8Array(P.buffer), i16 = new Int16Array(P.buffer), n = k.punkte, pos = new Float32Array(n * 3), att = new Float32Array(n * 7);
  for (let i = 0; i < n; i++) { for (let a = 0; a < 3; a++) { pos[i * 3 + a] = u[i * 10 + a] / 65535 * k.sk[a]; att[i * 7 + a] = n8[i * 20 + 8 + a] / 127; } for (let a = 0; a < 4; a++) att[i * 7 + 3 + a] = i16[i * 10 + 6 + a] / 32767; }
  const fest = [], frei = [], fels = []; for (let i = 0; i < I.length; i += 3) { const m = u[I[i] * 10 + 3] & 255; (FLACH.has(m) ? fest : m === 4 || m === 14 ? fels : frei).push(I[i], I[i + 1], I[i + 2]); }
  for (const [l, teil, grenze] of [[frei, .50, .012], [fels, .38, .035]]) { if (!l.length) continue;
    const [neu, f] = V.simplifyWithAttributes(new Uint32Array(l), pos, 3, att, 7, [.05, .05, .05, .8, .8, 6, 6], null, Math.floor(l.length * teil / 3) * 3, grenze, ['ErrorAbsolute', 'Sparse']); for (const x of neu) fest.push(x);
    console.log('  leicht', l.length / 3, '->', neu.length / 3, 'Abweichung', f.toFixed(4)); }
  return new Uint32Array(fest);
}
for (const r of raeume) for (const klein of [false, true]) {
  const d = readFileSync(`${roh}/${r}.roh`), l = d.readUInt32LE(0), k = JSON.parse(d.subarray(4, 4 + l)); let o = 4 + l; const nimm = n => { const b = new Uint8Array(d.subarray(o, o + n)); o += n; return b; };
  const P = nimm(k.punkte * 20); let I = new Uint32Array(nimm(k.dreiecke * 12).buffer); const gp = nimm(k.glasP * 12), gn = nimm(k.glasP * 12), gf = new Uint32Array(nimm(k.glasF * 12).buffer); let bl = k.blatt ? nimm(k.blatt * 16) : null;
  { const u = new Uint16Array(P.buffer), s = new Int16Array(P.buffer); for (let i = 0; i < k.punkte; i++) { for (let a = 6; a < 8; a++) s[i * 10 + a] = Math.max(-32768, Math.min(32767, Math.round(s[i * 10 + a] / 8) * 8)); for (let a = 8; a < 10; a++) s[i * 10 + a] = Math.max(-32768, Math.min(32767, Math.round(s[i * 10 + a] / 8) * 8)); } } // Texturmaß und Lichtbild brauchen nur 13 Bit
  if (klein) { I = leicht(P, I, k); k.dreiecke = I.length / 3; if (bl) { k.blatt = Math.floor(k.blatt * .78); bl = bl.slice(0, k.blatt * 16); } }
  const [re, n] = E.reorderMesh(I, true, true), W = new Uint8Array(n * 20); for (let i = 0; i < k.punkte; i++) if (re[i] !== 0xffffffff) W.set(P.subarray(i * 20, i * 20 + 20), re[i] * 20); k.punkte = n;
  const teile = [E.encodeVertexBuffer(W, n, 20), E.encodeIndexBuffer(new Uint8Array(I.buffer), I.length, 4), E.encodeVertexBuffer(gp, k.glasP, 12), E.encodeVertexBuffer(gn, k.glasP, 12), E.encodeIndexBuffer(new Uint8Array(gf.buffer), gf.length, 4)]; if (bl) teile.push(E.encodeVertexBuffer(bl, k.blatt, 16));
  k.teile = teile.map(t => t.length); let j = Buffer.from(JSON.stringify(k)); j = Buffer.concat([j, Buffer.alloc((4 - j.length % 4) % 4, 32)]); const h = Buffer.alloc(4); h.writeUInt32LE(j.length); const aus = gzipSync(Buffer.concat([h, j, ...teile.map(t => Buffer.from(t))]), { level: 9 }); writeFileSync(`${ziel}/${r}${klein ? '-m' : ''}.bin`, aus); console.log(r + (klein ? '-m' : ''), (aus.length / 1024 | 0) + ' KB', k.punkte, k.dreiecke, k.teile.join(' '));
}

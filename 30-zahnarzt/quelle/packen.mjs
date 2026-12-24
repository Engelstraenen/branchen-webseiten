// Netze + gebackenes Licht packen. Aufruf: node packen.mjs <arbeitsordner> (dort liegen die von modell/pakete.py geschriebenen Rohdaten)
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { MeshoptEncoder } from 'meshoptimizer/encoder';
import { MeshoptSimplifier } from 'meshoptimizer/simplifier';
const [, , ein] = process.argv, aus = new URL('../assets/3d/', import.meta.url).pathname; mkdirSync(aus, { recursive: true });
await MeshoptEncoder.ready; await MeshoptSimplifier.ready;
const lies = (n, T) => { const b = readFileSync(`${ein}/${n}`); return new T(b.buffer.slice(b.byteOffset, b.byteOffset + b.length)); };
function packe(name, teile) {
  const kopf = [], daten = []; let ort = 0;
  for (const { n, zielTris, uv: nurUv, beide, bisX, fein, fehler = .02 } of teile) {
    const uv = nurUv && !beide;
    let idx = lies(`${n}.idx`, Uint32Array); const pos = lies(`${n}.pos`, Float32Array), nor = lies(`${n}.nor`, Float32Array), ex = uv ? lies(`${n}.uv`, Float32Array) : lies(`${n}.licht`, Uint8Array), zahl = pos.length / 3, ex2 = beide ? lies(`${n}.uv`, Float32Array) : null;
    if (bisX) idx = idx.filter((_, i) => pos[idx[i - i % 3] * 3] < bisX); // Handy: was dort nie ins Bild kommt, fällt weg
    if (zielTris && zielTris * 3 < idx.length) {
      const eig = uv ? 5 : 6, at = new Float32Array(zahl * eig); for (let i = 0; i < zahl; i++) { at.set(nor.subarray(i * 3, i * 3 + 3), i * eig); if (uv) at.set(ex.subarray(i * 2, i * 2 + 2), i * eig + 3); else for (let q = 0; q < 3; q++) at[i * eig + 3 + q] = ex[i * 4 + q] / 255; }
      const [neu, f] = MeshoptSimplifier.simplifyWithAttributes(idx, pos, 3, at, eig, uv ? [.05, .05, .05, 2, 2] : [.25, .25, .25, .35, .35, .35], null, zielTris * 3, fehler, []); idx = neu; console.log(n, 'Dreiecke', idx.length / 3, 'Fehler', f.toFixed(4));
    }
    const benutzt = new Uint8Array(zahl); for (const z of idx) benutzt[z] = 1; // weggelassene Punkte dürfen keinen Platz überschreiben
    const [umlege, eindeutig] = MeshoptEncoder.reorderMesh(idx, true, true), lo = [9, 9, 9], hi = [-9, -9, -9]; for (let i = 0; i < pos.length; i++) { lo[i % 3] = Math.min(lo[i % 3], pos[i]); hi[i % 3] = Math.max(hi[i % 3], pos[i]); }
    const sp = hi.map((h, i) => h - lo[i]), breite = beide ? 20 : 16, v = new Uint8Array(eindeutig * breite), d = new DataView(v.buffer);
    for (let i = 0; i < zahl; i++) {
      const z = umlege[i]; if (!benutzt[i]) continue; const o = z * breite;
      for (let q = 0; q < 3; q++) { d.setUint16(o + q * 2, Math.round((pos[i * 3 + q] - lo[q]) / sp[q] * 65535), true); if (fein) d.setInt16(o + 6 + q * 2, Math.round(nor[i * 3 + q] * 32767), true); else d.setInt8(o + 8 + q, Math.round(nor[i * 3 + q] * 127)); }
      if (uv) for (let q = 0; q < 2; q++) d.setUint16(o + 12 + q * 2, Math.round(ex[i * 2 + q] * 65535), true); else for (let q = 0; q < 4; q++) v[o + 12 + q] = ex[i * 4 + q];
      if (beide) for (let q = 0; q < 2; q++) d.setUint16(o + 16 + q * 2, Math.round(ex2[i * 2 + q] * 65535), true);
    }
    const V = MeshoptEncoder.encodeVertexBuffer(v, eindeutig, breite), I = MeshoptEncoder.encodeIndexBuffer(new Uint8Array(idx.buffer, idx.byteOffset, idx.byteLength), idx.length, 4);
    kopf.push({ name: n, zahl: eindeutig, index: idx.length, breite, lo, sp, fein: !!fein, uv: uv || !!beide, licht: !uv, v: [ort, V.length], i: [ort + V.length, I.length] }); ort += V.length + I.length; daten.push(V, I);
  }
  let k = Buffer.from(JSON.stringify(kopf)); k = Buffer.concat([k, Buffer.alloc((4 - k.length % 4) % 4, 32)]); const l = Buffer.alloc(4); l.writeUInt32LE(k.length); const b = Buffer.concat([l, k, ...daten.map((x) => Buffer.from(x))]); writeFileSync(aus + name, b); console.log(name, (b.length / 1024).toFixed(0), 'KB', kopf.map((x) => `${x.name} ${x.zahl} Punkte`).join(', '));
}
const B = { beide: true };
packe('form.bin', [{ n: 'zahn', zielTris: 100000, fein: true }, { n: 'platte', zielTris: 22000, uv: true }, { n: 'block', zielTris: 16000, uv: true }, { n: 'keramik', zielTris: 17000, ...B }, { n: 'gummi', ...B }, { n: 'olive', ...B }, { n: 'stahl', ...B }]);
packe('form-m.bin', [{ n: 'zahn', zielTris: 46000, fein: true }, { n: 'platte', zielTris: 10000, uv: true }, { n: 'block', zielTris: 7000, uv: true }, { n: 'keramik', zielTris: 8000, bisX: 5, ...B }, { n: 'gummi', bisX: 5, ...B }, { n: 'olive', bisX: 5, ...B }, { n: 'stahl', zielTris: 8000, bisX: 5, ...B }]);

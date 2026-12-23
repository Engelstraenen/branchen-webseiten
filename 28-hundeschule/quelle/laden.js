// Lädt die gepackten Netze: gzip, Spalten getrennt, Differenzen (siehe modell/packen.py)
import { BufferAttribute, BufferGeometry } from 'three';

export async function holeBytes(url) {
  const a = await fetch(url); if (!a.ok) throw new Error(url);
  return new Uint8Array(await new Response(a.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
}

export async function netz(url) {
  const roh = await holeBytes(url), sicht = new DataView(roh.buffer), kl = sicht.getUint32(0, true);
  const kopf = JSON.parse(new TextDecoder().decode(roh.subarray(4, 4 + kl))); let o = 4 + kl;
  const lies = (Art, n, spalten) => {
    const g = Art.BYTES_PER_ELEMENT, aus = new Art(n * spalten);
    for (let s = 0; s < spalten; s++) {
      let v = 0;
      for (let i = 0; i < n; i++) { let d = 0; for (let k = 0; k < g; k++) d |= roh[o + k * n + i] << (8 * k); v = (v + d) | 0; aus[i * spalten + s] = v; }
      o += n * g;
    }
    return aus;
  };
  const { n, i } = kopf, geo = new BufferGeometry();
  geo.setAttribute('position', new BufferAttribute(lies(Int16Array, n, 3), 3));
  geo.setAttribute('normal', new BufferAttribute(lies(Int8Array, n, 3), 3, true));
  geo.setAttribute('licht', new BufferAttribute(lies(Uint16Array, n, 2), 2, true));
  geo.setAttribute('farbe', new BufferAttribute(lies(Uint8Array, n, 4), 4));
  geo.setAttribute('korn', new BufferAttribute(lies(Int16Array, n, 2), 2));
  geo.setIndex(new BufferAttribute(lies(Uint32Array, i, 1), 1));
  geo.userData = kopf;
  return geo;
}

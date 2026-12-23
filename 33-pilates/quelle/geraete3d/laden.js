// Liest geraete.bin.gz (backen.mjs): je Netz Punkte, Normalen mit Umgebungslicht, Maserungs-UV und Dreiecke, als Differenzen gepackt.
import { BufferAttribute, BufferGeometry, InterleavedBuffer, InterleavedBufferAttribute } from 'three';

const summe = (a) => { for (let i = 1; i < a.length; i++) a[i] += a[i - 1]; return a; };

export async function modelle(url) {
  const antwort = await fetch(url);
  if (!antwort.ok) throw new Error(`Modelle: ${antwort.status}`);
  const daten = await new Response(antwort.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  const lang = new DataView(daten).getUint32(4, true), kopf = JSON.parse(new TextDecoder().decode(new Uint8Array(daten, 8, lang))), ab = 8 + Math.ceil(lang / 4) * 4;
  const geraete = {};
  for (const m of kopf.netze) {
    const pos = new Float32Array(m.n * 3), nor = new Int8Array(m.n * 4), uv = new Int16Array(m.n * 2);
    m.p.forEach((o, a) => { const q = summe(new Uint16Array(daten, ab + o, m.n)), k = m.spanne[a] / 65535; for (let i = 0; i < m.n; i++) pos[i * 3 + a] = m.min[a] + q[i] * k; });
    m.q.forEach((o, a) => { const q = summe(new Int8Array(daten, ab + o, m.n)); for (let i = 0; i < m.n; i++) nor[i * 4 + a] = q[i]; });
    m.t.forEach((o, a) => { const q = summe(new Int16Array(daten, ab + o, m.n)); for (let i = 0; i < m.n; i++) uv[i * 2 + a] = q[i]; });
    const idx = summe(new Int32Array(daten, ab + m.x, m.i)), g = new BufferGeometry(), n4 = new InterleavedBuffer(nor, 4);
    g.setAttribute('position', new BufferAttribute(pos, 3));
    g.setAttribute('normal', new InterleavedBufferAttribute(n4, 3, 0, true));
    g.setAttribute('aLicht', new InterleavedBufferAttribute(n4, 1, 3, true));
    g.setAttribute('uv', new BufferAttribute(uv, 2));
    g.setIndex(new BufferAttribute(m.n > 65535 ? new Uint32Array(idx) : new Uint16Array(idx), 1));
    const k = ((geraete[m.geraet] ||= {})[m.knoten] ||= { ort: m.ort, netze: {} });
    k.netze[m.stoff] = g;
  }
  return geraete;
}

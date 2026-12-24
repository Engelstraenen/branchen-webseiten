// Liest ein Modellpaket (backen.py): je Teil Punkte, Umgebungslicht, Kantenwert und Dreiecke als Differenzen. Normalen entstehen hier.
const summe = (a) => { for (let i = 1; i < a.length; i++) a[i] += a[i - 1]; return a; };

/* Rechnet in kleinen Portionen, damit das Scrollen beim Laden nicht stockt */
export const portion = (ms = 6) => { let t = performance.now(); return async () => { if (performance.now() - t > ms) { await new Promise((ok) => setTimeout(ok)); t = performance.now(); } }; };

export async function paket(url) {
  const antwort = await fetch(url);
  if (!antwort.ok) throw new Error(`Knochen: ${antwort.status}`);
  const d = await new Response(antwort.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  const lang = new DataView(d).getUint32(4, true), kopf = JSON.parse(new TextDecoder().decode(new Uint8Array(d, 8, lang))), ab = 8 + lang;
  const luft = portion(), teile = [];
  for (const t of kopf.teile) {
    await luft();
    const n = t.n, nt = t.i / 3, p = new Float32Array(n * 3), idx = n > 65535 ? new Uint32Array(t.i) : new Uint16Array(t.i);
    t.p.forEach((o, a) => { const q = summe(new Uint16Array(d, ab + o, n)), k = t.sp / 65535; for (let i = 0; i < n; i++) p[i * 3 + a] = t.min[a] + q[i] * k; });
    const f = summe(new Int16Array(d, ab + t.x[0], nt)), g = new Int16Array(d, ab + t.x[1], nt), h = new Int16Array(d, ab + t.x[2], nt);
    for (let i = 0; i < nt; i++) { const a = f[i] & 65535; idx[i * 3] = a; idx[i * 3 + 1] = a + g[i]; idx[i * 3 + 2] = a + h[i]; }
    const ao = summe(new Uint8Array(d, ab + t.a, n)), kante = summe(new Uint8Array(d, ab + t.k, n)), nor = normalen(p, idx), mehr = new Uint8Array(n * 2);
    for (let i = 0; i < n; i++) { mehr[i * 2] = ao[i]; mehr[i * 2 + 1] = kante[i]; }
    const max = [0, 1, 2].map((a) => { let m = -1e9; for (let i = a; i < p.length; i += 3) if (p[i] > m) m = p[i]; return m; });
    teile.push({ name: t.name, stoff: t.stoff, p, nor, mehr, idx, min: t.min, max });
  }
  kopf.teile = teile; return kopf;
}

export function normalen(p, idx) {
  const n = new Float32Array(p.length);
  for (let i = 0; i < idx.length; i += 3) {
    const a = idx[i] * 3, b = idx[i + 1] * 3, c = idx[i + 2] * 3, ux = p[b] - p[a], uy = p[b + 1] - p[a + 1], uz = p[b + 2] - p[a + 2], vx = p[c] - p[a], vy = p[c + 1] - p[a + 1], vz = p[c + 2] - p[a + 2];
    const x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx;
    for (const k of [a, b, c]) { n[k] += x; n[k + 1] += y; n[k + 2] += z; }
  }
  const q = new Int16Array(p.length / 3 * 4);
  for (let i = 0, j = 0; i < p.length; i += 3, j += 4) { const l = 32767 / (Math.hypot(n[i], n[i + 1], n[i + 2]) || 1); q[j] = n[i] * l; q[j + 1] = n[i + 1] * l; q[j + 2] = n[i + 2] * l; }
  return q;
}

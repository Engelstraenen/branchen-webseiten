/* Läuft im Browser: Halle und Bauteile zusammensetzen, je Bauzustand die Lage aller sichtbaren Teile ausrechnen */
import { teile, lichter, karten, holzatlas, W, scheibe, lage, quader, FARBE, teil, ecke, v3, karte } from './halle.js';
import { baueHalle, baueSaege } from './szene.js';
import { saetze, bauteile, baueKabine, bauePlanke, baueBlatt } from './kabine.js';
import * as L from '/assets/js/werklagen.js';
baueHalle(); baueSaege(); baueKabine(); bauePlanke(); baueBlatt();
{ // Messkugel: Wie hell ist es über der Bühne, je Richtung?
  const p = teil('sonde'), n = 400; for (let i = 0; i < n; i++) { const y = 1 - (2 * (i + 0.5)) / n, r = Math.sqrt(1 - y * y), w = i * 2.399963, N = v3(Math.cos(w) * r, y, Math.sin(w) * r), P = v3(L.BUEHNE.x - 0.6, 1.3, L.BUEHNE.z + 0.6); ecke(p, FARBE('#888888'), P, N, [0, 0], P); if (i > 1) p.idx.push(0, i - 1, i); }
}
const BB = 10.4, BT = 9.2; karte('buehne', [L.BUEHNE.x - BB / 2, 0, L.BUEHNE.z + BT / 2], [BB, 0, 0], [0, 0, -BT], [0.48, 0.465, 0.44], 0.034);
const pose = (t, z) => {
  const c = t.c, g = t.gruppe;
  if (t.satz === 'saege') return z === 'S' ? { p: t.ort, q: L.EINS } : null;
  if (t.satz === 'planke') {
    if (t.fuge != null) return z === 'S' ? L.fugenlage(t.fuge) : null;
    if (t.stueck >= 0 && (z === 'S' || z === 'S2')) return L.planke(t.stueck, z);
    if (t.stueck >= 2 || !'EG'.includes(z)) return null;
    const w = L.wandlage(t.schicht, z === 'E' ? 1 : 0); return { p: c.map((x, i) => x + w.p[i]), q: w.q };
  }
  const gehoert = { A: ['lager'], T: ['boecke', 'sockel', 'links', 'rechts', 'hinten'], W: ['sockel', 'links', 'rechts', 'hinten', 'bankO', 'bankL', 'bankU', 'einzel', 'relief', 'klein'], P: ['palette1', 'palette2', 'palette3', 'palette4'], X: ['platte', 'halter'], Z: [] }[z]; if (!gehoert) return null;
  const kern = ['sockel', 'links', 'rechts', 'hinten', 'decke', 'front', 'glas', 'tuer', 'bankO', 'bankL', 'bankU', 'ofen', 'gitter', 'steine', 'einzel', 'relief', 'klein'];
  if (z === 'A') { if (t.sorte) return L.ausgelegt(t.sorte, t.n, t.achse, t.flach); if (g !== 'lager') return null; }
  else if (!gehoert.includes(g) && !('ZPX'.includes(z) && kern.includes(g))) return null;
  if (z === 'P' && t.pack != null) return L.verpackt(t.pack, t.achse);
  const G = L.gruppenlage(z, g), v = L.dreh(G.q, c.map((x, i) => x - L.GRUPPEN[g][i])); return { p: G.p.map((x, i) => x + v[i]), q: G.q };
};
const zust = {}; for (const z of ['S', 'S2', 'E', 'G', 'A', 'T', 'W', 'Z', 'P', 'X']) zust[z] = bauteile.map((t) => { const l = pose(t, z); return l && [...l.p, ...l.q]; });
const b64 = (a) => new Promise((f) => { const r = new FileReader(); r.onload = () => f(r.result.split(',')[1]); r.readAsDataURL(new Blob([a])); });
const o = { lichter, karten, W, bauteile, zust, BUEHNE: L.BUEHNE, LINIE: L.LINIE, teile: {} };
const alles = { ...teile, ...Object.fromEntries(Object.entries(saetze).map(([k, v]) => ['#' + k, v])) };
for (const [k, t] of Object.entries(alles)) { o.teile[k] = {}; for (const f of ['pos', 'nrm', 'uv', 'ton', 'alb', 'glut', 'probe', 'mat', 'teil']) if (t[f]) o.teile[k][f] = await b64(new Float32Array(t[f]).buffer); o.teile[k].idx = await b64(new Uint32Array(t.idx).buffer); }
o.holz = holzatlas().toDataURL('image/png').split(',')[1];
window.__ergebnis = o;

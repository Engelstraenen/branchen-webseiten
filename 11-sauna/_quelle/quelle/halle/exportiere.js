import { teile, lichter, karten, pivots, holzatlas, HALLE, PLAETZE } from '/__q__/szene.js';
const b64 = (a) => new Promise((f) => { const r = new FileReader(); r.onload = () => f(r.result.split(',')[1]); r.readAsDataURL(new Blob([a])); });
const o = { lichter, karten, pivots, HALLE, PLAETZE, teile: {} };
for (const [k, t] of Object.entries(teile)) {
  o.teile[k] = {};
  for (const f of ['pos', 'nrm', 'uv', 'ton', 'alb', 'glut', 'probe']) o.teile[k][f] = await b64(new Float32Array(t[f]).buffer);
  o.teile[k].idx = await b64(new Uint32Array(t.idx).buffer);
}
o.holz = holzatlas().toDataURL('image/png').split(',')[1];
window.__ergebnis = o;

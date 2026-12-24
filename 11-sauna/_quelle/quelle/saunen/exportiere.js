import { NAMEN, KARTE, SCHRAEGE, lauf, masse } from '/__q__/szene.js';
const b64 = (a) => new Promise((f) => { const r = new FileReader(); r.onload = () => f(r.result.split(',')[1]); r.readAsDataURL(new Blob([a])); });
window.__lauf = async (name) => {
  const s = lauf(name), o = { lichter: s.lichter, karten: s.karten, pivots: s.pivots, KARTE, SCHRAEGE, teile: {} };
  if (!['leer', 'kran', 'gurte', 'fundament', 'eckraum'].includes(name)) o.masse = masse(name.replace(/2$|holz$/, ''), name === 'garten2');
  for (const [k, t] of Object.entries(s.teile)) {
    o.teile[k] = {};
    for (const f of ['pos', 'nrm', 'uv', 'ton', 'alb', 'glut', 'glut2', 'probe', 'kanten']) o.teile[k][f] = await b64(new Float32Array(t[f]).buffer);
    o.teile[k].idx = await b64(new Uint32Array(t.idx).buffer);
  }
  return o;
};
window.__namen = NAMEN;

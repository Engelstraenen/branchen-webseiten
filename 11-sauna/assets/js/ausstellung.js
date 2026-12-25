/*
 * Seite „Alle sechs Saunen“: eine einzige 3D-Bühne, durch die man scrollt.
 * Jede Sauna steht zuerst fertig da und lässt sich drehen, zeigt dann ihre Besonderheit, wird von oben zum eigenen Grundriss,
 * und aus diesem Grundriss wächst die nächste. Das Zeichnen selbst macht saunen3d.js, die Planmaße kommen aus riss.js.
 */
import { MODELLE, OEFEN } from '../../planer/js/daten.js?v=7';
import { riss, garten, ecke, SCHNITTHOEHE } from './riss.js?v=7';

const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const klemme = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), teil = (x, a, b) => klemme((x - a) / (b - a)), weich = (x) => x * x * (3 - 2 * x), sanft = (x) => x * x * x * (x * (x * 6 - 15) + 10), misch = (a, b, t) => a + (b - a) * t;
const daten = JSON.parse($('#modelldaten').textContent), NAMEN = Object.keys(daten);
const ruhig = matchMedia('(prefers-reduced-motion: reduce)'), schmal = matchMedia('(max-width: 860px)');
const gang = $('.gang'), flaeche = $('.gang__bild canvas'), svg = $('.riss'), abschnitte = [$('.auftakt'), ...$$('.modell'), $('.vergleich__buehne')];
const mass = (k, klein) => { const m = MODELLE[k]; return klein ? m.groessen[0] : m.groessen.find((g) => g.id === m.vorauswahl) ?? m.groessen[0]; };
const RISS = Object.fromEntries(NAMEN.map((k) => [k, riss(k, mass(k))])); RISS.garten2 = riss('garten', mass('garten', true));

/* ---------- Blickwinkel je Sauna: Stand, Besonderheit ---------- */
const BLICK = {
  kubus: { stand: { az: 27, el: 9 }, moment: { az: 16, el: 5, ziel: [0.05, 1.08, -0.1], zoom: 1.36 }, seite: 'r' },
  panorama: { stand: { az: -36, el: 9 }, moment: { az: -61, el: 7, ziel: [-0.3, 1.0, 0.1], zoom: 1.12 }, seite: 'l' },
  infrarot: { stand: { az: 24, el: 8 }, moment: { az: 6, el: 5, ziel: [0, 0.95, 0], zoom: 1.13, hoch: 1.18 }, seite: 'r' },
  bio: { stand: { az: -26, el: 9 }, moment: { az: -10, el: 4, ziel: [-0.12, 1.06, 0], zoom: 1.22 }, seite: 'l' },
  eck: { stand: { az: 41, el: 10 }, moment: { az: 52, el: 13, ziel: [0.1, 1.05, -0.1], zoom: 0.86 }, seite: 'r' },
  garten: { stand: { az: 30, el: 9 }, moment: { az: 21, el: 11, ziel: [0, 1.05, 0], zoom: 0.94 }, seite: 'l' },
};
/* Aufstellung im Auftakt: quer in zwei Reihen, hochkant in drei */
const GRUPPE = {
  quer: { kubus: [0, 0, 0], panorama: [3.7, 0.25, 0.12], infrarot: [-3.05, 0.5, 0.05], bio: [-1.75, -3.7, 0.1], eck: [-5.35, -3.2, 0.25], garten: [2.3, -4.1, 0], kam: { az: 9, el: 15, ziel: [-0.4, 0.85, -1.6], b: 12.1, h: 4.7 } },
  hoch: { kubus: [0.05, 0, 0], infrarot: [-2.4, 0.25, 0.1], bio: [2.75, 0.1, -0.1], garten: [0.05, -5, 0], eck: [-3.25, -4.8, 0.2], panorama: [3.5, -4.9, -0.1], kam: { az: 3, el: 31, ziel: [0.12, 0.9, -2.3], b: 8.9, h: 5.6 } },
};
const gruppe = () => (quer && H >= 500 ? GRUPPE.quer : GRUPPE.hoch);
const kappen = (k) => RISS[k].kappen;

/* ---------- Bühnenmaße ---------- */
let W = 1, H = 1, quer = true, feld = {};
function vermesse() {
  W = innerWidth; H = $('.gang__bild').clientHeight; quer = W >= 700 && W / H > 1.05; const flach = H < 500, oben = flach ? 54 : quer ? 84 : 62, unten = flach ? 50 : 74;
  feld = quer ? { r: [W * (flach ? 0.44 : 0.375), W * 0.975, oben, H - unten - (flach ? 2 : 26)], l: [W * 0.025, W * (flach ? 0.56 : 0.625), oben, H - unten - (flach ? 2 : 26)] } : { r: [14, W - 14, oben, H * 0.468], l: [14, W - 14, oben, H * 0.468] };
}
const mitte = (f) => ({ cx: (f[0] + f[1]) / 2, cy: (f[2] + f[3]) / 2 });
function stand(k, extra = {}, klein = false) {
  if (k === 'garten') return amHaken(extra, klein);
  const g = mass(k, klein), f = feld[BLICK[k].seite], { az, el } = { ...BLICK[k].stand, ...extra }, a = (az * Math.PI) / 180, e = (el * Math.PI) / 180, u = k === 'garten' ? 0.16 : 0.02;
  const w = (g.b + u) * Math.abs(Math.cos(a)) + (g.t + u) * Math.abs(Math.sin(a)), hh = g.h * Math.cos(e) + ((g.b + u) * Math.abs(Math.sin(a)) + (g.t + u) * Math.abs(Math.cos(a))) * Math.sin(e);
  return { az, el, fov: 25, ziel: [0, g.h * 0.475, 0], pxm: Math.min((f[1] - f[0]) / (w * 1.12), (f[3] - f[2]) / (hh * 1.12)), ...mitte(f) };
}
/* GARTEN am Kran: Fundament, schwebende Sauna, Traverse und Haken müssen ins Bild */
const SOCKEL = 0.1, HANG = 0.52;
function amHaken({ az, el } = {}) {
  const b = BLICK.garten.stand, f = feld.l, hoch = quer ? 4.62 : 4.0; az ??= b.az; el ??= b.el; const a = (az * Math.PI) / 180, e = (el * Math.PI) / 180, w = 3.4 * Math.abs(Math.cos(a)) + 2.9 * Math.abs(Math.sin(a)), tief = (3.4 * Math.abs(Math.sin(a)) + 2.9 * Math.abs(Math.cos(a))) * Math.sin(e) * 0.5, hh = hoch * Math.cos(e) + tief, oben = quer ? Math.min(f[2], 84) - (H < 500 ? 10 : 60) : f[2] - 8, unten = f[3] - (!quer ? 26 : H >= 500 ? 34 : 14), pxm = Math.min((f[1] - f[0]) / (w * 1.08), (unten - oben) / (hh * 1.06));
  return { az, el, fov: 25, ziel: [0, (hoch - tief) / 2, 0], pxm, cx: (f[0] + f[1]) / 2, cy: (oben + unten) / 2 };
}
/* Waagerechte Ausdehnung einer Sauna im Bild, damit sie nie unter den Text gerät */
function kanten(k, K) {
  const g = mass(k, k === 'garten' && klein), a = (K.az * Math.PI) / 180, e = (K.el * Math.PI) / 180, D = H / 2 / (K.pxm * Math.tan((K.fov * Math.PI) / 360)), aus = [];
  for (const x of [-g.b / 2, g.b / 2]) for (const z of [-g.t / 2, g.t / 2]) for (const y of [0, g.h]) { const p = [x - K.ziel[0], y - K.ziel[1], z - K.ziel[2]], v = p[0] * Math.cos(a) - p[2] * Math.sin(a), n = (p[0] * Math.sin(a) + p[2] * Math.cos(a)) * Math.cos(e) + p[1] * Math.sin(e); aus.push(K.cx + (v * K.pxm * D) / Math.max(0.3, D - n)); }
  return [Math.min(...aus), Math.max(...aus)];
}
function nah() { const g = mass('garten'), f = feld.l, a = (21 * Math.PI) / 180, w = (g.b + 0.16) * Math.cos(a) + (g.t + 0.16) * Math.sin(a), hh = g.h + 0.6; return Math.min((f[1] - f[0]) / (w * 1.12), (f[3] - f[2]) / (hh * 1.12)); }
function moment(k) {
  const m = BLICK[k].moment, s = k === 'garten' ? { ...stand('garten'), pxm: nah() } : stand(k), z = quer ? m.zoom : m.hoch ?? 1 + (m.zoom - 1) * 0.25, K = { ...s, az: m.az, el: m.el, ziel: m.ziel, pxm: s.pxm * z }; if (!quer && m.hoch) K.cy -= mass(k).h * 0.475 * s.pxm * (z - 1);   // am Handy wächst die Kabine nach oben, der Text darunter bleibt frei
  if (quer) { const [l, r] = kanten(k, K), f = feld[BLICK[k].seite]; if (BLICK[k].seite === 'r') K.cx += Math.max(0, f[0] - l); else K.cx -= Math.max(0, r - f[1]); } return K;
}
function plan(k, r = RISS[k]) {
  const f = feld[BLICK[k].seite], passt = (q) => Math.min((f[1] - f[0]) / (q.b + (quer ? 1.5 : 0.95)), (f[3] - f[2]) / (q.t + (quer ? 1.45 : 1.25)));
  return { az: 0, el: 90, fov: 4, ziel: [quer ? -0.12 : -0.13, SCHNITTHOEHE, 0.16], pxm: Math.min(passt(r), passt(RISS.garten) * 1.3), ...mitte(f) };
}
const fahrt = (a, b, t) => ({ az: misch(a.az, b.az, t), el: misch(a.el, b.el, t), fov: a.fov * (b.fov / a.fov) ** t, ziel: a.ziel.map((x, i) => misch(x, b.ziel[i], t)), pxm: a.pxm * (b.pxm / a.pxm) ** t, cx: misch(a.cx, b.cx, t), cy: misch(a.cy, b.cy, t) });

/* ---------- Zustände, die per Klick wechseln und nachgleiten ---------- */
const gleit = {}; const gl = (n, zielwert, start = zielwert) => { const g = (gleit[n] ??= { ist: start, soll: zielwert }); g.soll = zielwert; return g.ist; };
let grad = null, gewaehlt = ['kubus', 'panorama', 'infrarot'], klein = false, ofen = 'elektro', dreh = 0, schwung = 0, zieht = false, wo = 0, istWo = 0;

/* ---------- Grundriss als Tinte über dem 3D ---------- */
const NS = 'http://www.w3.org/2000/svg', neu = (n, k, e = svg) => { const x = document.createElementNS(NS, n); x.setAttribute('class', k); e.append(x); return x; };
const L = { um: neu('path', 'riss__um'), wand: neu('path', 'riss__wand'), tuer: neu('path', 'riss__tuer'), mb: neu('path', 'riss__mass'), mt: neu('path', 'riss__mass'), zb: neu('text', 'riss__zahl'), zt: neu('text', 'riss__zahl'), worte: [0, 1, 2].map(() => neu('text', 'riss__wort')), stab: neu('path', 'riss__mass'), meter: [0, 1].map(() => neu('text', 'riss__meter')) };
let P = (x, z, y = SCHNITTHOEHE) => [0, 0], stiftHoehe = SCHNITTHOEHE;
const pfad = (p, zu) => p.map(([x, z], i) => { const [a, b] = P(x, z, stiftHoehe); return `${i ? 'L' : 'M'}${a.toFixed(1)} ${b.toFixed(1)}`; }).join('') + (zu ? 'Z' : '');
function zug(el, d, z, a = 1) { el.setAttribute('d', d); const n = el.getTotalLength?.() ?? 0; el.style.strokeDasharray = z < 0.999 ? `${n * z} ${n + 1}` : 'none'; el.style.opacity = z > 0.003 ? a : 0; }
/* von, nach: Grundrisse · m: Übergang dazwischen · z: wie weit gezeichnet · a: Deckkraft · details: Wände, Tür, Wörter von „nach“ (oder „von“, solange m < .5) */
function zeichneRiss({ von, nach = von, m = 0, z, a, details, name }) {
  svg.style.visibility = a > 0.003 && z > 0.003 ? '' : 'hidden'; if (svg.style.visibility) return; svg.style.opacity = a;
  const um = von.aussen.map((p, i) => p.map((x, k) => misch(x, nach.aussen[i][k], m))), b = misch(von.b, nach.b, m), t = misch(von.t, nach.t, m), r = m < 0.5 ? von : nach; zug(L.um, pfad(um, true), teil(z, 0, 0.6));
  zug(L.wand, r.waende.map((p) => pfad(p, true)).join(''), 1, details);
  const T = buehne.meta.saunen[name]?.pivots?.tuer; if (T && details > 0.003) { const d0 = [T.rx * T.sinn, T.rz * T.sinn], n = [-T.rz, T.rx], bo = []; for (let i = 0; i <= 18; i++) { const w = (i / 18) * Math.PI * 0.5; bo.push([T.x + (d0[0] * Math.cos(w) + n[0] * Math.sin(w)) * T.breit, T.z + (d0[1] * Math.cos(w) + n[1] * Math.sin(w)) * T.breit]); } zug(L.tuer, pfad(bo) + pfad([[T.x, T.z], bo[18]]), 1, details); } else L.tuer.style.opacity = 0;
  const mz = teil(z, 0.35, 1), y = -t / 2 - 0.26, x = -b / 2 - 0.26, zs = weich(mz) * 0.5, e = 0.055, strich = (p, q) => pfad([p, q]);
  zug(L.mb, strich([-b * zs, y], [b * zs, y]) + [-1, 1].map((s) => strich([s * b * zs - e, y + e], [s * b * zs + e, y - e]) + strich([s * b * zs, y - 0.09], [s * b * zs, y + 0.12])).join(''), 1, mz); zug(L.mt, strich([x, -t * zs], [x, t * zs]) + [-1, 1].map((s) => strich([x - e, s * t * zs + e], [x + e, s * t * zs - e]) + strich([x - 0.09, s * t * zs], [x + 0.12, s * t * zs])).join(''), 1, mz);
  const [bx, by] = P(0, y, stiftHoehe), [tx, ty] = P(x, 0, stiftHoehe); L.zb.setAttribute('x', bx); L.zb.setAttribute('y', by - 10); L.zb.textContent = `${Math.round(b * 20 * weich(mz)) * 5} cm`; L.zt.setAttribute('transform', `translate(${tx - 11} ${ty}) rotate(-90)`); L.zt.textContent = `${Math.round(t * 20 * weich(mz)) * 5} cm`; L.zb.style.opacity = L.zt.style.opacity = mz;
  L.worte.forEach((w, i) => { const q = r.worte[i]; w.style.opacity = q ? details : 0; if (!q) return; const [a1, b1] = P(q[1], q[2], stiftHoehe); w.textContent = q[0]; w.setAttribute('x', a1); w.setAttribute('y', b1 + 5); w.style.textAnchor = q[3] ?? 'middle'; });
}

/* ---------- Was ist bei Scrollstand p zu sehen? p = Nummer des Abschnitts + Anteil ---------- */
let buehne = null, zeit = 0;
const gartenName = () => (klein ? 'garten2' : 'garten');
/* Sauna samt Zubehör (Holzofen der GARTEN steckt in einem eigenen Modell) */
function stelle(bild, k, s) {
  if (k === 'infrarot' && s.licht && !s.licht[2]) s = { ...s, licht: [s.licht[0], s.licht[1], 0.75 * (1 - (s.papier ?? 0))] };   // die Strahler sind an, solange die Kabine angeheizt dasteht
  if (k !== 'garten') { bild.saunen.push({ name: k, ...s }); return; }
  const g = gl('klein', +klein), o = gl('holz', +(ofen === 'holz')), auf = [];
  if (g < 0.5) auf.push(['garten', g * 2]); else auf.push(['garten2', (1 - g) * 2]);
  for (const [name, z] of auf) {
    const e = { ...s, name, papier: Math.max(s.papier ?? 0, teil(z, 0, 0.5)), strich: Math.max(s.strich ?? 0, teil(z, 0, 0.5)), sicht: (s.sicht ?? 1) * (1 - teil(z, 0.55, 1)) };
    bild.saunen.push({ ...e, ohne: o > 0.5 ? ['ofen', 'steine'] : [], versatzOfen: 0 });
    if (o > 0.5 && buehne.da('gartenholz')) { const d = name === 'garten' ? [0, 0, 0] : [0.5, 0, -0.25]; bild.saunen.push({ ...e, name: 'gartenholz', nur: ['ofen', 'steine'], versatz: d, licht: [e.licht?.[0] ?? 1, e.licht?.[1] ?? 1, 0] }); }
  }
}
function schritt(k, q) {   // q: 0 = fertige Sauna, 1 = Grundriss
  const o = mass(k, k === 'garten' && klein).h - 0.1; return { dach: sanft(teil(q, 0, 0.58)), schnitt: q > 0.3 ? misch(o + 0.02, SCHNITTHOEHE, sanft(teil(q, 0.3, 0.86))) : 99, papier: teil(q, 0.42, 0.95), strich: teil(q, 0.3, 0.92), licht: [1, 1 - 0.5 * teil(q, 0.3, 0.8), 0], tuer: 0 };
}
function amKran(bild, y, { gurte, kran, sicht }, s) {   // Gurte, Traverse mit Haken, gezeichnetes Fundament und der Schatten der schwebenden Sauna
  const kl = gl('klein', +klein), strecke = [misch(1, 1.08 / 1.586, kl), 1, misch(1, 0.8, kl)], frei = y - SOCKEL, g = mass('garten', kl > 0.5);
  if (gurte > 0.002) bild.saunen.push({ name: 'gurte', hoehe: y, strecke, da: gurte }); if (kran < 4.9) bild.saunen.push({ name: 'kran', hoehe: y + kran, strecke, da: gurte > 0.002 ? gurte : 1 - teil(kran, 3.5, 4.9) });
  bild.saunen.push({ name: 'fundament', strecke: [misch(1, 2.4 / 3.4, kl), 1, misch(1, 2.4 / 2.9, kl)], papier: 1, strich: 1, sicht });
  bild.glanz *= 1 - sicht;   // auf dem Fundament im Garten spiegelt nichts
  s.schatten = 1 - teil(frei, 0, 0.3); bild.schwebe = [g.b / 2 - 0.04, g.t / 2 - 0.04, 0.07 + frei * 0.42, (0.62 / (1 + frei * 0.7)) * sicht * (1 - teil(frei, 1.2, 2.6))];
}
const tuerAuf = (k, w) => { const T = buehne.meta.saunen[k]?.pivots?.tuer; return T ? -T.sinn * w : 0; };

function bildBei(p) {
  const bild = { saunen: [], plan: 0, raster: 0, glanz: quer || p < 0.5 || p > NAMEN.length + 0.95 ? 1 : 0.42, skizzen: {} }, a = Math.min(abschnitte.length - 1, Math.floor(p)), t = p - a, R = { a: 0, z: 0 }; let kam; stiftHoehe = SCHNITTHOEHE;
  if (a === 0) {                                                                   // Auftakt: alle sechs
    const G = gruppe(), f = weich(teil(t, 0.12, 1)), K = G.kam, r = gruppenfeld();
    for (const k of NAMEN) {
      const [x, z, ry] = G[k], passt = gl('grad-' + k, grad === null || daten[k].grad === grad ? 0 : 1), weg = k === 'kubus' ? 0 : quer ? teil(t, 0.1, 0.5) : teil(t, 0.05, 0.24), y = Math.max(k === 'kubus' ? passt * (1 - teil(t, 0.3, 0.8)) : passt, weg);
      const s = { x, z, ry: ry * (k === 'kubus' ? 1 : 1), papier: teil(y, 0.1, 1), strich: teil(y, 0, 0.8), sicht: k === 'kubus' ? 1 : quer ? 1 - teil(t, 0.42, 0.78) : 1 - teil(t, 0.2, 0.34),   // am Handy sind die anderen fort, bevor der Bildrand sie anschneidet
        licht: [1, 1 - y * 0.6, 0], tuer: 0 };
      if (k === 'garten') bild.saunen.push({ name: 'garten', ...s }); else stelle(bild, k, s);
    }
    kam = fahrt({ az: K.az, el: K.el, fov: 24, ziel: K.ziel, pxm: Math.min((r[1] - r[0]) / K.b, (r[3] - r[2]) / K.h), ...mitte(r) }, stand('kubus'), f); kam.az += dreh * f;
  } else if (a <= NAMEN.length) {
    const k = NAMEN[a - 1], n = NAMEN[a], q = teil(t, 0.44, 0.65), mo = sanft(teil(t, 0.1, 0.28)), S = schritt(k, q), RK = k === 'garten' && klein ? RISS.garten2 : RISS[k];
    kam = fahrt(stand(k), moment(k), mo); kam.az += dreh * (1 - sanft(teil(q, 0, 0.7)));
    const ab = teil(t, 0.8, 0.88), fort = teil(t, 0.79, 0.86), an = teil(t, 0.8, 0.9), wx = teil(t, 0.87, 1), planK = plan(k, RK);
    kam = fahrt(kam, planK, sanft(q)); bild.plan = teil(q, 0.42, 1) * (1 - teil(wx, 0.05, 0.6)); bild.raster = teil(q, 0.6, 1) * (1 - teil(wx, 0, 0.35));
    /* Besonderheit */
    const v = teil(t, 0.12, 0.3) * (1 - teil(q, 0, 0.3)), s = { ...S };
    if (k === 'kubus') { s.tuer = tuerAuf(k, 1.35 * sanft(teil(t, 0.12, 0.27))); s.licht[1] += 0.28 * v; }
    if (k === 'panorama') { const e = sanft(teil(t, 0.14, 0.24)) * (1 - sanft(teil(t, 0.32, 0.42))); s.glas = {}; for (const [i, d] of [['glas0', 0, 1], ['glas1', 0, 1], ['glas2', -1, 0], ['glas3', -1, 0]].entries()) { const g = e * (0.34 + i * 0.09); s.glas[d[0]] = [d[1] * g, 0, d[2] * g]; } }
    if (k === 'infrarot') { const w = sanft(teil(t, 0.16, 0.34)) * (1 - teil(q, 0.2, 0.7)); s.tuer = tuerAuf(k, misch(0.42, 0.95, mo)); s.licht = [s.licht[0] * (1 - 0.24 * w), s.licht[1] * (1 - 0.6 * w), (0.75 + 0.35 * w) * (1 - (s.papier ?? 0))]; }
    if (k === 'bio') { s.tuer = tuerAuf(k, 0.95 * sanft(teil(t, 0.14, 0.28))); bild.dampf = { k: 0.55 * teil(t, 0.1, 0.24) * (1 - teil(q, 0, 0.4)), zeit, ort: [-0.56, 0.84, 0.52] }; }
    if (k === 'eck') {
      const w = sanft(teil(t, 0.1, 0.22)) * (1 - sanft(teil(q, 0.05, 0.45))), d = sanft(teil(t, 0.2, 0.36)) * (1 - sanft(teil(q, 0, 0.45))), Z = buehne.meta.SCHRAEGE;
      bild.wand = { sicht: w, weg: { eckhinten: [0, 0, -(1 - w) * 0.9], ecklinks: [-(1 - w) * 0.9, 0, 0], eckdecke: [0, (1 - d) * 1.6, -(1 - w) * 0.9] } }; bild.skizzen.ecke = { strich: w, sicht: w };
      if (d > 0) { s.schraege = [Z.y - Z.luft + 0.0015 + (1 - d) * 0.75, Z.neigung, Z.z]; s.teile = { ...s.teile, first: teil(d, 0.97, 1) * (S.dach > 0.002 ? 0 : 1) }; bild.saunen.push({ name: 'eckraum', nur: ['schraeg'], dach: Math.max(1 - d, S.dach) * 0.4, sicht: teil(d, 0.05, 0.3), papier: S.papier, licht: S.licht }); }
    }
    if (k === 'garten') {   // hängt am Haken, wird abgesetzt, dann gehen die Gurte ab, das Licht an und erst jetzt kommen Steine und Handtücher hinein
      const y = misch(HANG, SOCKEL, sanft(teil(t, 0.1, 0.24))), an2 = weich(teil(t, 0.25, 0.33)); s.hoehe = y * (1 - sanft(teil(q, 0, 0.5))); s.licht = [s.licht[0], s.licht[1] * an2, 0]; s.teile = { steine: teil(t, 0.26, 0.31), lose: teil(t, 0.27, 0.32) };
      amKran(bild, y, { gurte: 1 - teil(t, 0.24, 0.27), kran: sanft(teil(t, 0.26, 0.42)) * 5, sicht: 1 - teil(q, 0.2, 0.55) }, s); bild.skizzen.garten = { strich: 1, sicht: 1 - teil(q, 0.3, 0.8) };
    }
    if (k !== 'infrarot' && k !== 'kubus' && k !== 'bio' || q > 0.3) s.tuer = Math.abs(s.tuer) > 0.01 ? misch(s.tuer, tuerAuf(k, Math.PI / 2), sanft(teil(q, 0.3, 0.9))) : tuerAuf(k, (Math.PI / 2) * sanft(teil(q, 0.45, 0.95)));
    if (t < 0.87) stelle(bild, k, { ...s, strich: Math.min(s.strich, 1 - ab), sicht: 1 - fort });
    R.von = RK; R.name = k === 'garten' ? gartenName() : k; R.z = teil(q, 0.55, 1); R.a = 1; R.details = teil(q, 0.75, 1) * (1 - teil(t, 0.78, 0.82));
    /* Übergang: der Grundriss wird zum nächsten, daraus wächst die nächste Sauna */
    if (t > 0.78) {
      const u = sanft(teil(t, 0.79, 0.89)); R.nach = n ? RISS[n] : null; R.m = u;
      if (n) {
        if (u >= 0.5) { R.name = n; R.details = teil(t, 0.85, 0.89) * (1 - teil(wx, 0.05, 0.3)); }
        R.a = 1 - teil(wx, 0.12, 0.45); kam = fahrt(planK, plan(n), u); const st = stand(n); st.az += dreh; kam = fahrt(kam, st, sanft(wx)); const N = schritt(n, 1 - wx);
        if (n === 'garten') { const y = HANG + 3 * (1 - weich(teil(wx, 0.22, 1))), e = { hoehe: y, da: teil(wx, 0.3, 0.45), licht: [1, 0, 0], teile: { steine: 0, lose: 0 } }; stiftHoehe = misch(SCHNITTHOEHE, 0, teil(wx, 0, 0.2)); R.a = 1 - teil(wx, 0.24, 0.42); if (wx > 0.3) { amKran(bild, y, { gurte: e.da, kran: 0, sicht: teil(wx, 0.3, 0.5) }, e); stelle(bild, n, e); } bild.skizzen.garten = { strich: 1, sicht: teil(wx, 0.35, 0.75) }; R.details = 0; }
        else if (t > 0.8) { if (n === 'infrarot') N.tuer = misch(tuerAuf(n, 0.42), tuerAuf(n, Math.PI / 2), 1 - sanft(wx)); else N.tuer = tuerAuf(n, (Math.PI / 2) * (1 - sanft(teil(wx, 0.1, 0.7)))); stelle(bild, n, { ...N, strich: Math.min(N.strich, an), sicht: teil(t, 0.8, 0.86) }); }
      } else {                                                                     // letzter Plan → Nebeneinander
        R.nach = R.von; R.a = 1 - teil(t, 0.79, 0.85); if (t > 0.9) R.stab = true; const f = sanft(teil(t, 0.84, 1)); kam = fahrt(planK, reihe(bild, 1 - teil(t, 0.86, 1)), f); bild.plan = 1 - teil(t, 0.86, 0.95); bild.raster = 1 - teil(t, 0.79, 0.86);
      }
    }
  } else { kam = reihe(bild, 0); R.stab = true; }
  bild.kam = kam; return [bild, R];
}
/* Meterstab links neben den Saunen */
function stab(R) {
  const an = R.stab && quer ? reihe.sicht : 0; L.stab.style.opacity = an; for (const w of L.meter) w.style.opacity = an; if (an < 0.003) return false; svg.style.visibility = ''; svg.style.opacity = 1; for (const e of [L.um, L.wand, L.tuer, L.mb, L.mt, L.zb, L.zt, ...L.worte]) e.style.opacity = 0;
  const x = W * 0.05 + 40, [, y0] = P(0, 0, 0), h = (m) => y0 - (y0 - P(0, 0, 2)[1]) * (m / 2); let d = `M${x} ${h(0)}V${h(2.5)}`; for (let i = 0; i <= 25; i++) d += `M${x} ${h(i / 10).toFixed(1)}h${i % 10 ? (i % 5 ? 7 : 12) : 20}`; L.stab.setAttribute('d', d);
  L.meter.forEach((w, i) => { w.textContent = `${i + 1} m`; w.setAttribute('x', x + 42); w.setAttribute('y', h(i + 1) + 5); }); return true;
}
const NEBEN = () => ((quer ? 18 : 24) * Math.PI) / 180, breit = (k) => mass(k).b * Math.cos(NEBEN()) + mass(k).t * Math.sin(NEBEN());
/* Drei (Handy: zwei) gewählte Saunen im selben Maßstab über ihren Tabellenspalten */
function reihe(bild, q) {
  const sp = $$('.saeule').map((e) => { const r = e.getBoundingClientRect(), o = flaeche.getBoundingClientRect(); return { id: e.dataset.id, x: r.left + r.width / 2, b: r.width, y: r.top - o.top }; }), f = feld.r, oben = $('.vergleich__kopf').getBoundingClientRect().bottom - flaeche.getBoundingClientRect().top + 8;
  const a = NEBEN(), br = breit, unten = (sp[0]?.y ?? H * 0.8) - 14, b = sp[0]?.b ?? 200, ids = sp.map((s) => s.id), eng = ids.length > 1 ? Math.max(...ids.slice(1).map((k, i) => (br(k) + br(ids[i])) / 2)) : 0, rand = quer ? br(ids.at(-1) ?? 'kubus') / 2 + 0.1 : Math.max(...ids.map(br), 1) / 2;
  const wunsch = quer ? Math.min((W - (sp.at(-1)?.x ?? W / 2)) / rand, (unten - oben) / 2.75, ...sp.map((s) => s.b / (br(s.id) + 0.27))) : Math.min(b / (eng * 1.09 || 9), b / 2.24 / rand, (unten - oben) / 2.6), pxm = Math.exp(gl('massstab', Math.log(wunsch))), cy = unten - pxm * 1.3; reihe.pxm = pxm; reihe.sicht = 1 - teil(q, 0, 0.4);
  for (const k of NAMEN) {
    const i = sp.findIndex((s) => s.id === k), da = gl('reihe-' + k, i >= 0 ? 1 : 0), x = i >= 0 ? gl('reihex-' + k, sp[i].x) : gl('reihex-' + k, gleit['reihex-' + k]?.soll ?? W / 2); if (da < 0.004 || q >= 1) continue;
    const y = Math.max(1 - da, q), s = { x: (x - W / 2) / pxm, z: 0, ry: -a + (dreh * Math.PI) / 180, papier: teil(y, 0.15, 0.7), strich: teil(y, 0.05, 0.6), sicht: 1 - teil(y, 0.6, 1), licht: [1, 1, 0], tuer: 0 }; if (k === 'infrarot') s.licht[2] = 0.75 * (1 - s.papier); bild.saunen.push({ name: k, ...s });
  }
  return { az: 0, el: 7, fov: 12, ziel: [0, 1.05, 0], pxm, cx: W / 2, cy };
}
function gruppenfeld() { const k = $('.auftakt__kopf').getBoundingClientRect(), o = flaeche.getBoundingClientRect(), y = k.bottom - o.top; if (quer && H < 500) return [W * 0.42, W * 0.925, 62, H - 42]; return quer ? [W * 0.03, W * 0.97, Math.min(y + 4, H * 0.45), H - 74] : [10, W - 10, Math.min(y + 42, H * 0.68), H - 50]; }

/* ---------- Schleife ---------- */
let laeuft = false, letzte = 0, fertig = false, sichtbar = true, alteP = -1, neuZeichnen = true;
const brauche = (p) => { const a = Math.floor(p), t = p - a; if (a === 0) return t > 0.75 ? ['kubus'] : NAMEN; if (a > NAMEN.length) return [...gewaehlt]; const k = NAMEN[a - 1], n = NAMEN[a]; return [t < 0.87 && k, t > 0.8 && n].filter(Boolean); };
function scrollstand() {
  const y = scrollY; for (let i = abschnitte.length - 1; i >= 0; i--) { const e = abschnitte[i], o = e.offsetTop + gang.offsetTop; if (y >= o - 1) return i === abschnitte.length - 1 ? i : i + klemme((y - o) / e.offsetHeight, 0, 0.99999); } return 0;
}
function ruhigP(p) { const a = Math.floor(p), t = p - a; if (a > NAMEN.length) return p; if (a === 0) return 0; return a + (t < 0.2 ? 0 : t < 0.5 ? 0.38 : t < 0.86 ? 0.74 : 0); }
function wecke() { neuZeichnen = true; if (!laeuft && sichtbar) { laeuft = true; letzte = performance.now(); requestAnimationFrame(takt); } }
function takt(jetzt) {
  const dt = klemme((jetzt - letzte) / 1000, 0, 0.06); letzte = jetzt; let weiter = false; wo = scrollstand(); const zielP = ruhig.matches ? ruhigP(wo) : wo;
  if (Math.abs(zielP - istWo) > 1.2 || ruhig.matches) istWo = zielP; else { istWo += (zielP - istWo) * (1 - Math.exp(-dt * 11)); if (Math.abs(zielP - istWo) < 0.0004) istWo = zielP; else weiter = true; }
  for (const g of Object.values(gleit)) if (g.ist !== g.soll) { if (ruhig.matches) g.ist = g.soll; else { const gross = Math.abs(g.soll) > 2 || Math.abs(g.ist) > 2, d = g.soll - g.ist; g.ist = gross ? (Math.abs(d) < 0.4 ? g.soll : g.ist + d * (1 - Math.exp(-dt * 7))) : g.ist + Math.sign(d) * Math.min(Math.abs(d), dt * 1.35); } if (g.ist !== g.soll) weiter = true; }
  if (!zieht && Math.abs(schwung) > 0.4) { dreh += schwung * dt; schwung *= Math.exp(-dt * 3.2); weiter = true; }
  zeit += dt; texte(istWo); const da = buehne && brauche(istWo).every((k) => buehne.da(k)); gang.classList.toggle('laedt', !!buehne && !da);
  if (da && (neuZeichnen || weiter || alteP !== istWo)) {
    if (Math.floor(istWo) !== Math.floor(alteP) && Math.floor(alteP) >= 0 && Math.abs(dreh) > 180) dreh = ((dreh + 540) % 360) - 180;
    const [bild, R] = bildBei(istWo); neuZeichnen = false; if (Object.values(gleit).some((g) => g.ist !== g.soll)) weiter = neuZeichnen = true; buehne.zeichne(bild); P = (x, z, y) => buehne.punkt(x, y, z);
    if (!stab(R)) { if (R.von) zeichneRiss({ m: 0, ...R, nach: R.nach ?? R.von }); else svg.style.visibility = 'hidden'; } if (Math.floor(istWo) === 0) schilder(); if (bild.dampf?.k > 0.01 && !ruhig.matches) { weiter = neuZeichnen = true; }
    if (!fertig) { fertig = true; gang.classList.add('steht'); } alteP = istWo; window.__bild = bild;
  }
  const p2 = Math.floor(istWo); if (p2 !== takt.a) { takt.a = p2; leiste(p2); }
  if (weiter) requestAnimationFrame(takt); else laeuft = false;
}

/* ---------- Texte, Leiste, Schilder ---------- */
const blaetter = $$('.modell').map((s) => $$('.blatt', s)), FENSTER = [[-0.08, 0.15], [0.2, 0.43], [0.62, 0.785]];
function texte(p) {
  blaetter.forEach((bl, i) => { const t = p - i - 1; bl.forEach((e, j) => { let [a, b] = FENSTER[j]; const x = t > a && t < b ? 1 : 0; if (e.dataset.da !== String(x)) { e.dataset.da = x; e.inert = !x; } }); });
  gang.dataset.ende = p > NAMEN.length + 0.9 ? 'vergleich' : p > 0.12 ? 'ja' : 'nein'; { const k = NAMEN[Math.min(NAMEN.length, Math.max(1, Math.round(p))) - 1], f = p > NAMEN.length + 0.9 ? [0, W] : feld[BLICK[k].seite]; if (f) gang.style.setProperty('--gx', `${(f[0] + f[1]) / 2}px`); } $('.auftakt__fest').dataset.da = p < 0.12 ? 1 : 0; $('.auftakt__fest').inert = p >= 0.12; $('.vergleich__fest').dataset.da = p > NAMEN.length + 0.93 ? 1 : 0; $('.griff').dataset.da = ((p >= 0.97 && p - Math.floor(p) < 0.1) || (p > 0.9 && p - Math.floor(p) > 0.985)) && p < NAMEN.length + 1 ? 1 : 0;
}
function leiste(a) { $$('.leiste a').forEach((e, i) => { const an = i === a - 1; if (an) e.setAttribute('aria-current', 'true'); else e.removeAttribute('aria-current'); if (an) { const l = e.parentElement; l.scrollTo({ left: e.offsetLeft - (l.clientWidth - e.offsetWidth) / 2, behavior: 'smooth' }); } }); }
const hinten = (k) => gruppe()[k][1] < -1;
function schilder() {   // Namen im Auftakt hängen an ihren Saunen
  const G = gruppe(); for (const e of $$('.auftakt .liste a')) { const k = e.dataset.id, [x, z] = G[k], g = mass(k), [a, b] = buehne.punkt(x, hinten(k) ? g.h : 0, hinten(k) ? z - g.t / 2 : z + g.t / 2 + 0.1); e.style.transform = `translate(${a.toFixed(1)}px, ${b.toFixed(1)}px) translate(-50%, ${hinten(k) ? '-100%' : '0'})`; e.classList.toggle('matt', grad !== null && daten[k].grad !== grad); }
}
function springe(i, sofort) { const e = abschnitte[i], y = e.offsetTop + gang.offsetTop; if (sofort || ruhig.matches || Math.abs(y - scrollY) < H * 1.2) { scrollTo({ top: y, behavior: sofort || ruhig.matches ? 'auto' : 'smooth' }); wecke(); return; } gang.classList.add('blende'); setTimeout(() => { scrollTo({ top: y, behavior: 'instant' }); dreh = schwung = 0; wecke(); setTimeout(() => gang.classList.remove('blende'), 60); }, 190); }
addEventListener('click', (ev) => { const a = ev.target.closest?.('a[href^="#"]'), i = a ? NAMEN.indexOf(a.hash.slice(1)) : -1; if (i < 0 || ev.metaKey || ev.ctrlKey) return; ev.preventDefault(); history.pushState(null, '', a.hash); springe(i + 1); });
addEventListener('popstate', () => { const i = NAMEN.indexOf(location.hash.slice(1)); if (i >= 0) springe(i + 1); });

/* ---------- Drehen: ziehen, wischen, Pfeiltasten ---------- */
{ let x0 = 0, tz = 0, start = null; const darf = () => { const t = istWo - Math.floor(istWo); return (istWo >= 0.95 && t < 0.46) || t > 0.95 || istWo >= NAMEN.length + 1; };
  flaeche.addEventListener('pointerdown', (e) => { if (e.button || !darf()) return; start = [e.clientX, e.clientY]; zieht = e.pointerType === 'mouse'; x0 = e.clientX; tz = e.timeStamp; schwung = 0; if (zieht) flaeche.setPointerCapture(e.pointerId); });
  flaeche.addEventListener('pointermove', (e) => { if (!start) return; if (!zieht) { if (Math.abs(e.clientX - start[0]) < 6) return; zieht = true; x0 = e.clientX; } const d = e.clientX - x0, dt = Math.max(1, e.timeStamp - tz); x0 = e.clientX; tz = e.timeStamp; dreh -= (d / Math.min(W, 900)) * 230; schwung = misch(schwung, (-d / Math.min(W, 900)) * 230 * (1000 / dt), 0.35); gang.classList.add('gedreht'); wecke(); });
  const ende = () => { start = null; zieht = false; if (Math.abs(schwung) > 500) schwung = Math.sign(schwung) * 500; if (ruhig.matches) schwung = 0; wecke(); }; for (const n of ['pointerup', 'pointercancel']) flaeche.addEventListener(n, ende);
  flaeche.addEventListener('keydown', (e) => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (!d || !darf()) return; e.preventDefault(); schwung = 0; dreh += d * 15; wecke(); });
  flaeche.addEventListener('click', (e) => { if (istWo > 0.12 || !buehne) return; let best = null; const G = gruppe(); for (const k of NAMEN) { const q = buehne.punkt(G[k][0], 1, G[k][1]), d = Math.hypot(q[0] - e.clientX, q[1] - e.clientY); if (!best || d < best[0]) best = [d, k]; } if (best[0] < W * 0.14) { history.pushState(null, '', '#' + best[1]); springe(NAMEN.indexOf(best[1]) + 1); } });
}

/* ---------- Temperatur ---------- */
$$('.grade button').forEach((b) => b.addEventListener('click', () => { const g = +b.dataset.grad; grad = grad === g ? null : g; $$('.grade button').forEach((x) => x.setAttribute('aria-pressed', +x.dataset.grad === grad)); $('.grade__text').textContent = grad === null ? $('.grade__text').dataset.leer : b.dataset.text; wecke(); }));

/* ---------- GARTEN: Größe und Ofen ---------- */
const euro = (n) => n.toLocaleString('de-DE') + ' €', gf = $('#garten-wahl');
function gartenPreis() {
  const g = mass('garten', klein), holz = ofen === 'holz'; $('#garten-preis').textContent = euro(g.preis + (holz ? OEFEN.holz.aufpreis : 0)); $('#garten-werte').textContent = `${String(g.b).replace('.', ',')} × ${String(g.t).replace('.', ',')} m, ${holz ? 'Holzofen ' + OEFEN.holz.leistung + ' mit Schornstein' : 'Elektroofen ' + (g.elektro ?? OEFEN.elektro.leistung)}`.replace(' kW', '\u00a0kW');
  $('#garten-imbild').textContent = `Im Bild: ${klein ? '2\u00a0×\u00a02' : '3\u00a0×\u00a02,5'}\u00a0m${holz ? ' mit Holzofen' : ''} für ${$('#garten-preis').textContent.replace(' ', '\u00a0')}.`;
  /* Plätze und Aufheizzeit sind nur für die große genannt, bei 2 × 2 m bleiben die Zeilen weg */
  for (const dt of $$('#garten .werte dt')) { const dd = dt.nextElementSibling; dd.dataset.gross ??= dd.textContent; if (/Plätze|Aufheizen/.test(dt.textContent)) dt.hidden = dd.hidden = klein; if (dt.textContent === 'Anschluss') dd.textContent = klein ? '9\u00a0kW, 400 Volt, oder Holzofen' : dd.dataset.gross; }
  for (const a of $$('#garten a[href*="planer"]')) a.href = `../planer/?modell=garten&groesse=${g.id}&ofen=${ofen}`;
}
gf.addEventListener('input', () => { klein = gf.groesse.value === 'klein'; ofen = gf.ofen.value; gartenPreis(); wecke(); if (buehne) Promise.all([buehne.lade('garten2', kappen('garten2')), buehne.lade('gartenholz')]).then(wecke); });
gartenPreis();

/* ---------- Vergleich ---------- */
const zeilen = [['Maße (B × T × H)', 'masse'], ['Klima', 'klima'], ['Aufheizen', 'zeit'], ['Anschluss', 'anschluss'], ['Strom je Abend', 'strom'], ['Plätze', 'plaetze'], ['Preis inkl. MwSt.', 'preis']], wahl = $('#vergleich-wahl'), tabelle = $('#vergleich-tabelle');
function zeigeVergleich() {
  const max = schmal.matches ? 2 : 3; gewaehlt = gewaehlt.slice(-max); for (const b of wahl.children) b.setAttribute('aria-pressed', gewaehlt.includes(b.dataset.id)); const ids = NAMEN.filter((k) => gewaehlt.includes(k));
  $('.saeulen').style.setProperty('--n', ids.length); tabelle.style.setProperty('--n', ids.length); $('.saeulen').innerHTML = ids.map((k) => `<li class="saeule" data-id="${k}"><b>${daten[k].name}</b><span>${daten[k].preis}</span></li>`).join('');
  const teile = ids.map((k) => breit(k) + 0.3), ganz = teile.reduce((x, y) => x + y, 0); $('.saeulen').style.setProperty('--spalten', teile.map((x) => `${x.toFixed(3)}fr`).join(' '));
  let sp = $('colgroup', tabelle); if (!sp) { sp = document.createElement('colgroup'); tabelle.tHead.before(sp); } sp.innerHTML = '<col style="width:17%">' + teile.map((x) => `<col style="width:${((80 * x) / ganz).toFixed(2)}%">`).join('') + '<col style="width:3%">';
  tabelle.tHead.innerHTML = `<tr><td></td>${ids.map((k) => `<th scope="col">${daten[k].name}</th>`).join('')}</tr>`; tabelle.tBodies[0].innerHTML = zeilen.map(([titel, feld]) => `<tr><th scope="row">${titel}</th>${ids.map((k) => `<td>${daten[k][feld]}</td>`).join('')}</tr>`).join('');
  $('#vergleich-hinweis').textContent = `Bis zu ${max === 2 ? 'zwei' : 'drei'} Modelle im selben Maßstab. Eine weitere Auswahl ersetzt die älteste.`; wecke();
}
for (const [id, m] of Object.entries(daten)) { const b = Object.assign(document.createElement('button'), { type: 'button', textContent: m.name }); b.dataset.id = id; b.addEventListener('click', () => { if (!gewaehlt.includes(id)) gewaehlt.push(id); else if (gewaehlt.length > 1) gewaehlt = gewaehlt.filter((x) => x !== id); zeigeVergleich(); }); wahl.append(b); }
schmal.addEventListener('change', zeigeVergleich);

/* ---------- Stromkosten: alle sechs auf einer Skala ---------- */
const f = $('#strom'), zahl = (n, s) => n.toLocaleString('de-DE', { minimumFractionDigits: s, maximumFractionDigits: s });
function rechne() {
  const cent = +f.cent.value, abende = +f.abende.value, kwh = daten[f.modell.value].kwh, max = Math.max(...NAMEN.map((k) => daten[k].kwh)) * 0.6; $('#cent-wert').textContent = `${cent} Cent`; $('#abende-wert').textContent = abende;
  $('#je-abend').textContent = `${zahl((kwh * cent) / 100, 2)} €`; $('#je-monat').textContent = `${zahl(kwh, kwh % 1 ? 1 : 0)} kWh je Abend. Bei ${abende} ${abende === 1 ? 'Abend' : 'Abenden'} im Monat sind das ${zahl((kwh * cent * abende) / 100, 2)} €.`;
  for (const b of $$('.stab')) { const w = (daten[b.dataset.id].kwh * cent) / 100; b.style.setProperty('--l', klemme(w / max, 0.02)); $('output', b).textContent = `${zahl(w, 2)} €`; b.setAttribute('aria-pressed', b.dataset.id === f.modell.value); }
}
f.addEventListener('input', rechne); $$('.stab').forEach((b) => b.addEventListener('click', () => { f.modell.value = b.dataset.id; rechne(); })); rechne();

/* ---------- Start ---------- */
addEventListener('scroll', wecke, { passive: true }); addEventListener('resize', () => { vermesse(); buehne?.groesse(); wecke(); });
new IntersectionObserver(([e]) => { sichtbar = e.isIntersecting; if (sichtbar) wecke(); }).observe($('.gang__bild')); document.addEventListener('visibilitychange', () => { if (!document.hidden) wecke(); });
function ohne3d(grund) { console.info('Ausstellung ohne 3D:', grund?.message ?? grund); buehne = null; document.documentElement.classList.remove('mit3d'); for (const e of $$('[inert]')) e.inert = false; }
vermesse(); zeigeVergleich(); wecke();
if (/[?&]ohne3d/.test(location.search)) ohne3d('Test');
else import('./saunen3d.js?v=7').then(async (m) => {
  const sparsam = matchMedia('(pointer: coarse)').matches || W < 900; buehne = window.__buehne = await m.baueBuehne(flaeche, { sparsam, dichte: sparsam ? 1.75 : 2 });
  buehne.skizze('garten', garten(!quer)); buehne.skizze('ecke', ecke(buehne.meta.SCHRAEGE)); buehne.renderer.domElement.addEventListener('webglcontextlost', () => ohne3d('Grafikkontext verloren'));
  const jetzt = Math.floor(scrollstand()), folge = [...new Set([...brauche(scrollstand()), ...NAMEN.slice(Math.max(0, jetzt - 1)), ...NAMEN])];
  for (const k of folge) { await buehne.lade(k, kappen(k)); wecke(); if (k === 'eck') { buehne.ladeWand().then(wecke); buehne.lade('eckraum').then(wecke); } if (k === 'garten') for (const n of ['fundament', 'gurte', 'kran']) buehne.lade(n).then(wecke); }
}).catch(ohne3d);

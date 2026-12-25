/*
 * Baut die Ausstellungshalle samt Werkstatt als Dreiecke für das Backprogramm (licht.c).
 * Läuft nur beim Bauen im Browser, nie auf der Webseite. Die sechs Saunen kommen aus der Klasse `Sauna` des Planers.
 * Gang: Blick nach -z, Saunen rechts (+x), Glaswand am Ende. Meter, Boden auf y = 0.
 */
import * as T from '/planer/vendor/three-r188.min.js';
import { Sauna } from '/planer/js/sauna3d.js?v=7';
import { MODELLE } from '/planer/js/daten.js?v=7';
import { ofenplatz } from '/planer/js/flaeche.js?v=7';
import { PLATZ, ENDE } from '/assets/js/hallenweg.js';
import { holztafel, BRETTER } from '/planer/js/holz.js?v=7';

export const HALLE = { xl: -3.4, xr: 5.35, za: 13, ze: ENDE, h: 4.2, front: 2.2 };
const W = { xl: -9, xr: 11, za: ENDE - 0.16, ze: ENDE - 18, h: 5.8 };   // Werkstatt
const { xl, xr, za, ze, h: H } = HALLE;

/* ---------- Holz: eine Tafel für alle, je Holzart 8 Zeilen, unten eine weiße Zeile ---------- */
const ARTEN = ['innen', 'fichte', 'kelo', 'thermo'];
const MASERUNG = {
  innen: { grund: '#dcb888', dunkel: '#c0935c', hell: '#efd7ae', streuung: 0.05, ringe: 9, risse: 0, aeste: 0.1 },
  fichte: { grund: '#cfa26b', dunkel: '#a87845', hell: '#e6c391', streuung: 0.09, ringe: 11, risse: 0, aeste: 0.2 },
  kelo: { grund: '#7d6f62', dunkel: '#443a32', hell: '#a19384', streuung: 0.13, ringe: 12, risse: 8, aeste: 0.4 },
  thermo: { grund: '#5e412e', dunkel: '#38251a', hell: '#7f5b41', streuung: 0.13, ringe: 9, risse: 0, aeste: 0.22 },
};
const ZEILEN = ARTEN.length * BRETTER;
export function holzatlas() {
  const c = document.createElement('canvas'), tafeln = ARTEN.map((a, i) => holztafel(MASERUNG[a], [41, 5, 23, 11][i]));
  c.width = tafeln[0].width; c.height = tafeln[0].height * ARTEN.length;
  tafeln.forEach((t, i) => c.getContext('2d').drawImage(t, 0, i * t.height));
  return c;
}
const lin = (s) => { const c = new T.Color(s); return [c.r, c.g, c.b]; };
const MITTEL = Object.fromEntries(ARTEN.map((a) => [a, lin(MASERUNG[a].grund)]));

/* ---------- Teile sammeln ---------- */
export const teile = {};
export const lichter = [];
export const karten = [];   // Flächen mit eigener Lichtkarte
export const pivots = {};
const neu = () => ({ pos: [], nrm: [], uv: [], ton: [], alb: [], glut: [], probe: [], idx: [] });
const teil = (n) => (teile[n] ??= neu());
let wuerfel = 7;
const zuf = () => { wuerfel = (wuerfel * 16807) % 2147483647; return wuerfel / 2147483647; };
const zw = (a, b) => a + zuf() * (b - a);

/* Stoff: { art: Holzart | null, farbe: [r,g,b] linear, ton: Helligkeit je Brett, glut: Leuchtkraft } */
const FARBE = (hex, k = 1) => ({ art: null, farbe: lin(hex).map((x) => x * k) });
const HOLZ = (art, ton = 1) => ({ art, ton });

function ecke(p, stoff, P, N, uv, probe) {
  p.pos.push(P.x, P.y, P.z); p.nrm.push(N.x, N.y, N.z);
  const t = stoff.ton ?? 1;
  if (stoff.art) {
    const a = ARTEN.indexOf(stoff.art), v = ((uv[1] % 1) + 1) % 1;
    p.uv.push(uv[0], (a * BRETTER + (1 - v) * BRETTER) / ZEILEN);
    p.ton.push(t, t, t, 1); p.alb.push(...MITTEL[stoff.art].map((x) => x * t));
  } else { p.uv.push(0, 0); p.ton.push(...stoff.farbe, 0); p.alb.push(...stoff.farbe); }
  p.glut.push(...(stoff.glut ?? [0, 0, 0]));
  p.probe.push(probe.x, probe.y, probe.z);
  return p.pos.length / 3 - 1;
}
const v3 = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
const A = v3(), B = v3(), C = v3();
function dreieck(p, a, b, c, n) {
  const g = (i, o) => o.set(p.pos[i * 3], p.pos[i * 3 + 1], p.pos[i * 3 + 2]);
  g(a, A); g(b, B).sub(A); g(c, C).sub(A);
  B.cross(C).dot(n) < 0 ? p.idx.push(a, c, b) : p.idx.push(a, b, c);
}
const viereck = (p, a, b, c, d, n) => { dreieck(p, a, b, c, n); dreieck(p, a, c, d, n); };

/* Quader mit gebrochenen Kanten. M: Lage, s: Maße, uvs(achse, seite, [x,y,z]) → [u, v] */
export function scheibe(p, M, s) {
  const ab = p.ton.length / 4, d = s.indexOf(Math.min(...s)); quader(p, M, s, FARBE('#ffffff'), { fase: 0, seg: 9 });
  for (let i = ab; i < p.ton.length / 4; i++) if (Math.floor((i - ab) / 8) !== d) p.ton[i * 4] = 0.3;
}
export function quader(p, M, s, stoff, { fase = 0.004, seg = 0.17, uvs = null, ohne = '' } = {}) {
  const h = s.map((x) => x / 2), f = Math.min(fase, Math.min(...h) * 0.45), i = h.map((x) => x - f);
  const n = s.map((x) => Math.min(40, Math.max(1, Math.round(x / seg))));
  uvs ??= stoff.art ? holzUV(s) : () => [0, 0];
  const R = M.clone().setPosition(0, 0, 0), gitter = {};
  for (let a = 0; a < 3; a++) for (const v of [-1, 1]) {
    const b = (a + 1) % 3, c = (a + 2) % 3, reihe = [];
    const N = v3().setComponent(a, v).applyMatrix4(R).normalize();
    for (let k = 0; k <= n[c]; k++) for (let j = 0; j <= n[b]; j++) {
      const l = [0, 0, 0], q = [0, 0, 0];
      l[a] = v * h[a]; l[b] = -i[b] + (2 * i[b] * j) / n[b]; l[c] = -i[c] + (2 * i[c] * k) / n[c];
      const rein = (x, m) => Math.max(-Math.max(0, m - f - 0.006), Math.min(Math.max(0, m - f - 0.006), x));
      q[a] = v * h[a]; q[b] = rein(l[b], h[b]); q[c] = rein(l[c], h[c]);
      const probe = v3(...q).applyMatrix4(M).addScaledVector(N, 0.002);
      reihe.push(ecke(p, stoff, v3(...l).applyMatrix4(M), N, uvs(a, v, l), probe));
    }
    for (let k = 0; k < n[c]; k++) for (let j = 0; j < n[b]; j++) {
      const o = k * (n[b] + 1) + j;
      viereck(p, reihe[o], reihe[o + 1], reihe[o + n[b] + 2], reihe[o + n[b] + 1], N);
    }
    gitter[a * 2 + (v > 0)] = { N, at: (l) => { const m = [l[b], l[c]]; return reihe[m[1] * (n[b] + 1) + m[0]]; } };
  }
  if (f < 0.0008) return;
  // Kanten und Ecken schließen; die weichen Normalen der Nachbarflächen ergeben die Rundung
  for (let a = 0; a < 3; a++) {
    const b = (a + 1) % 3, c = (a + 2) % 3;
    for (const va of [0, 1]) for (const vb of [0, 1]) {
      const F = gitter[a * 2 + va], G = gitter[b * 2 + vb], N = F.N.clone().add(G.N);
      const an = (k) => { const l = []; l[b] = vb * n[b]; l[c] = k; l[a] = va * n[a]; return l; };
      for (let k = 0; k < n[c]; k++) viereck(p, F.at(an(k)), F.at(an(k + 1)), G.at(an(k + 1)), G.at(an(k)), N);
    }
  }
  for (const x of [0, 1]) for (const y of [0, 1]) for (const z of [0, 1]) {
    const l = [x * n[0], y * n[1], z * n[2]], [F, G, K] = [gitter[x], gitter[2 + y], gitter[4 + z]];
    dreieck(p, F.at(l), G.at(l), K.at(l), F.N.clone().add(G.N).add(K.N));
  }
}
/* Faser entlang der längsten Kante, jedes Brett mit eigenem Ausschnitt */
function holzUV(s) {
  const g = s.indexOf(Math.max(...s)), zeile = Math.floor(zuf() * BRETTER), ab = zuf();
  return (a, v, l) => {
    if (a === g) return [ab + l[(g + 1) % 3] / 2.1, (zeile + 0.5 + (l[(g + 2) % 3] / s[(g + 2) % 3]) * 0.8) / BRETTER];
    const q = 3 - a - g;
    return [ab + l[g] / 2.1, (zeile + 0.5 + (l[q] / s[q]) * 0.86) / BRETTER];
  };
}
const lage = (x, y, z, ry = 0, rz = 0, rx = 0) => new T.Matrix4().makeRotationY(ry).multiply(new T.Matrix4().makeRotationZ(rz)).multiply(new T.Matrix4().makeRotationX(rx)).setPosition(x, y, z);
const kasten = (p, x, y, z, sx, sy, sz, stoff, o = {}) => quader(p, lage(x, y, z, o.ry, o.rz, o.rx), [sx, sy, sz], stoff, o);

function rohr(p, von, nach, r, stoff, n = 14, m = 1) {
  const a = v3(...von), d = v3(...nach).sub(a), l = d.length(); d.normalize();
  const u = Math.abs(d.y) > 0.9 ? v3(1, 0, 0) : v3(0, 1, 0), w = u.clone().cross(d).normalize(); u.copy(d).cross(w);
  const reihe = [];
  for (let k = 0; k <= m; k++) for (let i = 0; i <= n; i++) {
    const t = (i / n) * Math.PI * 2, N = w.clone().multiplyScalar(Math.cos(t)).addScaledVector(u, Math.sin(t));
    const P = a.clone().addScaledVector(d, (l * k) / m).addScaledVector(N, r);
    reihe.push(ecke(p, stoff, P, N, [0, 0], P.clone().addScaledVector(N, 0.003)));
  }
  for (let k = 0; k < m; k++) for (let i = 0; i < n; i++) {
    const o = k * (n + 1) + i, N = v3(p.nrm[reihe[o] * 3], p.nrm[reihe[o] * 3 + 1], p.nrm[reihe[o] * 3 + 2]);
    viereck(p, reihe[o], reihe[o + 1], reihe[o + n + 2], reihe[o + n + 1], N);
  }
  for (const [s, P0] of [[-1, a], [1, a.clone().addScaledVector(d, l)]]) {
    const N = d.clone().multiplyScalar(s), q = P0.clone().addScaledVector(N, 0.003), mitte = ecke(p, stoff, P0, N, [0, 0], q), rand = [];
    for (let i = 0; i <= n; i++) { const t = (i / n) * Math.PI * 2; rand.push(ecke(p, stoff, P0.clone().addScaledVector(w, Math.cos(t) * r).addScaledVector(u, Math.sin(t) * r), N, [0, 0], q)); }
    for (let i = 0; i < n; i++) dreieck(p, mitte, rand[i], rand[i + 1], N);
  }
}

/* ebene Fläche als Gitter */
function flaeche(p, o, u, v, stoff, seg = 0.4) {
  const O = v3(...o), U = v3(...u), V = v3(...v), N = U.clone().cross(V).normalize(), nu = Math.max(1, Math.round(U.length() / seg)), nv = Math.max(1, Math.round(V.length() / seg)), r = [];
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
    const P = O.clone().addScaledVector(U, i / nu).addScaledVector(V, j / nv), kl = (x, n) => Math.min(1 - 0.02 / n, Math.max(0.02 / n, x));
    const q = O.clone().addScaledVector(U, kl(i / nu, U.length())).addScaledVector(V, kl(j / nv, V.length())).addScaledVector(N, 0.003);
    r.push(ecke(p, stoff, P, N, [0, 0], q));
  }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i; viereck(p, r[a], r[a + 1], r[a + nu + 2], r[a + nu + 1], N); }
}

/* Fläche mit Lichtkarte: o Ecke, u/v Kanten, Normale = u × v */
function karte(name, o, u, v, albedo, dichte) { karten.push({ name, o, u, v, albedo, dichte }); }
/* Rechtecklicht, strahlt entlang n */
function licht(mitte, hu, hv, n, farbe, gruppe) { lichter.push({ mitte, hu, hv, n, farbe, gruppe }); }

/* ---------- Saunen ---------- */
export const PLAETZE = {
  kubus: { holz: 'kelo' }, panorama: { holz: 'fichte', spiegel: true }, infrarot: { holz: 'fichte' },
  bio: { holz: 'fichte' }, eck: { holz: 'thermo' }, garten: { holz: 'thermo' },
};
for (const k in PLAETZE) PLAETZE[k].z = PLATZ[k];
const WARM = [1.22, 0.78, 0.4];
const warm = (k) => WARM.map((x) => x * k);

function stoffFuer(m, aussenholz, istAussen) {
  const f = '#' + (m.color?.getHexString() ?? 'ffffff');
  if (istAussen) return { ...HOLZ(aussenholz), wieBrett: true };
  if (m.emissiveMap) return { ...HOLZ('innen'), wieBrett: true };
  return { ...FARBE({ '#343235': '#3b393b', '#b9b7b3': '#b4b2ae', '#232123': '#1d1b1c', '#5f5a54': '#a89f93', '#77736f': '#8b8681', '#575350': '#6b6661' }[f] ?? f), ...(f === '#2b2626' ? { glut: [0.075, 0.011, 0.004] } : {}) };
}

function stelleSauna(k) {
  const pl = PLAETZE[k], m = MODELLE[k], g = m.groessen.find((x) => x.id === m.vorauswahl) ?? m.groessen[0];
  const s = new Sauna(); s.baue({ modell: k, groesse: g, holz: 'zeder', ofen: m.oefen[0] });
  const { b, t, h } = g, y0 = 0.06, G = s.gruppe, hinten = -t / 2 + 0.085, oben = y0 + s.wh;
  G.position.set(HALLE.front + t / 2, 0, pl.z); G.rotation.y = -Math.PI / 2;
  if (pl.spiegel) { G.scale.x = -1; s.ofenGruppe.position.x = 0.02; }
  const tueren = new Set();
  G.traverse((o) => { if (o.isGroup && o.children.some((c) => c.geometry?.type === 'CylinderGeometry' && c.geometry.parameters.height === 0.8)) tueren.add(o); });
  const beweglich = { kubus: 1.38, infrarot: 1.12 }[k];
  if (beweglich) for (const o of tueren) o.rotation.y = Math.sign(k === 'kubus' ? 1 : -1) * beweglich;
  // Eckbretter der KUBUS-Front bündig vorziehen, sonst schaut rechts die Stirn der Seitenwand heraus
  if (k === 'kubus') for (const o of s.aussen) if (Math.abs(o.position.z + 0.013) < 1e-4) o.position.z = -0.0085;
  G.updateMatrixWorld(true);
  const aussen = new Set(s.aussen), p = teil(k), gl = teil(k + '-glas');
  if (beweglich) for (const o of tueren) { const q = v3().setFromMatrixPosition(o.matrixWorld); pivots[k] = { x: q.x, z: q.z, offen: beweglich, sinn: k === 'kubus' ? 1 : -1 }; }
  const lokal = (x, y, z) => v3(x, y, z).applyMatrix4(G.matrixWorld);
  const richtung = (x, y, z) => v3(x, y, z).transformDirection(G.matrixWorld);
  const leiste = (x, y, z, hu, hv, n, kraft) => {   // Leuchtband im Koordinatensystem der Sauna
    const d = (a) => { const q = v3(...a), l = q.length(); return richtung(...a).multiplyScalar(l).toArray(); };
    licht(lokal(x, y, z).toArray(), d(hu), d(hv), richtung(...n).toArray(), warm(kraft), 1);
  };
  const lk = (x, y, z, sx, sy, sz, stoff, o = {}) => quader(p, G.matrixWorld.clone().multiply(lage(x, y, z, o.ry, o.rz, o.rx)), [sx, sy, sz], stoff, o);
  const GLUT = { ...FARBE('#ffffff'), glut: warm(9).map((x, i) => x + [0, 1.6, 1.3][i]) };

  G.traverse((o) => {
    if (!o.isMesh || !o.visible) return;
    const mat = o.material, geo = o.geometry, tuer = [...tueren].some((q) => q === o.parent) && beweglich;
    if (mat.blending === T.AdditiveBlending || (mat.isMeshBasicMaterial) || o.userData.gitter) return;   // Gitter kommt unten
    const ly = v3().setFromMatrixPosition(o.matrixWorld).y, P = geo.parameters;
    const istInnen = !!mat.emissiveMap;
    if (k === 'kubus' && istInnen && geo.type === 'BoxGeometry' && P.height === 0.08) return;   // Lehne ersetzt die Relieftafel
    if ('#' + mat.color?.getHexString() === '#5f5a54') return;   // Boden kommt unten
    // Infrarotstrahler: eigenes Licht (Gruppe 2), das auf der Seite erst beim Näherkommen angeht
    if (k === 'infrarot' && '#' + mat.color?.getHexString() === '#2b2626') { const h = (a, l) => v3(...a).transformDirection(o.matrixWorld).multiplyScalar(l).toArray(); licht(v3(0, 0, P.depth / 2 + 0.012).applyMatrix4(o.matrixWorld).toArray(), h([1, 0, 0], P.width / 2 - 0.01), h([0, 1, 0], P.height / 2 - 0.01), h([0, 0, 1], 1), [3, 3, 3], 2); }
    if (mat.transparent) { scheibe(tuer ? teil(k + '-tuer-glas') : gl, o.matrixWorld, [P.width, P.height, P.depth]); return; }
    const ziel = tuer ? teil(k + '-tuer') : p, stoff = stoffFuer(mat, pl.holz, aussen.has(o));
    if (stoff.wieBrett) stoff.ton = zw(0.92, 1.07);
    if (geo.type === 'PlaneGeometry' && istInnen) {           // Futter wird zu einzelnen Brettern
      const n = Math.max(1, Math.round(P.height / 0.112)), bb = P.height / n;
      for (let i = 0; i < n; i++) quader(ziel, o.matrixWorld.clone().multiply(lage(0, -P.height / 2 + (i + 0.5) * bb, 0.006)), [P.width, bb - 0.0025, 0.012], HOLZ('innen', zw(0.93, 1.05)), { fase: 0.0045, seg: 0.13 });
      return;
    }
    // ECK-Dachbretter sind an der Schräge angeschnitten: Form aus den echten Ecken (unten), nicht als Quader
    const schief = k === 'eck' && geo.type === 'BoxGeometry' && [0, 1, 2, 3].some((i) => Math.abs(geo.attributes.position.getX(i) - P.width / 2) > 1e-4);
    if (geo.type === 'BoxGeometry' && !schief) {
      const uv = geo.attributes.uv, po = geo.attributes.position;
      const uvs = stoff.art ? (a, v, l) => {
        const i = (a * 2 + (v > 0 ? 0 : 1)) * 4, e = (j) => v3().fromBufferAttribute(po, i + j), q0 = e(0), e1 = e(1).sub(q0), e2 = e(2).sub(q0), d = v3(...l).sub(q0);
        const s1 = d.dot(e1) / e1.lengthSq(), s2 = d.dot(e2) / e2.lengthSq(), U = (j) => uv.getX(i + j), V = (j) => uv.getY(i + j);
        return [U(0) + s1 * (U(1) - U(0)) + s2 * (U(2) - U(0)), V(0) + s1 * (V(1) - V(0)) + s2 * (V(2) - V(0))];
      } : null;
      const satt = aussen.has(o) ? 0.0052 : 0, [sx, sy, sz] = [P.width, P.height + (P.height > 0.05 ? satt : 0), P.depth], klein = Math.max(sx, sy, sz) < 0.12;
      quader(ziel, o.matrixWorld, [sx, sy, sz], stoff, { uvs, fase: stoff.art ? 0.0045 : Math.min(sx, sy, sz) > 0.015 ? 0.003 : 0, seg: klein ? 1 : istInnen ? 0.13 : 0.2 });
      return;
    }
    // alles Runde und Freie: Dreiecke übernehmen
    const ng = geo.index ? geo.toNonIndexed() : geo, po = ng.attributes.position, no = ng.attributes.normal, uv = ng.attributes.uv;
    if (geo.type === 'ExtrudeGeometry' && istInnen) return; // ECK-Decke kommt unten als Bretter
    const R = o.matrixWorld.clone().setPosition(0, 0, 0), eb = (q, N, u) => ecke(ziel, stoff, q, N, u, q.clone().addScaledVector(N, 0.003));
    const flach = schief || mat.flatShading || geo.type === 'ExtrudeGeometry';
    const teilen = (a, b, c, n, tiefe) => {
      if (tiefe && Math.max(a[0].distanceTo(b[0]), b[0].distanceTo(c[0]), c[0].distanceTo(a[0])) > 0.35) {
        const mi = (x, y) => [x[0].clone().lerp(y[0], 0.5), x[1].clone().add(y[1]).normalize(), [(x[2][0] + y[2][0]) / 2, (x[2][1] + y[2][1]) / 2]], ab = mi(a, b), bc = mi(b, c), ca = mi(c, a);
        teilen(a, ab, ca, n, tiefe - 1); teilen(ab, b, bc, n, tiefe - 1); teilen(ca, bc, c, n, tiefe - 1); teilen(ab, bc, ca, n, tiefe - 1); return;
      }
      dreieck(ziel, eb(...a), eb(...b), eb(...c), n);
    };
    for (let i = 0; i < po.count; i += 3) {
      const q = [0, 1, 2].map((j) => v3().fromBufferAttribute(po, i + j).applyMatrix4(o.matrixWorld));
      let N = [0, 1, 2].map((j) => v3().fromBufferAttribute(no, i + j).applyMatrix4(R).normalize());
      const fl = q[1].clone().sub(q[0]).cross(q[2].clone().sub(q[0])).normalize(); if (fl.lengthSq() < 0.5) continue;
      if (fl.dot(N[0]) < 0) fl.negate();
      if (flach && !(geo.type === 'ExtrudeGeometry' && Math.abs(fl.y) < 0.99 && k !== 'eck')) N = [fl, fl, fl];
      const U = (j) => (schief ? [uv.getX(i + j), uv.getY(i + j)] : [0, 0]);
      teilen([q[0], N[0], U(0)], [q[1], N[1], U(1)], [q[2], N[2], U(2)], fl, schief || (geo.type === 'ExtrudeGeometry' && k === 'eck') ? 4 : 0);
    }
  });

  const l = b - 0.17, platz = ofenplatz(k, g, m.oefen[0]), og = s.ofenGruppe.position;
  // Die KUBUS steht auf Estrich und braucht keine Platte; die PANORAMA zeigt hier den Ofen neben der Tür (Panel 3), die Platte wandert mit
  const platte = k !== 'kubus' && platz ? platz.platte.map((q, i) => (pl.spiegel && !(i % 2) ? og.x + (i ? 0.42 : -0.42) : q)) : null;
  // Boden: beim KUBUS geschliffener Estrich, sonst ein Lattenrost
  if (k === 'kubus') lk(0, y0 + 0.004, 0, b - 0.1, 0.012, t - 0.1, FARBE('#aaa59d'), { fase: 0, seg: 0.12 });
  else {   // unter Ofen und Gitter liegt eine Steinplatte, der Lattenrost ist dort ausgespart
    const n = Math.round((t - 0.14) / 0.1), bb = (t - 0.14) / n;
    for (let i = 0; i < n; i++) {
      const z = -t / 2 + 0.07 + (i + 0.5) * bb, kurz = k === 'eck' ? Math.max(0, z + bb / 2 - (t / 2 - b * 0.46)) : 0, xa = -b / 2 + 0.07, xb = b / 2 - 0.07 - kurz, st = HOLZ('innen', zw(0.8, 0.95));
      for (const [a, c] of platte && z > platte[1] ? [[xa, platte[0] - 0.006], [platte[2] + 0.006, xb]] : [[xa, xb]]) if (c - a > 0.04) lk((a + c) / 2, y0 + 0.014, z, c - a, 0.024, bb - 0.012, st, { seg: 0.13 });
    }
  }
  if (platte) {
    const [x0, z0, x1, z1] = platte, nx = Math.round((x1 - x0) / 0.38), nz = Math.max(2, Math.round((z1 - z0) / 0.36)), fx = (x1 - x0) / nx, fz = (z1 - z0) / nz;
    lk((x0 + x1) / 2, y0 + 0.011, (z0 + z1) / 2, x1 - x0, 0.022, z1 - z0, FARBE('#5e5a55'), { fase: 0, seg: 0.13 });
    for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) lk(x0 + (i + 0.5) * fx, y0 + 0.014, z0 + (j + 0.5) * fz, fx - 0.004, 0.026, fz - 0.004, FARBE('#8d8982', zw(0.92, 1.06)), { fase: 0.0015, seg: 0.1 });
  }
  if (k !== 'infrarot') {
    // Licht: hinter der Lehne nach oben, unter der oberen Bank nach unten, dazu zwei Deckenspots
    if (k !== 'kubus') { leiste(0, y0 + 1.352, hinten + 0.024, [l / 2 - 0.05, 0, 0], [0, 0, 0.009], [0, 1, 0], 78); lk(0, y0 + 1.346, hinten + 0.024, l - 0.1, 0.006, 0.018, GLUT, { fase: 0, seg: 9 }); }
    leiste(0, y0 + 0.845, hinten + 0.53, [l / 2 - 0.05, 0, 0], [0, 0, 0.008], [0, -1, 0], 66);
    lk(0, y0 + 0.852, hinten + 0.53, l - 0.1, 0.008, 0.016, GLUT, { fase: 0, seg: 9 });
    for (const s1 of [-1, 1]) { leiste(s1 * b * 0.24, oben - 0.018, 0.1, [0.035, 0, 0], [0, 0, 0.035], [0, -1, 0], 60); lk(s1 * b * 0.24, oben - 0.012, 0.1, 0.09, 0.006, 0.09, GLUT, { fase: 0.002, seg: 9 }); }
  }
  // Dunkler Grund hinter der Schalung: Durch offene Fugen schien sonst der helle Hintergrund
  const fu = (x, y, z, ...m) => quader(teil('fugen'), G.matrixWorld.clone().multiply(lage(x, y, z)), m, FARBE('#1c130d'), { fase: 0, seg: 9 });
  if (k !== 'eck') fu(0, y0 + s.wh / 2, -t / 2 + 0.045, b - 0.12, s.wh - 0.04, 0.004);
  for (const s1 of { kubus: [-1, 1], bio: [-1, 1], infrarot: [-1, 1], panorama: [1] }[k] ?? []) fu(s1 * (b / 2 - 0.045), y0 + s.wh / 2, 0, 0.004, s.wh - 0.04, t - 0.12);
  if (k === 'kubus') {
    // Relieftafel aus gespaltenem Holz, links und rechts von unten bis oben beleuchtet (Panel 2)
    const br = 1.2, x0 = -br / 2, u0 = y0 + 0.94, u1 = oben - 0.02, reihen = Math.round((u1 - u0) / 0.056), rh = (u1 - u0) / reihen;
    fu(0, (u0 + u1) / 2, hinten + 0.005, br - 0.006, u1 - u0 - 0.006, 0.006);
    for (let r = 0; r < reihen; r++) for (let x = x0; x < x0 + br - 0.01;) {
      let w = Math.min(zw(0.1, 0.34), x0 + br - x); if (x0 + br - x - w < 0.07) w = x0 + br - x;
      const d = zw(0.022, 0.05); lk(x + w / 2, u0 + (r + 0.5) * rh, hinten + d / 2, w - 0.003, rh - 0.003, d, HOLZ('fichte', zw(0.42, 0.66)), { fase: 0.004, seg: 0.12 }); x += w;
    }
    for (const s1 of [-1, 1]) {
      leiste(s1 * (br / 2 + 0.012), (u0 + u1) / 2, hinten + 0.016, [0, (u1 - u0) / 2 - 0.02, 0], [0, 0, 0.008], [s1, 0, 0], 70);
      // Voute an der Decke
      leiste(s1 * (b / 2 - 0.115), oben - 0.1, -0.1, [0, 0, t / 2 - 0.25], [0.008, 0, 0], [0, 1, 0], 46);
      lk(s1 * (b / 2 - 0.115), oben - 0.108, -0.1, 0.02, 0.012, t - 0.5, GLUT, { fase: 0, seg: 9 });
      lk(s1 * (b / 2 - 0.15), oben - 0.12, -0.1, 0.018, 0.075, t - 0.46, HOLZ('innen'), {});
      for (const y of [1.14, 1.27]) lk(s1 * (b / 2 - 0.105), y0 + y, -0.35, 0.022, 0.085, t - 0.95, HOLZ('innen', zw(0.95, 1.05)), {});
    }
    // Handtuchhaken, Thermometer
    lk(-b / 2 + 0.083, y0 + 1.58, 0.42, 0.03, 0.16, 0.12, HOLZ('thermo'), {}); lk(-b / 2 + 0.1, y0 + 1.58, 0.42, 0.008, 0.1, 0.085, FARBE('#e8e3d8'), { fase: 0.002 });
  } else if (k !== 'infrarot') {
    for (const x of [0.3, 0.52]) { lk(x, y0 + 1.62, hinten + 0.012, 0.13, 0.15, 0.022, HOLZ('thermo'), {}); lk(x, y0 + 1.62, hinten + 0.026, 0.085, 0.095, 0.008, FARBE('#e8e3d8'), { fase: 0.002 }); }
  }
  if (platz) {   // Schutzgitter: Maße aus ofenplatz(), bei der KUBUS dunkles Thermoholz (Panel 2), sonst helle Latten
    const dunkel = k === 'kubus';
    for (const [x, y, z, ...q] of platz.latten) lk(og.x + x, y0 + y, og.z + z, ...q, dunkel ? HOLZ('thermo', zw(0.7, 0.95)) : HOLZ('innen', 0.92), { fase: dunkel ? 0.005 : 0.004 });
    for (const [x, y, z, ...q] of platz.pfosten) lk(og.x + x, y0 + y, og.z + z, ...q, dunkel ? FARBE('#1d1b1c') : HOLZ('innen', 0.86), {});
  }
  if (k === 'kubus' || k === 'panorama' || k === 'garten') {  // Kübel mit Kelle auf der unteren Bank
    const q = lokal(k === 'kubus' ? 0.62 : 0.72, y0 + 0.475, hinten + 0.78), P = q.toArray(), e = (y) => [P[0], P[1] + y, P[2]];
    rohr(p, e(0), e(0.2), 0.105, HOLZ('fichte', 0.9).art ? { ...FARBE('#a77a4a') } : null, 18); for (const y of [0.035, 0.15]) rohr(p, e(y), e(y + 0.014), 0.108, FARBE('#8f8b85'), 18);
    rohr(p, e(0.201), e(0.203), 0.092, FARBE('#2b2521'), 18); rohr(p, [P[0] + 0.03, P[1] + 0.17, P[2]], [P[0] - 0.12, P[1] + 0.42, P[2] + 0.12], 0.009, FARBE('#c69a63'), 8);
  }
  // Bankstützen
  if (k !== 'infrarot') for (const a of [-0.33, 0.33]) { lk(a * b, y0 + 0.215, hinten + 0.9, 0.07, 0.4, 0.045, HOLZ('innen', 0.95), {}); lk(a * b, y0 + 0.655, hinten + 0.52, 0.07, 0.33, 0.045, HOLZ('innen', 0.95), {}); }
  if (k === 'infrarot') {
    leiste(0, oben - 0.014, 0.05, [b * 0.26, 0, 0], [0, 0, 0.014], [0, -1, 0], 76); lk(0, oben - 0.01, 0.05, b * 0.52, 0.008, 0.03, GLUT, { fase: 0.001, seg: 9 });
    leiste(0, y0 + 0.37, hinten + 0.46, [b * 0.38, 0, 0], [0, 0, 0.008], [0, -1, 0], 34);
    for (const s1 of [-1, 1]) { leiste(s1 * (b / 2 - 0.09), y0 + 1.15, hinten + 0.016, [0, 0.66, 0], [0, 0, 0.007], [-s1, 0, 0.35], 30); }
  }
  if (k === 'eck') { // Deckenbretter auf Länge der Schräge
    const n = Math.round(t / 0.112), bb = t / n, sch = b * 0.46;
    for (let i = 0; i < n; i++) { const z = -t / 2 + (i + 0.5) * bb, kurz = Math.max(0, z + bb / 2 - (t / 2 - sch)) + 0.09, L = b - 0.08 - kurz; if (Math.abs(z) < t / 2 - 0.06) lk(-b / 2 + 0.08 + L / 2, oben - 0.002, z, L, 0.012, bb - 0.003, HOLZ('innen', zw(0.93, 1.05)), { seg: 0.13 }); }
  }
}

/* ---------- Halle ---------- */
function baueHalle() {
  const p = teil('halle'), L = za - ze, w = [0.86, 0.85, 0.825];
  karte('boden', [xl, 0, za], [xr - xl, 0, 0], [0, 0, -L], [0.6, 0.585, 0.56], 0.026);
  karte('decke', [xl, H, ze], [xr - xl, 0, 0], [0, 0, L], [0.84, 0.83, 0.81], 0.085);
  karte('links', [xl, 0, za], [0, 0, -L], [0, H, 0], w, 0.062);
  const wu = 2.96, wo = 3.88;
  karte('rechts', [xr, 0, ze], [0, 0, L], [0, wu, 0], w, 0.05);
  flaeche(p, [xr, wo, ze], [0, 0, L], [0, H - wo, 0], { art: null, farbe: w }, 0.3);
  flaeche(p, [xl, 0, za], [0, H, 0], [xr - xl, 0, 0], { art: null, farbe: w }, 0.8);
  // Fensterband über den Saunen, 28 cm tief in der Wand
  const putz = { art: null, farbe: w }, n = Math.round(L / 3.4), fb = L / n;
  flaeche(p, [xr, wu, ze], [0, 0, L], [0.28, 0, 0], putz, 0.25); flaeche(p, [xr, wo, za], [0, 0, -L], [0.28, 0, 0], putz, 0.25);
  for (let i = 0; i < n; i++) {
    const z0 = ze + i * fb, zm = z0 + fb / 2, br = fb - 0.46;
    kasten(p, xr + 0.14, (wu + wo) / 2, z0, 0.28, wo - wu, 0.46, putz, { fase: 0.001, seg: 0.25 });
    himmel(p, [xr + 0.27, wu, zm - br / 2], [0, 0, br], [0, wo - wu, 0], 3);
    licht([xr + 0.262, (wu + wo) / 2, zm], [0, 0, br / 2], [0, (wo - wu) / 2, 0], [-1, 0, 0], [9.4, 9.9, 10.4], 0);
    for (const y of [wu + 0.022, wo - 0.022]) kasten(p, xr + 0.235, y, zm, 0.05, 0.044, br, FARBE('#2a2829'), {});
    for (const z of [zm - br / 2 + 0.02, zm, zm + br / 2 - 0.02]) kasten(p, xr + 0.235, (wu + wo) / 2, z, 0.05, wo - wu, 0.04, FARBE('#2a2829'), {});
  }
  // Sockelfuge
  for (const [x, z, sx, sz] of [[xl + 0.008, (za + ze) / 2, 0.016, L], [xr - 0.008, (za + ze) / 2, 0.016, L]]) kasten(p, x, 0.03, z, sx, 0.06, sz, FARBE('#c9c6bf'), { fase: 0.002, seg: 0.5 });
  // zwei Schienen mit Leuchten und Strahlern
  for (const x of [-1.15, 1.15]) {
    kasten(p, x, 3.86, (za + ze) / 2 + 0.2, 0.034, 0.03, L - 1.2, FARBE('#d9d6d0'), { fase: 0.002, seg: 0.6 });
    for (let z = za - 1.2; z > ze + 1; z -= 2.6) {
      rohr(p, [x, 3.87, z + 0.9], [x, H, z + 0.9], 0.004, FARBE('#8a8782'), 5);
      kasten(p, x, 3.832, z, 0.05, 0.028, 1.5, FARBE('#e8e6e1'), { seg: 0.75 });
      kasten(p, x, 3.815, z, 0.038, 0.008, 1.46, { ...FARBE('#ffffff'), glut: [5.6, 5.3, 4.8] }, { fase: 0, seg: 3 });
      licht([x, 3.81, z], [0.019, 0, 0], [0, 0, 0.73], [0, -1, 0], [30, 27.6, 24], 0);
      const zs = z - 1.3; if (zs < ze + 0.6) continue; // Strahler, zur Reihe gekippt
      rohr(p, [x, 3.84, zs], [x, 3.76, zs], 0.012, FARBE('#dddad4'), 8); rohr(p, [x - 0.03, 3.77, zs], [x + 0.1, 3.67, zs], 0.034, FARBE('#dddad4'), 14);
    }
  }
  // Glaswand: Sturz, Pfosten, Riegel
  const go = 3.45, sch = FARBE('#1b1a1b');
  flaeche(p, [xl, go, ze], [xr - xl, 0, 0], [0, H - go, 0], putz, 0.25);
  kasten(p, (xl + xr) / 2, go + 0.03, ze - 0.065, xr - xl, 0.09, 0.16, sch, { seg: 0.5 }); kasten(p, (xl + xr) / 2, 0.035, ze - 0.075, xr - xl, 0.07, 0.15, sch, { seg: 0.3 });
  const felder = 6, fw = (xr - xl) / felder, gw = teil('glaswand-glas');
  for (let i = 0; i <= felder; i++) kasten(p, Math.min(xr - 0.025, Math.max(xl + 0.025, xl + i * fw)), go / 2, ze - 0.075, 0.05, go, 0.13, sch, { seg: 0.3 });
  for (let i = 0; i < felder; i++) kasten(gw, xl + (i + 0.5) * fw, go / 2, ze - 0.075, fw - 0.05, go - 0.1, 0.012, FARBE('#ffffff'), { fase: 0, seg: 9 });
}
/* heller Himmel hinter einem Fenster, nach unten etwas Grün */
function himmel(p, o, u, v, stufen, gruen = 0) {
  const U = v3(...u), V = v3(...v), N = U.clone().cross(V).normalize(), O = v3(...o), r = [];
  for (let j = 0; j <= stufen; j++) for (let i = 0; i <= 1; i++) {
    const t = j / stufen, g = Math.max(0, 1 - t * 2.4) * gruen, P = O.clone().addScaledVector(U, i).addScaledVector(V, t);
    const f = [3.3, 3.5, 3.7].map((x, k) => x * (1 - g) + [0.62, 0.8, 0.45][k] * g);
    r.push(ecke(p, { art: null, farbe: [1, 1, 1], glut: f }, P, N, [0, 0], P));
  }
  for (let j = 0; j < stufen; j++) viereck(p, r[j * 2], r[j * 2 + 1], r[j * 2 + 3], r[j * 2 + 2], N);
}

/* ---------- Werkstatt ---------- */
function werkbank(p, x, z, ry, l = 2.4, t = 1.0, voll = 1) {
  const M = lage(x, 0, z, ry), k = (a, b, c, s, st, o = {}) => quader(p, M.clone().multiply(lage(a, b, c, o.ry)), s, st, o);
  const n = Math.round(t / 0.16), bb = t / n;
  for (let i = 0; i < n; i++) k(0, 0.86, -t / 2 + (i + 0.5) * bb, [l, 0.055, bb - 0.004], HOLZ('innen', zw(0.88, 1.04)), { seg: 0.4 });
  for (const a of [-1, 1]) { for (const c of [-1, 1]) k(a * (l / 2 - 0.16), 0.415, c * (t / 2 - 0.12), [0.09, 0.83, 0.09], HOLZ('fichte', 0.9), { seg: 0.28 }); k(a * (l / 2 - 0.16), 0.77, 0, [0.07, 0.11, t - 0.3], HOLZ('fichte', 0.88), {}); }
  for (const c of [-1, 1]) k(0, 0.77, c * (t / 2 - 0.12), [l - 0.4, 0.11, 0.05], HOLZ('fichte', 0.9), { seg: 0.4 });
  for (let i = 0; i < 4; i++) k(0, 0.24, -t / 2 + 0.2 + i * (t - 0.4) / 3, [l - 0.36, 0.024, (t - 0.4) / 3 - 0.02], HOLZ('innen', 0.85), { seg: 0.4 });
  if (voll) { for (let i = 0; i < 3; i++) k(zw(-0.4, 0.3), 0.905 + i * 0.03, zw(-0.12, 0.12), [zw(1.0, 1.7), 0.028, 0.13], HOLZ('fichte', zw(0.9, 1.05)), { ry: zw(-0.07, 0.07), seg: 0.4 });
    const v = FARBE('#5a6063'), x = -l / 2 + 0.3, z = t / 2 - 0.12; k(x, 0.93, z - 0.06, [0.16, 0.09, 0.2], v, { fase: 0.012 }); k(x, 1.0, z - 0.02, [0.19, 0.07, 0.045], v, { fase: 0.008 }); k(x, 1.0, z + 0.07, [0.19, 0.07, 0.045], v, { fase: 0.008 }); k(x, 0.985, z + 0.13, [0.035, 0.035, 0.14], FARBE('#a7a9a8')); k(x, 0.985, z + 0.2, [0.2, 0.014, 0.014], FARBE('#a7a9a8')); }
}
function stapel(p, x, z, ry, l, b, lagen, art = 'innen', brett = 0.14) {
  const M = lage(x, 0, z, ry), k = (a, y, c, s, st, o = {}) => quader(p, M.clone().multiply(lage(a, y, c, o.ry)), s, st, { seg: 0.45, ...o });
  for (const a of [-1, 0, 1]) k(a * (l / 2 - 0.12), 0.05, 0, [0.1, 0.1, b], HOLZ('fichte', 0.75));
  const n = Math.round(b / brett);
  for (let i = 0; i < lagen; i++) {
    const y = 0.118 + i * 0.058;
    for (let j = 0; j < n; j++) k(zw(-0.025, 0.025), y, -b / 2 + (j + 0.5) * brett, [l, 0.034, brett - 0.006], HOLZ(art, zw(0.86, 1.05)));
    if (i < lagen - 1) for (const a of [-0.8, 0, 0.8]) k(a * (l / 2 - 0.1), y + 0.029, 0, [0.035, 0.024, b + 0.02], HOLZ('fichte', 0.8));
  }
}
function kreuzstapel(p, x, z, ry, l, lagen) {   // quer gelegte Rahmenhölzer wie vorn rechts in Panel 6
  const M = lage(x, 0, z, ry);
  for (let i = 0; i < lagen; i++) for (let j = 0; j < 5; j++) {
    const q = -l * 0.36 + j * l * 0.18, y = 0.04 + i * 0.075, s = i % 2 ? [l, 0.07, 0.13] : [0.13, 0.07, l * 0.86];
    quader(p, M.clone().multiply(i % 2 ? lage(0, y, q) : lage(q, y, 0)), s, HOLZ('fichte', zw(0.88, 1.06)), { seg: 0.3 });
  }
  for (let j = 0; j < 7; j++) quader(p, M.clone().multiply(lage(0, 0.055 + lagen * 0.075, -l * 0.42 + j * l * 0.14)), [l * 1.04, 0.035, l * 0.136], HOLZ('innen', zw(0.92, 1.04)), { seg: 0.3 });
}
function kreissaege(p, x, z, ry) {
  const M = lage(x, 0, z, ry), k = (a, y, c, s, st, o = {}) => quader(p, M.clone().multiply(lage(a, y, c)), s, st, { seg: 0.3, fase: 0.012, ...o });
  k(0, 0.42, 0, [1.05, 0.76, 0.78], FARBE('#4a4e50')); k(0, 0.03, 0, [0.95, 0.06, 0.7], FARBE('#1d1b1c')); k(0.1, 0.84, 0, [1.5, 0.06, 0.92], FARBE('#a9aaa8')); k(-0.72, 0.84, 0.75, [0.36, 0.05, 2.6], FARBE('#b9bab8'));
  k(1.15, 0.84, 0.1, [0.62, 0.03, 0.8], FARBE('#a9aaa8')); k(0.5, 0.94, -0.1, [0.05, 0.13, 0.9], FARBE('#c4c5c3')); k(-0.05, 1.18, 0.05, [0.05, 0.16, 0.46], FARBE('#2a2c2e')); k(-0.05, 1.3, 0.5, [0.04, 0.04, 1.1], FARBE('#8f918f')); k(-0.05, 1.08, 1.02, [0.04, 0.48, 0.04], FARBE('#8f918f')); k(-0.5, 0.55, 0.42, [0.26, 0.3, 0.05], FARBE('#23262a'));
}
/* ab hier Kleinteile und Maschinen aus Panel 6 und 7, sparsam: ohne Fasen, je Fläche ein Viereck */
const ruf = (p, M) => (a, y, c, s, st, o = {}) => quader(p, M.clone().multiply(lage(a, y, c, o.ry, o.rz, o.rx)), s, st, { fase: 0, seg: 0.6, ...o });
function walze(p, M, von, nach, r, stoff, n = 12) {   // Zylinder mit zwei Deckeln
  const a = v3(...von).applyMatrix4(M), b = v3(...nach).applyMatrix4(M), d = b.clone().sub(a).normalize(), u = Math.abs(d.y) > 0.9 ? v3(1, 0, 0) : v3(0, 1, 0), w = u.clone().cross(d).normalize(); u.copy(d).cross(w);
  rohr(p, a.toArray(), b.toArray(), r, stoff, n);
  for (const [m, N] of [[a, d.clone().negate()], [b, d]]) {
    const e0 = (P) => ecke(p, stoff, P, N, [0, 0], P.clone().addScaledVector(N, 0.004)), mi = e0(m), ring = [];
    for (let i = 0; i < n; i++) { const t = (i / n) * Math.PI * 2; ring.push(e0(m.clone().addScaledVector(w, Math.cos(t) * r).addScaledVector(u, Math.sin(t) * r))); }
    for (let i = 0; i < n; i++) dreieck(p, mi, ring[i], ring[(i + 1) % n], N);
  }
}
const DUNKEL = FARBE('#26282a'), GRAFIT = FARBE('#3b3f42'), GRAU = FARBE('#b4b6b5'), ROST = FARBE('#a8452e'), GELB = FARBE('#d6a21c'), BLAU = FARBE('#33435c'), GRUEN = FARBE('#52685b'), CREME = FARBE('#dedad0');
const DINGE = [
  (k, w) => { const f = [ROST, BLAU, GRUEN][Math.floor(zuf() * 3)], o = { fase: 0.012 }; k(0, 0.19, 0, [0.17, 0.07, 0.062], f, o); w([0.085, 0.19, 0], [0.15, 0.19, 0], 0.021, DUNKEL, 8); k(-0.05, 0.1, 0, [0.045, 0.13, 0.04], DUNKEL, { rz: -0.16, fase: 0.008 }); k(-0.045, 0.026, 0, [0.12, 0.05, 0.072], DUNKEL, o); },
  (k, w) => { w([0, 0, 0], [0, 0.15, 0], 0.038, CREME, 8); w([0, 0.15, 0], [0, 0.19, 0], 0.015, ROST, 6); w([0.11, 0, 0.03], [0.11, 0.11, 0.03], 0.045, GRAU, 9); },
  (k) => { k(0, 0.035, 0, [0.27, 0.06, 0.065], HOLZ('innen', 0.8)); k(0.07, 0.09, 0, [0.04, 0.06, 0.04], HOLZ('thermo')); k(-0.07, 0.1, 0, [0.09, 0.07, 0.03], HOLZ('thermo')); },
  (k) => { for (let i = 0; i < 4; i++) k(zw(-0.03, 0.03), 0.014 + i * 0.027, zw(-0.02, 0.02), [zw(0.2, 0.4), 0.025, zw(0.08, 0.14)], HOLZ(i % 2 ? 'fichte' : 'innen', zw(0.85, 1.05)), { ry: zw(-0.25, 0.25) }); },
  (k) => { const f = [HOLZ('fichte', 0.85), GRAFIT, ROST, BLAU][Math.floor(zuf() * 4)]; k(0, 0.09, 0, [0.38, 0.18, 0.27], f); k(0, 0.183, 0, [0.33, 0.008, 0.22], DUNKEL); k(0.05, 0.2, 0.02, [0.2, 0.05, 0.08], HOLZ('innen')); },
  (k) => { k(0, 0.02, 0, [0.62, 0.014, 0.03], GRAU); k(-0.28, 0.045, 0, [0.05, 0.11, 0.035], DUNKEL); k(0.08, 0.045, 0, [0.05, 0.1, 0.035], DUNKEL); k(0.18, 0.05, 0, [0.14, 0.035, 0.035], ROST); },
  (k, w) => { w([0, 0, 0], [0, 0.17, 0], 0.085, CREME, 14); w([0, 0.17, 0], [0, 0.185, 0], 0.085, GRAU, 14); k(0.2, 0.012, 0.05, [0.2, 0.02, 0.035], HOLZ('thermo'), { ry: 0.5 }); },
  (k) => { k(0, 0.006, 0, [0.5, 0.01, 0.035], GRAU); k(-0.24, 0.012, 0.09, [0.03, 0.022, 0.2], HOLZ('thermo')); },
];
/* n Dinge der Reihe nach auf eine Platte l × t in Höhe h legen */
function kleinteile(p, M, l, t, n, h = 0.888) {
  let i = Math.floor(zuf() * DINGE.length);
  for (let j = 0; j < n; j++) {
    const O = M.clone().multiply(lage(-l / 2 + 0.2 + ((l - 0.4) * (j + zw(0.2, 0.8))) / n, h, zw(-0.36, 0.36) * t, zw(-0.7, 0.7)));
    DINGE[(i += 3) % DINGE.length](ruf(p, O), (a, b, r, st, m) => walze(p, O, a, b, r, st, m));
  }
}
/* Gelockte Hobelspäne und Schnittreste am Boden */
function spaene(p, x, z, r, n) {
  for (let i = 0; i < n; i++) {
    const a = zuf() * 6.283, d = r * Math.sqrt(zuf()) * (0.35 + 0.65 * zuf()), f = zw(0.008, 0.026), b = zw(0.005, 0.012), M = lage(x + Math.cos(a) * d, 0.006 + zuf() * 0.03 * (1 - d / r), z + Math.sin(a) * d, zuf() * 6.283, zw(-0.25, 0.25), zw(-0.3, 0.3)), st = HOLZ(zuf() < 0.6 ? 'innen' : 'fichte', zw(0.85, 1.15)), r0 = [];
    for (let j = 0; j < 3; j++) for (const s of [-1, 1]) { const P = v3((j - 1) * f, j === 1 ? 0 : 0.009, s * b).applyMatrix4(M); P.y = Math.max(0.004, P.y); r0.push(ecke(p, st, P, v3(0, 1, 0), [zuf(), 0.3], P.clone().setY(P.y + 0.02))); }
    for (let j = 0; j < 2; j++) viereck(p, r0[j * 2], r0[j * 2 + 1], r0[j * 2 + 3], r0[j * 2 + 2], v3(0, 1, 0));
  }
}
function werkzeugwagen(p, x, z, ry, tueren = 0) {
  const M = lage(x, 0, z, ry), k = ruf(p, M);
  k(0, 0.5, 0, [1.02, 0.74, 0.6], GRAFIT, { seg: 0.26, fase: 0.012 }); k(0, 0.895, 0, [1.06, 0.05, 0.64], FARBE('#2a2c2e'), { fase: 0.01, seg: 0.3 });
  if (tueren) for (const a of [-0.25, 0.25]) { k(a, 0.5, 0.303, [0.47, 0.66, 0.014], FARBE('#464b4e'), { seg: 0.25 }); k(a * 0.32, 0.62, 0.318, [0.02, 0.16, 0.02], GRAU); }
  else for (let i = 0; i < 5; i++) { k(0, 0.2 + i * 0.145, 0.303, [0.94, 0.128, 0.014], FARBE('#464b4e'), { seg: 0.32 }); k(0, 0.24 + i * 0.145, 0.318, [0.5, 0.014, 0.018], GRAU); }
  for (const a of [-0.4, 0.4]) for (const c of [-0.2, 0.2]) { walze(p, M, [a - 0.02, 0.06, c], [a + 0.02, 0.06, c], 0.06, FARBE('#171717'), 10); k(a, 0.11, c, [0.07, 0.03, 0.07], GRAU); }
  kleinteile(p, M, 1, 0.5, 3, 0.92);
}
function bandsaege(p, x, z, ry) {   // schwarz und gelb wie links im Panel
  const M = lage(x, 0, z, ry), k = ruf(p, M), o = { fase: 0.012, seg: 0.3 };
  k(0, 0.36, 0, [0.72, 0.72, 0.5], DUNKEL, o); k(-0.3, 1.2, -0.02, [0.16, 1.1, 0.3], DUNKEL, o); k(0.05, 0.98, 0.02, [0.72, 0.05, 0.62], GRAU, o); k(0.05, 0.88, 0.02, [0.24, 0.16, 0.24], DUNKEL, o);
  k(-0.02, 1.76, 0, [0.68, 0.5, 0.28], GELB, { fase: 0.05, seg: 0.24 }); k(0.27, 1.38, 0.02, [0.04, 0.72, 0.03], GRAU, o); k(0.27, 1.5, 0.05, [0.09, 0.22, 0.1], GELB, o); k(0, 0.42, 0.26, [0.5, 0.42, 0.02], GELB, o); k(0.05, 1.06, 0.24, [0.7, 0.09, 0.03], FARBE('#8f918f')); walze(p, M, [-0.42, 0.32, 0], [-0.6, 0.32, 0], 0.11, FARBE('#5b5f61'), 12);
}
function staenderbohrer(p, x, z, ry, f = DUNKEL) {
  const M = lage(x, 0, z, ry), k = ruf(p, M), o = { fase: 0.01, seg: 0.3 };
  k(0, 0.04, 0.05, [0.42, 0.08, 0.56], DUNKEL, o); walze(p, M, [0, 0.08, -0.1], [0, 1.86, -0.1], 0.045, GRAU, 10); k(0, 0.98, 0.12, [0.4, 0.04, 0.4], GRAU, o); k(0, 1.62, 0.08, [0.26, 0.34, 0.5], f, o); k(0, 1.82, 0, [0.3, 0.12, 0.66], DUNKEL, o); walze(p, M, [0, 1.45, 0.2], [0, 1.2, 0.2], 0.03, GRAU, 8); walze(p, M, [0, 1.45, -0.26], [0, 1.78, -0.26], 0.09, DUNKEL, 10);
  for (const w of [0, 2.1, 4.2]) k(0.17, 1.55 + Math.cos(w) * 0.09, 0.12 + Math.sin(w) * 0.09, [0.015, 0.18, 0.015], GRAU, { rx: w });
}
function fraestisch(p, x, z, ry) {   // schwarzer Tisch in der Bildmitte von Panel 6
  const M = lage(x, 0, z, ry), k = ruf(p, M), o = { fase: 0.012, seg: 0.3 };
  k(0, 0.86, 0, [1.5, 0.06, 0.95], FARBE('#2b2d30'), o); k(-0.1, 0.44, 0, [0.62, 0.78, 0.56], DUNKEL, o); k(0.46, 0.42, 0, [0.34, 0.6, 0.5], GRAFIT, o); k(0, 0.95, -0.25, [1.3, 0.12, 0.05], GRAU, o); k(0, 0.99, -0.36, [0.3, 0.2, 0.18], GRAFIT, o); k(0.55, 0.93, 0.18, [0.34, 0.06, 0.24], HOLZ('innen'), o); walze(p, M, [0, 1.09, -0.36], [0, 1.32, -0.36], 0.05, GRAU, 10);
}
function plattenhobel(p, x, z, ry) {   // hellgraue Maschine auf der Bank rechts im Panel
  const M = lage(x, 0, z, ry), k = ruf(p, M), o = { fase: 0.02, seg: 0.3 }, hell = FARBE('#c3c5c4');
  k(0, 0.95, 0, [1.9, 0.12, 0.8], hell, o); k(0, 1.05, -0.1, [1.78, 0.1, 0.5], FARBE('#d2d4d2'), o); k(0.05, 1.115, 0.05, [1.6, 0.03, 0.34], FARBE('#8e9193'), { rx: 0.18, ...o }); k(-0.84, 1.12, -0.1, [0.16, 0.18, 0.4], GRAFIT, o); k(0.7, 0.97, 0.41, [0.3, 0.06, 0.02], DUNKEL);
}
function schwenkkran(p, x, z, arm) {   // roter Gittermast
  const r = 0.11, h = 4.4, M = lage(x, 0, z), stab = (a, b, d) => rohr(p, v3(...a).applyMatrix4(M).toArray(), v3(...b).applyMatrix4(M).toArray(), d, ROST, 5, 2);
  ruf(p, M)(0, 0.03, 0, [0.5, 0.06, 0.5], GRAFIT);
  for (const a of [-r, r]) for (const c of [-r, r]) stab([a, 0.05, c], [a, h, c], 0.021);
  for (let i = 0; i < 13; i++) { const y = 0.2 + i * 0.32, w = i % 2 ? 1 : -1; for (const c of [-r, r]) { stab([-r * w, y, c], [r * w, y + 0.32, c], 0.01); stab([c, y, r * w], [c, y + 0.32, -r * w], 0.01); } }
  kasten(p, x + Math.cos(arm) * 1.4, 3.7, z - Math.sin(arm) * 1.4, 2.9, 0.16, 0.09, ROST, { ry: arm, seg: 0.5 }); kasten(p, x + Math.cos(arm) * 2.1, 3.5, z - Math.sin(arm) * 2.1, 0.22, 0.26, 0.18, DUNKEL, { ry: arm }); rohr(p, [x + Math.cos(arm) * 2.1, 3.4, z - Math.sin(arm) * 2.1], [x + Math.cos(arm) * 2.1, 2.5, z - Math.sin(arm) * 2.1], 0.008, DUNKEL, 5, 2);
}
/* Werkzeugwand: Platte mit Sägen, Zwingen, Stechbeiteln, Winkeln in Reihen; +z zeigt in den Raum */
function werkzeugwand(p, x, z, ry, b, hoehe = 1.25, y0 = 1.18, dichte = 1) {
  const M = lage(x, 0, z, ry), k = ruf(p, M); k(0, y0 + hoehe / 2, 0, [b, hoehe, 0.025], HOLZ('innen', 0.82), { seg: 0.42 });
  const reihen = Math.round(hoehe / 0.36), hr = hoehe / reihen;
  for (let r = 0; r < reihen; r++) for (let q = -b / 2 + 0.08; q < b / 2 - 0.08;) {
    const y = y0 + (r + 0.92) * hr, platz = b / 2 - 0.04 - q, passt = [0.42, 0.08, 0.22, 0.17, 0.25, 0.24].map((x, i) => (x < platz ? i : -1)).filter((x) => x >= 0); if (!passt.length) break; const art = passt[Math.floor(zuf() * passt.length)], z1 = 0.035, l = hr * zw(0.72, 1.02), griff = [HOLZ('thermo'), DUNKEL, ROST, HOLZ('fichte', 0.8), GELB][Math.floor(zuf() * 5)]; let w = 0.09;
    if (art === 0) { w = 0.4; k(q + 0.24, y - 0.09, z1, [0.3, 0.14, 0.012], GRAU, { rz: 0.12 }); k(q + 0.05, y - 0.1, z1, [0.1, 0.18, 0.035], griff); }
    else if (art === 1) { k(q + 0.03, y - l / 2, z1, [0.026, l, 0.014], GRAFIT); k(q + 0.03, y - 0.02, z1 + 0.02, [0.03, 0.03, 0.09], DUNKEL); k(q + 0.03, y - l * 0.7, z1 + 0.02, [0.03, 0.03, 0.09], DUNKEL); k(q + 0.03, y - l * 0.7, z1 + 0.09, [0.032, 0.032, 0.1], griff); }
    else if (art === 2) { w = 0.24; for (let i = 0; i < 4; i++) { k(q + 0.03 + i * 0.055, y - 0.07, z1, [0.03, 0.13, 0.03], griff); k(q + 0.03 + i * 0.055, y - 0.2, z1, [0.018, 0.14, 0.006], GRAFIT); } }
    else if (art === 3) { w = 0.16; k(q + 0.06, y - 0.03, z1, [0.17, 0.065, 0.05], DUNKEL); k(q + 0.06, y - l / 2, z1, [0.032, l - 0.06, 0.022], griff); }
    else if (art === 4) { w = 0.24; k(q + 0.03, y - l / 2, z1, [0.036, l, 0.016], griff); k(q + 0.13, y - 0.02, z1, [0.2, 0.036, 0.01], DUNKEL); }
    else { w = 0.26; k(q + 0.11, y - l / 2, z1 + 0.02, [0.2, l * 0.7, 0.06], [GRAFIT, BLAU, HOLZ('fichte', 0.9)][Math.floor(zuf() * 3)]); k(q + 0.11, y - l * 0.35, z1 + 0.054, [0.14, 0.05, 0.004], CREME); }
    q += w / dichte;
  }
}
function regal(p, x, z, ry, b, faecher = 4) {   // offenes Regal voller Kisten, Dosen und Reststücke
  const M = lage(x, 0, z, ry), k = ruf(p, M), hr = 0.52;
  for (const a of [-1, 1]) for (const c of [-0.2, 0.2]) k(a * (b / 2 - 0.02), (faecher * hr + 0.1) / 2, c, [0.04, faecher * hr + 0.1, 0.04], GRAFIT);
  for (let i = 0; i <= faecher; i++) { k(0, 0.1 + i * hr, 0, [b, 0.025, 0.46], HOLZ('fichte', 0.85), { seg: 0.7 }); if (i === faecher) break;
    for (let q = -b / 2 + 0.08; q < b / 2 - 0.2;) { const w = zw(0.14, 0.38), h = zw(0.12, 0.38); if (zuf() < 0.85) k(q + w / 2, 0.113 + i * hr + h / 2, zw(-0.03, 0.05), [w - 0.02, h, 0.34], [HOLZ('innen', zw(0.8, 1)), HOLZ('fichte', zw(0.75, 1)), GRAFIT, HOLZ('thermo', 0.9), BLAU, CREME, DUNKEL][Math.floor(zuf() * 7)]); q += w; } }
}
/* Bretter und Platten, die an einer Wand oder im Bock lehnen; +z zeigt in den Raum */
function lehnen(p, x, z, ry, n, breite, hoch) {
  const k = ruf(p, lage(x, 0, z, ry)); for (let i = 0; i < n; i++) { const h = zw(hoch * 0.72, hoch), w = zw(0.14, 0.32) * (i % 4 ? 1 : 2.2), r = zw(0.09, 0.16); k(-breite / 2 + (breite * (i + 0.5)) / n, h / 2, 0.12 + zw(0, 0.12), [w, h, 0.028], HOLZ(['fichte', 'innen', 'innen', 'thermo'][i % 4], zw(0.82, 1.06)), { rx: -r, rz: zw(-0.02, 0.02), seg: 0.7 }); }
}
function gruenbank(p, x, z, ry) {   // Panel 7: Stahlgestell in Grün, Holzplatte
  const M = lage(x, 0, z, ry), k = ruf(p, M), o = { fase: 0.004, seg: 0.4 };
  for (let i = 0; i < 4; i++) k(0, 0.86, -0.39 + i * 0.26, [2.5, 0.07, 0.256], HOLZ('innen', zw(0.9, 1.05)), { fase: 0.005, seg: 0.4 });
  for (const a of [-1.1, 1.1]) for (const c of [-0.42, 0.42]) k(a, 0.41, c, [0.08, 0.82, 0.08], GRUEN, o);
  for (const c of [-0.42, 0.42]) { k(0, 0.78, c, [2.2, 0.08, 0.05], GRUEN, o); k(0, 0.2, c, [2.2, 0.06, 0.05], GRUEN, o); } for (const a of [-1.1, 1.1]) for (const y of [0.78, 0.2]) k(a, y, 0, [0.05, 0.07, 0.8], GRUEN, o);
  for (let i = 0; i < 5; i++) k(zw(-0.7, 0.7), 0.26 + i * 0.05, zw(-0.12, 0.12), [zw(0.7, 1.4), 0.045, zw(0.12, 0.3)], HOLZ(i % 2 ? 'fichte' : 'thermo', zw(0.8, 1)), { ry: zw(-0.12, 0.12) });
  for (let i = 0; i < 3; i++) k(0.3 + zw(-0.1, 0.1), 0.912 + i * 0.032, zw(-0.1, 0.1), [1.2, 0.03, 0.14], HOLZ('innen', zw(0.9, 1.05)), { ry: zw(-0.08, 0.08), seg: 0.5 });
  kleinteile(p, M, 2.4, 0.8, 6, 0.895);
}
/* Panel 7: Kabine in Arbeit. Stahlrahmen und linke Scheibe sitzen, innen ist verschalt, außen steht das Ständerwerk noch offen */
function kabine(p, x, z) {
  const b = 2.1, t = 1.7, h = 2.2, y0 = 0.1, M = lage(x, 0, z), k = ruf(p, M), g = teil('werkstatt-glas'), st = FARBE('#3f4346'), v = t / 2;
  for (const a of [-0.8, 0.8]) for (const c of [-0.6, 0.6]) k(a, 0.05, c, [0.5, 0.1, 0.12], HOLZ('fichte', 0.8));
  k(0, y0 + 0.03, 0, [b, 0.06, t], HOLZ('fichte', 0.9), { seg: 0.3 });
  const nb = Math.round((h - 0.14) / 0.13), hb = (h - 0.14) / nb;
  for (let i = 0; i < nb; i++) { const y = y0 + 0.065 + (i + 0.5) * hb; k(0, y, -v + 0.07, [b - 0.16, hb - 0.004, 0.02], HOLZ('innen', zw(0.94, 1.05)), { fase: 0.004, seg: 0.24 }); for (const a of [-1, 1]) k(a * (b / 2 - 0.07), y, 0, [0.02, hb - 0.004, t - 0.16], HOLZ('innen', zw(0.94, 1.05)), { fase: 0.004, seg: 0.24 }); }
  for (let i = 0; i < 12; i++) k(0, y0 + h - 0.05, -v + 0.12 + (i * (t - 0.2)) / 11.5, [b - 0.16, 0.02, 0.125], HOLZ('innen', zw(0.94, 1.04)), { fase: 0.004, seg: 0.26 });
  for (let i = 0; i < 4; i++) for (const a of [-1, 1]) k(a * (b / 2 - 0.025), y0 + h / 2, -v + 0.05 + (i * (t - 0.2)) / 3, [0.05, h, 0.06], HOLZ('fichte', zw(0.9, 1.05)), { fase: 0.003, seg: 0.4 });
  for (const a of [-1, 1]) for (const y of [0.09, 1.1, h - 0.03]) k(a * (b / 2 - 0.026), y0 + y, -0.05, [0.046, 0.06, t - 0.16], HOLZ('fichte', 0.95), { seg: 0.4 });
  for (let i = 0; i < 5; i++) k(-b / 2 + 0.08 + (i * (b - 0.16)) / 4, y0 + h + 0.03, -0.02, [0.06, 0.08, t - 0.05], HOLZ('fichte', zw(0.92, 1.05)), { fase: 0.003, seg: 0.4 });
  k(0, y0 + h / 2, -v + 0.045, [b - 0.08, h - 0.1, 0.02], FARBE('#8a6a48'), { seg: 0.8 }); for (const a of [-1, 1]) k(a * (b / 2 - 0.045), y0 + h / 2, 0, [0.02, h - 0.1, t - 0.1], FARBE('#8a6a48'), { seg: 0.8 }); k(0, y0 + h - 0.02, 0, [b - 0.1, 0.02, t - 0.1], FARBE('#8a6a48'), { seg: 0.8 });
  // zwei Bankreihen hinten
  for (const [y, c, tb] of [[0.5, 0.05, 0.4], [0.95, -0.45, 0.5]]) { for (let i = 0; i < 4; i++) k(0, y0 + y, -v + 0.1 + (c + 0.45) + (i + 0.5) * (tb / 4), [b - 0.2, 0.028, tb / 4 - 0.012], HOLZ('innen', zw(0.98, 1.08)), { fase: 0.004, seg: 0.26 }); k(0, y0 + y - 0.06, -v + 0.1 + (c + 0.45) + tb, [b - 0.2, 0.1, 0.024], HOLZ('innen', 1.02), { fase: 0.004, seg: 0.26 }); }
  // Front: Stahlrahmen, links fest verglast, rechts noch offen
  for (const a of [-b / 2 + 0.04, 0.02, b / 2 - 0.04]) k(a, y0 + h / 2 + 0.02, v + 0.01, [0.075, h + 0.04, 0.09], st, { fase: 0.006, seg: 0.3 });
  k(0, y0 + h + 0.005, v + 0.01, [b, 0.085, 0.09], st, { fase: 0.006, seg: 0.3 }); k(0, y0 + 0.03, v + 0.01, [b, 0.06, 0.09], st, { fase: 0.006, seg: 0.3 });
  quader(g, M.clone().multiply(lage(-b / 4 - 0.01, y0 + h / 2 + 0.01, v + 0.012)), [b / 2 - 0.13, h - 0.12, 0.01], FARBE('#ffffff'), { fase: 0, seg: 9 });
  for (const [y, a] of [[1.62, -0.42], [1.1, -0.68]]) { k(a, y0 + y, v + 0.075, [0.24, 0.05, 0.035], DUNKEL, { rz: 0.35, fase: 0.006 }); for (const q of [-0.09, 0.09]) walze(p, M, [a + q, y0 + y + q * 0.36, v + 0.02], [a + q, y0 + y + q * 0.36, v + 0.05], 0.052, FARBE('#1a1a1a'), 12); }   // Saugheber
  walze(p, M, [-0.06, y0 + 0.92, v + 0.09], [-0.06, y0 + 1.16, v + 0.09], 0.012, GRAU, 8);
  for (const a of [-0.45, 0.45]) { k(a, y0 + h - 0.064, 0.2, [0.1, 0.006, 0.1], { ...FARBE('#ffffff'), glut: [11, 9.6, 7.6] }); licht([x + a, y0 + h - 0.07, z + 0.2], [0.05, 0, 0], [0, 0, 0.05], [0, -1, 0], [150, 122, 84], 0); }
}
function baueWerkstatt() {
  const p = teil('werkstatt'), q = teil('werkstatt-klein'), wand = FARBE('#d5d2cb'), stahl = FARBE('#c3c1bc'), tief = W.za - W.ze, br = W.xr - W.xl;
  karte('werkboden', [W.xl, 0, W.za], [br, 0, 0], [0, 0, -tief], [0.48, 0.465, 0.44], 0.05);
  karte('werkwand', [W.xl, 0, W.za], [0, 0, -tief], [0, W.h, 0], [0.66, 0.645, 0.61], 0.09); flaeche(p, [W.xr, 0, W.ze], [0, 0, tief], [0, W.h, 0], wand, 0.6);
  flaeche(p, [W.xl, W.h, W.ze], [br, 0, 0], [0, 0, tief], FARBE('#bdbab3'), 0.6);
  flaeche(p, [W.xr, go2(), W.za], [-br, 0, 0], [0, W.h - go2(), 0], wand, 0.6);
  // Rückwand mit hohen Fenstern
  flaeche(p, [W.xl, 0, W.ze], [br, 0, 0], [0, 1.3, 0], wand, 0.5); flaeche(p, [W.xl, 4.7, W.ze], [br, 0, 0], [0, W.h - 4.7, 0], wand, 0.5);
  for (let i = 0; i < 7; i++) {
    const z = W.ze, x = W.xl + 1.45 + i * 2.85, b = 2.1;
    kasten(p, x - 1.425, 3, z, 0.75, 3.4, 0.2, wand, { fase: 0.002, seg: 0.4 });
    himmel(p, [x - b / 2, 1.3, z - 0.02], [b, 0, 0], [0, 3.4, 0], 8, 1);
    licht([x, 3.2, z + 0.03], [b / 2, 0, 0], [0, 1.4, 0], [0, 0, 1], [4.4, 4.6, 4.8], 0);
    for (const y of [1.33, 2.45, 3.57, 4.67]) kasten(p, x, y, z + 0.02, b, 0.05, 0.05, FARBE('#2a2829'), { seg: 0.5 }); for (const a of [-1, 0, 1]) kasten(p, x + a * (b / 2 - 0.02), 3, z + 0.02, 0.045, 3.4, 0.05, FARBE('#2a2829'), { seg: 0.5 });
  }
  // Fachwerkbinder, Pfetten, Oberlichter und dichte Lichtbänder wie im Panel
  for (let i = 0; i < 5; i++) {
    const z = W.za - 1.6 - i * 3.5, u = 4.55, o = 5.35;
    kasten(p, (W.xl + W.xr) / 2, u, z, br, 0.1, 0.1, stahl, { seg: 0.7 }); kasten(p, (W.xl + W.xr) / 2, o, z, br, 0.12, 0.12, stahl, { seg: 0.7 }); kasten(p, W.xl + 0.09, 2.68, z, 0.18, 5.36, 0.2, stahl, { seg: 0.5 });
    for (let j = 0; j < 14; j++) { const a = W.xl + j * (br / 14), b = a + br / 14, d = j % 2; quader(p, lage((a + b) / 2, (u + o) / 2, z, 0, (d ? -1 : 1) * Math.atan2(o - u, b - a)), [Math.hypot(b - a, o - u), 0.055, 0.055], stahl, { seg: 0.8, fase: 0.002 }); }
    for (const x of [-7.6, -5.4, -3.2, -1, 1.2, 3.4, 5.6, 7.8]) {
      const zl = z - 1.75 + (Math.round(x * 5) % 2 ? 0.5 : -0.3), y = 4.42;
      kasten(p, x, y, zl, 0.07, 0.05, 1.9, FARBE('#e4e2dd'), { seg: 1, fase: 0 }); kasten(p, x, y - 0.03, zl, 0.058, 0.012, 1.86, { ...FARBE('#ffffff'), glut: [6, 5.8, 5.4] }, { fase: 0, seg: 3 });
      licht([x, y - 0.04, zl], [0.029, 0, 0], [0, 0, 0.93], [0, -1, 0], [16, 15.4, 14.2], 0); for (const a of [-0.7, 0.7]) kasten(q, x, 5, zl + a, 0.008, 1.1, 0.008, DUNKEL, { fase: 0, seg: 2 });
    }
    if (i < 4) { himmel(p, [6.4, W.h - 0.02, z - 0.6], [2.2, 0, 0], [0, 0, -2.3], 1); licht([7.5, W.h - 0.03, z - 1.75], [1.1, 0, 0], [0, 0, 1.15], [0, -1, 0], [3.2, 3.35, 3.5], 0);
      himmel(p, [-1.6, W.h - 0.02, z - 0.6], [2.2, 0, 0], [0, 0, -2.3], 1); licht([-0.5, W.h - 0.03, z - 1.75], [1.1, 0, 0], [0, 0, 1.15], [0, -1, 0], [3.2, 3.35, 3.5], 0); }
  }
  for (const x of [-8, -6.6, -5.2, -3.8, -2.4, 1.4, 2.8, 4.2, 5.6, 9.4]) kasten(p, x, 5.52, (W.za + W.ze) / 2, 0.08, 0.2, tief, FARBE('#a9a7a2'), { fase: 0, seg: 1.4 });
  for (const [x, y] of [[-6.9, 4.7], [-4.5, 4.75], [0.2, 4.72], [2.3, 4.7], [6.6, 4.74]]) rohr(p, [x, y, W.za - 0.2], [x, y, W.ze + 0.3], 0.022, FARBE('#d6d5d1'), 6, 12);
  for (const y of [1.1, 2.9, 4.4]) kasten(p, W.xl + 0.035, y, (W.za + W.ze) / 2, 0.07, 0.05, tief, FARBE('#c9c6bf'), { fase: 0, seg: 0.8 });
  // Absaugung: schlankes Hauptrohr mit Abgängen, eins im Ziegelrot der Marke
  const silber = FARBE('#c4c3bf'); rohr(p, [-7.8, 4.1, W.za - 5], [-7.8, 4.1, W.ze + 0.4], 0.11, silber, 14, 14); rohr(p, [-7.8, 4.1, W.za - 9.4], [9.8, 4.1, W.za - 9.4], 0.1, silber, 14, 18);
  for (const [x, z, y, r] of [[-3.9, W.za - 9.4, 1.25, 0], [3.4, W.za - 9.4, 1.35, 1], [7.6, W.za - 9.4, 1.35, 0], [-7.8, W.za - 6.2, 2.2, 0]]) rohr(p, [x, 4.1, z], [x, y, z], 0.07, r ? ROST : silber, 12, 8);
  schwenkkran(p, -5.1, W.za - 9.6, 0.35);
  // Vorn links im Panel: zwei fahrbare Werkzeugschränke, daneben Bänke; vorn rechts die Stapel. Der Weg der Kamera (x -0.4 … 1) bleibt frei
  werkzeugwagen(q, -6.35, W.za - 1.75, 0.75, 1); werkzeugwagen(q, -5.35, W.za - 1.95, 0.7, 0);
  const bank = (x, d, ry, l, b, n = 7, w = p) => { werkbank(w, x, W.za - d, ry, l, b); if (n) kleinteile(q, lage(x, 0, W.za - d, ry), l, b, n); };
  bank(-3.35, 2.7, 0.06, 2.7, 1.25, 8); bank(-6.5, 4.0, 0.1, 2.4, 1, 8); bank(-4.1, 5.7, -0.05, 2.6, 1.05, 9); bank(3.7, 4.6, 0.08, 2.6, 1.05, 7); bank(3.4, 7.4, 0, 2.4, 1, 8);
  bank(-2.9, 12.2, 0, 2.6, 1, 9); bank(8.2, 5.4, 1.57, 2.6, 1, 7); bank(-6.6, 11.8, 1.57, 2.4, 1, 9); gruenbank(q, 4.5, W.za - 12.3, -0.06);
  kreuzstapel(p, -1.35, W.za - 1.35, 0.12, 1.35, 8); kreuzstapel(p, -1.75, W.za - 3.35, -0.05, 1.45, 7); kreuzstapel(p, 3.2, W.za - 1.75, -0.1, 1.5, 7); stapel(p, 6.7, W.za - 2.1, 0.03, 2.8, 1.1, 9, 'fichte'); stapel(p, 7.4, W.za - 9.6, 0, 3, 1.1, 8, 'thermo'); stapel(p, -2.7, W.za - 15.2, 0.02, 2.6, 1.1, 9, 'fichte');
  // Maschinen
  bandsaege(q, -7.6, W.za - 4.7, 0.95); bandsaege(q, 9.6, W.za - 12.4, -1.2); fraestisch(q, -5.6, W.za - 7.9, 0.1); staenderbohrer(q, -8.2, W.za - 7.3, 1.2); staenderbohrer(q, -7.9, W.za - 13.6, 0.9, FARBE('#5b6a5f')); staenderbohrer(q, 6.6, W.za - 15.8, -0.4);
  werkbank(p, -3.7, W.za - 9.5, 0.04, 2.5, 1, 0); plattenhobel(q, -3.7, W.za - 9.5, 0.04); kreissaege(p, 3.4, W.za - 9.9, 0.02); kreissaege(p, 7.8, W.za - 13, 1.57);
  // Lange Werkbankzeile mit Werkzeugwänden an der linken Wand, Regale, lehnende Bretter
  for (const [d, l] of [[6.0, 2.5], [9.4, 2.7], [12.4, 2.5]]) bank(-8.35, d, 1.571, l, 0.75, 9, q);
  for (const [d, l, h] of [[4.0, 2.6, 1.3], [7.3, 2.9, 1.5], [10.7, 2.9, 1.5]]) werkzeugwand(q, W.xl + 0.24, W.za - d, 1.571, l, h, 1.12);
  regal(q, W.xl + 0.45, W.za - 14.9, 1.571, 1.7, 5); lehnen(q, W.xl + 0.25, W.za - 16.6, 1.571, 7, 1.7, 2.9); lehnen(q, W.xl + 0.25, W.za - 2.2, 1.571, 5, 1.3, 2.3);
  // Rückwand: Bänke, Regale, Bretter, blauer Schrank (Panel 7)
  for (const x of [-6.3, 2.4]) bank(x, 17.1, 0, 2.4, 0.8, 10, q);
  for (const x of [-6.13, -3.28, 2.42, 5.27]) werkzeugwand(q, x, W.ze + 0.13, 0, 0.66, 1.9, 1.35, 1.3);
  regal(q, -8.1, W.ze + 0.4, 0, 1.6, 2); regal(q, 0.9, W.ze + 0.4, 0, 1.5, 2); lehnen(q, -4.5, W.ze + 0.2, 0, 8, 1.6, 2.7); lehnen(q, 4.6, W.ze + 0.2, 0, 7, 1.5, 2.6); lehnen(q, -0.9, W.ze + 0.2, 0, 7, 1.7, 1.9);
  const schrank = ruf(q, lage(7.4, 0, W.ze + 0.45)); schrank(0, 0.95, 0, [1.3, 1.9, 0.6], BLAU, { fase: 0.01, seg: 0.35 }); for (const a of [-0.32, 0.32]) { schrank(a, 0.95, 0.305, [0.6, 1.76, 0.012], FARBE('#3c4d68'), { seg: 0.35 }); for (let i = 0; i < 4; i++) schrank(a, 1.6 - i * 0.05, 0.314, [0.34, 0.016, 0.004], DUNKEL); } schrank(0.07, 0.95, 0.32, [0.02, 0.2, 0.02], GRAU);
  werkzeugwagen(q, 1.95, W.za - 9.2, -0.35, 0); werkzeugwagen(q, -1.75, W.za - 9.0, 0.3, 1);
  kabine(p, 0.2, W.za - 12);
  spaene(q, -3.7, W.za - 8.5, 0.9, 170); spaene(q, 3.2, W.za - 9.0, 0.9, 150); spaene(q, -4.0, W.za - 4.7, 0.7, 90); spaene(q, 3.6, W.za - 3.8, 0.7, 80); spaene(q, -2.6, W.za - 11.4, 0.7, 90); spaene(q, -7.2, W.za - 5.6, 0.7, 90); spaene(q, 1.3, W.za - 10.6, 0.8, 90);
  // Bretterregal rechts
  for (let j = 0; j < 4; j++) { for (let i = 0; i < 6; i++) kasten(p, W.xr - 0.55, 0.6 + j * 0.85 + (i > 2 ? 0.05 : 0), W.za - 3.6 - (i % 3) * 0.02 - j * 0.1, 0.24 - (i % 3) * 0.02, 0.04, 4.4, HOLZ(j % 2 ? 'innen' : 'fichte', zw(0.88, 1.05)), { seg: 0.8 }); for (let i = 0; i < 4; i++) kasten(p, W.xr - 0.5, 0.55 + j * 0.85, W.za - 1.8 - i * 1.3, 0.8, 0.06, 0.06, FARBE('#a8452e', 0.8), {}); }
  for (let i = 0; i < 4; i++) kasten(p, W.xr - 0.1, 1.9, W.za - 1.8 - i * 1.3, 0.08, 3.8, 0.08, FARBE('#4a4e50'), { seg: 0.8 });
  werkzeugwand(q, W.xr - 0.05, W.za - 9.4, -1.571, 2.8, 1.5, 1.12); werkzeugwand(q, W.xr - 0.05, W.za - 14.6, -1.571, 2.8, 1.5, 1.12); lehnen(q, W.xr - 0.25, W.za - 12, -1.571, 6, 1.5, 2.8);
}
function go2() { return 3.45; }

for (const k of Object.keys(PLAETZE)) stelleSauna(k);
baueHalle();
baueWerkstatt();

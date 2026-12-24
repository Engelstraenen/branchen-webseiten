// Leben: Schlange, Türsteher, Einlass und Ablehnung, Partybus, Taxis, übriger Verkehr. Rechnet in festen Schritten, damit alles wiederholbar ist.
import { AdditiveBlending, Color, ExtrudeGeometry, Group, Mesh, MeshBasicMaterial, PlaneGeometry, Shape } from 'three';
import { Sammler, stoff, leinen, rund, zufall, klemme, weich, mix, buckel, zeichneMittig, holStoff, CylinderGeometry } from './werk.js';
import { spur } from './umfeld.js';
import { BODEN } from './haus.js';

export function hoehe(x, z) {
  if (x < 38.95 && x > 35 && z > 37.3) return z > 41.26 ? 0.03 : BODEN * (1 - (z - 37.3) / 3.96) + 0.03;
  if (x < 38.95 && x > 35 && z < -10 && z > -14.4) return z < -13.96 ? 0.03 : BODEN * (1 - (-10 - z) / 3.96) + 0.03;
  if (x < 39 && z >= -10 && z <= 37.3) return BODEN;
  return buckel(z) + 0.03;
}
class Pfad {
  constructor(p, runden = 3) {
    for (let k = 0; k < runden; k++) { const q = [p[0]]; for (let i = 0; i < p.length - 1; i++) { const a = p[i], b = p[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), r = Math.min(0.25, 0.7 / l / (k + 1)); if (i) q.push([mix(a[0], b[0], r), mix(a[1], b[1], r)]); if (i < p.length - 2) q.push([mix(b[0], a[0], r), mix(b[1], a[1], r)]); } q.push(p[p.length - 1]); p = q; }
    this.p = p; this.l = [0]; for (let i = 1; i < p.length; i++) this.l.push(this.l[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); this.lang = this.l[p.length - 1];
  }
  ort(s, quer = 0) {
    s = klemme(s, 0, this.lang); let a = 0, b = this.l.length - 1; while (b - a > 1) { const m = (a + b) >> 1; if (this.l[m] <= s) a = m; else b = m; }
    const p = this.p[a], q = this.p[b], t = (s - this.l[a]) / (this.l[b] - this.l[a] || 1), dx = (q[0] - p[0]) / (this.l[b] - this.l[a] || 1), dz = (q[1] - p[1]) / (this.l[b] - this.l[a] || 1);
    return [mix(p[0], q[0], t) - dz * quer, mix(p[1], q[1], t) + dx * quer, Math.atan2(dx, dz)];
  }
  naechst(x, z) { let m = 1e9, s0 = 0; for (let s = 0; s < this.lang; s += 0.1) { const o = this.ort(s), d = Math.hypot(o[0] - x, o[1] - z); if (d < m) { m = d; s0 = s; } } return s0; }
}
const gehwegN = []; for (let z = -150; z < -15; z += 9) gehwegN.push([41.35 + spur(z), z]);
export const HAUPT = new Pfad([...gehwegN, [41.35, -14], [41.35, 42.2], [40.6, 43.3], [38, 43.3], [37.2, 42.4], [37.2, 37.4], [36.95, 36], [36.95, 20.6], [36.4, 19.9], [35.75, 19.9], [35.2, 20.6], [35.2, 26.9]]);
// Ab hier stehen links und rechts die Gurte (siehe absperrung)
const IM_BAND = HAUPT.naechst(36.95, 30.2);
const FUSS = HAUPT.naechst(37.2, 41.6), LUECKE = 0.76, TEMPO = 1.5;
const RAUS = new Pfad([[33.45, 25.2], [33.45, 20.4], [34.7, 17.2], [37.1, 14.2], [37.1, -14.6], [38.1, -15.6], [40.1, -16.4], ...gehwegN.slice().reverse().filter((p) => p[1] < -19).map((p) => [p[0] - 1.35, p[1]])]);
const SUED = new Pfad([[spur(118) + 40.4, 118], [spur(95) + 40.4, 95], [40.4, 70], [40.2, 47.5], [38.4, 45.8], [37.9, 43.3]]);
const PLATZ = [{ x: 32.35, z: 26.05, tuer: 26.3, wer: 0 }, { x: 32.35, z: 27.95, tuer: 27.05, wer: 1 }];
export const TUER = [[31.45, 24.55, 0.9], [31.55, 29.05, 2.05]];

/* ---------- Fahrzeuge ---------- */
const profil = (p, breite, rund_ = 0.12) => { const s = new Shape(); s.moveTo(...p[0]); for (let i = 1; i < p.length; i++) (p[i].length === 4 ? s.quadraticCurveTo(...p[i]) : s.lineTo(...p[i])); s.closePath(); const g = new ExtrudeGeometry(s, { depth: breite - rund_ * 2, bevelEnabled: true, bevelThickness: rund_, bevelSize: rund_, bevelOffset: -rund_, bevelSegments: 3, curveSegments: 8 }); g.translate(0, 0, rund_ - breite / 2); g.rotateY(-Math.PI / 2); return g; };
export function fahrzeugStoffe(B) {
  stoff('taxi', '#eee3bd', '#f3dfa0', { roughness: 0.36, gluehen: '#e9d08a', gluehNacht: 0.16 }); stoff('autoscheibe', '#6f7780', '#0e1218', { roughness: 0.5, metalness: 0 }); stoff('taxischild', '#ffd84a', '#ffd84a', { gluehen: '#ffcb3a', gluehModell: 0.5, gluehNacht: 2.6 });
  stoff('scheinwerfer', '#ffffff', '#ffffff', { gluehen: '#fff2dc', gluehModell: 0.5, gluehNacht: 5 }); stoff('ruecklicht', '#c3161e', '#c3161e', { gluehen: '#ff1a1a', gluehModell: 0.25, gluehNacht: 2.2 });
  stoff('auto0', '#f3f0ea', '#8d9298', { roughness: 0.3 }); stoff('auto1', '#d9d4ca', '#30343c', { roughness: 0.3 }); stoff('auto2', '#e8e4db', '#5a2226', { roughness: 0.3 });
  stoff('bus', '#19191c', '#19191c', { roughness: 0.26, metalness: 0.15 });
  const seite = (rechts) => leinen(2048, 640, (c, b, h) => {
    c.fillStyle = '#19191c'; c.fillRect(0, 0, b, h); c.fillStyle = '#d7141e'; const v = (x) => (rechts ? b - x : x);
    c.beginPath(); c.moveTo(v(0), h); c.lineTo(v(0), h * 0.52); c.lineTo(v(560), h * 0.52); c.lineTo(v(900), h); c.fill(); c.fillStyle = '#f1eee8'; c.beginPath(); c.moveTo(v(590), h * 0.52); c.lineTo(v(625), h * 0.52); c.lineTo(v(965), h); c.lineTo(v(930), h); c.fill();
    c.fillStyle = '#0d1016'; c.beginPath(); c.roundRect(70, 60, b - 140, 250, 34); c.fill(); for (let i = 0; i < 6; i++) { const g = c.createLinearGradient(0, 70, 0, 300); g.addColorStop(0, '#3b4557'); g.addColorStop(1, '#1b212c'); c.fillStyle = g; c.beginPath(); c.roundRect(92 + i * 314, 80, 294, 210, 18); c.fill(); }
    zeichneMittig(c, B.logoHell, v(1370), 465, 560); zeichneMittig(c, B.dreieckWeiss, v(290), 475, 230);
  });
  const glut = leinen(2048, 640, (c, b, h) => { c.fillStyle = '#000'; c.fillRect(0, 0, b, h); const f = ['#ff5a4a', '#ffd9b0', '#ff8a70', '#ffe9d0', '#ff5a4a', '#ffc79a']; for (let i = 0; i < 6; i++) { const g = c.createLinearGradient(0, 80, 0, 290); g.addColorStop(0, f[i]); g.addColorStop(1, '#2a0808'); c.fillStyle = g; c.beginPath(); c.roundRect(92 + i * 314, 80, 294, 210, 18); c.fill(); } });
  for (const [n, r] of [['busL', false], ['busR', true]]) { const t = seite(r); stoff(n, '#ffffff', '#ffffff', { map: t, emissiveMap: glut, gluehen: '#ffffff', gluehModell: 0.35, gluehNacht: 1.3, roughness: 0.24 }); }
  stoff('busInnen', '#ffb27a', '#ffb27a', { gluehen: '#ff8a4a', gluehModell: 0.6, gluehNacht: 2 });
}
function raeder(S, orte, r, b) { for (const [x, z] of orte) { S.dazu('reifen', new CylinderGeometry(r, r, b, 20), x, r, z, 0, 0, Math.PI / 2); S.dazu('stahl', new CylinderGeometry(r * 0.58, r * 0.58, b + 0.03, 14), x, r, z, 0, 0, Math.PI / 2); } }
function strahl(kreis) { const m = new MeshBasicMaterial({ map: kreis, color: '#fff0d0', transparent: true, opacity: 0, blending: AdditiveBlending, depthWrite: false, fog: false, polygonOffset: true, polygonOffsetFactor: -5, polygonOffsetUnits: -5 }); return m; }
function pkw(lack, taxi, licht) {
  const g = new Group(), S = new Sammler();
  S.roh(lack, profil([[-2.3, 0.32], [-2.4, 0.5], [-2.42, 0.86, -2.3, 0.98], [-1.2, 1.03], [0.95, 0.99], [2.0, 0.86, 2.24, 0.78], [2.42, 0.7, 2.4, 0.46], [2.34, 0.3]], 1.84, 0.13));
  S.roh('autoscheibe', profil([[-2.12, 0.96], [-1.72, 1.38], [-1.6, 1.46, -1.4, 1.47], [-0.1, 1.48], [0.15, 1.47, 0.3, 1.4], [1.12, 0.96]], 1.6, 0.13));
  S.dazu(lack, rund(1.38, 0.07, 1.62, 0.03, 2), 0, 1.485, -0.72); for (const s of [-1, 1]) { S.kasten(lack, 0.05, 0.42, 0.09, s * 0.78, 0.99, -0.55, 0, 0.01); S.kasten(lack, 0.2, 0.13, 0.12, s * 1.0, 0.95, 0.72, 0, 0.04); S.kasten('scheinwerfer', 0.42, 0.13, 0.08, s * 0.62, 0.62, 2.35, s * 0.18, 0.03); S.kasten('ruecklicht', 0.4, 0.13, 0.06, s * 0.64, 0.74, -2.37, 0, 0.03); }
  S.kasten('schwarz', 1.4, 0.16, 0.06, 0, 0.4, 2.36, 0, 0.03); raeder(S, [[-0.84, -1.42], [0.84, -1.42], [-0.84, 1.45], [0.84, 1.45]], 0.335, 0.22);
  if (taxi) S.kasten('taxischild', 0.62, 0.17, 0.2, 0, 1.53, -0.4, 0, 0.05);
  S.netze(g); const l = new Mesh(new PlaneGeometry(4.6, 11).rotateX(-Math.PI / 2).translate(0, 0.09, 6.4), licht); l.renderOrder = 3; g.add(l);
  g.userData = { laenge: 4.9, tueren: [] };
  if (taxi) { const T = new Sammler(); T.kasten(lack, 0.07, 0.62, 1.0, 0, 0.36, -0.5, 0, 0.03); const t = new Group(); T.netze(t); t.position.set(-0.93, 0, 0.35); g.add(t); g.userData.tueren.push({ g: t, art: 'dreh' }); }
  return g;
}
function bus(licht) {
  const g = new Group(), S = new Sammler();
  S.dazu('bus', rund(2.5, 2.95, 11, 0.24, 4), 0, 1.83, 0); S.kasten('schwarz', 2.3, 0.3, 10.4, 0, 0.22, 0, 0, 0.05);
  S.dazu('busL', new PlaneGeometry(10.5, 2.5), 1.262, 1.72, 0, Math.PI / 2); S.dazu('busR', new PlaneGeometry(10.5, 2.5), -1.262, 1.72, 0, -Math.PI / 2);
  S.dazu('autoscheibe', rund(2.24, 1.5, 0.2, 0.09, 3), 0, 2.2, 5.45); S.kasten('schwarz', 1.8, 0.34, 0.12, 0, 2.95, 5.5, 0, 0.05); S.kasten('taxischild', 1.3, 0.16, 0.05, 0, 3.04, 5.56, 0, 0);
  S.dazu('autoscheibe', rund(2.0, 0.9, 0.12, 0.05, 2), 0, 2.4, -5.48);
  for (const s of [-1, 1]) { S.kasten('scheinwerfer', 0.44, 0.2, 0.1, s * 0.86, 0.72, 5.5, 0, 0.05); S.kasten('ruecklicht', 0.2, 0.7, 0.08, s * 1.02, 0.75, -5.5, 0, 0.04); S.strebe('schwarz', [s * 1.15, 2.9, 5.4], [s * 1.42, 2.7, 5.85], 0.07, 0.07); S.kasten('schwarz', 0.12, 0.55, 0.26, s * 1.44, 2.2, 5.88, 0, 0.05); }
  S.kasten('rotLack', 2.0, 0.14, 7.6, 0, 3.28, -0.8, 0, 0.05); S.kasten('luefter', 1.7, 0.26, 2.2, 0, 3.32, 2, 0, 0.09); S.kasten('luefter', 1.7, 0.26, 1.7, 0, 3.32, -2.6, 0, 0.09);
  raeder(S, [[-1.1, -3.1], [1.1, -3.1], [-1.1, 2.75], [1.1, 2.75]], 0.48, 0.32);
  for (const z of [4.4, 0]) S.kasten('busInnen', 0.02, 2.05, 1.0, -1.268, 0.42, z, 0, 0);
  S.netze(g); g.userData = { laenge: 11, tueren: [] };
  for (const z of [4.4, 0]) { const T = new Sammler(), t = new Group(); T.kasten('schwarz', 0.05, 2.15, 1.06, 0, 0.38, 0, 0, 0.02); T.kasten('autoscheibe', 0.06, 1.5, 0.8, 0, 0.85, 0, 0, 0.02); T.netze(t); t.position.set(-1.3, 0, z); g.add(t); g.userData.tueren.push({ g: t, art: 'schub', z }); }
  const l = new Mesh(new PlaneGeometry(6, 14).rotateX(-Math.PI / 2).translate(0, 0.09, 11.2), licht); l.renderOrder = 3; g.add(l);
  return g;
}

/* ---------- Ablauf ---------- */
export class Verkehr {
  constructor(szene, leute, kreis) {
    this.leute = leute; this.r = zufall(2412); this.zeit = 0; this.licht = strahl(kreis);
    this.basis = { rein: 0, ab: 0, gegangen: 0 }; this.an = false; this.andrang = 1; this.grenze = null; this.geht = []; this.neu = { rein: 0, ab: 0 }; this.meldungen = []; this.horcher = [];
    this.frei = Array.from({ length: leute.max }, (_, i) => leute.max - 1 - i); this.reihe = []; this.raus = []; this.innen = []; this.beutel = [];
    this.platz = PLATZ.map((p) => ({ ...p, p: null, bis: 0 })); this.sperre = 0; this.gruppe = new Group(); szene.add(this.gruppe);
    this.zubringer = { sued: this.stich(SUED) };
    this.tuersteher = TUER.map(([x, z, d]) => { const p = this.person('tuer'); p.d = p.grund = d; p.g = 1.17; p.k = 0.001; p.weg = new Pfad([[27.2, 26.3 + this.r() * 0.7], [30.9, 26.65], [x, z]], 2); p.s = 0; return p; });
    const mach = (o) => { this.gruppe.add(o.g); o.g.position.z = -400; return o; };
    this.wagen = [];
    this.bus = mach({ art: 'bus', g: bus(this.licht), z: -400, x: 47.4, v: 0, lage: 'weg', ab: 2, halt: 9.9, plaetze: 22 }); this.wagen.push(this.bus);
    this.taxis = [0, 1, 2].map((i) => mach({ art: 'taxi', nr: i, g: pkw('taxi', true, this.licht), z: -400 - i * 30, x: 47.4, v: 0, lage: 'weg', ab: 5 + i * 14, halt: 0 })); this.wagen.push(...this.taxis);
    this.autos = [[50.7, 1, 40, 0], [50.7, 1, -90, 1], [54, -1, 95, 2], [57.4, -1, 10, 1], [54, -1, -70, 0]].map(([x, ri, z, f]) => mach({ art: 'auto', g: pkw('auto' + f, false, this.licht), x, ri, z, v: 10 + this.r() * 2.5, soll: 10.5 + this.r() * 2.5 }));
    // Zweiter Partybus: fährt auf der Gegenspur durch und holt die Nächsten ab
    this.bus2 = mach({ art: 'linie', g: bus(this.licht), x: 57.4, ri: -1, z: 78, v: 9, soll: 9.4, lage: 'weg' });
    this.bus.stiche = [14.3, 9.9].map((z) => this.stich(new Pfad([[44.4, z], [43.1, z], [42.0, z + 0.15], [41.35, z + 0.9]], 2)));
    this.fussgaenger = 3;
  }
  get zubringerAlle() { return [this.zubringer.sued, ...this.bus.stiche, ...this.taxis.map((x) => x.stich).filter(Boolean)]; }
  // Partynacht beginnt. menge = wie viele schon stehen, hart = ohne Übergang (Seite wird mitten in der Nacht geöffnet)
  beginne({ rein = 0, ab = 0, gegangen = 0, menge = 0, hart = false } = {}) {
    for (const l of [this.reihe, this.raus, this.innen, ...this.zubringerAlle.map((s) => s.l)]) { l.forEach((p) => this.weg(p)); l.length = 0; }
    this.geht.forEach((g) => this.weg(g.p)); this.geht = []; for (const q of this.platz) { if (q.p) this.weg(q.p); q.p = null; q.lage = ''; }
    const t = this.zeit; this.basis = { rein, ab, gegangen }; this.neu = { rein: 0, ab: 0 }; this.meldungen = []; this.beutel = []; this.an = true; this.sperre = t; this.fussgaenger = hart ? 3 : 0.5;
    for (const w of this.wagen) { w.lage = 'weg'; w.v = 0; w.ab = t + (w === this.bus ? 2 : 5 + w.nr * 14); if (w.art === 'taxi') w.stich = null; }
    this.bus2.enden = false; this.bus2.lage = ''; this.bus2.z = hart ? 78 : -166; this.bus2.v = 9; if (!this.autos.includes(this.bus2)) this.autos.push(this.bus2);
    for (let i = 0; i < menge; i++) { const p = this.einreihen(HAUPT.lang - i * LUECKE, 0); if (p && !hart) p.ez = t + 1.8 + i * 0.07; }
    if (hart) for (const p of this.tuersteher) { p.s = p.weg.lang; [p.x, p.z] = p.weg.ort(p.s); p.y = BODEN; p.d = p.grund; p.k = 1; p.vx = p.vz = 0; }
  }
  // Schluss: Fahrzeuge fahren ab, wer drinnen oder auf dem Heimweg ist, läuft zu Ende, der Rest verschwindet nacheinander
  schliesse() {
    this.an = false; const t = this.zeit, l = []; for (const a of [this.reihe, ...this.zubringerAlle.map((s) => s.l)]) { l.push(...a); a.length = 0; } for (const q of this.platz) { if (q.p) l.push(q.p); q.p = null; q.lage = ''; }
    l.forEach((p, i) => this.geht.push({ p, ab: t + 0.4 + i * 0.06 })); this.bus2.enden = true;
    for (const w of this.wagen) { w.rest = 0; w.naechster = t; if (w.lage === 'an' && w.z < w.halt - 19) { w.lage = 'fort'; w.z0 = w.z - 30; } }
  }
  person(wer) { const i = this.frei.pop(); if (i === undefined) return null; const p = { i, x: 0, y: -50, z: 0, d: 0, vx: 0, vz: 0, v: 0, ph: this.r() * 6, seite: 1, s: 0, tempo: TEMPO * (0.92 + this.r() * 0.16), arm: 0, armL: 0, w: this.r() }; p.g = this.leute.kleiden(i, wer) * 1.12; this.leute.netz.count = Math.max(this.leute.netz.count, i + 1); return p; }
  weg(p) { this.leute.setzen(p.i, 0, -50, 0, 0, 0.001); this.frei.push(p.i); }
  stich(pfad) { return { pfad, l: [], ziel: HAUPT.naechst(...pfad.p[pfad.p.length - 1]) }; }
  einreihen(s, v = 1, p = this.person()) { if (!p) return null; let k = this.reihe.findIndex((q) => q.s < s); if (k < 0) k = this.reihe.length; const vor = this.reihe[k - 1], nach = this.reihe[k]; p.s = s; p.v = v; p.seite = vor ? -vor.seite : nach ? -nach.seite : 1; this.reihe.splice(k, 0, p); return p; }
  melden(text) { this.meldungen.unshift({ text, zeit: this.zeit }); this.meldungen.length = Math.min(8, this.meldungen.length); for (const h of this.horcher) h(text); }
  get stats() { const n = this.neu, b = this.basis, rein = b.rein + n.rein, ab = b.ab + n.ab; return { drin: rein - b.gegangen, rein, abgewiesen: ab, wartend: this.wartende().length, unterwegs: this.an ? 2 : 0, quote: rein / Math.max(1, rein + ab), seitStart: { ...n, quote: n.rein / Math.max(1, n.rein + n.ab) } }; }

  // Schlange = sichtbare Figuren zwischen den Gurten, auch wer aufgerufen ist und noch darin steht; Kontrolle, Treppe und Gehweg zählen nicht
  aufDemGehweg() { return [...this.reihe.filter((p) => p.s < FUSS), ...this.bus.stiche.flatMap((s) => s.l)].filter((p) => p.z > -12); }
  wartende() { return [...this.reihe.filter((p) => p.s > IM_BAND && (!p.ez || this.zeit > p.ez + 0.15)), ...this.platz.filter((q) => q.p && q.p.x > 34.35).map((q) => q.p)]; }

  // Person an neuen Pfad übergeben, ohne Sprung: Abstand klingt aus
  gleiten(p, x, z) { p.vx = p.x - x; p.vz = p.z - z; }
  stellen(p, x, z, d, dt, v) {
    const k = Math.exp(-dt * 3.2); p.vx *= k; p.vz *= k; const nx = x + p.vx, nz = z + p.vz, w = Math.hypot(nx - p.x, nz - p.z) / dt;
    if (w > 0.25 && w < 6) d = Math.atan2(nx - p.x, nz - p.z); let a = d - p.d; a = Math.atan2(Math.sin(a), Math.cos(a)); p.d += a * Math.min(1, dt * 7);
    const h = hoehe(nx, nz); p.x = nx; p.z = nz; p.y = h; p.ph += Math.min(w, 2.2) * dt * 4.3; p.gang = mix(p.gang || 0, klemme(w / 1.25), Math.min(1, dt * 9));
  }
  schritt(dt) {
    this.zeit += dt; const t = this.zeit, R = this.reihe;
    this.geht = this.geht.filter((g) => { if (t < g.ab + 0.4) return true; this.weg(g.p); return false; });
    // 1. Hauptweg: der Reihe nach, jeder hält Abstand zum Vordermann
    for (let k = 0; k < R.length; k++) {
      const p = R[k], ziel = k ? R[k - 1].s - LUECKE - (R[k - 1].v > 0.8 ? 0.12 : 0) : HAUPT.lang - (this.platz.some((q) => q.p && q.lage === 'hin' && q.p.s < 1.3) ? 0.75 : 0), soll = klemme((ziel - p.s) * 2.4, 0, p.tempo);
      p.v += klemme(soll - p.v, -8 * dt, 3.2 * dt); if (p.s + p.v * dt > ziel) p.v = Math.max(0, (ziel - p.s) / dt); p.s += p.v * dt;
      p.q = mix(p.q ?? 0.3 * p.seite, 0.3 * p.seite, dt * 2); const [x, z, d] = HAUPT.ort(p.s, p.q * (1 - 0.9 * Math.max(0, 1 - Math.abs(p.s - 220) / 4))); this.stellen(p, x, z, d + (p.v < 0.1 ? Math.sin(t * 0.21 + p.w * 40) * 0.65 : 0), dt);
      p.arm = mix(p.arm, p.v < 0.1 && p.w > 0.72 ? 1.05 : 0, dt * 3); // einige schauen aufs Handy
    }
    // 2. Zubringer: aussteigen, zum Gehweg, bei Lücke einfädeln
    const zub = this.zubringerAlle, bereit = this.an && this.tuersteher.every((p) => p.s >= p.weg.lang) && (!this.grenze || this.basis.rein + this.neu.rein + this.platz.filter((q) => q.p).length < this.grenze());
    for (const st of zub) for (let k = 0; k < st.l.length; k++) {
      const p = st.l[k], ende = st.pfad.lang; let ziel = k ? st.l[k - 1].s - 0.8 : ende + 0.5;
      if (!k && p.s > ende - 1.5) { if (!p.los) p.los = R.every((q) => { const d = st.ziel - q.s; return d > 0 ? d > (q.v > 0.3 ? 2.9 : 1.5) : d < -LUECKE * 1.2; }); if (!p.los) ziel = ende - 1.15; else if (p.s > ende - 0.15) { st.l.shift(); p.k = 1; p.los = false; this.einreihen(st.ziel, p.v, p); const [x, z] = HAUPT.ort(p.s, p.q = 0); this.gleiten(p, x, z); k--; continue; } }
      const soll = klemme((ziel - p.s) * 3, 0, p.tempo); p.v += klemme(soll - p.v, -9 * dt, 4 * dt); p.s = Math.min(Math.max(p.s, ziel > p.s ? ziel : p.s), p.s + p.v * dt); const [x, z, d] = st.pfad.ort(p.s); this.stellen(p, x, z, d, dt); p.arm = mix(p.arm, 0, dt * 3);
      // aus dem Taxi: gebückt durch die Tür, dann aufrichten
      if (st.taxi) p.k = mix(0.55, 1, weich((43.3 - x) / 0.7));
      if (st.pfad !== SUED && x > 42.9) p.y += 0.3 * klemme((x - 42.9) / 0.5);
    }
    // 3. Kontrolle an der Tür
    const unterwegs = this.platz.some((q) => q.p && q.lage === 'hin');
    for (const q of this.platz) {
      if (!q.p) { const k = R[0]; if (k && bereit && !unterwegs && t > this.sperre && k.s > HAUPT.lang - 0.12 && k.v < 0.4) { R.shift(); q.p = k; q.lage = 'hin'; q.weg = new Pfad([[k.x, k.z], [33.8, q.z * 0.5 + 13.4], [q.x, q.z]], 2); k.s = 0; this.sperre = t + 0.7; } continue; }
      const p = q.p, tor = this.tuersteher[q.wer];
      if (q.lage === 'hin') { p.s = Math.min(q.weg.lang, p.s + 1.35 * dt); const [x, z, d] = q.weg.ort(p.s); this.stellen(p, x, z, p.s > q.weg.lang - 0.1 ? Math.atan2(tor.x - x, tor.z - z) : d, dt); p.arm = mix(p.arm, 0.0, dt * 4); if (p.s >= q.weg.lang) { q.lage = 'pruefen'; q.bis = t + 1.7 + this.r() * 1.5; } }
      else if (q.lage === 'pruefen') { this.stellen(p, q.x, q.z, Math.atan2(tor.x - q.x, tor.z - q.z), dt); p.arm = mix(p.arm, 1.15, dt * 4); tor.arm = mix(tor.arm, 0.95, dt * 4);
        if (t > q.bis) { if (!this.beutel.length) { this.beutel = Array(20).fill(true); this.beutel[Math.floor(this.r() * 20)] = false; } const ok = this.beutel[this.beutel.length - 1];
          if (ok) { this.beutel.pop(); q.lage = 'frei'; this.innen.push(p); p.weg = new Pfad([[q.x, q.z], [30.9, q.tuer], [29.5, q.tuer], [27, q.tuer]], 2); p.s = 0; this.neu.rein++; tor.wink = t + 1.1; q.p = null; this.melden('rein'); }
          else if (!this.raus.some((a) => a.s < 5) && !this.platz.some((a) => a !== q && a.lage === 'hin' && a.p)) { this.beutel.pop(); this.raus.push(p); p.s = 0; p.seite = 0; p.vor = q.wer ? new Pfad([[q.x, q.z], [33.6, 27.3], [33.65, 25.8], [33.45, 24.6]], 2) : new Pfad([[q.x, q.z], [33.2, 25.3], [33.45, 24.6]], 2); p.sv = 0; this.neu.ab++; tor.halt = t + 1.6; this.sperre = t + 4.2; q.p = null; this.melden('ab'); } } }
    }
    // 4. Hinein: durch die offene Tür in den dunklen Vorraum
    this.innen = this.innen.filter((p) => { p.s += 1.3 * dt; const [x, z, d] = p.weg.ort(p.s); this.stellen(p, x, z, d, dt); p.arm = mix(p.arm, 0, dt * 5); if (p.s >= p.weg.lang) { this.weg(p); return false; } return true; });
    // 5. Freundlich abgewiesen: an der Halle entlang, Nordtreppe hinunter, Gehweg Richtung Brücke
    const s0 = RAUS.naechst(33.45, 24.6);
    this.raus = this.raus.filter((p, k) => { if (p.sv !== null && p.sv < p.vor.lang) { p.sv += 1.2 * dt; const [x, z, d] = p.vor.ort(p.sv); this.stellen(p, x, z, d, dt); if (p.sv >= p.vor.lang) { p.sv = null; p.s = s0; const [a, b] = RAUS.ort(s0); this.gleiten(p, a, b); } }
      else { const vor = this.raus[k - 1]; let v = 1.35; if (vor && vor.sv === null && vor.s - p.s < 1.2 && vor.s > p.s) v = 0.6; p.s += v * dt; const [x, z, d] = RAUS.ort(p.s); this.stellen(p, x, z, d, dt); } p.arm = mix(p.arm, 0, dt * 3); if (p.s >= RAUS.lang - 0.2) { this.weg(p); return false; } return true; });
    // Türsteher
    this.tuersteher.forEach((p, i) => {
      if (!this.an || p.s < p.weg.lang) { if (this.an || p.s > 0) { p.s = klemme(p.s + (this.an ? 1.25 : -1.25) * dt, 0, p.weg.lang); const [x, z, d] = p.weg.ort(p.s); this.stellen(p, x, z, d, dt); p.k = 1; p.arm = mix(p.arm, 0, dt * 5); p.armL = mix(p.armL, 0, dt * 5); } return; }
      p.y = BODEN; p.gang = 0; const an = this.platz[i].p; let d = p.grund; if (an) d = Math.atan2(an.x - p.x, an.z - p.z); let a = d - p.d; p.d += Math.atan2(Math.sin(a), Math.cos(a)) * dt * 3; const wink = p.wink > t, halt = p.halt > t; if (this.platz[i].lage !== 'pruefen' || !an) p.arm = mix(p.arm, wink ? 0.7 : halt ? 1.45 : 0.12, dt * 5); p.armL = mix(p.armL, halt ? 0.5 : wink ? 1.1 : 0.12, dt * 5); });
    this.fahren(dt); this.fussgaenger -= dt;
    const voll = R.length + zub.reduce((s, z) => s + z.l.length, 0);
    if (this.an && this.fussgaenger < 0 && voll < 44 * this.andrang) { this.fussgaenger = 5 + this.r() * 9; const n = 1 + Math.floor(this.r() * 3); if (this.r() < 0.62) { for (let i = 0; i < n; i++) if (R.every((q) => q.s > (i + 1) * 0.9 + 0.5)) this.einreihen((n - i) * 0.9 - 0.8, 1.2); } else { const st = this.zubringer.sued; for (let i = 0; i < n; i++) { const s = (n - i) * 0.9 - 0.8; if (!st.l.length || st.l[st.l.length - 1].s > s + 0.75) { const p = this.person(); if (p) { p.s = s; p.v = 1.2; st.l.push(p); } } } } }
  }
  fahren(dt) {
    const t = this.zeit, alle = [...this.wagen, ...this.autos], voll = this.reihe.length;
    const vorne = (w, x) => { let m = 1e9; for (const o of alle) if (o !== w && (o.ri || 1) === (w.ri || 1) && Math.abs(o.x - x) < 2.75) { const d = (o.z - w.z) * (w.ri || 1); if (d > 0) m = Math.min(m, d - (o.g.userData.laenge + w.g.userData.laenge) / 2 - 1.6); } return m; };
    const fahr = (w, soll, x) => { const d = vorne(w, x), v = Math.min(soll, Math.sqrt(Math.max(0, 2 * 2.6 * d))); w.v += klemme(v - w.v, -6 * dt, 2.2 * dt); w.z += w.v * dt * (w.ri || 1); };
    for (const w of [...this.autos]) { fahr(w, w.soll, w.x); if (w.z * w.ri > 165) if (w.enden) { w.lage = 'weg'; w.z = -400; this.autos.splice(this.autos.indexOf(w), 1); } else w.z = this.autos.some((o) => o !== w && o.x === w.x && (o.z + 165 * w.ri) * w.ri < 24) ? 166 * w.ri : -165 * w.ri; }
    const [f, h] = [-11.6, -18.9];
    for (const w of this.wagen) {
      if (w.lage === 'weg') { w.z = -400; if (!this.an || t < w.ab) continue;
        if (w.art === 'taxi') { const steht = this.taxis.filter((o) => o !== w && o.lage !== 'weg' && o.lage !== 'fort'); if (steht.some((o) => o.halt === h) || steht.length > 1 || voll > 30 * this.andrang) continue; w.halt = steht.length ? h : f; } else if (voll > 26 * this.andrang) continue;
        if (vorne({ g: w.g, z: -165, ri: 1 }, 47.4) < 14) continue; w.lage = 'an'; w.z = -165; w.x = 47.4; w.v = 11; }
      if (w.lage === 'an') { const rest = w.halt - w.z, bremse = Math.sqrt(Math.max(0, 2 * 1.9 * rest)); const lang = w.art === 'bus' ? 19 : 15; fahr(w, Math.min(11.5, bremse + 0.12), w.z > w.halt - lang ? 44.25 : 47.4); w.x = 47.4 - 3.15 * weich((w.z - (w.halt - lang)) / (lang - 3)); if (rest < 0.06) { w.lage = 'halt'; w.v = 0; w.z = w.halt; w.t = t; w.rest = !this.an ? 0 : w.art === 'bus' ? Math.ceil(w.plaetze * this.andrang) : 2 + Math.floor(this.r() * 3); w.naechster = t + 1.1; if (w.art === 'taxi') w.stich = this.stich(new Pfad([[44.0, w.z + 0.1], [43.0, w.z - 0.3], [42.0, w.z + 0.3], [41.35, w.z + 1.1]], 2)), w.stich.taxi = true; if (this.an) this.melden(w.art); } }
      if (w.lage === 'halt') { const st = w.art === 'bus' ? w.stiche : [w.stich];
        if (w.rest > 0 && t > w.naechster) { const s = st[w.rest % st.length]; if (!s.l.length || s.l[s.l.length - 1].s > 1.0) { const p = this.person(); if (p) { p.s = 0; const [x, z, d] = s.pfad.ort(0); p.x = x; p.z = z; p.d = d; s.l.push(p); w.rest--; w.naechster = t + (w.art === 'bus' ? 0.75 : 0.9) + this.r() * 0.4; } } }
        if (w.rest === 0 && st.every((s) => !s.l.length) && t > w.naechster + 1.4) { const vor = this.wagen.some((o) => o !== w && o.lage === 'halt' && o.z > w.z && o.z - w.z < 9); const frei = alle.every((o) => o === w || (o.ri || 1) < 0 || o.x > 49.5 || o.x < 46 || Math.abs(o.z - w.z) > 26 || o.z > w.z + 12); if (!vor && frei) { w.lage = 'fort'; w.z0 = w.z; if (w.art === 'taxi') w.stich = null; } } }
      if (w.lage === 'fort') { fahr(w, 11.5, 47.4); w.x = 44.25 + 3.15 * weich((w.z - w.z0 - 1.5) / (w.art === 'bus' ? 13 : 8)); if (w.z > 172) { w.lage = 'weg'; w.ab = t + (w.art === 'bus' ? 16 : 6 + this.r() * 10); } }
      const auf = w.lage === 'halt' ? weich((t - w.t) / 0.9) * (w.rest === 0 && t > w.naechster + 0.6 ? 1 - weich((t - w.naechster - 0.6) / 0.7) : 1) : 0;
      for (const d of w.g.userData.tueren) if (d.art === 'dreh') d.g.rotation.y = -auf * 1.0; else { d.g.position.z = d.z - auf * 1.02; d.g.position.x = -1.3 - Math.min(1, auf * 5) * 0.05; }
    }
  }
  zeigen() {
    for (const w of [...this.wagen, ...this.autos]) {
      const ri = w.ri || 1, z = w.z, x = w.x + spur(z), da = w.lage !== 'weg'; w.g.visible = da; if (!da) continue; const vx = w.ax === undefined ? 0 : x - w.ax, vz = w.az === undefined ? 0 : z - w.az;
      w.g.position.set(x, buckel(z) + (w.x < 46 ? 0.03 : 0.035), z); if (Math.abs(vz) > 0.0005 && Math.abs(vz) < 3) { w.dreh = Math.atan2(vx, vz); } if (w.lage === 'halt') w.dreh = (w.dreh || 0) * 0.9;
      w.g.rotation.set(0, w.dreh ?? (ri > 0 ? 0 : Math.PI), 0); const st = (buckel(z + ri * 2) - buckel(z - ri * 2)) / 4; w.g.rotateX(-Math.atan(st)); w.ax = x; w.az = z;
    }
    const L = this.leute, t = this.zeit, a = (p, e = 1) => { L.setzen(p.i, p.x, p.y, p.z, p.d, p.g * (p.k ?? 1) * (p.ez ? Math.max(0.001, weich((t - p.ez) / 0.4)) : 1) * e); L.gang(p.i, p.ph, p.gang || 0); L.pose(p.i, 0, p.arm, p.armL); };
    for (const l of [this.reihe, this.raus, this.innen, this.tuersteher, ...this.zubringerAlle.map((s) => s.l)]) l.forEach((p) => a(p)); for (const q of this.platz) if (q.p) a(q.p); for (const g of this.geht) a(g.p, Math.max(0.001, 1 - weich((t - g.ab) / 0.4)));
    L.fertig();
  }
  alleOrte() { const o = []; const a = (p, w) => o.push([p.x, p.z, w, p.k ?? 1]); this.reihe.forEach((p) => a(p, 'reihe')); this.raus.forEach((p) => a(p, 'raus')); this.innen.forEach((p) => a(p, 'innen')); this.tuersteher.forEach((p) => a(p, 'tuer')); for (const q of this.platz) if (q.p) a(q.p, 'platz'); for (const st of [this.zubringer.sued, ...this.bus.stiche, ...this.taxis.map((x) => x.stich).filter(Boolean)]) st.l.forEach((p) => a(p, 'stich')); return o; }
}

/* Absperrung: Pfosten mit roten Gurten */
export function absperrung(ziel) {
  const g = new Group(), S = new Sammler();
  for (const l of [[[36.05, 21.2], [36.05, 23.3], [36.05, 25.4], [36.05, 27.8], [36.05, 30.2]], [[34.35, 20.4], [34.35, 22.4], [34.35, 24.2]], [[34.35, 28.2], [36.05, 28.2]], [[34.35, 20.4], [35.2, 19.0], [36.6, 18.6], [38.4, 18.8]]]) l.forEach(([x, z], i) => {
    S.zyl('stahl', 0.035, 0.98, x, BODEN, z, 10); S.zyl('stahl', 0.17, 0.05, x, BODEN, z, 16); S.zyl('schwarz', 0.05, 0.1, x, BODEN + 0.94, z, 10);
    if (i) { const [a, b] = l[i - 1]; S.strebe('rotLack', [a, BODEN + 0.92, b], [x, BODEN + 0.92, z], 0.025, 0.07); }
  });
  S.netze(g); ziel.add(g); return g;
}

/*
 * Baut die Saunen als 3D-Modell: Schalung Brett für Brett, Glasfront, Bänke, Ofen, Dach.
 * Maße in Metern, Front zeigt nach +z, Boden liegt auf y = 0.
 */
import * as T from '../vendor/three-r188.min.js';
import { FARBEN, HOELZER } from './daten.js?v=6';
import { holztafel, BRETTER } from './holz.js?v=6';
import { grundriss, ofenplatz } from './flaeche.js?v=6';

const TAFEL = 2.1; // Meter Holz auf einer Texturbreite
const V = 1 / BRETTER;

/* ---------- Materialien ---------- */

const materialien = {};
/* fertige Materialien vorab einsetzen, z. B. { espe, innen }; ohne Aufruf bleibt alles wie gehabt */
export function vorgabe(werte) { Object.assign(materialien, werte); }

function alsTextur(quelle, stufen) {
  const t = new T.CanvasTexture(quelle);
  t.colorSpace = T.SRGBColorSpace;
  t.wrapS = t.wrapT = T.RepeatWrapping;
  t.anisotropy = stufen;
  return t;
}

export const tafeln = {};
export function tafelFuer(id) {
  return (tafeln[id] ??= holztafel(HOELZER[id].maserung, { espe: 11, kelo: 23, zeder: 5 }[id] ?? 3));
}

function holz(id) {
  if (!materialien[id]) {
    const h = HOELZER[id];
    const map = h.textur ? new T.TextureLoader().load(h.textur, () => Sauna.neuzeichnen?.()) : alsTextur(tafelFuer(id), 8);
    if (h.textur) { map.colorSpace = T.SRGBColorSpace; map.wrapS = map.wrapT = T.RepeatWrapping; }
    materialien[id] = new T.MeshStandardMaterial({ map, roughness: 0.82, metalness: 0, envMapIntensity: 1.25 });
  }
  return materialien[id];
}

function innenholz() {
  if (!materialien.innen) {
    const map = alsTextur(holztafel({ grund: FARBEN.innenholz, dunkel: '#b98d58', hell: '#ead2a8', streuung: 0.07, ringe: 10, risse: 0, aeste: 0.1 }, 41), 8);
    materialien.innen = new T.MeshStandardMaterial({ map, roughness: 0.7, emissive: '#ff8c2e', emissiveMap: map, emissiveIntensity: 0.45 });
  }
  return materialien.innen;
}

function fest(name, werte) {
  return (materialien[name] ??= new T.MeshStandardMaterial(werte));
}
const metall = () => fest('metall', { color: '#343235', roughness: 0.5, metalness: 0.15, envMapIntensity: 1.3 });
const stahl = () => fest('stahl', { color: '#b9b7b3', roughness: 0.28, metalness: 0.9 });
const schwarz = () => fest('schwarz', { color: '#232123', roughness: 0.8 });
const dachhaut = () => fest('dach', { color: '#4a4a4b', roughness: 0.88 });
const stein = () => fest('stein', { color: '#77736f', roughness: 0.95, flatShading: true });
const steinDunkel = () => fest('steinDunkel', { color: '#575350', roughness: 0.95, flatShading: true });
const fliese = () => fest('fliese', { color: '#5f5a54', roughness: 0.8, emissive: '#ff8f3d', emissiveIntensity: 0.06 });
const strahlerMat = () => fest('strahler', { color: '#2b2626', roughness: 0.6, emissive: '#5a1608', emissiveIntensity: 0.22 });
const glas = () => (materialien.glas ??= new T.MeshStandardMaterial({
  color: '#c9d2d0', roughness: 0.04, metalness: 0, transparent: true, opacity: 0.2, depthWrite: false, side: T.DoubleSide, envMapIntensity: 2.2,
}));
const leuchte = () => (materialien.leuchte ??= new T.MeshBasicMaterial({ color: '#fff1dc' }));
/* weicher Lichtschein der Leuchtleisten auf dem Holz */
function schein() {
  if (!materialien.schein) {
    const c = document.createElement('canvas');
    c.width = 4; c.height = 128;
    const x = c.getContext('2d'), v = x.createLinearGradient(0, 0, 0, 128);
    v.addColorStop(0, '#000'); v.addColorStop(0.3, '#1f0c03'); v.addColorStop(0.5, '#5e2c0c'); v.addColorStop(0.7, '#1f0c03'); v.addColorStop(1, '#000');
    x.fillStyle = v; x.fillRect(0, 0, 4, 128);
    materialien.schein = new T.MeshBasicMaterial({ map: alsTextur(c, 1), blending: T.AdditiveBlending, transparent: true, depthWrite: false });
  }
  return materialien.schein;
}
function feuer() {
  if (!materialien.feuer) {
    const c = document.createElement('canvas');
    c.width = c.height = 96;
    const x = c.getContext('2d');
    x.fillStyle = '#1b0a04'; x.fillRect(0, 0, 96, 96);
    x.globalCompositeOperation = 'lighter';
    [[30, 74, 24, 46], [50, 76, 26, 66], [68, 76, 22, 40], [42, 82, 16, 34], [60, 84, 14, 30]].forEach(([mx, my, b, h]) => {
      const g = x.createRadialGradient(mx, my, 2, mx, my - h * 0.3, h * 0.75);
      g.addColorStop(0, 'rgba(255,214,120,.9)'); g.addColorStop(0.35, 'rgba(255,128,30,.65)'); g.addColorStop(1, 'rgba(160,30,0,0)');
      x.fillStyle = g;
      x.beginPath(); x.moveTo(mx - b / 2, my + 10); x.quadraticCurveTo(mx - b / 2, my - h * 0.4, mx + 2, my - h); x.quadraticCurveTo(mx + b / 2, my - h * 0.35, mx + b / 2, my + 10); x.fill();
    });
    materialien.feuer = new T.MeshBasicMaterial({ map: alsTextur(c, 1) });
  }
  return materialien.feuer;
}

/* ---------- Bauteile ---------- */

let brettNr = 0;

/* Brett: Länge entlang x, Breite entlang y, Dicke entlang z. Jedes Brett bekommt einen eigenen Ausschnitt der Tafel. */
function brettGeometrie(l, b, d) {
  const g = new T.BoxGeometry(l, b, d);
  const uv = g.attributes.uv;
  const zeile = (brettNr * 5 + 3) % BRETTER, versatz = (brettNr * 0.37) % 1;
  brettNr++;
  for (let i = 0; i < uv.count; i++) {
    const stirn = i < 8;
    uv.setXY(i, versatz + uv.getX(i) * (stirn ? d / TAFEL : l / TAFEL), (zeile + 0.06 + uv.getY(i) * 0.88) * V);
  }
  return g;
}

function netz(geo, mat, x = 0, y = 0, z = 0, schatten = true) {
  const m = new T.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.castShadow = schatten;
  m.receiveShadow = true;
  return m;
}
const kasten = (b, h, t, mat, x, y, z, s) => netz(new T.BoxGeometry(b, h, t), mat, x, y, z, s);

function rundkasten(b, h, t, r, mat) {
  const f = new T.Shape(), x = b / 2, z = t / 2;
  f.moveTo(-x + r, -z); f.lineTo(x - r, -z); f.quadraticCurveTo(x, -z, x, -z + r); f.lineTo(x, z - r);
  f.quadraticCurveTo(x, z, x - r, z); f.lineTo(-x + r, z); f.quadraticCurveTo(-x, z, -x, z - r); f.lineTo(-x, -z + r); f.quadraticCurveTo(-x, -z, -x + r, -z);
  const g = new T.ExtrudeGeometry(f, { depth: h - 0.016, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.008, bevelSegments: 2, curveSegments: 5 });
  g.rotateX(-Math.PI / 2);
  g.translate(0, 0.008, 0);
  return netz(g, mat);
}

function steine(anzahl, b, t, y, frei = 0) {
  const g = new T.Group();
  for (let i = 0; i < anzahl; i++) {
    const w = i * 2.399, rad = Math.sqrt((i + 0.5) / anzahl);
    const x = Math.cos(w) * rad * b * 0.46, z = Math.sin(w) * rad * t * 0.46;
    if (Math.hypot(x, z) < frei) continue;
    const s = 0.036 + ((i * 7) % 5) * 0.006;
    const m = netz(new T.DodecahedronGeometry(s, 0), i % 3 ? stein() : steinDunkel(), x, y + (1 - rad) * 0.05 + ((i * 3) % 4) * 0.008, z);
    m.rotation.set(i, i * 2, i * 3);
    m.scale.set(1.15, 0.8, 1);
    g.add(m);
  }
  return g;
}

/* viele Steine in einem Netz, liste = [x, y, z, Halbmesser] */
function steinhaufen(liste, mat) {
  const aus = liste.flatMap(([x, y, z, r], i) => {
    const s = new T.DodecahedronGeometry(r, 0).rotateX(i).rotateY(i * 2).rotateZ(i * 3).scale(1.12, 0.86, 1).translate(x, y, z);
    return [...s.attributes.position.array];
  });
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(aus, 3));
  g.computeVertexNormals();
  g.name = 'steine';
  return netz(g, mat);
}

/* Schmaler Standofen der KUBUS, 32 × 32 × 93 cm, Steine bis 4 cm über den Rand gehäuft */
function standofen() {
  const g = new T.Group(), k = rundkasten(0.304, 0.81, 0.304, 0.03, metall()), liste = [];
  k.position.y = 0.05;
  g.add(k, kasten(0.26, 0.05, 0.26, schwarz(), 0, 0.025, 0));
  for (let i = 0; i < 9; i++) g.add(kasten(0.22, 0.006, 0.004, schwarz(), 0, 0.16 + i * 0.045, 0.16, false));
  g.add(kasten(0.3, 0.02, 0.3, schwarz(), 0, 0.862, 0));
  for (const s of [-1, 1]) g.add(kasten(0.02, 0.07, 0.32, schwarz(), s * 0.15, 0.895, 0), kasten(0.28, 0.07, 0.02, schwarz(), 0, 0.895, s * 0.15));
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) liste.push([-0.098 + i * 0.065, 0.898 + ((i * 3 + j) % 3) * 0.006, -0.098 + j * 0.065, 0.037]);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) liste.push([-0.066 + i * 0.066, 0.934, -0.066 + j * 0.066, 0.034]);
  g.add(steinhaufen(liste, stein()));
  return g;
}

export function baueOfen(art, { rohr = 0 } = {}) {
  if (art === 'schmal') return standofen();
  const g = new T.Group();
  if (art === 'elektro' || art === 'verdampfer') {
    g.add(rundkasten(0.424, 0.62, 0.364, 0.05, metall()));
    g.children[0].position.y = 0.05;
    g.add(kasten(0.36, 0.05, 0.3, schwarz(), 0, 0.025, 0));
    for (let i = 0; i < 9; i++) g.add(kasten(0.3, 0.006, 0.004, schwarz(), 0, 0.16 + i * 0.045, 0.19, false));
    if (art === 'elektro') {
      g.add(kasten(0.38, 0.02, 0.32, schwarz(), 0, 0.665, 0));
      g.add(steine(34, 0.38, 0.32, 0.69));
    } else {
      // Bio-Ofen: Steine links, rechts daneben der Wassertank mit Schale
      const liste = [];
      for (let i = 0; i < 4; i++) for (let j = 0; j < 5; j++) liste.push([-0.166 + i * 0.062 + (j % 2) * 0.008, 0.694 + ((i * 3 + j) % 3) * 0.009, -0.132 + j * 0.066, 0.036 + ((i + j * 3) % 3) * 0.003]);
      for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) liste.push([-0.135 + i * 0.066, 0.733, -0.085 + j * 0.085, 0.032]);
      g.add(steinhaufen(liste, stein()));
      for (const [m, ...q] of [[schwarz(), 0.38, 0.02, 0.32, 0, 0.665, 0], [stahl(), 0.13, 0.036, 0.33, 0.128, 0.684, 0]]) g.add(kasten(...q.slice(0, 3), m, ...q.slice(3)));
      g.add(netz(new T.CylinderGeometry(0.055, 0.045, 0.036, 24), stahl(), 0.128, 0.72, 0.03));
      g.add(netz(new T.CylinderGeometry(0.047, 0.047, 0.004, 24), fest('wasser', { color: '#5d6b6b', roughness: 0.1 }), 0.128, 0.738, 0.03, false));
      for (const m of g.children.slice(-5)) m.userData.aufsatz = true;
    }
  }
  if (art === 'holz') {
    const k = rundkasten(0.424, 0.7, 0.424, 0.06, metall());
    k.position.y = 0.1;
    g.add(k);
    for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) g.add(kasten(0.035, 0.12, 0.035, schwarz(), x * 0.16, 0.06, z * 0.16));
    g.add(kasten(0.3, 0.32, 0.02, schwarz(), 0, 0.42, 0.226));
    g.add(kasten(0.23, 0.24, 0.006, feuer(), 0, 0.42, 0.239, false));
    g.add(kasten(0.02, 0.12, 0.03, stahl(), 0.165, 0.42, 0.25));
    g.add(kasten(0.3, 0.05, 0.02, schwarz(), 0, 0.2, 0.226));
    g.add(steine(30, 0.4, 0.4, 0.82, 0.09));
    const l = rohr || 0.72;
    g.add(netz(new T.CylinderGeometry(0.07, 0.07, l, 28), metall(), 0, 0.78 + l / 2, 0));
    g.add(netz(new T.CylinderGeometry(0.078, 0.078, 0.03, 28), schwarz(), 0, 1.06, 0));
  }
  if (art === 'infrarot') {
    g.add(kasten(0.3, 0.92, 0.035, metall(), 0, 0.46, 0));
    g.add(kasten(0.25, 0.86, 0.012, strahlerMat(), 0, 0.46, 0.02));
    for (let i = 0; i < 17; i++) g.add(kasten(0.25, 0.006, 0.008, schwarz(), 0, 0.07 + i * 0.049, 0.03, false));
  }
  return g;
}

/* ---------- Sauna ---------- */

export class Sauna {
  static neuzeichnen = null;

  constructor() {
    this.gruppe = new T.Group();
    this.aussen = [];
    this.wellen = null;
  }

  baue({ modell, groesse: g, holz: holzId, ofen }) {
    this.gruppe.traverse((o) => o.geometry?.dispose());
    this.gruppe.clear();
    this.aussen = [];
    this.wellen = null;
    brettNr = 0;
    this.holzId = holzId;
    this.mat = holz(holzId);
    this.masse = g;
    this.modell = modell;
    this.ofenGruppe = null;
    const { b, t, h } = g;
    const sockel = 0.06, decke = modell === 'garten' ? 0.16 : 0.1;
    this.y0 = sockel;
    this.wh = h - sockel - decke;

    if (modell === 'eck') this.#eck(b, t, h, decke);
    else {
      this.gruppe.add(kasten(b - 0.04, sockel, t - 0.04, schwarz(), 0, sockel / 2, 0));
      this.#boden(b, t);
      ({ kubus: () => this.#kubus(b, t), panorama: () => this.#panorama(b, t), bio: () => this.#bio(b, t), infrarot: () => this.#kabine(b, t), garten: () => this.#garten(b, t) })[modell]();
      if (modell === 'garten') this.#flachdach(b, t, h, decke);
      else this.#deckel(b, t, h, decke);
    }
    this.#baenke(b, t);
    this.#heizung(ofen, b, t, h);
    this.aussen.forEach((m) => { m.userData.ruhe = m.position.clone(); });
  }

  /* Holzwechsel läuft als Welle von links nach rechts über die Schalung */
  setzeHolz(id, animiert) {
    if (id === this.holzId) return;
    this.holzId = id;
    const neu = holz(id);
    if (!animiert) {
      this.aussen.forEach((m) => { m.material = neu; });
      this.wellen = null;
      return;
    }
    const p = new T.Vector3();
    this.gruppe.updateMatrixWorld(true);
    const inv = this.gruppe.matrixWorld.clone().invert();
    const orte = this.aussen.map((m) => { m.getWorldPosition(p).applyMatrix4(inv); return p.x * 0.8 + p.y * 0.35 + p.z * 0.25; });
    const min = Math.min(...orte), spanne = Math.max(...orte) - min || 1;
    this.wellen = { neu, start: performance.now(), phasen: orte.map((o) => ((o - min) / spanne) * 520) };
  }

  /* true, solange sich etwas bewegt */
  takt(jetzt) {
    let laeuft = false;
    if (this.wellen) {
      const { neu, start, phasen } = this.wellen;
      this.aussen.forEach((m, i) => {
        const t = (jetzt - start - phasen[i]) / 260;
        const r = m.userData.ruhe;
        if (t < 0) { laeuft = true; return; }
        if (t >= 0.45) m.material = neu;
        const ab = t < 1 ? Math.sin(Math.PI * t) * 0.07 : 0;
        m.position.set(r.x, r.y, r.z).addScaledVector(m.userData.weg, ab);
        if (t < 1) laeuft = true;
      });
      if (!laeuft) this.wellen = null;
    }
    if (this.ofenStart) {
      const t = Math.min(1, (jetzt - this.ofenStart) / 420);
      this.ofenGruppe?.scale.setScalar(Math.max(0.001, 1 - (1 - t) ** 3));
      if (t < 1) laeuft = true; else this.ofenStart = 0;
    }
    return laeuft;
  }

  #brett(eltern, l, b, d, x, y, z, senkrecht, weg = new T.Vector3(0, 0, 1)) {
    const m = netz(brettGeometrie(l, b, d), this.mat, x, y, z);
    if (senkrecht) m.rotation.z = Math.PI / 2;
    m.userData.weg = weg;
    this.aussen.push(m);
    eltern.add(m);
    return m;
  }

  /* Wandstück von x0 bis x1 in einer Ebene; innen Futter, außen Schalung */
  #wand(eltern, x0, x1, { senkrecht = false, y0 = this.y0, y1 = this.y0 + this.wh, futter = true } = {}) {
    const l = x1 - x0, h = y1 - y0, mx = (x0 + x1) / 2, fuge = 0.007;
    eltern.add(kasten(l, h, 0.05, schwarz(), mx, y0 + h / 2, -0.045));
    if (futter) {
      const g = new T.PlaneGeometry(l, h);
      const uv = g.attributes.uv;
      for (let i = 0; i < uv.count; i++) uv.setXY(i, 0.13 + (uv.getX(i) * l) / TAFEL, (uv.getY(i) * h) / 0.96);
      const m = netz(g, innenholz(), mx, y0 + h / 2, -0.072, false);
      m.rotation.y = Math.PI;
      eltern.add(m);
    }
    const quer = senkrecht ? l : h;
    const n = Math.max(1, Math.round(quer / 0.13)), bb = quer / n;
    for (let i = 0; i < n; i++) {
      const p = (i + 0.5) * bb;
      if (senkrecht) this.#brett(eltern, h, bb - fuge, 0.022, x0 + p, y0 + h / 2, -0.009 - (i % 2) * 0.004, true);
      else this.#brett(eltern, l, bb - fuge, 0.022, mx, y0 + p, -0.009, false);
    }
  }

  /* Hilfsebene: x läuft von links nach rechts, wenn man von außen auf die Seite schaut */
  #seite(name, b, t) {
    const g = new T.Group();
    if (name === 'vorn') g.position.z = t / 2;
    if (name === 'hinten') { g.position.z = -t / 2; g.rotation.y = Math.PI; }
    if (name === 'rechts') { g.position.x = b / 2; g.rotation.y = Math.PI / 2; }
    if (name === 'links') { g.position.x = -b / 2; g.rotation.y = -Math.PI / 2; }
    this.gruppe.add(g);
    return g;
  }

  #boden(b, t) {
    const m = netz(new T.PlaneGeometry(b - 0.1, t - 0.1), fliese(), 0, this.y0 + 0.004, 0, false);
    m.rotation.x = -Math.PI / 2;
    this.gruppe.add(m);
  }

  #scheibe(eltern, x0, x1, { tuer = false, griff = 1, offen = 0, y0 = this.y0, y1 = this.y0 + this.wh } = {}) {
    const l = x1 - x0, h = y1 - y0, g = new T.Group();
    g.position.set(griff > 0 ? x0 : x1, y0 + h / 2, -0.03);
    const mx = griff > 0 ? l / 2 : -l / 2;
    g.add(kasten(l - 0.012, h - 0.012, 0.01, glas(), mx, 0, 0, false));
    if (tuer) {
      const gx = mx + griff * (l / 2 - 0.07);
      g.add(netz(new T.CylinderGeometry(0.012, 0.012, 0.8, 12), stahl(), gx, 0.02, 0.05));
      g.add(kasten(0.02, 0.02, 0.05, stahl(), gx, 0.34, 0.025, false), kasten(0.02, 0.02, 0.05, stahl(), gx, -0.3, 0.025, false));
      for (const y of [-h * 0.36, h * 0.36]) g.add(kasten(0.05, 0.07, 0.03, metall(), mx - griff * (l / 2 - 0.02), y, 0));
      g.rotation.y = -griff * offen;
    }
    eltern.add(g);
  }

  #pfosten(eltern, x, d = 0.022, y0 = this.y0, y1 = this.y0 + this.wh) {
    eltern.add(kasten(d, y1 - y0, 0.05, metall(), x, (y0 + y1) / 2, -0.03));
  }
  #riegel(eltern, x0, x1, y, d = 0.03) {
    eltern.add(kasten(x1 - x0, d, 0.05, metall(), (x0 + x1) / 2, y, -0.03));
  }

  #kubus(b, t) {
    const v = this.#seite('vorn', b, t), x = b / 2, oben = this.y0 + this.wh;
    this.#wand(v, -x, -x + 0.2, { senkrecht: true });
    this.#wand(v, x - 0.2, x, { senkrecht: true });
    this.#wand(v, -x + 0.2, x - 0.2, { y0: oben - 0.14 });
    this.#scheibe(v, -x + 0.2, x - 0.86, { y1: oben - 0.14 });
    this.#scheibe(v, x - 0.86, x - 0.2, { tuer: true, griff: -1, y1: oben - 0.14 });
    this.#pfosten(v, x - 0.86, 0.014, this.y0, oben - 0.14);
    for (const s of ['links', 'rechts']) this.#wand(this.#seite(s, b, t), -t / 2, t / 2);
    this.#wand(this.#seite('hinten', b, t), -x, x);
  }

  #panorama(b, t) {
    const v = this.#seite('vorn', b, t), l = this.#seite('links', b, t), x = b / 2, z = t / 2, oben = this.y0 + this.wh;
    const teile = [-x, -x + (b - 0.7) / 2, x - 0.7, x];
    this.#scheibe(v, teile[0], teile[1]); this.#scheibe(v, teile[1], teile[2]);
    this.#scheibe(v, teile[2], teile[3] - 0.03, { tuer: true, griff: -1 });
    teile.slice(1, 3).forEach((p) => this.#pfosten(v, p, 0.012));
    this.#pfosten(v, x - 0.015, 0.03); this.#pfosten(v, -x + 0.02, 0.028);
    this.#riegel(v, -x, x, oben - 0.014); this.#riegel(v, -x, x, this.y0 + 0.012, 0.024);
    this.#scheibe(l, -z, 0); this.#scheibe(l, 0, z);
    this.#pfosten(l, 0, 0.012); this.#pfosten(l, -z + 0.015, 0.03);
    this.#riegel(l, -z, z, oben - 0.014); this.#riegel(l, -z, z, this.y0 + 0.012, 0.024);
    this.#wand(this.#seite('rechts', b, t), -z, z);
    this.#wand(this.#seite('hinten', b, t), -x, x);
  }

  #bio(b, t) {
    const v = this.#seite('vorn', b, t), x = b / 2, oben = this.y0 + this.wh, tb = 0.7;
    this.#scheibe(v, -x + 0.05, -tb / 2); this.#scheibe(v, tb / 2, x - 0.05);
    this.#scheibe(v, -tb / 2, tb / 2, { tuer: true, griff: 1 });
    [-tb / 2, tb / 2].forEach((p) => this.#pfosten(v, p, 0.02));
    [-x + 0.03, x - 0.03].forEach((p) => this.#pfosten(v, p, 0.06));
    this.#riegel(v, -x, x, oben - 0.025, 0.05); this.#riegel(v, -x, x, this.y0 + 0.015);
    for (const s of ['links', 'rechts']) this.#wand(this.#seite(s, b, t), -t / 2, t / 2, { senkrecht: true });
    this.#wand(this.#seite('hinten', b, t), -x, x, { senkrecht: true });
  }

  #kabine(b, t) {
    const v = this.#seite('vorn', b, t), x = b / 2, oben = this.y0 + this.wh;
    this.#wand(v, -x, -x + 0.12, { senkrecht: true }); this.#wand(v, x - 0.12, x, { senkrecht: true });
    this.#wand(v, -x + 0.12, x - 0.12, { y0: oben - 0.12 });
    this.#scheibe(v, -x + 0.12, 0.04, { tuer: true, griff: 1, offen: 0.42, y1: oben - 0.12 });
    this.#scheibe(v, 0.04, x - 0.12, { y1: oben - 0.12 });
    this.#pfosten(v, 0.04, 0.02, this.y0, oben - 0.12);
    for (const s of ['links', 'rechts']) this.#wand(this.#seite(s, b, t), -t / 2, t / 2);
    this.#wand(this.#seite('hinten', b, t), -x, x);
  }

  #garten(b, t) {
    const v = this.#seite('vorn', b, t), x = b / 2, z = t / 2, oben = this.y0 + this.wh;
    const li = b > 2.5 ? 0.62 : 0.26, re = b > 2.5 ? 0.4 : 0.26, a = -x + li, e = x - re;
    this.#wand(v, -x, a, { senkrecht: true }); this.#wand(v, e, x, { senkrecht: true });
    this.#wand(v, a, e, { senkrecht: true, y0: oben - 0.2 });
    const y1 = oben - 0.2, tuer = e - 0.78;
    if (b > 2.5) { const m = (a + tuer) / 2; this.#scheibe(v, a, m, { y1 }); this.#scheibe(v, m, tuer, { y1 }); this.#pfosten(v, m, 0.04, this.y0, y1); }
    else this.#scheibe(v, a, tuer, { y1 });
    this.#scheibe(v, tuer, e, { tuer: true, griff: -1, y1 });
    [a + 0.02, tuer, e - 0.02].forEach((p) => this.#pfosten(v, p, 0.045, this.y0, y1));
    this.#riegel(v, a, e, y1 - 0.02, 0.045); this.#riegel(v, a, e, this.y0 + 0.02, 0.045);
    const r = this.#seite('rechts', b, t), fb = 0.52;
    this.#wand(r, -z, -fb / 2, { senkrecht: true }); this.#wand(r, fb / 2, z, { senkrecht: true });
    this.#wand(r, -fb / 2, fb / 2, { senkrecht: true, y1: this.y0 + 1.02 }); this.#wand(r, -fb / 2, fb / 2, { senkrecht: true, y0: oben - 0.2 });
    this.#scheibe(r, -fb / 2, fb / 2, { y0: this.y0 + 1.02, y1: oben - 0.2 });
    [-fb / 2 + 0.018, fb / 2 - 0.018].forEach((p) => this.#pfosten(r, p, 0.036, this.y0 + 1.02, oben - 0.2));
    this.#riegel(r, -fb / 2, fb / 2, this.y0 + 1.035); this.#riegel(r, -fb / 2, fb / 2, oben - 0.215);
    this.#wand(this.#seite('links', b, t), -z, z, { senkrecht: true });
    this.#wand(this.#seite('hinten', b, t), -x, x, { senkrecht: true });
  }

  /* Innensauna: Deckel aus Außenholz */
  #deckel(b, t, h, d) {
    const n = Math.round(t / 0.16), bb = t / n;
    this.gruppe.add(kasten(b - 0.03, d - 0.03, t - 0.03, schwarz(), 0, h - d / 2 - 0.012, 0));
    for (let i = 0; i < n; i++) {
      const m = this.#brett(this.gruppe, b + 0.02, bb - 0.006, 0.024, 0, h - 0.012, -t / 2 + (i + 0.5) * bb, false, new T.Vector3(0, 1, 0));
      m.rotation.x = -Math.PI / 2;
    }
    const blende = (l, x, z, dreh) => {
      const g = new T.Group();
      g.position.set(x, h - d / 2 - 0.012, z); g.rotation.y = dreh;
      this.#brett(g, l, d - 0.024, 0.022, 0, 0, 0, false);
      this.gruppe.add(g);
    };
    blende(b + 0.02, 0, t / 2, 0); blende(b + 0.02, 0, -t / 2, Math.PI);
    blende(t, b / 2, 0, Math.PI / 2); blende(t, -b / 2, 0, -Math.PI / 2);
    this.#unterseite(b, t, h - d - 0.004);
  }

  #unterseite(b, t, y) {
    const m = netz(new T.PlaneGeometry(b - 0.1, t - 0.1), innenholz(), 0, y, 0, false);
    m.rotation.x = Math.PI / 2;
    this.gruppe.add(m);
  }

  /* Gartensauna: Flachdach mit Attika und Stehfalzen */
  #flachdach(b, t, h, d) {
    const u = 0.07, bb = b + 2 * u, tt = t + 2 * u;
    this.gruppe.add(kasten(bb - 0.05, d - 0.05, tt - 0.05, dachhaut(), 0, h - d / 2 - 0.025, 0));
    const n = Math.round(bb / 0.3);
    for (let i = 1; i < n; i++) this.gruppe.add(kasten(0.014, 0.02, tt - 0.1, dachhaut(), -bb / 2 + (i * bb) / n, h - 0.042, 0));
    for (const s of [-1, 1]) {
      this.gruppe.add(kasten(bb, d, 0.045, metall(), 0, h - d / 2, s * (tt / 2 - 0.022)));
      this.gruppe.add(kasten(0.045, d, tt, metall(), s * (bb / 2 - 0.022), h - d / 2, 0));
    }
    this.#unterseite(b, t, h - d - 0.004);
  }

  #eck(b, t, h, d) {
    const riss = grundriss('eck', this.masse), s = b * 0.46, x = b / 2, z = t / 2;
    const platte = (rand, dicke, mat, y) => {
      const f = new T.Shape();
      riss.forEach(([px, pz], i) => { const k = 1 - rand / x; i ? f.lineTo(px * k, -pz * k) : f.moveTo(px * k, -pz * k); });
      const g = new T.ExtrudeGeometry(f, { depth: dicke, bevelEnabled: false });
      g.rotateX(-Math.PI / 2);
      return netz(g, mat, 0, y, 0);
    };
    this.gruppe.add(platte(0.02, this.y0, schwarz(), 0), platte(0.06, 0.004, fliese(), this.y0), platte(0.05, 0.004, innenholz(), h - d - 0.006));
    this.gruppe.add(platte(0.012, d - 0.03, schwarz(), h - d));
    const n = Math.round(t / 0.16), bb = t / n;
    for (let i = 0; i < n; i++) {
      const m0 = -z + (i + 0.5) * bb, ueber = Math.max(0, m0 + bb / 2 - (z - s));
      const m = this.#brett(this.gruppe, b, bb - 0.006, 0.024, 0, h - 0.012, m0, false, new T.Vector3(0, 1, 0));
      m.rotation.x = -Math.PI / 2;
      const p = m.geometry.attributes.position; // Brettende an die Schräge anschneiden
      for (let k = 0; k < p.count; k++) if (p.getX(k) > 0) p.setX(k, x - (p.getY(k) < 0 ? ueber : Math.max(0, ueber - bb)));
    }
    const blende = (l, px, pz, dreh) => {
      const g = new T.Group();
      g.position.set(px, h - d / 2 - 0.012, pz); g.rotation.y = dreh;
      this.#brett(g, l, d - 0.024, 0.022, 0, 0, 0, false);
      this.gruppe.add(g);
    };
    const diag = Math.hypot(s, s);
    blende(b, 0, -z, Math.PI); blende(t, -x, 0, -Math.PI / 2);
    blende(b - s, -s / 2, z, 0); blende(t - s, x, -s / 2, Math.PI / 2); blende(diag, x - s / 2, z - s / 2, Math.PI / 4);
    this.#wand(this.#seite('hinten', b, t), -x, x); this.#wand(this.#seite('links', b, t), -z, z);
    this.#wand(this.#seite('vorn', b, t), -x, x - s); this.#wand(this.#seite('rechts', b, t), -z + s, z);
    const f = new T.Group();
    f.position.set(x - s / 2, 0, z - s / 2); f.rotation.y = Math.PI / 4;
    this.gruppe.add(f);
    const oben = this.y0 + this.wh, dx = diag / 2, tx = 0.34;
    this.#scheibe(f, -dx + 0.03, -tx); this.#scheibe(f, tx, dx - 0.03); this.#scheibe(f, -tx, tx, { tuer: true, griff: 1 });
    [-dx + 0.02, -tx, tx, dx - 0.02].forEach((p) => this.#pfosten(f, p, 0.028));
    this.#riegel(f, -dx, dx, oben - 0.02, 0.04); this.#riegel(f, -dx, dx, this.y0 + 0.015);
  }

  #baenke(b, t) {
    const l = b - 0.17, hinten = -t / 2 + 0.085;
    const bank = (y, z0, tiefe, laenge = l, x = 0) => {
      const n = Math.round(tiefe / 0.1), bb = tiefe / n;
      for (let i = 0; i < n; i++) {
        const m = netz(brettGeometrie(laenge, bb - 0.014, 0.028), innenholz(), x, y, z0 + (i + 0.5) * bb);
        m.rotation.x = -Math.PI / 2;
        this.gruppe.add(m);
      }
      this.gruppe.add(netz(brettGeometrie(laenge, 0.07, 0.024), innenholz(), x, y - 0.045, z0 + tiefe - 0.02));
    };
    if (this.modell === 'infrarot') {
      bank(this.y0 + 0.44, hinten, 0.5);
      return;
    }
    bank(this.y0 + 0.9, hinten, 0.58);
    bank(this.y0 + 0.46, hinten + 0.5, 0.46);
    if (this.modell === 'kubus') bank(this.y0 + 0.46, hinten + 0.96, 0.4, 0.46, -b / 2 + 0.31);
    // Rückenlehne und Lichtleisten
    for (const y of [1.18, 1.3]) this.gruppe.add(netz(brettGeometrie(l, 0.08, 0.02), innenholz(), 0, this.y0 + y, hinten + 0.05));
    this.gruppe.add(netz(new T.PlaneGeometry(l, 1.1), schein(), 0, this.y0 + 1.42, hinten + 0.012, false));
    this.gruppe.add(netz(new T.PlaneGeometry(l, 0.6), schein(), 0, this.y0 + 0.74, hinten + 0.4, false));
    this.gruppe.add(kasten(l - 0.1, 0.012, 0.012, leuchte(), 0, this.y0 + 1.37, hinten + 0.03, false));
    this.gruppe.add(kasten(l - 0.1, 0.012, 0.012, leuchte(), 0, this.y0 + 0.83, hinten + 0.52, false));
  }

  #heizung(ofen, b, t, h) {
    const g = new T.Group();
    this.ofenGruppe = g;
    this.gruppe.add(g);
    if (ofen === 'infrarot') {
      const hinten = -t / 2 + 0.1, y = this.y0 + (this.modell === 'infrarot' ? 0.62 : 0.98);
      const n = this.modell === 'infrarot' ? 3 : 4, abst = (b - 0.24) / n;
      for (let i = 0; i < n; i++) {
        const p = baueOfen('infrarot');
        p.position.set(-b / 2 + 0.12 + (i + 0.5) * abst, y, hinten);
        g.add(p);
      }
      if (n === 4) for (const z of [-t / 2 + 0.42, -t / 2 + 0.85]) {
        const p = baueOfen('infrarot'), s = this.modell === 'panorama' || this.modell === 'garten' ? 1 : -1;
        p.position.set(s * (b / 2 - 0.1), y, z);
        p.rotation.y = -s * Math.PI / 2;
        g.add(p);
      }
      return;
    }
    const art = { bio: 'verdampfer', kubus: 'schmal' }[this.modell] ?? ofen, platz = ofenplatz(this.modell, this.masse, ofen);
    const o = baueOfen(art, { rohr: h + 0.55 - 0.78 - this.y0 });
    if (ofen === 'holz') o.rotation.y = Math.PI / 2; // Feuertür zeigt in den Raum, vorn steht die Wand
    g.position.set(platz.x, this.y0 + 0.004, platz.z);
    g.add(o);
    // Schutzgitter; die Maße kommen aus ofenplatz(), auch für die beiden anderen 3D-Seiten
    const latte = this.modell === 'kubus' ? holz('espe') : innenholz();
    const teile = [...platz.latten.map((q) => [...q, latte]), ...platz.pfosten.map((q) => [...q, this.modell === 'kubus' ? schwarz() : latte])];
    for (const [x, y, z, sx, sy, sz, mat] of teile) {
      const quer = sz > sx, m = netz(sy > 0.1 ? new T.BoxGeometry(sx, sy, sz) : brettGeometrie(quer ? sz : sx, sy, quer ? sx : sz), mat, x, y - 0.004, z);
      if (quer && sy < 0.1) m.rotation.y = Math.PI / 2;
      m.userData.gitter = true;
      g.add(m);
    }
    if (ofen === 'holz') {
      g.add(netz(new T.CylinderGeometry(0.1, 0.13, 0.08, 28), stahl(), 0, h - this.y0 + 0.02, 0));
      g.add(netz(new T.CylinderGeometry(0.02, 0.12, 0.05, 28), stahl(), 0, h + 0.6 - this.y0, 0));
      g.add(netz(new T.CylinderGeometry(0.085, 0.085, 0.4, 28), stahl(), 0, h + 0.28 - this.y0, 0));
    }
  }
}

/* Umgebung für Spiegelungen in Glas und Metall: heller Himmel, Horizont, Boden */
export function umgebung(renderer) {
  const s = new T.Scene();
  const g = new T.SphereGeometry(10, 24, 12);
  const f = [], p = g.attributes.position, c = new T.Color();
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i) / 10;
    c.set(y > 0.05 ? '#f4f3ef' : '#8d8981').multiplyScalar(y > 0.05 ? 0.75 + y * 0.6 : 0.7);
    f.push(c.r, c.g, c.b);
  }
  g.setAttribute('color', new T.Float32BufferAttribute(f, 3));
  s.add(new T.Mesh(g, new T.MeshBasicMaterial({ vertexColors: true, side: T.BackSide })));
  const l = new T.Mesh(new T.BoxGeometry(5, 3, 0.2), new T.MeshBasicMaterial({ color: '#ffffff' }));
  l.position.set(-5, 5, 5);
  s.add(l);
  const pm = new T.PMREMGenerator(renderer);
  const t = pm.fromScene(s, 0.03).texture;
  pm.dispose();
  return t;
}

// Werkstatt: Farben je Look, Geometrie sammeln und je Material zu einem Netz verschmelzen, gezeichnete Texturen.
import {
  BoxGeometry, BufferAttribute, BufferGeometry, CanvasTexture, Color, CylinderGeometry, DoubleSide, ExtrudeGeometry, FrontSide,
  Matrix4, Mesh, MeshStandardMaterial, Path, RepeatWrapping, ShaderChunk, Shape, SphereGeometry, SRGBColorSpace, IcosahedronGeometry,
} from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export const klemme = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const weich = (x) => { x = klemme(x); return x * x * (3 - 2 * x); };
export const mix = (a, b, t) => a + (b - a) * t;
export function zufall(saat) { let s = saat >>> 0; return () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

/* Die Straße steigt im Norden als Brücke über die Gleise. */
export const buckel = (z) => 1.7 * weich((-z - 36) / 22) * (1 - weich((-z - 100) / 26));

// Dunst wirkt vom Modellrand her, nicht von der Kamera: Was am Rand ankommt, löst sich weich auf.
ShaderChunk.fog_vertex = /* glsl */`
#ifdef USE_FOG
  vec4 dunstOrt = vec4( transformed, 1.0 );
  #ifdef USE_INSTANCING
    dunstOrt = instanceMatrix * dunstOrt;
  #endif
  dunstOrt = modelMatrix * dunstOrt;
  vFogDepth = length( ( dunstOrt.xz - vec2( 14.0, 4.0 ) ) * vec2( 1.0, 0.94 ) );
#endif`;

/* ---------- Materialien: jede Farbe kennt ihren Ton im Modell und bei Nacht ---------- */
const stoffe = {};
export function stoff(name, modell, nacht, o = {}) {
  const { gluehen, gluehModell = 0, gluehNacht = 0, ...rest } = o;
  const m = new MeshStandardMaterial({ roughness: 0.82, metalness: 0, ...rest });
  m.name = name;
  if (gluehen) m.emissive = new Color(gluehen);
  stoffe[name] = { m, a: new Color(modell), b: new Color(nacht), ga: gluehModell, gb: gluehNacht };
  m.color.copy(stoffe[name].a);
  return m;
}
export const holStoff = (n) => stoffe[n].m;
let nachtWert = 0;
export function faerben(n) {
  nachtWert = n;
  for (const k in stoffe) { const s = stoffe[k]; s.m.color.lerpColors(s.a, s.b, n); s.m.emissiveIntensity = mix(s.ga, s.gb, n) * (s.puls ?? 1); }
}
export const puls = (name, wert) => { const s = stoffe[name]; s.puls = wert; s.m.emissiveIntensity = mix(s.ga, s.gb, nachtWert) * wert; };

/* ---------- Sammeln und Verschmelzen ---------- */
const M = new Matrix4(), N = new Matrix4();
const sauber = (g) => {
  const h = g.index ? g.toNonIndexed() : g.clone();
  for (const k of Object.keys(h.attributes)) if (!['position', 'normal', 'uv'].includes(k)) h.deleteAttribute(k);
  if (!h.attributes.uv) h.setAttribute('uv', new BufferAttribute(new Float32Array(h.attributes.position.count * 2), 2));
  h.morphAttributes = {}; h.clearGroups(); return h;
};
export class Sammler {
  constructor() { this.t = {}; }
  roh(name, g, mat) { const h = sauber(g); if (mat) h.applyMatrix4(mat); (this.t[name] ||= []).push(h); return this; }
  dazu(name, g, x = 0, y = 0, z = 0, ry = 0, rx = 0, rz = 0) {
    M.makeRotationY(ry); if (rx) M.multiply(N.makeRotationX(rx)); if (rz) M.multiply(N.makeRotationZ(rz)); M.setPosition(x, y, z);
    return this.roh(name, g, M);
  }
  // Quader, Mitte unten auf y
  kasten(name, b, h, t, x, y, z, ry = 0, r = 0.06) { return this.dazu(name, r ? rund(b, h, t, r) : new BoxGeometry(b, h, t), x, y + h / 2, z, ry); }
  zyl(name, r, h, x, y, z, seg = 14, r2 = r) { return this.dazu(name, new CylinderGeometry(r2, r, h, seg), x, y + h / 2, z); }
  // Strebe von a nach b
  strebe(name, a, b, dick, breit = dick, seg = 0) {
    const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], l = Math.hypot(dx, dy, dz);
    const g = seg ? new CylinderGeometry(dick / 2, dick / 2, l, seg) : new BoxGeometry(breit, l, dick);
    const e = [dx / l, dy / l, dz / l]; let q = Math.abs(e[0]) > 0.94 ? [0, 0, 1] : [1, 0, 0];
    const p = q[0] * e[0] + q[1] * e[1] + q[2] * e[2]; q = q.map((v, i) => v - e[i] * p); const ql = Math.hypot(...q); q = q.map((v) => v / ql);
    const w = [q[1] * e[2] - q[2] * e[1], q[2] * e[0] - q[0] * e[2], q[0] * e[1] - q[1] * e[0]];
    M.set(q[0], e[0], w[0], (a[0] + b[0]) / 2, q[1], e[1], w[1], (a[1] + b[1]) / 2, q[2], e[2], w[2], (a[2] + b[2]) / 2, 0, 0, 0, 1);
    return this.roh(name, g, M);
  }
  netze(ziel, { schatten = true } = {}) {
    const aus = {};
    for (const k in this.t) {
      const n = new Mesh(mergeGeometries(this.t[k], false), holStoff(k));
      n.castShadow = schatten && !n.material.transparent; n.receiveShadow = true; n.name = k; ziel.add(n); aus[k] = n;
    }
    this.t = {}; return aus;
  }
}
export const rund = (b, h, t, r = 0.06, s = 2) => new RoundedBoxGeometry(b, h, t, s, Math.min(r, b / 2.02, h / 2.02, t / 2.02));

const form = (p) => { const s = new Shape(); p.forEach(([x, z], i) => (i ? s.lineTo(x, -z) : s.moveTo(x, -z))); s.closePath(); return s; };
export const flaecheninhalt = (p) => p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - b[0] * a[1]; }, 0) / 2;
// Grundriss (x,z) nach oben ziehen; kante = gerundete Oberkante
export function klotz(p, h, { y = 0, kante = 0.12, loch = null } = {}) {
  const f = form(p);
  if (loch) { const l = new Path(); loch.forEach(([x, z], i) => (i ? l.lineTo(x, -z) : l.moveTo(x, -z))); l.closePath(); f.holes.push(l); }
  const g = new ExtrudeGeometry(f, { depth: h - kante, bevelEnabled: kante > 0, bevelThickness: kante, bevelSize: kante, bevelOffset: -kante, bevelSegments: 2, curveSegments: 6 });
  g.rotateX(-Math.PI / 2); g.translate(0, y, 0); return g;
}
// Konvexen/leicht konkaven Grundriss um d nach innen (negativ = außen) versetzen
export function versetzt(p, d) {
  const s = Math.sign(flaecheninhalt(p)), n = p.length, aus = [];
  for (let i = 0; i < n; i++) {
    const a = p[(i + n - 1) % n], b = p[i], c = p[(i + 1) % n];
    const e1 = [b[0] - a[0], b[1] - a[1]], e2 = [c[0] - b[0], c[1] - b[1]], l1 = Math.hypot(...e1), l2 = Math.hypot(...e2);
    const n1 = [-e1[1] / l1 * s, e1[0] / l1 * s], n2 = [-e2[1] / l2 * s, e2[0] / l2 * s];
    const k = 1 + n1[0] * n2[0] + n1[1] * n2[1]; aus.push([b[0] + (n1[0] + n2[0]) / k * d, b[1] + (n1[1] + n2[1]) / k * d]);
  }
  return aus;
}
export function flaeche(p, y = 0) { const g = klotz(p, 0.02, { y: y - 0.02, kante: 0 }); return g; }
export function band(punkte, breite, y = 0.02, hoehe = null) {
  const pos = [], uv = [], idx = []; let l = 0;
  punkte.forEach((p, i) => {
    const a = punkte[Math.max(0, i - 1)], b = punkte[Math.min(punkte.length - 1, i + 1)], dx = b[0] - a[0], dz = b[1] - a[1], q = Math.hypot(dx, dz) || 1;
    const nx = -dz / q * breite / 2, nz = dx / q * breite / 2; if (i) l += Math.hypot(p[0] - punkte[i - 1][0], p[1] - punkte[i - 1][1]);
    const yy = y + (hoehe ? hoehe(p[1]) : 0);
    pos.push(p[0] + nx, yy, p[1] + nz, p[0] - nx, yy, p[1] - nz); uv.push(0, l, 1, l);
    if (i) { const k = i * 2; idx.push(k - 2, k, k - 1, k - 1, k, k + 1); }
  });
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3)); g.setAttribute('uv', new BufferAttribute(new Float32Array(uv), 2)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
export const strecke = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => [mix(a[0], b[0], i / n), mix(a[1], b[1], i / n)]);

/* ---------- Texturen ---------- */
export function leinen(b, h, malen, { wiederholen = null, farbe = true } = {}) {
  const c = document.createElement('canvas'); c.width = b; c.height = h; malen(c.getContext('2d'), b, h);
  const t = new CanvasTexture(c); if (farbe) t.colorSpace = SRGBColorSpace; t.anisotropy = 8;
  if (wiederholen) { t.wrapS = t.wrapT = RepeatWrapping; t.repeat.set(...wiederholen); }
  return t;
}
export async function bilder() {
  const lade = async (url, farbe) => {
    let s = await (await fetch(url)).text();
    if (farbe) s = s.replace(/currentColor/g, farbe);
    const vb = s.match(/viewBox="([^"]+)"/)[1].split(' ').map(Number);
    s = s.replace('<svg', `<svg width="${Math.round(vb[2] * 1.5)}" height="${Math.round(vb[3] * 1.5)}"`);
    const i = new Image(); i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s); await i.decode(); return i;
  };
  const basis = new URL('./', document.baseURI).href + 'assets/';
  const logoText = await (await fetch(basis + 'rh-logo.svg')).text();
  const ausText = async (s) => { const vb = s.match(/viewBox="([^"]+)"/)[1].split(' ').map(Number); s = s.replace('<svg', `<svg width="${Math.round(vb[2] * 1.5)}" height="${Math.round(vb[3] * 1.5)}"`); const i = new Image(); i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s); await i.decode(); return i; };
  // Logo auf Dunkel: Schrift weiß, Dreieck rot
  const logoHell = await ausText(logoText.replace(/fill="#(?!e30613)[0-9a-f]{3,6}"/gi, 'fill="#ffffff"').replace(/currentColor/g, '#ffffff'));
  return { logoHell, dreieck: await lade(basis + 'rh-mark.svg'), dreieckWeiss: await ausText((await (await fetch(basis + 'rh-mark.svg')).text()).replace(/#e30613/g, '#ffffff')), wortWeiss: await lade(basis + 'rh-word.svg', '#ffffff') };
}
export const zeichneMittig = (c, bild, x, y, b) => { const h = b * bild.height / bild.width; c.drawImage(bild, x - b / 2, y - h / 2, b, h); };
export { BoxGeometry, CylinderGeometry, SphereGeometry, IcosahedronGeometry, DoubleSide, FrontSide };

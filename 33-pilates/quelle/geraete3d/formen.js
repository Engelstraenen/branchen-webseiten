// Baukasten der Formen: gerundete Quader, Rohre, Drehkörper, Platten.
// Alle Maße in Metern. UV liegt ebenfalls in Metern (Quaderprojektion), damit jede Maserung im richtigen Maßstab sitzt.
import {
  BufferAttribute, BufferGeometry, CatmullRomCurve3, ExtrudeGeometry, LatheGeometry, Matrix4, Path, Shape, SphereGeometry,
  TorusGeometry, TubeGeometry, Vector2, Vector3,
} from 'three';
import { TessellateModifier } from 'three/examples/jsm/modifiers/TessellateModifier.js';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

// Feinheit: raster = größter Punktabstand (für weich verlaufendes gebackenes Licht), fein = Faktor für Rundungen.
export const GUETE = { raster: 0.07, fein: 1 };
const seg = (n, min) => Math.max(min, Math.round(n * GUETE.fein));

/* Teilung einer Kante: Rundung · gleichmäßige Mitte · Rundung */
function teilung(l, r, n) {
  const w = [], mitte = Math.max(1, Math.ceil((l - 2 * r) / GUETE.raster));
  for (let i = 0; i <= n; i++) w.push({ p: -l / 2 + r, a: (1 - i / n) * -1 });
  for (let i = 1; i < mitte; i++) w.push({ p: -l / 2 + r + ((l - 2 * r) * i) / mitte, a: 0 });
  for (let i = 0; i <= n; i++) w.push({ p: l / 2 - r, a: i / n });
  return w;
}

export function quader(b, h, t, r = 0.006, n = 2) {
  n = seg(n, 1);
  r = Math.min(r, b / 2 - 1e-4, h / 2 - 1e-4, t / 2 - 1e-4);
  const pos = [], nor = [], idx = [], halb = [b, h, t];
  const maß = [teilung(b, r, n), teilung(h, r, n), teilung(t, r, n)];
  for (let achse = 0; achse < 3; achse++) for (const s of [-1, 1]) {
    const u = (achse + 1) % 3, v = (achse + 2) % 3, U = maß[u], V = maß[v], ab = pos.length / 3;
    for (const q of V) for (const p of U) {
      // Richtung auf der Rundung: Würfelfläche → Kugel, damit benachbarte Flächen an der 45°-Linie zusammentreffen
      const d = [0, 0, 0]; d[achse] = s; d[u] = Math.tan(p.a * Math.PI / 4); d[v] = Math.tan(q.a * Math.PI / 4);
      const l = Math.hypot(...d), e = [0, 0, 0];
      e[achse] = s * (halb[achse] / 2 - r); e[u] = p.p; e[v] = q.p;
      pos.push(...e.map((x, i) => x + (d[i] / l) * r)); nor.push(...d.map((x) => x / l));
    }
    for (let j = 0; j < V.length - 1; j++) for (let i = 0; i < U.length - 1; i++) {
      const a = ab + j * U.length + i, c = a + U.length;
      s > 0 ? idx.push(a, a + 1, c + 1, a, c + 1, c) : idx.push(a, c + 1, a + 1, a, c, c + 1);
    }
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3));
  g.setAttribute('normal', new BufferAttribute(new Float32Array(nor), 3));
  g.setIndex(idx); g.deleteAttribute('uv');
  return g;
}

/* Rohr entlang von Punkten, Ecken mit Radius ausgerundet */
export function rohr(punkte, r, { rund = 0.05, seiten = 14, enden = true } = {}) {
  seiten = seg(seiten, 5);
  const P = punkte.map((p) => new Vector3(...p)), bahn = [P[0]];
  for (let i = 1; i < P.length - 1; i++) {
    const zu = P[i - 1].clone().sub(P[i]), ab = P[i + 1].clone().sub(P[i]);
    const k = Math.min(rund, zu.length() * 0.49, ab.length() * 0.49);
    const A = P[i].clone().add(zu.setLength(k)), B = P[i].clone().add(ab.setLength(k));
    for (let j = 0; j <= 6; j++) { const t = j / 6; bahn.push(A.clone().multiplyScalar((1 - t) ** 2).addScaledVector(P[i], 2 * t * (1 - t)).addScaledVector(B, t * t)); }
  }
  bahn.push(P.at(-1));
  // gerade Stücke unterteilen
  const fein = [bahn[0]];
  for (let i = 1; i < bahn.length; i++) {
    const n = Math.max(1, Math.ceil(bahn[i].distanceTo(bahn[i - 1]) / (GUETE.raster * 1.4)));
    for (let j = 1; j <= n; j++) fein.push(bahn[i - 1].clone().lerp(bahn[i], j / n));
  }
  const kurve = new Polylinie(fein), teile = [new TubeGeometry(kurve, fein.length - 1, r, seiten, false)];
  if (enden) for (const [p, q] of [[fein[0], fein[1]], [fein.at(-1), fein.at(-2)]]) {
    const k = new SphereGeometry(r, seiten, 6, 0, Math.PI * 2, 0, Math.PI / 2);
    k.applyMatrix4(richte(new Vector3(0, 1, 0), p.clone().sub(q).normalize())); k.translate(p.x, p.y, p.z); teile.push(k);
  }
  return teile;
}
class Polylinie extends CatmullRomCurve3 {
  getPoint(t, ziel = new Vector3()) { const n = this.points.length - 1, i = Math.min(n - 1, Math.floor(t * n)); return ziel.copy(this.points[i]).lerp(this.points[i + 1], t * n - i); }
  getPointAt(t, ziel) { return this.getPoint(t, ziel); }
  getTangentAt(t, ziel = new Vector3()) {
    const n = this.points.length - 1, i = Math.round(t * n), a = this.points[Math.max(0, i - 1)], b = this.points[Math.min(n, i + 1)];
    return ziel.copy(b).sub(a).normalize();
  }
}
export function richte(von, nach) {
  const m = new Matrix4(), c = von.dot(nach);
  if (c > 0.99999) return m;
  if (c < -0.99999) return m.makeRotationX(Math.PI);
  return m.makeRotationAxis(von.clone().cross(nach).normalize(), Math.acos(c));
}

/* Zylinder mit gerundeten Kanten, Achse x | y | z */
export function walze(r, l, achse = 'y', f = 0.004, seiten = 24) {
  seiten = seg(seiten, 8); const w = GUETE.fein < 1 ? 1 : 2;
  f = Math.min(f, r * 0.9, l * 0.49);
  const p = [new Vector2(0, -l / 2)];
  for (let i = 0; i <= w; i++) { const a = -Math.PI / 2 + (i / w) * Math.PI / 2; p.push(new Vector2(r - f + Math.cos(a) * f, -l / 2 + f + Math.sin(a) * f)); }
  const n = Math.max(1, Math.ceil(l / (GUETE.raster * 1.8)));
  for (let i = 1; i < n; i++) p.push(new Vector2(r, -l / 2 + f + ((l - 2 * f) * i) / n));
  for (let i = 0; i <= w; i++) { const a = (i / w) * Math.PI / 2; p.push(new Vector2(r - f + Math.cos(a) * f, l / 2 - f + Math.sin(a) * f)); }
  p.push(new Vector2(0, l / 2));
  const g = new LatheGeometry(p, seiten);
  if (achse === 'x') g.rotateZ(Math.PI / 2); if (achse === 'z') g.rotateX(Math.PI / 2);
  return g;
}
export const ring = (r, d, a = 8, b = 24, bogen) => new TorusGeometry(r, d, seg(a, 4), seg(b, 10), bogen);
export { Shape, Path };

/* Platte aus einer Form (x, y), Dicke t entlang z, mittig. Liefert Deckflächen und Schnittkanten getrennt. */
export function platte(form, t, { fase = 0.003, bogen = 14 } = {}) {
  let g = new ExtrudeGeometry(form, { depth: t - 2 * fase, bevelEnabled: true, bevelThickness: fase, bevelSize: fase, bevelOffset: -fase, bevelSegments: 2, curveSegments: bogen, steps: 1 });
  g.translate(0, 0, -(t - 2 * fase) / 2);
  g = new TessellateModifier(GUETE.raster, 5).modify(g);
  const p = g.attributes.position, n = g.attributes.normal, deck = [], kante = [];
  const nimm = (ziel, i) => { for (let k = 0; k < 3; k++) ziel.push([p.getX(i + k), p.getY(i + k), p.getZ(i + k), n.getX(i + k), n.getY(i + k), n.getZ(i + k)]); };
  for (let i = 0; i < p.count; i += 3) nimm(Math.abs(n.getZ(i)) > 0.5 ? deck : kante, i);
  const aus = (l, glatt) => {
    let b = new BufferGeometry();
    b.setAttribute('position', new BufferAttribute(new Float32Array(l.flatMap((v) => v.slice(0, 3))), 3));
    if (glatt) { b = mergeVertices(b, 1e-4); b.computeVertexNormals(); }
    else { b.setAttribute('normal', new BufferAttribute(new Float32Array(l.flatMap((v) => v.slice(3))), 3)); b = mergeVertices(b, 1e-4); }
    return b;
  };
  return { deck: aus(deck), kante: aus(kante, true) };
}

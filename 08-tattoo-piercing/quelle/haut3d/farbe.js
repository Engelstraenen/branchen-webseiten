// Farbkoernchen und Fresszellen. Alles aus festem Zufall, damit hin und zurueck dasselbe Bild entsteht.
import { InstancedMesh, IcosahedronGeometry, MeshPhysicalMaterial, MeshStandardMaterial, Object3D, Vector3, Color, Group } from 'three';
const zufall = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const norm = z => Math.sqrt(-2 * Math.log(1 - z() * .9999)) * Math.cos(6.2832 * z());
const w = t => t * t * (3 - 2 * t), kl = (x, a, b) => Math.min(1, Math.max(0, (x - a) / (b - a)));
export const FERN = 5.0;
export function farbe(fein) {
  const g = new Group(), z = zufall(8), N = fein ? 1700 : 1100, M = 15, o = new Object3D();
  const zellen = []; let v = 0;
  while (zellen.length < M && v++ < 4000) { const y = -.95 - 1.15 * z(), x = norm(z) * .30, r = .125 + .075 * z(); if (Math.abs(x) < .72 && zellen.every(c => Math.hypot(c.x - x, (c.y - y)) > (c.r + r) * 1.12)) zellen.push({ x, y, z: FERN + .015 + .03 * z(), r, a: z() * 3.14, s: .62 + .3 * z() }); }
  const kg = new IcosahedronGeometry(1, fein ? 1 : 0), stoff = new MeshStandardMaterial({ color: 0x07080a, roughness: .58, metalness: 0, envMapIntensity: .55 });
  const punkte = new InstancedMesh(kg, stoff, N); punkte.frustumCulled = false; punkte.castShadow = false;
  const P = [...Array(N)].map((_, i) => { const c = i % 9 === 8 ? null : zellen[Math.floor(z() * zellen.length)], a = z() * 6.283, q = Math.sqrt(z()) * .74, oben = i % 17 === 16, st = i % 3;
    const lx = Math.cos(a) * q * (c ? c.r : 0), ly = Math.sin(a) * q * (c ? c.r * c.s : 0), cz = c ? Math.cos(c.a) : 1, sz = c ? Math.sin(c.a) : 0;
    return { st, zeit: z(), r: .0055 + .0105 * z() * z(), wolke: new Vector3(norm(z) * .17, oben ? -.12 - .4 * z() : -.78 - 1.12 * z() ** .8, FERN + .012 + .05 * z()),
      ziel: c ? new Vector3(c.x + lx * cz - ly * sz, c.y + lx * sz + ly * cz, c.z + .05 + .05 * (1 - q)) : null, oben }; });
  // Fresszelle: unregelmaessiger, fast durchsichtiger Koerper mit Kern
  const zg = new IcosahedronGeometry(1, fein ? 6 : 4), p = zg.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), q = p.getZ(i), d = 1 + .11 * Math.sin(5 * x + 2 * y) * Math.sin(4 * y + 1.3) + .06 * Math.sin(9 * x - 4 * q); p.setXYZ(i, x * d, y * d, q * d); } zg.computeVertexNormals();
  const zs = new MeshPhysicalMaterial({ color: new Color(.96, .80, .71), roughness: .22, transparent: true, depthWrite: false, opacity: 1, clearcoat: .6, clearcoatRoughness: .2, envMapIntensity: .8 }), zu = { uZ: { value: 0 } };
  zs.onBeforeCompile = s => { Object.assign(s.uniforms, zu); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uZ;').replace('#include <opaque_fragment>', 'float f_ = 1. - saturate(dot(normal, normalize(vViewPosition))); diffuseColor.a = uZ * mix(.34, .95, f_ * f_) ;\n#include <opaque_fragment>'); };
  const zm = new InstancedMesh(zg, zs, M), km = new InstancedMesh(zg, new MeshPhysicalMaterial({ color: new Color(.44, .17, .17), roughness: .5, transparent: true, opacity: 0, depthWrite: false }), M); zm.count = km.count = zellen.length; zm.frustumCulled = km.frustumCulled = false; zm.renderOrder = 2; km.renderOrder = 1; punkte.renderOrder = 1.5;
  zellen.forEach((c, i) => { o.position.set(c.x, c.y, c.z); o.rotation.set(0, 0, c.a); o.scale.set(c.r, c.r * c.s, c.r * .42); o.updateMatrix(); zm.setMatrixAt(i, o.matrix); o.position.x += c.r * .3 * Math.cos(c.a + 1); o.position.y += c.r * .3 * Math.sin(c.a + 1); o.scale.set(c.r * .30, c.r * .24, c.r * .14); o.updateMatrix(); km.setMatrixAt(i, o.matrix); });
  g.add(km, punkte, zm); o.rotation.set(0, 0, 0); const t = new Vector3(); let alt = '';
  /** stiche: 0..3 gesetzte Stiche, sammeln: 0..1 in die Zellen, aus: Farbe in der Oberhaut faellt aus, spitze: Lage der Nadel */
  g.userData.stell = (stiche, sammeln, aus, klar) => { const s = [stiche, sammeln, aus, klar].map(x => x.toFixed(4)).join(); if (s === alt) return; alt = s; g.visible = stiche > 0; zu.uZ.value = klar; km.material.opacity = klar * .62; zm.visible = km.visible = klar > 0;
    P.forEach((q, i) => { const d = w(kl(stiche, q.st + .42 + q.zeit * .25, q.st + .72 + q.zeit * .28)); t.set(q.wolke.x * (.25 + .75 * d), -.7 + (q.wolke.y + .7) * (.35 + .65 * d), q.wolke.z); if (q.oben) t.y = q.wolke.y + .5 * aus * -q.wolke.y;
      if (q.ziel) t.lerp(q.ziel, w(kl(sammeln, q.zeit * .5, .5 + q.zeit * .5))); o.position.copy(t); o.scale.setScalar(Math.max(1e-5, q.r * d * (q.oben ? 1 - aus : 1))); o.updateMatrix(); punkte.setMatrixAt(i, o.matrix); }); punkte.instanceMatrix.needsUpdate = true; };
  return g;
}

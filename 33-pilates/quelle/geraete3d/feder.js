// Zugfedern: eine Wendel je Instanz, die Windungen ziehen im Vertex-Shader auseinander (gleiche Drahtlänge, größere Steigung).
import { BufferAttribute, BufferGeometry, DynamicDrawUsage, InstancedBufferAttribute, InstancedMesh, MeshDepthMaterial, MeshStandardMaterial, RGBADepthPacking, Vector3 } from 'three';
import { zusatz } from './stoffe.js';

const WENDEL = /* glsl */`
attribute vec3 iVon, iBis; attribute vec4 iForm; // Radius, Draht, Windungen, Durchhang
varying float vInnen;
void wendel(out vec3 ort, out vec3 nor){
  vec3 weg = iBis - iVon; float L = length(weg); vec3 a = weg / L;
  vec3 u = normalize(abs(a.y) < .9 ? cross(a, vec3(0., 1., 0.)) : cross(a, vec3(1., 0., 0.))), v = cross(a, u);
  float t = position.x, e = .035, auge = min(.022, L * .12);
  float m = clamp((t - e) / (1. - 2. * e), 0., 1.);
  float rad = iForm.x * smoothstep(0., e, t) * (1. - smoothstep(1. - e, 1., t));
  float x = t < e ? t / e * auge : t > 1. - e ? L - (1. - t) / e * auge : auge + m * (L - 2. * auge);
  float w = m * iForm.z * 6.2831853;
  vec3 n = u * cos(w) + v * sin(w), q = v * cos(w) - u * sin(w);
  float steig = (L - 2. * auge) / max(1., iForm.z);
  vec3 tan = normalize(q * 6.2831853 * max(rad, .0008) + a * steig);
  vec3 b = cross(tan, n);
  float p = position.y;
  nor = n * cos(p) + b * sin(p);
  ort = iVon + a * x + n * rad + nor * iForm.y;
  ort.y -= iForm.w * 4. * (x / L) * (1. - x / L);
  vInnen = cos(p);
}`;

const GUETE = { fein: [64, 16, 7], mittel: [46, 10, 5], grob: [42, 8, 4] }; // Windungen, Punkte je Windung, Punkte um den Draht
export function federn(zahl, guete) {
  const [windung, jeW, rund] = GUETE[guete], n = windung * jeW;
  const p = [], idx = [];
  for (let i = 0; i <= n; i++) for (let j = 0; j <= rund; j++) p.push(i / n, (j / rund) * Math.PI * 2, 0);
  for (let i = 0; i < n; i++) for (let j = 0; j < rund; j++) { const a = i * (rund + 1) + j, b = a + rund + 1; idx.push(a, b, b + 1, a, b + 1, a + 1); }
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(new Float32Array(p), 3));
  g.setAttribute('normal', new BufferAttribute(new Float32Array(p.length).fill(0.577), 3));
  g.setIndex(idx);
  const von = new InstancedBufferAttribute(new Float32Array(zahl * 3), 3), bis = new InstancedBufferAttribute(new Float32Array(zahl * 3), 3), form = new InstancedBufferAttribute(new Float32Array(zahl * 4), 4);
  for (const a of [von, bis, form]) a.setUsage(DynamicDrawUsage);
  g.setAttribute('iVon', von); g.setAttribute('iBis', bis); g.setAttribute('iForm', form);

  const stoff = zusatz(new MeshStandardMaterial({ color: '#c3c2c0', metalness: 1, roughness: 0.27 }), { licht: false, ecken: 'varying float vInnen;', vorn: 'float ao = mix(.34, 1., smoothstep(-.7, .7, vInnen)); /* Feder */' });
  const alt = stoff.onBeforeCompile;
  stoff.onBeforeCompile = (s) => {
    alt(s);
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\n${WENDEL}`)
      .replace('#include <beginnormal_vertex>', 'vec3 fOrt, objectNormal; wendel(fOrt, objectNormal);').replace('#include <begin_vertex>', 'vec3 transformed = fOrt;');
  };
  stoff.customProgramCacheKey = () => 'feder';
  const netz = new InstancedMesh(g, stoff, zahl);
  netz.frustumCulled = false; netz.castShadow = netz.receiveShadow = true;
  const tiefe = new MeshDepthMaterial({ depthPacking: RGBADepthPacking });
  tiefe.onBeforeCompile = (s) => { s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\n${WENDEL}`).replace('#include <begin_vertex>', 'vec3 transformed, fNor; wendel(transformed, fNor);'); };
  netz.customDepthMaterial = tiefe;
  const O = new Vector3();
  return {
    netz, windung,
    /* a, b = Weltpunkte; r = Radius, d = Drahtradius, w = Windungen, hang = Durchhang */
    setze(i, a, b, r, d, w, hang = 0) { von.setXYZ(i, a.x, a.y, a.z); O.copy(b); bis.setXYZ(i, O.x, O.y, O.z); form.setXYZW(i, r, d, Math.min(w, windung), hang); },
    fertig() { von.needsUpdate = bis.needsUpdate = form.needsUpdate = true; },
  };
}

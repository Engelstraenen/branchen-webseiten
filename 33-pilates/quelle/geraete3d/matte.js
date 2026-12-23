// Die Matte rollt sich aus: archimedische Spirale mit fester Mattenlänge, der Rest der Rolle wird genau um das Ausgerollte dünner.
import { BufferAttribute, BufferGeometry, Mesh, MeshStandardMaterial } from 'three';
import { zusatz } from './stoffe.js';
import { MATTE } from './masse.js';

export function mattenNetz() {
  const N = 260, { lang, breit, dick } = MATTE, t = dick / 2, f = 0.0035, h = dick * 1.05, kern = 0.024;
  // Querschnitt mit gefasten Kanten: [quer, hoch, Normale quer, Normale hoch]
  const Z = [[breit / 2 - f, t, 0, 1], [breit / 2, t - f, 1, 0], [breit / 2, -t + f, 1, 0], [breit / 2 - f, -t, 0, -1], [-breit / 2 + f, -t, 0, -1], [-breit / 2, -t + f, -1, 0], [-breit / 2, t - f, -1, 0], [-breit / 2 + f, t, 0, 1]], q = Z.length;
  const pos = new Float32Array((N + 1) * q * 3), nor = new Float32Array(pos.length), idx = [];
  for (let i = 0; i < N; i++) for (let j = 0; j < q; j++) { const a = i * q + j, b = i * q + (j + 1) % q; idx.push(a, b + q, a + q, a, b, b + q); }
  for (let j = 1; j < q - 1; j++) { idx.push(0, j + 1, j); const e = N * q; idx.push(e, e + j, e + j + 1); }
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(pos, 3)); g.setAttribute('normal', new BufferAttribute(nor, 3)); g.setIndex(idx);
  const stoff = zusatz(new MeshStandardMaterial({ color: '#5d5c5c', roughness: 0.88 }), {
    licht: false, ecken: 'float mk(vec2 p){ return fract(sin(dot(floor(p), vec2(12.9, 78.2))) * 43758.5); }', farbe: 'diffuseColor.rgb *= .93 + .12 * mk(vWelt.xz * 420.);',
    vorn: 'float ao = .55 + .45 * smoothstep(-.4, .7, normalize(inverseTransformDirection(normal, viewMatrix)).y); /* Matte */',
  });
  const netz = new Mesh(g, stoff); netz.castShadow = netz.receiveShadow = true; netz.frustumCulled = false;
  let alt = -1;
  function setze(k) {
    const auf = 0.16 + (lang - 0.16) * k; if (auf === alt) return; alt = auf;
    const rest = lang - auf, ro = Math.sqrt(kern * kern + (rest * h) / Math.PI), my = ro + dick * 0.02;
    for (let i = 0; i <= N; i++) {
      // auf dem Boden wenige, in der Rolle viele Punkte
      const s = i < 24 ? (auf * i) / 24 : auf + rest * ((i - 24) / (N - 24));
      let x, y, nx, ny;
      if (s <= auf) { x = s; y = t + 0.0012; nx = 0; ny = 1; } else {
        const r = Math.sqrt(Math.max(kern * kern, ro * ro - ((s - auf) * h) / Math.PI)), w = ((ro - r) * 2 * Math.PI) / h;
        nx = -Math.sin(w); ny = Math.cos(w); const m = r - t; x = auf + Math.sin(w) * m; y = my - Math.cos(w) * m + 0.0012;
      }
      for (let j = 0; j < q; j++) {
        const [z, hoch, nz, nh] = Z[j], o = (i * q + j) * 3;
        pos[o] = x + nx * hoch; pos[o + 1] = y + ny * hoch; pos[o + 2] = z; nor[o] = nx * nh; nor[o + 1] = ny * nh; nor[o + 2] = nz;
      }
    }
    g.attributes.position.needsUpdate = g.attributes.normal.needsUpdate = true;
  }
  setze(0);
  return { netz, setze };
}

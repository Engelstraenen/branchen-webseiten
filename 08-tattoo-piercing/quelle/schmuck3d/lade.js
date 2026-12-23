// Schublade und Korpus. Koordinaten wie im Foto ausgemessen (lage.json): x entlang der Front, y in die Lade, z hoch, Millimeter.
import { Color, Group, Mesh, MeshStandardMaterial, MeshLambertMaterial, MeshPhysicalMaterial, PlaneGeometry, RepeatWrapping, SRGBColorSpace, NoColorSpace, Vector3 } from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import L from './lage.json';

const { W, D, h: H, t: T, xd, hd } = L;
export const HUB = D + 2 * T + 14;                 // so weit faehrt die Lade aus

let nr = 0;
// Brett mit gebrochener Kante, Maserung laeuft in Richtung f (0 = x, 1 = y, 2 = z)
function brett(x0, x1, y0, y1, z0, z1, f, r = .45, ton = 1) {
  const s = [x1 - x0, y1 - y0, z1 - z0], g = new RoundedBoxGeometry(...s, 3, Math.min(r, ...s.map(v => v * .48)));
  g.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
  const p = g.attributes.position, n = g.attributes.normal, uv = g.attributes.uv, ox = (nr * .37) % 1, oy = (nr * .61) % 1; nr++;
  const F = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    const a = [p.getX(i), p.getY(i), p.getZ(i)], q = [n.getX(i), n.getY(i), n.getZ(i)].map(Math.abs);
    let m = q[0] > q[1] ? (q[0] > q[2] ? 0 : 2) : (q[1] > q[2] ? 1 : 2);
    let u = f; if (m === f) u = (f + 1) % 3;       // Hirnholz
    const v = 3 - m - u; uv.setXY(i, a[u] / (m === f ? 22 : 92) + ox, a[v] / 44 + oy); F.fill(ton, i * 3, i * 3 + 3);
  }
  g.setAttribute('color', new (p.constructor)(F, 3)); return g;
}

export function schublade(bild, fein) {
  const wh = t => { t.wrapS = t.wrapT = RepeatWrapping; t.anisotropy = fein ? 8 : 4; return t; };
  const mh = wh(bild.holz); mh.colorSpace = SRGBColorSpace; const mb = mh.clone(); mb.colorSpace = NoColorSpace;
  const holz = new MeshStandardMaterial({ color: new Color(.34, .39, .40), map: mh, bumpMap: mb, bumpScale: 1.6, roughness: .52, metalness: 0, vertexColors: true, envMapIntensity: .32 });
  holz.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n roughnessFactor = clamp(roughnessFactor + .26 - 1.1 * diffuseColor.g, .3, .9);'); };

  const lade = new Group(), korpus = new Group();
  const zm = 7.6;                                   // Fuge in der Front, aus dem Foto gemessen
  const teile = [
    brett(-T, W + T, -T, 0, zm + .5, H, 0, .5), brett(-T - .7, W + T + .7, -T - .7, .2, -7.5, zm, 0, .7, .92),
    brett(-T, 0, -.01, D + T, -4, H - .02, 1), brett(W, W + T, -.01, D + T, -4, H - .02, 1), brett(-.01, W + .01, D, D + T, -4, H - .05, 0),
    brett(0, W, D - 1.8, D, -.5, 3.1, 0, .3, 1.15), brett(xd - .9, xd + .9, .02, D - 1.8, -.5, hd, 1, .3, .85), brett(-T + .3, W + T - .3, -.3, D + T, -6, -.6, 1, .2, .6)];
  const l = new Mesh(mergeGeometries(teile), holz); l.castShadow = l.receiveShadow = true; lade.add(l);

  const ms = wh(bild.samt), mk = bild.kontakt; ms.colorSpace = mk.colorSpace = NoColorSpace;
  const samt = new MeshPhysicalMaterial({ color: 0x052a26, roughness: 1, sheen: 1, sheenRoughness: .45, sheenColor: 0x0c3f3a, bumpMap: ms, bumpScale: .9, envMapIntensity: .22 });
  const platz = { value: 1 };                       // 1 = der Heldenring liegt noch auf dem Samt
  const held = L.ringe.find(r => r[0] === 'held');
  samt.onBeforeCompile = s => {
    Object.assign(s.uniforms, { uKontakt: { value: mk }, uSamt: { value: ms }, uPlatz: platz, uHeld: { value: new Vector3(held[2], held[3], 3.6) }, uMass: { value: new Vector3(W, D, 0) } });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vOrt; uniform vec3 uMass;').replace('#include <begin_vertex>', '#include <begin_vertex>\n vOrt = position.xy + uMass.xy * .5;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vOrt; uniform vec3 uMass, uHeld; uniform sampler2D uKontakt, uSamt; uniform float uPlatz;')
      .replace('#include <color_fragment>', `#include <color_fragment>
        float flor = texture2D(uSamt, vOrt / 23.).r * .65 + texture2D(uSamt, vOrt.yx / 71. + .3).r * .35;
        diffuseColor.rgb *= .42 + 1.16 * flor;`)
      .replace('#include <opaque_fragment>', `
        float dr = abs(length(vOrt - uHeld.xy) - uHeld.z);
        float fest = 1. - .80 * exp(-pow(dr / .57, 1.6)) - .17 * exp(-dr / 2.7);
        float mulde = 1. - .30 * exp(-pow(dr / .62, 2.));          // Abdruck bleibt im Flor
        outgoingLight *= texture2D(uKontakt, vOrt / uMass.xy).r * mix(mulde, fest, uPlatz);
        #include <opaque_fragment>`);
  };
  const boden = new Mesh(new PlaneGeometry(W, D), samt); boden.position.set(W / 2, D / 2, 0);
  const uv = boden.geometry.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * W / 23, uv.getY(i) * D / 23);
  boden.receiveShadow = true; lade.add(boden);

  // Korpus: Rahmen mit drei Fronten, oben laeuft unsere Lade
  const yk = HUB - T, x0 = -T - 1.5, x1 = W + T + 1.5, z1 = H + 1.1, stufe = H + 9.4, zu = -8.6 - 2 * stufe - 1.2, st = 7;
  const k = [brett(x0 - st, x1 + st, yk - 1.6, yk + 92, z1, z1 + st, 0, 1.1), brett(x0 - st, x0, yk, yk + 92, zu - 5, z1, 2, .5, .9), brett(x1, x1 + st, yk, yk + 92, zu - 5, z1, 2, .5, .9), brett(x0, x1, yk + 88, yk + 92, zu, z1, 0, .3, .3), brett(x0 - st - 1, x1 + st + 1, yk - 2.4, yk + 92, zu - 11, zu - 5, 0, .8, .9)];
  for (let i = 1; i < 3; i++) { const z = 8 - i * stufe; k.push(brett(-T, W + T, yk, yk + T, z + zm + .5 - 8, z + H - 8, 0, .5), brett(-T - .7, W + T + .7, yk - .7, yk + T, z - 7.5 - 8, z + zm - 8, 0, .7, .92), brett(x0, x1, yk + 1.2, yk + 88, z + H - 7, z + H - 5.2, 0, .3, .5)); }
  const ko = new Mesh(mergeGeometries(k), holz); ko.castShadow = ko.receiveShadow = true; korpus.add(ko);
  const tisch = new Mesh(new PlaneGeometry(900, 900), new MeshLambertMaterial({ color: 0x06100d, envMap: null }));
  tisch.position.set(W / 2, 60, zu - 11); tisch.receiveShadow = true; korpus.add(tisch);
  return { lade, korpus, platz, held };
}

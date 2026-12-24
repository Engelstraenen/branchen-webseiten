// Liner: sieben feine Nadeln im runden Buendel, vorne eng beieinander, dazu die Spitze der Kartusche. Nullpunkt = Nadelspitzen, Achse = +y
import { Group, Mesh, MeshPhysicalMaterial, LatheGeometry, Vector2, Color } from 'three';
export function liner(fein) {
  const g = new Group(), stahl = new MeshPhysicalMaterial({ color: new Color(.60, .62, .63), metalness: 1, roughness: .24, envMapIntensity: 1.25 });
  const r = .165, prof = [[0, 0], [.006, .012], [.016, .09], [.05, .62], [.092, 1.35], [.128, 2.2], [.152, 3.1], [r, 4.2], [r, 15]].map(p => new Vector2(...p));
  const ng = new LatheGeometry(prof, fein ? 28 : 18);
  for (let i = 0; i < 7; i++) { const w = i * Math.PI / 3 + .3, a = i === 6 ? 0 : 1, n = new Mesh(ng, stahl);
    n.position.set(Math.cos(w) * .058 * a, i === 6 ? 0 : .05 + .03 * Math.sin(i * 2.4), Math.sin(w) * .058 * a);
    const k = a * (r * 2.02 - .058) / 6.2; n.rotation.set(Math.sin(w) * k, 0, -Math.cos(w) * k); n.castShadow = true; g.add(n); }
  const huelle = new Mesh(new LatheGeometry([[.62, 6.0], [.66, 5.92], [.80, 5.90], [.86, 5.98], [.98, 6.5], [1.30, 8.0], [1.72, 9.8], [1.78, 10.4], [2.3, 10.5], [2.36, 10.7], [2.36, 15.6]].map(p => new Vector2(...p)), fein ? 64 : 40),
    new MeshPhysicalMaterial({ color: 0x0b0d0c, roughness: .34, metalness: 0, clearcoat: .7, clearcoatRoughness: .22, side: 2, envMapIntensity: .9 }));
  huelle.castShadow = true; g.add(huelle); g.userData.stahl = stahl; return g;
}

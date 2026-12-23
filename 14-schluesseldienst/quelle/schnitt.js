// Schließzylinder im Schnitt: sechs Stiftpaare, Federn, Schlüssel. Nur mit dem richtigen Schlüssel dreht der Kern.
import { CatmullRomCurve3, CylinderGeometry, DoubleSide, ExtrudeGeometry, Group, Mesh, MeshStandardMaterial, Shape, TubeGeometry, Vector3 } from 'three';
import { chrom, messing as messingRoh, nickel as nickelRoh, schluessel, ZAEHNE } from './metall.js';
import { klemme, weich } from './papier.js';

export function schnittZylinder() {
  const g = new Group(), innen = new Group(); innen.scale.set(-1.85, 1.85, 1.85); innen.rotation.z = Math.PI; innen.position.set(-0.3, 1.05, 0); g.add(innen); // Steg zeigt wie in deutschen Türen nach unten
  const messing = messingRoh.clone(); messing.color.set('#dcb45c'); messing.metalness = 0.62; const nickel = nickelRoh.clone(); nickel.metalness = 0.6; nickel.side = DoubleSide; const matt = new MeshStandardMaterial({ color: '#c9c6be', metalness: 0.3, roughness: 0.5, side: DoubleSide }), schnitt = new MeshStandardMaterial({ color: '#7a4a6e', roughness: 0.6 });
  const netz = (geo, st, an = innen) => { const m = new Mesh(geo, st); m.castShadow = m.receiveShadow = true; an.add(m); return m; };
  const L = 0.7, X0 = -0.38, P0 = X0 + 0.16, R = 0.13, T = 0.055; // T = halbe Lochbreite
  // Gehäuse und Kern als halbe Körper, die Schnittfläche zeigt zum Betrachter (+z)
  const halb = (r0, r1, tief) => { const s = new Shape(); s.moveTo(0, r1); s.absarc(0, 0, r1, Math.PI / 2, 1.5 * Math.PI, false); s.lineTo(0, -r0); if (r0) s.absarc(0, 0, r0, 1.5 * Math.PI, Math.PI / 2, true); s.closePath(); const q = new ExtrudeGeometry(s, { depth: tief, bevelEnabled: false, curveSegments: 40 }); q.rotateY(Math.PI / 2); q.scale(1, 1, -1); return q; };
  const mantel = netz(halb(R, 0.2, L), matt); mantel.position.x = X0;
  // Federkammer oben (im Original der Steg)
  const steg = new Shape(); steg.moveTo(0, 0.18); steg.lineTo(0, 0.5); steg.lineTo(-0.1, 0.5); steg.lineTo(-0.12, 0.47); steg.lineTo(-0.12, 0.14); steg.closePath(); const sg = new ExtrudeGeometry(steg, { depth: L, bevelEnabled: false }); sg.rotateY(Math.PI / 2); sg.scale(1, 1, -1); netz(sg, matt).position.x = X0;
  const deckel = netz(new CylinderGeometry(0.001, 0.001, 0.001, 3), nickel); deckel.visible = false;
  const kern = new Group(); innen.add(kern); netz(halb(0, R - 0.003, L), nickel, kern).position.x = X0;
  const stifte = [];
  for (let i = 0; i < 6; i++) {
    const x = P0 + i * 0.092, t = ZAEHNE[5 - i], lang = 0.085 + t;
    const bahn = netz(new CylinderGeometry(0.031, 0.031, 0.355, 20), new MeshStandardMaterial({ color: '#4c4a50', roughness: 0.7, metalness: 0.4 })); bahn.position.set(x, 0.3125, -0.026); bahn.castShadow = false;
    const u = netz(new CylinderGeometry(0.025, 0.018, lang, 24), messing, kern), o = netz(new CylinderGeometry(0.025, 0.025, 0.11, 24), chrom);
    const kurve = new CatmullRomCurve3(Array.from({ length: 73 }, (_, j) => new Vector3(Math.cos(j / 72 * Math.PI * 14) * 0.02, j / 72, Math.sin(j / 72 * Math.PI * 14) * 0.02))); const f = netz(new TubeGeometry(kurve, 180, 0.0042, 6), nickel);
    stifte.push({ x, u, o, f, lang, t });
  }
  const trenn = netz(new CylinderGeometry(0.0035, 0.0035, L + 0.05, 8), schnitt); trenn.rotation.z = Math.PI / 2; trenn.position.set(X0 + L / 2, R, 0.03); trenn.castShadow = false;
  const schl = new Group(); innen.add(schl); const sk = schluessel(messing); sk.rotation.y = Math.PI; sk.position.z = 0.02; sk.scale.set(0.092 / 0.075, 1, 1); schl.add(sk);
  return { gruppe: g, auf: 0, setze(t, zeit) {
    const rein = weich(this.auf / 0.65), dreh = weich((this.auf - 0.7) / 0.3);
    schl.position.set(P0 + 0.607 + (1 - rein) * 0.62, -0.012, 0); // Spitze zeigt nach links in den Kern
    stifte.forEach((s, i) => {
      // Ruhelage: Stift ragt nach unten, die Trennstelle liegt unter der Kernkante. Mit Schlüssel: genau auf der Kernkante.
      const spitze = P0 + 0.607 + (1 - rein) * 0.62 - 0.736, da = klemme((s.x - spitze) / 0.05), wackel = da * (1 - rein) * 0.018 * Math.sin((spitze - s.x) * 70);
      const unten = (R - s.lang) - (1 - da) * (0.02 + s.t * 0.7) + wackel;
      s.u.position.set(s.x, unten + s.lang / 2, 0); s.o.position.set(s.x, unten + s.lang + 0.056, 0); const fu = unten + s.lang + 0.112; s.f.position.set(s.x, fu, 0); s.f.scale.y = 0.485 - fu;
    });
    kern.rotation.x = 0; schl.rotation.x = 0; schl.position.y += 0; kern.position.z = 0; this.dreh = dreh; schl.rotation.x = -dreh * 0.5; kern.rotation.x = -dreh * 0.5;
  } };
}

// Kapitel 0 und 1: Kiste auf dem nassen Vorfeld, die Kamera weicht rückwärts in den offenen Auflieger zurück, die Kiste folgt über die Ladebordwand.
import { nassBoden } from './grund.js';
import { BufferAttribute, Group, PlaneGeometry } from 'three';
import { klemme, mix, stufe, weich } from './satz.js';
import { ladebord, laderaum, sattelzug, LADEBODEN, RAUM } from './modelle_land.js';
import { schiff } from './modelle_see.js';
import * as luft from './modelle_luft.js';
import { bergkette } from './gelaende.js';

export const TOR_Z = 9; // Heckkante des Aufliegers, in den die Kamera fährt
// Türlicht für den Laderaum an der Stelle (0, y, z)
export const torLicht = (y, z, licht, staerke = 1, sperre = null) => ({ ecke: [-RAUM.b / 2, y, z], breite: [RAUM.b, 0, 0], hoehe: [0, RAUM.h, 0], nach: [0, 0, -1], innen: [[-RAUM.b / 2 - 0.02, y - 0.1, z - 0.02], [RAUM.b / 2 + 0.02, y + RAUM.h + 0.02, z + RAUM.l + 0.1]], licht, staerke, sperre });

// Rückweg durch den Laderaum, gemeinsam mit Kapitel 2. Maße im Laderaum: x quer, y ab Boden, z ab Heckkante. h 0..1
export const HALT = { quer: { o: [0.10, 0.78, 4.75], b: [0.02, 1.82, -2.05], f: 41 }, hoch: { o: [0.1, 1.3, 6.6], b: [0, 1.52, -1.6], f: 50 } };
export function rueckweg(T, hoch) { const h = stufe(1.40, 1.68, T), H = hoch ? HALT.hoch : HALT.quer; return { h, o: [H.o[0], mix(H.o[1], 1.42, h), mix(H.o[2], hoch ? 13.0 : 12.4, h)], b: [H.b[0], mix(H.b[1], 1.12, h), mix(H.b[2], 5.4, h)], f: H.f, kz: mix(-2.3, 5.4, stufe(1.40, 1.64, T)), dreh: mix(0.46, 0, stufe(1.36, 1.5, T)) }; }

export function baue(B) {
  const gruppe = new Group(), aussen = new Group(), flotte = new Group(), innen = laderaum(B), bord = ladebord(B), zug = sattelzug(B, { glas: false }), s = schiff({ B, grob: true }), f = luft.flugzeug({ B, grob: true });
  innen.position.set(0, LADEBODEN, TOR_Z); gruppe.add(aussen, innen, bord); aussen.add(flotte);
  const g = new PlaneGeometry(1, 1, 60, 60); g.rotateX(-Math.PI / 2); { const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i) * 2, z = p.getZ(i) * 2; p.setXYZ(i, Math.sign(x) * Math.abs(x) ** 3 * 4000, 0, Math.sign(z) * Math.abs(z) ** 3 * 4000); } }
  const boden = B.netz(g, nassBoden(B), { wirft: false, immer: true }); aussen.add(boden);
  { const c = s.userData.rumpf?.geometry.attributes, a = c?.color, w = c?.stoff; if (a && w) for (let i = 0; i < a.count; i++) if (Math.abs(w.getZ(i) - 1) < 0.1) a.setXYZ(i, a.getX(i) * 0.30, a.getY(i) * 0.55, a.getZ(i) * 0.74); } // Rumpf im Gegenlicht: kühler und dunkler
  flotte.add(zug, s, f);
  const berge = bergkette(B, { nah: 700, fern: 2600, hoehe: 760, saat: 4 }); aussen.add(berge); const huegel = bergkette(B, { nah: 900, fern: 2400, hoehe: 210, saat: 9 }); flotte.add(huegel);
  const bank = B.nebelbank({ schritte: B.klein ? 18 : 24 }), bu = bank.uniforms;
  return {
    gruppe, raeume: [bank], spiegelt: true,
    setze(T, z, hoch) {
      const t = weich(klemme((T - 0.50) / 0.54)), th = stufe(0.42, 0.59, T), auf = stufe(0.68, 0.93, T), zu = stufe(0.52, 0.72, T), klar = stufe(0.80, 1.0, T), raus = stufe(1.44, 1.56, T);
      const R = rueckweg(T, hoch), kz = T < 1.36 ? mix(0, TOR_Z - 2.3, stufe(0.48, 0.92, T)) : TOR_Z + R.kz, ky = LADEBODEN * auf, dreh = T < 1.36 ? mix(0.24, 0.46, stufe(0.5, 0.95, T)) : R.dreh; // steht, gleitet auf die Bordwand, wird angehoben, gleitet hinein
      bord.position.set(0, mix(0.075, LADEBODEN, auf), TOR_Z - 0.05); bord.visible = T > 0.42; innen.visible = T > 0.3; flotte.visible = T < 0.8; berge.visible = T > 0.78;
      if (hoch) { zug.position.set(-2.7, 0, -20); zug.rotation.y = -0.12; s.position.set(52, -1.2, -290); s.rotation.y = 0.24; f.position.set(6, 40, -190); f.rotation.set(-0.05, 0.05, 0); } else { zug.position.set(-4.7, 0, -20.6); zug.rotation.y = -0.44; s.position.set(62, -1.2, -255); s.rotation.y = 0.36; f.position.set(41, 29, -128); f.rotation.set(-0.05, -0.1, 0); }
      // Kamera
      const A = hoch ? { o: [-0.35, 1.80, 8.6], b: [-0.12, 2.62, 0], f: 54 } : { o: [-0.25, 0.92, 7.9], b: [0.06, 1.78, 0], f: 37 }, ab = (p) => [p[0], p[1] + LADEBODEN, p[2] + TOR_Z], io = ab(R.o), ib = ab(R.b);
      const v = [0, 1, 2].map((i) => mix(A.o[i], io[i], i === 1 ? th : t)), w = [0, 1, 2].map((i) => mix(A.b[i], ib[i], i === 1 ? mix(th * 0.35, 1, t) : t)), I = { f: R.f };
      bu.uBank.value.set(-1.2, mix(mix(0.25, 14, zu), 0.4, klar), mix(0.0075, 0.16, zu) * (1 - 0.7 * klar), 0.045); bu.uBankW.value.set(mix(1.6, 6, zu), mix(0.95, 0.35, zu), 0.35, 420); bu.uLoch.value.set(0, 0, mix(1, 6, zu), mix(11, 20, zu));
      const fern = mix(mix(3000, 42, zu), 4600, klar), fz = mix(fern, 16, raus), y = B.klein ? 1 : 1;
      return {
        ort: v, blick: w, fov: mix(A.f, I.f, t), versatz: [0, 0], fokus: Math.hypot(v[0], v[2] - kz - 0.9), unschaerfe: mix(0.15, 0.1, t) * y,
        nebel: { farbe: '#e8dfd6', nah: mix(mix(22, 9, zu), 20, klar), fern: fz }, boden: { dichte: mix(0.0005, 0.0002, klar), hoehe: 0.5, abfall: 5 }, himmel: { zenit: '#c9c6c3', glut: mix(0.8, 0.9, t), wolken: mix(1, 0.05, zu) + 0.95 * klar },
        sonne: { richtung: [0.52, mix(0.36, 0.40, t), -0.78], farbe: '#ffd9b4', staerke: mix(2.3, 3.6, t) * (1 - 0.8 * raus) }, umgebung: mix(0.92, 0.85, t), schatten: { mitte: [0, 1, mix(-1, TOR_Z + 1.5, t)], radius: mix(9, 8, t) }, ao: { radius: 0.7, kraft: 1 },
        spiegel: innen.visible && t > 0.97 ? null : 0, spiegelNebel: 1 - 0.96 * zu ** 0.6, torGrund: 0.32 * R.h, tor: t > 0.02 ? torLicht(LADEBODEN, TOR_Z, '#ece0d5', 0.92 * stufe(0.0, 0.1, t), [0, ky, kz + 0.6, 1.28, 1.9]) : null, raum: T < 1.05 ? [bank] : [], nahfern: [0.15, 6000],
        kiste: { ort: [0, ky, kz], drehung: dreh, mass: mix(1, 0.92, auf) },
      };
    },
  };
}

// Kapitel 2: Der Zug fährt auf einem Viadukt, das als Ring um einen Bergstock läuft. Dadurch endet die Straße nie und der Bildaufbau bleibt.
import { Group, Matrix4, Vector3 } from 'three';
import { ART, Satz, klemme, mix, stufe, weich, zufall } from './satz.js';
import { laderaum, sattelzug, LADEBODEN, W } from './modelle_land.js';
import { rueckweg, torLicht } from './land_vorfeld.js';
import { bergStoff } from './grund.js';
import { baeume, felsGeo, gelaendeNetz, grat, hugel, rausch } from './gelaende.js';

const PI = Math.PI, R = 112, B2 = 5.6, HECK = -8.2, TEMPO = 9;
const rund = (w, f, s) => hugel(Math.cos(w) * f + s, Math.sin(w) * f + s * 1.7, 3); // Rauschen rings um den Ring, ohne Naht
// Schulter: wo der Berg bis an die Straße reicht
const schulter = (w) => stufe(0.50, 0.60, rund(w, 1.5, 31));
function hoehe(x, z) {
  const r = Math.hypot(x, z), w = Math.atan2(z, x), s = schulter(w), fuss = mix(84, 101, s), kamm = grat(x * 0.012 + 5, z * 0.012 + 2), fein = grat(x * 0.05 + 1, z * 0.05 + 8, 4) - 0.45;
  const innen = stufe(fuss + 4, 14, r) ** 0.8 * (96 + 34 * (rund(w, 1.1, 9) - 0.5)) + 26 * (kamm - 0.4) * stufe(fuss, fuss - 40, r), aussenAb = 158 + 26 * (rund(w, 2.2, 4) - 0.4);
  const aussen = stufe(aussenAb, 330, r) * (120 * (0.35 + 1.1 * rund(w, 1.6, 17)) + 70 * (kamm - 0.4));
  let y = -46 + stufe(fuss + 12, fuss, r) * mix(16, 41, s) + innen * 1.05 + aussen * 1.25 + fein * 9 * (0.4 + stufe(0, 40, Math.abs(r - R)));
  const frei = stufe(4, 13, Math.abs(r - R)); return Math.min(y, mix(-7, 400, frei)); // unter der Fahrbahn bleibt Luft
}
function viadukt(B) {
  const g = new Group(), s = new Satz(51), n = B.klein ? 180 : 288, BE = ['#a39c91', 0.9, 0, ART.beton];
  // Querschnitt: [Abstand zur Achse (außen +), Höhe], einmal um den Träger
  const Q = [[-B2, 0], [-B2, 0.16], [-B2 - 0.28, 0.16], [-B2 - 0.5, 0.95], [-B2 - 0.78, 0.95], [-B2 - 0.84, -0.35], [-4.0, -0.75], [-3.1, -2.7], [3.1, -2.7], [4.0, -0.75], [B2 + 0.84, -0.35], [B2 + 0.78, 0.95], [B2 + 0.5, 0.95], [B2 + 0.28, 0.16], [B2, 0.16], [B2, 0]];
  s.haut((i, j) => { const w = i / n * 2 * PI, q = Q[j], r = R + q[0]; return [Math.cos(w) * r, q[1], Math.sin(w) * r]; }, n, Q.length - 1, { stoff: BE, knick: 30 });
  for (const [a, y] of [[0.64, 1.42], [0.64, 1.18]]) for (const k of [-1, 1]) s.haut((i, j) => { const w = i / n * 2 * PI, b = j / 6 * 2 * PI, r = R + k * (B2 + a) + Math.cos(b) * 0.045; return [Math.cos(w) * r, y + Math.sin(b) * 0.045, Math.sin(w) * r]; }, n, 6, { stoff: W.zink, um: true, ring: true, knick: 80 });
  const koerper = B.netz(s.fertig(), B.stoff({ farbe: `{ float w=atan(vWelt.z,vWelt.x)*${R.toFixed(1)}, r=length(vWelt.xz)-${R.toFixed(1)}, y=vWelt.y; float fu=fuge(w,${(2 * PI * R / 36).toFixed(4)},.03)*step(y,.95)+.5*fuge(w,${(2 * PI * R / 108).toFixed(4)},.010); float lf=texture2D(uSchaum,vec2(w*.11,y*.06)).a; if(vStoff.z>3.5) { diffuseColor.rgb*=(1.-.55*min(fu,1.))*mix(1.,.72+.40*lf,smoothstep(.3,-.6,y)*.75+.25); } }` }), { immer: true }); g.add(koerper);
  // Fahrbahn mit Markierung aus Kreiskoordinaten
  const f = new Satz(52); f.haut((i, j) => { const w = i / n * 2 * PI, r = R + mix(-B2, B2, j / 4); return [Math.cos(w) * r, 0.012, Math.sin(w) * r]; }, n, 4, { stoff: ['#33383f', 0.8, 0, ART.asphalt], um: false });
  g.add(B.netz(f.fertig(), B.stoff({ farbe: `{ float w=atan(vWelt.z,vWelt.x)*${R.toFixed(1)}, r=length(vWelt.xz)-${R.toFixed(1)}; vec4 b=texture2D(uBeton,vec2(w,r)*.21), c=texture2D(uBeton,vec2(w*.012,r*.09)); float spur=exp(-pow((abs(abs(r)-2.55)-.98)/.34,2.)); diffuseColor.rgb*=1.-.22*spur; rauhB=.93-.08*spur-.10*smoothstep(.45,.7,c.g);
    float d=fract(w/9.); float st=max(linie(r,.07)*step(d,.45),max(linie(r-4.75,.085),linie(r+4.75,.085))); st*=smoothstep(.22,.42,b.r+.12); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.62,.60,.55),st*.88); rauhB=mix(rauhB,.6,st); diffuseColor.rgb*=1.-.35*smoothstep(4.8,5.6,abs(r)); diffuseColor.rgb*=1.-.5*fuge(w,${(2 * PI * R / 36).toFixed(4)},.05); }` }), { wirft: false, immer: true }));
  // Geländerpfosten und Pfeiler
  const p = new Satz(3); p.box(W.zink, 0, 1.2, 0, 0.07, 0.55, 0.09, 0.01); const pf = [], N = 216; for (let i = 0; i < N; i++) for (const k of [-1, 1]) { const w = i / N * 2 * PI, r = R + k * (B2 + 0.64); pf.push([Math.cos(w) * r, 0, Math.sin(w) * r, -w]); } g.add(B.schar(p.fertig(), pf));
  const q = new Satz(6), Pf = [[-1.55, -2.5], [1.55, -2.5], [1.9, -2.1], [1.9, 2.1], [1.55, 2.5], [-1.55, 2.5], [-1.9, 2.1], [-1.9, -2.1]], H = [[-60, 1.12], [-9.0, 1], [-4.2, 1.0]];
  q.haut((i, j) => { const e = Pf[j % 8], h = H[i]; return [e[1] * h[1], h[0], e[0] * h[1]]; }, H.length - 1, 8, { stoff: BE, knick: 25, um: true, ring: true }); q.box(BE, 0, -3.62, 0, 6.5, 1.3, 4.5, 0.12).box(BE, 0, -4.42, 0, 5.7, 0.5, 4.1, 0.1).box(BE, 0, -2.9, 0, 4.4, 0.24, 2.6, 0.04); for (const x of [-1.9, 1.9]) q.box(W.rahmen, x, -2.72, 0, 0.9, 0.12, 1.2, 0.02); // Lager
  const M = 18; g.add(B.schar(q.fertig(), [...Array(M)].map((_, i) => { const w = (i + 0.5) / M * 2 * PI; return [Math.cos(w) * R, 0, Math.sin(w) * R, -w]; }), B.stoff({ farbe: '{ float lf=texture2D(uSchaum,vec2(vLok.x*.13+vLok.z*.1+vExemplar*3.,vLok.y*.03)).a; diffuseColor.rgb*=(1.-.45*fuge(vLok.y+1.,4.2,.02))*mix(1.,.66+.5*lf,.8); }' }))); return g;
}
function landschaft(B) {
  const g = new Group(), rings = B.klein ? [170, 62] : [288, 104], rr = (j) => { const t = j / rings[1]; return t < 0.55 ? mix(4, 128, t / 0.55) : mix(128, 430, ((t - 0.55) / 0.45) ** 1.35); };
  g.add(B.netz(gelaendeNetz(rings[0], rings[1], (i, j) => { const w = i / rings[0] * 2 * PI, r = rr(j); return [Math.cos(w) * r, Math.sin(w) * r]; }, hoehe), bergStoff(B, { mass: 0.085 }), { immer: true }));
  const r = zufall(12), b = [], fe = [], ziel = B.klein ? 7000 : 24000; let v = 0, naeh = 0;
  while (b.length < ziel && v++ < ziel * 14) {
    const w = r() * 2 * PI, innen = r() < 0.36, q = innen ? 14 + 92 * Math.sqrt(r()) : 146 + 230 * r() ** 1.15, x = Math.cos(w) * q, z = Math.sin(w) * q, y = hoehe(x, z), e = 1.6; if (y < -22 || Math.abs(q - R) < 9.5) continue;
    const st = Math.hypot(hoehe(x + e, z) - y, hoehe(x, z + e) - y) / e; if (st > 1.75 || rausch(x * 0.045, z * 0.045) < 0.02 + 0.14 * r()) continue; if (st > 1.2 && r() < 0.35) continue;
    const nah = Math.abs(q - R) < 21 && naeh < (B.klein ? 110 : 300); if (nah) naeh++; b.push([x, y - 0.5, z, (7 + 9 * r()) * (Math.abs(q - R) < 22 ? 0.62 : 1), r() * 6.28, nah]);
  }
  g.add(baeume(B, b.filter((q) => q[5])), baeume(B, b.filter((q) => !q[5]), { schatten: false })); for (let i = 0; i < 260; i++) { const w = r() * 2 * PI, q = R + (r() < 0.75 ? -1 : 1) * (9 + 30 * r()), x = Math.cos(w) * q, z = Math.sin(w) * q, y = hoehe(x, z); if (y < -20) continue; fe.push([x, y, z, r() * 6, r() * 0.5, r() * 0.5, 0.8 + 3.2 * r() ** 2]); }
  if (fe.length) g.add(B.schar(felsGeo(3), fe, bergStoff(B, { mass: 0.16 }))); return g;
}
export function baue(B) {
  const gruppe = new Group(), zug = sattelzug(B), innen = laderaum(B), welt = new Group(), bank = B.nebelbank({ schritte: B.klein ? 22 : 28 }), bu = bank.uniforms, M = new Matrix4(), V = new Vector3(), Mi = new Matrix4();
  welt.add(viadukt(B), landschaft(B)); innen.position.set(0, LADEBODEN, HECK); zug.add(innen); gruppe.add(welt, zug);
  const punkt = (p) => V.set(...p).applyMatrix4(M).toArray(), rich = (p) => V.set(...p).transformDirection(M).toArray();
  return {
    gruppe, raeume: [bank],
    setze(T, z, hoch) {
      const phi = 0.62 + z * TEMPO / R, c = Math.cos(phi), s = Math.sin(phi), spur = -2.55; zug.position.set(c * (R + spur), 0.012, s * (R + spur)); zug.rotation.y = -phi; zug.updateMatrixWorld(true); M.copy(zug.matrixWorld); zug.fahre(z * TEMPO);
      const weg = rueckweg(T, hoch), a = stufe(1.64, 1.98, T), zu = stufe(2.45, 2.66, T), glas = 1 - stufe(1.86, 2.0, T), offen = stufe(1.60, 1.70, T); zug.durchsicht(glas); innen.visible = glas > 0.02; innen.stirn.visible = offen < 0.02; welt.visible = T > 1.6;
      // Kamera im Zugsystem: aus dem Laderaum über das Fahrerhaus in die Verfolgung
      const S = [weg.o[0], weg.o[1] + LADEBODEN, weg.o[2] + HECK], SB = [weg.b[0], weg.b[1] + LADEBODEN, weg.b[2] + HECK], Z = hoch ? { o: [18, 13.5, 40], b: [-0.6, 5.0, 0], f: 35 } : { o: [27, 12.2, 27], b: [1.6, -1.2, -10], f: 33 }, K1 = hoch ? [3.2, 9.5, 5.5] : [4.6, 9.2, 5.5], d = weich(klemme((T - 2) / 0.5)) * 0.5 + zu * 1.2;
      const o = [0, 1, 2].map((i) => (1 - a) ** 2 * S[i] + 2 * a * (1 - a) * K1[i] + a * a * Z.o[i]), bl = [0, 1, 2].map((i) => mix(SB[i], Z.b[i], stufe(0, 1, a))); o[0] += 1.6 * d; o[1] -= 2.2 * d; o[2] += 1.5 * d;
      const O = punkt(o), Bl = punkt(bl), sonne = [mix(0.52, -0.62, a), mix(0.40, 0.42, a), mix(-0.78, -0.30, a)], frei = stufe(1.70, 1.98, T), kd = [0, 1, 2].map((i) => O[i]);
      bu.uBank.value.set(-60, mix(-23, 24, zu), mix(0.045, 0.10, zu), 0.0105); bu.uBankW.value.set(mix(10.5, 14, zu), mix(0.7, 0.2, zu), 1.1, 620); bu.uBankF.value.set(1.10, 1.12, 1.14);
      const tor = glas > 0.02 ? { ...torLicht(0, 0, '#ece0d5', 0.92 * (1 - a * 0.55)), matrix: Mi.copy(M).invert() } : null; if (tor) { tor.innen = [[-1.26, LADEBODEN - 0.1, HECK - 0.02], [1.26, LADEBODEN + 2.7, HECK + 13.3]]; tor.ecke = punkt([-1.24, LADEBODEN, HECK]); tor.breite = rich([1, 0, 0]).map((q) => q * 2.48); tor.hoehe = [0, 2.68, 0]; tor.nach = rich([0, 0, -1]); tor.sperre = [...punkt([0, LADEBODEN, weg.kz + HECK - 0.6]), 1.28, 1.9]; }
      return {
        ort: O, blick: Bl, fov: mix(weg.f, Z.f, a), fokus: Math.hypot(o[0], o[1] - 2, o[2] - mix(weg.kz + HECK + 0.9, 1, stufe(0.4, 1, a))), unschaerfe: mix(0.1, 0.12, a),
        nebel: { farbe: mix(0, 1, a) < 0.001 ? '#e4d9cf' : '#ebe5de', nah: mix(4, 38, frei) * (1 - zu) + 3, fern: mix(mix(16, 1150, frei ** 2.2), 26, zu) }, boden: { dichte: 0, hoehe: 0, abfall: 3 }, himmel: { zenit: '#cfcbc7', glut: 1.0, wolken: 0.8 },
        sonne: { richtung: rich(sonne), farbe: '#ffd8b0', staerke: mix(0.72, 3.2, frei) * (1 - zu * 0.6) }, umgebung: mix(0.85, 0.92, a), torGrund: 0.32 * (1 - a), schatten: { mitte: punkt([mix(0, -4, a), 0, mix(-2, -16, a)]), radius: mix(9, 46, frei) }, ao: { radius: mix(0.7, 1.6, a), kraft: 1 }, tor, raum: [bank], nahfern: [0.15, 2500],
        kiste: { ort: punkt([0, LADEBODEN, weg.kz + HECK]), drehung: -phi + weg.dreh, mass: 0.92, sichtbar: T < 2.05 },
      };
    },
  };
}

// Kapitel 3: Die Kamera hängt unter der Katze und schaut am Spreader vorbei auf die Kiste, die aus dem offenen Schiebedach gehoben wird.
import { Group, PlaneGeometry } from 'three';
import { ART, Satz, klemme, mix, stufe, weich } from './satz.js';
import { sattelzug, W, LADEBODEN } from './modelle_land.js';
import { kaikante, portalkran, spreader } from './modelle_hafen.js';
import { wasserStoff } from './gelaende.js';

const KAI = 9.7;
// Offener Auflieger von oben: Bordwände, Boden, zurückgeschobenes Dach
function offenerZug(B) {
  const s = new Satz(91), PL = ['#cfcdc7', 0.5, 0, 0], AL = W.alu, b = 2.55, h = 4.0, v = 9.5, z0 = -4.1; // Heck bei z = +v, Front in −z
  for (const k of [-1, 1]) { s.box(PL, k * (b / 2 - 0.02), 2.55, z0 + v / 2 - 0, 0.04, 2.8, 13.6); s.box(AL, k * (b / 2 - 0.03), h - 0.03, z0 + v / 2, 0.09, 0.09, 13.6, 0.01); s.box(AL, k * (b / 2 - 0.02), 1.15, z0 + v / 2, 0.06, 0.16, 13.6, 0.01); s.box(['#0f5e6b', 0.4, 0, 0], k * (b / 2 + 0.003), 1.75, z0 + v / 2, 0.004, 0.34, 13.5); for (const z of [3.6, 4.9, 6.2]) for (const e of [0]) s.rolle(W.gummi, k * 1.02, 0.5, z + e, 0.5, 0.36, 'x', 30).rolle(AL, k * 1.21, 0.5, z, 0.28, 0.02, 'x', 24); }
  s.box(['#4a3f36', 0.5, 0, ART.siebdruck], 0, LADEBODEN - 0.03, z0 + v / 2, b - 0.1, 0.06, 13.5); s.box(W.rahmen, 0, 0.85, 0.6, 1.0, 0.4, 12.6);
  // Dach in drei Feldern, die mittleren zwei liegen zusammengeschoben über dem hinteren
  const dach = (za, zb, y) => { const n = Math.round((zb - za) / 1.36); s.haut((i, j) => { const t = j / 6 * 2 - 1; return [t * (b / 2 - 0.05), y - 0.03 * t * t, mix(za, zb, i / n)]; }, n, 6, { stoff: ['#cbc9c3', 0.5, 0, ART.beton], um: false, knick: 60 }); s.haut((i, j) => { const t = j / 6 * 2 - 1; return [t * (b / 2 - 0.05), y - 0.03 * t * t - 0.03, mix(za, zb, i / n)]; }, n, 6, { stoff: PL, um: true }); for (let i = 0; i <= n; i++) s.box(['#a9a7a1', 0.5, 0.2, ART.alu], 0, y + 0.004, mix(za, zb, i / n), b - 0.12, 0.012, 0.035); s.box(AL, 0, y, za, b - 0.08, 0.05, 0.06, 0.01).box(AL, 0, y, zb, b - 0.08, 0.05, 0.06, 0.01); };
  dach(1.45, 7.45, 4.03); dach(-6.15, -1.65, 4.03); dach(-6.1, -2.6, 4.12);
  s.box(PL, 0, 2.55, 7.42, b - 0.06, 2.8, 0.05); s.box(PL, 0, 2.55, -6.13, b - 0.06, 2.8, 0.05); for (const k of [-1, 1]) for (const x of [0.32, 0.86]) s.strebe(W.zink, [k * x, 1.2, 7.47], [k * x, 3.95, 7.47], 0.032, 8);
  return B.netz(s.fertig());
}
export function baue(B) {
  const gruppe = new Group(), kran = portalkran(B), greif = spreader(B), zug = offenerZug(B), g = new PlaneGeometry(100, 200, 1, 1); g.rotateX(-Math.PI / 2);
  const kai = B.netz(g, B.stoff({ ecken: false, karte: false, detail: false, color: '#ffffff', farbe: `
    { vec2 p=vWelt.xz; vec4 a=texture2D(uBeton,p*.19), b=texture2D(uBeton,p*.037+.2), c=texture2D(uBeton,p*.011+.6), f=texture2D(uBlech,p*vec2(.10,.013)); vec2 kh=floor(vec2(p.x/3.9+.5,p.y/6.+.5)); float fu=max(fuge(p.x,3.9,.012),fuge(p.y,6.,.012)); float ton=.86+.28*zufall2(kh);
      vec3 k=vec3(.265,.25,.23)*(.56+.75*a.r)*ton*(.72+.52*b.g); float spur=exp(-pow((abs(p.x)-1.02)/.36,2.))+.7*exp(-pow((abs(p.x+5.2)-1.05)/.34,2.)); k*=1.-.34*spur*(.6+.6*f.r); k*=1.-.60*fu; float nass=smoothstep(.56,.66,b.g*.6+c.g*.52); k*=1.-.45*nass; rauhB=mix(.88,.34,nass);
      float schiene=linie(abs(p.x)-8.2,.075); float rinne=linie(abs(p.x)-8.2,.17); k=mix(k,vec3(.05),rinne); k=mix(k,vec3(.32,.30,.28),schiene); metallB=schiene*.7; rauhB=mix(rauhB,.35,schiene);
      float gelb=max(linie(abs(p.x)-6.9,.06),linie(p.x+10.6,.06)); gelb=max(gelb,linie(p.y-9.,.06)*step(abs(p.x+13.),2.4)); gelb*=smoothstep(.25,.42,a.r+.08); k=mix(k,vec3(.40,.29,.08),gelb*.75);
      float quer=step(.5,fract((p.x+p.y)/.9))*step(abs(p.x-90.),.9)*smoothstep(.22,.4,a.r); k=mix(k,vec3(.52,.36,.07),quer*.7); diffuseColor.rgb=k; vec2 gf=gefaelle(uBeton,p*.19,vec2(.0014),vec4(0.,0.,1.,0.)); relief=vec3(gf.x,0.,gf.y)*1.3*(1.-nass); }` }), { wirft: false }); kai.position.set(KAI - 50.2, 0, 94.0); const steg = B.netz(new PlaneGeometry(60, 220).rotateX(-Math.PI / 2), kai.material, { wirft: false }); steg.position.set(2.2 - 30.2, 0, -116.0);
  const mg = new PlaneGeometry(2400, 2400); mg.rotateX(-Math.PI / 2); const meer = B.netz(mg, wasserStoff(B, { tief: '#17302f', rau: 0.3, ruhig: true }), { wirft: false, faengt: false, immer: true }); meer.position.y = -2.7;
  const quer = kaikante(B, { x: 0, z0: -9.7, z1: -2.2 }); quer.rotation.y = Math.PI / 2; quer.position.set(0, 0, -6); // Kopfende des Kais
  gruppe.add(kran, greif, zug, kai, steg, meer, kaikante(B, { x: KAI, z0: -6, z1: 60 }), kaikante(B, { x: 2.2, z0: -200, z1: -6 })); const bank = B.nebelbank({ schritte: 24 }), bu = bank.uniforms;
  return {
    gruppe, raeume: [bank],
    setze(T, z, hoch) {
      const auf = stufe(2.74, 3.02, T), weiter = stufe(3.42, 3.72, T), klar = stufe(2.68, 2.92, T), sw = 0.03 * Math.sin(z * 0.8) + 0.02 * Math.sin(z * 0.53 + 1), n = weich(klemme((T - 3.42) / 0.3)), y = mix(LADEBODEN + 0.06, 5.3, auf) + 0.35 * stufe(3, 3.45, T) + 3.2 * weiter, x = 0.05 * Math.sin(z * 0.6) + 5.5 * weiter, gier = sw;
      const k = { ort: [x, y, 0], drehung: gier, mass: 0.92 }; greif.position.set(x, y + 2.0 * 0.92 + 0.36, 0); greif.rotation.y = gier; bu.uBank.value.set(-3, mix(20, 0.6, klar), mix(0.12, 0.004, klar), 0.03); bu.uBankW.value.set(4, 0.5, 0.8, 200);
      const M = y + 0.6, o = hoch ? [0.6, M + 11.6, 14.5] : [-0.35, M + 7.7, 7.9], bl = hoch ? [0.15, M + 1.9, -0.2] : [-0.1, M - 0.15, -0.35], weg = 1 - stufe(2.66, 3.0, T); o[1] += 5 * weg; o[2] += 1.5 * weg;
      const bild = {
        ort: o, blick: bl, fov: hoch ? 40 : 38, fokus: Math.hypot(o[0] - x, o[1] - y - 1, o[2] - 1), unschaerfe: 0.16, nebel: { farbe: '#ebe4dd', nah: mix(3, 22, klar), fern: mix(24, 420, klar ** 2) }, himmel: { zenit: '#c4c6c6', glut: 0.9, wolken: 0.6 },
        sonne: { richtung: [0.62, 0.62, -0.60], farbe: '#ffd6a8', staerke: mix(0.8, 3.1, klar) }, umgebung: 0.86, schatten: { mitte: [0.5, 3, -4], radius: 21 }, ao: { radius: 1.1, kraft: 1 }, raum: klar < 0.98 ? [bank] : [], nahfern: [0.3, 2500], kiste: k,
      };
      return n > 0 ? B.mische(bild, B.naht(k, hoch), n) : bild;
    },
  };
}

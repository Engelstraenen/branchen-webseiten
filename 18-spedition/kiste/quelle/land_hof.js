// Kapitel 8: Ankunft. Die Kiste setzt auf dem hellen Betonhof vor der Halle auf.
import { Group, PlaneGeometry } from 'three';
import { ART, Satz, klemme, mix, stufe, weich, zufall } from './satz.js';
import { W } from './modelle_land.js';
import { bergStoff } from './grund.js';
import { baeume, gelaendeNetz, grasBueschel, hugel } from './gelaende.js';

const BET = ['#c9c6bf', 0.88, 0, 0], HELL = ['#cdc9c1', 0.85, 0, ART.beton], DUNKEL = ['#2e3537', 0.5, 0.2, 0], PROFIL = ['#3d4648', 0.45, 0.3, ART.stahl], GLAS = ['#161f22', 0.05, 0, ART.glas], ATTIKA = ['#8b8f8d', 0.45, 0.4, ART.alu];
// Halle im eigenen Maß: Front bei z = 0, rechte Ecke bei x = 0, läuft nach −x
function halle(B) {
  const s = new Satz(33), h = 9.4, wand = (x0, x1, y0, y1, w = BET) => { // senkrecht gerillte Fertigteile, 2,4 m breit
    const n = Math.max(1, Math.round(Math.abs(x1 - x0) / 0.3)); s.haut((i, j) => { const a = Math.floor(i / 4), e = i % 4, t = (a + [0, 0.62, 0.72, 0.9][e]) / n; return [mix(x0, x1, Math.min(1, t)), mix(y0, y1, j), e === 0 || e === 1 ? 0 : -0.045]; }, n * 4 - 1, 1, { stoff: w, knick: 20 }); };
  const tx0 = -14.0, tx1 = -7.2, th = 5.8; // Tor
  wand(tx1, 0, 0.45, h); wand(tx0, tx1, th + 0.5, h); wand(tx0 - 1.4, tx0, 4.9, 7.1); wand(-62, tx0, 0.45, 5.0); wand(-62, tx0, 7.0, h); s.box(HELL, tx1 / 2, 0.22, -0.02, -tx1, 0.46, 0.2, 0.02).box(HELL, (tx0 - 62) / 2, 0.22, -0.02, 62 + tx0, 0.46, 0.2, 0.02); for (let i = 0; i < 26; i++) if (i * 2.4 < 7.1 || i * 2.4 > 14.2) s.box(['#5f5c57', 0.9, 0], -i * 2.4 - 0.02, h / 2, 0.012, 0.022, h - 0.4, 0.03);
  // Fensterband links
  s.box(GLAS, (-62 + tx0) / 2 - 0.7, 6.0, -0.12, 62 + tx0 - 1.4, 1.9, 0.05); for (let i = 0; i < 27; i++) s.box(PROFIL, tx0 - 0.9 - i * 1.85, 6.0, -0.05, 0.07, 1.95, 0.14, 0.008); for (const y of [5.02, 6.98]) s.box(PROFIL, (-62 + tx0) / 2 - 0.4, y, -0.02, 62 + tx0 - 0.8, 0.09, 0.2, 0.01); s.box(ATTIKA, (-62 + tx0) / 2 - 0.4, 4.96, 0.08, 62 + tx0 - 0.8, 0.03, 0.26, 0.006);
  // Tor: tiefe Laibung, Glasfelder im Stahlgitter, Seitentür
  const tb = tx1 - tx0, tm = (tx0 + tx1) / 2; for (const x of [tx0, tx1]) s.box(HELL, x, th / 2 + 0.25, -0.15, 0.5, th + 0.5, 0.75, 0.03); s.box(HELL, tm, th + 0.28, -0.15, tb + 0.5, 0.56, 0.75, 0.03); s.box(GLAS, tm, th / 2, -0.42, tb - 0.4, th, 0.03);
  for (let i = 0; i <= 6; i++) s.box(PROFIL, mix(tx0 + 0.28, tx1 - 0.28, i / 6), th / 2, -0.36, i % 3 ? 0.07 : 0.13, th, 0.12, 0.01); for (const y of [0.12, 1.1, 2.05, 3.0, 3.95, 4.9, 5.7]) s.box(PROFIL, tm, y, -0.355, tb - 0.4, 0.075, 0.1, 0.008); for (let i = 0; i < 6; i++) s.box(DUNKEL, mix(tx0 + 0.28, tx1 - 0.28, (i + 0.5) / 6), 0.6, -0.39, (tb - 0.6) / 6 - 0.08, 0.95, 0.03, 0.01); s.box(ROSTFREI, mix(tx0, tx1, 0.55), 1.15, -0.27, 0.03, 0.4, 0.05, 0.01);
  // Torpfosten mit Rammschutz, Leuchten, Fallrohre
  for (const x of [tx0 - 0.5, tx1 + 0.5]) { s.rolle(['#a9802c', 0.5, 0, ART.stahl], x, 0.55, 0.75, 0.09, 1.1, 'y', 20); s.box(DUNKEL, x, 4.0, 0.12, 0.18, 0.34, 0.2, 0.03); } for (const x of [-0.5, -20, -34, -48]) { s.rolle(ATTIKA, x, h / 2, 0.1, 0.06, h, 'y', 14); for (const y of [1.5, 4, 7]) s.box(ATTIKA, x, y, 0.06, 0.18, 0.05, 0.1, 0.006); }
  // Dachkante: weit auskragende Platte mit heller Untersicht
  s.box(ATTIKA, -30.4, h + 0.42, 0.75, 63.6, 0.62, 3.9, 0.03); s.box(HELL, -30.4, h + 0.06, 0.65, 63.2, 0.12, 3.5, 0.01); s.box(PROFIL, -30.4, h + 0.76, 0.75, 63.7, 0.06, 4.0, 0.01); for (let i = 0; i < 16; i++) s.box(HELL, -i * 4 - 0.8, h - 0.12, 0.85, 0.2, 0.3, 2.9, 0.02);
  // Rechte Seite: Wand nach hinten und zweiter, hellerer Bau
  s.haut((i, j) => { const n = 90, a = Math.floor(i / 4), e = i % 4; return [e < 2 ? 0 : -0.045, mix(0, h, j), -mix(0, 27, Math.min(1, (a + [0, 0.62, 0.72, 0.9][e]) / n))]; }, 359, 1, { stoff: HELL, knick: 20, um: false }); s.box(ATTIKA, 1.0, h + 0.42, -13, 2.4, 0.62, 28, 0.03);
  return B.netz(s.fertig(), B.stoff({ farbe: `if(vStoff.z<.5&&vStoff.x>.8){ vec4 a=texture2D(uBeton,vLok.xy*vec2(.21,.17)), b=texture2D(uBeton,vLok.xy*.043+.3), l=texture2D(uSchaum,vec2(vLok.x*.5,vLok.y*.02)); float pl=zufall2(floor(vec2(vLok.x/2.4,(vLok.y-.45)/3.05))); diffuseColor.rgb*=(.80+.28*a.r)*(.86+.24*b.g)*(.93+.12*pl)*(1.-.14*l.a*smoothstep(3.,9.,vLok.y)); diffuseColor.rgb*=1.-.55*fuge(vLok.y-.45,3.05,.012); }
   if(vStoff.z>11.5&&vLok.z<-.05){ // Scheiben: Halle dahinter angedeutet, mit Versatz nach Blickwinkel
    vec3 v=normalize((inverse(mat3(modelMatrixB))*(vWelt-cameraPosition))); vec3 q=vLok+v*(6./max(-v.z,.15)); float r1=step(.5,fract(q.x*.31))*step(.4,fract(q.y*.42+.2*floor(q.x*.31))); float li=smoothstep(.12,.02,abs(fract(q.x*.13)-.5))*smoothstep(4.8,5.2,q.y); diffuseColor.rgb=mix(vec3(.050,.062,.066),vec3(.13,.118,.10)*(.6+.6*texture2D(uBeton,q.xy*.2).r),r1*.7)+li*.16; float fr=pow(1.-abs(v.z),3.); diffuseColor.rgb+=vec3(.02,.022,.024)*texture2D(uBlech,vLok.xy*.06).g; }`, kopf: 'uniform mat4 modelMatrixB;', uniforms: { modelMatrixB: MATRIX } }));
}
const ROSTFREI = ['#b9bcb9', 0.3, 0.9, ART.alu], MATRIX = { value: null };
export function baue(B) {
  const gruppe = new Group(), h = halle(B), r = zufall(5); h.position.set(7.4, 0, -21); h.rotation.y = 0.5; h.updateMatrixWorld(); MATRIX.value = h.matrixWorld; gruppe.add(h);
  const c = Math.cos(0.5), s = Math.sin(0.5), welt = (x, z) => [7.4 + c * x + s * z, -21 - s * x + c * z]; // Hallenmaß → Welt
  const g = new PlaneGeometry(260, 260); g.rotateX(-Math.PI / 2);
  gruppe.add(B.netz(g, B.stoff({ ecken: false, karte: false, detail: false, color: '#ffffff', farbe: `
    { vec2 p=vWelt.xz; p=mat2(${c.toFixed(5)},${s.toFixed(5)},${(-s).toFixed(5)},${c.toFixed(5)})*(p-vec2(7.4,-21.)); vec4 a=texture2D(uBeton,p*.23), b=texture2D(uBeton,p*.047+.2), c=texture2D(uBeton,p*.013+.6), f=texture2D(uSchaum,p*vec2(.06,.04)), d=texture2D(uBeton,p*.9); vec2 kh=floor(p/vec2(4.8,4.8)+.5); float fu=max(fuge(p.x+2.4,4.8,.008),fuge(p.y+2.4,4.8,.008)); float ton=.93+.14*zufall2(kh);
      vec3 k=vec3(.345,.335,.315)*(.44+.90*a.r)*ton*(.72+.52*b.g)*(.84+.30*d.r); k*=1.-.55*fu; float riss=smoothstep(.010,.0,abs(b.r+a.r*.10-.52))*smoothstep(.45,.6,c.g); k*=1.-.35*riss; k*=1.-.34*smoothstep(.50,.78,c.g*.7+a.r*.3); float reifen=smoothstep(.55,.9,f.a)*smoothstep(.5,.3,abs(p.x+10.)*.12); k*=1.-.16*reifen; diffuseColor.rgb=k; rauhB=.86-.10*b.g; vec2 gf=gefaelle(uBeton,p*.23,vec2(.0014),vec4(0.,0.,1.,0.)), gd=gefaelle(uBeton,p*.9,vec2(.0014),vec4(0.,0.,1.,0.)); relief=vec3(gf.x,0.,gf.y)*1.2+vec3(gd.x,0.,gd.y)*.5; }` }), { wirft: false }));
  // Grünstreifen mit Bordstein links vor der Halle und rechts
  const st = new Satz(4), stellen = [], ERDE = ['#4c4632', 0.95, 0, ART.beton]; for (const [x0, x1, z0, z1] of [[-58, -16.5, 1.2, 4.0], [2.4, 26, -4, -1.0]]) {
    const E = [[x0, z0], [x1, z0], [x1, z1], [x0, z1]].map(([x, z]) => welt(x, z)); st.flaeche(ERDE, [E[3][0], 0.09, E[3][1]], [E[2][0], 0.09, E[2][1]], [E[1][0], 0.09, E[1][1]], [E[0][0], 0.09, E[0][1]]);
    for (const [a, b] of [[0, 1], [1, 2], [2, 3], [3, 0]]) st.strebe(HELL, [E[a][0], 0.06, E[a][1]], [E[b][0], 0.06, E[b][1]], 0.16, 0, 0.2); const n = Math.round((x1 - x0) * (z1 - z0) * (B.klein ? 5 : 9)); for (let i = 0; i < n; i++) { const [x, z] = welt(mix(x0 + 0.2, x1 - 0.2, r()), mix(z0 + 0.2, z1 - 0.2, r())); stellen.push([x, 0.08, z, r() * 6.28, 0, 0, 0.35 + 0.45 * r() + (r() > 0.93 ? 0.5 : 0)]); }
  }
  // Mastleuchten
  for (const [x, z] of [welt(-26, 5.6), welt(-46, 5.6), welt(15, 1)]) { st.strebe(ATTIKA, [x, 0, z], [x, 7.6, z], 0.13, 14); st.box(DUNKEL, x + 0.5, 7.62, z, 1.3, 0.07, 0.26, 0.02).box(HELL, x, 0.15, z, 0.5, 0.3, 0.5, 0.03); }
  gruppe.add(B.netz(st.fertig()), grasBueschel(B, stellen));
  // Baumreihe und Hügel im Dunst
  const H = (x, z) => { const d = Math.hypot(x, z); return -2 + stufe(90, 520, d) * 120 * hugel(x * 0.004 + 3, z * 0.004 + 1); }, ber = B.netz(gelaendeNetz(90, 26, (i, j) => { const w = mix(-1.9, 1.5, i / 90), d = 90 * (1 + j / 26 * 7); return [Math.sin(w) * d, -Math.cos(w) * d]; }, H), bergStoff(B, { mass: 0.03, fern: true }), { wirft: false, faengt: false }), ba = []; gruppe.add(ber);
  for (let i = 0; i < 420; i++) { const w = mix(-1.7, 1.3, r()), d = 95 + 190 * r(), x = Math.sin(w) * d, z = -Math.cos(w) * d; if (hugel(x * 0.02, z * 0.02) < 0.42) continue; ba.push([x, H(x, z) - 0.4, z, 9 + 8 * r(), r() * 6, false]); } gruppe.add(baeume(B, ba, { schatten: false }));
  return {
    gruppe,
    setze(T, z, hoch) {
      const n = weich(klemme((T - 7.72) / 0.26)), k = { ort: [0, 1.5 * (1 - stufe(7.74, 7.99, T)), 0], drehung: mix(-0.02, -0.66, stufe(7.72, 8.0, T)), mass: 1 }, w = 0.03 * Math.sin(z * 0.2);
      const o = hoch ? [-1.3 + w, 1.7, 14.6] : [-1.95 + w, 1.5, 7.7], bl = hoch ? [-0.1, 0.75, 0] : [-0.98, 1.42, 0];
      const bild = {
        ort: o, blick: bl, fov: hoch ? 34 : 35, fokus: Math.hypot(o[0], o[2]) - 1.3, unschaerfe: 0.15, nebel: { farbe: '#e9dfd4', nah: 14, fern: 520 }, himmel: { zenit: '#ccd0d2', glut: 0.7, wolken: 0.7 },
        sonne: { richtung: [-0.74, 0.56, 0.42], farbe: '#ffe0c0', staerke: 2.7 }, umgebung: 0.86, schatten: { mitte: [-3, 1, -9], radius: 24 }, ao: { radius: 0.8, kraft: 1 }, nahfern: [0.2, 2500], kiste: k,
      };
      return n < 1 ? B.mische(B.naht(k, hoch), bild, n) : bild;
    },
  };
}

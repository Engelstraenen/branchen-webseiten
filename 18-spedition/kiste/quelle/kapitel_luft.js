// Kapitel 6 und 7: Das Flugzeug bricht aus der Wolkenwand, die Kamera geht an den Bug, in der nächsten Wolke wird aus dem Himmel das Vorfeld, die Klappe steht offen und die Kiste rollt heraus.
import { BufferAttribute, Color, Group, Mesh, PlaneGeometry, Vector4 } from 'three';
import { misch, stoff, stufe } from './bausatz_b.js';
import { FLUG, flugzeug, LADERAUM } from './modelle_luft.js';
import { hallen, hochlader, palette } from './modelle_rollfeld.js';
import { nassBoden } from './grund.js';

/* ---------- Haufenwolken, Strahl für Strahl ----------
   uForm: Füllung überall (Wand), Abstand der Wolken hinter dem Flugzeug, Tiefe der Decke, Dichte · uZug: Weg der Wolken in m */
const WOLKEN = (schritte, licht) => /* glsl */`
uniform vec4 uForm; uniform vec4 uZug;
float feld(vec3 p,float fein){ vec3 q=p; q.z+=uZug.x; q.x+=uZug.y; vec4 g=texture(uKorn,q/vec3(430.,330.,430.)+vec3(.13,.42,.07)), m=texture(uKorn,q/171.+.37); float hoch=(p.y+uForm.z)/62.; float seite=smoothstep(8.,95.,abs(p.x-6.));
  float c=.33-.56*hoch+.52*seite-.16*max(hoch,0.)*hoch; float frei=1.-smoothstep(.55,1.55,length(vec2(p.x/40.,(p.y-7.)/17.))); c-=2.6*frei*smoothstep(uForm.y-55.,uForm.y+10.,p.z); c+=uForm.x*2.2;
  float f=g.r*.62+g.a*.55+m.r*.36+m.a*.20-.92+c; if(f<-.30) return 0.; if(fein>.5){ vec4 k=texture(uKorn,q/61.+.6); f-=(1.-k.r)*.36+(1.-k.g)*.17; if(fein>1.5) f-=(1.-texture(uKorn,q/27.+.2).g)*.17; } else f-=.24; return smoothstep(.0,.13,f); }
vec4 strahl(vec3 ro,vec3 rd,float ende,float wurf,out float weit){ weit=0.; float a=0.,s=0.; vec3 F=vec3(0.); float T0=4., T1=min(ende,560.); float cs=dot(rd,uSonne), hg=.55+.75*pow(max(cs,0.),6.); vec3 oben=himmel(vec3(rd.x*.3,.8,-.5)), rand=himmel(rd);
  for(int i=0;i<${schritte};i++){ float k0=(float(i)+.2+wurf*.6)/${schritte}., k=k0*k0*.8+k0*.2; float dk=(2.*k0*.8+.2)/${schritte}.; float t=T0+(560.-T0)*k; if(t>T1||a>.985) break; float dt=560.*dk; vec3 p=ro+rd*t; float d=feld(p,t<260.?2.:1.); if(d<.004) continue; float da=1.-exp(-d*dt*uForm.w); da*=smoothstep(0.,3.,ende-t+.5);
    float tau=0.; ${licht > 1 ? 'tau+=feld(p+uSonne*9.,1.)*13.+feld(p+uSonne*30.,0.)*26.;' : 'tau+=feld(p+uSonne*16.,0.)*32.;'} float li=exp(-tau*.085)*.82+exp(-tau*.018)*.18; if(uForm.x>.01){ vec3 q=p; q.z+=uZug.x; q.x+=uZug.y; vec4 w=texture(uKorn,q/210.+.21), w2=texture(uKorn,q/70.+.5); li=mix(li,.34+.62*smoothstep(.30,.72,w.r*.62+w2.g*.38),clamp(uForm.x*2.4,0.,1.)*.85); } float pulver=1.-.38*exp(-d*3.2); float boden=clamp(.5+.5*(p.y+46.)/70.,0.,1.);
    vec3 c=oben*mix(vec3(.245,.255,.275),vec3(.42,.425,.445),boden)+uGlut*vec3(.98,1.,1.02)*li*pulver*(.98+hg*.55); c=mix(c,rand,clamp(dunst(ro,p)*.62,0.,1.)); F+=(1.-a)*da*c; s+=(1.-a)*da*t; a+=(1.-a)*da; }
  weit=a>0.?s/a:0.; return vec4(F,a); }`;

export function baueLuft(B) {
  const g = new Group(), feld = new Group(), S = B.anschliessen(stoff({})), u = (v) => ({ value: v }), netz = (geo, wo = feld) => { const o = new Mesh(geo, S); o.castShadow = o.receiveShadow = true; wo.add(o); return o; };
  const gegen = u(new Color()), f = flugzeug({ B, gegen }); g.add(f, feld);
  // Vorfeld
  const bg = new PlaneGeometry(1, 1, 60, 60); bg.rotateX(-Math.PI / 2); { const p = bg.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i) * 2, z = p.getZ(i) * 2; p.setXYZ(i, Math.sign(x) * Math.abs(x) ** 3 * 1600, 0, Math.sign(z) * Math.abs(z) ** 3 * 1600); } bg.setAttribute('position', new BufferAttribute(p.array, 3)); }
  feld.add(B.netz(bg, nassBoden(B), { wirft: false, immer: true })); const lader = netz(hochlader()), pal = netz(palette()); netz(hallen()); lader.position.y = FLUG.boden + 0.13; const DECK = FLUG.boden + 0.13;
  const form = u(new Vector4(0, -20, 14, 0.05)), zug = u(new Vector4()), wolken = B.raum({ code: WOLKEN(B.klein ? 44 : 56, B.klein ? 1 : 2), uniforms: { uForm: form, uZug: zug } });

  const flugsicht = (hoch) => (hoch ? { ort: [1.6, 7.6, 104], blick: [0.4, 7.2, 0], fov: 60, versatz: [0, 0.10] } : { ort: [1.6, 7.4, 74], blick: [0.3, 7.6, 0], fov: 39.5, versatz: [0.03, 0.0] });
  const nahsicht = (hoch) => (hoch ? { ort: [2.2, 6.2, 52], blick: [0.2, 5.9, 20], fov: 52, versatz: [0, 0.08] } : { ort: [3.2, 5.8, 49], blick: [0.3, 6, 20], fov: 34, versatz: [0.03, 0] });
  const ladesicht = (hoch) => (hoch ? { ort: [0.55, DECK + 1.75, 38.9], blick: [0.0, DECK + 1.18, 27], fov: 50, versatz: [0, 0.18] } : { ort: [0.75, DECK + 1.36, 35.9], blick: [0.06, DECK + 1.02, 27], fov: 37, versatz: [0.04, 0.0] });
  const LUFT = { nebel: { farbe: '#f0e4d8', nah: 120, fern: 900 }, himmel: { zenit: '#dcd8d3', glut: 0.9, wolken: 0 }, sonne: { richtung: [0.74, 0.50, 0.30], farbe: '#ffdcb4', staerke: 2.6 }, umgebung: 0.50, schatten: { mitte: [0, 6, 4], radius: 36 }, ao: { radius: 1.4, kraft: 1 }, nahfern: [0.3, 3000], fokus: 60, unschaerfe: 0 };
  const PLATZ = { nebel: { farbe: '#eae1d9', nah: 45, fern: 420 }, himmel: { zenit: '#d9d8d5', glut: 0.9, wolken: 0.5 }, sonne: { richtung: [-0.70, 0.42, 0.55], farbe: '#ffd9ae', staerke: 2.6 }, umgebung: 0.82, schatten: { mitte: [0, 5, 28], radius: 13 }, ao: { radius: 0.7, kraft: 1.1 }, nahfern: [0.2, 3000], fokus: 9.5, unschaerfe: 0.12 };

  function setze(T, z, hoch) {
    const unten = T >= 6.71; f.userData.schaufeln(unten ? 0.3 : z * 5.5); f.userData.raeder(unten); feld.visible = unten; wolken.uniforms.uZug.value.set(z * 9, z * 1.2, 0, 0); let o;
    if (!unten) {
      const her = 1 - stufe(5.66, 6, T), nah = stufe(6.45, 6.71, T); f.position.set(0.7 * Math.sin(z * 0.31) * (1 - nah), misch(0, -16, her) + 0.5 * Math.sin(z * 0.42), -70 * her + 1.2 * Math.sin(z * 0.27)); f.rotation.set(-0.02 - 0.05 * her, 0.012 * Math.sin(z * 0.23), 0.02 * Math.sin(z * 0.36)); f.userData.klappe(0);
      o = { ...LUFT, ...B.mische(flugsicht(hoch), nahsicht(hoch), nah) }; o.schatten = { mitte: [f.position.x, f.position.y + 6, f.position.z + 4], radius: 36 };
      form.value.set(0.8 * (1 - stufe(5.64, 5.90, T)) ** 2 + 0.9 * stufe(6.55, 6.71, T), misch(-22, 60, Math.max(her, stufe(6.5, 6.71, T))), 14, 0.17); o.schleier = Math.max(1 - stufe(5.64, 5.70, T), stufe(6.64, 6.71, T)); o.raum = [wolken];
    } else {
      f.position.set(0, 0, 0); f.rotation.set(0, 0, 0); f.userData.klappe(stufe(6.74, 6.95, T)); const an = stufe(6.72, 7, T), roll = stufe(7.45, 7.72, T);
      const A = ladesicht(hoch), Q = { ...A, ort: [A.ort[0] + 0.5, A.ort[1] + 1.1, A.ort[2] + 9], blick: [A.blick[0], A.blick[1] + 0.4, A.blick[2]] }; let sicht = B.mische(Q, A, an); const rollt = misch(misch(21.6, 25.9, stufe(6.80, 7.05, T)), 29.4, roll) + 0.05 * Math.sin(z * 0.25) * (1 - roll), KORT = [0, DECK + 0.11, rollt];
      pal.position.set(0, DECK, rollt); o = { ...PLATZ, ...sicht, kiste: { ort: KORT, drehung: 0 }, spiegel: 0, schleier: 1 - stufe(6.71, 6.84, T) }; form.value.set(0, 0, 0, 0);
      o.tor = { ecke: [-2.35, FLUG.boden, LADERAUM.vorn + 0.05], breite: [4.7, 0, 0], hoehe: [0, 3.1, 0], nach: [0, 0, 1], innen: [[-3.2, FLUG.boden - 0.15, LADERAUM.hinten - 0.1], [3.2, 7.44, LADERAUM.vorn + 0.02]], licht: '#e9e4de', staerke: 0.21 };
      if (T > 7.45) { const n = B.naht({ ort: KORT, drehung: 0 }, hoch); sicht = B.mische(o, n, stufe(7.47, 7.72, T)); const tor = o.tor; o = { ...sicht, kiste: o.kiste, tor: T < 7.7 ? tor : null, spiegel: T < 7.7 ? 0 : null, schleier: stufe(7.56, 7.72, T), raum: null }; }
    }
    gegen.value.setScalar(unten ? 0.18 : 0.10); return o;
  }
  return { gruppe: g, raeume: [wolken], spiegelt: true, setze };
}

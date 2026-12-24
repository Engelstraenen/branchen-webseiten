// Figuren: ein Netz, viele Leute. Gang, Tanz und Gesten laufen im Vertex-Shader.
import { BufferAttribute, CapsuleGeometry, Color, DynamicDrawUsage, InstancedBufferAttribute, InstancedMesh, MeshDepthMaterial, MeshStandardMaterial, RGBADepthPacking, SphereGeometry, Matrix4 } from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { rund, zufall } from './werk.js';

const OBEN = ['#17171a', '#17171a', '#f4f2ee', '#f4f2ee', '#d7141e', '#8f9ba8', '#3a4a63', '#6c7256', '#c9b79d', '#a9b9d2', '#5a2430', '#e7d9c8', '#2d2f36', '#b7a4c9'];
const HOSE = ['#1b1c20', '#1b1c20', '#2f3f5c', '#4d6687', '#7d93ad', '#c8bda8', '#e7e4dd', '#4c5140', '#2a2a2e'];
const HAUT = ['#f0c9ab', '#e6b793', '#d9a47c', '#c08a62', '#8f5f41', '#6b4530', '#eec3a2'];
const HAAR = ['#1a1412', '#1a1412', '#2c1d15', '#4b3120', '#8a6237', '#c79c5c', '#111113', '#6d2f1c'];
const SCHUH = ['#f4f4f2', '#f4f4f2', '#1a1a1c', '#1a1a1c', '#c7c2b8'];

// Teil: 0 Rumpf, 1 Kopf, 2 Haar, 3/4 Beine, 5/6 Arme. Farbe: 0 oben, 1 Hose, 2 Haut, 3 Haar, 4 Schuh, 5 Ärmel. Frisur 0 = immer
function koerper(grob) {
  const rb = (b, h, t, r, s) => rund(b, h, t, r, grob ? 1 : Math.min(2, s)), kg = (r, w, h, ...a) => new SphereGeometry(r, grob ? 8 : 14, grob ? 6 : 9, ...a), kap = (r, l) => new CapsuleGeometry(r, l, grob ? 1 : 3, grob ? 5 : 8);
  const g = [];
  const t = (geo, teil, farbe, frisur, x, y, z, sx = 1, sy = 1, sz = 1) => {
    let q = geo.index ? geo.toNonIndexed() : geo; q.deleteAttribute('uv'); q.scale(sx, sy, sz); q.translate(x, y, z);
    const n = q.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) a.set([teil, farbe, frisur], i * 3);
    q.setAttribute('aTeil', new BufferAttribute(a, 3)); g.push(q);
  };
  t(rb(0.42, 0.58, 0.25, 0.11, 3), 0, 0, 0, 0, 1.14, 0); t(rb(0.36, 0.26, 0.24, 0.09, 3), 0, 1, 0, 0, 0.84, 0);
  t(kap(0.055, 0.1), 0, 2, 0, 0, 1.45, 0);
  t(kg(0.155, 16, 12), 1, 2, 0, 0, 1.63, 0.005, 0.93, 1.1, 0.98);
  // Frisuren: 1 kurz, 2 lang, 3 Dutt, 4 Kappe
  t(kg(0.17, 16, 10, 0, 6.2832, 0, 1.55), 2, 3, 1, 0, 1.655, -0.02, 0.98, 1.05, 1.02);
  t(kg(0.176, 16, 10, 0, 6.2832, 0, 1.6), 2, 3, 2, 0, 1.65, -0.022, 1, 1.06, 1.02); t(rb(0.31, 0.42, 0.12, 0.055, 2), 2, 3, 2, 0, 1.5, -0.13);
  t(kg(0.172, 16, 10, 0, 6.2832, 0, 1.55), 2, 3, 3, 0, 1.652, -0.022, 0.98, 1.05, 1.02); t(kg(0.08, 10, 8), 2, 3, 3, 0, 1.84, -0.07);
  t(kg(0.174, 16, 8, 0, 6.2832, 0, 1.35), 2, 3, 4, 0, 1.65, -0.01, 1, 1, 1.04); t(rb(0.24, 0.025, 0.17, 0.012, 1), 2, 3, 4, 0, 1.69, 0.2);
  for (const s of [-1, 1]) {
    const b = s < 0 ? 3 : 4, a = s < 0 ? 5 : 6;
    t(kap(0.083, 0.62), b, 1, 0, 0.1 * s, 0.45, 0); t(rb(0.125, 0.1, 0.28, 0.045, 2), b, 4, 0, 0.1 * s, 0.05, 0.045);
    t(kap(0.056, 0.24), a, 5, 0, 0.265 * s, 1.23, 0); t(kap(0.048, 0.24), a, 2, 0, 0.275 * s, 0.98, 0.02);
  }
  return mergeGeometries(g, false);
}

const KOPF = /* glsl */`
  attribute vec3 aTeil; attribute vec3 iOben, iHose, iHaut, iHaar; attribute vec4 iGang, iPose;
  uniform float uZeit, uTakt; varying vec3 vKleid;
  mat3 kippX(float a){ float c=cos(a),s=sin(a); return mat3(1.,0.,0., 0.,c,s, 0.,-s,c); }
  mat3 kippZ(float a){ float c=cos(a),s=sin(a); return mat3(c,s,0., -s,c,0., 0.,0.,1.); }
  // iGang: x Schrittphase, y Schrittweite 0..1, z Frisur, w Schuhton · iPose: x Tanz, y rechter Arm, z linker Arm, w Saat
  void haltung(inout vec3 p, inout vec3 n){
    float t=aTeil.x, tanz=iPose.x, saat=iPose.w*6.2832; mat3 m=mat3(1.);
    float takt=uTakt*3.14159*2.+saat*.12;
    if(aTeil.z>.5 && abs(aTeil.z-iGang.z)>.5){ p=vec3(0.,1.6,0.); return; }
    if(t>2.5){
      float seite=(t<3.5||(t>4.5&&t<5.5))?-1.:1.; vec3 a; float w=0., z=0.;
      if(t<4.5){ a=vec3(.1*seite,.86,0.); w=sin(iGang.x+(seite>0.?3.14159:0.))*.58*iGang.y; w+=tanz*sin(takt*.5+(seite>0.?3.14:0.))*.16; z=.03*seite; }
      else { a=vec3(.25*seite,1.38,0.); w=-sin(iGang.x+(seite>0.?3.14159:0.))*.46*iGang.y; z=.09*seite;
        float heb=seite>0.?iPose.y:iPose.z; w-=heb; w-=tanz*(.9+.8*sin(saat*3.+seite)+.35*sin(takt+saat+seite)); z+=tanz*.22*seite; }
      m=kippZ(z)*kippX(w); p=m*(p-a)+a; n=m*n;
    }
    if(t<2.5||t>4.5){ float s=(1.-iGang.y)*.035*sin(uZeit*1.15+saat)+tanz*.10*sin(takt*.5+saat); mat3 k=kippZ(s); vec3 h=vec3(0.,.85,0.); p=k*(p-h)+h; n=k*n;
      if(t>.5&&t<2.5){ mat3 b=kippX(tanz*.16*sin(takt+saat)+(1.-iGang.y)*.10*sin(uZeit*.7+saat*2.)); h=vec3(0.,1.45,0.); p=b*(p-h)+h; n=b*n; } }
    p.y+=iGang.y*.035*abs(cos(iGang.x))+tanz*.07*abs(sin(takt*.5+saat*.5));
  }`;
const FARBE = /* glsl */`
  float f=aTeil.y; vec3 schuh=mix(vec3(.02),vec3(.86),iGang.w);
  vKleid = f<.5?iOben: f<1.5?iHose: f<2.5?iHaut: f<3.5?iHaar: f<4.5?schuh: (iPose.w>.45?iOben:iHaut);`;

export class Leute {
  constructor(max, uhr, { schatten = true, grob = false, raumlicht = false } = {}) {
    this.max = max;
    const g = koerper(grob); this.fest = {};
    const neu = (n) => { const a = new InstancedBufferAttribute(new Float32Array(max * n), n); a.setUsage(DynamicDrawUsage); return a; };
    for (const [k, n] of [['iOben', 3], ['iHose', 3], ['iHaut', 3], ['iHaar', 3], ['iGang', 4], ['iPose', 4]]) { this[k] = neu(n); g.setAttribute(k, this[k]); }
    this.uBunt = { value: 1 }; this.uLicht = { value: 0 }; if (raumlicht) g.setAttribute('iLicht', this.iLicht = neu(3));
    const haken = (farbig) => (s) => {
      s.uniforms.uZeit = uhr.zeit; s.uniforms.uTakt = uhr.takt; s.uniforms.uBunt = this.uBunt; s.uniforms.uLicht = this.uLicht;
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying float vDa;' + KOPF + (raumlicht && farbig ? 'attribute vec3 iLicht; varying vec3 vRaum;' : ''))
        .replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nvec3 pP=position; haltung(pP,objectNormal);' + (farbig ? FARBE + (raumlicht ? 'vRaum=iLicht*(.55+.45*smoothstep(.2,1.7,pP.y))*(.72+.28*sin(uTakt*6.2832+iPose.w*2.));' : '') : ''))
        .replace('#include <begin_vertex>', (raumlicht ? 'vDa=1.;' : 'vec3 wo=instanceMatrix[3].xyz; vDa=wo.z>24.&&wo.z<29.6?smoothstep(30.65,31.4,wo.x):1.;') + (farbig ? 'vec3 transformed=pP;' : 'vec3 nN=vec3(0.,1.,0.); vec3 transformed=position; haltung(transformed,nN);'));
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vDa;').replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nif(vDa<.999&&fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))>=vDa) discard;');
      if (farbig) s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vKleid; uniform float uBunt;' + (raumlicht ? 'varying vec3 vRaum; uniform float uLicht;' : ''))
        .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>' + (raumlicht ? '\ntotalEmissiveRadiance += (diffuseColor.rgb*.7+.12)*vRaum*uLicht;' : ''))
        .replace('#include <color_fragment>', '#include <color_fragment>\nfloat grau=dot(vKleid,vec3(.3,.59,.11)); diffuseColor.rgb=mix(vec3(mix(grau,.62,.35)),vKleid,uBunt);');
    };
    const m = new MeshStandardMaterial({ roughness: 0.78 }); m.onBeforeCompile = haken(true); m.customProgramCacheKey = () => 'leute' + raumlicht;
    this.netz = new InstancedMesh(g, m, max); this.netz.instanceMatrix.setUsage(DynamicDrawUsage); this.netz.frustumCulled = false; this.netz.castShadow = schatten; this.netz.receiveShadow = true;
    const d = new MeshDepthMaterial({ depthPacking: RGBADepthPacking }); d.onBeforeCompile = haken(false); d.customProgramCacheKey = () => 'leuteTiefe'; this.netz.customDepthMaterial = d;
    this.netz.count = 0; this.r = zufall(7);
  }
  // Aussehen würfeln
  kleiden(i, wer = null) {
    const r = this.r, w = (l) => new Color(l[Math.floor(r() * l.length)]);
    const o = wer === 'tuer' ? new Color('#0e0e10') : w(OBEN), h = wer === 'tuer' ? new Color('#0e0e10') : w(HOSE);
    this.iOben.set(o.toArray(), i * 3); this.iHose.set(h.toArray(), i * 3); this.iHaut.set(w(HAUT).toArray(), i * 3); this.iHaar.set((wer === 'tuer' ? new Color('#151211') : w(HAAR)).toArray(), i * 3);
    const z = r(), fr = wer === 'tuer' ? 1 : z < 0.42 ? 1 : z < 0.76 ? 2 : z < 0.88 ? 3 : 4;
    this.iGang.setXYZW(i, 0, 0, fr, new Color(SCHUH[Math.floor(r() * SCHUH.length)]).r > 0.3 && wer !== 'tuer' ? 1 : 0);
    this.iPose.setXYZW(i, 0, 0, 0, wer === 'tuer' ? 0.9 : r());
    for (const k of ['iOben', 'iHose', 'iHaut', 'iHaar']) this[k].needsUpdate = true;
    return fr === 2 || fr === 3 ? 0.95 + r() * 0.05 : 0.99 + r() * 0.07;
  }
  beleuchten(i, farbe) { this.iLicht.set(new Color(farbe).lerp(new Color('#ffffff'), 0.25).toArray(), i * 3); }
  setzen(i, x, y, z, dreh, g) {
    const c = Math.cos(dreh) * g, s = Math.sin(dreh) * g, a = this.netz.instanceMatrix.array, j = i * 16;
    a[j] = c; a[j + 1] = 0; a[j + 2] = -s; a[j + 3] = 0; a[j + 4] = 0; a[j + 5] = g; a[j + 6] = 0; a[j + 7] = 0; a[j + 8] = s; a[j + 9] = 0; a[j + 10] = c; a[j + 11] = 0; a[j + 12] = x; a[j + 13] = y; a[j + 14] = z; a[j + 15] = 1;
  }
  gang(i, phase, weite) { const a = this.iGang.array; a[i * 4] = phase; a[i * 4 + 1] = weite; }
  pose(i, tanz, rechts, links) { const a = this.iPose.array; a[i * 4] = tanz; a[i * 4 + 1] = rechts; a[i * 4 + 2] = links; }
  fertig() { this.netz.instanceMatrix.needsUpdate = this.iGang.needsUpdate = this.iPose.needsUpdate = true; }
}
export { Matrix4 };

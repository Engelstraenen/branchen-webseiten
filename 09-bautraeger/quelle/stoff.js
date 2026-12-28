// Materialien: ein gemeinsamer Umbau des Standardmaterials (Normale + Rauheit in einer Textur, grossflaechige Verwitterung, Wuchs, Dunkel im Hausinneren)
import { T } from './geo.js'
export const U = { uP: { value: 0 }, uZeit: { value: 0 }, uDach: { value: 0 } }
const lader = new T.TextureLoader(), roh = {}, warte = []
export const V = '?v=1'
export let maxA = 8; export const setzeA = a => { maxA = a }
export function bild(n, farbe) {
  if (roh[n]) return roh[n]
  const t = roh[n] = new T.Texture(); t.wrapS = t.wrapT = T.RepeatWrapping; t.colorSpace = farbe ? T.SRGBColorSpace : T.NoColorSpace; t.anisotropy = maxA
  warte.push(new Promise((ok, nein) => lader.load(`tex/${n}.webp${V}`, q => { t.image = q.image; t.needsUpdate = true; ok() }, undefined, nein))); return t
}
export const geladen = () => Promise.all(warte)
const RAUSCH = `float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}`
export { RAUSCH }
const MITTEL = { beton: [.364, .345, .305], decke: [.405, .385, .34], erde: [.387, .294, .191], lack: [.734, .723, .711], holz: [.704, .573, .436], rost: [.099, .064, .041] }
const WU_KOPF = 'attribute vec4 wuchs;uniform float uP,uEnde;', WU = `float wg=smoothstep(wuchs.w,wuchs.w+.11,uP)*(1.-smoothstep(uEnde,uEnde+.1,uP));if(wuchs.w<-90.)wg=1.-smoothstep(uEnde,uEnde+.1,uP);transformed=mix(wuchs.xyz,transformed,wg);if(wg<=0.)transformed=vec3(0.,-300.,0.);`
/** opt: map, nr, mass (Meter je Kachel), farbe, rauh, metall, norm, makro, haus (Tiefe im Rohbau dunkel), wuchs, ende, innen (Zusatz-GLSL auf diffuseColor/roughnessFactor) */
export function stoff(o) {
  if (o.glatt) { const c = new T.Color(o.farbe ?? '#fff'), m = MITTEL[o.map]; o = { ...o, innen: `diffuseColor.rgb=mix(vec3(${[c.r * m[0], c.g * m[1], c.b * m[2]].map(v => v.toFixed(4))}),diffuseColor.rgb,${(1 - o.glatt).toFixed(3)});` + (o.innen ?? '') } }
  const m = new T.MeshStandardMaterial({ color: o.farbe ?? '#ffffff', roughness: o.rauh ?? 1, metalness: o.metall ?? 0, vertexColors: true, envMapIntensity: o.env ?? 1 }), s = 1 / (o.mass ?? 1)
  const kach = t => { if (s === 1) return t; const k = t.clone(); k.repeat.set(s, s); k.source = t.source; warte.push(Promise.all(warte.slice()).then(() => { k.image = t.image; k.needsUpdate = true })); return k }
  if (o.map) m.map = kach(bild(o.map, true)); if (o.nr) { m.normalMap = kach(bild(o.nr)); m.normalScale.setScalar(o.norm ?? 1); m.defines.USE_PACKED_NORMALMAP = '' }
  if (o.doppel) m.side = T.DoubleSide; if (o.schnitt) { m.alphaTest = o.schnitt; m.alphaToCoverage = true } if (o.durch) { m.transparent = true; m.opacity = o.durch; m.depthWrite = false }
  const ende = { value: o.ende ?? 99 }; m.userData = { wuchs: !!o.wuchs, ende }
  m.customProgramCacheKey = () => [o.nr ? 1 : 0, o.makro ?? 0, o.haus ? 1 : 0, o.wuchs ? 1 : 0, o.innen ?? '', o.kopf ?? '', o.vert ?? '', o.licht ?? ''].join('|')
  m.onBeforeCompile = q => {
    Object.assign(q.uniforms, U, { uEnde: ende }, o.uniforms || {})
    q.vertexShader = q.vertexShader.replace('#include <common>', `#include <common>\nvarying vec3 vWelt;varying vec3 vOrt;varying vec3 vWN;${o.wuchs ? WU_KOPF : ''}${o.vkopf ?? ''}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>\nvOrt=position;${o.wuchs ? WU : ''}${o.vert ?? ''}`)
      .replace('#include <project_vertex>', `#include <project_vertex>\n#ifdef USE_INSTANCING\nvWelt=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;vWN=mat3(modelMatrix)*mat3(instanceMatrix)*objectNormal;\n#else\nvWelt=(modelMatrix*vec4(transformed,1.)).xyz;vWN=mat3(modelMatrix)*objectNormal;\n#endif`)
    let f = q.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vWelt;varying vec3 vOrt;varying vec3 vWN;uniform float uP,uZeit,uDach;${RAUSCH}\n${o.kopf ?? ''}`)
    if (o.nr) f = f.replace('#include <roughnessmap_fragment>', 'float roughnessFactor=roughness*texture2D(normalMap,vNormalMapUv).b*1.12;')
    f = f.replace('#include <metalnessmap_fragment>', `#include <metalnessmap_fragment>\n${o.makro ? `{float mk=vn(vWelt*.37)*.5+vn(vWelt*1.3+7.)*.3+vn(vWelt*5.1)*.2;diffuseColor.rgb*=1.+${o.makro.toFixed(3)}*(mk-.5)*2.;}` : ''}${o.innen ?? ''}`)
    if (o.haus) f = f.replace('#include <aomap_fragment>', `#include <aomap_fragment>\n{vec2 hq=vec2(11.05,0.);vec3 w=vWelt;float ti=min(min(13.45-abs(w.x),11.05-abs(w.z)),uDach-w.y);float ha=ti>0.?mix(1.,.085,1.-exp(-max(ti-.2,0.)*.62)):1.;float gr=w.y<-.02?mix(1.,.45,smoothstep(0.,-6.4,w.y)):1.;reflectedLight.indirectDiffuse*=ha*gr;reflectedLight.indirectSpecular*=ha*gr;}`)
    if (o.licht) f = f.replace('#include <lights_fragment_end>', `#include <lights_fragment_end>\n${o.licht}`)
    q.fragmentShader = f
  }
  if (o.wuchs || o.vert) {
    const d = new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking, side: T.DoubleSide }); if (o.schnitt) { d.map = m.map; d.alphaTest = o.schnitt }
    d.onBeforeCompile = q => { Object.assign(q.uniforms, U, { uEnde: ende }, o.uniforms || {}); q.vertexShader = q.vertexShader.replace('#include <common>', `#include <common>\n${o.wuchs ? WU_KOPF : ''}${(o.vkopf ?? '').replace(/varying[^;]*;/g, '')}`).replace('#include <begin_vertex>', `#include <begin_vertex>\n${o.wuchs ? WU : ''}${o.vertTiefe ?? o.vert ?? ''}`) }
    d.customProgramCacheKey = () => 'd' + (o.wuchs ? 1 : 0) + (o.vertTiefe ?? o.vert ?? ''); m.userData.tiefe = d
  }
  return m
}

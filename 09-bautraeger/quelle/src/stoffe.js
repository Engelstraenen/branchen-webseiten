// Oberflaechen: eingebackenes Licht (3 Kanaele) x Schema-Farben, dazu Spiegelung aus der Studiokarte und feine Gebrauchsspuren
import * as T from 'three'
import { karte } from './licht.js'
export const U = { uMitte: { value: new T.Vector3() }, uBleich: { value: .45 }, uRaum: { value: .3 }, uSpiegel: { value: .85 }, uL: { value: new T.Color(1, 1, 1) }, uW0: { value: new T.Color() }, uW1: { value: new T.Color() }, uB0: { value: new T.Color() }, uB1: { value: new T.Color() }, uKante: { value: -1 }, uHoehe: { value: 1000 }, uK: { value: null }, uN: { value: null }, uZeichen: { value: null }, uDruck: { value: new T.Color() }, uRohrZeichen: { value: null }, uTraegerZeichen: { value: null } }
/** Rauschkarten, kachelbar: K = Korn, Wolke, Poren, Kratzer · N = Normale Beton (rg), Normale Lack/Guss (ba) */
export function rauschkarten(gl) {
  const S = 512, zuf = (() => { let s = 9; return () => (s = (s * 16807) % 2147483647) / 2147483647 })()
  const schicht = p => { const g = new Float32Array(p * p); for (let i = 0; i < g.length; i++) g[i] = zuf(); return (x, y) => { const a = x * p / S, b = y * p / S, i = Math.floor(a), j = Math.floor(b), u = a - i, v = b - j, s = u * u * (3 - 2 * u), t = v * v * (3 - 2 * v), q = (m, n) => g[(n % p) * p + m % p]; return (q(i, j) * (1 - s) + q(i + 1, j) * s) * (1 - t) + (q(i, j + 1) * (1 - s) + q(i + 1, j + 1) * s) * t } }
  const fbm = (p, o) => { const l = Array.from({ length: o }, (_, i) => schicht(p << i)); return (x, y) => { let a = .5, s = 0, n = 0; for (const f of l) { s += a * f(x, y); n += a; a *= .55 } return s / n } }
  const korn = fbm(64, 3), wolke = fbm(4, 6), guss = fbm(20, 4), haut = fbm(28, 2), h = new Float32Array(S * S), g = new Float32Array(S * S), po = new Float32Array(S * S), kr = new Float32Array(S * S)
  for (let n = 0; n < 900; n++) { const x = zuf() * S, y = zuf() * S, r = .7 + 4.2 * zuf() ** 7, e = .8 + .5 * zuf(); for (let j = -8; j <= 8; j++) for (let i = -8; i <= 8; i++) { const d = Math.hypot(i * e, j) / r; if (d < 1.4) { const k = ((y + j + S) % S | 0) * S + ((x + i + S) % S | 0); po[k] = Math.max(po[k], 1 - T.MathUtils.smoothstep(d, .55, 1.4)) } } }
  for (let n = 0; n < 150; n++) { let x = zuf() * S, y = zuf() * S, w = (zuf() - .5) * 1.1 + (zuf() < .3 ? 1.5 : 0); const l = 20 + 130 * zuf() ** 2, st = .25 + .75 * zuf(); for (let i = 0; i < l; i++) { x += Math.cos(w); y += Math.sin(w); w += (zuf() - .5) * .012; const k = ((y + 9 * S) % S | 0) * S + ((x + 9 * S) % S | 0); kr[k] = Math.max(kr[k], st * Math.sin(i / l * Math.PI)) } }
  const K = new Uint8Array(S * S * 4), M = new Uint8Array(S * S * 4); for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const i = y * S + x, a = korn(x, y), b = wolke(x, y); h[i] = a * .55 + b * .9 - po[i] * 1.5; g[i] = haut(x, y); K[i * 4] = a * 255; K[i * 4 + 1] = T.MathUtils.clamp((b - .5) * 1.9 + .5, 0, 1) * 255; K[i * 4 + 2] = po[i] * 255; K[i * 4 + 3] = kr[i] * 255 }
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const i = y * S + x, x1 = y * S + (x + 1) % S, x0 = y * S + (x + S - 1) % S, y1 = ((y + 1) % S) * S + x, y0 = ((y + S - 1) % S) * S + x, e = (v, k) => T.MathUtils.clamp(127.5 - v * k, 0, 255); M[i * 4] = e(h[x1] - h[x0], 150); M[i * 4 + 1] = e(h[y1] - h[y0], 150); M[i * 4 + 2] = e(g[x1] - g[x0], 420); M[i * 4 + 3] = e(g[y1] - g[y0], 420) }
  const tex = d => { const t = new T.DataTexture(d, S, S, T.RGBAFormat); t.wrapS = t.wrapT = T.RepeatWrapping; t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter; t.magFilter = T.LinearFilter; t.anisotropy = 8; t.needsUpdate = true; return t }; U.uK.value = tex(K); U.uN.value = tex(M)
}
/** Schriftzug auf Deckel und Blech, als Maske gezeichnet */
export function beschriften(schrift, name = 'HAKENHÖHE', last = '12 t', dehn = 1) {
  const c = document.createElement('canvas'), W = 1024, H = 1536, P = W / .44; c.width = W; c.height = H; const x = c.getContext('2d', { willReadFrequently: true }), Y = y => (.2175 - y) * P; x.fillStyle = '#000'; x.fillRect(0, 0, W, H); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'alphabetic'
  const g = .036 * P; x.font = schrift.replace('$', Math.round(g / .72)); const R = .088 * P, z = [...name], b = z.map(k => x.measureText(k).width * 1.05), s = b.reduce((a, v) => a + v, 0); let w = -s / 2 / R; z.forEach((k, i) => { w += b[i] / 2 / R; x.save(); x.translate(W / 2, Y(0)); x.rotate(w); x.fillText(k, 0, -R); x.restore(); w += b[i] / 2 / R })
  const h = .062 * P; x.font = schrift.replace('$', Math.round(h / .72)); const br = x.measureText(last).width, m = Math.min(1, .142 * P / br); x.save(); x.translate(W / 2, Y(-.272)); x.scale(m, m); x.fillText(last, 0, 0); x.restore()
  const t = new T.CanvasTexture(c); t.colorSpace = T.NoColorSpace; t.anisotropy = 8; U.uZeichen.value = t
  const d = document.createElement('canvas'); d.width = 1024; d.height = 256; const y = d.getContext('2d'); y.fillStyle = '#000'; y.fillRect(0, 0, 1024, 256); y.fillStyle = '#fff'; y.textBaseline = 'alphabetic'; y.font = schrift.replace('$', 128); const f = Math.min(1, 900 / y.measureText('DN 1000').width); y.save(); y.scale(f, 1); y.fillText('DN 1000', 10, 122); y.restore(); y.font = schrift.replace('$', 62); y.fillText('2.270 kg', 12, 212); const e = new T.CanvasTexture(d); e.colorSpace = T.NoColorSpace; e.anisotropy = 8; U.uRohrZeichen.value = e
  const g2 = document.createElement('canvas'); g2.width = 1024; g2.height = 172; const v = g2.getContext('2d'); v.fillStyle = '#000'; v.fillRect(0, 0, 1024, 172); v.fillStyle = '#fff'; v.textBaseline = 'alphabetic'; v.font = schrift.replace('$', 104); const tx = 'HEB 360  POS 14', q = Math.min(1, 1000 / v.measureText(tx).width); v.scale(q, 1); v.fillText(tx, 10, 124); const o = new T.CanvasTexture(g2); o.colorSpace = T.NoColorSpace; o.anisotropy = 8; U.uTraegerZeichen.value = o
}
export function studio(r, breite) {
  const t = new T.DataTexture(karte(breite, breite / 2, 4), breite, breite / 2, T.RGBAFormat, T.FloatType); t.mapping = T.EquirectangularReflectionMapping; t.magFilter = t.minFilter = T.LinearFilter; t.colorSpace = T.LinearSRGBColorSpace; t.needsUpdate = true
  const h = new T.DataTexture(new Uint16Array(t.image.data.length), breite, breite / 2, T.RGBAFormat, T.HalfFloatType); for (let i = 0; i < t.image.data.length; i++) h.image.data[i] = T.DataUtils.toHalfFloat(t.image.data[i]); h.mapping = t.mapping; h.magFilter = h.minFilter = T.LinearFilter; h.colorSpace = T.LinearSRGBColorSpace; h.needsUpdate = true
  const p = new T.PMREMGenerator(r), z = p.fromEquirectangular(h); h.dispose(); p.dispose(); return z.texture
}
const KOPF = `
uniform vec3 uL,uW0,uW1,uB0,uB1,uDruck; uniform float uBleich,uRaum,uSpiegel,uKante,uHoehe; uniform sampler2D uK,uN,uZeichen,uRohrZeichen,uTraegerZeichen;
varying float vTon;centroid varying vec4 vLicht; centroid varying vec3 vOffen; varying vec3 vOrt,vWelt; varying vec2 vM;
vec3 mische(vec3 e){float k=smoothstep(uKante-.30,uKante+.30,gl_FragCoord.y/uHoehe);return e.r*uL+e.g*mix(uW1,uW0,k)+e.b*mix(uB1,uB0,k);}
vec3 eigen(){vec3 q=vLicht.rgb*vLicht.rgb*4.;q.r*=clamp(1.+dot(vWelt,vec3(-.55,.55,.35))*uRaum*1.9,.45,1.6);vec3 z=mische(q);return mix(z,vec3(dot(z,vec3(.3,.55,.15))),uBleich);}
float offenheit(vec3 R,float rauh){float ao=vLicht.a,av=acos(sqrt(clamp(1.-ao,0.,1.))),as=rauh*1.1+.10,be=acos(clamp(dot(normalize(vOffen),R),-1.,1.)),s=1.-smoothstep(av-as,av+as,be);return mix(s,1.,smoothstep(.80,.985,ao));}
mat3 rahmen(vec2 uv,vec3 n){vec3 p=-vViewPosition,q0=dFdx(p),q1=dFdy(p);vec2 s0=dFdx(uv),s1=dFdy(uv);vec3 a=cross(q1,n),b=cross(n,q0),t=a*s0.x+b*s1.x,c=a*s0.y+b*s1.y;float d=max(dot(t,t),dot(c,c)),k=d==0.?0.:inversesqrt(d);return mat3(t*k,c*k,n);}
vec2 dreh(vec2 u){return vec2(u.x*.8-u.y*.6,u.x*.6+u.y*.8);}
`
/** farbe/rauh/norm: GLSL-Schnipsel, arbeiten auf diffuseColor, roughnessFactor, metalnessFactor, N2 (Normale im Raster) */
export function stoff(o, gebacken = true) {
  const { haut = '', vor = '', deckung, ...p } = o, m = new T.MeshPhysicalMaterial(p); m.defines = { ...m.defines }
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, U, o.u || {})
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aLicht;attribute vec4 aOffen;attribute vec2 aM;uniform vec3 uMitte;centroid varying vec4 vLicht;centroid varying vec3 vOffen;varying vec3 vOrt,vWelt;varying vec2 vM;varying float vTon;').replace('#include <begin_vertex>', `#include <begin_vertex>\nvLicht=aLicht;vOffen=${gebacken ? '(modelMatrix*vec4(aOffen.xyz,0.)).xyz' : 'normalize(mat3(modelMatrix)*normal)'};vOrt=position;vWelt=(modelMatrix*vec4(position,1.)).xyz-uMitte;vM=aM;vTon=aOffen.w;`)
    let f = s.fragmentShader.replace('#include <envmap_physical_pars_fragment>', KOPF + vor + T.ShaderChunk.envmap_physical_pars_fragment.replace('envMapRotation * reflectVec','envMapRotation * normalize(reflectVec+vWelt*uSpiegel)').replaceAll('envMapColor.rgb * envMapIntensity', 'mische(envMapColor.rgb)*envMapIntensity'))
    f = f.replace('#include <normal_fragment_maps>', `vec3 N0=normal;vec2 nn=vec2(0.);float decke=1.;\n${haut}\nnormal=normalize(rahmen(vM,N0)*vec3(nn,1.));vec3 Vz=normalize(vViewPosition);normal=normalize(normal+Vz*max(0.,.10-dot(normal,Vz)));N0=normalize(N0+Vz*max(0.,.10-dot(N0,Vz)));`)
      .replace('#include <clearcoat_normal_fragment_begin>', '#ifdef USE_CLEARCOAT\nvec3 clearcoatNormal=normalize(mix(N0,normal,.45));\n#endif')
      .replace('#include <lights_physical_fragment>', T.ShaderChunk.lights_physical_fragment.replace('material.clearcoat = clearcoat;', 'material.clearcoat = clearcoat*decke;'))
      .replace('#include <lights_fragment_maps>', `
        ${gebacken ? 'vec3 basis=eigen()*PI;' : 'vec3 basis=getIBLIrradiance(N0)*vLicht.a;'}
        irradiance+=basis*clamp(getIBLIrradiance(normal)/max(getIBLIrradiance(N0),vec3(1e-3)),.35,2.2);
        vec3 Rw=transformDirectionByInverseViewMatrix(reflect(-geometryViewDir,normal),viewMatrix);float off=offenheit(Rw,material.roughness);
        vec3 zu=basis/PI*(.10+.55*material.diffuseColor);
        radiance+=mix(zu,getIBLRadiance(geometryViewDir,normal,material.roughness),off);
        #ifdef USE_CLEARCOAT
        vec3 Rc=transformDirectionByInverseViewMatrix(reflect(-geometryViewDir,geometryClearcoatNormal),viewMatrix);clearcoatRadiance+=mix(zu,getIBLRadiance(geometryViewDir,geometryClearcoatNormal,material.clearcoatRoughness),offenheit(Rc,material.clearcoatRoughness));
        #endif`)
    s.fragmentShader = f; m.userData.s = s
  }
  m.customProgramCacheKey = () => (gebacken ? 'g' : 'u') + haut + vor; return m
}
const SATTEL = `vec2 sa=vec2((vM.x-.795)/.115,(vM.y-.15)/.040);float sd=length(sa)+(k1.g-.5)*.16+(texture2D(uK,vM*4.7+.4).g-.5)*.10,blank=smoothstep(1.08,.62,sd);blank*=.94+.06*k2.r;`
const HAKENSTAHL = `vec4 k1=texture2D(uK,vM*3.1),k2=texture2D(uK,dreh(vM)*8.+.2);nn=(texture2D(uN,vM*5.5).ba-.5)*.11;roughnessFactor+=(k1.g-.5)*.16+k2.a*.12;${SATTEL}roughnessFactor=mix(roughnessFactor,.17+k2.a*.2,blank);diffuseColor.rgb*=mix(.92+.16*k1.g,1.12,blank);nn*=1.-blank*.7;`
const LACKHAUT = `
 vec2 w=vM*2.6;vec4 k1=texture2D(uK,w),k2=texture2D(uK,dreh(vM)*7.1+.37);
 nn=(texture2D(uN,vM*9.).ba-.5)*.050;
 roughnessFactor+=(k1.g-.5)*.10+k2.a*.16;
 vec3 lo=vec3(vOrt.x*cos(.62)+vOrt.z*sin(.62),vOrt.y,-vOrt.x*sin(.62)+vOrt.z*cos(.62));if(lo.z>.0795){float z=texture2D(uZeichen,vec2(lo.x/.44+.5,(lo.y+.4425)/.66)).r;diffuseColor.rgb=mix(diffuseColor.rgb,uDruck,z);}`
const SEILHAUT = `
 float d1=(vM.y*7.+vM.x*150.)*6.2831,st=sin(d1);nn=vec2(0.,cos(d1)*.55);diffuseColor.rgb*=.72+.28*smoothstep(-1.,.2,st);
 float fw=fwidth(d1);nn*=1.-smoothstep(1.2,3.,fw);`
const BETON = `
 vec4 a=texture2D(uK,vM*.62),b=texture2D(uK,dreh(vM)*1.93+.31),c=texture2D(uK,dreh(dreh(vM))*4.7+.13);
 float wolke=(a.g-.5)*.8+(b.g-.5)*.5,pore=max(b.b*.9*smoothstep(.40,.72,a.g),c.b*.55*smoothstep(.62,.40,a.g));
 diffuseColor.rgb*=1.+wolke*.30+(c.r-.5)*.16;diffuseColor.rgb*=mix(vec3(1.),vec3(.99,1.,1.015),a.g);diffuseColor.rgb*=1.-pore*.45;
 float lz=vOrt.x*sin(2.18)+vOrt.z*cos(2.18);vec2 rz=vec2(vOrt.x*cos(2.18)-vOrt.z*sin(2.18),vOrt.y+2.42);float rr=length(rz),wi=atan(rz.y,abs(rz.x)),mantel=smoothstep(.606,.612,rr)*smoothstep(.622,.617,rr);
 float ring=texture2D(uK,vec2(lz*1.7,vM.x*.012)).g*.6+texture2D(uK,vec2(lz*9.,vM.x*.02+.4)).r*.4-.5;diffuseColor.rgb*=1.+ring*.22*mantel;
 float na=(wi-.62)*.615,nk=smoothstep(.0035,.0012,abs(na))*mantel;diffuseColor.rgb*=1.-nk*.20;diffuseColor.rgb*=1.+.10*smoothstep(.03,.0,abs(na))*mantel*(b.r-.2);
 vec2 zu0=vec2(-sign(rz.x)*lz/1.0-.03,(wi-.16)*.615/.25+.5);if(mantel>.5&&all(greaterThan(zu0,vec2(0.)))&&all(lessThan(zu0,vec2(1.)))){float z=texture2D(uRohrZeichen,zu0).r*smoothstep(.16,.42,c.r+b.g*.35);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.018,.019,.022),z*.88);}
 roughnessFactor+=(b.g-.5)*.16;
 nn=(texture2D(uN,dreh(vM)*1.93+.31).rg-.5)*.9+(texture2D(uN,dreh(dreh(vM))*4.7+.13).rg-.5)*.6;`
export const SICHTBETON = `
 vec4 a=texture2D(uK,vM*.41+.2),b=texture2D(uK,dreh(vM)*1.37+.31),c=texture2D(uK,dreh(dreh(vM))*4.1+.13);
 diffuseColor.rgb*=1.+((a.g-.5)*.5+(b.g-.5)*.35)*.16+(c.r-.5)*.09;diffuseColor.rgb*=1.-c.b*.30;roughnessFactor+=(b.g-.5)*.12;
 nn=(texture2D(uN,dreh(dreh(vM))*4.1+.13).rg-.5)*.55;`
const GLAS = `float gl=vOrt.x*.62+vOrt.y*1.0+vWelt.x*.35;float s1=smoothstep(-3.02,-2.99,gl)*smoothstep(-2.42,-2.45,gl),s2=smoothstep(-3.16,-3.13,gl)*smoothstep(-3.06,-3.09,gl);float he=(s1*.62+s2*.45)*(.55+.45*smoothstep(-2.9,-1.6,vOrt.y));totalEmissiveRadiance+=vec3(.92,.96,1.)*he*.62;diffuseColor.a=mix(diffuseColor.a,.86,he);`
export const HOLZ = (d, k = 1) => `vec2 h=vM+vec2(vTon*3.1,0.);float A0=texture2D(uK,vec2(h.x*.42,h.y*5.)).g,B0=texture2D(uK,vec2(h.x*1.1+.3,h.y*17.)).r,C0=texture2D(uK,h*2.3).g;diffuseColor.rgb*=1.+${k.toFixed(2)}*((A0-.5)*${d}+(B0-.5)*.16+(C0-.5)*.08);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.80,.60,.42),smoothstep(.62,.95,A0)*.22*${k.toFixed(2)});roughnessFactor+=(B0-.5)*.12;nn=(texture2D(uN,vec2(h.x*2.,h.y*20.)).ba-.5)*.10;`
const SPERR = HOLZ('.22') + `vec3 nw=transformDirectionByInverseViewMatrix(N0,viewMatrix);float seite=1.-smoothstep(.2,.5,abs(nw.y)),la=fract((vOrt.y+2.534)/.0095),li=smoothstep(.0,.08,la)*smoothstep(.58,.50,la);diffuseColor.rgb*=mix(vec3(1.),mix(vec3(.58,.44,.33),vec3(1.03,.98,.9),li),seite);`
const ZIEGEL = `
 vec2 q=vM+vec2(vTon*7.3,vTon*3.7);vec4 a=texture2D(uK,q*2.1),b=texture2D(uK,dreh(q)*7.3+.3),c=texture2D(uK,q*.7+.6);float t1=vTon*.5+.5,t2=fract(vTon*37.7+.31);
 vec3 z=mix(vec3(.33,.075,.040),vec3(.52,.165,.075),t1);z=mix(z,vec3(.17,.050,.042),smoothstep(.80,.92,t2)*.75);z=mix(z,vec3(.60,.27,.13),smoothstep(.16,.06,t2)*.7);
 z*=1.+(a.g-.5)*.55+(b.r-.5)*.38;z*=1.-b.b*.5-a.b*.4;float kalk=smoothstep(.66,.95,c.g+(b.g-.5)*.5)*.30;z=mix(z,vec3(.62,.55,.48),kalk);
 diffuseColor.rgb=z;roughnessFactor+=(b.g-.5)*.12;nn=(texture2D(uN,q*2.1).rg-.5)*.75+(texture2D(uN,dreh(q)*7.3+.3).rg-.5)*.55;`
const MOERTEL = `vec4 a=texture2D(uK,vM*1.3),b=texture2D(uK,dreh(vM)*9.+.3);diffuseColor.rgb*=1.+(a.g-.5)*.5+(b.r-.5)*.45;nn=(texture2D(uN,dreh(vM)*9.+.3).rg-.5)*.9;`
const ALTLACK = `
 vec4 a=texture2D(uK,vM*vec2(1.7,1.7)+.17),b=texture2D(uK,dreh(vM)*6.3+.31),c=texture2D(uK,vM*vec2(3.,26.));float m=a.g*.58+b.g*.30+b.r*.12,ab=smoothstep(.765,.780,m),rand=smoothstep(.735,.765,m)*(1.-ab);
 diffuseColor.rgb*=1.+(a.g-.5)*.06+(b.r-.5)*.05;diffuseColor.rgb*=1.-rand*.16;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.30,.215,.145)*(.75+c.r*.5),ab);
 float riss=smoothstep(.80,.90,texture2D(uK,vec2(vM.x*.9,vM.y*16.)+.4).g)*.10;diffuseColor.rgb*=1.-riss;roughnessFactor=mix(roughnessFactor+(b.g-.5)*.14,.9,ab);decke=1.-ab;nn=(texture2D(uN,vM*8.).ba-.5)*.16+vec2(rand*.3,-rand*.3);`
const FLIESE = `
 vec2 g=vM/vec2(.15,.30),z=fract(g),id=floor(g),w=fwidth(g),r=vec2(.0021)/vec2(.15,.30);vec2 k=min(z,1.-z);vec2 f2=smoothstep(r+w*.75,r-w*.25,k);float f=max(f2.x,f2.y)*min(1.,.0042/max(fwidth(vM.x)+fwidth(vM.y),.0042)*1.35);
 float h1=fract(sin(dot(id,vec2(12.9,78.2)))*43758.5),h2=fract(sin(dot(id,vec2(39.3,11.1)))*24634.6);diffuseColor.rgb*=.955+.075*h1;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.42,.43,.43),f);roughnessFactor=mix(roughnessFactor,.8,f);decke=1.-f;
 nn=(vec2(h1,h2)-.5)*.030+(texture2D(uN,vM*1.9+h1).ba-.5)*.05;vec2 e=smoothstep(r*4.,r,k)*sign(z-.5);nn+=e*.35*(1.-f);`
const ALTGLAS = `nn=(texture2D(uN,vM*.9).ba-.5)*.12;vec4 ga=texture2D(uK,vM*.8+.2);float gd=vOrt.x*.72+vOrt.y+(ga.g-.5)*.10,gs=smoothstep(.30,.33,fract(gd*1.35))*smoothstep(.62,.59,fract(gd*1.35))+.7*smoothstep(.70,.72,fract(gd*1.35))*smoothstep(.80,.78,fract(gd*1.35));totalEmissiveRadiance+=mische(vec3(.55,.25,.05))*gs*.55;diffuseColor.a+=gs*.18;`
const TERRAZZO = `
 vec3 st=vec3(.66,.65,.62);float kn=0.;for(int l=0;l<2;l++){float sk=l==0?34.:71.;vec2 g=dreh(vM)*sk,i0=floor(g),f0=fract(g);float d1=9.,d2=9.;vec2 best=vec2(0.);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 o=vec2(x,y),h=fract(sin(vec2(dot(i0+o,vec2(127.1,311.7)),dot(i0+o,vec2(269.5,183.3))))*43758.5);float d=length(o+h-f0);if(d<d1){d2=d1;d1=d;best=i0+o;}else if(d<d2)d2=d;}
 float h=fract(sin(dot(best,vec2(41.3,17.7)))*9543.1),an=smoothstep(.10,.16,d2-d1)*step(l==0?.52:.35,h);vec3 fa=h>.93?vec3(.30,.13,.07):h>.84?vec3(.10,.11,.12):h>.70?vec3(.36,.38,.38):h>.6?vec3(.52,.44,.33):vec3(.80,.79,.76);float weit=clamp(1.15-max(fwidth(g.x),fwidth(g.y))*1.25,0.,1.)*.85+.10;st=mix(st,fa,an*weit);}diffuseColor.rgb*=st;`
const klar = o => ({ roughness: .04, metalness: 0, transparent: true, depthWrite: false, specularIntensity: 1, ior: 1.52, side: T.DoubleSide, ...o })
const glatt = (color, o = {}) => stoff({ color, roughness: .30, metalness: 0, clearcoat: 1, clearcoatRoughness: .05, specularIntensity: .4, ...o })
export const stoffe = (F) => ({
  // Architekturmodell
  sperr: stoff({ color: '#e6c692', roughness: .62, haut: SPERR }), sperr2: stoff({ color: '#edd0a0', roughness: .62, haut: SPERR }),
  holz: stoff({ color: '#dba765', roughness: .56, haut: HOLZ('.34') }), karton: stoff({ color: '#f3f2ee', roughness: .78, haut: `diffuseColor.rgb*=1.+(texture2D(uK,vM*9.).r-.5)*.03;nn=(texture2D(uN,vM*9.).ba-.5)*.05;` }),
  dach: stoff({ color: '#c9c7c0', roughness: .95, haut: `diffuseColor.rgb*=.75+texture2D(uK,vM*11.).r*.5;nn=(texture2D(uN,vM*11.).rg-.5)*1.2;` }), baum: stoff({ color: F.baum || '#e9d3ab', roughness: .6, haut: HOLZ('.30') }),
  schnur: stoff({ color: F.schnur || '#fbfaf6', roughness: .85, haut: `float d1=(vM.x*420.+vM.y*300.)*3.;nn=vec2(cos(d1)*.5)*(1.-smoothstep(1.,3.,fwidth(d1)));` }), acryl: stoff(klar({ color: '#8fa3ab', opacity: .20 })),
  // Stahltraeger, Hebegestelle
  grund: stoff({ color: F.grund || '#a9b5bb', roughness: .50, clearcoat: .35, clearcoatRoughness: .30, haut: `vec4 k1=texture2D(uK,vM*1.7),k2=texture2D(uK,dreh(vM)*6.+.3);diffuseColor.rgb*=1.+(k1.g-.5)*.10+(k2.r-.5)*.05;roughnessFactor+=(k1.g-.5)*.16+k2.a*.14;diffuseColor.rgb*=1.+k2.a*.10;nn=(texture2D(uN,vM*11.).ba-.5)*.13;` }),
  blank: stoff({ color: '#b9bec2', roughness: .52, metalness: .35, haut: `vec4 k=texture2D(uK,vM*3.1);roughnessFactor+=(k.g-.5)*.12;diffuseColor.rgb*=1.+(k.g-.5)*.10;` }),
  traegerschrift: stoff({ color: '#ffffff', roughness: .7, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, haut: `diffuseColor.a*=texture2D(uTraegerZeichen,vM).r*.94;` }),
  gestell: stoff({ color: F.gestell || '#ffc800', roughness: .44, clearcoat: .7, clearcoatRoughness: .16, haut: `vec4 k1=texture2D(uK,vM*2.1),k2=texture2D(uK,dreh(vM)*7.+.3);roughnessFactor+=(k1.g-.5)*.14+k2.a*.2;diffuseColor.rgb*=1.+(k1.g-.5)*.06;nn=(texture2D(uN,vM*10.).ba-.5)*.09;` }),
  gewinde: stoff({ color: '#b4b8bc', roughness: .34, metalness: 1, haut: `float d1=vM.x*6.2831/.0055;nn=vec2(cos(d1)*.8,0.)*(1.-smoothstep(1.,3.,fwidth(d1)));diffuseColor.rgb*=.8+.2*sin(d1)*(1.-smoothstep(1.,3.,fwidth(d1)));` }),
  // Altbau
  ziegel: stoff({ color: '#ffffff', roughness: .88, haut: ZIEGEL }), moertel: stoff({ color: '#c9bca6', roughness: .95, haut: MOERTEL }), sandstein: stoff({ color: '#d8c39a', roughness: .86, haut: SICHTBETON }),
  altlack: stoff({ color: '#f0eee6', roughness: .42, clearcoat: .5, clearcoatRoughness: .22, haut: ALTLACK }), altglas: stoff(klar({ color: '#22302f', opacity: .22, roughness: .02, haut: ALTGLAS })), messing: stoff({ color: '#c89a45', roughness: .32, metalness: 1, haut: `vec4 k2=texture2D(uK,vM*9.);roughnessFactor+=(k2.g-.5)*.2;` }),
  // Badzelle
  beton2: stoff({ color: '#b3b2ae', roughness: .86, haut: SICHTBETON }), gk: stoff({ color: '#b9cdbf', roughness: .9, haut: `vec4 k=texture2D(uK,vM*1.1);diffuseColor.rgb*=1.+(k.g-.5)*.06;` }), portal: glatt('#eef0f1', { roughness: .4, clearcoatRoughness: .14 }),
  fliese: glatt(F.fliese || '#f4f5f3', { roughness: .22, haut: FLIESE }), terrazzo: stoff({ color: '#ffffff', roughness: .38, clearcoat: .5, clearcoatRoughness: .18, haut: TERRAZZO }), led: stoff({ color: '#ffffff', roughness: 1, haut: `totalEmissiveRadiance+=vec3(1.,.95,.86)*1.5;` }),
  esg: stoff(klar({ color: '#cfe6e2', opacity: .10 })), glaskante: stoff({ color: '#5fae9d', roughness: .15, clearcoat: 1 }), chrom: stoff({ color: '#dfe2e5', roughness: .07, metalness: 1 }), eiche: stoff({ color: '#b48a5e', roughness: .52, haut: HOLZ('.60') }),
  keramik: glatt('#fbfbf9'), deckel: glatt('#f7f7f5', { roughness: .4 }), spiegel: stoff({ color: '#0a0b0b', roughness: .02, metalness: 0, specularIntensity: .25, haut: `float sg=vOrt.x*.75+vOrt.y,sp=smoothstep(-.52,-.48,sin(sg*4.2+2.2))*.5+smoothstep(.55,.60,sin(sg*4.2+2.9))*.5;vec3 sf=mische(vLicht.rgb*vLicht.rgb*4.)*vec3(.94,.98,.96);sf=mix(sf*.92,vec3(1.),.10+.20*sp);totalEmissiveRadiance+=sf;` }),
  rohrrot: stoff({ color: '#d8232a', roughness: .5 }), rohrblau: stoff({ color: '#1f59d6', roughness: .5 }), rohrgrau: stoff({ color: '#83888c', roughness: .5 }),
  lack: stoff({ color: F.lack, roughness: .42, metalness: 0, clearcoat: 1, clearcoatRoughness: .06, specularIntensity: .3, haut: LACKHAUT }),
  haken: F.hakenstahl ? stoff({ color: F.haken, roughness: .33, metalness: 1, clearcoat: .0, haut: HAKENSTAHL }) : stoff({ color: F.haken, roughness: .46, metalness: 0, clearcoat: 1, clearcoatRoughness: .13, specularIntensity: .3, haut: `
   vec2 w=vM*3.1;vec4 k1=texture2D(uK,w),k2=texture2D(uK,dreh(vM)*8.+.2);nn=(texture2D(uN,vM*5.5).ba-.5)*.16;
   roughnessFactor+=(k1.g-.5)*.12+k2.a*.12;SATTEL
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.56,.57,.59),blank);metalnessFactor=mix(metalnessFactor,1.,blank);roughnessFactor=mix(roughnessFactor,.30+k2.a*.25+(k1.g-.5)*.2,blank);decke=1.-blank;nn*=1.-blank*.7;`.replace('SATTEL', SATTEL) }),
  stahl: stoff({ color: '#b9bcc0', roughness: .30, metalness: 1, haut: `vec4 k2=texture2D(uK,vM*9.);roughnessFactor+=(k2.g-.5)*.18+k2.a*.12;nn=(texture2D(uN,vM*14.).ba-.5)*.05;` }),
  rolle: stoff({ color: '#8d9196', roughness: .34, metalness: 1, haut: `vec4 k2=texture2D(uK,vM*vec2(3.,.4));roughnessFactor+=(k2.g-.5)*.2;nn=(texture2D(uN,vM*8.).ba-.5)*.08;` }),
  klappe: stoff({ color: F.klappe || '#c9ccd0', roughness: .32, metalness: 1, haut: `vec4 k2=texture2D(uK,vM*11.);roughnessFactor+=(k2.g-.5)*.2;nn=(texture2D(uN,vM*14.).ba-.5)*.06;` }),
  zink: stoff({ color: '#d9b96a', roughness: .36, metalness: 1, haut: `vec4 k2=texture2D(uK,vM*4.);diffuseColor.rgb*=mix(vec3(1.,.95,.86),vec3(.93,1.,.92),k2.g);roughnessFactor+=(k2.g-.5)*.25;nn=(texture2D(uN,vM*9.).ba-.5)*.1;` }),
  kette: stoff({ color: F.kette, roughness: .44, metalness: 0, clearcoat: .6, clearcoatRoughness: .2, haut: `vec4 k2=texture2D(uK,vM*6.);roughnessFactor+=(k2.g-.5)*.2;nn=(texture2D(uN,vM*9.).ba-.5)*.12;` }),
  schild: stoff({ color: F.schild || '#d9dcde', roughness: .4, metalness: .2 }),
  seil: stoff({ color: '#9aa0a6', roughness: .42, metalness: .9, haut: SEILHAUT }),
  beton: stoff({ color: '#a3a29e', roughness: .86, metalness: 0, haut: BETON }),
  sicht: stoff({ color: F.fassade || '#c4c2bc', roughness: .84, metalness: 0, haut: SICHTBETON }),
  daemm: stoff({ color: '#e9dfae', roughness: .95, metalness: 0 }),
  rahmen: stoff({ color: '#23262a', roughness: .42, metalness: .3, haut: `nn=(texture2D(uN,vM*20.).ba-.5)*.05;` }),
  bank: stoff({ color: '#c9ccd0', roughness: .34, metalness: 1 }),
  gummi: stoff({ color: '#0d0e0f', roughness: .6, metalness: 0 }),
  glas: stoff({ color: '#0b1114', roughness: .03, metalness: 0, transparent: true, opacity: .5, specularIntensity: 1, ior: 1.7, side: T.DoubleSide, haut: GLAS })
})

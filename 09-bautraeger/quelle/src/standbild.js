// Zeichnet ein Standbild-Modell freigestellt: window.bild(name, {b,h,gier,nick,fov,ziel,hoehe}) → Punkte im Bild
import * as T from 'three'
import { U, rauschkarten, studio, stoffe, beschriften } from './stoffe.js'
import { hofstoffe, H, tafel } from './hofstoffe.js'
import { lade } from './szene.js'
const cv = document.querySelector('canvas'), r = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, preserveDrawingBuffer: true }); r.toneMapping = T.NeutralToneMapping; r.setClearColor(0, 0); rauschkarten(r)
const sc = new T.Scene(); sc.environment = studio(r, 2048); await document.fonts.load('400 40px "Unbounded Gross"'); const FS = '400 $px "Unbounded Gross"', S = { ...stoffe({ lack: '#ee2b1a', haken: '#0c0d0f' }), ...hofstoffe() }; beschriften(FS)
globalThis.bild = async (name, o, punkte = {}) => {
  U.uL.value.set('#ffffff').multiplyScalar(o.kraft ?? .8); for (const u of [U.uW0, U.uW1]) u.value.set(o.wand || '#ffffff').multiplyScalar(o.wandkraft ?? .6); for (const u of [U.uB0, U.uB1]) u.value.set(o.boden || '#ffffff').multiplyScalar(o.wandkraft ?? .6); U.uBleich.value = .2; U.uRaum.value = 0; U.uSpiegel.value = o.spiegel ?? .12; U.uMitte.value.set(0, 0, 0); r.toneMappingExposure = o.licht ?? 1; if (o.tafel) H.uTafel.value = tafel(o.tafel, FS, 2048, o.tafelh || 296); H.uTief.value = o.schatten ?? .55
  const d = await lade(name), g = new T.Group(), bx = new T.Box3(); for (const t of d.teile) { const m = new T.Mesh(t.g, S[t.stoff]); if (!S[t.stoff]) throw Error('Stoff ' + t.stoff); if (S[t.stoff].transparent) m.renderOrder = t.stoff === 'boden' ? -1 : 2; m.frustumCulled = false; g.add(m); if (t.stoff === 'boden') { const a = t.g.attributes.aLicht, p = t.g.attributes.position, L = []; for (let i = 0; i < a.count; i++) { const q = [a.getX(i), a.getY(i), a.getZ(i)].map(v => v * v * 4); L.push(q[0] * .8 + q[1] * .4 + q[2] * .1) } L.sort((x, y) => x - y); H.uFrei.value = L[Math.floor(L.length * (o.frei ?? .9))] } else { t.g.computeBoundingBox(); bx.union(t.g.boundingBox) } } sc.add(g)
  const cam = new T.PerspectiveCamera(o.fov || 14, o.b / o.h, .1, 200), z = new T.Vector3(...(o.ziel || bx.getCenter(new T.Vector3()).toArray())), a = o.hoehe / 2 / Math.tan(cam.fov * Math.PI / 360); cam.position.set(Math.sin(o.gier) * Math.cos(o.nick), Math.sin(o.nick), Math.cos(o.gier) * Math.cos(o.nick)).multiplyScalar(a).add(z); cam.lookAt(z); cam.updateMatrixWorld(); cam.near = a * .3; cam.far = a * 3; cam.updateProjectionMatrix(); r.setPixelRatio(1); r.setSize(o.b, o.h, false); r.render(sc, cam); await r.compileAsync(sc, cam); r.render(sc, cam); sc.remove(g)
  return Object.fromEntries(Object.entries(punkte).map(([k, p]) => { const v = new T.Vector3(...p).project(cam); return [k, [(v.x + 1) / 2, (1 - v.y) / 2]] }))
}
globalThis.da = 1

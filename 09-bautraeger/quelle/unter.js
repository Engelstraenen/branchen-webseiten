// 3D der Unterseiten: ein Bauteil am Haken auf Papiergrund, ziehen dreht es. Auf der Kranseite steht der ganze Kran.
import { T, V, Netz, klemm, misch, wuerfel } from './geo.js'
import { stoff, geladen, setzeA, U } from './stoff.js'
import { mittel } from './mittel.js'
import * as L from './lasten.js'
import * as K from './kran.js'
import { flasche } from './haken.js'
const art = document.body.dataset.art, cv = document.querySelector('.teil canvas'), halter = document.querySelector('.teil'), ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches, such = new URLSearchParams(location.search)
const BAU = { stahl: [L.korb, -.55], beton: [L.kuebel, .5], treppe: [L.treppe, -.5], richtfest: [M => L.kranz(M, innerWidth < 700 ? 24 : 34), .2], fassade: [L.wandteil, -.62], kran: [null, .5] }
let r; try { if (such.has('ohne3d')) throw 0; r = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, preserveDrawingBuffer: such.has('pruef') }) } catch { }
if (r && BAU[art]) los()
async function los() {
  setzeA(Math.min(8, r.capabilities.getMaxAnisotropy())); r.setClearColor(0, 0); r.toneMapping = T.NeutralToneMapping; r.shadowMap.enabled = true; r.shadowMap.type = T.PCFShadowMap; U.uP.value = 50; U.uDach.value = -99
  const M = mittel(), sc = new T.Scene(), kam = new T.PerspectiveCamera(18, 1, .5, 900), so = new T.DirectionalLight('#fff4e4', 3.6); so.castShadow = true; so.shadow.mapSize.setScalar(2048); so.shadow.bias = -.0004; so.shadow.normalBias = .02; so.shadow.radius = 2; sc.add(so, so.target)
  { const pm = new T.PMREMGenerator(r), s = new T.Scene(); s.add(new T.Mesh(new T.SphereGeometry(10, 32, 16), new T.ShaderMaterial({ side: T.BackSide, vertexShader: 'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec3 d;void main(){vec3 n=normalize(d);float y=n.y;vec3 c=y>0.?mix(vec3(.93,.95,.96),vec3(.40,.60,.86),pow(y,.6)):mix(vec3(.60,.57,.52),vec3(.4,.37,.33),pow(-y,.5));c+=vec3(1.5,1.35,1.1)*pow(max(dot(n,normalize(vec3(-.5,.7,.5))),0.),24.);gl_FragColor=vec4(c,1.);}' }))); sc.environment = pm.fromScene(s, .02, .1, 100).texture; sc.environmentIntensity = .85 }
  const ist = art === 'kran', welt = new T.Group(), hk = flasche(M); sc.add(welt); const sn = new Netz(); sn.rohr([0, 0, 0], [0, 1, 0], ist ? .05 : .0085, 8, ist ? .05 : .0085, false); const seile = [-1, 1].flatMap(x => [0, 1].map(z => ({ x, z }))); { const m = sn.bau(M.seil); seile.forEach((s, i) => { s.m = i ? m.clone() : m; s.m.frustumCulled = false }) }
  let tk, last = null, unten, oben, boden; const seil = (o, yo) => seile.forEach(s => { s.m.position.set(o.x + s.x * hk.userData.rolle * (ist ? 1.6 : 1), o.y + hk.userData.oben, o.z + hk.userData.seilZ[s.z]); s.m.scale.set(1, yo - o.y - hk.userData.oben, 1) })
  if (ist) {
    tk = K.turmkran(M); tk.position.set(-K.TK.x, 0, -K.TK.z); const u = tk.userData; u.kurz.visible = u.hoch.visible = false; welt.add(tk); u.kopf.add(hk); seile.forEach(s => u.kopf.add(s.m)); last = new T.Group(); const k = new Netz(); k.box(-1.1, -4.2, -.7, 1.1, -2.6, .7, .03); last.add(k.bau(M.beton)); const q = new Netz(); for (const [x, z] of [[-1, -.6], [1, -.6], [1, .6], [-1, .6]]) q.rohr([0, -.4, 0], [x, -2.6, z], .045, 6); last.add(q.bau(M.stahl)); u.kopf.add(last); hk.scale.setScalar(1.9); unten = 0; oben = 31
    boden = new T.Mesh(new T.PlaneGeometry(600, 600).rotateX(-Math.PI / 2), new T.ShadowMaterial({ color: '#7a5a48', opacity: .3 })); boden.receiveShadow = true; sc.add(boden)
  } else { last = BAU[art][0](M); welt.add(hk, last, ...seile.map(s => s.m)); unten = last.userData.unten; oben = 1.3 }
  const st = { dreh: BAU[art][1], v: 0, r: 30, rz: 30, t: 0 }; globalThis.hhTeil = { radius(x) { st.r = x; wach = 90 } }
  let B, H, frei, wach = 60, sicht = true, t0 = 0, zieh = null, da = false
  const masse = () => { B = halter.clientWidth; H = halter.clientHeight; r.setPixelRatio(Math.min(devicePixelRatio, 1.75)); r.setSize(B, H, false); const o = halter.getBoundingClientRect().top; frei = [halter.querySelector('h1').getBoundingClientRect().bottom - o + H * .012, halter.querySelector('.vor').getBoundingClientRect().top - o - H * .015]; if (frei[1] < frei[0] + 80) frei = [H * .26, H * .75]; wach = 60 }
  // hochkant: das Teil fuellt genau den Platz zwischen Titel und Text
  const passe = (u, o, breit) => { const g = o - u; let h = g * H / (frei[1] - frei[0]); if (breit * 1.1 > h * B / H) h = breit * 1.1 * H / B; return [h, (u + o) / 2 + ((frei[0] + frei[1]) / 2 / H - .5) * h] }
  const stelle = t => {
    const hoch = B / H < 1, scroll = klemm(-halter.getBoundingClientRect().top / H), a = st.dreh + (ruhig ? 0 : Math.sin(t * .35) * .05) + scroll * (ist ? .5 : .9); let mitte, hoeheS
    if (ist) { const u = tk.userData; st.rz += (st.r - st.rz) * .09; const R = st.rz, y = 15; u.kopf.rotation.y = -a; u.katze.position.x = R; hk.position.set(R, y, 0); last.position.set(R, y, 0); seil(hk.position, K.TK.yJ - .3); [hoeheS, mitte] = hoch ? passe(0, 30.5, 0) : [47, 15]; boden.visible = true }
    else { const h = scroll * (oben - unten) * .5; welt.position.y = h; hk.rotation.y = a; last.rotation.y = a * .999; const c = Math.cos(a), q = Math.sin(a); seile.forEach(s => { const x = s.x * hk.userData.rolle, z = hk.userData.seilZ[s.z]; s.m.position.set(x * c + z * q, hk.userData.oben, z * c - x * q); s.m.scale.set(1, 40, 1) }); const ganz = oben - unten; [hoeheS, mitte] = hoch ? passe(unten, oben, { treppe: 3.6, fassade: 3.7, stahl: 3.1 }[art] || 0) : [ganz * 1.3, unten + ganz * .5] }
    const d = hoeheS / 2 / Math.tan(9 * Math.PI / 180); kam.aspect = B / H; const cx = hoch ? 0 : -.19; kam.setViewOffset(B, H, cx * B, 0, B, H); kam.position.set(0, mitte + d * (ist ? .12 : .03), d); kam.lookAt(0, mitte, 0); kam.updateProjectionMatrix()
    const w = ist ? 52 : hoeheS * .8; so.target.position.set(0, mitte, 0); so.position.set(-.62, .95, .75).normalize().multiplyScalar(w * 2.4).add(so.target.position); const c = so.shadow.camera; c.left = c.bottom = -w; c.right = c.top = w; c.near = .1; c.far = w * 5; c.updateProjectionMatrix()
  }
  new IntersectionObserver(e => { sicht = e[0].isIntersecting; wach = 60 }).observe(halter); new ResizeObserver(masse).observe(halter); addEventListener('scroll', () => { wach = 30 }, { passive: true })
  halter.addEventListener('pointerdown', e => { if (e.target.closest('a,button,input')) return; zieh = e.clientX; if (e.pointerType === 'mouse') halter.setPointerCapture(e.pointerId) }); halter.addEventListener('pointermove', e => { if (zieh == null) return; st.v = (e.clientX - zieh) * .008; st.dreh += st.v; zieh = e.clientX; wach = 60 }); for (const n of ['pointerup', 'pointercancel']) halter.addEventListener(n, () => { zieh = null })
  await Promise.all([geladen(), document.fonts.ready]); masse(); const HH = {}; if (such.has('pruef')) globalThis.HH = HH
  const bild = t => { requestAnimationFrame(bild); const dt = Math.min(.05, (t - t0) / 1000); t0 = t; if (!sicht || document.hidden || (ruhig && wach <= 0 && Math.abs(st.v) < 1e-3)) return; wach--; if (zieh == null) { st.v *= Math.exp(-dt * 3); st.dreh += st.v } if (ist && Math.abs(st.r - st.rz) > .05) wach = 5; stelle(t / 1000); r.render(sc, kam); if (!da) { da = true; halter.classList.add('da3d'); HH.bereit = true } }
  requestAnimationFrame(bild)
}

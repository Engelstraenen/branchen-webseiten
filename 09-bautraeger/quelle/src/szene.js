// Buehne: laedt die Netze, haengt Flasche, Haken und Last zusammen, zeichnet Wandschatten und Bild
import * as T from 'three'
import { MeshoptDecoder } from 'meshoptimizer/decoder'
import { U, rauschkarten, studio, stoffe, beschriften } from './stoffe.js'
const SCHLAG = .108, WEISS = new T.Color(1, 1, 1)
export async function lade(name) {
  const roh = await (await fetch(new URL(`../modell/${name}.bin?v=${VERSION}`, import.meta.url))).blob(), gz = new Uint8Array(await roh.slice(0, 2).arrayBuffer()), b = await (gz[0] === 31 && gz[1] === 139 ? new Response(roh.stream().pipeThrough(new DecompressionStream('gzip'))) : roh).arrayBuffer(), dv = new DataView(b), l = dv.getUint32(0, true), k = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, l))), o = 4 + l; await MeshoptDecoder.ready
  const vx = ([a, n], z, s) => { const d = new Uint8Array(z * s); MeshoptDecoder.decodeVertexBuffer(d, z, s, new Uint8Array(b, o + a, n)); return d.buffer }
  return { ...k, teile: k.teile.map(t => { const g = new T.BufferGeometry(), A = new Int16Array(vx(t.a, t.n, 8)), B = new T.InterleavedBuffer(new Int8Array(vx(t.b, t.n, 8)), 8), C = new Uint8Array(vx(t.c, t.n, 4)), D = new Int16Array(vx(t.d, t.n, 4)), M = new Float32Array(D.length); for (let i = 0; i < M.length; i++) M[i] = D[i] / 32767 * t.us
    const P = new Float32Array(t.n * 3); for (let i = 0; i < t.n; i++) for (let c = 0; c < 3; c++) P[i * 3 + c] = A[i * 4 + c] / 32767 * k.mass + k.mitte[c]
    g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setAttribute('normal', new T.InterleavedBufferAttribute(B, 3, 0, true)); g.setAttribute('aOffen', new T.InterleavedBufferAttribute(B, 4, 4, true)); g.setAttribute('aLicht', new T.BufferAttribute(C, 4, true)); g.setAttribute('aM', new T.BufferAttribute(M, 2))
    const x = new Uint8Array(t.i * 4); MeshoptDecoder.decodeIndexBuffer(x, t.i, 4, new Uint8Array(b, o + t.x[0], t.x[1])); g.setIndex(new T.BufferAttribute(new Uint32Array(x.buffer), 1)); return { stoff: t.stoff, g } }) }
}
export async function szene(cv, F, wahl = {}) {
  const r = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, premultipliedAlpha: true, powerPreference: 'high-performance', preserveDrawingBuffer: !!wahl.pruef }); r.toneMapping = T.NeutralToneMapping; r.toneMappingExposure = F.belichtung || 1; r.setClearColor(0, 0); U.uL.value.set(F.lampe || '#ffffff').multiplyScalar(F.kraft ?? .8)
  rauschkarten(r); const sc = new T.Scene(); sc.environment = studio(r, wahl.klein ? 1024 : 2048); const S = stoffe({ ...F, kette: Array.isArray(F.kette) ? F.kette[0] : F.kette }), cam = new T.PerspectiveCamera(20, 1, .5, 60)
  beschriften(F.schrift || '900 $px Arial'); U.uDruck.value.set(F.druck || '#000')
  const wiege = new T.Group(), kopf = new T.Group(), last = new T.Group(); sc.add(wiege); wiege.add(kopf); kopf.add(last); const teile = {}
  const setz = (d, ziel) => { const g = new T.Group(); for (const t of d.teile) { const m = new T.Mesh(t.g, S[t.stoff] || S.stahl); m.frustumCulled = false; m.userData.stoff = t.stoff; if (S[t.stoff]?.transparent) m.renderOrder = 2; g.add(m) } ziel.add(g); return g }
  const hol = async (n, ziel) => { if (!teile[n]) teile[n] = setz(await lade(n), ziel); teile[n].visible = false }
  await Promise.all([hol('flasche', kopf), hol('hakenA', kopf)]); teile.flasche.visible = true
  // Seile: das letzte gerade Stueck wird je Schlaglaenge nach oben wiederholt
  const ANZ = 80, alt = teile.flasche.children.find(m => m.userData.stoff === 'seilstueck'), seile = new T.InstancedMesh(alt.geometry, S.seil, ANZ); { const M = new T.Matrix4(); for (let k = 0; k < ANZ; k++) seile.setMatrixAt(k, M.makeTranslation(0, SCHLAG * k, 0)) } seile.frustumCulled = false; teile.flasche.remove(alt); teile.flasche.add(seile)
  // Wandschatten: Umriss vom Licht aus, weichgezeichnet
  const SG = 256, rt = [0, 1].map(() => new T.WebGLRenderTarget(SG, SG, { depthBuffer: false })), sk = new T.OrthographicCamera(-2.6, 2.6, 2.6, -2.6, -20, 20), um = new T.MeshBasicMaterial({ color: '#fff', side: T.DoubleSide, toneMapped: false }), voll = new T.Scene(), vk = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1)
  const wm = new T.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { t: { value: null }, d: { value: new T.Vector2() } }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: 'varying vec2 u;uniform sampler2D t;uniform vec2 d;void main(){float s=0.,w=0.;for(int i=-8;i<=8;i++){float g=exp(-float(i*i)/28.);s+=texture2D(t,u+d*float(i)).r*g;w+=g;}gl_FragColor=vec4(s/w);}' }); voll.add(new T.Mesh(new T.PlaneGeometry(2, 2), wm))
  const wand = new T.Mesh(new T.PlaneGeometry(1, 1), new T.ShaderMaterial({ transparent: false, depthWrite: false, depthTest: false, uniforms: { t: { value: rt[0].texture }, m: { value: new T.Matrix4() }, k: { value: .4 }, c0: { value: new T.Color() }, c1: { value: new T.Color() }, uKante: U.uKante, uHoehe: U.uHoehe }, vertexShader: 'varying vec4 q;uniform mat4 m;void main(){vec4 w=modelMatrix*vec4(position,1.);q=m*w;gl_Position=projectionMatrix*viewMatrix*w;}', fragmentShader: 'varying vec4 q;uniform sampler2D t;uniform float k,uKante,uHoehe;uniform vec3 c0,c1;void main(){vec2 u=q.xy*.5+.5;float a=texture2D(t,u).r;vec2 e=smoothstep(vec2(0.),vec2(.12),u)*smoothstep(vec2(1.),vec2(.88),u);a*=e.x*e.y*k;a+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9,78.2)))*43758.5)-.5)/255.;vec3 c=mix(c1,c0,step(uKante,gl_FragCoord.y/uHoehe));gl_FragColor=vec4(c*a,a);}' })); wand.renderOrder = -5; wand.frustumCulled = false; sc.add(wand)
  const st = { x: 0, y: 0, a: 0, b: 0, a2: 0, b2: 0, dreh: 0 }, W = { abst: .48, richt: new T.Vector3(.42, -.40, -.80) }
  const api = {
    r, sc, cam, S, U, st, W, teile, hol: n => hol(n, /haken/.test(n) ? kopf : last), wand,
    gross(b, h, dpr) { r.setPixelRatio(dpr); r.setSize(b, h, false); cam.aspect = b / h; cam.updateProjectionMatrix(); U.uHoehe.value = h * dpr },
    /** welcher Haken, welche Last */
    zeig(h, l) { for (const [n, g] of Object.entries(teile)) if (n !== 'flasche') g.visible = n === h || n === l },
    farben(oben, unten, kante) { const w = (u, f, k, z) => u.value.set(f).lerp(WEISS, k).multiplyScalar(z ?? F.wandkraft ?? .8); w(U.uW0, oben.wand, oben.hell ?? .25, oben.kraft); w(U.uW1, unten.wand, unten.hell ?? .25, unten.kraft); w(U.uB0, oben.boden || oben.wand, oben.hell ?? .25, oben.kraft); w(U.uB1, unten.boden || unten.wand, unten.hell ?? .25, unten.kraft); U.uKante.value = kante; const c = wand.material.uniforms; c.c0.value.set(oben.schatten).convertLinearToSRGB(); c.c1.value.set(unten.schatten).convertLinearToSRGB(); c.k.value = oben.k ?? .4 },
    /** neue Netze einmal klein zeichnen, damit beim Scrollen nichts stockt */
    async vorwaermen() { const v = Object.values(teile).map(g => g.visible), an = () => Object.values(teile).forEach(g => { g.visible = true }), aus = () => Object.values(teile).forEach((g, i) => { g.visible = v[i] }); an(); const p = r.compileAsync(sc, cam); aus(); await p; an(); r.setScissorTest(true); r.setScissor(0, 0, 1, 1); r.render(sc, cam); r.setScissorTest(false); aus(); api.zeichne() },
    zeichne() {
      // Pendel: Aufhaengung weit oben, Last pendelt fuer sich im Hakenmaul
      const H = 9; wiege.position.set(st.x, st.y + H, 0); wiege.rotation.set(st.b, st.dreh, st.a); kopf.position.set(0, -H, 0); const yS = -.79; last.position.set(0, yS, 0); last.rotation.set(st.b2, 0, st.a2); for (const g of last.children) g.position.set(0, -yS, 0)
      sc.updateMatrixWorld()
      const ri = W.richt.clone().normalize(), mi = new T.Vector3(st.x, st.y + (W.mitte ?? -.35), 0), g = W.halb || 2.4; sk.left = -g; sk.right = g; sk.top = g; sk.bottom = -g; sk.position.copy(mi); sk.lookAt(mi.clone().add(ri)); sk.updateProjectionMatrix(); sk.updateMatrixWorld()
      wand.visible = false; sc.overrideMaterial = um; const e = sc.environment; sc.environment = null; r.setRenderTarget(rt[0]); r.clear(); r.render(sc, sk); sc.overrideMaterial = null; sc.environment = e; const b = (W.weich ?? .30) / SG; for (const f of [1, 2.1]) { wm.uniforms.t.value = rt[0].texture; wm.uniforms.d.value.set(b * f, 0); r.setRenderTarget(rt[1]); r.render(voll, vk); wm.uniforms.t.value = rt[1].texture; wm.uniforms.d.value.set(0, b * f); r.setRenderTarget(rt[0]); r.render(voll, vk) } r.setRenderTarget(null)
      wand.visible = true; wand.quaternion.copy(cam.quaternion); const v = new T.Vector3(); cam.getWorldDirection(v); const d = cam.position.length() + W.abst, h = 2 * d * Math.tan(cam.fov * Math.PI / 360) * 2.3; wand.position.copy(cam.position).addScaledVector(v, d); wand.scale.set(h * cam.aspect, h, 1); wand.material.uniforms.m.value.multiplyMatrices(sk.projectionMatrix, sk.matrixWorldInverse); wand.updateMatrixWorld()
      U.uMitte.value.set(st.x, st.y + (W.lichtY ?? -.35), 0); r.render(sc, cam)
    }
  }
  return api
}

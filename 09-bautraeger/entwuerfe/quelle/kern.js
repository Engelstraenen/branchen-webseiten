import * as T from 'three'
export { T }
export const klemm = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x))
export const weich = (a, b, x) => { x = klemm((x - a) / (b - a)); return x * x * (3 - 2 * x) }
export const misch = (a, b, t) => a + (b - a) * t
export const handy = matchMedia('(max-width: 820px), (max-height: 500px)').matches
const texl = new T.TextureLoader(), MASS = { diele: 3.2, holz: 1.2, stoff: .25, teppich: .8, fliese: 1.2, stein: 1.2, putz: .8, schalung: 1.2, gras: 2.4 }, texe = {}
let maxA = 8, neu = () => {}
function tex(n) {
  if (!texe[n]) { const t = texe[n] = texl.load(`../tex/${n}.webp`, () => neu()); t.wrapS = t.wrapT = T.RepeatWrapping; t.colorSpace = T.SRGBColorSpace; t.repeat.setScalar(1 / MASS[n]); t.anisotropy = maxA }
  return texe[n]
}
function klinker() {
  if (texe.kl) return texe.kl
  const n = 1024, c = document.createElement('canvas'), h = document.createElement('canvas'); c.width = c.height = h.width = h.height = n
  const g = c.getContext('2d'), k = h.getContext('2d'); g.fillStyle = '#cfcac0'; g.fillRect(0, 0, n, n); k.fillStyle = '#000'; k.fillRect(0, 0, n, n)
  let s = 7; const z = () => (s = s * 16807 % 2147483647) / 2147483647, R = 13, S = 4, f = 6
  for (let r = 0; r < R; r++) for (let i = -1; i <= S; i++) {
    const w = n / S, H = n / R, x = i * w + (r % 2) * w / 2, y = r * H, v = 190 + (Math.abs(Math.sin(((i + S) % S) * 12.9898 + r * 78.233) * 43758.5) % 1) * 48 | 0
    g.fillStyle = `rgb(${v},${v - 4},${v - 9})`; g.fillRect(x + f / 2, y + f / 2, w - f, H - f); k.fillStyle = '#ddd'; k.fillRect(x + f / 2, y + f / 2, w - f, H - f)
  }
  const m = q => { const t = new T.CanvasTexture(q); t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = maxA; return t }
  const a = m(c); a.colorSpace = T.SRGBColorSpace; return texe.kl = { a, b: m(h) }
}
const mats = new Map()
export function material(s) {
  if (mats.has(s)) return mats.get(s)
  const t = s.split(':'), [art, f] = t, r = +(t[2] ?? .7), o = { color: '#' + f, roughness: r, metalness: +(t[3] ?? 0) }
  if (art === 'glas') Object.assign(o, { color: '#aebcc0', roughness: .04, metalness: .3, transparent: true, opacity: .2, envMapIntensity: 2.2, depthWrite: false })
  else if (art === 'klinker') { const k = klinker(); o.map = k.a; o.bumpMap = k.b; o.bumpScale = 1.4 }
  else if (art === 'rasen' || art === 'erde') { o.map = tex('gras'); if (art === 'erde') { o.map = tex('putz'); o.color = '#84725c' } }
  else if (art === 'putzgrob') o.map = tex('putz')
  else if (art === 'beton') o.map = tex('putz')
  else if (art === 'leucht') { o.emissive = '#' + f; o.emissiveIntensity = .7 }
  else if (MASS[art]) o.map = tex(art)
  if (art === 'ziegel') o.side = T.DoubleSide
  if (art === 'laub') { o.side = T.DoubleSide; o.roughness = .8 }
  const m = new T.MeshStandardMaterial(o)
  if (art === 'rasen' || art === 'erde') m.onBeforeCompile = q => {                       // grosse Flecken gegen Kachelmuster
    q.vertexShader = q.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW=(modelMatrix*vec4(position,1.)).xyz;')
    q.fragmentShader = q.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;float h2(vec2 p){return fract(sin(dot(p,vec2(12.99,78.23)))*43758.5);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}')
      .replace('#include <map_fragment>', `vec3 gt=texture2D(map,vW.xz/2.4).rgb*.6+texture2D(map,vW.zx/7.3).rgb*.4;diffuseColor.rgb*=mix(1.,dot(gt,vec3(.3,.6,.1))/0.0908,${art==='erde'?'.0':'.38'});`+`\ndiffuseColor.rgb*=${art==='erde'?'.6':'.84'}*(.72+.34*n2(vW.xz*.16)+.2*n2(vW.xz*.7)+.16*n2(vW.xz*3.1));`)
  }
  m.name = s; mats.set(s, m); return m
}
export async function lade(name) {
  const r = await fetch(`../daten/${name}.gz?v=1`), buf = await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
  const l = new DataView(buf).getUint32(0, true), k = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, l))), b0 = 4 + l, G = {}
  for (const [g, teile] of Object.entries(k.g)) {
    const o = G[g] = new T.Group(); o.name = g
    for (const t of teile) {
      let p = b0 + t.o; const ge = new T.BufferGeometry()
      ge.setAttribute('position', new T.BufferAttribute(new Uint16Array(buf, p, t.v * 4), 4, true)); p += t.v * 8
      ge.setAttribute('normal', new T.BufferAttribute(new Int8Array(buf, p, t.v * 4), 4, true)); p += t.v * 4
      const u = new Uint16Array(buf, p, t.v * 2), uv = new Float32Array(t.v * 2); for (let i = 0; i < uv.length; i++) uv[i] = u[i] / 65535 * t.us; p += t.v * 4
      ge.setAttribute('uv', new T.BufferAttribute(uv, 2)); ge.setIndex(new T.BufferAttribute(new Uint32Array(buf.slice(p, p + t.i * 4)), 1))
      // Quantisierung in die Geometrie zurueckrechnen (Position als Float, damit Gruppen frei skalierbar bleiben)
      const q = ge.attributes.position, P = new Float32Array(t.v * 3); for (let i = 0; i < t.v; i++) { P[i * 3] = t.lo[0] + q.getX(i) * t.sp[0]; P[i * 3 + 1] = t.lo[1] + q.getY(i) * t.sp[1]; P[i * 3 + 2] = t.lo[2] + q.getZ(i) * t.sp[2] }
      ge.setAttribute('position', new T.BufferAttribute(P, 3)); const n = ge.attributes.normal, N = new Float32Array(t.v * 3); for (let i = 0; i < t.v; i++) { N[i * 3] = n.getX(i); N[i * 3 + 1] = n.getY(i); N[i * 3 + 2] = n.getZ(i) } ge.setAttribute('normal', new T.BufferAttribute(N, 3))
      const m = new T.Mesh(ge, material(t.m)); m.castShadow = !t.m.startsWith('glas'); m.receiveShadow = true; o.add(m)
    }
  }
  return { G, baum: k.baum, hecke: k.hecke }
}
export async function gruen(ziel, { baum, hecke }, farbe = '5f7a3f') {
  const B = await lade('baeume'), je = [[], [], []]; for (const l of Object.values(baum)) for (const b of l) je[b[4]].push(b)
  const M = new T.Matrix4(), Q = new T.Quaternion(), Z = new T.Vector3(0, 0, 1), V = new T.Vector3(), S = new T.Vector3(), c = new T.Color(); let nr = 0
  je.forEach((l, a) => l.length && B.G['b' + a].children.forEach(m => {
    const laub = m.material.name.startsWith('laub'), i = new T.InstancedMesh(m.geometry, laub ? material(`laub:${farbe}:.8`) : m.material, l.length); i.castShadow = i.receiveShadow = true
    l.forEach((b, j) => { i.setMatrixAt(j, M.compose(V.set(b[0], b[1], b[2]), Q.setFromAxisAngle(Z, b[0] * 7.3 + b[1] * 3.1), S.set(b[3] * 1.05, b[3] * 1.05, b[3]))); if (laub) i.setColorAt(j, c.setScalar(.85 + ((b[0] * 13.7 % 1 + 1) % 1) * .4)) }); i.computeBoundingSphere(); ziel.add(i)
  }))
  const blatt = new T.BufferGeometry(); blatt.setAttribute('position', new T.Float32BufferAttribute([-.05, 0, 0, 0, -.026, 0, .05, 0, 0, 0, .026, 0], 3)); blatt.setAttribute('normal', new T.Float32BufferAttribute([0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1], 3)); blatt.setIndex([0, 1, 2, 0, 2, 3])
  let s = 5; const z = () => (s = s * 16807 % 2147483647) / 2147483647, alle = Object.values(hecke).flat(), dicht = handy ? 90 : 230, plaetze = []
  for (const [x0, y0, z0, x1, y1, z1, f] of alle) {
    const L = x1 - x0, W = y1 - y0, H = z1 - z0, F = [L * H, L * H, W * H, W * H, L * W], sum = F.reduce((a, b) => a + b)
    const kern = new T.Mesh(new T.BoxGeometry(L - .08, W - .08, H - .05).translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2 - .02), material('f:44562f:1')); kern.castShadow = kern.receiveShadow = true; ziel.add(kern)
    for (let i = 0; i < sum * dicht; i++) { let r = z() * sum, k = 0; while (r > F[k] && k < 4) r -= F[k++]; const p = [x0 + z() * L, y0 + z() * W, z0 + z() * H], n = [0, 0, 0]; if (k < 2) { p[1] = k ? y1 : y0; n[1] = k ? 1 : -1 } else if (k < 4) { p[0] = k === 3 ? x1 : x0; n[0] = k === 3 ? 1 : -1 } else { p[2] = z1; n[2] = 1 } plaetze.push([p, n]) }
  }
  if (plaetze.length) {
    const i = new T.InstancedMesh(blatt, material('laub:6f8d49:.8'), plaetze.length), N = new T.Vector3(); i.receiveShadow = true
    plaetze.forEach(([p, n], j) => { N.set(n[0] + z() * 1.5 - .75, n[1] + z() * 1.5 - .75, n[2] + z() * 1.5 - .5).normalize(); Q.setFromUnitVectors(Z, N); i.setMatrixAt(j, M.compose(V.set(...p).addScaledVector(N, .03), Q, S.setScalar(.8 + z() * .7))); i.setColorAt(j, c.setScalar(.7 + z() * .6)) }); i.computeBoundingSphere(); ziel.add(i)
  }
}
export function buehne({ papier, dunst = [70, 190], ao = true, schatten = 34, mitte = [13, 4, -5] }) {
  const cv = document.querySelector('#b3d'), r = new T.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' }); maxA = r.capabilities.getMaxAnisotropy()
  const dpr = Math.min(devicePixelRatio, handy ? 1.75 : 1.6); r.setPixelRatio(dpr); r.toneMapping = T.NeutralToneMapping; r.shadowMap.enabled = true; r.shadowMap.type = T.PCFShadowMap
  const sc = new T.Scene(), bg = new T.Color(papier); sc.background = bg; sc.fog = new T.Fog(papier, ...dunst)
  const welt = new T.Group(); welt.rotation.x = -Math.PI / 2; sc.add(welt)
  const kam = new T.PerspectiveCamera(30, 1, .3, 500), sonne = new T.DirectionalLight('#fff0d8', 3.4), sz = new T.Vector3(...mitte); sonne.castShadow = true; sonne.shadow.mapSize.setScalar(handy ? 2048 : 4096); Object.assign(sonne.shadow.camera, { left: -schatten, right: schatten, top: schatten, bottom: -schatten, near: 1, far: 220 }); sonne.shadow.bias = -.0004; sonne.shadow.normalBias = .04; sonne.target.position.copy(sz); sc.add(sonne, sonne.target)
  // Himmel als Umgebungslicht
  const pm = new T.PMREMGenerator(r), hs = new T.Scene(), hm = new T.ShaderMaterial({ side: T.BackSide, uniforms: { o: { value: new T.Color('#bcd4ee') }, h: { value: new T.Color('#fdf6ea') }, u: { value: new T.Color('#a9a48f') } }, vertexShader: 'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec3 d;uniform vec3 o,h,u;void main(){float y=normalize(d).y;vec3 c=y>0.?mix(h,o,pow(y,.55)):mix(h*.75,u*.55,pow(-y,.4));gl_FragColor=vec4(c,1.);}' }); hs.add(new T.Mesh(new T.SphereGeometry(10, 32, 16), hm)); let rt
  const himmel = (o, h, st = 1, u) => { hm.uniforms.o.value.set(o); hm.uniforms.h.value.set(h); if (u) hm.uniforms.u.value.set(u); const n = pm.fromScene(hs, 0, .1, 100); sc.environment = n.texture; rt?.dispose(); rt = n; sc.environmentIntensity = st }
  himmel('#bcd4ee', '#fdf6ea', .82)
  const richte = (hoehe, azimut) => { const h = hoehe * Math.PI / 180, a = azimut * Math.PI / 180; sonne.position.set(sz.x - Math.sin(a) * Math.cos(h) * 100, sz.y + Math.sin(h) * 100, sz.z + Math.cos(a) * Math.cos(h) * 100) }   // 0 = Sueden, + = Westen (links)
  richte(42, 38)
  ao = ao && !handy && !/ruhig/.test(location.search)
  // Szene -> Puffer mit Tiefe, daraus Kontaktschatten, dann Ausgabe
  const ziel = new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, samples: 4 }), hz = new T.WebGLRenderTarget(4, 4, { depthBuffer: false }); ziel.depthTexture = new T.DepthTexture(4, 4, T.UnsignedIntType)
  const voll = new T.Scene(), flach = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1), netz = new T.Mesh(new T.PlaneGeometry(2, 2)); netz.frustumCulled = false; voll.add(netz)
  const vs = 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}', PI = { value: new T.Matrix4() }, PR = { value: new T.Matrix4() }, gr = { value: new T.Vector2() }
  const mao = new T.ShaderMaterial({ depthTest: false, depthWrite: false, toneMapped: false, uniforms: { d: { value: ziel.depthTexture }, PI, PR }, vertexShader: vs, fragmentShader: `varying vec2 v;uniform sampler2D d;uniform mat4 PI,PR;
    vec3 ort(vec2 u){vec4 q=PI*vec4(vec3(u,texture2D(d,u).x)*2.-1.,1.);return q.xyz/q.w;}
    void main(){float z=texture2D(d,v).x;if(z>.99999){gl_FragColor=vec4(1.);return;}vec3 p=ort(v),n=normalize(cross(dFdx(p),dFdy(p)));
    float a=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2832,s=0.;
    for(int i=0;i<14;i++){float f=(float(i)+.5)/14.,w=a+float(i)*2.39996,r=sqrt(f);vec3 h=vec3(cos(w)*r,sin(w)*r,sqrt(1.-f));vec3 t=normalize(abs(n.y)<.9?cross(n,vec3(0,1,0)):cross(n,vec3(1,0,0))),b=cross(n,t);
      vec3 q=p+n*.03+(t*h.x+b*h.y+n*h.z)*mix(.15,1.5,fract(float(i)*.618));vec4 c=PR*vec4(q,1.);vec2 u=c.xy/c.w*.5+.5;float y=ort(u).z-q.z;s+=step(.03,y)*smoothstep(2.6,1.,y);}
    gl_FragColor=vec4(vec3(1.-s/14.),1.);}` })
  const aus = new T.ShaderMaterial({ depthTest: false, depthWrite: false, defines: ao ? { AO: 1 } : {}, uniforms: { c: { value: ziel.texture }, d: { value: ziel.depthTexture }, a: { value: hz.texture }, gr, PI }, vertexShader: vs, fragmentShader: `varying vec2 v;uniform sampler2D c,d,a;uniform vec2 gr;uniform mat4 PI;
    float tz(vec2 u){vec4 q=PI*vec4(0.,0.,texture2D(d,u).x*2.-1.,1.);return q.z/q.w;}
    void main(){vec4 f=texture2D(c,v);
    #ifdef AO
    float z0=tz(v),s=0.,g=0.;for(int x=-2;x<2;x++)for(int y=-2;y<2;y++){vec2 u=v+(vec2(x,y)+.5)*gr;float w=exp(-abs(tz(u)-z0)*3.)+1e-4;s+=texture2D(a,u).x*w;g+=w;}
    f.rgb*=mix(1.,pow(s/g,1.5),smoothstep(120.,60.,-z0)*.85);
    #endif
    gl_FragColor=vec4(f.rgb,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }` })
  let W, H, laut = true; neu = () => { laut = true }
  const masse = () => { W = cv.clientWidth; H = cv.clientHeight; r.setSize(W, H, false); const w = Math.round(W * dpr), h = Math.round(H * dpr); ziel.setSize(w, h); hz.setSize(w >> 1, h >> 1); gr.value.set(2 / w, 2 / h); kam.aspect = W / H; laut = true }
  addEventListener('resize', masse); masse()
  const A = new T.Vector3(), Z = new T.Vector3()
  const blick = (p, z, fov, rechts = 0, hoch = 0) => { kam.fov = fov; kam.position.set(p[0], p[2], -p[1]); Z.set(z[0], z[2], -z[1]); kam.lookAt(Z); kam.setViewOffset(W, H, -rechts * W, hoch * H, W, H); kam.updateProjectionMatrix() }
  const zeichne = () => { r.setRenderTarget(ziel); r.render(sc, kam); if (ao) { PI.value.copy(kam.projectionMatrixInverse); PR.value.copy(kam.projectionMatrix); netz.material = mao; r.setRenderTarget(hz); r.render(voll, flach) } netz.material = aus; r.setRenderTarget(null); r.render(voll, flach) }
  return { r, sc, bg, welt, kam, sonne, himmel, richte, blick, zeichne, neu: () => { laut = true }, faellig: () => { const l = laut; laut = false; return l }, hoch: () => W / H < 1 }
}
/** Kamerafahrt: Stuetzpunkte [stand, pos, ziel, fov, pos hochkant?, ziel hochkant?, fov?] */
export function fahrt(P, s) { let i = 0; while (i < P.length - 2 && s > P[i + 1][0]) i++; const a = P[i], b = P[i + 1], t = weich(a[0], b[0], s), v = (x, y) => x.map((q, j) => misch(q, y[j], t)); return [v(a[1], b[1]), v(a[2], b[2]), misch(a[3], b[3], t)] }
/** Scrollstand 0..n über die Kapitel (Mitte Kapitel i = i) */
export function stand() { const k = [...document.querySelectorAll('[data-k]')], y = scrollY + innerHeight / 2, m = k.map(e => e.offsetTop + e.offsetHeight / 2); if (y <= m[0]) return 0; for (let i = 0; i < m.length - 1; i++) if (y < m[i + 1]) return i + (y - m[i]) / (m[i + 1] - m[i]); return m.length - 1 }
export function lauf(b, tick) {
  let s = stand(); const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches
  const f = t => { requestAnimationFrame(f); if (document.hidden) return; const z = stand(), d = z - s; s = Math.abs(d) < .0004 || ruhig ? z : s + d * .12; if (tick(s, t) || Math.abs(d) > .0004 || b.faellig()) b.zeichne() }; requestAnimationFrame(f)
  document.querySelectorAll('[data-k]').forEach(e => new IntersectionObserver(q => q.forEach(i => e.classList.toggle('da', i.isIntersecting)), { rootMargin: '-35% 0px -35% 0px' }).observe(e))
}
export const eur = n => Math.round(n).toLocaleString('de-DE') + ' €'

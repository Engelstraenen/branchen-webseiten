import { T, V, klemm, weich, misch, wuerfel } from './geo.js'
import { stoff, U, bild, geladen, setzeA, RAUSCH } from './stoff.js'
import { flasche, hakenStoffe } from './haken.js'
import * as L from './lasten.js'
import * as K from './kran.js'
import * as H from './haus.js'
import * as G from './gelaende.js'
import * as A from './ablauf.js'
const $ = s => document.querySelector(s), such = new URLSearchParams(location.search), ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches
const cv = $('#welt'), klein = Math.min(innerWidth, innerHeight) < 560, R = Math.PI / 180
let r; try { if (such.has('ohne3d')) throw 0; const gl = cv.getContext('webgl2', { antialias: klein, powerPreference: 'high-performance', alpha: true, stencil: false }); if (!gl) throw 0; r = new T.WebGLRenderer({ canvas: cv, context: gl, antialias: klein }) } catch { flach() }
if (r) { start().catch(flach); cv.addEventListener('webglcontextlost', flach, { once: true }) }
/** Ohne WebGL: je Kapitel ein Standbild aus derselben Szene, Titel, Skala und Anzeige laufen weiter */
let istFlach = false
async function flach() {
  if (istFlach) return; istFlach = true; document.documentElement.classList.add('ohne3d'); const { buehne } = await import('./buehne.js'), WERT = [['5,7', '0,0'], ['6,2', '0,3'], ['12,1', '3,0'], ['14,3', '2,2'], ['22,5', '0,5'], ['19,8', '0,05'], ['18,8', '4,8'], ['11,5', '1,9']], q = $('.standbild source'), i = $('.standbild img'); let alt = 0
  buehne({ st: { taste: {} }, setze(p) { const k = Math.min(7, Math.round(p)); $('#hoehe').textContent = WERT[k][0]; $('#last').textContent = WERT[k][1]; if (k === alt) return; alt = k; q.srcset = `bild/k${k + 1}-h.webp`; i.src = `bild/k${k + 1}-q.webp`; i.alt = '' }, zeichne() {}, steuern: () => false, neu: () => false, ruhig: true, such, U, istStufe: () => 1, stufe() {}, HH: {} })
}

async function start() {
  setzeA(Math.min(8, r.capabilities.getMaxAnisotropy())); r.toneMapping = T.NeutralToneMapping; r.toneMappingExposure = 1; r.shadowMap.enabled = true; r.shadowMap.type = T.PCFShadowMap; r.shadowMap.autoUpdate = false
  T.ShaderChunk.tonemapping_pars_fragment = T.ShaderChunk.tonemapping_pars_fragment.replace('vec3 NeutralToneMapping( vec3 color ) {', 'vec3 NeutralToneMapping( vec3 color ) {color=mix(vec3(dot(color,vec3(.2126,.7152,.0722))),color,.9);color=pow(max(color,0.)/.5,vec3(1.17))*.5;')
  const DUNST = new T.Color(.80, .835, .86), sc = new T.Scene(), kam = new T.PerspectiveCamera(30, 1, .12, 1200); kam.matrixAutoUpdate = false; sc.fog = new T.FogExp2(DUNST, .00165)
  const GRAU = new T.Color(.96, .995, 1.09), HOLZ = { map: 'holz', mass: 1.3, rauh: .9, haus: 1, farbe: '#d8d2c6', makro: .25, innen: 'diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.3,.59,.11))),diffuseColor.rgb,.52);' }
  const rost = { map: 'rost', nr: 'rost_n' }, bew = new T.Color(1.25, 1.5, 1.75), M = {
    ...hakenStoffe(),
    beton: stoff({ map: 'beton', nr: 'beton_n', mass: 2.2, makro: .1, glatt: .68, norm: .42, farbe: new T.Color(1.12, 1.16, 1.26) }), betonW: stoff({ map: 'beton', nr: 'beton_n', mass: 3, makro: .16, glatt: .25, haus: 1, wuchs: 1, farbe: GRAU }),
    decke: stoff({ map: 'decke', nr: 'decke_n', mass: 4.6, makro: .2, haus: 1, farbe: GRAU }), deckeW: stoff({ map: 'decke', nr: 'decke_n', mass: 4.6, makro: .2, haus: 1, wuchs: 1, farbe: GRAU }),
    erde: stoff({ map: 'erde', nr: 'erde_n', mass: 5, makro: .3, norm: 1.4, haus: 1 }), erdeW: stoff({ map: 'erde', nr: 'erde_n', mass: 5, makro: .3, norm: 1.4, wuchs: 1 }),
    boden: stoff({ map: 'erde', nr: 'erde_n', mass: 6.5, makro: .3, norm: 1.4, innen: `{diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.3,.5,.2))),diffuseColor.rgb,.55)*mix(.72,1.12,smoothstep(.3,.65,vn(vec3(vWelt.xz*.09,2.))*.7+vn(vec3(vWelt.xz*.5,5.))*.3));vec2 sp=vec2(9.);for(int i=0;i<5;i++){float fi=float(i);float c=-34.+fi*15.+7.*sin(vWelt.x*(.05+.012*fi)+fi*2.1)+vWelt.x*(.25-.13*fi);float e=abs(abs(vWelt.z-c)-1.02);sp=min(sp,vec2(e,9.));}float tr=smoothstep(.34,.18,sp.x);diffuseColor.rgb*=1.-tr*(.30+.2*step(.5,fract((vWelt.x+vWelt.z*.3)*3.2)));float d=length(max(max(vec2(-58.,-20.)-vWelt.xz,vWelt.xz-vec2(53.,66.)),0.));float g=smoothstep(3.,14.,d);float k=vn(vec3(vWelt.xz*.05,4.));vec3 stadt=mix(vec3(.30,.31,.31),vec3(.17,.20,.12),smoothstep(.45,.62,k));diffuseColor.rgb=mix(diffuseColor.rgb,stadt*(.8+.4*vn(vWelt*.6)),g);}` }),
    bohle: stoff({ ...HOLZ, nr: 'beton_n', mass: 1.7, norm: .7, makro: .4, farbe: new T.Color(.56, .55, .53), innen: 'diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.3,.59,.11))),diffuseColor.rgb,.5);diffuseColor.rgb*=.62+.7*vn(vec3(vWelt.x*.9,vWelt.y*2.2,vWelt.z*.9));' }), traeger: stoff({ ...rost, mass: 1.4, metall: .25, haus: 1, farbe: new T.Color(1.35, 1.35, 1.35) }),
    bewehrung: stoff({ ...rost, mass: .5, metall: .35, farbe: bew, haus: 1 }), bewehrungW: stoff({ ...rost, mass: .5, metall: .35, farbe: bew, wuchs: 1, haus: 1 }),
    kette: stoff({ metall: .55, rauh: .5, farbe: '#57524d', makro: .25 }), seil: stoff({ metall: .5, rauh: .55, farbe: '#4a4b4d' }), zink: stoff({ metall: .5, rauh: .55, farbe: '#9ea3a5', makro: .2 }),
    kuebel: stoff({ map: 'beton', nr: 'beton_n', mass: 1.1, norm: .75, metall: .12, rauh: .9, farbe: '#e6e4e0', glatt: .3, innen: 'float sp=vn(vOrt*vec3(23.,9.,23.));float ro=smoothstep(.72,.84,vn(vOrt*vec3(9.,14.,9.))*.6+vn(vOrt*38.)*.4);diffuseColor.rgb=mix(diffuseColor.rgb*(.72+.5*sp),vec3(.19,.10,.06),ro*.75);float lf=vn(vec3(atan(vOrt.z,vOrt.x)*14.,vOrt.y*.8,2.));diffuseColor.rgb*=.86+.26*lf;' }),
    gummi: stoff({ rauh: .85, farbe: '#1a1a1a', makro: .2 }), krangelb: stoff({ map: 'lack', nr: 'lack_n', mass: 2, rauh: .8, makro: .12, farbe: '#efb03a' }), mobilgelb: stoff({ rauh: .42, makro: .05, farbe: '#e6ac1c', env: 1 }),
    fassade: stoff({ map: 'beton', nr: 'beton_n', mass: 2.8, makro: .07, glatt: .66, norm: .3, farbe: new T.Color(1.42, 1.48, 1.62) }), fassadeW: stoff({ map: 'beton', nr: 'beton_n', mass: 3.6, norm: .4, makro: .05, glatt: .86, wuchs: 1, farbe: new T.Color(2.1, 2.2, 2.46) }),
    rahmen: stoff({ rauh: .45, metall: .3, farbe: '#33373b' }), rahmenW: stoff({ rauh: .45, metall: .3, farbe: '#33373b', wuchs: 1 }), klarglas: stoff({ rauh: .04, metall: .3, farbe: '#7f979d', durch: .5, env: 1.6 }), glas: stoff({ rauh: .05, metall: .5, farbe: '#2b363b', env: 1.5 }), glasW: stoff({ rauh: .05, metall: .45, farbe: '#3f4c52', env: 1.5, wuchs: 1 }),
    gelaenderW: stoff({ rauh: .5, metall: .4, farbe: '#3a3f43', wuchs: 1 }), dunkel: stoff({ rauh: .62, metall: .2, farbe: '#24272a' }), kabine: stoff({ rauh: .5, metall: .35, farbe: '#3b4043', makro: .15 }), leine: stoff({ rauh: .8, farbe: '#a8481c' }), alu: stoff({ rauh: .35, metall: .85, farbe: '#8e9498' }), griff: stoff({ rauh: .38, farbe: '#17181a' }), grau: stoff({ rauh: .5, metall: .15, makro: .08, farbe: '#2f3a45' }), chrom: stoff({ rauh: .12, metall: 1, farbe: '#cfd5d8' }),
    warn: stoff({ rauh: .5, innen: 'float ws=step(.5,fract((vOrt.x+vOrt.y+vOrt.z)*1.6));diffuseColor.rgb=mix(vec3(.78,.76,.72),vec3(.55,.045,.03),ws);' }), containerw: stoff({ rauh: .55, metall: .1, makro: .12 }),
    tanne: stoff({ map: 'tanne', schnitt: .4, doppel: 1, rauh: .75, farbe: new T.Color(1.35, 1.2, 1.3), licht: 'reflectedLight.directDiffuse+=diffuseColor.rgb*directionalLights[0].color*.09;' }), zweigkern: stoff({ rauh: 1, farbe: '#26341c' }), band: stoff({ doppel: 1, rauh: .42 }),
    stadt: stoff({ map: 'fassaden', rauh: .9 }), dach: stoff({ map: 'dach', rauh: .85, doppel: 1 }), laub: stoff({ map: 'laub', schnitt: .35, doppel: 1, rauh: .85, farbe: new T.Color(.42, .43, .62) }), fern: stoff({ rauh: .9 }),
    pflaster: stoff({ map: 'decke', nr: 'decke_n', mass: 3.4, makro: .12, farbe: '#e8e4dc' }), asphalt: stoff({ map: 'decke', nr: 'erde_n', mass: 5, norm: .5, makro: .15, farbe: new T.Color(.42, .44, .5) }), rasen: stoff({ rauh: 1, farbe: '#5d6b3a', makro: .4 }),
    holz: stoff(HOLZ), holzW: stoff({ ...HOLZ, wuchs: 1 }), schalW: stoff({ ...HOLZ, wuchs: 1, farbe: '#b9a98c', innen: HOLZ.innen + 'if(vWN.y>.5){vec2 sp=vec2(vWelt.x/2.5,vWelt.z/1.25);vec2 sf=fract(sp),si=floor(sp);diffuseColor.rgb*=.72+.42*h31(vec3(si,3.));vec2 sk=min(sf,1.-sf)*vec2(2.5,1.25);diffuseColor.rgb*=mix(.42,1.,smoothstep(.004,.014,min(sk.x,sk.y)));diffuseColor.rgb*=.8+.35*vn(vWelt*1.7);}' })
  }
  const zeitl = {}, je = (n, o) => e => zeitl[n + e] ??= stoff({ ...o, wuchs: 1, ende: e }), mach = { klein, holz: je('h', HOLZ), stahl: je('s', { metall: .5, rauh: .55, farbe: '#8f9496', haus: 1 }), bewehrung: je('b', { ...rost, mass: .5, metall: .35, farbe: bew, haus: 1 }) }
  // --- Aufbau
  const HIM = G.himmel(); HIM.material.uniforms.dunst.value.copy(DUNST); sc.add(HIM); sc.add(G.boden(M), G.stadt(M, klein)); const platz = G.platz(M), fertig = G.fertig(M); sc.add(platz, fertig)
  const grube = H.grube(M), rand = new T.Group(), rh = wuerfel(6); { const h = new (await import('./geo.js')).Netz(), s = new (await import('./geo.js')).Netz(); H.schutz(h, s, [[-15.7, 13.3], [15.7, 13.3], [15.7, -13.3], [-15.7, -13.3]], 0, rh, true, 2.4); rand.add(h.bau(M.holz), s.bau(M.zink)) } const bau = H.rohbau(M, mach), fas = H.fassade(M), fuell = H.fuellung(M), frisch = H.frisch(A.Q3, klein), leine = H.leine(M); sc.add(leine, grube, rand, bau, fas, fuell, frisch)
  const tk = K.turmkran(M), mob = K.mobilkran(M), kab = K.kabine(M, (x, y, t) => V((x - 585) / A.KAB.f * t, -(y - 320) / A.KAB.f * t, -t), { holme: [[[476, -60, 1.0], [476, 490, 1.0], .037], [[476, 484, 1.0], [250, 592, .82], .028], [[476, 484, 1.0], [862, 614, .92], .03], [[1066, -60, 1.0], [968, 560, .9], .044], [[1030, 418, .95], [1200, 512, .8], .026]], flaechen: [[[[1022, 428, .96], [1210, 520, .8], [1210, 700, .7], [930, 700, .8]]], [[[470, 470, 1.01], [520, 512, 1.0], [470, 512, 1.0]]]], griffe: [[235, 452, .74, 1], [862, 466, .74, 1]], schirm: [515, 556, .8, .74, -.12] })
  sc.add(tk, mob); mob.position.set(A.MOB.x, 0, A.MOB.z); mob.rotation.y = A.MOB.ry; mob.userData.ober.rotation.y = A.MOB.dreh; const spitze = mob.userData.stell(A.MOB.h)
  kab.position.set(...K.TK.cab); kab.rotation.set(A.KAB.neig * R, -Math.PI / 2 - A.KAB.dreh * R, 0, 'YXZ'); tk.userData.kopf.add(kab)
  const hk = flasche(M), last = { korb: L.korb(M), kuebel: L.kuebel(M), treppe: L.treppe(M), gestell: L.gestell(M), kranz: L.kranz(M, klein ? 12 : 19), wand: L.wandteil(M), stueck: L.auslegerstueck(M) }, st2 = {}; sc.add(hk); for (const k in last) sc.add(last[k])
  const { Netz } = await import('./geo.js'), sn = new Netz(); sn.rohr([0, 0, 0], [0, 1, 0], .0085, 8, .0085, false); const seile = []; for (const x of [-1, 1]) for (const z of [0, 1]) { const m = sn.p ? sn.bau(M.seil) : seile[0].m.clone(); seile.push({ m, x, z }); m.frustumCulled = false; sc.add(m) }
  // Betonstrahl
  const stg = new T.CylinderGeometry(1, 1, 1, 26, 30, true); stg.translate(0, -.5, 0); stg.setAttribute('color', new T.Float32BufferAttribute(new Float32Array(stg.attributes.position.count * 3).fill(1), 3)); const nassK = `${RAUSCH}`
  const strahl = new T.Mesh(stg, stoff({ rauh: .42, farbe: '#5e5a52', vkopf: `uniform float uZeit;${RAUSCH}`, vert: 'float sw=atan(position.z,position.x);vec3 sq=vec3(cos(sw)*1.6,position.y*3.2+uZeit*1.5,sin(sw)*1.6);float sd=vn(sq*1.6)*.6+vn(sq*4.1)*.4;transformed.xz*=(.128-.022*smoothstep(0.,-.3,position.y)+.05*smoothstep(-.78,-1.,position.y))*(.74+.52*sd);', innen: 'float bk=vn(vec3(vWelt.x*34.,vWelt.y*34.+uZeit*16.,vWelt.z*34.))*.6+vn(vec3(vWelt.x*80.,vWelt.y*80.+uZeit*38.,vWelt.z*80.))*.4;diffuseColor.rgb*=.62+.66*bk;' })); strahl.castShadow = true; sc.add(strahl)
  // --- Licht
  const so = new T.DirectionalLight('#fff1da', 3.5); so.castShadow = true; so.shadow.mapSize.setScalar(klein ? 2048 : 3072); so.shadow.bias = -.0003; so.shadow.normalBias = .03; so.shadow.radius = 2.2; sc.add(so, so.target)
  { const pm = new T.PMREMGenerator(r), s = new T.Scene(); s.add(new T.Mesh(new T.SphereGeometry(10, 32, 16), new T.ShaderMaterial({ side: T.BackSide, vertexShader: 'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec3 d;void main(){vec3 n=normalize(d);float y=n.y;vec3 c=y>0.?mix(vec3(.93,.95,.96),vec3(.40,.60,.86),pow(y,.6)):mix(vec3(.44,.41,.37),vec3(.25,.22,.19),pow(-y,.5));c+=vec3(1.5,1.35,1.1)*pow(max(dot(n,normalize(vec3(-.5,.7,.5))),0.),24.);gl_FragColor=vec4(c,1.);}' }))); sc.environment = pm.fromScene(s, .02, .1, 100).texture; sc.environmentIntensity = .78 }
  // --- Ausgabe: Szene in Puffer, Kontaktschatten, Tonwerte
  const ao = !klein && !such.has('ohneao'), ziel = new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, samples: 4 }), az = new T.WebGLRenderTarget(4, 4, { depthBuffer: false }); ziel.depthTexture = new T.DepthTexture(4, 4, T.UnsignedIntType)
  const voll = new T.Scene(), flach = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1), netz = new T.Mesh(new T.PlaneGeometry(2, 2)); netz.frustumCulled = false; voll.add(netz); const vs = 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}', PI = { value: new T.Matrix4() }, PR = { value: new T.Matrix4() }, gr = { value: new T.Vector2() }
  const mao = new T.ShaderMaterial({ depthTest: false, depthWrite: false, toneMapped: false, uniforms: { d: { value: ziel.depthTexture }, PI, PR }, vertexShader: vs, fragmentShader: `varying vec2 v;uniform sampler2D d;uniform mat4 PI,PR;
    vec3 ort(vec2 u){vec4 q=PI*vec4(vec3(u,texture2D(d,u).x)*2.-1.,1.);return q.xyz/q.w;}
    void main(){float z=texture2D(d,v).x;vec3 p=ort(v);if(z>.99999||p.z<-90.){gl_FragColor=vec4(1.);return;}vec3 n=normalize(cross(dFdx(p),dFdy(p)));
    float a=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2832,s=0.,W=clamp(-p.z*.12,.12,1.3);
    for(int i=0;i<10;i++){float f=(float(i)+.5)/10.,w=a+float(i)*2.39996,r=sqrt(f);vec3 h=vec3(cos(w)*r,sin(w)*r,sqrt(1.-f));vec3 t=normalize(abs(n.y)<.9?cross(n,vec3(0,1,0)):cross(n,vec3(1,0,0))),b=cross(n,t);
      vec3 q=p+n*.02*W+(t*h.x+b*h.y+n*h.z)*W*mix(.1,1.,fract(float(i)*.618));vec4 c=PR*vec4(q,1.);vec2 u=c.xy/c.w*.5+.5;float y=ort(u).z-q.z;s+=step(.02*W,y)*smoothstep(2.*W,.8*W,y);}
    gl_FragColor=vec4(vec3(1.-s/10.),1.);}` })
  const aus = new T.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { c: { value: ziel.texture }, d: { value: ziel.depthTexture }, a: { value: az.texture }, gr, PI }, vertexShader: vs, fragmentShader: `varying vec2 v;uniform sampler2D c,d,a;uniform vec2 gr;uniform mat4 PI;
    float tz(vec2 u){vec4 q=PI*vec4(0.,0.,texture2D(d,u).x*2.-1.,1.);return q.z/q.w;}
    void main(){vec4 f=texture2D(c,v);float z0=tz(v),s=0.,g=0.;for(int x=-2;x<2;x++)for(int y=-2;y<2;y++){vec2 u=v+(vec2(x,y)+.5)*gr;float w=exp(-abs(tz(u)-z0)*4./max(1.,-z0*.12))+1e-4;s+=texture2D(a,u).x*w;g+=w;}
    f.rgb*=mix(1.,pow(s/g,1.35),smoothstep(90.,50.,-z0)*.85);
    gl_FragColor=vec4(f.rgb,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    float kr=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;gl_FragColor.rgb+=kr*.012;
    }` })
  let B, Hh, dpr = 1, stufe = klein ? 1.75 : Math.min(1.5, devicePixelRatio), hoch = false; const e4 = new T.Euler(0, 0, 0, 'YXZ')
  const masse = () => { B = cv.clientWidth; Hh = cv.clientHeight; dpr = Math.min(devicePixelRatio, stufe, 1.75); r.setPixelRatio(dpr); r.setSize(B, Hh, false); const w = Math.round(B * dpr), h = Math.round(Hh * dpr); if (ao) { const n = dpr > 1.2 ? 2 : 4; if (ziel.samples !== n) { ziel.samples = n; ziel.dispose() } ziel.setSize(w, h); az.setSize(w >> 1, h >> 1); gr.value.set(2 / w, 2 / h) } hoch = B / Hh < 1; neu = true }; let neu = true
  function stelle(k) {
    const a = B / Hh, W = 640 * a; let f = k.f; f *= hoch ? (a < .462 ? (a / .462) ** .8 : (a / .462) ** -.38) : a < 1.83 ? a / 1.83 : 1; const n = kam.near, F = kam.far; kam.projectionMatrix.set(2 * f / W, 0, -2 * k.cx * (hoch ? 1 : f / k.f) / W, 0, 0, 2 * f / 640, -(1 - 2 * k.hor / 640), 0, 0, 0, -(F + n) / (F - n), -2 * F * n / (F - n), 0, 0, -1, 0); kam.projectionMatrixInverse.copy(kam.projectionMatrix).invert()
    kam.position.copy(k.P); kam.quaternion.setFromEuler(e4.set(k.n, -Math.PI / 2 - k.a, 0)); kam.updateMatrix(); kam.updateMatrixWorld(true)
  }
  // --- Steuerung in der Kabine
  const st = { a: 0, L: 0, h: 0, za: 0, zL: 0, zh: 0, ab: false, taste: {} }
  const maul = (a, l, y) => V(K.TK.x + Math.cos(a) * l, y, K.TK.z + Math.sin(a) * l)
  const unten = () => st.ab ? 1.0 : -last.gestell.userData.unten
  const frei = (da, dL, dh) => { const l = A.KAB.L + dL, a = A.KAB.jib * R + da, y = A.KAB.y + dh; if (l < 7 || l > 46 || Math.abs(da) > 1.0 || y > 28.2) return false; const o = maul(a, l, y), b = y - unten(), m = st.ab ? .3 : 1.5; const boden = Math.abs(o.x) < 13.45 && Math.abs(o.z) < 11.05 ? 15.6 : 0; if (b < boden - 1e-6) return false; return !(Math.abs(o.x) < 13.45 + m && Math.abs(o.z) < 11.05 + m && b < 15.6) }
  const flaeche = () => { const o = maul(A.KAB.jib * R + st.a, A.KAB.L + st.L, 0), x = Math.abs(o.x), z = Math.abs(o.z); return x < 11.7 && z < 9.3 ? 15.6 : x > 15.3 || z > 12.9 ? 0 : -1 }   // Dach, Boden oder Kante
  function steuern(dt, w) {
    const t = st.taste, zi = [(t.ArrowRight || t.d ? 1 : 0) - (t.ArrowLeft || t.a ? 1 : 0) + st.jx, (t.ArrowUp || t.w ? 1 : 0) - (t.ArrowDown || t.s ? 1 : 0) + st.jy, (t.r || t.PageUp ? 1 : 0) - (t.f || t.PageDown ? 1 : 0) + st.jh], k = 1 - Math.exp(-dt * 3.2); st.za += (zi[0] * .22 - st.za) * k; st.zL += (zi[1] * 6 - st.zL) * k; st.zh += (zi[2] * 3.4 - st.zh) * k
    if (w < .5) { st.za = st.zL = st.zh = 0 } if (Math.abs(st.za) + Math.abs(st.zL) + Math.abs(st.zh) < 1e-3) return false
    if (frei(st.a + st.za * dt, st.L, st.h)) st.a += st.za * dt; else st.za = 0; if (frei(st.a, st.L + st.zL * dt, st.h)) st.L += st.zL * dt; else st.zL = 0
    if (st.ab && st.h > st.ab.y - A.KAB.y + .7) st.weg = true; if (st.ab && !st.weg) { st.zh = Math.max(0, st.zh); st.za = st.zL = 0 }
    const nh = st.h + st.zh * dt; if (frei(st.a, st.L, nh)) st.h = nh; else if (st.zh < 0 && !st.ab && flaeche() >= 0) { st.h = flaeche() - last.gestell.userData.unten - A.KAB.y; const o = maul(A.KAB.jib * R + st.a, A.KAB.L + st.L, A.KAB.y + st.h); st.ab = o; st.weg = false; st.zh = 0 } else st.zh = 0
    if (st.ab && st.weg && st.zh < 0 && st.h <= st.ab.y - A.KAB.y + .02 && Math.hypot(maul(A.KAB.jib * R + st.a, A.KAB.L + st.L, 0).x - st.ab.x, maul(A.KAB.jib * R + st.a, A.KAB.L + st.L, 0).z - st.ab.z) < .8) { st.h = st.ab.y - A.KAB.y; st.a = Math.atan2(st.ab.z - K.TK.z, st.ab.x - K.TK.x) + 2 * Math.PI - A.KAB.jib * R; st.L = Math.hypot(st.ab.x - K.TK.x, st.ab.z - K.TK.z) - A.KAB.L; st.ab = false; st.zh = 0 }
    return true
  }
  st.jx = st.jy = st.jh = 0
  const zeig = { hoehe: $('#hoehe'), last: $('#last') }, komma = (n, k = 1) => n.toFixed(k).replace('.', ',').replace('-', '\u2212')
  // --- Zustand fuer Scrollstand p
  function setze(p) {
    U.uP.value = p; const kp = A.kranplus(p); tk.userData.hoch.visible = kp > 0; const k = A.kamera(p, hoch), h = A.haken(p), w5 = weich(3.88, 3.94, p) * (1 - weich(4.12, 4.2, p)), wj = weich(3.62, 3.86, p) * (1 - weich(4.36, 4.5, p)); let o = h.o, la = h.last
    if (w5 > 0) { const z = maul(A.KAB.jib * R + st.a, A.KAB.L + st.L, A.KAB.y + st.h); o = o.clone().lerp(z, w5); if (w5 >= 1) o = z }
    else { st.a = st.L = st.h = st.za = st.zL = st.zh = 0; st.ab = false }
    // Ausleger zeigt immer auf den Haken; in der Kabine dreht die Welt mit
    const amMob = p > 6.42; if (amMob) { o = V(spitze.x, 0, spitze.z).applyAxisAngle(V(0, 1, 0), A.MOB.dreh).applyAxisAngle(V(0, 1, 0), A.MOB.ry).add(V(A.MOB.x, 0, A.MOB.z)); o.y = misch(11.5, 10.6, weich(7.02, 7.5, p)); la = 'stueck'; h.d = dq(-105, 25) }
    const jib = Math.atan2(o.z - K.TK.z, o.x - K.TK.x), LL = Math.hypot(o.x - K.TK.x, o.z - K.TK.z); if (!amMob) { tk.userData.kopf.rotation.y = -jib; tk.userData.kopf.position.y = kp; tk.userData.katze.position.x = LL }
    if (w5 > 0 && (st.a || st.L)) { const a = A.KAB.jib * R + st.a * w5, q = tk.userData.kopf, c = V(...K.TK.cab).applyAxisAngle(V(0, 1, 0), -a).add(V(K.TK.x, 0, K.TK.z)), c0 = V(...K.TK.cab).applyAxisAngle(V(0, 1, 0), -A.KAB.jib * R).add(V(K.TK.x, 0, K.TK.z)); k.P.add(c.sub(c0)); k.a += st.a * w5 }
    kab.visible = p > 3.55 && p < 4.75; tk.userData.kabAussen.visible = !kab.visible; tk.userData.kopf.visible = tk.userData.unten.visible = p < 6.42; tk.userData.kurz.visible = p >= 6.42; mob.visible = p >= 6.42
    if (kab.visible && wj < 1) { /* Kabine sitzt am Ausleger, Kamera faehrt hinein */ }
    stelle(k); HIM.position.copy(kam.position)
    hk.position.copy(o); hk.rotation.y = h.d; hk.visible = true; const oben = amMob ? spitze.y : K.TK.yJ - .3 + kp, uh = hk.userData, yb = o.y + uh.oben, Lh = oben - yb; seile.forEach(s => { const x = s.x * uh.rolle, z = uh.seilZ[s.z], c = Math.cos(h.d), q = Math.sin(h.d); s.m.position.set(o.x + x * c + z * q, yb, o.z - x * q + z * c); const d = o.distanceTo(kam.position), dick = Math.max(1, d / 16); s.m.scale.set(dick, Lh, dick) })
    for (const n in last) { const g = last[n], s = A.steht[n]; let ist = la === n, ort = o; if (n === 'gestell' && w5 > 0 && st.ab) ort = w5 < 1 ? o.clone().lerp(st.ab, w5) : st.ab; if (!ist && s && p >= s[0] && p < s[1]) { ist = true; ort = s[2] } g.visible = ist; if (ist) { g.position.copy(ort); g.rotation.y = n === 'stueck' ? 60 * R : n === 'wand' && ort === o ? A.drehWand(p) : (A.DREHL[n] || 0) * R; if ((s && p >= s[0] && ort === s[2]) || (n === 'gestell' && st.ab && w5 > .5)) g.children.forEach(c => { if (c.isInstancedMesh || c.userData.los) c.visible = false }); else g.children.forEach(c => { c.visible = true }) } }
    // Beton
    const fl = weich(1.955, 1.975, p) * (1 - weich(2.31, 2.33, p)), yo = o.y + last.kuebel.userData.unten + .03, ua = frisch.userData, reif = weich(2.42, 2.72, p); ua.uR.value = p < 1.95 ? 0 : .28 + .3 * weich(1.95, 2.03, p) + 34 * klemm((p - 2.05) / .55) ** 1.8; ua.uH.value = .085 * weich(1.955, 2.0, p) * (1 - weich(2.33, 2.5, p)); ua.uNass.value = 1 - reif; frisch.visible = p > 1.95; const y0 = 9.3 - .262 + misch(.075, .262, weich(.62, 3.2, ua.uR.value)) * weich(1.95, 2, p) + ua.uH.value * .8
    strahl.visible = fl > .01 && la === 'kuebel'; strahl.position.set(o.x, yo, o.z); strahl.scale.set(1, Math.max(.01, (yo - y0) * (p < 1.975 ? fl : 1)), 1); if (p > 2.31) { strahl.position.y = misch(y0, yo, fl); strahl.scale.y = Math.max(.01, strahl.position.y - y0) }
    U.uDach.value = p < 1.45 ? -99 : misch(H.Y[0], H.Y[3], weich(1.5, 1.75, p)) + (p > 3.3 ? 6.3 * weich(3.38, 3.75, p) : 0)
    grube.visible = p < 1.75; rand.visible = p < 1.46; bau.visible = p > 1.2; fas.visible = p > 5.4; tk.userData.fern.visible = p < 4.55 && !(p > 4.34 && LL < 39); fuell.visible = p > 1.34; fertig.visible = p > 6.3; leine.visible = p > 5.3 && p < 6.6; platz.visible = p < 6.42
    const s = A.sonne(p); so.target.position.set(s[3], s[4], s[5]); so.position.set(s[0], s[1], s[2]).normalize().multiplyScalar(90).add(so.target.position); const c = so.shadow.camera; c.left = c.bottom = -s[6]; c.right = c.top = s[6]; c.near = 1; c.far = 190; c.updateProjectionMatrix(); schatten++; if (ruht || schatten % 2) r.shadowMap.needsUpdate = true
    // Anzeige: Hoehe des Hakenmauls ueber Strasse, Last aus den Massen des Modells
    const t = la === 'kuebel' ? misch(last.kuebel.userData.t, last.kuebel.userData.leer, klemm((p - 1.96) / .36)) : la && !(la === 'gestell' && st.ab && w5 > .5) ? last[la].userData.t : 0; zeig.hoehe.textContent = komma(o.y); zeig.last.textContent = komma(t, t < .1 && t > 0 ? 2 : 1); if (kab.visible) kab.userData.schirm(komma(t), komma(LL), komma(o.y), t * LL / 210); kab.userData.griffe.forEach((g, i) => { g.rotation.z = -(i ? 0 : st.za) * 1.3; g.rotation.x = (i ? st.zh * .07 : -st.zL * .045) })
    return p
  }
  let schatten = 0, ruht = true
  const dq = (a, d) => (-90 - a + d) * R
  const zeichne = () => { if (!ao) { r.setRenderTarget(null); r.render(sc, kam); return } r.setRenderTarget(ziel); r.render(sc, kam); PI.value.copy(kam.projectionMatrixInverse); PR.value.copy(kam.projectionMatrix); netz.material = mao; r.setRenderTarget(az); r.render(voll, flach); netz.material = aus; r.setRenderTarget(null); r.render(voll, flach) }
  await geladen(); masse()
  { const zw = new T.WebGLRenderTarget(96, 60, { type: T.HalfFloatType }); for (const p of [1.3, 1.6, 2, 2.25, 2.8, 3.5, 4, 4.8, 5.5, 6, 6.6, 7, 0]) { setze(p); r.setRenderTarget(ao ? zw : null); if (ao) r.render(sc, kam); else zeichne(); await new Promise(ok => setTimeout(ok)) } r.setRenderTarget(null); zw.dispose() }   // alles einmal zeichnen, damit beim Scrollen nichts nachlaedt
   addEventListener('resize', masse)
  const { buehne } = await import('./buehne.js'); buehne({ A, st, setze, zeichne, ruht: j => { ruht = j }, steuern, neu: () => { const n = neu; neu = false; return n }, cv, ruhig, such, r, U, stufe: q => { stufe = q; masse() }, istStufe: () => stufe, hoch: () => hoch, HH: { T, sc, kam, M, A, last, hk, tk, mob, so, r, stelle, masse } })
}

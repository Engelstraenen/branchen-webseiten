// Zwischenkapitel „Blick in die Haut“: aus dem Foto von Kapitel 2 in die Nadelspitze, Schichten auf, Farbe in die Lederhaut, Schichten zu.
// Alles haengt am Scrollstand (Ereignis „lauf“ am Element .haut). Fachliche Grundlage: FACHWISSEN/tattoo-hautschichten.md
import { WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, MeshPhysicalMaterial, MeshStandardMaterial, SpotLight, HemisphereLight, Color, Vector2, Vector3, Vector4, WebGLRenderTarget, HalfFloatType, LinearFilter,
  ShaderMaterial, OrthographicCamera, PlaneGeometry, TextureLoader, ACESFilmicToneMapping, PCFShadowMap, NoColorSpace, NoBlending, MathUtils, CatmullRomCurve3, TubeGeometry, BufferGeometry, ShaderChunk } from 'three';
import { B, TIEF, eH, dH, oben, linie, decke, schnitt, uv } from './form.js';
import { backe } from './stoffe.js';
import { liner } from './nadel.js';
import { farbe } from './farbe.js';
import { umgebung } from '../schmuck3d/licht.js';

const { clamp, lerp, degToRad } = MathUtils;
const teil = (x, a, b) => clamp((x - a) / (b - a), 0, 1), weich = t => t * t * (3 - 2 * t), sanft = t => t * t * t * (t * (t * 6 - 15) + 10);
export const LANG = 6.6;                                  // Laenge des Kapitels in eigenen Einheiten
// Nadelspitze im Foto (Anteil), Fotobreite in Pixeln, auf die sich „je Einheit“ bezieht, scharfer Ausschnitt [x, y, b, h]
const FOTO = { d: { x: .6115, y: .5527, w: 3584, h: 2016, je: 17, aus: [.5385, .4240, .1451, .1935] }, m: { x: .5944, y: .4099, w: 2016, h: 3584, je: 17, aus: [.4445, .3400, .2976, .1395] } };
const Z = { foto: [0, .98], schein: [.46, .97], kippt: [.92, 1.62], ober: [1.62, 2.05], leder: [2.42, 2.84], unter: [3.06, 3.36], zu: [3.66, 4.06], nadel: [3.82, 4.22], stich: [4.20, 4.62], hoch: [4.90, 5.16], zellen: [4.88, 5.24], sammeln: [4.98, 5.42], raus: [5.62, 6.10], heil: [5.66, 6.30] };
const TEXT = [[1.72, 'ober'], [2.52, 'leder'], [3.14, 'unter'], [3.96, 'nadel'], [5.02, 'zellen'], [5.86, 'heil']];
const leer = new Color(.0009, .0016, .0013);
const kopie = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }';

export async function start(wurzel) {
  const buehne = wurzel.closest('.buehne'), mass = wurzel.querySelector('.hautmass'), zahl = wurzel.querySelector('.hautzahl'), worte = [...buehne.querySelectorAll('.hwort')], kopf = document.querySelector('.kopf');
  const klein = Math.min(innerWidth, innerHeight) < 600, atem = () => new Promise(f => setTimeout(f, 0));
  const hochkant = () => matchMedia('(max-width:820px) and (orientation:portrait)').matches;
  const FA = hochkant() ? 'm' : 'd', FT = FOTO[FA];

  const leinwand = document.createElement('canvas'); leinwand.className = 'hautraum'; leinwand.setAttribute('aria-hidden', 'true');
  const renderer = new WebGLRenderer({ canvas: leinwand, antialias: false, powerPreference: 'high-performance', stencil: false });
  renderer.toneMapping = ACESFilmicToneMapping; renderer.toneMappingExposure = 1; renderer.autoClear = false; renderer.shadowMap.enabled = true; renderer.shadowMap.type = PCFShadowMap; renderer.shadowMap.autoUpdate = false;
  renderer.debug.checkShaderErrors = !!globalThis.HAUTTEST;
  const lader = new TextureLoader(), [foto, nah] = await Promise.all([wurzel.dataset[FA + 'Foto'], wurzel.dataset[FA + 'Nah']].map(u => lader.loadAsync(u)));
  for (const t of [foto, nah]) { t.colorSpace = NoColorSpace; t.generateMipmaps = false; t.minFilter = LinearFilter; }

  /* ---------- Oberflaechen ---------- */
  const oc = new OrthographicCamera(-1, 1, 1, -1, 0, 1), feld = new Mesh(new PlaneGeometry(2, 2)), os = new Scene(); feld.frustumCulled = false; os.add(feld);
  const env = umgebung(renderer); await atem();
  const G = klein ? { v: [2048, 1434], r: [1024, 717], h: 1536, o: 768 } : { v: [3072, 2150], r: [1536, 1075], h: 2048, o: 1024 };
  const bk = (art, w, h, m) => backe(renderer, feld, os, oc, art, w, h, m, atem);
  const tH = await bk('haut', G.h, G.h, [10, 10]), tL = await bk('leder', G.o, G.o, [10, 10]), tF = await bk('fett', G.o, G.o, [10, 10]), tV = await bk('vorn', ...G.v, [10, 7]), tR = await bk('rechts', ...G.r, [10, 7]);

  /* ---------- Stoffe: Relief + Rauheit aus einer Textur, warmes Durchscheinen, Linie rechnerisch ---------- */
  const U = { stich: { value: 1 }, heil: { value: 0 }, tinte: { value: 0 }, licht: { value: 1 } };
  const FREI = 'vec2 uvF = mat2(.8387, -.5446, .5446, .8387) * vMapUv * .82 + vec2(.317, .173);\n';   // umliegende Haut: gedreht, damit sich nichts spiegelt
  const stoff = (t, art, { relief = 1, glut = .05, lack = 0, um = false } = {}) => {
    const m = new MeshPhysicalMaterial({ map: t.farbe, normalMap: t.normal, normalScale: new Vector2(relief * .62, relief * .62), clearcoatNormalMap: t.normal, clearcoatNormalScale: new Vector2(relief * 1.25, relief * 1.25), roughness: 1, metalness: 0, clearcoat: lack, clearcoatRoughness: .36, envMapIntensity: .55, dithering: true });
    m.userData.dim = { value: 1 };
    m.onBeforeCompile = s => {
      Object.assign(s.uniforms, { uStich: U.stich, uHeil: U.heil, uTinte: U.tinte, uLicht: U.licht, uDim: m.userData.dim });
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vO;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvO = position;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vO; uniform float uStich, uHeil, uTinte, uLicht, uDim; float nass = 0.;
float hh(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hh(i), hh(i + vec2(1, 0)), f.x), mix(hh(i + vec2(0, 1)), hh(i + vec2(1, 1)), f.x), f.y); }
float ab(vec3 o){ float d = o.z - 1.; return abs(o.x - (.045 * d * d - .72)) / sqrt(1. + .0081 * d * d); }`)
        .replace('#include <map_fragment>', (um ? ShaderChunk.map_fragment.replace(/vMapUv/g, 'uvF') : '#include <map_fragment>') + '\n' + (art === 'haut' ? `
{ float r = vn(vO.xz * 9.), d = ab(vO) + (r - .5) * .05 + (vn(vO.xz * 23.) - .5) * .03, a = fwidth(d) * .75 + .012, fertig = smoothstep(uStich + .10, uStich - .02, vO.z + (r - .5) * .1);
  float neu = 1. - smoothstep(.130 - a, .130 + a, d), alt = 1. - smoothstep(.05, .235, ab(vO) + (r - .5) * .03), vio = 1. - smoothstep(.112 - a, .112 + a, d);
  vec3 c = diffuseColor.rgb; float rot = exp(-ab(vO) * 1.1) * fertig * (1. - uHeil); c = mix(c, c * vec3(1.02, .72, .62), .55 * rot);
  c = mix(c, c * vec3(.20, .17, .34) + vec3(.012, .004, .050), vio * .84 * (1. - fertig) * (1. - uHeil));
  c = mix(c, c * .03 + vec3(.0016, .0015, .0022), neu * fertig * .985 * (1. - uHeil));
  c = mix(c, c * vec3(.17, .185, .21) + vec3(.004, .0045, .0055), alt * .90 * fertig * uHeil);            // verheilt: grau, weich, Hautrelief laeuft darueber
  nass = neu * fertig * (1. - uHeil); diffuseColor.rgb = c; }` : art === 'leder' ? `
{ float r = vn(vO.xz * 17.), d = ab(vO) + (r - .5) * .16; diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * .10 + .002, (1. - smoothstep(.10, .27, d)) * .94 * smoothstep(uStich + .1, uStich - .05, vO.z)); }` : art === 'vorn' ? `
{ float r = vn(vO.xy * 13.) * .6 + vn(vO.xy * 31.) * .4, y = vO.y; vec2 q = vec2(vO.x / .34, (y + 1.36) / .74); float d = length(q) + (r - .5) * .75; diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(.30, .30, .34), uTinte * (1. - smoothstep(.25, 1.05, d)) * .62); }` : ''))
        .replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\n' + (um ? FREI : ''))
        .replace('#include <normal_fragment_maps>', um ? ShaderChunk.normal_fragment_maps.replace(/vNormalMapUv/g, 'uvF') : '#include <normal_fragment_maps>')
        .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = mix(texture2D(normalMap, vNormalMapUv).a, .20, nass * .8);')
        .replace('#include <opaque_fragment>', `outgoingLight += diffuseColor.rgb * vec3(1., .56, .40) * ${glut.toFixed(3)} * uLicht; outgoingLight *= uDim;\n#include <opaque_fragment>`);
    };
    m.customProgramCacheKey = () => 'haut-' + art + glut + um; return m;
  };
  const sHaut = stoff(tH, 'haut', { relief: 1.3, glut: .09, lack: .12 }), sFeld = stoff(tH, 'haut', { relief: 1.3, glut: .09, lack: .12, um: true }); sFeld.transparent = true;
  const schicht = [0, 1, 2].map(i => ({ v: stoff(tV, i === 1 ? 'vorn' : 'glatt', { relief: 1.1, glut: [.20, .15, .24][i], lack: [.25, .45, .6][i] }), r: stoff(tR, 'glatt', { relief: 1.1, glut: [.20, .15, .24][i], lack: [.25, .45, .6][i] }) }));
  const sLeder = stoff(tL, 'leder', { relief: 1.1, glut: .16, lack: .55 }), sFett = stoff(tF, 'glatt', { relief: 1.1, glut: .22, lack: .6 }), sUnten = new MeshStandardMaterial({ color: 0x5a2f22, roughness: .7 });
  schicht[0].o = sHaut; schicht[1].o = sLeder; schicht[2].o = sFett;

  /* ---------- Block aus drei Schichten ---------- */
  const szene = new Scene(); szene.environment = env; szene.environmentRotation.set(-Math.PI / 2, 0, 0);
  const n = klein ? 110 : 170, boden_ = () => TIEF, stapel = [[oben, eH], [eH, dH], [dH, boden_]].map(([fo, fu], i) => {
    const g = new Group(), dazu = (geo, m, wirft = true) => { const x = new Mesh(geo, m); x.castShadow = wirft; x.receiveShadow = true; x.frustumCulled = false; g.add(x); return x; };
    dazu(uv(decke(fo, i ? n : Math.round(n * .8)), 'oben'), schicht[i].o); dazu(uv(schnitt(fo, fu, 0, n), 'vorn'), schicht[i].v); dazu(uv(schnitt(fo, fu, 1, n), 'rechts'), schicht[i].r);
    dazu(schnitt(fo, fu, 2, 40), sUnten); dazu(schnitt(fo, fu, 3, 40), sUnten); dazu(decke(fu, 60, true), sUnten); szene.add(g); return g;
  });
  await atem();
  // umliegende Haut fuer den Moment, in dem das Foto uebergeht; verschwindet, sobald der Block frei liegt
  const umfeld = new Mesh(uv(decke(() => .004, 8, false, 30), 'oben'), sFeld); umfeld.receiveShadow = true; umfeld.renderOrder = 3; szene.add(umfeld);
  // feine Haerchen
  let sa = 5; const zu = () => (sa = (sa * 16807) % 2147483647) / 2147483647, haare = new Mesh(new BufferGeometry(), new MeshPhysicalMaterial({ color: 0x3a2115, roughness: .45, envMapIntensity: .8 }));
  { const P = [], N = [], I = []; for (let i = 0; i < (klein ? 34 : 46); i++) { const x = (zu() - .5) * 9.4, z = (zu() - .5) * 9.4, w = 2.2 + (zu() - .5) * .9, l = .7 + zu() * .9, h = .14 + .20 * zu(); if (Math.abs(x - linie(z)) < .55) continue;
      const c = new CatmullRomCurve3([[0, -.05], [.12, h * .62], [.55, h], [1, h * .55]].map(([t, y], j) => new Vector3(x + Math.cos(w + .25 * t) * l * t, y, z + Math.sin(w + .25 * t) * l * t))), g = new TubeGeometry(c, 14, 1, 5), p = g.attributes.position, q = g.attributes.normal, o = P.length / 3;
      for (let j = 0; j < p.count; j++) { const r = .0165 * (1 - .82 * Math.floor(j / 6) / 14), k = q; P.push(p.getX(j) + (r - 1) * k.getX(j), p.getY(j) + (r - 1) * k.getY(j), p.getZ(j) + (r - 1) * k.getZ(j)); N.push(k.getX(j), k.getY(j), k.getZ(j)); }
      for (const v of g.index.array) I.push(v + o); g.dispose(); }
    haare.geometry.setAttribute('position', new (umfeld.geometry.attributes.position.constructor)(new Float32Array(P), 3)); haare.geometry.setAttribute('normal', new (umfeld.geometry.attributes.position.constructor)(new Float32Array(N), 3)); haare.geometry.setIndex(I); haare.castShadow = true; stapel[0].add(haare); }
  const boden = new Mesh(new PlaneGeometry(90, 90), new MeshStandardMaterial({ color: 0x101a16, roughness: .62, envMapIntensity: .2 })); boden.material.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vB;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvB = position.xy;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vB;').replace('#include <opaque_fragment>', 'outgoingLight = mix(vec3(.0009, .0016, .0013), outgoingLight, exp(-dot(vB, vB) / 190.));\n#include <opaque_fragment>'); }; boden.rotation.x = -Math.PI / 2; boden.receiveShadow = true; szene.add(boden);
  const nadel = liner(!klein); nadel.traverse(x => x.frustumCulled = false); szene.add(nadel); const pigment = farbe(!klein); stapel[1].add(pigment);

  /* ---------- Licht: eine Lampe von oben, wie im Foto ---------- */
  const warm = new Color(0xffc48c), mild = new Color(0xffe0c2), lampe = new SpotLight(0xffd2a4, 1, 0, .8, .9, 0); lampe.position.set(9, 22, 13); lampe.castShadow = true; lampe.shadow.mapSize.setScalar(klein ? 1024 : 2048); lampe.shadow.radius = klein ? 2.4 : 3.6; lampe.shadow.bias = -.0004; lampe.shadow.normalBias = .035; lampe.shadow.camera.near = 8; lampe.shadow.camera.far = 60;
  const front = new SpotLight(0xffd9b8, 1, 0, .5, 1, 0); front.position.set(-7, 5, 24); const kante = new SpotLight(0xdfe8dc, 1, 0, .6, 1, 0); kante.position.set(-15, 9, -13);
  const himmel = new HemisphereLight(0xffe2c4, 0x1c2a22, .2); szene.add(lampe, lampe.target, front, front.target, kante, kante.target, himmel); front.target.position.set(0, -3, 3);

  /* ---------- Ausgabe ---------- */
  const A = new WebGLRenderTarget(4, 4, { type: HalfFloatType, samples: 4, minFilter: LinearFilter, magFilter: LinearFilter });
  const V = { a: { value: A.texture }, foto: { value: foto }, nah: { value: nah }, gr: { value: new Vector2() }, tipp: { value: new Vector4() }, sp: { value: new Vector4() }, aus: { value: new Vector4(...FT.aus) }, r: { value: new Vector3() }, rd: { value: new Vector4() }, ra: { value: 0 } };
  const ende = new ShaderMaterial({ uniforms: V, vertexShader: kopie, depthTest: false, depthWrite: false, blending: NoBlending, fragmentShader: `varying vec2 vUv; uniform sampler2D a, foto, nah; uniform vec2 gr; uniform vec4 tipp, sp, aus; uniform vec3 r; uniform vec4 rd; uniform float ra;
    void main(){ vec2 q = vec2(vUv.x, 1. - vUv.y) * gr; float d = length(q - sp.xy) / length(gr); vec3 c = vec3(0.); float m = r.x >= 2. ? 1. : 1. - smoothstep(r.x * .35, r.x, d);
      if (m > 0.) c = sRGBTransferOETF(vec4(toneMapping(texture2D(a, vUv).rgb), 1.)).rgb;
      if (m < 1.) { vec2 u = tipp.xy + (q - sp.xy) / sp.zw; vec3 f = texture2D(foto, vec2(u.x, 1. - u.y)).rgb; vec2 n = (u - aus.xy) / aus.zw, e = min(n, 1. - n); float s = smoothstep(0., .12, e.x) * smoothstep(0., .12, e.y); if (s > 0.) f = mix(f, texture2D(nah, vec2(n.x, 1. - n.y)).rgb, s);
        f *= mix(1., 1. - .93 * smoothstep(.10, .52, d), r.y); c = mix(f, c, m); }
      // Lichtkante: neben dem Text und unter der Kopfzeile laeuft die Szene ins Dunkel
      vec2 px = vec2(vUv.x, 1. - vUv.y) * gr; float kn = smoothstep(rd.x, rd.x + rd.w, px.x) * (1. - smoothstep(rd.z - rd.w * .8, rd.z, px.y)) * smoothstep(rd.y * .35, rd.y * 1.7, px.y); c = mix(c, c * kn + vec3(.018, .027, .024) * (1. - c * kn), ra);
      c *= mix(1., 1. - .55 * smoothstep(.30, .72, length((vUv - .5) * vec2(1., .92))), r.z);
      c += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5) / 150.; gl_FragColor = vec4(c, 1.); }` });

  /* ---------- Bildaufteilung: Modell und Text teilen sich den Schirm ---------- */
  const kamera = new PerspectiveCamera(26, 1, 1, 400), F = Math.tan(degToRad(13)); let b = 1, h = 1, dpr = 1, frei, messenNoetig = true, fotoMass = 1.05, punkte = 3.2e6, zaehl = 0, zeit = 0;
  function messen() {
    const r = wurzel.getBoundingClientRect(); b = r.width; h = r.height; const hoch = b <= 820 && h > b, kt = Math.min(96, kopf ? kopf.getBoundingClientRect().height : 70);
    dpr = Math.min(devicePixelRatio || 1, klein ? 1.75 : 2); if (b * h * dpr * dpr > punkte) dpr = Math.sqrt(punkte / b / h); renderer.setPixelRatio(dpr); renderer.setSize(b, h, false); A.setSize(Math.round(b * dpr), Math.round(h * dpr));
    const kasten = worte.map(x => x.getBoundingClientRect());
    if (hoch) frei = { x0: 0, x1: b, y0: kt, y1: Math.min(...kasten.map(x => x.top - r.top)) - 14 }; else frei = { x0: Math.max(...kasten.map(x => x.right - r.left)) + b * .02, x1: b - b * .035, y0: Math.min(kt, h * .14) * .7, y1: h * .96 };
    frei.b = frei.x1 - frei.x0; frei.h = frei.y1 - frei.y0; frei.x = (frei.x0 + frei.x1) / 2; frei.y = (frei.y0 + frei.y1) / 2; frei.hoch = hoch; frei.kt = kt; messenNoetig = false;
  }
  // Kameraplaetze: Ziel, Drehung, Neigung, Platzbedarf in Einheiten (Breite, Hoehe)
  const SP = new Vector3(linie(1), 0, 1), P_ = { block: [[0, -2.9, 0], 31, 33, 16.4, 14.8], ober: [[0, -2.6, 0], 30, 24, 16.4, 14.2], leder: [[0, -3.0, 0], 27, 19, 16.2, 14.6], unter: [[0, -3.7, 0], 24, 17, 15.8, 14.8], nadel: [[.15, -1.05, FERN_()], 17, 9, 6.6, 6.4], zellen: [[0, -1.42, FERN_()], 10, 5, 2.7, 2.35], heil: [[0, -2.2, .4], 24, 44, 16.4, 15.8] };
  function FERN_() { return B; }
  const ort = (a) => { const [z, g, ne, w, hh] = a; return { z, g, n: ne, s: Math.min(frei.b / w, frei.h / hh), x: frei.x, y: frei.y }; };
  const misch = (p, q, t) => ({ z: p.z.map((v, i) => lerp(v, q.z[i], t)), g: lerp(p.g, q.g, t), n: lerp(p.n, q.n, t), s: Math.exp(lerp(Math.log(p.s), Math.log(q.s), t)), x: lerp(p.x, q.x, t), y: lerp(p.y, q.y, t) });
  const v = new Vector3(), punkt = (x, y, z) => { v.set(x, y, z).project(kamera); return [(v.x + 1) / 2 * b, (1 - v.y) / 2 * h]; };

  /* ---------- Ein Bild ---------- */
  let k = 0, text = '', schattenStand = '';
  function male() {
    if (messenNoetig) messen();
    // 1. Fahrt ins Foto
    const f = teil(k, ...Z.foto), grund = Math.max(b / FT.w, h / FT.h) * fotoMass, ziel = Math.min(b, h * 1.25) / 11.5 / FT.je, sF = Math.exp(lerp(Math.log(grund), Math.log(ziel), f * f * (1.7 - .7 * f)));
    const s0 = [b / 2 + (FT.x - .5) * FT.w * grund, h / 2 + (FT.y - .5) * FT.h * grund], mitte = [frei.hoch ? b * .5 : b * .54, frei.hoch ? frei.y : h * .5], t0 = weich(f), sx = lerp(s0[0], mitte[0], t0), sy = lerp(s0[1], mitte[1], t0);
    const drei = teil(k, ...Z.schein), nurFoto = drei <= 0, auf = { z: [SP.x, SP.y, SP.z], g: 0, n: 90, s: sF * FT.je, x: sx, y: sy };
    V.gr.value.set(b, h); V.tipp.value.set(FT.x, FT.y, 0, 0); V.sp.value.set(sx, sy, sF * FT.w, sF * FT.h); V.r.value.set(k >= Z.schein[1] ? 2 : drei * drei * 1.35 + drei * .1, weich(teil(k, .16, .80)), weich(teil(k, .3, 1.2)));

    V.rd.value.set(frei.hoch ? -b : frei.x0 - b * .01, frei.kt, frei.hoch ? frei.y1 + 6 : h * 2, frei.hoch ? h * .10 : b * .13); V.ra.value = weich(teil(k, 1.2, 1.7)); V.rd.value.x -= frei.hoch ? 0 : b * .16 * (1 - weich(teil(k, 3.6, 4.1)) * (1 - weich(teil(k, 5.7, 6.1))));

    // 2. Stand der Szene
    const kipp = teil(k, ...Z.kippt), zu = 1 - sanft(teil(k, ...Z.zu)), h1 = sanft(teil(k, ...Z.ober)) * zu, h2 = sanft(teil(k, ...Z.leder)) * zu, h3 = weich(teil(k, ...Z.unter)) * zu;
    stapel[0].position.y = 1.55 * h1 + .55 * h2 + .1 * h3; stapel[1].position.y = 0 + .35 * h2 + .5 * h3; stapel[2].position.y = -1.25 * h2 - .25 * h3;
    const heil = weich(teil(k, ...Z.heil)), raus = sanft(teil(k, ...Z.raus)), st = teil(k, ...Z.stich) * 3, tief = weich(teil(k, ...Z.nadel));
    const dimm = (i, x) => { for (const m of Object.values(schicht[i])) m.userData.dim.value = x; }, dT = (a, c) => weich(teil(k, a, a + .3)) * (1 - weich(teil(k, c, c + .3)));
    const f1 = dT(1.7, 2.36), f2 = dT(2.46, 3.0), f3 = dT(3.06, 3.6); dimm(0, 1 - .52 * f2 - .62 * f3); dimm(1, 1 - .34 * f1 - .55 * f3); dimm(2, 1 - .58 * f1 - .50 * f2);
    sFeld.userData.dim.value = sHaut.userData.dim.value; sFeld.opacity = 1 - weich(teil(k, .96, 1.22)); umfeld.visible = sFeld.opacity > 0; boden.visible = k > .96; boden.position.y = TIEF - 3.1;
    // Linie: beim Foto bis zur Nadel gestochen, danach vorn gesetzt
    U.stich.value = lerp(1, 5.4, weich(teil(k, 3.7, 4.3)) * .0 + teil(st, 0, .5)); U.heil.value = heil; U.tinte.value = weich(teil(st, .5, 3)) * (1 - .35 * weich(teil(k, ...Z.sammeln)));

    // Nadel: erst wie im Foto von links, spaeter senkrecht an der Schnittkante
    const phase = k < 2.5; if (phase) { const w = sanft(teil(k, 1.02, 1.55)); nadel.position.set(SP.x - 4.2 * w, -.28 + 13 * w, SP.z - 1.6 * w); nadel.rotation.set(-degToRad(14), 0, degToRad(52), 'YXZ'); nadel.visible = w < 1; }
    else { const hub = st < 2.5 ? Math.abs(Math.sin(Math.PI * st)) : 1,          // zwei Stiche, der dritte bleibt fuer die Masslinie stehen
      e = sanft(teil(k, ...Z.hoch)), y = lerp(9, .34, tief) - hub * 2.24 + 10 * e; nadel.position.set(-.10 * hub - Math.sin(.21) * (y + 1.9), y, B + .035); nadel.rotation.set(0, 0, .21, 'YXZ'); nadel.visible = tief > 0 && e < 1; }
    const sam = teil(k, ...Z.sammeln), klar = weich(teil(k, ...Z.zellen)) * (1 - weich(teil(k, 5.60, 5.86))); pigment.userData.stell(st, sam, weich(teil(k, 5.0, 5.9)), klar);

    // 3. Kamera
    const P = {}; for (const [q, a] of Object.entries(P_)) P[q] = ort(a);
    let K; if (k < 1.62) K = misch(auf, P.block, sanft(kipp)); else if (k < 2.42) K = misch(P.block, P.ober, sanft(teil(k, 1.62, 2.3))); else if (k < 3.06) K = misch(P.ober, P.leder, sanft(teil(k, 2.42, 2.95))); else if (k < 3.6) K = misch(P.leder, P.unter, sanft(teil(k, 3.06, 3.5)));
    else if (k < 4.8) K = misch(P.unter, P.nadel, sanft(teil(k, 3.6, 4.24))); else if (k < 5.6) K = misch(P.nadel, P.zellen, sanft(teil(k, 4.84, 5.3))); else K = misch(P.zellen, P.heil, sanft(teil(k, 5.6, 6.2)));
    const ruhe = teil(k, 1.62, 3.6), dreh = K.g + 5 * Math.sin(ruhe * Math.PI) - 6 * teil(k, 6.1, 6.6), g = degToRad(dreh), ne = degToRad(K.n), ab = h / (2 * F * K.s);
    kamera.position.set(K.z[0] + Math.sin(g) * Math.cos(ne) * ab, K.z[1] + Math.sin(ne) * ab, K.z[2] + Math.cos(g) * Math.cos(ne) * ab); const nn = Math.min(ne, Math.PI / 2 - 1e-4); kamera.up.set(-Math.sin(g) * Math.sin(nn), Math.cos(nn), -Math.cos(g) * Math.sin(nn)); kamera.lookAt(...K.z);
    kamera.aspect = b / h; kamera.near = Math.max(.5, ab - 40); kamera.far = ab + 90; kamera.setViewOffset(b, h, b / 2 - K.x, h / 2 - K.y, b, h); kamera.updateMatrixWorld(true);

    // 4. Licht: weit wie im Foto, zieht sich dann auf den Block zusammen
    const eng = weich(teil(k, .7, 1.5)), nahe = weich(teil(k, 3.7, 4.3)) * (1 - raus); lampe.color.lerpColors(warm, mild, eng); lampe.angle = lerp(.95, .43, eng); lampe.intensity = lerp(1.55, 4.3, eng) * lerp(1, .9, nahe); lampe.target.position.set(lerp(SP.x, 0, eng), -1.5 * eng, lerp(SP.z, .5, eng)); front.intensity = lerp(0, 1.75, eng) * lerp(1, 1.35, nahe); kante.intensity = 1.5 * eng; himmel.intensity = lerp(.10, .16, eng); szene.environmentIntensity = lerp(.18, .55, eng); U.licht.value = lerp(.35, 1, eng);

    if (!nurFoto) {
      const ss = [h1, h2, h3, eng, nadel.position.x, nadel.position.y, nadel.visible].map(x => +(+x).toFixed(4)).join(); if (ss !== schattenStand) { schattenStand = ss; renderer.shadowMap.needsUpdate = true; }
      renderer.setRenderTarget(A); renderer.setClearColor(leer, 1); renderer.clear(); renderer.render(szene, kamera);
    }
    renderer.setRenderTarget(null); feld.material = ende; renderer.render(os, oc);

    // 5. Masslinie: Hautoberflaeche bis Nadelspitze
    const mk = weich(teil(k, 4.52, 4.66)) * (1 - weich(teil(k, 4.84, 4.94))); mass.style.opacity = zahl.style.opacity = mk;
    if (mk > 0) { const x = 1.02, p = punkt(x, -.02, B), q = punkt(x, -1.9, B), l = mass.querySelectorAll('path'); l[0].setAttribute('d', `M${p}L${p[0] + (q[0] - p[0]) * mk} ${p[1] + (q[1] - p[1]) * mk}`); l[1].setAttribute('d', `M${p[0] - 9} ${p[1]}h18M${q[0] - 9} ${q[1]}h18`); const o1 = punkt(.2, -1.9, B); l[2].setAttribute('d', `M${o1}L${q[0] - 12} ${q[1]}`);
      zahl.style.transform = `translate(${(p[0] + q[0]) / 2 + 16}px,${(p[1] + q[1]) / 2}px) translateY(-50%)`; }
  }

  /* ---------- Takt ---------- */
  let zielK = 0, laeuft = false, letzte = 0, bereit = false, sicht = false;
  const bildfolge = t => { const roh = t - letzte, dt = Math.min(.05, roh / 1000 || .016); letzte = t;
    // Schafft die Grafikkarte 40 Bilder am Stueck keine 45 je Sekunde, eine Stufe weniger Bildpunkte
    if (roh > 4 && roh < 200) { zeit += roh; if (++zaehl === 40) { if (zeit / 40 > 22 && punkte > 1.3e6) { punkte = Math.min(punkte, b * h * dpr * dpr) * .68; messenNoetig = true; } zaehl = zeit = 0; } }
    k = Math.abs(zielK - k) < .0006 ? zielK : k + (zielK - k) * (1 - Math.exp(-dt / .075)); male(); if (k !== zielK && sicht) requestAnimationFrame(bildfolge); else laeuft = false; };
  const los = () => { if (!laeuft && bereit && sicht) { laeuft = true; letzte = performance.now(); requestAnimationFrame(bildfolge); } };
  const nimm = d => { const s = d.an; fotoMass = d.mass || fotoMass; zielK = d.h * LANG; if (!s) { sicht = false; k = zielK; return; } if (!sicht || Math.abs(zielK - k) > 1.6) k = zielK; sicht = true; los(); };
  wurzel.addEventListener('lauf', e => nimm(e.detail));
  new ResizeObserver(() => { messenNoetig = true; los(); }).observe(wurzel); document.fonts && document.fonts.ready.then(() => { messenNoetig = true; los(); });
  leinwand.addEventListener('webglcontextlost', e => { e.preventDefault(); bereit = false; wurzel.classList.remove('da'); });      // zurueck zu den Standbildern
  wurzel.prepend(leinwand); messen();
  // Shader fuer das Zwischenziel uebersetzen (andere Fassung als fuer den Bildschirm), nebenher statt am Stueck
  renderer.setRenderTarget(A); const w1 = renderer.compileAsync(szene, kamera); renderer.setRenderTarget(null); feld.material = ende; const w2 = renderer.compileAsync(os, oc); await Promise.all([w1, w2]);
  for (const x of [.7, 1.1, 2, 3.3, 4.5, 5.3, 6.4]) { k = x; male(); await atem(); }
  k = zielK; bereit = true; male(); wurzel.classList.add('da'); los();
  leinwand.haut = { stell: x => { zielK = k = x; male(); }, renderer, szene, kamera, male, get k() { return k; } };
}

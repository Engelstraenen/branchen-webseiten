// FENSTERPLATZ, Bühne 4: vom Nachmittag zum Abend, das Schaufenster wird zur Tischwahl.
import {
  Scene, PerspectiveCamera, WebGLRenderTarget, WebGLCubeRenderTarget, CubeCamera, HalfFloatType, DepthTexture, UnsignedIntType, Vector2, Vector3, Vector4, Matrix4, Color,
  Mesh, BufferGeometry, BufferAttribute, InstancedBufferGeometry, InstancedBufferAttribute, ShaderMaterial, PlaneGeometry, Texture, CanvasTexture,
  LinearFilter, NearestFilter, LinearMipmapLinearFilter, NoColorSpace, DoubleSide, FrontSide, AdditiveBlending, CustomBlending, OneFactor, OneMinusSrcAlphaFactor
} from 'three';
import { zeichner, Vollbild, rauschBild, takt, klemm, weich, misch, drehteil } from './gemeinsam.js';
import { baueLokal, packe, TISCHE, FENSTER, TUER, KARTE } from './fenster-bau.js';
import { LICHT } from './fenster-licht.js';
import { stoffe, strasse, FERN, NAH } from './fenster-stoff.js';
import { ECKEN, FLAECHEN, GLOCKE, KLAR, FLAMME, SCHEIBE, UNSCHARF, MISCHEN, AB, AUF, SCHLUSS } from './fenster-glsl.js';

// Kamerastände. w = sichtbare Breite auf der Fassade in Metern, mx/my = Bildmitte dort, kx/ky/kz = Standpunkt, a = Blickwinkel
const QUER = [
  { p: 0, w: 7.6, mx: -.25, my: 1.72, kx: -1.7, ky: 1.50, kz: 8.6, a: .10 },
  { p: .32, w: 6.3, mx: -.38, my: 1.46, kx: -.6, ky: 1.36, kz: 6.9, a: .04 },
  { p: .6, w: 5.02, mx: -.47, my: 1.25, kx: .24, ky: 1.25, kz: 5.2, a: 0 },
  { p: 1, w: 3.05, mx: -.30, my: 1.30, kx: .14, ky: 2.08, kz: 1.85, a: 0 }
];
const HOCH = [
  { p: 0, w: 3.5, mx: -.05, my: 1.55, kx: -1.3, ky: 1.50, kz: 8.2, a: .10 },
  { p: .32, w: 3.05, mx: -.10, my: 1.10, kx: -.5, ky: 1.38, kz: 6.6, a: .04 },
  { p: .6, w: 2.62, mx: -.13, my: .655, kx: .10, ky: 1.28, kz: 5.1, a: 0 },
  { p: 1, w: 1.72, mx: .06, my: 1.02, kx: .08, ky: 2.06, kz: 1.60, a: 0 }
];
function stand(liste, p) {
  let i = 0; while (i < liste.length - 2 && p > liste[i + 1].p) i++;
  const A = liste[Math.max(0, i - 1)], B = liste[i], C = liste[i + 1], D = liste[Math.min(liste.length - 1, i + 2)], L = C.p - B.p, t = klemm((p - B.p) / L), o = {};
  for (const k of ['w', 'mx', 'my', 'kx', 'ky', 'kz', 'a']) {
    const m0 = B === A ? 0 : (C[k] - A[k]) / (C.p - A.p), m1 = D === C ? 0 : (D[k] - B[k]) / (D.p - B.p), t2 = t * t, t3 = t2 * t;
    o[k] = (2 * t3 - 3 * t2 + 1) * B[k] + (t3 - 2 * t2 + t) * L * m0 + (-2 * t3 + 3 * t2) * C[k] + (t3 - t2) * L * m1;
  }
  return o;
}
// Reihenfolge der Lampen: erst das Haus, dann die Tische von hinten nach vorn
const AN = [[.47, .53], [.42, .48], [.36, .42], [.29, .36], [.18, .30]];

const bildLaden = async (url) => { const b = new Image(); b.decoding = 'async'; b.src = url; await b.decode(); return b; };
const datenBild = (b, f) => { const t = new Texture(b); t.flipY = false; t.colorSpace = NoColorSpace; t.generateMipmaps = false; t.minFilter = t.magFilter = f; t.premultiplyAlpha = false; t.needsUpdate = true; return t; };

async function schriftBild(renderer) {
  const name = 'FensterCaslon'; let familie = `"Libre Caslon Display", serif`;
  try { const f = new FontFace(name, `url(${new URL('../fonts/libre-caslon-display-latin.woff2', import.meta.url).href})`); await f.load(); document.fonts.add(f); familie = name; }
  catch { try { await document.fonts.load('200px "Libre Caslon Display"', 'FENSTERPLATZ'); } catch { /* Ersatzschrift */ } }
  const c = document.createElement('canvas'); c.width = 2048; c.height = 256; const x = c.getContext('2d'), wort = 'FENSTERPLATZ', gr = 216, sperr = .085 * gr;
  x.font = `${gr}px ${familie}`; x.fillStyle = '#fff'; x.textBaseline = 'alphabetic';
  // Buchstaben einzeln gesetzt, Unterschneidung aus der Schrift übernommen
  const lagen = []; let b = 0; for (let i = 0; i < wort.length; i++) { lagen.push(b); const paar = wort.slice(i, i + 2); b += (paar.length > 1 ? x.measureText(paar).width - x.measureText(paar[1]).width + sperr : x.measureText(paar).width); }
  const s = Math.min(1, 2000 / b); x.setTransform(s, 0, 0, 1 * s, (2048 - b * s) / 2, 200); lagen.forEach((l, i) => x.fillText(wort[i], l, 0));
  const t = new CanvasTexture(c); t.colorSpace = NoColorSpace; t.generateMipmaps = true; t.minFilter = LinearMipmapLinearFilter; t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy()); return t;
}

export async function startFenster(canvas, { handy = false, ruhig = false, voll = false } = {}) {
  const renderer = zeichner(canvas, false);
  const [eckBild, kartBild, schrift] = await Promise.all([bildLaden(LICHT.eckenBild), bildLaden(LICHT.kartenBild), schriftBild(renderer)]);
  const rausch = rauschBild(renderer, 256), stoff = stoffe(renderer, handy ? 512 : 1024), gegen = strasse(renderer, handy);
  const lokal = baueLokal(), plan = packe(lokal.karten);
  if (lokal.licht.art.length !== LICHT.ecken || plan.hoehe !== LICHT.hoehe) throw new Error('fenster-licht.js passt nicht zu fenster-bau.js');
  const tEcken = datenBild(eckBild, NearestFilter), tRoh = datenBild(kartBild, LinearFilter);

  // Lichtkarte: sechs Graubilder auf zwei Farbbilder verteilen
  const kz = () => new WebGLRenderTarget(LICHT.karte, LICHT.hoehe, { minFilter: LinearFilter, magFilter: LinearFilter, generateMipmaps: false, depthBuffer: false });
  const k0 = kz(), k1 = kz(), uReihe = { value: 0 };
  const teiler = new Vollbild(`uniform highp sampler2D t; uniform float uReihe; void main(){ ivec2 q=ivec2(gl_FragCoord.xy), m=ivec2(${LICHT.karte},${LICHT.hoehe}); q.y+=int(uReihe)*m.y; gl_FragColor=vec4(texelFetch(t,q,0).r,texelFetch(t,q+ivec2(m.x,0),0).r,texelFetch(t,q+ivec2(2*m.x,0),0).r,1.); }`, { t: { value: tRoh }, uReihe });
  teiler.zeichne(renderer, k0); uReihe.value = 1; teiler.zeichne(renderer, k1); renderer.setRenderTarget(null); teiler.weg(); tRoh.dispose();

  // ---- gemeinsame Werte aller Shader
  const uL = { value: Array.from({ length: 6 }, () => new Vector3()) };
  const uLampe = { value: lokal.lampen.map((l) => new Vector4(l.x, l.y + .04, l.z, 0)) }, uKerze = { value: lokal.kerzen.map((k) => new Vector4(...k, 0)) };
  const uRaum = { value: 0 }, uRaumTag = { value: new Vector3() }, uZeit = { value: 0 };
  const wuerfel = new WebGLCubeRenderTarget(256, { type: HalfFloatType, generateMipmaps: true, minFilter: LinearMipmapLinearFilter, magFilter: LinearFilter });
  const tRaum = { value: null };
  const gemein = { uSkala: { value: LICHT.skala }, uGamma: { value: LICHT.gamma }, tEcken: { value: tEcken }, uEckMass: { value: new Vector2(LICHT.breite, LICHT.zeilen) }, tK0: { value: k0.texture }, tK1: { value: k1.texture }, tStoff: { value: stoff.texture }, uL };
  const drin = { ...gemein, tRaum, uRaum, uRaumTag, uLampe, uKerze };
  const uHimmel = { value: new Vector3() }, uHorizont = { value: new Vector3() }, uLaterne = { value: new Vector3() }, uGlut = { value: new Vector4() };
  const F = FENSTER;
  const dr = { ...gemein, uHimmel, uHorizont, uLaterne, uGlut, uFelder: { value: [new Vector4(F.x0, F.x1, F.y0, F.y1), new Vector4(F.x2, F.x3, F.y0, F.y1)] } };
  const flaechen = (uniforms, defines, side = FrontSide) => new ShaderMaterial({ uniforms, defines, vertexShader: ECKEN, fragmentShader: FLAECHEN, side });

  // ---- Netze
  const netz = (n, mat) => {
    const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(n.p), 3)); g.setAttribute('normal', new BufferAttribute(new Int8Array(n.n.map((x) => Math.round(x * 127))), 3, true));
    g.setAttribute('aUv', new BufferAttribute(new Float32Array(n.uv), 2)); g.setAttribute('aFarbe', new BufferAttribute(new Uint8Array(n.f), 4, true)); g.setAttribute('aArt', new BufferAttribute(new Uint8Array(n.a), 4, true));
    if (n.l.length) g.setAttribute('aLicht', new BufferAttribute(new Float32Array(n.l), 1));
    g.setIndex(new BufferAttribute(new Uint32Array(n.i), 1)); const m = new Mesh(g, mat); m.frustumCulled = false; return m;
  };
  const kartenNetz = (liste, mat) => {
    const p = [], n = [], uv = [], f = [], a = [], k = [], ix = [];
    for (const q of liste) { const o = p.length / 3; for (const e of q.e) { p.push(...e.p); n.push(...q.N); uv.push(...e.uv); f.push(...q.m.f, q.m.s); a.push(Math.round((q.m.r ?? .5) * 255), Math.round((q.m.m ?? 0) * 255), 0, 0); k.push((q.x + .5 + e.a * (q.nu - 1)) / KARTE, (q.y + .5 + e.b * (q.nv - 1)) / plan.hoehe); } q.idx.forEach((i) => ix.push(o + i)); }
    const m = netz({ p, n, uv, f, a, l: [], i: ix }, mat); m.geometry.setAttribute('aKarte', new BufferAttribute(new Float32Array(k), 2)); return m;
  };
  const szI = new Scene(), szA = new Scene();
  const mI = flaechen(drin, { NORMALE: '.85' }, DoubleSide), mIK = flaechen(drin, { NORMALE: '.85', KARTE: 1 }), mA = flaechen(dr, { NORMALE: '.7', AUSSEN: 1 }), mAK = flaechen(dr, { NORMALE: '.9', AUSSEN: 1, KARTE: 1 });
  szI.add(kartenNetz(lokal.karten.innen, mIK), netz(lokal.innen, mI)); szA.add(netz(lokal.aussen, mA), kartenNetz(lokal.karten.aussen, mAK));

  // Glasglocken 28 cm
  const gG = drehteil([[.1355, .002], [.139, 0], [.1405, .004, .002], [.1395, .055, .03], [.1315, .108, .03], [.110, .150, .02], [.080, .178, .02], [.050, .192, .01], [.031, .200]], handy ? 40 : 56, 4);
  const iG = new InstancedBufferGeometry(); iG.index = gG.index; iG.attributes.position = gG.attributes.position; iG.attributes.normal = gG.attributes.normal; iG.instanceCount = lokal.lampen.length;
  iG.setAttribute('aLampe', new InstancedBufferAttribute(new Float32Array(lokal.lampen.flatMap((l) => [l.x, l.y, l.z, l.gruppe])), 4));
  const glocken = new Mesh(iG, new ShaderMaterial({ uniforms: { uL, tRaum, uRaum }, vertexShader: GLOCKE.ecken, fragmentShader: GLOCKE.flaechen, side: DoubleSide })); glocken.frustumCulled = false; szI.add(glocken);
  const klar = netz(lokal.klar, new ShaderMaterial({ uniforms: { uL, tRaum, uRaum, uRaumTag, uKerze }, vertexShader: KLAR.ecken, fragmentShader: KLAR.flaechen, side: DoubleSide, transparent: true, depthWrite: false, blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor })); klar.renderOrder = 3; szI.add(klar);
  const iF = new InstancedBufferGeometry(), gF = new PlaneGeometry(2, 2); iF.index = gF.index; iF.attributes.position = gF.attributes.position; iF.instanceCount = 4;
  iF.setAttribute('aOrt', new InstancedBufferAttribute(new Float32Array(lokal.kerzen.flatMap((k, i) => [...k, i])), 4));
  const flammen = new Mesh(iF, new ShaderMaterial({ uniforms: { uKerze, uZeit }, vertexShader: FLAMME.ecken, fragmentShader: FLAMME.flaechen, transparent: true, depthWrite: false, blending: AdditiveBlending })); flammen.frustumCulled = false; flammen.renderOrder = 4; szI.add(flammen);

  // Scheiben: Lage, Neigung, Durchlass, Spiegelstärke
  const uF = { value: new Vector2(1, 1) }, zI2 = { value: null };
  const uS = { tInnen: zI2, tFern: { value: gegen.fern.texture }, tNah: { value: gegen.nah.texture }, tRausch: { value: rausch.texture }, uF, uTag: { value: 1 }, uStadt: { value: 0 }, uDaemm: { value: new Vector3() }, uMassF: { value: new Vector4(...FERN) }, uMassN: { value: new Vector4(...NAH) }, uUnschF: { value: 1 }, uUnschN: { value: .5 } };
  { const p = [], s = [], ix = []; for (const [x0, x1, y0, y1, z, a, b, d, r] of [[F.x0, F.x1, F.y0, F.y1, F.z, .004, .006, .95, 1], [F.x2, F.x3, F.y0, F.y1, F.z, -.013, .002, .95, 1], [TUER.x0, TUER.x1, TUER.y0, TUER.y1, TUER.z, .018, -.004, 1.5, .85]]) { const o = p.length / 3; p.push(x0 - .006, y0 - .006, z, x1 + .006, y0 - .006, z, x1 + .006, y1 + .006, z, x0 - .006, y1 + .006, z); for (let i = 0; i < 4; i++) s.push(a, b, d, r); ix.push(o, o + 1, o + 2, o, o + 2, o + 3); }
    const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(p), 3)); g.setAttribute('aScheibe', new BufferAttribute(new Float32Array(s), 4)); g.setIndex(ix);
    const m = new Mesh(g, new ShaderMaterial({ uniforms: uS, vertexShader: SCHEIBE.ecken, fragmentShader: SCHEIBE.flaechen })); m.frustumCulled = false; m.renderOrder = 1; szA.add(m); }
  // Schriftzug auf dem Glas, 1,52 m breit
  const uFolie = { value: new Vector3() };
  const folie = new Mesh(new PlaneGeometry(1.56, .195), new ShaderMaterial({ uniforms: { t: { value: schrift }, uFolie }, transparent: true, depthWrite: false, vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'varying vec2 vUv; uniform sampler2D t; uniform vec3 uFolie; void main(){ float a=texture2D(t,vUv).a; gl_FragColor=vec4(uFolie*(.94+.12*vUv.y),a*.96); }' }));
  folie.position.set((F.x0 + F.x1) / 2 + .02, 1.385, F.z + .003); folie.renderOrder = 2; szA.add(folie);

  // ---- Bildziele
  const kamera = new PerspectiveCamera(30, 1, .4, 40);
  const ziel = (extra) => new WebGLRenderTarget(4, 4, { type: HalfFloatType, minFilter: LinearFilter, magFilter: LinearFilter, ...extra });
  const zI = ziel({ samples: 4, depthTexture: new DepthTexture(4, 4, UnsignedIntType) }); zI.depthTexture.minFilter = zI.depthTexture.magFilter = NearestFilter;
  const zU = ziel({ depthBuffer: false }), zM = ziel({ depthBuffer: false }), zF = ziel({ samples: 4 }), stufen = [0, 1, 2, 3, 4].map(() => ziel({ depthBuffer: false })), auf = [0, 1, 2, 3].map(() => ziel({ depthBuffer: false }));
  zI2.value = zM.texture;
  const uNah = { value: kamera.near }, uFern = { value: kamera.far }, uFok = { value: 6 }, uBl = { value: .05 }, uAus = { value: new Vector4(0, 0, 1, 1) }, uH = { value: new Vector2() };
  const unscharf = new Vollbild(UNSCHARF, { tA: { value: zI.texture }, tT: { value: zI.depthTexture }, uF, uNah, uFern, uFok, uBl, uAus }, { defines: { PROBEN: handy ? 16 : 24 } });
  const mischen = new Vollbild(MISCHEN, { tA: { value: zI.texture }, tB: { value: zU.texture }, uH });
  const ab = new Vollbild(AB, { t: { value: null }, uP: { value: new Vector2() }, uSchw: { value: 0 } }), aufw = new Vollbild(AUF, { t: { value: null }, tD: { value: null }, uP: { value: new Vector2() }, uW: { value: 1 } });
  const rose = 0xf1e3df;
  const schluss = new Vollbild(SCHLUSS, { tC: { value: zF.texture }, tB: { value: auf[0].texture }, uF, uBel: { value: 1 }, uBluete: { value: .1 }, uSchleier: { value: 0 }, uKorn: { value: 0 }, uVig: { value: 0 }, uUnten: { value: 0 }, uRose: { value: new Vector3((rose >> 16) / 255, ((rose >> 8) & 255) / 255, (rose & 255) / 255) } });
  const uE = schluss.material.uniforms;

  // ---- Zustand
  let p = 0, dichte = 1, wahl = -1, letzte = 0, wach = 4;
  const kraft = [1, 1, 1, 1], docht = [0, 0, 0, 0]; let fokus = 0, ruhe = 3, bildNr = 0; // fokus: Schärfe-Entfernung, ruhe: dieselbe ohne Wahl
  const VP = new Matrix4(), v3 = new Vector3();

  function stelleLicht(zeit) {
    const tag = 1 - weich(.10, .50, p), abend = weich(.20, .58, p), blau = weich(.12, .40, p) * (1 - .45 * weich(.45, .75, p));
    const an = AN.map(([a, b]) => weich(a, b, p));
    for (let i = 0; i < 4; i++) { const s = an[i] * kraft[i] * 1.4; uL.value[i].set(1 * s, .72 * s, .43 * s); }
    const h = an[4] * 1.25 * misch(1, .72, wahl >= 0 ? weich(.6, .8, p) : 0); uL.value[4].set(1 * h, .70 * h, .41 * h);
    uL.value[5].set(1.30 * tag + .50 * blau, 1.13 * tag + .53 * blau, 1.07 * tag + .60 * blau);
    lokal.lampen.forEach((l, i) => { uLampe.value[i].w = an[l.gruppe] * kraft[l.gruppe] * 1.4; });
    for (let i = 0; i < 4; i++) { const fl = 1 + .05 * Math.sin(zeit * 7.3 + i * 9) + .04 * Math.sin(zeit * 11.9 + i * 4) + .03 * Math.sin(zeit * 3.1 + i); uKerze.value[i].w = docht[i] * weich(.45, .62, p) * fl; }
    uRaum.value = (an[4] * .35 + an[0] * kraft[0] * .1 + an[1] * kraft[1] * .1 + an[2] * kraft[2] * .2 + an[3] * kraft[3] * .25);
    uRaumTag.value.set(1, .9, .87).multiplyScalar(tag * .8 + .02 * blau);
    uHimmel.value.set(1.0, .88, .85).multiplyScalar(tag).add(v3.set(.09, .11, .15).multiplyScalar(blau)); uHorizont.value.set(.34, .29, .28).multiplyScalar(tag).add(v3.set(.03, .032, .036).multiplyScalar(blau));
    uLaterne.value.set(1, .84, .68).multiplyScalar(.62 * abend);
    const g = (an[0] * kraft[0] + an[1] * kraft[1]) * .28 + an[2] * kraft[2] * .2 + an[4] * .25; uGlut.value.set(1 * g, .62 * g, .32 * g, 0).multiplyScalar(1.2);
    uS.uTag.value = tag * 1.75; uS.uStadt.value = abend * 1.1; uS.uDaemm.value.set(.11, .135, .19).multiplyScalar(blau);
    uFolie.value.set(1.0, .925, .81).multiplyScalar(misch(.62, .58, abend));
    uE.uBel.value = misch(1.02, 1.12, abend); uE.uBluete.value = misch(.03, .085, abend); uE.uVig.value = misch(.05, .32, abend);
    uE.uSchleier.value = Math.pow(1 - klemm(p / .16), 1.6) * .92;
  }

  let B = 4, H = 4;
  function stelleKamera() {
    const hoch = kamera.aspect < .85, q = ruhig ? (p < .72 ? .6 : 1) : p, s = stand(hoch ? HOCH : QUER, q), nah = weich(.6, 1, q);
    if (!hoch) {
      // breites Bild: Ausschnitt nach der Höhe begrenzen, linke Kante bleibt (dort steht Text)
      const min = misch(2.5, 1.62, nah), max = misch(3.5, 2.2, nah); const h0 = s.w / kamera.aspect;
      if (h0 < min) { const w = min * kamera.aspect; s.mx += (w - s.w) * .30; s.w = w; } else if (h0 > max) { const w = max * kamera.aspect; s.mx += (s.w - w) * .5; s.w = w; }
    } else { const h0 = s.w / kamera.aspect, soll = s.w / .462; s.my += (soll - h0) * .42; }
    kamera.position.set(s.kx, s.ky, s.kz); kamera.lookAt(s.kx + Math.sin(s.a), s.ky, s.kz - Math.cos(s.a)); kamera.updateMatrixWorld();
    v3.set(s.mx, s.my, 0).applyMatrix4(kamera.matrixWorldInverse); const t = kamera.near / -v3.z, re = s.w / 2 * t, ob = re / kamera.aspect, x = v3.x * t, y = v3.y * t;
    kamera.projectionMatrix.makePerspective(x - re, x + re, y + ob, y - ob, kamera.near, kamera.far); kamera.projectionMatrixInverse.copy(kamera.projectionMatrix).invert();
    VP.multiplyMatrices(kamera.projectionMatrix, kamera.matrixWorldInverse);
    // nur den Bildteil hinter Glas zeichnen
    let a = [1, 1, 0, 0]; for (const [x0, x1, y0, y1] of [[F.x0, F.x3, F.y0, F.y1], [TUER.x0, TUER.x1, TUER.y0, TUER.y1]]) for (const X of [x0, x1]) for (const Y of [y0, y1]) { v3.set(X, Y, F.z).applyMatrix4(VP); const u = v3.x * .5 + .5, w = v3.y * .5 + .5; a = [Math.min(a[0], u), Math.min(a[1], w), Math.max(a[2], u), Math.max(a[3], w)]; }
    a = a.map((x) => klemm(x)); const m = .012; uAus.value.set(Math.max(0, a[0] - m), Math.max(0, a[1] - m), Math.min(1, a[2] + m), Math.min(1, a[3] + m));
    zI.scissorTest = true; const e = uAus.value; zI.scissor.set(Math.floor(e.x * B), Math.floor(e.y * H), Math.ceil((e.z - e.x) * B), Math.ceil((e.w - e.y) * H));
    uE.uUnten.value = hoch ? .55 * weich(.25, .6, q) : 0;
    const grundFokus = s.kz + misch(1.0, 1.15, nah); ruhe = grundFokus; uFok.value = misch(grundFokus, fokus || grundFokus, nah); uBl.value = misch(.042, .028, nah) * (hoch ? .5 : 1);
    uS.uUnschF.value = Math.max(0, Math.log2(2048 * (handy ? .5 : 1) / 210 * (s.w * 1.9 * (70 + s.kz) / s.kz) / B)) + 1.5; uS.uUnschN.value = Math.max(0, uS.uUnschF.value - 1.9) + .8;
    return s;
  }

  function groesse() {
    const b = Math.max(2, canvas.clientWidth || canvas.width), h = Math.max(2, canvas.clientHeight || canvas.height);
    const pr = Math.min(window.devicePixelRatio || 1, 1.75, voll ? 9 : Math.sqrt((handy ? 1.1e6 : 1.8e6) / (b * h))) * dichte;
    renderer.setPixelRatio(pr); renderer.setSize(b, h, false); B = Math.floor(b * pr); H = Math.floor(h * pr); uF.value.set(B, H);
    [zI, zM, zF].forEach((z) => z.setSize(B, H)); const hb = Math.ceil(B / 2), hh = Math.ceil(H / 2); zU.setSize(hb, hh); uH.value.set(1 / hb, 1 / hh);
    let x = B, y = H; stufen.forEach((z, i) => { x = Math.max(2, Math.ceil(x / (i ? 2 : 4))); y = Math.max(2, Math.ceil(y / (i ? 2 : 4))); z.setSize(x, y); auf[i]?.setSize(x, y); });
    kamera.aspect = b / h; wach = 4;
  }

  function bluete() {
    let q = zF; stufen.forEach((z, i) => { const u = ab.material.uniforms; u.t.value = q.texture; u.uP.value.set(1 / q.width, 1 / q.height); u.uSchw.value = i ? 0 : .28; ab.zeichne(renderer, z); q = z; });
    for (let i = 3; i >= 0; i--) { const u = aufw.material.uniforms; u.t.value = q.texture; u.tD.value = stufen[i].texture; u.uP.value.set(1 / q.width, 1 / q.height); u.uW.value = 1.15; aufw.zeichne(renderer, auf[i]); q = auf[i]; }
  }

  function regeln(dt) { // Lampen und Kerzen gleiten auf ihren Sollwert
    const k = 1 - Math.exp(-dt * 5.5); let rege = false;
    const fsoll = wahl >= 0 ? kamera.position.z - TISCHE[wahl].z + .1 : ruhe; fokus ||= ruhe;
    if (Math.abs(fsoll - fokus) > .01) rege = true; fokus += (fsoll - fokus) * (1 - Math.exp(-dt * 4));
    for (let i = 0; i < 4; i++) { const s = wahl < 0 ? 1 : i === wahl ? 1.55 : .20, d = wahl === i ? 1 : wahl < 0 ? .35 : 0; if (Math.abs(kraft[i] - s) > .002 || Math.abs(docht[i] - d) > .002) rege = true; kraft[i] += (s - kraft[i]) * k; docht[i] += (d - docht[i]) * k; }
    return rege;
  }
  function bild(zeit) {
    uZeit.value = zeit; uE.uKorn.value = (zeit * 7.3) % 1; stelleKamera(); stelleLicht(zeit);
    renderer.setRenderTarget(zI); renderer.render(szI, kamera);
    unscharf.zeichne(renderer, zU); mischen.zeichne(renderer, zM);
    renderer.setRenderTarget(zF); renderer.render(szA, kamera);
    bluete(); schluss.zeichne(renderer, null);
  }
  function zeichne(zeit, dt = .016) {
    letzte = zeit; const rege = regeln(dt); if (rege) wach = Math.max(wach, 3);
    if (p > .45 && !ruhig && !wach && (++bildNr & 1)) wach = 1; // nur Kerzenflackern: halbe Bildrate spart Akku
    if (wach <= 0) return; wach--; bild(zeit);
  }

  // ---- Start: Raumspiegelung einmal bei vollem Abendlicht aufnehmen
  groesse(); p = 1; stelleLicht(0); uL.value[5].set(0, 0, 0); uRaum.value = 0; uRaumTag.value.set(0, 0, 0); tRaum.value = rauschWuerfel(); klar.visible = flammen.visible = false;
  const kk = new CubeCamera(.05, 20, wuerfel); kk.position.set(.4, 1.45, -2.9); kk.update(renderer, szI); klar.visible = flammen.visible = true; tRaum.value.dispose(); tRaum.value = wuerfel.texture;
  function rauschWuerfel() { return new WebGLCubeRenderTarget(4, { type: HalfFloatType }).texture; }
  p = 0; stelleKamera(); stelleLicht(0);
  await Promise.all([renderer.compileAsync(szI, kamera), renderer.compileAsync(szA, kamera)]);
  bild(0);
  const t = takt(canvas, zeichne, (s) => { dichte = s; groesse(); });

  // ---- Tischwahl: Bildschirmorte und Treffer
  const inScheibe = (x, y, z) => { const k = kamera.position, f = (F.z - k.z) / (z - k.z), X = k.x + (x - k.x) * f, Y = k.y + (y - k.y) * f; return Y > F.y0 && Y < F.y1 && ((X > F.x0 && X < F.x1) || (X > F.x2 && X < F.x3)); };
  const breite = () => [canvas.clientWidth || canvas.width, canvas.clientHeight || canvas.height];
  const orte = () => { stelleKamera(); const [b, h] = breite(); return TISCHE.map((q) => { const y = .80; v3.set(q.x, y, q.z).applyMatrix4(VP); const x = (v3.x * .5 + .5) * b, yy = (.5 - v3.y * .5) * h; return { id: q.id, x, y: yy, sichtbar: p >= .55 && x > 0 && x < b && yy > 0 && yy < h && inScheibe(q.x, y, q.z) }; }); };

  return {
    tische: TISCHE.map(({ id, plaetze }) => ({ id, plaetze })),
    setze(x) { const neu = klemm(+x || 0); if (neu !== p) { p = neu; wach = Math.max(wach, 2); } },
    waehle(id) { wahl = TISCHE.findIndex((q) => q.id === id); wach = Math.max(wach, 30); },
    orte,
    trifft(x, y) {
      stelleKamera(); if (p < .55) return null; const [b, h] = breite(), o = kamera.position, d = new Vector3(x / b * 2 - 1, 1 - y / h * 2, .5).applyMatrix4(VP.clone().invert()).sub(o).normalize();
      if (!inScheibe(o.x + d.x * 9, o.y + d.y * 9, o.z + d.z * 9)) return null; let best = null, nah = 1e9;
      for (const q of TISCHE) { // Quader aus Tisch und Stühlen
        const lo = [q.x - q.rx - .30, 0, q.z - q.rz - .30], hi = [q.x + q.rx + .30, .92, q.z + q.rz + .30]; let a = 0, e = 1e9; ['x', 'y', 'z'].forEach((k, i) => { const u = (lo[i] - o[k]) / d[k], w = (hi[i] - o[k]) / d[k]; a = Math.max(a, Math.min(u, w)); e = Math.min(e, Math.max(u, w)); });
        if (a <= e && a < nah) { nah = a; best = q.id; }
      }
      // kleine Ziele hinten: 30 px Umkreis um den Tischmittelpunkt gewinnt
      let um = 30; for (const q of orte()) { const e = Math.hypot(q.x - x, q.y - y); if (q.sichtbar && e < um) { um = e; best = q.id; } }
      return best;
    },
    groesse() { groesse(); if (!t.laeuft()) bild(letzte); },
    pause(b) { t.pause(b); if (!b) wach = Math.max(wach, 4); },
    weg() {
      t.weg(); for (const s of [szI, szA]) s.traverse((o) => { if (o.isMesh) { o.geometry.dispose(); o.material.dispose(); } }); gG.dispose(); gF.dispose();
      [zI, zU, zM, zF, ...stufen, ...auf, k0, k1, rausch, stoff, gegen.fern, gegen.nah, wuerfel, tEcken, schrift].forEach((z) => z.dispose()); [unscharf, mischen, ab, aufw, schluss].forEach((v) => v.weg()); renderer.dispose();
    },
    // nur für Aufnahmen und Messungen: Zustand sofort, ohne Übergang
    _bild(x, zeit = 3.3) { p = klemm(x); stelleKamera(); regeln(9); bild(zeit); },
    _renderer: renderer
  };
}

/* Das Haus in 3D: ovales Atrium, Glaskabine, Portale. Jedes Bild ist eine reine Funktion des Scrollstands.
   Fotos und Filme bleiben HTML: Die 3D-Fläche liegt darüber und hat an den Portalen Löcher, das Foto dahinter bekommt per matrix3d dieselbe Perspektive. */
import { AddEquation, BufferAttribute, BufferGeometry, CircleGeometry, Color, CubeCamera, CustomBlending, DoubleSide, Euler, Group, HalfFloatType, InstancedMesh, LinearFilter, LinearMipmapLinearFilter, Matrix4, Mesh, NoBlending, OneFactor, OneMinusSrcAlphaFactor, PerspectiveCamera, PlaneGeometry, Quaternion, RedFormat, Scene, ShaderMaterial, Texture, TorusGeometry, Vector2, Vector3, Vector4, WebGLCubeRenderTarget, WebGLRenderer } from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import * as S from './stoffe.js';
import { stein, rose, ziffern } from './texturen.js';

const klemm = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), weich = x => { x = klemm(x); return x * x * x * (x * (x * 6 - 15) + 10); }, sacht = x => { x = klemm(x); return x * x * (3 - 2 * x); }, mix = (a, b, t) => a + (b - a) * t;
const pause = () => new Promise(f => { const k = new MessageChannel(); k.port1.onmessage = f; k.port2.postMessage(0); });
const GRAD = Math.PI / 180;

async function daten(basis) {
  const a = await fetch(new URL('haus.bin' + basis.v, basis.u)); const b = await new Response(a.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  const n = new DataView(b).getUint32(0, true), kopf = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n))), o = 4 + n;
  const g = {}; for (const [k, m] of Object.entries(kopf.netze)) {
    const hol = (T, [s, l]) => new T(b.slice(o + s, o + s + l * T.BYTES_PER_ELEMENT)), p = hol(Int16Array, m.p), q = new BufferGeometry();
    q.setAttribute('position', new BufferAttribute(Float32Array.from(p, x => x / 1800), 3)); q.setAttribute('normal', new BufferAttribute(hol(Int8Array, m.n), 4, true)); q.setAttribute('uv', new BufferAttribute(Float32Array.from(hol(Int16Array, m.uv), x => x / 1000), 2)); q.setAttribute('lm', new BufferAttribute(hol(Uint16Array, m.lm), 2, true)); q.setAttribute('mat', new BufferAttribute(hol(Uint8Array, m.mat), 1)); q.setIndex(new BufferAttribute(hol(Uint16Array, m.f), 1)); g[k] = q;
  }
  return { kopf, g };
}
const karte = async (u, grau, gl) => { const b = await createImageBitmap(await (await fetch(u)).blob(), { imageOrientation: 'flipY', premultiplyAlpha: 'none', colorSpaceConversion: 'none' }); const t = new Texture(b); if (grau) t.format = RedFormat; t.flipY = false; t.minFilter = LinearMipmapLinearFilter; t.magFilter = LinearFilter; t.anisotropy = grau ? 2 : 4; t.needsUpdate = true; return t; };
const gespiegelt = g => { const n = g.clone(), i = g.index.array, k = new i.constructor(i.length); for (let a = 0; a < i.length; a += 3) { k[a] = i[a]; k[a + 1] = i[a + 2]; k[a + 2] = i[a + 1]; } for (const a in g.attributes) n.setAttribute(a, g.attributes[a]); n.setIndex(new BufferAttribute(k, 1)); return n; };

export async function haus(leinwand, { etagen, halt, basis }) {
  const gl = new WebGLRenderer({ canvas: leinwand, alpha: true, antialias: true, premultipliedAlpha: true, powerPreference: 'high-performance', failIfMajorPerformanceCaveat: true }); gl.setClearColor(0x2a1d10, 1); gl.info.autoReset = true;
  const [{ kopf, g }, tLicht, tBoden, tZimmer] = await Promise.all([daten(basis), ...[['licht.webp', 1], ['boden.webp', 1], ['zimmer.webp', 0]].map(([n, a]) => karte(new URL(n + basis.v, basis.u), a, gl))]);
  const M = kopf.masse, { A, B, etage: EH } = M, PH = M.portal.halb, PO = M.portal.hoehe, hoehe = n => M.boden1 + EH * (n - 1), DACH = hoehe(13), ENDE = -(B + M.portal.tiefe), KUPPEL = DACH + M.krone + .5;
  await pause(); const tStein = await stein(gl); await pause(); const tZahl = await ziffern([...Array(12)].map((_, i) => String(i + 1)).concat('Dach'), pause), tRose = rose(); await pause();
  const wuerfel = new WebGLCubeRenderTarget(128, { type: HalfFloatType, generateMipmaps: true, minFilter: LinearMipmapLinearFilter });
  const LAMPE = .62, l = kopf.licht, kam = new PerspectiveCamera(50, 1, .06, 140), szene = new Scene(), sonne = new Vector3(.30, 1, .44).normalize();
  const U = { tLicht: { value: tLicht }, tBoden: { value: tBoden }, tZimmer: { value: tZimmer }, tStein: { value: tStein }, tZahl: { value: tZahl }, tRose: { value: tRose }, tUm: { value: null }, uUm: { value: 0 }, uRoh: { value: 0 }, uHell: { value: 1.55 }, uKam: { value: kam.position }, uSonne: { value: sonne }, uHalb: { value: new Vector2(A - .35, B - .35) }, uDach: { value: KUPPEL },
    /* Himmelslicht: unten, Mitte, oben; Lampen. Der Verlauf ist sanfter als gerechnet, sonst wäre die Halle zu dunkel. */
    uStaerke: { value: new Vector4(.72, .74, .58, l.boden_lampe * LAMPE * .72) }, uLampe: { value: new Vector3(l.norm_lampe, l.halle_lampe, l.krone_lampe).multiplyScalar(LAMPE) }, uNah: { value: new Vector3(.72 * l.halle_himmel * 1.5, .72 * l.boden_himmel * .85, .60 * l.norm_himmel2).divideScalar(l.norm_himmel2) }, uStufe: { value: new Vector3(hoehe(2), hoehe(7), hoehe(12)) } };
  const stoff = (v, f, o = {}, u = {}) => new ShaderMaterial({ vertexShader: v, fragmentShader: f, uniforms: { ...U, ...u }, ...o }), premul = { transparent: true, depthWrite: false, blending: CustomBlending, blendEquation: AddEquation, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor, side: DoubleSide };

  /* Haus: ein Viertel je Geschoss, viermal gespiegelt */
  const teile = {}; ['norm', 'halle', 'krone'].forEach((k, i) => { const m = stoff(S.HAUS_V, S.HAUS_F.replaceAll('TEILNR', i)), n = k === 'norm' ? 24 : 2; teile[k] = [new InstancedMesh(g[k], m, n), new InstancedMesh(gespiegelt(g[k]), m, n)]; teile[k].forEach(t => { t.frustumCulled = false; szene.add(t); }); });
  const gM = stoff(S.GLAS_V, S.GLAS_F, premul, { uSpiegel: { value: .55 }, uTon: { value: .085 } }), gG = bruestung(A, B, kopf), glas = new InstancedMesh(gG, gM, 52); glas.frustumCulled = false; glas.renderOrder = 5; szene.add(glas);
  const mt = new Matrix4(), stell = (netz, k, y, sx, sz) => { mt.makeScale(sx, 1, sz).setPosition(0, y, 0); netz.setMatrixAt(k, mt); };
  let belegt = ''; const belege = (von, bis, hinten) => {
    const s = `${von}|${bis}|${hinten}`; if (s === belegt) return; belegt = s; const z = { norm: [0, 0], halle: [0, 0], krone: [0, 0] }; let gz = 0;
    for (let n = von; n <= bis; n++) for (const sz of hinten ? [1, -1] : [1]) for (const sx of [1, -1]) { const k = n === 0 ? 'halle' : n === 13 ? 'krone' : 'norm', w = sx * sz > 0 ? 0 : 1, y = n ? hoehe(n) : 0; stell(teile[k][w], z[k][w]++, y, sx, sz); if (n) stell(glas, gz++, y, sx, sz); }
    for (const k in teile) teile[k].forEach((t, w) => { t.count = z[k][w]; t.visible = t.count > 0; t.instanceMatrix.needsUpdate = true; }); glas.count = gz; glas.instanceMatrix.needsUpdate = true; boden.visible = gruppe.visible = von === 0;
  };
  const bodenG = new CircleGeometry(1, 96); bodenG.rotateX(-Math.PI / 2); bodenG.scale(A + 3.4, 1, B + 3.4); const boden = new Mesh(bodenG, stoff(S.BODEN_V, S.BODEN_F.replaceAll('ROSE', M.rose.toFixed(2)))); szene.add(boden);
  const T = kopf.tische, gruppe = new InstancedMesh(g.gruppe, stoff(S.GRUPPE_V, S.GRUPPE_F), T.length / 2); for (let i = 0; i < T.length / 2; i++) { mt.makeRotationY(i * .7).setPosition(T[i * 2], 0, T[i * 2 + 1]); gruppe.setMatrixAt(i, mt); } gruppe.frustumCulled = false; szene.add(gruppe);
  const himmelG = new CircleGeometry(1, 72); himmelG.rotateX(Math.PI / 2); himmelG.scale(A - .3, 1, B - .3); const himmel = new Mesh(himmelG, stoff(S.HIMMEL_V, S.HIMMEL_F)); himmel.position.y = KUPPEL; szene.add(himmel);

  /* Löcher für die Fotos, mit Schatten der Laibung */
  const loch = stoff('void main(){ gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', 'void main(){ gl_FragColor=vec4(0.); }', { blending: NoBlending }), lochG = new PlaneGeometry(PH * 2 + .5, PO + .5);
  const tiefG = lochG, tief = () => stoff('varying vec2 vU; void main(){ vU=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', `uniform float uA; varying vec2 vU; void main(){ vec2 p=(vU-.5)*vec2(${(PH * 2 + .5).toFixed(2)},${(PO + .5).toFixed(2)}), a=max(vec2(${PH.toFixed(2)},${(PO / 2).toFixed(2)})-abs(p),0.); float s=.5*exp(-a.y/(p.y>0.?.30:.10))*(p.y>0.?1.:.6)+.32*exp(-a.x/.24); gl_FragColor=vec4(0.,0.,0.,min(s,.75)*uA); }`, premul, { uA: { value: 1 } });
  const rahmenM = stoff(S.TEIL_V, S.TEIL_F.replace('GLATT', '.6'), {}, { uFarbe: { value: new Color(.74, .52, .25) }, uLicht: { value: .22 } });
  const loecher = [0, 1].map(() => { const o = new Group(), a = new Mesh(lochG, loch), b = new Mesh(tiefG, tief()); b.position.z = .02; b.renderOrder = 3; o.add(a, b); const r = [[PH * 2 + .1, .05, 0, PO / 2 + .0], [PH * 2 + .1, .035, 0, -PO / 2 + .012], [.05, PO, -PH - .0, 0], [.05, PO, PH + .0, 0]].map(([w, h, x, y]) => new RoundedBoxGeometry(w, h, .12, 2, .012).translate(x, y, .07)); o.add(new Mesh(mergeGeometries(r), rahmenM)); o.schatten = b.material.uniforms.uA; szene.add(o); return o; });

  /* Messingtüren des Dachs */
  const TB = PH + .02, TH = PO + .06, tuerG = new RoundedBoxGeometry(TB, TH, .07, 2, .012).translate(0, TH / 2, 0), tuerM = stoff(S.TEIL_V, `#define TUER\n#define TUERB ${TB.toFixed(3)}\n#define TUERH ${TH.toFixed(3)}\n` + S.TEIL_F.replace('GLATT', '.6'), {}, { uFarbe: { value: new Color(.80, .565, .275) }, uLicht: { value: .30 } });
  const tueren = [-1, 1].map(s => { const t = new Mesh(tuerG, tuerM); t.position.set(s * TB / 2, DACH - .02, -(B + .56)); szene.add(t); return t; });

  /* Glaskabine: bleibt an ihrem Ort, der Blick tritt durch die Front hinaus */
  const kabine = new Group(), dunkel = stoff(S.TEIL_V, S.TEIL_F.replace('GLATT', '.07'), {}, { uFarbe: { value: new Color(.060, .046, .034) }, uLicht: { value: .10 } }), bronze = stoff(S.TEIL_V, S.TEIL_F.replace('GLATT', '.3'), {}, { uFarbe: { value: new Color(.50, .37, .21) }, uLicht: { value: .12 } }), glasM = stoff(S.GLAS_V, S.GLAS_F, premul, { uSpiegel: { value: 1 }, uTon: { value: .02 } }); glasM.defines = { KABINE: 1 }; szene.add(kabine);
  const VORN = -1.2; let kabineX = 0;
  const baueKabine = x => { if (Math.abs(x - kabineX) < .004) return; kabineX = x; kabine.children.slice().forEach(k => { k.geometry.dispose(); kabine.remove(k); }); const k = Math.min(1, x / .66), d = [], b = [], kl = (l, w, h, t, px, py, pz, r = .012) => l.push(new RoundedBoxGeometry(w, h, t, 2, Math.min(r, w / 2.1)).translate(px, py, pz));
    for (const s of [-1, 1]) { kl(d, .13 * k, 3.4, .15, s * x, 0, VORN); kl(b, .014 * k, 3.4, .012, s * (x - .050 * k), 0, VORN + .078, .003); kl(b, .014 * k, 3.4, .012, s * (x + .050 * k), 0, VORN + .078, .003); kl(d, .10 * k, 3.4, .12, s * (x * 1.9), 0, VORN * .45); kl(b, .016, 3.4, .13, s * (x * 1.9 - .055 * k), 0, VORN * .45, .005); }
    const bogenG = (y, r) => { const t = new TorusGeometry(x * 1.85, r, 8, 48, Math.PI * .9); t.rotateX(-Math.PI / 2); t.rotateY(Math.PI * .05); t.scale(1, 1, -VORN / (x * 1.85)); return t.translate(0, y, 0); };
    const fl = q => q.map(a => { const n = a.index ? a.toNonIndexed() : a; n.clearGroups(); return n; }); d.push(bogenG(-1.02, .05), bogenG(1.28, .05)); b.push(bogenG(-.95, .014), bogenG(1.215, .014)); kabine.add(new Mesh(mergeGeometries(fl(d)), dunkel), new Mesh(mergeGeometries(fl(b)), bronze));
    const s = []; for (const q of [-1, 1]) { const f = new PlaneGeometry(x * 1.05, 3.4); f.rotateY(-q * .62).translate(q * x * 1.45, 0, VORN * .74); s.push(f); } s.push(new PlaneGeometry(x * 1.86, 3.4).translate(0, 0, VORN)); const f = new Mesh(mergeGeometries(s), glasM); f.renderOrder = 9; kabine.add(f); };

  /* Kamera */
  let W = 0, H = 0, asp = 1, hoch = false, tanV = 1, tanH = 1, s0 = 1, WEIT = 4, zEnd = 0, dichte = Math.min(1.75, devicePixelRatio || 1); const TIEF = 9;
  const groesse = () => { const w = leinwand.clientWidth, h = leinwand.clientHeight; if (!w || !h) return; W = w; H = h; asp = w / h; hoch = asp < .8; gl.setPixelRatio(dichte); gl.setSize(w, h, false);
    vRide = hoch ? 64 : 56; tanV = Math.tan(vRide * GRAD / 2); tanH = tanV * asp; s0 = Math.min(PO / 2 / tanV, PH / tanH) * .985; WEIT = hoch ? 7.2 : 4.4; zEnd = ENDE + s0; baueKabine(hoch ? tanH * 1.2 * .86 : Math.min(.66, tanH * 1.2 * .60)); };
  let vRide = 56, gier = 0; const q1 = new Quaternion(), eu = new Euler(0, 0, 0, 'YXZ'), dreh = (q, nick, gier) => q.setFromEuler(eu.set(nick * GRAD, gier * GRAD, 0)), aug = i => hoehe(etagen[i]) + PO / 2;
  const HALLE = { y: 5.9, z: 10.3, nick: -16.8 };
  const blick = (q, maus) => { // Kamera für Stellung q, liefert auch Deckkraft und die beiden Fotos
    const n = etagen.length, i = Math.min(n - 1, Math.floor(q)), h = klemm((q - i) / halt), u = i < n - 1 ? klemm((q - i - halt) / (1 - halt)) : 0; let x = 0, y, z, fov = vRide, opak = 1, abst = 1; const fotos = [];
    if (i === 0) {
      const f = weich(u), a = hoch ? 47 : 77.6, y0 = 1.6 + h * 1.6, z0 = hoch ? 0 : 2.6; dreh(kam.quaternion, mix(a, HALLE.nick, f), hoch ? 90 * (1 - weich(u / .8)) : 0); x = hoch ? mix(2.6, 0, f) : 0;
      const b = 1 - f; y = b * b * y0 + 2 * b * f * 6.6 + f * f * HALLE.y; z = b * b * z0 + 2 * b * f * (z0 + 1) + f * f * HALLE.z; fov = mix(hoch ? 74 : 38, vRide, f); opak = 1 - sacht((u - .82) / .18); abst = 1 - f * .7; kabine.position.set(0, HALLE.y, HALLE.z); if (u) fotos.push([1, null]);
    } else if (i === 1) { gier = 0; const f = weich((u - .06) / .94); dreh(kam.quaternion, HALLE.nick * (1 - weich(u / .62)), 0); y = mix(HALLE.y, aug(2), f); z = mix(HALLE.z, zEnd, f); opak = u ? sacht(u / .2) : 0; abst = klemm((z - zEnd) / 3); kabine.position.set(0, HALLE.y, HALLE.z); fotos.push([1, null], [2, opak]); }
    else { const letzte = i === n - 1, p = weich(u), e = letzte ? 0 : WEIT * weich(u / .42) * weich((1 - u) / .42), m = Math.sin(Math.PI * klemm(u)) ** 2, seite = i % 2 ? 1 : -1, sprung = letzte ? 0 : (etagen[i + 1] - etagen[i]) / 3; y = letzte ? aug(i) : mix(aug(i), aug(i + 1), p); z = zEnd + e; const g = m * (hoch ? 15 : 19) * seite * sprung; x = -Math.sin(g * GRAD) * (e + s0) * .8; gier = g; dreh(kam.quaternion, i === n - 2 ? 11 * Math.sin(Math.PI * klemm((u - .2) / .8)) ** 2 : 0, -g); abst = klemm(e / 3); kabine.position.set(x, y, zEnd + WEIT); kabine.quaternion.copy(kam.quaternion); fotos.push([i, 1]); if (u) fotos.push([i + 1, 1]); if (!letzte && !u) opak = 0; if (letzte && h * halt >= .3) opak = 0; }
    if (i < 2) kabine.quaternion.identity();
    const mx = maus[0] * abst, my = maus[1] * abst; kam.position.set(x, y, z); kam.fov = fov; kam.aspect = asp; kam.updateProjectionMatrix();
    q1.setFromEuler(eu.set(-my * 5 * GRAD, -mx * 7 * GRAD, 0)); kam.quaternion.multiply(q1); if (i === 0) { kam.position.x += mx * 1.1 * (1 - u); kam.position.z += my * .9 * (1 - u); } else kam.position.x += mx * .25;
    kam.updateMatrixWorld(); return { i, u, h, opak, fotos };
  };

  /* Foto hinter dem Portal: gleiche Perspektive als CSS-Matrix, dazu der Ausschnitt */
  const pv = new Matrix4(), lokal = new Matrix4(), schirm = new Matrix4(), inv = new Matrix4(), ecke = new Vector4();
  const foto = i => { const c = kam.position, yc = aug(i), zp = zEnd - TIEF, t = (zp - c.z) / (ENDE - c.z), b0 = TIEF * tanH, rand = Math.min(PH * t + Math.abs(c.x) * (t - 1), (c.z - zp) * Math.tan(Math.min(1.4, Math.atan(tanH) + Math.abs(gier) * GRAD)) + Math.abs(c.x)), gr = Math.max(1, Math.min(1.9, rand / b0 / 1.03)), bw = 2 * b0 * gr, bh = 2 * TIEF * tanV * gr, my = (yc - c.y) * (t - 1), luft = Math.max(0, bh / 2 - PO / 2 * t - .1), fy = yc + Math.sign(my) * Math.max(0, Math.abs(my) - luft);   // fy: Foto wandert mit, wenn man es steil von oben oder unten sieht
    pv.multiplyMatrices(kam.projectionMatrix, kam.matrixWorldInverse);
    lokal.set(bw / W, 0, 0, -bw / 2, 0, -bh / H, 0, fy + bh / 2, 0, 0, 1, zp, 0, 0, 0, 1); schirm.set(W / 2, 0, 0, W / 2, 0, -H / 2, 0, H / 2, 0, 0, 1, 0, 0, 0, 0, 1); const m = schirm.multiply(pv).multiply(lokal), e = m.elements;
    /* Tiefe spielt keine Rolle: dritte Zeile und Spalte auf Eins */ e[2] = e[6] = e[14] = 0; e[8] = e[9] = e[11] = 0; e[10] = 1; const w = e[15]; const css = `matrix3d(${e.map(v => (v / w).toFixed(8)).join(',')})`;
    /* Ecken des Portals entlang der Sehstrahlen auf die Fotofläche */ const r = .12, pk = [[-PH - r, yc + PO / 2 + r], [PH + r, yc + PO / 2 + r], [PH + r, yc - PO / 2 - r], [-PH - r, yc - PO / 2 - r]].map(([a, b]) => { const X = c.x + (a - c.x) * t, Y = c.y + (b - c.y) * t; return `${((X + bw / 2) / bw * W).toFixed(1)}px ${((fy + bh / 2 - Y) / bh * H).toFixed(1)}px`; });
    return { css, clip: `polygon(${pk.join(',')})` }; };

  let zuletzt = 0, schnitt = 16, bilder = 0, zaeh = 0; const messe = () => { const j = performance.now(), d = j - zuletzt; zuletzt = j; if (d > 5 && d < 500) zaeh = klemm(zaeh + (d > 60 ? 1 : -2), 0, 60); if (d > 5 && d < 90) { schnitt += (d - schnitt) * .06; if (++bilder > 50 && schnitt > 24 && dichte > 1.05) { dichte = Math.max(1, dichte - .25); bilder = 0; schnitt = 16; groesse(); } } };
  const zeichne = (q, maus = [0, 0]) => {
    if (leinwand.clientWidth !== W || leinwand.clientHeight !== H) groesse(); const b = blick(q, maus), erg = { opak: b.opak, fotos: {}, i: b.i, u: b.u }; loecher.forEach((o, k) => { const f = b.fotos[k]; o.visible = !!f && f[1] !== null; });
    b.fotos.forEach(([i, a], k) => { if (a === null) { erg.fotos[i] = { css: 'none', clip: 'none', a: 1 }; return; } const y = aug(i); loecher[k].position.set(0, y, ENDE - .01); loecher[k].schatten.value = sacht((kam.position.z - zEnd) / 1.6); erg.fotos[i] = { ...foto(i), a }; });
    if (b.opak <= 0) { if (zaeh > 40) dispatchEvent(new CustomEvent('haus-weg')); return erg; } messe();   // zu langsames Gerät: am nächsten Halt zurück zur flachen Fassung
    const y = kam.position.y, weit = b.i === 0 || b.i === 1; belege(weit ? 0 : Math.max(0, Math.round((y - M.boden1) / EH) - 3), weit ? 13 : Math.min(13, Math.round((y - M.boden1) / EH) + 5), weit); himmel.visible = y > 34 || weit; gruppe.visible = weit && (b.i === 1 || b.u > .22);
    const auf = b.i === etagen.length - 1 ? weich(b.h * halt / .3) : 0; tueren.forEach((t, k) => { t.visible = y > DACH - 14 && !(weit); t.position.x = (k ? 1 : -1) * (TB / 2 + auf * (TB + .02)); }); kabine.visible = b.i !== etagen.length - 1; if (b.i > 0 && b.opak < 1) kabine.visible = true;
    gl.render(szene, kam); return erg;
  };

  /* Erstes Zeichnen auf viele kurze Schritte verteilen (Safari baut dabei je Stoff seine Pipeline) */
  const waerme = async () => { const alle = szene.children.filter(o => o.visible); for (const o of alle) o.visible = false; for (const o of alle) { o.visible = true; gl.render(szene, kam); o.visible = false; await pause(); } for (const o of alle) o.visible = true; };
  /* Spiegelbilder aus dem Haus selbst, einmal beim Start */
  groesse(); belege(0, 13, true); loecher.forEach(o => o.visible = false); tueren.forEach(t => t.visible = false); kabine.visible = glas.visible = false; U.uRoh.value = 1; const cc = new CubeCamera(.1, 140, wuerfel); cc.position.set(0, hoehe(9), 0); szene.add(cc);
  const ersatz = new WebGLCubeRenderTarget(4); U.tUm.value = ersatz.texture; await gl.compileAsync(szene, kam); await pause(); await waerme(); const alt = U.uKam.value; U.uKam.value = cc.position; cc.updateMatrixWorld();
  { const ziele = cc.children; if (cc.coordinateSystem === null) { cc.coordinateSystem = gl.coordinateSystem; cc.updateCoordinateSystem(); cc.updateMatrixWorld(true); } for (let f = 0; f < 6; f++) { wuerfel.texture.generateMipmaps = f === 5; gl.setRenderTarget(wuerfel, f); gl.render(szene, ziele[f]); gl.setRenderTarget(null); await pause(); } } szene.remove(cc); U.uKam.value = alt; U.uRoh.value = 0; U.tUm.value = wuerfel.texture; U.uUm.value = 1; glas.visible = true;
  loecher.forEach(o => o.visible = true); tueren.forEach(t => t.visible = true); kabine.visible = true; await gl.compileAsync(szene, kam); await pause(); await waerme();
  leinwand.addEventListener('webglcontextlost', e => { e.preventDefault(); dispatchEvent(new CustomEvent('haus-weg')); });
  return { zeichne, info: () => ({ dreiecke: gl.info.render.triangles, aufrufe: gl.info.render.calls, dichte, schnitt: +schnitt.toFixed(1) }) };
}

/* Glasscheiben der Brüstung als ein Band je Viertel */
function bruestung(A, B) {
  const n = 46, p = [], no = [], uv = [], f = []; let s = 0, vor = null; const t0 = Math.asin(3.3 / A);
  for (let i = 0; i <= n; i++) { const t = t0 + (Math.PI / 2 - t0) * i / n, x = A * Math.sin(t), z = -B * Math.cos(t); let a = x / A ** 2, b = z / B ** 2; const l = Math.hypot(a, b); a /= l; b /= l; const X = x + a * .1, Z = z + b * .1; if (vor) s += Math.hypot(X - vor[0], Z - vor[1]); vor = [X, Z]; for (const y of [.05, 1.03]) { p.push(X, y, Z); no.push(-a, 0, -b); uv.push(s, y); } if (i) { const k = i * 2; f.push(k - 2, k, k - 1, k - 1, k, k + 1); } }
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(p), 3)); g.setAttribute('normal', new BufferAttribute(new Float32Array(no), 3)); g.setAttribute('uv', new BufferAttribute(new Float32Array(uv), 2)); g.setIndex(f); return g;
}

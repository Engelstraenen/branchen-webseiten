/* Halle und Suite als ein Raum: eine Kamerafahrt über die Rinne bis ins Becken.
   Zeichnet in eine Textur, die die Wasserbühne wie ein Foto benutzt. */
import * as THREE from 'three';
import { sonnenstand, tageslicht, stundengewicht } from './himmel.js';
import { stoffmaterial, schattenmaterial, laub, glasmaterial, toene } from './formen.js';
import { Wellen, wasserflaeche, wasserfall, gischt, WY } from './becken.js';
import { kuesteAus, kuestenmaterial, macchia, buesche, meer, kuppel, versatz } from './kueste.js';
import { lauf, bahnen, stand, mische, weich, WECHSEL } from './fahrt.js';
import { netz, lichtbild, lagenbild, bild, kueste } from './laden.js';
import LICHT from './licht.json';
import klippe from './raeume/klippe.js';
import quelle from './raeume/quelle.js';
import hoehle from './raeume/hoehle.js';
import tafel from './raeume/tafel.js';
import becken from './raeume/becken.js';
import bucht from './raeume/bucht.js';

const G = Math.PI / 180, V3 = THREE.Vector3, v2 = (x, y) => ({ value: new THREE.Vector2(x, y) }), v3 = (...a) => ({ value: new V3(...a) }), f = x => ({ value: x });
/* Was je Raum anders ist: Höhe über dem Meer, Wasserflächen, Schattenkasten, Pflanzen */
const RAEUME = {
  halle: { hoehe: 121, meer: 121 * G, glas: [.95, 1.6, .7], pol: .038, wasser: [[-1, 1, -20, 14]], art: 0, streu: [.012, .038, .066], hell: .55, unruhe: .55, fliess: [0, -1], kasten: [-10, 10, -1, 7, -22, 15], fuell: .66, bel: 1.5, kon: 1.5, kup: 1.6, weiss: [.93, 1, 1.09], laub: [.155, .165, .048], laubH: .36, ton: { boden: [.72, .70, .672], kante: [.75, .73, .70], putz: [.90, .892, .872], decke: [.92, .915, .90], figur: [.085, .082, .074], topf: [.042, .040, .037], creme: [.82, .80, .745], rinde: [.27, .39, .52] } },
  t5: { hoehe: 96, meer: 0, wasser: [[0, 3.056, -12.5, -2.5], [-1.05, 0, -9, -2.5]], art: 1, streu: [.006, .085, .135], hell: .85, unruhe: .85, fliess: [.25, .6], kasten: [-12.5, 5, -2, 6, -14, 5], fuell: .48, bel: .96, fall: [[.34, .98, 3.1, WY, -12.5]], gischt: [.66, -12.22, 1.7, .70], nass: [.66, .46, 3.1, -11.6], ton: { fels: [.61, .605, .59], decke: [.74, .735, .72], putz: [.90, .895, .88], boden: [.70, .72, .75], creme: [.80, .79, .76] }, ring: 1, laub: [.22, .27, .15], laubH: .8 },
  t2: { hoehe: 31, meer: 0, wasser: [], art: 1, fliess: [0, 0], kasten: [-9.5, 7.5, -3.5, 5, -14, 5], fuell: .48, bel: .96, ton: { decke: [.74, .735, .72], putz: [.90, .895, .88], boden: [.70, .72, .75], creme: [.80, .79, .76] } },
  t8: { hoehe: 139, meer: 0, wasser: [[1, 2, -21, 4.5]], art: 2, wand: [1, 2], streu: [.020, .105, .125], hell: .9, unruhe: .7, fliess: [0, 1], kasten: [-9.5, 5.5, -1, 8, -27.5, 5], fuell: .48, bel: .96, ton: { decke: [.74, .735, .72], putz: [.90, .895, .88], boden: [.70, .72, .75], creme: [.80, .79, .76] }, nass: [1.5, .62, 4.42, -23.4], fall: [[1.06, 1.94, 4.42, .95, -24.02], [1.0, 2.0, .93, .42, -22.46], [1.0, 2.0, .40, WY, -20.96]] },
  klippe, quelle, hoehle, tafel, becken, bucht // je Kapitel eine Datei, Aufbau siehe raeume/LIESMICH.md
};
const glattesWasser = (() => { const t = new THREE.DataTexture(new Uint8Array([128, 128]), 1, 1, THREE.RGFormat); t.unpackAlignment = 1; t.needsUpdate = true; return t; })();
const frei3 = d => ({ uSig: v3(...(d.sig || [1.15, .19, .075])), uRing: { value: new THREE.Vector4(...(d.ring3 || [0, 0, 0, 1])) }, uTief: f(d.tief ?? 1.4), uSchatt: f(1) });
const leer = (() => { const a = new THREE.DataTexture(new Uint8Array([140]), 1, 1, THREE.RedFormat), b = new THREE.DataArrayTexture(new Uint8Array(6).fill(90), 1, 1, 6); b.format = THREE.RedFormat; a.needsUpdate = b.needsUpdate = true; return { himmel: a, klein: b }; })();

class Raum3D {
  constructor(gl, canvas, opt) {
    // Grafik ohne Grafikkarte (Software) würde die Seite sekundenlang blockieren: dann bleibt das Bild
    const info = gl.getExtension('WEBGL_debug_renderer_info'), karte = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER)); if (/swiftshader|llvmpipe|softpipe|software|basic render/i.test(karte)) throw new Error('keine Grafikkarte');
    this.da = new Promise(j => { this.fertig = j; }); Object.assign(this, { takt: 1, zahl: [0, 0], letztes: [], laedt: 0, nach: opt.nach || (() => {}), gl, basis: opt.basis, version: opt.version || '', klein: opt.klein, ruhig: opt.ruhig, guete: 1, gut: 0, warten: 4, gehoben: false, raeume: {}, naechste: null, wechsel: null, suite: 't5', hoehe: 96, zeitB: 0, letzte: 0, mess: [] });
    const r = this.r = new THREE.WebGLRenderer({ canvas, context: gl, antialias: false, alpha: false }); r.autoClear = true; r.shadowMap.enabled = false; r.setClearColor(0, 1); r.info.autoReset = true; r.debug.checkShaderErrors = !!opt.pruefen;
    this.kam = new THREE.PerspectiveCamera(); this.kam.matrixAutoUpdate = false; this.kam.matrixWorldAutoUpdate = false; this.spk = new THREE.PerspectiveCamera(); this.spk.matrixAutoUpdate = false; this.spk.matrixWorldAutoUpdate = false;
    this.sok = new THREE.OrthographicCamera(); this.sok.matrixAutoUpdate = true;
    const halb = gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float');
    this.bild = new THREE.WebGLRenderTarget(4, 4, { samples: 4, depthBuffer: true, generateMipmaps: false, minFilter: THREE.LinearFilter });
    this.spiegel = new THREE.WebGLRenderTarget(4, 4, { type: halb ? THREE.HalfFloatType : THREE.UnsignedByteType, depthBuffer: true, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter });
    const n = this.klein ? 1024 : 2048; this.sch = new THREE.WebGLRenderTarget(n, n, { depthBuffer: true, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }); const t = this.sch.depthTexture = new THREE.DepthTexture(n, n, THREE.UnsignedIntType); t.compareFunction = THREE.LessEqualCompare; t.minFilter = t.magFilter = THREE.LinearFilter;
    this.g = { uSonne: v3(0, 1, 0), uSonneF: v3(), uZenit: v3(), uHorizont: v3(), uDunst: v3(), uBelicht: f(1), uKontrast: f(1.32), uWeiss: v3(1, 1, 1), uKup: f(1), uAus: f(1), uZeit: f(0), uHimF: v3(), uLampe: v3(), uGewicht: { value: new THREE.Vector4() }, uGewicht2: v2(0, 0), uSchatten: { value: t }, uSM: { value: new THREE.Matrix4() }, uSP: v2(1 / n, .03), uAufl: v2(4, 4), uSpiegel: { value: this.spiegel.texture }, uSpiegelAn: f(1), uMip: f(0), uTex: { value: null }, uKau: { value: null }, uNor: { value: null }, uWelle: { value: null }, uFuell: f(1) };
    this.plaetze = [{ sch: this.sch, hash: '', M: new THREE.Matrix4(), y: .03 }, null];
  }
  async start() {
    const a = this.klein ? 512 : 1024, u = n => `${this.basis}${n}${this.version}`, an = Math.min(this.klein ? 4 : 8, this.r.capabilities.getMaxAnisotropy());
    const kb = kueste(u(`kueste${this.klein ? '-m' : ''}.bin`)), bb = bild(u('busch.webp'), false, 4); kb.catch(() => {}); bb.catch(() => {});
    const [t, n, w, kau] = await Promise.all([lagenbild(u(`t${a}.webp`), 6, an), lagenbild(u(`n${a}.webp`), 6, an), bild(u('welle.webp'), true, 4), lagenbild(u('kaustik.webp'), 24, an)]); this.g.uKau.value = kau; Object.assign(this.g.uTex, { value: t }); this.g.uNor.value = n; this.g.uWelle.value = w;
    const [kd, bu] = await Promise.all([kb, bb]), k = kuesteAus(kd.gitter);
    this.kuesteD = k; this.aussen = new THREE.Scene(); this.aussen.matrixWorldAutoUpdate = false;
    this.kInv = { value: new THREE.Matrix4() }; this.kueste = new THREE.Mesh(k.geometrie, kuestenmaterial(this.g, {})); this.kueste.frustumCulled = false; this.kueste.matrixAutoUpdate = false; this.kueste.renderOrder = 4; this.kueste.castet = true;
    this.see = meer(this.g, { uKInv: this.kInv, uUfer: { value: k.ufer }, uZV: f(k.ZV), uFlach: this.uFlach = { value: new THREE.Vector4() }, uSturz: this.uSturz = { value: new THREE.Vector4(0, 0, 0, 1) } }); this.see.renderOrder = 5; this.see.nurDirekt = true; this.kuppel = kuppel(this.g);
    this.bu = bu; this.busch = macchia(this.g, bu, kd.macchia); this.busch.matrixAutoUpdate = false; this.busch.renderOrder = 4.5;
    this.schKueste = new THREE.ShaderMaterial({ side: THREE.DoubleSide, colorWrite: false, vertexShader: 'void main(){gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}', fragmentShader: 'void main(){gl_FragColor=vec4(1.);}' });
    this.bereit = true; this.fertig();
  }
  hole(name) { const R = this.raeume; return R[name] ||= (async () => { this.laedt++; try {
    const d = RAEUME[name], u = n => `${this.basis}${n}${this.version}`, li = LICHT[name]; const [n, l] = await Promise.all([netz(u(`${name}${this.klein && LICHT[name] ? '-m' : ''}.bin`)), li ? lichtbild(u(`${name}-licht${this.klein ? '-m' : ''}.webp`)) : leer]);
    await this.da; if (d.luft) { n.k.luft = true; } const sz = new THREE.Scene(), eig = { uSk: v3(...n.k.sk), uOf: v3(...n.k.lo), uUV: f(n.k.uv), uLH: { value: l.himmel }, uLS: { value: l.klein }, uMax: { value: li || [.8, .3, .3, .3, .3, .3, .3] }, uFliess: v2(...d.fliess), uFuell: f(d.fuell), uPol: f(d.pol ?? .02), uNass: { value: new THREE.Vector4(...(d.nass || [0, 0, 0, 0])) } }; if (d.ton) eig.uT = toene(d.ton);
    const fern = m => { if (d.frei && m?.vertexShader) m.vertexShader = m.vertexShader.replace('gl_Position=nah(', 'gl_Position=fern('); };
    const add = (o, dir) => { fern(o.material); o.frustumCulled = false; o.nurDirekt = !!dir; sz.add(o); return o; };
    const fest = add(new THREE.Mesh(n.geometrie, stoffmaterial(this.g, eig))); fest.schatten = schattenmaterial(eig);
    const we = d.wasser.length ? new Wellen(Math.min(...d.wasser.map(w => w[0])), Math.max(...d.wasser.map(w => w[1])), Math.min(...d.wasser.map(w => w[2])), Math.max(...d.wasser.map(w => w[3])), this.klein ? .10 : .075) : null; let wfl = null;
    if (we) { wfl = { uWellen: { value: we.tex }, uWL: { value: we.lage }, uFliess: v2(...d.fliess), uStreu: v3(...d.streu), uHell: f(d.hell), uFall: f(d.ring ? 1 : 0), uUnruhe: f(d.unruhe), ...(d.wand ? { uWand: v2(...d.wand) } : {}) }; add(wasserflaeche(this.g, { ...wfl, ...frei3(d) }, d.wasser, d.art), true).renderOrder = 1; }
    if (d.hangwald) { // dichter Wald auf dem fernen Hang: z von, z bis, y von, y bis, Anzahl
      const [z0, z1, y0, y1, n] = d.hangwald, L = [], K = this.kuesteD; let s = 11; const q = () => (s = s * 16807 % 2147483647) / 2147483647; for (let i = 0; i < n; i++) { const z = z1 + (z0 - z1) * q() ** 1.5, y = y0 + (y1 - y0) * q(), x = K.bei(y, z); if (x > -1e8) L.push([x - versatz(d.hoehe) - 1.5, y - d.hoehe - 2, z, (6 + 6 * q()) * (1 + (z1 - z) / 700)]); } add(buesche(this.g, this.bu, L), true).renderOrder = 4.55;
    }
    if (d.buesche) add(buesche(this.g, this.bu, d.buesche), true).renderOrder = 4.6;
    for (const w of d.mehrWasser || []) add(wasserflaeche(this.g, { uWellen: { value: glattesWasser }, uWL: { value: new THREE.Vector4(0, 0, 1, 1) }, uFliess: v2(...(w.fliess || d.fliess)), uStreu: v3(...(w.streu || d.streu)), uHell: f(w.hell ?? d.hell), uFall: f(0), uUnruhe: f(w.unruhe ?? d.unruhe), uSpiegelAn: f(0), ...frei3({ ...d, ring3: null, ...w }) }, w.felder, 3, w.y), true).renderOrder = 1;
    for (const x of d.fall || []) add(wasserfall(this.g, {}, ...x)).renderOrder = 6; for (const q of d.gischt ? (Array.isArray(d.gischt[0]) ? d.gischt : [d.gischt]) : []) add(gischt(this.g, ...q), true).renderOrder = 6.5;
    if (n.blatt) { const b = add(laub(this.g, n.blatt, d.laub, d.laubH)); const m = b.material; b.schatten = new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, side: THREE.DoubleSide, colorWrite: false, uniforms: m.uniforms, vertexShader: m.vertexShader.replace('gl_Position=nah(', 'gl_Position=('), fragmentShader: 'precision mediump float;out vec4 a;void main(){a=vec4(1.);}' }); }
    if (n.k.glasP) { const g = add(new THREE.Mesh(n.glas, glasmaterial(this.g, { uGlas: v3(...(d.glas || [.62, .34, .20])) })), true); g.renderOrder = 7; }
    const raum = { name, d, sz, we, k: n.k, geo: n }; await this.uebersetze(raum); return R[name] = raum;
  } finally { this.laedt--; this.mess = []; } })(); }
  /* Programme im Hintergrund übersetzen lassen, erst dann zeichnen: die Seite bleibt dabei bedienbar */
  async uebersetze(raum) {
    const r = this.r, sz = raum.sz, sch = new THREE.Scene(), g = this.kueste.geometry; for (const o of sz.children) if (o.schatten) sch.add(new THREE.Mesh(o.geometry, o.schatten)); sch.add(new THREE.Mesh(g, this.schKueste));
    r.resetState(); r.setRenderTarget(this.bild); sz.add(this.kueste, this.busch, this.see, this.kuppel); const a = r.compileAsync(sz, this.kam); r.setRenderTarget(this.sch); const b = r.compileAsync(sch, this.sok); r.setRenderTarget(null); this.nach(); await Promise.all([a, b]);
  }
  weg(name) { const r = this.raeume[name]; if (!r || !r.sz) return; r.sz.traverse(o => { o.geometry?.dispose(); if (o.material) { for (const k of ['uLH', 'uLS', 'uWellen']) o.material.uniforms[k]?.value?.dispose?.(); o.material.dispose(); } o.schatten?.dispose(); }); delete this.raeume[name]; }
  /* Räume, die weit weg sind, wieder freigeben */
  nur(namen) { for (const n in this.raeume) if (!namen.includes(n)) this.weg(n); }
  groesse(w, h, dpr) {
    const d = Math.min(dpr, this.klein ? 1.75 : 1.5) * this.guete, W = Math.round(w * d), H = Math.round(h * d); this.w = w; this.h = h; this.dpr = dpr; this.bahn = bahnen(w / h, h); this.format = w / h < .8 ? 'hoch' : h < 520 ? 'flach' : 'quer';
    if (W === this.bild.width && H === this.bild.height) return; this.letztes = []; this.bild.setSize(W, H); const s = this.klein ? .42 : .5; this.spiegel.setSize(Math.max(2, W * s | 0), Math.max(2, H * s | 0)); this.g.uAufl.value.set(W, H);
  }
  setzeSuite(id) { // sichtbar an der Küste entlang nach oben oder unten
    if (id === this.suite && !this.wechsel) return; if (!RAEUME[id]) return; this.hole(id).catch(() => { delete this.raeume[id]; if (this.wechsel?.nach === id) { this.suite = this.wechsel.von; this.wechsel = null; } }); const von = this.wechsel ? this.wechsel.jetzt : this.suite;
    this.wechsel = { von, nach: id, jetzt: von, t: this.wechsel ? Math.min(this.wechsel.t, .40) : 0, h0: this.hoehe }; if (id === this.wechsel.von && this.wechsel.t < .4) { this.wechsel.zurueck = true; }
  }
  kamera(k, b) { if (this.blick) k = this.blick;
    const [x, y, z, gi, ne, fo, sx, sy] = k, c = this.kam, e = c.projectionMatrix.elements, n = .05, F = this.jetzt?.d.weit || 220, p0 = 1 / Math.tan(fo * G / 2), as = this.w / this.h;
    c.matrixWorld.makeRotationFromEuler(new THREE.Euler(ne * G, gi * G, 0, 'YXZ')).setPosition(x, y, z); if (b) c.matrixWorld.multiply(b); c.matrixWorldInverse.copy(c.matrixWorld).invert();
    e.fill(0); e[0] = p0; e[5] = p0 * as; e[8] = 1 - 2 * sx; e[9] = 2 * sy - 1; e[10] = -(F + n) / (F - n); e[11] = -1; e[14] = -2 * F * n / (F - n); c.projectionMatrixInverse.copy(c.projectionMatrix).invert();
    const s = this.spk, M = new THREE.Matrix4().set(1, 0, 0, 0, 0, -1, 0, 2 * (this.jetzt?.name === 'halle' ? -.006 : WY), 0, 0, 1, 0, 0, 0, 0, 1); s.matrixWorld.copy(M).multiply(c.matrixWorld); s.matrixWorldInverse.copy(c.matrixWorldInverse).multiply(M); s.projectionMatrix.copy(c.projectionMatrix); s.projectionMatrixInverse.copy(c.projectionMatrixInverse);
  }
  licht(h, raum) {
    const g = this.g, T = tageslicht(h), S = sonnenstand(h, raum.d.meer), c = x => [x.r, x.g, x.b]; g.uSonne.value.copy(S); g.uSonneF.value.set(...c(T.sonne)); g.uZenit.value.set(...c(T.zenit)); g.uHorizont.value.set(...c(T.horizont)); g.uDunst.value.set(...c(T.dunst)); const D = raum.d, f = this.freie || 0, zu = (a, b) => a + (b - a) * f; /* f: die Kamera verlässt die Halle, das Auge stellt sich auf das helle Meer ein */ g.uBelicht.value = T.belichtung * zu(D.bel || 1, .96); const tag = Math.min(1, Math.max(0, (S.y - .05) / .25)); g.uKontrast.value = 1.32 + (zu(D.kon || 1.45, 1.45) - 1.32) * tag; g.uWeiss.value.set(...(D.weiss || [.965, 1, 1.05]).map((x, i) => 1 + (zu(x, [.965, 1, 1.05][i]) - 1) * tag)); g.uKup.value = 1 + (zu(D.kup || 1.05, 1.05) - 1) * tag;
    g.uHimF.value.set(T.zenit.r * .34 + T.horizont.r * .29 + T.dunst.r * .06, T.zenit.g * .34 + T.horizont.g * .29 + T.dunst.g * .06, T.zenit.b * .34 + T.horizont.b * .29 + T.dunst.b * .06); g.uLampe.value.set(1, .60, .30).multiplyScalar(T.lampe * .75);
    const w = stundengewicht(h); g.uGewicht.value.set(...w); g.uGewicht2.value.set(w[4], 0);
    // Schattenkarte nur neu, wenn sich Sonne, Raum oder Höhe geändert haben
    const P = this.platz, s = this.sok, k = raum.d.kasten, hash = raum.name + S.x.toFixed(3) + S.y.toFixed(3) + (raum.d.bahn ? '' : this.hoehe.toFixed(0)); g.uSchatten.value = P.sch.depthTexture; g.uSM.value.copy(P.M); g.uSP.value.y = P.y; if (P.hash && P.raum === raum.name && S.y < 0 || hash === P.hash) return; P.hash = hash; P.raum = raum.name;
    const m = new V3((k[0] + k[1]) / 2, (k[2] + k[3]) / 2, (k[4] + k[5]) / 2); const weg = raum.d.sonneWeg || 60; s.position.copy(m).addScaledVector(S, weg); s.lookAt(m); s.updateMatrixWorld(true); const q = new V3(); let l = 1e9, r = -1e9, u = 1e9, o = -1e9; for (let i = 0; i < 8; i++) { q.set(k[i & 1], k[2 + (i >> 1 & 1)], k[4 + (i >> 2)]).applyMatrix4(s.matrixWorldInverse); l = Math.min(l, q.x); r = Math.max(r, q.x); u = Math.min(u, q.y); o = Math.max(o, q.y); }
    s.left = l; s.right = r; s.bottom = u; s.top = o; s.near = 1; s.far = weg * 2 - 10; s.updateProjectionMatrix(); P.M.multiplyMatrices(s.projectionMatrix, s.matrixWorldInverse); g.uSM.value.copy(P.M); g.uSP.value.y = P.y = Math.max(r - l, o - u) / this.sch.width * 1.6;
    this.durchgang(raum, 'schatten', s, P.sch);
  }
  durchgang(raum, art, kam, ziel) {
    const sz = raum.sz, alt = []; if (this.kueste.parent !== sz) sz.add(this.kueste, this.busch, this.see, this.kuppel); this.kueste.visible = this.busch.visible = !raum.d.ohneKueste; this.see.visible = !raum.d.ohneMeer; this.uFlach.value.set(...(raum.d.flach || [0, 0, 0, 0])); this.uSturz.value.set(...(raum.d.sturz || [0, 0, 0, 1]));
    if (art !== 'direkt') sz.children.forEach(o => { const v = o.visible, m = o.material; let an = !o.nurDirekt; if (art === 'schatten') { an = o === this.kueste ? !raum.d.meer : !!o.schatten; if (an) o.material = o === this.kueste ? this.schKueste : o.schatten; } alt.push([o, v, m]); o.visible = an && v; });
    this.r.setRenderTarget(ziel); this.r.render(sz, kam); alt.forEach(([o, v, m]) => { o.visible = v; o.material = m; });
  }
  /* p: Bildschirmhöhen ab Anfang der Halle · stunde: gewählt oder null */
  zeichne({ kapitel, t, p, stunde, dt, zeit, zeiger }, platz = 0) {
    this.platz = this.plaetze[platz] ||= (() => { const n = this.sch.width, z = new THREE.WebGLRenderTarget(n, n, { depthBuffer: true, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }), d = z.depthTexture = new THREE.DepthTexture(n, n, THREE.UnsignedIntType); d.compareFunction = THREE.LessEqualCompare; d.minFilter = d.magFilter = THREE.LinearFilter; return { sch: z, hash: '', M: new THREE.Matrix4(), y: .03 }; })();
    const was = kapitel || 'haus', L = this.letztes[platz]; if (this.takt > 1 && L && L.was === was && ++this.zahl[platz] % this.takt) { this.regle(dt); return L.tex; } const fertig = tex => { if (tex) this.letztes[platz] = { was, tex }; return tex; };
    this.r.resetState(); const bild = platz ? (this.zweit ||= this.bild.clone()) : this.bild; if (platz && (bild.width !== this.bild.width || bild.height !== this.bild.height)) bild.setSize(this.bild.width, this.bild.height);
    if (kapitel) return fertig(this.zeichneKapitel(kapitel, t, dt, zeit, zeiger, bild));
    const g = this.g; let S = stand(this.bahn, p), k = S.k, name = S.raum === 'halle' ? 'halle' : this.suite, h = S.raum === 'halle' ? 121 : RAEUME[this.suite].hoehe; const W = this.wechsel;
    if (W) { const da = this.raeume[W.nach]?.sz; W.t += dt / (this.ruhig ? .01 : 2.5); if (!da && W.t > .5) W.t = .5; if (this.ruhig && da) W.t = 1;
      const t = Math.min(1, W.t), hin = weich(Math.min(1, t / .40)), rueck = weich(Math.max(0, (t - .60) / .40)), hoch = weich(Math.min(1, Math.max(0, (t - .20) / .60))); this.hoehe = W.h0 + (RAEUME[W.nach].hoehe - W.h0) * hoch; W.jetzt = t < .5 ? W.von : W.nach; if (t >= .5) this.suite = W.nach;
      if (S.raum === 'suite') { h = this.hoehe; name = W.jetzt; const m = t < .5 ? hin : 1 - rueck; k = mische(k, this.bahn.steigen, m); } if (t >= 1) { this.wechsel = null; for (const n of ['t2', 't5', 't8']) if (n !== this.suite && n !== W.von) this.weg(n); } }
    else if (S.raum === 'suite') this.hoehe = h; else this.hoehe = RAEUME[this.suite].hoehe;
    const raum = this.raeume[name]; if (!raum?.sz) { this.hole(name).catch(e => console.warn('Raum', name, e.message)); return null; } this.jetzt = raum;
    // Uhr: ohne Wahl steht die Sonne in der Halle am Nachmittag, in der Suite am Mittag
    const hs = stunde ?? 13, hh = stunde == null ? 16.6 : Math.min(20, stunde + Math.max(0, Math.min(3, (17 - stunde) * .8))), fz = weich(Math.min(1, Math.max(0, (p - .8) / 1.7))), zielH = hh + (hs - hh) * fz; this.freie = weich(Math.min(1, Math.max(0, (p - 1.5) / 1.05))); this.uhr = this.uhr == null || this.ruhig ? zielH : this.uhr + (zielH - this.uhr) * (1 - Math.exp(-dt * 6)); if (Math.abs(this.uhr - zielH) < .004) this.uhr = zielH;
    g.uZeit.value = zeit; const m = this.kueste.matrix; if (name === 'halle') m.makeRotationY(90 * G).setPosition(0, -h, -17.3 + versatz(h)); else m.makeTranslation(-versatz(h), -h, 0); this.kueste.matrixWorld.copy(m); this.busch.matrix.copy(m); this.busch.matrixWorld.copy(m); this.kInv.value.copy(m).invert(); this.see.position.set(0, -h, 0);
    const z = zeiger && !this.ruhig ? zeiger : [.5, .5]; k = k.slice(); k[0] += (z[0] - .5) * .10; k[1] += (.5 - z[1]) * .05; k[3] -= (z[0] - .5) * 1.4; this.kamera(k);
    const alt = this.r.getRenderTarget(); this.see.updateMatrixWorld(true); this.licht(this.uhr, raum); raum.we?.schritt();
    g.uAus.value = 0; g.uSpiegelAn.value = 0; g.uSpiegel.value = null; this.durchgang(raum, 'spiegel', this.spk, this.spiegel); g.uSpiegel.value = this.spiegel.texture; g.uAus.value = 1; g.uSpiegelAn.value = 1; this.durchgang(raum, 'direkt', this.kam, bild); this.r.setRenderTarget(alt);
    this.regle(dt); return fertig(this.r.properties.get(bild.texture).__webglTexture);
  }
  /* Ein Kapitel mit eigener Datei: t 0–1 ist sein Scrollweg */
  zeichneKapitel(name, t, dt, zeit, zeiger, bild) {
    const raum = this.raeume[name]; if (!raum?.sz) { this.hole(name).catch(e => console.warn('Raum', name, e.message)); return null; } this.jetzt = raum; const g = this.g, d = raum.d, h = d.hoehe, m = this.kueste.matrix;
    let k = lauf(d.bahn[this.format] || d.bahn.quer, this.ruhig ? d.ruhe ?? .35 : t).slice(); g.uZeit.value = zeit; this.freie = 0; m.makeTranslation(-versatz(h), -h, 0); this.kueste.matrixWorld.copy(m); this.busch.matrix.copy(m); this.busch.matrixWorld.copy(m); this.kInv.value.copy(m).invert(); this.see.position.set(0, -h, 0);
    const z = zeiger && !this.ruhig ? zeiger : [.5, .5], q = d.folgt ?? 1; k[0] += (z[0] - .5) * .10 * q; k[1] += (.5 - z[1]) * .05 * q; k[3] -= (z[0] - .5) * 1.4; this.kamera(k); this.see.updateMatrixWorld(true);
    const alt = this.r.getRenderTarget(); this.licht(d.stunde ?? 13, raum); raum.we?.schritt();
    if (d.ohneSpiegel) { g.uSpiegelAn.value = 0; g.uAus.value = 1; } else { g.uAus.value = 0; g.uSpiegelAn.value = 0; g.uSpiegel.value = null; this.durchgang(raum, 'spiegel', this.spk, this.spiegel); g.uSpiegel.value = this.spiegel.texture; g.uAus.value = 1; g.uSpiegelAn.value = 1; }
    this.durchgang(raum, 'direkt', this.kam, bild); this.r.setRenderTarget(alt); this.regle(dt); return this.r.properties.get(bild.texture).__webglTexture;
  }
  regle(dt) { // zu langsam: erst etwas weniger Bildpunkte, aber nie matschig; dann lieber jedes zweite Bild auslassen
    if (dt <= 0 || this.festeGuete || this.laedt) return; this.mess.push(dt); const n = this.mess.length; if (n < 60) return; const m = this.mess.reduce((a, b) => a + b) / n; this.mess = [];
    const voll = Math.min(this.dpr, this.klein ? 1.75 : 1.5), unten = Math.min(voll, this.klein ? 1.4 : 1.25) / voll, setze = g => { this.guete = g; this.groesse(this.w, this.h, this.dpr); };
    if (m > .024) { this.gut = 0; if (this.gehoben) this.warten = Math.min(64, this.warten * 2); this.gehoben = false; if (this.guete > unten + .01) setze(Math.max(unten, this.guete * .9)); else if (this.takt < 3 && m > .028) this.takt++; }
    else if (m < .0185 && (this.guete < 1 || this.takt > 1) && ++this.gut >= this.warten) { this.gut = 0; this.gehoben = true; if (this.takt > 1) this.takt--; else setze(Math.min(1, this.guete / .9)); }
  }
  /* Bildschirmpunkt 0–1 → Tropfen auf der Wasserfläche */
  tippen(x, y, kraft, r) {
    const R = this.jetzt; if (!R?.we) return false; const c = this.kam, e = c.projectionMatrix.elements, d = new V3((x * 2 - 1 + e[8]) / e[0], (1 - 2 * y + e[9]) / e[5], -1).transformDirection(c.matrixWorld), o = new V3().setFromMatrixPosition(c.matrixWorld), t = (WY - o.y) / d.y; if (!(t > 0) || t > 60) return false; const px = o.x + d.x * t, pz = o.z + d.z * t;
    if (!R.d.wasser.some(w => px > w[0] && px < w[1] && pz > w[2] && pz < w[3])) return false; R.we.tropfen(px, pz, kraft, r * (1 + Math.min(1.2, t * .05))); return true;
  }
}
window.Raum3D = Raum3D;

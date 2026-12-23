// Rechnet die Lichtkarten auf der Grafikkarte: viele weiche Lichtrichtungen (Himmel, Fenster) mit Schattenkarten,
// danach zwei Runden indirektes Licht (nächste Fläche je Richtung per Tiefenschälen). Aufruf über licht.py.
const N = 2048, SCH = 6, RAD = 17.5, MITTE = [-1, 1.5, 0];
const c = document.createElement('canvas'), gl = c.getContext('webgl2', { powerPreference: 'high-performance' });
if (!gl.getExtension('EXT_color_buffer_float') || !gl.getExtension('EXT_float_blend')) throw new Error('Float-Ziele fehlen');
gl.getExtension('OES_texture_float_linear');

const prog = (v, f) => {
  const p = gl.createProgram();
  for (const [a, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const o = gl.createShader(a); gl.shaderSource(o, `#version 300 es\nprecision highp float; precision highp int; precision highp sampler2DArrayShadow; precision highp sampler2DArray;\n${s}`); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); gl.attachShader(p, o); }
  ['ort', 'nrm', 'uv', 'farbe'].forEach((n, i) => gl.bindAttribLocation(p, i, n)); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
  return { p, u: (n) => gl.getUniformLocation(p, n) };
};
const KARTE_VS = `in vec3 ort, nrm; in vec2 uv; uniform vec4 uKachel; uniform vec3 uVer; uniform vec2 uZit; out vec3 vO, vN; void main(){ vO = ort + uVer; vN = nrm; gl_Position = vec4((uv*uKachel.z + uKachel.xy)*2. - 1. + uZit, 0., 1.); }`;
const pTiefe = prog(`in vec3 ort; uniform mat4 uM; uniform vec3 uVer; void main(){ gl_Position = uM*vec4(ort + uVer, 1.); }`, `void main(){}`);
const pDirekt = prog(KARTE_VS, `in vec3 vO, vN; uniform sampler2DArrayShadow uT; uniform mat4 uM[${SCH}]; uniform vec3 uW[${SCH}], uL[${SCH}]; uniform int uZahl; out vec4 aus;
  void main(){ vec3 n = normalize(vN), s = vec3(0.); for (int i = 0; i < ${SCH}; i++) { if (i >= uZahl) break; float k = dot(n, uW[i]); if (k <= 0.) continue; vec3 p = (uM[i]*vec4(vO + n*.013 + uW[i]*.006, 1.)).xyz*.5 + .5;
    float v = any(lessThan(p.xy, vec2(0.))) || any(greaterThan(p.xy, vec2(1.))) ? 1. : texture(uT, vec4(p.xy, float(i), p.z)); s += uL[i]*k*v; } aus = vec4(s, 1.); }`);
const pSchicht = prog(`in vec3 ort; in vec2 uv; in vec4 farbe; uniform mat4 uM; uniform vec3 uVer; out vec2 vU; out vec3 vF; out vec3 vP; void main(){ vU = uv; vF = pow(farbe.rgb, vec3(2.2)); gl_Position = uM*vec4(ort + uVer, 1.); vP = gl_Position.xyz*.5 + .5; }`,
  `in vec2 vU; in vec3 vF, vP; uniform sampler2D uLicht; uniform sampler2DArray uVor; uniform int uLage; out vec4 aus; void main(){ if (uLage > 0) { float z = texelFetch(uVor, ivec3(gl_FragCoord.xy, uLage - 1), 0).a; if (vP.z <= z + .0004) discard; } aus = vec4(vF*(texture(uLicht, vU).rgb/max(texture(uLicht, vU).a, 1e-6)), vP.z); }`);
const pHin = prog(KARTE_VS, `in vec3 vO, vN; uniform sampler2DArray uS; uniform mat4 uM; uniform vec3 uW, uRand; uniform float uK; out vec4 aus;
  void main(){ vec3 n = normalize(vN); float k = dot(n, uW); if (k <= 0.) { aus = vec4(0., 0., 0., 1.); return; } vec3 p = (uM*vec4(vO + n*.013, 1.)).xyz*.5 + .5; vec3 r = vec3(0.);
    if (any(lessThan(p.xy, vec2(0.))) || any(greaterThan(p.xy, vec2(1.)))) r = uW.y < 0. ? uRand : vec3(0.);
    else { float z = -1.; for (int i = 0; i < 4; i++) { vec4 t = texture(uS, vec3(p.xy, float(i))); if (t.a < p.z - .0002 && t.a > z && t.a > 0.) { z = t.a; r = t.rgb; } } }
    aus = vec4(r*k*uK, 1.); }`);

const netz = (d) => {
  const v = gl.createVertexArray(); gl.bindVertexArray(v);
  [[d.ort, 3], [d.nrm, 3], [d.uv, 2], [d.farbe, 4]].forEach(([a, n], i) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, a, gl.STATIC_DRAW); gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, 0, 0); });
  const e = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, e); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, d.tri, gl.STATIC_DRAW); return { v, n: d.tri.length, ver: d.ver || [0, 0, 0] };
};
const male = (m, p) => { gl.uniform3fv(p.u('uVer'), m.ver); gl.bindVertexArray(m.v); gl.drawElements(gl.TRIANGLES, m.n, gl.UNSIGNED_INT, 0); };
const tex = (art, innen, b, h, lagen = 0, filter = gl.LINEAR) => { const t = gl.createTexture(), z = lagen ? gl.TEXTURE_2D_ARRAY : gl.TEXTURE_2D; gl.bindTexture(z, t); if (lagen) gl.texStorage3D(z, 1, innen, b, h, lagen); else gl.texStorage2D(z, 1, innen, b, h); for (const p of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(z, p, filter); for (const p of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(z, p, gl.CLAMP_TO_EDGE); return t; };

// Lichtrichtungen
let same = 7; const zuf = () => { same = (same * 16807) % 2147483647; return same / 2147483647; };
const norm = (a) => { const l = Math.hypot(...a); return a.map((x) => x / l); }, kreuz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const ziel = (az, el) => { const a = az * Math.PI / 180, e = el * Math.PI / 180; return [Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e)]; };
const kugel = (n, unten) => [...Array(n)].map((_, i) => { const y = 1 - (i + .5) / n * (1 - unten), r = Math.sqrt(1 - y * y), p = i * 2.399963; return [Math.cos(p) * r, y, Math.sin(p) * r]; });
function lichter(g) {
  const L = []; const himmel = (y) => { const t = (y + 1) / 2, A = [[.45, [.21, .20, .18]], [.62, [.42, .435, .445]], [1, [.55, .56, .57]]]; if (t <= A[0][0]) return A[0][1]; const i = t < A[1][0] ? 0 : 1, u = (t - A[i][0]) / (A[i + 1][0] - A[i][0]); return A[i][1].map((v, k) => v + (A[i + 1][1][k] - v) * u); };
  const ns = Math.round(720 * g); for (const w of kugel(ns, -.12)) L.push([w, himmel(w[1]).map((v) => v * 2 * Math.PI * 1.12 * 1.3 / ns / Math.PI)]);
  for (const [az, el, gr, e, f, n] of [[118, 33, .40, .72, [1, .955, .88], 260], [124, 38, .13, .56, [1, .94, .84], 110], [-52, 34, .60, .34, [.95, .97, 1], 110]]) {
    const m = Math.round(n * g), d = ziel(az, el), r = norm(kreuz([0, 1, 0], d)), h = kreuz(d, r); for (let i = 0; i < m; i++) { const u = (i + .5) / m - .5, v = ((i * .618034) % 1) - .5; L.push([norm(d.map((x, k) => x + r[k] * u * gr + h[k] * v * gr)), f.map((x) => x * e / m)]); }
  }
  for (let i = L.length - 1; i > 0; i--) { const j = Math.floor(zuf() * (i + 1)); [L[i], L[j]] = [L[j], L[i]]; }
  return L;
}
const blick = (w) => {   // Blick aus Richtung w auf die Szene, mit Zufallsversatz gegen Treppen
  const r = norm(kreuz(Math.abs(w[1]) > .97 ? [1, 0, 0] : [0, 1, 0], w)), h = kreuz(w, r), s = 1 / RAD, T = 1 / 45, j = [(zuf() - .5) * 2 / N, (zuf() - .5) * 2 / N], p = (a) => a[0] * MITTE[0] + a[1] * MITTE[1] + a[2] * MITTE[2];
  return new Float32Array([r[0] * s, h[0] * s, -w[0] * T, 0, r[1] * s, h[1] * s, -w[1] * T, 0, r[2] * s, h[2] * s, -w[2] * T, 0, -p(r) * s + j[0], -p(h) * s + j[1], p(w) * T, 1]);
};

const tT = tex(0, gl.DEPTH_COMPONENT24, N, N, SCH); gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE);
const fT = gl.createFramebuffer(), fK = gl.createFramebuffer(), fS = gl.createFramebuffer();
const NS = 1024, sS = tex(0, gl.RGBA16F, NS, NS, 4, gl.NEAREST), rS = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, rS); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, NS, NS);
const mats = (L) => { const a = new Float32Array(16 * SCH); L.forEach((m, i) => a.set(m, i * 16)); return a; };
const atme = () => new Promise((r) => { gl.flush(); setTimeout(r, 0); });

/* ziel: Netz, das eine Karte bekommt · im: Netze, die Schatten werfen · holt Kacheln zu je K Punkten */
const zittern = (p, g) => gl.uniform2f(p.u('uZit'), (zuf() - .5) * 2.6 / g, (zuf() - .5) * 2.6 / g);   // versetzt je Durchgang: deckt Randpunkte ab und glättet
async function direkt(zielN, im, kacheln, g, bilder) {
  const L = lichter(g); gl.bindFramebuffer(gl.FRAMEBUFFER, fK); for (const b of bilder) { gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, b, 0); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); }
  for (let i = 0; i < L.length; i += SCH) {
    const t = L.slice(i, i + SCH), M = t.map((q) => blick(q[0]));
    gl.bindFramebuffer(gl.FRAMEBUFFER, fT); gl.viewport(0, 0, N, N); gl.enable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.depthMask(true); gl.useProgram(pTiefe.p); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(1.2, 2);
    t.forEach((_, k) => { gl.framebufferTextureLayer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, tT, 0, k); gl.drawBuffers([gl.NONE]); gl.clear(gl.DEPTH_BUFFER_BIT); gl.uniformMatrix4fv(pTiefe.u('uM'), false, M[k]); im.forEach((m) => male(m, pTiefe)); }); gl.disable(gl.POLYGON_OFFSET_FILL);
    gl.bindFramebuffer(gl.FRAMEBUFFER, fK); gl.viewport(0, 0, kacheln[0][3], kacheln[0][3]); gl.disable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.useProgram(pDirekt.p); zittern(pDirekt, kacheln[0][3]); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D_ARRAY, tT);
    gl.uniform1i(pDirekt.u('uZahl'), t.length); gl.uniformMatrix4fv(pDirekt.u('uM'), false, mats(M)); gl.uniform3fv(pDirekt.u('uW'), t.flatMap((q) => q[0])); gl.uniform3fv(pDirekt.u('uL'), t.flatMap((q) => q[1])); kacheln.forEach((k, j) => { gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, bilder[j], 0); gl.uniform4f(pDirekt.u('uKachel'), k[0], k[1], k[2], 0); male(zielN, pDirekt); });
    await atme(); window.stand = i / L.length;
  }
  return Math.ceil(L.length / SCH);
}
async function indirekt(zielN, im, karten, n, bilder, kacheln) {   // karten: Lichtkarte je Netz in im
  gl.bindFramebuffer(gl.FRAMEBUFFER, fK); for (const b of bilder) { gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, b, 0); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); } let nr = 0;
  for (const w of kugel(n, -1)) {
    const M = blick(w); gl.bindFramebuffer(gl.FRAMEBUFFER, fS); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, rS); gl.viewport(0, 0, NS, NS); gl.enable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.enable(gl.CULL_FACE); gl.cullFace(gl.FRONT); gl.useProgram(pSchicht.p);
    gl.uniform1i(pSchicht.u('uLicht'), 0); gl.uniform1i(pSchicht.u('uVor'), 1); gl.uniformMatrix4fv(pSchicht.u('uM'), false, M); gl.clearColor(0, 0, 0, 0);
    for (let l = 0; l < 4; l++) { gl.framebufferTextureLayer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, sS, 0, l); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.uniform1i(pSchicht.u('uLage'), l); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D_ARRAY, l ? sKopie(l - 1) : leer); gl.activeTexture(gl.TEXTURE0); im.forEach((m, i) => { gl.bindTexture(gl.TEXTURE_2D, karten[i]); male(m, pSchicht); }); }
    gl.disable(gl.CULL_FACE); gl.disable(gl.DEPTH_TEST); gl.bindFramebuffer(gl.FRAMEBUFFER, fK); gl.viewport(0, 0, kacheln[0][3], kacheln[0][3]); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.useProgram(pHin.p); zittern(pHin, kacheln[0][3]); gl.bindTexture(gl.TEXTURE_2D_ARRAY, sS);
    gl.uniformMatrix4fv(pHin.u('uM'), false, M); gl.uniform3fv(pHin.u('uW'), w); gl.uniform3f(pHin.u('uRand'), .42, .35, .26); gl.uniform1f(pHin.u('uK'), 4 / n); kacheln.forEach((k, j) => { gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, bilder[j], 0); gl.uniform4f(pHin.u('uKachel'), k[0], k[1], k[2], 0); male(zielN, pHin); }); await atme(); window.stand = nr++ / n;
  }
}
// Vorige Schicht zum Lesen: eigene Kopie, damit nicht aus dem Ziel gelesen wird
const kopie = tex(0, gl.RGBA16F, NS, NS, 4, gl.NEAREST), leer = tex(0, gl.RGBA16F, 1, 1, 1, gl.NEAREST), fQ = gl.createFramebuffer();
function sKopie(l) {
  gl.bindFramebuffer(gl.READ_FRAMEBUFFER, fQ); gl.framebufferTextureLayer(gl.READ_FRAMEBUFFER, gl.COLOR_ATTACHMENT0, sS, 0, l); gl.bindTexture(gl.TEXTURE_2D_ARRAY, kopie); gl.copyTexSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, l, 0, 0, NS, NS); gl.bindFramebuffer(gl.FRAMEBUFFER, fS); return kopie;
}

const lade = async (n) => { const b = await (await fetch(`/roh/${n}.f32`)).arrayBuffer(), k = await (await fetch(`/roh/${n}.json`)).json(), f = (i, z) => new Float32Array(b, i * 4, z); return { ort: f(0, k.n * 3), nrm: f(k.n * 3, k.n * 3), uv: f(k.n * 6, k.n * 2), farbe: f(k.n * 8, k.n * 4), tri: new Uint32Array(b, k.n * 48, k.i) }; };
const hole = (g, h = g) => { const a = new Float32Array(g * h * 4); gl.bindFramebuffer(gl.FRAMEBUFFER, fK); gl.readPixels(0, 0, g, h, gl.RGBA, gl.FLOAT, a); return a; };
const schick = (name, a) => fetch(`/ab/${name}`, { method: 'POST', body: a.buffer });
// Lücken und Ränder schließen (für die Abstrahlung), nur grob
window.rechne = async (karte, g, runden) => {
  const stadt = netz(await lade('stadt')), haus = { ...netz(await lade('haus')) }, platz = netz(await lade('platz')), band = netz(await lade('band')), ver = (await (await fetch('/roh/haus.json')).json()).ver;
  const K = 2048, ganz = [[0, 0, 1, K]], neu = (g) => tex(0, gl.RGBA32F, g, g), weg = (b) => gl.deleteTexture(b), lies = (b, g) => { gl.bindFramebuffer(gl.FRAMEBUFFER, fK); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, b, 0); return hole(g); };
  // Grobe Gesamtkarte: direkt, dann zwei Runden indirekt. Sie ist die Quelle für alles Zurückgeworfene.
  window.schritt = 'grob'; const d = neu(K), r1 = neu(K), q = neu(K); const nd = await direkt(stadt, [stadt], ganz, .4, [d]); summe([[d, nd]], q, K);
  for (const n of [64, 96]) { window.schritt = `grob ${n}`; await indirekt(stadt, [stadt], [q], n, [r1], ganz); summe([[d, nd], [r1, n]], q, K); }
  weg(d); weg(r1);
  const mache = async (name, z, im, gr, gg, ru) => { window.schritt = name; const a = neu(gr), b = neu(gr), k = [[0, 0, 1, gr]]; const n = await direkt(z, im, k, gg, [a]); await schick(`${name}.d.${n}`, lies(a, gr)); await indirekt(z, [stadt], [q], ru, [b], k); await schick(`${name}.i.${ru}`, lies(b, gr)); weg(a); weg(b); };
  await mache('platz_ohne', platz, [stadt], 256, .5, 64); haus.ver = ver; await mache('platz_mit', platz, [stadt, haus], 256, .5, 64); await mache('weglicht', band, [stadt], 2048, .5, 64);
  haus.ver = [ver[0], ver[1] + .3, ver[2]]; await mache('licht_haus', haus, [stadt, haus], 1024, 1, 128);
  const kz = karte / K, kach = []; for (let y = 0; y < kz; y++) for (let x = 0; x < kz; x++) kach.push([-x, -y, kz, K]);
  const B = kach.map(() => neu(K)); window.schritt = 'Stadt direkt'; const n = await direkt(stadt, [stadt], kach, g, B); for (let i = 0; i < B.length; i++) await schick(`stadt${i}.d.${n}`, lies(B[i], K));
  window.schritt = 'Stadt indirekt'; await indirekt(stadt, [stadt], [q], runden, B, kach); for (let i = 0; i < B.length; i++) await schick(`stadt${i}.i.${runden}`, lies(B[i], K));
  return 'ok';
};
// Mittelt Durchgänge: rgb/Gewicht × Anzahl, Summe mehrerer Karten
const pSumme = prog(`void main(){ vec2 p = vec2(gl_VertexID % 2, gl_VertexID / 2)*4. - 1.; gl_Position = vec4(p, 0., 1.); }`, `uniform sampler2D uA; uniform float uN; out vec4 aus; void main(){ vec4 t = texelFetch(uA, ivec2(gl_FragCoord.xy), 0); aus = t.a > 0. ? vec4(t.rgb/t.a*uN, 1.) : vec4(0.); }`);
function summe(quellen, nach, K) {
  gl.bindFramebuffer(gl.FRAMEBUFFER, fK); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, nach, 0); gl.viewport(0, 0, K, K); gl.disable(gl.DEPTH_TEST); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.ONE, gl.ONE, gl.ONE, gl.ZERO);
  gl.useProgram(pSumme.p); gl.bindVertexArray(null); gl.activeTexture(gl.TEXTURE0); for (const [b, n] of quellen) { gl.bindTexture(gl.TEXTURE_2D, b); gl.uniform1f(pSumme.u('uN'), n); gl.drawArrays(gl.TRIANGLES, 0, 3); }
}
window.bereit = true;

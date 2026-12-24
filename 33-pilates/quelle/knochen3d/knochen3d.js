// Zeichnet echte Knochen über ein Kapitelfoto. Reines WebGL 2 ohne Bibliothek, eine Leinwand für alle Szenen.
import { paket, normalen, portion } from './laden.js';
import { ECKEN, TIEFE, KNOCHEN, BODEN, FLAECHE, HOF } from './licht.js';
import * as R from './rechnen.js';
export { R };

const SCHATTEN = 1024, FARBE = { knochen: [.875, .835, .765], knorpel: [.55, .355, .165] };
const LICHT = (() => { const l = Math.hypot(.52, .66, .60); return [-.52 / l, .66 / l, .60 / l]; })();

/* gekacheltes Korn: rgb = Gefälle, a = Wert */
async function korn(n = 48) {
  const luft = portion();
  const wuerfel = (m, s) => { const w = new Float32Array(m * m * m); let z = s; for (let i = 0; i < w.length; i++) { z = Math.imul(z ^ (z >>> 15), 2246822519) + 3266489917 | 0; w[i] = ((z ^ (z >>> 13)) >>> 0) / 4294967295; } return w; };
  const wert = new Float32Array(n * n * n), f = (t) => t * t * (3 - 2 * t);
  for (const [m, st, s] of [[6, .5, 7], [12, .32, 91], [24, .18, 33]]) {
    const w = wuerfel(m, s), z = m / n, i0 = [], i1 = [], k = [];
    for (let i = 0; i < n; i++) { const u = i * z, a = Math.floor(u); i0[i] = a; i1[i] = (a + 1) % m; k[i] = f(u - a); }
    for (let c = 0, q = 0; c < n; c++, await luft()) for (let b = 0; b < n; b++) {
      const A = (i0[c] * m + i0[b]) * m, B = (i0[c] * m + i1[b]) * m, C = (i1[c] * m + i0[b]) * m, D = (i1[c] * m + i1[b]) * m, kb = k[b], kc = k[c];
      for (let a = 0; a < n; a++, q++) { const x = i0[a], y = i1[a], t = k[a], g = (o) => w[o + x] + (w[o + y] - w[o + x]) * t, u = g(A) + (g(B) - g(A)) * kb, v = g(C) + (g(D) - g(C)) * kb; wert[q] += (u + (v - u) * kc) * st; }
    }
  }
  const d = new Uint8Array(n * n * n * 4), h = (a, b, c) => wert[(((c + n) % n) * n + (b + n) % n) * n + (a + n) % n];
  for (let c = 0, q = 0; c < n; c++, await luft()) for (let b = 0; b < n; b++) for (let a = 0; a < n; a++, q += 4) {
    d[q] = 128 + (h(a + 1, b, c) - h(a - 1, b, c)) * 420; d[q + 1] = 128 + (h(a, b + 1, c) - h(a, b - 1, c)) * 420; d[q + 2] = 128 + (h(a, b, c + 1) - h(a, b, c - 1)) * 420; d[q + 3] = h(a, b, c) * 255;
  }
  return { n, d };
}

export async function buehne() {
  const bild = document.createElement('canvas'); bild.className = 'innen__knochen'; bild.setAttribute('aria-hidden', 'true');
  const gl = bild.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: true, stencil: false, powerPreference: 'high-performance' });
  if (!gl) throw new Error('kein WebGL 2');
  const pakete = [], K = await korn(); let P, tex, tiefe, puffer, neu = null, weg = false;

  function programm(v, f) {
    const p = gl.createProgram(), s = [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]].map(([art, q]) => { const x = gl.createShader(art); gl.shaderSource(x, q); gl.compileShader(x); gl.attachShader(p, x); return x; });
    gl.linkProgram(p); return { p, s };
  }
  function fertig({ p, s }) {
    if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) throw new Error(gl.getProgramInfoLog(p) || s.map((x) => gl.getShaderInfoLog(x)).join());
    const u = {}; for (let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS) || 0; i < n; i++) { const a = gl.getActiveUniform(p, i).name; u[a.replace('[0]', '')] = gl.getUniformLocation(p, a); }
    return { p, u };
  }
  const programme = () => ({ knochen: programm(ECKEN, KNOCHEN), tiefe: programm(ECKEN, TIEFE), boden: programm(ECKEN, BODEN), hof: programm(FLAECHE, HOF) });
  function grund(roh = programme()) {
    P = {}; for (const n in roh) P[n] = fertig(roh[n]);
    tex = gl.createTexture(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_3D, tex); gl.texImage3D(gl.TEXTURE_3D, 0, gl.RGBA8, K.n, K.n, K.n, 0, gl.RGBA, gl.UNSIGNED_BYTE, K.d); gl.generateMipmap(gl.TEXTURE_3D);
    gl.texParameteri(gl.TEXTURE_3D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    tiefe = gl.createTexture(); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, tiefe); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, SCHATTEN, SCHATTEN);
    for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE], [gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL]]) gl.texParameteri(gl.TEXTURE_2D, a, b);
    puffer = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, puffer); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, tiefe, 0); gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    pakete.forEach(hoch);
  }
  function gitter(t) {
    t.vao = gl.createVertexArray(); gl.bindVertexArray(t.vao);
    const rein = (ort, d, n, typ, nrm, schritt = 0) => { gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW); gl.enableVertexAttribArray(ort); gl.vertexAttribPointer(ort, n, typ, nrm, schritt, 0); };
    rein(0, t.p, 3, gl.FLOAT, false); rein(1, t.nor, 3, gl.SHORT, true, 8); rein(2, t.mehr, 2, t.mehr instanceof Float32Array ? gl.FLOAT : gl.UNSIGNED_BYTE, true);
    if (t.p2) { rein(3, t.p2, 3, gl.FLOAT, false); rein(4, t.nor2, 3, gl.SHORT, true, 8); }
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, t.idx, gl.STATIC_DRAW); gl.bindVertexArray(null);
    t.zahl = t.idx.length; t.typ = t.idx instanceof Uint32Array ? gl.UNSIGNED_INT : gl.UNSIGNED_SHORT;
  }
  const hoch = (k) => { Object.values(k.teile).forEach(gitter); if (k.schale) gitter(k.schale); };

  function schale({ ring: N, tiefe: T, hoch: a, tief: b }) { // Beckenboden: Polarnetz mit zwei Stellungen
    const idx = []; for (let j = 0; j < N; j++) { const q = (j + 1) % N; idx.push(0, 1 + q, 1 + j); for (let i = 1; i < T; i++) { const o = 1 + (i - 1) * N, u = o + N; idx.push(o + j, o + q, u + j, o + q, u + q, u + j); } }
    const p = new Float32Array(b), p2 = new Float32Array(a), I = new Uint16Array(idx), mehr = new Float32Array(p.length / 3 * 2); for (let i = 1; i <= T; i++) for (let j = 0; j < N; j++) { const o = 1 + (i - 1) * N + j; mehr[o * 2] = i / T; mehr[o * 2 + 1] = j / N; }
    return { p, nor: normalen(p, I), p2, nor2: normalen(p2, I), mehr, idx: I };
  }
  async function holen(url) {
    const k = await paket(url), teile = {}; for (const t of k.teile) teile[t.name] = t; k.teile = teile;
    if (k.boden) k.schale = schale(k.boden);
    pakete.push(k); if (!gl.isContextLost()) hoch(k); return k;
  }

  // Shader im Hintergrund übersetzen lassen, wo der Browser das kann
  const roh = programme(), par = gl.getExtension('KHR_parallel_shader_compile');
  if (par) for (let i = 0; i < 200 && Object.values(roh).some((x) => !gl.getProgramParameter(x.p, par.COMPLETION_STATUS_KHR)); i++) await new Promise((ok) => setTimeout(ok, 16));
  grund(roh);
  bild.addEventListener('webglcontextlost', (e) => { e.preventDefault(); weg = true; });
  bild.addEventListener('webglcontextrestored', () => { weg = false; grund(); neu && neu(); });

  function groesse(b, h, dichte) { const w = Math.max(1, Math.round(b * dichte)), y = Math.max(1, Math.round(h * dichte)); if (bild.width !== w || bild.height !== y) { bild.width = w; bild.height = y; } }

  /* s: { paket, b, h, dichte, ort: [x, y] Bildschirmpunkt der Modellmitte, zoom: Pixel je mm, tiefe: Kameraabstand mm, blick: Quaternion, mitte: [x, y, z], radius,
         teile: { name: { lage, da, achse, ton, al, fleck } }, boden: { lage, da, heben }, hof: [x, y, rx, ry, winkel, stärke], rand: [von, bis, 'x' | 'y'], grund: [r, g, b] } */
  function zeichne(s) {
    if (weg) return;
    groesse(s.b, s.h, s.dichte);
    const W = bild.width, H = bild.height, D = s.tiefe, n = Math.max(40, D - 700), f = D + 900, a = (f + n) / (f - n), b = -2 * f * n / (f - n), zx = 2 * s.zoom / s.b, zy = 2 * s.zoom / s.h, ox = 2 * s.ort[0] / s.b - 1, oy = 1 - 2 * s.ort[1] / s.h;
    // Betrachter in (0, 0, D), Bildebene durch die Modellmitte
    const sicht = [zx, 0, 0, 0, 0, zy, 0, 0, -ox / D, -oy / D, -a / D, -1 / D, ox, oy, a + b / D, 1];
    const welt = R.nach({ q: s.blick, t: [0, 0, 0] }, { q: [0, 0, 0, 1], t: s.mitte.map((v) => -v) });
    const [lx, ly, lz] = LICHT, hl = Math.hypot(lx, lz), r = s.radius, e = [lz / hl, 0, -lx / hl], g = [ly * e[2] - lz * e[1], lz * e[0] - lx * e[2], lx * e[1] - ly * e[0]];
    const licht = [e[0] / r, g[0] / r, -lx / (r * 1.6), 0, e[1] / r, g[1] / r, -ly / (r * 1.6), 0, e[2] / r, g[2] / r, -lz / (r * 1.6), 0, 0, 0, 0, 1];
    const liste = Object.entries(s.teile).map(([name, z]) => ({ t: s.paket.teile[name], z, m: R.matrix(R.nach(welt, z.lage || R.FEST)) })).filter((x) => x.z.da > 0 && x.z.al !== 0);
    const achse = ({ t, z }) => { const v = z.achse || [0, -1, 0]; let lo = 1e9, hi = -1e9; for (let i = 0; i < 8; i++) { const d = v[0] * (i & 1 ? t.min[0] : t.max[0]) + v[1] * (i & 2 ? t.min[1] : t.max[1]) + v[2] * (i & 4 ? t.min[2] : t.max[2]); if (d < lo) lo = d; if (d > hi) hi = d; } const l = hi - lo; return [v[0] / l, v[1] / l, v[2] / l, -lo / l]; };
    liste.forEach((x) => { x.a = x.t.achsen === x.z.achse && x.t.achsenwert || (x.t.achsen = x.z.achse, x.t.achsenwert = achse(x)); });
    const mal = (t) => { gl.bindVertexArray(t.vao); gl.drawElements(gl.TRIANGLES, t.zahl, t.typ, 0); };
    gl.enable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.depthMask(true); gl.disable(gl.CULL_FACE);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_3D, tex);

    // 1 · Schattenkarte
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, null);
    gl.bindFramebuffer(gl.FRAMEBUFFER, puffer); gl.viewport(0, 0, SCHATTEN, SCHATTEN); gl.clear(gl.DEPTH_BUFFER_BIT); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(1.5, 2);
    let p = P.tiefe; gl.useProgram(p.p); gl.uniform1i(p.u.uKorn, 0); gl.uniformMatrix4fv(p.u.uBild, false, licht); gl.uniform1f(p.u.uHeben, 0);
    for (const x of liste) if ((x.z.al ?? 1) > .5) { gl.uniformMatrix4fv(p.u.uLage, false, x.m); gl.uniform4fv(p.u.uAchse, x.a); gl.uniform1f(p.u.uDa, x.z.da); mal(x.t); }
    gl.disable(gl.POLYGON_OFFSET_FILL); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.bindTexture(gl.TEXTURE_2D, tiefe);

    // 2 · Bild
    gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    const [v0, v1, richtung, kraft] = s.rand, d = s.dichte, rand = richtung === 'y' ? [0, 1 / ((v0 - v1) * d), -(s.h - v0) * d / ((v0 - v1) * d), 1 - kraft] : [1 / ((v1 - v0) * d), 0, -v0 / (v1 - v0), 1 - kraft];
    if (s.hof && s.hof[5] > .003) { p = P.hof; gl.useProgram(p.p); gl.disable(gl.DEPTH_TEST); gl.uniform4f(p.u.uHof, s.hof[0] * d, (s.h - s.hof[1]) * d, s.hof[2] * d, s.hof[3] * d); gl.uniform1f(p.u.uWinkel, s.hof[4]); gl.uniform1f(p.u.uAl, s.hof[5]); gl.uniform4fv(p.u.uRand, rand); gl.bindVertexArray(null); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.enable(gl.DEPTH_TEST); }
    p = P.knochen; gl.useProgram(p.p); gl.uniform1i(p.u.uKorn, 0); gl.uniform1i(p.u.uSchatten, 1); gl.uniformMatrix4fv(p.u.uBild, false, sicht); gl.uniformMatrix4fv(p.u.uLicht, false, licht); gl.uniform1f(p.u.uHeben, 0);
    gl.uniform3f(p.u.uAuge, 0, 0, D); gl.uniform3fv(p.u.uGrund, s.grund); gl.uniform4fv(p.u.uRand, rand); gl.uniform1f(p.u.uDicht, 5.5 / (2 * r));
    for (const x of liste) {
      const z = x.z, al = z.al ?? 1, knorpel = x.t.stoff === 'knorpel', fa = new Float32Array(8), fb = new Float32Array(8); (z.fleck || []).forEach((k, i) => { fa.set([...k.a, k.r], i * 4); fb.set([...(k.b || k.a), k.k], i * 4); });
      gl.uniformMatrix4fv(p.u.uLage, false, x.m); gl.uniform4fv(p.u.uAchse, x.a); gl.uniform1f(p.u.uDa, z.da); gl.uniform1f(p.u.uTon, z.ton || 0); gl.uniform1f(p.u.uAl, al); gl.uniform2fv(p.u.uAus, z.aus || [-2, -1]); gl.uniform3fv(p.u.uFarbe, FARBE[x.t.stoff]);
      gl.uniform1f(p.u.uGlanz, knorpel ? .8 : 1); gl.uniform1f(p.u.uStaerke, knorpel ? .3 : s.relief ?? 1); gl.uniform4fv(p.u.uFleckA, fa); gl.uniform4fv(p.u.uFleckB, fb);
      if (al < 1) { gl.colorMask(false, false, false, false); mal(x.t); gl.colorMask(true, true, true, true); gl.depthFunc(gl.EQUAL); }
      mal(x.t); gl.depthFunc(gl.LESS);
    }
    if (s.boden && s.boden.da > 0) {
      p = P.boden; gl.useProgram(p.p); gl.uniform1i(p.u.uKorn, 0); gl.uniformMatrix4fv(p.u.uBild, false, sicht); gl.uniformMatrix4fv(p.u.uLicht, false, licht); gl.uniformMatrix4fv(p.u.uLage, false, R.matrix(R.nach(welt, s.boden.lage))); gl.uniform3f(p.u.uAuge, 0, 0, D); gl.uniform4fv(p.u.uRand, rand); gl.uniform1f(p.u.uDa, s.boden.da); gl.uniform1f(p.u.uHeben, s.boden.heben);
      mal(s.paket.schale);
    }
    gl.bindVertexArray(null);
  }
  /* Modellpunkt → Bildschirmpunkt, gleiche Rechnung wie im Shader; dritter Wert: Tiefe zum Betrachter hin */
  function punkt(s, lage, p) { const w = R.drehe(s.blick, R.lege(lage, p).map((v, i) => v - s.mitte[i])), k = s.tiefe / (s.tiefe - w[2]); return [s.ort[0] + w[0] * s.zoom * k, s.ort[1] - w[1] * s.zoom * k, w[2]]; }
  return { bild, holen, zeichne, punkt, ruhe: () => groesse(1, 1, 1), beiNeu: (f) => { neu = f; }, gl };
}

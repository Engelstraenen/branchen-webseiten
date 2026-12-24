// Berge, Felsen und Nadelbäume
import { bergStoff } from './grund.js';
import { BufferAttribute, BufferGeometry, CanvasTexture, Color, DoubleSide, Group, HalfFloatType, LinearFilter, LinearMipmapLinearFilter, Matrix4, Mesh, NearestFilter, OrthographicCamera, Scene, ShaderMaterial, SRGBColorSpace, UnsignedByteType, Vector2, Vector3, WebGLRenderTarget } from 'three';
import { klemme, mix, stufe, zufall } from './satz.js';

const PI = Math.PI;
/* ---------- Höhenrauschen ---------- */
const wuerfel = (x, y) => { let h = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
export function rausch(x, y) { const i = Math.floor(x), j = Math.floor(y); let f = x - i, g = y - j; f = f * f * f * (f * (f * 6 - 15) + 10); g = g * g * g * (g * (g * 6 - 15) + 10); return mix(mix(wuerfel(i, j), wuerfel(i + 1, j), f), mix(wuerfel(i, j + 1), wuerfel(i + 1, j + 1), f), g); }
export function grat(x, y, n = 6) { let s = 0, a = 0.5, v = 1; for (let i = 0; i < n; i++) { let r = 1 - Math.abs(rausch(x, y) * 2 - 1); r *= r; s += r * a * v; v = klemme(r * 1.6); const u = x * 1.62 + y * 1.18 + 3.1; y = y * 1.62 - x * 1.18 + 7.7; x = u; a *= 0.5; } return s; }
export function hugel(x, y, n = 5) { let s = 0, a = 0.5; for (let i = 0; i < n; i++) { s += a * rausch(x, y); const u = x * 1.6 + y * 1.2 + 3.1; y = y * 1.6 - x * 1.2 + 7.7; x = u; a *= 0.5; } return s; }
// Netz aus Höhenfunktion über einem Gitter P(i, j) -> [x, z]; Höhe H(x, z)
export function gelaendeNetz(n, k, P, H) {
  const p = new Float32Array((n + 1) * (k + 1) * 3), ix = []; let o = 0; for (let i = 0; i <= n; i++) for (let j = 0; j <= k; j++) { const [x, z] = P(i, j); p[o++] = x; p[o++] = H(x, z); p[o++] = z; }
  for (let i = 0; i < n; i++) for (let j = 0; j < k; j++) { const a = i * (k + 1) + j, b = a + k + 1; ix.push(a, a + 1, b, b, a + 1, b + 1); }
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals(); if (g.attributes.normal.getY(0) < 0) { for (let i = 0; i < ix.length; i += 3) [ix[i], ix[i + 1]] = [ix[i + 1], ix[i]]; g.setIndex(ix); g.computeVertexNormals(); } return g;
}
// Ferne Bergkette rings um den Betrachter (Kapitel 1): zwei gestaffelte Hänge mit Tal in Blickrichtung −z
export function bergkette(B, { nah = 700, fern = 2600, hoehe = 500, saat = 1 } = {}) {
  const H = (x, z) => { const r = Math.hypot(x, z), w = Math.atan2(x, -z), tal = stufe(0.03, 0.34, Math.abs(w + 0.02)), u = klemme((r - nah) / (fern - nah)); return -6 + hoehe * stufe(0, 0.5, u) * (0.25 + 0.95 * grat(x * 0.0011 + saat * 7, z * 0.0011 + 3)) * mix(0.42, 1, tal) * (0.6 + 0.6 * u); };
  const mat = bergStoff(B, { mass: 0.006, fern: true }), g = gelaendeNetz(B.klein ? 110 : 170, B.klein ? 40 : 64, (i, j) => { const w = mix(-1.35, 1.35, i / (B.klein ? 110 : 170)), r = mix(nah, fern, (j / (B.klein ? 40 : 64)) ** 1.2); return [Math.sin(w) * r, -Math.cos(w) * r]; }, H); return B.netz(g, mat, { wirft: false, faengt: false, immer: true });
}

/* ---------- Nadelbäume ---------- */
// Fichtenzweig von oben: Achse nach rechts, Seitentriebe mit Nadeln
function zweigBild() {
  const c = document.createElement('canvas'); c.width = 512; c.height = 256; const k = c.getContext('2d'), r = zufall(8); k.lineCap = 'round'; k.clearRect(0, 0, 512, 256);
  const trieb = (x, y, w, l, dick) => { const n = Math.round(l / 2.6), dx = Math.cos(w), dy = Math.sin(w); k.strokeStyle = '#4a3a28'; k.lineWidth = dick; k.beginPath(); k.moveTo(x, y); k.lineTo(x + dx * l, y + dy * l); k.stroke();
    for (let i = 0; i < n; i++) { const t = i / n, px = x + dx * l * t, py = y + dy * l * t, nl = (13 + 6 * r()) * (1 - 0.45 * t); for (const s of [-1, 1]) { const a = w + s * (0.75 + 0.35 * r()), h = 0.5 + 0.5 * r() + 0.25 * t; k.strokeStyle = `rgb(${50 + 62 * h | 0},${66 + 68 * h | 0},${40 + 36 * h | 0})`; k.lineWidth = 2.3; k.beginPath(); k.moveTo(px, py); k.lineTo(px + Math.cos(a) * nl, py + Math.sin(a) * nl); k.stroke(); } } };
  for (let i = 0; i < 15; i++) { const t = 0.05 + i / 15 * 0.9, l = 116 * (1 - t) ** 0.62 * Math.min(1, 0.45 + t * 3); for (const s of [-1, 1]) trieb(8 + t * 470, 128, s * (0.98 - 0.25 * t) + (r() - 0.5) * 0.12, l * (0.85 + 0.3 * r()), 3); } trieb(4, 128, 0, 490, 5);
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 8; return t;
}
// Baum mit Höhe 1; Lagen aus hängenden Zweigen
function fichteGeo(saat, schlank = 1, lagen = 25) {
  const r = zufall(saat), p = [], n = [], u = [], f = [], st = [], T = (a, b, c, ua, ub, uc, na, nb, nc, ha, hb, hc) => { p.push(...a, ...b, ...c); u.push(...ua, ...ub, ...uc); n.push(...na, ...nb, ...nc); for (const h of [ha, hb, hc]) f.push(h, h, h); st.push(0.92, 0, 0, 0.5, 0.92, 0, 0, 0.5, 0.92, 0, 0, 0.5); };
  const nor = (x, y, z) => { const l = Math.hypot(x, y, z) || 1; return [x / l, y / l, z / l]; };
  for (let i = 0; i < lagen; i++) {
    const t = i / (lagen - 1), y = mix(0.07, 0.975, t ** 0.92), laenge = (0.185 * (1 - t) ** 0.8 + 0.016) * schlank * (0.82 + 0.36 * r()), menge = t > 0.85 ? 4 : 6 + (r() * 2 | 0), dreh = r() * 6.28;
    for (let q = 0; q < menge; q++) {
      const a = dreh + q / menge * 6.283 + (r() - 0.5) * 0.5, L = laenge * (0.72 + 0.5 * r()), b = L * 0.44, ca = Math.cos(a), sa = Math.sin(a), nick = mix(-0.42, 0.55, t ** 1.4) + (r() - 0.5) * 0.22, dy1 = Math.sin(nick) * L * 0.5, dy2 = dy1 + Math.sin(nick - 0.42) * L * 0.5, w1 = L * 0.52, w2 = L * 0.97, P = (d, s, h) => [ca * d - sa * s, y + h, sa * d + ca * s];
      const A = P(0, -b * 0.55, 0.0), B = P(0, b * 0.55, 0.0), C = P(w1, -b, dy1 - b * 0.16), D = P(w1, b, dy1 - b * 0.16), E = P(w2, -b * 0.75, dy2 - b * 0.1), F = P(w2, b * 0.75, dy2 - b * 0.1), N0 = nor(ca * 0.25, 1, sa * 0.25), N1 = nor(ca * 0.7, 0.8, sa * 0.7), N2 = nor(ca, 0.55, sa), h0 = 0.34, h1 = 0.78, h2 = 1.12;
      T(A, C, B, [0, 0.05], [0.52, 0], [0, 0.95], N0, N1, N0, h0, h1, h0); T(B, C, D, [0, 0.95], [0.52, 0], [0.52, 1], N0, N1, N1, h0, h1, h1); T(C, E, D, [0.52, 0], [1, 0.05], [0.52, 1], N1, N2, N1, h1, h2, h1); T(D, E, F, [0.52, 1], [1, 0.05], [1, 0.95], N1, N2, N2, h1, h2, h2);
    }
  }
  for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283, b = (i + 1) / 6 * 6.283, R = 0.0115, P = (w, y, k) => [Math.cos(w) * R * k, y, Math.sin(w) * R * k], N = (w) => [Math.cos(w), 0, Math.sin(w)], U = [0.02, 0.5]; T(P(a, -0.03, 1.4), P(a, 0.95, 0.15), P(b, -0.03, 1.4), U, U, U, N(a), N(a), N(b), 0.6, 0.6, 0.6); T(P(b, -0.03, 1.4), P(a, 0.95, 0.15), P(b, 0.95, 0.15), U, U, U, N(b), N(a), N(b), 0.6, 0.6, 0.6); }
  const g = new BufferGeometry(); for (const [name, d, z] of [['position', p, 3], ['normal', n, 3], ['color', f, 3], ['stoff', st, 4], ['uv', u, 2]]) g.setAttribute(name, new BufferAttribute(new Float32Array(d), z)); return g;
}
let wald = null;
function waldTeile(B) {
  if (wald) return wald; const zweig = zweigBild(), geos = [fichteGeo(3), fichteGeo(11, 0.78, 27), fichteGeo(29, 1.18, 22)], gl = B.gl;
  const farbe = 'diffuseColor.rgb*=mix(vec3(.15,.165,.21),vec3(.33,.295,.31),vExemplar)*(.80+.5*texture2D(uBoden,vWelt.xz*.013).a);', normale = 'normal=normalize(vNormal);';
  const nah = B.stoff({ tor: false, map: zweig, alphaTest: 0.42, side: DoubleSide, detail: false, farbe, normale, ende: 'reflectedLight.indirectSpecular*=.3; reflectedLight.directSpecular*=.3; { float durch=pow(max(dot(-normalize(vViewPosition),normalize((viewMatrix*vec4(uSonne,0.)).xyz)),0.),3.); reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.,.82,.5)*durch*.5; }' });
  // Fernbild: jeder Baum einmal von der Seite gemalt, drei Felder nebeneinander
  const W = 256, H = 640, ziel = new WebGLRenderTarget(W * 3, H, { type: UnsignedByteType, generateMipmaps: true, minFilter: LinearMipmapLinearFilter, magFilter: LinearFilter, anisotropy: 4 }), sz = new Scene(), kam = new OrthographicCamera(-0.21, 0.21, 1.02, -0.03, -1, 1);
  const mm = new ShaderMaterial({ side: DoubleSide, uniforms: { t: { value: zweig } }, vertexShader: 'attribute vec3 color; varying vec2 u; varying vec3 c; void main(){ u=uv; c=color; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'uniform sampler2D t; varying vec2 u; varying vec3 c; void main(){ vec4 a=texture2D(t,u); if(a.a<.4) discard; gl_FragColor=vec4(a.rgb*c,1.); }' });
  const malen = () => { const f = new Color(); gl.getClearColor(f); const a = gl.getClearAlpha(); gl.setClearColor('#0c100a', 0); gl.setRenderTarget(ziel); gl.clear(); gl.setClearColor('#0c100a', 0); geos.forEach((g, i) => { const o = new Mesh(g, mm); o.scale.set(1, 1, 1); sz.add(o); ziel.viewport.set(i * W, 0, W, H); gl.setRenderTarget(ziel); gl.autoClear = false; gl.render(sz, kam); sz.remove(o); }); gl.autoClear = true; ziel.viewport.set(0, 0, W * 3, H); gl.setRenderTarget(null); gl.setClearColor(f, a); }; B.auftrag(mm, malen);
  const fernGeo = geos.map((_, i) => { const p = [], n = [], u = [], f = [], st = [], ix = []; for (let q = 0; q < 3; q++) { const a = q / 3 * PI + 0.3, c = Math.cos(a), s = Math.sin(a), o = p.length / 3; for (const [x, y] of [[-1, 0], [0, 0], [1, 0], [-1, 1], [0, 1], [1, 1]]) { p.push(c * x * 0.21, mix(-0.03, 1.02, y), s * x * 0.21); const v = new Vector3(c * x * 0.9 - s * 0.35, 0.55, s * x * 0.9 + c * 0.35).normalize(); n.push(v.x, v.y, v.z); u.push((i + (x + 1) / 2) / 3, y); f.push(1, 1, 1); st.push(0.92, 0, 0, 0.5); } ix.push(o, o + 1, o + 3, o + 3, o + 1, o + 4, o + 1, o + 2, o + 4, o + 4, o + 2, o + 5); } const g = new BufferGeometry(); for (const [name, d, z] of [['position', p, 3], ['normal', n, 3], ['color', f, 3], ['stoff', st, 4], ['uv', u, 2]]) g.setAttribute(name, new BufferAttribute(new Float32Array(d), z)); g.setIndex(ix); return g; });
  const fern = B.stoff({ tor: false, map: ziel.texture, alphaTest: 0.36, side: DoubleSide, detail: false, farbe, normale, ende: 'reflectedLight.indirectSpecular*=.2; reflectedLight.directSpecular*=0.;' });
  return (wald = { geos, fernGeo, nah, fern });
}
// baeume: [[x, y, z, höhe, gier, nah?], ...]
export function baeume(B, liste, { schatten = true } = {}) {
  const w = waldTeile(B), g = new Group(); for (const nah of [true, false]) for (let a = 0; a < 3; a++) { const l = liste.filter((b, i) => !!b[5] === nah && i % 3 === a); if (!l.length) continue; g.add(B.schar(nah ? w.geos[a] : w.fernGeo[a], l.map((b) => [b[0], b[1], b[2], b[4], (b[0] * 7 % 1) * 0.05, 0, b[3]]), nah ? w.nah : w.fern, { wirft: schatten, faengt: nah })); } return g;
}
// Felsblock mit Schichten, rund 1 m
export function felsGeo(saat) { const n = 26, k = 18, g = gelaendeNetz(1, 1, (i, j) => [i, j], () => 0); g.dispose(); const p = [], ix = [], H = (x, y, z) => 1 + 0.55 * (grat(x * 0.9 + saat, z * 0.9 + y * 1.3, 4) - 0.45) + 0.25 * (rausch(x * 3 + saat, y * 3 + z * 2) - 0.5); for (let i = 0; i <= n; i++) for (let j = 0; j <= k; j++) { const a = i / n * 2 * PI, b = j / k * PI, x = Math.sin(b) * Math.cos(a), y = Math.cos(b), z = Math.sin(b) * Math.sin(a), q = (v) => Math.round(v * 3.2) / 3.2 * 0.35 + v * 0.65, h = H(q(x) * 1.2, q(y) * 1.2, q(z) * 1.2); p.push(x * h, y * h * 0.8, z * h); } for (let i = 0; i < n; i++) for (let j = 0; j < k; j++) { const a = i * (k + 1) + j, b = a + k + 1; ix.push(a, b, a + 1, b, b + 1, a + 1); } const o = new BufferGeometry(); o.setAttribute('position', new BufferAttribute(new Float32Array(p), 3)); o.setIndex(ix); o.computeVertexNormals(); const nn = o.attributes.normal; for (let j = 0; j <= k; j++) { const a = j, b = n * (k + 1) + j, v = new Vector3(nn.getX(a) + nn.getX(b), nn.getY(a) + nn.getY(b), nn.getZ(a) + nn.getZ(b)).normalize(); nn.setXYZ(a, v.x, v.y, v.z); nn.setXYZ(b, v.x, v.y, v.z); } return o; }

/* ---------- Wasser ---------- */
// Offenes Wasser: Wellenbild in drei Maßen, Himmel gespiegelt, Sonnenbahn. tief = Farbe von unten
export const wasserStoff = (B, { tief = '#1c3436', rau = 1, ruhig = false } = {}) => { const c = new Color(tief); return B.stoff({ tor: false, ecken: false, karte: false, detail: false, color: '#000000', farbe: 'rauhB=1.;', schluss: `
  { float d=length(cameraPosition-vWelt); vec2 p=vWelt.xz; float t=uZeit; vec2 p2=mat2(.8,.6,-.6,.8)*p; vec3 a=texture2D(uWasser,p2*.043+t*vec2(.010,.007)).xyz, b=texture2D(uWasser,p.yx*vec2(.11,-.11)+t*vec2(-.017,.012)).xyz, e=texture2D(uWasser,p2.yx*.017+t*vec2(.004,-.003)).xyz, f=texture2D(uWasser,p*.37+t*vec2(.03,.05)).xyz; vec2 g=(${ruhig ? 'a.xy*.045+b.xy*.050+e.xy*.02+f.xy*.045+texture2D(uWasser,p2*.21+t*vec2(-.02,.03)).xy*.07' : 'a.xy*.055+b.xy*.045+e.xy*.05+f.xy*.028*smoothstep(60.,10.,d)'})*${rau.toFixed(2)}/(1.+d*${ruhig ? '.035' : '.004'});
    vec3 N=normalize(vec3(-g.x,1.,-g.y)), V=normalize(cameraPosition-vWelt), R=reflect(-V,N); R.y=abs(R.y); float F=.02+.98*pow(1.-max(dot(N,V),0.),5.); vec3 him=himmel(normalize(vec3(R.x,R.y*.8+.08,R.z))); vec3 u=vec3(${c.r.toFixed(4)},${c.g.toFixed(4)},${c.b.toFixed(4)})*(1.+${ruhig ? '.25' : '.8'}*smoothstep(.45,.75,e.z+.2*a.z)); float s=max(dot(R,uSonne),0.); vec3 col=mix(u,him,${ruhig ? 'min(1.,F*1.5)' : 'F'})+uGlut*(1.1*pow(s,40.)+2.2*pow(s,400.))*${ruhig ? '.35' : '1.'}; float sch=smoothstep(.66,.8,a.z*.5+b.z*.3+texture2D(uSchaum,p*.05+t*.003).r*.35); gl_FragColor=vec4(mix(col,vec3(.55,.54,.52),sch*${ruhig ? '.05' : '.18'}),1.); }` }); };

/* ---------- Gras ---------- */
export function grasBueschel(B, stellen) { // stellen: [x, y, z, gier, 0, 0, höhe]
  const c = document.createElement('canvas'); c.width = 256; c.height = 128; const k = c.getContext('2d'), r = zufall(14); for (let i = 0; i < 150; i++) { const x = 14 + 228 * r(), h = 40 + 84 * r(), b = (r() - 0.5) * 44, t = r(); k.strokeStyle = `rgb(${96 + 70 * t | 0},${100 + 52 * t | 0},${56 + 34 * t | 0})`; k.lineWidth = 1.6 + 1.6 * r(); k.beginPath(); k.moveTo(x, 130); k.quadraticCurveTo(x + b * 0.2, 128 - h * 0.6, x + b, 128 - h); k.stroke(); }
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 4; const p = [], n = [], u = [], f = [], st = [], ix = []; for (let q = 0; q < 3; q++) { const a = q / 3 * PI, x = Math.cos(a) * 0.7, z = Math.sin(a) * 0.7, o = q * 4; p.push(-x, 0, -z, x, 0, z, x, 0.7, z, -x, 0.7, -z); for (let i = 0; i < 4; i++) { n.push(0, 1, 0); st.push(0.95, 0, 0, 0.5); const h = i > 1 ? 1 : 0.45; f.push(h, h, h); } u.push(0, 0, 1, 0, 1, 1, 0, 1); ix.push(o, o + 1, o + 2, o, o + 2, o + 3); }
  const g = new BufferGeometry(); for (const [name, d, z] of [['position', p, 3], ['normal', n, 3], ['color', f, 3], ['stoff', st, 4], ['uv', u, 2]]) g.setAttribute(name, new BufferAttribute(new Float32Array(d), z)); g.setIndex(ix);
  return B.schar(g, stellen, B.stoff({ tor: false, map: t, alphaTest: 0.4, side: DoubleSide, detail: false, farbe: 'diffuseColor.rgb*=.62+.5*vExemplar;', normale: 'normal=normalize(vNormal);', ende: 'reflectedLight.indirectSpecular*=.2; reflectedLight.directSpecular*=0.;' }), { wirft: false });
}

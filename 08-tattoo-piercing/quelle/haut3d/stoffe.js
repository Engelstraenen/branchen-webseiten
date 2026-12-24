// Oberflaechen des Hautblocks, einmalig auf der Grafikkarte gerechnet und dann als Textur benutzt. Keine Bilddateien.
import { WebGLRenderTarget, ShaderMaterial, HalfFloatType, UnsignedByteType, SRGBColorSpace, NoColorSpace, LinearFilter, NearestFilter, LinearMipmapLinearFilter, MirroredRepeatWrapping, ClampToEdgeWrapping, GLSL3, NoBlending, Vector2 } from 'three';

const kopf = `precision highp float; precision highp int; in vec2 vUv;
float h1(vec3 p){ p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
vec3 h3(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.xxy + p.yxx) * p.zyx); }
float n3(vec3 p){ p += 40.; vec3 i = floor(p), f = fract(p); f = f * f * f * (f * (f * 6. - 15.) + 10.);
  return mix(mix(mix(h1(i), h1(i + vec3(1,0,0)), f.x), mix(h1(i + vec3(0,1,0)), h1(i + vec3(1,1,0)), f.x), f.y), mix(mix(h1(i + vec3(0,0,1)), h1(i + vec3(1,0,1)), f.x), mix(h1(i + vec3(0,1,1)), h1(i + vec3(1,1,1)), f.x), f.y), f.z); }
float fbm(vec3 p){ return .5 * n3(p) + .26 * n3(p * 2.03 + 7.) + .14 * n3(p * 4.1 + 3.) + .1 * n3(p * 8.3 + 11.); }
// Zellen: Abstand zur naechsten, zur zweiten, Kennzahl
vec3 zell(vec3 p, float zuf){ p += 40.; vec3 i = floor(p), f = fract(p); float a = 9., b = 9., id = 0.;
  for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) for (int z = -1; z <= 1; z++) { vec3 g = vec3(x, y, z), o = h3(i + g) * zuf + .5 * (1. - zuf); float d = length(g + o - f);
    if (d < a) { b = a; a = d; id = h1(i + g + 5.); } else if (d < b) b = d; } return vec3(a, b, id); }
vec3 zell2(vec2 p, float zuf){ p += 40.; vec2 i = floor(p), f = fract(p); float a = 9., b = 9., id = 0.;
  for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) { vec2 g = vec2(x, y), o = h3(vec3(i + g, 3.)).xy * zuf + .5 * (1. - zuf); float d = length(g + o - f);
    if (d < a) { b = a; a = d; id = h1(vec3(i + g, 5.)); } else if (d < b) b = d; } return vec3(a, b, id); }
float eH(float x, float z){ return -.60 + .085 * sin(3.3 * x + 1.7 * sin(.8 * z + .5)) * sin(2.9 * z + 1.5 * sin(.9 * x)) + .045 * sin(5.9 * x + 2.3 * z + 1.1 * sin(1.7 * z)) + .03 * sin(8.3 * z - 3.1 * x); }
float dH(float x, float z){ return -4.0 + .16 * sin(1.15 * x + .8 * sin(.7 * z)) * sin(1.25 * z + .6) + .10 * sin(2.4 * x - 1.3 * z + 1.2); }
vec3 rgb(float r, float g, float b){ return pow(vec3(r, g, b) / 255., vec3(2.2)); }
// Faserbuendel: q laengs/quer, gedreht und gewellt
float faser(vec2 q, float w, float f, float k){ float c = cos(w), s = sin(w); q = vec2(q.x * c + q.y * s, -q.x * s + q.y * c); q.y += .13 * sin(q.x * 1.3 + k * 3.) + .16 * (n3(vec3(q * 1.6, k)) - .5) + .05 * (n3(vec3(q * 5., k)) - .5); q.x += k * 7.;
  float a = n3(vec3(q.x * f * .13, q.y * f, k)), b = n3(vec3(q.x * f * .22, q.y * f * 2.7, k + 9.)); return (1. - abs(2. * a - 1.)) * .72 + (1. - abs(2. * b - 1.)) * .28; }

void haut(vec2 q, out vec3 c, out float h, out float r){
  vec2 w = q + .34 * (vec2(n3(vec3(q * 1.1, 1.)), n3(vec3(q * 1.1, 4.))) - .5) + .10 * (vec2(n3(vec3(q * 4., 2.)), n3(vec3(q * 4., 5.))) - .5);
  mat2 M = mat2(.82, -.57, .57, .82); vec2 g = M * w * vec2(2.9, 2.1);
  vec3 a = zell2(g, .92), b = zell2(M * w * vec2(6.8, 5.6) + 9., .95);
  // Hautfelder: zwei Scharen feiner Furchen, dazwischen kleinere Felder
  vec2 l = mat2(.94, .34, -.34, .94) * w; float s1 = abs(fract(l.x * 1.05 + .35 * (n3(vec3(l * .9, 7.)) - .5)) - .5) * 2., s2 = abs(fract(dot(l, vec2(.42, .91)) * .95 + .4 * (n3(vec3(l * .8, 9.)) - .5)) - .5) * 2.;
  float tief = smoothstep(.30, .75, n3(vec3(q * .8, 8.))), lang = max(smoothstep(.94, 1., s1), smoothstep(.93, 1., s2)) * (.35 + .65 * n3(vec3(q * 1.7, 18.)));
  float f1 = (1. - smoothstep(0., .17, a.y - a.x)) * (.45 + .55 * tief), f2 = 1. - smoothstep(0., .20, b.y - b.x); f1 = max(f1, lang * .8);
  h = -.024 * f1 - .009 * f2 + .014 * (1. - a.x) + .007 * (1. - b.x) + .007 * fbm(vec3(q * 11., 2.));
  vec3 p = zell2(q * .55 + 3.3, .85); float an = step(.55, p.z), pore = an * (1. - smoothstep(.016, .055, p.x)), hof = an * (1. - smoothstep(.03, .20, p.x)); h -= .040 * pore; h += .012 * hof * (1. - pore);
  float m1 = fbm(vec3(q * .55, 6.)), m2 = fbm(vec3(q * 2.2, 12.)), m3 = fbm(vec3(q * 7., 15.));
  c = mix(rgb(201., 145., 112.), rgb(224., 174., 139.), smoothstep(.3, .7, m1)); c = mix(c, rgb(205., 126., 102.), .36 * smoothstep(.42, .74, m2)); c = mix(c, rgb(232., 190., 158.), .20 * smoothstep(.5, .8, m3));
  c *= 1. - .13 * f1 - .05 * f2; c = mix(c, rgb(128., 74., 54.), .55 * pore); c *= .95 + .10 * n3(vec3(q * 24., 5.));
  float leber = zell2(q * .21 + 8.7, 1.).x; c = mix(c, rgb(140., 84., 56.), .30 * (1. - smoothstep(.03, .075, leber)));
  r = .47 + .10 * f1 + .14 * (m2 - .5) + .06 * (m3 - .5); }

void schnittbild(vec3 p, float u, out vec3 c, out float h, out float r){
  float e = eH(p.x, p.z), d = dH(p.x, p.z), t = clamp(p.y / e, 0., 1.);
  if (p.y > e) {                                                        // Oberhaut
    float wl = .13 * (fbm(vec3(u * 1.3, p.y * 1.5, p.z)) - .5) + .02 * (n3(vec3(u * 9., p.y * 9., 4.)) - .5);
    vec2 q = vec2(u * mix(7., 13., smoothstep(.2, 1., t)) + 1.3 * n3(vec3(u * 3., p.y * 6., 8.)), (p.y + wl) * mix(40., 15., smoothstep(.1, .9, t)));
    vec3 z = zell2(q, .95); float rn = 1. - smoothstep(0., .22, z.y - z.x), kern = 1. - smoothstep(.08, .30, z.x), leb = smoothstep(.20, .36, t);
    float lam = .6 * n3(vec3(u * 1.9, (p.y + wl) * 64., 3.)) + .4 * n3(vec3(u * 4.4, (p.y + wl) * 130., 6.));
    vec3 horn = mix(rgb(236., 204., 168.), rgb(196., 146., 108.), smoothstep(.35, .7, lam));
    vec3 lebend = mix(rgb(220., 158., 130.), rgb(204., 130., 106.), t); lebend = mix(lebend, rgb(234., 184., 156.), .30 * rn); lebend = mix(lebend, rgb(164., 92., 84.), .34 * kern);
    c = mix(horn, lebend, leb); c = mix(c, rgb(134., 76., 54.), .70 * smoothstep(.84, .99, t) * (.7 + .6 * z.z)); c *= .92 + .16 * fbm(vec3(u * 2.4, p.y * 4., 2.));
    h = mix(.009 * lam, .007 * (1. - z.x), leb) + .010 * fbm(vec3(u * 3., p.y * 6., 9.)); r = mix(.44, .38, leb); }
  else if (p.y > d) {                                                   // Lederhaut
    float s = e - p.y, pap = 1. - smoothstep(.12, .95, s); vec2 q = vec2(u, p.y); float m = fbm(vec3(u * .7, p.y * .8, 2.));
    q += .55 * (vec2(fbm(vec3(q * .75, 41.)), fbm(vec3(q * .75, 47.))) - .5) + .10 * (vec2(n3(vec3(q * 4.3, 43.)), n3(vec3(q * 4.3, 49.))) - .5);
    float a = faser(q, .06, 6.5, 1.), b = faser(q, -.36, 6., 2.), g = faser(q, .46, 6.4, 3.), fein = faser(q, .2, 17., 4.) * .55 + faser(q, -.8, 15., 5.) * .45;
    float mb = smoothstep(.36, .64, n3(vec3(q * vec2(1.0, 1.6), 5.))), mg = smoothstep(.48, .68, n3(vec3(q * vec2(1.2, 1.5) + 4., 9.)));
    float f = mix(mix(a, b, mb), g, mg * .85); f = mix(f, fein, .22 + pap * .68);
    float quer = smoothstep(.62, .80, n3(vec3(q * vec2(1.7, 2.3), 14.))) * (1. - pap); vec3 pk = zell2(q * vec2(9., 11.), .95); f = mix(f, .40 + .45 * (1. - smoothstep(.1, .7, pk.x)), quer * .55);
    c = mix(rgb(186., 112., 98.), rgb(224., 166., 148.), smoothstep(.12, .56, f)); c = mix(c, rgb(243., 212., 194.), smoothstep(.52, .96, f) * .80);
    c = mix(c, rgb(212., 122., 108.), pap * .42); c *= .84 + .32 * m;
    float v = abs(n3(vec3(q * vec2(.9, 1.2) + 2., 21.)) - .5), ad = (1. - smoothstep(.003, .013, v)) * smoothstep(.55, .68, n3(vec3(q * vec2(.6, .8), 31.)));
    c = mix(c, rgb(160., 70., 66.), .50 * ad); h = .034 * f + .008 * fein + .03 * m - .014 * ad; r = .44 - .08 * f; c = mix(c, rgb(150., 84., 68.), .30 * (1. - smoothstep(0., .06, s))); }
  else {                                                                // Unterhaut: Fettlaeppchen
    vec3 q = p + .50 * (vec3(fbm(p * .9), fbm(p * .9 + 5.), fbm(p * .9 + 9.)) - .5); vec3 l = zell(q * vec3(.80, 1.0, .80), .95), z = zell(q * 4.2, .95);
    float sept = 1. - smoothstep(.015, .085, l.y - l.x), wand = 1. - smoothstep(.0, .20, z.y - z.x), kup = sqrt(max(0., 1. - z.x * z.x * 1.2));
    c = mix(rgb(243., 170., 98.), rgb(251., 204., 146.), z.z); c = mix(c, rgb(236., 146., 84.), .38 * l.z); c = mix(c, rgb(252., 230., 188.), .30 * wand); c *= .86 + .20 * kup;
    float fas = faser(vec2(u, p.y), .5, 11., 6.); c = mix(c, mix(rgb(222., 160., 138.), rgb(248., 218., 198.), fas), sept * .85);
    c = mix(c, rgb(206., 128., 92.), .30 * (1. - smoothstep(0., .25, l.y - l.x)) * (1. - sept));
    h = .048 * kup * (1. - sept) + .075 * sqrt(max(0., 1. - l.x * l.x)) + .012 * fas * sept; r = mix(.32, .44, sept); }
}
void lederOben(vec2 q, out vec3 c, out float h, out float r){ float e = eH(q.x, q.y), k = smoothstep(-.74, -.46, e); float a = faser(q, .5, 8., 1.), b = faser(q, -.7, 7., 2.), m = fbm(vec3(q * .8, 3.)); vec3 z = zell2(q * 5.5, .9);
  float f = mix(a, b, smoothstep(.4, .6, n3(vec3(q * 1.2, 7.)))); c = mix(rgb(192., 104., 92.), rgb(230., 162., 144.), k * .7 + .3 * f); c = mix(c, rgb(244., 204., 186.), .35 * f * f); c = mix(c, rgb(176., 74., 70.), .30 * (1. - smoothstep(.05, .22, z.x)) * k); c *= .84 + .32 * m;
  h = .016 * f + .022 * (1. - z.x) + .03 * m; r = .40; }
void fettOben(vec2 q, out vec3 c, out float h, out float r){ vec3 p = vec3(q.x, dH(q.x, q.y), q.y); schnittbild(p - vec3(0., .001, 0.), q.x + q.y * .31, c, h, r); }
`;
const haupt = rumpf => `${kopf} uniform vec4 fenster; layout(location = 0) out vec4 A; layout(location = 1) out vec4 N;
void main(){ vec2 v = vUv; vec3 c; float h, r; ${rumpf} A = vec4(c, 1.); N = vec4(h, r, 0., 1.); }`;
const ART = {
  haut: 'vec2 q = vec2(v.x * 10. - 5., 5. - v.y * 10.); haut(q, c, h, r);',
  leder: 'vec2 q = vec2(v.x * 10. - 5., 5. - v.y * 10.); lederOben(q, c, h, r);',
  fett: 'vec2 q = vec2(v.x * 10. - 5., 5. - v.y * 10.); fettOben(q, c, h, r);',
  vorn: 'vec3 p = vec3(v.x * 10. - 5., v.y * 7. - 6.8, 5.); schnittbild(p, p.x, c, h, r);',
  rechts: 'vec3 p = vec3(5., v.y * 7. - 6.8, 5. - v.x * 10.); schnittbild(p, 5. + v.x * 10., c, h, r);' };
const vs = 'out vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }';

/** Rechnet Farbe, Normalen und Rauheit (im Alpha der Normalen) in waagerechten Streifen, dazwischen Pause */
export async function backe(renderer, feld, os, oc, art, w, h, masse, atem) {
  const roh = new WebGLRenderTarget(w, h, { count: 2, depthBuffer: false }); const [fa, ho] = roh.textures;
  fa.type = UnsignedByteType; fa.colorSpace = SRGBColorSpace; fa.generateMipmaps = false; fa.minFilter = LinearFilter;
  ho.type = HalfFloatType; ho.colorSpace = NoColorSpace; ho.minFilter = ho.magFilter = NearestFilter;
  const fertig = new WebGLRenderTarget(w, h, { depthBuffer: false, type: UnsignedByteType }), farbe = new WebGLRenderTarget(w, h, { depthBuffer: false, type: UnsignedByteType, colorSpace: SRGBColorSpace });
  for (const t of [fertig.texture, farbe.texture]) { t.generateMipmaps = true; t.minFilter = LinearMipmapLinearFilter; t.wrapS = t.wrapT = art === 'haut' ? MirroredRepeatWrapping : ClampToEdgeWrapping; t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy()); }
  const mat = (frag, u) => new ShaderMaterial({ glslVersion: GLSL3, uniforms: u, vertexShader: vs, fragmentShader: frag, depthTest: false, depthWrite: false, blending: NoBlending, toneMapped: false });
  const m1 = mat(haupt(ART[art]), {}), px = { value: new Vector2(1 / w, 1 / h) }, ma = { value: new Vector2(w / masse[0] / 2, h / masse[1] / 2) };
  const m2 = mat(`precision highp float; in vec2 vUv; uniform sampler2D t; uniform vec2 px, ma; layout(location = 0) out vec4 o; float g(vec2 d){ return texture(t, vUv + d * px).r; }
    void main(){ vec2 k = vec2(g(vec2(-1., 0.)) - g(vec2(1., 0.)), g(vec2(0., -1.)) - g(vec2(0., 1.))) * ma; o = vec4(normalize(vec3(k, 1.)) * .5 + .5, texture(t, vUv).g); }`, { t: { value: ho }, px, ma });
  const m3 = mat('precision highp float; in vec2 vUv; uniform sampler2D t; layout(location = 0) out vec4 o; void main(){ o = texture(t, vUv); }', { t: { value: fa } });
  const male = async (m, ziel, n) => { feld.material = m; for (let i = 0; i < n; i++) { ziel.scissorTest = true; const y = Math.floor(h * i / n); ziel.scissor.set(0, y, w, Math.ceil(h * (i + 1) / n) - y); renderer.setRenderTarget(ziel); renderer.render(os, oc); renderer.setRenderTarget(null); await atem(); } ziel.scissorTest = false; };
  if (renderer.compileAsync) { feld.material = m1; await renderer.compileAsync(os, oc); }
  await male(m1, roh, Math.max(1, Math.round(w * h / 260000)));
  await male(m2, fertig, 1); await male(m3, farbe, 1);        // ein Zug, three rechnet danach die Mipmaps
  roh.dispose(); m1.dispose(); m2.dispose(); m3.dispose(); return { farbe: farbe.texture, normal: fertig.texture };
}

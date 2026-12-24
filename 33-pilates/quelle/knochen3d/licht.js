// Shader. Licht steht fest beim Betrachter: große weiche Fläche links oben, helles Grau ringsum, wie im Bild der Wirbelsäule (saeule.webp).
const KOPF = `#version 300 es
precision highp float; precision highp sampler2DShadow; precision mediump sampler3D;
`;
export const ECKEN = KOPF + `
layout(location=0) in vec3 aOrt; layout(location=1) in vec3 aNor; layout(location=2) in vec2 aMehr; layout(location=3) in vec3 aOrt2; layout(location=4) in vec3 aNor2;
uniform mat4 uLage, uBild, uLicht; uniform float uHeben;
out vec3 vOrt, vSicht, vNor, vSch; out vec2 vMehr;
void main(){
  vec3 o = mix(aOrt, aOrt2, uHeben), n = mix(aNor, aNor2, uHeben);
  vec4 w = uLage * vec4(o, 1.); vSicht = w.xyz; vNor = mat3(uLage) * n; vOrt = o; vMehr = aMehr;
  vec4 s = uLicht * vec4(w.xyz + vNor * .9, 1.); vSch = s.xyz * .5 + .5;
  gl_Position = uBild * w;
}`;
const ERSCHEINEN = `
uniform vec4 uAchse; uniform float uDa; uniform sampler3D uKorn; in vec3 vOrt;
// Der Knochen wächst entlang der Achse, die Kante ist porös
float wuchs(){ return uDa * 1.16 - (dot(vOrt, uAchse.xyz) + uAchse.w) - (texture(uKorn, vOrt * .013).a - .5) * .16 - (texture(uKorn, vOrt * .075).a - .5) * .13 - .08; }
`;
export const TIEFE = KOPF + ERSCHEINEN + `void main(){ if (wuchs() < 0.) discard; }`;
export const KNOCHEN = KOPF + ERSCHEINEN + `
in vec3 vSicht, vNor, vSch; in vec2 vMehr; out vec4 bild;
uniform mat4 uLage; uniform sampler2DShadow uSchatten; uniform vec3 uFarbe, uAuge, uGrund; uniform vec4 uRand, uFleckA[2], uFleckB[2];
uniform float uTon, uAl, uGlanz, uDicht, uStaerke; uniform vec2 uAus;
const vec3 L = normalize(vec3(-.52, .66, .60)), G = normalize(vec3(.72, .12, .30));
const vec2 P[14] = vec2[](vec2(.0,.0),vec2(.53,.12),vec2(-.33,.47),vec2(-.28,-.52),vec2(.37,-.46),vec2(.12,.86),vec2(.80,.55),vec2(.93,-.20),vec2(.55,-.83),vec2(-.13,-.95),vec2(-.72,-.62),vec2(-.96,.02),vec2(-.70,.66),vec2(.05,.42));
float schatten(float nl){
  float s = 0., tz = vSch.z - .0016 - .003 * (1. - nl);
  for (int i = 0; i < 14; i++) s += texture(uSchatten, vec3(vSch.xy + P[i] * uDicht, tz));
  return s / 14.;
}
void main(){
  float w = wuchs(), kante = fwidth(w), da = smoothstep(0., max(kante * 1.6, .012), w); if (da <= .003) discard;
  vec3 V = normalize(uAuge - vSicht), N = dot(vNor, vNor) > 1e-6 ? normalize(vNor) : V; if (dot(N, V) < 0. && !gl_FrontFacing) N = -N;
  float k = clamp(vMehr.y, 0., 1.) * 2.125 - 1.066, ao = clamp(vMehr.x, .02, 1.); // nie 0: pow(0) wird auf manchen Grafikchips zu Farbfehlern, am Dreiecksrand liefert MSAA auch Werte knapp außerhalb
  // feine Porung: Relief aus zwei Körnungen, an Kanten und Gelenkenden gröber
  vec4 a = texture(uKorn, vOrt * .034), b = texture(uKorn, vOrt * .115 + .37), c = texture(uKorn, vOrt * .27 + .11);
  vec3 g = (a.rgb - .5) * .34 + (b.rgb - .5) * (.36 + .55 * abs(k)) + (c.rgb - .5) * .42; g = mat3(uLage) * g; g -= dot(g, N) * N;
  N = normalize(N - g * uStaerke);
  float pore = smoothstep(.62, .8, b.a) * .6 + smoothstep(.6, .82, c.a) * .5;
  float nl = dot(N, L), sch = schatten(max(nl, 0.));
  // Farbe: Elfenbein, in Rinnen wärmer und dunkler
  vec3 f = uFarbe * (1. + (a.a - .5) * .085 + (b.a - .5) * .05) * (1. - pore * (.09 + .16 * abs(k)) * uStaerke);
  float fleckig = texture(uKorn, vOrt * .0095 + .2).a; f *= mix(vec3(1.012, 1.01, 1.005), vec3(.955, .905, .82), smoothstep(.5, .78, fleckig + abs(k) * .16) * .75 * uGlanz * step(.8, uFarbe.r)); // Knochen ist nie einfarbig: gelbliche Zonen
  float rinne = clamp(-k * .75, 0., 1.); f *= mix(vec3(1.), vec3(.86, .775, .665), rinne * .75); f *= 1. + max(k, 0.) * .035;
  for (int i = 0; i < 2; i++) if (uFleckB[i].w > .002) { vec3 pa = vOrt - uFleckA[i].xyz, ba = uFleckB[i].xyz - uFleckA[i].xyz; float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-3), 0., 1.); float m = length(pa - ba * h) / uFleckA[i].w + (a.a - .5) * .25; f = mix(f, vec3(.33, .025, .045), (1. - smoothstep(.45, 1., m)) * uFleckB[i].w * .8); }
  f = mix(f, vec3(.17, .012, .022), (1. - smoothstep(0., .075, w)) * step(uDa, .999) * .85); // rote Linie wird zu Knochen
  float o = pow(ao, 1.25); vec3 ot = mix(vec3(o), pow(vec3(o), vec3(.80, .92, 1.06)), .9);
  float haupt = max(nl * .86 + .14, 0.); haupt *= haupt * .35 + .65;
  vec3 licht = vec3(1.0, .975, .94) * haupt * mix(.10, 1., sch) * mix(1., ao, .55) * .93;
  licht += mix(vec3(.30, .275, .25), vec3(.60, .605, .61), N.y * .5 + .5) * ot * .80;
  licht += vec3(.80, .83, .88) * max(dot(N, G), 0.) * .17 * ot;
  vec3 H = normalize(L + V); float nv = clamp(dot(N, V), 0., 1.), fr = .035 + .3 * pow(1. - nv, 5.), sp = pow(max(dot(N, H), 0.), 34.) * .30 + pow(max(dot(N, H), 0.), 7.) * .055;
  vec3 r = f * licht + (sp * sch * max(nl, 0.) + fr * .16 * smoothstep(-.3, .9, reflect(-V, N).y)) * uGlanz * ot;
  r = r * (1. + r * .06) / (1. + r * .20); // weicher Lichterabfall
  r = pow(max(r, 0.), vec3(1. / 2.2));
  r = mix(r, mix(r * vec3(.62, .605, .60), uGrund, .34), uTon);
  float al = da * uAl * smoothstep(uAus.x, uAus.y, vOrt.y) * clamp((uRand.x * gl_FragCoord.x + uRand.y * gl_FragCoord.y + uRand.z), uRand.w, 1.);
  bild = vec4(min(r, 1.) * al, al); // nie heller als die Deckkraft: Safari macht daraus sonst blaue Flecken
}`;
/* Beckenboden: ruhige, halbdurchsichtige Muskelschale mit angedeuteten Fasern */
export const BODEN = KOPF + `
in vec3 vOrt, vSicht, vNor, vSch; in vec2 vMehr; out vec4 bild;
uniform vec3 uAuge; uniform float uDa; uniform vec4 uRand; uniform sampler3D uKorn;
const vec3 L = normalize(vec3(-.52, .66, .60));
void main(){
  vec3 N = normalize(vNor), V = normalize(uAuge - vSicht); if (dot(N, V) < 0.) N = -N;
  float r = clamp(vMehr.x, 0., 1.), w = vMehr.y * 6.28318, da = smoothstep(0., .16, uDa * 1.2 - (1. - r) - .02); if (da <= 0.) discard; // wächst vom Rand zur Mitte
  float korn = texture(uKorn, vec3(w * 3.2, r * .32, .3)).a * .6 + texture(uKorn, vec3(w * 8.1, r * .5, .7)).a * .4;
  float naht = 1. - smoothstep(.0, 2.6, abs(vOrt.x) + korn * 1.2);
  float nv = clamp(dot(N, V), 0., 1.), nl = dot(N, L) * .5 + .5, sp = pow(max(dot(N, normalize(L + V)), 0.), 22.);
  vec3 f = mix(vec3(.105, .008, .014), vec3(.215, .024, .034), korn); f = mix(f, vec3(.36, .13, .12), naht * .38 + smoothstep(.95, 1., r) * .4);
  vec3 c = f * (.40 + 1.0 * nl * nl) * (1. - .45 * smoothstep(.55, 1., r)) + sp * .035 + pow(1. - nv, 3.) * vec3(.10, .03, .035);
  float al = da * mix(.84, .97, clamp(pow(1. - nv, 2.) + (1. - korn) * .4 + naht * .4, 0., 1.)) * clamp((uRand.x * gl_FragCoord.x + uRand.y * gl_FragCoord.y + uRand.z), uRand.w, 1.);
  bild = vec4(min(pow(c, vec3(1. / 2.2)), 1.) * al, al);
}`;
export const FLAECHE = KOPF + `out vec2 vP; void main(){ vP = vec2(gl_VertexID == 1 ? 3. : -1., gl_VertexID == 2 ? 3. : -1.); gl_Position = vec4(vP, 0., 1.); }`;
/* weicher Schatten hinter dem Modell, damit helle Knochen sich vom Foto lösen */
export const HOF = KOPF + `in vec2 vP; out vec4 bild; uniform vec4 uHof, uRand; uniform vec2 uGroesse; uniform float uAl, uWinkel;
void main(){ vec2 p = (gl_FragCoord.xy - uHof.xy); float c = cos(uWinkel), s = sin(uWinkel); p = vec2(c * p.x + s * p.y, -s * p.x + c * p.y) / uHof.zw; float d = exp(-dot(p, p) * 1.6) * uAl;
  d *= clamp((uRand.x * gl_FragCoord.x + uRand.y * gl_FragCoord.y + uRand.z), uRand.w, 1.); d = max(0., d + (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5) * .012 * step(.004, d)); bild = vec4(vec3(.045, .042, .042) * d, d); }`;

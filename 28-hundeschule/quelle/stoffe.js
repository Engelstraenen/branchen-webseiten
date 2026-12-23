// Oberflächen. Das Licht ist vorgerechnet (Lichtkarte), hier kommen Holzfaser, Glanz und Dunst dazu.
import { CustomBlending, DoubleSide, GLSL3, RawShaderMaterial, Vector3, ZeroFactor, SrcColorFactor, DstColorFactor } from 'three';

const AZ = 118 * Math.PI / 180, HO = 35 * Math.PI / 180;
export const FENSTER = new Vector3(Math.sin(AZ) * Math.cos(HO), Math.sin(HO), Math.cos(AZ) * Math.cos(HO));

const KOPF = /* glsl */`precision highp float; precision highp int;
const vec3 FENSTER = vec3(${FENSTER.toArray().map((v) => v.toFixed(5)).join(',')});
vec3 lin(vec3 c){ return pow(c, vec3(2.2)); }
vec3 bild(vec3 c){
  float l = dot(c, vec3(.2126, .7152, .0722)); c = mix(vec3(l), c, .90)*vec3(.985, 1., 1.035);   // Holz etwas kühler und ruhiger
  c *= .94*pow(max(l, 1e-4)/.5, .13); float p = max(c.r, max(c.g, c.b)); const float s = .74;
  if (p > s) { float d = 1. - s; float n = 1. - d*d/(p + d - s); c *= n/p; float g = 1. - 1./(.12*(p - n) + 1.); c = mix(c, vec3(n), g); }
  return mix(c*12.92, 1.055*pow(max(c, vec3(0.)), vec3(1./2.4)) - .055, step(.0031308, c));
}
float rausch(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233)))*43758.5453); }`;

const eckpunkt = /* glsl */`${KOPF}
uniform mat4 modelMatrix, viewMatrix, projectionMatrix; uniform float uMass, uKorn;
in vec3 position, normal; in vec2 licht, korn; in vec4 farbe;
out vec3 vOrt, vN, vF; out vec2 vL, vK; flat out int vArt;
void main(){
  vArt = int(farbe.a + .5); vec3 p = position/uMass*(vArt == 5 ? 3. : 1.);
  vec4 w = modelMatrix*vec4(p, 1.); vOrt = w.xyz; vN = mat3(modelMatrix)*normal; vL = licht; vK = korn/uKorn; vF = farbe.rgb/255.;
  gl_Position = projectionMatrix*viewMatrix*w;
}`;

const holz = /* glsl */`${KOPF}
uniform sampler2D uLicht, uHolz; uniform vec3 cameraPosition; uniform float uDunst, uHell, uSchweb;
in vec3 vOrt, vN, vF; in vec2 vL, vK; flat in int vArt; out vec4 aus;
void main(){
  vec3 L = pow(texture(uLicht, vL).rgb, vec3(2.2))*2.0, b = lin(vF), n = normalize(vN), v = normalize(cameraPosition - vOrt);
  float hl = dot(L, vec3(.3, .55, .15)), glanz = .0;
  if (vArt <= 1) {
    vec3 t = texture(uHolz, vK*vec2(.21, .47)).rgb, fern = texture(uHolz, vK*vec2(.055, .13) + .37).rgb;
    float faser = (t.r - .56)*(vArt == 1 ? .7 : 1.) , ring = fern.g - .5;
    b *= 1. + faser*.62; b = mix(b, b*vec3(.80, .66, .50), clamp(ring*.62 + .16, 0., .6)); glanz = .10*(1. + faser*2.);
  } else if (vArt == 5) {
    vec3 t = texture(uHolz, vK*vec2(.045, .10)).rgb, f = texture(uHolz, vK*vec2(.10, .32) + .2).rgb;
    float diele = vK.y/7.2, id = floor(diele), fuge = smoothstep(.0, .006, abs(fract(diele) - .5 + .5)*step(0., 1.)) ;
    t = texture(uHolz, vK*vec2(.045, .10) + id*vec2(.37, .19)).rgb; float spalt = 1. - smoothstep(.004, .010, min(fract(diele), 1. - fract(diele)));
    b *= .93 + .14*fract(sin(id*12.7)*43.7); b *= 1. + (f.r - .56)*.55; b = mix(b, b*vec3(.74, .58, .42), clamp((t.g - .4)*.75, 0., .5)); b *= 1. - spalt*.45; glanz = .16;
  } else if (vArt == 2) { float f = texture(uHolz, vK*.9).b*.6 + texture(uHolz, vK*2.7).b*.4; b *= .55 + f*.9; }
  else if (vArt == 3) { b *= 1.05; b += b*vec3(.55, .6, .1)*max(dot(-v, FENSTER), 0.)*.5; }
  else { b *= .92 + .16*texture(uHolz, vK*1.6).b; glanz = .05; }
  vec3 c = b*L*uHell;
  vec3 h = normalize(FENSTER + v); float ns = max(dot(n, h), 0.), fr = pow(1. - max(dot(n, v), 0.), 4.);
  c += glanz*hl*(pow(ns, 26.)*1.5*vec3(1., .96, .9) + fr*.75*vec3(.86, .92, .95));
  float weit = length(vOrt.xz*vec2(.72, 1.));
  vec3 f = bild(c);
  if (vArt == 5) f = mix(f, vec3(.8627, .8745, .8667)*mix(1., clamp(.5 + hl*.56, .72, 1.), .8*(1. - smoothstep(13., 19., weit))), uDunst);
  aus = vec4(f, 1.);
}`;

export const holzStoff = (geo, licht, faser) => new RawShaderMaterial({
  glslVersion: GLSL3, vertexShader: eckpunkt, fragmentShader: holz, side: DoubleSide,
  uniforms: { uMass: { value: geo.userData.pos }, uKorn: { value: geo.userData.korn }, uLicht: { value: licht }, uHolz: { value: faser }, uDunst: { value: 0 }, uHell: { value: 1 }, uSchweb: { value: 0 } },
});

// Wollfaden: drei verdrehte Stränge, das Ende schwebt, bis es sich ablegt
const FADENLAGE = /* glsl */`
uniform float uEnde, uHub, uZeit, uDick;
vec3 lage(vec3 p, float s, out float hub){
  float t = clamp((s - (uEnde - 2.6))/2.6, 0., 1.); hub = pow(t, 2.4)*uHub;
  p.y += hub*.62; p.x += sin(s*2.1)*hub*.16; p.z += cos(s*1.7)*hub*.16; return p; }`;
export const fadenStoff = (weglicht, faser) => new RawShaderMaterial({
  glslVersion: GLSL3, side: DoubleSide,
  uniforms: { uEnde: { value: 0 }, uHub: { value: 1 }, uDick: { value: 1 }, uZeit: { value: 0 }, uLang: { value: 1 }, uWeg: { value: weglicht }, uHolz: { value: faser } },
  vertexShader: /* glsl */`${KOPF} ${FADENLAGE}
  uniform mat4 viewMatrix, projectionMatrix; in vec3 position, mitte, normal; in vec2 lauf; out vec3 vN, vOrt; out vec2 vS; out float vHub;
  void main(){ float h; vec3 m = lage(mitte, lauf.x, h); m.y += .076*uDick; float duenn = smoothstep(uEnde + .01, uEnde - .10, lauf.x); vec3 p = m + (position - mitte)*uDick*mix(.25, 1., duenn);
    vN = normal; vOrt = p; vS = lauf; vHub = h; gl_Position = projectionMatrix*viewMatrix*vec4(p, 1.); }`,
  fragmentShader: /* glsl */`${KOPF} uniform sampler2D uWeg, uHolz; uniform float uEnde, uLang; uniform vec3 cameraPosition; in vec3 vN, vOrt; in vec2 vS; in float vHub; out vec4 aus;
  void main(){ if (vS.x > uEnde) discard; vec3 n = normalize(vN), v = normalize(cameraPosition - vOrt); if (!gl_FrontFacing) n = -n;
    vec3 L = pow(texture(uWeg, vec2(vS.x/uLang, .5)).rgb, vec3(2.2))*2.; L = mix(L, vec3(.95), clamp(vHub, 0., 1.)*.6);
    float f = texture(uHolz, vec2(vS.x*.55 + vS.y*.06, vS.y*.10)).r - .56, f2 = texture(uHolz, vec2(vS.x*1.9 + vS.y*.2, vS.y*.31)).r - .56;
    vec3 b = lin(vec3(.655, .372, .172))*(1. + f*1.7 + f2*1.3);
    float d = .52 + .30*n.y + .62*max(dot(n, FENSTER), 0.); float r = pow(1. - max(dot(n, v), 0.), 2.2);
    vec3 c = b*L*d; c += lin(vec3(.86, .60, .40))*L*r*.30; aus = vec4(bild(c), 1.); }`,
});
export const fadenSchatten = () => new RawShaderMaterial({
  glslVersion: GLSL3, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2,
  blending: CustomBlending, blendSrc: ZeroFactor, blendDst: SrcColorFactor, uniforms: { uEnde: { value: 0 }, uHub: { value: 1 }, uDick: { value: 1 }, uZeit: { value: 0 } },
  vertexShader: /* glsl */`${KOPF} ${FADENLAGE} uniform mat4 viewMatrix, projectionMatrix; in vec3 position; in vec2 lauf; out vec2 vS; out float vHub;
  void main(){ float h; vec3 m = lage(position, lauf.x, h); vec3 p = vec3(m.x, position.y, m.z) + vec3(-.88, 0., .47)*(h*.62)*.9; vS = lauf; vHub = h; gl_Position = projectionMatrix*viewMatrix*vec4(p, 1.); }`,
  fragmentShader: /* glsl */`${KOPF} uniform float uEnde, uDick; in vec2 vS; in float vHub; out vec4 aus;
  void main(){ if (vS.x > uEnde) discard; float q = abs(vS.y/uDick - .12); float a = (1. - smoothstep(.12, .95, q))*.62*(1. - clamp(vHub*1.3, 0., .72)); a *= (1. - smoothstep(.85, 1., abs(vS.y)))*smoothstep(uEnde - .02, uEnde - .32, vS.x); aus = vec4(vec3(1. - a) + vec3(.10, .03, 0.)*a, 1.); }`,
});

// Rundbild des Zimmers
export const raumStoff = (bildR) => new RawShaderMaterial({
  glslVersion: GLSL3, depthWrite: false, depthTest: false, side: DoubleSide, uniforms: { uRaum: { value: bildR }, uDunst: { value: 0 } },
  vertexShader: /* glsl */`${KOPF} uniform mat4 viewMatrix, projectionMatrix; in vec3 position; out vec3 vR; void main(){ vR = position; vec4 p = projectionMatrix*vec4(mat3(viewMatrix)*position, 1.); gl_Position = p.xyww; }`,
  fragmentShader: /* glsl */`${KOPF} uniform sampler2D uRaum; uniform float uDunst; in vec3 vR; out vec4 aus;
  void main(){ vec3 r = normalize(vR); vec2 p = vec2(.522 + atan(r.x, -r.z)/6.2831853, .585 + asin(clamp(r.y, -1., 1.))/3.1415927); vec3 c = textureLod(uRaum, p, 0.).rgb; aus = vec4(mix(c, vec3(.8627, .8745, .8667), uDunst), 1.); }`,
});

// weicher Schatten unter dem siebten Haus
export const platzStoff = (karte) => new RawShaderMaterial({
  glslVersion: GLSL3, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2, blending: CustomBlending, blendSrc: ZeroFactor, blendDst: SrcColorFactor,
  uniforms: { uKarte: { value: karte }, uHoch: { value: 9 } },
  vertexShader: `${KOPF} uniform mat4 modelMatrix, viewMatrix, projectionMatrix; uniform float uHoch; in vec3 position; in vec2 uv; out vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix*viewMatrix*modelMatrix*vec4(position + vec3(-.5, 0., .27)*uHoch*.5, 1.); }`,
  fragmentShader: `${KOPF} uniform sampler2D uKarte; uniform float uHoch; in vec2 vU; out vec4 aus; void main(){ float a = textureLod(uKarte, vU, clamp(uHoch*3.2, 0., 5.)).r*exp(-uHoch*.75); vec2 r = smoothstep(vec2(0.), vec2(.08), vU)*smoothstep(vec2(0.), vec2(.08), 1. - vU); aus = vec4(1. - a*r.x*r.y*vec3(.74, .78, .82), 1.); }`,
});

export const nadelStoff = () => new RawShaderMaterial({
  glslVersion: GLSL3, uniforms: { uFarbe: { value: new Vector3(.604, .353, .169) } },
  vertexShader: `${KOPF} uniform mat4 modelMatrix, viewMatrix, projectionMatrix; in vec3 position, normal; out vec3 vN, vO; void main(){ vec4 w = modelMatrix*vec4(position, 1.); vO = w.xyz; vN = mat3(modelMatrix)*normal; gl_Position = projectionMatrix*viewMatrix*w; }`,
  fragmentShader: `${KOPF} uniform vec3 uFarbe, cameraPosition; in vec3 vN, vO; out vec4 aus; void main(){ vec3 n = normalize(vN), v = normalize(cameraPosition - vO); vec3 h = normalize(FENSTER + v);
    vec3 b = lin(uFarbe); float d = .62 + .2*n.y + .42*max(dot(n, FENSTER), 0.); vec3 c = b*d + pow(max(dot(n, h), 0.), 48.)*.28 + pow(1. - max(dot(n, v), 0.), 4.)*.10; aus = vec4(bild(c*1.22), 1.); }`,
});

// Letzter Durchgang: Miniatur-Unschärfe, Dunst hinter dem Text, feines Korn gegen Streifen
export const linseStoff = (proben) => new RawShaderMaterial({
  glslVersion: GLSL3, depthTest: false, depthWrite: false, defines: { PROBEN: proben },
  uniforms: { uBild: { value: null }, uTiefe: { value: null }, uNah: { value: .1 }, uFern: { value: 100 }, uFokus: { value: 10 }, uStark: { value: 1 }, uGr: { value: [1, 1] }, uSchleier: { value: [0, 0, 0, 0] }, uQuer: { value: 1 } },
  vertexShader: `in vec3 position; out vec2 vU; void main(){ vU = position.xy*.5 + .5; gl_Position = vec4(position.xy, 0., 1.); }`,
  fragmentShader: /* glsl */`${KOPF} uniform sampler2D uBild, uTiefe; uniform float uNah, uFern, uFokus, uStark, uQuer; uniform vec2 uGr; uniform vec4 uSchleier; in vec2 vU; out vec4 aus;
  float tiefe(vec2 p){ float z = texture(uTiefe, p).r; return uNah*uFern/(uFern - z*(uFern - uNah)); }
  float schleier(vec2 p){ float x = mix(1. - p.y, p.x, uQuer); return uQuer > .5 ? 1. - smoothstep(uSchleier.x, uSchleier.y, x) : smoothstep(uSchleier.x, uSchleier.y, x); }
  float kreis(vec2 p){ float d = tiefe(p); return clamp((abs(d - uFokus)/d - .05)*uStark, 0., 1.); }
  void main(){
    float s = schleier(vU)*uSchleier.z; float k = max(kreis(vU), s*.75); const float R = .0135; vec2 asp = vec2(uGr.y/uGr.x, 1.);
    float km = k; for (int i = 0; i < 6; i++) { float a = float(i)*1.0472 + .3; vec2 p = vU + vec2(cos(a), sin(a))*(i % 2 == 0 ? .45 : .9)*R*asp; km = max(km, kreis(p)); }   // größte Unschärfe der Umgebung = Suchradius
    vec3 c = texture(uBild, vU).rgb, su = c; float g = 1., z = tiefe(vU);
    if (km > .03) {
      int zahl = int(float(PROBEN)*clamp(.22 + km*.95, 0., 1.));   // wenig Unschärfe braucht wenig Proben
      float lod = log2(max(1., R*uGr.y*km*2.1/sqrt(float(zahl)))); su = c = textureLod(uBild, vU, lod*smoothstep(0., .8, k/km)).rgb;
      for (int i = 0; i < zahl; i++) {   // Sammeln wie bei Gustafsson: jede Probe wirkt nur so weit, wie sie selbst unscharf ist
        float q = sqrt((float(i) + .5)/float(zahl)), a = float(i)*2.39996; vec2 p = vU + vec2(cos(a), sin(a))*q*km*R*asp;
        float kk = max(kreis(p), schleier(p)*uSchleier.z*.75); if (tiefe(p) > z) kk = min(kk, k*2.);
        su += mix(su/g, textureLod(uBild, p, lod).rgb, smoothstep(q - .16, q + .10, kk/km)); g += 1.;
      }
    }
    c = su/g; c = mix(c, vec3(.8627, .8745, .8667), s*uSchleier.w); c += (rausch(gl_FragCoord.xy) - .5)/255.; aus = vec4(c, 1.); }`,
});

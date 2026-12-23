// Prisma Zahnärzte: Echtzeit-Zahnfahrt. Ein Zahn, eine Kamera, alles nur vom Reisestand abhängig.
import {
  BufferAttribute, BufferGeometry, CanvasTexture, ClampToEdgeWrapping, DataTexture, EquirectangularReflectionMapping, FloatType, HalfFloatType, LinearFilter, LinearMipmapLinearFilter, LinearSRGBColorSpace,
  Mesh, NoBlending, NoColorSpace, OrthographicCamera, PerspectiveCamera, PlaneGeometry, PMREMGenerator, RGBAFormat, Scene, ShaderMaterial, SphereGeometry, Texture, Vector2, Vector3, WebGLRenderer, WebGLRenderTarget,
} from 'three';
import { MeshoptDecoder } from 'meshoptimizer/decoder';
import { kamera, fenster, zustand } from './ablauf.js';
import { zahnStoff, titanStoff, steinStoff, raumStoff, tischStoff } from './stoffe.js';
import { implantat } from './implantat.js';

const BILDWINKEL = 22, G = Math.PI / 180;

async function bild(url) { const r = await fetch(url); if (!r.ok) throw new Error(url); return createImageBitmap(await r.blob(), { colorSpaceConversion: 'none', premultiplyAlpha: 'none' }); }
function textur(b, gl) {
  const t = new Texture(b); t.flipY = false; t.colorSpace = NoColorSpace; t.wrapS = t.wrapT = ClampToEdgeWrapping; t.minFilter = LinearMipmapLinearFilter; t.magFilter = LinearFilter; t.generateMipmaps = true; t.anisotropy = Math.min(8, gl.capabilities.getMaxAnisotropy()); t.needsUpdate = true; return t;
}
async function netze(url) {
  const [p] = await Promise.all([fetch(url).then((r) => { if (!r.ok) throw new Error(url); return r.arrayBuffer(); }), MeshoptDecoder.ready]);
  const kopf = JSON.parse(new TextDecoder().decode(new Uint8Array(p, 4, new Uint32Array(p, 0, 1)[0]))), start = 4 + new Uint32Array(p, 0, 1)[0], aus = {};
  for (const n of kopf) {
    const g = new BufferGeometry(), v = new Uint8Array(n.zahl * n.breite), i = new Uint8Array(n.index * 4);
    MeshoptDecoder.decodeVertexBuffer(v, n.zahl, n.breite, new Uint8Array(p, start + n.v[0], n.v[1])); MeshoptDecoder.decodeIndexBuffer(i, n.index, 4, new Uint8Array(p, start + n.i[0], n.i[1]));
    const d = new DataView(v.buffer), pos = new Float32Array(n.zahl * 3), nor = new Int8Array(n.zahl * 4), ex = new Uint8Array(n.zahl * 4), uv = new Float32Array(n.zahl * 2);
    for (let k = 0; k < n.zahl; k++) {
      const o = k * n.breite; for (let q = 0; q < 3; q++) pos[k * 3 + q] = n.lo[q] + d.getUint16(o + q * 2, true) / 65535 * n.sp[q];
      for (let q = 0; q < 3; q++) nor[k * 4 + q] = d.getInt8(o + 8 + q);
      if (n.uv) { uv[k * 2] = d.getUint16(o + 12, true) / 65535; uv[k * 2 + 1] = d.getUint16(o + 14, true) / 65535; } else for (let q = 0; q < 4; q++) ex[k * 4 + q] = v[o + 12 + q];
    }
    g.setAttribute('position', new BufferAttribute(pos, 3)); g.setAttribute('normal', new BufferAttribute(nor, 4, true)); g.setIndex(new BufferAttribute(new Uint32Array(i.buffer), 1));
    if (n.uv) g.setAttribute('uv', new BufferAttribute(uv, 2)); else g.setAttribute('licht', new BufferAttribute(ex, 4, true));
    aus[n.name] = g;
  }
  return aus;
}
function umgebung(b, spanne) { // logarithmisch gepacktes Licht des Raums zurückrechnen
  const c = document.createElement('canvas'); c.width = b.width; c.height = b.height; const x = c.getContext('2d', { willReadFrequently: true, colorSpace: 'srgb' }); x.drawImage(b, 0, 0);
  const a = x.getImageData(0, 0, b.width, b.height).data, f = new Float32Array(a.length), l = Math.log2(1 + spanne * 16);
  // Bildmitte ist -z, three erwartet dort u = 0,25: um eine Viertelbreite verschieben, dazu auf den Kopf stellen
  for (let i = 0; i < a.length; i += 4) { const x = (i / 4 + b.width * .75) % b.width, z = ((b.height - 1 - (i / 4 / b.width | 0)) * b.width + x) * 4; for (let q = 0; q < 3; q++) f[z + q] = (2 ** (a[i + q] / 255 * l) - 1) / 16; f[z + 3] = 1; }
  const t = new DataTexture(f, b.width, b.height, RGBAFormat, FloatType); t.mapping = EquirectangularReflectionMapping; t.colorSpace = LinearSRGBColorSpace; t.minFilter = t.magFilter = LinearFilter; t.needsUpdate = true; return t;
}

const VOLL = 'varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
const TON = /* glsl */`
  vec3 ton(vec3 c){c*=uBelichtung;float l=max(max(c.r,c.g),c.b);const float s=.70;float n=l>s?1.-(1.-s)*(1.-s)/(l+1.-2.*s):l;c*=n/max(l,1e-4);
    float g=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(g),c,1.04-.25*smoothstep(.85,1.,g));return c;}
  vec3 srgb(vec3 c){return mix(c*12.92,1.055*pow(max(c,vec3(0.)),vec3(1./2.4))-.055,step(.0031308,c));}`;

export async function starte(leinwand, { basis, version = '', klein = false, fehler = () => {} }) {
  const gl = new WebGLRenderer({ canvas: leinwand, antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'high-performance' });
  gl.autoClear = false; gl.outputColorSpace = LinearSRGBColorSpace;
  const u = (n) => `${basis}${n}${version}`, k = klein ? '-m' : '';
  const [form, platte, schatten, tisch, raum, env, mass] = await Promise.all([netze(u(`form${k}.bin`)), bild(u(`stein${k}.webp`)), bild(u('schatten.webp')), bild(u('tisch.webp')), bild(u(`raum${k}.webp`)), bild(u('licht.webp')), fetch(u('mass.json')).then((r) => r.json())]);
  const t = { platte: textur(platte, gl), schatten: textur(schatten, gl), tisch: textur(tisch, gl), raum: textur(raum, gl) };
  const pm = new PMREMGenerator(gl), eq = umgebung(env, mass.env), umg = pm.fromEquirectangular(eq); eq.dispose(); pm.dispose();

  const w = (v) => ({ value: v });
  const gem = { uFokus: w(new Vector3(5, 1, 1)), uKamera: w(new Vector3()), uSchnitt: w(.64), uHohl: w(0), uFuell: w(1.27), uBohr: w(1.8), uGewebe: w(1.3), uGutta: w(0), uAufbau: w(.7), uNah: w(0), uAuf: w(0), uLicht: w(mass.zahn), uStein: w(mass.stein), uRaum: w(mass.raum) };
  const sz = new Scene(), cam = new PerspectiveCamera(BILDWINKEL, 1, .06, 40);
  const teil = (g, m, o = 0) => { const e = new Mesh(g, m); e.frustumCulled = false; e.renderOrder = o; sz.add(e); return e; };
  const kugel = teil(new SphereGeometry(6.2, 48, 32), raumStoff(gem, t), -1); kugel.position.set(0, .8, 0);
  const boden = new BufferGeometry(); boden.setAttribute('position', new BufferAttribute(new Float32Array([-7, -.3, -7, 7, -.3, -7, 7, -.3, 7, -7, -.3, 7]), 3)); boden.setAttribute('uv', new BufferAttribute(new Float32Array([0, 0, 1, 0, 1, 1, 0, 1]), 2)); boden.setIndex([0, 2, 1, 0, 3, 2]);
  teil(boden, tischStoff(gem, t), 3); teil(form.platte, steinStoff(gem, t), 2); teil(implantat(klein ? 72 : 112), titanStoff(gem, umg.texture), 1); teil(form.zahn, zahnStoff(gem, umg.texture), 0);

  // Nachbearbeitung: Tiefenunschärfe in halber Größe, danach Tonwerte und feines Korn
  const vs = new Scene(), vc = new OrthographicCamera(-1, 1, 1, -1, 0, 1), blatt = new Mesh(new PlaneGeometry(2, 2)); blatt.frustumCulled = false; vs.add(blatt);
  const halb = { type: HalfFloatType, minFilter: LinearFilter, magFilter: LinearFilter, depthBuffer: false, generateMipmaps: false };
  const ganz = new WebGLRenderTarget(4, 4, { ...halb, depthBuffer: true, samples: 4 }), h1 = new WebGLRenderTarget(4, 4, halb), h2 = new WebGLRenderTarget(4, 4, halb);
  const pass = (f, un, d = {}) => new ShaderMaterial({ vertexShader: VOLL, fragmentShader: f, uniforms: un, defines: d, blending: NoBlending, depthTest: false, depthWrite: false });
  const klein2 = pass(/* glsl */`uniform sampler2D tB; uniform vec2 uP; varying vec2 vUv; void main(){
    vec4 a=texture2D(tB,vUv+uP*vec2(-.5,-.5)),b=texture2D(tB,vUv+uP*vec2(.5,-.5)),c=texture2D(tB,vUv+uP*vec2(-.5,.5)),d=texture2D(tB,vUv+uP*vec2(.5,.5));
    float k=a.a;if(abs(b.a)>abs(k))k=b.a;if(abs(c.a)>abs(k))k=c.a;if(abs(d.a)>abs(k))k=d.a;gl_FragColor=vec4(min((a.rgb+b.rgb+c.rgb+d.rgb)*.25,vec3(2.8)),k);}`, { tB: w(ganz.texture), uP: w(new Vector2()) });
  const unscharf = pass(/* glsl */`uniform sampler2D tB; uniform vec2 uP; uniform float uGross; varying vec2 vUv;
    void main(){vec4 m=texture2D(tB,vUv);float cm=abs(m.a);vec3 s=m.rgb;float n=1.;float dreh=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2831853;
      for(int i=0;i<PROBEN;i++){float r=sqrt((float(i)+.5)/float(PROBEN));float a=float(i)*2.39996323+dreh;vec2 o=vec2(cos(a),sin(a))*r;
        vec4 c=textureLod(tB,vUv+o*uP*uGross,0.);float ck=abs(c.a);if(c.a>m.a)ck=min(ck,cm*2.);
        float d=r*uGross;float g=smoothstep(d-1.,d+1.,ck);s+=mix(s/n,c.rgb,g);n+=1.;}
      gl_FragColor=vec4(s/n,m.a);}`, { tB: w(h1.texture), uP: w(new Vector2()), uGross: w(1) }, { PROBEN: klein ? 26 : 44 });
  const schluss = pass(/* glsl */`uniform sampler2D tS,tU; uniform float uBelichtung; uniform vec2 uP; varying vec2 vUv; ${TON}
    void main(){vec4 s=texture2D(tS,vUv);vec4 b=(texture2D(tU,vUv+uP*vec2(.6,.6))+texture2D(tU,vUv+uP*vec2(-.6,.6))+texture2D(tU,vUv+uP*vec2(.6,-.6))+texture2D(tU,vUv+uP*vec2(-.6,-.6)))*.25;
      float k=max(abs(s.a)*2.,b.a<0.?abs(b.a)*2.:0.);vec3 c=mix(s.rgb,b.rgb,smoothstep(.6,2.2,k));
      c=srgb(ton(c));float r=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));c+=(r-.5)*.011;gl_FragColor=vec4(c,1.);}`, { tS: w(ganz.texture), tU: w(h2.texture), uP: w(new Vector2()), uBelichtung: w(mass.belichtung) });
  const zeichne = (m, ziel) => { blatt.material = m; gl.setRenderTarget(ziel); gl.render(vs, vc); };

  let B = 0, H = 0, dichte = 1, rahmen = [], letztes = -1, weg = false;
  const grenze = klein ? 1.75 : 1.6; let faktor = 1;
  function groesse(b, h, r, pr = devicePixelRatio, fest = 0) {
    B = b; H = h; rahmen = r; dichte = fest || Math.min(pr, grenze) * faktor; gl.setPixelRatio(dichte); gl.setSize(b, h, false);
    const pw = Math.round(b * dichte), ph = Math.round(h * dichte), hw = pw >> 1, hh = ph >> 1; ganz.setSize(pw, ph); h1.setSize(hw, hh); h2.setSize(hw, hh);
    klein2.uniforms.uP.value.set(1 / pw, 1 / ph); unscharf.uniforms.uP.value.set(1 / hw, 1 / hh); schluss.uniforms.uP.value.set(1 / hw, 1 / hh); letztes = -1;
  }
  function male(stand, erzwinge) {
    if (weg || !B || (!erzwinge && stand === letztes)) return; letztes = stand;
    const p = kamera(stand), z = zustand(stand), f = fenster(stand, rahmen), a = p.az * G, e = p.el * G;
    cam.position.set(p.x + Math.sin(a) * Math.cos(e) * p.ab, p.y + Math.sin(e) * p.ab, p.z + Math.cos(a) * Math.cos(e) * p.ab); cam.lookAt(p.x, p.y, p.z);
    cam.aspect = f.w / f.h; cam.near = Math.max(.05, p.ab * .12); cam.setViewOffset(f.w, f.h, f.w / 2 - f.x, f.h / 2 - f.y, B, H); cam.updateMatrixWorld();
    const kreis = f.h * dichte * .5; // Kreisgröße in halben Pixeln, bezogen auf die Bildhöhe
    unscharf.uniforms.uGross.value = Math.max(2, Math.min(kreis * .040, 34)); gem.uFokus.value.set(p.ab - p.sf, p.bl * .075 * kreis / unscharf.uniforms.uGross.value * (p.ab / 5), unscharf.uniforms.uGross.value);
    gem.uKamera.value.copy(cam.position); gem.uSchnitt.value = z.schnitt; gem.uHohl.value = z.hohl; gem.uFuell.value = z.fuell; gem.uBohr.value = z.bohr; gem.uGewebe.value = z.gewebe; gem.uGutta.value = z.gutta; gem.uAufbau.value = z.aufbau; gem.uNah.value = z.nah; gem.uAuf.value = z.auf;
    gl.setRenderTarget(ganz); gl.clear(); gl.render(sz, cam); zeichne(klein2, h1); zeichne(unscharf, h2); zeichne(schluss, null);
  }
  leinwand.addEventListener('webglcontextlost', (e) => { e.preventDefault(); weg = true; fehler(); });
  let kaputt = false; gl.debug.onShaderError = (g, p, v, f) => { kaputt = true; console.error(g.getShaderInfoLog(f) || g.getProgramInfoLog(p)); };
  await gl.compileAsync(sz, cam); if (kaputt) throw new Error('Shader');
  return { male, groesse, gl, gem, cam, schluss, langsamer() { if (faktor < .62) return false; faktor *= .82; groesse(B, H, rahmen); return true; } };
}

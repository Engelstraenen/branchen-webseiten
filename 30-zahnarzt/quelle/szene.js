// Prisma Zahnärzte: Echtzeit-Zahnfahrt. Ein Zahn, eine Kamera, alles nur vom Reisestand abhängig.
import {
  BufferAttribute, BufferGeometry, ClampToEdgeWrapping, Color, CubeCamera, DoubleSide, HalfFloatType, LinearFilter, LinearMipmapLinearFilter, LinearSRGBColorSpace,
  Mesh, MeshBasicMaterial, NoBlending, NoColorSpace, OrthographicCamera, PerspectiveCamera, PlaneGeometry, PMREMGenerator, Scene, ShaderMaterial, Texture, Vector2, Vector3, WebGLCubeRenderTarget, WebGLRenderer, WebGLRenderTarget,
} from 'three';
import { MeshoptDecoder } from 'meshoptimizer/decoder';
import { kamera, fenster, zustand, MASS, HUB } from './ablauf.js';
import { zahnStoff, titanStoff, stahlStoff, keramikStoff, blattStoff, bildStoff, FELD } from './stoffe.js';
import { namen } from './namen.js';
import { implantat, ORT } from './implantat.js';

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
    const d = new DataView(v.buffer), pos = new Float32Array(n.zahl * 3), nor = new (n.fein ? Int16Array : Int8Array)(n.zahl * 4), ex = new Uint8Array(n.zahl * 4), uv = new Float32Array(n.zahl * 2);
    for (let k = 0; k < n.zahl; k++) {
      const o = k * n.breite; for (let q = 0; q < 3; q++) pos[k * 3 + q] = n.lo[q] + d.getUint16(o + q * 2, true) / 65535 * n.sp[q];
      for (let q = 0; q < 3; q++) nor[k * 4 + q] = n.fein ? d.getInt16(o + 6 + q * 2, true) : d.getInt8(o + 8 + q);
      if (n.licht) for (let q = 0; q < 4; q++) ex[k * 4 + q] = v[o + 12 + q];
      if (n.uv) { const z = o + (n.licht ? 16 : 12); uv[k * 2] = d.getUint16(z, true) / 65535; uv[k * 2 + 1] = d.getUint16(z + 2, true) / 65535; }
    }
    g.setAttribute('position', new BufferAttribute(pos, 3)); g.setAttribute('normal', new BufferAttribute(nor, 4, true)); g.setIndex(new BufferAttribute(new Uint32Array(i.buffer), 1));
    if (n.uv) g.setAttribute('uv', new BufferAttribute(uv, 2)); if (n.licht) g.setAttribute('licht', new BufferAttribute(ex, 4, true));
    aus[n.name] = g;
  }
  return aus;
}
/* Ebene aus vier Ecken (oben links, unten links, unten rechts, oben rechts im Bild) */
function flaeche(e) { const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(e.flat()), 3)); g.setAttribute('uv', new BufferAttribute(new Float32Array([0, 0, 0, 1, 1, 1, 1, 0]), 2)); g.setIndex([0, 1, 2, 0, 2, 3]); return g; }
/* Lampen und Fenster nur für die Spiegelung, gleiche Maße wie in modell/backen.py */
function lampen() {
  const aus = [], eine = (m, nach, b, h, e, f) => { const q = new Mesh(new PlaneGeometry(b, h), new MeshBasicMaterial({ color: new Color(...f).multiplyScalar(e / (Math.PI * b * h)), side: DoubleSide })); q.position.set(...m); q.lookAt(...nach); aus.push(q); };
  const g = -64 * G, x = Math.sin(g) * 6.2, z = Math.cos(g) * 6.2, c = Math.cos(g), s = -Math.sin(g);
  eine([1.5, 5.9, 1], [1.5, 0, 1], 7, 7, 300, [.97, .985, 1]); eine([7.5, 3.4, 3.5], [0, .8, 0], 3, 4.5, 85, [.95, .975, 1]);
  for (const i of [-1, 1]) for (const j of [-1, 0, 1]) eine([x + c * i * .864, 3.1 + j * 1.608, z + s * i * .864], [0, .9, 0], 1.504, 1.392, 150 * [.42, .85, 1.1][j + 1], [1, .985, .96]); // unten schwächer, damit der Glanz auf der Krone ausläuft statt abzubrechen
  // Rückseite des Zimmers: ruhige graue Wand mit hellerer Türöffnung, damit Metall und Schmelz etwas zu spiegeln haben
  const matt = (m, nach, b, h, l) => eine(m, nach, b, h, l * Math.PI * b * h, [1, .995, .985]); matt([1.75, 2.8, 6.4], [1.75, 2.8, 0], 16, 6.6, .62); matt([-1.2, 2.2, 6.3], [-1.2, 2.2, 0], 2.2, 5, 1.7); matt([4.6, 3.1, 6.3], [4.6, 3.1, 0], 1.4, 2.6, .30);
  return aus;
}

const VOLL = 'varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
const TON = /* glsl */`
  vec3 ton(vec3 c){c*=uBelichtung;float l=max(max(c.r,c.g),c.b);const float s=.70;float n=l>s?1.-(1.-s)*(1.-s)/(l+1.-2.*s):l;c*=n/max(l,1e-4);
    float g=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(g),c,1.04-.25*smoothstep(.85,1.,g));return c;}
  vec3 srgb(vec3 c){c=mix(c*12.92,1.055*pow(max(c,vec3(0.)),vec3(1./2.4))-.055,step(.0031308,c));vec3 k=clamp(c,0.,1.);return mix(c,k*k*(3.-2.*k),.26);} // mit leichter Fotokurve`;

export async function starte(leinwand, { basis, version = '', klein = false, beschriftet = true, fehler = () => {} }) {
  const gl = new WebGLRenderer({ canvas: leinwand, antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'high-performance' });
  gl.autoClear = false; gl.outputColorSpace = LinearSRGBColorSpace;
  const u = (n) => `${basis}${n}${version}`, k = klein ? '-m' : '';
  const flaechen = ['stein', 'block', 'tisch', 'wand', 'links', 'rechts', 'fein', 'breit'];
  const [form, mass, schatten, ...bilder] = await Promise.all([netze(u(`form${k}.bin`)), fetch(u('mass.json')).then((r) => r.json()), bild(u('schatten.webp')), ...flaechen.map((n) => bild(u(`${n}${k}.webp`)))]);
  const t = { schatten: textur(schatten, gl) }; flaechen.forEach((n, i) => { t[n] = textur(bilder[i], gl); });

  const w = (v) => ({ value: v });
  const gem = { uFokus: w(new Vector3(5, 0, 1)), uKamera: w(new Vector3()), uKamZahn: w(new Vector3()), uPx: w(.001), uSchnitt: w(.24), uOben: w(1.8), uHohl: w(0), uFuell: w(1.27), uBohr: w(1.8), uGewebe: w(1.3), uGutta: w(-.36), uAufbau: w(.7), uNah: w(0), uAuf: w(0), uLicht: w(mass.zahn), uTeile: w(mass.teile) };
  const zahnKamera = (o) => gem.uKamZahn.value.copy(o).divideScalar(MASS).setY(o.y / MASS - HUB); // Kamera in Maßen des Zahnmodells
  const sz = new Scene(), cam = new PerspectiveCamera(BILDWINKEL, 1, .06, 40);
  const teil = (g, m, o = 0) => { const e = new Mesh(g, m); e.frustumCulled = false; e.renderOrder = o; sz.add(e); return e; };
  const raum = [
    [flaeche([[-6, -.3, -6.5], [-6, -.3, 4.5], [9.5, -.3, 4.5], [9.5, -.3, -6.5]]), 'tisch'], [flaeche([[-6, 6, -6.5], [-6, -.3, -6.5], [9.5, -.3, -6.5], [9.5, 6, -6.5]]), 'wand'],
    [flaeche([[-6, 6, 6.5], [-6, -.3, 6.5], [-6, -.3, -6.5], [-6, 6, -6.5]]), 'links'], [flaeche([[9.5, 6, -6.5], [9.5, -.3, -6.5], [9.5, -.3, 6.5], [9.5, 6, 6.5]]), 'rechts'],
  ].map(([g, n]) => teil(g, bildStoff(gem, t[n], mass[n]), 6));
  // Vor der Kaufläche ist das Implantat noch nicht an der Reihe: Bohrung mit Stein verschlossen, getauscht wird, während die Krone das Bild füllt
  const pfropfen = teil(flaeche([[-.38, -.38], [-.38, .38], [.38, .38], [.38, -.38]].map(([x, z]) => [ORT[0] + x, .0015, ORT[1] + z])), bildStoff(gem, t.stein, mass.stein, t.schatten, ORT), 4);
  { const p = pfropfen.geometry.attributes.position, q = pfropfen.geometry.attributes.uv; for (let i = 0; i < 4; i++) q.setXY(i, (p.getX(i) + 1.85) / 3.70, (p.getZ(i) + 2.16) / 4.62); }
  teil(form.platte, bildStoff(gem, t.stein, mass.stein, t.schatten), 4); teil(form.block, bildStoff(gem, t.block, mass.block), 3);

  // Spiegelungen: der eigene Raum, einmal rundum aufgenommen
  const pm = new PMREMGenerator(gl), wuerfel = new WebGLCubeRenderTarget(klein ? 128 : 256, { type: HalfFloatType, depthBuffer: true }), rund = new CubeCamera(.02, 40, wuerfel), licht = lampen(); let umg = [];
  sz.add(rund); licht.forEach((l) => { l.visible = false; sz.add(l); });
  const aufnahme = (x, y, z, ohne = []) => {
    licht.forEach((l) => { l.visible = true; }); ohne.forEach((o) => { o.visible = false; }); gem.uFokus.value.set(5, 0, 1); gem.uPx.value = .004; gem.uKamera.value.set(x, y, z); zahnKamera(gem.uKamera.value);
    rund.position.set(x, y, z); gl.autoClear = true; gl.setClearColor(new Color(1.55, 1.55, 1.52), 1); rund.update(gl, sz); gl.autoClear = false; gl.setClearColor(0, 1); gl.setRenderTarget(null);
    licht.forEach((l) => { l.visible = false; }); ohne.forEach((o) => { o.visible = true; }); const e = pm.fromCubemap(wuerfel.texture); umg.push(e); return e.texture;
  };
  let kaputt = false; gl.debug.onShaderError = (g, p, v, f) => { kaputt = true; console.error(g.getShaderInfoLog(f) || g.getProgramInfoLog(p)); };
  { // Abstandsfelder der Schnittebene einmal rechnen, spart im Bild die teuren Formeln
    const ziel = new WebGLRenderTarget(klein ? 704 : 1056, klein ? 1130 : 1696, { type: HalfFloatType, minFilter: LinearFilter, magFilter: LinearFilter, depthBuffer: false }), sf = new Scene(), q = new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({ vertexShader: VOLL, fragmentShader: FELD, blending: NoBlending, depthTest: false }));
    q.frustumCulled = false; sf.add(q); gl.setRenderTarget(ziel); gl.render(sf, new OrthographicCamera(-1, 1, 1, -1, 0, 1)); gl.setRenderTarget(null); q.material.dispose(); q.geometry.dispose(); t.feld = ziel.texture;
  }
  const env = aufnahme(0, 1.25, 0);
  teil(form.keramik, keramikStoff(gem, env), 2); teil(form.gummi, blattStoff(gem, env, true), 2); teil(form.olive, blattStoff(gem, env, false), 2);
  const zahn = teil(form.zahn, zahnStoff(gem, env, t), 1); zahn.scale.setScalar(MASS); zahn.position.y = HUB * MASS; const titan = teil(implantat(klein ? 72 : 128), titanStoff(gem, env), 0), stahl = teil(form.stahl, stahlStoff(gem, env), 0);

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
      gl_FragColor=vec4(s/n,m.a);}`, { tB: w(h1.texture), uP: w(new Vector2()), uGross: w(1) }, { PROBEN: klein ? 26 : 34 });
  const schluss = pass(/* glsl */`uniform sampler2D tS,tU; uniform float uBelichtung; uniform vec2 uP; varying vec2 vUv; ${TON}
    void main(){vec4 s=texture2D(tS,vUv);vec4 b=(texture2D(tU,vUv+uP*vec2(.6,.6))+texture2D(tU,vUv+uP*vec2(-.6,.6))+texture2D(tU,vUv+uP*vec2(.6,-.6))+texture2D(tU,vUv+uP*vec2(-.6,-.6)))*.25;
      float k=max(abs(s.a)*2.,b.a<0.?abs(b.a)*2.:0.);vec3 c=mix(s.rgb,b.rgb,smoothstep(.6,2.2,k));
      c=srgb(ton(c));float r=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));c+=(r-.5)*.011;gl_FragColor=vec4(c,1.);}`, { tS: w(ganz.texture), tU: w(h2.texture), uP: w(new Vector2()), uBelichtung: w(mass.belichtung) });
  // Kantenglättung zum Schluss: die Schnittkanten entstehen im Shader, dort greift MSAA nicht
  const ldr = new WebGLRenderTarget(4, 4, { minFilter: LinearFilter, magFilter: LinearFilter, depthBuffer: false });
  const kante = pass(/* glsl */`uniform sampler2D tB; uniform vec2 uP; varying vec2 vUv; float L(vec2 o){return dot(textureLod(tB,vUv+o*uP,0.).rgb,vec3(.299,.587,.114));}
    void main(){vec3 m=textureLod(tB,vUv,0.).rgb;float M=dot(m,vec3(.299,.587,.114)),n=L(vec2(0,1)),s=L(vec2(0,-1)),o=L(vec2(1,0)),w=L(vec2(-1,0));
      float hi=max(M,max(max(n,s),max(o,w))),lo=min(M,min(min(n,s),min(o,w))),sp=hi-lo;if(sp<max(.045,hi*.10)){gl_FragColor=vec4(m,1.);return;}
      float nw=L(vec2(-1,1)),no=L(vec2(1,1)),sw=L(vec2(-1,-1)),so=L(vec2(1,-1));
      float eh=abs(nw+sw-2.*w)+abs(n+s-2.*M)*2.+abs(no+so-2.*o),ev=abs(nw+no-2.*n)+abs(w+o-2.*M)*2.+abs(sw+so-2.*s);bool hz=eh>=ev;
      float a=hz?s:w,b=hz?n:o,ga=abs(a-M),gb=abs(b-M);vec2 q=hz?vec2(0.,1.):vec2(1.,0.),r=hz?vec2(1.,0.):vec2(0.,1.);float g=max(ga,gb)*.25,mi;if(ga>=gb){q=-q;mi=.5*(a+M);}else mi=.5*(b+M);
      vec2 h=q*.5;float d1=0.,d2=0.,e1=0.,e2=0.;bool f1=false,f2=false;
      for(int i=1;i<=9;i++){float k=float(i)*(i>5?1.5:1.);if(!f1){d1=k;e1=L(h-r*k)-mi;f1=abs(e1)>=g;}if(!f2){d2=k;e2=L(h+r*k)-mi;f2=abs(e2)>=g;}if(f1&&f2)break;}
      float dm=min(d1,d2),e=d1<d2?e1:e2;float off=((e<0.)!=(M-mi<0.))?.5-dm/(d1+d2):0.;
      float av=(2.*(n+s+o+w)+nw+no+sw+so)/12.,su=clamp(abs(av-M)/sp,0.,1.);su=su*su*(3.-2.*su);off=max(off,su*su*.55);
      gl_FragColor=vec4(textureLod(tB,vUv+q*off*uP,0.).rgb,1.);}`, { tB: w(ldr.texture), uP: w(new Vector2()) });
  const zeichne = (m, ziel) => { blatt.material = m; gl.setRenderTarget(ziel); gl.render(vs, vc); };

  const V = new Vector3(); const punkt = (x, y, z) => { V.set(x, y, z).project(cam); return [(V.x + 1) / 2 * B, (1 - V.y) / 2 * H]; }; // Raumpunkt auf den Schirm, für die Beschriftung
  const worte = beschriftet ? namen(leinwand) : null;
  let B = 0, H = 0, dichte = 1, rahmen = [], letztes = -1, weg = false;
  const grenze = klein ? 1.75 : 1.6; let faktor = 1;
  function groesse(b, h, r, pr = devicePixelRatio, fest = 0) {
    B = b; H = h; rahmen = r; dichte = fest || Math.min(pr, grenze) * faktor; gl.setPixelRatio(dichte); gl.setSize(b, h, false);
    const pw = Math.round(b * dichte), ph = Math.round(h * dichte), hw = pw >> 1, hh = ph >> 1; ganz.setSize(pw, ph); h1.setSize(hw, hh); h2.setSize(hw, hh); ldr.setSize(pw, ph); kante.uniforms.uP.value.set(1 / pw, 1 / ph);
    klein2.uniforms.uP.value.set(1 / pw, 1 / ph); unscharf.uniforms.uP.value.set(1 / hw, 1 / hh); schluss.uniforms.uP.value.set(1 / hw, 1 / hh); letztes = -1; worte?.messe(b, h);
  }
  function male(stand, erzwinge) {
    if (weg || !B || (!erzwinge && stand === letztes)) return; letztes = stand;
    const p = kamera(stand), z = zustand(stand), f = fenster(stand, rahmen), a = p.az * G, e = p.el * G;
    cam.position.set(p.x + Math.sin(a) * Math.cos(e) * p.ab, p.y + Math.sin(e) * p.ab, p.z + Math.cos(a) * Math.cos(e) * p.ab); cam.lookAt(p.x, p.y, p.z);
    cam.aspect = f.w / f.h; cam.near = Math.max(.05, p.ab * .12); cam.setViewOffset(f.w, f.h, f.w / 2 - f.x, f.h / 2 - f.y, B, H); cam.updateMatrixWorld();
    const kreis = f.h * dichte * .5; // Kreisgröße in halben Pixeln, bezogen auf die Bildhöhe
    unscharf.uniforms.uGross.value = Math.max(2, Math.min(kreis * .040, 34)); gem.uFokus.value.set(p.ab - p.sf, p.bl * .075 * kreis / unscharf.uniforms.uGross.value * (p.ab / 5), unscharf.uniforms.uGross.value);
    gem.uKamera.value.copy(cam.position); zahnKamera(cam.position); gem.uPx.value = 2 * Math.tan(BILDWINKEL / 2 * G) / (f.h * dichte); gem.uOben.value = z.oben; gem.uHohl.value = z.hohl; gem.uFuell.value = z.fuell; gem.uBohr.value = z.bohr; gem.uGewebe.value = z.gewebe; gem.uGutta.value = z.gutta; gem.uAufbau.value = z.aufbau; gem.uNah.value = z.nah; gem.uAuf.value = z.auf;
    titan.visible = stand >= 1; pfropfen.visible = !titan.visible;
    gl.setRenderTarget(ganz); gl.clear(); gl.render(sz, cam); zeichne(klein2, h1); zeichne(unscharf, h2); zeichne(schluss, ldr); zeichne(kante, null); worte?.male(stand, B, H, punkt);
  }
  leinwand.addEventListener('webglcontextlost', (e) => { e.preventDefault(); weg = true; worte?.weg(); fehler(); });
  await gl.compileAsync(sz, cam); if (kaputt) throw new Error('Shader');
  // Metall spiegelt den Zahn, den Stein und die Vasen, jedes Teil von seinem Platz aus
  gem.uOben.value = 1.8; pfropfen.visible = false; titan.material.envMap = aufnahme(ORT[0], 1.05, ORT[1], [titan, stahl]); stahl.material.envMap = aufnahme(1.75, .35, -1.35, [stahl]); pm.dispose(); wuerfel.dispose(); umg = null;
  return { male, groesse, punkt, gl, gem, cam, sz, schluss, langsamer() { if (faktor < .62) return false; const s = letztes; faktor *= .82; groesse(B, H, rahmen); if (s >= 0) male(s, true); return true; } };
}

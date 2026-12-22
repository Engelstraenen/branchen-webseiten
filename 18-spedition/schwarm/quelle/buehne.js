// 3D-Bühne: ein Schwarm aus Containern, der je Kapitel eine andere Form annimmt.
import {
  AmbientLight, BackSide, BoxGeometry, CanvasTexture, Color, DirectionalLight, DynamicDrawUsage,
  InstancedBufferAttribute, InstancedMesh, Mesh, MeshStandardMaterial, NeutralToneMapping, PCFShadowMap, PerspectiveCamera, PlaneGeometry,
  PMREMGenerator, RepeatWrapping, Scene, ShaderMaterial, ShadowMaterial, SphereGeometry, SRGBColorSpace, Vector3, WebGLRenderer,
} from 'three';
import { Reflector } from 'three/examples/jsm/objects/Reflector.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { welle, lkw, lagen, strom, schiff, schiffDiagramm, wirbel, flugzeug, stapel, regal, packen, STAPEL } from './formen.js';

const klemme = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const weich = (x) => x * x * (3 - 2 * x);
const mix = (a, b, t) => a + (b - a) * t;

/* Kamera je Kapitel. q = Querformat, h = Hochformat: [Ort, Blickpunkt, Brennweite in Grad].
   wasser 0 = polierter Boden, 1 = Meer. himmel 0 = Studio, 1 = Wolkenhimmel. radius = Schattenbereich.
   v = Bildversatz [nach rechts, nach unten, Abstandsfaktor], macht Platz für den Text. */
const KAPITEL = [
  { q: [[-3.5, 4.4, 24], [-2.6, 5.6, 0], 36], h: [[-6, 6, 50], [1.6, 9.6, 0], 40], wasser: 0, himmel: 0, radius: 18, v: { q: [0.07, 0.07, 1.04], h: [0.02, 0.17, 1.05] } },
  { q: [[-15.5, 2.7, 14.5], [-0.6, 2.2, 0], 32], h: [[-27, 3.4, 15], [-1.6, 4.6, 0], 40], wasser: 0, himmel: 0, radius: 14, v: { q: [0.05, 0.17, 1.12], h: [0, 0.19, 1.06], f: [0.17, 0.1, 1.2] } },
  { q: [[-7, 8.2, 27], [2.6, 6.9, 0], 34], h: [[-23, 10, 37], [0.9, 10.2, 0], 40], wasser: 0, himmel: 0, radius: 18, v: { q: [0.09, 0.05, 1.2], h: [0.02, 0.13, 1.12], f: [0.1, 0.03, 1.16] } },
  { q: [[-13, 3.4, 19], [8, 3.1, -8], 42], h: [[-26, 4, 30], [6, 7, -14], 52], wasser: 0.85, himmel: 0.1, radius: 30, v: { q: [-0.07, 0.06, 1], h: [0, 0.12, 1], f: [-0.12, 0.08, 1] } },
  { q: [[-49, 1.5, 23], [-13, 5.6, 0], 38], h: [[-78, 2, 24], [-6, 13, 0], 44], wasser: 1, himmel: 0.2, radius: 40, v: { q: [0.1, 0.13, 1.16], h: [0, 0.17, 1.05] } },
  { q: [[-30, 31, 40], [-1.5, 3.6, 0], 38], h: [[-46, 60, 38], [-4, 5, 0], 44], wasser: 1, himmel: 0.2, radius: 40, v: { q: [0.17, 0.07, 1.2], h: [0.03, 0.17, 1.12], f: [0.19, 0.06, 1.25] } },
  { q: [[-34, 3.2, 62], [-6, 19, 0], 46], h: [[-40, 3, 88], [-4, 27, 0], 50], wasser: 1, himmel: 1, radius: 44, v: { q: [-0.21, 0.05, 1.12], h: [0, 0.25, 1.24] } },
  { q: [[-34, 3, 40], [-1, 30.5, 0], 50], h: [[-66, 3, 50], [-5, 37, 0], 60], wasser: 0.55, himmel: 0.8, radius: 50, v: { q: [0.13, -0.09, 1.1], h: [0.02, 0.12, 1.12], f: [0.24, 0.04, 1.35] } },
  { q: [[0, 5.3, 23], [1.6, 5.2, 0], 34], h: [[0, 6, 49], [0, 8.2, 0], 40], wasser: 0, himmel: 0, radius: 14, v: { q: [0.02, 0.02, 1], h: [0, 0.12, 1.02], f: [0.24, 0.03, 1.05] } },
];

function containerTextur(gl) {
  const w = 512, h = 192, rippen = 13;
  const bild = document.createElement('canvas'), tief = document.createElement('canvas');
  bild.width = tief.width = w; bild.height = tief.height = h;
  const a = bild.getContext('2d'), b = tief.getContext('2d');
  const farbe = a.createImageData(w, h), normal = b.createImageData(w, h);
  const rand = 16;
  // Laufspuren und Flecken: grobes, senkrecht gezogenes Rauschen
  const w1 = (x) => { const s = Math.sin(x * 127.1) * 43758.5; return s - Math.floor(s); };
  const rausch = (x, y) => { const i = Math.floor(x), j = Math.floor(y), f = x - i, k = y - j; return mix(mix(w1(i + j * 57), w1(i + 1 + j * 57), f), mix(w1(i + (j + 1) * 57), w1(i + 1 + (j + 1) * 57), f), k); };
  const schmutz = (x, y) => rausch(x / 7, y / 60) * 0.6 + rausch(x / 34, y / 22) * 0.4;
  const hoehe = (x, y) => {
    if (x < rand || x > w - rand || y < rand || y > h - rand) return 1;
    const t = ((x - rand) / (w - 2 * rand) * rippen) % 1;
    return t < 0.36 ? 0 : t < 0.5 ? (t - 0.36) / 0.14 : t < 0.86 ? 1 : 1 - (t - 0.86) / 0.14;
  };
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = (y * w + x) * 4;
    const dx = (hoehe(x + 2, y) - hoehe(x - 2, y)) * 0.75, dy = (hoehe(x, y + 2) - hoehe(x, y - 2)) * 0.75;
    const l = Math.hypot(dx, dy, 1);
    normal.data.set([(-dx / l * 0.5 + 0.5) * 255, (dy / l * 0.5 + 0.5) * 255, (1 / l * 0.5 + 0.5) * 255, 255], i);
    const kante = Math.min(x, y, w - 1 - x, h - 1 - y);
    let g = 0.8 + hoehe(x, y) * 0.2;
    if (kante < 6) g *= 0.24 + kante * 0.12;
    else if (kante > rand - 3 && kante < rand + 2) g *= 0.72;
    g *= 0.86 + 0.14 * schmutz(x, y);
    const c = klemme(g) * 255; farbe.data.set([c, c, c, 255], i);
  }
  a.putImageData(farbe, 0, 0); b.putImageData(normal, 0, 0);
  const map = new CanvasTexture(bild), norm = new CanvasTexture(tief);
  map.colorSpace = SRGBColorSpace;
  for (const t of [map, norm]) { t.anisotropy = Math.min(8, gl.capabilities.getMaxAnisotropy()); t.wrapS = t.wrapT = RepeatWrapping; }
  return { map, norm };
}

const RAUSCHEN = /* glsl */`
  float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
  float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
  float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}`;

const himmelShader = {
  side: BackSide, depthWrite: false, fog: false, toneMapped: false,
  uniforms: { uHimmel: { value: 0 }, uZeit: { value: 0 }, uGrund: { value: new Color('#f0efec') } },
  vertexShader: `varying vec3 vR; void main(){ vR=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `uniform float uHimmel,uZeit; uniform vec3 uGrund; varying vec3 vR; ${RAUSCHEN}
    void main(){ vec3 r=normalize(vR); float y=max(r.y,0.);
      vec2 p=r.xz/(y+.22)*1.5+uZeit*.006;
      float w=smoothstep(.42,.78,fbm(p+fbm(p*1.7)*.7));
      vec3 blau=mix(vec3(.80,.86,.89),vec3(.42,.58,.70),smoothstep(.02,.7,y));
      vec3 wolke=mix(vec3(.80,.81,.82),vec3(1.),smoothstep(.45,.85,fbm(p*1.3+3.1)));
      vec3 c=mix(blau,wolke,w*.94); c=mix(uGrund,c,uHimmel*smoothstep(-.01,.2,r.y));
      gl_FragColor=linearToOutputTexel(vec4(c,1.)); }`,
};

const wasserShader = {
  name: 'Boden',
  uniforms: {
    color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null },
    uWasser: { value: 0 }, uTiefe: { value: 0 }, uZeit: { value: 0 }, uGrund: { value: new Color('#f0efec') }, uKamera: { value: new Vector3() }, uSonne: { value: new Vector3(0.5, 0.7, 0.4).normalize() },
  },
  vertexShader: `uniform mat4 textureMatrix; varying vec4 vUv; varying vec3 vW;
    void main(){ vUv=textureMatrix*vec4(position,1.); vW=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `uniform sampler2D tDiffuse; uniform float uWasser,uZeit,uTiefe; uniform vec3 uGrund,uKamera,uSonne; varying vec4 vUv; varying vec3 vW; ${RAUSCHEN}
    float wh(vec2 p){ return vn(p*.32+uZeit*vec2(.22,.13))*1.1+vn(p*.85-uZeit*vec2(.3,.42))*.55+vn(p*2.3+uZeit*vec2(.7,-.5))*.2; }
    void main(){
      float weit=distance(vW,uKamera); vec3 blick=normalize(uKamera-vW);
      float e=.12+weit*.004; float h0=wh(vW.xz);
      vec2 g=vec2(wh(vW.xz+vec2(e,0.))-h0,wh(vW.xz+vec2(0.,e))-h0)/e;
      g*=uWasser*.34/(1.+weit*.012);
      vec3 n=normalize(vec3(-g.x,1.,-g.y));
      vec2 uv=vUv.xy/vUv.w; vec2 st=vec2(g.x*.09,g.y*.16);
      vec3 sp=vec3(0.); float rau=mix(.0035,.002,uWasser);
      for(int i=0;i<6;i++){ float a=float(i)*1.047; sp+=texture2D(tDiffuse,clamp(uv+st+vec2(cos(a),sin(a)*1.7)*rau*(1.+float(i)*.5),.001,.999)).rgb; }
      sp/=6.;
      float fres=pow(1.-max(dot(n,blick),0.),4.);
      vec3 boden=mix(uGrund,sp,.10+.34*fres);
      vec3 tiefe=vec3(.055,.090,.105);
      vec3 meer=mix(tiefe,sp,clamp(.16+.86*fres,0.,.92));
      vec3 hv=normalize(uSonne+blick); meer+=vec3(1.,.96,.9)*pow(max(dot(n,hv),0.),240.)*1.1;
      vec3 c=mix(boden,meer,uWasser);
      c=mix(c,uGrund,smoothstep(mix(26.,110.,uWasser)+uTiefe*150.,mix(90.,330.,uWasser)+uTiefe*420.,weit));
      gl_FragColor=linearToOutputTexel(vec4(c,1.)); }`,
};

// Einzelmodelle der Unterseiten: Form, Mittelpunkt, Abstand, Startwinkel, Höhe, Umgebung
const MODELLE = {
  land: { bau: (d) => lkw(d), mitte: [1, 2.3, 0], weit: 26, winkel: -0.78, hoehe: 0.2, wasser: 0, himmel: 0, radius: 15 },
  see: { bau: (d) => schiff(d), mitte: [-2, 6, 0], weit: 92, winkel: -0.85, hoehe: 0.1, wasser: 1, himmel: 0.6, radius: 42 },
  luft: { bau: (d) => flugzeug(d, 15), mitte: [-1, 15, 0], weit: 86, winkel: -0.9, hoehe: 0.34, wasser: 0, himmel: 1, radius: 44 },
  lager: { bau: (d) => regal(d), mitte: [0, 4.6, 0], weit: 31, winkel: 0.42, hoehe: 0.24, wasser: 0, himmel: 0, radius: 16 },
  karriere: { bau: (d) => stapel(d), mitte: [1.4, 5, 0], weit: 29, winkel: -0.35, hoehe: 0.06, wasser: 0, himmel: 0, radius: 14, spanne: 0.7 },
};

export function buehne(leinwand, { diagramm, ruhig = false, modell = null, ansicht = null } = {}) {
  const solo = modell && MODELLE[modell];
  const hoch = () => leinwand.clientWidth < leinwand.clientHeight;
  const klein = Math.min(innerWidth, innerHeight) < 600;
  const gl = new WebGLRenderer({ canvas: leinwand, antialias: true, powerPreference: 'high-performance' });
  gl.toneMapping = NeutralToneMapping; gl.toneMappingExposure = 1.02;
  gl.shadowMap.enabled = true; gl.shadowMap.type = PCFShadowMap;
  let dichte = Math.min(devicePixelRatio || 1, klein ? 1.75 : 1.6);

  const szene = new Scene(), kamera = new PerspectiveCamera(36, 1, 0.5, 900);
  const pmrem = new PMREMGenerator(gl);
  szene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture; szene.environmentIntensity = 0.42;
  szene.add(new AmbientLight('#ffe9e0', 0.16));
  const sonne = new DirectionalLight('#fff1df', 3.7);
  sonne.castShadow = true; sonne.shadow.mapSize.setScalar(klein ? 1024 : 2048); sonne.shadow.bias = -0.0006; sonne.shadow.normalBias = 0.05; sonne.shadow.radius = 5;
  szene.add(sonne, sonne.target);

  const himmel = new Mesh(new SphereGeometry(600, 32, 20), new ShaderMaterial(himmelShader));
  himmel.frustumCulled = false; szene.add(himmel);

  const boden = new Reflector(new PlaneGeometry(1400, 1400), { shader: wasserShader, textureWidth: klein ? 512 : 1024, textureHeight: klein ? 512 : 1024, clipBias: 0.002, multisample: 0 });
  boden.rotation.x = -Math.PI / 2; szene.add(boden);
  const schatten = new Mesh(new PlaneGeometry(200, 200), new ShadowMaterial({ opacity: 0.2, color: '#3a2a24' }));
  schatten.rotation.x = -Math.PI / 2; schatten.position.y = 0.012; schatten.receiveShadow = true; szene.add(schatten);

  const d = klein ? 0.9 : 1.4, frei = klein ? 1500 : 3400;
  const { n, formen } = packen(solo ? [solo.bau(d)] : [welle(frei), lkw(d), lagen(d), strom(Math.round(frei * 0.8)), schiff(d), schiffDiagramm(d, diagramm), wirbel(Math.round(frei * 0.8), d), flugzeug(d), stapel(d)]);
  const { map, norm } = containerTextur(gl);
  const stoff = new MeshStandardMaterial({ map, normalMap: norm, roughness: 0.56, metalness: 0.08 });
  // Glas, Pappe und Sitz sind glatt, alles andere hat Trapezblech
  stoff.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float aGlatt; varying float vGlatt;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvGlatt = aGlatt;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vGlatt;')
      .replace('#include <map_fragment>', 'vec3 roh = diffuseColor.rgb;\n#include <map_fragment>\ndiffuseColor.rgb = mix(diffuseColor.rgb, roh, vGlatt * 0.92);')
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, 0.3, vGlatt);')
      .replace('#include <normal_fragment_maps>', 'vec3 nGlatt = normal;\n#include <normal_fragment_maps>\nnormal = normalize(mix(normal, nGlatt, vGlatt));');
  };
  const quader = new BoxGeometry(1, 1, 1), glatt = new InstancedBufferAttribute(new Float32Array(n), 1);
  glatt.setUsage(DynamicDrawUsage); quader.setAttribute('aGlatt', glatt);
  const schwarm = new InstancedMesh(quader, stoff, n);
  schwarm.instanceMatrix.setUsage(DynamicDrawUsage);
  schwarm.instanceColor = new InstancedBufferAttribute(new Float32Array(n * 3), 3); schwarm.instanceColor.setUsage(DynamicDrawUsage);
  schwarm.castShadow = schwarm.receiveShadow = true; schwarm.frustumCulled = false; szene.add(schwarm);

  const wurf = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) wurf.set([Math.random() - 0.5, Math.random(), Math.random() - 0.5, Math.random()], i * 4);

  const mt = schwarm.instanceMatrix.array, ct = schwarm.instanceColor.array;
  function setze(T, zeit) {
    const k = Math.min(formen.length - 1, Math.floor(T)), A = formen[k], B = formen[Math.min(formen.length - 1, k + 1)];
    const m = klemme((T - k - 0.42) / 0.58);
    const flug = 5 + (k >= 3 && k <= 7 ? 9 : 0);
    for (let i = 0; i < n; i++) {
      const a = i * 3, b = i * 4;
      const t = weich(klemme(m * 1.75 - (B.x[i] * 0.55 + wurf[b + 3] * 0.2)));
      const bogen = Math.sin(t * Math.PI);
      const fr = mix(A.frei[i], B.frei[i], t);
      const w = zeit * 0.55 + wurf[b + 3] * 40;
      let px = mix(A.p[a], B.p[a], t) + bogen * wurf[b] * flug + fr * Math.sin(w) * 0.13;
      let py = mix(A.p[a + 1], B.p[a + 1], t) + bogen * wurf[b + 1] * flug * 0.8 + fr * Math.cos(w * 0.8) * 0.16;
      let pz = mix(A.p[a + 2], B.p[a + 2], t) + bogen * wurf[b + 2] * flug;
      if (py < -1.6) py = -1.6;
      let x = A.q[b], y = A.q[b + 1], z = A.q[b + 2], q = A.q[b + 3];
      if (t > 0) {
        let x2 = B.q[b], y2 = B.q[b + 1], z2 = B.q[b + 2], q2 = B.q[b + 3];
        const s = x * x2 + y * y2 + z * z2 + q * q2 < 0 ? -1 : 1;
        x = mix(x, x2 * s, t) + bogen * wurf[b] * 0.9; y = mix(y, y2 * s, t) + bogen * (wurf[b + 1] - 0.5) * 0.9; z = mix(z, z2 * s, t) + bogen * wurf[b + 2] * 0.9; q = mix(q, q2 * s, t);
      }
      if (fr > 0) { const o = fr * 0.05 * Math.sin(w * 0.7); x += o; z -= o; }
      const l = 1 / Math.hypot(x, y, z, q); x *= l; y *= l; z *= l; q *= l;
      let sx = mix(A.s[a], B.s[a], t), sy = mix(A.s[a + 1], B.s[a + 1], t), sz = mix(A.s[a + 2], B.s[a + 2], t);
      if (bogen > 0.01) { const g = Math.max(sx, 0.5) * 0.8; sx = mix(sx, g, bogen * 0.8); sy = mix(sy, g * 0.44, bogen * 0.8); sz = mix(sz, g * 0.42, bogen * 0.8); }
      const j = i * 16;
      const xx = x * x * 2, yy = y * y * 2, zz = z * z * 2, xy = x * y * 2, xz = x * z * 2, yz = y * z * 2, wx = q * x * 2, wy = q * y * 2, wz = q * z * 2;
      mt[j] = (1 - yy - zz) * sx; mt[j + 1] = (xy + wz) * sx; mt[j + 2] = (xz - wy) * sx; mt[j + 3] = 0;
      mt[j + 4] = (xy - wz) * sy; mt[j + 5] = (1 - xx - zz) * sy; mt[j + 6] = (yz + wx) * sy; mt[j + 7] = 0;
      mt[j + 8] = (xz + wy) * sz; mt[j + 9] = (yz - wx) * sz; mt[j + 10] = (1 - xx - yy) * sz; mt[j + 11] = 0;
      mt[j + 12] = px; mt[j + 13] = py; mt[j + 14] = pz; mt[j + 15] = 1;
      glatt.array[i] = mix(A.glatt[i], B.glatt[i], t);
      ct[a] = mix(A.c[a], B.c[a], t); ct[a + 1] = mix(A.c[a + 1], B.c[a + 1], t); ct[a + 2] = mix(A.c[a + 2], B.c[a + 2], t);
    }
    schwarm.instanceMatrix.needsUpdate = true; schwarm.instanceColor.needsUpdate = true; glatt.needsUpdate = true;
  }

  const blick = new Vector3(), zeiger = { x: 0, y: 0, zx: 0, zy: 0 };
  const versatz = (x, y) => { const b = leinwand.clientWidth, h = leinwand.clientHeight; kamera.setViewOffset(b, h, -x * b, -y * h, b, h); };
  function kameraSetzen(T, zeit) {
    const art = hoch() ? 'h' : 'q', k = Math.min(KAPITEL.length - 1, Math.floor(T)), A = KAPITEL[k], B = KAPITEL[Math.min(KAPITEL.length - 1, k + 1)];
    const t = weich(klemme((T - k - 0.3) / 0.7)), a = A[art], b = B[art];
    const halt = klemme((T - k) / 0.6) * (1 - t) * 0.05;
    kamera.position.set(mix(a[0][0], b[0][0], t), mix(a[0][1], b[0][1], t), mix(a[0][2], b[0][2], t));
    blick.set(mix(a[1][0], b[1][0], t), mix(a[1][1], b[1][1], t), mix(a[1][2], b[1][2], t));
    const flach = art === 'q' && leinwand.clientHeight < 500;
    const va = (flach && A.v.f) || A.v[art], vb = (flach && B.v.f) || B.v[art];
    kamera.position.sub(blick).multiplyScalar(mix(va[2], vb[2], t)).add(blick); kamera.position.lerp(blick, halt);
    // Kurze Hochformate (iPhone mit Browserleiste): Modell weiter nach unten, etwas kleiner
    const kurz = art === 'h' ? klemme((kamera.aspect - 0.47) * 0.75, 0, 0.12) : 0;
    if (kurz) kamera.position.sub(blick).multiplyScalar(1 + kurz * 1.6).add(blick);
    versatz(mix(va[0], vb[0], t), mix(va[1], vb[1], t) + kurz);
    zeiger.x += (zeiger.zx - zeiger.x) * 0.05; zeiger.y += (zeiger.zy - zeiger.y) * 0.05;
    const weite = kamera.position.distanceTo(blick);
    if (!ruhig) { kamera.position.x += zeiger.x * weite * 0.035 + Math.sin(zeit * 0.23) * weite * 0.006; kamera.position.y -= zeiger.y * weite * 0.02; }
    kamera.position.y = Math.max(1.1, kamera.position.y);
    kamera.fov = mix(a[2], b[2], t); kamera.lookAt(blick); kamera.updateProjectionMatrix();
    const wasser = mix(A.wasser, B.wasser, t), hi = mix(A.himmel, B.himmel, t), r = mix(A.radius, B.radius, t);
    boden.material.uniforms.uTiefe.value = weich(klemme(1.3 - Math.abs(T - 5.1) * 2)); // weißer Text auf der Aufsicht braucht dunkles Wasser bis zum Rand
    umgebung(wasser, hi, r, zeit, blick.x, blick.z);
  }

  function umgebung(wasser, hi, r, zeit, mx, mz) {
    boden.material.uniforms.uWasser.value = wasser; boden.material.uniforms.uZeit.value = zeit; boden.material.uniforms.uKamera.value.copy(kamera.position);
    himmel.material.uniforms.uHimmel.value = hi; himmel.material.uniforms.uZeit.value = zeit; himmel.position.set(kamera.position.x, 0, kamera.position.z);
    schatten.material.opacity = 0.24 * (1 - wasser); schatten.visible = wasser < 0.98;
    sonne.target.position.set(mx, 2, mz); sonne.position.set(mx + r * 0.75, r * 1.5, mz + r * 0.95);
    const c = sonne.shadow.camera; c.left = c.bottom = -r * 1.25; c.right = c.top = r * 1.25; c.near = 1; c.far = r * 5; c.updateProjectionMatrix();
  }

  // Unterseiten: Modell steht, Kamera kreist; ziehen dreht weiter
  const dreh = { a: 0, zug: null, tempo: 0.05 };
  if (solo) {
    leinwand.style.touchAction = 'pan-y';
    leinwand.addEventListener('pointerdown', (e) => { dreh.zug = e.clientX; leinwand.setPointerCapture(e.pointerId); });
    leinwand.addEventListener('pointermove', (e) => { if (dreh.zug === null) return; const w = (e.clientX - dreh.zug) * 0.006; dreh.a -= w; dreh.tempo = -w * 12; dreh.zug = e.clientX; });
    for (const n of ['pointerup', 'pointercancel']) leinwand.addEventListener(n, () => { dreh.zug = null; });
  }
  function kameraSolo(zeit, dt) {
    if (dreh.zug === null) { dreh.tempo += ((ruhig ? 0 : 0.05) - dreh.tempo) * 0.03; dreh.a += dreh.tempo * dt; }
    if (solo.spanne) dreh.a = Math.max(-solo.spanne, Math.min(solo.spanne, dreh.a));
    const a = (ansicht ? ansicht.winkel : solo.winkel) + dreh.a, w = solo.weit * (ansicht ? ansicht.weit : hoch() ? 2.05 : Math.max(1, 1.5 / kamera.aspect));
    blick.fromArray(solo.mitte);
    kamera.position.set(blick.x + Math.sin(a) * w * Math.cos(solo.hoehe) , blick.y + Math.sin(solo.hoehe) * w, blick.z + Math.cos(a) * w * Math.cos(solo.hoehe));
    if (ansicht) versatz(ansicht.x, ansicht.y); else if (hoch()) versatz(0, 0.15); else versatz(0.17, 0.08);
    kamera.fov = 36; kamera.lookAt(blick); kamera.updateProjectionMatrix();
    umgebung(solo.wasser, solo.himmel, solo.radius, zeit, solo.mitte[0], solo.mitte[2]);
  }

  function groesse() {
    const b = leinwand.clientWidth, h = leinwand.clientHeight;
    gl.setPixelRatio(dichte); gl.setSize(b, h, false); kamera.aspect = b / h; kamera.updateProjectionMatrix();
  }
  addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') { zeiger.zx = e.clientX / innerWidth * 2 - 1; zeiger.zy = e.clientY / innerHeight * 2 - 1; } }, { passive: true });
  groesse();

  let langsam = 0, bilder = 0;
  return {
    anzahl: n, groesse,
    zeichne(T, zeit, dt) {
      setze(solo ? 0 : T, zeit); if (solo) kameraSolo(zeit, dt || 0.016); else kameraSetzen(T, zeit); gl.render(szene, kamera);
      // Zu langsames Gerät: Auflösung schrittweise senken
      if (++bilder > 30 && dt) { langsam = langsam * 0.95 + dt * 0.05; if (langsam > 0.028 && dichte > 0.9) { dichte = Math.max(0.9, dichte - 0.2); langsam = 0.016; groesse(); } }
    },
    // Raumpunkt in Bildschirm-Koordinaten, für Beschriftungen
    punkt(x, y, z) { const p = new Vector3(x, y, z).project(kamera); return [(p.x * 0.5 + 0.5) * leinwand.clientWidth, (-p.y * 0.5 + 0.5) * leinwand.clientHeight]; },
    // Bildschirm-Rechteck der offenen Containerfront (Kapitel 9), damit das Formular genau hineinpasst
    front(welche) {
      const m = STAPEL[welche], p = new Vector3(), e = [];
      for (const [x, y] of [[-2.62, 3.36], [2.62, -3.32]]) { p.set(m.x + x, m.y + y, -STAPEL.tiefe / 2 + 0.2).project(kamera); e.push((p.x * 0.5 + 0.5) * leinwand.clientWidth, (-p.y * 0.5 + 0.5) * leinwand.clientHeight); }
      return { links: e[0], oben: e[1], breite: e[2] - e[0], hoehe: e[3] - e[1] };
    },
  };
}

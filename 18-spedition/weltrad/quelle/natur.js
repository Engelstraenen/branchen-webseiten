// Natur, Bauten und Nachbild fürs Weltrad: alle Oberflächen entstehen beim Start auf der Grafikkarte, keine Bilddateien.
import { BackSide, BufferAttribute, BufferGeometry, BoxGeometry, Color, CylinderGeometry, Data3DTexture, DataTexture, DepthTexture, Euler, HalfFloatType, IcosahedronGeometry, LinearFilter, LinearMipmapLinearFilter, Matrix4, Mesh, NearestFilter, OrthographicCamera, PlaneGeometry, PMREMGenerator, Quaternion, RepeatWrapping, RGBAFormat, Scene, ShaderMaterial, SphereGeometry, SRGBColorSpace, UnsignedByteType, Vector2, Vector3, Vector4, WebGLRenderTarget } from 'three';
import { mergeGeometries, mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const PI = Math.PI;
export const UMFANG = 2 * PI * 30; // Länge einer Bahn; alle Muster gehen darin ganzzahlig auf, damit keine Naht entsteht
const wuerfel = (saat) => () => { saat = (saat + 0x6d2b79f5) | 0; let t = Math.imul(saat ^ (saat >>> 15), 1 | saat); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const klemme = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, t) => a + (b - a) * t;

/* ====================================================================== Oberflächen backen */
const KACHEL = /* glsl */`
precision highp float; varying vec2 v; const float TAU=6.2831853;
float h1(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
vec2 h2(vec2 p){ vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q+=dot(q,q.yzx+33.33); return fract((q.xx+q.yz)*q.zy); }
float wert(vec2 p,float n){ vec2 i=floor(p),f=fract(p); f=f*f*f*(f*(f*6.-15.)+10.); return mix(mix(h1(mod(i,n)),h1(mod(i+vec2(1,0),n)),f.x),mix(h1(mod(i+vec2(0,1),n)),h1(mod(i+vec2(1,1),n)),f.x),f.y); }
float berg(vec2 u,float n){ float s=0.,a=.5; for(int i=0;i<6;i++){ s+=a*wert(u*n+float(i)*7.,n); n*=2.; a*=.5; } return s; }
vec3 zelle(vec2 u,float n){ vec2 p=u*n,i=floor(p),f=p-i; float a=9.,b=9.,k=0.; for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ vec2 g=vec2(x,y),z=mod(i+g,n),o=h2(z+n); float d=length(g+o-f); if(d<a){ b=a; a=d; k=h1(z+3.3); } else if(d<b) b=d; } return vec3(a,b,k); }
`;
const REZEPT = {
  // R Gras und Moos, G Kies und Erde, B Fels mit Schichten und Klüften, A große Flecken
  boden: `void main(){ vec2 u=v; float g=berg(u,9.), hf=berg(u+.3,64.); vec3 z=zelle(u+.012*vec2(wert(u*40.,40.),wert(u*40.+9.,40.)),52.); float halm=.5*hf+.28*(1.-z.x)+.34*g;
    vec3 k=zelle(u,38.),k2=zelle(u+.37,90.); float kies=max(smoothstep(.62,.12,k.x)*(.55+.45*k.z),smoothstep(.6,.1,k2.x)*(.35+.4*k2.z))*.85+.15*hf;
    vec2 w=u+.09*(vec2(berg(u+.1,6.),berg(u+.6,6.))-.5)+.02*(vec2(berg(u+.4,30.),berg(u+.8,30.))-.5); vec3 r=zelle(w*vec2(1.,2.),6.),r2=zelle(w*vec2(1.,3.)+.21,15.); float schicht=wert(vec2(.5,w.y*26.),26.)*.6+wert(vec2(.5,w.y*61.+3.),61.)*.4, kl=abs(berg(u+.15,7.)-.5)*2., kl2=abs(berg(u+.45,17.)-.5)*2.; float fels=.26*schicht+.34*berg(u+.5,26.)+.26*r.z+.2*r2.z; fels*=mix(.78,1.,smoothstep(.0,.10,r.y-r.x))*mix(.45,1.,smoothstep(.0,.10,kl))*mix(.6,1.,smoothstep(.0,.14,kl2));
    gl_FragColor=vec4(halm,kies,fels,berg(u+.77,4.)); }`,
  // R Sichtbeton mit Poren, G Wasserflecken, B Höhe fürs Relief, A Splitt im Asphalt
  beton: `void main(){ vec2 u=v; float f=berg(u,14.),fein=berg(u+.2,96.); vec3 p=zelle(u,46.),q=zelle(u+.5,120.); float pore=smoothstep(.2,.1,p.x)*step(.72,p.z)+.6*smoothstep(.22,.1,q.x)*step(.8,q.z);
    vec3 s=zelle(u,170.); float splitt=mix(.5,s.z,smoothstep(.62,.3,s.x))*.75+.25*fein; float riss=smoothstep(.02,.0,abs(berg(u+.33,6.)-.5))*smoothstep(.5,.62,berg(u+.9,5.));
    gl_FragColor=vec4(clamp(.28+.5*f+.36*(fein-.25)-pore*.35-riss*.18,0.,1.),berg(u+.6,3.),clamp(.6+.3*(fein-.5)-pore*.5-riss*.3,0.,1.),splitt); }`,
  // R Schaumnetz, G feine Blasen, B grobe Verteilung, A langgezogene Schlieren
  schaum: `void main(){ vec2 u=v; vec2 w=u+.05*(vec2(berg(u,6.),berg(u+.5,6.))-.5)+.015*(vec2(berg(u,24.),berg(u+.5,24.))-.5); vec3 a=zelle(w,11.),b=zelle(w+.3,27.),c=zelle(w+.6,64.);
    float netz=max(smoothstep(.2,.0,a.y-a.x),.8*smoothstep(.2,.0,b.y-b.x)); netz=max(netz,.55*smoothstep(.24,.0,c.y-c.x)); gl_FragColor=vec4(netz*(.45+.8*berg(u+.2,12.)),1.-c.x,berg(u+.4,5.),berg(vec2(w.x,w.y*.0+floor(0.))+vec2(berg(u,5.)*.12,0.),32.)); }`,
  // RG Gefälle, B Höhe: viele Wellen mit spitzen Kämmen
  wasser: `float see(vec2 u){ float h=0.,a=1.,s=0.; vec2 d=vec2(0.); for(int i=0;i<34;i++){ float f=float(i), k=floor(2.+f*1.05+f*f*.022); float w=h1(vec2(f,3.7))*2.4-1.2+(mod(f,2.)<.5?0.:.55); vec2 r=floor(vec2(sin(w),cos(w))*k+.5); float t=dot(u+d*.012,r)*TAU+h1(vec2(f,9.1))*TAU; float e=exp(sin(t)-1.); h+=a*e; d-=normalize(r+1e-4)*a*e*cos(t); s+=a; a*=.905; } return h/s; }
    void main(){ float e=1./512.,h=see(v); gl_FragColor=vec4((see(v+vec2(e,0.))-h)/e,(see(v+vec2(0.,e))-h)/e,h,1.); }`,
};
function maler(gl) {
  const s = new Scene(), k = new OrthographicCamera(-1, 1, 1, -1, 0, 1), m = new Mesh(new PlaneGeometry(2, 2)); m.frustumCulled = false; s.add(m);
  return (mat, ziel, ebene = 0) => { m.material = mat; gl.setRenderTarget(ziel, ebene); gl.render(s, k); };
}
const ECKE = 'varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }';

export function oberflaechen(gl, klein) {
  const male = maler(gl), T = {}, sch = gl.shadowMap.enabled, kacheln = []; gl.shadowMap.enabled = false;
  for (const [name, frag] of Object.entries(REZEPT)) {
    const g = name === 'wasser' ? 512 : klein ? 768 : 1024, halb = name === 'wasser', o = new WebGLRenderTarget(g, g, { type: halb ? HalfFloatType : UnsignedByteType, format: RGBAFormat, wrapS: RepeatWrapping, wrapT: RepeatWrapping, minFilter: LinearMipmapLinearFilter, magFilter: LinearFilter, generateMipmaps: true, depthBuffer: false, anisotropy: klein ? 4 : 8 });
    const m = new ShaderMaterial({ vertexShader: ECKE, fragmentShader: KACHEL + frag, depthTest: false, depthWrite: false }); male(m, o); m.dispose(); T[name] = o.texture; kacheln.push([m, o]);
  }
  // Wolkenkorn: R große Köpfe, G mittlere, B kleine, A weiche Verteilung. Als Bogen gemalt und als Raumtextur abgelegt
  const n = klein ? 48 : 64, sp = 8, bogen = new WebGLRenderTarget(n * sp, n * Math.ceil(n / sp), { depthBuffer: false, minFilter: NearestFilter, magFilter: NearestFilter });
  const wm = new ShaderMaterial({ vertexShader: ECKE, depthTest: false, depthWrite: false, fragmentShader: `precision highp float; varying vec2 v; vec3 h3(vec3 p){ p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.xxy+p.yxx)*p.zyx); }
    float kopf(vec3 u,float n){ vec3 p=u*n,i=floor(p),f=p-i; float m=0.; for(int z=-1;z<=1;z++) for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ vec3 g=vec3(x,y,z),o=h3(mod(i+g,n)+n*1.7); vec3 d=g+o-f; float r=.58+.36*fract(o.x*7.+o.y*3.); m=max(m,sqrt(max(0.,1.-dot(d,d)/(r*r)))*(.7+.3*fract(o.z*9.))); } return m; }
    float w3(vec3 p,float n){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); float r=0.; for(int k=0;k<8;k++){ vec3 g=vec3(k&1,(k>>1)&1,(k>>2)&1); vec3 q=mix(1.-f,f,g); r+=q.x*q.y*q.z*h3(mod(i+g,n)+5.).x; } return r; }
    void main(){ vec2 px=floor(gl_FragCoord.xy); vec2 k=floor(px/${n}.); vec3 u=(vec3(px-k*${n}.,k.x+k.y*${sp}.)+.5)/${n}.; gl_FragColor=vec4(kopf(u,4.),kopf(u+.3,8.),kopf(u+.7,14.),(w3(u*3.,3.)*.6+w3(u*7.,7.)*.4)); }` });
  male(wm, bogen); const roh = new Uint8Array(bogen.width * bogen.height * 4); gl.readRenderTargetPixels(bogen, 0, 0, bogen.width, bogen.height, roh); const raum = new Uint8Array(n * n * n * 4);
  for (let z = 0; z < n; z++) for (let y = 0; y < n; y++) { const a = ((Math.floor(z / sp) * n + y) * bogen.width + (z % sp) * n) * 4; raum.set(roh.subarray(a, a + n * 4), (z * n + y) * n * 4); }
  T.korn = new Data3DTexture(raum, n, n, n); Object.assign(T.korn, { format: RGBAFormat, minFilter: LinearFilter, magFilter: LinearFilter, wrapS: RepeatWrapping, wrapT: RepeatWrapping, wrapR: RepeatWrapping, needsUpdate: true });
  wm.dispose(); bogen.dispose(); T.laub = laubbogen(gl, klein); gl.setRenderTarget(null); gl.shadowMap.enabled = sch;
  // Nimmt das Handy der Seite die Grafik weg (Hintergrund, Speicher), sind die gemalten Kacheln danach leer
  T.neu = () => { gl.shadowMap.enabled = false; for (const [m, o] of kacheln) { male(m, o); m.dispose(); } gl.setRenderTarget(null); gl.shadowMap.enabled = sch; }; return T;
}

// Blattbogen: zwei Blattbüschel, Grasbüschel, Rinde, geschlossenes Laub fürs Innere der Krone
function laubbogen(gl, klein) {
  const G = klein ? 768 : 1024, H = G / 2, c = document.createElement('canvas'); c.width = c.height = G; const x = c.getContext('2d', { willReadFrequently: true }), r = wuerfel(11);
  const blatt = (px, py, l, b, w, hell, ton) => { x.save(); x.translate(px, py); x.rotate(w); x.fillStyle = `hsl(${ton} ${36 + r() * 12}% ${hell}%)`; x.beginPath(); x.moveTo(-l, 0); x.quadraticCurveTo(-l * 0.1, -b * 1.5, l, 0); x.quadraticCurveTo(-l * 0.1, b * 1.5, -l, 0); x.fill(); x.fillStyle = 'rgba(255,255,220,.13)'; x.beginPath(); x.moveTo(-l, 0); x.quadraticCurveTo(-l * 0.1, -b * 1.5, l, 0); x.fill(); x.strokeStyle = 'rgba(30,38,8,.25)'; x.lineWidth = G / 1400; x.beginPath(); x.moveTo(-l, 0); x.lineTo(l, 0); x.stroke(); x.restore(); };
  const bueschel = (ox, n, l0, b0, streu) => { const u = G / 1024; for (let i = 0; i < n; i++) { const k = i / n, a = r() * 2 * PI, d = Math.sqrt(r()) * (streu - 14) * mix(1, 0.92, k), l = (l0 + r() * l0 * 0.55) * u, px = ox + H / 2 + Math.cos(a) * d * u, py = H / 2 + Math.sin(a) * d * u; x.fillStyle = 'rgba(20,28,6,.28)'; x.beginPath(); x.ellipse(px + 3 * u, py + 5 * u, l * 0.8, l * 0.5, a, 0, 7); if (d < streu * 0.7) x.fill(); blatt(px, py, l, b0 * u * (0.8 + r() * 0.4), a + (r() - 0.5) * 1.7, 9 + k * 42 + r() * 16, 58 + r() * 24); } };
  bueschel(0, 54, 33, 26, 206); bueschel(H, 62, 36, 20, 204);
  for (let i = 0; i < 150; i++) { const k = i / 150, px = H * (0.36 + 0.28 * r()), l = H * (0.35 + r() * 0.6) * (1 - Math.abs(px / H - 0.5) * 2), n = (px / H - 0.5) * H * 2.1 + (r() - 0.5) * H * 0.3, b = G / 1024 * (4 + r() * 4); x.fillStyle = `hsl(${54 + r() * 24} ${30 + r() * 14}% ${15 + k * 30 + r() * 12}%)`; x.beginPath(); x.moveTo(px - b, G); x.quadraticCurveTo(px, G - l * 0.6, px + n, G - l); x.quadraticCurveTo(px + b, G - l * 0.55, px + b, G); x.fill(); }
  const f = H * 0.46; x.fillStyle = '#6b5a45'; x.fillRect(H, H, f, H); for (let i = 0; i < 260; i++) { x.fillStyle = `hsl(${26 + r() * 12} ${14 + r() * 12}% ${16 + r() * 40}% / .5)`; x.fillRect(H + r() * f, H + r() * H, G / 340 * (0.5 + r()), H * (0.05 + r() * 0.2)); }
  x.save(); x.beginPath(); x.rect(H + f, H, H - f, H); x.clip(); x.fillStyle = '#39421a'; x.fillRect(H + f, H, H - f, H); for (let i = 0; i < 700; i++) blatt(H + f + r() * (H - f), H + r() * H, G / 1024 * 22, G / 1024 * 13, r() * 6, 12 + i / 700 * 26 + r() * 10, 66 + r() * 20); x.restore();
  const d = new Uint8Array(x.getImageData(0, 0, G, G).data.buffer); for (let i = 0; i < d.length; i += 4) if (d[i + 3] < 200) { const a = d[i + 3] / 255; d[i] = d[i] * a + 104 * (1 - a); d[i + 1] = d[i + 1] * a + 116 * (1 - a); d[i + 2] = d[i + 2] * a + 60 * (1 - a); }
  const t = new DataTexture(d, G, G, RGBAFormat, UnsignedByteType); t.colorSpace = SRGBColorSpace; t.generateMipmaps = true; t.minFilter = LinearMipmapLinearFilter; t.magFilter = LinearFilter; t.anisotropy = 4; t.needsUpdate = true; return t;
}

// Studio als Lichtquelle: große weiche Fläche oben rechts, helle Hohlkehle, grauer Boden, schwarze Fahnen für Kanten im Lack
export function studio(gl) {
  const s = new Scene(), m = new ShaderMaterial({ side: BackSide, depthWrite: false, vertexShader: 'varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: `varying vec3 d;
    float feld(vec3 n,vec3 m,vec3 r,vec2 g,float w){ vec3 u=normalize(cross(m,r)); vec3 q=cross(u,m); float k=dot(n,m); vec2 p=vec2(dot(n,q),dot(n,u))/max(k,.001); vec2 e=smoothstep(g+w,g-w,abs(p)); return k>0.?e.x*e.y:0.; }
    void main(){ vec3 n=normalize(d); vec3 c=mix(vec3(.80,.87,.93),vec3(.50,.62,.76),smoothstep(.0,.9,n.y)); c=mix(c,vec3(.36,.37,.38),smoothstep(.05,-.35,n.y)); c+=vec3(.30,.31,.31)*exp(-pow(n.y*5.,2.));
      c+=vec3(7.2,6.9,6.4)*feld(n,normalize(vec3(.62,1.,.35)),vec3(0,0,1),vec2(.55,.34),.10); c+=vec3(1.7,1.9,2.1)*feld(n,normalize(vec3(-1.,.42,.3)),vec3(0,1,0),vec2(.22,.8),.12); c+=vec3(1.1)*feld(n,normalize(vec3(.1,.5,-1.)),vec3(0,1,0),vec2(.18,1.1),.1);
      c*=1.-.62*feld(n,normalize(vec3(.95,.12,.55)),vec3(0,1,0),vec2(.4,.16),.1); gl_FragColor=vec4(c,1.); }` });
  s.add(new Mesh(new SphereGeometry(10, 48, 32), m)); const p = new PMREMGenerator(gl), t = p.fromScene(s, 0.012, 0.1, 100).texture; m.dispose(); p.dispose(); return t;
}

/* ====================================================================== Baustoff */
// Kleiner Baukasten für alles Gebaute: jede Ecke trägt Farbe, Rauheit/Metall und eine Bauart (uv.x) für den Shader
export const ART = { glatt: 0, fahrbahn: 1, platten: 2, ring: 3 };
const M = new Matrix4(), Q = new Quaternion(), E = new Euler(), S1 = new Vector3(1, 1, 1), P0 = new Vector3(), C = new Color();
export class Bau {
  constructor() { this.t = []; this.s = [0.6, 0, 0]; }
  stoff(rauh, metall = 0, art = 0) { this.s = [rauh, metall, art]; return this; }
  rein(geo, farbe, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, quer = null) {
    const g = geo.index ? geo.toNonIndexed() : geo, n = g.attributes.position.count, [a, b, d] = this.s; if (!g.attributes.normal) g.computeVertexNormals();
    for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k);
    g.applyMatrix4(M.compose(P0.set(x, y, z), Q.setFromEuler(E.set(rx, ry, rz)), S1)); C.set(farbe); const f = new Float32Array(n * 3), s = new Float32Array(n * 2), u = new Float32Array(n * 2);
    for (let i = 0; i < n; i++) { f[i * 3] = C.r; f[i * 3 + 1] = C.g; f[i * 3 + 2] = C.b; s[i * 2] = a; s[i * 2 + 1] = b; u[i * 2] = d; u[i * 2 + 1] = quer ? quer[i] : 0; }
    g.setAttribute('color', new BufferAttribute(f, 3)); g.setAttribute('stoff', new BufferAttribute(s, 2)); g.setAttribute('uv', new BufferAttribute(u, 2)); this.t.push(g); return this;
  }
  box(f, x, y, z, b, h, l, rx, ry, rz) { return this.rein(new BoxGeometry(b, h, l), f, x, y, z, rx, ry, rz); }
  // Quader mit gebrochener Kante: fängt Licht wie ein gegossenes Modellteil
  fase(f, x, y, z, b, h, l, k = 0.02, rx, ry, rz) {
    const X = b / 2, Y = h / 2, Z = l / 2, p = [], q = (a, c, d, e) => p.push(...a, ...c, ...d, ...a, ...d, ...e), v = (i, j, m, w) => [i * (w === 0 ? X : X - k), j * (w === 1 ? Y : Y - k), m * (w === 2 ? Z : Z - k)];
    const dreh = (a, c, d, e, n) => { const ux = c[0] - a[0], uy = c[1] - a[1], uz = c[2] - a[2], wx = d[0] - a[0], wy = d[1] - a[1], wz = d[2] - a[2]; ((uy * wz - uz * wy) * n[0] + (uz * wx - ux * wz) * n[1] + (ux * wy - uy * wx) * n[2]) > 0 ? q(a, c, d, e) : q(a, e, d, c); };
    for (const s of [-1, 1]) { dreh(v(s, -1, -1, 0), v(s, 1, -1, 0), v(s, 1, 1, 0), v(s, -1, 1, 0), [s, 0, 0]); dreh(v(-1, s, -1, 1), v(1, s, -1, 1), v(1, s, 1, 1), v(-1, s, 1, 1), [0, s, 0]); dreh(v(-1, -1, s, 2), v(1, -1, s, 2), v(1, 1, s, 2), v(-1, 1, s, 2), [0, 0, s]); }
    for (const s of [-1, 1]) for (const t of [-1, 1]) { dreh(v(s, t, -1, 0), v(s, t, 1, 0), v(s, t, 1, 1), v(s, t, -1, 1), [s, t, 0]); dreh(v(s, -1, t, 0), v(s, 1, t, 0), v(s, 1, t, 2), v(s, -1, t, 2), [s, 0, t]); dreh(v(-1, s, t, 1), v(1, s, t, 1), v(1, s, t, 2), v(-1, s, t, 2), [0, s, t]); }
    const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(p), 3)); return this.rein(g, f, x, y, z, rx, ry, rz);
  }
  rolle(f, x, y, z, r, l, achse = 'x', teile = 16, r2 = r) { return this.rein(new CylinderGeometry(r2, r, l, teile), f, x, y, z, achse === 'z' ? PI / 2 : 0, 0, achse === 'x' ? PI / 2 : 0); }
  strebe(f, a, b, d, d2 = d) { const A = new Vector3(...a), B = new Vector3(...b), r = B.clone().sub(A), l = r.length(), g = new BoxGeometry(d, l, d2); g.applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), r.normalize())); return this.rein(g, f, ...A.add(B).multiplyScalar(0.5).toArray()); }
  // Drehteil um die Achse x aus Punkten [x, Radius]
  dreh(f, pkt, teile = 160) {
    const p = []; for (let j = 0; j < pkt.length - 1; j++) { const [x0, r0] = pkt[j], [x1, r1] = pkt[j + 1]; for (let i = 0; i < teile; i++) { const a = i / teile * 2 * PI, b = (i + 1) / teile * 2 * PI, V = (x, r, w) => [x, Math.cos(w) * r, Math.sin(w) * r]; p.push(...V(x0, r0, a), ...V(x1, r1, a), ...V(x1, r1, b), ...V(x0, r0, a), ...V(x1, r1, b), ...V(x0, r0, b)); } }
    const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(p), 3)); g.computeVertexNormals(); return this.rein(g, f);
  }
  // Querschnitt aus Kanten [[x0,h0,x1,h1,farbe,quer0,quer1], …] entlang der Bahn ziehen; pfad(t) gibt den seitlichen Versatz
  band(kanten, von, bis, teile, pfad = () => 0) {
    if (bis > PI + 1e-6) { const m = Math.round(teile * (PI - von) / (bis - von)); return this.band(kanten, von, PI, m, pfad).band(kanten, -PI, bis - 2 * PI, teile - m, pfad); } // Naht des Ausrollens liegt bei ±π
    for (const [x0, h0, x1, h1, f, q0 = 0, q1 = 0] of kanten) {
      const p = [], n = [], q = [], lx = h0 - h1, lh = x1 - x0, l = Math.hypot(lx, lh); const nx = lx / l, nh = lh / l;
      const V = (x, h, t, w) => { const X = pfad(t) + x, s = (pfad(t + 0.003) - pfad(t - 0.003)) / (0.006 * 30), cs = Math.cos(t), sn = Math.sin(t); p.push(X, (30 + h) * cs, (30 + h) * sn); const z = -nx * s, k = Math.hypot(nx, nh, z); n.push(nx / k, (nh * cs - z * sn) / k, (nh * sn + z * cs) / k); q.push(w); };
      for (let i = 0; i < teile; i++) { const a = von + (bis - von) * i / teile, b = von + (bis - von) * (i + 1) / teile; V(x0, h0, a, q0); V(x1, h1, b, q1); V(x1, h1, a, q1); V(x0, h0, a, q0); V(x0, h0, b, q0); V(x1, h1, b, q1); }
      const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(p), 3)); g.setAttribute('normal', new BufferAttribute(new Float32Array(n), 3)); this.rein(g, f, 0, 0, 0, 0, 0, 0, q);
    } return this;
  }
  fertig() { return mergeGeometries(this.t, false); }
}

/* ====================================================================== Bäume, Büsche, Gras, Felsen */
class Karten {
  constructor() { this.p = []; this.n = []; this.u = []; this.f = []; }
  ecke(p, n, u, f) { this.p.push(p.x, p.y, p.z); this.n.push(n.x, n.y, n.z); this.u.push(...u); this.f.push(...f); }
  karte(m, n, g, dreh, feld, ns, f, knick = 0.22) {
    const a = new Vector3(0, 1, 0).cross(n); if (a.lengthSq() < 0.01) a.set(1, 0, 0); a.normalize(); const b = n.clone().cross(a), c = Math.cos(dreh) * g, s = Math.sin(dreh) * g, X = a.clone().multiplyScalar(c).addScaledVector(b, s), Y = b.clone().multiplyScalar(c).addScaledVector(a, -s), t = n.clone().multiplyScalar(-g * knick);
    const E1 = m.clone().sub(X).sub(Y).add(t), E2 = m.clone().add(X).sub(Y), E3 = m.clone().add(X).add(Y).add(t), E4 = m.clone().sub(X).add(Y), [u0, v0, u1, v1] = feld, U = [[u0, v0], [u1, v0], [u1, v1], [u0, v1]];
    for (const [q, k] of [[E1, 0], [E2, 1], [E3, 2], [E1, 0], [E3, 2], [E4, 3]]) this.ecke(q, ns, U[k], f);
  }
  geo(g, feld, faerbe) { const o = g.index ? g.toNonIndexed() : g, p = o.attributes.position, n = o.attributes.normal, a = new Vector3(), b = new Vector3(); for (let i = 0; i < p.count; i++) { a.fromBufferAttribute(p, i); b.fromBufferAttribute(n, i); const w = Math.atan2(a.z, a.x) / (2 * PI) + 0.5; this.ecke(a, b, [mix(feld[0], feld[2], w), mix(feld[1], feld[3], klemme(a.y * 1.2 % 1))], faerbe(a, b)); } }
  fertig() { const g = new BufferGeometry(); for (const [k, a, s] of [['position', this.p, 3], ['normal', this.n, 3], ['uv', this.u, 2], ['color', this.f, 3]]) g.setAttribute(k, new BufferAttribute(new Float32Array(a), s)); return g; }
}
const BUESCHEL = [[0.01, 0.01, 0.49, 0.49], [0.51, 0.01, 0.99, 0.49]], RINDE = [0.51, 0.51, 0.72, 0.99], DICHT = [0.75, 0.51, 0.99, 0.99], GRAS = [0.01, 0.995, 0.49, 0.52];

// art: 'krone' breit, 'oval' hoch, 'busch' ohne Stamm. grob = wenige große Karten für die Ferne
export function baum(saat, art = 'krone', grob = false) {
  const r = wuerfel(saat * 97 + 5), k = new Karten(), ballen = [], v = new Vector3(), d = new Vector3(), m = new Vector3();
  const [n, rx, ry, my, g0, g1] = { krone: [11, 0.31, 0.19, 0.62, 0.15, 0.1], oval: [11, 0.17, 0.4, 0.78, 0.14, 0.09], busch: [6, 0.24, 0.05, 0.13, 0.12, 0.08] }[art], mitte = new Vector3(0, my, 0);
  for (let i = 0; i < n; i++) { const y = 1 - 2 * (i + 0.5) / n, a = i * 2.4 + r() * 0.8, q = Math.sqrt(1 - y * y), w = 0.75 + r() * 0.4; ballen.push({ c: new Vector3(Math.cos(a) * q * rx * w, my + y * ry * w, Math.sin(a) * q * rx * w), r: g0 + r() * g1 }); }
  const ausdehnung = rx + g0 + g1 * 0.6, hoehe = ry + g0 + g1 * 0.6, licht = (p, up) => { const t = Math.hypot(p.x / ausdehnung, (p.y - my) / hoehe, p.z / ausdehnung), a = mix(0.24, 1, klemme((t - 0.42) / 0.5)) * mix(0.55, 1.08, klemme((p.y - my + hoehe) / (2 * hoehe))) * mix(0.8, 1.05, up * 0.5 + 0.5); return a; };
  if (art !== 'busch') {
    const st = new CylinderGeometry(0.022, 0.045, my, 6, grob ? 1 : 3); st.translate(0, my / 2, 0); if (!grob) { const p = st.attributes.position; for (let i = 0; i < p.count; i++) p.setX(i, p.getX(i) + Math.sin(p.getY(i) * 7 + saat) * 0.018); st.computeVertexNormals(); } k.geo(st, RINDE, (p) => { const a = mix(0.9, 0.4, klemme(p.y / my)); return [a, a, a]; });
    if (!grob) for (let i = 0; i < 5; i++) { const b = ballen[(i * 2) % n].c, g = new CylinderGeometry(0.008, 0.02, 1, 4), a = new Vector3(0, my * (0.45 + 0.1 * i / 5), 0), w = b.clone().sub(a), l = w.length(); g.translate(0, 0.5, 0); g.scale(1, l, 1); g.applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), w.normalize())); g.translate(a.x, a.y, a.z); k.geo(g, RINDE, () => [0.5, 0.5, 0.5]); }
  }
  // dunkler Kern, damit man nicht durch die Krone sieht
  if (grob) { const g = new IcosahedronGeometry(1, grob === 'kraut' ? 0 : 1); g.scale(ausdehnung * 0.74, hoehe * 0.72, ausdehnung * 0.74); g.translate(0, my, 0); k.geo(g, DICHT, (p, q) => { const a = 0.34 + 0.24 * q.y; return [a, a, a]; }); }
  else for (const b of ballen) { const g = new IcosahedronGeometry(b.r * 0.62, 0); g.translate(b.c.x, b.c.y, b.c.z); k.geo(g, DICHT, (p, q) => { const a = licht(p, q.y) * 0.5; return [a, a, a]; }); }
  for (const b of ballen) {
    let aus = 1; const N = grob ? 4 : 48, start = r() * 6;
    for (let i = 0; i < N; i++) {
      const y = 1 - 2 * (i + 0.5) / N, a = start + i * 2.39996, q = Math.sqrt(1 - y * y); d.set(Math.cos(a) * q, y, Math.sin(a) * q); v.copy(b.c).addScaledVector(d, b.r * (grob ? 0.8 : aus = 0.62 + r() * 0.62));
      if (ballen.some((o) => o !== b && v.distanceTo(o.c) < o.r * 0.7)) continue; if (art === 'busch' && v.y < 0.02) continue;
      m.copy(v).sub(mitte); m.set(m.x / ausdehnung, m.y / hoehe + 0.12, m.z / ausdehnung).normalize(); const ns = d.clone().multiplyScalar(0.62).add(m).normalize(), kn = d.clone().add(new Vector3(r() - 0.5, r() * 0.7 - 0.1, r() - 0.5).multiplyScalar(1.25)).normalize(), h = licht(v, d.y) * (grob ? 0.72 + r() * 0.5 : mix(0.42, 1.3, klemme((aus - 0.62) / 0.62)) * (0.78 + r() * 0.4)), w = (r() - 0.5) * 0.14;
      k.karte(v, kn, b.r * (grob ? 1.12 : 0.32 + r() * 0.2), r() * 6.28, BUESCHEL[(saat + (r() < 0.2 ? 1 : 0)) % 2], ns, [h * (1 + w), h, h * (1 - w)]);
    }
  }
  return k.fertig();
}
export function gras(saat) {
  const r = wuerfel(saat + 40), k = new Karten(); for (let i = 0; i < 3; i++) { const a = i * PI / 3 + r() * 0.5, n = new Vector3(Math.cos(a), 0.15, Math.sin(a)).normalize(), g = 0.046 + r() * 0.022; k.karte(new Vector3((r() - 0.5) * 0.05, g * 0.9, (r() - 0.5) * 0.05), n, g, 0, GRAS, new Vector3(0, 1, 0), [1.02, 1.0, 1.0], 0); } return k.fertig();
}
// Felsblock: Kugelgitter an zufälligen Ebenen abgeschlagen, dazu Bankung. Farbe = Anteile Gras/Kies/Fels für den Boden-Shader
export function fels(saat, fein = 7) {
  const g0 = new IcosahedronGeometry(1, fein); g0.deleteAttribute('uv'); g0.deleteAttribute('normal'); const g = mergeVertices(g0, 1e-4), p = g.attributes.position, r = wuerfel(saat * 31 + 2), v = new Vector3(), e = [];
  for (let i = 0; i < 15; i++) { const y = r() * 2 - 1, a = r() * 6.28, q = Math.sqrt(1 - y * y); e.push([new Vector3(Math.cos(a) * q, y, Math.sin(a) * q), 0.62 + r() * 0.34]); }
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); let l = 1.12; for (const [n, d] of e) { const c = v.dot(n); if (c > 0.05) l = Math.min(l, d / c); } const y = v.y * l + v.x * 0.25; l *= 1 + 0.045 * Math.sign(Math.sin(y * 13 + saat)) * Math.abs(Math.sin(y * 13 + saat)) ** 0.4 + 0.02 * Math.sin(v.x * 17 + y * 9) * Math.sin(v.z * 19); p.setXYZ(i, v.x * l, v.y * l * 0.72, v.z * l); }
  g.computeVertexNormals(); const f = new Float32Array(p.count * 3); for (let i = 0; i < p.count; i++) f[i * 3 + 2] = 1; g.setAttribute('color', new BufferAttribute(f, 3)); return g.toNonIndexed();
}

/* ====================================================================== Shaderteile für alles auf dem Rad */
export const ORT = /* glsl */`
varying vec3 vNr; uniform mat3 normalMatrix; uniform float uRoll; uniform sampler2D uBoden,uBeton,uSchaum,uWasser; const float UM=${UMFANG.toFixed(5)};
vec3 rOrt(){ float a=atan(vRad.z,vRad.y), b=atan(-vRad.z,-vRad.y)+3.14159265; return vec3(vRad.x,length(vRad.yz)-30.,(fwidth(a)<=fwidth(b)+1e-5?a:b)*30.); }
vec3 inLok(vec3 n){ vec2 u=vRad.yz/length(vRad.yz); return vec3(n.x,dot(n.yz,u),n.z*u.x-n.y*u.y); }
vec3 inRad(vec3 l){ vec2 u=vRad.yz/length(vRad.yz); return vec3(l.x,l.y*u.x-l.z*u.y,l.y*u.y+l.z*u.x); }
vec3 inSicht(vec3 n){ float a=-atan(vRad.z,vRad.y)*uRoll,c=cos(a),s=sin(a); return normalize(normalMatrix*vec3(n.x,n.y*c-n.z*s,n.y*s+n.z*c)); }
// Relief: Gefälle einer Kachel aus Nachbarwerten
vec4 gx(sampler2D t,vec2 u,vec2 e){ return texture2D(t,u+e)-texture2D(t,u-e); }
`;
// Beton, Stahl, Fahrbahn: ein Stoff, gesteuert über Rauheit, Metall und Bauart
export const BAU = {
  kopf: `varying vec2 vStoff, vArt; float linie(float x,float b){ float w=fwidth(x)+1e-5; return smoothstep(b+w,b-w*.3,abs(x)); } float fuge(float x,float p,float b){ x=abs(fract(x/p+.5)-.5)*p; float w=fwidth(x)+1e-5; return smoothstep(b+w,b-w*.3,x)*clamp(b*2.5/w,0.,1.); }`,
  farbe: (fest) => `
    vec3 o=${fest ? 'vRad' : 'rOrt()'}, nl=normalize(${fest ? 'vNr' : 'inLok(vNr)'}), an=abs(nl); float art=floor(vArt.x+.5), rauhB=vStoff.x; vec3 re=vec3(0.);
    vec2 uB=an.y>.6?vec2(o.x*(40./UM),o.z*(40./UM)):an.x>.6?vec2(o.y*.212,o.z*(40./UM)):vec2(o.x*.212,o.y*.212); if(${fest ? 'true' : 'false'}) uB*=.5;
    vec4 bt=texture2D(uBeton,uB), bg=texture2D(uBeton,uB*.25+.3); float istB=smoothstep(.72,.86,rauhB);
    float d1=texture2D(uBeton,uB+vec2(.0014,0.)).b-bt.b, d2=texture2D(uBeton,uB+vec2(0.,.0014)).b-bt.b; re=(an.y>.6?vec3(d1,0.,d2):an.x>.6?vec3(0.,d1,d2):vec3(d1,d2,0.))*(1.1*istB+.12);
    float unten=smoothstep(.5,.0,an.y); // Regenfahnen an stehenden Flächen
    float fahne=texture2D(uSchaum,${fest ? 'vec2((o.x+o.z)*.11,.3)' : 'vec2(o.z*(22./UM),.3)'}).a;
    float bs=(.52+.86*bt.r)*(.72+.52*bg.g)*mix(1.,.62+.62*fahne,unten*.7); diffuseColor.rgb*=mix(.93+.12*bg.r,${fest ? 'mix(1.,bs,.5)' : 'bs'},istB);
    if(art==1.){ float q=vArt.y, sF=o.z, ab=abs(q); vec4 a1=texture2D(uBeton,vec2(o.x*(80./UM),sF*(80./UM))), a2=texture2D(uBeton,vec2(o.x*(9./UM)*2.,sF*(9./UM))), a3=texture2D(uBeton,vec2(o.x*(50./UM)+.4,sF*(6./UM)));
      float spur=0.; for(int i=0;i<2;i++){ float m=i==0?.34:1.; spur+=exp(-pow((abs(ab-m)-.19)*13.,2.)); }
      vec3 teer=vec3(.105,.108,.112)*(.62+.8*a1.a)*(.72+.6*a2.g); teer*=1.-.2*spur*(.5+.8*a3.r); teer*=1.+.22*smoothstep(.45,.65,a3.g)-.1; 
      float fl=step(.80,fract(sin(floor(sF/2.355+.2)*43.7+floor(q*1.51+7.)*17.3)*911.)); vec2 fq=vec2(fract(sF/2.355+.2),fract(q*1.51+7.)); float rd=max(abs(fq.x-.5)-.27,abs(fq.y-.5)-.36); teer=mix(teer,vec3(.062,.064,.068)*(.7+.6*a1.a),fl*smoothstep(.02,.0,rd)); teer*=1.-.55*fl*smoothstep(.022,.0,abs(rd)); // Flicken mit Bitumenrand
      teer*=1.-.4*fuge(sF,UM/20.,.012); teer=mix(teer,teer*.6+vec3(.05,.047,.04),smoothstep(1.22,1.4,ab)*.8);
      float ab2=smoothstep(.12,.5,a1.a*.55+a2.r*.75-.18)*.9; float weiss=linie(ab-.67,.021)*step(fract(sF/(UM/150.)),.46), gelb=max(linie(ab-.034,.0135),linie(ab-1.235,.016));
      teer=mix(teer,vec3(.70,.70,.66),weiss*ab2); teer=mix(teer,vec3(.72,.44,.045),gelb*ab2); diffuseColor.rgb=teer; rauhB=.86-.16*spur; float e1=texture2D(uBeton,vec2(o.x*(80./UM)+.0014,sF*(80./UM))).a-a1.a, e2=texture2D(uBeton,vec2(o.x*(80./UM),sF*(80./UM)+.0014)).a-a1.a; re=vec3(e1,0.,e2)*.5; }
    if(art==2.){ float f=max(fuge(o.x+.1,1.225,.011),fuge(o.z,UM/150.,.011)); vec4 kt=texture2D(uBeton,vec2(o.x*(3./UM)*3.,o.z*(11./UM))); float tafel=fract(sin(floor((o.x+.1)/1.225+.5)*12.7+floor(o.z/(UM/150.)+.5)*31.1)*437.); diffuseColor.rgb*=(.88+.2*tafel)*(1.-.62*f*an.y); diffuseColor.rgb*=1.-.3*smoothstep(.52,.68,kt.g)*an.y; }
    if(art==3.){ float f=fuge(o.z,UM/${fest ? '1000.' : '72.'},.016); diffuseColor.rgb*=1.-.6*f; re.z+=.0; }`,
  rau: 'roughnessFactor=clamp(rauhB+(.5-bt.r)*.16,.06,1.);', metall: 'metalnessFactor=vStoff.y;',
  normale: (fest) => `{ vec3 l=normalize(nl-re*2.2); normal=${fest ? 'normalize(normalMatrix*l)' : 'inSicht(inRad(l))'}; if(!gl_FrontFacing) normal=-normal; }`,
};
// Boden: Farbe der Ecke = Anteile (Gras, Kies, Fels), Rest ist Betonfläche
export const BODEN = {
  farbe: `
    vec3 o=rOrt(), nl=normalize(inLok(vNr)); float beton=clamp(1.-vColor.r-vColor.g-vColor.b,0.,1.);
    vec2 u1=vec2(o.x*(40./UM),o.z*(40./UM)), u2=vec2(o.x*.071+o.z*(3./UM),o.z*(13./UM)), eX=vec2(.0012,0.), eY=vec2(0.,.0012);
    vec4 b1=texture2D(uBoden,u1), b2=texture2D(uBoden,u2), dX=gx(uBoden,u1,eX), dZ=gx(uBoden,u1,eY);
    vec2 us=vec2(o.z*(34./UM),o.y*.30+o.x*.05), ux=vec2(o.x*.19,o.y*.30+o.z*(2./UM)), ut=u1*.7+.2; ut=vec2(o.x*.15,o.z*(28./UM)); vec3 tg=pow(abs(nl),vec3(3.)); tg/=tg.x+tg.y+tg.z;
    float fs=texture2D(uBoden,us).b*tg.x+texture2D(uBoden,ux).b*tg.z+texture2D(uBoden,ut).b*tg.y; vec4 fx=gx(uBoden,us,eX)*tg.x, fy=gx(uBoden,us,eY)*tg.x+gx(uBoden,ux,eY)*tg.z, fz=gx(uBoden,ux,eX)*tg.z, fa=gx(uBoden,ut,eX)*tg.y, fb=gx(uBoden,ut,eY)*tg.y;
    float steil=(1.-smoothstep(.54,.78,nl.y+(b2.a-.5)*.4+(b1.a-.5)*.14)); vec3 g=vec3(vColor.r*(1.-steil),vColor.g,vColor.b+vColor.r*steil);
    float moos=smoothstep(.72,.9,nl.y+(b1.r-.5)*.5)*smoothstep(.4,.56,b2.a+b1.a*.25-.1); g.r+=g.b*moos*.85; g.b*=1.-moos*.85;
    g*=vec3(.35+b1.r,.25+b1.g*1.2,.35+fs*1.3); g=pow(max(g,0.),vec3(2.2)); g/=g.r+g.g+g.b+1e-4;
    vec3 gr=mix(vec3(.060,.070,.020),vec3(.205,.215,.085),smoothstep(.25,.85,b1.r)); gr=mix(gr,gr*vec3(1.22,1.02,.95)+vec3(.012,.008,.004),smoothstep(.45,.75,b2.a)); gr*=.72+.6*b2.r; float loch=smoothstep(.56,.68,b2.g*.5+b1.a*.6); 
    vec3 ki=mix(vec3(.11,.092,.068),vec3(.46,.41,.33),b1.g)*(.75+.5*b2.g); gr=mix(gr,ki*.62,loch*.55); vec3 fe=mix(vec3(.085,.080,.072),vec3(.37,.365,.35),smoothstep(.10,.66,fs))*(.72+.5*b2.a);
    float nass=smoothstep(.16,-.02,o.y-.1*b2.a)*smoothstep(-6.4,-5.5,o.x)*(1.-beton); ki*=1.-.55*nass;
    vec3 erd=gr*g.r+ki*g.g+fe*g.b; vec4 bt=texture2D(uBeton,u1), bg=texture2D(uBeton,u2);
    float fu=max(fuge(o.x+.1,1.225,.012),fuge(o.z,UM/150.,.012)); float tafel=fract(sin(floor((o.x+.1)/1.225+.5)*12.7+floor(o.z/(UM/150.)+.5)*31.1)*437.); float reif=smoothstep(.5,.75,texture2D(uSchaum,vec2(o.x*.17+sin(o.z*.5)*.12,o.z*(4./UM))).a*(.6+.8*bg.g));
    vec3 be=vec3(.33,.335,.33)*(.55+.8*bt.r)*(.7+.55*bg.g)*(.9+.18*tafel)*(1.-.6*fu)*(1.-.3*reif); float bm=smoothstep(.35,.65,beton+(b1.g-.5)*.25);
    diffuseColor.rgb=mix(erd,be,bm); float rauhB=mix(mix(.96,.8,g.b),.82-.12*reif,bm); rauhB=mix(rauhB,.32,nass);
    vec3 re=vec3(dX.r*g.r+dX.g*g.g*1.2,0.,dZ.r*g.r+dZ.g*g.g*1.2)*1.5+vec3(fz.b+fa.b,fy.b,fx.b+fb.b)*g.b*3.; re*=1.-bm;`,
  rau: 'roughnessFactor=rauhB;', normale: 'normal=inSicht(inRad(normalize(nl-re)));',
};
export const LAUB = {
  vorne: 'varying float vTon; ', welle: '\n#ifdef USE_INSTANCING\nvTon=fract(sin(dot(instanceMatrix[3].xyz,vec3(12.9,78.2,37.7)))*4375.5);\n#endif\n',
  kopf: 'varying float vTon;',
  farbe: `{ vec2 px=vMapUv*vec2(textureSize(map,0)); float lod=.5*log2(max(dot(dFdx(px),dFdx(px)),dot(dFdy(px),dFdy(px)))+1e-6); diffuseColor.a=clamp(diffuseColor.a*(1.+max(0.,lod)*.2),0.,1.); }
    vec3 ton=mix(vec3(.72,.67,.58),vec3(.98,.82,.68),fract(vTon*7.3)); ton=mix(ton,vec3(.62,.65,.42),step(.80,vTon)*.6); diffuseColor.rgb*=ton*(1.02+.40*fract(vTon*13.1)); `,
  normale: 'normal=normalize(vNormal);',
  ende: `{ vec3 sL=directLight.direction; float hinten=pow(clamp(dot(normalize(vViewPosition),-sL)*.5+.5,0.,1.),2.); reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.05,1.,.32)*directLight.color*(.05+.16*hinten)*smoothstep(.55,-.5,dot(normal,sL))*.9; float krone=dot(normal,sL); reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.,.93,.66)*directLight.color*.16*smoothstep(.35,.95,krone); reflectedLight.directSpecular*=.35; reflectedLight.indirectSpecular*=.4; }`,
};

/* ====================================================================== Meer */
export const WOGE = /* glsl */`
uniform vec3 uSchiffe[3]; uniform float uSturm;
float kamm(float t){ return 2.*pow(.5+.5*sin(t),1.7)-.86; }
float huelle(float a){ float d=atan(sin(a-uSturm),cos(a-uSturm)); return smoothstep(-.44,-.16,d)*(1.-smoothstep(.05,.27,d)); }
float wog(float a,float x){ float z=uZeit, g=.7+.45*sin(a*11.+x*.35)+.25*sin(a*23.-x*.6+2.); float h=.085*kamm(a*26.+x*.55+z*1.0)+.05*kamm(a*47.-x*1.2+z*1.4)+.036*kamm(a*-78.+x*1.9+z*1.8)+.024*kamm(a*121.+x*2.6+z*2.2)+.017*kamm(a*-163.+x*3.9-z*2.5);
  h*=g; h+=.42*smoothstep(4.8,7.2,x)*(.6+.4*sin(a*17.+z*.4)); h+=huelle(a)*.5*exp(-pow((x-6.)*.7,2.)); h-=huelle(a)*.22*exp(-pow((x-3.6)*.9,2.));
  for(int i=0;i<3;i++){ float r=uSchiffe[i].z, l=atan(sin(a-uSchiffe[i].x),cos(a-uSchiffe[i].x))*30., ds=l*r, dx=abs(x-uSchiffe[i].y), v=6.7-ds; h+=(1.-uRoll)*exp(-dx*dx*.34)*min(l*l/62.,.66)*(1.-smoothstep(6.8,9.5,abs(l))); if(r==0.) continue; // Rumpf ist gerade, die See gewölbt: Wasser an Bug und Heck anheben
    h+=smoothstep(-.6,.5,v)*exp(-max(v,0.)*.17)*(.42*exp(-pow((dx-.42-v*.27)*2.1,2.))-.12*exp(-pow((dx-1.5-v*.27)*1.6,2.))); h+=.10*sin(ds*1.9)*exp(-dx*dx*.35)*smoothstep(5.6,7.5,-ds)*exp(-max(-ds-6.,0.)*.08); }
  return h; }
`;
export const MEER = {
  farbe: `
    vec3 o=rOrt(); float a=o.z/30., x=o.x, h=wog(a,x), e=.05; vec2 gf=vec2(wog(a,x+e)-h,wog(a+e/30.,x)-h)/e;
    vec2 z1=vec2(uZeit*.011,uZeit*.017); vec4 w1=texture2D(uWasser,vec2(x*.2122,o.z*(40./UM))+z1), w2=texture2D(uWasser,vec2(-o.z*(23./UM),x*.122)+z1.yx*.8+.37), w3=texture2D(uWasser,vec2(x*.637,o.z*(121./UM))-z1*2.6);
    float fern=length(vViewPosition), nah=1.-smoothstep(14.,90.,fern); vec2 kl=w1.xy*.075+vec2(w2.y,-w2.x)*.085+w3.xy*.034*nah;
    float schaum=0., gischt=0.;
    for(int i=0;i<3;i++){ float r=uSchiffe[i].z; if(r==0.) continue; float ds=atan(sin(a-uSchiffe[i].x),cos(a-uSchiffe[i].x))*30.*r, dx=abs(x-uSchiffe[i].y), v=6.8-ds;
      float arm=exp(-pow((dx-.5-v*.27)*(3.1/(1.+v*.08)),2.))*smoothstep(-.35,.4,v)*exp(-max(v,0.)*.13); float kiel=exp(-pow(dx*(.72-.02*min(-ds-6.,14.)),2.))*smoothstep(5.6,6.9,-ds)*exp(-max(-ds-6.,0.)*.055); float bord=exp(-pow(max(dx-1.32,0.)*3.2,2.))*(1.-smoothstep(5.6,7.,abs(ds)))*.55; float bugg=exp(-(dx*dx*2.2+pow(ds-6.5,2.)*2.6))*1.25; schaum+=arm*1.02+kiel*.9+bord+bugg*.9; }
    vec4 s1=texture2D(uSchaum,vec2(x*.2122,o.z*(40./UM))+kl*.035+z1*.4), s2=texture2D(uSchaum,vec2(-o.z*(17./UM),x*.09)+z1*.3);
    float hoch=w1.z*.55+w2.z*.45; float kr=smoothstep(.44,.60,hoch+h*.42)*smoothstep(.40,.66,s2.b); schaum+=kr*.62; float st=huelle(a)*smoothstep(2.6,5.6,x); schaum+=st*.5*s2.b+smoothstep(6.1,7.,x)*.55+smoothstep(-4.45,-4.9,x)*.75*(.6+.4*sin(o.z*.8+uZeit));
    schaum=clamp(schaum,0.,1.25); float netz=mix(.42,s1.r*.72+s1.g*.28,.35+.65*nah); float weissA=smoothstep(1.02-schaum,1.30-schaum,netz*.86+.12); weissA=max(weissA*(.55+.55*s1.g),smoothstep(.80,1.15,schaum+(s2.b-.5)*.5+(netz-.5)*.4)*(.5+.5*s1.g)); weissA=clamp(weissA,0.,1.); float milch=clamp(schaum,0.,1.)*.32;
    vec3 tiefB=vec3(.0055,.024,.060), hellB=vec3(.012,.085,.145); vec3 wa=mix(tiefB,hellB,smoothstep(-.18,.34,h)*.55+smoothstep(.25,.7,hoch)*.45); wa=mix(wa,vec3(.03,.21,.24),milch+st*.3*smoothstep(.1,.6,h));
    diffuseColor.rgb=mix(wa,vec3(.74,.79,.82)*(.68+.42*s1.g),weissA); float rauhB=mix(mix(.34,.11,nah),.85,weissA); vec3 nl=normalize(vec3(-gf.x-kl.x*(1.-weissA*.4),1.,-gf.y-kl.y*(1.-weissA*.4))); nl=normalize(nl+vec3(0.,.0,0.));`,
  rau: 'roughnessFactor=rauhB;', normale: 'normal=inSicht(inRad(nl));',
  ende: `{ vec3 vS=normalize(vViewPosition); float fr=pow(1.-clamp(dot(normal,vS),0.,1.),4.); reflectedLight.indirectSpecular*=vec3(.58,.80,1.); reflectedLight.directSpecular=min(reflectedLight.directSpecular,vec3(.6+2.9*nah)); float durch=clamp(.5-dot(normal,directLight.direction)*.5,0.,1.)*smoothstep(.0,.5,h); reflectedLight.directDiffuse+=vec3(.01,.10,.11)*durch*(1.-weissA)*directLight.color*.25; }`,
};
// Die große Welle vor dem Start: überhängender Querschnitt, uv.x = Weg vom Fuß bis zur Lippe, uv.y = Stärke
export function welle(start, fein) {
  const pkt = [[2.6, -0.32], [3.7, -0.16], [4.7, 0.12], [5.6, 0.62], [6.2, 1.25], [6.5, 1.95], [6.42, 2.55], [6.0, 2.98], [5.4, 3.1], [4.85, 2.92], [4.5, 2.56], [4.42, 2.25]], r = wuerfel(5), nu = fein ? 64 : 40, nv = fein ? 190 : 110, p = [], u = [], idx = [];
  const kurve = (w) => { const k = w * (pkt.length - 1), i = Math.min(pkt.length - 2, Math.floor(k)), f = k - i, P = (j) => pkt[klemme(j, 0, pkt.length - 1)], c = (n) => { const [a, b, d, e] = [P(i - 1)[n], P(i)[n], P(i + 1)[n], P(i + 2)[n]]; return b + 0.5 * f * (d - a + f * (2 * a - 5 * b + 4 * d - e + f * (3 * (b - d) + e - a))); }; return [c(0), c(1)]; };
  const st = (a, b, x) => { const t = klemme((x - a) / (b - a)); return t * t * (3 - 2 * t); }, ph = r() * 6;
  for (let j = 0; j <= nv; j++) {
    const d = mix(-0.43, 0.27, j / nv), a = start + d, s = d * 30, A = st(-0.43, -0.12, d) * (1 - st(0.07, 0.27, d)) * (0.93 + 0.07 * Math.sin(s * 1.7 + ph)), roll = st(0.35, 0.95, A);
    for (let i = 0; i <= nu; i++) { const w = i / nu; let [x, h] = kurve(w); const o = Math.max(0, w - 0.45) / 0.55, xs = Math.max(x, 5.4 + 1.6 * w); x = mix(xs, x, roll); h = h * A - 0.34 * (1 - A); const z = o * o; x += z * (0.16 * Math.sin(s * 2.1) + 0.1 * Math.sin(s * 5.3 + 1) + 0.05 * Math.sin(s * 11)); h += z * A * (0.12 * Math.sin(s * 1.3 + 2) + 0.07 * Math.sin(s * 4.4) + 0.05 * Math.sin(s * 9.7 + w * 8)); p.push(x, (30 + h) * Math.cos(a), (30 + h) * Math.sin(a)); u.push(w, A); if (i < nu && j < nv) { const q = j * (nu + 1) + i, t = q + nu + 1; idx.push(q, t, q + 1, q + 1, t, t + 1); } }
  }
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(p), 3)); g.setAttribute('uv', new BufferAttribute(new Float32Array(u), 2)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
export const BRANDUNG = {
  farbe: `
    vec3 o=rOrt(), nl=normalize(inLok(vNr)); if(!gl_FrontFacing) nl=-nl; float w=vArt.x, A=vArt.y; float zug=uZeit*.05;
    vec4 s2=texture2D(uSchaum,vec2(o.z*(19./UM)+w*.12,w*.42-zug*.6)); float zieh=(s2.b-.5)*.10; vec4 w1=texture2D(uWasser,vec2(o.z*(30./UM)+w*.2,w*.42-zug)), w2=texture2D(uWasser,vec2(o.z*(52./UM)+.2,w*.3-zug*1.5));
    // Schaumfäden: stark in Laufrichtung gezogen, in drei Feinheiten, durch grobe Flecken unterbrochen
    vec4 f1=texture2D(uSchaum,vec2(o.z*(74./UM)+w*.35+zieh,w*.38-zug)), f2=texture2D(uSchaum,vec2(o.z*(171./UM)+w*.6+zieh*2.2,w*.62-zug*1.6)), f3=texture2D(uSchaum,vec2(o.z*(340./UM)+w*.9+zieh*3.,w*1.7-zug*2.4)), s1=texture2D(uSchaum,vec2(o.z*(120./UM),w*5.2-zug));
    float faden=smoothstep(.80,.99,1.-abs(2.*f1.b-1.))*.75+smoothstep(.74,.98,1.-abs(2.*f2.b-1.))*.26+smoothstep(.86,1.,1.-abs(2.*f3.b-1.))*.10*smoothstep(.35,.75,s2.b+.3*w), fleck=smoothstep(.44,.66,s2.b+.35*(f1.a-.5)+.18*w), korn=clamp(.66+.34*s1.g+.5*(f3.b-.5)+.5*(f2.b-.5),.45,1.08);
    float lippe=smoothstep(.66,.86,w+.16*(s2.b-.5)+.20*(f2.b-.5)+.14*(f3.b-.5)+.05*(s1.g-.5)), fuss=smoothstep(.20,.0,w+.10*(f1.b-.5));
    float weissA=clamp(max(lippe*(.86+.2*f3.b),max(faden*(.05+.95*fleck)*smoothstep(.04,.5,w)*(.5+.6*w),fuss*.5*smoothstep(.42,.72,f2.b*.6+.4*f1.b+.25*(s1.r-.3)))),0.,1.); weissA*=smoothstep(.0,.25,A);
    vec3 tief=vec3(.006,.045,.075), tk=vec3(.03,.27,.27); vec3 wa=mix(tief,tk,smoothstep(.12,.62,w)*A); wa*=.85+.3*w1.z+.25*(f1.b-.5); diffuseColor.rgb=mix(wa,vec3(.90,.94,.95)*korn,weissA); float rauhB=mix(.14,.9,weissA);
    vec2 kl=(w1.xy*.05+w2.xy*.02); nl=normalize(nl+vec3(kl.y*.5,kl.y*.4,-kl.x)*(1.-.5*weissA)); if(w>.985-.07*f2.b-.05*f3.b) discard;`,
  rau: 'roughnessFactor=rauhB;', normale: 'normal=inSicht(inRad(nl));',
  ende: `{ float g=smoothstep(.2,.62,w)*(1.-smoothstep(.74,.95,w))*A*(1.-weissA*.85); totalEmissiveRadiance+=vec3(.018,.20,.19)*g*(.55+.7*w1.z); }`,
};

/* ====================================================================== Wolken: echter Rauminhalt, Strahl für Strahl */
const WOLKE = (schritte, flieger) => /* glsl */`
precision highp float; precision highp sampler3D; varying vec2 v; uniform sampler2D uTiefe; uniform sampler3D uKorn; uniform mat4 uProjInv,uZuRad; uniform vec3 uAuge,uSonne,uOben,uFahneA[2],uFahneB[2]; uniform vec2 uNF; uniform float uRoll,uZeit,uSturm,uRuhe,uFahne,uHoch; uniform vec4 uFlug[4]; uniform vec3 uFlugS[4];
layout(location=1) out vec4 aTiefe; const float R=30.,UM=${UMFANG.toFixed(5)};
float ti(vec2 u){ float z=texture2D(uTiefe,u).x*2.-1.; return 2.*uNF.x*uNF.y/(uNF.y+uNF.x-z*(uNF.y-uNF.x)); }
float gK,gQ;
vec3 bahn(vec3 p){ if(gK<.002) return vec3(p.x,p.y-R,p.z); float y=p.y-(R-gQ), l=length(vec2(y,p.z)); return vec3(p.x,l-gQ,atan(p.z,y)*gQ); }
float hue(float a,float von,float b0,float b1,float b2,float b3){ float d=atan(sin(a-von),cos(a-von)); return smoothstep(b0,b1,d)*(1.-smoothstep(b2,b3,d)); }
float gH;
// Abstandsartiges Feld: > 0 in der Wolke. Köpfe in vier Größen, dazu Kamm über der Welle und Schweif am Flugzeug
float feld(vec3 q,float fein){
  float a=q.z/R; vec4 n=texture(uKorn,vec3(q.x+.4*sin(a*6.),q.y*1.05-uZeit*.012,q.z)*(15./UM)); float m=texture(uKorn,vec3(q.x*.021+.13,.37,q.z*(4./UM))).a;
  float sturm=hue(a,uSturm,-.62,-.2,.10,.34), land=smoothstep(6.4,4.2,q.x)*(1.-.8*smoothstep(1.5,3.,q.y)*sturm), ruhig=hue(a,uRuhe,-.30,-.12,.16,.34), xj=q.x+(n.a-.5)*2.6+(m-.5)*3.2, rand=smoothstep(6.3,9.4,xj)*(1.-smoothstep(15.4,18.15,q.x)); float seitlich=smoothstep(18.35,17.7,q.x);
  float H=-.75+rand*(.55+2.7*smoothstep(.28,.72,m))*(1.-.55*ruhig)+.75*smoothstep(6.6,8.2,xj); gH=max(H,.4)+.8;
  float f=H-q.y+1.5*n.r+.62*n.g-.5; 
  if(sturm>0.){ vec2 k=vec2(q.x-8.1-.6*(n.a-.5),q.y-2.3*sturm); float kf=(.7+.5*sturm)*sturm-length(k*vec2(.6,.8))+1.15*n.r+.5*n.g-.6; f=max(f,kf); float frei=q.x-(7.75-2.3*smoothstep(4.3,5.4,q.y))+1.3*(n.r-.45)+.8*(n.g-.45); f=mix(f,min(f,frei*1.3),smoothstep(.1,.5,sturm)); }
  f-=land*2.6;
  if(uFahne>0.) for(int i=0;i<2;i++){ vec3 d=uFahneB[i]-uFahneA[i], w=q-uFahneA[i]; float t=clamp(dot(w,d)/dot(d,d),0.,1.); w-=d*t; w.x+=.25*t*sin(t*9.+float(i)*2.); float r=mix(.02,1.15,t*t*.6+t*.4)*uFahne; f=max(f,r-length(w)+(.55*n.r+.35*n.g-.38)*(.25+t)); }
  f=min(f,(seitlich-1.)*2.+f*seitlich);
  if(f>-.55&&fein>0.){ vec4 d=texture(uKorn,(vec3(q.x,q.y-uZeit*.02,q.z)+n.a*.35)*(61./UM)); f+=fein*(.42*d.r+.24*d.g+.13*d.b-.33); }
  return f; }
// Schlagschatten der Flugzeuge: Umriss von Rumpf, Flügeln und Leitwerk, in Richtung Sonne auf die Wolke gerechnet
float flugschatten(vec3 q){ float s=0.; for(int i=0;i<${flieger};i++){ vec3 p=q-uFlug[i].xyz, l=uFlugS[i]; if(p.y>.3||abs(p.z)>16.) continue; float t=max(-p.y,0.)/max(l.y,.12); vec2 h=p.xz+l.xz*t; float c=cos(uFlug[i].w),n=sin(uFlug[i].w); h=vec2(c*h.x-n*h.y,n*h.x+c*h.y); float w=.10+t*.07, u=abs(h.x), e=clamp(u/5.05,0.,1.);
    float vo=1.62-2.4*e, ti=mix(2.2,.5,sqrt(e)), fl=smoothstep(vo+w,vo-w,h.y)*smoothstep(vo-ti-w,vo-ti+w,h.y)*smoothstep(5.1+w,5.1-w,u), hv=-3.7-.55*u, hl=smoothstep(hv+w,hv-w,h.y)*smoothstep(hv-.8-w,hv-.8+w,h.y)*smoothstep(1.95+w,1.95-w,u), ru=smoothstep(.6+w,.6-w,u)*smoothstep(4.9+w,4.6-w,h.y)*smoothstep(-5.-w,-4.6+w,h.y); s=max(s,max(fl,max(hl,ru))); } return s; }
void main(){
  vec4 e=uProjInv*vec4(v*2.-1.,1.,1.); vec3 vs=normalize(e.xyz/e.w); vec3 rd=normalize((uZuRad*vec4(vs,0.)).xyz), ro=uAuge; float szene=ti(v)/max(-vs.z,.01); gl_FragColor=vec4(0.); aTiefe=vec4(0.);
  gK=1.-uRoll; gQ=R/max(gK,.002); float t0=.0,t1=szene; 
  float xa=(4.1-ro.x)/rd.x, xb=(18.45-ro.x)/rd.x; t0=max(t0,min(xa,xb)); t1=min(t1,max(xa,xb));
  if(gK<.002){ float ya=(R+uHoch-ro.y)/rd.y, yb=(R+.0-ro.y)/rd.y; t0=max(t0,min(ya,yb)); t1=min(t1,max(ya,yb)); }
  else { vec2 o2=vec2(ro.y-(R-gQ),ro.z), d2=rd.yz; float A=dot(d2,d2), B=dot(o2,d2), Ca=dot(o2,o2)-(gQ+uHoch)*(gQ+uHoch), D=B*B-A*Ca; if(D<0.) return; D=sqrt(D); t0=max(t0,(-B-D)/A); t1=min(t1,(-B+D)/A); float Ci=dot(o2,o2)-gQ*gQ, E=B*B-A*Ci; if(E>0.){ E=(-B-sqrt(E))/A; if(E>0.) t1=min(t1,E+.02); } }
  if(t1<=t0) return;
  float wurf=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))), korn=clamp(t0*.0016,.0,.09), fein=1.-smoothstep(60.,150.,t0)*.45, t=t0+wurf*(.05+korn), alpha=0., summe=0.; vec3 farb=vec3(0.), c=vec3(.5); bool neu=true;
  for(int i=0;i<${schritte};i++){ if(t>=t1||alpha>.965) break; vec3 p=ro+rd*t, q=bahn(p); float f=feld(q,fein);
    if(f<.0){ t+=max(-f*.5,.045+korn*.7); neu=true; continue; }
    float dt=${schritte < 50 ? '.095' : '.08'}+korn, dicht=smoothstep(0.,.34,f), a1=(1.-exp(-dicht*dt*15.))*smoothstep(0.,.25,szene-t+.02);
    if(a1>.004){ if(neu||(1.-alpha)*a1>.07){ neu=false; float s=0.; // Licht nur dort neu rechnen, wo man es sieht
      s+=max(feld(bahn(p+uSonne*.14),fein),0.)*.9; s+=max(feld(bahn(p+uSonne*.42),fein*.6),0.)*.8; s+=max(feld(bahn(p+uSonne*1.05),0.),0.)*.75; 
      float licht=exp(-s*2.6)*(1.-.82*flugschatten(q)), tal=clamp((q.y+.25)/gH,0.,1.), offen=exp(-max(feld(bahn(p+uOben*.35),0.),0.)*1.15); c=vec3(1.0,.95,.875)*(licht*.60)+mix(vec3(.11,.155,.22),vec3(.29,.34,.405),offen)*(.34+.62*tal); }
      farb+=(1.-alpha)*a1*c; summe+=(1.-alpha)*a1*t; alpha+=(1.-alpha)*a1; }
    t+=dt*(1.-.35*dicht); }
  if(alpha<.003) return; float zt=summe/alpha*max(-vs.z,.01); gl_FragColor=vec4(farb,alpha); aTiefe=vec4(zt,0.,0.,1.); }`;

/* ====================================================================== Nachbild: Verdeckung, Wolken, Dunst, Unschärfe, Lichthof, Farbe */
const TZ = 'uniform sampler2D d; uniform vec2 uNF; float tz(vec2 u){ float z=texture2D(d,u).x*2.-1.; return 2.*uNF.x*uNF.y/(uNF.y+uNF.x-z*(uNF.y-uNF.x)); }';
export function nachbild(gl, klein, T, grund) {
  const male = maler(gl), ziel = new WebGLRenderTarget(4, 4, { type: HalfFloatType, samples: 4, depthTexture: new DepthTexture(4, 4) }), halb = (o = {}) => new WebGLRenderTarget(4, 4, { type: HalfFloatType, depthBuffer: false, ...o });
  const wz = halb({ count: 2 }), ao1 = halb({ type: UnsignedByteType }), ao2 = halb({ type: UnsignedByteType }), misch = halb(), blur = halb(), gl1 = halb(), gl2 = halb(), fert = halb({ type: UnsignedByteType }); wz.textures[1].minFilter = wz.textures[1].magFilter = NearestFilter;
  const NF = { value: new Vector2(0.5, 700) }, d = { value: ziel.depthTexture }, mat = (f, u, x = {}) => new ShaderMaterial({ vertexShader: ECKE, fragmentShader: f, uniforms: u, depthTest: false, depthWrite: false, ...x });
  const mW = mat(WOLKE(klein ? 44 : 64, klein ? 2 : 4), { uFlug: { value: [0, 1, 2, 3].map(() => new Vector4()) }, uFlugS: { value: [0, 1, 2, 3].map(() => new Vector3()) }, uTiefe: d, uKorn: { value: T.korn }, uNF: NF, uProjInv: { value: new Matrix4() }, uZuRad: { value: new Matrix4() }, uAuge: { value: new Vector3() }, uSonne: { value: new Vector3() }, uOben: { value: new Vector3() }, uFahneA: { value: [new Vector3(), new Vector3()] }, uFahneB: { value: [new Vector3(), new Vector3()] }, uRoll: { value: 0 }, uZeit: { value: 0 }, uSturm: { value: 0 }, uRuhe: { value: 0 }, uFahne: { value: 0 }, uHoch: { value: 4.6 } });
  const mA = mat(`precision highp float; varying vec2 v; ${TZ} uniform vec4 uP; uniform float uR; vec3 ort(vec2 u){ float z=tz(u); return vec3((u*2.-1.+uP.zw)*z/uP.xy,-z); }
    void main(){ vec3 p=ort(v); if(-p.z>400.){ gl_FragColor=vec4(1.); return; } vec2 px=1./vec2(textureSize(d,0)); vec3 l=p-ort(v-vec2(px.x*1.5,0.)), r=ort(v+vec2(px.x*1.5,0.))-p, u=p-ort(v-vec2(0.,px.y*1.5)), o=ort(v+vec2(0.,px.y*1.5))-p; vec3 n=normalize(cross(abs(l.z)<abs(r.z)?l:r,abs(u.z)<abs(o.z)?u:o));
      ivec2 k=ivec2(gl_FragCoord.xy)&3; float w=float((k.x*5+k.y*7+(k.x^k.y)*3)&15)/16., s=0.; float rad=uR; vec2 g=rad*uP.xy*.5/-p.z; g*=min(1.,.16/max(g.y,1e-4));
      for(int i=0;i<${klein ? 12 : 18};i++){ float f=(float(i)+w)/${klein ? '12.' : '18.'}, a=f*18.85+w*6.283; vec3 q=ort(v+vec2(cos(a),sin(a))*g*(.06+.94*f*f))-p; float l2=dot(q,q); s+=max(0.,dot(q,n)-.012-.0012*-p.z)/(l2/rad*1.6+.03*rad)*smoothstep(rad*rad*1.3,rad*rad*.3,l2); }
      gl_FragColor=vec4(clamp(1.-s*${klein ? '.135' : '.09'},0.,1.)); }`, { d, uNF: NF, uP: { value: new Vector4() }, uR: { value: 1 } });
  const mAb = mat(`precision highp float; varying vec2 v; ${TZ} uniform sampler2D b; void main(){ float z=tz(v),s=0.,g=0.; vec2 px=1./vec2(textureSize(b,0)); for(int y=-2;y<2;y++) for(int x=-2;x<2;x++){ vec2 u=v+(vec2(x,y)+.5)*px; float w=1./(.004+abs(tz(u)-z)/z); s+=texture2D(b,u).r*w; g+=w; } gl_FragColor=vec4(s/g); }`, { d, uNF: NF, b: { value: ao1.texture } });
  // Zusammensetzen: alles linear, Alpha = Entfernung fürs Objektiv
  const mM = mat(`precision highp float; varying vec2 v; ${TZ} uniform sampler2D b,ao,wf,wt; uniform vec2 uNebel; uniform vec3 uGrund;
    vec3 wand(vec2 u){ float o=smoothstep(.35,1.,u.y), m=exp(-pow((u.y-.36)*2.6,2.)); vec3 c=uGrund*(1.-.055*o*vec3(1.25,1.,.8))+uGrund*.028*m; return c; }
    void main(){ float z=tz(v); vec3 g=wand(v); vec4 s=texture2D(b,v); vec3 c=s.rgb; if(z>600.){ vec2 px=1.5/vec2(textureSize(d,0)); float zn=min(min(tz(v+px),tz(v-px)),min(tz(v+vec2(px.x,-px.y)),tz(v+vec2(-px.x,px.y)))); c=mix(clamp(c+g-uGrund,vec3(0.),g*1.01),g,zn>600.?1.:smoothstep(uNebel.x,uNebel.y,zn)); } else { float a=texture2D(ao,v).r; float hell=dot(c,vec3(.3,.6,.1)); c*=mix(vec3(1.),mix(vec3(.30,.35,.46),vec3(.72,.76,.82),smoothstep(.5,1.4,hell)),1.-a); c=mix(c,g,smoothstep(uNebel.x,uNebel.y,z)); }
      vec2 gr=vec2(textureSize(wf,0)), p=v*gr-.5, i=floor(p), f=p-i; vec4 w=vec4(0.); float wz=0.,k=0.; for(int y=0;y<2;y++) for(int x=0;x<2;x++){ vec2 u=(i+vec2(x,y)+.5)/gr; float dz=tz(u), e=(x==0?1.-f.x:f.x)*(y==0?1.-f.y:f.y)*1./(1.+80.*abs(dz-z)/z)+1e-5; vec4 q=texture2D(wf,u); w+=q*e; wz+=texture2D(wt,u).r*q.a*e; k+=e; }
      if(k<.12) for(int n=0;n<8;n++){ vec2 u=v+vec2(cos(float(n)*.7854),sin(float(n)*.7854))*1.6/gr; u=(floor(u*gr)+.5)/gr; float e=.12/(1.+80.*abs(tz(u)-z)/z); vec4 q=texture2D(wf,u); w+=q*e; wz+=texture2D(wt,u).r*q.a*e; k+=e; } // schmale Lücken zwischen zwei Kanten: weiter außen nach gleicher Tiefe suchen
      wz/=max(w.a,1e-5); w/=k;
      if(w.a>.002){ vec3 wc=mix(w.rgb/w.a,g,smoothstep(uNebel.x,uNebel.y,wz)); c=mix(c,wc,w.a); z=mix(z,wz,smoothstep(.35,.75,w.a)); } gl_FragColor=vec4(min(c,vec3(5.)),min(z,2000.)); }`, { d, uNF: NF, b: { value: ziel.texture }, ao: { value: ao2.texture }, wf: { value: wz.textures[0] }, wt: { value: wz.textures[1] }, uNebel: { value: new Vector2(50, 100) }, uGrund: { value: grund } });
  const KREIS = 'uniform float uF,uS; float kreis(float z){ if(z>600.) return 0.; float k=(z-uF)/z; return sign(k)*clamp((abs(k)-.07)*1.9*uS,0.,1.); }';
  const U = { uF: { value: 30 }, uS: { value: 0 }, uG: { value: 0.02 }, uAr: { value: 1 } }, tap = klein ? 24 : 38;
  const mB = mat(`precision highp float; varying vec2 v; uniform sampler2D b; uniform float uG,uAr; ${KREIS} vec4 hol(vec2 u){ ivec2 g=textureSize(b,0); return texelFetch(b,clamp(ivec2(u*vec2(g)),ivec2(0),g-1),0); } void main(){ vec4 m=hol(v); float c=kreis(m.a), ac=abs(c); vec3 s=m.rgb; float g=1., n=ac; float w=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.283;
      if(uS>.01) for(int i=1;i<${tap};i++){ float r=pow(float(i)/${tap}.,.72), a=float(i)*2.39996+w*.12; vec4 q=hol(v+vec2(cos(a)*uAr,sin(a))*r*uG); float k=abs(kreis(q.a)); if(q.a>m.a*1.02) k=ac; float e=smoothstep(r-.1,r+.1,k)*smoothstep(.05,.15,k); s+=mix(s/g,q.rgb,e); g+=1.; if(q.a<m.a) n+=0.; n=max(n,e*k*step(q.a,m.a*.99)*(1.-r*.35)); } gl_FragColor=vec4(s/g,n); }`, { b: { value: misch.texture }, ...U });
  const mH = mat(`precision highp float; varying vec2 v; uniform sampler2D b; uniform vec2 uD; uniform float uE; void main(){ vec3 s=vec3(0.); float g=0.; for(int i=-5;i<=5;i++){ float w=exp(-float(i*i)*.09); vec3 c=texture2D(b,v+uD*float(i)).rgb; if(uE>0.){ float l=max(c.r,max(c.g,c.b)); c*=smoothstep(uE,uE+.6,l); } s+=min(c,vec3(3.))*w; g+=w; } gl_FragColor=vec4(s/g,1.); }`, { b: { value: null }, uD: { value: new Vector2() }, uE: { value: 0 } });
  const mE = mat(`precision highp float; varying vec2 v; uniform sampler2D b,u,h; uniform float uZeit; ${KREIS}
    vec3 ton(vec3 c){ const float s=.88; float p=max(c.r,max(c.g,c.b)); if(p<s) return c; float d=1.-s, n=1.-d*d/(p+d-s); c*=n/p; return mix(vec3(n),c,1./(.12*(p-n)+1.)); }
    void main(){ vec4 m=texture2D(b,v), q=texture2D(u,v); { vec2 hp=1.15/vec2(textureSize(u,0)); vec4 a=vec4(0.); a+=texture2D(u,v+hp*vec2(1.,.35)); a+=texture2D(u,v+hp*vec2(-1.,-.35)); a+=texture2D(u,v+hp*vec2(-.35,1.)); a+=texture2D(u,v+hp*vec2(.35,-1.)); a*=.25; vec4 a2=texture2D(u,v+hp*vec2(1.7,1.7))+texture2D(u,v+hp*vec2(-1.7,1.7))+texture2D(u,v+hp*vec2(1.7,-1.7))+texture2D(u,v-hp*1.7); vec4 w=q*.25+a*.45+a2*.075; q=mix(q,w,smoothstep(.1,.45,max(q.a,abs(kreis(m.a))))); } float k=max(abs(kreis(m.a)),q.a); vec3 c=mix(m.rgb,q.rgb,uS>.01?smoothstep(.05,.22,k):0.); if(k<.05&&m.a<600.){ vec2 px=1./vec2(textureSize(b,0)); vec4 n1=texture2D(b,v+vec2(px.x,0.)),n2=texture2D(b,v-vec2(px.x,0.)),n3=texture2D(b,v+vec2(0.,px.y)),n4=texture2D(b,v-vec2(0.,px.y)); if(max(max(n1.a,n2.a),max(n3.a,n4.a))<m.a*1.04){ vec3 n=n1.rgb+n2.rgb+n3.rgb+n4.rgb; c=max(c+clamp((c-n*.25)*.4,-c*.10-.004,c*.10+.004),0.); } }
      c+=texture2D(h,v).rgb*.085; float l=dot(c,vec3(.25,.65,.1)); float dk=smoothstep(.55,.0,l); c=mix(c,c*c*1.6+c*.42,dk*.45); c=mix(vec3(dot(c,vec3(.25,.65,.1))),c,1.+.10*dk); c+=vec3(-.0012,.0004,.0030)*dk; c=ton(max(c,0.));
      gl_FragColor=sRGBTransferOETF(vec4(c,1.)); gl_FragColor.a=dot(gl_FragColor.rgb,vec3(.3,.59,.11)); }`, { b: { value: misch.texture }, u: { value: blur.texture }, h: { value: gl2.texture }, uZeit: { value: 0 }, ...U });
  // Kantenglättung: Stufen entlang der Kante verschleifen, dazu feines Korn
  const mK = mat(`precision highp float; varying vec2 v; uniform sampler2D b; uniform float uZeit; void main(){ vec2 px=1./vec2(textureSize(b,0)); vec4 m=texture2D(b,v); float n=texture2D(b,v+vec2(0.,px.y)).a, s=texture2D(b,v-vec2(0.,px.y)).a, o=texture2D(b,v+vec2(px.x,0.)).a, w=texture2D(b,v-vec2(px.x,0.)).a, h=max(m.a,max(max(n,s),max(o,w))), t=min(m.a,min(min(n,s),min(o,w))), sp=h-t; vec3 c=m.rgb;
      if(sp>max(.035,h*.07)){ float no=texture2D(b,v+px).a, sw=texture2D(b,v-px).a, nw=texture2D(b,v+vec2(-px.x,px.y)).a, so=texture2D(b,v+vec2(px.x,-px.y)).a; bool quer=abs(n+s-2.*m.a)*2.+abs(no+so-2.*o)+abs(nw+sw-2.*w)>=abs(o+w-2.*m.a)*2.+abs(no+nw-2.*n)+abs(so+sw-2.*s);
        float a1=quer?s:w, a2=quer?n:o; bool minus=abs(a1-m.a)>=abs(a2-m.a); float g=.25*max(abs(a1-m.a),abs(a2-m.a)), len=quer?px.y:px.x; if(minus) len=-len; float mit=.5*((minus?a1:a2)+m.a); vec2 u=v; if(quer) u.y+=len*.5; else u.x+=len*.5; vec2 st=quer?vec2(px.x,0.):vec2(0.,px.y);
        float d1=0.,d2=0.,e1=0.,e2=0.; vec2 u1=u,u2=u; for(int i=0;i<9;i++){ float k=i<3?1.:i<6?1.5:3.; if(abs(e1)<g){ u1-=st*k; e1=texture2D(b,u1).a-mit; } if(abs(e2)<g){ u2+=st*k; e2=texture2D(b,u2).a-mit; } }
        d1=quer?v.x-u1.x:v.y-u1.y; d2=quer?u2.x-v.x:u2.y-v.y; bool nah1=d1<d2; float e=nah1?e1:e2; float vers=((m.a-mit<0.)!=(e<0.))?.5-min(d1,d2)/(d1+d2):0.; float mi=(2.*(n+s+o+w)+no+sw+nw+so)/12., sub=smoothstep(0.,1.,clamp(abs(mi-m.a)/sp,0.,1.)); vers=max(vers,sub*sub*.55); vec2 z=v; if(quer) z.y+=vers*len; else z.x+=vers*len; c=texture2D(b,z).rgb; }
      float ko=fract(sin(dot(gl_FragCoord.xy+fract(uZeit)*61.,vec2(12.9898,78.233)))*43758.5453)-.5; gl_FragColor=vec4(c+ko*.010,1.); }`, { b: { value: fert.texture }, uZeit: { value: 0 } });
  const umk = new Matrix4();
  return {
    ziel, wolke: mW.uniforms,
    groesse(b, h) { ziel.setSize(b, h); misch.setSize(b, h); fert.setSize(b, h); const g = (o, k) => o.setSize(Math.max(2, Math.round(b * k)), Math.max(2, Math.round(h * k))); g(wz, klein ? 0.45 : 0.64); g(ao1, 0.5); g(ao2, 0.5); g(blur, 0.5); g(gl1, 0.25); g(gl2, 0.25); U.uAr.value = h / b; },
    // Alle Programme auf einmal anmelden: der Treiber übersetzt sie nebeneinander statt nacheinander im ersten Bild
    vorab(szene, kamera) { const s = new Scene(), e = new PlaneGeometry(2, 2); for (const m of [mW, mA, mAb, mM, mB, mH, mE]) s.add(new Mesh(e, m)); gl.setRenderTarget(ziel); gl.compile(szene, kamera); gl.setRenderTarget(misch); gl.compile(s, kamera); s.clear(); s.add(new Mesh(e, mK)); gl.setRenderTarget(null); gl.compile(s, kamera); },
    zeichne(szene, kamera, rad, { fokus, tief, nebel, sonne, roll, zeit, radius }) {
      gl.setRenderTarget(ziel); gl.render(szene, kamera); const e = kamera.projectionMatrix.elements, alt = gl.shadowMap.autoUpdate; gl.shadowMap.autoUpdate = false;
      umk.copy(rad.matrixWorld).invert(); const w = mW.uniforms; w.uProjInv.value.copy(kamera.projectionMatrixInverse); w.uZuRad.value.multiplyMatrices(umk, kamera.matrixWorld); w.uAuge.value.copy(kamera.position).applyMatrix4(umk); w.uSonne.value.copy(sonne).transformDirection(umk); w.uOben.value.set(0, 1, 0).transformDirection(umk); w.uRoll.value = roll; w.uZeit.value = zeit; const so = w.uSonne.value; w.uFlug.value.forEach((f, i) => { const a = f.z / 30 * (1 - roll), c = Math.cos(a), n = Math.sin(a); w.uFlugS.value[i].set(so.x, c * so.y + n * so.z, c * so.z - n * so.y); });
      male(mW, wz); mA.uniforms.uP.value.set(e[0], e[5], e[8], e[9]); mA.uniforms.uR.value = radius; male(mA, ao1); male(mAb, ao2); mM.uniforms.uNebel.value.set(...nebel); male(mM, misch);
      U.uF.value = fokus; U.uS.value = tief; U.uG.value = klein ? 0.019 : 0.024; if (tief > 0.01) male(mB, blur);
      mH.uniforms.b.value = misch.texture; mH.uniforms.uE.value = 1.0; mH.uniforms.uD.value.set(1.3 / gl1.width, 0); male(mH, gl1); mH.uniforms.b.value = gl1.texture; mH.uniforms.uE.value = 0; mH.uniforms.uD.value.set(0, 1.3 / gl1.height); male(mH, gl2);
      male(mE, fert); mK.uniforms.uZeit.value = zeit; male(mK, null); gl.shadowMap.autoUpdate = alt;
    },
  };
}

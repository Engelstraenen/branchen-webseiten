/* Eigene Oberflächenbilder: Travertin (rechnet die Grafikkarte), Kompassrose und gemeißelte Ziffern (Leinwand) */
import { CanvasTexture, DataTexture, LinearFilter, LinearMipmapLinearFilter, Mesh, OrthographicCamera, PlaneGeometry, RepeatWrapping, Scene, ShaderMaterial, WebGLRenderTarget } from 'three';

export async function stein(gl) {
  const rt = new WebGLRenderTarget(1024, 1024, { depthBuffer: false, generateMipmaps: true, minFilter: LinearMipmapLinearFilter, magFilter: LinearFilter, wrapS: RepeatWrapping, wrapT: RepeatWrapping, anisotropy: Math.min(8, gl.capabilities.getMaxAnisotropy()) });
  const m = new ShaderMaterial({ depthTest: false, vertexShader: 'varying vec2 vU; void main(){ vU=uv; gl_Position=vec4(position.xy,0.,1.); }', fragmentShader: /* glsl */`
    varying vec2 vU;
    float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
    float n(vec2 u,vec2 z,float s){vec2 p=u*z,i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec2 a=mod(i,z),b=mod(i+1.,z);a+=s;b+=s;return mix(mix(h(a),h(vec2(b.x,a.y)),f.x),mix(h(vec2(a.x,b.y)),h(b),f.x),f.y);}
    void main(){ vec2 u=vU; float w=(n(u,vec2(3.,4.),1.)-.5)*.10+(n(u,vec2(7.,9.),5.)-.5)*.035; vec2 q=vec2(u.x,u.y+w);
      float lage=n(q,vec2(2.,26.),11.)*.5+n(q,vec2(4.,58.),23.)*.3+n(q,vec2(9.,131.),37.)*.2; float korn=n(u,vec2(210.,230.),3.)*.5+n(u,vec2(420.,440.),9.)*.5;
      float wolke=n(u,vec2(4.,5.),41.)*.6+n(u,vec2(11.,13.),43.)*.4; float ton=clamp(lage*.62+wolke*.32+(korn-.5)*.16,0.,1.);
      float ader=smoothstep(.62,.86,n(q,vec2(3.,34.),51.))*smoothstep(.35,.7,n(u,vec2(9.,11.),57.))*.8;
      float zone=smoothstep(.50,.75,n(q,vec2(3.,21.),61.)); float p1=smoothstep(.80,.90,n(q+vec2(0.,(korn-.5)*.002),vec2(74.,190.),67.)), p2=smoothstep(.84,.92,n(q,vec2(150.,330.),71.)); float pore=max(p1*zone,p2*(.35+.65*zone));
      gl_FragColor=vec4(ton,ader,pore,1.); }` });
  const s = new Scene(); s.add(new Mesh(new PlaneGeometry(2, 2), m)); const k = new OrthographicCamera(-1, 1, 1, -1, 0, 1); await gl.compileAsync(s, k); gl.setRenderTarget(rt); gl.render(s, k); gl.setRenderTarget(null); m.dispose(); return rt.texture;
}

export function rose() {
  const G = 1024, c = document.createElement('canvas'); c.width = c.height = G; const x = c.getContext('2d'); x.translate(G / 2, G / 2); const R = G / 2 - 6;
  const dunkel = '#574738', hell = '#e3d3b5', rot = '#8d6a4a', grau = '#a08f78', ring = (r, b, f) => { x.beginPath(); x.arc(0, 0, r, 0, 7); x.lineWidth = b; x.strokeStyle = f; x.stroke(); }, scheibe = (r, f) => { x.beginPath(); x.arc(0, 0, r, 0, 7); x.fillStyle = f; x.fill(); };
  scheibe(R, dunkel); scheibe(R * .925, '#cdbb9b'); ring(R * .90, 5, dunkel);
  for (let i = 0; i < 72; i++) { x.save(); x.rotate(i * Math.PI / 36); x.fillStyle = i % 2 ? grau : dunkel; x.fillRect(-R * .010, -R * .89, R * .02, R * (i % 6 ? .035 : .07)); x.restore(); }
  ring(R * .80, 9, dunkel); ring(R * .775, 3, dunkel); ring(R * .43, 6, dunkel);
  const zacke = (w, l, b, a, z) => { x.save(); x.rotate(w); for (const [s, f] of [[1, a], [-1, z]]) { x.beginPath(); x.moveTo(0, -l); x.lineTo(s * b, -b * 1.05); x.lineTo(0, 0); x.closePath(); x.fillStyle = f; x.fill(); } x.lineWidth = 2; x.strokeStyle = dunkel; x.beginPath(); x.moveTo(0, -l); x.lineTo(b, -b * 1.05); x.lineTo(0, 0); x.lineTo(-b, -b * 1.05); x.closePath(); x.stroke(); x.restore(); };
  for (let i = 0; i < 16; i++) zacke((i + .5) * Math.PI / 8, R * .60, R * .045, grau, hell);
  for (let i = 0; i < 8; i++) zacke((i + .5) * Math.PI / 4, R * .70, R * .07, rot, hell);
  for (let i = 0; i < 4; i++) zacke((i + .5) * Math.PI / 2, R * .755, R * .10, dunkel, hell);
  for (let i = 0; i < 4; i++) zacke(i * Math.PI / 2, R * .885, R * .125, dunkel, hell);
  scheibe(R * .10, dunkel); scheibe(R * .072, hell); scheibe(R * .035, rot);
  const t = new CanvasTexture(c); t.anisotropy = 8; return t;
}

/* Abstand zum Rand je Bildpunkt (Felzenszwalb), daraus die Flanken des V-förmigen Meißelschlags */
function abstand(f, B, H) {
  const g = new Float32Array(B * H), v = new Int32Array(Math.max(B, H)), z = new Float32Array(Math.max(B, H) + 1), d = new Float32Array(Math.max(B, H));
  const lauf = (n, lies, schreib) => { let k = 0; v[0] = 0; z[0] = -1e9; z[1] = 1e9; for (let i = 0; i < n; i++) d[i] = lies(i); for (let i = 1; i < n; i++) { let s; do { const r = v[k]; s = (d[i] + i * i - d[r] - r * r) / (2 * i - 2 * r); } while (s <= z[k] && --k > -1); k++; v[k] = i; z[k] = s; z[k + 1] = 1e9; } k = 0; for (let i = 0; i < n; i++) { while (z[k + 1] < i) k++; const r = v[k]; schreib(i, (i - r) ** 2 + d[r]); } };
  for (let y = 0; y < H; y++) lauf(B, i => f[y * B + i], (i, w) => g[y * B + i] = w); for (let x = 0; x < B; x++) lauf(H, i => g[i * B + x], (i, w) => f[i * B + x] = w); return f;
}
export async function ziffern(namen, pause) {
  const B = 384, H = 192, T = 4, aus = new Uint8Array(B * T * H * T * 4).fill(128), c = document.createElement('canvas'); c.width = B; c.height = H; const x = c.getContext('2d', { willReadFrequently: true });
  try { await document.fonts.load('100px "Libre Caslon Display"', '0123Dach'); } catch { /* Ersatzschrift */ }
  for (let k = 0; k < namen.length; k++) {
    x.fillStyle = '#000'; x.fillRect(0, 0, B, H); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.font = `${namen[k].length > 2 ? 150 : 196}px "Libre Caslon Display",Georgia,serif`; const m = x.measureText(namen[k]), o = m.actualBoundingBoxAscent; x.lineWidth = 3; x.strokeStyle = '#fff'; x.fillText(namen[k], B / 2, H / 2 + o / 2); x.strokeText(namen[k], B / 2, H / 2 + o / 2);
    const p = x.getImageData(0, 0, B, H).data, f = new Float32Array(B * H); for (let i = 0; i < f.length; i++) f[i] = p[i * 4] > 127 ? 1e9 : 0;
    const d = abstand(f, B, H), t = new Float32Array(B * H); for (let i = 0; i < t.length; i++) t[i] = -Math.min(Math.sqrt(d[i]), 11);
    const zx = k % T, zy = T - 1 - Math.floor(k / T);
    for (let y = 1; y < H - 1; y++) for (let i = 1; i < B - 1; i++) { const j = y * B + i, hx = (t[j + 1] - t[j - 1] + (t[j - B + 1] - t[j - B - 1] + t[j + B + 1] - t[j + B - 1]) * .5) / 4, hy = (t[j - B] - t[j + B] + (t[j - B - 1] - t[j + B - 1] + t[j - B + 1] - t[j + B + 1]) * .5) / 4; const q = ((zy * H + (H - 1 - y)) * B * T + zx * B + i) * 4; aus[q] = 128 - hx * 120; aus[q + 1] = 128 - hy * 120; aus[q + 2] = Math.min(255, -t[j] * 42); }
    await pause();
  }
  for (let i = 2; i < aus.length; i += 4) if (aus[i] === 128 && aus[i - 1] === 128 && aus[i - 2] === 128) aus[i] = 0;
  const t = new DataTexture(aus, B * T, H * T); t.minFilter = LinearMipmapLinearFilter; t.magFilter = LinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true; return t;
}

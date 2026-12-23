/* Felsküste, Meer und Himmelskuppel. Die Küste entsteht beim Laden aus Rauschen (keine Datei):
   ein Vorhang x(Höhe, z) über dem Meer, z von +75 m (hinter der Suite) bis -6 km (Kap und ferne Landzunge). */
import * as THREE from 'three';
import { GLSL, STUNDEN, sonnenstand } from './himmel.js';
const pause = () => new Promise(r => setTimeout(r, 0));
const st = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const TAB = new Float32Array(65536); { let s = 7; for (let i = 0; i < 65536; i++) { s = (s * 1103515245 + 12345) & 0x7fffffff; TAB[i] = ((s >> 8) & 0xffff) / 65535 * 2 - 1; } }
const kn = (x, y, z) => TAB[(x * 73 + y * 1931 + z * 9767) & 65535];
export function rausch(x, y, z) {
  const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z); let a = x - i, b = y - j, c = z - k; a = a * a * (3 - 2 * a); b = b * b * (3 - 2 * b); c = c * c * (3 - 2 * c);
  const m = (p, q, t) => p + (q - p) * t; return m(m(m(kn(i, j, k), kn(i + 1, j, k), a), m(kn(i, j + 1, k), kn(i + 1, j + 1, k), a), b), m(m(kn(i, j, k + 1), kn(i + 1, j, k + 1), a), m(kn(i, j + 1, k + 1), kn(i + 1, j + 1, k + 1), a), b), c);
}
/* Grundlinie der Küste auf Höhe der Terrasse 5, z → x */
const LINIE = [[80, 22], [45, 15], [22, 7], [8, 3.9], [-12, 3.7], [-20, 3.2], [-32, 4.2], [-46, 10], [-62, 19], [-84, 29], [-105, 27], [-135, 6], [-200, -40], [-330, -50], [-480, 25], [-640, 175], [-800, 330], [-900, 352], [-1010, 300], [-1250, 60], [-1800, -200], [-2600, 200], [-3600, 1150], [-4400, 1750], [-5000, 1650], [-6000, 300]];
const linie = z => { for (let i = 1; i < LINIE.length; i++) if (z >= LINIE[i][0]) { const [a, x] = LINIE[i - 1], [b, y] = LINIE[i], t = (z - a) / (b - a); return x + (y - x) * (t * t * (3 - 2 * t) * .6 + t * .4); } return LINIE.at(-1)[1]; };
export const HANG = .66; // Meter landeinwärts je Meter Höhe
const TERRASSEN = [[96, 0, -12.95, 7, 9], [31, 0, -12.95, 7, 9], [139, 0, -14, 7, 9], [121, 0, -11.5, 11.5, 9]];
export const versatz = h => (96 - h) * HANG;   // so weit steht eine Terrasse vor der Grundlinie
const spaltung = z => Math.max(.45, Math.abs(z) * .0165);

export async function baueKueste(klein) {
  const NS = klein ? 270 : 430, NZ = klein ? 150 : 270, YM = 236, ZV = klein ? 44 : 64;
  const zs = new Float32Array(NS); for (let i = 0; i < NS; i++) zs[i] = i < ZV ? 75 - i / ZV * 87 : -12 * Math.pow(500, (i - ZV) / (NS - 1 - ZV));
  const spalte = z => z > -12 ? (75 - z) / 87 * ZV : ZV + Math.log(Math.max(1, z / -12)) / Math.log(500) * (NS - 1 - ZV);
  const X = new Float32Array(NS * NZ), Y = new Float32Array(NZ); for (let j = 0; j < NZ; j++) Y[j] = -2 + (YM + 2) * j / (NZ - 1);
  for (let i = 0; i < NS; i++) {
    const z = zs[i], d = Math.max(6, Math.abs(z)), sp = i ? Math.abs(zs[i] - zs[i - 1]) : 1, fern = st(90, 700, d), lauf = linie(z), gipfel = z < -2000 ? 120 : z < -400 ? 185 : 400;
    for (let j = 0; j < NZ; j++) {
      const y = Y[j]; let x = lauf - (y - 96) * HANG, w = 0;
      // Bänke und Wände: mal steil, mal flach
      const bn = rausch(z / 60 + 5, y / 46, 1.7) * 2; w += Math.sin((y + bn * 9) / 15 * 1.6) * (1.6 + 5 * fern) * (.7 + .5 * rausch(z / 34, 3.1, y / 60));
      let am = 3.4 + 34 * fern, wl = 46 + 260 * fern, g = 0;
      for (let k = 0; k < 9 && wl > sp * 1.7; k++) { const n = rausch(z / wl + k * 17.3, y / (wl * (k < 2 ? 1.6 : .9)) + k * 5.1, x / wl * .5 + k); g += (k < 5 ? .55 - Math.abs(n) * 1.5 : n) * am * Math.min(1, (wl / sp - 1.7)); am *= .56; wl *= .5; }
      x += w + g;
      if (y > gipfel) x -= (y - gipfel) * 6;                              // Kuppe
      x += st(7, 0, y) * (2 + 6 * fern) * (1 + rausch(z / 7, 1, 2));      // Blockfuß am Wasser
      for (const [h, , za, zb, hh] of TERRASSEN) {                      // Platz für die Häuser
        const u = st(za - .1, za + .5, z) * st(zb + 6, zb, z) * st(h - 1.15, h - .85, y) * st(h + hh + 4, h + hh, y), v = st(za - 1.5, za, z) * st(zb + 3, zb, z), gr = (96 - h) * HANG;
        if (u > 0) x += (Math.min(x, gr - 16) - x) * u;
        if (y < h - .85 && y > h - 26) x += (Math.min(x, gr + 3.6 + (h - 1 - y) * .42 + Math.max(-.2, g * .22)) - x) * v * st(h - 26, h - 14, y);
      }
      X[i * NZ + j] = x;
    }
    if (i % 40 === 39) await pause();
  }
  const n = NS * NZ, P = new Float32Array(n * 3), N = new Int8Array(n * 4), S = new Uint8Array(n * 4), Q = new Uint8Array(n * 4), sonnen = STUNDEN.map(h => sonnenstand(h));
  const bei = (y, z) => { const c = spalte(z), r = (y + 2) / (YM + 2) * (NZ - 1); if (c < 0 || c >= NS - 1 || r < 0 || r >= NZ - 1) return -1e9; const i = c | 0, j = r | 0, u = c - i, v = r - j, k = i * NZ + j; return (X[k] * (1 - v) + X[k + 1] * v) * (1 - u) + (X[k + NZ] * (1 - v) + X[k + NZ + 1] * v) * u; };
  const no = new THREE.Vector3();
  for (let i = 0; i < NS; i++) {
    const a = Math.max(0, i - 1), b = Math.min(NS - 1, i + 1);
    for (let j = 0; j < NZ; j++) {
      const k = i * NZ + j, x = X[k], y = Y[j], z = zs[i], c = Math.max(0, j - 1), d = Math.min(NZ - 1, j + 1); P[k * 3] = x; P[k * 3 + 1] = y; P[k * 3 + 2] = z;
      const xz = (X[b * NZ + j] - X[a * NZ + j]) / (zs[b] - zs[a]), xy = (X[i * NZ + d] - X[i * NZ + c]) / (Y[d] - Y[c]); no.set(1, -xy, -xz).normalize(); N[k * 4] = no.x * 127; N[k * 4 + 1] = no.y * 127; N[k * 4 + 2] = no.z * 127;
      // Verdeckung: Mittel der Umgebung in drei Weiten
      const sp = spaltung(z); let ao = 0; for (let e = 0; e < 3; e++) { const r = sp * 2.5 * Math.pow(2.6, e) + .8; let m = 0, q = 0; for (let f = 0; f < 6; f++) { const xx = bei(y + Math.sin(f * 1.047) * r, z + Math.cos(f * 1.047) * r); if (xx > -1e8) { m += Math.atan((xx + 0 - x + Math.sin(f * 1.047) * r * HANG) / r); q++; } } ao += q ? Math.max(0, m / q) : 0; }
      Q[k * 4] = 255 * Math.max(.18, Math.min(1, 1.02 - ao * .62));
      for (let s = 0; s < 5; s++) { const D = sonnen[s]; let v = no.dot(D) > -.1 ? 1 : 0, t = sp * 1.2; for (let e = 0; e < 15 && v > 0; e++) { const xx = bei(y + D.y * t, z + D.z * t); if (xx < -1e8) break; v = Math.min(v, 1 - st(-.02, .05, (xx - x - D.x * t) / t)); t *= 1.45; } if (s < 4) S[k * 4 + s] = v * 255; else Q[k * 4 + 1] = v * 255; }
      const flach = no.y, gr = st(.30, .62, flach + rausch(z / 9, y / 9, 4) * .28 + rausch(z / 40, y / 30, 9) * .3) * st(3, 14, y); Q[k * 4 + 2] = gr * 255; Q[k * 4 + 3] = 255;
    }
    if (i % 12 === 11) await pause();
  }
  const I = new Uint32Array((NS - 1) * (NZ - 1) * 6); let q = 0; for (let i = 0; i < NS - 1; i++) for (let j = 0; j < NZ - 1; j++) { const a = i * NZ + j; I[q++] = a; I[q++] = a + 1; I[q++] = a + NZ; I[q++] = a + 1; I[q++] = a + NZ + 1; I[q++] = a + NZ; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('nor', new THREE.BufferAttribute(N, 4, true)); g.setAttribute('s4', new THREE.BufferAttribute(S, 4, true)); g.setAttribute('q4', new THREE.BufferAttribute(Q, 4, true)); g.setIndex(new THREE.BufferAttribute(I, 1));
  // Wasserlinie als kleine Textur für das Meer
  const u = new Float32Array(512); for (let i = 0; i < 512; i++) { const c = i / 511 * (NS - 1), a = Math.min(NS - 2, c | 0), j = Math.round(2 / (YM + 2) * (NZ - 1)); u[i] = X[a * NZ + j] + (X[(a + 1) * NZ + j] - X[a * NZ + j]) * (c - a); }
  const ufer = new THREE.DataTexture(u, 512, 1, THREE.RedFormat, THREE.FloatType); ufer.needsUpdate = true;
  return { geometrie: g, ufer, ZV: ZV / (NS - 1), bei, spalte, zs, X, Y, NZ, NS };
}
export const FELS_GLSL = /* glsl */`
vec3 tri(sampler2DArray T,float l,vec3 p,vec3 b,float s){return texture(T,vec3(p.zy*s,l)).rgb*b.x+texture(T,vec3(p.xz*s+.3,l)).rgb*b.y+texture(T,vec3(p.xy*s+.6,l)).rgb*b.z;}`;
export function kuestenmaterial(gemein, eigen) {
  return new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, side: THREE.DoubleSide, uniforms: { ...gemein, ...eigen },
    vertexShader: 'in vec4 nor,s4,q4;out vec3 vW,vO,vN;out vec4 vS,vQ;void main(){vO=position;vN=mat3(modelMatrix)*nor.xyz;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vS=s4;vQ=q4;gl_Position=projectionMatrix*viewMatrix*w;}',
    fragmentShader: `precision highp float;precision highp sampler2DArray;in vec3 vW,vO,vN;in vec4 vS,vQ;out vec4 aus;uniform sampler2DArray uTex,uNor;uniform vec4 uGewicht;uniform vec2 uGewicht2;uniform vec3 uHimF;uniform mat3 uDrehN;
${GLSL}${FELS_GLSL}
void main(){vec3 V=normalize(cameraPosition-vW);float d=distance(cameraPosition,vW);vec3 N=normalize(vN);vec3 b=pow(abs(N),vec3(3.));b/=b.x+b.y+b.z;
 float s1=mix(.22,.055,smoothstep(30.,120.,d)),s2=mix(.045,.0075,smoothstep(80.,600.,d));
 vec3 c1=tri(uTex,2.,vO,b,s1),c2=tri(uTex,2.,vO,b,s2),n1=tri(uNor,2.,vO,b,s1)*2.-1.,n2=tri(uNor,2.,vO,b,s2)*2.-1.;
 vec3 c=c1*c1*(.45+1.1*c2.g);c*=vec3(.80,.77,.72);
 vec3 t=normalize(cross(vec3(0.,1.,0.),N)+1e-4),bt=cross(N,t);vec2 nn=n1.xy*1.0+n2.xy*1.15;vec3 M=normalize(N+t*nn.x+bt*nn.y);
 float hohl=clamp(.35+n2.z*.0+c2.g*.75,0.,1.);
 // Macchia auf den Bänken
 float g=vQ.b;float flick=smoothstep(.62,.30,c1.r*.6+c2.g*.5-g*.30);g=smoothstep(.22,.55,g*.75+flick*.4*step(.05,g)+(c2.r-.72)*.9);
 vec3 gr=mix(vec3(.040,.060,.022),vec3(.115,.125,.055),c1.g*c1.g)*(.55+.6*c1.r);c=mix(c,gr,g);M=normalize(mix(M,normalize(N+vec3(n1.x,.55,n1.y)*.9),g*.8));
 float sv=dot(vS,uGewicht)+vQ.g*uGewicht2.x,nl=max(dot(M,uSonne),0.);sv=smoothstep(.25,.75,sv);
 vec3 E=uHimF*vQ.r*hohl*(.62+.38*M.y)+uSonneF*(sv*nl+.045*vQ.r*smoothstep(-.05,.2,uSonne.y));
 float nass=smoothstep(3.2,.4,vO.y+c1.r*1.5);c*=1.-.6*nass;
 vec3 L=c*E;
 vec3 r=normalize(vW-cameraPosition);float dn=1.-exp(-d*.00021);L=mix(L,dunstfarbe(r)*vec3(.80,.93,1.06),dn*.86);
 aus=ausgabe(L,1.);}` });
}
export function meer(gemein, eigen) {
  const g = new THREE.BufferGeometry(), R = [0, 30, 90, 260, 800, 2600, 9000, 45000], S = 48, p = [], ix = []; for (const r of R) for (let i = 0; i < S; i++) p.push(Math.cos(i / S * 6.28318) * r, 0, Math.sin(i / S * 6.28318) * r);
  for (let a = 0; a < R.length - 1; a++) for (let i = 0; i < S; i++) { const j = (i + 1) % S, k = a * S; ix.push(k + i, k + S + i, k + j, k + j, k + S + i, k + S + j); } g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix);
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, side: THREE.DoubleSide, uniforms: { ...gemein, ...eigen },
    vertexShader: 'uniform mat4 uKInv;out vec3 vW;out vec2 vK;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vK=(uKInv*w).xz;gl_Position=projectionMatrix*viewMatrix*w;}',
    fragmentShader: `precision highp float;in vec3 vW;in vec2 vK;out vec4 aus;uniform sampler2D uWelle,uUfer;uniform float uZV;uniform vec3 uHimF;
${GLSL}
float ufer(float z){float s=z>-12.?(75.-z)/87.*uZV:uZV+log(max(1.,-z/12.))/6.2146*(1.-uZV);s=clamp(s,0.,1.)*511.;float a=floor(s);return mix(texelFetch(uUfer,ivec2(int(a),0),0).r,texelFetch(uUfer,ivec2(min(511,int(a)+1),0),0).r,s-a);}
vec2 w2(vec2 p){return texture(uWelle,p).xy-.5;}
void main(){vec3 A=vW-cameraPosition;float d=length(A);vec3 V=-A/d;vec2 p=vK;float h=cameraPosition.y-vW.y;
 float land=vK.x-ufer(vK.y);
 vec2 n=w2(p*.047+uZeit*vec2(.006,.011))*.62*exp(-d*.0011)+w2(p.yx*.0132+uZeit*vec2(-.0024,.0041))*.50*exp(-d*.00038)+w2(p*.19+uZeit*vec2(.021,.03))*.42*exp(-d*.0055)+w2(p*.0031+.3+uZeit*.0006)*.16*exp(-d*.00012);
 float flaute=texture(uWelle,p*.00055+.2).b*.6+texture(uWelle,p.yx*.0017+.7).b*.4;n*=.62+.75*flaute;
 vec3 N=normalize(vec3(n.x,1.,n.y));float sg=.10+.10*flaute;float nv=max(V.y,.004);
 float F=.02+.98*pow(1.-max(dot(N,V),0.),5.);F=min(F,.62);F*=1./(1.+sg*2.2);
 vec3 r=reflect(-V,N);r.y=abs(r.y)+sg*.55;vec3 spg=himmel(normalize(r),.45);
 float licht=smoothstep(-.02,.5,uSonne.y);vec3 kern=uHimF*vec3(.010,.052,.118)+uSonneF*licht*vec3(.0022,.0125,.0245);
 float seicht=smoothstep(34.,1.,land+flaute*14.-6.)*exp(-d*.0009);float grund=smoothstep(.45,.62,texture(uWelle,p*.021).b);kern=mix(kern,(uHimF*.35+uSonneF*licht*.55)*mix(vec3(.035,.20,.215),vec3(.03,.085,.085),grund),seicht*.85);
 vec3 L=kern*(.86+.28*flaute)*(1.+n.x*.6)*(1.-F)+spg*F;
 vec3 hv=normalize(uSonne+V);float a2=mix(.0016,.022,clamp(d*.00035,0.,1.)+.1);vec3 Ng=normalize(vec3(n.x*1.2,1.,n.y*1.2));float nh=max(dot(Ng,hv),0.);float D=a2/(3.1416*pow(nh*nh*(a2-1.)+1.,2.));
 L+=uSonneF*smoothstep(0.,.03,uSonne.y)*min(D,60.)*(.02+.98*pow(1.-max(dot(V,hv),0.),5.))*.20/max(.12,nv+.15);
 float br=smoothstep(4.5,.0,land+(texture(uWelle,p*.05+uZeit*.012).b-.5)*9.+sin(uZeit*.5+p.y*.09)*1.2);float sch=br*smoothstep(.45,.75,texture(uWelle,p*.13-uZeit*.01).b+br*.2)*step(0.,d);
 L=mix(L,(uHimF*.6+uSonneF*licht*.55)*.75,sch*.8*exp(-d*.0006));
 float dn=1.-exp(-d*.000052);L=mix(L,dunstfarbe(-V),clamp(dn*.97,0.,1.));L=mix(L,dunstfarbe(-V),smoothstep(.0045,.0,V.y)*.8);
 aus=ausgabe(L,1.);}` })); m.frustumCulled = false; return m;
}
export function kuppel(gemein) {
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 1, 3, -1, 1, -1, 3, 1], 3));
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, depthWrite: false, uniforms: { ...gemein, uInv: { value: new THREE.Matrix4() } }, vertexShader: 'uniform mat4 uInv;out vec3 vD;void main(){vec4 a=uInv*vec4(position.xy,1.,1.);vD=a.xyz/a.w-cameraPosition;gl_Position=vec4(position.xy,.99999,1.);}',
    fragmentShader: `precision highp float;in vec3 vD;out vec4 aus;${GLSL}
void main(){vec3 d=normalize(vD);vec3 c=himmel(d,0.);float s=dot(d,uSonne);c+=uSonneF*smoothstep(.99995,.99999,s)*3.;aus=ausgabe(c,1.);}` }));
  m.frustumCulled = false; m.renderOrder = -10; m.onBeforeRender = (r, s, k) => m.material.uniforms.uInv.value.copy(k.matrixWorld).multiply(k.projectionMatrixInverse); return m;
}

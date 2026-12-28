/* Felsküste, Meer und Himmelskuppel. Die Küste entsteht aus Rauschen (rechneKueste, einmal vorab nach kueste.bin):
   ein Vorhang x(Höhe, z) über dem Meer, z von +75 m (hinter der Suite) bis -6 km (Kap und ferne Landzunge). */
import * as THREE from 'three';
import { GLSL, TIEFE, STUNDEN, sonnenstand } from './himmel.js';
const pause = () => new Promise(r => setTimeout(r, 0));
const st = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const TAB = new Float32Array(65536); { let s = 7; for (let i = 0; i < 65536; i++) { s = (s * 1103515245 + 12345) & 0x7fffffff; TAB[i] = ((s >> 8) & 0xffff) / 65535 * 2 - 1; } }
const kn = (x, y, z) => TAB[(x * 73 + y * 1931 + z * 9767) & 65535];
export function rausch(x, y, z) {
  const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z); let a = x - i, b = y - j, c = z - k; a = a * a * (3 - 2 * a); b = b * b * (3 - 2 * b); c = c * c * (3 - 2 * c);
  const m = (p, q, t) => p + (q - p) * t; return m(m(m(kn(i, j, k), kn(i + 1, j, k), a), m(kn(i, j + 1, k), kn(i + 1, j + 1, k), a), b), m(m(kn(i, j, k + 1), kn(i + 1, j, k + 1), a), m(kn(i, j + 1, k + 1), kn(i + 1, j + 1, k + 1), a), b), c);
}
function block(z, y, w, h) { // nächste Zelle → Vorsprung mit eigener Neigung
  const u = z / w, v = y / h, i = Math.floor(u), j = Math.floor(v); let b = 9, r = 0; for (let a = -1; a < 2; a++) for (let c = -1; c < 2; c++) { const p = i + a, q = j + c, dx = p + .5 + kn(p, q, 3) * .42 - u, dy = q + .5 + kn(p, q, 5) * .42 - v, d = dx * dx + dy * dy; if (d < b) { b = d; r = kn(p, q, 7) + dx * kn(p, q, 9) * 1.1 + dy * (.55 + kn(p, q, 11) * .8); } } return r;
}
/* Grundlinie der Küste auf Höhe der Terrasse 5, z → x */
const LINIE = [[80, 22], [45, 15], [22, 7], [8, 3.4], [-12, 2.2], [-20, .4], [-32, .6], [-46, 5], [-62, 13], [-84, 21], [-105, 18], [-135, 6], [-200, -40], [-330, -50], [-480, 25], [-640, 175], [-800, 330], [-900, 352], [-1010, 300], [-1250, 60], [-1800, -200], [-2600, 200], [-3600, 1150], [-4400, 1750], [-5000, 1650], [-6000, 300]];
const linie = z => { for (let i = 1; i < LINIE.length; i++) if (z >= LINIE[i][0]) { const [a, x] = LINIE[i - 1], [b, y] = LINIE[i], t = (z - a) / (b - a); return x + (y - x) * (t * t * (3 - 2 * t) * .6 + t * .4); } return LINIE.at(-1)[1]; };
export const HANG = .66; // Meter landeinwärts je Meter Höhe
const TERRASSEN = [[96, 0, -12.95, 7, 22], [31, 0, -12.95, 7, 22], [139, 0, -30, 7, 22], [121, 46, -11.5, 11, 34]];
export const versatz = h => (96 - h) * HANG;   // so weit steht eine Terrasse vor der Grundlinie
const spaltung = z => Math.max(.45, Math.abs(z) * .0165);

export async function rechneKueste(klein) {
  const NS = klein ? 290 : 430, NZ = klein ? 230 : 390, YM = 236, ZV = klein ? 44 : 64;
  const zs = new Float32Array(NS); for (let i = 0; i < NS; i++) zs[i] = i < ZV ? 75 - i / ZV * 87 : -12 * Math.pow(500, (i - ZV) / (NS - 1 - ZV));
  const spalte = z => z > -12 ? (75 - z) / 87 * ZV : ZV + Math.log(Math.max(1, z / -12)) / Math.log(500) * (NS - 1 - ZV);
  const X = new Float32Array(NS * NZ), Y = new Float32Array(NZ);
  // Höhenzeilen: dicht, wo die Terrassen stehen, sonst weiter
  const LU = new Float32Array(2049); { let s = 0; for (let e = 0; e < 2048; e++) { const y = -2 + (YM + 2) * (e + .5) / 2048, b = (m, r) => st(r + 7, r, Math.abs(y - m)); s += 1 + 3 * b(99, 11) + 1.2 * b(35, 9) + 1.2 * b(145, 10); LU[e + 1] = s; } for (let e = 0; e < 2049; e++) LU[e] /= s; }
  const zeile = y => { const c = Math.min(2047.999, Math.max(0, (y + 2) / (YM + 2) * 2048)), e = c | 0; return (LU[e] + (LU[e + 1] - LU[e]) * (c - e)) * (NZ - 1); };
  for (let j = 0, e = 0; j < NZ; j++) { const v = j / (NZ - 1); while (e < 2047 && LU[e + 1] < v) e++; Y[j] = -2 + (YM + 2) * (e + (v - LU[e]) / (LU[e + 1] - LU[e])) / 2048; }
  const grat = (a, b, c) => Math.pow(1 - Math.abs(rausch(a, b, c)), 3) - .4;
  for (let i = 0; i < NS; i++) {
    const z = zs[i], d = Math.max(6, Math.abs(z)), sp = i ? Math.abs(zs[i] - zs[i - 1]) : 1, fern = st(90, 700, d), lauf = linie(z), gipfel = z < -2000 ? 120 : z < -400 ? 185 : 400;
    for (let j = 0; j < NZ; j++) {
      const y = Y[j]; let x = lauf - (y - 96) * HANG, w = 0;
      // Bänke und Wände: mal steil, mal flach
      const bn = rausch(z / 60 + 5, y / 46, 1.7) * 2; w += Math.sin((y + bn * 9) / 15 * 1.6) * (1.5 + 1.2 * fern) * (.7 + .5 * rausch(z / 34, 3.1, y / 60));
      if (sp < 9) { const nah = 1 - fern; w += (block(z + y * .3, y, 13, 11) * 1.3 + (sp < 3 ? block(z - y * .2 + 40, y, 4.2, 4.6) * 1.15 + grat(z / 3.4 + y * .05, y / 3.0, 3.3) * 1.5 + (Math.pow(1 - Math.abs(rausch(z / 5.5, y / 17, 6.3)), 3) - .4) * 3.6 : 0) + (sp < 1.6 ? block(z + 7, y + 9, 1.7, 1.5) * .62 + (sp < .9 ? grat(z / 1.35, y / 1.15, 5.7) * .85 + grat(z / .62, y / .55 + 3, 2.9) * .34 * st(.9, .5, sp) : 0) + (Math.pow(1 - Math.abs(rausch(z / 2.1, y / 5.2, 8.1)), 3) - .4) * 1.5 : 0)) * (.35 + .65 * nah + fern * 1.4); }
      if (sp < 1.6) { // Klüfte: senkrechte Spalten und liegende Fugen, dazwischen gerundete Bänke
        const u = Math.abs(rausch(z / 4.6 + y * .03, y / 15, 12.4)), v = Math.abs(rausch(z / 11, y / 2.5 + z * .02, 13.7)), s2 = Math.abs(rausch(z / 1.9 + y * .05, y / 5.5, 15.2));
        w -= st(.13, 0, u) * 1.9 + st(.17, 0, v) * 1.05 + (sp < .9 ? st(.14, 0, s2) * .55 : 0);
      }
      if (fern > 0) w += ((Math.pow(1 - Math.abs(rausch(z / 120, y / 150, 2.3)), 2) - .5) * 46 + (Math.pow(1 - Math.abs(rausch(z / 44, y / 60, 4.1)), 2) - .5) * 17) * fern;
      let am = 3.0 + 34 * fern, wl = 46 + 260 * fern, g = 0;
      for (let k = 0; k < 9 && wl > sp * 1.7; k++) { const n = rausch(z / wl + k * 17.3, y / (wl * (k < 2 ? 1.6 : .9)) + k * 5.1, x / wl * .5 + k); g += (k < 5 ? .55 - Math.abs(n) * 1.5 : n) * am * Math.min(1, (wl / sp - 1.7)); am *= .56; wl *= .5; }
      x += w + g;
      if (y > gipfel) x -= (y - gipfel) * 6;                              // Kuppe
      x += st(7, 0, y) * (2 + 6 * fern) * (1 + rausch(z / 7, 1, 2));      // Blockfuß am Wasser
      for (const [h, tf, za, zb, hh] of TERRASSEN) {                      // Platz für die Häuser
        const u = st(za - .1, za + .5, z) * st(zb + 6, zb, z) * st(h - 2.9, h - 2.3, y) * st(h + hh + (tf ? 4 : 18), h + hh, y), v = st(za - 1.5, za, z) * st(zb + 3, zb, z), gr = (96 - h) * HANG;
        if (!tf && z < za + .7 && z > za - 22 && y > h - 4) { // Hang hinter dem Haus: läuft schräg nach vorn statt als glatte Schnittwand
          const t = Math.max(0, za - z), kl = Math.abs(rausch(z / 2.4 + y * .1, y / 6, 21.3)), rn = gr - 17 + t * 1.55 - Math.max(0, y - h - 4) * .5 + rausch(z / 5, y / 4.4, 22) * 2.4 + grat(z / 1.9, y / 1.7, 23.1) * 1.5 + grat(z / .8, y / .7, 24.4) * .6 - st(.15, 0, kl) * 1.3;
          x += (Math.min(x, rn) - x) * st(h - 4, h - 1, y) * st(za - 22, za - 12, z);
        }
        if (u > 0) x += (Math.min(x, tf || y < h + 4 ? gr - (tf || 16) : gr - 16 - (y - h - 4) * .5 + (rausch(z / 5, y / 4.4, 22) * 2.4 + grat(z / 1.9, y / 1.7, 23.1) * 1.5 + grat(z / .8, y / .7, 24.4) * .6) * st(h + 4, h + 7, y)) - x) * u;
        if (y < h - 2.3 && y > h - 26) x += (Math.min(x, gr + 3.6 + (h - 2.4 - y) * .42 + Math.max(-.2, g * .22)) - x) * v * st(h - 26, h - 14, y);
      }
      X[i * NZ + j] = x;
    }
    if (i % 40 === 39) await pause();
  }
  const n = NS * NZ, P = new Float32Array(n * 3), N = new Int8Array(n * 4), S = new Uint8Array(n * 4), Q = new Uint8Array(n * 4), sonnen = STUNDEN.map(h => sonnenstand(h));
  const bei = (y, z) => { const c = spalte(z), r = zeile(y); if (c < 0 || c >= NS - 1 || r < 0 || r >= NZ - 1) return -1e9; const i = c | 0, j = r | 0, u = c - i, v = r - j, k = i * NZ + j; return (X[k] * (1 - v) + X[k + 1] * v) * (1 - u) + (X[k + NZ] * (1 - v) + X[k + NZ + 1] * v) * u; };
  const no = new THREE.Vector3();
  for (let i = 0; i < NS; i++) {
    const a = Math.max(0, i - 1), b = Math.min(NS - 1, i + 1);
    for (let j = 0; j < NZ; j++) {
      const k = i * NZ + j, x = X[k], y = Y[j], z = zs[i], c = Math.max(0, j - 1), d = Math.min(NZ - 1, j + 1); P[k * 3] = x; P[k * 3 + 1] = y; P[k * 3 + 2] = z;
      const xz = (X[b * NZ + j] - X[a * NZ + j]) / (zs[b] - zs[a]), xy = (X[i * NZ + d] - X[i * NZ + c]) / (Y[d] - Y[c]); no.set(1, -xy, -xz).normalize(); N[k * 4] = no.x * 127; N[k * 4 + 1] = no.y * 127; N[k * 4 + 2] = no.z * 127;
      // Verdeckung: Mittel der Umgebung in drei Weiten
      const sp = spaltung(z); let ao = 0; for (let e = 0; e < 3; e++) { const r = sp * 2 * Math.pow(2.6, e) + .4 + e * .4; let m = 0, q = 0; for (let f = 0; f < 6; f++) { const xx = bei(y + Math.sin(f * 1.047) * r, z + Math.cos(f * 1.047) * r); if (xx > -1e8) { m += Math.atan((xx + 0 - x + Math.sin(f * 1.047) * r * HANG) / r); q++; } } ao += q ? Math.max(0, m / q) : 0; }
      let hohl = 0; if (sp < 2.2) { for (const r of [.45 + sp, 1.3 + sp]) { let m = 0, q = 0; for (let f = 0; f < 6; f++) { const e = Math.sin(f * 1.047) * r, xx = bei(y + e, z + Math.cos(f * 1.047) * r); if (xx > -1e8) { m += xx + e * HANG - x; q++; } } if (q) hohl += m / q / r; } }
      Q[k * 4] = 255 * Math.max(.10, Math.min(1, (1.02 - ao * .62) * Math.max(.25, Math.min(1.12, 1.03 - hohl * .95))));
      for (let s = 0; s < 5; s++) { const D = sonnen[s]; let v = no.dot(D) > -.1 ? 1 : 0, t = sp * 1.2; for (let e = 0; e < 15 && v > 0; e++) { const xx = bei(y + D.y * t, z + D.z * t); if (xx < -1e8) break; v = Math.min(v, 1 - st(-.02, .05, (xx - x - D.x * t) / t)); t *= 1.45; } if (s < 4) S[k * 4 + s] = v * 255; else Q[k * 4 + 1] = v * 255; }
      const flach = no.y, gr = st(.44, .80, flach + rausch(z / 9, y / 9, 4) * .28 + rausch(z / 40, y / 30, 9) * .3) * st(3, 14, y); Q[k * 4 + 2] = gr * 255; Q[k * 4 + 3] = 255;
    }
    if (i % 12 === 11) await pause();
  }
  return { NS, NZ, ZV, X, Y, zs, N, S, Q };
}
/* Gitter → Netz. Die Zahlen kommen fertig gerechnet aus kueste.bin (kueste_backen.mjs), das spart Sekunden beim Laden. */
export function kuesteAus({ NS, NZ, ZV, X, Y, zs, N, S, Q }) {
  const spalte = z => z > -12 ? (75 - z) / 87 * ZV : ZV + Math.log(Math.max(1, z / -12)) / Math.log(500) * (NS - 1 - ZV);
  const zeile = y => { if (y < Y[0] || y > Y[NZ - 1]) return -1; let a = 0, b = NZ - 1; while (b - a > 1) { const m = a + b >> 1; if (Y[m] <= y) a = m; else b = m; } return a + (y - Y[a]) / (Y[b] - Y[a]); };
  const bei = (y, z) => { const c = spalte(z), r = zeile(y); if (c < 0 || c >= NS - 1 || r < 0 || r >= NZ - 1) return -1e9; const i = c | 0, j = r | 0, u = c - i, v = r - j, k = i * NZ + j; return (X[k] * (1 - v) + X[k + 1] * v) * (1 - u) + (X[k + NZ] * (1 - v) + X[k + NZ + 1] * v) * u; };
  const P = new Float32Array(NS * NZ * 3); for (let i = 0, k = 0; i < NS; i++) for (let j = 0; j < NZ; j++, k++) { P[k * 3] = X[k]; P[k * 3 + 1] = Y[j]; P[k * 3 + 2] = zs[i]; }
  const I = new Uint32Array((NS - 1) * (NZ - 1) * 6); let q = 0; for (let i = 0; i < NS - 1; i++) for (let j = 0; j < NZ - 1; j++) { const a = i * NZ + j; I[q++] = a; I[q++] = a + 1; I[q++] = a + NZ; I[q++] = a + 1; I[q++] = a + NZ + 1; I[q++] = a + NZ; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('nor', new THREE.BufferAttribute(N, 4, true)); g.setAttribute('s4', new THREE.BufferAttribute(S, 4, true)); g.setAttribute('q4', new THREE.BufferAttribute(Q, 4, true)); g.setIndex(new THREE.BufferAttribute(I, 1));
  // Wasserlinie als kleine Textur für das Meer
  const u = new Float32Array(512); for (let i = 0; i < 512; i++) { const c = i / 511 * (NS - 1), a = Math.min(NS - 2, c | 0), j = Math.round(zeile(0)); u[i] = X[a * NZ + j] + (X[(a + 1) * NZ + j] - X[a * NZ + j]) * (c - a); }
  const ufer = new THREE.DataTexture(u, 512, 1, THREE.RedFormat, THREE.FloatType); ufer.needsUpdate = true;
  return { geometrie: g, ufer, ZV: ZV / (NS - 1), bei, spalte, zs, X, Y, NZ, NS };
}
export const FELS_GLSL = /* glsl */`
vec3 tri(sampler2DArray T,float l,vec3 p,vec3 b,float s){return texture(T,vec3(p.zy*s,l)).rgb*b.x+texture(T,vec3(p.xz*s+.3,l)).rgb*b.y+texture(T,vec3(p.xy*s+.6,l)).rgb*b.z;}`;
export function kuestenmaterial(gemein, eigen) {
  return new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, side: THREE.DoubleSide, uniforms: { ...gemein, ...eigen },
    vertexShader: TIEFE + 'in vec4 nor,s4,q4;out vec3 vW,vO,vN;out vec4 vS,vQ;void main(){vO=position;vN=mat3(modelMatrix)*nor.xyz;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vS=s4;vQ=q4;gl_Position=fern(projectionMatrix*viewMatrix*w);}',
    fragmentShader: `precision highp float;precision highp sampler2DArray;in vec3 vW,vO,vN;in vec4 vS,vQ;out vec4 aus;uniform sampler2DArray uTex,uNor;uniform sampler2D uWelle;uniform vec4 uGewicht;uniform vec2 uGewicht2;uniform vec3 uHimF;
${GLSL}${FELS_GLSL}
void main(){KLIPP(vW.y) vec3 V=normalize(cameraPosition-vW);float d=distance(cameraPosition,vW);vec3 N=normalize(vN),Fl=normalize(cross(dFdx(vW),dFdy(vW)));if(dot(Fl,N)<0.)Fl=-Fl;N=normalize(mix(N,Fl,.62*smoothstep(1400.,200.,d)*smoothstep(8.,60.,d)));vec3 b=pow(abs(N),vec3(4.));b/=b.x+b.y+b.z;
 float nah=smoothstep(70.,14.,d),s1=mix(.055,.16,nah),s2=mix(.045,.0075,smoothstep(80.,600.,d));
 vec3 c1=tri(uTex,2.,vO,b,s1),c2=tri(uTex,2.,vO+3.1,b,s2),n1=tri(uNor,2.,vO,b,s1)*2.-1.,n2=tri(uNor,2.,vO+3.1,b,s2)*2.-1.;
 float gross=texture(uWelle,vec2(vO.z,vO.y*1.7)*.0061).b,streif=texture(uWelle,vec2(vO.z*.043+gross*.2,vO.y*.0052)).b,rost=texture(uWelle,vec2(vO.z*.017+.4,vO.y*.021)).b;
 float hell=c1.g*.62+c2.g*.55,bank=texture(uWelle,vec2(vO.z*.0031+.2,vO.y*.031+gross*.22)).b;vec3 c=mix(vec3(.30,.285,.265),vec3(.46,.40,.315),smoothstep(.45,.70,rost));c=mix(c,vec3(.50,.485,.455),smoothstep(.50,.72,gross)*.55);c*=.05+pow(hell,3.4)*1.5;c*=mix(1.,.55,smoothstep(.54,.40,streif)*.75);c*=mix(1.,.60,smoothstep(.50,.36,bank)*smoothstep(60.,260.,d));
 vec3 t=normalize(cross(vec3(0.,1.,0.),N)+1e-4),bt=cross(N,t);vec2 nn=n1.xy*.55+n2.xy*.60;vec3 M=normalize(N+t*nn.x+bt*nn.y);
 float hohl=clamp(.10+hell*.95,0.,1.);
 float g=vQ.b;g=smoothstep(.46,.72,g*.8+(c2.r-.6)*.8+(gross-.5)*.9);
 vec4 gw=texture(uWelle,vec2(vO.z,vO.y*.8-vO.x*.6)*.21),gv=texture(uWelle,vec2(vO.z,vO.y*.8-vO.x*.6)*1.3);vec3 gr=mix(vec3(.026,.034,.014),vec3(.100,.098,.050),smoothstep(.3,.7,gw.b*.55+gv.b*.45))*(.55+.9*gv.b);c=mix(c*.88,gr,g*.92);M=normalize(mix(M,normalize(N+vec3(gw.x+gv.x-1.,.35,gw.y+gv.y-1.)*.8),g*.85));
 float sv=dot(vS,uGewicht)+vQ.g*uGewicht2.x,nl=max(dot(M,uSonne),0.);sv=smoothstep(.25,.75,sv);
 float ao=vQ.r*sqrt(vQ.r);vec3 E=uHimF*ao*hohl*(.60+.40*M.y)+uSonneF*(sv*nl+.05*vQ.r*vQ.r*smoothstep(-.05,.2,uSonne.y));
 float nass=smoothstep(3.2,.4,vO.y+c1.r*1.5);c*=1.-.6*nass;
 vec3 L=c*E;
 vec3 r=normalize(vW-cameraPosition);float dn=1.-exp(-d*.00050);L=mix(L,dunstfarbe(r)*vec3(.60,.80,1.02),dn*.88);
 aus=ausgabe(L,1.);}` });
}
export function meer(gemein, eigen) {
  const g = new THREE.BufferGeometry(), R = [0, 30, 90, 260, 800, 2600, 9000, 45000], S = 48, p = [], ix = []; for (const r of R) for (let i = 0; i < S; i++) p.push(Math.cos(i / S * 6.28318) * r, 0, Math.sin(i / S * 6.28318) * r);
  for (let a = 0; a < R.length - 1; a++) for (let i = 0; i < S; i++) { const j = (i + 1) % S, k = a * S; ix.push(k + i, k + S + i, k + j, k + j, k + S + i, k + S + j); } g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix);
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, side: THREE.DoubleSide, uniforms: { ...gemein, ...eigen },
    vertexShader: TIEFE + 'uniform mat4 uKInv;out vec3 vW;out vec2 vK;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vK=(uKInv*w).xz;gl_Position=fern(projectionMatrix*viewMatrix*w);}',
    fragmentShader: `precision highp float;in vec3 vW;in vec2 vK;out vec4 aus;uniform sampler2D uWelle,uUfer;uniform float uZV;uniform vec3 uHimF;uniform vec4 uFlach,uSturz;
// Fels- und Sandflecken am Grund, mehrere Größen
float grundbild(vec2 p){float a=texture(uWelle,p*.021).b*.5+texture(uWelle,p.yx*.057+.3).b*.32+texture(uWelle,p*.17+.6).b*.18;return smoothstep(.50,.60,a);}
${GLSL}
float ufer(float z){float s=z>-12.?(75.-z)/87.*uZV:uZV+log(max(1.,-z/12.))/6.2146*(1.-uZV);s=clamp(s,0.,1.)*511.;float a=floor(s);return mix(texelFetch(uUfer,ivec2(int(a),0),0).r,texelFetch(uUfer,ivec2(min(511,int(a)+1),0),0).r,s-a);}
vec2 w2(vec2 p){return texture(uWelle,p).xy-.5;}
void main(){vec3 A=vW-cameraPosition;float d=length(A);vec3 V=-A/d;vec2 p=vK;float h=cameraPosition.y-vW.y;
 float land=vK.x-ufer(vK.y);
 vec2 n=w2(p*.047+uZeit*vec2(.006,.011))*.40*exp(-d*.0011)+w2(p.yx*.0132+uZeit*vec2(-.0024,.0041))*.34*exp(-d*.00038)+w2(p*.19+uZeit*vec2(.021,.03))*.34*exp(-d*.0045)+w2(p*.0031+.3+uZeit*.0006)*.16*exp(-d*.00012);
 float flaute=texture(uWelle,p*.00055+.2).b*.6+texture(uWelle,p.yx*.0017+.7).b*.4;n*=.62+.75*flaute;
 vec3 N=normalize(vec3(n.x,1.,n.y));float sg=.10+.10*flaute;float nv=max(V.y,.004);
 float F=.02+.98*pow(1.-max(dot(N,V),0.),5.);F=min(F,.44);F*=1./(1.+sg*2.2);
 vec3 r=reflect(-V,N);r.y=abs(r.y)+sg*.55;vec3 spg=himmel(normalize(r),.45);
 float licht=smoothstep(-.02,.5,uSonne.y);vec3 kern=uHimF*vec3(.010,.052,.118)+uSonneF*licht*vec3(.0022,.0125,.0245);
 float seicht=smoothstep(34.,1.,land+flaute*14.-6.)*exp(-d*.0009);float grund=smoothstep(.45,.62,texture(uWelle,p*.021).b);kern=mix(kern,(uHimF*.35+uSonneF*licht*.55)*mix(vec3(.035,.20,.215),vec3(.03,.085,.085),grund),seicht*.85);
 float sturz=0.;
 if(uFlach.x>0.){ // helle Bucht: Sand, dunkler Fels am Grund, Lichtnetz; Grenzen in Metern
  vec2 q=vW.xz+n*3.;float rand=(texture(uWelle,q*.012).b-.5)*26.+(texture(uWelle,q*.05).b-.5)*8.;float s=smoothstep(uFlach.x,uFlach.y,q.x+rand)*smoothstep(uFlach.z,uFlach.w,q.y+rand);float g=grundbild(q+3.),li=1.-abs(texture(uWelle,q*.16+uZeit*.012).b-texture(uWelle,q.yx*.13-uZeit*.010).b)*7.;li=max(li,0.);li*=li;
  vec3 t=mix(vec3(.010,.115,.150),vec3(.045,.300,.290),s*s);t=mix(t,vec3(.018,.070,.068),g*.72*s);t*=.86+.55*li*s*(1.-g*.6);kern=mix(kern,(uHimF*.35+uSonneF*licht*.55)*t,s);}
 if(uSturz.z>0.){vec2 q=vW.xz-uSturz.xy;float r=length(q)/uSturz.w,s1=texture(uWelle,q*.055-normalize(q+.01)*uZeit*.02).b,s2=texture(uWelle,q.yx*.16+normalize(q.yx+.01)*uZeit*-.05).b,s3=texture(uWelle,q*.41+uZeit*.04).b;n+=normalize(q+.01)*sin(r*9.-uZeit*4.+s1*6.)*.16*exp(-r*.8);
  sturz=max(smoothstep(1.25,.45,r+(s1-.5)*1.6+(s3-.5)*.8),smoothstep(3.6,.7,r+(s1-.5)*2.2)*smoothstep(.47,.60,s2*.5+s1*.25+s3*.25))*uSturz.z;}
 vec3 L=kern*(.86+.28*flaute)*(1.+n.x*.35)*(1.-F)+spg*F;
 vec3 hv=normalize(uSonne+V);float a2=mix(.0016,.022,clamp(d*.00035,0.,1.)+.1);vec3 Ng=normalize(vec3(n.x*1.2,1.,n.y*1.2));float nh=max(dot(Ng,hv),0.);float D=a2/(3.1416*pow(nh*nh*(a2-1.)+1.,2.));
 L+=uSonneF*smoothstep(0.,.03,uSonne.y)*min(D,60.)*(.02+.98*pow(1.-max(dot(V,hv),0.),5.))*.20/max(.12,nv+.15);
 float br=smoothstep(4.5,.0,land+(texture(uWelle,p*.05+uZeit*.012).b-.5)*9.+sin(uZeit*.5+p.y*.09)*1.2);float sch=br*smoothstep(.45,.75,texture(uWelle,p*.13-uZeit*.01).b+br*.2)*step(0.,d);
 L=mix(L,(uHimF*.6+uSonneF*licht*.55)*.75,sch*.8*exp(-d*.0006));
 L=mix(L,(uHimF*.6+uSonneF*licht*.55)*.82,min(sturz,1.)*.94);
 float dn=1.-exp(-d*.000017);L=mix(L,dunstfarbe(-V)*vec3(.80,.93,1.05),clamp(dn*.8,0.,1.));L=mix(L,dunstfarbe(-V),smoothstep(.0016,.0,V.y)*.45);
 aus=ausgabe(L,1.);}` })); m.frustumCulled = false; return m;
}
export function kuppel(gemein) {
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 1, 3, -1, 1, -1, 3, 1], 3));
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, depthWrite: false, side: THREE.DoubleSide, uniforms: gemein, vertexShader: 'out vec3 vD;void main(){vec3 d=vec3((position.x+projectionMatrix[2][0])/projectionMatrix[0][0],(position.y+projectionMatrix[2][1])/projectionMatrix[1][1],-1.);vD=transpose(mat3(viewMatrix))*d;gl_Position=vec4(position.xy,.999995,1.);}',
    fragmentShader: `precision highp float;in vec3 vD;out vec4 aus;uniform float uKup;${GLSL}
void main(){vec3 d=normalize(vD);vec3 c=himmel(d,0.)*uKup;float s=dot(d,uSonne);c+=uSonneF*smoothstep(.99995,.99999,s)*3.;aus=ausgabe(c,1.);}` }));
  m.frustumCulled = false; m.renderOrder = 9; return m;
}

/* Macchia: Büsche als Karten zur Kamera, nur in der Nähe; Licht aus der Karte und der Sonnensicht des Hangs */
export function macchiaListe(k, klein) {
  const { X, Y, NZ, NS, zs, geometrie: g } = k, Q = g.attributes.q4.array, S = g.attributes.s4.array, N = g.attributes.nor.array, ort = [], art = [], li = [], li2 = []; let s = 5; const zuf = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 1; i < NS - 1; i++) { const z = zs[i], d = Math.abs(z), sp = Math.abs(zs[i + 1] - zs[i - 1]) / 2; if (d > (klein ? 420 : 900)) continue;
    for (let j = 6; j < NZ - 2; j++) { const q = i * NZ + j, gr = Q[q * 4 + 2] / 255, dy = (Y[j + 1] - Y[j - 1]) / 2; const gruppe = st(.12, .50, rausch(z / 8 + 3, Y[j] / 6, 2.2) + rausch(z / 25, Y[j] / 19, 8.8) * .7); let w = (gr * .035 + (N[q * 4 + 1] > 12 ? .15 : .05) * gruppe) * (d < 70 ? 8 : 6) * sp * dy / Math.max(.16, N[q * 4] / 127) * (d < 45 ? 1 : 45 / d) * (d > 60 ? .22 : 1); if (z < -13 && z > -36 && Y[j] > 82 && Y[j] < 95.4) w *= 1.6; if (Y[j] < 7) w *= .15; if (z < -10 && z > -14 && Y[j] > 117 && Y[j] < 150 && N[q * 4] < 60) w = Math.max(w, 5); w *= klein ? .8 : 1;
      while (w > 0 && zuf() < w) { w -= 1; const f = zuf() - .5, e = zuf() - .5, x = X[q], fern = Math.max(1, d / 130), kf = z > 14 && zuf() < .35, gro = (kf ? 5 + 5 * zuf() : .8 + 2.0 * zuf() * zuf() + .5 * zuf()) * Math.min(3.2, fern); const yy = Y[j] + e * dy, zz = z + f * sp, xx = k.bei(yy, zz); if (xx < -1e8 || Math.abs(xx - x) > (z < -9 && z > -14 && yy > 117 ? 40 : 6) || TERRASSEN.some(([h, tf, a, b, hh]) => zz > (tf ? a + .1 - Math.max(0, gro - 2) * .4 : a - .6 - gro * .5) && zz < b + gro * .3 && yy > h - 1.7 - gro * 1.45 && yy < h + (hh > 30 ? hh : 6))) continue; ort.push(xx - .12 * gro, yy - .10 * gro, zz, gro); art.push(kf ? 6 + (zuf() * 2 | 0) : zuf() * 6 | 0, zuf(), Q[q * 4] / 255, zuf() < .5 ? -1 : 1); li.push(S[q * 4], S[q * 4 + 1], S[q * 4 + 2], S[q * 4 + 3]); li2.push(Q[q * 4 + 1]); } } }
  return { ort, art, li, li2 };
}
export const macchia = (gemein, tex, { ort, art, li, li2 }) => strauchnetz(gemein, tex, ort, art, li, li2);
/* Büsche eines Kapitels: liste [[x, y, z, Größe], …], dieselben gescannten Sträucher wie am Hang */
export function buesche(gemein, tex, liste) {
  const ort = [], art = [], li = [], li2 = []; liste.forEach(([x, y, z, g], i) => { const q = k => { const v = Math.sin(i * 91.7 + k * 37.3) * 43758.5; return v - Math.floor(v); }; ort.push(x, y, z, g); art.push(q(1) * 6 | 0, q(2), .85, q(3) < .5 ? -1 : 1); li.push(255, 255, 255, 255); li2.push(255); });
  return strauchnetz(gemein, tex, ort, art, li, li2);
}
function strauchnetz(gemein, tex, ort, art, li, li2) {
  const b = new THREE.InstancedBufferGeometry(); b.setAttribute('position', new THREE.Float32BufferAttribute([-.5, 0, 0, .5, 0, 0, .5, 1, 0, -.5, 1, 0], 3)); b.setIndex([0, 1, 2, 0, 2, 3]); b.setAttribute('ort', new THREE.InstancedBufferAttribute(new Float32Array(ort), 4)); b.setAttribute('art', new THREE.InstancedBufferAttribute(new Float32Array(art), 4)); b.setAttribute('li', new THREE.InstancedBufferAttribute(new Uint8Array(li), 4, true)); b.setAttribute('li2', new THREE.InstancedBufferAttribute(new Uint8Array(li2), 1, true)); b.instanceCount = art.length / 4;
  const m = new THREE.Mesh(b, new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, side: THREE.DoubleSide, alphaToCoverage: true, uniforms: { ...gemein, uBusch: { value: tex } },
    vertexShader: TIEFE + 'in vec4 ort,art,li;in float li2;uniform float uZeit;uniform vec4 uGewicht;uniform vec2 uGewicht2;out vec2 vU;out vec3 vW,vR,vV;out vec3 vA;void main(){vec4 o=modelMatrix*vec4(ort.xyz,1.);vec3 a=cameraPosition-o.xyz;vec3 r=normalize(cross(vec3(0.,1.,0.),a)),h=normalize(mix(vec3(0.,1.,0.),cross(normalize(a),r),.55));vec3 w=o.xyz+(r*position.x*art.w+h*position.y)*ort.w+r*sin(uZeit*.9+ort.z)*.012*position.y*ort.w;vW=w;vR=r;vV=h;float n=art.x;vU=vec2((mod(n,4.)+.5+position.x*.985)/4.,(floor(n/4.)+1.-position.y*.985-.006)/2.);vA=vec3(art.y,art.z,smoothstep(.2,.7,dot(li,uGewicht)+li2*uGewicht2.x));gl_Position=fern(projectionMatrix*viewMatrix*vec4(w,1.));}',
    fragmentShader: `precision highp float;in vec2 vU;in vec3 vW,vR,vV,vA;out vec4 aus;uniform sampler2D uBusch;uniform vec3 uHimF;${GLSL}
void main(){KLIPP(vW.y) vec4 t=texture(uBusch,vU);float a=smoothstep(.25,.62,t.a);if(a<.05||(uAus<.5&&a<.5))discard;vec3 V=normalize(cameraPosition-vW);vec2 n=t.xy*2.-1.;vec3 N=normalize(vR*n.x+vV*n.y+V*sqrt(max(.05,1.-dot(n,n))));float nl=dot(N,uSonne);
 vec3 c=mix(vec3(.040,.062,.022),vec3(.105,.112,.045),vA.x)*(.35+1.1*t.b);vec3 L=c*(uHimF*vA.y*(.55+.45*N.y)*t.b*1.5+uSonneF*vA.z*(max(nl*.85+.15,0.)*t.b*.85+.02));
 float d=distance(cameraPosition,vW),dn=1.-exp(-d*.00050);L=mix(L,dunstfarbe(-V)*vec3(.60,.80,1.02),dn*.88);aus=ausgabe(L,a);}` })); m.frustumCulled = false; return m;
}

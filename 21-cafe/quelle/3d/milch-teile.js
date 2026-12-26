// Bauteile der Bühne „Milch“: Kännchen, Dampflanze, Tasse, Untertasse, Milchstrahl. Alle Maße in Zentimetern.
import { BufferGeometry, BufferAttribute, LatheGeometry, Vector2, Vector3, CatmullRomCurve3, DynamicDrawUsage } from 'three';
import { klemm, weich, misch, profil } from './gemeinsam.js';

// sRGB-Zielton -> Lichtwert vor der Tonwertkurve des Schluss-Passes
const zurueck = (v) => {
  const s = v / 255, y = Math.min(.985, s <= .04045 ? s / 12.92 : ((s + .055) / 1.055) ** 2.4);
  const a = 2.51 - 2.43 * y, b = .03 - .59 * y;
  return (-b + Math.sqrt(b * b + .56 * y * a)) / (2 * a);
};
// sehr helle Töne (Milch) bleiben echte Rückstrahlwerte unter 1
const rueck = (f) => { const l = f.map((v) => (v / 255) ** 2.2 * .98), z = f.map(zurueck), t = klemm((Math.max(...z) - .60) / .30); return z.map((v, i) => misch(v, l[i], t)); };
export const ton = (...f) => `vec3(${rueck(f).map((v) => v.toFixed(4)).join(',')})`;

// ---- Kännchen ---------------------------------------------------------------
export const KANNE = { hoehe: 10, wand: .10 };
const verlauf = (y) => { const t = klemm((y - 1.6) / 8.4); return t * t * (1.6 - .6 * t); };
const radius = (y) => {
  let r = 4.5 - .86 * verlauf(y);
  if (y < 1.1) { const k = 1.1 - y; r -= 1.1 - Math.sqrt(Math.max(0, 1.21 - k * k)); }
  return r - .10 * weich(2.4, 0, y);
};
const nase = (w) => Math.exp(-Math.pow(Math.abs(w) / .27, 1.7));
const ausguss = (w, y) => {
  const h = klemm((y - 5.4) / 4.6);
  return 1.32 * nase(w) * h * h * (1.25 - .25 * h) - .07 * Math.exp(-Math.pow((Math.abs(w) - .62) / .24, 2)) * h * h;
};
export const lippeHoch = (w, y) => .34 * nase(w) * weich(7.6, 10, y);
export const innenRadius = (w, y) => radius(y) + ausguss(w, y) - KANNE.wand;
export const LIPPE = { y: KANNE.hoehe + .34, z: innenRadius(0, KANNE.hoehe) + .06 };

// dieselbe Form für den Milchspiegel im Kännchen
export const KANNE_GLSL = /* glsl */`
float kRad(float y){ float t=clamp((y-1.6)/8.4,0.,1.); float r=4.5-.86*t*t*(1.6-.6*t); if(y<1.1){ float k=1.1-y; r-=1.1-sqrt(max(0.,1.21-k*k)); } return r; }
float kNase(float w){ return exp(-pow(abs(w)/.27,1.7)); }
float kInnen(vec3 p){ float w=atan(p.x,p.z), n=kNase(w); float y=p.y-.34*n*smoothstep(7.6,10.,p.y); float h=clamp((y-5.4)/4.6,0.,1.);
  return kRad(y)+1.32*n*h*h*(1.25-.25*h)-.07*exp(-pow((abs(w)-.62)/.24,2.))*h*h-.10; }`;

export function kannenForm(handy) {
  const S = handy ? 120 : 200, P = []; // [y, Versatz nach innen, innen?]
  for (let i = 0; i <= 14; i++) { const a = i / 14 * Math.PI / 2; P.push([1.1 - 1.1 * Math.cos(a), 0, 0]); }
  for (let i = 1; i <= 44; i++) P.push([1.1 + 8.9 * i / 44, 0, 0]);
  const W = KANNE.wand, rand = P.length;
  for (let k = 1; k <= 9; k++) { const a = Math.PI * k / 10; P.push([10 + Math.sin(a) * W * .62, W * .5 * (1 - Math.cos(a)), k > 6 ? 1 : 0]); }
  for (let i = 44; i >= 0; i--) P.push([1.1 + 8.9 * i / 44, W, 1]);
  for (let i = 12; i >= 0; i--) { const a = i / 14 * Math.PI / 2; P.push([W + 1.1 - 1.1 * Math.cos(a), W, 1]); }
  const pos = [], uv = [], inn = [], idx = [];
  // dichtere Teilung am Ausguss
  const winkel = (j) => { const t = j / S * 2 - 1; return Math.PI * (.42 * t + .58 * t * t * t); };
  P.forEach(([y, d, i], n) => {
    for (let j = 0; j <= S; j++) {
      const w = winkel(j), yy = Math.min(y, 10), r = radius(Math.max(0, yy)) + ausguss(w, yy) - d;
      pos.push(Math.sin(w) * r, y + lippeHoch(w, yy), Math.cos(w) * r); uv.push(w / 6.2831853 + .5, y / 10); inn.push(i);
    }
    if (n) for (let j = 0; j < S; j++) { const a = (n - 1) * (S + 1) + j, b = a + S + 1; idx.push(a, a + 1, b, b, a + 1, b + 1); }
  });
  // Böden
  for (const [ring, i] of [[0, 0], [P.length - 1, 1]]) {
    const m = pos.length / 3, y = pos[ring * (S + 1) * 3 + 1]; pos.push(0, y, 0); uv.push(.5, 0); inn.push(i);
    for (let j = 0; j < S; j++) { const a = ring * (S + 1) + j; if (i) idx.push(m, a, a + 1); else idx.push(m, a + 1, a); }
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3)); g.setAttribute('uv', new BufferAttribute(new Float32Array(uv), 2));
  g.setAttribute('aInnen', new BufferAttribute(new Float32Array(inn), 1)); g.setIndex(idx); g.computeVertexNormals();
  naht(g, S, P.length);
  return g;
}
function naht(g, S, reihen) {
  const n = g.attributes.normal, v = new Vector3();
  for (let i = 0; i < reihen; i++) { const a = i * (S + 1), b = a + S; v.set(n.getX(a) + n.getX(b), n.getY(a) + n.getY(b), n.getZ(a) + n.getZ(b)).normalize(); n.setXYZ(a, v.x, v.y, v.z); n.setXYZ(b, v.x, v.y, v.z); }
}
// flacher Bandgriff gegenüber dem Ausguss
export function kannenGriff(handy) {
  const k = new CatmullRomCurve3([[3.50, 8.75], [4.6, 9.05], [6.0, 8.95], [6.75, 8.2], [6.85, 6.6], [6.55, 4.6], [6.0, 3.1], [5.35, 2.35], [4.42, 2.6]].map(([z, y]) => new Vector3(0, y, -z)), false, 'centripetal');
  return schlauch(k, handy ? 40 : 70, handy ? 14 : 22, (t) => [.60 + .14 * Math.exp(-t * 12), .15]);
}
// Schlauch mit überelliptischem Querschnitt [halbe Breite in x, halbe Dicke]
function schlauch(k, L, Q, mass, hoch = .7) {
  const pos = [], uv = [], idx = [];
  for (let i = 0; i <= L; i++) {
    const t = i / L, p = k.getPointAt(t), T = k.getTangentAt(t), n = new Vector3(0, -T.z, T.y), [b, d] = mass(t);
    for (let j = 0; j <= Q; j++) {
      const a = j / Q * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), x = Math.sign(s) * Math.abs(s) ** hoch * b, q = Math.sign(c) * Math.abs(c) ** hoch * d;
      pos.push(p.x + x, p.y + n.y * q, p.z + n.z * q); uv.push(j / Q, t);
    }
    if (i) for (let j = 0; j < Q; j++) { const a = (i - 1) * (Q + 1) + j, b2 = a + Q + 1; idx.push(a, a + 1, b2, b2, a + 1, b2 + 1); }
  }
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3)); g.setAttribute('uv', new BufferAttribute(new Float32Array(uv), 2));
  g.setAttribute('aInnen', new BufferAttribute(new Float32Array(pos.length / 3), 1)); g.setIndex(idx); g.computeVertexNormals(); naht(g, Q, L + 1);
  return g;
}

// ---- Dampflanze: Rohr 9 mm, Düsenkopf mit Absatz -------------------------------
export function lanzenForm(handy) {
  const g = new LatheGeometry(profil([
    [0, 0], [.16, .0, .05], [.36, .12, .14], [.44, .40, .12], [.46, 1.02, .03], [.42, 1.06, .02], [.42, 1.14, .02], [.50, 1.18, .04], [.50, 1.95, .04], [.45, 2.02, .03], [.45, 4.10, .02],
    [.52, 4.14, .03], [.52, 4.42, .03], [.47, 4.46, .02], [.47, 30]
  ], 6), handy ? 40 : 72);
  g.setAttribute('aInnen', new BufferAttribute(new Float32Array(g.attributes.position.count), 1));
  return g;
}

// ---- Tasse und Untertasse ----------------------------------------------------
export const TASSE = { hoehe: 5.75, sockel: .62, rand: 6.37 };
export function tassenForm(handy) {
  const kurve = new CatmullRomCurve3([[2.35, .34], [3.10, .78], [3.86, 1.62], [4.34, 2.75], [4.60, 4.1], [4.70, 5.1], [4.73, 5.60]].map(([x, y]) => new Vector3(x, y, 0)), false, 'centripetal');
  const aussen = kurve.getPoints(44).map((v) => new Vector2(v.x, v.y)), W = .32, o = aussen[aussen.length - 1], rand = [], innen = [];
  for (let k = 1; k <= 14; k++) { const a = Math.PI * k / 15; rand.push(new Vector2(o.x - W / 2 + Math.cos(a) * W / 2, o.y + Math.sin(a) * W * .47)); }
  for (let i = aussen.length - 1; i >= 0; i--) {
    const a = aussen[Math.max(0, i - 1)], b = aussen[Math.min(aussen.length - 1, i + 1)], t = b.clone().sub(a).normalize(), d = W + .14 * (1 - i / aussen.length);
    innen.push(new Vector2(aussen[i].x - t.y * d, aussen[i].y + t.x * d));
  }
  const fuss = [[0, .22], [1.75, .22], [1.86, .16], [1.90, .05], [1.98, 0], [2.18, 0], [2.27, .05], [2.30, .16], [2.32, .26]].map(([x, y]) => new Vector2(x, y));
  const u = innen[innen.length - 1], boden = [new Vector2(u.x * .82, u.y - .10), new Vector2(u.x * .5, u.y - .17), new Vector2(0, u.y - .19)];
  const g = new LatheGeometry([...fuss, ...aussen, ...rand, ...innen, ...boden], handy ? 112 : 180);
  const I = [...innen].reverse(), v = [0];
  for (let i = 1; i < I.length; i++) { const a = I[i - 1], b = I[i]; v.push(v[i - 1] + Math.PI * (a.x * a.x + a.x * b.x + b.x * b.x) / 3 * Math.max(0, b.y - a.y)); }
  const pegel = (ccm) => { let i = 1; while (i < v.length - 1 && v[i] < ccm) i++; const t = klemm((ccm - v[i - 1]) / Math.max(1e-6, v[i] - v[i - 1])); return { y: misch(I[i - 1].y, I[i].y, t), r: misch(I[i - 1].x, I[i].x, t) }; };
  return { g, pegel };
}
export function tassenHenkel(handy) {
  const k = new CatmullRomCurve3([[4.55, 4.70], [5.05, 4.86], [5.95, 4.90], [6.72, 4.40], [6.98, 3.52], [6.62, 2.66], [5.80, 2.12], [4.95, 1.94], [3.96, 1.98]].map(([x, y]) => new Vector3(0, y, x)), false, 'centripetal');
  const g = schlauch(k, handy ? 56 : 90, handy ? 20 : 32, (t) => { const f = Math.exp(-t * 13) + Math.exp(-(1 - t) * 13); return [.58 - .06 * Math.sin(t * Math.PI) + .36 * f, .36 + .18 * f]; }, 1);
  g.rotateY(Math.PI / 2); // Henkel zeigt nach +x
  return g;
}
export function untertassenForm(handy) {
  return new LatheGeometry(profil([
    [0, .30], [2.3, .30, .1], [2.55, 0, .06], [3.05, 0, .06], [3.3, .28, .2], [5.4, .70, 1.2], [7.35, 1.62, .5], [7.62, 1.80, .07], [7.56, 1.95, .09], [7.32, 1.86, .10], [5.3, .98, 1.3], [3.25, .66, .5], [2.80, .62, .1], [2.62, .55, .06], [0, .55]
  ], 10), handy ? 128 : 200);
}

// ---- Milchstrahl: Rinne im Ausguss, Lippe, Wurfparabel, kleiner Kragen am Spiegel -----
export function strahlNetz(handy) {
  const L = handy ? 46 : 64, Q = handy ? 16 : 24, pos = new Float32Array((L + 1) * (Q + 1) * 3), nor = new Float32Array(pos.length), idx = [];
  for (let i = 1; i <= L; i++) for (let j = 0; j < Q; j++) { const a = (i - 1) * (Q + 1) + j, b = a + Q + 1; idx.push(a, a + 1, b, b, a + 1, b + 1); }
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(pos, 3).setUsage(DynamicDrawUsage)); g.setAttribute('normal', new BufferAttribute(nor, 3).setUsage(DynamicDrawUsage)); g.setIndex(idx);
  const G = 981;
  // lippe: Weltpunkt, h: Fallhöhe, v0: Austritt cm/s, dick: Durchmesser an der Lippe, von/bis: Anteil der Fallzeit, der schon/noch Milch führt
  const stelle = ({ lippe, h, v0, dick, von, bis }) => {
    const T = Math.sqrt(2 * Math.max(h, .02) / G), I = Math.round(L * .28);
    const p = new Vector3(), t = new Vector3();
    for (let i = 0; i <= L; i++) {
      let a, b;
      if (i <= I) { // im Ausguss, läuft über die Lippe
        const u = i / I, s = (1 - u) * 1.5;
        p.set(lippe.x, lippe.y - .05 * u * u - (.10 + dick * .1) * (1 - u) * (1 - u), lippe.z - s); t.set(0, .10 * (1 - u) - .12 * u, 1).normalize();
        a = misch(.22, dick * .47, weich(0, .8, u)); b = misch(.02, dick * .27, u);
        if (von > 0) { a *= 1 - von; b *= 1 - von; }
      } else {
        const q = von + (bis - von) * (i - I) / (L - I), z = q * T, y0 = lippe.y - .05;
        p.set(lippe.x, y0 - G * z * z / 2 * (1 - .05 / Math.max(h, .1)), lippe.z + v0 * z); t.set(0, -G * z - 4, v0).normalize();
        const v = Math.hypot(v0, G * z), r = dick * .5 * Math.max(.60, Math.sqrt(v0 / v));
        const k = weich(0, .35, q);
        a = misch(dick * .47, r, k); b = misch(dick * .27, r, k);
        // Kragen, wo der Strahl eintaucht
        const rest = p.y - (lippe.y - h); if (bis > .97) { const f = .32 * Math.exp(-Math.max(rest, 0) / .10); a *= 1 + f; b *= 1 + f; }
        // runde Enden, solange der Strahl anläuft oder abreißt
        const w = (T * v0 + h), e1 = bis < .97 ? (bis - q) * w : 9, e0 = von > .01 ? (q - von) * w : 9, e = Math.min(e1, e0) / .32;
        if (e < 1) { const f = Math.sqrt(Math.max(0, 1 - (1 - e) * (1 - e))); a *= f; b *= f; }
        if (i === L) p.y -= bis > .97 ? .12 : 0;
      }
      const By = t.z, Bz = -t.y; // Normale in der y/z-Ebene
      for (let j = 0; j <= Q; j++) {
        const w = j / Q * Math.PI * 2, c = Math.cos(w), s = Math.sin(w), n = (i * (Q + 1) + j) * 3;
        pos[n] = p.x + c * a; pos[n + 1] = p.y + s * b * By; pos[n + 2] = p.z + s * b * Bz;
        const l = Math.hypot(c * b, s * a) || 1; nor[n] = c * b / l; nor[n + 1] = s * a / l * By; nor[n + 2] = s * a / l * Bz;
      }
    }
    g.attributes.position.needsUpdate = true; g.attributes.normal.needsUpdate = true;
  };
  return { g, stelle, weite: (h, v0) => v0 * Math.sqrt(2 * Math.max(h, .02) / G) };
}

// Grube, Rohbau, Seitenschutz, Fassade. Achsraster 6,6 x 7,2 m, 5 Geschosse. Startzeiten = Scrollstand p (0 = Kapitel 1).
import { T, V, Netz, Satz, wuerfel, misch, kette, gliedGeo, vieleMal } from './geo.js'
import { stoff, U, RAUSCH } from './stoff.js'
import { scheibe, fenster, WAND, STUFE } from './lasten.js'
export const AX = 13.45, AZ = 11.05, SX = [-13.2, -6.6, 0, 6.6, 13.2], SZ = [-10.8, -3.6, 3.6, 10.8], Y = [0, 3.3, 6.3, 9.3, 12.3, 15.6], O = { x0: -5.75, x1: -2.25, z0: 3.3, z1: 5.1 }, GR = { x: 15, z: 12.6, t: 6.4 }
export const LUECKE = 1                                                               // Feld der Nordseite, das in Kapitel 7 geschlossen wird
const T0 = [1.40, 1.50, 1.60, 1.70, 3.38, 3.62]                                       // Decke ueber UG, EG, 1., 2., 3., 4. OG

export function grube(M) {
  const g = new T.Group(), s = new Satz(M), r = wuerfel(5), { x: A, z: B, t: H } = GR, h = s.get('bohle'), st = s.get('traeger'), rand = [[-A, -B, A, -B], [A, -B, A, B], [A, B, -A, B], [-A, B, -A, -B]]
  for (const [x0, z0, x1, z1] of rand) {
    const L = Math.hypot(x1 - x0, z1 - z0), ry = -Math.atan2(z1 - z0, x1 - x0), n = Math.round(L / 1.9), f = L / n; for (const k of [h, st]) k.lage(x0, 0, z0, ry)     // lokal: x entlang, -z = nach aussen, +z = in die Grube
    for (let i = 0; i <= n; i++) { const x = i * f, d = (r() - .5) * .03, F = .8 + r() * .35; st.farbe(F, F * .97, F * .94); st.box(x - .15, -H - .4, -.02 + d, x + .15, .28 + r() * .12, .0 + d, .003); st.box(x - .15, -H - .4, -.30 + d, x + .15, .28, -.28 + d, .003); st.box(x - .006, -H - .4, -.28 + d, x + .006, .28, -.02 + d, 0) }
    for (let i = 0; i < n; i++) for (let y = -H, k = 0; y < -.02; k++) { const b = .19 + r() * .05, F = .62 + r() * .55, z = -.17 + r() * .025; h.farbe(F, F * (.94 + r() * .06), F * (.86 + r() * .1)); h.uv = [r() * 9, r() * 9]; h.box(i * f + .012, y, z - .05, (i + 1) * f - .012, Math.min(y + b - .012, .06), z, 0); y += b }
    const hi = s.get('erde'); hi.lage(x0, 0, z0, ry); hi.farbe(.35); hi.box(-.35, -H - .2, -.36, L + .35, -.03, -.31, 0); hi.farbe(1); hi.lage()
    h.uv = [0, 0]; st.farbe(.9); for (const y of [-1.7, -4.3]) { st.box(.3, y - .13, .0, L - .3, y - .115, .11, .003); st.box(.3, y + .115, 0, L - .3, y + .13, .11, .003); st.box(.3, y - .115, .01, L - .3, y + .115, .02, 0); for (let i = 0; i < n; i += 2) { const x = (i + .5) * f; st.farbe(1.1); st.box(x - .13, y - .13, .1, x + .13, y + .13, .13, .004); st.rohr([x, y, .12], [x, y, .2], .05, 10); st.rohr([x, y, .2], [x, y, .33], .016, 8); st.farbe(.9) } }
  }
  // Sohle: Schotter, Sauberkeitsschicht, Anschlusskoerbe, Stapel
  for (const k of [h, st]) k.lage(); const so = s.get('erde'); so.box(-A - .4, -H - .2, -B - .4, A + .4, -H, B + .4, 0); const be = s.get('decke'); be.box(-AX, -H, -AZ, 3.2, -H + .1, AZ, .02); be.box(3.4, -H, -AZ, AX, -H + .08, 1.2, .02)
  const bw = s.get('bewehrung'); for (const x of SX) for (const z of SZ) if (x < 3 && !(x === -6.6 && z === -3.6)) stummel(bw, x, -H + .1, z, 1.1, r)
  const hz = s.get('holz'); for (const [x, z, a, n] of [[5.2, 6.4, .3, 6], [7.5, -6.5, 1.2, 9], [-9, 7.4, .1, 5], [11.2, 7.8, 1.5, 7]]) { hz.lage(x, -H + .1, z, a); for (let i = 0; i < n; i++) for (let j = 0; j < 5; j++) { const F = .75 + r() * .4; hz.farbe(F, F * .95, F * .85); hz.box(-2 + r() * .1, i * .06, j * .24 - .6, 2, i * .06 + .05, j * .24 - .38, .004) } } hz.lage()
  for (const [x, z, a] of [[8.4, 3.2, .7], [10.2, -2.2, .2], [6.2, 9.8, 0]]) { bw.lage(x, -H + .08, z, a); for (let i = 0; i < 40; i++) { const F = .8 + r() * .3; bw.farbe(F, F * .95, F * .9); bw.rohr([-3 + r() * .1, .03 + (i / 14 | 0) * .035, (i % 14) * .05 + r() * .02], [3, .03 + (i / 14 | 0) * .035, (i % 14) * .05 + r() * .02], .012, 5, .012, false) } } bw.lage()
  s.bau(g); return g
}
const stummel = (n, x, y, z, h, r, a = .15) => { for (const [i, j] of [[-1, -1], [0, -1], [1, -1], [1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0]]) { const F = .85 + r() * .3, k = h * (.9 + r() * .16); n.farbe(F, F * .94, F * .88); n.rohr([x + i * a, y, z + j * a], [x + i * a + (r() - .5) * .02, y + k, z + j * a + (r() - .5) * .02], .011, 6) } for (let k = .15; k < h * .75; k += .22) { const b = a + .015; for (const [p, q] of [[[-b, -b], [b, -b]], [[b, -b], [b, b]], [[b, b], [-b, b]], [[-b, b], [-b, -b]]]) n.rohr([x + p[0], y + k, z + p[1]], [x + q[0], y + k, z + q[1]], .005, 5, .005, false) } }
/** dreiteiliger Seitenschutz entlang eines Linienzugs, Pfosten aussen, Bretter innen */
export function schutz(hz, st, P, y, r, zu = false, feld = 2.2) {
  for (let q = 0; q < P.length - (zu ? 0 : 1); q++) {
    const [x0, z0] = P[q], [x1, z1] = P[(q + 1) % P.length], L = Math.hypot(x1 - x0, z1 - z0), ry = -Math.atan2(z1 - z0, x1 - x0), n = Math.max(1, Math.round(L / feld)), f = L / n; hz.lage(x0, y, z0, ry); st.lage(x0, y, z0, ry)
    for (let i = 0; i <= n; i++) { const x = Math.min(L - .05, Math.max(.05, i * f)); st.farbe(.9 + r() * .2); st.rohr([x, -.12, -.05], [x, 1.12, -.05], .021, 7); st.box(x - .05, -.14, -.075, x + .05, .02, -.025, .004); for (const h of [.52, .98]) st.box(x - .02, h - .02, -.05, x + .02, h, .035, 0) }
    for (let i = 0; i < n; i++) for (const [a, b] of [[0, .15], [.53, .64], [1.0, 1.11]]) { const F = .78 + r() * .42, d = (r() - .5) * .016; hz.farbe(F, F * (.93 + r() * .05), F * (.82 + r() * .1)); hz.uv = [r() * 7, r() * 7]; hz.box(i * f - .07, a + d, -.02 + (i % 2) * .031, (i + 1) * f + .07, b + d, .008 + (i % 2) * .031, .004) }
  }
  hz.uv = [0, 0]; hz.lage(); st.lage()
}
const ring = (x, z) => [[-x, z], [x, z], [x, -z], [-x, -z]]                          // gegen den Uhrzeiger, damit "innen" stimmt
export function rohbau(M, mach) {
  const g = new T.Group(), r = wuerfel(9), hoch = (t, y0) => (x, y, z) => [x, y0, z, t], quer = (t, z0) => (x, y, z) => [-AX, y, z, t + (x + AX) / 27 * .02]
  const be = new Netz(), de = new Netz()
  const loch = (n, y0, y1) => { n.box(-AX, y0, -AZ, O.x0, y1, AZ, .012); n.box(O.x1, y0, -AZ, AX, y1, AZ, .012); n.box(O.x0, y0, -AZ, O.x1, y1, O.z0, 0); n.box(O.x0, y0, O.z1, O.x1, y1, AZ, 0) }
  const kern = (y0, y1, t) => { be.wuchs(hoch(t, y0)); const w = .2, a = O.x0 - w, b = O.x1 + w, c = O.z0 - w, d = O.z1 + w; be.box(a, y0, c, b, y1, O.z0, .008); be.box(a, y0, O.z1, b, y1, d, .008); be.box(a, y0, O.z0, O.x0, y1, O.z1, .008); be.box(O.x1, y0, O.z0, b, y0 + .02, O.z1, 0); be.box(O.x1, y1 - .7, O.z0, b, y1, O.z1, .008) }
  const stuetzen = (y0, y1, t) => { for (const x of SX) for (const z of SZ) { if (z === -10.8 && x === 6.6 && y0 > 12) continue; be.wuchs(hoch(t + r() * .03, y0)); be.uv = [r() * 9, r() * 9]; be.box(x - .21, y0, z - .21, x + .21, y1, z + .21, .015) } be.uv = [0, 0] }
  // Keller
  be.wuchs(hoch(1.34, -GR.t)); for (const [a, b, c, d] of [[-AX, -AZ, AX, -AZ + .3], [-AX, AZ - .3, AX, AZ], [-AX, -AZ, -AX + .3, AZ], [AX - .3, -AZ, AX, AZ]]) be.box(a, -GR.t, b, c, -.3, d, .01)
  stuetzen(-GR.t, -.3, 1.32); for (let l = 0; l < 6; l++) {
    const t = T0[l], y = Y[l]; if (l !== 3) { de.wuchs(quer(t)); loch(de, y - .28, y); be.wuchs(quer(t)); for (const [a, b, c, d] of [[-AX, AZ - .34, AX, AZ], [AX - .34, -AZ, AX, AZ], [-AX, -AZ, -AX + .34, AZ]]) if (l) be.box(a, y - .5, b, c, y - .012, d, .012) }
    const tw = l === 3 ? 3.27 : t + .045; if (l < 5) { stuetzen(y, Y[l + 1] - .28, tw); kern(y, Y[l + 1] - .28, tw) }
    if (l < 5 && l !== 3) { be.wuchs(hoch(t + .05, y)); be.box(6.5, y, -3.6, 6.7, Y[l + 1] - .28, 1.2, .01); be.box(-9.9, y, -3.7, -6.6, Y[l + 1] - .28, -3.5, .01); if (l < 4) be.box(1.2, y, -3.7, 5.2, Y[l + 1] - .28, -3.5, .01) }
  }
  // Decke ueber dem 2. OG: Schalung, Randstreifen, Unterzug
  de.wuchs(quer(T0[3])); const y = Y[3]; loch(de, y - .28, y - .27); be.wuchs(quer(T0[3])); for (const [a, b, c, d] of [[-AX, AZ - .34, AX, AZ], [AX - .34, -AZ, AX, AZ], [-AX, -AZ, -AX + .34, AZ]]) be.box(a, y - .5, b, c, y - .285, d, .012); for (const [a, b, c, d] of [[-AX, AZ - .16, AX, AZ], [AX - .16, -AZ, AX, AZ], [-AX, -AZ, -AX + .16, AZ], [-AX, -AZ, AX, -AZ + .16]]) be.box(a, y - .29, b, c, y + .004, d, .008)
  g.add(be.bau(M.betonW), de.bau(M.deckeW))
  const sch = new Netz(); sch.wuchs(quer(T0[3] + .02)); sch.farbe(.9, .72, .5); loch(sch, y - .268, y - .262)
  const ab = new Netz(); ab.wuchs(hoch(T0[3] + .08, y - .5)); for (const [a, b, c, d] of [[-AX - .05, AZ, AX + .05, AZ + .045], [AX, -AZ, AX + .045, AZ], [-AX - .045, -AZ, -AX, AZ], [-AX - .05, -AZ - .045, AX + .05, -AZ]]) { const F = .8 + r() * .3; ab.farbe(F, F * .92, F * .78); ab.box(a, y - .46, b, c, y + .03, d, .004) } ab.farbe(.7); for (let i = -12; i <= 12; i++) { ab.box(i * 1.08 - .04, y - .5, AZ + .045, i * 1.08 + .04, y - .02, AZ + .12, .004); ab.box(i * 1.08 - .04, y - .5, -AZ - .12, i * 1.08 + .04, y - .02, -AZ - .045, .004) } for (let i = -10; i <= 10; i++) for (const s of [-1, 1]) ab.box(s > 0 ? AX + .045 : -AX - .12, y - .5, i * 1.05 - .04, s > 0 ? AX + .12 : -AX - .045, y - .02, i * 1.05 + .04, .004)
  g.add(sch.bau(M.schalW), ab.bau(mach.holz(3.34)))
  // Bewehrung der Decke, zwei Lagen, leicht unregelmaessig verlegt
  const bw = new Netz(), dx = .15; const stab = (a, b, f, t) => { bw.farbe(f, f * .92, f * .84); bw.wuchs(x => [-AX + .2, a[1], a[2], t]); bw.rohr(a, b, .0105, 5, .0105, false) }
  const gross = mach.klein ? .24 : .2; for (let z = -AZ + .22; z < AZ - .2; z += gross) { const q = [[-AX + .2, AX - .2]]; for (const [a, b] of (z > O.z0 - .03 && z < O.z1 + .03) ? [[-AX + .2, O.x0 - .05], [O.x1 + .05, AX - .2]] : q) { const m = misch(a, b, .3 + r() * .4), y1 = y - .185 + r() * .012, d = (r() - .5) * .07; const f = .75 + r() * .5; stab([a, y1, z], [m, y1, z + d], f, 1.79 + r() * .03); stab([m - .6, y1 + .016, z + d + .02], [b, y1 + .016, z + (r() - .5) * .05], f, 1.8 + r() * .03) } }
  for (let x = -AX + .22; x < AX - .2; x += gross) { const f = .75 + r() * .5, y1 = y - .165 + r() * .014, z = [[-AZ + .2, AZ - .2]]; bw.farbe(f, f * .92, f * .84); for (const [a, b] of (x > O.x0 - .03 && x < O.x1 + .03) ? [[-AZ + .2, O.z0 - .05], [O.z1 + .05, AZ - .2]] : z) { const m = misch(a, b, .3 + r() * .4), d = (r() - .5) * .08; bw.wuchs((X, Y, Z) => [X, y1, a, 1.8 + (x + AX) / 27 * .04]); bw.rohr([x, y1, a], [x + d, y1, m], .0105, 5, .0105, false); bw.rohr([x + d + .02, y1 + .015, m - .5], [x + (r() - .5) * .05, y1 + .015, b], .0105, 5, .0105, false) } }
  for (let i = 0; i < (mach.klein ? 90 : 220); i++) { const x = (r() - .5) * 26, z = (r() - .5) * 21, a = r() * 3.14, L = .5 + r() * 1.3; if (x > O.x0 - 1.4 && x < O.x1 + 1.4 && z > O.z0 - 1.4 && z < O.z1 + 1.4) continue; bw.wuchs(() => [x, y - .3, z, 1.86]); const f = .8 + r() * .5; bw.farbe(f, f * .92, f * .84); bw.rohr([x - Math.cos(a) * L, y - .135, z - Math.sin(a) * L], [x + Math.cos(a) * L, y - .128 + r() * .02, z + Math.sin(a) * L], .008, 5, .008, false) }
  g.add(bw.bau(M.bewehrungW, { wirft: !mach.klein }))
  // Anschlussbewehrung auf der Decke, Stuetzen und Treppenloch
  const an = new Netz(); for (const x of SX) for (const z of SZ) { an.wuchs((X, Yy, Z) => [X, y - .2, Z, 1.84]); stummel(an, x, y - .2, z, .95, r) } for (let i = 0; i < 12; i++) for (const [x, z] of [[misch(O.x0 + .1, O.x1 - .1, i / 11), O.z0 - .1], [misch(O.x0 + .1, O.x1 - .1, i / 11), O.z1 + .1]]) { if (i % 6 > 3) continue; an.farbe(.8 + r() * .4); an.wuchs((X, Yy, Z) => [X, y - .2, Z, 1.86]); an.rohr([x, y - .2, z], [x + (r() - .5) * .04, y + .42 + r() * .14, z + (r() - .5) * .04], .009, 6) } g.add(an.bau(mach.bewehrung(3.42)))
  // Die eine Stuetze, an der die Kamera hochfaehrt: Stahl eilt voraus
  const vor = new Netz(); for (let l = 0; l < 3; l++) { const a = l ? Y[l] : -GR.t + .1, b = Y[l + 1] + .6; vor.wuchs((X, Yy, Z) => [X, a, Z, 1.24 + l * .11]); for (const [i, j] of [[-1, -1], [0, -1], [1, -1], [1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0]]) vor.rohr([-6.6 + i * .15, a, -3.6 + j * .15], [-6.6 + i * .15, b, -3.6 + j * .15], .014, 7); for (let q = a + .2; q < b - .1; q += .16) { const c = .172; for (const [p, s] of [[[-c, -c], [c, -c]], [[c, -c], [c, c]], [[c, c], [-c, c]], [[-c, c], [-c, -c]]]) vor.rohr([-6.6 + p[0], q, -3.6 + p[1]], [-6.6 + s[0], q, -3.6 + s[1]], .006, 5, .006, false) } } g.add(vor.bau(M.bewehrungW))
  // Seitenschutz je Geschoss
  const sg = (l, t, ende) => { const h = new Netz(), s = new Netz(), w = (x, yy, z) => [x, Y[l], z, t]; h.wuchs(w); s.wuchs(w); l === 4 ? schutz(h, s, [[2.4, -AZ + .06], [-AX + .06, -AZ + .06], [-AX + .06, AZ - .06], [AX - .06, AZ - .06], [AX - .06, -AZ + .9]], Y[l], r) : schutz(h, s, ring(AX - .06, AZ - .06), Y[l] + (l === 3 ? .005 : 0), r, true); g.add(h.bau(mach.holz(ende)), s.bau(mach.stahl(ende))) }
  for (const [l, t, e] of [[0, 1.52, 5.42], [1, 1.62, 5.45], [2, 1.72, 5.5], [3, 1.86, 5.56], [4, 3.56, 6.22], [5, 3.76, 6.2]]) sg(l, t, e)
  { const h = new Netz(), s = new Netz(), w = (x, yy, z) => [x, y, z, 1.9]; h.wuchs(w); s.wuchs(w); schutz(h, s, [[O.x0 - .25, O.z0 - .22], [O.x1 + .3, O.z0 - .22], [O.x1 + .3, O.z1 + .1]].reverse(), y, r, false, 1.9); g.add(h.bau(mach.holz(3.34)), s.bau(mach.stahl(3.34))) }
  return g
}
/** Frischbeton der Decke: Fladen waechst aus dem Aufschlagpunkt, bis die Decke voll ist */
export function frisch(Q, klein) {
  const y = Y[3], NR = klein ? 70 : 100, NS = klein ? 96 : 144, P = [], I = []; for (let i = 0; i <= NR; i++) for (let j = 0; j <= NS; j++) { const r = 40 * (i / NR) ** 2.7, w = j / NS * Math.PI * 2; P.push(T.MathUtils.clamp(Q.x + Math.cos(w) * r, -AX + .01, AX - .01), y, T.MathUtils.clamp(Q.z + Math.sin(w) * r, -AZ + .01, AZ - .01)) }
  for (let i = 0; i < NR; i++) for (let j = 0; j < NS; j++) { const a = i * (NS + 1) + j, b = a + NS + 1; I.push(a, a + 1, b, a + 1, b + 1, b) }
  const g = new T.BufferGeometry(), n = P.length / 3; g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(new Float32Array(n * 3).map((_, i) => i % 3 === 1 ? 1 : 0), 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(n * 2).map((_, i) => P[(i >> 1) * 3 + (i % 2 ? 2 : 0)]), 2)); g.setAttribute('color', new T.Float32BufferAttribute(new Float32Array(n * 3).fill(1), 3)); g.setIndex(I)
  const uR = { value: 0 }, uH = { value: 0 }, uNass = { value: 1 }, uniforms = { uR, uH, uNass, uQ: { value: new T.Vector2(Q.x, Q.z) } }
  const fn = `uniform float uR,uH;uniform vec2 uQ;${RAUSCH}\nfloat fh(vec2 p){float r=length(p-uQ);vec3 q=vec3(p.x,p.y,1.7);float n=vn(q*1.1)*.62+vn(q*3.7)*.28+vn(q*11.)*.1;float f=uR+(n-.52)*min(uR*1.5,2.6);float s=smoothstep(f,f-mix(.22,1.5,clamp(uR*.2-.1,0.,1.)),r);float d=r/clamp(uR*.78,.16,.62);d*=.78+.5*vn(vec3(normalize(p-uQ+1e-4)*1.7,3.));float kl=vn(q*9.)*.45+vn(q*21.)*.35+vn(q*43.)*.2;return -.262+s*mix(.075,.262,smoothstep(.62,3.2,uR))+uH*exp(-d*d)*(.55+.9*kl)+s*(kl-.5)*.085*smoothstep(2.4,.5,r)*step(.01,uH);}`
  const m = stoff({ map: 'decke', nr: 'decke_n', mass: 4.6, rauh: 1, norm: 1.1, makro: .14, uniforms, vkopf: fn + 'varying vec3 vNF;', kopf: `uniform float uNass;varying vec3 vNF;`,
    vert: 'transformed.y+=fh(position.xz);{float e=.02+.0*uP;float a=fh(position.xz+vec2(e,0.)),b=fh(position.xz+vec2(0.,e)),c=fh(position.xz);vNF=normalize(vec3(-(a-c)/e,1.,-(b-c)/e));}'.replace('+.0*uP', ''), vertTiefe: 'transformed.y+=fh(position.xz);',
    innen: `if(vWelt.x>${O.x0}&&vWelt.x<${O.x1}&&vWelt.z>${O.z0}&&vWelt.z<${O.z1})discard;float nk=vn(vWelt*42.)*.5+vn(vWelt*95.)*.5;vec3 nassF=vec3(.19,.174,.148)*(.62+.76*nk);diffuseColor.rgb=mix(diffuseColor.rgb,nassF,uNass);roughnessFactor=mix(roughnessFactor,.36+.3*nk,uNass);` })
  const alt = m.onBeforeCompile; m.onBeforeCompile = q => { alt(q); q.fragmentShader = q.fragmentShader.replace('#include <normal_fragment_begin>', `#include <normal_fragment_begin>\nnormal=normalize((viewMatrix*vec4(vNF,0.)).xyz);{float kk=vn(vWelt*46.);normal=normalize(normal+uNass*(vec3(dFdx(kk),dFdy(kk),0.))*.9);}`).replace('mat3 tbn =', 'mat3 tbn =') }
  const o = new T.Mesh(g, m); o.receiveShadow = true; o.frustumCulled = false; o.userData = uniforms; return o
}
export function fassade(M) {
  const g = new T.Group(), n0 = new Netz(), ra0 = new Netz(), gl0 = new Netz(), vorn = [1, 2, 3, 4].map(() => [new Netz(), new Netz(), new Netz()]), ge = new Netz(), r = wuerfel(23), H = l => Y[l + 1] - Y[l], xa = AX + .02, za = AZ + .02, wA = xa * 2 / 8, wB = (za + .3) * 2 / 6
  const FA = [1.95, 1.55, 1.95, 1.3, 1.55, 1.95, 1.3, 1.95], FB = [1.95, 1.95, 1.3, 0, 1.3, 1.95]; let n = n0, ra = ra0, gl = gl0, alle
  for (let l = 0; l < 5; l++) for (let s = 0; s < 4; s++) {
    const A = s % 2 === 0, k = A ? 8 : 6, w = A ? wA : wB; for (let i = 0; i < k; i++) {
      if (s === 2 && l === 4 && i === LUECKE) continue
      [n, ra, gl] = s === 0 && l > 0 && i > 1 && i < 6 ? vorn[l - 1] : [n0, ra0, gl0]; alle = [n, ra, gl, ge]      // mittlere Felder der Suedseite lassen sich oeffnen
      const c = -(k - 1) / 2 * w + i * w, x = [c, xa, -c, -xa][s], z = [za, -c, -za, c][s], y = Y[l], lauf = [i, 8 + i, 14 + i, 22 + i][s] / 28; let t = l < 4 ? 5.46 + l * .07 + lauf * .06 : 6.27 + ((lauf + .22) % 1) * .3; if (s === 2 && l === 3) t = 6.31; if (s === 0 && l > 2 && x > -.5 && x < 6.8) t = 6.66 + (l === 4 ? .05 : 0)
      for (const q of alle) { q.lage(x, y, z, s * Math.PI / 2).wuchs((X, Yy, Z) => [X, y, Z, t]) }
      const h = H(l), eg = l === 0, f = (eg ? .62 : 1) * (.975 + r() * .05); n.farbe(f, f, f * (eg ? 1.01 : 1)); n.uv = [r() * 9, r() * 9]
      const b = (A ? FA : FB)[i], F = eg ? { b: Math.max(b, 1.15), h: 2.45, y: .3 } : { b, h: 2.0, y: .62 }
      if (!A && i === 3 && s === 1) {                                                // Loggia
        if (eg) { scheibe(n, w - .008, h - .008, .3, { b: 2.2, h: 2.5, y: .25 }); fenster(ra, gl, { b: 2.2, h: 2.5, y: .25 }, .12, false); continue }
        const a = w / 2; n.box(-a, 0, -1.7, -a + .22, h, .3, .01); n.box(a - .22, 0, -1.7, a, h, .3, .01); n.box(-a + .22, -.02, -1.6, a - .22, .1, .3, .01); n.box(-a + .22, h - .16, -1.6, a - .22, h, .3, .01); n.farbe(f * .92); n.lage(x - 1.75, y, z, Math.PI / 2); scheibe(n, w - .4, h, .2, { b: 2.4, h: 2.35, y: .12 }); n.lage(x, y, z, Math.PI / 2); ra.lage(x - 1.75, y, z, Math.PI / 2); gl.lage(x - 1.75, y, z, Math.PI / 2); gl.farbe(.5); fenster(ra, gl, { b: 2.4, h: 2.35, y: .12 }, .1, false)
        ge.farbe(1); ge.box(-a + .22, 1.02, .2, a - .22, 1.07, .25, .005); ge.box(-a + .22, .14, .21, a - .22, .17, .24, .003); for (let q = -a + .3; q < a - .25; q += .115) ge.box(q, .17, .218, q + .014, 1.02, .232, 0); continue
      }
      scheibe(n, w - .008, h - .008, .3, F); const v = r(); gl.farbe(...(v < .2 ? [2.6, 2.5, 2.3] : v < .34 ? [1.7, 1.65, 1.55] : (k => [k, k * 1.03, k * 1.06])(.6 + r() * .7))); fenster(ra, gl, F, .13, true, eg ? 0 : .52)
      if (eg || F.b < 1) continue
    }
  }
  ;[n, ra, gl] = [n0, ra0, gl0]; for (const q of [n, ra, gl, ge]) q.lage(); n.uv = [0, 0]; n.farbe(1); const X = xa + .3, Z = za + .3, y = Y[5]; n.wuchs((x, yy, z) => [x, y, z, 6.5]); ge.wuchs((x, yy, z) => [x, y, z, 6.52]); ge.farbe(1.6)
  for (const [a, b, c, d] of [[-X, Z - .3, X, Z], [-X, -Z, X, -Z + .3], [-X, -Z + .3, -X + .3, Z - .3], [X - .3, -Z + .3, X, Z - .3]]) { n.box(a, y - .004, b, c, y + .45, d, .008); ge.box(a - .02, y + .45, b - .02, c + .02, y + .48, d + .02, .004) }
  g.add(n.bau(M.fassadeW), ra.bau(M.rahmenW), gl.bau(M.glasW), ge.bau(M.gelaenderW)); g.userData.vorn = vorn.map(([a, b, c], i) => { const q = new T.Group(); q.add(a.bau(M.fassadeW), b.bau(M.rahmenW), c.bau(M.glasW)); q.userData.y = Y[i + 1]; g.add(q); return q }); return g
}
/** Sicherungsseil an der Decke des 4. OG */
export function leine(M) {
  const g = new T.Group(), n = new Netz(), k = new Netz(), x = 7.05, z = -8.8, yo = Y[5] - .28, yb = Y[4], L = []; k.box(x - .06, yo - .012, z - .06, x + .06, yo, z + .06, .002); kette([x, yo - .01, z], [x, yo - .92, z], { d: .009, l: .06, br: .032 }, L); k.schlauch(Array.from({ length: 14 }, (_, i) => [x + Math.sin(i / 14 * 6.283) * .03 * .8, yo - 1.0 + Math.cos(i / 14 * 6.283) * .075, z + Math.sin(i / 14 * 6.283) * .03 * .6]), .008, 30, 7, true)
  const y = yo - 1.06; n.schlauch([[x, y, z], [x - .1, y - .5, z - .07], [x - .42, y - 1.05, z - .3], [x - .85, y - 1.42, z - .55], [x - 1.3, yb + .22, z - .72], [x - 1.7, yb + .02, z - .7], [x - 1.95, yb + .014, z - .3], [x - 1.7, yb + .014, z + .1], [x - 1.35, yb + .014, z - .1], [x - 1.5, yb + .02, z - .45], [x - 1.85, yb + .03, z - .4], [x - 2.0, yb + .03, z - .05], [x - 1.75, yb + .035, z + .15]], .011, 160, 7); n.schlauch([[x, y, z], [x + .06, y - .6, z + .05], [x + .15, y - 1.2, z + .12], [x + .2, yb + .12, z + .15], [x + .05, yb + .014, z + .05], [x - .35, yb + .013, z - .1], [x - .7, yb + .013, z + .2], [x - .4, yb + .013, z + .55], [x + .1, yb + .013, z + .6]], .011, 120, 7)
  g.add(n.bau(M.leine), k.bau(M.stahl), vieleMal(gliedGeo(L.mass, 1), M.kette, L)); return g
}
/** Arbeitsraum wird verfuellt */
export function fuellung(M) { const n = new Netz(); n.wuchs((x, y, z) => [x, -GR.t, z, 1.36]); for (const [a, b, c, d] of [[-GR.x, -GR.z, GR.x, -AZ], [-GR.x, AZ, GR.x, GR.z], [-GR.x, -AZ, -AX, AZ], [AX, -AZ, GR.x, AZ]]) n.box(a, -GR.t, b, c, .0, d, 0); return n.bau(M.erdeW) }

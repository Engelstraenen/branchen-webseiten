// Baut alle Netze (Unterflasche, Haken nach DIN 15401, Seil, Betonrohr mit Gehaenge, Fassadenteil), backt das Licht ein, packt sie nach web/modell/
import { writeFileSync, readFileSync, mkdirSync } from 'fs'
import { gzipSync } from 'zlib'
import { execFileSync } from 'child_process'
import { Matrix4, Vector3 } from 'three'
import { MeshoptEncoder } from 'meshoptimizer'
import { Netz, V, TAU, bs, kreis, rund } from './netz.mjs'
import { karte } from '../src/licht.js'
import { modellhaus, traeger, altbau, bad } from './lasten.mjs'
const { sin, cos, hypot, PI, abs, sign, max, min, floor, sqrt } = Math, HIER = new URL('..', import.meta.url).pathname
const T = (x, y, z) => new Matrix4().makeTranslation(x, y, z), RX = a => new Matrix4().makeRotationX(a), RY = a => new Matrix4().makeRotationY(a), RZ = a => new Matrix4().makeRotationZ(a), mal = (...m) => m.reduce((a, b) => a.multiply(b), new Matrix4())
const glatt = (a, b, x) => { const t = min(1, max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t) }, NACH_Y = RX(-PI / 2) // Drehkoerper z -> y

// ---- Mass der Unterflasche (Meter), Ursprung Rollenachse, Achse = z
export const M = { rx: .168, rz: .031, seil: .0085, O: -.715, s: 1.17 }
function schraube(n, x, y, z, s, r = .0115) { // Sechskantkopf mit Scheibe, s = +1/-1 Seite
  n.in(mal(T(x, y, z), s < 0 ? RY(PI) : new Matrix4()), () => { const st = n.stoff, f = n.fein; n.stoff = 'stahl'; n.fein = .004; n.dreh([[0, .0028], [r * 1.72, .0028, .0008], [r * 1.72, 0]], 28); n.in(RZ(x * 31 + y * 17), () => n.zieh(Array.from({ length: 6 }, (_, i) => [cos(i * PI / 3) * r * 1.12, sin(i * PI / 3) * r * 1.12, .0008]), .0024, .0128, .0016, [], 3)); n.dreh([[0, .0162], [r * .56, .0162, .0012], [r * .56, .012]], 20); n.stoff = st; n.fein = f })
}
export function flasche() {
  const n = new Netz(); n.fein = .0085
  // Seitenbleche: oben Kreis, unten zur Traverse verjuengt
  const R = .216, um = []; const px = .094, py = -.30, w0 = Math.atan2(py, px) + Math.acos(R / hypot(px, py)); for (let i = 0; i <= 30; i++) { const a = w0 + (PI - 2 * w0) * i / 30; um.push([cos(a) * R / cos(.055), sin(a) * R / cos(.055), R]) } um.push([-.098, -.445, .036], [.098, -.445, .036])
  for (const s of [1, -1]) n.in(s > 0 ? new Matrix4() : RY(PI), () => {
    n.stoff = 'lack'; n.fein = .0062; n.zieh(um, .058, .082, .0042, [kreis(0, 0, .036)]); n.fein = .0085
    n.dreh([[.034, .0915], [.052, .0915, .003], [.056, .0895, .002], [.076, .0890, 10], [.097, .0880, 10], [.118, .0866, 10], [.137, .0848, .003], [.145, .0945, .004], [.161, .0945, .005], [.1745, .081]], 120)     // Deckel mit umlaufendem Wulst
    n.stoff = 'stahl'; n.dreh([[0, .1015], [.036, .1015, .003], [.036, .082]], 64)                                                                        // Achse
    n.zieh([[-.024, -.013, .006], [.024, -.013, .006], [.024, .013, .006], [-.024, .013, .006]], .100, .108, .0014); schraube(n, -.0135, 0, .108, 1, .0062); schraube(n, .0135, 0, .108, 1, .0062)
    n.stoff = 'lack'; n.dreh([[0, .0905], [.050, .0905, .004], [.050, .080]], 72, [0, TAU]); n.in(T(0, -.372, 0), () => { n.dreh([[.030, .0925], [.054, .0925, .0035], [.054, .080]], 72); n.stoff = 'stahl'; n.dreh([[0, .0985], [.0335, .0985, .0028], [.0335, .085]], 56); n.zieh([[-.021, -.0115, .005], [.021, -.0115, .005], [.021, .0115, .005], [-.021, .0115, .005]], .0975, .1045, .0013); schraube(n, -.0115, 0, .1045, 1, .0055); schraube(n, .0115, 0, .1045, 1, .0055) })
    for (const a of [90, 218, 322]) schraube(n, cos(a / 180 * PI) * .1985, sin(a / 180 * PI) * .1985, .082, 1, .0095)
    for (const x of [-.106, .106]) schraube(n, x, -.243, .082, 1, .0095)
  })
  // Abstandrohre
  n.stoff = 'lack'; for (const [x, y] of [...[90, 218, 322].map(a => [cos(a / 180 * PI) * .1985, sin(a / 180 * PI) * .1985]), [-.106, -.243], [.106, -.243]]) n.in(T(x, y, 0), () => n.dreh([[.0098, -.0585], [.0098, .0585]], 22))
  n.dreh([[.05, -.0035], [.192, -.0035, .002], [.192, .0035, .002], [.05, .0035]], 120)                                                                     // Trennscheibe
  // Seilrollen mit Rille
  n.stoff = 'rolle'; n.fein = .011; const g = []; for (let i = 0; i <= 10; i++) { const a = -PI / 2 + PI * i / 10; g.push([.1695 - cos(a) * .0092, sin(a) * .0092]) }
  for (const z of [-M.rz, M.rz]) n.in(T(0, 0, z), () => n.dreh([[.034, -.0195], [.056, -.0195, .003], [.060, -.0075, .005], [.136, -.0075, .007], [.146, -.0185, .004], [.1865, -.0185, .0028], [.1865, -.0145, .0025], ...g, [.1865, .0145, .0025], [.1865, .0185, .0028], [.146, .0185, .004], [.136, .0075, .007], [.060, .0075, .005], [.056, .0195, .003], [.034, .0195]], 128))
  // Traverse, Axiallager, Hakenmutter
  n.fein = .008; n.stoff = 'lack'; n.in(T(0, -.372, 0), () => { n.in(RY(PI / 2), () => n.zieh([[-.055, -.047, .016], [.055, -.047, .016], [.055, .047, .016], [-.055, .047, .016]], -.066, .066, .007)) })
  n.in(mal(T(0, -.325, 0), NACH_Y), () => { n.stoff = 'stahl'; n.dreh([[0, .0125], [.0485, .0125, .002], [.0485, .007, .002], [.046, .006, .001], [.0485, .005, .002], [.0485, 0]], 64); n.zieh(Array.from({ length: 6 }, (_, i) => [cos(i * PI / 3) * .046, sin(i * PI / 3) * .046, .003]), .012, .044, .003); n.dreh([[0, .054], [.0255, .054, .002], [.0255, .04]], 40) })
  return n
}
// ---- Haken: Innenlinie, Aussenlinie, Breite, Ursprung = Maulmitte
const L = [
  [-.033, .40, .033, .40, .066], [-.033, .345, .033, .345, .066], [-.033, .29, .033, .29, .066], [-.033, .245, .034, .242, .067], [-.032, .205, .040, .197, .070], [-.026, .160, .066, .152, .077], [-.005, .121, .103, .110, .086], [.027, .092, .138, .062, .094], [.052, .054, .160, .008, .099], [.064, .010, .164, -.046, .102], [.060, -.030, .148, -.100, .103],
  [.040, -.053, .103, -.141, .100], [.012, -.0655, .046, -.170, .098], [-.018, -.0645, -.020, -.172, .095], [-.045, -.050, -.082, -.146, .089], [-.0635, -.024, -.123, -.099, .080], [-.0715, .008, -.1405, -.045, .069], [-.0765, .040, -.143, .004, .058], [-.0825, .068, -.1415, .044, .049], [-.0885, .088, -.1385, .070, .043], [-.0925, .100, -.1365, .0845, .039], [-.0945, .106, -.1355, .092, .037]
]
export function haken() {
  const n = new Netz(), s = M.s; n.stoff = 'haken'; const NN = 250, S = 72, R = [], pw = (x, e) => sign(x) * abs(x) ** e
  for (let i = 0; i <= NN; i++) {
    const t = i / NN * (L.length - 1), [ax, ay, bx, by, b] = bs(L, t), mx = (ax + bx) / 2, my = (ay + by) / 2, hx = (bx - ax) / 2, hy = (by - ay) / 2, voll = glatt(3, 7.5, t) * (1 - glatt(15, 20.5, t)), r = []
    for (let j = 0; j < S; j++) { const w = j / S * TAU, c = cos(w), si = sin(w), ex = 1 - .24 * voll, u = pw(c, ex), z = pw(si, 1 - .20 * voll) * b / 2 * (1 - .24 * voll * u - .07 * voll * u * u) * 1.07; r.push([(mx + hx * u) * s, (my + hy * u) * s, z * s]) } R.push(r)
  }
  // Spitze rund schliessen
  const K = 12, m = R[NN].reduce((a, p) => [a[0] + p[0] / S, a[1] + p[1] / S, 0], [0, 0, 0]), q = R[NN - 6].reduce((a, p) => [a[0] + p[0] / S, a[1] + p[1] / S, 0], [0, 0, 0]), d = [m[0] - q[0], m[1] - q[1]], dl = hypot(...d), hoch = .0185 * s
  for (let k = 1; k <= K; k++) { const f = k / K * PI / 2, c = max(cos(f), .0), o = sin(f) * hoch; R.push(R[NN].map(p => [m[0] + (p[0] - m[0]) * c + d[0] / dl * o, m[1] + (p[1] - m[1]) * c + d[1] / dl * o, p[2] * c])) }
  const A = R.length, no = (i, j) => { if (i === A - 1) return [d[0] / dl, d[1] / dl, 0]; const j0 = (j + S) % S, a = R[i][(j0 + 1) % S], b = R[i][(j0 + S - 1) % S], c = R[min(A - 1, i + 1)][j0], e = R[max(0, i - 1)][j0], u = [a[0] - b[0], a[1] - b[1], a[2] - b[2]], v = [c[0] - e[0], c[1] - e[1], c[2] - e[2]], x = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = hypot(...x) || 1; return x.map(k => -k / l) }
  let len = 0; const le = [0]; for (let i = 1; i < A; i++) { len += hypot(R[i][0][0] - R[i - 1][0][0], R[i][0][1] - R[i - 1][0][1]); le.push(len) }
  // Richtung der Normalen pruefen
  const t0 = no(60, 0), c0 = R[60].reduce((a, p) => a.map((v, k) => v + p[k] / S), [0, 0, 0]), vz = t0.reduce((a, v, k) => a + v * (R[60][0][k] - c0[k]), 0) > 0 ? 1 : -1
  n.gitter(A - 1, S, (i, j) => [R[i][j % S], no(i, j).map(v => v * vz), [le[i], j / S * .30]])
  // Kragen unter der Traverse
  n.stoff = 'stahl'; n.fein = .005; n.in(mal(T(0, .272 * s, 0), NACH_Y), () => n.dreh([[.030, -.006], [.050, -.006, .003], [.050, .006, .003], [.030, .006]], 56))
  // Hakenmaulsicherung: U-Blech, Bolzen, Schenkelfeder. Drehpunkt an der Nase
  const P0 = [-.043, .168], P1 = [-.0885, .060], w = Math.atan2(P1[1] - P0[1], P1[0] - P0[0]), l = hypot(P1[0] - P0[0], P1[1] - P0[1])
  n.stoff = 'haken'; n.in(mal(new Matrix4().makeScale(s, s, s), T(0, 0, 0)), () => { n.fein = .004; n.zieh([[-.020, .200, .010], [-.052, .184, .009], [-.052, .157, .010], [-.018, .150, .010]], -.0135, .0135, .0035, [kreis(P0[0], P0[1], .0052)]) })
  n.stoff = 'klappe'; n.in(mal(new Matrix4().makeScale(s, s, s), T(P0[0], P0[1], 0), RZ(w)), () => {
    n.fein = .004; const wange = [[-.013, .012, .010], [-.013, -.012, .010], [.022, -.0125, .012], [l - .004, -.007, .005], [l + .003, .0045, .003], [.020, .0115, .010]]
    for (const q of [1, -1]) n.zieh(wange, q > 0 ? .0172 : -.0208, q > 0 ? .0208 : -.0172, .0009, [kreis(0, 0, .0056)], 3)
    n.quader(.021, .0065, -.0195, l + .002, .0100, .0195, .0009, .003)
    n.stoff = 'stahl'; n.dreh([[0, -.0262], [.0088, -.0262, .001], [.0088, -.0212]], 24); n.dreh([[0, .0262], [.0088, .0262, .001], [.0088, .0212]], 24); n.dreh([[.0052, -.022], [.0052, .022]], 20)
    const f = []; for (let i = 0; i <= 90; i++) { const a = i / 90 * TAU * 2.6; f.push(V(cos(a) * .0082, sin(a) * .0082, .0142 + 0 * i)) } // Feder
    for (const q of [1, -1]) { const h = []; for (let i = 0; i <= 80; i++) { const a = i / 80 * TAU * 2; h.push(V(cos(a) * .0074, sin(a) * .0074, q * (.0148 + i / 80 * .0022 - .001))) } h.push(V(.03, .004, q * .0155)); n.rohr(h, .0011, 7) }
  })
  return n
}
// ---- Drahtseil: 8 Litzen um eine Seele, Weg als Funktion s -> [Punkt, u, v]
const SCHLAG = .108
function seil(n, weg, l0, l1, stufen, seg = 8) {
  const r0 = M.seil, rl = r0 * .285, rs = r0 - rl
  for (let k = 0; k < 8; k++) n.gitter(stufen, seg, (i, j) => { const s = l0 + (l1 - l0) * i / stufen, a = s / SCHLAG * TAU + k * TAU / 8, [p, u, v, t] = weg(s), rad = [0, 1, 2].map(q => u[q] * cos(a) + v[q] * sin(a)), tan = [0, 1, 2].map(q => -u[q] * sin(a) + v[q] * cos(a)), ka = TAU / SCHLAG * rs, le = hypot(1, ka), quer = [0, 1, 2].map(q => (tan[q] - t[q] * ka) / le), w = j / seg * TAU, no = [0, 1, 2].map(q => rad[q] * cos(w) + quer[q] * sin(w)); return [[0, 1, 2].map(q => p[q] + rad[q] * rs + no[q] * rl), no, [s, j / seg]] })
}
/** Seil um die Rolle: links hoch, unten herum, rechts hoch. Bogenlaenge so gerundet, dass beide Enden gleich verdrillt sind */
export function umlenkung() {
  const n = new Netz(), H = SCHLAG * 3, B = PI * M.rx
  for (const z of [-M.rz, M.rz]) {
    const weg = s => { if (s < 0) return [[-M.rx, -s, z], [-1, 0, 0], [0, 0, 1], [0, -1, 0]]; if (s > B) return [[M.rx, s - B, z], [1, 0, 0], [0, 0, 1], [0, 1, 0]]; const a = PI + s / B * PI, c = cos(a), q = sin(a); return [[c * M.rx, q * M.rx, z], [c, q, 0], [0, 0, 1], [-q, c, 0]] }
    n.stoff = 'seil'; seil(n, weg, -H, B + H, 180); n.stoff = 'seilstueck'; seil(n, weg, -H - SCHLAG, -H, 18); seil(n, weg, B + H, B + H + SCHLAG, 18) // Fortsetzung, wird live nach oben wiederholt
  }
  return n
}
// ---- Anschlagmittel
function glied(n, a, s, r, seg = 12) { const P = [], k = 11; for (let i = 0; i <= k; i++) { const w = i / k * PI; P.push(V(cos(w) * a, s / 2 + sin(w) * a, 0)) } for (let i = 0; i <= k; i++) { const w = PI + i / k * PI; P.push(V(cos(w) * a, -s / 2 + sin(w) * a, 0)) } n.rohr(P, r, seg, true) }
const KE = { r: .0082, a: .0183, p: .048 }
function kette(n, von, nach) { // gibt die Richtung zurueck
  const d = nach.clone().sub(von), l = d.length(), z = Math.round(l / KE.p), p = l / z, m = new Matrix4().lookAt(von, nach, V(1, 0, 0)), ax = new Matrix4().multiplyMatrices(m, RX(PI / 2)); n.stoff = 'kette'
  for (let i = 0; i < z; i++) n.in(mal(T(...von.clone().addScaledVector(d, (i + .5) / z).toArray()), ax.clone(), RY(i % 2 * PI / 2 + .12 * sin(i * 2.4))), () => glied(n, KE.a, p - 2 * KE.a + 2 * KE.r, KE.r)); return d.normalize()
}
/** Ring im Haken (Ebene YZ), zwei Uebergangsglieder, Straenge zu den Ankern, Kugelkopf-Kupplungen */
function gehaenge(n, anker, breit) {
  const yS = M.O - .0655 * M.s + .0135, r = .0135, a = .052, s = .096, yR = yS - (s / 2 + a) // Rundstahl liegt im Maul auf
  n.stoff = 'kette'; n.in(mal(T(0, yR, 0), RY(PI / 2)), () => glied(n, a, s, r, 20)); const yB = yR - s / 2 - a
  for (const q of [1, -1]) {
    const A = V(0, anker[1], q * anker[0]), O = V(0, yB + .003, q * .026), d = A.clone().sub(O).normalize(), ax = new Matrix4().multiplyMatrices(new Matrix4().lookAt(O, A, V(1, 0, 0)), RX(PI / 2))
    n.stoff = 'kette'; const u = .036; n.in(mal(T(...O.clone().addScaledVector(d, u - .012).toArray()), ax.clone(), RY(PI / 2)), () => glied(n, .021, .034, .0098, 14))
    const kopf = .128, B = A.clone().addScaledVector(d, -kopf); kette(n, O.clone().addScaledVector(d, u + .016), B.clone().addScaledVector(d, .012))
    // Kupplung: Oese mit Langloch, Kugelgehaeuse
    n.stoff = 'zink'; n.fein = .006; n.in(mal(T(...A.toArray()), ax.clone(), RY(PI / 2)), () => {
      n.zieh([[-.030, .036, .010], [.030, .036, .010], [.038, .100, .030], [.034, .146, .028], [-.034, .146, .028], [-.038, .100, .030]], -.0085, .0085, .0055, [[[-.019, .072, .012], [.019, .072, .012], [.021, .126, .014], [-.021, .126, .014]]])
n.in(NACH_Y, () => n.dreh([[0, .046], [.030, .046, .012], [.046, .018, .012], [.046, -.060, .004]], 44))
    })
    // Aussparung im Beton, in der die Kupplung sitzt
    n.stoff = 'gummi'; n.in(mal(T(...A.toArray()), NACH_Y), () => n.dreh([[.040, .0012], [.060, .0012, .0008], [.0615, -.012]], 48))
  }
  // Traglastanhaenger am Ring
  n.stoff = 'schild'; n.fein = .01; n.in(mal(T(.004, yR - s / 2 + .012, a + .010), RX(.05), RY(.7)), () => { n.zieh([[-.024, -.088, .006], [.024, -.088, .006], [.024, -.016, .012], [-.024, -.016, .012]], -.0012, .0012, .0008, [kreis(0, -.026, .006)]); n.stoff = 'stahl'; const P = []; for (let i = 0; i < 30; i++) P.push(V(0, -.008 + cos(i / 30 * TAU) * .021, sin(i / 30 * TAU) * .017)); n.rohr(P, .0014, 6, true) })
}
const ROHR = { ri: .50, ra: .615, l: 2.35, y: -2.42 }
export function rohr() {
  const n = new Netz(), { ri, ra, l, y } = ROHR; gehaenge(n, [.70, y + ra], 1)
  n.stoff = 'beton'; n.fein = .026
  n.in(T(0, y, 0), () => { // vorn (-z) Muffe, hinten Spitzende
    n.dreh([[ri, l / 2 + .09, .008], [ri, -l / 2 + .125, .006], [.548, -l / 2 + .108, .006], [.556, -l / 2 + .02, .006], [.568, -l / 2, .008], [ra, -l / 2, .014], [ra, l / 2, .010], [.556, l / 2, .006], [.546, l / 2 + .09, .008]], 176, [0, TAU], true)
  })
  return n
}
const WAND = { b: 2.9, h: 2.5, fb: 1.24, fh: 1.42, fx: .30, fy: -.06, o: -1.62 }
export function wand() {
  const n = new Netz(), { b, h, fb, fh, fx, fy, o } = WAND; gehaenge(n, [.72, o], 0)
  const base = new Matrix4().makeBasis(V(0, 0, 1), V(0, 1, 0), V(-1, 0, 0)); n.push(mal(T(0, o - h / 2, 0), base))
  const re = (x0, y0, x1, y1, r = .003) => [[x0, y0, r], [x1, y0, r], [x1, y1, r], [x0, y1, r]], X0 = fx - fb / 2, X1 = fx + fb / 2, Y0 = fy - fh / 2, Y1 = fy + fh / 2, loch = d => [re(X0 - d, Y0 - d, X1 + d, Y1 + d, .003)]
  n.stoff = 'beton'; n.fein = .030; n.zieh(re(-b / 2, -h / 2, b / 2, h / 2, .006), -.075, .075, .009, loch(0))              // Tragschale (Anker sitzen hier)
  n.stoff = 'daemm'; n.fein = .05; n.zieh(re(-b / 2 + .006, -h / 2 + .006, b / 2 - .006, h / 2 - .006), .075, .215, .001, loch(-.004), 1)
  n.stoff = 'sicht'; n.fein = .026; n.zieh(re(-b / 2, -h / 2, b / 2, h / 2, .005), .215, .300, .007, loch(0))             // Vorsatzschale
  // Fensterfasche
  n.fein = .02; n.zieh(re(X0 - .13, Y0 - .13, X1 + .13, Y1 + .13, .006), .290, .345, .008, loch(0))
  // Rippen der Strukturmatrize
  const rand = .055, teil = .058, z = floor((b - 2 * rand) / teil), t0 = -b / 2 + (b - z * teil) / 2 + teil / 2, rippe = (x, ya, yb) => { const w = .0185, hh = .020, len = yb - ya, m = max(2, floor(len / .035)), ys = [0, .004, .010, .018]; const st = [...ys, ...Array.from({ length: m - 1 }, (_, i) => .018 + (len - .036) * (i + 1) / m), ...ys.map(v => len - v).reverse()]; n.gitter(st.length - 1, 10, (i, j) => { const y = st[i], e = min(y, len - y), k = sqrt(max(.0, 1 - (1 - min(1, e / .018)) ** 2)), a = PI * (j / 10), c = cos(a), q = sin(a) ** .8, sl = e < .018 ? (1 - e / .018) * (y < len / 2 ? -1 : 1) : 0, nn = [c * .9, sl, max(sin(a), .02)], ll = hypot(...nn); return [[x - c * w * -1 * (.6 + .4 * k), ya + y, .2995 + hh * q * k], nn.map(v => v / ll), [x + a * .02, ya + y]] }) }
  for (let i = 0; i < z; i++) { const x = t0 + i * teil, drin = x > X0 - .13 - .02 && x < X1 + .13 + .02; if (!drin) rippe(x, -h / 2 + rand, h / 2 - rand); else { rippe(x, -h / 2 + rand, Y0 - .13 - .004); rippe(x, Y1 + .13 + .004, h / 2 - rand) } }
  // Fenster: Blendrahmen, zwei Fluegel, Glas, Fensterbank
  const f0 = .130, f1 = .205; n.stoff = 'rahmen'; n.fein = .04; n.zieh(re(X0 + .001, Y0 + .001, X1 - .001, Y1 - .001, .001), f0, f1, .003, [re(X0 + .058, Y0 + .062, X1 - .058, Y1 - .058, .002)], 2)
  const xm = X0 + fb * .36; n.quader(xm - .036, Y0 + .055, f0 + .002, xm + .036, Y1 - .05, f1, .003); for (const [a, c] of [[X0 + .048, xm - .026], [xm + .026, X1 - .048]]) n.zieh(re(a, Y0 + .052, c, Y1 - .048, .002), f0 + .012, f1 + .014, .004, [re(a + .056, Y0 + .108, c - .056, Y1 - .104, .004)], 2)
  n.stoff = 'glas'; for (const [a, c] of [[X0 + .10, xm - .078], [xm + .078, X1 - .10]]) n.gitter(1, 1, (i, j) => [[a + (c - a) * i, Y0 + .10 + (fh - .20) * j, f1 - .012], [0, 0, 1], [i, j]])
  n.stoff = 'bank'; n.fein = .014; n.in(mal(T(fx, Y0 + .004, .28), RX(.09)), () => n.zieh(re(-fb / 2 + .002, -.002, fb / 2 - .002, .012, .002).map(p => p), -.075, .105, .0022, [], 3)); n.in(mal(T(fx, Y0 + .004, .28), RX(.09)), () => n.quader(-fb / 2 + .002, -.034, .0985, fb / 2 - .002, .004, .105, .002))
  n.stoff = 'gummi'; for (const [a, c] of [[X0 + .10, xm - .078], [xm + .078, X1 - .10]]) n.zieh(re(a, Y0 + .10, c, Y1 - .10, .003), f1 - .014, f1 + .003, .002, [re(a + .009, Y0 + .109, c - .009, Y1 - .109, .003)], 2)
  n.pop(); return n
}
// ---- Zusammenstellung: jede Gruppe in ihrer Weltlage, Licht je Lage. sicht = [gier, nick, Hoehe des Blickpunkts, Bildhoehe in m]
export const LAGE = { flasche: -.62, hakenA: .26, hakenB: 2.18, hakenC: 1.02, haus: -.50, traeger: -.50, altbau: -.34, bad: -.30 }
const SICHT = { a: [.05, -.055, -.35, 1.4], b: [.03, .02, -2.42, 3], c: [-.02, .03, -2.87, 4], haus: [0, .27, -2.2, 2.6], traeger: [0, .05, -2, 2.6], altbau: [0, .035, -2.9, 3.8], bad: [0, .055, -3.1, 4.6] }
const albedo = { lack: .5, haken: .22, stahl: .45, rolle: .4, klappe: .5, seil: .3, seilstueck: .3, kette: .35, zink: .45, schild: .5, beton: .55, sicht: .62, daemm: .6, rahmen: .12, glas: .1, bank: .4, gummi: .05, sperr: .62, sperr2: .6, karton: .80, holz: .5, acryl: .1, dach: .5, baum: .42, schnur: .7, grund: .42, blank: .45, traegerschrift: .5, moertel: .42, ziegel: .28, sandstein: .5, altlack: .72, altglas: .1, messing: .4, gestell: .5, gewinde: .4, beton2: .5, gk: .55, portal: .7, fliese: .76, terrazzo: .55, led: 1, esg: .1, glaskante: .5, chrom: .5, eiche: .32, keramik: .82, spiegel: .6, deckel: .8, rohrrot: .3, rohrblau: .3, rohrgrau: .3 }
const KLAR = new Set(['glas', 'acryl', 'altglas', 'esg', 'traegerschrift']) // im Strahlengang unsichtbar
const main = async () => {
  await MeshoptEncoder.ready; mkdirSync(HIER + 'web/modell', { recursive: true }); mkdirSync(HIER + 'tmp', { recursive: true }); const proben = +(process.argv[2] || 512), nur = process.argv[3]?.split(','), t0 = Date.now()
  const B = flasche(), H = haken(), my = RY(LAGE.flasche), O = T(0, M.O, 0); for (const [k, t] of Object.entries(umlenkung().teile)) B.teile[k] = t
  const hk = w => mal(RY(w), O), g = { flasche: [B, my], hakenA: [H, hk(LAGE.hakenA)], hakenB: [H, hk(LAGE.hakenB)], hakenC: [H, hk(LAGE.hakenC)] }
  const last = { rohr: ['B', rohr], wand: ['C', wand], haus: ['C', modellhaus], traeger: ['B', traeger], altbau: ['C', altbau], bad: ['B', bad] }, hol = k => { const [h, f] = last[k], w = LAGE['haken' + h]; g[k] ||= LAGE[k] == null ? [f(), RY(w)] : [f(w - LAGE[k]), RY(LAGE[k])] }
  const laeufe = { a: [['hakenA', 'flasche'], []], b: [['hakenB', 'rohr'], ['flasche']], c: [['hakenC', 'wand'], ['flasche']], haus: [['haus'], ['hakenC', 'flasche']], traeger: [['traeger'], ['hakenB', 'flasche']], altbau: [['altbau'], ['hakenC', 'flasche']], bad: [['bad'], ['hakenB', 'flasche']] }, EW = 512, EH = 256, env = karte(EW, EH, 3)
  for (const [ln, [backen, dazu]] of Object.entries(laeufe)) {
    if (nur && !nur.includes(ln)) continue
    const P = [], N = [], A = [], F = [], I = [], teil = []; const v = new Vector3(); let nB = 0
    for (const name of [...backen, ...dazu]) { if (last[name]) hol(name); const [n, m] = g[name]; for (const [st, t] of Object.entries(n.teile)) { const o = P.length / 3; teil.push([name, st, o, t]); if (albedo[st] == null) throw Error('albedo ' + st); for (let k = 0; k < t.p.length; k += 3) { v.fromArray(t.p, k).applyMatrix4(m); P.push(v.x, v.y, v.z); v.fromArray(t.n, k).transformDirection(m); N.push(v.x, v.y, v.z); A.push(albedo[st]); F.push(1 | (st === 'spiegel' ? 2 : st === 'led' ? 4 : 0)) } if (!KLAR.has(st)) for (const i of t.i) I.push(o + i) } if (backen.includes(name)) nB = P.length / 3 }
    // Dreiecke, die der Betrachter nie sieht, fallen weg. Haken und Flasche werden aus allen Blickrichtungen gebraucht
    const auge = ([gi, ni, p, m]) => { const d = m / 2 / Math.tan(6.5 * PI / 180); return [sin(gi) * cos(ni) * d, p + sin(ni) * d, cos(gi) * cos(ni) * d] }, eins = auge(SICHT[ln]), alle = Object.values(SICHT).map(auge)
    for (const e of teil) { const [name, st, o, t] = e; if (!backen.includes(name)) continue; const augen = /haken|flasche/.test(name) ? alle : [eins], x = []; for (let k = 0; k < t.i.length; k += 3) { const [a, b, c] = [t.i[k] + o, t.i[k + 1] + o, t.i[k + 2] + o], q = (i, j) => P[i * 3 + j], u = [0, 1, 2].map(j => q(b, j) - q(a, j)), w = [0, 1, 2].map(j => q(c, j) - q(a, j)), n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], l = hypot(...n) || 1; if (KLAR.has(st) || augen.some(z => { const d = [0, 1, 2].map(j => z[j] - q(a, j)); return (n[0] * d[0] + n[1] * d[1] + n[2] * d[2]) / l / hypot(...d) > -.10 })) x.push(t.i[k], t.i[k + 1], t.i[k + 2]) } e[3] = { ...t, i: x }; for (const i of x) F[o + i] &= ~1 }
    const nV = P.length / 3, nT = I.length / 3, ein = HIER + 'tmp/ein.bin', aus = HIER + 'tmp/aus.bin'
    writeFileSync(ein, Buffer.concat([new Int32Array([nV, nT, nB, EW, EH, proben]), new Float32Array(P), new Float32Array(N), new Float32Array(A), new Int32Array(I), env, new Int32Array(F), new Float32Array([...eins, ln === 'haus' ? 10 : 13])].map(a => Buffer.from(a.buffer, a.byteOffset, a.byteLength)))); const t1 = Date.now(); execFileSync('nice', ['-n', '15', HIER + 'tmp/backen', ein, aus, process.env.KERNE || '4']); console.log(ln, nV, 'Punkte', nT, 'Dreiecke', ((Date.now() - t1) / 1e3).toFixed(1), 's')
    const b = readFileSync(aus), L = new Float32Array(b.buffer, b.byteOffset, b.byteLength / 4), IB = I.filter((_, k) => { const s = k - k % 3; return I[s] < nB && !(F[I[s]] & 1) && !(F[I[s + 1]] & 1) && !(F[I[s + 2]] & 1) })
    for (const e of teil) if (/haken|flasche/.test(e[0]) && backen.includes(e[0])) { const o = e[2], x = []; for (let k = 0; k < e[3].i.length; k += 3) { const q = [e[3].i[k], e[3].i[k + 1], e[3].i[k + 2]]; if (proben < 200 || q.some(i => L[(o + i) * 7 + 3] > 1e-4)) x.push(...q) } e[3].i = x } // tief verbaute Dreiecke
    heile(L, IB, nB); glaette(L, N, IB, nB, proben < 200 ? 9 : 4); naht(L, P, N, nB, F); for (const name of backen) schreibe(name, teil.filter(t => t[0] === name), P, N, L)
  }
  console.log('fertig', ((Date.now() - t0) / 1e3).toFixed(1), 's')
}
/** Eckpunkte, die in anderen Teilen stecken, bekommen das Licht ihrer freien Nachbarn (sonst schwarze Zacken an den Kontaktlinien) */
export function heile(L, I, n) {
  let zu = new Uint8Array(n); for (let i = 0; i < n; i++) zu[i] = L[i * 7 + 3] < .13 ? 1 : 0
  for (let r = 0; r < 14; r++) { const s = new Float32Array(n * 7), c = new Uint16Array(n); let rest = 0; for (let k = 0; k < I.length; k += 3) for (let e = 0; e < 3; e++) { const a = I[k + e], b = I[k + (e + 1) % 3]; if (zu[a] && !zu[b]) { c[a]++; for (let q = 0; q < 7; q++) s[a * 7 + q] += L[b * 7 + q] } if (zu[b] && !zu[a]) { c[b]++; for (let q = 0; q < 7; q++) s[b * 7 + q] += L[a * 7 + q] } } for (let i = 0; i < n; i++) if (zu[i] && c[i]) { for (let q = 0; q < 7; q++) L[i * 7 + q] = s[i * 7 + q] / c[i]; zu[i] = 0; rest++ } if (!rest) break }
}
/** Punkte gleicher Lage und Richtung (Naht der Drehkoerper) bekommen dasselbe Licht */
export function naht(L, P, N, n, F) { const m = new Map(), r = (a, k) => Math.round(a * k); for (let i = 0; i < n; i++) { if (F[i] & 1) continue; const k = `${r(P[i * 3], 2e4)},${r(P[i * 3 + 1], 2e4)},${r(P[i * 3 + 2], 2e4)},${r(N[i * 3], 8)},${r(N[i * 3 + 1], 8)},${r(N[i * 3 + 2], 8)}`; const l = m.get(k); l ? l.push(i) : m.set(k, [i]) } for (const l of m.values()) if (l.length > 1) for (let q = 0; q < 7; q++) { let s = 0; for (const i of l) s += L[i * 7 + q]; for (const i of l) L[i * 7 + q] = s / l.length } }
/** Restrauschen entlang glatter Flaechen mitteln */
export function glaette(L, N, I, n, mal) { for (let r = 0; r < mal; r++) { const s = new Float32Array(L.length), c = new Float32Array(n); for (let i = 0; i < n; i++) { c[i] = 1; for (let q = 0; q < 7; q++) s[i * 7 + q] = L[i * 7 + q] } for (let k = 0; k < I.length; k += 3) for (let e = 0; e < 3; e++) { const a = I[k + e], b = I[k + (e + 1) % 3], d = N[a * 3] * N[b * 3] + N[a * 3 + 1] * N[b * 3 + 1] + N[a * 3 + 2] * N[b * 3 + 2]; if (d < .94) continue; const w = .5 * (d - .94) / .06 * (1 - min(1, abs(L[a * 7 + 3] - L[b * 7 + 3]) * 5)); c[a] += w; c[b] += w; for (let q = 0; q < 7; q++) { s[a * 7 + q] += w * L[b * 7 + q]; s[b * 7 + q] += w * L[a * 7 + q] } } for (let i = 0; i < n; i++) for (let q = 0; q < 7; q++) L[i * 7 + q] = s[i * 7 + q] / c[i] } }
/** Je Stoff: Lage (int16), Normale+offene Richtung (int8), Licht (uint8), uv (int16), Dreiecke; Eckpunkte fuer die Grafikkarte sortiert */
export function schreibe(name, teile, P, N, L, ziel = HIER + 'web/modell/') {
  const kopf = { teile: [] }, bl = []; let off = 0; const add = u8 => { const pad = (4 - u8.length % 4) % 4; bl.push(Buffer.from(u8), Buffer.alloc(pad)); const o = off; off += u8.length + pad; return [o, u8.length] }
  let lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; for (const [, , o, t] of teile) for (let k = 0; k < t.p.length; k++) { const q = P[o * 3 + k]; lo[k % 3] = min(lo[k % 3], q); hi[k % 3] = max(hi[k % 3], q) } const mi = lo.map((a, i) => (a + hi[i]) / 2), sk = max(...lo.map((a, i) => (hi[i] - a) / 2)) * 1.0001; kopf.mitte = mi; kopf.mass = sk
  for (const [, st, o, t] of teile) {
    const n = t.p.length / 3, idx = new Uint32Array(t.i); if (!idx.length) continue; const [remap, uni] = MeshoptEncoder.reorderMesh(idx, true, true), A = new Int16Array(n * 4), B = new Int8Array(n * 8), C = new Uint8Array(n * 4), D = new Float32Array(n * 2)
    const us = t.u.reduce((a, v) => max(a, abs(v)), 1e-6)
    for (let k = 0; k < n; k++) {
      const j = remap[k]; if (j === 0xffffffff) continue; for (let c = 0; c < 3; c++) { A[j * 4 + c] = Math.round((P[(o + k) * 3 + c] - mi[c]) / sk * 32767); B[j * 8 + c] = Math.round(N[(o + k) * 3 + c] * 127) }
      if (L) { const q = (o + k) * 7; for (let c = 0; c < 3; c++) C[j * 4 + c] = Math.round(sqrt(min(1, L[q + c] / 4)) * 255); C[j * 4 + 3] = Math.round(L[q + 3] * 255); for (let c = 0; c < 3; c++) B[j * 8 + 4 + c] = Math.round(L[q + 4 + c] * 127) } else { C[j * 4] = C[j * 4 + 1] = C[j * 4 + 2] = 128; C[j * 4 + 3] = 200 } B[j * 8 + 7] = Math.round((t.f?.[k] || 0) * 127); D[j * 2] = t.u[k * 2]; D[j * 2 + 1] = t.u[k * 2 + 1]
    }
    const U = new Int16Array(uni * 2); for (let k = 0; k < uni * 2; k++) U[k] = Math.round(D[k] / us * 32767); const by = (a, k) => new Uint8Array(a.buffer, 0, uni * k)
    kopf.teile.push({ stoff: st, n: uni, i: idx.length, us, a: add(MeshoptEncoder.encodeVertexBuffer(by(A, 8), uni, 8)), b: add(MeshoptEncoder.encodeVertexBuffer(by(B, 8), uni, 8)), c: add(MeshoptEncoder.encodeVertexBuffer(by(C, 4), uni, 4)), d: add(MeshoptEncoder.encodeVertexBuffer(by(U, 4), uni, 4)), x: add(MeshoptEncoder.encodeIndexBuffer(new Uint8Array(idx.buffer), idx.length, 4)) })
  }
  const k = Buffer.from(JSON.stringify(kopf)), z = Buffer.alloc(4); const kk = Buffer.concat([k, Buffer.alloc((4 - k.length % 4) % 4, 32)]); z.writeUInt32LE(kk.length); const f = gzipSync(Buffer.concat([z, kk, ...bl]), { level: 9 }); writeFileSync(ziel + `${name}.bin`, f); console.log('  ', name, kopf.teile.map(t => t.stoff + ' ' + t.n).join(', '), (f.length / 1024).toFixed(0), 'KB')
}
if (process.argv[1].endsWith('modell.mjs')) main()

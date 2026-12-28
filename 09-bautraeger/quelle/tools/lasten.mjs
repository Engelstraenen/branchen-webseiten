// Vier Lasten: Architekturmodell, Stahltraeger, Altbauwand mit Kastenfenster, Badzelle. Ursprung = Hakenachse, vorn = +z
import { Matrix4 } from 'three'
import { Netz, V, TAU, kreis } from './netz.mjs'
const { sin, cos, hypot, PI, abs, sign, max, min, floor, round, sqrt, atan2 } = Math
export const T = (x, y, z) => new Matrix4().makeTranslation(x, y, z), RX = a => new Matrix4().makeRotationX(a), RY = a => new Matrix4().makeRotationY(a), RZ = a => new Matrix4().makeRotationZ(a), mal = (...m) => m.reduce((a, b) => a.multiply(b), new Matrix4())
const NACH_Y = RX(-PI / 2), re = (x0, y0, x1, y1, r = .003) => [[x0, y0, r], [x1, y0, r], [x1, y1, r], [x0, y1, r]]
export const RING = { y: -.8769, b: -.977 } // Mitte und Unterkante des Aufhaengerings im Hakenmaul
let same = 7; const zuf = () => (same = (same * 16807) % 2147483647) / 2147483647
/** Flaeche aus p(i,j) mit Normalen aus Nachbarn; aussen = +1/-1 */
function haut(n, a, b, f, aussen = 1, zu = false) {
  const e = 1e-3, P = (u, v) => f(u, v); n.gitter(a, b, (i, j) => { const u = i / a, v = j / b, p = P(u, v), u0 = P(max(0, u - e), v), u1 = P(min(1, u + e), v), w = zu ? [(v - e + 1) % 1, (v + e) % 1] : [max(0, v - e), min(1, v + e)], v0 = P(u, w[0]), v1 = P(u, w[1]), A = u1.map((q, k) => q - u0[k]), B = v1.map((q, k) => q - v0[k]), N = [A[1] * B[2] - A[2] * B[1], A[2] * B[0] - A[0] * B[2], A[0] * B[1] - A[1] * B[0]], l = hypot(...N) || 1; return [p, N.map(q => q / l * aussen), [u, v]] })
}
const kugel = (n, r, s = 28, q = 1) => n.gitter(s >> 1, s, (i, j) => { const a = PI * i / (s >> 1), b = TAU * j / s, d = [sin(a) * cos(b), cos(a), sin(a) * sin(b)]; return [[d[0] * r, d[1] * r * q, d[2] * r], d, [a * r, b * r]] })
/** Rundstab zwischen zwei Punkten */
const stab = (n, a, b, r, seg = 8, st = 1, kappen = true) => { const p = []; for (let i = 0; i <= st; i++) p.push(a.clone().lerp(b, i / st)); n.rohr(p, r, seg, false, kappen) }
function glied(n, a, s, r, seg = 10, k = 9) { const P = []; for (let i = 0; i <= k; i++) { const w = i / k * PI; P.push(V(cos(w) * a, s / 2 + sin(w) * a, 0)) } for (let i = 0; i <= k; i++) { const w = PI + i / k * PI; P.push(V(cos(w) * a, -s / 2 + sin(w) * a, 0)) } n.rohr(P, r, seg, true) }
const achse = (von, nach) => new Matrix4().multiplyMatrices(new Matrix4().lookAt(von, nach, abs(nach.clone().sub(von).normalize().x) > .9 ? V(0, 0, 1) : V(1, 0, 0)), RX(PI / 2))
const KE = { r: .0082, a: .0183, p: .048 }
export function kette(n, von, nach, m = 1, seg = 10, kr = 9) { const K = { r: KE.r * m, a: KE.a * m, p: KE.p * m }, d = nach.clone().sub(von), z = max(1, round(d.length() / K.p)), p = d.length() / z, ax = achse(von, nach); n.stoff = 'kette'; for (let i = 0; i < z; i++) n.in(mal(T(...von.clone().addScaledVector(d, (i + .5) / z).toArray()), ax, RY(i % 2 * PI / 2 + .12 * sin(i * 2.4))), () => glied(n, K.a, p - 2 * K.a + 2 * K.r, K.r, seg, kr)) }
/** Schaekel: Bolzen durch die Oese bei P (Bolzenachse = z im Rahmen), Buegel in Richtung d */
function schaekel(n, P, d, quer, m = 1) {
  const y = d.clone().normalize(), z = quer.clone().addScaledVector(y, -quer.dot(y)).normalize(), x = y.clone().cross(z); n.stoff = 'zink'; const f = n.fein; n.fein = .005
  n.in(mal(new Matrix4().makeBasis(x, y, z).setPosition(P), new Matrix4().makeScale(m, m, m)), () => {
    const r = .0085, w = .0215, h = .058, p = [V(0, .002, -w)]; for (let i = 0; i <= 14; i++) { const a = PI * i / 14; p.push(V(0, h + sin(a) * w * 1.18, -cos(a) * w * (1 + .16 * sin(a)))) } p.push(V(0, .002, w)); n.rohr(p, r, 12)
    for (const s of [1, -1]) n.in(T(0, 0, s * w), () => n.dreh([[.0098, -.0085], [.0185, -.0085, .003], [.0185, .0085, .003], [.0098, .0085]], 24)); n.stoff = 'stahl'; n.dreh([[0, -.036], [.0145, -.036, .003], [.0145, -.0305, .002], [.0098, -.0305], [.0098, .0385, .002], [0, .0385]], 20)
  }); n.fein = f; return P.clone().addScaledVector(y, (.058 + .0215 * 1.18 - .0085) * m)
}
/** Ring im Haken und Zwischenglieder; phi = Verdrehung Haken gegen Last. Gibt je Strang den oberen Ansatz zurueck */
function ring(n, phi, seiten) {
  n.stoff = 'kette'; n.in(mal(T(0, RING.y, 0), RY(phi + PI / 2)), () => glied(n, .052, .096, .0135, 20, 11))
  return seiten.map(A => { const w = V(A.x, 0, A.z).normalize(), O = V(0, RING.b + .003, 0).addScaledVector(w, .026), d = A.clone().sub(O).normalize(); n.stoff = 'kette'; n.in(mal(T(...O.clone().addScaledVector(d, .024).toArray()), achse(O, A), RY(PI / 2)), () => glied(n, .021, .034, .0098, 14)); return O.addScaledVector(d, .052) })
}
const schildchen = (n, phi) => { n.stoff = 'schild'; n.in(mal(T(0, RING.y, 0), RY(phi + PI / 2)), () => n.in(mal(T(-.062, -.036, .004), RY(-.35), RX(.05)), () => { n.zieh([[-.024, -.088, .006], [.024, -.088, .006], [.024, -.016, .012], [-.024, -.016, .012]], -.0012, .0012, .0008, [kreis(0, -.026, .006)]) })) }

// ---------------------------------------------------------------- 1 Architekturmodell, Massstab 1:20
export function modellhaus(phi) {
  const n = new Netz(), yP = -2.50, L = .96, D = .48, FH = .150, H = 4 * FH + .022, w = .013, PX = .80, PZ = .56; n.st = 2; same = 7
  n.push(T(0, yP, 0))
  // Grundplatte aus Birkensperrholz, zwei Gelaendeschichten
  n.stoff = 'sperr'; n.fein = .022; n.in(mal(T(0, 0, 0), NACH_Y), () => n.zieh(re(-PX, -PZ, PX, PZ, .012), -.034, 0, .0022, [], 3))
  const schicht = (o, y) => n.in(mal(T(0, y, 0), NACH_Y), () => { const P = [[-PX + .001, PZ - .001, .004]], s = [[-PX + .001, -.10 + o * 1.1, .02], [-.70 + o * .3, -.02 + o, .12], [-.60, .16 + o * .9, .16], [-.52, .31 + o * .7, .10], [-.30, .335 + o * .5, .2], [.10, .30 + o * .55, .3], [.45, .37 + o * .4, .2], [PX - .001, .33 + o * .6, .02]]; n.zieh([...P, ...s, [PX - .001, PZ - .001, .004]], 0, .0125, .0016, [], 2) })
  n.stoff = 'sperr2'; schicht(0, 0); schicht(.075, .0125)
  // Weg und Vorplatz aus weissem Karton
  n.stoff = 'karton'; n.fein = .018; n.in(NACH_Y, () => { n.zieh([[-.115, -PZ + .002, .002], [.065, -PZ + .002, .002], [.065, -.36, .02], [.44, -.36, .02], [.44, -.262, .004], [-.46, -.262, .004], [-.46, -.33, .02], [-.115, -.33, .02]], 0, .0035, .001, [], 2) })
  // ---- Haus
  n.push(T(.02, 0, .0)); const z0 = D / 2
  const fenster = [], achsenO = [-.400, -.262, -.115, .115, .262, .400], loch = []
  for (let g = 0; g < 4; g++) { const y = g * FH; for (const x of achsenO) { if (g === 0 && abs(x) < .2) continue; const bal = g > 0 && abs(x) > .2, b = bal ? .098 : abs(x) < .2 ? .060 : .098, u = bal || g === 0 && abs(x) > .2 && x > 0 ? .010 : .040; fenster.push([x - b / 2, y + u, x + b / 2, y + .127]) } fenster.push(g ? [-.030, y - .035, .030, y + .062] : [-.052, .004, .052, .118]) }
  const wand = (len, lo, m) => n.in(m, () => { n.stoff = 'karton'; n.fein = .0125; n.zieh(re(-len / 2, 0, len / 2, H, .0008), -w, 0, .0012, lo.map(l => re(...l, .0005)), 2); // Rahmen und Scheibe sitzen tief in der Laibung
    for (const [a, b, c, d] of lo) { n.stoff = 'holz'; n.fein = .024; n.zieh(re(a + .0003, b + .0003, c - .0003, d - .0003, .0004), -w - .003, -w + .0035, .0007, [re(a + .0055, b + .0055, c - .0055, d - .0055, .0004)], 1); if (c - a > .055) { const x = a + (c - a) * .5; n.quader(x - .0028, b + .005, -w - .0025, x + .0028, d - .005, -w + .003, .0007, .0002) } n.stoff = 'acryl'; n.gitter(1, 1, (i, j) => [[a + (c - a) * i, b + (d - b) * j, -w + .0005], [0, 0, 1], [i, j]]) } })
  wand(L, fenster, T(0, 0, z0)); wand(L, [], mal(T(0, 0, -z0), RY(PI)))
  const giebel = [0, 1, 2, 3].flatMap(g => [[-.150, g * FH + (g ? .010 : .04), -.052, g * FH + .127], [.055, g * FH + .045, .125, g * FH + .127]]); wand(D - 2 * w + .001, giebel, mal(T(L / 2, 0, 0), RY(PI / 2))); wand(D - 2 * w + .001, giebel, mal(T(-L / 2, 0, 0), RY(-PI / 2)))
  // Decken und Querwaende innen, Dach mit Attika
  n.fein = .03; n.stoff = 'karton'; for (let g = 1; g < 4; g++) n.quader(-L / 2 + w, g * FH - .004, -z0 + w, L / 2 - w, g * FH + .004, z0 - w, .001); for (const x of [-.18, .18, -.33, .33]) n.quader(x - .004, 0, -z0 + w, x + .004, H - .03, abs(x) > .2 ? .02 : z0 - w, .001); n.quader(-L / 2 + w, 0, -.03, L / 2 - w, H - .03, -.022, .001)
  n.stoff = 'led'; n.fein = .05; for (const [x, g] of [[-.40, 0], [-.255, 1], [-.40, 1], [-.40, 3], [.255, 0], [.40, 1], [.255, 2], [.40, 2], [.255, 3], [0, 0], [0, 1], [.10, 2], [-.10, 3], [-.10, 1]]) n.quader(x - .030, g * FH + (g > 2 ? .118 : .143), .10, x + .030, g * FH + (g > 2 ? .120 : .1455), .17, .0004)
  n.stoff = 'dach'; n.fein = .02; n.quader(-L / 2 + w - .002, H - .026, -z0 + w - .002, L / 2 - w + .002, H - .018, z0 - w + .002, .001); n.stoff = 'karton'; n.quader(-.075, H - .02, -.16, .075, H + .050, -.02, .0015)
  n.stoff = 'holz'; n.quader(-.084, H + .050, -.169, .084, H + .057, -.011, .0012); for (const x of [-.28, .24, .34]) { n.stoff = 'karton'; n.quader(x - .035, H - .019, -.04, x + .035, H - .002, .03, .0015); n.stoff = 'acryl'; n.gitter(1, 1, (i, j) => [[x - .03 + .06 * i, H - .0015, -.035 + .06 * j], [0, 1, 0], [i, j]]) }
  // Balkone: Platte, Staebe, Handlauf
  for (const s of [-1, 1]) for (let g = 1; g < 4; g++) { const x0 = s < 0 ? -.462 : .200, x1 = s < 0 ? -.200 : .462, y = g * FH, t = .098; n.stoff = 'karton'; n.fein = .014; n.quader(x0, y - .004, z0 - .002, x1, y + .005, z0 + t, .001)
    n.stoff = 'holz'; const p = [], hh = .052; for (let x = x0 + .004; x < x1 - .002; x += .0098) p.push([x, z0 + t - .004]); for (let z = z0 + .004; z < z0 + t - .006; z += .0098) p.push([x0 + .004, z], [x1 - .004, z]); for (const [x, z] of p) stab(n, V(x, y + .004, z), V(x, y + hh, z), .00125, 5, 1, false); }
  // Handlaeufe (liegend)
  for (const s of [-1, 1]) for (let g = 1; g < 4; g++) { const x0 = s < 0 ? -.462 : .200, x1 = s < 0 ? -.200 : .462, y = g * FH + .052, t = .098; n.stoff = 'holz'; n.fein = .016; n.quader(x0, y, z0 + t - .008, x1, y + .004, z0 + t, .0008); for (const x of [x0, x1 - .008]) n.quader(x, y, z0, x + .008, y + .004, z0 + t - .007, .0008) }
  // Vordach und Tuer
  n.stoff = 'holz'; n.quader(-.075, .124, z0 - .001, .075, .131, z0 + .085, .0012); for (const x of [-.068, .068]) stab(n, V(x, 0, z0 + .078), V(x, .125, z0 + .078), .003, 10, 2)
  n.pop()
  // Hecken, Baeume
  n.stoff = 'baum'; n.fein = .016; n.quader(-.45, .003, .345, -.19, .040, .375, .006, .004); n.quader(.15, .003, .40, .43, .036, .43, .006, .004)
  for (const [x, z, h, r, q] of [[-.655, .20, .250, .090, 1.12], [.655, .02, .300, .105, 1.10], [-.36, .455, .135, .056, 1.12]]) { n.stoff = 'holz'; stab(n, V(x, 0, z), V(x, h, z), .0052, 12, 5); n.stoff = 'baum'; n.in(T(x, h + r * .55, z), () => kugel(n, r, 44, q)) }
  n.pop()
  // Vier Schnuere: Ringschrauben in den Ecken, oben um den Ring geschlungen
  n.stoff = 'kette'; n.in(mal(T(0, RING.y, 0), RY(phi + PI / 2)), () => glied(n, .052, .096, .0135, 20, 11))
  let k = 0; for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const A = V(sx * (PX - .055), yP + .030, sz * (PZ - .055)), O = V(sx * .010, RING.b + .020, sz * .010 + (k++ - 1.5) * .006), d = O.clone().sub(A).normalize(); n.stoff = 'stahl'; n.in(T(A.x, yP, A.z), () => { n.in(NACH_Y, () => n.dreh([[0, .003], [.014, .003, .001], [.014, 0]], 20)); stab(n, V(0, 0, 0), V(0, .016, 0), .0028, 8); n.in(mal(T(0, .027, 0), RY(atan2(-sz, sx))), () => { const p = []; for (let i = 0; i < 22; i++) p.push(V(cos(i / 22 * TAU) * .0115, sin(i / 22 * TAU) * .0115, 0)); n.rohr(p, .0028, 8, true) }) })
    n.stoff = 'schnur'; const a = A.clone().addScaledVector(d, .010), m = O.clone().addScaledVector(d, -.03); stab(n, a, m, .0034, 8, 40, false); const q = V(d.z, 0, -d.x).normalize(); for (const s of [1, -1]) { const p = []; for (let i = 0; i <= 10; i++) { const f = i / 10; p.push(a.clone().addScaledVector(d, -.016 * f + .012 * (1 - f)).addScaledVector(q, s * .009 * sin(f * PI))) } n.rohr(p, .0026, 7) } const wi = []; for (let i = 0; i <= 90; i++) { const w = i / 90 * TAU * 7, e = V(0, 1, 0).cross(d).normalize(), f = d.clone().cross(e); wi.push(a.clone().addScaledVector(d, .010 + i / 90 * .034).addScaledVector(e, cos(w) * .0046).addScaledVector(f, sin(w) * .0046)) } n.rohr(wi, .0024, 6)
    stab(n, m, O.clone().addScaledVector(d, .02), .0034, 8, 3) }
  { const p = []; for (let i = 0; i <= 26; i++) { const a = i / 26 * TAU; p.push(V(0, RING.b + .0135 + sin(a) * .0195, cos(a) * .0195)) } for (const o of [-.013, -.0045, .004, .0125]) n.in(RY(phi + PI / 2), () => n.rohr(p.map(q => V(q.x + o, q.y, q.z)), .0044, 8, false)) }
  return n
}
// ---------------------------------------------------------------- 2 Stahltraeger mit Kopfplatten
export function traeger(phi) {
  const n = new Netz(), L = 2.9, h = .36, b = .30, tw = .0125, tf = .0225, r = .027, yT = -1.98, N = .038; n.st = 3
  const m0 = mal(T(0, yT, 0), RZ(N)); n.push(mal(m0, RY(PI / 2))) // Traegerachse = lokale z
  const h2 = h / 2, b2 = b / 2, w2 = tw / 2, prof = [[-b2, -h2, .002], [b2, -h2, .002], [b2, -h2 + tf, .003], [w2, -h2 + tf, r], [w2, h2 - tf, r], [b2, h2 - tf, .003], [b2, h2, .002], [-b2, h2, .002], [-b2, h2 - tf, .003], [-w2, h2 - tf, r], [-w2, -h2 + tf, r], [-b2, -h2 + tf, .003]]
  n.stoff = 'grund'; n.fein = .024; n.zieh(prof, -L / 2, L / 2, .0012)
  const loecher = [-1, 1].flatMap(s => [-.185, -.075, .055, .185].map(y => kreis(s * .100, y, .0145)))
  for (const s of [1, -1]) { n.stoff = 'grund'; n.fein = .016; n.zieh(re(-.165, -.250, .165, .250, .004), s > 0 ? L / 2 : -L / 2 - .028, s > 0 ? L / 2 + .028 : -L / 2, .0018, loecher)
    n.stoff = 'blank'; n.zieh(re(-.158, -.243, .158, .243, .004), s > 0 ? L / 2 + .0275 : -L / 2 - .0287, s > 0 ? L / 2 + .0287 : -L / 2 - .0275, .0004, loecher, 1)
    n.stoff = 'grund'; const q = prof.map(([x, y]) => [x, y]); for (let i = 0; i < q.length; i++) { const a = q[i], c = q[(i + 1) % q.length], l = hypot(c[0] - a[0], c[1] - a[1]); if (l < .03) continue; const p = [], k = max(2, round(l / .012)); for (let j = 0; j <= k; j++) p.push(V(a[0] + (c[0] - a[0]) * j / k, a[1] + (c[1] - a[1]) * j / k, s * (L / 2 - .001))); n.rohr(p, t => .0052 + .0008 * sin(t * l * 900), 8) } }
  // Steifen, Fahnenblech, Anschlagoesen
  const steife = (z, s) => n.in(mal(T(0, 0, z)), () => { n.stoff = 'grund'; n.fein = .018; const x0 = w2 + .0005, x1 = b2 - .004, y = h2 - tf - .0005, c = .036; n.zieh((s > 0 ? [[x0, -y + c], [x0 + c, -y], [x1, -y], [x1, y], [x0 + c, y], [x0, y - c]] : [[-x1, -y], [-x0 - c, -y], [-x0, -y + c], [-x0, y - c], [-x0 - c, y], [-x1, y]]).map(p => [...p, .001]), -.0075, .0075, .0015); for (const yy of [-1, 1]) { const p = []; for (let j = 0; j <= 8; j++) p.push(V(s * (x0 + c + (x1 - x0 - c) * j / 8), yy * (y - .001), .0085)); n.rohr(p, .0042, 7) } })
  for (const z of [-.88, .88]) for (const s of [1, -1]) steife(z, s)
  n.stoff = 'grund'; n.fein = .014; for (const q of [1, -1]) n.zieh((q > 0 ? re(w2, -.13, b2 + .095, .13, .004) : re(-b2 - .095, -.13, -w2, .13, .004)), -.0075, .0075, .0015, [-.085, 0, .085].map(y => kreis(q * (b2 + .052), y, .0130))) // Fahnenbleche fuer Quertraeger
  const oese = [-.88, .88]; for (const z of oese) n.in(T(0, h2, z), () => n.in(RY(-PI / 2), () => { n.stoff = 'grund'; n.fein = .010; n.zieh([[-.075, -.002, .001], [.075, -.002, .001], [.040, .098, .036], [-.040, .098, .036]], -.010, .010, .002, [kreis(0, .058, .0165)]); for (const s of [1, -1]) { const p = []; for (let j = 0; j <= 10; j++) p.push(V(-.074 + .148 * j / 10, .002, s * .011)); n.rohr(p, .005, 7) } }))
  // Schriftzug auf dem Steg
  n.stoff = 'traegerschrift'; for (const s of [1, -1]) n.gitter(12, 4, (i, j) => { const u = i / 12, v = j / 4; return [[s * (w2 + .0012), -.052 + v * .104, s * (.13 - u * .62) + (s > 0 ? -.27 : .27)], [s, 0, 0], [u, v]] })
  n.pop()
  // zwei Ketten mit Schaekeln
  const A = [-1, 1].map(s => V(s * .88, h2 + .058, 0).applyMatrix4(m0)), O = ring(n, phi, A); A.forEach((a, i) => { const e = schaekel(n, a, O[i].clone().sub(a), V(0, 0, 1)), d = O[i].clone().sub(e).normalize(); kette(n, O[i].clone().addScaledVector(d, .012), e.addScaledVector(d, -.004)) }); schildchen(n, phi)
  return n
}
// ---------------------------------------------------------------- 3 Altbauwand mit Kastenfenster im Hebegestell
export function altbau(phi) {
  const n = new Netz(), B = 1.86, H = 2.004, D = .36, yU = -4.02, HS = .0835, fb = .98, fh = HS * 16, fy = HS * 4, z1 = D / 2; n.st = 2; same = 11
  n.push(T(0, yU, 0))
  const x0 = -B / 2, X0 = -fb / 2, X1 = fb / 2, Y0 = fy, Y1 = fy + fh, sh = HS * 3, fuge = .0115, stein = (a, b, c, d, z, t, ecken) => { if (c - a < .02 || d - b < .02) return; n.ton = zuf() * 2 - 1; const e = .0012 * (zuf() - .5), z2 = z + e * 2.4; n.in(mal(T((a + c) / 2, (b + d) / 2, z2), RZ((zuf() - .5) * .007)), () => { const w = (c - a) / 2, h = (d - b) / 2; n.zieh(ecken ? ecken.map(([x, y]) => [x - (a + c) / 2, y - (b + d) / 2, .005]) : re(-w, -h, w, h, .0045), -t, 0, .0035, [], 1) }) }
  // Moertelkern
  n.stoff = 'moertel'; n.fein = .03; n.zieh(re(x0 + .006, .002, -x0 - .006, H - .002, .003), -z1 + .012, z1 - .0085, .003, [re(X0 + .012, Y0 - .01, X1 - .012, Y1 + .02, .002)], 1)
  // Vormauerschicht im Kreuzverband, Sturz als Rollschicht mit gefaechertem Gewoelbe
  n.stoff = 'ziegel'; n.fein = .045; const LS = .2515, reihen = round(H / HS)
  for (let r = 0; r < reihen; r++) { const y = r * HS + fuge / 2, yo = y + HS - fuge, l = r % 2 ? LS / 2 : LS, off = r % 4 === 0 ? 0 : r % 4 === 2 ? LS / 2 : LS / 4; for (let x = x0 - l + ((off % l) + l) % l; x < -x0; x += l) {
    let a = max(x + fuge / 2, x0), c = min(x + l - fuge / 2, -x0); if (c - a < .03) continue; const ym = (y + yo) / 2, teile = []
    if (ym > Y0 && ym < Y1) { if (a < X0) teile.push([a, min(c, X0)]); if (c > X1) teile.push([max(a, X1), c]) } else if (ym > Y1 && ym < Y1 + sh) { const g = fb / 2 + .115; if (a < -g) teile.push([a, min(c, -g)]); if (c > g) teile.push([max(a, g), c]) } else teile.push([a, c])
    for (const [p, q] of teile) stein(p, y, q, yo, z1, p < x0 + .01 || q > -x0 - .01 || r > reihen - 2 || (ym > Y0 && ym < Y1 && (abs(q - X0) < .01 || abs(p - X1) < .01)) ? .10 : .028) } }
  { const N = 15, g = fb / 2 + .115, b = 2 * g / N; for (let i = 0; i < N; i++) stein(-g + i * b + fuge / 2, Y1 + .003, -g + (i + 1) * b - fuge / 2, Y1 + sh - fuge / 2, z1 + .002, .10) }
  n.ton = 0; n.stoff = 'moertel'; n.fein = .05; n.quader(X0 - .06, Y1 - .002, -z1 + .03, X1 + .06, Y1 + .05, z1 - .09, .002); n.stoff = 'ziegel'
  // Laibungssteine, Schnittflaechen links und rechts, Hintermauerung
  n.fein = .05; for (let r = 0; r < reihen; r++) { const y = r * HS + fuge / 2, yo = y + HS - fuge, tief = r % 2 ? [[.1115, .24]] : [[.1115, .115], [.238, .11]]; for (const [o, t] of tief) for (const s of [-1, 1]) { n.ton = zuf() * 2 - 1; const q = min(t, D - o - .004); n.quader(s < 0 ? x0 + .001 : -x0 - .10, y, z1 - o - q, s < 0 ? x0 + .10 : -x0 - .001, yo, z1 - o, .003) } }
  n.ton = 0
  // Sohlbank aus Sandstein, innen verputzte Laibung
  n.stoff = 'sandstein'; n.fein = .018; n.in(T(0, Y0, 0), () => { n.in(RY(PI / 2), () => n.zieh([[-z1 - .085, -.088, .006], [-z1 + .20, -.088, .004], [-z1 + .20, .008, .004], [-z1 - .006, .003, .01], [-z1 - .072, -.016, .012], [-z1 - .085, -.038, .010]], X0 - .075, X1 + .075, .005)) })
  // ---- Kastenfenster: aeusseres und inneres Fenster, Futter dazwischen
  const FA = z1 - .125, FI = -z1 + .055, laib = .028; n.stoff = 'altlack'
  const rahmen = (z, t, innen) => { const kY = Y1 - .37; n.fein = .03; n.zieh(re(X0 + .006, Y0 + .006, X1 - .006, Y1 - .003, .002), z - t, z, .004, [re(X0 + .052, Y0 + .056, X1 - .052, kY - .034, .002), re(X0 + .052, kY + .034, -.024, Y1 - .050, .002), re(.024, kY + .034, X1 - .052, Y1 - .050, .002)], 3)
    if (!innen) { n.fein = .010; n.in(mal(T(0, kY, z), RY(-PI / 2)), () => n.zieh([[-.001, -.040, .002], [.016, -.040, .004], [.020, -.022, .008], [.034, -.010, .008], [.040, .012, .006], [.040, .022, .004], [-.001, .040, .003]].map(([a, b, c]) => [a, b, c]), -X1 + .008, X1 - .008, .002)) } return kY }
  /** Fluegel im eigenen Rahmen: x 0..b, y 0..h, Aussenseite z=0 */
  const fluegel = (b, h, sprossen, st = .046) => { n.stoff = 'altlack'; n.fein = .022; const y = [st + .008, ...sprossen, h - st], lo = []; for (let i = 0; i < y.length - 1; i++) lo.push(re(st, y[i] + (i ? .0105 : 0), b - st, y[i + 1] - (i < y.length - 2 ? .0105 : 0), .0015)); n.zieh(re(0, 0, b, h, .002), -.036, 0, .0045, lo, 2)
    for (const l of lo) { const [a, c] = l, [xa, ya] = l[0], [xb, , ] = l[1], yb = l[2][1]; n.fein = .03; n.zieh(re(xa - .001, ya - .001, xb + .001, yb + .001, .001), -.022, -.0085, .0055, [re(xa + .0085, ya + .0085, xb - .0085, yb - .0085, .001)], 2); n.stoff = 'altglas'; n.gitter(6, 6, (i, j) => [[xa + (xb - xa) * i / 6, ya + (yb - ya) * j / 6, -.016], [0, 0, 1], [xa + (xb - xa) * i / 6, ya + (yb - ya) * j / 6]]); n.stoff = 'altlack' } }
  const kY = rahmen(FA, .052), bF = (X1 - X0 - .104) / 2 + .012, hF = kY - .034 - Y0 - .056 + .016, xL = X0 + .046, yF = Y0 + .049
  // links zu, rechts 58 Grad offen
  n.in(T(xL, yF, FA + .010), () => fluegel(bF, hF, [hF * .365, hF * .685])); const auf = 1.02
  n.in(mal(T(-xL, yF, FA + .012), RY(auf), T(-bF, 0, 0)), () => { fluegel(bF, hF, [hF * .365, hF * .685]); n.stoff = 'altlack'; n.fein = .01; n.quader(-.016, .002, -.006, .014, hF - .002, .012, .004) })
  for (const s of [-1, 1]) { n.stoff = 'altlack'; n.in(T(s < 0 ? X0 + .052 : .024, kY + .034, FA - .006), () => { const b = X1 - .052 - .024, h = Y1 - .050 - kY - .034; fluegel(b, h, [], .026) }) }
  n.stoff = 'altlack'; rahmen(FI + .045, .045, true); n.in(T(xL, yF, FI + .040), () => fluegel(bF, hF, [hF * .365, hF * .685])); n.in(T(-xL - bF, yF, FI + .040), () => fluegel(bF, hF, [hF * .365, hF * .685])); for (const s of [-1, 1]) n.in(T(s < 0 ? X0 + .052 : .024, kY + .034, FI + .034), () => fluegel(X1 - .052 - .024, Y1 - .050 - kY - .034, [], .026))
  n.stoff = 'altlack'; n.fein = .025; n.quader(X0 + .001, Y0 + .001, FI, X0 + .02, Y1 - .001, FA - .02, .002); n.quader(X1 - .02, Y0 + .001, FI, X1 - .001, Y1 - .001, FA - .02, .002); n.quader(X0 + .01, Y1 - .02, FI, X1 - .01, Y1 - .001, FA - .02, .002); n.quader(X0 + .01, Y0 + .002, FI, X1 - .01, Y0 + .03, FA - .02, .002)
  // Beschlag: Olive, Fitschen, Sturmhaken
  n.stoff = 'messing'; n.fein = .005; n.in(mal(T(-xL, yF, FA + .012), RY(auf), T(-bF, 0, 0)), () => { for (const y of [.12, hF - .14]) n.in(mal(T(bF + .003, y, .004), NACH_Y), () => n.dreh([[0, -.045], [.006, -.045, .002], [.0075, -.036, .001], [.0075, .036, .001], [.006, .045, .002], [0, .045]], 16)); n.in(T(.022, hF * .47, -.036), () => { n.in(RY(PI), () => { n.dreh([[0, .004], [.013, .004, .002], [.013, 0]], 24); n.dreh([[0, .028], [.006, .028], [.006, 0]], 14); n.in(mal(T(0, 0, .031), new Matrix4().makeScale(1, 2.1, .8)), () => kugel(n, .0125, 22)) }) }) }); for (const y of [.12, hF - .14]) n.in(mal(T(xL - .003, yF + y, FA + .012), NACH_Y), () => n.dreh([[0, -.045], [.006, -.045, .002], [.0075, -.036, .001], [.0075, .036, .001], [.006, .045, .002], [0, .045]], 16))
  // ---- Hebegestell: zwei U-Traeger unten, zwei oben, Gewindestangen, Kantholz
  const uProf = [[0, 0, .003], [.052, 0, .003], [.052, .0085, .003], [.0075, .0105, .008], [.0075, .1095, .008], [.052, .1115, .003], [.052, .12, .003], [0, .12, .003]], GL = B + .30; n.stoff = 'holz'; n.fein = .03; for (const z of [-.10, .10]) { n.quader(x0 + .05, H + .001, z - .04, -x0 - .05, H + .061, z + .04, .003); n.quader(x0 + .05, -.061, z - .04, -x0 - .05, -.001, z + .04, .003) }
  n.stoff = 'gestell'; n.fein = .034; for (const y of [H + .062, -.182]) for (const s of [1, -1]) n.in(mal(T(0, y, s * .115), s > 0 ? RY(PI / 2) : RY(-PI / 2)), () => { n.push(new Matrix4().makeScale(-1, 1, 1)); n.zieh(uProf, -GL / 2, GL / 2, .0015); n.pop() })
  n.quader(GL / 2 - .115, H + .182, -.20, GL / 2 - .005, H + .194, .20, .0015); n.quader(-GL / 2 + .005, H + .182, -.20, -GL / 2 + .115, H + .194, .20, .0015); n.quader(GL / 2 - .115, -.194, -.20, GL / 2 - .005, -.182, .20, .0015); n.quader(-GL / 2 + .005, -.194, -.20, -GL / 2 + .115, -.182, .20, .0015)
  for (const x of [-1, 1]) for (const z of [-1, 1]) { const X = x * (GL / 2 - .06), Z = z * .178; n.stoff = 'gewinde'; const p = []; for (let i = 0; i <= 46; i++) p.push(V(X, -.23 + (H + .47) * i / 46, Z)); n.rohr(p, .0085, 10); n.stoff = 'stahl'; n.fein = .006; for (const [y, k] of [[H + .194, 1], [-.194, -1]]) n.in(mal(T(X, y, Z), k > 0 ? NACH_Y : RX(PI / 2)), () => { n.dreh([[0, .003], [.020, .003, .001], [.020, 0]], 26); n.zieh(Array.from({ length: 6 }, (_, i) => [cos(i * PI / 3) * .0165, sin(i * PI / 3) * .0165, .001]), .003, .018, .0015) }) }
  // Mitteltraverse oben mit Oesen
  n.stoff = 'gestell'; const yO = H + .194; for (const s of [-1, 1]) n.in(T(s * .62, yO - .012, 0), () => { n.fein = .02; n.quader(-.075, -.0, -.165, .075, .013, .165, .0015); n.fein = .010; n.zieh([[-.075, .012, .001], [.075, .012, .001], [.040, .112, .036], [-.040, .112, .036]], -.010, .010, .002, [kreis(0, .072, .0165)]) })
  n.pop()
  const A = [-1, 1].map(s => V(s * .62, yU + yO + .060, 0)), O = ring(n, phi, A); A.forEach((a, i) => { const e = schaekel(n, a, O[i].clone().sub(a), V(0, 0, 1)), d = O[i].clone().sub(e).normalize(); kette(n, O[i].clone().addScaledVector(d, .012), e.addScaledVector(d, -.004)) }); schildchen(n, phi)
  return n
}
// ---------------------------------------------------------------- 4 Badzelle, vorn offen
export function bad(phi) {
  const n = new Netz(), B = 2.36, D = 1.60, H = 2.36, yO = -2.02, b2 = B / 2, d2 = D / 2, w = .075; n.st = 2; same = 5
  n.push(T(0, yO - H, 0)); const U = .11, O = H - .075
  // Huelle: Bodenwanne aus Beton, Platten aussen, Stahlrahmen vorn
  n.stoff = 'beton2'; n.fein = .035; n.quader(-b2, 0, -d2, b2, U - .012, d2, .006)
  n.stoff = 'gk'; n.fein = .05; n.quader(-b2 + .003, U - .012, -d2 + .003, -b2 + w - .012, H - .01, d2 - .05, .002); n.quader(b2 - w + .012, U - .012, -d2 + .003, b2 - .003, H - .01, d2 - .05, .002); n.quader(-b2 + w - .014, U - .012, -d2 + .003, b2 - w + .014, H - .01, -d2 + w - .012, .002); n.quader(-b2 + .003, O + .012, -d2 + .003, b2 - .003, H - .006, d2 - .05, .002)
  n.stoff = 'portal'; n.fein = .03; n.zieh(re(-b2 - .004, U - .014, b2 + .004, H + .004, .004), d2 - .062, d2 + .002, .003, [re(-b2 + w, U + .008, b2 - w, O, .002)], 3); for (const x of [-1, 1]) n.quader(x * b2 - .032 * (x > 0 ? 1.94 : .06), U - .012, -d2 - .002, x * b2 + .032 * (x > 0 ? .06 : 1.94), H + .004, -d2 + .06, .003); for (const x of [-1, 1]) n.quader(x > 0 ? b2 - .056 : -b2 - .004, H - .052, -d2 + .058, x > 0 ? b2 + .004 : -b2 + .056, H + .004, d2 - .06, .003)
  // Fliesen innen: Rueckwand, Seiten, Boden, Decke
  const xi = b2 - w, zi = -d2 + w; n.stoff = 'fliese'; n.fein = .030; n.in(T(0, 0, 0), () => n.zieh(re(-xi, U, xi, O, 0), zi - .012, zi, .0004, [], 1)); n.in(mal(T(-xi, 0, 0), RY(PI / 2)), () => n.zieh(re(-d2 + .06, U, d2 - w, O, 0), -.012, 0, .0004, [], 1)); n.in(mal(T(xi, 0, 0), RY(-PI / 2)), () => n.zieh(re(-d2 + w, U, d2 - .06, O, 0), -.012, 0, .0004, [], 1))
  n.stoff = 'terrazzo'; n.in(mal(T(0, U, 0), NACH_Y), () => n.zieh(re(-xi, -d2 + .06, xi, d2 - w, 0), -.012, 0, .0004, [], 1)); n.stoff = 'karton'; n.quader(-xi, O, zi, xi, O + .012, d2 - .06, .0005)
  // Deckenleuchte
  n.stoff = 'led'; n.fein = .06; n.in(mal(T(.0, O - .004, -.05), RX(PI / 2)), () => n.zieh(re(-.55, -.34, .55, .34, .01), 0, .004, .001, [], 1))
  // ---- Dusche links
  const gx = -.36, gz1 = .16; n.stoff = 'esg'; n.fein = .3; n.in(mal(T(gx, 0, 0), RY(PI / 2)), () => { const y0 = U + .012, y1 = U + 1.98; for (const s of [1]) n.gitter(4, 4, (i, j) => [[-gz1 + (gz1 - zi) * i / 4, y0 + (y1 - y0) * j / 4, .004 * s], [0, 0, s], [i / 4, j / 4]]) }); n.stoff = 'glaskante'; n.fein = .05; n.quader(gx - .004, U + .012, gz1, gx + .004, U + 1.98, gz1 + .0015, .0005); n.quader(gx - .004, U + 1.98, zi, gx + .004, U + 1.9815, gz1, .0004)
  n.stoff = 'chrom'; n.fein = .02; n.quader(gx - .012, U + .001, zi + .001, gx + .012, U + 1.985, zi + .022, .002); n.quader(gx - .011, U, zi + .02, gx + .011, U + .014, gz1, .002); stab(n, V(gx, U + 1.965, gz1 - .03), V(-xi, U + 1.965, gz1 - .03), .008, 14, 24)
  const sx = -.74; { const p = []; for (let i = 0; i <= 6; i++) p.push(V(sx, U + .98 + 1.06 * i / 6, zi + .055)); for (let i = 1; i <= 10; i++) { const a = PI / 2 * i / 10; p.push(V(sx, U + 2.04 + sin(a) * .05, zi + .055 + (1 - cos(a)) * .05)) } for (let i = 1; i <= 6; i++) p.push(V(sx, U + 2.09, zi + .105 + .24 * i / 6)); n.rohr(p, .0105, 16); n.fein = .012; n.in(mal(T(sx, U + 2.055, zi + .345), NACH_Y), () => n.dreh([[0, 0], [.128, 0, .002], [.128, .010, .003], [.030, .014, .004], [.014, .034]], 56)); n.in(mal(T(sx, U + .98, zi + .055), RY(PI / 2)), () => n.dreh([[0, -.15], [.0215, -.15, .004], [.0215, -.095, .002], [.0195, -.093, .001], [.0195, .093, .001], [.0215, .095, .002], [.0215, .15, .004], [0, .15]], 32)); for (const y of [1.28, 1.86]) n.in(T(sx, U + y, zi), () => n.dreh([[.0, .056], [.009, .056], [.009, .004, .003], [.022, .004, .002], [.022, 0]], 22))
    const s = []; for (let i = 0; i <= 44; i++) { const f = i / 44; s.push(V(sx + .05 + .11 * sin(f * PI) + f * .04, U + .96 - .34 * sin(f * PI) + f * .42, zi + .062 + .05 * sin(f * PI))) } n.rohr(s, .0068, 10); n.in(mal(T(sx + .090, U + 1.40, zi + .070), RX(-.35)), () => { stab(n, V(0, -.03, 0), V(0, .15, 0), t => .011 + .003 * t, 16, 6); n.in(mal(T(0, .19, .008)), () => n.dreh([[0, -.012], [.030, -.012, .01], [.054, .004, .008], [.054, .014, .003], [0, .014]], 36)) }) }
  n.stoff = 'chrom'; n.fein = .03; n.in(mal(T(-.72, U, zi + .055), NACH_Y), () => n.zieh(re(-.32, -.028, .32, .028, .003), 0, .0018, .0006, [], 1)); n.stoff = 'gummi'; for (const o of [-1, 1]) n.in(mal(T(-.72, U + .0019, zi + .055 + o * .022), NACH_Y), () => n.zieh(re(-.31, -.0022, .31, .0022, .0005), 0, .0004, .0001, [], 1))
  // Nische mit Ablage in der Dusche
  n.stoff = 'eiche'; n.fein = .03; n.quader(-1.03, U + 1.14, zi, -.86, U + 1.162, zi + .10, .003); n.stoff = 'keramik'; for (const [x, r, h] of [[-.985, .026, .155], [-.915, .023, .125]]) n.in(mal(T(x, U + 1.162, zi + .052), NACH_Y), () => n.dreh([[0, 0], [r, 0, .004], [r, h, .010], [.010, h + .004, .003], [.010, h + .026, .003], [0, h + .026]], 26))
  // ---- Waschtisch
  const wx = .13; n.stoff = 'eiche'; n.fein = .022; for (const s of [0, 1]) n.quader(wx - .36, U + .50 + s * .148, zi, wx + .36, U + .644 + s * .148, zi + .44, .003, .001); n.stoff = 'gummi'; n.quader(wx - .352, U + .505, zi, wx + .352, U + .785, zi + .43, .001)
  n.stoff = 'keramik'; const becken = (u, v) => { const a = v * TAU, q = 5, c = cos(a), s = sin(a), k = (abs(c) ** q + abs(s) ** q) ** (-1 / q); let r, y; if (u < .32) { r = u / .32 * .70; y = -.082 - .010 * (1 - r * r / .49) } else if (u < .60) { const f = (u - .32) / .28, a2 = f * PI / 2; r = .70 + .19 * sin(a2) ** 1.0 * (1 - .25 * (1 - f)); y = -.082 + .082 * (1 - cos(a2)) } else if (u < .74) { r = .89 + .10 * (u - .60) / .14; y = 0 } else if (u < .82) { const a2 = (u - .74) / .08 * PI / 2; r = .99 + .010 * sin(a2); y = -.010 * (1 - cos(a2)) } else { r = 1; y = -.010 - .070 * (u - .82) / .18 } return [wx + r * k * c * .375, U + .872 + y, zi + .228 + r * k * s * .228] }; haut(n, 58, 96, becken, -1, true)
  n.stoff = 'chrom'; { const p = []; for (let i = 0; i <= 4; i++) p.push(V(wx, U + .87 + .15 * i / 4, zi + .055)); for (let i = 1; i <= 10; i++) { const a = PI / 2 * i / 10; p.push(V(wx, U + 1.02 + sin(a) * .028, zi + .055 + (1 - cos(a)) * .028)) } for (let i = 1; i <= 4; i++) p.push(V(wx, U + 1.048 - .004 * i / 4, zi + .083 + .10 * i / 4)); n.rohr(p, .0125, 18); n.in(mal(T(wx, U + .872, zi + .055), NACH_Y), () => n.dreh([[0, .006], [.024, .006, .002], [.024, 0]], 30)); stab(n, V(wx + .010, U + .985, zi + .055), V(wx + .062, U + .992, zi + .055), .0055, 12, 3); n.in(mal(T(wx, U + .795, zi + .225), NACH_Y), () => n.dreh([[0, .004], [.030, .004, .002], [.030, 0]], 30)) }
  // Spiegel, hinterleuchtet
  const s0 = [wx - .33, U + 1.16, wx + .33, U + 1.98]; n.stoff = 'led'; n.fein = .05; n.zieh(re(s0[0] + .02, s0[1] + .02, s0[2] - .02, s0[3] - .02, .004), zi + .006, zi + .022, .001, [re(s0[0] + .045, s0[1] + .045, s0[2] - .045, s0[3] - .045, .004)], 1); n.stoff = 'chrom'; n.zieh(re(...s0, .006), zi + .024, zi + .032, .001, [], 1); n.stoff = 'spiegel'; n.gitter(66, 82, (i, j) => [[s0[0] + .003 + (s0[2] - s0[0] - .006) * i / 66, s0[1] + .003 + (s0[3] - s0[1] - .006) * j / 82, zi + .0325], [0, 0, 1], [i / 66, j / 82]])
  // ---- WC rechts
  const cx = .815; n.stoff = 'keramik'; const oval = (a, bx, l) => { const c = cos(a), s = sin(a), hinten = s < 0, e = hinten ? 5 : 2.25, k = (abs(c) ** e + abs(s) ** e) ** (-1 / e); return [k * c * bx, l * .40 + k * s * (hinten ? l * .40 : l * .60)] }
  haut(n, 40, 72, (u, v) => { const f = u < .06 ? 0 : (u - .06) / .94, r = u < .06 ? u / .06 * .5 + .5 : 1, y = u < .06 ? 0 : -.335 * f, g = 1 - .44 * f ** 2.1, l = .53 * (1 - .40 * f ** 1.7), [x, z] = oval(v * TAU, .182 * g, l); return [cx + x * r, U + .40 + y, zi + z * r + (1 - r) * .2] }, -1, true)
  haut(n, 14, 72, (u, v) => { const [x, z] = oval(v * TAU, .150 * .56 * u, .53 * .60 * u); return [cx + x * 1.21, U + .065, zi + z] }, -1, true)
  n.stoff = 'deckel'; for (const [y, h, g] of [[.402, .014, 1.0], [.418, .017, 1.012]]) haut(n, 26, 84, (u, v) => { let r, q; if (u < .55) { r = u / .55 * .955; q = h } else if (u < .75) { const a = (u - .55) / .2 * PI / 2; r = .955 + .045 * sin(a); q = h - .007 * (1 - cos(a)) } else if (u < .9) { r = 1; q = (h - .007) * (1 - (u - .75) / .15) } else { r = 1 - .1 * (u - .9) / .1; q = 0 } const [x, z] = oval(v * TAU, .186 * g, .475 * g); return [cx + x * r, U + y + q, zi + .058 + .19 + (z - .19) * r] }, -1, true)
  n.stoff = 'keramik'; n.fein = .02; n.quader(cx - .118, U + .98, zi, cx + .118, U + 1.142, zi + .011, .003, .006); n.stoff = 'chrom'; for (const [x, b] of [[-.040, .064], [.054, .044]]) n.quader(cx + x - b, U + 1.0, zi + .010, cx + x + b, U + 1.122, zi + .0135, .001, .004); 
  // Papierrolle an der rechten Wand
  n.in(T(xi, U + .72, .12), () => { n.stoff = 'chrom'; stab(n, V(0, 0, -.075), V(-.055, 0, -.075), .006, 10, 3); stab(n, V(-.055, 0, -.079), V(-.055, 0, .075), .006, 10, 6); n.stoff = 'karton'; n.fein = .01; n.in(T(-.055, 0, 0), () => n.dreh([[.020, -.05], [.052, -.05, .003], [.052, .05, .003], [.020, .05]], 36)) })
  // Anschluesse aussen rechts und links, aus der Wand kommend
  for (const s of [-1, 1]) { const f = [['rohrrot', .30, .011, .85], ['rohrblau', .37, .011, .78], ['rohrgrau', .52, .026, .36]]; for (const [st, z, r, y] of f) { n.stoff = st; const p = [], X = s * (b2 - .004); for (let i = 0; i <= 10; i++) { const a = PI / 2 * i / 10; p.push(V(X + s * sin(a) * .055, y + (1 - cos(a)) * -.055, -z + .35)) } for (let i = 1; i <= 6; i++) p.push(V(X + s * .055, y - .055 - (y - .055 - .02) * i / 6 * .55, -z + .35)); n.rohr(p, r, 14); n.stoff = 'stahl'; n.in(T(X, y, -z + .35), () => n.in(RY(s * PI / 2), () => n.dreh([[r, .002], [r * 2.1, .002, .0008], [r * 2.1, -.002]], 26))) } }
  // Anschlagpunkte oben
  const ex = b2 - .03, ez = d2 - .03, yT = H + .42; n.stoff = 'zink'; n.fein = .01
  for (const x of [-1, 1]) for (const z of [-1, 1]) n.in(T(x * ex, H + .003, z * ez), () => n.in(RY(0), () => n.zieh([[-.045, 0, .001], [.045, 0, .001], [.030, .072, .026], [-.030, .072, .026]], -.008, .008, .002, [kreis(0, .044, .0145)])))
  // ---- Hebetraverse: Rahmen aus Rechteckrohr
  n.stoff = 'gestell'; n.fein = .045; n.st = 2; const t = .050; for (const z of [-1, 1]) n.quader(-ex - t, yT, z * ez - t, ex + t, yT + .10, z * ez + t, .008, .008); for (const x of [-1, 1]) n.quader(x * ex - t * .9, yT + .004, -ez + t, x * ex + t * .9, yT + .096, ez - t, .008, .001); n.quader(-t * .9, yT + .004, -ez + t, t * .9, yT + .096, ez - t, .008, .001)
  for (const x of [-1, 1]) for (const z of [-1, 1]) { n.stoff = 'gestell'; n.fein = .01; n.st = 2; n.in(T(x * ex, yT + .099, z * ez), () => n.in(RY(-atan2(z * ez, x * ex)), () => n.zieh([[-.055, 0, .001], [.055, 0, .001], [.034, .085, .030], [-.034, .085, .030]], -.009, .009, .002, [kreis(0, .050, .0165)]))); n.in(T(x * ex, yT + .001, z * ez), () => n.zieh([[-.034, -.072, .026], [.034, -.072, .026], [.045, 0, .001], [-.045, 0, .001]], -.008, .008, .002, [kreis(0, -.044, .0145)])) }
  n.pop(); const o = yO - H, Y = y => o + y
  for (const x of [-1, 1]) for (const z of [-1, 1]) { const a = V(x * ex, Y(H + .047), z * ez), c = V(x * ex, Y(yT - .043), z * ez), e = schaekel(n, a, V(0, 1, 0), V(0, 0, 1), .85), g = schaekel(n, c, V(0, -1, 0), V(0, 0, 1), .85); kette(n, g, e, .9, 7, 6) }
  const A = [-1, 1].flatMap(x => [-1, 1].map(z => V(x * ex, Y(yT + .149), z * ez))), M = [-1, 1].map(x => V(x * ex, Y(yT + .149), 0)), R = ring(n, phi, M); A.forEach((a, i) => { const Q = R[i >> 1], d0 = Q.clone().sub(a).normalize(), quer = V(-d0.z, 0, d0.x).normalize(), e = schaekel(n, a, d0, quer), d = Q.clone().sub(e).normalize(); kette(n, Q.clone().addScaledVector(d, .010), e.addScaledVector(d, -.004), 1, 7, 6) }); schildchen(n, phi)
  return n
}

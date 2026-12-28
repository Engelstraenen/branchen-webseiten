// Hakenflasche (12 t), Umrisse aus Feld 1 abgegriffen. Ursprung = tiefster Punkt im Hakenmaul, vorn = +z, Maul offen nach -x.
import { T, V, Netz, klemm, misch, weich } from './geo.js'
import { stoff } from './stoff.js'
const E = .00074, X = .00085, hy = y => (1411 - y) * E, hx = x => (x - 440) * X, px = u => (u - 357) * X
export const PLATTE = [[150, -10], [100, 60], [52, 190], [44, 300], [52, 470], [138, 580], [180, 586], [186, 652], [268, 770], [446, 770], [528, 652], [534, 586], [576, 580], [662, 470], [670, 300], [662, 190], [614, 60], [564, -10]]
// Innen- und Aussenlinie des Hakens vom Schaft bis zur Spitze, dazu Dicke
const LINIE = [[345, 660, 538, 660, 150], [342, 740, 540, 740, 150], [342, 800, 541, 800, 150], [348, 862, 546, 862, 152], [362, 925, 566, 912, 156], [392, 995, 620, 952, 166], [440, 1060, 690, 995, 176], [490, 1112, 755, 1060, 186], [532, 1162, 805, 1140, 194], [558, 1213, 835, 1230, 200], [568, 1268, 846, 1325, 204], [558, 1320, 832, 1430, 206], [530, 1364, 780, 1535, 206], [490, 1395, 700, 1615, 204], [445, 1410, 600, 1664, 200], [395, 1411, 490, 1682, 192], [350, 1393, 382, 1660, 182], [312, 1355, 280, 1605, 168], [282, 1305, 200, 1525, 154], [260, 1250, 150, 1430, 138], [243, 1200, 124, 1330, 120], [224, 1165, 118, 1240, 100], [200, 1142, 122, 1178, 78], [172, 1128, 134, 1140, 50]]
function koerper(n) {
  const k = LINIE[0].map((_, c) => LINIE.map(l => l[c])), N = 110, S = 34, cr = (a, t) => { const i = Math.min(a.length - 2, Math.floor(t)), f = t - i, p = [a[Math.max(0, i - 1)], a[i], a[i + 1], a[Math.min(a.length - 1, i + 2)]]; return .5 * (2 * p[1] + (p[2] - p[0]) * f + (2 * p[0] - 5 * p[1] + 4 * p[2] - p[3]) * f * f + (3 * p[1] - p[0] - 3 * p[2] + p[3]) * f * f * f) }
  const P = [], pw = (x, e) => Math.sign(x) * Math.abs(x) ** e; let L = 0, vor
  for (let i = 0; i <= N; i++) {
    const t = i / N * (LINIE.length - 1), [ax, ay, bx, by, d] = k.map(a => cr(a, t)), A = V(hx(ax), hy(ay), 0), B = V(hx(bx), hy(by), 0), M = A.clone().add(B).multiplyScalar(.5), H = B.clone().sub(A).multiplyScalar(.5); if (vor) L += M.distanceTo(vor); vor = M
    const voll = weich(2, 6, t), R = []
    for (let j = 0; j <= S; j++) { const w = j / S * Math.PI * 2, c = Math.cos(w), s = Math.sin(w), q = pw(c, misch(1, .82, voll)), z = pw(s, misch(1, .72, voll)) * (1 - .26 * voll * c) * d * .5 * E * 1.12; R.push([M.clone().addScaledVector(H, q).setZ(z), w, c, t, L]) }
    P.push(R)
  }
  const i0 = n.p.length / 3, a = V(0, 0, 0), b = V(0, 0, 0)
  for (let i = 0; i <= N; i++) for (let j = 0; j <= S; j++) {
    const j0 = j % S, u = P[i][(j0 + 1) % S][0], v = P[i][(j0 + S - 1) % S][0], o = P[Math.min(N, i + 1)][j0][0], q = P[Math.max(0, i - 1)][j0][0]; a.copy(u).sub(v); b.copy(o).sub(q); a.cross(b).normalize().negate()
    const [p, w, c, t, L] = P[i][j], blank = weich(-.45, -.95, c) * weich(6, 11, t) * weich(21.5, 18, t), kante = weich(.55, .95, c) * .1; n.farbe(1 + blank * .9 - kante, 1 + blank * .85 - kante, 1 + blank * .82 - kante); n.ecke(p.x, p.y, p.z, a.x, a.y, a.z, w * .095, L)
  }
  for (let i = 0; i < N; i++) for (let j = 0; j < S; j++) { const q = i0 + i * (S + 1) + j; n.i.push(q, q + S + 1, q + 1, q + 1, q + S + 1, q + S + 2) }
  const m = P[N].reduce((s, r) => s.add(r[0]), V(0, 0, 0)).divideScalar(S + 1); n.farbe(1); const z = n.ecke(m.x - .004, m.y + .006, 0, -.4, .9, 0, 0, L); for (let j = 0; j < S; j++) n.i.push(z, i0 + N * (S + 1) + j + 1, i0 + N * (S + 1) + j)
}
export function flasche(M) {
  const g = new T.Group(), st = new Netz(), pl = new Netz(), gu = new Netz(), sch = new Netz(); koerper(st)
  // Seitenbleche mit Langloch oben, Dickenkante abgeblaettert
  const loch = []; for (let i = 0; i <= 26; i++) { const w = i / 26 * Math.PI * 2; loch.push([px(357 + Math.cos(w) * 74 * (1 + .1 * Math.sin(w))), hy(118 + Math.sin(w) * 52)]) }
  const uv = (x, y) => [(x / X + 357) / 714, 1 - (1411 - y / E - 770 * 0 + 20) / 800], um = PLATTE.map(([x, y]) => [px(x), hy(y)]).reverse(), D = .024, Z = .125
  pl.lage(0, 0, Z); pl.profil(um, D, .0035, [loch], uv); pl.lage(0, 0, -Z - D); pl.profil(um, D, .0035, [loch], uv); pl.lage()
  // Bolzen, Muttern, Abstandhalter
  const bolz = (x, y, r, l) => { for (const s of [1, -1]) { const z = s * (Z + D); st.rohr([x, y, z - s * .004], [x, y, z + s * .012], r * 1.32, 28); st.rohr([x, y, z + s * .01], [x, y, z + s * l], r, 28, r * .94); st.farbe(.45); st.box(x - r * .72, y - r * .1, Math.min(z + s * l, z + s * (l + .0015)), x + r * .72, y + r * .1, Math.max(z + s * l, z + s * (l + .0015)), 0); st.farbe(1) } }
  st.farbe(1.25); bolz(px(357), hy(600), .034, .03);
  st.farbe(1); for (const [x, y] of [[120, 236], [560, 236], [232, 700], [480, 700], [590, 420], [128, 420]]) for (const s of [1, -1]) { const z = s * (Z + D); st.rohr([px(x), hy(y), z - s * .002], [px(x), hy(y), z + s * .003], .0125, 16); st.rohr([px(x), hy(y), z], [px(x), hy(y), z + s * .011], .0082, 6) }
  gu.farbe(.75); for (const [x, y] of [[120, 236], [560, 236], [590, 420], [128, 420], [232, 700], [480, 700]]) gu.rohr([px(x), hy(y), -Z], [px(x), hy(y), Z], .011, 10)
  // Traverse mit Hakenmutter und Axiallager
  gu.farbe(.62); gu.box(-.115, hy(668), -.1, .115, hy(560), .1, .012); st.farbe(.8); st.rohr([0, hy(560), 0], [0, hy(545), 0], .078, 30); st.rohr([0, hy(700), 0], [0, hy(668), 0], .088, 30, .098)
  // zwei Seilrollen
  const ry = hy(250), R = .2; for (const z of [-.043, .043]) { sch.m.compose(V(0, ry, z), new T.Quaternion().setFromAxisAngle(V(1, 0, 0), Math.PI / 2), V(1, 1, 1)); sch.dreh([[.03, -.03], [.055, -.03], [.06, -.012], [.16, -.01], [.178, -.022], [R + .012, -.022], [R + .012, -.017], [R - .013, -.004], [R - .013, .004], [R + .012, .017], [R + .012, .022], [.178, .022], [.16, .01], [.06, .012], [.055, .03], [.03, .03]], 48) } sch.lage(); st.farbe(1.1); st.rohr([0, ry, -Z - D - .012], [0, ry, Z + D + .012], .03, 20)
  // Sicherungsfalle: gebogenes Blech von der Spitze hoch, oben Lasche zum Schaft
  const q = (x, y) => [hx(x), hy(y)], w = .030; st.farbe(1.12, 1.1, 1.08)
  for (const s of [1, -1]) { st.lage(0, 0, s > 0 ? w - .005 : -w); st.profil([q(160, 1170), q(163, 985), q(180, 955), q(205, 945), q(236, 962), q(262, 985), q(250, 1160), q(205, 1182)].reverse(), .005, .0012, [[q(214, 968), q(224, 976), q(216, 985), q(206, 977)]]) } st.lage()
  { const a = q(168, 1168), b = q(170, 985); st.geo(new T.BoxGeometry(.006, Math.hypot(b[0] - a[0], b[1] - a[1]), w * 2 - .004).rotateZ(-Math.atan2(b[0] - a[0], b[1] - a[1])).translate((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0)) }
  st.farbe(1.2); st.rohr([...q(215, 977), -.04], [...q(215, 977), .04], .0085, 12); st.rohr([...q(348, 868), -.062], [...q(348, 868), .062], .011, 14)
  for (const s of [1, -1]) { st.lage(0, 0, s > 0 ? .012 : -.02); st.profil([q(196, 990), q(200, 958), q(246, 925), q(262, 885), q(300, 850), q(350, 846), q(362, 880), q(338, 905), q(318, 918), q(300, 940), q(262, 962), q(232, 995)].reverse(), .008, .002, [[q(284, 902), q(306, 884), q(314, 894), q(292, 922)]]) } st.lage()
  g.add(st.bau(M.haken), pl.bau(M.blech), gu.bau(M.gelbdunkel), sch.bau(M.stahl))
  g.userData = { rolle: R - .008, oben: ry, seilZ: [-.043, .043] }; return g
}
export const hakenStoffe = stoff => ({
  haken: stoff({ map: 'rost', nr: 'rost_n', mass: .42, metall: .3, glatt: .3, rauh: .8, norm: .8, farbe: new T.Color(2.5, 2.5, 2.5), env: 1.1, innen: 'float gf=smoothstep(.5,.72,vn(vOrt*vec3(9.,9.,7.)+3.)*.6+vn(vOrt*31.)*.4);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.20,.105,.055)*(.6+.8*vn(vOrt*70.)),gf*.42);diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.3,.55,.15))),diffuseColor.rgb,.72);diffuseColor.rgb*=.75+.5*vn(vOrt*vec3(16.,16.,9.));float bl=clamp(vColor.g-1.,0.,1.);float bf=smoothstep(.25,.75,vn(vOrt*vec3(60.,60.,30.))*.6+bl*.75);bl*=bf;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.40,.375,.35),bl*.85);roughnessFactor=mix(roughnessFactor,.34,bl);metalnessFactor=mix(metalnessFactor,.9,bl);' }),
  blech: stoff({ map: 'platte', nr: 'platte_n', metall: .06, rauh: .95, norm: 1.1, env: 1, makro: .08, farbe: new T.Color(.93, .86, .74) }),
  gelbdunkel: stoff({ map: 'rost', nr: 'rost_n', mass: .5, metall: .2, rauh: 1, farbe: '#e0a63a' }),
  stahl: stoff({ map: 'rost', nr: 'rost_n', mass: .6, metall: .55, rauh: .75, norm: .6, farbe: '#cfc9c2' })
})

// Das Studio: Raum, Tageslicht, Geräte und ihre Bewegung. Kennt keinen Scrollstand, nur Zustände (0 … 1).
import {
  AmbientLight, BackSide, BoxGeometry, Color, CylinderGeometry, DirectionalLight, DoubleSide, Group, InstancedMesh, Matrix4, Mesh, MeshBasicMaterial, MeshStandardMaterial,
  NeutralToneMapping, PCFShadowMap, PerspectiveCamera, PlaneGeometry, PMREMGenerator, Quaternion, Scene, ShaderMaterial, SphereGeometry, Vector2, Vector3, WebGLRenderer,
} from 'three';
import { modelle } from './laden.js';
import { GEMEINSAM, stoffe, zahl, zusatz } from './stoffe.js';
import { federn } from './feder.js';
import { mattenNetz } from './matte.js';
import { CD, CH, LB, RF } from './masse.js';
import { BODEN, FENSTER, ORT, RAUM, REIHE, SONNE } from './raum.js';

const klemme = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mix = (a, b, t) => a + (b - a) * t;
const GRUND = '#dad8d1', AKZENT = '#6e1f2a';
const V = (x = 0, y = 0, z = 0) => new Vector3(x, y, z);

export async function szene(leinwand, { pfad, klein, version }) {
  const gl = new WebGLRenderer({ canvas: leinwand, antialias: true, powerPreference: 'high-performance' });
  gl.toneMapping = NeutralToneMapping; gl.toneMappingExposure = 1.0;
  gl.shadowMap.enabled = true; gl.shadowMap.type = PCFShadowMap; gl.shadowMap.autoUpdate = false;
  gl.setClearColor(GRUND);
  const [geraete, stoff] = await Promise.all([modelle(`${pfad}/geraete.bin.gz?v=${version}`), stoffe(pfad, klein, Math.min(klein ? 4 : 8, gl.capabilities.getMaxAnisotropy()))]);

  const welt = new Scene(), kamera = new PerspectiveCamera(32, 1, 0.03, 60);
  umgebungslicht(gl, welt);
  leinwand.addEventListener('webglcontextrestored', () => { gl.setClearColor(GRUND); umgebungslicht(gl, welt); }); // alles andere lädt three selbst nach
  welt.add(new AmbientLight('#f3efe8', 0.10));
  const sonne = new DirectionalLight('#fff6ea', 4.0), zurSonne = V(...SONNE).normalize();
  sonne.castShadow = true; sonne.shadow.mapSize.setScalar(klein ? 1024 : 2048); sonne.shadow.radius = klein ? 2.2 : 3; sonne.shadow.bias = -0.0004; sonne.shadow.normalBias = 0.006;
  welt.add(sonne, sonne.target);
  raum(welt, stoff.texturen);

  /* ---------- Geräte aufstellen ---------- */
  const knoten = {};
  const stelle = (ort) => { const g = new Group(); g.position.set(ort.x, 0, ort.z); g.rotation.y = ort.dreh; welt.add(g); return g; };
  const haenge = (geraet, name, eltern, tausch = {}) => {
    const k = geraete[geraet][name], g = new Group(); g.position.fromArray(k.ort);
    for (const [s, geo] of Object.entries(k.netze)) { const m = new Mesh(geo, stoff.netz[tausch[s] || s]); m.castShadow = m.receiveShadow = true; g.add(m); }
    eltern.add(g); return g;
  };
  // Reformer: der sechste steht einzeln (Schlitten fährt), die anderen fünf sind Instanzen
  const platz = stelle(ORT.reformer);
  haenge('reformer', 'gestell', platz); knoten.schlitten = haenge('reformer', 'schlitten', platz, { polster: 'platz' });
  const M = new Matrix4();
  for (const name of ['gestell', 'schlitten']) for (const [s, geo] of Object.entries(geraete.reihe[name].netze)) {
    const m = new InstancedMesh(geo, stoff.netz[s], 5); m.castShadow = m.receiveShadow = true;
    REIHE.slice(0, 5).forEach((x, i) => m.setMatrixAt(i, M.makeRotationY(ORT.reformer.dreh).setPosition(x, 0, ORT.reformer.z).multiply(new Matrix4().makeTranslation(...geraete.reformer[name].ort))));
    m.computeBoundingSphere(); welt.add(m);
  }
  const cad = stelle(ORT.cadillac); haenge('cadillac', 'gestell', cad);
  knoten.trapez = haenge('cadillac', 'trapez', cad); knoten.buegel = haenge('cadillac', 'buegel', cad); knoten.rollstange = haenge('cadillac', 'rollstange', cad);
  knoten.schlaufen = [-1, 1].map(() => haenge('cadillac', 'schlaufe', cad));
  const stuhl = stelle(ORT.chair); haenge('chair', 'kasten', stuhl);
  knoten.pedale = [-1, 1].map((s) => { const p = haenge('chair', 'pedal', stuhl); p.position.z = s * 0.1265; return p; });
  const fass = stelle(ORT.barrel); haenge('barrel', 'basis', fass); knoten.tonne = haenge('barrel', 'tonne', fass);
  const matte = mattenNetz(); const mg = stelle(ORT.matte); mg.position.x -= 0.915; mg.add(matte.netz);

  /* ---------- Federn, Seile, Hülsen ---------- */
  // 0–4 Reformer · 5,6 Trapez · 7,8 Bügel · 9,10 Rollstange · 11,12 Beinschlaufen · 13,14 Chair
  // Nur der Reformer wird von unten ganz nah gezeigt, seine Federn sind feiner aufgelöst
  const nah = federn(5, klein ? 'mittel' : 'fein'), fern = federn(10, 'grob'); welt.add(nah.netz, fern.netz);
  const fed = { setze: (i, ...a) => (i < 5 ? nah.setze(i, ...a) : fern.setze(i - 5, ...a)), fertig() { nah.fertig(); fern.fertig(); } };
  const huelsen = new InstancedMesh(new CylinderGeometry(0.0135, 0.0135, 0.034, 20), zusatz(new MeshStandardMaterial({ color: '#ffffff', roughness: 0.45 }), { licht: false, vorn: 'float ao = .7; /* Hülse */' }), 5);
  huelsen.castShadow = true; huelsen.frustumCulled = false; welt.add(huelsen);
  const seilStoff = zusatz(new MeshStandardMaterial({ color: '#2a2a2d', roughness: 0.8 }), { licht: false });
  const seile = new InstancedMesh(new CylinderGeometry(0.0034, 0.0034, 1, 8, 1), seilStoff, 24); seile.frustumCulled = false; seile.castShadow = true; welt.add(seile);
  const oben = V(0, 1, 0), Q = new Quaternion(), S = V(), R = V(), A = V(), B = V();
  const stab = (netz, i, a, b, dick = 1) => { R.copy(b).sub(a); const l = R.length(); Q.setFromUnitVectors(oben, R.divideScalar(l)); netz.setMatrixAt(i, M.compose(S.copy(a).add(b).multiplyScalar(0.5), Q, new Vector3(dick, l, dick))); };
  const imGeraet = (g, x, y, z, ziel = V()) => ziel.set(x, y, z).applyMatrix4(g.matrixWorld);
  welt.updateMatrixWorld(true);
  // Seile der fünf stehenden Reformer
  const seilpaar = (i, g, zug) => [-1, 1].forEach((s, j) => {
    imGeraet(g, RF.ruhe + zug + 0.372, 0.455, s * 0.247, A); imGeraet(g, RF.rolle[0] - 0.004, RF.rolle[1] + 0.029, s * RF.rolle[2], B); stab(seile, i + j, A, B);
    if (g !== platz || zug === 0) { imGeraet(g, RF.rolle[0] + 0.027, RF.rolle[1], s * RF.rolle[2], A); imGeraet(g, RF.rolle[0] + 0.02, 0.36, s * RF.rolle[2], B); stab(seile, i + j + 12, A, B); }
  });
  REIHE.slice(0, 5).forEach((x, i) => { const g = new Group(); g.position.set(x, 0, ORT.reformer.z); g.rotation.y = ORT.reformer.dreh; g.updateMatrixWorld(); seilpaar(i * 2, g, 0); });
  seilpaar(10, platz, 0);

  const farbe = new Color(), ROT = new Color(AKZENT), PLATZ = new Color('#4d111c'), GRAU = new Color('#57575a'), POLSTER = stoff.netz.polster.color.clone(), HUELSE = V(1, 1, 1);

  /* ---------- Zustand ---------- */
  const zustand = { zug: 0, federn: [0, 1, 0, 1, 0], trapez: 0, zieh: 0, buegel: 0, pedalL: 0, pedalR: 0, tonne: 0, matte: 0, platz: 0 };
  let schmutzig = true;
  function stellen(neu) {
    for (const k of Object.keys(neu)) { const w = neu[k], alt = zustand[k]; if (Array.isArray(w) ? w.some((x, i) => x !== alt[i]) : w !== alt) { zustand[k] = Array.isArray(w) ? [...w] : w; schmutzig = true; } }
    if (!schmutzig) return;
    schmutzig = false; gl.shadowMap.needsUpdate = true;
    const z = zustand;

    // Reformer
    knoten.schlitten.position.x = RF.ruhe + z.zug;
    seilpaar(10, platz, z.zug || 1e-9);
    RF.feder.z.forEach((q, i) => {
      const e = z.federn[i], ax = RF.anker.x + z.zug; imGeraet(platz, ax - 0.006, RF.anker.y, q, A);
      // ausgehängt: die Feder bleibt am Schlitten und hängt entspannt durch
      const frei = V(ax - 0.5, RF.anker.y - 0.052, q), fest = V(RF.feder.x + 0.006, RF.feder.y, q); frei.lerp(fest, e); imGeraet(platz, frei.x, frei.y, frei.z, B);
      fed.setze(i, B, A, 0.0112, 0.0022, 92, mix(-0.012, 0, e));
      R.copy(A).sub(B).normalize(); Q.setFromUnitVectors(oben, R); huelsen.setMatrixAt(i, M.compose(S.copy(B).addScaledVector(R, 0.034), Q, HUELSE)); huelsen.setColorAt(i, farbe.copy(GRAU).lerp(ROT, klemme(e * 1.6 - 0.6)));
    });
    huelsen.instanceMatrix.needsUpdate = huelsen.instanceColor.needsUpdate = seile.instanceMatrix.needsUpdate = true;

    // Cadillac: Trapez pendelt an der Querstange, die Federn geben unter Zug nach
    const w = z.trapez, l = 0.46 + z.zieh * 0.2, [tx, ty, tz] = CD.trapez;
    knoten.trapez.position.set(tx + Math.sin(w) * l, ty - 0.045 - Math.cos(w) * l, 0); knoten.trapez.rotation.z = w * 1.04;
    [-1, 1].forEach((s, i) => { imGeraet(cad, tx, ty - 0.045, s * tz, A); imGeraet(cad, knoten.trapez.position.x, knoten.trapez.position.y + 0.012, s * tz, B); fed.setze(5 + i, A, B, 0.0105, 0.0021, 60); });
    knoten.buegel.rotation.z = z.buegel;
    const c = Math.cos(z.buegel), sn = Math.sin(z.buegel), hx = -CD.arm + 0.075, hy = 0.032;
    [-1, 1].forEach((s, i) => { imGeraet(cad, CD.pfosten[0] - 0.2, CD.oben - 0.04, s * CD.pfosten[1], A); imGeraet(cad, CD.bar[0] + hx * c - hy * sn, CD.bar[1] + hx * sn + hy * c, s * (CD.pfosten[1] - 0.03), B); fed.setze(7 + i, A, B, 0.0105, 0.0021, 60); });
    const rw = -w * 0.35; knoten.rollstange.position.set(CD.haken[0] + Math.sin(rw) * 0.5, CD.haken[1] - 0.04 - Math.cos(rw) * 0.5, 0);
    [-1, 1].forEach((s, i) => { imGeraet(cad, CD.haken[0], CD.haken[1] - 0.04, s * 0.2, A); imGeraet(cad, knoten.rollstange.position.x, knoten.rollstange.position.y + 0.006, s * 0.2, B); fed.setze(9 + i, A, B, 0.0098, 0.002, 60); });
    [-1, 1].forEach((s, i) => { const k = knoten.schlaufen[i], a2 = w * 0.18 * s; k.position.set(CD.pfosten[0] - 0.03 + Math.sin(a2) * 0.36, 1.008 - Math.cos(a2) * 0.34 + 0.0, s * (CD.pfosten[1] + 0.0)); k.rotation.y = Math.PI / 2; imGeraet(cad, CD.pfosten[0] - 0.03, 1.008, s * CD.pfosten[1], A); imGeraet(cad, k.position.x, k.position.y + 0.012, k.position.z, B); fed.setze(11 + i, A, B, 0.0098, 0.002, 40); });

    // Wunda Chair: jede Pedalhälfte gegen ihre eigene Feder
    knoten.pedale.forEach((p, i) => {
      const a = mix(CH.auf, CH.ab, i ? z.pedalR : z.pedalL); p.rotation.z = a;
      const ox = CH.zug, oy = -0.031; imGeraet(stuhl, CH.gelenk[0] + ox * Math.cos(a) - oy * Math.sin(a), CH.gelenk[1] + ox * Math.sin(a) + oy * Math.cos(a), CH.z[i], A); imGeraet(stuhl, CH.feder[0] - 0.018, CH.feder[1], CH.z[i], B);
      fed.setze(13 + i, A, B, 0.0135, 0.0026, 60);
    });
    fed.fertig();

    knoten.tonne.position.x = mix(LB.nah, LB.weit, z.tonne);
    matte.setze(z.matte);
    stoff.netz.platz.color.copy(POLSTER).lerp(PLATZ, z.platz); stoff.netz.platz.sheenColor.set('#8d8f94').lerp(farbe.set('#7d3a44'), z.platz);
  }

  /* ---------- Bild ---------- */
  const P = V(), letzter = V(1e3);
  let breite = 1, hoehe = 1;
  function groesse(b, h, dichte) {
    if (b === breite && h === hoehe && dichte === gl.getPixelRatio()) return;
    breite = b; hoehe = h; gl.setPixelRatio(dichte); gl.setSize(b, h, false); kamera.aspect = b / h;
  }
  /* k = Kamerawerte aus fahrt.js: Blickpunkt x y z, Winkel w, Höhe h, ln Abstand l, Brennweite f, Bildmitte mx my … */
  const ort = V(), ziel = V();
  function zeichne(k) {
    const w = (k.w * Math.PI) / 180, h = (k.h * Math.PI) / 180, weit = Math.exp(k.l);
    ziel.set(k.x, k.y, k.z); ort.set(Math.sin(w) * Math.cos(h), Math.sin(h), Math.cos(w) * Math.cos(h)).multiplyScalar(weit).add(ziel);
    kamera.position.copy(ort); kamera.fov = k.f; kamera.setViewOffset(breite, hoehe, (0.5 - k.mx) * breite, (0.5 - k.my) * hoehe, breite, hoehe);
    kamera.lookAt(ziel); kamera.updateProjectionMatrix(); kamera.updateMatrixWorld();
    GEMEINSAM.uDunstWeg.value.set(weit + k.d0, weit + k.d1); GEMEINSAM.uDunstMax.value = k.d2;
    gl.toneMappingExposure = k.hell;
    // Schattenkamera folgt dem Motiv, auf ganze Schattenpunkte gerundet, damit nichts flimmert
    // und nur sprungweise nachgeführt: gleicher Scrollstand ergibt immer denselben Schatten
    const r = Math.round(k.r * 5) / 5, c = sonne.shadow.camera, schritt = ((2 * r) / sonne.shadow.mapSize.x) * Math.round(sonne.shadow.mapSize.x * 0.05);
    P.set(Math.round(ziel.x / schritt) * schritt, 0.4, Math.round(ziel.z / schritt) * schritt);
    if (!P.equals(letzter) || c.right !== r) {
      letzter.copy(P); sonne.target.position.copy(P); sonne.position.copy(P).addScaledVector(zurSonne, 11);
      c.left = c.bottom = -r; c.right = c.top = r; c.near = 1; c.far = 22; c.updateProjectionMatrix(); gl.shadowMap.needsUpdate = true;
    }
    gl.render(welt, kamera);
  }
  /* Bauteilpunkte für die Beschriftung */
  const ORTE = { reformer: platz, schlitten: knoten.schlitten, cadillac: cad, trapez: knoten.trapez, buegel: knoten.buegel, chair: stuhl, pedal: knoten.pedale[0], barrel: fass, tonne: knoten.tonne, matte: mg };
  function punkt(name, xyz, aus) {
    const g = ORTE[name]; g.updateWorldMatrix(true, false); P.fromArray(xyz).applyMatrix4(g.matrixWorld).project(kamera);
    aus[0] = (P.x * 0.5 + 0.5) * breite; aus[1] = (0.5 - P.y * 0.5) * hoehe; return aus;
  }
  stellen({});
  return { gl, stellen, zeichne, groesse, punkt, bereit: () => gl.compileAsync(welt, kamera), weg: () => gl.dispose() };
}

/* Umgebungslicht aus einem gedachten hellen Studio: Fenster rechts, Aufheller, heller Boden */
function umgebungslicht(gl, welt) {
  const s = new Scene();
  const huelle = new Mesh(new SphereGeometry(20, 32, 20), new ShaderMaterial({ side: BackSide, depthWrite: false,
    vertexShader: 'varying vec3 v; void main(){ v = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: `varying vec3 v; void main(){ vec3 r = normalize(v);
      vec3 wand = vec3(.76, .75, .72), decke = vec3(.98, .975, .95), boden = vec3(.40, .35, .29);
      vec3 c = mix(wand, decke, smoothstep(.1, .75, r.y)); c = mix(c, boden, smoothstep(-.02, -.35, r.y));
      c *= .72 + .5 * smoothstep(-1., 1., r.x); gl_FragColor = vec4(c, 1.); }` }));
  s.add(huelle);
  const tafel = (x, y, z, b, h, hell) => { const m = new Mesh(new PlaneGeometry(b, h), new MeshBasicMaterial({ color: new Color(hell, hell * 0.985, hell * 0.95), side: DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0.5, 0); s.add(m); };
  for (let i = -2; i <= 2; i++) for (const y of [1.6, 4.6]) tafel(9, y, i * 3.4 + 1, 2.5, 2.7, 6.5);
  tafel(-3, 9, 3, 9, 3, 2.2); tafel(-10, 3, 5, 1.4, 5, 1.9);
  const p = new PMREMGenerator(gl); welt.environment = p.fromScene(s, 0.012, 0.1, 40).texture; welt.environmentIntensity = 0.86; p.dispose();
}

function raum(welt, tex) {
  const T = 2.24;
  // Boden: Dielen, gebackene Verschattung, je Diele leicht anderer Ton gegen sichtbare Wiederholung
  tex.boden.repeat.set(1, 1); tex.licht.anisotropy = 4;
  const boden = zusatz(new MeshStandardMaterial({ map: tex.boden, normalMap: tex.bodenN, normalScale: new Vector2(0.5, 0.5), roughness: 0.5, metalness: 0 }), {
    licht: false, uniforms: { tLicht: { value: tex.licht } }, ecken: 'uniform sampler2D tLicht; float wuerfel(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }',
    farbe: `float reihe = floor(vWelt.z / ${zahl(T / 16)}); diffuseColor.rgb *= .955 + .09 * wuerfel(vec2(reihe, floor(vWelt.x / ${T} + reihe * .382)));`,
    vorn: `vec2 lp = (vWelt.xz - vec2(${zahl(BODEN.x0)}, ${zahl(BODEN.z0)})) / vec2(${zahl(BODEN.b)}, ${zahl(BODEN.t)});
      float ao = lp.x > 0. && lp.y > 0. && lp.x < 1. && lp.y < 1. ? texture2D(tLicht, vec2(lp.x, 1. - lp.y)).r : 1.;
      ao = mix(ao, 1., .06) * (.80 + .20 * smoothstep(0., .9, vWelt.z - (${zahl(RAUM.hinten)})));`,
  });
  const bg = new PlaneGeometry(RAUM.rechts - RAUM.links, RAUM.vorn - RAUM.hinten); bg.rotateX(-Math.PI / 2); bg.translate((RAUM.rechts + RAUM.links) / 2, 0, (RAUM.vorn + RAUM.hinten) / 2);
  const p = bg.attributes.position, uv = bg.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / T, -p.getZ(i) / T);
  const b = new Mesh(bg, boden); b.receiveShadow = true; welt.add(b);

  const putz = zusatz(new MeshStandardMaterial({ color: GRUND, roughness: 0.94 }), {
    licht: false, ecken: 'float zf(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); } float rn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(zf(i), zf(i+vec2(1,0)), f.x), mix(zf(i+vec2(0,1)), zf(i+vec2(1,1)), f.x), f.y); }',
    farbe: 'vec2 wp = vec2(vWelt.x + vWelt.z, vWelt.y); diffuseColor.rgb *= .982 + .036 * (rn(wp * 1.7) * .6 + rn(wp * 6.) * .4);',
    vorn: `float ao = (.76 + .24 * smoothstep(0., 1.1, vWelt.y)) * (.9 + .1 * smoothstep(0., 1.4, ${zahl(RAUM.rechts)} - vWelt.x));`,
  });
  const lack = zusatz(new MeshStandardMaterial({ color: '#e9e7e1', roughness: 0.55 }), { licht: false });
  const kasten = (b, h, t, x, y, z, m) => { const k = new Mesh(new BoxGeometry(b, h, t), m); k.position.set(x, y, z); k.receiveShadow = true; welt.add(k); return k; };
  const breit = RAUM.rechts - RAUM.links, tief = RAUM.vorn - RAUM.hinten, zm = (RAUM.vorn + RAUM.hinten) / 2, xm = (RAUM.rechts + RAUM.links) / 2;
  kasten(breit, RAUM.hoch, 0.2, xm, RAUM.hoch / 2, RAUM.hinten - 0.1, putz);
  kasten(0.2, RAUM.hoch, tief, RAUM.links - 0.1, RAUM.hoch / 2, zm, putz);
  // Decke nur von unten sichtbar, damit die Draufsicht hineinschauen kann
  const decke = new Mesh(new PlaneGeometry(breit, tief), zusatz(new MeshStandardMaterial({ color: '#e4e2dc', roughness: 1, emissive: '#c9c7c0', emissiveIntensity: 0.62 }), { licht: false }));
  decke.rotation.x = Math.PI / 2; decke.position.set(xm, RAUM.hoch, zm); welt.add(decke);
  kasten(breit, 0.11, 0.018, xm, 0.055, RAUM.hinten + 0.009, lack); kasten(0.018, 0.11, tief, RAUM.rechts - 0.009, 0.055, zm, lack);
  // Fensterwand: Pfeiler, Brüstung, Sturz, weiße Sprossenfenster
  const F = FENSTER, xf = RAUM.rechts + 0.14;
  kasten(0.28, F.unten, tief, xf, F.unten / 2, zm, putz); kasten(0.28, RAUM.hoch - F.oben, tief, xf, (RAUM.hoch + F.oben) / 2, zm, putz);
  const hm = (F.oben + F.unten) / 2, h = F.oben - F.unten;
  for (let i = 0; i <= F.zahl; i++) { const a = i ? F.start + (i - 1) * F.takt + F.breit / 2 : RAUM.hinten, e = i < F.zahl ? F.start + i * F.takt - F.breit / 2 : RAUM.vorn; kasten(0.28, h, e - a, xf, hm, (a + e) / 2, putz); }
  for (let i = 0; i < F.zahl; i++) {
    const z = F.start + i * F.takt;
    for (let k = 0; k <= F.sprossenZ; k++) kasten(0.05, h, k % F.sprossenZ ? 0.032 : 0.06, xf + 0.03, hm, z - F.breit / 2 + (k / F.sprossenZ) * F.breit + (k ? k === F.sprossenZ ? -0.03 : 0 : 0.03), lack);
    for (let k = 0; k <= F.sprossenY; k++) kasten(0.05, k % F.sprossenY ? 0.032 : 0.06, F.breit, xf + 0.03, F.unten + (k / F.sprossenY) * h + (k ? k === F.sprossenY ? -0.03 : 0 : 0.03), z, lack);
    kasten(0.34, 0.03, F.breit + 0.08, xf - 0.05, F.unten + 0.012, z, lack);
  }
  const draussen = new Mesh(new PlaneGeometry(tief + 6, 8), new MeshBasicMaterial({ color: new Color(1.25, 1.24, 1.2) })); draussen.rotation.y = -Math.PI / 2; draussen.position.set(RAUM.rechts + 1.2, 2.6, zm); welt.add(draussen);
}

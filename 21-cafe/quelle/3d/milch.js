// FENSTERPLATZ, Bühne „Milch“: Dampf reißt auf, Milch dreht sich im Kännchen, Dampf schließt sich,
// dann wird der Cappuccino mit Herz gegossen. Alles hängt nur am Scrollstand p; die Zeit bewegt nur Dampf und Wirbel.
import {
  Scene, PerspectiveCamera, Group, Mesh, Matrix4, Vector3, Quaternion, ShaderMaterial, PlaneGeometry, CircleGeometry, SphereGeometry, BufferGeometry, BufferAttribute,
  BackSide, PMREMGenerator, DirectionalLight
} from 'three';
import { zeichner, rauschBild, takt, klemm, weich, misch } from './gemeinsam.js';
import { kannenForm, kannenGriff, lanzenForm, tassenForm, tassenHenkel, untertassenForm, strahlNetz, LIPPE, TASSE } from './milch-teile.js';
import { stahl, milchSpiegel, strahlStoff, keramik, tisch, cappuccino } from './milch-stoffe.js';
import { nachbearbeitung } from './milch-nach.js';

const WECHSEL = .45;
// Punkte der Innenwand unten, um den Milchrest nach dem Gießen richtig liegen zu lassen
const BAUCH = [[.2, 0], [.2, 3.2], [1, 4.2], [2, 4.35], [3.5, 4.3], [5, 4.1], [6.5, 3.95]];

// ---- Kamerastände ------------------------------------------------------------
// x,y,z = Blickpunkt; az/el = Richtung der Kamera; d = Abstand; h = Bildhöhe in cm am Blickpunkt; fx/fy = Lage des Blickpunkts im Bild (0..1, fy von oben)
const A_QUER = [
  { p: 0, x: 0, y: 9.4, z: 0, az: -.16, el: .34, d: 15.5, h: 7.4, fx: .43, fy: .46 },
  { p: .16, x: 0, y: 9.4, z: 0, az: -.06, el: .40, d: 15.5, h: 7.1, fx: .43, fy: .47 },
  { p: .31, x: 0, y: 9.0, z: 0, az: .14, el: .66, d: 16, h: 7.6, fx: .46, fy: .48 },
  { p: .45, x: 0, y: 9.0, z: 0, az: .34, el: .74, d: 16, h: 7.4, fx: .47, fy: .48 }
];
const A_HOCH = [
  { p: 0, x: 0, y: 9.4, z: 0, az: -.16, el: .42, d: 24, h: 16.8, fx: .50, fy: .53 },
  { p: .16, x: 0, y: 9.4, z: 0, az: -.06, el: .48, d: 24, h: 16.4, fx: .50, fy: .54 },
  { p: .31, x: 0, y: 9.0, z: 0, az: .14, el: .72, d: 24, h: 16.2, fx: .50, fy: .57 },
  { p: .45, x: 0, y: 9.0, z: 0, az: .34, el: .80, d: 24, h: 15.8, fx: .50, fy: .57 }
];
const B_QUER = [
  { p: .45, x: 0, y: 5.6, z: 0, az: .02, el: .74, d: 27, h: 11.6, fx: .55, fy: .60 },
  { p: .56, x: 0, y: 5.6, z: 0, az: .05, el: .78, d: 26, h: 11.2, fx: .55, fy: .61 },
  { p: .72, x: 0, y: 5.8, z: 0, az: .10, el: .84, d: 25, h: 10.2, fx: .56, fy: .60 },
  { p: .84, x: 0, y: 5.8, z: 0, az: .14, el: .86, d: 25, h: 10.4, fx: .56, fy: .58 },
  { p: .95, x: 0, y: 5.6, z: 0, az: .20, el: .87, d: 26, h: 11.3, fx: .585, fy: .455 },
  { p: 1, x: 0, y: 5.6, z: 0, az: .20, el: .87, d: 26, h: 11.4, fx: .585, fy: .445 }
];
const B_HOCH = [
  { p: .45, x: 0, y: 5.6, z: 0, az: -.62, el: .82, d: 34, h: 23.2, fx: .47, fy: .46 },
  { p: .56, x: 0, y: 5.6, z: 0, az: -.62, el: .84, d: 34, h: 22.6, fx: .47, fy: .46 },
  { p: .72, x: 0, y: 5.8, z: 0, az: -.56, el: .90, d: 33, h: 21.4, fx: .47, fy: .43 },
  { p: .84, x: 0, y: 5.8, z: 0, az: -.42, el: .92, d: 33, h: 21.6, fx: .47, fy: .43 },
  { p: .95, x: 0, y: 5.6, z: 0, az: .14, el: .90, d: 34, h: 24.4, fx: .485, fy: .435 },
  { p: 1, x: 0, y: 5.6, z: 0, az: .16, el: .90, d: 34, h: 24.6, fx: .485, fy: .43 }
];

// ---- Gießen: Ausguss, Neigung, Menge -------------------------------------------------
// uber = Höhe der Lippe über dem Tassenrand, z = Auftreffpunkt, neig = Neigung in Grad, ml = Inhalt der Tasse
const GUSS = [
  { p: .45, uber: 9.0, z: -7.0, neig: 26, ml: 58, x: 0 },
  { p: .515, uber: 4.0, z: -1.1, neig: 47, ml: 58, x: 0 },
  { p: .53, uber: 3.2, z: -.5, neig: 54, ml: 58, x: 0 },
  { p: .58, uber: 2.9, z: .1, neig: 63, ml: 96, x: 0 },
  { p: .635, uber: 2.5, z: .0, neig: 72, ml: 150, x: 0 },
  { p: .665, uber: .42, z: -.75, neig: 80, ml: 168, x: 0 },
  { p: .72, uber: .26, z: -1.05, neig: 83, ml: 194, x: 0 },
  { p: .785, uber: .24, z: -1.30, neig: 86, ml: 216, x: 0 },
  { p: .80, uber: 1.1, z: -1.55, neig: 86, ml: 218, x: 0 },
  { p: .85, uber: 1.7, z: 3.6, neig: 86, ml: 222, x: 0 },
  { p: .865, uber: 2.6, z: 3.7, neig: 78, ml: 222, x: 0 },
  { p: .93, uber: 11, z: -8, neig: 40, ml: 222, x: 0 },
  { p: 1, uber: 16, z: -16, neig: 30, ml: 222, x: 0 }
];

function stand(liste, p) {
  let i = 0; while (i < liste.length - 2 && p > liste[i + 1].p) i++;
  const A = liste[Math.max(0, i - 1)], B = liste[i], C = liste[i + 1], D = liste[Math.min(liste.length - 1, i + 2)];
  const L = C.p - B.p, t = klemm((p - B.p) / L), t2 = t * t, t3 = t2 * t, o = {};
  for (const k in B) {
    if (k === 'p') continue;
    // Hermite ohne Überschwingen
    const s = (C[k] - B[k]) / L, sv = B === A ? s : (B[k] - A[k]) / (B.p - A.p), sn = D === C ? 0 : (D[k] - C[k]) / (D.p - C.p);
    const m = (a, b) => a * b <= 0 ? 0 : 2 * a * b / (a + b);
    o[k] = (2 * t3 - 3 * t2 + 1) * B[k] + (t3 - 2 * t2 + t) * L * (B === A ? s : m(sv, s)) + (-2 * t3 + 3 * t2) * C[k] + (t3 - t2) * L * m(s, sn);
  }
  return o;
}

// ---- Lichtumgebungen --------------------------------------------------------------
function kugel(fs) {
  const s = new Scene();
  s.add(new Mesh(new SphereGeometry(50, 48, 32), new ShaderMaterial({
    side: BackSide, depthWrite: false,
    vertexShader: 'varying vec3 vD; void main(){ vD=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `varying vec3 vD; float gl(float x,float m,float b){ return exp(-pow((x-m)/b,2.)); } float feld(float x,float a,float b,float w){ return smoothstep(a-w,a+w,x)*(1.-smoothstep(b-w,b+w,x)); }
      void main(){ vec3 d=normalize(vD); float az=atan(d.x,d.z), el=asin(clamp(d.y,-1.,1.)); vec3 c; ${fs} gl_FragColor=vec4(c,1.); }`
  })));
  return s;
}
// dunkler Tresen links, großes helles Fenster rechts, schmaler Lichtstreif links vorn
const raumA = () => kugel(`
  c=mix(vec3(.045,.036,.030),vec3(.10,.092,.086),smoothstep(-.2,1.1,el));
  c+=vec3(.16,.085,.050)*gl(az,-2.35,.55)*gl(el,-.10,.5);
  c+=vec3(1.05,1.0,.95)*feld(az,1.02,2.45,.30)*feld(el,-1.0,1.05,.28);
  c+=vec3(.50,.48,.455)*feld(az,.42,1.0,.22)*feld(el,-1.0,.9,.3);
  c+=vec3(.62,.585,.54)*feld(az,-1.02,-.66,.10)*feld(el,-1.1,.95,.25);
  c+=vec3(.42,.40,.385)*feld(az,2.5,3.6,.3)*feld(el,-.2,.8,.3);
  c+=vec3(1.0,.97,.93)*.75*smoothstep(1.0,1.4,el);
  c*=mix(vec3(.42,.38,.35),vec3(1.),smoothstep(-1.25,-.35,el));`);
// heller Steintisch am Fenster: weiches Licht von rechts hinten, linke Seite ruhig
const raumB = () => kugel(`
  vec3 boden=vec3(.40,.375,.355); vec3 wand=mix(vec3(.30,.285,.272),vec3(.60,.585,.57),smoothstep(-.9,.9,d.x-.35*d.z)); vec3 decke=vec3(.62,.61,.60);
  c=mix(boden,wand,smoothstep(-.16,.10,el)); c=mix(c,decke,smoothstep(.35,1.15,el));
  float fr=feld(az,1.45,2.75,.10)*feld(el,.18,1.02,.07); fr*=1.-.75*gl(az,2.06,.045); fr*=1.-.6*gl(el,.62,.035);
  c+=vec3(3.5,3.42,3.3)*fr;
  c*=1.-.62*gl(az,.10,.62)*smoothstep(-.05,.25,el); c*=1.-.45*gl(az,-1.9,.35)*smoothstep(-.05,.2,el);
  c+=vec3(.55,.54,.52)*feld(az,-1.15,-.72,.14)*feld(el,.15,.75,.15);`);

export async function startMilch(canvas, { handy = false, ruhig = false, voll = false } = {}) {
  const renderer = zeichner(canvas, false);
  const rausch = rauschBild(renderer), tR = { value: rausch.texture };
  const kamera = new PerspectiveCamera(26, 1, 4, 90);
  const pm = new PMREMGenerator(renderer), umg = [raumA, raumB].map((f) => {
    const s = f(), r = pm.fromScene(s, 0, .1, 100, { size: 256 }); s.traverse((o) => { if (o.isMesh) { o.geometry.dispose(); o.material.dispose(); } }); return r;
  });
  pm.dispose();
  const gKanne = kannenForm(handy), gGriff = kannenGriff(handy);
  const uZeit = { value: 0 };

  // ==== Szene A: Aufschäumen ====
  const szA = new Scene(); szA.environment = umg[0].texture; szA.environmentIntensity = .86;
  const uIVP = { value: new Matrix4() }, uKam = { value: new Vector3() };
  const wand = new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({
    depthTest: false, depthWrite: false, uniforms: { uIVP, uKam },
    vertexShader: 'varying vec2 vU; void main(){ vU=position.xy; gl_Position=vec4(position.xy,1.,1.); }',
    fragmentShader: `varying vec2 vU; uniform mat4 uIVP; uniform vec3 uKam;
      float feld(float x,float a,float b,float w){ return smoothstep(a-w,a+w,x)*(1.-smoothstep(b-w,b+w,x)); }
      void main(){ vec4 w=uIVP*vec4(vU,1.,1.); vec3 d=normalize(w.xyz/w.w-uKam); float az=atan(d.x,-d.z), el=asin(clamp(d.y,-1.,1.));
        vec3 c=vec3(.0065,.0062,.0060); c+=vec3(.020,.017,.015)*feld(az,-.02,.9,.25);
        c+=vec3(.030,.026,.022)*feld(az,-.33,-.27,.035)*smoothstep(-.75,-.2,el); c+=vec3(.030,.018,.012)*smoothstep(-.30,-.75,el);
        gl_FragColor=vec4(c,1.); }`
  }));
  wand.frustumCulled = false; wand.renderOrder = -10; szA.add(wand);
  const kA = new Group(); kA.rotation.order = 'YXZ'; const drehA = -2.20; // Ausguss hinten links, dort liegt die Lanze an
  const neigA = new Group(); neigA.rotation.set(.07, 0, -.11); neigA.add(kA); kA.rotation.y = drehA; szA.add(neigA);
  const SA = { uMilchY: { value: 6 }, uMilchW: { value: new Vector3(1.0, .965, .92) } };
  const mKA = stahl(tR, SA, 'a'); kA.add(new Mesh(gKanne, mKA));
  const lanze = new Mesh(lanzenForm(handy), stahl(tR, SA, 'l'));
  const richt = new Vector3(Math.sin(drehA) * .545, .83, Math.cos(drehA) * .30).normalize(), spitze = new Vector3(-.05, 5.15, .1);
  lanze.position.copy(spitze); lanze.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), richt); szA.add(lanze);
  const MA = { uInv: { value: new Matrix4() }, uZeit, uWirbel: { value: 0 }, uGlanz: { value: 0 }, uTrichter: { value: .3 }, uWelle: { value: 1 }, uLanze: { value: { x: 0, y: 0 } } };
  const scheibe = polar(handy ? 40 : 56, handy ? 80 : 120, 5.2);
  const milchA = new Mesh(scheibe, milchSpiegel(tR, MA, 'a')); szA.add(milchA);

  // ==== Szene B: Eingießen ====
  const szB = new Scene(); szB.environment = umg[1].texture; szB.environmentIntensity = .72;
  const uLicht = { value: new Vector3(.70, .80, -.16).normalize() }, uKo = { value: [new Vector3(0, 40, 0), new Vector3(0, 40, 0), new Vector3(0, 40, 0)] };
  const SCH = { uLicht, uKo, uKoR: { value: 4.0 }, uRandR: { value: 4.4 } };
  const sonne = new DirectionalLight(0xfff2e6, 2.3); sonne.position.copy(uLicht.value).multiplyScalar(30); szB.add(sonne, sonne.target);
  const { g: gTasse, pegel } = tassenForm(handy);
  const KE = { ...SCH, uPegel: { value: 4 }, uKorn: { value: .02 }, uWider: { value: new Vector3(.16, .10, .055) }, uGriffW: { value: 0 } };
  const tasse = new Group(); tasse.position.y = TASSE.sockel; szB.add(tasse);
  tasse.add(new Mesh(gTasse, keramik(tR, KE, 'tasse')));
  const henkel = new Mesh(tassenHenkel(handy), keramik(tR, KE, 'henkel')); tasse.add(henkel);
  const teller = new Mesh(untertassenForm(handy), keramik(tR, KE, 'teller')); teller.position.y = .07; szB.add(teller);
  const gTisch = new PlaneGeometry(160, 160); gTisch.rotateX(-Math.PI / 2);
  szB.add(new Mesh(gTisch, tisch(tR, SCH)));
  const KA = { ...SCH, uR: { value: 4 }, uMisch: { value: 0 }, uKreis: { value: 0 }, uKreisZ: { value: 0 }, uZug: { value: 0 }, uZugZ: { value: 0 }, uZeit, uFlussS: { value: 0 }, uSchlier: { value: 0 }, uTreff: { value: { x: 0, y: 0 } }, uTreffR: { value: 1 } };
  const gKaffee = new CircleGeometry(1, handy ? 96 : 144); gKaffee.rotateX(-Math.PI / 2);
  const kaffee = new Mesh(gKaffee, cappuccino(tR, KA)); szB.add(kaffee);
  const SB = { ...SCH, uMilchY: { value: 0 }, uMilchW: { value: new Vector3(1.0, .97, .93) }, uFilm: { value: 0 } };
  const kB = new Group(), mKB = stahl(tR, SB, 'b'); const griffB = new Mesh(gGriff, mKB); kB.add(new Mesh(gKanne, mKB), griffB); szB.add(kB);
  const MB = { ...SCH, uInv: { value: new Matrix4() }, uZeit, uWirbel: { value: 0 }, uGlanz: { value: 1 }, uTrichter: { value: 0 }, uWelle: { value: 0 }, uLanze: { value: { x: 0, y: 0 } } };
  const gFlach = new PlaneGeometry(26, 26); gFlach.rotateX(-Math.PI / 2);
  const milchB = new Mesh(gFlach, milchSpiegel(tR, MB, 'b')); szB.add(milchB);
  const strahl = strahlNetz(handy), mStrahl = new Mesh(strahl.g, strahlStoff(SCH)); mStrahl.frustumCulled = false; szB.add(mStrahl);
  [szA, szB].forEach((s) => s.traverse((o) => { if (o.isMesh) o.frustumCulled = false; }));

  const nach = nachbearbeitung(renderer, tR, handy), D = nach.D;
  let p = 0, dichte = 1, fertig = false, letzte = 0, hoch = false;

  function groesse() {
    const b = Math.max(2, canvas.clientWidth || canvas.width), h = Math.max(2, canvas.clientHeight || canvas.height);
    const pr = Math.min(window.devicePixelRatio || 1, 1.75, voll ? 9 : Math.sqrt((handy ? 1.1e6 : 1.8e6) / (b * h))) * dichte;
    renderer.setPixelRatio(pr); renderer.setSize(b, h, false);
    nach.groesse(Math.floor(b * pr), Math.floor(h * pr));
    kamera.aspect = b / h; hoch = kamera.aspect < .85; fertig = false; griffB.visible = !hoch; // hochkant läge der leere Griff am Bildrand
    // Hochformat: Henkel weiter nach vorn, damit die Tasse groß bleiben kann
    const w = hoch ? -.78 : -.30; henkel.rotation.y = w; KE.uGriffW.value = w;
  }

  const ziel = new Vector3(), VP = new Matrix4();
  function stelleKamera(A) {
    const s = stand(A ? (hoch ? A_HOCH : A_QUER) : (hoch ? B_HOCH : B_QUER), p), a = kamera.aspect;
    if (!hoch && a < 1.5) { const k = misch(1.55, 1, klemm((a - .85) / .65)); s.h *= k; s.fx = misch(.5, s.fx, klemm((a - .85) / .65)); }
    if (hoch) { const min = A ? 7.7 : 10.9, br = s.h * a; if (br < min) s.h *= min / br; else if (br > min * 1.35) s.h *= min * 1.35 / br; }
    ziel.set(s.x, s.y, s.z);
    kamera.position.set(s.x + Math.sin(s.az) * Math.cos(s.el) * s.d, s.y + Math.sin(s.el) * s.d, s.z + Math.cos(s.az) * Math.cos(s.el) * s.d);
    kamera.lookAt(ziel);
    const o = s.h / 2 / s.d * kamera.near, r = o * a, vx = (1 - 2 * s.fx) * r, vy = (2 * s.fy - 1) * o;
    kamera.projectionMatrix.makePerspective(vx - r, vx + r, vy + o, vy - o, kamera.near, kamera.far);
    kamera.projectionMatrixInverse.copy(kamera.projectionMatrix).invert();
    kamera.updateMatrixWorld();
    VP.multiplyMatrices(kamera.projectionMatrix, kamera.matrixWorldInverse);
    uIVP.value.copy(VP).invert(); uKam.value.copy(kamera.position);
    nach.uFok.value = s.d - (A ? 1.0 : 1.7); nach.uBlende.value = (A ? misch(.13, .08, weich(.2, .32, p)) : .070) * (hoch ? .62 : 1);
    KE.uKorn.value = s.h / nach.uF.value.y * .9;
    return s;
  }
  const hv = new Vector3(), hq = new Quaternion();
  const schirm = (v) => { hv.copy(v).applyMatrix4(VP); return [(hv.x * .5 + .5) * kamera.aspect, hv.y * .5 + .5]; };

  function stelleA(zeit) {
    const s = stelleKamera(true), t = klemm((p - .10) / .30);
    const y = misch(6.0, 8.0, weich(-.1, 1.05, t));
    neigA.updateMatrixWorld(true); MA.uInv.value.copy(kA.matrixWorld).invert();
    hv.set(0, y, 0).applyMatrix4(kA.matrixWorld); milchA.position.set(0, hv.y, 0);
    SA.uMilchY.value = y;
    const k = (hv.y - spitze.y) / richt.y; MA.uLanze.value.x = spitze.x + richt.x * k; MA.uLanze.value.y = spitze.z + richt.z * k;
    const an = weich(.02, .16, p);
    MA.uGlanz.value = weich(.10, .92, t); MA.uTrichter.value = misch(.25, .85, weich(0, .7, t)); MA.uWelle.value = misch(1, .55, t) * an;
    // Drehung: Zeit für das Leben, Scroll für den Zug
    MA.uWirbel.value = zeit * (ruhig ? .5 : 4.2) + p * 26;
    // Dampf
    const q = schirm(hv.set(.2, milchA.position.y + 1.4, 0)), m0 = schirm(new Vector3(0, 0, 0).addScaledVector(new Vector3(Math.cos(s.az), 0, -Math.sin(s.az)), 7.2)), m1 = schirm(new Vector3());
    D.uQuelle.value.set(q[0], q[1], s.d - .4); D.uMass.value = Math.hypot(m0[0] - m1[0], m0[1] - m1[1]);
    D.uFahne.value = misch(1, .86, weich(.2, .34, p)); D.uFrei.value = weich(.17, .30, p); D.uHauch.value = 0; D.uFluss.value = p * 5; D.uFein.value = hoch ? .60 : .92;
    D.uDecke.value = Math.max(1 - weich(-.02, .105, p) - (p > .1049 ? 1 : 0), Math.pow(weich(.385, .447, p), .9));
    if (p < .002 || Math.abs(p - WECHSEL) < .003) D.uDecke.value = 1;
  }

  const kv = [[0, 8.2, 0], [0, 5.4, 0], [0, 2.6, 0]].map((a) => new Vector3(...a));
  function stelleB(zeit) {
    const s = stelleKamera(false), g = stand(GUSS, p), P = pegel(g.ml), yS = TASSE.sockel + P.y;
    kaffee.position.y = yS; kaffee.scale.set(P.r + .03, 1, P.r + .03); KE.uPegel.value = P.y; KA.uR.value = P.r;
    // Kännchen: Lippe über der Auftreffstelle, um die Wurfweite zurückversetzt
    const an = klemm((p - .520) / .016), ab = klemm((p - .853) / .014);
    const strom = an > 0 && ab < 1 ? 1 : 0, tief = weich(.655, .675, p) * (1 - weich(.785, .80, p));
    const v0 = misch(24, 17, tief), dick = misch(misch(.46, .74, tief), .42, weich(.785, .80, p));
    const yL = TASSE.rand + g.uber, h = yL - yS, wurf = strahl.weite(h, v0), zL = g.z - wurf;
    const n = g.neig * Math.PI / 180, c = Math.cos(n), si = Math.sin(n);
    kB.rotation.x = n; kB.position.set(g.x, yL - (LIPPE.y * c - LIPPE.z * si), zL - (LIPPE.y * si + LIPPE.z * c));
    kB.visible = p < .985; kB.updateMatrixWorld(true);
    MB.uInv.value.copy(kB.matrixWorld).invert();
    // Milch steht bis an die Lippe, sonst sinkt sie zurück
    const gefuellt = Math.min(weich(.505, .522, p), 1 - weich(.852, .875, p));
    let tief0 = 99; for (const [y0, z0] of BAUCH) tief0 = Math.min(tief0, kB.position.y + y0 * c - z0 * si);
    const yM = p < .7 ? yL - .02 - (1 - gefuellt) * 1.1 : misch(yL - .02, tief0 + 1.15, 1 - gefuellt); milchB.position.set(g.x, yM, zL - 6); milchB.visible = kB.visible; SB.uMilchY.value = yM;
    kv.forEach((v, i) => uKo.value[i].copy(v).applyMatrix4(kB.matrixWorld)); if (!kB.visible) uKo.value.forEach((v) => v.set(0, 60, -60));
    mStrahl.visible = strom > 0; SB.uFilm.value = weich(.64, .665, p);
    if (strom) strahl.stelle({ lippe: hv.set(g.x, yL + dick * .10, zL).clone(), h: h + dick * .10, v0, dick, von: ab, bis: an });
    const trifft = weich(.8, 1, an) * (1 - weich(.7, 1, ab));
    KA.uTreff.value.x = g.x; KA.uTreff.value.y = g.z; KA.uFlussS.value = trifft; KA.uTreffR.value = misch(1, .36, weich(.825, .85, p)); // zum Schluss reicht ein dünner Faden
    KA.uMisch.value = weich(.535, .64, p); KA.uSchlier.value = weich(.55, .66, p);
    // Kreis wächst mit der Menge, die tief gegossen wird
    const w = klemm((p - .664) / .121); KA.uKreis.value = w > 0 ? .30 + 2.42 * Math.pow(w, .62) : 0; if (w <= 0) KA.uKreis.value = 0;
    KA.uKreisZ.value = misch(-.70, .02, weich(0, 1, w));
    KA.uZug.value = weich(.790, .800, p); KA.uZugZ.value = p > .85 ? 3.6 : g.z;
    const q = schirm(hv.set(0, yS, 0)), m0 = schirm(new Vector3(Math.cos(s.az) * 9, yS, -Math.sin(s.az) * 9));
    D.uQuelle.value.set(q[0], q[1], s.d + 3); D.uMass.value = Math.hypot(m0[0] - q[0], m0[1] - q[1]);
    D.uFahne.value = 0; D.uFrei.value = 0; D.uFluss.value = p * 5; D.uHauch.value = .30 * weich(.88, 1, p);
    D.uDecke.value = Math.abs(p - WECHSEL) < .003 ? 1 : Math.pow(1 - weich(.453, .512, p), .9);
  }

  function zeichne(zeit) {
    letzte = zeit;
    const still = p < .002; // reine Fläche: einmal zeichnen genügt
    if (still && fertig) return;
    uZeit.value = zeit; D.uZeit.value = ruhig ? zeit * .35 : zeit;
    const A = p < WECHSEL; if (A) stelleA(zeit); else stelleB(zeit);
    if (D.uDecke.value < .9995) { renderer.setRenderTarget(nach.zA); renderer.render(A ? szA : szB, kamera); }
    nach.zeichne();
    fertig = still;
  }

  groesse();
  p = .3; stelleA(0); renderer.setRenderTarget(nach.zA); await renderer.compileAsync(szA, kamera);
  p = .7; stelleB(0); renderer.setRenderTarget(nach.zA); await renderer.compileAsync(szB, kamera);
  // beide Szenen einmal zeichnen, damit der Wechsel später nicht ruckelt
  p = .7; zeichne(0); p = .3; zeichne(0); p = 0; fertig = false; zeichne(0);
  const t = takt(canvas, zeichne, (s) => { dichte = s; groesse(); });

  return {
    setze(x) { const neu = klemm(+x || 0); if (neu !== p) { p = neu; fertig = false; } },
    groesse() { groesse(); if (!t.laeuft()) zeichne(letzte); },
    pause(b) { t.pause(b); },
    weg() {
      t.weg();
      [szA, szB].forEach((s) => s.traverse((o) => { if (o.isMesh) { o.geometry.dispose(); o.material.dispose(); } }));
      umg.forEach((u) => u.dispose()); rausch.dispose(); nach.weg(); renderer.dispose();
    },
    // nur für Aufnahmen, Messungen und die Kollisionsprüfung
    _bild(x, zeit = 3.3) { p = klemm(x); fertig = false; zeichne(zeit); },
    _teile: { kB, gKanne, kaffee, stand: (x) => stand(GUSS, x), mStrahl },
    _renderer: renderer
  };
}

// Polares Netz für den Wirbel, innen dichter
function polar(R, S, r) {
  const pos = [], idx = [], nor = [];
  for (let i = 0; i <= R; i++) for (let j = 0; j <= S; j++) { const q = r * Math.pow(i / R, 1.15), w = j / S * Math.PI * 2; pos.push(Math.sin(w) * q, 0, Math.cos(w) * q); nor.push(0, 1, 0); }
  for (let i = 0; i < R; i++) for (let j = 0; j < S; j++) { const a = i * (S + 1) + j, b = a + S + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3)); g.setAttribute('normal', new BufferAttribute(new Float32Array(nor), 3)); g.setIndex(idx);
  return g;
}

// Rush Hour 3D: Szene, Licht, Kamera, Schildchen und die Schnittstelle window.RH3D
import { Color, ConeGeometry, DirectionalLight, Fog, HemisphereLight, Mesh, MeshBasicMaterial, PCFShadowMap, PerspectiveCamera, PlaneGeometry, PMREMGenerator, PointLight, Raycaster, Scene, SphereGeometry, BackSide, ShaderMaterial, Vector2, Vector3, WebGLRenderer, Group, Matrix4 } from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { bilder, faerben, holStoff, klemme, weich, mix, puls, Sammler, CylinderGeometry } from './werk.js';
import { club, clubStoffe, BODEN, HALLE } from './haus.js';
import { umfeld, zug, spur } from './umfeld.js';
import { innen, kegelStoff, RAEUME } from './innen.js';
import { Leute } from './figuren.js';
import { Verkehr, fahrzeugStoffe, absperrung, HAUPT } from './verkehr.js';
import { Nachbild } from './nachbild.js';

const G = Math.PI / 180, OBEN = 6.4;
// Abgehobenes Dach: nach oben und vom Betrachter weg, damit die Räume frei liegen
const HUB = [-Math.cos(38 * G) * 22, 38, -Math.sin(38 * G) * 22];
// Winkel: 0 = Blick von Osten auf die Front, positiv = von Süden her. kam = [Winkel, Höhe, Abstand, Ziel]
// auf = Dach angehoben, him = Himmelsstrahler, party = Licht in den Areas, sw/sh = Sonnenstand (Richtung, Höhe)
const TAG = { nacht: 0, auf: 0, bg: '#e3e5e6', sonne: '#fff1dc', sk: 2.75, umg: 0.4, himmel: ['#cfe0f7', '#d8d2c8', 0.72], bunt: 0.8, ao: 0.95, bloom: 0.12, schwelle: 1.0, bel: 0.98, ton: '#4c5a74', dunst: [84, 146], tief: 34, unsch: 9, dach: 0, schein: 0, kegel: 0, him: 0, party: 0, lampe: 0, sw: -24, sh: 44, vx: 0, vy: 0, kam: [33, 34, 198, [15, 2, 7]], hoch: [36, 42, 268, [16, 0, 6]] };
const NACHT = { nacht: 1, auf: 0, bg: '#0b0d14', sonne: '#9db0ea', sk: 1.15, umg: 0.62, himmel: ['#5a6a9c', '#4a3a30', 1.25], bunt: 1, ao: 0.8, bloom: 0.5, schwelle: 0.9, bel: 1.22, ton: '#10131f', dunst: [92, 158], tief: 30, unsch: 9, dach: 1, schein: 0.2, kegel: 0, him: 0.42, party: 0, lampe: 1, sw: 31, sh: 31.5, vx: 0, vy: 0, kam: [22, 24, 150, [27, 3, 6]], hoch: [28, 35, 226, [22, 2, 8]] };
const DACH = { auf: 1, dunst: [96, 160], tief: 70, unsch: 7, vx: -0.165, vy: -0.06, kam: [38, 42, 300, [2, 14, 4]], hoch: [42, 50, 292, [4, 6, 5]] };
const LOOKS = { tag: TAG, nacht: NACHT, tagOffen: { ...TAG, ...DACH, vx: -0.2 }, nachtOffen: { ...NACHT, ...DACH, him: 0, schein: 0, kegel: 0.26, party: 1, bloom: 0.42 } };
const zahl = ['nacht', 'auf', 'sk', 'umg', 'bunt', 'ao', 'bloom', 'schwelle', 'bel', 'tief', 'unsch', 'dach', 'schein', 'kegel', 'him', 'party', 'lampe', 'sw', 'sh', 'vx', 'vy'], ton = ['bg', 'sonne', 'ton'];

export async function start(leinwand, { schilder, nacht = false, offen = false, nachtstart = null, ruhig = false, halt = false, vorlauf = 0, dichte: dichteWunsch, stufe } = {}) {
  const B = await bilder(); if (document.fonts) await Promise.all([document.fonts.load('800 40px Archivo'), document.fonts.ready]);
  const klein = Math.min(innerWidth, innerHeight) < 620, hoch = () => leinwand.clientWidth < leinwand.clientHeight;
  // Handy und Tablet bekommen die leichte Stufe: weniger Bildpunkte, kleinere Schatten, keine teure Nachbearbeitung
  const leicht = stufe ? stufe === 'leicht' : klein || matchMedia('(pointer: coarse)').matches;
  // Selbst nach WebGL fragen: Ist die Grafikkarte belegt, kommt ein schon verlorener Kontext zurück, daran stürzt Three.js ab
  const kontext = leinwand.getContext('webgl2', { alpha: false, depth: false, stencil: false, antialias: false, powerPreference: 'high-performance' });
  if (!kontext || kontext.isContextLost() || !kontext.getShaderPrecisionFormat(kontext.VERTEX_SHADER, kontext.HIGH_FLOAT)) throw new Error('kein WebGL');
  const gl = new WebGLRenderer({ canvas: leinwand, context: kontext, antialias: false, stencil: false });
  gl.shadowMap.enabled = true; gl.shadowMap.type = PCFShadowMap; gl.info.autoReset = true;
  let dichte = dichteWunsch || Math.min(devicePixelRatio || 1, leicht ? 1.25 : 1.6, Math.sqrt(3e6 / (innerWidth * innerHeight)));
  const szene = new Scene(), kamera = new PerspectiveCamera(26, 1, 12, 620); szene.background = new Color(); szene.fog = new Fog('#fff', 90, 150);
  const uhr = { zeit: { value: 0 }, takt: { value: 0 } }, uNacht = { value: 0 };

  /* Umgebungslicht: gezeichneter Himmel mit weichen Lichtflächen, einmal Abendlicht, einmal Nacht */
  let pm = new PMREMGenerator(gl);
  const himmelbild = (oben, mitte, unten, lichter) => { const s = new Scene(); s.add(new Mesh(new SphereGeometry(50, 32, 24), new ShaderMaterial({ side: BackSide, uniforms: { a: { value: new Color(oben) }, b: { value: new Color(mitte) }, c: { value: new Color(unten) } }, vertexShader: 'varying vec3 v; void main(){ v=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'uniform vec3 a,b,c; varying vec3 v; void main(){ float y=normalize(v).y; vec3 f=y>0.?mix(b,a,pow(y,.55)):mix(b,c,pow(-y,.4)); gl_FragColor=vec4(f,1.); }' })));
    for (const [x, y, z, b, h, f, k] of lichter) { const m = new Mesh(new PlaneGeometry(b, h), new MeshBasicMaterial({ color: new Color(f).multiplyScalar(k), side: 2 })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); } return pm.fromScene(s, 0.03).texture; };
  let envTag, envNacht; const himmel = () => { envTag = himmelbild('#cdd4e8', '#f6f2ee', '#cfc9c0', [[30, 16, -18, 22, 12, '#fff0e0', 6], [-10, 34, 10, 24, 24, '#f0f3ff', 2.2], [12, 14, 36, 26, 9, '#e8ecff', 2.4]]);
    envNacht = himmelbild('#1a2446', '#3a3b52', '#1a1512', [[30, 10, -14, 16, 4, '#8fb0ff', 4], [18, 5, 34, 14, 3, '#ffc78a', 3.4], [0, 38, 0, 26, 26, '#5f78c8', 0.9]]); }; himmel();
  const hemi = new HemisphereLight('#fff', '#888', 0.5), sonne = new DirectionalLight('#fff', 3); szene.add(hemi, sonne, sonne.target);
  sonne.castShadow = true; sonne.shadow.mapSize.setScalar(leicht ? 1024 : 4096); sonne.shadow.bias = -0.0004; sonne.shadow.normalBias = 0.09; sonne.shadow.radius = leicht ? 1.6 : 3.2;
  { const c = sonne.shadow.camera, r = 108; c.left = -r; c.right = r; c.bottom = -r * 0.86; c.top = r * 0.86; c.near = 10; c.far = 420; sonne.target.position.set(6, 0, 0); }

  clubStoffe(B); fahrzeugStoffe(B);
  const C = club(); szene.add(C.fest, C.deckel);
  const U = umfeld(B, uNacht); szene.add(U.gruppe); const gurte = absperrung(U.gruppe);
  const Z = zug(); szene.add(Z.gruppe);
  const I = innen(uhr, leicht); I.gruppe.visible = false; szene.add(I.gruppe);
  const leute = new Leute(210, uhr, { grob: leicht }); szene.add(leute.netz);
  const V = new Verkehr(szene, leute, U.kreis);

  // Punktlichter für die Nacht: Eingang, Front, Terrasse
  const lampen = [[37.4, 6.9, 26, '#ffd3a0', 76, 22], [43.5, 8.2, 9, '#d9e0ff', 105, 26], [43.5, 8.2, -6, '#d9e0ff', 95, 26], [40.5, 6.2, 34, '#ffc58c', 60, 20], [44, 9, -16, '#ffd2a4', 84, 30], [27, 13, 24, '#9db2ff', 70, 26]].slice(0, leicht ? 4 : 6).map(([x, y, z, f, k, d]) => { const l = new PointLight(f, 0, d, 1.7); l.position.set(x, y, z); l.k = k; szene.add(l); return l; });
  // Feine Lote von den Hallenecken zum abgehobenen Dach
  const lot = new CylinderGeometry(1, 1, 1, 6).translate(0, 0.5, 0), lotNetze = [[29.9, -18.2], [35.1, 13.4], [30.3, 18], [-29, 18], [-34.8, 13.9], [-35.1, -13.7]].map(([x, z]) => { const m = new Mesh(lot, holStoff('blauHell')); m.position.set(x, 4.6, z); m.visible = false; m.frustumCulled = false; szene.add(m); return m; }), auf = new Vector3(0, 1, 0), ri = new Vector3();
  const lote = (a) => { ri.set(HUB[0], HUB[1], HUB[2]).multiplyScalar(a); const l = ri.length(); for (const m of lotNetze) { m.visible = a > 0.02; if (m.visible) { m.scale.set(0.075, l, 0.075); m.quaternion.setFromUnitVectors(auf, ri.clone().divideScalar(l)); } } };
  // Zwei Himmelsstrahler auf den Dächern: Sockel, Bügel, drehbarer Kopf, daraus der Lichtkegel
  const strahlen = [[18.4, 5.9, 21.6, 0.0], [33.6, 4.2, -31.4, 2.4]].map(([x, y, z, v]) => { const m = kegelStoff('#ffe9d2', uhr.takt), k = new Mesh(new CylinderGeometry(0.62, 5.2, 62, 40, 1, true).rotateX(Math.PI).translate(0, 31.75, 0), m); k.position.set(x, y + 1.45, z); const F = new Sammler(), H = new Sammler(), kopf = new Group(); F.kasten('schwarz', 1.7, 0.3, 1.7, x, y, z, 0, 0.05); for (const s of [-1, 1]) F.kasten('stahl', 0.16, 1.45, 0.4, x + s * 0.92, y + 0.25, z, 0, 0.04); H.zyl('schwarz', 0.6, 1.5, 0, -0.8, 0, 24, 0.78); H.zyl('stahl', 0.82, 0.14, 0, 0.62, 0, 24); H.zyl('laterne', 0.66, 0.04, 0, 0.75, 0, 24); F.netze(szene); H.netze(kopf); kopf.position.copy(k.position); szene.add(kopf); k.kopf = kopf; k.renderOrder = 6; k.frustumCulled = false; szene.add(k); return { k, m, v }; });

  /* Kamera: ziehen und zoomen in Grenzen */
  const st = new OrbitControls(kamera, leinwand); st.enableDamping = true; st.dampingFactor = 0.07; st.enablePan = false; st.minDistance = 52; st.maxDistance = 380; st.minPolarAngle = 22 * G; st.maxPolarAngle = 74 * G; st.minAzimuthAngle = 12 * G; st.maxAzimuthAngle = 118 * G; st.rotateSpeed = 0.5; st.zoomSpeed = 0.7;
  const kamAus = ([w, h, d, z]) => ({ w: (90 - w) * G, h: h * G, d, z: new Vector3(...z) });
  // Auf kleineren Laptops geht die offene Ansicht etwas zurück, damit Treppe und Tafeln über der Zahlenleiste bleiben
  const blick = (n) => { const k = kamAus(LOOKS[n][hoch() ? 'hoch' : 'kam']); if (n.endsWith('Offen') && !hoch() && leinwand.clientHeight > 500) k.d *= 1 + 0.2 * klemme((1440 - leinwand.clientWidth) / 160, 0, 1); return k; };
  const setzKam = (k) => { st.target.copy(k.z); kamera.position.set(k.z.x + Math.sin(k.w) * Math.cos(k.h) * k.d, k.z.y + Math.sin(k.h) * k.d, k.z.z + Math.cos(k.w) * Math.cos(k.h) * k.d); };
  const jetztKam = () => { const v = kamera.position.clone().sub(st.target), d = v.length(); return { w: Math.atan2(v.x, v.z), h: Math.asin(v.y / d), d, z: st.target.clone() }; };
  let flug = null; const fliege = (ziel, dauer = 1.8) => { if (ruhig || halt) { setzKam(ziel); return; } flug = { a: jetztKam(), b: ziel, t: 0, dauer }; };
  leinwand.addEventListener('pointerdown', () => { flug = null; });

  /* Looks überblenden */
  const auspacken = (l) => { const o = {}; for (const k of zahl) o[k] = l[k]; for (const k of ton) o[k] = new Color(l[k]); o.h1 = new Color(l.himmel[0]); o.h2 = new Color(l.himmel[1]); o.hk = l.himmel[2]; o.d0 = l.dunst[0]; o.d1 = l.dunst[1]; return o; };
  const heisst = (n, o) => (n ? 'nacht' : 'tag') + (o ? 'Offen' : ''); let zustand = { nacht, offen }, name = heisst(nacht, offen), L = auspacken(LOOKS[name]), wechsel = null; const glutrot = new Color('#ff8a4a'), daemmer = new Color('#8d7f95');
  function anwenden() {
    faerben(L.nacht); uNacht.value = L.nacht; const dw = Math.sin(L.nacht * Math.PI) * 0.6; szene.background.copy(L.bg).lerp(daemmer, dw * 0.6); szene.fog.color.copy(szene.background);
    { const w = L.sw * G, h = (L.sh - 17 * Math.sin(L.nacht * Math.PI)) * G; sonne.position.set(6 + Math.cos(w) * Math.cos(h) * 200, Math.sin(h) * 200, -Math.sin(w) * Math.cos(h) * 200); }
    const licht = L.nacht > 0.5 ? 'nacht' : 'tag'; if (document.documentElement.dataset.licht !== licht) document.documentElement.dataset.licht = licht; gurte.position.y = -1.1 * (1 - weich(L.nacht * 2 - 0.4)); gurte.visible = L.nacht > 0.2;
    for (const f of C.fluegel) f.rotation.y = f.userData.ri * mix(90, 7, weich(L.nacht * 1.6 - 0.3)) * G; szene.fog.near = L.d0; szene.fog.far = L.d1;
    const nachts = L.nacht > 0.5; szene.environment = nachts ? envNacht : envTag; szene.environmentIntensity = L.umg * (0.35 + 0.65 * Math.abs(L.nacht - 0.5) * 2);
    hemi.color.copy(L.h1); hemi.groundColor.copy(L.h2); hemi.intensity = L.hk; sonne.color.copy(L.sonne).lerp(glutrot, dw); sonne.intensity = L.sk; bild.mMisch.uniforms.uTon.value.copy(L.ton); leute.uBunt.value = L.bunt; I.leute.uBunt.value = 1; I.leute.uLicht.value = L.party * 0.8; I.leute.netz.visible = L.party > 0.02;
    U.lichtkreise.opacity = L.nacht * 0.36; V.licht.opacity = Math.max(0, L.nacht - 0.35) * 0.92; for (const l of lampen) l.intensity = l.k * L.lampe;
    const a = weich(L.auf); I.gruppe.visible = a > 0.02; C.deckel.position.set(HUB[0] * a, HUB[1] * a, HUB[2] * a); lote(a); rahmen();
  }
  const bild = new Nachbild(gl, klein, halt, leicht);
  function look_(n, sofort = false, dauer = 1.5) { name = n; const ziel = auspacken(LOOKS[n]); if (sofort || ruhig) { L = ziel; wechsel = null; anwenden(); } else wechsel = { a: { ...L, ...Object.fromEntries(['bg', 'sonne', 'ton', 'h1', 'h2'].map((k) => [k, L[k].clone()])) }, b: ziel, t: 0, dauer }; document.documentElement.toggleAttribute('data-dach-auf', n.endsWith('Offen')); const z = blick(n); sofort ? setzKam(z) : fliege(z, dauer); }

  /* Schildchen */
  const kisten = [], p3 = new Vector3(); let anker = 0;
  const nahe = () => V.taxis.filter((t) => t.lage !== 'weg' && Math.abs(t.z) < 62);
  // Umriss eines Busses auf dem Schirm, damit das Taxi-Schild nie wie dessen Beschriftung wirkt
  const umriss = (w, b, h) => { const l = w.g.userData.laenge / 2 + 0.4, r = [1e9, 1e9, -1e9, -1e9]; for (const x of [-1.5, 1.5]) for (const y of [0, 3.4]) for (const z of [-l, l]) { p3.set(w.x + x + spur(w.z), y, w.z + z).project(kamera); const u = (p3.x * 0.5 + 0.5) * b, v = (-p3.y * 0.5 + 0.5) * h; r[0] = Math.min(r[0], u); r[1] = Math.min(r[1], v); r[2] = Math.max(r[2], u); r[3] = Math.max(r[3], v); } return r; };
  const TAFELN = [
    { id: 'club', titel: 'Rush Hour', ort: () => [2, 17.6, 0], rang: 1, wann: () => !zustand.offen, art: 'haupt', zusatz: () => 'Im Spähenfelde 51' },
    { id: 'einlass', titel: 'Einlass', ort: () => [31.5, 8, 26.6], rang: 2, wann: () => V.an, zusatz: (s) => (s.rein ? Math.round(s.quote * 100) + ' % kommen rein' : 'gerade geöffnet') },
    { id: 'schlange', titel: 'Schlange', ort: () => { const s = HAUPT.lang - Math.max(1, V.stats.wartend * 0.55) * 0.76; anker = halt ? s : mix(anker || s, s, 0.04); const [x, z] = HAUPT.ort(anker); return [x, BODEN + 0.9, z]; }, rang: 3, unten: 13, wann: () => V.an && V.stats.wartend > 0, zusatz: (s) => s.wartend + ' warten' },
    { id: 'bus', titel: 'Partybus', ort: () => { const w = V.bus, da = w.lage === 'halt' || (w.lage !== 'weg' && Math.abs(w.z) < 60), b = da ? w : V.bus2; return da || Math.abs(b.z) < 60 ? [b.x, 3.4, b.z] : null; }, rang: 4, darunter: 2.5, rechts: () => zustand.offen, wann: () => V.an, zusatz: () => (V.bus.lage === 'halt' ? 'Gäste steigen aus' : 'unterwegs') },
    { id: 'taxis', titel: 'Taxis', name: () => (nahe().length === 1 ? 'Taxi' : 'Taxis'), ort: () => { const w = nahe().sort((a, b) => (b.lage === 'halt') - (a.lage === 'halt') || b.z - a.z)[0]; return w ? [w.x, 0.7, w.z] : null; }, rang: 5, unten: 2.4, wann: () => V.an, zusatz: () => { const n = V.taxis.filter((t) => t.lage === 'halt').length; return !n ? 'unterwegs' : nahe().length === 1 ? 'hält' : n + (n === 1 ? ' hält' : ' halten'); } },
    ...[54813240, 53588246, 'buero'].map((d, i) => ({ id: 'partner' + (i + 1), titel: 'Partner folgt', ort: () => { const [x, y, z] = U.daecher[d]; return [x, y, z]; }, rang: 7 + i, art: 'leer', mitte: true })),
    ...RAEUME.map((r, i) => ({ id: r.id, titel: r.name, ort: () => [(r.x[0] + r.x[1]) / 2, r.y + (r.oben ? 2.8 : 5.4), r.oben ? r.z[0] + 1 : (r.z[0] + r.z[1]) / 2 + 1], rang: 2.1 + i * 0.1, wann: () => zustand.offen, art: 'raum', farbe: r.f, zusatz: () => (r.name.endsWith('OG') ? '' : r.oben ? 'OG' : 'UG') })),
  ];
  if (schilder) for (const t of TAFELN) { const e = document.createElement('button'); e.type = 'button'; e.className = 'schild ' + (t.art || ''); e.dataset.id = t.id; if (t.farbe) e.style.setProperty('--raum', t.farbe); e.innerHTML = '<i></i><b></b><span></span>'; e.querySelector('b').textContent = t.titel; e.addEventListener('click', () => { melde('klick', t.id); api.fokus(t.id); }); schilder.append(e); t.e = e; t.s = e.querySelector('span'); t.da = 0; }
  let sperrig = [], schildTakt = 0;
  function schilderSetzen(dt, hart) {
    if (!schilder) return; const b = leinwand.clientWidth, h = leinwand.clientHeight, s = V.stats; kisten.length = 0; schildTakt -= dt;
    if (schildTakt <= 0) { schildTakt = 0.4; const r0 = leinwand.getBoundingClientRect(); sperrig = [...document.querySelectorAll('[data-sperre]')].filter((e) => e.getClientRects().length).map((e) => { const r = e.getBoundingClientRect(); return [r.left - r0.left - 6, r.top - r0.top - 6, r.right - r0.left + 6, r.bottom - r0.top + 6]; }); for (const t of TAFELN) { const z = t.zusatz ? t.zusatz(s) : ''; if (t.s.textContent !== z) { t.s.textContent = z; t.b = 0; } const nm = t.name ? t.name() : t.titel; if (t.nm !== nm) { t.nm = nm; t.e.querySelector('b').textContent = nm; t.b = 0; } } melde('stand', s); }
    const leuteKisten = !V.an ? [] : V.aufDemGehweg().map((p) => { p3.set(p.x, p.y + 0.9, p.z).project(kamera); const u = (p3.x * 0.5 + 0.5) * b, v = (-p3.y * 0.5 + 0.5) * h, g = 10 + h / 160; return [u - g * 0.5, v - g, u + g * 0.5, v + g]; });
    for (const t of [...TAFELN].sort((a, c) => a.rang - c.rang)) {
      let an = !t.wann || t.wann(); if (wechsel && t.wann) an = an && wechsel.t > 0.7; const o = an && t.ort(); let x = 0, y = 0; if (o) { p3.set(...o); if (o[0] > 40) p3.x += spur(o[2]); p3.project(kamera); x = (p3.x * 0.5 + 0.5) * b; y = (-p3.y * 0.5 + 0.5) * h; if (p3.z > 1) an = false; } else an = false;
      if (!t.b) { t.b = t.e.offsetWidth; t.h = t.e.offsetHeight; } const w = t.b / 2 + 4, hh = t.h, x0 = x, meter = h / (2 * Math.tan(13 * G) * kamera.position.distanceTo(st.target)); let yy = y - 14, unter = false;
      // Kisten und Fäden der schon gesetzten Schildchen, dazu Busse und Leute auf dem Gehweg, die frei bleiben
      const fest = !an ? kisten : t.id === 'taxis' ? [...kisten, ...leuteKisten, ...[V.bus, V.bus2].filter((a) => a.lage !== 'weg' && Math.abs(a.z) < 90).map((a) => umriss(a, b, h))] : t.id === 'bus' ? [...kisten, ...leuteKisten] : kisten;
      const frei = (l, o, r, u, liste) => !liste.some((k) => l < k[2] && r > k[0] && o < k[3] && u > k[1]);
      // Von der Wunschstelle aus die nächste freie: seitlich so weit, dass der Faden noch unter dem Schild ansetzt
      const setze = (tief) => {
        const grund = t.mitte ? y + hh / 2 : tief ? y + Math.max(16, (t.unten || t.darunter) * meter) + hh : y - 14, weit = Math.max(0, w - 14), wunsch = tief && t.rechts?.() ? weit : 0, ab = tief ? 1 : -1; let best = null;
        for (let i = 0; i <= (t.mitte ? 0 : 7); i++) for (let j = -6; j <= 6; j++) {
          if (t.mitte && j) continue; const dx = weit * j / 6, u = grund + ab * i * 9, m = x0 + dx, preis = Math.abs(dx - wunsch) + i * 10 - (t.wahl === tief + '/' + i + '/' + j ? 12 : 0);
          if (best && preis >= best.preis) continue;
          if (m < w + 6 || m > b - w - 6 || u < hh + 4 || u > h - 6 || !frei(m - w, u - hh - 3, m + w, u + 3, sperrig) || !frei(m - w, u - hh - 3, m + w, u + 3, fest)) continue;
          if (!t.mitte && !frei(x0 - 4, tief ? y : u, x0 + 4, tief ? u - hh : y, kisten)) continue; best = { preis, dx, u, i, j };
        }
        t.wahl = best ? tief + '/' + best.i + '/' + best.j : ''; if (!best) return false; t.dx = best.dx; x = x0 + best.dx; yy = best.u; unter = tief; return true;
      };
      if (an) an = t.unten || t.rechts?.() ? setze(true) || setze(false) : setze(false) || (t.darunter && setze(true));
      if (an && t.unter !== unter) { t.unter = unter; t.e.classList.toggle('unter', unter); t.yy = undefined; }
      // Führt der weiche Weg zur neuen Stelle über ein anderes Schild oder dessen Faden, springt es direkt hin
      if (an && !t.mitte && t.yy !== undefined) { const m = x0 + mix(t.xx || 0, t.dx, Math.min(1, dt * 12)), u = mix(t.yy, yy, Math.min(1, dt * 12)); if (!frei(m - w, u - hh - 3, m + w, u + 3, kisten)) { t.yy = undefined; t.xx = undefined; } }
      if (an) { kisten.push([x - w, yy - hh - 2, x + w, yy + 2]); if (!t.mitte) kisten.push(unter ? [x0 - 5, y - 5, x0 + 5, yy - hh] : [x0 - 5, yy, x0 + 5, y + 5]); }
      t.da = hart ? +an : klemme(t.da + (an ? dt : -dt) * 5); t.e.style.opacity = t.da; t.e.style.visibility = t.da > 0.01 ? 'visible' : 'hidden'; if (o) { t.yy = hart || t.yy === undefined || !t.da ? yy : mix(t.yy, yy, Math.min(1, dt * 12)); t.xx = hart || t.xx === undefined || !t.da ? t.dx || 0 : mix(t.xx, t.dx || 0, Math.min(1, dt * 12)); t.e.style.transform = `translate(${(x - (t.dx || 0) + t.xx).toFixed(1)}px,${t.yy.toFixed(1)}px) translate(-50%,-100%)`; t.e.style.setProperty('--dx', -t.xx + 'px'); t.e.style.setProperty('--faden', Math.max(6, t.unter ? t.yy - hh - y : y - t.yy) + 'px'); }
    }
  }

  function groesse() { const b = leinwand.clientWidth, h = leinwand.clientHeight; gl.setPixelRatio(1); gl.setSize(Math.round(b * dichte), Math.round(h * dichte), false); bild.groesse(Math.round(b * dichte), Math.round(h * dichte)); kamera.aspect = b / h; rahmen(); }
  // Bildmitte verschieben, damit Leisten und Verlauf den Club nicht verdecken
  let versatz = [0, 0]; const rahmen = () => { const b = leinwand.clientWidth, h = leinwand.clientHeight; const q = hoch() ? 0 : 1; kamera.setViewOffset(b, h, (versatz[0] + L.vx * q) * b, (versatz[1] + L.vy * q) * h, b, h); kamera.updateProjectionMatrix(); };
  const hoerer = {}; const melde = (a, d) => { (hoerer[a] || []).forEach((f) => f(d)); dispatchEvent(new CustomEvent('rh3d:' + a, { detail: d })); }; V.horcher.push((t) => melde(t));

  let zeit = 0, rest = 0; const SCHRITT = 1 / 30;
  function rechne(dt) {
    zeit += dt; uhr.zeit.value = zeit; uhr.takt.value = zeit * 2.05; rest += dt; let n = 0; while (rest >= SCHRITT && n++ < 6) { V.schritt(SCHRITT); rest -= SCHRITT; } if (n > 5) rest = 0; V.zeigen();
    if (wechsel) { wechsel.t = Math.min(1, wechsel.t + dt / wechsel.dauer); const t = weich(wechsel.t), { a, b } = wechsel; for (const k of [...zahl, 'hk', 'd0', 'd1']) L[k] = mix(a[k], b[k], t); for (const k of ['bg', 'sonne', 'ton', 'h1', 'h2']) L[k].lerpColors(a[k], b[k], t); if (wechsel.t >= 1) wechsel = null; anwenden(); }
    if (flug) { flug.t = Math.min(1, flug.t + dt / flug.dauer); const t = weich(flug.t), { a, b } = flug; setzKam({ w: mix(a.w, b.w, t), h: mix(a.h, b.h, t), d: mix(a.d, b.d, t), z: a.z.clone().lerp(b.z, t) }); if (flug.t >= 1) flug = null; } st.update();
    // Takt: Dach und Boden atmen, Maßstab höchstens ein Prozent
    const schlag = L.nacht * (ruhig ? 0.4 : Math.pow(1 - (uhr.takt.value % 1), 2.6));
    puls('membran', (0.78 + 0.34 * schlag)); const m = 1 + (ruhig ? 0 : 0.007 * schlag * (1 - L.auf)); C.deckel.scale.set(1, m, 1); C.deckel.position.y = HUB[1] * weich(L.auf) - 8.4 * (m - 1);
    U.clubSchein.opacity = L.schein * (0.75 + 0.35 * schlag); for (const s of strahlen) { s.m.uniforms.uK.value = L.him * (0.9 + 0.25 * schlag); s.k.visible = L.him > 0.01; s.k.rotation.set(Math.sin(zeit * 0.19 + s.v) * 0.2 - 0.08, 0, Math.cos(zeit * 0.15 + s.v) * 0.24 + 0.12); s.k.kopf.rotation.copy(s.k.rotation); }
    for (const k of I.kegel) k.uniforms.uK.value = L.kegel * (0.85 + 0.3 * schlag); if (I.gruppe.visible && L.party) I.bewegen(ruhig ? 0 : zeit);
    const zl = 300; Z.gruppe.position.x = ((zeit * 13 + zugStart + zl) % (zl * 2)) - zl;
  }
  let zugStart = 150;
  let bildNr = 0; gl.shadowMap.autoUpdate = false; // Schatten im Lauf nur jedes zweite Bild neu
  function zeichne() { if (halt || bildNr++ % (leicht ? 3 : 2) === 0) gl.shadowMap.needsUpdate = true; bild.zeichnen(szene, kamera, { ao: L.ao, bloom: L.bloom, schwelle: L.schwelle, fokus: kamera.position.distanceTo(st.target), tief: L.tief * kamera.position.distanceTo(st.target) / 148, unschaerfe: L.unsch, belichtung: L.bel, nacht: L.nacht }, zeit); }

  // Kontext weg (Speicher knapp, App im Hintergrund): Standbild zeigen, sparsamer weitermachen, sobald er zurück ist
  let verloren = false, ausfaelle = 0, zuletzt = 0;
  leinwand.addEventListener('webglcontextlost', (e) => { e.preventDefault(); const n = performance.now(); ausfaelle = n - zuletzt > 9e4 ? 1 : ausfaelle + 1; zuletzt = n; verloren = true; melde('bild', false);
    // Alte Puffer jetzt wegräumen, solange sie noch zum Kontext gehören, und für die Rückkehr sparsamer einstellen
    if (!dichteWunsch) dichte = Math.max(0.8, dichte - 0.25); sonne.shadow.mapSize.setScalar(1024); if (sonne.shadow.map) { sonne.shadow.map.dispose(); sonne.shadow.map = null; } envTag?.dispose(); envNacht?.dispose(); groesse(); });
  leinwand.addEventListener('webglcontextrestored', () => {
    if (ausfaelle > 3) return; // dreimal hintereinander: beim Standbild bleiben
    pm = new PMREMGenerator(gl); himmel(); anwenden(); verloren = false; letzte = 0; zaehler = 0; langsam = 0; gl.shadowMap.needsUpdate = true; zeichne(); schilderSetzen(1, true); if (!verloren) melde('bild', true);
  });
  let letzte = 0, langsam = 0, zaehler = 0, sichtbar = true; const mess = { ms: [], fps: 0 };
  function bildschleife(jetzt) { requestAnimationFrame(bildschleife); if (!sichtbar || document.hidden) { letzte = 0; return; } const dt = letzte ? Math.min(0.1, (jetzt - letzte) / 1000) : 1 / 60; if (letzte) { mess.ms.push(jetzt - letzte); if (mess.ms.length > 120) mess.ms.shift(); } letzte = jetzt;
    rechne(dt); if (verloren) return; zeichne(); schilderSetzen(dt);
    if (++zaehler > 20) { langsam = langsam * 0.95 + dt * 0.05; if (langsam > 0.027 && dichte > 0.8 && !dichteWunsch) { dichte = Math.max(0.8, dichte - 0.2); langsam = 0.018; groesse(); } } }

  const strahler = new Raycaster(), zeiger = new Vector2(); let gedrueckt = null;
  leinwand.addEventListener('pointerdown', (e) => { gedrueckt = [e.clientX, e.clientY]; });
  leinwand.addEventListener('pointerup', (e) => { if (!gedrueckt || Math.hypot(e.clientX - gedrueckt[0], e.clientY - gedrueckt[1]) > 6) return; const r = leinwand.getBoundingClientRect(); zeiger.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); strahler.setFromCamera(zeiger, kamera); const t = strahler.intersectObjects([C.fest, C.deckel, V.gruppe, ...(L.auf > 0.5 ? I.gruppe.children.filter((o) => !o.isInstancedMesh && o.type === 'Mesh' && !o.material.isShaderMaterial) : [])], true)[0]; if (!t) return; let o = t.object; while (o.parent && o.parent !== V.gruppe && o.parent !== szene) o = o.parent; const w = [...V.wagen, V.bus2].find((a) => a.g === o); const raum = L.auf > 0.5 && t.object.parent === I.gruppe && RAEUME.find((r) => t.point.x > r.x[0] && t.point.x < r.x[1] && t.point.z > r.z[0] && t.point.z < r.z[1] && (r.oben ? t.point.y > OBEN : t.point.y <= OBEN)); const id = raum ? raum.id : w ? (w.art === 'taxi' ? 'taxis' : 'bus') : t.point.x > 29 && t.point.z > 18 ? 'einlass' : 'club'; melde('klick', id); });

  const api = {
    // { nacht, offen } setzen, was fehlt, bleibt. Dauer in Sekunden: 6 für Tag und Nacht, 1,5 fürs Dach
    zustand(neu, dauer) { const vor = zustand; zustand = { ...zustand, ...neu }; if (zustand.nacht === vor.nacht && zustand.offen === vor.offen) return; look_(heisst(zustand.nacht, zustand.offen), false, dauer ?? (zustand.nacht !== vor.nacht ? 6 : 1.5)); }, get aktuell() { return { ...zustand }; }, leicht, verkehr: V, get stats() { return V.stats; }, get meldungen() { return V.meldungen; },
    an: (a, f) => { (hoerer[a] ||= []).push(f); }, fokus(id) { if (id === null || id === undefined) return fliege(blick(name)); const t = TAFELN.find((x) => x.id === id), o = t && t.ort(); if (!o) return; const k = jetztKam(); fliege({ w: k.w, h: k.h, d: hoch() ? 105 : 78, z: new Vector3(o[0], Math.max(0, o[1] - 5), o[2]) }); },
    zoom(f) { const k = jetztKam(); k.d = klemme(k.d * f, st.minDistance, st.maxDistance); fliege(k, 0.5); }, versatz(x, y) { versatz = [x, y]; rahmen(); if (halt) { zeichne(); schilderSetzen(1, true); } }, groesse, mess, wetter: null,
    // Für Prüfung und Standbilder
    probe: { V, szene, kamera, st, gl, C, vor(s) { for (let t = 0; t < s; t += SCHRITT) V.schritt(SCHRITT); }, bild(dt = 0) { if (dt) rechne(dt); V.zeigen(); st.update(); zeichne(); schilderSetzen(1, true); }, kam(...a) { setzKam(kamAus(a)); }, zug(x) { zugStart = x; }, L: () => L },
  };
  window.RH3D = api;
  if (nachtstart) V.beginne({ ...nachtstart, hart: true }); groesse(); look_(name, true); for (let t = 0; t < vorlauf; t += SCHRITT) V.schritt(SCHRITT);
  addEventListener('resize', () => { const vor = hoch(); groesse(); void vor; }); new ResizeObserver(groesse).observe(leinwand); new IntersectionObserver((e) => { sichtbar = e[0].isIntersecting; }).observe(leinwand);
  // Shader im Hintergrund übersetzen lassen, damit die Seite dabei bedienbar bleibt
  gl.setRenderTarget(bild.bild); await Promise.race([gl.compileAsync(szene, kamera).catch(() => {}), new Promise((f) => setTimeout(f, 6000))]); gl.setRenderTarget(null); if (kontext.isContextLost()) throw new Error('WebGL beim Start verloren');
  if (halt) { rechne(1 / 30); zeichne(); schilderSetzen(1, true); } else requestAnimationFrame(bildschleife);
  return api;
}

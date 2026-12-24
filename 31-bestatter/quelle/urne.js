/* Kapitel 02 Feuerbestattung: Urne auf Muschelkalk, dazu der Blick in die Urne (Unterseite). Alles haengt allein am Scrollstand. */
import {
  WebGLRenderer, Scene, PerspectiveCamera, Color, Mesh, Group, InstancedMesh, Object3D, Matrix4, Vector2, Vector3, CatmullRomCurve3,
  LatheGeometry, PlaneGeometry, TubeGeometry, BufferGeometry, BufferAttribute, SphereGeometry, CircleGeometry,
  MeshStandardMaterial, MeshBasicMaterial, DirectionalLight, HemisphereLight, TextureLoader, CanvasTexture,
  PMREMGenerator, RepeatWrapping, SRGBColorSpace, ACESFilmicToneMapping, VSMShadowMap, DoubleSide, BackSide, MathUtils
} from 'three';

const { lerp, clamp, degToRad: rad, smoothstep } = MathUtils;
const zufall = s => () => { s |= 0; s = s + 0x6d2b79f5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

/* Umriss aus Stuetzpunkten, unten und an der Lippe eng gesetzt */
const umriss = p => new CatmullRomCurve3(p.map(([x, y]) => new Vector3(x, y, 0)), false, 'centripetal').getPoints(120).map(v => new Vector2(Math.max(0, v.x), v.y));

function urne(stoff, metall) {
  const g = new Group();
  const koerper = new LatheGeometry(umriss([[0, .004], [.196, .004], [.211, .008], [.220, .022], [.234, .07], [.276, .22], [.316, .40], [.343, .56], [.355, .69], [.357, .755], [.354, .776], [.342, .782], [.30, .782]]), 128);
  const deckel = new LatheGeometry(umriss([[.30, .7905], [.350, .7905], [.3585, .794], [.361, .803], [.359, .826], [.344, .872], [.308, .918], [.248, .957], [.168, .982], [.084, .993], [0, .996]]), 128);
  const ring = new LatheGeometry([[.33, .780], [.3525, .7805], [.3545, .787], [.3525, .7935], [.33, .794]].map(a => new Vector2(...a)), 128);
  const [, d] = [[koerper, stoff], [deckel, stoff], [ring, metall]].map(([geo, m]) => { const n = new Mesh(geo, m); n.castShadow = n.receiveShadow = true; g.add(n); return n; });
  g.userData.deckel = d; return g;
}

/* Praegung: Text als Farb- und Hoehenbild */
function praegung(px, male, tinte = '#5d564c') {
  const bild = (grund, ton) => { const c = document.createElement('canvas'); c.width = c.height = px; const k = c.getContext('2d'); k.fillStyle = grund; k.fillRect(0, 0, px, px); k.fillStyle = k.strokeStyle = ton; k.textAlign = 'center'; k.textBaseline = 'middle'; male(k, px); const t = new CanvasTexture(c); t.anisotropy = 8; return t; };
  const f = bild('#fff', tinte); f.colorSpace = SRGBColorSpace; return [f, bild('#fff', '#000')];
}
function kreistext(k, text, r, m) {
  [...text].forEach((z, i, a) => { const w = (i - (a.length - 1) / 2) * .118; k.save(); k.translate(m + Math.sin(w) * r, m - Math.cos(w) * r); k.rotate(w); k.fillText(z, 0, 0); k.restore(); });
}
const NUMMER = '48217';
/* Innenwand, verschlossene Aschekapsel und Schamottstein (Vorlagen: film/recherche.md) */
function inhalt(stoff) {
  const g = new Group(), dazu = (geo, m, y = 0) => { const n = new Mesh(geo, m); n.position.y = y; n.castShadow = n.receiveShadow = true; g.add(n); return n; };
  dazu(new LatheGeometry(umriss([[.30, .782], [.325, .774], [.329, .74], [.326, .66], [.30, .45], [.255, .22], [.2, .04], [0, .035]]), 96), new MeshStandardMaterial({ color: '#b9a48a', roughness: .95, side: DoubleSide }));
  dazu(new LatheGeometry(umriss([[0, .07], [.2, .07], [.224, .08], [.232, .11], [.236, .35], [.238, .60], [.234, .632], [.219, .652], [.212, .655]]), 96), new MeshStandardMaterial({ color: '#34353a', roughness: .46, metalness: .35 }));
  const blech = { color: '#b5aea1', metalness: .72, roughness: .44 };
  dazu(new LatheGeometry([[.212, .645], [.214, .668], [.209, .673], [.203, .671], [.200, .663], [.196, .6605]].map(a => new Vector2(...a)), 96), new MeshStandardMaterial({ ...blech, side: DoubleSide }));
  const [f, h] = praegung(1024, (k, n) => {
    const m = n / 2, s = (t, y, g) => { k.font = `600 ${g}px "Helvetica Neue",Arial,sans-serif`; k.fillText(t, m, y); };
    k.font = '600 46px "Helvetica Neue",Arial,sans-serif'; kreistext(k, 'KREMATORIUM HOHENLINN', 440, m);
    k.lineWidth = 4; k.beginPath(); k.arc(m, m, 392, 0, 7); k.stroke();
    s(NUMMER, 300, 112); s('JOHANNA LINDNER', 440, 66); s('GEB. 04.03.1941', 546, 50); s('GEST. 02.11.2026', 622, 50); s('EINGE\u00c4SCHERT 10.11.2026', 716, 44);
  });
  const platte = dazu(new CircleGeometry(.197, 96), new MeshStandardMaterial({ ...blech, map: f, bumpMap: h, bumpScale: 1.6 }), .6606); platte.rotation.x = -Math.PI / 2;
  /* Ziffern einzeln eingeschlagen: gleicher Abstand, nur Licht und Schatten der Vertiefung, keine Farbe */
  const ziffern = (k, n, dx, dy) => {
    k.font = '700 142px "Helvetica Neue",Arial,sans-serif'; k.textAlign = 'left';
    const m = [...NUMMER].map(z => k.measureText(z)), b = m.map(a => a.actualBoundingBoxLeft + a.actualBoundingBoxRight);
    let x = (n - b.reduce((a, c) => a + c + 13, -13)) / 2;
    [...NUMMER].forEach((z, i) => { k.fillText(z, x + m[i].actualBoundingBoxLeft + dx, n / 2 + 8 + dy); x += b[i] + 13; });
  };
  const poren = (k, n, hoehe) => { let a = 7; const z = () => (a = a * 16807 % 2147483647) / 2147483647;
    for (let i = 0; i < 2600; i++) { k.globalAlpha = z() * (hoehe ? .5 : .2); k.fillStyle = z() > .35 ? '#6d5c42' : '#fff'; k.beginPath(); k.arc(z() * n, z() * n, .6 + z() * z() * 3.4, 0, 7); k.fill(); } k.globalAlpha = 1; };
  const [sf, sh] = [0, 1].map(hoehe => { const [t] = praegung(512, (k, n) => {
    poren(k, n, hoehe);
    if (hoehe) { k.fillStyle = '#555'; ziffern(k, n, 0, 0); return; }
    k.fillStyle = '#fffdf6'; ziffern(k, n, 3.5, 3); k.fillStyle = '#75695a'; ziffern(k, n, -2.5, -2.5); k.fillStyle = '#e6e2da'; ziffern(k, n, 0, 0);
  }); if (hoehe) t.colorSpace = ''; return t; });
  const schamott = { color: '#dccdb2', roughness: 1 }, stein = new Group();
  const rand = new Mesh(new LatheGeometry(umriss([[0, 0], [.094, 0], [.102, .005], [.104, .02], [.101, .037], [.094, .042], [.09, .0425]]), 64), new MeshStandardMaterial(schamott));
  const oben = new Mesh(new CircleGeometry(.0915, 64), new MeshStandardMaterial({ ...schamott, map: sf, bumpMap: sh, bumpScale: 2.2 })); oben.rotation.x = -Math.PI / 2; oben.position.y = .0426;
  [rand, oben].forEach(n => { n.castShadow = n.receiveShadow = true; stein.add(n); });
  /* Auflage: enge dunkle Kante und weicher Schatten vom Licht weg */
  const sc = document.createElement('canvas'); sc.width = sc.height = 256; const q = sc.getContext('2d');
  [[128, 128, 74, 98, .8], [142, 118, 50, 112, .5]].forEach(([x, y, r, R, a]) => { const v = q.createRadialGradient(x, y, r, x, y, R); v.addColorStop(0, `rgba(52,38,22,${a})`); v.addColorStop(1, 'rgba(52,38,22,0)'); q.fillStyle = v; q.fillRect(0, 0, 256, 256); });
  const st = new CanvasTexture(sc); st.colorSpace = SRGBColorSpace;
  const schatten = new Mesh(new PlaneGeometry(.31, .31), new MeshBasicMaterial({ map: st, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }));
  schatten.rotation.x = -Math.PI / 2; schatten.position.set(-.1, .006, .46); g.add(schatten);
  stein.position.set(-.1, .004, .46); stein.rotation.y = .16; g.add(stein);
  return g;
}

/* Steinbank: abgewickelter Querschnitt mit bestossener Vorderkante */
function bank(stoff) {
  const B = 9, T = 1.55, R = .035, H = 3.2, geo = new PlaneGeometry(1, 1, 420, 150), pos = geo.attributes.position, uv = geo.attributes.uv;
  const w = (x, y) => Math.sin(x * 3.1 + y * 1.7) * .5 + Math.sin(x * 7.3 - y * 4.1 + 1.3) * .3 + Math.sin(x * 17.7 + y * 9.2) * .16 + Math.sin(x * 41.3 - y * 23.1) * .1;
  const lang = T + R * Math.PI / 2 + H;
  for (let i = 0; i < pos.count; i++) {
    const x = (uv.getX(i) - .5) * B, v = 1 - uv.getY(i);
    const s = v < .3 ? v / .3 * (T - .1) : v < .75 ? T - .1 + (v - .3) / .45 * (.2 + R * Math.PI / 2) : T + .1 + R * Math.PI / 2 + (v - .75) / .25 * (H - .1);
    let y, z, ny = 0, nz = 0;
    if (s < T) { y = 0; z = s - T + .62; ny = 1; }
    else if (s < T + R * Math.PI / 2) { const a = (s - T) / R; y = -R + R * Math.cos(a); z = .62 + R * Math.sin(a); ny = Math.cos(a); nz = Math.sin(a); }
    else { y = -R - (s - T - R * Math.PI / 2); z = .62 + R; nz = 1; }
    const kante = Math.exp(-(((s - T) / .06) ** 2)), nah = Math.hypot(x, z) < .3 ? 0 : 1;
    const d = w(x * 1.4, s * 2) * .004 * nah - kante * Math.max(0, w(x * 2.3, 4) + .15) * .034;
    pos.setXYZ(i, x, y + ny * d, z + nz * d); uv.setXY(i, x / 1.5, s / 1.5);
  }
  geo.computeVertexNormals();
  const m = new Mesh(geo, stoff); m.receiveShadow = true; m.castShadow = true; return m;
}

/* Blatt: spitz-oval, laengs gefaltet, leicht nach unten gebogen */
function blattform() {
  const g = new PlaneGeometry(1, 1, 8, 14), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const u = p.getX(i) * 2, t = p.getY(i) + .5, b = .34 * Math.sin(Math.PI * Math.pow(t, .72));
    p.setXYZ(i, u * b, t, Math.pow(Math.abs(u), 1.5) * b * .34 - t * t * .24);
  }
  g.computeVertexNormals(); return g;
}
/* Bluetenblatt: breit, rund, leicht geschuesselt */
function petalform() {
  const g = new PlaneGeometry(1, 1, 8, 10), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const u = p.getX(i) * 2, t = p.getY(i) + .5, b = .46 * Math.pow(Math.sin(Math.PI * Math.pow(t * .94 + .03, 1.5)), .55);
    p.setXYZ(i, u * b, t * (1 - .07 * (1 - Math.abs(u)) * t), .30 * t * t + .22 * u * u * b);
  }
  g.computeVertexNormals(); return g;
}
const petal = petalform(), dolde = new SphereGeometry(1, 10, 8);
function zweige(liste, blatt, holz, laub, seed, dicke = .0045) {
  const g = new Group(), r = zufall(seed), h = new Object3D(), stellen = [];
  const petale = [];
  liste.forEach(({ punkte, blaetter, gross, blueten = 0 }) => {
    const k = new CatmullRomCurve3(punkte.map(p => new Vector3(...p)));
    const s = new Mesh(new TubeGeometry(k, 40, dicke, 7), holz); s.castShadow = true; g.add(s);
    for (let i = 0; i < blaetter; i++) {
      const t = lerp(.12, 1, i / (blaetter - 1)), o = k.getPointAt(t), d = k.getTangentAt(t), a = i * 2.4 + r() * .7;
      h.position.copy(o); h.up.set(0, 1, 0);
      const seit = new Vector3(Math.cos(a), .25 + r() * .5, Math.sin(a)).addScaledVector(d, .55).normalize();
      h.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), seit); h.rotateY(r() * 6.28);
      h.scale.setScalar(gross * lerp(1.1, .5, t) * lerp(.75, 1.2, r())); h.updateMatrix();
      stellen.push([h.matrix.clone(), r()]);
    }
    /* Blueten: fuenf Blaetter um eine zur Kamera geneigte Achse */
    for (let i = 0; i < blueten; i++) {
      const o = k.getPointAt(lerp(.5, .99, i / Math.max(1, blueten - 1))), achse = new Vector3(r() * 1.4 - .9, r() * .9, 1).normalize(), mitte = o.clone().addScaledVector(achse, .035);
      const q = new Object3D(); q.position.copy(mitte); q.lookAt(mitte.clone().add(achse)); const s0 = lerp(.024, .037, r());
      for (let j = 0; j < 5; j++) {
        const b = new Object3D(); q.add(b); b.rotation.z = j * Math.PI * .4 + r() * .15; b.scale.set(s0 * 1.05, s0, s0); b.position.z = .002 * j;
        q.updateMatrixWorld(true); petale.push(b.matrixWorld.clone()); q.remove(b);
      }
    }
  });
  if (petale.length) {
    const m = new InstancedMesh(petal, new MeshStandardMaterial({ color: '#f1e4de', roughness: .8, side: DoubleSide }), petale.length);
    petale.forEach((x, i) => m.setMatrixAt(i, x)); m.castShadow = true; m.frustumCulled = false; g.add(m);
    const d = new InstancedMesh(dolde, new MeshStandardMaterial({ color: '#c9a65e', roughness: .9 }), petale.length / 5), e = new Matrix4();
    for (let i = 0; i < d.count; i++) d.setMatrixAt(i, e.copy(petale[i * 5]).scale(new Vector3(.12, .16, .16))); d.frustumCulled = false; g.add(d);
  }
  const n = new InstancedMesh(blatt, laub, stellen.length), c = new Color();
  stellen.forEach(([m, z], i) => { n.setMatrixAt(i, m); n.setColorAt(i, c.setHSL(lerp(.19, .27, z), lerp(.14, .23, z), lerp(.17, .29, 1 - z))); });
  n.castShadow = true; n.frustumCulled = false; g.add(n); return g;
}

/* Weiche Umgebung: heller Himmel links, warmer Boden, ein Fenster als Glanzkante */
function umgebung(renderer) {
  const s = new Scene(), flaeche = (f, w, h, p) => { const m = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ color: new Color(f[0], f[1], f[2]), side: DoubleSide })); m.position.set(...p); m.lookAt(0, 0, 0); s.add(m); };
  s.add(new Mesh(new SphereGeometry(20, 32, 16), new MeshBasicMaterial({ color: new Color(.27, .235, .195), side: BackSide })));
  flaeche([4.2, 4.0, 3.75], 9, 10, [-12, 6, 5]); flaeche([.62, .54, .46], 8, 7, [12, 4, 6]); flaeche([.24, .2, .16], 26, 26, [0, -8, 0]);
  const p = new PMREMGenerator(renderer), t = p.fromScene(s, .05).texture; p.dispose(); return t;
}

export async function starten(canvas, pfad, version = '', platz = null, innen = false) {
  const handy = matchMedia('(max-width:767px),(max-height:500px)').matches;
  const renderer = new WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.toneMapping = ACESFilmicToneMapping; renderer.toneMappingExposure = 1.02;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = VSMShadowMap;
  const lader = new TextureLoader(), max = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const lade = async (n, farbig, x = 1, y = 1) => { const t = await lader.loadAsync(pfad + n + '.webp' + version); t.wrapS = t.wrapT = RepeatWrapping; t.repeat.set(x, y); t.anisotropy = max; if (farbig) t.colorSpace = SRGBColorSpace; return t; };
  const [pu, puh, ka, kah, st, sth] = await Promise.all([lade('putz', 1, 2.4, 1.6), lade('putz-h', 0, 2.4, 1.6), lade('kalk', 1), lade('kalk-h', 0), lade('steinzeug', 1, 3, 1.4), lade('steinzeug-h', 0, 3, 1.4)]);

  const welt = new Scene(); welt.environment = umgebung(renderer); welt.environmentIntensity = .62; welt.background = new Color('#d9ccb8');
  const steinzeug = new MeshStandardMaterial({ map: st, bumpMap: sth, bumpScale: .9, roughness: .8 });
  const bronze = new MeshStandardMaterial({ color: '#8d6b41', metalness: 1, roughness: .38 });
  const u = urne(steinzeug, bronze); u.rotation.y = 1.1; welt.add(u); if (innen) welt.add(inhalt(steinzeug));
  welt.add(bank(new MeshStandardMaterial({ map: ka, bumpMap: kah, bumpScale: 3.2, roughness: .95 })));
  const wand = new Mesh(new PlaneGeometry(9, 6), new MeshStandardMaterial({ map: pu, bumpMap: puh, bumpScale: 1.1, roughness: 1 }));
  wand.position.set(0, 1.4, -.93); wand.receiveShadow = true; welt.add(wand);

  /* Kontaktschatten unter der Urne und in der Wandkehle */
  const c = document.createElement('canvas'); c.width = c.height = 256; const k = c.getContext('2d'), v = k.createRadialGradient(128, 128, 48, 128, 128, 128);
  v.addColorStop(0, 'rgba(58,40,22,.85)'); v.addColorStop(.22, 'rgba(58,40,22,.42)'); v.addColorStop(.55, 'rgba(58,40,22,.12)'); v.addColorStop(1, 'rgba(58,40,22,0)'); k.fillStyle = v; k.fillRect(0, 0, 256, 256);
  const fleck = new Mesh(new PlaneGeometry(1.05, 1.05), new MeshBasicMaterial({ map: new CanvasTexture(c), transparent: true, depthWrite: false, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -4 }));
  fleck.rotation.x = -Math.PI / 2; fleck.position.y = .004; welt.add(fleck);

  const blatt = blattform(), holz = new MeshStandardMaterial({ color: '#6b5443', roughness: .9 }), laub = new MeshStandardMaterial({ roughness: .72, side: DoubleSide });
  /* Zweige haengen von rechts ausserhalb ins Bild, nichts waechst aus dem Stein */
  const strauch = zweige([
    { punkte: [[2.5, -.1, -.1], [1.75, .06, -.12], [1.24, .36, -.16], [1.0, .74, -.2], [.93, 1.0, -.24]], blaetter: 66, gross: .105, blueten: 7 },
    { punkte: [[2.6, .1, .05], [1.9, .3, .02], [1.45, .62, -.04], [1.26, .98, -.1], [1.24, 1.2, -.14]], blaetter: 66, gross: .11, blueten: 8 },
    { punkte: [[2.4, -.08, .2], [1.7, .1, .2], [1.3, .24, .18], [1.06, .46, .14]], blaetter: 46, gross: .09, blueten: 4 }], blatt, holz, laub, 5);
  welt.add(strauch);
  /* Krone ausserhalb des Bildes: nur ihr Schatten wandert ueber den Putz */
  const nurSchatten = new MeshBasicMaterial({ colorWrite: false, depthWrite: false, side: DoubleSide });
  const r = zufall(31), aeste = [];
  for (let i = 0; i < (handy ? 16 : 24); i++) {
    const x = lerp(-4.4, 4.0, i / 23) + r() * .5, y = lerp(2.5, 3.5, r()), z = lerp(1.5, 2.6, r()), n = lerp(.9, 1.5, r()), d = lerp(-.5, .5, r());
    aeste.push({ punkte: [[x, y, z], [x + d * .5, y - n * .25, z], [x + d, y - n * .62, z + .05], [x + d * 1.3, y - n, z + .1]], blaetter: 30, gross: .15 });
  }
  const krone = zweige(aeste, blatt, nurSchatten, nurSchatten, 11, .006);
  welt.add(krone);

  welt.add(new HemisphereLight('#f3ece2', '#8d755b', .28));
  const sonne = new DirectionalLight('#fff', 3); sonne.castShadow = true; sonne.shadow.intensity = .42;
  sonne.shadow.mapSize.setScalar(handy ? 1024 : 2048); sonne.shadow.radius = handy ? 7 : 13; sonne.shadow.blurSamples = handy ? 12 : 22; sonne.shadow.bias = -.0004; sonne.shadow.normalBias = .012;
  Object.assign(sonne.shadow.camera, { left: -2.6, right: 2.6, top: 3.2, bottom: -1.8, near: .5, far: 12 }); sonne.target.position.set(0, .5, 0); welt.add(sonne, sonne.target);
  const morgen = new Color('#ffe3c8'), mittag = new Color('#fff3e2'), abend = new Color('#ffd5b2');

  const kamera = new PerspectiveCamera(24, 1, .1, 30), blick = new Vector3();
  let B = 0, H = 0, fern = 0;
  const groesse = () => {
    const b = canvas.clientWidth, h = canvas.clientHeight; if (!b || !h || (b === B && h === H)) return; B = b; H = h;
    renderer.setPixelRatio(Math.min(devicePixelRatio, handy ? 1.75 : 2)); renderer.setSize(b, h, false); kamera.aspect = b / h;
    const hoch = b < h; kamera.fov = hoch ? 31 : 24;
    if (hoch) { /* Urne passt sich in den freien Platz zwischen Kopfzeile und Textkarte ein */
      const [o, un] = platz ? platz() : [h * .08, h * .54], frei = Math.max(120, un - o);
      fern = h / (2 * Math.tan(rad(kamera.fov / 2)) * Math.min(frei * .8, b * .98)); kamera.setViewOffset(b, h, 0, h / 2 - (o + frei * .5), b, h);
      strauch.position.x = Math.tan(rad(kamera.fov / 2)) * fern * kamera.aspect * .74 - .93;
    } else { strauch.position.x = -.27; kamera.setViewOffset(b, h, -b * (h < 500 ? .27 : .19), h * .045, b, h); }
  };
  /* t: 0 geschlossen, 1 Kapsel, 2 Stein, 3 wieder geschlossen; dazwischen faehrt die Kamera */
  const deckel = u.userData.deckel, von = new Vector3(), nach = new Vector3(), bv = new Vector3(), bn = new Vector3();
  const punkt = (i, ort, ziel) => {
    const hoch = B < H, k = hoch ? fern / 4.3 : 1, kk = hoch ? k * 1.3 : 1;
    if (i === 1) { ziel.set(0, .64, 0); ort.set(0, 1.62 * kk, 1.12 * kk).add(ziel); }
    else if (i === 2) { ziel.set(hoch ? -.1 : -.06, .06, .44); ort.set(0, .98 * k, 1.42 * k).add(ziel); }
    else { ziel.set(0, .5, 0); ort.set(i ? .5 : -.75, .5, (hoch ? fern : 4.2)).add(ziel); }
  };
  const zeichneInnen = (t, ruhig) => {
    groesse(); if (!B) return;
    if (ruhig) t = Math.round(t);
    const i = Math.min(2, Math.floor(t)), f = smoothstep(t - i, .12, .88); /* an jedem Halt kurz ruhig */
    punkt(i, von, bv); punkt(i + 1, nach, bn);
    kamera.position.lerpVectors(von, nach, f); if (i === 2) kamera.position.y += Math.sin(Math.PI * f) * .5;
    kamera.lookAt(blick.lerpVectors(bv, bn, f));
    /* Deckel: hoch, zur Seite, neben der Urne auf den Stein; zum Schluss zurueck */
    const auf = i === 0 ? smoothstep(t, .06, .8) : i === 1 ? 1 : 1 - smoothstep(t - 2, .12, .72);
    const heb = smoothstep(auf, 0, .4), quer = smoothstep(auf, .25, .8), ab = smoothstep(auf, .62, 1), dx = quer * 1.25, dz = -quer * .12;
    deckel.position.set(Math.cos(1.1) * dx - Math.sin(1.1) * dz, heb * .34 - ab * 1.128, Math.sin(1.1) * dx + Math.cos(1.1) * dz);
    const az = rad(lerp(-46, -14, t / 3)), el = rad(lerp(38, 50, Math.sin(Math.PI * t / 3)));
    sonne.position.set(Math.sin(az) * Math.cos(el) * 6, Math.sin(el) * 6 + .5, Math.cos(az) * Math.cos(el) * 6);
    sonne.color.copy(morgen).lerp(mittag, .6); sonne.intensity = 3.5; welt.environmentIntensity = .62;
    renderer.render(welt, kamera);
  };
  /* x: -1 kommt, 0 steht, 1 geht; h: 0..1 Verweilen (sechs Wochen) */
  const zeichne = (x, h, ruhig) => {
    groesse(); if (!B) return;
    const hoch = B < H, s = smoothstep(h, 0, 1), w = ruhig ? 0 : rad(lerp(-17, 17, s) + x * 9), a = ruhig ? (hoch ? fern : 4.3) : lerp(hoch ? fern * 1.08 : 4.5, hoch ? fern : 3.75, s) + Math.abs(x) * .35;
    kamera.position.set(Math.sin(w) * a, lerp(.70, .98, ruhig ? .5 : s), Math.cos(w) * a); kamera.lookAt(blick.set(0, .5, 0));
    const t = ruhig ? .3 : clamp(h * .92 + .04 + x * .04, 0, 1), az = rad(lerp(-58, 56, t)), hub = Math.sin(Math.PI * t), el = rad(lerp(24, 44, hub));
    sonne.position.set(Math.sin(az) * Math.cos(el) * 6, Math.sin(el) * 6 + .5, Math.cos(az) * Math.cos(el) * 6);
    sonne.color.copy(t < .5 ? morgen : abend).lerp(mittag, smoothstep(hub, .2, .95)); sonne.intensity = lerp(3.0, 4.1, hub);
    welt.environmentIntensity = lerp(.52, .66, hub);
    renderer.render(welt, kamera);
  };
  await renderer.compileAsync(welt, kamera);
  return { zeichne, zeichneInnen, info: renderer.info };
}

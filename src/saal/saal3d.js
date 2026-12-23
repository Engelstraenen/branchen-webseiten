/* Ballsaal als Modell: 400 Stühle und die Tische stehen immer im Raum. Umstellen heißt umräumen, nichts taucht auf.
   Bauen: npm --prefix ../3d exec esbuild … (siehe bauen.sh) */
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const B = 20, L = 40, MITTE = 4, STUEHLE = 400, RUND = 15, TAFEL = 8, D = new THREE.Object3D();
const farbig = (g, hex) => { const k = g.index ? g.toNonIndexed() : g, c = new THREE.Color(hex), n = k.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) c.toArray(a, i * 3); k.setAttribute('color', new THREE.BufferAttribute(a, 3)); k.deleteAttribute('uv'); return k; };
const kasten = (w, h, t, x, y, z, hex, r = .02) => farbig(new RoundedBoxGeometry(w, h, t, 2, r).translate(x, y, z), hex);

/* Aufstellungen: je Stuhl [x, y, z, Drehung], je Tisch dasselbe. Überzähliges steht gestapelt an der Wand. */
const lager = n => { const st = Math.floor(n / 10), seite = st % 2 ? 1 : -1, reihe = Math.floor(st / 2); return [seite * (B / 2 - .5), (n % 10) * .12, 14.6 - reihe * .82, -seite * Math.PI / 2]; };
const tischLager = n => [(n % 2 ? 1 : -1) * 7.6, .06 * Math.floor(n / 2), -10.4, 0, .06];
const RUNDE = [[-7.4, 12], [-3.7, 12], [0, 12], [3.7, 12], [7.4, 12], [-5.55, 8.6], [-1.85, 8.6], [1.85, 8.6], [5.55, 8.6], [-7.4, 5.1], [7.4, 5.1], [-7.4, 1.6], [7.4, 1.6], [-7.4, -1.9], [7.4, -1.9]];
const plan = {
  50: { stuhl: n => n < 50 ? [(n % 2 ? 1 : -1) * 1.12, 0, -4.6 + Math.floor(n / 2) * .63, n % 2 ? -Math.PI / 2 : Math.PI / 2] : lager(n), rund: tischLager, tafel: n => [0, 0, -3.95 + n * 1.97, 0, 1] },
  150: { stuhl: n => { if (n >= 150) return lager(n); const [x, z] = RUNDE[Math.floor(n / 10)], w = (n % 10) / 10 * Math.PI * 2; return [x + Math.sin(w) * 1.28, 0, z + Math.cos(w) * 1.28, w + Math.PI]; }, rund: n => [RUNDE[n][0], 0, RUNDE[n][1], 0, 1], tafel: n => [0, .1 * n, -11.2, Math.PI / 2, .06] },
  400: { stuhl: n => { const r = Math.floor(n / 20), s = n % 20; return [(s - 9.5) * .62 + (s < 10 ? -.75 : .75), 0, -6.4 + r * .98, Math.PI]; }, rund: tischLager, tafel: n => [0, .1 * n, -11.2, Math.PI / 2, .06] },
};
const zahl = (n, f) => Array.from({ length: n }, (_, i) => f(i));
const zufall = i => { const x = Math.sin(i * 127.1 + 3.7) * 43758.5; return x - Math.floor(x); };

window.Saal3D = (canvas, opt = {}) => {
  const R = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
  R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.08; R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap; R.shadowMap.autoUpdate = false;
  const S = new THREE.Scene(); S.background = new THREE.Color('#3a2815');
  const pm = new THREE.PMREMGenerator(R); S.environment = pm.fromScene(new RoomEnvironment(), .04).texture; S.environmentIntensity = .2;
  const K = new THREE.PerspectiveCamera(34, 1, .3, 90);
  const sonne = new THREE.DirectionalLight('#ffe6c4', 1.9); sonne.position.set(-5, 26, -1); sonne.castShadow = true; sonne.shadow.mapSize.setScalar(opt.handy ? 1024 : 2048); sonne.shadow.radius = 5; sonne.shadow.bias = -.0006; sonne.shadow.normalBias = .03;
  Object.assign(sonne.shadow.camera, { left: -18, right: 18, top: 22, bottom: -22, near: 1, far: 60 }); S.add(sonne, new THREE.HemisphereLight('#fff0d8', '#5f4630', .55)); const glut = new THREE.PointLight('#ffd6a0', 120, 34, 1.7); glut.position.set(0, 7.6, -4.6); S.add(glut);

  /* Fischgrät-Parkett mit hellem Steinfries */
  const c = document.createElement('canvas'); c.width = 1024; c.height = 2048; const x = c.getContext('2d'); x.fillStyle = '#e7d9bd'; x.fillRect(0, 0, 1024, 2048); x.save(); x.beginPath(); x.rect(62, 62, 900, 1924); x.clip();
  for (let r = -2; r < 58; r++) for (let s = -1; s < 15; s++) for (const m of [0, 1]) { const h = 27 + zufall(r * 31 + s * 7 + m) * 7, l = 43 + zufall(r * 13 + s * 3 + m * 5) * 6; x.fillStyle = `hsl(${h} 30% ${l - 12}%)`; x.save(); x.translate(s * 76 + (m ? 38 : 0), r * 38); x.transform(1, m ? -.72 : .72, 0, 1, 0, m ? 27.4 : 0); x.fillRect(0, 0, 37.7, 37.6); x.restore(); }
  x.restore(); x.strokeStyle = '#8a5a2c'; x.lineWidth = 6; x.strokeRect(52, 52, 920, 1944); for (const [a, b, e, f] of [[0, 0, 190, 0], [1024, 0, 834, 0], [0, 0, 0, 330]]) { const v = x.createLinearGradient(a, b, e, f); v.addColorStop(0, 'rgba(38,20,6,.62)'); v.addColorStop(1, 'rgba(38,20,6,0)'); x.fillStyle = v; x.fillRect(0, 0, 1024, 2048); }
  const parkett = new THREE.CanvasTexture(c); parkett.colorSpace = THREE.SRGBColorSpace; parkett.anisotropy = 8;
  const boden = new THREE.Mesh(new THREE.PlaneGeometry(B, L).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: parkett, roughness: .42, metalness: 0, envMapIntensity: 1.5 })); boden.position.z = MITTE; boden.receiveShadow = true; S.add(boden);

  /* Arkaden an drei Seiten, dahinter warmes Licht */
  const stein = new THREE.MeshStandardMaterial({ color: '#e4d8c0', roughness: .66 }), gold = new THREE.MeshStandardMaterial({ color: '#c79a4e', roughness: .3, metalness: 1 }), nische = (() => { const k = document.createElement('canvas'); k.width = 256; k.height = 512; const z = k.getContext('2d'); let v = z.createLinearGradient(0, 0, 0, 512); v.addColorStop(0, '#6d5333'); v.addColorStop(.5, '#a78453'); v.addColorStop(1, '#3f2a15'); z.fillStyle = v; z.fillRect(0, 0, 256, 512);
    z.strokeStyle = '#d9b36c'; z.lineWidth = 3; for (const mx of [83, 128, 173]) { z.beginPath(); z.moveTo(mx, 60); z.lineTo(mx, 512); z.stroke(); } for (const my of [190, 300, 410]) { z.beginPath(); z.moveTo(60, my); z.lineTo(196, my); z.stroke(); }
    for (const mx of [98, 158]) { v = z.createRadialGradient(mx, 268, 2, mx, 268, 92); v.addColorStop(0, 'rgba(255,240,205,1)'); v.addColorStop(.14, 'rgba(255,214,146,.75)'); v.addColorStop(1, 'rgba(255,190,110,0)'); z.fillStyle = v; z.fillRect(0, 0, 256, 512); }
    const t = new THREE.CanvasTexture(k); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; return t; })();
  const wand = (laenge, n, hoehe) => {
    const f = new THREE.Shape([[-laenge / 2, 0], [laenge / 2, 0], [laenge / 2, hoehe], [-laenge / 2, hoehe]].map(p => new THREE.Vector2(...p))), g = new THREE.Group(), feld = laenge / n, br = feld * .3;
    for (let i = 0; i < n; i++) { const mx = -laenge / 2 + feld * (i + .5), b = new THREE.Path(); b.moveTo(mx - br, .16); b.lineTo(mx - br, hoehe * .5); b.absarc(mx, hoehe * .5, br, Math.PI, 0, true); b.lineTo(mx + br, .16); b.closePath(); f.holes.push(b);
      const s = new THREE.Mesh(new THREE.CylinderGeometry(.2, .23, hoehe * .72, 20).translate(mx - feld / 2, hoehe * .36, .42), stein); s.castShadow = s.receiveShadow = true; g.add(s); const kap = new THREE.Mesh(new RoundedBoxGeometry(.62, .22, .62, 2, .05).translate(mx - feld / 2, hoehe * .73, .42), gold); g.add(kap); }
    const w = new THREE.Mesh(new THREE.ExtrudeGeometry(f, { depth: .5, bevelEnabled: true, bevelSize: .05, bevelThickness: .05, bevelSegments: 2, curveSegments: 20 }).translate(0, 0, -.5), stein); w.castShadow = w.receiveShadow = true;
    const h = new THREE.Mesh(new THREE.PlaneGeometry(laenge, hoehe * .84).translate(0, hoehe * .4, -.8), new THREE.MeshBasicMaterial({ map: (t => (t.repeat.set(n, 1), t.needsUpdate = true, t))(nische.clone()) })), sims = new THREE.Mesh(new RoundedBoxGeometry(laenge + .3, .34, .95, 2, .08).translate(0, hoehe, .06), stein), leiste = new THREE.Mesh(new RoundedBoxGeometry(laenge, .1, .2, 2, .04).translate(0, hoehe * .82, .1), gold);
    sims.castShadow = true; g.add(w, h, sims, leiste); S.add(g); return g;
  };
  const li = wand(L, 11, 7.4); li.position.set(-B / 2 - .5, 0, MITTE); li.rotation.y = Math.PI / 2; const re = wand(L, 11, 7.4); re.position.set(B / 2 + .5, 0, MITTE); re.rotation.y = -Math.PI / 2; const hi = wand(B + 1, 5, 7.4); hi.position.z = -16.5;

  /* Tonnengewölbe mit Kassetten, Stirnbogen über der Bühne */
  const kv = document.createElement('canvas'); kv.width = kv.height = 256; const y = kv.getContext('2d'); y.fillStyle = '#e6dcc4'; y.fillRect(0, 0, 256, 256); [['#b69866', 26], ['#efe7d3', 34], ['#c3a573', 52], ['#dccfb0', 60], ['#a88a57', 78], ['#e8ddc2', 84]].forEach(([f, m]) => { y.fillStyle = f; y.fillRect(m, m, 256 - 2 * m, 256 - 2 * m); }); y.fillStyle = '#f0dcae'; y.beginPath(); y.arc(128, 128, 22, 0, 7); y.fill();
  const kass = new THREE.CanvasTexture(kv); kass.colorSpace = THREE.SRGBColorSpace; kass.wrapS = kass.wrapT = THREE.RepeatWrapping; kass.repeat.set(12, 16); kass.anisotropy = 8;
  const gewoelbe = new THREE.Mesh(new THREE.CylinderGeometry(B / 2 + .5, B / 2 + .5, L, 72, 1, true, Math.PI / 2, Math.PI).rotateX(Math.PI / 2).scale(1, .62, 1).translate(0, 7.4, MITTE), new THREE.MeshStandardMaterial({ map: kass, roughness: .6, side: THREE.DoubleSide, emissive: '#a5783f', emissiveIntensity: .16, emissiveMap: kass })); S.add(gewoelbe);
  const stirn = new THREE.Mesh(new THREE.CircleGeometry(B / 2 + .5, 64, 0, Math.PI).scale(1, .62, 1).translate(0, 7.4, -16.4), stein); S.add(stirn);

  /* Bühne mit Vorhang, davor Stufen */
  const holz = new THREE.MeshStandardMaterial({ color: '#54301a', roughness: .42 }); [[11, .9, 3.4, -14.6], [11.5, .6, 4.1, -14.4], [12, .3, 4.8, -14.2]].forEach(([w, h, t, z]) => { const m = new THREE.Mesh(new RoundedBoxGeometry(w, h, t, 2, .04).translate(0, h / 2, z), holz); m.castShadow = m.receiveShadow = true; S.add(m); });
  const stoff = new THREE.PlaneGeometry(9.6, 5.6, 260, 1), sp = stoff.attributes.position; for (let i = 0; i < sp.count; i++) { const u = sp.getX(i); sp.setZ(i, Math.sin(u * 9) * .17 + Math.sin(u * 23) * .05); } stoff.computeVertexNormals();
  const vorhang = new THREE.Mesh(stoff, new THREE.MeshStandardMaterial({ color: '#6b3a22', roughness: .85, side: THREE.DoubleSide })); vorhang.position.set(0, 3.65, -15.5); vorhang.receiveShadow = true; S.add(vorhang);

  /* Kronleuchter */
  const kron = new THREE.Group(), kristall = new THREE.MeshPhysicalMaterial({ color: '#fff4dc', roughness: .08, metalness: 0, emissive: '#ffcf86', emissiveIntensity: 1.5 }), perlen = []; [[1.7, 0, 64], [1.25, .55, 48], [.8, 1.05, 32], [1.35, -.35, 48], [.85, -.75, 30], [.4, -1.1, 16]].forEach(([r, y, n]) => { const t = new THREE.Mesh(new THREE.TorusGeometry(r, .035, 8, 60).rotateX(Math.PI / 2).translate(0, y, 0), gold); kron.add(t); for (let i = 0; i < n; i++) { const w = i / n * Math.PI * 2; perlen.push([Math.cos(w) * r, y - .14, Math.sin(w) * r]); } });
  const pm2 = new THREE.InstancedMesh(new THREE.OctahedronGeometry(.075).scale(.8, 1.9, .8), kristall, perlen.length); perlen.forEach((p, i) => { D.position.set(...p); D.rotation.set(0, i, 0); D.scale.setScalar(1); D.updateMatrix(); pm2.setMatrixAt(i, D.matrix); }); kron.add(pm2, new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, 9).translate(0, 5.6, 0), gold)); kron.position.set(0, 8.9, -4.6); kron.scale.setScalar(1.25); S.add(kron);

  /* Möbel */
  const matt = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .62 }), beine = [[-.18, -.17], [.18, -.17], [-.18, .17], [.18, .17]];
  const stuhlG = mergeGeometries([kasten(.44, .08, .43, 0, .46, 0, '#e6d3b1', .035), kasten(.42, .5, .06, 0, .78, -.2, '#e6d3b1', .03), kasten(.46, .035, .07, 0, 1.03, -.2, '#a9803e', .015), ...beine.map(([a, b]) => farbig(new THREE.CylinderGeometry(.018, .013, .44, 6).translate(a, .22, b), '#a9803e'))]);
  const teller = (px, pz) => [farbig(new THREE.CylinderGeometry(.14, .1, .016, 22).translate(px, .765, pz), '#ffffff'), farbig(new THREE.CylinderGeometry(.03, .022, .12, 8).translate(px * 1 + (Math.abs(px) > .01 ? -Math.sign(px) * .1 : .12), .82, pz + .16), '#e8f0ee')];
  const profil = [[0, .76], [.88, .76], [.905, .74], [.92, .5], [.95, .2], [.985, .02]].map(p => new THREE.Vector2(...p)), rundG = mergeGeometries([farbig(new THREE.LatheGeometry(profil.reverse(), 56), '#fbf5e8'), ...zahl(10, i => teller(Math.sin(i / 10 * Math.PI * 2) * .7, Math.cos(i / 10 * Math.PI * 2) * .7)[0]), farbig(new THREE.CylinderGeometry(.05, .07, .32, 14).translate(0, .92, 0), '#c79a4e'), ...zahl(16, i => farbig(new THREE.IcosahedronGeometry(.075, 1).translate((zufall(i) - .5) * .34, 1.12 + zufall(i + 40) * .2, (zufall(i + 80) - .5) * .34), i % 3 ? '#fff8ec' : '#7d8f5a'))]);
  const tafelG = mergeGeometries([kasten(1.36, .74, 1.985, 0, .39, 0, '#fbf5e8', .015), ...zahl(6, i => teller((i % 2 ? 1 : -1) * .48, -.63 + Math.floor(i / 2) * .63)).flat(), farbig(new THREE.CylinderGeometry(.018, .03, .3, 10).translate(0, .9, .4), '#c79a4e'), farbig(new THREE.CylinderGeometry(.012, .012, .2, 8).translate(0, 1.14, .4), '#fffaf0'), ...zahl(9, i => farbig(new THREE.IcosahedronGeometry(.07, 1).translate((zufall(i) - .5) * .25, .82 + zufall(i + 9) * .13, -.45 + (zufall(i + 5) - .5) * .4), i % 3 ? '#fff8ec' : '#7d8f5a'))]);
  const satz = (g, n, art, lauf, hub) => { const m = new THREE.InstancedMesh(g, matt, n); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; S.add(m); return { m, n, art, lauf, hub, von: null, nach: null, warte: zahl(n, i => zufall(i + 11) * .42) }; };
  const saetze = [satz(rundG, RUND, 'rund', .75, .9), satz(tafelG, TAFEL, 'tafel', .75, .9), satz(stuhlG, STUEHLE, 'stuhl', .58, .55)];

  const fleck = document.createElement('canvas'); fleck.width = fleck.height = 64; const fk = fleck.getContext('2d'), rv = fk.createRadialGradient(32, 32, 4, 32, 32, 32); rv.addColorStop(0, 'rgba(30,14,2,.8)'); rv.addColorStop(.55, 'rgba(30,14,2,.42)'); rv.addColorStop(1, 'rgba(30,14,2,0)'); fk.fillStyle = rv; fk.fillRect(0, 0, 64, 64);
  const schattenMat = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(fleck), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
  [[saetze[0], 2.7, 2.7], [saetze[1], 2.1, 2.5], [saetze[2], .82, .82]].forEach(([s, a, b]) => { s.fleck = new THREE.InstancedMesh(new THREE.PlaneGeometry(a, b).rotateX(-Math.PI / 2), schattenMat, s.n); s.fleck.frustumCulled = false; s.fleck.renderOrder = 1; S.add(s.fleck); });

  let fertig = false, stand = 150, t = 1, maus = [0, 0], sm = [0, 0], vor = 0, laeuft = false, an = false, w = 1, h = 1;
  const weich = u => u * u * (3 - 2 * u), kurz = d => Math.atan2(Math.sin(d), Math.cos(d));
  const stelle = () => { for (const s of saetze) { for (let i = 0; i < s.n; i++) { const a = s.von[i], b = s.nach[i], u = weich(Math.min(1, Math.max(0, (t - s.warte[i]) / (1 - .42)))), gleich = a[0] === b[0] && a[2] === b[2];
      D.position.set(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u + (gleich ? 0 : Math.sin(u * Math.PI) * s.hub), a[2] + (b[2] - a[2]) * u); D.rotation.set(0, a[3] + kurz(b[3] - a[3]) * u, 0); const ha = a[4] ?? 1, hb = b[4] ?? 1; D.scale.set(1, ha + (hb - ha) * u, 1); D.updateMatrix(); s.m.setMatrixAt(i, D.matrix); const hoehe = D.position.y; D.position.y = .012; D.scale.setScalar(Math.max(.001, 1 - hoehe * 1.3) * (ha + (hb - ha) * u < .5 ? .001 : 1)); D.updateMatrix(); s.fleck.setMatrixAt(i, D.matrix); } s.fleck.instanceMatrix.needsUpdate = true; s.m.instanceMatrix.needsUpdate = true; } R.shadowMap.needsUpdate = true; };
  const lege = (n, sofort) => { for (const s of saetze) { const neu = zahl(s.n, plan[n][s.art]); if (sofort || !s.nach) s.von = neu; else if (t >= 1) s.von = s.nach; else { s.von = s.von.map((a, i) => { const b = s.nach[i], u = weich(Math.min(1, Math.max(0, (t - s.warte[i]) / .58))); return [0, 1, 2, 3, 4].map(k => { const p = a[k] ?? 1, q = b[k] ?? 1; return p + (q - p) * u; }); }); } s.nach = neu; } t = sofort ? 1 : 0; stand = n; stelle(); los(); };
  const kamera = () => { const hoch = w / h < .8, quer = h < 500; K.fov = hoch ? 66 : 47; K.position.set(sm[0] * 7, (hoch ? 9.6 : 8.6) - sm[1] * 1.6, hoch ? 23 : 22); K.lookAt(sm[0] * 1.5, hoch ? 2.4 : 2.6, -2); K.aspect = w / h; const versatz = hoch ? .17 : .17; K.setViewOffset(w, h, 0, h * versatz, w, h); K.updateProjectionMatrix(); };
  const bild = z => { if (!an) { laeuft = false; return; } const dt = Math.min(.05, (z - vor) / 1000 || 0); vor = z; if (t < 1) { t = Math.min(1, t + dt / 2.3); stelle(); } const vx = maus[0] - sm[0], vy = maus[1] - sm[1]; sm[0] += vx * .06; sm[1] += vy * .06; kamera(); R.render(S, K); if (t < 1 || Math.abs(vx) + Math.abs(vy) > .002) requestAnimationFrame(bild); else laeuft = false; };
  const los = () => { if (fertig && !laeuft && an) { laeuft = true; vor = performance.now(); requestAnimationFrame(bild); } };
  const messen = () => { w = canvas.clientWidth || 1; h = canvas.clientHeight || 1; R.setPixelRatio(Math.min(devicePixelRatio, opt.handy ? 1.75 : 2)); R.setSize(w, h, false); los(); };
  lege(150, true); messen(); kamera();
  const bereit = R.compileAsync(S, K).then(() => { R.shadowMap.needsUpdate = true; R.render(S, K); fertig = true; los(); });   // Shader vorab übersetzen, sonst steht die Seite beim ersten Bild
  return { bereit, stelle: lege, messen, maus: m => { maus = m; los(); }, zeige: v => { an = v; los(); }, get steht() { return !laeuft; }, stand: () => stand };
};

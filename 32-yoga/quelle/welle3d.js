// Matte Sieben · Kapitel P4 „Die Woche als Atemzug“: der Stundenplan in Echtzeit-3D.
// Wie im Storyboard-Panel 4 liegen die Tageszeiten als Bänder hintereinander (früh hinten, spät vorne),
// jedes Band ist eine Matte, die über die Woche (Mo links, So rechts) in Wellen läuft.
// Jede Stunde hebt ihre Matte an, je fordernder, desto höher. Darauf sitzt eine Perle, groß = fast voll.
// Die Apricot-Linie liegt als Atemlinie über den Kämmen und zeichnet sich beim Scrollen weiter.
import {
  BufferAttribute, BufferGeometry, CanvasTexture, CatmullRomCurve3, Color, DirectionalLight, DynamicDrawUsage, Group,
  InstancedBufferAttribute, InstancedMesh, Matrix4, Mesh, MeshBasicMaterial, MeshStandardMaterial, NeutralToneMapping,
  PCFShadowMap, PerspectiveCamera, PlaneGeometry, PMREMGenerator, Quaternion, Scene, ShadowMaterial, SphereGeometry,
  SRGBColorSpace, TubeGeometry, Vector3, WebGLRenderer,
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const D = 4;                       // Breite eines Tages
const WOCHE = 7 * D;
const ZEILEN = [                    // Tageszeit-Bänder: [Name, von, bis (Uhr)]
  ['Früh', 6, 8], ['Vormittag', 8, 10.1], ['Mittag', 10.1, 14], ['Nachmittag', 14, 18.5], ['Abend', 18.5, 20.5], ['Spät', 20.5, 23],
];
const ABST = 1.62;                 // Abstand der Bänder in der Tiefe
const BREIT = 1.04, DICK = 0.1, RUND = 0.045;
const zZeile = (r) => (r - (ZEILEN.length - 1) / 2) * ABST;
const klemme = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const weich = (x) => x * x * (3 - 2 * x);
const mix = (a, b, t) => a + (b - a) * t;
const stunde = (s) => { const [h, m] = s.split(':').map(Number); return h + m / 60; };
const ATEM = 10; // ein Atemzug = 10 s wie im Hero: 4 ein, 1,5 halten, 4,5 aus
const atem = (t) => { const p = (t % ATEM) / ATEM; if (p < 0.4) return 0.5 - 0.5 * Math.cos(Math.PI * p / 0.4); if (p < 0.55) return 1; return 0.5 + 0.5 * Math.cos(Math.PI * (p - 0.55) / 0.45); };

export function starte(o) {
  const { huelle, bahn, plan, stufe, ruhig } = o;
  const grob = matchMedia('(pointer: coarse)').matches;
  const klein = Math.min(innerWidth, innerHeight) < 600 || grob;

  /* ---------- Daten ---------- */
  const klassen = plan.map((k, i) => {
    const h = stunde(k[1]), r = ZEILEN.findIndex((z) => h >= z[1] && h < z[2]), [, von, bis] = ZEILEN[r];
    return {
      i, tag: k[0], h, zeile: r, x: (k[0] + 0.5 + ((h - (von + bis) / 2) / (bis - von)) * 0.5) * D, z: zZeile(r),
      A: 0.18 + 0.33 * stufe(i), sx: 0.3 * D + (k[4] / 90) * 0.35, r: 0.15 + 0.12 * (k[5] / 14), voll: k[5] >= 14,
      lift: 0, skal: 0, farbe: new Color('#fbfaf6'),
    };
  });
  const profil = ZEILEN.map((_, r) => klassen.filter((k) => k.zeile === r));
  const hoehe = (r, x) => { let s = 0.02; for (const k of profil[r]) { const d = (x - k.x) / k.sx; if (d * d < 24) s += k.A * Math.exp(-d * d / 2); } return s; };
  const steigung = (r, x) => (hoehe(r, x + 0.02) - hoehe(r, x - 0.02)) / 0.04;

  /* ---------- Renderer ---------- */
  const renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, klein ? 1.75 : 1.6));
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = NeutralToneMapping;
  renderer.setClearColor(0x000000, 0);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  const leinwand = renderer.domElement;
  leinwand.className = 'welle__leinwand';
  leinwand.setAttribute('aria-hidden', 'true');
  huelle.prepend(leinwand);

  const szene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  szene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  szene.environmentIntensity = 0.62;
  pmrem.dispose();
  const sonne = new DirectionalLight(0xfff1e2, 1.9);
  sonne.castShadow = true;
  {
    const s = sonne.shadow; s.mapSize.set(klein ? 1024 : 2048, klein ? 1024 : 2048); s.radius = klein ? 4 : 7; s.bias = -0.0008;
    Object.assign(s.camera, { left: -17, right: 17, top: 11, bottom: -11, near: 1, far: 60 });
  }
  szene.add(sonne, sonne.target);
  const kamera = new PerspectiveCamera(32, 1, 0.1, 140);

  /* ---------- Boden: nur Schatten, Tageslinien, heller Streifen unter dem Tag im Blick ---------- */
  const boden = new Mesh(new PlaneGeometry(WOCHE + 40, 40).rotateX(-Math.PI / 2), new ShadowMaterial({ color: 0x1e2a31, opacity: 0.1 }));
  boden.position.set(WOCHE / 2, 0, 0); boden.receiveShadow = true;
  szene.add(boden);
  const linienMat = new MeshBasicMaterial({ color: 0x1e2a31, transparent: true, opacity: 0.09, depthWrite: false, toneMapped: false });
  const tiefe = (ZEILEN.length - 1) * ABST + BREIT + 0.9;
  for (let t = 0; t <= 7; t++) { const l = new Mesh(new PlaneGeometry(0.018, tiefe).rotateX(-Math.PI / 2), linienMat); l.position.set(t * D, 0.002, 0); szene.add(l); }
  const lichtBild = document.createElement('canvas'); lichtBild.width = 64; lichtBild.height = 8;
  { const g = lichtBild.getContext('2d'), v = g.createLinearGradient(0, 0, 64, 0); v.addColorStop(0, 'rgba(255,255,255,0)'); v.addColorStop(0.5, 'rgba(255,255,255,1)'); v.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = v; g.fillRect(0, 0, 64, 8); }
  const lichtTex = new CanvasTexture(lichtBild); lichtTex.colorSpace = SRGBColorSpace;
  const streifen = new Mesh(new PlaneGeometry(D * 1.4, tiefe + 0.6).rotateX(-Math.PI / 2), new MeshBasicMaterial({ map: lichtTex, transparent: true, opacity: 0.55, depthWrite: false, toneMapped: false }));
  streifen.position.set(D / 2, 0.001, 0);
  szene.add(streifen);

  /* ---------- Matten: je Tageszeit ein Band mit weichem Querschnitt ---------- */
  // Querschnitt: abgerundetes Rechteck in der Ebene (u = quer zur Matte, v = Dicke)
  const ring = [];
  {
    const n = klein ? 3 : 5, hw = BREIT / 2 - RUND, hd = DICK / 2 - RUND;
    const ecke = (cx, cy, a0) => { for (let j = 0; j <= n; j++) { const a = a0 + (j / n) * Math.PI / 2; ring.push([cx + Math.cos(a) * RUND, cy + Math.sin(a) * RUND]); } };
    ecke(hw, hd, 0); ecke(-hw, hd, Math.PI / 2); ecke(-hw, -hd, Math.PI); ecke(hw, -hd, Math.PI * 1.5);
  }
  const X0 = -7, X1 = WOCHE + 7, schritt = klein ? 0.09 : 0.055;
  const nX = Math.ceil((X1 - X0) / schritt) + 1, nR = ring.length;
  const cMatte = [new Color('#f6f3ec'), new Color('#dfe6e9')], cApri = new Color('#eea578'), cTmp = new Color();
  const uni = { uFokus: { value: 0.5 * D }, uTinte: { value: new Color('#1e2a31') } };
  const matteMat = new MeshStandardMaterial({ vertexColors: true, roughness: 0.82, metalness: 0 });
  matteMat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, uni);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float aOben;\nvarying vec3 vLok;\nvarying float vOben;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvLok = position; vOben = aOben;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vLok;\nvarying float vOben;\nuniform float uFokus;\nuniform vec3 uTinte;')
      .replace('#include <color_fragment>', `#include <color_fragment>
        float dk = vLok.x / ${D.toFixed(1)}; float dw = fwidth(dk);
        float tag = (1.0 - smoothstep(0.0, 1.2 * dw, abs(fract(dk + 0.5) - 0.5))) * step(0.01, vLok.x) * step(vLok.x, ${(WOCHE - 0.01).toFixed(2)});
        float band = 1.0 - smoothstep(${(0.38 * D).toFixed(2)}, ${(0.52 * D).toFixed(2)}, abs(vLok.x - uFokus));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.0, 0.996, 0.988), band * 0.28);
        diffuseColor.rgb = mix(diffuseColor.rgb, uTinte, tag * vOben * 0.16);`);
  };
  const matten = new Group();
  const n = new Vector3(), tg = new Vector3();
  ZEILEN.forEach((_, r) => {
    const pos = new Float32Array((nX * nR + 2) * 3), col = new Float32Array((nX * nR + 2) * 3), oben = new Float32Array(nX * nR + 2), idx = [];
    const z0 = zZeile(r), basis = cMatte[r % 2];
    for (let i = 0; i < nX; i++) {
      const x = Math.min(X1, X0 + i * schritt), y = hoehe(r, x) + DICK / 2, m = steigung(r, x);
      tg.set(1, m, 0).normalize(); n.set(-m, 1, 0).normalize();
      const t = weich(klemme((y - 0.45) / 1.15));
      cTmp.copy(basis).lerp(cApri, t * 0.72);
      ring.forEach(([u, v], j) => {
        const k = i * nR + j;
        pos.set([x + n.x * v, y + n.y * v, z0 + u], k * 3);
        col.set([cTmp.r, cTmp.g, cTmp.b], k * 3);
        oben[k] = v > DICK / 2 - RUND - 0.001 ? 1 : 0;
      });
    }
    for (let i = 0; i < nX - 1; i++) for (let j = 0; j < nR; j++) {
      const a = i * nR + j, b = i * nR + (j + 1) % nR, c = a + nR, d = b + nR;
      idx.push(a, c, b, b, c, d);
    }
    // Stirnseiten zu
    const s0 = nX * nR, s1 = s0 + 1;
    pos.set([X0, hoehe(r, X0) + DICK / 2, z0], s0 * 3); pos.set([X1, hoehe(r, X1) + DICK / 2, z0], s1 * 3);
    col.set([basis.r, basis.g, basis.b], s0 * 3); col.set([basis.r, basis.g, basis.b], s1 * 3);
    for (let j = 0; j < nR; j++) { idx.push(s0, j, (j + 1) % nR); idx.push(s1, (nX - 1) * nR + (j + 1) % nR, (nX - 1) * nR + j); }
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(pos, 3));
    g.setAttribute('color', new BufferAttribute(col, 3));
    g.setAttribute('aOben', new BufferAttribute(oben, 1));
    g.setIndex(idx);
    g.computeVertexNormals();
    const matte = new Mesh(g, matteMat);
    matte.castShadow = true;
    matten.add(matte);
  });
  szene.add(matten);

  /* ---------- Atemlinie über den Kämmen ---------- */
  const kamm = [];
  {
    const roh = [];
    for (let x = -1.2; x <= WOCHE + 1.2; x += 0.1) {
      let sw = 0, sz = 0, sy = 0;
      ZEILEN.forEach((_, r) => { const h = hoehe(r, x), w = Math.exp(h * 4.2); sw += w; sz += w * zZeile(r); sy += w * h; });
      roh.push([x, sz / sw, sy / sw]);
    }
    const nn = 22;
    for (let i = 0; i < roh.length; i++) {
      let z = 0, y = 0, m = 0;
      for (let j = -nn; j <= nn; j++) { const q = roh[i + j]; if (q) { const w = 1 - Math.abs(j) / (nn + 1); z += q[1] * w; y += q[2] * w; m += w; } }
      kamm.push(new Vector3(roh[i][0], y / m + DICK + 0.09, z / m));
    }
  }
  const SEG = klein ? 600 : 1000, RAD = 6;
  const linieGeo = new TubeGeometry(new CatmullRomCurve3(kamm), SEG, klein ? 0.034 : 0.026, RAD, false);
  const linie = new Mesh(linieGeo, new MeshBasicMaterial({ color: '#e2874f', toneMapped: false }));
  linie.castShadow = true;
  matten.add(linie);
  const LINIE_N = linieGeo.index.count;

  /* ---------- Perlen + Kontaktschatten ---------- */
  const perlen = new InstancedMesh(new SphereGeometry(1, klein ? 24 : 36, klein ? 16 : 24), new MeshStandardMaterial({ roughness: 0.32, metalness: 0 }), klassen.length);
  perlen.instanceMatrix.setUsage(DynamicDrawUsage);
  perlen.instanceColor = new InstancedBufferAttribute(new Float32Array(klassen.length * 3), 3).setUsage(DynamicDrawUsage);
  perlen.castShadow = true;
  perlen.frustumCulled = false;
  const blobBild = document.createElement('canvas'); blobBild.width = blobBild.height = 64;
  { const g = blobBild.getContext('2d'), v = g.createRadialGradient(32, 32, 0, 32, 32, 32); v.addColorStop(0, 'rgba(30,42,49,.5)'); v.addColorStop(0.4, 'rgba(30,42,49,.18)'); v.addColorStop(1, 'rgba(30,42,49,0)'); g.fillStyle = v; g.fillRect(0, 0, 64, 64); }
  const blobTex = new CanvasTexture(blobBild); blobTex.colorSpace = SRGBColorSpace;
  const blobs = new InstancedMesh(new PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new MeshBasicMaterial({ map: blobTex, transparent: true, depthWrite: false, toneMapped: false }), klassen.length);
  blobs.instanceMatrix.setUsage(DynamicDrawUsage);
  blobs.frustumCulled = false;
  const oben = new Vector3(0, 1, 0), mat = new Matrix4(), v3 = new Vector3(), sk = new Vector3(), quat0 = new Quaternion();
  klassen.forEach((k) => {
    k.y = hoehe(k.zeile, k.x) + DICK;
    const m = steigung(k.zeile, k.x);
    k.quat = new Quaternion().setFromUnitVectors(oben, new Vector3(-m, 1, 0).normalize());
  });
  szene.add(perlen, blobs);

  /* ---------- HTML-Beschriftungen ---------- */
  const marken = o.marken;
  const schilder = klassen.map((k) => { const s = document.createElement('span'); s.className = 'perlschild'; s.textContent = o.schild(k.i); marken.append(s); return s; });
  const zeilenSchilder = ZEILEN.map(([name], r) => { const s = document.createElement('span'); s.className = 'zeitschild'; s.textContent = name; marken.append(s); return s; });
  const tipp = document.createElement('div'); tipp.className = 'perltipp'; marken.append(tipp);

  /* ---------- Kamera am Scrollstand ---------- */
  let B = 1, H = 1, q = 1, rOben = 0, rUnten = 1;
  const groesse = () => {
    B = huelle.clientWidth; H = huelle.clientHeight;
    renderer.setSize(B, H, false);
    kamera.aspect = B / H; kamera.updateProjectionMatrix();
    const h0 = huelle.getBoundingClientRect().top;
    rOben = o.oben ? o.oben.getBoundingClientRect().bottom - h0 + 8 : 0;
    rUnten = o.unten ? o.unten.getBoundingClientRect().top - h0 - 8 : H;
    q = weich(klemme((kamera.aspect - 0.62) / (1.55 - 0.62)));
  };
  // quer: flacher Überflug, rund 3,5 Tage im Bild · hoch: näher und steiler, rund 2 Tage · flach: Handy quer, wenig Höhe
  const KAM = {
    quer: { fov: 27, sicht: 1.95, pos: [-0.7, 10.2, 17.5], ziel: [0, 1.25, 1.1] },
    hoch: { fov: 44, sicht: 1.0, pos: [0, 11.6, 11.6], ziel: [0, 0.5, -0.4] },
    flach: { fov: 34, sicht: 2.9, pos: [-0.5, 15.5, 13], ziel: [0, 3.7, 1.6] },
  };
  const blick = new Vector3();
  const setzeKamera = (T) => {
    const A = H < 460 && q > 0.9 ? KAM.flach : KAM.quer, Bk = KAM.hoch, m = (a, b) => mix(b, a, q);
    const fov = m(A.fov, Bk.fov);
    if (Math.abs(kamera.fov - fov) > 1e-4) { kamera.fov = fov; kamera.updateProjectionMatrix(); }
    const a = m(A.sicht, Bk.sicht) * D, cx = mix(a, WOCHE - a, T);
    kamera.position.set(cx + m(A.pos[0], Bk.pos[0]), m(A.pos[1], Bk.pos[1]) * (1 - 0.5 * tauch), m(A.pos[2], Bk.pos[2]) * (1 - 0.3 * tauch));
    blick.set(cx + m(A.ziel[0], Bk.ziel[0]), m(A.ziel[1], Bk.ziel[1]), m(A.ziel[2], Bk.ziel[2]));
    kamera.lookAt(blick);
    sonne.position.set(cx - 8, 10, -5); sonne.target.position.set(cx, 0, 0.5);
  };

  /* ---------- Zustand ---------- */
  // Nachlauf: letzte Strecke der Bahn, in der das nächste Kapitel über die Bühne steigt und die Kamera abtaucht
  const NACH = +bahn.dataset.nachlauf || 0, wegVon = (r) => r.height - innerHeight * (1 + NACH);
  let tauch = 0, ziel = 0, T = 0, sichtbar = false, auf = ruhig ? 1 : 0, gestartet = false, vorher = performance.now(), hover = -1, fokus = -1;
  const lies = () => {
    const r = bahn.getBoundingClientRect(), weg = wegVon(r);
    ziel = weg > 0 ? klemme(-r.top / weg) : 0;
    tauch = NACH && !ruhig ? weich(klemme((-r.top - weg) / (innerHeight * NACH))) : 0;
    sichtbar = r.top < innerHeight + 60 && r.bottom > -60; if (sichtbar) gestartet = true;
    if (ruhig) ziel = Math.round(ziel * 6) / 6;
  };
  addEventListener('scroll', lies, { passive: true });
  addEventListener('resize', lies);
  new ResizeObserver(() => { groesse(); lies(); }).observe(huelle);
  groesse(); lies(); T = ziel;

  const proj = (x, y, z) => { v3.set(x, y, z).project(kamera); return [(v3.x * 0.5 + 0.5) * B, (-v3.y * 0.5 + 0.5) * H, v3.z < 1]; };
  const bild = [];
  const naechste = (px, py, max) => {
    let best = -1, bd = max * max;
    klassen.forEach((k, i) => { if (!o.passt(i) || !bild[i]) return; const [x, y] = bild[i]; const d = (x - px) ** 2 + (y - py) ** 2; if (d < bd) { bd = d; best = i; } });
    return best;
  };
  const punktVon = (e) => { const r = huelle.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  huelle.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    const [x, y] = punktVon(e); hover = naechste(x, y, 28);
    huelle.style.cursor = hover >= 0 ? 'pointer' : '';
  });
  huelle.addEventListener('pointerleave', () => { hover = -1; huelle.style.cursor = ''; });
  huelle.addEventListener('click', (e) => { const [x, y] = punktVon(e); const i = naechste(x, y, grob ? 36 : 30); o.waehle(i >= 0 ? i : null); });

  const C = { kreide: new Color('#fdfcf9'), voll: new Color('#34434c'), apri: new Color('#e2874f'), treffer: new Color('#f0a06c'), aus: new Color('#d3dbdf') };
  const zielFarbe = new Color();

  function bilde(jetzt) {
    requestAnimationFrame(bilde);
    const dt = Math.min(0.1, (jetzt - vorher) / 1000); vorher = jetzt;
    if (!sichtbar || document.hidden) return;
    const t = jetzt / 1000;
    if (gestartet && auf < 1) auf = Math.min(1, auf + dt / 1.9);
    T = ruhig ? ziel : T + (ziel - T) * (1 - Math.exp(-dt * 6));
    if (Math.abs(ziel - T) < 0.0003) T = ziel;
    setzeKamera(T);

    // Tag im Blick wandert von Mo bis So mit
    const fx = mix(0.5, 6.5, T) * D, tag = klemme(Math.round(mix(0, 6, T)), 0, 6);
    uni.uFokus.value += ((tag + 0.5) * D - uni.uFokus.value) * (ruhig ? 1 : 1 - Math.exp(-dt * 8));
    streifen.position.x = uni.uFokus.value;
    if (tag !== fokus) { fokus = tag; o.tag(tag); }

    // Aufbau beim ersten Blick, danach atmet die Woche leise mit (10-s-Atemzug wie im Hero)
    const S = mix(0.03, 1, weich(auf)) * (ruhig ? 1 : 1 + 0.05 * (atem(t) - 0.5));
    matten.scale.y = S;
    const anteil = ruhig ? 1 : klemme((fx + 2.4 * D) / (WOCHE + 1)) * weich(klemme(auf * 1.4 - 0.3));
    linieGeo.setDrawRange(0, Math.floor(LINIE_N * anteil / (RAD * 6)) * RAD * 6);

    const filter = o.filterAktiv(), aktiv = o.aktiv(), g = ruhig ? 1 : 1 - Math.exp(-dt * 7);
    klassen.forEach((k, i) => {
      const passt = o.passt(i);
      const da = weich(klemme(auf * 1.9 - 0.45 - k.tag * 0.06));
      let zs = passt ? (filter ? 1.14 : 1) : 0.5, zl = passt ? (filter ? 0.32 : 0) : -k.r * 0.5;
      if (i === aktiv) { zs = 1.32; zl = Math.max(zl, 0.2); } else if (i === hover) zs *= 1.2;
      if (i === aktiv) zielFarbe.copy(C.apri); else if (!passt) zielFarbe.copy(C.aus); else if (filter) zielFarbe.copy(C.treffer); else zielFarbe.copy(k.voll ? C.voll : C.kreide);
      k.skal += (zs - k.skal) * g; k.lift += (zl - k.lift) * g; k.farbe.lerp(zielFarbe, g);
      const r = k.r * k.skal * da, y = k.y * S + r * 0.9 + k.lift;
      k.py = y; k.pr = r;
      mat.compose(v3.set(k.x, y, k.z), quat0, sk.set(r, r, r)); perlen.setMatrixAt(i, mat);
      perlen.setColorAt(i, k.farbe);
      const b = r * 2.6 * (1 + Math.max(0, k.lift) * 1.2) * (da > 0.01 ? 1 : 0);
      mat.compose(v3.set(k.x, k.y * S + 0.004, k.z), k.quat, sk.set(b, 1, b)); blobs.setMatrixAt(i, mat);
    });
    perlen.instanceMatrix.needsUpdate = blobs.instanceMatrix.needsUpdate = perlen.instanceColor.needsUpdate = true;
    renderer.render(szene, kamera);

    // Beschriftungen: Perlen des Tages im Blick + gewählte Perle; Tageszeiten am linken Rand
    const liste = [], kugeln = [];
    klassen.forEach((k, i) => {
      const p = proj(k.x, k.py, k.z), pr = proj(k.x, k.py + k.pr, k.z);
      bild[i] = p[2] && p[0] > -40 && p[0] < B + 40 && p[1] > rOben && p[1] < rUnten ? p : null;
      if (bild[i]) { const rp = Math.abs(p[1] - pr[1]) + 4; kugeln.push([p[0] - rp, p[1] - rp, p[0] + rp, p[1] + rp]); }
      if (bild[i] && o.passt(i) && auf > 0.85 && (k.tag === tag || i === aktiv) && pr[1] - 36 > rOben && p[1] < rUnten) liste.push([i, p[0], pr[1] - 7]);
      else schilder[i].classList.remove('an', 'aktiv');
    });
    // Schilder über die Perle; ist dort belegt, rechts daneben; sonst weglassen (Tooltip/Karte zeigen alles)
    liste.sort((a, b) => (b[0] === aktiv) - (a[0] === aktiv) || a[2] - b[2]);
    const gesetzt = [], frei = (r) => !gesetzt.some((g) => r[0] < g[2] && r[2] > g[0] && r[1] < g[3] && r[3] > g[1]);
    for (const [i, x, y] of liste) {
      const s = schilder[i], w = s.offsetWidth || 110, h = 27, k = klassen[i], rp = Math.abs(proj(k.x, k.py, k.z)[1] - y - 7);
      let r = [klemme(x - w / 2, 6, B - w - 6), y - h, 0, y]; r[2] = r[0] + w;
      if (!frei(r) && i !== aktiv) { r = [x + rp + 10, y + rp + 7 - h / 2, 0, y + rp + 7 + h / 2]; r[2] = r[0] + w; if (r[2] > B - 6 || !frei(r)) r = null; }
      s.classList.toggle('an', !!r); s.classList.toggle('aktiv', i === aktiv);
      if (r) { s.style.transform = `translate(${Math.round(r[0])}px,${Math.round(r[1])}px)`; gesetzt.push([r[0] - 3, r[1] - 3, r[2] + 3, r[3] + 3]); }
    }
    const lx = B < 600 ? 14 : Math.min(B * 0.05, 72);
    const belegt = gesetzt.slice();
    belegt.push(...kugeln);
    let zLetzt = -99;
    zeilenSchilder.forEach((s, r) => {
      const z = zZeile(r), a = proj(fx - 60, 0, z), b = proj(fx + 60, 0, z), u = klemme((lx - a[0]) / (b[0] - a[0] || 1)), x = mix(fx - 60, fx + 60, u);
      const y = proj(x, hoehe(r, x) * S + DICK, z)[1];
      const w = s.offsetWidth || 90, y0 = y + 6;
      const an = auf > 0.6 && y0 > rOben + 4 && y0 + 20 < rUnten && y0 - zLetzt > 22 && !belegt.some((b) => lx < b[2] && lx + w > b[0] && y0 < b[3] && y0 + 18 > b[1]);
      s.classList.toggle('an', an); if (an) { s.style.transform = `translate(${Math.round(lx)}px,${Math.round(y0)}px)`; zLetzt = y0; }
    });
    if (hover >= 0 && bild[hover]) {
      tipp.textContent = o.tipp(hover); tipp.classList.add('an');
      const [x, y] = bild[hover], w = tipp.offsetWidth;
      tipp.style.transform = `translate(${Math.round(klemme(x + 20, 8, B - w - 8))}px,${Math.round(y + 16)}px)`;
    } else tipp.classList.remove('an');
  }
  requestAnimationFrame(bilde);

  return {
    zuTag(tag) {
      const r = bahn.getBoundingClientRect(), weg = wegVon(r), top = scrollY + r.top + (tag / 6) * weg + 2;
      scrollTo({ top, behavior: ruhig ? 'auto' : 'smooth' });
    },
  };
}

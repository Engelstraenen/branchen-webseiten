/*
 * 3D-Darstellung mit three.js. Ein WebGL-Kontext zeichnet Bühne, Nahansicht und Ofenbilder;
 * das Ergebnis wird jeweils in ein normales 2D-Canvas kopiert.
 */
import * as T from '../vendor/three-r188.min.js';
import { FARBEN } from './daten.js?v=6';
import { Sauna, umgebung, baueOfen, tafelFuer } from './sauna3d.js?v=6';
import { grundriss } from './flaeche.js?v=6';
import { kameraAusWerten } from './kamera.js?v=6';

const RAD = Math.PI / 180;
export { tafelFuer };

function band(punkte, breite, mat, y, gestrichelt = 0) {
  const pos = [];
  const n = punkte.length;
  const mitte = punkte.reduce((s, p) => [s[0] + p[0] / n, s[1] + p[1] / n], [0, 0]);
  const quad = (a, b, c, d) => [a, b, c, a, c, d].forEach((p) => pos.push(p[0], y, p[1]));
  punkte.forEach((a, i) => {
    const b = punkte[(i + 1) % n];
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l];
    let q = [-u[1], u[0]];
    if (q[0] * (a[0] - mitte[0]) + q[1] * (a[1] - mitte[1]) < 0) q = [-q[0], -q[1]];
    const h = breite / 2;
    const stueck = (s, e) => {
      const p = (t, v) => [a[0] + u[0] * t + q[0] * v, a[1] + u[1] * t + q[1] * v];
      quad(p(s, -h), p(e, -h), p(e, h), p(s, h));
    };
    if (!gestrichelt) stueck(-h, l + h);
    else {
      const m = Math.max(1, Math.round(l / gestrichelt / 2 - 0.5)), d = l / (2 * m + 1);
      for (let k = 0; k <= m; k++) stueck(k * 2 * d, (k * 2 + 1) * d);
    }
  });
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  return new T.Mesh(g, mat);
}

function vieleck(punkte, hoehe, mat) {
  const f = new T.Shape();
  punkte.forEach(([x, z], i) => (i ? f.lineTo(x, -z) : f.moveTo(x, -z)));
  const g = hoehe ? new T.ExtrudeGeometry(f, { depth: hoehe, bevelEnabled: false }) : new T.ShapeGeometry(f);
  g.rotateX(-Math.PI / 2);
  const m = new T.Mesh(g, mat);
  m.castShadow = hoehe > 0;
  m.receiveShadow = true;
  return m;
}

/* Weicher Kontaktschatten in der Form des Grundrisses. shadowBlur statt filter, weil Safari den Canvas-Filter nicht kennt. */
function kontaktSchatten(ctx, punkte, seite) {
  const n = ctx.canvas.width, k = n / seite;
  ctx.clearRect(0, 0, n, n);
  ctx.save();
  ctx.shadowColor = '#000';
  ctx.shadowBlur = n * 0.09;
  ctx.shadowOffsetX = n * 2;
  ctx.beginPath();
  punkte.forEach(([x, z]) => ctx.lineTo(n / 2 + x * k - n * 2, n / 2 + z * k));
  ctx.fill();
  ctx.restore();
}

function rasterTextur() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const x = c.getContext('2d');
  x.fillStyle = '#fff'; x.fillRect(0, 0, 256, 256);
  x.fillStyle = '#cfccc5'; x.fillRect(0, 0, 256, 2.4); x.fillRect(0, 0, 2.4, 256);
  const t = new T.CanvasTexture(c);
  t.wrapS = t.wrapT = T.RepeatWrapping;
  t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

export class Raum {
  constructor() {
    this.r = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    this.r.outputColorSpace = T.SRGBColorSpace;
    this.r.toneMapping = T.NeutralToneMapping;
    this.r.shadowMap.enabled = true;
    this.r.shadowMap.type = T.PCFShadowMap;
    this.r.setPixelRatio(1);
    this.r.setScissorTest(true);
    this.gross = [0, 0];

    this.szene = new T.Scene();
    this.szene.environment = umgebung(this.r);
    this.kamera = new T.PerspectiveCamera(30, 1, 0.5, 200);
    this.nahKamera = new T.PerspectiveCamera(26, 1, 0.5, 60);
    this.nahWinkel = -32;

    this.boden = new T.Group();
    this.umfeld = new T.Group();
    this.linien = new T.Group();
    this.sauna = new Sauna();
    this.boden.add(this.umfeld, this.linien, this.sauna.gruppe);
    this.szene.add(this.boden);

    this.sonne = new T.DirectionalLight('#fffaf3', 3);
    this.sonne.castShadow = true;
    this.sonne.shadow.mapSize.set(2048, 2048);
    this.sonne.shadow.bias = -0.0004;
    this.sonne.shadow.normalBias = 0.02;
    this.sonne.shadow.radius = 5;
    this.himmel = new T.HemisphereLight('#f4f6fa', '#c4c0ba', 1);
    this.szene.add(this.sonne, this.sonne.target, this.himmel);

    const flach = (mat, y) => {
      const m = new T.Mesh(new T.PlaneGeometry(80, 80), mat);
      m.rotation.x = -Math.PI / 2;
      m.position.y = y;
      m.receiveShadow = true;
      return m;
    };
    this.schattenboden = flach(new T.ShadowMaterial({ transparent: true, opacity: 0.4 }), 0.002);
    this.boden.add(this.schattenboden);
    this.kontaktCtx = Object.assign(document.createElement('canvas'), { width: 128, height: 128 }).getContext('2d');
    this.kontaktMap = new T.CanvasTexture(this.kontaktCtx.canvas);
    this.kontakt = new T.Mesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ map: this.kontaktMap, transparent: true, depthWrite: false, toneMapped: false }));
    this.kontakt.rotation.x = -Math.PI / 2;
    this.sauna.gruppe.parent.add(this.kontakt);

    const papier = new T.MeshStandardMaterial({ color: '#c3c1bd', roughness: 1, envMapIntensity: 0.4 });
    this.matModell = new T.MeshStandardMaterial({ color: '#d3d1cd', roughness: 1, envMapIntensity: 0.4 });
    this.matWasser = new T.MeshStandardMaterial({ color: '#a9b1b2', roughness: 0.25, envMapIntensity: 0.6 });
    papier.map = rasterTextur();
    papier.map.repeat.set(80, 80);
    this.papierboden = flach(papier, -0.01);
    this.matFrei = new T.MeshStandardMaterial({ color: '#d2d0cc', roughness: 1, envMapIntensity: 0.4 });

    const linie = (farbe, deck = 1) => new T.MeshBasicMaterial({ color: farbe, transparent: true, opacity: deck, side: T.DoubleSide, toneMapped: false, depthWrite: false });
    this.matRiss = linie(FARBEN.akzent);
    this.matHof = linie('#ffffff', 0.85);
    this.matGrenze = linie('#1c1b1d', 0.55);
    this.matNein = linie(FARBEN.akzent, 0.28);
    this.v = new T.Vector3();
    this.strahl = new T.Raycaster();
  }

  setzeOrt(ort, aufnahme) {
    this.ort = ort;
    this.aufnahme = aufnahme;
    this.flaeche = aufnahme.flaeche ?? ort.flaeche;
    this.umfeld.traverse((o) => o.geometry?.dispose());
    this.umfeld.clear();
    if (!aufnahme.foto) {
      this.umfeld.add(this.papierboden);
      const f = vieleck(this.flaeche.punkte, 0, this.matFrei);
      f.position.y = -0.004;
      this.umfeld.add(f);
      for (const u of aufnahme.umfeld ?? ort.umfeld) this.umfeld.add(vieleck(u.punkte, u.hoehe, u.wasser ? this.matWasser : this.matModell));
    }
    this.schattenboden.visible = Boolean(aufnahme.foto);
    this.matGrenze.color.set(aufnahme.foto && aufnahme.ton === 'dunkel' ? '#ffffff' : '#1c1b1d');
    this.#linien();
    this.werteAnwenden();
  }

  /* nach jeder Änderung an kamera/licht aufrufen */
  werteAnwenden() {
    const a = this.aufnahme;
    const k = kameraAusWerten(a.kamera, [a.breite, a.hoehe]);
    this.kamera.fov = k.fov;
    this.kamera.aspect = a.breite / a.hoehe;
    this.kamera.position.set(...k.ort);
    this.kamera.rotation.set(-k.neigung, 0, 0);
    this.kamera.updateMatrixWorld(true);
    this.boden.rotation.y = a.kamera.drehung * RAD;
    this.boden.updateMatrixWorld(true);
    const l = a.licht, ri = l.richtung * RAD, ho = l.hoehe * RAD;
    this.sonnenRichtung = [Math.sin(ri) * Math.cos(ho), Math.sin(ho), -Math.cos(ri) * Math.cos(ho)];
    this.schattenboden.material.opacity = l.schatten;
    this.schattenboden.material.color.set(l.schattenfarbe);
  }

  #licht(richtung, staerke, himmel, weite, ziel) {
    this.sonne.position.set(...richtung).multiplyScalar(18).add(ziel);
    this.sonne.target.position.copy(ziel);
    this.sonne.target.updateMatrixWorld();
    this.sonne.intensity = 2.1 * staerke;
    this.himmel.intensity = 1.15 * himmel;
    this.szene.environmentIntensity = 0.6 * himmel;
    const c = this.sonne.shadow.camera;
    if (c.right !== weite) {
      Object.assign(c, { left: -weite, right: weite, top: weite, bottom: -weite, near: 1, far: 40 });
      c.updateProjectionMatrix();
    }
  }

  setzeWahl(wahl) {
    this.sauna.baue(wahl);
    if (wahl.modell !== this.wahl?.modell) this.nahWinkel = wahl.modell === 'eck' ? 36 : -32; // Glasfront zeigen
    this.wahl = wahl;
    const g = wahl.groesse;
    const seite = Math.max(g.b, g.t) * 1.5;
    this.kontakt.scale.set(seite, seite, 1);
    kontaktSchatten(this.kontaktCtx, grundriss(wahl.modell, g), seite);
    this.kontaktMap.needsUpdate = true;
    this.#linien();
  }

  #linien() {
    this.linien.traverse((o) => o.geometry?.dispose());
    this.linien.clear();
    if (!this.flaeche) return;
    this.linien.add(band(this.flaeche.punkte, 0.03, this.matGrenze, 0.006, 0.16));
    this.riss = new T.Group();
    if (this.wahl) {
      const a = this.ort.wandabstand;
      const g = this.wahl.groesse;
      const p = grundriss(this.wahl.modell, g).map(([x, z]) => [x * (1 + (2 * a) / g.b), z * (1 + (2 * a) / g.t)]);
      if (this.aufnahme.foto) this.riss.add(band(p, 0.1, this.matHof, 0.01)); // heller Hof, damit die Linie auf Rasen zu sehen ist
      this.riss.add(band(p, 0.045, this.matRiss, 0.012));
      this.nein = vieleck(p, 0, this.matNein);
      this.nein.position.y = 0.01;
      this.nein.receiveShadow = false;
      this.riss.add(this.nein);
    }
    this.linien.add(this.riss);
  }

  setzeLage(lage, hoehe, passt) {
    this.sauna.gruppe.position.set(lage.x, hoehe, lage.z);
    this.sauna.gruppe.rotation.y = lage.drehung * RAD;
    this.kontakt.position.set(lage.x, 0.004, lage.z);
    this.kontakt.rotation.set(-Math.PI / 2, 0, lage.drehung * RAD);
    this.kontakt.material.opacity = 0.62 * Math.max(0, 1 - hoehe * 1.4);
    this.riss.position.set(lage.x, 0, lage.z);
    this.riss.rotation.y = lage.drehung * RAD;
    if (this.nein) this.nein.visible = !passt;
    this.boden.updateMatrixWorld(true);
  }

  ausschnitt(foto, sw, sh) {
    this.sicht = [sw, sh];
    this.kamera.setViewOffset(foto.b, foto.h, foto.x, foto.y, sw, sh);
  }

  /* Bodenkoordinaten → Pixel in der Bühne */
  projiziere([x, y, z]) {
    this.v.set(x, y, z).applyMatrix4(this.boden.matrixWorld).project(this.kamera);
    return [((this.v.x + 1) / 2) * this.sicht[0], ((1 - this.v.y) / 2) * this.sicht[1]];
  }

  /* Pixel → Bodenkoordinaten in der Höhe y */
  aufBoden(px, py, y = 0) {
    this.strahl.setFromCamera(new T.Vector2((px / this.sicht[0]) * 2 - 1, 1 - (py / this.sicht[1]) * 2), this.kamera);
    const t = this.strahl.ray.intersectPlane(new T.Plane(new T.Vector3(0, 1, 0), -y), this.v);
    if (!t) return null;
    this.boden.worldToLocal(t);
    return [t.x, t.z];
  }

  #male(ctx, szene, kamera) {
    const { width: w, height: h } = ctx.canvas;
    if (!w || !h) return;
    if (w > this.gross[0] || h > this.gross[1]) {
      this.gross = [Math.max(w, this.gross[0]), Math.max(h, this.gross[1])];
      this.r.setSize(...this.gross, false);
    }
    const y = this.gross[1] - h;
    this.r.setViewport(0, y, w, h);
    this.r.setScissor(0, y, w, h);
    this.r.render(szene, kamera);
    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(this.r.domElement, 0, 0, w, h, 0, 0, w, h);
  }

  zeichne(ctx, sichtbar) {
    const l = this.aufnahme.licht;
    this.v.set(0, 0, 0).applyMatrix4(this.boden.matrixWorld);
    this.#licht(this.sonnenRichtung, l.staerke, l.himmel, 8, this.v.clone());
    this.sauna.gruppe.visible = this.kontakt.visible = sichtbar;
    this.#male(ctx, this.szene, this.kamera);
  }

  /* Sauna allein, ohne Umgebung, auf dem Papier der Seite */
  zeichneNah(ctx) {
    const s = this.sauna.gruppe, alt = { p: s.position.clone(), r: s.rotation.y, b: this.boden.rotation.y, l: this.linien.visible, sb: this.schattenboden.visible, sf: this.schattenboden.material.color.clone(), so: this.schattenboden.material.opacity };
    s.position.set(0, 0, 0); s.rotation.y = 0; s.visible = true;
    this.boden.rotation.y = 0;
    this.umfeld.visible = this.linien.visible = false;
    this.schattenboden.visible = true;
    this.schattenboden.material.color.set('#1c1b1d');
    this.schattenboden.material.opacity = 0.2;
    const kp = this.kontakt.position.clone(), kr = this.kontakt.rotation.z, ko = this.kontakt.material.opacity;
    this.kontakt.position.set(0, 0.004, 0); this.kontakt.rotation.z = 0; this.kontakt.material.opacity = 0.5; this.kontakt.visible = true;

    const g = this.wahl.groesse, rohr = this.wahl.ofen === 'holz' ? 0.5 : 0;
    const k = this.nahKamera, seiten = ctx.canvas.width / ctx.canvas.height;
    const hoch = g.h + rohr, diag = Math.hypot(g.b, g.t);
    const halb = Math.tan((k.fov * RAD) / 2);
    const weit = Math.max((hoch * 0.62) / halb, (diag * 0.56) / (halb * seiten)) + diag * 0.4;
    const w = this.nahWinkel * RAD, n = 13 * RAD, ziel = new T.Vector3(0, hoch * 0.47, 0);
    k.aspect = seiten;
    k.position.set(Math.sin(w) * Math.cos(n) * weit, ziel.y + Math.sin(n) * weit, Math.cos(w) * Math.cos(n) * weit);
    k.lookAt(ziel);
    k.updateProjectionMatrix();
    const lw = (this.nahWinkel - 48) * RAD;
    this.#licht([Math.sin(lw) * 0.7, 0.72, Math.cos(lw) * 0.7], 0.95, 1.05, 4.2, new T.Vector3());
    this.#male(ctx, this.szene, k);

    s.position.copy(alt.p); s.rotation.y = alt.r;
    this.boden.rotation.y = alt.b;
    this.umfeld.visible = true; this.linien.visible = alt.l;
    this.schattenboden.visible = alt.sb;
    this.schattenboden.material.color.copy(alt.sf);
    this.schattenboden.material.opacity = alt.so;
    this.kontakt.position.copy(kp); this.kontakt.rotation.z = kr; this.kontakt.material.opacity = ko;
    this.boden.updateMatrixWorld(true);
  }

  /* Produktbild eines Ofens für die Auswahlkarte */
  zeichneOfen(ctx, art) {
    const s = new T.Scene(), o = baueOfen(art, { rohr: 0.7 });
    s.environment = this.szene.environment;
    s.environmentIntensity = 0.75;
    const hoch = { elektro: 0.78, verdampfer: 0.78, holz: 1.28, infrarot: 0.95 }[art];
    o.rotation.y = 0.5;
    const boden = new T.Mesh(new T.PlaneGeometry(6, 6), new T.ShadowMaterial({ opacity: 0.22 }));
    boden.rotation.x = -Math.PI / 2;
    boden.receiveShadow = true;
    const licht = new T.DirectionalLight('#ffffff', 2.6);
    licht.position.set(-2.2, 3.4, 2.6);
    licht.castShadow = true;
    licht.shadow.mapSize.set(1024, 1024);
    licht.shadow.radius = 7;
    Object.assign(licht.shadow.camera, { left: -1.4, right: 1.4, top: 1.4, bottom: -1.4 });
    s.add(o, boden, licht, new T.HemisphereLight('#ffffff', '#cfcac2', 0.9));
    const k = new T.PerspectiveCamera(24, ctx.canvas.width / ctx.canvas.height, 0.1, 20);
    const weit = Math.max(hoch * 0.68, 0.46 / k.aspect) / Math.tan(12 * RAD);
    k.position.set(0, hoch * 0.5 + weit * 0.24, weit * 0.97);
    k.lookAt(0, hoch * 0.48, 0);
    this.#male(ctx, s, k);
    o.traverse((m) => m.geometry?.dispose());
  }
}

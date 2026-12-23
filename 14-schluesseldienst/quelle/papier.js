// Papier: Texturen, laufender Bon, Faltmodelle (Auto, Tresor, Fenster, Tür)
import {
  BufferGeometry, CanvasTexture, CylinderGeometry, DoubleSide, ExtrudeGeometry, Float32BufferAttribute, Group, Line, LineDashedMaterial, Mesh,
  MeshStandardMaterial, Path, RepeatWrapping, Shape, SRGBColorSpace, TorusGeometry, Vector2, Vector3,
} from 'three';

export const FARBE = { papier: '#f7f6f1', tinte: '#2b2430', aubergine: '#4b2142', salbei: '#b3c0aa', putz: '#d6ddd2' };
export const klemme = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const weich = (x) => { x = klemme(x); return x * x * x * (x * (x * 6 - 15) + 10); };
export const mix = (a, b, t) => a + (b - a) * t;
export function zufall(s) { return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; }

export function leinwand(b, h) { const c = document.createElement('canvas'); c.width = b; c.height = h; return [c, c.getContext('2d')]; }
export function textur(c, farbe = true) { const t = new CanvasTexture(c); if (farbe) t.colorSpace = SRGBColorSpace; t.anisotropy = 8; return t; }

// Relief: Fasern und weiche Wellen als Normal-Map
export function relief(n = 256, fein = 1, grob = 1, saat = 7) {
  const r = zufall(saat), h = new Float32Array(n * n);
  const lage = (zellen, kraft) => {
    const g = Float32Array.from({ length: zellen * zellen }, r);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const u = x / n * zellen, v = y / n * zellen, i = Math.floor(u), j = Math.floor(v), a = weich(u - i), b = weich(v - j);
      const w = (p, q) => g[(p % zellen) + (q % zellen) * zellen];
      h[y * n + x] += kraft * mix(mix(w(i, j), w(i + 1, j), a), mix(w(i, j + 1), w(i + 1, j + 1), a), b);
    }
  };
  lage(4, 5 * grob); lage(9, 2.4 * grob); lage(64, 0.5 * fein); lage(128, 0.42 * fein);
  const [c, k] = leinwand(n, n), d = k.createImageData(n, n);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const a = (h[y * n + (x + 1) % n] - h[y * n + (x + n - 1) % n]), b = (h[((y + 1) % n) * n + x] - h[((y + n - 1) % n) * n + x]), l = Math.hypot(a, b, 1.6);
    d.data.set([(-a / l * 0.5 + 0.5) * 255, (b / l * 0.5 + 0.5) * 255, (1.6 / l * 0.5 + 0.5) * 255, 255], (y * n + x) * 4);
  }
  k.putImageData(d, 0, 0); const t = textur(c, false); t.wrapS = t.wrapT = RepeatWrapping; return t;
}

const MONO = '"Fira Mono", monospace', SANS = '"Fira Sans", sans-serif', MARKE = 'Aleo, serif';
function grund(k, b, h) { k.fillStyle = FARBE.papier; k.fillRect(0, 0, b, h); }
function strich(k, x1, x2, y, dick = 3) { k.save(); k.strokeStyle = '#6d6570'; k.lineWidth = dick; k.setLineDash([dick * 5, dick * 3]); k.beginPath(); k.moveTo(x1, y); k.lineTo(x2, y); k.stroke(); k.restore(); }

const KLEIN = ['Tür zugefallen', 'Tür abgeschlossen', 'Autotür', 'Tresor', 'Briefkasten', 'Zylinder 30/30', 'Zylinder 30/35', 'Schutzbeschlag', 'Fensterschloss', 'Schließanlage', 'Garagentor', 'Kellertür', 'Balkontür', 'Panzerriegel'];
export function kleingedruckt() {
  const [c, k] = leinwand(512, 1024), r = zufall(11); grund(k, 512, 1024);
  k.font = `22px ${MONO}`; k.fillStyle = '#7c757e';
  for (let i = 0; i < 24; i++) {
    const y = 34 + i * 42.6;
    if (i % 8 === 7) { strich(k, 50, 462, y - 8, 2); continue; }
    k.textAlign = 'left'; k.fillText(KLEIN[Math.floor(r() * KLEIN.length)], 50, y);
    k.textAlign = 'right'; k.fillText('fest', 462, y);
  }
  const t = textur(c); t.wrapS = t.wrapT = RepeatWrapping; return t;
}

export function auftaktBon(meter, breite) { // oberes Ende mit Schlagzeile
  const b = 1024, h = Math.round(b * meter / breite), [c, k] = leinwand(b, h); grund(k, b, h);
  const p = b / breite, start = 0.62 * p; // hinter der Rolle beginnt der sichtbare Teil
  k.textAlign = 'center'; k.fillStyle = FARBE.aubergine;
  strich(k, 90, b - 90, start - 70, 4);
  k.font = `500 150px ${MARKE}`; k.fillText('OFFENBAR', b / 2, start + 90);
  k.fillStyle = FARBE.tinte; k.font = `44px ${MONO}`; k.fillText('Schlüsseldienst Ratingen', b / 2, start + 165);
  k.fillStyle = FARBE.aubergine; k.font = `500 138px ${SANS}`;
  ['Der Preis', 'steht vor', 'der Tür.'].forEach((z, i) => k.fillText(z, b / 2, start + 400 + i * 150));
  strich(k, 90, b - 90, start + 800, 4);
  k.fillStyle = FARBE.tinte; k.font = `44px ${MONO}`; k.textAlign = 'left';
  k.fillText('Tür zugefallen', 90, start + 890); k.textAlign = 'right'; k.fillText('88,00 €', b - 90, start + 890);
  k.textAlign = 'left'; k.fillText('Tag, inkl. Anfahrt', 90, start + 950);
  k.fillStyle = '#7c757e'; k.font = `34px ${MONO}`;
  for (let i = 0, y = start + 1060; y < h; y += 62, i++) { k.textAlign = 'left'; k.fillText(KLEIN[i % KLEIN.length], 90, y); k.textAlign = 'right'; k.fillText('fest', b - 90, y); }
  return textur(c);
}

export const POSTEN = [['Anfahrt', '29,00 €'], ['Öffnung', '59,00 €'], ['Material', '24,00 €'], ['Zuschlag', '0 €']];
export function preisBon(meter, breite) {
  const b = 1024, h = Math.round(b * meter / breite), [c, k] = leinwand(b, h); grund(k, b, h);
  k.fillStyle = FARBE.aubergine; k.textAlign = 'center'; k.font = `500 96px ${MARKE}`; k.fillText('OFFENBAR', b / 2, 260);
  strich(k, 90, b - 90, 340, 5);
  k.fillStyle = FARBE.tinte; k.font = `78px ${MONO}`; let y = 520;
  POSTEN.forEach(([n, w], i) => {
    if (i === 3) { strich(k, 90, b - 90, y - 60, 5); y += 80; }
    k.textAlign = 'left'; k.fillText(n, 90, y); k.textAlign = 'right'; k.fillText(w, b - 90, y); y += 150;
  });
  strich(k, 90, b - 90, y - 60, 5); y += 90;
  k.fillStyle = FARBE.aubergine; k.font = `500 84px ${MONO}`; k.textAlign = 'left'; k.fillText('Gesamt', 90, y); k.textAlign = 'right'; k.fillText('112,00 €', b - 90, y);
  k.fillStyle = '#6d6570'; k.font = `40px ${MONO}`; k.textAlign = 'center'; k.fillText('Steht fest, bevor wir losfahren.', b / 2, y + 130);
  return textur(c);
}

export function papierStoff(map, norm, extra = {}) {
  return new MeshStandardMaterial({ color: '#ffffff', map, normalMap: norm, normalScale: new Vector2(0.4, 0.4), roughness: 0.86, metalness: 0, side: DoubleSide, ...extra });
}

// Band entlang eines Profils (z, y). Liefert Geometrie mit Bogenlänge als v (0..1 je Abschnitt).
export function band(profil, breite, ab, bis, teile, wellen = 0) {
  const L = [0]; for (let i = 1; i < profil.length; i++) L.push(L[i - 1] + Math.hypot(profil[i][0] - profil[i - 1][0], profil[i][1] - profil[i - 1][1]));
  const ort = (s) => { let i = 1; while (i < L.length - 1 && L[i] < s) i++; const t = (s - L[i - 1]) / (L[i] - L[i - 1]); return [mix(profil[i - 1][0], profil[i][0], t), mix(profil[i - 1][1], profil[i][1], t)]; };
  const p = [], uv = [], ix = [], q = 8;
  for (let i = 0; i <= teile; i++) {
    const s = mix(ab, bis, i / teile), [z, y] = ort(s), steh = klemme((y - 0.12) / 0.7) * klemme((s - 0.2) / 0.5); // stehendes Papier wölbt sich quer
    for (let j = 0; j <= q; j++) {
      const x = (j / q - 0.5) * breite, kante = Math.abs(j / q - 0.5) * 2;
      p.push(x, y + (y < 0.05 ? wellen * (0.5 + 0.5 * Math.sin(s * 2.1 + x * 1.4)) + kante ** 4 * 0.012 : 0), z - steh * (x * x * 0.42) + steh * Math.sin(s * 3.1 + x * 2) * 0.012);
      uv.push(j / q, 1 - i / teile);
      if (i < teile && j < q) { const a = i * (q + 1) + j; ix.push(a, a + q + 1, a + 1, a + 1, a + q + 1, a + q + 2); }
    }
  }
  const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(p, 3)); g.setAttribute('uv', new Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals();
  return g;
}

/* ---------- Faltmodelle ----------
   Jede Fläche liegt flach in x/y, das Scharnier ist die x-Achse, +z ist oben. winkel = Endlage in Grad. */
const RAD = Math.PI / 180;
export function rechteck(b, h, loecher = []) {
  const s = new Shape([[-b / 2, 0], [b / 2, 0], [b / 2, h], [-b / 2, h]].map(([x, y]) => new Vector3(x, y)));
  for (const [x, y, w, k] of loecher) s.holes.push(new Path([[x, y], [x + w, y], [x + w, y + k], [x, y + k]].map(([a, c]) => new Vector3(a, c))));
  return s;
}
export function vieleck(punkte, loecher = []) {
  const s = new Shape(punkte.map(([x, y]) => new Vector3(x, y)));
  for (const l of loecher) s.holes.push(new Path(l.map(([x, y]) => new Vector3(x, y))));
  return s;
}
const naht = new LineDashedMaterial({ color: '#4b2142', transparent: true, opacity: 0.3, dashSize: 0.022, gapSize: 0.014 });

export class Faltung {
  constructor(stoff, dicke = 0.007) { this.stoff = stoff; this.dicke = dicke; this.gruppe = new Group(); this.flach = new Group(); this.flach.rotation.x = -Math.PI / 2; this.gruppe.add(this.flach); this.teile = []; }
  // an: Elternfläche (oder null), x/y: Ort des Scharniers auf ihr, dreh: Richtung der neuen Fläche
  flaeche(an, form, { x = 0, y = 0, dreh = 0, winkel = 0, von = 0, bis = 1, start = 0, stoff = this.stoff, linie = true } = {}) {
    const g = new Group(), s = new Group(); g.position.set(x, y, 0); g.rotation.z = dreh * RAD; g.add(s); (an ? an.userData.s : this.flach).add(g); g.userData.s = s;
    const geo = new ExtrudeGeometry(form, { depth: this.dicke, bevelEnabled: false });
    const u = geo.attributes.uv; for (let i = 0; i < u.count; i++) u.setX(i, -u.getX(i)); // außen lesbar
    const m = new Mesh(geo, stoff); m.castShadow = m.receiveShadow = true; s.add(m); g.userData.m = m;
    if (linie) for (const [nr, pts] of [form.getPoints(), ...form.holes.map((h) => h.getPoints())].entries()) for (const z of [-0.0015, this.dicke + 0.0015]) {
      // Naht knapp innerhalb der Kante
      const mx = pts.reduce((a, p) => a + p.x, 0) / pts.length, my = pts.reduce((a, p) => a + p.y, 0) / pts.length, f = nr ? 1.05 : 0.955;
      const l = new Line(new BufferGeometry().setFromPoints([...pts, pts[0]].map((p) => new Vector3(mx + (p.x - mx) * f, my + (p.y - my) * f, z))), naht); l.computeLineDistances(); s.add(l);
    }
    this.teile.push({ s, winkel: winkel * RAD, start: start * RAD, von, bis });
    return g;
  }
  setze(t) { for (const p of this.teile) { const k = weich((t - p.von) / (p.bis - p.von)); p.s.rotation.x = mix(p.start, p.winkel, k) + Math.sin(k * Math.PI) * 0.06; } this.beiwerk?.(t); }
}

function kette(f, basis, punkte, breite, seite, { von, je, loecher = {} }) { // Streifen, der dem Profil folgt
  let vorher = basis, richtung = 180, x = 0, y = seite.y, dreh = seite.dreh;
  for (let i = 1; i < punkte.length; i++) {
    const ds = punkte[i][0] - punkte[i - 1][0], dh = punkte[i][1] - punkte[i - 1][1], l = Math.hypot(ds, dh), r = Math.atan2(dh, ds) / RAD;
    const g = f.flaeche(vorher, rechteck(breite, l, loecher[i] ? [[-breite / 2 + 0.05, 0.03, breite - 0.1, l - 0.06]] : []), { x, y, dreh, winkel: richtung - r, von: von + (i - 1) * je, bis: von + (i - 1) * je + je * 2.2 });
    vorher = g; richtung = r; x = 0; y = l; dreh = 0;
  }
}

function schild(text, b, h, groesse, farbe = FARBE.aubergine) {
  const [c, k] = leinwand(512, Math.round(512 * h / b)); k.fillStyle = farbe; k.textAlign = 'center'; k.textBaseline = 'middle'; k.font = `500 ${groesse}px ${MARKE}`; k.fillText(text, 256, c.height / 2);
  const s = rechteck(b, h), geo = new ExtrudeGeometry(s, { depth: 0.0005, bevelEnabled: false });
  const uv = geo.attributes.uv, p = geo.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, p.getX(i) / b + 0.5, p.getY(i) / h);
  const m = new Mesh(geo, new MeshStandardMaterial({ map: textur(c), transparent: true, roughness: 0.9, polygonOffset: true, polygonOffsetFactor: -2 })); return m;
}

export function papierAuto(stoff) {
  const f = new Faltung(stoff), B = 0.66, L = 1.56;
  const P = [[0, 0], [0.01, 0.27], [0.46, 0.35], [0.66, 0.62], [1.12, 0.64], [1.29, 0.38], [1.55, 0.35], [L, 0]];
  const basis = f.flaeche(null, rechteck(B, L), { y: -L / 2 });
  const fenster = [[[0.56, 0.37], [0.71, 0.575], [0.87, 0.585], [0.87, 0.37]], [[0.92, 0.37], [0.92, 0.587], [1.09, 0.592], [1.2, 0.39]]];
  // Seiten: Scharnier an den Längskanten der Bodenplatte (vorn = y 0)
  for (const [x, dreh, sp] of [[-B / 2, 90, 1], [B / 2, -90, -1]]) {
    const um = ([s, h]) => [sp * (s - L / 2), h];
    const g = f.flaeche(basis, vieleck(P.map(um), fenster.map((l) => l.map(um))), { x, y: L / 2, dreh, winkel: 90, von: 0, bis: 0.4 });
    const m = schild('OFFENBAR', 0.72, 0.16, 96); m.position.set(0, 0.12, -0.003); m.rotation.y = Math.PI; g.userData.s.add(m);
    for (const s of [0.3, 1.26]) { // Räder drehen sich aus der Seite heraus
      const rad = new Group();
      const reifen = new Mesh(new CylinderGeometry(0.135, 0.135, 0.05, 32), stoff); reifen.rotation.x = Math.PI / 2; reifen.castShadow = true;
      const ring = new Mesh(new TorusGeometry(0.088, 0.006, 6, 32), stoff); ring.position.z = -0.027; rad.add(reifen, ring);
      for (let i = 0; i < 6; i++) { const sp2 = new Mesh(new CylinderGeometry(0.004, 0.004, 0.17, 5), stoff); sp2.rotation.z = i * Math.PI / 6; sp2.position.z = -0.028; rad.add(sp2); }
      rad.position.set(sp * (s - L / 2), 0.02, -0.03); g.userData.s.add(rad); (f.raeder ||= []).push(rad);
    }
  }
  kette(f, basis, P.slice(0, 5), B, { y: 0, dreh: 180 }, { von: 0.28, je: 0.13, loecher: { 3: 1 } });
  kette(f, basis, [[L, 0], [1.55, 0.35], [1.29, 0.38], [1.12, 0.64]].map(([s, h]) => [L - s, h]), B, { y: L, dreh: 0 }, { von: 0.36, je: 0.13, loecher: { 3: 1 } });
  f.beiwerk = (t) => { const k = weich((t - 0.55) / 0.35); for (const r of f.raeder) r.scale.setScalar(Math.max(0.001, k)); f.flach.position.y = 0.004 + k * 0.12; };
  f.setze(0); return f;
}

export function papierTresor(stoff) {
  const f = new Faltung(stoff), B = 0.9, T = 0.78, H = 0.92;
  const basis = f.flaeche(null, rechteck(B, T), { y: -T / 2 });
  // Vorderwand mit Türausschnitt
  const v = f.flaeche(basis, rechteck(B, H, [[-0.35, 0.1, 0.7, 0.72]]), { y: 0, dreh: 180, winkel: 90, bis: 0.4 });
  const tuer = f.flaeche(v, rechteck(0.68, 0.68), { x: -0.345, y: 0.46, dreh: -90, winkel: 0, bis: 1 });
  f.flaeche(basis, rechteck(T, H), { x: -B / 2, y: T / 2, dreh: 90, winkel: 90, von: 0.12, bis: 0.5 });
  f.flaeche(basis, rechteck(T, H), { x: B / 2, y: T / 2, dreh: -90, winkel: 90, von: 0.18, bis: 0.56 });
  const r = f.flaeche(basis, rechteck(B, H), { y: T, dreh: 0, winkel: 90, von: 0.24, bis: 0.62 });
  const d = f.flaeche(r, rechteck(B, T), { y: H, winkel: 90, von: 0.5, bis: 0.92 });
  const s = schild('OFFENBAR', 0.7, 0.2, 86); s.position.set(0, 0.5, -0.003); s.rotation.set(0, Math.PI, Math.PI); s.position.y = 0.6; d.userData.s.add(s);
  // Zahlenschloss und Griff sitzen auf der Tür (außen = -z)
  const rad = new Group(), ts = tuer.userData.s;
  const walze = (a, b, h, z) => { const m = new Mesh(new CylinderGeometry(a, b, h, 40), stoff); m.rotation.x = Math.PI / 2; m.position.z = z; m.castShadow = true; rad.add(m); };
  walze(0.135, 0.135, 0.02, -0.012); walze(0.1, 0.11, 0.035, -0.035); walze(0.035, 0.045, 0.05, -0.06);
  for (let i = 0; i < 24; i++) { const z = new Mesh(new CylinderGeometry(0.0025, 0.0025, i % 6 ? 0.012 : 0.022, 4), new MeshStandardMaterial({ color: FARBE.aubergine })); const w = i / 24 * Math.PI * 2; z.position.set(Math.cos(w) * 0.12, Math.sin(w) * 0.12, -0.0235); z.rotation.z = w + Math.PI / 2; rad.add(z); }
  rad.position.set(0, 0.36, 0); ts.add(rad);
  const griff = new Mesh(new CylinderGeometry(0.014, 0.014, 0.17, 16), stoff); griff.position.set(0.02, 0.58, -0.035); griff.rotation.z = Math.PI / 2; griff.castShadow = true; ts.add(griff);
  f.auf = 0; f.beiwerk = (t) => { const k = weich((t - 0.6) / 0.3); rad.scale.set(1, 1, Math.max(0.02, k)); griff.visible = k > 0.4; rad.rotation.z = f.auf * 5; ts.rotation.x = -weich((f.auf - 0.35) / 0.65) * 1.75; };
  f.setze(0); return f;
}

export function papierFenster(stoff) {
  const f = new Faltung(stoff), B = 1.16, H = 1, T = 0.24, r = 0.075, lb = (B - r * 3) / 2, lh = H - r * 2;
  const loch = [[-B / 2 + r, r, lb, lh], [r / 2, r, lb, lh]];
  const basis = f.flaeche(null, rechteck(B, T), { y: -T / 2 });
  const v = f.flaeche(basis, rechteck(B, H, loch), { dreh: 180, winkel: 90, bis: 0.45 });
  f.flaeche(v, rechteck(B, T), { y: H, winkel: 90, von: 0.35, bis: 0.8 });
  f.flaeche(v, rechteck(H, T), { x: -B / 2, y: H / 2, dreh: 90, winkel: 90, von: 0.45, bis: 0.88 });
  f.flaeche(v, rechteck(H, T), { x: B / 2, y: H / 2, dreh: -90, winkel: 90, von: 0.45, bis: 0.88 });
  const fluegel = [];
  for (const [sx, d] of [[-B / 2 + r, -90], [B / 2 - r, 90]]) {
    const g = f.flaeche(v, rechteck(lh - 0.01, lb - 0.008, [[-lh / 2 + 0.06, 0.055, lh - 0.13, lb - 0.118]]), { x: sx, y: H / 2, dreh: d, winkel: 0 });
    fluegel.push(g.userData.s);
  }
  const griff = new Group(), a = new Mesh(new CylinderGeometry(0.016, 0.016, 0.02, 16), stoff), b = new Mesh(new CylinderGeometry(0.009, 0.009, 0.13, 12), stoff);
  a.rotation.x = Math.PI / 2; a.position.z = -0.012; b.position.set(0.055, 0, -0.024); b.rotation.z = Math.PI / 2; griff.add(a, b); griff.position.set(0, lb - 0.03, 0); fluegel[1].add(griff);
  f.auf = 0; f.beiwerk = () => { const k = weich(f.auf); fluegel[0].rotation.x = 0; fluegel[1].rotation.x = k * 1.1; griff.rotation.z = -k * Math.PI / 2; };
  f.setze(0); return f;
}

export function papierTuer(stoff) {
  const f = new Faltung(stoff), B = 1, H = 1.5, T = 0.3;
  const basis = f.flaeche(null, rechteck(B, T), { y: -T / 2 });
  const v = f.flaeche(basis, vieleck([[-B / 2, 0], [-0.36, 0], [-0.36, 1.36], [0.36, 1.36], [0.36, 0], [B / 2, 0], [B / 2, H], [-B / 2, H]]), { dreh: 180, winkel: 90, bis: 0.45 });
  f.flaeche(v, rechteck(B, T), { y: H, winkel: 90, von: 0.35, bis: 0.8 });
  f.flaeche(v, rechteck(H, T), { x: -B / 2, y: H / 2, dreh: 90, winkel: 90, von: 0.45, bis: 0.88 });
  f.flaeche(v, rechteck(H, T), { x: B / 2, y: H / 2, dreh: -90, winkel: 90, von: 0.45, bis: 0.88 });
  const blatt = f.flaeche(v, rechteck(1.34, 0.71), { x: -0.357, y: 0.68, dreh: -90, winkel: 0 }), s = blatt.userData.s;
  for (const y of [-0.3, 0.32]) { const k = new Mesh(new ExtrudeGeometry(rechteck(0.52, 0.5, [[-0.235, 0.025, 0.47, 0.45]]), { depth: 0.006, bevelEnabled: false }), stoff); k.position.set(y, 0.105, -0.006); k.castShadow = true; s.add(k); }
  const knauf = new Mesh(new CylinderGeometry(0.036, 0.026, 0.045, 28), stoff); knauf.rotation.x = -Math.PI / 2; knauf.position.set(0.03, 0.645, -0.03); knauf.castShadow = true;
  const platte = new Mesh(new CylinderGeometry(0.02, 0.02, 0.008, 24), stoff); platte.rotation.x = Math.PI / 2; platte.position.set(0.13, 0.645, -0.006); s.add(knauf, platte);
  f.auf = 0; f.beiwerk = () => { s.rotation.x = weich(f.auf) * 1.25; };
  f.setze(0); return f;
}

export function endBon(meter, breite) { // Übergang in den Rechner
  const b = 1024, h = Math.round(b * meter / breite), [c, k] = leinwand(b, h); grund(k, b, h); const m = h / 2;
  k.textAlign = 'center'; k.fillStyle = FARBE.aubergine; k.font = `500 128px ${SANS}`; k.fillText('Und bei Ihnen?', b / 2, m - 40);
  k.fillStyle = FARBE.tinte; k.font = `46px ${MONO}`; k.fillText('Rechnen Sie selbst nach.', b / 2, m + 60); strich(k, 90, b - 90, m + 150, 4);
  return textur(c);
}

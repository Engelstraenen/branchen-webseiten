// Szene: Holzmodell, Faden, Nadeln, siebtes Haus, Kamera. Alles hängt nur an T (Kapitelstand aus dem Scrollweg).
import {
  BufferAttribute, BufferGeometry, CanvasTexture, ClampToEdgeWrapping, DepthTexture, LatheGeometry, LinearFilter, LinearMipmapLinearFilter, Matrix4, Mesh, NoBlending, NoColorSpace,
  OrthographicCamera, PerspectiveCamera, PlaneGeometry, RepeatWrapping, Scene, SphereGeometry, Texture, UnsignedByteType, UnsignedIntType, Vector2, Vector3, WebGLRenderTarget, WebGLRenderer, MeshBasicMaterial, NearestFilter,
} from 'three';
import { netz } from './laden.js';
import { holzStoff, fadenStoff, fadenSchatten, raumStoff, platzStoff, nadelStoff, linseStoff } from './stoffe.js';
import { BLICKE, kurve, klemm, weich, mix } from './fahrt.js';

const bildLaden = (gl, url, { wieder = false, mips = true, fein = 4 } = {}) => new Promise((ja, nein) => {
  const im = new Image(); im.onload = () => {
    const t = new Texture(im); t.colorSpace = NoColorSpace; t.flipY = !wieder; t.wrapS = t.wrapT = wieder ? RepeatWrapping : ClampToEdgeWrapping;
    t.minFilter = mips ? LinearMipmapLinearFilter : LinearFilter; t.generateMipmaps = mips; t.anisotropy = Math.min(fein, gl.capabilities.getMaxAnisotropy()); t.needsUpdate = true; gl.initTexture(t); ja(t);
  }; im.onerror = nein; im.src = url;
});

/* Faden: Mittellinie → drei Stränge */
function faden(weg, klein) {
  const roh = weg.punkte, schritt = klein ? .085 : .07, lang = (roh.length - 1) * weg.schritt, n = Math.floor(lang / schritt) + 1;
  const punkt = (s) => { const f = klemm(s / weg.schritt, 0, roh.length - 1.001), i = Math.floor(f), t = f - i; return [0, 1, 2].map((k) => mix(roh[i][k], roh[i + 1][k], t)); };
  const RAD = klein ? 5 : 7, r = .043, ra = .040, pro = (RAD + 1) * 3, dicke = r + ra;
  const pos = new Float32Array(n * pro * 3), mit = new Float32Array(n * pro * 3), nor = new Float32Array(n * pro * 3), lauf = new Float32Array(n * pro * 2), idx = new Uint32Array((n - 1) * 3 * RAD * 6);
  const sp = new Float32Array(n * 6 * 3), sl = new Float32Array(n * 6 * 2), si = new Uint32Array((n - 1) * 30);
  const t = new Vector3(), q = new Vector3(), o = new Vector3(), a = new Vector3(), b = new Vector3(), v = new Vector3(), w = new Vector3();
  let k = 0;
  for (let i = 0; i < n; i++) {
    const s = i * schritt, p = punkt(s), p0 = punkt(Math.max(0, s - .06)), p1 = punkt(Math.min(lang, s + .06));
    t.set(p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]).normalize(); q.set(-t.z, 0, t.x).normalize(); o.crossVectors(q, t).normalize(); if (o.y < 0) o.negate();
    const my = p[1];
    for (let str = 0; str < 3; str++) {
      const dreh = s * 13.5 + str * 2.0944, c = Math.cos(dreh), d = Math.sin(dreh);
      a.copy(q).multiplyScalar(c).addScaledVector(o, d);                       // Richtung zum Strang
      b.copy(q).multiplyScalar(-d).addScaledVector(o, c).multiplyScalar(13.5 * r).add(t).normalize(); v.crossVectors(b, a).normalize();
      for (let j = 0; j <= RAD; j++) {
        const m = (i * pro + str * (RAD + 1) + j), g = j / RAD * 6.28318; w.copy(a).multiplyScalar(Math.cos(g)).addScaledVector(v, Math.sin(g));
        mit.set([p[0], my, p[2]], m * 3); nor.set([w.x, w.y, w.z], m * 3); lauf.set([s, g + str * 2.3], m * 2);
        pos.set([p[0] + a.x * r + w.x * ra, my + a.y * r + w.y * ra, p[2] + a.z * r + w.z * ra], m * 3);
        if (i < n - 1 && j < RAD) { idx.set([m, m + 1, m + pro + 1, m, m + pro + 1, m + pro], k); k += 6; }
      }
    }
    for (let j = 0; j < 6; j++) { const u = j / 5 * 2 - 1; sp.set([p[0] + q.x * u * .21, p[1] + .008, p[2] + q.z * u * .21], (i * 6 + j) * 3); sl.set([s, u], (i * 6 + j) * 2); }
    if (i < n - 1) for (let j = 0; j < 5; j++) { const m = i * 6 + j; si.set([m, m + 1, m + 7, m, m + 7, m + 6], (i * 5 + j) * 6); }
  }
  const geo = new BufferGeometry(); geo.setAttribute('position', new BufferAttribute(pos, 3)); geo.setAttribute('mitte', new BufferAttribute(mit, 3)); geo.setAttribute('normal', new BufferAttribute(nor, 3)); geo.setAttribute('lauf', new BufferAttribute(lauf, 2)); geo.setIndex(new BufferAttribute(idx, 1));
  const sch = new BufferGeometry(); sch.setAttribute('position', new BufferAttribute(sp, 3)); sch.setAttribute('lauf', new BufferAttribute(sl, 2)); sch.setIndex(new BufferAttribute(si, 1));
  return { geo, sch, lang, punkt, proRing: 3 * RAD * 6, proSch: 30, schritt, n };
}

function nadelBild(schrift, tinte) {
  const c = document.createElement('canvas'); c.width = 768; c.height = 128; const x = c.getContext('2d');
  x.font = `700 96px ${schrift}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = tinte;
  for (let i = 0; i < 6; i++) x.fillText(i + 1, 64 + i * 128, 68);
  const t = new CanvasTexture(c); t.colorSpace = NoColorSpace; t.anisotropy = 4; return t;
}

export async function szene(leinwand, { basis, v, klein, ruhig, dichte: dVor }) {
  const gl = new WebGLRenderer({ canvas: leinwand, antialias: false, alpha: false, powerPreference: 'high-performance', stencil: false });
  gl.autoClear = false; gl.sortObjects = true; gl.info.autoReset = false;
  const u = (n) => `${basis}${n}?v=${v}`, mobil = klein || gl.capabilities.maxTextureSize < 8192;
  const [stadt, haus, lStadt, lHaus, faser, raum, weg, wegL, platz] = await Promise.all([
    netz(u('stadt.bin')), netz(u('haus.bin')), bildLaden(gl, u(mobil ? 'licht-m.webp' : 'licht.webp')), bildLaden(gl, u('haus.webp')), bildLaden(gl, u('holz.webp'), { wieder: true, fein: mobil ? 4 : 8 }),
    bildLaden(gl, u('raum.webp'), { mips: false }), fetch(u('weg.json')).then((a) => a.json()), bildLaden(gl, u('weglicht.webp'), { mips: false }), bildLaden(gl, u('schatten.webp')), document.fonts.load('700 96px Hanken'),
  ]);
  const welt = new Scene(), kamera = new PerspectiveCamera(32, 1, .4, 160); welt.matrixAutoUpdate = false;
  const dazu = (g, m, r = 0) => { const o = new Mesh(g, m); o.frustumCulled = false; o.renderOrder = r; welt.add(o); return o; };

  const zimmer = dazu(new SphereGeometry(1, 48, 32), raumStoff(raum), -9);
  const mStadt = holzStoff(stadt, lStadt, faser), mHaus = holzStoff(haus, lHaus, faser);
  dazu(stadt, mStadt); const neu = dazu(haus, mHaus);
  const pb = new PlaneGeometry(4.2, 3.36); pb.rotateX(-Math.PI / 2); const platzNetz = dazu(pb, platzStoff(platz), 1); platzNetz.position.set(weg.haus[0], weg.haus[1] + .012, weg.haus[2]);
  const f = faden(weg, klein), mF = fadenStoff(wegL, faser), mS = fadenSchatten(); mF.uniforms.uLang.value = f.lang; dazu(f.sch, mS, 2); dazu(f.geo, mF, 3);

  // Nadeln der Übersicht
  const prof = [[0, 0], [.018, .02], [.05, .16], [.13, .42], [.25, .68], [.335, .9], [.355, 1.08], [.32, 1.26], [.22, 1.4], [.1, 1.455], [0, 1.465]].map(([x, y]) => new Vector2(x, y));
  const nG = new LatheGeometry(prof, 28), nadeln = [], tex = nadelBild('Hanken', '#fff');
  const halte = Object.keys(weg.halte).slice(0, 6);
  halte.forEach((h, i) => {
    const m = dazu(nG, nadelStoff(), 4), g = new PlaneGeometry(.5, .5); for (let k = 0; k < 4; k++) g.attributes.uv.setX(k, (i + g.attributes.uv.getX(k)) / 6);
    const z = dazu(g, new MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, depthTest: false, toneMapped: false }), 6), p = f.punkt(weg.halte[h]); nadeln.push({ m, z, p: new Vector3(p[0], p[1] + .1, p[2]) });
  });

  // Letzter Durchgang
  const ziel = new WebGLRenderTarget(4, 4, { samples: 4, type: UnsignedByteType, minFilter: LinearMipmapLinearFilter, magFilter: LinearFilter, generateMipmaps: true });
  ziel.depthTexture = new DepthTexture(4, 4, UnsignedIntType); ziel.depthTexture.minFilter = ziel.depthTexture.magFilter = NearestFilter;
  const linse = linseStoff(mobil ? 20 : 36); linse.uniforms.uBild.value = ziel.texture; linse.uniforms.uTiefe.value = ziel.depthTexture; linse.blending = NoBlending;
  const nachG = new BufferGeometry(); nachG.setAttribute('position', new BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
  const nach = new Scene(), nk = new OrthographicCamera(); const dreieck = new Mesh(nachG, linse); dreieck.frustumCulled = false; nach.add(dreieck);

  let B = 1, H = 1, dichte = 1, fahrt = null;
  const groesse = (d = dichte) => {
    B = leinwand.clientWidth; H = leinwand.clientHeight; dichte = d; gl.setPixelRatio(d); gl.setSize(B, H, false); const w = Math.max(1, Math.round(B * d)), h = Math.max(1, Math.round(H * d)); ziel.setSize(w, h); linse.uniforms.uGr.value = [w, h];
  };
  groesse(dVor ?? Math.min(devicePixelRatio || 1, 1.75));
  const planen = (lagen) => { fahrt = kurve(lagen, { B, H, weg, punkt: f.punkt }); };

  const ort = new Vector3(), hin = new Vector3(), pr = new Vector3(), dv = new Vector3(), rechts = new Vector3(), hoch = new Vector3();
  function zeichne(T, { an = 0, aktiv = -1, wink = null } = {}) {
    const s = fahrt.bei(T, an), w = B / H;
    const e = s.el * Math.PI / 180, a = s.az * Math.PI / 180;
    hin.set(s.x, s.y, s.z); ort.set(Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e)).multiplyScalar(s.dist).add(hin);
    kamera.fov = s.fov; kamera.aspect = w; kamera.near = Math.max(.2, s.dist * .06); kamera.far = 190;
    kamera.position.copy(ort); kamera.lookAt(hin); kamera.setViewOffset(B, H, -s.sx * H, s.sy * H, B, H); kamera.updateMatrixWorld();

    zimmer.material.uniforms.uDunst.value = s.raum;
    for (const m of [mStadt, mHaus]) { m.uniforms.uDunst.value = s.dunst; m.uniforms.uHell.value = s.hell; }
    const E = s.faden; const dick = klemm(.42 + (s.dist - 6) * .030, .5, 1.45); for (const m of [mF, mS]) { m.uniforms.uDick.value = dick; m.uniforms.uEnde.value = E; m.uniforms.uHub.value = s.hub; }
    const ringe = Math.min(f.n - 1, Math.ceil(E / f.schritt)); f.geo.setDrawRange(0, ringe * f.proRing); f.sch.setDrawRange(0, ringe * f.proSch);

    // siebtes Haus
    const hh = s.haus; neu.visible = platzNetz.visible = hh < 1; const fall = 5.2 * hh * hh * (.35 + .65 * hh); neu.position.set(weg.haus[0], weg.haus[1] + fall, weg.haus[2]); neu.rotation.set(-.10 * Math.min(1, fall), .34 * hh, .07 * Math.min(1, fall)); platzNetz.material.uniforms.uHoch.value = fall;

    // Nadeln: fallen nacheinander ein, zeigen immer zur Kamera
    const na = s.nadeln; kamera.matrixWorld.extractBasis(rechts, hoch, dv);
    nadeln.forEach((n, i) => {
      const t = klemm(na * 1.9 - i * .15), zu = 1 - (1 - t) ** 3; n.m.visible = n.z.visible = t > 0; n.da = t; if (!t) return;
      const wkt = wink ? wink[i] : 0, g = s.nadel * (1 + .30 * wkt); n.m.scale.setScalar(g); n.m.position.copy(n.p); n.m.position.y += (1 - zu) * 5;
      n.m.material.uniforms.uFarbe.value.set(mix(.945, .604, wkt), mix(.945, .353, wkt), mix(.93, .169, wkt));
      n.z.material.color.setRGB(mix(.33, 1, wkt), mix(.10, 1, wkt), mix(.024, 1, wkt)); // Ziffer: Cognac auf Hell, Weiß auf Cognac
      n.kopf = (n.kopf || new Vector3()).copy(n.m.position); n.kopf.y += 1.08 * g; n.z.position.copy(n.kopf).addScaledVector(dv, .37 * g); n.z.quaternion.copy(kamera.quaternion); n.z.scale.setScalar(g);
    });

    kamera.updateMatrixWorld(); gl.info.reset();
    gl.setRenderTarget(ziel); gl.clear(); gl.render(welt, kamera);
    const q = linse.uniforms; q.uNah.value = kamera.near; q.uFern.value = kamera.far; q.uFokus.value = s.dist * s.fokus; q.uStark.value = s.tiefe; q.uSchleier.value = [s.v0, s.v1, s.vb, s.vd]; q.uQuer.value = fahrt.quer ? 1 : 0;
    gl.setRenderTarget(null); gl.render(nach, nk);
    return s;
  }
  const aufSchirm = (p) => { pr.copy(p).project(kamera); return [(pr.x + 1) / 2 * B, (1 - pr.y) / 2 * H]; };
  return { zeichne, planen, groesse, gl, kopf: (i) => nadeln[i].da > .6 ? aufSchirm(nadeln[i].kopf) : null, ziel: (p) => aufSchirm(new Vector3(...p)), get dichte() { return dichte; }, dreiecke: () => gl.info.render.triangles, weg };
}

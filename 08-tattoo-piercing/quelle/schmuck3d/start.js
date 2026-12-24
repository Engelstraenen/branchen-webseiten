// Kapitel 6 „Schmuck“: Lade geht auf, ein Segmentring kommt nach vorn, klappt auf und zu und sitzt am Ende im Ohrfoto.
// Alles haengt am Scrollstand (Ereignis „lauf“). Kamera und Ringplaetze sind aus dem Foto TC6b ausgemessen (lage.json).
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, MeshPhysicalMaterial, SpotLight, HemisphereLight, Color, Vector2, Vector3, Vector4, Quaternion, Matrix4, Euler,
  WebGLRenderTarget, HalfFloatType, LinearFilter, ShaderMaterial, OrthographicCamera, PlaneGeometry, TextureLoader, ACESFilmicToneMapping, PCFShadowMap, NoColorSpace, NoBlending, MathUtils } from 'three';
import L from './lage.json';
import { segmentring, liegende, STIFT, SEG, R, DRAHT } from './ring.js';
import { schublade, HUB } from './lade.js';
import { umgebung } from './licht.js';

const { clamp, lerp } = MathUtils;
const teil = (x, a, b) => clamp((x - a) / (b - a), 0, 1);
const weich = t => t * t * (3 - 2 * t), sanft = t => t * t * t * (t * (t * 6 - 15) + 10);
const FB = 2000, FH = 1125, AUSSEN = 2 * (R + DRAHT);       // Fotomass, Aussendurchmesser

// Haltepunkte in Bildschirmhoehen, bezogen auf 5,5 nutzbare Hoehen
const Z = { auf: [.30, 1.18], hoch: [1.30, 2.02], m1: [2.02, 2.50], w2: [2.50, 2.74], m2: [2.74, 3.12], w3: [3.12, 3.36], klapp: [3.36, 3.66], zu: [3.84, 4.16], flug: [4.30, 5.02], foto: [4.40, 4.94], sitz: [5.0, 5.14] };

const FARBE = { ti: { f: new Color(.69, .725, .76), r: .30 }, au: { f: new Color(1, .735, .36), r: .15 } };

const kopie = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }';

export async function start(sektion) {
  const halt = sektion.querySelector('.halt'), foto = sektion.querySelector('.foto'), block = sektion.querySelector('.schmuckwahl'), mass = sektion.querySelector('.ringmass'), kopf = document.querySelector('.kopf');
  const ruhig = matchMedia('(prefers-reduced-motion:reduce)').matches, klein = Math.min(innerWidth, innerHeight) < 600;
  const url = n => foto.dataset[n];

  // Unsichtbare Zweitfassung der Daten haelt die Hoehe, damit beim Wechsel Titan/Gold nichts springt
  const liste = block.querySelector('.daten'), halter = liste.cloneNode(true); halter.className = 'daten halter'; halter.setAttribute('aria-hidden', 'true');
  halter.querySelectorAll('[data-ti]').forEach(x => { x.textContent = [x.dataset.ti, x.dataset.au].sort((p, q) => q.length - p.length)[0]; x.removeAttribute('data-ti'); x.removeAttribute('data-au'); }); liste.after(halter);

  const leinwand = document.createElement('canvas'); leinwand.className = 'raumbild'; leinwand.setAttribute('aria-hidden', 'true');
  const renderer = new WebGLRenderer({ canvas: leinwand, antialias: true, powerPreference: 'high-performance', stencil: false });
  renderer.toneMapping = ACESFilmicToneMapping; renderer.toneMappingExposure = 1; renderer.autoClear = false;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = PCFShadowMap; renderer.shadowMap.autoUpdate = false;
  renderer.debug.checkShaderErrors = false;

  const lade_ = new TextureLoader(), hol = n => lade_.loadAsync(url(n));
  const [holz, samt, kontakt, flicken, bild] = await Promise.all(['holz', 'samt', 'kontakt', 'flicken', 'foto'].map(hol));
  for (const t of [flicken, bild]) { t.colorSpace = NoColorSpace; }
  flicken.generateMipmaps = false; flicken.minFilter = LinearFilter; bild.anisotropy = 2;

  /* ---------- Szene ---------- */
  const atem = () => new Promise(f => setTimeout(f, 0));    // Rechenpausen, damit das Scrollen nicht stockt
  const env = umgebung(renderer), szene = new Scene(), vorn = new Scene();
  szene.environment = vorn.environment = env;
  const kamera = new PerspectiveCamera(2 * Math.atan(FH / 2 / L.f) * 180 / Math.PI, FB / FH, 6, 1400);
  const zielPos = new Vector3(...L.o), zielQ = new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(new Vector3(...L.R[0]), new Vector3(...L.R[1]).negate(), new Vector3(...L.R[2]).negate()));
  const m = schublade({ holz, samt, kontakt }, !klein); szene.add(m.lade, m.korpus);

  const metall = (c, r) => new MeshPhysicalMaterial({ color: c, metalness: 1, roughness: r, envMapIntensity: 1, dithering: true });
  const [gt, ga] = liegende(L.ringe, !klein), ringe = [[gt, .24], [ga, .17]].map(([g, r]) => { const k = metall(0xffffff, r); k.vertexColors = true; k.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', 'float rand_ = saturate(dot(normal, normalize(vViewPosition))); outgoingLight = min(outgoingLight, vec3(1.9)) * mix(.35, 1., smoothstep(.0, .2, rand_));\n#include <opaque_fragment>'); }; const x = new Mesh(g, k); x.castShadow = x.receiveShadow = true; m.lade.add(x); return x; });

  await atem();
  const form = await segmentring(!klein, atem), stoff = metall(FARBE.ti.f, FARBE.ti.r);
  // Am Ohr laeuft der hintere Bogen hinter der Helix weiter: alles, was weiter weg ist als die Ringmitte, blendet aus
  const ver = { uVer: { value: 0 }, uMitte: { value: 1 } };
  stoff.onBeforeCompile = s => { Object.assign(s.uniforms, ver);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uVer, uMitte;').replace('#include <opaque_fragment>', 'float rand_ = saturate(dot(normal, normalize(vViewPosition))); outgoingLight = min(outgoingLight, vec3(9.)) * mix(.35, 1., smoothstep(.0, .2, rand_));\n#include <opaque_fragment>').replace('#include <dithering_fragment>', `#include <dithering_fragment>
      gl_FragColor.a *= mix(1., 1. - smoothstep(-.1, .7, vViewPosition.z - uMitte), uVer);`); };
  const baue = mat => { const g = new Group(), a = new Mesh(form.koerper, mat), b = new Mesh(form.segment, mat); b.position.set(STIFT[0], STIFT[1], 0); g.add(a, b); g.userData.segment = b; a.castShadow = b.castShadow = true; g.traverse(o => o.frustumCulled = false); return g; };
  const imFach = baue(stoff), held = baue(stoff);
  const rolle = 2.2;                                     // Drehung im Fach, das Segment zeigt nach links oben
  imFach.position.set(m.held[2], m.held[3], DRAHT - .07); imFach.rotation.z = rolle; m.lade.add(imFach); vorn.add(held);

  const lampe = () => { const l = new SpotLight(0xffd3a6, 1, 0, .40, .85, 0); l.position.set(L.W + 74, 82, 232); return l; };
  const licht = lampe(), licht2 = lampe(); licht.castShadow = true; licht.shadow.mapSize.setScalar(klein ? 1024 : 1536); licht.shadow.radius = klein ? 2.2 : 2.8; licht.shadow.bias = -.00025; licht.shadow.normalBias = .06; licht.shadow.camera.near = 90; licht.shadow.camera.far = 480;
  // schwaches Seitenlicht, damit die Fronten des Korpus lesbar sind; geht mit der Fahrt aus
  const seite = new SpotLight(0xffb57e, 0, 0, .5, 1, 0); seite.position.set(-190, HUB - 330, 150); seite.target.position.set(L.W * .5, HUB, -40); szene.add(seite, seite.target);
  szene.add(licht, licht.target); vorn.add(licht2, licht2.target); const himmel = new HemisphereLight(0x8fb4a4, 0x2a1408, .06); himmel.position.set(0, 0, 1); szene.add(himmel);

  /* ---------- Ebenen: Raum (unscharf, wenn der Ring vorn ist) + Foto + Ring ---------- */
  const ziel = (msaa, tiefe) => new WebGLRenderTarget(4, 4, { type: HalfFloatType, samples: msaa, depthBuffer: tiefe, minFilter: LinearFilter, magFilter: LinearFilter });
  const A = ziel(4, true), B = ziel(0, false), C = ziel(0, false);
  const oc = new OrthographicCamera(-1, 1, 1, -1, 0, 1), feld = new Mesh(new PlaneGeometry(2, 2)), os = new Scene(); feld.frustumCulled = false; os.add(feld);
  const malfeld = (frag, u) => new ShaderMaterial({ uniforms: u, vertexShader: kopie, fragmentShader: frag, depthTest: false, depthWrite: false, blending: NoBlending });
  const kegel = malfeld(`varying vec2 vUv; uniform sampler2D t; uniform vec2 p; uniform float r;
    void main(){ vec3 s = vec3(0.); float w = 0.; for (int i = 0; i < ${klein ? 30 : 46}; i++) { float f = float(i) + .5, a = f * 2.39996323, q = sqrt(f / ${klein ? '30.' : '46.'}); vec3 c = min(texture2D(t, vUv + vec2(cos(a), sin(a)) * q * r * p).rgb, vec3(2.6)); s += c; w += 1.; } gl_FragColor = vec4(s / w, 1.); }`,
    { t: { value: A.texture }, p: { value: new Vector2() }, r: { value: 0 } });
  const U = { a: { value: A.texture }, b: { value: C.texture }, foto: { value: bild }, fl: { value: flicken }, unscharf: { value: 0 }, dunkel: { value: 0 }, mixF: { value: 0 }, sitz: { value: 0 }, gold: { value: 0 }, rahmen: { value: new Vector4() }, gr: { value: new Vector2() }, schein: { value: new Vector4() } };
  const ende = malfeld(`varying vec2 vUv; uniform sampler2D a, b, foto, fl; uniform float unscharf, dunkel, mixF, sitz, gold; uniform vec4 rahmen, schein; uniform vec2 gr;
    float feld(vec2 q, vec4 k, out vec2 uv){ uv = (q - k.xy) / k.zw; vec2 d = min(uv, 1. - uv); return smoothstep(0., .10, d.x) * smoothstep(0., .12, d.y); }
    void main(){
      vec3 c = mix(texture2D(a, vUv).rgb, texture2D(b, vUv).rgb, unscharf);
      vec2 o = vUv - vec2(.5, .52); c *= mix(1., mix(.40, .16, smoothstep(.1, .75, length(o))), dunkel);
      c += vec3(.030, .0125, .0045) * schein.w * exp(-dot((gl_FragCoord.xy - schein.xy) / schein.z, (gl_FragCoord.xy - schein.xy) / schein.z));
      c = sRGBTransferOETF(vec4(toneMapping(c), 1.)).rgb;
      if (mixF > 0.) {
        vec2 q = rahmen.xy + vec2(vUv.x, 1. - vUv.y) * gr / rahmen.z, uv;     // Bildschirm -> Fotomass
        vec3 f = texture2D(foto, vec2(q.x / ${FB}., 1. - q.y / ${FH}.)).rgb;
        float s = feld(q, vec4(1465., 195., 130., 98.22), uv);                 // Helix, oberer Ring
        if (s > 0.) { vec2 t = vec2(uv.x / 3., 1. - uv.y * ${(176 / 197).toFixed(5)}); vec3 ohne = texture2D(fl, t).rgb, au = texture2D(fl, t + vec2(1. / 3., 0.)).rgb; f = mix(f, mix(ohne, mix(f, au, gold), sitz), s); }
        s = feld(q, vec4(536., 305., 130., 109.94), uv); if (s > 0.) f = mix(f, texture2D(fl, vec2((uv.x + 2.) / 3., 1. - uv.y)).rgb, s);
        vec2 r = min(q, vec2(${FB}., ${FH}.) - q); f = mix(vec3(.0196, .0353, .0314), f, smoothstep(0., 60., r.y) * smoothstep(-1., 0., r.x));
        c = mix(c, f, mixF);
      }
      c += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5) / 170.;
      gl_FragColor = vec4(c, 1.);
    }`, U);
  ende.toneMapped = true;

  /* ---------- Bildausschnitt: s = Bildschirmpixel je Fotopixel ---------- */
  let b = 1, h = 1, dpr = 1, hoch = false, alles, amAnfang, offen, amLade, amOhr, platzV, messenNoetig = true;
  // Platz fuer den aufgeklappten Ring: Umriss mit offenem Segment in den freien Bereich einpassen
  const KLAPP = 1.2, ROLLE = 2.12;
  function einpassen(x0, x1, y0, y1) {
    let a = -R - DRAHT, c = -a, d = a, f2 = c; const q = R + DRAHT, ck = Math.cos(KLAPP), sk = Math.sin(KLAPP);
    for (let i = 0; i <= 12; i++) { const w = SEG * i / 12, x = q * Math.cos(w) - STIFT[0], y = q * Math.sin(w), X = x * ck + y * sk + STIFT[0], Y = -x * sk + y * ck, U = X * Math.cos(ROLLE) - Y * Math.sin(ROLLE), V = X * Math.sin(ROLLE) + Y * Math.cos(ROLLE); a = Math.min(a, U); c = Math.max(c, U); d = Math.min(d, V); f2 = Math.max(f2, V); }
    const s = Math.min((x1 - x0) / (c - a), (y1 - y0) / (f2 - d)) * .97; return { d: s * AUSSEN, x: (x0 + x1) / 2 - (a + c) / 2 * s, y: (y0 + y1) / 2 + (d + f2) / 2 * s };
  }
  function messen() {
    const r = halt.getBoundingClientRect(); b = r.width; h = r.height; hoch = b <= 820 && h > b;
    const kt = Math.min(110, (kopf ? kopf.getBoundingClientRect().height : 70)), bl = block.getBoundingClientRect(), obenB = bl.top - r.top;
    dpr = Math.min(devicePixelRatio || 1, klein ? 1.75 : 2); if (b * h * dpr * dpr > 4e6) dpr = Math.sqrt(4e6 / b / h);
    renderer.setPixelRatio(dpr); renderer.setSize(b, h, false);
    const px = Math.round(b * dpr), py = Math.round(h * dpr); A.setSize(px, py); B.setSize(px >> 1, py >> 1); C.setSize(px >> 1, py >> 1);
    kegel.uniforms.p.value.set(2 / px, 2 / py); 
    const s = Math.max(b / FB, h / FH); alles = { x: (FB - b / s) / 2, y: (FH - h / s) / 2, s };
    if (hoch) {
      const o = kt - 4, u = obenB - 8, my = (o + u) / 2, sl = Math.min(Math.max(b / 700, .46), (u - o) / 690); amLade = { x: 560 - b / 2 / sl, y: 462 - my / sl, s: sl };
      const so = Math.min((u - o) / 735, b / 470); let x = 1690 - b / 2 / so; x = Math.min(x, FB - b / so); amOhr = { x, y: 98 - o / so, s: so };
      { const s = b / 1000; amAnfang = { x: 1000 - b / 2 / s, y: 562 - my / s, s }; } offen = einpassen(14, b - 14, o, u);
      platzV = { x: b * .5, y: my + (u - o) * .02, d: Math.min(b * .60, (u - o) * .72) };
    } else {
      amLade = amOhr = alles; const li = bl.left - r.left, o = Math.min(kt, h * .16), frei = h - o - h * .06;
      offen = einpassen(b * .035, li - 46, o, h * .95);
      platzV = { x: li * .53, y: o + frei * .52, d: Math.min(li * .68, frei * .80) };
    }
    messenNoetig = false; raumNeu = true;
  }

  /* ---------- Lagen des Rings im Kameraraum ---------- */
  const qA = new Quaternion(), qB = new Quaternion(), qD = new Quaternion(), e = new Euler(), v = new Vector3(), v2 = new Vector3(), M = new Matrix4(), Yq = new Quaternion(), achse = new Vector3(0, 1, 0), eins = new Vector3(1, 1, 1);
  const lage = (ry, rx, rz) => qB.setFromEuler(e.set(rx, ry, rz, 'YXZ'));
  // Ohr: gemessener Kreis; Kameraraum von OpenCV (y ab, z vor) nach three (y auf, z zurueck)
  const o = L.ohr, ohrQ = (() => { const w = new Vector3(o[3], o[4], 0), l = w.length(), q = new Quaternion().setFromAxisAngle(w.normalize(), l), n = new Vector3(0, 0, 1).applyQuaternion(q), x = new Vector3(1, 0, 0).applyQuaternion(q);
    n.set(n.x, -n.y, -n.z); x.set(x.x, -x.y, -x.z); if (n.z < 0) n.negate(); const y = new Vector3().crossVectors(n, x); return new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(x, y, n)).multiply(new Quaternion().setFromAxisAngle(new Vector3(0, 0, 1), 1.25)); })();
  const ohrF = { u: 1000 + L.f * o[0] / o[2], v: 562.5 + L.f * o[1] / o[2], z: o[2] };
  const setz = (u, w, z, q) => { v.set((u - 1000) / L.f * z, -(w - 562.5) / L.f * z, -z); held.position.copy(v).applyMatrix4(kamera.matrixWorld); held.quaternion.copy(kamera.quaternion).multiply(q); held.updateMatrixWorld(true); };
  const fachQ = new Quaternion(), fachF = {};
  function fachMessen() { imFach.updateWorldMatrix(true, false); fachQ.copy(zielQ).invert().multiply(new Quaternion().setFromEuler(new Euler(0, 0, rolle)));
    v.copy(imFach.position).sub(zielPos).applyQuaternion(qA.copy(zielQ).invert()); fachF.z = -v.z; fachF.u = 1000 + L.f * v.x / -v.z; fachF.v = 562.5 - L.f * v.y / -v.z; }
  fachMessen();

  // Anfang: der geschlossene Korpus von schraeg vorn
  const anfang = new Vector3(L.W * .5 - 150, HUB - 292, 176), anfangQ = new Quaternion().setFromRotationMatrix(M.lookAt(anfang, new Vector3(L.W * .5 - 12, HUB + 22, -16), new Vector3(0, 0, 1)));

  /* ---------- Masslinien ---------- */
  const linien = Object.fromEntries([...mass.querySelectorAll('[data-l]')].map(x => [x.dataset.l, x]));
  let rahmen = null;
  const punkt = (x, y, z = 0) => { v2.set(x, y, z).applyMatrix4(held.matrixWorld).applyMatrix4(kamera.matrixWorldInverse); const u = 1000 + L.f * v2.x / -v2.z, w = 562.5 - L.f * v2.y / -v2.z; return [(u - rahmen.x) * rahmen.s, (w - rahmen.y) * rahmen.s]; };
  const strich = (p, q) => `M${p[0].toFixed(1)} ${p[1].toFixed(1)}L${q[0].toFixed(1)} ${q[1].toFixed(1)}`;
  const zeigL = (n, k, d) => { const x = linien[n]; x.style.opacity = k; if (k > 0) { x.setAttribute('d', d()); x.style.strokeDashoffset = 1 - weich(k); } };
  function masse(k) {
    const t1 = weich(teil(k, Z.m1[0] + .02, Z.m1[0] + .16)) * (1 - teil(k, Z.m1[1] - .06, Z.m1[1])), t2 = weich(teil(k, Z.m2[0] + .0, Z.m2[0] + .12)) * (1 - teil(k, Z.m2[1] - .05, Z.m2[1])), t3 = weich(teil(k, Z.w3[0] + .14, Z.w3[1])) * (1 - teil(k, Z.zu[1] + .06, Z.zu[1] + .14));
    const an = t1 + t2 + t3 > 0; mass.style.display = an ? '' : 'none'; if (!an) return;
    const bl = hoch ? null : block.getBoundingClientRect(), hr = halt.getBoundingClientRect(), tx = hoch ? 0 : bl.left - hr.left - 14, ty = hoch ? 0 : block.querySelector('.halte').getBoundingClientRect().top - hr.top + 18;
    const fuehr = p => hoch ? '' : `M${p[0].toFixed(1)} ${p[1].toFixed(1)}L${(p[0] + (tx - p[0]) * .45).toFixed(1)} ${ty.toFixed(1)}L${tx.toFixed(1)} ${ty.toFixed(1)}`;
    const quer = (p, d, l) => strich([p[0] - d[0] * l, p[1] - d[1] * l], [p[0] + d[0] * l, p[1] + d[1] * l]);
    const w = -held.userData.dreh, ri = R - DRAHT;
    zeigL('innen', t1, () => { const p = punkt(-ri * Math.cos(w), -ri * Math.sin(w)), q = punkt(ri * Math.cos(w), ri * Math.sin(w)), l = Math.hypot(q[0] - p[0], q[1] - p[1]), n = [-(q[1] - p[1]) / l, (q[0] - p[0]) / l]; return strich(p, q) + quer(p, n, 9) + quer(q, n, 9); });
    zeigL('innenF', t1, () => fuehr(punkt((R + DRAHT + .25) * Math.cos(w - .12), (R + DRAHT + .25) * Math.sin(w - .12))) || 'M0 0');
    zeigL('stark', t2, () => { const c0 = punkt(R * Math.cos(w), R * Math.sin(w)), c1 = punkt(R * Math.cos(w + .02), R * Math.sin(w + .02)), l = Math.hypot(c1[0] - c0[0], c1[1] - c0[1]) || 1, t = [(c1[0] - c0[0]) / l, (c1[1] - c0[1]) / l], n = [-t[1], t[0]];
      v2.set(R * Math.cos(w), R * Math.sin(w), 0).applyMatrix4(held.matrixWorld).applyMatrix4(kamera.matrixWorldInverse); const r = DRAHT * L.f / -v2.z * rahmen.s, p = [c0[0] + n[0] * r, c0[1] + n[1] * r], q = [c0[0] - n[0] * r, c0[1] - n[1] * r], a = 26;
      return quer(p, t, 11) + quer(q, t, 11) + strich([p[0] + n[0] * a, p[1] + n[1] * a], [p[0] + n[0] * 3, p[1] + n[1] * 3]) + strich([q[0] - n[0] * a, q[1] - n[1] * a], [q[0] - n[0] * 3, q[1] - n[1] * 3]); });
    zeigL('starkF', t2, () => { const p = punkt((R + DRAHT) * Math.cos(w), (R + DRAHT) * Math.sin(w)), c = punkt(0, 0), l = Math.hypot(p[0] - c[0], p[1] - c[1]) || 1; return fuehr([p[0] + (p[0] - c[0]) / l * 34, p[1] + (p[1] - c[1]) / l * 34]) || 'M0 0'; });
    zeigL('stift', t3, () => { const c = punkt(STIFT[0], STIFT[1], .6), q = 1.05 * L.f / held.userData.z * rahmen.s; return `M${c[0] - q} ${c[1]}a${q} ${q} 0 1 1 ${2 * q} 0a${q} ${q} 0 1 1 ${-2 * q} 0`; });
  }

  /* ---------- Ein Bild ---------- */
  let kreis = 0, rauh = FARBE.ti.r, k = 0, raumStand = '', raumNeu = true, gold = 0, goldZiel = 0, text = '';
  const mischen = (p, q, t) => ({ x: lerp(p.x + b / 2 / p.s, q.x + b / 2 / q.s, t) - b / 2 / lerp(p.s, q.s, t), y: lerp(p.y, q.y, t), s: lerp(p.s, q.s, t) });
  function male() {
    if (messenNoetig) messen();
    const auf = ruhig ? 1 : sanft(teil(k, ...Z.auf)), an = k > 1 ? 1 : weich(teil(kreis, 0, .7)), hebt = teil(k, ...Z.hoch), flug = teil(k, ...Z.flug), fm = weich(teil(k, ...Z.foto)), sitz = weich(teil(k, ...Z.sitz));
    // Kamera faehrt mit der Lade mit, ab „offen“ steht sie genau wie im Foto
    const fahrt = 1 - auf, weg = sanft(fahrt); kamera.position.copy(zielPos).lerp(anfang, weg);
    kamera.quaternion.copy(zielQ); if (fahrt > 0) { kamera.quaternion.slerp(anfangQ, weg); }
    const F = !hoch ? alles : ruhig ? (flug > 0 ? amOhr : amLade) : flug > 0 ? mischen(amLade, amOhr, sanft(flug)) : mischen(amLade, amAnfang, weg); rahmen = F;
    kamera.setViewOffset(FB * F.s, FH * F.s, F.x * F.s, F.y * F.s, b, h); kamera.updateMatrixWorld(true);
    m.lade.position.y = HUB * fahrt;

    const oben = hebt > 0, vorneUnscharf = weich(teil(hebt, .15, .95)) * (1 - sitz * 0), nur = fm >= 1;
    if (!oben) { stoff.opacity = 1; stoff.transparent = false; stoff.roughness = rauh; stoff.envMapIntensity = 1; ver.uVer.value = 0; }
    imFach.visible = !oben; imFach.userData.segment.rotation.z = 0; m.platz.value = 1 - teil(hebt, 0, .12);
    U.unscharf.value = Math.min(1, vorneUnscharf * 2.2); U.dunkel.value = weich(teil(hebt, .1, .9)); U.mixF.value = fm; U.sitz.value = teil(sitz, 0, .6); U.gold.value = gold; U.rahmen.value.set(F.x, F.y, F.s, 0); U.gr.value.set(b, h);
    licht.intensity = 5.2 * an; himmel.intensity = .05 + .10 * an; szene.environmentIntensity = .12 + .88 * an; licht2.intensity = 2.2; seite.intensity = an * 5 * weich(fahrt);
    licht.target.position.set(L.W * .46, L.D * .5 + 38 * fahrt, 0); licht2.target.position.copy(licht.target.position); licht.position.y = 82 + 46 * fahrt;

    // Raum nur neu rechnen, wenn sich dort etwas aendert
    const r = vorneUnscharf * (hoch ? .024 : .0155) * Math.max(b, h) * dpr / 2, stand = [auf, an, m.platz.value, F.x, F.y, F.s, oben].map(x => +x.toFixed ? (+x).toFixed(5) : x).join();
    if (!nur) {
      if (stand !== raumStand || raumNeu) { renderer.shadowMap.needsUpdate = true; renderer.setRenderTarget(A); renderer.setClearColor(0x040706, 1); renderer.clear(); renderer.render(szene, kamera); raumStand = stand; male.r = -1; }
      if (r > 0 && Math.abs(r - (male.r ?? -1)) > .05) { male.r = r; kegel.uniforms.r.value = r; feld.material = kegel; renderer.setRenderTarget(B); renderer.render(os, oc); kegel.uniforms.t.value = B.texture; kegel.uniforms.r.value = r * .36; renderer.setRenderTarget(C); renderer.render(os, oc); kegel.uniforms.t.value = A.texture; }
    }
    raumNeu = false;

    // Ring: Fach -> nach vorn -> drei Haltepunkte -> Ohr
    const zeigRing = oben && sitz < 1 && !(ruhig && flug > .5); let gross = 0;
    if (oben) {
      const f = amV => ({ u: F.x + amV.x / F.s, v: F.y + amV.y / F.s, z: AUSSEN * L.f / (amV.d / F.s) });
      const w2 = weich(teil(k, ...Z.w2)), w3 = weich(teil(k, ...Z.w3)), t1 = teil(k, ...Z.m1), t2 = teil(k, ...Z.m2), t3 = teil(k, Z.w3[1], Z.zu[1]);
      const klapp = sanft(teil(k, ...Z.klapp)) * (1 - sanft(teil(k, ...Z.zu)));
      // Drehung: y = um die Hochachse, x = Neigung, z = Stelle des Segments
      const s = ruhig ? 0 : 1, y1 = lerp(-.44, -.16, t1) * s - (1 - s) * .2, y2 = .92 + .14 * t2 * s, y3 = lerp(-.34, -.10, t3) * s - (1 - s) * .15;
      const ry = lerp(lerp(y1, y2, w2), y3, w3), rx = lerp(lerp(.20, .16, w2), .13, w3), rz = lerp(2.05, ROLLE, w3);
      const vk = { x: lerp(platzV.x, offen.x, w3), y: lerp(platzV.y, offen.y, w3), d: lerp(platzV.d * (1 + .12 * w2), offen.d, w3) }, V = f(vk);
      const t = ruhig ? 1 : sanft(hebt), tz = ruhig ? 1 : weich(teil(hebt, .06, 1)); lage(ry, rx, rz); qD.copy(qB);
      let u = lerp(fachF.u, V.u, tz), w = lerp(fachF.v, V.v, tz) - Math.sin(Math.PI * hebt) * 60 * s, z = Math.exp(lerp(Math.log(fachF.z), Math.log(V.z), t));
      qA.copy(fachQ).slerp(qD, ruhig ? 1 : weich(teil(hebt, .04, 1))); if (s) qA.multiply(Yq.setFromAxisAngle(achse, Math.PI * 2 * sanft(teil(hebt, .08, 1))));
      if (flug > 0 && !ruhig) { const a = sanft(flug); u = lerp(u, ohrF.u, a); w = lerp(w, ohrF.v, a) - Math.sin(Math.PI * a) * 46 * s; z = Math.exp(lerp(Math.log(z), Math.log(ohrF.z), a)); qA.slerp(ohrQ, a); if (s) qA.multiply(Yq.setFromAxisAngle(achse, -Math.PI * 2 * a)); }
      held.userData.dreh = rz; held.userData.z = z; setz(u, w, z, qA); held.userData.segment.rotation.z = -klapp * KLAPP;
      gross = AUSSEN * L.f / z * F.s; v.set(0, 0, 0); U.schein.value.set((u - F.x) * F.s * dpr, (h - (w - F.y) * F.s) * dpr, gross * dpr * .85, U.dunkel.value * (1 - weich(flug)));
      vorn.environmentRotation.set(0, 0, s * (.5 * t1 + .5 * t3 - .4 * w2) * (1 - flug));
    } else U.schein.value.w = 0;

    renderer.setRenderTarget(null); feld.material = ende; renderer.render(os, oc);
    if (zeigRing) { renderer.clearDepth(); stoff.opacity = 1 - weich(teil(sitz, .45, 1)); stoff.transparent = flug > .85; if (ruhig) { stoff.transparent = true; stoff.opacity = weich(hebt) * (1 - weich(teil(flug, 0, .5))); } ver.uVer.value = ruhig ? 0 : weich(teil(flug, .86, 1)); ver.uMitte.value = held.userData.z; stoff.roughness = lerp(rauh, .13, weich(flug)); stoff.envMapIntensity = 1 + .35 * weich(flug); renderer.render(vorn, kamera); }
    masse(k);
    const neu = k < Z.auf[1] - .2 ? 'vor' : k < Z.hoch[1] - .12 ? 'daten' : k < Z.m1[1] + .12 ? 'innen' : k < Z.m2[1] + .1 ? 'stark' : k < Z.flug[0] ? 'stift' : 'daten';
    if (neu !== text) { text = neu; sektion.dataset.stand = neu; }
  }

  /* ---------- Takt: zeichnet nur, wenn sich etwas bewegt und das Kapitel im Bild ist ---------- */
  let zielK = 0, laeuft = false, letzte = 0, bereit = false;
  const T = () => Math.max(1, sektion.getBoundingClientRect().height / innerHeight - 1);
  const bildfolge = t => {
    const dt = Math.min(.05, (t - letzte) / 1000 || .016); letzte = t;
    k = ruhig ? zielK : Math.abs(zielK - k) < .0006 ? zielK : k + (zielK - k) * (1 - Math.exp(-dt / .075));
    if (gold !== goldZiel) { gold = goldZiel > gold ? Math.min(goldZiel, gold + dt * 2.2) : Math.max(goldZiel, gold - dt * 2.2); const g = weich(gold); stoff.color.lerpColors(FARBE.ti.f, FARBE.au.f, g); stoff.roughness = rauh = lerp(FARBE.ti.r, FARBE.au.r, g); raumNeu = raumNeu || k < Z.hoch[0] + .01; }
    male();
    if (k !== zielK || gold !== goldZiel) requestAnimationFrame(bildfolge); else laeuft = false;
  };
  const los = () => { if (!laeuft && bereit) { laeuft = true; letzte = performance.now(); requestAnimationFrame(bildfolge); } };
  const stelle = q => { zielK = clamp(q * T() / (T() - .8), 0, 1) * 5.5; if (Math.abs(zielK - k) > 1.6) k = zielK; los(); };
  sektion.addEventListener('lauf', ev => { kreis = Math.max(ev.detail.auf, ev.detail.q > .4 ? 1 : 0); stelle(ev.detail.q); });
  sektion.querySelectorAll('.wahl button').forEach(x => { const lies = () => { if (x.getAttribute('aria-pressed') === 'true') { goldZiel = x.dataset.m === 'au' ? 1 : 0; los(); } }; new MutationObserver(lies).observe(x, { attributes: true, attributeFilter: ['aria-pressed'] }); lies(); });
  new ResizeObserver(() => { messenNoetig = true; los(); }).observe(halt); document.fonts && document.fonts.ready.then(() => { messenNoetig = true; los(); });
  leinwand.addEventListener('webglcontextlost', ev => { ev.preventDefault(); bereit = false; sektion.classList.remove('raum-da'); });
  leinwand.addEventListener('webglcontextrestored', () => { bereit = true; raumNeu = true; sektion.classList.add('raum-da'); los(); });

  const r0 = sektion.getBoundingClientRect(); kreis = clamp((innerHeight * .3 - r0.top) / (innerHeight * .85), 0, 1); zielK = k = clamp(clamp(-r0.top / Math.max(1, r0.height - innerHeight), 0, 1) * T() / (T() - .8), 0, 1) * 5.5;
  foto.append(leinwand); messen();
  // Die Lade wird ins Zwischenziel A gezeichnet, der Ring auf den Schirm: jeweils die passende Shaderfassung vorwaermen
  renderer.setRenderTarget(A); const w1 = renderer.compileAsync(szene, kamera); renderer.setRenderTarget(null); await Promise.all([w1, renderer.compileAsync(vorn, kamera)]);
  // Jede Szene einmal unsichtbar zeichnen, damit beim Scrollen nichts mehr nachgeladen wird
    for (const x of [.5, 1.25, 1.7, 3.6, 4.6, 5.05]) { k = x; raumNeu = true; male(); await atem(); }
  k = zielK; raumNeu = true; bereit = true; male(); sektion.classList.add('raum-da'); los();
  leinwand.schmuck = { stell: x => { zielK = k = x; male(); }, renderer, get k() { return k; }, male, held, L };
}

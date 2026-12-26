// kit.js: shared 3D kit for the property-developer demo sites (sky, sea, light, scroll, helpers)
import * as THREE from 'three';
export { THREE };

export const lerp = (a, b, t) => a + (b - a) * t;
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const rng = (s) => () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
export const $ = (s, w = document) => w.querySelector(s);
export const $$ = (s, w = document) => [...w.querySelectorAll(s)];

/* ---------- atmosphere: colours and light strength from the sun's height (e = sin of elevation) ---------- */
const ATM = [
  { e: -0.22, top: '#04070e', hor: '#0d1626', sun: '#8ea6e8', si: 0.5, hi: 0.28, st: 1 },
  { e: -0.03, top: '#1b2a52', hor: '#c97a5c', sun: '#ff9468', si: 0.9, hi: 0.7, st: 0.25 },
  { e: 0.12, top: '#3769a6', hor: '#f1b480', sun: '#ffc48e', si: 2.7, hi: 1.15, st: 0 },
  { e: 0.45, top: '#2c79cf', hor: '#c7dfee', sun: '#fff3df', si: 3.2, hi: 1.4, st: 0 },
].map((k) => ({ ...k, top: new THREE.Color(k.top), hor: new THREE.Color(k.hor), sun: new THREE.Color(k.sun) }));
export function atmos(e, out) {
  let i = 0; while (i < ATM.length - 2 && e > ATM[i + 1].e) i++;
  const a = ATM[i], b = ATM[i + 1], t = clamp((e - a.e) / (b.e - a.e));
  out.top.lerpColors(a.top, b.top, t); out.hor.lerpColors(a.hor, b.hor, t); out.sun.lerpColors(a.sun, b.sun, t);
  out.si = lerp(a.si, b.si, t); out.hi = lerp(a.hi, b.hi, t); out.st = lerp(a.st, b.st, t); out.night = 1 - smooth(-0.12, 0.06, e); out.e = e;
  return out;
}

const SKY_FS = /* glsl */`
uniform vec3 top, hor, sunC, sunD, low; uniform float stars; varying vec3 d;
float hash(vec3 p){ return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
void main(){
  vec3 n = normalize(d); float y = n.y;
  vec3 c = mix(hor, top, pow(clamp(y, 0., 1.), .45));
  c = mix(c, low, smoothstep(0., -.1, y));
  float s = max(dot(n, sunD), 0.);
  c += sunC * (pow(s, 1200.) * 5. + pow(s, 40.) * .32 + pow(s, 5.) * .12) * smoothstep(-.12, .0, y);
  vec3 g = floor(n * 240.);
  c += vec3(step(.9975, hash(g)) * stars * smoothstep(.03, .3, y) * (.5 + .5 * hash(g + 1.)));
  gl_FragColor = vec4(c, 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
function makeSky() {
  const u = { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, sunC: { value: new THREE.Color() }, sunD: { value: new THREE.Vector3(0, 1, 0) }, low: { value: new THREE.Color('#0b1d2a') }, stars: { value: 0 } };
  const m = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: u, fragmentShader: SKY_FS,
    vertexShader: 'varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }' });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(7000, 48, 24), m); mesh.frustumCulled = false; mesh.renderOrder = -10;
  return { mesh, u };
}

const SEA_FS = /* glsl */`
uniform float t, fogK; uniform vec3 top, hor, sunC, sunD, deep; varying vec3 w;
vec2 dirA(float a){ return vec2(cos(a), sin(a)); }
vec2 wave(vec2 p, vec2 dir, float k, float sp, float a){ return dir * (cos(dot(p, dir) * k + t * sp) * a * k); }
void main(){
  vec3 V = cameraPosition - w; float dist = length(V); V /= dist;
  float calm = 1. / (1. + dist * .007);
  vec2 q = w.xz + 2.4 * vec2(sin(w.z * .061 + t * .31), cos(w.x * .047 - t * .23)) + .7 * vec2(sin(w.z * .37 - t * .5), cos(w.x * .29 + t * .4));
  vec2 g = wave(w.xz, dirA(.35), .07, .8, 1.3) + wave(q, dirA(-.25), .13, 1.05, .6) + wave(q, dirA(.85), .23, 1.35, .3)
         + (wave(q, dirA(.05), .41, 1.8, .17) + wave(q, dirA(-.75), .83, 2.4, .075) + wave(q, dirA(1.25), 1.7, 3.1, .035) + wave(q, dirA(.5), 3.7, 4., .014)) * calm;
  vec3 N = normalize(vec3(-g.x, 1., -g.y));
  float F = .03 + .97 * pow(1. - max(dot(N, V), 0.), 5.);
  vec3 R = reflect(-V, N); R.y = abs(R.y);
  vec3 skyR = mix(hor, top, pow(clamp(R.y, 0., 1.), .45));
  float s = max(dot(R, sunD), 0.);
  vec3 c = mix(deep, skyR, F) + sunC * (pow(s, 500.) * 7. + pow(s, 50.) * .45) * smoothstep(-.1, .02, sunD.y);
  c = mix(c, hor, 1. - exp(-dist * dist * fogK));
  gl_FragColor = vec4(c, 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
function makeSea(sky, y) {
  const u = { t: { value: 0 }, fogK: { value: 0 }, top: sky.u.top, hor: sky.u.hor, sunC: sky.u.sunC, sunD: sky.u.sunD, deep: { value: new THREE.Color() } };
  const m = new THREE.ShaderMaterial({ uniforms: u, fragmentShader: SEA_FS, fog: false,
    vertexShader: 'varying vec3 w; void main(){ vec4 p = modelMatrix * vec4(position, 1.); w = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }' });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(14000, 14000), m); mesh.rotation.x = -Math.PI / 2; mesh.position.y = y; mesh.frustumCulled = false;
  return { mesh, u };
}

/* ---------- geometry helpers ---------- */
export const mat = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.86, metalness: 0, ...o });
const BOX = new THREE.BoxGeometry(1, 1, 1);
// y is the underside of the box
export function box(parent, m, w, h, d, x, y, z, o = {}) {
  const b = new THREE.Mesh(BOX, m); b.scale.set(w, h, d); b.position.set(x, y + h / 2, z); if (o.ry) b.rotation.y = o.ry;
  b.castShadow = o.cast !== false; b.receiveShadow = o.receive !== false; parent.add(b); return b;
}
// many boxes (or another shape) in one draw call
export class Batch {
  constructor(m, o = {}) { this.m = m; this.o = o; this.list = []; }
  add(w, h, d, x, y, z, ry = 0, color) { this.list.push([w, h, d, x, y + h / 2, z, ry, color]); return this; }
  build(parent) {
    const im = new THREE.InstancedMesh(this.o.geo || BOX, this.m, Math.max(1, this.list.length)), q = new THREE.Quaternion(), M = new THREE.Matrix4(), c = new THREE.Color(), up = new THREE.Vector3(0, 1, 0), P = new THREE.Vector3(), S = new THREE.Vector3();
    this.list.forEach((a, i) => { q.setFromAxisAngle(up, a[6]); M.compose(P.set(a[3], a[4], a[5]), q, S.set(a[0], a[1], a[2])); im.setMatrixAt(i, M); if (a[7] !== undefined) im.setColorAt(i, c.set(a[7])); });
    im.count = this.list.length; im.castShadow = this.o.cast !== false; im.receiveShadow = this.o.receive !== false; im.frustumCulled = false; parent.add(im); return im;
  }
}
// palms: spots = [[x, y, z, height]]
export function palms(parent, spots, seed = 7) {
  const r = rng(seed), trunk = new THREE.CylinderGeometry(0.16, 0.26, 1, 6); trunk.translate(0, 0.5, 0);
  const frond = new THREE.ConeGeometry(0.55, 1, 4); frond.translate(0, 0.5, 0);
  const tm = new THREE.InstancedMesh(trunk, mat('#7a6650'), spots.length), fm = new THREE.InstancedMesh(frond, mat('#3f6b3a', { roughness: 0.7 }), spots.length * 9);
  const M = new THREE.Matrix4(), q = new THREE.Quaternion(), P = new THREE.Vector3(), S = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0), dir = new THREE.Vector3(), c = new THREE.Color();
  spots.forEach(([x, y, z, h = 7], i) => {
    q.setFromAxisAngle(dir.set(r() - 0.5, 0, r() - 0.5).normalize(), 0.06); M.compose(P.set(x, y, z), q, S.set(1, h, 1)); tm.setMatrixAt(i, M);
    for (let k = 0; k < 9; k++) {
      const a = (k / 9) * 6.283 + r() * 0.5, droop = 0.15 + r() * 0.5;
      q.setFromUnitVectors(up, dir.set(Math.cos(a), 0.55 - droop, Math.sin(a)).normalize());
      M.compose(P.set(x, y + h - 0.1, z), q, S.set(1, 2.6 + r() * 1.3, 0.16)); fm.setMatrixAt(i * 9 + k, M); fm.setColorAt(i * 9 + k, c.setHSL(0.3 + r() * 0.04, 0.32, 0.26 + r() * 0.08));
    }
  });
  for (const m of [tm, fm]) { m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false; parent.add(m); }
}
// cypresses (cones) and round bushes or olive crowns; spots = [[x, y, z, size]]
export function greens(parent, spots, kind = 'bush', seed = 3, tint = [0.27, 0.3, 0.3]) {
  const r = rng(seed), geo = kind === 'cypress' ? new THREE.ConeGeometry(0.5, 1, 7) : new THREE.IcosahedronGeometry(0.5, 1); geo.translate(0, 0.5, 0);
  const im = new THREE.InstancedMesh(geo, mat('#ffffff', { roughness: 0.95, flatShading: kind !== 'cypress' }), Math.max(1, spots.length)), M = new THREE.Matrix4(), q = new THREE.Quaternion(), P = new THREE.Vector3(), S = new THREE.Vector3(), c = new THREE.Color();
  spots.forEach(([x, y, z, s = 1], i) => {
    q.setFromAxisAngle(P.set(0, 1, 0), r() * 6.28);
    if (kind === 'cypress') S.set(s * 1.1, s * (5 + r() * 2.5), s * 1.1); else S.set(s * (1 + r() * 0.5), s * (0.75 + r() * 0.4), s * (1 + r() * 0.5));
    M.compose(P.set(x, y, z), q, S); im.setMatrixAt(i, M); im.setColorAt(i, c.setHSL(tint[0] + (r() - 0.5) * 0.05, tint[1] + r() * 0.12, tint[2] + (r() - 0.5) * 0.08));
  });
  im.count = spots.length; im.castShadow = true; im.receiveShadow = true; im.frustumCulled = false; parent.add(im); return im;
}
const RIDGES = [];
// flat mountain silhouette far away, softened by the fog
export function ridge(parent, { z, x0 = -3200, x1 = 3200, h = 300, base = -5, color = '#6f8296', seed = 5, face = 0 }) {
  const r = rng(seed), s = new THREE.Shape(), n = 46; s.moveTo(x0, base);
  for (let i = 0; i <= n; i++) { const t = i / n; s.lineTo(lerp(x0, x1, t), base + h * (0.35 + 0.65 * Math.sin(t * Math.PI)) * (0.55 + 0.45 * r())); }
  s.lineTo(x1, base);
  const m = new THREE.Mesh(new THREE.ShapeGeometry(s), new THREE.MeshBasicMaterial({ color, fog: true, side: THREE.DoubleSide })); m.position.z = z; m.rotation.y = face; m.userData.c = new THREE.Color(color); RIDGES.push(m); parent.add(m); return m;
}

/* ---------- camera path through key views ---------- */
export function path(keys) {
  const cp = new THREE.CatmullRomCurve3(keys.map((k) => new THREE.Vector3(...k.pos)), false, 'centripetal'), ca = new THREE.CatmullRomCurve3(keys.map((k) => new THREE.Vector3(...k.at)), false, 'centripetal');
  const P = new THREE.Vector3(), A = new THREE.Vector3();
  return (cam, p, portrait) => {
    let i = 0; while (i < keys.length - 2 && p > keys[i + 1].p) i++;
    const a = keys[i], b = keys[i + 1], f = clamp((p - a.p) / (b.p - a.p)), u = (i + f) / (keys.length - 1);
    cp.getPoint(u, P); ca.getPoint(u, A);
    const back = portrait ? lerp(a.pm ?? 1.5, b.pm ?? 1.5, f) : 1; if (back !== 1) P.sub(A).multiplyScalar(back).add(A);
    cam.fov = lerp(a.fov ?? 38, b.fov ?? 38, f) * (portrait ? 1.18 : 1); cam.position.copy(P); cam.lookAt(A); cam.updateProjectionMatrix();
    return { P, A };
  };
}

/* ---------- start: renderer, light, sky, scroll progress, frame loop ---------- */
export function boot({ canvas, init, frame, far = 9000, exposure = 0.95, fog = 0.00055, seaY = null, deep = '#0b4a63' }) {
  // without WebGL the page stays readable: the canvas is hidden and the text sits on the page colour
  const dbg = new URLSearchParams(location.search).has('debug'), fail = (e) => { document.documentElement.classList.add('no3d'); if (dbg) document.title = 'ERR ' + (e && e.message || e); return null; };
  let R; try { R = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); } catch (e) { return fail(e); }
  R.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap;
  R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = exposure;
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(38, 1, 0.5, far);
  const sun = new THREE.DirectionalLight(0xffffff, 3), hemi = new THREE.HemisphereLight(0xffffff, 0x8f887c, 1);
  sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.5; scene.add(sun, sun.target, hemi);
  const sky = makeSky(); scene.add(sky.mesh); scene.fog = new THREE.FogExp2(0xffffff, fog);
  const sea = seaY === null ? null : makeSea(sky, seaY); if (sea) { scene.add(sea.mesh); sea.u.fogK.value = fog * fog; }
  const pm = new THREE.PMREMGenerator(R), envScene = new THREE.Scene(); envScene.add(new THREE.Mesh(sky.mesh.geometry, sky.mesh.material));
  let envRT = null, envE = 9; const COOL = new THREE.Color('#93a6d6'), deepC = new THREE.Color(deep), moon = new THREE.Vector3();
  const atm = { top: sky.u.top.value, hor: sky.u.hor.value, sun: sky.u.sunC.value, si: 1, hi: 1, st: 0, night: 0, e: 1 };
  const ctx = { THREE, R, scene, cam, sun, hemi, sky, sea, atm, portrait: false, shadow: { c: new THREE.Vector3(), size: 120 },
    // dir points at the sun; below the horizon a weak moon takes over
    setSun(dir) {
      atmos(dir.y, atm); sky.u.low.value.copy(atm.hor).multiplyScalar(0.5); sky.u.sunD.value.copy(dir); sky.u.stars.value = atm.st; scene.fog.color.copy(atm.hor);
      const d = dir.y > -0.02 ? dir : moon.set(-dir.x * 0.6, 0.55, -dir.z * 0.6).normalize(), s = ctx.shadow;
      sun.position.copy(s.c).addScaledVector(d, s.size * 3); sun.target.position.copy(s.c); sun.color.copy(atm.sun).lerp(COOL, atm.night * 0.85); sun.intensity = atm.si;
      const sc = sun.shadow.camera; if (sc.right !== s.size) { sc.left = sc.bottom = -s.size; sc.right = sc.top = s.size; sc.near = 1; sc.far = s.size * 6; sc.updateProjectionMatrix(); }
      hemi.intensity = atm.hi; hemi.color.copy(atm.top).lerp(atm.hor, 0.45).lerp(COOL, atm.night * 0.6); hemi.groundColor.copy(atm.hor).lerp(COOL, atm.night * 0.6).multiplyScalar(0.45);
      for (const m of RIDGES) m.material.color.copy(m.userData.c).multiplyScalar(0.1 + 0.9 * (1 - atm.night));
      if (sea) sea.u.deep.value.copy(deepC).multiplyScalar(0.12 + 0.88 * (1 - atm.night));
      if (Math.abs(dir.y - envE) > 0.035) { envE = dir.y; const rt = pm.fromScene(envScene, 0.03, 1, 20000); scene.environment = rt.texture; if (envRT) envRT.dispose(); envRT = rt; }
    } };
  try { init(ctx); } catch (e) { return fail(e); }
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches, shot = new URLSearchParams(location.search).has('shot');
  let T = 0, target = 0, prev = performance.now(), seen = true;
  const read = () => { const m = document.documentElement.scrollHeight - innerHeight; target = m > 0 ? clamp(scrollY / m) : 0; };
  const size = () => { const w = canvas.clientWidth, h = canvas.clientHeight; R.setSize(w, h, false); cam.aspect = w / h; ctx.portrait = w < h * 0.85; cam.updateProjectionMatrix(); };
  function draw(now, jump) {
    const dt = Math.min(0.1, (now - prev) / 1000); prev = now;
    T = jump ? target : T + (target - T) * (1 - Math.exp(-dt * 4.5)); if (Math.abs(target - T) < 1e-4) T = target;
    const time = still || shot ? 4 : now / 1000; frame(ctx, T, time, dt); sky.mesh.position.copy(cam.position); if (sea) sea.u.t.value = time; R.render(scene, cam);
  }
  addEventListener('scroll', read, { passive: true }); new ResizeObserver(() => { size(); read(); if (shot) draw(performance.now(), true); }).observe(canvas);
  document.addEventListener('visibilitychange', () => { seen = !document.hidden; });
  size(); read(); T = target; try { draw(performance.now(), true); } catch (e) { return fail(e); }
  if (dbg) document.title = 'OK ' + R.getContext().getParameter(R.getContext().VERSION);
  if (shot) window.__snap = () => { size(); read(); draw(performance.now(), true); draw(performance.now(), true); };
  else requestAnimationFrame(function loop(now) { requestAnimationFrame(loop); if (seen) draw(now, false); });
  document.documentElement.dataset.ready = '1';
  return ctx;
}

/* ---------- three languages: every element with data-t gets its text from the list ---------- */
export function i18n(dict, langs = ['en', 'de', 'ru']) {
  let cur = 0; const subs = [];
  const apply = () => {
    document.documentElement.lang = langs[cur];
    $$('[data-t]').forEach((n) => { const v = dict[n.dataset.t]; if (v) n.textContent = v[cur]; });
    $$('[data-ph]').forEach((n) => { const v = dict[n.dataset.ph]; if (v) n.placeholder = v[cur]; });
    $$('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === langs[cur])));
    subs.forEach((f) => f());
  };
  $$('[data-lang]').forEach((b) => b.addEventListener('click', () => { cur = langs.indexOf(b.dataset.lang); apply(); }));
  const api = { t: (k) => (dict[k] || [k, k, k])[cur], get lang() { return langs[cur]; }, num: (x, o) => new Intl.NumberFormat(langs[cur], o).format(x), onChange(f) { subs.push(f); f(); } };
  apply(); return api;
}
// sections fade in while they are on screen
export function reveal(sel = 'main section') { const io = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('on', e.isIntersecting)), { threshold: 0.3 }); $$(sel).forEach((s) => io.observe(s)); }
// demo forms never send anything
export function demoForm(form, note, text) { form.addEventListener('submit', (e) => { e.preventDefault(); note.textContent = text(); form.reset(); }); }

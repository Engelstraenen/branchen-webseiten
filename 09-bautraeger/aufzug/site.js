// Thalora One: a 34-level tower on the Limassol seafront. The scroll is the lift ride, the day turns into night on the way up.
import { THREE, boot, path, mat, box, Batch, palms, ridge, rng, lerp, smooth, i18n, reveal, demoForm, $ } from '../kit.js';

const TXT = {
  nav_cta: ['Enquire', 'Anfragen', 'Запрос'],
  h_lead: ['Thirty-four levels of homes on the Limassol seafront. Scroll and ride up.', '34 Etagen Wohnen direkt an der Küste von Limassol. Scrollen Sie und fahren Sie nach oben.', '34 этажа у самого моря в Лимасоле. Листайте вниз и поднимайтесь наверх.'],
  h_hint: ['Scroll to go up', 'Scrollen, um hochzufahren', 'Листайте, чтобы подняться'],
  a_t: ['Forty metres from the water.', 'Vierzig Meter bis zum Wasser.', 'Сорок метров до воды.'],
  a_p: ['The tower stands on the coast road between the old port and the marina. The beach is across the promenade.', 'Der Turm steht an der Küstenstraße zwischen Altem Hafen und Marina. Der Strand liegt gleich hinter der Promenade.', 'Башня стоит на прибрежной дороге между старым портом и мариной. Пляж начинается сразу за набережной.'],
  a_1: ['40 m to the beach', '40 m zum Strand', '40 м до пляжа'],
  a_2: ['12 minutes on foot to the marina', '12 Minuten zu Fuß zur Marina', '12 минут пешком до марины'],
  a_3: ['45 minutes to Larnaca airport', '45 Minuten zum Flughafen Larnaka', '45 минут до аэропорта Ларнаки'],
  t_t: ['Each level turns 1.6° towards the sea.', 'Jede Etage dreht sich um 1,6° zum Meer.', 'Каждый этаж повёрнут на 1,6° к морю.'],
  t_p: ['The twist gives every home a corner terrace: open water in front, the Troodos mountains behind.', 'Durch die Drehung bekommt jede Wohnung eine Eckterrasse: vorn das offene Meer, hinten das Troodos-Gebirge.', 'Благодаря повороту у каждой квартиры угловая терраса: впереди открытое море, позади горы Троодос.'],
  t_1: ['34 levels', '34 Etagen', '34 этажа'], t_2: ['129 m high', '129 m hoch', '129 м в высоту'], t_3: ['86 residences', '86 Wohnungen', '86 резиденций'],
  p_t: ['Choose your level.', 'Wählen Sie Ihre Etage.', 'Выберите свой этаж.'],
  p_p: ['Move the slider. The tower lights up your level and the panel shows what it offers.', 'Bewegen Sie den Regler. Der Turm zeigt Ihre Etage, die Tafel zeigt, was sie bietet.', 'Двигайте ползунок. Башня подсветит ваш этаж, а панель покажет, что на нём есть.'],
  p_label: ['Level', 'Etage', 'Этаж'], p_h: ['Above the sea', 'Über dem Meer', 'Над морем'], p_v: ['View to the horizon', 'Blick bis zum Horizont', 'Вид до горизонта'],
  p_n: ['Homes on this level', 'Wohnungen auf der Etage', 'Квартир на этаже'], p_c: ['Prices from', 'Preise ab', 'Цены от'], p_req: ['on request', 'auf Anfrage', 'по запросу'],
  e_t: ['Up here the sun sets at eye level.', 'Hier oben geht die Sonne auf Augenhöhe unter.', 'Здесь солнце садится на уровне глаз.'],
  e_p: ['Level 34 holds a single home: a duplex with its own roof pool. When the city lights come on, you are already home.', 'Auf Etage 34 liegt nur eine Wohnung: eine Maisonette mit eigenem Dachpool. Wenn unten die Lichter angehen, sind Sie schon zu Hause.', 'На 34-м этаже всего одна резиденция: дуплекс с собственным бассейном на крыше. Когда в городе зажигаются огни, вы уже дома.'],
  r_t: ['Residences', 'Wohnungen', 'Резиденции'], r_1: ['One bedroom', 'Ein Schlafzimmer', 'Одна спальня'], r_2: ['Two bedrooms', 'Zwei Schlafzimmer', 'Две спальни'], r_3: ['Three bedrooms', 'Drei Schlafzimmer', 'Три спальни'], r_4: ['Penthouse duplex', 'Penthouse-Maisonette', 'Пентхаус-дуплекс'], r_from: ['from', 'ab', 'от'],
  f_t: ['Ask for the floor plans', 'Grundrisse anfordern', 'Запросить планировки'], f_name: ['Your name', 'Ihr Name', 'Ваше имя'], f_mail: ['E-mail', 'E-Mail', 'E-mail'], f_send: ['Send request', 'Anfrage senden', 'Отправить запрос'],
  f_done: ['Demo: your request was not sent anywhere.', 'Demo: Ihre Anfrage wurde nirgendwohin gesendet.', 'Демо: запрос никуда не отправлен.'],
  foot: ['Fictional demo by PROJEKT EX. The tower, its developer, all figures and prices are invented.', 'Fiktive Demo von PROJEKT EX. Turm, Bauträger, alle Zahlen und Preise sind erfunden.', 'Вымышленная демо-страница PROJEKT EX. Башня, застройщик, все цифры и цены придуманы.'],
};
const tr = i18n(TXT); reveal(); demoForm($('#form'), $('#note'), () => tr.t('f_done'));

const N = 34, FH = 3.5, BASE = 10, CX = 0, CZ = -15, TW = 1.6 * Math.PI / 180;
const at = (x, z, a) => [CX + x * Math.cos(a) + z * Math.sin(a), CZ - x * Math.sin(a) + z * Math.cos(a)]; // a point on a turned floor plate
const euro = (x) => tr.num(x, { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
let glow, lights, ring, ridges = [], sel = 27, lastL = -1;

/* ---------- level picker and price list ---------- */
function level(l) { const h = BASE + l * FH; return { h, view: 3.57 * Math.sqrt(h), n: l >= 33 ? 1 : l >= 25 ? 2 : l >= 9 ? 3 : 4, price: l >= 33 ? null : l >= 25 ? 1900000 + (l - 25) * 90000 : l >= 9 ? 1150000 + (l - 9) * 35000 : 690000 + (l - 1) * 18000 }; }
function showLevel() {
  const d = level(sel); $('#o_l').textContent = sel; $('#o_h').textContent = `${tr.num(Math.round(d.h))} m`; $('#o_v').textContent = `${tr.num(Math.round(d.view))} km`; $('#o_n').textContent = d.n; $('#o_c').textContent = d.price ? euro(d.price) : tr.t('p_req');
}
$('#pick').addEventListener('input', (e) => { sel = +e.target.value; showLevel(); });
tr.onChange(() => {
  showLevel(); lastL = -1;
  $('#homes').innerHTML = [['r_1', 78, 690000], ['r_2', 124, 1150000], ['r_3', 186, 1900000], ['r_4', 420, null]].map(([k, m, p]) => `<tr><td>${tr.t(k)}</td><td>${m} m²</td><td>${p ? `${tr.t('r_from')} ${euro(p)}` : tr.t('p_req')}</td></tr>`).join('');
});

/* ---------- the scene ---------- */
function init(ctx) {
  const { scene } = ctx, r = rng(11); ctx.shadow.c.set(0, 55, CZ); ctx.shadow.size = 150;
  // land, beach, promenade, coast road
  box(scene, mat('#d9d4c8'), 7000, 3, 3500, 0, -1.5, -1718, { cast: false }); box(scene, mat('#eadfc6'), 7000, 2.4, 22, 0, -1.6, 43, { cast: false });
  box(scene, mat('#d9d3c8'), 7000, 0.2, 12, 0, 1.5, 24, { cast: false }); box(scene, mat('#383b3e'), 7000, 0.12, 11, 0, 1.5, 9.5, { cast: false });
  const spots = []; for (let x = -420; x <= 420; x += 15) spots.push([x + (r() - 0.5) * 3, 1.7, 27 + (r() - 0.5) * 2, 6.5 + r() * 3]);
  for (const x of [-19, -11, 11, 19]) spots.push([x, BASE, 0.5, 5.5]); palms(scene, spots, 3);
  // podium with shop glass and a lap pool on its roof
  const stone = mat('#e7ddcb', { roughness: 0.8 }), dark = mat('#17262e', { metalness: 0.9, roughness: 0.12 }), water = mat('#27c2c9', { emissive: '#0b6f7a', emissiveIntensity: 0.6, roughness: 0.1, metalness: 0.3 });
  box(scene, stone, 46, BASE - 1.5, 36, CX, 1.5, CZ); box(scene, dark, 41, 4.6, 0.3, CX, 2.2, CZ + 18.05, { cast: false }); box(scene, dark, 0.3, 4.6, 30, CX + 23.05, 2.2, CZ, { cast: false }); box(scene, dark, 0.3, 4.6, 30, CX - 23.05, 2.2, CZ, { cast: false });
  box(scene, water, 30, 0.25, 3.4, CX, BASE - 0.1, CZ + 14.6, { cast: false });
  // tower: slab, glass, fins, balcony glass, brass corner columns and the night windows, level by level
  const slabs = new Batch(mat('#f2eee5', { roughness: 0.7 })), glass = new Batch(mat('#86a8b6', { metalness: 1, roughness: 0.06, envMapIntensity: 1.1 })), fins = new Batch(mat('#2b3035', { metalness: 0.6, roughness: 0.4 }), { cast: false });
  const rails = new Batch(new THREE.MeshStandardMaterial({ color: '#c4e6e2', transparent: true, opacity: 0.2, roughness: 0.05, metalness: 0.3, depthWrite: false }), { cast: false, receive: false });
  const cols = new Batch(mat('#b48f58', { metalness: 0.85, roughness: 0.3 })), win = new Batch(new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0, toneMapped: false, depthWrite: false }), { cast: false, receive: false });
  for (let i = 0; i < N; i++) {
    const y = BASE + i * FH, a = i * TW;
    slabs.add(27, 0.45, 21, CX, y, CZ, a); glass.add(22, FH - 0.45, 16, CX, y + 0.45, CZ, a);
    for (const s of [-1, 1]) {
      for (let x = -11; x <= 11.01; x += 2.2) { const [wx, wz] = at(x, s * 8.08, a); fins.add(0.1, FH - 0.45, 0.34, wx, y + 0.45, wz, a); }
      for (let z = -6; z <= 6.01; z += 2) { const [wx, wz] = at(s * 11.08, z, a); fins.add(0.34, FH - 0.45, 0.1, wx, y + 0.45, wz, a); }
      let q = at(0, s * 10.35, a); rails.add(27, 1.1, 0.05, q[0], y + 0.45, q[1], a); q = at(s * 13.35, 0, a); rails.add(0.05, 1.1, 21, q[0], y + 0.45, q[1], a);
      for (const t of [-1, 1]) { const [wx, wz] = at(s * 12.4, t * 9.4, a); cols.add(0.45, FH, 0.45, wx, y, wz, a); }
      for (let k = -2; k <= 2; k++) if (r() < 0.62) { const [wx, wz] = at(k * 4.4, s * 8.14, a); win.add(4, FH - 1.1, 0.06, wx, y + 0.8, wz, a, r() < 0.5 ? '#ffd49a' : '#fff0d2'); }
      for (let k = -1; k <= 1; k++) if (r() < 0.62) { const [wx, wz] = at(s * 11.14, k * 5.1, a); win.add(0.06, FH - 1.1, 4.6, wx, y + 0.8, wz, a, r() < 0.5 ? '#ffd49a' : '#ffe6bd'); }
    }
  }
  // roof: slab, pool, pavilion, brass pergola
  const top = BASE + N * FH, ta = N * TW; slabs.add(27, 0.6, 21, CX, top, CZ, ta);
  let q = at(-5, 5.5, ta); box(scene, water, 12, 0.3, 4.2, q[0], top + 0.5, q[1], { ry: ta, cast: false }); q = at(6.5, -3.5, ta); glass.add(9, 3.2, 8, q[0], top + 0.6, q[1], ta); slabs.add(10.5, 0.3, 9.5, q[0], top + 3.8, q[1], ta);
  for (const [x, z] of [[-11.5, 3], [-11.5, 8.6], [1.5, 3], [1.5, 8.6]]) { q = at(x, z, ta); cols.add(0.22, 3.2, 0.22, q[0], top + 0.6, q[1], ta); }
  for (let x = -11.5; x <= 1.6; x += 1.3) { q = at(x, 5.8, ta); cols.add(0.12, 0.12, 6.2, q[0], top + 3.8, q[1], ta); }
  for (const b of [slabs, glass, fins, cols, rails]) b.build(scene);
  glow = win.build(scene); glow.renderOrder = 3;
  // brass frame that marks the chosen level
  ring = new THREE.Group(); const rm = new THREE.MeshBasicMaterial({ color: '#ffcf7a', toneMapped: false, transparent: true, opacity: 0 }); ring.material = rm;
  for (const s of [-1, 1]) { box(ring, rm, 27.7, 0.55, 0.3, 0, 0, s * 10.65, { cast: false, receive: false }); box(ring, rm, 0.3, 0.55, 21.6, s * 13.65, 0, 0, { cast: false, receive: false }); }
  ring.position.set(CX, 0, CZ); scene.add(ring);
  // the city: low blocks, a few towers near the coast, and their lights at night
  const city = new Batch(mat('#ffffff', { roughness: 0.92 })), c = rng(5), pal = ['#f4f1ea', '#ece8df', '#e6e1d6', '#f8f6f1', '#e1dccf', '#efebe2'], pts = [];
  const house = (x, z, w, d, h) => { city.add(w, h, d, x, 1.5, z, 0, pal[Math.floor(c() * pal.length)]); for (let k = Math.floor(h / 3.5); k > 0; k--) if (c() < 0.75) { const side = c(); pts.push(side < 0.6 ? x + (c() - 0.5) * w : x + (side < 0.8 ? -1 : 1) * (w / 2 + 0.2), 3 + c() * (h - 3), side < 0.6 ? z + d / 2 + 0.2 : z + (c() - 0.5) * d); } };
  for (let x = -900; x <= 900; x += 40) if (Math.abs(x) > 70) house(x + (c() - 0.5) * 8, -14 + (c() - 0.5) * 8, 20 + c() * 10, 18 + c() * 10, c() < 0.16 && Math.abs(x) > 230 ? 55 + c() * 60 : 14 + c() * 20);
  for (let x = -900; x <= 900; x += 34) for (let z = -70; z >= -1100; z -= 36) if (c() > 0.18) house(x + (c() - 0.5) * 10, z + (c() - 0.5) * 10, 14 + c() * 12, 14 + c() * 12, z > -220 && c() < 0.1 && Math.abs(x) > 160 ? 42 + c() * 55 : 7 + c() * 15);
  city.build(scene);
  const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
  lights = new THREE.Points(pg, new THREE.PointsMaterial({ color: '#ffd7a0', size: 2.2, sizeAttenuation: false, transparent: true, opacity: 0, depthWrite: false, toneMapped: false, fog: false })); lights.frustumCulled = false; scene.add(lights);
  for (const o of [{ z: -2400, h: 360, color: '#8091a6', seed: 4 }, { z: -1700, h: 190, color: '#93a0ad', seed: 9 }]) { const m = ridge(scene, o); m.userData.c = new THREE.Color(o.color); ridges.push(m); }
}

const SUN = new THREE.Vector3(), lv = $('#lv'), lm = $('#lm'), lift = $('.lift');
const fly = path([
  { p: 0, pos: [70, 5, 190], at: [0, 66, -15], fov: 40, pm: 1.55 },
  { p: 0.19, pos: [84, 20, 96], at: [0, 52, -15] },
  { p: 0.39, pos: [82, 58, 74], at: [0, 64, -15] },
  { p: 0.58, pos: [74, 112, 60], at: [-4, 104, -15], pm: 1.7 },
  { p: 0.77, pos: [12, 137.5, 2], at: [-420, 104, 170], fov: 46, pm: 1 },
  { p: 1, pos: [-170, 46, 250], at: [20, 62, -15], fov: 36, pm: 1.4 },
]);
function frame(ctx, p, time) {
  // afternoon at the foot, sunset at the roof, night on the way out
  const e = p < 0.5 ? lerp(0.42, 0.2, p / 0.5) : p < 0.77 ? lerp(0.2, 0.035, (p - 0.5) / 0.27) : lerp(0.035, -0.24, (p - 0.77) / 0.23), a = lerp(48, 80, p) * Math.PI / 180, c = Math.sqrt(1 - e * e);
  ctx.setSun(SUN.set(-Math.sin(a) * c, e, Math.cos(a) * c));
  const { A } = fly(ctx.cam, p, ctx.portrait), w = smooth(0.5, 0.57, p) * (1 - smooth(0.63, 0.7, p)), yl = BASE + (sel - 0.5) * FH;
  if (w > 0) { ctx.cam.position.y = lerp(ctx.cam.position.y, yl + 7, w); A.y = lerp(A.y, yl, w); ctx.cam.lookAt(A); }
  const n = ctx.atm.night; glow.material.opacity = n * 0.92; lights.material.opacity = n; for (const m of ridges) m.material.color.copy(m.userData.c).multiplyScalar(0.1 + 0.9 * (1 - n));
  ring.visible = w > 0.02; ring.material.opacity = w * (0.8 + 0.2 * Math.sin(time * 2.2)); ring.position.y = BASE + (sel - 1) * FH - 0.05; ring.rotation.y = (sel - 1) * TW;
  const L = w > 0.5 ? sel : Math.round(N * smooth(0.08, 0.6, p));
  if (L !== lastL) { lastL = L; lv.textContent = String(L).padStart(2, '0'); lm.textContent = `${tr.num(Math.round(L ? BASE + L * FH : 0))} m`; lift.style.setProperty('--lv', L / N); }
  lift.style.opacity = 1 - smooth(0.86, 0.93, p);
}
boot({ canvas: $('#c'), init, frame, seaY: 0, deep: '#0c4f6b', fog: 0.0005 });

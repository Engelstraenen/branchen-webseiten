// Orelia Hills: twelve villas on three terraces above the Paphos coast. The visitor moves the sun and picks a plot on the hill.
import { THREE, boot, path, mat, box, Batch, palms, greens, ridge, rng, lerp, clamp, smooth, i18n, reveal, demoForm, $, $$ } from '../kit.js';

const TXT = {
  nav_cta: ['Book a visit', 'Besichtigung buchen', 'Записаться на просмотр'],
  h_lead: ['Twelve villas on a south-facing slope above the Paphos coast. Every one keeps its view of the sea.', 'Zwölf Villen an einem Südhang über der Küste von Paphos. Jede behält ihren Blick aufs Meer.', 'Двенадцать вилл на южном склоне над побережьем Пафоса. У каждой остаётся вид на море.'],
  m_t: ['Twelve plots on three terraces.', 'Zwölf Grundstücke auf drei Terrassen.', 'Двенадцать участков на трёх террасах.'],
  m_p: ['Tap a plot on the hill or in the plan.', 'Tippen Sie auf ein Grundstück am Hang oder im Plan.', 'Нажмите на участок на склоне или на плане.'],
  st_available: ['available', 'frei', 'свободен'], st_reserved: ['reserved', 'reserviert', 'забронирован'], st_sold: ['sold', 'verkauft', 'продан'],
  c_name: ['Plot', 'Grundstück', 'Участок'], c_plot: ['Plot size', 'Grundstücksgröße', 'Площадь участка'], c_home: ['Living area', 'Wohnfläche', 'Жилая площадь'], c_beds: ['Bedrooms', 'Schlafzimmer', 'Спальни'], c_price: ['Price', 'Preis', 'Цена'],
  s_t: ['Put the sun where you want it.', 'Stellen Sie die Sonne, wohin Sie wollen.', 'Поставьте солнце туда, куда хотите.'],
  s_p: ['Drag the time. Shadows, pool and sky follow. This is the light you will live in.', 'Ziehen Sie an der Uhrzeit. Schatten, Pool und Himmel folgen. In diesem Licht werden Sie wohnen.', 'Двигайте время. Тени, бассейн и небо меняются вслед. В этом свете вы будете жить.'],
  s_auto: ['Let the day run with the scroll again', 'Tag wieder mit dem Scrollen laufen lassen', 'Снова вести день прокруткой'],
  v_t: ['The house.', 'Das Haus.', 'Дом.'],
  v_p: ['Two white volumes, the upper one pushed forward to shade the terrace below. Glass to the south, thick walls to the north.', 'Zwei weiße Baukörper, der obere nach vorn geschoben, damit er die Terrasse darunter beschattet. Glas nach Süden, dicke Wände nach Norden.', 'Два белых объёма: верхний выдвинут вперёд и даёт тень террасе. Стекло на юг, толстые стены на север.'],
  v_1: ['3 or 4 bedrooms, 210 to 265 m²', '3 oder 4 Schlafzimmer, 210 bis 265 m²', '3 или 4 спальни, от 210 до 265 м²'],
  v_2: ['Pool 10 × 3.6 m with a stone deck', 'Pool 10 × 3,6 m mit Steinterrasse', 'Бассейн 10 × 3,6 м с каменной террасой'],
  v_3: ['Solar roof and heat pump, energy class A', 'Solardach und Wärmepumpe, Energieklasse A', 'Солнечная крыша и тепловой насос, класс энергоэффективности A'],
  v_4: ['Handover from spring 2028', 'Übergabe ab Frühjahr 2028', 'Передача ключей с весны 2028 года'],
  e_t: ['The pool faces the sunset.', 'Der Pool schaut in den Sonnenuntergang.', 'Бассейн смотрит на закат.'],
  e_p: ['In the evening the sun goes down over the water. The terraces are stepped so that no roof stands in the way.', 'Abends geht die Sonne über dem Wasser unter. Die Terrassen sind so gestuft, dass kein Dach im Weg steht.', 'Вечером солнце садится в море. Террасы идут уступами, и ни одна крыша не закрывает вид.'],
  k_t: ['Come and stand on your plot.', 'Stellen Sie sich auf Ihr Grundstück.', 'Приезжайте и встаньте на свой участок.'],
  k_sum: ['{a} plots are available, {r} are reserved, {s} are sold.', '{a} Grundstücke sind frei, {r} reserviert, {s} verkauft.', 'Свободно участков: {a}, забронировано: {r}, продано: {s}.'],
  f_name: ['Your name', 'Ihr Name', 'Ваше имя'], f_mail: ['E-mail', 'E-Mail', 'E-mail'], f_send: ['Book a visit', 'Besichtigung buchen', 'Записаться'],
  f_done: ['Demo: your request was not sent anywhere.', 'Demo: Ihre Anfrage wurde nirgendwohin gesendet.', 'Демо: запрос никуда не отправлен.'],
  foot: ['Fictional demo by PROJEKT EX. Orelia Hills, its developer, all plots, figures and prices are invented.', 'Fiktive Demo von PROJEKT EX. Orelia Hills, der Bauträger, alle Grundstücke, Zahlen und Preise sind erfunden.', 'Вымышленная демо-страница PROJEKT EX. Orelia Hills, застройщик, все участки, цифры и цены придуманы.'],
};
const tr = i18n(TXT); reveal(); demoForm($('#form'), $('#note'), () => tr.t('f_done'));

/* ---------- the twelve plots ---------- */
const PW = 44, PD = 42, Y0 = 12, RISE = 5.5, COLOR = { available: '#7d8f3f', reserved: '#d79a26', sold: '#9aa1a6' }, pr = rng(21);
const ST = ['sold', 'available', 'reserved', 'available', 'available', 'available', 'sold', 'reserved', 'reserved', 'available', 'sold', 'available'];
const plots = ST.map((status, i) => { const k = Math.floor(i / 4), beds = pr() < 0.5 ? 3 : 4, v = Math.floor(pr() * 3);
  return { i, k, x: (i % 4 - 1.5) * PW, y: Y0 + k * RISE, z: -k * PD, status, beds, area: 620 + Math.round(pr() * 16) * 10, living: beds === 3 ? [210, 224, 238][v] : [238, 251, 265][v], price: 890000 + k * 160000 + Math.round(pr() * 12) * 10000 + (beds - 3) * 90000, flip: i !== 5 && pr() < 0.5 }; });
let sel = 5, manual = false, hour = 9.5, shown = -1, glow, water, CTX;
const picks = [];

function showPlot() {
  const p = plots[sel];
  $('#c_no').textContent = `${tr.t('c_name')} ${p.i + 1}`; $('#c_st').textContent = tr.t('st_' + p.status); $('#c_plot').textContent = `${tr.num(p.area)} m²`; $('#c_home').textContent = `${tr.num(p.living)} m²`; $('#c_beds').textContent = p.beds;
  $('#c_price').textContent = p.status === 'sold' ? '–' : tr.num(p.price, { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
  $$('#plan button').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.i === sel)));
  for (const q of plots) if (q.mat) q.mat.color.set(q.i === sel ? '#e0407f' : COLOR[q.status]);
}
$('#plan').innerHTML = [2, 1, 0].flatMap((k) => [0, 1, 2, 3].map((c) => { const p = plots[k * 4 + c]; return `<button type="button" data-i="${p.i}" data-s="${p.status}">${p.i + 1}</button>`; })).join('');
$('#plan').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { sel = +b.dataset.i; showPlot(); } });
tr.onChange(() => { showPlot(); const n = (s) => plots.filter((p) => p.status === s).length; $('#k_sum').textContent = tr.t('k_sum').replace('{a}', n('available')).replace('{r}', n('reserved')).replace('{s}', n('sold')); });

/* ---------- time of day ---------- */
const hourEl = $('#hour'), autoBtn = $('#auto'), dot = $('#sundot'), clockEl = $('#clock');
hourEl.addEventListener('input', () => { manual = true; hour = +hourEl.value; autoBtn.hidden = false; });
autoBtn.addEventListener('click', () => { manual = false; autoBtn.hidden = true; });
function clock(h) {
  if (Math.abs(h - shown) < 0.01) return; shown = h; const m = Math.round(h * 60), t = Math.PI * clamp((h - 6) / 14);
  clockEl.textContent = `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`; dot.setAttribute('cx', 54 - 48 * Math.cos(t)); dot.setAttribute('cy', 44 - 48 * Math.sin(t));
  if (!manual) hourEl.value = clamp(h, 6, 20);
}

/* ---------- the scene ---------- */
function init(ctx) {
  CTX = ctx; const { scene } = ctx, r = rng(4); ctx.shadow.c.set(0, 18, -40); ctx.shadow.size = 150;
  const earth = mat('#cdbf9f'), scrub = mat('#a9a57c'), lawn = new Batch(mat('#93a05c'), { cast: false }), road = mat('#5a5d5f');
  // slope down to the coast, beach, three terraces, the hill behind
  const slope = box(scene, scrub, 900, 2, 130.6, 0, 0, 0, { cast: false }); slope.position.set(0, 5.25, 86); slope.rotation.x = 0.0882;
  box(scene, mat('#e8dcc1'), 900, 1.6, 34, 0, -0.9, 165, { cast: false });
  for (let k = 0; k < 3; k++) { box(scene, earth, 900, Y0 + k * RISE, PD, 0, 0, -k * PD); box(scene, road, 900, 0.12, 5, 0, Y0 + k * RISE, -k * PD - 17.5, { cast: false }); }
  box(scene, scrub, 900, Y0 + 3 * RISE, 700, 0, 0, -2 * PD - 371, { cast: false });
  ridge(scene, { z: -900, h: 230, color: '#8e9a80', seed: 8, base: 20 }); ridge(scene, { z: -1500, h: 380, color: '#93a3a8', seed: 3, base: 20 });
  // villas: every plot gets the same house with its own variations
  const W = new Batch(mat('#fbf9f4', { roughness: 0.75 })), G = new Batch(mat('#4b6a78', { metalness: 1, roughness: 0.08 })), S = new Batch(mat('#dbd1bf'), { cast: false }), Wd = new Batch(mat('#8a6a4a'));
  water = mat('#35c6cf', { emissive: '#0e8f9c', emissiveIntensity: 0.5, roughness: 0.08, metalness: 0.2 }); const Wa = new Batch(water, { cast: false });
  const Gl = new Batch(new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0, toneMapped: false, depthWrite: false }), { cast: false, receive: false });
  const cyp = [], bush = [], pink = [], palm = [], olive = [];
  for (const p of plots) {
    const m = p.flip ? -1 : 1, X = (x) => p.x + m * x, { y, z } = p;
    W.add(14, 3.2, 9, X(-2), y, z - 6).add(10, 3, 8.5, X(1.5), y + 3.2, z - 5.2).add(11.6, 0.22, 10.4, X(1.5), y + 6.2, z - 5).add(15, 0.22, 3.6, X(-2), y + 3.2, z + 0.2);
    G.add(12.4, 2.5, 0.12, X(-2), y + 0.35, z - 1.44).add(8.8, 2.3, 0.12, X(1.5), y + 3.55, z - 0.89).add(6, 1.2, 0.12, X(-2), y + 1.4, z - 10.56).add(5, 1.1, 0.12, X(1.5), y + 4.4, z - 9.51).add(6.4, 0.08, 3.4, X(1.5), y + 6.44, z - 6.4);
    Gl.add(12.2, 2.3, 0.05, X(-2), y + 0.45, z - 1.35, 0, '#ffd9a3').add(8.6, 2.1, 0.05, X(1.5), y + 3.65, z - 0.8, 0, '#fff0d2');
    S.add(17, 0.3, 8, X(-1), y, z + 2.6).add(11.4, 0.34, 5, X(0), y, z + 9.2); Wa.add(10, 0.3, 3.6, X(0), y + 0.08, z + 9.2); lawn.add(PW - 4, 0.1, 24, p.x, y, z + 8.5);
    for (const [px, pz] of [[5.2, 0.8], [8.4, 0.8], [5.2, 4.6], [8.4, 4.6]]) Wd.add(0.16, 2.6, 0.16, X(px), y + 0.3, z + pz);
    for (let i = 0; i < 7; i++) Wd.add(3.6, 0.09, 0.14, X(6.8), y + 2.9, z + 0.8 + i * 0.63);
    for (let i = 0; i < (p.i === 5 ? 3 : 6); i++) cyp.push([p.x - PW / 2 + 1, y, z - 13 + i * 6.4 + r(), 0.9 + r() * 0.3]);
    pink.push([X(9.6), y, z + 6, 1.7 + r() * 0.6], [X(-10.5), y, z - 0.5, 1.5 + r() * 0.6]); bush.push([X(-9), y, z + 12, 1.6], [X(10), y, z + 13.5, 1.3], [X(3), y, z + 15.5, 1.2]); palm.push([X(-7.6), y, z + 9.5, 5 + r() * 1.5]);
    // outline in the colour of the plot's status, and an unseen box that takes the tap
    p.out = new THREE.Group(); p.mat = new THREE.MeshBasicMaterial({ color: COLOR[p.status], transparent: true, opacity: 0, toneMapped: false, depthWrite: false });
    for (const s of [-1, 1]) { box(p.out, p.mat, PW - 3, 0.5, 0.8, 0, 0, s * (PD / 2 - 2.6), { cast: false, receive: false }); box(p.out, p.mat, 0.8, 0.5, PD - 5.2, s * (PW / 2 - 1.5), 0, 0, { cast: false, receive: false }); }
    p.out.position.set(p.x, y + 0.2, z); scene.add(p.out);
    const pick = new THREE.Mesh(new THREE.BoxGeometry(PW - 3, 9, PD - 5), new THREE.MeshBasicMaterial()); pick.position.set(p.x, y + 4.5, z); pick.visible = false; pick.userData.i = p.i; scene.add(pick); picks.push(pick);
  }
  for (let k = 0; k < 3; k++) for (let i = 0; i < 6; i++) cyp.push([2 * PW - 1, Y0 + k * RISE, -k * PD - 13 + i * 6.4, 1]);
  for (let i = 0; i < 110; i++) { const z = 26 + r() * 118; olive.push([(r() - 0.5) * 620, Y0 - (z - 21) * 0.0885 - 0.3, z, 3 + r() * 2]); }
  for (let i = 0; i < 80; i++) { const side = r() < 0.5 ? -1 : 1, k = Math.floor(r() * 3); olive.push([side * (2 * PW + 8 + r() * 300), Y0 + k * RISE, -k * PD + (r() - 0.5) * 30, 3 + r() * 2.5]); }
  for (const b of [W, G, S, Wd, Wa, lawn]) b.build(scene); glow = Gl.build(scene); glow.renderOrder = 3;
  greens(scene, cyp, 'cypress', 2, [0.31, 0.3, 0.2]); greens(scene, bush, 'bush', 6, [0.27, 0.3, 0.3]); greens(scene, pink, 'bush', 8, [0.93, 0.6, 0.46]); greens(scene, olive, 'bush', 9, [0.23, 0.26, 0.33]); palms(scene, palm, 5);
  // tap or click a plot on the hill
  const ray = new THREE.Raycaster(), v = new THREE.Vector2(), cv = ctx.R.domElement; let down = null;
  const hit = (e) => { v.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1); ray.setFromCamera(v, ctx.cam); return ray.intersectObjects(picks)[0]; };
  cv.addEventListener('pointerdown', (e) => { down = [e.clientX, e.clientY]; });
  cv.addEventListener('pointerup', (e) => { if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 8) return; const h = hit(e); if (h) { sel = h.object.userData.i; showPlot(); } });
  cv.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') cv.style.cursor = hit(e) ? 'pointer' : ''; });
  showPlot();
}

const SUN = new THREE.Vector3();
const fly = path([
  { p: 0, pos: [118, 58, -150], at: [-25, 8, 60], fov: 42, pm: 1.3 },
  { p: 0.19, pos: [0, 175, 75], at: [0, 16, -42], fov: 36, pm: 1.6 },
  { p: 0.39, pos: [118, 52, 70], at: [6, 18, -38], pm: 1.5 },
  { p: 0.58, pos: [-3, 22, -21], at: [-23, 20, -46], fov: 44, pm: 1.3 },
  { p: 0.77, pos: [-12.5, 19.15, -33.2], at: [-200, 24, -22], fov: 50, pm: 1 },
  { p: 1, pos: [-120, 46, 110], at: [5, 18, -40], fov: 38, pm: 1.4 },
]);
function frame(ctx, p, time) {
  if (!manual) hour = p < 0.8 ? lerp(9.5, 19.25, smooth(0.06, 0.8, p)) : lerp(19.25, 20.3, (p - 0.8) / 0.2);
  const f = (hour - 5.6) / 14.4, e = 0.98 * Math.sin(Math.PI * f), phi = lerp(-100, 100, f) * Math.PI / 180, c = Math.sqrt(1 - e * e);
  ctx.setSun(SUN.set(-Math.sin(phi) * c, e, Math.cos(phi) * c)); clock(hour); fly(ctx.cam, p, ctx.portrait);
  const w = smooth(0.08, 0.16, p) * (1 - smooth(0.3, 0.4, p)), n = ctx.atm.night;
  for (const q of plots) { q.out.visible = w > 0.01; q.mat.opacity = w * (q.i === sel ? 0.8 + 0.2 * Math.sin(time * 3) : 0.8); }
  glow.material.opacity = smooth(0.1, 0.6, n) * 0.9; water.emissiveIntensity = 0.5 + n * 1.6;
}
boot({ canvas: $('#c'), init, frame, seaY: 0, deep: '#0d5c7d', fog: 0.00045, exposure: 0.8 });

// Kaldero Build: the scroll is the building time. A drawing turns into a house in 18 months, the calendar at the bottom keeps count.
import { THREE, boot, mat, box, Batch, palms, greens, ridge, rng, lerp, clamp, smooth, i18n, reveal, demoForm, $ } from '../kit.js';

const TXT = {
  b_draw: ['Show the drawing', 'Zeichnung zeigen', 'Показать чертёж'],
  h_t: ['We show you every month.', 'Wir zeigen Ihnen jeden Monat.', 'Мы покажем вам каждый месяц.'],
  h_p: ['Saltline Residences, Larnaca. 42 homes, built in 18 months. Scroll and watch them go up.', 'Saltline Residences, Larnaka. 42 Wohnungen, gebaut in 18 Monaten. Scrollen Sie und sehen Sie zu, wie sie entstehen.', 'Saltline Residences, Ларнака. 42 квартиры, срок строительства 18 месяцев. Листайте и смотрите, как растёт дом.'],
  g_w: ['Month 1 to 3', 'Monat 1 bis 3', 'Месяцы 1–3'], g_t: ['Ground', 'Baugrund', 'Основание'],
  g_p: ['Permit, excavation, foundation slab. You get the soil report and the permit as PDF before you sign.', 'Genehmigung, Aushub, Bodenplatte. Bodengutachten und Baugenehmigung bekommen Sie als PDF, bevor Sie unterschreiben.', 'Разрешение, котлован, фундаментная плита. Геологический отчёт и разрешение на строительство вы получаете в PDF до подписания договора.'],
  g_1: ['Building permit issued', 'Baugenehmigung erteilt', 'Разрешение на строительство получено'], g_2: ['Excavation and piling', 'Aushub und Pfahlgründung', 'Котлован и сваи'], g_3: ['Foundation slab poured', 'Bodenplatte gegossen', 'Фундаментная плита залита'],
  s_w: ['Month 4 to 10', 'Monat 4 bis 10', 'Месяцы 4–10'], s_t: ['Structure', 'Rohbau', 'Каркас'],
  s_p: ['One level every four weeks. On the first of each month every buyer gets a drone flight over the site.', 'Alle vier Wochen eine Etage. Am Ersten jedes Monats bekommt jeder Käufer einen Drohnenflug über die Baustelle.', 'Один этаж каждые четыре недели. Первого числа каждого месяца покупатели получают видео с дрона над стройкой.'],
  s_1: ['Seven levels, concrete frame', 'Sieben Etagen, Stahlbetonskelett', 'Семь этажей, железобетонный каркас'], s_2: ['An independent engineer signs off each level', 'Ein unabhängiger Prüfingenieur nimmt jede Etage ab', 'Каждый этаж принимает независимый инженер'],
  f_w: ['Month 11 to 14', 'Monat 11 bis 14', 'Месяцы 11–14'], f_t: ['Facade', 'Fassade', 'Фасад'],
  f_p: ['Insulated walls, triple glazing and the balconies go on, level by level. From now on you can visit your own home with a hard hat.', 'Gedämmte Wände, Dreifachverglasung und Balkone kommen Etage für Etage dran. Ab jetzt können Sie Ihre Wohnung mit Helm besichtigen.', 'Утеплённые стены, тройное остекление и балконы монтируются этаж за этажом. С этого момента вы можете прийти в свою квартиру в каске.'],
  p_t: ['Your payments follow the building.', 'Ihre Zahlungen folgen dem Bau.', 'Платежи идут вслед за стройкой.'],
  p_p: ['You pay when a stage is finished, not before. Set your price and see the three payments.', 'Sie zahlen, wenn ein Abschnitt fertig ist, nicht vorher. Stellen Sie Ihren Preis ein und sehen Sie die drei Zahlungen.', 'Вы платите, когда этап завершён, а не заранее. Задайте цену и посмотрите три платежа.'],
  p_l: ['Price of your home', 'Preis Ihrer Wohnung', 'Цена вашей квартиры'],
  p_1: ['On signing', 'Bei Unterschrift', 'При подписании'], p_1s: ['Month 0', 'Monat 0', 'Месяц 0'], p_2: ['Structure complete', 'Rohbau fertig', 'Каркас готов'], p_2s: ['Month 10', 'Monat 10', 'Месяц 10'], p_3: ['Keys', 'Schlüsselübergabe', 'Ключи'], p_3s: ['Month 18', 'Monat 18', 'Месяц 18'],
  k_w: ['Month 18', 'Monat 18', 'Месяц 18'], k_t: ['Keys', 'Schlüssel', 'Ключи'],
  k_p: ['42 homes from 54 to 138 m². At handover the application for your title deed is already filed. 17 homes are still available.', '42 Wohnungen von 54 bis 138 m². Bei der Übergabe ist der Antrag auf Ihre Eigentumsurkunde schon eingereicht. 17 Wohnungen sind noch frei.', '42 квартиры от 54 до 138 м². К моменту передачи заявление на ваш титул уже подано. 17 квартир ещё свободны.'],
  f_name: ['Your name', 'Ihr Name', 'Ваше имя'], f_mail: ['E-mail', 'E-Mail', 'E-mail'], f_send: ['Get the price list', 'Preisliste anfordern', 'Получить прайс-лист'],
  f_done: ['Demo: your request was not sent anywhere.', 'Demo: Ihre Anfrage wurde nirgendwohin gesendet.', 'Демо: запрос никуда не отправлен.'],
  ph_0: ['Drawing', 'Planung', 'Проект'], ph_1: ['Ground', 'Baugrund', 'Основание'], ph_2: ['Structure', 'Rohbau', 'Каркас'], ph_3: ['Facade', 'Fassade', 'Фасад'], ph_4: ['Interiors and garden', 'Innenausbau und Garten', 'Отделка и сад'], ph_5: ['Handover', 'Übergabe', 'Передача ключей'],
  foot: ['Fictional demo by PROJEKT EX. Kaldero Build, Saltline Residences, all dates, figures and prices are invented.', 'Fiktive Demo von PROJEKT EX. Kaldero Build, Saltline Residences, alle Termine, Zahlen und Preise sind erfunden.', 'Вымышленная демо-страница PROJEKT EX. Kaldero Build, Saltline Residences, все сроки, цифры и цены придуманы.'],
};
const tr = i18n(TXT); reveal(); demoForm($('#form'), $('#note'), () => tr.t('f_done'));

/* ---------- calendar and payment plan ---------- */
const euro = (x) => tr.num(x, { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }), cal = $('.cal');
const STAGES = [['p_1', 'p_1s', 0.3, 0], ['p_2', 'p_2s', 0.4, 10], ['p_3', 'p_3s', 0.3, 18]], PP = [0.04, 0.18, 0.5, 0.72, 0.92], MM = [1, 4, 11, 15, 18];
let price = 285000, month = 1, lastM = -1, lastPct = -1, lastPh = '', showDraw = false;
const monthAt = (p) => { if (p <= PP[0]) return 1; for (let i = 1; i < PP.length; i++) if (p <= PP[i]) return lerp(MM[i - 1], MM[i], (p - PP[i - 1]) / (PP[i] - PP[i - 1])); return 18; };
function pay() { $('#p_v').textContent = euro(price); $('#stages').innerHTML = STAGES.map(([a, b, f, m]) => `<li class="${month >= m ? 'done' : ''}"><i></i><span>${tr.t(a)}<small>${tr.t(b)}, ${Math.round(f * 100)} %</small></span><b>${euro(price * f)}</b></li>`).join(''); }
$('#price').addEventListener('input', (e) => { price = +e.target.value; pay(); });
$('#draw').addEventListener('click', (e) => { showDraw = !showDraw; e.currentTarget.setAttribute('aria-pressed', String(showDraw)); });
$('#track').insertAdjacentHTML('beforeend', [3, 10, 14, 17].map((m) => `<span style="--x:${m / 17}"></span>`).join(''));
tr.onChange(() => { pay(); lastM = -1; lastPh = ''; });

/* ---------- the scene ---------- */
const BW = 36, BD = 15, G = 4, FH = 3.2, NF = 7, fy = (i) => (i ? G + (i - 1) * FH : 0), fh = (i) => (i ? FH : G), TOP = fy(NF), CH = 38, REACH = Math.hypot(25, 13), A0 = -Math.atan2(13, 25);
const S = { cols: [], slabs: [], fac: [] }, ease = (t) => t * t * (3 - 2 * t);
const grow = (m, y0, h, t) => { m.visible = t > 0.001; m.scale.y = Math.max(0.001, h * t); m.position.y = y0 + h * t / 2; };
// white lines along the edges of a list of boxes [w, h, d, x, y, z]
function wire(list, color) {
  const v = [], E = [[0, 1], [1, 3], [3, 2], [2, 0], [4, 5], [5, 7], [7, 6], [6, 4], [0, 4], [1, 5], [2, 6], [3, 7]];
  for (const [w, h, d, x, y, z] of list) { const c = []; for (let i = 0; i < 8; i++) c.push([x + (i & 1 ? w : -w) / 2, y + (i & 2 ? h : 0), z + (i & 4 ? d : -d) / 2]); for (const [a, b] of E) v.push(...c[a], ...c[b]); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
  const l = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color, transparent: true, toneMapped: false, fog: false })); l.frustumCulled = false; l.userData.n = v.length / 3; return l;
}
function init(ctx) {
  const { scene } = ctx, c = rng(5); ctx.shadow.c.set(0, 10, 0); ctx.shadow.size = 95;
  const conc = mat('#b9bec4', { roughness: 0.9 }), white = mat('#f5f3ee', { roughness: 0.8 }), glassM = mat('#648799', { metalness: 1, roughness: 0.08 }), orange = mat('#ff6a13', { roughness: 0.55 }), dark = mat('#2c3644'), wood = mat('#9a7650');
  const railM = new THREE.MeshStandardMaterial({ color: '#c8e4ea', transparent: true, opacity: 0.28, roughness: 0.05, metalness: 0.3, depthWrite: false });
  // land, street, promenade; the town is drawn in white and comes in once the drawing phase is over
  box(scene, mat('#d6d1c5'), 3000, 2, 1700, 0, -2, -770, { cast: false }); box(scene, mat('#4a4e52'), 3000, 0.1, 9, 0, 0, 34, { cast: false }); box(scene, mat('#e3ddd0'), 3000, 0.14, 16, 0, 0, 71, { cast: false }); box(scene, mat('#b9a283'), 66, 0.08, 46, 0, 0, 0, { cast: false });
  const cityM = mat('#ffffff', { roughness: 0.92, transparent: true }), city = new Batch(cityM), pal = ['#f4f1ea', '#ece8df', '#e6e1d6', '#f8f6f1', '#e1dccf'];
  for (let x = -560; x <= 560; x += 38) for (let z = -520; z <= 10; z += 40) if (!(Math.abs(x) < 62 && z > -52) && c() > 0.2) city.add(16 + c() * 12, 7 + c() * 13 + (c() < 0.06 ? 18 : 0), 16 + c() * 12, x + (c() - 0.5) * 8, 0, z + (c() - 0.5) * 8, 0, pal[Math.floor(c() * pal.length)]);
  S.city = city.build(scene); S.town = new THREE.Group(); scene.add(S.town);
  const pp = []; for (let x = -400; x <= 400; x += 14) pp.push([x + (c() - 0.5) * 3, 0.14, 70 + (c() - 0.5) * 3, 6 + c() * 3]); palms(S.town, pp, 3); ridge(S.town, { z: -1700, h: 130, color: '#9aa7b0', seed: 6 });
  // the drawing world: blue dome and a measured grid on the ground
  S.dome = new THREE.Mesh(new THREE.SphereGeometry(6500, 24, 12), new THREE.MeshBasicMaterial({ color: '#0f3d7a', side: THREE.BackSide, transparent: true, depthWrite: false, fog: false, toneMapped: false })); S.dome.renderOrder = -5; S.dome.frustumCulled = false; scene.add(S.dome);
  const cv = document.createElement('canvas'); cv.width = cv.height = 512; const g2 = cv.getContext('2d'); g2.fillStyle = '#0f3d7a'; g2.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 8; i++) { g2.fillStyle = i % 4 ? 'rgba(190,220,255,.16)' : 'rgba(190,220,255,.5)'; g2.fillRect(i * 64, 0, i % 4 ? 1.5 : 2.5, 512); g2.fillRect(0, i * 64, 512, i % 4 ? 1.5 : 2.5); }
  const tex = new THREE.CanvasTexture(cv); tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(600, 600); tex.anisotropy = 8; tex.colorSpace = THREE.SRGBColorSpace;
  S.grid = new THREE.Mesh(new THREE.PlaneGeometry(24000, 24000), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, fog: false, toneMapped: false })); S.grid.rotation.x = -Math.PI / 2; S.grid.position.y = 0.3; S.grid.renderOrder = 1; scene.add(S.grid);
  // structure: foundation, two cores, per level columns and a slab
  S.found = box(scene, conc, BW + 3, 0.8, BD + 3, 0, -0.7, 0); S.core = [box(scene, conc, 5, 1, 5, -9, 0, -3), box(scene, conc, 5, 1, 5, 9, 0, -3)];
  const lit = new Batch(new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0, toneMapped: false, depthWrite: false }), { cast: false, receive: false });
  const ghost = [[BW + 3, 0.1, BD + 3, 0, 0, 0], [5, TOP + 2.4, 5, -9, 0, -3], [5, TOP + 2.4, 5, 9, 0, -3], [20, 3, 7, 0, TOP + 0.9, 1.5]];
  for (let i = 0; i < NF; i++) {
    const h = fh(i), y = fy(i), cg = new THREE.Group(), cb = new Batch(conc); cg.position.y = y;
    for (const x of [-16, -8, 0, 8, 16]) for (const z of [-6.5, 0, 6.5]) cb.add(0.5, h - 0.3, 0.5, x, 0, z);
    cb.build(cg); scene.add(cg); S.cols.push(cg); S.slabs.push(box(scene, conc, BW + 0.6, 0.3, BD + 0.6, 0, y + h - 0.3, 0)); ghost.push([BW, h, BD, 0, y, 0]);
    // facade of this level: walls, windows, balconies in a chequer pattern
    const fg = new THREE.Group(), W = new Batch(white), Gl = new Batch(glassM, { cast: false }), R = new Batch(railM, { cast: false, receive: false }), Fi = new Batch(wood); fg.position.y = y;
    W.add(BW, h - 0.3, 0.3, 0, 0, BD / 2 - 0.15).add(BW, h - 0.3, 0.3, 0, 0, -BD / 2 + 0.15).add(0.3, h - 0.3, BD, BW / 2 - 0.15, 0, 0).add(0.3, h - 0.3, BD, -BW / 2 + 0.15, 0, 0);
    for (let k = 0; k < 8; k++) {
      const x = -14 + k * 4; Gl.add(1.6, 1.4, 0.12, x, 1, -BD / 2 - 0.02);
      if (!i) Gl.add(3.4, 3, 0.12, x, 0.3, BD / 2 + 0.02);
      else { Gl.add(2.6, 2.25, 0.12, x, 0.35, BD / 2 + 0.02); if ((k + i) % 2 === 0) { W.add(3.7, 0.18, 1.7, x, -0.02, BD / 2 + 0.85); R.add(3.7, 1.05, 0.05, x, 0.16, BD / 2 + 1.68).add(0.05, 1.05, 1.7, x - 1.85, 0.16, BD / 2 + 0.85).add(0.05, 1.05, 1.7, x + 1.85, 0.16, BD / 2 + 0.85); ghost.push([3.7, 1.2, 1.7, x, y, BD / 2 + 0.85]); } }
    }
    for (const s of [-1, 1]) for (const z of [-3.5, 3.5]) Gl.add(0.12, 1.6, 2.2, s * (BW / 2 + 0.02), 0.9, z);
    if (i) for (let x = -16; x <= 16.01; x += 4) Fi.add(0.22, h, 0.55, x, 0, BD / 2 + 0.28);
    for (let k = 0; k < 8; k++) if (c() < 0.7) lit.add(i ? 2.5 : 3.3, i ? 2.1 : 2.8, 0.05, -14 + k * 4, y + (i ? 0.42 : 0.4), BD / 2 + 0.1, 0, c() < 0.5 ? '#ffd49a' : '#fff0d2');
    for (const b of [W, Gl, R, Fi]) b.build(fg); scene.add(fg); S.fac.push(fg);
  }
  S.lit = lit.build(scene); S.lit.renderOrder = 3;
  S.ghost = wire(ghost, '#cfe6ff'); S.ghost.renderOrder = 4; scene.add(S.ghost);
  // roof garden, entrance canopy
  S.roof = new THREE.Group(); S.roof.position.y = TOP; scene.add(S.roof);
  for (const s of [-1, 1]) { box(S.roof, white, BW + 0.6, 1, 0.3, 0, 0, s * (BD / 2 + 0.15)); box(S.roof, white, 0.3, 1, BD + 0.6, s * (BW / 2 + 0.15), 0, 0); }
  for (let i = 0; i < 9; i++) box(S.roof, wood, 0.16, 0.12, 7, -8 + i * 2, 3.2, 1.5); for (const x of [-8.6, 8.6]) for (const z of [-1.8, 4.8]) box(S.roof, wood, 0.18, 3.2, 0.18, x, 0, z);
  for (let i = 0; i < 5; i++) box(S.roof, glassM, 5.4, 0.1, 2.6, -13.5 + i * 6.7, 0.5, -4.6, { cast: false });
  greens(S.roof, [[-15, 0, 3, 1.6], [-12, 0, 5, 1.3], [14, 0, 2, 1.7], [11.5, 0, 5, 1.2], [0, 0, 5.4, 1.4]], 'bush', 4);
  box(S.roof, white, BW + 1.6, 0.45, 2.3, 0, -0.45, BD / 2 + 1.0); for (const s of [-1, 1]) box(S.roof, white, 0.5, TOP - G, 2.3, s * (BW / 2 + 0.55), G - TOP, BD / 2 + 1.0);
  S.sign = box(scene, orange, BW, 0.4, 0.25, 0, G - 0.55, BD / 2 + 0.2); S.canopy = box(scene, orange, 7, 0.25, 2.4, 0, G - 0.5, BD / 2 + 1.2);
  // scaffold, tower crane, hoarding with the site office
  const sc = []; for (let x = -19.2; x <= 19.21; x += 2.4) sc.push([0.01, TOP, 0.01, x, 0, BD / 2 + 2.6]); for (let y = 2; y < TOP; y += 2) sc.push([38.4, 0.01, 1.1, 0, y, BD / 2 + 2.1]);
  S.scaf = wire(sc, '#27394d'); S.scaf.material.fog = true; S.scaf.material.toneMapped = true; scene.add(S.scaf);
  S.crane = new THREE.Group(); S.crane.position.set(-25, 0, -13); box(S.crane, orange, 1.6, CH, 1.6, 0, 0, 0); box(S.crane, conc, 5, 0.6, 5, 0, 0, 0);
  S.jib = new THREE.Group(); S.jib.position.y = CH; S.jib.rotation.y = A0; box(S.jib, orange, 46, 1.1, 1.1, 14, 0.6, 0); box(S.jib, dark, 3.4, 2.2, 2, -7.2, -0.6, 0); box(S.jib, white, 1.6, 1.8, 1.6, 1.5, -1.9, 1.2); box(S.jib, orange, 0.9, 5.5, 0.9, 0, 1.2, 0);
  S.cable = box(S.jib, dark, 0.09, 1, 0.09, REACH, 0, 0, { cast: false }); S.crane.add(S.jib); scene.add(S.crane);
  S.fence = new THREE.Group(); scene.add(S.fence);
  for (const s of [-1, 1]) { box(S.fence, orange, 66, 2.2, 0.2, 0, 0, s * 23); box(S.fence, orange, 0.2, 2.2, 46, s * 33, 0, 0); }
  box(S.fence, white, 6, 2.6, 2.4, 25, 0, -18); box(S.fence, mat('#1c4f8f'), 6, 2.6, 2.4, 25, 2.6, -18);
  // what comes last: paving, trees, palms
  S.garden = new THREE.Group(); scene.add(S.garden); box(S.garden, mat('#e7e1d4'), 66, 0.12, 46, 0, 0.02, 0, { cast: false });
  palms(S.garden, [-27, -18, -9, 9, 18, 27].map((x) => [x, 0.1, 18.5, 5.5 + c() * 1.5]), 9);
  greens(S.garden, [[-29, 0.1, 6, 2.6], [-29, 0.1, -6, 2.2], [29, 0.1, 5, 2.4], [29, 0.1, -9, 2.8], [-12, 0.1, -16, 2.3], [3, 0.1, -17, 2.7], [16, 0.1, -16, 2.2]], 'bush', 12, [0.28, 0.34, 0.3]);
}

const SUN = new THREE.Vector3();
function frame(ctx, p, time) {
  const e = lerp(0.56, 0.15, smooth(0.45, 1, p)), phi = lerp(-40, 64, p) * Math.PI / 180, cs = Math.sqrt(1 - e * e); ctx.setSun(SUN.set(-Math.sin(phi) * cs, e, Math.cos(phi) * cs));
  // the camera circles the site and comes down to street level
  const th = lerp(0.95, -0.62, ease(p)), R = lerp(98, 76, smooth(0.1, 1, p)) * (ctx.portrait ? 1.6 : 1), cam = ctx.cam;
  cam.fov = ctx.portrait ? 45 : 38; cam.position.set(R * Math.sin(th), lerp(52, 13, smooth(0.12, 1, p)), R * Math.cos(th)); cam.lookAt(0, lerp(8, 10.5, p), 0); cam.updateProjectionMatrix();
  // drawing world fades, town comes in
  const bp = 1 - smooth(0.06, 0.2, p); S.dome.position.copy(cam.position); S.dome.visible = S.grid.visible = bp > 0.004; S.dome.material.opacity = S.grid.material.opacity = bp; S.city.material.opacity = 1 - bp; S.city.visible = bp < 0.995; S.town.scale.y = Math.max(0.001, 1 - bp);
  const op = showDraw ? 0.95 : 0.95 - 0.6 * smooth(0.14, 0.24, p) - 0.35 * smooth(0.5, 0.74, p); S.ghost.visible = op > 0.01; S.ghost.material.opacity = op; S.ghost.geometry.setDrawRange(0, Math.floor(S.ghost.userData.n / 24 * clamp(time / 2.6)) * 24);
  // ground and structure
  grow(S.found, -0.7, 0.8, smooth(0.08, 0.17, p)); for (const m of S.core) grow(m, 0, TOP + 2.4, smooth(0.16, 0.48, p));
  let built = 0, load = null;
  for (let i = 0; i < NF; i++) {
    const s = 0.18 + i * 0.046, tc = clamp((p - s) / 0.025), ts = clamp((p - s - 0.018) / 0.028), top = fy(i) + fh(i);
    S.cols[i].visible = tc > 0; S.cols[i].scale.y = Math.max(0.001, ease(tc)); S.slabs[i].visible = ts > 0; S.slabs[i].position.y = top - 0.15 + (1 - ease(ts)) * 16;
    if (ts >= 1) built = top; else if (ts > 0) load = S.slabs[i].position.y + 0.15;
    const tf = clamp((p - 0.5 - i * 0.03) / 0.035); S.fac[i].visible = tf > 0; S.fac[i].scale.y = Math.max(0.001, ease(tf));
  }
  const tr2 = smooth(0.72, 0.8, p); S.roof.visible = S.sign.visible = S.canopy.visible = tr2 > 0.001; S.roof.scale.y = Math.max(0.001, tr2); S.lit.material.opacity = smooth(0.9, 0.99, p) * 0.85;
  S.scaf.visible = p > 0.2 && p < 0.76; S.scaf.scale.y = Math.max(0.001, built / TOP); S.scaf.material.opacity = 1 - smooth(0.7, 0.76, p);
  // crane: comes up, swings, hands over each slab, leaves
  const up = smooth(0.1, 0.17, p) * (1 - smooth(0.78, 0.88, p)); S.crane.visible = up > 0.001; S.crane.position.y = -(CH + 8) * (1 - up);
  S.jib.rotation.y += ((load ? A0 : A0 + 0.8 * Math.sin(time * 0.25)) - S.jib.rotation.y) * 0.08;
  const len = Math.max(1, S.crane.position.y + CH + 0.6 - (load ?? built + 9)); S.cable.scale.y = len; S.cable.position.y = 0.6 - len / 2;
  S.fence.scale.y = Math.max(0.001, smooth(0.07, 0.12, p) * (1 - smooth(0.84, 0.9, p))); const tg = smooth(0.84, 0.94, p); S.garden.visible = tg > 0.001; S.garden.scale.y = Math.max(0.001, tg);
  // calendar
  const mf = monthAt(p), m = Math.min(18, Math.floor(mf + 1e-6)), pct = Math.round((mf - 1) / 17 * 100), ph = p < 0.05 ? 'ph_0' : m < 4 ? 'ph_1' : m < 11 ? 'ph_2' : m < 15 ? 'ph_3' : m < 18 ? 'ph_4' : 'ph_5';
  cal.style.setProperty('--t', (mf - 1) / 17);
  if (m !== lastM) { lastM = month = m; $('#m_no').textContent = String(m).padStart(2, '0'); pay(); }
  if (ph !== lastPh) { lastPh = ph; $('#m_what').textContent = tr.t(ph); }
  if (pct !== lastPct) { lastPct = pct; $('#m_pct').textContent = `${pct} %`; }
}
boot({ canvas: $('#c'), init, frame, seaY: -1, deep: '#0c5a78', fog: 0.0006, exposure: 0.85 });

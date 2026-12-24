/* Kapitel 5b: Motiv auf der Haut, Schmuck am Ohr. Kamera fährt an die gewählte Stelle. */
(() => {
'use strict';
const k = document.querySelector('.konfig'); if (!k || !window.KOERPER) return;
const $ = s => k.querySelector(s), $$ = s => [...k.querySelectorAll(s)], D = window.KOERPER;
const buehne = $('.kbuehne'), koerper = $('.koerper'), ohr = $('.ohr'), cv = $('.koerper canvas'), stich = $('.stich'), gr = $('#kgr'), tipp = $('.ktipp');
const z = { art: 'tattoo', tattoo: D.tattoo.stellen[0], piercing: D.piercing.stellen[0], cm: 12, wunsch: 12, nah: false, dx: 0, dy: 0 };
const mass = { h: 1, x: .5, y: .5 };
const SEITE = { koerper: 16 / 9, ohr: 2 / 3 };

/* Fuer den Zoom die volle Vorlage (3584 px) nachladen, erst wenn sie gebraucht wird */
let geholt = false;
function scharf() {
  if (geholt) return; geholt = true; const alt = koerper.querySelector('img'), neu = new Image(); neu.src = alt.dataset.nah;
  neu.decode().then(() => { const q = koerper.querySelector('source'); if (q) q.remove(); alt.src = neu.src; }).catch(() => { geholt = false; });
}

/* Kamera: die Welt ist so hoch wie die Bühne, verschoben auf den Zielpunkt */
function kamera() {
  const B = buehne.clientWidth, H = buehne.clientHeight, schmal = B < 700, t = z.art === 'tattoo';
  const welt = t ? koerper : ohr, s = z[z.art], seite = SEITE[t ? 'koerper' : 'ohr'];
  let zoom = t ? (z.nah ? Math.min(3.4, .62 / (z.cm * D.tattoo.cm)) : 1) : (z.nah ? 1.7 : 1);
  zoom = Math.max(1, zoom); if (t && zoom > 1.2) scharf();
  const b = H * seite, zx = z.nah ? s.x : (t ? (s.x < .5 ? .285 : .715) : .5), zy = z.nah ? s.y : .5;
  const mitte = schmal ? B / 2 : B * .48;
  const ty = Math.min(0, Math.max(H - H * zoom, H / 2 - zy * H * zoom));
  welt.style.width = b + 'px'; welt.style.height = H + 'px';
  welt.style.transform = `translate3d(${mitte - zx * b * zoom}px,${ty}px,0) scale(${zoom})`;
  koerper.classList.toggle('an', t); ohr.classList.toggle('an', !t);
}
function motiv() {
  const s = z.tattoo, h = z.cm * D.tattoo.cm * 100 / mass.h, b = h * (2 / 3) / SEITE.koerper;
  cv.style.cssText = `height:${h}%;width:${b}%;left:${(s.x + z.dx) * 100}%;top:${(s.y + z.dy) * 100}%;transform:rotate(${s.w}deg) translate(${-mass.x * 100}%,${-mass.y * 100}%);transform-origin:0 0`;
}
/* Erstschmuck: flache Scheibe am Stab, beim Rook gebogener Stab mit zwei Kugeln. Einheit im SVG: Millimeter */
function schmuck() {
  const s = z.piercing, h = 20 * D.piercing.mm * 100;
  stich.style.cssText = `height:${h}%;width:${h / SEITE.ohr}%;left:${s.x * 100}%;top:${s.y * 100}%;transform:translate(-50%,-50%) rotate(${s.w || 0}deg)`;
  const kugel = (x, y, r) => `<ellipse cx="${x + .5}" cy="${y + .8}" rx="${r * 1.12}" ry="${r}" fill="#120804" opacity=".55" filter="url(#kw)"/><circle cx="${x}" cy="${y}" r="${r}" fill="url(#km)"/><ellipse cx="${x - r * .3}" cy="${y - r * .42}" rx="${r * .3}" ry="${r * .18}" fill="#fff" opacity=".85"/>`;
  stich.innerHTML = `<defs><radialGradient id="km" cx=".38" cy=".28" r=".85"><stop stop-color="#fbeee0"/><stop offset=".35" stop-color="#b9b6b0"/><stop offset=".72" stop-color="#5c5a57"/><stop offset="1" stop-color="#8d6a50"/></radialGradient><filter id="kw" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation=".5"/></filter></defs>`
    + (s.form === 'banane' ? kugel(0, -3.4, 1.5) + kugel(0, 3.4, 1.5) : kugel(0, 0, 1.5));
}
function texte() {
  const t = z.art === 'tattoo', s = z[z.art], w = window.FS.wahl;
  tipp.textContent = t ? s.tipp : `Heilt etwa ${s.zeit}. Erstschmuck: Titan ASTM F136, ${s.form === 'banane' ? 'gebogener Stab' : 'gerader Stab mit Platz für die Schwellung'}.`;
  gr.min = D.tattoo.stellen.find(x => x === z.tattoo).von; gr.max = z.tattoo.bis; z.cm = Math.min(z.tattoo.bis, Math.max(z.tattoo.von, z.wunsch)); gr.value = z.cm;
  $('#kcm').textContent = z.cm + ' cm';
  w.art = t ? 'Tattoo' : 'Piercing'; w.stelle = s.name; w.groesse = z.cm;
}
function alles() { texte(); motiv(); schmuck(); kamera(); }
const zeichne = () => {
  window.FS.zeichne(cv, window.FS.wahl.motiv, { farbe: '#101315', dicke: 4.6, fein: 2.2 });
  // Gezeichnete Höhe messen, damit 12 cm auf der Haut auch 12 cm sind
  const d = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data; let o = cv.height, u = 0, l = cv.width, r = 0;
  for (let y = 0; y < cv.height; y += 4) for (let x = 0; x < cv.width; x += 4) if (d[(y * cv.width + x) * 4 + 3] > 40) { if (y < o) o = y; if (y > u) u = y; if (x < l) l = x; if (x > r) r = x; }
  mass.h = Math.max(.2, (u - o) / cv.height, .55 * (r - l) / cv.height); mass.x = (l + r) / 2 / cv.width; mass.y = (o + u) / 2 / cv.height; motiv();
};
const melde = () => document.dispatchEvent(new CustomEvent('wahl', { detail: { von: 'konfig' } }));

function waehle(art, id) {
  z.art = art; z[art] = D[art].stellen.find(s => s.id === id); z.dx = z.dy = 0; z.nah = true;
  const r = $(`input[name=${art === 'tattoo' ? 'kt' : 'kp'}][value=${id}]`); r.checked = true; alles(); melde();
}
$$('.wahl button').forEach(b => b.addEventListener('click', () => {
  $$('.wahl button').forEach(x => x.setAttribute('aria-pressed', x === b));
  $$('[data-t]').forEach(e => e.hidden = e.dataset.t !== b.dataset.k); z.art = b.dataset.k; z.nah = false; alles(); melde();
}));
$$('input[type=radio]').forEach(r => r.addEventListener('change', () => waehle(z.art, r.value)));
gr.addEventListener('input', () => { z.cm = z.wunsch = +gr.value; z.nah = true; alles(); });
gr.addEventListener('change', melde);

/* Antippen wählt die nächste Stelle, Ziehen rückt das Motiv auf der Haut zurecht */
let griff = null;
const punkt = e => { const r = (z.art === 'tattoo' ? koerper : ohr).getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; };
buehne.addEventListener('pointerdown', e => { const [x, y] = punkt(e); griff = { x, y, dx: z.dx, dy: z.dy, zog: false, auf: e.target === cv && z.nah }; if (griff.auf) buehne.setPointerCapture(e.pointerId); });
buehne.addEventListener('pointermove', e => { if (!griff || !griff.auf) return; const [x, y] = punkt(e), g = (a, m) => Math.max(-m, Math.min(m, a));
  if (Math.hypot((x - griff.x) * 1.78, y - griff.y) > .004) griff.zog = true;
  z.dx = g(griff.dx + x - griff.x, .008); z.dy = g(griff.dy + y - griff.y, .03); motiv(); });
buehne.addEventListener('pointerup', e => { const g = griff; griff = null; if (!g || g.zog) return; const [x, y] = punkt(e), f = z.art === 'tattoo' ? 1.78 : .667;
  const n = D[z.art].stellen.map(s => [Math.hypot((s.x - x) * f, s.y - y), s]).sort((a, b) => a[0] - b[0])[0]; if (n[0] < .16) waehle(z.art, n[1].id); });
buehne.addEventListener('pointercancel', () => griff = null);

document.addEventListener('wahl', e => { if (!(e.detail && e.detail.von === 'konfig')) zeichne(); });
new ResizeObserver(kamera).observe(buehne);
/* Beim ersten Hinscrollen: ganze Figur zeigen, dann an die Stelle fahren */
new IntersectionObserver((l, o) => { if (l[0].isIntersecting) { o.disconnect(); setTimeout(() => { z.nah = true; kamera(); }, 900); } }, { threshold: .55 }).observe(k);
$('.knopf').addEventListener('click', () => { const r = document.querySelector(`.formular [name=art][value=${window.FS.wahl.art}]`); if (r) { r.checked = true; r.dispatchEvent(new Event('change', { bubbles: true })); } melde(); });
zeichne(); alles();
})();

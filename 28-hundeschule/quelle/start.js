import { szene } from './szene.js';
import { BLICKE, klemm, weich, mix } from './fahrt.js';

const $ = (s, w = document) => w.querySelector(s), $$ = (s, w = document) => [...w.querySelectorAll(s)];
const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches, wurzel = document.documentElement;
const fahrt = $('.fahrt'), tisch = $('.tisch'), leinwand = $('.tisch canvas'), halte = $$('.halt').map((el) => ({ el, haft: $('.haft', el), blatt: $('.blatt', el), foto: $('.foto-auf', el) }));
const karte = $('.kurskarte'), nadeln = $$('.nadeln button'), wink = nadeln.map(() => 0);
let aktiv = 3, b = null, T = 0, ziel = 0, H = 1, B = 1, oben = [], an = 0, anStart = 0, schmutzig = true, sichtbar = true;

/* ---------- Karte der Übersicht: Kursdaten kommen aus leinenlos.js */
function waehle(i, fokus) {
  aktiv = i; const n = nadeln[i], k = KURSE.find((q) => q.id === n.dataset.kurs);
  nadeln.forEach((q, j) => q.setAttribute('aria-pressed', j === i));
  karte.innerHTML = `<p class="wo"><b>${i + 1}</b>${n.dataset.name}</p><h3>${k.name}</h3><p class="was">${k.text}</p>
    <dl><div><dt>Start</dt><dd>${k.start}</dd></div><div><dt>Umfang</dt><dd>${k.umfang}</dd></div><div><dt>Preis</dt><dd>${k.preis} €</dd></div><div><dt>Frei</dt><dd>${k.frei} Plätze</dd></div></dl>
    <div class="tun"><a class="knopf" href="../?kurs=${k.id}#buchen">Platz anfragen</a><a class="hin" href="#${n.dataset.ort}">Zum Halt</a></div>`;
  schmutzig = true;
}
nadeln.forEach((n, i) => n.addEventListener('click', () => waehle(i)));
$('.nadeln').addEventListener('keydown', (e) => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return; e.preventDefault(); const i = (nadeln.indexOf(document.activeElement) + d + 6) % 6; nadeln[i].focus({ preventScroll: true }); waehle(i); });
waehle(aktiv);

/* ---------- Scrollweg → Kapitelstand */
const teil = halte.length - 1;
function messen() {
  B = tisch.clientWidth; H = halte[0].haft.offsetHeight; const o = fahrt.getBoundingClientRect().top + scrollY;
  oben = halte.map((h) => h.el.offsetTop + o);
  halte.forEach((h, i) => { h.hoch = h.el.offsetHeight; h.halt = (h.hoch - H) / h.hoch; });
}
const stand = (y) => {
  if (y <= oben[0]) return 0; let i = teil; while (y < oben[i]) i--;
  return i + klemm((y - oben[i]) / (i === teil ? halte[i].hoch - H : oben[i + 1] - oben[i]));
};
function texte() {
  const y = scrollY;
  halte.forEach((h, i) => {
    const rein = i === 7 ? klemm((y - oben[i] + H * .12) / (H * .12)) : i ? klemm((y - oben[i] + H * .30) / (H * .24)) : 1, raus = i === teil ? 1 : !i ? klemm((oben[0] + H * .46 - y) / (H * .32)) : klemm((oben[i] + h.hoch - H + H * (i === 7 ? .02 : .06) - y) / (H * (i === 7 ? .13 : .30))), o = weich(Math.min(rein, raus));
    if (h.o === o) return; h.o = o; h.blatt.style.opacity = o.toFixed(3); h.haft.classList.toggle('zu', o < .5);
  });
}
const lies = () => { ziel = stand(scrollY); if (ruhig) { const i = Math.floor(ziel + .5); T = ziel = Math.min(9, i === teil && ziel > 8.5 ? 9 : i); } texte(); schmutzig = true; };

/* Rechtecke der Texte in ihrer Haltelage */
const lagen = () => halte.map((h) => {
  const o = h.haft.getBoundingClientRect(), re = (el) => { const r = el.getBoundingClientRect(); return { left: r.left - o.left, right: r.right - o.left, top: r.top - o.top, bottom: r.bottom - o.top }; };
  return { halt: h.halt, text: re($('.innen', h.el) || h.blatt), karte: h.el.contains(karte) ? re(karte) : null };
});

/* Foto geht am Halt aus dem Modell heraus auf (nur wenn eine Datei da ist) */
function fotos() {
  halte.forEach((h, i) => {
    if (!h.foto) return; const u = (T - i) / h.halt, r = weich((u - .34) / .26) * (1 - weich((u - .86) / .14)); if (h.r === r) return; h.r = r;
    h.foto.style.visibility = r > 0 ? 'visible' : 'hidden'; if (!r) return;
    const k = h.foto.getBoundingClientRect(), o = h.haft.getBoundingClientRect(), p = b.ziel(Object.values(BLICKE)[i - 1].ziel), x = p[0] - (k.left - o.left), y = p[1] - (k.top - o.top);
    h.foto.style.clipPath = `circle(${(r * Math.hypot(Math.max(x, k.width - x), Math.max(y, k.height - y))).toFixed(1)}px at ${x.toFixed(1)}px ${y.toFixed(1)}px)`;
  });
}

function einrichten() {
  messen(); if (b) { b.groesse(); const l = lagen(); b.planen(l); halte.forEach((h, i) => { if (h.foto) { const t = l[i].text, quer = B > H * 1.05; Object.assign(h.foto.style, quer ? { left: `${t.right + B * .03}px`, top: `${B <= 900 ? 64 : 104}px`, right: `${B * .042}px`, bottom: `${H * .06}px` } : { left: 0, right: 0, top: '56px', bottom: `${H - t.top + 6}px` }); h.r = -1; } }); }
  lies();
}

/* Bewegung reduziert: statt des Flugs blendet der alte Halt in den neuen über */
let alt = null;
function blende() {
  alt?.remove(); alt = document.createElement('canvas'); alt.width = B; alt.height = tisch.clientHeight; b.zeichne(letztesT, { wink }); alt.getContext('2d').drawImage(leinwand, 0, 0, alt.width, alt.height);
  alt.className = 'alter-halt'; tisch.append(alt); const a = alt; a.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 420, easing: 'ease-out' }).onfinish = () => a.remove();
}

/* ---------- Bild für Bild, nur wenn sich etwas ändert */
let vorher = 0, zaehler = 0, summe = 0, letztesT = -1;
function bild(jetzt) {
  requestAnimationFrame(bild); const roh = jetzt - vorher, dt = Math.min(.08, roh / 1000); vorher = jetzt;
  if (!sichtbar || document.hidden || !b) return;
  if (!ruhig) { T += (ziel - T) * (1 - Math.exp(-dt * 8)); if (Math.abs(ziel - T) < .0003) T = ziel; }
  if (an < 1) { if (!anStart) anStart = jetzt; an = ruhig ? 0 : klemm((jetzt - anStart - 250) / 3200); schmutzig = !ruhig || !leinwand.dataset.fertig; if (ruhig) an = 1; }
  let bewegt = false; if (T > 6.6 && T < 8.2) wink.forEach((w, i) => { const z = i === aktiv ? 1 : 0; if (Math.abs(z - w) > .002) { wink[i] = ruhig ? z : mix(w, z, 1 - Math.exp(-dt * 11)); bewegt = true; } });
  if (T === letztesT && !schmutzig && !bewegt) { zaehler = 0; summe = 0; return; }
  if (ruhig && letztesT >= 0 && T !== letztesT) blende();
  letztesT = T; schmutzig = false;
  b.zeichne(T, { an: ruhig ? 0 : weich(an) * klemm(1 - T * 1.6), wink });
  if (T > 6.6 && T < 8.2) nadeln.forEach((n, i) => { const p = b.kopf(i); n.classList.toggle('da', !!p); if (p) n.style.transform = `translate(${p[0].toFixed(1)}px,${p[1].toFixed(1)}px)`; });
  fotos();
  if (!leinwand.dataset.fertig) { leinwand.dataset.fertig = '1'; wurzel.classList.add('mit-3d'); }
  // Wird es zu langsam, sinkt zuerst die Pixeldichte
  if (roh < 200 && ++zaehler > 8) { summe += roh; if (zaehler === 38) { if (summe / 30 > 21 && b.dichte > 1) { b.groesse(Math.max(1, b.dichte * .82)); schmutzig = true; } zaehler = 0; summe = 0; } }
}

/* ---------- Ohne WebGL: Standbilder je Halt */
function ohne() {
  wurzel.classList.add('ohne-3d'); const alt = $('.tisch img'); let i = -1;
  const zeig = () => { const n = Math.min(8, Math.round(stand(scrollY))); if (n === i) return; i = n; if (n) { const im = new Image(); im.alt = ''; im.className = 'halt-bild'; im.onload = () => { $$('.halt-bild').forEach((q) => q !== im && q.remove()); im.classList.add('auf'); }; im.src = `${tisch.dataset.basis}halt-${n}${B < H ? '-m' : ''}.webp?v=${tisch.dataset.v}`; tisch.append(im); } else $$('.halt-bild').forEach((q) => q.remove()); };
  addEventListener('scroll', () => { texte(); zeig(); }, { passive: true }); zeig(); texte();
}

messen(); texte();
addEventListener('scroll', lies, { passive: true });
const kann = 'DecompressionStream' in window && (() => { try { return !!document.createElement('canvas').getContext('webgl2'); } catch { return false; } })() && !new URLSearchParams(location.search).has('ohne3d');
if (kann) {
  const klein = Math.min(screen.width, screen.height, innerWidth) < 700, dichte = +new URLSearchParams(location.search).get('dichte') || undefined;
  (document.readyState === 'complete' ? Promise.resolve() : new Promise((r) => addEventListener('load', r, { once: true }))).then(() => szene(leinwand, { basis: tisch.dataset.basis, v: tisch.dataset.v, klein, ruhig, dichte })).then((s) => {
    b = s; window.viertel = { b, halte, stand, setze: (t, a = 1) => { T = ziel = t; an = 1; b.zeichne(t, { an: a * klemm(1 - t * 1.6), wink: wink.map((_, i) => +(i === aktiv)) }); }, get T() { return T; } };
    einrichten(); T = ziel; let br = innerWidth, ho = innerHeight; new ResizeObserver(() => einrichten()).observe(tisch); addEventListener('resize', () => { if (innerWidth !== br || Math.abs(innerHeight - ho) > 130) { br = innerWidth; ho = innerHeight; einrichten(); } });
    new IntersectionObserver(([e]) => { sichtbar = e.isIntersecting; schmutzig = true; }).observe(tisch);
    leinwand.addEventListener('webglcontextlost', (e) => { e.preventDefault(); b = null; wurzel.classList.remove('mit-3d'); ohne(); });
    requestAnimationFrame(bild);
  }).catch((e) => { console.warn('3D nicht verfügbar', e); ohne(); });
} else ohne();
document.fonts.ready.then(() => b && einrichten());

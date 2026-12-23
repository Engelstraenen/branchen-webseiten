// Das Geräte-Kapitel: verbindet Scrollstand, Szene, Texte und Beschriftung. Wird von lader.js erst kurz vor dem Kapitel geholt.
import { szene } from './szene.js';
import { ANFANG, AUS, KAPITEL, MARKEN, bewegung, misch, regie, sanft } from './fahrt.js';

const klemme = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const FEDERN = [[0, 0, 1, 0, 0], [0, 1, 0, 1, 0], [1, 0, 1, 0, 1], [1, 1, 0, 1, 1]]; // je Stufe eingehängt, immer symmetrisch
const KOPF = 84; // so weit reicht die Kopfzeile herunter
const LAMELLE = 0.92; // Dauer eines Lamellen-Übergangs in Bildschirmhöhen
const STILL = [1.35, 4.3, 5.25, 6.4, 7.95]; // Bilder der ruhigen Fassung

export async function start(kapitel, { pfad, version, ruhig }) {
  const $ = (s) => kapitel.querySelector(s), G = window.HALTUNG.geraete;
  const buehne = $('.in'), leinwand = $('canvas'), kopf = $('.block__head'), gear = $('.gear'), liste = $('#gearList'), sicht = $('#gearView'), schluss = $('.g3__schluss'), tafel = $('.g3__marken');
  const klein = matchMedia('(max-width: 900px)').matches || matchMedia('(pointer: coarse)').matches;
  const s3 = await szene(leinwand, { pfad, version, klein });

  /* ---------- Beschriftung ---------- */
  const NS = 'http://www.w3.org/2000/svg', linien = document.createElementNS(NS, 'svg'); tafel.append(linien);
  const marken = MARKEN.map((m) => {
    const el = document.createElement('span'), l = document.createElementNS(NS, 'path'), p = document.createElementNS(NS, 'circle');
    el.textContent = m.text; el.className = m.bis ? 'g3__mass' : 'g3__marke'; p.setAttribute('r', m.bis ? 0 : 3); linien.append(l, p); tafel.append(el);
    return { ...m, el, linie: l, punkt: p, A: [0, 0], B: [0, 0], breit: 0, tief: 0, war: -1 };
  });

  /* ---------- Maße ---------- */
  let vh = 1, vb = 1, hoch = false, oben = 0, takt = 1, feld, voll, unterkante, fahrplan, schaerfe = 1, dichte = 1;
  function messen() {
    vb = leinwand.clientWidth; vh = leinwand.clientHeight; if (!vb || !vh) return false;
    hoch = !ruhig && matchMedia('(max-width: 900px) and (orientation: portrait)').matches;
    unterkante = 1e4;
    const flach = !hoch && matchMedia('(max-height: 520px)').matches;
    const unten = hoch ? parseFloat(getComputedStyle(kapitel).getPropertyValue('--blick')) / 100 : 0;
    feld = ruhig ? [0.07, 0.12, 0.93, 0.9] : hoch ? [0.05, KOPF / vh, 0.95, unten - 0.03] : flach ? [0.44, 0.215, 0.955, 0.69] : [0.395, 0.13, 0.965, 0.845];
    voll = hoch ? [0.06, KOPF / vh, 0.94, 1 - 170 / vh] : flach ? [0.05, 0.2, 0.95, 0.72] : [0.05, 0.13, 0.95, 0.68];
    if (flach) unterkante = vh - 128; // darunter liegen Geräteliste und Buchungsleiste
    dichte = Math.min(devicePixelRatio || 1, 1.75, Math.sqrt((klein ? 1.5e6 : 4.2e6) / (vb * vh)));
    fahrplan = regie(vb, vh, feld, voll, hoch, hoch || flach);
    linien.setAttribute('viewBox', `0 0 ${vb} ${vh}`);
    for (const m of marken) { m.breit = m.el.offsetWidth; m.tief = m.el.offsetHeight; }
    takt = parseFloat(getComputedStyle(kapitel).getPropertyValue('--takt')) || 1;
    oben = kapitel.getBoundingClientRect().top + scrollY;
    return true;
  }
  const zeitBei = (y) => ANFANG + (y - oben) / (vh * takt), scrollBei = (t) => oben + (t - ANFANG) * vh * takt;

  /* ---------- Federstufe ---------- */
  let stufe = G.stufe(), federn = [...FEDERN[stufe]], weg = G.weg(stufe), stufeAb = -1e9, vonF = federn, vonW = weg;
  G.beiStufe = (v) => { if (v === stufe) return; vonF = [...federn]; vonW = weg; stufe = v; stufeAb = performance.now(); if (ruhig) stufeAb = -1e9; an(); };

  /* ---------- ein Bild ---------- */
  let ziel = 0, s = null, flug = null, laeuft = false, vorher = 0, geraet = -1, daten = null;
  const zeigen = (el, k) => { el.style.opacity = k.toFixed(3); el.style.visibility = k > 0.01 ? '' : 'hidden'; };
  function beschriften(t, k) {
    const [x0, y0, x1, y1] = k, fb = x1 - x0, fh = y1 - y0;
    for (const m of marken) {
      const a = klemme((t - m.t[0]) / 0.16) * klemme((m.t[1] - t) / 0.12);
      if (a === 0 && m.war === 0) continue;
      m.war = a; m.el.style.opacity = m.linie.style.opacity = m.punkt.style.opacity = a.toFixed(3); m.el.style.visibility = a ? '' : 'hidden';
      if (!a) continue;
      s3.punkt(m.an, hoch && m.ph || m.p, m.A);
      let tx, ty;
      if (m.bis) {
        s3.punkt(m.an, m.bis, m.B); const [ax, ay] = m.A, [bx, by] = m.B, l = Math.hypot(bx - ax, by - ay), nx = (-(by - ay) / l) * 7, ny = ((bx - ax) / l) * 7;
        tx = (ax + bx) / 2 - m.breit / 2; ty = (ay + by) / 2 - m.tief / 2;
        if (ty + m.tief > unterkante) { m.war = -1; m.el.style.visibility = 'hidden'; m.linie.style.opacity = 0; continue; }
        m.linie.setAttribute('d', `M${ax - nx} ${ay - ny}l${2 * nx} ${2 * ny}M${ax} ${ay}L${bx} ${by}M${bx - nx} ${by - ny}l${2 * nx} ${2 * ny}`);
      } else {
        const o = hoch ? m.h : m.q; tx = klemme((x0 + fb * o[0]) * vb, 12, vb - m.breit - (hoch ? 30 : 16)); ty = klemme((y0 + fh * o[1]) * vh - m.tief / 2, KOPF, unterkante - m.tief) + (1 - a) * 8;
        const [px, py] = m.A, ex = klemme(px, tx + 10, tx + m.breit - 10), ey = py > ty + m.tief ? ty + m.tief : py < ty ? ty : ty + m.tief / 2;
        m.linie.setAttribute('d', `M${ex} ${ey}L${px} ${py}`); m.punkt.setAttribute('cx', px); m.punkt.setAttribute('cy', py);
      }
      m.el.style.transform = `translate3d(${tx.toFixed(1)}px,${ty.toFixed(1)}px,0)`;
    }
  }

  function bild(jetzt) {
    const dt = Math.min(0.05, (jetzt - vorher) / 1000 || 0.016); vorher = jetzt;
    let ruhe = true;
    if (s === null || ruhig) s = ziel; else { s += (ziel - s) * (1 - Math.exp(-dt * 9)); if (Math.abs(ziel - s) < 0.0005) s = ziel; else ruhe = false; }
    const f = klemme((jetzt - stufeAb) / 650); if (f < 1) ruhe = false;
    const e = sanft(f); federn = FEDERN[stufe].map((v, i) => vonF[i] + (v - vonF[i]) * e); weg = vonW + (G.weg(stufe) - vonW) * e;

    let kam = fahrplan(s), bew = bewegung(s, weg, federn);
    if (ruhig) { bew.zug = s < 3 ? weg : bew.zug; bew.matte = s > 7 ? 1 : 0; bew.platz = 0; }
    if (flug) { const k = klemme((jetzt - flug.ab) / flug.dauer), g = sanft(k); kam = misch(flug.kam, kam, g); const bogen = Math.sin(g * Math.PI); kam.h += 16 * bogen; kam.l += 0.3 * bogen; // im Bogen über die Geräte
      bew = misch(flug.bew, bew, g); if (k < 1) ruhe = false; else flug = null; }
    s3.groesse(vb, vh, dichte * schaerfe); s3.stellen(bew); s3.zeichne(kam); letzte = { kam, bew };
    beschriften(flug ? -9 : s, ruhig || s < 8.1 ? feld : voll);

    if (!ruhig) {
      const rein = klemme((ziel0 - oben) / (vh * LAMELLE)), raus = klemme((ziel0 - scrollBei(AUS)) / (vh * LAMELLE));
      window.HALTUNG.lamellen(buehne, raus > 0 ? raus : rein, raus > 0 ? 'zu' : 'auf');
      zeigen(kopf, klemme((s + 0.42) / 0.3) * klemme((0.66 - s) / 0.2)); kopf.style.transform = `translate3d(0,calc(var(--kopf-y,-46%) - ${(Math.max(0, s - 0.3) * 60).toFixed(1)}px),0)`;
      const g = klemme((s - 0.72) / 0.18) * klemme((8.02 - s) / 0.14); zeigen(gear, g); gear.inert = g < 0.5;
      zeigen(schluss, klemme((s - 8.34) / 0.16)); leinwand.parentElement.style.setProperty('--schleier', (klemme((8.2 - s) / 0.25) * (hoch ? klemme((s + 0.42) / 0.3) : 1)).toFixed(3));
      texte(s);
    }
    if (ruhe) { laeuft = false; return; }
    // Schafft das Gerät keine 45 Bilder je Sekunde, wird etwas gröber gerechnet
    traege = traege * 0.95 + dt * 0.05; zaeh = traege > 0.0222 ? zaeh + 1 : 0;
    if (zaeh > 45 && schaerfe > 0.6) { schaerfe *= 0.85; zaeh = 0; traege = 0.0167; }
    requestAnimationFrame(bild);
  }
  let letzte = null, ziel0 = 0, traege = 0.0167, zaeh = 0;

  /* ---------- Text und Geräteliste folgen dem Scrollstand ---------- */
  function texte(t) {
    let i = KAPITEL.findIndex((k) => t < k.bis); if (i < 0) i = KAPITEL.length - 1;
    const d = t >= KAPITEL[i].federn ? 'federn' : t >= KAPITEL[i].daten ? 'daten' : 'text';
    if (i !== geraet) { const erst = geraet < 0; geraet = i; daten = null; G.zeige(i); marker(erst); if (hoch) { const b = liste.children[i]; liste.scrollTo({ left: b.offsetLeft - (liste.clientWidth - b.offsetWidth) / 2, behavior: erst ? 'auto' : 'smooth' }); } }
    if (d !== daten) { daten = d; sicht.dataset.teil = d; }
  }
  function marker(sofort) {
    const b = liste.children[geraet]; if (!b) return;
    if (sofort) liste.classList.add('ohne-fahrt');
    liste.style.setProperty('--mx', b.offsetLeft + 'px'); liste.style.setProperty('--mb', b.offsetWidth);
    if (sofort) { void liste.offsetWidth; liste.classList.remove('ohne-fahrt'); }
  }

  const an = () => { if (!laeuft && fahrplan) { laeuft = true; vorher = performance.now(); requestAnimationFrame(bild); } };
  function scroll() {
    const y = scrollY; ziel0 = y;
    if (ruhig) return;
    if (y < oben - vh * 0.2 && ziel <= ANFANG && s === ziel) return;
    const neu = klemme(zeitBei(y), ANFANG, AUS + LAMELLE / takt); // außerhalb steht die Szene still
    if (neu !== ziel || s === null) { ziel = neu; an(); }
  }
  function neu() { if (!messen()) return; ziel0 = scrollY; if (geraet >= 0) marker(true); if (ruhig) { an(); return; } ziel = klemme(zeitBei(scrollY), ANFANG, AUS + LAMELLE / takt); s = ziel; flug = null; an(); }

  if (ruhig) {
    G.beiWahl = (i) => { ziel = STILL[i]; an(); };
    ziel = STILL[G.wahl()];
    new IntersectionObserver((e) => { if (e[0].isIntersecting) an(); }).observe(leinwand);
  } else {
    // Antippen in der Liste: Seite springt zum Gerät, die Kamera fliegt auf kürzestem Weg hin
    G.fahre = (i) => {
      const t = KAPITEL[i].halt + (hoch ? 0.02 : 0); flug = { ...letzte, ab: performance.now(), dauer: 900 + 260 * Math.min(4, Math.abs(t - s)) };
      ziel = s = t; scrollTo({ top: Math.round(scrollBei(t)), behavior: 'instant' }); ziel0 = scrollY; texte(t); an();
    };
    addEventListener('scroll', scroll, { passive: true });
  }
  await s3.bereit();
  neu();
  let warte = 0; const spaeter = () => { cancelAnimationFrame(warte); warte = requestAnimationFrame(neu); };
  new ResizeObserver(spaeter).observe(document.querySelector('main')); new ResizeObserver(spaeter).observe(leinwand); document.fonts.ready.then(spaeter);
  leinwand.addEventListener('webglcontextrestored', an);
  kapitel.classList.add('g3-da');
}

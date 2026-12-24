/* Kapitel „Blick in die Haut“ in der Zone Körper: Foto-Einflug, Texte, Sitzungszähler. Die 3D-Szene (haut3d.js) lädt erst, wenn die Zone näher kommt. */
window.Haut = (() => {
  const T = { auf: .66, tief: .98, wurzel: 1.62, phasen: 2.74, puls: 3.74, impuls: 3.8, runden: 4.5, schluss: 6.4, raus: 6.95, ende: 7.5 };
  const AB = [.82, 1.42, 2.46, 3.56, T.runden, T.schluss, T.raus + .06];
  const FEST = [T.tief + .32, T.wurzel + .3, T.phasen + .36], $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
  const fassung = document.currentScript.src.split('?')[1] || '', ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const klemme = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), weich = (a, b, x) => { x = klemme((x - a) / (b - a)); return x * x * (3 - 2 * x); }, mix = (a, b, t) => a + (b - a) * t;
  let huelle, foto, leinwand, marken, tafeln, szene, laedt, M, schritt = -2, nr = -1, sichtbar;

  function init() {
    huelle = $('.haut3d'); foto = $('.nah[data-zone=koerper] picture'); leinwand = $('canvas', huelle); marken = $$('.haut3d__marke', huelle); tafeln = $$('.tafel--haut');
  }
  /* Lage des Laserkopfs im Foto: Mitte der Unterkante und Breite des Chromrands, in Bruchteilen des Bildes */
  function messen(vw, vh, hoch) {
    const r = hoch ? { x: 0, y: 64, b: vw, h: vh * .54, bb: 1000, bh: 1260, ox: .5, oy: .5, ux: .5, uy: .5, ax: .547, ay: .5445, w: .162 } : { x: 0, y: 0, b: vw, h: vh, bb: 2560, bh: 1440, ox: .6, oy: .4, ux: .62, uy: .5, ax: .6, ay: .5435, w: .0725 };
    const c = Math.max(r.b / r.bb, r.h / r.bh), form = hoch ? 'hoch' : 'quer', flach = vh < 500;
    M = { vw, vh, r, form, px: (r.b - r.bb * c) * r.ox + r.ax * r.bb * c, py: (r.h - r.bh * c) * r.oy + r.ay * r.bh * c, breite: r.w * r.bb * c,
      kasten: hoch ? { x: 0, y: 64, b: vw, h: Math.max(200, vh * .53 - 26) } : flach ? { x: vw * .43, y: 56, b: vw * .54, h: vh - 66 } : { x: vw * .345, y: 60, b: vw * .64, h: vh - 90 } };
    if (szene) { if (szene.form !== form) { szene.frei(); szene = null; const neu = leinwand.cloneNode(); leinwand.replaceWith(neu); leinwand = neu; laedt = null; lade(); } else szene.groesse(vw, vh, M.kasten); }
  }
  function lade() {
    if (laedt) return; $$('[data-src],[data-srcset]', huelle).forEach(e => { if (e.dataset.srcset) e.srcset = e.dataset.srcset; if (e.dataset.src) e.src = e.dataset.src; });
    const probe = document.createElement('canvas').getContext('webgl2'); if (!probe) { huelle.classList.add('haut3d--bild'); laedt = true; return; }
    probe.getExtension('WEBGL_lose_context')?.loseContext();
    laedt = import(`./haut3d.js?${fassung}`).then(m => {
      const s = m.start(leinwand, marken, M.form, { tau: T }); s.form = M.form; s.groesse(M.vw, M.vh, M.kasten); s.zeichne(T.puls, null); szene = s; huelle.classList.add('haut3d--an'); if (letzte) zeichne(...letzte);
    }).catch(() => huelle.classList.add('haut3d--bild'));
  }
  const setz = i => { if (i === schritt) return; schritt = i; tafeln.forEach((e, k) => { e.classList.toggle('tafel--an', k === i); e.inert = k !== i; }); huelle.dataset.schritt = i; };
  function zaehle(A, zahl) {
    const da = A.p > .55 ? 1 : 0, key = A.nr * 2 + da; if (key === nr) return; nr = key;
    const rest = zahl[A.nr + da]; $('#haut-nr').textContent = A.nr + 1; $('#haut-rest').textContent = rest; $('#haut-verb').textContent = rest > 1 ? 'kommen' : 'kommt'; $('#haut-alle').textContent = zahl[0];
    $$('.haarzahl i').forEach((e, i) => { e.style.setProperty('--h', zahl[i] / zahl[0]); e.classList.toggle('da', i <= A.nr + da); e.classList.toggle('jetzt', i === A.nr + da); });
  }
  /* gerechnet mit haare().uebrig aus quelle/haut3d/zyklus.js, dort geändert = hier nachziehen */
  const ZAHL = { quer: [24, 18, 13, 10, 7, 5, 4, 3, 2], hoch: [14, 10, 7, 6, 5, 4, 3, 2, 1] };
  let letzte;
  /* t: 0..1 im Kapitel, null außerhalb. grund: Maßstab, den das Foto beim Eintritt hat. */
  function zeichne(t, grund) {
    letzte = [t, grund]; const an = t !== null && t > 0 && t < 1;
    if (!an) { if (sichtbar !== false) { sichtbar = false; huelle.style.visibility = 'hidden'; huelle.style.opacity = 0; setz(-1); } return `scale(${grund})`; }
    sichtbar = true; let tau = t * T.ende;
    setz(tau < AB[0] ? -1 : AB.findIndex((a, i) => i < 6 && tau >= a && tau < AB[i + 1]));
    // Foto: Fahrt auf den Laserkopf zu, am Ende rückwärts
    const rein = tau < T.wurzel, z = ruhig ? 0 : rein ? klemme(tau / T.auf) : klemme((T.ende - tau) / (T.ende - T.raus - .1)), k = rein ? z * z * (1.6 - .6 * z) : weich(0, 1, z);
    const Z = Math.exp(Math.log(M.form === 'hoch' ? 3.1 : 4.4) * k), r = M.r, O = [r.b * r.ux, r.h * r.uy], A = [O[0] + grund * (M.px - O[0]), O[1] + grund * (M.py - O[1])], K = M.kasten, w = weich(.1, 1, k);
    const Q = [mix(A[0], K.x + K.b / 2 - r.x, w), mix(A[1], K.y + K.h * .60 - r.y, w)];
    let deck = rein ? weich(T.auf * .56, T.auf, tau) : 1 - weich(T.raus + .18, T.raus + .42, tau), fotoSoll = { x: Q[0] + r.x, y: Q[1] + r.y, breite: M.breite * grund * Z, halt: rein ? 1 - weich(T.auf, T.tief + .05, tau) : weich(T.raus, T.raus + .3, tau) };
    if (ruhig) { const grenzen = [T.auf, AB[1], AB[2], AB[3], AB[5], T.raus + .1], nah = Math.min(...grenzen.map(g => Math.abs(tau - g))); deck = tau < grenzen[0] || tau > grenzen[5] ? 0 : klemme(nah / .07); fotoSoll = null; tau = tau < AB[1] ? FEST[0] : tau < AB[2] ? FEST[1] : tau < AB[3] ? FEST[2] : tau < T.schluss ? Math.max(T.impuls, tau) : T.schluss + .5; }
    huelle.style.visibility = deck > .002 ? 'visible' : 'hidden'; huelle.style.opacity = deck.toFixed(3);
    if (szene && deck > .002) szene.zeichne(tau, fotoSoll);
    if (tau >= AB[3]) { const u = klemme((tau - T.runden) / (T.schluss - T.runden) * 8, 0, 7.999), n = Math.floor(u); zaehle({ nr: n, p: n ? (u - n) / .3 : 1 }, ZAHL[M.form]); }
    if (deck > .998) return `scale(${grund})`; // Foto ganz verdeckt: nicht mitzoomen
    return `translate(${(Q[0] + Z * (O[0] - A[0]) - O[0]).toFixed(2)}px,${(Q[1] + Z * (O[1] - A[1]) - O[1]).toFixed(2)}px) scale(${(Z * grund).toFixed(4)})`;
  }
  return { laenge: T.ende, T, AB, init, messen, lade, zeichne };
})();

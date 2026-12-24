/* Echte 3D-Knochen für die Innenansicht (innen.js). Holt Zeichner und Modell erst kurz vor dem Kapitel.
   Quellen und Anleitung: quelle/knochen3d/LIESMICH.md. Ohne WebGL 2 bleibt das Kapitel, wie es ohne Innenansicht ist.

   HALTUNG.innen.knochen(o) ist das Modell einer Szene:
     o.paket   Datei in assets/3d, o.foto { x, y, groesse, blick, tiefe } Lage im Kapitelfoto, o.mitte Bezugspunkt im Modell (mm)
     o.bild(t, w)   gibt zum Zeitpunkt t: { blick, tiefe, teile, boden, hof }; w = { R: Rechenzeug, K: Modell, start: Blick des Fotos }
     o.linien(ctx, w, t)   zeichnet Hilfslinien darüber, w.P(teil, punkt) → Bildschirmpunkt */
(() => {
  'use strict';
  if (!window.HALTUNG || !HALTUNG.innen) return;
  const VERSION = 1, ROT = '#6e1f2a', GRUND = [.69, .682, .667];
  const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
  let werk = null, wer = null, guete = 1, traege = 16, vorher = 0, zaeh = 0; // eine Leinwand für alle Szenen
  const holen = () => werk || (werk = import(`./knochen3d.js?v=${VERSION}`).then(async m => {
    const b = await m.buehne(); b.R = m.R;
    // Außer Sicht gibt die Leinwand ihren Speicher frei
    new IntersectionObserver(e => { if (!e[e.length - 1].isIntersecting) { b.ruhe(); wer = null; } }).observe(document.getElementById('fahrt'));
    return b;
  }));

  HALTUNG.innen.knochen = o => {
    let B = null, K = null, w = null, el, M, W, H, zone, s = null, letzte = '';
    const { foto } = o, modell = {
      geht: () => !!(window.WebGL2RenderingContext && window.DecompressionStream),
      einbau(ort) { el = ort; },
      laden: () => holen().then(async b => {
        K = await b.holen(`assets/3d/${o.paket}.bin.gz?v=${VERSION}`); B = b;
        const start = b.R.blick(...foto.blick); w = { R: b.R, K, start, P: (teil, p) => B.punkt(s, s.teile[teil] && s.teile[teil].lage || b.R.FEST, p) };
        b.beiNeu(() => { letzte = ''; dispatchEvent(new Event('resize')); });
      }),
      messen(m, zonen, b, h) { M = m; zone = zonen; W = b; H = h; letzte = ''; },
      weg() { if (wer === modell) { B.bild.style.visibility = 'hidden'; } },
      wert: t => w && o.wert ? o.wert(t, w) : null,
      punkt(z, k, t) {
        if (!s) return null;
        const p = w.P(z.teil, z.ort || K.marken[z.marke]); return { x: p[0], y: p[1], al: 1, titel: z.titel, text: z.text };
      },
      zeichne(ctx, k, t, { linie, g, hoch }) {
        if (!K) return;
        if (wer !== modell) { wer = modell; letzte = ''; const c = el.querySelector('.innen__bild'); if (B.bild.nextSibling !== c) c.before(B.bild); }
        B.bild.style.visibility = 'inherit';
        const st = o.bild(t, w), h = hoch ? Math.min(H, Math.ceil(M.pt)) : H, zoom = foto.groesse * k.z;
        const dichte = Math.min(devicePixelRatio || 1, 1.75) * guete, ort = [k.x + foto.x * k.z, k.y + foto.y * k.z];
        s = { paket: K, b: W, h, dichte, ort, zoom, tiefe: foto.tiefe, mitte: o.mitte, radius: o.radius, grund: GRUND, relief: clamp(1.1 - zoom * .13, .5, 1), ...st };
        if (st.hof) s.hof = [ort[0] + st.hof[0] * zoom, ort[1] + st.hof[1] * zoom, st.hof[2] * zoom, st.hof[3] * zoom, st.hof[4], st.hof[5]];
        s.rand = hoch ? [h - 2, h - 78, 'y', 1] : [zone.frei.x - 40, zone.frei.x + 90, 'x', g];
        const jetzt = performance.now(), dt = jetzt - vorher; vorher = jetzt;
        const nun = [W, h, dichte, ...ort, zoom, g, t].map(v => v.toFixed(3)).join();
        if (nun !== letzte) {
          letzte = nun; B.bild.style.height = h + 'px'; B.zeichne(s);
          // Schafft das Gerät keine 45 Bilder je Sekunde, wird etwas gröber gerechnet
          if (dt < 90) { traege = traege * .94 + dt * .06; zaeh = traege > 22 ? zaeh + 1 : 0; if (zaeh > 40 && guete > .6) { guete *= .85; zaeh = 0; traege = 16; } }
        }
        // rote Linie im Foto: der Umriss, aus dem der Knochen entsteht
        const weg = 1 - clamp((t - o.linie[0]) / (o.linie[1] - o.linie[0]));
        ctx.setTransform(k.dpr, 0, 0, k.dpr, 0, 0); ctx.lineCap = ctx.lineJoin = 'round';
        if (weg > 0 && linie > 0) {
          const p = K.linie.map(q => w.P(o.linieAn, q)), n = (p.length - 1) * linie; ctx.globalAlpha = weg; ctx.strokeStyle = ROT; ctx.lineWidth = hoch ? 2.4 : 3; ctx.beginPath(); ctx.moveTo(p[0][0], p[0][1]);
          for (let i = 1; i < p.length; i++) { const f = clamp(n - i + 1); if (f <= 0) break; const a = p[i - 1], b = p[i]; ctx.lineTo(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f); }
          ctx.stroke();
        }
        if (o.linien) { ctx.globalAlpha = 1; o.linien(ctx, w, t, { hoch, rot: ROT, s }); }
      }
    };
    return modell;
  };
})();

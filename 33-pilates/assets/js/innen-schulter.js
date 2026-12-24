/* Szene „Schulterblatt“ im Kapitel Reha: Brustkorb und Schultergürtel → Gleiten auf den Rippen → unterer Winkel und innerer Rand.
   Zeiten in Bildschirmhöhen Scrollweg. Gezeigt wird das linke Schulterblatt: Im Foto liegt der Mann auf der rechten Seite, die linke Schulter ist oben.

   NEUES FOTO? Nur diese Zeile anpassen (Bildpunkte von reha.webp, 2048 × 1136):
     x, y      Punkt im Foto, unter dem die Mitte des oberen Brustkorbs liegt
     groesse   Bildpunkte je Millimeter. Faustregel: Abstand der Schultergelenke im Foto geteilt durch 330 (bei schrägem Blick mehr)
     blick     [gier, nick, roll] in Grad: gier 0 = Brust zur Kamera, 180 = Rücken zur Kamera; nick = Kopf zur Kamera hin; roll = im Bild gekippt, 90 = Kopf links
     arm       [heben, zur Brust, zum Kopf] Haltung des oberen Arms im Foto in Grad: 0 = hängt am Körper, heben 90 = nach vorn gestreckt, 180 = über den Kopf */
(() => {
  'use strict';
  if (!window.HALTUNG || !HALTUNG.innen || !HALTUNG.innen.knochen) return;
  const FOTO = { x: 1225, y: 700, groesse: 1.2, blick: [32, 46, 97], tiefe: 1250, arm: [165, 0, 24] };
  const MITTE = [48, 1242, 70];
  const S = (t, a, b) => { const k = Math.min(1, Math.max(0, (t - a) / (b - a))); return k * k * (3 - 2 * k); };
  const L = (t, a, b) => Math.min(1, Math.max(0, (t - a) / (b - a)));
  const R = (x0, y0, x1, y1) => [FOTO.x + x0 * FOTO.groesse, FOTO.y + y0 * FOTO.groesse, FOTO.x + x1 * FOTO.groesse, FOTO.y + y1 * FOTO.groesse];
  // −1 = nach vorn oben gezogen, 0 = Ausgangslage, 1 = nach hinten unten geführt
  const weg = t => -1 + S(t, 1.2, 1.9) - S(t, 2.32, 2.68) + 2 * S(t, 2.76, 3.32) - 1.0 * S(t, 3.46, 3.88) + .7 * S(t, 4.5, 5.1);
  const ACHSE = {}, SPUR = Array.from({ length: 33 }, (_, i) => i / 16 - 1);

  function gleiten(K, Q, f) {
    const g = K.gleiten, x = Math.min(1, Math.max(0, (f + 1) / 2)) * (g.length - 1), i = Math.min(g.length - 2, Math.floor(x)), k = x - i, a = g[i], b = g[i + 1], m = (p, q) => p.map((v, j) => v + (q[j] - v) * k);
    return { blatt: { q: Q.zwischen(a.q, b.q, k), t: m(a.t, b.t) }, schluessel: { q: Q.zwischen(a.cq, b.cq, k), t: m(a.ct, b.ct) } };
  }

  HALTUNG.innen.szene('schulter', {
    foto: { b: 2048, h: 1136 },
    ebenen: [],
    grau: [1.2, 1.7],
    modell: HALTUNG.innen.knochen({
      paket: 'schulter', foto: FOTO, mitte: MITTE, radius: 260, linie: [.75, 1.15], linieAn: 'schulterblatt',
      bild(t, { R: Q, K, start }) {
        const { blatt, schluessel } = gleiten(K, Q, weg(t)), hoch = 1 - S(t, 1.15, 1.9), arm = Q.mal(Q.um(0, 0, 1, FOTO.arm[2] * hoch), Q.mal(Q.um(0, 1, 0, -FOTO.arm[1] * hoch), Q.um(1, 0, 0, -FOTO.arm[0] * hoch)));
        const da = { wirbel: [L(t, .05, .55), [0, -1, 0]], scheiben: [L(t, .12, .6), [0, -1, 0]], rippen_l: [L(t, .15, .8), [0, -1, .45]], rippen_r: [L(t, .15, .8), [0, -1, .45]], knorpel_l: [L(t, .5, .85), [0, -1, .3]], knorpel_r: [L(t, .5, .85), [0, -1, .3]], brustbein: [L(t, .55, .9), [0, -1, 0]],
          schluessel: [L(t, .72, .98), [1, 0, 0]], schulterblatt: [L(t, .78, 1.14), [0, -1, 0]], oberarm: [L(t, .92, 1.16), [0, -1, 0]] };
        const zurueck = S(t, 1.35, 1.95), vorn = 1 - S(t, 1.5, 2.0), teile = {};
        const ton = { wirbel: .62, scheiben: .7, rippen_l: .62, rippen_r: .75, knorpel_l: .95, knorpel_r: .95, brustbein: .95, schluessel: .12, oberarm: .3 };
        for (const n in da) teile[n] = { da: da[n][0], achse: ACHSE[n] || (ACHSE[n] = da[n][1]), ton: (ton[n] || 0) * zurueck };
        for (const n of ['knorpel_l', 'knorpel_r', 'brustbein']) teile[n].al = .3 + .7 * vorn;
        teile.rippen_r.al = .45 + .55 * vorn;
        teile.schulterblatt.lage = blatt; teile.schluessel.lage = schluessel; teile.oberarm.lage = Q.nach(blatt, Q.drehUm(arm, K.marken.kopf)); teile.oberarm.aus = [K.armende + 4, K.armende + 74];
        const m = K.marken, f1 = S(t, 4.1, 4.4), f2 = S(t, 4.3, 4.6);
        teile.schulterblatt.fleck = [{ a: m.unten, r: 25, k: f1 }, { a: m.innen_oben, b: m.innen_unten, r: 11, k: f2 }];
        // Blick: Lage im Foto → aufgerichtet von hinten, leicht von der Seite
        let blick = Q.zwischen(start, Q.blick(196, 5), S(t, 1.12, 2.05)); blick = Q.zwischen(blick, Q.blick(202, 4), S(t, 2.3, 3.0)); blick = Q.zwischen(blick, Q.blick(192, 2), S(t, 3.7, 4.4)); blick = Q.zwischen(blick, Q.blick(186, 2), L(t, 4.4, 5.75));
        const g = S(t, 1.2, 1.7);
        return { blick, teile, tiefe: FOTO.tiefe + 500 * g, hof: [10, 0, 260, 215, .5, S(t, .05, .7) * .58 * (1 - g)] };
      },
      // Spur des unteren Winkels
      linien(ctx, { P, K, R: Q }, t, { rot }) {
        const a = S(t, 2.6, 2.75) * (1 - S(t, 3.86, 4.02)); if (a <= 0) return;
        const f = weg(t), p = SPUR.map(x => P('', Q.lege(gleiten(K, Q, x).blatt, K.marken.unten))), jetzt = P('schulterblatt', K.marken.unten);
        ctx.strokeStyle = ctx.fillStyle = rot; ctx.lineWidth = 3; ctx.globalAlpha = a;
        const bis = t < 3.4 ? f : 1; ctx.beginPath(); p.forEach((q, i) => { if (SPUR[i] <= bis) i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); }); if (t < 3.4) ctx.lineTo(jetzt[0], jetzt[1]); ctx.stroke();
        ctx.beginPath(); ctx.arc(p[0][0], p[0][1], 4.5, 0, 7); ctx.fillStyle = '#e9e6df'; ctx.fill(); ctx.lineWidth = 1.5; ctx.stroke();
      }
    }),
    kamera: [
      [.7, 'foto', ...R(-250, -190, 250, 170)],
      [1.2, 'foto', ...R(-235, -180, 235, 160)],
      [2.05, 'frei', ...R(-190, -160, 170, 160)],
      [2.7, 'frei', ...R(-175, -140, 135, 130)],
      [3.8, 'frei', ...R(-170, -135, 130, 125)],
      [4.4, 'frei', ...R(-155, -122, 90, 106)],
      [5.75, 'frei', ...R(-146, -116, 86, 101)]
    ],
    texte: [[1.5, 2.42], [2.52, 3.86], [3.96, 9]],
    zeiger: [
      { teil: 'schulterblatt', marke: 'mitte', titel: 'Schulterblatt', k: [1.75, 2.42], lang: 300, unten: true, schild: true },
      { teil: 'schluessel', marke: 'schluessel', titel: 'Schlüsselbein', k: [1.85, 2.42], lang: 90, schild: true },
      { teil: 'schulterblatt', marke: 'unten', titel: 'Unterer Winkel', k: [2.7, 3.86], lang: 90, unten: true, schild: true },
      { teil: 'schulterblatt', marke: 'unten', titel: 'Unterer Winkel', k: [4.2, 9], lang: 80, unten: true, schild: true },
      { teil: 'schulterblatt', marke: 'innen_oben', titel: 'Innerer Rand', k: [4.4, 9], lang: 120, schild: true }
    ],
    ruhe: [[.3, 0], [1.4, 1.15], [2.5, 2.2], [3.3, 2.7], [3.92, 3.4], [99, 5.0]]
  });
})();

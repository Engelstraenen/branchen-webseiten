/* Szene „Becken“ im Kapitel Schwangerschaft: Ring aus drei Knochen → kippen und aufrichten → Beckenboden.
   Zeiten in Bildschirmhöhen Scrollweg.

   NEUES FOTO? Nur diese Zeile anpassen (Bildpunkte von schwanger.webp, 2048 × 1136):
     x, y      Punkt im Foto, an dem die Mitte des Beckens sitzt (eine Handbreit über der Sitzfläche, Körpermitte)
     groesse   Bildpunkte je Millimeter. Faustregel: Abstand der Schultergelenke im Foto geteilt durch 330
     blick     [gier, nick, roll] in Grad: Körper um seine Längsachse gedreht (+ = Brust nach rechts), Kamera höher als das Becken (+), im Bild gekippt (+ = gegen den Uhrzeiger) */
(() => {
  'use strict';
  if (!window.HALTUNG || !HALTUNG.innen || !HALTUNG.innen.knochen) return;
  const FOTO = { x: 1394, y: 922, groesse: .86, blick: [3, 9, 0], tiefe: 1500 };
  const ACHSE = {}, MITTE = [0, 860, 66], KIPPEN = [2.72, 3.18, 3.34, 3.82], WINKEL = 14;
  const S = (t, a, b) => { const k = Math.min(1, Math.max(0, (t - a) / (b - a))); return k * k * (3 - 2 * k); };
  const L = (t, a, b) => Math.min(1, Math.max(0, (t - a) / (b - a)));
  // Bildausschnitt in Millimetern um die Beckenmitte → Bildpunkte des Fotos
  const R = (x0, y0, x1, y1) => [FOTO.x + x0 * FOTO.groesse, FOTO.y + y0 * FOTO.groesse, FOTO.x + x1 * FOTO.groesse, FOTO.y + y1 * FOTO.groesse];
  const kipp = t => WINKEL * S(t, KIPPEN[0], KIPPEN[1]) * (1 - S(t, KIPPEN[2], KIPPEN[3]));

  const modell = HALTUNG.innen.knochen({
    paket: 'becken', foto: FOTO, mitte: MITTE, radius: 215, linie: [.35, 1.0], linieAn: 'huefte_l',
    wert: t => Math.round(kipp(t)),
    bild(t, { R: Q, K, start }) {
      const w = kipp(t), m = K.marken, dreh = g => Q.um(1, 0, 0, g);
      // Das Becken rollt auf den Sitzbeinhöckern, die Lendenwirbel gleichen nach oben hin aus
      const becken = Q.drehUm(dreh(w), [0, m.tuber[1] + 14, m.tuber[2]]), lagen = { kreuzbein: becken, huefte_l: becken, huefte_r: becken, fuge: becken };
      let unten = becken, gu = w;
      for (const [wirbel, scheibe, g] of [['l5', 'd5', .68], ['l4', 'd4', .36], ['l3', 'd3', .1]]) {
        const d = K.teile[scheibe], c = d.min.map((v, i) => (v + d.max[i]) / 2), o = Q.lege(unten, c), an = q => { const r = Q.drehe(q, c); return { q, t: [o[0] - r[0], o[1] - r[1], o[2] - r[2]] }; };
        lagen[scheibe] = an(dreh((gu + w * g) / 2)); lagen[wirbel] = unten = an(dreh(w * g)); gu = w * g;
      }
      const da = { kreuzbein: [L(t, .15, .6), [0, -1, -.2]], d5: [L(t, .5, .62), [0, 1, 0]], l5: [L(t, .54, .74), [0, 1, 0]], d4: [L(t, .66, .76), [0, 1, 0]], l4: [L(t, .7, .88), [0, 1, 0]], d3: [L(t, .82, .92), [0, 1, 0]], l3: [L(t, .86, 1.02), [0, 1, 0]],
        huefte_r: [L(t, .42, 1.02), [-.35, -.5, .8]], huefte_l: [L(t, .54, 1.14), [.35, -.5, .8]], fuge: [L(t, 1.08, 1.18), [0, -1, 0]] };
      const teile = {}, ruhe = S(t, 4.0, 4.4);
      for (const n in da) teile[n] = { da: da[n][0], achse: ACHSE[n] || (ACHSE[n] = da[n][1]), lage: lagen[n], ton: /[ld]\d/.test(n) ? .35 * ruhe : 0 };
      // Blick: von vorn → schräg von vorn → von der Seite → von vorn oben in den Ring
      const b1 = Q.blick(-34 + 5 * L(t, 1.9, 2.5), 15), b2 = Q.blick(-90, 0), b3 = Q.blick(-20 + 10 * L(t, 4.3, 5.75), 41 + 3 * L(t, 4.3, 5.75));
      let blick = Q.zwischen(start, b1, S(t, 1.12, 1.95)); blick = Q.zwischen(blick, b2, S(t, 2.38, 2.86)); blick = Q.zwischen(blick, b3, S(t, 3.8, 4.4));
      const g = S(t, 1.2, 1.7), seite = S(t, 2.38, 2.86) * (1 - S(t, 3.8, 4.4));
      return { blick, teile, tiefe: FOTO.tiefe + 4500 * seite, boden: { lage: becken, da: L(t, 4.12, 4.62), heben: S(t, 4.6, 5.05) }, hof: [0, 8, 205, 150, 0, S(t, .15, .7) * .62 * (1 - g)] };
    },
    linien(ctx, { P, K, R: Q }, t, { rot, hoch }) {
      const a = S(t, 2.72, 2.9) * (1 - S(t, 3.8, 3.95)); if (a <= 0) return;
      const m = K.marken, f = P('kreuzbein', m.schambein_l), s = P('huefte_l', m.asis), auf = P('', [0, m.tuber[1], m.tuber[2]]), eins = P('', [0, m.tuber[1] + 100, m.tuber[2]]), mm = (auf[1] - eins[1]) / 100;
      ctx.strokeStyle = ctx.fillStyle = rot; ctx.lineWidth = 1.5;
      // Lot durch das Schambein, Abweichung des Darmbeinstachels
      ctx.globalAlpha = a * .9; ctx.setLineDash([7, 6]); ctx.beginPath(); ctx.moveTo(f[0], f[1] + 26 * mm); ctx.lineTo(f[0], s[1] - 34 * mm); ctx.stroke(); ctx.setLineDash([]);
      if (Math.abs(s[0] - f[0]) > 5) { ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(f[0], s[1]); ctx.lineTo(s[0], s[1]); ctx.stroke(); }
      // Sitzfläche
      ctx.globalAlpha = a * .5; ctx.strokeStyle = '#1d1b1a'; ctx.lineWidth = 1.25; ctx.beginPath(); ctx.moveTo(auf[0] - (hoch ? 105 : 125) * mm, auf[1] + 1.5); ctx.lineTo(auf[0] + 95 * mm, auf[1] + 1.5); ctx.stroke();
    }
  });
  HALTUNG.innen.szene('becken', {
    foto: { b: 2048, h: 1136 },
    nah: { src: 'assets/img/schwanger-nah', x: 848, y: 380, b: 1092, h: 756 }, // Ausschnitt desselben Fotos in doppelter Auflösung, bei neuem Foto mit austauschen
    ebenen: [], modell,
    grau: [1.2, 1.7],
    kamera: [
      [.7, 'foto', ...R(-235, -190, 235, 140)],
      [1.2, 'foto', ...R(-215, -180, 215, 130)],
      [1.95, 'frei', ...R(-175, -165, 175, 135)],
      [2.45, 'frei', ...R(-165, -160, 165, 130)],
      [2.86, 'frei', ...R(-145, -165, 145, 125)],
      [3.8, 'frei', ...R(-140, -160, 140, 120)],
      [4.4, 'frei', ...R(-205, -130, 175, 120)],
      [5.75, 'frei', ...R(-190, -118, 162, 114)]
    ],
    naeherHoch: 1.1,
    texte: [[1.5, 2.42], [2.52, 3.86], [3.96, 9]],
    zeiger: [
      { teil: 'kreuzbein', marke: 'fluegel', titel: 'Kreuzbein', k: [1.62, 2.42], lang: 150, schild: true },
      { teil: 'huefte_r', marke: 'schaufel_r', titel: 'Hüftbein', k: [1.72, 2.42], lang: 120, schild: true },
      { teil: 'fuge', marke: 'fuge', titel: 'Schambeinfuge', k: [1.82, 2.42], lang: 70, unten: true, schild: true },
      { teil: 'huefte_l', marke: 'asis', titel: 'Darmbeinstachel', k: [2.8, 3.86], lang: 165, links: true, schild: true },
      { teil: 'fuge', marke: 'schambein_l', titel: 'Schambein', k: [2.88, 3.86], lang: 120, unten: true, schild: true },
      { teil: 'fuge', marke: 'fuge', titel: 'Schambein', k: [4.42, 9], lang: 60, unten: true, links: true, schild: true },
      { teil: 'kreuzbein', marke: 'steiss', titel: 'Steißbein', k: [4.52, 9], lang: 46, links: true, schild: true },
      { teil: 'huefte_l', marke: 'sitzbein', titel: 'Sitzbein', k: [4.62, 9], lang: 110, unten: true, schild: true }
    ],
    stand(el, m, t) { const n = m.wert(t), b = el.querySelector('.innen__stand b'); if (n !== null && b && b.textContent !== n + '°') b.textContent = n + '°'; },
    ruhe: [[.3, 0], [1.4, 1.15], [2.5, 2.2], [3.3, 3.25], [3.92, 3.79], [99, 5.0]]
  });
})();

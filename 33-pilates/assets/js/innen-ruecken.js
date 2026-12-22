/* Szene „Rücken“: Die Brustwirbelsäule geht über dem Ladder Barrel aus der Rundung in die Streckung.
   Zeiten in Bildschirmhöhen Scrollweg, Orte in Bildpunkten von ruecken.webp (2048 × 1136). */
(() => {
  'use strict';
  if (!window.HALTUNG || !HALTUNG.innen || !HALTUNG.saeule) return;
  const WELLE = [2.7, 3.8];
  HALTUNG.innen.szene('ruecken', {
    dauer: 5.4,
    foto: { b: 2048, h: 1136 },
    nah: { src: 'assets/img/ruecken-nah', x: 720, y: 380, b: 840, h: 756 },
    ebenen: [{ src: 'assets/img/ruecken-fass', x: 730, y: 700, b: 690, h: 436, da: [1.2, 1.4] }],
    grau: [1.3, 1.75],
    kamera: [
      [.65, 'foto', 930, 400, 1440, 900],
      [1.3, 'foto', 940, 440, 1430, 900],
      [2.1, 'frei', 940, 455, 1340, 850],
      [2.7, 'frei', 960, 490, 1320, 840],
      [3.0, 'frei', 1000, 575, 1290, 845],
      [3.7, 'frei', 860, 598, 1150, 868, 'gleich'],
      [4.15, 'frei', 870, 590, 1250, 895],
      [5.4, 'frei', 890, 602, 1240, 892]
    ],
    naeherHoch: 1.35,
    texte: [[1.6, 2.5], [2.58, 3.92], [3.98, 9]],
    modell: HALTUNG.innen.wirbelkette({
      linie: [[985, 448], [992, 500], [1000, 550], [1022, 615], [1075, 672], [1145, 702], [1222, 722], [1306, 760], [1368, 812], [1398, 842]],
      knochen: [.2, 1.15],
      haltungen: { a: { bogen: 78, zeit: [1.45, 2.05] }, b: { bogen: -32, versatz: [0, 17], zeit: WELLE } },
      auflage: 330
    }),
    zeiger: [
      { wirbel: 12.5, seite: 95, titel: 'Vorn eng', k: [1.95, 2.6], lang: 80, schild: true },
      { wirbel: 11.5, seite: -300, titel: 'Hinten weit', k: [2.05, 2.6], lang: 80, unten: true, links: true, schild: true },
      { wirbel: 'aktiv', seite: 40, text: 'streckt sich', k: [2.6, 3.95], lang: 150 },
      { wirbel: 12.5, seite: 95, titel: 'Vorn weit', k: [4.1, 9], lang: 80, schild: true },
      { wirbel: 11.5, seite: -270, titel: 'Hinten eng', k: [4.2, 9], lang: 70, unten: true, schild: true }
    ],
    stand(el, modell, t) {
      const n = modell.gelegt(t), b = el.querySelector('.innen__stand b');
      if (b && b.textContent !== String(n)) b.textContent = n;
    },
    // „Bewegung reduzieren“: [bis t, gezeigter Zeitpunkt]
    ruhe: [[.3, 0], [1.55, 1.3], [2.54, 2.3], [3.95, 3.3], [99, 4.6]]
  });
})();

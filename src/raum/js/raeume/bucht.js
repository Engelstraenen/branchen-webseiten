import buesche from './bucht-busch.json';
/* Kapitel Bucht (Panel 8): Blick nach -z, Klippe mit Wasserfall links, Badeplattform rechts unten.
   Das helle Flachwasser zeichnet das Meer selbst (bis 34 m vor der Küstenlinie). Schaum und Kielwasser sind flach liegende, durchsichtige Bahnen. */
const bahn = (x, z, dreh, lang, breit, auf, dichte, y = .16) => [x - breit / 2, x + breit / 2, y, .05, z, { dreh, bogen: lang, eng: 1 - auf, dichte }];
const kiel = (x, z, w) => { const g = w * Math.PI / 180, X = x - Math.cos(g) * 6.4, Z = z + Math.sin(g) * 6.4; return [[-7, 17, 1.6, .62], [7, 17, 1.6, .62], [0, 9, 2.6, .75], [0, 24, 1.8, .3]].map(([a, l, b, d], i) => bahn(X, Z, w - 90 + a, l, b, 0, d, .13 + i * .02)); };
export default {
  hoehe: 0, meer: 0, frei: true, ohneSpiegel: true, weit: 600, art: 3, wasser: [], tief: 1.1, sig: [.95, .15, .085], streu: [.004, .085, .125], hell: .9, unruhe: .7, fliess: [.1, .1],
  buesche, flach: [62, 26, -74, -46], sturz: [4.6, -35.4, 1, 5.2], // Farbverlauf, Felsen am Grund und Schaum zeichnet das Meer (kueste.js)
  mehrWasser: [{ felder: [[20.2, 25.8, -27.8, -22.2]], y: .72 }],
  fall: [[-3.2, 2.0, 34.5, -.2, -37.6, { dreh: 68, bogen: 4.6, eng: -.15 }], [-2.4, 1.6, 34.3, -.2, -37.4, { dreh: 68, bogen: 5.4, eng: -.45, dichte: .6 }], ...kiel(48, -74, -12), ...kiel(39.5, -97, -6), ...kiel(33, -128, 4)],
  gischt: [[3.6, -36.2, 11, 5, -.2], [4.6, -35, 8, 3, -.2], [2.8, -37.6, 7, 8, -.2]],
  kasten: [-8, 34, -1, 24, -58, -4], sonneWeg: 100, stunde: 13, fuell: .55, bel: .93,
  ton: { naturstein: [1.10, 1.06, .97], terrasse: [1.12, 1.10, 1.05], kante: [1.18, 1.16, 1.11], fels: [.70, .625, .50], weiss: [1.25, 1.25, 1.24], topf: [.030, .062, .050], erde: [.055, .070, .030], decke: [1.15, 1.15, 1.15], creme: [.80, .77, .70], bast: [.07, .06, .045] }, laub: [.10, .135, .045], laubH: .8,
  bahn: {
    quer: [[0, 15.5, 34, 9.5, 5, -29.5, 60, .5, .5], [.5, 17.5, 26, 6, 1, -29, 60, .5, .5], [1, 21, 17, 0, -4, -27.5, 62, .5, .5]],
    hoch: [[0, 10.5, 40, 10, 2, -46, 38, .5, .5], [1, 18.5, 24, 1, -4, -45, 42, .5, .5]],
    flach: [[0, 15.5, 32, 8.5, 5, -30, 68, .5, .5], [1, 21, 16, 0, -4, -28, 70, .5, .5]] }
};

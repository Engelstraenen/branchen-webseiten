/* Kapitel 5, die Höhle. Alles unten steht in Blickrichtung der Kamera (x rechts, -z voraus); um() dreht es wie DREH in blender/raeume_neu/hoehle.py */
const W = 90, um = (x, z) => [z, -x], dreh = K => K.map(([t, x, y, z, g, ...r]) => { const [a, b] = um(x, z); return [t, a, y, b, g + W, ...r]; });
const WY = -.05, FALL = -2.45; // Fuß des Wasserfalls
const vorhang = (x, z, breit, oben, w, o) => { const [a, b] = um(x, z); return [a - breit / 2, a + breit / 2, oben, WY, b, { dreh: W + w, ...o }]; };
export default {
  hoehe: 54, meer: 0, ohneKueste: true, ohneMeer: true, stunde: 16.9,
  wasser: [[-6.6, 11.8, -6.6, 6.6]], art: 3, tief: 2.1, sig: [1.2, .22, .20], streu: [.004, .062, .056], hell: .8, unruhe: .62, fliess: [.25, .1],
  ring3: [...um(0, FALL + .12), 1, 1.45],
  fall: [vorhang(0, FALL - .10, 2.2, 4.78, 0, { bogen: .14, eng: .04, dichte: 1 }), vorhang(0, FALL + .10, 2.05, 4.78, 0, { bogen: .20, eng: .02, dichte: .7 })],
  gischt: [[...um(0, FALL + .15), 3.3, .8, WY], [...um(0, FALL + .4), 2.4, .45, WY]],
  kasten: [-13, 14, -1, 7, -11, 11], sonneWeg: 40, fuell: 3.0, bel: 1.7, kon: 1.45, kup: 1.1, weiss: [1.05, 1, .95],
  ton: { naturstein: [1.16, 1.06, .93], fels: [1.0, .94, .86], kante: [.80, .78, .73], terrasse: [.74, .72, .68], nass: [.9, 1.2, 1.15], creme: [2.1, 2.0, 1.8], weiss: [2.2, 2.12, 1.95] },
  bahn: {
    quer: dreh([[0, 0, 1.25, 9.4, 0, 0, 70, .52, .61], [.5, 0, 1.22, 6.6, 0, 3, 70, .52, .63], [1, 0, 1.15, 3.6, 0, 9, 70, .52, .66]]),
    flach: dreh([[0, 0, 1.25, 9.4, 0, 0, 74, .52, .60], [.5, 0, 1.22, 6.8, 0, 2, 74, .52, .62], [1, 0, 1.15, 4.0, 0, 8, 74, .52, .64]]),
    hoch: dreh([[0, 0, 1.4, 9.4, 0, 0, 42, .5, .50], [.5, 0, 1.3, 7.0, 0, 2, 44, .5, .51], [1, 0, 1.2, 4.6, 0, 7, 47, .5, .52]]),
  },
};

import buesche from './becken-busch.json';
/* Kapitel Becken (Panel 7): Blick von oben nach +z, Meer links, Wand mit Wasserfall rechts */
const T = [.95, .15, .085], S = [.004, .085, .125], st = (z0, z1, tief, i) => ({ felder: [[11, 27, z0, z1]], y: -.040 - i * .002, tief });
export default {
  hoehe: 17, buesche, meer: 0, frei: true, ohneSpiegel: true, weit: 400, art: 3, wasser: [[4, 30.6, -12, 4.2], [4, 27.3, -20.5, -12]], tief: 1.9, sig: T, streu: S, hell: .9, unruhe: 1.1, fliess: [.15, -.5],
  mehrWasser: [ // breite Stufen am oberen Ende, kleines Becken, Rinne
    st(2.9, 4.2, .12, 0), st(2.1, 2.9, .30, 1), st(1.3, 2.1, .52, 2), st(.4, 1.3, .80, 3), st(-.6, .4, 1.12, 4), st(-1.8, -.6, 1.5, 5), { felder: [2.9, 2.1, 1.3, .4].map(z => [11, 27, z - .05, z + .05]), y: -.030, tief: .04 },
    { felder: [[9.3, 18.6, -28.4, -20.9]], y: -1.22, tief: .75, ring3: [13.9, -21.6, .55, 1.0] }, { felder: [[18.9, 20.4, -28.3, -18]], y: -1.0, tief: .8, fliess: [0, -2], unruhe: 1.4 }],
  ring3: [5.7, -9.2, .95, 2.5], fall: [[-1.9, 1.7, 20.9, -.05, -9.4, { dreh: 90, bogen: 4.2, eng: -.1 }], [-1.5, 1.3, 20.8, -.05, -9.6, { dreh: 90, bogen: 5.0, eng: -.2, dichte: .6 }], [9.8, 18.4, -.06, -1.2, -20.98, { dreh: 180, bogen: .35, eng: 0, dichte: .8 }]],
  gischt: [[5.2, -9.2, 5.5, 2.4], [6.0, -8.4, 4, 1.4]],
  kasten: [-8, 40, -7, 8, -31, 14], sonneWeg: 90, stunde: 11.4, fuell: .60, bel: .92,
  ton: { naturstein: [1.22, 1.19, 1.12], terrasse: [1.12, 1.10, 1.05], kante: [1.18, 1.16, 1.11], fels: [.90, .87, .81], weiss: [1.25, 1.25, 1.24], erde: [.055, .070, .030], decke: [1.1, 1.1, 1.1], creme: [.80, .77, .70], bast: [.20, .17, .13] }, laub: [.10, .135, .045], laubH: .8,
  bahn: {
    quer: [[0, 19, 41, -43, 180, -50, 58, .5, .5], [.5, 19, 33, -39.5, 180, -46, 60, .5, .5], [1, 20, 21.5, -33.5, 180, -38, 62, .5, .5]],
    hoch: [[0, 14.6, 47, -39, 180, -57, 40, .5, .5], [1, 14.2, 27, -33, 180, -48, 45, .5, .5]],
    flach: [[0, 19, 38, -40, 180, -50, 66, .5, .5], [1, 18, 19, -31, 180, -38, 68, .5, .5]] }
};

/* Kapitel 1: die Klippe aus der Luft. Alles im Maß des Resorts um O, y = 0 liegt 136 m über dem Meer (gleicher Ort wie ORT in klippe.py) */
import buesche from './klippe-busch.json';
import FALL from './klippe-fall.json'; // Weg der drei Wasserfälle, beim Bau am Fels gemessen
const O = [239, -534], f = (x0, x1, z0, z1) => [O[0] + x0, O[0] + x1, O[1] + z0, O[1] + z1], blick = (t, x, y, z, ...k) => [t, O[0] + x, y, O[1] + z, ...k];
const sturz = (x0, x1, o, u, z, k) => [O[0] + x0, O[0] + x1, o, u, O[1] + z, k], dunst = (x, z, b, h, y) => [O[0] + x, O[1] + z, b, h, y];
const becken = [[-14, -1.6, 1.4, 8.6, 14.0], [-12.4, 2.8, 8.6, 15.2, 8.3], [-15.4, 5.4, 15.2, 22, 2.6], [-13, 7.4, 22, 29.4, -3.6], [-10, 5.6, 29.4, 37, -10.4]];
export default {
  hoehe: 136, meer: 0, art: 3, stunde: 14.6, frei: true, ohneSpiegel: true, buesche, weit: 420, hangwald: [-1500, -575, 6, 175, 2600], sonneWeg: 150, folgt: .6, wasser: [],
  tief: 1.3, sig: [.85, .15, .11], streu: [.035, .135, .140], hell: 1, unruhe: 1.6, fliess: [0, -1.2],
  mehrWasser: becken.map(([a, b, c, d, y]) => ({ felder: [f(a, b, c, d)], y, unruhe: 1.6, fliess: [0, -1.2] })),
  fall: [
    ...FALL.flatMap((pfad, i) => [[0, 1, .46], [-.24, .42, .85], [.17, .34, .8], [.02, .2, 1]].map(([v, w, dichte], n) => [0, 1.1 + n * .3, pfad[0][0], 1.5, 0, { pfad: pfad.map(([y, z, m, b], k) => [y, z + n * .07, m + b * (v + .07 * Math.sin(k * .33 + n * 2 + i)), b * w * (1 + .25 * Math.sin(k * .21 + n))]), dichte }])),
    ...becken.slice(0, 4).map(([a, b, , d, y], i) => sturz(Math.max(a, becken[i + 1][0]) + .1, Math.min(b, becken[i + 1][1]) - .1, y + .01, becken[i + 1][4], d + .04, { bogen: .35, eng: .02 })), sturz(-9.9, 5.5, -10.4, -26, 37.04, { bogen: .4, eng: .02 })],
  gischt: [dunst(15.4, 1, 9, 6, 2.4), dunst(20.8, 0, 6, 4, 2), dunst(12.9, -5, 4.4, 2.6, 30.6), dunst(13.9, -1.6, 4.8, 2.8, 19.6), dunst(15, .1, 5, 3, 9.6), dunst(20.1, -3.2, 3, 2, 27.6), dunst(20.6, -.8, 3.2, 2.2, 12.6), dunst(-7, 9.4, 11, 1.6, 8.3), dunst(-5, 16, 14, 1.8, 2.6)],
  kasten: [195, 299, -30, 52, -586, -494], fuell: .55, bel: .89,
  ton: { fels: [.93, .89, .82], erde: [.040, .056, .038], topf: [.034, .042, .022], putz: [1.08, 1.06, 1.02], kante: [1, .98, .93], terrasse: [.93, .89, .82], naturstein: [1.42, 1.40, 1.35], rinde: [.15, .125, .11], schwarz: [.06, .055, .05] },
  bahn: {
    quer: [blick(0, 1, 29, 82, 0, 0, 74, .59, .52), blick(.5, 4, 26.5, 66, 0, 0, 74, .55, .49), blick(1, 7, 24, 50, 0, 0, 74, .5, .46)],
    hoch: [blick(0, -2, 30, 82, 0, 0, 46, .5, .615), blick(.5, 2, 27.5, 70, 0, 0, 45, .5, .53), blick(1, 5, 26, 58, 0, 0, 44, .5, .46)],
    flach: [blick(0, 1, 29, 82, 0, 0, 80, .5, .5), blick(.5, 4, 26.5, 66, 0, 0, 86, .5, .48), blick(1, 7, 24, 50, 0, 0, 80, .5, .46)]
  }
};

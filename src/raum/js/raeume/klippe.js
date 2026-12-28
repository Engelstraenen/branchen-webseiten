/* Kapitel 1: die Klippe aus der Luft. Alles im Maß des Resorts um O, y = 0 liegt 136 m über dem Meer (gleicher Ort wie ORT in klippe.py) */
import buesche from './klippe-busch.json';
const O = [239, -534], f = (x0, x1, z0, z1) => [O[0] + x0, O[0] + x1, O[1] + z0, O[1] + z1], blick = (t, x, y, z, ...k) => [t, O[0] + x, y, O[1] + z, ...k];
const sturz = (x0, x1, o, u, z, k) => [O[0] + x0, O[0] + x1, o, u, O[1] + z, k], dunst = (x, z, b, h, y) => [O[0] + x, O[1] + z, b, h, y];
const becken = [[-14, -1.6, 1.4, 8.6, 14.0], [-12.4, 2.8, 8.6, 15.2, 8.3], [-15.4, 5.4, 15.2, 22, 2.6], [-13, 7.4, 22, 29.4, -3.6], [-10, 5.6, 29.4, 37, -10.4]];
export default {
  hoehe: 136, meer: 0, art: 3, stunde: 11.7, frei: true, ohneSpiegel: true, buesche, weit: 420, sonneWeg: 150, folgt: .6, wasser: [],
  tief: 1.3, sig: [.85, .15, .11], streu: [.035, .135, .140], hell: 1, unruhe: 1.6, fliess: [0, -1.2],
  mehrWasser: becken.map(([a, b, c, d, y]) => ({ felder: [f(a, b, c, d)], y, unruhe: 1.6, fliess: [0, -1.2] })),
  fall: [
    sturz(9.5, 10.4, 43.43, 33.0, -8.63, { bogen: 1.85, eng: -.22, dichte: 0.95 }),
    sturz(9.6, 10.53, 33.25, 24.0, -7.03, { bogen: 3.73, eng: -.22, dichte: 0.95 }),
    sturz(9.7, 10.65, 24.25, 11.4, -3.55, { bogen: 0.55, eng: -.22, dichte: 0.95 }),
    sturz(11.5, 13.0, 42.71, 31.0, -7.54, { bogen: 1.75, eng: -.22, dichte: 1.05 }),
    sturz(12.05, 13.69, 31.25, 20.0, -6.04, { bogen: 4.61, eng: -.22, dichte: 1.05 }),
    sturz(12.8, 14.62, 20.25, 10.0, -1.68, { bogen: 0.93, eng: -.22, dichte: 1.05 }),
    sturz(13.7, 15.75, 10.25, 2.4, -1.00, { bogen: 0.55, eng: -.22, dichte: 1.05 }),
    sturz(12.5, 13.6, 43.42, 36.5, -7.76, { bogen: 1.89, eng: -.22, dichte: 1.05 }),
    sturz(12.95, 14.16, 36.75, 25.5, -6.12, { bogen: 3.87, eng: -.22, dichte: 1.05 }),
    sturz(13.6, 14.97, 25.75, 15.0, -2.50, { bogen: 1.60, eng: -.22, dichte: 1.05 }),
    sturz(14.4, 15.97, 15.25, 6.0, -1.15, { bogen: 0.62, eng: -.22, dichte: 1.05 }),
    sturz(15.0, 16.73, 6.25, 1.8, -0.78, { bogen: 0.55, eng: -.22, dichte: 1.05 }),
    sturz(19.3, 20.3, 44.2, 28.0, -11.10, { bogen: 7.84, eng: -.22, dichte: 0.95 }),
    sturz(19.65, 20.74, 28.25, 13.0, -3.51, { bogen: 2.45, eng: -.22, dichte: 0.95 }),
    sturz(20.15, 21.36, 13.25, 2.0, -1.31, { bogen: 0.55, eng: -.22, dichte: 0.95 }),
    sturz(19.8, 20.6, 44.31, 35.0, -11.20, { bogen: 3.48, eng: -.22, dichte: 0.95 }),
    sturz(20.1, 20.98, 35.25, 20.0, -7.97, { bogen: 6.46, eng: -.22, dichte: 0.95 }),
    sturz(20.6, 21.6, 20.25, 7.0, -1.76, { bogen: 0.50, eng: -.22, dichte: 0.95 }),
    sturz(21.0, 22.1, 7.25, 1.5, -1.51, { bogen: 0.55, eng: -.22, dichte: 0.95 }),
    ...becken.slice(0, 4).map(([a, b, , d, y], i) => sturz(Math.max(a, becken[i + 1][0]) + .1, Math.min(b, becken[i + 1][1]) - .1, y + .01, becken[i + 1][4], d + .04, { bogen: .35, eng: .02 })), sturz(-9.9, 5.5, -10.4, -26, 37.04, { bogen: .4, eng: .02 })],
  gischt: [dunst(15.4, 1, 9, 6, 2.4), dunst(20.8, 0, 6, 4, 2), dunst(12.9, -5, 4.4, 2.6, 30.6), dunst(13.9, -1.6, 4.8, 2.8, 19.6), dunst(15, .1, 5, 3, 9.6), dunst(20.1, -3.2, 3, 2, 27.6), dunst(20.6, -.8, 3.2, 2.2, 12.6), dunst(-7, 9.4, 11, 1.6, 8.3), dunst(-5, 16, 14, 1.8, 2.6)],
  kasten: [195, 299, -30, 52, -586, -494], fuell: .55, bel: .96,
  ton: { fels: [.93, .89, .82], erde: [.040, .056, .038], topf: [.034, .042, .022], putz: [1, .985, .95], kante: [1, .98, .93], terrasse: [.93, .89, .82], naturstein: [.9, .88, .82], rinde: [.4, .35, .3], schwarz: [.06, .055, .05] },
  bahn: {
    quer: [blick(0, 0, 29, 84, 0, 0, 84, .5, .5), blick(.5, 4, 26.5, 66, 0, 0, 80, .5, .48), blick(1, 7, 24, 50, 0, 0, 74, .5, .46)],
    hoch: [blick(0, -2, 30, 82, 0, 0, 46, .5, .51), blick(.5, 2, 27.5, 70, 0, 0, 45, .5, .49), blick(1, 5, 26, 58, 0, 0, 44, .5, .46)],
    flach: [blick(0, 0, 29, 84, 0, 0, 92, .5, .5), blick(.5, 4, 26.5, 66, 0, 0, 86, .5, .48), blick(1, 7, 24, 50, 0, 0, 80, .5, .46)]
  }
};

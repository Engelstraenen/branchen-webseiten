/* Kamerafahrt: p zählt Bildschirmhöhen ab Anfang der Halle. 0 = Panel 3, 3,2 bis 4,7 = Panel 4, bis 6 über die Beckenkante.
   Stand: x y z  Drehung Neigung (Grad)  Blickwinkel waagerecht  Fluchtpunkt x y (Anteil des Bildes) */
export const WECHSEL = 2.62;
const weich = t => t * t * (3 - 2 * t);
export function lauf(K, p) { // monotone kubische Führung, damit Geschwindigkeit nicht springt
  let i = 0; while (i < K.length - 2 && p > K[i + 1][0]) i++; const a = K[Math.max(0, i - 1)], b = K[i], c = K[i + 1], d = K[Math.min(K.length - 1, i + 2)], h = c[0] - b[0], t = Math.min(1, Math.max(0, (p - b[0]) / h)), t2 = t * t, t3 = t2 * t;
  return b.slice(1).map((y1, k) => { k++; const y2 = c[k], s = (y2 - y1) / h, s0 = b === a ? s : (y1 - a[k]) / (b[0] - a[0]), s1 = d === c ? s : (d[k] - y2) / (d[0] - c[0]); const m = (u, v) => u * v <= 0 ? 0 : 2 * u * v / (u + v); const m1 = b === a ? s : m(s0, s), m2 = d === c ? s : m(s, s1); return (2 * t3 - 3 * t2 + 1) * y1 + (t3 - 2 * t2 + t) * h * m1 + (-2 * t3 + 3 * t2) * y2 + (t3 - t2) * h * m2; });
}
/* Drei Bildformate: quer, hochkant, flach (Handy quer) */
export function bahnen(seite, hoehe) {
  const hoch = seite < .8, flach = hoehe < 520 && !hoch;
  const halle = hoch ? [[-1.05, 0, .62, 8.6, 0, 0, 50, .5, .50], [-.45, 0, 1.15, 5.8, 0, 0, 47, .5, .46], [0, .05, 2.0, 3.7, 0, 0, 44, .5, .43], [.5, .05, 1.94, 2.4, 0, 0, 44, .5, .43], [1.25, 0, 1.12, -4.4, 0, 0, 48, .5, .43], [2.05, 0, .62, -13.6, 0, 0, 52, .5, .44], [WECHSEL, 0, .46, -19.02, 0, 0, 56, .5, .42]]
    : [[-1.05, 0, .60, 5.4, 0, 0, 72, .5, .47], [-.45, 0, 1.12, 2.2, 0, 0, 68, .515, .44], [0, .0, 1.92, 0, 0, 0, flach ? 70 : 66, .524, .43], [.5, .0, 1.86, -.9, 0, 0, flach ? 70 : 66, .524, .43], [1.25, 0, 1.08, -6.6, 0, 0, 68, .51, .43], [2.05, 0, .62, -14.6, 0, 0, 72, .5, .43], [WECHSEL, 0, .46, -19.02, 0, 0, 76, .5, .42]];
  const sx = hoch ? .64 : flach ? .50 : .52, sy = hoch ? .215 : .415, sf = hoch ? 64 : flach ? 88 : 83;
  const suite = [[WECHSEL, 1.72, .46, -6.2, -90, 0, hoch ? 56 : 76, .5, .42], [2.80, 1.40, .66, -4.6, -66, 0, 78, .5, .42], [3.0, .75, 1.12, -1.7, -26, 0, hoch ? 70 : 81, .5, hoch ? .30 : .418], [3.22, hoch ? .1 : .05, hoch ? 1.62 : 1.5, hoch ? -1.15 : -.32, 0, 0, sf, sx, sy], [4.7, hoch ? .1 : .05, hoch ? 1.58 : 1.47, hoch ? -1.5 : -.75, 0, 0, sf, sx, sy], [5.1, .75, 1.25, -2.4, -22, -7, sf, .5, hoch ? .32 : .43], [5.5, 1.75, 1.02, -4.4, -58, -30, 80, .5, .45], [6.05, 2.55, .95, -5.6, -84, -58, 80, .5, .5]];
  return { halle, suite, steigen: [6.4, .75, -4.5, -38, 0, hoch ? 56 : 78, .5, .42], suitenstand: suite[3].slice(1) };
}
export function stand(b, p) { const h = p < WECHSEL; return { raum: h ? 'halle' : 'suite', k: lauf(h ? b.halle : b.suite, p) }; }
export const mische = (a, b, t) => a.map((x, i) => x + (b[i] - x) * t);
export { weich };

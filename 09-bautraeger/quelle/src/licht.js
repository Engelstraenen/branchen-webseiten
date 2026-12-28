// Studiolicht als drei Kanaele: R = weisse Lichtflaechen, G = farbige Wand, B = farbiger Boden.
// Dieselbe Beschreibung nutzt der Strahlenrechner (tools/) und die Umgebungskarte im Browser.
const { sin, cos, hypot, PI } = Math
const nz = v => { const l = hypot(...v); return v.map(a => a / l) }, kr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], pu = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
export const weich = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t) }
// Richtung, halbe Breite/Hoehe (Tangens), Staerke, Randweichheit, Drehung, Verlauf (heller zur Seite)
const flaeche = (m, b, h, k, r, dreh = 0, verlauf = 0) => { const c = nz(m); let x = nz(kr([0, 1, 1e-3], c)), y = kr(c, x); const co = cos(dreh), si = sin(dreh), x2 = x.map((v, i) => v * co + y[i] * si), y2 = x.map((v, i) => -v * si + y[i] * co); return { c, x: x2, y: y2, b, h, k, r, verlauf } }
export const LAMPEN = [
  flaeche([-.74, .80, .36], .50, .52, 7.6, .035, .34, .40),   // Hauptflaeche links, Kante laeuft schraeg ueber die Bleche
  flaeche([-.30, .72, .72], .34, .24, 4.6, .06, .05, .2),     // kleinere Flaeche oben vorn
  flaeche([.985, .12, .02], .085, 1.1, 11, .02, 0),           // schmale Kante rechts
  flaeche([-.90, -.02, -.46], .06, .95, 8, .02, .05),         // schmale Kante links hinten
  flaeche([.12, 1, -.28], .60, .30, 4.4, .07, 0),             // Decke
  flaeche([.60, .26, .82], .07, .55, 2.6, .03, -.10)          // schmaler Streifen rechts vorn
]
export function licht(d, aus) {
  let r = .03 + .16 * weich(-.1, .9, d[2]) * weich(.75, -.2, d[1])
  for (const l of LAMPEN) { const q = pu(d, l.c); if (q <= .02) continue; const x = pu(d, l.x) / q / l.b, y = pu(d, l.y) / q / l.h, ex = l.r / l.b, ey = l.r / l.h; const m = weich(1 + ex, 1 - ex, Math.abs(x)) * weich(1 + ey, 1 - ey, Math.abs(y)); if (m) r += m * l.k * (1 + l.verlauf * y) * (1 - .22 * (x * x + y * y) * .5) }
  const hinten = weich(.55, -.35, d[2]), unten = weich(.05, -.75, d[1])
  aus[0] = r; aus[1] = (.05 + .95 * hinten) * (1 - .55 * unten); aus[2] = unten * .45 * weich(1.1, -.6, d[2]) + .01; return aus
}
/** Rechteckkarte (breit x hoch), Kanaele r,g,b(,1) */
export function karte(w, h, n = 3) {
  const a = new Float32Array(w * h * n), t = [0, 0, 0], d = [0, 0, 0]
  for (let j = 0; j < h; j++) { const th = (j + .5) / h * PI, st = sin(th); d[1] = -cos(th); for (let i = 0; i < w; i++) { const ph = ((i + .5) / w - .5) * 2 * PI; d[0] = st * cos(ph); d[2] = st * sin(ph); licht(d, t); const o = (j * w + i) * n; a[o] = t[0]; a[o + 1] = t[1]; a[o + 2] = t[2]; if (n > 3) a[o + 3] = 1 } }
  return a
}

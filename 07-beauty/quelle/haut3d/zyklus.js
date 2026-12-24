/* Haarzyklus als reine Funktion der Zeit.
   Seago & Ebling 1985 (Oberschenkel, Frauen): 22 Tage Wachstum, 84 Tage ganzer Zyklus.
   Jedes Haar: [Tag im Zyklus bei Sitzung 1, Zykluslänge in Tagen]. Getroffen wird, wer an einem Termin gerade wächst. */
export const ABSTAND = 56, SITZUNGEN = 8, WACHSTUM = 22 / 84;
const LAENGE_WACHS = 1.42, LAENGE_RUHE = 0.6;
const quer = [[46.4, 78], [33.2, 90], [10.3, 86], [25.6, 73], [49.8, 83], [58.2, 76], [3.5, 87], [59.6, 89], [26.1, 91], [53.5, 83], [41.6, 79], [47.8, 82], [63.9, 88], [64.8, 75], [45.8, 70], [72.3, 95], [41.9, 81], [3.4, 92], [1.9, 82], [31.5, 70], [65.4, 78], [19.7, 91], [9.2, 87], [33.9, 83]];
const hoch = [[62.1, 75], [9.6, 80], [29, 83], [50.4, 84], [31.2, 78], [52, 85], [9, 76], [15.3, 83], [48.9, 82], [42.2, 87], [39.6, 74], [31.8, 88], [63.7, 88], [5.7, 73]];
const reihen = {
  quer: { b: 4.6, t: 1.7, h: 2.02, kopf: 0.86, held: 2, x: [[-1.86, -1.12, -0.38, 0.36, 1.1, 1.84], [-1.95, -1.28, -0.66, 0, 0.7, 1.32, 1.98], [-1.72, -1, -0.3, 0.42, 1.06, 1.76], [-1.9, -0.95, 0.05, 0.98, 1.9]], z: [0, -0.5, -0.95, -1.38], daten: quer },
  hoch: { b: 2.72, t: 1.5, h: 2.02, kopf: 0.54, held: 1, x: [[-0.98, -0.33, 0.33, 0.98], [-1.12, -0.6, 0.02, 0.62, 1.14], [-0.9, -0.28, 0.34, 0.95], [0.08]], z: [0, -0.42, -0.84, -1.22], daten: hoch },
};
const klemme = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), weich = (a, b, x) => { x = klemme((x - a) / (b - a)); return x * x * (3 - 2 * x); }, mix = (a, b, t) => a + (b - a) * t;
const streu = (i) => { const s = Math.sin(i * 91.7 + 3.1) * 43758.5; return s - Math.floor(s); };

export function haare(form) {
  const r = reihen[form], liste = []; let n = 0;
  r.x.forEach((xs, k) => xs.forEach((x) => {
    const [tag, zyklus] = r.daten[n]; let treffer = null;
    for (let s = 0; s < SITZUNGEN && treffer === null; s++) if ((tag + ABSTAND * s) % zyklus < WACHSTUM * zyklus) treffer = s;
    liste.push({ x, z: r.z[k], reihe: k, tag, zyklus, treffer, neigung: 0.13 + 0.07 * (streu(n) - 0.5), bogen: 0.035 * (streu(n + 40) - 0.3), tief: LAENGE_WACHS * (0.96 + 0.08 * streu(n + 80)), ruhe: LAENGE_RUHE * (0.92 + 0.16 * streu(n + 120)) }); n++;
  }));
  const uebrig = [liste.length]; for (let s = 0; s < SITZUNGEN; s++) uebrig.push(uebrig[s] - liste.filter((h) => h.treffer === s).length);
  return { ...r, liste, uebrig };
}
/* tage: Tage seit Sitzung 1 · puls: {nr, p} mit p 0..1 während des Lichtimpulses */
export function lage(h, tage, puls, o) {
  const tot = h.treffer === null ? -1 : tage - h.treffer * ABSTAND, wach = tot > 0 ? h.treffer * ABSTAND : tage;
  const p = ((h.tag + wach) % h.zyklus) / h.zyklus;
  let L = h.ruhe, zwiebel = 0, strang = 0;
  if (p < WACHSTUM) { L = h.tief; zwiebel = 1; }
  else if (p < 0.42) { const q = (p - WACHSTUM) / (0.42 - WACHSTUM); L = mix(h.tief, h.ruhe, weich(0, 1, q)); zwiebel = 1 - weich(0, 0.4, q); strang = weich(0.05, 0.3, q) * (1 - weich(0.75, 1, q)); }
  else if (p > 0.9) { const q = (p - 0.9) / 0.1; L = mix(h.ruhe, h.tief, weich(0, 1, q)); zwiebel = weich(0.15, 0.8, q); }
  Object.assign(o, { L, zwiebel, strang, heb: 0, dicke: 1, kanal: 1, hitzeBis: 0, hitze: 0, matt: 0 });
  const dran = puls && puls.nr >= 0 && (h.treffer === null || h.treffer >= puls.nr);
  if (dran) {
    const an = weich(0, 0.18, puls.p) * (1 - weich(0.86, 1, puls.p)), ziel = h.treffer === puls.nr;
    o.hitzeBis = ziel ? mix(0, L + 0.25, weich(0.12, 0.75, puls.p)) : mix(0, Math.min(0.34, L * 0.55), weich(0.1, 0.4, puls.p)); o.hitze = ziel ? an : an * 0.5;
    if (ziel) o.matt = weich(0.6, 1, puls.p);
  }
  if (tot > 0) { o.matt = 1; o.heb = 0.5 * weich(1, 17, tot); o.dicke = 1 - weich(5, 18, tot); o.kanal = 1 - weich(10, 34, tot); }
  return o;
}

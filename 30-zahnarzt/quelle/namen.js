// Beschriftung am Modell: Punkt im Zahn, feine Linie, Wort daneben. Hängt nur am Reisestand, wie alles andere.
// von, bis: Reisestand. punkt: Stelle am Modell. quer/hoch: Platz des Worts (Raumpunkt) im Quer- und Hochformat, seite: -1 links, 1 rechts.
import { imRaum } from './ablauf.js';
const Z = imRaum; // Punkte am Zahn in Modellmaßen, am Implantat im Raum
const LISTE = [
  { wort: 'Schmelz', von: 1.78, bis: 2.44, punkt: Z(-.465, 1.27, .24), quer: Z(-.70, 1.40, .24), hoch: Z(-.50, 1.60, .24), seite: -1 },
  { wort: 'Dentin', von: 1.88, bis: 2.20, punkt: Z(.345, 1.02, .24), quer: Z(.70, .92, .24), hoch: Z(.50, .52, .24), seite: 1 },
  { wort: 'Dentin', von: 2.20, bis: 2.44, punkt: Z(.345, 1.02, .24), quer: Z(.70, .92, .24), seite: 1 },
  { wort: 'Pulpa', von: 1.90, bis: 2.50, punkt: Z(-.16, .87, .24), quer: Z(-.70, .84, .24), hoch: Z(-.50, .30, .24), seite: -1 },
  { wort: 'Füllung', von: 2.10, bis: 2.46, punkt: Z(.045, 1.42, .24), quer: Z(.70, 1.44, .24), hoch: Z(.0, 1.79, .24), seite: 1, mittig: true },
  { wort: 'Wurzelkanal', von: 2.18, bis: 2.86, punkt: Z(-.31, .20, .24), quer: Z(-.70, .10, .24), hoch: Z(-.50, .12, .24), seite: -1 },
  { wort: 'Guttapercha', von: 2.80, bis: 3.42, punkt: Z(.31, .15, .24), quer: Z(.70, .10, .24), hoch: Z(.50, -.08, .24), seite: 1 },
  { wort: 'Aufbau', von: 3.04, bis: 3.44, punkt: Z(.03, 1.10, .24), quer: Z(.70, 1.04, .24), hoch: Z(.0, 1.79, .24), seite: 1, mittig: true },
  { wort: 'Aufbau', von: 3.82, bis: 9, punkt: [-.70, 1.12, -.82], quer: [-1.02, 1.36, -.975], hoch: [-.98, 1.50, -.975], seite: -1, seiteHoch: 1 },
  { wort: 'Gewinde', von: 3.90, bis: 9, punkt: [-.77, .46, -.86], quer: [-1.02, .60, -.975], hoch: [-.98, -.10, -.975], seite: -1, seiteHoch: 1 },
];
const klemm = (x) => Math.min(1, Math.max(0, x)), ease = (t) => 1 - (1 - t) ** 3;
export function namen(leinwand) {
  const huelle = document.createElement('div'); huelle.className = 'namen'; huelle.setAttribute('aria-hidden', 'true');
  huelle.innerHTML = `<svg>${LISTE.map(() => '<path/><circle r="3"/>').join('')}</svg>${LISTE.map((n) => `<span>${n.wort}</span>`).join('')}`; leinwand.after(huelle);
  const pfade = [...huelle.querySelectorAll('path')], punkte = [...huelle.querySelectorAll('circle')], worte = [...huelle.querySelectorAll('span')]; let masse = null, karte = 0, unten = 1e4;
  return {
    messe(b, h) { const r = document.querySelector('.station'); masse = worte.map((w) => [w.offsetWidth, w.offsetHeight]); karte = b > h || b > 820 ? r.offsetLeft : b; unten = b > h || b > 820 ? h : Math.min(...[...document.querySelectorAll('.station')].map((e) => e.offsetTop)); },
    male(u, b, h, ort) {
      if (!masse) return; const hoch = b <= 820 && h >= b; let da = LISTE.map((n, i) => ({ n, i, d: Math.min(u - n.von, n.bis - u) })).filter(({ n, d }) => d > 0 && (!hoch || n.hoch));
      if (hoch) da = da.sort((x, y) => y.n.von - x.n.von).filter((x, k) => k < 2); // Handy: höchstens zwei, die jüngsten
      const an = new Map(da.map((x) => [x.i, x]));
      LISTE.forEach((n, i) => {
        const x = an.get(i), w = worte[i]; if (!x) { w.style.opacity = pfade[i].style.opacity = punkte[i].style.opacity = 0; return; }
        const spaeter = hoch ? Math.min(...LISTE.filter((m) => m.hoch && m.von > n.von).sort((a, c) => a.von - c.von).slice(1, 2).map((m) => m.von - u), 9) : 9; // das dritte Wort löst das erste ab
        const t = klemm(Math.min((u - n.von) / .10, (n.bis - u) / .06, spaeter / .04)), z = ease(t), [ax, ay] = ort(...n.punkt), s = hoch ? n.seiteHoch || n.seite : n.seite, [zx, zy] = ort(...(hoch ? n.hoch : n.quer)), [bw, bh] = masse[i], rand = 14, wy = Math.max(bh / 2 + 10, Math.min(zy, unten - bh / 2 - 8));
        let sl = s, lx = s < 0 ? Math.min(zx, b) - bw : zx; if (hoch && n.mittig) { lx = zx - bw / 2; sl = 0; } if (hoch && n.seiteHoch === 1 && n.von > 3.5) { lx = Math.max(rand, zx); sl = 0; }
        if (s > 0 && !hoch && lx + bw > karte - 12) { lx = karte - 12 - bw; if (lx < zx - 26) { w.style.opacity = pfade[i].style.opacity = punkte[i].style.opacity = 0; return; } }
        lx = Math.max(rand, Math.min(b - rand - bw, lx)); const ex = sl < 0 ? lx + bw + 7 : sl > 0 ? lx - 7 : lx + bw / 2, ey = sl ? wy : wy + (ay > wy ? 12 : -12), px = ax + (ex - ax) * z, py = ay + (ey - ay) * z;
        w.style.opacity = klemm((t - .45) / .55); w.style.transform = `translate(${lx.toFixed(1)}px,${wy.toFixed(1)}px) translateY(-50%)`;
        pfade[i].style.opacity = punkte[i].style.opacity = klemm(t * 3); pfade[i].setAttribute('d', `M${ax.toFixed(1)} ${ay.toFixed(1)}L${px.toFixed(1)} ${py.toFixed(1)}`); punkte[i].setAttribute('cx', ax.toFixed(1)); punkte[i].setAttribute('cy', ay.toFixed(1));
      });
    },
    weg() { huelle.remove(); },
  };
}

/* Club live: die 3D-Ansicht füllt die Fläche. Zahlen, Verlauf, Ansichten und Quellenhinweis bringt sie selbst mit. */
import { $ } from '../kern.js';

const ADRESSE = '../club3d/index.html';
const kiste = (x, y, b, t, h) => { const p = (a, c, z) => `${((x + a - y - c) * .87).toFixed(1)} ${((x + a + y + c) * .5 - z).toFixed(1)}`; return `<path d="M${p(0, 0, h)}L${p(b, 0, h)}L${p(b, t, h)}L${p(0, t, h)}ZL${p(0, t, h)}L${p(0, t, 0)}L${p(b, t, 0)}L${p(b, 0, 0)}L${p(b, 0, h)}M${p(b, t, h)}L${p(b, t, 0)}"/>`; };
const HAUS = `<svg viewBox="-190 -60 380 270" aria-hidden="true">${kiste(0, 0, 190, 120, 34)}${kiste(20, 18, 70, 60, 58)}${kiste(108, 24, 60, 72, 50)}${kiste(20, 150, 34, 12, 12)}${kiste(66, 150, 34, 12, 12)}${kiste(112, 150, 34, 12, 12)}</svg>`;

export function club(el) {
  el.innerHTML = `<div class="club"><div class="club__ersatz">${HAUS}<p>Der Club baut sich auf</p></div><p class="club__probe">Beispieldaten</p></div>`;
  const rahmen = el.firstElementChild;
  let weg = false;
  const fehlt = () => { if (!weg) $('.club__ersatz p', rahmen).textContent = 'Die 3D-Ansicht ist gerade nicht erreichbar'; };
  fetch(ADRESSE, { method: 'HEAD', cache: 'no-store' }).then(r => {
    if (weg) return;
    if (!r.ok) return fehlt();
    const f = document.createElement('iframe');
    f.src = ADRESSE; f.title = 'Club live, 3D-Ansicht';
    f.addEventListener('load', () => rahmen.classList.add('ist-da'));
    rahmen.append(f);
  }).catch(fehlt);
  return { weg() { weg = true; } };
}

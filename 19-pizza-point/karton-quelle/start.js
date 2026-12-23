// Kapitel „Der Karton“: Scrollstand lesen, Texte schalten, 3D erst kurz vor dem Kapitel starten.
import { buehne, ANSICHTEN } from './szene.js';

const sektion = document.getElementById('karton');
if (sektion) {
  const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const handy = matchMedia('(max-width: 767px), (pointer: coarse)').matches;
  const leinwand = sektion.querySelector('.kt-cv');
  const stufen = [...sektion.querySelectorAll('[data-ab]')];
  const ansicht = sektion.querySelector('.kt-ansicht span'), zaehler = sektion.querySelector('.kt-ansicht i');
  sektion.classList.add('kt-js');
  if (ruhig) sektion.classList.add('kt-ruhig');

  let ziel = 0, P = 0, sichtbar = false, aus = false, b = null, vorher = 0, letzte = -1;
  const lies = () => {
    const r = sektion.getBoundingClientRect(), weg = sektion.offsetHeight - innerHeight;
    ziel = weg > 0 ? Math.min(1, Math.max(0, -r.top / weg)) : 1;
    const jetzt = r.top < innerHeight + 60 && r.bottom > -60;    // Bühne im Bild: nur dann zeichnen
    if (jetzt !== sichtbar) { sichtbar = jetzt; letzte = -1; }
  };
  function schalten(p) {
    for (const el of stufen) {
      const an = ruhig || p >= +el.dataset.ab;
      if (el.classList.contains('an') !== an) { el.classList.toggle('an', an); el.inert = !an; }
    }
    let k = 0; while (k < ANSICHTEN.length - 1 && p >= ANSICHTEN[k + 1][0]) k++;
    if (ruhig) k = ANSICHTEN.length - 1;
    if (ansicht && ansicht.textContent !== ANSICHTEN[k][1]) { ansicht.textContent = ANSICHTEN[k][1]; zaehler.textContent = `${k + 1}/${ANSICHTEN.length}`; }
  }
  addEventListener('scroll', lies, { passive: true });
  addEventListener('resize', lies);
  lies(); P = ziel; schalten(P);

  function bild(jetzt) {
    requestAnimationFrame(bild);
    const dt = Math.min(0.1, (jetzt - vorher) / 1000); vorher = jetzt;
    if (aus || !sichtbar || document.hidden) return;
    P += (ziel - P) * (1 - Math.exp(-dt * 8)); if (Math.abs(ziel - P) < 0.0003) P = ziel;
    schalten(P);
    const dampf = !ruhig && P > b.offenAb;
    if (P === letzte && !dampf) return;          // nichts bewegt sich: nicht neu zeichnen
    letzte = P; b.zeichne(P, jetzt / 1000);
    if (!sektion.classList.contains('kt-3d')) sektion.classList.add('kt-3d');
  }

  // Ohne 3D: Standbild mit offenem Karton, alle Texte gleich sichtbar
  function standbild() {
    aus = true; sektion.classList.remove('kt-3d'); sektion.classList.add('kt-ohne-3d');
    for (const el of stufen) { el.classList.add('an'); el.inert = false; }
  }
  async function starten() {
    try {
      const probe = document.createElement('canvas');            // ohne WebGL gleich Standbild, ohne Fehlermeldungen
      if (!(probe.getContext('webgl2') || probe.getContext('webgl'))) throw new Error('kein WebGL');
      b = await buehne(leinwand, { ruhig, handy });
    } catch (fehler) { standbild(); return; }
    new ResizeObserver(() => { b.groesse(); letzte = -1; }).observe(leinwand);
    leinwand.addEventListener('webglcontextlost', (e) => { e.preventDefault(); standbild(); });
    // Prüfhilfe: Standbild in einem bestimmten Scrollstand (für karton-still.webp)
    window.ppKarton = { bild: (p, typ = 'image/webp') => { b.zeichne(p, 3); return leinwand.toDataURL(typ, 0.9); } };
    requestAnimationFrame(bild);
  }
  // 3D erst laden, wenn das Kapitel näher als ein Bildschirm ist
  const vor = new IntersectionObserver(([e]) => { if (e.isIntersecting) { vor.disconnect(); starten(); } }, { rootMargin: '120% 0px' });
  vor.observe(sektion);
}

/* Geräte-Kapitel in 3D: richtet die gepinnte Bühne ein und holt Szene + Modelle erst kurz vor dem Kapitel.
   Ohne WebGL 2 oder bei einem Ladefehler bleiben die Zeichnungen aus site.js stehen. Quellen: quelle/geraete3d */
(() => {
  'use strict';
  const VERSION = 1, kapitel = document.getElementById('geraete');
  if (!kapitel || !window.WebGL2RenderingContext || !window.DecompressionStream || !window.IntersectionObserver) return;
  const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches, art = ruhig ? 'mit-g3-ruhig' : 'mit-g3', wurzel = document.documentElement;
  const buehne = kapitel.querySelector('.in'), sicht = kapitel.querySelector('#gearView'), link = kapitel.querySelector('.in > p:last-child');
  const bild = document.createElement('canvas'), marken = document.createElement('div'), schluss = document.createElement('p'), lade = document.createElement('i'), rahmen = document.createElement('div');
  bild.className = 'g3__bild'; marken.className = 'g3__marken'; schluss.className = 'g3__schluss'; lade.className = 'g3__lade'; rahmen.className = 'g3__rahmen';
  for (const e of [bild, marken, lade]) e.setAttribute('aria-hidden', 'true');
  schluss.textContent = 'Bei uns stehen sechs davon.';

  // Die Bühne steht schon vor dem Laden, damit sich beim Eintreffen nichts verschiebt
  wurzel.classList.add(art);
  rahmen.append(bild, marken, lade);
  if (ruhig) sicht.prepend(rahmen); else { buehne.prepend(rahmen); buehne.append(schluss); sicht.append(link); sicht.setAttribute('aria-live', 'off'); }

  // Bis die Szene da ist, öffnet der Lader die Bühne selbst
  const oeffnen = () => HALTUNG.lamellen(buehne, -kapitel.getBoundingClientRect().top / (innerHeight * .92), 'auf');
  if (!ruhig) { addEventListener('scroll', oeffnen, { passive: true }); oeffnen(); }

  function zurueck(fehler) {
    removeEventListener('scroll', oeffnen);
    const unten = kapitel.getBoundingClientRect().bottom;
    wurzel.classList.remove(art); rahmen.remove(); schluss.remove(); buehne.append(link); sicht.setAttribute('aria-live', 'polite'); buehne.removeAttribute('style');
    kapitel.querySelectorAll('.block__head, .gear').forEach(e => { e.removeAttribute('style'); e.inert = false; });
    if (unten < 0) scrollBy({ top: kapitel.getBoundingClientRect().bottom - unten, behavior: 'instant' });
    console.info('Geräte-Kapitel: Zeichnungen statt 3D.', fehler && fehler.message || '');
  }
  const io = new IntersectionObserver(e => {
    if (!e.some(x => x.isIntersecting)) return;
    io.disconnect();
    // Gleiche Einstellungen wie im WebGLRenderer: er übernimmt diesen Kontext
    if (!bild.getContext('webgl2', { alpha: false, antialias: true, stencil: false, powerPreference: 'high-performance' })) { zurueck(); return; }
    import(`./geraete3d.js?v=${VERSION}`).then(m => m.start(kapitel, { pfad: 'assets/3d', version: VERSION, ruhig })).then(() => removeEventListener('scroll', oeffnen)).catch(zurueck);
  }, { rootMargin: '300% 0px 300% 0px' });
  io.observe(kapitel);
})();

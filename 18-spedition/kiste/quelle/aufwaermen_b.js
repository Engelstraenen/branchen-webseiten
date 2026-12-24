// Zeichnet ein übersetztes Kapitel einmal stückweise in winzige Zwischenbilder: lädt Geometrie und Bilder hoch und lässt die Grafikkarte
// ihre Zeichenzustände anlegen, damit das erste sichtbare Bild nicht hängt. Je Schritt nur ein neuer Stoff, dazwischen darf die Seite weiterlaufen.
import { DepthTexture, HalfFloatType, Mesh, PlaneGeometry, Scene, WebGLRenderTarget } from 'three';

// Was eigene Zeichenzustände braucht: Programm, Mischung, Seite und Aufbau der Eckendaten (Farbbild und Schatten getrennt)
const ecken = (o) => `${o.isInstancedMesh ? (o.instanceColor ? 2 : 1) : 0}|${Object.keys(o.geometry.attributes)}|${o.geometry.index?.array.BYTES_PER_ELEMENT || 0}`;
const bauform = (o) => { const m = o.material; return `${m.isMeshStandardMaterial ? m.customProgramCacheKey() : m.uuid}|${m.transparent}|${m.blending}|${m.side}|${m.depthWrite}|${m.alphaTest}|${ecken(o)}`; };
const schattenform = (o) => `${o.material.alphaTest ? o.material.uuid : ''}|${o.material.side}|${o.material.shadowSide}|${ecken(o)}`;

// Auf sparsamen Geräten hat das Spiegelbild dieselbe Bauart wie das Hauptbild, sonst braucht es eigene Zeichenzustände
export async function aufwaermen(B, { gruppe, raeume = [], spiegelt = false }, pause, gilt) {
  const { gl, szene, kamera } = B, bild = new WebGLRenderTarget(4, 4, { type: HalfFloatType, samples: 4, depthTexture: new DepthTexture(4, 4) }), spiegel = spiegelt && !B.sparsam && new WebGLRenderTarget(4, 4, { type: HalfFloatType }), paar = new WebGLRenderTarget(4, 4, { type: HalfFloatType, depthBuffer: false, count: 2 });
  const zeichnen = (was, ziel) => { gl.setRenderTarget(ziel); gl.render(was, kamera); gl.setRenderTarget(null); };
  const schatten = new Set();
  function zeige(netze) { // nur diese Netze, alles andere für den Augenblick aus
    const alt = [], merke = (o, k, w) => { if (o[k] !== w) { alt.push([o, k, o[k]]); o[k] = w; } };
    for (const o of szene.children) if (o !== gruppe && !o.isLight && !o.target) merke(o, 'visible', false);
    merke(gruppe, 'visible', true); gruppe.traverse((o) => { if (o.material) { merke(o, 'visible', netze.has(o)); merke(o, 'frustumCulled', false); } else merke(o, 'visible', true); });
    const wirft = [...netze].filter((o) => o.castShadow).map(schattenform).filter((f) => !schatten.has(f)); wirft.forEach((f) => schatten.add(f)); gl.shadowMap.needsUpdate = wirft.length > 0; zeichnen(szene, bild); if (spiegel) zeichnen(szene, spiegel);
    for (const [o, k, w] of alt.reverse()) o[k] = w;
    if (wirft.length) B.neuerSchatten(); // das laufende Kapitel malt seine Schatten im nächsten Bild neu
  }
  const formen = new Set(), rest = [], schritte = [];
  gruppe.traverse((o) => { if (!o.material) return; const f = bauform(o); if (formen.has(f)) rest.push(o); else { formen.add(f); schritte.push(new Set([o])); } });
  let stapel = new Set(), zahl = 0; for (const o of rest) { stapel.add(o); zahl += o.geometry.attributes.position.count; if (zahl > 60000) { schritte.push(stapel); stapel = new Set(); zahl = 0; } } if (stapel.size) schritte.push(stapel);
  for (const s of schritte) { await pause(); if (!gilt()) return; zeige(s); }
  for (const r of raeume) { await pause(); if (!gilt()) return; const s = new Scene(), q = new Mesh(new PlaneGeometry(2, 2), r.mat); q.frustumCulled = false; s.add(q); zeichnen(s, paar); q.geometry.dispose(); }
  bild.depthTexture.dispose(); bild.dispose(); paar.dispose(); if (spiegel) spiegel.dispose();
}

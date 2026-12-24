// Führt alle Kapitelpakete zusammen: richtet sie nacheinander im Hintergrund ein, zeigt je Scrollstand genau eines und setzt die Kiste.
import { basis } from './basis.js';
import { kiste } from './kiste.js';
import { aufwaermen } from './aufwaermen_b.js';
import * as land from './land.js';
import * as seeluft from './seeluft.js';

/* Ablauf: Kapitel des Startstands bauen → alle Programme fürs erste Bild auf einmal bestellen → nebenher übersetzen lassen → Kacheln malen → erstes Bild.
   Danach ein Kapitel nach dem anderen (nächstes zuerst): bauen, übersetzen, vorzeichnen, erst dann „bereit“.
   Scrollt jemand in ein Kapitel, das noch nicht bereit ist, bleibt das letzte Bild stehen und verschwindet im Nebel, bis es so weit ist.
   zeichne() ohne dt (Standbilder, Prüfwerkzeuge; nur wenn nie ein dt kam) wartet stattdessen sofort und vollständig. */
export function welt(leinwand, { ruhig = false, stand = 0, klein = Math.min(innerWidth, innerHeight) < 600 } = {}) {
  const B = basis(leinwand, { ruhig, klein }), kasten = B.vereinen(kiste(B)), wurzel = document.documentElement; B.szene.add(kasten);
  const pakete = [...land.pakete, ...seeluft.pakete].map((p) => ({ ...p, fertig: null, bereit: false })).sort((a, b) => a.von - b.von);
  const suche = (T) => pakete.find((p) => T < p.bis) || pakete[pakete.length - 1];
  function bauen(p) { if (p.fertig) return p.fertig; p.fertig = p.baue(B); B.vereinen(p.fertig.gruppe).visible = false; B.szene.add(p.fertig.gruppe); return p.fertig; }

  /* ---------- Einrichten im Hintergrund ---------- */
  let lauf = stand || 0, lage = 'wartet', runde = 0, wartend = null; // lage: wartet → laeuft → (verloren → wartet …) oder aus
  const pause = async () => { await B.gemalt(); await new Promise((gut) => requestAnimationFrame(() => setTimeout(gut, wartend || lage !== 'laeuft' ? 0 : 30))); };
  async function einrichten() {
    const r = ++runde, gilt = () => r === runde && lage !== 'aus', p = suche(lauf), f = bauen(p); lage = 'wartet';
    await B.uebersetzt(B.anfang([f.gruppe, kasten], f.raeume)); if (!gilt()) return;
    B.malen(); B.nachmalen();
    if (!B.sparsam) { await pause(); await aufwaermen(B, f, pause, gilt); if (!gilt()) return; male(p, lauf, 0, 1 / 60); await pause(); if (!gilt()) return; } // Chrome legt sonst alle Zeichenzustände im ersten Bild an und steht so lange
    p.bereit = true; gezeigt = p; lage = 'laeuft';
    for (let i = 0; i < 3; i++) await pause(); if (B.sparsam && gilt()) await B.uebersetzt(B.zutaten(f.raeume));
    for (;;) {
      if (!gilt()) return; const naechstes = wartend && !wartend.bereit ? wartend : pakete.filter((q) => !q.bereit).sort((a, b) => fern(a) - fern(b))[0]; if (!naechstes) return;
      const g = bauen(naechstes); await pause(); if (!gilt()) return;
      await B.uebersetzt([...B.auftragsStoffe(), ...B.bestellen(g.gruppe, g.raeume)]); if (!gilt()) return;
      B.nachmalen(); await aufwaermen(B, g, pause, gilt); if (!gilt()) return; naechstes.bereit = true;
    }
  }
  const fern = (p) => Math.max(p.von - lauf, lauf - p.bis, 0);

  /* ---------- Grafik verloren ---------- */
  let verluste = 0, uhr = 0;
  const aufgeben = () => { lage = 'aus'; runde++; clearTimeout(uhr); wurzel.classList.add('ohne-3d'); }; // die Seite zeigt dann ihr Standbild
  leinwand.addEventListener('webglcontextlost', () => { if (lage === 'aus') return; lage = 'verloren'; runde++; if (++verluste > 1) aufgeben(); else uhr = setTimeout(aufgeben, 4000); });
  leinwand.addEventListener('webglcontextrestored', () => { if (lage === 'aus') return; clearTimeout(uhr); for (const p of pakete) p.bereit = false; B.neu(); einrichten(); });

  /* ---------- Zeichnen ---------- */
  let langsam = 0.016, bilder = 0, gezeigt = null, nebel = 0, Tz = stand || 0, echt = false;
  // Kein Bild: die Seite soll ihr Startbild zeigen. Sie setzt data-fertig nach jedem Aufruf, darum hier gleich wieder weg, noch vor dem nächsten Bildaufbau
  const ohneBild = () => queueMicrotask(() => { delete leinwand.dataset.fertig; });
  einrichten();
  function male(p, T, z, dt) {
    const hoch = leinwand.clientWidth < leinwand.clientHeight; for (const q of pakete) if (q.fertig) q.fertig.gruppe.visible = q === p;
    const o = p.fertig.setze(T, z, hoch), k = o.kiste; kasten.visible = !!k && k.sichtbar !== false; if (kasten.visible) { kasten.position.set(...k.ort); if (Array.isArray(k.drehung)) kasten.rotation.set(...k.drehung, 'YXZ'); else kasten.rotation.set(0, k.drehung || 0, 0); kasten.scale.setScalar(k.mass ?? 1); }
    if (nebel > 0) o.schleier = Math.max(o.schleier || 0, nebel); B.zeichne(o, z, { dt }); bilder++; Tz = T;
  }
  return {
    B, info: B.gl.info, groesse: B.groesse, get dreiecke() { return B.dreiecke; }, get dichte() { return B.dichte; },
    // fertig: das erste Bild steht · bereit: so viele Kapitel sind eingerichtet · gezeigtesT: welcher Stand wirklich zu sehen ist
    get fertig() { return bilder > 0 && lage === 'laeuft'; }, get bereit() { return pakete.filter((p) => p.bereit).length; }, get gezeigtesT() { return Tz; },
    alles() { for (const p of pakete) bauen(p); },
    zeichne(T, z, dt = 0) {
      lauf = T; if (lage === 'aus' || lage === 'verloren') { ohneBild(); return; }
      const p = suche(T);
      if (dt) echt = true; else if (echt) dt = 1e-4; // zwei Bilder mit gleichem Zeitstempel kommen in Safari vor, das ist kein Standbild
      if (!dt) { if (lage !== 'laeuft') { runde++; bauen(p); B.sofort(); lage = 'laeuft'; } bauen(p); B.nachmalen(); nebel = 0; gezeigt = p; male(p, T, z, 0); return; }
      if (lage !== 'laeuft') { ohneBild(); return; }
      if (p.bereit) { if (p !== gezeigt && wartend) nebel = 1; wartend = null; gezeigt = p; nebel = Math.max(0, nebel - dt / 0.6); male(p, T, z, dt); }
      else { wartend = p; nebel = Math.min(1, nebel + dt / 0.35); male(gezeigt, Math.max(gezeigt.von, Math.min(gezeigt.bis - 0.001, T)), z, dt); }
      // Selbsttätig herunterregeln, wenn die Bilder zu lange brauchen (einzelne Hänger beim Bauen zählen nicht)
      if (bilder > 40 && dt < 0.1) { langsam = langsam * 0.95 + dt * 0.05; if (langsam > 0.0225 && B.dichte > (klein ? 1.1 : 1)) { B.dichte = Math.max(klein ? 1.1 : 1, B.dichte - 0.2); langsam = 0.016; } }
    },
  };
}

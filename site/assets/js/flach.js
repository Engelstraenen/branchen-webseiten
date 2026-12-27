/* Das Haus ohne WebGL: zwei Fotos, dieselbe Schnittstelle wie Haus3D (src/3d/SCHNITTSTELLE.md).
   RASTER = Lage der Fensterachsen im Foto in Anteilen, bei neuen Fotos nachmessen. */
window.HausFlach = (wurzel, { raeume, achsen }) => {
  const RASTER = { achse: [313, 480, 674, 871, 1052, 1241, 1436, 1654, 1844, 2034, 2245, 2442, 2630, 2816, 3018, 3207, 3376].map(x => x / 3584), halb: 37 / 3584, etage: { 1: [1107, 1240], 2: [932, 1066], 3: [765, 891], 4: [600, 719] } }, SCHNITT = { x: [[15, 479], [505, 990], [1010, 1495], [1520, 1990]].map(a => a.map(v => v / 2000)), y: [[118, 632], [660, 1112]].map(a => a.map(v => v / 1125)), nr: [['201', '203', '205', '208'], ['101', '103', '105', '108']] };
  const flach = wurzel.querySelector('.flach'), nachtB = wurzel.querySelector('.nachtbild'), nahB = wurzel.querySelector('.nahbild'), schnitt = wurzel.querySelector('.schnittbild'), c = wurzel.querySelector('.laeden'), g = c.getContext('2d');
  const R = Object.fromEntries(raeume.map(r => [r.nr, r])), hell = {}; raeume.forEach(r => hell[r.nr] = 0);
  let B, H, bild, k = { x: 0, y: 0, z: 1 }, an = new Set(), auf = 0, zuletzt = 0, letzteNacht = -1;
  /* Nahaufnahme f2: liegt deckungsgleich über Achse 7 bis 11 und macht das Haus beim Heranfahren schärfer */
  const NAH = { x: .356, y: .3486, b: .3107, h: .2964 }, NAH_ZIEL = '208';
  const mix = (a, b, t) => a + (b - a) * t, weich = t => t * t * (3 - 2 * t), AR = 16 / 9;
  const messen = () => { B = wurzel.clientWidth; H = wurzel.clientHeight; bild = B / H > AR ? { b: B, h: B / AR } : { b: H * AR, h: H }; bild.x = (B - bild.b) / 2; bild.y = (H - bild.h) / 2; c.width = 2560; c.height = 1440; letzteNacht = -1; };
  /* i-tes Fenster eines Zimmers samt Balkon; ohne i das Hauptfenster, das leuchtet und in das die Kamera fährt */
  const fenster = (r, i = Math.min(2, r.breite - 1)) => { const [o, u] = RASTER.etage[r.etage]; return { x: RASTER.achse[r.achse - 1 + i] - RASTER.halb, y: o / 2016, b: RASTER.halb * 2, h: (u - o) / 2016 }; };
  const zelle = r => { const a = fenster(r, 0), z = fenster(r, r.breite - 1); return { x: a.x, y: a.y, b: z.x + z.b - a.x, h: a.h }; };
  const raumZelle = nr => { let j = SCHNITT.nr.findIndex(z => z.includes(nr)), i = j < 0 ? 3 : SCHNITT.nr[j].indexOf(nr); if (j < 0) j = 0; const [l, r] = SCHNITT.x[i], [o, u] = SCHNITT.y[j]; return { x: l, y: o, b: r - l, h: u - o }; };
  const aufSchirm = q => ({ x: k.x + (bild.x + q.x * bild.b) * k.z, y: k.y + (bild.y + q.y * bild.h) * k.z, b: q.b * bild.b * k.z, h: q.h * bild.h * k.z });
  const ort = (nr, teil) => {   /* teil: 'mitte' = Glas des Hauptfensters, 'alle' = ganzes Zimmer; am Tag wird nur das Hauptfenster gerahmt */
    if (nr === 'bogen') return aufSchirm({ x: .499, y: .652, b: .029, h: .106 });
    if (auf > .5) return aufSchirm(raumZelle(nr));
    if (teil === 'mitte') return aufSchirm(fenster(R[nr])); const q = teil === 'alle' || letzteNacht > .5 ? zelle(R[nr]) : fenster(R[nr]); return aufSchirm({ x: q.x - .008, y: q.y - .014, b: q.b + .016, h: q.h + .024 });
  };
  const fahre = (q, zoom, px, py) => ({ z: zoom, x: px - (bild.x + (q.x + q.b / 2) * bild.b) * zoom, y: py - (bild.y + (q.y + q.h / 2) * bild.h) * zoom });
  const tagF = flach.querySelector(':scope>picture img'), nachtF = nachtB.querySelector('img');
  /* Lage des Querbilds in der geladenen Datei (das Handy bekommt denselben Ausschnitt in 9:16) */
  const ausschnitt = f => { const w = f.naturalWidth, h = f.naturalHeight; if (w > h) return { x: 0, y: 0, b: w, h }; const b = h * AR; return { x: w / 2 - b / 2, y: 0, b, h }; };
  messen();
  return {
    bereit: Promise.resolve(), messen, ort, halt() {}, weg() {}, licht(n) { an = new Set(n); },
    treffe(x, y) { return (auf > .5 ? SCHNITT.nr.flat() : raeume.map(r => r.nr)).find(nr => { const o = ort(nr, 'alle'); return x >= o.x && x <= o.x + o.b && y >= o.y && y <= o.y + o.h; }) || null; },
    setze({ s, nacht, auf: a = 0, tief = 0, ziel, zeit }) {
      auf = a; const hoch = B / H < .75, q = zelle(R[ziel]), mit = fenster(R[ziel]), scharf = ziel === NAH_ZIEL && a < .5;
      const nah = hoch ? fahre(mit, 1.9, B * .5, H * .36) : scharf ? fahre(NAH, Math.max(B / (NAH.b * bild.b), H / (NAH.h * bild.h)) * 1.01, B / 2, H / 2) : fahre(q, 2.6, B * .66, H * .42);
      const rand = (o, z) => { o.x = Math.min(-bild.x * z, Math.max(B - (bild.x + bild.b) * z, o.x)); o.y = Math.min(-bild.y * z, Math.max(H - (bild.y + bild.h) * z, o.y)); return o; };
      const ende = fahre(mit, Math.max(B / (mit.b * bild.b), H / (mit.h * bild.h)) * 1.02, B / 2, H / 2), ganz = { x: 0, y: 0, z: 1 };
      let v = ganz, n = rand(nah, nah.z), t = weich(Math.min(1, s));
      if (s > 1) { v = n; n = ende; t = weich(Math.min(1, s - 1)); }
      if (a > .5) { v = ganz; const o = raumZelle(ziel); if (hoch) v = rand(fahre(o, 1, B / 2, H * .4), 1); n = v; t = 0; }
      if (tief > 0) { v = a > .5 ? v : ganz; const b = { x: .499, y: .652, b: .029, h: .106 }; n = fahre(b, Math.max(B / (b.b * bild.b), H / (b.h * bild.h)) * 1.05, B / 2, H / 2); t = weich(tief); }
      const lz = Math.exp(mix(Math.log(v.z), Math.log(n.z), t)), anteil = n.z === v.z ? t : (lz - v.z) / (n.z - v.z); k = { z: lz, x: mix(v.x, n.x, anteil), y: mix(v.y, n.y, anteil) };
      const tr = `translate(${k.x}px,${k.y}px) scale(${k.z})`; flach.style.transform = tr; schnitt.style.transform = a > .5 && !tief ? tr : 'none';
      const sch = Math.max(0, a - tief * 3); schnitt.style.opacity = sch; schnitt.style.visibility = sch > .01 ? 'visible' : 'hidden'; nachtB.style.opacity = nacht; const na = scharf ? (1 - nacht) * Math.max(0, Math.min(1, (k.z - (hoch ? 1.2 : 2.3)) / (hoch ? .5 : .9))) : 0; nahB.style.opacity = na; nahB.style.visibility = na > .01 ? 'visible' : 'hidden';
      const dt = Math.min(60, zeit - zuletzt); zuletzt = zeit; let neu = Math.abs(nacht - letzteNacht) > .004;
      for (const r of raeume) { const z = an.has(r.nr) ? 1 : 0; if (hell[r.nr] !== z) { neu = true; const d = dt / (260 + r.achse * 26 + r.etage * 34); hell[r.nr] = z > hell[r.nr] ? Math.min(1, hell[r.nr] + d) : Math.max(0, hell[r.nr] - d); } }
      if (!neu) return; letzteNacht = nacht; g.clearRect(0, 0, c.width, c.height);
      /* Licht an = dasselbe Fenster aus dem Abendfoto, Licht aus = aus dem Tagfoto, nachts abgedunkelt */
      if (!tagF.naturalWidth || !nachtF.naturalWidth) { letzteNacht = -1; return; }
      for (const r of raeume) {
        const l = hell[r.nr], haupt = Math.min(2, r.breite - 1), alpha = l * (1 - nacht) + (1 - l) * nacht; if (alpha < .01) continue; const f = l * (1 - nacht) > (1 - l) * nacht ? nachtF : tagF;
        for (let i = 0; i < r.breite; i++) { if (nacht < .5 && i !== haupt) continue; const { x, y: v, b, h } = fenster(r, i), q = ausschnitt(f); g.globalAlpha = alpha; g.filter = f === tagF ? 'brightness(.26) saturate(.7) hue-rotate(150deg)' : 'none'; g.drawImage(f, (q.x + x * q.b), (q.y + v * q.h), b * q.b, h * q.h, x * c.width, v * c.height, b * c.width, h * c.height); }
      }
      g.globalAlpha = 1; g.filter = 'none';
    }
  };
};

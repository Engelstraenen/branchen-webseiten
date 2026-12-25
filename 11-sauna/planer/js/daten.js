/*
 * HOLMBERG Planer – alle einstellbaren Werte.
 * Preise sind Demo-Preise in Euro inkl. 19 % MwSt. und Lieferung.
 *
 * Neue Dateiversion ausliefern: in index.html und in js/*.js überall "?v=7" hochzählen.
 */

/* ---------- Farben (Sauna-Modell; die Seitenfarben stehen in css/planer.css) ---------- */

export const FARBEN = {
  papier: '#f1efeb',
  grund: '#dddbd6',
  tinte: '#1c1b1d',
  akzent: '#a8452e',
  metall: '#232224',
  innenholz: '#d8b88a',
  dach: '#3a3a3b',
  glut: '#ff9a4d',
};

/* ---------- Außenholz ----------
 * bild:   Foto für die Auswahlkarte, z. B. 'fotos/thermo-espe.webp' (Prompt W1–W3). null = gezeichnete Maserung.
 * textur: optional nahtloses Holzfoto für das 3D-Modell (Faser waagerecht, 8 Bretter übereinander). null = gezeichnet.
 */
export const HOELZER = {
  espe: {
    name: 'Thermo-Espe', aufpreis: 0,
    text: 'Bei gut 180 °C im Ofen behandelt. Dunkelbraun, astarm, verzieht sich kaum.',
    bild: null, textur: null,
    maserung: { grund: '#875b3d', dunkel: '#5f3a24', hell: '#a97650', streuung: 0.16, ringe: 9, risse: 0, aeste: 0.25 },
  },
  kelo: {
    name: 'Kelo', aufpreis: 890,
    text: 'Stehend getrocknete Polarkiefer. Silbergrau, mit Rissen und Ästen.',
    bild: null, textur: null,
    maserung: { grund: '#8b8279', dunkel: '#4d4640', hell: '#b3aaa0', streuung: 0.15, ringe: 12, risse: 9, aeste: 0.42 },
  },
  zeder: {
    name: 'Zeder', aufpreis: 1390,
    text: 'Rotzeder, honigfarben und harzfrei. Wird im Freien ohne Lasur silbrig.',
    bild: null, textur: null,
    maserung: { grund: '#c48a4c', dunkel: '#94592b', hell: '#dcab6c', streuung: 0.2, ringe: 14, risse: 0, aeste: 0.12 },
  },
};

/* ---------- Öfen ----------
 * bild: Produktfoto (Prompt O1–O3). null = Bild aus dem 3D-Modell.
 */
export const OEFEN = {
  elektro: {
    name: 'Elektroofen', leistung: '9 kW', aufpreis: 0, bild: null,
    text: 'Braucht einen 400-Volt-Anschluss vom Elektriker.',
  },
  holz: {
    name: 'Holzofen', leistung: '16 kW', aufpreis: 890, bild: null,
    text: 'Mit Edelstahl-Schornstein durch das Dach.',
  },
  infrarot: {
    name: 'Infrarot', leistung: '3 kW', aufpreis: 590, bild: null,
    text: 'Sechs Strahler zu je 500 Watt, 230 Volt genügen.',
  },
};

/* ---------- Modelle ----------
 * groessen: b = Breite (Front), t = Tiefe, h = Höhe in Metern.
 * elektro:  Leistung des Elektroofens, wenn 9 kW für diese Größe nicht reichen.
 * oefen:    was dieses Modell aufnehmen kann, der erste Eintrag ist die Vorauswahl.
 * ofenAbweichung: Leistung/Aufpreis, wenn ein Ofen in diesem Modell anders ausfällt.
 */
export const MODELLE = {
  kubus: {
    name: 'KUBUS', art: 'innen', klima: 'finnisch, bis 90 °C',
    groessen: [{ id: '200x200', b: 2.0, t: 2.0, h: 2.1, preis: 8950 }],
    oefen: ['elektro', 'infrarot'],
  },
  panorama: {
    name: 'PANORAMA', art: 'innen', klima: 'finnisch, bis 90 °C',
    groessen: [{ id: '240x200', b: 2.4, t: 2.0, h: 2.1, preis: 12450, elektro: '15 kW' }],
    oefen: ['elektro', 'infrarot'],
  },
  bio: {
    name: 'BIO', art: 'innen', klima: 'mild, um 60 °C mit Verdampfer',
    groessen: [{ id: '220x180', b: 2.2, t: 1.8, h: 2.1, preis: 9850 }],
    oefen: ['elektro'],
  },
  eck: {
    name: 'ECK', art: 'innen', klima: 'finnisch, bis 90 °C',
    groessen: [{ id: '200x200', b: 2.0, t: 2.0, h: 2.1, preis: 10400 }],
    oefen: ['elektro', 'infrarot'],
  },
  infrarot: {
    name: 'INFRAROT', art: 'innen', klima: 'Strahlungswärme, um 45 °C',
    groessen: [{ id: '150x120', b: 1.5, t: 1.2, h: 2.0, preis: 6250 }],
    oefen: ['infrarot'],
    ofenAbweichung: { infrarot: { leistung: '1,95 kW', aufpreis: 0, text: 'Drei Strahler zu je 650 Watt, 230 Volt genügen.' } },
  },
  garten: {
    name: 'GARTEN', art: 'aussen', klima: 'finnisch, bis 90 °C',
    groessen: [
      { id: '200x200', b: 2.0, t: 2.0, h: 2.4, preis: 13900 },
      { id: '300x250', b: 3.0, t: 2.5, h: 2.4, preis: 17500, elektro: '15 kW' },
    ],
    vorauswahl: '300x250',
    oefen: ['elektro', 'holz', 'infrarot'],
  },
};

/* ---------- Was nicht geht, und warum ---------- */

export const SPERREN = {
  innenImGarten: (m) => `Die ${m} ist für Innenräume gebaut, im Freien steht nur die GARTEN.`,
  gartenDrinnen: 'Die GARTEN ist eine Außensauna mit eigenem Dach und steht nur im Freien.',
  holzofen: {
    wohnung: 'Ein Holzofen braucht einen eigenen Schornstein und die Abnahme durch den Bezirksschornsteinfeger, in einer Wohnung geht das nicht.',
    haus: 'Unsere Innenkabinen haben keine Schornsteindurchführung, den Holzofen gibt es nur in der GARTEN.',
  },
  bioInfrarot: 'Die BIO lebt vom Verdampfer im Elektroofen, Infrarotstrahler erzeugen keinen Dampf.',
  kabineElektro: 'Die INFRAROT ist mit 2,8 m³ zu klein für einen Saunaofen, die Strahler sind fest eingebaut.',
};

/* ---------- Finanzierung (Rechenbeispiel) ---------- */

export const FINANZIERUNG = {
  effektiverJahreszins: 5.99, // Annahme, kein Angebot einer Bank
  monateMin: 12,
  monateMax: 84,
  monateSchritt: 6,
  monateStart: 36,
};

export const MWST = 19;

/* ---------- Orte ----------
 * Koordinaten in Metern auf dem Boden. x nach rechts, z zum Betrachter, Nullpunkt = Mitte der freien Fläche.
 *
 * flaeche.punkte   Ecken der freien Fläche im Uhrzeigersinn von hinten links (konvex).
 * flaeche.kanten   Name je Kante, beginnend mit der hinteren. vorraum = freie Meter hinter der Kante,
 *                  in die eine Tür aufschlagen darf (0 = Wand).
 * umfeld           Körper für das Arbeitsmodell ohne Foto und für den Grundriss.
 *
 * quer / hoch      Aufnahme im Quer- bzw. Hochformat:
 *   foto           Pfad, z. B. 'fotos/garten-quer.webp'. null = Arbeitsmodell ohne Foto.
 *   breite, hoehe  Pixelmaße des Fotos (nur das Verhältnis zählt).
 *   ton            'dunkel', wenn das Foto dunkel ist (Schrift wird hell), sonst 'hell'.
 *   fokus          Bildstelle [x, y] von 0 bis 1, die beim Beschneiden sichtbar bleibt.
 *   kamera.neigung    Grad unter der Waagerechten (90 = senkrecht von oben)
 *   kamera.drehung    Drehung der Bodenfläche gegen die Blickrichtung in Grad
 *   kamera.brennweite Kleinbild-Millimeter (lange Bildseite = 36 mm)
 *   kamera.massstab   Anteil der Fotobreite, den 1 m am Nullpunkt einnimmt
 *   kamera.mitte      Bildstelle [x, y] des Nullpunkts
 *   licht.richtung    woher das Licht kommt: 0 = hinten, 90 = rechts, 180 = vorn, 270 = links
 *   licht.hoehe       Sonnenhöhe in Grad
 *   licht.staerke, licht.himmel   Sonne und Umgebungslicht (1 = normal)
 *   licht.schatten    Deckkraft des Schlagschattens 0 bis 1
 *   licht.schattenfarbe
 *   flaeche, umfeld, start        optional: überschreibt den Ort für dieses Format
 *
 * Bequem einstellen: planer/?kalibrieren=1&ort=garten
 */

const r = (x0, z0, x1, z1) => [[x0, z0], [x1, z0], [x1, z1], [x0, z1]];

export const ORTE = {
  garten: {
    name: 'Garten', im: 'im Garten', untergrund: 'Rasen',
    wandabstand: 0.3,
    flaeche: {
      punkte: r(-3.6, -3, 3.6, 3),
      kanten: [
        { name: 'zur Hecke', vorraum: 0 },
        { name: 'zum Strauchbeet', vorraum: 0 },
        { name: 'zur Terrasse', vorraum: 2 },
        { name: 'zum Wasserbecken', vorraum: 0.4 },
      ],
    },
    umfeld: [
      { name: 'Hecke', punkte: r(-6.4, -4.4, 5.2, -3.3), hoehe: 1.5 },
      { name: 'Beet', punkte: r(4.0, -3.3, 5.2, 3), hoehe: 0.5 },
      { name: 'Terrasse', punkte: r(-3.6, 3.15, 5.2, 6.4), hoehe: 0.12 },
      { name: 'Becken', punkte: r(-6.4, -1.6, -4.1, 3), hoehe: 0.05, wasser: true },
    ],
    start: { x: 0.2, z: -0.5, drehung: 0 },
    quer: {
      foto: null, breite: 3840, hoehe: 2160, ton: 'dunkel', fokus: [0.6, 0.5],
      kamera: { neigung: 46, drehung: -36, brennweite: 50, massstab: 0.066, mitte: [0.66, 0.5] },
      licht: { richtung: 305, hoehe: 46, staerke: 1, himmel: 1, schatten: 0.5, schattenfarbe: '#0d140a' },
    },
    hoch: {
      foto: null, breite: 2160, hoehe: 3840, ton: 'dunkel', fokus: [0.5, 0.5],
      kamera: { neigung: 48, drehung: -36, brennweite: 50, massstab: 0.128, mitte: [0.5, 0.55] },
      licht: { richtung: 305, hoehe: 46, staerke: 1, himmel: 1, schatten: 0.5, schattenfarbe: '#0d140a' },
      flaeche: {
        punkte: r(-2.6, -2.7, 2.6, 2.7),
        kanten: [
          { name: 'zur Hecke', vorraum: 0 },
          { name: 'zum Strauchbeet', vorraum: 0 },
          { name: 'zur Terrasse', vorraum: 2 },
          { name: 'zum Wasserbecken', vorraum: 0.4 },
        ],
      },
      umfeld: [
        { name: 'Hecke', punkte: r(-5.4, -4.1, 4.2, -3.0), hoehe: 1.5 },
        { name: 'Beet', punkte: r(3.0, -3.0, 4.2, 2.7), hoehe: 0.5 },
        { name: 'Terrasse', punkte: r(-2.6, 2.85, 4.2, 6.2), hoehe: 0.12 },
        { name: 'Becken', punkte: r(-5.4, -1.5, -3.1, 2.7), hoehe: 0.05, wasser: true },
      ],
      start: { x: 0, z: -0.3, drehung: 0 },
    },
  },

  wohnung: {
    name: 'Wohnung', im: 'in der Wohnung', untergrund: 'Fliesen',
    wandabstand: 0.08,
    flaeche: {
      punkte: r(-1.25, -1.25, 1.25, 1.25),
      kanten: [
        { name: 'zur Rückwand', vorraum: 0 },
        { name: 'zum Waschtisch', vorraum: 0.6 },
        { name: 'zum Durchgang', vorraum: 1 },
        { name: 'zur Dusche', vorraum: 0.8 },
      ],
    },
    umfeld: [
      { name: 'Wand', punkte: r(-2.75, -1.45, 2.65, -1.27), hoehe: 1.1 },
      { name: 'Wand', punkte: r(-2.75, -1.27, -2.6, 2.4), hoehe: 1.1 },
      { name: 'Dusche', punkte: r(-2.6, -1.27, -1.4, 0.5), hoehe: 0.04, wasser: true },
      { name: 'Waschtisch', punkte: r(2.0, -0.9, 2.5, 0.8), hoehe: 0.85 },
    ],
    start: { x: 0, z: 0, drehung: 0 },
    startEck: { x: -9, z: -9, drehung: 0 },
    quer: {
      foto: null, breite: 3840, hoehe: 2160, ton: 'hell', fokus: [0.6, 0.5],
      kamera: { neigung: 50, drehung: -28, brennweite: 38, massstab: 0.084, mitte: [0.67, 0.49] },
      licht: { richtung: 300, hoehe: 58, staerke: 0.8, himmel: 1.15, schatten: 0.3, schattenfarbe: '#1c1b1d' },
    },
    hoch: {
      foto: null, breite: 2160, hoehe: 3840, ton: 'hell', fokus: [0.5, 0.5],
      kamera: { neigung: 50, drehung: -28, brennweite: 38, massstab: 0.185, mitte: [0.5, 0.6] },
      licht: { richtung: 300, hoehe: 58, staerke: 0.8, himmel: 1.15, schatten: 0.3, schattenfarbe: '#1c1b1d' },
    },
  },

  haus: {
    name: 'Haus', im: 'im Haus', untergrund: 'Eichenboden',
    wandabstand: 0.08,
    flaeche: {
      punkte: r(-1.5, -1.5, 1.5, 1.5),
      kanten: [
        { name: 'zur Rückwand', vorraum: 0 },
        { name: 'zur Seitenwand', vorraum: 0 },
        { name: 'zum Ruhebereich', vorraum: 1 },
        { name: 'zum Regal', vorraum: 0.5 },
      ],
    },
    umfeld: [
      { name: 'Wand', punkte: r(-3.2, -1.72, 1.72, -1.52), hoehe: 1.1 },
      { name: 'Wand', punkte: r(1.52, -1.52, 1.72, 3.3), hoehe: 1.1 },
      { name: 'Regal', punkte: r(-3.15, -1.45, -2.75, 0.9), hoehe: 0.9 },
      { name: 'Liege', punkte: r(-1.9, 2.05, 0.1, 2.75), hoehe: 0.38 },
    ],
    start: { x: 0, z: -0.3, drehung: 0 },
    startEck: { x: 9, z: -9, drehung: 270 }, // Ecksauna rutscht in die Raumecke
    quer: {
      foto: null, breite: 3840, hoehe: 2160, ton: 'hell', fokus: [0.6, 0.5],
      kamera: { neigung: 48, drehung: 30, brennweite: 38, massstab: 0.084, mitte: [0.67, 0.5] },
      licht: { richtung: 60, hoehe: 58, staerke: 0.8, himmel: 1.15, schatten: 0.3, schattenfarbe: '#1c1b1d' },
    },
    hoch: {
      foto: null, breite: 2160, hoehe: 3840, ton: 'hell', fokus: [0.5, 0.5],
      kamera: { neigung: 50, drehung: 30, brennweite: 38, massstab: 0.17, mitte: [0.5, 0.6] },
      licht: { richtung: 60, hoehe: 58, staerke: 0.8, himmel: 1.15, schatten: 0.3, schattenfarbe: '#1c1b1d' },
    },
  },
};

/* Freier Platz, den die nach außen öffnende Glastür braucht (Meter). */
export const TUERRAUM = 0.8;

export const START = { ort: 'garten', modell: 'garten', holz: 'espe', ofen: 'elektro' };

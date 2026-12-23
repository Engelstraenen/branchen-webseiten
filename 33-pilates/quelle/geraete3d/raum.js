// Standorte im Studio (Meter, y nach oben). Fenster in der rechten Wand, Rückwand bei z = −4,4.
export const REIHE = [-5.4, -4.25, -3.1, -1.95, -0.8, 0.35]; // sechs Reformer nebeneinander, der letzte ist „der sechste Platz“
export const ORT = {
  reformer: { x: 0.35, z: -2.2, dreh: Math.PI / 2 }, // Fußende zeigt nach vorn (+z)
  cadillac: { x: 4.5, z: -2.7, dreh: 0 },
  chair: { x: 6.3, z: 1.2, dreh: 0 },
  barrel: { x: 3.4, z: 1.7, dreh: 0 },
  matte: { x: 0.55, z: 2.1, dreh: 0 },
};
export const RAUM = { links: -9, rechts: 8.6, hinten: -4.4, vorn: 9, hoch: 4.8 };
// Fensterband: Achsabstand, Breite, Unter- und Oberkante
export const FENSTER = { takt: 2.3, breit: 1.72, unten: 0.55, oben: 4.35, start: -3.3, zahl: 5, sprossenY: 5, sprossenZ: 3 };
export const SONNE = [0.87, 0.35, 0.34]; // Richtung zur Sonne (tief stehende Morgensonne)
export const BODEN = { x0: -7.4, z0: -4.4, b: 16, t: 8, px: 0.025 }; // Fläche der gebackenen Bodenschatten

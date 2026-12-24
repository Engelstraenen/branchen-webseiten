/*
 * Passt die Sauna auf die freie Fläche?
 * Die freie Fläche ist konvex. Verschiebt man jede Kante um die Ausdehnung der gedrehten Sauna nach innen,
 * bleibt genau die Fläche übrig, auf der ihr Mittelpunkt liegen darf.
 */
import { TUERRAUM } from './daten.js?v=6';

const RAD = Math.PI / 180;

/* Grundriss im eigenen Koordinatensystem, Front zeigt nach +z */
export function grundriss(modell, g) {
  const x = g.b / 2, z = g.t / 2;
  if (modell === 'eck') {
    const s = g.b * 0.46;
    return [[-x, -z], [x, -z], [x, z - s], [x - s, z], [-x, z]];
  }
  return [[-x, -z], [x, -z], [x, z], [-x, z]];
}

/*
 * Ofenplatz: Maße für Planer (3D und Grundriss), Saunen-Seite und Ausstellungshalle, damit alle dasselbe zeigen.
 * Regel: Holz bleibt rundum mindestens 10 cm vom Ofenkörper weg, das Gitter endet vor der Türöffnung, über dem Ofen ist nichts.
 * x, z = Ofenmitte · koerper = [Breite, Tiefe, Höhe] · gitter = Außenkanten um die Mitte [links, hinten, rechts, vorn]
 * latten, pfosten = [x, y, z, Breite, Höhe, Tiefe] um die Ofenmitte, y ab Saunaboden · platte = [x0, z0, x1, z1] in der Sauna
 */
export function ofenplatz(modell, g, ofen = 'elektro') {
  if (modell === 'infrarot' || ofen === 'infrarot') return null;
  const kubus = modell === 'kubus', holz = ofen === 'holz', rund = (n) => Math.round(n * 1e4) / 1e4;
  const koerper = kubus ? [0.32, 0.32, 0.93] : holz ? [0.44, 0.44, 0.9] : [0.44, 0.38, 0.76];
  const x = rund(-g.b / 2 + (kubus ? 0.86 : 0.41)), z = rund(g.t / 2 - (kubus ? 0.42 : 0.41));
  const d = 0.02, ax = koerper[0] / 2 + 0.1 + d, az = koerper[1] / 2 + 0.1 + d, latten = [], pfosten = [];
  let gitter;
  if (kubus) {   // rundum geschlossen, so hoch wie der Ofen
    gitter = [-ax, -az, ax, az];
    for (let i = 0; i < 11; i++) for (const s of [-1, 1]) {
      const y = 0.079 + i * 0.083;
      latten.push([0, y, s * (az - d / 2), 2 * ax, 0.066, d], [s * (ax - d / 2), y, 0, d, 0.066, 2 * (az - d)]);
    }
    for (const a of [-1, 1]) for (const c of [-1, 1]) pfosten.push([a * (ax - d - 0.012), 0.465, c * (az - d - 0.012), 0.024, 0.93, 0.024]);
  } else {       // hinten zur Bank, rechts zum Raum, an der Glasseite der PANORAMA auch links; vor der Feuertür des Holzofens offen
    const links = modell === 'panorama', li = links ? -ax : -0.325, vorn = 0.25, hoehen = holz ? [0.24, 0.53, 0.82] : [0.24, 0.47, 0.7];
    gitter = [li, -az, ax, holz ? -az + 0.03 : vorn];
    for (const y of hoehen) {
      latten.push([(li + ax) / 2, y, -az + d / 2, ax - li, 0.05, d]);
      if (!holz) for (const s of links ? [-1, 1] : [1]) latten.push([s * (ax - d / 2), y, (vorn - az + d) / 2, d, 0.05, vorn + az - d]);
    }
    const h = hoehen[2] + 0.02;
    if (holz) pfosten.push([ax - 0.02, h / 2, -az + d + 0.016, 0.032, h, 0.032], [li + 0.03, h / 2, -az + d + 0.016, 0.032, h, 0.032]);
    else for (const s of links ? [-1, 1] : [1]) for (const c of [-az + d + 0.016, vorn - 0.02]) pfosten.push([s * (ax - d - 0.016), h / 2, c, 0.032, h, 0.032]);
  }
  // Steinplatte: reicht rundum über das Gitter, hinten bis zur nächsten Fuge im Lattenrost; bei der GARTEN 50 cm vor die Feuertür
  const n = Math.round((g.t - 0.14) / 0.1), bl = (g.t - 0.14) / n, z0 = -g.t / 2 + 0.07, garten = modell === 'garten';
  const hinten = z0 + Math.floor((z - (kubus ? 0.35 : garten ? 0.45 : 0.385) - z0) / bl) * bl;
  const platte = [kubus ? x - 0.38 : -g.b / 2 + 0.08, hinten, x + (kubus ? 0.38 : garten ? 0.74 : 0.42), g.t / 2 - 0.07];
  return { x, z, koerper, gitter, latten, pfosten, platte };
}

/* Drehung wie rotation.y in three.js */
export function dreheUndSetze(punkte, lage) {
  const c = Math.cos(lage.drehung * RAD), s = Math.sin(lage.drehung * RAD);
  return punkte.map(([x, z]) => [lage.x + x * c + z * s, lage.z - x * s + z * c]);
}

export function kanten(flaeche) {
  const p = flaeche.punkte;
  const mx = p.reduce((a, q) => a + q[0], 0) / p.length;
  const mz = p.reduce((a, q) => a + q[1], 0) / p.length;
  return p.map((a, i) => {
    const b = p[(i + 1) % p.length];
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]);
    let n = [-(b[1] - a[1]) / l, (b[0] - a[0]) / l];
    if (n[0] * (mx - a[0]) + n[1] * (mz - a[1]) < 0) n = [-n[0], -n[1]];
    return { a, b, n, c: n[0] * a[0] + n[1] * a[1], ...flaeche.kanten[i] };
  });
}

function schneide(poly, n, c) {
  const aus = [];
  poly.forEach((p, i) => {
    const q = poly[(i + 1) % poly.length];
    const dp = n[0] * p[0] + n[1] * p[1] - c, dq = n[0] * q[0] + n[1] * q[1] - c;
    if (dp >= -1e-9) aus.push(p);
    if ((dp > 1e-9 && dq < -1e-9) || (dp < -1e-9 && dq > 1e-9)) {
      const t = dp / (dp - dq);
      aus.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]);
    }
  });
  return aus;
}

/* Alle erlaubten Mittelpunkte, leer = passt in dieser Drehung nicht */
export function spielraum(flaeche, riss, drehung, abstand) {
  const ecken = dreheUndSetze(riss, { x: 0, z: 0, drehung });
  let poly = flaeche.punkte;
  for (const k of kanten(flaeche)) {
    const weit = Math.max(...ecken.map((e) => -(k.n[0] * e[0] + k.n[1] * e[1])));
    poly = schneide(poly, k.n, k.c + weit + abstand);
    if (!poly.length) return [];
  }
  return poly;
}

const innen = (poly, x, z) => {
  if (poly.length < 3) return false;
  let v = 0;
  return poly.every((p, i) => {
    const q = poly[(i + 1) % poly.length];
    const k = (q[0] - p[0]) * (z - p[1]) - (q[1] - p[1]) * (x - p[0]);
    if (Math.abs(k) < 1e-9) return true;
    if (!v) v = Math.sign(k);
    return Math.sign(k) === v;
  });
};

/* Nächster erlaubter Punkt: die Sauna gleitet an der Grenze entlang, statt hängen zu bleiben */
export function halteInnen(poly, x, z) {
  if (!poly.length || innen(poly, x, z)) return { x, z, gehalten: false };
  let best = null;
  poly.forEach((p, i) => {
    const q = poly[(i + 1) % poly.length];
    const dx = q[0] - p[0], dz = q[1] - p[1], l = dx * dx + dz * dz;
    const t = l ? Math.min(1, Math.max(0, ((x - p[0]) * dx + (z - p[1]) * dz) / l)) : 0;
    const e = { x: p[0] + dx * t, z: p[1] + dz * t };
    e.d = Math.hypot(e.x - x, e.z - z);
    if (!best || e.d < best.d) best = e;
  });
  return { x: best.x, z: best.z, gehalten: best.d > 0.01 };
}

/* Abstand der Sauna zu jeder Kante, der nächste zuerst */
export function abstaende(flaeche, riss, lage) {
  const ecken = dreheUndSetze(riss, lage);
  return kanten(flaeche)
    .map((k) => {
      const d = ecken.map((e) => k.n[0] * e[0] + k.n[1] * e[1] - k.c);
      const min = Math.min(...d);
      const nah = ecken.filter((_, i) => d[i] < min + 0.02);
      const von = nah.reduce((s, e) => [s[0] + e[0] / nah.length, s[1] + e[1] / nah.length], [0, 0]);
      return { name: k.name, meter: min, von, bis: [von[0] - k.n[0] * min, von[1] - k.n[1] * min] };
    })
    .sort((a, b) => a.meter - b.meter);
}

/* Findet die Drehung, die der gewünschten am nächsten liegt und passt; null = passt nirgends */
export function passendeDrehung(flaeche, riss, wunsch, abstand) {
  for (let d = 0; d <= 180; d += 5) {
    for (const v of d ? [d, -d] : [0]) {
      if (spielraum(flaeche, riss, wunsch + v, abstand).length) return ((wunsch + v) % 360 + 360) % 360;
    }
  }
  return null;
}

/* Platz vor der Glastür in Metern (bis zur ersten Wand, inkl. Vorraum hinter der Kante) */
export function tuerPlatz(flaeche, modell, g, lage) {
  const schraeg = modell === 'eck';
  const s = g.b * 0.46;
  const mitte = schraeg ? [g.b / 2 - s / 2, g.t / 2 - s / 2] : [0, g.t / 2];
  const [p] = dreheUndSetze([mitte], lage);
  const w = (lage.drehung + (schraeg ? 45 : 0)) * RAD;
  const v = [Math.sin(w), Math.cos(w)];
  let best = Infinity;
  for (const k of kanten(flaeche)) {
    const hin = -(k.n[0] * v[0] + k.n[1] * v[1]);
    if (hin < 0.05) continue;
    best = Math.min(best, (k.n[0] * p[0] + k.n[1] * p[1] - k.c) / hin + (k.vorraum ?? 0) / hin);
  }
  return { meter: best, genug: best >= TUERRAUM };
}

/* Seitenlängen der freien Fläche, gemessen an der hinteren Kante */
export function freieMasse(flaeche) {
  const [k] = kanten(flaeche);
  const t = [k.n[1], -k.n[0]];
  const weite = (v) => {
    const w = flaeche.punkte.map((p) => p[0] * v[0] + p[1] * v[1]);
    return Math.max(...w) - Math.min(...w);
  };
  return [weite(t), weite(k.n)];
}

/* Kameramodell: aus den Werten in daten.js die Aufnahme nachstellen, und umgekehrt aus vier Fotopunkten die Werte finden. */
const RAD = Math.PI / 180;

/* Lage des Fotos in der Bühne: füllt sie aus wie object-fit: cover, mit Zoom um einen Bildpunkt */
export function fotoLage(aufnahme, sw, sh, zoom = 1, punkt = aufnahme.fokus, ziel = [0.5, 0.5]) {
  const k = Math.max(sw / aufnahme.breite, sh / aufnahme.hoehe) * zoom;
  const b = aufnahme.breite * k, h = aufnahme.hoehe * k;
  const halte = (x, max) => Math.min(Math.max(x, 0), Math.max(0, max));
  return { b, h, x: halte(punkt[0] * b - sw * ziel[0], b - sw), y: halte(punkt[1] * h - sh * ziel[1], h - sh) };
}

/* Kamera aus den Kalibrierwerten. Der Nullpunkt des Bodens liegt danach genau auf kamera.mitte. */
export function kameraAusWerten(k, seiten) {
  const [pb, ph] = seiten;
  const f = (k.brennweite / 36) * Math.max(pb, ph); // Brennweite in Fotopixeln
  const tiefe = f / (k.massstab * pb);
  const n = k.neigung * RAD;
  const rx = ((k.mitte[0] - 0.5) * pb) / f, ry = (-(k.mitte[1] - 0.5) * ph) / f;
  return {
    fov: (2 * Math.atan(ph / (2 * f))) / RAD,
    neigung: n,
    ort: [-rx * tiefe, -(-Math.sin(n) + ry * Math.cos(n)) * tiefe, -(-Math.cos(n) - ry * Math.sin(n)) * tiefe],
  };
}

/* Bodenpunkt [x, z] → Stelle im Foto von 0 bis 1 */
export function insFoto(k, seiten, [x, z]) {
  const [pb, ph] = seiten;
  const c = kameraAusWerten(k, seiten), w = k.drehung * RAD;
  const X = x * Math.cos(w) + z * Math.sin(w) - c.ort[0], Y = -c.ort[1], Z = -x * Math.sin(w) + z * Math.cos(w) - c.ort[2];
  const s = Math.sin(c.neigung), o = Math.cos(c.neigung);
  const tiefe = -Y * s - Z * o, hoch = Y * o - Z * s;
  const f = (k.brennweite / 36) * Math.max(pb, ph);
  return [0.5 + (f * X) / tiefe / pb, 0.5 - (f * hoch) / tiefe / ph];
}

/*
 * Sucht Neigung, Drehung, Brennweite und Maßstab so, dass ein Rechteck von breite × tiefe Metern
 * auf den vier Fotopunkten liegt (hinten links, hinten rechts, vorn rechts, vorn links).
 * Seine Mitte ist der Schnittpunkt der Diagonalen und wird zum Nullpunkt.
 */
export function kameraAusEcken(ecken, breite, tiefe, seiten) {
  const [a, b, c, d] = ecken;
  const n = (a[0] - c[0]) * (b[1] - d[1]) - (a[1] - c[1]) * (b[0] - d[0]);
  const t = ((a[0] - b[0]) * (b[1] - d[1]) - (a[1] - b[1]) * (b[0] - d[0])) / n;
  const mitte = [a[0] + t * (c[0] - a[0]), a[1] + t * (c[1] - a[1])];
  const x = breite / 2, z = tiefe / 2, boden = [[-x, -z], [x, -z], [x, z], [-x, z]];
  const werte = (p) => ({ neigung: p[0], drehung: p[1], brennweite: Math.exp(p[2]), massstab: Math.exp(p[3]), mitte });
  const hf = seiten[1] / seiten[0];
  const fehler = (p) => {
    if (p[0] < 8 || p[0] > 89.5 || p[2] < 2.4 || p[2] > 6) return 1e3;
    const k = werte(p);
    return boden.reduce((s, q, i) => { const [u, v] = insFoto(k, seiten, q); return s + (u - ecken[i][0]) ** 2 + ((v - ecken[i][1]) * hf) ** 2; }, 0);
  };
  let best = null;
  const m0 = Math.log(Math.hypot(b[0] - a[0], (b[1] - a[1]) * hf) / breite);
  for (const dreh of [-60, -30, 0, 30, 60]) for (const neig of [35, 60]) {
    const e = nelderMead(fehler, [neig, dreh, Math.log(45), m0], [8, 10, 0.25, 0.2]);
    if (!best || e.f < best.f) best = e;
  }
  const rund = (v, s) => Math.round(v * 10 ** s) / 10 ** s;
  const k = werte(best.x);
  return {
    kamera: { neigung: rund(k.neigung, 2), drehung: rund(k.drehung, 2), brennweite: rund(k.brennweite, 1), massstab: rund(k.massstab, 4), mitte: mitte.map((v) => rund(v, 4)) },
    abweichung: Math.sqrt(best.f / 4), // mittlerer Fehler je Ecke, Anteil der Fotobreite
  };
}

function nelderMead(f, x0, schritt, runden = 900) {
  let s = [x0, ...x0.map((_, i) => x0.map((v, j) => (i === j ? v + schritt[i] : v)))].map((x) => ({ x, f: f(x) }));
  const n = x0.length, misch = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  for (let r = 0; r < runden; r++) {
    s.sort((a, b) => a.f - b.f);
    if (s[n].f - s[0].f < 1e-15) break;
    const m = x0.map((_, j) => s.slice(0, n).reduce((q, p) => q + p.x[j], 0) / n);
    const p = (t) => { const x = misch(m, s[n].x, t); return { x, f: f(x) }; };
    const sp = p(-1);
    if (sp.f < s[0].f) { const w = p(-2); s[n] = w.f < sp.f ? w : sp; }
    else if (sp.f < s[n - 1].f) s[n] = sp;
    else {
      const k = p(sp.f < s[n].f ? -0.5 : 0.5);
      if (k.f < Math.min(sp.f, s[n].f)) s[n] = k;
      else s = s.map((q, i) => { if (!i) return q; const x = misch(s[0].x, q.x, 0.5); return { x, f: f(x) }; });
    }
  }
  return s.sort((a, b) => a.f - b.f)[0];
}

// Kamerafahrt. Jeder Blick: Ziel, Richtung (az im Uhrzeigersinn um das Modell, el Höhe), Radius r = was sicher ins freie Feld passen muss.
export const klemm = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const weich = (x) => { x = klemm(x); return x * x * (3 - 2 * x); };
export const mix = (a, b, t) => a + (b - a) * t;

export const BLICKE = {
  haustuer: { ziel: [-9.72, .86, 7.1], az: -16, el: 13, r: 1.42, hoch: { r: 1.25, el: 15 }, ab: { az: -9, el: 15, r: .92 } },
  treppenhaus: { ziel: [-11.2, 1.16, -7.0], az: -97, el: 12, r: 1.75, hoch: { r: 1.55, el: 13 }, ab: { az: -90, el: 14, r: .9 } },
  spielplatz: { ziel: [-1.75, .5, -7.0], az: -152, el: 27, r: 1.95, hoch: { r: 1.75, el: 31 }, ab: { az: -161, el: 24, r: .92 } },
  markt: { ziel: [2.45, .62, -3.0], az: -177, el: 24, r: 2.0, hoch: { r: 1.85, el: 27 }, ab: { az: -184, el: 21, r: .94 } },
  wiese: { ziel: [10.95, .5, -4.6], az: -203, el: 22, r: 2.3, hoch: { r: 2.0, el: 28 }, ab: { az: -212, el: 20, r: .94 } },
  schulraum: { ziel: [11.55, .42, 6.45], az: -266, el: 33, r: 1.6, hell: .76, hoch: { r: 1.45, el: 37 }, ab: { az: -274, el: 29, r: .9 } },
};

/* Glatte Kurve durch Stützstellen ohne Überschwingen (monotone kubische Hermite-Kurve) */
function stetig(x, y) {
  const n = x.length, d = [], m = new Array(n).fill(0);
  for (let i = 0; i < n - 1; i++) d.push((y[i + 1] - y[i]) / (x[i + 1] - x[i]));
  for (let i = 1; i < n - 1; i++) if (d[i - 1] * d[i] > 0) { const h0 = x[i] - x[i - 1], h1 = x[i + 1] - x[i], a = 2 * h1 + h0, b = h1 + 2 * h0; m[i] = (a + b) / (a / d[i - 1] + b / d[i]); }
  m[0] = d[0]; m[n - 1] = 0;
  return (t) => {
    if (t <= x[0]) return y[0]; if (t >= x[n - 1]) return y[n - 1];
    let i = 0; while (t > x[i + 1]) i++;
    const h = x[i + 1] - x[i], u = (t - x[i]) / h, u2 = u * u, u3 = u2 * u;
    return (2 * u3 - 3 * u2 + 1) * y[i] + (u3 - 2 * u2 + u) * h * m[i] + (3 * u2 - 2 * u3) * y[i + 1] + (u3 - u2) * h * m[i + 1];
  };
}

/* lagen: je Kapitel { halt: Anteil der Haltestrecke 0..1, text: Rechteck des Textes in px (Endlage) | null } */
export function kurve(lagen, { B, H, weg, punkt }) {
  const quer = B > H * 1.05, w = B / H, flach = quer && H < 520, namen = Object.keys(BLICKE), st = [], dunst = [];
  const kopf = B <= 900 ? 56 : 78, FOV = quer ? 30 : 34, tan = Math.tan(FOV * Math.PI / 360);
  const voll = { l: 0, r: B, o: kopf, u: H };
  // Bildfeld, das der Text frei lässt
  const frei = (t) => !t ? voll : quer ? { l: Math.min(t.right + B * .015, B * .6), r: B - B * .02, o: kopf, u: H } : { l: 0, r: B, o: kopf, u: Math.max(t.top, H * .3) };
  const setze = (T, b, t, extra = {}) => {
    const f = frei(t), fb = (f.r - f.l) / H, fh = (f.u - f.o) / H, platz = Math.min(fb, fh * (quer ? 1 : 1.12)) / 2, dist = b.r / (tan * 2 * platz) * 1.0;
    st.push({ T, x: b.ziel[0], y: b.ziel[1], z: b.ziel[2], az: b.az, el: b.el, dist: Math.max(dist, 3.2), fov: FOV, sx: ((f.l + f.r) / 2 - B / 2) / H, sy: ((f.o + f.u) / 2 - H / 2) / H * -1, raum: .25, dunst: .55, tiefe: 1.5, fokus: 1, hub: .12, hell: b.hell ?? 1, ...extra });
    if (t) dunst.push({ T, ...schl(t) });
  };
  const schl = (t) => { if (quer) { const k = t.right / B; return { v0: k * .80, v1: k + .16, vb: 1, vd: .9 }; } const o = t.top / H; return { v0: o - .075, v1: o + .045, vb: 1, vd: .94 }; };
  const nimm = (n, ab) => { const b = BLICKE[n], g = { ...b, ...(quer ? {} : b.hoch) }; return ab ? { ...g, az: b.ab.az, el: g.el + (b.ab.el - b.el), r: g.r * b.ab.r } : g; };

  // Einstieg: fester Bezugsrahmen, damit Standbild und 3D deckungsgleich liegen
  const bezug = quer ? 16 / 9 : 390 / 844, zoom = Math.max(1, w / bezug);
  const s0 = quer ? { x: -2.2, y: .9, z: 1.6, az: -37, el: 14.5, dist: 27, fov: 34, sx: .15, sy: -.085 } : { x: -4.9, y: 1.0, z: 2.6, az: -42, el: 17, dist: 35, fov: 36, sx: .01, sy: -.15 };
  s0.sx *= zoom; s0.sy *= zoom; s0.fov = 2 * Math.atan(Math.tan(s0.fov * Math.PI / 360) / zoom) * 180 / Math.PI;
  const anfang = { raum: 0, dunst: .12, tiefe: quer ? 1.7 : 1.7, fokus: .77, hub: 1, hell: 1 };
  st.push({ T: 0, ...s0, ...anfang });
  st.push({ T: .45, ...s0, x: -6.8, y: .7, z: 4.4, az: -30, el: 15, dist: s0.dist * (quer ? .60 : .56), sx: s0.sx * .8, sy: -.05, ...anfang, raum: .08, dunst: .25, tiefe: 1.9, fokus: .95 });

  const fadenT = [[0, weg.halte.haustuer * .86], [.5, weg.halte.haustuer * .95]];
  namen.forEach((n, i) => {
    const l = lagen[i + 1], T = i + 1; setze(T, nimm(n), l.text); setze(T + l.halt, nimm(n, true), l.text);
    fadenT.push([T - .04, weg.halte[n]], [T + l.halt * .9, weg.halte[n] + .02]);
    if (i < 5) {
      const m = namen[i + 1], A = nimm(n, true), Z = nimm(m);
      for (const u of [.36, .68]) {   // Flug: die Kamera hängt am laufenden Fadenende
        const s = mix(weg.halte[n], weg.halte[m], u), p = punkt(s), Tm = mix(T + l.halt, T + 1, u);
        setze(Tm, { ziel: [p[0] * .95, .35, p[2] * .95], az: mix(A.az, Z.az, u), el: 43, r: quer ? 2.9 : 2.3 }, null, { hub: 1, tiefe: 1.25, dunst: .4, raum: .3 }); fadenT.push([Tm, s]);
      }
    }
  });
  // Übersicht (Panel 5): Text links oben, Karte rechts bzw. unten
  const k = lagen[7], kr = k.karte, kt = k.text; let f;
  if (quer) f = { l: flach ? B * .02 : B * .05, r: (kr ? kr.left : B) - B * .01, o: kopf + (flach ? 62 : H * .13), u: H * .99 }; else f = { l: 0, r: B, o: (kt ? kt.bottom : kopf) + 34, u: kr ? kr.top - 4 : H };
  const fb = (f.r - f.l) / H, fh = (f.u - f.o) / H, el = quer ? 47 : 56, tief = Math.sin(el * Math.PI / 180), azU = quer ? -382 : -290;
  const halbB = quer ? 15.4 : 12.7, halbH = quer ? (11.2 * tief + 2.4) : (13.6 * tief + 1.6), F = 24, tF = Math.tan(F * Math.PI / 360), dU = Math.max(halbB / (fb / 2), halbH / (fh / 2)) / (2 * tF);
  const ueber = { x: 0, y: .3, z: 0, el, dist: dU, fov: F, sx: ((f.l + f.r) / 2 - B / 2) / H, sy: -((f.o + f.u) / 2 - H / 2) / H, raum: 1, dunst: 1, tiefe: .55, fokus: 1, hub: .12, hell: 1 };
  setze(6 + (1 + lagen[6].halt) / 2, { ziel: [7, .4, 4.2], az: -322, el: 42, r: 7 }, null, { raum: .7, dunst: .85, tiefe: .8, hub: .3 });
  st.push({ T: 7, ...ueber, az: azU }, { T: 7 + k.halt, ...ueber, az: azU + (quer ? 7 : -5), dist: dU * .97 });
  fadenT.push([7, weg.halte.schulraum + .05], [7 + k.halt, weg.halte.schulraum + .3]);
  // Schluss (Panel 9): das siebte Haus
  const e = lagen[8], hz = [weg.haus[0], .92, weg.haus[2] - .1], az = quer ? -368 : -366;
  setze(7 + (1 + k.halt) / 2, { ziel: [-.6, .7, 4.5], az: (azU + az) / 2, el: 40, r: quer ? 6 : 5 }, null, { raum: .6, dunst: .7, tiefe: .9 });
  setze(8, { ziel: hz, az, el: quer ? 33 : 36, r: quer ? 2.15 : 2.0 }, e.text, { raum: .2, dunst: .2, tiefe: 1.5, hub: .1 });
  setze(9, { ziel: [hz[0], .78, hz[2]], az: az + 9, el: quer ? 29 : 33, r: quer ? 1.95 : 1.8 }, e.text, { raum: .1, dunst: .12, tiefe: 1.5, hub: .05 });
  fadenT.push([8, weg.halte.haus - 2.2], [8.62, weg.halte.haus], [9, weg.halte.haus]);

  st.sort((a, b) => a.T - b.T); fadenT.sort((a, b) => a[0] - b[0]);
  const X = st.map((q) => q.T), K = Object.keys(st[0]).filter((q) => q !== 'T'), kur = {}; for (const q of K) kur[q] = stetig(X, st.map((v) => q === 'dist' ? Math.log(v[q]) : v[q]));
  const nebel = lagen.flatMap((l, i) => { const d = dunst.find((q) => q.T === i); return d ? [{ ...d, a: i - .29, b: i === 8 ? 99 : i + l.halt - .01 }] : []; });
  const fd = stetig(fadenT.map((q) => q[0]), fadenT.map((q) => q[1]));
  return {
    quer, bei(T, an = 0) {
      const s = {}; for (const q of K) s[q] = kur[q](T); s.dist = Math.exp(s.dist); s.faden = fd(T);
      // Dunst hinter dem Text: steht, bevor der Text erscheint, und bleibt, bis er weg ist
      s.v0 = quer ? 0 : 1.05; s.v1 = quer ? .25 : 1.3; s.vb = s.vd = 0;
      for (const d of nebel) { const k = weich((T - d.a) / .15) * (1 - weich((T - d.b) / .14)); if (k > s.vb) { s.vb = k; s.vd = d.vd * k; s.v0 = d.v0; s.v1 = d.v1; } }
      if (an) { s.az += an * 3.2; s.el += an * .8; s.dist *= 1 - an * .035; s.faden += an * 1.1; }       // ruhige Anfangsbewegung
      s.nadeln = klemm((T - 6.72) / .3) * (1 - weich((T - 7 - k.halt * .93) / .06)); s.nadel = dU / (quer ? 32 : 36) * (quer ? 1.12 : .98) * klemm(700 / H, .85, flach ? 1.45 : 1.2);
      const h = klemm((T - 7.55) / 1.12); s.haus = T < 7.6 ? 1 : 1 - weich(h); if (s.haus > .999) s.haus = 1; return s;
    },
  };
}

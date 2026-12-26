// FENSTERPLATZ, Bühne 4 (Fenster am Abend): das Ladenlokal in Metern. x = rechts, y = hoch, z = zur Straße.
// Reine Geometrie ohne three.js, damit das Lichtprogramm (außerhalb des Browsers) genau dieselben Punkte rechnet.
// Jede Ecke bzw. jede große Fläche bekommt vorberechnetes Licht aus fenster-licht.js. Wer hier etwas ändert, muss das Licht neu rechnen.

export const FENSTER = { x0: -1.18, x1: .92, x2: 1.04, x3: 1.88, y0: .53, y1: 2.68, z: -.085 };
export const TUER = { x0: -3.16, x1: -1.68, y0: .17, y1: 2.20, z: -.125 };
export const RAUM = { x0: -3.3, x1: 2.7, z0: -.25, z1: -6.3, h: 3.0 };

// Vier Tische. r = halbe Breite, Lampen hängen gut 80 cm über der Platte
export const TISCHE = [
  { id: 'glas-links', plaetze: 2, x: -.67, z: -.82, rx: .325, rz: .325, lampen: [[-.67, 1.55, -.82]], kerze: [-.62, -.70] },
  { id: 'glas-rechts', plaetze: 2, x: .70, z: -.86, rx: .325, rz: .325, lampen: [[.70, 1.55, -.86]], kerze: [.64, -.74] },
  { id: 'mitte', plaetze: 4, x: .42, z: -2.42, rx: .50, rz: .50, lampen: [[.42, 1.60, -2.42]], kerze: [.46, -2.34] },
  { id: 'lang', plaetze: 6, x: -.32, z: -4.22, rx: 1.0, rz: .40, lampen: [[-.83, 1.64, -4.22], [.19, 1.64, -4.22]], kerze: [-.30, -4.10] }
];
const PLATTE = .75;

// Oberflächen: Schicht im Texturstapel und deren Kachelmaß in Metern
const KACHEL = [[1, 1], [1.4, .7], [1, .664], [1.6, 1.6], [1.8, 1.2], [.8, .8], [2.4, 1.12], [.8, .8]];
export const SCHICHT = { glatt: 0, holz: 1, ziegel: 2, putz: 3, platten: 4, stein: 5, dielen: 6, fliese: 7 };
const S = SCHICHT;
const M = {
  lack: { f: [54, 56, 61], s: S.glatt, r: .40 }, lackTief: { f: [42, 44, 48], s: S.glatt, r: .5 }, brett: { f: [54, 53, 54], s: S.holz, r: .6 },
  stein: { f: [92, 88, 84], s: S.stein, r: .8 }, rosenputz: { f: [214, 190, 182], s: S.putz, r: .92 }, sockel: { f: [120, 108, 102], s: S.stein, r: .85 },
  eiche: { f: [146, 110, 76], s: S.holz, r: .42 }, nuss: { f: [94, 66, 45], s: S.holz, r: .38 }, dunkelholz: { f: [66, 47, 35], s: S.holz, r: .72 },
  stuhl: { f: [132, 94, 62], s: S.holz, r: .36 }, stuhl2: { f: [84, 58, 40], s: S.holz, r: .36 },
  guss: { f: [46, 43, 41], s: S.putz, r: .68, m: 0 }, eisen: { f: [38, 36, 35], s: S.glatt, r: .45, m: .6 }, stahl: { f: [196, 192, 186], s: S.glatt, r: .24, m: 1 }, messing: { f: [205, 158, 88], s: S.glatt, r: .28, m: 1 },
  porzellan: { f: [232, 226, 214], s: S.glatt, r: .2 }, ton: { f: [156, 98, 70], s: S.glatt, r: .7 }, sprenkel: { f: [214, 204, 186], s: S.stein, r: .3 },
  kaffee: { f: [44, 24, 13], s: S.glatt, r: .12 }, leinen: { f: [206, 196, 180], s: S.putz, r: .95 }, papier: { f: [226, 218, 202], s: S.glatt, r: .9 },
  putzhell: { f: [196, 180, 160], s: S.putz, r: .9 }, putzdunkel: { f: [92, 74, 60], s: S.putz, r: .9 }, decke: { f: [112, 92, 76], s: S.putz, r: .9 },
  ziegel: { f: [106, 76, 60], s: S.ziegel, r: .88 }, ziegelhell: { f: [180, 167, 150], s: S.ziegel, r: .7 },
  fliese: { f: [168, 156, 136], s: S.fliese, r: .16 }, dielen: { f: [112, 82, 58], s: S.dielen, r: .40 }, gehweg: { f: [104, 99, 95], s: S.platten, r: .55 }, strasse: { f: [70, 67, 66], s: S.stein, r: .6 },
  oliv: { f: [74, 74, 54], s: S.putz, r: .92 }, leder: { f: [112, 62, 38], s: S.stein, r: .45 }, blatt: { f: [70, 92, 44], s: S.glatt, r: .42 }, erde: { f: [44, 32, 24], s: S.stein, r: .95 }
};

const wuerfel = (saat) => () => { saat |= 0; saat = saat + 0x6D2B79F5 | 0; let t = Math.imul(saat ^ saat >>> 15, 1 | saat); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

class Netz {
  constructor(licht) { this.licht = licht; this.p = []; this.n = []; this.uv = []; this.f = []; this.a = []; this.l = []; this.i = []; this.ohne = []; }
}

export function baueLokal() {
  const w = wuerfel(2107);
  // Lichtpunkte: art 0 = halbkugel um die Normale, 1 = rundum (Blätter)
  const licht = { p: [], n: [], art: [] };
  const innen = new Netz(licht), aussen = new Netz(licht), klar = new Netz(licht);
  const karten = { innen: [], aussen: [] };
  let z = innen, T = [1, 0, 0, 0, 0], schatten = true, leucht = 0, gruppe = 0;

  const ort = (x, y, zz) => [T[0] * x + T[1] * zz + T[2], y + T[3], -T[1] * x + T[0] * zz + T[4]];
  const dreh = (x, y, zz) => [T[0] * x + T[1] * zz, y, -T[1] * x + T[0] * zz];
  const bei = (x, y, zz, winkel, tu) => { const alt = T; const c = Math.cos(winkel), s = Math.sin(winkel); const o = ort(x, y, zz); T = [alt[0] * c - alt[1] * s, alt[0] * s + alt[1] * c, o[0], o[1], o[2]]; tu(); T = alt; };

  let lichtFest = -1;
  function ecke(m, x, y, zz, nx, ny, nz, u, v) {
    const P = ort(x, y, zz), N = dreh(nx, ny, nz), id = z.p.length / 3, k = KACHEL[m.s];
    z.p.push(...P); z.n.push(...N); z.uv.push(u / k[0], v / k[1]);
    z.f.push(m.f[0], m.f[1], m.f[2], m.s); z.a.push(Math.round((m.r ?? .5) * 255), Math.round((m.m ?? 0) * 255), Math.round(leucht * 255), gruppe);
    if (z === klar) return id;
    if (lichtFest >= 0) z.l.push(lichtFest);
    else { z.l.push(licht.art.length); licht.p.push(...P); licht.n.push(...N); licht.art.push(0); }
    return id;
  }
  const drei = (a, b, c) => { z.i.push(a, b, c); z.ohne.push(schatten ? 0 : 1); };
  const vier = (a, b, c, d) => { drei(a, b, c); drei(a, c, d); };
  const ton = (m, s = .1) => { const k = 1 + (w() - .5) * 2 * s; return { ...m, f: m.f.map((x) => Math.max(0, Math.min(255, Math.round(x * k)))) }; };

  // Quader mit gerundeten Kanten: Flächen behalten ihre Normale, die Fase dazwischen verläuft weich
  function kasten(m, x0, x1, y0, y1, z0, z1, { r = .006, teil = .5, faser = null, ohne = '' } = {}) {
    const B = [x1 - x0, y1 - y0, z1 - z0], C = [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2];
    r = Math.min(r, B[0] * .3, B[1] * .3, B[2] * .3);
    const n = B.map((b) => Math.max(1, Math.ceil((b - 2 * r) / teil)));
    const fa = faser === null ? B.indexOf(Math.max(...B)) : 'xyz'.indexOf(faser);
    const ou = w() * 3, ov = w() * 3, H = {};
    const st = (ax, k) => -B[ax] / 2 + r + (B[ax] - 2 * r) * k / n[ax];
    for (let ax = 0; ax < 3; ax++) for (const s of [-1, 1]) {
      const u = (ax + 1) % 3, v = (ax + 2) % 3, name = 'xyz'[ax] + (s > 0 ? '+' : '-'), g = [];
      if (ohne.includes(name)) { H[name] = null; continue; }
      for (let j = 0; j <= n[v]; j++) for (let i = 0; i <= n[u]; i++) {
        const q = [0, 0, 0], N = [0, 0, 0]; q[ax] = s * B[ax] / 2; q[u] = st(u, i); q[v] = st(v, j); N[ax] = s;
        const uA = fa === ax ? u : fa, vA = 3 - ax - uA;
        g.push(ecke(m, C[0] + q[0], C[1] + q[1], C[2] + q[2], ...N, q[uA] + C[uA] + (m.s === S.holz ? ou : 0), q[vA] + C[vA] + (m.s === S.holz ? ov + ax * .13 : 0)));
      }
      H[name] = g;
      const W = n[u] + 1;
      for (let j = 0; j < n[v]; j++) for (let i = 0; i < n[u]; i++) { const a = j * W + i; if (s > 0) vier(g[a], g[a + 1], g[a + W + 1], g[a + W]); else vier(g[a], g[a + W], g[a + W + 1], g[a + 1]); }
    }
    if (r < .0008) return;
    const hol = (ax, s, k) => { // Eckpunkt einer Fläche nach Zählern je Achse
      const g = H['xyz'[ax] + (s > 0 ? '+' : '-')]; if (!g) return -1; const u = (ax + 1) % 3, v = (ax + 2) % 3; return g[k[v] * (n[u] + 1) + k[u]];
    };
    for (let ax = 0; ax < 3; ax++) { // Kanten entlang ax
      const u = (ax + 1) % 3, v = (ax + 2) % 3;
      for (const su of [-1, 1]) for (const sv of [-1, 1]) for (let i = 0; i < n[ax]; i++) {
        const k0 = [0, 0, 0], k1 = [0, 0, 0]; k0[ax] = i; k1[ax] = i + 1; k0[u] = k1[u] = su > 0 ? n[u] : 0; k0[v] = k1[v] = sv > 0 ? n[v] : 0;
        const a = hol(u, su, k0), b = hol(u, su, k1), c = hol(v, sv, k1), d = hol(v, sv, k0);
        if (a < 0 || c < 0) continue;
        if (su * sv > 0) vier(a, d, c, b); else vier(a, b, c, d);
      }
    }
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) for (const sz of [-1, 1]) {
      const k = [sx > 0 ? n[0] : 0, sy > 0 ? n[1] : 0, sz > 0 ? n[2] : 0], a = hol(0, sx, k), b = hol(1, sy, k), c = hol(2, sz, k);
      if (a < 0 || b < 0 || c < 0) continue;
      if (sx * sy * sz > 0) drei(a, b, c); else drei(a, c, b);
    }
  }

  // Drehkörper aus [Radius, Höhe]; Knicke über 40 Grad bekommen eine harte Kante
  function drehteil(m, x, y, zz, prof, { seg = 20, wellen = 0, tiefe = 0, eben = false } = {}) {
    const N = prof.length, nn = [];
    for (let i = 0; i < N - 1; i++) { const dx = prof[i + 1][0] - prof[i][0], dy = prof[i + 1][1] - prof[i][1], l = Math.hypot(dx, dy) || 1; nn.push([dy / l, -dx / l]); }
    const reihen = [];
    let weg = 0; const ex = w() * 3, ey = w() * 3;
    for (let i = 0; i < N; i++) {
      if (i) weg += Math.hypot(prof[i][0] - prof[i - 1][0], prof[i][1] - prof[i - 1][1]);
      const a = nn[Math.max(0, i - 1)], b = nn[Math.min(N - 2, i)], hart = a[0] * b[0] + a[1] * b[1] < .77;
      const liste = hart ? [[a, 0], [b, 1]] : [[[a[0] + b[0], a[1] + b[1]], 2]];
      for (const [q, seite] of liste) {
        const l = Math.hypot(q[0], q[1]) || 1, reihe = [];
        for (let k = 0; k <= seg; k++) {
          const t = k / seg * Math.PI * 2, c = Math.cos(t), s = Math.sin(t), rr = prof[i][0] * (1 + tiefe * Math.cos(t * wellen));
          reihe.push(ecke(m, x + c * rr, y + prof[i][1], zz + s * rr, c * q[0] / l, q[1] / l, s * q[0] / l, ...(eben ? [x + c * rr + ex, zz + s * rr + ey] : [t * Math.max(.02, prof[i][0]), weg + y])));
        }
        reihen.push({ reihe, seite });
      }
    }
    for (let i = 0; i < reihen.length - 1; i++) {
      if (reihen[i].seite === 0 && reihen[i + 1].seite === 1) continue;
      const a = reihen[i].reihe, b = reihen[i + 1].reihe;
      for (let k = 0; k < seg; k++) vier(a[k], b[k], b[k + 1], a[k + 1]);
    }
  }

  // Rohr entlang von Punkten, Radius je Punkt; breit/flach für Lehnen
  function rohr(m, pkt, rad, { seg = 8, zu = true, flach = 1, hoch = null } = {}) {
    const R = pkt.map((_, i) => Array.isArray(rad) ? rad[i] : rad), ringe = [];
    let weg = 0; const ou = w() * 2;
    for (let i = 0; i < pkt.length; i++) {
      const a = pkt[Math.max(0, i - 1)], b = pkt[Math.min(pkt.length - 1, i + 1)];
      if (i) weg += Math.hypot(pkt[i][0] - pkt[i - 1][0], pkt[i][1] - pkt[i - 1][1], pkt[i][2] - pkt[i - 1][2]);
      let t = [b[0] - a[0], b[1] - a[1], b[2] - a[2]]; const l = Math.hypot(...t); t = t.map((q) => q / l);
      const h = hoch ?? (Math.abs(t[1]) > .8 ? [1, 0, 0] : [0, 1, 0]);
      let e = [h[1] * t[2] - h[2] * t[1], h[2] * t[0] - h[0] * t[2], h[0] * t[1] - h[1] * t[0]]; const le = Math.hypot(...e); e = e.map((q) => q / le);
      const f = [t[1] * e[2] - t[2] * e[1], t[2] * e[0] - t[0] * e[2], t[0] * e[1] - t[1] * e[0]];
      const ring = [];
      for (let k = 0; k <= seg; k++) {
        const c = Math.cos(k / seg * 2 * Math.PI), s = Math.sin(k / seg * 2 * Math.PI), rr = R[i];
        const N = [e[0] * c + f[0] * s / flach, e[1] * c + f[1] * s / flach, e[2] * c + f[2] * s / flach], ln = Math.hypot(...N);
        ring.push(ecke(m, pkt[i][0] + (e[0] * c + f[0] * s * flach) * rr, pkt[i][1] + (e[1] * c + f[1] * s * flach) * rr, pkt[i][2] + (e[2] * c + f[2] * s * flach) * rr, ...N.map((q) => q / ln), weg + ou, k / seg * 2 * Math.PI * rr + ou));
      }
      ringe.push(ring);
    }
    for (let i = 0; i < ringe.length - 1; i++) for (let k = 0; k < seg; k++) vier(ringe[i][k], ringe[i][k + 1], ringe[i + 1][k + 1], ringe[i + 1][k]);
    if (zu) for (const [i, s] of [[0, -1], [pkt.length - 1, 1]]) {
      const a = pkt[i], b = pkt[i - s], t = [a[0] - b[0], a[1] - b[1], a[2] - b[2]], l = Math.hypot(...t), N = t.map((q) => q / l);
      const m0 = ecke(m, ...a.map((q, j) => q + N[j] * R[i] * .25), ...N, 0, 0);
      for (let k = 0; k < seg; k++) if (s > 0) drei(ringe[i][k], ringe[i][k + 1], m0); else drei(ringe[i][k + 1], ringe[i][k], m0);
    }
  }

  // Große ebene Fläche mit Lichtkarte. o = Ecke, u/v = Kanten, dichte = Meter je Lichtpunkt
  function flaeche(m, o, u, v, dichte, { rund = false, uvO = [0, 0], quer = false, teil = 1 } = {}) {
    const lu = Math.hypot(...u), lv = Math.hypot(...v), nu = Math.max(2, Math.round(lu / dichte) + 1), nv = Math.max(2, Math.round(lv / dichte) + 1);
    const N = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]].map((q) => q / lu / lv);
    const liste = z === innen ? karten.innen : karten.aussen, k = KACHEL[m.s];
    const e = [], idx = [];
    const punkt = (a, b) => { const U = a * lu + uvO[0], V = b * lv + uvO[1]; e.push({ a, b, p: ort(o[0] + u[0] * a + v[0] * b, o[1] + u[1] * a + v[1] * b, o[2] + u[2] * a + v[2] * b), uv: quer ? [V / k[0], U / k[1]] : [U / k[0], V / k[1]] }); return e.length - 1; };
    if (rund) {
      const c = punkt(.5, .5), n = 56, r = []; for (let i = 0; i < n; i++) { const t = i / n * 2 * Math.PI; r.push(punkt(.5 + .5 * Math.cos(t), .5 + .5 * Math.sin(t))); }
      for (let i = 0; i < n; i++) idx.push(c, r[i], r[(i + 1) % n]);
    } else {
      const g = []; for (let j = 0; j <= teil; j++) for (let i = 0; i <= teil; i++) g.push(punkt(i / teil, j / teil));
      for (let j = 0; j < teil; j++) for (let i = 0; i < teil; i++) { const a = j * (teil + 1) + i; idx.push(g[a], g[a + 1], g[a + teil + 2], g[a], g[a + teil + 2], g[a + teil + 1]); }
    }
    liste.push({ m, nu, nv, N: dreh(...N), o: ort(...o), u: dreh(...u), v: dreh(...v), e, idx });
  }
  const wandX = (m, x, y0, y1, z0, z1, seite, dichte, extra) => seite > 0 // Wand quer zur x-Achse, Blick nach +x oder −x
    ? flaeche(m, [x, y0, z0], [0, 0, z1 - z0], [0, y1 - y0, 0], dichte, extra) : flaeche(m, [x, y0, z1], [0, 0, z0 - z1], [0, y1 - y0, 0], dichte, extra);
  const wandZ = (m, zz, x0, x1, y0, y1, dichte, extra) => flaeche(m, [x0, y0, zz], [x1 - x0, 0, 0], [0, y1 - y0, 0], dichte, extra);
  const oben = (m, y, x0, x1, z0, z1, dichte, extra) => flaeche(m, [x0, y, z1], [x1 - x0, 0, 0], [0, 0, z0 - z1], dichte, extra);

  // ================= STRASSE UND FASSADE =================
  z = aussen;
  oben(M.gehweg, 0, -6, 6, 0, 3.2, .05, { teil: 1 });
  oben(M.strasse, -.12, -14, 14, 3.36, 14, .4);
  kasten(M.stein, -14, 14, -.2, .0, 3.2, 3.36, { r: .012, teil: 1.2 });
  oben(M.gehweg, -.001, -14, -6, 0, 3.2, .3); oben(M.gehweg, -.001, 6, 14, 0, 3.2, .3);
  // Putz über und neben dem Laden, Sockel
  wandZ(M.rosenputz, 0, -9, 9, 3.46, 8, .16);
  wandZ(M.rosenputz, 0, -9, -3.62, .5, 3.46, .1); wandZ(M.rosenputz, 0, 2.32, 9, .5, 3.46, .1);
  kasten(M.sockel, -9, -3.62, 0, .5, -.1, .03, { r: .012, teil: .4 }); kasten(M.sockel, 2.32, 9, 0, .5, -.1, .03, { r: .012, teil: .4 });
  // Pfeiler aus Stein mit Lagerfugen
  const pfeiler = (x0, x1, t = .06) => {
    kasten(M.stein, x0 - .015, x1 + .015, 0, .2, -.25, t + .02, { r: .008, teil: .12 });
    for (let i = 0; i < 5; i++) kasten(ton(M.stein, .07), x0, x1, .204 + i * .51, .204 + (i + 1) * .51 - .006, -.25, t, { r: .006, teil: .13 });
  };
  pfeiler(-1.615, -1.285); pfeiler(1.985, 2.32); pfeiler(-3.62, -3.24);
  // Gesims und Schildbrett
  kasten(M.lack, -3.62, 2.32, 2.76, 3.24, -.25, .035, { teil: .16, r: .004 });
  for (const y of [2.795, 3.185]) kasten(M.lack, -3.56, 2.26, y - .016, y + .016, .03, .058, { teil: .16, r: .007 });
  kasten(M.lack, -3.64, 2.34, 3.24, 3.30, -.1, .09, { teil: .2, r: .012 });
  kasten(M.lack, -3.66, 2.36, 3.30, 3.365, -.1, .15, { teil: .2, r: .018 });
  kasten(M.lack, -3.69, 2.39, 3.365, 3.40, -.1, .20, { teil: .2, r: .006 });
  kasten(M.eisen, -3.70, 2.40, 3.40, 3.412, -.1, .215, { teil: .3, r: .003 });
  // Brüstung mit Kassetten
  kasten(M.lackTief, -1.285, 1.985, 0, .43, -.25, -.055, { teil: .14, r: .002 });
  kasten(M.stein, -1.285, 1.985, 0, .055, -.1, .03, { teil: .16, r: .008 });
  kasten(M.lack, -1.285, 1.985, .055, .125, -.06, -.012, { teil: .14, r: .004 }); kasten(M.lack, -1.285, 1.985, .355, .43, -.06, -.012, { teil: .14, r: .004 });
  const felder = [-1.285, -.52, .245, .98, 1.985];
  felder.forEach((x, i) => { const b = .075, a = i === 0 ? x : i === 4 ? x - b : x - b / 2; kasten(M.lack, a, a + b, .125, .355, -.06, -.014, { teil: .1, r: .004 }); });
  for (let i = 0; i < 4; i++) { // umlaufende Profilleiste und erhabener Spiegel
    const b = .0375, a = felder[i] + (i ? b : .075) + .002, c = felder[i + 1] - (i < 3 ? b : .075) - .002, q = .016;
    kasten(M.lack, a, c, .125, .125 + q, -.056, -.020, { teil: .12, r: .006 }); kasten(M.lack, a, c, .355 - q, .355, -.056, -.020, { teil: .12, r: .006 });
    kasten(M.lack, a, a + q, .125 + q, .355 - q, -.056, -.020, { teil: .1, r: .006 }); kasten(M.lack, c - q, c, .125 + q, .355 - q, -.056, -.020, { teil: .1, r: .006 });
    kasten(M.lack, a + .055, c - .055, .18, .30, -.056, -.036, { teil: .12, r: .009 });
  }
  kasten(M.lack, -1.305, 2.005, .43, .468, -.14, .085, { teil: .13, r: .010 }); // Fensterbank
  // Blendrahmen, Setzholz, Glasleisten
  const F = FENSTER, rz = [-.17, -.022];
  kasten(M.lack, -1.285, 1.985, F.y1 + .012, 2.76, rz[0], rz[1], { teil: .13, r: .005 }); kasten(M.lack, -1.285, 1.985, .468, F.y0 - .012, rz[0], rz[1], { teil: .13, r: .005 });
  const st = (a, b) => kasten(M.lack, a, b, F.y0 - .012, F.y1 + .012, rz[0], rz[1], { teil: .13, r: .005 });
  st(-1.285, F.x0 - .012); st(F.x1 + .012, F.x2 - .012); st(F.x3 + .012, 1.985);
  kasten(M.lack, F.x1 + .036, F.x2 - .036, F.y0, F.y1, -.03, .004, { teil: .13, r: .010 });
  for (const [a, b] of [[F.x0, F.x1], [F.x2, F.x3]]) for (const [zz, t] of [[-.080, .026], [-.118, .028]]) {
    kasten(M.lack, a - .013, b + .013, F.y0 - .013, F.y0 + .009, zz, zz + t, { teil: .14, r: .006 }); kasten(M.lack, a - .013, b + .013, F.y1 - .009, F.y1 + .013, zz, zz + t, { teil: .14, r: .006 });
    kasten(M.lack, a - .013, a + .009, F.y0, F.y1, zz, zz + t, { teil: .14, r: .006 }); kasten(M.lack, b - .009, b + .013, F.y0, F.y1, zz, zz + t, { teil: .14, r: .006 });
  }
  // Tür: breites Glasblatt, Kämpfer und Bretterfeld darüber
  const D = TUER;
  kasten(M.stein, -3.24, -1.615, -.02, .035, -.25, .12, { teil: .2, r: .01 });
  kasten(M.lack, -3.24, -1.615, 2.27, 2.385, -.25, .045, { teil: .14, r: .006 });
  for (let i = 0; i < 3; i++) kasten(ton(M.brett, .10), -3.24, -1.615, 2.388 + i * .124, 2.388 + (i + 1) * .124 - .004, -.25, -.02, { teil: .14, r: .004 });
  kasten(M.lack, -3.24, D.x0 - .055, .035, 2.27, -.25, -.03, { teil: .14, r: .005 }); kasten(M.lack, D.x1 + .040, -1.615, .035, 2.27, -.25, -.03, { teil: .14, r: .005 });
  kasten(M.lack, D.x0 - .055, D.x0, .04, 2.27, -.155, -.095, { teil: .14, r: .006 }); kasten(M.lack, D.x1, D.x1 + .040, .04, 2.27, -.155, -.095, { teil: .14, r: .006 });
  kasten(M.lack, D.x0, D.x1, .04, D.y0, -.155, -.095, { teil: .14, r: .006 }); kasten(M.lack, D.x0, D.x1, D.y1, 2.27, -.155, -.095, { teil: .14, r: .006 });
  rohr(M.messing, [[-1.735, .82, -.045], [-1.735, 1.0, -.045], [-1.735, 1.25, -.045], [-1.735, 1.48, -.045]], .0125, { seg: 12 });
  for (const y of [.90, 1.40]) rohr(M.messing, [[-1.735, y, -.05], [-1.735, y, -.095]], .008, { seg: 8 });

  // ================= RAUM =================
  z = innen;
  const R = RAUM;
  oben(M.dielen, 0, -1.35, R.x1, -3.4, R.z0, .022, { quer: true });
  oben(M.dielen, 0, -3.3, R.x1, R.z1, -3.4, .035, { quer: true, uvO: [-1.95 + 1.12 * 3, 3.15] });
  oben(M.dielen, 0, -3.3, -1.35, -3.4, R.z0, .045, { quer: true });
  // Außenwand von innen (hält Licht zurück)
  const w0 = -.25, w1 = -.24;
  for (const [a, b, c, d] of [[-3.3, -3.24, 0, 3], [-3.24, -1.615, 2.3, 3], [-1.615, -1.37, 0, 3], [-1.37, 2.06, 2.80, 3], [2.06, 2.7, 0, 3], [-1.37, 2.06, 0, .30]]) kasten(M.putzdunkel, a, b, c, d, w0, w1, { r: .0005, teil: .3 });
  // Trennwand aus Ziegeln zum Windfang, davor der hell gestreifte Pfeiler
  wandX(M.ziegel, -1.42, 0, R.h, R.z0, -2.70, 1, .035);
  wandX(M.putzdunkel, -1.56, 0, R.h, R.z0, -2.70, -1, .06);
  kasten(M.putzhell, -1.62, -1.06, 0, R.h, -3.16, -2.70, { r: .012, teil: .085 });
  wandZ(M.dunkelholz, -2.72, -3.3, -1.56, 0, R.h, .06);
  for (let i = 0; i < 14; i++) kasten(ton(M.dunkelholz, .15), -3.28 + i * .123, -3.28 + i * .123 + .085, 0, R.h, -2.72, -2.69, { teil: .35, r: .006 });
  wandX(M.putzdunkel, R.x0, 0, R.h, R.z0, -2.72, 1, .07);
  // übriger Raum
  wandX(M.putzdunkel, R.x0, 0, R.h, -2.72, R.z1, 1, .06); wandX(M.putzhell, R.x1, 0, R.h, R.z0, R.z1, -1, .06);
  flaeche(M.putzdunkel, [-1.62, 0, -2.725], [-1.68, 0, 0], [0, R.h, 0], .1);
  wandZ(M.fliese, R.z1, -1.08, 2.7, .9, 1.52, .035); wandZ(M.oliv, R.z1, -1.08, 2.7, 1.52, R.h, .05); wandZ(M.dunkelholz, R.z1, -1.08, 2.7, 0, .9, .08);
  wandZ(M.putzhell, R.z1, -3.3, -1.08, 0, R.h, .05);
  flaeche(M.decke, [R.x0, R.h, R.z1], [R.x1 - R.x0, 0, 0], [0, 0, R.z0 - R.z1], .07);
  // Unterzüge, zwei davon mit Lichtlinie
  for (const [zz, h] of [[-1.62, .2], [-3.3, .22], [-5.1, .22]]) kasten(M.dunkelholz, R.x0, R.x1, R.h - h, R.h, zz - .09, zz + .09, { teil: .14, r: .008 });
  kasten(M.nuss, -1.42, 2.7, R.h - .28, R.h, -.50, -.25, { teil: .14, r: .008 }); // Vorhangkasten hinter dem Glas
  // Sockelleisten
  kasten(M.dunkelholz, -1.42, -1.402, 0, .12, -2.7, -.25, { teil: .2, r: .004 }); kasten(M.dunkelholz, 2.682, 2.7, 0, .12, -6.3, -.25, { teil: .3, r: .004 });

  // ---- Lampen (Schnüre, Baldachine, Fassungen; die Glasglocken zeichnet die Bühne selbst)
  const lampen = [];
  TISCHE.forEach((t, i) => t.lampen.forEach(([x, y, zz]) => {
    lampen.push({ x, y, z: zz, gruppe: i });
    schatten = false;
    rohr(M.eisen, [[x, y + .268, zz], [x + .002, y + .7, zz], [x, R.h - .03, zz]], .0032, { seg: 5, zu: false });
    drehteil(M.eisen, x, 0, zz, [[0, R.h], [.055, R.h], [.055, R.h - .022], [.012, R.h - .034], [.004, R.h - .06]].reverse(), { seg: 20 });
    drehteil(M.messing, x, y, zz, [[.0325, .198], [.0325, .246], [.027, .254], [.012, .262], [.004, .276]], { seg: 20 });
    schatten = true;
  }));

  // ---- Möbel
  const stuhl = (x, zz, winkel, m) => bei(x, 0, zz, winkel, () => { // Lehne liegt bei +z
    m = ton(m, .12); const sitz = [];
    for (const [r, y] of [[0, .424], [.155, .424], [.188, .430], [.199, .440], [.196, .449], [.184, .4535], [.13, .4490], [0, .4465]]) sitz.push([r, y]);
    drehteil(m, 0, 0, 0, sitz, { seg: 24, wellen: 4, tiefe: .035, eben: true });
    const fuss = [];
    for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
      const o = [sx * .135, .43, sz * .13], u = [sx * .195, .0, sz * (sz > 0 ? .215 : .185)], mi = (t) => o.map((q, i) => q + (u[i] - q) * t);
      fuss.push(mi(.52)); rohr(m, [o, mi(.3), mi(.65), u], [.0165, .017, .0145, .0105], { seg: 9 });
    }
    rohr(m, [fuss[0], fuss[1]], .0075, { seg: 6, zu: false }); rohr(m, [fuss[2], fuss[3]], .0075, { seg: 6, zu: false });
    rohr(m, [fuss[0], fuss[2]], .0075, { seg: 6, zu: false }); rohr(m, [fuss[1], fuss[3]], .0075, { seg: 6, zu: false });
    // gebogene Lehne in einem Zug, Kopfholz, fünf Stäbe
    const bogen = (y, r, t) => [Math.sin(t) * r, y, .02 + Math.cos(t) * (r * .93) + (y - .45) * .20];
    const b = []; for (let i = 0; i <= 18; i++) { const t = -1.16 + i / 18 * 2.32, h = 1 - Math.pow(Math.abs(t) / 1.16, 5); b.push(bogen(.452 + .345 * h, .178 + .012 * h, t)); }
    rohr(m, b, .0125, { seg: 9 });
    const k = []; for (let i = 0; i <= 10; i++) { const t = -.74 + i / 10 * 1.48; k.push(bogen(.725, .186, t)); }
    rohr(m, k, .0085, { seg: 8, flach: 3.6, hoch: [0, 1, 0] });
    for (let i = 0; i < 5; i++) { const t = -.62 + i * .31; rohr(m, [bogen(.447, .168, t), bogen(.60, .18, t), bogen(.79, .186, t)], [.0068, .0078, .0060], { seg: 6, zu: false }); }
  });
  const hocker = (x, zz, winkel, m) => bei(x, 0, zz, winkel, () => {
    m = ton(m, .1);
    drehteil(m, 0, 0, 0, [[0, .745], [.14, .745], [.168, .752], [.176, .765], [.170, .778], [.13, .776], [0, .770]], { seg: 24, eben: true });
    const e = [];
    for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const o = [sx * .10, .75, sz * .10], u = [sx * .185, 0, sz * .185], mi = (t) => o.map((q, i) => q + (u[i] - q) * t); e.push([mi(.68), mi(.42)]); rohr(M.eisen, [o, mi(.5), u], .0105, { seg: 8 }); }
    for (const [a, b] of [[0, 1], [1, 3], [3, 2], [2, 0]]) { rohr(M.eisen, [e[a][0], e[b][0]], .008, { seg: 6, zu: false }); }
    rohr(m, [[-.13, .985, .155], [-.075, .990, .178], [0, .992, .186], [.075, .990, .178], [.13, .985, .155]], .010, { seg: 8, flach: 4, hoch: [0, 1, 0] });
    for (const s of [-1, 1]) rohr(M.eisen, [[s * .095, .755, .11], [s * .10, .86, .158], [s * .10, .985, .172]], .0075, { seg: 7 });
  });
  const rund = (x, zz, r, m) => {
    flaeche(m, [x - r + .006, PLATTE, zz + r - .006], [2 * r - .012, 0, 0], [0, 0, -2 * r + .012], .011, { rund: true });
    drehteil(m, x, 0, zz, [[0, PLATTE - .028], [r - .03, PLATTE - .028], [r - .006, PLATTE - .024], [r, PLATTE - .014], [r - .001, PLATTE - .005], [r - .006, PLATTE]], { seg: 56 });
    drehteil(M.guss, x, 0, zz, [[0, .0], [r * .62, .0], [r * .62, .008], [r * .60, .012], [r * .2, .026], [.045, .060], [.032, .085], [.030, .40], [.030, .66], [.05, .69], [r * .55, .716], [r * .55, .722]], { seg: 28 });
  };
  const [tl, tr, tm, tg] = TISCHE;
  rund(tl.x, tl.z, tl.rx, ton(M.eiche, .03)); rund(tr.x, tr.z, tr.rx, ton(M.eiche, .05)); rund(tm.x, tm.z, tm.rx, ton(M.nuss, .05));
  stuhl(tl.x - .44, tl.z - .08, -Math.PI / 2 - .16, M.stuhl); stuhl(tl.x + .40, tl.z - .20, Math.PI / 2 + .42, M.stuhl2);
  stuhl(tr.x - .42, tr.z - .10, -Math.PI / 2 - .30, M.stuhl); stuhl(tr.x + .46, tr.z - .05, Math.PI / 2 + .12, M.stuhl2);
  stuhl(tm.x - .56, tm.z + .20, -Math.PI / 2 + .34, M.stuhl2); stuhl(tm.x + .60, tm.z + .12, Math.PI / 2 - .22, M.stuhl);
  stuhl(tm.x - .30, tm.z - .60, Math.PI - .42, M.stuhl); stuhl(tm.x + .40, tm.z - .54, Math.PI + .62, M.stuhl2);
  // langer Tisch
  flaeche(M.eiche, [tg.x - tg.rx + .006, PLATTE, tg.z + tg.rz - .006], [2 * tg.rx - .012, 0, 0], [0, 0, -2 * tg.rz + .012], .016);
  kasten(M.eiche, tg.x - tg.rx, tg.x + tg.rx, PLATTE - .045, PLATTE - .0004, tg.z - tg.rz, tg.z + tg.rz, { r: .006, teil: .12, faser: 'x' });
  for (const s of [-1, 1]) { const x = tg.x + s * (tg.rx - .22); for (const q of [-1, 1]) kasten(M.eisen, x - .025, x + .025, .02, PLATTE - .045, tg.z + q * .3 - .025, tg.z + q * .3 + .025, { r: .003, teil: .18 }); kasten(M.eisen, x - .025, x + .025, 0, .03, tg.z - .36, tg.z + .36, { r: .003, teil: .18 }); }
  for (let i = 0; i < 3; i++) { stuhl(tg.x - .64 + i * .64 + (w() - .5) * .06, tg.z + .50 + w() * .05, (w() - .5) * .3, i % 2 ? M.stuhl2 : M.stuhl); stuhl(tg.x - .64 + i * .64 + (w() - .5) * .06, tg.z - .50 - w() * .05, Math.PI + (w() - .5) * .3, i % 2 ? M.stuhl : M.stuhl2); }

  // ---- Kleinteile
  const tasse = (x, y, zz, { teller = true, winkel = 0, voll = true, gr = 1, m = M.sprenkel, seg = 20 } = {}) => {
    if (teller) drehteil(m, x, y, zz, [[0, .002], [.045, .002], [.068, .010], [.074, .0135], [.0745, .0155], [.070, .0155], [.045, .008], [0, .0075]], { seg: 28 });
    const g = gr, o = teller ? .0075 : 0;
    drehteil(m, x, y + o, zz, [[0, .003], [.022, 0], [.0245, .003], [.034, .014], [.0405, .032], [.0425, .054], [.0418, .0562], [.0398, .0545], [.0372, .033], [.03, .019]].map(([r, h]) => [r * g, h * g]), { seg });
    if (voll) drehteil(M.kaffee, x, y + o, zz, [[.039 * g, .046 * g], [0, .046 * g]], { seg: 16 });
    bei(x, y + o, zz, winkel, () => rohr(m, [[.039 * g, .046 * g, 0], [.054 * g, .048 * g, 0], [.064 * g, .040 * g, 0], [.062 * g, .027 * g, 0], [.050 * g, .018 * g, 0], [.036 * g, .017 * g, 0]], .0038 * g, { seg: 7, zu: false }));
    if (teller && voll) bei(x, y + .016, zz, winkel + 2.2, () => { rohr(M.stahl, [[-.02, .001, .056], [.03, .002, .054], [.055, .004, .050]], .0016, { seg: 5 }); });
  };
  const becher = (x, y, zz, r = .034, h = .092) => { z = klar; schatten = false; drehteil({ f: [255, 255, 255], s: 0, r: .05 }, x, y, zz, [[0, .002], [r * .86, 0], [r * .9, .004], [r, h], [r * .965, h], [r * .84, .010], [0, .010]], { seg: 24 }); z = innen; schatten = true; };
  const karaffe = (x, y, zz) => { z = klar; schatten = false; drehteil({ f: [255, 255, 255], s: 0, r: .05 }, x, y, zz, [[0, .002], [.044, 0], [.05, .012], [.048, .10], [.036, .15], [.022, .18], [.021, .21], [.028, .235], [.026, .235], [.019, .21], [.02, .18], [.034, .149], [.045, .10], [0, .10]], { seg: 28 }); z = innen; schatten = true; };
  const kerzen = [];
  TISCHE.forEach((t, i) => { // Teelicht im Glas
    const [x, zz] = t.kerze; kerzen.push([x, PLATTE + .035, zz]);
    drehteil(M.porzellan, x, PLATTE, zz, [[.0, .004], [.021, .004], [.021, .017], [.018, .019], [0, .018]], { seg: 16 });
    becher(x, PLATTE, zz, .034, .068);
  });
  tasse(tl.x - .16, PLATTE, tl.z + .06, { winkel: 2.7 }); tasse(tl.x + .15, PLATTE, tl.z - .10, { winkel: .4 });
  bei(tl.x - .06, PLATTE, tl.z - .17, .35, () => { kasten(M.papier, -.07, .07, 0, .0025, -.05, .05, { r: .0006, teil: .2 }); });
  tasse(tr.x + .14, PLATTE, tr.z + .07, { winkel: .9 }); becher(tr.x - .17, PLATTE, tr.z + .02); becher(tr.x + .20, PLATTE, tr.z - .10); karaffe(tr.x + .02, PLATTE, tr.z - .19);
  bei(tr.x - .15, PLATTE, tr.z - .13, -.5, () => { kasten({ ...M.oliv, r: .7 }, -.065, .065, 0, .016, -.09, .09, { r: .002, teil: .1 }); kasten(M.papier, -.062, .063, .002, .0145, -.088, .088, { r: .001, teil: .2 }); });
  // Vase mit Zweigen
  const vase = (x, y, zz, m, h, n) => {
    drehteil(m, x, y, zz, [[0, .002], [.026, 0], [.040, .030], [.042, .055], [.028, .092], [.016, .112], [.019, .124], [.015, .124], [.012, .11], [0, .10]].map(([r, q]) => [r, q]), { seg: 20 });
    for (let i = 0; i < n; i++) {
      const t = w() * 6.28, q = .05 + .09 * w(), H = h * (.75 + .4 * w()), s = [[x, y + .1, zz], [x + Math.cos(t) * q * .35, y + .1 + H * .5, zz + Math.sin(t) * q * .35], [x + Math.cos(t) * q, y + .1 + H, zz + Math.sin(t) * q]];
      rohr(M.dunkelholz, s, [.0022, .0018, .0012], { seg: 4, zu: false });
      for (let k = 0; k < 9; k++) { const f = .35 + .65 * k / 8, a = f < .5 ? 0 : 1, g = f < .5 ? f * 2 : f * 2 - 1; blatt(s[a].map((c, j) => c + (s[a + 1][j] - c) * g), t + (k % 2 ? 1.2 : -1.2) + (w() - .5), .4 + w() * .5, .045 + .02 * w(), .011, ton({ ...M.blatt, f: [104, 112, 78] }, .15)); }
    }
  };
  function blatt(o, richtung, steigung, laenge, breite, m, haengt = .35) {
    // gefaltetes Blatt aus sieben Ecken, ein gemeinsamer Lichtpunkt
    const c = Math.cos(richtung), s = Math.sin(richtung), q = [-s, 0, c], ab = steigung;
    const pt = (t) => { const h = laenge * t; return [o[0] + c * Math.cos(ab) * h, o[1] + Math.sin(ab) * h - haengt * laenge * t * t, o[2] + s * Math.cos(ab) * h]; };
    const N = [-c * Math.sin(ab) + c * haengt * .5, Math.cos(ab), -s * Math.sin(ab) + s * haengt * .5], ln = Math.hypot(...N); N.forEach((v, i) => { N[i] = v / ln; });
    const mitte = pt(.5), P = ort(...mitte); lichtFest = licht.art.length; licht.p.push(...P); licht.n.push(...dreh(...N)); licht.art.push(1);
    const e = (t, b, k) => { const p = pt(t); const n = [N[0] + q[0] * k, N[1], N[2] + q[2] * k], l = Math.hypot(...n); return ecke(m, p[0] + q[0] * b, p[1] + Math.abs(b) * .28, p[2] + q[2] * b, ...n.map((v) => v / l), t * .5, b); };
    const a = e(0, 0, 0), b1 = e(.32, breite, -.35), b2 = e(.32, -breite, .35), m1 = e(.4, 0, 0), c1 = e(.68, breite * .72, -.35), c2 = e(.68, -breite * .72, .35), d = e(1, 0, 0);
    const alt = schatten; schatten = false;
    drei(a, b1, m1); drei(a, m1, b2); drei(b1, c1, m1); drei(b2, m1, c2); drei(c1, d, m1); drei(m1, d, c2);
    schatten = alt; lichtFest = -1;
  }
  drehteil(M.porzellan, tm.x - .12, PLATTE, tm.z - .08, [[0, .001], [.034, 0], [.038, .006], [.038, .08], [.034, .088], [0, .088]], { seg: 20 }); // Zuckerdose
  drehteil(M.stahl, tm.x - .12, PLATTE + .088, tm.z - .08, [[.036, 0], [.036, .012], [.012, .022], [.008, .034], [0, .036]], { seg: 20 });
  tasse(tm.x + .28, PLATTE, tm.z + .10, { winkel: .5 }); tasse(tm.x - .24, PLATTE, tm.z + .20, { winkel: 3.4 }); becher(tm.x + .18, PLATTE, tm.z - .22);
  bei(tm.x - .05, PLATTE, tm.z - .28, .2, () => { kasten(M.nuss, -.06, .06, 0, .02, -.02, .02, { r: .003 }); kasten(M.papier, -.052, .052, .012, .16, -.0015, .0015, { r: .0004, teil: .2 }); });
  vase(tg.x + .25, PLATTE, tg.z - .02, M.ton, .30, 5);
  tasse(tg.x - .66, PLATTE, tg.z + .20, { winkel: 1 }); tasse(tg.x + .62, PLATTE, tg.z + .18, { winkel: 2 }); tasse(tg.x - .1, PLATTE, tg.z - .22, { winkel: 4 });
  drehteil(M.porzellan, tg.x - .32, PLATTE, tg.z + .05, [[0, .002], [.07, .002], [.11, .014], [.112, .018], [.07, .008], [0, .007]], { seg: 28 }); karaffe(tg.x - .15, PLATTE, tg.z + .02); becher(tg.x + .45, PLATTE, tg.z - .12); becher(tg.x - .5, PLATTE, tg.z - .1);

  // ---- Theke rechts mit geweißten Ziegeln
  const tx = 1.42, tz0 = -2.02, tz1 = -2.62;
  wandZ(M.ziegelhell, tz0, tx, R.x1, 0, 1.055, .022); wandX(M.ziegelhell, tx, 0, 1.055, tz0, tz1, -1, .03);
  kasten(M.nuss, tx - .05, R.x1, 1.055, 1.105, tz1 - .02, tz0 + .17, { r: .007, teil: .10, faser: 'x' });
  oben(M.dunkelholz, .9, tx + .02, R.x1, -5.0, tz1, .12);
  kasten(M.dunkelholz, tx + .35, R.x1, 0, .9, -5.0, tz1 - .01, { r: .004, teil: .25 });
  rohr(M.messing, [[tx, .19, tz0 + .13], [2.0, .19, tz0 + .13], [R.x1, .19, tz0 + .13]], .016, { seg: 12 });
  for (const x of [1.62, 2.36]) rohr(M.messing, [[x, .19, tz0 + .13], [x, .19, tz0]], .009, { seg: 8, zu: false });
  hocker(1.66, -1.52, .22, M.stuhl); hocker(2.22, -1.50, -.12, M.stuhl2);
  const TH = 1.105;
  // Kuchenständer mit Gugelhupf
  drehteil(M.porzellan, 1.60, TH, -2.24, [[0, 0], [.06, 0], [.062, .006], [.022, .02], [.016, .06], [.03, .094], [.13, .10], [.14, .108], [.136, .112], [0, .108]], { seg: 36 });
  drehteil({ f: [128, 72, 34], s: S.stein, r: .6 }, 1.60, TH + .108, -2.24, [[.03, 0], [.098, .002], [.112, .024], [.104, .062], [.078, .092], [.052, .096], [.030, .075], [.026, .02]], { seg: 60, wellen: 12, tiefe: .055 });
  for (let i = 0; i < 4; i++) becher(2.42 + (i % 2) * .085, TH, -2.16 - (i >> 1) * .09, .033, .11);
  drehteil(M.stahl, 2.30, TH, -2.10, [[0, 0], [.028, 0], [.032, .01], [.03, .1], [.02, .13], [.008, .15], [0, .155]], { seg: 20 });
  tasse(1.80, TH, -1.98, { winkel: 1.2 });
  // Pflanze im Topf
  const px = 1.99, pz = -2.30;
  drehteil(M.ton, px, TH, pz, [[0, .002], [.085, 0], [.092, .008], [.122, .17], [.130, .175], [.130, .205], [.118, .207], [.112, .18], [0, .178]], { seg: 32 });
  drehteil(M.erde, px, TH, pz, [[.114, .183], [0, .19]], { seg: 16 });
  for (let i = 0; i < 38; i++) {
    const t = i * 2.39996 + w() * .4, aussenW = Math.pow((i + .5) / 38, .7), L = .46 + .42 * (1 - aussenW * .55) + .08 * w(), nei = .12 + aussenW * .95, s = [];
    for (let k = 0; k <= 5; k++) { const f = k / 5, r = Math.sin(nei) * L * f * (.75 + .35 * f), y = Math.cos(nei) * L * f + .10 * f * (1 - f) - .10 * aussenW * f * f; s.push([px + Math.cos(t) * (r + .03), TH + .18 + y, pz + Math.sin(t) * (r + .03) * .72]); }
    rohr(ton({ ...M.dunkelholz, f: [74, 72, 44] }, .1), s, s.map((_, k) => .0055 - k * .0008), { seg: 5, zu: false });
    for (let k = 0; k < 30; k++) {
      const f = .16 + .84 * Math.pow(k / 29, .8), g = f * 5, a = Math.min(4, Math.floor(g)), q = g - a, o = s[a].map((c, j) => c + (s[a + 1][j] - c) * q);
      blatt(o, t + (k % 2 ? 1 : -1) * (.5 + .9 * w()) + (w() - .5) * .5, .55 - .9 * w(), .095 + .065 * w(), .022 + .013 * w(), ton({ ...M.blatt, f: w() > .75 ? [96, 116, 52] : [62, 84, 42] }, .2), .3 + .4 * w());
    }
  }

  // ---- Rückwand: Arbeitstheke, Siebträger, Regale
  const bx0 = -1.0, bx1 = 2.0, bz = -5.66;
  kasten(M.dunkelholz, bx0, bx1, 0, .90, -6.28, bz, { r: .004, teil: .2 });
  for (let i = 0; i < 6; i++) { const a = bx0 + .02 + i * .4967; kasten(ton(M.nuss, .08), a, a + .477, .10, .86, bz - .002, bz + .02, { r: .004, teil: .2, faser: 'y' }); rohr(M.messing, [[a + .16, .80, bz + .045], [a + .32, .80, bz + .045]], .006, { seg: 8 }); }
  oben(M.stein, .945, bx0 - .02, bx1 + .02, -6.29, bz + .035, .03); kasten(M.stein, bx0 - .02, bx1 + .02, .90, .9446, -6.29, bz + .035, { r: .004, teil: .15 });
  const A = .945;
  // Siebträger zweigruppig
  bei(.18, A, -5.95, 0, () => {
    kasten(M.stahl, -.40, .40, .06, .13, -.27, .27, { r: .014, teil: .15 }); kasten(M.eisen, -.36, .36, .128, .134, .02, .26, { r: .001, teil: .15 });
    kasten(M.stahl, -.40, .40, .13, .50, -.27, -.03, { r: .02, teil: .12 }); kasten(M.stahl, -.41, .41, .33, .50, -.27, .20, { r: .03, teil: .12 });
    kasten(M.nuss, -.405, .405, .36, .385, .195, .207, { r: .003, teil: .2 });
    for (const x of [-.17, .17]) {
      drehteil(M.stahl, x, .22, .12, [[0, 0], [.03, 0], [.036, .01], [.036, .05], [.048, .06], [.048, .11]], { seg: 20 });
      rohr(M.dunkelholz, [[x, .245, .15], [x, .243, .22], [x, .238, .30]], [.010, .015, .013], { seg: 9 });
      rohr(M.stahl, [[x - .012, .225, .12], [x - .014, .20, .125], [x - .014, .19, .13]], .005, { seg: 6 });
    }
    for (const s of [-1, 1]) { rohr(M.stahl, [[s * .36, .36, .20], [s * .37, .30, .25], [s * .365, .16, .27]], .005, { seg: 7 }); for (const q of [-.2, .2]) drehteil(M.stahl, s * .34, 0, q, [[.0, 0], [.022, 0], [.022, .06]], { seg: 12 }); }
    for (let i = 0; i < 18; i++) tasse(-.34 + (i % 9) * .085, .50, -.18 + ((i / 9) | 0) * .10, { teller: false, voll: false, winkel: w() * 6, m: M.porzellan, seg: 12, gr: .95 });
    rohr(M.messing, [[-.39, .555, .02], [0, .555, .02], [.39, .555, .02]], .004, { seg: 6 });
  });
  const muehle = (x) => bei(x, A, -5.98, 0, () => {
    kasten(M.eisen, -.085, .085, 0, .30, -.12, .10, { r: .02, teil: .15 }); kasten(M.eisen, -.055, .055, .0, .02, .08, .20, { r: .006 }); drehteil(M.eisen, 0, .30, 0, [[.0, 0], [.07, 0], [.075, .05], [.05, .07]], { seg: 18 });
    drehteil({ ...M.kaffee, f: [78, 48, 30], r: .25 }, 0, .37, 0, [[.045, 0], [.078, .09], [.082, .17], [.078, .175], [0, .18]], { seg: 20 });
  });
  muehle(.72); muehle(.94);
  for (let s = 0; s < 3; s++) for (let i = 0; i < 6 - s; i++) drehteil(M.porzellan, -.78 + s * .19, A + i * .009, -5.92 + (s % 2) * .06, [[0, .001], [.05, .001], [.082, .010], [.083, .0125], [.05, .006], [0, .006]], { seg: 22 });
  // Glocke mit Kuchenstücken und Croissantkorb auf der Theke
  kasten(M.nuss, 1.18, 1.78, A, A + .02, -6.08, -5.78, { r: .005, teil: .15 });
  for (let i = 0; i < 9; i++) bei(1.25 + (i % 5) * .115 + (i > 4 ? .05 : 0), A + .02 + (i > 4 ? .035 : 0), -5.98 + (i > 4 ? .04 : (i % 2) * .09), w() * 3, () => {
    const s = []; for (let k = 0; k <= 8; k++) { const t = -1.2 + k * .3; s.push([Math.sin(t) * .055, .024 + .006 * Math.cos(t * 2), Math.cos(t) * .045 - .03]); }
    rohr({ f: [186, 116, 52], s: S.stein, r: .45 }, s, s.map((_, k) => .007 + .020 * Math.sin(Math.PI * k / 8) * (k % 2 ? 1 : .88)), { seg: 9 });
  });
  // Regalböden mit Unordnung
  const boeden = [1.52, 1.90, 2.28];
  boeden.forEach((y) => { kasten(M.nuss, bx0 + .05, bx1 - .05, y, y + .032, -6.295, -6.05, { r: .004, teil: .11, faser: 'x' }); });
  for (const x of [bx0 + .07, .5, bx1 - .09]) kasten(M.eisen, x, x + .016, 1.52, 2.62, -6.295, -6.275, { r: .002, teil: .3 });
  const flasche = (x, y, zz, m, h, r) => drehteil(m, x, y, zz, [[0, 0], [r, .002], [r, h * .58], [r * .85, h * .66], [r * .38, h * .78], [r * .34, h * .95], [r * .42, h * .955], [r * .42, h], [0, h]], { seg: 14 });
  const dose = (x, y, zz, m, h, r, deckel) => { drehteil(m, x, y, zz, [[0, 0], [r * .97, .001], [r, .006], [r, h - .006], [r * .96, h], [0, h]], { seg: 16 }); if (deckel) drehteil(deckel, x, y + h, zz, [[r * .98, 0], [r * .98, .014], [r * .9, .018], [0, .018]], { seg: 16 }); };
  boeden.forEach((y, e) => {
    let x = bx0 + .13; const Y = y + .032;
    while (x < bx1 - .16) {
      const a = w(), zz = -6.17 + (w() - .5) * .06;
      if (Math.abs(x - .51) < .05) { x += .07; continue; }
      if (a < .22) { const n = 2 + (w() * 3 | 0); for (let i = 0; i < n; i++) { flasche(x, Y, zz + (w() - .5) * .04, ton({ f: [[46, 54, 30], [90, 48, 22], [38, 32, 28], [150, 128, 88]][w() * 4 | 0], s: 0, r: .12 }, .15), .24 + .06 * w(), .033 + .006 * w()); x += .078 + .015 * w(); } x += .03; }
      else if (a < .42) { const n = 2 + (w() * 3 | 0); for (let i = 0; i < n; i++) { const hh = 1 + (w() * 3 | 0); for (let k = 0; k < hh; k++) tasse(x, Y + k * .04, zz, { teller: false, voll: false, winkel: w() * 6, m: ton(w() > .4 ? M.sprenkel : M.porzellan, .06), seg: 14 }); x += .098; } x += .03; }
      else if (a < .60) { const n = 2 + (w() * 2 | 0); for (let i = 0; i < n; i++) { dose(x + .01, Y, zz, ton([{ f: [120, 78, 44], s: 0, r: .3 }, { f: [196, 176, 140], s: 0, r: .5 }, { f: [58, 34, 20], s: S.stein, r: .3 }][w() * 3 | 0], .15), .11 + .07 * w(), .045, w() > .3 ? M.nuss : M.messing); x += .108; } x += .03; }
      else if (a < .74) { const n = 3 + (w() * 4 | 0), kipp = w() > .5; for (let i = 0; i < n; i++) { const b = .014 + .018 * w(), h = .17 + .07 * w(); kasten(ton({ f: [[150, 60, 40], [70, 84, 60], [196, 176, 142], [48, 58, 78], [178, 128, 64]][w() * 5 | 0], s: 0, r: .85 }, .2), x, x + b, Y, Y + h, -6.25, -6.25 + .13 + .03 * w(), { r: .0015, teil: .3 }); x += b + .001; } if (kipp) x += .02; x += .05; }
      else if (a < .88) { for (let i = 0; i < 4 + (w() * 5 | 0); i++) drehteil(ton(M.porzellan, .05), x + .06, Y + i * .012, zz, [[0, .001], [.05, .001], [.088, .015], [.089, .018], [.05, .007], [0, .007]], { seg: 20 }); x += .22; }
      else { vase(x + .05, Y, zz, e % 2 ? M.ton : M.sprenkel, .13, 4); x += .15; }
    }
  });
  // ---- Linke Raumhälfte: Bank, Kissen, Bilder
  kasten(M.nuss, -3.28, -1.2, 0, .40, -6.28, -5.82, { r: .006, teil: .2 }); kasten(M.leder, -3.27, -1.21, .40, .47, -6.26, -5.80, { r: .025, teil: .12 });
  for (let i = 0; i < 4; i++) kasten(ton(M.leder, .06), -3.26 + i * .515, -3.26 + i * .515 + .505, .50, .92, -6.29, -6.20, { r: .025, teil: .12 });
  for (const [x, y, b, h] of [[-2.05, 1.32, .42, .56], [-1.52, 1.40, .30, .40], [-2.62, 1.36, .34, .46]]) { kasten(M.dunkelholz, x - b / 2, x + b / 2, y, y + h, -6.298, -6.27, { r: .003, teil: .2 }); kasten(M.papier, x - b / 2 + .02, x + b / 2 - .02, y + .02, y + h - .02, -6.271, -6.267, { r: .0005, teil: .2 }); kasten(ton(M.oliv, .3), x - b * .22, x + b * .22, y + h * .28, y + h * .72, -6.268, -6.2655, { r: .0005, teil: .2 }); }
  // ---- Strahler an der Decke (kleine helle Augen)
  const strahler = [[-1.24, -2.34, -1.24, .0, -2.72], [-.62, -5.1, -.3, 1.2, -6.3], [.55, -5.1, .5, 1.2, -6.3], [1.6, -5.1, 1.6, 1.2, -6.3], [1.95, -1.75, 1.99, 1.4, -2.30], [2.45, -1.75, 2.6, .6, -2.05], [-1.9, -5.1, -2.05, 1.5, -6.3], [-.2, -3.3, -.2, 0, -4.9]];
  strahler.forEach(([x, zz, ax, ay, az]) => {
    const o = [x, R.h - .30, zz + .11], d = [ax - o[0], ay - o[1], az - o[2]], l = Math.hypot(...d), q = d.map((c) => c / l);
    schatten = false; const p = (t) => o.map((c, j) => c + q[j] * t);
    rohr(M.eisen, [[x, R.h - .2, zz + .11], [x, R.h - .29, zz + .11]], .006, { seg: 6 });
    rohr(M.eisen, [p(-.05), p(.055)], .028, { seg: 14 }); leucht = 1; gruppe = 4; rohr(M.papier, [p(.054), p(.058)], .021, { seg: 14 }); leucht = 0; gruppe = 0; schatten = true;
  });
  // Laterne im Windfang (glimmt hinter der Tür)
  bei(-2.02, 0, -.66, .3, () => {
    for (const y of [[0, .02], [.30, .32]]) kasten(M.eisen, -.085, .085, y[0], y[1], -.085, .085, { r: .003 });
    for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) kasten(M.eisen, a * .076 - .006, a * .076 + .006, .02, .30, b * .076 - .006, b * .076 + .006, { r: .001 });
    leucht = .22; gruppe = 4; drehteil(M.porzellan, 0, .02, 0, [[.035, 0], [.035, .10], [.03, .105], [0, .10]], { seg: 14 }); leucht = 1; drehteil(M.papier, 0, .125, 0, [[0, 0], [.008, .012], [.006, .03], [0, .048]], { seg: 8 }); leucht = 0; gruppe = 0;
  });

  // Lichtquellen für die Vorberechnung. art: 0 Scheibe, 1 Kugel, 2 Strahler, 3 Linie
  const quellen = [];
  lampen.forEach((l) => { quellen.push({ art: 0, g: l.gruppe, p: [l.x, l.y + .005, l.z], d: [0, -1, 0], r: .115, st: 1 }); quellen.push({ art: 1, g: l.gruppe, p: [l.x, l.y + .09, l.z], d: [0, -1, 0], r: .12, st: .24 }); });
  strahler.forEach(([x, zz, ax, ay, az], i) => { const o = [x, R.h - .30, zz + .11], d = [ax - o[0], ay - o[1], az - o[2]], l = Math.hypot(...d); quellen.push({ art: 2, g: 4, p: o.map((c, j) => c + d[j] / l * .06), d: d.map((c) => c / l), r: .02, n: i === 0 ? 26 : i === 7 ? 6 : 14, st: [2.2, .55, .55, .55, 2.0, .6, .8, .35][i] }); });
  quellen.push({ art: 2, g: 4, p: [-1.02, .10, -2.60], d: [-.10, .97, -.12], r: .02, n: 18, st: 1.3 }); // Bodenstrahler am Pfeiler
  boeden.forEach((y, i) => quellen.push({ art: 3, g: 4, p: [bx0 + .1, y - .008, -6.10], q: [bx1 - .1, y - .008, -6.10], d: [0, -1, -.25], st: [.16, .13, .13][i] }));
  quellen.push({ art: 3, g: 4, p: [bx0 + .1, 2.66, -6.12], q: [bx1 - .1, 2.66, -6.12], d: [0, -1, -.3], st: .16 });
  quellen.push({ art: 3, g: 4, p: [tx + .02, 1.045, tz0 + .13], q: [R.x1, 1.045, tz0 + .13], d: [0, -1, -.35], st: .11 });
  quellen.push({ art: 3, g: 4, p: [-1.0, R.h - .225, -3.42], q: [2.6, R.h - .225, -3.42], d: [0, .55, -1], st: .12 });
  quellen.push({ art: 1, g: 4, p: [-2.02, .17, -.66], d: [0, -1, 0], r: .01, st: .22 });
  return { innen, aussen, klar, karten, licht, quellen, lampen, kerzen };
}

// Packt die Lichtkarten aller großen Flächen in ein gemeinsames Bild (zeilenweise, nach Höhe sortiert)
export const KARTE = 768;
export function packe(karten) {
  const alle = [...karten.innen, ...karten.aussen].map((k) => k), reihe = alle.slice().sort((a, b) => b.nv - a.nv);
  let x = 0, y = 0, h = 0;
  for (const k of reihe) { if (x + k.nu > KARTE) { x = 0; y += h; h = 0; } k.x = x; k.y = y; x += k.nu; h = Math.max(h, k.nv); }
  if (y + h > KARTE) throw new Error('Lichtkarte zu klein: ' + (y + h));
  return { hoehe: y + h, alle };
}

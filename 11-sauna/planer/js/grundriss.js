/*
 * Grundriss von oben als SVG: 2D-Ansicht und zugleich Ersatz, wenn der Browser kein WebGL kann.
 * Hat dieselben Umrechnungen wie Raum (projiziere, aufBoden), damit Ziehen in beiden Ansichten gleich funktioniert.
 */
import { grundriss, dreheUndSetze, ofenplatz } from './flaeche.js?v=6';
import { grundmass } from './rechnen.js?v=6';

const RAD = Math.PI / 180;
const zahl = (x) => Math.round(x * 10) / 10;
const pfad = (p) => `M${p.map((q) => `${zahl(q[0])} ${zahl(q[1])}`).join('L')}Z`;

export function schild(x, y, text, klasse = '') {
  const b = text.length * 7.6 + 14;
  return `<g class="schild ${klasse}" transform="translate(${zahl(x)} ${zahl(y)})"><rect x="${-b / 2}" y="-12" width="${b}" height="24" rx="2"/><text y="5">${text}</text></g>`;
}

export class Grundriss {
  constructor(svg) { this.svg = svg; }

  setzeOrt(ort, aufnahme) {
    this.ort = ort;
    this.flaeche = aufnahme.flaeche ?? ort.flaeche;
    this.umfeld = aufnahme.umfeld ?? ort.umfeld;
  }

  /* platz = Rechteck in der Bühne, das frei von Bedienung ist */
  ausschnitt(sw, sh, platz) {
    const x = this.flaeche.punkte.map((p) => p[0]), z = this.flaeche.punkte.map((p) => p[1]);
    const r = 0.75, b = Math.max(...x) - Math.min(...x) + 2 * r, t = Math.max(...z) - Math.min(...z) + 2 * r;
    this.k = Math.min(platz.b / b, platz.h / t);
    this.rahmen = [Math.min(...x) - r, Math.min(...z) - r, Math.max(...x) + r, Math.max(...z) + r];
    this.mx = platz.x + platz.b / 2 - ((Math.max(...x) + Math.min(...x)) / 2) * this.k;
    this.my = platz.y + platz.h / 2 - ((Math.max(...z) + Math.min(...z)) / 2) * this.k;
    this.svg.setAttribute('viewBox', `0 0 ${sw} ${sh}`);
    this.sicht = [sw, sh];
  }

  projiziere([x, , z]) { return [this.mx + x * this.k, this.my + z * this.k]; }
  aufBoden(px, py) { return [(px - this.mx) / this.k, (py - this.my) / this.k]; }

  zeichne({ wahl, lage, passt, sichtbar }) {
    const p2 = (p) => p.map(([x, z]) => this.projiziere([x, 0, z]));
    const teile = ['<defs><pattern id="schraffur" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V8" stroke="currentColor" stroke-width="1.6" opacity=".4"/></pattern></defs>'];
    const [rx, ry] = this.projiziere([this.rahmen[0], 0, this.rahmen[1]]), [sx, sy] = this.projiziere([this.rahmen[2], 0, this.rahmen[3]]);
    teile.push(`<clipPath id="plan-rahmen"><rect x="${zahl(rx)}" y="${zahl(ry)}" width="${zahl(sx - rx)}" height="${zahl(sy - ry)}"/></clipPath><g clip-path="url(#plan-rahmen)">`);
    for (const u of this.umfeld) teile.push(`<path class="plan-umfeld${u.wasser ? ' plan-wasser' : ''}${u.name === 'Wand' ? ' plan-wand' : ''}" d="${pfad(p2(u.punkte))}"/>`);
    teile.push('</g>');
    teile.push(`<path class="plan-frei" d="${pfad(p2(this.flaeche.punkte))}"/>`);
    for (const u of this.umfeld) {
      if (u.name === 'Wand') continue;
      // Beschriftung in den Teil setzen, der in der Bühne zu sehen ist
      const e = p2(u.punkte), x = e.map((q) => q[0]), y = e.map((q) => q[1]);
      const x0 = Math.max(rx, Math.min(...x)), x1 = Math.min(sx, Math.max(...x)), y0 = Math.max(ry, Math.min(...y)), y1 = Math.min(sy, Math.max(...y));
      const lang = u.name.length * 7.8 + 8, hochkant = x1 - x0 < lang;
      if ((hochkant ? y1 - y0 : x1 - x0) < lang || (hochkant ? x1 - x0 : y1 - y0) < 18) continue;
      const cx = zahl((x0 + x1) / 2), cy = zahl((y0 + y1) / 2);
      teile.push(`<text class="plan-name" x="${cx}" y="${cy}"${hochkant ? ` transform="rotate(-90 ${cx} ${cy})"` : ''} dy="5">${u.name}</text>`);
    }
    if (sichtbar) teile.push(this.#sauna(wahl, lage, passt, p2));
    this.svg.innerHTML = teile.join('');
  }

  #sauna({ modell, groesse: g, ofen }, lage, passt, p2) {
    const a = this.ort.wandabstand, riss = grundriss(modell, g);
    const rand = riss.map(([x, z]) => [x * (1 + (2 * a) / g.b), z * (1 + (2 * a) / g.t)]);
    const welt = (p) => p2(dreheUndSetze(p, lage));
    const k = this.k, w = 0.09, x = g.b / 2, z = g.t / 2;
    const innen = riss.map(([px, pz]) => [px * (1 - (2 * w) / g.b), pz * (1 - (2 * w) / g.t)]);
    const rechteck = (x0, z0, x1, z1) => pfad(welt([[x0, z0], [x1, z0], [x1, z1], [x0, z1]]));
    const s = [];
    s.push(`<path class="plan-rand${passt ? '' : ' plan-rand--nein'}" d="${pfad(welt(rand))}"/>`);
    s.push(`<path class="plan-haus" d="${pfad(welt(riss))}"/><path class="plan-innen" d="${pfad(welt(innen))}"/>`);
    const tief = modell === 'infrarot' ? 0.5 : 0.58;
    s.push(`<path class="plan-bank" d="${rechteck(-x + w, -z + w, x - w, -z + w + tief)}"/>`);
    if (modell !== 'infrarot') s.push(`<path class="plan-bank" d="${rechteck(-x + w, -z + w + tief, x - w, -z + w + 0.96)}"/>`);
    if (modell === 'kubus') s.push(`<path class="plan-bank" d="${rechteck(-x + w, -z + w + 0.96, -x + w + 0.46, -z + w + 1.3)}"/>`);
    const platz = ofenplatz(modell, g, ofen);
    if (platz) {
      const [ob, ot] = platz.koerper, latten = platz.latten.slice(0, modell === 'kubus' ? 4 : platz.latten.length / 3);
      for (const [lx, , lz, lb, , lt] of latten) s.push(`<path class="plan-gitter" d="${rechteck(Math.max(w - x, platz.x + lx - lb / 2), platz.z + lz - lt / 2, Math.max(w - x + lt / 40, platz.x + lx + lb / 2), platz.z + lz + lt / 2)}"/>`);
      s.push(`<path class="plan-ofen" d="${rechteck(platz.x - ob / 2, platz.z - ot / 2, platz.x + ob / 2, platz.z + ot / 2)}"/>`);
      if (ofen === 'holz') { const [c] = welt([[platz.x, platz.z]]); s.push(`<circle class="plan-rohr" cx="${zahl(c[0])}" cy="${zahl(c[1])}" r="${zahl(0.09 * k)}"/>`); }
    }
    // Tür: Öffnung und Aufschlag
    const eck = modell === 'eck', d = g.b * 0.46;
    const m = eck ? [x - d / 2, z - d / 2] : { infrarot: [-x + 0.42, z], bio: [0, z], garten: [x - (g.b > 2.5 ? 0.79 : 0.65), z] }[modell] ?? [x - (modell === 'kubus' ? 0.53 : 0.365), z];
    const tw = eck ? Math.PI / 4 : 0, h = { infrarot: 0.32, kubus: 0.33, panorama: 0.335 }[modell] ?? (modell === 'garten' ? 0.39 : 0.35);
    const ab = (u, v) => [m[0] + Math.cos(tw) * u + Math.sin(tw) * v, m[1] - Math.sin(tw) * u + Math.cos(tw) * v];
    const [p0, p1, p3] = welt([ab(-h, 0), ab(h, 0), ab(-h, 2 * h)]);
    const r = zahl(2 * h * k);
    s.push(`<path class="plan-tuer" d="M${p0.map(zahl).join(' ')}L${p3.map(zahl).join(' ')}A${r} ${r} 0 0 0 ${p1.map(zahl).join(' ')}"/><path class="plan-glas" d="M${p0.map(zahl).join(' ')}L${p1.map(zahl).join(' ')}"/>`);
    const [mitte] = welt([[0, modell === 'infrarot' ? 0 : -z + 0.42]]);
    s.push(schild(...mitte, grundmass(g)));
    return s.join('');
  }
}

/* Vorderansicht als Zeichnung, Ersatz für die 3D-Nahansicht */
export function vorderansicht({ modell, groesse: g, ofen }, farbe) {
  const k = 100, b = g.b * k, h = g.h * k, rohr = ofen === 'holz' ? 55 : 0;
  const li = { garten: b > 250 ? 62 : 26, kubus: 20, infrarot: 12, eck: 36, bio: 6, panorama: 3 }[modell];
  const re = { garten: b > 250 ? 40 : 26, kubus: 20, infrarot: 12, eck: 36, bio: 6, panorama: 3 }[modell];
  const dach = 14, s = [];
  s.push(`<rect x="0" y="${dach}" width="${b}" height="${h - dach}" fill="${farbe.grund}"/>`);
  for (let i = 1; i < b / 13; i++) s.push(`<path d="M${i * 13} ${dach}V${h}" stroke="${farbe.dunkel}" stroke-width="1"/>`);
  s.push(`<rect x="${li}" y="${dach + 14}" width="${b - li - re}" height="${h - dach - 20}" fill="#e2bd86" stroke="#232224" stroke-width="3"/>`);
  for (const y of [h - 98, h - 54]) s.push(`<rect x="${li + 2}" y="${y}" width="${b - li - re - 4}" height="8" fill="#b98d58"/>`);
  if (ofen === 'infrarot') for (let i = 0; i < 3; i++) s.push(`<rect x="${li + ((b - li - re) * (i + 0.5)) / 3 - 14}" y="${dach + 26}" width="28" height="68" fill="#2b2626"/>`);
  else {   // Ofen steht hinter der Front: von vorn sieht man, was die Öffnung freigibt
    const { x, koerper: [ob, , oh], gitter, latten } = ofenplatz(modell, g, ofen), m = (x + g.b / 2) * k, u = h - 7, o = u - oh * k, glas = `vorn-${modell}-${b}-${ofen}`;
    s.push('<clipPath id="' + glas + '"><path d="' + `M${li + 2} ${-rohr - 8}H${b - re - 2}V${h - 6}H${li + 2}Z` + '"/></clipPath><g clip-path="url(#' + glas + ')">');
    if (ofen === 'holz') s.push(`<rect x="${m - 7}" y="${dach}" width="14" height="${o + 10 - dach}" fill="#343235"/>`);
    s.push(`<rect x="${m - ob * 50}" y="${o + 6}" width="${ob * k}" height="${oh * k - 6}" fill="#232224"/><path d="M${m - ob * 46} ${o + 7}l${ob * 12} -6l${ob * 14} 2l${ob * 16} -4l${ob * 18} 3l${ob * 20} -2l${ob * 12} 7z" fill="#77736f"/>`);
    if (modell === 'kubus') for (const [, y] of latten.filter((_, i) => i % 4 === 0)) s.push(`<rect x="${m + gitter[0] * k}" y="${u - y * k - 3.3}" width="${(gitter[2] - gitter[0]) * k}" height="6.6" fill="#5f3a24"/>`);
    else if (ofen !== 'holz' && m + ob * 50 > li + 6) for (const [lx, y, , sx, , sz] of latten) if (sz > sx) s.push(`<rect x="${m + (lx - sx / 2) * k}" y="${u - y * k - 2.5}" width="2.6" height="5" fill="#8a6438"/>`);
    s.push('</g>');
    if (ofen === 'holz') s.push(`<rect x="${m - 6.5}" y="${-rohr}" width="13" height="${rohr + 1}" fill="#343235"/>`);
  }
  s.push(`<path d="M${b - re - (modell === 'kubus' ? 66 : 68)} ${dach + 14}V${h - 6}" stroke="#232224" stroke-width="3"/><path d="M${b - re - 60} ${h / 2 - 20}v70" stroke="#8d8b88" stroke-width="4"/>`);
  s.push(`<rect x="-6" y="0" width="${b + 12}" height="${dach}" fill="#343235"/>`);
  return `<svg viewBox="-14 ${-rohr - 8} ${b + 28} ${h + rohr + 16}" role="img" aria-label="Vorderansicht der Sauna">${s.join('')}</svg>`;
}

export function ofenZeichnung(art) {
  const k = {
    elektro: '<rect x="28" y="44" width="64" height="88" rx="6" fill="#343235"/><path d="M30 44q8-16 18-6q9-15 20-3q10-12 22 9z" fill="#77736f"/><path d="M42 66h36M42 76h36M42 86h36M42 96h36" stroke="#1c1b1d" stroke-width="2"/>',
    holz: '<rect x="52" y="0" width="16" height="50" fill="#232224"/><rect x="28" y="50" width="64" height="78" rx="6" fill="#343235"/><rect x="40" y="72" width="40" height="32" fill="#d9682a"/><path d="M34 128v8M86 128v8" stroke="#1c1b1d" stroke-width="5"/>',
    infrarot: '<rect x="38" y="16" width="44" height="118" fill="#343235"/><path d="M44 28h32M44 40h32M44 52h32M44 64h32M44 76h32M44 88h32M44 100h32M44 112h32M44 124h32" stroke="#6b2a1a" stroke-width="3"/>',
  };
  return `<svg viewBox="0 0 120 140" aria-hidden="true">${k[art]}</svg>`;
}

/* konvexe Hülle, für Trefferfläche und Fokusrahmen */
export function huelle(p) {
  const s = [...p].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const kreuz = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const halb = (l) => l.reduce((h, q) => {
    while (h.length > 1 && kreuz(h[h.length - 2], h[h.length - 1], q) <= 0) h.pop();
    h.push(q);
    return h;
  }, []);
  const u = halb(s), o = halb([...s].reverse());
  return [...u.slice(0, -1), ...o.slice(0, -1)];
}
export { pfad, RAD };

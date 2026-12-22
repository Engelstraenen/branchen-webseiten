/* Zeichnet Brauen Härchen für Härchen. Koordinaten: Startbild 3584×2016. */
(() => {
  const ANKER = { l: [[2232, 566], [2100, 536], [1925, 478], [1812, 598]], r: [[2464, 558], [2600, 520], [2775, 462], [2920, 578]] };
  // Bogenhöhe, Dicke, Länge
  const FORM = {
    natur: { name: 'Natürlich', bogen: 0, dick: 1, lang: 1 },
    weich: { name: 'Weicher Bogen', bogen: 14, dick: .9, lang: 1 },
    hoch: { name: 'Hoher Bogen', bogen: 34, dick: .82, lang: .98 },
    gerade: { name: 'Gerade', bogen: -30, dick: 1.04, lang: .93 },
    voll: { name: 'Voll', bogen: 6, dick: 1.32, lang: 1.03 },
  };
  const FARBE = { espresso: ['Espresso', '#33231c'], mokka: ['Mokka', '#4a3226'], kastanie: ['Kastanie', '#67402b'], haselnuss: ['Haselnuss', '#7d5a3f'], taupe: ['Taupe', '#65574e'], asche: ['Asche', '#49433f'] };
  const zufall = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
  const bez = (p, t) => { const u = 1 - t, k = i => u * u * u * p[0][i] + 3 * u * u * t * p[1][i] + 3 * u * t * t * p[2][i] + t * t * t * p[3][i]; return [k(0), k(1)]; };
  function linie(seite, f) {
    const [a, b, c, d] = ANKER[seite], F = FORM[f];
    const end = [a[0] + (d[0] - a[0]) * F.lang, d[1] + (f === 'gerade' ? -34 : 0)];
    return [a, [b[0], b[1] - F.bogen * .45], [c[0], c[1] - F.bogen * 1.25], end];
  }
  function dicke(t, F) { const auf = Math.min(1, .72 + t * 1.6), ab = t < .5 ? 1 : 1 - Math.pow((t - .5) / .5, 1.35) * .9; return 43 * F.dick * auf * ab; }
  function male(ctx, o) {
    const F = FORM[o.form], farbe = FARBE[o.farbe] ? FARBE[o.farbe][1] : o.farbe, stark = o.stark ?? 1, puder = o.technik === 'powder';
    ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = ctx.fillStyle = farbe;
    for (const s of o.seiten || ['l', 'r']) {
      const P = linie(s, o.form), v = s === 'l' ? -1 : 1, r = zufall(s === 'l' ? 4711 : 1213);
      if (puder || o.schatten) {
        ctx.save(); ctx.filter = 'blur(7px)'; ctx.globalAlpha = (puder ? .62 : .2) * stark; ctx.beginPath();
        const o1 = [], u1 = [];
        for (let i = 0; i <= 40; i++) { const t = i / 40, [x, y] = bez(P, t), h = dicke(t, F) * .92; o1.push([x, y - h * .9]); u1.unshift([x, y + h * .9]); }
        [...o1, ...u1].forEach((q, i) => i ? ctx.lineTo(...q) : ctx.moveTo(...q)); ctx.fill(); ctx.restore();
      }
      const n = puder ? 1500 : 330;
      for (let i = 0; i < n; i++) {
        const t = Math.pow(r(), .92), q = r() * 2 - 1, [x, y] = bez(P, t), h = dicke(t, F);
        if (puder) { ctx.globalAlpha = (.12 + .3 * r()) * stark * Math.min(1, .25 + t * 2.4); ctx.beginPath(); ctx.arc(x + (r() - .5) * 9, y + q * h, .8 + r() * 1.5, 0, 7); ctx.fill(); continue; }
        // Kopf der Braue wächst nach oben, die Spitze nach außen; oben fallen die Härchen, unten steigen sie
        const steil = Math.max(0, 1 - t * 2.6), [x2, y2] = bez(P, Math.min(1, t + .03)), [x1, y1] = bez(P, Math.max(0, t - .03));
        let w = Math.atan2(y2 - y1, Math.abs(x2 - x1)); w += -1.25 * steil + (1 - steil) * (q > 0 ? -.42 : .3) * Math.abs(q) - .12;
        const L = (30 + 26 * r()) * (1 - .35 * t), k = (r() - .5) * 7, sx = x + (r() - .5) * 6, sy = y + q * h * .92;
        ctx.globalAlpha = (.42 + .45 * r()) * stark * Math.min(1, .45 + t * 3); ctx.lineWidth = 1.5 + 1.5 * r() * (1 - .4 * t);
        ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(sx + v * Math.cos(w) * L * .5, sy + Math.sin(w) * L * .5 + k, sx + v * Math.cos(w * .8) * L, sy + Math.sin(w * .8) * L); ctx.stroke();
      }
    }
    ctx.restore();
  }
  function symbol(f) { // kleine Formansicht für die Auswahl
    const F = FORM[f], P = linie('r', f), o = [], u = [];
    for (let i = 0; i <= 24; i++) { const t = i / 24, [x, y] = bez(P, t), h = dicke(t, F) * .85; o.push([x, y - h]); u.unshift([x, y + h]); }
    return `<svg viewBox="2430 380 530 250" aria-hidden="true"><path fill="#4a3226" d="M${[...o, ...u].map(q => q.map(Math.round)).join('L')}Z"/></svg>`;
  }
  window.Brauen = { male, symbol, FORM, FARBE };
})();

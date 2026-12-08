/* Pizza Point – Scrollytelling nach Storyboard PZ2B (Panels 01–09).
   Essen = freigestellte KI-Filme (Bildfolgen mit Alpha), Hintergrund/Blöcke/Typo = Code.
   Konfiguration kommt aus story-data.js (window.PP_STORY). Ohne Daten bleibt #story leer. */
(function () {
  const S = window.PP_STORY; const host = document.getElementById('story'); if (S && host) host.dataset.mask = S.mask || 'c'; document.querySelectorAll('.sv-pick a').forEach(a => { if (a.textContent === window.PP_STORY_KEY) a.setAttribute('aria-current', 'true'); });
  if (!S || !host) return;
  const mob = () => innerWidth < 768;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  /* Aufbau: eine hohe Strecke, darin eine klebende Bühne */
  host.innerHTML = '<div class="st-stage"><div class="st-bg"></div><div class="st-blk b1"></div><div class="st-blk b2"></div>' +
    '<canvas class="st-cv"></canvas><div class="st-full"></div><div class="st-txt"></div><div class="st-num"></div>' +
    '<div class="st-prog"><i></i></div></div>';
  const stage = host.querySelector('.st-stage'), cv = host.querySelector('.st-cv'), cx = cv.getContext('2d');
  const txt = host.querySelector('.st-txt'), num = host.querySelector('.st-num'), full = host.querySelector('.st-full');
  const prog = host.querySelector('.st-prog i');
  const steps = S.steps; // [{len, seq, from, to, full, bg, b1, b2, n, h, p, cta, lbl}]
  const total = steps.reduce((a, s) => a + s.len, 0);
  host.style.height = 'calc(' + total + ' * 100svh)';

  /* Bildfolgen: je Film eigener Ordner, Desktop/Handy getrennt, nur Nachbarn im Speicher */
  const seqs = {};
  /* Laden: zuerst grob (jedes 16. Bild), dann feiner; Fenster um die aktuelle Stelle hat Vorrang.
     Gezeigt wird immer das nächstliegende fertige Bild, nie eine leere Bühne. */
  function seqOf(id) {
    if (seqs[id]) return seqs[id];
    const d = S.seqs[id]; const dir = (mob() ? d.m : d.d); const n = d.n;
    const imgs = new Array(n), st = new Uint8Array(n), order = [], seen = new Uint8Array(n);
    for (const step of [24, 12, 6, 3, 1]) for (let k = 0; k < n; k += step) if (!seen[k]) { seen[k] = 1; order.push(k); }
    let cur = 0, oi = 0, active = 0;
    const pick = () => {
      for (let r = 0; r <= 14; r++) { if (cur + r < n && !st[cur + r]) return cur + r; if (r && cur - r >= 0 && !st[cur - r]) return cur - r; }
      while (oi < order.length) { const k = order[oi++]; if (!st[k]) return k; }
      return -1;
    };
    const pump = () => {
      while (active < 6) {
        const k = pick(); if (k < 0) return; st[k] = 1; active++;
        const im = new Image(); im.decoding = 'async';
        im.onload = im.onerror = () => { active--; st[k] = 2; if (im.naturalWidth) { imgs[k] = im; last = -1; } pump(); };
        im.src = dir + String(k + 1).padStart(4, '0') + '.webp?v=' + S.v;
      }
    };
    return (seqs[id] = { d, dir, imgs, get(i) {
      i = clamp(Math.round(i), 0, n - 1); cur = i; pump();
      if (imgs[i]) return imgs[i];
      for (let r = 1; r < n; r++) { if (i - r >= 0 && imgs[i - r]) return imgs[i - r]; if (i + r < n && imgs[i + r]) return imgs[i + r]; }
      return null;
    } });
  }

  /* Texte je Schritt */
  txt.innerHTML = steps.map((s, i) => s.h ? '<div class="st-t" data-i="' + i + '"><p class="eyebrow">' + (s.eb || '') + '</p><h2>' + s.h + '</h2>' + (s.p ? '<p>' + s.p + '</p>' : '') +
    (s.cta ? '<a class="btn" href="' + s.cta[1] + '">' + s.cta[0] + '</a>' : '') + (s.lbl ? '<ol class="st-lbl">' + s.lbl.map(l => '<li>' + l + '</li>').join('') + '</ol>' : '') + '</div>' : '').join('');
  const tEls = [...txt.children];

  let W = 0, H = 0, dpr = 1;
  function size() { dpr = Math.min(2, devicePixelRatio || 1); W = stage.clientWidth; H = stage.clientHeight; cv.width = W * dpr; cv.height = H * dpr; }
  addEventListener('resize', size); size();

  /* Schnitt-Blitz im Code: genau so viele Lichtlinien wie Schnitte (f.a = Winkel in der Pizza-Ebene),
     Ellipse der Pizza-Oberfläche in Bildanteilen (cx, cy, rx, ry), sichtbar zwischen f.at[0] und f.at[1] des Schritts. */
  function flash(f, t, x0, y0, w, h) {
    const k = (t - f.at[0]) / (f.at[1] - f.at[0]); if (k <= 0 || k >= 1) return;
    const env = Math.sin(Math.PI * k), grow = Math.min(1, k * 2.4);
    const cX = (x0 + f.cx * w) * dpr, cY = (y0 + f.cy * h) * dpr, rX = f.rx * w * dpr * 1.9 * grow, rY = f.ry * h * dpr * 1.9 * grow;
    cx.save(); cx.globalCompositeOperation = 'lighter'; cx.lineCap = 'round';
    for (const deg of f.a) {
      const a = deg * Math.PI / 180, dx = Math.cos(a) * rX, dy = Math.sin(a) * rY;
      const g = cx.createLinearGradient(cX - dx, cY - dy, cX + dx, cY + dy);
      g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.5, 'rgba(255,250,235,' + env + ')'); g.addColorStop(1, 'rgba(255,255,255,0)');
      cx.strokeStyle = g; cx.shadowColor = 'rgba(255,240,210,' + env + ')'; cx.shadowBlur = 14 * dpr;
      cx.lineWidth = 2.2 * dpr; cx.beginPath(); cx.moveTo(cX - dx, cY - dy); cx.lineTo(cX + dx, cY + dy); cx.stroke();
    }
    const r = cx.createRadialGradient(cX, cY, 0, cX, cY, 26 * dpr); r.addColorStop(0, 'rgba(255,255,255,' + env + ')'); r.addColorStop(1, 'rgba(255,255,255,0)');
    cx.fillStyle = r; cx.beginPath(); cx.arc(cX, cY, 26 * dpr, 0, 7); cx.fill(); cx.restore();
  }

  /* Filme mit wechselndem Hintergrund (S.filmBg): Seitenfarbe folgt dem Rand des aktuellen Bildes, damit kein Kasten sichtbar wird. */
  const bgc = document.createElement('canvas'); bgc.width = bgc.height = 8; const bgx = bgc.getContext('2d', { willReadFrequently: true });
  const bgOf = im => { if (im._bg) return im._bg; bgx.drawImage(im, 0, 0, 8, 8); const d = bgx.getImageData(0, 0, 8, 8).data; let r = 0, g = 0, b = 0, n = 0;
    for (let i = 0; i < 64; i++) { const x = i % 8, y = i >> 3; if (x && x < 7 && y < 7) continue; r += d[i * 4]; g += d[i * 4 + 1]; b += d[i * 4 + 2]; n++; }
    return (im._bg = 'rgb(' + (r / n | 0) + ',' + (g / n | 0) + ',' + (b / n | 0) + ')'); };
  if (S && S.filmBg) stage.style.transition = 'none';
  let last = -1, resized = false;
  addEventListener('resize', () => { resized = true; });
  function frame() {
    const r = host.getBoundingClientRect(); const vh = stage.clientHeight || innerHeight;
    const y = clamp(-r.top / vh, 0, total - 1e-4);
    if (Math.abs(y - last) < 1e-4 && !resized) return requestAnimationFrame(frame);
    resized = false;
    last = y;
    let acc = 0, si = 0; while (si < steps.length - 1 && y >= acc + steps[si].len) acc += steps[si++].len;
    const s = steps[si], t = clamp((y - acc) / s.len, 0, 1);
    prog.style.transform = 'scaleX(' + (y / total) + ')';
    stage.style.setProperty('--bg', s.bg || '#f7f5ef');
    // Blöcke: Ziel-Rechtecke je Schritt in % (x,y,w,h), weich zwischen den Schritten
    ['b1', 'b2'].forEach(b => {
      const a = (steps[si - 1] && steps[si - 1][b]) || s[b] || [100, 0, 0, 100], z = s[b] || [100, 0, 0, 100];
      const k = ease(clamp(t * 2.2, 0, 1)); const v = a.map((q, j) => q + (z[j] - q) * k);
      const el = host.querySelector('.st-blk.' + b); el.style.left = v[0] + '%'; el.style.top = v[1] + '%'; el.style.width = v[2] + '%'; el.style.height = v[3] + '%';
    });
    // Film zeichnen
    cx.clearRect(0, 0, cv.width, cv.height);
    full.style.opacity = s.full ? 1 : 0;
    if (s.seq) {
      const q = seqOf(s.seq); const f = s.from + (s.to - s.from) * t; const im = q.get(f);
      for (const o of steps) if (o.seq && o !== s && Math.abs(steps.indexOf(o) - si) === 1) seqOf(o.seq).get(o.from);
      if (!im) last = -1; // Bild noch nicht geladen: nächsten Frame erneut zeichnen
      if (im) {
        if (S.filmBg) stage.style.setProperty('--bg', bgOf(im));
        const box = mob() ? (s.boxM || q.d.boxM || [0.5, 0.42, 1.25]) : (s.boxD || q.d.boxD || [0.62, 0.5, 0.95]);
        if (s.full || (S.fullD && !mob())) { const sc = Math.max(W / im.naturalWidth, H / im.naturalHeight); const w = im.naturalWidth * sc, h = im.naturalHeight * sc; cx.drawImage(im, (W - w) * box[0] * dpr, (H - h) * .5 * dpr, w * dpr, h * dpr);
          if (S.fullD && !s.full) { const c = bgOf(im).replace('rgb(', 'rgba(').replace(')', ','), g = cx.createLinearGradient(0, 0, W * .6 * dpr, 0); g.addColorStop(0, c + '.92)'); g.addColorStop(.55, c + '.6)'); g.addColorStop(1, c + '0)'); cx.fillStyle = g; cx.fillRect(0, 0, W * .6 * dpr, H * dpr); } }
        else { const sc = Math.min(W * box[2] / im.naturalWidth, H * box[2] * 1.1 / im.naturalHeight); const w = im.naturalWidth * sc, h = im.naturalHeight * sc; const x0 = W * box[0] - w / 2, y0 = H * box[1] - h / 2; cx.drawImage(im, x0 * dpr, y0 * dpr, w * dpr, h * dpr); if (s.flash) flash(s.flash, t, x0, y0, w, h); }
      }
    }
    tEls.forEach(e => { const on = +e.dataset.i === si && (si === 0 || t > .08) && (si === steps.length - 1 || t < .94); e.classList.toggle('on', on); });
    num.textContent = s.n || ''; num.style.color = s.numC || '';
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();

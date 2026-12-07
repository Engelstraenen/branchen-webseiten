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
  function seqOf(id) {
    if (seqs[id]) return seqs[id];
    const d = S.seqs[id]; const dir = (mob() ? d.m : d.d);
    const imgs = new Array(d.n);
    return (seqs[id] = { d, dir, imgs, get(i) {
      i = clamp(Math.round(i), 0, d.n - 1);
      for (let k = i - 6; k <= i + 18; k++) if (k >= 0 && k < d.n && !imgs[k]) { const im = new Image(); im.decoding = 'async'; im.src = dir + String(k + 1).padStart(4, '0') + '.webp?v=' + S.v; imgs[k] = im; }
      for (let k = i; k >= 0; k--) if (imgs[k] && imgs[k].complete && imgs[k].naturalWidth) return imgs[k];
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
        const box = mob() ? (s.boxM || q.d.boxM || [0.5, 0.42, 1.25]) : (s.boxD || q.d.boxD || [0.62, 0.5, 0.95]);
        if (s.full) { const sc = Math.max(W / im.naturalWidth, H / im.naturalHeight); const w = im.naturalWidth * sc, h = im.naturalHeight * sc; cx.drawImage(im, (W - w) * box[0] * dpr, (H - h) * .5 * dpr, w * dpr, h * dpr); }
        else { const sc = Math.min(W * box[2] / im.naturalWidth, H * box[2] * 1.1 / im.naturalHeight); const w = im.naturalWidth * sc, h = im.naturalHeight * sc; cx.drawImage(im, (W * box[0] - w / 2) * dpr, (H * box[1] - h / 2) * dpr, w * dpr, h * dpr); }
      }
    }
    tEls.forEach(e => { const on = +e.dataset.i === si && (si === 0 || t > .08) && (si === steps.length - 1 || t < .94); e.classList.toggle('on', on); });
    num.textContent = s.n || ''; num.style.color = s.numC || '';
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();

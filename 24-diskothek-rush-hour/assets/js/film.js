/* Scroll-Film: eine Kette von Clips (letztes Bild = erstes Bild des nächsten), komplett als Blob vorgeladen.
   Daten: <script type="application/json" id="film-data">{"clips":[{"d":..,"m":..,"p":..,"pm":..}], "stills":[..]}</script> */
window.RHFilm = (() => {
  const el = document.getElementById('film');
  const cfg = JSON.parse((document.getElementById('film-data') || {}).textContent || '{"clips":[],"stills":[]}');
  const mobile = matchMedia('(max-width: 767px) and (orientation: portrait)').matches;
  const vids = [], stills = [];
  let total = 0, cur = -1, wantT = 0, loaded = 0;
  const bar = document.createElement('div'); bar.className = 'film__load';
  if (el) el.parentElement.appendChild(bar);

  /* Standbilder (Fallback, solange der Film lädt, und für Stationen ohne Film) */
  (cfg.stills || []).forEach((s, i) => {
    if (!s) { stills.push(null); return; }
    const img = new Image(); img.alt = ''; img.decoding = 'async';
    img.src = mobile && s.m ? s.m : s.d; if (i === 0) { img.fetchPriority = 'high'; img.classList.add('is-on'); } else img.loading = 'lazy';
    el.appendChild(img); stills.push(img);
  });

  /* Clips */
  cfg.clips.forEach((c, i) => {
    const v = document.createElement('video');
    v.muted = true; v.playsInline = true; v.preload = 'none'; v.setAttribute('muted', ''); v.setAttribute('playsinline', '');
    v.poster = mobile && c.pm ? c.pm : c.p; v.dataset.i = i;
    v.dur = c.dur; v.start = total; total += c.dur;
    el.appendChild(v); vids.push(v);
  });

  async function loadAll() {
    const order = [...vids];
    for (const v of order) {
      const c = cfg.clips[v.dataset.i];
      try {
        const res = await fetch(mobile ? c.m : c.d);
        const len = +res.headers.get('content-length') || 0; const rd = res.body.getReader(); const parts = []; let got = 0;
        for (;;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); got += value.length;
          if (len) bar.style.setProperty('--l', (loaded + got / len) / vids.length); }
        v.src = URL.createObjectURL(new Blob(parts, { type: 'video/mp4' }));
        v.load(); loaded++; bar.style.setProperty('--l', loaded / vids.length);
        v.ready = true; if (+v.dataset.i === cur) show(cur, true);
      } catch (_) { /* Standbild bleibt stehen */ }
    }
    bar.style.opacity = 0;
  }
  if (vids.length) { if ('requestIdleCallback' in window) requestIdleCallback(loadAll, { timeout: 600 }); else setTimeout(loadAll, 200); }

  function show(i, force) {
    if (i === cur && !force) return;
    cur = i;
    vids.forEach((v, k) => v.classList.toggle('is-on', k === i && v.ready));
  }
  let raf = 0;
  function apply() {
    raf = 0;
    if (!vids.length) return;
    let i = vids.findIndex((v) => wantT < v.start + v.dur); if (i < 0) i = vids.length - 1;
    const v = vids[i]; show(i);
    if (v.ready) { const t = Math.min(v.dur - .04, Math.max(0, wantT - v.start)); if (Math.abs(v.currentTime - t) > .03) v.currentTime = t; }
  }

  return {
    /* p = 0..1 über die ganze Nacht, st = aktive Station */
    set(p, st) {
      if (stills.length) { const s = stills[st] ? st : stills.slice(0, st + 1).map((x, k) => x ? k : -1).filter((k) => k >= 0).pop();
        stills.forEach((img, k) => img && img.classList.toggle('is-on', k === s && !(vids[cur] && vids[cur].ready))); }
      wantT = p * total; if (!raf) raf = requestAnimationFrame(apply);
    },
    get hasFilm() { return vids.length > 0; },
  };
})();

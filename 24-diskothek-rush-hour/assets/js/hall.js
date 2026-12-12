/* Hallen-Unterseite: Scroll steuert Kamerafahrt (RHFilm) und Stationen, Minikarte springt */
(() => {
  const stage = document.querySelector('.hstage');
  if (!stage) return;
  const track = stage.querySelector('.hstage__track');
  const cards = [...stage.querySelectorAll('.hs')];
  const dots = [...stage.querySelectorAll('.mini button')];
  const walls = [...stage.querySelectorAll('.wall')];
  const n = cards.length;
  let cur = -1;

  const range = () => {
    const top = track.getBoundingClientRect().top + scrollY;
    return { top, len: Math.max(1, track.offsetHeight - innerHeight) };
  };
  const setSt = i => {
    if (i === cur) return;
    cur = i;
    cards.forEach((c, k) => { const on = k === i; c.classList.toggle('is-on', on); c.toggleAttribute('inert', !on); });
    walls.forEach(w => w.classList.toggle('is-on', +w.dataset.i === i));
    dots.forEach((d, k) => { d.classList.toggle('is-on', k === i); d.setAttribute('aria-current', k === i ? 'step' : 'false'); });
  };
  const update = () => {
    const { top, len } = range();
    const p = Math.min(1, Math.max(0, (scrollY - top) / len));
    setSt(Math.min(n - 1, Math.floor(p * n)));
    if (window.RHFilm) RHFilm.set(p, cur);
  };
  dots.forEach((d, k) => d.addEventListener('click', () => {
    const { top, len } = range();
    scrollTo({ top: top + len * (k + .5) / n, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }));
  // Anker (#og) auf die passende Station legen
  const jump = () => {
    const id = location.hash.slice(1);
    const k = cards.findIndex(c => c.id === id);
    if (k < 0) return;
    const { top, len } = range();
    scrollTo(0, top + len * (k + .5) / n);
  };
  let raf = 0;
  addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; update(); }); }, { passive: true });
  addEventListener('resize', update);
  addEventListener('hashchange', jump);
  update(); jump();
})();

/* Hallen-Akzent: Rahmen zeichnet sich bei jedem Stationswechsel, Partikel in der Akzentfarbe */
(() => {
  const hx = document.querySelector('.hx'); if (!hx) return;
  const main = document.querySelector('.hall');
  const css = getComputedStyle(main);
  const c1 = css.getPropertyValue('--hx').trim(), c2 = (css.getPropertyValue('--hx2') || c1).trim() || c1;
  const kind = (main.className.match(/hall--([\w-]+)/) || [])[1];
  // Rahmen neu zeichnen, wenn eine Station aktiv wird
  let last = -1;
  new MutationObserver(() => {
    const on = document.querySelector('.hs.is-on'); const i = on ? +on.dataset.i : -1;
    if (i === last) return; last = i;
    hx.classList.remove('is-draw'); void hx.offsetWidth; hx.classList.add('is-draw');
  }).observe(document.querySelector('.hstage'), { subtree: true, attributes: true, attributeFilter: ['class'] });
  hx.classList.add('is-draw');
  // Partikel: Gold = funkelnde Rauten, Arena = aufsteigende Blasen (Quallen-Lounge), Luxor = treibender Sand, Latino = Glut
  const cv = hx.querySelector('.hx__dust'), ctx = cv.getContext('2d');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const N = innerWidth < 768 ? 26 : 54;
  let W = 0, H = 0, dpr = Math.min(devicePixelRatio || 1, 2), ps = [], run = false;
  const size = () => { W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
  const mk = (y) => ({ x: Math.random() * W, y: y ?? Math.random() * H, r: .6 + Math.random() * 2.2, v: .15 + Math.random() * .5, ph: Math.random() * 6.28, c: Math.random() < .5 ? c1 : c2 });
  size(); ps = Array.from({ length: N }, () => mk());
  addEventListener('resize', size);
  const draw = (t) => {
    ctx.clearRect(0, 0, W, H);
    for (const p of ps) {
      const tw = .35 + .65 * Math.abs(Math.sin(t / 900 + p.ph));
      ctx.globalAlpha = tw * .8; ctx.fillStyle = p.c; ctx.strokeStyle = p.c;
      if (kind === 'golden-club') { // Funkeln
        const s = p.r * 2.2 * tw; ctx.beginPath(); ctx.moveTo(p.x, p.y - s); ctx.lineTo(p.x + s * .32, p.y); ctx.lineTo(p.x, p.y + s); ctx.lineTo(p.x - s * .32, p.y); ctx.closePath(); ctx.fill();
        ctx.beginPath(); ctx.moveTo(p.x - s, p.y); ctx.lineTo(p.x + s, p.y); ctx.lineWidth = .6; ctx.stroke();
        p.y -= p.v * .25; p.x += Math.sin(t / 2000 + p.ph) * .15;
      } else if (kind === 'arena') { // Blasen
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 2, 0, 6.29); ctx.lineWidth = .9; ctx.stroke();
        p.y -= p.v; p.x += Math.sin(t / 700 + p.ph) * .3;
      } else if (kind === 'luxor') { // Sand
        ctx.fillRect(p.x, p.y, p.r, p.r); p.x += p.v * 1.4; p.y += Math.sin(t / 900 + p.ph) * .2;
      } else { // Glut
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.29); ctx.fill(); p.y -= p.v * .8; p.x += Math.sin(t / 500 + p.ph) * .4;
      }
      if (p.y < -10) Object.assign(p, mk(H + 10)); if (p.x > W + 10) Object.assign(p, mk(), { x: -10 });
    }
    ctx.globalAlpha = 1;
    if (run) requestAnimationFrame(draw);
  };
  if (reduce) { draw(0); return; }
  new IntersectionObserver(([en]) => { const was = run; run = en.isIntersecting; if (run && !was) requestAnimationFrame(draw); }).observe(cv);
})();

/* rush hour – gemeinsame Logik: Kopfzeile, Menü, Einblenden, Übergang durchs Logo-Dreieck */
(() => {
  const nav = document.getElementById('nav');
  const burger = nav && nav.querySelector('.burger');
  const menu = document.getElementById('menu');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Kopfzeile */
  const onScroll = () => nav && nav.classList.toggle('is-scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Menü */
  if (burger && menu) {
    const set = (open) => {
      nav.classList.toggle('is-open', open);
      burger.setAttribute('aria-expanded', open);
      burger.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen');
      document.documentElement.style.overflow = open ? 'hidden' : '';
      if (open) menu.querySelector('a').focus({ preventScroll: true });
    };
    burger.addEventListener('click', () => set(!nav.classList.contains('is-open')));
    addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('is-open')) { set(false); burger.focus(); } });
    menu.addEventListener('click', (e) => { if (e.target.closest('a')) set(false); });
  }

  /* Einblenden */
  const io = new IntersectionObserver((es) => es.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.rv').forEach((el, i) => { el.style.transitionDelay = `${(i % 6) * 60}ms`; io.observe(el); });

  /* Bewertungen: Zahl zählt hoch, Sterne füllen sich */
  const ro = new IntersectionObserver((es) => es.forEach((en) => {
    if (!en.isIntersecting) return;
    const card = en.target; ro.unobserve(card);
    const sc = card.querySelector('[data-count]'); const st = card.querySelector('.rev__stars');
    if (st) st.style.setProperty('--p', st.style.getPropertyValue('--to'));
    if (!sc || reduce) return;
    const to = parseFloat(sc.dataset.count.replace(',', '.')); const t0 = performance.now();
    const tick = (t) => { const k = Math.min(1, (t - t0) / 1400); const v = to * (1 - Math.pow(1 - k, 3));
      sc.textContent = v.toFixed(1).replace('.', ','); if (k < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }), { threshold: .4 });
  document.querySelectorAll('.rev').forEach((c) => ro.observe(c));

  /* Übergang: das rote Dreieck wächst vom Klickpunkt und füllt den Bildschirm in der Farbe des Ziels */
  const warp = document.querySelector('.warp');
  const fill = warp && warp.querySelector('.warp__fill');
  const label = warp && warp.querySelector('.warp__label');
  const COLORS = {}; // CI: jeder Warp in Kirschrot
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[data-warp]');
    if (!a || !warp || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    const href = a.getAttribute('href');
    const slug = a.dataset.warp;
    const color = COLORS[slug] || '#d7141e';
    const r = a.getBoundingClientRect();
    const x = e.clientX || r.left + r.width / 2, y = e.clientY || r.top + r.height / 2;
    sessionStorage.setItem('rh-warp', JSON.stringify({ c: color, t: Date.now() }));
    if (reduce) { location.href = href; return; }
    warp.style.visibility = 'visible';
    warp.style.setProperty('--warp', color);
    label.textContent = (a.querySelector('.floor__name') || a).textContent.trim();
    const max = Math.hypot(innerWidth, innerHeight) * 3.2;
    const anim = fill.animate([
      { WebkitMaskSize: '0px', maskSize: '0px', WebkitMaskPosition: `${x - 0}px ${y}px`, maskPosition: `${x}px ${y}px` },
      { WebkitMaskSize: `${max * .12}px`, maskSize: `${max * .12}px`, offset: .35 },
      { WebkitMaskSize: `${max}px`, maskSize: `${max}px`, WebkitMaskPosition: `${x - max / 2}px ${y - max * .45}px`, maskPosition: `${x - max / 2}px ${y - max * .45}px` },
    ], { duration: 950, easing: 'cubic-bezier(.76,0,.24,1)', fill: 'forwards' });
    label.animate([{ opacity: 0, transform: 'translate(-50%,-30%) scale(.92)' }, { opacity: 1, transform: 'translate(-50%,-50%) scale(1)' }],
      { duration: 500, delay: 520, easing: 'cubic-bezier(.2,.7,.1,1)', fill: 'forwards' });
    anim.onfinish = () => setTimeout(() => { location.href = href; }, 260);
  });

  /* Ankunft: Fläche öffnet sich durch das Dreieck */
  try {
    const w = JSON.parse(sessionStorage.getItem('rh-warp') || 'null');
    sessionStorage.removeItem('rh-warp');
    if (w && Date.now() - w.t < 6000 && !reduce) {
      const d = document.createElement('div'); d.className = 'arrive'; d.style.setProperty('--warp', w.c);
      document.body.appendChild(d); d.addEventListener('animationend', () => d.remove());
    }
  } catch (_) {}
  addEventListener('pageshow', (e) => { if (e.persisted && warp) { warp.style.visibility = 'hidden'; fill.getAnimations().forEach((a) => a.cancel()); } });
})();

/* Wer aus der App kommt, findet mit einem Tipp zurück */
(() => {
  let v; try { v = sessionStorage.rh_app; } catch { return; } if (!v || !document.body) return;
  const a = document.createElement('a'); a.className = 'zurapp'; a.href = 'app/index.html#' + encodeURIComponent(v); a.innerHTML = '<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M15 8H2M7 3 2 8l5 5" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>Zur App'; document.body.append(a);
})();

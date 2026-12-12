/* Startseite: Die Nacht als Uhr – Scroll steuert Uhrzeit, Zeiger, Stationen und Film */
(() => {
  const night = document.getElementById('night');
  if (!night) return;
  const nav = document.getElementById('nav');
  const track = night.querySelector('.night__track');
  const sts = [...night.querySelectorAll('.st')];
  const sheets = [...night.querySelectorAll('.sheet')];
  const T = sts.map((s) => +s.dataset.t); // Minuten nach 22:00
  night.style.setProperty('--steps', sts.length + 1);

  /* Uhr: vier Ziffern-Walzen */
  const digits = [...night.querySelectorAll('.clock__d')].map((d) => {
    const i = document.createElement('i');
    i.innerHTML = Array.from({ length: 10 }, (_, k) => `<span>${k}</span>`).join('');
    d.appendChild(i); return i;
  });
  let lastTxt = '';
  const setClock = (min) => {
    const m5 = Math.round(min / 5) * 5;
    const h = (22 + Math.floor(m5 / 60)) % 24, mm = m5 % 60;
    const txt = String(h).padStart(2, '0') + String(mm).padStart(2, '0');
    if (txt === lastTxt) return; lastTxt = txt;
    [...txt].forEach((c, k) => { digits[k].style.transform = `translateY(${-c}em)`; });
    night.querySelector('.clock').setAttribute('data-time', `${txt.slice(0, 2)}:${txt.slice(2)}`);
  };

  /* Zifferblatt: 60 Striche */
  const ticks = night.querySelector('.dial__ticks');
  const NS = 'http://www.w3.org/2000/svg';
  for (let k = 0; k < 60; k++) {
    const a = k * 6 * Math.PI / 180, big = k % 5 === 0;
    const r1 = big ? 184 : 190, r2 = 198;
    const l = document.createElementNS(NS, 'line');
    l.setAttribute('x1', (Math.sin(a) * r1).toFixed(1)); l.setAttribute('y1', (-Math.cos(a) * r1).toFixed(1));
    l.setAttribute('x2', (Math.sin(a) * r2).toFixed(1)); l.setAttribute('y2', (-Math.cos(a) * r2).toFixed(1));
    if (big) l.classList.add('is-h');
    ticks.appendChild(l);
  }
  const hand = night.querySelector('.dial__hand');
  const tickEls = [...ticks.children];

  /* Stationen */
  let active = -1;
  const setStation = (i) => {
    if (i === active) return; active = i;
    night.dataset.st = i;
    // Die Nacht wird dunkler: jede Station eine Stufe von Kreideweiss bis Schwarz, ab Dunkelgrau helle Schrift
    const SH = ['#f1eee8', '#e2ded8', '#c8c4be', '#a29e99', '#4a4747', '#262425', '#121112'];
    const lvl = Math.round(i / Math.max(1, sts.length - 1) * (SH.length - 1));
    document.documentElement.style.setProperty('--nbg', SH[lvl]);
    const dk = lvl >= 4;
    night.classList.toggle('is-dk', dk); nav.classList.toggle('is-dk', dk);
    sts.forEach((s, k) => { const on = k === i; s.classList.toggle('is-on', on); s.toggleAttribute('inert', !on); s.setAttribute('aria-hidden', !on); });
    sheets.forEach((s) => { const on = +s.dataset.on === i; s.classList.toggle('is-on', on); s.toggleAttribute('inert', !on); });
    if (i === 1) loadMap();
  };

  /* Scroll → Fortschritt */
  let ticking = false;
  const update = () => {
    ticking = false;
    const r = track.getBoundingClientRect();
    const len = r.height - innerHeight;
    const p = Math.min(1, Math.max(0, -r.top / len));
    const f = p * sts.length; // Station als Kommazahl
    const i = Math.min(sts.length - 1, Math.floor(f));
    const k = f - i;
    // Uhrzeit: in der zweiten Hälfte jeder Station Richtung nächste Station laufen
    const next = T[i + 1] ?? T[i];
    const min = T[i] + (next - T[i]) * Math.max(0, (k - .55) / .45);
    setClock(min);
    const ang = 300 + min * .5;
    hand.style.setProperty('--a', `${ang}deg`);
    tickEls.forEach((l, n) => { let d = Math.abs(((n * 6 - ang) % 360 + 540) % 360 - 180);
      const h = l.classList.contains('is-h'); l.style.opacity = (h ? .55 : .28) + Math.max(0, 1 - d / 75) * (h ? .45 : .5); });
    setStation(i);
    if (window.RHFilm) RHFilm.set(p, i);
    nav.classList.toggle('is-over', r.bottom > innerHeight * .2);
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  update();

  /* Sprungmarke „Scroll the night“ */
  night.querySelector('.hero__scroll')?.addEventListener('click', (e) => {
    e.preventDefault();
    const top = track.getBoundingClientRect().top + scrollY;
    scrollTo({ top: top + (track.offsetHeight - innerHeight) / sts.length + 2, behavior: 'smooth' });
  });

  /* Karte erst bei Bedarf laden */
  let mapDone = false;
  function loadMap() {
    if (mapDone) return; mapDone = true;
    fetch('assets/img/map.svg?v=1').then((r) => r.text()).then((s) => { document.getElementById('map').innerHTML = s; });
  }

  /* Lageplan Luxor */
  const plan = night.querySelector('.plan');
  const card = night.querySelector('.plan__card');
  if (plan) {
    plan.querySelectorAll('.plan__t').forEach((t, n) => t.style.setProperty('--i', n));
    const pick = (t) => {
      plan.querySelectorAll('.is-sel').forEach((x) => x.classList.remove('is-sel'));
      t.classList.add('is-sel');
      card.innerHTML = `<b>${t.dataset.name}</b><span>bis ${t.dataset.p} Personen · Mindestverzehr ${t.dataset.eur} €</span>` +
        `<a href="reservierung.html#luxor-${t.dataset.id}">Anfragen <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1 8h13M9 3l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.5"/></svg></a>`;
    };
    plan.addEventListener('click', (e) => { const t = e.target.closest('.plan__t'); if (t) pick(t); });
    plan.addEventListener('keydown', (e) => { const t = e.target.closest('.plan__t'); if (t && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); pick(t); } });
  }

  /* Geburtstag */
  const gift = night.querySelector('.bday__gift b');
  night.querySelectorAll('.bday__n').forEach((b) => b.addEventListener('click', () => {
    night.querySelectorAll('.bday__n').forEach((x) => x.setAttribute('aria-selected', x === b));
    gift.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.2,.7,.1,1)' });
    gift.textContent = b.dataset.gift;
  }));

  /* Floors: Bilder aus film-data, falls vorhanden */
  const fd = JSON.parse((document.getElementById('film-data') || {}).textContent || '{}');
  if (fd.halls) night.querySelectorAll('.floor__img').forEach((s) => {
    const u = fd.halls[s.dataset.img.replace('hall-', '')]; if (u) s.style.backgroundImage = `url(${u})`;
  });
})();

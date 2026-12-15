/* Unterseiten: Formulare als vorbereitete Mail, Job-Filter, Zwei-Klick-Einbettungen, Lageplan-Karte */
(() => {
  document.querySelectorAll('form.form').forEach(f => {
    f.addEventListener('submit', ev => {
      ev.preventDefault();
      let ok = true;
      f.querySelectorAll('[required]').forEach(i => { const bad = !i.value.trim() || (i.type === 'email' && !/^\S+@\S+\.\S+$/.test(i.value)); i.closest('.f').classList.toggle('is-bad', bad); if (bad && ok) { ok = false; i.focus(); } });
      if (!ok) return;
      const lines = [...new FormData(f)].filter(([, v]) => String(v).trim()).map(([k, v]) => `${k}: ${v}`);
      const subj = f.dataset.subject + (f.elements.Position ? ` · ${f.elements.Position.value}` : f.elements.Thema ? ` · ${f.elements.Thema.value}` : '');
      location.href = `mailto:${f.dataset.mail}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(lines.join('\n'))}`;
      f.querySelector('.form__ok').hidden = false;
    });
    f.addEventListener('input', ev => ev.target.closest('.f')?.classList.remove('is-bad'));
  });

  const chips = [...document.querySelectorAll('.chip')];
  chips.forEach(c => c.addEventListener('click', () => {
    chips.forEach(x => x.classList.toggle('is-on', x === c));
    document.querySelectorAll('.job').forEach(j => { j.hidden = c.dataset.f !== '*' && j.dataset.a !== c.dataset.f; });
  }));
  document.querySelectorAll('.job__go').forEach(b => b.addEventListener('click', () => {
    const sel = document.querySelector('#job select[name=Position]');
    if (sel) sel.value = b.dataset.job;
    document.getElementById('bewerben').scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => document.querySelector('#job [name=Name]').focus({ preventScroll: true }), 700);
  }));

  // Kontakt: Thema per Anker vorwählen (#lost)
  const th = document.getElementById('thema');
  if (th && location.hash === '#lost') th.value = 'Lost & Found';

  document.querySelectorAll('.embed').forEach(w => w.querySelector('.embed__ok').addEventListener('click', () => {
    const i = document.createElement('iframe');
    i.src = w.dataset.src; i.title = w.dataset.title; i.loading = 'lazy'; i.referrerPolicy = 'strict-origin-when-cross-origin';
    w.replaceChildren(i);
  }));

  // Lageplaene (Floors-Seite + Hallenseiten): Tipp auf Tisch -> Karte, auf Hallenseiten waehlt er den Tisch im Formular
  document.querySelectorAll('.plan__wrap--sub').forEach((plan) => {
    const card = plan.querySelector('.plan__card');
    const sec = plan.closest('.hres');
    const sel = sec && sec.querySelector('select[name="Platz"]');
    const href = plan.dataset.res || 'reservierung.html';
    plan.querySelectorAll('.plan__t').forEach((t) => {
      const pick = () => {
        plan.querySelectorAll('.plan__t').forEach((x) => x.classList.toggle('is-sel', x === t));
        const d = t.dataset;
        const info = d.p ? `bis ${d.p} Personen · ${d.eur} € Mindestverzehr` : 'Größe und Mindestverzehr auf Anfrage';
        if (sel) {
          const o = [...sel.options].find((x) => x.value.endsWith(' · ' + d.name));
          if (o) { sel.value = o.value; sel.dispatchEvent(new Event('change')); }
        }
        const pp = d.p && d.eur ? (d.eur / d.p).toFixed(2).replace('.', ',').replace(',00', '') : '';
        const facts = d.p ? `<div class="tp__fs"><span><b>${d.p}</b><i>Personen</i></span><span><b>${d.eur} €</b><i>Mindest&shy;verzehr</i></span><span><b>${pp} €</b><i>pro Person</i></span></div>` : `<span class="tp__i">${info}</span>`;
        const tf = window.__tf || (window.__tf = JSON.parse((document.getElementById('tisch-fotos') || {}).textContent || '{}'));
        const src = d.img || tf[(d.name || '').toLowerCase().replace(/[^a-z0-9]/g, '')];
        const img = src ? `<figure class="tp__img"><img src="${src}" alt="${d.name} im Rush Hour"></figure>` : '';
        const lvl = card.dataset.lvl || '';
        card.innerHTML = `${img}<p class="tp__k">${lvl}</p><b class="tp__n">${d.name}</b>${facts}<a class="tp__go" href="${sel ? '#res-form' : href}">${sel ? 'Diesen Tisch anfragen' : 'Anfragen'} →</a>`;
        const a = card.querySelector('a');
        if (sel) a.addEventListener('click', (ev) => { ev.preventDefault(); const f = sec.querySelector('.form'); if (f) f.scrollIntoView({ behavior: 'smooth', block: 'start' }); setTimeout(() => { const n = f && f.querySelector('[name=Name]'); if (n) n.focus({ preventScroll: true }); }, 700); });
      };
      t.addEventListener('click', pick);
      t.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); pick(); } });
      if (!plan.dataset.auto && sec && t.dataset.p) { plan.dataset.auto = 1; const k = card.querySelector('.tp__k'); card.dataset.lvl = k ? k.textContent : ''; pick(); }
    });
  });
})();

/* Tischauswahl auf Hallenseiten: Karte waehlt den Tisch im Formular */
document.querySelectorAll('.hres').forEach((sec) => {
  const sel = sec.querySelector('select[name="Platz"]');
  const btns = [...sec.querySelectorAll('.pick')];
  btns.forEach((b) => b.addEventListener('click', () => {
    btns.forEach((x) => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
    if (sel) { sel.value = b.dataset.val; sel.dispatchEvent(new Event('change')); }
    if (b.dataset.id) sec.querySelectorAll('.plan__t').forEach((t) => t.classList.toggle('is-sel', t.dataset.id === b.dataset.id));
    const f = sec.querySelector('.form'); if (f) f.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }));
});
/* Membercard kippt mit der Maus */
(() => {
  const c = document.querySelector('.mc-hero__card'); if (!c || !matchMedia('(hover: hover)').matches) return;
  const p = c.querySelector('picture');
  c.addEventListener('pointermove', (ev) => { const r = c.getBoundingClientRect(); const x = (ev.clientX - r.left) / r.width - .5, y = (ev.clientY - r.top) / r.height - .5;
    p.style.setProperty('--ry', (x * 14).toFixed(2) + 'deg'); p.style.setProperty('--rx', (-y * 10).toFixed(2) + 'deg'); });
  c.addEventListener('pointerleave', () => { p.style.setProperty('--ry', '0deg'); p.style.setProperty('--rx', '0deg'); });
})();

/* App-Seite: Funktion antippen -> passendes iPhone nach vorn, sonst läuft es alle 4 s weiter */
(() => {
  const st = document.querySelector('.apx__stage'); if (!st) return;
  const ph = [...st.querySelectorAll('.ph')], bt = [...document.querySelectorAll('.apx .af button')];
  let cur = 0, timer;
  const go = (i) => { cur = (i + ph.length) % ph.length;
    ph.forEach((p, k) => { p.classList.toggle('is-on', k === cur); p.classList.toggle('is-prev', k === (cur + ph.length - 1) % ph.length); p.classList.toggle('is-next', k === (cur + 1) % ph.length); });
    bt.forEach((b, k) => b.setAttribute('aria-pressed', k === cur ? 'true' : 'false')); };
  const auto = () => { clearInterval(timer); timer = setInterval(() => go(cur + 1), 4000); };
  bt.forEach((b, k) => b.addEventListener('click', () => { go(k); auto(); }));
  ph.forEach((p, k) => p.addEventListener('click', () => { go(k); auto(); }));
  go(0); auto();
})();

/* Lost & Found: Formularangaben als WhatsApp-Text (Foto hängt man dort an) */
(() => {
  const a = document.querySelector('[data-lf-wa-form]'); const f = document.getElementById('lf');
  if (!a || !f) return;
  a.addEventListener('click', () => {
    const d = new FormData(f); const t = ['Lost & Found'];
    for (const [k, v] of d) if (String(v).trim()) t.push(`${k}: ${v}`);
    a.href = a.href.split('?')[0] + '?text=' + encodeURIComponent(t.join('\n'));
  });
})();

/* App-Seite: Countdown bis zur Ziehung (letzter Samstag im Monat, 01:00 Uhr in der Nacht) */
(() => {
  const els = document.querySelectorAll('[data-cd]'); if (!els.length) return;
  const draw = (from) => {
    for (let k = 0; k < 3; k++) {
      const y = from.getFullYear(), m = from.getMonth() + k;
      const last = new Date(y, m + 1, 0); last.setDate(last.getDate() - ((last.getDay() + 1) % 7));
      const t = new Date(last.getFullYear(), last.getMonth(), last.getDate() + 1, 1, 0, 0);
      if (t > from) return t;
    }
  };
  const pad = (n) => String(n).padStart(2, '0');
  const tick = () => {
    const now = new Date(), d = Math.max(0, draw(now) - now) / 1000;
    const v = { d: Math.floor(d / 86400), h: Math.floor(d / 3600) % 24, m: Math.floor(d / 60) % 60, s: Math.floor(d) % 60 };
    els.forEach((el) => Object.keys(v).forEach((k) => { const b = el.querySelector(`[data-cd-${k}]`); if (b) b.textContent = pad(v[k]); }));
  };
  tick(); setInterval(tick, 1000);
})();

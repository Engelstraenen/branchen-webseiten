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
        card.innerHTML = `<b>${d.name}</b><span>${info}</span><a href="${sel ? '#res-form' : href}">${sel ? 'Diesen Tisch anfragen' : 'Anfragen'} →</a>`;
        const a = card.querySelector('a');
        if (sel) a.addEventListener('click', (ev) => { ev.preventDefault(); const f = sec.querySelector('.form'); if (f) f.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
      };
      t.addEventListener('click', pick);
      t.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); pick(); } });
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

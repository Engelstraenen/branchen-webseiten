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

  // Lageplan (Floors-Seite)
  const plan = document.querySelector('.plan__wrap--sub');
  if (plan) {
    const card = plan.querySelector('.plan__card');
    plan.querySelectorAll('.plan__t').forEach(t => {
      const pick = () => {
        plan.querySelectorAll('.plan__t').forEach(x => x.classList.toggle('is-sel', x === t));
        card.innerHTML = `<b>${t.dataset.name}</b><span>bis ${t.dataset.p} Personen · ${t.dataset.eur} € Mindestverzehr</span><a href="reservierung.html#luxor">Anfragen →</a>`;
      };
      t.addEventListener('click', pick);
      t.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); pick(); } });
    });
  }
})();

/* Tischauswahl auf Hallenseiten: Karte waehlt den Tisch im Formular */
document.querySelectorAll('.hres').forEach((sec) => {
  const sel = sec.querySelector('select[name="Platz"]');
  const btns = [...sec.querySelectorAll('.pick')];
  btns.forEach((b) => b.addEventListener('click', () => {
    btns.forEach((x) => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
    if (sel) { sel.value = b.dataset.val; sel.dispatchEvent(new Event('change')); }
    const f = sec.querySelector('.form'); if (f) f.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }));
});

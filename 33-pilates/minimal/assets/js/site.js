/* HALTUNG Pilates · Minimal-Fassung: Menü, Kapitelanzeige, Kursplan, Preisrechner, Formulare */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ---------- Kopfleiste und Menü ---------- */
  const leiste = $('.leiste'), burger = $('.burger'), menue = $('#menue');
  const schmal = matchMedia('(max-width: 1080px)');
  const fest = () => leiste.classList.toggle('fest', scrollY > innerHeight * .12);
  addEventListener('scroll', fest, { passive: true });
  fest();
  const oeffnen = auf => {
    leiste.classList.toggle('offen', auf);
    burger.setAttribute('aria-expanded', auf);
    burger.textContent = auf ? 'Schließen' : 'Menü';
    document.documentElement.style.overflow = auf ? 'hidden' : '';
    for (const e of [$('main'), $('.fuss')]) e.inert = auf;
  };
  burger.addEventListener('click', () => oeffnen(!leiste.classList.contains('offen')));
  leiste.addEventListener('click', e => { if (e.target.closest('a')) oeffnen(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && leiste.classList.contains('offen')) { oeffnen(false); burger.focus(); } });
  schmal.addEventListener('change', () => oeffnen(false));

  if (!$('.saeule')) return; // Unterseiten brauchen nur das Menü

  /* ---------- Wirbelsäule zeigt das Kapitel ---------- */
  const saeule = $('.saeule'), punkte = new Map($$('a', saeule).map(a => [a.hash.slice(1), a]));
  const kapitel = $$('[data-kapitel], #bewertungen, .fuss');
  const mitte = new IntersectionObserver(es => {
    const e = es.filter(x => x.isIntersecting).pop();
    if (!e) return;
    const id = e.target.id;
    saeule.classList.toggle('hell', id === 'buchen');
    saeule.classList.toggle('weg', !punkte.has(id));
    punkte.forEach((a, k) => { a.classList.toggle('hier', k === id); if (k === id) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
  }, { rootMargin: '-50% 0px -50% 0px' });
  kapitel.forEach(k => mitte.observe(k));

  /* ---------- Kursplan ---------- */
  const tage = $$('.tag'), tagwahl = $('.tage'), leer = $('.plan__leer'), notiz = $('.vorgemerkt');
  const heute = new Date(), wt = heute.getDay(), montag = new Date(heute);
  montag.setDate(heute.getDate() - (wt + 6) % 7 + (wt === 0 ? 7 : 0)); // sonntags schon die nächste Woche
  let art = 'alle';
  const zeigeTag = i => {
    tage.forEach((t, j) => t.classList.toggle('gezeigt', i === j));
    $$('button', tagwahl).forEach((b, j) => b.setAttribute('aria-pressed', i === j));
    pruefeLeer();
  };
  const pruefeLeer = () => { const t = $('.tag.gezeigt'); leer.hidden = !t || !!$('li:not([hidden])', t) || !matchMedia('(max-width: 900px)').matches; };
  tage.forEach((t, i) => {
    const d = new Date(montag); d.setDate(montag.getDate() + i);
    const datum = d.toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit' });
    t.dataset.datum = $('time', t).textContent = datum;
    $('time', t).dateTime = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const b = document.createElement('button');
    b.type = 'button';
    b.innerHTML = `${t.dataset.tag}<small>${d.getDate()}.</small>`;
    b.setAttribute('aria-label', `${$('h3', t).firstChild.data.trim()}, ${datum}`);
    b.addEventListener('click', () => zeigeTag(i));
    tagwahl.append(b);
  });
  zeigeTag(wt === 0 ? 0 : wt - 1);
  matchMedia('(max-width: 900px)').addEventListener('change', pruefeLeer);

  $$('.arten button').forEach(b => b.addEventListener('click', () => {
    art = b.dataset.art;
    $$('.arten button').forEach(x => x.setAttribute('aria-pressed', x === b));
    $$('.tag li').forEach(li => { li.hidden = art !== 'alle' && li.dataset.art !== art; });
    pruefeLeer();
  }));

  let gewaehlt = '';
  const stunden = $$('.stunde:enabled');
  stunden.forEach(s => {
    s.setAttribute('aria-pressed', 'false');
    s.addEventListener('click', () => {
      stunden.forEach(x => x.setAttribute('aria-pressed', x === s));
      const t = s.closest('.tag');
      gewaehlt = `${t.dataset.tag} ${t.dataset.datum}, ${s.dataset.zeit} Uhr · ${s.dataset.kurs}`;
      $('#gewaehlt').textContent = gewaehlt;
      $('.gewaehlt a').textContent = 'Andere Stunde wählen';
      $(`#anfrage [value="${s.parentElement.dataset.art === 'schwanger' ? 'Schwanger' : 'Gruppe'}"]`).checked = true;
      notiz.innerHTML = '<span></span><a class="verweis" href="#buchen">Weiter zur Anfrage</a>';
      notiz.firstChild.textContent = gewaehlt;
      notiz.hidden = false;
    });
  });

  /* ---------- Preisrechner ---------- */
  const regler = $('#freq'), euro = (n, k = 0) => n.toLocaleString('de-DE', { minimumFractionDigits: k, maximumFractionDigits: k }) + ' €';
  const rechne = () => {
    const w = +regler.value, n = Math.round(w * 4.33), wege = [[n * 39, 'Einzelstunden'], [n * 35, '10er-Karte (35 € je Stunde)']];
    if (n <= 4) wege.push([139, 'Abo 4 × im Monat']);
    if (n <= 8) wege.push([249, 'Abo 8 × im Monat']);
    if (n > 4) wege.push([139 + (n - 4) * 35, 'Abo 4 + 10er-Karte']);
    if (n > 8) wege.push([249 + (n - 8) * 35, 'Abo 8 + 10er-Karte']);
    const [summe, weg] = wege.sort((a, b) => a[0] - b[0])[0];
    $('#freqAus').textContent = w === .5 ? 'alle zwei Wochen' : String(w).replace('.', ',') + '×';
    $('#summe').textContent = euro(summe);
    $('#rat').textContent = `Am günstigsten: ${weg}.` + (n <= 2 ? ' Bei so wenigen Stunden lohnt kein Abo.' : '');
    $('#jeStunde').textContent = euro(summe / n, 2);
    $('#stunden').textContent = n;
  };
  regler.addEventListener('input', rechne);
  rechne();

  /* ---------- Formulare ---------- */
  const pruefe = form => {
    const fehlt = $$('[required]', form).filter(f => !f.value.trim() || !f.validity.valid), meldung = $('.fehler', form);
    $$('[required]', form).forEach(f => f.removeAttribute('aria-invalid'));
    fehlt.forEach(f => f.setAttribute('aria-invalid', 'true'));
    meldung.hidden = !fehlt.length;
    if (!fehlt.length) return true;
    meldung.textContent = fehlt[0].type === 'email' && fehlt[0].value.trim() ? 'Bitte prüfen Sie die E-Mail-Adresse.' : `Bitte noch ausfüllen: ${fehlt.map(f => f.labels[0].textContent).join(', ')}.`;
    fehlt[0].focus();
    return false;
  };
  const fertig = form => { const f = $('.fertig', form); f.hidden = false; $('[type=submit]', form).disabled = true; f.focus(); };

  const bewerbung = $('#bewerbung'), schritte = $$('[data-schritt]', bewerbung), knopf = $('[type=submit]', bewerbung), stand = $('.formular__stand', bewerbung);
  let schritt = 0;
  const zeigeSchritt = () => {
    schritte.forEach((s, i) => { s.hidden = i !== schritt; });
    $('span', stand).textContent = schritt + 1;
    knopf.textContent = schritt === 2 ? 'Bewerbung abschicken' : 'Weiter';
  };
  stand.hidden = false;
  knopf.disabled = false;
  zeigeSchritt();
  bewerbung.addEventListener('submit', e => {
    e.preventDefault();
    if (schritt < 2) { schritt++; zeigeSchritt(); $('input, select', schritte[schritt]).focus(); return; }
    if (pruefe(bewerbung)) fertig(bewerbung);
  });

  const anfrage = $('#anfrage');
  $('[type=submit]', anfrage).disabled = false;
  anfrage.addEventListener('submit', e => {
    e.preventDefault();
    if (!pruefe(anfrage)) return;
    const f = $('.fertig', anfrage), b = document.createElement('b');
    b.textContent = `Fast geschafft, ${anfrage.elements.name.value.trim().split(' ')[0]}.`;
    f.replaceChildren(b, ` In einer echten Seite käme jetzt die Bestätigung an ${anfrage.elements.mail.value}${gewaehlt ? ' für ' + gewaehlt : ''}. Dies ist eine Demo, es wurde nichts gesendet.`);
    fertig(anfrage);
  });
})();

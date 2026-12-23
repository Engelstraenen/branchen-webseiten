/* Kalender mit zwei Monaten, Leiste in der Suite und Anfrage teilen sich denselben Stand */
(() => {
  const I = JSON.parse(document.getElementById('inhalt').textContent), $ = s => document.querySelector(s), W = window.WAHL;
  const euro = n => n.toLocaleString('de-DE') + ' €', heute = new Date(); heute.setHours(0, 0, 0, 0);
  const plus = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n), kurz = d => d.toLocaleDateString('de-DE', { day: 'numeric', month: 'long' });
  let an = plus(heute, 21), ab = plus(heute, 24), gaeste = 2, monat = new Date(an.getFullYear(), an.getMonth(), 1);
  const preis = (d, z) => Math.round(z.preis * I.saison[d.getMonth()] * ([5, 6].includes(d.getDay()) ? 1.15 : 1) / 10) * 10;
  const naechte = () => ab ? Math.round((ab - an) / 864e5) : 0;
  const summe = () => { let g = 0; for (let i = 0; i < naechte(); i++) g += preis(plus(an, i), W.zimmer); return g; };

  const monatHtml = m => {
    const tage = new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate(), luecke = (m.getDay() + 6) % 7; let h = '';
    for (let t = 1; t <= tage; t++) {
      const d = new Date(m.getFullYear(), m.getMonth(), t), k = +d === +an ? 'an' : ab && +d === +ab ? 'ab' : ab && d > an && d < ab ? 'zw' : '';
      h += `<button type="button" data-d="${+d}" class="${k}" ${d < heute ? 'disabled' : ''} ${t === 1 ? `style="grid-column:${luecke + 1}"` : ''} aria-pressed="${!!k}" aria-label="${kurz(d)}, ${euro(preis(d, W.zimmer))}"><b>${t}</b><span>${d < heute ? '' : preis(d, W.zimmer).toLocaleString('de-DE')}</span></button>`;
    }
    return `<div class="monat"><h3>${m.toLocaleDateString('de-DE', { month: 'long', year: 'numeric' })}</h3><div class="tage">${['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'].map(t => `<i>${t}</i>`).join('')}${h}</div></div>`;
  };
  const zeige = () => {
    $('.monate').innerHTML = monatHtml(monat) + monatHtml(new Date(monat.getFullYear(), monat.getMonth() + 1, 1));
    $('#kal-zurueck').disabled = monat <= heute; $('#zimmerwahl').value = W.zimmer.id; $('#gaeste').textContent = gaeste;
    const n = naechte(), s = euro(summe()), nt = n === 1 ? '1 Nacht' : `${n} Nächte`;
    const zeilen = [['Anreise', kurz(an)], ['Abreise', ab ? kurz(ab) : 'Bitte Tag wählen'], W.tisch && ['Restaurant', `Tisch um ${W.tisch} am Anreisetag`], W.saal && ['Ballsaal', `${W.saal} Gäste, Angebot folgt`]].filter(Boolean);
    $('.zeilen').innerHTML = zeilen.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
    $('#naechte').textContent = n ? nt : 'Summe'; $('#summe').textContent = n ? s : '–';
    $('.l-zimmer b').textContent = W.zimmer.name; $('.l-zimmer span').textContent = `${W.zimmer.qm} m², ${gaeste} ${gaeste === 1 ? 'Gast' : 'Gäste'}`;
    $('.l-zeit b').textContent = ab ? `${kurz(an)} bis ${kurz(ab)}` : kurz(an); $('.l-zeit span').textContent = 'Zeitraum unten ändern'; $('.l-preis b').textContent = n ? s : '–'; $('.l-preis span').textContent = nt;
  };
  $('.monate').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const d = new Date(+b.dataset.d); if (ab || d <= an) { an = d; ab = null; } else ab = d; zeige(); const n = document.querySelector(`[data-d="${+d}"]`); n && n.focus({ preventScroll: true }); });
  $('#kal-zurueck').onclick = () => { monat = new Date(monat.getFullYear(), monat.getMonth() - 1, 1); zeige(); }; $('#kal-vor').onclick = () => { monat = new Date(monat.getFullYear(), monat.getMonth() + 1, 1); zeige(); };
  $('#g-minus').onclick = () => { gaeste = Math.max(1, gaeste - 1); zeige(); }; $('#g-plus').onclick = () => { gaeste = Math.min(4, gaeste + 1); zeige(); };
  $('#zimmerwahl').onchange = e => ZIMMER(e.target.value); addEventListener('wahl', zeige);
  $('#anfrage').onsubmit = e => {
    e.preventDefault(); const f = e.target, m = f.querySelector('.meldung'); m.classList.remove('ok');
    if (!ab) return m.textContent = 'Bitte wählen Sie noch den Abreisetag im Kalender.';
    if (!f.elements.name.value.trim()) { f.elements.name.focus(); return m.textContent = 'Auf welchen Namen dürfen wir reservieren?'; }
    if (!f.elements.mail.checkValidity() || !f.elements.mail.value) { f.elements.mail.focus(); return m.textContent = 'Bitte prüfen Sie die E-Mail-Adresse.'; }
    m.classList.add('ok'); m.textContent = 'Das ist eine Demo: Es wurde nichts verschickt. In der echten Seite käme jetzt die Bestätigung.';
  };
  zeige();
})();

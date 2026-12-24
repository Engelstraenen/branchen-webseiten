/* Freie Zimmer: gleiche Regel und Preise wie assets/js/fassade.js */
(() => {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], I = JSON.parse($('#inhalt').textContent), R = Object.fromEntries(I.raeume.map(r => [r.nr, r])), menue = $('.menue');
  const euro = n => n.toLocaleString('de-DE') + ' €', plus = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n), kurz = d => d.toLocaleDateString('de-DE', { day: 'numeric', month: 'long' });
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`, lies = s => { const [j, m, t] = s.split('-').map(Number); return s ? new Date(j, m - 1, t) : null; };
  const heute = new Date(); heute.setHours(0, 0, 0, 0); let wahl = I.start, an, ab;
  const frei = (nr, d) => { const t = Math.floor(d.getTime() / 864e5 / 2.6 + +nr * .37); let x = Math.imul(t ^ (+nr * 2654435), 1597334677); x = (x ^ (x >>> 15)) >>> 0; return x % 100 < ([5, 6].includes(d.getDay()) ? 46 : 66); };
  const n = () => Math.round((ab - an) / 864e5), tage = () => Array.from({ length: n() }, (_, i) => plus(an, i)), istFrei = nr => tage().every(d => frei(nr, d));
  const nacht = (nr, d) => { const r = R[nr]; return Math.round((I.arten[r.art].preis + (r.etage - 1) * 20) * I.saison[d.getMonth()] * ([5, 6].includes(d.getDay()) ? 1.15 : 1) / 10) * 10; }, summe = nr => tage().reduce((s, d) => s + nacht(nr, d), 0);
  for (let i = 14; i < 60; i++) { an = plus(heute, i); ab = plus(an, 2); if (istFrei(wahl)) break; }
  const zeige = () => {
    const r = R[wahl], a = I.arten[r.art], fr = istFrei(wahl), nt = n() === 1 ? '1 Nacht' : `${n()} Nächte`, zahl = I.raeume.filter(x => istFrei(x.nr)).length;
    $('#an').value = iso(an); $('#ab').value = iso(ab); $('#an').min = iso(heute); $('#ab').min = iso(plus(an, 1)); $('.nr').value = wahl;
    $$('.ansicht button').forEach(b => { const f = istFrei(b.dataset.nr); b.classList.toggle('an', f); b.setAttribute('aria-pressed', b.dataset.nr === wahl); b.setAttribute('aria-label', `${I.arten[R[b.dataset.nr].art].name} ${b.dataset.nr}, ${f ? 'frei' : 'belegt'}`); });
    $('.hinweis').textContent = zahl ? `${zahl} von ${I.raeume.length} Zimmern sind frei. Tippen Sie ein helles Fenster an.` : 'An diesen Tagen ist alles belegt. Versuchen Sie es mit weniger Nächten.';
    $('.schild').innerHTML = `<p class="gross-nr nr-s">${wahl}</p><div><h2>${a.name}, ${a.qm} m²</h2><p>${I.hoehe[r.etage]} ${a.plus}. Wände in ${I.toene[r.ton]}.</p></div><p class="ab">${fr ? euro(summe(wahl)) : 'Belegt'}</p><a class="knopf" href="#anfragen">Weiter</a>`;
    $('.zeilen').innerHTML = [['Zimmer', `${a.name} ${wahl}, ${a.qm} m²`], ['Anreise', kurz(an)], ['Abreise', kurz(ab)], [nt, fr ? euro(summe(wahl)) : 'Belegt']].map(([x, y]) => `<div><dt>${x}</dt><dd>${y}</dd></div>`).join('');
  };
  $('#an').onchange = e => { const d = lies(e.target.value); if (d && d >= heute) { const k = n(); an = d; if (ab <= an) ab = plus(an, Math.min(k, 7)); } zeige(); };
  $('#ab').onchange = e => { const d = lies(e.target.value); if (d && d > an) ab = d; zeige(); };
  $$('.ansicht button').forEach(b => b.onclick = () => { wahl = b.dataset.nr; zeige(); }); $('.nr').onchange = e => { wahl = e.target.value; zeige(); };
  $('#anfrage').onsubmit = e => { e.preventDefault(); const f = e.target.elements, m = $('.meldung'); m.classList.remove('ok'); if (!istFrei(wahl)) return m.textContent = `Zimmer ${wahl} ist an diesen Tagen belegt. Bitte wählen Sie ein Fenster mit Licht.`; if (!f.name.value.trim()) { f.name.focus(); return m.textContent = 'Auf welchen Namen dürfen wir reservieren?'; } if (!f.mail.value || !f.mail.checkValidity()) { f.mail.focus(); return m.textContent = 'Bitte prüfen Sie die E-Mail-Adresse.'; } m.classList.add('ok'); m.textContent = 'Das ist eine Demo: Es wurde nichts verschickt. In der echten Seite käme jetzt die Bestätigung.'; };
  $('.menue-knopf').onclick = () => menue.showModal(); $('.menue-zu').onclick = () => menue.close(); menue.addEventListener('click', e => { if (e.target.closest('a')) menue.close(); });
  const q = new URLSearchParams(location.search).get('zimmer'); if (R[q]) wahl = q; zeige();
})();

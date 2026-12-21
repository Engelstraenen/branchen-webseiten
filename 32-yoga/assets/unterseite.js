/* Unterseiten Matte Sieben: Menü, Buchung, Bewerbung, Preisvergleich */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const burger = $('[data-burger]'), menue = $('[data-menue]');
  const setMenue = auf => { burger.setAttribute('aria-expanded', auf); menue.hidden = !auf; document.documentElement.style.overflow = auf ? 'hidden' : ''; };
  burger.addEventListener('click', () => setMenue(burger.getAttribute('aria-expanded') !== 'true'));
  addEventListener('keydown', e => { if (e.key === 'Escape') setMenue(false); });

  const pruefe = form => {
    let ok = true;
    $$('[required]', form).forEach(f => {
      const gut = f.type === 'checkbox' ? f.checked : f.type === 'email' ? /.+@.+\..+/.test(f.value) : f.value.trim().length > 1;
      f.classList.toggle('ungueltig', !gut); if (!gut && ok) { f.focus(); ok = false; }
    });
    return ok;
  };

  /* Probestunde: Termine der nächsten 7 Tage je Stil */
  const buchung = $('[data-buchung]');
  if (buchung) {
    const ZEITEN = { 'Hatha': [[0,'09:30'],[1,'18:00'],[2,'09:30'],[3,'06:45'],[4,'19:15'],[5,'10:15'],[6,'09:00']], 'Vinyasa': [[0,'06:45'],[0,'19:30'],[1,'19:45'],[2,'06:45'],[3,'18:00'],[4,'06:45'],[5,'08:30'],[6,'11:00']], 'Yin': [[0,'21:00'],[2,'21:00'],[3,'19:30'],[5,'16:00'],[6,'16:30']], 'Pränatal': [[1,'10:00'],[2,'17:30'],[3,'10:00']] };
    const VOLL = new Set(['Vinyasa-1-19:45', 'Yin-3-19:30']);
    const tage = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'], box = $('[data-termine]');
    const zeige = () => {
      const stil = $('input[name=stil]:checked', buchung).value, heute = new Date();
      const liste = [];
      for (let d = 0; d < 7; d++) { const dt = new Date(heute); dt.setDate(heute.getDate() + d); const wt = (dt.getDay() + 6) % 7; ZEITEN[stil].filter(z => z[0] === wt).forEach(z => liste.push([dt, z[1], VOLL.has(`${stil}-${wt}-${z[1]}`)])); }
      box.innerHTML = liste.map(([dt, z, voll], i) => `<button type="button" class="termin" aria-pressed="${i === 0 && !voll}" ${voll ? 'disabled' : ''} data-t="${tage[(dt.getDay() + 6) % 7]} ${dt.getDate()}.${dt.getMonth() + 1}. ${z}"><b>${z}</b>${tage[(dt.getDay() + 6) % 7]}, ${dt.getDate()}.${dt.getMonth() + 1}.${voll ? '<br>voll' : ''}</button>`).join('');
    };
    box.addEventListener('click', e => { const b = e.target.closest('.termin'); if (!b || b.disabled) return; $$('.termin', box).forEach(x => x.setAttribute('aria-pressed', x === b)); });
    $$('input[name=stil]', buchung).forEach(r => r.addEventListener('change', zeige));
    const q = new URLSearchParams(location.search); if (q.get('stil')) { const r = $(`input[value="${q.get('stil')}"]`, buchung); if (r) r.checked = true; }
    zeige();
    buchung.addEventListener('submit', e => {
      e.preventDefault(); if (!pruefe(buchung)) return;
      const t = $('.termin[aria-pressed=true]', box), a = $('[data-antwort]', buchung);
      a.hidden = false; a.textContent = `Demo: In einem echten Studio wäre jetzt ${$('input[name=stil]:checked', buchung).value} am ${t ? t.dataset.t : '…'} für ${buchung.vorname.value} reserviert. Es wurde nichts gesendet.`;
    });
  }

  /* Bewerbung */
  const bew = $('[data-bewerbung]');
  if (bew) bew.addEventListener('submit', e => { e.preventDefault(); if (!pruefe(bew)) return; const a = $('[data-antwort]', bew); a.hidden = false; a.textContent = `Danke, ${bew.name.value.split(' ')[0]}. Das ist eine Demo-Seite, es wurde nichts gesendet.`; });

  /* Preisvergleich 10er-Karte gegen Abo */
  const mal = $('[data-mal]');
  if (mal) {
    const rechne = () => {
      const n = +mal.value, karte = n * 18, abo = 89, max = Math.max(karte, abo);
      $('[data-mal-out]').textContent = n;
      $('[data-preis-karte]').textContent = karte + ' €';
      $('[data-tarif=karte] i').style.transform = `scaleX(${karte / max})`;
      $('[data-tarif=abo] i').style.transform = `scaleX(${abo / max})`;
      $('[data-tarif=karte]').classList.toggle('guenstiger', karte < abo);
      $('[data-tarif=abo]').classList.toggle('guenstiger', abo <= karte);
      $('[data-fazit]').textContent = karte < abo ? `Mit der 10er-Karte sparst du ${abo - karte} € im Monat.` : karte === abo ? 'Gleichstand. Das Abo lässt dir aber Luft nach oben.' : `Ab dem fünften Mal lohnt sich das Abo. Du sparst ${karte - abo} € im Monat.`;
    };
    mal.addEventListener('input', rechne); rechne();
  }
})();

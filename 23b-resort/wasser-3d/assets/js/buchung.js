/* Buchung: Kalender mit Preis je Nacht, übernimmt alles, was unterwegs gewählt wurde. */
(() => {
  const I = JSON.parse(document.getElementById('inhalt').textContent), $ = s => document.querySelector(s), w = window.WAHL;
  const euro = n => n.toLocaleString('de-DE') + ' €', tag = d => d.toLocaleDateString('de-DE', { weekday: 'short', day: 'numeric', month: 'short' });
  const heute = new Date(); heute.setHours(0, 0, 0, 0);
  let sicht = new Date(heute.getFullYear(), heute.getMonth(), 1), von = null, bis = null, gaeste = 2, monat = null;
  const preis = d => Math.round(w.suite.preis * I.saison[d.getMonth()] * ([5, 6].includes(d.getDay()) ? 1.12 : 1) / 10) * 10;
  const naechte = () => { const l = []; if (von && bis) for (let d = new Date(von); d < bis; d.setDate(d.getDate() + 1)) l.push(new Date(d)); return l; };
  const zettel = () => {
    const l = naechte(), zeilen = [['Unterkunft', `${w.suite.name}, ${w.suite.terrasse}`], ['Anreise', von ? tag(von) : 'Tag im Kalender wählen'], ['Abreise', bis ? tag(bis) : von ? 'zweiten Tag wählen' : '']];
    if (w.spa) zeilen.push(['Höhle', `${w.spa} Uhr`]); if (w.platz) zeilen.push(['Tafel', `Platz ${w.platz}`]);
    $('#zeilen').innerHTML = zeilen.filter(z => z[1]).map(z => `<div><dt>${z[0]}</dt><dd>${z[1]}</dd></div>`).join('');
    $('#summe').textContent = l.length ? euro(l.reduce((s, d) => s + preis(d), 0)) : '0 €'; $('#naechte').textContent = l.length ? `${l.length} ${l.length > 1 ? 'Nächte' : 'Nacht'}` : 'Summe';
    $('#gaeste').textContent = gaeste;
  };
  const kalender = () => {
    $('#kal-titel').textContent = sicht.toLocaleDateString('de-DE', { month: 'long', year: 'numeric' });
    $('#kal-zurueck').disabled = sicht <= heute;
    const k = $('.kal'), fokus = document.activeElement?.dataset?.t; k.querySelectorAll('button').forEach(b => b.remove());
    const ende = new Date(sicht.getFullYear(), sicht.getMonth() + 1, 0).getDate();
    for (let i = 1; i <= ende; i++) {
      const d = new Date(sicht.getFullYear(), sicht.getMonth(), i), b = document.createElement('button'); b.type = 'button'; b.dataset.t = +d;
      if (i === 1) b.style.gridColumnStart = (d.getDay() + 6) % 7 + 1;
      b.disabled = d < heute; b.innerHTML = `${i}<small>${preis(d).toLocaleString('de-DE')}</small>`; b.setAttribute('aria-label', `${tag(d)}, ${euro(preis(d))}`);
      if (+d === +von || +d === +bis) { b.className = 'rand'; b.setAttribute('aria-pressed', 'true'); } else if (von && bis && d > von && d < bis) b.className = 'zw';
      b.onclick = () => { if (!von || bis || d <= von) { von = d; bis = null; } else bis = d; kalender(); zettel(); }; k.append(b);
      if (fokus == +d) b.focus({ preventScroll: true });
    }
  };
  const blaettern = n => { sicht = new Date(sicht.getFullYear(), sicht.getMonth() + n, 1); kalender(); };
  $('#kal-zurueck').onclick = () => blaettern(-1); $('#kal-vor').onclick = () => blaettern(1);
  $('#g-minus').onclick = () => { gaeste = Math.max(1, gaeste - 1); zettel(); }; $('#g-plus').onclick = () => { gaeste = Math.min(6, gaeste + 1); zettel(); };
  addEventListener('wahl', () => {
    if (w.monat !== null && w.monat !== monat && !von) { monat = w.monat; sicht = new Date(heute.getFullYear() + (monat < heute.getMonth() ? 1 : 0), monat, 1); }
    kalender(); zettel();
  });
  $('#anfrage').onsubmit = e => {
    e.preventDefault(); const m = $('.meldung'), f = e.target; m.classList.remove('ok');
    if (!von || !bis) { m.textContent = 'Bitte wählen Sie An- und Abreise im Kalender.'; return; }
    if (!f.vorname.value.trim()) { m.textContent = 'Bitte tragen Sie Ihren Namen ein.'; f.vorname.focus(); return; }
    if (!f.mail.checkValidity() || !f.mail.value) { m.textContent = 'Bitte prüfen Sie Ihre E-Mail-Adresse.'; f.mail.focus(); return; }
    m.classList.add('ok'); m.textContent = `Danke, ${f.vorname.value.trim()}. Das ist eine Demo: Es wurde nichts gesendet und nichts gebucht.`;
  };
  kalender(); zettel();
})();

/* Buchung: Kalender als Knopftableau, übernimmt Zimmer, Tisch und Dachzeit aus der Fahrt. */
(() => {
  const I = JSON.parse(document.getElementById('inhalt').textContent), $ = s => document.querySelector(s), w = window.WAHL;
  const euro = n => n.toLocaleString('de-DE') + ' €', tag = d => d.toLocaleDateString('de-DE', { weekday: 'short', day: 'numeric', month: 'short' }), heute = new Date(); heute.setHours(0, 0, 0, 0);
  let sicht = new Date(heute.getFullYear(), heute.getMonth(), 1), von = null, bis = null, gaeste = 2;
  const preis = d => Math.round(w.zimmer.preis * I.saison[d.getMonth()] * ([5, 6].includes(d.getDay()) ? 1.15 : 1) / 5) * 5;
  const naechte = () => { const l = []; if (von && bis) for (let d = new Date(von); d < bis; d.setDate(d.getDate() + 1)) l.push(new Date(d)); return l; };
  const zettel = () => {
    const l = naechte(), z = [['Anreise', von ? tag(von) : 'Knopf im Kalender drücken'], ['Abreise', bis ? tag(bis) : von ? 'zweiten Tag drücken' : '']];
    if (w.tisch) z.push(['Tisch, 1. Etage', w.tisch + ' Uhr']); if (w.pool) z.push(['Dachpool', w.pool + ' Uhr']);
    $('#zeilen').innerHTML = z.filter(x => x[1]).map(x => `<div><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`).join(''); $('#zimmerwahl').value = w.zimmer.id;
    $('#summe').textContent = euro(l.reduce((s, d) => s + preis(d), 0)); $('#naechte').textContent = l.length ? `${l.length} ${l.length > 1 ? 'Nächte' : 'Nacht'}` : 'Summe'; $('#gaeste').textContent = gaeste;
  };
  const kalender = () => {
    $('#kal-titel').textContent = sicht.toLocaleDateString('de-DE', { month: 'long', year: 'numeric' }); $('#kal-zurueck').disabled = sicht <= heute;
    const k = $('.kal'), fokus = document.activeElement?.dataset?.t; k.querySelectorAll('button').forEach(b => b.remove());
    for (let i = 1, ende = new Date(sicht.getFullYear(), sicht.getMonth() + 1, 0).getDate(); i <= ende; i++) {
      const d = new Date(sicht.getFullYear(), sicht.getMonth(), i), b = document.createElement('button'); b.type = 'button'; b.dataset.t = +d; if (i === 1) b.style.gridColumnStart = (d.getDay() + 6) % 7 + 1;
      b.disabled = d < heute; b.innerHTML = `<i>${i}</i><span>${preis(d).toLocaleString('de-DE')}</span>`; b.setAttribute('aria-label', `${tag(d)}, ${euro(preis(d))}`);
      if (+d === +von || +d === +bis) { b.className = 'rand'; b.setAttribute('aria-pressed', 'true'); } else if (von && bis && d > von && d < bis) b.className = 'zw';
      b.onclick = () => { if (!von || bis || d <= von) { von = d; bis = null; } else bis = d; kalender(); zettel(); }; k.append(b); if (fokus == +d) b.focus({ preventScroll: true });
    }
  };
  const blaettern = n => { sicht = new Date(sicht.getFullYear(), sicht.getMonth() + n, 1); kalender(); };
  $('#kal-zurueck').onclick = () => blaettern(-1); $('#kal-vor').onclick = () => blaettern(1); $('#zimmerwahl').onchange = e => ZIMMER(e.target.value);
  $('#g-minus').onclick = () => { gaeste = Math.max(1, gaeste - 1); zettel(); }; $('#g-plus').onclick = () => { gaeste = Math.min(4, gaeste + 1); zettel(); };
  addEventListener('wahl', () => { kalender(); zettel(); });
  $('#anfrage').onsubmit = e => { e.preventDefault(); const m = $('.meldung'), f = e.target; m.classList.remove('ok');
    if (!von || !bis) { m.textContent = 'Bitte drücken Sie An- und Abreise im Kalender.'; return; }
    if (!f.vorname.value.trim()) { m.textContent = 'Bitte tragen Sie Ihren Namen ein.'; f.vorname.focus(); return; }
    if (!f.mail.value || !f.mail.checkValidity()) { m.textContent = 'Bitte prüfen Sie Ihre E-Mail-Adresse.'; f.mail.focus(); return; }
    m.classList.add('ok'); m.textContent = `Danke, ${f.vorname.value.trim()}. Das ist eine Demo: Es wurde nichts gesendet und nichts gebucht.`; };
  kalender(); zettel();
})();

import { ORTE, rechne } from './teile.js';

const $ = (s, w = document) => w.querySelector(s), $$ = (s, w = document) => [...w.querySelectorAll(s)];
const zahl = new Intl.NumberFormat('de-DE');

/* ---------- Routenplaner: Zeitachse je Bahn ---------- */
const plan = $('.planer');
if (plan) {
  for (const s of $$('select[data-orte]', plan)) { s.innerHTML = Object.keys(ORTE).map((o) => `<option>${o}</option>`).join(''); s.value = s.dataset.orte; }
  const MAX = 45, stelle = (t) => Math.sqrt(t / MAX) * 100, euro = (x) => zahl.format(Math.round(x / 10) * 10);
  $('.achse').innerHTML = [1, 3, 7, 14, 30, 45].map((t) => `<span style="left:${stelle(t)}%">${t}</span>`).join('');
  function neu() {
    const von = $('#p-von').value, nach = $('#p-nach').value, n = +$('#p-pal').value, frist = Math.round((+$('#p-frist').value / 100) ** 2 * MAX) || 1;
    $('#p-pal-wert').textContent = n; $('#p-frist-wert').textContent = frist === 1 ? '1 Tag' : `${frist} Tage`; $('.planer__bahnen').style.setProperty('--frist', `${stelle(frist)}%`);
    const wege = von === nach ? [] : rechne({ von, nach, paletten: n, kg: n * 350 }).wege; let best = null;
    const daten = wege.map((x) => { const t = x.tage.match(/\d+/g).map(Number); return { ...x, a: t[0], b: t[1] ?? t[0], ok: (t[1] ?? t[0]) <= frist }; });
    for (const d of daten) if (d.ok && (!best || d.preis < best.preis)) best = d;
    for (const name of ['Land', 'See', 'Luft']) {
      const z = $(`[data-bahn="${name}"]`), d = daten.find((x) => x.weg === name); z.classList.toggle('fehlt', !d); z.classList.toggle('spaet', !!d && !d.ok); z.classList.toggle('best', d === best && !!d);
      $('.bahn__preis', z).textContent = d ? `${euro(d.preis * 0.88)}–${euro(d.preis * 1.14)} €` : von === nach ? 'Zwei verschiedene Orte wählen' : 'Für diese Strecke nicht sinnvoll'; $('.bahn__tage', z).textContent = d ? d.tage : '';
      const b = $('.bahn__balken', z); if (d) { const l = stelle(Math.max(0, d.a - 1)); b.style.cssText = `left:${l}%;width:${Math.max(3, stelle(d.b) - l)}%`; } else b.style.cssText = 'left:0;width:0';
    }
    $('.planer__rat').textContent = best ? `Am günstigsten in dieser Zeit: ${{ Luft: 'der Luftweg', See: 'der Seeweg', Land: 'die Straße' }[best.weg]}.` : daten.length ? 'In dieser Zeit schafft es keine der drei Bahnen. Geben Sie einen Tag mehr.' : '';
  }
  plan.addEventListener('input', neu); plan.addEventListener('submit', (e) => { e.preventDefault(); const m = $('#p-mail'); if (!m.checkValidity()) { m.reportValidity(); return; } $('.planer__danke').textContent = 'Demo: Hier ginge die Anfrage an die Disposition. Es wurde nichts gesendet.'; }); neu();
}

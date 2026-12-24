import { offen, lang, monatsblatt, naechsterOffener } from './kalender.js?v=6';
const $ = (id) => document.getElementById(id);
const frage = new URLSearchParams(location.search);
let tag = null, zeit = null;
const vorwahl = new Date(`${frage.get('tag')}T00:00:00`);
if (!Number.isNaN(vorwahl.getTime()) && offen(vorwahl)) tag = vorwahl;

function zeigeZeiten() {
  $('zeitblock').hidden = !tag;
  if (tag) {
    $('zeiten').replaceChildren(...(tag.getDay() === 6 ? [10, 11, 12, 13] : [10, 11, 12, 13, 14, 15, 16, 17]).map((h) => {
      const b = Object.assign(document.createElement('button'), { type: 'button', textContent: `${h}:00` });
      b.setAttribute('aria-pressed', zeit === h);
      b.addEventListener('click', () => { zeit = h; zeigeZeiten(); });
      return b;
    }));
  }
  $('gewaehlt').textContent = !tag ? 'Noch kein Tag gewählt.' : zeit ? `${lang(tag)}, ${zeit} Uhr` : `${lang(tag)}. Uhrzeit fehlt noch.`;
}
const wunsch = frage.get('modell');
if (wunsch && [...$('modell').options].some((o) => o.value === wunsch)) $('modell').value = wunsch;

$('formular').addEventListener('submit', (e) => {
  e.preventDefault();
  $('fehler').textContent = tag && zeit ? '' : 'Bitte wählen Sie im Kalender einen Tag und eine Uhrzeit.';
  if (!tag || !zeit) return;
  $('formular').hidden = true;
  $('fertig').hidden = false;
  $('fertig-text').textContent = `${lang(tag)}, ${zeit} Uhr. Thema: ${$('modell').selectedOptions[0].textContent}.`;
  $('fertig').focus();
});
monatsblatt({ start: tag ?? naechsterOffener(), gewaehlt: () => tag, beiWahl: (d) => { tag = d; zeit = null; zeigeZeiten(); } });
zeigeZeiten();

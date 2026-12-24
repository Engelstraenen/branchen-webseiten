// Wann ist Partynacht? Kalender aus ../daten/rh-cms.js, Uhrzeit immer Dortmund. Dazu die Beispielzahlen einer Nacht.
import { klemme, mix } from './werk.js';
export const SCHLUSS = '05:00', ZONE = 'Europe/Berlin', TAG = 864e5;
const teile = new Intl.DateTimeFormat('en-CA', { timeZone: ZONE, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' });
const alsUtc = (ms) => { const t = Object.fromEntries(teile.formatToParts(ms).map((p) => [p.type, +p.value])); return Date.UTC(t.year, t.month - 1, t.day, t.hour, t.minute, t.second); };
// Ortszeit in Dortmund -> Zeitstempel, zweimal genähert wegen Sommerzeit
export function zeitpunkt(iso, uhr) { const soll = Date.parse(`${iso}T${uhr.padStart(5, '0')}:00Z`); let ms = soll; for (let i = 0; i < 2; i++) ms += soll - alsUtc(ms); return ms; }
const form = (o) => { const f = new Intl.DateTimeFormat('de-DE', { timeZone: ZONE, ...o }); return (ms) => f.format(ms); };
export const wochentag = form({ weekday: 'long' }), uhrzeit = form({ hour: '2-digit', minute: '2-digit', second: '2-digit' });
const kurz = form({ weekday: 'short' }), datum = form({ day: '2-digit', month: '2-digit' });
const lang = form({ weekday: 'long', day: 'numeric', month: 'long' });
export const tagLang = (ms) => lang(ms);
export const amTag = (ms) => `${kurz(ms).replace('.', '')} ${datum(ms)}`;

function naechte() {
  const l = window.RHCMS ? window.RHCMS.liste('events') : [];
  return l.filter((e) => /^\d{4}-\d\d-\d\d$/.test(e.iso || '') && /^\d{1,2}:\d\d$/.test(e.time || '')).map((e) => { const von = zeitpunkt(e.iso, e.time), morgen = new Date(Date.parse(e.iso + 'T00:00:00Z') + TAG).toISOString().slice(0, 10); return { id: e.id || e.iso, name: e.t || 'Partynacht', einlass: e.time, von, bis: zeitpunkt(morgen, SCHLUSS) }; }).sort((a, b) => a.von - b.von);
}
let plan = null; export const neuLesen = () => { plan = null; };
export function lage(jetzt) { plan ||= naechte(); return { offen: plan.find((n) => n.von <= jetzt && jetzt < n.bis), naechste: plan.find((n) => n.von > jetzt), letzte: plan.filter((n) => n.bis <= jetzt).pop() }; }

export function rest(ms) { const s = Math.max(0, Math.ceil(ms / 1000)), t = Math.floor(s / 86400), z = [s / 3600 % 24, s / 60 % 60, s % 60].map((v) => String(Math.floor(v)).padStart(2, '0')).join(':'); return t ? `${t} ${t === 1 ? 'Tag' : 'Tage'} ${z}` : z; }

/* Beispielnacht: Minuten seit Einlass (auf sechs Stunden gerechnet) -> Zahlen */
const linie = (p) => (x) => { let i = 1; while (i < p.length - 1 && x > p[i][0]) i++; const [a, u] = p[i - 1], [b, v] = p[i]; return mix(u, v, klemme((x - a) / (b - a))); };
const REIN = linie([[0, 0], [30, 240], [60, 560], [90, 880], [120, 1150], [180, 1480], [240, 1610], [300, 1650], [360, 1660]]), HEIM = linie([[0, 0], [90, 60], [120, 130], [180, 330], [240, 690], [300, 1180], [360, 1610]]);
const ANDRANG = linie([[0, 1], [200, 1], [300, 0.5], [345, 0.25], [360, 0.15]]);
export const stand = (minuten, dauer = 360) => { const x = klemme(minuten / dauer) * 360, rein = Math.floor(REIN(x)); return { rein, ab: Math.round(rein * 0.0526), gegangen: Math.floor(HEIM(x)), andrang: ANDRANG(x) }; };
export const GANZE_NACHT = { rein: 1660, abgewiesen: 87, hoechst: 1150 };

/* Rahmen: Navigation, Seitenwechsel über die Adresse, Zurücksetzen, Mithören bei Änderungen. */
import { $, $$, ic, sys, frage, hinweis, tippWeg } from './kern.js';
import { club } from './seiten/club.js';
import { events, aktionen, medien, coupons, meldungen } from './seiten/inhalte.js';
import { spotted } from './seiten/spotted.js';
import { getraenke, tische } from './seiten/bar.js';
import { webseite, app } from './seiten/ziele.js';
import { statistik } from './seiten/statistik.js';

const NAV = [['club', 'home', 'Club live'], ['events', 'cal', 'Events'], ['medien', 'pic', 'Fotos + Videos'], ['coupons', 'tick', 'Coupons'], ['meldungen', 'bell', 'Meldungen'], ['spotted', 'heart', 'Spotted'], ['bar', 'glass', 'Getränke + Tische'], ['webseite', 'menu', 'Webseite'], ['app', 'chat', 'App'], ['statistik', 'star', 'Statistik']];
const SEITEN = { club, events, 'events/aktionen': aktionen, medien, coupons, meldungen, spotted, bar: getraenke, 'bar/tische': tische, webseite, app, statistik };
const UNTEN = ['club', 'events', 'coupons', 'statistik'];

const offen = id => ({ spotted: () => sys.lies('faelle').filter(f => f.st === 'offen').length, bar: () => sys.lies('tische').filter(t => t.st === 'neu').length }[id]?.() || 0);
const link = ([id, i, t], an) => `<a href="#${id}" ${an === id ? 'aria-current="page"' : ''} title="${t}">${ic(i)}<span>${t}</span>${offen(id) ? `<em aria-label="${offen(id)} offen">${offen(id)}</em>` : ''}</a>`;

const inhalt = $('#inhalt'), mehr = $('.mehr');
let jetzt = null, name = '';

function zeigeNav() {
  const an = name.split('/')[0], i = NAV.findIndex(n => n[0] === an);
  const nav = $('.nav'), fokus = nav.contains(document.activeElement);
  if (!nav.children.length) nav.innerHTML = '<li class="nav__marke" aria-hidden="true"></li>' + NAV.map(n => `<li>${link(n, an)}</li>`).join('');
  $$('a', nav).forEach((a, n) => { n === i ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); const z = offen(NAV[n][0]); $('em', a)?.remove(); if (z) a.insertAdjacentHTML('beforeend', `<em aria-label="${z} offen">${z}</em>`); });
  $('.nav__marke').style.setProperty('--n', i);
  if (fokus) $('[aria-current]', nav)?.focus();
  $('.tabs').innerHTML = NAV.filter(n => UNTEN.includes(n[0])).map(n => link(n, an)).join('') + `<button type="button" data-mehr aria-haspopup="dialog" ${UNTEN.includes(an) ? '' : 'class="an"'}>${ic('mehr')}<span>${UNTEN.includes(an) ? 'Mehr' : NAV[i][2].split(' ')[0]}</span></button>`;
}

function gehe() {
  const h = location.hash.slice(1), ziel = SEITEN[h] ? h : 'club';
  if (ziel === name) return;
  jetzt?.weg?.(); tippWeg();
  const erste = !name; name = ziel;
  const [id, , titel] = NAV.find(n => n[0] === ziel.split('/')[0]);
  document.body.dataset.seite = id;
  document.title = `${titel} · Rush Hour System`;
  $('.kopf__titel').textContent = titel;
  const el = document.createElement('div');
  el.className = 'seite';
  inhalt.innerHTML = `<h1 class="nur-vor">${titel}</h1>`;
  inhalt.append(el);
  jetzt = SEITEN[ziel](el);
  zeigeNav(); scrollTo(0, 0);
  if (mehr.open) mehr.close();
  $('.hinweis').classList.remove('ist-da');
  if (!erste && !document.activeElement?.closest('.nav, .tabs, .reiter')) inhalt.focus({ preventScroll: true });
}

async function zurueck() {
  if (mehr.open) mehr.close();
  if (!await frage({ titel: 'Vorschau zurücksetzen?', text: 'Alles, was du in dieser Vorschau angelegt oder geändert hast, ist danach weg. Es stehen wieder die Beispieldaten da.', ja: 'Zurücksetzen' })) return;
  sys.zurueck(); RHCMS.zurueck();
  hinweis('Alles steht wieder auf Anfang.');
}

document.addEventListener('click', e => {
  if (e.target.closest('[data-zurueck]')) zurueck();
  if (e.target.closest('[data-sprung]')) { e.preventDefault(); inhalt.focus(); }
  if (e.target.closest('[data-mehr]')) {
    mehr.innerHTML = `<div class="mehr__kopf"><h2 id="mehr-t">Alle Bereiche</h2><button type="button" class="k-ic" data-zu aria-label="Schließen">${ic('x')}</button></div><nav>${NAV.filter(n => !UNTEN.includes(n[0])).map(n => link(n, name.split('/')[0])).join('')}</nav><button type="button" class="k" data-zurueck>${ic('neu')}Vorschau zurücksetzen</button>`;
    mehr.showModal();
  }
  if (e.target.closest('[data-zu], .mehr a') || e.target === mehr) mehr.close();
});

let geplant;
const neu = quelle => { clearTimeout(geplant); geplant = setTimeout(() => { jetzt?.neu?.(quelle); zeigeNav(); }, 30); };
RHCMS.bei(neu);
sys.bei(() => neu('sys'));
addEventListener('hashchange', gehe);
gehe();

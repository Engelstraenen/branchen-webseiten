/* Gezeichnete Vorschau wie im Storyboard: links die Webseite, rechts die App. Alle Maße in em, der Rahmen skaliert über die Schriftgröße. */
import { esc, ic, bild, datum, kurz, heute, zahl } from './kern.js';

const logo = '<img src="img/rh-logo-hell.svg" alt="">';
const nacht = ziel => { const l = RHCMS.liste('events', ziel); return l.find(e => e.iso >= heute()) || l.at(-1); };
const zeitvon = e => `${datum(e.iso)} · ab ${(e.time || '23:00').replace(':00', '')} Uhr`;
const andere = (art, ziel, e) => RHCMS.liste(art, ziel).filter(x => x.id !== e.id);

/* ---------- Webseite ---------- */
const seite = inhalt => `<div class="web" aria-hidden="true"><div class="web__in"><div class="web__kopf">${logo}<span>Events</span><span>Hallen</span><span>Tische</span><span>Galerie</span><b>Tickets</b></div>${inhalt}</div></div>`;
const held = (e, hoch = '') => e ? `<div class="web__held ${hoch}"><img class="web__raum" src="img/arena.webp" alt=""><div class="web__text"><span class="v-mono">${esc(zeitvon(e))}</span><b class="v-t">${esc(e.t || 'Titel der Party')}</b>${hoch && e.sub ? `<span class="web__sub">${esc(e.sub)}</span>` : ''}</div>${hoch ? flyer(e) : ''}</div>` : '';
const flyer = e => e.fly ? `<img class="web__fly" src="${bild(e.fly)}" alt="">` : `<div class="web__fly web__fly--leer">${ic('bild')}<span>Flyer</span></div>`;
const band = (t, s, knopf, art = '') => `<div class="web__band ${art}"><div><b class="v-t">${esc(t)}</b><span>${esc(s)}</span></div>${knopf ? `<i class="v-k">${knopf}</i>` : ''}</div>`;

const WEB = {
  coupons: e => held(nacht('web')) + band(e.t || 'Titel', e.txt || 'Dein Text', 'Coupon holen') + `<div class="web__fuss">Nur ${zahl(e.n || 0)} Stück · gilt am ${kurz(e.bis)}</div>`,
  events: e => held(e, 'web__held--gross') + (e.lu.some(l => l[1]) ? `<div class="web__lu">${e.lu.map(l => `<p><b>${esc(l[0])}</b>${esc(l[1])}</p>`).join('')}</div>` : '') + (e.note ? `<div class="web__fuss">${esc(e.note)}</div>` : ''),
  aktionen: e => held(nacht('web')) + band(e.t || 'Titel', e.txt || 'Dein Text', '', 'web__band--ink') + `<div class="web__fuss">${e.ab === e.bis ? 'Nur am ' + datum(e.ab) : `${datum(e.ab)} bis ${datum(e.bis)}`}</div>`,
  news: e => `<div class="web__news"><b>${esc(e.t || 'Titel')}</b><span>${esc(e.txt || 'Dein Text')}</span></div>` + held(nacht('web')),
  videos: e => `<div class="web__gal"><div class="web__gross">${medium(e)}<b class="v-t">${esc(e.t || 'Titel')}</b></div>${andere('videos', 'web', e).slice(0, 2).map(x => `<div>${medium(x)}</div>`).join('') || ''}${['foto-floor', 'foto-lolli'].slice(0, Math.max(0, 2 - andere('videos', 'web', e).length)).map(f => `<div><img src="img/${f}.webp" alt=""></div>`).join('')}</div>`,
};
const medium = e => (e.post || e.src ? `<img src="${bild(e.post || e.src)}" alt="">` : `<div class="v-leer">${ic('bild')}</div>`) + (e.typ === 'foto' ? '' : `<i class="v-play">${ic('play')}</i>`);

/* ---------- App ---------- */
const REITER = [['home', 'Heute'], ['cal', 'Events'], ['heart', 'Spotted'], ['pic', 'Fotos'], ['tick', 'Coupons']];
const app = (an, inhalt, oben = '') => `<div class="app" aria-hidden="true"><div class="app__in"><div class="app__stand"><span>23:41</span><i></i><span>5G <u></u></span></div><div class="app__kopf">${ic('menu')}${logo}<img class="app__ich" src="img/f-mia.webp" alt=""></div><div class="app__mitte">${inhalt}</div><div class="app__tabs">${REITER.map(([i, t], n) => `<span class="${n === an ? 'an' : ''}">${ic(i)}${t}</span>`).join('')}</div>${oben}</div></div>`;
const karte = (e, rot) => `<div class="app__cp ${rot ? 'app__cp--rot' : ''}"><b class="v-t">${esc(e.t || 'Titel')}</b><span>${esc(e.txt || 'Dein Text')}</span><p><span class="v-mono">${rot ? `Nur ${zahl(e.n || 0)} verfügbar` : 'Gilt einen Abend'}</span><i class="v-k">Einlösen</i></p></div>`;
const zettel = (e, rot) => `<div class="app__cp app__cp--flach ${rot ? 'app__cp--rot' : ''}"><b class="v-t">${esc(e.t || 'Titel')}</b><span>${esc(e.txt || 'Dein Text')}</span></div>`;
const push = e => e.push ? `<div class="app__push"><img src="img/rh-mark.svg" alt=""><p><b>${esc(e.t || 'Titel')}</b><span>${esc(e.txt || (e.iso ? zeitvon(e) : 'Dein Text'))}</span></p><em>jetzt</em></div>` : '';

const APP = {
  coupons: (e, da) => app(4, `<b class="v-h">Coupons</b>${da ? karte(e, true) : ''}${andere('coupons', 'app', e).slice(0, da ? 2 : 3).map(x => karte(x)).join('')}`, push(e)),
  events: (e, da) => app(1, `<b class="v-h">Events</b>${da ? `<div class="app__ev"><div>${e.fly ? `<img src="${bild(e.fly)}" alt="">` : `<div class="v-leer">${ic('bild')}</div>`}</div><p><span class="v-mono">${esc(zeitvon(e))}</span><b class="v-t">${esc(e.t || 'Titel')}</b><span class="app__sub">${esc(e.sub || e.note || e.lu.map(l => l[0]).join(' · '))}</span><i class="v-k v-k--rot">Ticket</i></p></div>` : ''}${andere('events', 'app', e).filter(x => x.iso >= heute()).slice(0, 4).map(x => `<div class="app__evk"><img src="${bild(x.fly) || 'img/arena.webp'}" alt=""><p><span class="v-mono">${datum(x.iso)}</span><b>${esc(x.t)}</b></p></div>`).join('')}`, push(e)),
  aktionen: (e, da) => { const n = nacht('app'); return app(0, `${n ? `<div class="app__held"><img src="img/arena.webp" alt=""><p><span class="v-mono">${esc(zeitvon(n))}</span><b class="v-t">${esc(n.t)}</b></p></div>` : ''}${da ? zettel(e, true) : ''}${andere('aktionen', 'app', e).slice(0, 2).map(x => zettel(x)).join('')}`, push(e)); },
  news: (e, da) => app(0, `<b class="v-h">Neu</b>${da ? zettel(e, true) : ''}${andere('news', 'app', e).slice(0, 3).map(x => zettel(x)).join('')}`, da ? push(e) : ''),
  videos: (e, da) => app(3, `<b class="v-h">Fotos</b><div class="app__gal">${da ? `<div class="gross">${medium(e)}<b class="v-t">${esc(e.t || 'Titel')}</b></div>` : ''}${andere('videos', 'app', e).slice(0, 4).map(x => `<div>${medium(x)}</div>`).join('')}${['foto-gruppe', 'foto-sofa', 'foto-lolli', 'foto-floor'].map(f => `<div><img src="img/${f}.webp" alt=""></div>`).join('')}</div>`),
};

export function vorschau(art, e) {
  const leer = `<div class="web__aus">${ic('aus')}Erscheint nicht auf der Webseite</div>`;
  return { web: seite(e.web ? WEB[art](e) : held(nacht('web')) + leer), app: APP[art](e, e.app) };
}

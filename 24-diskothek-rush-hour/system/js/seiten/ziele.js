/* Webseite und App: was erscheint wo, daneben die echte Seite. Sie zieht beim Umschalten von selbst mit. */
import { $, esc, ic, datum, sicher, handy, hinweis } from '../kern.js';

const GRUPPEN = [['events', 'Events', '#events'], ['aktionen', 'Sonderaktionen', '#events/aktionen'], ['coupons', 'Coupons', '#coupons'], ['news', 'Meldungen', '#meldungen'], ['videos', 'Fotos + Videos', '#medien']];
const wann = x => x.iso ? datum(x.iso) : x.bis ? 'bis ' + datum(x.bis) : x.nacht ? datum(x.nacht) : '';

const ziel = (feld, name, wo, adresse, breite) => el => {
  el.innerHTML = `<div class="ziel ziel--${feld}"><section class="kasten ziel__liste"><h2>Was ${wo} steht</h2><div data-gruppen></div></section>
    <details class="ziel__schau" ${handy() ? '' : 'open'}><summary>${name} ansehen${ic('auf')}</summary><div class="ziel__kopf"><p class="schild">${name}, echt und live</p><button type="button" class="k k--klein" data-laden>${ic('neu')}Neu laden</button><a class="k k--klein" href="${adresse}" target="_blank" rel="noopener">Öffnen${ic('raus')}</a></div><div class="rahmen rahmen--${feld}"><p class="rahmen__warten">${name} lädt</p></div></details></div>`;
  const rahmen = $('.rahmen', el), schau = $('.ziel__schau', el);
  let f;
  const massstab = () => {
    if (!handy()) schau.open = true;
    if (!f) return;
    if (handy() && feld === 'web') { f.style.cssText = 'width:100%;height:100%'; return; }
    const r = rahmen.getBoundingClientRect(), s = r.width / breite;
    f.style.cssText = `width:${breite}px;height:${r.height / s}px;transform:scale(${s})`;
  };
  const lade = () => {
    if (f || !schau.open) return;
    f = document.createElement('iframe');
    f.title = `${name}, Vorschau`; f.src = adresse;
    f.addEventListener('load', () => {
      /* Der Anmeldebildschirm würde die Inhalte verdecken, in der Vorschau bleibt er zu */
      const tor = f.contentDocument?.querySelector('#gate'); if (tor) tor.hidden = true;
      rahmen.classList.add('ist-da');
    });
    rahmen.append(f); massstab();
  };
  const ro = new ResizeObserver(massstab); ro.observe(rahmen);
  schau.addEventListener('toggle', lade);

  const zeige = () => {
    $('[data-gruppen]', el).innerHTML = GRUPPEN.map(([art, t, h]) => {
      const l = RHCMS.liste(art), n = l.filter(x => x[feld]).length;
      return `<section class="gruppe"><h3>${t}<span>${n} von ${l.length}</span><a href="${h}">Bearbeiten</a></h3>${l.length ? `<ul>${l.map(x => `<li><label class="schalter"><input type="checkbox" role="switch" data-art="${art}" data-id="${esc(x.id)}" ${x[feld] ? 'checked' : ''}><i></i><span><b>${esc(x.t)}</b><small>${wann(x)}</small></span></label></li>`).join('')}</ul>` : `<p class="klein">Noch nichts angelegt.</p>`}</section>`;
    }).join('');
  };
  el.addEventListener('change', e => {
    const { art, id } = e.target.dataset; if (!art) return;
    const x = RHCMS.liste(art).find(y => y.id === id), an = e.target.checked;
    if (sicher(() => RHCMS.speichern(art, { id, [feld]: an }))) hinweis(`„${x.t}“ ist ${wo} ${an ? 'zu sehen' : 'ausgeblendet'}.`, () => sicher(() => RHCMS.speichern(art, { id, [feld]: !an })));
  });
  $('[data-laden]', el).addEventListener('click', () => { rahmen.classList.remove('ist-da'); f?.contentWindow.location.reload(); });
  zeige(); lade();
  return {
    neu() { const a = document.activeElement?.dataset; const id = a?.id, art = a?.art; zeige(); if (id && art) $(`[data-art="${art}"][data-id="${CSS.escape(id)}"]`, el)?.focus({ preventScroll: true }); },
    weg: () => ro.disconnect(),
  };
};
export const webseite = ziel('web', 'Webseite', 'auf der Webseite', '../index.html', 1440);
export const app = ziel('app', 'App', 'in der App', '../app/index.html', 390);

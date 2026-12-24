/* Zurück geht immer: Pfeil in jeder Ansicht, dazu die Zurück-Taste und die Wischgeste vom Handy */
(() => {
  const { $, ic, zu, close } = RH, full = $('#full'), sheet = $('#sheet'), gate = $('#gate'), app = $('#app'), knopf = $('#burger'), menue = knopf.innerHTML;
  const WEG = '[data-ncback], [data-ncraus], [data-fzur], [data-abzur], [data-zurueck], header [data-zu]', TABS = ['heute', 'events', 'spotted', 'fotos', 'coupons'];

  /* Unterseiten ohne eigenen Reiter: Pfeil statt Menü */
  const unter = () => !TABS.includes(RH.wo()); let vorher = 'heute', da = RH.wo();
  const kopf = () => { const u = unter(); if (knopf.dataset.u === String(u)) return; knopf.dataset.u = u; knopf.innerHTML = u ? ic('back') : menue; knopf.setAttribute('aria-label', u ? 'Zurück' : 'Menü öffnen'); };
  new MutationObserver(() => { const n = RH.wo(); if (n !== da) { if (TABS.includes(da)) vorher = da; da = n; } kopf(); }).observe(app, { attributes: true, attributeFilter: ['data-v'] }); kopf();
  knopf.addEventListener('click', e => { if (!unter()) return; e.stopPropagation(); if (location.hash === '#' + vorher) RH.go(vorher); else location.hash = vorher; });

  /* Vollbild ohne eigenen Ausgang bekommt den Pfeil oben links */
  const pfeil = () => { if (!full.firstElementChild || full.querySelector(WEG)) return; const b = document.createElement('button'); b.className = 'fx__x fx__z'; b.dataset.zurueck = ''; b.setAttribute('aria-label', 'Zurück'); b.innerHTML = ic('back'); full.append(b); };
  new MutationObserver(pfeil).observe(full, { childList: true });

  /* Zurück-Taste schließt, was oben liegt. Dafür liegt ein Eintrag im Verlauf, solange etwas offen ist */
  const brett = () => document.querySelector('.w-sb:not([inert]) .w-sb__g');
  const auf = () => sheet.classList.contains('is-on') ? close : !gate.hidden ? () => gate.querySelector(gate.classList.contains('ist-form') ? '[data-gzur]' : '[data-gast]').click() : full.classList.contains('is-on') ? () => { const b = full.querySelector(WEG); b ? b.click() : zu(); } : brett() ? () => brett().click() : null;
  const merken = () => { if (auf() && !history.state?.rh) { history.pushState({ rh: 1 }, '', location.href); vonRh = true; } };
  new MutationObserver(merken).observe(app, { subtree: true, childList: true, attributes: true, attributeFilter: ['class', 'hidden'] });
  let ort = location.hash, vonRh = !!history.state?.rh;
  addEventListener('popstate', () => { const gleich = location.hash === ort && vonRh; ort = location.hash; vonRh = !!history.state?.rh; const f = auf(); if (f) { f(); return setTimeout(merken, 0); } if (gleich && !vonRh) history.back(); });
  addEventListener('hashchange', () => { ort = location.hash; vonRh = !!history.state?.rh; });
  /* Links zur Webseite: dort steht ein Knopf zurück zur App */
  const spur = () => { try { sessionStorage.rh_app = RH.wo(); } catch { /* ohne Speicher kein Knopf */ } }; addEventListener('pagehide', spur); document.addEventListener('click', e => { if (e.target.closest('a[href]')) spur(); }, true);
})();
